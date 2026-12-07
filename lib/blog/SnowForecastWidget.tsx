"use client";

import { useState } from "react";
import { PROPERTY } from "@/lib/property";

/**
 * Prévisions de neige à 6 jours de snow-forecast.com, sur trois altitudes du domaine.
 *
 * Le widget est gratuit, mais **il dépose des cookies** dont un identifiant de visiteur
 * valable vingt ans (relevé le 2026-12-07). Le site n'ayant pas de bandeau de consentement,
 * l'iframe ne se charge qu'au clic : c'est ce clic qui vaut accord, et le texte du bouton
 * le dit. Tant qu'on n'a pas cliqué, aucune requête ne part vers snow-forecast.
 *
 * Le lien vers la page complète reste visible dans les deux états : c'est le crédit que
 * snow-forecast demande avec le widget, et la seule voie pour qui refuse les cookies.
 */
export default function SnowForecastWidget({
  loadLabel,
  cookieNote,
  fullForecastLabel,
  title,
}: {
  loadLabel: string;
  cookieNote: string;
  fullForecastLabel: string;
  title: string;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <figure className="my-8">
      {loaded ? (
        <iframe
          src={PROPERTY.links.snowForecastWidget}
          title={title}
          scrolling="no"
          className="min-h-[350px] w-full rounded-xl border-0"
        />
      ) : (
        <div className="flex min-h-[200px] flex-col items-center justify-center gap-3 rounded-xl bg-light-bg p-6 text-center">
          <button
            type="button"
            onClick={() => setLoaded(true)}
            className="min-h-12 rounded-full bg-primary px-6 py-3 font-semibold text-white hover:opacity-90"
          >
            {loadLabel}
          </button>
          <p className="m-0 max-w-md text-sm text-secondary">{cookieNote}</p>
        </div>
      )}
      <figcaption className="mt-2 text-sm text-secondary">
        <a
          href={`${PROPERTY.links.snowForecast}?utm_source=embeddable&utm_medium=widget&utm_campaign=AlbiezMontrond`}
          target="_blank"
          rel="noopener noreferrer"
        >
          {fullForecastLabel}
        </a>
      </figcaption>
    </figure>
  );
}
