import type { AlertMemory, TrackedAlert } from "@sejour/socle/lib/alert-memory";
import { nextLiveSince, undeliveredFindings } from "@sejour/socle/lib/guest-messaging/alerts";
import type { DispatchItemResult, DispatchResult } from "@sejour/socle/lib/guest-messaging/dispatch";
import type { MessageTemplate, MessagingBooking, PlannedMessage, TemplateMode } from "@sejour/socle/lib/guest-messaging/types";
import { hasKv, kvStore } from "@/lib/kv";
import { sendNtfy } from "@sejour/socle/lib/ntfy";

/**
 * Alertes du cron des messages voyageurs, sous la règle commune (hôte, 2026-11-10) : deux relevés
 * de suite avant d'alerter, jamais répétée, retour signalé une fois en priorité 1.
 *
 * ntfy ne reçoit que des identifiants et des issues : jamais un prénom, un e-mail, un texte ni un
 * code.
 */

/** Passage du cron tel que le rend `runCron()`. */
export type CronPass = DispatchResult & {
  orphans: { bookingId: number; templateId: string }[];
  plan: PlannedMessage[];
  bookings: MessagingBooking[];
};

/** Contexte du passage pour l'alerte « message non envoyé » : modèles et modes effectifs. */
export interface PassContext {
  templates: readonly MessageTemplate[];
  modes: Readonly<Record<string, TemplateMode>>;
  now: Date;
}

/** Instant du passage en `live` de chaque modèle (`nextLiveSince` du socle), dans Upstash. */
const LIVE_SINCE_KEY = "albiez:messages:live-since";

/**
 * Tient `liveSince` dans Upstash et le rend. À appeler aussi, avec des modes vides, quand le cron
 * s'arrête avant le passage (coupure générale, rien en réel ni en test) : sinon l'ancienne date
 * survivrait à la période coupée, et la remise en `live` alerterait sur tout ce qui n'est pas
 * parti pendant ce temps.
 */
export async function tenirLiveSince(modes: PassContext["modes"], now: Date): Promise<Record<string, string>> {
  if (!hasKv()) return {};
  const kv = kvStore();
  let prev: Record<string, string> = {};
  try {
    prev = JSON.parse((await kv.get(LIVE_SINCE_KEY)) ?? "{}") as Record<string, string>;
  } catch {
    prev = {};
  }
  const next = nextLiveSince(prev, modes, now);
  if (JSON.stringify(next) !== JSON.stringify(prev)) await kv.set(LIVE_SINCE_KEY, JSON.stringify(next));
  return next;
}

/**
 * Constats « message non envoyé » du passage (`undeliveredFindings`, socle v4.5.0, 2026-12-13) :
 * manqué, jamais livrable, bloqué, code pas prêt le jour de l'arrivée, échec définitif, orphelin.
 * Les échecs rejoués restent à la règle des deux relevés (`constatsSuivis`). Un échec après la
 * trace et l'orphelin qu'il devient partagent la même clé : un seul message pour un seul incident.
 */
export function incidents(pass: CronPass, ctx: PassContext, since: Record<string, string>): { key: string; line: string; ttlSeconds: number }[] {
  if (pass.aborted) return [];
  return undeliveredFindings({ bookings: pass.bookings, templates: ctx.templates, plan: pass.plan, results: pass.results, modes: ctx.modes, liveSince: since, now: ctx.now })
    .filter((f) => !(f.kind === "failed" && REJOUES.has(f.key.split(":")[3] ?? "")))
    .map((f) => ({
      key: f.kind === "failed" || f.kind === "orphan" ? `messages:${f.bookingId}:${f.templateId}:incident` : `messages:${f.key}`,
      line: f.line,
      ttlSeconds: f.ttlSeconds,
    }));
}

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

/**
 * À appeler à **chaque** passage réel du cron (jamais au webhook, dont les passages s'intercalent
 * et casseraient la règle des deux relevés ; le cron revoit tout ce qu'il a vu dix minutes plus
 * tard). Ne lève pas : une alerte ratée est journalisée, le passage reste un succès.
 */
export async function signalerPassage(memory: AlertMemory, pass: CronPass, ctx: PassContext): Promise<void> {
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
  const since = await tenirLiveSince(ctx.modes, ctx.now).catch(() => ({}) as Record<string, string>);
  // Mémoire jusqu'à la fin du séjour : une alerte n'est jamais répétée (règle de l'hôte).
  for (const i of incidents(pass, ctx, since)) if (await memory.firstTime(i.key, i.ttlSeconds)) lines.push(i.line);
  if (lines.length) {
    await sendNtfy(lines.join("\n"), { title: "Albiez — message voyageur non envoyé", priority: 4, tags: ["warning"] }).catch((e) =>
      console.error(`[messages-voyageurs] alerte : ${e instanceof Error ? e.name : "erreur"}`),
    );
  }
}
