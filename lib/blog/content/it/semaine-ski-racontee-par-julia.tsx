import Link from "next/link";
/*
 * Articolo scritto da Julia, 12 anni, figlia dell'host, con l'aiuto di Claude (2026-12-04).
 * Tradotto dal francese con la sua voce di bambina (da qui il «voi»). I giochi di parole
 * francesi sono spiegati, non sostituiti.
 */
export default function Article() {
  return (
    <>
      <p className="lead">
        Mi chiamo Julia, ho 12 anni e vengo ad Albiez <strong>tutti gli anni</strong>. Quindi
        ve lo posso dire: qui la settimana bianca non è solo sci. Ci sono anche le crêpe, lo
        slittino, i cioccolatini… e una tenda. Adesso vi spiego.
      </p>

      <h2>La scuola di sci, la mia 3ª stella e la pista-di-cui-ho-dimenticato-il-nome</h2>
      <p>
        Prendo lezioni all'ESF, la scuola di sci francese, e quest'anno sono in{" "}
        <strong>3ª stella</strong> (è un livello). Il mio gruppo scia in cima alla seggiovia, su
        una pista che scende verso il Chef-lieu, il paese principale di Albiez. Si chiama… ehm, non mi
        ricordo il nome della pista, ma è bellissima, giuro!
      </p>

      <h2>Il mio nemico giurato: la seggiovia</h2>
      <p>
        Sarò sincera: la seggiovia non mi piace. Non la salita: da lassù si vede la città giù
        in fondo e tutte le piste, è stupendo. No, è l'<strong>arrivo</strong>. Ho sempre paura
        di cadere quando scendo dal seggiolino… e ho le mie buone ragioni. Una volta sono
        caduta, e mio fratello, proprio dietro di me, mi è venuto addosso. Risultato: il suo sci
        nel sedere e <strong>un livido per una settimana intera</strong>. Da allora scendo dal
        seggiolino il più in fretta possibile. E tengo d'occhio mio fratello.
      </p>

      <h2>Pausa crêpe al Thé-Lait-Ski</h2>
      <p>
        Il ristorante migliore per una pausa si chiama <strong>Thé-Lait-Ski</strong>. Ditelo ad
        alta voce in francese: suona come <em>télésiège</em>, che vuol dire seggiovia! Lì ho
        mangiato una <strong>crêpe al Kinder</strong>, e dentro il mio ovetto Kinder Sorpresa
        ho trovato… un unicorno. Un unicorno! Sinceramente, è super sessista. Però la crêpe era
        buonissima, quindi li perdono.
      </p>
      <p>
        Al Thé-Lait-Ski c'era anche un <strong>indovinello</strong> appeso, e chi indovinava
        vinceva un caffè: <em>«Che cosa corre nella savana ed è trasparente?»</em> L'ho
        risolto: <strong>una mandria di vetri</strong>! Solo che qualcuno l'aveva già risolto
        prima di me… Quindi non abbiamo vinto niente. Pazienza: adesso la risposta la sapete.
        Tocca a voi!
      </p>

      <h2>Lo slittino volante</h2>
      <p>
        Un giorno la pista da slittino era strapiena, così siamo andati{" "}
        <strong>dietro casa</strong>. E lo slittino andava così veloce che ha letteralmente
        volato a 5 cm da terra. Giuro.
      </p>

      <h2>I cioccolatini dello Sherpa</h2>
      <p>
        Un consiglio: allo <strong>Sherpa</strong>, il negozio della stazione, ho comprato i
        cioccolatini per il mio calendario dell'Avvento. Comodo, e molto meglio di un
        calendario vuoto.
      </p>

      <h2>La sera: la camera, la tenda e il Grinch</h2>
      <p>
        Adoro <Link href="/it/sci#appartement">la mia camera</Link>, come sempre. Mi ricorda un sacco di cose, perché ci dormo tutti
        gli anni. Ma c'è un problema: <strong>la tenda</strong>. Ogni sera mio fratello la vuole
        aperta e io chiusa. Allora l'abbiamo messa a metà. E poi abbiamo litigato di nuovo per
        decidere se era <strong>davvero</strong> a metà.
      </p>
      <p>
        L'ultima sera abbiamo fatto una <strong>serata crêpe</strong> con la crepiera, davanti a{" "}
        <em>Il Grinch</em> su Disney+. Crêpe due volte nella stessa settimana: lo consiglio.
      </p>

      <h2>Il mio consiglio ai bambini che verranno</h2>
      <p>
        Andate a scuola di sci, passate al Thé-Lait-Ski e soprattutto…{" "}
        <strong>fate le crêpe!</strong> 🥞
      </p>
      <p>
        <em>Julia, 12 anni</em>
      </p>
    </>
  );
}
