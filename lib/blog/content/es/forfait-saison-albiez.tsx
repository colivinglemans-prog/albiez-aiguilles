import Link from "next/link";
import { PROPERTY } from "@/lib/property";

/*
 * Translation of the French article (fr/forfait-saison-albiez.tsx), revised on
 * 6 December 2026 after the end of the half-price pre-sale (2 December): full price,
 * child season pass shown at €335.
 */
export default function Article() {
  return (
    <>
      <p className="lead">
        El forfait de temporada de Albiez cuesta <strong>497 €</strong> para un adulto. El
        dominio abre del sábado 19 de diciembre de 2026 al domingo 21 de marzo de 2027.
        Queda saber a partir de cuántos días sale a cuenta: los forfaits de día y de semana
        dan la respuesta.
      </p>

      <h2>Precios del forfait de temporada 2026-2027</h2>
      <ul>
        <li>
          <strong>Adulto</strong> (de 12 a 64 años): <strong>497 €</strong>
        </li>
        <li>
          <strong>Niño</strong> (de 5 a 11 años): <strong>335 €</strong>
        </li>
        <li>
          <strong>Sénior</strong> (de 65 a 74 años): <strong>457 €</strong>
        </li>
        <li>
          <strong>Menores de 5 años y mayores de 75</strong>: forfait gratuito, que se
          recoge en taquilla con un justificante de edad
        </li>
      </ul>
      <p>
        Ojo: un adolescente de 12 años ya paga la tarifa de adulto. Esta temporada, la
        estación también vendió el forfait de temporada a mitad de precio en preventa,
        hasta el 2 de diciembre de 2026: si la oferta vuelve en otoño de 2027, el cálculo
        cambia (ver más abajo).
      </p>

      <h2>Con qué compararlo</h2>
      <p>Los forfaits de referencia, en tarifa adulto / niño / sénior:</p>
      <ul>
        <li>
          <strong>Día</strong>: 32,50 € / 27,50 € / 30 €
        </li>
        <li>
          <strong>6 días</strong>: 177 € / 140 € / 158 €
        </li>
        <li>
          <strong>8 días</strong>: 215 € / 168 € / 192 €
        </li>
        <li>
          <strong>Fin de semana</strong> (sábado y domingo): 40,50 € / 36,50 € / 38,50 €
        </li>
        <li>
          <strong>Sábado</strong>: 14 € para todos comprándolo en línea antes del miércoles
          a las 0:00 (es decir, el martes por la noche como tarde), 16 € si no
        </li>
      </ul>

      <h2>A partir de cuándo sale a cuenta</h2>
      <h3>Hacen falta tres semanas de esquí</h3>
      <p>
        A 497 €, el forfait de adulto equivale a algo más de <strong>quince días</strong> a
        tarifa normal. En la práctica:
      </p>
      <ul>
        <li>
          <strong>Una semana</strong> (6 días, 177 €): el forfait de temporada no se
          justifica.
        </li>
        <li>
          <strong>Dos semanas</strong> (2 × 177 = 354 €): todavía no.
        </li>
        <li>
          <strong>Tres semanas</strong> (3 × 177 = 531 €): el forfait de temporada ahorra
          34 € por adulto.
        </li>
        <li>
          <strong>Solo fines de semana</strong>: doce fines de semana cuestan 486 €; sale a
          cuenta a partir del decimotercero, de los catorce de la temporada.
        </li>
      </ul>
      <p>
        La misma lógica para un niño: 335 € frente a 140 € la semana, así que compensa a
        partir de la tercera semana (420 €). Para un sénior, 457 € frente a 158 €, misma
        conclusión (474 € las tres semanas).
      </p>
      <h3>Si vuelve la preventa a mitad de precio</h3>
      <p>
        Esta temporada, hasta el 2 de diciembre, el forfait de adulto se vendía a 249 €. A
        ese precio, dos semanas (354 €) bastaban para amortizarlo. Si la estación repite la
        oferta en otoño de 2027, ese es el momento de comprarlo para quien esquíe dos semanas
        o más en el invierno.
      </p>
      <h3>Cuándo no sirve: una o dos estancias de una semana</h3>
      <p>
        Para <strong>una sola estancia</strong> de una semana, o algo más, el forfait de
        temporada no se amortiza: ocho días seguidos cuestan 215 € con el forfait de 8 días.
        Dos estancias de una semana en el invierno, tampoco. Y para algunos sábados sueltos,
        el sábado a 14 € en línea gana a todo lo demás.
      </p>

      <h2>Para una familia</h2>
      <p>
        La estación propone un <strong>Pack Familia 6 días</strong> (dos adultos y dos
        jóvenes de 5 a 17 años) a 604 € en línea — comprándolo como tarde tres días antes del
        primer día de esquí — y 619 € en taquilla. Es con él con quien hay que comparar el
        forfait de temporada:
      </p>
      <ul>
        <li>
          Dos adultos y dos niños de 5 a 11 años, con forfait de temporada: 2 × 497 + 2
          × 335 = <strong>1 664 €</strong>.
        </li>
        <li>
          La misma familia con el Pack Familia: 604 € por una semana, 1 208 € por dos,{" "}
          <strong>1 812 € por tres</strong>.
        </li>
      </ul>
      <p>
        Una o dos semanas: el pack. Tres semanas o más: el forfait de temporada, con algo
        menos de 150 € de diferencia. Con dos adolescentes de 12 a 17 años, que cuentan como
        adultos en el forfait de temporada (4 × 497 = 1 988 €), el pack sigue siendo más
        barato incluso con tres semanas.
      </p>

      <h2>Antes de pedirlo</h2>
      <ul>
        <li>
          Se piden una <strong>foto de carné reciente</strong> (sin gorro ni gafas de sol) y
          un <strong>justificante de edad</strong>, en línea y en taquilla.
        </li>
        <li>
          El forfait va en una tarjeta manos libres recargable en línea. Se recoge en las
          taquillas del <strong>Chef-lieu</strong> o de <strong>Le Mollard</strong> — la de
          Le Mollard está en el acceso a pistas, a 250 m del apartamento.
        </li>
        <li>El seguro Carré Neige es opcional, en la cesta.</li>
        <li>
          La página de la estación pone un asterisco en «dominio esquiable» sin decir qué
          abarca. El forfait de temporada vale para el dominio de Albiez; para un día en{" "}
          <a href={PROPERTY.links.sybelles} target="_blank" rel="noopener noreferrer">
            Les Sybelles
          </a>
          , la estación vende aparte un forfait «5 días Albiez + 1 día Sybelles» (200 € adulto, 166 € niño), con acceso por Saint-Jean-d'Arves.
        </li>
      </ul>
      <div className="facts">
        <p>
          <strong>Comprar en línea</strong> —{" "}
          <a href={PROPERTY.links.resort} target="_blank" rel="noopener noreferrer">
            station-albiez.com
          </a>
          <br />
          Los precios de arriba son los que mostraba la estación el 6 de diciembre de 2026:
          el importe que cuenta es el de la cesta.
        </p>
      </div>

      <p>
        Ver también:{" "}
        <Link href="/es/guide/domaine-skiable-albiez-secteur-mollard">
          esquiar en Albiez desde el sector Le Mollard
        </Link>
        , <Link href="/es/guide/louer-ses-skis-a-albiez">alquilar esquís en Albiez</Link>,{" "}
        <Link href="/es/guide/cours-de-ski-esf-albiez">las clases de la ESF</Link> y{" "}
        <Link href="/es/esqui">la página de invierno del alojamiento</Link>.
      </p>
    </>
  );
}
