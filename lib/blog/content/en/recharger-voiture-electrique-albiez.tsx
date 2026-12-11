import Link from "next/link";

export default function Article() {
  return (
    <>
      <p className="lead">
        Driving up to Albiez in an electric car? Know this before you set off: there is{" "}
        <strong>no car charging point in the village</strong>, and none at{" "}
        <Link href="/en">the apartment</Link>. The answer is on the way: charge in
        Saint-Jean-de-Maurienne, just before the climb, while you do the shopping.
      </p>

      <h2>Why charge in Saint-Jean, not later</h2>
      <p>
        Saint-Jean-de-Maurienne is where everyone leaves the A43; from there,{" "}
        <strong>18 km of mountain road</strong>, about 20 to 25 minutes, lead up to
        Albiez-Montrond, at 1,600 m. That is more than 1,000 m of climbing in one go, the
        most energy-hungry part of the trip.
      </p>
      <p>
        Once up there, there is nowhere left to charge: the charging point at the Sherpa
        shop, in Le Mollard, is for e-bikes, not cars, and the residence car park has no
        socket. For the week, the charge you get in Saint-Jean is the one that counts.
      </p>

      <h2>The two fast chargers in Saint-Jean-de-Maurienne</h2>
      <h3>The Tesla Supercharger, avenue d'Italie</h3>
      <p>
        <strong>8 chargers, up to 250 kW</strong>, in the car park of the Best Western
        hotel. They are open to Teslas <strong>and to other electric cars</strong> with a
        CCS plug: for other makes, you start and pay for the session in the Tesla app.
      </p>
      <div className="facts">
        <p>
          <strong>Address</strong>: 371 avenue d'Italie, 73300 Saint-Jean-de-Maurienne.
          Open 24/7.
        </p>
      </div>

      <h3>The fast charger at the Volkswagen dealership, avenue du 8 Mai 1945</h3>
      <p>
        <strong>Up to 224 kW on CCS</strong>, 3 charging points, open to all makes.
        Payment by bank card is advertised.
      </p>
      <div className="facts">
        <p>
          <strong>Address</strong>: 839 avenue du 8 Mai 1945, 73300
          Saint-Jean-de-Maurienne. Open 24/7.
        </p>
      </div>
      <p>
        As a back-up only: the Lidl car park, on the same avenue, also has two slow
        chargers (22 kW), far less useful for a charge before the climb.
      </p>

      <h2>Shopping while you charge</h2>
      <p>
        That is the whole point of these two addresses: they are right where you will do{" "}
        <Link href="/en/guide/faire-ses-courses-a-albiez">the big food shop</Link>, which
        is best done down in the valley anyway.
      </p>
      <p>
        <strong>From the Volkswagen charger</strong>, everything is within walking
        distance:
      </p>
      <ul>
        <li>
          <strong>Lidl</strong> about 250 m away, <strong>Carrefour Market</strong> about
          450 m away;
        </li>
        <li>
          two sports shops right next door, <strong>Intersport</strong> and{" "}
          <strong>Sport 2000</strong>, for forgotten gloves, goggles or a hat;
        </li>
        <li>
          two bakeries a few minutes away, and a McDonald's next door for children who are
          hungry after the drive.
        </li>
      </ul>
      <p>
        <strong>From the Supercharger</strong>, the hotel restaurant is on site and an
        Italian delicatessen is a stone's throw away; Carrefour Market is about 500 m away.
        For a full shop on foot while charging, the Volkswagen charger is the more
        convenient of the two.
      </p>
      <div className="facts">
        <p>
          <strong>Shop opening hours</strong> vary from day to day, especially on Sundays.
          Check them before you leave if you arrive on a Sunday.
        </p>
      </div>

      <h2>Tips for an electric car in the mountains</h2>
      <ul>
        <li>
          <strong>Arrive with a margin.</strong> Don't count on the last charger at the
          last minute: charge in Saint-Jean even if the battery looks enough for the climb.
        </li>
        <li>
          <strong>Cold reduces range.</strong> In winter the battery drains faster, and
          heating the cabin uses energy. Heated seats and steering wheel are more frugal
          than blowing hot air.
        </li>
        <li>
          <strong>A cold battery charges more slowly.</strong> If your car offers it, set
          the charger as your navigation destination: it will warm the battery on the way
          and charge faster when you arrive.
        </li>
        <li>
          <strong>The car spends the week outdoors, unplugged.</strong> In very cold
          weather a resting battery loses a little charge: keep a reserve for the way home.
        </li>
        <li>
          <strong>The descent charges you back.</strong> On the way home, the 18 km down to
          Saint-Jean recover energy under braking: the most frugal part of the journey.
        </li>
        <li>
          <strong>Tyres and chains</strong>: going electric changes nothing about mountain
          rules. Everything is in our article on{" "}
          <Link href="/en/guide/pneus-neige-chaines-albiez">winter tyres and chains</Link>.
        </li>
      </ul>
      <p>
        And if the battery runs low during your stay, Saint-Jean is 20 minutes away: a
        charge fits in with a shopping trip or an outing in the valley. For the rest of the
        journey, by car or by train, see our article on{" "}
        <Link href="/en/guide/venir-a-albiez-montrond">getting to Albiez-Montrond</Link>.
      </p>
    </>
  );
}
