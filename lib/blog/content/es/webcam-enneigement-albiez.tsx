import Link from "next/link";
import SnowForecast from "@/lib/blog/SnowForecast";
import WebcamEmbed from "@/lib/blog/WebcamEmbed";
import { LOCALE_META } from "@/lib/i18n/locales";
import { PROPERTY } from "@/lib/property";
import { formatPeriode, WINTER_OPENING } from "@/lib/seasons";

/* Fuentes: ver la versión francesa de este artículo. */
export default function Article() {
  const { du, au } = formatPeriode(LOCALE_META.es.bcp47, WINTER_OPENING.from, WINTER_OPENING.to);
  return (
    <>
      <p className="lead">
        ¿Hay nieve en Albiez? ¿Qué pistas están abiertas? ¿Nevará la semana que viene? Las
        respuestas están aquí, en directo: las dos webcams de la estación, su parte de nieve y
        la previsión de nieve que consultamos nosotros mismos antes de subir.
      </p>

      <h2>Las webcams de Albiez en directo</h2>
      <p>
        La primera filma desde la <strong>cima de Les Échaux</strong>, a 1790 m: es la llegada
        del telesilla de Les Échaux, que sale del pie de pistas de Le Mollard, el más cercano
        al apartamento. Lo que ve aquí es la nieve que esquiará al salir de casa.
      </p>
      <WebcamEmbed
        src={PROPERTY.links.webcam}
        locale="es"
        title="Webcam en directo en la cima de Les Échaux, Albiez-Montrond"
        caption="Cima de Les Échaux, 1790 m, llegada del telesilla más cercano al apartamento."
        openLabel="Abrir la webcam en grande"
      />
      <p>
        La segunda filma el otro pie de pistas de Albiez, en el pueblo (Chef-Lieu), de donde
        sale el telesilla del Grand Loup.
      </p>
      <WebcamEmbed
        src={PROPERTY.links.webcamFrontDeNeige}
        locale="es"
        title="Webcam en directo en el pie de pistas del Chef-Lieu, telesilla del Grand Loup, Albiez-Montrond"
        caption="Pie de pistas del Chef-Lieu, salida del telesilla del Grand Loup."
        openLabel="Abrir la webcam en grande"
      />
      <p>
        Las imágenes se actualizan solas. El reproductor guarda además un{" "}
        <strong>historial</strong> y permite <strong>comparar dos fechas</strong>: útil para
        ver qué ha dejado la nevada de la noche, o cómo era la misma semana el año pasado.
      </p>

      <h2>Altura de nieve y pistas abiertas: el parte de la estación</h2>
      <p>
        Para las cifras, la referencia es el{" "}
        <a href={`${PROPERTY.links.snowBulletin}&lang=es`} target="_blank" rel="noopener noreferrer">
          parte de nieve de la estación
        </a>
        , actualizado cada día durante la temporada. Indica:
      </p>
      <ul>
        <li>
          la <strong>altura de nieve</strong> en dos puntos, en el pueblo (Chef-Lieu) y en lo
          alto del dominio, en Les Aplanes, con la fecha de la última nevada;
        </li>
        <li>
          las <strong>pistas y remontes abiertos</strong>, uno por uno, y si están pisados;
        </li>
        <li>
          el <strong>riesgo de aludes</strong> del día, en la escala de 1 a 5;
        </li>
        <li>el estado de la carretera de Albiez.</li>
      </ul>
      <p>
        El dominio abre <strong>del {du} al {au}</strong>. Fuera de temporada, el parte
        conserva los últimos datos del invierno anterior: mire siempre la fecha de
        actualización antes de sacar conclusiones. Sobre el dominio en sí, vea{" "}
        <Link href="/es/guide/domaine-skiable-albiez-secteur-mollard">
          el dominio esquiable de Albiez
        </Link>
        .
      </p>

      <h2>Previsión de nieve a 6 días</h2>
      <p>
        Es la herramienta que usamos para saber si va a nevar: snow-forecast.com da la nieve
        y la lluvia previstas a seis días en tres altitudes del dominio (abajo, en medio y
        arriba de las pistas). Útil para elegir el mejor día de esquí de la semana, o para
        saber si harán falta las cadenas.
      </p>
      <SnowForecast
        locale="es"
        moreUrl={PROPERTY.links.snowForecast}
        labels={{
          altitude: "Altitud",
          legend: "❄ nieve prevista en cm · ☂ lluvia en mm",
          snow: "nieve",
          rain: "lluvia",
          loading: "Cargando la previsión…",
          error: "La previsión no se ha podido cargar ahora mismo: sigue disponible en snow-forecast.com, en el enlace de abajo.",
          credit: "Previsión de Open-Meteo",
          more: "Previsión detallada en snow-forecast.com",
        }}
      />

      <h2>Antes de ponerse en camino</h2>
      <p>
        Después de una nevada, el estado de las carreteras de Saboya se publica en{" "}
        <a href="https://www.savoie-route.fr" target="_blank" rel="noopener noreferrer">
          savoie-route.fr
        </a>
        . Del 1 de noviembre al 31 de marzo, los neumáticos de invierno o las cadenas son
        obligatorios: todo está explicado en{" "}
        <Link href="/es/guide/pneus-neige-chaines-albiez">
          subir a Albiez en invierno: neumáticos, cadenas y carretera
        </Link>
        .
      </p>
      <p>
        Fuera de pistas, con raquetas o esquí de travesía, lea el boletín de riesgo de aludes
        de Météo-France antes de salir (vea{" "}
        <Link href="/es/guide/raquettes-albiez">raquetas de nieve en Albiez</Link>).
      </p>

      <h2>Noticias de la nieve, día a día</h2>
      <p>
        El grupo de Facebook{" "}
        <a href={PROPERTY.links.facebookGroup} target="_blank" rel="noopener noreferrer">
          «Albiez ... vos plus beaux clichés !»
        </a>{" "}
        completa bien las webcams: vecinos y habituales publican allí sus fotos y el estado
        de la nieve y de los senderos, a menudo antes de que abran las pistas. Las
        publicaciones están en francés; las fotos hablan por sí solas.
      </p>

      <h2>¿Ya hay nieve? Solo falta elegir la semana</h2>
      <p>
        Para comparar las semanas del invierno, vea{" "}
        <Link href="/es/guide/quelle-semaine-skier-albiez">
          qué semana elegir para esquiar en Albiez
        </Link>
        . Las fechas aún libres están en el{" "}
        <Link href="/es/esqui#reserver">calendario del apartamento</Link>, a 250 m de las
        pistas.
      </p>
    </>
  );
}
