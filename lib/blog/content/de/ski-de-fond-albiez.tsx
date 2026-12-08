import Link from "next/link";
import { SEASON_LABEL, euro, longDate, num } from "@/lib/neighbour-resorts";
import { MONTROND_SNOWSHOE, NORDIC, NORDIC_CHECKED_ON, NORDIC_RENTAL } from "@/lib/nordic-areas";

/* Aus der validierten französischen Fassung übersetzt (Quellen: lib/nordic-areas.ts). */

const L = "de";
const n = (v: number) => num(L, v);
const d = (iso: string, year = true) => longDate(L, iso, year);
const { saintSorlin: ss, karellis: ka, grandCoin: gc, bessans: be } = NORDIC;

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function Article() {
  return (
    <>
      <p className="lead">
        Albiez hat keine präparierte Langlaufloipe. Das Fremdenverkehrsamt selbst empfiehlt Le
        Grand Coin. Doch höchstens eine Autostunde entfernt gibt es genug zu tun, von der kurzen
        Skating-Runde bis zu den großen Schleifen von Les Karellis. Wohin, wo man die
        Ausrüstung leiht und was man vor Ort machen kann.
      </p>

      <h2>In Albiez: Schneeschuhe statt Langlauf</h2>
      <p>
        Die Winterwege von Albiez sind für Schneeschuhe gedacht, vor allem die große Tour zum
        Plateau de Montrond ab Le Chalmieu ({n(MONTROND_SNOWSHOE.km)} km,{" "}
        {n(MONTROND_SNOWSHOE.climbM)} Höhenmeter, siehe{" "}
        <Link href="/de/guide/raquettes-albiez">Schneeschuhwandern in Albiez</Link>). Für
        Langlauf sind sie nicht gespurt. Vom Plateau kehren Sie auf demselben Weg zurück: Der
        direkte Abstieg zum Skigebiet wird dringend abgeraten, das Gelände kann lawinengefährdet
        sein.
      </p>
      <p>
        Langlaufski leihen, ohne ins Tal zu fahren: {NORDIC_RENTAL.name}, {NORDIC_RENTAL.street}{" "}
        in Le Mollard, hat welche. Rufen Sie an, um die Verfügbarkeit zu prüfen:{" "}
        <a href={NORDIC_RENTAL.phoneHref}>{NORDIC_RENTAL.phoneIntl}</a>.
      </p>

      <h2>Saint-Sorlin-d&apos;Arves, am nächsten</h2>
      <p>
        {n(ss.roadKm)} km Straße, etwa {ss.minutes} Min.{" "}
        <a href={ss.url} {...ext}>
          Das Langlaufgebiet Les Îles
        </a>{" "}
        bietet etwa {n(ss.villageKm)} km Skating-Loipe nahe dem Dorf. Weiter oben, auf{" "}
        {n(ss.highAltitude)} m, beginnen {ss.highLoops} Skating-Runden an der Bergstation des
        Sessellifts Les Choseaux (Zugangsbedingungen prüfen). Genug für eine kurze Runde, nur
        Skating.
      </p>

      <h2>Les Karellis, kostenlos</h2>
      <p>
        {n(ka.roadKm)} km Straße, {ka.minutes[0]} bis {ka.minutes[1]} Min., auf der anderen
        Seite des Maurienne-Tals.{" "}
        <a href={ka.url} {...ext}>
          {n(ka.slopesKm)} km Loipen
        </a>
        , klassisch und Skating, und der Zugang ist kostenlos. Vier Runden, von der blauen Belle
        Combe bis zur schwarzen Le Suiffet. Es ist das nächstgelegene Gebiet für den klassischen
        Stil.
      </p>

      <h2>Le Grand Coin, die Empfehlung des Fremdenverkehrsamts</h2>
      <p>
        {n(gc.roadKm)} km Straße, etwa 1 Std., ab dem Col du Chaussy (über
        Saint-Jean-de-Maurienne und Montpascal).{" "}
        <a href={gc.url} {...ext}>
          {n(gc.slopesKm)} km Langlaufloipen laut Fremdenverkehrsamt
        </a>{" "}
        und {n(gc.snowshoeKm)} km Schneeschuhwege, zwischen {n(gc.altitudeMin)} und{" "}
        {n(gc.altitudeMax)} m. Das Gebiet trägt das Label Nordic France. Geplante Öffnung am{" "}
        {d(gc.opens)}. Die Straße zwischen dem Col du Chaussy und dem anderen Zugang in
        Bonvillard ist im Winter gesperrt: Wählen Sie Ihren Zugang vor der Abfahrt.
      </p>
      <p>
        Einige Termine: die lappländische Weihnacht (Noël lapon) am {d(gc.events.laponie)}, Les
        Hivernales am {d(gc.events.hivernales)}.
      </p>

      <h2>Bessans, für einen ganzen Tag</h2>
      <p>
        {n(be.roadKm)} km Straße, etwa 1 Std. 30, also 3 Std. Fahrt hin und zurück, in der
        Haute Maurienne.{" "}
        <a href={be.url} {...ext}>
          Etwa {n(be.slopesKm)} km präparierte Loipen
        </a>
        , Skating und klassisch, zwischen {n(be.altitudeMin)} und {n(be.altitudeMax)} m, dazu ein
        Biathlonstadion; das Laserschießen steht allen offen, mit Reservierung. Eine Loipe aus
        über den Sommer gelagertem Schnee öffnet schon am {d(be.snowfarmingOpens)}; der Rest des
        Gebiets hängt vom Schnee ab. Saison bis {d(be.closes)}.
      </p>

      <h2>Die Preise</h2>
      <p>
        Les Karellis sind kostenlos. Für Le Grand Coin und Bessans haben wir am{" "}
        {d(NORDIC_CHECKED_ON)} keine Preise für die Saison {SEASON_LABEL} gefunden; zur
        Orientierung: Ein Tag kostete 2025-2026 {euro(L, gc.lastSeasonDay)} bzw.{" "}
        {euro(L, be.lastSeasonDay)}. Für Saint-Sorlin erkundigen Sie sich vor Ort. Prüfen Sie in
        jedem Fall Öffnung und Präparierung am selben Tag, besonders in Le Grand Coin, das
        tiefer liegt.
      </p>

      <h2>Unterwegs</h2>
      <p>
        Die Zeiten gelten für schneefreie Straßen; bei Schneefall mehr einplanen. Vom
        1. November bis 31. März sind Winterreifen oder Schneeketten in den Berggemeinden
        Savoyens Pflicht.
      </p>

      <h2>Das Basislager</h2>
      <p>
        Alpinski für die Woche, Langlauf für einen Tag:{" "}
        <Link href="/de/ski#reserver">Die Wohnung</Link> liegt 250 m von der Talstation Le
        Mollard. Zum Vergleich der alpinen Skigebiete siehe{" "}
        <Link href="/de/guide/stations-voisines-albiez">unseren Artikel über die Nachbarskigebiete</Link>.
      </p>
    </>
  );
}
