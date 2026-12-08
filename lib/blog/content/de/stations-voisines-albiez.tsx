import Link from "next/link";
import NeighbourTable, { type NeighbourTableLabels } from "@/lib/blog/NeighbourTable";
import {
  ALBIEZ_PASS,
  LA_CHAL,
  PRICES_CHECKED_ON,
  SEASON_LABEL,
  euro,
  longDate,
  neighbour,
  num,
} from "@/lib/neighbour-resorts";
import { RESORT } from "@/lib/property";

/* Aus der validierten französischen Fassung übersetzt (Quellen: lib/neighbour-resorts.ts). */

const L = "de";
const e = (v: number) => euro(L, v);
const n = (v: number) => num(L, v);
const d = (iso: string, year = true) => longDate(L, iso, year);

const TABLE: NeighbourTableLabels = {
  caption: `Skipässe für Erwachsene in den Skigebieten rund um Albiez, Saison ${SEASON_LABEL}`,
  domain: "Skigebiet",
  slopes: "Pisten",
  from: "Ab der Wohnung",
  day: "1 Tag",
  sixDays: "6 Tage",
  walk: (m) => `zu Fuß, ${m} m`,
  withSybelles: "Albiez + 1 Tag Sybelles",
  about: (min) => `etwa ${min} Min.`,
  range: (a, b) => `${a} bis ${b} Min.`,
  aboutHour: "etwa 1 Std.",
  via: (place) => `über ${place}`,
  highSeason: "Hauptsaison",
  approxNote: "Häufig genannte Zahl, vom Skigebiet nicht veröffentlicht.",
  mobileHint: "Preis neben dem Namen: 6-Tage-Pass für Erwachsene.",
  pricesLink: "Preisliste des Skigebiets",
};

const karellis = neighbour("karellis");
const galibier = neighbour("galibierThabor");
const grand = neighbour("grandDomaine");
const sybelles = neighbour("sybelles");
const vto = neighbour("valThorensOrelle");
const troisV = neighbour("troisVallees");

export default function Article() {
  const couple = 2 * ALBIEZ_PASS.sixDays;
  const coupleSyb = 2 * sybelles.sixDays;
  return (
    <>
      <p className="lead">
        Albiez bietet {n(RESORT.slopesKm)} km Pisten und einen Skipass, der günstiger ist als
        der aller großen Nachbarskigebiete. Diese liegen höchstens eine Autostunde entfernt:
        genug für einen Tapetenwechsel an einem Tag. Was sie bieten, was sie kosten, und das
        Angebot des Skigebiets, um einen Tag in Les Sybelles zu fahren.
      </p>

      <h2>Eine Woche in Albiez, ein Tag in Les Sybelles</h2>
      <p>
        Das Skigebiet Albiez verkauft einen Pass{" "}
        <strong>„5 Tage Albiez + 1 Tag Sybelles“</strong>: {e(ALBIEZ_PASS.withSybelles.adult)}{" "}
        für Erwachsene, {e(ALBIEZ_PASS.withSybelles.child)} für Kinder,{" "}
        {e(ALBIEZ_PASS.withSybelles.senior)} für Senioren. Das sind{" "}
        {e(ALBIEZ_PASS.withSybelles.adult - ALBIEZ_PASS.sixDays)} mehr als 6 Tage nur in
        Albiez ({e(ALBIEZ_PASS.sixDays)}).
      </p>
      <p>
        Mit diesem Pass erfolgt der Zugang zu Les Sybelles{" "}
        <strong>ausschließlich über Saint-Jean-d&apos;Arves</strong>, ab La Chal,{" "}
        {n(LA_CHAL.roadKm)} km Straße von der Wohnung, etwa {LA_CHAL.minutes} Min. Er ist auf{" "}
        <a href={ALBIEZ_PASS.pricesUrl} target="_blank" rel="noopener noreferrer">
          der Website des Skigebiets
        </a>{" "}
        erhältlich.
      </p>

      <h2>Die Preise im Vergleich</h2>
      <p>
        Öffentliche Preise für Erwachsene, Saison {SEASON_LABEL}, erhoben am{" "}
        {d(PRICES_CHECKED_ON)} auf den Websites der Skigebiete. Fahrzeiten ab der Wohnung, ohne
        Schnee.
      </p>
      <NeighbourTable locale={L} labels={TABLE} />
      <p>
        Für ein Paar kosten sechs Skitage {e(couple)} in Albiez und {e(coupleSyb)} in Les
        Sybelles: etwa {e(Math.round((coupleSyb - couple) / 10) * 10)} Unterschied. Die Preise
        für Kinder und Senioren stehen auf den Websites der Skigebiete.
      </p>

      <h2>Les Sybelles, der große Nachbar</h2>
      <p>
        Les Sybelles verbindet Saint-Sorlin-d&apos;Arves, Saint-Jean-d&apos;Arves, Le Corbier, La
        Toussuire, Saint-Colomban-des-Villards und Les Bottières. Der nächste Einstieg ist
        Saint-Sorlin-d&apos;Arves, etwa {sybelles.minutes![0]} Min. Fahrt ({n(sybelles.roadKm!)}{" "}
        km). Das Gebiet ist vom {d(sybelles.opens!, false)} bis {d(sybelles.closes!)}{" "}
        geöffnet, Albiez dagegen vom {d(ALBIEZ_PASS.opens, false)} bis{" "}
        {d(ALBIEZ_PASS.closes, false)}. Wie man es vor und nach der Saison in Albiez nutzt,
        steht unter{" "}
        <Link href="/de/guide/quelle-semaine-skier-albiez">
          welche Woche zum Skifahren in Albiez
        </Link>
        .
      </p>

      <h2>Les Karellis, Schnee in der Höhe</h2>
      <p>
        {karellis.minutes![0]} bis {karellis.minutes![1]} Min. entfernt, auf der anderen Seite
        des Maurienne-Tals: {n(karellis.slopesKm!)} km Pisten zwischen{" "}
        {n(karellis.altitudeMin!)} und {n(karellis.altitudeMax!)} m, davon etwa 70 % über{" "}
        {n(2000)} m. Ein autofreier Ort mitten im Lärchenwald. Preislich liegt es Albiez am
        nächsten: {e(karellis.day)} pro Tag, {e(karellis.sixDays)} für 6 Tage. Geöffnet vom{" "}
        {d(karellis.opens!, false)} bis {d(karellis.closes!)}.
      </p>

      <h2>Valloire und Valmeinier</h2>
      <p>
        Das Skigebiet Galibier-Thabor, etwa 1 Std. entfernt: {n(galibier.slopesKm!)} km Pisten,
        bis {n(galibier.altitudeMax!)} m auf der Seite von Valmeinier. {e(galibier.day)} pro
        Tag.
      </p>

      <h2>Orelle, das Tor zu Les 3 Vallées</h2>
      <p>
        In Orelle, etwa {vto.minutes![0]} Min. entfernt, fährt eine Gondelbahn hinauf ins
        Skigebiet Val Thorens und von dort in Les 3 Vallées, {n(troisV.slopesKm!)} km Pisten.
        In der Hauptsaison kostet ein Tag {e(vto.day)} für Val Thorens-Orelle und{" "}
        {e(troisV.day)} für Les 3 Vallées.
      </p>

      <h2>Saint-François-Longchamp</h2>
      <p>
        Etwa 1 Std. entfernt ist Saint-François-Longchamp mit Valmorel verbunden: Le Grand
        Domaine, {n(grand.slopesKm!)} km Pisten, bis {n(grand.altitudeMax!)} m.{" "}
        {e(grand.day)} pro Tag.
      </p>

      <h2>Unterwegs</h2>
      <p>
        Die Zeiten gelten ohne Schnee; bei Schneefall mehr einplanen. Vom 1. November bis
        31. März sind Winterreifen oder Schneeketten in den Berggemeinden Savoyens Pflicht.
      </p>

      <h2>Das Basislager</h2>
      <p>
        Das Skigebiet Albiez für die Woche, ein Tag anderswo zur Abwechslung:{" "}
        <Link href="/de/ski#reserver">Die Wohnung</Link> liegt 250 m von der Talstation Le
        Mollard.
      </p>
    </>
  );
}
