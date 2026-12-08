/**
 * Le patrimoine d'Albiez-Montrond, pour l'article du guide. Une seule source pour les cinq
 * langues : les articles lisent ces nombres et les formatent par `Intl`.
 *
 * **Route** : distance depuis l'appartement (OSRM, relevé le 2026-12-08), arrondie ; les
 * temps sont donnés par le texte, prudents pour une route de montagne l'hiver.
 *
 * Sources des faits cités dans les articles (relevées le 2026-12-08) :
 * - notices Palissy / Mérimée (pop.culture.gouv.fr) : PM73002622 (tableau de G. Dufour, 1674,
 *   Saint-Michel), PM73001104 (maître-autel de Saint-Nicolas, 1688-1690, classé 1995),
 *   PM73003136 (tableau de Jomard, 1689), PA00118185 (chapelle Notre-Dame-de-Grâce, inscrite
 *   1988), PM73002981/83/87 (Saint-Roch), PM73002664 (Saint-Bernard-de-Menthon), PM73002647
 *   (chapelle du Mollard) ;
 * - commune : page « Patrimoine » d'albiez-montrond.fr et communiqué sur Saint-Nicolas
 *   (église attestée en 1184, reconstruite à partir de 1674, clocher de 1861, restaurée de
 *   1993 à 2002, Chemins du baroque) ;
 * - fiche « Tour du Rival » (explore-savoie) : four à pain de la place Opinel, chemin des
 *   écoliers.
 */

export const HERITAGE_CHECKED_ON = "2026-12-08";

/** Office de tourisme d'Albiez, pour les ouvertures des églises et chapelles. */
export const TOURIST_OFFICE = {
  phone: "04 79 59 30 48",
  phoneIntl: "+33 4 79 59 30 48",
  phoneHref: "tel:+33479593048",
} as const;

/**
 * Ouverture de Saint-Nicolas sur demande : contact publié par la fiche officielle de
 * Maurienne Tourisme (visiter_bouger/eglise-saint-nicolas-4963617, relevée le 2026-12-08).
 */
export const SAINT_NICOLAS_KEYHOLDER = {
  name: "M. Durand",
  phone: "06 61 10 55 72",
  phoneIntl: "+33 6 61 10 55 72",
  phoneHref: "tel:+33661105572",
} as const;

/** Distances par la route depuis l'appartement, en km. */
export const HERITAGE_ROAD_KM = {
  chefLieu: 2,
  montrond: 5.5,
  chalmieu: 7.5,
  colletDEnBas: 7.5,
  albiezLeJeune: 7,
} as const;

/** Chapelle du Mollard, chemin de la Chapelle : distance à pied (OSM/OSRM, 2026-12-08). */
export const MOLLARD_CHAPEL_WALK_M = 550;

/**
 * Écomusée « Le Temps d'Antan », chemin de l'Adret au Mollard (fiches Geotrek et Savoie Mont
 * Blanc, horaires 2024-2025 ; fiche Maurienne Tourisme 205638, donnée par l'hôte) : l'été,
 * visite guidée le jeudi de 17 h à 19 h sur réservation, fabrication du beurre, ouverture
 * possible sur demande ; 5 €, 3 € moins de 12 ans. Téléphone publié pour les réservations.
 */
export const ECOMUSEUM = {
  adult: 5,
  child: 3,
  childUnder: 12,
  from: 17,
  to: 19,
  phone: "06 84 09 69 05",
  phoneIntl: "+33 6 84 09 69 05",
  phoneHref: "tel:+33684096905",
} as const;

/** Le tour du Rival : boucle à pied depuis le Chef-Lieu (fiche explore-savoie). */
export const RIVAL_LOOP = { km: 5.6, hours: 2 } as const;

export const BAROQUE_ROUTES_URL =
  "https://www.fondation-facim.fr/destinations-savoie/itineraires-savoie/chemins-baroque";
