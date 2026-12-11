import { describe, expect, it, vi } from "vitest";
import { recordHeartbeat, type HeartbeatStore } from "@sejour/socle/lib/heartbeat";
import { checkHeartbeat, EXPECTED_CRONS, HEARTBEAT_PREFIX } from "@/lib/heartbeat";

function memory(): HeartbeatStore & { data: Map<string, string> } {
  const data = new Map<string, string>();
  return { data, get: async (k) => data.get(k) ?? null, set: async (k, v) => void data.set(k, v) };
}
const T = new Date("2026-11-21T10:00:00Z");
const plus = (min: number) => new Date(T.getTime() + min * 60_000);

async function allBeat(s: HeartbeatStore, at: Date) {
  for (const { name } of EXPECTED_CRONS) await recordHeartbeat(s, HEARTBEAT_PREFIX, name, "ok", at);
}

describe("checkHeartbeat (Albiez)", () => {
  it("premier appel : délai de grâce, 200, aucune alerte", async () => {
    const s = memory();
    const send = vi.fn(async () => {});
    expect(await checkHeartbeat(s, T, send)).toEqual({ status: 200, body: { ok: true, overdue: 0 } });
    expect(send).not.toHaveBeenCalled();
  });

  it("cron en retard : 503 avec un compte seulement, alerte au 2e appel de suite, puis plus rien", async () => {
    const s = memory();
    await allBeat(s, T);
    await recordHeartbeat(s, HEARTBEAT_PREFIX, "messages-voyageurs", "ok", plus(-60));
    const send = vi.fn(async () => {});
    const r = await checkHeartbeat(s, plus(1), send);
    expect(r).toEqual({ status: 503, body: { ok: false, overdue: 1 } });
    expect(JSON.stringify(r)).not.toContain("messages");
    // Premier relevé : la réponse publique dit déjà 503, l'alerte privée attend la confirmation.
    expect(send).not.toHaveBeenCalled();
    expect(JSON.parse(s.data.get("albiez:alert:heartbeat")!).pending).toEqual({ "messages-voyageurs": 1 });
    await checkHeartbeat(s, plus(2), send);
    expect(send).toHaveBeenCalledTimes(1);
    expect(send.mock.calls[0]).toEqual([expect.stringContaining("1 cron(s) en retard"), expect.stringContaining("messages-voyageurs"), 4]);
    await checkHeartbeat(s, plus(3), send);
    await checkHeartbeat(s, plus(4), send);
    expect(send).toHaveBeenCalledTimes(1);
  });

  it("retard vu une seule fois : ni alerte ni rétablissement", async () => {
    const s = memory();
    await allBeat(s, T);
    await recordHeartbeat(s, HEARTBEAT_PREFIX, "messages-voyageurs", "ok", plus(-60));
    const send = vi.fn(async () => {});
    await checkHeartbeat(s, plus(1), send);
    await recordHeartbeat(s, HEARTBEAT_PREFIX, "messages-voyageurs", "ok", plus(2));
    expect((await checkHeartbeat(s, plus(3), send)).status).toBe(200);
    expect(send).not.toHaveBeenCalled();
  });

  it("rétablissement : un message en priorité 1", async () => {
    const s = memory();
    await allBeat(s, T);
    await recordHeartbeat(s, HEARTBEAT_PREFIX, "messages-voyageurs", "ok", plus(-60));
    const send = vi.fn(async () => {});
    await checkHeartbeat(s, plus(1), send);
    await checkHeartbeat(s, plus(2), send);
    await recordHeartbeat(s, HEARTBEAT_PREFIX, "messages-voyageurs", "ok", plus(3));
    expect((await checkHeartbeat(s, plus(4), send)).status).toBe(200);
    expect(send).toHaveBeenCalledTimes(2);
    expect(send).toHaveBeenLastCalledWith("Albiez — crons rétablis", expect.any(String), 1);
  });

  it("ntfy en panne : l'état confirmé n'est pas écrit, l'alerte repart à l'appel suivant", async () => {
    const s = memory();
    await allBeat(s, T);
    // Toutes les 6 h, 7 h de marge : 8 h sans passage, c'est en retard.
    await recordHeartbeat(s, HEARTBEAT_PREFIX, "price-grid", "ok", plus(-8 * 60));
    const failing = vi.fn(async () => {
      throw new Error("ntfy 500");
    });
    const send = vi.fn(async () => {});
    await checkHeartbeat(s, plus(1), send);
    expect(send).not.toHaveBeenCalled();
    expect((await checkHeartbeat(s, plus(2), failing)).status).toBe(503);
    expect(failing).toHaveBeenCalledTimes(1);
    // L'attente reste à 1 : l'envoi raté n'a pas fait passer l'alerte pour partie.
    expect(JSON.parse(s.data.get("albiez:alert:heartbeat")!)).toMatchObject({ open: false, pending: { "price-grid": 1 } });
    await checkHeartbeat(s, plus(3), send);
    expect(send).toHaveBeenCalledTimes(1);
  });
});
