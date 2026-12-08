/**
 * La Saint-Sylvestre 2026 à Albiez et autour, pour l'article du guide. Une seule source
 * pour les cinq langues : heures et distances formatées par chaque langue.
 *
 * Sources (agenda Maurienne Tourisme, relevé le 2026-12-08) :
 * - « Le Before du Réveillon », fiche 6920828 : place Opinel, jeudi 31/12, spectacle de feu
 *   18 h, feu d'artifice 19 h 30, gratuit (confirmé par Alti-Mag, mis à jour le 16/11/2026) ;
 * - « Bal du Nouvel an », fiche 5983255 : Chef-Lieu, route du Mollard, à partir de 23 h 59,
 *   gratuit, bar sur place ;
 * - Albiez C'Show, fiche 6324120 : mardi des vacances, front de neige du Mollard, 17 h 15 ;
 * - vacances de Noël : service-public.gouv.fr F31952.
 *
 * Distances par la route depuis l'appartement (OSRM, 2026-12-08), arrondies.
 */

export const NEW_YEAR_DATE = "2026-12-31";

/** Albiez, jeudi 31 décembre. Heures en [heure, minutes]. */
export const ALBIEZ_NYE = {
  fireShow: [18, 0],
  fireworks: [19, 30],
  ball: [0, 0],
  chefLieuKm: 2,
} as const;

/** Le C'Show de la semaine : mardi 29 décembre, au Mollard. */
export const C_SHOW_DATE = "2026-12-29";
export const C_SHOW_START = [17, 15] as const;

/** Date du relevé du programme. */
export const NEW_YEAR_CHECKED_ON = "2026-12-08";

/** Vacances de Noël, toutes zones. */
export const CHRISTMAS_HOLIDAYS = { from: "2026-12-19", to: "2027-01-04" } as const;
