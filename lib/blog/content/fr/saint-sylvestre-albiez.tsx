import Link from "next/link";
import { longDate, num } from "@/lib/neighbour-resorts";
import { TOURIST_OFFICE } from "@/lib/heritage";
import {
  ALBIEZ_NYE as A,
  CHRISTMAS_HOLIDAYS as HOL,
  C_SHOW_DATE,
  C_SHOW_START,
  NEW_YEAR_CHECKED_ON,
} from "@/lib/new-year";

/* Sources : voir l'en-tête de lib/new-year.ts. */

const L = "fr";
const n = (v: number) => num(L, v);
const d = (iso: string, year = false) => longDate(L, iso, year);
const t = ([h, m]: readonly [number, number]) =>
  h === 0 && m === 0 ? "minuit" : m ? `${h} h ${String(m).padStart(2, "0")}` : `${h} h`;

export default function Article() {
  return (
    <>
      <p className="lead">
        Le 31 décembre 2026 tombe un jeudi. À Albiez, la soirée se passe au Chef-Lieu : un
        spectacle de feu, un feu d&apos;artifice, puis un bal à partir de minuit, le tout
        gratuit. Voici le programme relevé le {d(NEW_YEAR_CHECKED_ON, true)}, et comment
        s&apos;organiser depuis le Mollard.
      </p>

      <h2>Le 31 décembre à Albiez</h2>
      <p>
        <strong>Le Before du Réveillon</strong>, place Opinel, au Chef-Lieu : spectacle de feu
        en musique à {t(A.fireShow)}, puis feu d&apos;artifice à {t(A.fireworks)}. C&apos;est
        gratuit.
      </p>
      <p>
        <strong>Le bal du Nouvel An</strong> commence à {t(A.ball)}, au Chef-Lieu, route du
        Mollard : entrée gratuite, bar sur place (verres consignés). La salle et l&apos;heure de
        fin ne sont pas précisées.
      </p>
      <p>
        Entre le feu d&apos;artifice et le bal, il reste la soirée pour réveillonner (voir plus
        bas). Le Chef-Lieu est à {n(A.chefLieuKm)} km de l&apos;appartement par la route. Aucune
        navette n&apos;est annoncée pour le 31 (celle du mardi soir ne sert que le C&apos;Show) :
        prévoyez la voiture, équipée pour la neige, et un conducteur qui ne boit pas.
      </p>

      <h2>Le réveillon à l&apos;appartement</h2>
      <p>
        Aucun restaurant d&apos;Albiez n&apos;avait publié de menu de réveillon début décembre.
        L&apos;appartement est équipé pour la raclette et la fondue :
      </p>
      <ul>
        <li>
          le Sherpa, au front de neige du Mollard, prépare raclette et fondue sur commande
          (voir{" "}
          <Link href="/fr/guide/faire-ses-courses-a-albiez">faire ses courses à Albiez</Link>) ;
        </li>
        <li>
          pour le pain et les pâtisseries, la{" "}
          <Link href="/fr/guide/boulangerie-moulin-valentin-albiez">
            boulangerie Moulin Valentin
          </Link>{" "}
          est au Chef-Lieu : demandez-lui si elle prend des commandes pour le 31 ;
        </li>
        <li>
          L&apos;Amuse Gueule, traiteur place Opinel, vend à emporter, sur réservation :
          demandez-lui s&apos;il prépare un menu de fête.
        </li>
      </ul>
      <p>
        Pour un restaurant, appelez directement. Le Thé Lait Ski, au front de neige, ouvre le
        soir du mardi au vendredi sur réservation, mais n&apos;a rien annoncé pour le 31.
      </p>

      <h2>La semaine du Nouvel An</h2>
      <p>
        Le mardi {d(C_SHOW_DATE)}, à partir de {t(C_SHOW_START)}, l&apos;
        <Link href="/fr/guide/albiez-c-show">Albiez C&apos;Show</Link> se tient au front de
        neige du Mollard, à 250 m de l&apos;appartement : descente aux flambeaux, show des
        dameuses, feu d&apos;artifice et vin chaud offert par l&apos;ESF. Les autres
        rendez-vous gratuits de la semaine sont dans{" "}
        <Link href="/fr/guide/animations-gratuites-albiez-semaine">
          les animations gratuites d&apos;Albiez
        </Link>
        . Pour le 1<sup>er</sup> janvier, aucune animation n&apos;est annoncée, et nous
        n&apos;avons pas trouvé les horaires des remontées : vérifiez-les la veille.
      </p>

      <h2>Pratique</h2>
      <ul>
        <li>
          Les vacances de Noël vont du {d(HOL.from, true)} au {d(HOL.to, true)}, dans toutes
          les zones : réservez cours de ski et matériel à l&apos;avance (voir{" "}
          <Link href="/fr/guide/reserver-ski-esf-en-avance">réserver l&apos;ESF en avance</Link>
          ).
        </li>
        <li>
          Les jours de grands départs, les routes vers les stations sont chargées ; pneus hiver
          ou chaînes sont obligatoires (voir{" "}
          <Link href="/fr/guide/pneus-neige-chaines-albiez">pneus neige et chaînes</Link>).
        </li>
        <li>
          Laissez les feux d&apos;artifice aux professionnels : la préfecture de Savoie a
          encadré par arrêté la vente et l&apos;usage des pétards et artifices pendant les
          fêtes en décembre 2020 et 2024 ; celui de 2026 n&apos;était pas publié début
          décembre.
        </li>
        <li>
          Les programmes peuvent bouger : l&apos;office de tourisme renseigne au{" "}
          <a href={TOURIST_OFFICE.phoneHref}>{TOURIST_OFFICE.phone}</a>.
        </li>
      </ul>

      <h2>Passer le Nouvel An au Mollard</h2>
      <p>
        Depuis l&apos;appartement, le C&apos;Show se tient à 250 m et le feu d&apos;artifice du
        31 à {n(A.chefLieuKm)} km. Pour un séjour cet hiver, ou pour les fêtes de
        l&apos;an prochain, voyez{" "}
        <Link href="/fr/ski#reserver">le calendrier de l&apos;appartement</Link>.
      </p>
    </>
  );
}
