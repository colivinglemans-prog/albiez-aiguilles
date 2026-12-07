import Link from "next/link";
import { PROPERTY } from "@/lib/property";

/* Quellen und Prüfdaten: siehe die französische Fassung dieses Artikels. */
export default function Article() {
  return (
    <>
      <p className="lead">
        Albiez-Montrond liegt 18 km von Saint-Jean-de-Maurienne entfernt, oberhalb des
        Maurienne-Tals. Man fährt mit dem Auto über eine Straße hinauf, die den ganzen Winter
        geräumt wird, oder kommt ohne Auto mit dem TGV und dem Shuttlebus S33. Vor Ort ist
        dann alles zu Fuß erreichbar.
      </p>

      <h2>Mit dem Auto</h2>
      <p>
        Über die Autobahn A43, Ausfahrt Saint-Jean-de-Maurienne, dann die Straße nach Albiez,
        die den ganzen Winter geräumt wird. Die Zeiten unten gelten ohne Stau: An
        Wintersamstagen dauert es deutlich länger.
      </p>
      <ul>
        <li>
          <strong>Saint-Jean-de-Maurienne</strong>: 18 km, etwa 20 bis 25 Min.
        </li>
        <li>
          <strong>Chambéry</strong>: 90 km, etwa 1 Std. 15
        </li>
        <li>
          <strong>Grenoble</strong>: 120 km, etwa 1 Std. 30
        </li>
        <li>
          <strong>Turin</strong>: 150 km, etwa 2 Std. bis 2 Std. 30 (Fréjus-Tunnel,
          mautpflichtig)
        </li>
        <li>
          <strong>Genf</strong>: 180 km, etwa 2 Std. 20
        </li>
        <li>
          <strong>Lyon</strong>: 190 km, etwa 2 Std. 20 bis 2 Std. 30
        </li>
        <li>
          <strong>Paris</strong>: 660 km, etwa 7 Std.
        </li>
      </ul>
      <p>
        Vom 1. November bis 31. März sind in Savoyen Winterreifen oder Schneeketten Pflicht.
        Alles dazu steht in unserem Artikel{" "}
        <Link href="/de/guide/pneus-neige-chaines-albiez">
          Im Winter nach Albiez: Winterreifen, Schneeketten und Straße
        </Link>
        .
      </p>

      <h2>Mit dem Zug nach Saint-Jean-de-Maurienne</h2>
      <p>
        Der nächste Bahnhof ist <strong>Saint-Jean-de-Maurienne-Arvan</strong>, 18 km
        entfernt. Er wird von <strong>direkten TGV ab Paris Gare de Lyon</strong> angefahren
        (etwa 3 Std. 40, einige Züge pro Tag) sowie von einem direkten Zug nach Turin
        (1 Std. 56). Für die letzten Kilometer gibt es zwei Möglichkeiten: den Shuttlebus S33
        oder ein Taxi.
      </p>

      <h3>Der Shuttlebus S33, vom Tal nach Albiez</h3>
      <p>
        Die Linie S33 von Cars Région verbindet den Busbahnhof von Saint-Jean-de-Maurienne (mit Anschluss an die Züge) mit Albiez-Montrond. Sie fährt durch das Dorf und dann
        hinauf zum Mollard. Steigen Sie an der Haltestelle <strong>Le Col du Mollard</strong>{" "}
        aus: Sie liegt 250 m von <Link href="/de">der Wohnung</Link> entfernt.
      </p>
      <p>
        Es ist ein <strong>Rufbus</strong>: Er fährt nur, wenn ihn jemand gebucht hat. Sie
        müssen also <strong>mindestens 48 Stunden vorher reservieren</strong>, unter
        +33 4 8000 7000 oder auf der Website von Cars Région Savoie. Gepäck ist im Fahrpreis
        enthalten.
      </p>
      <ul>
        <li>
          <strong>Im Winter</strong>: Die Linie fährt vom 19. Dezember 2026 bis zum 10. April
          2027. Der Fahrplan der Saison ist noch nicht veröffentlicht: Er erscheint auf der
          Seite der Linie, Link unten.
        </li>
        <li>
          <strong>Im Sommer</strong>: 2026 fuhr der Shuttle samstags, vom 4. Juli bis zum
          29. August, mit zwei Fahrten hinauf (Abfahrt in Saint-Jean um 12:05 und 16:10 Uhr,
          eine Stunde Fahrt) und zwei Fahrten hinunter.
        </li>
      </ul>
      <p>Außerhalb dieser beiden Zeiträume fährt die Linie nicht: Dann bleibt nur das Taxi.</p>
      <p>
        Prüfen Sie vor der Zugbuchung den Fahrplan des Shuttles an Ihrem Reisetag: Es gibt
        nur wenige Abfahrten, und der Bus bestimmt, wann Sie in Saint-Jean sein müssen.
      </p>

      <div className="facts">
        <p>
          <strong>Preise</strong> (Sommer 2026): 12,50 € einfache Fahrt, 21 € Hin- und
          Rückfahrt; 8,90 € und 15 € für unter 26-Jährige; kostenlos für Kinder unter 2 Jahren.
          10 % Rabatt beim Online-Kauf mehr als 48 Stunden vor der Abfahrt.
        </p>
        <p>
          <strong>Fahrpläne und Reservierung</strong>:{" "}
          <a
            href="https://www.laregionvoustransporte.fr/cars-region/cars-region-de-la-savoie/ligne/s33-saint-jean-de-maurienne-albiez/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Linie S33 Saint-Jean-de-Maurienne / Albiez
          </a>{" "}
          (auf Französisch) oder unter +33 4 8000 7000 (Montag bis Samstag, 8 bis 19 Uhr).
        </p>
      </div>

      <h3>Das Taxi</h3>
      <p>
        Wenn Sie zu einer Zeit ankommen, in der der Shuttle nicht fährt, oder als Gruppe mit
        viel Gepäck reisen, fährt ein Taxi in 20 bis 25 Minuten vom Bahnhof hinauf zum
        Mollard. Das Tourismusbüro nennt <strong>Taxi La Rua</strong>, das Transfers zwischen
        dem Tal und Albiez anbietet (Kontaktdaten auf der Seite{" "}
        <a
          href="https://www.explore-maurienne.com/stations-villages/albiez-montrond/acces-et-informations-pratiques/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Accès et informations pratiques
        </a>
        , auf Französisch). Reservieren Sie besser im Voraus, vor allem an einem
        Wintersamstag.
      </p>

      <h2>Mit dem Flugzeug</h2>
      <p>
        Der nächste Flughafen ist <strong>Chambéry-Savoie</strong>, etwa 1 Std. 30 mit dem
        Auto. Grenoble-Isère und Lyon Saint-Exupéry liegen etwa 2 Std. bis 2 Std. 15 entfernt,
        Genf und Turin-Caselle etwa 2 Std. 30.
      </p>

      <h2>Vor Ort geht alles zu Fuß</h2>
      <p>
        Ist man einmal in der Wohnung, kann das Auto die ganze Woche stehen bleiben. Im Winter
        sind Pistenzugang, Pisten, die Skischule ESF, die Skiverleihgeschäfte und der Supermarkt{" "}
        <strong>250 m zu Fuß</strong> entfernt: Zum Skifahren braucht man keinen Shuttle.{" "}
        <a href={PROPERTY.links.skibus} target="_blank" rel="noopener noreferrer">
          Der kostenlose Skibus
        </a>
        , der das untere Dorf, den Chef-Lieu und Le Mollard verbindet, bringt Sie dagegen zum
        Kino und zum Festsaal, zu den Abendveranstaltungen des Animationsteams von Albiez. Im
        Sommer liegt der See
        am Mollard 350 m entfernt, das Reitzentrum 300 m.
      </p>
      <p>
        Wer mit dem Auto kommt, parkt kostenlos auf dem Parkplatz der Residenz, 50 m von der
        Wohnung, Stufen inbegriffen: bis ins oberste Stockwerk sind es rund fünfzig, gut zu wissen
        mit Kinderwagen oder schweren Koffern. Was man vor der Auffahrt einkaufen sollte,
        steht unter{" "}
        <Link href="/de/guide/faire-ses-courses-a-albiez">Einkaufen in Albiez</Link>.
      </p>
    </>
  );
}
