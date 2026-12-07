import Link from "next/link";
import { PROPERTY } from "@/lib/property";

/*
 * Sources relevées le 8 décembre 2026 :
 * - étude ClimSnow de la commune (PROPERTY.links.climSnowStudy, 27 avril 2024) : neige de
 *   culture sur 33 % de la surface des pistes, carte des zones équipées (bas du domaine,
 *   Mollard, liaison vers le Chef-Lieu, bas du Grand Loup), 46 334 m³ d'eau par saison en
 *   moyenne (2012-2020), indices de fiabilité 83 / 89 % (1986-2015) et 84 % vers 2050
 *   (RCP8.5, avec neige de culture), mauvaises saisons de 20 % à environ 50 % en 2050 (neige
 *   naturelle damée, RCP8.5), zones fragiles sous 1 650-1 700 m ;
 * - l'hôte : le lac du Mollard est une retenue artificielle pour la neige de culture ; deux
 *   ESF, repli des cours au Mollard quand la neige manque en bas ;
 * - fiche Explore Maurienne de la visite (PROPERTY.links.snowFactoryVisit).
 * Ni température de production ni nombre d'enneigeurs : aucune source sérieuse.
 */
export default function Article() {
  return (
    <>
      <p className="lead">
        Un hiver peut commencer sec. À Albiez, un tiers des pistes est équipé en neige de
        culture : c&apos;est ce qui permet d&apos;ouvrir quand le ciel n&apos;a pas suivi. Où
        elle est produite, d&apos;où vient l&apos;eau, ce qu&apos;elle garantit vraiment, et
        comment visiter l&apos;usine à neige.
      </p>

      <h2>Un tiers des pistes, celles du bas</h2>
      <p>
        D&apos;après{" "}
        <a href={PROPERTY.links.climSnowStudy} target="_blank" rel="noopener noreferrer">
          l&apos;étude ClimSnow commandée par la commune
        </a>{" "}
        en 2024, la neige de culture couvre un tiers de la surface des pistes. Elle équipe le
        bas du domaine : le front de neige du Mollard, les pistes qui descendent du Mollard
        vers le Chef-Lieu, et le bas du secteur du Grand Loup, autour du Chef-Lieu. Ce sont les
        zones les plus exposées au redoux. Le haut du domaine, vers les Aplanes, compte sur la
        neige naturelle.
      </p>

      <h2>L&apos;eau vient du lac du Mollard</h2>
      <p>
        Le lac du Mollard est un lac artificiel : c&apos;est la retenue qui alimente les
        enneigeurs. L&apos;été, on s&apos;y baigne (voir{" "}
        <Link href="/fr/guide/lac-du-mollard-baignade">le lac du Mollard</Link>). La
        production consomme en moyenne environ 46 000 m³ d&apos;eau par saison.
      </p>

      <h2>Comment on fabrique la neige</h2>
      <p>
        La neige de culture, c&apos;est de l&apos;eau pulvérisée en fines gouttelettes dans un
        air assez froid, qui gèlent avant de toucher le sol. Il faut du froid et peu de vent.
        Les nivoculteurs profitent des nuits froides dès novembre pour poser une sous-couche
        avant l&apos;ouverture.
      </p>

      <h2>Visiter l&apos;usine à neige</h2>
      <p>
        Tous les jeudis de l&apos;hiver à 14 h, le domaine skiable fait découvrir le métier de
        nivoculteur à l&apos;usine à neige du Plan d&apos;eau, 51 chemin du Loup, à quelques
        minutes à pied de l&apos;appartement. C&apos;est gratuit, pour des groupes de 4 à 15
        personnes. La réservation est obligatoire aux caisses des remontées mécaniques, avant
        le mercredi midi (voir{" "}
        <a href={PROPERTY.links.snowFactoryVisit} target="_blank" rel="noopener noreferrer">
          la fiche de la visite
        </a>
        ).
      </p>

      <h2>Ce qu&apos;elle garantit, et ce qu&apos;elle ne garantit pas</h2>
      <p>
        Lors des hivers peu enneigés de 1986 à 2015, on pouvait ouvrir 83 % du domaine avec la
        seule neige naturelle damée, et 89 % avec la neige de culture. Vers 2050, dans le
        scénario le plus pessimiste, ce serait encore 84 % avec la neige de culture, mais les
        mauvaises saisons deviendraient plus fréquentes : 5 sur 10 au lieu de 2 sur 10. Les
        zones les plus fragiles sont celles sous 1 650 à 1 700 m. Quand la neige manque en
        bas, les cours des deux écoles ESF, celle du Mollard et celle du Chef-Lieu, peuvent
        démarrer au Mollard, plus haut.
      </p>

      <h2>Suivre la neige avant de venir</h2>
      <p>
        Les webcams, la hauteur de neige et les prévisions sont dans{" "}
        <Link href="/fr/guide/webcam-enneigement-albiez">webcams et enneigement</Link>.
      </p>

      <h2>Loger au pied des pistes</h2>
      <p>
        <Link href="/fr/ski#reserver">L&apos;appartement</Link> est à 250 m du front de neige
        du Mollard.
      </p>
    </>
  );
}
