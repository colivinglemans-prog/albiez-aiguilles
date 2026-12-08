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

/* Translated from the validated French version. Sources: see lib/heritage.ts. */

const L = "en";
const n = (v: number) => num(L, v);
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function Article() {
  return (
    <>
      <p className="lead">
        Two churches, chapels in the hamlets, and in Montrond a Baroque altarpiece carved more
        than three centuries ago. The heritage of Albiez is a few minutes&apos; drive from the
        apartment, and part of it can be explored on foot.
      </p>

      <h2>Saint-Michel church, in the Chef-Lieu</h2>
      <p>
        The church of the Chef-Lieu, the former Albiez-le-Vieux, is {n(KM.chefLieu)} km away by
        road. Its stone bell tower towers over the village, in the middle of the photo below. It
        holds an <em>Assumption with Saint Michael and Saint Mary Magdalene</em>, signed
        G. Dufour and dated 1674, listed as a historic monument since 1991.
      </p>
      <p>
        According to the commune&apos;s website, it is open to the public every day, from 9 am
        to 7 pm. Place Opinel, in the Chef-Lieu, is a reminder that the Opinel knife was born in
        Albiez (see{" "}
        <Link href="/en/guide/albiez-le-vieux-albiez-le-jeune-montrond">
          Albiez-le-Vieux, Albiez-le-Jeune, Montrond
        </Link>
        ).
      </p>
      <ArticleImage
        src="blog/chef-lieu-albiez-eglise-saint-michel.jpg"
        alt="The Chef-Lieu of Albiez-Montrond in spring, overlooked by the bell tower of Saint-Michel church"
        caption="The Chef-Lieu and the bell tower of Saint-Michel, in May. Photo Florian Pépellin, CC BY-SA 4.0, Wikimedia Commons."
      />

      <h2>Saint-Nicolas church in Montrond</h2>
      <p>
        This is the church in the cover photo, at the foot of the Aiguilles d&apos;Arves,{" "}
        {n(KM.montrond)} km away (about 10 minutes). A church is recorded in Montrond as early as
        1184; the present one was rebuilt from 1674 onwards, and its bell tower dates from 1861.
        It was restored from 1993 to 2002 and is part of the{" "}
        <a href={BAROQUE_ROUTES_URL} {...ext}>
          Chemins du baroque
        </a>
        , the Baroque routes of Savoie.
      </p>
      <p>
        The centrepiece is the high altar. Its painted and gilded wooden altarpiece, nearly six
        metres high, was carved in 1688 by Claude Borrelin and Jean Symond; the painting,{" "}
        <em>the Virgin with Saint Nicholas and Saint Bartholomew</em>, is by Gabriel Dufour, in
        1690. The whole is listed as a historic monument (classé) since 1995. On the side altar
        of Saint Anthony, another painting is signed Jomard, in 1689.
      </p>
      <p>
        Saint-Nicolas is not open freely. In summer, visits take place on Thursdays (in 2022,
        from 4 to 6 pm); the rest of the year, Maurienne Tourisme indicates that it opens on
        request with {SAINT_NICOLAS_KEYHOLDER.name}:{" "}
        <a href={SAINT_NICOLAS_KEYHOLDER.phoneHref}>{SAINT_NICOLAS_KEYHOLDER.phoneIntl}</a>. Even
        closed, it is worth the trip for its outline against the Aiguilles.
      </p>

      <h2>The hamlet chapels</h2>
      <p>Several hamlets have their own chapel, and some house protected works:</p>
      <ul>
        <li>
          <strong>Notre-Dame-de-Grâce</strong>, in Le Collet d&apos;En-Bas ({n(KM.colletDEnBas)} km):
          the only building in the commune listed as a historic monument, since 1988.
        </li>
        <li>
          <strong>Saint-Roch</strong>, in Le Chalmieu ({n(KM.chalmieu)} km): two Virgins and
          Child and a painting by Charles Favre from 1732.
        </li>
        <li>
          <strong>Saint-Bernard-de-Menthon</strong>, in La Villette, between the Chef-Lieu and
          Le Mollard: a 17th-century Virgin and Child.
        </li>
        <li>
          <strong>The Mollard chapel</strong>, dedicated to the Immaculate Conception, about{" "}
          {n(MOLLARD_CHAPEL_WALK_M)} m on foot from the apartment, on chemin de la Chapelle: a
          19th-century Saint Joseph holding the Child.
        </li>
      </ul>
      <p>The chapels are not always open; they punctuate the walks.</p>

      <h2>The Mollard ecomuseum</h2>
      <p>
        In Le Mollard itself, on chemin de l&apos;Adret, the &quot;Le Temps d&apos;Antan&quot;
        ecomuseum tells the story of women&apos;s work in the mountains in the early 20th
        century: kitchen utensils, costumes, looms, toys, furniture. During the visit, you also
        learn to make your own butter.
      </p>
      <p>
        In summer, the visit is guided, on Thursdays from {ECOMUSEUM.from}:00 to{" "}
        {ECOMUSEUM.to}:00, by booking (hours of recent seasons); the rest of the year, it can
        open on request. Admission {euro(L, ECOMUSEUM.adult)}, {euro(L, ECOMUSEUM.child)} for
        under-{ECOMUSEUM.childUnder}s, in cash or by cheque. Bookings:{" "}
        <a href={ECOMUSEUM.phoneHref}>{ECOMUSEUM.phoneIntl}</a>.
      </p>

      <h2>On foot: the Rival loop</h2>
      <p>
        The Tour du Rival is an easy {n(RIVAL_LOOP.km)} km loop (about {RIVAL_LOOP.hours} hours).
        It starts from Place Opinel, where the village bread oven stands, crosses the{" "}
        <Link href="/en/guide/foret-du-rival">Rival forest</Link>, passes through La Villette
        and the Mollard chapel, and returns via the pass. As it goes through Le Mollard, you can
        join it from the apartment without going down to the Chef-Lieu. The path between La
        Villette and the col du Mollard was once the schoolchildren&apos;s path.
      </p>

      <h2>With a guide</h2>
      <p>
        The FACIM Foundation runs guided tours of the Baroque churches of Savoie: at
        Saint-Nicolas, a tour took place on 19 September 2026, for the European Heritage Days.
        We found no date in Albiez this winter; the programme is on the{" "}
        <a href={BAROQUE_ROUTES_URL} {...ext}>
          Chemins du baroque
        </a>{" "}
        website. Yves Vionnet, a mountain leader in Albiez (
        <a href={PROPERTY.links.mountainGuide} {...ext}>
          Albiez Randonnée Patrimoine
        </a>
        ), offers a &quot;cow milking on snowshoes&quot; outing, labelled as a FACIM heritage
        walk.
      </p>

      <h2>And Albiez-le-Jeune?</h2>
      <p>
        The neighbouring commune, {n(KM.albiezLeJeune)} km away, has its own Saint-Germain
        church, built in 1820 and presented by Maurienne Tourisme as the first church in the
        Sardinian neoclassical style in the valley. In 2023, a summer trail linked the churches
        of the two Albiez: Saint-Germain, Saint-Michel and Saint-Nicolas.
      </p>

      <h2>Opening times</h2>
      <p>
        The published hours date back several seasons. For the chapels, the church trail and
        the state of the paths in winter, call the tourist office before you set off:{" "}
        <a href={TOURIST_OFFICE.phoneHref}>{TOURIST_OFFICE.phoneIntl}</a>.
      </p>

      <h2>Staying in Le Mollard</h2>
      <p>
        <Link href="/en">Our apartment</Link> is in Le Mollard, like the chapel and the
        ecomuseum, both within walking distance. In winter, Saint-Michel and the exteriors fit
        in between two ski days; the interior of Saint-Nicolas is mostly visited in summer.
      </p>
    </>
  );
}
