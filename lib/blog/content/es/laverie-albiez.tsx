import Link from "next/link";
import { PROPERTY } from "@/lib/property";

export default function Article() {
  return (
    <>
      <p className="lead">
        En <Link href="/es">el apartamento</Link> no hay lavadora. En un fin de semana no
        importa; en verano, cuando se queda dos semanas, apetece hacer una colada a mitad de
        la estancia. Hay tres lavanderías de autoservicio a su alcance, y cada una se combina
        con una salida que hará de todos modos.
      </p>

      <h2>Las tres lavanderías más cercanas</h2>
      <h3>Saint-Jean-de-Maurienne, en el Carrefour Market</h3>
      <p>
        La más práctica: está <strong>abierta 24 h al día, 7 días a la semana</strong>, en
        el aparcamiento del supermercado donde se hace la compra grande. Las máquinas van de
        6 a 30 kg, el detergente está incluido y se paga en efectivo o con tarjeta.
      </p>
      <div className="facts">
        <p>
          <strong>Dónde</strong>: aparcamiento del Carrefour Market, chemin de Combe
          Paillarde, 73300 Saint-Jean-de-Maurienne, a 18 km de Albiez (de 20 a 25 min).
        </p>
      </div>

      <h3>Saint-Jean-de-Maurienne, en el centro</h3>
      <p>
        Place du Marché, <strong>de 7:00 a 21:30, todos los días</strong>. Mismo
        explotador que la del Carrefour, con una ventaja: la disponibilidad de las máquinas
        se consulta en línea antes de bajar.
      </p>
      <div className="facts">
        <p>
          <strong>Horarios y máquinas libres</strong>:{" "}
          <a href={PROPERTY.links.laundry} target="_blank" rel="noopener noreferrer">
            maurienne-laveries.com
          </a>
        </p>
      </div>

      <h3>Saint-Sorlin-d'Arves, al otro lado del col du Mollard</h3>
      <p>
        Al pie de la residencia L'Orée des Pistes,{" "}
        <strong>todo el año de 7:00 a 22:00</strong>, con 4 lavadoras y 2 secadoras.
        Atención: <strong>solo efectivo</strong>.
      </p>
      <div className="facts">
        <p>
          <strong>Dónde</strong>: Saint-Sorlin-d'Arves, a 12 km por el col du Mollard (de 15
          a 20 min), sin bajar al valle.{" "}
          <a
            href={PROPERTY.links.laundrySaintSorlin}
            target="_blank"
            rel="noopener noreferrer"
          >
            Página de la estación
          </a>
        </p>
      </div>

      <h2>Verano y temporada baja: la colada de mitad de estancia</h2>
      <p>
        Es el caso más habitual: dos semanas de vacaciones de verano, ropa de senderismo o
        de bicicleta que va rotando y una colada hacia la mitad de la estancia.
      </p>
      <p>
        <strong>El día de la compra, en Saint-Jean.</strong> Ponga la lavadora en el
        Carrefour Market, haga{" "}
        <Link href="/es/guide/faire-ses-courses-a-albiez">la compra</Link> durante el
        lavado y vuelva a subir con la ropa limpia. En temporada baja, la tienda Sherpa de
        Le Mollard está cerrada y se baja a Saint-Jean de todos modos: nuestro artículo{" "}
        <Link href="/es/guide/albiez-hors-saison">Albiez fuera de temporada</Link> indica lo
        que sigue abierto.
      </p>
      <p>
        <strong>Media jornada en Saint-Sorlin-d'Arves.</strong> Ponga la lavadora y pase el
        tiempo del lavado en el pueblo:
      </p>
      <ul>
        <li>
          la tienda de la{" "}
          <Link href="/es/guide/fromagerie-cooperative-beaufort-des-arves">
            quesería cooperativa del Beaufort des Arves
          </Link>
          , en el propio Saint-Sorlin;
        </li>
        <li>
          en temporada, la fiesta del pueblo (elaboración tradicional del Beaufort, trompas
          alpinas) y, el 15 de agosto, la fiesta de las asociaciones con sus fuegos
          artificiales: vea{" "}
          <Link href="/es/guide/fetes-vallee-des-arves">las fiestas del valle de las Arves</Link>
          ;
        </li>
        <li>
          la carretera del col de la Croix de Fer, que sale del pueblo: los senderistas
          encuentran los lagos junto al puerto, los ciclistas uno de los grandes puertos del{" "}
          <Link href="/es/guide/col-du-mollard-velo">circuito del Mollard</Link>.
        </li>
      </ul>

      <h2>En invierno</h2>
      <p>
        En una semana de esquí rara vez se hace la colada, pero valen las mismas dos
        opciones:
      </p>
      <ul>
        <li>
          <strong>En Saint-Jean</strong>, a la vez que la compra o la{" "}
          <Link href="/es/guide/recharger-voiture-electrique-albiez">
            recarga del coche eléctrico
          </Link>
          .
        </li>
        <li>
          <strong>En Saint-Sorlin</strong>, el día que vaya a esquiar a Les Sybelles:
          Saint-Sorlin es su puerta de entrada más cercana (vea{" "}
          <Link href="/es/guide/stations-voisines-albiez">las estaciones vecinas</Link>). La
          lavandería está en el camino, a la ida o a la vuelta.
        </li>
      </ul>

      <h2>Conviene saber</h2>
      <ul>
        <li>
          <strong>Lleve efectivo</strong> para Saint-Sorlin; en Saint-Jean se acepta
          tarjeta.
        </li>
        <li>
          <strong>Lea la etiqueta</strong> de la ropa técnica (esquí, bicicleta,
          senderismo): algunas prendas soportan mal la secadora.
        </li>
        <li>
          <strong>En Saint-Jean, las máquinas ponen el detergente</strong>; traiga el suyo
          si lo prefiere.
        </li>
      </ul>
    </>
  );
}
