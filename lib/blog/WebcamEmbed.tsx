import type { Locale } from "@/lib/i18n";

/**
 * Une webcam de la station, en direct, au fil d'un article.
 *
 * Le lecteur est celui de webcam-hd, intégré comme le fait la station sur sa propre page
 * « Webcams » : l'image se rafraîchit seule, avec l'historique et la comparaison de dates.
 * webcam-hd ne dépose aucun cookie (relevé le 2026-12-07), d'où un affichage direct, sans
 * clic préalable — contrairement au widget snow-forecast (`SnowForecastWidget`).
 *
 * `loading="lazy"` : l'iframe ne se charge qu'à l'approche de l'écran, la page reste légère.
 * Le lien sous le cadre ouvre la caméra en plein écran, pour qui préfère la voir en grand.
 */
export default function WebcamEmbed({
  src,
  locale,
  title,
  caption,
  openLabel,
}: {
  src: string;
  locale: Locale;
  title: string;
  caption?: string;
  /** Texte du lien qui ouvre la webcam dans un nouvel onglet. */
  openLabel: string;
}) {
  const url = `${src}?lang=${locale}`;
  return (
    <figure className="my-8">
      <iframe
        src={url}
        title={title}
        loading="lazy"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        className="h-[420px] w-full rounded-xl border-0 bg-light-bg sm:h-[500px]"
      />
      <figcaption className="mt-2 text-sm text-secondary">
        {caption && <>{caption} </>}
        <a href={url} target="_blank" rel="noopener noreferrer">
          {openLabel}
        </a>
      </figcaption>
    </figure>
  );
}
