import Link from "next/link";

export default function Article() {
  return (
    <>
      <p className="lead">
        Ad Albiez-Montrond non si fanno uscite con i cani da slitta. L'attività più vicina è a
        La Toussuire, a circa 45 minuti d'auto secondo l'ufficio del turismo, con il musher
        White Forest. Visto che gli slot vanno via in fretta, conviene prenotare prima di
        salire in stazione.
      </p>

      <h2>Perché non ad Albiez?</h2>
      <p>
        Un tempo White Forest partiva dalla base ricreativa delle Contamines, al Chef-lieu, e
        alcune vecchie schede lo riportano ancora. Oggi l'ufficio del turismo della Maurienne
        è chiaro: l'attività non si fa ad Albiez, ma a La Toussuire. Se vi capita un annuncio
        di giri in slitta con partenza dal Chef-lieu, è superato.
      </p>

      <h2>Il battesimo a La Toussuire</h2>
      <p>
        Ci si sistema sulla slitta e il musher guida il tiro. Una breve presentazione dei
        cani, poi un giro sull'altopiano della route des Gorges.
      </p>

      <div className="facts">
        <p>
          <strong>Partenza</strong>: altopiano della route des Gorges, La Toussuire (1800 m).
          Se la neve non basta, l'attività sale al settore dell'Ouillon, verso i 2000 m
          <br />
          <strong>Stagione 2026-2027</strong>: dal 12 dicembre 2026 al 9 aprile 2027, salvo
          innevamento
          <br />
          <strong>Durata</strong>: 5 minuti di presentazione, poi 25 minuti di giro
          <br />
          <strong>Tariffa</strong>: 160 € a slitta, fino a 2 persone. Supplemento di 40 € per
          ogni bambino dai 2 ai 10 anni, o per una terza persona
          <br />
          <strong>Prenotazione</strong>: obbligatoria, online su{" "}
          <a href="https://www.whiteforest.fr/" target="_blank" rel="noopener noreferrer">
            whiteforest.fr
          </a>
          <br />
          <strong>Pagamento sul posto</strong>: assegno o contanti
        </p>
      </div>
      <p>
        Tariffe e date riprese dalla scheda dell'ufficio del turismo di La Toussuire,
        aggiornata a novembre 2026. Verificatele al momento di prenotare.
      </p>

      <h2>Prenotate appena avete le date</h2>
      <p>
        Durante le vacanze scolastiche gli slot si riempiono molto prima dell'arrivo dei
        vacanzieri. Il riflesso utile: prenotare la slitta insieme ai{" "}
        <Link href="/it/guide/cours-de-ski-esf-albiez">corsi di sci</Link> e all'
        <Link href="/it/guide/louer-ses-skis-a-albiez">attrezzatura</Link>, cioè diverse
        settimane prima della partenza.
      </p>
      <p>
        Al giro va aggiunta la strada di andata e ritorno: è una mezza giornata. Si incastra
        bene in un giorno senza sci, o nel pomeriggio per chi scia solo la mattina.
      </p>

      <h2>Per i più sportivi: guidare il proprio tiro</h2>
      <p>
        White Forest propone anche un'iniziazione alla conduzione della slitta: questa volta
        siete voi a guidare i cani, accompagnati dal musher. Condizioni e tariffe sono sul
        sito del musher.
      </p>

      <h2>Senza lasciare Albiez</h2>
      <p>
        Se la strada vi fa esitare, Albiez ha di che riempire una giornata senza sci: la{" "}
        <Link href="/it/guide/motoneige-igloo-albiez">motoslitta e le serate igloo</Link>, le{" "}
        <Link href="/it/guide/raquettes-albiez">ciaspole</Link>, la pista da slittino del
        Mollard o l'<Link href="/it/guide/albiez-c-show">Albiez C'Show</Link> del martedì
        sera.
      </p>
      <p>
        Quanto all'alloggio, <Link href="/it/sci">l'appartamento</Link> è al Mollard, a 250 m
        dall'accesso alle piste.
      </p>
    </>
  );
}
