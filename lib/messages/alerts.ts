import type { AlertMemory, TrackedAlert } from "@sejour/socle/lib/alert-memory";
import type { DispatchItemResult, DispatchResult } from "@sejour/socle/lib/guest-messaging/dispatch";
import { sendNtfy } from "@sejour/socle/lib/ntfy";

/**
 * Alertes du cron des messages voyageurs, sous la règle commune (hôte, 2026-11-10) : deux relevés
 * de suite avant d'alerter, jamais répétée, retour signalé une fois en priorité 1.
 *
 * ntfy ne reçoit que des identifiants et des issues : jamais un prénom, un e-mail, un texte ni un
 * code.
 */

/** Passage du cron tel que le rend `runCron()`. */
export type CronPass = DispatchResult & { orphans: { bookingId: number; templateId: string }[] };

/** Scope de l'état d'alerte (`albiez:alert:messages`). */
export const MESSAGES_ALERT_SCOPE = "messages";

/**
 * Échecs **rejoués** au passage suivant : rien n'est encore écrit au registre (relecture de la
 * réservation, contrôle `ready`, pose de la trace), le message reste dû. Un problème durable
 * réapparaît donc au passage suivant et se confirme en deux relevés.
 *
 * Tous les autres motifs d'échec surviennent **après** la trace (`send`, `confirm`, `recheck`,
 * `ledger-unreadable`) : le socle ne renvoie jamais un tel message, il n'y aura pas de second
 * relevé. Les faire attendre la confirmation les perdrait — ils partent tout de suite, une fois
 * (anti-doublon), et un motif inconnu est traité comme eux : mieux vaut une alerte qu'un silence.
 */
const REJOUES = new Set(["reload", "ready", "reserve", "record"]);

export function estRejoue(r: DispatchItemResult): boolean {
  return r.outcome === "failed" && REJOUES.has(r.reason ?? "");
}

const ligne = (r: DispatchItemResult) => `#${r.bookingId} ${r.templateId} : ${r.outcome} (${r.reason ?? "?"})`;

/** Constats suivis par la règle des deux relevés : plafond dépassé, échecs rejoués. */
export function constatsSuivis(pass: CronPass): TrackedAlert[] {
  if (pass.aborted) {
    return [
      {
        id: "cap",
        priority: 4,
        line: `${pass.aborted.due} messages dus pour un plafond de ${pass.aborted.cap} : rien n'est parti. À vérifier dans le dashboard.`,
      },
    ];
  }
  // Identifiant stable : réservation, modèle et motif — la ligne peut changer, pas l'identifiant.
  return pass.results.filter(estRejoue).map((r) => ({ id: `failed:${r.bookingId}:${r.templateId}:${r.reason}`, priority: 4, line: ligne(r) }));
}

/** Incidents ponctuels : échec après la trace, blocage, orphelin. Clé d'anti-doublon et ligne. */
export function incidents(pass: CronPass): { key: string; line: string }[] {
  if (pass.aborted) return [];
  const definitifs = pass.results.filter((r) => r.outcome === "failed" && !estRejoue(r));
  const bloques = pass.results.filter((r) => r.outcome === "blocked");
  return [
    // Même clé pour l'échec après la trace et l'orphelin qu'il devient au passage suivant : un
    // seul message pour un seul incident.
    ...definitifs.map((r) => ({ key: `messages:${r.bookingId}:${r.templateId}:incident`, line: ligne(r) })),
    ...bloques.map((r) => ({ key: `messages:${r.bookingId}:${r.templateId}:${r.reason ?? "?"}`, line: ligne(r) })),
    // Un envoi commencé et jamais confirmé : à vérifier dans le fil, il ne sera pas renvoyé.
    ...pass.orphans.map((o) => ({
      key: `messages:${o.bookingId}:${o.templateId}:incident`,
      line: `#${o.bookingId} ${o.templateId} : envoi à vérifier (jamais confirmé)`,
    })),
  ];
}

/** Rappel d'un même incident au plus toutes les 6 h (blocage durable : code de boîte non posé…). */
export const INCIDENT_TTL_SECONDS = 6 * 3600;

/**
 * À appeler à **chaque** passage réel du cron (jamais au webhook, dont les passages s'intercalent
 * et casseraient la règle des deux relevés ; le cron revoit tout ce qu'il a vu dix minutes plus
 * tard). Ne lève pas : une alerte ratée est journalisée, le passage reste un succès.
 */
export async function signalerPassage(memory: AlertMemory, pass: CronPass): Promise<void> {
  await memory
    .report(
      MESSAGES_ALERT_SCOPE,
      constatsSuivis(pass),
      (title, body, priority) => sendNtfy(body, { title, priority: Math.min(5, Math.max(1, Math.round(priority))) as 1 | 2 | 3 | 4 | 5, tags: priority === 1 ? ["white_check_mark"] : ["warning"] }),
      {
        title: (confirmed) =>
          confirmed.some((a) => a.id === "cap") ? "Albiez — messages voyageurs bloqués" : "Albiez — message voyageur non envoyé",
        recoveredTitle: "Albiez — messages voyageurs rétablis",
        recoveredBody: "Plus de plafond dépassé ni d'échec en attente.",
        confirmAfter: 2,
      },
    )
    .catch((e) => console.error(`[messages-voyageurs] alerte : ${e instanceof Error ? e.name : "erreur"}`));

  const lines: string[] = [];
  for (const i of incidents(pass)) if (await memory.firstTime(i.key, INCIDENT_TTL_SECONDS)) lines.push(i.line);
  if (lines.length) {
    await sendNtfy(lines.join("\n"), { title: "Albiez — message voyageur non envoyé", priority: 4, tags: ["warning"] }).catch((e) =>
      console.error(`[messages-voyageurs] alerte : ${e instanceof Error ? e.name : "erreur"}`),
    );
  }
}
