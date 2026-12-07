import Link from "next/link";
import SnowForecast from "@/lib/blog/SnowForecast";
import WebcamEmbed from "@/lib/blog/WebcamEmbed";
import { LOCALE_META } from "@/lib/i18n/locales";
import { PROPERTY } from "@/lib/property";
import { formatPeriode, WINTER_OPENING } from "@/lib/seasons";

/*
 * Fonti: vedi la versione francese di questo articolo. Il bollettino Lumiplan non esiste in
 * italiano (pagina vuota con `lang=it`): il link punta alla versione inglese.
 */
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
        della seggiovia delle Échaux, che parte dal fronte neve di Le Mollard, la più vicina
        all&apos;appartamento. Quello che vedete qui è la neve su cui sciate appena usciti di
        casa.
      </p>
      <WebcamEmbed
        src={PROPERTY.links.webcam}
        locale="it"
        title="Webcam in diretta dalla cima delle Échaux, Albiez-Montrond"
        caption="Cima delle Échaux, 1790 m, arrivo della seggiovia più vicina all'appartamento."
        openLabel="Apri la webcam a schermo intero"
      />
      <p>
        La seconda riprende l&apos;altro fronte neve di Albiez, in paese (Chef-Lieu), da dove
        parte la seggiovia del Grand Loup.
      </p>
      <WebcamEmbed
        src={PROPERTY.links.webcamFrontDeNeige}
        locale="it"
        title="Webcam in diretta dal fronte neve del Chef-Lieu, seggiovia del Grand Loup, Albiez-Montrond"
        caption="Fronte neve del Chef-Lieu, partenza della seggiovia del Grand Loup."
        openLabel="Apri la webcam a schermo intero"
      />
      <p>
        Le immagini si aggiornano da sole. Il lettore conserva anche uno{" "}
        <strong>storico</strong> e permette di <strong>confrontare due date</strong>: utile
        per vedere cosa ha lasciato la nevicata della notte, o com&apos;era la stessa
        settimana l&apos;anno scorso.
      </p>

      <h2>Altezza della neve e piste aperte: il bollettino della stazione</h2>
      <p>
        Per i numeri, il riferimento è il{" "}
        <a href={`${PROPERTY.links.snowBulletin}&lang=en`} target="_blank" rel="noopener noreferrer">
          bollettino neve della stazione
        </a>{" "}
        (in inglese), aggiornato ogni giorno durante la stagione. Riporta:
      </p>
      <ul>
        <li>
          l&apos;<strong>altezza della neve</strong> in due punti, in paese (Chef-Lieu) e in
          cima al comprensorio alle Aplanes, con la data dell&apos;ultima nevicata;
        </li>
        <li>
          le <strong>piste e gli impianti aperti</strong>, uno per uno, e la loro battitura;
        </li>
        <li>
          il <strong>rischio valanghe</strong> del giorno, sulla scala da 1 a 5;
        </li>
        <li>lo stato della strada per Albiez.</li>
      </ul>
      <p>
        Il comprensorio è aperto <strong>dal {du} al {au}</strong>. Fuori stagione, il
        bollettino mantiene gli ultimi dati dell&apos;inverno precedente: guardate sempre la
        data di aggiornamento prima di trarre conclusioni. Sul comprensorio, vedi{" "}
        <Link href="/it/guide/domaine-skiable-albiez-secteur-mollard">
          il comprensorio sciistico di Albiez
        </Link>
        .
      </p>

      <h2>Previsioni di neve a 6 giorni</h2>
      <p>
        È lo strumento che usiamo per sapere se nevicherà: snow-forecast.com indica neve e
        pioggia previste su sei giorni a tre quote del comprensorio (in basso, a metà e in
        cima alle piste). Utile per scegliere il giorno migliore per sciare, o per sapere se
        serviranno le catene.
      </p>
      <SnowForecast
        locale="it"
        moreUrl={PROPERTY.links.snowForecast}
        labels={{
          altitude: "Quota",
          legend: "❄ neve prevista in cm · ☂ pioggia in mm",
          snow: "neve",
          rain: "pioggia",
          loading: "Caricamento delle previsioni…",
          error: "Le previsioni non si sono potute caricare ora: restano consultabili su snow-forecast.com, dal link qui sotto.",
          credit: "Previsioni Open-Meteo",
          more: "Previsioni dettagliate su snow-forecast.com",
        }}
      />

      <h2>Prima di mettersi in viaggio</h2>
      <p>
        Dopo una nevicata, lo stato delle strade della Savoia è pubblicato su{" "}
        <a href="https://www.savoie-route.fr" target="_blank" rel="noopener noreferrer">
          savoie-route.fr
        </a>
        . Dal 1° novembre al 31 marzo, pneumatici invernali o catene sono obbligatori: tutto
        è spiegato in{" "}
        <Link href="/it/guide/pneus-neige-chaines-albiez">
          salire ad Albiez d&apos;inverno: pneumatici, catene e strada
        </Link>
        .
      </p>
      <p>
        Fuori pista, con le ciaspole o con gli sci d&apos;alpinismo, leggete il bollettino
        valanghe di Météo-France prima di partire (vedi{" "}
        <Link href="/it/guide/raquettes-albiez">le ciaspole ad Albiez</Link>).
      </p>

      <h2>Notizie sulla neve, giorno per giorno</h2>
      <p>
        Il gruppo Facebook{" "}
        <a href={PROPERTY.links.facebookGroup} target="_blank" rel="noopener noreferrer">
          «Albiez ... vos plus beaux clichés !»
        </a>{" "}
        completa bene le webcam: abitanti e habitué vi pubblicano foto e lo stato della neve
        e dei sentieri, spesso prima dell&apos;apertura delle piste. I post sono in francese,
        le foto parlano da sole.
      </p>

      <h2>La neve c&apos;è? Resta da scegliere la settimana</h2>
      <p>
        Per confrontare le settimane dell&apos;inverno, vedi{" "}
        <Link href="/it/guide/quelle-semaine-skier-albiez">
          quale settimana scegliere per sciare ad Albiez
        </Link>
        . Le date ancora libere sono nel{" "}
        <Link href="/it/sci#reserver">calendario dell&apos;appartamento</Link>, a 250 m dalle
        piste.
      </p>
    </>
  );
}
