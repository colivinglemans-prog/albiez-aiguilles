import type { Beds24Booking, Beds24Message } from "@sejour/socle/lib/beds24-types";
import { messagingChannel, realGuestEmail } from "@sejour/socle/lib/guest-messaging/channel-rules";
import { sendNow, sendPlanned, type DispatchDeps, type DispatchItemResult, type DispatchResult } from "@sejour/socle/lib/guest-messaging/dispatch";
import { pickGuestLocale } from "@sejour/socle/lib/guest-messaging/language";
import {
  ledgerCode,
  ledgerFromInfoItems,
  ledgerFromThread,
  ledgerText,
  testLedgerCode,
  testLedgerFromInfoItems,
} from "@sejour/socle/lib/guest-messaging/ledger";
import {
  buildGuestMessagesReport,
  buildPreview,
  parseModes,
  type GuestMessagePreview,
  type GuestMessagesReport,
  type TemplateMode,
} from "@sejour/socle/lib/guest-messaging/overview";
import { paymentSummary } from "@sejour/socle/lib/guest-messaging/alerts";
import type { Vars } from "@sejour/socle/lib/guest-messaging/render";
import { addDays, isLateBooking, nightsOf, planByMode } from "@sejour/socle/lib/guest-messaging/schedule";
import { createSmtpTransport, smtpConfigFrom, testRecipientFrom } from "@sejour/socle/lib/guest-messaging/smtp";
import type { MessageTemplate, MessagingBooking, PlannedMessage } from "@sejour/socle/lib/guest-messaging/types";
import { todayParis } from "@sejour/socle/lib/time";
import {
  creditsBeds24,
  ecrireRegistre,
  envoyerMessagePlateforme,
  filReservation,
  kitLingePris,
  messagesHote,
  reservationMessagerie,
  reservationsCreeesDepuis,
  reservationsMessagerie,
  factureReservation,
} from "@/lib/beds24";
import { urlGuideArrivee } from "@/lib/partage-voyageur";
import { PROPERTY, SITE_URL } from "@/lib/property";
import { saisonsEntre } from "@/lib/seasons";
import { LATE_BOOKING_HOURS, TEMPLATES } from "./templates";

/**
 * La messagerie voyageur d'Albiez : ce que le moteur du socle (`@sejour/socle/lib/guest-messaging`)
 * ne peut pas savoir seul.
 *
 * - **Réservations** : lues avec le jeton de messagerie (prénom, adresse, langue), fraîches.
 * - **Registre** : les `infoItems` `MSG_*` (jeton d'écriture), plus les messages de l'hôte
 *   reconnus dans les fils — c'est ce qui reprend l'historique des envois faits à la main.
 * - **Variables** : URL des guides dans la langue, contact, code de la boîte à clés (variable
 *   d'environnement, lue à l'envoi), kit linge selon le canal, hiver selon les **dates du séjour**
 *   (jamais `currentSeason()`, faite pour la vitrine).
 * - **Modes** : `MESSAGES_MODES` (`avant-arrivee:test,code-boite:shadow,…`), **ombre par défaut** ;
 *   `MESSAGES_KILL_SWITCH=1` coupe tout envoi. En `test`, la copie part à `MESSAGES_TEST_TO`, à
 *   défaut à l'expéditeur SMTP (`contact@albiez-aiguilles.fr`), et rien au voyageur.
 * - **Dernière minute** : `tardif` quand la réservation est prise moins de `LATE_BOOKING_HOURS`
 *   avant le jour d'arrivée — le message du code reprend alors l'essentiel de l'avant-arrivée.
 *
 * Aucune donnée du voyageur ni aucun texte rendu ne sort de ce module, sauf vers Beds24 ou le
 * serveur SMTP. L'aperçu passe par `buildPreview`, qui masque tout sauf le prénom.
 */

/** Fenêtre lue : les séjours terminés depuis 60 jours (historique) jusqu'aux arrivées à 4 mois. */
const PAST_DAYS = 60;
const AHEAD_DAYS = 120;
/** Réservations créées depuis 3 jours, lues en plus quelle que soit leur arrivée (confirmation : 24 h de rattrapage). */
const RECENT_DAYS = 3;
/** Plafond d'envois par passage du cron : au-delà, rien ne part (un pic est un bug). */
export const CAP = 5;

/**
 * Lien d'avis Google de la fiche (« Partager le lien d'avis » du Business Profile, 2026-12-05) :
 * ouvre directement le formulaire d'avis, contrairement à `PROPERTY.googleMaps` qui ouvre la carte.
 */
const GOOGLE_REVIEW_URL = "https://g.page/r/CeibKYHcyivUEBI/review";

const IDS = TEMPLATES.map((t) => t.id);

/** Modes effectifs. L'interrupteur général donne des modes tous `off` — c'est ce que voit le moteur. */
export function modes(): { modes: Record<string, TemplateMode>; display: Record<string, TemplateMode>; killSwitch: boolean } {
  return parseModes(IDS, process.env.MESSAGES_MODES, process.env.MESSAGES_KILL_SWITCH?.trim() === "1");
}

type Row = MessagingBooking & { firstName?: string; adults?: number; children?: number };

function toMessagingBooking(b: Beds24Booking, thread: readonly Beds24Message[]): Row {
  const { locale, source } = pickGuestLocale({ lang: b.lang, country: b.country });
  return {
    id: b.id,
    status: b.status,
    channel: messagingChannel(b),
    arrival: b.arrival,
    departure: b.departure,
    bookingTime: b.bookingTime,
    locale,
    localeSource: source,
    email: realGuestEmail(b.email),
    infoCodes: (b.infoItems ?? []).map((i) => i.code),
    ledger: [...ledgerFromInfoItems(b.infoItems, IDS), ...ledgerFromThread(thread, TEMPLATES)],
    testLedger: testLedgerFromInfoItems(b.infoItems, IDS),
    firstName: b.firstName?.trim() || undefined,
    adults: b.numAdult,
    children: b.numChild,
  };
}

/**
 * La propriété d'Albiez. **Échoue fermé** (cerbere) : sans `BEDS24_PROPERTY_ID`, rien n'est lu ni
 * envoyé — le jeton de messagerie du sous-compte pourrait voir d'autres propriétés du compte.
 */
function propertyId(): number {
  const id = Number(process.env.BEDS24_PROPERTY_ID);
  if (!Number.isSafeInteger(id) || id <= 0) throw new Error("BEDS24_PROPERTY_ID n'est pas défini");
  return id;
}

/** Réservations de la fenêtre, avec leur registre et l'historique des fils. */
async function loadRows(): Promise<Row[]> {
  const today = todayParis();
  const [main, recent, host] = await Promise.all([
    reservationsMessagerie({ departDu: addDays(today, -PAST_DAYS), arriveeAu: addDays(today, AHEAD_DAYS) }),
    recentBookings(),
    messagesHote(PAST_DAYS + AHEAD_DAYS),
  ]);
  const byBooking = new Map<number, Beds24Message[]>();
  for (const m of host) byBooking.set(m.bookingId, [...(byBooking.get(m.bookingId) ?? []), m]);
  // Le filtre de propriété après la fusion : il vaut pour les deux lectures.
  return mergeBookings(main, recent)
    .filter((b) => b.propertyId === propertyId())
    .map((b) => toMessagingBooking(b, byBooking.get(b.id) ?? []));
}

/**
 * Fusion de la lecture principale (arrivées à 120 jours) et des réservations créées récemment,
 * sans doublon : la première lecture fait foi pour une réservation présente dans les deux.
 */
export function mergeBookings<T extends { id: number }>(main: readonly T[], recent: readonly T[]): T[] {
  const seen = new Set(main.map((b) => b.id));
  return [...main, ...recent.filter((b) => !seen.has(b.id))];
}

/** Lecture des réservations récentes, **isolée** : un échec n'empêche jamais le passage principal. */
async function recentBookings(): Promise<Beds24Booking[]> {
  try {
    return await reservationsCreeesDepuis(new Date(Date.now() - RECENT_DAYS * 86_400_000).toISOString());
  } catch (e) {
    console.error(JSON.stringify({ scope: "guest-message", event: "failed", reason: "recent-bookings", error: e instanceof Error ? e.name : typeof e }));
    return [];
  }
}

async function reload(id: number): Promise<Row | null> {
  const [b, thread] = await Promise.all([reservationMessagerie(id), filReservation(id)]);
  if (!b || b.propertyId !== propertyId()) return null;
  return toMessagingBooking(b, thread);
}

/** Valeurs des variables, en clair. Ne sortent que vers Beds24, le SMTP, ou `buildPreview` (masquées). */
async function variables(b: Row, t: MessageTemplate): Promise<Vars> {
  const vars: Record<string, string | undefined> = {
    ...(t.id === "confirmation" && b.channel === "Direct" ? await montants(b) : {}),
    prenom: b.firstName,
    guideArrivee: urlGuideArrivee(b.locale),
    // Ancres stables du guide (#reserver, #preparer, #sur-place) : la confirmation pointe vers
    // « préparer », comme celle de Beds24 ; les autres messages vers ce qui se fait sur place.
    guide: `${SITE_URL}/${b.locale}/guide#${t.id === "confirmation" ? "preparer" : "sur-place"}`,
    telephone: formatPhone(PROPERTY.contact.phone),
    whatsapp: PROPERTY.contact.whatsapp,
    adresse: PROPERTY.address.full,
    avisGoogle: GOOGLE_REVIEW_URL,
    ...stayVars(b),
  };
  if (t.variables.includes("code")) vars.code = process.env.ALBIEZ_CODE_BOITE_A_CLES?.trim() || undefined;
  if (t.optionalVariables?.includes("kitInclus")) {
    const kit = await linenOf(b);
    if (kit === "included") vars.kitInclus = "1";
    if (kit === "absent") {
      vars.kitAbsent = "1";
      vars.prixKit = `${PROPERTY.linen.pricePerPerson} €`;
      // Chez Airbnb, le kit se règle par le centre de résolution, jamais par un lien.
      if (b.channel === "Airbnb") vars.viaAirbnb = "1";
    }
  }
  // Réservation directe : pas de plateforme où laisser un avis, la demande ne parle que de Google.
  if (t.optionalVariables?.includes("direct") && b.channel === "Direct") vars.direct = "1";
  if (t.optionalVariables?.includes("pneus") && overlapsTyreSeason(b.arrival, b.departure)) vars.pneus = "1";
  if (t.optionalVariables?.includes("tardif") && isLateBooking(b, LATE_BOOKING_HOURS)) vars.tardif = "1";
  // Une nuit : le départ (message de confort) saute, ses consignes de clés passent dans le code.
  if (t.optionalVariables?.includes("uneNuit") && nightsOf(b) === 1) vars.uneNuit = "1";
  if (t.optionalVariables?.includes("ski") && saisonsEntre(b.arrival, b.departure).some((s) => s.saison === "hiver")) {
    vars.ski = "1";
  }
  return vars;
}

/**
 * Le kit linge selon le canal (`docs/auto-actions-beds24.md`) : obligatoire et inclus chez
 * Booking.com, non inclus chez Airbnb (il se règle par le centre de résolution), option payante
 * en direct — lue dans la facture. Inconnu ailleurs : le message n'en parle pas.
 */
async function linenOf(b: Row): Promise<"included" | "absent" | null> {
  if (b.channel === "Booking.com") return "included";
  if (b.channel === "Airbnb") return "absent";
  if (b.channel === "Direct") return (await kitLingePris(b.id)) ? "included" : "absent";
  return null;
}

/**
 * Le séjour recoupe-t-il la période d'équipement hiver obligatoire en Savoie (loi Montagne II :
 * du 1er novembre au 31 mars) ? Indépendant des dates du domaine skiable (le-dahu) : un séjour
 * de fin novembre doit recevoir le rappel des pneus, pas celui des skis.
 */
export function overlapsTyreSeason(arrival: string, departure: string): boolean {
  // Un jour du séjour (nuits comprises, départ exclu) tombe-t-il en novembre…mars ?
  for (let d = arrival; d < departure; d = addDays(d, 1)) {
    const month = Number(d.slice(5, 7));
    if (month >= 11 || month <= 3) return true;
  }
  return false;
}

/** Dates, nuits et voyageurs de la confirmation, dans la langue du voyageur. */
function stayVars(b: Row): Record<string, string | undefined> {
  const fmt = (day: string) =>
    new Intl.DateTimeFormat(b.locale === "en" ? "en-GB" : b.locale, { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
      new Date(`${day}T00:00:00Z`),
    );
  return {
    arrivee: fmt(b.arrival),
    depart: fmt(b.departure),
    nuits: String(nightsOf(b)),
    adultes: b.adults ? String(b.adults) : undefined,
    enfants: b.children ? String(b.children) : undefined,
  };
}

/** « +33620921005 » → « +33 6 20 92 10 05 ». */
function formatPhone(e164: string): string {
  const m = /^\+33(\d)(\d{2})(\d{2})(\d{2})(\d{2})$/.exec(e164);
  return m ? `+33 ${m.slice(1).join(" ")}` : e164;
}

/** Délai maximal d'attente du paiement avant d'envoyer la confirmation d'une directe sans « déjà réglé ». */
const PAYMENT_WAIT_MS = 2 * 3_600_000;

/** Récapitulatif de facture d'une directe, dans la langue du voyageur ; vide si la facture ne se lit pas. */
async function montants(b: Row): Promise<Record<string, string | undefined>> {
  try {
    const sum = paymentSummary(await factureReservation(b.id));
    if (sum.total <= 0) return {};
    const eur = (n: number) => new Intl.NumberFormat(b.locale === "en" ? "en-GB" : b.locale, { style: "currency", currency: "EUR" }).format(n);
    return {
      montantTotal: eur(sum.total),
      ...(sum.hasPayment ? { montantPaye: eur(sum.paid), montantReste: eur(sum.due) } : {}),
    };
  } catch {
    return {};
  }
}

/**
 * Confirmation d'une directe : on attend que le paiement Stripe soit inscrit (décision de l'hôte du
 * 2026-12-13), au plus 2 h après la création ; sans date de création lisible, on n'attend pas.
 */
async function awaitingPayment(b: MessagingBooking): Promise<boolean> {
  const created = b.bookingTime && /(Z|[+-]\d{2}:?\d{2})$/.test(b.bookingTime) ? Date.parse(b.bookingTime) : NaN;
  if (Number.isNaN(created) || Date.now() - created > PAYMENT_WAIT_MS) return false;
  try {
    return !paymentSummary(await factureReservation(b.id)).hasPayment;
  } catch {
    return false;
  }
}

function deps(): DispatchDeps {
  const smtp = smtpConfigFrom(process.env);
  const testTo = testRecipientFrom(process.env);
  return {
    reload,
    variables: (b, t) => variables(b as Row, t),
    async ready(b, t) {
      if (t.variables.includes("code") && !process.env.ALBIEZ_CODE_BOITE_A_CLES?.trim()) return { ok: false, reason: "no-access-code" };
      if (t.id === "confirmation" && b.channel === "Direct" && (await awaitingPayment(b))) return { ok: false, reason: "awaiting-payment" };
      return { ok: true };
    },
    reserve: (b, t, e) => ecrireRegistre(b.id, ledgerCode(t.id, "pending"), ledgerText({ ...e, version: t.version })),
    confirm: (b, t, e) => ecrireRegistre(b.id, ledgerCode(t.id, "sent"), ledgerText({ ...e, version: t.version })),
    platform: envoyerMessagePlateforme,
    // Le nom d'expéditeur des e-mails Beds24 du sous-compte (réglé le 2026-11-07), pour que le
    // voyageur reconnaisse l'expéditeur.
    email: smtp ? createSmtpTransport({ ...smtp, fromName: smtp.fromName ?? "Appart au Chalet du Hameau des Aiguilles" }) : null,
    test: testTo
      ? { to: testTo, record: (b, t, e) => ecrireRegistre(b.id, testLedgerCode(t.id), ledgerText({ ...e, version: t.version })) }
      : undefined,
  };
}

/** Écran de suivi : toutes les réservations de la fenêtre, ou une seule. */
export async function report(bookingId?: number): Promise<GuestMessagesReport> {
  const rows = await loadRows();
  const { display, killSwitch } = modes();
  return buildGuestMessagesReport({
    bookings: bookingId === undefined ? rows : rows.filter((r) => r.id === bookingId),
    templates: TEMPLATES,
    modes: display,
    killSwitch,
    now: new Date(),
    quotaRemaining: creditsBeds24(),
  });
}

/** Aperçu d'un message pour une réservation — variables masquées sauf le prénom. */
export async function preview(bookingId: number, templateId: string): Promise<GuestMessagePreview | null> {
  const t = TEMPLATES.find((x) => x.id === templateId);
  const b = await reload(bookingId);
  if (!t || !b) return null;
  return buildPreview(t, b, await variables(b, t));
}

/** Passage du cron. */
export async function runCron(
  now = new Date(),
): Promise<DispatchResult & { planned: number; orphans: { bookingId: number; templateId: string }[]; plan: PlannedMessage[]; bookings: MessagingBooking[] }> {
  const rows = await loadRows();
  const { modes: m } = modes();
  const plan = planByMode(rows, TEMPLATES, now, m);
  const result = await sendPlanned(plan, TEMPLATES, deps(), { now, cap: CAP, modes: m });
  return {
    ...result,
    planned: plan.filter((p) => p.state.kind === "due").length,
    // Envois commencés jamais confirmés : jamais renvoyés, signalés à l'hôte.
    orphans: plan.filter((p) => p.state.kind === "orphan" && m[p.templateId] === "live").map(({ bookingId, templateId }) => ({ bookingId, templateId })),
    // Pour l'alerte « message non envoyé » (`undeliveredFindings`), calculée par la route du cron.
    plan,
    bookings: rows,
  };
}

/** Envoi manuel depuis le dashboard. */
export async function sendOne(bookingId: number, templateId: string): Promise<DispatchItemResult | null> {
  const t = TEMPLATES.find((x) => x.id === templateId);
  if (!t) return null;
  return sendNow(bookingId, t, deps(), { now: new Date(), modes: modes().modes });
}

export const TEMPLATE_IDS = IDS;
