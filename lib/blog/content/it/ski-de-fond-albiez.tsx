import Link from "next/link";
import { SEASON_LABEL, euro, longDate, num } from "@/lib/neighbour-resorts";
import { MONTROND_SNOWSHOE, NORDIC, NORDIC_CHECKED_ON, NORDIC_RENTAL } from "@/lib/nordic-areas";

/* Tradotto dalla versione francese validata (fonti: lib/nordic-areas.ts). */

const L = "it";
const n = (v: number) => num(L, v);
const d = (iso: string, year = true) => longDate(L, iso, year);
const { saintSorlin: ss, karellis: ka, grandCoin: gc, bessans: be } = NORDIC;

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function Article() {
  return (
    <>
      <p className="lead">
        Albiez non ha piste di sci di fondo battute. È lo stesso ufficio del turismo a
        consigliare Le Grand Coin. Ma a un&apos;ora d&apos;auto o meno c&apos;è parecchio da
        fare, dal breve giro in skating ai grandi anelli di Les Karellis. Dove andare, dove
        noleggiare l&apos;attrezzatura e cosa si può fare sul posto.
      </p>

      <h2>Ad Albiez: meglio le ciaspole che il fondo</h2>
      <p>
        I sentieri invernali di Albiez si percorrono con le ciaspole, in particolare la grande
        uscita verso l&apos;altopiano di Montrond da Le Chalmieu ({n(MONTROND_SNOWSHOE.km)} km,{" "}
        {n(MONTROND_SNOWSHOE.climbM)} m di dislivello, vedi{" "}
        <Link href="/it/guide/raquettes-albiez">le ciaspole ad Albiez</Link>). Non sono
        tracciati per lo sci di fondo. Dall&apos;altopiano tornate per la stessa strada: il
        rientro diretto verso la stazione è fortemente sconsigliato, perché la zona può essere
        esposta alle valanghe.
      </p>
      <p>
        Per noleggiare sci da fondo senza scendere a valle, {NORDIC_RENTAL.name},{" "}
        {NORDIC_RENTAL.street} a Le Mollard, li propone. Chiamate per verificare la
        disponibilità: <a href={NORDIC_RENTAL.phoneHref}>{NORDIC_RENTAL.phoneIntl}</a>.
      </p>

      <h2>Saint-Sorlin-d&apos;Arves, il più vicino</h2>
      <p>
        A {n(ss.roadKm)} km di strada, circa {ss.minutes} min.{" "}
        <a href={ss.url} {...ext}>
          L&apos;area nordica Les Îles
        </a>{" "}
        offre circa {n(ss.villageKm)} km di pista da skating vicino al paese. Più in alto, a{" "}
        {n(ss.highAltitude)} m, {ss.highLoops} anelli da skating partono dall&apos;arrivo della
        seggiovia Les Choseaux (condizioni di accesso da verificare). Quanto basta per
        un&apos;uscita breve, solo in skating.
      </p>

      <h2>Les Karellis, gratis</h2>
      <p>
        A {n(ka.roadKm)} km di strada, {ka.minutes[0]}-{ka.minutes[1]} min, dall&apos;altra parte
        della valle della Maurienne.{" "}
        <a href={ka.url} {...ext}>
          {n(ka.slopesKm)} km di piste
        </a>
        , in classico e in skating, e l&apos;accesso è gratuito. Quattro anelli, dal blu di
        Belle Combe al nero di Le Suiffet. È il sito più vicino per il classico.
      </p>

      <h2>Le Grand Coin, il consiglio dell&apos;ufficio del turismo</h2>
      <p>
        A {n(gc.roadKm)} km di strada, circa 1 h, partendo dal col du Chaussy (passando per
        Saint-Jean-de-Maurienne e Montpascal).{" "}
        <a href={gc.url} {...ext}>
          {n(gc.slopesKm)} km di piste da fondo secondo l&apos;ufficio del turismo
        </a>{" "}
        e {n(gc.snowshoeKm)} km di itinerari per ciaspole, tra {n(gc.altitudeMin)} e{" "}
        {n(gc.altitudeMax)} m. Il sito ha il marchio Nordic France. Apertura prevista il{" "}
        {d(gc.opens)}. La strada tra il col du Chaussy e l&apos;altro ingresso del sito, a
        Bonvillard, è chiusa d&apos;inverno: scegliete l&apos;ingresso prima di partire.
      </p>
      <p>
        Qualche appuntamento: il Natale lappone (Noël lapon) il {d(gc.events.laponie)}, Les
        Hivernales il {d(gc.events.hivernales)}.
      </p>

      <h2>Bessans, per una giornata intera</h2>
      <p>
        A {n(be.roadKm)} km di strada, circa 1 h 30, quindi 3 h di guida andata e ritorno, in
        Alta Moriana.{" "}
        <a href={be.url} {...ext}>
          Circa {n(be.slopesKm)} km di piste battute
        </a>
        , in skating e in classico, tra {n(be.altitudeMin)} e {n(be.altitudeMax)} m, e uno
        stadio del biathlon; il tiro al laser è aperto a tutti, su prenotazione. Una pista di
        neve conservata da un inverno all&apos;altro apre già il {d(be.snowfarmingOpens)}; il
        resto del comprensorio dipende dall&apos;innevamento. Stagione fino al {d(be.closes)}.
      </p>

      <h2>Il prezzo</h2>
      <p>
        Les Karellis sono gratuite. Per Le Grand Coin e Bessans non abbiamo trovato le tariffe
        della stagione {SEASON_LABEL} al {d(NORDIC_CHECKED_ON)}; a titolo indicativo, la
        giornata costava {euro(L, gc.lastSeasonDay)} e {euro(L, be.lastSeasonDay)} nel
        2025-2026. Per Saint-Sorlin, informatevi sul posto. In ogni caso, verificate apertura e
        battitura il giorno stesso, soprattutto a Le Grand Coin, che è più in basso.
      </p>

      <h2>Sulla strada</h2>
      <p>
        I tempi sono indicati con strada sgombra; con la neve, calcolate di più. Dal 1° novembre
        al 31 marzo, pneumatici invernali o catene sono obbligatori nei comuni di montagna della
        Savoia.
      </p>

      <h2>Il campo base</h2>
      <p>
        Lo sci alpino per la settimana, il fondo per un giorno:{" "}
        <Link href="/it/sci#reserver">l&apos;appartamento</Link> è a 250 m dal fronte neve del
        Mollard. Per confrontare i comprensori alpini, vedi{" "}
        <Link href="/it/guide/stations-voisines-albiez">il nostro articolo sulle stazioni vicine</Link>.
      </p>
    </>
  );
}
