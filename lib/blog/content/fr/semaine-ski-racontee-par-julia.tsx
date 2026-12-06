import Link from "next/link";
/*
 * Article écrit par Julia, 12 ans, la fille de l'hôte, avec l'aide de Claude (2026-12-04).
 * Ses mots et ses souvenirs : on corrige l'orthographe, jamais le ton. Les faits sont vrais,
 * l'enjolivement est dans la façon de raconter.
 */
export default function Article() {
  return (
    <>
      <p className="lead">
        Je m'appelle Julia, j'ai 12 ans, et je viens à Albiez <strong>tous les ans</strong>.
        Alors je peux vous le dire : ici, les vacances au ski, ce n'est pas que du ski. Il y a
        aussi des crêpes, de la luge, des chocolats… et un rideau. Je vous explique.
      </p>

      <h2>L'ESF, ma 3e étoile et la piste-dont-j'ai-oublié-le-nom</h2>
      <p>
        Je prends des cours à l'ESF, et cette année je suis en <strong>3e étoile</strong>.
        Notre groupe skie en haut du télésiège, sur une piste qui descend vers
        le Chef-lieu d'Albiez. Elle s'appelle… ah bah je me souviens plus du nom de la piste, mais
        elle est super belle, promis !
      </p>

      <h2>Mon ennemi juré : le télésiège</h2>
      <p>
        Je vais être honnête : je n'aime pas le télésiège. Pas la montée : là-haut, on voit la
        ville tout en bas et toutes les pistes, c'est magnifique. Non, c'est
        l'<strong>arrivée</strong>. J'ai toujours peur de tomber en descendant du siège… et
        j'ai de bonnes raisons. Une fois, je suis tombée, et mon frère, juste derrière, m'a
        foncé dessus. Résultat : son ski dans la fesse, et{" "}
        <strong>un bleu pendant une semaine</strong>. Depuis, à chaque arrivée, je descends du
        siège le plus vite possible. Et je surveille mon frère.
      </p>

      <h2>La pause crêpe au Thé-Lait-Ski</h2>
      <p>
        Le meilleur restaurant pour une pause s'appelle le <strong>Thé-Lait-Ski</strong>.
        Dites-le à voix haute, vous allez comprendre la blague ! J'y ai mangé une{" "}
        <strong>crêpe au Kinder</strong>, et à l'intérieur de mon Kinder Surprise, j'ai eu…
        une licorne. Une licorne ! Franchement, c'est hyper sexiste. Mais bon, la crêpe était
        délicieuse, donc je pardonne.
      </p>
      <p>
        Au Thé-Lait-Ski, il y avait aussi une <strong>devinette</strong> affichée, et la bonne
        réponse faisait gagner un café : <em>« Qu'est-ce qui court dans la savane et qui est
        transparent ? »</em> J'ai trouvé : <strong>un troupeau de vitres</strong> ! Sauf que
        quelqu'un avait déjà trouvé avant moi… Alors on n'a rien gagné. Pas grave : maintenant,
        vous connaissez la réponse. À vous de jouer !
      </p>

      <h2>La luge qui volait</h2>
      <p>
        Un jour, la piste de luge était bondée, alors on en a fait{" "}
        <strong>derrière la maison</strong>. Et là, la luge allait tellement vite qu'elle a
        littéralement volé à 5 cm au-dessus du sol. Je vous jure.
      </p>

      <h2>Les chocolats du Sherpa</h2>
      <p>
        Petit conseil : au <strong>Sherpa</strong>, le magasin de la station, j'ai acheté les
        chocolats de mon calendrier. Pratique, et bien meilleur qu'un calendrier vide.
      </p>

      <h2>Le soir : la chambre, le rideau et le Grinch</h2>
      <p>
        J'adore <Link href="/fr/ski#appartement">ma chambre</Link>, comme d'habitude. Elle me rappelle plein de souvenirs, puisque j'y
        dors tous les ans. Mais il y a un problème : <strong>le rideau</strong>. Tous les soirs,
        mon frère veut l'ouvrir et moi, je veux le fermer. Alors on l'a mis au milieu. Et
        ensuite on s'est re-disputés pour savoir s'il était <strong>vraiment</strong> au
        milieu.
      </p>
      <p>
        Le dernier soir, on a fait une <strong>soirée crêpes</strong> avec la crêpière, devant{" "}
        <em>Le Grinch</em> sur Disney+. Des crêpes deux fois dans la même semaine : je
        recommande.
      </p>

      <h2>Mon conseil aux enfants qui vont venir</h2>
      <p>
        Venez au cours de ski, passez au Thé-Lait-Ski, et surtout… <strong>faites des
        crêpes !</strong> 🥞
      </p>
      <p>
        <em>Julia, 12 ans</em>
      </p>
    </>
  );
}
