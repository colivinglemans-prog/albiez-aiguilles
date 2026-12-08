import Link from "next/link";
import ArticleImage from "@/lib/blog/ArticleImage";
import { euro, num } from "@/lib/neighbour-resorts";
import { PROPERTY } from "@/lib/property";
import {
  BAROQUE_ROUTES_URL,
  ECOMUSEUM,
  HERITAGE_ROAD_KM as KM,
  MOLLARD_CHAPEL_WALK_M,
  SAINT_NICOLAS_KEYHOLDER,
  RIVAL_LOOP,
  TOURIST_OFFICE,
} from "@/lib/heritage";

/* Aus der validierten französischen Fassung übersetzt. Quellen: siehe lib/heritage.ts. */

const L = "de";
const n = (v: number) => num(L, v);
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function Article() {
  return (
    <>
      <p className="lead">
        Zwei Kirchen, Kapellen in den Weilern und in Montrond ein barocker Altaraufsatz, der vor
        mehr als drei Jahrhunderten geschnitzt wurde. Das Kulturerbe von Albiez liegt wenige
        Autominuten von der Wohnung entfernt, und manches davon entdeckt man zu Fuß.
      </p>

      <h2>Die Kirche Saint-Michel im Chef-Lieu</h2>
      <p>
        Die Kirche des Chef-Lieu, des früheren Albiez-le-Vieux, liegt {n(KM.chefLieu)} km
        entfernt. Ihr Glockenturm aus Stein überragt das Dorf, in der Mitte des Fotos unten. Sie
        bewahrt eine <em>Himmelfahrt Mariens mit dem heiligen Michael und Maria Magdalena</em>,
        signiert G. Dufour und datiert 1674, seit 1991 als Denkmal geschützt.
      </p>
      <p>
        Laut der Website der Gemeinde ist sie täglich von 9 bis 19 Uhr für Besucher geöffnet.
        Die Place Opinel im Chef-Lieu erinnert daran, dass das Opinel-Messer in Albiez entstand
        (siehe{" "}
        <Link href="/de/guide/albiez-le-vieux-albiez-le-jeune-montrond">
          Albiez-le-Vieux, Albiez-le-Jeune, Montrond
        </Link>
        ).
      </p>
      <ArticleImage
        src="blog/chef-lieu-albiez-eglise-saint-michel.jpg"
        alt="Das Chef-Lieu von Albiez-Montrond im Frühling, überragt vom Glockenturm der Kirche Saint-Michel"
        caption="Das Chef-Lieu und der Glockenturm von Saint-Michel im Mai. Foto Florian Pépellin, CC BY-SA 4.0, Wikimedia Commons."
      />

      <h2>Die Kirche Saint-Nicolas in Montrond</h2>
      <p>
        Es ist die Kirche auf dem Titelfoto, am Fuß der Aiguilles d&apos;Arves, {n(KM.montrond)}{" "}
        km entfernt (etwa 10 Minuten). Eine Kirche ist in Montrond schon 1184 belegt; die
        heutige wurde ab 1674 neu errichtet, ihr Glockenturm stammt von 1861. Sie wurde von 1993
        bis 2002 restauriert und gehört zu den{" "}
        <a href={BAROQUE_ROUTES_URL} {...ext}>
          Chemins du baroque
        </a>
        , den Barockwegen Savoyens.
      </p>
      <p>
        Das Prunkstück ist der Hochaltar. Sein Retabel aus bemaltem und vergoldetem Holz, fast
        sechs Meter hoch, wurde 1688 von Claude Borrelin und Jean Symond geschnitzt; das Gemälde,{" "}
        <em>die Jungfrau mit dem heiligen Nikolaus und dem heiligen Bartholomäus</em>, stammt
        von Gabriel Dufour, 1690. Das Ensemble steht seit 1995 unter Denkmalschutz. Am
        Seitenaltar des heiligen Antonius trägt ein weiteres Gemälde die Signatur Jomard und das
        Jahr 1689.
      </p>
      <p>
        Saint-Nicolas ist nicht frei zugänglich. Im Sommer finden donnerstags Besichtigungen statt
        (2022 von 16 bis 18 Uhr); den Rest des Jahres wird sie laut Maurienne Tourisme auf
        Anfrage bei {SAINT_NICOLAS_KEYHOLDER.name} geöffnet:{" "}
        <a href={SAINT_NICOLAS_KEYHOLDER.phoneHref}>{SAINT_NICOLAS_KEYHOLDER.phoneIntl}</a>. Auch
        geschlossen lohnt sie den Abstecher, wegen ihrer Silhouette vor den Aiguilles.
      </p>

      <h2>Die Kapellen der Weiler</h2>
      <p>Mehrere Weiler haben ihre eigene Kapelle, und einige bergen geschützte Werke:</p>
      <ul>
        <li>
          <strong>Notre-Dame-de-Grâce</strong> in Le Collet d&apos;En-Bas ({n(KM.colletDEnBas)} km):
          seit 1988 das einzige denkmalgeschützte Gebäude der Gemeinde.
        </li>
        <li>
          <strong>Saint-Roch</strong> in Le Chalmieu ({n(KM.chalmieu)} km): zwei Madonnen mit
          Kind und ein Gemälde von Charles Favre aus dem Jahr 1732.
        </li>
        <li>
          <strong>Saint-Bernard-de-Menthon</strong> in La Villette, zwischen dem Chef-Lieu und
          Le Mollard: eine Madonna mit Kind aus dem 17. Jahrhundert.
        </li>
        <li>
          <strong>Die Kapelle von Le Mollard</strong>, der Unbefleckten Empfängnis geweiht, etwa{" "}
          {n(MOLLARD_CHAPEL_WALK_M)} m zu Fuß von der Wohnung, am Chemin de la Chapelle: ein
          heiliger Josef mit dem Kind aus dem 19. Jahrhundert.
        </li>
      </ul>
      <p>Die Kapellen sind nicht ständig geöffnet; sie säumen die Spaziergänge.</p>

      <h2>Das Ökomuseum von Le Mollard</h2>
      <p>
        In Le Mollard selbst, am Chemin de l&apos;Adret, erzählt das Ökomuseum „Le Temps
        d&apos;Antan“ von der Arbeit der Frauen in den Bergen zu Beginn des 20. Jahrhunderts:
        Küchengeräte, Trachten, Webstühle, Spielzeug, Möbel. Bei der Besichtigung lernt man
        außerdem, selbst Butter herzustellen.
      </p>
      <p>
        Im Sommer gibt es Führungen, donnerstags von {ECOMUSEUM.from} bis {ECOMUSEUM.to} Uhr,
        mit Reservierung (Zeiten der letzten Saisons); den Rest des Jahres ist eine Öffnung auf
        Anfrage möglich. Eintritt {euro(L, ECOMUSEUM.adult)}, {euro(L, ECOMUSEUM.child)} für
        Kinder unter {ECOMUSEUM.childUnder} Jahren, bar oder per Scheck. Reservierung:{" "}
        <a href={ECOMUSEUM.phoneHref}>{ECOMUSEUM.phoneIntl}</a>.
      </p>

      <h2>Zu Fuß: die Runde durch den Rival</h2>
      <p>
        Der Tour du Rival ist eine leichte Runde von {n(RIVAL_LOOP.km)} km (etwa{" "}
        {RIVAL_LOOP.hours} Std.). Er beginnt an der Place Opinel, wo der Backofen des Dorfes
        steht, durchquert den <Link href="/de/guide/foret-du-rival">Wald des Rival</Link>,
        führt über La Villette und an der Kapelle von Le Mollard vorbei und kehrt über den Pass
        zurück. Da er durch Le Mollard führt, können Sie ihn direkt von der Wohnung aus
        aufnehmen, ohne ins Chef-Lieu hinunterzufahren. Der Pfad zwischen La Villette und dem
        Col du Mollard war früher der Schulweg der Kinder.
      </p>

      <h2>Mit Führung</h2>
      <p>
        Die Stiftung FACIM organisiert Führungen durch die Barockkirchen Savoyens: In
        Saint-Nicolas fand am 19. September 2026 eine Führung zu den Tagen des offenen Denkmals
        statt. Für diesen Winter haben wir in Albiez keinen Termin gefunden; das Programm steht
        auf der Website der{" "}
        <a href={BAROQUE_ROUTES_URL} {...ext}>
          Chemins du baroque
        </a>
        . Yves Vionnet, Bergwanderführer in Albiez (
        <a href={PROPERTY.links.mountainGuide} {...ext}>
          Albiez Randonnée Patrimoine
        </a>
        ), bietet eine Tour „Kühe melken mit Schneeschuhen“ an, als Kulturerbe-Wanderung der
        FACIM ausgezeichnet.
      </p>

      <h2>Und Albiez-le-Jeune?</h2>
      <p>
        Die Nachbargemeinde, {n(KM.albiezLeJeune)} km entfernt, hat ihre Kirche Saint-Germain,
        1820 erbaut und von Maurienne Tourisme als erste Kirche im sardischen Klassizismus des
        Tals vorgestellt. 2023 verband ein Sommerrundgang die Kirchen der beiden Albiez:
        Saint-Germain, Saint-Michel und Saint-Nicolas.
      </p>

      <h2>Öffnungszeiten</h2>
      <p>
        Die veröffentlichten Zeiten sind mehrere Saisons alt. Für die Kapellen, den
        Kirchenrundgang und den Zustand der Wege im Winter rufen Sie vor der Abfahrt das
        Tourismusbüro an:{" "}
        <a href={TOURIST_OFFICE.phoneHref}>{TOURIST_OFFICE.phoneIntl}</a>.
      </p>

      <h2>Wohnen in Le Mollard</h2>
      <p>
        <Link href="/de">Unsere Wohnung</Link> liegt in Le Mollard, wie die Kapelle und das
        Ökomuseum, beide zu Fuß erreichbar. Im Winter passen Saint-Michel und die Außenansichten
        zwischen zwei Skitage; das Innere von Saint-Nicolas besichtigt man vor allem im Sommer.
      </p>
    </>
  );
}
