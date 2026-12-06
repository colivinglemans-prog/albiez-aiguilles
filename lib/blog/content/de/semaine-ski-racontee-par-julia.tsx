import Link from "next/link";
/*
 * Artikel von Julia, 12 Jahre, Tochter des Gastgebers, mit Hilfe von Claude (2026-12-04).
 * Aus dem Französischen übersetzt, im Ton eines Kindes (daher „ihr“ statt „Sie“).
 * Die französischen Wortspiele werden erklärt, nicht ersetzt.
 */
export default function Article() {
  return (
    <>
      <p className="lead">
        Ich heiße Julia, bin 12 Jahre alt und komme <strong>jedes Jahr</strong> nach Albiez.
        Deshalb kann ich euch sagen: Skiurlaub ist hier nicht nur Skifahren. Es gibt auch
        Crêpes, Schlittenfahren, Schokolade … und einen Vorhang. Ich erkläre es euch.
      </p>

      <h2>Die Skischule, mein 3. Stern und die Piste, deren Namen ich vergessen habe</h2>
      <p>
        Ich nehme Unterricht bei der ESF, der französischen Skischule, und dieses Jahr bin ich
        im <strong>3. Stern</strong> (das ist eine Stufe). Meine Gruppe fährt oben am
        Sessellift, auf einer Piste, die zum Chef-lieu, dem Hauptort von Albiez, hinunterführt. Sie heißt …
        äh, ich weiß den Namen der Piste nicht mehr, aber sie ist super schön, versprochen!
      </p>

      <h2>Mein Erzfeind: der Sessellift</h2>
      <p>
        Ich bin ehrlich: Ich mag den Sessellift nicht. Nicht die Fahrt nach oben: Von dort
        sieht man die Stadt ganz unten und alle Pisten, das ist wunderschön. Nein, es ist das{" "}
        <strong>Aussteigen</strong>. Ich habe immer Angst, beim Aussteigen hinzufallen … und
        dafür habe ich gute Gründe. Einmal bin ich hingefallen, und mein Bruder, direkt hinter
        mir, ist in mich hineingefahren. Ergebnis: sein Ski in meinem Po und{" "}
        <strong>ein blauer Fleck, eine ganze Woche lang</strong>. Seitdem steige ich so
        schnell wie möglich aus. Und ich behalte meinen Bruder im Auge.
      </p>

      <h2>Crêpe-Pause im Thé-Lait-Ski</h2>
      <p>
        Das beste Restaurant für eine Pause heißt <strong>Thé-Lait-Ski</strong>. Sprecht es
        laut auf Französisch aus, dann klingt es wie <em>télésiège</em>, das heißt Sessellift!
        Ich habe dort einen <strong>Kinder-Crêpe</strong> gegessen, und in meinem
        Überraschungsei war … ein Einhorn. Ein Einhorn! Ehrlich, das ist total sexistisch.
        Aber der Crêpe war lecker, also verzeihe ich ihnen.
      </p>
      <p>
        Im Thé-Lait-Ski hing auch ein <strong>Rätsel</strong> aus, und wer die richtige
        Antwort wusste, gewann einen Kaffee: <em>„Was rennt durch die Savanne und ist
        durchsichtig?“</em> Ich hab’s rausgefunden: <strong>eine Herde Fensterscheiben</strong>!
        Nur hatte es schon jemand vor mir gelöst … Also haben wir nichts gewonnen. Egal: Jetzt
        kennt ihr die Antwort. Ihr seid dran!
      </p>

      <h2>Der fliegende Schlitten</h2>
      <p>
        Eines Tages war die Rodelpiste total voll, also sind wir{" "}
        <strong>hinter dem Haus</strong> Schlitten gefahren. Und der Schlitten war so schnell,
        dass er buchstäblich 5 cm über dem Boden geflogen ist. Ich schwöre.
      </p>

      <h2>Die Schokolade vom Sherpa</h2>
      <p>
        Kleiner Tipp: Im <strong>Sherpa</strong>, dem Laden im Skiort, habe ich die Schokolade
        für meinen Adventskalender gekauft. Praktisch, und viel besser als ein leerer
        Kalender.
      </p>

      <h2>Am Abend: das Zimmer, der Vorhang und der Grinch</h2>
      <p>
        Ich liebe <Link href="/de/ski#appartement">mein Zimmer</Link>, wie immer. Es erinnert mich an ganz viel, weil ich jedes Jahr
        dort schlafe. Aber es gibt ein Problem: <strong>den Vorhang</strong>. Jeden Abend will
        mein Bruder ihn aufmachen und ich will ihn zumachen. Also haben wir ihn in die Mitte
        gezogen. Und dann haben wir uns wieder gestritten, ob er <strong>wirklich</strong> in
        der Mitte war.
      </p>
      <p>
        Am letzten Abend haben wir einen <strong>Crêpe-Abend</strong> mit dem Crêpe-Gerät
        gemacht, vor <em>Der Grinch</em> auf Disney+. Zweimal Crêpes in einer Woche: kann ich
        nur empfehlen.
      </p>

      <h2>Mein Tipp für Kinder, die herkommen</h2>
      <p>
        Geht in die Skischule, schaut im Thé-Lait-Ski vorbei, und vor allem …{" "}
        <strong>macht Crêpes!</strong> 🥞
      </p>
      <p>
        <em>Julia, 12 Jahre</em>
      </p>
    </>
  );
}
