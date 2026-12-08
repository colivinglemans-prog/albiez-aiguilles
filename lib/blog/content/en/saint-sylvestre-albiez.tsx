import Link from "next/link";
import { longDate, num } from "@/lib/neighbour-resorts";
import { TOURIST_OFFICE } from "@/lib/heritage";
import {
  ALBIEZ_NYE as A,
  CHRISTMAS_HOLIDAYS as HOL,
  C_SHOW_DATE,
  C_SHOW_START,
  NEW_YEAR_CHECKED_ON,
} from "@/lib/new-year";

/* Translated from the validated French version. Sources: see lib/new-year.ts. */

const L = "en";
const n = (v: number) => num(L, v);
const d = (iso: string, year = false) => longDate(L, iso, year);
const t = ([h, m]: readonly [number, number]) => {
  if (h === 0 && m === 0) return "midnight";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}${m ? `:${String(m).padStart(2, "0")}` : ""} ${h < 12 ? "am" : "pm"}`;
};

export default function Article() {
  return (
    <>
      <p className="lead">
        New Year&apos;s Eve 2026 falls on a Thursday. In Albiez, the evening takes place in the
        Chef-Lieu: a fire show, fireworks, then a ball from midnight, all free of charge. Here
        is the programme as published on {d(NEW_YEAR_CHECKED_ON, true)}, and how to organise
        your evening from Le Mollard.
      </p>

      <h2>31 December in Albiez</h2>
      <p>
        <strong>Le Before du Réveillon</strong>, Place Opinel, in the Chef-Lieu: a fire show
        with music at {t(A.fireShow)}, then fireworks at {t(A.fireworks)}. It is free.
      </p>
      <p>
        <strong>The New Year ball</strong> starts at {t(A.ball)}, in the Chef-Lieu, route du
        Mollard: free entry, bar on site (deposit on glasses). The venue and the closing time
        are not specified.
      </p>
      <p>
        Between the fireworks and the ball, there is the evening for your New Year&apos;s Eve
        dinner (see below). The Chef-Lieu is {n(A.chefLieuKm)} km from the apartment by road.
        No shuttle has been announced for the 31st (the Tuesday evening shuttle only serves the
        C&apos;Show): plan to take the car, equipped for snow, and a driver who stays sober.
      </p>

      <h2>New Year&apos;s Eve dinner at the apartment</h2>
      <p>
        No restaurant in Albiez had published a New Year&apos;s Eve menu in early December. The
        apartment is equipped for raclette and fondue:
      </p>
      <ul>
        <li>
          the Sherpa, on the Mollard snow front, prepares raclette and fondue to order (see{" "}
          <Link href="/en/guide/faire-ses-courses-a-albiez">grocery shopping in Albiez</Link>);
        </li>
        <li>
          for bread and pastries, the{" "}
          <Link href="/en/guide/boulangerie-moulin-valentin-albiez">
            Moulin Valentin bakery
          </Link>{" "}
          is in the Chef-Lieu: ask whether it takes orders for the 31st;
        </li>
        <li>
          L&apos;Amuse Gueule, a caterer on Place Opinel, sells takeaway food, by reservation:
          ask whether they are preparing a festive menu.
        </li>
      </ul>
      <p>
        For a restaurant, call them directly. Le Thé Lait Ski, on the snow front, opens in the
        evening from Tuesday to Friday by reservation, but has announced nothing for the 31st.
      </p>

      <h2>New Year week</h2>
      <p>
        On Tuesday {d(C_SHOW_DATE)}, from {t(C_SHOW_START)}, the{" "}
        <Link href="/en/guide/albiez-c-show">Albiez C&apos;Show</Link> takes place on the
        Mollard snow front, 250 m from the apartment: torchlight descent, snow groomer show,
        fireworks and mulled wine offered by the ESF. The other free events of the week are in{" "}
        <Link href="/en/guide/animations-gratuites-albiez-semaine">
          the free activities in Albiez
        </Link>
        . For 1 January, no event has been announced, and we could not find the lift opening
        hours: check them the day before.
      </p>

      <h2>Practical information</h2>
      <ul>
        <li>
          The Christmas school holidays run from {d(HOL.from, true)} to {d(HOL.to, true)}, in
          all zones: book ski lessons and equipment in advance (see{" "}
          <Link href="/en/guide/reserver-ski-esf-en-avance">booking the ESF in advance</Link>
          ).
        </li>
        <li>
          On the big departure days, the roads to the resorts are busy; winter tyres or snow
          chains are compulsory (see{" "}
          <Link href="/en/guide/pneus-neige-chaines-albiez">winter tyres and chains</Link>).
        </li>
        <li>
          Leave fireworks to the professionals: the Savoie prefecture restricted the sale and
          use of firecrackers and fireworks over the holidays by decree in December 2020 and
          2024; the 2026 decree had not been published in early December.
        </li>
        <li>
          Programmes can change: the tourist office can help on{" "}
          <a href={TOURIST_OFFICE.phoneHref}>{TOURIST_OFFICE.phoneIntl}</a>.
        </li>
      </ul>

      <h2>New Year in Le Mollard</h2>
      <p>
        From the apartment, the C&apos;Show is 250 m away and the New Year&apos;s Eve fireworks{" "}
        {n(A.chefLieuKm)} km away. For a stay this winter, or for next year&apos;s holidays, see{" "}
        <Link href="/en/ski#reserver">the apartment&apos;s calendar</Link>.
      </p>
    </>
  );
}
