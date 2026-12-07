import Link from "next/link";
import { PROPERTY } from "@/lib/property";

/* Fonti e date di verifica: vedere la versione francese di questo articolo. */
export default function Article() {
  return (
    <>
      <p className="lead">
        Albiez-Montrond si trova a 18 km da Saint-Jean-de-Maurienne, sopra la valle della
        Maurienne. Si sale in auto su una strada sgomberata dalla neve per tutto l&apos;inverno,
        oppure senza auto con il TGV e la navetta S33. Una volta arrivati, tutto si fa a piedi.
      </p>

      <h2>In auto</h2>
      <p>
        Dall&apos;autostrada A43, uscita Saint-Jean-de-Maurienne, poi la strada per Albiez,
        sgomberata dalla neve per tutto l&apos;inverno. I tempi qui sotto si intendono senza traffico:
        i sabati d&apos;inverno li allungano parecchio.
      </p>
      <ul>
        <li>
          <strong>Saint-Jean-de-Maurienne</strong>: 18 km, circa 20-25 min
        </li>
        <li>
          <strong>Chambéry</strong>: 90 km, circa 1 h 15
        </li>
        <li>
          <strong>Grenoble</strong>: 120 km, circa 1 h 30
        </li>
        <li>
          <strong>Torino</strong>: 150 km, circa 2 h–2 h 30 (traforo del Fréjus, a pedaggio)
        </li>
        <li>
          <strong>Ginevra</strong>: 180 km, circa 2 h 20
        </li>
        <li>
          <strong>Lione</strong>: 190 km, circa 2 h 20 - 2 h 30
        </li>
        <li>
          <strong>Parigi</strong>: 660 km, circa 7 h
        </li>
      </ul>
      <p>
        Dal 1° novembre al 31 marzo, in Savoia sono obbligatori gomme invernali o catene.
        Tutto è spiegato nel nostro articolo{" "}
        <Link href="/it/guide/pneus-neige-chaines-albiez">
          Salire ad Albiez d&apos;inverno: gomme, catene, calze e strada
        </Link>
        .
      </p>

      <h2>In treno fino a Saint-Jean-de-Maurienne</h2>
      <p>
        La stazione più vicina è <strong>Saint-Jean-de-Maurienne-Arvan</strong>, a 18 km. È
        servita da <strong>TGV diretti da Parigi Gare de Lyon</strong> (circa 3 h 40, alcuni treni al giorno) e da un treno diretto per Torino (1 h 56). Per gli ultimi chilometri,
        due soluzioni: la navetta S33 o il taxi.
      </p>

      <h3>La navetta S33, dalla valle ad Albiez</h3>
      <p>
        La linea S33 di Cars Région collega l&apos;autostazione di Saint-Jean-de-Maurienne, in
        coincidenza con i treni, ad Albiez-Montrond. Attraversa il paese e poi sale al Mollard.
        Scendete alla fermata <strong>Le Col du Mollard</strong>: è a 250 m{" "}
        <Link href="/it">dall&apos;appartamento</Link>.
      </p>
      <p>
        È un <strong>servizio a chiamata</strong>: l&apos;autobus parte solo se qualcuno lo ha
        prenotato. Bisogna quindi <strong>prenotare almeno 48 ore prima</strong>, al
        +33 4 8000 7000 o sul sito di Cars Région Savoie. I bagagli sono compresi nel prezzo
        del biglietto.
      </p>
      <ul>
        <li>
          <strong>In inverno</strong>: la linea è attiva dal 19 dicembre 2026 al 10 aprile
          2027. Gli orari della stagione non sono ancora pubblicati: lo saranno sulla pagina
          della linea, link qui sotto.
        </li>
        <li>
          <strong>In estate</strong>: nel 2026 la navetta circolava il sabato, dal 4 luglio al
          29 agosto, con due corse in salita (partenze da Saint-Jean alle 12:05 e alle 16:10,
          un&apos;ora di viaggio) e due in discesa.
        </li>
      </ul>
      <p>Al di fuori di questi due periodi la linea non circola: resta solo il taxi.</p>
      <p>
        Prima di prenotare il treno, controllate l&apos;orario della navetta di quel giorno: le
        partenze sono poche, ed è l&apos;autobus a decidere a che ora bisogna essere a
        Saint-Jean.
      </p>

      <div className="facts">
        <p>
          <strong>Tariffe</strong> (estate 2026): 12,50 € la corsa semplice, 21 €
          andata e ritorno; 8,90 € e 15 € per gli under 26; gratis sotto i 2 anni. 10% di sconto acquistando online più di 48 ore prima della partenza.
        </p>
        <p>
          <strong>Orari e prenotazioni</strong>:{" "}
          <a
            href="https://www.laregionvoustransporte.fr/cars-region/cars-region-de-la-savoie/ligne/s33-saint-jean-de-maurienne-albiez/"
            target="_blank"
            rel="noopener noreferrer"
          >
            linea S33 Saint-Jean-de-Maurienne / Albiez
          </a>{" "}
          (in francese) o al +33 4 8000 7000 (dal lunedì al sabato, dalle 8 alle 19).
        </p>
      </div>

      <h3>Il taxi</h3>
      <p>
        Se arrivate a un&apos;ora in cui la navetta non circola, o viaggiate in gruppo con
        molti bagagli, il taxi sale dalla stazione al Mollard in 20-25 minuti. L&apos;ufficio del turismo segnala <strong>Taxi La Rua</strong>, che organizza i trasferimenti tra la
        valle e Albiez (contatti sulla pagina{" "}
        <a
          href="https://www.explore-maurienne.com/stations-villages/albiez-montrond/acces-et-informations-pratiques/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Accès et informations pratiques
        </a>
        , in francese). Meglio prenotare in anticipo, soprattutto un sabato d&apos;inverno.
      </p>

      <h2>In aereo</h2>
      <p>
        L&apos;aeroporto più vicino è <strong>Chambéry-Savoie</strong>, a circa 1 h 30 di
        strada. Grenoble-Isère e Lione Saint-Exupéry sono a circa 2 h–2 h 15, Ginevra e
        Torino-Caselle a circa 2 h 30.
      </p>

      <h2>Sul posto, tutto a piedi</h2>
      <p>
        Una volta all&apos;appartamento, l&apos;auto può restare parcheggiata tutta la
        settimana. In inverno, il fronte neve, le piste, la Scuola di Sci Francese (ESF), i noleggi sci e il supermercato sono <strong>a 250 m a piedi</strong>: nessuna
        navetta per sciare.{" "}
        <a href={PROPERTY.links.skibus} target="_blank" rel="noopener noreferrer">
          Lo skibus
        </a>{" "}
        gratuito, che collega la parte bassa del paese, il Chef-Lieu e il Mollard, serve invece
        per raggiungere il cinema e la sala delle feste, per le serate organizzate dalla squadra
        di animazione di Albiez. In estate, il lago del Mollard è a 350 m e il centro equestre a
        300 m.
      </p>
      <p>
        Se venite in auto, il parcheggio della residenza è gratuito, a 50 m
        dall&apos;appartamento, gradini compresi: il percorso ne ha una cinquantina fino
        all&apos;ultimo piano, buono a sapersi se avete un passeggino o valigie pesanti. Per sapere
        cosa comprare prima di salire, leggete{" "}
        <Link href="/it/guide/faire-ses-courses-a-albiez">
          spesa ad Albiez-Montrond
        </Link>
        .
      </p>
    </>
  );
}
