import Link from "next/link";
import { PROPERTY } from "@/lib/property";

/* Sources: see the French version of this article. */
export default function Article() {
  return (
    <>
      <p className="lead">
        A winter can start dry. In Albiez, a third of the pistes are equipped for snowmaking:
        that is what lets the resort open when the sky has not delivered. Where the snow is
        made, where the water comes from, what it really guarantees, and how to visit the snow
        factory.
      </p>

      <h2>A third of the pistes, the lower ones</h2>
      <p>
        According to{" "}
        <a href={PROPERTY.links.climSnowStudy} target="_blank" rel="noopener noreferrer">
          the ClimSnow study commissioned by the municipality
        </a>{" "}
        in 2024, snowmaking covers a third of the piste area. It equips the lower part of the
        ski area: the Mollard snow front, the pistes running down from the Mollard to the
        Chef-Lieu, and the bottom of the Grand Loup sector, around the Chef-Lieu. These are the
        areas most exposed to mild spells. The top of the ski area, towards Les Aplanes, relies
        on natural snow.
      </p>

      <h2>The water comes from the Mollard lake</h2>
      <p>
        The Mollard lake is man-made: it is the reservoir that feeds the snow cannons. In
        summer, people swim in it (see{" "}
        <Link href="/en/guide/lac-du-mollard-baignade">the Mollard lake</Link>). Snowmaking
        uses about 46,000 m³ of water per season on average.
      </p>

      <h2>How the snow is made</h2>
      <p>
        Man-made snow is water sprayed as fine droplets into cold enough air, which freeze
        before they reach the ground. It takes cold and little wind. The snowmakers use the
        cold nights from November onwards to lay a base layer before the resort opens.
      </p>

      <h2>Visiting the snow factory</h2>
      <p>
        Every Thursday in winter at 2 pm, the ski area introduces the snowmaker&apos;s trade at
        the Plan d&apos;eau snow factory, 51 chemin du Loup, a few minutes&apos; walk from the
        apartment. It is free, for groups of 4 to 15 people. Booking is required at the ski
        lift ticket offices, before Wednesday noon (see{" "}
        <a href={PROPERTY.links.snowFactoryVisit} target="_blank" rel="noopener noreferrer">
          the visit page
        </a>
        , in French).
      </p>

      <h2>What it guarantees, and what it does not</h2>
      <p>
        In the low-snow winters from 1986 to 2015, 83% of the ski area could open on groomed
        natural snow alone, and 89% with snowmaking. Around 2050, in the most pessimistic
        scenario, it would still be 84% with snowmaking, but poor seasons would become more
        frequent: 5 in 10 instead of 2 in 10. The most fragile areas are those below 1,650 to
        1,700 m. When snow is short lower down, lessons from both ESF ski schools, the Mollard
        one and the Chef-Lieu one, can start in the Mollard, higher up.
      </p>

      <h2>Keeping an eye on the snow before you come</h2>
      <p>
        Webcams, snow depth and forecasts are in{" "}
        <Link href="/en/guide/webcam-enneigement-albiez">webcams and snow report</Link>.
      </p>

      <h2>Staying at the foot of the slopes</h2>
      <p>
        <Link href="/en/ski#reserver">The apartment</Link> is 250 m from the Mollard snow
        front.
      </p>
    </>
  );
}
