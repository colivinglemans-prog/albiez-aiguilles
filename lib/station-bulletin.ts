import { PROPERTY } from "@/lib/property";

/**
 * Le bulletin d'enneigement de la station, lu chez Lumiplan (`PROPERTY.links.snowBulletin`).
 *
 * Lumiplan ne publie pas d'API : la page du bulletin est du HTML rendu côté serveur, sans
 * JavaScript, et c'est elle qu'on lit (relevé le 2026-12-07, structure vérifiée sur Albiez
 * hors saison et sur Les Menuires ouvertes). Le découpage est **tolérant** : un champ absent
 * vaut `null`, et un bulletin dont on ne reconnaît plus rien rend `null` — le composant
 * renvoie alors au bulletin d'origine au lieu d'afficher des zéros.
 *
 * Ce qu'on garde, et rien d'autre : les relevés de neige par point de mesure, le risque
 * d'avalanche, les totaux de remontées et de pistes ouvertes, l'heure de mise à jour. Aucun
 * texte libre de la station (« conseil du jour ») : il n'est écrit qu'en une langue.
 */

export interface SnowPoint {
  /** Nom du point de mesure, tel que la station l'écrit (« Albiez-Montrond Chef Lieu »). */
  name: string;
  altitude: number | null;
  /** Neige au sol, en cm. Hors saison la station la remet à 0. */
  depthCm: number | null;
  /** Hauteur de la dernière chute, en cm, et sa date `YYYY-MM-DD`. */
  lastSnowfallCm: number | null;
  lastSnowfallDate: string | null;
  /** Risque d'avalanche de 1 à 5, absent hors saison. */
  avalancheRisk: number | null;
}

export interface OpenCount {
  open: number;
  total: number;
}

/** Une remontée ou une piste de ski alpin, telle que le bulletin la liste. */
export interface DomainItem {
  /** Nom propre, tel que la station l'écrit (« TS Les Echaux », « Alouette »). */
  name: string;
  open: boolean;
}

/** La dernière nouvelle du domaine publiée par la mairie (`lib/station-news.ts`). */
export interface StationNews {
  title: string;
  /** Jour de publication, `YYYY-MM-DD`. */
  date: string;
  url: string;
}

export interface StationBulletin {
  /** Heure de mise à jour, heure de Paris, `YYYY-MM-DDTHH:MM`. */
  updatedAt: string | null;
  points: SnowPoint[];
  /** Remontées mécaniques ouvertes, `null` hors saison (bloc vide). */
  lifts: OpenCount | null;
  /** Pistes de ski alpin ouvertes, toutes couleurs. */
  slopes: OpenCount | null;
  /** Pistes par couleur, quand le bulletin les détaille. */
  slopesByColor: Partial<Record<"green" | "blue" | "red" | "black", OpenCount>>;
  /** Noms des remontées et des pistes **ouvertes**, dans l'ordre du bulletin. */
  openLifts: string[];
  openSlopes: string[];
  /** Ajoutée par la route, jamais par le découpage du bulletin. */
  news?: StationNews | null;
}

const num = (s: string | undefined): number | null => {
  if (s === undefined) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
};

const frDate = (s: string | undefined): string | null => {
  const m = s?.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  return m ? `${m[3]}-${m[2]}-${m[1]}` : null;
};

const clean = (s: string) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\s*-\s*$/, "");

function parsePoint(card: string): SnowPoint | null {
  const name = card.match(/class="bloc_title_text">([^<]*)</)?.[1];
  if (!name) return null;
  const depth = card.match(/image_neige\.svg"[^>]*>\s*<span class="text">\s*(\d+)\s*cm/);
  const last = card.match(
    /calendrier_neige\.svg"[^>]*>\s*<span class="text">\s*(\d+)\s*cm\s*<\/span>\s*<span class="text_italic">\s*([\d/]+)/,
  );
  return {
    name: clean(name),
    altitude: num(card.match(/<h2>\s*-\s*(\d+)\s*m\s*<\/h2>/)?.[1]),
    depthCm: num(depth?.[1]),
    lastSnowfallCm: num(last?.[1]),
    lastSnowfallDate: frDate(last?.[2]),
    avalancheRisk: num(card.match(/avalanche_score"><span class="bold">\s*(\d)/)?.[1]),
  };
}

/** Totaux « ouvert / total » du bloc des pistes et remontées, par type Lumiplan. */
function parseTotals(html: string): Record<string, OpenCount> {
  const totals: Record<string, OpenCount> = {};
  const re =
    /image\/type\/([A-Z_]+)\.svg"[^>]*>\s*<div class="text[^"]*"[^>]*>\s*<span class="strong">\s*(\d+)\s*<\/span>\s*\/\s*(\d+)/g;
  for (const m of html.matchAll(re)) {
    if (!(m[1] in totals)) totals[m[1]] = { open: Number(m[2]), total: Number(m[3]) };
  }
  return totals;
}

const COLORS = [
  ["green", "DOWNHILL_SKIING_GREEN"],
  ["blue", "DOWNHILL_SKIING_BLUE"],
  ["red", "DOWNHILL_SKIING_RED"],
  ["black", "DOWNHILL_SKIING_BLACK"],
] as const;

type SlopeColor = (typeof COLORS)[number][0];

/**
 * La liste détaillée du bulletin : chaque remontée et chaque piste, avec son état.
 *
 * Elle sert à recompter. Les totaux de Lumiplan **ignorent les lignes « hors période »** :
 * le 22 décembre 2026, trois jours après l'ouverture, le bulletin annonçait « 3 / 3 pistes »
 * et « 4 / 4 remontées » alors qu'il listait 31 pistes et 9 remontées. Lu tel quel, le
 * domaine avait l'air entièrement ouvert. On compte donc les lignes « ouvert » sur toutes
 * les lignes listées.
 *
 * Une remontée se reconnaît à sa rubrique (« Remontées Mécaniques », comparée sans accent
 * pour ne pas dépendre de l'encodage), une piste à son type `DOWNHILL_SKIING_<couleur>`.
 * Liaisons, luge, zones ludiques et caisses ne sont ni l'une ni l'autre.
 */
function parseItems(html: string) {
  const lifts: DomainItem[] = [];
  const slopes: (DomainItem & { color: SlopeColor })[] = [];
  for (const section of html.split('<div class="POI_title">').slice(1)) {
    const isLifts = /^\s*<div class="title">\s*Remont/.test(section);
    for (const item of section.split('<div class="POI_info">').slice(1)) {
      const name = item.match(/class="nom">([^<]*)</)?.[1];
      const type = item.match(/image\/type\/([A-Z_]+)\.svg"\s+class="img_type"/)?.[1];
      const state = item.match(/image\/etats\/lp_runway_trail_([a-z_]+)\.svg/)?.[1];
      if (!name || !type || !state) continue;
      const entry = { name: clean(name), open: state === "opened" };
      const color = COLORS.find(([, key]) => key === type)?.[0];
      if (isLifts) lifts.push(entry);
      else if (color) slopes.push({ ...entry, color });
    }
  }
  return { lifts, slopes };
}

const countOpen = (items: DomainItem[]): OpenCount => ({
  open: items.filter((i) => i.open).length,
  total: items.length,
});

export function parseStationBulletin(html: string): StationBulletin | null {
  const updated = html.match(/(\d{2})\/(\d{2})\/(\d{4}) à (\d{2}):(\d{2})/);
  // `meteo_card"` exact : écarte « meteo_card prevision » et « meteo_card terms_… ». Les
  // secteurs du domaine (« Alpin - Mollard »…) ont la même classe : on ne garde que les
  // cartes qui portent un relevé de neige.
  const points = html
    .split('<div class="meteo_card">')
    .slice(1)
    .map(parsePoint)
    .filter(
      (p): p is SnowPoint => p !== null && (p.depthCm !== null || p.lastSnowfallCm !== null),
    );
  const totals = parseTotals(html);
  if (points.length === 0 && Object.keys(totals).length === 0) return null;

  // Hors saison, Lumiplan ne publie aucun total : le domaine est fermé, on ne compte rien.
  const items = parseItems(html);
  const lifts =
    totals.LIFTS && items.lifts.length > 0 ? countOpen(items.lifts) : (totals.LIFTS ?? null);
  const slopes =
    totals.DOWNHILL_SKIING && items.slopes.length > 0
      ? countOpen(items.slopes)
      : (totals.DOWNHILL_SKIING ?? null);

  const slopesByColor: StationBulletin["slopesByColor"] = {};
  for (const [color, key] of COLORS) {
    const ofColor = items.slopes.filter((s) => s.color === color);
    if (slopes && ofColor.length > 0) slopesByColor[color] = countOpen(ofColor);
    else if (totals[key]) slopesByColor[color] = totals[key];
  }

  return {
    updatedAt: updated
      ? `${updated[3]}-${updated[2]}-${updated[1]}T${updated[4]}:${updated[5]}`
      : null,
    points,
    lifts,
    slopes,
    slopesByColor,
    openLifts: lifts ? items.lifts.filter((i) => i.open).map((i) => i.name) : [],
    openSlopes: slopes ? items.slopes.filter((i) => i.open).map((i) => i.name) : [],
  };
}

/**
 * Jours sans chute au-delà desquels, domaine fermé, les relevés ne décrivent plus l'hiver
 * en cours.
 */
export const STALE_AFTER_DAYS = 30;

/**
 * Le bulletin est-il encore celui de l'hiver passé ?
 *
 * L'heure de mise à jour ne le dit pas : Lumiplan la renouvelle chaque soir même quand rien
 * n'a été saisi (relevé le 2026-12-08 : « mis à jour le 7 décembre à 22 h 59 », dernière
 * chute au 19 février, 0 cm au sol). On tient donc le bulletin pour périmé tant que le
 * domaine est fermé (aucun total de remontées ni de pistes) **et** qu'aucun point n'a de
 * chute datée de moins de `STALE_AFTER_DAYS` jours. Le composant n'affiche alors aucun
 * chiffre, à la demande de l'hôte : mieux vaut rien qu'un relevé faux.
 */
export function isBulletinStale(b: StationBulletin, todayIso: string): boolean {
  if (b.lifts || b.slopes) return false;
  const limit = staleLimit(todayIso);
  return !b.points.some((p) => p.lastSnowfallDate !== null && p.lastSnowfallDate >= limit);
}

const staleLimit = (todayIso: string): string => {
  const cutoff = new Date(`${todayIso}T00:00:00Z`);
  cutoff.setUTCDate(cutoff.getUTCDate() - STALE_AFTER_DAYS);
  return cutoff.toISOString().slice(0, 10);
};

/**
 * Ce relevé de neige est-il resté sur l'hiver passé ?
 *
 * Le domaine peut ouvrir sans que la station ait repris ses relevés : le 22 décembre 2026,
 * pistes ouvertes, le bulletin donnait toujours « 0 cm au sol, dernière chute le 19 février ».
 * Un point est tenu pour périmé quand il n'a **pas de neige au sol** et pas de chute de moins
 * de `STALE_AFTER_DAYS` jours. Avec de la neige au sol, une dernière chute ancienne est
 * simplement un mois sec : on l'affiche.
 */
export function isSnowPointStale(p: SnowPoint, todayIso: string): boolean {
  if (p.depthCm !== null && p.depthCm > 0) return false;
  return p.lastSnowfallDate === null || p.lastSnowfallDate < staleLimit(todayIso);
}

/** Quinze minutes : la station met son bulletin à jour une ou deux fois par jour. */
export const BULLETIN_REVALIDATE_SECONDS = 900;

export async function fetchStationBulletin(): Promise<StationBulletin | null> {
  const res = await fetch(`${PROPERTY.links.snowBulletin}&lang=fr&isSoir=false`, {
    next: { revalidate: BULLETIN_REVALIDATE_SECONDS },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Lumiplan ${res.status}`);
  return parseStationBulletin(await res.text());
}
