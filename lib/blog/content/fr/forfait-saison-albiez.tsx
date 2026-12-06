import Link from "next/link";
import { PROPERTY } from "@/lib/property";

/*
 * Tarifs de la saison 2026-2027, relevés le 8 novembre 2026 sur station-albiez.com
 * (accueil et page /fr/tarifs2), revus le 6 décembre 2026 après la fin de la prévente
 * à -50 % (2 décembre) : le forfait saison enfant est affiché à 335 € (355 € le 8/11).
 * À reprendre chaque automne.
 */
export default function Article() {
  return (
    <>
      <p className="lead">
        Le forfait saison d'Albiez coûte <strong>497 €</strong> pour un adulte. Le domaine
        ouvre du samedi 19 décembre 2026 au dimanche 21 mars 2027. Reste à savoir à partir
        de combien de jours il est rentable : les tarifs à la journée et à la semaine
        répondent à la question.
      </p>

      <h2>Les prix du forfait saison 2026-2027</h2>
      <ul>
        <li>
          <strong>Adulte</strong> (12 à 64 ans) : <strong>497 €</strong>
        </li>
        <li>
          <strong>Enfant</strong> (5 à 11 ans) : <strong>335 €</strong>
        </li>
        <li>
          <strong>Senior</strong> (65 à 74 ans) : <strong>457 €</strong>
        </li>
        <li>
          <strong>Moins de 5 ans et 75 ans et plus</strong> : forfait gratuit, à retirer en
          caisse avec un justificatif d'âge
        </li>
      </ul>
      <p>
        À noter : un adolescent de 12 ans paie déjà le tarif adulte. Cette saison, la
        station a aussi vendu le forfait saison à moitié prix en prévente, jusqu'au
        2 décembre 2026 : si l'offre revient à l'automne 2027, le calcul change (voir plus
        bas).
      </p>

      <h2>Ce qu'il faut comparer</h2>
      <p>
        Les forfaits qui servent de point de comparaison, au tarif adulte / enfant / senior :
      </p>
      <ul>
        <li>
          <strong>Journée</strong> : 32,50 € / 27,50 € / 30 €
        </li>
        <li>
          <strong>6 jours</strong> : 177 € / 140 € / 158 €
        </li>
        <li>
          <strong>8 jours</strong> : 215 € / 168 € / 192 €
        </li>
        <li>
          <strong>Week-end</strong> (samedi et dimanche) : 40,50 € / 36,50 € / 38,50 €
        </li>
        <li>
          <strong>Samedi</strong> : 14 € pour tous en l'achetant en ligne avant le mercredi
          0 h (donc au plus tard le mardi soir), 16 € sinon
        </li>
      </ul>

      <h2>À partir de quand il est rentable</h2>
      <h3>Il faut trois semaines de ski</h3>
      <p>
        À 497 €, le forfait adulte vaut un peu plus de <strong>quinze journées</strong> au
        tarif plein. En pratique :
      </p>
      <ul>
        <li>
          <strong>Une semaine</strong> (6 jours, 177 €) : le forfait saison ne se justifie
          pas.
        </li>
        <li>
          <strong>Deux semaines</strong> (2 × 177 = 354 €) : toujours pas.
        </li>
        <li>
          <strong>Trois semaines</strong> (3 × 177 = 531 €) : le forfait saison fait gagner
          34 € par adulte.
        </li>
        <li>
          <strong>Les week-ends seuls</strong> : douze week-ends coûtent 486 € ; il devient
          rentable au treizième, sur les quatorze de la saison.
        </li>
      </ul>
      <p>
        Même logique pour un enfant : 335 € contre 140 € la semaine, donc rentable à la
        troisième semaine (420 €). Pour un senior, 457 € contre 158 €, même conclusion
        (474 € les trois semaines).
      </p>
      <h3>Si la prévente à moitié prix revient</h3>
      <p>
        Cette saison, jusqu'au 2 décembre, le forfait adulte se vendait 249 €. À ce prix,
        deux semaines (354 €) suffisaient à l'amortir. Si la station renouvelle l'offre à
        l'automne 2027, c'est le moment de l'acheter pour ceux qui skient deux semaines ou
        plus dans l'hiver.
      </p>
      <h3>Le cas où il ne sert à rien : un ou deux séjours d'une semaine</h3>
      <p>
        Pour <strong>un seul séjour</strong> d'une semaine, ou d'un peu plus, le forfait
        saison ne se rattrape pas : huit jours d'affilée coûtent 215 € avec le forfait
        8 jours. Deux séjours d'une semaine dans l'hiver non plus. Et pour quelques samedis
        isolés, le samedi à 14 € en ligne bat tout le reste.
      </p>

      <h2>Pour une famille</h2>
      <p>
        La station propose un <strong>Pack Famille 6 jours</strong> (deux adultes et deux
        jeunes de 5 à 17 ans) à 604 € en ligne — en l'achetant au plus tard trois jours avant
        le premier jour de ski — et 619 € en caisse. C'est lui qu'il faut comparer au forfait
        saison :
      </p>
      <ul>
        <li>
          Deux adultes et deux enfants de 5 à 11 ans, en forfait saison : 2 × 497 + 2
          × 335 = <strong>1 664 €</strong>.
        </li>
        <li>
          La même famille en Pack Famille : 604 € pour une semaine, 1 208 € pour deux,{" "}
          <strong>1 812 € pour trois</strong>.
        </li>
      </ul>
      <p>
        Une ou deux semaines : le pack. Trois semaines ou plus : le forfait saison, avec un
        peu moins de 150 € d'écart. Avec deux ados de 12 à 17 ans, comptés comme adultes
        dans le forfait saison (4 × 497 = 1 988 €), le pack reste moins cher même sur trois
        semaines.
      </p>

      <h2>Avant de commander</h2>
      <ul>
        <li>
          Une <strong>photo d'identité récente</strong> (sans couvre-chef ni lunettes de
          soleil) et un <strong>justificatif d'âge</strong> sont demandés à la commande, en
          ligne comme en caisse.
        </li>
        <li>
          Le forfait est sur une carte mains-libres rechargeable en ligne. Retrait aux
          caisses du <strong>Chef-lieu</strong> ou du <strong>Mollard</strong> — celle du
          Mollard est au front de neige, à 250 m de l'appartement.
        </li>
        <li>
          L'assurance Carré Neige se prend en supplément, au panier.
        </li>
        <li>
          La page de la station renvoie à un astérisque sur « domaine skiable » sans dire ce
          qu'il recouvre. Le forfait saison vaut pour le domaine d'Albiez ; pour une journée
          aux{" "}
          <a href={PROPERTY.links.sybelles} target="_blank" rel="noopener noreferrer">
            Sybelles
          </a>
          , la station vend à part un forfait « 5 jours Albiez + 1 jour Sybelles » (200 € adulte, 166 € enfant), avec un accès par Saint-Jean-d'Arves.
        </li>
      </ul>

      <div className="facts">
        <p>
          <strong>Acheter en ligne</strong> —{" "}
          <a href={PROPERTY.links.resort} target="_blank" rel="noopener noreferrer">
            station-albiez.com
          </a>
          <br />
          Les prix ci-dessus sont ceux affichés par la station le 6 décembre 2026 : le
          montant qui fait foi est celui du panier.
        </p>
      </div>

      <p>
        Voir aussi :{" "}
        <Link href="/fr/guide/domaine-skiable-albiez-secteur-mollard">
          skier à Albiez depuis le secteur Mollard
        </Link>
        , <Link href="/fr/guide/louer-ses-skis-a-albiez">louer ses skis à Albiez</Link>,{" "}
        <Link href="/fr/guide/cours-de-ski-esf-albiez">les cours de l'ESF</Link> et{" "}
        <Link href="/fr/ski">la page hiver du logement</Link>.
      </p>
    </>
  );
}
