import Link from "next/link";
import { PROPERTY } from "@/lib/property";

/* Sources: see the French version of this article. */
export default function Article() {
  return (
    <>
      <p className="lead">
        Three names for two municipalities, and a single ski resort. If you are unsure about
        Albiez-le-Vieux, Albiez-le-Jeune and Albiez-Montrond, here is who is who, and where the
        slopes are.
      </p>

      <h2>In short</h2>
      <ul>
        <li>
          <strong>Albiez-Montrond</strong>: the municipality and the ski resort. This is where
          you ski, and where our apartment is.
        </li>
        <li>
          <strong>Albiez-le-Vieux</strong>: the name of the municipality until 1972. It is
          still used for the Chef-Lieu, the heart of the village, where the town hall and the
          church stand.
        </li>
        <li>
          <strong>Albiez-le-Jeune</strong>: the neighbouring municipality, lower down, on the
          plateau overlooking Saint-Jean-de-Maurienne. 139 inhabitants in 2023. It is not
          linked to the ski area.
        </li>
      </ul>

      <h2>Albiez-le-Vieux became Albiez-Montrond in 1972</h2>
      <p>
        On 20 September 1972, Albiez-le-Vieux joined forces with its neighbour Montrond and
        took the name Albiez-Montrond. Montrond remained an associated municipality, with a
        deputy mayor. &quot;Albiez&quot; is thought to come from a Gallo-Roman estate,{" "}
        <em>Albiacum</em>, and &quot;Montrond&quot; from the Latin <em>mons rotundus</em>, the
        rounded mountain. As early as 1040, texts distinguish two Albiez:{" "}
        <em>Albieys vetulum</em>, the old one, and <em>Albieys juvenculum</em>, the young one.
      </p>
      <p>
        Today, Albiez-Montrond brings together a dozen villages and hamlets, from Gevoudaz,
        right at the bottom, to the Mollard, right at the top: the Chef-Lieu (also called le
        Plan), La Ville, the Collet hamlets, La Saussaz, la Villette, le Chalmieux, le Gouthier,
        les Rieux sur Montrond…
      </p>

      <h2>Albiez-le-Jeune, the neighbouring municipality</h2>
      <p>
        It is a municipality in its own right, north-east of Albiez-Montrond. Its two small
        drag lifts stopped in the 1990s, and no shuttle links it to the slopes: to ski, you
        drive up to Albiez-Montrond. The two villages share festivals, such as{" "}
        <Link href="/en/guide/celti-cimes-festival-albiez">Celti&apos;Cimes</Link>. From the
        Col du Mollard, you can see Albiez-le-Jeune below. By bike, the D80 through
        Albiez-le-Jeune is the other climb to the pass (see{" "}
        <Link href="/en/guide/col-du-mollard-velo">the Col du Mollard by bike</Link>).
      </p>

      <h2>Where is the ski resort?</h2>
      <p>
        The slopes start from two places in Albiez-Montrond. The first is the Chef-Lieu, where
        the Grand Loup chairlift starts. The second is the Mollard, higher up, near the pass,
        where the Échaux chairlift starts. Montrond is not on the ski area (see{" "}
        <Link href="/en/guide/domaine-skiable-albiez-secteur-mollard">
          the Albiez ski area
        </Link>
        ). Both municipalities share the same postcode, 73300: in your GPS, type
        &quot;Albiez-Montrond&quot;. Access to the Mollard is detailed in{" "}
        <Link href="/en/guide/venir-a-albiez-montrond">getting to Albiez-Montrond</Link>.
      </p>
      <p>
        During the season, a{" "}
        <a href={PROPERTY.links.skibus} target="_blank" rel="noopener noreferrer">
          free ski bus
        </a>{" "}
        runs every day between the bottom of the village, the Chef-Lieu and the Mollard. From
        our apartment, in the Mollard, you do not need it to ski: the slopes are 250 m away.
        It is, however, very handy to get to the cinema and the village hall, and enjoy the
        evenings put on by the Albiez entertainment team.
      </p>

      <h2>And the Opinel knife?</h2>
      <p>
        The Opinel knife was born in Albiez-le-Vieux. In 1890, Joseph Opinel, aged 18, forged
        the first one in his father&apos;s workshop, in the hamlet of Gevoudaz. The square in
        the Chef-Lieu bears his name, and the Opinel Road, about 16 km long, links it to the
        Opinel Museum in Saint-Jean-de-Maurienne.
      </p>

      <h2>Staying in Albiez</h2>
      <p>
        To ski without taking the car, <Link href="/en">our apartment</Link> is in the
        Mollard, 250 m from the slopes.
      </p>
    </>
  );
}
