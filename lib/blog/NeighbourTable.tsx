import type { Locale } from "@/lib/i18n/locales";
import { DISTANCES, RESORT } from "@/lib/property";

/** Le front de neige du Mollard, depuis l'appartement. */
const SNOW_FRONT_M = DISTANCES.hiver.find((d) => d.key === "frontDeNeige")!.meters;
import {
  ALBIEZ_PASS,
  LA_CHAL,
  NEIGHBOURS,
  euro,
  num,
  type NeighbourResort,
} from "@/lib/neighbour-resorts";

export interface NeighbourTableLabels {
  caption: string;
  domain: string;
  slopes: string;
  from: string;
  day: string;
  sixDays: string;
  /** « à pied, 250 m » */
  walk: (meters: number) => string;
  /** Ligne du forfait combiné. */
  withSybelles: string;
  /** « environ 20 min » */
  about: (minutes: number) => string;
  /** « 45 à 50 min » */
  range: (from: number, to: number) => string;
  /** « environ 1 h » */
  aboutHour: string;
  /** « par Orelle » */
  via: (place: string) => string;
  highSeason: string;
  /** Renvoi de l'astérisque des pistes approximatives. */
  approxNote: string;
  /** Téléphone : ce que désigne le prix en tête de chaque carte. */
  mobileHint: string;
  /** Lien de chaque nom vers la grille de tarifs. */
  pricesLink: string;
}

const duration = (l: NeighbourTableLabels, [a, b]: [number, number]) =>
  b >= 55 ? l.aboutHour : a === b ? l.about(a) : l.range(a, b);

/**
 * Le comparatif des forfaits de l'article « stations voisines ».
 *
 * Tous les nombres viennent de `lib/neighbour-resorts.ts` et de `RESORT` : les cinq langues
 * ne fournissent que les mots. Le tableau défile horizontalement sur un téléphone plutôt que
 * de tasser ses cinq colonnes.
 */
export default function NeighbourTable({
  locale,
  labels,
}: {
  locale: Locale;
  labels: NeighbourTableLabels;
}) {
  const e = (v: number) => euro(locale, v);
  const route = (r: NeighbourResort) => {
    if (r.roadKm === null || r.minutes === null) return r.access ? labels.via(r.access) : "";
    const trip = `${num(locale, r.roadKm)} km, ${duration(labels, r.minutes)}`;
    return r.access ? `${r.access}, ${trip}` : trip;
  };

  /** Une ligne du comparatif, la même pour le tableau et pour les cartes du téléphone. */
  interface Row {
    key: string;
    name: string;
    href?: string;
    note?: string;
    slopes: string;
    from: string;
    day: string;
    sixDays: string;
    ours: boolean;
  }
  const rows: Row[] = [
    {
      key: "albiez",
      name: "Albiez",
      href: ALBIEZ_PASS.pricesUrl,
      slopes: `${num(locale, RESORT.slopesKm)} km`,
      from: labels.walk(SNOW_FRONT_M),
      day: e(ALBIEZ_PASS.day),
      sixDays: e(ALBIEZ_PASS.sixDays),
      ours: true,
    },
    {
      key: "albiez-sybelles",
      name: labels.withSybelles,
      slopes: "",
      from: `La Chal, ${num(locale, LA_CHAL.roadKm)} km, ${labels.about(LA_CHAL.minutes)}`,
      day: "",
      sixDays: e(ALBIEZ_PASS.withSybelles.adult),
      ours: true,
    },
    ...NEIGHBOURS.map((r) => ({
      key: r.key,
      name: r.name,
      href: r.pricesUrl,
      note: [r.resorts, r.highSeason ? labels.highSeason : null].filter(Boolean).join(", ") || undefined,
      slopes: r.slopesKm === null ? "" : `${num(locale, r.slopesKm)} km${r.slopesKmApprox ? "*" : ""}`,
      from: route(r),
      day: e(r.day),
      sixDays: e(r.sixDays),
      ours: false,
    })),
  ];
  const name = (r: Row) =>
    r.href ? (
      <a href={r.href} target="_blank" rel="noopener noreferrer" title={labels.pricesLink}>
        {r.name}
      </a>
    ) : (
      r.name
    );
  const th = "px-3 py-2 text-left font-semibold";
  const td = "px-3 py-2 align-top";

  return (
    <figure className="not-prose my-8">
      {/* Téléphone : une carte par domaine, le prix en tête. */}
      <div className="mb-2 text-xs text-secondary sm:hidden">{labels.mobileHint}</div>
      <div role="list" className="grid gap-2 sm:hidden">
        {rows.map((r) => (
          <div
            role="listitem"
            key={r.key}
            className={`rounded-xl border border-gray-200 p-4 text-sm ${r.ours ? "bg-accent-soft" : ""}`}
          >
            <div className="flex items-baseline justify-between gap-3">
              <div className="font-semibold text-primary">
                {name(r)}
                {r.note && <span className="font-normal text-secondary"> ({r.note})</span>}
              </div>
              <div className="shrink-0 text-lg font-semibold text-primary">{r.sixDays}</div>
            </div>
            <div className="mt-1 text-secondary">
              {[r.day && `${labels.day} ${r.day}`, r.slopes && `${labels.slopes.toLowerCase()} ${r.slopes}`]
                .filter(Boolean)
                .join(" · ")}
            </div>
            {r.from && <div className="text-secondary">{r.from}</div>}
          </div>
        ))}
      </div>

      <div className="hidden overflow-x-auto rounded-xl border border-gray-200 sm:block">
        <table className="w-full border-collapse text-sm">
          <caption className="sr-only">{labels.caption}</caption>
          <thead className="bg-light-bg text-primary">
            <tr>
              <th className={th}>{labels.domain}</th>
              <th className={th}>{labels.slopes}</th>
              <th className={th}>{labels.from}</th>
              <th className={`${th} text-right`}>{labels.day}</th>
              <th className={`${th} text-right`}>{labels.sixDays}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr
                key={r.key}
                className={`border-t border-gray-200 ${r.ours ? "bg-accent-soft font-semibold" : ""}`}
              >
                <td className={td}>
                  {name(r)}
                  {r.note && <span className="font-normal text-secondary"> ({r.note})</span>}
                </td>
                <td className={`${td} whitespace-nowrap`}>{r.slopes}</td>
                <td className={td}>{r.from}</td>
                <td className={`${td} whitespace-nowrap text-right`}>{r.day}</td>
                <td className={`${td} whitespace-nowrap text-right`}>{r.sixDays}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="mt-2 text-sm text-secondary">* {labels.approxNote}</figcaption>
    </figure>
  );
}
