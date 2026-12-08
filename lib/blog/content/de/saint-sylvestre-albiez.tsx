import Link from "next/link";
import { longDate, num } from "@/lib/neighbour-resorts";
import { TOURIST_OFFICE } from "@/lib/heritage";
import {
  ALBIEZ_NYE as A,
  CHRISTMAS_HOLIDAYS as HOL,
  C_SHOW_DATE,
  C_SHOW_START,
  NEW_YEAR_CHECKED_ON,
} from "@/lib/new-year";

/* Aus der validierten französischen Fassung übersetzt. Quellen: siehe lib/new-year.ts. */

const L = "de";
const n = (v: number) => num(L, v);
const d = (iso: string, year = false) => longDate(L, iso, year);
const t = ([h, m]: readonly [number, number]) =>
  h === 0 && m === 0 ? "Mitternacht" : `${h}${m ? `.${String(m).padStart(2, "0")}` : ""} Uhr`;

export default function Article() {
  return (
    <>
      <p className="lead">
        Silvester 2026 fällt auf einen Donnerstag. In Albiez wird im Chef-Lieu gefeiert: eine
        Feuershow, ein Feuerwerk, dann ab Mitternacht ein Ball, alles kostenlos. Hier das
        Programm, Stand {d(NEW_YEAR_CHECKED_ON, true)}, und wie Sie den Abend von Le Mollard aus
        planen.
      </p>

      <h2>Der 31. Dezember in Albiez</h2>
      <p>
        <strong>Le Before du Réveillon</strong> auf der Place Opinel im Chef-Lieu: Feuershow mit
        Musik um {t(A.fireShow)}, dann Feuerwerk um {t(A.fireworks)}. Der Eintritt ist frei.
      </p>
      <p>
        <strong>Der Neujahrsball</strong> beginnt um {t(A.ball)} im Chef-Lieu, Route du
        Mollard: freier Eintritt, Bar vor Ort (Pfand auf Gläser). Saal und Ende sind nicht
        angegeben.
      </p>
      <p>
        Zwischen Feuerwerk und Ball bleibt der Abend für das Silvesteressen (siehe unten). Das
        Chef-Lieu liegt {n(A.chefLieuKm)} km von der Wohnung entfernt. Für den 31. ist kein
        Shuttle angekündigt (der Dienstagabend-Shuttle fährt nur zur C&apos;Show): Planen Sie
        das Auto ein, mit Winterausrüstung, und einen Fahrer, der nicht trinkt.
      </p>

      <h2>Silvesteressen in der Wohnung</h2>
      <p>
        Anfang Dezember hatte kein Restaurant in Albiez ein Silvestermenü veröffentlicht. Die
        Wohnung ist für Raclette und Fondue ausgestattet:
      </p>
      <ul>
        <li>
          der Sherpa an der Talstation Le Mollard bereitet Raclette und Fondue auf Bestellung
          vor (siehe{" "}
          <Link href="/de/guide/faire-ses-courses-a-albiez">Einkaufen in Albiez</Link>);
        </li>
        <li>
          für Brot und Gebäck liegt die{" "}
          <Link href="/de/guide/boulangerie-moulin-valentin-albiez">
            Bäckerei Moulin Valentin
          </Link>{" "}
          im Chef-Lieu: Fragen Sie, ob sie Bestellungen für den 31. annimmt;
        </li>
        <li>
          L&apos;Amuse Gueule, ein Partyservice an der Place Opinel, verkauft zum Mitnehmen, mit
          Reservierung: Fragen Sie nach einem Festmenü.
        </li>
      </ul>
      <p>
        Für ein Restaurant rufen Sie direkt an. Le Thé Lait Ski an der Talstation hat abends von
        Dienstag bis Freitag mit Reservierung geöffnet, hat für den 31. aber nichts angekündigt.
      </p>

      <h2>Die Neujahrswoche</h2>
      <p>
        Am Dienstag, {d(C_SHOW_DATE)}, ab {t(C_SHOW_START)}, findet die{" "}
        <Link href="/de/guide/albiez-c-show">Albiez C&apos;Show</Link> an der Talstation Le
        Mollard statt, 250 m von der Wohnung: Fackelabfahrt, Pistenraupen-Show, Feuerwerk und
        Glühwein, spendiert von der ESF. Die übrigen kostenlosen Termine der Woche finden Sie
        unter{" "}
        <Link href="/de/guide/animations-gratuites-albiez-semaine">
          den kostenlosen Veranstaltungen in Albiez
        </Link>
        . Für den 1. Januar ist nichts angekündigt, und die Liftzeiten haben wir nicht gefunden:
        Prüfen Sie sie am Vortag.
      </p>

      <h2>Praktisches</h2>
      <ul>
        <li>
          Die Weihnachtsferien dauern vom {d(HOL.from, true)} bis zum {d(HOL.to, true)}, in
          allen Zonen: Reservieren Sie Skikurse und Ausrüstung im Voraus (siehe{" "}
          <Link href="/de/guide/reserver-ski-esf-en-avance">ESF im Voraus buchen</Link>).
        </li>
        <li>
          An den großen Reisetagen sind die Straßen zu den Skiorten voll; Winterreifen oder
          Schneeketten sind Pflicht (siehe{" "}
          <Link href="/de/guide/pneus-neige-chaines-albiez">Winterreifen und Ketten</Link>).
        </li>
        <li>
          Überlassen Sie Feuerwerk den Profis: Die Präfektur Savoyen hat Verkauf und Gebrauch
          von Böllern und Feuerwerk über die Feiertage im Dezember 2020 und 2024 per Erlass
          geregelt; der Erlass für 2026 war Anfang Dezember noch nicht veröffentlicht.
        </li>
        <li>
          Programme können sich ändern: Das Tourismusbüro hilft unter{" "}
          <a href={TOURIST_OFFICE.phoneHref}>{TOURIST_OFFICE.phoneIntl}</a>.
        </li>
      </ul>

      <h2>Silvester in Le Mollard</h2>
      <p>
        Von der Wohnung aus liegt die C&apos;Show 250 m entfernt, das Silvesterfeuerwerk{" "}
        {n(A.chefLieuKm)} km. Für einen Aufenthalt in diesem Winter oder für die Feiertage im
        nächsten Jahr: <Link href="/de/ski#reserver">der Kalender der Wohnung</Link>.
      </p>
    </>
  );
}
