import Link from "next/link";
import ArticleImage from "@/lib/blog/ArticleImage";
import { PROPERTY } from "@/lib/property";

/* Übersetzung des französischen Artikels — Quellen und Vorbehalte stehen dort. */
export default function Article() {
  return (
    <>
      <p className="lead">
        Am 29. November, drei Wochen vor der Öffnung des Skigebiets, hat ein Stammgast aus
        Albiez seine Schneeschuhe angeschnallt – für eine erste Runde bis zum Gipfel der
        Aplanes auf 2.100 m. Das Wetter schwankte zwischen Sonne und Wolken, und er maß
        rund <strong>60 cm Schnee oben an den Pisten</strong>.
      </p>

      <h2>Die Aplanes-Runde, in ersten Spuren</h2>
      <p>
        Aufstieg entlang des Schlepplifts der Aplanes vom Mollard aus, Ankunft am Gipfel auf
        2.100 m, dann zurück über die Piste, die am ehemaligen Sessellift der Teppes entlang
        führt. Vom Pistenzugang (1.619 m) aus sind das{" "}
        <strong>knapp 500 Höhenmeter</strong>: ein schöner, anstrengender Nachmittag in einer
        Kulisse, so großartig wie eh und je.
      </p>
      <p>
        Deutlich länger als die markierte Skitourenroute, die weit unterhalb endet (siehe{" "}
        <Link href="/de/guide/ski-de-randonnee-albiez-debutant">Skitouren in Albiez</Link>
        ).
      </p>

      <ArticleImage
        src="blog/lac-du-mollard-neige-novembre-2026-alain-bonnet.jpg"
        alt="Verschneiter Weg am Mollard-See, im Hintergrund die Aiguilles d'Arves"
        caption="Der Mollard-See und die Aiguilles d'Arves, Ende November 2026. Foto Alain Bonnet."
      />

      <h2>Was dieser Saisonbeginn verrät</h2>
      <p>
        60 cm oben Ende November sind eine gute Grundlage, aber noch keine Schneedecke für
        den ganzen Winter. Alles hängt von den nächsten drei Wochen ab: Die Kälte muss
        anhalten, und neue Schneefälle müssen die jetzige Schicht ergänzen. Das Skigebiet
        ist vom <strong>19. Dezember 2026 bis zum 21. März 2027</strong> geöffnet.
      </p>
      <p>
        Wer den Schnee von heute sehen will statt einer Zahl von letzter Woche: Die{" "}
        <a href={PROPERTY.links.webcam} target="_blank" rel="noopener noreferrer">
          Webcam oben an den Échaux
        </a>{" "}
        zeigt das Skigebiet live.
      </p>

      <ArticleImage
        src="blog/lac-du-mollard-reflets-novembre-2026-alain-bonnet.jpg"
        alt="Verschneite Berge spiegeln sich im Mollard-See"
        caption="Spiegelungen auf dem Mollard-See, Ende November 2026. Foto Alain Bonnet."
      />

      <h2>Vor der Öffnung: ein paar Vorsichtsmaßnahmen</h2>
      <ul>
        <li>
          <strong>Das Skigebiet ist geschlossen</strong>: Die Pisten sind weder präpariert
          noch markiert oder überwacht, und es werden keine vorbeugenden Lawinensprengungen
          durchgeführt.
        </li>
        <li>
          <strong>Die Pistenraupen beginnen, die Pisten vorzubereiten</strong>, manchmal an
          einem Windenseil gesichert. Nur bei Tageslicht aufsteigen und Abstand zu den
          Maschinen halten.
        </li>
        <li>
          Vor dem Aufbruch den <strong>Lawinenlagebericht</strong> (BRA) von Météo-France
          lesen.
        </li>
        <li>
          Markierte Routen und Schneeschuhverleih: siehe{" "}
          <Link href="/de/guide/raquettes-albiez">
            Schneeschuhwandern in Albiez-Montrond
          </Link>
          .
        </li>
      </ul>

      <h2>Den Schnee in Albiez Tag für Tag verfolgen</h2>
      <p>
        Dieser Artikel ist aus einem Beitrag der Facebook-Gruppe{" "}
        <a href={PROPERTY.links.facebookGroup} target="_blank" rel="noopener noreferrer">
          « Albiez ... vos plus beaux clichés ! »
        </a>{" "}
        (Albiez, eure schönsten Fotos) entstanden. Einheimische und Stammgäste teilen dort
        ihre Fotos und Neuigkeiten zu Schnee und Wegen, oft lange vor den offiziellen
        Berichten. Treten Sie bei, um Ihren Aufenthalt mit frischen Nachrichten aus den
        Bergen vorzubereiten.
      </p>

      <h2>Ab dem ersten Tag Ski fahren</h2>
      <p>
        Zur Wahl Ihrer Woche siehe{" "}
        <Link href="/de/guide/quelle-semaine-skier-albiez">
          welche Woche zum Skifahren in Albiez
        </Link>
        .
      </p>
      <p>
        Die noch freien Termine dieses Winters stehen im <Link href="/de/ski#reserver">Buchungskalender der Wohnung</Link>.
      </p>
    </>
  );
}
