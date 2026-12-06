import Link from "next/link";
import { PROPERTY } from "@/lib/property";

/*
 * Translation of the French article (fr/forfait-saison-albiez.tsx), revised on
 * 6 December 2026 after the end of the half-price pre-sale (2 December): full price,
 * child season pass shown at €335.
 */
export default function Article() {
  return (
    <>
      <p className="lead">
        Lo skipass stagionale di Albiez costa <strong>497 €</strong> per un adulto. Il
        comprensorio è aperto da sabato 19 dicembre 2026 a domenica 21 marzo 2027. Resta da
        capire da quanti giorni conviene: i prezzi del giornaliero e del settimanale danno
        la risposta.
      </p>

      <h2>I prezzi dello skipass stagionale 2026-2027</h2>
      <ul>
        <li>
          <strong>Adulto</strong> (da 12 a 64 anni): <strong>497 €</strong>
        </li>
        <li>
          <strong>Bambino</strong> (da 5 a 11 anni): <strong>335 €</strong>
        </li>
        <li>
          <strong>Senior</strong> (da 65 a 74 anni): <strong>457 €</strong>
        </li>
        <li>
          <strong>Sotto i 5 anni e dai 75 anni</strong>: skipass gratuito, da ritirare in
          cassa con un documento che attesti l'età
        </li>
      </ul>
      <p>
        Da sapere: a 12 anni si paga già la tariffa adulti. In questa stagione la stazione
        ha anche venduto lo stagionale a metà prezzo in prevendita, fino al 2 dicembre 2026:
        se l'offerta torna nell'autunno 2027, il calcolo cambia (vedi sotto).
      </p>

      <h2>Con che cosa confrontarlo</h2>
      <p>Gli skipass di riferimento, in tariffa adulto / bambino / senior:</p>
      <ul>
        <li>
          <strong>Giornaliero</strong>: 32,50 € / 27,50 € / 30 €
        </li>
        <li>
          <strong>6 giorni</strong>: 177 € / 140 € / 158 €
        </li>
        <li>
          <strong>8 giorni</strong>: 215 € / 168 € / 192 €
        </li>
        <li>
          <strong>Weekend</strong> (sabato e domenica): 40,50 € / 36,50 € / 38,50 €
        </li>
        <li>
          <strong>Sabato</strong>: 14 € per tutti se acquistato online prima delle 0:00 di
          mercoledì (quindi entro martedì sera), altrimenti 16 €
        </li>
      </ul>

      <h2>Da quando conviene</h2>
      <h3>Servono tre settimane di sci</h3>
      <p>
        A 497 €, lo skipass adulti vale poco più di <strong>quindici giornalieri</strong> a
        prezzo pieno. In pratica:
      </p>
      <ul>
        <li>
          <strong>Una settimana</strong> (6 giorni, 177 €): lo stagionale non si giustifica.
        </li>
        <li>
          <strong>Due settimane</strong> (2 × 177 = 354 €): ancora no.
        </li>
        <li>
          <strong>Tre settimane</strong> (3 × 177 = 531 €): lo stagionale fa risparmiare
          34 € per adulto.
        </li>
        <li>
          <strong>Solo weekend</strong>: dodici weekend costano 486 €; conviene dal
          tredicesimo, sui quattordici della stagione.
        </li>
      </ul>
      <p>
        Stessa logica per un bambino: 335 € contro 140 € la settimana, quindi conviene dalla
        terza settimana (420 €). Per un senior, 457 € contro 158 €, stessa conclusione
        (474 € per tre settimane).
      </p>
      <h3>Se torna la prevendita a metà prezzo</h3>
      <p>
        In questa stagione, fino al 2 dicembre, lo skipass adulti costava 249 €. A quel
        prezzo bastavano due settimane (354 €) per ammortizzarlo. Se la stazione ripropone
        l'offerta nell'autunno 2027, è il momento di comprarlo per chi scia due settimane o
        più durante l'inverno.
      </p>
      <h3>Quando non serve: uno o due soggiorni di una settimana</h3>
      <p>
        Per <strong>un solo soggiorno</strong> di una settimana, o poco più, lo stagionale
        non si recupera: otto giorni di fila costano 215 € con lo skipass 8 giorni. Nemmeno
        due soggiorni di una settimana nello stesso inverno. E per qualche sabato isolato, il
        sabato a 14 € online batte tutto il resto.
      </p>

      <h2>Per una famiglia</h2>
      <p>
        La stazione propone un <strong>Pack Famiglia 6 giorni</strong> (due adulti e due
        ragazzi dai 5 ai 17 anni) a 604 € online — acquistandolo al più tardi tre giorni
        prima del primo giorno di sci — e 619 € in cassa. È con questo che va confrontato lo
        stagionale:
      </p>
      <ul>
        <li>
          Due adulti e due bambini dai 5 agli 11 anni, con lo stagionale: 2 × 497 + 2
          × 335 = <strong>1 664 €</strong>.
        </li>
        <li>
          La stessa famiglia con il Pack Famiglia: 604 € per una settimana, 1 208 € per due,{" "}
          <strong>1 812 € per tre</strong>.
        </li>
      </ul>
      <p>
        Una o due settimane: il pack. Tre settimane o più: lo stagionale, con poco meno di
        150 € di differenza. Con due ragazzi dai 12 ai 17 anni, contati come adulti nello
        stagionale (4 × 497 = 1 988 €), il pack resta più conveniente anche su tre settimane.
      </p>

      <h2>Prima di ordinare</h2>
      <ul>
        <li>
          Una <strong>fototessera recente</strong> (senza cappello né occhiali da sole) e un{" "}
          <strong>documento che attesti l'età</strong> sono richiesti all'ordine, online e
          in cassa.
        </li>
        <li>
          Lo skipass è su una tessera mani libere ricaricabile online. Si ritira alle casse
          del <strong>Chef-lieu</strong> o di <strong>Le Mollard</strong> — quella di Le
          Mollard è all'accesso alle piste, a 250 m dall'appartamento.
        </li>
        <li>L'assicurazione Carré Neige è facoltativa, nel carrello.</li>
        <li>
          La pagina della stazione mette un asterisco su «comprensorio» senza dire che cosa
          comprenda. Lo stagionale vale sul comprensorio di Albiez; per una giornata a{" "}
          <a href={PROPERTY.links.sybelles} target="_blank" rel="noopener noreferrer">
            Les Sybelles
          </a>
          , la stazione vende a parte uno skipass «5 giorni Albiez + 1 giorno Sybelles» (200 € adulto, 166 € bambino), con accesso da Saint-Jean-d'Arves.
        </li>
      </ul>
      <div className="facts">
        <p>
          <strong>Acquistare online</strong> —{" "}
          <a href={PROPERTY.links.resort} target="_blank" rel="noopener noreferrer">
            station-albiez.com
          </a>
          <br />
          I prezzi qui sopra sono quelli mostrati dalla stazione il 6 dicembre 2026: fa fede
          l'importo nel carrello.
        </p>
      </div>

      <p>
        Vedi anche:{" "}
        <Link href="/it/guide/domaine-skiable-albiez-secteur-mollard">
          sciare ad Albiez dal settore Le Mollard
        </Link>
        , <Link href="/it/guide/louer-ses-skis-a-albiez">noleggiare gli sci ad Albiez</Link>
        , <Link href="/it/guide/cours-de-ski-esf-albiez">le lezioni dell'ESF</Link> e{" "}
        <Link href="/it/sci">la pagina inverno dell'alloggio</Link>.
      </p>
    </>
  );
}
