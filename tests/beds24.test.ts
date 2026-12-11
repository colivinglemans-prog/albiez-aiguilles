import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import type { Beds24Booking, Beds24CalendarRoom, Beds24InvoiceItem } from "@sejour/socle/lib/beds24-types";

/**
 * Lectures Beds24 d'Albiez sur des réponses **figées**, sans réseau : `fetch` est remplacé par
 * un faux serveur qui sert l'échange de jeton et la réponse du test. Les jetons sont factices ;
 * aucune variable `KV_*` : pas de magasin partagé, le client garde ses jetons en mémoire.
 */

const ENV = {
  BEDS24_PROPERTY_ID: "000000",
  BEDS24_PUBLIC_REFRESH_TOKEN: "rt-public-factice",
  BEDS24_READ_REFRESH_TOKEN: "rt-lecture-factice",
  BEDS24_REFRESH_TOKEN: "rt-ecriture-factice",
  BEDS24_MESSAGES_REFRESH_TOKEN: "rt-messagerie-factice",
};

/** Refresh token présenté à chaque échange, et URL de chaque lecture. */
let echanges: string[] = [];
let lectures: URL[] = [];
let reponse: unknown = { data: [] };

function fauxBeds24(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
  const url = new URL(input instanceof Request ? input.url : String(input));
  const headers = new Headers(init?.headers);
  if (url.pathname.endsWith("/authentication/token")) {
    const rt = headers.get("refreshToken") ?? "";
    echanges.push(rt);
    return Promise.resolve(Response.json({ token: `access-${rt}`, expiresIn: 86_400 }));
  }
  lectures.push(url);
  return Promise.resolve(Response.json(reponse));
}

let beds24: typeof import("@/lib/beds24");

beforeAll(async () => {
  for (const [k, v] of Object.entries(ENV)) vi.stubEnv(k, v);
  vi.stubEnv("KV_REST_API_URL", "");
  vi.stubEnv("KV_REST_API_TOKEN", "");
  beds24 = await import("@/lib/beds24");
});

beforeEach(() => {
  echanges = [];
  lectures = [];
  vi.stubGlobal("fetch", vi.fn(fauxBeds24));
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("contraintes() — calendrier Beds24 figé", () => {
  /** Vacances de février 2027 : rotation du samedi posée à la main, minStay poussé par Beyond. */
  const fevrier: Beds24CalendarRoom[] = [
    {
      roomId: 1,
      propertyId: 0,
      calendar: [
        { from: "2027-02-12", to: "2027-02-12", minStay: 2 },
        { from: "2027-02-13", to: "2027-02-13", minStay: 6 },
        { from: "2027-02-14", to: "2027-02-19", minStay: 6, override: "noCheckInOrCheckOut" },
        { from: "2027-02-20", to: "2027-02-20", minStay: 6 },
        { from: "2027-02-21", to: "2027-02-21", minStay: 6, override: "noCheckIn" },
        { from: "2027-02-22", to: "2027-02-22", minStay: 6, override: "noCheckOut" },
        // Ni l'un ni l'autre ne sont des règles d'arrivée : `disponibilites()` porte le blackout,
        // les booking rules l'exception.
        { from: "2027-02-23", to: "2027-02-23", minStay: 2, override: "blackout" },
        { from: "2027-02-24", to: "2027-02-24", minStay: 2, override: "exception" },
      ],
    },
  ];

  it("lit le séjour minimum date par date", async () => {
    reponse = { data: fevrier };
    const { minima } = await beds24.contraintes("2027-02-12", "2027-02-24");
    expect(minima["2027-02-12"]).toBe(2);
    expect(minima["2027-02-13"]).toBe(6);
    expect(minima["2027-02-17"]).toBe(6);
    expect(minima["2027-02-24"]).toBe(2);
    expect(Object.keys(minima)).toHaveLength(13);
  });

  it("reflète la rotation du samedi posée en override, sans rien en déduire", async () => {
    reponse = { data: fevrier };
    const { sansArrivee, sansDepart } = await beds24.contraintes("2027-02-12", "2027-02-24");
    const semaine = ["2027-02-14", "2027-02-15", "2027-02-16", "2027-02-17", "2027-02-18", "2027-02-19"];
    expect(sansArrivee).toEqual([...semaine, "2027-02-21"]);
    expect(sansDepart).toEqual([...semaine, "2027-02-22"]);
    // Les samedis restent ouverts : c'est la réponse qui le dit, pas le jour de la semaine.
    expect(sansArrivee).not.toContain("2027-02-13");
    expect(sansArrivee).not.toContain("2027-02-20");
    // blackout et exception ne ferment ni l'arrivée ni le départ.
    expect(sansArrivee).not.toContain("2027-02-23");
    expect(sansDepart).not.toContain("2027-02-24");
  });

  it("garde le plus grand minimum quand deux rooms se prononcent", async () => {
    reponse = {
      data: [
        { roomId: 1, propertyId: 0, calendar: [{ from: "2027-01-02", to: "2027-01-03", minStay: 2 }] },
        { roomId: 2, propertyId: 0, calendar: [{ from: "2027-01-03", to: "2027-01-04", minStay: 7 }] },
      ] satisfies Beds24CalendarRoom[],
    };
    const { minima } = await beds24.contraintes("2027-01-02", "2027-01-04");
    expect(minima).toEqual({ "2027-01-02": 2, "2027-01-03": 7, "2027-01-04": 7 });
  });

  it("interroge le calendrier avec minStay et override, sur la voie publique", async () => {
    reponse = { data: [] };
    await expect(beds24.contraintes("2027-03-01", "2027-03-07")).resolves.toEqual({
      minima: {},
      sansArrivee: [],
      sansDepart: [],
    });
    const url = lectures.at(-1)!;
    expect(url.pathname).toMatch(/\/inventory\/rooms\/calendar$/);
    expect(url.searchParams.get("includeMinStay")).toBe("true");
    expect(url.searchParams.get("includeOverride")).toBe("true");
    expect(url.searchParams.get("propertyId")).toBe(ENV.BEDS24_PROPERTY_ID);
    // Jeton public seulement : ni la lecture du dashboard ni l'écriture n'ont été échangées.
    expect(echanges.every((rt) => rt === ENV.BEDS24_PUBLIC_REFRESH_TOKEN)).toBe(true);
  });
});

describe("kitLingePris() — lignes de facture figées", () => {
  const reservation = (invoiceItems: Beds24InvoiceItem[]): { data: Beds24Booking[] } => ({
    data: [{ id: 1, arrival: "2026-12-19", departure: "2026-12-26", invoiceItems } as Beds24Booking],
  });
  const hebergement: Beds24InvoiceItem = { type: "charge", description: "Hébergement", qty: 1, amount: 1400 };

  it("vrai pour le kit linge pris en direct, à 15 € par personne", async () => {
    reponse = reservation([hebergement, { type: "charge", description: "Kit linge", qty: 4, amount: 15 }]);
    await expect(beds24.kitLingePris(1)).resolves.toBe(true);
  });

  it("reconnaît le libellé anglais et le total de ligne pré-calculé", async () => {
    reponse = reservation([{ type: "charge", description: "Linen", qty: 2, lineTotal: 30 }]);
    await expect(beds24.kitLingePris(1)).resolves.toBe(true);
  });

  it("faux sans ligne de linge", async () => {
    reponse = reservation([hebergement, { type: "charge", description: "Taxe de séjour", qty: 1, amount: 32.2 }]);
    await expect(beds24.kitLingePris(1)).resolves.toBe(false);
  });

  it("faux pour un paiement, une remise ou une quantité nulle", async () => {
    reponse = reservation([
      { type: "payment", description: "Paiement kit linge", qty: 1, amount: 60 },
      { type: "charge", description: "Remise kit linge", qty: 1, amount: -15 },
      { type: "charge", description: "Kit linge", qty: 0, amount: 15 },
    ]);
    await expect(beds24.kitLingePris(1)).resolves.toBe(false);
  });

  it("faux pour le kit bébé, prêté gratuitement", async () => {
    // La regex accepte « kit » seul : c'est le montant nul qui l'écarte.
    reponse = reservation([{ type: "charge", description: "Kit bébé", qty: 1, amount: 0 }]);
    await expect(beds24.kitLingePris(1)).resolves.toBe(false);
  });

  it("faux pour une réservation introuvable", async () => {
    reponse = { data: [] };
    await expect(beds24.kitLingePris(1)).resolves.toBe(false);
  });

  it("lit les lignes de facture sur la voie de lecture, fraîches", async () => {
    reponse = reservation([]);
    await beds24.kitLingePris(42);
    const url = lectures.at(-1)!;
    expect(url.searchParams.get("id")).toBe("42");
    expect(url.searchParams.get("includeInvoiceItems")).toBe("true");
    expect(echanges.every((rt) => rt === ENV.BEDS24_READ_REFRESH_TOKEN)).toBe(true);
  });
});

describe("STAY_QUOTE.breakdown — grille du tarif direct", () => {
  let breakdown: NonNullable<import("@sejour/socle/lib/stay-quote").StayQuoteConfig["breakdown"]>;
  let services: (typeof import("@/lib/property"))["PROPERTY"]["services"];

  beforeAll(async () => {
    const [{ STAY_QUOTE }, { PROPERTY }] = await Promise.all([import("@/lib/agent"), import("@/lib/property")]);
    breakdown = STAY_QUOTE.breakdown!;
    services = PROPERTY.services;
  });

  const montants = (lines: { id: string; amount: number }[]) =>
    Object.fromEntries(lines.map((l) => [l.id, Math.round(l.amount * 100) / 100]));

  it("garde les taux relevés dans Beds24 le 2026-11-07", () => {
    expect(services.directDiscountPct).toBe(7);
    expect(services.touristTaxPct).toBe(5.5);
    expect(services.cleaningFee).toBe(60);
  });

  it("1 adulte, 2 nuits : nuits −7 %, ménage, taxe 5,5 % des nuits remisées", () => {
    const lines = breakdown({ nightly: [150, 150], adults: 1, children: 0, nights: 2, lang: "fr" });
    expect(lines.map((l) => l.id)).toEqual(["nights", "cleaning", "tax"]);
    expect(montants(lines)).toEqual({ nights: 279, cleaning: 60, tax: 15.35 });
    expect(lines[0].label).toBe("2 nuits au tarif direct");
  });

  it("6 voyageurs : la grille suit le prix par nuit, pas le nombre de voyageurs", () => {
    const nightly = [180, 180, 180];
    const seul = breakdown({ nightly, adults: 1, children: 0, nights: 3, lang: "en" });
    const six = breakdown({ nightly, adults: 4, children: 2, nights: 3, lang: "en" });
    expect(six).toEqual(seul);
    expect(montants(six)).toEqual({ nights: 502.2, cleaning: 60, tax: 27.62 });
    expect(six[0].label).toBe("3 nights at the direct rate");
  });

  it("semaine de Noël (19 → 26/12), prix par nuit variables", () => {
    const nightly = [190, 190, 190, 190, 210, 220, 220];
    const lines = breakdown({ nightly, adults: 2, children: 2, nights: 7, lang: "de" });
    // 1 410 € publiés → 1 311,30 € remisés, taxe 72,12 €.
    expect(montants(lines)).toEqual({ nights: 1311.3, cleaning: 60, tax: 72.12 });
    expect(lines.reduce((s, l) => s + l.amount, 0)).toBeCloseTo(1443.4215, 6);
    expect(lines[0].label).toBe("7 Nächte zum Direktpreis");
  });

  it("langue inconnue : libellés français", () => {
    const lines = breakdown({ nightly: [100], adults: 1, children: 0, nights: 1, lang: "pt" });
    expect(lines.map((l) => l.label)).toEqual(["1 nuit au tarif direct", "Ménage de fin de séjour", "Taxe de séjour"]);
  });
});
