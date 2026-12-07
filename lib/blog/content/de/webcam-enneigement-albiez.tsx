import Link from "next/link";
import SnowForecast from "@/lib/blog/SnowForecast";
import WebcamEmbed from "@/lib/blog/WebcamEmbed";
import { LOCALE_META } from "@/lib/i18n/locales";
import { PROPERTY } from "@/lib/property";
import { formatPeriode, WINTER_OPENING } from "@/lib/seasons";

/* Quellen: siehe die französische Fassung dieses Artikels. */
export default function Article() {
  const { du, au } = formatPeriode(LOCALE_META.de.bcp47, WINTER_OPENING.from, WINTER_OPENING.to);
  return (
    <>
      <p className="lead">
        Liegt Schnee in Albiez? Welche Pisten sind offen? Schneit es nächste Woche? Die
        Antworten finden Sie hier, live: die beiden Webcams des Skigebiets, sein
        Schneebericht und die Schneevorhersage, die wir selbst vor der Anreise lesen.
      </p>

      <h2>Die Webcams von Albiez, live</h2>
      <p>
        Die erste filmt vom <strong>Gipfel der Échaux</strong> auf 1.790 m: die Bergstation
        des Sessellifts der Échaux, der an der Talstation Le Mollard abfährt, dem Lift, der
        der Wohnung am nächsten liegt. Was Sie hier sehen, ist der Schnee, auf dem Sie direkt
        vor der Haustür fahren.
      </p>
      <WebcamEmbed
        src={PROPERTY.links.webcam}
        locale="de"
        title="Live-Webcam am Gipfel der Échaux, Albiez-Montrond"
        caption="Gipfel der Échaux, 1.790 m, Bergstation des Sessellifts, der der Wohnung am nächsten liegt."
        openLabel="Webcam groß öffnen"
      />
      <p>
        Die zweite filmt den anderen Pistenzugang von Albiez, im Ortskern (Chef-Lieu), wo der
        Sessellift Grand Loup abfährt.
      </p>
      <WebcamEmbed
        src={PROPERTY.links.webcamFrontDeNeige}
        locale="de"
        title="Live-Webcam im Ortskern, Talstation des Sessellifts Grand Loup, Albiez-Montrond"
        caption="Pistenzugang im Ortskern (Chef-Lieu), Talstation des Sessellifts Grand Loup."
        openLabel="Webcam groß öffnen"
      />
      <p>
        Die Bilder aktualisieren sich von selbst. Der Player bietet außerdem einen{" "}
        <strong>Verlauf</strong> und den <strong>Vergleich zweier Tage</strong>: praktisch,
        um zu sehen, was der Neuschnee der Nacht gebracht hat, oder wie dieselbe Woche im
        letzten Jahr aussah.
      </p>

      <h2>Schneehöhe und offene Pisten: der Schneebericht des Skigebiets</h2>
      <p>
        Für die Zahlen ist der{" "}
        <a href={`${PROPERTY.links.snowBulletin}&lang=de`} target="_blank" rel="noopener noreferrer">
          Schneebericht des Skigebiets
        </a>{" "}
        maßgeblich, während der Saison täglich aktualisiert. Er zeigt:
      </p>
      <ul>
        <li>
          die <strong>Schneehöhe</strong> an zwei Messpunkten, im Ortskern (Chef-Lieu) und
          oben im Skigebiet an den Aplanes, mit dem Datum des letzten Schneefalls;
        </li>
        <li>
          die <strong>offenen Pisten und Lifte</strong>, einzeln, und ihre Präparierung;
        </li>
        <li>
          die <strong>Lawinengefahr</strong> des Tages, auf der Skala von 1 bis 5;
        </li>
        <li>den Straßenzustand nach Albiez.</li>
      </ul>
      <p>
        Das Skigebiet ist <strong>vom {du} bis {au}</strong> geöffnet. Außerhalb der Saison
        behält der Bericht die letzten Werte des vergangenen Winters: Prüfen Sie immer das
        Aktualisierungsdatum, bevor Sie Schlüsse ziehen. Zum Skigebiet selbst siehe{" "}
        <Link href="/de/guide/domaine-skiable-albiez-secteur-mollard">
          das Skigebiet von Albiez
        </Link>
        .
      </p>

      <h2>Schneevorhersage für 6 Tage</h2>
      <p>
        Mit diesem Werkzeug sehen wir nach, ob es schneit: snow-forecast.com zeigt Schnee und
        Regen für sechs Tage auf drei Höhen des Skigebiets (unten, Mitte und oben). Nützlich,
        um den besten Skitag der Woche zu wählen oder zu wissen, ob die Schneeketten nötig
        werden.
      </p>
      <SnowForecast
        locale="de"
        moreUrl={PROPERTY.links.snowForecast}
        labels={{
          altitude: "Höhe",
          legend: "❄ erwarteter Schnee in cm · ☂ Regen in mm",
          snow: "Schnee",
          rain: "Regen",
          loading: "Vorhersage wird geladen…",
          error: "Die Vorhersage konnte gerade nicht geladen werden: Sie finden sie über den Link unten auf snow-forecast.com.",
          credit: "Vorhersage: Open-Meteo",
          more: "Ausführliche Vorhersage auf snow-forecast.com",
        }}
      />

      <h2>Vor der Abfahrt</h2>
      <p>
        Nach Schneefall finden Sie den Straßenzustand in Savoyen auf{" "}
        <a href="https://www.savoie-route.fr" target="_blank" rel="noopener noreferrer">
          savoie-route.fr
        </a>
        . Vom 1. November bis 31. März sind Winterreifen oder Schneeketten Pflicht: alles
        dazu in{" "}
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

      <h2>Schneenachrichten von Tag zu Tag</h2>
      <p>
        Die Facebook-Gruppe{" "}
        <a href={PROPERTY.links.facebookGroup} target="_blank" rel="noopener noreferrer">
          „Albiez ... vos plus beaux clichés !“
        </a>{" "}
        ergänzt die Webcams gut: Einheimische und Stammgäste posten dort Fotos und den Zustand
        von Schnee und Wegen, oft schon vor der Eröffnung der Pisten. Die Beiträge sind auf
        Französisch, die Bilder sprechen für sich.
      </p>

      <h2>Der Schnee ist da? Dann fehlt nur noch die Woche</h2>
      <p>
        Um die Wochen des Winters zu vergleichen, siehe{" "}
        <Link href="/de/guide/quelle-semaine-skier-albiez">
          welche Woche zum Skifahren in Albiez
        </Link>
        . Die noch freien Termine stehen im{" "}
        <Link href="/de/ski#reserver">Kalender der Wohnung</Link>, 250 m von den Pisten.
      </p>
    </>
  );
}
