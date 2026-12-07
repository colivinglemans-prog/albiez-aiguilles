import Link from "next/link";
import { PROPERTY } from "@/lib/property";

/*
 * Sources relevées le 6 décembre 2026 :
 * - fiche horaire S33 été 2026 (Cars Région Savoie, PDF lié depuis la page de la ligne sur
 *   laregionvoustransporte.fr) : transport à la demande, arrêts, horaires du samedi, tarifs ;
 * - altibus.com, « Les fiches horaires » : S33 en hiver du 19 décembre 2026 au 10 avril 2027 ;
 * - laregionvoustransporte.fr : horaires d'hiver 2026-2027 annoncés « prochainement » ;
 * - explore-maurienne.com (office de tourisme), page « Accès et informations pratiques » :
 *   navette depuis la gare SNCF, taxi La Rua.
 * - photo de la gare : altibus.com, reprise avec le crédit « Altibus » (décision de l'hôte,
 *   le 6 décembre 2026 : l'article promeut leur ligne).
 * Temps de route, gare et aéroports : `public/llms.txt`. À revérifier chaque saison.
 */
export default function Article() {
  return (
    <>
      <p className="lead">
        Albiez-Montrond est à 18 km de Saint-Jean-de-Maurienne, au-dessus de la vallée de la
        Maurienne. On y monte en voiture par une route déneigée tout l&apos;hiver, ou sans
        voiture grâce au TGV et à la navette S33. Une fois arrivé, tout se fait à pied.
      </p>

      <h2>En voiture</h2>
      <p>
        Par l&apos;autoroute A43, sortie Saint-Jean-de-Maurienne, puis la route d&apos;Albiez,
        déneigée tout l&apos;hiver. Les temps ci-dessous sont donnés hors bouchons : les
        samedis d&apos;hiver les allongent nettement.
      </p>
      <ul>
        <li>
          <strong>Saint-Jean-de-Maurienne</strong> : 18 km, environ 20 à 25 min
        </li>
        <li>
          <strong>Chambéry</strong> : 90 km, environ 1 h 15
        </li>
        <li>
          <strong>Grenoble</strong> : 120 km, environ 1 h 30
        </li>
        <li>
          <strong>Turin</strong> : 150 km, environ 2 h à 2 h 30 (tunnel du Fréjus, à péage)
        </li>
        <li>
          <strong>Genève</strong> : 180 km, environ 2 h 20
        </li>
        <li>
          <strong>Lyon</strong> : 190 km, environ 2 h 20 à 2 h 30
        </li>
        <li>
          <strong>Paris</strong> : 660 km, environ 7 h
        </li>
      </ul>
      <p>
        Du 1er novembre au 31 mars, pneus hiver ou chaînes sont obligatoires en Savoie. Tout
        est expliqué dans notre article{" "}
        <Link href="/fr/guide/pneus-neige-chaines-albiez">
          Monter à Albiez en hiver : pneus, chaînes, chaussettes et route
        </Link>
        .
      </p>

      <h2>En train jusqu&apos;à Saint-Jean-de-Maurienne</h2>
      <p>
        La gare la plus proche est <strong>Saint-Jean-de-Maurienne-Arvan</strong>, à 18 km.
        Elle est desservie par des <strong>TGV directs depuis Paris Gare de Lyon</strong>{" "}
        (environ 3 h 40, quelques trains par jour) et par un train direct pour Turin
        (1 h 56). Pour les derniers kilomètres, deux solutions : la navette S33 ou le taxi.
      </p>

      <h3>La navette S33, de la vallée à Albiez</h3>
      <p>
        La ligne S33 des Cars Région relie la gare routière de Saint-Jean-de-Maurienne, point de
        correspondance avec les trains, à Albiez-Montrond. Elle traverse le village puis
        monte au Mollard. Descendez à l&apos;arrêt <strong>Le Col du Mollard</strong> : il est
        à 250 m de <Link href="/fr">l&apos;appartement</Link>.
      </p>
      <p>
        C&apos;est un <strong>transport à la demande</strong> : le car ne circule que si
        quelqu&apos;un l&apos;a réservé. Il faut donc{" "}
        <strong>réserver au moins 48 heures avant</strong>, au 04 8000 7000 ou sur le site
        des Cars Région Savoie. Les bagages sont compris dans le prix du billet.
      </p>
      <ul>
        <li>
          <strong>L&apos;hiver</strong> : la ligne circule du 19 décembre 2026 au 10 avril
          2027. Les horaires de la saison ne sont pas encore publiés : ils le seront sur la
          page de la ligne, lien ci-dessous.
        </li>
        <li>
          <strong>L&apos;été</strong> : en 2026, la navette roulait le samedi, du 4 juillet au
          29 août, avec deux montées (départs de Saint-Jean à 12 h 05 et 16 h 10, une heure
          de trajet) et deux descentes.
        </li>
      </ul>
      <p>Hors de ces deux périodes, la ligne ne circule pas : seul le taxi monte à Albiez.</p>
      <p>
        Avant de réserver votre train, vérifiez l&apos;horaire de la navette du jour : les
        départs sont peu nombreux, et c&apos;est le car qui décide de l&apos;heure à laquelle
        il faut être à Saint-Jean.
      </p>

      <div className="facts">
        <p>
          <strong>Tarifs</strong> (été 2026) : 12,50 € l&apos;aller simple, 21 € l&apos;aller-retour ;
          8,90 € et 15 € pour les moins de 26 ans ; gratuit pour les moins de 2 ans. 10 % de
          remise en achetant en ligne plus de 48 heures avant le départ.
        </p>
        <p>
          <strong>Horaires et réservation</strong> :{" "}
          <a
            href="https://www.laregionvoustransporte.fr/cars-region/cars-region-de-la-savoie/ligne/s33-saint-jean-de-maurienne-albiez/"
            target="_blank"
            rel="noopener noreferrer"
          >
            ligne S33 Saint-Jean-de-Maurienne / Albiez
          </a>{" "}
          ou au 04 8000 7000 (du lundi au samedi, de 8 h à 19 h).
        </p>
      </div>

      <h3>Le taxi</h3>
      <p>
        Pour arriver à une heure où la navette ne roule pas, ou à plusieurs avec beaucoup de
        bagages, le taxi monte de la gare jusqu&apos;au Mollard en 20 à 25 minutes.
        L&apos;office de tourisme indique le <strong>Taxi La Rua</strong>, qui organise les
        transferts entre la vallée et Albiez (coordonnées sur la page{" "}
        <a
          href="https://www.explore-maurienne.com/stations-villages/albiez-montrond/acces-et-informations-pratiques/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Accès et informations pratiques
        </a>
        ). Mieux vaut réserver à l&apos;avance, surtout un samedi d&apos;hiver.
      </p>

      <h2>En avion</h2>
      <p>
        L&apos;aéroport le plus proche est <strong>Chambéry-Savoie</strong>, à environ
        1 h 30 de route. Grenoble-Isère et Lyon Saint-Exupéry sont à environ 2 h à 2 h 15,
        Genève et Turin-Caselle à environ 2 h 30.
      </p>

      <h2>Sur place, tout se fait à pied</h2>
      <p>
        Une fois à l&apos;appartement, la voiture peut rester garée toute la semaine.
        L&apos;hiver, le front de neige, les pistes, l&apos;École du Ski Français, les loueurs
        de skis et le supermarché sont <strong>à 250 m à pied</strong> : pas besoin de
        navette pour skier.{" "}
        <a href={PROPERTY.links.skibus} target="_blank" rel="noopener noreferrer">
          Le skibus
        </a>{" "}
        gratuit, qui relie le bas du village, le Chef-Lieu et le Mollard, sert en revanche à
        rejoindre le cinéma et la salle des fêtes pour les soirées organisées par l&apos;équipe
        d&apos;animation d&apos;Albiez. L&apos;été, le lac du Mollard est à 350 m et le centre équestre à
        300 m.
      </p>
      <p>
        Si vous venez en voiture, le parking de la résidence est gratuit, à 50 m de
        l&apos;appartement, marches comprises : le chemin en compte une cinquantaine jusqu&apos;au
        dernier étage, à savoir si vous avez une poussette ou de grosses valises. Pour savoir quoi
        acheter avant de monter, lisez{" "}
        <Link href="/fr/guide/faire-ses-courses-a-albiez">faire ses courses à Albiez</Link>.
      </p>
    </>
  );
}
