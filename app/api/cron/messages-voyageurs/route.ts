import { NextRequest, NextResponse } from "next/server";
import { verifyCronAuth } from "@sejour/socle/lib/cron-auth";
import { sendNtfy } from "@sejour/socle/lib/ntfy";
import { modes, runCron } from "@/lib/messages/engine";
import { TEMPLATES } from "@/lib/messages/templates";
import { signalerPassage, tenirLiveSince } from "@/lib/messages/alerts";
import { alertMemory } from "@/lib/alert-memory";
import { beat } from "@/lib/heartbeat";

/**
 * Messages automatiques aux voyageurs — appelé par cron-job.org **toutes les 10 minutes**
 * (Bearer `CRON_SECRET`). Le plan est recalculé à chaque passage ; seuls les modèles en mode
 * `live` (`MESSAGES_MODES`) envoient au voyageur, ceux en `test` une copie à l'hôte, et `MESSAGES_KILL_SWITCH=1` coupe tout.
 *
 * Plafond de 5 envois par passage : au-delà, rien ne part et une alerte prévient — un pic est le
 * signe d'un bug, pas d'une journée chargée.
 *
 * ntfy ne reçoit que des identifiants et des issues : jamais un prénom, un e-mail, un texte ni un
 * code.
 *
 * **Avec Upstash** (`lib/alert-memory.ts`, socle v4.2.0) :
 * - un **verrou de passage** `albiez:lock:messages`, commun avec le webhook Beds24 : un passage
 *   qui le trouve pris répond 200 `{ ok: true, locked: true }`, sans alerte — l'autre fait le travail ;
 * - la **règle des deux relevés** pour le plafond dépassé et les échecs rejoués au passage suivant
 *   (`lib/messages/alerts.ts`) : alerte au 2e passage de suite, jamais répétée, retour en
 *   priorité 1 ;
 * - l'alerte « message non envoyé » (`undeliveredFindings`, socle v4.5.0) : manqué, jamais
 *   livrable, bloqué, code pas prêt le jour de l'arrivée, échec après la trace, orphelin — une
 *   seule fois jusqu'à la fin du séjour, en un seul ntfy par passage ; `liveSince` dans Upstash.
 *
 * **Sans Upstash** (local, ou KV débranché) : pas de verrou, et l'ancien comportement d'alerte —
 * plafond et échecs à chaque passage, blocages et orphelins au premier passage de chaque heure.
 */
/** Repli sans stockage : rappel d'un blocage durable au premier passage de chaque heure seulement. */
function firstRunOfHour(now = new Date()): boolean {
  return Number(now.toLocaleString("en-GB", { timeZone: "Europe/Paris", minute: "2-digit" })) < 10;
}

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
// cron-job.org coupe à 30 s.
export const maxDuration = 30;

export async function GET(request: NextRequest) {
  if (!verifyCronAuth(request)) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }
  const { killSwitch, modes: m } = modes();
  if (killSwitch) {
    // Rien n'est en réel pendant la coupure : `liveSince` repart à la remise en route.
    await tenirLiveSince({}, new Date()).catch(() => undefined);
    await beat("messages-voyageurs", "ok");
    return NextResponse.json({ ok: true, disabled: true });
  }
  if (!Object.values(m).some((x) => x === "live" || x === "test")) {
    // Rien en réel ni en test : inutile de dépenser des crédits Beds24, l'écran de suivi calcule le plan lui-même.
    await tenirLiveSince({}, new Date()).catch(() => undefined);
    await beat("messages-voyageurs", "ok");
    return NextResponse.json({ ok: true, live: 0 });
  }

  const memory = alertMemory();
  try {
    const pass = memory ? await memory.withPassLock("messages", () => runCron()) : { locked: false as const, value: await runCron() };
    // Un autre passage (cron ou webhook) tient le verrou : rien à faire, ce n'est pas une erreur.
    if (pass.locked) {
      await beat("messages-voyageurs", "ok");
      return NextResponse.json({ ok: true, locked: true });
    }
    const result = pass.value;
    const failed = result.results.filter((r) => r.outcome === "failed");
    // `awaiting-payment` : confirmation d'une directe qui attend le paiement (2 h au plus), état prévu.
    const blocked = result.results.filter((r) => r.outcome === "blocked" && r.reason !== "awaiting-payment");
    if (memory) {
      await signalerPassage(memory, result, { templates: TEMPLATES, modes: m, now: new Date() });
    } else if (result.aborted) {
      await sendNtfy(`${result.aborted.due} messages dus pour un plafond de ${result.aborted.cap} : rien n'est parti. À vérifier dans le dashboard.`, {
        title: "Albiez — messages voyageurs bloqués",
        priority: 4,
        tags: ["warning"],
      });
    } else if (failed.length || ((blocked.length || result.orphans.length) && firstRunOfHour())) {
      const lines = [
        ...[...failed, ...blocked].map((r) => `#${r.bookingId} ${r.templateId} : ${r.outcome} (${r.reason ?? "?"})`),
        // Un envoi commencé et jamais confirmé : à vérifier dans le fil, il ne sera pas renvoyé.
        ...result.orphans.map((o) => `#${o.bookingId} ${o.templateId} : envoi à vérifier (jamais confirmé)`),
      ];
      await sendNtfy(lines.join("\n"), { title: "Albiez — message voyageur non envoyé", priority: 4, tags: ["warning"] });
    }
    await beat("messages-voyageurs", "ok");
    return NextResponse.json({
      ok: !result.aborted && failed.length === 0,
      planned: result.planned,
      sent: result.results.filter((r) => r.outcome === "sent").length,
      tested: result.results.filter((r) => r.outcome === "tested").length,
      blocked: blocked.length,
      failed: failed.length,
      aborted: result.aborted ?? null,
    });
  } catch (e) {
    console.error(JSON.stringify({ scope: "guest-message", event: "failed", reason: "cron", error: e instanceof Error ? e.name : typeof e }));
    await beat("messages-voyageurs", "error");
    return NextResponse.json({ ok: false, error: "indisponible" }, { status: 502 });
  }
}
