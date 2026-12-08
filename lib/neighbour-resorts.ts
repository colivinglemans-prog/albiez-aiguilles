import { LOCALE_META, type Locale } from "@/lib/i18n/locales";

/**
 * Les domaines voisins d'Albiez et leurs forfaits, pour l'article « stations voisines ».
 *
 * Une seule source pour les cinq langues : les articles lisent ces nombres et les formatent
 * par `Intl`, aucun n'est recopié dans un texte.
 *
 * **Prix** : tarifs publics adultes de la saison 2026-2027, relevés le 2026-12-08 sur la page
 * de tarifs officielle de chaque domaine (`pricesUrl`). À reprendre chaque automne.
 * **Route** : distance et temps par la route depuis l'appartement (`PROPERTY.geo`), jamais à
 * vol d'oiseau, sans neige, calculés par OSRM puis arrondis vers le haut. Saint-Sorlin et
 * La Chal passent par le col du Mollard, ouvert l'hiver (confirmé par l'hôte le 2026-12-08).
 * **Pistes** : chiffres des domaines, sauf les Sybelles (`slopesKmApprox`, chiffre courant
 * que le domaine ne publie pas).
 */

export const SEASON_LABEL = "2026-2027";
export const PRICES_CHECKED_ON = "2026-12-08";

/** Albiez, référence du comparatif (station-albiez.com/fr/tarifs2). */
export const ALBIEZ_PASS = {
  day: 32.5,
  sixDays: 177,
  /** « 5 jours Albiez + 1 jour Sybelles », accès uniquement par Saint-Jean-d'Arves. */
  withSybelles: { adult: 200, child: 166, senior: 183 },
  pricesUrl: "https://www.station-albiez.com/fr/tarifs2",
  /** Saison du domaine d'Albiez. */
  opens: "2026-12-19",
  closes: "2027-03-21",
} as const;

/** La Chal, porte des Sybelles à Saint-Jean-d'Arves : seule valable avec le forfait combiné. */
export const LA_CHAL = { roadKm: 16, minutes: 30 } as const;

export type NeighbourKey =
  | "karellis"
  | "galibierThabor"
  | "grandDomaine"
  | "sybelles"
  | "valThorensOrelle"
  | "troisVallees";

export interface NeighbourResort {
  key: NeighbourKey;
  /** Nom du domaine, non traduit. */
  name: string;
  /** Stations qui le composent, non traduites. */
  resorts?: string;
  slopesKm: number | null;
  slopesKmApprox?: boolean;
  altitudeMin?: number;
  altitudeMax?: number;
  /** Point d'accès depuis l'appartement, s'il diffère du nom du domaine. */
  access?: string;
  /** Route depuis l'appartement ; `null` quand l'accès est celui d'une autre ligne. */
  roadKm: number | null;
  /** Fourchette de temps de route en minutes, sans neige. */
  minutes: [number, number] | null;
  day: number;
  sixDays: number;
  /** Tarif de haute saison (les autres domaines n'ont qu'un tarif). */
  highSeason?: boolean;
  opens?: string;
  closes?: string;
  pricesUrl: string;
}

/** Dans l'ordre du prix des 6 jours, du moins cher au plus cher. */
export const NEIGHBOURS: NeighbourResort[] = [
  {
    key: "karellis",
    name: "Les Karellis",
    slopesKm: 60,
    altitudeMin: 1600,
    altitudeMax: 2520,
    roadKm: 32,
    minutes: [45, 50],
    day: 36,
    sixDays: 191,
    opens: "2026-12-19",
    closes: "2027-04-10",
    pricesUrl: "https://www.leskarellis.com/fr/tarifs-2026-2027",
  },
  {
    key: "galibierThabor",
    name: "Galibier-Thabor",
    resorts: "Valloire, Valmeinier",
    slopesKm: 160,
    altitudeMax: 2750,
    roadKm: 49,
    minutes: [55, 60],
    day: 54.9,
    sixDays: 278.5,
    pricesUrl: "https://skipass.valloire.com/",
  },
  {
    key: "grandDomaine",
    name: "Le Grand Domaine",
    resorts: "Saint-François-Longchamp, Valmorel",
    slopesKm: 165,
    altitudeMin: 1200,
    altitudeMax: 2832,
    roadKm: 43,
    minutes: [55, 60],
    day: 59.7,
    sixDays: 299.9,
    pricesUrl: "https://skipass.valmorel.com/en/tarifs-forfaits-valmorel",
  },
  {
    key: "sybelles",
    name: "Les Sybelles",
    slopesKm: 310,
    slopesKmApprox: true,
    access: "Saint-Sorlin-d'Arves",
    roadKm: 14,
    minutes: [20, 20],
    day: 60.5,
    sixDays: 307.2,
    opens: "2026-12-12",
    closes: "2027-04-09",
    pricesUrl: "https://www.saintsorlindarves.com/en/skiing-sliding/forfaits-de-ski/sybelles-pass",
  },
  {
    key: "valThorensOrelle",
    name: "Val Thorens-Orelle",
    slopesKm: null,
    access: "Orelle",
    roadKm: 38,
    minutes: [50, 50],
    day: 73.5,
    sixDays: 367.5,
    highSeason: true,
    pricesUrl: "https://ski.valthorens.com/wp-content/uploads/2026/08/TARIFS-HIVER-20262027-2.pdf",
  },
  {
    key: "troisVallees",
    name: "Les 3 Vallées",
    slopesKm: 600,
    access: "Orelle",
    roadKm: null,
    minutes: null,
    day: 84.2,
    sixDays: 421,
    highSeason: true,
    pricesUrl: "https://ski.valthorens.com/wp-content/uploads/2026/08/TARIFS-HIVER-20262027-2.pdf",
  },
];

export const neighbour = (key: NeighbourKey): NeighbourResort =>
  NEIGHBOURS.find((r) => r.key === key)!;

/** Un prix en euros, à la typographie de la langue (« 32,50 € », « €32.50 »). */
export const euro = (locale: Locale, v: number) =>
  new Intl.NumberFormat(LOCALE_META[locale].bcp47, {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: Number.isInteger(v) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(v);

/** Un nombre à la typographie de la langue (« 1 600 », « 1,600 »). */
export const num = (locale: Locale, v: number) => v.toLocaleString(LOCALE_META[locale].bcp47);

/** Une date `YYYY-MM-DD` en toutes lettres, sans l'année si `withYear` est faux. */
export const longDate = (locale: Locale, iso: string, withYear = true) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString(LOCALE_META[locale].bcp47, {
    day: "numeric",
    month: "long",
    ...(withYear ? { year: "numeric" } : {}),
    timeZone: "UTC",
  });
