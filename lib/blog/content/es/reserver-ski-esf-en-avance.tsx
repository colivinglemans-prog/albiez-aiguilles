import Link from "next/link";
import { PROPERTY } from "@/lib/property";

/*
 * Artículo de preparación: organiza cours-de-ski-esf-albiez, louer-ses-skis-a-albiez y
 * forfait-saison-albiez sin repetirlos. Fechas y nota de actualización en la versión
 * francesa.
 */
export default function Article() {
  return (
    <>
      <p className="lead">
        Una semana de esquí en Albiez se prepara con tres reservas: las clases, el material
        y el forfait. No se agotan al mismo ritmo. Hacerlas en el orden correcto es evitar
        la clase de última hora de la tarde, la cola de la primera mañana y la tarifa
        completa.
      </p>

      <h2>1. Las clases de la ESF, en cuanto tenga las fechas</h2>
      <p>
        Es la reserva que se llena más rápido. Durante las vacaciones escolares, no faltan
        tanto las plazas como los buenos horarios:{" "}
        <strong>las franjas de la mañana se agotan primero</strong>, y las del club
        Piou-Piou (desde los 3 años y medio) también, todavía más rápido en el Mollard que
        en el Chef-lieu. Las clases colectivas van de sábado a sábado; solo las clases
        particulares se reservan a la carta. Una clase de mañana con un niño descansado no
        vale lo mismo que una clase al final del día.
      </p>
      <p>
        La única trampa: elegir el <strong>punto de encuentro Mollard</strong>, el del
        acceso a pistas a 250 m del apartamento. El detalle de las fórmulas por edad está en
        nuestro artículo sobre las{" "}
        <Link href="/es/guide/cours-de-ski-esf-albiez">clases de la ESF de Albiez</Link>.
      </p>
      <p>
        ¿No queda sitio en el Mollard? Queda el{" "}
        <strong>punto de encuentro del Chef-lieu</strong>. Se puede ir en coche, pero para
        los niños que ya no son principiantes, lo más agradable es ir{" "}
        <strong>esquiando</strong>: se sube por el telesilla de Les Échaux, en el acceso a
        pistas del Mollard, y se baja hasta el punto de encuentro. Un calentamiento antes de
        la clase, y un descenso para esquiar con sus hijos. Solo hay que salir un poco antes
        del apartamento.
      </p>
      <p>
        Lo mismo para el <strong>cuidado de los más pequeños</strong>: guardería de la ESF,
        centro de ocio «Le Petit Montagnard» (4-12 años) durante las vacaciones, guardería
        «Le Chat Perché» (3 meses - 6 años). Las plazas también vuelan: resérvelas al mismo
        tiempo que las clases. El detalle está en{" "}
        <Link href="/es/guide/albiez-en-famille">Albiez en familia</Link>.
      </p>
      <p>
        La misma lógica vale para las actividades con franja horaria, como los{" "}
        <Link href="/es/guide/chiens-de-traineau-albiez">perros de trineo</Link> en La
        Toussuire: se
        encajan alrededor de las clases, así que justo después.
      </p>

      <h2>2. El material, en línea, unas semanas antes</h2>
      <p>
        Las cuatro tiendas de alquiler de la estación — dos en el acceso a pistas del
        Mollard, a 250 m, y dos en el Chef-lieu — aplican un descuento a quien reserva en
        línea antes de llegar. El material no escasea tanto como las franjas de la ESF, pero
        reservar pronto tiene dos ventajas:
      </p>
      <ul>
        <li>
          <strong>el precio</strong>: la tarifa en línea es más baja que en el mostrador, y
          las tiendas de alquiler lanzan a menudo promociones en línea en otoño, reservadas
          a los clientes registrados: cree su cuenta en su web para recibirlas;
        </li>
        <li>
          <strong>el tiempo</strong>: en la tienda, solo queda probarse las botas y ajustar
          las fijaciones, unos veinte minutos.
        </li>
      </ul>
      <p>
        ¿Por qué después de las clases? Porque los horarios de la ESF deciden cuándo pasará
        por la tienda, y un niño inscrito en el Piou-Piou no necesita el mismo equipo que un
        adolescente en clase colectiva. Quién alquila qué, y dónde: vea{" "}
        <Link href="/es/guide/louer-ses-skis-a-albiez">alquilar esquís en Albiez</Link>.
      </p>

      <h2>3. El forfait, al final, pero no demasiado tarde</h2>
      <p>
        El forfait nunca se agota. Se puede dejar para el final, con dos excepciones que
        dependen de fechas:
      </p>
      <ul>
        <li>
          <strong>El forfait de temporada</strong> está a mitad de precio en línea hasta el{" "}
          <strong>2 de diciembre de 2026 a las 23:59</strong>. Solo sale a cuenta a partir de
          dos semanas de esquí en el invierno: si es su caso, es el que hay que comprar
          primero, incluso antes que las clases. El cálculo está en nuestro artículo{" "}
          <Link href="/es/guide/forfait-saison-albiez">
            cuándo sale a cuenta el forfait de temporada
          </Link>
          .
        </li>
        <li>
          <strong>El Pack Familia 6 días</strong> (dos adultos y dos jóvenes de 5 a 17 años)
          es más barato en línea si se compra como tarde tres días antes del primer día de
          esquí.
        </li>
      </ul>
      <p>
        Para lo demás, el forfait puede comprarse al mismo tiempo que las clases de la ESF,
        o en línea en la web de la estación. Prevea una foto de carné reciente por esquiador
        y un justificante de edad. Se recoge en la taquilla del Mollard, en el acceso a
        pistas, a 250 m del apartamento.
      </p>

      <h2>Lo que puede dejarse para el último momento</h2>
      <p>
        Fuera de las vacaciones escolares, sobre todo en enero, hay menos gente en las
        pistas y la presión baja. Las franjas de la mañana de la ESF siguen siendo lo que no
        hay que dejar para luego, pero el resto se decide con más libertad:
      </p>
      <ul>
        <li>
          <strong>el forfait</strong>: por días, día a día, según el tiempo;
        </li>
        <li>
          <strong>las clases para adultos</strong>, que pueden añadirse tras uno o dos días
          en las pistas, una vez medido el propio nivel;
        </li>
        <li>
          <strong>las salidas puntuales</strong>, como un día en Les Sybelles o una
          actividad fuera del esquí.
        </li>
      </ul>
      <p>
        El material también puede esperar, pero el descuento en línea exige reservar antes
        de llegar: incluso en enero, vale la pena hacerlo la semana anterior. Si todavía duda
        sobre la fecha de la estancia, vea{" "}
        <Link href="/es/guide/quelle-semaine-skier-albiez">
          qué semana elegir para esquiar en Albiez
        </Link>
        .
      </p>

      <div className="facts">
        <p>
          <strong>Nada más reservar el apartamento</strong>
          <br />
          — Clases de la ESF, punto de encuentro Mollard, franjas de la mañana:{" "}
          <a href={PROPERTY.links.esf} target="_blank" rel="noopener noreferrer">
            esfalbiez.fr
          </a>
          <br />
          — Perros de trineo u otra actividad con franja horaria, si le interesa
          <br />
          — Forfait de temporada, solo si esquía dos semanas o más en el invierno y antes del
          2 de diciembre de 2026
          <br />
          — Kit de bebé: avisar al anfitrión, si procede
        </p>
        <p>
          <strong>Un mes antes</strong>
          <br />
          — Material en línea, con los números de pie, tallas y pesos de cada uno a mano:{" "}
          <a href={PROPERTY.links.skiRental} target="_blank" rel="noopener noreferrer">
            Sport 2000 Aux Deux Frères
          </a>{" "}
          u otra tienda de alquiler de la estación
          <br />
          — Forfaits de la semana o Pack Familia en línea (como tarde tres días antes del
          primer día de esquí para el pack):{" "}
          <a href={PROPERTY.links.resort} target="_blank" rel="noopener noreferrer">
            station-albiez.com
          </a>
          <br />
          — Fotos de carné recientes y justificantes de edad para los forfaits
          <br />
          — Neumáticos de invierno o cadenas: obligatorios en Saboya del 1 de noviembre al 31
          de marzo (
          <Link href="/es/guide/pneus-neige-chaines-albiez">nuestro artículo</Link>)
        </p>
        <p>
          <strong>La víspera de la salida</strong>
          <br />
          — Confirmaciones de la ESF, el alquiler y los forfaits reunidas en un teléfono
          <br />
          — Nivel, peso y número de pie de cada uno anotados para el ajuste de las fijaciones
          <br />
          — Llegada al apartamento a partir de las 16 h: la tienda y la taquilla del Mollard
          están a 250 m
        </p>
      </div>

      <p>
        Vea también:{" "}
        <Link href="/es/guide/domaine-skiable-albiez-secteur-mollard">
          esquiar en Albiez desde el sector Le Mollard
        </Link>
        , <Link href="/es/guide/albiez-en-famille">Albiez-Montrond en familia</Link> y{" "}
        <Link href="/es/esqui">la página de invierno del alojamiento</Link>.
      </p>
    </>
  );
}
