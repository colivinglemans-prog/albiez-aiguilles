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

/* Tradotto dalla versione francese validata. Fonti: vedi lib/new-year.ts. */

const L = "it";
const n = (v: number) => num(L, v);
const d = (iso: string, year = false) => longDate(L, iso, year);
const t = ([h, m]: readonly [number, number]) =>
  h === 0 && m === 0 ? "mezzanotte" : `${h}${m ? `.${String(m).padStart(2, "0")}` : ""}`;

export default function Article() {
  return (
    <>
      <p className="lead">
        Il 31 dicembre 2026 cade di giovedì. Ad Albiez la serata si svolge al Chef-Lieu: uno
        spettacolo di fuoco, i fuochi d&apos;artificio, poi un ballo da mezzanotte, tutto
        gratuito. Ecco il programma (rilevato il {d(NEW_YEAR_CHECKED_ON, true)}) e come
        organizzarsi dal Mollard.
      </p>

      <h2>Il 31 dicembre ad Albiez</h2>
      <p>
        <strong>Le Before du Réveillon</strong>, in place Opinel, al Chef-Lieu: spettacolo di
        fuoco con musica alle {t(A.fireShow)}, poi fuochi d&apos;artificio alle{" "}
        {t(A.fireworks)}. È gratuito.
      </p>
      <p>
        <strong>Il ballo di Capodanno</strong> inizia a {t(A.ball)}, al Chef-Lieu, route du
        Mollard: ingresso libero, bar sul posto (bicchieri con cauzione). La sala e l&apos;ora
        di chiusura non sono indicate.
      </p>
      <p>
        Tra i fuochi d&apos;artificio e il ballo resta la serata per il cenone (vedi più sotto).
        Il Chef-Lieu è a {n(A.chefLieuKm)} km dall&apos;appartamento su strada. Non è
        annunciata nessuna navetta per il 31 (quella del martedì sera serve solo il C&apos;Show):
        prevedete l&apos;auto, attrezzata per la neve, e un guidatore che non beve.
      </p>

      <h2>Il cenone in appartamento</h2>
      <p>
        A inizio dicembre nessun ristorante di Albiez aveva pubblicato un menù di Capodanno.
        L&apos;appartamento è attrezzato per raclette e fonduta:
      </p>
      <ul>
        <li>
          lo Sherpa, al fronte neve del Mollard, prepara raclette e fonduta su ordinazione
          (vedi{" "}
          <Link href="/it/guide/faire-ses-courses-a-albiez">fare la spesa ad Albiez</Link>);
        </li>
        <li>
          per il pane e i dolci, il{" "}
          <Link href="/it/guide/boulangerie-moulin-valentin-albiez">
            panificio Moulin Valentin
          </Link>{" "}
          è al Chef-Lieu: chiedete se accetta ordinazioni per il 31;
        </li>
        <li>
          L&apos;Amuse Gueule, gastronomia in place Opinel, vende da asporto, su prenotazione:
          chiedete se prepara un menù delle feste.
        </li>
      </ul>
      <p>
        Per un ristorante, chiamate direttamente. Le Thé Lait Ski, al fronte neve, apre la sera
        dal martedì al venerdì su prenotazione, ma non ha annunciato nulla per il 31.
      </p>

      <h2>La settimana di Capodanno</h2>
      <p>
        Martedì {d(C_SHOW_DATE)}, dalle {t(C_SHOW_START)}, l&apos;
        <Link href="/it/guide/albiez-c-show">Albiez C&apos;Show</Link> si tiene al fronte neve
        del Mollard, a 250 m dall&apos;appartamento: discesa con le fiaccole, show dei gatti
        delle nevi, fuochi d&apos;artificio e vin brulé offerto dall&apos;ESF. Gli altri
        appuntamenti gratuiti della settimana sono in{" "}
        <Link href="/it/guide/animations-gratuites-albiez-semaine">
          le animazioni gratuite di Albiez
        </Link>
        . Per il 1° gennaio non è annunciato nulla, e non abbiamo trovato gli orari degli
        impianti: verificateli il giorno prima.
      </p>

      <h2>Informazioni pratiche</h2>
      <ul>
        <li>
          Le vacanze scolastiche di Natale in Francia vanno dal {d(HOL.from, true)} al{" "}
          {d(HOL.to, true)}, in tutte le zone: prenotate lezioni di sci e attrezzatura in
          anticipo (vedi{" "}
          <Link href="/it/guide/reserver-ski-esf-en-avance">prenotare l&apos;ESF in anticipo</Link>
          ).
        </li>
        <li>
          Nei giorni dei grandi esodi, le strade verso le stazioni sono trafficate; pneumatici
          invernali o catene sono obbligatori (vedi{" "}
          <Link href="/it/guide/pneus-neige-chaines-albiez">pneumatici e catene</Link>).
        </li>
        <li>
          Lasciate i fuochi d&apos;artificio ai professionisti: la prefettura della Savoia ha
          regolato con un decreto la vendita e l&apos;uso di petardi e fuochi durante le feste
          nel dicembre 2020 e 2024; quello del 2026 non era ancora pubblicato a inizio dicembre.
        </li>
        <li>
          I programmi possono cambiare: l&apos;ufficio del turismo risponde al{" "}
          <a href={TOURIST_OFFICE.phoneHref}>{TOURIST_OFFICE.phoneIntl}</a>.
        </li>
      </ul>

      <h2>Capodanno al Mollard</h2>
      <p>
        Dall&apos;appartamento, il C&apos;Show è a 250 m e i fuochi del 31 a{" "}
        {n(A.chefLieuKm)} km. Per un soggiorno quest&apos;inverno, o per le feste del prossimo
        anno, consultate <Link href="/it/sci#reserver">il calendario dell&apos;appartamento</Link>.
      </p>
    </>
  );
}
