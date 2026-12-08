import Link from "next/link";
import { SEASON_LABEL, euro, longDate, num } from "@/lib/neighbour-resorts";
import { MONTROND_SNOWSHOE, NORDIC, NORDIC_CHECKED_ON, NORDIC_RENTAL } from "@/lib/nordic-areas";

/*
 * Sources : lib/nordic-areas.ts (sites officiels, relevés le 8 décembre 2026). Albiez n'a
 * pas de piste de fond damée : l'office de tourisme renvoie au Grand Coin.
 * Relu par Fable le 2026-12-08.
 */

const L = "fr";
const n = (v: number) => num(L, v);
const d = (iso: string, year = true) => longDate(L, iso, year);
const { saintSorlin: ss, karellis: ka, grandCoin: gc, bessans: be } = NORDIC;

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function Article() {
  return (
    <>
      <p className="lead">
        Albiez n&apos;a pas de piste de ski de fond damée. L&apos;office de tourisme
        lui-même conseille le Grand Coin. Mais à une heure de route ou moins, il y a de quoi
        faire, du petit tour en skating aux grandes boucles des Karellis. Où aller, où louer
        le matériel, et ce que l&apos;on peut faire sur place.
      </p>

      <h2>À Albiez : la raquette plutôt que le fond</h2>
      <p>
        Les sentiers d&apos;hiver d&apos;Albiez se font en raquettes, notamment la grande
        sortie vers le plateau de Montrond depuis le Chalmieu ({n(MONTROND_SNOWSHOE.km)} km,{" "}
        {n(MONTROND_SNOWSHOE.climbM)} m de dénivelé, voir{" "}
        <Link href="/fr/guide/raquettes-albiez">les raquettes à Albiez</Link>). Ils ne sont pas
        tracés pour le ski de fond. Depuis le plateau, revenez par le même chemin : le retour
        direct vers la station est fortement déconseillé, le secteur pouvant être avalancheux.
      </p>
      <p>
        Pour louer des skis de fond sans redescendre dans la vallée, {NORDIC_RENTAL.name},{" "}
        {NORDIC_RENTAL.street} au Mollard, en propose. Appelez pour vérifier la disponibilité&nbsp;:{" "}
        <a href={NORDIC_RENTAL.phoneHref}>{NORDIC_RENTAL.phone}</a>.
      </p>

      <h2>Saint-Sorlin-d&apos;Arves, le plus proche</h2>
      <p>
        À {n(ss.roadKm)} km de route, environ {ss.minutes} min.{" "}
        <a href={ss.url} {...ext}>
          L&apos;espace nordique des Îles
        </a>{" "}
        propose environ {n(ss.villageKm)} km de piste de skating près du village. Plus haut, à{" "}
        {n(ss.highAltitude)} m, {ss.highLoops} boucles de skating partent du sommet du
        télésiège des Choseaux (conditions d&apos;accès à vérifier). De quoi faire une sortie
        courte, en skating uniquement.
      </p>

      <h2>Les Karellis, gratuites</h2>
      <p>
        À {n(ka.roadKm)} km de route, {ka.minutes[0]} à {ka.minutes[1]} min, de l&apos;autre
        côté de la vallée de la Maurienne.{" "}
        <a href={ka.url} {...ext}>
          {n(ka.slopesKm)} km de pistes
        </a>
        , en classique et en skating, et l&apos;accès est gratuit. Quatre boucles, de la bleue
        de Belle Combe à la noire du Suiffet. C&apos;est le site le plus proche pour le
        classique.
      </p>

      <h2>Le Grand Coin, le conseil de l&apos;office de tourisme</h2>
      <p>
        À {n(gc.roadKm)} km de route, environ 1 h, au départ du col du Chaussy (par
        Saint-Jean-de-Maurienne et Montpascal).{" "}
        <a href={gc.url} {...ext}>
          {n(gc.slopesKm)} km de pistes de ski de fond selon l&apos;office de tourisme
        </a>{" "}
        et {n(gc.snowshoeKm)} km d&apos;itinéraires de raquettes, entre {n(gc.altitudeMin)} et{" "}
        {n(gc.altitudeMax)} m. Le site est labellisé Nordic France. Ouverture prévue le{" "}
        {d(gc.opens)}. La route entre le col du Chaussy et l&apos;autre entrée du site, à
        Bonvillard, est fermée l&apos;hiver : choisissez votre entrée avant de partir.
      </p>
      <p>
        Quelques rendez-vous : le Noël lapon le {d(gc.events.laponie)}, Les Hivernales le{" "}
        {d(gc.events.hivernales)}.
      </p>

      <h2>Bessans, pour une journée entière</h2>
      <p>
        À {n(be.roadKm)} km de route, environ 1 h 30, soit 3 h de route aller-retour, en
        Haute Maurienne.{" "}
        <a href={be.url} {...ext}>
          Environ {n(be.slopesKm)} km de pistes damées
        </a>{" "}
        en skating et en classique, entre {n(be.altitudeMin)} et {n(be.altitudeMax)} m, et un
        stade de biathlon ; le tir au laser est ouvert à tous, sur réservation. Une piste en
        neige stockée d&apos;un hiver sur l&apos;autre ouvre dès le {d(be.snowfarmingOpens)} ;
        le reste du domaine suit l&apos;enneigement. Saison jusqu&apos;au {d(be.closes)}.
      </p>

      <h2>Le prix</h2>
      <p>
        Les Karellis sont gratuites. Pour le Grand Coin et Bessans, nous n&apos;avons pas
        trouvé le tarif {SEASON_LABEL} au{" "}
        {d(NORDIC_CHECKED_ON)} ; à titre indicatif, la journée coûtait {euro(L, gc.lastSeasonDay)}{" "}
        et {euro(L, be.lastSeasonDay)} en 2025-2026. Pour Saint-Sorlin, renseignez-vous sur
        place. Dans tous les cas, vérifiez l&apos;ouverture et le damage le jour même, surtout
        au Grand Coin, qui est plus bas.
      </p>

      <h2>Sur la route</h2>
      <p>
        Les temps sont donnés sur route dégagée ; par temps de neige, comptez davantage. Du 1
        <sup>er</sup> novembre au 31 mars, pneus hiver ou chaînes sont obligatoires dans les
        communes de montagne de Savoie.
      </p>

      <h2>Le camp de base</h2>
      <p>
        Le ski alpin pour la semaine, le fond pour une journée :{" "}
        <Link href="/fr/ski#reserver">l&apos;appartement</Link> est à 250 m du front de neige
        du Mollard. Pour comparer les domaines alpins, voir{" "}
        <Link href="/fr/guide/stations-voisines-albiez">l&apos;article sur les stations voisines</Link>.
      </p>
    </>
  );
}
