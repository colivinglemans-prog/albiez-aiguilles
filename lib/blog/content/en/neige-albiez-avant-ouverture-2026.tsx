import Link from "next/link";
import ArticleImage from "@/lib/blog/ArticleImage";
import { PROPERTY } from "@/lib/property";

/* Translation of the French article — sources and caveats are documented there. */
export default function Article() {
  return (
    <>
      <p className="lead">
        On 29 November, three weeks before the ski area opens, an Albiez regular put on his
        snowshoes for a first loop up to the top of les Aplanes, at 2,100 m. The weather
        wavered between sunshine and cloud, and he measured about{" "}
        <strong>60 cm of snow at the top of the slopes</strong>.
      </p>

      <h2>The Aplanes loop, on fresh tracks</h2>
      <p>
        Up along the Aplanes drag lift from the Mollard, to the summit at 2,100 m, then back
        down the slope that runs beside the old Teppes chairlift. From the foot of the slopes
        (1,619 m), that is <strong>nearly 500 m of ascent</strong>: a good afternoon's
        effort, in scenery as grand as ever.
      </p>
      <p>
        It is much longer than the waymarked ski touring route, which stops well below (see{" "}
        <Link href="/en/guide/ski-de-randonnee-albiez-debutant">ski touring in Albiez</Link>
        ).
      </p>

      <ArticleImage
        src="blog/lac-du-mollard-neige-novembre-2026-alain-bonnet.jpg"
        alt="Snowy path along the Mollard lake, with the Aiguilles d'Arves in the background"
        caption="The Mollard lake and the Aiguilles d'Arves, late November 2026. Photo Alain Bonnet."
      />

      <h2>What this early season tells us</h2>
      <p>
        60 cm at the top in late November is a good base, not yet a snowpack for the whole
        winter. What comes next depends on the next three weeks: the cold needs to hold and
        fresh snowfalls need to build on the current layer. The ski area opens from{" "}
        <strong>19 December 2026 to 21 March 2027</strong>.
      </p>
      <p>
        To see today's snow rather than last week's figure, the{" "}
        <a href={PROPERTY.links.webcam} target="_blank" rel="noopener noreferrer">
          webcam at the top of les Échaux
        </a>{" "}
        shows the ski area live.
      </p>

      <ArticleImage
        src="blog/lac-du-mollard-reflets-novembre-2026-alain-bonnet.jpg"
        alt="Snow-covered mountains reflected in the Mollard lake"
        caption="Reflections on the Mollard lake, late November 2026. Photo Alain Bonnet."
      />

      <h2>Before opening day, a few precautions</h2>
      <ul>
        <li>
          <strong>The ski area is closed</strong>: the slopes are not groomed, marked or
          patrolled, and no preventive avalanche control is carried out.
        </li>
        <li>
          <strong>The snow groomers are starting to prepare the slopes</strong>, sometimes
          held by a winch cable. Go up in daylight, and keep clear of the machines.
        </li>
        <li>
          Before setting off, read Météo-France's <strong>avalanche risk bulletin</strong>{" "}
          (BRA).
        </li>
        <li>
          For waymarked trails and snowshoe hire, see{" "}
          <Link href="/en/guide/raquettes-albiez">snowshoeing in Albiez-Montrond</Link>.
        </li>
      </ul>

      <h2>Follow the snow in Albiez day by day</h2>
      <p>
        This article started with a post in the Facebook group{" "}
        <a href={PROPERTY.links.facebookGroup} target="_blank" rel="noopener noreferrer">
          « Albiez ... vos plus beaux clichés ! »
        </a>{" "}
        (Albiez, your best shots). Locals and regulars share their photos and news of the
        snow and the trails there, often well ahead of the official bulletins. Join it to
        prepare your stay with fresh news from the mountain.
      </p>

      <h2>Come skiing from opening day</h2>
      <p>
        To choose your week, see{" "}
        <Link href="/en/guide/quelle-semaine-skier-albiez">
          which week to ski in Albiez
        </Link>
        .
      </p>
      <p>
        This winter's remaining free dates are shown in <Link href="/en/ski#reserver">the apartment's booking calendar</Link>.
      </p>
    </>
  );
}
