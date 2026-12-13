import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

/**
 * Cron des messages voyageurs et webhook Beds24 sous la mémoire d'alertes du socle (v4.2.0) :
 * verrou de passage commun, règle des deux relevés, pas de répétition, retour en priorité 1.
 * Faux Upstash en mémoire, moteur et ntfy simulés — aucun réseau.
 */

const h = vi.hoisted(() => {
  const data = new Map<string, string>();
  const store = {
    data,
    async get(k: string) {
      return data.get(k) ?? null;
    },
    async set(k: string, v: string) {
      data.set(k, v);
    },
    async setEx(k: string, v: string) {
      data.set(k, v);
    },
    async setIfAbsent(k: string, v: string) {
      if (data.has(k)) return false;
      data.set(k, v);
      return true;
    },
    async del(k: string) {
      data.delete(k);
    },
  };
  return { store, kv: { on: true }, runCron: vi.fn(), sendNtfy: vi.fn(async () => {}), beat: vi.fn(async () => {}) };
});

vi.mock("@/lib/kv", () => ({ hasKv: () => h.kv.on, kvStore: () => h.store }));
vi.mock("@/lib/heartbeat", () => ({ beat: h.beat }));
vi.mock("@sejour/socle/lib/ntfy", () => ({ sendNtfy: h.sendNtfy }));
vi.mock("@/lib/messages/engine", () => ({
  modes: () => ({ killSwitch: false, modes: { confirmation: "live", "avant-arrivee": "live", "code-boite": "live" }, display: {} }),
  runCron: h.runCron,
}));

import { GET as cron } from "@/app/api/cron/messages-voyageurs/route";
import { POST as webhook } from "@/app/api/webhooks/beds24/route";

const cronRequest = () => new NextRequest("https://exemple.invalid/api/cron/messages-voyageurs", { headers: { authorization: "Bearer cron-factice" } });
const webhookRequest = (secret = "webhook-factice", ua = "Booking Notifier") =>
  new NextRequest("https://exemple.invalid/api/webhooks/beds24", { method: "POST", headers: { "x-webhook-secret": secret, "user-agent": ua } });

// Séjours fictifs à venir : l'alerte « message non envoyé » ne regarde que les séjours à venir ou en cours.
const sejour = (id: number) => ({ id, status: "confirmed", channel: "Airbnb", arrival: "2099-01-10", departure: "2099-01-17", locale: "fr", localeSource: "beds24", infoCodes: [], ledger: [] });
const passage = (over: Partial<{ aborted: { reason: "cap"; due: number; cap: number }; results: unknown[]; orphans: unknown[]; plan: unknown[] }> = {}) => ({
  results: [],
  orphans: [],
  plan: [],
  bookings: [sejour(3), sejour(7), sejour(42)],
  planned: 0,
  ...over,
});
const echecRejoue = { bookingId: 42, templateId: "avant-arrivee", outcome: "failed", reason: "reload" };
const plafond = { reason: "cap" as const, due: 9, cap: 5 };
const titres = () => h.sendNtfy.mock.calls.map((c) => (c as unknown as [string, { title: string; priority: number }])[1]);

beforeEach(() => {
  h.store.data.clear();
  h.kv.on = true;
  h.runCron.mockReset();
  h.sendNtfy.mockClear();
  vi.stubEnv("CRON_SECRET", "cron-factice");
  vi.stubEnv("BEDS24_WEBHOOK_SECRET", "webhook-factice");
});

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("verrou de passage commun cron + webhook", () => {
  it("un cron qui trouve le webhook en cours répond 200 locked, sans passage ni alerte", async () => {
    let fin!: (v: unknown) => void;
    h.runCron.mockImplementationOnce(() => new Promise((r) => (fin = r)));
    const enCours = webhook(webhookRequest());
    await vi.waitFor(() => expect(h.store.data.has("albiez:lock:messages")).toBe(true));

    const r = await cron(cronRequest());
    expect(r.status).toBe(200);
    expect(await r.json()).toEqual({ ok: true, locked: true });
    expect(h.runCron).toHaveBeenCalledTimes(1);
    expect(h.sendNtfy).not.toHaveBeenCalled();

    fin(passage());
    expect((await enCours).status).toBe(200);
    // Verrou rendu à la fin du passage.
    expect(h.store.data.has("albiez:lock:messages")).toBe(false);
  });

  it("un webhook qui trouve le cron en cours répond 200 locked", async () => {
    let fin!: (v: unknown) => void;
    h.runCron.mockImplementationOnce(() => new Promise((r) => (fin = r)));
    const enCours = cron(cronRequest());
    await vi.waitFor(() => expect(h.store.data.has("albiez:lock:messages")).toBe(true));

    const r = await webhook(webhookRequest());
    expect(await r.json()).toEqual({ ok: true, locked: true });
    fin(passage());
    await enCours;
  });

  it("verrou rendu même si le passage lève", async () => {
    h.runCron.mockRejectedValueOnce(new Error("Beds24"));
    expect((await cron(cronRequest())).status).toBe(502);
    expect(h.store.data.has("albiez:lock:messages")).toBe(false);
  });
});

describe("alertes du cron : deux relevés, jamais répétées, retour en priorité 1", () => {
  it("plafond dépassé : rien au 1er passage, alerte au 2e, plus rien ensuite", async () => {
    h.runCron.mockResolvedValue(passage({ aborted: plafond }));
    await cron(cronRequest());
    expect(h.sendNtfy).not.toHaveBeenCalled();
    await cron(cronRequest());
    expect(titres()).toEqual([expect.objectContaining({ title: "Albiez — messages voyageurs bloqués", priority: 4 })]);
    await cron(cronRequest());
    await cron(cronRequest());
    expect(h.sendNtfy).toHaveBeenCalledTimes(1);
  });

  it("retour à la normale : un message en priorité 1, une seule fois", async () => {
    h.runCron.mockResolvedValue(passage({ aborted: plafond }));
    await cron(cronRequest());
    await cron(cronRequest());
    h.runCron.mockResolvedValue(passage());
    await cron(cronRequest());
    await cron(cronRequest());
    expect(titres()).toEqual([
      expect.objectContaining({ priority: 4 }),
      expect.objectContaining({ title: "Albiez — messages voyageurs rétablis", priority: 1 }),
    ]);
  });

  it("échec rejoué vu une seule fois : ni alerte, ni rétablissement", async () => {
    h.runCron.mockResolvedValueOnce(passage({ results: [echecRejoue] })).mockResolvedValue(passage());
    await cron(cronRequest());
    await cron(cronRequest());
    await cron(cronRequest());
    expect(h.sendNtfy).not.toHaveBeenCalled();
  });

  it("échec rejoué deux passages de suite : une alerte avec l'identifiant, sans donnée du voyageur", async () => {
    h.runCron.mockResolvedValue(passage({ results: [echecRejoue] }));
    await cron(cronRequest());
    await cron(cronRequest());
    await cron(cronRequest());
    expect(h.sendNtfy).toHaveBeenCalledTimes(1);
    const [corps, options] = h.sendNtfy.mock.calls[0] as unknown as [string, { title: string }];
    expect(options.title).toBe("Albiez — message voyageur non envoyé");
    expect(corps).toBe("#42 avant-arrivee : failed (reload)");
  });

  it("échec après la trace (jamais rejoué) : alerte tout de suite, une seule fois, orphelin compris", async () => {
    h.runCron
      .mockResolvedValueOnce(passage({ results: [{ bookingId: 7, templateId: "confirmation", outcome: "failed", reason: "send" }] }))
      // Au passage suivant, le même message est devenu orphelin : même incident, pas de second message.
      .mockResolvedValue(passage({ orphans: [{ bookingId: 7, templateId: "confirmation" }], plan: [{ bookingId: 7, templateId: "confirmation", state: { kind: "orphan", at: "2099-01-01T10:00:00Z" } }] }));
    await cron(cronRequest());
    expect(h.sendNtfy).toHaveBeenCalledTimes(1);
    await cron(cronRequest());
    await cron(cronRequest());
    expect(h.sendNtfy).toHaveBeenCalledTimes(1);
  });

  it("blocage durable : un message, pas un toutes les 10 minutes", async () => {
    h.runCron.mockResolvedValue(passage({ results: [{ bookingId: 3, templateId: "code-boite", outcome: "blocked", reason: "no-code" }] }));
    for (let i = 0; i < 6; i++) await cron(cronRequest());
    expect(h.sendNtfy).toHaveBeenCalledTimes(1);
  });

  it("manqué : jamais avant le passage en live (liveSince dans Upstash), une seule fois après", async () => {
    const manque = (dueAt: string) => passage({ plan: [{ bookingId: 3, templateId: "avant-arrivee", state: { kind: "missed", dueAt } }] });
    // Échéance antérieure au passage en live : la bascule n'alerte pas.
    h.runCron.mockResolvedValue(manque("2020-01-01T09:00:00Z"));
    await cron(cronRequest());
    expect(h.sendNtfy).not.toHaveBeenCalled();
    expect(Object.keys(JSON.parse(h.store.data.get("albiez:messages:live-since") ?? "{}")).sort()).toEqual(["avant-arrivee", "code-boite", "confirmation"]);
    // Échéance postérieure : une alerte, puis plus rien.
    h.runCron.mockResolvedValue(manque("2099-01-09T09:00:00Z"));
    await cron(cronRequest());
    await cron(cronRequest());
    expect(h.sendNtfy).toHaveBeenCalledTimes(1);
    expect(String((h.sendNtfy.mock.calls[0] as unknown as [string])[0])).toContain("#3");
  });

  it("confirmation d'une directe en attente du paiement : aucune alerte", async () => {
    h.runCron.mockResolvedValue(passage({ results: [{ bookingId: 7, templateId: "confirmation", outcome: "blocked", reason: "awaiting-payment" }] }));
    await cron(cronRequest());
    await cron(cronRequest());
    h.kv.on = false;
    await cron(cronRequest());
    expect(h.sendNtfy).not.toHaveBeenCalled();
  });

  it("le webhook ne compte pas comme un relevé : il n'alerte jamais sur un passage", async () => {
    h.runCron.mockResolvedValue(passage({ aborted: plafond }));
    await webhook(webhookRequest());
    await webhook(webhookRequest());
    expect(h.sendNtfy).not.toHaveBeenCalled();
    expect(h.store.data.has("albiez:alert:messages")).toBe(false);
  });

  it("sans Upstash : comportement d'avant, alerte au premier plafond", async () => {
    h.kv.on = false;
    h.runCron.mockResolvedValue(passage({ aborted: plafond }));
    await cron(cronRequest());
    expect(h.sendNtfy).toHaveBeenCalledTimes(1);
    expect(h.store.data.size).toBe(0);
  });
});

describe("webhook Beds24 : alertes de refus", () => {
  it("plus de témoin « accepté »", async () => {
    h.runCron.mockResolvedValue(passage());
    await webhook(webhookRequest());
    expect(h.sendNtfy).not.toHaveBeenCalled();
  });

  it("refus venu de Beds24 : une alerte par 24 h, partagée par Upstash", async () => {
    expect((await webhook(webhookRequest("mauvais"))).status).toBe(401);
    expect((await webhook(webhookRequest("mauvais"))).status).toBe(401);
    expect(h.sendNtfy).toHaveBeenCalledTimes(1);
    expect(h.store.data.has("albiez:once:webhook-beds24:bad-secret")).toBe(true);
  });

  it("refus d'un robot (autre agent) : aucune alerte", async () => {
    await webhook(webhookRequest("mauvais", "curl/8"));
    expect(h.sendNtfy).not.toHaveBeenCalled();
  });
});
