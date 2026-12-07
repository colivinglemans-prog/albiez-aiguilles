import Link from "next/link";
import { PROPERTY } from "@/lib/property";

/* Quellen: siehe die französische Fassung dieses Artikels. */
export default function Article() {
  return (
    <>
      <p className="lead">
        Ein Winter kann trocken beginnen. In Albiez ist ein Drittel der Pisten mit Beschneiung
        ausgestattet: Das erlaubt die Öffnung, wenn der Himmel nicht mitspielt. Wo der Schnee
        entsteht, woher das Wasser kommt, was er wirklich garantiert und wie man die
        Schneefabrik besichtigt.
      </p>

      <h2>Ein Drittel der Pisten, die unteren</h2>
      <p>
        Laut{" "}
        <a href={PROPERTY.links.climSnowStudy} target="_blank" rel="noopener noreferrer">
          der ClimSnow-Studie im Auftrag der Gemeinde
        </a>{" "}
        von 2024 deckt die Beschneiung ein Drittel der Pistenfläche ab. Sie liegt im unteren
        Teil des Skigebiets: an der Talstation Le Mollard, auf den Pisten von Le Mollard
        hinunter zum Chef-Lieu und im unteren Teil des Sektors Grand Loup rund um den
        Chef-Lieu. Das sind die Bereiche, die Tauwetter am stärksten ausgesetzt sind. Der obere
        Teil des Skigebiets, Richtung Les Aplanes, setzt auf Naturschnee.
      </p>

      <h2>Das Wasser kommt aus dem See von Le Mollard</h2>
      <p>
        Der See von Le Mollard ist künstlich angelegt: Er ist das Speicherbecken, das die
        Schneekanonen versorgt. Im Sommer wird darin gebadet (siehe{" "}
        <Link href="/de/guide/lac-du-mollard-baignade">der See von Le Mollard</Link>). Die
        Beschneiung verbraucht im Schnitt rund 46.000 m³ Wasser pro Saison.
      </p>

      <h2>Wie Schnee gemacht wird</h2>
      <p>
        Kunstschnee ist Wasser, das in feinen Tröpfchen in ausreichend kalte Luft gesprüht
        wird und gefriert, bevor es den Boden erreicht. Dafür braucht es Kälte und wenig Wind.
        Die Beschneier nutzen ab November die kalten Nächte, um vor der Öffnung eine
        Grundschicht anzulegen.
      </p>

      <h2>Die Schneefabrik besichtigen</h2>
      <p>
        Jeden Donnerstag im Winter um 14 Uhr stellt das Skigebiet in der Schneefabrik am Plan
        d&apos;eau, 51 chemin du Loup, wenige Gehminuten von der Wohnung, den Beruf des
        Beschneiers vor. Die Führung ist kostenlos, für Gruppen von 4 bis 15 Personen.
        Anmeldung ist Pflicht, an den Liftkassen, bis Mittwochmittag (siehe{" "}
        <a href={PROPERTY.links.snowFactoryVisit} target="_blank" rel="noopener noreferrer">
          die Seite der Führung
        </a>
        , auf Französisch).
      </p>

      <h2>Was sie garantiert und was nicht</h2>
      <p>
        In den schneearmen Wintern von 1986 bis 2015 ließen sich mit präpariertem Naturschnee
        allein 83 % des Skigebiets öffnen, mit Beschneiung 89 %. Um 2050 wären es im
        ungünstigsten Szenario mit Beschneiung noch 84 %, doch schlechte Saisons würden
        häufiger: 5 von 10 statt 2 von 10. Am empfindlichsten sind die Bereiche unter 1.650 bis
        1.700 m. Fehlt unten der Schnee, können die Kurse beider ESF-Skischulen, der von Le
        Mollard und der vom Chef-Lieu, in Le Mollard beginnen, das höher liegt.
      </p>

      <h2>Den Schnee vor der Anreise verfolgen</h2>
      <p>
        Webcams, Schneehöhe und Vorhersagen finden Sie unter{" "}
        <Link href="/de/guide/webcam-enneigement-albiez">Webcams und Schneebericht</Link>.
      </p>

      <h2>Wohnen am Pistenrand</h2>
      <p>
        <Link href="/de/ski#reserver">Die Wohnung</Link> liegt 250 m von der Talstation Le
        Mollard.
      </p>
    </>
  );
}
