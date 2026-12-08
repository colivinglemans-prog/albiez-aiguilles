import Link from "next/link";
import SnowForecast, { type SnowForecastLabels } from "@/lib/blog/SnowForecast";
import StationBulletin, { type StationBulletinLabels } from "@/lib/blog/StationBulletin";
import WebcamEmbed from "@/lib/blog/WebcamEmbed";
import { LOCALE_META } from "@/lib/i18n/locales";
import { PROPERTY } from "@/lib/property";
import { formatPeriode, WINTER_OPENING } from "@/lib/seasons";

/*
 * Fonti: vedi la versione francese di questo articolo. Il bollettino Lumiplan non esiste in
 * italiano (pagina vuota con `lang=it`): il link punta alla versione inglese.
 */
const MEZZOGIORNO = {
  today: "Ad Albiez è notte: ecco la vista di oggi a mezzogiorno.",
  yesterday: "Ad Albiez è ancora notte: ecco la vista di ieri a mezzogiorno.",
};

const BULLETIN: StationBulletinLabels = {
  updated: "Bollettino neve della stazione aggiornato il",
  depth: "Neve al suolo",
  lastSnowfall: "Ultima nevicata",
  avalanche: "Rischio valanghe",
  lifts: "Impianti aperti",
  slopes: "Piste aperte",
  colors: { green: "verdi", blue: "blu", red: "rosse", black: "nere" },
  closed: "Il comprensorio è chiuso: piste e impianti aperti compariranno qui non appena apre.",
  stale: "Il bollettino neve della stazione non è ancora aggiornato per questo inverno: l'altezza della neve e le piste aperte compariranno qui appena lo sarà. Nel frattempo, le webcam qui sopra mostrano la neve com'è davvero.",
  loading: "Lettura del bollettino neve della stazione…",
  error: "Il bollettino neve della stazione non è leggibile al momento: resta consultabile sul suo sito, tramite il link qui sotto.",
  source: "Vedi il bollettino neve completo della stazione (in inglese)",
};

const PREVISIONI: SnowForecastLabels = {
  altitude: "Quota",
  legend: "❄ neve prevista in cm · ☂ pioggia in mm",
  snow: "neve",
  rain: "pioggia",
  loading: "Caricamento delle previsioni…",
  error: "Le previsioni non si possono caricare al momento: restano consultabili su snow-forecast.com, tramite il link qui sotto.",
  credit: "Previsioni Open-Meteo",
  more: "Previsioni dettagliate su snow-forecast.com",
};

export default function Article() {
  const { du, au } = formatPeriode(LOCALE_META.it.bcp47, WINTER_OPENING.from, WINTER_OPENING.to);
  return (
    <>
      <p className="lead">
        C&apos;è neve ad Albiez? Quali piste sono aperte? Nevicherà la settimana prossima? Le
        risposte sono qui, in diretta: le due webcam della stazione, il suo bollettino neve e
        le previsioni di neve che consultiamo noi stessi prima di salire.
      </p>

      <h2>Le webcam di Albiez in diretta</h2>
      <p>
        La prima riprende dalla <strong>cima delle Échaux</strong>, a 1790 m: è l&apos;arrivo
        della seggiovia delle Échaux, che parte dal fronte neve del Mollard, il più vicino
        all&apos;appartamento. Quello che vedete è la neve su cui sciereste appena usciti di
        casa. Si scorgono persino la residenza Hameau des Aiguilles e lo chalet
        dell&apos;appartamento.
      </p>
      <WebcamEmbed
        src={PROPERTY.links.webcam}
        locale="it"
        title="Webcam in diretta dalla cima delle Échaux, Albiez-Montrond"
        caption="Cima delle Échaux, 1790 m, all'arrivo della seggiovia più vicina all'appartamento."
        middayLabels={MEZZOGIORNO}
        liveLabel="Guarda in diretta"
      />
      <p>
        La seconda riprende l&apos;altro fronte neve di Albiez, al Chef-Lieu (il paese
        principale), da dove parte la seggiovia del Grand Loup.
      </p>
      <WebcamEmbed
        src={PROPERTY.links.webcamFrontDeNeige}
        locale="it"
        title="Webcam in diretta dal fronte neve del Chef-Lieu, seggiovia del Grand Loup, Albiez-Montrond"
        caption="Fronte neve del Chef-Lieu, alla partenza della seggiovia del Grand Loup."
        middayLabels={MEZZOGIORNO}
        liveLabel="Guarda in diretta"
      />
      <p>
        Le immagini si aggiornano da sole. Il lettore conserva anche uno{" "}
        <strong>storico</strong> e permette di <strong>confrontare due date</strong>: comodo
        per vedere cosa ha lasciato la nevicata della notte, o com&apos;era la stessa settimana
        l&apos;anno scorso.
      </p>

      <h2>Altezza della neve e piste aperte</h2>
      <p>
        I dati del bollettino neve della stazione, aggiornato ogni giorno durante la stagione:
        la neve al Chef-Lieu e in cima al comprensorio, alle Aplanes, l&apos;ultima nevicata,
        il rischio valanghe e le piste e gli impianti aperti.
      </p>
      <StationBulletin
        locale="it"
        sourceUrl={`${PROPERTY.links.snowBulletin}&lang=en`}
        labels={BULLETIN}
      />
      <p>
        Il comprensorio è aperto <strong>dal {du} al {au}</strong>. Finché la stazione non avrà
        aggiornato il bollettino per l&apos;inverno, non mostriamo i suoi dati: sarebbero
        ancora quelli dell&apos;inverno passato. Sul comprensorio, vedi{" "}
        <Link href="/it/guide/domaine-skiable-albiez-secteur-mollard">
          il comprensorio sciistico di Albiez
        </Link>
        .
      </p>

      <h2>Previsioni di neve a 6 giorni</h2>
      <p>
        La neve prevista giorno per giorno in basso, a metà e in cima alle piste. Utile per
        scegliere il giorno giusto per sciare durante la settimana, o per sapere se servono le
        catene. Per il dettaglio ora per ora, consultiamo anche snow-forecast.com.
      </p>
      <SnowForecast locale="it" moreUrl={PROPERTY.links.snowForecast} labels={PREVISIONI} />

      <h2>Prima di mettersi in viaggio</h2>
      <p>
        Dopo una nevicata, lo stato delle strade della Savoia si segue su{" "}
        <a href="https://www.savoie-route.fr" target="_blank" rel="noopener noreferrer">
          savoie-route.fr
        </a>
        . Dal 1° novembre al 31 marzo sono obbligatori pneumatici invernali o catene: è tutto
        spiegato in{" "}
        <Link href="/it/guide/pneus-neige-chaines-albiez">
          salire ad Albiez in inverno: pneumatici, catene e strada
        </Link>
        .
      </p>
      <p>
        Fuori pista, con le ciaspole o gli sci da alpinismo, leggete il bollettino valanghe di
        Météo-France prima di partire (vedi{" "}
        <Link href="/it/guide/raquettes-albiez">le ciaspole ad Albiez</Link>).
      </p>

      <h2>Le notizie della neve, giorno per giorno</h2>
      <p>
        Il gruppo Facebook{" "}
        <a href={PROPERTY.links.facebookGroup} target="_blank" rel="noopener noreferrer">
          «Albiez ... vos plus beaux clichés !»
        </a>{" "}
        completa bene le webcam: abitanti e habitué vi pubblicano le loro foto e lo stato della
        neve e dei sentieri, spesso prima dell&apos;apertura delle piste. I post sono in
        francese, le foto parlano da sole.
      </p>

      <h2>La neve c&apos;è? Resta da scegliere la settimana</h2>
      <p>
        Per confrontare le settimane dell&apos;inverno, vedi{" "}
        <Link href="/it/guide/quelle-semaine-skier-albiez">
          quale settimana per sciare ad Albiez
        </Link>
        . Le date ancora libere sono nel{" "}
        <Link href="/it/sci#reserver">calendario dell&apos;appartamento</Link>, a 250 m dalle
        piste.
      </p>
    </>
  );
}
