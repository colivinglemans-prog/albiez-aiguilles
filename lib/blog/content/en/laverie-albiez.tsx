import Link from "next/link";
import { PROPERTY } from "@/lib/property";

export default function Article() {
  return (
    <>
      <p className="lead">
        There is no washing machine in{" "}
        <Link href="/en">the apartment</Link>. Over a weekend it hardly matters; in summer,
        when you stay for two weeks, you will want to do a wash halfway through. Three
        self-service laundrettes are within reach, and each one fits in with an outing you
        would make anyway.
      </p>

      <h2>The three nearest laundrettes</h2>
      <h3>Saint-Jean-de-Maurienne, at Carrefour Market</h3>
      <p>
        The most convenient: it is <strong>open 24/7</strong>, in the car park of the
        supermarket where you do the main shopping. Machines range from 6 to 30 kg,
        detergent is included, and you can pay by cash or card.
      </p>
      <div className="facts">
        <p>
          <strong>Where</strong>: Carrefour Market car park, chemin de Combe Paillarde,
          73300 Saint-Jean-de-Maurienne, 18 km from Albiez (20 to 25 min).
        </p>
      </div>

      <h3>Saint-Jean-de-Maurienne, in the town centre</h3>
      <p>
        Place du Marché, <strong>7 am to 9.30 pm, every day</strong>. Same operator as the
        Carrefour one, with one advantage: you can check which machines are free online
        before driving down.
      </p>
      <div className="facts">
        <p>
          <strong>Opening hours and free machines</strong>:{" "}
          <a href={PROPERTY.links.laundry} target="_blank" rel="noopener noreferrer">
            maurienne-laveries.com
          </a>
        </p>
      </div>

      <h3>Saint-Sorlin-d'Arves, on the other side of the col du Mollard</h3>
      <p>
        At the foot of the L'Orée des Pistes residence,{" "}
        <strong>all year round from 7 am to 10 pm</strong>, with 4 washers and 2 dryers.
        Note: <strong>cash only</strong>.
      </p>
      <div className="facts">
        <p>
          <strong>Where</strong>: Saint-Sorlin-d'Arves, 12 km via the col du Mollard (15 to
          20 min), without going back down to the valley.{" "}
          <a
            href={PROPERTY.links.laundrySaintSorlin}
            target="_blank"
            rel="noopener noreferrer"
          >
            Resort page
          </a>
        </p>
      </div>

      <h2>Summer and off-season: the mid-stay wash</h2>
      <p>
        This is the most common case: two weeks of summer holidays, hiking or cycling kit
        on rotation, and a wash to do around the middle of the stay.
      </p>
      <p>
        <strong>On shopping day, in Saint-Jean.</strong> Start the machine at Carrefour
        Market, do{" "}
        <Link href="/en/guide/faire-ses-courses-a-albiez">the shopping</Link> while it
        washes, and drive back up with clean laundry. Off-season, the Sherpa shop in Le
        Mollard is closed and you go down to Saint-Jean anyway: our article{" "}
        <Link href="/en/guide/albiez-hors-saison">Albiez off-season</Link> lists what stays
        open.
      </p>
      <p>
        <strong>Half a day in Saint-Sorlin-d'Arves.</strong> Start the machine and spend the
        washing time in the village:
      </p>
      <ul>
        <li>
          the shop of the{" "}
          <Link href="/en/guide/fromagerie-cooperative-beaufort-des-arves">
            Beaufort des Arves cooperative dairy
          </Link>
          , right in Saint-Sorlin;
        </li>
        <li>
          in season, the village festival (traditional Beaufort making, alphorns) and, on
          15 August, the associations&apos; festival and its fireworks: see{" "}
          <Link href="/en/guide/fetes-vallee-des-arves">the festivals of the Arves valley</Link>
          ;
        </li>
        <li>
          the col de la Croix de Fer road, which starts from the village: hikers find the
          lakes near the pass, cyclists one of the great climbs of the{" "}
          <Link href="/en/guide/col-du-mollard-velo">Mollard loop</Link>.
        </li>
      </ul>

      <h2>Winter</h2>
      <p>
        On a ski week, people rarely do a wash, but the same two options apply:
      </p>
      <ul>
        <li>
          <strong>In Saint-Jean</strong>, together with the shopping or{" "}
          <Link href="/en/guide/recharger-voiture-electrique-albiez">
            charging your electric car
          </Link>
          .
        </li>
        <li>
          <strong>In Saint-Sorlin</strong>, on the day you ski Les Sybelles: Saint-Sorlin is
          its nearest gateway (see{" "}
          <Link href="/en/guide/stations-voisines-albiez">the neighbouring resorts</Link>).
          The laundrette is on the way, there or back.
        </li>
      </ul>

      <h2>Good to know</h2>
      <ul>
        <li>
          <strong>Bring cash</strong> for Saint-Sorlin; in Saint-Jean, cards are accepted.
        </li>
        <li>
          <strong>Read the label</strong> on technical clothing (ski, cycling, hiking): some
          do not cope well with the dryer.
        </li>
        <li>
          <strong>In Saint-Jean, detergent is supplied</strong> by the machines; bring your
          own if you prefer.
        </li>
      </ul>
    </>
  );
}
