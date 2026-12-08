import Link from "next/link";
import { SEASON_LABEL, euro, longDate, num } from "@/lib/neighbour-resorts";
import { MONTROND_SNOWSHOE, NORDIC, NORDIC_CHECKED_ON, NORDIC_RENTAL } from "@/lib/nordic-areas";

/* Traducido de la versión francesa validada (fuentes: lib/nordic-areas.ts). */

const L = "es";
const n = (v: number) => num(L, v);
const d = (iso: string, year = true) => longDate(L, iso, year);
const { saintSorlin: ss, karellis: ka, grandCoin: gc, bessans: be } = NORDIC;

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function Article() {
  return (
    <>
      <p className="lead">
        Albiez no tiene ninguna pista de esquí de fondo pisada. La propia oficina de turismo
        aconseja Le Grand Coin. Pero a una hora en coche o menos hay mucho que hacer, desde una
        vuelta corta en skating hasta los grandes circuitos de Les Karellis. Adónde ir, dónde
        alquilar el material y qué se puede hacer allí.
      </p>

      <h2>En Albiez: raquetas mejor que fondo</h2>
      <p>
        Los senderos de invierno de Albiez se hacen con raquetas, en particular la gran salida
        hacia la meseta de Montrond desde Le Chalmieu ({n(MONTROND_SNOWSHOE.km)} km,{" "}
        {n(MONTROND_SNOWSHOE.climbM)} m de desnivel, ver{" "}
        <Link href="/es/guide/raquettes-albiez">raquetas en Albiez</Link>). No están trazados
        para el esquí de fondo. Desde la meseta, vuelva por el mismo camino: se desaconseja
        totalmente bajar directamente a la estación, porque la zona puede tener riesgo de aludes.
      </p>
      <p>
        Para alquilar esquís de fondo sin bajar al valle, {NORDIC_RENTAL.name},{" "}
        {NORDIC_RENTAL.street} en Le Mollard, los tiene. Llame para comprobar la
        disponibilidad: <a href={NORDIC_RENTAL.phoneHref}>{NORDIC_RENTAL.phoneIntl}</a>.
      </p>

      <h2>Saint-Sorlin-d&apos;Arves, el más cercano</h2>
      <p>
        A {n(ss.roadKm)} km por carretera, unos {ss.minutes} min.{" "}
        <a href={ss.url} {...ext}>
          El espacio nórdico de Les Îles
        </a>{" "}
        ofrece unos {n(ss.villageKm)} km de pista de skating cerca del pueblo. Más arriba, a{" "}
        {n(ss.highAltitude)} m, {ss.highLoops} circuitos de skating salen de la llegada del
        telesilla de Les Choseaux (condiciones de acceso por confirmar). Lo justo para una
        salida corta, solo en skating.
      </p>

      <h2>Les Karellis, gratis</h2>
      <p>
        A {n(ka.roadKm)} km por carretera, de {ka.minutes[0]} a {ka.minutes[1]} min, al otro
        lado del valle de la Maurienne.{" "}
        <a href={ka.url} {...ext}>
          {n(ka.slopesKm)} km de pistas
        </a>
        , en clásico y en skating, y el acceso es gratuito. Cuatro circuitos, del azul de Belle
        Combe al negro de Le Suiffet. Es el sitio más cercano para el estilo clásico.
      </p>

      <h2>Le Grand Coin, el consejo de la oficina de turismo</h2>
      <p>
        A {n(gc.roadKm)} km por carretera, alrededor de 1 h, desde el col du Chaussy (por
        Saint-Jean-de-Maurienne y Montpascal).{" "}
        <a href={gc.url} {...ext}>
          {n(gc.slopesKm)} km de pistas de esquí de fondo según la oficina de turismo
        </a>{" "}
        y {n(gc.snowshoeKm)} km de itinerarios de raquetas, entre {n(gc.altitudeMin)} y{" "}
        {n(gc.altitudeMax)} m. El sitio tiene el sello Nordic France. Apertura prevista el{" "}
        {d(gc.opens)}. La carretera entre el col du Chaussy y la otra entrada del sitio, en
        Bonvillard, está cerrada en invierno: elija su entrada antes de salir.
      </p>
      <p>
        Algunas citas: la Navidad lapona (Noël lapon) el {d(gc.events.laponie)}, Les
        Hivernales el {d(gc.events.hivernales)}.
      </p>

      <h2>Bessans, para un día entero</h2>
      <p>
        A {n(be.roadKm)} km por carretera, alrededor de 1 h 30, es decir, 3 h de coche ida y
        vuelta, en la Alta Maurienne.{" "}
        <a href={be.url} {...ext}>
          Unos {n(be.slopesKm)} km de pistas pisadas
        </a>
        , en skating y en clásico, entre {n(be.altitudeMin)} y {n(be.altitudeMax)} m, y un
        estadio de biatlón; el tiro con láser está abierto a todos, con reserva. Una pista de
        nieve guardada de un invierno a otro abre ya el {d(be.snowfarmingOpens)}; el resto del
        dominio depende de la nieve. Temporada hasta el {d(be.closes)}.
      </p>

      <h2>El precio</h2>
      <p>
        Les Karellis son gratuitas. Para Le Grand Coin y Bessans, no encontramos la tarifa de
        la temporada {SEASON_LABEL} a {d(NORDIC_CHECKED_ON)}; a título indicativo, el día costaba{" "}
        {euro(L, gc.lastSeasonDay)} y {euro(L, be.lastSeasonDay)} en 2025-2026. Para
        Saint-Sorlin, infórmese allí. En todo caso, compruebe la apertura y el pisado el mismo
        día, sobre todo en Le Grand Coin, que está más bajo.
      </p>

      <h2>En la carretera</h2>
      <p>
        Los tiempos son con la carretera despejada; si nieva, cuente con más. Del 1 de noviembre
        al 31 de marzo, los neumáticos de invierno o las cadenas son obligatorios en los
        municipios de montaña de Saboya.
      </p>

      <h2>El campo base</h2>
      <p>
        El esquí alpino para la semana, el fondo para un día:{" "}
        <Link href="/es/esqui#reserver">el apartamento</Link> está a 250 m del pie de pistas de
        Le Mollard. Para comparar los dominios alpinos, ver{" "}
        <Link href="/es/guide/stations-voisines-albiez">nuestro artículo sobre las estaciones vecinas</Link>.
      </p>
    </>
  );
}
