import Link from "next/link";
import ArticleImage from "@/lib/blog/ArticleImage";
import { PROPERTY } from "@/lib/property";

/* Traduzione dell'articolo francese — fonti e avvertenze sono documentate lì. */
export default function Article() {
  return (
    <>
      <p className="lead">
        Il 29 novembre, a tre settimane dall'apertura delle piste, un habitué di Albiez ha
        calzato le ciaspole per un primo giro fino alla cima degli Aplanes, a 2 100 m. Il
        tempo esitava tra sole e nuvole, e ha misurato circa{" "}
        <strong>60 cm di neve in cima alle piste</strong>.
      </p>

      <h2>Il giro degli Aplanes, sulle prime tracce</h2>
      <p>
        Salita lungo lo skilift degli Aplanes dal Mollard, arrivo in cima a 2 100 m, poi
        ritorno dalla pista che costeggia la vecchia seggiovia delle Teppes. Dall'accesso
        alle piste (1 619 m), sono <strong>quasi 500 m di dislivello</strong>: un bel
        pomeriggio di fatica, in uno scenario grandioso come sempre.
      </p>
      <p>
        È molto più lungo dell'itinerario segnalato di scialpinismo, che si ferma ben più in
        basso (vedi{" "}
        <Link href="/it/guide/ski-de-randonnee-albiez-debutant">
          lo scialpinismo ad Albiez
        </Link>
        ).
      </p>

      <ArticleImage
        src="blog/lac-du-mollard-neige-novembre-2026-alain-bonnet.jpg"
        alt="Sentiero innevato lungo il lago del Mollard, con le Aiguilles d'Arves sullo sfondo"
        caption="Il lago del Mollard e le Aiguilles d'Arves, fine novembre 2026. Foto Alain Bonnet."
      />

      <h2>Cosa dice questo inizio di stagione</h2>
      <p>
        60 cm in quota a fine novembre sono una buona base, ma non ancora un manto per tutto
        l'inverno. Il seguito dipende dalle prossime tre settimane: che il freddo tenga e che
        nuove nevicate completino lo strato attuale. Le piste apriranno dal{" "}
        <strong>19 dicembre 2026 al 21 marzo 2027</strong>.
      </p>
      <p>
        Per vedere la neve di oggi invece di un dato della settimana scorsa, la{" "}
        <a href={PROPERTY.links.webcam} target="_blank" rel="noopener noreferrer">
          webcam in cima agli Échaux
        </a>{" "}
        mostra il comprensorio in diretta.
      </p>

      <ArticleImage
        src="blog/lac-du-mollard-reflets-novembre-2026-alain-bonnet.jpg"
        alt="Montagne innevate riflesse nel lago del Mollard"
        caption="Riflessi sul lago del Mollard, fine novembre 2026. Foto Alain Bonnet."
      />

      <h2>Prima dell'apertura, qualche precauzione</h2>
      <ul>
        <li>
          <strong>Il comprensorio è chiuso</strong>: le piste non sono battute, né
          segnalate, né sorvegliate, e non viene effettuato alcun distacco preventivo di
          valanghe.
        </li>
        <li>
          <strong>I gatti delle nevi iniziano a preparare le piste</strong>, a volte
          trattenuti da un cavo di verricello. Si sale di giorno e ci si tiene lontani dai
          mezzi.
        </li>
        <li>
          Prima di partire, leggere il <strong>bollettino del rischio valanghe</strong> (BRA)
          di Météo-France.
        </li>
        <li>
          Per itinerari segnalati e noleggio di ciaspole, vedi{" "}
          <Link href="/it/guide/raquettes-albiez">le ciaspole ad Albiez-Montrond</Link>.
        </li>
      </ul>

      <h2>Seguire la neve di Albiez giorno per giorno</h2>
      <p>
        Questo articolo è nato da un post del gruppo Facebook{" "}
        <a href={PROPERTY.links.facebookGroup} target="_blank" rel="noopener noreferrer">
          « Albiez ... vos plus beaux clichés ! »
        </a>{" "}
        (Albiez, le vostre foto più belle). Abitanti e habitué vi condividono foto e notizie
        sulla neve e sui sentieri, spesso molto prima dei bollettini ufficiali. Unitevi per
        preparare il vostro soggiorno con notizie fresche dalla montagna.
      </p>

      <h2>Venire a sciare fin dall'apertura</h2>
      <p>
        Per scegliere la vostra settimana, vedi{" "}
        <Link href="/it/guide/quelle-semaine-skier-albiez">
          quale settimana scegliere per sciare ad Albiez
        </Link>
        .
      </p>
      <p>
        Le date ancora libere quest'inverno sono nel <Link href="/it/sci#reserver">calendario dell'appartamento</Link>.
      </p>
    </>
  );
}
