import Link from "next/link";
/*
 * Artículo escrito por Julia, 12 años, hija del anfitrión, con la ayuda de Claude (2026-12-04).
 * Traducido del francés con su voz de niña (de ahí el «vosotros»). Los juegos de palabras
 * franceses se explican, no se sustituyen.
 */
export default function Article() {
  return (
    <>
      <p className="lead">
        Me llamo Julia, tengo 12 años y vengo a Albiez <strong>todos los años</strong>. Así que
        os lo puedo decir: aquí, las vacaciones de esquí no son solo esquí. También hay crepes,
        trineo, chocolates… y una cortina. Os lo explico.
      </p>

      <h2>La escuela de esquí, mi 3.ª estrella y la pista-cuyo-nombre-olvidé</h2>
      <p>
        Doy clases en la ESF, la escuela de esquí francesa, y este año estoy en{" "}
        <strong>3.ª estrella</strong> (es un nivel). Mi grupo esquía arriba del telesilla, en
        una pista que baja hacia el Chef-lieu, el pueblo principal de Albiez. Se llama… eh, no me acuerdo del
        nombre de la pista, pero es superbonita, ¡lo prometo!
      </p>

      <h2>Mi enemigo número uno: el telesilla</h2>
      <p>
        Voy a ser sincera: no me gusta el telesilla. No la subida: desde arriba se ve la ciudad
        allá abajo y todas las pistas, es precioso. No, lo que no me gusta es la{" "}
        <strong>llegada</strong>. Siempre tengo miedo de caerme al bajarme de la silla… y tengo
        buenas razones. Una vez me caí, y mi hermano, justo detrás, se me echó encima.
        Resultado: su esquí en mi trasero y <strong>un moratón durante una semana</strong>.
        Desde entonces, me bajo de la silla lo más rápido posible. Y vigilo a mi hermano.
      </p>

      <h2>Pausa de crepe en el Thé-Lait-Ski</h2>
      <p>
        El mejor restaurante para hacer una pausa se llama <strong>Thé-Lait-Ski</strong>.
        Decidlo en voz alta en francés: ¡suena como <em>télésiège</em>, que significa
        telesilla! Allí me comí una <strong>crepe de Kinder</strong>, y dentro de mi huevo
        Kinder Sorpresa me tocó… un unicornio. ¡Un unicornio! Sinceramente, es supersexista.
        Pero bueno, la crepe estaba buenísima, así que les perdono.
      </p>
      <p>
        En el Thé-Lait-Ski también había una <strong>adivinanza</strong> colgada, y quien
        acertaba ganaba un café: <em>«¿Qué corre por la sabana y es transparente?»</em> Yo la
        acerté: <strong>¡una manada de cristales!</strong> Pero alguien la había acertado antes
        que yo… Así que no ganamos nada. No pasa nada: ahora ya sabéis la respuesta. ¡Os toca!
      </p>

      <h2>El trineo que volaba</h2>
      <p>
        Un día, la pista de trineo estaba llenísima, así que nos fuimos a tirarnos{" "}
        <strong>detrás de la casa</strong>. Y el trineo iba tan rápido que literalmente voló a
        5 cm del suelo. Os lo juro.
      </p>

      <h2>Los chocolates del Sherpa</h2>
      <p>
        Un consejo: en el <strong>Sherpa</strong>, la tienda de la estación, compré los
        chocolates de mi calendario de Adviento. Práctico, y mucho mejor que un calendario
        vacío.
      </p>

      <h2>Por la noche: la habitación, la cortina y el Grinch</h2>
      <p>
        Me encanta <Link href="/es/esqui#appartement">mi habitación</Link>, como siempre. Me trae un montón de recuerdos, porque duermo
        allí todos los años. Pero hay un problema: <strong>la cortina</strong>. Todas las
        noches, mi hermano quiere abrirla y yo quiero cerrarla. Así que la dejamos en el medio.
        Y luego volvimos a discutir para saber si estaba <strong>de verdad</strong> en el
        medio.
      </p>
      <p>
        La última noche hicimos una <strong>noche de crepes</strong> con la crepera, viendo{" "}
        <em>El Grinch</em> en Disney+. Crepes dos veces en la misma semana: lo recomiendo.
      </p>

      <h2>Mi consejo para los niños que vayan a venir</h2>
      <p>
        Id a clase de esquí, pasad por el Thé-Lait-Ski y, sobre todo… <strong>¡haced
        crepes!</strong> 🥞
      </p>
      <p>
        <em>Julia, 12 años</em>
      </p>
    </>
  );
}
