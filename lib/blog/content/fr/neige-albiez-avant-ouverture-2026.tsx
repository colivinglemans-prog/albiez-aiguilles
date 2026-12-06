import Link from "next/link";
import ArticleImage from "@/lib/blog/ArticleImage";
import { PROPERTY } from "@/lib/property";

/*
 * Source : post d'Alain Bonnet du 29 novembre 2026 dans le groupe Facebook « Albiez ...
 * vos plus beaux clichés ! » (PROPERTY.links.facebookGroup), photos reprises avec
 * crédit. Les 60 cm sont un relevé de randonneur, pas un bulletin officiel : la station
 * n'en publie pas avant l'ouverture. Article daté — à retirer ou réécrire après la saison
 * 2026-2027.
 */
export default function Article() {
  return (
    <>
      <p className="lead">
        Le 29 novembre, à trois semaines de l'ouverture du domaine, un habitué d'Albiez a
        chaussé ses raquettes pour une première boucle jusqu'au sommet des Aplanes, à
        2 100 m. Le temps hésitait entre soleil et nuages, et il a relevé environ{" "}
        <strong>60 cm de neige en haut des pistes</strong>.
      </p>

      <h2>La boucle des Aplanes, en premières traces</h2>
      <p>
        Montée le long du téléski des Aplanes depuis le Mollard, arrivée au sommet à
        2 100 m, puis retour par la piste qui longe l'ancien télésiège des Teppes. Depuis le
        front de neige (1 619 m), cela fait <strong>près de 500 m de dénivelé</strong> : un
        bel après-midi d'effort, dans des décors toujours aussi grandioses.
      </p>
      <p>
        C'est nettement plus long que l'itinéraire balisé de ski de randonnée, qui s'arrête
        bien plus bas (voir{" "}
        <Link href="/fr/guide/ski-de-randonnee-albiez-debutant">
          le ski de randonnée à Albiez
        </Link>
        ).
      </p>

      <ArticleImage
        src="blog/lac-du-mollard-neige-novembre-2026-alain-bonnet.jpg"
        alt="Sentier enneigé au bord du lac du Mollard, les Aiguilles d'Arves au fond"
        caption="Le lac du Mollard et les Aiguilles d'Arves, fin novembre 2026. Photo Alain Bonnet."
      />

      <h2>Ce que dit ce début de saison</h2>
      <p>
        60 cm au sommet fin novembre, c'est une bonne base, pas encore un manteau pour tout
        l'hiver. La suite dépend des trois prochaines semaines : que le froid tienne et que
        de nouvelles chutes viennent compléter la couche actuelle. Le domaine ouvrira du{" "}
        <strong>19 décembre 2026 au 21 mars 2027</strong>.
      </p>
      <p>
        Pour voir la neige du jour plutôt qu'un chiffre de la semaine passée, la{" "}
        <a href={PROPERTY.links.webcam} target="_blank" rel="noopener noreferrer">
          webcam du haut des Échaux
        </a>{" "}
        montre le domaine en direct.
      </p>

      <ArticleImage
        src="blog/lac-du-mollard-reflets-novembre-2026-alain-bonnet.jpg"
        alt="Montagnes enneigées se reflétant dans le lac du Mollard"
        caption="Reflets sur le lac du Mollard, fin novembre 2026. Photo Alain Bonnet."
      />

      <h2>Avant l'ouverture, quelques précautions</h2>
      <ul>
        <li>
          <strong>Le domaine est fermé</strong> : les pistes ne sont ni damées, ni balisées,
          ni surveillées, et aucun déclenchement préventif d'avalanche n'y est fait.
        </li>
        <li>
          <strong>Les dameuses commencent à préparer les pistes</strong>, parfois retenues
          par un câble de treuil. On monte de jour, et on s'écarte des engins.
        </li>
        <li>
          Avant de partir, lire le <strong>bulletin de risque d'avalanche</strong> (BRA) de
          Météo-France.
        </li>
        <li>
          Pour des itinéraires balisés et la location de raquettes, voir{" "}
          <Link href="/fr/guide/raquettes-albiez">les raquettes à Albiez-Montrond</Link>.
        </li>
      </ul>

      <h2>Suivre la neige d'Albiez au jour le jour</h2>
      <p>
        Cet article est né d'un post du groupe Facebook{" "}
        <a href={PROPERTY.links.facebookGroup} target="_blank" rel="noopener noreferrer">
          « Albiez ... vos plus beaux clichés ! »
        </a>
        . Habitants et habitués y partagent leurs photos et l'état de la neige et des
        sentiers, souvent bien avant les bulletins officiels. Rejoignez-le pour préparer
        votre séjour avec des nouvelles fraîches de la montagne.
      </p>

      <h2>Venir skier dès l'ouverture</h2>
      <p>
        Pour choisir votre semaine, voir{" "}
        <Link href="/fr/guide/quelle-semaine-skier-albiez">
          quelle semaine pour skier à Albiez
        </Link>
        .
      </p>
      <p>
        Les dates encore libres cet hiver sont dans le <Link href="/fr/ski#reserver">calendrier de l'appartement</Link>.
      </p>
    </>
  );
}
