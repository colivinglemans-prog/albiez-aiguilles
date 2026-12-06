import Link from "next/link";

export default function Article() {
  return (
    <>
      <p className="lead">
        In Albiez-Montrond gibt es keine Hundeschlittenfahrten. Das nächste Angebot liegt in
        La Toussuire, laut Tourismusbüro etwa 45 Autominuten entfernt, beim Musher White
        Forest. Da die Termine schnell vergeben sind, buchen Sie am besten, bevor Sie in den
        Skiort hinauffahren.
      </p>

      <h2>Warum nicht in Albiez?</h2>
      <p>
        White Forest startete früher am Freizeitgelände Les Contamines im Chef-lieu, und
        ältere Einträge behaupten das noch immer. Heute ist das Tourismusbüro der Maurienne
        eindeutig: Die Aktivität wird nicht in Albiez angeboten, sondern in La Toussuire.
        Wenn Sie auf ein Angebot mit Start im Chef-lieu stoßen, ist es veraltet.
      </p>

      <h2>Die Schnupperfahrt in La Toussuire</h2>
      <p>
        Sie setzen sich in den Schlitten, und der Musher lenkt das Gespann. Nach einer kurzen
        Vorstellung der Hunde geht es auf eine Runde über das Plateau an der Route des Gorges.
      </p>

      <div className="facts">
        <p>
          <strong>Start</strong>: Plateau an der Route des Gorges, La Toussuire (1.800 m).
          Bei zu wenig Schnee weicht die Aktivität in den Bereich Ouillon aus, auf etwa
          2.000 m
          <br />
          <strong>Saison 2026-2027</strong>: vom 12. Dezember 2026 bis 9. April 2027,
          abhängig von der Schneelage
          <br />
          <strong>Dauer</strong>: 5 Minuten Vorstellung, dann 25 Minuten Fahrt
          <br />
          <strong>Preis</strong>: 160 € pro Schlitten, bis zu 2 Personen. Aufpreis von 40 €
          pro Kind von 2 bis 10 Jahren oder für eine dritte Person
          <br />
          <strong>Buchung</strong>: erforderlich, online auf{" "}
          <a href="https://www.whiteforest.fr/" target="_blank" rel="noopener noreferrer">
            whiteforest.fr
          </a>
          <br />
          <strong>Zahlung vor Ort</strong>: Scheck oder bar
        </p>
      </div>
      <p>
        Preise und Daten stammen aus dem Eintrag des Tourismusbüros von La Toussuire, Stand
        November 2026. Prüfen Sie sie bei der Buchung.
      </p>

      <h2>Buchen Sie, sobald Ihre Daten feststehen</h2>
      <p>
        In den Schulferien sind die Termine lange vor der Ankunft der Urlaubsgäste belegt. Der
        nützliche Reflex: den Schlitten gleichzeitig mit den{" "}
        <Link href="/de/guide/cours-de-ski-esf-albiez">Skikursen</Link> und der{" "}
        <Link href="/de/guide/louer-ses-skis-a-albiez">Ausrüstung</Link> buchen, also mehrere
        Wochen vor der Abreise.
      </p>
      <p>
        Planen Sie zusätzlich zur Ausfahrt die Strecke hin und zurück ein: Insgesamt ist das
        ein halber Tag. Er passt gut auf einen skifreien Tag oder auf den Nachmittag, wenn man
        nur vormittags Ski fährt.
      </p>

      <h2>Für Sportliche: das Gespann selbst lenken</h2>
      <p>
        White Forest bietet auch eine Einführung ins Gespannfahren an: Diesmal führen Sie die
        Hunde selbst, begleitet vom Musher. Bedingungen und Preise stehen auf der Website des
        Mushers.
      </p>

      <h2>Ohne Albiez zu verlassen</h2>
      <p>
        Wenn Ihnen die Anfahrt zu weit ist, bietet Albiez genug für einen Tag ohne Ski:{" "}
        <Link href="/de/guide/motoneige-igloo-albiez">Motorschlitten und Igluabende</Link>,{" "}
        <Link href="/de/guide/raquettes-albiez">Schneeschuhwandern</Link>, die Rodelbahn am
        Mollard oder die <Link href="/de/guide/albiez-c-show">Albiez C'Show</Link> am
        Dienstagabend.
      </p>
      <p>
        Zum Übernachten: <Link href="/de/ski">Die Wohnung</Link> liegt am Mollard, 250 m vom
        Pistenzugang.
      </p>
    </>
  );
}
