import Link from "next/link";
import SnowForecast from "@/lib/blog/SnowForecast";
import WebcamEmbed from "@/lib/blog/WebcamEmbed";
import { LOCALE_META } from "@/lib/i18n/locales";
import { PROPERTY } from "@/lib/property";
import { formatPeriode, WINTER_OPENING } from "@/lib/seasons";

/* Sources: see the French version of this article. */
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
        door.
      </p>
      <WebcamEmbed
        src={PROPERTY.links.webcam}
        locale="en"
        title="Live webcam at the top of Les Échaux, Albiez-Montrond"
        caption="Top of Les Échaux, 1,790 m, at the top of the chairlift closest to the apartment."
        openLabel="Open the webcam full size"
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
        openLabel="Open the webcam full size"
      />
      <p>
        The pictures refresh on their own. The player also keeps a <strong>history</strong>{" "}
        and lets you <strong>compare two dates</strong>: handy to see what last night&apos;s
        snowfall left behind, or what the same week looked like last year.
      </p>

      <h2>Snow depth and open slopes: the resort&apos;s snow report</h2>
      <p>
        For figures, the reference is the{" "}
        <a href={`${PROPERTY.links.snowBulletin}&lang=en`} target="_blank" rel="noopener noreferrer">
          resort&apos;s snow report
        </a>
        , updated every day during the season. It gives:
      </p>
      <ul>
        <li>
          the <strong>snow depth</strong> at two points, the Chef-Lieu and the top of the ski
          area at Les Aplanes, with the date of the last snowfall;
        </li>
        <li>
          the <strong>open slopes and lifts</strong>, one by one, and their grooming;
        </li>
        <li>
          the day&apos;s <strong>avalanche risk</strong>, on the 1 to 5 scale;
        </li>
        <li>the state of the road up to Albiez.</li>
      </ul>
      <p>
        The ski area is open <strong>from {du} to {au}</strong>. Out of season, the report
        keeps last winter&apos;s readings: always check its update date before drawing any
        conclusion. For the ski area itself, see{" "}
        <Link href="/en/guide/domaine-skiable-albiez-secteur-mollard">
          the Albiez ski area
        </Link>
        .
      </p>

      <h2>6-day snow forecast</h2>
      <p>
        This is the tool we use to know whether it will snow: snow-forecast.com gives the
        snow and rain expected over six days at three altitudes of the ski area (bottom,
        middle and top of the slopes). Useful to pick the best ski day of the week, or to
        know whether you will need the snow chains.
      </p>
      <SnowForecast
        locale="en"
        moreUrl={PROPERTY.links.snowForecast}
        labels={{
          altitude: "Altitude",
          legend: "❄ expected snow in cm · ☂ rain in mm",
          snow: "snow",
          rain: "rain",
          loading: "Loading the forecast…",
          error: "The forecast could not be loaded right now: it is still available on snow-forecast.com, through the link below.",
          credit: "Forecast by Open-Meteo",
          more: "Detailed forecast on snow-forecast.com",
        }}
      />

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
