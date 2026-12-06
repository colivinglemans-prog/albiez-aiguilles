import Link from "next/link";
import { PROPERTY } from "@/lib/property";

/*
 * Translation of the French article (fr/forfait-saison-albiez.tsx), revised on
 * 6 December 2026 after the end of the half-price pre-sale (2 December): full price,
 * child season pass shown at €335.
 */
export default function Article() {
  return (
    <>
      <p className="lead">
        Der Saisonpass von Albiez kostet <strong>497 €</strong> für Erwachsene. Das
        Skigebiet ist von Samstag, 19. Dezember 2026, bis Sonntag, 21. März 2027, geöffnet.
        Bleibt die Frage, ab wie vielen Tagen er sich lohnt: Die Tages- und Wochenpässe
        liefern die Antwort.
      </p>

      <h2>Die Preise des Saisonpasses 2026-2027</h2>
      <ul>
        <li>
          <strong>Erwachsene</strong> (12 bis 64 Jahre): <strong>497 €</strong>
        </li>
        <li>
          <strong>Kinder</strong> (5 bis 11 Jahre): <strong>335 €</strong>
        </li>
        <li>
          <strong>Senioren</strong> (65 bis 74 Jahre): <strong>457 €</strong>
        </li>
        <li>
          <strong>Unter 5 und ab 75 Jahren</strong>: kostenloser Skipass, an der Kasse mit
          Altersnachweis abzuholen
        </li>
      </ul>
      <p>
        Gut zu wissen: Ab 12 Jahren gilt bereits der Erwachsenentarif. In dieser Saison hat
        das Skigebiet den Saisonpass im Vorverkauf bis zum 2. Dezember 2026 auch zum halben
        Preis verkauft: Kommt das Angebot im Herbst 2027 wieder, ändert sich die Rechnung
        (siehe unten).
      </p>

      <h2>Womit man vergleichen muss</h2>
      <p>Die Vergleichspässe, jeweils Erwachsene / Kinder / Senioren:</p>
      <ul>
        <li>
          <strong>Tag</strong>: 32,50 € / 27,50 € / 30 €
        </li>
        <li>
          <strong>6 Tage</strong>: 177 € / 140 € / 158 €
        </li>
        <li>
          <strong>8 Tage</strong>: 215 € / 168 € / 192 €
        </li>
        <li>
          <strong>Wochenende</strong> (Samstag und Sonntag): 40,50 € / 36,50 € / 38,50 €
        </li>
        <li>
          <strong>Samstag</strong>: 14 € für alle, online gekauft vor Mittwoch 0 Uhr
          (also spätestens Dienstagabend), sonst 16 €
        </li>
      </ul>

      <h2>Ab wann er sich lohnt</h2>
      <h3>Es braucht drei Skiwochen</h3>
      <p>
        Mit 497 € entspricht der Erwachsenenpass etwas mehr als <strong>fünfzehn
        Tagespässen</strong> zum Normalpreis. In der Praxis:
      </p>
      <ul>
        <li>
          <strong>Eine Woche</strong> (6 Tage, 177 €): Der Saisonpass lohnt sich nicht.
        </li>
        <li>
          <strong>Zwei Wochen</strong> (2 × 177 = 354 €): immer noch nicht.
        </li>
        <li>
          <strong>Drei Wochen</strong> (3 × 177 = 531 €): Der Saisonpass spart 34 € pro
          Erwachsenem.
        </li>
        <li>
          <strong>Nur Wochenenden</strong>: Zwölf Wochenenden kosten 486 €; ab dem
          dreizehnten lohnt er sich, von vierzehn in der Saison.
        </li>
      </ul>
      <p>
        Für ein Kind gilt dasselbe: 335 € gegen 140 € pro Woche, also lohnend ab der dritten
        Woche (420 €). Für Senioren 457 € gegen 158 €, gleiches Ergebnis (474 € für drei
        Wochen).
      </p>
      <h3>Falls der Vorverkauf zum halben Preis wiederkommt</h3>
      <p>
        In dieser Saison kostete der Erwachsenenpass bis zum 2. Dezember 249 €. Zu diesem
        Preis reichten zwei Wochen (354 €), um ihn reinzuholen. Wiederholt das Skigebiet das
        Angebot im Herbst 2027, ist das der richtige Moment für alle, die im Winter zwei
        Wochen oder mehr Ski fahren.
      </p>
      <h3>Wann er nichts bringt: ein oder zwei Aufenthalte von einer Woche</h3>
      <p>
        Bei <strong>einem einzigen Aufenthalt</strong> von einer Woche oder etwas mehr holt
        man den Saisonpass nie herein: Acht Tage am Stück kosten mit dem 8-Tage-Pass 215 €.
        Zwei Wochenaufenthalte im Winter auch nicht. Und für einzelne Samstage schlägt der
        Samstagspass für 14 € online alles andere.
      </p>

      <h2>Für Familien</h2>
      <p>
        Das Skigebiet bietet ein <strong>Familienpaket 6 Tage</strong> (zwei Erwachsene und
        zwei Jugendliche von 5 bis 17 Jahren) für 604 € online — beim Kauf spätestens drei
        Tage vor dem ersten Skitag — und 619 € an der Kasse. Mit ihm muss man den Saisonpass
        vergleichen:
      </p>
      <ul>
        <li>
          Zwei Erwachsene und zwei Kinder von 5 bis 11 Jahren mit Saisonpass: 2 × 497 + 2
          × 335 = <strong>1 664 €</strong>.
        </li>
        <li>
          Dieselbe Familie mit dem Familienpaket: 604 € für eine Woche, 1 208 € für zwei,{" "}
          <strong>1 812 € für drei</strong>.
        </li>
      </ul>
      <p>
        Ein oder zwei Wochen: das Paket. Drei Wochen oder mehr: der Saisonpass, mit knapp
        150 € Unterschied. Mit zwei Jugendlichen von 12 bis 17 Jahren, die beim Saisonpass
        als Erwachsene zählen (4 × 497 = 1 988 €), bleibt das Paket selbst über drei Wochen
        günstiger.
      </p>

      <h2>Vor der Bestellung</h2>
      <ul>
        <li>
          Ein <strong>aktuelles Passfoto</strong> (ohne Kopfbedeckung und Sonnenbrille) und
          ein <strong>Altersnachweis</strong> werden bei der Bestellung verlangt, online wie
          an der Kasse.
        </li>
        <li>
          Der Skipass liegt auf einer Freihandkarte, die online aufgeladen werden kann.
          Abholung an den Kassen im <strong>Chef-lieu</strong> oder am{" "}
          <strong>Mollard</strong> — die am Mollard liegt am Pistenzugang, 250 m von der
          Wohnung.
        </li>
        <li>Die Versicherung Carré Neige gibt es optional im Warenkorb.</li>
        <li>
          Die Seite des Skigebiets setzt ein Sternchen hinter „Skigebiet“, ohne zu sagen,
          was es bedeutet. Der Saisonpass gilt im Skigebiet von Albiez; für einen Tag in{" "}
          <a href={PROPERTY.links.sybelles} target="_blank" rel="noopener noreferrer">
            Les Sybelles
          </a> verkauft das Skigebiet einen eigenen Pass „5 Tage Albiez + 1 Tag Sybelles“ (200 € Erwachsene, 166 € Kinder), Zugang über Saint-Jean-d'Arves.
        </li>
      </ul>
      <div className="facts">
        <p>
          <strong>Online kaufen</strong> —{" "}
          <a href={PROPERTY.links.resort} target="_blank" rel="noopener noreferrer">
            station-albiez.com
          </a>
          <br />
          Die obigen Preise sind die, die das Skigebiet am 6. Dezember 2026 anzeigte:
          Maßgeblich ist der Betrag im Warenkorb.
        </p>
      </div>

      <p>
        Siehe auch:{" "}
        <Link href="/de/guide/domaine-skiable-albiez-secteur-mollard">
          Skifahren in Albiez ab dem Sektor Le Mollard
        </Link>
        , <Link href="/de/guide/louer-ses-skis-a-albiez">Skiverleih in Albiez</Link>,{" "}
        <Link href="/de/guide/cours-de-ski-esf-albiez">Skikurse der ESF</Link> und{" "}
        <Link href="/de/ski">die Winterseite der Wohnung</Link>.
      </p>
    </>
  );
}
