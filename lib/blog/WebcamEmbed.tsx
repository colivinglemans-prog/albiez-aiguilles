"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";

/** Heures de Paris où l'image en direct est éclairée. Hors de cette plage, la vue de midi. */
const DAY_FROM_HOUR = 9;
const DAY_TO_HOUR = 17;
/** Heure demandée au lecteur la nuit : le soleil est sur le domaine. */
const MIDDAY = "12:30";

interface ParisNow {
  hour: number;
  today: string;
  yesterday: string;
}

function parisNow(): ParisNow {
  const fmt = (d: Date) =>
    new Intl.DateTimeFormat("en-CA", {
      timeZone: "Europe/Paris",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(d);
  const now = new Date();
  const hour = Number(
    new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", hour: "2-digit", hourCycle: "h23" }).format(now),
  );
  return { hour, today: fmt(now), yesterday: fmt(new Date(now.getTime() - 24 * 3600 * 1000)) };
}

/**
 * Une webcam de la station au fil d'un article.
 *
 * Le lecteur est celui de webcam-hd, intégré comme le fait la station sur sa propre page
 * « Webcams » : historique, comparaison de dates, et son propre bandeau de cookies de mesure
 * d'audience (rien n'est déposé sans accord, relevé le 2026-12-07) — d'où un affichage sans
 * clic préalable, contrairement au widget snow-forecast, remplacé par `SnowForecast`.
 *
 * **La nuit, la vue de midi.** De nuit la caméra ne montre qu'un écran noir : hors de
 * 9 h-17 h (Paris), le lecteur s'ouvre sur l'image de 12 h 30 du jour (de la veille avant
 * 9 h), par le paramètre `?date=AAAA-MM-JJ&time=HH:MM` de son lien de partage, et un lien
 * ramène au direct. Sans `middayLabels`, la webcam reste toujours en direct.
 *
 * L'heure est celle du visiteur au moment où il lit, pas celle du build : l'iframe n'est
 * posée qu'après le montage (les pages du guide sont statiques). Avant, un cadre vide de
 * même taille, pour que la page ne saute pas.
 */
export default function WebcamEmbed({
  src,
  locale,
  title,
  caption,
  openLabel,
  middayLabels,
  liveLabel,
}: {
  src: string;
  locale: Locale;
  title: string;
  caption?: string;
  /** Texte du lien qui ouvre la webcam dans un nouvel onglet. */
  openLabel: string;
  /**
   * Annonce de la vue de midi, la nuit : `today` après 17 h, `yesterday` avant 9 h. Deux
   * chaînes et non une fonction : l'article est un composant serveur.
   */
  middayLabels?: { today: string; yesterday: string };
  /** Lien qui repasse au direct. */
  liveLabel?: string;
}) {
  const live = `${src}?lang=${locale}`;
  const [now, setNow] = useState<ParisNow | null>(null);
  const [forceLive, setForceLive] = useState(false);

  // L'heure du visiteur ne se connaît qu'au montage : le HTML statique n'en a pas.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setNow(parisNow()), []);

  const night =
    !!middayLabels && !!now && !forceLive && (now.hour < DAY_FROM_HOUR || now.hour >= DAY_TO_HOUR);
  const day: "today" | "yesterday" = now && now.hour < DAY_FROM_HOUR ? "yesterday" : "today";
  const url =
    night && now
      ? `${live}&date=${day === "today" ? now.today : now.yesterday}&time=${encodeURIComponent(MIDDAY)}`
      : live;

  return (
    <figure className="my-8">
      {night && middayLabels && (
        <p className="mb-2 text-sm text-secondary">
          {middayLabels[day]}{" "}
          {liveLabel && (
            <button type="button" onClick={() => setForceLive(true)} className="underline">
              {liveLabel}
            </button>
          )}
        </p>
      )}
      {now ? (
        <iframe
          key={url}
          src={url}
          title={title}
          loading="lazy"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="h-[420px] w-full rounded-xl border-0 bg-light-bg sm:h-[500px]"
        />
      ) : (
        <div className="h-[420px] w-full rounded-xl bg-light-bg sm:h-[500px]" />
      )}
      <figcaption className="mt-2 text-sm text-secondary">
        {caption && <>{caption} </>}
        <a href={live} target="_blank" rel="noopener noreferrer">
          {openLabel}
        </a>
      </figcaption>
    </figure>
  );
}
