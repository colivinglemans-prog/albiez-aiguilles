import Link from "next/link";
import SnowForecast, { type SnowForecastLabels } from "@/lib/blog/SnowForecast";
import StationBulletin, { type StationBulletinLabels } from "@/lib/blog/StationBulletin";
import WebcamEmbed from "@/lib/blog/WebcamEmbed";
import { LOCALE_META } from "@/lib/i18n/locales";
import { PROPERTY } from "@/lib/property";
import { formatPeriode, WINTER_OPENING } from "@/lib/seasons";

/*
 * Sources relevées le 7 décembre 2026 :
 * - station-albiez.com, page « Webcams » : deux caméras webcam-hd, « Haut des Echaux 1790m »
 *   et « Front de neige Grand Loup » ;
 * - bulletin Lumiplan de la station (PROPERTY.links.snowBulletin, lu en direct par
 *   /api/station/enneigement) : relevés au Chef-Lieu et
 *   aux Aplanes, pistes et remontées, damage, risque d'avalanche, routes. Hors saison, il
 *   garde les relevés de l'hiver passé ;
 * - actualités de la mairie sur illiwap (PROPERTY.links.stationNews), relevées le
 *   22 décembre 2026 : les ouvertures de pistes y sont annoncées avant le bulletin ;
 * - prévisions : Open-Meteo, lu par le serveur (lib/snow-forecast.ts), sans cookie tiers ;
 *   snow-forecast.com, l'outil de l'hôte, en lien seulement (son widget dépose des cookies) ;
 * - l'hôte : les Échaux sont le sommet du télésiège le plus proche de l'appartement ;
 *   deux fronts de neige, au Mollard et au Chef-Lieu, d'où part le télésiège du Grand Loup.
 * Dates d'ouverture : WINTER_OPENING, jamais recopiées.
 */
/** La nuit, les webcams s'ouvrent sur la vue de midi (`WebcamEmbed`). */
const MIDI = {
  today: "Il fait nuit à Albiez : voici la vue d'aujourd'hui à midi.",
  yesterday: "Il fait encore nuit à Albiez : voici la vue d'hier à midi.",
};

/** Le bulletin de la station, lu en direct (`StationBulletin`). */
const BULLETIN: StationBulletinLabels = {
  updated: "Bulletin de la station mis à jour le",
  depth: "Neige au sol",
  lastSnowfall: "Dernière chute",
  avalanche: "Risque d'avalanche",
  lifts: "Remontées ouvertes",
  slopes: "Pistes ouvertes",
  colors: { green: "vertes", blue: "bleues", red: "rouges", black: "noires" },
  closed: "Le domaine est fermé : les pistes et remontées ouvertes s'afficheront ici dès l'ouverture.",
  stale: "Le bulletin de la station n'est pas encore à jour pour cet hiver : la hauteur de neige et les pistes ouvertes s'afficheront ici dès sa mise à jour. En attendant, les webcams ci-dessus montrent la neige telle qu'elle est.",
  snowPending: "La station n'a pas encore saisi ses hauteurs de neige pour cet hiver : nous ne les affichons pas, ce seraient celles de l'hiver passé. Les webcams ci-dessus montrent la neige telle qu'elle est.",
  news: "Dernière annonce de la mairie :",
  loading: "Lecture du bulletin de la station…",
  error: "Le bulletin de la station n'a pas pu être lu pour l'instant : il reste consultable sur son site, par le lien ci-dessous.",
  source: "Voir le bulletin complet de la station",
};

/** Les prévisions de neige, lues en direct (`SnowForecast`). */
const PREVISIONS: SnowForecastLabels = {
  altitude: "Altitude",
  legend: "❄ neige attendue en cm · ☂ pluie en mm",
  snow: "neige",
  rain: "pluie",
  loading: "Chargement des prévisions…",
  error: "Les prévisions n'ont pas pu être chargées pour l'instant : elles restent consultables sur snow-forecast.com, par le lien ci-dessous.",
  credit: "Prévisions Open-Meteo",
  more: "Prévisions détaillées sur snow-forecast.com",
};

export default function Article() {
  const { du, au } = formatPeriode(LOCALE_META.fr.bcp47, WINTER_OPENING.from, WINTER_OPENING.to);
  return (
    <>
      <p className="lead">
        Y a-t-il de la neige à Albiez ? Quelles pistes sont ouvertes ? Va-t-il neiger la
        semaine prochaine ? Les réponses sont ici, en direct : les deux webcams de la station,
        son bulletin d&apos;enneigement et les prévisions de neige que nous consultons
        nous-mêmes avant de monter.
      </p>

      <h2>Les webcams d&apos;Albiez en direct</h2>
      <p>
        La première filme depuis le <strong>haut des Échaux</strong>, à 1 790 m : c&apos;est le
        sommet du télésiège des Échaux, celui qui part du front de neige du Mollard, le plus
        proche de l&apos;appartement. Ce que vous voyez là, c&apos;est la neige que vous
        skierez en sortant de chez vous. On y aperçoit d&apos;ailleurs la résidence du Hameau
        des Aiguilles et le chalet de l&apos;appartement.
      </p>
      <WebcamEmbed
        src={PROPERTY.links.webcam}
        locale="fr"
        title="Webcam en direct du haut des Échaux, Albiez-Montrond"
        caption="Haut des Échaux, 1 790 m, au sommet du télésiège le plus proche de l'appartement."
        middayLabels={MIDI}
        liveLabel="Voir le direct"
      />
      <p>
        La seconde filme l&apos;autre front de neige d&apos;Albiez, au Chef-Lieu, d&apos;où
        part le télésiège du Grand Loup.
      </p>
      <WebcamEmbed
        src={PROPERTY.links.webcamFrontDeNeige}
        locale="fr"
        title="Webcam en direct du front de neige du Chef-Lieu, télésiège du Grand Loup, Albiez-Montrond"
        caption="Front de neige du Chef-Lieu, au départ du télésiège du Grand Loup."
        middayLabels={MIDI}
        liveLabel="Voir le direct"
      />
      <p>
        Les images se rafraîchissent seules. Le lecteur garde aussi un{" "}
        <strong>historique</strong> et permet de <strong>comparer deux dates</strong> :
        pratique pour voir ce qu&apos;a donné la chute de neige de la nuit, ou à quoi
        ressemblait la même semaine l&apos;an dernier.
      </p>

      <h2>Hauteur de neige et pistes ouvertes</h2>
      <p>
        Les chiffres du bulletin de la station, mis à jour chaque jour pendant la saison : la
        neige au Chef-Lieu et en haut du domaine aux Aplanes, la dernière chute, le risque
        d&apos;avalanche, et les pistes et remontées ouvertes.
      </p>
      <StationBulletin
        locale="fr"
        sourceUrl={`${PROPERTY.links.snowBulletin}&lang=fr`}
        labels={BULLETIN}
      />
      <p>
        Le domaine ouvre <strong>du {du} au {au}</strong>. Le bulletin suit parfois les
        ouvertures avec un jour ou deux de retard : la mairie les annonce d&apos;abord dans{" "}
        <a href={PROPERTY.links.stationNews} target="_blank" rel="noopener noreferrer">
          ses actualités
        </a>
        . Pour le domaine lui-même, voir{" "}
        <Link href="/fr/guide/domaine-skiable-albiez-secteur-mollard">
          le domaine skiable d&apos;Albiez
        </Link>
        .
      </p>

      <h2>Prévisions de neige à 6 jours</h2>
      <p>
        La neige attendue jour par jour en bas, au milieu et en haut des pistes. Utile pour
        choisir le bon jour de ski dans la semaine, ou pour savoir s&apos;il faut sortir les
        chaînes. Pour le détail, heure par heure, nous consultons aussi snow-forecast.com.
      </p>
      <SnowForecast locale="fr" moreUrl={PROPERTY.links.snowForecast} labels={PREVISIONS} />

      <h2>Avant de prendre la route</h2>
      <p>
        Quand il a neigé, l&apos;état des routes de Savoie se suit sur{" "}
        <a href="https://www.savoie-route.fr" target="_blank" rel="noopener noreferrer">
          savoie-route.fr
        </a>
        . Du 1er novembre au 31 mars, pneus hiver ou chaînes sont obligatoires : tout est
        expliqué dans{" "}
        <Link href="/fr/guide/pneus-neige-chaines-albiez">
          monter à Albiez en hiver : pneus, chaînes et route
        </Link>
        .
      </p>
      <p>
        Hors des pistes, en raquettes ou en ski de randonnée, lisez le bulletin de risque
        d&apos;avalanche de Météo-France avant de partir (voir{" "}
        <Link href="/fr/guide/raquettes-albiez">les raquettes à Albiez</Link>).
      </p>

      <h2>Les nouvelles de la neige au jour le jour</h2>
      <p>
        Le groupe Facebook{" "}
        <a href={PROPERTY.links.facebookGroup} target="_blank" rel="noopener noreferrer">
          « Albiez ... vos plus beaux clichés ! »
        </a>{" "}
        complète bien les webcams : habitants et habitués y publient leurs photos et
        l&apos;état de la neige et des sentiers, souvent avant l&apos;ouverture des pistes.
      </p>

      <h2>La neige est là ? Il reste à choisir sa semaine</h2>
      <p>
        Pour comparer les semaines de l&apos;hiver, voir{" "}
        <Link href="/fr/guide/quelle-semaine-skier-albiez">
          quelle semaine pour skier à Albiez
        </Link>
        . Les dates encore libres sont dans le{" "}
        <Link href="/fr/ski#reserver">calendrier de l&apos;appartement</Link>, à 250 m des
        pistes.
      </p>
    </>
  );
}
