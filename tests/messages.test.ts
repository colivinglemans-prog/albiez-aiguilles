import { describe, expect, it } from "vitest";
import { validateTemplates } from "@sejour/socle/lib/guest-messaging/validate";
import { renderMessage } from "@sejour/socle/lib/guest-messaging/dispatch";
import { LOCALES } from "@sejour/socle/lib/locales";
import { TEMPLATES } from "@/lib/messages/templates";

/**
 * Les textes des messages voyageurs : toute erreur bloque le build. Langue manquante, variable
 * oubliée dans une traduction, reste de syntaxe Beds24, numéro ou code écrit en dur (le dépôt est
 * public), lien dans une variante qui n'en veut pas, trou au rendu…
 */
describe("messages voyageurs d'Albiez", () => {
  const findings = validateTemplates(TEMPLATES);

  it("aucune erreur dans les textes", () => {
    expect(findings.filter((f) => f.level === "error")).toEqual([]);
  });

  it("avertissements connus seulement", () => {
    // Liens envoyés à Booking.com : assumé tant que la mesure côté voyageur n'est pas faite.
    const unexpected = findings.filter((f) => f.level === "warning" && f.code !== "links");
    expect(unexpected).toEqual([]);
  });

  it("chaque message se rend dans les cinq langues, avec et sans prénom", () => {
    const vars = {
      guideArrivee: "https://exemple.fr/guide-arrivee",
      guide: "https://exemple.fr/guide",
      telephone: "+33 0 00 00 00 00",
      whatsapp: "https://wa.me/0",
      code: "0000",
      adresse: "Rue Exemple, Ville",
      arrivee: "samedi 19 décembre",
      depart: "samedi 26 décembre",
      nuits: "7",
      adultes: "4",
      enfants: "2",
      avisGoogle: "https://g.page/r/exemple/review",
    };
    for (const t of TEMPLATES) {
      for (const locale of LOCALES) {
        for (const prenom of ["Test", undefined]) {
          const r = renderMessage(t, { channel: "Airbnb", locale }, { ...vars, prenom, kitAbsent: "1", prixKit: "15 €", viaAirbnb: "1", pneus: "1", ski: "1", tardif: "1" });
          expect(r.text).not.toMatch(/\{\{|\}\}|undefined/);
          if (!prenom) expect(r.text).not.toMatch(/^\S+ ,/);
        }
      }
    }
  });

  it("la veille du départ : Google seul en direct, la plateforme puis Google ailleurs (2026-12-05)", () => {
    const t = TEMPLATES.find((x) => x.id === "depart")!;
    const base = { avisGoogle: "https://g.page/r/exemple/review" };
    for (const locale of LOCALES) {
      const direct = renderMessage(t, { channel: "Direct", locale }, { ...base, direct: "1" }).text;
      const ota = renderMessage(t, { channel: "Airbnb", locale }, base).text;
      expect(direct).toContain(base.avisGoogle);
      expect(ota).toContain(base.avisGoogle);
      expect(direct).not.toMatch(/plateforme|platform|Plattform|plataforma|piattaforma/);
      expect(ota).toMatch(/plateforme|platform|Plattform|plataforma|piattaforma/);
    }
  });

  it("signé Alexandre seul (décision du 2026-11-08), jamais Coliving Barbusse", () => {
    for (const t of TEMPLATES) for (const l of LOCALES) {
      expect(t.body[l]).toMatch(/\nAlexandre$/);
      expect(t.body[l]).not.toMatch(/Isabelle/);
      expect(t.body[l]).not.toMatch(/Barbusse|Coliving/i);
    }
  });
});

describe("garde-fous propres à Albiez (le-dahu)", () => {
  it("le faux positif du 2026-11-08 n'est plus reconnu comme un envoi du code", async () => {
    const { ledgerFromThread } = await import("@sejour/socle/lib/guest-messaging/ledger");
    const thread = [{ source: "host", time: "2026-09-22T18:07:58Z", message: "Bonsoir,\nc'est noté pour l'heure d'arrivée.\nJe vous transmettrez le code de la boite à clef plus tard." }];
    expect(ledgerFromThread(thread, TEMPLATES)).toEqual([]);
    const real = [{ source: "host", time: "2026-11-02T07:01:25Z", message: "Bonjour,\n\nun petit message pour vous donner le code de la boite à clef : 0000" }];
    expect(ledgerFromThread(real, TEMPLATES).map((e) => e.templateId)).toEqual(["code-boite"]);
  });

  it("les pneus suivent la période légale (1er novembre – 31 mars), pas le domaine skiable", async () => {
    const { overlapsTyreSeason } = await import("@/lib/messages/engine");
    expect(overlapsTyreSeason("2026-11-20", "2026-11-22")).toBe(true);
    expect(overlapsTyreSeason("2027-03-30", "2027-04-02")).toBe(true);
    expect(overlapsTyreSeason("2027-04-01", "2027-04-05")).toBe(false);
    expect(overlapsTyreSeason("2027-10-29", "2027-10-31")).toBe(false);
  });

  it("HIVERS couvre la fenêtre lue par la messagerie (120 jours) — sinon, ajouter l'hiver suivant", async () => {
    const { HIVERS } = await import("@/lib/seasons");
    const { todayParis } = await import("@sejour/socle/lib/time");
    const { addDays } = await import("@sejour/socle/lib/guest-messaging/schedule");
    const horizon = addDays(todayParis(), 120);
    const lastWinterEnd = HIVERS.map((h) => h.fin).sort().at(-1)!;
    // Hors saison, l'horizon peut dépasser la fin du dernier hiver sans en manquer un : on ne
    // signale que si l'horizon atteint novembre suivant cette fin.
    const nextNovember = `${Number(lastWinterEnd.slice(0, 4))}-11-01`;
    expect(horizon < nextNovember, `Ajouter l'hiver ${nextNovember.slice(0, 4)}-${Number(nextNovember.slice(0, 4)) + 1} dans HIVERS (lib/seasons.ts)`).toBe(true);
  });

  it("dernière minute : pas d'avant-arrivée, l'essentiel part avec le code — et aucune réservation entre les deux", async () => {
    const { isLateBooking: lateBy } = await import("@sejour/socle/lib/guest-messaging/schedule");
    const isLateBooking = (b: { arrival: string; bookingTime?: string }) => lateBy(b, 48);
    const { messageState } = await import("@sejour/socle/lib/guest-messaging/schedule");
    const pre = TEMPLATES.find((t) => t.id === "avant-arrivee")!;
    const base = { id: 1, status: "confirmed", channel: "Booking.com" as const, arrival: "2026-12-20", departure: "2026-12-23", locale: "fr" as const, localeSource: "beds24" as const, infoCodes: [], ledger: [] };
    const now = new Date("2026-12-19T12:00:00Z");
    for (const bookingTime of ["2026-12-17T22:59:00Z", "2026-12-17T23:01:00Z", "2026-12-19T11:00:00Z"]) {
      const late = isLateBooking({ arrival: base.arrival, bookingTime });
      const excluded = messageState({ ...base, bookingTime }, pre, now).kind === "excluded";
      expect(late, bookingTime).toBe(excluded);
    }
  });

  it("le bloc « tardif » du code dit le linge selon le canal, et rien sans réservation tardive", () => {
    const code = TEMPLATES.find((t) => t.id === "code-boite")!;
    const vars = { guideArrivee: "https://exemple.fr/a", telephone: "+33 0", code: "0000" };
    const plain = renderMessage(code, { channel: "Booking.com", locale: "fr" }, { ...vars, kitInclus: "1", pneus: "1" }).text;
    expect(plain).not.toContain("kit linge");
    const late = renderMessage(code, { channel: "Booking.com", locale: "fr" }, { ...vars, kitInclus: "1", pneus: "1", tardif: "1" }).text;
    expect(late).toContain("kit linge vous attend");
    expect(late).toContain("pneus neige");
    const airbnb = renderMessage(code, { channel: "Airbnb", locale: "fr" }, { ...vars, kitAbsent: "1", prixKit: "15 €", viaAirbnb: "1", tardif: "1" }).text;
    expect(airbnb).toContain("centre de résolution Airbnb");
  });
});

describe("réservations lointaines (2026-11-21)", () => {
  it("fusion sans doublon, la lecture principale fait foi", async () => {
    const { mergeBookings } = await import("@/lib/messages/engine");
    expect(mergeBookings([{ id: 1, v: "a" }], [{ id: 1, v: "b" }, { id: 2, v: "b" }])).toEqual([{ id: 1, v: "a" }, { id: 2, v: "b" }]);
  });
});

describe("tout en réel (2026-12-13)", () => {
  it("le « Avant l'arrivée » programmé sur Airbnb est reconnu comme envoyé (texte du fil, chiffres masqués)", async () => {
    const { ledgerFromThread } = await import("@sejour/socle/lib/guest-messaging/ledger");
    const message = "Bonjour Test,\n\nNous sommes ravis de vous accueillir le 19 déc. 2026 dans notre appartement !\nMalgrès que nous soyons Superhôte, n'hésitez pas à nous faire des retours positif ou négatif";
    expect(ledgerFromThread([{ source: "host", time: "2026-12-12T09:03:33Z", message }], TEMPLATES).map((e) => e.templateId)).toEqual(["avant-arrivee"]);
    // Un simple mot de bienvenue ne compte pas.
    expect(ledgerFromThread([{ source: "host", time: "2026-12-12T09:03:33Z", message: "Nous sommes ravis de vous accueillir !" }], TEMPLATES)).toEqual([]);
  });

  it("la confirmation d'une directe montre les montants, et « reste » seulement après un paiement", () => {
    const conf = TEMPLATES.find((t) => t.id === "confirmation")!;
    const base = { arrivee: "samedi 19 décembre", depart: "samedi 26 décembre", nuits: "7", adultes: "2", adresse: "Rue Exemple", guide: "https://exemple.fr/g", telephone: "+33 0", whatsapp: "https://wa.me/0", kitAbsent: "1", prixKit: "15 €" };
    const sansPaiement = renderMessage(conf, { channel: "Direct", locale: "fr" }, { ...base, montantTotal: "980,00 €" }).text;
    expect(sansPaiement).toContain("Montant total : 980,00 €");
    expect(sansPaiement).not.toContain("Reste à régler");
    const paye = renderMessage(conf, { channel: "Direct", locale: "fr" }, { ...base, montantTotal: "980,00 €", montantPaye: "294,00 €", montantReste: "686,00 €" }).text;
    expect(paye).toContain("Déjà réglé : 294,00 €");
    expect(paye).toContain("Reste à régler : 686,00 €");
    expect(renderMessage(conf, { channel: "Airbnb", locale: "fr" }, base).text).not.toContain("Montant total");
  });
});
