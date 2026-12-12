import Link from "next/link";
import { PROPERTY } from "@/lib/property";

export default function Article() {
  return (
    <>
      <p className="lead">
        In{" "}
        <Link href="/de">der Wohnung</Link> gibt es keine Waschmaschine. Bei einem
        Wochenende spielt das keine Rolle; im Sommer, wenn Sie zwei Wochen bleiben, möchten
        Sie zur Mitte des Aufenthalts eine Wäsche waschen. Drei Waschsalons mit
        Selbstbedienung liegen in Reichweite, und jeder lässt sich mit einem Ausflug
        verbinden, den Sie ohnehin machen.
      </p>

      <h2>Die drei nächstgelegenen Waschsalons</h2>
      <h3>Saint-Jean-de-Maurienne, am Carrefour Market</h3>
      <p>
        Der praktischste: Er ist <strong>rund um die Uhr, 7 Tage die Woche geöffnet</strong>,
        auf dem Parkplatz des Supermarkts, in dem Sie den Großeinkauf erledigen. Die
        Maschinen fassen 6 bis 30 kg, Waschmittel ist inklusive, bezahlt wird bar oder mit
        Karte.
      </p>
      <div className="facts">
        <p>
          <strong>Wo</strong>: Parkplatz des Carrefour Market, chemin de Combe Paillarde,
          73300 Saint-Jean-de-Maurienne, 18 km von Albiez (20 bis 25 Min.).
        </p>
      </div>

      <h3>Saint-Jean-de-Maurienne, im Stadtzentrum</h3>
      <p>
        Place du Marché, <strong>täglich von 7 bis 21.30 Uhr</strong>. Derselbe Betreiber
        wie am Carrefour, mit einem Vorteil: Welche Maschinen frei sind, sehen Sie online,
        bevor Sie hinunterfahren.
      </p>
      <div className="facts">
        <p>
          <strong>Öffnungszeiten und freie Maschinen</strong>:{" "}
          <a href={PROPERTY.links.laundry} target="_blank" rel="noopener noreferrer">
            maurienne-laveries.com
          </a>
        </p>
      </div>

      <h3>Saint-Sorlin-d'Arves, auf der anderen Seite des Col du Mollard</h3>
      <p>
        Am Fuß der Residenz L'Orée des Pistes,{" "}
        <strong>ganzjährig von 7 bis 22 Uhr</strong>, mit 4 Waschmaschinen und 2 Trocknern.
        Achtung: <strong>nur Barzahlung</strong>.
      </p>
      <div className="facts">
        <p>
          <strong>Wo</strong>: Saint-Sorlin-d'Arves, 12 km über den Col du Mollard (15 bis
          20 Min.), ohne ins Tal hinunterzufahren.{" "}
          <a
            href={PROPERTY.links.laundrySaintSorlin}
            target="_blank"
            rel="noopener noreferrer"
          >
            Seite des Skiorts
          </a>
        </p>
      </div>

      <h2>Sommer und Nebensaison: die Wäsche zur Halbzeit</h2>
      <p>
        Das ist der häufigste Fall: zwei Wochen Sommerurlaub, Wander- oder Radkleidung im
        Wechsel und eine Wäsche ungefähr zur Mitte des Aufenthalts.
      </p>
      <p>
        <strong>Am Einkaufstag, in Saint-Jean.</strong> Sie starten die Maschine am
        Carrefour Market, erledigen{" "}
        <Link href="/de/guide/faire-ses-courses-a-albiez">die Einkäufe</Link> während des
        Waschgangs und fahren mit sauberer Wäsche wieder hinauf. In der Nebensaison ist der
        Sherpa-Laden in Le Mollard geschlossen und Sie fahren ohnehin nach Saint-Jean: Unser
        Artikel{" "}
        <Link href="/de/guide/albiez-hors-saison">Albiez in der Nebensaison</Link> zeigt,
        was geöffnet bleibt.
      </p>
      <p>
        <strong>Ein halber Tag in Saint-Sorlin-d'Arves.</strong> Sie starten die Maschine
        und verbringen die Waschzeit im Dorf:
      </p>
      <ul>
        <li>
          im Laden der{" "}
          <Link href="/de/guide/fromagerie-cooperative-beaufort-des-arves">
            Käsereigenossenschaft des Beaufort des Arves
          </Link>
          , direkt in Saint-Sorlin;
        </li>
        <li>
          in der Saison beim Dorffest (Beaufort-Herstellung wie früher, Alphörner) und am
          15. August beim Fest der Vereine mit Feuerwerk: siehe{" "}
          <Link href="/de/guide/fetes-vallee-des-arves">die Feste im Arves-Tal</Link>;
        </li>
        <li>
          auf der Straße zum Col de la Croix de Fer, die im Dorf beginnt: Wanderer finden
          die Seen am Pass, Radfahrer einen der großen Anstiege der{" "}
          <Link href="/de/guide/col-du-mollard-velo">Mollard-Runde</Link>.
        </li>
      </ul>

      <h2>Im Winter</h2>
      <p>
        In einer Skiwoche wird selten gewaschen, aber es gelten dieselben zwei
        Möglichkeiten:
      </p>
      <ul>
        <li>
          <strong>In Saint-Jean</strong>, zusammen mit dem Einkauf oder dem{" "}
          <Link href="/de/guide/recharger-voiture-electrique-albiez">
            Laden des Elektroautos
          </Link>
          .
        </li>
        <li>
          <strong>In Saint-Sorlin</strong>, an dem Tag, an dem Sie in Les Sybelles Ski
          fahren: Saint-Sorlin ist der nächstgelegene Zugang (siehe{" "}
          <Link href="/de/guide/stations-voisines-albiez">die Nachbarskiorte</Link>). Der
          Waschsalon liegt auf dem Weg, hin oder zurück.
        </li>
      </ul>

      <h2>Gut zu wissen</h2>
      <ul>
        <li>
          <strong>Nehmen Sie Bargeld mit</strong> für Saint-Sorlin; in Saint-Jean wird
          Karte akzeptiert.
        </li>
        <li>
          <strong>Lesen Sie das Etikett</strong> von Funktionskleidung (Ski, Rad,
          Wandern): Manche Stücke vertragen den Trockner schlecht.
        </li>
        <li>
          <strong>In Saint-Jean liefern die Maschinen das Waschmittel</strong>; bringen Sie
          Ihr eigenes mit, wenn Sie es lieber mögen.
        </li>
      </ul>
    </>
  );
}
