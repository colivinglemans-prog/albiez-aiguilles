import Link from "next/link";

export default function Article() {
  return (
    <>
      <p className="lead">
        ¿Sube a Albiez en coche eléctrico? Conviene saberlo antes de salir: no hay{" "}
        <strong>ningún punto de recarga para coches en el pueblo</strong>, ni en{" "}
        <Link href="/es">el apartamento</Link>. La solución está en el camino: recargar en
        Saint-Jean-de-Maurienne, justo antes de la subida, mientras hace la compra.
      </p>

      <h2>Por qué recargar en Saint-Jean y no después</h2>
      <p>
        Saint-Jean-de-Maurienne es el paso obligado al salir de la A43; desde allí,{" "}
        <strong>18 km de carretera de montaña</strong>, unos 20 a 25 minutos, suben hasta
        Albiez-Montrond, a 1.600 m de altitud. Son más de 1.000 m de desnivel de una
        tirada, la parte del viaje que más energía consume.
      </p>
      <p>
        Una vez arriba, ya no hay dónde recargar: el punto de recarga de la tienda Sherpa,
        en Le Mollard, es para bicicletas eléctricas, no para coches, y el aparcamiento de
        la residencia no tiene enchufe. Para la semana, lo que cuenta es la carga hecha en
        Saint-Jean.
      </p>

      <h2>Los dos cargadores rápidos de Saint-Jean-de-Maurienne</h2>
      <h3>El Supercargador Tesla, avenue d'Italie</h3>
      <p>
        <strong>8 cargadores de hasta 250 kW</strong>, en el aparcamiento del hotel Best
        Western. Están abiertos a los Tesla <strong>y a otros coches eléctricos</strong> con
        conector CCS: para otras marcas, la carga se inicia y se paga desde la aplicación
        de Tesla.
      </p>
      <div className="facts">
        <p>
          <strong>Dirección</strong>: 371 avenue d'Italie, 73300 Saint-Jean-de-Maurienne.
          Acceso 24 h.
        </p>
      </div>

      <h3>El cargador rápido del concesionario Volkswagen, avenue du 8 Mai 1945</h3>
      <p>
        <strong>Hasta 224 kW en CCS</strong>, 3 puntos de carga, de libre acceso para todas
        las marcas. Se anuncia el pago con tarjeta bancaria.
      </p>
      <div className="facts">
        <p>
          <strong>Dirección</strong>: 839 avenue du 8 Mai 1945, 73300
          Saint-Jean-de-Maurienne. Acceso 24 h.
        </p>
      </div>
      <p>
        Solo como recurso: el aparcamiento del Lidl, en la misma avenida, tiene también dos
        cargadores lentos (22 kW), mucho menos útiles para cargar antes de la subida.
      </p>

      <h2>Hacer la compra mientras carga</h2>
      <p>
        Es la gracia de estas dos direcciones: están justo donde hará{" "}
        <Link href="/es/guide/faire-ses-courses-a-albiez">la compra grande</Link>, que de
        todas formas conviene hacer abajo.
      </p>
      <p>
        <strong>Desde el cargador Volkswagen</strong>, todo queda a pie:
      </p>
      <ul>
        <li>
          el <strong>Lidl</strong> a unos 250 m, el <strong>Carrefour Market</strong> a unos
          450 m;
        </li>
        <li>
          dos tiendas de deporte justo al lado, <strong>Intersport</strong> y{" "}
          <strong>Sport 2000</strong>, para los guantes, la máscara o el gorro olvidados;
        </li>
        <li>
          dos panaderías a pocos minutos, y un McDonald's al lado para los niños que llegan
          con hambre después del viaje.
        </li>
      </ul>
      <p>
        <strong>Desde el Supercargador</strong>, el restaurante del hotel está allí mismo y
        hay una tienda de delicatessen italiana a dos pasos; el Carrefour Market está a unos
        500 m. Para hacer toda la compra a pie mientras carga, el cargador Volkswagen es el
        más práctico.
      </p>
      <div className="facts">
        <p>
          <strong>Horarios de las tiendas</strong>: cambian según el día, sobre todo el
          domingo. Compruébelos antes de salir si llega en domingo.
        </p>
      </div>

      <h2>Consejos para un coche eléctrico en la montaña</h2>
      <ul>
        <li>
          <strong>Llegue con margen.</strong> No cuente con el último cargador en el
          último momento: recargue en Saint-Jean aunque la batería parezca suficiente para
          la subida.
        </li>
        <li>
          <strong>El frío reduce la autonomía.</strong> En invierno la batería se vacía más
          rápido, y la calefacción del habitáculo consume. Los asientos y el volante
          calefactados gastan menos que el aire caliente.
        </li>
        <li>
          <strong>Una batería fría carga más despacio.</strong> Si su coche lo
          permite, ponga el cargador como destino en el navegador: precalentará la batería
          por el camino y cargará más rápido al llegar.
        </li>
        <li>
          <strong>El coche pasa la semana fuera, sin enchufe.</strong> Con mucho frío, una
          batería en reposo pierde algo de carga: guarde reserva para la vuelta.
        </li>
        <li>
          <strong>La bajada recarga.</strong> A la vuelta, los 18 km de bajada hacia
          Saint-Jean recuperan energía al frenar: es la parte más económica del viaje.
        </li>
        <li>
          <strong>Neumáticos y cadenas</strong>: un coche eléctrico no cambia las normas de
          la montaña. Todo está en nuestro artículo sobre{" "}
          <Link href="/es/guide/pneus-neige-chaines-albiez">neumáticos de invierno y cadenas</Link>.
        </li>
      </ul>
      <p>
        Y si la batería baja durante la estancia, Saint-Jean está a 20 minutos: una recarga
        se combina con una compra o una salida por el valle. Para el resto del viaje, en
        coche o en tren, lea nuestro artículo{" "}
        <Link href="/es/guide/venir-a-albiez-montrond">cómo llegar a Albiez-Montrond</Link>.
      </p>
    </>
  );
}
