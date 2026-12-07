import { PROPERTY, RESORT } from "@/lib/property";

/**
 * Prévisions de neige à 6 jours, à trois altitudes du domaine, par Open-Meteo.
 *
 * Pourquoi pas le widget snow-forecast : il dépose des cookies dès son chargement (un
 * identifiant de visiteur de 20 ans), ce qui imposait un clic d'accord, le site n'ayant pas
 * de bandeau. Open-Meteo est appelé **par le serveur** : le visiteur ne parle qu'à ce site,
 * aucun cookie tiers (décision de l'hôte, 2026-12-07). Service gratuit, sans clé, données
 * sous licence CC BY 4.0 : le crédit « Open-Meteo » est obligatoire sous le tableau.
 *
 * Aucune altitude écrite ici : bas et haut des pistes viennent de `RESORT`, le milieu est
 * calculé entre les deux ; la position est celle du logement (`PROPERTY.geo`).
 */

export const FORECAST_DAYS = 6;

export interface ForecastDay {
  /** `YYYY-MM-DD`, jour de Paris. */
  date: string;
  snowCm: number;
  rainMm: number;
  tempMin: number;
  tempMax: number;
}

export interface AltitudeForecast {
  altitude: number;
  days: ForecastDay[];
}

export function forecastAltitudes(): number[] {
  const mid = Math.round((RESORT.altitudeMin + RESORT.altitudeMax) / 2 / 10) * 10;
  return [RESORT.altitudeMax, mid, RESORT.altitudeMin];
}

interface OpenMeteoDaily {
  time: string[];
  snowfall_sum: (number | null)[];
  rain_sum: (number | null)[];
  temperature_2m_min: (number | null)[];
  temperature_2m_max: (number | null)[];
}

const round1 = (n: number | null | undefined) => Math.round((n ?? 0) * 10) / 10;

/** Réponse Open-Meteo (une entrée par altitude, dans l'ordre demandé) → prévisions. */
export function parseOpenMeteo(body: unknown, altitudes: number[]): AltitudeForecast[] {
  const list = (Array.isArray(body) ? body : [body]) as { daily?: OpenMeteoDaily }[];
  if (list.length !== altitudes.length) throw new Error("Open-Meteo : réponse incomplète");
  return list.map((entry, i) => {
    const d = entry.daily;
    if (!d?.time?.length) throw new Error("Open-Meteo : pas de prévision journalière");
    return {
      altitude: altitudes[i],
      days: d.time.map((date, j) => ({
        date,
        snowCm: round1(d.snowfall_sum[j]),
        rainMm: round1(d.rain_sum[j]),
        tempMin: Math.round(d.temperature_2m_min[j] ?? 0),
        tempMax: Math.round(d.temperature_2m_max[j] ?? 0),
      })),
    };
  });
}

/** Une heure : Open-Meteo recalcule ses modèles toutes les heures au mieux. */
export const FORECAST_REVALIDATE_SECONDS = 3600;

export async function fetchSnowForecast(): Promise<AltitudeForecast[]> {
  const altitudes = forecastAltitudes();
  const { latitude, longitude } = PROPERTY.geo;
  const params = new URLSearchParams({
    latitude: altitudes.map(() => latitude).join(","),
    longitude: altitudes.map(() => longitude).join(","),
    elevation: altitudes.join(","),
    daily: "snowfall_sum,rain_sum,temperature_2m_min,temperature_2m_max",
    timezone: "Europe/Paris",
    forecast_days: String(FORECAST_DAYS),
  });
  const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`, {
    next: { revalidate: FORECAST_REVALIDATE_SECONDS },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Open-Meteo ${res.status}`);
  return parseOpenMeteo(await res.json(), altitudes);
}
