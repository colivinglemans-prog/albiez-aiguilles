import Link from "next/link";
import { PROPERTY } from "@/lib/property";

/* Fonti: vedi la versione francese di questo articolo. */
export default function Article() {
  return (
    <>
      <p className="lead">
        Un inverno può cominciare asciutto. Ad Albiez un terzo delle piste è attrezzato con
        neve programmata: è ciò che permette di aprire quando il cielo non ha collaborato. Dove
        viene prodotta, da dove arriva l&apos;acqua, cosa garantisce davvero e come visitare la
        fabbrica della neve.
      </p>

      <h2>Un terzo delle piste, quelle in basso</h2>
      <p>
        Secondo{" "}
        <a href={PROPERTY.links.climSnowStudy} target="_blank" rel="noopener noreferrer">
          lo studio ClimSnow commissionato dal comune
        </a>{" "}
        nel 2024, la neve programmata copre un terzo della superficie delle piste. Attrezza la
        parte bassa del comprensorio: il fronte neve del Mollard, le piste che scendono dal
        Mollard verso il Chef-Lieu e la parte bassa del settore del Grand Loup, attorno al
        Chef-Lieu. Sono le zone più esposte al rialzo delle temperature. La parte alta del
        comprensorio, verso Les Aplanes, conta sulla neve naturale.
      </p>

      <h2>L&apos;acqua arriva dal lago del Mollard</h2>
      <p>
        Il lago del Mollard è artificiale: è il bacino che alimenta i cannoni da neve.
        D&apos;estate ci si fa il bagno (vedi{" "}
        <Link href="/it/guide/lac-du-mollard-baignade">il lago del Mollard</Link>). La
        produzione consuma in media circa 46 000 m³ d&apos;acqua a stagione.
      </p>

      <h2>Come si fabbrica la neve</h2>
      <p>
        La neve programmata è acqua nebulizzata in goccioline in un&apos;aria abbastanza fredda,
        che gelano prima di toccare il suolo. Servono freddo e poco vento. I tecnici
        dell&apos;innevamento sfruttano le notti fredde da novembre per stendere uno strato di
        base prima dell&apos;apertura.
      </p>

      <h2>Visitare la fabbrica della neve</h2>
      <p>
        Ogni giovedì d&apos;inverno alle 14, il comprensorio fa scoprire il mestiere del
        tecnico dell&apos;innevamento alla fabbrica della neve del Plan d&apos;eau, 51 chemin
        du Loup, a pochi minuti a piedi dall&apos;appartamento. È gratuita, per gruppi da 4 a
        15 persone. La prenotazione è obbligatoria alle casse degli impianti, entro il
        mercoledì a mezzogiorno (vedi{" "}
        <a href={PROPERTY.links.snowFactoryVisit} target="_blank" rel="noopener noreferrer">
          la scheda della visita
        </a>
        , in francese).
      </p>

      <h2>Cosa garantisce, e cosa no</h2>
      <p>
        Negli inverni poco nevosi dal 1986 al 2015 si poteva aprire l&apos;83 % del
        comprensorio con la sola neve naturale battuta, e l&apos;89 % con la neve programmata.
        Verso il 2050, nello scenario più pessimista, sarebbe ancora l&apos;84 % con la neve
        programmata, ma le stagioni cattive diventerebbero più frequenti: 5 su 10 invece di 2
        su 10. Le zone più fragili sono quelle sotto i 1650-1700 m. Quando in basso manca la
        neve, i corsi delle due scuole ESF, quella del Mollard e quella del Chef-Lieu, possono
        partire dal Mollard, più in alto.
      </p>

      <h2>Seguire la neve prima di arrivare</h2>
      <p>
        Webcam, altezza della neve e previsioni sono in{" "}
        <Link href="/it/guide/webcam-enneigement-albiez">webcam e neve</Link>.
      </p>

      <h2>Alloggiare ai piedi delle piste</h2>
      <p>
        <Link href="/it/sci#reserver">L&apos;appartamento</Link> è a 250 m dal fronte neve del
        Mollard.
      </p>
    </>
  );
}
