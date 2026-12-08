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

/* Traducido de la versión francesa validada (fuentes: lib/neighbour-resorts.ts). */

const L = "es";
const e = (v: number) => euro(L, v);
const n = (v: number) => num(L, v);
const d = (iso: string, year = true) => longDate(L, iso, year);

const TABLE: NeighbourTableLabels = {
  caption: `Forfaits de adulto de los dominios vecinos de Albiez, temporada ${SEASON_LABEL}`,
  domain: "Dominio",
  slopes: "Pistas",
  from: "Desde el apartamento",
  day: "1 día",
  sixDays: "6 días",
  walk: (m) => `a pie, ${m} m`,
  withSybelles: "Albiez + 1 día Sybelles",
  about: (min) => `unos ${min} min`,
  range: (a, b) => `${a} a ${b} min`,
  aboutHour: "alrededor de 1 h",
  via: (place) => `por ${place}`,
  highSeason: "temporada alta",
  approxNote: "Cifra citada habitualmente, no publicada por el dominio.",
  mobileHint: "Precio junto al nombre: forfait de 6 días para adulto.",
  pricesLink: "Tarifas del dominio",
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
        Albiez son {n(RESORT.slopesKm)} km de pistas y un forfait más barato que el de todos
        los grandes dominios vecinos. Estos están, como mucho, a una hora en coche: lo
        justo para cambiar de aires un día. Qué ofrecen, cuánto cuestan y la fórmula de la
        estación para esquiar un día en Les Sybelles.
      </p>

      <h2>Una semana en Albiez, un día en Les Sybelles</h2>
      <p>
        La estación de Albiez vende un forfait{" "}
        <strong>«5 días Albiez + 1 día Sybelles»</strong>: {e(ALBIEZ_PASS.withSybelles.adult)}{" "}
        para un adulto, {e(ALBIEZ_PASS.withSybelles.child)} para un niño y{" "}
        {e(ALBIEZ_PASS.withSybelles.senior)} para un sénior. Son{" "}
        {e(ALBIEZ_PASS.withSybelles.adult - ALBIEZ_PASS.sixDays)} más que los 6 días solo en
        Albiez ({e(ALBIEZ_PASS.sixDays)}).
      </p>
      <p>
        Con este forfait, el acceso a Les Sybelles se hace{" "}
        <strong>únicamente por Saint-Jean-d&apos;Arves</strong>, desde La Chal, a{" "}
        {n(LA_CHAL.roadKm)} km por carretera del apartamento, unos {LA_CHAL.minutes} min. Se
        compra en{" "}
        <a href={ALBIEZ_PASS.pricesUrl} target="_blank" rel="noopener noreferrer">
          la web de la estación
        </a>
        .
      </p>

      <h2>Los precios, uno al lado del otro</h2>
      <p>
        Tarifas públicas de adulto de la temporada {SEASON_LABEL}, consultadas el{" "}
        {d(PRICES_CHECKED_ON)} en las webs de las estaciones. Tiempos en coche desde el
        apartamento, sin nieve.
      </p>
      <NeighbourTable locale={L} labels={TABLE} />
      <p>
        Para una pareja, seis días de esquí cuestan {e(couple)} en Albiez y {e(coupleSyb)} en
        Les Sybelles: unos {e(Math.round((coupleSyb - couple) / 10) * 10)} de diferencia. Las
        tarifas de niños y séniores están en las webs de las estaciones.
      </p>

      <h2>Les Sybelles, el gran vecino</h2>
      <p>
        Les Sybelles une Saint-Sorlin-d&apos;Arves, Saint-Jean-d&apos;Arves, Le Corbier, La
        Toussuire, Saint-Colomban-des-Villards y Les Bottières. La entrada más cercana es
        Saint-Sorlin-d&apos;Arves, a unos {sybelles.minutes![0]} min por carretera (
        {n(sybelles.roadKm!)} km). Abre del {d(sybelles.opens!, false)} al{" "}
        {d(sybelles.closes!)}, frente al {d(ALBIEZ_PASS.opens, false)} al{" "}
        {d(ALBIEZ_PASS.closes, false)} en Albiez. Para aprovecharlo antes y después de la
        temporada de Albiez, ver{" "}
        <Link href="/es/guide/quelle-semaine-skier-albiez">
          qué semana elegir para esquiar en Albiez
        </Link>
        .
      </p>

      <h2>Les Karellis, la nieve en altura</h2>
      <p>
        A {karellis.minutes![0]} a {karellis.minutes![1]} min, al otro lado del valle de la
        Maurienne: {n(karellis.slopesKm!)} km de pistas entre {n(karellis.altitudeMin!)} y{" "}
        {n(karellis.altitudeMax!)} m, de ellas un 70 % aproximadamente por encima de los{" "}
        {n(2000)} m. Una estación sin coches, entre alerces. Es la más cercana a Albiez en
        precio: {e(karellis.day)} el día, {e(karellis.sixDays)} los 6 días. Abierta del{" "}
        {d(karellis.opens!, false)} al {d(karellis.closes!)}.
      </p>

      <h2>Valloire y Valmeinier</h2>
      <p>
        El dominio Galibier-Thabor, a alrededor de 1 h: {n(galibier.slopesKm!)} km de pistas,
        hasta {n(galibier.altitudeMax!)} m del lado de Valmeinier. {e(galibier.day)} el día.
      </p>

      <h2>Orelle, la puerta de Les 3 Vallées</h2>
      <p>
        En Orelle, a unos {vto.minutes![0]} min, una telecabina sube hasta el dominio de Val
        Thorens y, desde allí, a Les 3 Vallées, {n(troisV.slopesKm!)} km de pistas. En
        temporada alta, el día cuesta {e(vto.day)} en Val Thorens-Orelle y {e(troisV.day)} en
        Les 3 Vallées.
      </p>

      <h2>Saint-François-Longchamp</h2>
      <p>
        A alrededor de 1 h, Saint-François-Longchamp está unido a Valmorel: Le Grand Domaine,{" "}
        {n(grand.slopesKm!)} km de pistas, hasta {n(grand.altitudeMax!)} m. {e(grand.day)} el
        día.
      </p>

      <h2>En la carretera</h2>
      <p>
        Los tiempos son sin nieve; si nieva, cuente con más. Del 1 de noviembre al 31 de
        marzo, los neumáticos de invierno o las cadenas son obligatorios en los municipios de
        montaña de Saboya.
      </p>

      <h2>El campo base</h2>
      <p>
        El dominio de Albiez para la semana, un día en otro sitio para cambiar:{" "}
        <Link href="/es/esqui#reserver">el apartamento</Link> está a 250 m del pie de pistas de
        Le Mollard.
      </p>
    </>
  );
}
