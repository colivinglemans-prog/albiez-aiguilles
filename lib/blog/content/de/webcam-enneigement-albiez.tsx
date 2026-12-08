import Link from "next/link";
import SnowForecast, { type SnowForecastLabels } from "@/lib/blog/SnowForecast";
import StationBulletin, { type StationBulletinLabels } from "@/lib/blog/StationBulletin";
import WebcamEmbed from "@/lib/blog/WebcamEmbed";
import { LOCALE_META } from "@/lib/i18n/locales";
import { PROPERTY } from "@/lib/property";
import { formatPeriode, WINTER_OPENING } from "@/lib/seasons";

/* Quellen: siehe die französische Fassung dieses Artikels. */
const MITTAG = {
  today: "In Albiez ist es Nacht: Hier ist die Aussicht von heute Mittag.",
  yesterday: "In Albiez ist es noch Nacht: Hier ist die Aussicht von gestern Mittag.",
};

const BULLETIN: StationBulletinLabels = {
  updated: "Schneebericht des Skigebiets aktualisiert am",
  depth: "Schneehöhe",
  lastSnowfall: "Letzter Schneefall",
  avalanche: "Lawinengefahr",
  lifts: "Geöffnete Lifte",
  slopes: "Geöffnete Pisten",
  colors: { green: "grün", blue: "blau", red: "rot", black: "schwarz" },
  closed: "Das Skigebiet ist geschlossen: Geöffnete Pisten und Lifte erscheinen hier, sobald es öffnet.",
  stale: "Der Schneebericht des Skigebiets ist für diesen Winter noch nicht aktualisiert: Schneehöhe und geöffnete Pisten erscheinen hier, sobald er es ist. Bis dahin zeigen die Webcams oben den Schnee, wie er wirklich ist.",
  loading: "Schneebericht des Skigebiets wird gelesen…",
  error: "Der Schneebericht des Skigebiets konnte gerade nicht gelesen werden: Er ist weiterhin auf dessen Website abrufbar, über den Link unten.",
  source: "Den vollständigen Schneebericht des Skigebiets ansehen",
};

const VORHERSAGE: SnowForecastLabels = {
  altitude: "Höhe",
  legend: "❄ erwarteter Schnee in cm · ☂ Regen in mm",
  snow: "Schnee",
  rain: "Regen",
  loading: "Vorhersage wird geladen…",
  error: "Die Vorhersage konnte gerade nicht geladen werden: Sie ist weiterhin auf snow-forecast.com abrufbar, über den Link unten.",
  credit: "Vorhersage von Open-Meteo",
  more: "Ausführliche Vorhersage auf snow-forecast.com",
};

export default function Article() {
  const { du, au } = formatPeriode(LOCALE_META.de.bcp47, WINTER_OPENING.from, WINTER_OPENING.to);
  return (
    <>
      <p className="lead">
        Liegt in Albiez Schnee? Welche Pisten sind offen? Schneit es nächste Woche? Die
        Antworten finden Sie hier, live: die beiden Webcams des Skigebiets, sein Schneebericht
        und die Schneevorhersage, die wir selbst lesen, bevor wir hinauffahren.
      </p>

      <h2>Die Webcams von Albiez, live</h2>
      <p>
        Die erste filmt von der <strong>Bergstation Les Échaux</strong> auf 1.790 m: dem
        Gipfel des Sessellifts Les Échaux, der an der Talstation Le Mollard startet, dem Lift
        am nächsten zur Wohnung. Was Sie hier sehen, ist der Schnee, auf dem Sie direkt vor der
        Haustür fahren werden. Man erkennt darauf sogar die Residenz Hameau des Aiguilles und
        das Chalet der Wohnung.
      </p>
      <WebcamEmbed
        src={PROPERTY.links.webcam}
        locale="de"
        title="Live-Webcam an der Bergstation Les Échaux, Albiez-Montrond"
        caption="Bergstation Les Échaux, 1.790 m, am Gipfel des Sessellifts, der der Wohnung am nächsten ist."
        middayLabels={MITTAG}
        liveLabel="Live ansehen"
      />
      <p>
        Die zweite filmt die andere Talstation von Albiez, im Chef-Lieu (dem Hauptort), wo der
        Sessellift Grand Loup startet.
      </p>
      <WebcamEmbed
        src={PROPERTY.links.webcamFrontDeNeige}
        locale="de"
        title="Live-Webcam an der Talstation im Chef-Lieu, Sessellift Grand Loup, Albiez-Montrond"
        caption="Talstation im Chef-Lieu, am Start des Sessellifts Grand Loup."
        middayLabels={MITTAG}
        liveLabel="Live ansehen"
      />
      <p>
        Die Bilder aktualisieren sich von selbst. Der Player speichert außerdem einen{" "}
        <strong>Verlauf</strong> und erlaubt es, <strong>zwei Daten zu vergleichen</strong>:
        praktisch, um zu sehen, was der Schneefall der Nacht gebracht hat, oder wie dieselbe
        Woche im letzten Jahr aussah.
      </p>

      <h2>Schneehöhe und geöffnete Pisten</h2>
      <p>
        Die Zahlen aus dem Schneebericht des Skigebiets, während der Saison täglich
        aktualisiert: der Schnee im Chef-Lieu und oben im Skigebiet an den Aplanes, der letzte
        Schneefall, die Lawinengefahr sowie die geöffneten Pisten und Lifte.
      </p>
      <StationBulletin
        locale="de"
        sourceUrl={`${PROPERTY.links.snowBulletin}&lang=de`}
        labels={BULLETIN}
      />
      <p>
        Das Skigebiet ist <strong>vom {du} bis {au}</strong> geöffnet. Solange das Skigebiet
        seinen Schneebericht nicht für den Winter aktualisiert hat, zeigen wir seine Zahlen
        nicht an: Es wären noch die des vergangenen Winters. Zum Skigebiet selbst siehe{" "}
        <Link href="/de/guide/domaine-skiable-albiez-secteur-mollard">
          das Skigebiet von Albiez
        </Link>
        .
      </p>

      <h2>Schneevorhersage für 6 Tage</h2>
      <p>
        Der erwartete Schnee Tag für Tag unten, in der Mitte und oben an den Pisten. Nützlich,
        um den besten Skitag der Woche zu wählen oder um zu wissen, ob Sie die Schneeketten
        brauchen. Für die stündlichen Details lesen wir auch snow-forecast.com.
      </p>
      <SnowForecast locale="de" moreUrl={PROPERTY.links.snowForecast} labels={VORHERSAGE} />

      <h2>Vor der Abfahrt</h2>
      <p>
        Nach Schneefall finden Sie den Straßenzustand in Savoyen auf{" "}
        <a href="https://www.savoie-route.fr" target="_blank" rel="noopener noreferrer">
          savoie-route.fr
        </a>
        . Vom 1. November bis 31. März sind Winterreifen oder Schneeketten Pflicht: Alles
        steht in{" "}
        <Link href="/de/guide/pneus-neige-chaines-albiez">
          im Winter nach Albiez: Reifen, Ketten und Straße
        </Link>
        .
      </p>
      <p>
        Abseits der Pisten, mit Schneeschuhen oder Tourenski, lesen Sie vor dem Aufbruch den
        Lawinenlagebericht von Météo-France (siehe{" "}
        <Link href="/de/guide/raquettes-albiez">Schneeschuhwandern in Albiez</Link>).
      </p>

      <h2>Schneenachrichten, Tag für Tag</h2>
      <p>
        Die Facebook-Gruppe{" "}
        <a href={PROPERTY.links.facebookGroup} target="_blank" rel="noopener noreferrer">
          „Albiez ... vos plus beaux clichés !“
        </a>{" "}
        ergänzt die Webcams gut: Einheimische und Stammgäste posten dort ihre Fotos und den
        Zustand von Schnee und Wegen, oft schon vor der Öffnung der Pisten. Die Beiträge sind
        auf Französisch, die Bilder sprechen für sich.
      </p>

      <h2>Der Schnee ist da? Jetzt fehlt nur noch die Woche</h2>
      <p>
        Um die Winterwochen zu vergleichen, siehe{" "}
        <Link href="/de/guide/quelle-semaine-skier-albiez">
          welche Woche zum Skifahren in Albiez
        </Link>
        . Die noch freien Termine stehen im{" "}
        <Link href="/de/ski#reserver">Kalender der Wohnung</Link>, 250 m von den Pisten.
      </p>
    </>
  );
}
