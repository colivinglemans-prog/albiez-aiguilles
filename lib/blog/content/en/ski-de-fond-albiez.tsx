import Link from "next/link";
import { SEASON_LABEL, euro, longDate, num } from "@/lib/neighbour-resorts";
import { MONTROND_SNOWSHOE, NORDIC, NORDIC_CHECKED_ON, NORDIC_RENTAL } from "@/lib/nordic-areas";

/* Translated from the validated French version (sources: lib/nordic-areas.ts). */

const L = "en";
const n = (v: number) => num(L, v);
const d = (iso: string, year = true) => longDate(L, iso, year);
const { saintSorlin: ss, karellis: ka, grandCoin: gc, bessans: be } = NORDIC;

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function Article() {
  return (
    <>
      <p className="lead">
        Albiez has no groomed cross-country ski trail. The tourist office itself recommends Le
        Grand Coin. But within an hour&apos;s drive or less, there is plenty to do, from a short
        skating session to the long loops of Les Karellis. Where to go, where to rent the
        equipment, and what you can do on the spot.
      </p>

      <h2>In Albiez: snowshoes rather than cross-country skis</h2>
      <p>
        The winter trails of Albiez are for snowshoes, notably the big outing to the Montrond
        plateau from Le Chalmieu ({n(MONTROND_SNOWSHOE.km)} km, {n(MONTROND_SNOWSHOE.climbM)} m
        of ascent, see <Link href="/en/guide/raquettes-albiez">snowshoeing in Albiez</Link>).
        They are not tracked for cross-country skiing. From the plateau, come back the same
        way: heading straight back down to the resort is strongly discouraged, as the area can
        be prone to avalanches.
      </p>
      <p>
        To rent cross-country skis without driving down to the valley, {NORDIC_RENTAL.name},{" "}
        {NORDIC_RENTAL.street} in Le Mollard, has them. Call to check availability:{" "}
        <a href={NORDIC_RENTAL.phoneHref}>{NORDIC_RENTAL.phoneIntl}</a>.
      </p>

      <h2>Saint-Sorlin-d&apos;Arves, the closest</h2>
      <p>
        {n(ss.roadKm)} km by road, about {ss.minutes} min.{" "}
        <a href={ss.url} {...ext}>
          The Les Îles nordic area
        </a>{" "}
        has about {n(ss.villageKm)} km of skating track near the village. Higher up, at{" "}
        {n(ss.highAltitude)} m, {ss.highLoops} skating loops start from the top of the Choseaux
        chairlift (check access conditions). Enough for a short outing, skating only.
      </p>

      <h2>Les Karellis, free of charge</h2>
      <p>
        {n(ka.roadKm)} km by road, {ka.minutes[0]} to {ka.minutes[1]} min, on the other side of
        the Maurienne valley.{" "}
        <a href={ka.url} {...ext}>
          {n(ka.slopesKm)} km of trails
        </a>
        , classic and skating, and access is free. Four loops, from the blue Belle Combe to the
        black Le Suiffet. It is the closest site for classic skiing.
      </p>

      <h2>Le Grand Coin, the tourist office&apos;s choice</h2>
      <p>
        {n(gc.roadKm)} km by road, about 1 h, starting from the col du Chaussy (via
        Saint-Jean-de-Maurienne and Montpascal).{" "}
        <a href={gc.url} {...ext}>
          {n(gc.slopesKm)} km of cross-country trails according to the tourist office
        </a>{" "}
        and {n(gc.snowshoeKm)} km of snowshoe routes, between {n(gc.altitudeMin)} and{" "}
        {n(gc.altitudeMax)} m. The site holds the Nordic France label. Opening planned on{" "}
        {d(gc.opens)}. The road between the col du Chaussy and the site&apos;s other entrance,
        at Bonvillard, is closed in winter: choose your entrance before you set off.
      </p>
      <p>
        A few dates: the Lapland Christmas (Noël lapon) on {d(gc.events.laponie)}, Les
        Hivernales on {d(gc.events.hivernales)}.
      </p>

      <h2>Bessans, for a full day</h2>
      <p>
        {n(be.roadKm)} km by road, about 1 h 30, so 3 h of driving there and back, in Haute
        Maurienne.{" "}
        <a href={be.url} {...ext}>
          About {n(be.slopesKm)} km of groomed trails
        </a>
        , skating and classic, between {n(be.altitudeMin)} and {n(be.altitudeMax)} m, and a
        biathlon stadium; laser shooting is open to everyone, by booking. One track made of
        snow stored from one winter to the next opens as early as {d(be.snowfarmingOpens)}; the
        rest of the area depends on snowfall. Season until {d(be.closes)}.
      </p>

      <h2>Prices</h2>
      <p>
        Les Karellis are free. For Le Grand Coin and Bessans, we could not find the{" "}
        {SEASON_LABEL} prices on {d(NORDIC_CHECKED_ON)}; as a guide, a day cost{" "}
        {euro(L, gc.lastSeasonDay)} and {euro(L, be.lastSeasonDay)} in 2025-2026. For
        Saint-Sorlin, ask on site. In every case, check opening and grooming on the day,
        especially at Le Grand Coin, which is lower.
      </p>

      <h2>On the road</h2>
      <p>
        Times are given for clear roads; in snowy weather, allow more. From 1 November to 31
        March, winter tyres or snow chains are compulsory in the mountain areas of Savoie.
      </p>

      <h2>Your base camp</h2>
      <p>
        Alpine skiing for the week, cross-country for a day:{" "}
        <Link href="/en/ski#reserver">the apartment</Link> is 250 m from the Mollard snow
        front. To compare the alpine ski areas, see{" "}
        <Link href="/en/guide/stations-voisines-albiez">our article on the neighbouring resorts</Link>.
      </p>
    </>
  );
}
