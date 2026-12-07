import Link from "next/link";
import { PROPERTY } from "@/lib/property";

/* Fuentes: ver la versión francesa de este artículo. */
export default function Article() {
  return (
    <>
      <p className="lead">
        Tres nombres para dos municipios y una sola estación de esquí. Si duda entre
        Albiez-le-Vieux, Albiez-le-Jeune y Albiez-Montrond, aquí tiene quién es quién y dónde
        están las pistas.
      </p>

      <h2>En resumen</h2>
      <ul>
        <li>
          <strong>Albiez-Montrond</strong>: el municipio y la estación de esquí. Es donde se
          esquía, y donde está nuestro apartamento.
        </li>
        <li>
          <strong>Albiez-le-Vieux</strong>: el nombre del municipio hasta 1972. Todavía se usa
          para el Chef-Lieu, el corazón del pueblo, donde están el ayuntamiento y la iglesia.
        </li>
        <li>
          <strong>Albiez-le-Jeune</strong>: el municipio vecino, más abajo, en la meseta que
          domina Saint-Jean-de-Maurienne. 139 habitantes en 2023. No está conectado con el
          dominio esquiable.
        </li>
      </ul>

      <h2>Albiez-le-Vieux se convirtió en Albiez-Montrond en 1972</h2>
      <p>
        El 20 de septiembre de 1972, Albiez-le-Vieux se asoció con su vecino Montrond y tomó el
        nombre de Albiez-Montrond. Montrond siguió siendo municipio asociado, con un alcalde
        delegado. «Albiez» vendría de una finca galorromana, <em>Albiacum</em>, y «Montrond»
        del latín <em>mons rotundus</em>, el monte redondeado. Ya en 1040, los textos
        distinguen dos Albiez: <em>Albieys vetulum</em>, el viejo, y{" "}
        <em>Albieys juvenculum</em>, el joven.
      </p>
      <p>
        Hoy, Albiez-Montrond reúne una docena de pueblos y aldeas, desde Gevoudaz, abajo del
        todo, hasta Le Mollard, arriba del todo: el Chef-Lieu (también llamado le Plan), La
        Ville, los Collet, La Saussaz, la Villette, le Chalmieux, le Gouthier, les Rieux sur
        Montrond…
      </p>

      <h2>Albiez-le-Jeune, el municipio vecino</h2>
      <p>
        Es un municipio por derecho propio, al noreste de Albiez-Montrond. Sus dos pequeños
        telesquís pararon en los años noventa, y ningún autobús lo une a las pistas: para
        esquiar, se sube en coche a Albiez-Montrond. Los dos pueblos comparten fiestas, como{" "}
        <Link href="/es/guide/celti-cimes-festival-albiez">Celti&apos;Cimes</Link>. Desde el
        col du Mollard se ve Albiez-le-Jeune abajo. En bicicleta, la D80 por Albiez-le-Jeune
        es la otra subida al puerto (ver{" "}
        <Link href="/es/guide/col-du-mollard-velo">el col du Mollard en bicicleta</Link>).
      </p>

      <h2>¿Dónde está la estación?</h2>
      <p>
        Las pistas salen de dos lugares de Albiez-Montrond. El primero es el Chef-Lieu, de
        donde sale el telesilla del Grand Loup. El segundo es Le Mollard, más arriba, cerca
        del puerto, de donde sale el de Les Échaux. Montrond no está en el dominio (ver{" "}
        <Link href="/es/guide/domaine-skiable-albiez-secteur-mollard">
          el dominio esquiable de Albiez
        </Link>
        ). Los dos municipios tienen el mismo código postal, 73300: en el GPS, escriba
        «Albiez-Montrond». El acceso a Le Mollard se explica en{" "}
        <Link href="/es/guide/venir-a-albiez-montrond">cómo llegar a Albiez-Montrond</Link>.
      </p>
      <p>
        Durante la temporada, un{" "}
        <a href={PROPERTY.links.skibus} target="_blank" rel="noopener noreferrer">
          skibus gratuito
        </a>{" "}
        une cada día la parte baja del pueblo, el Chef-Lieu y Le Mollard. Desde nuestro
        apartamento, en Le Mollard, no lo necesita para esquiar: las pistas están a 250 m. En
        cambio, es muy práctico para ir al cine y a la sala de fiestas, y disfrutar de las
        veladas del equipo de animación de Albiez.
      </p>

      <h2>¿Y la navaja Opinel?</h2>
      <p>
        La navaja Opinel nació en Albiez-le-Vieux. En 1890, Joseph Opinel, con 18 años, forjó
        la primera en el taller de su padre, en la aldea de Gevoudaz. La plaza del Chef-Lieu
        lleva su nombre, y la ruta Opinel, de unos 16 km, la une al museo Opinel de
        Saint-Jean-de-Maurienne.
      </p>

      <h2>Alojarse en Albiez</h2>
      <p>
        Para esquiar sin coger el coche, <Link href="/es">nuestro apartamento</Link> está en
        Le Mollard, a 250 m de las pistas.
      </p>
    </>
  );
}
