import Link from "next/link";
import { PROPERTY } from "@/lib/property";

export default function Article() {
  return (
    <>
      <p className="lead">
        Nell&apos;<Link href="/it">appartamento</Link> non c&apos;è la lavatrice. Per un
        fine settimana non conta; d&apos;estate, quando restate due settimane, viene voglia
        di fare un bucato a metà soggiorno. Tre lavanderie self-service sono a portata di
        mano, e ognuna si abbina a un&apos;uscita che farete comunque.
      </p>

      <h2>Le tre lavanderie più vicine</h2>
      <h3>Saint-Jean-de-Maurienne, al Carrefour Market</h3>
      <p>
        La più pratica: è <strong>aperta 24 ore su 24, 7 giorni su 7</strong>, nel
        parcheggio del supermercato dove si fa la spesa grande. Le macchine vanno da 6 a
        30 kg, il detersivo è incluso e si paga in contanti o con carta.
      </p>
      <div className="facts">
        <p>
          <strong>Dove</strong>: parcheggio del Carrefour Market, chemin de Combe Paillarde,
          73300 Saint-Jean-de-Maurienne, a 18 km da Albiez (da 20 a 25 min).
        </p>
      </div>

      <h3>Saint-Jean-de-Maurienne, in centro</h3>
      <p>
        Place du Marché, <strong>dalle 7 alle 21:30, tutti i giorni</strong>. Stesso
        gestore di quella del Carrefour, con un vantaggio: la disponibilità delle macchine
        si controlla online prima di scendere.
      </p>
      <div className="facts">
        <p>
          <strong>Orari e macchine libere</strong>:{" "}
          <a href={PROPERTY.links.laundry} target="_blank" rel="noopener noreferrer">
            maurienne-laveries.com
          </a>
        </p>
      </div>

      <h3>Saint-Sorlin-d&apos;Arves, dall&apos;altra parte del col du Mollard</h3>
      <p>
        Ai piedi della residenza L&apos;Orée des Pistes,{" "}
        <strong>tutto l&apos;anno dalle 7 alle 22</strong>, con 4 lavatrici e 2
        asciugatrici. Attenzione: <strong>solo contanti</strong>.
      </p>
      <div className="facts">
        <p>
          <strong>Dove</strong>: Saint-Sorlin-d&apos;Arves, a 12 km passando dal col du Mollard (da
          15 a 20 min), senza scendere a valle.{" "}
          <a
            href={PROPERTY.links.laundrySaintSorlin}
            target="_blank"
            rel="noopener noreferrer"
          >
            Pagina della stazione
          </a>
        </p>
      </div>

      <h2>Estate e bassa stagione: il bucato di metà soggiorno</h2>
      <p>
        È il caso più frequente: due settimane di vacanze estive, abbigliamento da
        escursione o da bici che gira, e un bucato da fare verso metà soggiorno.
      </p>
      <p>
        <strong>Il giorno della spesa, a Saint-Jean.</strong> Avviate la lavatrice al
        Carrefour Market, fate{" "}
        <Link href="/it/guide/faire-ses-courses-a-albiez">la spesa</Link> durante il
        lavaggio e risalite con il bucato pulito. In bassa stagione il negozio Sherpa di Le
        Mollard è chiuso e si scende comunque a Saint-Jean: il nostro articolo{" "}
        <Link href="/it/guide/albiez-hors-saison">Albiez fuori stagione</Link> indica cosa
        resta aperto.
      </p>
      <p>
        <strong>Mezza giornata a Saint-Sorlin-d&apos;Arves.</strong> Avviate la lavatrice e
        passate il tempo del lavaggio in paese:
      </p>
      <ul>
        <li>
          il negozio del{" "}
          <Link href="/it/guide/fromagerie-cooperative-beaufort-des-arves">
            caseificio cooperativo del Beaufort des Arves
          </Link>
          , proprio a Saint-Sorlin;
        </li>
        <li>
          in stagione, la festa del paese (produzione tradizionale del Beaufort, corni
          delle Alpi) e, il 15 agosto, la festa delle associazioni con i fuochi
          d&apos;artificio: vedete{" "}
          <Link href="/it/guide/fetes-vallee-des-arves">le feste della valle delle Arves</Link>
          ;
        </li>
        <li>
          la strada del col de la Croix de Fer, che parte dal paese: gli escursionisti
          trovano i laghi vicino al passo, i ciclisti una delle grandi salite del{" "}
          <Link href="/it/guide/col-du-mollard-velo">giro del Mollard</Link>.
        </li>
      </ul>

      <h2>In inverno</h2>
      <p>
        In una settimana di sci il bucato si fa di rado, ma valgono le stesse due opzioni:
      </p>
      <ul>
        <li>
          <strong>A Saint-Jean</strong>, insieme alla spesa o alla{" "}
          <Link href="/it/guide/recharger-voiture-electrique-albiez">
            ricarica dell&apos;auto elettrica
          </Link>
          .
        </li>
        <li>
          <strong>A Saint-Sorlin</strong>, il giorno in cui andate a sciare a Les Sybelles:
          Saint-Sorlin ne è la porta d&apos;ingresso più vicina (vedete{" "}
          <Link href="/it/guide/stations-voisines-albiez">le stazioni vicine</Link>). La
          lavanderia è sulla strada, all&apos;andata o al ritorno.
        </li>
      </ul>

      <h2>Buono a sapersi</h2>
      <ul>
        <li>
          <strong>Portate contanti</strong> per Saint-Sorlin; a Saint-Jean si paga con
          carta.
        </li>
        <li>
          <strong>Leggete l&apos;etichetta</strong> dei capi tecnici (sci, bici,
          escursionismo): alcuni sopportano male l&apos;asciugatrice.
        </li>
        <li>
          <strong>A Saint-Jean il detersivo lo mettono le macchine</strong>; portate il
          vostro se preferite.
        </li>
      </ul>
    </>
  );
}
