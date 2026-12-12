import Link from "next/link";
import { PROPERTY } from "@/lib/property";

export default function Article() {
  return (
    <>
      <p className="lead">
        Il n'y a pas de machine à laver dans{" "}
        <Link href="/fr">l'appartement</Link>. Sur un week-end, ça ne compte pas ; l'été,
        quand on reste deux semaines, on a envie d'une lessive au milieu du séjour. Trois
        laveries en libre-service sont à portée, et chacune se combine avec une sortie qu'on
        fait de toute façon.
      </p>

      <h2>Les trois laveries les plus proches</h2>
      <h3>Saint-Jean-de-Maurienne, au Carrefour Market</h3>
      <p>
        La plus pratique : elle est <strong>ouverte 24 h/24, 7 jours sur 7</strong>, sur le
        parking du supermarché où l'on fait le gros des courses. Les machines vont de 6 à
        30 kg, la lessive est intégrée, et l'on paie en espèces ou par carte.
      </p>
      <div className="facts">
        <p>
          <strong>Où</strong> : parking du Carrefour Market, chemin de Combe Paillarde,
          73300 Saint-Jean-de-Maurienne, à 18 km d'Albiez (20 à 25 min).
        </p>
      </div>

      <h3>Saint-Jean-de-Maurienne, en centre-ville</h3>
      <p>
        Place du Marché, <strong>de 7 h à 21 h 30, tous les jours</strong>. Même exploitant
        que celle du Carrefour, avec un avantage : la disponibilité des machines se consulte
        en ligne avant de descendre.
      </p>
      <div className="facts">
        <p>
          <strong>Horaires et machines libres</strong> :{" "}
          <a href={PROPERTY.links.laundry} target="_blank" rel="noopener noreferrer">
            maurienne-laveries.com
          </a>
        </p>
      </div>

      <h3>Saint-Sorlin-d'Arves, de l'autre côté du col du Mollard</h3>
      <p>
        Au pied de la résidence L'Orée des Pistes, <strong>toute l'année de 7 h à 22 h</strong>
        , avec 4 machines et 2 sèche-linge. Attention : <strong>espèces uniquement</strong>.
      </p>
      <div className="facts">
        <p>
          <strong>Où</strong> : Saint-Sorlin-d'Arves, à 12 km par le col du Mollard (15 à
          20 min), sans redescendre dans la vallée.{" "}
          <a
            href={PROPERTY.links.laundrySaintSorlin}
            target="_blank"
            rel="noopener noreferrer"
          >
            Fiche de la station
          </a>
        </p>
      </div>

      <h2>L'été et hors saison : la lessive du milieu de séjour</h2>
      <p>
        C'est le cas le plus courant : deux semaines de vacances d'été, des tenues de
        randonnée ou de vélo qui tournent, et une lessive à faire vers le milieu du séjour.
      </p>
      <p>
        <strong>Le jour des courses, à Saint-Jean.</strong> On lance la machine au Carrefour
        Market, on fait{" "}
        <Link href="/fr/guide/faire-ses-courses-a-albiez">les courses</Link> pendant le
        lavage, on remonte avec le linge propre. Hors saison, le Sherpa du Mollard est
        fermé et l'on descend de toute façon à Saint-Jean : notre article{" "}
        <Link href="/fr/guide/albiez-hors-saison">Albiez hors saison</Link> dit ce qui reste
        ouvert.
      </p>
      <p>
        <strong>Une demi-journée à Saint-Sorlin-d'Arves.</strong> On lance la machine, et le
        temps du lavage se passe au village :
      </p>
      <ul>
        <li>
          la boutique de la{" "}
          <Link href="/fr/guide/fromagerie-cooperative-beaufort-des-arves">
            Fromagerie coopérative du Beaufort des Arves
          </Link>
          , installée à Saint-Sorlin même ;
        </li>
        <li>
          en saison, la fête du village (fabrication du Beaufort à l'ancienne, cors des
          Alpes) et, le 15 août, la fête des associations et son feu d'artifice : voir{" "}
          <Link href="/fr/guide/fetes-vallee-des-arves">les fêtes de la vallée des Arves</Link>{" "}
          ;
        </li>
        <li>
          la route du col de la Croix de Fer, qui part du village : les randonneurs y
          trouvent les lacs au départ du col, les cyclistes un des grands cols de la{" "}
          <Link href="/fr/guide/col-du-mollard-velo">boucle du Mollard</Link>.
        </li>
      </ul>

      <h2>L'hiver</h2>
      <p>
        Sur une semaine de ski, la lessive se fait rarement, mais elle a les mêmes deux
        options :
      </p>
      <ul>
        <li>
          <strong>À Saint-Jean</strong>, en même temps que les courses ou la{" "}
          <Link href="/fr/guide/recharger-voiture-electrique-albiez">
            recharge de la voiture électrique
          </Link>
          .
        </li>
        <li>
          <strong>À Saint-Sorlin</strong>, le jour où l'on va skier aux Sybelles : Saint-Sorlin
          en est la porte d'entrée la plus proche (voir{" "}
          <Link href="/fr/guide/stations-voisines-albiez">les stations voisines</Link>). La
          laverie est sur le chemin, à l'aller ou au retour.
        </li>
      </ul>

      <h2>Bon à savoir</h2>
      <ul>
        <li>
          <strong>Prévoyez des espèces</strong> pour Saint-Sorlin ; à Saint-Jean, la carte
          passe.
        </li>
        <li>
          <strong>Lisez l'étiquette</strong> des vêtements techniques (ski, vélo,
          randonnée) : certains supportent mal le sèche-linge.
        </li>
        <li>
          <strong>À Saint-Jean, la lessive est fournie</strong> par les machines ; apportez
          la vôtre si vous avez vos habitudes.
        </li>
      </ul>
    </>
  );
}
