import Link from "next/link";

export default function Article() {
  return (
    <>
      <p className="lead">
        En Albiez-Montrond no hay trineos con perros. La actividad más cercana está en La
        Toussuire, a unos 45 minutos en coche según la oficina de turismo, con el musher
        White Forest. Como los turnos vuelan, conviene reservar antes de subir a la
        estación.
      </p>

      <h2>¿Por qué no en Albiez?</h2>
      <p>
        White Forest salía antes de la base de ocio de Les Contamines, en el Chef-lieu, y
        algunas fichas antiguas todavía lo dicen. Hoy la oficina de turismo de la Maurienne
        lo deja claro: la actividad no se ofrece en Albiez, sino en La Toussuire. Si
        encuentra un anuncio de paseo con salida desde el Chef-lieu, está desactualizado.
      </p>

      <h2>El bautismo en La Toussuire</h2>
      <p>
        Usted se sienta en el trineo y el musher conduce el tiro de perros. Una breve
        presentación de los animales y, después, un paseo por la meseta de la route des
        Gorges.
      </p>

      <div className="facts">
        <p>
          <strong>Salida</strong>: meseta de la route des Gorges, La Toussuire (1800 m). Si
          no hay nieve suficiente, la actividad sube al sector del Ouillon, hacia los 2000 m
          <br />
          <strong>Temporada 2026-2027</strong>: del 12 de diciembre de 2026 al 9 de abril de
          2027, según las condiciones de nieve
          <br />
          <strong>Duración</strong>: 5 minutos de presentación y 25 minutos de paseo
          <br />
          <strong>Tarifa</strong>: 160 € por trineo, hasta 2 personas. Suplemento de 40 € por
          niño de 2 a 10 años, o por una tercera persona
          <br />
          <strong>Reserva</strong>: obligatoria, en línea en{" "}
          <a href="https://www.whiteforest.fr/" target="_blank" rel="noopener noreferrer">
            whiteforest.fr
          </a>
          <br />
          <strong>Pago in situ</strong>: cheque o efectivo
        </p>
      </div>
      <p>
        Tarifas y fechas tomadas de la ficha de la oficina de turismo de La Toussuire,
        actualizada en noviembre de 2026. Compruébelas en el momento de reservar.
      </p>

      <h2>Reserve en cuanto tenga las fechas</h2>
      <p>
        En vacaciones escolares, los turnos se llenan mucho antes de que lleguen los
        turistas. El reflejo útil: reservar el trineo al mismo tiempo que las{" "}
        <Link href="/es/guide/cours-de-ski-esf-albiez">clases de esquí</Link> y el{" "}
        <Link href="/es/guide/louer-ses-skis-a-albiez">material</Link>, es decir, varias
        semanas antes de salir.
      </p>
      <p>
        Al paseo hay que sumarle el trayecto de ida y vuelta: cuente media jornada. Encaja
        bien en un día sin esquí, o por la tarde si solo esquía por la mañana.
      </p>

      <h2>Para los más deportistas: conducir su propio tiro</h2>
      <p>
        White Forest ofrece también una iniciación a la conducción de trineo: esta vez es
        usted quien guía a los perros, acompañado por el musher. Las condiciones y las
        tarifas están en la web del musher.
      </p>

      <h2>Sin salir de Albiez</h2>
      <p>
        Si la carretera le hace dudar, Albiez tiene con qué llenar un día sin esquís: la{" "}
        <Link href="/es/guide/motoneige-igloo-albiez">moto de nieve y las tardes en iglú</Link>,
        las <Link href="/es/guide/raquettes-albiez">raquetas de nieve</Link>, la pista de
        trineos del Mollard o el <Link href="/es/guide/albiez-c-show">Albiez C'Show</Link> del
        martes por la tarde.
      </p>
      <p>
        En cuanto al alojamiento, <Link href="/es/esqui">el apartamento</Link> está en el
        Mollard, a 250 m del acceso a pistas.
      </p>
    </>
  );
}
