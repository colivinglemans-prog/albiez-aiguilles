import Link from "next/link";
import SnowForecast, { type SnowForecastLabels } from "@/lib/blog/SnowForecast";
import StationBulletin, { type StationBulletinLabels } from "@/lib/blog/StationBulletin";
import WebcamEmbed from "@/lib/blog/WebcamEmbed";
import { LOCALE_META } from "@/lib/i18n/locales";
import { PROPERTY } from "@/lib/property";
import { formatPeriode, WINTER_OPENING } from "@/lib/seasons";

/* Fuentes: ver la versión francesa de este artículo. */
const MEDIODIA = {
  today: "Es de noche en Albiez: aquí está la vista de hoy a mediodía.",
  yesterday: "Todavía es de noche en Albiez: aquí está la vista de ayer a mediodía.",
};

const BULLETIN: StationBulletinLabels = {
  updated: "Parte de nieve de la estación actualizado el",
  depth: "Nieve en el suelo",
  lastSnowfall: "Última nevada",
  avalanche: "Riesgo de aludes",
  lifts: "Remontes abiertos",
  slopes: "Pistas abiertas",
  colors: { green: "verdes", blue: "azules", red: "rojas", black: "negras" },
  closed: "La estación está cerrada: las pistas y remontes abiertos aparecerán aquí en cuanto abra.",
  stale: "El parte de nieve de la estación aún no está actualizado para este invierno: la altura de nieve y las pistas abiertas aparecerán aquí en cuanto lo esté. Mientras tanto, las webcams de arriba muestran la nieve tal como está.",
  loading: "Leyendo el parte de nieve de la estación…",
  error: "El parte de nieve de la estación no se ha podido leer por ahora: sigue disponible en su web, en el enlace de abajo.",
  source: "Ver el parte de nieve completo de la estación",
};

const PREVISION: SnowForecastLabels = {
  altitude: "Altitud",
  legend: "❄ nieve prevista en cm · ☂ lluvia en mm",
  snow: "nieve",
  rain: "lluvia",
  loading: "Cargando la previsión…",
  error: "La previsión no se ha podido cargar por ahora: sigue disponible en snow-forecast.com, en el enlace de abajo.",
  credit: "Previsión de Open-Meteo",
  more: "Previsión detallada en snow-forecast.com",
};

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
        La primera graba desde lo <strong>alto de Les Échaux</strong>, a 1790 m: es la cima del
        telesilla de Les Échaux, que sale del pie de pistas de Le Mollard, el más cercano al
        apartamento. Lo que ve aquí es la nieve que esquiará nada más salir de casa. Incluso se
        distinguen la residencia Hameau des Aiguilles y el chalet del apartamento.
      </p>
      <WebcamEmbed
        src={PROPERTY.links.webcam}
        locale="es"
        title="Webcam en directo desde lo alto de Les Échaux, Albiez-Montrond"
        caption="Alto de Les Échaux, 1790 m, en la cima del telesilla más cercano al apartamento."
        middayLabels={MEDIODIA}
        liveLabel="Ver en directo"
      />
      <p>
        La segunda graba el otro pie de pistas de Albiez, en el Chef-Lieu (el pueblo
        principal), de donde sale el telesilla del Grand Loup.
      </p>
      <WebcamEmbed
        src={PROPERTY.links.webcamFrontDeNeige}
        locale="es"
        title="Webcam en directo del pie de pistas del Chef-Lieu, telesilla del Grand Loup, Albiez-Montrond"
        caption="Pie de pistas del Chef-Lieu, en la salida del telesilla del Grand Loup."
        middayLabels={MEDIODIA}
        liveLabel="Ver en directo"
      />
      <p>
        Las imágenes se actualizan solas. El reproductor guarda además un{" "}
        <strong>historial</strong> y permite <strong>comparar dos fechas</strong>: práctico
        para ver lo que dejó la nevada de la noche, o cómo estaba la misma semana el año
        pasado.
      </p>

      <h2>Altura de nieve y pistas abiertas</h2>
      <p>
        Las cifras del parte de nieve de la estación, actualizado cada día durante la
        temporada: la nieve en el Chef-Lieu y en lo alto del dominio, en Les Aplanes, la
        última nevada, el riesgo de aludes y las pistas y remontes abiertos.
      </p>
      <StationBulletin
        locale="es"
        sourceUrl={`${PROPERTY.links.snowBulletin}&lang=es`}
        labels={BULLETIN}
      />
      <p>
        El dominio abre <strong>del {du} al {au}</strong>. Mientras la estación no haya
        actualizado su parte de nieve para el invierno, no mostramos sus cifras: serían aún las
        del invierno pasado. Sobre
        el dominio en sí, ver{" "}
        <Link href="/es/guide/domaine-skiable-albiez-secteur-mollard">
          el dominio esquiable de Albiez
        </Link>
        .
      </p>

      <h2>Previsión de nieve a 6 días</h2>
      <p>
        La nieve prevista día a día abajo, en medio y arriba de las pistas. Útil para elegir
        el mejor día de esquí de la semana, o para saber si hará falta sacar las cadenas. Para
        el detalle hora a hora, consultamos también snow-forecast.com.
      </p>
      <SnowForecast locale="es" moreUrl={PROPERTY.links.snowForecast} labels={PREVISION} />

      <h2>Antes de ponerse en camino</h2>
      <p>
        Después de una nevada, el estado de las carreteras de Saboya se consulta en{" "}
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
        de Météo-France antes de salir (ver{" "}
        <Link href="/es/guide/raquettes-albiez">raquetas de nieve en Albiez</Link>).
      </p>

      <h2>Las noticias de la nieve, día a día</h2>
      <p>
        El grupo de Facebook{" "}
        <a href={PROPERTY.links.facebookGroup} target="_blank" rel="noopener noreferrer">
          «Albiez ... vos plus beaux clichés !»
        </a>{" "}
        completa bien las webcams: vecinos y habituales publican allí sus fotos y el estado de
        la nieve y de los senderos, a menudo antes de que abran las pistas. Las publicaciones
        están en francés, las fotos hablan por sí solas.
      </p>

      <h2>¿Ya hay nieve? Solo falta elegir la semana</h2>
      <p>
        Para comparar las semanas del invierno, ver{" "}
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
