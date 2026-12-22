"use client";

import { useEffect, useState } from "react";
import { LOCALE_META, type Locale } from "@/lib/i18n/locales";
import {
  isBulletinStale,
  isSnowPointStale,
  type OpenCount,
  type StationBulletin as Bulletin,
} from "@/lib/station-bulletin";

/** Le jour à Paris, `YYYY-MM-DD`. */
const todayParis = () =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Paris",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

export interface StationBulletinLabels {
  updated: string;
  depth: string;
  lastSnowfall: string;
  avalanche: string;
  lifts: string;
  slopes: string;
  colors: { green: string; blue: string; red: string; black: string };
  /** Hors saison : le bloc des pistes et remontées est vide. */
  closed: string;
  /** Bulletin resté sur l'hiver passé (`isBulletinStale`) : aucun chiffre n'est affiché. */
  stale: string;
  /**
   * Domaine ouvert, mais relevés de neige restés sur l'hiver passé (`isSnowPointStale`) :
   * dit pourquoi aucune hauteur n'est affichée. Absent : rien n'est dit.
   */
  snowPending?: string;
  /** Introduit la dernière nouvelle du domaine publiée par la mairie. Absent : pas de nouvelle. */
  news?: string;
  loading: string;
  error: string;
  source: string;
}

const COLOR_DOT = {
  green: "bg-green-600",
  blue: "bg-blue-700",
  red: "bg-red-600",
  black: "bg-gray-900",
} as const;

/**
 * Les chiffres du bulletin de la station, lus en direct par `/api/station/enneigement`.
 *
 * Lu au montage et non au build : les pages du guide sont statiques, un chiffre figé au
 * déploiement serait faux le lendemain. Le lien vers le bulletin d'origine reste sous le
 * bloc dans tous les cas — c'est la source, et le repli quand la lecture échoue.
 */
export default function StationBulletin({
  locale,
  sourceUrl,
  labels,
}: {
  locale: Locale;
  sourceUrl: string;
  labels: StationBulletinLabels;
}) {
  const [data, setData] = useState<Bulletin | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    fetch("/api/station/enneigement")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((b: Bulletin) => alive && setData(b))
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, []);

  const bcp47 = LOCALE_META[locale].bcp47;
  const day = (iso: string) =>
    new Date(`${iso}T12:00:00Z`).toLocaleDateString(bcp47, {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });
  const stamp = (iso: string) => {
    const [d, t] = iso.split("T");
    return `${day(d)}, ${t.replace(":", " h ")}`;
  };
  const today = todayParis();
  const points = data ? data.points.filter((p) => !isSnowPointStale(p, today)) : [];
  const names = (list: string[] | undefined) =>
    list && list.length > 0 ? (
      <p className="m-0 mt-2 text-sm text-secondary">{list.join(", ")}</p>
    ) : null;
  const count = (c: OpenCount) => (
    <>
      <strong className="text-2xl text-primary">{c.open}</strong>
      <span className="text-secondary"> / {c.total}</span>
    </>
  );

  return (
    <figure className="not-prose my-8">
      <div className="rounded-xl bg-light-bg p-5">
        {failed ? (
          <p className="m-0 text-sm text-secondary">{labels.error}</p>
        ) : !data ? (
          <p className="m-0 text-sm text-secondary">{labels.loading}</p>
        ) : isBulletinStale(data, today) ? (
          <p className="m-0 text-sm text-secondary">{labels.stale}</p>
        ) : (
          <>
            {points.length === 0 && labels.snowPending && (
              <p className="m-0 mb-4 text-sm text-secondary">{labels.snowPending}</p>
            )}
            <div className={points.length > 0 ? "mb-4 grid gap-4 sm:grid-cols-2" : "hidden"}>
              {points.map((p) => (
                <div key={p.name} className="rounded-lg bg-white p-4">
                  <p className="m-0 font-semibold text-primary">
                    {p.name}
                    {p.altitude !== null && (
                      <span className="font-normal text-secondary">
                        {" "}
                        · {p.altitude.toLocaleString(bcp47)} m
                      </span>
                    )}
                  </p>
                  <dl className="m-0 mt-3 grid gap-1 text-sm">
                    {p.depthCm !== null && (
                      <div className="flex justify-between gap-3">
                        <dt className="text-secondary">{labels.depth}</dt>
                        <dd className="m-0 font-semibold">{p.depthCm} cm</dd>
                      </div>
                    )}
                    {p.lastSnowfallCm !== null && (
                      <div className="flex justify-between gap-3">
                        <dt className="text-secondary">{labels.lastSnowfall}</dt>
                        <dd className="m-0 text-right font-semibold">
                          {p.lastSnowfallCm} cm
                          {p.lastSnowfallDate && (
                            <span className="font-normal text-secondary">
                              {" "}
                              · {day(p.lastSnowfallDate)}
                            </span>
                          )}
                        </dd>
                      </div>
                    )}
                    {p.avalancheRisk !== null && (
                      <div className="flex justify-between gap-3">
                        <dt className="text-secondary">{labels.avalanche}</dt>
                        <dd className="m-0 font-semibold">{p.avalancheRisk} / 5</dd>
                      </div>
                    )}
                  </dl>
                </div>
              ))}
            </div>

            {data.lifts || data.slopes ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {data.lifts && (
                  <div className="rounded-lg bg-white p-4">
                    <p className="m-0 text-sm text-secondary">{labels.lifts}</p>
                    <p className="m-0 mt-1">{count(data.lifts)}</p>
                    {names(data.openLifts)}
                  </div>
                )}
                {data.slopes && (
                  <div className="rounded-lg bg-white p-4">
                    <p className="m-0 text-sm text-secondary">{labels.slopes}</p>
                    <p className="m-0 mt-1">{count(data.slopes)}</p>
                    <ul className="m-0 mt-2 flex list-none flex-wrap gap-x-4 gap-y-1 p-0 text-sm">
                      {(["green", "blue", "red", "black"] as const).map((c) => {
                        const v = data.slopesByColor[c];
                        return v ? (
                          <li key={c} className="m-0 flex items-center gap-1.5 p-0">
                            <span className={`inline-block h-2.5 w-2.5 rounded-full ${COLOR_DOT[c]}`} />
                            <span className="sr-only">{labels.colors[c]} </span>
                            {v.open}/{v.total}
                          </li>
                        ) : null;
                      })}
                    </ul>
                    {names(data.openSlopes)}
                  </div>
                )}
              </div>
            ) : (
              <p className="m-0 text-sm text-secondary">{labels.closed}</p>
            )}

            {data.news && labels.news && (
              <p className="m-0 mt-4 text-sm">
                <span className="text-secondary">{labels.news} </span>
                <a href={data.news.url} target="_blank" rel="noopener noreferrer">
                  {data.news.title}
                </a>
                <span className="text-secondary"> · {day(data.news.date)}</span>
              </p>
            )}

            {data.updatedAt && (
              <p className="m-0 mt-4 text-xs text-secondary">
                {labels.updated} {stamp(data.updatedAt)}
              </p>
            )}
          </>
        )}
      </div>
      <figcaption className="mt-2 text-sm text-secondary">
        <a href={sourceUrl} target="_blank" rel="noopener noreferrer">
          {labels.source}
        </a>
      </figcaption>
    </figure>
  );
}
