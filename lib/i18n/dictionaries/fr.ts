import type { Dictionary } from "../types";
import { PROPERTY, RESORT } from "../../property";
import { LOCALE_META } from "../locales";
import { LA_CHAL, NEIGHBOURS } from "../../neighbour-resorts";

/** Les Sybelles : Saint-Sorlin-d'Arves, l'entrée la plus proche (`neighbour-resorts.ts`). */
const SYBELLES_MIN = NEIGHBOURS.find((r) => r.key === "sybelles")!.minutes![0];

/** Chiffres du domaine (`RESORT`), formatés pour la langue : jamais écrits ici. */
const n = (v: number) => v.toLocaleString(LOCALE_META.fr.bcp47);

export const fr: Dictionary = {
  header: {
    home: "Accueil",
    winter: "Hiver / Ski",
    summer: "Été / Lac",
    apartment: "L'appartement",
    location: "Situation",
    blog: "Guide",
    book: "Réserver",
    menu: "Menu",
    switchLanguage: "Changer de langue",
  },

  home: {
    heroTitle: "Appartement au Hameau des Aiguilles, face aux Aiguilles d'Arves",
    heroSubtitle:
      "À 1 600 m d'altitude à Albiez-Montrond, au calme dans un chalet de Maurienne. 4 à 6 personnes, balcon orienté sud-est.",
    intro:
      "Au dernier étage d'un petit chalet de la résidence Le Hameau des Aiguilles, notre appartement familial ouvre sur un balcon exposé sud-est et une vue dégagée sur les Aiguilles d'Arves. Les pistes, les commerces et l'école de ski sont à 250 mètres. Le lac et son club d'équitation sont à quelques minutes à pied. Nous le louons toute l'année.",
    chooseSeason: "Deux saisons, deux séjours",
    chooseSeasonSubtitle:
      "Albiez ne se visite pas de la même façon en hiver et pendant la belle saison. Choisissez la vôtre.",
    seasonCard: {
      hiver: {
        title: "L'hiver au ski",
        description:
          `${RESORT.slopesKm} km de pistes entre ${n(RESORT.altitudeMin)} et ${n(RESORT.altitudeMax)} m, un front de neige à 250 mètres avec l'ESF et le club Piou-Piou, un grand casier à skis sur le palier et une raclette qui vous attend au retour.`,
        cta: "Découvrir la saison de ski",
      },
      ete: {
        title: "L'été au lac",
        description:
          "Baignade surveillée au lac à 350 mètres, club d'équitation à 300 mètres, départs de randonnée et de VTT au pied du chalet.",
        cta: "Découvrir la saison d'été",
      },
    },
    offSeasonTitle: "Et hors saison ?",
    offSeasonText:
      "Nous louons aussi en dehors des périodes d'affluence, quand la station retrouve son calme. C'est le bon moment pour la randonnée, le vélo, la raquette ou simplement pour profiter de la vue sans croiser personne — souvent au meilleur tarif de l'année. Autant le dire franchement : hors saison, les remontées mécaniques sont fermées et une partie des commerces et restaurants du village aussi, la supérette restant ouverte. Ceux qui viennent chercher le calme y trouvent leur compte, mais mieux vaut le savoir avant de réserver.",
    offSeasonExchange:
      "En dehors des saisons, l'appartement est aussi proposé à l'échange sur HomeExchange, contre GuestPoints plutôt qu'en location. Une bonne façon de découvrir la Maurienne si vous êtes vous-même membre.",
    offSeasonExchangeCta: "Voir le logement sur HomeExchange",
    offSeasonSponsorCta: "S'inscrire avec mon code de parrainage",
    offSeasonSponsorNote:
      "Pas encore membre ? En vous inscrivant avec mon code, nous recevons chacun 250 GuestPoints.",
    seo: {
      title:
        "Appartement 4 à 6 pers. Albiez-Montrond — Hameau des Aiguilles",
      description:
        "Appartement 4 à 6 personnes à Albiez-Montrond (Savoie, 1 600 m), à 250 m des pistes, balcon face aux Aiguilles d'Arves. Location hiver, été et hors saison.",
      keywords: [
        "location Albiez-Montrond",
        "appartement Albiez",
        "location ski Albiez",
        "location vacances Maurienne",
        "appartement pied des pistes Albiez",
        "location Aiguilles d'Arves",
        "hébergement station Albiez",
        "location montagne Savoie 6 personnes",
        "lac Albiez baignade",
        "vacances famille Maurienne",
      ],
    },
  },

  seasons: {
    hiver: {
      heading: "Ski à Albiez : l'appartement à 250 m des pistes",
      tagline: (p) => `Domaine skiable ouvert du ${p.du} au ${p.au}`,
      intro:
        `Albiez est une station familiale de Maurienne, à taille humaine et sans file d'attente. Le domaine s'étend de ${n(RESORT.altitudeMin)} à ${n(RESORT.altitudeMax)} mètres, avec ${RESORT.slopesKm} km de pistes desservies par ${RESORT.lifts} remontées mécaniques. Depuis l'appartement, 250 mètres suffisent pour rejoindre le front de neige — et tout s'y trouve : le départ des pistes, les commerces, l'école de ski et le club Piou-Piou.`,
      highlights: [
        {
          title: "Le front de neige à 250 m",
          description:
            "Départ des pistes, commerces, ESF et club Piou-Piou sont tous réunis au même endroit, à cinq minutes à pied. Une seule marche à faire dans la journée.",
        },
        {
          title: "Grand casier à skis",
          description:
            "Un grand casier à skis vous attend sur le palier, à la porte de l'appartement.",
        },
        {
          title: "Station familiale",
          description:
            `${RESORT.slopesKm} km de pistes, ${RESORT.lifts} remontées, de ${n(RESORT.altitudeMin)} à ${n(RESORT.altitudeMax)} m. Assez pour la semaine, assez calme pour apprendre.`,
        },
        {
          title: "Le retour au chaud",
          description:
            "Appareil à raclette, à fondue, à crêpes et pierrade sur place. Plus des luges pour les enfants et des jeux de société.",
        },
      ],
      activitiesTitle: "Que faire à Albiez l'hiver",
      resortFacts: {
        slopes: "de pistes",
        lifts: "remontées",
      },
      activities: [
        {
          title: "Le domaine, depuis le télésiège des Échaux",
          description:
            "Le télésiège des Échaux part à 250 mètres de l'appartement et monte de 1 600 à 1 800 m : c'est la porte d'entrée du domaine, et tout s'ouvre derrière — le Chef-lieu, Montrond, puis le téléski des Aplanes qui culmine à 2 100 m. Le plateau est large, très ensoleillé et peu arrosé : on y apprend à skier confortablement, on n'y vient pas chercher des murs.",
          link: {
            href: "/fr/guide/domaine-skiable-albiez-secteur-mollard",
            label: "Le domaine et les remontées du Mollard",
            internal: true,
          },
        },
        {
          title: "Débuter à l'école de ski",
          description:
            "L'ESF et le club Piou-Piou sont sur le front de neige à 250 mètres. À la réservation, choisissez le départ du Mollard : c'est celui-là qui est à 250 mètres de l'appartement. Les cours se remplissent vite — mieux vaut réserver dès que vos dates sont fixées.",
          link: {
            href: PROPERTY.links.esf,
            label: "Réserver à l'ESF d'Albiez",
          },
        },
        {
          title: "L'hiver hors des pistes",
          description:
            "La piste de luge du Mollard est juste à côté de la résidence, en plein soleil — son enneigement n'est pas garanti, mais quand elle est ouverte elle occupe une fin d'après-midi entière. Autour du chalet, des espaces verts où les enfants jouent en sécurité, et font même de la luge. Pour le reste : raquettes, ski de fond dans les stations voisines, chiens de traîneau à La Toussuire, motoneige, parapente, apéro dans un igloo. Des luges pour enfants vous attendent dans le casier à skis, sur le palier.",
          link: {
            href: "/fr/guide/chiens-de-traineau-albiez",
            label: "Les chiens de traîneau, à La Toussuire",
            internal: true,
          },
        },
        {
          title: "Les soirées au front de neige",
          description:
            "Le mardi des vacances scolaires, l'Albiez C'Show anime le front de neige à 250 mètres : descente aux flambeaux avec les moniteurs, show des dameuses, feu d'artifice et vin chaud offert. Les autres soirs, le Sherpa se fait au retour de ski, skis à la main, et la fondue se prend sur le balcon.",
          link: {
            href: "/fr/guide/albiez-c-show",
            label: "L'Albiez C'Show, la soirée du mardi",
            internal: true,
          },
        },
        {
          title: "Les Sybelles, le grand domaine voisin",
          description:
            `Albiez propose des forfaits 5 jours + 1 journée aux Sybelles, valables uniquement au départ de La Chal, à Saint-Jean-d'Arves, à environ ${LA_CHAL.minutes} min de route. Sans ce forfait, l'entrée la plus proche est Saint-Sorlin-d'Arves, à ${SYBELLES_MIN} min. C'est le 4e domaine skiable relié de France et le premier de Maurienne : 393 ha, 136 pistes tous niveaux et six stations reliées, de 1 100 à 2 620 m. De quoi changer de décor en milieu de semaine sans changer de logement.`,
          link: {
            href: PROPERTY.links.sybelles,
            label: "Skier aux Sybelles",
          },
        },
      ],
      activitiesMore: {
        text: "Domaine skiable, location de skis, cours à l'ESF, chiens de traîneau à La Toussuire, soirées du mardi : le guide détaille tout ça article par article, avec les adresses et les infos pratiques.",
        label: "Voir le guide d'Albiez",
      },
      distanceLabels: {
        frontDeNeige: "Front de neige",
        slopes: "Départ des pistes",
        shops: "Commerces",
        esf: "École de ski (ESF)",
        piouPiou: "Club Piou-Piou",
      },
      resortLink: {
        alt: "Albiez, la Perle des Alpes",
        label: "Le site de la station d'Albiez",
      },
      banner: {
        alt: "Skieurs sur le domaine d'Albiez, le village de chalets et les montagnes enneigées en arrière-plan",
        caption:
          "Un domaine très ensoleillé, le village de chalets en contrebas et les montagnes de Maurienne au fond.",
      },
      pisteMap: {
        title: "Le secteur du Mollard",
        caption:
          "La flèche indique l'appartement : le front de neige, l'ESF et les commerces sont à 250 mètres.",
      },
      webcam: {
        title: "La neige en direct, au-dessus de l'appartement",
        intro:
          "La webcam du haut des Échaux filme le sommet du télésiège qui part du front de neige du Mollard, celui que vous prendrez en sortant de chez vous. On y aperçoit la résidence du Hameau des Aiguilles et le chalet de l'appartement.",
        iframeTitle: "Webcam en direct du haut des Échaux, Albiez-Montrond",
        caption: "Haut des Échaux, 1 790 m, au sommet du télésiège le plus proche de l'appartement.",
        midday: {
          today: "Il fait nuit à Albiez : voici la vue d'aujourd'hui à midi.",
          yesterday: "Il fait encore nuit à Albiez : voici la vue d'hier à midi.",
        },
        live: "Voir le direct",
        more: "Hauteur de neige, pistes ouvertes et prévisions à 6 jours",
      },
      seo: {
        title:
          "Location ski Albiez-Montrond — 6 personnes à 250 m des pistes",
        description:
          "Appartement à Albiez-Montrond, station familiale de Maurienne, à 250 m des pistes, de l'ESF et du club Piou-Piou. 4 à 6 personnes, casier à skis.",
        keywords: [
          "location ski Albiez",
          "appartement ski Albiez-Montrond",
          "location proche pistes Maurienne",
          "station Albiez hébergement",
          "location ski famille Savoie",
          "appartement 6 personnes station ski",
          "séjour ski Maurienne",
          "location ski pas cher Savoie",
        ],
      },
    },

    ete: {
      heading: "L'été à Albiez : le lac, les chevaux et la montagne",
      tagline: (p) => `Baignade surveillée au lac en ${p.mois}`,
      intro:
        "L'été, Albiez change de rythme. Le lac et sa baignade surveillée sont à 350 mètres de l'appartement, le club d'équitation à 300 mètres, et les départs de randonnée et de VTT sont à portée immédiate. Le balcon exposé sud-est devient la pièce principale du logement, face aux Aiguilles d'Arves.",
      highlights: [
        {
          title: "Le lac à 350 m",
          description:
            "Baignade surveillée pendant la période estivale, à quelques minutes à pied du chalet.",
        },
        {
          title: "Équitation à 300 m",
          description:
            "Le club d'équitation du village propose balades en poney et sorties à cheval, à côté de chez vous.",
        },
        {
          title: "Rando et VTT au départ",
          description:
            "Les itinéraires partent à proximité immédiate. VTT électriques et trottinettes électriques se louent sur place.",
        },
        {
          title: "Le balcon sud-est",
          description:
            "Vue panoramique sur les Aiguilles d'Arves, au soleil dès le matin.",
        },
      ],
      activitiesTitle: "Que faire à Albiez l'été",
      activities: [
        {
          title: "Baignade au lac",
          description:
            "Baignade surveillée en juillet et août, à 350 mètres, avec une aire de jeux pour les enfants. De quoi occuper les après-midis chauds sans prendre la voiture.",
        },
        {
          title: "Poney et cheval",
          description:
            "Le club d'équitation est à 300 mètres : balades en poney pour les plus jeunes, sorties à cheval pour les autres.",
        },
        {
          title: "Randonnée",
          description:
            "Des sentiers pour tous les niveaux au départ du village, avec les Aiguilles d'Arves en ligne de mire.",
        },
        {
          title: "Vélo et VTT électrique",
          description:
            "Location de VTT électriques et de trottinettes électriques sur place, pour monter sans souffrir et descendre en s'amusant.",
        },
      ],
      activitiesMore: {
        text: "Randonnées balisées, col du Mollard à vélo, lac du Mollard, forêt du Rival, refuge d'altitude : le guide détaille tout ça article par article, avec les adresses et les infos pratiques.",
        label: "Voir le guide d'Albiez",
      },
      distanceLabels: {
        shops: "Commerces du village",
        riding: "Club d'équitation",
        lake: "Lac et baignade surveillée",
      },
      seo: {
        title:
          "Location été Albiez-Montrond — près du lac et des randonnées",
        description:
          "Appartement 4 à 6 personnes à Albiez-Montrond : lac et baignade surveillée à 350 m, équitation à 300 m. Randonnée, VTT électrique, vue Aiguilles d'Arves.",
        keywords: [
          "location été Albiez",
          "vacances été Maurienne",
          "lac Albiez baignade surveillée",
          "location montagne été Savoie",
          "randonnée Albiez-Montrond",
          "équitation Albiez",
          "VTT électrique Maurienne",
          "location vacances famille montagne été",
        ],
      },
    },

    /**
     * « Saison de ski du 19 décembre 2026 au 21 mars 2027 ».
     *
     * Une seule phrase pour deux emplacements — l'encart des distances et la légende du
     * calendrier de réservation. Les dates arrivent déjà formatées par `periodeSaison()` :
     * `WINTER_OPENING` reste la source unique, et cinq copies en toutes lettres étaient
     * exactement l'erreur déjà corrigée sur les accroches de saison.
     */
    skiPeriod: (du: string, au: string) => `Saison de ski du ${du} au ${au}`,
  },

  property: {
    title: "L'appartement",
    subtitle:
      "Au 2ᵉ et dernier étage d'un chalet de la résidence Le Hameau des Aiguilles, à plus de 1 600 mètres d'altitude.",
    sleepingTitle: "Les couchages",
    bedrooms: "Chambre",
    alcove: "Coin montagne",
    living: "Salon",
    bedDouble: (w, l) => `1 lit double ${w} × ${l} cm`,
    bedBunk: (n, w, l) => `${n} lits superposés ${w} × ${l} cm`,
    bedTrundle: (n, w, l) =>
      `Canapé-lit gigogne, ${n} lits simples ${w} × ${l} cm`,
    capacity: (min, max) => `${min} à ${max} personnes`,
    areaCarrez: (m2) => `${m2} m² Carrez`,
    roomsSummary: "1 chambre + coin montagne",
    bedsCount: (n) => `${n} couchages`,
    bathroomsCount: (n) => `${n} salle de bains`,
    bathroom:
      "Salle de bains avec baignoire et douchette, sèche-serviettes, toilettes séparées.",
    balcony:
      "Balcon exposé sud-est avec vue panoramique sur les Aiguilles d'Arves.",
    amenitiesTitle: "Les équipements",
    amenityGroups: [
      {
        title: "Cuisine",
        items: [
          "Plaque de cuisson",
          "Lave-vaisselle",
          "Four",
          "Micro-ondes",
          "Réfrigérateur avec freezer",
          "Grille-pain",
          "Machine à expresso Nespresso et cafetière à filtre",
        ],
      },
      {
        title: "Spécialités de montagne",
        items: [
          "Appareil à raclette",
          "Appareil à fondue",
          "Pierrade",
          "Appareil à crêpes",
        ],
      },
      {
        title: "Confort",
        items: [
          "Balcon sud-est",
          "Salle de bains avec baignoire et douchette",
          "Sèche-serviettes",
          "Toilettes séparées",
          "Casier à skis sur le palier",
        ],
      },
      {
        title: "Enfants et loisirs",
        items: [
          "Luges pour enfants",
          "Jeux de société",
          "Jouets pour enfants",
          "Sélection de livres",
          "Lit parapluie avec matelas (sur demande)",
          "Chaise haute (sur demande)",
          "Luge adaptée aux tout-petits (sur demande)",
        ],
      },
    ],
    showAll: "Voir tous les équipements",
    showLess: "Réduire",
  },

  linen: {
    title: "Le kit linge",
    subtitle: (price) =>
      `Couettes et oreillers sont sur place. Draps et serviette de bain sont en option, ${price} € par personne.`,
    withLinen: "Avec le kit linge",
    withoutLinen: "Sans le kit linge",
    providedTitle: "Fourni sans supplément",
    providedIntro:
      "Les couettes et les oreillers vous attendent dans l'appartement, en nombre suffisant pour six personnes :",
    itemLabel: (key, count) => {
      const s = (count ?? 0) > 1 ? "s" : "";
      const labels: Record<string, string> = {
        duvetDouble: `couette${s} double${s}`,
        duvetSingle: `couette${s} simple${s}`,
        pillow: `oreiller${s}`,
        // Non dénombré : toujours au pluriel.
        extraBlankets: "Couvertures additionnelles",
      };
      return labels[key] ?? key;
    },
    optionTitle: "En option",
    optionIntro: (price) =>
      `Pour ${price} € par personne, le linge vous attend dans l'appartement. À cocher sur la page de paiement (option « kit linge »).`,
    optionItems: [
      "Draps et taies d'oreiller",
      "Une serviette de bain par personne",
    ],
    notMadeNote:
      "Les lits ne sont pas faits à votre arrivée : le linge est mis à disposition, à vous de l'installer.",
    byoNote:
      "Vous préférez apporter vos draps et vos serviettes ? C'est possible, et c'est même l'usage à la montagne. Prévoyez alors du linge pour un lit double de 160 × 190 et des lits simples de 80 × 190.",
  },

  practical: {
    title: "Infos pratiques",
    accessTitle: "Arrivée et accès",
    stepsWarning:
      "Le parking gratuit de la résidence est à 50 mètres de l'appartement, marches comprises : le chemin monte par petites volées de marches, une cinquantaine au total. C'est le prix de la vue — mais mieux vaut le savoir avant de réserver, avec une poussette ou des bagages lourds.",
    parking: "Parking extérieur gratuit à 50 mètres de l'appartement, marches comprises. Chemin et marches sont déneigés, mais il peut rester de la neige après une forte chute.",
    keyBox:
      "Boîte à clés : vous arrivez et repartez en toute autonomie, sans rendez-vous (arrivée dès 16 h, départ avant 10 h).",
    skiLocker: "Grand casier à skis sur le palier.",
    onSiteContact: "Une personne est sur place en cas de souci.",
    servicesTitle: "Services",
    cleaning:
      "Ménage de fin de séjour inclus, hors cuisine et vaisselle qui restent à votre charge.",
    linen: (price) =>
      `Linge de lit et de toilette en option, ${price} € par personne.`,
    bringYourOwnTitle: "À prévoir dans vos bagages",
    bringYourOwn: [
      "Tablettes pour le lave-vaisselle",
      "Sacs poubelle 50 L",
      "Papier toilette",
      "Dosettes Nespresso",
    ],
    rulesTitle: "Règlement",
    noPets: "Les animaux ne sont pas acceptés.",
    noSmoking: "Logement non-fumeur.",
    babyKitTitle: "Kit bébé, gratuit sur demande",
    babyKit:
      "Pas d'âge minimum : le logement convient aux tout-petits. Le kit est prêté sans supplément — merci de nous signaler à la réservation le matériel dont vous avez besoin.",
    babyKitItems: [
      "Lit parapluie avec matelas",
      "Chaise haute",
      "Luge bébé",
    ],
  },

  location: {
    title: "Où se trouve l'appartement",
    subtitle:
      "Chemin du Châtel, 73300 Albiez-Montrond — au calme, dans la vallée de la Maurienne.",
    resortTitle: "La station d'Albiez",
    resortDescription:
      `Une station familiale de Maurienne, entre ${n(RESORT.altitudeMin)} et ${n(RESORT.altitudeMax)} mètres d'altitude. Assez de pistes pour une semaine, assez peu de monde pour y apprendre à skier.`,
    openMaps: "Ouvrir dans Google Maps",
    altitudeLabel: "Altitude du logement",
    resortStats: {
      slopes: "de pistes",
      lifts: "remontées mécaniques",
      altitude: "d'altitude",
    },
  },

  calendar: {
    loading: "Chargement des disponibilités…",
    previousMonth: "Mois précédent",
    nextMonth: "Mois suivant",
    close: "Fermer",
    clear: "Effacer",
    bookNow: "Réserver",
    adults: "Adultes",
    children: "Enfants",
    selectCheckOut: "Sélectionnez votre date de départ",
    directDiscount: "Tarif direct, moins cher que sur les plateformes",
    nights: (n) => `${n} nuit${n > 1 ? "s" : ""}`,
    minStayNote: (n) => `(minimum ${n} nuits)`,
    capacityNote: (max) => `Jusqu'à ${max} voyageurs.`,
    summary: (nights, checkIn, checkOut, adults, children) =>
      `${nights} nuit${nights > 1 ? "s" : ""} — du ${checkIn} au ${checkOut} · ${adults} adulte${adults > 1 ? "s" : ""}${children > 0 ? `, ${children} enfant${children > 1 ? "s" : ""}` : ""}`,
    monthNames: ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"],
    dayNames: ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"],
  },
  booking: {
    title: "Disponibilités et réservation",
    subtitle: "Réservez en direct, sans intermédiaire.",
    bookOnAirbnb: "Réserver sur Airbnb",
    contactUs: "Nous écrire",
    conditions:
      "Paiement intégral à la réservation. Annulation gratuite jusqu'à 14 jours avant l'arrivée, 50 % remboursés entre 14 et 7 jours, rien ensuite.",
  },

  awards: {
    title: "Distinctions",
    subtitle:
      "Ce que les plateformes de réservation retiennent des séjours passés ici.",
    bookingLabel: "Traveller Review Award",
    yearLabel: (year) => `Édition ${year}`,
    outOf: (scale) => `sur ${scale}`,
    consecutive: "Distingué deux années consécutives par Booking.com",
  },

  superhost: {
    title: "Alexandre est Superhôte sur Airbnb",
    description:
      "Les Superhôtes sont des hôtes expérimentés, très bien notés, qui s'engagent à offrir d'excellents séjours.",
    profileLink: (n) => `Découvrir mes ${n} avis sur mon profil Airbnb`,
  },

  guestFavourite: {
    title: "Appartement Coup de cœur voyageurs sur Airbnb",
    description:
      "Les logements Coup de cœur voyageurs font partie des plus appréciés sur Airbnb, d'après les notes, les avis et la fiabilité.",
  },

  host: {
    title: "Votre hôte : Alexandre",
    badge: "Superhôte",
    experience: (years) => `${years} ans d'accueil à Albiez`,
    about: "À propos d'Alexandre",
    aboutText:
      "Ingénieur, geek, sportif et bricoleur, je suis superhôte depuis plusieurs années.\nJ'ai à cœur de proposer des hébergements propres, confortables et parfaitement fonctionnels.\nJe reste disponible et réactif, tout en vous laissant une grande autonomie.",
    languages: "Langues",
    languagesValue: "Français, English",
    responseRate: "Taux de réponse",
    responseRateValue: "Réponse rapide — généralement en moins d'une heure",
    emailCta: "M'écrire",
    airbnbCta: "Me contacter sur Airbnb",
    whatsappCta: "WhatsApp",
    whatsappMessage:
      "Bonjour Alexandre, je suis intéressé(e) par votre appartement à Albiez.",
  },

  reviews: {
    title: "Ce qu'en disent les voyageurs",
    subtitle: (count) => `${count} commentaires sur Airbnb`,
    guestFavourite: "Coup de cœur voyageurs",
    guestFavouriteNote:
      "Un logement parmi les préférés des voyageurs sur Airbnb, d'après les évaluations, les commentaires et la fiabilité de l'annonce.",
    outOf: "sur 5",
    categories: {
      cleanliness: "Propreté",
      accuracy: "Précision",
      checkIn: "Arrivée",
      communication: "Communication",
      location: "Emplacement",
      value: "Qualité-prix",
    },
    showAll: (count) => `Voir les ${count} avis`,
    showLess: "Réduire",
    seeOnAirbnb: "Lire tous les avis sur Airbnb",
    empty: "Pas encore d'avis pour cette saison.",
    hostReply: "Réponse d'Alexandre",
    filter: {
      label: "Filtrer par période",
      all: "Tous",
      hiver: "Saison ski",
      ete: "Saison été",
      "hors-saison": "Hors saison",
      offSeasonNote:
        "Séjours hors des périodes d'ouverture du domaine : remontées fermées et une partie des commerces aussi. La station y est nettement plus calme.",
    },
  },

  gallery: {
    title: "En images",
    empty: "Les photos de cette saison arrivent très bientôt.",
    showAll: (count) => `Voir les ${count} photos`,
    previous: "Photo précédente",
    next: "Photo suivante",
    close: "Fermer",
    counter: (i, total) => `${i} / ${total}`,
    expand: "Agrandir",
    zoomIn: "Taille réelle",
    zoomOut: "Vue d'ensemble",
  },

  spaces: {
    subtitle:
      "La visite espace par espace. Salon, kitchenette et coin repas partagent la même pièce, ouverte plein sud-est sur le balcon.",
    photoCount: (count) => (count > 1 ? `${count} photos` : "1 photo"),
    list: {
      salon: {
        title: "Salon",
        amenities: [
          "Canapé-lit gigogne",
          "Jeux de société",
          "Livres et jouets pour enfants",
          "Chauffage",
        ],
      },
      kitchenette: {
        title: "Kitchenette",
        amenities: [
          "Plaque de cuisson",
          "Four",
          "Four à micro-ondes",
          "Lave-vaisselle",
          "Réfrigérateur avec freezer",
          "Machine à expresso Nespresso et cafetière à filtre",
          "Grille-pain",
          "Vaisselle, couverts et verres à vin",
          "Détecteur de fumée",
        ],
      },
      "espace-repas": {
        title: "Espace repas",
        amenities: [
          "Table à manger",
          "Raclette, fondue, pierrade et crêpière",
          "Chauffage",
        ],
      },
      chambre: {
        title: "Chambre",
        amenities: [
          "Lit double",
          "Rangements et cintres",
          "Oreillers et couvertures supplémentaires",
          "Lit parapluie (sur demande)",
          "Chauffage",
        ],
      },
      "coin-montagne": {
        title: "Coin montagne",
        amenities: ["Lits superposés", "Chauffage"],
      },
      "salle-de-bains": {
        title: "Salle de bains",
        amenities: [
          "Baignoire avec douchette",
          "Eau chaude",
          "Sèche-serviettes",
          "Étendoir à linge",
          "Toilettes séparées",
          "Produits d'entretien",
        ],
      },
      balcon: {
        title: "Balcon",
        amenities: [
          "Exposé sud-est",
          "Vue sur les Aiguilles d'Arves",
          "Table et chaises",
          "Luges",
        ],
      },
      exterieur: {
        title: "Extérieur",
        amenities: [
          "Casier à skis sur le palier",
          "Parking extérieur",
          "Espaces verts autour du chalet",
          "Résidence Le Hameau des Aiguilles",
        ],
      },
    },
  },

  blog: {
    heading: "Le guide d'Albiez",
    subheading:
      "Nos repères d'habitués sur Albiez-Montrond : randonnées balisées, loueurs de ski, commerces du village, activités d'été et animations de la station.",
    seasonBadge: { hiver: "Hiver", ete: "Été" },
    yearRoundBadge: "Toute l'année",
    filter: {
      label: "Filtrer le guide par saison",
      all: "Tous",
      hiver: "Hiver",
      ete: "Été",
      note: (s, y) => `${s} article${s > 1 ? "s" : ""} de la saison, puis ${y} valable${y > 1 ? "s" : ""} toute l'année (pastille grise) : commerces, randonnées, famille.`,
    },
    stage: {
      "reserver": { title: "Choisir Albiez et sa semaine", intro: "Le domaine, les grands rendez-vous et ce que l'on vient chercher ici." },
      "preparer": { title: "Préparer son séjour", intro: "Ce qui se réserve ou s'organise avant de venir." },
      "sur-place": { title: "Sur place", intro: "Pendant le séjour : activités, sorties et bonnes adresses du village." },
    },
    back: "← Retour au guide",
    relatedTitle: "À lire aussi",
    photoCredit: "Photo :",
    event: {
      label: "Prochaine édition",
      toBeConfirmed: (periode) => `Dates non encore publiées — ${periode}`,
      stay: (du, au) => `Séjour conseillé : du ${du} au ${au}`,
      button: "Voir les disponibilités",
    },
    cta: {
      title: "Séjourner à Albiez",
      text: "Notre appartement se trouve au Mollard, à 250 m du front de neige et du départ des sentiers. Jusqu'à 6 personnes, balcon orienté sud-est face aux Aiguilles d'Arves.",
      button: "Voir les disponibilités",
    },
    seo: {
      title: "Guide d'Albiez-Montrond — randonnées, ski, commerces et activités",
      description:
        "Randonnées balisées, location de ski, ESF, commerces, lac et col du Mollard : le guide pratique d'Albiez-Montrond écrit par des habitués de la station.",
      keywords: [
        "guide Albiez-Montrond",
        "que faire à Albiez",
        "randonnée Albiez-Montrond",
        "station Albiez Maurienne",
        "Aiguilles d'Arves",
      ],
    },
  },

  footer: {
    navigation: "Navigation",
    contact: "Contact",
    legal: "Informations légales",
    conditions: "Conditions de réservation",
    prices: "Tarifs et disponibilités",
    copyright: "Tous droits réservés.",
    tagline: "Appartement de montagne à Albiez-Montrond, Savoie.",
  },

  longStay: {
    heading: "Séjour longue durée à Albiez, hors saison",
    intro:
      "L'appartement se loue à la semaine pendant les vacances. Le reste de l'année, il est vide — et c'est précisément là qu'un séjour de plusieurs semaines a du sens, pour qui travaille dans la vallée et préfère rentrer le soir au calme, à 1 600 mètres, plutôt qu'au bord de la route.",
    windows: (ouverture, fermeture) =>
      `Le domaine skiable ouvre du ${ouverture} au ${fermeture}. Restent deux fenêtres creuses : de la fermeture du domaine à la fin juin, puis de septembre à la réouverture de décembre. C'est sur ces périodes-là, et seulement sur celles-là, que nous proposons le séjour long.`,
    worksiteTitle: "Le chantier Lyon-Turin",
    worksiteText:
      "Le chantier du tunnel Lyon-Turin fait venir en Maurienne de nombreux salariés, souvent pour plusieurs semaines ou plusieurs mois. Pour eux, trouver où se loger dans la vallée est l'une des premières questions. Les descenderies de Saint-Martin-la-Porte et de La Praz sont un peu plus haut dans la même vallée, sur le même axe — nous n'avons pas mesuré ces trajets-là, mais l'ordre de grandeur reste celui d'un trajet quotidien de vallée.",
    commute: (km, minutes) =>
      `Saint-Jean-de-Maurienne est à ${km} km, une vingtaine de minutes de descente — ${minutes} minutes exactement, et la route est déneigée tout l'hiver.`,
    flatTitle: "Ce que vaut l'appartement sur plusieurs semaines",
    flatItems: [
      "Trois espaces de couchage distincts : idéal pour deux, voire trois personnes, chacune avec son intimité.",
      "Une cuisine complète, four et lave-vaisselle : on ne mange pas au restaurant six soirs par semaine.",
      "Un balcon orienté sud-est face aux Aiguilles d'Arves, et le silence d'un village de 300 habitants.",
      "Un parking gratuit et une boîte à clés : on arrive et on repart en autonomie, sans rendez-vous.",
      "1 600 mètres d'altitude, soit des nuits fraîches en été et de l'air sec toute l'année.",
    ],
    afterWorkTitle: "S'aérer le soir et le week-end",
    afterWorkText:
      "C'est ce qui sépare Albiez d'une chambre en fond de vallée. Six randonnées balisées partent du village, de quarante minutes à trois heures et demie. Le col du Mollard est à la sortie du hameau pour qui roule, et l'Espace Trail du pays des Aiguilles d'Arves aligne 550 kilomètres d'itinéraires balisés à un quart d'heure de route. Et il y a le paysage, à perte de vue, qui ne demande que d'ouvrir la porte du balcon.",
    afterWorkLink: "Tout ce qu'il y a à faire, dans notre guide",
    servicesTitle: "Ce qui est prévu pour un séjour long",
    servicesItems: [
      "Draps et serviettes de bain en option, 15 € par personne, à choisir au moment de la réservation.",
      "Ménage tous les quinze jours, plus souvent si nécessaire, avec changement des draps si vous avez pris l'option linge.",
      "Facture au nom de l'entreprise ou de l'agence qui réserve.",
      "Paiement par carte bancaire ou par virement.",
      "Logement non-fumeur.",
    ],
    laundryText:
      "Pas de lave-linge dans l'appartement : on lance une machine en rentrant du chantier ou du travail dans la vallée, et on la combine avec les courses.",
    laundryLink: "Les laveries près d'Albiez",
    limitsTitle: "Ce que nous ne proposons pas",
    limitsText:
      "Ni les vacances scolaires d'hiver, ni juillet-août : elles vont aux vacanciers, c'est notre métier et nous n'y dérogeons pas. Nous ne proposons pas non plus de chambre seule ni de colocation — c'est l'appartement entier, pour une personne ou pour une équipe qui s'entend.",
    bookingTitle: "Réserver",
    bookingText:
      "Les dates libres se voient sur notre calendrier et la réservation se fait en direct, sans intermédiaire. Si vous réservez pour un salarié ou pour une équipe et qu'il vous faut un devis puis une facture au nom de l'entreprise, écrivez-nous — c'est le cas le plus fréquent et nous avons l'habitude.",
    bookingCta: "Voir les disponibilités",
    whatsappCta: "Demander un devis sur WhatsApp",
    contactCta: "Demander un devis par e-mail",
    quoteSubject: "Demande de devis — séjour longue durée à Albiez",
    quoteBody:
      "Bonjour,\n\nJe souhaite un devis pour un séjour longue durée à Albiez-Montrond.\n\n- Dates souhaitées :\n- Nombre de personnes :\n- Société :\n- Adresse de facturation :\n\nMerci.",
    quoteWhatsApp:
      "Bonjour, je souhaite un devis pour un séjour longue durée à Albiez. Dates souhaitées : … / Nombre de personnes : … / Société : … / Adresse de facturation : …",
    seo: {
      title: "Logement longue durée en Maurienne — chantier Lyon-Turin | Albiez",
      description:
        "Appartement meublé à Albiez-Montrond, à 18 km de Saint-Jean-de-Maurienne, pour plusieurs semaines hors saison. Linge en option, ménage, facture entreprise.",
      keywords: [
        "logement chantier Lyon-Turin",
        "hébergement longue durée Maurienne",
        "meublé Saint-Jean-de-Maurienne",
        "logement ouvriers facture entreprise",
        "logement salarié Lyon-Turin",
      ],
    },
  },

  residence: {
    heading: "La résidence Le Hameau des Aiguilles, à Albiez-Montrond",
    intro:
      "La résidence Le Hameau des Aiguilles se situe au Col du Mollard, chemin du Châtel, à Albiez-Montrond (73300), face aux Aiguilles d'Arves. Elle est à 250 m des commerces. Elle se compose de 24 chalets typiques comprenant plusieurs appartements, à flanc de colline, traversés par une route et son parking.",
    ownersTitle: "165 appartements, tous à des particuliers",
    ownersIntro:
      "Les 165 appartements de la résidence appartiennent tous à des particuliers. Chaque propriétaire choisit comment il loue son appartement :",
    ownersItems: [
      "Environ 70 propriétaires en ont confié la gestion à VVF, qui les loue sous le nom « Résidence Albiez-Montrond Maurienne » ;",
      "les autres le gèrent eux-mêmes : certains le louent sur Airbnb ou Booking, d'autres en direct ;",
      "d'autres enfin ne le louent pas et le gardent pour eux, leurs proches et leurs amis.",
    ],
    managersTitle: "Mona Lisa et Maeva ne gèrent plus la résidence",
    managersText:
      "On trouve encore les noms « Résidence Mona Lisa » et « Maeva » sur d'anciens annuaires, des pages de réservation et de vieux avis. Ces deux gestionnaires n'interviennent plus dans la résidence : les propriétaires qui confient aujourd'hui la gestion de leur appartement le font à VVF. On ne peut plus réserver par Mona Lisa ni par Maeva.",
    poolTitle: "La piscine est fermée",
    poolText:
      "La piscine de la résidence est hors service depuis plusieurs années : elle n'est plus aux normes et aucuns travaux ne sont prévus. Certaines fiches en ligne l'affichent encore.",
    onSiteTitle: "Sur place",
    onSiteItems: [
      "Parking extérieur gratuit.",
      "Des espaces verts autour des chalets, où les enfants jouent et font de la luge l'hiver.",
      "Pas d'aire de jeux dans la résidence : la plus proche est au plan d'eau du Mollard, à 350 m.",
    ],
    flatTitle: "Notre appartement dans la résidence",
    photoAlt: "Les chalets de la résidence Le Hameau des Aiguilles sous la neige, à Albiez-Montrond",
    flatText:
      "Notre appartement occupe le 2e et dernier étage d'un des chalets. Ce que nos voyageurs y trouvent :",
    flatItems: [
      "Une vue dégagée sur les Aiguilles d'Arves, depuis le balcon orienté sud-est.",
      "Tout à pied : le front de neige, les pistes, l'École du Ski Français et le supermarché sont à 250 m, le plan d'eau du Mollard à quelques minutes.",
      "Pensé pour 4, jusqu'à 6 personnes : une chambre fermée, un coin montagne avec lits superposés et un canapé gigogne.",
      "Une cuisine complète avec lave-vaisselle et machine Nespresso, et tout pour la raclette, la fondue, les crêpes et la pierrade.",
      "Un casier à skis privatif sur le palier, juste à côté de la porte, avec des luges pour les enfants.",
      "Un kit bébé sur demande : lit parapluie, chaise haute et luge bébé.",
    ],
    flatBooking: "Nous le louons en direct, et aussi sur Airbnb et Booking.",
    flatCta: "Découvrir l'appartement",
    bookingCta: "Voir les disponibilités et réserver",
    seo: {
      title: "Résidence Le Hameau des Aiguilles à Albiez-Montrond | Albiez",
      description:
        "Résidence du Hameau des Aiguilles, Col du Mollard : 24 chalets, 165 appartements de particuliers, gestion VVF, piscine fermée, Mona Lisa et Maeva partis.",
      keywords: [
        "Hameau des Aiguilles Albiez",
        "résidence Hameau des Aiguilles",
        "Chalets du Hameau des Aiguilles",
        "Mona Lisa Albiez-Montrond",
        "VVF Albiez-Montrond",
      ],
    },
  },

  legal: {
    title: "Mentions légales",
    description:
      "Mentions légales du site de l'appartement à Albiez-Montrond (Savoie) : éditeur SCI JUARISAL, hébergement du site, contact et données personnelles.",
    editorTitle: "Éditeur du site",
    hostTitle: "Hébergement",
    dataTitle: "Données personnelles",
    dataText:
      "La visite de ce site est anonyme : les statistiques de fréquentation ne permettent pas de vous identifier. Si vous réservez l'appartement, nous utilisons les informations de votre réservation transmises par la plateforme ou saisies lors d'une réservation directe — prénom, langue, pays et, pour une réservation directe, adresse e-mail — pour vous envoyer les messages utiles à votre séjour (informations d'arrivée, code de la boîte à clés, consignes de départ). Ce traitement est nécessaire à l'exécution de votre réservation. Ces données restent dans notre outil de gestion des réservations (Beds24) ; les messages d'une réservation directe sont acheminés par le serveur de messagerie de notre hébergeur de courrier (OVHcloud). Elles ne sont ni stockées par ce site, ni cédées à des tiers. Pour toute question relative à vos données, ou pour exercer vos droits d'accès, de rectification, d'effacement, d'opposition et de limitation, écrivez-nous à l'adresse ci-dessus. Vous pouvez aussi adresser une réclamation à la CNIL (cnil.fr).",
    labels: {
      legalName: "Dénomination",
      legalForm: "Forme juridique",
      siren: "SIREN",
      siret: "SIRET du siège",
      capital: "Capital social",
      office: "Siège social",
      ape: "Code APE",
      contact: "Contact",
    },
  },

  guide: {
    title: "Guide d'arrivée",
    intro:
      "Du col du Mollard jusqu'à la porte de l'appartement, le chemin en photos. Comptez cinq minutes depuis le col.",
    codeNote:
      "Le code de la boîte à clés vous est envoyé par message avant votre arrivée : il ne figure pas sur cette page.",
    mapsCta: "Ouvrir l'itinéraire dans Google Maps",
    stepLabel: (n) => `Étape ${n}`,
    steps: {
      mollard: {
        title: "Au col du Mollard, à droite",
        text: "En arrivant au col du Mollard, repérez le vélo blanc à pois rouges exposé sur le bord de la route, puis tournez à droite sur le chemin du Châtel.",
      },
      residence: {
        title: "La résidence Le Hameau des Aiguilles",
        text: "Le chalet est dans la résidence Le Hameau des Aiguilles. Un premier parking est signalé à l'entrée : continuez à avancer plutôt que de vous y arrêter.",
      },
      parking: {
        title: "Se garer près des conteneurs",
        text: "Le mieux est d'avancer jusqu'aux conteneurs à poubelle et de se garer là : c'est le point le plus proche de l'escalier.",
      },
      escalier: {
        title: "L'escalier le long de la piscine",
        text: "En face des conteneurs, montez l'escalier qui longe la piscine (hors service).",
      },
      chalet: {
        title: "Le chalet",
        text: "Voici le chalet. L'appartement occupe le dernier étage, la partie en bois : le balcon à droite, les fenêtres des chambres à gauche. Continuez à monter et passez derrière le bâtiment.",
      },
      palier: {
        title: "Le dernier escalier",
        text: "Montez le dernier escalier : l'appartement est la deuxième porte à droite sur le palier.",
      },
      porte: {
        title: "La porte et le casier à skis",
        text: "Le casier à skis se trouve sur le même palier, juste à côté de la porte, et porte le même numéro.",
      },
      boiteAClef: {
        title: "La boîte à clés",
        text: "Elle est fixée sur le montant gauche de la porte. Faites descendre le cache noir, composez le code qui vous a été transmis, puis abaissez le bouton noir à gauche des molettes pour ouvrir. La grande clé ouvre la porte, la petite le casier à skis.",
      },
    },
    stairsNote: (steps) =>
      `Environ ${steps} marches au total entre le parking et l'appartement, en petites volées. La vue se mérite !`,
    unitNote: (unit) => `Porte ${unit} — le casier à skis porte lui aussi le ${unit}.`,
    keyBoxSecurity:
      "Pensez à refermer la boîte et à brouiller le code après chaque utilisation. Elle reste à votre disposition pendant tout le séjour.",
    manualTitle: "Le manuel de la maison",
    panelTitle: "Si le courant est coupé",
    panelIntro:
      "Normalement, quelqu'un est passé vérifier que tout fonctionne avant votre arrivée. Si ce n'est pas le cas, le tableau électrique est à côté de la porte d'entrée.",
    panelMarkers: {
      breaker:
        "Disjoncteur général. Si le courant est coupé, relevez-le vers le haut.",
      radiators: "Radiateurs. Remet le chauffage en marche.",
      waterHeater:
        "Ballon d'eau chaude. Pour forcer la chauffe, poussez le bouton de « auto » vers « 1 », une seule fois.",
    },
    panelHotWaterNote:
      "Après une coupure, l'eau chaude ne revient en général que le lendemain matin — sauf si vous forcez le ballon.",
    radiatorSwitchTitle: "Un radiateur ne chauffe pas ?",
    radiatorSwitchText:
      "Chaque radiateur, sèche-serviette compris, a un interrupteur à bascule 0 / 1 caché derrière l'appareil. Il doit être sur 1. Vérifiez-le avant de chercher plus loin : c'est la cause la plus fréquente.",
    cutleryTitle: "Où sont les couverts ?",
    cutleryText:
      "Dans le tiroir de la table, et non dans les meubles de la cuisine. C'est la question qu'on nous pose le plus souvent : maintenant vous savez.",
    coffeeTitle: "Le café",
    coffeeMachines:
      "Trois façons de le préparer : une Nespresso à capsules, une cafetière filtre, et une cafetière italienne — un moka, sans doute laissé là par un voyageur italien et resté depuis. L'Italie est à deux cols d'ici.",
    coffeeSupplies: (meters) =>
      `Quelques capsules vous attendent pour le café de l'arrivée. Pour la suite, le Sherpa du front de neige, à ${meters} m du chalet, vend capsules et café moulu. Prévoyez des filtres papier si vous visez la cafetière filtre ; pour le moka, du café moulu fin et la plaque de cuisson suffisent.`,
    coffeeShopLabel: "Faire ses courses à Albiez",
    manualsTitle: "Notices des appareils",
    manualsText:
      "Les notices des appareils électroniques sont rangées dans le tiroir du petit meuble.",
    checkoutTitle: "Avant de partir",
    checkoutIntro:
      "Le ménage de fin de séjour est inclus, mais la cuisine et la vaisselle restent à votre charge. Quelques gestes avant de refermer la porte :",
    checkoutItems: [
      "Laisser la partie cuisine propre et rangée, vaisselle faite et remise en place.",
      "Descendre les poubelles jusqu'aux conteneurs — ceux devant lesquels vous vous êtes garé en arrivant.",
      "Couper le chauffage.",
      "Fermer les volets.",
      "Éteindre les lumières et les appareils.",
      "Verrouiller la porte et le casier à skis.",
    ],
    checkoutKeysNote:
      "Remettez un trousseau dans la boîte à clés et brouillez le code, puis laissez le second bien en évidence sur la table : la boîte est trop petite pour les deux.",
    contactTitle: "Un souci ?",
    contactIntro:
      "Écrivez-nous, nous répondons généralement en moins d'une heure. Une personne est également sur place en cas de besoin.",
    whatsappCta: "WhatsApp",
    phoneCta: "Appeler",
    emailCta: "Envoyer un e-mail",
    emergencyTitle: "Numéros d'urgence",
    emergencyLabels: {
      samu: "SAMU — urgences médicales",
      police: "Police et gendarmerie",
      firefighters: "Pompiers",
      european: "Urgence européenne et secours en montagne",
    },
    closing: "Bon séjour à Albiez !",
    seo: {
      title: "Guide d'arrivée",
      description:
        "Comment rejoindre l'appartement, du col du Mollard à la boîte à clés.",
    },
  },

  common: {
    metersAway: (m) => `à ${m} m`,
    backHome: "Retour à l'accueil",
  },
};
