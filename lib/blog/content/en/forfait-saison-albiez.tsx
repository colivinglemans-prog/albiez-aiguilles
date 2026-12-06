import Link from "next/link";
import { PROPERTY } from "@/lib/property";

/*
 * Translation of the French article (fr/forfait-saison-albiez.tsx), revised on
 * 6 December 2026 after the end of the half-price pre-sale (2 December): full price,
 * child season pass shown at €335.
 */
export default function Article() {
  return (
    <>
      <p className="lead">
        The Albiez season pass costs <strong>€497</strong> for an adult. The ski area is
        open from Saturday 19 December 2026 to Sunday 21 March 2027. The question is how
        many days it takes to pay off: the day and week passes give the answer.
      </p>

      <h2>2026-2027 season pass prices</h2>
      <ul>
        <li>
          <strong>Adult</strong> (12 to 64): <strong>€497</strong>
        </li>
        <li>
          <strong>Child</strong> (5 to 11): <strong>€335</strong>
        </li>
        <li>
          <strong>Senior</strong> (65 to 74): <strong>€457</strong>
        </li>
        <li>
          <strong>Under 5 and 75 and over</strong>: free pass, to be collected at the ticket
          office with proof of age
        </li>
      </ul>
      <p>
        Note: a 12-year-old already pays the adult price. This season, the resort also sold
        the season pass at half price in a pre-sale, until 2 December 2026: if the offer
        comes back in autumn 2027, the maths changes (see below).
      </p>

      <h2>What to compare it with</h2>
      <p>The passes worth comparing, at adult / child / senior rates:</p>
      <ul>
        <li>
          <strong>Day</strong>: €32.50 / €27.50 / €30
        </li>
        <li>
          <strong>6 days</strong>: €177 / €140 / €158
        </li>
        <li>
          <strong>8 days</strong>: €215 / €168 / €192
        </li>
        <li>
          <strong>Weekend</strong> (Saturday and Sunday): €40.50 / €36.50 / €38.50
        </li>
        <li>
          <strong>Saturday</strong>: €14 for everyone if bought online before 00:00 on
          Wednesday (so by Tuesday night at the latest), €16 otherwise
        </li>
      </ul>

      <h2>When it pays off</h2>
      <h3>It takes three weeks of skiing</h3>
      <p>
        At €497, the adult pass is worth a little more than <strong>fifteen days</strong> at
        the full day price. In practice:
      </p>
      <ul>
        <li>
          <strong>One week</strong> (6 days, €177): the season pass is not worth it.
        </li>
        <li>
          <strong>Two weeks</strong> (2 × 177 = €354): still not.
        </li>
        <li>
          <strong>Three weeks</strong> (3 × 177 = €531): the season pass saves €34 per
          adult.
        </li>
        <li>
          <strong>Weekends only</strong>: twelve weekends cost €486; it pays off from the
          thirteenth, out of the season's fourteen.
        </li>
      </ul>
      <p>
        Same logic for a child: €335 against €140 a week, so it pays off in the third week
        (€420). For a senior, €457 against €158, same conclusion (€474 for three weeks).
      </p>
      <h3>If the half-price pre-sale comes back</h3>
      <p>
        This season, until 2 December, the adult pass sold for €249. At that price, two
        weeks (€354) were enough to pay it off. If the resort repeats the offer in autumn
        2027, that is the time to buy it for anyone skiing two weeks or more in the winter.
      </p>
      <h3>When it is no use: one or two one-week stays</h3>
      <p>
        For <strong>a single stay</strong> of a week, or a little more, the season pass
        never pays off: eight days in a row cost €215 with the 8-day pass. Nor do two
        one-week stays in the winter. And for a few odd Saturdays, the €14 online Saturday
        pass beats everything else.
      </p>

      <h2>For a family</h2>
      <p>
        The resort offers a <strong>6-day Family Pack</strong> (two adults and two young
        people aged 5 to 17) at €604 online — when bought no later than three days before
        the first day of skiing — and €619 at the ticket office. That is what to compare
        with the season pass:
      </p>
      <ul>
        <li>
          Two adults and two children aged 5 to 11, on season passes: 2 × 497 + 2 × 335
          = <strong>€1,664</strong>.
        </li>
        <li>
          The same family on the Family Pack: €604 for one week, €1,208 for two,{" "}
          <strong>€1,812 for three</strong>.
        </li>
      </ul>
      <p>
        One or two weeks: the pack. Three weeks or more: the season pass, by a little under
        €150. With two teenagers aged 12 to 17, who count as adults for the season pass
        (4 × 497 = €1,988), the pack stays cheaper even over three weeks.
      </p>

      <h2>Before you order</h2>
      <ul>
        <li>
          A <strong>recent ID photo</strong> (no hat, no sunglasses) and{" "}
          <strong>proof of age</strong> are required when ordering, online or at the ticket
          office.
        </li>
        <li>
          The pass is on a hands-free card that can be topped up online. Collect it at the{" "}
          <strong>Chef-lieu</strong> or <strong>Mollard</strong> ticket office — the Mollard
          one is at the foot of the slopes, 250 m from the apartment.
        </li>
        <li>Carré Neige insurance is an optional extra in the basket.</li>
        <li>
          The resort's page puts an asterisk on "ski area" without saying what it covers.
          The season pass is valid on the Albiez ski area; for a day at{" "}
          <a href={PROPERTY.links.sybelles} target="_blank" rel="noopener noreferrer">
            Les Sybelles
          </a>
          , the resort sells a separate "5 days Albiez + 1 day Sybelles" pass (€200 adult, €166 child), with access via Saint-Jean-d'Arves.
        </li>
      </ul>
      <div className="facts">
        <p>
          <strong>Buy online</strong> —{" "}
          <a href={PROPERTY.links.resort} target="_blank" rel="noopener noreferrer">
            station-albiez.com
          </a>
          <br />
          The prices above are those shown by the resort on 6 December 2026: the amount in
          the basket is the one that counts.
        </p>
      </div>

      <p>
        See also:{" "}
        <Link href="/en/guide/domaine-skiable-albiez-secteur-mollard">
          skiing Albiez from the Mollard sector
        </Link>
        , <Link href="/en/guide/louer-ses-skis-a-albiez">hiring skis in Albiez</Link>,{" "}
        <Link href="/en/guide/cours-de-ski-esf-albiez">ESF ski lessons</Link> and{" "}
        <Link href="/en/ski">the winter page</Link>.
      </p>
    </>
  );
}
