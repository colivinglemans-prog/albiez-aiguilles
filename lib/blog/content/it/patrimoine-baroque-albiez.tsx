import Link from "next/link";
import ArticleImage from "@/lib/blog/ArticleImage";
import { euro, num } from "@/lib/neighbour-resorts";
import { PROPERTY } from "@/lib/property";
import {
  BAROQUE_ROUTES_URL,
  ECOMUSEUM,
  HERITAGE_ROAD_KM as KM,
  MOLLARD_CHAPEL_WALK_M,
  SAINT_NICOLAS_KEYHOLDER,
  RIVAL_LOOP,
  TOURIST_OFFICE,
} from "@/lib/heritage";

/* Tradotto dalla versione francese validata. Fonti: vedi lib/heritage.ts. */

const L = "it";
const n = (v: number) => num(L, v);
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function Article() {
  return (
    <>
      <p className="lead">
        Due chiese, cappelle nelle frazioni e, a Montrond, un retablo barocco scolpito più di tre
        secoli fa. Il patrimonio di Albiez è a pochi minuti d&apos;auto dall&apos;appartamento, e
        una parte si scopre a piedi.
      </p>

      <h2>La chiesa di Saint-Michel, al Chef-Lieu</h2>
      <p>
        La chiesa del Chef-Lieu, l&apos;antico Albiez-le-Vieux, è a {n(KM.chefLieu)} km di
        strada. Il suo campanile in pietra domina il paese, al centro della foto qui sotto.
        Conserva un&apos;<em>Assunzione con san Michele e santa Maria Maddalena</em>, firmata
        G. Dufour e datata 1674, tutelata come monumento storico dal 1991.
      </p>
      <p>
        Secondo il sito del comune, è aperta al pubblico tutti i giorni, dalle 9 alle 19. La
        place Opinel, al Chef-Lieu, ricorda che il coltello Opinel è nato ad Albiez (vedi{" "}
        <Link href="/it/guide/albiez-le-vieux-albiez-le-jeune-montrond">
          Albiez-le-Vieux, Albiez-le-Jeune, Montrond
        </Link>
        ).
      </p>
      <ArticleImage
        src="blog/chef-lieu-albiez-eglise-saint-michel.jpg"
        alt="Il Chef-Lieu di Albiez-Montrond in primavera, dominato dal campanile della chiesa di Saint-Michel"
        caption="Il Chef-Lieu e il campanile di Saint-Michel, a maggio. Foto Florian Pépellin, CC BY-SA 4.0, Wikimedia Commons."
      />

      <h2>La chiesa di Saint-Nicolas a Montrond</h2>
      <p>
        È la chiesa della foto di copertina, ai piedi delle Aiguilles d&apos;Arves, a{" "}
        {n(KM.montrond)} km (circa 10 minuti). Una chiesa è attestata a Montrond già nel 1184;
        l&apos;attuale è stata ricostruita a partire dal 1674, e il campanile risale al 1861. È
        stata restaurata dal 1993 al 2002 e fa parte dei{" "}
        <a href={BAROQUE_ROUTES_URL} {...ext}>
          Chemins du baroque
        </a>
        , gli itinerari del barocco della Savoia.
      </p>
      <p>
        Il pezzo forte è l&apos;altare maggiore. Il suo retablo in legno dipinto e dorato, alto
        quasi sei metri, fu scolpito nel 1688 da Claude Borrelin e Jean Symond; la tela,{" "}
        <em>la Vergine con san Nicola e san Bartolomeo</em>, è di Gabriel Dufour, del 1690.
        L&apos;insieme è classificato monumento storico dal 1995. Sull&apos;altare laterale di
        sant&apos;Antonio, un&apos;altra tela è firmata da Jomard, nel 1689.
      </p>
      <p>
        Saint-Nicolas non è ad accesso libero. D&apos;estate ci sono visite il giovedì (nel 2022,
        dalle 16 alle 18); il resto dell&apos;anno, Maurienne Tourisme indica un&apos;apertura
        su richiesta presso {SAINT_NICOLAS_KEYHOLDER.name}:{" "}
        <a href={SAINT_NICOLAS_KEYHOLDER.phoneHref}>{SAINT_NICOLAS_KEYHOLDER.phoneIntl}</a>. Anche
        chiusa, merita la deviazione per la sua sagoma davanti alle Aiguilles.
      </p>

      <h2>Le cappelle delle frazioni</h2>
      <p>Diverse frazioni hanno la loro cappella, e alcune custodiscono opere tutelate:</p>
      <ul>
        <li>
          <strong>Notre-Dame-de-Grâce</strong>, al Collet d&apos;En-Bas ({n(KM.colletDEnBas)} km):
          l&apos;unico edificio del comune iscritto tra i monumenti storici, dal 1988.
        </li>
        <li>
          <strong>Saint-Roch</strong>, al Chalmieu ({n(KM.chalmieu)} km): due Madonne con il
          Bambino e un dipinto di Charles Favre del 1732.
        </li>
        <li>
          <strong>Saint-Bernard-de-Menthon</strong>, a La Villette, tra il Chef-Lieu e Le
          Mollard: una Madonna con il Bambino del XVII secolo.
        </li>
        <li>
          <strong>La cappella del Mollard</strong>, dedicata all&apos;Immacolata Concezione, a
          circa {n(MOLLARD_CHAPEL_WALK_M)} m a piedi dall&apos;appartamento, in chemin de la
          Chapelle: un san Giuseppe con il Bambino del XIX secolo.
        </li>
      </ul>
      <p>Le cappelle non sono sempre aperte; punteggiano le passeggiate.</p>

      <h2>L&apos;ecomuseo del Mollard</h2>
      <p>
        Al Mollard stesso, in chemin de l&apos;Adret, l&apos;ecomuseo «Le Temps d&apos;Antan»
        racconta il lavoro delle donne in montagna all&apos;inizio del Novecento: utensili da
        cucina, costumi, telai, giocattoli, mobili. Durante la visita si impara anche a fare il
        burro.
      </p>
      <p>
        D&apos;estate la visita è guidata, il giovedì dalle {ECOMUSEUM.from} alle{" "}
        {ECOMUSEUM.to}, su prenotazione (orari delle ultime stagioni); il resto dell&apos;anno è
        possibile un&apos;apertura su richiesta. Ingresso {euro(L, ECOMUSEUM.adult)},{" "}
        {euro(L, ECOMUSEUM.child)} per i minori di {ECOMUSEUM.childUnder} anni, in contanti o
        con assegno. Prenotazioni:{" "}
        <a href={ECOMUSEUM.phoneHref}>{ECOMUSEUM.phoneIntl}</a>.
      </p>

      <h2>A piedi: il giro del Rival</h2>
      <p>
        Il Tour du Rival è un anello facile di {n(RIVAL_LOOP.km)} km (circa {RIVAL_LOOP.hours}{" "}
        ore). Parte dalla place Opinel, dove si trova il forno del pane del paese, attraversa la{" "}
        <Link href="/it/guide/foret-du-rival">foresta del Rival</Link>, passa per La Villette e
        per la cappella del Mollard, e rientra dal colle. Poiché passa per Le Mollard, potete
        prenderlo dall&apos;appartamento senza scendere al Chef-Lieu. Il sentiero tra La
        Villette e il col du Mollard era un tempo il cammino degli scolari.
      </p>

      <h2>Con una guida</h2>
      <p>
        La Fondazione FACIM organizza visite guidate delle chiese barocche della Savoia: a
        Saint-Nicolas una visita si è svolta il 19 settembre 2026, per le Giornate del
        patrimonio. Non abbiamo trovato date ad Albiez quest&apos;inverno; il programma è sul
        sito dei{" "}
        <a href={BAROQUE_ROUTES_URL} {...ext}>
          Chemins du baroque
        </a>
        . Yves Vionnet, accompagnatore di media montagna ad Albiez (
        <a href={PROPERTY.links.mountainGuide} {...ext}>
          Albiez Randonnée Patrimoine
        </a>
        ), propone un&apos;uscita «mungitura delle mucche in ciaspole», con il marchio di
        escursione del patrimonio FACIM.
      </p>

      <h2>E Albiez-le-Jeune?</h2>
      <p>
        Il comune vicino, a {n(KM.albiezLeJeune)} km, ha la sua chiesa di Saint-Germain,
        costruita nel 1820 e presentata da Maurienne Tourisme come la prima chiesa in stile
        neoclassico sardo della valle. Nel 2023 un circuito estivo collegava le chiese dei due
        Albiez: Saint-Germain, Saint-Michel e Saint-Nicolas.
      </p>

      <h2>Gli orari</h2>
      <p>
        Gli orari pubblicati risalgono a diverse stagioni fa. Per le cappelle, il circuito delle
        chiese e lo stato dei sentieri d&apos;inverno, chiamate l&apos;ufficio del turismo prima
        di partire: <a href={TOURIST_OFFICE.phoneHref}>{TOURIST_OFFICE.phoneIntl}</a>.
      </p>

      <h2>Alloggiare al Mollard</h2>
      <p>
        <Link href="/it">Il nostro appartamento</Link> è al Mollard, come la cappella e
        l&apos;ecomuseo, raggiungibili a piedi. D&apos;inverno, Saint-Michel e gli esterni si
        infilano tra due giornate di sci; l&apos;interno di Saint-Nicolas si visita soprattutto
        d&apos;estate.
      </p>
    </>
  );
}
