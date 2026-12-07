import Link from "next/link";
import { PROPERTY } from "@/lib/property";

/* Fuentes y fechas de verificación: ver la versión francesa de este artículo. */
export default function Article() {
  return (
    <>
      <p className="lead">
        Albiez-Montrond está a 18 km de Saint-Jean-de-Maurienne, por encima del valle de la
        Maurienne. Se sube en coche por una carretera despejada de nieve todo el invierno, o
        sin coche gracias al TGV y al autobús lanzadera S33. Una vez aquí, todo se hace a pie.
      </p>

      <h2>En coche</h2>
      <p>
        Por la autopista A43, salida Saint-Jean-de-Maurienne, y luego la carretera de Albiez,
        despejada de nieve todo el invierno. Los tiempos indicados son sin atascos: los
        sábados de invierno los alargan bastante.
      </p>
      <ul>
        <li>
          <strong>Saint-Jean-de-Maurienne</strong>: 18 km, entre 20 y 25 min
        </li>
        <li>
          <strong>Chambéry</strong>: 90 km, alrededor de 1 h 15
        </li>
        <li>
          <strong>Grenoble</strong>: 120 km, alrededor de 1 h 30
        </li>
        <li>
          <strong>Turín</strong>: 150 km, entre 2 h y 2 h 30 (túnel del Fréjus, de peaje)
        </li>
        <li>
          <strong>Ginebra</strong>: 180 km, alrededor de 2 h 20
        </li>
        <li>
          <strong>Lyon</strong>: 190 km, entre 2 h 20 y 2 h 30
        </li>
        <li>
          <strong>París</strong>: 660 km, alrededor de 7 h
        </li>
      </ul>
      <p>
        Del 1 de noviembre al 31 de marzo, los neumáticos de invierno o las cadenas son
        obligatorios en Saboya. Todo está explicado en nuestro artículo{" "}
        <Link href="/es/guide/pneus-neige-chaines-albiez">
          Subir a Albiez en invierno: neumáticos, cadenas y carretera
        </Link>
        .
      </p>

      <h2>En tren hasta Saint-Jean-de-Maurienne</h2>
      <p>
        La estación más cercana es <strong>Saint-Jean-de-Maurienne-Arvan</strong>, a 18 km.
        Tiene <strong>TGV directos desde París Gare de Lyon</strong> (unas 3 h 40, algunos
        trenes al día) y un tren directo a Turín (1 h 56). Para los últimos kilómetros, dos
        opciones: el autobús lanzadera S33 o el taxi.
      </p>

      <h3>El autobús S33, del valle a Albiez</h3>
      <p>
        La línea S33 de Cars Région une la estación de autobuses de Saint-Jean-de-Maurienne,
        que enlaza con los trenes, y Albiez-Montrond. Atraviesa el pueblo y sube al Mollard.
        Bájese en la parada <strong>Le Col du Mollard</strong>: está a 250 m <Link href="/es">del apartamento</Link>.
      </p>
      <p>
        Es un <strong>transporte a demanda</strong>: el autobús solo circula si alguien lo ha
        reservado. Por eso hay que <strong>reservar con al menos 48 horas de
        antelación</strong>, en el +33 4 8000 7000 o en la web de Cars Région Savoie. El
        equipaje está incluido en el precio del billete.
      </p>
      <ul>
        <li>
          <strong>En invierno</strong>: la línea circula del 19 de diciembre de 2026 al
          10 de abril de 2027. Los horarios de la temporada aún no se han publicado: se publicarán en la página de la línea (enlace más abajo).
        </li>
        <li>
          <strong>En verano</strong>: en 2026, el autobús circulaba los sábados, del 4 de julio
          al 29 de agosto, con dos subidas (salidas de Saint-Jean a las 12:05 y a las 16:10,
          una hora de trayecto) y dos bajadas.
        </li>
      </ul>
      <p>Fuera de estos dos periodos, la línea no circula: solo queda el taxi para subir a Albiez.</p>
      <p>
        Antes de reservar el tren, compruebe el horario del autobús de ese día: hay pocas
        salidas, y es el autobús el que decide a qué hora hay que estar en Saint-Jean.
      </p>

      <div className="facts">
        <p>
          <strong>Tarifas</strong> (verano de 2026): 12,50 € el billete sencillo, 21 € el de ida y vuelta; 8,90 € y 15 € para menores de 26 años; gratis para menores de 2 años. 10 %
          de descuento comprando en línea más de 48 horas antes de la salida.
        </p>
        <p>
          <strong>Horarios y reservas</strong>:{" "}
          <a
            href="https://www.laregionvoustransporte.fr/cars-region/cars-region-de-la-savoie/ligne/s33-saint-jean-de-maurienne-albiez/"
            target="_blank"
            rel="noopener noreferrer"
          >
            línea S33 Saint-Jean-de-Maurienne / Albiez
          </a>{" "}
          (en francés) o en el +33 4 8000 7000 (de lunes a sábado, de 8:00 a 19:00).
        </p>
      </div>

      <h3>El taxi</h3>
      <p>
        Si llega a una hora en la que el autobús no circula, o viaja en grupo con mucho
        equipaje, el taxi sube de la estación al Mollard en 20 a 25 minutos. La oficina de turismo menciona <strong>Taxi La Rua</strong>, que organiza traslados entre el valle y
        Albiez (datos de contacto en la página{" "}
        <a
          href="https://www.explore-maurienne.com/stations-villages/albiez-montrond/acces-et-informations-pratiques/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Accès et informations pratiques
        </a>
        , en francés). Mejor reservar con antelación, sobre todo un sábado de invierno.
      </p>

      <h2>En avión</h2>
      <p>
        El aeropuerto más cercano es <strong>Chambéry-Savoie</strong>, a alrededor de 1 h 30 por carretera. Grenoble-Isère y Lyon Saint-Exupéry están a entre 2 h y 2 h 15, Ginebra y
        Turín-Caselle a unas 2 h 30.
      </p>

      <h2>Aquí, todo se hace a pie</h2>
      <p>
        Una vez en el apartamento, el coche puede quedarse aparcado toda la semana. En
        invierno, el pie de pistas, las pistas, la Escuela de Esquí Francesa (ESF), las
        tiendas de alquiler de esquís y el supermercado están <strong>a 250 m a pie</strong>:
        no hace falta ningún autobús para esquiar. En cambio,{" "}
        <a href={PROPERTY.links.skibus} target="_blank" rel="noopener noreferrer">
          el skibus
        </a>{" "}
        gratuito, que une la parte baja del pueblo, el Chef-Lieu y Le Mollard, sirve para ir al
        cine y a la sala de fiestas, a las veladas que organiza el equipo de animación de
        Albiez. En verano, el lago del Mollard está a 350 m y el centro
        ecuestre a 300 m.
      </p>
      <p>
        Si viene en coche, el aparcamiento de la residencia es gratuito, a 50 m del
        apartamento, escalones incluidos: el camino tiene unos cincuenta hasta el último piso, conviene
        saberlo si lleva un cochecito o maletas pesadas. Para saber qué comprar antes de
        subir, lea{" "}
        <Link href="/es/guide/faire-ses-courses-a-albiez">compras en Albiez-Montrond</Link>.
      </p>
    </>
  );
}
