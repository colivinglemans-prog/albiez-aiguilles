import Link from "next/link";
import { PROPERTY } from "@/lib/property";

/* Fonti: vedi la versione francese di questo articolo. */
export default function Article() {
  return (
    <>
      <p className="lead">
        Tre nomi per due comuni, e una sola stazione sciistica. Se avete dubbi tra
        Albiez-le-Vieux, Albiez-le-Jeune e Albiez-Montrond, ecco chi è chi, e dove sono le
        piste.
      </p>

      <h2>In breve</h2>
      <ul>
        <li>
          <strong>Albiez-Montrond</strong>: il comune e la stazione sciistica. È qui che si
          scia, ed è qui che si trova il nostro appartamento.
        </li>
        <li>
          <strong>Albiez-le-Vieux</strong>: il nome del comune fino al 1972. Si usa ancora per
          il Chef-Lieu, il cuore del paese, dove si trovano il municipio e la chiesa.
        </li>
        <li>
          <strong>Albiez-le-Jeune</strong>: il comune vicino, più in basso, sull&apos;altopiano
          che domina Saint-Jean-de-Maurienne. 139 abitanti nel 2023. Non è collegato al
          comprensorio sciistico.
        </li>
      </ul>

      <h2>Albiez-le-Vieux è diventato Albiez-Montrond nel 1972</h2>
      <p>
        Il 20 settembre 1972 Albiez-le-Vieux si è associato al vicino Montrond e ha preso il
        nome di Albiez-Montrond. Montrond è rimasto comune associato, con un sindaco delegato.
        «Albiez» deriverebbe da una tenuta gallo-romana, <em>Albiacum</em>, e «Montrond» dal
        latino <em>mons rotundus</em>, il monte arrotondato. Già nel 1040 i documenti
        distinguono due Albiez: <em>Albieys vetulum</em>, il vecchio, e{" "}
        <em>Albieys juvenculum</em>, il giovane.
      </p>
      <p>
        Oggi Albiez-Montrond riunisce una dozzina di villaggi e frazioni, da Gevoudaz, in
        fondo, fino a Le Mollard, in cima: il Chef-Lieu (chiamato anche le Plan), La Ville, i
        Collet, La Saussaz, la Villette, le Chalmieux, le Gouthier, les Rieux sur Montrond…
      </p>

      <h2>Albiez-le-Jeune, il comune vicino</h2>
      <p>
        È un comune a sé, a nord-est di Albiez-Montrond. I suoi due piccoli skilift si sono
        fermati negli anni Novanta, e nessuna navetta lo collega alle piste: per sciare si sale
        in auto ad Albiez-Montrond. I due paesi condividono feste come{" "}
        <Link href="/it/guide/celti-cimes-festival-albiez">Celti&apos;Cimes</Link>. Dal col du
        Mollard si vede Albiez-le-Jeune più in basso. In bici, la D80 da Albiez-le-Jeune è
        l&apos;altra salita verso il colle (vedi{" "}
        <Link href="/it/guide/col-du-mollard-velo">il col du Mollard in bici</Link>).
      </p>

      <h2>Dov&apos;è la stazione?</h2>
      <p>
        Le piste partono da due punti di Albiez-Montrond. Il primo è il Chef-Lieu, da dove
        parte la seggiovia del Grand Loup. Il secondo è Le Mollard, più in alto, vicino al
        colle, da dove parte quella delle Échaux. Montrond non è sul comprensorio (vedi{" "}
        <Link href="/it/guide/domaine-skiable-albiez-secteur-mollard">
          il comprensorio sciistico di Albiez
        </Link>
        ). I due comuni hanno lo stesso codice postale, 73300: nel navigatore scrivete
        «Albiez-Montrond». L&apos;accesso a Le Mollard è spiegato in{" "}
        <Link href="/it/guide/venir-a-albiez-montrond">come arrivare ad Albiez-Montrond</Link>.
      </p>
      <p>
        Durante la stagione, uno{" "}
        <a href={PROPERTY.links.skibus} target="_blank" rel="noopener noreferrer">
          skibus gratuito
        </a>{" "}
        collega ogni giorno la parte bassa del paese, il Chef-Lieu e Le Mollard. Dal nostro
        appartamento, a Le Mollard, non vi serve per sciare: le piste sono a 250 m. È invece
        molto comodo per raggiungere il cinema e la sala delle feste, e godersi le serate
        dell&apos;équipe di animazione di Albiez.
      </p>

      <h2>E il coltello Opinel?</h2>
      <p>
        Il coltello Opinel è nato ad Albiez-le-Vieux. Nel 1890 Joseph Opinel, a 18 anni, forgia
        il primo nella bottega del padre, nella frazione di Gevoudaz. La piazza del Chef-Lieu
        porta il suo nome, e la strada Opinel, di circa 16 km, la collega al museo Opinel di
        Saint-Jean-de-Maurienne.
      </p>

      <h2>Alloggiare ad Albiez</h2>
      <p>
        Per sciare senza prendere l&apos;auto, <Link href="/it">il nostro appartamento</Link>{" "}
        è a Le Mollard, a 250 m dalle piste.
      </p>
    </>
  );
}
