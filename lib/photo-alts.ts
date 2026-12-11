import type { Locale } from "@/lib/i18n/locales";

/**
 * Textes alternatifs des photos dont le `alt` vient de `Photo.alt` (lib/photos.ts) : galerie,
 * hero, couchages, encarts d'activités et mosaïques des cartes de saison.
 *
 * Clé : le chemin sous `public/images/`, extension comprise et casse respectée
 * (`commun/salon/01-salon-canape-table-et-acces-balcon.JPG`). Le nom de fichier ne sert plus
 * qu'en repli, pour une photo déposée sans entrée ici — et `tests/photo-alts.test.ts` échoue
 * alors, pour que le repli ne reste jamais en production.
 *
 * Écrits d'après ce que montre la photo, rien de plus : pas d'équipement qu'on n'y voit pas,
 * pas de superlatif. Le balcon est exposé **sud-est** (`PROPERTY.balcony.orientation`) : c'est
 * la seule orientation qu'un texte peut citer.
 */
export const PHOTO_ALTS: Record<string, Record<Locale, string>> = {
  // ── Balcon ──
  "hiver/balcon/01-balcon-table-vue-montagne-enneigee.jpg": {
    fr: "Table et chaises sur le balcon en bois, face à une montagne enneigée sous le ciel bleu",
    en: "Table and chairs on the wooden balcony, facing a snow-covered mountain under a blue sky",
    de: "Tisch und Stühle auf dem Holzbalkon vor einem verschneiten Berg unter blauem Himmel",
    es: "Mesa y sillas en el balcón de madera, frente a una montaña nevada bajo el cielo azul",
    it: "Tavolo e sedie sul balcone in legno, davanti a una montagna innevata sotto il cielo azzurro",
  },
  "hiver/balcon/02-vue-panoramique-depuis-le-balcon.jpg": {
    fr: "Vue depuis le balcon sud-est en hiver : toits enneigés du Mollard, montagnes et Aiguilles d'Arves au soleil",
    en: "View from the south-east balcony in winter: snowy roofs of Le Mollard, mountains and the Aiguilles d'Arves in the sun",
    de: "Blick vom Südost-Balkon im Winter: verschneite Dächer von Le Mollard, Berge und Aiguilles d'Arves in der Sonne",
    es: "Vista desde el balcón sureste en invierno: tejados nevados de Le Mollard, montañas y Aiguilles d'Arves al sol",
    it: "Vista dal balcone a sud-est d'inverno: tetti innevati del Mollard, montagne e Aiguilles d'Arves al sole",
  },
  "hiver/balcon/03-balcon-luges-vue-aiguilles-arves.jpg": {
    fr: "Trois luges rangées sur le balcon, avec les pistes enneigées et les montagnes en arrière-plan",
    en: "Three sledges stored on the balcony, with the snowy slopes and mountains behind",
    de: "Drei Schlitten auf dem Balkon, dahinter verschneite Pisten und Berge",
    es: "Tres trineos guardados en el balcón, con las pistas nevadas y las montañas al fondo",
    it: "Tre slittini riposti sul balcone, con le piste innevate e le montagne sullo sfondo",
  },
  "ete/balcon/01-vue-panoramique-depuis-le-balcon.jpg": {
    fr: "Vue depuis le balcon sud-est en été : toits du Mollard, alpages verts et Aiguilles d'Arves",
    en: "View from the south-east balcony in summer: roofs of Le Mollard, green pastures and the Aiguilles d'Arves",
    de: "Blick vom Südost-Balkon im Sommer: Dächer von Le Mollard, grüne Almen und die Aiguilles d'Arves",
    es: "Vista desde el balcón sureste en verano: tejados de Le Mollard, prados verdes y las Aiguilles d'Arves",
    it: "Vista dal balcone a sud-est d'estate: tetti del Mollard, alpeggi verdi e Aiguilles d'Arves",
  },

  // ── Extérieur ──
  "hiver/exterieur/01-vue-du-palier-residence-sous-la-neige.jpg": {
    fr: "La résidence sous la neige vue depuis le palier, un enfant fait de la luge sur la pente",
    en: "The residence under snow seen from the landing, a child sledging down the slope",
    de: "Die verschneite Wohnanlage vom Treppenabsatz aus, ein Kind rodelt den Hang hinunter",
    es: "La residencia nevada vista desde el rellano, con un niño bajando la pendiente en trineo",
    it: "La residenza sotto la neve vista dal pianerottolo, un bambino scende il pendio in slittino",
  },
  "hiver/exterieur/02-residence-le-hameau-des-aiguilles.jpg": {
    fr: "Les chalets en bois de la résidence Le Hameau des Aiguilles sous la neige, au pied d'une pente enneigée",
    en: "The wooden chalets of Le Hameau des Aiguilles residence under snow, below a snowy slope",
    de: "Die Holzchalets der Wohnanlage Le Hameau des Aiguilles im Schnee, unter einem verschneiten Hang",
    es: "Los chalés de madera de la residencia Le Hameau des Aiguilles bajo la nieve, al pie de una ladera nevada",
    it: "Gli chalet in legno della residenza Le Hameau des Aiguilles sotto la neve, ai piedi di un pendio innevato",
  },
  "hiver/exterieur/03-chalet-reperage-de-l-appartement.jpg": {
    fr: "Le chalet de l'appartement en hiver, le dernier étage entouré de pointillés jaunes",
    en: "The apartment's chalet in winter, with the top floor outlined in yellow dashes",
    de: "Das Chalet der Wohnung im Winter, das oberste Stockwerk gelb gestrichelt umrandet",
    es: "El chalé del apartamento en invierno, con la última planta rodeada de una línea amarilla discontinua",
    it: "Lo chalet dell'appartamento d'inverno, con l'ultimo piano contornato da un tratteggio giallo",
  },
  "ete/exterieur/01-lac-d-albiez-montrond.jpg": {
    fr: "Le plan d'eau d'Albiez-Montrond au printemps, les Aiguilles d'Arves enneigées se reflétant dans l'eau",
    en: "The Albiez-Montrond lake in spring, with the snowy Aiguilles d'Arves reflected in the water",
    de: "Der See von Albiez-Montrond im Frühling, die verschneiten Aiguilles d'Arves spiegeln sich im Wasser",
    es: "El lago de Albiez-Montrond en primavera, con las Aiguilles d'Arves nevadas reflejadas en el agua",
    it: "Il laghetto di Albiez-Montrond in primavera, con le Aiguilles d'Arves innevate riflesse nell'acqua",
  },
  "commun/exterieur/01-plan-du-hameau-des-aiguilles.jpg": {
    fr: "Plan de la résidence Le Hameau des Aiguilles, une flèche désignant le chalet de l'appartement près du parking",
    en: "Map of Le Hameau des Aiguilles residence, an arrow pointing to the apartment's chalet near the car park",
    de: "Lageplan der Wohnanlage Le Hameau des Aiguilles, ein Pfeil zeigt auf das Chalet der Wohnung beim Parkplatz",
    es: "Plano de la residencia Le Hameau des Aiguilles, con una flecha que señala el chalé del apartamento junto al aparcamiento",
    it: "Pianta della residenza Le Hameau des Aiguilles, una freccia indica lo chalet dell'appartamento vicino al parcheggio",
  },

  // ── Intérieur ──
  "commun/salon/01-salon-canape-table-et-acces-balcon.JPG": {
    fr: "Le séjour : table et chaises en bois, canapé rouge, étagère de jeux et porte-fenêtre ouverte sur le balcon",
    en: "The living room: wooden table and chairs, red sofa, a shelf of games and a French window onto the balcony",
    de: "Der Wohnraum: Holztisch mit Stühlen, rotes Sofa, Spieleregal und Balkontür",
    es: "El salón: mesa y sillas de madera, sofá rojo, estantería de juegos y puerta acristalada al balcón",
    it: "Il soggiorno: tavolo e sedie in legno, divano rosso, scaffale di giochi e portafinestra sul balcone",
  },
  "commun/salon/02-canape-lit-gigogne-deplie.JPG": {
    fr: "Le canapé du séjour déplié en deux couchages, avec couettes et oreillers",
    en: "The living-room sofa pulled out into two beds, with duvets and pillows",
    de: "Das Sofa im Wohnraum, zu zwei Schlafplätzen ausgezogen, mit Decken und Kissen",
    es: "El sofá del salón desplegado en dos camas, con edredones y almohadas",
    it: "Il divano del soggiorno aperto in due posti letto, con piumoni e cuscini",
  },
  "commun/kitchenette/01-kitchenette-equipee-ouverte-sur-le-sejour.JPG": {
    fr: "La kitchenette ouverte sur le séjour : plaques, lave-vaisselle, réfrigérateur, micro-ondes et table en bois",
    en: "The kitchenette open onto the living room: hob, dishwasher, fridge, microwave and wooden table",
    de: "Die zum Wohnraum offene Küchenzeile: Kochfeld, Spülmaschine, Kühlschrank, Mikrowelle und Holztisch",
    es: "La cocina americana abierta al salón: placas, lavavajillas, nevera, microondas y mesa de madera",
    it: "L'angolo cottura aperto sul soggiorno: piastre, lavastoviglie, frigorifero, microonde e tavolo in legno",
  },
  "commun/kitchenette/02-four-machine-nespresso-et-raclette.JPG": {
    fr: "Coin cuisine : mini-four, machine Nespresso, micro-ondes et cartons d'appareils à raclette et à fondue",
    en: "Kitchen corner: mini oven, Nespresso machine, microwave and boxed raclette and fondue sets",
    de: "Küchenecke: Minibackofen, Nespresso-Maschine, Mikrowelle und Kartons mit Raclette- und Fondue-Geräten",
    es: "Rincón de cocina: horno pequeño, cafetera Nespresso, microondas y cajas de raclette y fondue",
    it: "Angolo cucina: fornetto, macchina Nespresso, microonde e scatole degli apparecchi per raclette e fonduta",
  },
  "commun/espace-repas/01-table-dressee-pour-une-raclette.jpg": {
    fr: "Table dressée pour une raclette dans le séjour, porte-fenêtre ouverte sur les montagnes enneigées",
    en: "Table set for a raclette in the living room, French window open onto the snowy mountains",
    de: "Für ein Raclette gedeckter Tisch im Wohnraum, Balkontür offen zu den verschneiten Bergen",
    es: "Mesa puesta para una raclette en el salón, con la puerta acristalada abierta a las montañas nevadas",
    it: "Tavola apparecchiata per una raclette nel soggiorno, portafinestra aperta sulle montagne innevate",
  },
  "commun/chambre/01-chambre-lit-double-160.jpg": {
    fr: "La chambre : lit double fait avec draps rouges et serviette, lampes de chevet et fenêtre sur la montagne",
    en: "The bedroom: double bed made up with red sheets and a towel, bedside lamps and a window onto the mountain",
    de: "Das Schlafzimmer: Doppelbett mit roter Bettwäsche und Handtuch, Nachttischlampen und Fenster zum Berg",
    es: "El dormitorio: cama doble hecha con sábanas rojas y toalla, lámparas de noche y ventana a la montaña",
    it: "La camera: letto matrimoniale con lenzuola rosse e asciugamano, lampade da comodino e finestra sulla montagna",
  },
  "commun/chambre/02-chambre-lit-double-sans-linge.JPG": {
    fr: "La chambre telle qu'on la trouve à l'arrivée : lit double avec couette et oreillers, sans draps",
    en: "The bedroom as you find it on arrival: double bed with duvet and pillows, without sheets",
    de: "Das Schlafzimmer bei der Ankunft: Doppelbett mit Decke und Kissen, ohne Bettwäsche",
    es: "El dormitorio tal como se encuentra a la llegada: cama doble con edredón y almohadas, sin sábanas",
    it: "La camera come si trova all'arrivo: letto matrimoniale con piumone e cuscini, senza lenzuola",
  },
  "commun/chambre/03-kit-bebe-lit-parapluie-et-chaise-haute.jpg": {
    fr: "Lit parapluie monté dans la chambre à côté du lit double, placard ouvert avec couvertures",
    en: "Travel cot set up in the bedroom next to the double bed, open wardrobe with blankets",
    de: "Aufgebautes Reisebett im Schlafzimmer neben dem Doppelbett, offener Schrank mit Decken",
    es: "Cuna de viaje montada en el dormitorio junto a la cama doble, armario abierto con mantas",
    it: "Lettino da campeggio montato in camera accanto al letto matrimoniale, armadio aperto con coperte",
  },
  "commun/coin-montagne/01-coin-montagne-lits-superposes.JPG": {
    fr: "Le coin montagne : lits superposés en bois avec couettes, sous une petite fenêtre",
    en: "The mountain nook: wooden bunk beds with duvets, below a small window",
    de: "Die Bergnische: Etagenbett aus Holz mit Decken, unter einem kleinen Fenster",
    es: "El rincón de montaña: literas de madera con edredones, bajo una pequeña ventana",
    it: "L'angolo montagna: letti a castello in legno con piumoni, sotto una piccola finestra",
  },
  "commun/salle-de-bains/01-salle-de-bains-avec-baignoire.JPG": {
    fr: "La salle de bains : baignoire avec douchette et rideau, lavabo sous miroir et sèche-serviettes",
    en: "The bathroom: bathtub with hand shower and curtain, washbasin under a mirror and a towel warmer",
    de: "Das Badezimmer: Badewanne mit Handbrause und Vorhang, Waschbecken mit Spiegel und Handtuchheizkörper",
    es: "El baño: bañera con teleducha y cortina, lavabo bajo espejo y toallero eléctrico",
    it: "Il bagno: vasca con doccetta e tenda, lavabo con specchio e scaldasalviette",
  },

  // ── Mosaïques des cartes de saison ──
  "hiver/_mosaique-hiver.jpg": {
    fr: "Mosaïque d'hiver : vue enneigée depuis le balcon, skieurs hors piste, le chalet de l'appartement et la table de raclette",
    en: "Winter collage: snowy view from the balcony, off-piste skiers, the apartment's chalet and the raclette table",
    de: "Wintercollage: verschneiter Blick vom Balkon, Skifahrer im Tiefschnee, das Chalet der Wohnung und der Raclettetisch",
    es: "Collage de invierno: vista nevada desde el balcón, esquiadores fuera de pista, el chalé del apartamento y la mesa de raclette",
    it: "Collage invernale: vista innevata dal balcone, sciatori fuoripista, lo chalet dell'appartamento e la tavola della raclette",
  },
  "ete/_mosaique-ete.jpg": {
    fr: "Mosaïque d'été : vue depuis le balcon sur les Aiguilles d'Arves, le plan d'eau et le centre équestre Le Kavalkada",
    en: "Summer collage: view of the Aiguilles d'Arves from the balcony, the lake and Le Kavalkada riding centre",
    de: "Sommercollage: Blick vom Balkon auf die Aiguilles d'Arves, der See und der Reitbetrieb Le Kavalkada",
    es: "Collage de verano: vista de las Aiguilles d'Arves desde el balcón, el lago y el centro ecuestre Le Kavalkada",
    it: "Collage estivo: vista sulle Aiguilles d'Arves dal balcone, il laghetto e il centro equestre Le Kavalkada",
  },

  // ── Encarts d'activités, appariés par position avec `seasons.<saison>.activities` ──
  "activites-hiver/01-ski-alpin.jpg": {
    fr: "Skieurs sur une piste d'Albiez, télésiège et remontées sous un sommet enneigé",
    en: "Skiers on a gentle Albiez piste, with chairlift and lifts below a snowy summit",
    de: "Skifahrer auf einer flachen Piste in Albiez, Sessellift und Lifte unter einem verschneiten Gipfel",
    es: "Esquiadores en una pista suave de Albiez, con telesilla y remontes bajo una cumbre nevada",
    it: "Sciatori su una pista facile di Albiez, con seggiovia e impianti sotto una cima innevata",
  },
  "activites-hiver/02-ecole-de-ski-esf.jpg": {
    fr: "Mosaïque de l'ESF : moniteurs en rouge avec des groupes d'enfants, snowboard, slalom et raquettes",
    en: "ESF ski school collage: instructors in red with groups of children, snowboarding, slalom and snowshoeing",
    de: "Collage der Skischule ESF: Skilehrer in Rot mit Kindergruppen, Snowboard, Slalom und Schneeschuhe",
    es: "Collage de la escuela ESF: monitores de rojo con grupos de niños, snowboard, slalom y raquetas",
    it: "Collage della scuola ESF: maestri in rosso con gruppi di bambini, snowboard, slalom e ciaspole",
  },
  "activites-hiver/03-activites-hiver-hors-ski.jpg": {
    fr: "Mosaïque d'activités hors ski : VTT sur neige, parapente, raquettes, chiens de traîneau, igloo et motoneiges",
    en: "Collage of non-ski activities: snow biking, paragliding, snowshoeing, sled dogs, an igloo and snowmobiles",
    de: "Collage von Aktivitäten abseits der Piste: Schnee-Mountainbike, Gleitschirm, Schneeschuhe, Schlittenhunde, Iglu und Motorschlitten",
    es: "Collage de actividades sin esquís: bici en la nieve, parapente, raquetas, perros de trineo, iglú y motos de nieve",
    it: "Collage di attività senza sci: bici sulla neve, parapendio, ciaspole, cani da slitta, igloo e motoslitte",
  },
  "activites-hiver/04-soiree-albiez-c-show-descente-aux-flambeaux.jpg": {
    fr: "Descente aux flambeaux sur une piste au crépuscule, le village d'Albiez illuminé en contrebas",
    en: "Torchlit descent on a piste at dusk, with the village of Albiez lit up below",
    de: "Fackelabfahrt auf einer Piste in der Dämmerung, unten das beleuchtete Dorf Albiez",
    es: "Bajada de antorchas por una pista al anochecer, con el pueblo de Albiez iluminado abajo",
    it: "Fiaccolata su una pista al crepuscolo, con il paese di Albiez illuminato più in basso",
  },
  "activites-hiver/05-les-sybelles.jpg": {
    fr: "Descente à ski dans une pente de poudreuse au soleil, les Aiguilles d'Arves à l'horizon",
    en: "Skiing down a sunlit powder slope, with the Aiguilles d'Arves on the horizon",
    de: "Abfahrt in einem sonnigen Pulverschneehang, am Horizont die Aiguilles d'Arves",
    es: "Descenso con esquís por una pendiente de nieve polvo al sol, con las Aiguilles d'Arves en el horizonte",
    it: "Discesa con gli sci su un pendio di neve fresca al sole, con le Aiguilles d'Arves all'orizzonte",
  },
  "activites-ete/01-lac-baignade.jpg": {
    fr: "Plage du col du Mollard : plan des trois zones de baignade, pédalos, structures gonflables, paddle et aire de jeux",
    en: "Col du Mollard beach: map of the three swimming zones, pedalos, inflatables, paddleboarding and a playground",
    de: "Badestrand am Col du Mollard: Plan der drei Badezonen, Tretboote, Wasserspielgeräte, Stand-up-Paddle und Spielplatz",
    es: "Playa del col du Mollard: plano de las tres zonas de baño, hidropedales, hinchables, paddle y parque infantil",
    it: "Spiaggia del col du Mollard: pianta delle tre zone di balneazione, pedalò, gonfiabili, paddle e area giochi",
  },
  "activites-ete/02-poney-cheval.jpg": {
    fr: "Centre équestre Le Kavalkada : chevaux sellés à la barrière, balade sur un chemin et cours de poney",
    en: "Le Kavalkada riding centre: saddled horses at the rail, a ride along a lane and a pony lesson",
    de: "Reitbetrieb Le Kavalkada: gesattelte Pferde am Zaun, ein Ausritt auf einem Weg und eine Ponystunde",
    es: "Centro ecuestre Le Kavalkada: caballos ensillados en la valla, paseo por un camino y clase de poni",
    it: "Centro equestre Le Kavalkada: cavalli sellati alla staccionata, passeggiata su un sentiero e lezione di pony",
  },
  "activites-ete/03-randonnee.jpg": {
    fr: "Mosaïque de randonnée avec un accompagnateur en montagne : Aiguilles d'Arves, bouquetin, marmotte, vaches et refuge",
    en: "Hiking collage with a mountain leader: the Aiguilles d'Arves, an ibex, a marmot, cows and a refuge",
    de: "Wandercollage mit einem Bergwanderführer: Aiguilles d'Arves, Steinbock, Murmeltier, Kühe und Hütte",
    es: "Collage de senderismo con un guía de montaña: Aiguilles d'Arves, íbice, marmota, vacas y refugio",
    it: "Collage di escursioni con un accompagnatore: Aiguilles d'Arves, stambecco, marmotta, mucche e rifugio",
  },
  "activites-ete/04-vtt-electrique.jpg": {
    fr: "Mosaïque vélo : profil de la traversée du col du Mollard, piste de BMX, VTT électrique et trottinettes électriques",
    en: "Cycling collage: profile of the Col du Mollard crossing, BMX track, e-mountain bikes and e-scooters",
    de: "Radcollage: Profil der Überquerung des Col du Mollard, BMX-Bahn, E-Mountainbikes und E-Scooter",
    es: "Collage de bici: perfil de la travesía del col du Mollard, pista de BMX, BTT eléctricas y patinetes eléctricos",
    it: "Collage bici: profilo della traversata del col du Mollard, pista BMX, e-bike e monopattini elettrici",
  },
};

/** Le texte alternatif d'une photo dans une langue, ou `undefined` s'il n'est pas écrit. */
export function photoAlt(relativePath: string, locale: Locale): string | undefined {
  return PHOTO_ALTS[relativePath]?.[locale];
}
