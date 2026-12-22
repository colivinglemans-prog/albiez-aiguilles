import { PROPERTY } from "@/lib/property";
import { BULLETIN_REVALIDATE_SECONDS, type StationNews } from "@/lib/station-bulletin";

/**
 * La dernière nouvelle du domaine skiable publiée par la mairie sur illiwap
 * (`PROPERTY.links.stationNews`).
 *
 * Elle complète le bulletin Lumiplan, que la station ne tient pas toujours à jour : le
 * 20 décembre 2026 la mairie annonçait l'ouverture de quatre pistes pour le lendemain, et le
 * 22 le bulletin n'en montrait qu'une. On ne reprend que **le titre, le jour et le lien** :
 * le texte est écrit en français seulement, et il appartient à la mairie.
 *
 * La page des actualités est du HTML rendu côté serveur, balisé `NewsArticle` (relevé le
 * 2026-12-22). Toutes les nouvelles de la commune y passent (conseil municipal, cinéma,
 * affouage) : on ne garde que celles dont le titre parle du domaine skiable.
 */

/** Au-delà, une nouvelle ne décrit plus l'état du domaine. */
export const NEWS_MAX_AGE_DAYS = 10;

const ABOUT_THE_SLOPES = /domaine skiable|pistes?\b|remont[ée]es/i;

const decode = (s: string) =>
  s
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();

/** La nouvelle du domaine la plus récente, si elle a moins de `NEWS_MAX_AGE_DAYS` jours. */
export function parseStationNews(html: string, todayIso: string): StationNews | null {
  const origin = new URL(PROPERTY.links.stationNews).origin;
  const cutoff = new Date(`${todayIso}T00:00:00Z`);
  cutoff.setUTCDate(cutoff.getUTCDate() - NEWS_MAX_AGE_DAYS);
  const limit = cutoff.toISOString().slice(0, 10);

  const news: StationNews[] = [];
  for (const block of html.split('itemtype="https://schema.org/NewsArticle"').slice(1)) {
    const title = block.match(/itemprop="headline"[^>]*>([^<]+)</)?.[1];
    const date = block.match(/itemprop="datePublished" content="(\d{4}-\d{2}-\d{2})/)?.[1];
    const url = block.match(/itemprop="url" content="([^"]+)"/)?.[1];
    if (!title || !date || !url) continue;
    // Jamais un lien vers ailleurs que le site de la mairie, quoi que dise la page.
    if (!url.startsWith(`${origin}/`)) continue;
    if (date < limit || !ABOUT_THE_SLOPES.test(title)) continue;
    news.push({ title: decode(title), date, url });
  }
  news.sort((a, b) => b.date.localeCompare(a.date));
  return news[0] ?? null;
}

/**
 * Ne lève jamais : une panne d'illiwap ne doit pas priver la page du bulletin. Elle rend
 * `null`, et le bloc s'affiche sans la nouvelle.
 */
export async function fetchStationNews(todayIso: string): Promise<StationNews | null> {
  try {
    const res = await fetch(PROPERTY.links.stationNews, {
      next: { revalidate: BULLETIN_REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`illiwap ${res.status}`);
    return parseStationNews(await res.text(), todayIso);
  } catch (e) {
    console.error("Nouvelles illiwap :", e instanceof Error ? e.message : e);
    return null;
  }
}
