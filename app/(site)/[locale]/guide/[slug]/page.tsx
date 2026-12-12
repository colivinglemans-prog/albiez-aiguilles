import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getDictionary,
  isLocale,
  LOCALES,
  LOCALE_META,
  type Locale,
} from "@/lib/i18n";
import {
  alternatesFor,
  articleJsonLd,
  blogPostPath,
  openGraphLocales,
} from "@/lib/seo";
import { PROPERTY, SITE_URL } from "@/lib/property";
import { seasonHref } from "@/lib/seasons";
import { getPhoto } from "@/lib/photos";
import { formatDate } from "@sejour/socle/lib/dates";
import { eventJsonLd, nextEdition } from "@sejour/socle/lib/events";
import EventBanner from "@sejour/socle/components/EventBanner";
import { EVENTS } from "@/lib/events";
import {
  BLOG_POSTS,
  getLocalizedPost,
  getPostBySlug,
  relatedPosts,
  splitImagePath,
} from "@/lib/blog/posts";

/**
 * Le contenu de chaque article, chargé à la demande.
 *
 * Les imports sont paresseux et non pas en tête de fichier : quatre-vingt-cinq
 * composants importés d'emblée pour n'en rendre qu'un seul alourdiraient chaque page du
 * guide. Les chemins restent des littéraux — c'est ce qui permet au bundler de les
 * résoudre ; une expression `content/${locale}/${slug}` lui ferait perdre l'analyse
 * statique, et c'est la raison de la longueur de cette table.
 */
type ContentLoader = () => Promise<{ default: React.ComponentType }>;

const CONTENT: Record<string, Record<Locale, ContentLoader>> = {
  "laverie-albiez": {
    fr: () => import("@/lib/blog/content/fr/laverie-albiez"),
    en: () => import("@/lib/blog/content/en/laverie-albiez"),
    de: () => import("@/lib/blog/content/de/laverie-albiez"),
    es: () => import("@/lib/blog/content/es/laverie-albiez"),
    it: () => import("@/lib/blog/content/it/laverie-albiez"),
  },
  "recharger-voiture-electrique-albiez": {
    fr: () => import("@/lib/blog/content/fr/recharger-voiture-electrique-albiez"),
    en: () => import("@/lib/blog/content/en/recharger-voiture-electrique-albiez"),
    de: () => import("@/lib/blog/content/de/recharger-voiture-electrique-albiez"),
    es: () => import("@/lib/blog/content/es/recharger-voiture-electrique-albiez"),
    it: () => import("@/lib/blog/content/it/recharger-voiture-electrique-albiez"),
  },
  "saint-sylvestre-albiez": {
    fr: () => import("@/lib/blog/content/fr/saint-sylvestre-albiez"),
    en: () => import("@/lib/blog/content/en/saint-sylvestre-albiez"),
    de: () => import("@/lib/blog/content/de/saint-sylvestre-albiez"),
    es: () => import("@/lib/blog/content/es/saint-sylvestre-albiez"),
    it: () => import("@/lib/blog/content/it/saint-sylvestre-albiez"),
  },
  "patrimoine-baroque-albiez": {
    fr: () => import("@/lib/blog/content/fr/patrimoine-baroque-albiez"),
    en: () => import("@/lib/blog/content/en/patrimoine-baroque-albiez"),
    de: () => import("@/lib/blog/content/de/patrimoine-baroque-albiez"),
    es: () => import("@/lib/blog/content/es/patrimoine-baroque-albiez"),
    it: () => import("@/lib/blog/content/it/patrimoine-baroque-albiez"),
  },
  "ski-de-fond-albiez": {
    fr: () => import("@/lib/blog/content/fr/ski-de-fond-albiez"),
    en: () => import("@/lib/blog/content/en/ski-de-fond-albiez"),
    de: () => import("@/lib/blog/content/de/ski-de-fond-albiez"),
    es: () => import("@/lib/blog/content/es/ski-de-fond-albiez"),
    it: () => import("@/lib/blog/content/it/ski-de-fond-albiez"),
  },
  "stations-voisines-albiez": {
    fr: () => import("@/lib/blog/content/fr/stations-voisines-albiez"),
    en: () => import("@/lib/blog/content/en/stations-voisines-albiez"),
    de: () => import("@/lib/blog/content/de/stations-voisines-albiez"),
    es: () => import("@/lib/blog/content/es/stations-voisines-albiez"),
    it: () => import("@/lib/blog/content/it/stations-voisines-albiez"),
  },
  "neige-de-culture-albiez": {
    fr: () => import("@/lib/blog/content/fr/neige-de-culture-albiez"),
    en: () => import("@/lib/blog/content/en/neige-de-culture-albiez"),
    de: () => import("@/lib/blog/content/de/neige-de-culture-albiez"),
    es: () => import("@/lib/blog/content/es/neige-de-culture-albiez"),
    it: () => import("@/lib/blog/content/it/neige-de-culture-albiez"),
  },
  "albiez-le-vieux-albiez-le-jeune-montrond": {
    fr: () => import("@/lib/blog/content/fr/albiez-le-vieux-albiez-le-jeune-montrond"),
    en: () => import("@/lib/blog/content/en/albiez-le-vieux-albiez-le-jeune-montrond"),
    de: () => import("@/lib/blog/content/de/albiez-le-vieux-albiez-le-jeune-montrond"),
    es: () => import("@/lib/blog/content/es/albiez-le-vieux-albiez-le-jeune-montrond"),
    it: () => import("@/lib/blog/content/it/albiez-le-vieux-albiez-le-jeune-montrond"),
  },
  "webcam-enneigement-albiez": {
    fr: () => import("@/lib/blog/content/fr/webcam-enneigement-albiez"),
    en: () => import("@/lib/blog/content/en/webcam-enneigement-albiez"),
    de: () => import("@/lib/blog/content/de/webcam-enneigement-albiez"),
    es: () => import("@/lib/blog/content/es/webcam-enneigement-albiez"),
    it: () => import("@/lib/blog/content/it/webcam-enneigement-albiez"),
  },
  "venir-a-albiez-montrond": {
    fr: () => import("@/lib/blog/content/fr/venir-a-albiez-montrond"),
    en: () => import("@/lib/blog/content/en/venir-a-albiez-montrond"),
    de: () => import("@/lib/blog/content/de/venir-a-albiez-montrond"),
    es: () => import("@/lib/blog/content/es/venir-a-albiez-montrond"),
    it: () => import("@/lib/blog/content/it/venir-a-albiez-montrond"),
  },
  "semaine-ski-racontee-par-julia": {
    fr: () => import("@/lib/blog/content/fr/semaine-ski-racontee-par-julia"),
    en: () => import("@/lib/blog/content/en/semaine-ski-racontee-par-julia"),
    de: () => import("@/lib/blog/content/de/semaine-ski-racontee-par-julia"),
    es: () => import("@/lib/blog/content/es/semaine-ski-racontee-par-julia"),
    it: () => import("@/lib/blog/content/it/semaine-ski-racontee-par-julia"),
  },
  "neige-albiez-avant-ouverture-2026": {
    fr: () => import("@/lib/blog/content/fr/neige-albiez-avant-ouverture-2026"),
    en: () => import("@/lib/blog/content/en/neige-albiez-avant-ouverture-2026"),
    de: () => import("@/lib/blog/content/de/neige-albiez-avant-ouverture-2026"),
    es: () => import("@/lib/blog/content/es/neige-albiez-avant-ouverture-2026"),
    it: () => import("@/lib/blog/content/it/neige-albiez-avant-ouverture-2026"),
  },
  "quelle-semaine-skier-albiez": {
    fr: () => import("@/lib/blog/content/fr/quelle-semaine-skier-albiez"),
    en: () => import("@/lib/blog/content/en/quelle-semaine-skier-albiez"),
    de: () => import("@/lib/blog/content/de/quelle-semaine-skier-albiez"),
    es: () => import("@/lib/blog/content/es/quelle-semaine-skier-albiez"),
    it: () => import("@/lib/blog/content/it/quelle-semaine-skier-albiez"),
  },
  "albiez-hors-saison": {
    fr: () => import("@/lib/blog/content/fr/albiez-hors-saison"),
    en: () => import("@/lib/blog/content/en/albiez-hors-saison"),
    de: () => import("@/lib/blog/content/de/albiez-hors-saison"),
    es: () => import("@/lib/blog/content/es/albiez-hors-saison"),
    it: () => import("@/lib/blog/content/it/albiez-hors-saison"),
  },
  "pneus-neige-chaines-albiez": {
    fr: () => import("@/lib/blog/content/fr/pneus-neige-chaines-albiez"),
    en: () => import("@/lib/blog/content/en/pneus-neige-chaines-albiez"),
    de: () => import("@/lib/blog/content/de/pneus-neige-chaines-albiez"),
    es: () => import("@/lib/blog/content/es/pneus-neige-chaines-albiez"),
    it: () => import("@/lib/blog/content/it/pneus-neige-chaines-albiez"),
  },
  "raquettes-albiez": {
    fr: () => import("@/lib/blog/content/fr/raquettes-albiez"),
    en: () => import("@/lib/blog/content/en/raquettes-albiez"),
    de: () => import("@/lib/blog/content/de/raquettes-albiez"),
    es: () => import("@/lib/blog/content/es/raquettes-albiez"),
    it: () => import("@/lib/blog/content/it/raquettes-albiez"),
  },
  "reserver-ski-esf-en-avance": {
    fr: () => import("@/lib/blog/content/fr/reserver-ski-esf-en-avance"),
    en: () => import("@/lib/blog/content/en/reserver-ski-esf-en-avance"),
    de: () => import("@/lib/blog/content/de/reserver-ski-esf-en-avance"),
    es: () => import("@/lib/blog/content/es/reserver-ski-esf-en-avance"),
    it: () => import("@/lib/blog/content/it/reserver-ski-esf-en-avance"),
  },
  "sunset-ride-albiez-vtt-pistes": {
    fr: () => import("@/lib/blog/content/fr/sunset-ride-albiez-vtt-pistes"),
    en: () => import("@/lib/blog/content/en/sunset-ride-albiez-vtt-pistes"),
    de: () => import("@/lib/blog/content/de/sunset-ride-albiez-vtt-pistes"),
    es: () => import("@/lib/blog/content/es/sunset-ride-albiez-vtt-pistes"),
    it: () => import("@/lib/blog/content/it/sunset-ride-albiez-vtt-pistes"),
  },
  "animations-gratuites-albiez-semaine": {
    fr: () => import("@/lib/blog/content/fr/animations-gratuites-albiez-semaine"),
    en: () => import("@/lib/blog/content/en/animations-gratuites-albiez-semaine"),
    de: () => import("@/lib/blog/content/de/animations-gratuites-albiez-semaine"),
    es: () => import("@/lib/blog/content/es/animations-gratuites-albiez-semaine"),
    it: () => import("@/lib/blog/content/it/animations-gratuites-albiez-semaine"),
  },
  "ski-de-randonnee-albiez-debutant": {
    fr: () => import("@/lib/blog/content/fr/ski-de-randonnee-albiez-debutant"),
    en: () => import("@/lib/blog/content/en/ski-de-randonnee-albiez-debutant"),
    de: () => import("@/lib/blog/content/de/ski-de-randonnee-albiez-debutant"),
    es: () => import("@/lib/blog/content/es/ski-de-randonnee-albiez-debutant"),
    it: () => import("@/lib/blog/content/it/ski-de-randonnee-albiez-debutant"),
  },
  "motoneige-igloo-albiez": {
    fr: () => import("@/lib/blog/content/fr/motoneige-igloo-albiez"),
    en: () => import("@/lib/blog/content/en/motoneige-igloo-albiez"),
    de: () => import("@/lib/blog/content/de/motoneige-igloo-albiez"),
    es: () => import("@/lib/blog/content/es/motoneige-igloo-albiez"),
    it: () => import("@/lib/blog/content/it/motoneige-igloo-albiez"),
  },
  "forfait-saison-albiez": {
    fr: () => import("@/lib/blog/content/fr/forfait-saison-albiez"),
    en: () => import("@/lib/blog/content/en/forfait-saison-albiez"),
    de: () => import("@/lib/blog/content/de/forfait-saison-albiez"),
    es: () => import("@/lib/blog/content/es/forfait-saison-albiez"),
    it: () => import("@/lib/blog/content/it/forfait-saison-albiez"),
  },
  "fetes-vallee-des-arves": {
    fr: () => import("@/lib/blog/content/fr/fetes-vallee-des-arves"),
    en: () => import("@/lib/blog/content/en/fetes-vallee-des-arves"),
    de: () => import("@/lib/blog/content/de/fetes-vallee-des-arves"),
    es: () => import("@/lib/blog/content/es/fetes-vallee-des-arves"),
    it: () => import("@/lib/blog/content/it/fetes-vallee-des-arves"),
  },
  "trail-etendard-espace-trail-arves": {
    fr: () => import("@/lib/blog/content/fr/trail-etendard-espace-trail-arves"),
    en: () => import("@/lib/blog/content/en/trail-etendard-espace-trail-arves"),
    de: () => import("@/lib/blog/content/de/trail-etendard-espace-trail-arves"),
    es: () => import("@/lib/blog/content/es/trail-etendard-espace-trail-arves"),
    it: () => import("@/lib/blog/content/it/trail-etendard-espace-trail-arves"),
  },
  "tradi-cimes-albiez": {
    fr: () => import("@/lib/blog/content/fr/tradi-cimes-albiez"),
    en: () => import("@/lib/blog/content/en/tradi-cimes-albiez"),
    de: () => import("@/lib/blog/content/de/tradi-cimes-albiez"),
    es: () => import("@/lib/blog/content/es/tradi-cimes-albiez"),
    it: () => import("@/lib/blog/content/it/tradi-cimes-albiez"),
  },
  "cross-triathlon-swimrun-albiez": {
    fr: () => import("@/lib/blog/content/fr/cross-triathlon-swimrun-albiez"),
    en: () => import("@/lib/blog/content/en/cross-triathlon-swimrun-albiez"),
    de: () => import("@/lib/blog/content/de/cross-triathlon-swimrun-albiez"),
    es: () => import("@/lib/blog/content/es/cross-triathlon-swimrun-albiez"),
    it: () => import("@/lib/blog/content/it/cross-triathlon-swimrun-albiez"),
  },
  "turin-depuis-albiez": {
    fr: () => import("@/lib/blog/content/fr/turin-depuis-albiez"),
    en: () => import("@/lib/blog/content/en/turin-depuis-albiez"),
    de: () => import("@/lib/blog/content/de/turin-depuis-albiez"),
    es: () => import("@/lib/blog/content/es/turin-depuis-albiez"),
    it: () => import("@/lib/blog/content/it/turin-depuis-albiez"),
  },
  "marmotte-granfondo-alpes-albiez": {
    fr: () => import("@/lib/blog/content/fr/marmotte-granfondo-alpes-albiez"),
    en: () => import("@/lib/blog/content/en/marmotte-granfondo-alpes-albiez"),
    de: () => import("@/lib/blog/content/de/marmotte-granfondo-alpes-albiez"),
    es: () => import("@/lib/blog/content/es/marmotte-granfondo-alpes-albiez"),
    it: () => import("@/lib/blog/content/it/marmotte-granfondo-alpes-albiez"),
  },
  "albiez-camp-de-base-grands-cols": {
    fr: () => import("@/lib/blog/content/fr/albiez-camp-de-base-grands-cols"),
    en: () => import("@/lib/blog/content/en/albiez-camp-de-base-grands-cols"),
    de: () => import("@/lib/blog/content/de/albiez-camp-de-base-grands-cols"),
    es: () => import("@/lib/blog/content/es/albiez-camp-de-base-grands-cols"),
    it: () => import("@/lib/blog/content/it/albiez-camp-de-base-grands-cols"),
  },
  "celti-cimes-festival-albiez": {
    fr: () => import("@/lib/blog/content/fr/celti-cimes-festival-albiez"),
    en: () => import("@/lib/blog/content/en/celti-cimes-festival-albiez"),
    de: () => import("@/lib/blog/content/de/celti-cimes-festival-albiez"),
    es: () => import("@/lib/blog/content/es/celti-cimes-festival-albiez"),
    it: () => import("@/lib/blog/content/it/celti-cimes-festival-albiez"),
  },
  "randonnees-balisees-albiez": {
    fr: () => import("@/lib/blog/content/fr/randonnees-balisees-albiez"),
    en: () => import("@/lib/blog/content/en/randonnees-balisees-albiez"),
    de: () => import("@/lib/blog/content/de/randonnees-balisees-albiez"),
    es: () => import("@/lib/blog/content/es/randonnees-balisees-albiez"),
    it: () => import("@/lib/blog/content/it/randonnees-balisees-albiez"),
  },
  "domaine-skiable-albiez-secteur-mollard": {
    fr: () => import("@/lib/blog/content/fr/domaine-skiable-albiez-secteur-mollard"),
    en: () => import("@/lib/blog/content/en/domaine-skiable-albiez-secteur-mollard"),
    de: () => import("@/lib/blog/content/de/domaine-skiable-albiez-secteur-mollard"),
    es: () => import("@/lib/blog/content/es/domaine-skiable-albiez-secteur-mollard"),
    it: () => import("@/lib/blog/content/it/domaine-skiable-albiez-secteur-mollard"),
  },
  "louer-ses-skis-a-albiez": {
    fr: () => import("@/lib/blog/content/fr/louer-ses-skis-a-albiez"),
    en: () => import("@/lib/blog/content/en/louer-ses-skis-a-albiez"),
    de: () => import("@/lib/blog/content/de/louer-ses-skis-a-albiez"),
    es: () => import("@/lib/blog/content/es/louer-ses-skis-a-albiez"),
    it: () => import("@/lib/blog/content/it/louer-ses-skis-a-albiez"),
  },
  "cours-de-ski-esf-albiez": {
    fr: () => import("@/lib/blog/content/fr/cours-de-ski-esf-albiez"),
    en: () => import("@/lib/blog/content/en/cours-de-ski-esf-albiez"),
    de: () => import("@/lib/blog/content/de/cours-de-ski-esf-albiez"),
    es: () => import("@/lib/blog/content/es/cours-de-ski-esf-albiez"),
    it: () => import("@/lib/blog/content/it/cours-de-ski-esf-albiez"),
  },
  "faire-ses-courses-a-albiez": {
    fr: () => import("@/lib/blog/content/fr/faire-ses-courses-a-albiez"),
    en: () => import("@/lib/blog/content/en/faire-ses-courses-a-albiez"),
    de: () => import("@/lib/blog/content/de/faire-ses-courses-a-albiez"),
    es: () => import("@/lib/blog/content/es/faire-ses-courses-a-albiez"),
    it: () => import("@/lib/blog/content/it/faire-ses-courses-a-albiez"),
  },
  "boulangerie-moulin-valentin-albiez": {
    fr: () => import("@/lib/blog/content/fr/boulangerie-moulin-valentin-albiez"),
    en: () => import("@/lib/blog/content/en/boulangerie-moulin-valentin-albiez"),
    de: () => import("@/lib/blog/content/de/boulangerie-moulin-valentin-albiez"),
    es: () => import("@/lib/blog/content/es/boulangerie-moulin-valentin-albiez"),
    it: () => import("@/lib/blog/content/it/boulangerie-moulin-valentin-albiez"),
  },
  "fromagerie-cooperative-beaufort-des-arves": {
    fr: () => import("@/lib/blog/content/fr/fromagerie-cooperative-beaufort-des-arves"),
    en: () => import("@/lib/blog/content/en/fromagerie-cooperative-beaufort-des-arves"),
    de: () => import("@/lib/blog/content/de/fromagerie-cooperative-beaufort-des-arves"),
    es: () => import("@/lib/blog/content/es/fromagerie-cooperative-beaufort-des-arves"),
    it: () => import("@/lib/blog/content/it/fromagerie-cooperative-beaufort-des-arves"),
  },
  "albiez-en-famille": {
    fr: () => import("@/lib/blog/content/fr/albiez-en-famille"),
    en: () => import("@/lib/blog/content/en/albiez-en-famille"),
    de: () => import("@/lib/blog/content/de/albiez-en-famille"),
    es: () => import("@/lib/blog/content/es/albiez-en-famille"),
    it: () => import("@/lib/blog/content/it/albiez-en-famille"),
  },
  "aiguilles-arves": {
    fr: () => import("@/lib/blog/content/fr/aiguilles-arves"),
    en: () => import("@/lib/blog/content/en/aiguilles-arves"),
    de: () => import("@/lib/blog/content/de/aiguilles-arves"),
    es: () => import("@/lib/blog/content/es/aiguilles-arves"),
    it: () => import("@/lib/blog/content/it/aiguilles-arves"),
  },
  "col-du-mollard-velo": {
    fr: () => import("@/lib/blog/content/fr/col-du-mollard-velo"),
    en: () => import("@/lib/blog/content/en/col-du-mollard-velo"),
    de: () => import("@/lib/blog/content/de/col-du-mollard-velo"),
    es: () => import("@/lib/blog/content/es/col-du-mollard-velo"),
    it: () => import("@/lib/blog/content/it/col-du-mollard-velo"),
  },
  "chiens-de-traineau-albiez": {
    fr: () => import("@/lib/blog/content/fr/chiens-de-traineau-albiez"),
    en: () => import("@/lib/blog/content/en/chiens-de-traineau-albiez"),
    de: () => import("@/lib/blog/content/de/chiens-de-traineau-albiez"),
    es: () => import("@/lib/blog/content/es/chiens-de-traineau-albiez"),
    it: () => import("@/lib/blog/content/it/chiens-de-traineau-albiez"),
  },
  "albiez-c-show": {
    fr: () => import("@/lib/blog/content/fr/albiez-c-show"),
    en: () => import("@/lib/blog/content/en/albiez-c-show"),
    de: () => import("@/lib/blog/content/de/albiez-c-show"),
    es: () => import("@/lib/blog/content/es/albiez-c-show"),
    it: () => import("@/lib/blog/content/it/albiez-c-show"),
  },
  "lac-du-mollard-baignade": {
    fr: () => import("@/lib/blog/content/fr/lac-du-mollard-baignade"),
    en: () => import("@/lib/blog/content/en/lac-du-mollard-baignade"),
    de: () => import("@/lib/blog/content/de/lac-du-mollard-baignade"),
    es: () => import("@/lib/blog/content/es/lac-du-mollard-baignade"),
    it: () => import("@/lib/blog/content/it/lac-du-mollard-baignade"),
  },
  "foret-du-rival": {
    fr: () => import("@/lib/blog/content/fr/foret-du-rival"),
    en: () => import("@/lib/blog/content/en/foret-du-rival"),
    de: () => import("@/lib/blog/content/de/foret-du-rival"),
    es: () => import("@/lib/blog/content/es/foret-du-rival"),
    it: () => import("@/lib/blog/content/it/foret-du-rival"),
  },
  "refuge-chalet-la-croe": {
    fr: () => import("@/lib/blog/content/fr/refuge-chalet-la-croe"),
    en: () => import("@/lib/blog/content/en/refuge-chalet-la-croe"),
    de: () => import("@/lib/blog/content/de/refuge-chalet-la-croe"),
    es: () => import("@/lib/blog/content/es/refuge-chalet-la-croe"),
    it: () => import("@/lib/blog/content/it/refuge-chalet-la-croe"),
  },
  "equitation-le-kavalkada": {
    fr: () => import("@/lib/blog/content/fr/equitation-le-kavalkada"),
    en: () => import("@/lib/blog/content/en/equitation-le-kavalkada"),
    de: () => import("@/lib/blog/content/de/equitation-le-kavalkada"),
    es: () => import("@/lib/blog/content/es/equitation-le-kavalkada"),
    it: () => import("@/lib/blog/content/it/equitation-le-kavalkada"),
  },
  "bmx-vtt-trottinette-albiez": {
    fr: () => import("@/lib/blog/content/fr/bmx-vtt-trottinette-albiez"),
    en: () => import("@/lib/blog/content/en/bmx-vtt-trottinette-albiez"),
    de: () => import("@/lib/blog/content/de/bmx-vtt-trottinette-albiez"),
    es: () => import("@/lib/blog/content/es/bmx-vtt-trottinette-albiez"),
    it: () => import("@/lib/blog/content/it/bmx-vtt-trottinette-albiez"),
  },
};

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    BLOG_POSTS.map((post) => ({ locale, slug: post.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};

  const post = getPostBySlug(slug);
  if (!post) return {};

  const loc = getLocalizedPost(post, locale);

  // `metaDescription` et non `description` : le chapeau affiché sous le titre peut être long,
  // la balise meta est tenue entre 120 et 155 caractères (`tests/blog-meta.test.ts`).
  return {
    title: loc.title,
    description: loc.metaDescription,
    keywords: loc.keywords,
    alternates: alternatesFor(locale, blogPostPath(post.slug)),
    openGraph: {
      title: loc.title,
      description: loc.metaDescription,
      url: blogPostPath(post.slug)(locale),
      type: "article",
      publishedTime: post.date,
      ...(post.updated ? { modifiedTime: post.updated } : {}),
      images: [{ url: `${SITE_URL}/images/${post.image}`, alt: loc.title }],
      ...openGraphLocales(locale),
    },
  };
}

export default async function GuidePost({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const post = getPostBySlug(slug);
  const loader = CONTENT[slug]?.[locale];
  if (!post || !loader) notFound();

  const t = getDictionary(locale);
  const loc = getLocalizedPost(post, locale);
  const { dir, file } = splitImagePath(post.image);
  const photo = getPhoto(dir, file);
  const { default: Content } = await loader();

  const jsonLd = articleJsonLd({
    locale,
    slug: post.slug,
    title: loc.title,
    description: loc.metaDescription,
    imageUrl: `${SITE_URL}/images/${post.image}`,
    date: post.date,
    updated: post.updated,
  });

  const related = relatedPosts(post);

  // La date du build, pas celle du visiteur : la page est statique. Voir `EventBanner`
  // pour pourquoi c'est le catalogue, et non l'horloge, qui garantit la fraîcheur.
  // `formatDate` et non `toISOString()` : ce dernier rend le jour UTC, qui est la veille
  // pour un build lancé en soirée depuis la France.
  const event = post.event
    ? nextEdition(EVENTS, post.event, formatDate(new Date()))
    : undefined;
  const eventNode = event
    ? eventJsonLd(
        event,
        { region: PROPERTY.address.region },
        // La description et l'image sont celles de l'article, dans la langue de la page : le socle
        // ne connaît pas l'i18n, c'est ici qu'on sait ce qu'on rend.
        { description: loc.metaDescription, imageUrl: `${SITE_URL}/images/${post.image}` },
      )
    : null;

  return (
    <div data-season={post.season ?? undefined}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* `eventJsonLd` rend `null` tant que l'organisateur n'a pas publié ses dates : le
          test de `confirmed` est dans le socle, pas ici, pour qu'aucun appelant ne
          l'oublie. Balise séparée de celle de l'article — deux blocs JSON-LD indépendants
          sur une page sont valides et se lisent mieux qu'un `@graph` dont les nœuds n'ont
          de toute façon rien à se dire. */}
      {eventNode && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(eventNode) }}
        />
      )}

      <article className="mx-auto max-w-3xl px-6 py-12">
        <nav className="text-sm text-secondary">
          <Link href={`/${locale}/guide`} className="transition-colors hover:text-foreground">
            {t.blog.back}
          </Link>
        </nav>

        <header className="mt-6">
          <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-wide text-secondary">
            <span className="rounded-full bg-accent-soft px-2.5 py-1 font-semibold text-accent-dark">
              {post.season ? t.blog.seasonBadge[post.season] : t.blog.yearRoundBadge}
            </span>
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString(LOCALE_META[locale].bcp47, {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </time>
          </p>
          <h1 className="mt-4 text-3xl font-bold leading-tight text-primary sm:text-4xl">
            {loc.title}
          </h1>
          <p className="mt-4 text-lg text-secondary">{loc.description}</p>
        </header>

        {event && (
          <EventBanner
            event={event}
            bcp47={LOCALE_META[locale].bcp47}
            href={`/${locale}#reserver`}
            labels={t.blog.event}
          />
        )}

        {photo && (
          <figure className="mt-8">
            <Image
              src={photo.src}
              alt={loc.title}
              width={photo.width}
              height={photo.height}
              priority
              sizes="(min-width: 768px) 48rem, 100vw"
              className="h-auto w-full rounded-2xl"
            />
            {/*
              La mention de licence n'est pas décorative : sur une image en CC BY ou
              CC BY-SA, c'est elle qui rend l'usage licite. Les liens sortent vers la page
              source et vers le texte de la licence, comme la licence l'exige.
            */}
            {post.imageCredit && (
              <figcaption className="mt-2 text-xs text-secondary">
                {t.blog.photoCredit}{" "}
                <a
                  href={post.imageCredit.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-foreground"
                >
                  {post.imageCredit.author}
                </a>
                {post.imageCredit.license && post.imageCredit.licenseUrl && (
                  <>
                    {" "}
                    —{" "}
                    <a
                      href={post.imageCredit.licenseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-foreground"
                    >
                      {post.imageCredit.license}
                    </a>
                  </>
                )}
              </figcaption>
            )}
          </figure>
        )}

        <div className="prose-article mt-10">
          <Content />
        </div>

        <aside className="mt-14 rounded-2xl border border-accent/30 bg-accent-soft px-6 py-7">
          <p className="text-lg font-semibold text-primary">{t.blog.cta.title}</p>
          <p className="mt-2 text-sm text-secondary">{t.blog.cta.text}</p>
          {/*
            Vers le calendrier, pas vers le haut de l'accueil : les articles pratiques (ESF,
            courses, location de skis) captent l'essentiel des impressions Google, et l'encart
            renvoyait à la page d'accueil, à six gestes de la réservation. Un article de saison
            mène à la page de sa saison, qui porte le même calendrier.
          */}
          <Link
            href={`${post.season ? seasonHref(locale, post.season) : `/${locale}`}#reserver`}
            className="mt-5 inline-block rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
          >
            {t.blog.cta.button}
          </Link>
        </aside>

        {related.length > 0 && (
          <section className="mt-14">
            <h2 className="text-lg font-semibold text-primary">{t.blog.relatedTitle}</h2>
            <ul className="mt-4 divide-y divide-border border-y border-border">
              {related.map((other) => (
                <li key={other.slug}>
                  <Link
                    href={`/${locale}/guide/${other.slug}`}
                    className="block py-4 transition-colors hover:text-accent-dark"
                  >
                    <span className="font-medium">
                      {getLocalizedPost(other, locale).title}
                    </span>
                    <span className="mt-1 block text-sm text-secondary">
                      {getLocalizedPost(other, locale).excerpt}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </div>
  );
}
