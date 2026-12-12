import type { Dictionary } from "../types";
import { PROPERTY, RESORT } from "../../property";
import { LOCALE_META } from "../locales";
import { LA_CHAL, NEIGHBOURS } from "../../neighbour-resorts";

/** Les Sybelles : Saint-Sorlin-d'Arves, l'entrée la plus proche (`neighbour-resorts.ts`). */
const SYBELLES_MIN = NEIGHBOURS.find((r) => r.key === "sybelles")!.minutes![0];

/** Chiffres du domaine (`RESORT`), formatés pour la langue : jamais écrits ici. */
const n = (v: number) => v.toLocaleString(LOCALE_META.de.bcp47);

export const de: Dictionary = {
  header: {
    home: "Startseite",
    winter: "Winter / Ski",
    summer: "Sommer / See",
    apartment: "Die Wohnung",
    location: "Lage",
    blog: "Reiseführer",
    book: "Buchen",
    menu: "Menü",
    switchLanguage: "Sprache wechseln",
  },

  home: {
    heroTitle: "Ferienwohnung im Hameau des Aiguilles mit Blick auf die Aiguilles d'Arves",
    heroSubtitle:
      "Auf 1.600 m Höhe in Albiez-Montrond, ruhig gelegen in einem Chalet in der Maurienne. 4 bis 6 Personen, Balkon nach Südosten.",
    intro:
      "Im obersten Stock eines kleinen Chalets der Residenz Le Hameau des Aiguilles öffnet sich unsere Familienwohnung auf einen nach Südosten ausgerichteten Balkon mit freiem Blick auf die Aiguilles d'Arves. Pisten, Geschäfte und Skischule liegen 250 Meter entfernt. Zum See und zum Reitzentrum sind es wenige Minuten zu Fuß. Wir vermieten das ganze Jahr über.",
    chooseSeason: "Zwei Jahreszeiten, zwei Aufenthalte",
    chooseSeasonSubtitle:
      "Albiez erlebt man im Winter anders als in der warmen Jahreszeit. Wählen Sie Ihre Saison.",
    seasonCard: {
      hiver: {
        title: "Winter zum Skifahren",
        description:
          `${RESORT.slopesKm} km Pisten zwischen ${n(RESORT.altitudeMin)} und ${n(RESORT.altitudeMax)} m, Pistenzugang in 250 Metern mit Skischule und Kinderskiclub Piou-Piou, ein großer Skischrank auf dem Treppenabsatz und ein Raclette, das nach dem Skitag auf Sie wartet.`,
        cta: "Die Skisaison entdecken",
      },
      ete: {
        title: "Sommer am See",
        description:
          "Bewachter Badebetrieb am See in 350 Metern, Reitzentrum in 300 Metern, Wander- und Mountainbike-Einstiege direkt am Chalet.",
        cta: "Die Sommersaison entdecken",
      },
    },
    offSeasonTitle: "Und in der Nebensaison?",
    offSeasonText:
      "Wir vermieten auch außerhalb der Hauptzeiten, wenn der Ort zur Ruhe kommt. Das ist die richtige Zeit für Wanderungen, Radtouren, Schneeschuhe – oder einfach für die Aussicht, ohne jemandem zu begegnen, oft zum besten Preis des Jahres. Sagen wir es offen: in der Nebensaison sind die Bergbahnen geschlossen und ein Teil der Geschäfte und Restaurants im Dorf ebenfalls; der Lebensmittelladen bleibt geöffnet. Wer die Ruhe sucht, kommt hier auf seine Kosten – aber man sollte es vor der Buchung wissen.",
    offSeasonExchange:
      "Außerhalb der Saison steht die Wohnung auch bei HomeExchange zum Tausch gegen GuestPoints statt zur Miete. Eine gute Gelegenheit, die Maurienne kennenzulernen, wenn Sie selbst Mitglied sind.",
    offSeasonExchangeCta: "Die Wohnung auf HomeExchange ansehen",
    offSeasonSponsorCta: "Mit meinem Empfehlungscode registrieren",
    offSeasonSponsorNote:
      "Noch kein Mitglied? Wenn Sie sich mit meinem Code anmelden, erhalten wir beide 250 GuestPoints.",
    seo: {
      title:
        "Ferienwohnung 4-6 Pers. Albiez-Montrond — Hameau des Aiguilles",
      description:
        "Ferienwohnung für 4-6 Personen in Albiez-Montrond (Savoyen, 1.600 m), 250 m von den Pisten, Balkon zu den Aiguilles d'Arves. Winter, Sommer, Nebensaison.",
      keywords: [
        "Ferienwohnung Albiez-Montrond",
        "Skiwohnung Savoyen",
        "Ferienwohnung Maurienne",
        "Skiurlaub Frankreich Wohnung",
        "Wohnung direkt an der Piste Albiez",
        "Skigebiet Albiez Unterkunft",
        "Ferienwohnung Französische Alpen 6 Personen",
        "Familienurlaub Maurienne",
        "Aiguilles d'Arves Unterkunft",
        "Badesee Albiez",
      ],
    },
  },

  seasons: {
    hiver: {
      heading: "Skifahren in Albiez: die Wohnung 250 m von den Pisten",
      tagline: (p) => `Skigebiet geöffnet vom ${p.du} bis ${p.au}`,
      intro:
        `Albiez ist ein familiäres Skigebiet in der Maurienne, überschaubar und ohne Warteschlangen. Es reicht von ${n(RESORT.altitudeMin)} bis ${n(RESORT.altitudeMax)} Meter, mit ${RESORT.slopesKm} km Pisten und ${RESORT.lifts} Bergbahnen. Von der Wohnung sind es 250 Meter bis zum Pistenzugang – und dort ist alles beieinander: Pistenstart, Geschäfte, Skischule und Kinderskiclub Piou-Piou.`,
      highlights: [
        {
          title: "Pistenzugang in 250 m",
          description:
            "Pistenstart, Geschäfte, Skischule und Kinderskiclub Piou-Piou liegen alle am selben Ort, fünf Minuten zu Fuß. Ein einziger Weg pro Tag.",
        },
        {
          title: "Großer Skischrank",
          description:
            "Ein großer Skischrank erwartet Sie auf dem Treppenabsatz, direkt an der Wohnungstür.",
        },
        {
          title: "Familiäres Skigebiet",
          description:
            `${RESORT.slopesKm} km Pisten, ${RESORT.lifts} Bergbahnen, von ${n(RESORT.altitudeMin)} bis ${n(RESORT.altitudeMax)} m. Genug für eine Woche, ruhig genug zum Lernen.`,
        },
        {
          title: "Heimkommen ins Warme",
          description:
            "Raclette-, Fondue-, Crêpes- und Pierrade-Gerät sind vorhanden. Dazu Schlitten für die Kinder und Gesellschaftsspiele.",
        },
      ],
      activitiesTitle: "Was man im Winter in Albiez unternimmt",
      resortFacts: {
        slopes: "Pisten",
        lifts: "Bergbahnen",
      },
      activities: [
        {
          title: "Das Skigebiet, ab dem Sessellift Les Échaux",
          description:
            "Der Sessellift Les Échaux startet 250 Meter von der Wohnung und führt von 1.600 auf 1.800 m: er ist das Tor zum Skigebiet, und dahinter öffnet sich alles – Chef-lieu, Montrond und dann der Schlepplift Les Aplanes, der auf 2.100 m endet. Das Plateau ist weit, sehr sonnig und wenig überlaufen: hier lernt man in Ruhe Skifahren, steile Wände sucht man vergebens.",
          link: {
            href: "/de/guide/domaine-skiable-albiez-secteur-mollard",
            label: "Das Skigebiet und die Bahnen am Mollard",
            internal: true,
          },
        },
        {
          title: "Anfangen in der Skischule",
          description:
            "Die französische Skischule ESF und der Kinderskiclub Piou-Piou liegen am Pistenzugang in 250 Metern. Wählen Sie bei der Buchung den Einstieg Le Mollard: das ist derjenige, der 250 Meter von der Wohnung entfernt liegt. Die Kurse füllen sich schnell – am besten buchen, sobald Ihre Daten feststehen.",
          link: {
            href: PROPERTY.links.esf,
            label: "Bei der ESF Albiez buchen",
          },
        },
        {
          title: "Winter abseits der Pisten",
          description:
            "Die Rodelbahn am Mollard liegt direkt neben der Residenz, in voller Sonne – Schneesicherheit gibt es keine, aber wenn sie offen ist, füllt sie einen ganzen Nachmittag. Rund um das Chalet gibt es Grünflächen, auf denen Kinder sicher spielen und sogar rodeln können. Dazu: Schneeschuhe, Langlauf in den Nachbarorten, Hundeschlitten in La Toussuire, Motorschlitten, Gleitschirm, Aperitif im Iglu. Kinderschlitten warten im Skischrank auf dem Treppenabsatz.",
          link: {
            href: "/de/guide/chiens-de-traineau-albiez",
            label: "Hundeschlittenfahrten, in La Toussuire",
            internal: true,
          },
        },
        {
          title: "Abende am Pistenzugang",
          description:
            "Dienstags in den Schulferien belebt die Albiez C'Show den Pistenzugang in 250 Metern: Fackelabfahrt mit den Skilehrern, Pistenraupen-Show, Feuerwerk und Glühwein zum Mitnehmen. An den anderen Abenden kehrt man mit den Skiern in der Hand ins Sherpa ein, und das Fondue kommt auf den Balkon.",
          link: {
            href: "/de/guide/albiez-c-show",
            label: "Die Albiez C'Show am Dienstagabend",
            internal: true,
          },
        },
        {
          title: "Les Sybelles, das große Nachbarskigebiet",
          description:
            `Albiez bietet Skipässe für 5 Tage plus einen Tag in Les Sybelles, die nur ab La Chal in Saint-Jean-d'Arves gelten, rund ${LA_CHAL.minutes} Autominuten entfernt. Ohne diesen Skipass ist Saint-Sorlin-d'Arves der nächste Zugang, ${SYBELLES_MIN} Minuten entfernt. Es ist das viertgrößte zusammenhängende Skigebiet Frankreichs und das größte der Maurienne: 393 ha, 136 Pisten für alle Niveaus und sechs verbundene Orte, von 1.100 bis 2.620 m. Genug, um mitten in der Woche die Kulisse zu wechseln, ohne die Wohnung zu wechseln.`,
          link: {
            href: PROPERTY.links.sybelles,
            label: "Skifahren in Les Sybelles",
          },
        },
      ],
      activitiesMore: {
        text: "Skigebiet, Skiverleih, Kurse bei der ESF, Hundeschlitten in La Toussuire, Dienstagabende: der Reiseführer behandelt all das Artikel für Artikel, mit Adressen und praktischen Hinweisen.",
        label: "Den Reiseführer für Albiez ansehen",
      },
      distanceLabels: {
        frontDeNeige: "Pistenzugang",
        slopes: "Pistenstart",
        shops: "Geschäfte",
        esf: "Skischule (ESF)",
        piouPiou: "Kinderskiclub Piou-Piou",
      },
      resortLink: {
        alt: "Albiez, die Perle der Alpen",
        label: "Die Website des Skigebiets Albiez",
      },
      banner: {
        alt: "Skifahrer im Skigebiet von Albiez, im Hintergrund das Chaletdorf und die schneebedeckten Berge",
        caption:
          "Ein ausgesprochen sonniges Skigebiet, darunter das Chaletdorf und im Hintergrund die Berge der Maurienne.",
      },
      pisteMap: {
        title: "Der Sektor Le Mollard",
        caption:
          "Der Pfeil markiert die Wohnung: Pistenzugang, Skischule und Geschäfte liegen 250 Meter entfernt.",
      },
      webcam: {
        title: "Der Schnee live, direkt über der Wohnung",
        intro:
          "Die Webcam an der Bergstation Les Échaux filmt den Gipfel des Sessellifts, der an der Talstation Le Mollard startet – der Lift, den Sie direkt vor der Haustür nehmen. Man erkennt darauf die Residenz Hameau des Aiguilles und das Chalet der Wohnung.",
        iframeTitle: "Live-Webcam an der Bergstation Les Échaux, Albiez-Montrond",
        caption: "Bergstation Les Échaux, 1.790 m, am Gipfel des Sessellifts, der der Wohnung am nächsten ist.",
        midday: {
          today: "In Albiez ist es Nacht: Hier ist die Aussicht von heute Mittag.",
          yesterday: "In Albiez ist es noch Nacht: Hier ist die Aussicht von gestern Mittag.",
        },
        live: "Live ansehen",
        more: "Schneehöhe, geöffnete Pisten und Vorhersage für 6 Tage",
      },
      seo: {
        title:
          "Skiurlaub Albiez-Montrond — Wohnung für 6, 250 m zur Piste",
        description:
          "Bergwohnung in Albiez-Montrond, 250 m von Piste, Skischule und Kinderskiclub. 4 bis 6 Personen, Skischrank, Blick auf die Aiguilles d'Arves.",
        keywords: [
          "Skiwohnung Albiez",
          "Ferienwohnung Skigebiet Savoyen",
          "Skiurlaub Maurienne",
          "Unterkunft nahe Piste Frankreich",
          "Familienskiurlaub Französische Alpen",
          "Ferienwohnung 6 Personen Skigebiet",
          "Skiwohnung günstig Savoyen",
          "Albiez Skipass Sybelles",
        ],
      },
    },

    ete: {
      heading: "Sommer in Albiez: der See, die Pferde und die Berge",
      tagline: (p) => `Bewachter Badebetrieb am See im ${p.mois}`,
      intro:
        "Im Sommer wechselt Albiez den Rhythmus. Der See mit bewachtem Badebetrieb liegt 350 Meter von der Wohnung, das Reitzentrum 300 Meter, und die Wander- und Mountainbike-Einstiege sind unmittelbar erreichbar. Der nach Südosten ausgerichtete Balkon wird zum Hauptraum der Wohnung, gegenüber den Aiguilles d'Arves.",
      highlights: [
        {
          title: "Der See in 350 m",
          description:
            "Bewachter Badebetrieb in der Sommerzeit, wenige Minuten zu Fuß vom Chalet.",
        },
        {
          title: "Reiten in 300 m",
          description:
            "Das Reitzentrum des Dorfes bietet Ponyausritte und Ausritte zu Pferd, gleich neben Ihrer Tür.",
        },
        {
          title: "Wandern und Biken ab Haustür",
          description:
            "Die Routen beginnen in unmittelbarer Nähe. E-Mountainbikes und E-Scooter können vor Ort gemietet werden.",
        },
        {
          title: "Der Südostbalkon",
          description:
            "Panoramablick auf die Aiguilles d'Arves, Sonne schon ab dem Morgen.",
        },
      ],
      activitiesTitle: "Was man im Sommer in Albiez unternimmt",
      activities: [
        {
          title: "Baden am See",
          description:
            "Bewachter Badebetrieb im Juli und August, 350 Meter entfernt, mit einem Spielplatz für die Kinder. Genug, um heiße Nachmittage zu füllen, ohne ins Auto zu steigen.",
        },
        {
          title: "Pony und Pferd",
          description:
            "Das Reitzentrum liegt 300 Meter entfernt: Ponyausritte für die Kleinsten, Ausritte zu Pferd für die anderen.",
        },
        {
          title: "Wandern",
          description:
            "Wege für jedes Niveau ab dem Dorf, mit den Aiguilles d'Arves im Blick.",
        },
        {
          title: "Rad und E-Mountainbike",
          description:
            "Verleih von E-Mountainbikes und E-Scootern vor Ort: bergauf ohne Mühe, bergab mit Vergnügen.",
        },
      ],
      activitiesMore: {
        text: "Markierte Wanderwege, der Col du Mollard mit dem Rad, der Lac du Mollard, der Wald von Le Rival, eine Berghütte: der Reiseführer behandelt all das Artikel für Artikel, mit Adressen und praktischen Hinweisen.",
        label: "Den Reiseführer für Albiez ansehen",
      },
      distanceLabels: {
        shops: "Geschäfte im Dorf",
        riding: "Reitzentrum",
        lake: "See mit bewachtem Badebetrieb",
      },
      seo: {
        title:
          "Sommerurlaub Albiez-Montrond — Wohnung nahe See und Wanderwegen",
        description:
          "Ferienwohnung für 4-6 Personen in Albiez-Montrond, 350 m vom See mit Badeaufsicht, 300 m vom Reitzentrum. Wandern, E-MTB, Blick auf die Aiguilles d'Arves.",
        keywords: [
          "Sommerurlaub Albiez",
          "Bergurlaub Sommer Maurienne",
          "Badesee Albiez bewacht",
          "Ferienwohnung Sommer Savoyen",
          "Wandern Albiez-Montrond",
          "Reiten Albiez",
          "E-Mountainbike Maurienne",
          "Familienurlaub Berge Sommer Frankreich",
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
    skiPeriod: (du: string, au: string) => `Skisaison vom ${du} bis ${au}`,
  },

  property: {
    title: "Die Wohnung",
    subtitle:
      "Im 2. und obersten Stock eines Chalets der Residenz Le Hameau des Aiguilles, auf über 1.600 Metern Höhe.",
    sleepingTitle: "Die Schlafplätze",
    bedrooms: "Schlafzimmer",
    alcove: "Schlafnische",
    living: "Wohnzimmer",
    bedDouble: (w, l) => `1 Doppelbett ${w} × ${l} cm`,
    bedBunk: (n, w, l) => `${n} Etagenbetten ${w} × ${l} cm`,
    bedTrundle: (n, w, l) =>
      `Schlafsofa mit Ausziehbett, ${n} Einzelbetten ${w} × ${l} cm`,
    capacity: (min, max) => `${min} bis ${max} Personen`,
    areaCarrez: (m2) => `${m2} m² Wohnfläche`,
    roomsSummary: "1 Schlafzimmer + Schlafnische",
    bedsCount: (n) => `${n} Schlafplätze`,
    // « Badezimmer » est invariable en allemand : le nombre suffit à marquer le pluriel.
    bathroomsCount: (n) => `${n} Badezimmer`,
    bathroom:
      "Badezimmer mit Badewanne und Handbrause, Handtuchheizkörper, separates WC.",
    balcony:
      "Nach Südosten ausgerichteter Balkon mit Panoramablick auf die Aiguilles d'Arves.",
    amenitiesTitle: "Die Ausstattung",
    amenityGroups: [
      {
        title: "Küche",
        items: [
          "Kochfeld",
          "Geschirrspüler",
          "Backofen",
          "Mikrowelle",
          "Kühlschrank mit Gefrierfach",
          "Toaster",
          "Nespresso-Maschine und Filterkaffeemaschine",
        ],
      },
      {
        title: "Bergspezialitäten",
        items: [
          "Raclette-Gerät",
          "Fondue-Set",
          "Pierrade (Steingrill)",
          "Crêpes-Gerät",
        ],
      },
      {
        title: "Komfort",
        items: [
          "Südostbalkon",
          "Badezimmer mit Badewanne und Handbrause",
          "Handtuchheizkörper",
          "Separates WC",
          "Skischrank auf dem Treppenabsatz",
        ],
      },
      {
        title: "Kinder und Freizeit",
        items: [
          "Kinderschlitten",
          "Gesellschaftsspiele",
          "Kinderspielzeug",
          "Eine Auswahl an Büchern",
          "Reisebett mit Matratze (auf Anfrage)",
          "Hochstuhl (auf Anfrage)",
          "Schlitten für Kleinkinder (auf Anfrage)",
        ],
      },
    ],
    showAll: "Die gesamte Ausstattung ansehen",
    showLess: "Weniger anzeigen",
  },

  linen: {
    title: "Das Wäschepaket",
    subtitle: (price) =>
      `Bettdecken und Kopfkissen sind vorhanden. Bettwäsche und Badetuch sind optional, ${price} € pro Person.`,
    withLinen: "Mit Wäschepaket",
    withoutLinen: "Ohne Wäschepaket",
    providedTitle: "Ohne Aufpreis vorhanden",
    providedIntro:
      "Bettdecken und Kopfkissen erwarten Sie in der Wohnung, in ausreichender Zahl für sechs Personen:",
    itemLabel: (key, count) => {
      // L'allemand pluralise à partir de zéro (« 0 Bettdecken »), contrairement au
      // français. `Kopfkissen` est invariable : c'est le nombre qui marque le pluriel.
      const plural = (count ?? 0) !== 1;
      const labels: Record<string, string> = {
        duvetDouble: plural ? "Doppelbettdecken" : "Doppelbettdecke",
        duvetSingle: plural ? "Einzelbettdecken" : "Einzelbettdecke",
        pillow: "Kopfkissen",
        // Non dénombré : toujours au pluriel.
        extraBlankets: "Zusätzliche Decken",
      };
      return labels[key] ?? key;
    },
    optionTitle: "Optional",
    optionIntro: (price) =>
      `Für ${price} € pro Person liegt die Wäsche in der Wohnung bereit. Auf der Zahlungsseite die Option „Wäschepaket“ ankreuzen.`,
    optionItems: [
      "Bettwäsche und Kopfkissenbezüge",
      "Ein Badetuch pro Person",
    ],
    notMadeNote:
      "Die Betten sind bei Ihrer Ankunft nicht gemacht: die Wäsche wird bereitgestellt, das Beziehen übernehmen Sie selbst.",
    byoNote:
      "Sie bringen lieber eigene Bettwäsche und Handtücher mit? Das ist möglich und in den Bergen sogar üblich. Rechnen Sie dann mit einem Doppelbett von 160 × 190 und Einzelbetten von 80 × 190.",
  },

  practical: {
    title: "Praktische Hinweise",
    accessTitle: "Ankunft und Zugang",
    stepsWarning:
      "Der kostenlose Parkplatz der Residenz liegt 50 Meter von der Wohnung entfernt, Stufen inbegriffen: Der Weg steigt in kurzen Treppenabschnitten an, insgesamt etwa fünfzig Stufen. Das ist der Preis für die Aussicht – aber mit Kinderwagen oder schwerem Gepäck sollte man es vor der Buchung wissen.",
    parking: "Kostenloser Außenparkplatz 50 Meter von der Wohnung, Stufen inbegriffen. Weg und Stufen werden geräumt, nach starkem Schneefall kann aber noch Schnee liegen.",
    keyBox:
      "Schlüsselbox: Sie kommen und gehen völlig selbstständig, ohne Termin (Anreise ab 16 Uhr, Abreise bis 10 Uhr).",
    skiLocker: "Großer Skischrank auf dem Treppenabsatz.",
    onSiteContact: "Eine Ansprechperson ist bei Problemen vor Ort.",
    servicesTitle: "Leistungen",
    cleaning:
      "Endreinigung inbegriffen, ausgenommen Küche und Geschirr, die Ihnen obliegen.",
    linen: (price) =>
      `Bett- und Handtuchwäsche optional, ${price} € pro Person.`,
    bringYourOwnTitle: "Ins Gepäck einplanen",
    bringYourOwn: [
      "Geschirrspültabs",
      "Müllsäcke 50 L",
      "Toilettenpapier",
      "Nespresso-Kapseln",
    ],
    rulesTitle: "Hausordnung",
    noPets: "Haustiere sind nicht erlaubt.",
    noSmoking: "Nichtraucherwohnung.",
    babyKitTitle: "Baby-Set, kostenlos auf Anfrage",
    babyKit:
      "Kein Mindestalter: die Wohnung ist für die Kleinsten geeignet. Das Set wird ohne Aufpreis überlassen – bitte teilen Sie uns bei der Buchung mit, was Sie brauchen.",
    babyKitItems: [
      "Reisebett mit Matratze",
      "Hochstuhl",
      "Babyschlitten",
    ],
  },

  location: {
    title: "Wo die Wohnung liegt",
    subtitle:
      "Chemin du Châtel, 73300 Albiez-Montrond — ruhig gelegen, im Tal der Maurienne.",
    resortTitle: "Das Skigebiet Albiez",
    resortDescription:
      `Ein familiäres Skigebiet in der Maurienne, zwischen ${n(RESORT.altitudeMin)} und ${n(RESORT.altitudeMax)} Metern Höhe. Genug Pisten für eine Woche, wenig genug Betrieb, um dort Skifahren zu lernen.`,
    openMaps: "In Google Maps öffnen",
    altitudeLabel: "Höhe der Wohnung",
    resortStats: {
      slopes: "Pisten",
      lifts: "Bergbahnen",
      altitude: "Höhe",
    },
  },

  calendar: {
    loading: "Verfügbarkeiten werden geladen…",
    previousMonth: "Vorheriger Monat",
    nextMonth: "Nächster Monat",
    close: "Schließen",
    clear: "Zurücksetzen",
    bookNow: "Jetzt buchen",
    adults: "Erwachsene",
    children: "Kinder",
    selectCheckOut: "Wählen Sie Ihr Abreisedatum",
    directDiscount: "Direktpreis, günstiger als auf den Buchungsplattformen",
    nights: (n) => `${n} Nacht${n > 1 ? "e" : ""}`,
    minStayNote: (n) => `(mindestens ${n} Nächte)`,
    capacityNote: (max) => `Bis zu ${max} Gäste.`,
    summary: (nights, checkIn, checkOut, adults, children) =>
      `${nights} Nacht${nights > 1 ? "e" : ""} — ${checkIn} bis ${checkOut} · ${adults} Erwachsene${adults > 1 ? "" : "r"}${children > 0 ? `, ${children} Kind${children > 1 ? "er" : ""}` : ""}`,
    monthNames: ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"],
    dayNames: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"],
  },
  booking: {
    title: "Verfügbarkeit und Buchung",
    subtitle: "Buchen Sie direkt, ohne Vermittler.",
    bookOnAirbnb: "Auf Airbnb buchen",
    contactUs: "Schreiben Sie uns",
    conditions:
      "Vollständige Zahlung bei Buchung. Kostenlose Stornierung bis 14 Tage vor Anreise, 50 % Erstattung zwischen 14 und 7 Tagen, danach keine.",
  },

  awards: {
    title: "Auszeichnungen",
    subtitle:
      "Was die Buchungsplattformen von den Aufenthalten hier festhalten.",
    bookingLabel: "Traveller Review Award",
    yearLabel: (year) => `Ausgabe ${year}`,
    outOf: (scale) => `von ${scale}`,
    consecutive: "Zwei Jahre in Folge von Booking.com ausgezeichnet",
  },

  superhost: {
    title: "Alexandre ist Superhost auf Airbnb",
    description:
      "Superhosts sind erfahrene, sehr gut bewertete Gastgeber, die sich für einen ausgezeichneten Aufenthalt einsetzen.",
    profileLink: (n) => `Meine ${n} Bewertungen auf meinem Airbnb-Profil ansehen`,
  },

  guestFavourite: {
    title: "Wohnung mit dem Airbnb-Gästeliebling-Abzeichen",
    description:
      "Gästelieblinge gehören zu den beliebtesten Unterkünften auf Airbnb – gemessen an Bewertungen, Kommentaren und Zuverlässigkeit.",
  },

  host: {
    title: "Ihr Gastgeber: Alexandre",
    badge: "Superhost",
    experience: (years) => `${years} Jahre Gastgeber in Albiez`,
    about: "Über Alexandre",
    aboutText:
      "Ingenieur, technikbegeistert, sportlich und handwerklich veranlagt – ich bin seit mehreren Jahren Superhost.\nMir liegt daran, saubere, komfortable und einwandfrei funktionierende Unterkünfte anzubieten.\nIch bleibe erreichbar und reagiere schnell, lasse Ihnen dabei aber viel Freiraum.",
    languages: "Sprachen",
    languagesValue: "Français, English",
    responseRate: "Antwortrate",
    responseRateValue: "Schnelle Antwort — in der Regel unter einer Stunde",
    emailCta: "Schreiben Sie mir",
    airbnbCta: "Über Airbnb kontaktieren",
    whatsappCta: "WhatsApp",
    whatsappMessage:
      "Hallo Alexandre, ich interessiere mich für Ihre Wohnung in Albiez.",
  },

  reviews: {
    title: "Was die Gäste sagen",
    subtitle: (count) => `${count} Bewertungen auf Airbnb`,
    guestFavourite: "Gästeliebling",
    guestFavouriteNote:
      "Eine der beliebtesten Unterkünfte auf Airbnb – gemessen an Bewertungen, Kommentaren und der Zuverlässigkeit des Angebots.",
    outOf: "von 5",
    categories: {
      cleanliness: "Sauberkeit",
      accuracy: "Genauigkeit",
      checkIn: "Check-in",
      communication: "Kommunikation",
      location: "Lage",
      value: "Preis-Leistung",
    },
    showAll: (count) => `Alle ${count} Bewertungen ansehen`,
    showLess: "Weniger anzeigen",
    seeOnAirbnb: "Alle Bewertungen auf Airbnb lesen",
    empty: "Für diese Saison gibt es noch keine Bewertungen.",
    hostReply: "Antwort von Alexandre",
    filter: {
      label: "Nach Zeitraum filtern",
      all: "Alle",
      hiver: "Skisaison",
      ete: "Sommersaison",
      "hors-saison": "Nebensaison",
      offSeasonNote:
        "Aufenthalte außerhalb der Öffnungszeiten des Skigebiets: Bergbahnen geschlossen, ein Teil der Geschäfte ebenfalls. Der Ort ist dann deutlich ruhiger.",
    },
  },

  gallery: {
    title: "In Bildern",
    empty: "Die Fotos dieser Saison folgen in Kürze.",
    showAll: (count) => `Alle ${count} Fotos ansehen`,
    previous: "Vorheriges Foto",
    next: "Nächstes Foto",
    close: "Schließen",
    counter: (i, total) => `${i} / ${total}`,
    expand: "Vergrößern",
    zoomIn: "Originalgröße",
    zoomOut: "Gesamtansicht",
  },

  spaces: {
    subtitle:
      "Der Rundgang Bereich für Bereich. Wohnzimmer, Küchenzeile und Essbereich teilen denselben Raum, der sich nach Südosten zum Balkon öffnet.",
    // L'allemand pluralise dès zéro, contrairement au français.
    photoCount: (count) => (count !== 1 ? `${count} Fotos` : "1 Foto"),
    list: {
      salon: {
        title: "Wohnzimmer",
        amenities: [
          "Schlafsofa mit Ausziehbett",
          "Gesellschaftsspiele",
          "Bücher und Kinderspielzeug",
          "Heizung",
        ],
      },
      kitchenette: {
        title: "Küchenzeile",
        amenities: [
          "Kochfeld",
          "Backofen",
          "Mikrowelle",
          "Geschirrspüler",
          "Kühlschrank mit Gefrierfach",
          "Nespresso-Maschine und Filterkaffeemaschine",
          "Toaster",
          "Geschirr, Besteck und Weingläser",
          "Rauchmelder",
        ],
      },
      "espace-repas": {
        title: "Essbereich",
        amenities: [
          "Esstisch",
          "Raclette, Fondue, Pierrade und Crêpes-Gerät",
          "Heizung",
        ],
      },
      chambre: {
        title: "Schlafzimmer",
        amenities: [
          "Doppelbett",
          "Schränke und Kleiderbügel",
          "Zusätzliche Kopfkissen und Decken",
          "Reisebett (auf Anfrage)",
          "Heizung",
        ],
      },
      "coin-montagne": {
        title: "Schlafnische",
        amenities: ["Etagenbetten", "Heizung"],
      },
      "salle-de-bains": {
        title: "Badezimmer",
        amenities: [
          "Badewanne mit Handbrause",
          "Warmwasser",
          "Handtuchheizkörper",
          "Wäscheständer",
          "Separates WC",
          "Reinigungsmittel",
        ],
      },
      balcon: {
        title: "Balkon",
        amenities: [
          "Nach Südosten ausgerichtet",
          "Blick auf die Aiguilles d'Arves",
          "Tisch und Stühle",
          "Schlitten",
        ],
      },
      exterieur: {
        title: "Außenbereich",
        amenities: [
          "Skischrank auf dem Treppenabsatz",
          "Außenparkplatz",
          "Grünflächen rund um das Chalet",
          "Residenz Le Hameau des Aiguilles",
        ],
      },
    },
  },

  blog: {
    heading: "Der Reiseführer für Albiez",
    subheading:
      "Unsere Anhaltspunkte als Stammgäste in Albiez-Montrond: markierte Wanderwege, Skiverleih, Geschäfte im Dorf, Sommeraktivitäten und Veranstaltungen im Skigebiet.",
    seasonBadge: { hiver: "Winter", ete: "Sommer" },
    yearRoundBadge: "Ganzjährig",
    filter: {
      label: "Reiseführer nach Saison filtern",
      all: "Alle",
      hiver: "Winter",
      ete: "Sommer",
      note: (s, y) => `${s} Artikel dieser Saison, dann ${y} ganzjährig gültige (graues Etikett): Geschäfte, Wanderungen, Familie.`,
    },
    stage: {
      "reserver": { title: "Albiez und die richtige Woche wählen", intro: "Das Skigebiet, die großen Termine und was man hier sucht." },
      "preparer": { title: "Den Aufenthalt vorbereiten", intro: "Was man vor der Anreise bucht oder organisiert." },
      "sur-place": { title: "Vor Ort", intro: "Während des Aufenthalts: Aktivitäten, Ausflüge und gute Adressen im Dorf." },
    },
    back: "← Zurück zum Reiseführer",
    relatedTitle: "Auch interessant",
    photoCredit: "Foto:",
    event: {
      label: "Nächste Ausgabe",
      toBeConfirmed: (periode) => `Termine noch nicht veröffentlicht — ${periode}`,
      stay: (du, au) => `Empfohlener Aufenthalt: ${du} bis ${au}`,
      button: "Verfügbarkeit ansehen",
    },
    cta: {
      title: "In Albiez übernachten",
      text: "Unsere Wohnung liegt am Mollard, 250 m vom Pistenzugang und vom Start der Wanderwege. Bis zu 6 Personen, Südostbalkon mit Blick auf die Aiguilles d'Arves.",
      button: "Verfügbarkeit ansehen",
    },
    seo: {
      title:
        "Reiseführer Albiez-Montrond — Wandern, Ski, Läden, Aktivitäten",
      description:
        "Markierte Wanderwege, Skiverleih, Skischule, Läden, Lac und Col du Mollard: der praktische Reiseführer für Albiez-Montrond, von Stammgästen geschrieben.",
      keywords: [
        "Reiseführer Albiez-Montrond",
        "was tun in Albiez",
        "Wandern Albiez-Montrond",
        "Skigebiet Albiez Maurienne",
        "Aiguilles d'Arves",
      ],
    },
  },

  footer: {
    navigation: "Navigation",
    contact: "Kontakt",
    legal: "Rechtliche Hinweise",
    conditions: "Buchungsbedingungen",
    prices: "Preise und Verfügbarkeit",
    copyright: "Alle Rechte vorbehalten.",
    tagline: "Bergwohnung in Albiez-Montrond, Savoyen.",
  },

  longStay: {
    heading: "Langzeitaufenthalt in Albiez, außerhalb der Saison",
    intro:
      "In den Ferien wird die Wohnung wochenweise vermietet. Den Rest des Jahres steht sie leer — und genau dann ergibt ein Aufenthalt über mehrere Wochen Sinn, für alle, die im Tal arbeiten und abends lieber in die Ruhe auf 1 600 Metern zurückkehren als an den Straßenrand.",
    windows: (ouverture, fermeture) =>
      `Das Skigebiet ist vom ${ouverture} bis zum ${fermeture} geöffnet. Es bleiben zwei ruhige Fenster: von der Schließung bis Ende Juni und von September bis zur Wiedereröffnung im Dezember. In diesen Zeiträumen, und nur in diesen, bieten wir Langzeitaufenthalte an.`,
    worksiteTitle: "Die Baustelle Lyon-Turin",
    worksiteText:
      "Die Baustelle des Basistunnels Lyon-Turin holt viele Beschäftigte in die Maurienne, oft für mehrere Wochen oder Monate. Für sie ist eine Unterkunft im Tal eine der ersten Fragen. Die Zugangsstollen von Saint-Martin-la-Porte und La Praz liegen etwas weiter oben im selben Tal, an derselben Achse — diese Fahrten haben wir nicht selbst gemessen, doch es bleiben Talwege.",
    commute: (km, minutes) =>
      `Saint-Jean-de-Maurienne liegt ${km} km entfernt, etwa zwanzig Minuten bergab — genauer ${minutes} Minuten, auf einer den ganzen Winter geräumten Straße.`,
    flatTitle: "Was die Wohnung über mehrere Wochen wert ist",
    flatItems: [
      "Drei getrennte Schlafbereiche: ideal für zwei, auch für drei Personen, jede mit ihrer Privatsphäre.",
      "Eine vollständige Küche mit Backofen und Spülmaschine: Man isst nicht sechs Abende die Woche auswärts.",
      "Ein Südostbalkon mit Blick auf die Aiguilles d'Arves und die Stille eines Dorfs mit 300 Einwohnern.",
      "Kostenloser Parkplatz und ein Schlüsselkasten: Man kommt und geht selbstständig, ohne Termin.",
      "1 600 Meter Höhe, also kühle Sommernächte und trockene Luft das ganze Jahr.",
    ],
    afterWorkTitle: "Abends und am Wochenende hinaus",
    afterWorkText:
      "Das unterscheidet Albiez von einem Zimmer im Talgrund. Sechs markierte Wanderungen beginnen im Dorf, von vierzig Minuten bis dreieinhalb Stunden. Der Col du Mollard liegt am Ortsausgang, für alle, die Rad fahren, und der Espace Trail des Aiguilles-d'Arves-Landes zählt 550 Kilometer markierte Wege, eine Viertelstunde entfernt. Und da ist die Aussicht, so weit das Auge reicht, für die man nur die Balkontür öffnen muss.",
    afterWorkLink: "Alles, was es zu tun gibt, in unserem Guide",
    servicesTitle: "Was zum Langzeitaufenthalt gehört",
    servicesItems: [
      "Bettwäsche und Badetücher optional, 15 € pro Person, bei der Buchung zu wählen.",
      "Reinigung alle vierzehn Tage, bei Bedarf häufiger, mit Wäschewechsel, wenn Sie das Wäschepaket gebucht haben.",
      "Rechnung auf den Namen der buchenden Firma oder Agentur.",
      "Zahlung per Karte oder Überweisung.",
      "Nichtraucherwohnung.",
    ],
    laundryText:
      "In der Wohnung gibt es keine Waschmaschine: Man startet eine Maschine auf dem Rückweg von der Baustelle oder der Arbeit im Tal und verbindet das mit dem Einkauf.",
    laundryLink: "Waschsalons in der Nähe von Albiez",
    limitsTitle: "Was wir nicht anbieten",
    limitsText:
      "Weder die Winterschulferien noch Juli und August: die gehören den Urlaubsgästen, das ist unser Geschäft und davon weichen wir nicht ab. Einzelzimmer oder Wohngemeinschaft bieten wir ebenfalls nicht an — es ist die ganze Wohnung, für eine Person oder für ein Team, das sich versteht.",
    bookingTitle: "Buchen",
    bookingText:
      "Die freien Termine stehen in unserem Kalender, und gebucht wird direkt, ohne Vermittler. Wenn Sie für einen Mitarbeiter oder ein Team buchen und ein Angebot sowie eine Rechnung auf den Firmennamen brauchen, schreiben Sie uns — das ist der häufigste Fall, und wir sind es gewohnt.",
    bookingCta: "Verfügbarkeit ansehen",
    whatsappCta: "Angebot über WhatsApp anfragen",
    contactCta: "Angebot per E-Mail anfragen",
    quoteSubject: "Angebotsanfrage — Langzeitaufenthalt in Albiez",
    quoteBody:
      "Guten Tag,\n\nich hätte gerne ein Angebot für einen Langzeitaufenthalt in Albiez-Montrond.\n\n- Gewünschte Termine:\n- Anzahl der Personen:\n- Firma:\n- Rechnungsanschrift:\n\nVielen Dank.",
    quoteWhatsApp:
      "Guten Tag, ich hätte gerne ein Angebot für einen Langzeitaufenthalt in Albiez. Termine: … / Personen: … / Firma: … / Rechnungsanschrift: …",
    seo: {
      title: "Langzeitunterkunft Maurienne — Baustelle Lyon-Turin | Albiez",
      description:
        "Wohnung in Albiez-Montrond, 18 km von Saint-Jean-de-Maurienne, für mehrere Wochen außerhalb der Saison. Wäsche optional, Reinigung, Firmenrechnung.",
      keywords: [
        "Unterkunft Baustelle Lyon-Turin",
        "Langzeitmiete Maurienne",
        "möblierte Wohnung Saint-Jean-de-Maurienne",
        "Monteurunterkunft Firmenrechnung",
        "Monteurunterkunft Lyon-Turin",
      ],
    },
  },
  residence: {
    heading: "Die Residenz Le Hameau des Aiguilles in Albiez-Montrond",
    intro: "Die Residenz Le Hameau des Aiguilles liegt am Col du Mollard, chemin du Châtel, in Albiez-Montrond (73300), gegenüber den Aiguilles d'Arves. Die Geschäfte sind 250 m entfernt. Sie besteht aus 24 typischen Chalets mit jeweils mehreren Wohnungen, am Hang gelegen und von einer Straße mit Parkplatz durchquert.",
    ownersTitle: "165 Wohnungen, alle in Privatbesitz",
    ownersIntro: "Alle 165 Wohnungen der Residenz gehören Privatpersonen. Jeder Eigentümer entscheidet selbst, wie er seine Wohnung vermietet:",
    ownersItems: [
      "etwa 70 Eigentümer haben die Verwaltung VVF übertragen, das sie unter dem Namen „Résidence Albiez-Montrond Maurienne“ vermietet;",
      "die anderen verwalten sie selbst: manche vermieten über Airbnb oder Booking, andere direkt;",
      "und manche vermieten gar nicht und behalten die Wohnung für sich, ihre Familie und Freunde."
    ],
    managersTitle: "Mona Lisa und Maeva verwalten die Residenz nicht mehr",
    managersText: "Die Namen „Résidence Mona Lisa“ und „Maeva“ tauchen noch in alten Verzeichnissen, Buchungsseiten und alten Bewertungen auf. Keiner der beiden Verwalter ist mehr in der Residenz tätig: Eigentümer, die heute die Verwaltung ihrer Wohnung abgeben, übertragen sie an VVF. Über Mona Lisa oder Maeva kann man nicht mehr buchen.",
    poolTitle: "Das Schwimmbad ist geschlossen",
    poolText: "Das Schwimmbad der Residenz ist seit mehreren Jahren außer Betrieb: Es entspricht nicht mehr den Vorschriften, und es sind keine Arbeiten geplant. Manche Online-Einträge zeigen es noch an.",
    onSiteTitle: "Vor Ort",
    onSiteItems: [
      "Kostenloser Parkplatz im Freien.",
      "Grünflächen rund um die Chalets, auf denen Kinder spielen und im Winter rodeln.",
      "Kein Spielplatz in der Residenz: Der nächste liegt am Mollard-See, 350 m entfernt."
    ],
    flatTitle: "Unsere Wohnung in der Residenz",
    photoAlt: "Die Chalets der Residenz Le Hameau des Aiguilles im Schnee, in Albiez-Montrond",
    flatText: "Unsere Wohnung liegt im 2. und obersten Stock eines der Chalets. Was unsere Gäste dort erwartet:",
    flatItems: [
      "Ein freier Blick auf die Aiguilles d'Arves vom Südost-Balkon.",
      "Alles zu Fuß: Pistenzugang, Pisten, Skischule ESF und Supermarkt in 250 m, der Mollard-See wenige Gehminuten entfernt.",
      "Für 4, bis zu 6 Personen: ein abgeschlossenes Schlafzimmer, eine Bergnische mit Etagenbett und ein Ausziehsofa.",
      "Eine voll ausgestattete Küche mit Geschirrspüler und Nespresso-Maschine, dazu alles für Raclette, Fondue, Crêpes und Pierrade (heißer Stein).",
      "Ein eigener Skischrank auf dem Treppenabsatz, direkt neben der Tür, mit Schlitten für die Kinder.",
      "Ein Babyset auf Anfrage: Reisebett, Hochstuhl und Babyschlitten."
    ],
    flatBooking: "Wir vermieten sie direkt, und auch über Airbnb und Booking.",
    flatCta: "Die Wohnung entdecken",
    bookingCta: "Verfügbarkeit ansehen und buchen",
    seo: {
      title: "Residenz Le Hameau des Aiguilles, Albiez-Montrond | Albiez",
      description: "Die Residenz Hameau des Aiguilles am Col du Mollard: 24 Chalets, 165 Privatwohnungen, Verwaltung durch VVF, Pool geschlossen, ohne Mona Lisa und Maeva.",
      keywords: [
        "Hameau des Aiguilles Albiez",
        "Residenz Hameau des Aiguilles",
        "Chalets du Hameau des Aiguilles",
        "Mona Lisa Albiez-Montrond",
        "VVF Albiez-Montrond"
      ]
    }
  },

  legal: {
    title: "Impressum",
    description:
      "Impressum der Website der Ferienwohnung in Albiez-Montrond (Savoyen): Herausgeber SCI JUARISAL, Hosting der Website, Kontakt und personenbezogene Daten.",
    editorTitle: "Herausgeber der Website",
    hostTitle: "Hosting",
    dataTitle: "Personenbezogene Daten",
    dataText:
      "Der Besuch dieser Website ist anonym: Die Besuchsstatistiken lassen keine Identifizierung zu. Wenn Sie die Wohnung buchen, verwenden wir die Angaben Ihrer Buchung, die uns die Plattform übermittelt oder die Sie bei einer Direktbuchung eingeben — Vorname, Sprache, Land und bei einer Direktbuchung die E-Mail-Adresse —, um Ihnen die für Ihren Aufenthalt nötigen Nachrichten zu senden (Anreiseinformationen, Code des Schlüsselkastens, Hinweise zur Abreise). Diese Verarbeitung ist für die Erfüllung Ihrer Buchung erforderlich. Die Daten bleiben in unserem Buchungsverwaltungsprogramm (Beds24); Nachrichten zu einer Direktbuchung werden über den Mailserver unseres E-Mail-Anbieters (OVHcloud) zugestellt. Sie werden weder von dieser Website gespeichert noch an Dritte weitergegeben. Bei Fragen zu Ihren Daten oder zur Ausübung Ihrer Rechte auf Auskunft, Berichtigung, Löschung, Widerspruch und Einschränkung schreiben Sie uns an die oben genannte Adresse. Sie können außerdem eine Beschwerde bei der CNIL, der französischen Datenschutzbehörde, einreichen (cnil.fr).",
    labels: {
      legalName: "Firmenname",
      legalForm: "Rechtsform",
      siren: "SIREN",
      siret: "SIRET des Sitzes",
      capital: "Stammkapital",
      office: "Firmensitz",
      ape: "APE-Code",
      contact: "Kontakt",
    },
  },

  guide: {
    title: "Ankunftsanleitung",
    intro:
      "Vom Col du Mollard bis zur Wohnungstür, der Weg in Bildern. Rechnen Sie mit fünf Minuten ab dem Pass.",
    codeNote:
      "Den Code der Schlüsselbox senden wir Ihnen vor der Ankunft per Nachricht: er steht nicht auf dieser Seite.",
    mapsCta: "Route in Google Maps öffnen",
    stepLabel: (n) => `Schritt ${n}`,
    steps: {
      mollard: {
        title: "Am Col du Mollard rechts",
        text: "Wenn Sie am Col du Mollard ankommen, achten Sie auf das weiße Fahrrad mit roten Punkten am Straßenrand und biegen Sie dann rechts in den Chemin du Châtel ein.",
      },
      residence: {
        title: "Die Residenz Le Hameau des Aiguilles",
        text: "Das Chalet liegt in der Residenz Le Hameau des Aiguilles. Am Eingang ist ein erster Parkplatz ausgeschildert: fahren Sie weiter, halten Sie dort nicht.",
      },
      parking: {
        title: "Bei den Müllcontainern parken",
        text: "Am besten fahren Sie bis zu den Müllcontainern und parken dort: das ist der Punkt, der der Treppe am nächsten liegt.",
      },
      escalier: {
        title: "Die Treppe am Schwimmbad",
        text: "Gegenüber den Containern steigen Sie die Treppe hinauf, die am Schwimmbad vorbeiführt (außer Betrieb).",
      },
      chalet: {
        title: "Das Chalet",
        text: "Hier ist das Chalet. Die Wohnung nimmt das oberste Geschoss ein, den Holzteil: der Balkon rechts, die Zimmerfenster links. Gehen Sie weiter hinauf und um das Gebäude herum.",
      },
      palier: {
        title: "Die letzte Treppe",
        text: "Steigen Sie die letzte Treppe hinauf: die Wohnung ist die zweite Tür rechts auf dem Treppenabsatz.",
      },
      porte: {
        title: "Die Tür und der Skischrank",
        text: "Der Skischrank liegt auf demselben Treppenabsatz, direkt neben der Tür, und trägt dieselbe Nummer.",
      },
      boiteAClef: {
        title: "Die Schlüsselbox",
        text: "Sie ist am linken Türrahmen befestigt. Schieben Sie die schwarze Abdeckung nach unten, stellen Sie den Code ein, den Sie erhalten haben, und drücken Sie dann den schwarzen Knopf links neben den Rädchen nach unten, um zu öffnen. Der große Schlüssel öffnet die Tür, der kleine den Skischrank.",
      },
    },
    stairsNote: (steps) =>
      `Insgesamt etwa ${steps} Stufen zwischen Parkplatz und Wohnung, in kurzen Abschnitten. Die Aussicht muss man sich verdienen!`,
    unitNote: (unit) => `Tür ${unit} — der Skischrank trägt ebenfalls die ${unit}.`,
    keyBoxSecurity:
      "Denken Sie daran, die Box wieder zu schließen und den Code zu verstellen. Sie steht Ihnen während des gesamten Aufenthalts zur Verfügung.",
    manualTitle: "Das Haushandbuch",
    panelTitle: "Wenn der Strom ausgefallen ist",
    panelIntro:
      "Normalerweise hat jemand vor Ihrer Ankunft geprüft, dass alles funktioniert. Falls nicht: der Sicherungskasten befindet sich neben der Eingangstür.",
    panelMarkers: {
      breaker:
        "Hauptschalter. Wenn der Strom ausgefallen ist, drücken Sie ihn nach oben.",
      radiators: "Heizkörper. Schaltet die Heizung wieder ein.",
      waterHeater:
        "Warmwasserboiler. Um das Aufheizen zu erzwingen, schieben Sie den Schalter von „auto“ auf „1“, ein einziges Mal.",
    },
    panelHotWaterNote:
      "Nach einem Ausfall kommt das warme Wasser meist erst am nächsten Morgen zurück – es sei denn, Sie erzwingen das Aufheizen.",
    radiatorSwitchTitle: "Ein Heizkörper wird nicht warm?",
    radiatorSwitchText:
      "Jeder Heizkörper, auch der Handtuchheizkörper, hat einen Kippschalter 0 / 1 hinter dem Gerät. Er muss auf 1 stehen. Prüfen Sie das zuerst: es ist die häufigste Ursache.",
    cutleryTitle: "Wo ist das Besteck?",
    cutleryText:
      "In der Schublade des Tisches, nicht in den Küchenschränken. Es ist die Frage, die uns am häufigsten gestellt wird — jetzt wissen Sie es.",
    coffeeTitle: "Der Kaffee",
    coffeeMachines:
      "Drei Wege zum Kaffee: eine Nespresso mit Kapseln, eine Filterkaffeemaschine und eine italienische Moka — wohl von einem italienischen Gast zurückgelassen und seither hiergeblieben. Italien liegt zwei Pässe entfernt.",
    coffeeSupplies: (meters) =>
      `Ein paar Kapseln warten auf Sie, für den Kaffee nach der Ankunft. Danach verkauft der Sherpa am Pistenzugang, ${meters} m von der Wohnung entfernt, Kapseln wie gemahlenen Kaffee. Bringen Sie Papierfilter mit, wenn Sie die Filtermaschine nutzen möchten; für die Moka genügen fein gemahlener Kaffee und das Kochfeld.`,
    coffeeShopLabel: "Einkaufen in Albiez",
    manualsTitle: "Bedienungsanleitungen",
    manualsText:
      "Die Anleitungen der Elektrogeräte liegen in der Schublade des kleinen Möbels.",
    checkoutTitle: "Vor der Abreise",
    checkoutIntro:
      "Die Endreinigung ist inbegriffen, Küche und Geschirr bleiben jedoch Ihre Aufgabe. Ein paar Handgriffe, bevor Sie die Tür schließen:",
    checkoutItems: [
      "Den Küchenbereich sauber und aufgeräumt hinterlassen, Geschirr gespült und eingeräumt.",
      "Den Müll zu den Containern bringen – dort, wo Sie bei der Ankunft geparkt haben.",
      "Die Heizung abschalten.",
      "Die Fensterläden schließen.",
      "Licht und Geräte ausschalten.",
      "Tür und Skischrank abschließen.",
    ],
    checkoutKeysNote:
      "Legen Sie einen Schlüsselbund in die Schlüsselbox und verstellen Sie den Code, den zweiten lassen Sie gut sichtbar auf dem Tisch: die Box ist zu klein für beide.",
    contactTitle: "Ein Problem?",
    contactIntro:
      "Schreiben Sie uns, wir antworten in der Regel innerhalb einer Stunde. Eine Ansprechperson ist außerdem vor Ort, falls nötig.",
    whatsappCta: "WhatsApp",
    phoneCta: "Anrufen",
    emailCta: "E-Mail senden",
    emergencyTitle: "Notrufnummern",
    emergencyLabels: {
      samu: "SAMU — medizinischer Notdienst",
      police: "Polizei und Gendarmerie",
      firefighters: "Feuerwehr",
      european: "Europäischer Notruf und Bergrettung",
    },
    closing: "Einen schönen Aufenthalt in Albiez!",
    seo: {
      title: "Ankunftsanleitung",
      description:
        "Wie Sie zur Wohnung kommen, vom Col du Mollard bis zur Schlüsselbox.",
    },
  },

  common: {
    metersAway: (m) => `${m} m entfernt`,
    backHome: "Zurück zur Startseite",
  },
};
