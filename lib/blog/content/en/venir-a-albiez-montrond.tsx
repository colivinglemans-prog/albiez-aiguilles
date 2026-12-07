import Link from "next/link";
import { PROPERTY } from "@/lib/property";

/* Sources and verification dates: see the French version of this article. */
export default function Article() {
  return (
    <>
      <p className="lead">
        Albiez-Montrond lies 18 km from Saint-Jean-de-Maurienne, above the Maurienne valley.
        You can drive up on a road that is cleared of snow all winter, or come without a car
        by TGV and the S33 shuttle bus. Once you are here, everything is within walking
        distance.
      </p>

      <h2>By car</h2>
      <p>
        Take the A43 motorway, exit Saint-Jean-de-Maurienne, then the road up to Albiez,
        cleared of snow all winter. The times below assume no traffic: winter Saturdays make
        them noticeably longer.
      </p>
      <ul>
        <li>
          <strong>Saint-Jean-de-Maurienne</strong>: 18 km, about 20 to 25 min
        </li>
        <li>
          <strong>Chambéry</strong>: 90 km, about 1 h 15
        </li>
        <li>
          <strong>Grenoble</strong>: 120 km, about 1 h 30
        </li>
        <li>
          <strong>Turin</strong>: 150 km, about 2 h to 2 h 30 (Fréjus tunnel, toll)
        </li>
        <li>
          <strong>Geneva</strong>: 180 km, about 2 h 20
        </li>
        <li>
          <strong>Lyon</strong>: 190 km, about 2 h 20 to 2 h 30
        </li>
        <li>
          <strong>Paris</strong>: 660 km, about 7 h
        </li>
      </ul>
      <p>
        From 1 November to 31 March, winter tyres or snow chains are compulsory in Savoie.
        Everything is explained in our article{" "}
        <Link href="/en/guide/pneus-neige-chaines-albiez">
          Driving to Albiez in winter: tyres, chains, snow socks and road
        </Link>
        .
      </p>

      <h2>By train to Saint-Jean-de-Maurienne</h2>
      <p>
        The nearest station is <strong>Saint-Jean-de-Maurienne-Arvan</strong>, 18 km away. It
        is served by <strong>direct TGVs from Paris Gare de Lyon</strong> (about 3 h 40, a few
        trains a day) and by a direct train to Turin (1 h 56). For the last few kilometres,
        there are two options: the S33 shuttle bus or a taxi.
      </p>

      <h3>The S33 shuttle bus, from the valley to Albiez</h3>
      <p>
        The S33 line run by Cars Région links the Saint-Jean-de-Maurienne bus station, where
        it connects with the trains, to Albiez-Montrond. It crosses the village, then climbs
        to the Mollard. Get off at the <strong>Le Col du Mollard</strong> stop: it is 250 m
        from <Link href="/en">the apartment</Link>.
      </p>
      <p>
        It is an <strong>on-demand service</strong>: the bus only runs if someone has booked
        it. So you need to <strong>book at least 48 hours in advance</strong>, on
        +33 4 8000 7000 or on the Cars Région Savoie website. Luggage is included in the
        ticket price.
      </p>
      <ul>
        <li>
          <strong>Winter</strong>: the line runs from 19 December 2026 to 10 April 2027. The
          timetable for the season has not been published yet: it will be on the line&apos;s
          page, linked below.
        </li>
        <li>
          <strong>Summer</strong>: in 2026, the shuttle ran on Saturdays, from 4 July to
          29 August, with two trips up (leaving Saint-Jean at 12:05 and 16:10, a one-hour
          ride) and two trips down.
        </li>
      </ul>
      <p>Outside these two periods, the line does not run: only taxis go up to Albiez.</p>
      <p>
        Before booking your train, check that day&apos;s shuttle times: departures are few,
        and the bus times dictate when you need to be in Saint-Jean.
      </p>

      <div className="facts">
        <p>
          <strong>Fares</strong> (summer 2026): €12.50 one way, €21 return; €8.90 and €15 for
          under-26s; free for children under 2. 10% off when you buy online more than
          48 hours before departure.
        </p>
        <p>
          <strong>Timetables and booking</strong>:{" "}
          <a
            href="https://www.laregionvoustransporte.fr/cars-region/cars-region-de-la-savoie/ligne/s33-saint-jean-de-maurienne-albiez/"
            target="_blank"
            rel="noopener noreferrer"
          >
            S33 line Saint-Jean-de-Maurienne / Albiez
          </a>{" "}
          (in French) or on +33 4 8000 7000 (Monday to Saturday, 8 am to 7 pm).
        </p>
      </div>

      <h3>Taxi</h3>
      <p>
        If you arrive when the shuttle is not running, or travel as a group with plenty of
        luggage, a taxi takes 20 to 25 minutes from the station up to the Mollard. The tourist office lists <strong>Taxi La Rua</strong>, which handles transfers between the
        valley and Albiez (contact details on the page{" "}
        <a
          href="https://www.explore-maurienne.com/stations-villages/albiez-montrond/acces-et-informations-pratiques/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Accès et informations pratiques
        </a>
        , in French). Book ahead, especially on a winter Saturday.
      </p>

      <h2>By plane</h2>
      <p>
        The nearest airport is <strong>Chambéry-Savoie</strong>, about 1 h 30 by road.
        Grenoble-Isère and Lyon Saint-Exupéry are about 2 h to 2 h 15 away, Geneva and
        Turin-Caselle about 2 h 30.
      </p>

      <h2>Once you&apos;re here, you can walk everywhere</h2>
      <p>
        Once you reach the apartment, the car can stay parked all week. In winter, the snow
        front, the slopes, the French ski school (ESF), the ski rental shops and the
        supermarket are <strong>a 250 m walk away</strong>: you need no shuttle to ski.
        The free{" "}
        <a href={PROPERTY.links.skibus} target="_blank" rel="noopener noreferrer">
          ski bus
        </a>
        , which links the lower village, the Chef-Lieu and the Mollard, is handy for getting to
        the cinema and the village hall for the evenings run by the Albiez entertainment team.
        In summer, the
        Mollard lake is 350 m away and the riding centre 300 m.
      </p>
      <p>
        If you come by car, the residence car park is free, 50 m from the apartment,
        steps included: the path has around fifty of them up to the top floor, worth knowing if you have a pushchair or
        heavy suitcases. For what to buy before driving up, see{" "}
        <Link href="/en/guide/faire-ses-courses-a-albiez">groceries in Albiez</Link>.
      </p>
    </>
  );
}
