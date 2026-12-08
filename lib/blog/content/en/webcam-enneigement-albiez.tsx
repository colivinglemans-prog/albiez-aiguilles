import Link from "next/link";
import SnowForecast, { type SnowForecastLabels } from "@/lib/blog/SnowForecast";
import StationBulletin, { type StationBulletinLabels } from "@/lib/blog/StationBulletin";
import WebcamEmbed from "@/lib/blog/WebcamEmbed";
import { LOCALE_META } from "@/lib/i18n/locales";
import { PROPERTY } from "@/lib/property";
import { formatPeriode, WINTER_OPENING } from "@/lib/seasons";

/* Sources: see the French version of this article. */
const MIDDAY = {
  today: "It is night in Albiez: here is today's view at noon.",
  yesterday: "It is still night in Albiez: here is yesterday's view at noon.",
};

const BULLETIN: StationBulletinLabels = {
  updated: "Resort snow report updated on",
  depth: "Snow on the ground",
  lastSnowfall: "Last snowfall",
  avalanche: "Avalanche risk",
  lifts: "Open lifts",
  slopes: "Open slopes",
  colors: { green: "green", blue: "blue", red: "red", black: "black" },
  closed: "The ski area is closed: open slopes and lifts will appear here as soon as it opens.",
  stale: "The resort's snow report has not been updated for this winter yet: snow depth and open slopes will appear here as soon as it is. In the meantime, the webcams above show the snow as it really is.",
  loading: "Reading the resort's snow report…",
  error: "The resort's snow report could not be read right now: it is still available on its website, through the link below.",
  source: "See the resort's full snow report",
};

const FORECAST: SnowForecastLabels = {
  altitude: "Altitude",
  legend: "❄ expected snow in cm · ☂ rain in mm",
  snow: "snow",
  rain: "rain",
  loading: "Loading the forecast…",
  error: "The forecast could not be loaded right now: it is still available on snow-forecast.com, through the link below.",
  credit: "Forecast by Open-Meteo",
  more: "Detailed forecast on snow-forecast.com",
};

export default function Article() {
  const { du, au } = formatPeriode(LOCALE_META.en.bcp47, WINTER_OPENING.from, WINTER_OPENING.to);
  return (
    <>
      <p className="lead">
        Is there snow in Albiez? Which slopes are open? Will it snow next week? The answers
        are right here, live: the resort&apos;s two webcams, its snow report and the snow
        forecast we check ourselves before driving up.
      </p>

      <h2>Albiez webcams, live</h2>
      <p>
        The first one films from the <strong>top of Les Échaux</strong>, at 1,790 m: the top
        of the Échaux chairlift, which leaves from the Le Mollard snow front, the closest lift
        to the apartment. What you see here is the snow you will ski when you step out of the
        door. You can even make out the Hameau des Aiguilles residence and the apartment&apos;s
        chalet.
      </p>
      <WebcamEmbed
        src={PROPERTY.links.webcam}
        locale="en"
        title="Live webcam at the top of Les Échaux, Albiez-Montrond"
        caption="Top of Les Échaux, 1,790 m, at the top of the chairlift closest to the apartment."
        middayLabels={MIDDAY}
        liveLabel="Watch live"
      />
      <p>
        The second one films Albiez&apos;s other snow front, in the Chef-Lieu (the main
        village), where the Grand Loup chairlift starts.
      </p>
      <WebcamEmbed
        src={PROPERTY.links.webcamFrontDeNeige}
        locale="en"
        title="Live webcam at the Chef-Lieu snow front, Grand Loup chairlift, Albiez-Montrond"
        caption="Chef-Lieu snow front, at the bottom of the Grand Loup chairlift."
        middayLabels={MIDDAY}
        liveLabel="Watch live"
      />
      <p>
        The pictures refresh on their own. The player also keeps a <strong>history</strong>{" "}
        and lets you <strong>compare two dates</strong>: handy to see what last night&apos;s
        snowfall left behind, or what the same week looked like last year.
      </p>

      <h2>Snow depth and open slopes</h2>
      <p>
        The figures from the resort&apos;s snow report, updated every day during the season:
        the snow in the Chef-Lieu and at the top of the ski area at Les Aplanes, the last
        snowfall, the avalanche risk, and the open slopes and lifts.
      </p>
      <StationBulletin
        locale="en"
        sourceUrl={`${PROPERTY.links.snowBulletin}&lang=en`}
        labels={BULLETIN}
      />
      <p>
        The ski area is open <strong>from {du} to {au}</strong>. Until the resort has updated
        its snow report for the winter, we do not show its figures: they would still be last
        winter&apos;s. For
        the ski area itself, see{" "}
        <Link href="/en/guide/domaine-skiable-albiez-secteur-mollard">
          the Albiez ski area
        </Link>
        .
      </p>

      <h2>6-day snow forecast</h2>
      <p>
        The snow expected day by day at the bottom, middle and top of the slopes. Useful to
        pick the best ski day of the week, or to know whether you will need the snow chains.
        For the hour-by-hour detail, we also check snow-forecast.com.
      </p>
      <SnowForecast locale="en" moreUrl={PROPERTY.links.snowForecast} labels={FORECAST} />

      <h2>Before you set off</h2>
      <p>
        After a snowfall, road conditions in Savoie are posted on{" "}
        <a href="https://www.savoie-route.fr" target="_blank" rel="noopener noreferrer">
          savoie-route.fr
        </a>
        . From 1 November to 31 March, winter tyres or snow chains are compulsory: everything
        is explained in{" "}
        <Link href="/en/guide/pneus-neige-chaines-albiez">
          driving up to Albiez in winter: tyres, chains and the road
        </Link>
        .
      </p>
      <p>
        Off the slopes, on snowshoes or touring skis, read Météo-France&apos;s avalanche
        bulletin before setting out (see{" "}
        <Link href="/en/guide/raquettes-albiez">snowshoeing in Albiez</Link>).
      </p>

      <h2>Snow news, day by day</h2>
      <p>
        The Facebook group{" "}
        <a href={PROPERTY.links.facebookGroup} target="_blank" rel="noopener noreferrer">
          &quot;Albiez ... vos plus beaux clichés !&quot;
        </a>{" "}
        is a good complement to the webcams: locals and regulars post their photos and the
        state of the snow and trails there, often before the slopes open. Posts are in
        French, the pictures speak for themselves.
      </p>

      <h2>The snow is here? Now pick your week</h2>
      <p>
        To compare the weeks of the winter, see{" "}
        <Link href="/en/guide/quelle-semaine-skier-albiez">
          which week to ski in Albiez
        </Link>
        . The dates still available are in the{" "}
        <Link href="/en/ski#reserver">apartment&apos;s calendar</Link>, 250 m from the
        slopes.
      </p>
    </>
  );
}
