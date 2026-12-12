import type { Dictionary } from "../types";
import { PROPERTY, RESORT } from "../../property";
import { LOCALE_META } from "../locales";
import { LA_CHAL, NEIGHBOURS } from "../../neighbour-resorts";

/** Les Sybelles : Saint-Sorlin-d'Arves, l'entrée la plus proche (`neighbour-resorts.ts`). */
const SYBELLES_MIN = NEIGHBOURS.find((r) => r.key === "sybelles")!.minutes![0];

/** Chiffres du domaine (`RESORT`), formatés pour la langue : jamais écrits ici. */
const n = (v: number) => v.toLocaleString(LOCALE_META.es.bcp47);

export const es: Dictionary = {
  header: {
    home: "Inicio",
    winter: "Invierno / Esquí",
    summer: "Verano / Lago",
    apartment: "El apartamento",
    location: "Ubicación",
    blog: "Guía",
    book: "Reservar",
    menu: "Menú",
    switchLanguage: "Cambiar de idioma",
  },

  home: {
    heroTitle: "Apartamento en el Hameau des Aiguilles, frente a las Aiguilles d'Arves",
    heroSubtitle:
      "A 1600 m de altitud en Albiez-Montrond, en un chalé tranquilo de la Maurienne. De 4 a 6 personas, balcón orientado al sureste.",
    intro:
      "En la última planta de un pequeño chalé de la residencia Le Hameau des Aiguilles, nuestro apartamento familiar se abre a un balcón orientado al sureste con vistas despejadas a las Aiguilles d'Arves. Las pistas, las tiendas y la escuela de esquí están a 250 metros. El lago y su club de equitación, a unos minutos a pie. Lo alquilamos todo el año.",
    chooseSeason: "Dos temporadas, dos estancias",
    chooseSeasonSubtitle:
      "Albiez no se recorre igual en invierno que en la temporada cálida. Elija la suya.",
    seasonCard: {
      hiver: {
        title: "El invierno esquiando",
        description:
          `${RESORT.slopesKm} km de pistas entre ${n(RESORT.altitudeMin)} y ${n(RESORT.altitudeMax)} m, acceso a pistas a 250 metros con la escuela de esquí y el club Piou-Piou, un amplio guardaesquís en el rellano y una raclette esperándole al volver.`,
        cta: "Descubrir la temporada de esquí",
      },
      ete: {
        title: "El verano en el lago",
        description:
          "Baño vigilado en el lago a 350 metros, club de equitación a 300 metros, salidas de senderismo y de BTT al pie del chalé.",
        cta: "Descubrir la temporada de verano",
      },
    },
    offSeasonTitle: "¿Y fuera de temporada?",
    offSeasonText:
      "También alquilamos fuera de los periodos de afluencia, cuando la estación recupera su calma. Es el buen momento para el senderismo, la bicicleta, las raquetas de nieve o simplemente para disfrutar de las vistas sin cruzarse con nadie, a menudo al mejor precio del año. Digámoslo con claridad: fuera de temporada los remontes están cerrados, y también parte de los comercios y restaurantes del pueblo; el supermercado sigue abierto. Quien viene buscando tranquilidad la encuentra, pero conviene saberlo antes de reservar.",
    offSeasonExchange:
      "Fuera de temporada, el apartamento también se ofrece en intercambio en HomeExchange, a cambio de GuestPoints en lugar de alquiler. Una buena manera de descubrir la Maurienne si usted también es miembro.",
    offSeasonExchangeCta: "Ver el alojamiento en HomeExchange",
    offSeasonSponsorCta: "Registrarse con mi código de invitación",
    offSeasonSponsorNote:
      "¿Todavía no es miembro? Si se registra con mi código, ambos recibimos 250 GuestPoints.",
    seo: {
      title:
        "Apartamento 4-6 personas Albiez-Montrond — Hameau des Aiguilles",
      description:
        "Apartamento 4-6 personas en Albiez-Montrond (Saboya, 1600 m) a 250 m de pistas, balcón frente a las Aiguilles d'Arves. Invierno, verano, temporada baja.",
      keywords: [
        "apartamento Albiez-Montrond",
        "alquiler esquí Alpes franceses",
        "apartamento esquí Saboya",
        "alquiler vacaciones Maurienne",
        "apartamento a pie de pista Francia",
        "estación de esquí Albiez alojamiento",
        "apartamento montaña 6 personas Francia",
        "vacaciones familia Alpes franceses",
        "Aiguilles d'Arves alojamiento",
        "lago Albiez baño",
      ],
    },
  },

  seasons: {
    hiver: {
      heading: "Esquí en Albiez: el apartamento a 250 m de las pistas",
      tagline: (p) => `Dominio esquiable abierto del ${p.du} al ${p.au}`,
      intro:
        `Albiez es una estación familiar de la Maurienne, a escala humana y sin colas. El dominio se extiende de ${n(RESORT.altitudeMin)} a ${n(RESORT.altitudeMax)} metros, con ${RESORT.slopesKm} km de pistas y ${RESORT.lifts} remontes. Desde el apartamento, 250 metros bastan para llegar al acceso a pistas, y allí está todo: la salida de las pistas, las tiendas, la escuela de esquí y el club Piou-Piou.`,
      highlights: [
        {
          title: "Acceso a pistas a 250 m",
          description:
            "Salida de pistas, tiendas, escuela de esquí y club Piou-Piou están reunidos en el mismo sitio, a cinco minutos a pie. Un único trayecto al día.",
        },
        {
          title: "Amplio guardaesquís",
          description:
            "Un amplio guardaesquís le espera en el rellano, junto a la puerta del apartamento.",
        },
        {
          title: "Estación familiar",
          description:
            `${RESORT.slopesKm} km de pistas, ${RESORT.lifts} remontes, de ${n(RESORT.altitudeMin)} a ${n(RESORT.altitudeMax)} m. Suficiente para una semana, lo bastante tranquila para aprender.`,
        },
        {
          title: "La vuelta al calor",
          description:
            "Raclette, fondue, crepera y piedra de asar en el apartamento. Además, trineos para los niños y juegos de mesa.",
        },
      ],
      activitiesTitle: "Qué hacer en Albiez en invierno",
      resortFacts: {
        slopes: "de pistas",
        lifts: "remontes",
      },
      activities: [
        {
          title: "El dominio, desde el telesilla de Les Échaux",
          description:
            "El telesilla de Les Échaux sale a 250 metros del apartamento y sube de 1600 a 1800 m: es la puerta de entrada al dominio, y detrás se abre todo — el Chef-lieu, Montrond y luego el telesquí de Les Aplanes, que culmina a 2100 m. La meseta es amplia, muy soleada y poco concurrida: aquí se aprende a esquiar con comodidad, no se vienen a buscar paredes.",
          link: {
            href: "/es/guide/domaine-skiable-albiez-secteur-mollard",
            label: "El dominio y los remontes del Mollard",
            internal: true,
          },
        },
        {
          title: "Empezar en la escuela de esquí",
          description:
            "La ESF y el club Piou-Piou están en el acceso a pistas, a 250 metros. Al reservar, elija la salida de Le Mollard: es la que está a 250 metros del apartamento. Las clases se llenan rápido; conviene reservar en cuanto tenga las fechas.",
          link: {
            href: PROPERTY.links.esf,
            label: "Reservar en la ESF de Albiez",
          },
        },
        {
          title: "El invierno fuera de las pistas",
          description:
            "La pista de trineos del Mollard está junto a la residencia, a pleno sol; su nieve no está garantizada, pero cuando abre llena una tarde entera. Alrededor del chalé hay zonas verdes donde los niños juegan seguros, e incluso se tiran en trineo. Además: raquetas de nieve, esquí de fondo en las estaciones vecinas, trineos tirados por perros en La Toussuire, motos de nieve, parapente, aperitivo en un iglú. En el guardaesquís, en el rellano, le esperan trineos para niños.",
          link: {
            href: "/es/guide/chiens-de-traineau-albiez",
            label: "Los trineos tirados por perros, en La Toussuire",
            internal: true,
          },
        },
        {
          title: "Las tardes en el acceso a pistas",
          description:
            "Los martes de vacaciones escolares, el Albiez C'Show anima el acceso a pistas a 250 metros: bajada de antorchas con los monitores, espectáculo de máquinas pisanieves, fuegos artificiales y vino caliente gratis. Las demás tardes se pasa por el Sherpa al volver de esquiar, con los esquís en la mano, y la fondue se toma en el balcón.",
          link: {
            href: "/es/guide/albiez-c-show",
            label: "El Albiez C'Show, la fiesta del martes",
            internal: true,
          },
        },
        {
          title: "Les Sybelles, el gran dominio vecino",
          description:
            `Albiez ofrece forfaits de 5 días más una jornada en Les Sybelles, válidos solo desde La Chal, en Saint-Jean-d'Arves, a unos ${LA_CHAL.minutes} min en coche. Sin ese forfait, el acceso más cercano es Saint-Sorlin-d'Arves, a ${SYBELLES_MIN} min. Es el cuarto dominio esquiable conectado de Francia y el primero de la Maurienne: 393 ha, 136 pistas de todos los niveles y seis estaciones unidas, de 1100 a 2620 m. Suficiente para cambiar de paisaje a mitad de semana sin cambiar de alojamiento.`,
          link: {
            href: PROPERTY.links.sybelles,
            label: "Esquiar en Les Sybelles",
          },
        },
      ],
      activitiesMore: {
        text: "Dominio esquiable, alquiler de esquís, clases en la ESF, trineos tirados por perros en La Toussuire, fiestas del martes: la guía lo detalla artículo por artículo, con las direcciones y la información práctica.",
        label: "Ver la guía de Albiez",
      },
      distanceLabels: {
        frontDeNeige: "Acceso a pistas",
        slopes: "Salida de las pistas",
        shops: "Tiendas",
        esf: "Escuela de esquí (ESF)",
        piouPiou: "Club infantil Piou-Piou",
      },
      resortLink: {
        alt: "Albiez, la Perla de los Alpes",
        label: "La web de la estación de Albiez",
      },
      banner: {
        alt: "Esquiadores en el dominio de Albiez, con el pueblo de chalés y las montañas nevadas al fondo",
        caption:
          "Un dominio muy soleado, el pueblo de chalés más abajo y las montañas de la Maurienne al fondo.",
      },
      pisteMap: {
        title: "El sector del Mollard",
        caption:
          "La flecha señala el apartamento: el acceso a pistas, la escuela de esquí y las tiendas están a 250 metros.",
      },
      webcam: {
        title: "La nieve en directo, justo encima del apartamento",
        intro:
          "La webcam del alto de Les Échaux graba la cima del telesilla que sale del pie de pistas de Le Mollard, el que tomará nada más salir de casa. Se distinguen la residencia Hameau des Aiguilles y el chalet del apartamento.",
        iframeTitle: "Webcam en directo desde lo alto de Les Échaux, Albiez-Montrond",
        caption: "Alto de Les Échaux, 1790 m, en la cima del telesilla más cercano al apartamento.",
        midday: {
          today: "Es de noche en Albiez: aquí está la vista de hoy a mediodía.",
          yesterday: "Todavía es de noche en Albiez: aquí está la vista de ayer a mediodía.",
        },
        live: "Ver en directo",
        more: "Altura de nieve, pistas abiertas y previsión a 6 días",
      },
      seo: {
        title:
          "Alquiler esquí Albiez-Montrond — 6 personas a 250 m de las pistas",
        description:
          "Apartamento en Albiez-Montrond, a 250 m de las pistas, la escuela de esquí y el club infantil. 4 a 6 personas, guardaesquís, vista a las Aiguilles d'Arves.",
        keywords: [
          "alquiler esquí Albiez",
          "apartamento esquí Saboya",
          "esquiar en Francia alojamiento",
          "apartamento cerca de pistas Maurienne",
          "esquí en familia Alpes franceses",
          "apartamento 6 personas estación esquí",
          "vacaciones esquí Maurienne",
          "forfait Albiez Sybelles",
        ],
      },
    },

    ete: {
      heading: "El verano en Albiez: el lago, los caballos y la montaña",
      tagline: (p) => `Baño vigilado en el lago en ${p.mois}`,
      intro:
        "En verano, Albiez cambia de ritmo. El lago con baño vigilado está a 350 metros del apartamento, el club de equitación a 300 metros, y las salidas de senderismo y de BTT quedan al alcance inmediato. El balcón orientado al sureste se convierte en la pieza principal de la casa, frente a las Aiguilles d'Arves.",
      highlights: [
        {
          title: "El lago a 350 m",
          description:
            "Baño vigilado durante el periodo estival, a unos minutos a pie del chalé.",
        },
        {
          title: "Equitación a 300 m",
          description:
            "El club de equitación del pueblo ofrece paseos en poni y salidas a caballo, al lado de casa.",
        },
        {
          title: "Senderismo y BTT desde la puerta",
          description:
            "Los itinerarios salen de las inmediaciones. Hay BTT eléctricas y patinetes eléctricos de alquiler en el pueblo.",
        },
        {
          title: "El balcón al sureste",
          description:
            "Vista panorámica de las Aiguilles d'Arves, con sol desde la mañana.",
        },
      ],
      activitiesTitle: "Qué hacer en Albiez en verano",
      activities: [
        {
          title: "Baño en el lago",
          description:
            "Baño vigilado en julio y agosto, a 350 metros, con un parque infantil. Suficiente para llenar las tardes calurosas sin coger el coche.",
        },
        {
          title: "Poni y caballo",
          description:
            "El club de equitación está a 300 metros: paseos en poni para los más pequeños, salidas a caballo para los demás.",
        },
        {
          title: "Senderismo",
          description:
            "Senderos para todos los niveles desde el pueblo, con las Aiguilles d'Arves como horizonte.",
        },
        {
          title: "Bicicleta y BTT eléctrica",
          description:
            "Alquiler de BTT eléctricas y patinetes eléctricos en el pueblo, para subir sin sufrir y bajar divirtiéndose.",
        },
      ],
      activitiesMore: {
        text: "Senderos señalizados, el col du Mollard en bicicleta, el lac du Mollard, el bosque de Le Rival, un refugio de altura: la guía lo detalla artículo por artículo, con las direcciones y la información práctica.",
        label: "Ver la guía de Albiez",
      },
      distanceLabels: {
        shops: "Tiendas del pueblo",
        riding: "Club de equitación",
        lake: "Lago con baño vigilado",
      },
      seo: {
        title:
          "Verano en Albiez-Montrond — apartamento cerca del lago y rutas",
        description:
          "Apartamento 4-6 personas en Albiez-Montrond, a 350 m del lago (baño vigilado), 300 m de la hípica. Senderos, BTT eléctrica, vista a las Aiguilles d'Arves.",
        keywords: [
          "verano Albiez alquiler",
          "vacaciones verano Alpes franceses",
          "lago Albiez baño vigilado",
          "apartamento montaña verano Saboya",
          "senderismo Albiez-Montrond",
          "equitación Albiez",
          "BTT eléctrica Maurienne",
          "vacaciones familia montaña verano",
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
    skiPeriod: (du: string, au: string) => `Temporada de esquí del ${du} al ${au}`,
  },

  property: {
    title: "El apartamento",
    subtitle:
      "En la 2.ª y última planta de un chalé de la residencia Le Hameau des Aiguilles, a más de 1600 metros de altitud.",
    sleepingTitle: "Las plazas para dormir",
    bedrooms: "Dormitorio",
    alcove: "Rincón de montaña",
    living: "Salón",
    bedDouble: (w, l) => `1 cama doble de ${w} × ${l} cm`,
    bedBunk: (n, w, l) => `${n} camas superpuestas de ${w} × ${l} cm`,
    bedTrundle: (n, w, l) =>
      `Sofá cama nido, ${n} camas individuales de ${w} × ${l} cm`,
    capacity: (min, max) => `De ${min} a ${max} personas`,
    areaCarrez: (m2) => `${m2} m² útiles`,
    roomsSummary: "1 dormitorio + rincón de montaña",
    bedsCount: (n) => `${n} plazas`,
    // L'espagnol pluralise dès zéro : « 0 baños », « 1 baño ».
    bathroomsCount: (n) => (n !== 1 ? `${n} baños` : "1 baño"),
    bathroom: "Baño con bañera y ducha de mano, toallero eléctrico, aseo independiente.",
    balcony:
      "Balcón orientado al sureste con vista panorámica de las Aiguilles d'Arves.",
    amenitiesTitle: "El equipamiento",
    amenityGroups: [
      {
        title: "Cocina",
        items: [
          "Placa de cocción",
          "Lavavajillas",
          "Horno",
          "Microondas",
          "Nevera con congelador",
          "Tostadora",
          "Cafetera Nespresso y cafetera de filtro",
        ],
      },
      {
        title: "Especialidades de montaña",
        items: [
          "Raclette",
          "Fondue",
          "Piedra de asar",
          "Crepera",
        ],
      },
      {
        title: "Confort",
        items: [
          "Balcón al sureste",
          "Baño con bañera y ducha de mano",
          "Toallero eléctrico",
          "Aseo independiente",
          "Guardaesquís en el rellano",
        ],
      },
      {
        title: "Niños y ocio",
        items: [
          "Trineos para niños",
          "Juegos de mesa",
          "Juguetes para niños",
          "Una selección de libros",
          "Cuna de viaje con colchón (a petición)",
          "Trona (a petición)",
          "Trineo adaptado a los más pequeños (a petición)",
        ],
      },
    ],
    showAll: "Ver todo el equipamiento",
    showLess: "Ver menos",
  },

  linen: {
    title: "El pack de ropa de cama",
    subtitle: (price) =>
      `Los edredones y las almohadas están en el apartamento. Las sábanas y la toalla de baño son opcionales, ${price} € por persona.`,
    withLinen: "Con pack de ropa",
    withoutLinen: "Sin pack de ropa",
    providedTitle: "Incluido sin suplemento",
    providedIntro:
      "Los edredones y las almohadas le esperan en el apartamento, en número suficiente para seis personas:",
    itemLabel: (key, count) => {
      // L'espagnol pluralise dès zéro, contrairement au français, et accorde
      // l'adjectif au genre du nom : `edredón` est masculin, `almohada` féminin.
      const plural = (count ?? 0) !== 1;
      const labels: Record<string, string> = {
        duvetDouble: plural ? "edredones dobles" : "edredón doble",
        duvetSingle: plural ? "edredones individuales" : "edredón individual",
        pillow: plural ? "almohadas" : "almohada",
        // Non dénombré : toujours au pluriel.
        extraBlankets: "Mantas adicionales",
      };
      return labels[key] ?? key;
    },
    optionTitle: "Opcional",
    optionIntro: (price) =>
      `Por ${price} € por persona, la ropa de cama le espera en el apartamento. Marque la opción «kit de ropa» en la página de pago.`,
    optionItems: [
      "Sábanas y fundas de almohada",
      "Una toalla de baño por persona",
    ],
    notMadeNote:
      "Las camas no están hechas a su llegada: la ropa se pone a su disposición y usted la coloca.",
    byoNote:
      "¿Prefiere traer sus propias sábanas y toallas? Es posible, y en la montaña es incluso lo habitual. Prevea entonces ropa para una cama doble de 160 × 190 y camas individuales de 80 × 190.",
  },

  practical: {
    title: "Información práctica",
    accessTitle: "Llegada y acceso",
    stepsWarning:
      "El aparcamiento gratuito de la residencia está a 50 metros del apartamento, escalones incluidos: el camino sube por tramos cortos de escalones, unos cincuenta en total. Es el precio de las vistas, pero conviene saberlo antes de reservar si viene con carrito o equipaje pesado.",
    parking: "Aparcamiento exterior gratuito a 50 metros del apartamento, escalones incluidos. El camino y los escalones se limpian de nieve, aunque puede quedar algo tras una nevada fuerte.",
    keyBox:
      "Caja de llaves: llega y se va con total autonomía, sin cita (llegada desde las 16 h, salida antes de las 10 h).",
    skiLocker: "Amplio guardaesquís en el rellano.",
    onSiteContact: "Hay una persona en el pueblo por si surge algún problema.",
    servicesTitle: "Servicios",
    cleaning:
      "Limpieza final incluida, excepto la cocina y la vajilla, que quedan a su cargo.",
    linen: (price) =>
      `Ropa de cama y de baño opcional, ${price} € por persona.`,
    bringYourOwnTitle: "Para llevar en la maleta",
    bringYourOwn: [
      "Pastillas para el lavavajillas",
      "Bolsas de basura de 50 L",
      "Papel higiénico",
      "Cápsulas Nespresso",
    ],
    rulesTitle: "Normas",
    noPets: "No se admiten animales.",
    noSmoking: "Alojamiento para no fumadores.",
    babyKitTitle: "Kit de bebé, gratis a petición",
    babyKit:
      "Sin edad mínima: el alojamiento es adecuado para los más pequeños. El kit se presta sin suplemento; indíquenos al reservar qué material necesita.",
    babyKitItems: [
      "Cuna de viaje con colchón",
      "Trona",
      "Trineo de bebé",
    ],
  },

  location: {
    title: "Dónde está el apartamento",
    subtitle:
      "Chemin du Châtel, 73300 Albiez-Montrond — tranquilo, en el valle de la Maurienne.",
    resortTitle: "La estación de Albiez",
    resortDescription:
      `Una estación familiar de la Maurienne, entre ${n(RESORT.altitudeMin)} y ${n(RESORT.altitudeMax)} metros de altitud. Pistas suficientes para una semana, poca gente para aprender a esquiar.`,
    openMaps: "Abrir en Google Maps",
    altitudeLabel: "Altitud del alojamiento",
    resortStats: {
      slopes: "de pistas",
      lifts: "remontes mecánicos",
      altitude: "de altitud",
    },
  },

  calendar: {
    loading: "Cargando disponibilidad…",
    previousMonth: "Mes anterior",
    nextMonth: "Mes siguiente",
    close: "Cerrar",
    clear: "Borrar",
    bookNow: "Reservar",
    adults: "Adultos",
    children: "Niños",
    selectCheckOut: "Seleccione su fecha de salida",
    directDiscount: "Tarifa directa, más barata que en las plataformas",
    nights: (n) => `${n} noche${n > 1 ? "s" : ""}`,
    minStayNote: (n) => `(mínimo ${n} noches)`,
    capacityNote: (max) => `Hasta ${max} viajeros.`,
    summary: (nights, checkIn, checkOut, adults, children) =>
      `${nights} noche${nights > 1 ? "s" : ""} — del ${checkIn} al ${checkOut} · ${adults} adulto${adults > 1 ? "s" : ""}${children > 0 ? `, ${children} niño${children > 1 ? "s" : ""}` : ""}`,
    monthNames: ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"],
    dayNames: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
  },
  booking: {
    title: "Disponibilidad y reserva",
    subtitle: "Reserve directamente, sin intermediarios.",
    bookOnAirbnb: "Reservar en Airbnb",
    contactUs: "Escríbanos",
    conditions:
      "Pago íntegro al reservar. Cancelación gratuita hasta 14 días antes de la llegada, reembolso del 50 % entre 14 y 7 días, nada después.",
  },

  awards: {
    title: "Distinciones",
    subtitle:
      "Lo que las plataformas de reserva destacan de las estancias aquí.",
    bookingLabel: "Traveller Review Award",
    yearLabel: (year) => `Edición ${year}`,
    outOf: (scale) => `sobre ${scale}`,
    consecutive: "Distinguido dos años consecutivos por Booking.com",
  },

  superhost: {
    title: "Alexandre es Superanfitrión en Airbnb",
    description:
      "Los Superanfitriones son anfitriones experimentados y muy bien valorados, comprometidos a ofrecer estancias excelentes.",
    profileLink: (n) => `Ver mis ${n} valoraciones en mi perfil de Airbnb`,
  },

  guestFavourite: {
    title: "Apartamento Favorito de los huéspedes en Airbnb",
    description:
      "Los alojamientos Favoritos de los huéspedes están entre los más apreciados de Airbnb, según las valoraciones, los comentarios y la fiabilidad.",
  },

  host: {
    title: "Su anfitrión: Alexandre",
    badge: "Superanfitrión",
    experience: (years) => `${years} años recibiendo en Albiez`,
    about: "Sobre Alexandre",
    aboutText:
      "Ingeniero, aficionado a la tecnología, deportista y manitas, soy superanfitrión desde hace varios años.\nMe importa ofrecer alojamientos limpios, cómodos y perfectamente funcionales.\nEstoy disponible y respondo rápido, dejándole al mismo tiempo mucha autonomía.",
    languages: "Idiomas",
    languagesValue: "Français, English",
    responseRate: "Índice de respuesta",
    responseRateValue: "Respuesta rápida — normalmente en menos de una hora",
    emailCta: "Escribirme",
    airbnbCta: "Contactarme en Airbnb",
    whatsappCta: "WhatsApp",
    whatsappMessage:
      "Hola Alexandre, me interesa su apartamento en Albiez.",
  },

  reviews: {
    title: "Lo que dicen los viajeros",
    subtitle: (count) => `${count} comentarios en Airbnb`,
    guestFavourite: "Favorito de los huéspedes",
    guestFavouriteNote:
      "Uno de los alojamientos preferidos de los viajeros en Airbnb, según las valoraciones, los comentarios y la fiabilidad del anuncio.",
    outOf: "sobre 5",
    categories: {
      cleanliness: "Limpieza",
      accuracy: "Exactitud",
      checkIn: "Llegada",
      communication: "Comunicación",
      location: "Ubicación",
      value: "Calidad-precio",
    },
    showAll: (count) => `Ver las ${count} valoraciones`,
    showLess: "Ver menos",
    seeOnAirbnb: "Leer todas las valoraciones en Airbnb",
    empty: "Todavía no hay valoraciones para esta temporada.",
    hostReply: "Respuesta de Alexandre",
    filter: {
      label: "Filtrar por periodo",
      all: "Todas",
      hiver: "Temporada de esquí",
      ete: "Temporada de verano",
      "hors-saison": "Fuera de temporada",
      offSeasonNote:
        "Estancias fuera de los periodos de apertura del dominio: remontes cerrados y parte de los comercios también. La estación está entonces mucho más tranquila.",
    },
  },

  gallery: {
    title: "En imágenes",
    empty: "Las fotos de esta temporada llegan muy pronto.",
    showAll: (count) => `Ver las ${count} fotos`,
    previous: "Foto anterior",
    next: "Foto siguiente",
    close: "Cerrar",
    counter: (i, total) => `${i} / ${total}`,
    expand: "Ampliar",
    zoomIn: "Tamaño real",
    zoomOut: "Vista general",
  },

  spaces: {
    subtitle:
      "La visita espacio por espacio. Salón, cocina y comedor comparten la misma pieza, abierta al sureste sobre el balcón.",
    // L'espagnol pluralise dès zéro, contrairement au français.
    photoCount: (count) => (count !== 1 ? `${count} fotos` : "1 foto"),
    list: {
      salon: {
        title: "Salón",
        amenities: [
          "Sofá cama nido",
          "Juegos de mesa",
          "Libros y juguetes para niños",
          "Calefacción",
        ],
      },
      kitchenette: {
        title: "Cocina",
        amenities: [
          "Placa de cocción",
          "Horno",
          "Microondas",
          "Lavavajillas",
          "Nevera con congelador",
          "Cafetera Nespresso y cafetera de filtro",
          "Tostadora",
          "Vajilla, cubertería y copas de vino",
          "Detector de humo",
        ],
      },
      "espace-repas": {
        title: "Comedor",
        amenities: [
          "Mesa de comedor",
          "Raclette, fondue, piedra de asar y crepera",
          "Calefacción",
        ],
      },
      chambre: {
        title: "Dormitorio",
        amenities: [
          "Cama doble",
          "Armarios y perchas",
          "Almohadas y mantas adicionales",
          "Cuna de viaje (a petición)",
          "Calefacción",
        ],
      },
      "coin-montagne": {
        title: "Rincón de montaña",
        amenities: ["Camas superpuestas", "Calefacción"],
      },
      "salle-de-bains": {
        title: "Baño",
        amenities: [
          "Bañera con ducha de mano",
          "Agua caliente",
          "Toallero eléctrico",
          "Tendedero",
          "Aseo independiente",
          "Productos de limpieza",
        ],
      },
      balcon: {
        title: "Balcón",
        amenities: [
          "Orientado al sureste",
          "Vistas a las Aiguilles d'Arves",
          "Mesa y sillas",
          "Trineos",
        ],
      },
      exterieur: {
        title: "Exterior",
        amenities: [
          "Guardaesquís en el rellano",
          "Aparcamiento exterior",
          "Zonas verdes alrededor del chalé",
          "Residencia Le Hameau des Aiguilles",
        ],
      },
    },
  },

  blog: {
    heading: "La guía de Albiez",
    subheading:
      "Nuestras referencias de habituales en Albiez-Montrond: senderos señalizados, alquiler de esquís, comercios del pueblo, actividades de verano y animaciones de la estación.",
    seasonBadge: { hiver: "Invierno", ete: "Verano" },
    yearRoundBadge: "Todo el año",
    filter: {
      label: "Filtrar la guía por temporada",
      all: "Todos",
      hiver: "Invierno",
      ete: "Verano",
      note: (s, y) => `${s} artículo${s > 1 ? "s" : ""} de la temporada, y después ${y} válido${y > 1 ? "s" : ""} todo el año (etiqueta gris): tiendas, rutas, familia.`,
    },
    stage: {
      "reserver": { title: "Elegir Albiez y su semana", intro: "El dominio, las grandes citas y lo que se viene a buscar aquí." },
      "preparer": { title: "Preparar su estancia", intro: "Lo que se reserva u organiza antes de venir." },
      "sur-place": { title: "Una vez allí", intro: "Durante la estancia: actividades, salidas y buenas direcciones del pueblo." },
    },
    back: "← Volver a la guía",
    relatedTitle: "También le puede interesar",
    photoCredit: "Foto:",
    event: {
      label: "Próxima edición",
      toBeConfirmed: (periode) => `Fechas aún no publicadas — ${periode}`,
      stay: (du, au) => `Estancia recomendada: del ${du} al ${au}`,
      button: "Ver disponibilidad",
    },
    cta: {
      title: "Alojarse en Albiez",
      text: "Nuestro apartamento está en Le Mollard, a 250 m del acceso a pistas y de la salida de los senderos. Hasta 6 personas, balcón al sureste frente a las Aiguilles d'Arves.",
      button: "Ver disponibilidad",
    },
    seo: {
      title:
        "Guía de Albiez-Montrond — rutas, esquí, comercios y actividades",
      description:
        "Senderos señalizados, alquiler de esquís, escuela de esquí, comercios, lago y col du Mollard: la guía práctica de Albiez-Montrond, escrita por habituales.",
      keywords: [
        "guía Albiez-Montrond",
        "qué hacer en Albiez",
        "senderismo Albiez-Montrond",
        "estación Albiez Maurienne",
        "Aiguilles d'Arves",
      ],
    },
  },

  footer: {
    navigation: "Navegación",
    contact: "Contacto",
    legal: "Información legal",
    conditions: "Condiciones de reserva",
    prices: "Precios y disponibilidad",
    copyright: "Todos los derechos reservados.",
    tagline: "Apartamento de montaña en Albiez-Montrond, Saboya.",
  },

  longStay: {
    heading: "Estancias largas en Albiez, fuera de temporada",
    intro:
      "El apartamento se alquila por semanas durante las vacaciones. El resto del año está vacío, y es justo entonces cuando una estancia de varias semanas tiene sentido, para quien trabaja en el valle y prefiere volver por la noche a la calma de los 1 600 metros antes que al borde de la carretera.",
    windows: (ouverture, fermeture) =>
      `La estación de esquí abre del ${ouverture} al ${fermeture}. Quedan dos ventanas tranquilas: del cierre de la estación a finales de junio, y de septiembre a la reapertura de diciembre. En esos periodos, y solo en esos, ofrecemos la estancia larga.`,
    worksiteTitle: "Las obras del Lyon-Turín",
    worksiteText:
      "Las obras del túnel de base del Lyon-Turín traen a la Maurienne a muchos trabajadores, a menudo durante varias semanas o varios meses. Para ellos, encontrar alojamiento en el valle es una de las primeras preguntas. Las galerías de acceso de Saint-Martin-la-Porte y La Praz están algo más arriba en el mismo valle, sobre el mismo eje: no hemos medido esos trayectos, pero siguen siendo desplazamientos de valle.",
    commute: (km, minutes) =>
      `Saint-Jean-de-Maurienne está a ${km} km, unos veinte minutos de bajada — ${minutes} minutos exactamente, por una carretera despejada todo el invierno.`,
    flatTitle: "Lo que vale el apartamento durante varias semanas",
    flatItems: [
      "Tres espacios para dormir separados: ideal para dos, incluso tres personas, cada una con su intimidad.",
      "Una cocina completa, con horno y lavavajillas: no se cena fuera seis noches por semana.",
      "Un balcón orientado al sureste frente a las Aiguilles d'Arves, y el silencio de un pueblo de 300 habitantes.",
      "Aparcamiento gratuito y caja de llaves: se llega y se sale con total autonomía, sin cita.",
      "1 600 metros de altitud: noches frescas en verano y aire seco todo el año.",
    ],
    afterWorkTitle: "Airearse por la tarde y el fin de semana",
    afterWorkText:
      "Es lo que separa a Albiez de una habitación en el fondo del valle. Seis rutas señalizadas salen del pueblo, de cuarenta minutos a tres horas y media. El col du Mollard está a la salida del caserío para quien pedalea, y el Espace Trail del país de los Arves reúne 550 kilómetros de itinerarios señalizados a un cuarto de hora en coche. Y está el paisaje, hasta donde alcanza la vista, que solo pide abrir la puerta del balcón.",
    afterWorkLink: "Todo lo que hay que hacer, en nuestra guía",
    servicesTitle: "Lo que incluye una estancia larga",
    servicesItems: [
      "Sábanas y toallas de baño opcionales, 15 € por persona, a elegir al reservar.",
      "Limpieza cada quince días, con más frecuencia si hace falta, y cambio de sábanas si ha elegido la opción de ropa de cama.",
      "Factura a nombre de la empresa o de la agencia que reserva.",
      "Pago con tarjeta o por transferencia.",
      "Alojamiento para no fumadores.",
    ],
    laundryText:
      "No hay lavadora en el apartamento: se pone una colada al volver de la obra o del trabajo en el valle, y se combina con la compra.",
    laundryLink: "Lavanderías cerca de Albiez",
    limitsTitle: "Lo que no ofrecemos",
    limitsText:
      "Ni las vacaciones escolares de invierno ni julio y agosto: son para los veraneantes, es nuestro oficio y no lo cambiamos. Tampoco ofrecemos habitación suelta ni piso compartido: es el apartamento entero, para una persona o para un equipo que se lleve bien.",
    bookingTitle: "Reservar",
    bookingText:
      "Las fechas libres están en nuestro calendario y la reserva se hace directamente, sin intermediarios. Si reserva para un empleado o para un equipo y necesita un presupuesto y luego una factura a nombre de la empresa, escríbanos: es el caso más frecuente y estamos acostumbrados.",
    bookingCta: "Ver disponibilidad",
    whatsappCta: "Pedir presupuesto por WhatsApp",
    contactCta: "Pedir presupuesto por correo",
    quoteSubject: "Solicitud de presupuesto — estancia larga en Albiez",
    quoteBody:
      "Buenos días:\n\nQuisiera un presupuesto para una estancia larga en Albiez-Montrond.\n\n- Fechas deseadas:\n- Número de personas:\n- Empresa:\n- Dirección de facturación:\n\nGracias.",
    quoteWhatsApp:
      "Buenos días, quisiera un presupuesto para una estancia larga en Albiez. Fechas: … / Número de personas: … / Empresa: … / Dirección de facturación: …",
    seo: {
      title: "Larga estancia en la Maurienne — obras del Lyon-Turín | Albiez",
      description:
        "Apartamento en Albiez-Montrond, a 18 km de Saint-Jean-de-Maurienne, por semanas fuera de temporada. Ropa de cama opcional, limpieza, factura de empresa.",
      keywords: [
        "alojamiento obras Lyon-Turín",
        "alquiler larga duración Maurienne",
        "apartamento amueblado Saint-Jean-de-Maurienne",
        "alojamiento trabajadores factura empresa",
        "alojamiento trabajadores Lyon-Turín",
      ],
    },
  },
  residence: {
    heading: "La residencia Le Hameau des Aiguilles en Albiez-Montrond",
    intro: "La residencia Le Hameau des Aiguilles se encuentra en el Col du Mollard, chemin du Châtel, en Albiez-Montrond (73300), frente a las Aiguilles d'Arves. Está a 250 m de las tiendas. Se compone de 24 chalés típicos con varios apartamentos cada uno, en la ladera de una colina atravesada por una carretera y su aparcamiento.",
    ownersTitle: "165 apartamentos, todos de particulares",
    ownersIntro: "Los 165 apartamentos de la residencia pertenecen todos a particulares. Cada propietario decide cómo alquila su apartamento:",
    ownersItems: [
      "unos 70 propietarios han confiado su gestión a VVF, que los alquila con el nombre «Résidence Albiez-Montrond Maurienne»;",
      "los demás lo gestionan ellos mismos: algunos lo alquilan en Airbnb o Booking, otros directamente;",
      "y otros no lo alquilan y lo reservan para ellos, sus familiares y amigos."
    ],
    managersTitle: "Mona Lisa y Maeva ya no gestionan la residencia",
    managersText: "Los nombres «Résidence Mona Lisa» y «Maeva» todavía aparecen en directorios antiguos, páginas de reserva y opiniones antiguas. Ninguno de los dos gestores opera ya en la residencia: los propietarios que hoy confían la gestión de su apartamento lo hacen a VVF. Ya no se puede reservar a través de Mona Lisa ni de Maeva.",
    poolTitle: "La piscina está cerrada",
    poolText: "La piscina de la residencia está fuera de servicio desde hace varios años: ya no cumple la normativa y no hay obras previstas. Algunas fichas en internet todavía la muestran.",
    onSiteTitle: "En el lugar",
    onSiteItems: [
      "Aparcamiento exterior gratuito.",
      "Zonas verdes alrededor de los chalés, donde los niños juegan y en invierno se deslizan en trineo.",
      "No hay parque infantil en la residencia: el más cercano está en el lago del Mollard, a 350 m."
    ],
    flatTitle: "Nuestro apartamento en la residencia",
    photoAlt: "Los chalés de la residencia Le Hameau des Aiguilles bajo la nieve, en Albiez-Montrond",
    flatText: "Nuestro apartamento ocupa la 2.ª y última planta de uno de los chalés. Lo que encuentran nuestros huéspedes:",
    flatItems: [
      "Una vista despejada de las Aiguilles d'Arves desde el balcón orientado al sureste.",
      "Todo a pie: el frente de nieve, las pistas, la Escuela de Esquí Francesa (ESF) y el supermercado a 250 m, el lago del Mollard a pocos minutos.",
      "Pensado para 4, hasta 6 personas: un dormitorio cerrado, un rincón de montaña con literas y un sofá nido.",
      "Una cocina completa con lavavajillas y cafetera Nespresso, y todo para raclette, fondue, crepes y piedra (pierrade).",
      "Un guardaesquís privado en el rellano, junto a la puerta, con trineos para los niños.",
      "Un kit para bebé bajo petición: cuna de viaje, trona y trineo para bebé."
    ],
    flatBooking: "Lo alquilamos directamente, y también en Airbnb y Booking.",
    flatCta: "Descubrir el apartamento",
    bookingCta: "Ver disponibilidad y reservar",
    seo: {
      title: "Residencia Le Hameau des Aiguilles, Albiez-Montrond | Albiez",
      description: "La residencia Hameau des Aiguilles en el Col du Mollard: 24 chalés, 165 apartamentos de particulares, gestión VVF, piscina cerrada, sin Mona Lisa ni Maeva.",
      keywords: [
        "Hameau des Aiguilles Albiez",
        "residencia Hameau des Aiguilles",
        "Chalets du Hameau des Aiguilles",
        "Mona Lisa Albiez-Montrond",
        "VVF Albiez-Montrond"
      ]
    }
  },

  legal: {
    title: "Aviso legal",
    description:
      "Aviso legal del sitio web del apartamento en Albiez-Montrond (Saboya): editor SCI JUARISAL, alojamiento del sitio, contacto y datos personales.",
    editorTitle: "Editor del sitio",
    hostTitle: "Alojamiento web",
    dataTitle: "Datos personales",
    dataText:
      "La visita a este sitio es anónima: las estadísticas de visitas no permiten identificarle. Si reserva el apartamento, utilizamos los datos de su reserva transmitidos por la plataforma o introducidos en una reserva directa —nombre, idioma, país y, en una reserva directa, dirección de correo electrónico— para enviarle los mensajes útiles para su estancia (información de llegada, código de la caja de llaves, indicaciones de salida). Este tratamiento es necesario para la ejecución de su reserva. Estos datos permanecen en nuestra herramienta de gestión de reservas (Beds24); los mensajes de una reserva directa se envían a través del servidor de correo de nuestro proveedor (OVHcloud). Este sitio no los almacena ni los cede a terceros. Para cualquier cuestión relativa a sus datos, o para ejercer sus derechos de acceso, rectificación, supresión, oposición y limitación, escríbanos a la dirección indicada arriba. También puede presentar una reclamación ante la CNIL, la autoridad francesa de protección de datos (cnil.fr).",
    labels: {
      legalName: "Denominación",
      legalForm: "Forma jurídica",
      siren: "SIREN",
      siret: "SIRET de la sede",
      capital: "Capital social",
      office: "Domicilio social",
      ape: "Código APE",
      contact: "Contacto",
    },
  },

  guide: {
    title: "Guía de llegada",
    intro:
      "Del col du Mollard hasta la puerta del apartamento, el camino en fotos. Cuente cinco minutos desde el puerto.",
    codeNote:
      "El código de la caja de llaves se le envía por mensaje antes de su llegada: no figura en esta página.",
    mapsCta: "Abrir el itinerario en Google Maps",
    stepLabel: (n) => `Paso ${n}`,
    steps: {
      mollard: {
        title: "En el col du Mollard, a la derecha",
        text: "Al llegar al col du Mollard, localice la bicicleta blanca con lunares rojos expuesta al borde de la carretera y gire a la derecha por el chemin du Châtel.",
      },
      residence: {
        title: "La residencia Le Hameau des Aiguilles",
        text: "El chalé está en la residencia Le Hameau des Aiguilles. A la entrada hay un primer aparcamiento señalizado: siga adelante en lugar de detenerse allí.",
      },
      parking: {
        title: "Aparcar junto a los contenedores",
        text: "Lo mejor es avanzar hasta los contenedores de basura y aparcar allí: es el punto más cercano a la escalera.",
      },
      escalier: {
        title: "La escalera junto a la piscina",
        text: "Frente a los contenedores, suba la escalera que bordea la piscina (fuera de servicio).",
      },
      chalet: {
        title: "El chalé",
        text: "Este es el chalé. El apartamento ocupa la última planta, la parte de madera: el balcón a la derecha, las ventanas de las habitaciones a la izquierda. Siga subiendo y pase por detrás del edificio.",
      },
      palier: {
        title: "La última escalera",
        text: "Suba la última escalera: el apartamento es la segunda puerta a la derecha en el rellano.",
      },
      porte: {
        title: "La puerta y el guardaesquís",
        text: "El guardaesquís está en el mismo rellano, justo al lado de la puerta, y lleva el mismo número.",
      },
      boiteAClef: {
        title: "La caja de llaves",
        text: "Está fijada en el marco izquierdo de la puerta. Baje la tapa negra, marque el código que le hemos enviado y después baje el botón negro a la izquierda de las ruedas para abrir. La llave grande abre la puerta, la pequeña el guardaesquís.",
      },
    },
    stairsNote: (steps) =>
      `Unos ${steps} escalones en total entre el aparcamiento y el apartamento, en tramos cortos. ¡Las vistas hay que merecerlas!`,
    unitNote: (unit) =>
      `Puerta ${unit} — el guardaesquís lleva también el ${unit}.`,
    keyBoxSecurity:
      "Acuérdese de cerrar la caja y de descolocar el código después de cada uso. Queda a su disposición durante toda la estancia.",
    manualTitle: "El manual de la casa",
    panelTitle: "Si se ha cortado la corriente",
    panelIntro:
      "Normalmente, alguien ha pasado a comprobar que todo funciona antes de su llegada. Si no fuera así, el cuadro eléctrico está junto a la puerta de entrada.",
    panelMarkers: {
      breaker:
        "Interruptor general. Si se ha cortado la corriente, súbalo hacia arriba.",
      radiators: "Radiadores. Vuelve a poner en marcha la calefacción.",
      waterHeater:
        "Termo de agua caliente. Para forzar el calentamiento, empuje el botón de «auto» hacia «1», una sola vez.",
    },
    panelHotWaterNote:
      "Después de un corte, el agua caliente no suele volver hasta la mañana siguiente, salvo que fuerce el termo.",
    radiatorSwitchTitle: "¿Un radiador no calienta?",
    radiatorSwitchText:
      "Cada radiador, incluido el toallero, tiene un interruptor basculante 0 / 1 escondido detrás del aparato. Debe estar en 1. Compruébelo antes de buscar más lejos: es la causa más frecuente.",
    cutleryTitle: "¿Dónde están los cubiertos?",
    cutleryText:
      "En el cajón de la mesa, no en los muebles de la cocina. Es la pregunta que más nos hacen: ya lo sabe.",
    coffeeTitle: "El café",
    coffeeMachines:
      "Tres maneras de prepararlo: una Nespresso de cápsulas, una cafetera de filtro y una cafetera italiana — una moka, seguramente olvidada por un viajero italiano y allí quedó. Italia está a dos puertos de montaña de aquí.",
    coffeeSupplies: (meters) =>
      `Encontrará unas cápsulas para el café de la llegada. Después, el Sherpa junto a las pistas, a ${meters} m del chalet, vende cápsulas y café molido. Traiga filtros de papel si piensa usar la cafetera de filtro; para la moka, basta con café molido fino y la placa de cocina.`,
    coffeeShopLabel: "Hacer la compra en Albiez",
    manualsTitle: "Manuales de los aparatos",
    manualsText:
      "Los manuales de los aparatos electrónicos están guardados en el cajón del mueble pequeño.",
    checkoutTitle: "Antes de irse",
    checkoutIntro:
      "La limpieza final está incluida, pero la cocina y la vajilla quedan a su cargo. Unos gestos antes de cerrar la puerta:",
    checkoutItems: [
      "Dejar la zona de cocina limpia y ordenada, la vajilla lavada y guardada.",
      "Bajar la basura hasta los contenedores, los mismos ante los que aparcó al llegar.",
      "Apagar la calefacción.",
      "Cerrar las contraventanas.",
      "Apagar las luces y los aparatos.",
      "Cerrar con llave la puerta y el guardaesquís.",
    ],
    checkoutKeysNote:
      "Deje un juego de llaves en la caja y descoloque el código; el segundo, déjelo bien visible sobre la mesa: la caja es demasiado pequeña para los dos.",
    contactTitle: "¿Algún problema?",
    contactIntro:
      "Escríbanos, respondemos normalmente en menos de una hora. También hay una persona en el pueblo si hace falta.",
    whatsappCta: "WhatsApp",
    phoneCta: "Llamar",
    emailCta: "Enviar un correo",
    emergencyTitle: "Números de emergencia",
    emergencyLabels: {
      samu: "SAMU — urgencias médicas",
      police: "Policía y gendarmería",
      firefighters: "Bomberos",
      european: "Emergencia europea y rescate en montaña",
    },
    closing: "¡Buena estancia en Albiez!",
    seo: {
      title: "Guía de llegada",
      description:
        "Cómo llegar al apartamento, del col du Mollard a la caja de llaves.",
    },
  },

  common: {
    metersAway: (m) => `a ${m} m`,
    backHome: "Volver al inicio",
  },
};
