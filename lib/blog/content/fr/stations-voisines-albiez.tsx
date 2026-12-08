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

/*
 * Sources : pages de tarifs officielles de chaque domaine (lib/neighbour-resorts.ts),
 * relevées le 8 décembre 2026 ; routes calculées depuis l'appartement, sans neige.
 * Relu par Fable le 2026-12-08, français validé par l'hôte en local.
 */

const L = "fr";
const e = (v: number) => euro(L, v);
const n = (v: number) => num(L, v);
const d = (iso: string, year = true) => longDate(L, iso, year);

const TABLE: NeighbourTableLabels = {
  caption: "Forfaits adultes des domaines voisins d'Albiez, saison 2026-2027",
  domain: "Domaine",
  slopes: "Pistes",
  from: "Depuis l'appartement",
  day: "Journée",
  sixDays: "6 jours",
  walk: (m) => `à pied, ${m} m`,
  withSybelles: "Albiez + 1 jour Sybelles",
  about: (min) => `environ ${min} min`,
  range: (a, b) => `${a} à ${b} min`,
  aboutHour: "environ 1 h",
  via: (place) => `par ${place}`,
  highSeason: "haute saison",
  approxNote: "Chiffre couramment cité, non publié par le domaine.",
  mobileHint: "Prix à droite du nom : forfait 6 jours adulte.",
  pricesLink: "Grille de tarifs du domaine",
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
        Albiez, c&apos;est {n(RESORT.slopesKm)} km de pistes, et un forfait moins cher que
        celui de tous les grands domaines voisins. Ceux-ci sont à une heure de route au
        plus : de quoi changer d&apos;air une journée. Ce qu&apos;ils offrent, combien ils
        coûtent, et la formule de la station pour skier un jour aux Sybelles.
      </p>

      <h2>Une semaine à Albiez, une journée aux Sybelles</h2>
      <p>
        La station d&apos;Albiez vend un forfait{" "}
        <strong>« 5 jours Albiez + 1 jour Sybelles »</strong> : {e(ALBIEZ_PASS.withSybelles.adult)}{" "}
        pour un adulte, {e(ALBIEZ_PASS.withSybelles.child)} pour un enfant,{" "}
        {e(ALBIEZ_PASS.withSybelles.senior)} pour un senior. C&apos;est{" "}
        {e(ALBIEZ_PASS.withSybelles.adult - ALBIEZ_PASS.sixDays)} de plus que les 6 jours à
        Albiez seul ({e(ALBIEZ_PASS.sixDays)}).
      </p>
      <p>
        Avec ce forfait, l&apos;accès aux Sybelles se fait{" "}
        <strong>uniquement par Saint-Jean-d&apos;Arves</strong>, au départ de La Chal, à{" "}
        {n(LA_CHAL.roadKm)} km de route de l&apos;appartement, environ {LA_CHAL.minutes} min.
        Il s&apos;achète sur{" "}
        <a href={ALBIEZ_PASS.pricesUrl} target="_blank" rel="noopener noreferrer">
          le site de la station
        </a>
        .
      </p>

      <h2>Les prix, côte à côte</h2>
      <p>
        Tarifs publics adultes de la saison {SEASON_LABEL}, relevés le {d(PRICES_CHECKED_ON)}{" "}
        sur les sites des stations. Temps de route depuis l&apos;appartement, sans neige.
      </p>
      <NeighbourTable locale={L} labels={TABLE} />
      <p>
        Pour un couple, six jours de ski coûtent {e(couple)} à Albiez, et {e(coupleSyb)} aux
        Sybelles : environ {e(Math.round((coupleSyb - couple) / 10) * 10)} d&apos;écart. Les
        tarifs enfants et seniors sont sur les sites des stations.
      </p>

      <h2>Les Sybelles, le grand voisin</h2>
      <p>
        Le domaine des Sybelles relie Saint-Sorlin-d&apos;Arves, Saint-Jean-d&apos;Arves, Le
        Corbier, La Toussuire, Saint-Colomban-des-Villards et Les Bottières. L&apos;entrée la
        plus proche est Saint-Sorlin-d&apos;Arves, à environ {sybelles.minutes![0]} min de route
        ({n(sybelles.roadKm!)} km). Il est ouvert du {d(sybelles.opens!, false)} au{" "}
        {d(sybelles.closes!)}, contre du {d(ALBIEZ_PASS.opens, false)} au{" "}
        {d(ALBIEZ_PASS.closes, false)} à Albiez. Pour en profiter avant et après la saison
        d&apos;Albiez, voir{" "}
        <Link href="/fr/guide/quelle-semaine-skier-albiez">
          quelle semaine choisir pour skier à Albiez
        </Link>
        .
      </p>

      <h2>Les Karellis, la neige en altitude</h2>
      <p>
        À {karellis.minutes![0]} à {karellis.minutes![1]} min, de l&apos;autre côté de la
        vallée de la Maurienne : {n(karellis.slopesKm!)} km de pistes entre{" "}
        {n(karellis.altitudeMin!)} et {n(karellis.altitudeMax!)} m, dont environ 70 % au-dessus
        de 2 000 m. Une station sans voitures, au milieu des mélèzes. C&apos;est la plus proche
        d&apos;Albiez en prix : {e(karellis.day)} la journée, {e(karellis.sixDays)} les 6 jours.
        Ouverte du {d(karellis.opens!, false)} au {d(karellis.closes!)}.
      </p>

      <h2>Valloire et Valmeinier</h2>
      <p>
        Le domaine Galibier-Thabor, à environ 1 h : {n(galibier.slopesKm!)} km de pistes,
        jusqu&apos;à {n(galibier.altitudeMax!)} m côté Valmeinier. {e(galibier.day)} la journée.
      </p>

      <h2>Orelle, la porte des 3 Vallées</h2>
      <p>
        À Orelle, à environ {vto.minutes![0]} min, une télécabine monte jusqu&apos;au domaine
        de Val Thorens, et de là aux 3 Vallées, {n(troisV.slopesKm!)} km de pistes. En haute
        saison, la journée coûte {e(vto.day)} sur Val Thorens-Orelle et {e(troisV.day)} sur
        les 3 Vallées.
      </p>

      <h2>Saint-François-Longchamp</h2>
      <p>
        À environ 1 h, Saint-François-Longchamp est relié à Valmorel : le Grand Domaine,{" "}
        {n(grand.slopesKm!)} km de pistes, jusqu&apos;à {n(grand.altitudeMax!)} m.{" "}
        {e(grand.day)} la journée.
      </p>

      <h2>Sur la route</h2>
      <p>
        Les temps sont donnés sans neige ; par temps de neige, comptez davantage. Du 1
        <sup>er</sup> novembre au 31 mars, pneus hiver ou chaînes sont obligatoires dans les
        communes de montagne de Savoie.
      </p>

      <h2>Le camp de base</h2>
      <p>
        Le domaine d&apos;Albiez pour la semaine, une journée ailleurs pour changer :{" "}
        <Link href="/fr/ski#reserver">l&apos;appartement</Link> est à 250 m du front de neige
        du Mollard.
      </p>
    </>
  );
}
