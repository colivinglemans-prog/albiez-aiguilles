import type { Dictionary } from "../types";
import { PROPERTY, RESORT } from "../../property";
import { LOCALE_META } from "../locales";
import { LA_CHAL, NEIGHBOURS } from "../../neighbour-resorts";

/** Les Sybelles : Saint-Sorlin-d'Arves, l'entrée la plus proche (`neighbour-resorts.ts`). */
const SYBELLES_MIN = NEIGHBOURS.find((r) => r.key === "sybelles")!.minutes![0];

/** Chiffres du domaine (`RESORT`), formatés pour la langue : jamais écrits ici. */
const n = (v: number) => v.toLocaleString(LOCALE_META.en.bcp47);

export const en: Dictionary = {
  header: {
    home: "Home",
    winter: "Winter / Ski",
    summer: "Summer / Lake",
    apartment: "The apartment",
    location: "Location",
    blog: "Guide",
    book: "Book",
    menu: "Menu",
    switchLanguage: "Change language",
  },

  home: {
    heroTitle: "Apartment at Le Hameau des Aiguilles, facing the Aiguilles d'Arves",
    heroSubtitle:
      "At 1,600 m in Albiez-Montrond, tucked away in a Maurienne chalet. Sleeps 4 to 6, with a south-east facing balcony.",
    intro:
      "On the top floor of a small chalet in the Hameau des Aiguilles residence, our family apartment opens onto a south-east facing balcony with a clear view of the Aiguilles d'Arves. The slopes, the village shops and the ski school are 250 metres away. The lake and the riding club are a few minutes on foot. We rent it all year round.",
    chooseSeason: "Two seasons, two very different stays",
    chooseSeasonSubtitle:
      "Albiez is not the same place in winter and in the warmer months. Pick yours.",
    seasonCard: {
      hiver: {
        title: "Winter on the slopes",
        description:
          `${RESORT.slopesKm} km of pistes between ${n(RESORT.altitudeMin)} and ${n(RESORT.altitudeMax)} m, the foot of the slopes 250 metres away with the ski school and the kids' club, a large ski locker on the landing and a raclette waiting when you get back.`,
        cta: "Explore the ski season",
      },
      ete: {
        title: "Summer by the lake",
        description:
          "Supervised swimming at the lake 350 metres away, a riding club at 300 metres, and hiking and mountain-bike trails starting at the door.",
        cta: "Explore the summer season",
      },
    },
    offSeasonTitle: "What about the shoulder season?",
    offSeasonText:
      "We also rent outside the busy months, when the resort goes quiet again. It is the right time for hiking, cycling, snowshoeing, or simply enjoying the view without meeting anyone — usually at the best rate of the year. To be straight about it: out of season the lifts are closed, and so are some of the village shops and restaurants, though the grocery stays open. Guests who come for the quiet are rarely disappointed, but it is worth knowing before you book.",
    offSeasonExchange:
      "Outside the seasons, the apartment is also open to home exchange on HomeExchange, for GuestPoints rather than rent. A good way to discover the Maurienne if you are a member yourself.",
    offSeasonExchangeCta: "See the home on HomeExchange",
    offSeasonSponsorCta: "Join with my referral code",
    offSeasonSponsorNote:
      "Not a member yet? Sign up with my code and we each receive 250 GuestPoints.",
    seo: {
      title: "Albiez-Montrond 4-6 guest apartment rental — Hameau des Aiguilles",
      description:
        "4-6 guest apartment in Albiez-Montrond (Savoie, 1,600 m), 250 m from the slopes, balcony facing the Aiguilles d'Arves. Winter, summer, off-season rental.",
      keywords: [
        "Albiez-Montrond rental",
        "Albiez apartment",
        "ski apartment French Alps",
        "Maurienne holiday rental",
        "apartment near slopes Albiez",
        "Aiguilles d'Arves accommodation",
        "Savoie mountain apartment 6 people",
        "family ski holiday France",
      ],
    },
  },

  seasons: {
    hiver: {
      heading: "Skiing in Albiez: an apartment 250 m from the slopes",
      tagline: (p) => `Ski area open from ${p.du} to ${p.au}`,
      intro:
        `Albiez is a family resort in the Maurienne valley — small enough to feel calm, big enough for a full week. The ski area runs from ${n(RESORT.altitudeMin)} to ${n(RESORT.altitudeMax)} metres, with ${RESORT.slopesKm} km of pistes served by ${RESORT.lifts} lifts. From the apartment, 250 metres take you to the foot of the slopes — and everything is there: the piste departure, the shops, the ski school and the Piou-Piou kids' club.`,
      highlights: [
        {
          title: "250 m to the foot of the slopes",
          description:
            "Piste departure, shops, ski school and kids' club are all gathered in the same place, five minutes on foot. One walk a day is all it takes.",
        },
        {
          title: "Large ski locker",
          description:
            "A large ski locker is yours for the stay, on the landing right outside the door.",
        },
        {
          title: "A family resort",
          description:
            `${RESORT.slopesKm} km of pistes, ${RESORT.lifts} lifts, ${n(RESORT.altitudeMin)} to ${n(RESORT.altitudeMax)} m. Enough for a week, quiet enough to learn on.`,
        },
        {
          title: "Coming back to the warm",
          description:
            "Raclette, fondue, crêpe maker and pierrade grill in the kitchen. Plus sledges for the children and a shelf of board games.",
        },
      ],
      activitiesTitle: "What to do in Albiez in winter",
      resortFacts: {
        slopes: "of pistes",
        lifts: "lifts",
      },
      activities: [
        {
          title: "The ski area, from the Échaux chairlift",
          description:
            "The Échaux chairlift starts 250 metres from the apartment and climbs from 1,600 to 1,800 m: it is the way into the ski area, and everything opens up behind it — Chef-lieu, Montrond, then the Aplanes drag lift topping out at 2,100 m. The plateau is wide, very sunny and sees little rain: a place to learn to ski in comfort, not a place to come looking for steep walls.",
          link: {
            href: "/en/guide/domaine-skiable-albiez-secteur-mollard",
            label: "The Le Mollard ski area and its lifts",
            internal: true,
          },
        },
        {
          title: "Learning to ski",
          description:
            "The ski school and the Piou-Piou club sit at the foot of the slopes, 250 metres away. When you book, choose the Le Mollard departure point: that is the one 250 metres from the apartment. Lessons fill up fast, so book as soon as your dates are set.",
          link: {
            href: PROPERTY.links.esf,
            label: "Book with ESF Albiez",
          },
        },
        {
          title: "Winter off the pistes",
          description:
            "The Le Mollard sledging run is right next to the residence, in full sun — snow cover there is not guaranteed, but when it is open it fills a whole late afternoon. Around the chalet, green spaces where children can play safely, and even sledge. Otherwise: snowshoe walks, cross-country skiing in the neighbouring resorts, dog sledding in La Toussuire, snowmobiling, paragliding, drinks in an igloo. Children's sledges are kept for you in the ski locker, on the landing.",
          link: {
            href: "/en/guide/chiens-de-traineau-albiez",
            label: "Dog sledding, in La Toussuire",
            internal: true,
          },
        },
        {
          title: "Evenings at the foot of the slopes",
          description:
            "On Tuesday evenings during the school holidays, the Albiez C'Show takes over the foot of the slopes, 250 metres away: torchlight descent with the instructors, snow groomer show, fireworks and free mulled wine. On other evenings, the Sherpa shop is a two-minute stop on the way back from skiing, skis in hand, and the fondue happens on the balcony.",
          link: {
            href: "/en/guide/albiez-c-show",
            label: "The Albiez C'Show, Tuesday nights",
            internal: true,
          },
        },
        {
          title: "Les Sybelles, the big neighbouring ski area",
          description:
            `Albiez sells a 5-day pass plus one day in Les Sybelles, valid only from La Chal, in Saint-Jean-d'Arves, about ${LA_CHAL.minutes} minutes' drive away. Without that pass, the nearest way in is Saint-Sorlin-d'Arves, ${SYBELLES_MIN} minutes away. It is France's 4th largest linked ski area and the largest in the Maurienne: 393 hectares, 136 pistes for every level and six linked resorts, from 1,100 to 2,620 m. A change of scene mid-week without changing where you sleep.`,
          link: {
            href: PROPERTY.links.sybelles,
            label: "Skiing in Les Sybelles",
          },
        },
      ],
      activitiesMore: {
        text: "The ski area, ski hire, ESF lessons, dog sledding in La Toussuire, Tuesday evenings on the snow front: the guide covers all of it article by article, with addresses and practical details.",
        label: "Read the Albiez guide",
      },
      distanceLabels: {
        frontDeNeige: "Foot of the slopes",
        slopes: "Piste departure",
        shops: "Shops",
        esf: "Ski school (ESF)",
        piouPiou: "Piou-Piou kids' club",
      },
      resortLink: {
        alt: "Albiez, la Perle des Alpes",
        label: "The Albiez resort website",
      },
      banner: {
        alt: "Skiers on the Albiez ski area, with the chalet village and snow-covered mountains behind",
        caption:
          "A very sunny ski area, the chalet village below and the Maurienne mountains behind.",
      },
      pisteMap: {
        title: "The Le Mollard sector",
        caption:
          "The arrow marks the apartment: the foot of the slopes, the ski school and the shops are 250 metres away.",
      },
      webcam: {
        title: "The snow live, right above the apartment",
        intro:
          "The Les Échaux webcam films the top of the chairlift that leaves from the Le Mollard snow front, the one you will take when you step out of the door. You can make out the Hameau des Aiguilles residence and the apartment's chalet.",
        iframeTitle: "Live webcam at the top of Les Échaux, Albiez-Montrond",
        caption: "Top of Les Échaux, 1,790 m, at the top of the chairlift closest to the apartment.",
        midday: {
          today: "It is night in Albiez: here is today's view at noon.",
          yesterday: "It is still night in Albiez: here is yesterday's view at noon.",
        },
        live: "Watch live",
        more: "Snow depth, open slopes and 6-day forecast",
      },
      seo: {
        title: "Ski rental Albiez-Montrond — apartment for 6, 250 m from slopes",
        description:
          "Apartment in Albiez-Montrond, 250 m from the slopes, ski school and kids' club. Sleeps 4 to 6, ski locker, view of the Aiguilles d'Arves.",
        keywords: [
          "ski rental Albiez",
          "Albiez-Montrond ski apartment",
          "apartment near slopes Maurienne",
          "Albiez resort accommodation",
          "family ski rental Savoie",
          "ski apartment sleeps 6",
          "Maurienne ski holiday",
        ],
      },
    },

    ete: {
      heading: "Summer in Albiez: the lake, the horses and the mountains",
      tagline: (p) => `Supervised swimming at the lake in ${p.mois}`,
      intro:
        "Albiez changes pace in summer. The lake and its supervised swimming area are 350 metres from the apartment, the riding club is at 300 metres, and hiking and mountain-bike trails start right nearby. The south-east balcony becomes the main room of the place, facing the Aiguilles d'Arves.",
      highlights: [
        {
          title: "The lake, 350 m away",
          description:
            "Supervised swimming through the summer season, a few minutes' walk from the chalet.",
        },
        {
          title: "Riding club at 300 m",
          description:
            "The village riding club runs pony rides and horse treks, right next door.",
        },
        {
          title: "Trails from the door",
          description:
            "Hiking and biking routes start nearby. Electric mountain bikes and e-scooters can be hired in the village.",
        },
        {
          title: "The south-east balcony",
          description:
            "A panoramic view of the Aiguilles d'Arves, in the sun from the morning.",
        },
      ],
      activitiesTitle: "What to do in Albiez in summer",
      activities: [
        {
          title: "Swimming at the lake",
          description:
            "Supervised swimming in July and August, 350 metres away, with a playground for the children — enough to fill the hot afternoons without taking the car.",
        },
        {
          title: "Ponies and horses",
          description:
            "The riding club is 300 metres away: pony rides for the youngest, horse treks for everyone else.",
        },
        {
          title: "Hiking",
          description:
            "Trails for every level starting from the village, with the Aiguilles d'Arves in your sights.",
        },
        {
          title: "Cycling and e-biking",
          description:
            "Electric mountain bikes and e-scooters for hire locally — climb without suffering, descend for the fun of it.",
        },
      ],
      activitiesMore: {
        text: "Waymarked hikes, the Col du Mollard by bike, the Lac du Mollard, the Rival forest, a mountain refuge: the guide covers all of it article by article, with addresses and practical details.",
        label: "Read the Albiez guide",
      },
      distanceLabels: {
        shops: "Village shops",
        riding: "Riding club",
        lake: "Lake and supervised swimming",
      },
      seo: {
        title: "Summer rental Albiez-Montrond — apartment near lake and trails",
        description:
          "Apartment for 4 to 6 in Albiez-Montrond, 350 m from the lake (supervised swimming), 300 m from the riding club. Hiking, e-biking, Aiguilles d'Arves view.",
        keywords: [
          "summer rental Albiez",
          "Maurienne summer holiday",
          "Albiez lake swimming",
          "Savoie mountain summer rental",
          "hiking Albiez-Montrond",
          "horse riding Albiez",
          "electric mountain bike Maurienne",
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
    skiPeriod: (du: string, au: string) => `Ski season from ${du} to ${au}`,
  },

  property: {
    title: "The apartment",
    subtitle:
      "On the 2nd and top floor of a chalet in the Hameau des Aiguilles residence, at over 1,600 metres.",
    sleepingTitle: "Sleeping arrangements",
    bedrooms: "Bedroom",
    alcove: "Mountain alcove",
    living: "Living room",
    bedDouble: (w, l) => `1 double bed, ${w} × ${l} cm`,
    bedBunk: (n, w, l) => `${n} bunk beds, ${w} × ${l} cm`,
    bedTrundle: (n, w, l) => `Trundle sofa bed, ${n} single beds ${w} × ${l} cm`,
    capacity: (min, max) => `${min} to ${max} guests`,
    areaCarrez: (m2) => `${m2} m² (Carrez)`,
    roomsSummary: "1 bedroom + mountain alcove",
    bedsCount: (n) => `${n} beds`,
    bathroomsCount: (n) => `${n} bathroom`,
    bathroom: "Bathroom with bathtub and hand shower, heated towel rail, separate toilet.",
    balcony:
      "South-east facing balcony with a panoramic view of the Aiguilles d'Arves.",
    amenitiesTitle: "Amenities",
    amenityGroups: [
      {
        title: "Kitchen",
        items: [
          "Hob",
          "Dishwasher",
          "Oven",
          "Microwave",
          "Fridge with freezer",
          "Toaster",
          "Nespresso espresso machine and filter coffee maker",
        ],
      },
      {
        title: "Mountain specialities",
        items: [
          "Raclette grill",
          "Fondue set",
          "Pierrade stone grill",
          "Crêpe maker",
        ],
      },
      {
        title: "Comfort",
        items: [
          "South-east balcony",
          "Bathroom with bathtub and hand shower",
          "Heated towel rail",
          "Separate toilet",
          "Ski locker on the landing",
        ],
      },
      {
        title: "Children and leisure",
        items: [
          "Children's sledges",
          "Board games",
          "Toys for children",
          "A selection of books",
          "Travel cot with mattress (on request)",
          "High chair (on request)",
          "Toddler sledge (on request)",
        ],
      },
    ],
    showAll: "Show all amenities",
    showLess: "Show less",
  },

  linen: {
    title: "The linen kit",
    subtitle: (price) =>
      `Duvets and pillows are already there. Sheets and a bath towel are optional, €${price} per person.`,
    withLinen: "With the linen kit",
    withoutLinen: "Without the linen kit",
    providedTitle: "Provided at no extra cost",
    providedIntro:
      "Duvets and pillows are waiting in the apartment, enough for six guests:",
    itemLabel: (key, count) => {
      const s = (count ?? 0) > 1 ? "s" : "";
      const labels: Record<string, string> = {
        duvetDouble: `double duvet${s}`,
        duvetSingle: `single duvet${s}`,
        pillow: `pillow${s}`,
        // Non dénombré : toujours au pluriel.
        extraBlankets: "Extra blankets",
      };
      return labels[key] ?? key;
    },
    optionTitle: "Optional",
    optionIntro: (price) =>
      `For €${price} per person the linen is waiting for you in the apartment. Tick the “linen kit” option on the payment page.`,
    optionItems: ["Sheets and pillowcases", "One bath towel per person"],
    notMadeNote:
      "Beds are not made up on arrival: the linen is left out for you to put on.",
    byoNote:
      "Would rather bring your own sheets and towels? That is perfectly fine, and common practice in the mountains. Plan for one 160 × 190 double bed and 80 × 190 single beds.",
  },

  practical: {
    title: "Practical information",
    accessTitle: "Arrival and access",
    stepsWarning:
      "The residence's free car park is 50 metres from the apartment, steps included: the path climbs in short flights of steps, about fifty in all. That is the price of the view — but better to know before you book, with a pushchair or heavy luggage.",
    parking: "Free outdoor parking 50 metres from the apartment, steps included. The path and steps are cleared of snow, though some may remain after a heavy snowfall.",
    keyBox:
      "Key box: arrive and leave on your own, no check-in appointment needed (arrival from 4 pm, departure before 10 am).",
    skiLocker: "Large ski locker on the landing.",
    onSiteContact: "Someone is on site should anything go wrong.",
    servicesTitle: "Services",
    cleaning:
      "End-of-stay cleaning included, excluding the kitchen and washing-up which remain your responsibility.",
    linen: (price) => `Bed and bath linen optional, €${price} per person.`,
    bringYourOwnTitle: "Worth packing",
    bringYourOwn: [
      "Dishwasher tablets",
      "50 L bin bags",
      "Toilet paper",
      "Nespresso capsules",
    ],
    rulesTitle: "House rules",
    noPets: "Pets are not allowed.",
    noSmoking: "Non-smoking apartment.",
    babyKitTitle: "Baby kit, free on request",
    babyKit:
      "No minimum age: the apartment suits the youngest guests. The kit is lent at no extra charge — please tell us at booking which equipment you need.",
    babyKitItems: ["Travel cot with mattress", "High chair", "Baby sledge"],
  },

  location: {
    title: "Where the apartment is",
    subtitle:
      "Chemin du Châtel, 73300 Albiez-Montrond — quiet, in the Maurienne valley.",
    resortTitle: "The Albiez ski area",
    resortDescription:
      `A family resort in the Maurienne, between ${n(RESORT.altitudeMin)} and ${n(RESORT.altitudeMax)} metres. Enough pistes for a week, few enough people to learn to ski on them.`,
    openMaps: "Open in Google Maps",
    altitudeLabel: "Apartment altitude",
    resortStats: {
      slopes: "of pistes",
      lifts: "ski lifts",
      altitude: "altitude",
    },
  },

  calendar: {
    loading: "Loading availability…",
    previousMonth: "Previous month",
    nextMonth: "Next month",
    close: "Close",
    clear: "Clear",
    bookNow: "Book now",
    adults: "Adults",
    children: "Children",
    selectCheckOut: "Select your check-out date",
    directDiscount: "Direct rate, cheaper than on the booking platforms",
    nights: (n) => `${n} night${n > 1 ? "s" : ""}`,
    minStayNote: (n) => `(minimum ${n} nights)`,
    capacityNote: (max) => `Up to ${max} guests.`,
    summary: (nights, checkIn, checkOut, adults, children) =>
      `${nights} night${nights > 1 ? "s" : ""} — ${checkIn} to ${checkOut} · ${adults} adult${adults > 1 ? "s" : ""}${children > 0 ? `, ${children} child${children > 1 ? "ren" : ""}` : ""}`,
    monthNames: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    dayNames: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  },
  booking: {
    title: "Availability and booking",
    subtitle: "Book directly, with no middleman.",
    bookOnAirbnb: "Book on Airbnb",
    contactUs: "Write to us",
    conditions:
      "Full payment at booking. Free cancellation up to 14 days before arrival, 50% refund between 14 and 7 days, none after.",
  },

  awards: {
    title: "Awards",
    subtitle: "What the booking platforms make of the stays spent here.",
    bookingLabel: "Traveller Review Award",
    yearLabel: (year) => `${year} edition`,
    outOf: (scale) => `out of ${scale}`,
    consecutive: "Awarded two years running by Booking.com",
  },

  superhost: {
    title: "Alexandre is a Superhost on Airbnb",
    description:
      "Superhosts are experienced, highly rated hosts who are committed to providing excellent stays.",
    profileLink: (n) => `Browse my ${n} reviews on my Airbnb profile`,
  },

  guestFavourite: {
    title: "A Guest Favourite apartment on Airbnb",
    description:
      "Guest Favourites are among the most loved homes on Airbnb, based on ratings, reviews and reliability.",
  },

  host: {
    title: "Your host: Alexandre",
    badge: "Superhost",
    experience: (years) => `${years} years hosting in Albiez`,
    about: "About Alexandre",
    aboutText:
      "Engineer, geek, sportsman and handyman, I have been a Superhost for several years.\nI am committed to offering clean, comfortable and perfectly functional accommodation.\nI stay available and responsive, while leaving you plenty of independence.",
    languages: "Languages",
    languagesValue: "French, English",
    responseRate: "Response rate",
    responseRateValue: "Quick response — usually within an hour",
    emailCta: "Write to me",
    airbnbCta: "Contact me on Airbnb",
    whatsappCta: "WhatsApp",
    whatsappMessage:
      "Hello Alexandre, I am interested in your apartment in Albiez.",
  },

  reviews: {
    title: "What guests say",
    subtitle: (count) => `${count} reviews on Airbnb`,
    guestFavourite: "Guest Favourite",
    guestFavouriteNote:
      "One of the most loved homes on Airbnb, based on ratings, reviews and listing reliability.",
    outOf: "out of 5",
    categories: {
      cleanliness: "Cleanliness",
      accuracy: "Accuracy",
      checkIn: "Check-in",
      communication: "Communication",
      location: "Location",
      value: "Value",
    },
    showAll: (count) => `Show all ${count} reviews`,
    showLess: "Show less",
    seeOnAirbnb: "Read all reviews on Airbnb",
    empty: "No reviews yet for this season.",
    hostReply: "Reply from Alexandre",
    filter: {
      label: "Filter by period",
      all: "All",
      hiver: "Ski season",
      ete: "Summer season",
      "hors-saison": "Off season",
      offSeasonNote:
        "Stays outside the resort's opening periods: lifts closed, and some village shops too. The resort is markedly quieter then.",
    },
  },

  gallery: {
    title: "In pictures",
    empty: "Photos for this season are coming very soon.",
    showAll: (count) => `Show all ${count} photos`,
    previous: "Previous photo",
    next: "Next photo",
    close: "Close",
    counter: (i, total) => `${i} / ${total}`,
    expand: "Enlarge",
    zoomIn: "Actual size",
    zoomOut: "Fit to screen",
  },

  spaces: {
    subtitle:
      "A room-by-room tour. The living area, kitchenette and dining space share one open room, facing south-east onto the balcony.",
    photoCount: (count) => (count > 1 ? `${count} photos` : "1 photo"),
    list: {
      salon: {
        title: "Living area",
        amenities: [
          "Trundle sofa bed",
          "Board games",
          "Books and toys for children",
          "Heating",
        ],
      },
      kitchenette: {
        title: "Kitchenette",
        amenities: [
          "Hob",
          "Oven",
          "Microwave",
          "Dishwasher",
          "Fridge with freezer",
          "Nespresso espresso machine and filter coffee maker",
          "Toaster",
          "Crockery, cutlery and wine glasses",
          "Smoke alarm",
        ],
      },
      "espace-repas": {
        title: "Dining space",
        amenities: [
          "Dining table",
          "Raclette, fondue, pierrade and crêpe makers",
          "Heating",
        ],
      },
      chambre: {
        title: "Bedroom",
        amenities: [
          "Double bed",
          "Wardrobe space and hangers",
          "Extra pillows and blankets",
          "Travel cot (on request)",
          "Heating",
        ],
      },
      "coin-montagne": {
        title: "Mountain nook",
        amenities: ["Bunk beds", "Heating"],
      },
      "salle-de-bains": {
        title: "Bathroom",
        amenities: [
          "Bathtub with hand shower",
          "Hot water",
          "Heated towel rail",
          "Drying rack",
          "Separate toilet",
          "Cleaning products",
        ],
      },
      balcon: {
        title: "Balcony",
        amenities: [
          "South-east facing",
          "View of the Aiguilles d'Arves",
          "Table and chairs",
          "Sledges",
        ],
      },
      exterieur: {
        title: "Outside",
        amenities: [
          "Ski locker on the landing",
          "Outdoor parking",
          "Green spaces around the chalet",
          "Le Hameau des Aiguilles residence",
        ],
      },
    },
  },

  blog: {
    heading: "The Albiez guide",
    subheading:
      "What regulars know about Albiez-Montrond: waymarked walks, ski hire, village shops, summer activities and the resort's evening events.",
    seasonBadge: { hiver: "Winter", ete: "Summer" },
    yearRoundBadge: "All year",
    filter: {
      label: "Filter the guide by season",
      all: "All",
      hiver: "Winter",
      ete: "Summer",
      note: (s, y) => `${s} article${s > 1 ? "s" : ""} for this season, then ${y} that apply all year round (grey badge): shops, hikes, family.`,
    },
    stage: {
      "reserver": { title: "Choosing Albiez and your week", intro: "The ski area, the big events and what people come here for." },
      "preparer": { title: "Planning your stay", intro: "What to book or organise before you come." },
      "sur-place": { title: "During your stay", intro: "Activities, outings and good addresses in the village." },
    },
    back: "← Back to the guide",
    relatedTitle: "Read next",
    photoCredit: "Photo:",
    event: {
      label: "Next edition",
      toBeConfirmed: (periode) => `Dates not published yet — ${periode}`,
      stay: (du, au) => `Suggested stay: ${du} to ${au}`,
      button: "Check availability",
    },
    cta: {
      title: "Staying in Albiez",
      text: "Our apartment sits in the Mollard hamlet, 250 m from the slopes and from the start of the trails. Sleeps up to 6, south-east-facing balcony looking straight at the Aiguilles d'Arves.",
      button: "Check availability",
    },
    seo: {
      title: "Albiez-Montrond guide — walks, skiing, shops and activities",
      description:
        "Waymarked walks, ski hire, ski school, village shops, the Mollard lake and pass: a practical guide to Albiez-Montrond (Savoie) by regulars of the resort.",
      keywords: [
        "Albiez-Montrond guide",
        "things to do in Albiez",
        "hiking Albiez-Montrond",
        "Albiez ski resort Maurienne",
        "Aiguilles d'Arves",
      ],
    },
  },

  footer: {
    navigation: "Navigation",
    contact: "Contact",
    legal: "Legal information",
    conditions: "Booking conditions",
    prices: "Prices and availability",
    copyright: "All rights reserved.",
    tagline: "Mountain apartment in Albiez-Montrond, Savoie, France.",
  },

  longStay: {
    heading: "Long stays in Albiez, out of season",
    intro:
      "The flat is let by the week during the holidays. The rest of the year it stands empty — and that is exactly when a stay of several weeks makes sense, for anyone working in the valley who would rather come home to quiet at 1,600 metres than to the side of a road.",
    windows: (ouverture, fermeture) =>
      `The ski area opens from ${ouverture} to ${fermeture}. That leaves two quiet windows: from the area closing until the end of June, then from September until the December re-opening. Those periods, and only those, are when we offer long stays.`,
    worksiteTitle: "The Lyon-Turin project",
    worksiteText:
      "The Lyon-Turin base tunnel brings many workers to the Maurienne, often for several weeks or several months. For them, finding somewhere to live in the valley is one of the first questions. The access adits at Saint-Martin-la-Porte and La Praz are a little further up the same valley, on the same road — we have not measured those journeys ourselves, but they remain valley commutes.",
    commute: (km, minutes) =>
      `Saint-Jean-de-Maurienne is ${km} km away, about twenty minutes downhill — ${minutes} minutes to be exact, on a road cleared all winter.`,
    flatTitle: "What the flat is worth over several weeks",
    flatItems: [
      "Three separate sleeping spaces: ideal for two, or even three people, each with their own privacy.",
      "A full kitchen, oven and dishwasher: you will not be eating out six nights a week.",
      "A south-east-facing balcony looking at the Aiguilles d'Arves, and the silence of a village of 300 people.",
      "Free parking and a key box: you come and go under your own steam, no appointment needed.",
      "1,600 metres of altitude, meaning cool nights in summer and dry air all year.",
    ],
    afterWorkTitle: "Getting out in the evening and at weekends",
    afterWorkText:
      "This is what separates Albiez from a room at the bottom of the valley. Six waymarked walks start from the village, from forty minutes to three and a half hours. The Col du Mollard sits at the edge of the hamlet for anyone who rides, and the Espace Trail of the Aiguilles d'Arves country holds 550 kilometres of waymarked routes a quarter of an hour away. And there is the view, as far as the eye goes, which asks nothing more than opening the balcony door.",
    afterWorkLink: "Everything there is to do, in our guide",
    servicesTitle: "What comes with a long stay",
    servicesItems: [
      "Bed linen and bath towels optional, €15 per person, to be chosen when you book.",
      "Cleaning every fortnight, more often if needed, with a change of linen if you took the linen option.",
      "Invoice made out to the company or agency making the booking.",
      "Payment by card or bank transfer.",
      "Non-smoking flat.",
    ],
    laundryText:
      "There is no washing machine in the apartment: you start a load on your way back from the site or from work in the valley, and combine it with the food shopping.",
    laundryLink: "Laundrettes near Albiez",
    limitsTitle: "What we do not offer",
    limitsText:
      "Neither the winter school holidays nor July and August: those go to holidaymakers, that is our trade and we do not bend it. We do not let single rooms or shares either — it is the whole flat, for one person or for a team that gets on.",
    bookingTitle: "Booking",
    bookingText:
      "Free dates are on our calendar and booking is direct, with no agency in between. If you are booking for an employee or a team and need a quote and then an invoice in the company's name, write to us — it is the most common case and we are used to it.",
    bookingCta: "Check availability",
    whatsappCta: "Request a quote on WhatsApp",
    contactCta: "Request a quote by e-mail",
    quoteSubject: "Quote request — long stay in Albiez",
    quoteBody:
      "Hello,\n\nI would like a quote for a long stay in Albiez-Montrond.\n\n- Dates:\n- Number of people:\n- Company:\n- Billing address:\n\nThank you.",
    quoteWhatsApp:
      "Hello, I would like a quote for a long stay in Albiez. Dates: … / Number of people: … / Company: … / Billing address: …",
    seo: {
      title: "Long-term stay in the Maurienne — Lyon-Turin project | Albiez",
      description:
        "Furnished flat in Albiez-Montrond, 18 km from Saint-Jean-de-Maurienne, for stays of several weeks off-season. Optional linen, cleaning, company invoice.",
      keywords: [
        "Lyon-Turin project accommodation",
        "long term rental Maurienne",
        "furnished flat Saint-Jean-de-Maurienne",
        "contractor accommodation company invoice",
        "worker accommodation Lyon-Turin",
      ],
    },
  },
  residence: {
    heading: "Le Hameau des Aiguilles residence, Albiez-Montrond",
    intro: "The Le Hameau des Aiguilles residence stands at the Col du Mollard, chemin du Châtel, in Albiez-Montrond (73300), facing the Aiguilles d'Arves. It is 250 m from the shops. It is made up of 24 traditional chalets, each with several apartments, on a hillside crossed by a road and its car park.",
    ownersTitle: "165 apartments, all privately owned",
    ownersIntro: "All 165 apartments in the residence belong to private owners. Each owner decides how to rent their apartment:",
    ownersItems: [
      "about 70 owners have entrusted its management to VVF, which rents them under the name “Résidence Albiez-Montrond Maurienne”;",
      "the others manage it themselves: some rent it on Airbnb or Booking, others directly;",
      "and some do not rent it at all, keeping it for themselves, their family and friends."
    ],
    managersTitle: "Mona Lisa and Maeva no longer manage the residence",
    managersText: "The names “Résidence Mona Lisa” and “Maeva” still appear in old directories, booking pages and old reviews. Neither company operates in the residence any more: owners who hand over the management of their apartment today do so to VVF. You can no longer book through Mona Lisa or Maeva.",
    poolTitle: "The swimming pool is closed",
    poolText: "The residence's swimming pool has been out of service for several years: it no longer meets safety standards and no work is planned. Some listings online still show it.",
    onSiteTitle: "On site",
    onSiteItems: [
      "Free outdoor parking.",
      "Green spaces around the chalets, where children play, and go sledging in winter.",
      "No playground in the residence: the nearest one is at the Mollard lake, 350 m away."
    ],
    flatTitle: "Our apartment in the residence",
    photoAlt: "The chalets of the Le Hameau des Aiguilles residence under snow, in Albiez-Montrond",
    flatText: "Our apartment is on the 2nd and top floor of one of the chalets. What our guests find there:",
    flatItems: [
      "An open view of the Aiguilles d'Arves from the south-east-facing balcony.",
      "Everything on foot: the snow front, the slopes, the French Ski School (ESF) and the supermarket are 250 m away, the Mollard lake a few minutes' walk.",
      "Designed for 4, up to 6 guests: a separate bedroom, a mountain nook with bunk beds and a trundle sofa bed.",
      "A fully equipped kitchen with dishwasher and Nespresso machine, and everything for raclette, fondue, crêpes and stone grill.",
      "A private ski locker on the landing, right next to the door, with sledges for the children.",
      "A baby kit on request: travel cot, high chair and baby sledge."
    ],
    flatBooking: "We rent it directly, and also on Airbnb and Booking.",
    flatCta: "Discover the apartment",
    bookingCta: "See availability and book",
    seo: {
      title: "Le Hameau des Aiguilles residence, Albiez-Montrond | Albiez",
      description: "The Hameau des Aiguilles residence at the Col du Mollard: 24 chalets, 165 private apartments, VVF management, pool closed, Mona Lisa and Maeva gone.",
      keywords: [
        "Hameau des Aiguilles Albiez",
        "Hameau des Aiguilles residence",
        "Chalets du Hameau des Aiguilles",
        "Mona Lisa Albiez-Montrond",
        "VVF Albiez-Montrond"
      ]
    }
  },

  legal: {
    title: "Legal notice",
    description:
      "Legal notice for the Albiez-Montrond apartment website (Savoie, French Alps): publisher SCI JUARISAL, website hosting, contact and personal data.",
    editorTitle: "Site publisher",
    hostTitle: "Hosting",
    dataTitle: "Personal data",
    dataText:
      "Browsing this site is anonymous: traffic statistics cannot identify you. If you book the apartment, we use the details of your booking passed on by the platform or entered during a direct booking — first name, language, country and, for a direct booking, email address — to send you the messages you need for your stay (arrival information, key box code, departure instructions). This processing is necessary to perform your booking. This data stays in our booking management tool (Beds24); messages for a direct booking are routed through our email provider's mail server (OVHcloud). It is neither stored by this site nor shared with third parties. For any question about your data, or to exercise your rights of access, rectification, erasure, objection and restriction, write to the address above. You may also lodge a complaint with the CNIL, the French data protection authority (cnil.fr).",
    labels: {
      legalName: "Legal name",
      legalForm: "Legal form",
      siren: "SIREN",
      siret: "Head office SIRET",
      capital: "Share capital",
      office: "Registered office",
      ape: "APE code",
      contact: "Contact",
    },
  },

  guide: {
    title: "Arrival guide",
    intro:
      "From the Col du Mollard to the apartment door, the way there in pictures. Allow five minutes from the pass.",
    codeNote:
      "The key box code is sent to you by message before you arrive — it is never published on this page.",
    mapsCta: "Open the route in Google Maps",
    stepLabel: (n) => `Step ${n}`,
    steps: {
      mollard: {
        title: "At the Col du Mollard, turn right",
        text: "As you reach the Col du Mollard, look for the white bike with red polka dots displayed by the roadside, then turn right onto Chemin du Châtel.",
      },
      residence: {
        title: "Le Hameau des Aiguilles",
        text: "The chalet stands in the Hameau des Aiguilles residence. A first car park is signposted at the entrance: keep driving rather than stopping there.",
      },
      parking: {
        title: "Park by the bins",
        text: "Drive on to the waste containers and park there: it is the closest spot to the staircase.",
      },
      escalier: {
        title: "The staircase along the pool",
        text: "Facing the containers, climb the staircase that runs along the swimming pool (out of service).",
      },
      chalet: {
        title: "The chalet",
        text: "Here is the chalet. The apartment is on the top floor, the wooden part: the balcony on the right, the bedroom windows on the left. Keep climbing and walk around the back.",
      },
      palier: {
        title: "The last staircase",
        text: "Climb the last staircase: the apartment is the second door on the right on the landing.",
      },
      porte: {
        title: "The door and the ski locker",
        text: "The ski locker is on the same landing, right next to the door, and carries the same number.",
      },
      boiteAClef: {
        title: "The key box",
        text: "It is fixed to the left door frame. Slide the black cover down, dial the code you were given, then push down the black button to the left of the dials to open it. The large key opens the door, the small one the ski locker.",
      },
    },
    stairsNote: (steps) =>
      `About ${steps} steps in all between the car park and the apartment, in short flights. The view has to be earned!`,
    unitNote: (unit) => `Door ${unit} — the ski locker is also marked ${unit}.`,
    keyBoxSecurity:
      "Please close the box and scramble the dials after each use. It stays available to you throughout your stay.",
    manualTitle: "House manual",
    panelTitle: "If the power goes out",
    panelIntro:
      "Someone will normally have checked that everything works before you arrive. If not, the electrical panel is next to the front door.",
    panelMarkers: {
      breaker: "Main breaker. If the power is off, flip it back up.",
      radiators: "Radiators. Switches the heating back on.",
      waterHeater:
        "Water heater. To force a heating cycle, push the switch from “auto” up to “1”, once.",
    },
    panelHotWaterNote:
      "After a power cut, hot water usually only comes back the next morning — unless you force the tank.",
    radiatorSwitchTitle: "A radiator not heating?",
    radiatorSwitchText:
      "Every radiator, towel rail included, has a 0 / 1 rocker switch hidden behind it. It needs to be on 1. Check that before looking any further: it is by far the most common cause.",
    cutleryTitle: "Where is the cutlery?",
    cutleryText:
      "In the table drawer, not in the kitchen units. It is the question we get asked most often — now you know.",
    coffeeTitle: "Coffee",
    coffeeMachines:
      "Three ways to make it: a Nespresso capsule machine, a filter coffee maker, and an Italian moka pot — most likely left behind by an Italian guest and never claimed since. Italy is two mountain passes from here.",
    coffeeSupplies: (meters) =>
      `A few capsules are waiting for you, enough for the coffee you will want on arrival. After that, the Sherpa supermarket by the slopes, ${meters} m from the chalet, sells both capsules and ground coffee. Bring paper filters if you are aiming for the filter machine; for the moka pot, finely ground coffee and the hob are all it takes.`,
    coffeeShopLabel: "Food shopping in Albiez",
    manualsTitle: "Appliance manuals",
    manualsText:
      "The manuals for the electronic appliances are kept in the drawer of the small cabinet.",
    checkoutTitle: "Before you leave",
    checkoutIntro:
      "The end-of-stay cleaning is included, but the kitchen and the washing-up are yours to handle. A few things before you close the door:",
    checkoutItems: [
      "Leave the kitchen area clean and tidy, dishes washed and put away.",
      "Take the rubbish down to the containers — the ones you parked in front of when you arrived.",
      "Turn the heating off.",
      "Close the shutters.",
      "Switch off the lights and appliances.",
      "Lock the door and the ski locker.",
    ],
    checkoutKeysNote:
      "Put one set of keys back in the key box and scramble the dials, then leave the second set in plain sight on the table: the box is too small for both.",
    contactTitle: "Something wrong?",
    contactIntro:
      "Message us, we usually reply within the hour. Someone is also on site should you need help.",
    whatsappCta: "WhatsApp",
    phoneCta: "Call",
    emailCta: "Send an email",
    emergencyTitle: "Emergency numbers",
    emergencyLabels: {
      samu: "SAMU — medical emergencies",
      police: "Police and gendarmerie",
      firefighters: "Fire brigade",
      european: "European emergency and mountain rescue",
    },
    closing: "Enjoy your stay in Albiez!",
    seo: {
      title: "Arrival guide",
      description:
        "How to reach the apartment, from the Col du Mollard to the key box.",
    },
  },

  common: {
    metersAway: (m) => `${m} m away`,
    backHome: "Back to home",
  },
};
