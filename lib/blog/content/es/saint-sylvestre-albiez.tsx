import Link from "next/link";
import { longDate, num } from "@/lib/neighbour-resorts";
import { TOURIST_OFFICE } from "@/lib/heritage";
import {
  ALBIEZ_NYE as A,
  CHRISTMAS_HOLIDAYS as HOL,
  C_SHOW_DATE,
  C_SHOW_START,
  NEW_YEAR_CHECKED_ON,
} from "@/lib/new-year";

/* Traducido de la versión francesa validada. Fuentes: ver lib/new-year.ts. */

const L = "es";
const n = (v: number) => num(L, v);
const d = (iso: string, year = false) => longDate(L, iso, year);
const t = ([h, m]: readonly [number, number]) =>
  h === 0 && m === 0 ? "medianoche" : `${h}:${String(m).padStart(2, "0")}`;

export default function Article() {
  return (
    <>
      <p className="lead">
        La Nochevieja de 2026 cae en jueves. En Albiez, la noche se celebra en el Chef-Lieu: un
        espectáculo de fuego, fuegos artificiales y luego un baile desde la medianoche, todo
        gratis. Este es el programa publicado a {d(NEW_YEAR_CHECKED_ON, true)}, y cómo
        organizarse desde Le Mollard.
      </p>

      <h2>El 31 de diciembre en Albiez</h2>
      <p>
        <strong>Le Before du Réveillon</strong>, en la plaza Opinel, en el Chef-Lieu:
        espectáculo de fuego con música a las {t(A.fireShow)}, y fuegos artificiales a las{" "}
        {t(A.fireworks)}. Es gratis.
      </p>
      <p>
        <strong>El baile de Año Nuevo</strong> empieza a {t(A.ball)}, en el Chef-Lieu, route
        du Mollard: entrada gratuita, bar en el lugar (vasos con depósito). No se indican ni la
        sala ni la hora de cierre.
      </p>
      <p>
        Entre los fuegos artificiales y el baile queda la noche para la cena de Nochevieja (ver
        más abajo). El Chef-Lieu está a {n(A.chefLieuKm)} km del apartamento por carretera. No
        se ha anunciado ninguna lanzadera para el 31 (la del martes por la noche solo sirve al
        C&apos;Show): cuente con el coche, equipado para la nieve, y con un conductor que no
        beba.
      </p>

      <h2>La cena de Nochevieja en el apartamento</h2>
      <p>
        A principios de diciembre, ningún restaurante de Albiez había publicado menú de
        Nochevieja. El apartamento está equipado para raclette y fondue:
      </p>
      <ul>
        <li>
          el Sherpa, en el pie de pistas del Mollard, prepara raclette y fondue por encargo (ver{" "}
          <Link href="/es/guide/faire-ses-courses-a-albiez">hacer la compra en Albiez</Link>);
        </li>
        <li>
          para el pan y la repostería, la{" "}
          <Link href="/es/guide/boulangerie-moulin-valentin-albiez">
            panadería Moulin Valentin
          </Link>{" "}
          está en el Chef-Lieu: pregunte si acepta encargos para el 31;
        </li>
        <li>
          L&apos;Amuse Gueule, catering de la plaza Opinel, vende para llevar, con reserva:
          pregunte si prepara un menú de fiesta.
        </li>
      </ul>
      <p>
        Para un restaurante, llame directamente. Le Thé Lait Ski, en el pie de pistas, abre por
        la noche de martes a viernes con reserva, pero no ha anunciado nada para el 31.
      </p>

      <h2>La semana de Año Nuevo</h2>
      <p>
        El martes {d(C_SHOW_DATE)}, a partir de las {t(C_SHOW_START)}, el{" "}
        <Link href="/es/guide/albiez-c-show">Albiez C&apos;Show</Link> se celebra en el pie de
        pistas del Mollard, a 250 m del apartamento: descenso con antorchas, espectáculo de
        máquinas pisanieves, fuegos artificiales y vino caliente ofrecido por la ESF. Las demás
        citas gratuitas de la semana están en{" "}
        <Link href="/es/guide/animations-gratuites-albiez-semaine">
          las actividades gratuitas de Albiez
        </Link>
        . Para el 1 de enero no hay nada anunciado, y no hemos encontrado el horario de los
        remontes: compruébelo la víspera.
      </p>

      <h2>Información práctica</h2>
      <ul>
        <li>
          Las vacaciones escolares de Navidad en Francia van del {d(HOL.from, true)} al{" "}
          {d(HOL.to, true)}, en todas las zonas: reserve clases de esquí y material con
          antelación (ver{" "}
          <Link href="/es/guide/reserver-ski-esf-en-avance">reservar la ESF con antelación</Link>
          ).
        </li>
        <li>
          Los días de grandes salidas, las carreteras hacia las estaciones están cargadas; los
          neumáticos de invierno o las cadenas son obligatorios (ver{" "}
          <Link href="/es/guide/pneus-neige-chaines-albiez">neumáticos y cadenas</Link>).
        </li>
        <li>
          Deje los fuegos artificiales a los profesionales: la prefectura de Saboya reguló por
          decreto la venta y el uso de petardos y artificios durante las fiestas en diciembre de
          2020 y 2024; el de 2026 aún no estaba publicado a principios de diciembre.
        </li>
        <li>
          Los programas pueden cambiar: la oficina de turismo informa en el{" "}
          <a href={TOURIST_OFFICE.phoneHref}>{TOURIST_OFFICE.phoneIntl}</a>.
        </li>
      </ul>

      <h2>Año Nuevo en Le Mollard</h2>
      <p>
        Desde el apartamento, el C&apos;Show está a 250 m y los fuegos artificiales del 31 a{" "}
        {n(A.chefLieuKm)} km. Para una estancia este invierno, o para las fiestas del año que
        viene, consulte <Link href="/es/esqui#reserver">el calendario del apartamento</Link>.
      </p>
    </>
  );
}
