import { DEFAULT_LOCALE, LOCALE_META, type Locale } from "@/lib/i18n";
import { RESORT } from "@/lib/property";

/** Chiffres du domaine (`RESORT`) dans les descriptions, formatés pour la langue. */
const n = (l: Locale, v: number) => v.toLocaleString(LOCALE_META[l].bcp47);
import type { Season } from "@/lib/seasons";
import { STAGES, type Stage } from "./stages";

export { STAGES, type Stage };

/**
 * Métadonnées d'un article, dans une langue.
 *
 * `description` est le chapeau affiché sous le titre : il peut être long.
 * `metaDescription` est sa version pour les moteurs (balise meta, Open Graph, JSON-LD),
 * tenue entre 120 et 155 caractères (règle Bing, `tests/blog-meta.test.ts`) : au-delà, le
 * résultat de recherche la coupe. `excerpt` est plus court et n'existe que pour la vignette
 * de l'index — un chapeau fait pour Google est rarement le meilleur texte d'accroche sur
 * une carte.
 */
export interface LocalizedPost {
  /** Titre de l'article : `<h1>` et balise `<title>`, 65 caractères au plus. */
  title: string;
  description: string;
  /** Meta description, 120 à 155 caractères, sans chiffre ni promesse absents de l'article. */
  metaDescription: string;
  excerpt: string;
  keywords: string[];
}

export interface BlogPostMeta {
  slug: string;
  /** Date de publication ISO. Les articles d'un même lot partagent la même date. */
  date: string;
  /**
   * Date de dernière modification du contenu (ISO), absente tant que l'article n'a pas
   * changé depuis `date`. Alimente le `lastModified` du sitemap et le `dateModified` du
   * JSON-LD. Elle se relève dans l'historique git des fichiers de l'article
   * (`git log -1 --format=%cs -- lib/blog/content/{fr,en,de,es,it}/<slug>.tsx`), jamais `new Date()` :
   * une date qui bouge à chaque build ferait croire aux moteurs que tout change toujours.
   */
  updated?: string;
  /**
   * Photo de couverture, sous la forme `dossier/fichier.jpg` relative à
   * `public/images/`. Chargée par `getPhoto()` : ses dimensions réelles sont relevées
   * au build, ce qui évite d'imposer un cadrage aux photos.
   */
  image: string;
  /**
   * Saison à laquelle l'article se rattache — pilote la pastille et la couleur
   * d'accent de la carte. `null` pour un sujet valable toute l'année.
   */
  season: Season | null;
  /**
   * Étape du parcours du voyageur, **une seule** (une liste recréerait les doublons du filtre de
   * saison) : `reserver` (choisir Albiez et sa semaine), `preparer` (ce qui se réserve ou
   * s'organise avant de venir), `sur-place` (pendant le séjour). Le guide en fait trois
   * sections à ancre fixe (`#reserver`, `#preparer`, `#sur-place`), jamais renommées : la
   * confirmation Beds24 renvoie vers `#preparer`.
   */
  stage: Stage;
  /**
   * Crédit de la photo de couverture. **Obligatoire** dès que l'image est sous une
   * licence à attribution (CC BY, CC BY-SA) : sans lui, l'usage est une violation de
   * licence, pas une négligence de mise en page. Rendu en légende sous la photo.
   *
   * Absent pour nos propres photos, qui sont la règle — ce champ ne sert qu'aux images
   * empruntées, quand nous n'avons rien de nous à montrer.
   */
  imageCredit?: {
    /** Nom de l'auteur tel qu'il doit apparaître. */
    author: string;
    /** Page source de l'image (Wikimedia Commons, etc.). */
    sourceUrl: string;
    /**
     * Nom court de la licence, ex. « CC BY-SA 4.0 ». Absent quand la photo est reprise
     * avec l'accord de son auteur (organisateur d'un événement, office de tourisme) :
     * il n'y a alors aucun texte de licence à citer, seulement l'auteur à nommer.
     */
    license?: string;
    /** URL du texte de la licence. Va de pair avec `license`. */
    licenseUrl?: string;
  };
  /**
   * Clé d'un événement de `lib/events.ts`, quand l'article en couvre un.
   *
   * Fait apparaître l'encart « prochaine édition » en tête de l'article, et le nœud
   * `Event` des données structurées si les dates sont officielles. L'encart disparaît de
   * lui-même une fois l'édition passée : l'article reste, il n'a plus de date à annoncer.
   */
  event?: string;
  locales: Record<Locale, LocalizedPost>;
}

/**
 * Les articles, du plus récent au plus ancien.
 *
 * L'ordre du tableau fait foi : à date égale, c'est lui qui décide de l'affichage.
 * Le contenu de chaque article vit dans `content/{fr,en,de,es,it}/<slug>.tsx` et le
 * slug est volontairement identique dans toutes les langues — une URL par article et
 * par langue, qui se déclarent mutuellement en hreflang.
 */
const STATIONS_FR: LocalizedPost = {
  title: "Les stations voisines d'Albiez et le prix de leurs forfaits",
  description: "Les domaines skiables à moins d'une heure d'Albiez-Montrond, avec la distance par la route et le prix du forfait : Sybelles, Karellis, Valloire, Val Thorens par Orelle, Saint-François-Longchamp.",
  metaDescription: "Les domaines à moins d'une heure d'Albiez, avec la distance par la route et le prix du forfait : Sybelles, Karellis, Valloire, Orelle, Saint-François.",
  excerpt: "Sybelles, Karellis, Valloire, Orelle : les grands domaines voisins, la route depuis l'appartement, et le prix des forfaits face à celui d'Albiez.",
  keywords: ["stations proches Albiez-Montrond", "forfait Albiez Sybelles", "prix forfait ski Maurienne", "Karellis Albiez", "stations de ski Maurienne"],
};

const PATRIMOINE_FR: LocalizedPost = {
  title: "Le patrimoine d'Albiez : églises, chapelles et baroque",
  description: "Les églises Saint-Michel et Saint-Nicolas, le retable baroque de Montrond (1688), les chapelles des hameaux et le tour du Rival : le patrimoine d'Albiez-Montrond à quelques minutes de l'appartement.",
  metaDescription: "Églises Saint-Michel et Saint-Nicolas, retable baroque de Montrond (1688), chapelles des hameaux et tour du Rival : le patrimoine d'Albiez-Montrond.",
  excerpt: "Deux églises, un maître-autel baroque classé à Montrond, les chapelles des hameaux et le four à pain du Chef-Lieu : le patrimoine d'Albiez.",
  keywords: ["patrimoine Albiez-Montrond", "église Saint-Nicolas Montrond", "église Albiez", "chapelles Albiez", "baroque Maurienne"],
};

const SYLVESTRE_FR: LocalizedPost = {
  title: "La Saint-Sylvestre à Albiez : le programme du 31 décembre",
  description: "Le 31 décembre 2026 à Albiez-Montrond : spectacle de feu et feu d'artifice place Opinel, bal gratuit, le C'Show de la semaine au Mollard et le réveillon à l'appartement.",
  metaDescription: "Le 31 décembre 2026 à Albiez-Montrond : spectacle de feu et feu d'artifice place Opinel, bal gratuit, C'Show au Mollard et réveillon à l'appartement.",
  excerpt: "Spectacle de feu, feu d'artifice et bal gratuits au Chef-Lieu, le C'Show au Mollard, le réveillon à l'appartement : le Nouvel An à Albiez.",
  keywords: ["Saint-Sylvestre Albiez-Montrond", "Nouvel An Albiez", "réveillon station de ski Maurienne", "feu d'artifice 31 décembre Albiez", "Nouvel An ski Savoie"],
};

export const BLOG_POSTS: BlogPostMeta[] = [
  {
    slug: "saint-sylvestre-albiez",
    stage: "sur-place",
    date: "2026-12-08",
    // Programme 2026 dans lib/new-year.ts, événement `saint-sylvestre-albiez` de EVENTS.
    // Couverture : la descente aux flambeaux du C'Show (copie de activites-hiver), choix de
    // l'hôte le 2026-12-08.
    image: "activites-hiver/04-soiree-albiez-c-show-descente-aux-flambeaux.jpg",
    season: "hiver",
    event: "saint-sylvestre-albiez",
    locales: {
      fr: SYLVESTRE_FR,
      en: {
        title: "New Year's Eve in Albiez: the 31 December programme",
        description: "31 December 2026 in Albiez-Montrond: fire show and fireworks on Place Opinel, free ball, the week's C'Show in Le Mollard, and New Year's Eve dinner at the apartment.",
        metaDescription: "31 December 2026 in Albiez-Montrond: fire show and fireworks on Place Opinel, a free ball, the C'Show in Le Mollard and dinner at the apartment.",
        excerpt: "Free fire show, fireworks and ball in the Chef-Lieu, the C'Show in Le Mollard, dinner at the apartment: New Year in Albiez.",
        keywords: ["New Year's Eve Albiez-Montrond", "New Year Albiez", "New Year ski resort Maurienne", "fireworks 31 December Albiez", "New Year skiing Savoie"],
      },
      de: {
        title: "Silvester in Albiez: das Programm am 31. Dezember",
        description: "31. Dezember 2026 in Albiez-Montrond: Feuershow und Feuerwerk auf der Place Opinel, kostenloser Ball, die C'Show der Woche in Le Mollard und das Silvesteressen in der Wohnung.",
        metaDescription: "31. Dezember 2026 in Albiez-Montrond: Feuershow und Feuerwerk auf der Place Opinel, kostenloser Ball, C'Show in Le Mollard, Silvesteressen in der Wohnung.",
        excerpt: "Kostenlose Feuershow, Feuerwerk und Ball im Chef-Lieu, die C'Show in Le Mollard, Silvesteressen in der Wohnung: Neujahr in Albiez.",
        keywords: ["Silvester Albiez-Montrond", "Neujahr Albiez", "Silvester Skiort Maurienne", "Feuerwerk Silvester Albiez", "Silvester Skiurlaub Savoyen"],
      },
      es: {
        title: "Nochevieja en Albiez: el programa del 31 de diciembre",
        description: "El 31 de diciembre de 2026 en Albiez-Montrond: espectáculo de fuego y fuegos artificiales en la plaza Opinel, baile gratuito, el C'Show de la semana en Le Mollard y la cena en el apartamento.",
        metaDescription: "31 de diciembre de 2026 en Albiez-Montrond: fuego y fuegos artificiales en la plaza Opinel, baile gratuito, el C'Show en Le Mollard y la cena.",
        excerpt: "Espectáculo de fuego, fuegos artificiales y baile gratuitos en el Chef-Lieu, el C'Show en Le Mollard, la cena en el apartamento: Año Nuevo en Albiez.",
        keywords: ["Nochevieja Albiez-Montrond", "Año Nuevo Albiez", "Nochevieja estación de esquí Maurienne", "fuegos artificiales 31 diciembre Albiez", "Año Nuevo esquí Saboya"],
      },
      it: {
        title: "Capodanno ad Albiez: il programma del 31 dicembre",
        description: "Il 31 dicembre 2026 ad Albiez-Montrond: spettacolo di fuoco e fuochi d'artificio in place Opinel, ballo gratuito, il C'Show della settimana al Mollard e il cenone in appartamento.",
        metaDescription: "31 dicembre 2026 ad Albiez-Montrond: spettacolo di fuoco e fuochi d'artificio in place Opinel, ballo gratuito, C'Show al Mollard e cenone in appartamento.",
        excerpt: "Spettacolo di fuoco, fuochi d'artificio e ballo gratuiti al Chef-Lieu, il C'Show al Mollard, il cenone in appartamento: Capodanno ad Albiez.",
        keywords: ["Capodanno Albiez-Montrond", "Capodanno Albiez", "Capodanno stazione sciistica Maurienne", "fuochi d'artificio 31 dicembre Albiez", "Capodanno sulla neve Savoia"],
      },
    },
  },
  {
    slug: "patrimoine-baroque-albiez",
    stage: "sur-place",
    date: "2026-12-08",
    // Sources dans lib/heritage.ts. Couverture : Saint-Nicolas de Montrond et les Aiguilles
    // d'Arves en hiver, Wikimedia Commons, CC BY-SA 2.0.
    image: "blog/eglise-saint-nicolas-montrond-pierre-bn.jpg",
    imageCredit: {
      author: "Pierre_Bn",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Montrond_(32923553855).jpg",
      license: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
    },
    season: null,
    locales: {
      fr: PATRIMOINE_FR,
      en: {
        title: "Albiez heritage: churches, chapels and Baroque art",
        description: "Saint-Michel and Saint-Nicolas churches, the Baroque altarpiece of Montrond (1688), the hamlet chapels, the Mollard ecomuseum and the Rival loop: the heritage of Albiez-Montrond near the apartment.",
        metaDescription: "Saint-Michel and Saint-Nicolas churches, Montrond's Baroque altarpiece (1688), hamlet chapels, the Mollard ecomuseum and the Rival loop in Albiez.",
        excerpt: "Two churches, a listed Baroque high altar in Montrond, the hamlet chapels and the Mollard ecomuseum: the heritage of Albiez.",
        keywords: ["Albiez-Montrond heritage", "Saint-Nicolas church Montrond", "Albiez church", "Albiez chapels", "Baroque Maurienne"],
      },
      de: {
        title: "Kulturerbe in Albiez: Kirchen, Kapellen und Barock",
        description: "Die Kirchen Saint-Michel und Saint-Nicolas, der Barockaltar von Montrond (1688), die Kapellen der Weiler, das Ökomuseum von Le Mollard und der Tour du Rival: das Kulturerbe von Albiez-Montrond.",
        metaDescription: "Kirchen Saint-Michel und Saint-Nicolas, Barockaltar von Montrond (1688), Kapellen der Weiler, Ökomuseum und Tour du Rival: Kulturerbe von Albiez.",
        excerpt: "Zwei Kirchen, ein denkmalgeschützter Barockaltar in Montrond, die Kapellen der Weiler und das Ökomuseum von Le Mollard: das Kulturerbe von Albiez.",
        keywords: ["Kulturerbe Albiez-Montrond", "Kirche Saint-Nicolas Montrond", "Kirche Albiez", "Kapellen Albiez", "Barock Maurienne"],
      },
      es: {
        title: "El patrimonio de Albiez: iglesias, capillas y barroco",
        description: "Las iglesias Saint-Michel y Saint-Nicolas, el retablo barroco de Montrond (1688), las capillas de las aldeas, el ecomuseo del Mollard y la vuelta del Rival: el patrimonio de Albiez-Montrond.",
        metaDescription: "Iglesias Saint-Michel y Saint-Nicolas, retablo barroco de Montrond (1688), capillas de las aldeas, ecomuseo del Mollard y vuelta del Rival en Albiez.",
        excerpt: "Dos iglesias, un altar mayor barroco catalogado en Montrond, las capillas de las aldeas y el ecomuseo del Mollard: el patrimonio de Albiez.",
        keywords: ["patrimonio Albiez-Montrond", "iglesia Saint-Nicolas Montrond", "iglesia Albiez", "capillas Albiez", "barroco Maurienne"],
      },
      it: {
        title: "Il patrimonio di Albiez: chiese, cappelle e barocco",
        description: "Le chiese di Saint-Michel e Saint-Nicolas, il retablo barocco di Montrond (1688), le cappelle delle frazioni, l'ecomuseo del Mollard e il giro del Rival: il patrimonio di Albiez-Montrond.",
        metaDescription: "Chiese di Saint-Michel e Saint-Nicolas, retablo barocco di Montrond (1688), cappelle delle frazioni, ecomuseo del Mollard e giro del Rival ad Albiez.",
        excerpt: "Due chiese, un altare maggiore barocco tutelato a Montrond, le cappelle delle frazioni e l'ecomuseo del Mollard: il patrimonio di Albiez.",
        keywords: ["patrimonio Albiez-Montrond", "chiesa Saint-Nicolas Montrond", "chiesa Albiez", "cappelle Albiez", "barocco Maurienne"],
      },
    },
  },
  {
    slug: "ski-de-fond-albiez",
    stage: "sur-place",
    date: "2026-12-08",
    // Albiez n'a pas de piste de fond damée (FAQ de l'office de tourisme) : l'article dit où
    // aller. Chiffres dans lib/nordic-areas.ts. Couverture : piste de fond à Bessans,
    // Wikimedia Commons, CC BY-SA 2.0 (choisie le 2026-12-08, l'hôte ayant demandé une photo
    // de ski de fond).
    image: "blog/ski-de-fond-bessans-pierre-bn.jpg",
    imageCredit: {
      author: "Pierre_Bn",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Bessans_(32979231912).jpg",
      license: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
    },
    season: "hiver",
    locales: {
      fr: {
        title: "Ski de fond près d'Albiez : où aller",
        description: "Albiez n'a pas de piste de ski de fond damée. Où aller depuis l'appartement : Saint-Sorlin-d'Arves, Les Karellis (gratuit), le Grand Coin, Bessans, et où louer ses skis de fond au Mollard.",
        metaDescription: "Pas de piste de fond damée à Albiez : où aller depuis l'appartement (Saint-Sorlin, Les Karellis gratuit, Grand Coin, Bessans) et où louer au Mollard.",
        excerpt: "Pas de piste de fond à Albiez, mais quatre sites à une heure ou moins : Saint-Sorlin, Les Karellis gratuites, le Grand Coin, et Bessans pour une journée entière.",
        keywords: ["ski de fond Albiez-Montrond", "ski de fond Maurienne", "Grand Coin ski de fond", "Karellis ski nordique", "Bessans ski de fond"],
      },
      en: {
        title: "Cross-country skiing near Albiez: where to go",
        description: "Albiez has no groomed cross-country trail. Where to go from the apartment: Saint-Sorlin-d'Arves, Les Karellis (free), Le Grand Coin, Bessans, and where to rent cross-country skis in Le Mollard.",
        metaDescription: "No groomed cross-country trail in Albiez: where to go instead (Saint-Sorlin, free Les Karellis, Le Grand Coin, Bessans) and where to rent skis.",
        excerpt: "No cross-country trail in Albiez, but four sites within an hour or less: Saint-Sorlin, free Les Karellis, Le Grand Coin, and Bessans for a full day.",
        keywords: ["cross-country skiing Albiez-Montrond", "cross-country skiing Maurienne", "Grand Coin nordic skiing", "Karellis nordic skiing", "Bessans cross-country skiing"],
      },
      de: {
        title: "Langlauf bei Albiez: wohin?",
        description: "Albiez hat keine präparierte Langlaufloipe. Wohin von der Wohnung aus: Saint-Sorlin-d'Arves, Les Karellis (kostenlos), Le Grand Coin, Bessans, und wo man in Le Mollard Langlaufski leiht.",
        metaDescription: "Keine präparierte Loipe in Albiez: wohin stattdessen (Saint-Sorlin, Les Karellis kostenlos, Le Grand Coin, Bessans) und wo man Langlaufski leiht.",
        excerpt: "Keine Loipe in Albiez, aber vier Gebiete in höchstens einer Stunde: Saint-Sorlin, die kostenlosen Karellis, Le Grand Coin und Bessans für einen ganzen Tag.",
        keywords: ["Langlauf Albiez-Montrond", "Langlauf Maurienne", "Grand Coin Langlauf", "Karellis Langlauf", "Bessans Langlauf"],
      },
      es: {
        title: "Esquí de fondo cerca de Albiez: adónde ir",
        description: "Albiez no tiene pista de esquí de fondo pisada. Adónde ir desde el apartamento: Saint-Sorlin-d'Arves, Les Karellis (gratis), Le Grand Coin, Bessans, y dónde alquilar esquís de fondo en Le Mollard.",
        metaDescription: "Albiez no tiene pista de fondo pisada: adónde ir (Saint-Sorlin, Les Karellis gratis, Le Grand Coin, Bessans) y dónde alquilar esquís de fondo.",
        excerpt: "Ninguna pista de fondo en Albiez, pero cuatro sitios a una hora o menos: Saint-Sorlin, Les Karellis gratuitas, Le Grand Coin y Bessans para un día entero.",
        keywords: ["esquí de fondo Albiez-Montrond", "esquí de fondo Maurienne", "Grand Coin esquí de fondo", "Karellis esquí nórdico", "Bessans esquí de fondo"],
      },
      it: {
        title: "Sci di fondo vicino ad Albiez: dove andare",
        description: "Albiez non ha piste di sci di fondo battute. Dove andare dall'appartamento: Saint-Sorlin-d'Arves, Les Karellis (gratis), Le Grand Coin, Bessans, e dove noleggiare gli sci da fondo a Le Mollard.",
        metaDescription: "Ad Albiez non ci sono piste di fondo battute: dove andare (Saint-Sorlin, Les Karellis gratis, Le Grand Coin, Bessans) e dove noleggiare gli sci.",
        excerpt: "Nessuna pista da fondo ad Albiez, ma quattro siti a un'ora o meno: Saint-Sorlin, Les Karellis gratuite, Le Grand Coin e Bessans per una giornata intera.",
        keywords: ["sci di fondo Albiez-Montrond", "sci di fondo Maurienne", "Grand Coin sci di fondo", "Karellis sci nordico", "Bessans sci di fondo"],
      },
    },
  },
  {
    slug: "stations-voisines-albiez",
    stage: "reserver",
    date: "2026-12-08",
    // Thème « stations voisines » des suggestions de Google. Prix et routes dans
    // lib/neighbour-resorts.ts. Couverture : la photo des Sybelles de la page ski (choix de
    // l'hôte, 2026-12-08).
    image: "activites-hiver/05-les-sybelles.jpg",
    season: "hiver",
    locales: {
      fr: STATIONS_FR,
      en: {
        title: "Ski areas near Albiez and what their lift passes cost",
        description: "The ski areas within an hour of Albiez-Montrond, with the road distance and the lift pass price: Les Sybelles, Les Karellis, Valloire, Val Thorens via Orelle, Saint-François-Longchamp.",
        metaDescription: "Ski areas within an hour of Albiez, with road distance and lift pass price: Les Sybelles, Les Karellis, Valloire, Orelle and Saint-François-Longchamp.",
        excerpt: "Les Sybelles, Les Karellis, Valloire, Orelle: the large neighbouring ski areas, the drive from the apartment, and their lift pass prices next to Albiez's.",
        keywords: ["ski resorts near Albiez-Montrond", "Albiez Sybelles lift pass", "Maurienne ski pass prices", "Les Karellis", "cheap ski pass Savoie"],
      },
      de: {
        title: "Skigebiete rund um Albiez und ihre Skipasspreise",
        description: "Die Skigebiete höchstens eine Stunde von Albiez-Montrond, mit Entfernung auf der Straße und Skipasspreis: Les Sybelles, Les Karellis, Valloire, Val Thorens über Orelle, Saint-François-Longchamp.",
        metaDescription: "Skigebiete bis eine Stunde von Albiez, mit Fahrstrecke und Skipasspreis: Les Sybelles, Les Karellis, Valloire, Orelle und Saint-François-Longchamp.",
        excerpt: "Les Sybelles, Les Karellis, Valloire, Orelle: die großen Nachbarskigebiete, die Fahrt ab der Wohnung und ihre Skipasspreise im Vergleich zu Albiez.",
        keywords: ["Skigebiete bei Albiez-Montrond", "Skipass Albiez Sybelles", "Skipass Preise Maurienne", "Les Karellis", "günstiger Skipass Savoyen"],
      },
      es: {
        title: "Estaciones vecinas de Albiez y el precio de sus forfaits",
        description: "Los dominios esquiables a menos de una hora de Albiez-Montrond, con la distancia por carretera y el precio del forfait: Les Sybelles, Les Karellis, Valloire, Val Thorens por Orelle, Saint-François-Longchamp.",
        metaDescription: "Dominios a menos de una hora de Albiez, con distancia por carretera y precio del forfait: Les Sybelles, Les Karellis, Valloire, Orelle y Saint-François.",
        excerpt: "Les Sybelles, Les Karellis, Valloire, Orelle: los grandes dominios vecinos, el trayecto desde el apartamento y el precio de sus forfaits frente al de Albiez.",
        keywords: ["estaciones cerca de Albiez-Montrond", "forfait Albiez Sybelles", "precio forfait esquí Maurienne", "Les Karellis", "forfait barato Saboya"],
      },
      it: {
        title: "Le stazioni vicine ad Albiez e il prezzo dei loro skipass",
        description: "I comprensori sciistici a meno di un'ora da Albiez-Montrond, con la distanza su strada e il prezzo dello skipass: Les Sybelles, Les Karellis, Valloire, Val Thorens da Orelle, Saint-François-Longchamp.",
        metaDescription: "Comprensori a meno di un'ora da Albiez, con distanza su strada e prezzo dello skipass: Les Sybelles, Les Karellis, Valloire, Orelle e Saint-François.",
        excerpt: "Les Sybelles, Les Karellis, Valloire, Orelle: i grandi comprensori vicini, il tragitto dall'appartamento e il prezzo dei loro skipass rispetto ad Albiez.",
        keywords: ["stazioni vicino ad Albiez-Montrond", "skipass Albiez Sybelles", "prezzi skipass Maurienne", "Les Karellis", "skipass economico Savoia"],
      },
    },
  },
  {
    slug: "neige-de-culture-albiez",
    stage: "sur-place",
    date: "2026-12-08",
    // Sources : étude ClimSnow de la commune (2024), fiche Explore Maurienne de la visite de
    // l'usine à neige, l'hôte (lac du Mollard = retenue, deux ESF). Couverture : le lac du
    // Mollard enneigé, photo d'Alain Bonnet (même post que les articles webcams et neige
    // avant l'ouverture), choix de l'hôte du 2026-12-08.
    image: "blog/lac-du-mollard-neige-novembre-2026-alain-bonnet.jpg",
    imageCredit: {
      author: "Alain Bonnet",
      sourceUrl: "https://www.facebook.com/groups/283454530351173/posts/1394513085911973/",
    },
    season: "hiver",
    locales: {
      fr: {
        title: "La neige de culture à Albiez, et la visite de l'usine à neige",
        description: "Un tiers des pistes d'Albiez-Montrond est équipé en neige de culture, alimentée par le lac du Mollard. Où elle est produite, ce qu'elle garantit, et la visite gratuite de l'usine à neige le jeudi.",
        metaDescription: "Un tiers des pistes d'Albiez est équipé en neige de culture, alimentée par le lac du Mollard : où elle est produite, et la visite gratuite du jeudi.",
        excerpt: "Où la station fabrique sa neige, d'où vient l'eau, ce que ça garantit vraiment, et la visite gratuite de l'usine à neige le jeudi après-midi.",
        keywords: ["neige de culture Albiez", "usine à neige Albiez-Montrond", "enneigeurs Albiez", "lac du Mollard retenue", "visite usine à neige"],
      },
      en: {
        title: "Snowmaking in Albiez, and the snow factory visit",
        description: "A third of the pistes in Albiez-Montrond are equipped for snowmaking, fed by the Mollard lake. Where the snow is made, what it guarantees, and the free Thursday visit of the snow factory.",
        metaDescription: "A third of Albiez's pistes have snowmaking, fed by the Mollard lake: where the snow is made, what it guarantees, and the free Thursday factory tour.",
        excerpt: "Where the resort makes its snow, where the water comes from, what it really guarantees, and the free snow factory visit on Thursday afternoons.",
        keywords: ["Albiez snowmaking", "Albiez-Montrond snow factory", "snow cannons Albiez", "Albiez snow guarantee", "Mollard lake reservoir"],
      },
      de: {
        title: "Beschneiung in Albiez und Besuch der Schneefabrik",
        description: "Ein Drittel der Pisten von Albiez-Montrond ist beschneit, gespeist aus dem See von Le Mollard. Wo der Schnee entsteht, was er garantiert und die kostenlose Führung durch die Schneefabrik am Donnerstag.",
        metaDescription: "Ein Drittel der Pisten von Albiez wird beschneit, gespeist aus dem Mollard-See: wo der Schnee entsteht und die kostenlose Führung am Donnerstag.",
        excerpt: "Wo das Skigebiet seinen Schnee macht, woher das Wasser kommt, was das wirklich garantiert, und die kostenlose Führung durch die Schneefabrik am Donnerstagnachmittag.",
        keywords: ["Beschneiung Albiez", "Schneefabrik Albiez-Montrond", "Schneekanonen Albiez", "Schneesicherheit Albiez", "See Le Mollard Speicherbecken"],
      },
      es: {
        title: "La nieve de cultivo en Albiez y la visita a la fábrica de nieve",
        description: "Un tercio de las pistas de Albiez-Montrond tiene nieve de cultivo, alimentada por el lago de Le Mollard. Dónde se produce, qué garantiza y la visita gratuita a la fábrica de nieve los jueves.",
        metaDescription: "Un tercio de las pistas de Albiez tiene nieve de cultivo, alimentada por el lago del Mollard: dónde se produce y la visita gratuita de los jueves.",
        excerpt: "Dónde fabrica la estación su nieve, de dónde viene el agua, qué garantiza de verdad y la visita gratuita a la fábrica de nieve el jueves por la tarde.",
        keywords: ["nieve de cultivo Albiez", "fábrica de nieve Albiez-Montrond", "cañones de nieve Albiez", "nieve garantizada Albiez", "lago de Le Mollard embalse"],
      },
      it: {
        title: "Neve programmata ad Albiez e la visita alla fabbrica della neve",
        description: "Un terzo delle piste di Albiez-Montrond è coperto da neve programmata, alimentata dal lago del Mollard. Dove viene prodotta, cosa garantisce e la visita gratuita alla fabbrica della neve il giovedì.",
        metaDescription: "Un terzo delle piste di Albiez ha neve programmata, alimentata dal lago del Mollard: dove viene prodotta e la visita gratuita del giovedì.",
        excerpt: "Dove la stazione fabbrica la sua neve, da dove arriva l'acqua, cosa garantisce davvero e la visita gratuita alla fabbrica della neve il giovedì pomeriggio.",
        keywords: ["neve programmata Albiez", "fabbrica della neve Albiez-Montrond", "cannoni da neve Albiez", "innevamento Albiez", "lago del Mollard bacino"],
      },
    },
  },
  {
    slug: "albiez-le-vieux-albiez-le-jeune-montrond",
    stage: "reserver",
    date: "2026-12-08",
    // Deuxième thème des suggestions de Google autour d'Albiez (près de 70 suggestions sur
    // « albiez le vieux » et « albiez le jeune »), relevé le 2026-12-07. Couverture :
    // Albiez-le-Jeune vu du col du Mollard, Wikimedia Commons, CC BY-SA 4.0 (choix de l'hôte).
    image: "blog/albiez-le-jeune-depuis-col-du-mollard.jpg",
    imageCredit: {
      author: "Florian Pépellin",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Albiez-le-Jeune_depuis_Col_du_Mollard_(mai_2025).JPG",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
    season: null,
    locales: {
      fr: {
        title: "Albiez-le-Vieux, Albiez-le-Jeune, Albiez-Montrond : qui est qui ?",
        description: "Albiez-le-Vieux est devenu Albiez-Montrond en 1972 ; Albiez-le-Jeune est la commune voisine, sans pistes. Où skier, quel nom taper dans le GPS, et le hameau où est né l'Opinel.",
        metaDescription: "Albiez-le-Vieux est devenu Albiez-Montrond en 1972 ; Albiez-le-Jeune, la commune voisine, n'a pas de pistes. Où skier et quel nom taper dans le GPS.",
        excerpt: "Trois noms pour deux communes et une seule station : qui est qui, où sont les pistes, et ce que le skibus dessert.",
        keywords: ["Albiez-le-Vieux", "Albiez-le-Jeune", "Albiez-Montrond", "Albiez Chef-Lieu", "Montrond Savoie"],
      },
      en: {
        title: "Albiez-le-Vieux, Albiez-le-Jeune, Albiez-Montrond: who is who?",
        description: "Albiez-le-Vieux became Albiez-Montrond in 1972; Albiez-le-Jeune is the neighbouring village, with no slopes. Where to ski, what to type in your GPS, and the hamlet where the Opinel knife was born.",
        metaDescription: "Albiez-le-Vieux became Albiez-Montrond in 1972; Albiez-le-Jeune next door has no slopes. Where to ski, what to type in your GPS, and the Opinel hamlet.",
        excerpt: "Three names for two municipalities and a single ski resort: who is who, where the slopes are, and where the ski bus goes.",
        keywords: ["Albiez-le-Vieux", "Albiez-le-Jeune", "Albiez-Montrond", "Albiez ski resort", "Montrond Savoie"],
      },
      de: {
        title: "Albiez-le-Vieux, Albiez-le-Jeune, Albiez-Montrond: wer ist wer?",
        description: "Aus Albiez-le-Vieux wurde 1972 Albiez-Montrond; Albiez-le-Jeune ist das Nachbardorf ohne Pisten. Wo man Ski fährt, was man ins Navi eingibt und der Weiler, in dem das Opinel-Messer entstand.",
        metaDescription: "Aus Albiez-le-Vieux wurde 1972 Albiez-Montrond; Albiez-le-Jeune nebenan hat keine Pisten. Wo man Ski fährt und was man ins Navi eingibt.",
        excerpt: "Drei Namen für zwei Gemeinden und ein Skigebiet: wer wer ist, wo die Pisten liegen und wohin der Skibus fährt.",
        keywords: ["Albiez-le-Vieux", "Albiez-le-Jeune", "Albiez-Montrond", "Skigebiet Albiez", "Montrond Savoyen"],
      },
      es: {
        title: "Albiez-le-Vieux, Albiez-le-Jeune y Montrond: quién es quién",
        description: "Albiez-le-Vieux pasó a ser Albiez-Montrond en 1972; Albiez-le-Jeune es el pueblo vecino, sin pistas. Dónde esquiar, qué escribir en el GPS y la aldea donde nació la navaja Opinel.",
        metaDescription: "Albiez-le-Vieux pasó a ser Albiez-Montrond en 1972; Albiez-le-Jeune, al lado, no tiene pistas. Dónde esquiar, qué poner en el GPS y la cuna de Opinel.",
        excerpt: "Tres nombres para dos municipios y una sola estación: quién es quién, dónde están las pistas y adónde va el skibus.",
        keywords: ["Albiez-le-Vieux", "Albiez-le-Jeune", "Albiez-Montrond", "estación de esquí Albiez", "Montrond Saboya"],
      },
      it: {
        title: "Albiez-le-Vieux, Albiez-le-Jeune, Albiez-Montrond: chi è chi?",
        description: "Albiez-le-Vieux è diventato Albiez-Montrond nel 1972; Albiez-le-Jeune è il paese vicino, senza piste. Dove sciare, cosa scrivere nel navigatore e la frazione dove è nato il coltello Opinel.",
        metaDescription: "Albiez-le-Vieux è diventato Albiez-Montrond nel 1972; Albiez-le-Jeune, accanto, non ha piste. Dove sciare, cosa mettere nel navigatore e la culla Opinel.",
        excerpt: "Tre nomi per due comuni e una sola stazione: chi è chi, dove sono le piste e dove passa lo skibus.",
        keywords: ["Albiez-le-Vieux", "Albiez-le-Jeune", "Albiez-Montrond", "stazione sciistica Albiez", "Montrond Savoia"],
      },
    },
  },
  {
    slug: "webcam-enneigement-albiez",
    stage: "preparer",
    date: "2026-12-07",
    updated: "2026-12-08",
    // Le thème le plus demandé dans les suggestions de Google autour d'Albiez (webcam,
    // enneigement, pistes ouvertes, météo neige), relevé le 2026-12-07.
    // Photo d'Alain Bonnet, même post que l'article « neige-albiez-avant-ouverture-2026 »
    // (groupe Facebook « Albiez ... vos plus beaux clichés ! ») : un télésiège sous le
    // soleil, les Aiguilles d'Arves à l'horizon. Choix de l'hôte, 2026-12-07.
    image: "blog/telesiege-aiguilles-d-arves-alain-bonnet.jpg",
    imageCredit: {
      author: "Alain Bonnet",
      sourceUrl: "https://www.facebook.com/groups/283454530351173/posts/1394513085911973/",
    },
    season: "hiver",
    locales: {
      fr: {
        title: "Webcams et enneigement à Albiez : la neige en direct",
        description: "Les webcams d'Albiez-Montrond en direct, la hauteur de neige et les pistes ouvertes du bulletin de la station, et les prévisions de neige à 6 jours.",
        metaDescription: "Les webcams d'Albiez-Montrond en direct, la hauteur de neige et les pistes ouvertes du bulletin de la station, et les prévisions de neige à 6 jours.",
        excerpt: "Les deux webcams de la station en direct, dont celle du sommet de notre télésiège, le bulletin d'enneigement et les prévisions de neige que nous consultons avant de monter.",
        keywords: [
          "webcam Albiez-Montrond",
          "enneigement Albiez-Montrond",
          "hauteur de neige Albiez",
          "pistes ouvertes Albiez",
          "météo neige Albiez-Montrond"
        ]
      },
      en: {
        title: "Albiez webcams and snow report: live snow conditions",
        description: "Live webcams of Albiez-Montrond ski resort, snow depth and open slopes from the resort's snow report, and the 6-day snow forecast.",
        metaDescription: "Live webcams of Albiez-Montrond ski resort, snow depth and open slopes from the resort's snow report, and the 6-day snow forecast.",
        excerpt: "The resort's two live webcams, including the one at the top of our chairlift, the snow report and the snow forecast we check before driving up.",
        keywords: [
          "Albiez-Montrond webcam",
          "Albiez-Montrond snow report",
          "Albiez ski resort snow depth",
          "Albiez-Montrond weather",
          "Albiez-Montrond snow forecast"
        ]
      },
      de: {
        title: "Webcams und Schneebericht Albiez: der Schnee live",
        description: "Die Live-Webcams des Skigebiets Albiez-Montrond, Schneehöhe und offene Pisten aus dem Schneebericht und die Schneevorhersage für 6 Tage.",
        metaDescription: "Die Live-Webcams des Skigebiets Albiez-Montrond, Schneehöhe und offene Pisten aus dem Schneebericht und die Schneevorhersage für 6 Tage.",
        excerpt: "Die beiden Live-Webcams des Skigebiets, darunter die an der Bergstation unseres Sessellifts, der Schneebericht und die Schneevorhersage, die wir vor der Anreise lesen.",
        keywords: [
          "Webcam Albiez-Montrond",
          "Schneebericht Albiez-Montrond",
          "Schneehöhe Albiez",
          "Wetter Albiez-Montrond",
          "Skigebiet Albiez-Montrond"
        ]
      },
      es: {
        title: "Webcams y nieve en Albiez: la nieve en directo",
        description: "Las webcams de Albiez-Montrond en directo, la altura de nieve y las pistas abiertas del parte de la estación, y la previsión de nieve a 6 días.",
        metaDescription: "Las webcams de Albiez-Montrond en directo, la altura de nieve y las pistas abiertas del parte de la estación, y la previsión de nieve a 6 días.",
        excerpt: "Las dos webcams de la estación en directo, entre ellas la de la cima de nuestro telesilla, el parte de nieve y la previsión que consultamos antes de subir.",
        keywords: [
          "webcam Albiez-Montrond",
          "parte de nieve Albiez-Montrond",
          "altura de nieve Albiez",
          "tiempo Albiez-Montrond",
          "estación de esquí Albiez-Montrond"
        ]
      },
      it: {
        title: "Webcam e neve ad Albiez: la neve in diretta",
        description: "Le webcam di Albiez-Montrond in diretta, altezza della neve e piste aperte dal bollettino della stazione, e le previsioni di neve a 6 giorni.",
        metaDescription: "Le webcam di Albiez-Montrond in diretta, altezza della neve e piste aperte dal bollettino della stazione, e le previsioni di neve a 6 giorni.",
        excerpt: "Le due webcam della stazione in diretta, tra cui quella in cima alla nostra seggiovia, il bollettino neve e le previsioni che consultiamo prima di salire.",
        keywords: [
          "webcam Albiez-Montrond",
          "bollettino neve Albiez-Montrond",
          "altezza neve Albiez",
          "meteo Albiez-Montrond",
          "stazione sciistica Albiez-Montrond"
        ]
      },
    },
  },
  {
    // Née d'une demande de l'hôte (2026-12-12) : pas de lave-linge dans l'appartement.
    // Écrite pour l'été et l'hors-saison autant que pour l'hiver. Aucune mention du public
    // pro : seule la page /sejour-longue-duree renvoie ici (lien à sens unique).
    slug: "laverie-albiez",
    stage: "sur-place",
    date: "2026-12-12",
    image: "blog/laverie-libre-service-24h.jpg",
    imageCredit: {
      author: "Cjp24",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Laverie_en_plein_air,_France.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
    season: null,
    locales: {
      fr: {
        title: "Laverie près d'Albiez : où laver son linge pendant le séjour",
        description:
          "Pas de lave-linge dans l'appartement : les laveries de Saint-Jean-de-Maurienne, dont une ouverte 24 h/24, et celle de Saint-Sorlin-d'Arves, à combiner avec les courses ou une demi-journée au village.",
        metaDescription:
          "Pas de lave-linge dans l'appartement : les laveries de Saint-Jean-de-Maurienne (24 h/24) et de Saint-Sorlin-d'Arves, avec les courses ou une sortie.",
        excerpt:
          "Deux semaines l'été, une lessive au milieu du séjour : trois laveries à portée, et la sortie qui va avec.",
        keywords: [
          "laverie Albiez-Montrond",
          "laverie Saint-Jean-de-Maurienne",
          "laverie Saint-Sorlin-d'Arves",
          "laverie automatique Maurienne",
          "lessive vacances montagne",
        ],
      },
      en: {
        title: "Laundrette near Albiez: where to wash clothes during your stay",
        description:
          "No washing machine in the apartment: the laundrettes of Saint-Jean-de-Maurienne, one of them open 24/7, and the one in Saint-Sorlin-d'Arves, to combine with the shopping or half a day in the village.",
        metaDescription:
          "No washing machine in the apartment: laundrettes in Saint-Jean-de-Maurienne (open 24/7) and Saint-Sorlin-d'Arves, with the shopping or an outing.",
        excerpt:
          "Two weeks in summer, one wash halfway through: three laundrettes within reach, and the outing that goes with each.",
        keywords: [
          "laundrette Albiez-Montrond",
          "laundromat Saint-Jean-de-Maurienne",
          "laundrette Saint-Sorlin-d'Arves",
          "self-service laundry Maurienne",
          "laundry mountain holiday",
        ],
      },
      de: {
        title: "Waschsalon bei Albiez: Wäsche waschen während des Urlaubs",
        description:
          "Keine Waschmaschine in der Wohnung: die Waschsalons in Saint-Jean-de-Maurienne, einer davon rund um die Uhr geöffnet, und der in Saint-Sorlin-d'Arves, kombiniert mit dem Einkauf oder einem halben Tag im Dorf.",
        metaDescription:
          "Keine Waschmaschine in der Wohnung: Waschsalons in Saint-Jean-de-Maurienne (rund um die Uhr) und Saint-Sorlin-d'Arves, mit Einkauf oder Ausflug.",
        excerpt:
          "Zwei Wochen im Sommer, eine Wäsche zur Halbzeit: drei Waschsalons in Reichweite und der passende Ausflug dazu.",
        keywords: [
          "Waschsalon Albiez-Montrond",
          "Waschsalon Saint-Jean-de-Maurienne",
          "Waschsalon Saint-Sorlin-d'Arves",
          "Waschsalon Maurienne",
          "Wäsche waschen Bergurlaub",
        ],
      },
      es: {
        title: "Lavandería cerca de Albiez: dónde lavar la ropa en su estancia",
        description:
          "Sin lavadora en el apartamento: las lavanderías de Saint-Jean-de-Maurienne, una abierta 24 h, y la de Saint-Sorlin-d'Arves, para combinar con la compra o media jornada en el pueblo.",
        metaDescription:
          "Sin lavadora en el apartamento: lavanderías en Saint-Jean-de-Maurienne (abierta 24 h) y Saint-Sorlin-d'Arves, junto con la compra o una salida.",
        excerpt:
          "Dos semanas en verano, una colada a mitad de estancia: tres lavanderías a su alcance y la salida que va con cada una.",
        keywords: [
          "lavandería Albiez-Montrond",
          "lavandería Saint-Jean-de-Maurienne",
          "lavandería Saint-Sorlin-d'Arves",
          "lavandería autoservicio Maurienne",
          "colada vacaciones montaña",
        ],
      },
      it: {
        title: "Lavanderia vicino ad Albiez: dove fare il bucato in vacanza",
        description:
          "Niente lavatrice nell'appartamento: le lavanderie di Saint-Jean-de-Maurienne, una aperta 24 ore su 24, e quella di Saint-Sorlin-d'Arves, da abbinare alla spesa o a mezza giornata in paese.",
        metaDescription:
          "Niente lavatrice nell'appartamento: lavanderie a Saint-Jean-de-Maurienne (aperta 24 ore su 24) e Saint-Sorlin-d'Arves, con la spesa o un'uscita.",
        excerpt:
          "Due settimane d'estate, un bucato a metà soggiorno: tre lavanderie a portata di mano e l'uscita che va con ciascuna.",
        keywords: [
          "lavanderia Albiez-Montrond",
          "lavanderia Saint-Jean-de-Maurienne",
          "lavanderia Saint-Sorlin-d'Arves",
          "lavanderia self-service Maurienne",
          "bucato vacanze montagna",
        ],
      },
    },
  },
  {
    // Née d'une question de voyageuse sur Airbnb (2026-12-11). Faits confirmés par l'hôte :
    // aucune prise à la résidence, la borne du Sherpa est pour les vélos.
    slug: "recharger-voiture-electrique-albiez",
    stage: "preparer",
    date: "2026-12-11",
    // Bornes rapides de l'Autoport du Fréjus (Freney), en Maurienne — pas celles que
    // l'article recommande : la légende du crédit suffit, le texte ne la commente pas.
    image: "blog/bornes-recharge-maurienne-autoport-frejus.jpg",
    imageCredit: {
      author: "Sebleouf",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Autoport_du_Fr%C3%A9jus_-_Bornes_chargement_%C3%A9lectrique_Ionity_(mai_2022).jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
    season: null,
    locales: {
      fr: {
        title: "Voiture électrique à Albiez : où recharger avant de monter",
        description:
          "Aucune borne à Albiez : rechargez à Saint-Jean-de-Maurienne, au Superchargeur Tesla ou à la borne rapide VW, et faites vos courses pendant la charge.",
        metaDescription: "Aucune borne à Albiez : rechargez à Saint-Jean-de-Maurienne, au Superchargeur Tesla ou à la borne rapide VW, et faites vos courses pendant la charge.",
        excerpt:
          "Pas de borne au village ni à la résidence : la bonne méthode, c'est la recharge rapide à Saint-Jean, pendant les courses, juste avant la montée.",
        keywords: [
          "recharge voiture électrique Albiez",
          "borne recharge Albiez-Montrond",
          "Superchargeur Saint-Jean-de-Maurienne",
          "borne rapide Saint-Jean-de-Maurienne",
          "voiture électrique montagne hiver",
        ],
      },
      en: {
        title: "Electric car to Albiez: where to charge before the climb",
        description:
          "No charger in Albiez: top up in Saint-Jean-de-Maurienne at the Tesla Supercharger or the VW fast charger, and do your food shopping while you charge.",
        metaDescription: "No charger in Albiez: top up in Saint-Jean-de-Maurienne at the Tesla Supercharger or the VW fast charger, and do your food shopping while you charge.",
        excerpt:
          "No charging point in the village or at the residence: the smart move is a fast charge in Saint-Jean, during the food shop, just before the climb.",
        keywords: [
          "EV charging Albiez",
          "electric car charging Albiez-Montrond",
          "Supercharger Saint-Jean-de-Maurienne",
          "fast charger Saint-Jean-de-Maurienne",
          "electric car mountains winter",
        ],
      },
      de: {
        title: "Mit dem E-Auto nach Albiez: wo vor dem Anstieg laden",
        description:
          "Keine Ladesäule in Albiez: In Saint-Jean-de-Maurienne am Tesla Supercharger oder an der VW-Schnellladesäule laden und dabei einkaufen.",
        metaDescription: "Keine Ladesäule in Albiez: In Saint-Jean-de-Maurienne am Tesla Supercharger oder an der VW-Schnellladesäule laden und dabei einkaufen.",
        excerpt:
          "Keine Ladestation im Dorf und an der Residenz: Am besten lädt man schnell in Saint-Jean, während des Einkaufs, direkt vor dem Anstieg.",
        keywords: [
          "Elektroauto laden Albiez",
          "Ladestation Albiez-Montrond",
          "Supercharger Saint-Jean-de-Maurienne",
          "Schnellladesäule Saint-Jean-de-Maurienne",
          "Elektroauto Berge Winter",
        ],
      },
      es: {
        title: "Coche eléctrico a Albiez: dónde recargar antes de subir",
        description:
          "Sin cargador en Albiez: recargue en Saint-Jean-de-Maurienne, en el Supercargador Tesla o el cargador rápido VW, y haga la compra mientras carga.",
        metaDescription: "Sin cargador en Albiez: recargue en Saint-Jean-de-Maurienne, en el Supercargador Tesla o el cargador rápido VW, y haga la compra mientras carga.",
        excerpt:
          "Ningún punto de recarga en el pueblo ni en la residencia: lo mejor es una carga rápida en Saint-Jean, durante la compra, justo antes de subir.",
        keywords: [
          "recargar coche eléctrico Albiez",
          "punto de recarga Albiez-Montrond",
          "Supercargador Saint-Jean-de-Maurienne",
          "cargador rápido Saint-Jean-de-Maurienne",
          "coche eléctrico montaña invierno",
        ],
      },
      it: {
        title: "Auto elettrica ad Albiez: dove ricaricare prima di salire",
        description:
          "Nessuna colonnina ad Albiez: ricaricate a Saint-Jean-de-Maurienne, al Supercharger Tesla o alla colonnina rapida VW, e fate la spesa nel frattempo.",
        metaDescription: "Nessuna colonnina ad Albiez: ricaricate a Saint-Jean-de-Maurienne, al Supercharger Tesla o alla colonnina rapida VW, e fate la spesa nel frattempo.",
        excerpt:
          "Nessuna colonnina in paese né alla residenza: la mossa giusta è una ricarica rapida a Saint-Jean, durante la spesa, subito prima della salita.",
        keywords: [
          "ricarica auto elettrica Albiez",
          "colonnina ricarica Albiez-Montrond",
          "Supercharger Saint-Jean-de-Maurienne",
          "ricarica rapida Saint-Jean-de-Maurienne",
          "auto elettrica montagna inverno",
        ],
      },
    },
  },
  {
    slug: "venir-a-albiez-montrond",
    stage: "preparer",
    date: "2026-12-06",
    updated: "2026-12-08",
    image: "blog/gare-saint-jean-de-maurienne-arvan.jpg",
    // Photo d'Altibus, reprise avec son crédit : l'article promeut leur ligne S33 (décision de
    // l'hôte, 2026-12-06).
    imageCredit: {
      author: "Altibus",
      sourceUrl: "https://www.altibus.com/",
    },
    season: null,
    locales: {
      fr: {
        title: "Venir à Albiez-Montrond : voiture, TGV, navette S33 et taxi",
        description: "Albiez-Montrond en voiture par l'A43, ou sans voiture : TGV jusqu'à Saint-Jean-de-Maurienne, puis navette S33 ou taxi. Sur place, tout se fait à pied.",
        metaDescription: "Albiez-Montrond en voiture par l'A43, ou sans voiture : TGV jusqu'à Saint-Jean-de-Maurienne, puis navette S33 ou taxi. Sur place, tout se fait à pied.",
        excerpt: "La route depuis Lyon, Genève ou Paris, le TGV jusqu'à Saint-Jean-de-Maurienne, la navette S33 à réserver 48 h avant, le taxi, et une semaine sans voiture une fois là-haut.",
        keywords: [
          "venir à Albiez-Montrond",
          "navette S33 Albiez",
          "train Saint-Jean-de-Maurienne Albiez",
          "taxi gare Saint-Jean-de-Maurienne",
          "accès Albiez-Montrond"
        ]
      },
      en: {
        title: "Getting to Albiez-Montrond: car, TGV, S33 shuttle bus and taxi",
        description: "Albiez-Montrond by car via the A43, or without a car: TGV to Saint-Jean-de-Maurienne, then the S33 shuttle or a taxi. Once here, you can walk everywhere.",
        metaDescription: "Albiez-Montrond by car via the A43, or without a car: TGV to Saint-Jean-de-Maurienne, then the S33 shuttle or a taxi. Once here, you can walk everywhere.",
        excerpt: "The drive from Lyon, Geneva or Paris, the TGV to Saint-Jean-de-Maurienne, the S33 shuttle to book 48 hours ahead, taxis, and a car-free week once you are up here.",
        keywords: [
          "how to get to Albiez-Montrond",
          "Albiez-Montrond by train",
          "S33 shuttle bus Albiez",
          "Saint-Jean-de-Maurienne station to Albiez",
          "nearest train station to Albiez-Montrond"
        ]
      },
      de: {
        title: "Anreise nach Albiez-Montrond: Auto, TGV, Shuttlebus S33, Taxi",
        description: "Albiez-Montrond mit dem Auto über die A43 oder ohne Auto: TGV bis Saint-Jean-de-Maurienne, dann Shuttlebus S33 oder Taxi. Vor Ort geht alles zu Fuß.",
        metaDescription: "Albiez-Montrond mit dem Auto über die A43 oder ohne Auto: TGV bis Saint-Jean-de-Maurienne, dann Shuttlebus S33 oder Taxi. Vor Ort geht alles zu Fuß.",
        excerpt: "Die Fahrt ab Lyon, Genf oder Paris, der TGV bis Saint-Jean-de-Maurienne, der Shuttlebus S33, 48 Stunden vorher zu buchen, das Taxi und eine Woche ohne Auto vor Ort.",
        keywords: [
          "Anreise Albiez-Montrond",
          "Albiez-Montrond mit dem Zug",
          "Shuttlebus S33 Albiez",
          "Bahnhof Saint-Jean-de-Maurienne Albiez",
          "Albiez-Montrond ohne Auto"
        ]
      },
      es: {
        title: "Cómo llegar a Albiez-Montrond: coche, TGV, autobús S33 y taxi",
        description: "Albiez-Montrond en coche por la A43, o sin coche: TGV hasta Saint-Jean-de-Maurienne y luego el autobús S33 o un taxi. Una vez aquí, todo se hace a pie.",
        metaDescription: "Albiez-Montrond en coche por la A43, o sin coche: TGV hasta Saint-Jean-de-Maurienne y luego el autobús S33 o un taxi. Una vez aquí, todo se hace a pie.",
        excerpt: "La carretera desde Lyon, Ginebra o París, el TGV hasta Saint-Jean-de-Maurienne, el autobús S33 que se reserva con 48 horas de antelación, el taxi y una semana sin coche aquí arriba.",
        keywords: [
          "cómo llegar a Albiez-Montrond",
          "Albiez-Montrond en tren",
          "autobús S33 Albiez",
          "estación Saint-Jean-de-Maurienne Albiez",
          "Albiez-Montrond sin coche"
        ]
      },
      it: {
        title: "Come arrivare ad Albiez-Montrond: auto, TGV, navetta S33, taxi",
        description: "Albiez-Montrond in auto dall'A43, o senz'auto: TGV fino a Saint-Jean-de-Maurienne, poi la navetta S33 o un taxi. Una volta arrivati, tutto si fa a piedi.",
        metaDescription: "Albiez-Montrond in auto dall'A43, o senz'auto: TGV fino a Saint-Jean-de-Maurienne, poi la navetta S33 o un taxi. Una volta arrivati, tutto si fa a piedi.",
        excerpt: "La strada da Lione, Ginevra o Parigi, il TGV fino a Saint-Jean-de-Maurienne, la navetta S33 da prenotare 48 ore prima, il taxi e una settimana senz'auto quassù.",
        keywords: [
          "come arrivare ad Albiez-Montrond",
          "Albiez-Montrond in treno",
          "navetta S33 Albiez",
          "stazione Saint-Jean-de-Maurienne Albiez",
          "Albiez-Montrond senza auto"
        ]
      },
    },
  },
  {
    slug: "semaine-ski-racontee-par-julia",
    stage: "sur-place",
    date: "2026-12-04",
    updated: "2026-12-06",
    // Écrit par Julia, 12 ans, la fille de l'hôte — aucune photo d'elle. Couverture choisie
    // par Julia : les pistes du Mollard, le mont Emy et les Aiguilles d'Arves, photo du site
    // officiel de la station (page domaine skiable), reprise avec l'accord de l'hôte
    // (2026-12-05).
    image: "blog/albiez-pistes-mont-emy-aiguilles-d-arves.jpg",
    imageCredit: {
      author: "Station d'Albiez-Montrond",
      sourceUrl: "https://www.station-albiez.com/fr/domaine-skiable",
    },
    season: "hiver",
    locales: {
      fr: {
        title: "Ma semaine de ski à Albiez, par moi (et pas par mes parents)",
        description:
          "Julia, 12 ans, raconte sa semaine de ski à Albiez-Montrond : l'ESF en 3e étoile, le télésiège, la crêpe au Kinder, la luge et la soirée crêpes devant Le Grinch.",
        metaDescription: "Julia, 12 ans, raconte sa semaine de ski à Albiez-Montrond : l'ESF en 3e étoile, le télésiège, la crêpe au Kinder, la luge et la soirée crêpes.",
        excerpt:
          "Les vacances au ski vues par une enfant : l'ESF, le télésiège, les crêpes, la luge… et la dispute du rideau.",
        keywords: [
          "ski en famille Albiez",
          "ESF Albiez enfants",
          "vacances au ski avec enfants",
          "Albiez-Montrond hiver",
        ],
      },
      en: {
        title: "My ski week in Albiez, by me (and not by my parents)",
        description:
          "Julia, aged 12, tells the story of her ski week in Albiez-Montrond: ski school in 3rd star, the chairlift, a Kinder crêpe, sledging and a crêpe night in front of The Grinch.",
        metaDescription: "Julia, 12, tells the story of her ski week in Albiez-Montrond: ski school in 3rd star, the chairlift, a Kinder crêpe, sledging and a crêpe night.",
        excerpt:
          "A ski holiday seen through a child's eyes: ski school, the chairlift, crêpes, sledging… and the curtain war.",
        keywords: [
          "family ski holiday Albiez",
          "ski school Albiez kids",
          "ski holiday with children France",
          "Albiez-Montrond winter",
        ],
      },
      de: {
        title: "Meine Skiwoche in Albiez, von mir (und nicht von meinen Eltern)",
        description:
          "Julia, 12 Jahre, erzählt von ihrer Skiwoche in Albiez-Montrond: Skischule im 3. Stern, der Sessellift, ein Kinder-Crêpe, Schlittenfahren und ein Crêpe-Abend vor dem Grinch.",
        metaDescription: "Julia, 12 Jahre, erzählt von ihrer Skiwoche in Albiez-Montrond: Skischule im 3. Stern, Sessellift, Kinder-Crêpe, Schlittenfahren und Crêpe-Abend.",
        excerpt:
          "Skiurlaub mit Kinderaugen: Skischule, Sessellift, Crêpes, Schlitten … und der Streit um den Vorhang.",
        keywords: [
          "Skiurlaub mit Familie Albiez",
          "Skischule Albiez Kinder",
          "Skiurlaub mit Kindern Frankreich",
          "Albiez-Montrond Winter",
        ],
      },
      es: {
        title: "Mi semana de esquí en Albiez, por mí (y no por mis padres)",
        description:
          "Julia, 12 años, cuenta su semana de esquí en Albiez-Montrond: la escuela de esquí en 3.ª estrella, el telesilla, una crepe de Kinder, el trineo y una noche de crepes viendo El Grinch.",
        metaDescription: "Julia, 12 años, cuenta su semana de esquí en Albiez-Montrond: la escuela en 3.ª estrella, el telesilla, una crepe de Kinder, el trineo y noche de crepes.",
        excerpt:
          "Las vacaciones de esquí vistas por una niña: la escuela de esquí, el telesilla, las crepes, el trineo… y la pelea por la cortina.",
        keywords: [
          "esquí en familia Albiez",
          "escuela de esquí Albiez niños",
          "vacaciones de esquí con niños Francia",
          "Albiez-Montrond invierno",
        ],
      },
      it: {
        title: "La mia settimana bianca ad Albiez, da me (non dai miei genitori)",
        description:
          "Julia, 12 anni, racconta la sua settimana bianca ad Albiez-Montrond: la scuola di sci in 3ª stella, la seggiovia, una crêpe al Kinder, lo slittino e una serata crêpe davanti al Grinch.",
        metaDescription: "Julia, 12 anni, racconta la sua settimana bianca ad Albiez-Montrond: scuola di sci in 3ª stella, seggiovia, crêpe al Kinder, slittino e serata crêpe.",
        excerpt:
          "La settimana bianca vista da una bambina: scuola di sci, seggiovia, crêpe, slittino… e la lite per la tenda.",
        keywords: [
          "settimana bianca in famiglia Albiez",
          "scuola di sci Albiez bambini",
          "sci con bambini Francia",
          "Albiez-Montrond inverno",
        ],
      },
    },
  },
  {
    slug: "neige-albiez-avant-ouverture-2026",
    stage: "preparer",
    date: "2026-11-30",
    updated: "2026-12-06",
    // Photo d'Alain Bonnet, post du 29 novembre 2026 dans le groupe Facebook « Albiez ...
    // vos plus beaux clichés ! ». Pas de licence à citer, seulement l'auteur.
    // Le village et le front de neige du Mollard vus d'en haut ; le chalet de l'appartement
    // est dans l'image.
    image: "blog/village-albiez-neige-novembre-2026-alain-bonnet.jpg",
    imageCredit: {
      author: "Alain Bonnet",
      sourceUrl: "https://www.facebook.com/groups/283454530351173/posts/1394513085911973/",
    },
    season: "hiver",
    locales: {
      fr: {
        title: "Neige à Albiez : premières traces à trois semaines de l'ouverture",
        description:
          "Fin novembre 2026 à Albiez-Montrond : 60 cm de neige au sommet des pistes et une première sortie en raquettes jusqu'à 2 100 m. Point sur la neige avant l'ouverture.",
        metaDescription: "Fin novembre 2026 à Albiez-Montrond : 60 cm de neige en haut des pistes et une première sortie en raquettes à 2 100 m. La neige avant l'ouverture.",
        excerpt:
          "60 cm au sommet des pistes fin novembre, une première boucle en raquettes jusqu'aux Aplanes : la saison se prépare.",
        keywords: [
          "neige Albiez",
          "enneigement Albiez-Montrond",
          "ouverture station Albiez 2026",
          "raquettes Aplanes",
          "webcam Albiez",
        ],
      },
      en: {
        title: "Snow in Albiez: first tracks three weeks before opening",
        description:
          "Late November 2026 in Albiez-Montrond: 60 cm of snow at the top of the slopes and a first snowshoe outing up to 2,100 m. A snow update before opening day.",
        metaDescription: "Late November 2026 in Albiez-Montrond: 60 cm of snow at the top of the slopes and a first snowshoe outing up to 2,100 m. A snow update before opening day.",
        excerpt:
          "60 cm at the top of the slopes in late November, a first snowshoe loop up to les Aplanes: the season is getting ready.",
        keywords: [
          "snow Albiez",
          "Albiez-Montrond snow conditions",
          "Albiez ski resort opening 2026",
          "snowshoeing Aplanes",
          "Albiez webcam",
        ],
      },
      de: {
        title: "Schnee in Albiez: erste Spuren drei Wochen vor der Öffnung",
        description:
          "Ende November 2026 in Albiez-Montrond: 60 cm Schnee oben an den Pisten und eine erste Schneeschuhtour bis auf 2.100 m. Schneebericht vor der Saisonöffnung.",
        metaDescription: "Ende November 2026 in Albiez-Montrond: 60 cm Schnee oben an den Pisten und eine erste Schneeschuhtour bis auf 2.100 m. Schneebericht vor der Saisonöffnung.",
        excerpt:
          "60 cm oben an den Pisten Ende November, eine erste Schneeschuhrunde zu den Aplanes: Die Saison bereitet sich vor.",
        keywords: [
          "Schnee Albiez",
          "Schneelage Albiez-Montrond",
          "Saisonöffnung Albiez 2026",
          "Schneeschuhwandern Aplanes",
          "Webcam Albiez",
        ],
      },
      es: {
        title: "Nieve en Albiez: primeras huellas a tres semanas de la apertura",
        description:
          "Finales de noviembre de 2026 en Albiez-Montrond: 60 cm de nieve en lo alto de las pistas y una primera salida con raquetas hasta 2 100 m. La nieve antes de la apertura.",
        metaDescription: "Finales de noviembre de 2026 en Albiez-Montrond: 60 cm de nieve en lo alto de las pistas y una salida con raquetas hasta 2 100 m antes de la apertura.",
        excerpt:
          "60 cm en lo alto de las pistas a finales de noviembre, una primera vuelta con raquetas hasta les Aplanes: la temporada se prepara.",
        keywords: [
          "nieve Albiez",
          "estado de la nieve Albiez-Montrond",
          "apertura estación Albiez 2026",
          "raquetas Aplanes",
          "webcam Albiez",
        ],
      },
      it: {
        title: "Neve ad Albiez: prime tracce a tre settimane dall'apertura",
        description:
          "Fine novembre 2026 ad Albiez-Montrond: 60 cm di neve in cima alle piste e una prima uscita con le ciaspole fino a 2 100 m. Il punto sulla neve prima dell'apertura.",
        metaDescription: "Fine novembre 2026 ad Albiez-Montrond: 60 cm di neve in cima alle piste e una prima ciaspolata fino a 2 100 m. La neve prima dell'apertura.",
        excerpt:
          "60 cm in cima alle piste a fine novembre, un primo giro con le ciaspole fino agli Aplanes: la stagione si prepara.",
        keywords: [
          "neve Albiez",
          "innevamento Albiez-Montrond",
          "apertura stazione Albiez 2026",
          "ciaspole Aplanes",
          "webcam Albiez",
        ],
      },
    },
  },
  {
    slug: "raquettes-albiez",
    stage: "sur-place",
    date: "2026-11-18",
    updated: "2026-12-08",
    // Photo d'Alain Mollaret, accompagnateur à Albiez, reprise avec son accord (2026-11-18) :
    // raquettistes face aux Aiguilles d'Arves. Pas de licence à citer, seulement l'auteur.
    image: "blog/raquettes-aiguilles-d-arves-alain-mollaret.jpg",
    imageCredit: {
      author: "Alain Mollaret",
      sourceUrl:
        "https://www.alain-mollaret-randonnees.fr/pr%C3%A9sentation/activit%C3%A9s-hivernales/raquettes/",
    },
    season: "hiver",
    locales: {
      fr: {
        title: "Raquettes à Albiez-Montrond : itinéraires et sorties encadrées",
        description:
          "Sortie raquettes à Albiez-Montrond : trois itinéraires balisés autour du Mollard, sorties avec l'ESF ou un accompagnateur, location et règles de prudence.",
        metaDescription: "Sortie raquettes à Albiez-Montrond : trois itinéraires balisés autour du Mollard, sorties avec l'ESF ou un accompagnateur, location et règles de prudence.",
        excerpt:
          "Seul sur les sentiers balisés, avec un moniteur ESF ou un accompagnateur, ou le soir jusqu'à un chalet d'alpage : la raquette sans savoir skier.",
        keywords: [
          "sortie raquette Albiez-Montrond",
          "raquettes Albiez",
          "randonnée raquettes Maurienne",
          "raquettes ESF Albiez",
          "balade raquettes Savoie",
        ],
      },
      en: {
        title: "Snowshoeing in Albiez-Montrond: trails and guided outings",
        description:
          "Snowshoe outings in Albiez-Montrond: three marked trails near Le Mollard, guided walks with the ESF or a mountain leader, snowshoe hire and safety tips.",
        metaDescription: "Snowshoe outings in Albiez-Montrond: three marked trails near Le Mollard, guided walks with the ESF or a mountain leader, snowshoe hire and safety tips.",
        excerpt:
          "On your own along marked trails, with an ESF instructor or a mountain leader, or up to a mountain chalet at night: snowshoeing, no skiing required.",
        keywords: [
          "snowshoe outing Albiez-Montrond",
          "snowshoeing Albiez",
          "snowshoe trails Maurienne",
          "guided snowshoe walk Savoie",
          "snowshoe hire Albiez",
        ],
      },
      de: {
        title: "Schneeschuhwandern in Albiez-Montrond: Routen und Touren",
        description:
          "Schneeschuhtouren in Albiez-Montrond: drei markierte Routen am Mollard, geführt mit der ESF oder einem Bergwanderführer, Verleih und Sicherheitstipps.",
        metaDescription: "Schneeschuhtouren in Albiez-Montrond: drei markierte Routen am Mollard, geführt mit der ESF oder einem Bergwanderführer, Verleih und Sicherheitstipps.",
        excerpt:
          "Allein auf markierten Wegen, mit einem ESF-Skilehrer oder einem Bergwanderführer, oder abends hinauf zur Almhütte: Schneeschuhe ganz ohne Skikenntnisse.",
        keywords: [
          "Schneeschuhwandern Albiez-Montrond",
          "Schneeschuhtour Albiez",
          "Schneeschuhwandern Savoyen",
          "geführte Schneeschuhwanderung Frankreich",
          "Schneeschuhe leihen Albiez",
        ],
      },
      es: {
        title: "Raquetas de nieve en Albiez-Montrond: rutas y salidas guiadas",
        description:
          "Salidas con raquetas en Albiez-Montrond: tres rutas balizadas cerca del Mollard, salidas con la ESF o un guía, alquiler de raquetas y normas de seguridad.",
        metaDescription: "Salidas con raquetas en Albiez-Montrond: tres rutas balizadas cerca del Mollard, salidas con la ESF o un guía, alquiler de raquetas y normas de seguridad.",
        excerpt:
          "Por libre en senderos balizados, con un monitor de la ESF o un guía, o de noche hasta un refugio de montaña: raquetas sin necesidad de saber esquiar.",
        keywords: [
          "raquetas de nieve Albiez-Montrond",
          "salida con raquetas Albiez",
          "raquetas de nieve Saboya",
          "ruta guiada raquetas Alpes",
          "alquiler raquetas Albiez",
        ],
      },
      it: {
        title: "Ciaspole ad Albiez-Montrond: itinerari e uscite guidate",
        description:
          "Ciaspolate ad Albiez-Montrond: tre itinerari segnalati vicino al Mollard, uscite con l'ESF o un accompagnatore, noleggio delle ciaspole e sicurezza.",
        metaDescription: "Ciaspolate ad Albiez-Montrond: tre itinerari segnalati vicino al Mollard, uscite con l'ESF o un accompagnatore, noleggio delle ciaspole e sicurezza.",
        excerpt:
          "Da soli sui sentieri segnalati, con un maestro ESF o un accompagnatore, oppure la sera fino a un alpeggio: le ciaspole senza bisogno di saper sciare.",
        keywords: [
          "ciaspolata Albiez-Montrond",
          "ciaspole Albiez",
          "ciaspolate Savoia",
          "ciaspolata guidata Francia",
          "noleggio ciaspole Albiez",
        ],
      },
    },
  },
  {
    slug: "quelle-semaine-skier-albiez",
    stage: "reserver",
    date: "2026-11-08",
    updated: "2026-12-08",
    image: "activites-hiver/_albiez-vue-du-domaine-et-du-village.jpeg",
    season: "hiver",
    locales: {
      fr: {
        title: "Quelle semaine choisir pour skier à Albiez en 2026-2027",
        description: "Noël, janvier, vacances d'hiver par zone, mars : le calendrier 2026-2027 d'Albiez et ce que chaque semaine apporte. Notre conseil : janvier.",
        metaDescription: "Noël, janvier, vacances d'hiver par zone, mars : le calendrier 2026-2027 d'Albiez et ce que chaque semaine apporte. Notre conseil : janvier.",
        excerpt: "Hors vacances scolaires, janvier offre moins de monde, de la neige en général et des prix plus bas : le point semaine par semaine sur la saison 2026-2027.",
        keywords: [
          "quelle semaine skier Albiez",
          "vacances d'hiver 2027 zones",
          "ski janvier hors vacances scolaires",
          "Albiez-Montrond saison 2026-2027",
          "ski avec bébé Albiez"
        ]
      },
      en: {
        title: "Which week to choose for skiing in Albiez in 2026-2027",
        description: "Christmas, January, winter holidays by zone, March: the 2026-2027 Albiez calendar and what each week offers. Our advice: January.",
        metaDescription: "Christmas, January, winter holidays by zone, March: the 2026-2027 Albiez calendar and what each week offers. Our advice: January.",
        excerpt: "Outside the school holidays, January means fewer people, snow as a rule and lower prices: a week-by-week look at the 2026-2027 season.",
        keywords: [
          "best week to ski in France",
          "French school holidays 2027 ski",
          "skiing in January France",
          "Albiez-Montrond 2026-2027 season",
          "skiing with a baby French Alps"
        ]
      },
      de: {
        title: "Welche Woche zum Skifahren in Albiez 2026-2027?",
        description: "Weihnachten, Januar, französische Winterferien nach Zonen, März: der Kalender 2026-2027 von Albiez und was jede Woche bietet. Unser Rat: Januar.",
        metaDescription: "Weihnachten, Januar, französische Winterferien nach Zonen, März: der Kalender 2026-2027 von Albiez und was jede Woche bietet. Unser Rat: Januar.",
        excerpt: "Außerhalb der Schulferien bietet der Januar weniger Andrang, in der Regel Schnee und niedrigere Preise: die Saison 2026-2027 Woche für Woche.",
        keywords: [
          "beste Woche Skiurlaub Frankreich",
          "französische Winterferien 2027 Zonen",
          "Skiurlaub Januar Frankreich",
          "Albiez-Montrond Saison 2026-2027",
          "Skiurlaub mit Baby Frankreich"
        ]
      },
      es: {
        title: "Qué semana elegir para esquiar en Albiez en 2026-2027",
        description: "Navidad, enero, vacaciones de invierno por zonas, marzo: el calendario 2026-2027 de Albiez y lo que ofrece cada semana. Nuestro consejo: enero.",
        metaDescription: "Navidad, enero, vacaciones de invierno por zonas, marzo: el calendario 2026-2027 de Albiez y lo que ofrece cada semana. Nuestro consejo: enero.",
        excerpt: "Fuera de las vacaciones escolares, enero ofrece menos gente, nieve en general y precios más bajos: repaso semana a semana de la temporada 2026-2027.",
        keywords: [
          "mejor semana para esquiar Alpes",
          "vacaciones escolares Francia 2027",
          "esquiar en enero Francia",
          "Albiez-Montrond temporada 2026-2027",
          "esquiar con bebé Alpes"
        ]
      },
      it: {
        title: "Quale settimana scegliere per sciare ad Albiez nel 2026-2027",
        description: "Natale, gennaio, vacanze invernali francesi per zona, marzo: il calendario 2026-2027 di Albiez e che cosa offre ogni settimana. Il consiglio: gennaio.",
        metaDescription: "Natale, gennaio, vacanze invernali francesi per zona, marzo: il calendario 2026-2027 di Albiez e che cosa offre ogni settimana. Il consiglio: gennaio.",
        excerpt: "Fuori dalle vacanze scolastiche, gennaio offre meno gente, neve in genere e prezzi più bassi: il punto settimana per settimana sulla stagione 2026-2027.",
        keywords: [
          "quando andare a sciare in Francia",
          "settimana bianca gennaio",
          "vacanze scolastiche francesi 2027",
          "Albiez-Montrond stagione 2026-2027",
          "sciare con bambini piccoli"
        ]
      },
    },
  },
  {
    slug: "albiez-hors-saison",
    stage: "reserver",
    date: "2026-11-08",
    updated: "2026-11-18",
    image: "blog/foret-du-rival-automne.jpg",
    season: null,
    locales: {
      fr: {
        title: "Albiez hors saison : ce qui reste ouvert, automne et printemps",
        description: "Remontées et Sherpa fermés, épicerie du Chef-lieu ouverte, courses à Saint-Jean, neige dès octobre : réussir un séjour au calme à Albiez.",
        metaDescription: "Remontées et Sherpa fermés, épicerie du Chef-lieu ouverte, courses à Saint-Jean, neige dès octobre : réussir un séjour au calme à Albiez.",
        excerpt: "Au printemps et à l'automne, Albiez redevient un village de montagne : voici ce qui reste ouvert et comment organiser un séjour au calme.",
        keywords: [
          "Albiez hors saison",
          "Albiez automne",
          "Albiez printemps",
          "commerces ouverts Albiez-Montrond",
          "que faire à Albiez hors saison"
        ]
      },
      en: {
        title: "Albiez out of season: what stays open in autumn and spring",
        description: "Lifts and Sherpa closed, Chef-lieu grocery open, shopping in Saint-Jean, snow from October: how to enjoy a quiet off-season stay in Albiez.",
        metaDescription: "Lifts and Sherpa closed, Chef-lieu grocery open, shopping in Saint-Jean, snow from October: how to enjoy a quiet off-season stay in Albiez.",
        excerpt: "In spring and autumn, Albiez becomes a mountain village again: here is what stays open and how to organise a quiet stay.",
        keywords: [
          "Albiez off season",
          "Albiez-Montrond autumn",
          "French Alps in spring",
          "what is open in Albiez-Montrond",
          "things to do Albiez off season"
        ]
      },
      de: {
        title: "Albiez außerhalb der Saison: was im Herbst und Frühling offen hat",
        description: "Lifte und Sherpa zu, Laden im Chef-lieu offen, Einkauf in Saint-Jean, Schnee ab Oktober: so gelingt ein ruhiger Aufenthalt in Albiez in der Nebensaison.",
        metaDescription: "Lifte und Sherpa zu, Laden im Chef-lieu offen, Einkauf in Saint-Jean, Schnee ab Oktober: so gelingt ein ruhiger Aufenthalt in Albiez in der Nebensaison.",
        excerpt: "Im Frühling und im Herbst wird Albiez wieder zu einem Bergdorf: was geöffnet bleibt und wie man einen ruhigen Aufenthalt organisiert.",
        keywords: [
          "Albiez Nebensaison",
          "Albiez Herbst",
          "Albiez Frühling",
          "Albiez-Montrond Geschäfte geöffnet",
          "Savoyen Nebensaison Urlaub"
        ]
      },
      es: {
        title: "Albiez fuera de temporada: qué abre en otoño y primavera",
        description: "Remontes y Sherpa cerrados, tienda del Chef-lieu abierta, compras en Saint-Jean, nieve desde octubre: una estancia tranquila en Albiez.",
        metaDescription: "Remontes y Sherpa cerrados, tienda del Chef-lieu abierta, compras en Saint-Jean, nieve desde octubre: una estancia tranquila en Albiez.",
        excerpt: "En primavera y en otoño, Albiez vuelve a ser un pueblo de montaña: esto es lo que sigue abierto y cómo organizar una estancia tranquila.",
        keywords: [
          "Albiez fuera de temporada",
          "Alpes en otoño",
          "Saboya en primavera",
          "qué hacer en Albiez-Montrond",
          "tiendas abiertas Albiez"
        ]
      },
      it: {
        title: "Albiez fuori stagione: cosa resta aperto in autunno e primavera",
        description: "Impianti e Sherpa chiusi, alimentari del Chef-lieu aperto, spesa a Saint-Jean, neve già a ottobre: un soggiorno tranquillo ad Albiez in bassa stagione.",
        metaDescription: "Impianti e Sherpa chiusi, alimentari del Chef-lieu aperto, spesa a Saint-Jean, neve già a ottobre: un soggiorno tranquillo ad Albiez in bassa stagione.",
        excerpt: "In primavera e in autunno, Albiez torna a essere un paese di montagna: ecco che cosa resta aperto e come organizzare un soggiorno nella calma.",
        keywords: [
          "Albiez fuori stagione",
          "Albiez autunno",
          "Albiez primavera",
          "negozi aperti Albiez-Montrond",
          "cosa fare ad Albiez fuori stagione"
        ]
      },
    },
  },
  {
    slug: "pneus-neige-chaines-albiez",
    stage: "preparer",
    date: "2026-11-08",
    updated: "2026-11-14",
    image: "hiver/exterieur/02-residence-le-hameau-des-aiguilles.jpg",
    season: "hiver",
    locales: {
      fr: {
        title: "Monter à Albiez en hiver : pneus, chaînes, chaussettes et route",
        description: "Loi Montagne en Savoie du 1er novembre au 31 mars : pneus 3PMSF ou chaînes, panneaux B58 et B26, et la route depuis Saint-Jean-de-Maurienne.",
        metaDescription: "Loi Montagne en Savoie du 1er novembre au 31 mars : pneus 3PMSF ou chaînes, panneaux B58 et B26, et la route depuis Saint-Jean-de-Maurienne.",
        excerpt: "Ce qu'exige la loi Montagne en Savoie et comment monter sans souci jusqu'à l'appartement du Mollard, même sous la neige.",
        keywords: [
          "pneus neige Savoie",
          "chaînes neige Albiez",
          "loi Montagne Savoie",
          "chaussettes neige",
          "route Albiez-Montrond hiver"
        ]
      },
      en: {
        title: "Driving to Albiez in winter: tyres, chains, snow socks and road",
        description: "Loi Montagne in Savoie from 1 November to 31 March: 3PMSF tyres or chains, B58 and B26 signs, and the road up from Saint-Jean-de-Maurienne.",
        metaDescription: "Loi Montagne in Savoie from 1 November to 31 March: 3PMSF tyres or chains, B58 and B26 signs, and the road up from Saint-Jean-de-Maurienne.",
        excerpt: "What the loi Montagne requires in Savoie and how to drive up to the Mollard apartment without trouble, even in the snow.",
        keywords: [
          "snow chains Savoie",
          "winter tyres France law",
          "loi Montagne winter tyres",
          "snow socks France",
          "driving to French ski resort winter"
        ]
      },
      de: {
        title: "Im Winter nach Albiez: Winterreifen, Schneeketten und Straße",
        description: "Loi Montagne in Savoyen vom 1. November bis 31. März: 3PMSF-Reifen oder Schneeketten, Schilder B58 und B26, und die Straße ab Saint-Jean-de-Maurienne.",
        metaDescription: "Loi Montagne in Savoyen vom 1. November bis 31. März: 3PMSF-Reifen oder Schneeketten, Schilder B58 und B26, und die Straße ab Saint-Jean-de-Maurienne.",
        excerpt: "Was die Loi Montagne in Savoyen verlangt und wie man ohne Sorgen bis zur Wohnung am Mollard hinauffährt, auch bei Schnee.",
        keywords: [
          "Winterreifenpflicht Frankreich",
          "Schneekettenpflicht Savoyen",
          "Loi Montagne Winterreifen",
          "Schneesocken Frankreich",
          "Albiez-Montrond Anfahrt Winter"
        ]
      },
      es: {
        title: "Subir a Albiez en invierno: neumáticos, cadenas y carretera",
        description: "Ley de montaña en Saboya del 1 de noviembre al 31 de marzo: neumáticos 3PMSF o cadenas, señales B58 y B26 y la carretera desde Saint-Jean.",
        metaDescription: "Ley de montaña en Saboya del 1 de noviembre al 31 de marzo: neumáticos 3PMSF o cadenas, señales B58 y B26 y la carretera desde Saint-Jean.",
        excerpt: "Lo que exige la loi Montagne en Saboya y cómo subir sin problemas hasta el apartamento del Mollard, incluso con nieve.",
        keywords: [
          "cadenas obligatorias Francia",
          "neumáticos de invierno Francia",
          "loi Montagne Saboya",
          "fundas de nieve",
          "carretera Albiez-Montrond invierno"
        ]
      },
      it: {
        title: "Salire ad Albiez d'inverno: gomme, catene, calze e strada",
        description: "Legge Montagna in Savoia dal 1° novembre al 31 marzo: gomme 3PMSF o catene, cartelli B58 e B26, e la strada da Saint-Jean-de-Maurienne.",
        metaDescription: "Legge Montagna in Savoia dal 1° novembre al 31 marzo: gomme 3PMSF o catene, cartelli B58 e B26, e la strada da Saint-Jean-de-Maurienne.",
        excerpt: "Che cosa impone la legge Montagna in Savoia e come salire senza problemi fino all'appartamento del Mollard, anche sotto la neve.",
        keywords: [
          "catene obbligatorie Francia",
          "gomme invernali Savoia",
          "legge Montagna Francia",
          "calze da neve",
          "strada Albiez-Montrond inverno"
        ]
      },
    },
  },
  {
    slug: "reserver-ski-esf-en-avance",
    stage: "preparer",
    date: "2026-11-08",
    updated: "2026-12-11",
    image: "activites-hiver/02-ecole-de-ski-esf.jpg",
    season: "hiver",
    locales: {
      fr: {
        title: "Ski à Albiez : réserver dans l'ordre cours, skis et forfait",
        description: "Cours ESF, location de skis, forfait : ce qui part en premier pendant les vacances, ce qui peut attendre janvier, et une checklist datée.",
        metaDescription: "Cours ESF, location de skis, forfait : ce qui part en premier pendant les vacances, ce qui peut attendre janvier, et une checklist datée.",
        excerpt: "Les cours ESF d'abord, le matériel ensuite, le forfait en dernier : l'ordre qui évite le cours de fin de journée, la file du premier matin et le plein tarif.",
        keywords: [
          "quand réserver vacances ski Albiez",
          "location ski en ligne Albiez",
          "forfait Albiez en ligne",
          "préparer séjour ski",
          "checklist vacances ski"
        ]
      },
      en: {
        title: "Skiing in Albiez: what to book first, lessons, skis, pass",
        description: "ESF lessons, ski hire, lift pass: what goes first during the holidays, what can wait until January, and a dated checklist.",
        metaDescription: "ESF lessons, ski hire, lift pass: what goes first during the holidays, what can wait until January, and a dated checklist.",
        excerpt: "ESF lessons first, equipment next, lift pass last: the order that avoids the late-afternoon lesson, the first-morning queue and the full price.",
        keywords: [
          "when to book a ski holiday",
          "ski hire online Albiez",
          "Albiez lift pass online",
          "ski holiday planning",
          "ski trip checklist"
        ]
      },
      de: {
        title: "Ski in Albiez: was zuerst buchen – Kurse, Ski, Skipass",
        description: "ESF-Kurse, Skiverleih, Skipass: was in den Ferien zuerst weg ist, was bis Januar warten kann, und eine Checkliste mit Terminen.",
        metaDescription: "ESF-Kurse, Skiverleih, Skipass: was in den Ferien zuerst weg ist, was bis Januar warten kann, und eine Checkliste mit Terminen.",
        excerpt: "Erst die ESF-Kurse, dann die Ausrüstung, zuletzt der Skipass: die Reihenfolge, die den Kurs am Tagesende, die Schlange am ersten Morgen und den vollen Preis erspart.",
        keywords: [
          "Skiurlaub rechtzeitig buchen",
          "Skiverleih online buchen Frankreich",
          "Skipass Albiez online",
          "Skiurlaub planen",
          "Checkliste Skiurlaub"
        ]
      },
      es: {
        title: "Esquí en Albiez: qué reservar primero, clases, esquís, forfait",
        description: "Clases ESF, alquiler de esquís, forfait: qué se agota antes en vacaciones, qué puede esperar a enero, y una lista de tareas con fechas.",
        metaDescription: "Clases ESF, alquiler de esquís, forfait: qué se agota antes en vacaciones, qué puede esperar a enero, y una lista de tareas con fechas.",
        excerpt: "Primero las clases de la ESF, después el material y al final el forfait: el orden que evita la clase de última hora, la cola de la primera mañana y la tarifa completa.",
        keywords: [
          "cuándo reservar vacaciones de esquí",
          "alquiler esquís online Alpes",
          "forfait Albiez online",
          "preparar viaje de esquí",
          "checklist vacaciones esquí"
        ]
      },
      it: {
        title: "Sci ad Albiez: cosa prenotare prima tra corsi, sci e skipass",
        description: "Lezioni ESF, noleggio sci, skipass: che cosa va via per primo durante le vacanze, che cosa può aspettare gennaio, e una checklist con le date.",
        metaDescription: "Lezioni ESF, noleggio sci, skipass: che cosa va via per primo durante le vacanze, che cosa può aspettare gennaio, e una checklist con le date.",
        excerpt: "Prima le lezioni ESF, poi l'attrezzatura, lo skipass per ultimo: l'ordine che evita la lezione di fine giornata, la coda della prima mattina e la tariffa piena.",
        keywords: [
          "quando prenotare la settimana bianca",
          "noleggio sci online Francia",
          "skipass Albiez online",
          "preparare settimana bianca",
          "checklist settimana bianca"
        ]
      },
    },
  },
  {
    slug: "sunset-ride-albiez-vtt-pistes",
    stage: "sur-place",
    date: "2026-11-08",
    // Photo de Mustang, prise au sommet du télésiège du Loup, publiée sur Facebook. Reprise
    // avec leur accord (confirmé par l'hôte le 2026-11-08) : pas de licence, seulement
    // l'auteur à nommer.
    image: "blog/sunset-ride-albiez-vtt-pistes.jpg",
    imageCredit: {
      author: "Mustang Albiez",
      sourceUrl: "https://www.facebook.com/Albiez",
    },
    season: "hiver",
    locales: {
      fr: {
        title: "Sunset Ride à Albiez : descendre les pistes en VTT électrique",
        description:
          "Le jeudi, Mustang Sports fait monter un petit groupe en VTT électrique par le dernier télésiège, puis redescendre les pistes d'Albiez au coucher du soleil. Dès 13 ans, à partir de 89 €.",
        metaDescription: "Le jeudi, Mustang Sports monte un petit groupe en VTT électrique par le dernier télésiège, puis descend les pistes d'Albiez au coucher du soleil.",
        excerpt:
          "Le jeudi en fin d'après-midi, on descend les pistes d'Albiez en VTT électrique au coucher du soleil, avec un moniteur, et la sortie finit par un apéritif savoyard.",
        keywords: [
          "sunset ride albiez",
          "vtt électrique sur piste de ski",
          "albiez-montrond activité hiver",
          "mustang sports albiez",
          "activité ado station de ski",
        ],
      },
      en: {
        title: "Sunset Ride in Albiez: e-bike down the ski pistes at sunset",
        description:
          "On Thursdays, Mustang Sports takes a small group up the last chairlift on electric mountain bikes, then back down the Albiez pistes at sunset. From age 13, from €89.",
        metaDescription: "On Thursdays, Mustang Sports takes a small group up the last chairlift on e-mountain bikes, then down the Albiez pistes at sunset. From age 13, from €89.",
        excerpt:
          "On Thursday late afternoons, you ride down the Albiez pistes on an electric mountain bike at sunset, with an instructor, and the outing ends with a Savoyard aperitif.",
        keywords: [
          "sunset ride albiez",
          "e-mountain bike on ski pistes",
          "albiez-montrond winter activity",
          "mustang sports albiez",
          "teen activity ski resort",
        ],
      },
      de: {
        title: "Sunset Ride in Albiez: mit dem E-MTB die Pisten hinunter",
        description:
          "Donnerstags bringt Mustang Sports eine kleine Gruppe mit E-Mountainbikes per letztem Sessellift nach oben und fährt dann bei Sonnenuntergang die Pisten von Albiez hinunter. Ab 13 Jahren, ab 89 €.",
        metaDescription: "Donnerstags fährt Mustang Sports mit einer kleinen Gruppe per E-Mountainbike und letztem Sessellift hinauf und bei Sonnenuntergang die Pisten hinab. Ab 13.",
        excerpt:
          "Donnerstags am späten Nachmittag fährt man mit dem E-Mountainbike bei Sonnenuntergang die Pisten von Albiez hinunter, mit einem Guide, und die Tour endet mit einem savoyischen Aperitif.",
        keywords: [
          "Sunset Ride Albiez",
          "E-Mountainbike auf der Skipiste",
          "Albiez-Montrond Winteraktivität",
          "Mustang Sports Albiez",
          "Aktivität für Jugendliche im Skigebiet",
        ],
      },
      es: {
        title: "Sunset Ride en Albiez: bajar las pistas en BTT eléctrica",
        description:
          "Los jueves, Mustang Sports sube a un grupo reducido en BTT eléctrica por el último telesilla y lo hace bajar por las pistas de Albiez a la puesta de sol. A partir de 13 años, desde 89 €.",
        metaDescription: "Los jueves, Mustang Sports sube a un grupo reducido en BTT eléctrica por el último telesilla y baja las pistas de Albiez al atardecer. Desde 13 años.",
        excerpt:
          "Los jueves al final de la tarde, se bajan las pistas de Albiez en BTT eléctrica a la puesta de sol, con un monitor, y la salida termina con un aperitivo saboyano.",
        keywords: [
          "sunset ride albiez",
          "btt eléctrica en pista de esquí",
          "albiez-montrond actividad invierno",
          "mustang sports albiez",
          "actividad adolescentes estación de esquí",
        ],
      },
      it: {
        title: "Sunset Ride ad Albiez: le piste in mountain bike elettrica",
        description:
          "Il giovedì, Mustang Sports porta un piccolo gruppo in mountain bike elettrica sull'ultima seggiovia, poi giù per le piste di Albiez al tramonto. Dai 13 anni, a partire da 89 €.",
        metaDescription: "Il giovedì, Mustang Sports porta un piccolo gruppo in e-bike sull'ultima seggiovia, poi giù per le piste di Albiez al tramonto. Dai 13 anni, da 89 €.",
        excerpt:
          "Il giovedì nel tardo pomeriggio si scendono le piste di Albiez in mountain bike elettrica al tramonto, con un istruttore, e l'uscita si conclude con un aperitivo savoiardo.",
        keywords: [
          "sunset ride albiez",
          "mountain bike elettrica su pista da sci",
          "albiez-montrond attività invernale",
          "mustang sports albiez",
          "attività per ragazzi stazione sciistica",
        ],
      },
    },
  },
  {
    slug: "animations-gratuites-albiez-semaine",
    stage: "sur-place",
    date: "2026-11-08",
    updated: "2026-12-06",
    // Piste de luge vue d'en haut, silhouettes minuscules. Photo de l'office de tourisme
    // (base Apidae), reprise à la demande de l'hôte (2026-11-08).
    image: "blog/animations-luge-albiez.jpg",
    imageCredit: {
      author: "Office de tourisme d'Albiez-Montrond",
      sourceUrl: "https://www.explore-maurienne.com/stations-villages/albiez-montrond/",
    },
    season: "hiver",
    locales: {
      fr: {
        title: "Animations gratuites à Albiez : semaine type, hiver 2026-2027",
        description:
          "Luge tubing, Yooner, igloo, pot de bienvenue, karaoké, escape games : le programme hebdomadaire de l'office de tourisme d'Albiez, jour par jour, avec ce qui se réserve et la distance depuis le Mollard.",
        metaDescription: "Luge tubing, Yooner, igloo, pot de bienvenue, karaoké, escape games : le programme hebdomadaire de l'office de tourisme d'Albiez, jour par jour.",
        excerpt:
          "Le programme d'animations de l'office de tourisme, du lundi au vendredi : presque tout est gratuit, mais beaucoup se réserve avant midi.",
        keywords: [
          "animations Albiez-Montrond",
          "luge tubing Albiez",
          "Yooner Albiez",
          "escape game Albiez",
          "activités gratuites station de ski Savoie",
        ],
      },
      en: {
        title: "Free activities in Albiez: a typical week in winter 2026-2027",
        description:
          "Tubing, Yooner, igloo building, welcome drink, karaoke, escape games: the Albiez tourist office's weekly programme, day by day, with what needs booking and the distance from the Mollard.",
        metaDescription: "Tubing, Yooner, igloo building, welcome drink, karaoke, escape games: the Albiez tourist office's weekly programme, day by day, and what to book.",
        excerpt:
          "The tourist office's activity programme, Monday to Friday: almost everything is free, but much of it must be booked before noon.",
        keywords: [
          "Albiez-Montrond activities",
          "tubing Albiez",
          "Yooner Albiez",
          "escape game Albiez",
          "free activities ski resort Savoie",
        ],
      },
      de: {
        title: "Kostenlose Events in Albiez: die typische Winterwoche 2026-2027",
        description:
          "Tubing-Rodeln, Yooner, Iglu, Begrüßungsumtrunk, Karaoke, Escape Games: das Wochenprogramm des Tourismusbüros von Albiez, Tag für Tag, mit dem, was gebucht werden muss, und der Entfernung vom Mollard.",
        metaDescription: "Tubing-Rodeln, Yooner, Iglu, Begrüßungsumtrunk, Karaoke, Escape Games: das Wochenprogramm des Tourismusbüros von Albiez, Tag für Tag.",
        excerpt:
          "Das Veranstaltungsprogramm des Tourismusbüros, von Montag bis Freitag: Fast alles ist kostenlos, aber vieles muss vor 12 Uhr gebucht werden.",
        keywords: [
          "Veranstaltungen Albiez-Montrond",
          "Tubing Rodeln Albiez",
          "Yooner Albiez",
          "Escape Game Albiez",
          "kostenlose Aktivitäten Skigebiet Savoyen",
        ],
      },
      es: {
        title: "Animaciones gratuitas en Albiez: semana tipo, invierno 2026-2027",
        description:
          "Trineo tubing, Yooner, iglú, aperitivo de bienvenida, karaoke, escape games: el programa semanal de la oficina de turismo de Albiez, día a día, con lo que hay que reservar y la distancia desde el Mollard.",
        metaDescription: "Trineo tubing, Yooner, iglú, aperitivo de bienvenida, karaoke, escape games: el programa semanal de la oficina de turismo de Albiez, día a día.",
        excerpt:
          "El programa de animaciones de la oficina de turismo, de lunes a viernes: casi todo es gratis, pero mucho se reserva antes del mediodía.",
        keywords: [
          "animaciones Albiez-Montrond",
          "trineo tubing Albiez",
          "Yooner Albiez",
          "escape game Albiez",
          "actividades gratuitas estación de esquí Saboya",
        ],
      },
      it: {
        title: "Animazioni gratuite ad Albiez: settimana tipo, inverno 2026-2027",
        description:
          "Tubing, Yooner, igloo, aperitivo di benvenuto, karaoke, escape game: il programma settimanale dell'ufficio del turismo di Albiez, giorno per giorno, con cosa va prenotato e la distanza dal Mollard.",
        metaDescription: "Tubing, Yooner, igloo, aperitivo di benvenuto, karaoke, escape game: il programma settimanale dell'ufficio del turismo di Albiez, giorno per giorno.",
        excerpt:
          "Il programma di animazioni dell'ufficio del turismo, dal lunedì al venerdì: quasi tutto è gratuito, ma molto va prenotato entro mezzogiorno.",
        keywords: [
          "animazioni Albiez-Montrond",
          "tubing Albiez",
          "Yooner Albiez",
          "escape game Albiez",
          "attività gratuite stazione sciistica Savoia",
        ],
      },
    },
  },
  {
    slug: "ski-de-randonnee-albiez-debutant",
    stage: "preparer",
    date: "2026-11-08",
    // Sentier balisé sous la neige fraîche. Photo de l'office de tourisme (base Apidae),
    // reprise à la demande de l'hôte (2026-11-08).
    image: "blog/ski-de-randonnee-sentier-balise.jpg",
    imageCredit: {
      author: "Office de tourisme d'Albiez-Montrond",
      sourceUrl: "https://www.explore-maurienne.com/activites/activites-neige/ski-de-rando/",
    },
    season: "hiver",
    locales: {
      fr: {
        title: "Débuter le ski de randonnée à Albiez : itinéraires et sorties",
        description:
          "Ski de randonnée à Albiez pour débutants : la montée aux Aplanes part du Mollard. Niveau, règles, sécurité, location et sorties avec l'ESF ou un guide.",
        metaDescription: "Ski de randonnée à Albiez pour débutants : la montée aux Aplanes part du Mollard. Niveau, règles, sécurité, location et sorties avec l'ESF ou un guide.",
        excerpt:
          "Deux itinéraires balisés, dont un au pied de l'appartement, et quatre façons de s'initier avec un professionnel.",
        keywords: [
          "ski de randonnée Albiez",
          "initiation ski de rando",
          "montée aux Aplanes",
          "Crêt de l'âne",
          "ski de randonnée débutant Maurienne",
        ],
      },
      en: {
        title: "Ski touring in Albiez for beginners: routes and guided trips",
        description:
          "Ski touring in Albiez for beginners: the climb to les Aplanes starts at the Mollard. Level, rules, safety, hire and outings with the ESF or a guide.",
        metaDescription: "Ski touring in Albiez for beginners: the climb to les Aplanes starts at the Mollard. Level, rules, safety, hire and outings with the ESF or a guide.",
        excerpt:
          "Two waymarked routes, one of them right by the apartment, and four ways to learn with a professional.",
        keywords: [
          "ski touring Albiez",
          "ski touring introduction",
          "climb to les Aplanes",
          "Crêt de l'âne",
          "beginner ski touring Maurienne",
        ],
      },
      de: {
        title: "Skitouren für Einsteiger in Albiez: Routen und Führungen",
        description:
          "Skitouren in Albiez für Einsteiger: Der Aufstieg zu den Aplanes beginnt am Mollard. Niveau, Regeln, Sicherheit, Verleih, Touren mit ESF oder Bergführer.",
        metaDescription: "Skitouren in Albiez für Einsteiger: Der Aufstieg zu den Aplanes beginnt am Mollard. Niveau, Regeln, Sicherheit, Verleih, Touren mit ESF oder Bergführer.",
        excerpt:
          "Zwei markierte Routen, eine davon direkt bei der Wohnung, und vier Möglichkeiten, mit einem Profi einzusteigen.",
        keywords: [
          "Skitouren Albiez",
          "Einführung Skitourengehen",
          "Aufstieg zu den Aplanes",
          "Crêt de l'âne",
          "Skitouren Einsteiger Maurienne",
        ],
      },
      es: {
        title: "Esquí de travesía en Albiez para principiantes: rutas y salidas",
        description:
          "Esquí de travesía en Albiez para principiantes: la subida a les Aplanes sale del Mollard. Nivel, normas, seguridad, alquiler, salidas con la ESF o un guía.",
        metaDescription: "Esquí de travesía en Albiez para principiantes: la subida a les Aplanes sale del Mollard. Nivel, normas, seguridad, alquiler, salidas con la ESF o un guía.",
        excerpt:
          "Dos itinerarios balizados, uno de ellos al pie del apartamento, y cuatro maneras de iniciarse con un profesional.",
        keywords: [
          "esquí de travesía Albiez",
          "iniciación esquí de travesía",
          "subida a les Aplanes",
          "Crêt de l'âne",
          "esquí de travesía principiante Maurienne",
        ],
      },
      it: {
        title: "Scialpinismo ad Albiez per principianti: itinerari e uscite",
        description:
          "Scialpinismo ad Albiez per principianti: la salita agli Aplanes parte dal Mollard. Livello, regole, sicurezza, noleggio e uscite con la ESF o una guida.",
        metaDescription: "Scialpinismo ad Albiez per principianti: la salita agli Aplanes parte dal Mollard. Livello, regole, sicurezza, noleggio e uscite con la ESF o una guida.",
        excerpt:
          "Due itinerari segnalati, di cui uno ai piedi dell'appartamento, e quattro modi di iniziare con un professionista.",
        keywords: [
          "scialpinismo Albiez",
          "iniziazione scialpinismo",
          "salita agli Aplanes",
          "Crêt de l'âne",
          "scialpinismo principianti Maurienne",
        ],
      },
    },
  },
  {
    slug: "motoneige-igloo-albiez",
    stage: "sur-place",
    date: "2026-11-08",
    updated: "2026-12-06",
    // Motoneiges sur le front de neige, Aiguilles d'Arves en fond. Photo reprise à la
    // demande de l'hôte (2026-11-08) ; auteur supposé Mustang, qui organise les sorties.
    // La photo de la soirée trappeur (site Mustang) est dans le corps de l'article.
    image: "blog/motoneige-albiez.jpg",
    imageCredit: {
      author: "Mustang Albiez",
      sourceUrl: "https://www.mustang-albiez.com/",
    },
    season: "hiver",
    locales: {
      fr: {
        title: "Motoneige, igloo et fat bike : les soirées encadrées à Albiez",
        description:
          "Piloter une motoneige, dîner dans un igloo, enchaîner motoneige et fondue, rouler en fat bike la nuit : horaires, âges, tarifs et réservation des sorties du soir à Albiez-Montrond.",
        metaDescription: "Motoneige, dîner en igloo, motoneige et fondue, fat bike de nuit : horaires, âges, tarifs et réservation des sorties du soir à Albiez-Montrond.",
        excerpt:
          "Quatre sorties encadrées à la nuit tombée à Albiez, dont trois au départ du Mollard, à quelques minutes à pied de l'appartement.",
        keywords: [
          "motoneige Albiez",
          "soirée igloo Albiez",
          "Mustang Sports Albiez",
          "fat bike Albiez",
          "activités hors ski Albiez-Montrond",
        ],
      },
      en: {
        title: "Snowmobile, igloo and fat bike: guided evening outings in Albiez",
        description:
          "Ride a snowmobile, dine in an igloo, combine snowmobiling and fondue, ride a fat bike at night: times, ages, prices and booking for the evening outings in Albiez-Montrond.",
        metaDescription: "Snowmobiling, dinner in an igloo, snowmobile and fondue, night fat biking: times, ages, prices and booking for evening outings in Albiez-Montrond.",
        excerpt:
          "Four guided outings at nightfall in Albiez, three of them leaving from the Mollard, a few minutes' walk from the apartment.",
        keywords: [
          "snowmobile Albiez",
          "igloo evening Albiez",
          "Mustang Sports Albiez",
          "fat bike Albiez",
          "non-ski activities Albiez-Montrond",
        ],
      },
      de: {
        title: "Motorschlitten, Iglu und Fatbike: die geführten Abende in Albiez",
        description:
          "Einen Motorschlitten fahren, im Iglu essen, Motorschlitten und Fondue verbinden, nachts mit dem Fatbike fahren: Zeiten, Alter, Preise und Buchung der Abendausflüge in Albiez-Montrond.",
        metaDescription: "Motorschlitten, Essen im Iglu, Motorschlitten mit Fondue, Fatbike bei Nacht: Zeiten, Alter, Preise und Buchung der Abendausflüge in Albiez.",
        excerpt:
          "Vier geführte Ausflüge bei Einbruch der Dunkelheit in Albiez, drei davon mit Start am Mollard, wenige Gehminuten von der Wohnung.",
        keywords: [
          "Motorschlitten Albiez",
          "Igluabend Albiez",
          "Mustang Sports Albiez",
          "Fatbike Albiez",
          "Aktivitäten abseits der Piste Albiez-Montrond",
        ],
      },
      es: {
        title: "Moto de nieve, iglú y fat bike: las veladas guiadas en Albiez",
        description:
          "Pilotar una moto de nieve, cenar en un iglú, encadenar moto de nieve y fondue, rodar en fat bike de noche: horarios, edades, tarifas y reserva de las salidas nocturnas en Albiez-Montrond.",
        metaDescription: "Moto de nieve, cena en un iglú, moto de nieve y fondue, fat bike de noche: horarios, edades, tarifas y reserva de las salidas nocturnas en Albiez.",
        excerpt:
          "Cuatro salidas guiadas al caer la noche en Albiez, tres de ellas desde el Mollard, a pocos minutos a pie del apartamento.",
        keywords: [
          "moto de nieve Albiez",
          "velada iglú Albiez",
          "Mustang Sports Albiez",
          "fat bike Albiez",
          "actividades sin esquí Albiez-Montrond",
        ],
      },
      it: {
        title: "Motoslitta, igloo e fat bike: le serate accompagnate ad Albiez",
        description:
          "Guidare una motoslitta, cenare in un igloo, abbinare motoslitta e fonduta, pedalare in fat bike di notte: orari, età, tariffe e prenotazione delle uscite serali ad Albiez-Montrond.",
        metaDescription: "Motoslitta, cena in igloo, motoslitta e fonduta, fat bike di notte: orari, età, tariffe e prenotazione delle uscite serali ad Albiez-Montrond.",
        excerpt:
          "Quattro uscite accompagnate al calar della notte ad Albiez, di cui tre con partenza dal Mollard, a pochi minuti a piedi dall'appartamento.",
        keywords: [
          "motoslitta Albiez",
          "serata igloo Albiez",
          "Mustang Sports Albiez",
          "fat bike Albiez",
          "attività senza sci Albiez-Montrond",
        ],
      },
    },
  },
  {
    slug: "forfait-saison-albiez",
    stage: "preparer",
    date: "2026-11-08",
    updated: "2026-12-11",
    // Pas l'affiche de la promo de la station : elle n'est pas à nous. Une vue des pistes
    // depuis le domaine, déjà dans nos photos.
    image: "activites-hiver/01-ski-alpin.jpg",
    season: "hiver",
    locales: {
      fr: {
        title: "Forfait saison Albiez 2026-2027 : rentable à partir de quand ?",
        description:
          "Forfait saison d'Albiez à 497 € : comparé aux forfaits journée, 6 jours, week-end et au Pack Famille, il est rentable à partir de trois semaines de ski.",
        metaDescription: "Forfait saison d'Albiez à 497 € : comparé aux forfaits journée, 6 jours, week-end et au Pack Famille, il est rentable à partir de trois semaines de ski.",
        excerpt:
          "À 497 €, une ou deux semaines ne suffisent pas à l'amortir, trois oui — le calcul, famille comprise.",
        keywords: [
          "forfait saison Albiez",
          "forfait ski Albiez 2026-2027",
          "prix forfait Albiez-Montrond",
          "forfait saison rentable",
          "Pack Famille Albiez",
        ],
      },
      en: {
        title: "Albiez season pass 2026-2027: how many days until it pays off",
        description:
          "Albiez season pass at €497: compared with day, 6-day, weekend passes and the Family Pack, it pays off from three weeks of skiing.",
        metaDescription: "Albiez season pass at €497: compared with day, 6-day, weekend passes and the Family Pack, it pays off from three weeks of skiing.",
        excerpt:
          "At €497, one or two weeks are not enough to pay it off, three are — the maths, families included.",
        keywords: [
          "Albiez season pass",
          "Albiez lift pass 2026-2027",
          "Albiez-Montrond ski pass price",
          "season pass worth it",
          "Albiez Family Pack",
        ],
      },
      de: {
        title: "Saisonpass Albiez 2026-2027: ab wie vielen Tagen er sich lohnt",
        description:
          "Saisonpass Albiez für 497 €: verglichen mit Tages-, 6-Tage-, Wochenendpass und Familienpaket lohnt er sich ab drei Skiwochen.",
        metaDescription: "Saisonpass Albiez für 497 €: verglichen mit Tages-, 6-Tage-, Wochenendpass und Familienpaket lohnt er sich ab drei Skiwochen.",
        excerpt:
          "Für 497 € reichen ein oder zwei Wochen nicht, um ihn reinzuholen, drei schon — die Rechnung, Familien inklusive.",
        keywords: [
          "Saisonpass Albiez",
          "Skipass Albiez 2026-2027",
          "Skipass Preise Albiez-Montrond",
          "Saisonpass lohnt sich",
          "Familienpaket Albiez",
        ],
      },
      es: {
        title: "Forfait de temporada en Albiez 2026-2027: cuándo sale a cuenta",
        description:
          "Forfait de temporada de Albiez a 497 €: comparado con los forfaits de día, 6 días, fin de semana y el Pack Familia, compensa desde tres semanas de esquí.",
        metaDescription: "Forfait de temporada de Albiez a 497 €: comparado con los forfaits de día, 6 días, fin de semana y el Pack Familia, compensa desde tres semanas de esquí.",
        excerpt:
          "A 497 €, una o dos semanas no bastan para amortizarlo, tres sí — el cálculo, familias incluidas.",
        keywords: [
          "forfait temporada Albiez",
          "forfait esquí Albiez 2026-2027",
          "precio forfait Albiez-Montrond",
          "forfait temporada sale a cuenta",
          "Pack Familia Albiez",
        ],
      },
      it: {
        title: "Skipass stagionale Albiez 2026-2027: da quanti giorni conviene",
        description:
          "Stagionale di Albiez a 497 €: confrontato con giornaliero, 6 giorni, weekend e Pack Famiglia, conviene da tre settimane di sci.",
        metaDescription: "Stagionale di Albiez a 497 €: confrontato con giornaliero, 6 giorni, weekend e Pack Famiglia, conviene da tre settimane di sci.",
        excerpt:
          "A 497 €, una o due settimane non bastano ad ammortizzarlo, tre sì — il calcolo, famiglie comprese.",
        keywords: [
          "skipass stagionale Albiez",
          "skipass Albiez 2026-2027",
          "prezzi skipass Albiez-Montrond",
          "stagionale conviene",
          "Pack Famiglia Albiez",
        ],
      },
    },
  },
  {
    slug: "fetes-vallee-des-arves",
    stage: "reserver",
    date: "2026-09-12",
    updated: "2026-12-06",
    image: "ete/exterieur/01-lac-d-albiez-montrond.jpg",
    // Ni été ni hiver : l'article couvre le calendrier entier, de la Grande Odyssée en
    // janvier aux fêtes du 15 août. Pas de champ `event` non plus — c'est un agenda, il
    // ne se rattache à aucune date unique.
    season: null,
    locales: {
      fr: {
        title: "Les fêtes de la vallée des Arves, classées par temps de route",
        description:
          "Fête du Mouton à la Croix de Fer, Instant Beaufort à Saint-Sorlin, Le Charoc à Saint-Jean, 14 juillet et 15 août à Albiez : ce qui se passe autour, et combien de minutes de voiture ça demande vraiment.",
        metaDescription: "Fête du Mouton à la Croix de Fer, Instant Beaufort, Le Charoc, 14 juillet et 15 août à Albiez : les fêtes des environs, et le vrai temps de route.",
        excerpt:
          "En montagne, un village qu'on voit depuis le balcon peut demander une heure de route. D'où ce classement.",
        keywords: [
          "fêtes vallée des Arves",
          "Fête du Mouton Croix de Fer",
          "Instant Beaufort Saint-Sorlin",
          "festival Le Charoc Saint-Jean-de-Maurienne",
          "animations été Albiez",
        ],
      },
      en: {
        title: "The festivals of the Arves valley, sorted by driving time",
        description:
          "Fête du Mouton at the Croix de Fer, Instant Beaufort at Saint-Sorlin, Le Charoc at Saint-Jean, Bastille Day and 15 August in Albiez: what is on nearby, and how many minutes it really takes.",
        metaDescription: "Fête du Mouton at the Croix de Fer, Instant Beaufort, Le Charoc, Bastille Day and 15 August in Albiez: what is on nearby and the real driving time.",
        excerpt:
          "In the mountains, a village you can see from the balcony may be an hour away by road. Hence the ranking.",
        keywords: [
          "Arves valley festivals",
          "Fête du Mouton Croix de Fer",
          "Instant Beaufort Saint-Sorlin",
          "Le Charoc festival Saint-Jean-de-Maurienne",
          "summer events Albiez",
        ],
      },
      de: {
        title: "Die Feste des Arves-Tals, nach Fahrzeit geordnet",
        description:
          "Fête du Mouton am Croix de Fer, Instant Beaufort in Saint-Sorlin, Le Charoc in Saint-Jean, 14. Juli und 15. August in Albiez: was in der Umgebung läuft und wie viele Minuten es wirklich kostet.",
        metaDescription: "Fête du Mouton am Croix de Fer, Instant Beaufort, Le Charoc, 14. Juli und 15. August in Albiez: Feste in der Umgebung und die echte Fahrzeit.",
        excerpt:
          "Im Gebirge kann ein Dorf, das man vom Balkon sieht, eine Fahrstunde entfernt sein. Daher diese Reihenfolge.",
        keywords: [
          "Feste Arves-Tal",
          "Fête du Mouton Croix de Fer",
          "Instant Beaufort Saint-Sorlin",
          "Festival Le Charoc Saint-Jean-de-Maurienne",
          "Sommerveranstaltungen Albiez",
        ],
      },
      es: {
        title: "Las fiestas del valle de los Arves, por tiempo de carretera",
        description:
          "Fête du Mouton en la Croix de Fer, Instant Beaufort en Saint-Sorlin, Le Charoc en Saint-Jean, 14 de julio y 15 de agosto en Albiez: qué ocurre cerca y cuántos minutos de coche exige de verdad.",
        metaDescription: "Fête du Mouton en la Croix de Fer, Instant Beaufort, Le Charoc, 14 de julio y 15 de agosto en Albiez: fiestas cercanas y el tiempo real de coche.",
        excerpt:
          "En la montaña, un pueblo que se ve desde el balcón puede estar a una hora de coche. De ahí esta clasificación.",
        keywords: [
          "fiestas valle de los Arves",
          "Fête du Mouton Croix de Fer",
          "Instant Beaufort Saint-Sorlin",
          "festival Le Charoc Saint-Jean-de-Maurienne",
          "actividades verano Albiez",
        ],
      },
      it: {
        title: "Le feste della valle delle Arves, ordinate per tempo di strada",
        description:
          "Fête du Mouton alla Croix de Fer, Instant Beaufort a Saint-Sorlin, Le Charoc a Saint-Jean, 14 luglio e 15 agosto ad Albiez: che cosa succede attorno e quanti minuti d'auto richiede davvero.",
        metaDescription: "Fête du Mouton alla Croix de Fer, Instant Beaufort, Le Charoc, 14 luglio e 15 agosto ad Albiez: le feste nei dintorni e il vero tempo d'auto.",
        excerpt:
          "In montagna un paese che si vede dal balcone può essere a un'ora di strada. Da qui questa classifica.",
        keywords: [
          "feste valle delle Arves",
          "Fête du Mouton Croix de Fer",
          "Instant Beaufort Saint-Sorlin",
          "festival Le Charoc Saint-Jean-de-Maurienne",
          "eventi estate Albiez",
        ],
      },
    },
  },
  {
    slug: "trail-etendard-espace-trail-arves",
    stage: "reserver",
    date: "2026-09-12",
    // Le pic de l'Étendard et son glacier, la montagne qui donne son nom à la course.
    // Nous n'avons pas de photo à nous là-haut : c'est à plus de 3 000 m, au-dessus de
    // Saint-Sorlin.
    image: "blog/pic-de-l-etendard.jpg",
    imageCredit: {
      author: "Florian Pépellin",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:%C3%89tendard_et_glacier_de_Saint-Sorlin_(2014).JPG",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    },
    season: "ete",
    event: "trail-etendard",
    locales: {
      fr: {
        title: "Trail de l'Étendard et Espace Trail des Aiguilles d'Arves",
        description:
          "L'épreuve traverse les Grandes Rousses début août, de Bourg-d'Oisans à Saint-Sorlin : quatre parcours, 3 624 m de dénivelé sur le 65 km. Et 550 km d'itinéraires balisés le reste de l'année.",
        metaDescription: "Début août, le trail traverse les Grandes Rousses de Bourg-d'Oisans à Saint-Sorlin : quatre parcours. Et 550 km d'itinéraires balisés le reste de l'année.",
        excerpt:
          "Le parcours de la course existe aussi en itinéraire permanent : on peut le courir tout l'été, sans dossard.",
        keywords: [
          "Trail de l'Étendard",
          "Espace Trail Aiguilles d'Arves",
          "trail Saint-Sorlin-d'Arves",
          "trail Grandes Rousses",
          "course montagne Maurienne",
        ],
      },
      en: {
        title: "Trail de l'Étendard and the Espace Trail des Aiguilles d'Arves",
        description:
          "The race crosses the Grandes Rousses in early August, Bourg-d'Oisans to Saint-Sorlin: four courses, 3,624 m of climbing on the 65 km. Plus 550 km of waymarked routes the rest of the year.",
        metaDescription: "In early August the race crosses the Grandes Rousses, Bourg-d'Oisans to Saint-Sorlin: four courses. Plus 550 km of waymarked routes the rest of the year.",
        excerpt:
          "The race route also exists as a permanent waymarked trail: you can run it all summer, without a number.",
        keywords: [
          "Trail de l'Étendard",
          "Espace Trail Aiguilles d'Arves",
          "trail running Saint-Sorlin-d'Arves",
          "Grandes Rousses trail",
          "mountain running Maurienne",
        ],
      },
      de: {
        title: "Trail de l'Étendard und der Espace Trail des Aiguilles d'Arves",
        description:
          "Das Rennen überquert Anfang August die Grandes Rousses, von Bourg-d'Oisans nach Saint-Sorlin: vier Strecken, 3 624 Höhenmeter auf den 65 km. Dazu 550 km markierte Wege im Rest des Jahres.",
        metaDescription: "Anfang August quert das Rennen die Grandes Rousses, von Bourg-d'Oisans nach Saint-Sorlin: vier Strecken. Dazu 550 km markierte Wege im Rest des Jahres.",
        excerpt:
          "Die Rennstrecke gibt es auch als dauerhaft markierten Weg: man kann sie den ganzen Sommer laufen, ohne Startnummer.",
        keywords: [
          "Trail de l'Étendard",
          "Espace Trail Aiguilles d'Arves",
          "Trailrunning Saint-Sorlin-d'Arves",
          "Grandes Rousses Trail",
          "Berglauf Maurienne",
        ],
      },
      es: {
        title: "Trail de l'Étendard y el Espace Trail des Aiguilles d'Arves",
        description:
          "La prueba atraviesa las Grandes Rousses a principios de agosto, de Bourg-d'Oisans a Saint-Sorlin: cuatro recorridos, 3 624 m de desnivel en el 65 km. Y 550 km señalizados el resto del año.",
        metaDescription: "A principios de agosto la prueba cruza las Grandes Rousses, de Bourg-d'Oisans a Saint-Sorlin: cuatro recorridos. Y 550 km señalizados el resto del año.",
        excerpt:
          "El recorrido de la carrera existe también como itinerario permanente: puede correrse todo el verano, sin dorsal.",
        keywords: [
          "Trail de l'Étendard",
          "Espace Trail Aiguilles d'Arves",
          "trail Saint-Sorlin-d'Arves",
          "trail Grandes Rousses",
          "carrera de montaña Maurienne",
        ],
      },
      it: {
        title: "Trail de l'Étendard e l'Espace Trail des Aiguilles d'Arves",
        description:
          "La gara attraversa le Grandes Rousses a inizio agosto, da Bourg-d'Oisans a Saint-Sorlin: quattro percorsi, 3 624 m di dislivello sui 65 km. E 550 km di itinerari segnalati nel resto dell'anno.",
        metaDescription: "A inizio agosto la gara attraversa le Grandes Rousses, da Bourg-d'Oisans a Saint-Sorlin: quattro percorsi. E 550 km segnalati nel resto dell'anno.",
        excerpt:
          "Il percorso della gara esiste anche come itinerario permanente: lo si può correre tutta l'estate, senza pettorale.",
        keywords: [
          "Trail de l'Étendard",
          "Espace Trail Aiguilles d'Arves",
          "trail Saint-Sorlin-d'Arves",
          "trail Grandes Rousses",
          "corsa in montagna Maurienne",
        ],
      },
    },
  },
  {
    slug: "tradi-cimes-albiez",
    stage: "reserver",
    date: "2026-09-12",
    updated: "2026-11-04",
    // Le plan d'eau, parce que c'est là que se tient la journée festive du samedi. Faute
    // d'un cliché de la fête elle-même, une photo du lieu vaut mieux qu'une vue générale
    // du village — et évite de partager sa couverture avec l'article Celti'Cimes.
    // À remplacer par une vraie photo de Tradi'Cimes si l'office de tourisme, principal
    // titulaire des droits sur les clichés existants, nous en autorise une.
    image: "activites-ete/96-albiez-ete-2.jpg",
    season: "ete",
    event: "tradi-cimes",
    locales: {
      fr: {
        title: "Tradi'Cimes, la fête traditionnelle d'Albiez-Montrond",
        description:
          "Deux jours gratuits début août, place Opinel et au plan d'eau du Mollard : marché artisanal, concours de sculpture sur bois, démonstrations agricoles, musiques et danses traditionnelles.",
        metaDescription: "Deux jours gratuits début août, place Opinel et au plan d'eau du Mollard : marché artisanal, sculpture sur bois, démonstrations agricoles et musiques.",
        excerpt:
          "Deux festivals en quinze jours dans un village de 300 habitants — et celui-ci ne coûte rien.",
        keywords: [
          "Tradi'Cimes Albiez-Montrond",
          "fête traditionnelle Savoie",
          "marché artisanal Maurienne",
          "démonstrations agricoles Albiez",
          "festival gratuit Maurienne",
        ],
      },
      en: {
        title: "Tradi'Cimes, the traditional festival of Albiez-Montrond",
        description:
          "Two free days in early August, on Place Opinel and at the Mollard lake: craft market, wood carving competition, farming demonstrations, traditional music and dance.",
        metaDescription: "Two free days in early August on Place Opinel and at the Mollard lake: craft market, wood carving contest, farming demonstrations, traditional music.",
        excerpt:
          "Two festivals in a fortnight in a village of 300 people — and this one costs nothing.",
        keywords: [
          "Tradi'Cimes Albiez-Montrond",
          "traditional festival Savoie",
          "craft market French Alps",
          "farming demonstrations Albiez",
          "free festival Maurienne",
        ],
      },
      de: {
        title: "Tradi'Cimes, das Traditionsfest von Albiez-Montrond",
        description:
          "Zwei kostenlose Tage Anfang August, auf der Place Opinel und am Badesee von Le Mollard: Handwerksmarkt, Schnitzwettbewerb, landwirtschaftliche Vorführungen, traditionelle Musik und Tänze.",
        metaDescription: "Zwei kostenlose Tage Anfang August auf der Place Opinel und am Mollard-See: Handwerksmarkt, Schnitzwettbewerb, Vorführungen, traditionelle Musik.",
        excerpt:
          "Zwei Festivals in vierzehn Tagen in einem Dorf mit 300 Einwohnern — und dieses kostet nichts.",
        keywords: [
          "Tradi'Cimes Albiez-Montrond",
          "Traditionsfest Savoyen",
          "Handwerksmarkt Maurienne",
          "landwirtschaftliche Vorführungen Albiez",
          "kostenloses Festival Maurienne",
        ],
      },
      es: {
        title: "Tradi'Cimes, la fiesta tradicional de Albiez-Montrond",
        description:
          "Dos días gratuitos a principios de agosto, en la plaza Opinel y en el lago del Mollard: mercado artesanal, concurso de talla de madera, demostraciones agrícolas, músicas y danzas tradicionales.",
        metaDescription: "Dos días gratuitos a principios de agosto en la plaza Opinel y el lago del Mollard: mercado artesanal, talla de madera, música y danzas tradicionales.",
        excerpt:
          "Dos festivales en quince días en un pueblo de 300 habitantes, y este no cuesta nada.",
        keywords: [
          "Tradi'Cimes Albiez-Montrond",
          "fiesta tradicional Saboya",
          "mercado artesanal Maurienne",
          "demostraciones agrícolas Albiez",
          "festival gratuito Maurienne",
        ],
      },
      it: {
        title: "Tradi'Cimes, la festa tradizionale di Albiez-Montrond",
        description:
          "Due giorni gratuiti a inizio agosto, in piazza Opinel e al laghetto del Mollard: mercato artigianale, concorso di scultura su legno, dimostrazioni agricole, musiche e danze tradizionali.",
        metaDescription: "Due giorni gratuiti a inizio agosto in piazza Opinel e al laghetto del Mollard: mercato artigianale, scultura su legno, musiche e danze tradizionali.",
        excerpt:
          "Due festival in quindici giorni in un paese di 300 abitanti — e questo non costa nulla.",
        keywords: [
          "Tradi'Cimes Albiez-Montrond",
          "festa tradizionale Savoia",
          "mercato artigianale Maurienne",
          "dimostrazioni agricole Albiez",
          "festival gratuito Maurienne",
        ],
      },
    },
  },
  {
    slug: "cross-triathlon-swimrun-albiez",
    stage: "reserver",
    date: "2026-09-12",
    updated: "2026-11-14",
    image: "blog/cross-triathlon-aiguilles-d-arves.jpg",
    imageCredit: {
      author: "Albiez Animation",
      sourceUrl: "https://www.facebook.com/photo/?fbid=955456053320164",
    },
    season: "ete",
    event: "cross-triathlon-arves",
    locales: {
      fr: {
        title: "Cross Triathlon et Swimrun des Aiguilles d'Arves à Albiez",
        description:
          "Deux épreuves mi-juillet au plan d'eau d'Albiez-Montrond, à 300 m de l'appartement : cross triathlon le matin, swimrun l'après-midi. Formats, distances et horaires, dès 8 ans.",
        metaDescription: "Deux épreuves mi-juillet au plan d'eau d'Albiez-Montrond, à 300 m de l'appartement : cross triathlon le matin, swimrun l'après-midi, dès 8 ans.",
        excerpt:
          "Quatre tranches d'âge, quatre distances, le même plan d'eau — et une épreuve qui dure un jour quand la semaine, elle, reste à prendre.",
        keywords: [
          "cross triathlon Aiguilles d'Arves",
          "swimrun Albiez-Montrond",
          "triathlon enfant Savoie",
          "plan d'eau Albiez",
          "triathlon montagne Maurienne",
        ],
      },
      en: {
        title: "Cross Triathlon and Swimrun des Aiguilles d'Arves in Albiez",
        description:
          "Two races in mid-July at the Albiez-Montrond lake, 300 m from the flat: cross triathlon in the morning, swimrun in the afternoon. Formats, distances and start times, from age 8.",
        metaDescription: "Two races in mid-July at the Albiez-Montrond lake, 300 m from the flat: cross triathlon in the morning, swimrun in the afternoon, from age 8.",
        excerpt:
          "Four age brackets, four distances, the same lake — and a race that lasts a day when the week is still yours.",
        keywords: [
          "cross triathlon Aiguilles d'Arves",
          "swimrun Albiez-Montrond",
          "children triathlon French Alps",
          "Albiez lake swimming",
          "mountain triathlon Maurienne",
        ],
      },
      de: {
        title: "Cross-Triathlon und Swimrun des Aiguilles d'Arves in Albiez",
        description:
          "Zwei Wettkämpfe Mitte Juli am Badesee von Albiez-Montrond, 300 m von der Wohnung: vormittags Cross-Triathlon, nachmittags Swimrun. Formate, Distanzen und Startzeiten, ab 8 Jahren.",
        metaDescription: "Zwei Wettkämpfe Mitte Juli am Badesee von Albiez-Montrond, 300 m von der Wohnung: vormittags Cross-Triathlon, nachmittags Swimrun, ab 8 Jahren.",
        excerpt:
          "Vier Altersklassen, vier Distanzen, derselbe See — und ein Wettkampf von einem Tag, während die Woche noch offen ist.",
        keywords: [
          "Cross-Triathlon Aiguilles d'Arves",
          "Swimrun Albiez-Montrond",
          "Kinder-Triathlon Savoyen",
          "Badesee Albiez",
          "Bergtriathlon Maurienne",
        ],
      },
      es: {
        title: "Cross Triatlón y Swimrun des Aiguilles d'Arves en Albiez",
        description:
          "Dos pruebas a mediados de julio en el lago de Albiez-Montrond, a 300 m del apartamento: cross triatlón por la mañana, swimrun por la tarde. Formatos, distancias y horarios, desde los 8 años.",
        metaDescription: "Dos pruebas a mediados de julio en el lago de Albiez-Montrond, a 300 m del apartamento: cross triatlón por la mañana y swimrun por la tarde.",
        excerpt:
          "Cuatro franjas de edad, cuatro distancias, el mismo lago — y una prueba de un día cuando la semana está por estrenar.",
        keywords: [
          "cross triatlón Aiguilles d'Arves",
          "swimrun Albiez-Montrond",
          "triatlón infantil Saboya",
          "lago de Albiez",
          "triatlón de montaña Maurienne",
        ],
      },
      it: {
        title: "Cross Triathlon e Swimrun des Aiguilles d'Arves ad Albiez",
        description:
          "Due gare a metà luglio al laghetto di Albiez-Montrond, a 300 m dall'appartamento: cross triathlon la mattina, swimrun il pomeriggio. Formati, distanze e orari, dagli 8 anni.",
        metaDescription: "Due gare a metà luglio al laghetto di Albiez-Montrond, a 300 m dall'appartamento: cross triathlon la mattina, swimrun il pomeriggio, dagli 8 anni.",
        excerpt:
          "Quattro fasce d'età, quattro distanze, lo stesso laghetto — e una gara di un giorno, mentre la settimana resta intera.",
        keywords: [
          "cross triathlon Aiguilles d'Arves",
          "swimrun Albiez-Montrond",
          "triathlon bambini Savoia",
          "laghetto di Albiez",
          "triathlon di montagna Maurienne",
        ],
      },
    },
  },
  {
    slug: "turin-depuis-albiez",
    stage: "reserver",
    date: "2026-09-11",
    // Pas de photo de Turin à nous : celle-ci vient de Wikimedia Commons, d'où le crédit.
    image: "blog/turin-piazza-san-carlo.jpg",
    imageCredit: {
      author: "Benjamin Smith",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Torino_-_Piazza_San_Carlo_-_1.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
    // Ni été ni hiver : le train et le tunnel fonctionnent toute l'année. Seul le col du
    // Mont-Cenis est saisonnier, et l'article le dit.
    season: null,
    locales: {
      fr: {
        title: "Turin depuis Albiez : une journée, ou la suite du voyage",
        description:
          "Turin est à deux heures d'Albiez. Train depuis Saint-Jean-de-Maurienne en 1 h 56, tunnel du Fréjus, col du Mont-Cenis l'été : comment y aller, que voir en une journée, et les deux pièges à éviter.",
        metaDescription: "Turin est à deux heures d'Albiez : train depuis Saint-Jean-de-Maurienne, tunnel du Fréjus ou Mont-Cenis l'été, que voir en une journée et deux pièges.",
        excerpt:
          "La première grande ville italienne est de l'autre côté du massif, pas au bout d'un voyage.",
        keywords: [
          "Turin depuis la Maurienne",
          "excursion Turin Savoie",
          "train Saint-Jean-de-Maurienne Turin",
          "tunnel du Fréjus voiture",
          "col du Mont-Cenis Italie",
        ],
      },
      en: {
        title: "Turin from Albiez: a day out, or the next leg",
        description:
          "Turin is two hours from Albiez. Train from Saint-Jean-de-Maurienne in 1 hr 56, the Fréjus tunnel, the Col du Mont-Cenis in summer: how to get there, what to see in a day, and two traps to avoid.",
        metaDescription: "Turin is two hours from Albiez: train from Saint-Jean-de-Maurienne, the Fréjus tunnel or Mont-Cenis in summer, what to see in a day, two traps to avoid.",
        excerpt:
          "The first major Italian city sits on the other side of the massif, not at the end of a journey.",
        keywords: [
          "Turin from the French Alps",
          "day trip Turin from Savoie",
          "train Saint-Jean-de-Maurienne Turin",
          "Fréjus tunnel by car",
          "Col du Mont-Cenis Italy",
        ],
      },
      de: {
        title: "Turin ab Albiez: ein Tagesausflug oder die nächste Etappe",
        description:
          "Turin liegt zwei Stunden von Albiez. Zug ab Saint-Jean-de-Maurienne in 1 Std. 56, Fréjus-Tunnel, Col du Mont-Cenis im Sommer: Anreise, was man an einem Tag sieht, und zwei Fallen.",
        metaDescription: "Turin liegt zwei Stunden von Albiez: Zug ab Saint-Jean-de-Maurienne, Fréjus-Tunnel oder Mont-Cenis im Sommer, was man an einem Tag sieht, zwei Fallen.",
        excerpt:
          "Die erste große italienische Stadt liegt jenseits des Massivs, nicht am Ende einer Reise.",
        keywords: [
          "Turin ab Maurienne",
          "Tagesausflug Turin Savoyen",
          "Zug Saint-Jean-de-Maurienne Turin",
          "Fréjus-Tunnel Auto",
          "Col du Mont-Cenis Italien",
        ],
      },
      es: {
        title: "Turín desde Albiez: una jornada, o la continuación del viaje",
        description:
          "Turín está a dos horas de Albiez. Tren desde Saint-Jean-de-Maurienne en 1 h 56, túnel del Fréjus, col du Mont-Cenis en verano: cómo ir, qué ver en un día y las dos trampas que evitar.",
        metaDescription: "Turín está a dos horas de Albiez: tren desde Saint-Jean-de-Maurienne, túnel del Fréjus o Mont-Cenis en verano, qué ver en un día y dos trampas.",
        excerpt:
          "La primera gran ciudad italiana está al otro lado del macizo, no al final de un viaje.",
        keywords: [
          "Turín desde la Maurienne",
          "excursión a Turín desde Saboya",
          "tren Saint-Jean-de-Maurienne Turín",
          "túnel del Fréjus en coche",
          "col du Mont-Cenis Italia",
        ],
      },
      it: {
        title: "Torino da Albiez: una giornata, o il seguito del viaggio",
        description:
          "Torino è a due ore da Albiez. Treno da Saint-Jean-de-Maurienne in 1 h 56, traforo del Fréjus, colle del Moncenisio d'estate: come arrivarci, cosa vedere in un giorno e due trappole da evitare.",
        metaDescription: "Torino è a due ore da Albiez: treno da Saint-Jean-de-Maurienne, traforo del Fréjus o Moncenisio d'estate, cosa vedere in un giorno e due trappole.",
        excerpt:
          "La prima grande città italiana si trova dall'altra parte del massiccio, non in fondo a un viaggio.",
        keywords: [
          "Torino dalla Maurienne",
          "gita a Torino dalla Savoia",
          "treno Saint-Jean-de-Maurienne Torino",
          "traforo del Fréjus in auto",
          "colle del Moncenisio",
        ],
      },
    },
  },
  {
    slug: "marmotte-granfondo-alpes-albiez",
    stage: "reserver",
    date: "2026-09-11",
    updated: "2026-11-14",
    // La croix du col de la Croix de Fer : c'est le col qui sépare Albiez de
    // Bourg-d'Oisans, donc le sujet même de l'article. Nous n'avons pas de photo à nous
    // là-haut, d'où l'emprunt et le crédit.
    image: "blog/col-de-la-croix-de-fer.jpg",
    imageCredit: {
      author: "JrPol",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Het_ijzeren_kruis_op_Col_de_la_Croix-de-Fer.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
    season: "ete",
    event: "marmotte",
    locales: {
      fr: {
        title: "Préparer la Marmotte Granfondo Alpes depuis Albiez",
        description:
          "La Marmotte se court le 27 juin 2027, de Bourg-d'Oisans à l'Alpe d'Huez. Reconnaître le Glandon, le Télégraphe et le Galibier depuis Albiez, dormir à 1 600 m, et la date d'ouverture des inscriptions.",
        metaDescription: "La Marmotte se court le 27 juin 2027 de Bourg-d'Oisans à l'Alpe d'Huez : reconnaître Glandon, Télégraphe et Galibier depuis Albiez, et les inscriptions.",
        excerpt:
          "7 500 dossards épuisés en une journée. Albiez n'est pas l'endroit où dormir le matin de la course — c'est l'endroit où passer la semaine d'avant.",
        keywords: [
          "Marmotte Granfondo Alpes 2027",
          "hébergement Marmotte Granfondo",
          "reconnaissance Glandon Galibier",
          "séjour vélo Maurienne",
          "inscription Marmotte 2027",
        ],
      },
      en: {
        title: "Preparing for the Marmotte Granfondo Alpes from Albiez",
        description:
          "The Marmotte runs on 27 June 2027, Bourg-d'Oisans to Alpe d'Huez. Reconnoitring the Glandon, Télégraphe and Galibier from Albiez, sleeping at 1,600 m, and when entries open.",
        metaDescription: "The Marmotte runs on 27 June 2027, Bourg-d'Oisans to Alpe d'Huez: reconnoitring the Glandon, Télégraphe and Galibier from Albiez, and when entries open.",
        excerpt:
          "7,500 places gone in a day. Albiez is not where to sleep on race morning — it is where to spend the week before.",
        keywords: [
          "Marmotte Granfondo Alpes 2027",
          "Marmotte Granfondo accommodation",
          "Glandon Galibier recon",
          "cycling training camp Maurienne",
          "Marmotte 2027 entry",
        ],
      },
      de: {
        title: "Die Marmotte Granfondo Alpes von Albiez aus vorbereiten",
        description:
          "Die Marmotte findet am 27. Juni 2027 statt, von Bourg-d'Oisans zur Alpe d'Huez. Glandon, Télégraphe und Galibier von Albiez aus besichtigen, auf 1 600 m schlafen, und wann die Anmeldung öffnet.",
        metaDescription: "Die Marmotte am 27. Juni 2027, von Bourg-d'Oisans zur Alpe d'Huez: Glandon, Télégraphe und Galibier von Albiez aus erkunden, und wann die Anmeldung öffnet.",
        excerpt:
          "7 500 Startplätze in einem Tag vergeben. Albiez ist nicht der Ort zum Schlafen am Rennmorgen — sondern der Ort für die Woche davor.",
        keywords: [
          "Marmotte Granfondo Alpes 2027",
          "Unterkunft Marmotte Granfondo",
          "Glandon Galibier Streckenbesichtigung",
          "Rennrad Trainingslager Maurienne",
          "Marmotte 2027 Anmeldung",
        ],
      },
      es: {
        title: "Preparar la Marmotte Granfondo Alpes desde Albiez",
        description:
          "La Marmotte se corre el 27 de junio de 2027, de Bourg-d'Oisans a Alpe d'Huez. Reconocer el Glandon, el Télégraphe y el Galibier desde Albiez, dormir a 1 600 m y cuándo abren las inscripciones.",
        metaDescription: "La Marmotte, el 27 de junio de 2027, de Bourg-d'Oisans a Alpe d'Huez: reconocer Glandon, Télégraphe y Galibier desde Albiez, y las inscripciones.",
        excerpt:
          "7 500 dorsales agotados en un día. Albiez no es donde dormir la mañana de la carrera: es donde pasar la semana anterior.",
        keywords: [
          "Marmotte Granfondo Alpes 2027",
          "alojamiento Marmotte Granfondo",
          "reconocimiento Glandon Galibier",
          "concentración ciclista Maurienne",
          "inscripción Marmotte 2027",
        ],
      },
      it: {
        title: "Preparare la Marmotte Granfondo Alpes da Albiez",
        description:
          "La Marmotte si corre il 27 giugno 2027, da Bourg-d'Oisans all'Alpe d'Huez. Ricognizione di Glandon, Télégraphe e Galibier da Albiez, dormire a 1 600 m e quando aprono le iscrizioni.",
        metaDescription: "La Marmotte, il 27 giugno 2027, da Bourg-d'Oisans all'Alpe d'Huez: ricognizione di Glandon, Télégraphe e Galibier da Albiez e quando aprono le iscrizioni.",
        excerpt:
          "7 500 pettorali esauriti in un giorno. Albiez non è dove dormire la mattina della gara: è dove passare la settimana prima.",
        keywords: [
          "Marmotte Granfondo Alpes 2027",
          "alloggio Marmotte Granfondo",
          "ricognizione Glandon Galibier",
          "ritiro ciclismo Maurienne",
          "iscrizione Marmotte 2027",
        ],
      },
    },
  },
  {
    slug: "albiez-camp-de-base-grands-cols",
    stage: "reserver",
    date: "2026-09-11",
    updated: "2026-11-14",
    image: "blog/col-du-mollard-velo.jpg",
    season: "ete",
    locales: {
      fr: {
        title: "Albiez, camp de base des grands cols de Maurienne",
        description:
          "Mollard, Croix de Fer, Glandon, Télégraphe, Galibier : altitudes, accès depuis Albiez sans repasser par la vallée, montées sur routes fermées aux voitures et épreuves qui passent par là.",
        metaDescription: "Mollard, Croix de Fer, Glandon, Télégraphe, Galibier : altitudes, accès depuis Albiez sans repasser par la vallée, montées sur routes fermées aux voitures.",
        excerpt:
          "On dort à 1 600 m et on descend d'abord : la dernière difficulté de la journée est celle qui ramène à la maison.",
        keywords: [
          "séjour vélo Maurienne",
          "cols Croix de Fer Glandon Albiez",
          "col du Mollard vélo",
          "cols réservés Maurienne",
          "camp de base vélo Alpes",
        ],
      },
      en: {
        title: "Albiez, base camp for the great Maurienne passes",
        description:
          "Mollard, Croix de Fer, Glandon, Télégraphe, Galibier: altitudes, access from Albiez without going back through the valley, car-free climbing mornings and the events that come through.",
        metaDescription: "Mollard, Croix de Fer, Glandon, Télégraphe, Galibier: altitudes, access from Albiez without returning to the valley, and car-free climbing mornings.",
        excerpt:
          "You sleep at 1,600 m and descend first: the last climb of the day is the one that takes you home.",
        keywords: [
          "cycling holiday Maurienne",
          "Croix de Fer Glandon from Albiez",
          "Col du Mollard cycling",
          "car-free passes Maurienne",
          "Alps cycling base camp",
        ],
      },
      de: {
        title: "Albiez, Basislager der großen Maurienne-Pässe",
        description:
          "Mollard, Croix de Fer, Glandon, Télégraphe, Galibier: Höhen, Zufahrt von Albiez ohne Umweg durchs Tal, autofreie Auffahrten und die Rennen, die hier durchkommen.",
        metaDescription: "Mollard, Croix de Fer, Glandon, Télégraphe, Galibier: Höhen, Zufahrt von Albiez ohne Umweg durchs Tal, autofreie Auffahrten und Rennen der Region.",
        excerpt:
          "Man schläft auf 1 600 m und fährt zuerst hinunter: die letzte Schwierigkeit des Tages ist der Heimweg.",
        keywords: [
          "Radurlaub Maurienne",
          "Croix de Fer Glandon ab Albiez",
          "Col du Mollard Rennrad",
          "autofreie Pässe Maurienne",
          "Basislager Rennrad Alpen",
        ],
      },
      es: {
        title: "Albiez, campo base de los grandes puertos de la Maurienne",
        description:
          "Mollard, Croix de Fer, Glandon, Télégraphe, Galibier: altitudes, acceso desde Albiez sin volver a pasar por el valle, subidas por carreteras cerradas al coche y pruebas que pasan por aquí.",
        metaDescription: "Mollard, Croix de Fer, Glandon, Télégraphe, Galibier: altitudes, acceso desde Albiez sin volver al valle y subidas por carreteras cerradas al tráfico.",
        excerpt:
          "Se duerme a 1 600 m y se baja primero: la última dificultad del día es la que devuelve a casa.",
        keywords: [
          "viaje en bici Maurienne",
          "Croix de Fer Glandon desde Albiez",
          "col du Mollard en bici",
          "puertos cerrados al coche Maurienne",
          "campo base ciclista Alpes",
        ],
      },
      it: {
        title: "Albiez, campo base dei grandi colli della Maurienne",
        description:
          "Mollard, Croix de Fer, Glandon, Télégraphe, Galibier: quote, accesso da Albiez senza ripassare per la valle, salite su strade chiuse alle auto e gare che passano di qui.",
        metaDescription: "Mollard, Croix de Fer, Glandon, Télégraphe, Galibier: quote, accesso da Albiez senza ripassare per la valle, salite su strade chiuse e gare di passaggio.",
        excerpt:
          "Si dorme a 1 600 m e si scende prima: l'ultima difficoltà della giornata è quella che riporta a casa.",
        keywords: [
          "soggiorno in bici Maurienne",
          "Croix de Fer Glandon da Albiez",
          "col du Mollard in bici",
          "colli chiusi alle auto Maurienne",
          "campo base ciclismo Alpi",
        ],
      },
    },
  },
  {
    slug: "celti-cimes-festival-albiez",
    stage: "reserver",
    date: "2026-09-11",
    updated: "2026-11-14",
    image: "activites-ete/95-albiez-ete-1.jpg",
    season: "ete",
    event: "celti-cimes",
    locales: {
      fr: {
        title: "Celti'Cimes : le festival de musique irlandaise d'Albiez",
        description:
          "Quatre jours de musique irlandaise fin juillet à Albiez-Montrond et Albiez-le-Jeune : stages d'instruments, concerts, bal folk, sessions dans les bars du village. Programme, tarifs et où dormir.",
        metaDescription: "Quatre jours de musique irlandaise fin juillet à Albiez-Montrond et Albiez-le-Jeune : stages, concerts, bal folk et sessions dans les bars. Programme.",
        excerpt:
          "Un festival où la moitié du public vient apprendre — et où un stagiaire reste cinq nuits, pas une.",
        keywords: [
          "Celti'Cimes",
          "festival musique irlandaise Albiez",
          "où dormir Celti'Cimes",
          "festival celtique Savoie",
          "stage musique irlandaise Alpes",
        ],
      },
      en: {
        title: "Celti'Cimes: the Irish music festival in Albiez",
        description:
          "Four days of Irish music in late July across Albiez-Montrond and Albiez-le-Jeune: instrument workshops, concerts, a folk ball and sessions in the village bars. Programme, fees and where to stay.",
        metaDescription: "Four days of Irish music in late July in Albiez-Montrond and Albiez-le-Jeune: workshops, concerts, a folk ball and pub sessions. Programme and fees.",
        excerpt:
          "A festival where half the audience comes to learn — and where a participant stays five nights, not one.",
        keywords: [
          "Celti'Cimes",
          "Irish music festival France",
          "where to stay Celti'Cimes",
          "Celtic festival Savoie",
          "Irish music workshop Alps",
        ],
      },
      de: {
        title: "Celti'Cimes: das irische Musikfestival von Albiez",
        description:
          "Vier Tage irische Musik Ende Juli in Albiez-Montrond und Albiez-le-Jeune: Instrumentalkurse, Konzerte, Folk-Ball und Sessions in den Dorfbars. Programm, Gebühren und Unterkunft.",
        metaDescription: "Vier Tage irische Musik Ende Juli in Albiez-Montrond und Albiez-le-Jeune: Kurse, Konzerte, Folk-Ball und Sessions in den Bars. Programm und Gebühren.",
        excerpt:
          "Ein Festival, bei dem die Hälfte des Publikums zum Lernen kommt — und bei dem man fünf Nächte bleibt, nicht eine.",
        keywords: [
          "Celti'Cimes",
          "irisches Musikfestival Frankreich",
          "Unterkunft Celti'Cimes",
          "keltisches Festival Savoyen",
          "Irish-Music-Kurs Alpen",
        ],
      },
      es: {
        title: "Celti'Cimes: el festival de música irlandesa de Albiez",
        description:
          "Cuatro días de música irlandesa a finales de julio en Albiez-Montrond y Albiez-le-Jeune: cursos de instrumento, conciertos, baile folk y sesiones en los bares. Programa, tarifas y alojamiento.",
        metaDescription: "Cuatro días de música irlandesa a finales de julio en Albiez-Montrond y Albiez-le-Jeune: cursos, conciertos, baile folk y sesiones. Programa y tarifas.",
        excerpt:
          "Un festival donde la mitad del público viene a aprender — y donde un alumno se queda cinco noches, no una.",
        keywords: [
          "Celti'Cimes",
          "festival música irlandesa Francia",
          "dónde dormir Celti'Cimes",
          "festival celta Saboya",
          "curso música irlandesa Alpes",
        ],
      },
      it: {
        title: "Celti'Cimes: il festival di musica irlandese di Albiez",
        description:
          "Quattro giorni di musica irlandese a fine luglio ad Albiez-Montrond e Albiez-le-Jeune: stage di strumento, concerti, ballo folk e sessioni nei bar del paese. Programma, tariffe e dove dormire.",
        metaDescription: "Quattro giorni di musica irlandese a fine luglio ad Albiez-Montrond e Albiez-le-Jeune: stage, concerti, ballo folk e sessioni nei bar. Programma e tariffe.",
        excerpt:
          "Un festival in cui metà del pubblico viene a imparare — e in cui un allievo resta cinque notti, non una.",
        keywords: [
          "Celti'Cimes",
          "festival musica irlandese Francia",
          "dove dormire Celti'Cimes",
          "festival celtico Savoia",
          "stage musica irlandese Alpi",
        ],
      },
    },
  },
  {
    slug: "randonnees-balisees-albiez",
    stage: "sur-place",
    date: "2026-08-07",
    updated: "2026-12-08",
    image: "activites-ete/03-randonnee.jpg",
    // Trois des six itinéraires (Contamines, la Plaigne, le Chalmieu) se font en
    // raquettes : l'article vaut pour les deux saisons.
    season: null,
    locales: {
      fr: {
        title: "Les 6 randonnées balisées au départ d'Albiez-Montrond",
        description:
          "Croix du Châtel, tour du lac du Mollard, plateau de Montrond, sentier de la Plaigne, tour de la Cochette, tour des Contamines : durées, dénivelés et itinéraires détaillés.",
        metaDescription: "Croix du Châtel, lac du Mollard, plateau de Montrond, la Plaigne, la Cochette, les Contamines : durées, dénivelés et itinéraires des randonnées d'Albiez.",
        excerpt:
          "De 40 minutes à 3h30, six itinéraires balisés au départ du village ou du Mollard — avec le détail des bifurcations.",
        keywords: [
          "randonnée Albiez-Montrond",
          "sentiers balisés Albiez",
          "croix du Châtel",
          "plateau de Montrond randonnée",
          "raquettes Albiez",
        ],
      },
      en: {
        title: "Six waymarked walks starting from Albiez-Montrond",
        description:
          "Croix du Châtel, the Mollard lake loop, the Montrond plateau, the Plaigne trail, the Cochette loop and the Contamines loop: times, height gain and turn-by-turn routes.",
        metaDescription: "Croix du Châtel, the Mollard lake loop, the Montrond plateau, the Plaigne, Cochette and Contamines trails: times, height gain and routes around Albiez.",
        excerpt:
          "From 40 minutes to 3½ hours, six waymarked routes leaving from the village or the Mollard — junction by junction.",
        keywords: [
          "hiking Albiez-Montrond",
          "waymarked trails Albiez",
          "Croix du Châtel walk",
          "Montrond plateau hike",
          "snowshoeing Albiez",
        ],
      },
      de: {
        title: "Die sechs markierten Wanderungen ab Albiez-Montrond",
        description:
          "Croix du Châtel, Rundweg um den Lac du Mollard, Plateau von Montrond, Weg von La Plaigne, Rundweg der Cochette, Rundweg der Contamines: Gehzeiten, Höhenmeter und Wegbeschreibungen.",
        metaDescription: "Croix du Châtel, Rundweg am Lac du Mollard, Plateau von Montrond, La Plaigne, Cochette, Contamines: Gehzeiten, Höhenmeter und Wege rund um Albiez.",
        excerpt:
          "Von 40 Minuten bis 3½ Stunden: sechs markierte Routen ab dem Dorf oder ab Le Mollard – Abzweigung für Abzweigung.",
        keywords: [
          "Wandern Albiez-Montrond",
          "markierte Wanderwege Albiez",
          "Croix du Châtel Wanderung",
          "Plateau Montrond Wanderung",
          "Schneeschuhwandern Albiez",
        ],
      },
      es: {
        title: "Las seis rutas señalizadas que salen de Albiez-Montrond",
        description:
          "Croix du Châtel, vuelta al lac du Mollard, meseta de Montrond, sendero de La Plaigne, vuelta de la Cochette, vuelta de las Contamines: duraciones, desniveles e itinerarios detallados.",
        metaDescription: "Croix du Châtel, vuelta al lago del Mollard, meseta de Montrond, La Plaigne, la Cochette, las Contamines: duraciones, desniveles e itinerarios en Albiez.",
        excerpt:
          "De 40 minutos a 3 h 30, seis itinerarios señalizados desde el pueblo o desde Le Mollard, con el detalle de cada bifurcación.",
        keywords: [
          "senderismo Albiez-Montrond",
          "senderos señalizados Albiez",
          "croix du Châtel ruta",
          "meseta de Montrond senderismo",
          "raquetas de nieve Albiez",
        ],
      },
      it: {
        title: "Le sei escursioni segnalate con partenza da Albiez-Montrond",
        description:
          "Croix du Châtel, giro del lac du Mollard, altopiano di Montrond, sentiero di La Plaigne, giro della Cochette, giro delle Contamines: durate, dislivelli e itinerari dettagliati.",
        metaDescription: "Croix du Châtel, giro del lago del Mollard, altopiano di Montrond, La Plaigne, la Cochette, le Contamines: durate, dislivelli e itinerari ad Albiez.",
        excerpt:
          "Da 40 minuti a 3 ore e mezza, sei itinerari segnalati con partenza dal paese o da Le Mollard, con il dettaglio di ogni bivio.",
        keywords: [
          "escursioni Albiez-Montrond",
          "sentieri segnalati Albiez",
          "croix du Châtel escursione",
          "altopiano di Montrond escursione",
          "ciaspole Albiez",
        ],
      },
    },
  },
  {
    slug: "domaine-skiable-albiez-secteur-mollard",
    stage: "reserver",
    date: "2026-08-07",
    updated: "2026-12-08",
    image: "activites-hiver/_domaine-skiable-vue-aerienne.jpg",
    season: "hiver",
    locales: {
      fr: {
        title: "Skier à Albiez au Mollard : télésièges, téléskis et pistes",
        description:
          `${RESORT.slopesKm} km de pistes, ${RESORT.lifts} remontées, de ${n("fr", RESORT.altitudeMin)} à ${n("fr", RESORT.altitudeMax)} m. Comment attaquer le domaine d'Albiez depuis le Mollard : Échaux, Aplanes, Coucou et Polytre.`,
        metaDescription: `${RESORT.slopesKm} km de pistes, ${RESORT.lifts} remontées, de ${n("fr", RESORT.altitudeMin)} à ${n("fr", RESORT.altitudeMax)} m. Comment attaquer le domaine d'Albiez depuis le Mollard : Échaux, Aplanes, Coucou et Polytre.`,
        excerpt:
          "Le Mollard est le secteur le plus haut de la station. Voici par quelle remontée commencer sa journée selon son niveau.",
        keywords: [
          "domaine skiable Albiez",
          "secteur Mollard Albiez",
          "télésiège des Échaux",
          "pistes Albiez-Montrond",
          "station familiale Maurienne",
        ],
      },
      en: {
        title: "Skiing Albiez from Le Mollard: chairlifts, drag lifts and pistes",
        description:
          `${RESORT.slopesKm} km of pistes and ${RESORT.lifts} lifts between ${n("en", RESORT.altitudeMin)} and ${n("en", RESORT.altitudeMax)} m. How to open your day on the Albiez ski area from the Mollard: Échaux, Aplanes, Coucou and Polytre.`,
        metaDescription: `${RESORT.slopesKm} km of pistes and ${RESORT.lifts} lifts between ${n("en", RESORT.altitudeMin)} and ${n("en", RESORT.altitudeMax)} m. How to open your day on the Albiez ski area from the Mollard: Échaux, Aplanes, Coucou and Polytre.`,
        excerpt:
          "The Mollard is the highest of the resort's sectors. Here is which lift to start with, depending on your level.",
        keywords: [
          "Albiez ski area",
          "Mollard sector Albiez",
          "Échaux chairlift",
          "Albiez-Montrond pistes",
          "family ski resort Maurienne",
        ],
      },
      de: {
        title:
          "Skifahren in Albiez ab Le Mollard: Sessellifte, Schlepper, Pisten",
        description:
          `${RESORT.slopesKm} km Pisten, ${RESORT.lifts} Bergbahnen, von ${n("de", RESORT.altitudeMin)} bis ${n("de", RESORT.altitudeMax)} m. Wie Sie das Skigebiet von Albiez ab Le Mollard angehen: Échaux, Aplanes, Coucou und Polytre.`,
        metaDescription: `${RESORT.slopesKm} km Pisten, ${RESORT.lifts} Bergbahnen, von ${n("de", RESORT.altitudeMin)} bis ${n("de", RESORT.altitudeMax)} m. Wie Sie das Skigebiet von Albiez ab Le Mollard angehen: Échaux, Aplanes, Coucou und Polytre.`,
        excerpt:
          "Le Mollard ist der höchste Sektor des Skigebiets. Hier steht, mit welcher Bahn Sie Ihren Tag beginnen – je nach Niveau.",
        keywords: [
          "Skigebiet Albiez",
          "Sektor Mollard Albiez",
          "Sessellift Les Échaux",
          "Pisten Albiez-Montrond",
          "familiäres Skigebiet Maurienne",
        ],
      },
      es: {
        title:
          "Esquiar en Albiez desde Le Mollard: telesillas, telesquís, pistas",
        description:
          `${RESORT.slopesKm} km de pistas y ${RESORT.lifts} remontes, de ${n("es", RESORT.altitudeMin)} a ${n("es", RESORT.altitudeMax)} m. Cómo atacar el dominio de Albiez desde Le Mollard: Échaux, Aplanes, Coucou y Polytre.`,
        metaDescription: `${RESORT.slopesKm} km de pistas y ${RESORT.lifts} remontes, de ${n("es", RESORT.altitudeMin)} a ${n("es", RESORT.altitudeMax)} m. Cómo atacar el dominio de Albiez desde Le Mollard: Échaux, Aplanes, Coucou y Polytre.`,
        excerpt:
          "Le Mollard es el sector más alto de la estación. Aquí está por qué remonte empezar la jornada según su nivel.",
        keywords: [
          "dominio esquiable Albiez",
          "sector Mollard Albiez",
          "telesilla Les Échaux",
          "pistas Albiez-Montrond",
          "estación familiar Maurienne",
        ],
      },
      it: {
        title:
          "Sciare ad Albiez da Le Mollard: seggiovie, skilift e piste",
        description:
          `${RESORT.slopesKm} km di piste e ${RESORT.lifts} impianti, da ${n("it", RESORT.altitudeMin)} a ${n("it", RESORT.altitudeMax)} m. Come affrontare il comprensorio di Albiez da Le Mollard: Échaux, Aplanes, Coucou e Polytre.`,
        metaDescription: `${RESORT.slopesKm} km di piste e ${RESORT.lifts} impianti, da ${n("it", RESORT.altitudeMin)} a ${n("it", RESORT.altitudeMax)} m. Come affrontare il comprensorio di Albiez da Le Mollard: Échaux, Aplanes, Coucou e Polytre.`,
        excerpt:
          "Le Mollard è il settore più alto della località. Ecco da quale impianto iniziare la giornata in base al proprio livello.",
        keywords: [
          "comprensorio sciistico Albiez",
          "settore Mollard Albiez",
          "seggiovia Les Échaux",
          "piste Albiez-Montrond",
          "località per famiglie Maurienne",
        ],
      },
    },
  },
  {
    slug: "louer-ses-skis-a-albiez",
    stage: "preparer",
    date: "2026-08-07",
    updated: "2026-11-20",
    // Devanture de Sport 2000 Aux Deux Frères, au front de neige du Mollard. Photo du
    // magasin, rapatriée depuis son site plutôt que servie à distance : les couvertures
    // sont mesurées au build par `getPhoto()`, ce qui suppose un fichier local.
    image: "blog/location-ski-sport-2000-aux-deux-freres.jpg",
    season: "hiver",
    locales: {
      fr: {
        title: "Location de ski à Albiez-Montrond : les 4 loueurs",
        description:
          "Sport 2000 Aux Deux Frères, Mustang 1650 Skiset, Mustang 1550 Skimium, Skiset Albiez Sports : où louer ses skis à Albiez, au front de neige du Mollard ou au Chef-lieu, et pourquoi réserver en ligne.",
        metaDescription: "Sport 2000, Mustang 1650 Skiset, Mustang 1550 Skimium, Skiset Albiez Sports : où louer ses skis à Albiez, au Mollard ou au Chef-lieu, et pourquoi réserver.",
        excerpt:
          "Deux loueurs à 250 m du logement, deux au Chef-lieu, et une réduction systématique en réservant avant d'arriver. Notre choix : Sport 2000 Aux Deux Frères.",
        keywords: [
          "location ski Albiez",
          "Skiset Albiez",
          "Sport 2000 Albiez",
          "louer skis Albiez-Montrond",
          "matériel ski front de neige Albiez",
        ],
      },
      en: {
        title: "Ski hire in Albiez-Montrond: the four shops and how to pay less",
        description:
          "Sport 2000 Aux Deux Frères, Mustang 1650 Skiset, Mustang 1550 Skimium, Skiset Albiez Sports: where to hire skis in Albiez, at the foot of the slopes in the Mollard or in the Chef-lieu, and why to book online.",
        metaDescription: "Sport 2000, Mustang 1650 Skiset, Mustang 1550 Skimium, Skiset Albiez Sports: where to hire skis in Albiez, at the Mollard or the Chef-lieu, and why book.",
        excerpt:
          "Two hire shops 250 m from the apartment, two in the Chef-lieu, and a discount every time you book ahead. Our own choice: Sport 2000 Aux Deux Frères.",
        keywords: [
          "ski hire Albiez",
          "Skiset Albiez",
          "Sport 2000 Albiez",
          "rent skis Albiez-Montrond",
          "ski rental Albiez slopes",
        ],
      },
      de: {
        title:
          "Skiverleih in Albiez-Montrond: die 4 Skiverleihe",
        description:
          "Sport 2000 Aux Deux Frères, Mustang 1650 Skiset, Mustang 1550 Skimium, Skiset Albiez Sports: wo Sie in Albiez Ski leihen, am Pistenzugang des Mollard oder im Chef-lieu, und warum Sie online buchen sollten.",
        metaDescription: "Sport 2000, Mustang 1650 Skiset, Mustang 1550 Skimium, Skiset Albiez Sports: wo Sie in Albiez Ski leihen, am Mollard oder im Chef-lieu, und warum online.",
        excerpt:
          "Zwei Verleihe 250 m von der Wohnung, zwei im Chef-lieu, und jedes Mal ein Rabatt, wenn Sie vor der Anreise buchen. Unsere Wahl: Sport 2000 Aux Deux Frères.",
        keywords: [
          "Skiverleih Albiez",
          "Skiset Albiez",
          "Sport 2000 Albiez",
          "Ski leihen Albiez-Montrond",
          "Skiausrüstung Pistenzugang Albiez",
        ],
      },
      es: {
        title:
          "Alquiler de esquís en Albiez-Montrond: las 4 tiendas",
        description:
          "Sport 2000 Aux Deux Frères, Mustang 1650 Skiset, Mustang 1550 Skimium, Skiset Albiez Sports: dónde alquilar los esquís en Albiez, en el acceso a pistas del Mollard o en el Chef-lieu, y por qué reservar en línea.",
        metaDescription: "Sport 2000, Mustang 1650 Skiset, Mustang 1550 Skimium, Skiset Albiez Sports: dónde alquilar esquís en Albiez, en el Mollard o el Chef-lieu, y reservar.",
        excerpt:
          "Dos tiendas a 250 m del alojamiento, dos en el Chef-lieu, y un descuento sistemático si reserva antes de llegar. Nuestra elección: Sport 2000 Aux Deux Frères.",
        keywords: [
          "alquiler esquís Albiez",
          "Skiset Albiez",
          "Sport 2000 Albiez",
          "alquilar esquís Albiez-Montrond",
          "material esquí pistas Albiez",
        ],
      },
      it: {
        title:
          "Noleggio sci ad Albiez-Montrond: i 4 negozi",
        description:
          "Sport 2000 Aux Deux Frères, Mustang 1650 Skiset, Mustang 1550 Skimium, Skiset Albiez Sports: dove noleggiare gli sci ad Albiez, all'accesso alle piste del Mollard o al Chef-lieu, e perché prenotare online.",
        metaDescription: "Sport 2000, Mustang 1650 Skiset, Mustang 1550 Skimium, Skiset Albiez Sports: dove noleggiare gli sci ad Albiez, al Mollard o al Chef-lieu, e prenotare.",
        excerpt:
          "Due noleggi a 250 m dall'alloggio, due al Chef-lieu, e uno sconto sistematico prenotando prima di arrivare. La nostra scelta: Sport 2000 Aux Deux Frères.",
        keywords: [
          "noleggio sci Albiez",
          "Skiset Albiez",
          "Sport 2000 Albiez",
          "noleggiare sci Albiez-Montrond",
          "attrezzatura sci piste Albiez",
        ],
      },
    },
  },
  {
    slug: "cours-de-ski-esf-albiez",
    stage: "preparer",
    date: "2026-08-07",
    updated: "2026-12-06",
    image: "activites-hiver/02-ecole-de-ski-esf.jpg",
    season: "hiver",
    locales: {
      fr: {
        title: "Cours de ski à Albiez-Montrond : ESF et leçons particulières",
        description:
          "Club Piou-Piou dès 3 ans et demi, cours enfants, ados et adultes, cours particuliers, garderie : le fonctionnement de l'ESF d'Albiez-Montrond.",
        metaDescription: "Club Piou-Piou dès 3 ans et demi, cours enfants, ados et adultes, cours particuliers, garderie : le fonctionnement de l'ESF d'Albiez-Montrond.",
        excerpt:
          "Un piège à éviter : l'ESF a deux points de rassemblement. Depuis le Mollard, c'est celui du Mollard qu'il faut choisir à la réservation.",
        keywords: [
          "ESF Albiez",
          "cours de ski Albiez-Montrond",
          "club Piou-Piou Albiez",
          "école de ski Maurienne",
          "garderie ski Albiez",
        ],
      },
      en: {
        title: "Ski school in Albiez-Montrond: ESF and private lessons",
        description:
          "Piou-Piou club from 3½, children's, teens' and adult lessons, private lessons and childcare: how the Albiez-Montrond ski school (ESF) works.",
        metaDescription: "Piou-Piou club from 3½, children's, teens' and adult lessons, private lessons and childcare: how the Albiez-Montrond ski school (ESF) works.",
        excerpt:
          "One trap to avoid: the ski school has two meeting points. From the Mollard, book the Mollard one.",
        keywords: [
          "ESF Albiez",
          "ski lessons Albiez-Montrond",
          "Piou-Piou club Albiez",
          "ski school Maurienne",
          "ski childcare Albiez",
        ],
      },
      de: {
        title:
          "Skischule in Albiez-Montrond: ESF und Privatstunden",
        description:
          "Club Piou-Piou ab 3½ Jahren, Kurse für Kinder, Jugendliche und Erwachsene, Privatstunden, Betreuung: so funktioniert die ESF Albiez-Montrond.",
        metaDescription: "Club Piou-Piou ab 3½ Jahren, Kurse für Kinder, Jugendliche und Erwachsene, Privatstunden, Betreuung: so funktioniert die ESF Albiez-Montrond.",
        excerpt:
          "Eine Falle, die es zu vermeiden gilt: die Skischule hat zwei Treffpunkte. Von Le Mollard aus buchen Sie den von Le Mollard.",
        keywords: [
          "ESF Albiez",
          "Skikurs Albiez-Montrond",
          "Club Piou-Piou Albiez",
          "Skischule Maurienne",
          "Kinderbetreuung Ski Albiez",
        ],
      },
      es: {
        title:
          "Escuela de esquí en Albiez-Montrond: ESF y clases particulares",
        description:
          "Club Piou-Piou desde los 3 años y medio, clases para niños, jóvenes y adultos, clases particulares y guardería: así funciona la ESF de Albiez.",
        metaDescription: "Club Piou-Piou desde los 3 años y medio, clases para niños, jóvenes y adultos, clases particulares y guardería: así funciona la ESF de Albiez.",
        excerpt:
          "Una trampa que evitar: la escuela tiene dos puntos de encuentro. Desde Le Mollard hay que elegir el del Mollard al reservar.",
        keywords: [
          "ESF Albiez",
          "clases de esquí Albiez-Montrond",
          "club Piou-Piou Albiez",
          "escuela de esquí Maurienne",
          "guardería esquí Albiez",
        ],
      },
      it: {
        title:
          "Scuola di sci ad Albiez-Montrond: ESF e lezioni private",
        description:
          "Club Piou-Piou dai 3 anni e mezzo, corsi per bambini, ragazzi e adulti, lezioni private e custodia: come funziona la ESF di Albiez-Montrond.",
        metaDescription: "Club Piou-Piou dai 3 anni e mezzo, corsi per bambini, ragazzi e adulti, lezioni private e custodia: come funziona la ESF di Albiez-Montrond.",
        excerpt:
          "Una trappola da evitare: la scuola ha due punti di ritrovo. Da Le Mollard bisogna scegliere quello del Mollard al momento della prenotazione.",
        keywords: [
          "ESF Albiez",
          "corsi di sci Albiez-Montrond",
          "club Piou-Piou Albiez",
          "scuola di sci Maurienne",
          "custodia bambini sci Albiez",
        ],
      },
    },
  },
  {
    slug: "faire-ses-courses-a-albiez",
    stage: "preparer",
    date: "2026-08-07",
    updated: "2026-11-20",
    image: "blog/faire-ses-courses-a-albiez.jpg",
    season: null,
    locales: {
      fr: {
        title: "Courses à Albiez : supérette, boucherie et livraison",
        description:
          "Sherpa au front de neige, épicerie Sambuis Dufreney et boulangerie au Chef-lieu, Carrefour Market et Lidl à Saint-Jean-de-Maurienne : où faire ses courses et dans quel ordre.",
        metaDescription: "Sherpa au front de neige, épicerie et boulangerie au Chef-lieu, Carrefour Market et Lidl à Saint-Jean-de-Maurienne : où faire ses courses, dans quel ordre.",
        excerpt:
          "La bonne méthode : le gros des courses à Saint-Jean sur la route, les compléments et les produits savoyards au village.",
        keywords: [
          "courses Albiez-Montrond",
          "Sherpa Albiez",
          "épicerie Albiez",
          "supermarché Saint-Jean-de-Maurienne",
          "produits locaux Maurienne",
        ],
      },
      en: {
        title: "Groceries in Albiez: supermarket, butcher's and delivery",
        description:
          "The Sherpa by the slopes, the Sambuis Dufreney grocery and the bakery in the village, Carrefour Market and Lidl in Saint-Jean-de-Maurienne: where to shop, and in which order.",
        metaDescription: "The Sherpa by the slopes, the grocery and bakery in the village, Carrefour Market and Lidl in Saint-Jean-de-Maurienne: where to shop, and in which order.",
        excerpt:
          "The sensible routine: the big shop in Saint-Jean on the way up, top-ups and Savoyard produce in the village.",
        keywords: [
          "food shopping Albiez-Montrond",
          "Sherpa Albiez",
          "Albiez grocery",
          "supermarket Saint-Jean-de-Maurienne",
          "local produce Maurienne",
        ],
      },
      de: {
        title:
          "Einkaufen in Albiez: Supermarkt, Metzgerei und Lieferung",
        description:
          "Der Sherpa am Pistenzugang, der Lebensmittelladen Sambuis Dufreney und die Bäckerei im Dorf, Carrefour Market und Lidl in Saint-Jean-de-Maurienne: wo Sie einkaufen und in welcher Reihenfolge.",
        metaDescription: "Der Sherpa an der Piste, Laden und Bäckerei im Dorf, Carrefour Market und Lidl in Saint-Jean-de-Maurienne: wo Sie einkaufen und in welcher Reihenfolge.",
        excerpt:
          "Die sinnvolle Reihenfolge: der Großeinkauf in Saint-Jean auf dem Weg hinauf, Ergänzungen und savoyische Erzeugnisse im Dorf.",
        keywords: [
          "einkaufen Albiez-Montrond",
          "Sherpa Albiez",
          "Lebensmittelladen Albiez",
          "Supermarkt Saint-Jean-de-Maurienne",
          "regionale Produkte Maurienne",
        ],
      },
      es: {
        title:
          "Compras en Albiez-Montrond: supermercado y entrega a domicilio",
        description:
          "El Sherpa junto a las pistas, la tienda Sambuis Dufreney y la panadería del pueblo, Carrefour Market y Lidl en Saint-Jean-de-Maurienne: dónde hacer la compra y en qué orden.",
        metaDescription: "El Sherpa junto a las pistas, la tienda y la panadería del pueblo, Carrefour Market y Lidl en Saint-Jean-de-Maurienne: dónde comprar y en qué orden.",
        excerpt:
          "El método razonable: la compra grande en Saint-Jean de camino, los complementos y los productos saboyanos en el pueblo.",
        keywords: [
          "compra Albiez-Montrond",
          "Sherpa Albiez",
          "tienda de alimentación Albiez",
          "supermercado Saint-Jean-de-Maurienne",
          "productos locales Maurienne",
        ],
      },
      it: {
        title:
          "Spesa ad Albiez-Montrond: supermercato, macelleria, consegna",
        description:
          "Lo Sherpa all'accesso alle piste, l'alimentari Sambuis Dufreney e il panificio in paese, Carrefour Market e Lidl a Saint-Jean-de-Maurienne: dove fare la spesa e in quale ordine.",
        metaDescription: "Lo Sherpa sulle piste, alimentari e panificio in paese, Carrefour Market e Lidl a Saint-Jean-de-Maurienne: dove fare la spesa e in quale ordine.",
        excerpt:
          "Il metodo giusto: la spesa grossa a Saint-Jean lungo la strada, le integrazioni e i prodotti savoiardi in paese.",
        keywords: [
          "spesa Albiez-Montrond",
          "Sherpa Albiez",
          "alimentari Albiez",
          "supermercato Saint-Jean-de-Maurienne",
          "prodotti locali Maurienne",
        ],
      },
    },
  },
  {
    slug: "boulangerie-moulin-valentin-albiez",
    stage: "sur-place",
    date: "2026-08-07",
    updated: "2026-12-06",
    image: "blog/boulangerie-moulin-valentin-albiez.jpg",
    season: null,
    locales: {
      fr: {
        title: "Le Moulin Valentin, la boulangerie d'Albiez-Montrond",
        description:
          "Pains, viennoiseries, pâté croûte, pain yéti et tartelettes : la boulangerie du Chef-lieu d'Albiez-Montrond, dont l'histoire remonte à 1694. Adresse, téléphone et horaires.",
        metaDescription: "Pains, viennoiseries, pâté croûte, pain yéti : la boulangerie du Chef-lieu d'Albiez-Montrond, dont l'histoire remonte à 1694. Adresse et horaires.",
        excerpt:
          "Une boulangerie dont l'histoire commence en 1694 — et un « pain yéti » lardons-fromage qui règle la question du pique-nique.",
        keywords: [
          "boulangerie Albiez-Montrond",
          "Moulin Valentin Albiez",
          "pain Albiez",
          "pique-nique Maurienne",
          "pâté croûte Savoie",
        ],
      },
      en: {
        title: "Le Moulin Valentin, the bakery of Albiez-Montrond",
        description:
          "Bread, pastries, pâté en croûte, the 'pain yéti' and almond tarts: the bakery in the village of Albiez-Montrond, whose story goes back to 1694. Address, phone and opening hours.",
        metaDescription: "Bread, pastries, pâté en croûte and the 'pain yéti': the village bakery of Albiez-Montrond, whose story goes back to 1694. Address, phone and hours.",
        excerpt:
          "A bakery whose story starts in 1694 — and a bacon-and-cheese 'pain yéti' that settles the picnic question.",
        keywords: [
          "bakery Albiez-Montrond",
          "Moulin Valentin Albiez",
          "bread Albiez",
          "picnic Maurienne",
          "Savoyard bakery",
        ],
      },
      de: {
        title: "Le Moulin Valentin, die Bäckerei von Albiez-Montrond",
        description:
          "Brot, Gebäck, Pastete im Teigmantel, das „pain yéti“ und Mandeltörtchen: die Bäckerei im Dorfkern von Albiez-Montrond, deren Geschichte bis 1694 zurückreicht. Adresse, Telefon und Öffnungszeiten.",
        metaDescription: "Brot, Gebäck, Pastete und das „pain yéti“: die Bäckerei im Dorfkern von Albiez-Montrond, deren Geschichte bis 1694 zurückreicht. Adresse und Zeiten.",
        excerpt:
          "Eine Bäckerei, deren Geschichte 1694 beginnt – und ein „pain yéti“ mit Speck und Käse, das die Picknickfrage erledigt.",
        keywords: [
          "Bäckerei Albiez-Montrond",
          "Moulin Valentin Albiez",
          "Brot Albiez",
          "Picknick Maurienne",
          "savoyische Bäckerei",
        ],
      },
      es: {
        title: "Le Moulin Valentin, la panadería de Albiez-Montrond",
        description:
          "Panes, bollería, pâté en croûte, el «pain yéti» y tartaletas de almendra: la panadería del centro de Albiez-Montrond, cuya historia se remonta a 1694. Dirección, teléfono y horarios.",
        metaDescription: "Panes, bollería, pâté en croûte y el «pain yéti»: la panadería del centro de Albiez-Montrond, con historia desde 1694. Dirección, teléfono y horarios.",
        excerpt:
          "Una panadería cuya historia empieza en 1694, y un «pain yéti» de panceta y queso que resuelve la cuestión del picnic.",
        keywords: [
          "panadería Albiez-Montrond",
          "Moulin Valentin Albiez",
          "pan Albiez",
          "picnic Maurienne",
          "panadería saboyana",
        ],
      },
      it: {
        title: "Le Moulin Valentin, il panificio di Albiez-Montrond",
        description:
          "Pane, viennoiserie, pâté en croûte, il «pain yéti» e crostatine alle mandorle: il panificio del centro di Albiez-Montrond, la cui storia risale al 1694. Indirizzo, telefono e orari.",
        metaDescription: "Pane, viennoiserie, pâté en croûte e il «pain yéti»: il panificio del centro di Albiez-Montrond, la cui storia risale al 1694. Indirizzo, telefono e orari.",
        excerpt:
          "Un panificio la cui storia inizia nel 1694, e un «pain yéti» con pancetta e formaggio che risolve la questione del picnic.",
        keywords: [
          "panificio Albiez-Montrond",
          "Moulin Valentin Albiez",
          "pane Albiez",
          "picnic Maurienne",
          "panificio savoiardo",
        ],
      },
    },
  },
  {
    slug: "fromagerie-cooperative-beaufort-des-arves",
    stage: "sur-place",
    date: "2026-08-07",
    updated: "2026-12-06",
    image: "blog/fromagerie-cooperative-beaufort-des-arves.jpg",
    season: null,
    locales: {
      fr: {
        title: "Le Beaufort des Arves : la coopérative où acheter son fromage",
        description:
          "Beaufort AOP au lait cru d'alpages jusqu'à 2 500 m, affiné 6 à 12 mois, raclette de Savoie IGP, fondue râpée : la Fromagerie Coopérative de la vallée des Arves et sa boutique d'Albiez-Montrond.",
        metaDescription: "Beaufort AOP au lait cru d'alpage, raclette de Savoie IGP, fondue râpée : la Fromagerie Coopérative de la vallée des Arves et sa boutique à Albiez.",
        excerpt:
          "Beaufort d'été ou d'hiver, ce n'est pas le même fromage. Une boutique à Albiez-Montrond, et une raclette qui vous attend à l'appartement.",
        keywords: [
          "Beaufort des Arves",
          "fromagerie coopérative Saint-Sorlin-d'Arves",
          "Beaufort AOP Maurienne",
          "fromage Albiez-Montrond",
          "raclette de Savoie IGP",
        ],
      },
      en: {
        title: "Beaufort des Arves: the cooperative dairy to stock up on cheese",
        description:
          "Beaufort AOP made from raw milk off pastures up to 2,500 m and matured 6 to 12 months, Raclette de Savoie IGP, ready-grated fondue: the Arves valley cooperative and its Albiez-Montrond shop.",
        metaDescription: "Raw-milk Beaufort AOP from mountain pastures, Raclette de Savoie IGP, grated fondue: the Arves valley cooperative and its shop in Albiez-Montrond.",
        excerpt:
          "Summer or winter Beaufort is not the same cheese. A shop in Albiez-Montrond, and a raclette grill waiting in the apartment.",
        keywords: [
          "Beaufort des Arves",
          "cooperative dairy Saint-Sorlin-d'Arves",
          "Beaufort AOP Maurienne",
          "cheese Albiez-Montrond",
          "Raclette de Savoie IGP",
        ],
      },
      de: {
        title: "Beaufort des Arves: die Sennereigenossenschaft für den Käsevorrat",
        description:
          "Beaufort AOP aus Rohmilch von Almen bis 2.500 m, 6 bis 12 Monate gereift, Raclette de Savoie IGP, fertig geriebenes Fondue: die Genossenschaftssennerei des Arves-Tals und ihr Laden in Albiez-Montrond.",
        metaDescription: "Beaufort AOP aus Almrohmilch, Raclette de Savoie IGP, geriebenes Fondue: die Genossenschaftssennerei des Arves-Tals und ihr Laden in Albiez-Montrond.",
        excerpt:
          "Sommer- und Winter-Beaufort sind nicht derselbe Käse. Ein Laden in Albiez-Montrond – und ein Raclette-Gerät, das in der Wohnung wartet.",
        keywords: [
          "Beaufort des Arves",
          "Sennerei Saint-Sorlin-d'Arves",
          "Beaufort AOP Maurienne",
          "Käse Albiez-Montrond",
          "Raclette de Savoie IGP",
        ],
      },
      es: {
        title: "El Beaufort des Arves: la cooperativa donde abastecerse de queso",
        description:
          "Beaufort AOP de leche cruda de pastos hasta 2500 m, curado de 6 a 12 meses, raclette de Savoie IGP, fondue ya rallada: la quesería cooperativa del valle de los Arves y su tienda de Albiez-Montrond.",
        metaDescription: "Beaufort AOP de leche cruda de alpage, raclette de Savoie IGP, fondue rallada: la quesería cooperativa del valle de los Arves y su tienda de Albiez.",
        excerpt:
          "El Beaufort de verano y el de invierno no son el mismo queso. Una tienda en Albiez-Montrond, y una raclette esperando en el apartamento.",
        keywords: [
          "Beaufort des Arves",
          "quesería cooperativa Saint-Sorlin-d'Arves",
          "Beaufort AOP Maurienne",
          "queso Albiez-Montrond",
          "raclette de Savoie IGP",
        ],
      },
      it: {
        title: "Il Beaufort des Arves: la cooperativa dove comprare il formaggio",
        description:
          "Beaufort AOP di latte crudo di alpeggi fino a 2500 m, stagionato da 6 a 12 mesi, raclette de Savoie IGP, fonduta già grattugiata: il caseificio cooperativo della valle degli Arves e il suo negozio ad Albiez-Montrond.",
        metaDescription: "Beaufort AOP di latte crudo d'alpeggio, raclette de Savoie IGP, fonduta grattugiata: il caseificio cooperativo della valle degli Arves ad Albiez-Montrond.",
        excerpt:
          "Il Beaufort d'estate e quello d'inverno non sono lo stesso formaggio. Un negozio ad Albiez-Montrond, e una raclette che vi attende in appartamento.",
        keywords: [
          "Beaufort des Arves",
          "caseificio cooperativo Saint-Sorlin-d'Arves",
          "Beaufort AOP Maurienne",
          "formaggio Albiez-Montrond",
          "raclette de Savoie IGP",
        ],
      },
    },
  },
  {
    slug: "albiez-en-famille",
    stage: "reserver",
    date: "2026-08-07",
    updated: "2026-12-06",
    image: "activites-ete/90-aire-de-jeux-mollard-paysage.jpg",
    season: null,
    locales: {
      fr: {
        title: "Albiez-Montrond en famille : garderies, luge, baignade",
        description:
          "Club Piou-Piou, centre de loisirs Le Petit Montagnard, halte-garderie Le Chat Perché, piste de luge du Mollard, baignade surveillée : ce qui rend Albiez praticable avec des enfants.",
        metaDescription: "Club Piou-Piou, centre de loisirs, halte-garderie Le Chat Perché, piste de luge du Mollard, baignade surveillée : Albiez avec des enfants, en pratique.",
        excerpt:
          "Deux modes de garde, une piste de luge à côté de la résidence et un plan d'eau surveillé l'été : le détail de ce qui existe vraiment.",
        keywords: [
          "Albiez en famille",
          "garderie Albiez-Montrond",
          "Le Petit Montagnard Albiez",
          "luge Albiez",
          "station familiale Savoie",
        ],
      },
      en: {
        title: "Albiez-Montrond with kids: ski kindergarten and childcare",
        description:
          "The Piou-Piou club, the Petit Montagnard holiday club, the Chat Perché day nursery, the Mollard sledging run and supervised swimming: what makes Albiez workable with children.",
        metaDescription: "The Piou-Piou club, a holiday club, the Chat Perché day nursery, the Mollard sledging run and supervised swimming: Albiez with children, in practice.",
        excerpt:
          "Two childcare options, a sledging run next to the residence and a supervised lake in summer — here is what actually exists.",
        keywords: [
          "Albiez with kids",
          "childcare Albiez-Montrond",
          "Petit Montagnard Albiez",
          "sledging Albiez",
          "family resort Savoie",
        ],
      },
      de: {
        title:
          "Albiez-Montrond mit Kindern: Betreuung, Rodeln, Baden",
        description:
          "Club Piou-Piou, Ferienclub Le Petit Montagnard, Kinderkrippe Le Chat Perché, Rodelbahn am Mollard, bewachter Badebetrieb: was Albiez mit Kindern praktikabel macht.",
        metaDescription: "Club Piou-Piou, Ferienclub, Kinderkrippe Le Chat Perché, Rodelbahn am Mollard, bewachter Badebetrieb: was Albiez mit Kindern praktikabel macht.",
        excerpt:
          "Zwei Betreuungsmöglichkeiten, eine Rodelbahn neben der Residenz und im Sommer ein bewachter See – hier steht, was es wirklich gibt.",
        keywords: [
          "Albiez mit Kindern",
          "Kinderbetreuung Albiez-Montrond",
          "Le Petit Montagnard Albiez",
          "Rodeln Albiez",
          "familienfreundliches Skigebiet Savoyen",
        ],
      },
      es: {
        title:
          "Albiez-Montrond en familia: guarderías, trineo y baño",
        description:
          "Club Piou-Piou, centro de ocio Le Petit Montagnard, guardería Le Chat Perché, pista de trineos del Mollard, baño vigilado: lo que hace Albiez practicable con niños.",
        metaDescription: "Club Piou-Piou, centro de ocio, guardería Le Chat Perché, pista de trineos del Mollard y baño vigilado: lo que hace Albiez practicable con niños.",
        excerpt:
          "Dos opciones de cuidado, una pista de trineos junto a la residencia y un lago vigilado en verano: el detalle de lo que existe de verdad.",
        keywords: [
          "Albiez en familia",
          "guardería Albiez-Montrond",
          "Le Petit Montagnard Albiez",
          "trineo Albiez",
          "estación familiar Saboya",
        ],
      },
      it: {
        title:
          "Albiez-Montrond in famiglia: asilo sulla neve, slittino, bagno",
        description:
          "Club Piou-Piou, centro ricreativo Le Petit Montagnard, asilo nido Le Chat Perché, pista da slittino del Mollard, balneazione sorvegliata: ciò che rende Albiez praticabile con i bambini.",
        metaDescription: "Club Piou-Piou, centro ricreativo, asilo nido Le Chat Perché, pista da slittino del Mollard, balneazione sorvegliata: Albiez con i bambini, in pratica.",
        excerpt:
          "Due modalità di custodia, una pista da slittino accanto alla residenza e uno specchio d'acqua sorvegliato d'estate: il dettaglio di ciò che esiste davvero.",
        keywords: [
          "Albiez in famiglia",
          "custodia bambini Albiez-Montrond",
          "Le Petit Montagnard Albiez",
          "slittino Albiez",
          "località per famiglie Savoia",
        ],
      },
    },
  },
  {
    slug: "aiguilles-arves",
    stage: "reserver",
    date: "2026-08-07",
    updated: "2026-11-14",
    image: "activites-ete/98-albiez-ete-4.jpg",
    season: null,
    locales: {
      fr: {
        title: "Les Aiguilles d'Arves, la trilogie qu'on voit depuis le balcon",
        description:
          "3 514 mètres, une première ascension en 1878, une promenade accessible aux poussettes et une montée sportive à la Basse du Gerbier : tout sur l'emblème de la Maurienne.",
        metaDescription: "3 514 mètres, première ascension en 1878, une promenade accessible aux poussettes et une montée sportive à la Basse du Gerbier : l'emblème de la Maurienne.",
        excerpt:
          "« La plus belle trilogie des Alpes », disait Coolidge. Deux façons d'aller les voir de plus près, l'une très facile, l'autre non.",
        keywords: [
          "Aiguilles d'Arves",
          "randonnée Aiguilles d'Arves",
          "Basse du Gerbier",
          "Promenade Savoyarde de Découverte",
          "Maurienne panorama",
        ],
      },
      en: {
        title: "The Aiguilles d'Arves, the trio you see from the balcony",
        description:
          "3,514 metres, a first ascent in 1878, a pushchair-friendly promenade and a demanding climb to the Basse du Gerbier: everything about the emblem of the Maurienne valley.",
        metaDescription: "3,514 metres, first climbed in 1878, a pushchair-friendly walk and a demanding climb to the Basse du Gerbier: all about the emblem of the Maurienne.",
        excerpt:
          "\"The finest trio in the Alps\", said Coolidge. Two ways to get closer to them — one very easy, one not.",
        keywords: [
          "Aiguilles d'Arves",
          "Aiguilles d'Arves hike",
          "Basse du Gerbier",
          "Savoyard discovery walk",
          "Maurienne viewpoint",
        ],
      },
      de: {
        title: "Die Aiguilles d'Arves, das Dreigestirn vom Balkon aus",
        description:
          "3.514 Meter, Erstbesteigung 1878, ein kinderwagentauglicher Spazierweg und ein sportlicher Aufstieg zur Basse du Gerbier: alles über das Wahrzeichen der Maurienne.",
        metaDescription: "3.514 Meter, Erstbesteigung 1878, ein kinderwagentauglicher Weg und ein sportlicher Aufstieg zur Basse du Gerbier: das Wahrzeichen der Maurienne.",
        excerpt:
          "„Das schönste Dreigestirn der Alpen“, sagte Coolidge. Zwei Wege, um näher heranzukommen – einer sehr leicht, einer nicht.",
        keywords: [
          "Aiguilles d'Arves",
          "Wanderung Aiguilles d'Arves",
          "Basse du Gerbier",
          "savoyischer Entdeckungsweg",
          "Aussichtspunkt Maurienne",
        ],
      },
      es: {
        title: "Las Aiguilles d'Arves, la trilogía que se ve desde el balcón",
        description:
          "3514 metros, una primera ascensión en 1878, un paseo accesible con carrito y una subida deportiva a la Basse du Gerbier: todo sobre el emblema de la Maurienne.",
        metaDescription: "3514 metros, primera ascensión en 1878, un paseo apto para carritos y una subida deportiva a la Basse du Gerbier: todo sobre el emblema de la Maurienne.",
        excerpt:
          "«La trilogía más bella de los Alpes», decía Coolidge. Dos formas de acercarse a ellas, una muy fácil y otra no.",
        keywords: [
          "Aiguilles d'Arves",
          "ruta Aiguilles d'Arves",
          "Basse du Gerbier",
          "paseo saboyano de descubrimiento",
          "mirador Maurienne",
        ],
      },
      it: {
        title: "Le Aiguilles d'Arves, la trilogia che si vede dal balcone",
        description:
          "3514 metri, una prima ascensione nel 1878, una passeggiata accessibile ai passeggini e una salita sportiva alla Basse du Gerbier: tutto sull'emblema della Maurienne.",
        metaDescription: "3514 metri, prima ascensione nel 1878, una passeggiata per passeggini e una salita sportiva alla Basse du Gerbier: tutto sull'emblema della Maurienne.",
        excerpt:
          "«La più bella trilogia delle Alpi», diceva Coolidge. Due modi per vederle da vicino, uno molto facile e uno no.",
        keywords: [
          "Aiguilles d'Arves",
          "escursione Aiguilles d'Arves",
          "Basse du Gerbier",
          "passeggiata savoiarda di scoperta",
          "panorama Maurienne",
        ],
      },
    },
  },
  {
    slug: "col-du-mollard-velo",
    stage: "sur-place",
    date: "2026-08-07",
    updated: "2026-12-06",
    image: "blog/col-du-mollard-velo.jpg",
    season: "ete",
    locales: {
      fr: {
        title: "Col du Mollard à vélo : trois montées et le tour Arvan-Villards",
        description:
          "1 638 m d'altitude, passage du Tour de France en 2006 et 2011 : la montée chronométrée depuis Saint-Jean, la boucle panoramique, la variante par Albiez-le-Jeune et le tour des trois cols.",
        metaDescription: "1 638 m, Tour de France en 2006 et 2011 : la montée chronométrée depuis Saint-Jean, la boucle panoramique, la variante par Albiez-le-Jeune, les trois cols.",
        excerpt:
          "Un col du Tour de France dont le sommet est notre village. Trois façons de le monter, et une boucle qui enchaîne Glandon, Croix de Fer et Mollard.",
        keywords: [
          "col du Mollard vélo",
          "col du Mollard Tour de France",
          "cyclisme Maurienne",
          "tour Arvan-Villards",
          "Croix de Fer Glandon Mollard",
        ],
      },
      en: {
        title: "Col du Mollard by bike: three climbs and the Arvan-Villards loop",
        description:
          "1,638 m high and used by the Tour de France in 2006 and 2011: the timed climb from Saint-Jean, the panoramic loop, the Albiez-le-Jeune variant and the three-col circuit.",
        metaDescription: "1,638 m, Tour de France in 2006 and 2011: the timed climb from Saint-Jean, the panoramic loop, the Albiez-le-Jeune variant and the three-col circuit.",
        excerpt:
          "A Tour de France col whose summit is our village. Three ways up, plus a loop linking the Glandon, the Croix de Fer and the Mollard.",
        keywords: [
          "Col du Mollard cycling",
          "Col du Mollard Tour de France",
          "cycling Maurienne",
          "Arvan-Villards loop",
          "Croix de Fer Glandon Mollard",
        ],
      },
      de: {
        title:
          "Col du Mollard per Rad: drei Auffahrten und Runde Arvan-Villards",
        description:
          "1.638 m hoch, 2006 und 2011 von der Tour de France befahren: die gemessene Auffahrt von Saint-Jean, die Panoramarunde, die Variante über Albiez-le-Jeune und die Drei-Pässe-Runde.",
        metaDescription: "1.638 m, Tour de France 2006 und 2011: die gemessene Auffahrt von Saint-Jean, die Panoramarunde, die Variante über Albiez-le-Jeune und drei Pässe.",
        excerpt:
          "Ein Tour-de-France-Pass, dessen Scheitelpunkt unser Dorf ist. Drei Wege hinauf und eine Runde, die Glandon, Croix de Fer und Mollard verbindet.",
        keywords: [
          "Col du Mollard Rennrad",
          "Col du Mollard Tour de France",
          "Radfahren Maurienne",
          "Runde Arvan-Villards",
          "Croix de Fer Glandon Mollard",
        ],
      },
      es: {
        title:
          "Col du Mollard en bici: tres subidas y la vuelta Arvan-Villards",
        description:
          "1638 m de altitud, paso del Tour de Francia en 2006 y 2011: la subida cronometrada desde Saint-Jean, la vuelta panorámica, la variante por Albiez-le-Jeune y la ruta de los tres puertos.",
        metaDescription: "1638 m, Tour de Francia en 2006 y 2011: la subida cronometrada desde Saint-Jean, la vuelta panorámica, la variante por Albiez-le-Jeune y los tres puertos.",
        excerpt:
          "Un puerto del Tour de Francia cuya cima es nuestro pueblo. Tres formas de subirlo, y una vuelta que enlaza Glandon, Croix de Fer y Mollard.",
        keywords: [
          "col du Mollard ciclismo",
          "col du Mollard Tour de Francia",
          "ciclismo Maurienne",
          "vuelta Arvan-Villards",
          "Croix de Fer Glandon Mollard",
        ],
      },
      it: {
        title:
          "Il col du Mollard in bici: tre salite e il giro Arvan-Villards",
        description:
          "1638 m di quota, passaggio del Tour de France nel 2006 e nel 2011: la salita cronometrata da Saint-Jean, il giro panoramico, la variante per Albiez-le-Jeune e il giro dei tre colli.",
        metaDescription: "1638 m, Tour de France nel 2006 e nel 2011: la salita cronometrata da Saint-Jean, il giro panoramico, la variante per Albiez-le-Jeune e i tre colli.",
        excerpt:
          "Un colle del Tour de France la cui cima è il nostro paese. Tre modi per salirlo, e un giro che collega Glandon, Croix de Fer e Mollard.",
        keywords: [
          "col du Mollard bici",
          "col du Mollard Tour de France",
          "ciclismo Maurienne",
          "giro Arvan-Villards",
          "Croix de Fer Glandon Mollard",
        ],
      },
    },
  },
  {
    slug: "chiens-de-traineau-albiez",
    stage: "sur-place",
    date: "2026-08-07",
    updated: "2026-12-06",
    image: "blog/chiens-de-traineau-albiez.jpg",
    season: "hiver",
    locales: {
      fr: {
        title: "Chiens de traîneau près d'Albiez : La Toussuire, à 45 min",
        description:
          "Pas de chiens de traîneau à Albiez : White Forest part de La Toussuire, à 45 min. Balade de 30 min, 160 € le traîneau, du 12/12 au 09/04.",
        metaDescription: "Pas de chiens de traîneau à Albiez : White Forest part de La Toussuire, à 45 min. Balade de 30 min, 160 € le traîneau, du 12/12 au 09/04.",
        excerpt:
          "L'activité n'existe plus au Chef-lieu : on la fait à La Toussuire, avec White Forest. 160 € le traîneau pour deux, à réserver en ligne avant de monter.",
        keywords: [
          "chiens de traîneau Albiez",
          "chiens de traîneau La Toussuire",
          "White Forest musher",
          "traîneau à chiens Maurienne",
          "activité hiver Albiez-Montrond",
        ],
      },
      en: {
        title: "Dog sledding near Albiez: La Toussuire, 45 min away",
        description:
          "No dog sledding in Albiez: White Forest sets off from La Toussuire, 45 min away. A 30-minute ride, €160 per sled, from 12 December to 9 April.",
        metaDescription: "No dog sledding in Albiez: White Forest sets off from La Toussuire, 45 min away. A 30-minute ride, €160 per sled, from 12 December to 9 April.",
        excerpt:
          "The activity no longer runs from the Chef-lieu: you do it at La Toussuire, with White Forest. €160 per sled for two, to book online before you head up.",
        keywords: [
          "dog sledding Albiez",
          "dog sledding La Toussuire",
          "White Forest musher",
          "dog sledding Maurienne",
          "winter activity Albiez-Montrond",
        ],
      },
      de: {
        title: "Hundeschlitten bei Albiez: La Toussuire, 45 Min. entfernt",
        description:
          "Keine Hundeschlitten in Albiez: White Forest startet in La Toussuire, 45 Min. entfernt. Fahrt von 30 Min., 160 € pro Schlitten, 12.12. bis 09.04.",
        metaDescription: "Keine Hundeschlitten in Albiez: White Forest startet in La Toussuire, 45 Min. entfernt. Fahrt von 30 Min., 160 € pro Schlitten, 12.12. bis 09.04.",
        excerpt:
          "Im Chef-lieu gibt es das Angebot nicht mehr: Man fährt nach La Toussuire, zu White Forest. 160 € pro Schlitten für zwei, online buchen, bevor Sie anreisen.",
        keywords: [
          "Hundeschlitten Albiez",
          "Hundeschlitten La Toussuire",
          "White Forest Musher",
          "Schlittenhunde Maurienne",
          "Winteraktivität Albiez-Montrond",
        ],
      },
      es: {
        title: "Trineos con perros cerca de Albiez: La Toussuire, a 45 min",
        description:
          "No hay trineos con perros en Albiez: White Forest sale de La Toussuire, a 45 min. Paseo de 30 min, 160 € por trineo, del 12/12 al 09/04.",
        metaDescription: "No hay trineos con perros en Albiez: White Forest sale de La Toussuire, a 45 min. Paseo de 30 min, 160 € por trineo, del 12/12 al 09/04.",
        excerpt:
          "La actividad ya no se ofrece en el Chef-lieu: se hace en La Toussuire, con White Forest. 160 € el trineo para dos, reserva en línea antes de subir.",
        keywords: [
          "trineo con perros Albiez",
          "trineo con perros La Toussuire",
          "White Forest musher",
          "mushing Maurienne",
          "actividad invierno Albiez-Montrond",
        ],
      },
      it: {
        title: "Cani da slitta vicino ad Albiez: La Toussuire, a 45 minuti",
        description:
          "Niente cani da slitta ad Albiez: White Forest parte da La Toussuire, a 45 minuti. Giro di 30 minuti, 160 € a slitta, dal 12/12 al 09/04.",
        metaDescription: "Niente cani da slitta ad Albiez: White Forest parte da La Toussuire, a 45 minuti. Giro di 30 minuti, 160 € a slitta, dal 12/12 al 09/04.",
        excerpt:
          "L'attività non c'è più al Chef-lieu: si fa a La Toussuire, con White Forest. 160 € a slitta per due, da prenotare online prima di salire.",
        keywords: [
          "cani da slitta Albiez",
          "cani da slitta La Toussuire",
          "White Forest musher",
          "sleddog Maurienne",
          "attività inverno Albiez-Montrond",
        ],
      },
    },
  },
  {
    slug: "albiez-c-show",
    stage: "sur-place",
    date: "2026-08-07",
    updated: "2026-12-06",
    image: "blog/albiez-c-show-descente-aux-flambeaux.jpg",
    season: "hiver",
    locales: {
      fr: {
        title: "L'Albiez C'Show, le mardi soir sur le front de neige du Mollard",
        description:
          "Descente aux flambeaux encadrée par l'ESF, démonstration de dameuses, show des moniteurs, feu d'artifice et vin chaud : le rendez-vous des vacances scolaires à Albiez-Montrond.",
        metaDescription: "Descente aux flambeaux avec l'ESF, démonstration de dameuses, show des moniteurs, feu d'artifice et vin chaud : la soirée des vacances à Albiez-Montrond.",
        excerpt:
          "Ça se passe sur le front de neige du Mollard, à 250 m du logement — et les enfants dès le niveau flocon peuvent descendre aux flambeaux.",
        keywords: [
          "Albiez C'Show",
          "descente aux flambeaux Albiez",
          "animation station Albiez-Montrond",
          "feu d'artifice Albiez",
          "soirée ESF Maurienne",
        ],
      },
      en: {
        title: "The Albiez C'Show, Tuesday night on the Mollard snow front",
        description:
          "A torchlit descent run by the ski school, a piste-basher demonstration, an instructors' show, fireworks and mulled wine: the school-holiday highlight of Albiez-Montrond.",
        metaDescription: "A torchlit descent with the ski school, a piste-basher demo, an instructors' show, fireworks and mulled wine: the school-holiday night in Albiez-Montrond.",
        excerpt:
          "It happens on the Mollard snow front, 250 m from the apartment — and children from 'flocon' level up can join the torchlit descent.",
        keywords: [
          "Albiez C'Show",
          "torchlit descent Albiez",
          "Albiez-Montrond resort event",
          "fireworks Albiez",
          "ski school evening Maurienne",
        ],
      },
      de: {
        title: "Die Albiez C'Show, Dienstagabend am Pistenzugang von Le Mollard",
        description:
          "Fackelabfahrt unter Leitung der Skischule, Vorführung der Pistenraupen, Show der Skilehrer, Feuerwerk und Glühwein: der Höhepunkt der Schulferien in Albiez-Montrond.",
        metaDescription: "Fackelabfahrt mit der Skischule, Pistenraupen-Vorführung, Skilehrer-Show, Feuerwerk und Glühwein: der Abend der Schulferien in Albiez-Montrond.",
        excerpt:
          "Es findet am Pistenzugang von Le Mollard statt, 250 m von der Wohnung – und Kinder ab dem Niveau „flocon“ dürfen bei der Fackelabfahrt mit.",
        keywords: [
          "Albiez C'Show",
          "Fackelabfahrt Albiez",
          "Veranstaltung Skigebiet Albiez-Montrond",
          "Feuerwerk Albiez",
          "Skischulabend Maurienne",
        ],
      },
      es: {
        title: "Albiez C'Show: la fiesta del martes a pie de pista del Mollard",
        description:
          "Bajada de antorchas dirigida por la escuela de esquí, demostración de máquinas pisanieves, espectáculo de los monitores, fuegos artificiales y vino caliente: la cita de las vacaciones escolares en Albiez-Montrond.",
        metaDescription: "Bajada de antorchas con la escuela de esquí, pisanieves, espectáculo de monitores, fuegos artificiales y vino caliente: la cita de vacaciones en Albiez.",
        excerpt:
          "Ocurre en el acceso a pistas del Mollard, a 250 m del alojamiento, y los niños desde el nivel «flocon» pueden bajar con antorchas.",
        keywords: [
          "Albiez C'Show",
          "bajada de antorchas Albiez",
          "animación estación Albiez-Montrond",
          "fuegos artificiales Albiez",
          "fiesta escuela de esquí Maurienne",
        ],
      },
      it: {
        title: "Albiez C'Show: il martedì sera ai piedi delle piste del Mollard",
        description:
          "Fiaccolata guidata dalla scuola di sci, dimostrazione dei gatti delle nevi, spettacolo dei maestri, fuochi d'artificio e vin brulé: l'appuntamento delle vacanze scolastiche ad Albiez-Montrond.",
        metaDescription: "Fiaccolata con la scuola di sci, gatti delle nevi, spettacolo dei maestri, fuochi d'artificio e vin brulé: l'appuntamento delle vacanze ad Albiez-Montrond.",
        excerpt:
          "Si svolge all'accesso alle piste del Mollard, a 250 m dall'alloggio, e i bambini dal livello «flocon» possono scendere con le fiaccole.",
        keywords: [
          "Albiez C'Show",
          "fiaccolata Albiez",
          "animazione località Albiez-Montrond",
          "fuochi d'artificio Albiez",
          "serata scuola di sci Maurienne",
        ],
      },
    },
  },
  {
    slug: "lac-du-mollard-baignade",
    stage: "sur-place",
    date: "2026-08-07",
    updated: "2026-12-08",
    image: "activites-ete/01-lac-baignade.jpg",
    season: "ete",
    locales: {
      fr: {
        title: "Lac du Mollard à Albiez : baignade surveillée et base de loisirs",
        description:
          "À 350 m du logement, le plan d'eau du Mollard sert de réserve pour la neige de culture l'hiver et de base de baignade l'été, surveillée du 1er juillet au 31 août de 12 h à 18 h.",
        metaDescription: "À 350 m du logement, le plan d'eau du Mollard : réserve de neige de culture l'hiver, baignade surveillée l'été du 1er juillet au 31 août, de 12 h à 18 h.",
        excerpt:
          "Pataugeoire, structure gonflable, pétanque, volley et tables de pique-nique — le tout à trois minutes à pied.",
        keywords: [
          "lac du Mollard Albiez",
          "baignade Albiez-Montrond",
          "plan d'eau Savoie",
          "base de loisirs Albiez",
          "lac Savard",
        ],
      },
      en: {
        title: "Lac du Mollard in Albiez: supervised swimming and leisure area",
        description:
          "350 m from the apartment, the Mollard lake stores water for snowmaking in winter and becomes a swimming spot in summer, supervised from 1 July to 31 August, noon to 6 pm.",
        metaDescription: "350 m from the apartment, the Mollard lake stores water for snowmaking in winter and offers supervised swimming from 1 July to 31 August, noon to 6 pm.",
        excerpt:
          "Paddling pool, inflatable play structure, pétanque, volleyball and picnic tables — all three minutes' walk away.",
        keywords: [
          "Mollard lake Albiez",
          "swimming Albiez-Montrond",
          "mountain lake Savoie",
          "Albiez leisure area",
          "Lac Savard",
        ],
      },
      de: {
        title:
          "Lac du Mollard in Albiez: bewachtes Baden und Freizeitgelände",
        description:
          "350 m von der Wohnung dient der See am Mollard im Winter als Wasserspeicher für die Beschneiung und im Sommer als Badestelle, bewacht vom 1. Juli bis 31. August von 12 bis 18 Uhr.",
        metaDescription: "350 m von der Wohnung: der Mollard-See, im Winter Speicher für die Beschneiung, im Sommer bewachte Badestelle vom 1. Juli bis 31. August, 12 bis 18 Uhr.",
        excerpt:
          "Planschbecken, aufblasbares Spielgerät, Boulebahn, Volleyball und Picknicktische – alles drei Minuten zu Fuß entfernt.",
        keywords: [
          "Lac du Mollard Albiez",
          "Baden Albiez-Montrond",
          "Bergsee Savoyen",
          "Freizeitgelände Albiez",
          "Lac Savard",
        ],
      },
      es: {
        title:
          "El lac du Mollard: baño vigilado, hinchable y base de ocio",
        description:
          "A 350 m del alojamiento, el lago del Mollard sirve de reserva para la nieve artificial en invierno y de zona de baño en verano, vigilada del 1 de julio al 31 de agosto de 12 a 18 h.",
        metaDescription: "A 350 m del alojamiento, el lago del Mollard: reserva para la nieve artificial en invierno y baño vigilado del 1 de julio al 31 de agosto, de 12 a 18 h.",
        excerpt:
          "Piscina infantil, estructura hinchable, petanca, voleibol y mesas de picnic, todo a tres minutos a pie.",
        keywords: [
          "lac du Mollard Albiez",
          "baño Albiez-Montrond",
          "lago de montaña Saboya",
          "base de ocio Albiez",
          "Lac Savard",
        ],
      },
      it: {
        title:
          "Lac du Mollard ad Albiez: bagno sorvegliato e base ricreativa",
        description:
          "A 350 m dall'alloggio, lo specchio d'acqua del Mollard fa da riserva per la neve artificiale d'inverno e da zona balneabile d'estate, sorvegliata dal 1° luglio al 31 agosto dalle 12 alle 18.",
        metaDescription: "A 350 m dall'alloggio, il laghetto del Mollard: riserva per la neve artificiale d'inverno, balneazione sorvegliata dal 1° luglio al 31 agosto, ore 12-18.",
        excerpt:
          "Piscina per bambini, struttura gonfiabile, bocce, pallavolo e tavoli da picnic, tutto a tre minuti a piedi.",
        keywords: [
          "lac du Mollard Albiez",
          "balneazione Albiez-Montrond",
          "lago di montagna Savoia",
          "base ricreativa Albiez",
          "Lac Savard",
        ],
      },
    },
  },
  {
    slug: "foret-du-rival",
    stage: "sur-place",
    date: "2026-08-07",
    updated: "2026-11-20",
    image: "blog/foret-du-rival-automne.jpg",
    season: "ete",
    locales: {
      fr: {
        title: "La forêt du Rival, de 1 300 m au col du Mollard",
        description:
          "Conifères, cascades, torrents et faune de montagne : la forêt du Rival s'étend du Collet d'en Haut au col du Mollard, traversée de sentiers pédestres et de parcours VTT.",
        metaDescription: "Conifères, cascades, torrents et faune : la forêt du Rival va du Collet d'en Haut au col du Mollard, traversée de sentiers pédestres et de parcours VTT.",
        excerpt:
          "700 mètres de dénivelé de forêt, des champignons, des cascades, et des cerfs qu'on entend brâmer à l'automne.",
        keywords: [
          "forêt du Rival",
          "forêt Albiez-Montrond",
          "VTT forêt Maurienne",
          "faune Savoie",
          "balade forêt Albiez",
        ],
      },
      en: {
        title: "The Rival forest, from 1,300 m up to the Col du Mollard",
        description:
          "Conifers, waterfalls, mountain streams and wildlife: the Rival forest runs from the Collet d'en Haut up to the Col du Mollard, crossed by footpaths and mountain-bike trails.",
        metaDescription: "Conifers, waterfalls, streams and wildlife: the Rival forest runs from the Collet d'en Haut to the Col du Mollard, crossed by footpaths and bike trails.",
        excerpt:
          "700 metres of forest, mushrooms, waterfalls — and deer you can hear rutting in the autumn.",
        keywords: [
          "Rival forest Albiez",
          "forest Albiez-Montrond",
          "mountain biking Maurienne forest",
          "wildlife Savoie",
          "forest walk Albiez",
        ],
      },
      de: {
        title: "Der Wald von Le Rival, von 1.300 m bis zum Col du Mollard",
        description:
          "Nadelbäume, Wasserfälle, Bergbäche und Wildtiere: der Wald von Le Rival zieht sich vom Collet d'en Haut bis zum Col du Mollard, durchzogen von Wanderwegen und Mountainbike-Strecken.",
        metaDescription: "Nadelbäume, Wasserfälle, Bergbäche und Wildtiere: der Wald von Le Rival, vom Collet d'en Haut bis zum Col du Mollard, mit Wander- und Mountainbike-Wegen.",
        excerpt:
          "700 Höhenmeter Wald, Pilze, Wasserfälle – und Hirsche, die man im Herbst röhren hört.",
        keywords: [
          "Wald Le Rival Albiez",
          "Wald Albiez-Montrond",
          "Mountainbike Wald Maurienne",
          "Wildtiere Savoyen",
          "Waldspaziergang Albiez",
        ],
      },
      es: {
        title: "El bosque de Le Rival, de los 1300 m al col du Mollard",
        description:
          "Coníferas, cascadas, torrentes y fauna de montaña: el bosque de Le Rival se extiende del Collet d'en Haut al col du Mollard, atravesado por senderos y recorridos de BTT.",
        metaDescription: "Coníferas, cascadas, torrentes y fauna: el bosque de Le Rival va del Collet d'en Haut al col du Mollard, atravesado por senderos y recorridos de BTT.",
        excerpt:
          "700 metros de desnivel de bosque, setas, cascadas y ciervos que se oyen berrear en otoño.",
        keywords: [
          "bosque de Le Rival",
          "bosque Albiez-Montrond",
          "BTT bosque Maurienne",
          "fauna Saboya",
          "paseo por el bosque Albiez",
        ],
      },
      it: {
        title: "La foresta di Le Rival, dai 1300 m al col du Mollard",
        description:
          "Conifere, cascate, torrenti e fauna di montagna: la foresta di Le Rival si estende dal Collet d'en Haut al col du Mollard, attraversata da sentieri e percorsi per mountain bike.",
        metaDescription: "Conifere, cascate, torrenti e fauna: la foresta di Le Rival va dal Collet d'en Haut al col du Mollard, tra sentieri e percorsi per mountain bike.",
        excerpt:
          "700 metri di dislivello di foresta, funghi, cascate e cervi che si sentono bramire in autunno.",
        keywords: [
          "foresta di Le Rival",
          "foresta Albiez-Montrond",
          "mountain bike foresta Maurienne",
          "fauna Savoia",
          "passeggiata nel bosco Albiez",
        ],
      },
    },
  },
  {
    slug: "refuge-chalet-la-croe",
    stage: "sur-place",
    date: "2026-08-07",
    updated: "2026-12-06",
    image: "blog/refuge-chalet-la-croe.jpg",
    season: "ete",
    locales: {
      fr: {
        title: "Chalet d'la Croë, refuge à 2 076 m sous les Aiguilles d'Arves",
        description:
          "Refuge privé rénové en 2013, ouvert du 18 juin au 13 septembre 2026 : restauration, hébergement en dômes, produits locaux faits maison, au cœur des alpages d'Albiez-Montrond.",
        metaDescription: "Refuge privé rénové en 2013, ouvert du 18 juin au 13 septembre 2026 : repas, nuits en dômes et produits locaux faits maison dans les alpages d'Albiez.",
        excerpt:
          "Crêpe ou raclette au milieu d'une rando, et des dômes pour dormir sous le ciel étoilé des alpages.",
        keywords: [
          "Chalet d'la Croë",
          "refuge Albiez-Montrond",
          "refuge Aiguilles d'Arves",
          "dormir en alpage Savoie",
          "randonnée refuge Maurienne",
        ],
      },
      en: {
        title: "Chalet d'la Croë, a 2,076 m refuge below the Aiguilles d'Arves",
        description:
          "A private refuge renovated in 2013, open from 18 June to 13 September 2026: meals, dome accommodation and home-made local produce, in the high pastures of Albiez-Montrond.",
        metaDescription: "A private refuge renovated in 2013, open 18 June to 13 September 2026: meals, dome accommodation and home-made local produce in the Albiez pastures.",
        excerpt:
          "A crêpe or a raclette mid-hike, and geodesic domes to sleep under the alpine night sky.",
        keywords: [
          "Chalet d'la Croë",
          "mountain refuge Albiez-Montrond",
          "Aiguilles d'Arves refuge",
          "sleeping in the alpine pastures",
          "hiking refuge Maurienne",
        ],
      },
      de: {
        title:
          "Chalet d'la Croë, Hütte auf 2.076 m unter den Aiguilles d'Arves",
        description:
          "Private, 2013 renovierte Hütte, geöffnet vom 18. Juni bis 13. September 2026: Bewirtung, Übernachtung in Kuppelzelten, hausgemachte regionale Erzeugnisse, mitten in den Almen von Albiez-Montrond.",
        metaDescription: "Private, 2013 renovierte Hütte, offen vom 18. Juni bis 13. September 2026: Bewirtung, Kuppelzelte und hausgemachte Erzeugnisse auf den Almen von Albiez.",
        excerpt:
          "Eine Crêpe oder ein Raclette mitten in der Wanderung – und Kuppelzelte, um unter dem Sternenhimmel der Almen zu schlafen.",
        keywords: [
          "Chalet d'la Croë",
          "Berghütte Albiez-Montrond",
          "Hütte Aiguilles d'Arves",
          "auf der Alm schlafen Savoyen",
          "Hüttenwanderung Maurienne",
        ],
      },
      es: {
        title:
          "Chalet d'la Croë, refugio a 2076 m bajo las Aiguilles d'Arves",
        description:
          "Refugio privado renovado en 2013, abierto del 18 de junio al 13 de septiembre de 2026: restauración, alojamiento en domos, productos locales caseros, en el corazón de los pastos de Albiez-Montrond.",
        metaDescription: "Refugio privado renovado en 2013, abierto del 18 de junio al 13 de septiembre de 2026: comidas, domos y productos caseros en los pastos de Albiez.",
        excerpt:
          "Una crepe o una raclette en mitad de una ruta, y domos para dormir bajo el cielo estrellado de los pastos de altura.",
        keywords: [
          "Chalet d'la Croë",
          "refugio Albiez-Montrond",
          "refugio Aiguilles d'Arves",
          "dormir en pastos de altura Saboya",
          "ruta con refugio Maurienne",
        ],
      },
      it: {
        title:
          "Chalet d'la Croë, rifugio a 2076 m sotto le Aiguilles d'Arves",
        description:
          "Rifugio privato ristrutturato nel 2013, aperto dal 18 giugno al 13 settembre 2026: ristorazione, pernottamento in domi, prodotti locali fatti in casa, nel cuore degli alpeggi di Albiez-Montrond.",
        metaDescription: "Rifugio privato ristrutturato nel 2013, aperto dal 18 giugno al 13 settembre 2026: ristorazione, domi e prodotti fatti in casa negli alpeggi di Albiez.",
        excerpt:
          "Una crêpe o una raclette a metà escursione, e domi per dormire sotto il cielo stellato degli alpeggi.",
        keywords: [
          "Chalet d'la Croë",
          "rifugio Albiez-Montrond",
          "rifugio Aiguilles d'Arves",
          "dormire in alpeggio Savoia",
          "escursione con rifugio Maurienne",
        ],
      },
    },
  },
  {
    slug: "equitation-le-kavalkada",
    stage: "sur-place",
    date: "2026-08-07",
    updated: "2026-08-18",
    image: "activites-ete/02-poney-cheval.jpg",
    season: "ete",
    locales: {
      fr: {
        title: "Le Kavalkada : balades à cheval et poney à 300 m du logement",
        description:
          "Centre équestre d'Albiez-Montrond : balades en forêt et en alpage, stages de poney à la semaine, cours en carrière avec moniteurs diplômés d'État. Horaires du 8 juillet au 31 août.",
        metaDescription: "Centre équestre d'Albiez-Montrond : balades en forêt et en alpage, stages poney à la semaine, cours en carrière. Horaires du 8 juillet au 31 août.",
        excerpt:
          "Du tour de poney d'une demi-heure autour du Châtel à la promenade d'une demi-journée dans les prairies de la Cochette.",
        keywords: [
          "Kavalkada Albiez",
          "centre équestre Albiez-Montrond",
          "balade à cheval Maurienne",
          "poney enfants Savoie",
          "équitation montagne",
        ],
      },
      en: {
        title: "Le Kavalkada: horse and pony rides 300 m from the apartment",
        description:
          "The riding centre of Albiez-Montrond: forest and high-pasture rides, week-long pony courses and arena lessons with state-qualified instructors. Opening hours 8 July to 31 August.",
        metaDescription: "The Albiez-Montrond riding centre: forest and pasture rides, week-long pony courses and arena lessons with qualified instructors, 8 July to 31 August.",
        excerpt:
          "From a half-hour pony ride around the Châtel to a half-day trek across the Cochette meadows.",
        keywords: [
          "Kavalkada Albiez",
          "riding centre Albiez-Montrond",
          "horse riding Maurienne",
          "pony rides Savoie",
          "mountain horse riding",
        ],
      },
      de: {
        title: "Le Kavalkada: Pferde- und Ponyausritte 300 m von der Wohnung",
        description:
          "Der Reitbetrieb von Albiez-Montrond: Ausritte im Wald und auf den Almen, Ponykurse über eine Woche, Unterricht auf dem Reitplatz mit staatlich geprüften Lehrkräften. Öffnungszeiten vom 8. Juli bis 31. August.",
        metaDescription: "Reitbetrieb von Albiez-Montrond: Ausritte in Wald und Alm, Ponykurse über eine Woche, Unterricht auf dem Reitplatz. Öffnungszeiten 8. Juli bis 31. August.",
        excerpt:
          "Vom halbstündigen Ponyausritt rund um den Châtel bis zum halbtägigen Ritt über die Wiesen der Cochette.",
        keywords: [
          "Kavalkada Albiez",
          "Reitbetrieb Albiez-Montrond",
          "Ausritt Maurienne",
          "Ponyreiten Kinder Savoyen",
          "Reiten in den Bergen",
        ],
      },
      es: {
        title: "Le Kavalkada: paseos a caballo y en poni a 300 m del alojamiento",
        description:
          "El centro equino de Albiez-Montrond: paseos por el bosque y por los pastos, cursos de poni por semanas, clases en pista con monitores titulados. Horarios del 8 de julio al 31 de agosto.",
        metaDescription: "Centro equino de Albiez-Montrond: paseos por el bosque y los pastos, cursos de poni por semanas y clases en pista. Horarios del 8 de julio al 31 de agosto.",
        excerpt:
          "Desde el paseo en poni de media hora alrededor del Châtel hasta la excursión de media jornada por las praderas de la Cochette.",
        keywords: [
          "Kavalkada Albiez",
          "centro equino Albiez-Montrond",
          "paseo a caballo Maurienne",
          "poni niños Saboya",
          "equitación en montaña",
        ],
      },
      it: {
        title: "Le Kavalkada: passeggiate a cavallo e pony a 300 m dall'alloggio",
        description:
          "Il centro equestre di Albiez-Montrond: passeggiate nel bosco e in alpeggio, corsi di pony settimanali, lezioni in campo con istruttori diplomati. Orari dall'8 luglio al 31 agosto.",
        metaDescription: "Centro equestre di Albiez-Montrond: passeggiate nel bosco e in alpeggio, corsi di pony settimanali e lezioni in campo. Orari dall'8 luglio al 31 agosto.",
        excerpt:
          "Dal giro in pony di mezz'ora attorno al Châtel alla passeggiata di mezza giornata nei prati della Cochette.",
        keywords: [
          "Kavalkada Albiez",
          "centro equestre Albiez-Montrond",
          "passeggiata a cavallo Maurienne",
          "pony bambini Savoia",
          "equitazione in montagna",
        ],
      },
    },
  },
  {
    slug: "bmx-vtt-trottinette-albiez",
    stage: "sur-place",
    date: "2026-08-07",
    updated: "2026-12-06",
    image: "blog/bmx-race-albiez-montrond.jpg",
    season: "ete",
    locales: {
      fr: {
        title: "Piste de BMX en montagne et VTT électrique à Albiez",
        description:
          "Piste de BMX race au Chef-lieu d'Albiez-Montrond, location de VTT électriques, BMX et trottinettes électriques, sorties accompagnées : le vélo l'été à Albiez.",
        metaDescription: "Piste de BMX race au Chef-lieu d'Albiez-Montrond, location de VTT et trottinettes électriques et de BMX, sorties accompagnées : le vélo l'été à Albiez.",
        excerpt:
          "Une piste de BMX race en libre accès, entourée de terrains de foot, basket, tennis et d'une aire de pique-nique.",
        keywords: [
          "BMX Albiez-Montrond",
          "piste BMX Savoie",
          "VTT électrique Albiez",
          "trottinette électrique Maurienne",
          "vélo Albiez été",
        ],
      },
      en: {
        title: "A mountain BMX track and e-bike hire in Albiez",
        description:
          "A BMX race track in the village of Albiez-Montrond, electric mountain bike, BMX and e-scooter hire, plus guided rides: cycling in Albiez in summer.",
        metaDescription: "A BMX race track in the village of Albiez-Montrond, electric mountain bike, BMX and e-scooter hire, plus guided rides: cycling in Albiez in summer.",
        excerpt:
          "A freely accessible BMX race track, ringed by football, basketball and tennis courts and a picnic area.",
        keywords: [
          "BMX Albiez-Montrond",
          "BMX track Savoie",
          "electric mountain bike Albiez",
          "e-scooter Maurienne",
          "cycling Albiez summer",
        ],
      },
      de: {
        title: "BMX-Bahn in den Bergen und E-Mountainbikes in Albiez",
        description:
          "BMX-Race-Bahn im Dorfkern von Albiez-Montrond, Verleih von E-Mountainbikes, BMX und E-Scootern, geführte Ausfahrten: Radfahren im Sommer in Albiez.",
        metaDescription: "BMX-Race-Bahn im Dorfkern von Albiez-Montrond, Verleih von E-Mountainbikes, BMX und E-Scootern, geführte Ausfahrten: Radfahren im Sommer in Albiez.",
        excerpt:
          "Eine frei zugängliche BMX-Race-Bahn, umgeben von Fußball-, Basketball- und Tennisplätzen und einem Picknickplatz.",
        keywords: [
          "BMX Albiez-Montrond",
          "BMX-Bahn Savoyen",
          "E-Mountainbike Albiez",
          "E-Scooter Maurienne",
          "Radfahren Albiez Sommer",
        ],
      },
      es: {
        title: "Pista de BMX en la montaña y BTT eléctrica en Albiez",
        description:
          "Pista de BMX race en el centro de Albiez-Montrond, alquiler de BTT eléctricas, BMX y patinetes eléctricos, salidas acompañadas: la bicicleta en verano en Albiez.",
        metaDescription: "Pista de BMX race en el centro de Albiez-Montrond, alquiler de BTT eléctricas, BMX y patinetes, salidas acompañadas: la bici en verano en Albiez.",
        excerpt:
          "Una pista de BMX race de libre acceso, rodeada de campos de fútbol, baloncesto, tenis y una zona de picnic.",
        keywords: [
          "BMX Albiez-Montrond",
          "pista BMX Saboya",
          "BTT eléctrica Albiez",
          "patinete eléctrico Maurienne",
          "bicicleta Albiez verano",
        ],
      },
      it: {
        title: "Pista di BMX in montagna e mountain bike elettrica ad Albiez",
        description:
          "Pista di BMX race nel centro di Albiez-Montrond, noleggio di mountain bike elettriche, BMX e monopattini elettrici, uscite accompagnate: la bici d'estate ad Albiez.",
        metaDescription: "Pista di BMX race nel centro di Albiez-Montrond, noleggio di e-bike, BMX e monopattini elettrici, uscite accompagnate: la bici d'estate ad Albiez.",
        excerpt:
          "Una pista di BMX race ad accesso libero, circondata da campi di calcio, basket, tennis e da un'area picnic.",
        keywords: [
          "BMX Albiez-Montrond",
          "pista BMX Savoia",
          "mountain bike elettrica Albiez",
          "monopattino elettrico Maurienne",
          "bici Albiez estate",
        ],
      },
    },
  },
];

export function getPostBySlug(slug: string): BlogPostMeta | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function getLocalizedPost(post: BlogPostMeta, locale: Locale): LocalizedPost {
  return post.locales[locale] ?? post.locales[DEFAULT_LOCALE];
}

/**
 * Découpe `dossier/sous-dossier/fichier.jpg` en arguments de `getPhoto()`.
 *
 * La coupe se fait au **dernier** séparateur : les photos du logement vivent dans des
 * sous-dossiers (`commun/salon/…`) alors que celles d'activité sont à plat.
 */
export function splitImagePath(image: string): { dir: string; file: string } {
  const cut = image.lastIndexOf("/");
  return { dir: image.slice(0, cut), file: image.slice(cut + 1) };
}

/**
 * Les autres articles de la même saison, pour le bloc « À lire aussi ».
 *
 * Les articles sans saison (commerces, famille) servent de repli : mieux vaut proposer
 * un sujet valable toute l'année qu'un bloc vide.
 */
export function relatedPosts(post: BlogPostMeta, limit = 3): BlogPostMeta[] {
  const others = BLOG_POSTS.filter((p) => p.slug !== post.slug);
  // Même saison d'abord, puis toute l'année, puis l'autre saison (un article d'hiver ne
  // remonte plus un article d'été avant un article valable toute l'année).
  const seasonRank = (p: BlogPostMeta) =>
    p.season === post.season ? 0 : p.season === null || post.season === null ? 1 : 2;
  // À saison égale, l'étape suivante du parcours fait avancer le lecteur.
  const next = STAGES[STAGES.indexOf(post.stage) + 1];
  const stageRank = (p: BlogPostMeta) => (p.stage === next ? 0 : p.stage === post.stage ? 1 : 2);
  return [...others]
    .sort((a, b) => seasonRank(a) - seasonRank(b) || stageRank(a) - stageRank(b))
    .slice(0, limit);
}
