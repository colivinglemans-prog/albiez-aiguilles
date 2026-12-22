import { NextResponse } from "next/server";
import { todayParis } from "@sejour/socle/lib/time";
import { BULLETIN_REVALIDATE_SECONDS, fetchStationBulletin } from "@/lib/station-bulletin";
import { fetchStationNews } from "@/lib/station-news";

/**
 * Le bulletin d'enneigement de la station, en JSON, pour l'article des webcams
 * (`StationBulletin`).
 *
 * **Route publique**, hors du `matcher` du proxy comme `/api/disponibilites` : elle ne
 * renvoie que des chiffres que la station publie elle-même (neige, pistes et remontées
 * ouvertes, risque d'avalanche) et le titre de la dernière nouvelle du domaine publiée par
 * la mairie (`lib/station-news.ts`, facultative : sa panne ne casse rien). Lumiplan n'est appelé qu'une fois par quart d'heure au plus
 * (cache de données de Next), et le CDN sert les rafales.
 *
 * Panne ou bulletin illisible : 502 et un corps sans détail, le composant renvoie alors au
 * bulletin d'origine.
 */
export const runtime = "nodejs";

export async function GET() {
  try {
    const [bulletin, news] = await Promise.all([
      fetchStationBulletin(),
      fetchStationNews(todayParis()),
    ]);
    if (!bulletin) {
      console.error("Bulletin Lumiplan : structure non reconnue");
      return NextResponse.json({ error: "unreadable" }, { status: 502 });
    }
    return NextResponse.json({ ...bulletin, news }, {
      headers: {
        "Cache-Control": `public, s-maxage=${BULLETIN_REVALIDATE_SECONDS}, stale-while-revalidate=3600`,
      },
    });
  } catch (e) {
    console.error("Bulletin Lumiplan :", e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "unavailable" }, { status: 502 });
  }
}
