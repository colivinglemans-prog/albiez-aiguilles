"use client";

import { useEffect, useState } from "react";
import { LOCALE_META, type Locale } from "@/lib/i18n/locales";
import type { AltitudeForecast } from "@/lib/snow-forecast";

export interface SnowForecastLabels {
  /** En-tête de la colonne des altitudes. */
  altitude: string;
  /** Légende sous le tableau : unités de la neige et de la pluie. */
  legend: string;
  /** Pour les lecteurs d'écran, devant la neige d'un jour (« neige »). */
  snow: string;
  /** Pour les lecteurs d'écran, devant la pluie d'un jour (« pluie »). */
  rain: string;
  loading: string;
  error: string;
  /** Crédit obligatoire (CC BY 4.0) : « Prévisions Open-Meteo ». */
  credit: string;
  /** Lien vers les prévisions détaillées de snow-forecast.com. */
  more: string;
}

/**
 * Prévisions de neige à 6 jours, aux trois altitudes du domaine, lues en direct par
 * `/api/station/previsions` (Open-Meteo, appelé par le serveur : aucun cookie tiers, donc
 * aucun clic d'accord). Lu au montage, les pages du guide étant statiques.
 *
 * Une ligne ❄ pour la neige, une ligne ☂ pour la pluie, chacune avec son symbole : un jour
 * où il pleut en bas et neige en haut se lit sans légende. Pas de teinte de fond — un bleu
 * se lisait aussi bien « neige » que « pluie » (relevé par l'hôte, 2026-12-07).
 */
export default function SnowForecast({
  locale,
  moreUrl,
  labels,
}: {
  locale: Locale;
  moreUrl: string;
  labels: SnowForecastLabels;
}) {
  const [data, setData] = useState<AltitudeForecast[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    fetch("/api/station/previsions")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((f: AltitudeForecast[]) => alive && setData(f))
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, []);

  const bcp47 = LOCALE_META[locale].bcp47;
  const dayLabel = (iso: string) => {
    const d = new Date(`${iso}T12:00:00Z`);
    return {
      weekday: d.toLocaleDateString(bcp47, { weekday: "short", timeZone: "UTC" }),
      day: d.toLocaleDateString(bcp47, { day: "numeric", timeZone: "UTC" }),
    };
  };
  const fmt = (n: number) => n.toLocaleString(bcp47, { maximumFractionDigits: 0 });

  return (
    <figure className="not-prose my-8">
      <div className="rounded-xl bg-light-bg p-2 sm:p-5">
        {failed ? (
          <p className="m-0 p-2 text-sm text-secondary">{labels.error}</p>
        ) : !data ? (
          <p className="m-0 p-2 text-sm text-secondary">{labels.loading}</p>
        ) : (
          <table className="w-full table-fixed border-separate border-spacing-0.5 text-center text-sm sm:border-spacing-1">
            <thead>
              <tr>
                <th scope="col" className="w-14 text-left text-xs font-normal text-secondary sm:w-20">
                  {labels.altitude}
                </th>
                {data[0].days.map((d) => {
                  const l = dayLabel(d.date);
                  return (
                    <th key={d.date} scope="col" className="font-semibold text-primary">
                      <span className="block text-xs font-normal capitalize text-secondary">
                        {l.weekday}
                      </span>
                      {l.day}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {data.map((row) => (
                <tr key={row.altitude}>
                  <th scope="row" className="whitespace-nowrap text-left text-xs font-semibold text-primary sm:text-sm">
                    {row.altitude.toLocaleString(bcp47)} m
                  </th>
                  {row.days.map((d) => (
                    <td key={d.date} className="rounded-md bg-white px-0.5 py-2 leading-tight">
                      {d.snowCm < 1 && d.rainMm < 1 && <span className="text-secondary">–</span>}
                      {d.snowCm >= 1 && (
                        <span className="block whitespace-nowrap font-semibold text-primary">
                          <span className="sr-only">{labels.snow} </span>
                          <span aria-hidden="true">❄</span>
                          {fmt(d.snowCm)}
                        </span>
                      )}
                      {d.rainMm >= 1 && (
                        <span className="block whitespace-nowrap text-xs text-secondary">
                          <span className="sr-only">{labels.rain} </span>
                          <span aria-hidden="true">☂</span>
                          {fmt(d.rainMm)}
                        </span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {data && !failed && <p className="m-0 mt-2 px-1 text-xs text-secondary">{labels.legend}</p>}
      </div>
      <figcaption className="mt-2 text-sm text-secondary">
        <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">
          {labels.credit}
        </a>
        {" · "}
        <a href={moreUrl} target="_blank" rel="noopener noreferrer">
          {labels.more}
        </a>
      </figcaption>
    </figure>
  );
}
