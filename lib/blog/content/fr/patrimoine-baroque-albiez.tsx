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

/* Sources : voir l'en-tête de lib/heritage.ts. */

const L = "fr";
const n = (v: number) => num(L, v);
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function Article() {
  return (
    <>
      <p className="lead">
        Deux églises, des chapelles dans les hameaux, et à Montrond un retable baroque sculpté
        il y a plus de trois siècles. Le patrimoine d&apos;Albiez est à quelques minutes de
        voiture de l&apos;appartement, et une partie se découvre à pied.
      </p>

      <h2>L&apos;église Saint-Michel, au Chef-Lieu</h2>
      <p>
        L&apos;église du Chef-Lieu, l&apos;ancien Albiez-le-Vieux, est à {n(KM.chefLieu)} km
        par la route. Son clocher en pierre domine le village, au centre de la photo
        ci-dessous. Elle conserve une <em>Assomption avec saint Michel et sainte Madeleine</em>,
        signée G. Dufour et datée de 1674, inscrite au titre des monuments historiques depuis
        1991.
      </p>
      <p>
        D&apos;après la page de la commune, elle est ouverte au public tous les jours, de 9 h à
        19 h. La place Opinel, au Chef-Lieu, rappelle que le couteau Opinel est né à Albiez
        (voir{" "}
        <Link href="/fr/guide/albiez-le-vieux-albiez-le-jeune-montrond">
          Albiez-le-Vieux, Albiez-le-Jeune, Montrond
        </Link>
        ).
      </p>
      <ArticleImage
        src="blog/chef-lieu-albiez-eglise-saint-michel.jpg"
        alt="Le Chef-Lieu d'Albiez-Montrond au printemps, dominé par le clocher de l'église Saint-Michel"
        caption="Le Chef-Lieu et le clocher de Saint-Michel, en mai. Photo Florian Pépellin, CC BY-SA 4.0, Wikimedia Commons."
      />

      <h2>L&apos;église Saint-Nicolas de Montrond</h2>
      <p>
        C&apos;est l&apos;église de la photo de couverture, au pied des Aiguilles d&apos;Arves,
        à {n(KM.montrond)} km (environ 10 minutes). Une église est attestée à Montrond dès 1184 ;
        l&apos;actuelle a été reconstruite à partir de 1674, et son clocher date de 1861. Elle
        a été restaurée de 1993 à 2002 et fait partie des{" "}
        <a href={BAROQUE_ROUTES_URL} {...ext}>
          Chemins du baroque
        </a>{" "}
        de Savoie.
      </p>
      <p>
        La pièce maîtresse est le maître-autel. Son retable en bois peint et doré, de près de
        six mètres de haut, a été sculpté en 1688 par Claude Borrelin et Jean Symond ; la toile,{" "}
        <em>la Vierge avec saint Nicolas et saint Barthélemy</em>, est de Gabriel Dufour, en
        1690. L&apos;ensemble est classé au titre des monuments historiques depuis 1995. Sur
        l&apos;autel latéral de saint Antoine, une autre toile est signée Jomard, en 1689.
      </p>
      <p>
        Saint-Nicolas n&apos;est pas en accès libre. L&apos;été, des visites ont lieu le
        jeudi (en 2022, de 16 h à 18 h) ; le reste de l&apos;année, Maurienne Tourisme indique
        une ouverture sur demande auprès de {SAINT_NICOLAS_KEYHOLDER.name}&nbsp;:{" "}
        <a href={SAINT_NICOLAS_KEYHOLDER.phoneHref}>{SAINT_NICOLAS_KEYHOLDER.phone}</a>. Même
        fermée, elle vaut le détour pour sa silhouette devant les Aiguilles.
      </p>

      <h2>Les chapelles des hameaux</h2>
      <p>Plusieurs hameaux ont leur chapelle, et certaines abritent des œuvres protégées :</p>
      <ul>
        <li>
          <strong>Notre-Dame-de-Grâce</strong>, au Collet d&apos;En-Bas ({n(KM.colletDEnBas)} km) :
          le seul édifice de la commune inscrit aux monuments historiques, depuis 1988.
        </li>
        <li>
          <strong>Saint-Roch</strong>, au Chalmieu ({n(KM.chalmieu)} km) : deux Vierges à
          l&apos;Enfant et un tableau de Charles Favre peint en 1732.
        </li>
        <li>
          <strong>Saint-Bernard-de-Menthon</strong>, à La Villette, entre le Chef-Lieu et le
          Mollard : une Vierge à l&apos;Enfant du XVII<sup>e</sup> siècle.
        </li>
        <li>
          <strong>La chapelle du Mollard</strong>, dédiée à l&apos;Immaculée Conception, à
          environ {n(MOLLARD_CHAPEL_WALK_M)} m à pied de l&apos;appartement, chemin de la
          Chapelle : un saint Joseph portant l&apos;Enfant, du XIX<sup>e</sup> siècle.
        </li>
      </ul>
      <p>Les chapelles ne sont pas ouvertes en permanence ; elles jalonnent les promenades.</p>

      <h2>L&apos;écomusée du Mollard</h2>
      <p>
        Au Mollard même, chemin de l&apos;Adret, l&apos;écomusée « Le Temps d&apos;Antan »
        raconte le travail des femmes en montagne au début du XX<sup>e</sup> siècle : ustensiles
        de cuisine, costumes, métiers à tisser, jouets, meubles. Pendant la visite, on apprend
        aussi à fabriquer son beurre.
      </p>
      <p>
        L&apos;été, la visite est guidée, le jeudi de {ECOMUSEUM.from} h à {ECOMUSEUM.to} h,
        sur réservation (horaires des dernières saisons) ; le reste de l&apos;année, une
        ouverture est possible sur demande. Entrée {euro(L, ECOMUSEUM.adult)},{" "}
        {euro(L, ECOMUSEUM.child)} pour les moins de {ECOMUSEUM.childUnder} ans, en espèces ou
        par chèque. Réservation&nbsp;:{" "}
        <a href={ECOMUSEUM.phoneHref}>{ECOMUSEUM.phone}</a>.
      </p>

      <h2>À pied : le tour du Rival</h2>
      <p>
        Le tour du Rival est une boucle facile de {n(RIVAL_LOOP.km)} km (environ{" "}
        {RIVAL_LOOP.hours} h). Il part de la place Opinel, où se trouve le four à pain du
        village, traverse la <Link href="/fr/guide/foret-du-rival">forêt du Rival</Link>,
        passe à La Villette puis à la chapelle du Mollard, et revient par le col. Comme il
        passe au Mollard, vous pouvez le prendre en route depuis l&apos;appartement, sans
        descendre au Chef-Lieu. Le sentier entre La Villette et le col du Mollard était
        autrefois le chemin des écoliers.
      </p>

      <h2>Avec un guide</h2>
      <p>
        La Fondation FACIM organise des visites commentées des églises baroques de Savoie : à
        Saint-Nicolas, une visite a eu lieu le 19 septembre 2026, pour les Journées du
        patrimoine. Nous n&apos;avons pas trouvé de date à Albiez cet hiver ; le programme est
        sur le site des{" "}
        <a href={BAROQUE_ROUTES_URL} {...ext}>
          Chemins du baroque
        </a>
        . Yves Vionnet, accompagnateur en montagne à Albiez (
        <a href={PROPERTY.links.mountainGuide} {...ext}>
          Albiez Randonnée Patrimoine
        </a>
        ), propose une sortie « traite des vaches en raquettes », labellisée rando patrimoine
        FACIM.
      </p>

      <h2>Et Albiez-le-Jeune ?</h2>
      <p>
        La commune voisine, à {n(KM.albiezLeJeune)} km, a son église Saint-Germain, construite
        en 1820 et présentée par Maurienne Tourisme comme la première église de style
        néo-classique sarde de la vallée. En 2023, un circuit d&apos;été reliait les églises des
        deux Albiez : Saint-Germain, Saint-Michel et Saint-Nicolas.
      </p>

      <h2>Les ouvertures</h2>
      <p>
        Les horaires publiés datent de plusieurs saisons. Pour les chapelles, le circuit des
        églises et l&apos;état des sentiers en hiver, appelez l&apos;office de
        tourisme avant de partir&nbsp;:{" "}
        <a href={TOURIST_OFFICE.phoneHref}>{TOURIST_OFFICE.phone}</a>.
      </p>

      <h2>Loger au Mollard</h2>
      <p>
        <Link href="/fr">Notre appartement</Link> est au Mollard, comme la chapelle et
        l&apos;écomusée, qui se rejoignent à pied. L&apos;hiver, Saint-Michel et
        les extérieurs se glissent entre deux journées de ski ; l&apos;intérieur de
        Saint-Nicolas se visite surtout l&apos;été.
      </p>
    </>
  );
}
