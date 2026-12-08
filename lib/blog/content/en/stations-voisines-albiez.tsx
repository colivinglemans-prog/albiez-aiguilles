import Link from "next/link";
import NeighbourTable, { type NeighbourTableLabels } from "@/lib/blog/NeighbourTable";
import {
  ALBIEZ_PASS,
  LA_CHAL,
  PRICES_CHECKED_ON,
  SEASON_LABEL,
  euro,
  longDate,
  neighbour,
  num,
} from "@/lib/neighbour-resorts";
import { RESORT } from "@/lib/property";

/* Translated from the validated French version (sources: lib/neighbour-resorts.ts). */

const L = "en";
const e = (v: number) => euro(L, v);
const n = (v: number) => num(L, v);
const d = (iso: string, year = true) => longDate(L, iso, year);

const TABLE: NeighbourTableLabels = {
  caption: `Adult lift passes of the ski areas near Albiez, ${SEASON_LABEL} season`,
  domain: "Ski area",
  slopes: "Pistes",
  from: "From the apartment",
  day: "1 day",
  sixDays: "6 days",
  walk: (m) => `on foot, ${m} m`,
  withSybelles: "Albiez + 1 day Sybelles",
  about: (min) => `about ${min} min`,
  range: (a, b) => `${a} to ${b} min`,
  aboutHour: "about 1 h",
  via: (place) => `via ${place}`,
  highSeason: "high season",
  approxNote: "Commonly quoted figure, not published by the ski area.",
  mobileHint: "Price next to the name: 6-day adult pass.",
  pricesLink: "The ski area's price list",
};

const karellis = neighbour("karellis");
const galibier = neighbour("galibierThabor");
const grand = neighbour("grandDomaine");
const sybelles = neighbour("sybelles");
const vto = neighbour("valThorensOrelle");
const troisV = neighbour("troisVallees");

export default function Article() {
  const couple = 2 * ALBIEZ_PASS.sixDays;
  const coupleSyb = 2 * sybelles.sixDays;
  return (
    <>
      <p className="lead">
        Albiez means {n(RESORT.slopesKm)} km of pistes, and a lift pass cheaper than that of
        any of the large neighbouring ski areas. They are an hour&apos;s drive away at most:
        enough for a change of scene for a day. What they offer, what they cost, and the
        resort&apos;s pass for skiing one day in Les Sybelles.
      </p>

      <h2>A week in Albiez, a day in Les Sybelles</h2>
      <p>
        The Albiez resort sells a <strong>&ldquo;5 days Albiez + 1 day Sybelles&rdquo;</strong>{" "}
        pass: {e(ALBIEZ_PASS.withSybelles.adult)} for an adult,{" "}
        {e(ALBIEZ_PASS.withSybelles.child)} for a child, {e(ALBIEZ_PASS.withSybelles.senior)}{" "}
        for a senior. That is {e(ALBIEZ_PASS.withSybelles.adult - ALBIEZ_PASS.sixDays)} more
        than 6 days in Albiez alone ({e(ALBIEZ_PASS.sixDays)}).
      </p>
      <p>
        With this pass, access to Les Sybelles is{" "}
        <strong>only through Saint-Jean-d&apos;Arves</strong>, from La Chal,{" "}
        {n(LA_CHAL.roadKm)} km by road from the apartment, about {LA_CHAL.minutes} min. It is
        sold on{" "}
        <a href={ALBIEZ_PASS.pricesUrl} target="_blank" rel="noopener noreferrer">
          the resort&apos;s website
        </a>
        .
      </p>

      <h2>Prices side by side</h2>
      <p>
        Public adult prices for the {SEASON_LABEL} season, checked on {d(PRICES_CHECKED_ON)}{" "}
        on the resorts&apos; websites. Driving times from the apartment, without snow.
      </p>
      <NeighbourTable locale={L} labels={TABLE} />
      <p>
        For a couple, six days of skiing cost {e(couple)} in Albiez and {e(coupleSyb)} in Les
        Sybelles: about {e(Math.round((coupleSyb - couple) / 10) * 10)} difference. Child and
        senior prices are on the resorts&apos; websites.
      </p>

      <h2>Les Sybelles, the big neighbour</h2>
      <p>
        Les Sybelles links Saint-Sorlin-d&apos;Arves, Saint-Jean-d&apos;Arves, Le Corbier, La
        Toussuire, Saint-Colomban-des-Villards and Les Bottières. The nearest way in is
        Saint-Sorlin-d&apos;Arves, about {sybelles.minutes![0]} min by road (
        {n(sybelles.roadKm!)} km). It is open from {d(sybelles.opens!, false)} to{" "}
        {d(sybelles.closes!)}, against {d(ALBIEZ_PASS.opens, false)} to{" "}
        {d(ALBIEZ_PASS.closes, false)} in Albiez. To make the most of it before and after the
        Albiez season, see{" "}
        <Link href="/en/guide/quelle-semaine-skier-albiez">which week to ski in Albiez</Link>.
      </p>

      <h2>Les Karellis, snow at altitude</h2>
      <p>
        {karellis.minutes![0]} to {karellis.minutes![1]} min away, on the other side of the
        Maurienne valley: {n(karellis.slopesKm!)} km of pistes between{" "}
        {n(karellis.altitudeMin!)} and {n(karellis.altitudeMax!)} m, about 70% of them above{" "}
        {n(2000)} m. A car-free resort among the larch trees. It is the closest to Albiez on
        price: {e(karellis.day)} a day, {e(karellis.sixDays)} for 6 days. Open from{" "}
        {d(karellis.opens!, false)} to {d(karellis.closes!)}.
      </p>

      <h2>Valloire and Valmeinier</h2>
      <p>
        The Galibier-Thabor ski area, about 1 h away: {n(galibier.slopesKm!)} km of pistes, up
        to {n(galibier.altitudeMax!)} m on the Valmeinier side. {e(galibier.day)} a day.
      </p>

      <h2>Orelle, the gateway to Les 3 Vallées</h2>
      <p>
        In Orelle, about {vto.minutes![0]} min away, a gondola climbs to the Val Thorens ski
        area, and from there to Les 3 Vallées, {n(troisV.slopesKm!)} km of pistes. In high
        season, a day costs {e(vto.day)} on Val Thorens-Orelle and {e(troisV.day)} on Les 3
        Vallées.
      </p>

      <h2>Saint-François-Longchamp</h2>
      <p>
        About 1 h away, Saint-François-Longchamp is linked to Valmorel: Le Grand Domaine,{" "}
        {n(grand.slopesKm!)} km of pistes, up to {n(grand.altitudeMax!)} m. {e(grand.day)} a
        day.
      </p>

      <h2>On the road</h2>
      <p>
        Times are given without snow; in snowy weather, allow more. From 1 November to 31
        March, winter tyres or snow chains are compulsory in the mountain areas of Savoie.
      </p>

      <h2>Your base camp</h2>
      <p>
        The Albiez ski area for the week, a day elsewhere for a change:{" "}
        <Link href="/en/ski#reserver">the apartment</Link> is 250 m from the Mollard snow
        front.
      </p>
    </>
  );
}
