import Link from "next/link";
import { PROPERTY } from "@/lib/property";

/*
 * Sources relevées les 7 et 8 décembre 2026 :
 * - Archives nationales et Wikipédia (Albiez-Montrond) : fusion-association d'Albiez-le-Vieux
 *   et de Montrond par arrêté préfectoral du 20 septembre 1972 (Wikipédia écrit aussi 1971
 *   ailleurs, on garde l'arrêté) ; Montrond commune associée, maire délégué ; hameaux ;
 *   toponymie (Albiacum, mons rotundus, formes de 1040) ; Opinel à Gevoudaz en 1890 ;
 * - Wikipédia (Albiez-le-Jeune) : 139 habitants en 2023, téléskis arrêtés dans les années
 *   1990, plateau au-dessus de Saint-Jean-de-Maurienne, limitrophe au nord-est ;
 * - station-albiez.com : le domaine, ce sont le Chef-lieu et le Mollard ;
 * - fiche skibus de Maurienne Tourisme (PROPERTY.links.skibus) ;
 * - l'hôte : Albiez-le-Vieux se dit encore du Chef-Lieu ; pas de navette depuis
 *   Albiez-le-Jeune ; le skibus est inutile pour skier depuis l'appartement mais sert pour
 *   le cinéma, la salle des fêtes et les soirées de l'équipe d'animation.
 */
export default function Article() {
  return (
    <>
      <p className="lead">
        Trois noms pour deux communes, et une seule station de ski. Si vous hésitez entre
        Albiez-le-Vieux, Albiez-le-Jeune et Albiez-Montrond, voici qui est qui, et où sont les
        pistes.
      </p>

      <h2>En bref</h2>
      <ul>
        <li>
          <strong>Albiez-Montrond</strong> : la commune et la station de ski. C&apos;est là
          qu&apos;on skie, et là qu&apos;est notre appartement.
        </li>
        <li>
          <strong>Albiez-le-Vieux</strong> : le nom de la commune jusqu&apos;en 1972. On
          l&apos;emploie encore pour le Chef-Lieu, le cœur du village, où se trouvent la mairie
          et l&apos;église.
        </li>
        <li>
          <strong>Albiez-le-Jeune</strong> : la commune voisine, plus bas, sur le plateau qui
          domine Saint-Jean-de-Maurienne. 139 habitants en 2023. Elle n&apos;est pas reliée au
          domaine skiable.
        </li>
      </ul>

      <h2>Albiez-le-Vieux est devenu Albiez-Montrond en 1972</h2>
      <p>
        Le 20 septembre 1972, Albiez-le-Vieux s&apos;est associé à sa voisine Montrond et a pris
        le nom d&apos;Albiez-Montrond. Montrond est restée commune associée, avec un maire
        délégué. « Albiez » viendrait d&apos;un domaine gallo-romain, <em>Albiacum</em>, et
        « Montrond » du latin <em>mons rotundus</em>, le mont arrondi. Dès 1040, les textes
        distinguent deux Albiez : <em>Albieys vetulum</em>, le vieux, et{" "}
        <em>Albieys juvenculum</em>, le jeune.
      </p>
      <p>
        Aujourd&apos;hui, Albiez-Montrond rassemble une douzaine de villages et hameaux, de
        Gevoudaz, tout en bas, au Mollard, tout en haut : le Chef-Lieu (aussi appelé le Plan),
        La Ville, les Collet, La Saussaz, la Villette, le Chalmieux, le Gouthier, les Rieux sur
        Montrond…
      </p>

      <h2>Albiez-le-Jeune, la commune voisine</h2>
      <p>
        C&apos;est une commune à part entière, au nord-est d&apos;Albiez-Montrond. Ses deux
        petits téléskis se sont arrêtés dans les années 1990, et aucune navette ne la relie aux
        pistes : pour skier, on monte en voiture à Albiez-Montrond. Les deux villages partagent
        des fêtes, comme{" "}
        <Link href="/fr/guide/celti-cimes-festival-albiez">Celti&apos;Cimes</Link>. Du col du
        Mollard, on voit Albiez-le-Jeune en contrebas. À vélo, la D80 par Albiez-le-Jeune est
        l&apos;autre montée vers le col (voir{" "}
        <Link href="/fr/guide/col-du-mollard-velo">le col du Mollard à vélo</Link>).
      </p>

      <h2>Où est la station ?</h2>
      <p>
        Les pistes partent de deux endroits d&apos;Albiez-Montrond. Le premier est le
        Chef-Lieu, d&apos;où part le télésiège du Grand Loup. Le second est le Mollard, plus
        haut, près du col, d&apos;où part celui des Échaux. Montrond n&apos;est pas sur le
        domaine (voir{" "}
        <Link href="/fr/guide/domaine-skiable-albiez-secteur-mollard">
          le domaine skiable d&apos;Albiez
        </Link>
        ). Les deux communes ont le même code postal, 73300 : pour le GPS, tapez
        « Albiez-Montrond ». L&apos;accès au Mollard est détaillé dans{" "}
        <Link href="/fr/guide/venir-a-albiez-montrond">venir à Albiez-Montrond</Link>.
      </p>
      <p>
        Pendant la saison, un{" "}
        <a href={PROPERTY.links.skibus} target="_blank" rel="noopener noreferrer">
          skibus gratuit
        </a>{" "}
        relie tous les jours le bas du village, le Chef-Lieu et le Mollard. Depuis notre
        appartement, au Mollard, vous n&apos;en avez pas besoin pour skier : les pistes sont à
        250 m. Il est en revanche bien pratique pour rejoindre le cinéma et la salle des fêtes,
        et profiter des soirées de l&apos;équipe d&apos;animation d&apos;Albiez.
      </p>

      <h2>Et l&apos;Opinel ?</h2>
      <p>
        Le couteau Opinel est né à Albiez-le-Vieux. En 1890, Joseph Opinel, 18 ans, forge le
        premier dans l&apos;atelier de son père, au hameau de Gevoudaz. La place du Chef-Lieu
        porte son nom, et la route Opinel, environ 16 km, la relie au musée Opinel de
        Saint-Jean-de-Maurienne.
      </p>

      <h2>Loger à Albiez</h2>
      <p>
        Pour skier sans prendre la voiture,{" "}
        <Link href="/fr">notre appartement</Link> est au Mollard, à 250 m des pistes.
      </p>
    </>
  );
}
