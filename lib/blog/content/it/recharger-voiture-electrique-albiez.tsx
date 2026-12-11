import Link from "next/link";

export default function Article() {
  return (
    <>
      <p className="lead">
        Salite ad Albiez in auto elettrica? Meglio saperlo prima di partire: non c'è{" "}
        <strong>nessuna colonnina di ricarica per auto in paese</strong>, né presso{" "}
        <Link href="/it">l'appartamento</Link>. La soluzione è lungo la strada: ricaricare a
        Saint-Jean-de-Maurienne, subito prima della salita, mentre fate la spesa.
      </p>

      <h2>Perché ricaricare a Saint-Jean e non dopo</h2>
      <p>
        A Saint-Jean-de-Maurienne si lascia l'A43; da lì,{" "}
        <strong>18 km di strada di montagna</strong>, circa 20-25 minuti, salgono fino ad
        Albiez-Montrond, a 1.600 m di quota. Sono più di 1.000 m di dislivello tutti di
        fila, la parte del viaggio che consuma di più.
      </p>
      <p>
        Una volta in alto non c'è più modo di ricaricare: la colonnina del negozio Sherpa,
        a Le Mollard, è per le bici elettriche, non per le auto, e il parcheggio della
        residenza non ha prese. Per la settimana conta quindi la carica fatta a Saint-Jean.
      </p>

      <h2>Le due colonnine rapide di Saint-Jean-de-Maurienne</h2>
      <h3>Il Supercharger Tesla, avenue d'Italie</h3>
      <p>
        <strong>8 colonnine fino a 250 kW</strong>, nel parcheggio dell'hotel Best Western.
        Sono aperte alle Tesla <strong>e alle altre auto elettriche</strong> con presa CCS:
        per le altre marche, la ricarica si avvia e si paga dall'app Tesla.
      </p>
      <div className="facts">
        <p>
          <strong>Indirizzo</strong>: 371 avenue d'Italie, 73300 Saint-Jean-de-Maurienne.
          Accesso 24 ore su 24.
        </p>
      </div>

      <h3>La colonnina rapida della concessionaria Volkswagen, avenue du 8 Mai 1945</h3>
      <p>
        <strong>Fino a 224 kW in CCS</strong>, 3 punti di ricarica, ad accesso libero per
        tutte le marche. È indicato il pagamento con carta bancaria.
      </p>
      <div className="facts">
        <p>
          <strong>Indirizzo</strong>: 839 avenue du 8 Mai 1945, 73300
          Saint-Jean-de-Maurienne. Accesso 24 ore su 24.
        </p>
      </div>
      <p>
        Solo come ripiego: il parcheggio del Lidl, sulla stessa via, ha anche due colonnine
        lente (22 kW), molto meno utili per una ricarica prima della salita.
      </p>

      <h2>Fare la spesa durante la ricarica</h2>
      <p>
        È proprio il vantaggio di questi due indirizzi: si trovano dove farete comunque{" "}
        <Link href="/it/guide/faire-ses-courses-a-albiez">la spesa grossa</Link>, che
        conviene fare a valle.
      </p>
      <p>
        <strong>Dalla colonnina Volkswagen</strong> si va dappertutto a piedi:
      </p>
      <ul>
        <li>
          il <strong>Lidl</strong> a circa 250 m, il <strong>Carrefour Market</strong> a
          circa 450 m;
        </li>
        <li>
          due negozi di sport proprio accanto, <strong>Intersport</strong> e{" "}
          <strong>Sport 2000</strong>, per i guanti, la maschera o il berretto dimenticati;
        </li>
        <li>
          due panetterie a pochi minuti e un McDonald's accanto per i bambini affamati dopo
          il viaggio.
        </li>
      </ul>
      <p>
        <strong>Dal Supercharger</strong>, il ristorante dell'hotel è sul posto e una
        gastronomia italiana è a due passi; il Carrefour Market è a circa 500 m. Per fare
        tutta la spesa a piedi durante la ricarica, la colonnina Volkswagen è la più
        comoda.
      </p>
      <div className="facts">
        <p>
          <strong>Orari dei negozi</strong>: cambiano secondo il giorno, soprattutto la
          domenica. Controllateli prima di partire se arrivate di domenica.
        </p>
      </div>

      <h2>Consigli per un'auto elettrica in montagna</h2>
      <ul>
        <li>
          <strong>Arrivate con margine.</strong> Non contate sull'ultima colonnina
          all'ultimo momento: ricaricate a Saint-Jean anche se la batteria sembra bastare
          per la salita.
        </li>
        <li>
          <strong>Il freddo riduce l'autonomia.</strong> In inverno la batteria si scarica
          più in fretta e il riscaldamento dell'abitacolo consuma. Sedili e volante
          riscaldati sono più parsimoniosi dell'aria calda.
        </li>
        <li>
          <strong>Una batteria fredda si ricarica più lentamente.</strong> Se l'auto lo
          prevede, impostate la colonnina come destinazione nel navigatore: la batteria si
          preriscalda lungo la strada e la ricarica sarà più rapida all'arrivo.
        </li>
        <li>
          <strong>L'auto passa la settimana all'aperto, senza presa.</strong> Con il gran
          freddo una batteria a riposo perde un po' di carica: tenete una riserva per il
          ritorno.
        </li>
        <li>
          <strong>La discesa ricarica.</strong> Al ritorno, i 18 km di discesa verso
          Saint-Jean recuperano energia in frenata: è la parte più parsimoniosa del viaggio.
        </li>
        <li>
          <strong>Pneumatici e catene</strong>: l'elettrico non cambia le regole della
          montagna. Trovate tutto nel nostro articolo su{" "}
          <Link href="/it/guide/pneus-neige-chaines-albiez">gomme invernali e catene</Link>.
        </li>
      </ul>
      <p>
        E se la batteria cala durante il soggiorno, Saint-Jean è a 20 minuti: una ricarica
        si abbina a una spesa o a una gita nella valle. Per il resto del viaggio, in auto o
        in treno, leggete il nostro articolo{" "}
        <Link href="/it/guide/venir-a-albiez-montrond">come arrivare ad Albiez-Montrond</Link>.
      </p>
    </>
  );
}
