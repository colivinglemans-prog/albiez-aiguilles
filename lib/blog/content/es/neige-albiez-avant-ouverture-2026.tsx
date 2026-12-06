import Link from "next/link";
import ArticleImage from "@/lib/blog/ArticleImage";
import { PROPERTY } from "@/lib/property";

/* Traducción del artículo francés — las fuentes y salvedades están documentadas allí. */
export default function Article() {
  return (
    <>
      <p className="lead">
        El 29 de noviembre, a tres semanas de la apertura de las pistas, un habitual de
        Albiez se calzó las raquetas para una primera vuelta hasta la cima de les Aplanes, a
        2 100 m. El tiempo dudaba entre sol y nubes, y midió unos{" "}
        <strong>60 cm de nieve en lo alto de las pistas</strong>.
      </p>

      <h2>La vuelta de les Aplanes, con las primeras huellas</h2>
      <p>
        Subida junto al telesquí de les Aplanes desde el Mollard, llegada a la cima a
        2 100 m y regreso por la pista que bordea el antiguo telesilla de les Teppes. Desde
        el acceso a pistas (1 619 m), son <strong>casi 500 m de desnivel</strong>: una buena
        tarde de esfuerzo, en un paisaje tan grandioso como siempre.
      </p>
      <p>
        Es bastante más largo que el itinerario balizado de esquí de travesía, que se
        detiene mucho más abajo (ver{" "}
        <Link href="/es/guide/ski-de-randonnee-albiez-debutant">
          el esquí de travesía en Albiez
        </Link>
        ).
      </p>

      <ArticleImage
        src="blog/lac-du-mollard-neige-novembre-2026-alain-bonnet.jpg"
        alt="Sendero nevado a orillas del lago del Mollard, con las Aiguilles d'Arves al fondo"
        caption="El lago del Mollard y las Aiguilles d'Arves, finales de noviembre de 2026. Foto Alain Bonnet."
      />

      <h2>Lo que dice este inicio de temporada</h2>
      <p>
        60 cm en lo alto a finales de noviembre es una buena base, pero todavía no un manto
        para todo el invierno. Lo que venga depende de las próximas tres semanas: que el frío
        se mantenga y que nuevas nevadas completen la capa actual. Las pistas abrirán del{" "}
        <strong>19 de diciembre de 2026 al 21 de marzo de 2027</strong>.
      </p>
      <p>
        Para ver la nieve del día en lugar de una cifra de la semana pasada, la{" "}
        <a href={PROPERTY.links.webcam} target="_blank" rel="noopener noreferrer">
          webcam de lo alto de les Échaux
        </a>{" "}
        muestra la estación en directo.
      </p>

      <ArticleImage
        src="blog/lac-du-mollard-reflets-novembre-2026-alain-bonnet.jpg"
        alt="Montañas nevadas reflejadas en el lago del Mollard"
        caption="Reflejos en el lago del Mollard, finales de noviembre de 2026. Foto Alain Bonnet."
      />

      <h2>Antes de la apertura, algunas precauciones</h2>
      <ul>
        <li>
          <strong>La estación está cerrada</strong>: las pistas no están pisadas, ni
          balizadas, ni vigiladas, y no se realiza ningún desencadenamiento preventivo de
          aludes.
        </li>
        <li>
          <strong>Las máquinas pisanieves empiezan a preparar las pistas</strong>, a veces
          sujetas por un cable de cabrestante. Se sube de día y se mantiene la distancia con
          las máquinas.
        </li>
        <li>
          Antes de salir, leer el <strong>boletín de riesgo de aludes</strong> (BRA) de
          Météo-France.
        </li>
        <li>
          Para itinerarios balizados y alquiler de raquetas, ver{" "}
          <Link href="/es/guide/raquettes-albiez">
            las raquetas de nieve en Albiez-Montrond
          </Link>
          .
        </li>
      </ul>

      <h2>Seguir la nieve de Albiez día a día</h2>
      <p>
        Este artículo nació de una publicación del grupo de Facebook{" "}
        <a href={PROPERTY.links.facebookGroup} target="_blank" rel="noopener noreferrer">
          « Albiez ... vos plus beaux clichés ! »
        </a>{" "}
        (Albiez, vuestras mejores fotos). Vecinos y habituales comparten allí sus fotos y el
        estado de la nieve y de los senderos, a menudo mucho antes que los boletines
        oficiales. Únase para preparar su estancia con noticias frescas de la montaña.
      </p>

      <h2>Venir a esquiar desde la apertura</h2>
      <p>
        Para elegir su semana, ver{" "}
        <Link href="/es/guide/quelle-semaine-skier-albiez">
          qué semana elegir para esquiar en Albiez
        </Link>
        .
      </p>
      <p>
        Las fechas que quedan libres este invierno aparecen en el <Link href="/es/esqui#reserver">calendario de reservas del apartamento</Link>.
      </p>
    </>
  );
}
