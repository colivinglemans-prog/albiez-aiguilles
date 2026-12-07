import { NextResponse } from "next/server";
import { FORECAST_REVALIDATE_SECONDS, fetchSnowForecast } from "@/lib/snow-forecast";

/**
 * Prévisions de neige à 6 jours sur trois altitudes du domaine (Open-Meteo), pour l'article
 * des webcams (`SnowForecast`).
 *
 * **Route publique**, hors du `matcher` du proxy comme `/api/station/enneigement` : des
 * prévisions météo publiques, rien d'autre. Open-Meteo est appelé une fois par heure au plus
 * (cache de données de Next) ; c'est le serveur qui l'appelle, le visiteur ne reçoit aucun
 * cookie tiers.
 */
export const runtime = "nodejs";

export async function GET() {
  try {
    const forecast = await fetchSnowForecast();
    return NextResponse.json(forecast, {
      headers: {
        "Cache-Control": `public, s-maxage=${FORECAST_REVALIDATE_SECONDS}, stale-while-revalidate=3600`,
      },
    });
  } catch (e) {
    console.error("Prévisions Open-Meteo :", e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "unavailable" }, { status: 502 });
  }
}
