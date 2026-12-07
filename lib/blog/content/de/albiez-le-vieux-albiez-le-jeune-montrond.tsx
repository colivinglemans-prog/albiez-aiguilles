import Link from "next/link";
import { PROPERTY } from "@/lib/property";

/* Quellen: siehe die französische Fassung dieses Artikels. */
export default function Article() {
  return (
    <>
      <p className="lead">
        Drei Namen für zwei Gemeinden und ein einziges Skigebiet. Wenn Sie zwischen
        Albiez-le-Vieux, Albiez-le-Jeune und Albiez-Montrond schwanken: Hier steht, wer wer ist
        und wo die Pisten liegen.
      </p>

      <h2>Kurz gesagt</h2>
      <ul>
        <li>
          <strong>Albiez-Montrond</strong>: die Gemeinde und das Skigebiet. Hier fährt man Ski,
          und hier liegt unsere Wohnung.
        </li>
        <li>
          <strong>Albiez-le-Vieux</strong>: der Name der Gemeinde bis 1972. Man verwendet ihn
          noch für den Chef-Lieu, den Ortskern mit Rathaus und Kirche.
        </li>
        <li>
          <strong>Albiez-le-Jeune</strong>: die Nachbargemeinde, weiter unten, auf dem Plateau
          über Saint-Jean-de-Maurienne. 139 Einwohner im Jahr 2023. Sie ist nicht an das
          Skigebiet angebunden.
        </li>
      </ul>

      <h2>Aus Albiez-le-Vieux wurde 1972 Albiez-Montrond</h2>
      <p>
        Am 20. September 1972 schloss sich Albiez-le-Vieux mit seiner Nachbargemeinde Montrond
        zusammen und nahm den Namen Albiez-Montrond an. Montrond blieb eine assoziierte
        Gemeinde mit einem beigeordneten Bürgermeister. „Albiez“ geht wohl auf ein
        gallorömisches Landgut zurück, <em>Albiacum</em>, „Montrond“ auf das lateinische{" "}
        <em>mons rotundus</em>, den runden Berg. Schon 1040 unterscheiden die Urkunden zwei
        Albiez: <em>Albieys vetulum</em>, das alte, und <em>Albieys juvenculum</em>, das junge.
      </p>
      <p>
        Heute umfasst Albiez-Montrond rund ein Dutzend Dörfer und Weiler, von Gevoudaz ganz
        unten bis Le Mollard ganz oben: der Chef-Lieu (auch le Plan genannt), La Ville, die
        Collet-Weiler, La Saussaz, la Villette, le Chalmieux, le Gouthier, les Rieux sur
        Montrond…
      </p>

      <h2>Albiez-le-Jeune, die Nachbargemeinde</h2>
      <p>
        Sie ist eine eigenständige Gemeinde, nordöstlich von Albiez-Montrond. Ihre beiden
        kleinen Schlepplifte wurden in den 1990er-Jahren stillgelegt, und kein Bus verbindet
        sie mit den Pisten: Zum Skifahren fährt man mit dem Auto hinauf nach Albiez-Montrond.
        Die beiden Dörfer teilen sich Feste wie{" "}
        <Link href="/de/guide/celti-cimes-festival-albiez">Celti&apos;Cimes</Link>. Vom Col du
        Mollard sieht man Albiez-le-Jeune unten liegen. Mit dem Rad ist die D80 über
        Albiez-le-Jeune der zweite Anstieg zum Pass (siehe{" "}
        <Link href="/de/guide/col-du-mollard-velo">der Col du Mollard mit dem Rad</Link>).
      </p>

      <h2>Wo liegt das Skigebiet?</h2>
      <p>
        Die Pisten starten an zwei Orten in Albiez-Montrond. Der erste ist der Chef-Lieu, wo
        der Sessellift Grand Loup beginnt. Der zweite ist Le Mollard, weiter oben in der Nähe
        des Passes, wo der Sessellift Les Échaux beginnt. Montrond liegt nicht im Skigebiet
        (siehe{" "}
        <Link href="/de/guide/domaine-skiable-albiez-secteur-mollard">
          das Skigebiet von Albiez
        </Link>
        ). Beide Gemeinden haben dieselbe Postleitzahl, 73300: Geben Sie ins Navi
        „Albiez-Montrond“ ein. Die Anfahrt nach Le Mollard steht in{" "}
        <Link href="/de/guide/venir-a-albiez-montrond">Anreise nach Albiez-Montrond</Link>.
      </p>
      <p>
        Während der Saison verbindet ein{" "}
        <a href={PROPERTY.links.skibus} target="_blank" rel="noopener noreferrer">
          kostenloser Skibus
        </a>{" "}
        täglich den unteren Ortsteil, den Chef-Lieu und Le Mollard. Von unserer Wohnung in Le
        Mollard brauchen Sie ihn zum Skifahren nicht: Die Pisten sind 250 m entfernt. Sehr
        praktisch ist er dagegen, um ins Kino und in den Festsaal zu kommen und die Abende des
        Animationsteams von Albiez zu genießen.
      </p>

      <h2>Und das Opinel-Messer?</h2>
      <p>
        Das Opinel-Messer stammt aus Albiez-le-Vieux. 1890 schmiedete der 18-jährige Joseph
        Opinel das erste in der Werkstatt seines Vaters, im Weiler Gevoudaz. Der Platz im
        Chef-Lieu trägt seinen Namen, und die rund 16 km lange Route Opinel verbindet ihn mit
        dem Opinel-Museum in Saint-Jean-de-Maurienne.
      </p>

      <h2>Wohnen in Albiez</h2>
      <p>
        Um ohne Auto Ski zu fahren: <Link href="/de">Unsere Wohnung</Link> liegt in Le
        Mollard, 250 m von den Pisten.
      </p>
    </>
  );
}
