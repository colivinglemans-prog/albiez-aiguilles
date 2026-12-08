/**
 * Les sites de ski de fond autour d'Albiez, pour l'article « ski de fond ».
 *
 * Albiez n'a pas de piste de fond damée : l'office de tourisme renvoie lui-même au Grand
 * Coin (FAQ d'Explore Maurienne, relevée le 2026-12-08). Une seule source pour les cinq
 * langues : les articles lisent ces nombres et les formatent par `Intl`.
 *
 * **Route** : distance et temps depuis l'appartement, par la route, sans neige (OSRM,
 * arrondis vers le haut). **Pistes** : chiffres des sites officiels ; quand deux sources
 * officielles divergent, le texte dit « environ » ou cite sa source (`slopesKmNote`).
 * **Prix** : aucune redevance 2026-2027 trouvée au 2026-12-08 pour le Grand Coin et
 * Bessans ; `lastSeasonDay` est le tarif 2025-2026 relevé par alti-mag, à titre indicatif.
 */

export const NORDIC_CHECKED_ON = "2026-12-08";

/** Location de skis de fond au Mollard (fiche de l'office de tourisme, 31/10/2026). */
export const NORDIC_RENTAL = {
  name: "Intersport Jimmy Shop",
  street: "rue du Ravarin",
  phone: "04 79 59 32 25",
  /** Pour les versions étrangères. */
  phoneIntl: "+33 4 79 59 32 25",
  phoneHref: "tel:+33479593225",
} as const;

/** Le plateau de Montrond, itinéraire de raquettes (plan TSL de la station). */
export const MONTROND_SNOWSHOE = { km: 6.1, climbM: 424 } as const;

export const NORDIC = {
  saintSorlin: {
    roadKm: 14,
    minutes: 20,
    /** Espace nordique des Îles, près du village, skating. */
    villageKm: 3,
    /** Trois boucles de skating au sommet du télésiège des Choseaux. */
    highLoops: 3,
    highAltitude: 2081,
    url: "https://www.saintsorlindarves.com/en/sports-people/cross-country-skiing",
  },
  karellis: {
    roadKm: 32,
    minutes: [45, 50] as const,
    slopesKm: 30,
    url: "https://www.karellis.com/en/activites-hiver/nordic-ski-area/",
  },
  grandCoin: {
    roadKm: 37,
    /** Explore Maurienne ; alti-mag annonce 70 km. */
    slopesKm: 40,
    snowshoeKm: 35,
    altitudeMin: 1300,
    altitudeMax: 1500,
    opens: "2026-12-19",
    events: { laponie: "2026-12-20", hivernales: "2027-02-19" },
    lastSeasonDay: 8,
    url: "https://www.explore-maurienne.com/stations-villages/espace-nordique-du-grand-coin/",
  },
  bessans: {
    roadKm: 83,
    /** bessans.com ; le site Haute Maurienne Vanoise annonce 133 km. */
    slopesKm: 120,
    altitudeMin: 1740,
    altitudeMax: 2000,
    /** Piste en neige stockée (snowfarming) seulement ; le reste suit l'enneigement. */
    snowfarmingOpens: "2026-10-31",
    closes: "2027-04-04",
    lastSeasonDay: 13,
    url: "https://bessans.com/ski-et-glisse/le-domaine-nordique",
  },
} as const;
