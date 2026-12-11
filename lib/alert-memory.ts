import { createAlertMemory, type AlertMemory } from "@sejour/socle/lib/alert-memory";
import { hasKv, kvStore } from "@/lib/kv";

/**
 * Mémoire d'alertes d'Albiez (socle v4.2.0) sur Upstash (`lib/kv.ts`) : règle des deux relevés,
 * anti-doublon à durée, verrou de passage. Clés sous `albiez:` — `albiez:alert:<scope>`,
 * `albiez:once:<clé>`, `albiez:lock:<nom>` —, à côté de `albiez:heartbeat:*`.
 *
 * `null` sans `KV_REST_API_URL` / `KV_REST_API_TOKEN` (local, tests) : l'appelant garde alors son
 * comportement sans stockage. Une panne d'Upstash, elle, est absorbée par le socle (échec ouvert :
 * alerte plutôt que silence, passage sans verrou plutôt que pas de passage).
 */
export function alertMemory(): AlertMemory | null {
  return hasKv() ? createAlertMemory(kvStore(), { prefix: "albiez" }) : null;
}
