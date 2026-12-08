import Link from "next/link";
import ArticleImage from "@/lib/blog/ArticleImage";
import { euro, num } from "@/lib/neighbour-resorts";
import { PROPERTY } from "@/lib/property";
import {
  BAROQUE_ROUTES_URL,
  ECOMUSEUM,
  HERITAGE_ROAD_KM as KM,
  MOLLARD_CHAPEL_WALK_M,
  SAINT_NICOLAS_KEYHOLDER,
  RIVAL_LOOP,
  TOURIST_OFFICE,
} from "@/lib/heritage";

/* Traducido de la versión francesa validada. Fuentes: ver lib/heritage.ts. */

const L = "es";
const n = (v: number) => num(L, v);
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function Article() {
  return (
    <>
      <p className="lead">
        Dos iglesias, capillas en las aldeas y, en Montrond, un retablo barroco tallado hace más
        de tres siglos. El patrimonio de Albiez está a pocos minutos en coche del apartamento, y
        una parte se descubre a pie.
      </p>

      <h2>La iglesia Saint-Michel, en el Chef-Lieu</h2>
      <p>
        La iglesia del Chef-Lieu, el antiguo Albiez-le-Vieux, está a {n(KM.chefLieu)} km por
        carretera. Su campanario de piedra domina el pueblo, en el centro de la foto de abajo.
        Conserva una <em>Asunción con san Miguel y santa María Magdalena</em>, firmada G. Dufour
        y fechada en 1674, protegida como monumento histórico desde 1991.
      </p>
      <p>
        Según la web del municipio, está abierta al público todos los días, de 9 h a 19 h. La
        plaza Opinel, en el Chef-Lieu, recuerda que la navaja Opinel nació en Albiez (ver{" "}
        <Link href="/es/guide/albiez-le-vieux-albiez-le-jeune-montrond">
          Albiez-le-Vieux, Albiez-le-Jeune, Montrond
        </Link>
        ).
      </p>
      <ArticleImage
        src="blog/chef-lieu-albiez-eglise-saint-michel.jpg"
        alt="El Chef-Lieu de Albiez-Montrond en primavera, dominado por el campanario de la iglesia Saint-Michel"
        caption="El Chef-Lieu y el campanario de Saint-Michel, en mayo. Foto Florian Pépellin, CC BY-SA 4.0, Wikimedia Commons."
      />

      <h2>La iglesia Saint-Nicolas de Montrond</h2>
      <p>
        Es la iglesia de la foto de portada, al pie de las Aiguilles d&apos;Arves, a{" "}
        {n(KM.montrond)} km (unos 10 minutos). Una iglesia consta en Montrond desde 1184; la
        actual se reconstruyó a partir de 1674, y su campanario data de 1861. Fue restaurada de
        1993 a 2002 y forma parte de los{" "}
        <a href={BAROQUE_ROUTES_URL} {...ext}>
          Chemins du baroque
        </a>
        , las rutas del barroco de Saboya.
      </p>
      <p>
        La pieza principal es el altar mayor. Su retablo de madera pintada y dorada, de casi
        seis metros de alto, fue tallado en 1688 por Claude Borrelin y Jean Symond; el lienzo,{" "}
        <em>la Virgen con san Nicolás y san Bartolomé</em>, es de Gabriel Dufour, de 1690. El
        conjunto está catalogado como monumento histórico desde 1995. En el altar lateral de san
        Antonio, otro lienzo está firmado por Jomard, en 1689.
      </p>
      <p>
        Saint-Nicolas no es de acceso libre. En verano hay visitas los jueves (en 2022, de 16 h
        a 18 h); el resto del año, Maurienne Tourisme indica que se abre a petición, con{" "}
        {SAINT_NICOLAS_KEYHOLDER.name}:{" "}
        <a href={SAINT_NICOLAS_KEYHOLDER.phoneHref}>{SAINT_NICOLAS_KEYHOLDER.phoneIntl}</a>.
        Incluso cerrada, merece el desvío por su silueta ante las Aiguilles.
      </p>

      <h2>Las capillas de las aldeas</h2>
      <p>Varias aldeas tienen su capilla, y algunas albergan obras protegidas:</p>
      <ul>
        <li>
          <strong>Notre-Dame-de-Grâce</strong>, en Le Collet d&apos;En-Bas ({n(KM.colletDEnBas)} km):
          el único edificio del municipio catalogado como monumento histórico, desde 1988.
        </li>
        <li>
          <strong>Saint-Roch</strong>, en Le Chalmieu ({n(KM.chalmieu)} km): dos Vírgenes con
          el Niño y un cuadro de Charles Favre pintado en 1732.
        </li>
        <li>
          <strong>Saint-Bernard-de-Menthon</strong>, en La Villette, entre el Chef-Lieu y Le
          Mollard: una Virgen con el Niño del siglo XVII.
        </li>
        <li>
          <strong>La capilla del Mollard</strong>, dedicada a la Inmaculada Concepción, a unos{" "}
          {n(MOLLARD_CHAPEL_WALK_M)} m a pie del apartamento, en el chemin de la Chapelle: un
          san José con el Niño del siglo XIX.
        </li>
      </ul>
      <p>Las capillas no están siempre abiertas; jalonan los paseos.</p>

      <h2>El ecomuseo del Mollard</h2>
      <p>
        En el propio Mollard, en el chemin de l&apos;Adret, el ecomuseo «Le Temps
        d&apos;Antan» cuenta el trabajo de las mujeres en la montaña a principios del siglo XX:
        utensilios de cocina, trajes, telares, juguetes, muebles. Durante la visita también se
        aprende a hacer mantequilla.
      </p>
      <p>
        En verano la visita es guiada, los jueves de {ECOMUSEUM.from} h a {ECOMUSEUM.to} h, con
        reserva (horarios de las últimas temporadas); el resto del año puede abrir a petición.
        Entrada {euro(L, ECOMUSEUM.adult)}, {euro(L, ECOMUSEUM.child)} para menores de{" "}
        {ECOMUSEUM.childUnder} años, en efectivo o con cheque. Reservas:{" "}
        <a href={ECOMUSEUM.phoneHref}>{ECOMUSEUM.phoneIntl}</a>.
      </p>

      <h2>A pie: la vuelta del Rival</h2>
      <p>
        El Tour du Rival es un circuito fácil de {n(RIVAL_LOOP.km)} km (unas {RIVAL_LOOP.hours}{" "}
        h). Sale de la plaza Opinel, donde está el horno de pan del pueblo, atraviesa el{" "}
        <Link href="/es/guide/foret-du-rival">bosque del Rival</Link>, pasa por La Villette y
        por la capilla del Mollard, y vuelve por el puerto. Como pasa por Le Mollard, puede
        tomarlo desde el apartamento sin bajar al Chef-Lieu. El sendero entre La Villette y el
        col du Mollard era antiguamente el camino de los escolares.
      </p>

      <h2>Con guía</h2>
      <p>
        La Fundación FACIM organiza visitas guiadas por las iglesias barrocas de Saboya: en
        Saint-Nicolas hubo una visita el 19 de septiembre de 2026, para las Jornadas del
        Patrimonio. No hemos encontrado ninguna fecha en Albiez este invierno; el programa está
        en la web de los{" "}
        <a href={BAROQUE_ROUTES_URL} {...ext}>
          Chemins du baroque
        </a>
        . Yves Vionnet, guía de media montaña en Albiez (
        <a href={PROPERTY.links.mountainGuide} {...ext}>
          Albiez Randonnée Patrimoine
        </a>
        ), propone una salida «ordeño de vacas con raquetas», con el sello de ruta de patrimonio
        FACIM.
      </p>

      <h2>¿Y Albiez-le-Jeune?</h2>
      <p>
        El municipio vecino, a {n(KM.albiezLeJeune)} km, tiene su iglesia Saint-Germain,
        construida en 1820 y presentada por Maurienne Tourisme como la primera iglesia de estilo
        neoclásico sardo del valle. En 2023, un circuito de verano unía las iglesias de los dos
        Albiez: Saint-Germain, Saint-Michel y Saint-Nicolas.
      </p>

      <h2>Horarios</h2>
      <p>
        Los horarios publicados tienen varias temporadas. Para las capillas, el circuito de las
        iglesias y el estado de los senderos en invierno, llame a la oficina de turismo antes de
        salir: <a href={TOURIST_OFFICE.phoneHref}>{TOURIST_OFFICE.phoneIntl}</a>.
      </p>

      <h2>Alojarse en Le Mollard</h2>
      <p>
        <Link href="/es">Nuestro apartamento</Link> está en Le Mollard, como la capilla y el
        ecomuseo, a los que se llega a pie. En invierno, Saint-Michel y los exteriores caben
        entre dos días de esquí; el interior de Saint-Nicolas se visita sobre todo en verano.
      </p>
    </>
  );
}
