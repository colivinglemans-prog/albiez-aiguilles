import Link from "next/link";
import { PROPERTY } from "@/lib/property";

/* Fuentes: ver la versión francesa de este artículo. */
export default function Article() {
  return (
    <>
      <p className="lead">
        Un invierno puede empezar seco. En Albiez, un tercio de las pistas está equipado con
        nieve de cultivo: es lo que permite abrir cuando el cielo no ha acompañado. Dónde se
        produce, de dónde viene el agua, qué garantiza de verdad y cómo visitar la fábrica de
        nieve.
      </p>

      <h2>Un tercio de las pistas, las de abajo</h2>
      <p>
        Según{" "}
        <a href={PROPERTY.links.climSnowStudy} target="_blank" rel="noopener noreferrer">
          el estudio ClimSnow encargado por el municipio
        </a>{" "}
        en 2024, la nieve de cultivo cubre un tercio de la superficie de pistas. Equipa la
        parte baja del dominio: el pie de pistas de Le Mollard, las pistas que bajan de Le
        Mollard al Chef-Lieu y la parte baja del sector del Grand Loup, alrededor del
        Chef-Lieu. Son las zonas más expuestas a las subidas de temperatura. La parte alta del
        dominio, hacia Les Aplanes, depende de la nieve natural.
      </p>

      <h2>El agua viene del lago de Le Mollard</h2>
      <p>
        El lago de Le Mollard es artificial: es el embalse que alimenta los cañones de nieve.
        En verano, la gente se baña en él (ver{" "}
        <Link href="/es/guide/lac-du-mollard-baignade">el lago de Le Mollard</Link>). La
        producción consume de media unos 46 000 m³ de agua por temporada.
      </p>

      <h2>Cómo se fabrica la nieve</h2>
      <p>
        La nieve de cultivo es agua pulverizada en finas gotas en un aire lo bastante frío,
        que se congelan antes de tocar el suelo. Hace falta frío y poco viento. Los
        nivocultores aprovechan las noches frías desde noviembre para crear una capa de base
        antes de la apertura.
      </p>

      <h2>Visitar la fábrica de nieve</h2>
      <p>
        Todos los jueves del invierno a las 14 h, el dominio esquiable da a conocer el oficio
        de nivocultor en la fábrica de nieve del Plan d&apos;eau, 51 chemin du Loup, a pocos
        minutos a pie del apartamento. Es gratis, para grupos de 4 a 15 personas. La reserva es
        obligatoria en las taquillas de los remontes, antes del miércoles a mediodía (ver{" "}
        <a href={PROPERTY.links.snowFactoryVisit} target="_blank" rel="noopener noreferrer">
          la ficha de la visita
        </a>
        , en francés).
      </p>

      <h2>Lo que garantiza, y lo que no</h2>
      <p>
        En los inviernos con poca nieve de 1986 a 2015, se podía abrir el 83 % del dominio solo
        con nieve natural pisada, y el 89 % con nieve de cultivo. Hacia 2050, en el escenario
        más pesimista, sería todavía el 84 % con nieve de cultivo, pero las malas temporadas
        serían más frecuentes: 5 de cada 10 en lugar de 2 de cada 10. Las zonas más frágiles
        son las situadas por debajo de 1650 a 1700 m. Cuando falta nieve abajo, las clases de
        las dos escuelas ESF, la de Le Mollard y la del Chef-Lieu, pueden empezar en Le
        Mollard, más arriba.
      </p>

      <h2>Seguir la nieve antes de venir</h2>
      <p>
        Las webcams, la altura de nieve y las previsiones están en{" "}
        <Link href="/es/guide/webcam-enneigement-albiez">webcams y nieve</Link>.
      </p>

      <h2>Alojarse a pie de pistas</h2>
      <p>
        <Link href="/es/esqui#reserver">El apartamento</Link> está a 250 m del pie de pistas
        de Le Mollard.
      </p>
    </>
  );
}
