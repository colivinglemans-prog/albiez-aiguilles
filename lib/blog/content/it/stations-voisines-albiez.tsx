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

/* Tradotto dalla versione francese validata (fonti: lib/neighbour-resorts.ts). */

const L = "it";
const e = (v: number) => euro(L, v);
const n = (v: number) => num(L, v);
const d = (iso: string, year = true) => longDate(L, iso, year);

const TABLE: NeighbourTableLabels = {
  caption: `Skipass per adulti dei comprensori vicini ad Albiez, stagione ${SEASON_LABEL}`,
  domain: "Comprensorio",
  slopes: "Piste",
  from: "Dall'appartamento",
  day: "1 giorno",
  sixDays: "6 giorni",
  walk: (m) => `a piedi, ${m} m`,
  withSybelles: "Albiez + 1 giorno Sybelles",
  about: (min) => `circa ${min} min`,
  range: (a, b) => `da ${a} a ${b} min`,
  aboutHour: "circa 1 h",
  via: (place) => `da ${place}`,
  highSeason: "alta stagione",
  approxNote: "Dato citato di frequente, non pubblicato dal comprensorio.",
  mobileHint: "Prezzo accanto al nome: skipass 6 giorni adulto.",
  pricesLink: "Listino del comprensorio",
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
        Albiez offre {n(RESORT.slopesKm)} km di piste e uno skipass più economico di quello di
        tutti i grandi comprensori vicini. Questi sono al massimo a un&apos;ora di auto:
        abbastanza per cambiare aria per un giorno. Cosa offrono, quanto costano e la formula
        della stazione per sciare un giorno a Les Sybelles.
      </p>

      <h2>Una settimana ad Albiez, un giorno a Les Sybelles</h2>
      <p>
        La stazione di Albiez vende uno skipass{" "}
        <strong>«5 giorni Albiez + 1 giorno Sybelles»</strong>:{" "}
        {e(ALBIEZ_PASS.withSybelles.adult)} per un adulto, {e(ALBIEZ_PASS.withSybelles.child)}{" "}
        per un bambino, {e(ALBIEZ_PASS.withSybelles.senior)} per un senior. Sono{" "}
        {e(ALBIEZ_PASS.withSybelles.adult - ALBIEZ_PASS.sixDays)} in più dei 6 giorni solo ad
        Albiez ({e(ALBIEZ_PASS.sixDays)}).
      </p>
      <p>
        Con questo skipass, l&apos;accesso a Les Sybelles avviene{" "}
        <strong>solo da Saint-Jean-d&apos;Arves</strong>, partendo da La Chal, a{" "}
        {n(LA_CHAL.roadKm)} km di strada dall&apos;appartamento, circa {LA_CHAL.minutes} min.
        Si acquista sul{" "}
        <a href={ALBIEZ_PASS.pricesUrl} target="_blank" rel="noopener noreferrer">
          sito della stazione
        </a>
        .
      </p>

      <h2>I prezzi a confronto</h2>
      <p>
        Tariffe pubbliche per adulti della stagione {SEASON_LABEL}, rilevate il{" "}
        {d(PRICES_CHECKED_ON)} sui siti delle stazioni. Tempi di guida dall&apos;appartamento,
        senza neve.
      </p>
      <NeighbourTable locale={L} labels={TABLE} />
      <p>
        Per una coppia, sei giorni di sci costano {e(couple)} ad Albiez e {e(coupleSyb)} a Les
        Sybelles: circa {e(Math.round((coupleSyb - couple) / 10) * 10)} di differenza. Le
        tariffe per bambini e senior sono sui siti delle stazioni.
      </p>

      <h2>Les Sybelles, il grande vicino</h2>
      <p>
        Les Sybelles collega Saint-Sorlin-d&apos;Arves, Saint-Jean-d&apos;Arves, Le Corbier, La
        Toussuire, Saint-Colomban-des-Villards e Les Bottières. L&apos;ingresso più vicino è
        Saint-Sorlin-d&apos;Arves, a circa {sybelles.minutes![0]} min di strada (
        {n(sybelles.roadKm!)} km). È aperto dal {d(sybelles.opens!, false)} al{" "}
        {d(sybelles.closes!)}, contro il periodo dal {d(ALBIEZ_PASS.opens, false)} al{" "}
        {d(ALBIEZ_PASS.closes, false)} ad Albiez. Per approfittarne prima e dopo la stagione di
        Albiez, vedi{" "}
        <Link href="/it/guide/quelle-semaine-skier-albiez">
          quale settimana scegliere per sciare ad Albiez
        </Link>
        .
      </p>

      <h2>Les Karellis, la neve in quota</h2>
      <p>
        A {karellis.minutes![0]}-{karellis.minutes![1]} min, dall&apos;altra parte della valle
        della Maurienne: {n(karellis.slopesKm!)} km di piste tra {n(karellis.altitudeMin!)} e{" "}
        {n(karellis.altitudeMax!)} m, di cui circa il 70 % sopra i {n(2000)} m. Una stazione
        senza auto, in mezzo ai larici. È la più vicina ad Albiez per prezzo:{" "}
        {e(karellis.day)} al giorno, {e(karellis.sixDays)} per 6 giorni. Aperta dal{" "}
        {d(karellis.opens!, false)} al {d(karellis.closes!)}.
      </p>

      <h2>Valloire e Valmeinier</h2>
      <p>
        Il comprensorio Galibier-Thabor, a circa 1 h: {n(galibier.slopesKm!)} km di piste, fino
        a {n(galibier.altitudeMax!)} m sul versante di Valmeinier. {e(galibier.day)} al giorno.
      </p>

      <h2>Orelle, la porta delle 3 Vallées</h2>
      <p>
        A Orelle, a circa {vto.minutes![0]} min, una cabinovia sale fino al comprensorio di Val
        Thorens e, da lì, alle 3 Vallées, {n(troisV.slopesKm!)} km di piste. In alta stagione,
        il giornaliero costa {e(vto.day)} su Val Thorens-Orelle e {e(troisV.day)} sulle 3
        Vallées.
      </p>

      <h2>Saint-François-Longchamp</h2>
      <p>
        A circa 1 h, Saint-François-Longchamp è collegato a Valmorel: Le Grand Domaine,{" "}
        {n(grand.slopesKm!)} km di piste, fino a {n(grand.altitudeMax!)} m. {e(grand.day)} al
        giorno.
      </p>

      <h2>Sulla strada</h2>
      <p>
        I tempi sono indicati senza neve; con la neve, calcolate di più. Dal 1° novembre al 31
        marzo, pneumatici invernali o catene sono obbligatori nei comuni di montagna della
        Savoia.
      </p>

      <h2>Il campo base</h2>
      <p>
        Il comprensorio di Albiez per la settimana, un giorno altrove per cambiare:{" "}
        <Link href="/it/sci#reserver">l&apos;appartamento</Link> è a 250 m dal fronte neve del
        Mollard.
      </p>
    </>
  );
}
