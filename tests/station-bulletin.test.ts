/**
 * Lecture du bulletin Lumiplan (`lib/station-bulletin.ts`), sans réseau.
 *
 * Les deux extraits sont recopiés de vraies pages, relevées le 2026-12-07 : Albiez hors
 * saison (neige remise à 0, bloc des pistes vide) et une station ouverte (Les Menuires),
 * seule façon de voir la forme des totaux de pistes et de remontées avant l'ouverture
 * d'Albiez.
 */
import { describe, expect, it } from "vitest";
import {
  isBulletinStale,
  isSnowPointStale,
  parseStationBulletin,
} from "@/lib/station-bulletin";
import { parseStationNews } from "@/lib/station-news";

const ALBIEZ_HORS_SAISON = `
<span class="intro_maj">Mis à jour le 07/12/2026 à 19:32</span>
<div class="meteo_card"><div class="bloc_title"><h2 class="bloc_title_text">Albiez-Montrond Chef Lieu</h2><h2>- 1490 m</h2></div> <div class="card-content meteo_row"> <div class="meteo"> <div class="meteo_matin"> <img class="image_weather" src="image/meteo/image_neige.svg" alt="information météo"> <span class="text">0 cm</span> <span class="subtext"></span> </div> <div class="meteo_matin"> <img class="image_weather" src="image/meteo/calendrier_neige.svg" alt="information météo"> <span class="text">35 cm</span> <span class="text_italic">19/02/2026</span> </div></div> </div> </div>
<div class="meteo_card"><div class="bloc_title"><h2 class="bloc_title_text">Haut du domaine - Les Aplanes </h2><h2>- 2200 m</h2></div> <div class="card-content meteo_row"> <div class="meteo"> <div class="meteo_matin"> <img class="image_weather" src="image/meteo/image_neige.svg" alt="information météo"> <span class="text">0 cm</span> <span class="subtext"></span> </div> <div class="meteo_matin"> <img class="image_weather" src="image/meteo/calendrier_neige.svg" alt="information météo"> <span class="text">40 cm</span> <span class="text_italic">19/02/2026</span> </div></div> </div> </div>
<div class="meteo_card terms_conditions_stay"><div class="bloc_title"><h2 class="bloc_title_text">Conditions de séjour</h2></div></div>
<div class="bloc_pistes_remontees"> <h1 class="conditions_title">Pistes et remontées</h1> </div>
`;

const STATION_OUVERTE = `
<span class="intro_maj">Mis à jour le 07/12/2026 à 19:57</span>
<div class="meteo_card"><div class="bloc_title"><h2 class="bloc_title_text">LES MENUIRES</h2><h2>- 1850 m</h2></div> <div class="card-content meteo_row"> <div class="meteo"> <div class="meteo_matin"> <img class="image_weather" src="image/meteo/skyStatus/EM-01.svg" alt="information météo"> <span class="subtext">Matin</span> <span class="text">6°C</span> </div> <div class="meteo_matin"> <img class="image_weather" src="image/meteo/image_neige.svg" alt="information météo"> <span class="text">18 cm</span> <span class="subtext">Fraîche</span> </div> <div class="meteo_matin"> <img class="image_weather" src="image/meteo/calendrier_neige.svg" alt="information météo"> <span class="text">6 cm</span> <span class="text_italic">26/11/2026</span> </div><div class="avalanche"> <div class="info_avalanche"> <div class="avalanche_score"><span class="bold">1</span>/5</div> </div> <img class="avalanche_image" src="image/avalanche_risk/R1.svg" alt="info avalanche"></div></div> </div> </div>
<div class="meteo_card prevision"><div class="bloc_title"><h2 class="bloc_title_text">Prévisions et tendances</h2></div></div>
<div class="totaux_row"><div class="totaux_lift_inter"><div class="c100 p49 normal"><img class="image" src="image/type/LIFTS.svg" alt="activité"><div class="text default" style="color: #3d4754;"> <span class="strong">15</span> /31</div></div><div class="c100 p65 small"><img class="image" src="image/type/LINK.svg" alt="activité"><div class="text default" style="color: #3d4754;"> <span class="strong">9</span> /14</div></div></div><div class="totaux_trails"><div class="row_trails"><div class="c100 p45 normal"><img class="image" src="image/type/DOWNHILL_SKIING.svg" alt="activité"><div class="text default" style="color: #3d4754;"> <span class="strong">35</span> /78</div></div><div class="c100 p42 small"><img class="image" src="image/type/DOWNHILL_SKIING_GREEN.svg" alt="activité"><div class="text default" style="color: #3f9b48;"> <span class="strong">5</span> /12</div></div><div class="c100 p53 small"><img class="image" src="image/type/DOWNHILL_SKIING_BLUE.svg" alt="activité"><div class="text default" style="color: #0052B4;"> <span class="strong">19</span> /36</div></div><div class="c100 p46 small"><img class="image" src="image/type/DOWNHILL_SKIING_RED.svg" alt="activité"><div class="text default" style="color: #E42623;"> <span class="strong">10</span> /22</div></div><div class="c100 p13 small"><img class="image" src="image/type/DOWNHILL_SKIING_BLACK.svg" alt="activité"><div class="text default" style="color: #000;"> <span class="strong">1</span> /8</div></div></div></div></div>
`;

/**
 * Albiez trois jours après l'ouverture, forme relevée le 2026-12-22 et réduite : relevés de
 * neige restés sur février, totaux qui ignorent les lignes « hors période », et des cartes
 * de secteur qui portent la même classe que les points de mesure.
 */
const poi = (type: string, name: string, state: string) =>
  `<div class="POI_info"><div class="poi_type_picto"><img src="image/type/${type}.svg" class="img_type" alt="pistes/remontées"></div><div class="poi_content"><div class="nom_heure"><span class="nom">${name}</span></div></div><div class="picto"><img src="image/type/DEFAULT_IMAGE_TRANSPARENTE.svg" class="img_status" alt="statut damage"><img src="image/etats/lp_runway_trail_${state}.svg" class="img_status" alt="statut ouverture"></div></div>`;

const ALBIEZ_OUVERTURE = `
<span class="intro_maj">Mis à jour le 22/12/2026 à 09:17</span>
<div class="meteo_card"><div class="bloc_title"><h2 class="bloc_title_text">Albiez-Montrond Chef Lieu</h2><h2>- 1490 m</h2></div> <div class="card-content meteo_row"> <div class="meteo"> <div class="meteo_matin"> <img class="image_weather" src="image/meteo/image_neige.svg" alt="information météo"> <span class="text">0 cm</span> <span class="subtext"></span> </div> <div class="meteo_matin"> <img class="image_weather" src="image/meteo/calendrier_neige.svg" alt="information météo"> <span class="text">35 cm</span> <span class="text_italic">19/02/2026</span> </div></div> </div> </div>
<div class="totaux_row"><div class="c100 p100 normal"><img class="image" src="image/type/LIFTS.svg" alt="activité"><div class="text default"> <span class="strong">2</span> /2</div></div><div class="c100 p100 normal"><img class="image" src="image/type/DOWNHILL_SKIING.svg" alt="activité"><div class="text default"> <span class="strong">1</span> /1</div></div><div class="c100 p100 small"><img class="image" src="image/type/DOWNHILL_SKIING_BLUE.svg" alt="activité"><div class="text default"> <span class="strong">1</span> /1</div></div></div>
<div class="meteo_card"><div class="bloc_title"><h2 class="bloc_title_text">Alpin - Mollard</h2></div><div class="card-content remontee_pistes">
<div class="POI_title"> <div class="title">Remontées Mécaniques</div> </div><div class="liaisons">${poi("CHAIRLIFT", "TS Les Echaux", "opened")}${poi("SURFACE_LIFT", "TK Le Polytre", "opened")}${poi("SURFACE_LIFT", "TK Le Chatel", "out_period")}</div>
<div class="POI_title"> <div class="title">Liaisons</div> </div><div class="liaisons">${poi("LINK", "Liaison Mollard - Chef lieu", "opened")}</div>
<div class="POI_title"> <div class="title">Pistes et activités</div> </div><div class="liaisons">${poi("DOWNHILL_SKIING_BLUE", "Alouette", "opened")}${poi("DOWNHILL_SKIING_BLUE", "Tommeliers", "out_period")}${poi("DOWNHILL_SKIING_RED", "Chanes Rouge", "closed")}${poi("SALES_OFFICE", "Caisses du Mollard", "opened")}</div>
</div></div>
<div class="meteo_card"><div class="bloc_title"><h2 class="bloc_title_text">Pistes de Luge</h2></div><div class="card-content remontee_pistes">
<div class="POI_title"> <div class="title">Pistes et activités</div> </div><div class="liaisons">${poi("SLEDDING_HILL_GREEN", "Luge Col du Mollard", "opened")}</div>
</div></div>
`;

describe("bulletin Lumiplan", () => {
  it("lit Albiez hors saison : deux points de mesure, neige à 0, pas de pistes", () => {
    const b = parseStationBulletin(ALBIEZ_HORS_SAISON);
    expect(b).toEqual({
      updatedAt: "2026-12-07T19:32",
      points: [
        {
          name: "Albiez-Montrond Chef Lieu",
          altitude: 1490,
          depthCm: 0,
          lastSnowfallCm: 35,
          lastSnowfallDate: "2026-02-19",
          avalancheRisk: null,
        },
        {
          name: "Haut du domaine - Les Aplanes",
          altitude: 2200,
          depthCm: 0,
          lastSnowfallCm: 40,
          lastSnowfallDate: "2026-02-19",
          avalancheRisk: null,
        },
      ],
      lifts: null,
      slopes: null,
      slopesByColor: {},
      openLifts: [],
      openSlopes: [],
    });
  });

  it("recompte un domaine en partie ouvert : Lumiplan ignore les lignes hors période", () => {
    const b = parseStationBulletin(ALBIEZ_OUVERTURE)!;
    // Ni les secteurs ni les pistes de luge ne sont des points de mesure.
    expect(b.points.map((p) => p.name)).toEqual(["Albiez-Montrond Chef Lieu"]);
    // Le bulletin annonce « 2 / 2 » et « 1 / 1 » : on compte les lignes listées.
    expect(b.lifts).toEqual({ open: 2, total: 3 });
    expect(b.slopes).toEqual({ open: 1, total: 3 });
    expect(b.slopesByColor).toEqual({
      blue: { open: 1, total: 2 },
      red: { open: 0, total: 1 },
    });
    expect(b.openLifts).toEqual(["TS Les Echaux", "TK Le Polytre"]);
    expect(b.openSlopes).toEqual(["Alouette"]);
  });

  it("lit une station ouverte : neige, avalanche, remontées et pistes par couleur", () => {
    const b = parseStationBulletin(STATION_OUVERTE);
    expect(b?.points).toEqual([
      {
        name: "LES MENUIRES",
        altitude: 1850,
        depthCm: 18,
        lastSnowfallCm: 6,
        lastSnowfallDate: "2026-11-26",
        avalancheRisk: 1,
      },
    ]);
    expect(b?.lifts).toEqual({ open: 15, total: 31 });
    expect(b?.slopes).toEqual({ open: 35, total: 78 });
    expect(b?.slopesByColor).toEqual({
      green: { open: 5, total: 12 },
      blue: { open: 19, total: 36 },
      red: { open: 10, total: 22 },
      black: { open: 1, total: 8 },
    });
  });

  it("rend null sur une page qu'il ne reconnaît plus, plutôt que des zéros", () => {
    expect(parseStationBulletin("<html><body>Maintenance</body></html>")).toBeNull();
  });
});

describe("isBulletinStale", () => {
  const horsSaison = parseStationBulletin(ALBIEZ_HORS_SAISON)!;
  const ouverte = parseStationBulletin(STATION_OUVERTE)!;

  it("tient pour périmé le bulletin d'Albiez resté sur février, malgré une heure de mise à jour récente", () => {
    expect(horsSaison.updatedAt).toBe("2026-12-07T19:32");
    expect(isBulletinStale(horsSaison, "2026-12-08")).toBe(true);
  });

  it("le reprend dès qu'une chute de moins de 30 jours est saisie, domaine encore fermé", () => {
    const fraiche = {
      ...horsSaison,
      points: horsSaison.points.map((p, i) => (i === 0 ? { ...p, lastSnowfallDate: "2026-11-20" } : p)),
    };
    expect(isBulletinStale(fraiche, "2026-12-08")).toBe(false);
    expect(isBulletinStale(fraiche, "2026-12-21")).toBe(true);
  });

  it("ne cache jamais le bulletin d'un domaine ouvert", () => {
    expect(isBulletinStale(ouverte, "2027-06-01")).toBe(false);
  });
});

describe("isSnowPointStale", () => {
  const [point] = parseStationBulletin(ALBIEZ_OUVERTURE)!.points;

  it("écarte un relevé resté sur l'hiver passé, même domaine ouvert", () => {
    expect(isBulletinStale(parseStationBulletin(ALBIEZ_OUVERTURE)!, "2026-12-22")).toBe(false);
    expect(isSnowPointStale(point, "2026-12-22")).toBe(true);
  });

  it("garde un relevé dès qu'une chute récente est saisie, ou qu'il y a de la neige au sol", () => {
    expect(isSnowPointStale({ ...point, lastSnowfallDate: "2026-12-19" }, "2026-12-22")).toBe(false);
    // Un mois sec : la dernière chute est ancienne, la neige est toujours là.
    expect(isSnowPointStale({ ...point, depthCm: 45 }, "2026-12-22")).toBe(false);
  });
});

describe("nouvelles de la mairie (illiwap)", () => {
  const card = (title: string, date: string, url: string) =>
    `<article itemscope itemtype="https://schema.org/NewsArticle" class="col-12"><a href="#" title="${title}"><h3 itemprop="headline" class="titre-card">
      ${title}    </h3></a><time itemprop="datePublished" content="${date}T19:00:34+01:00">x</time><meta itemprop="url" content="${url}" ></article>`;
  const base = "https://station.illiwap.com/fr/public/73013/actu";
  const page =
    card("Programme de l&#039;ACM semaine de Noël", "2026-12-21", `${base}/programme`) +
    card("Domaine skiable : évolution ouvertures", "2026-12-20", `${base}/evolution`) +
    card("Domaine skiable : ouvertures à partir du samedi 19 décembre", "2026-12-17", `${base}/ouvertures`);

  it("garde la nouvelle du domaine la plus récente, pas le reste de la vie communale", () => {
    expect(parseStationNews(page, "2026-12-22")).toEqual({
      title: "Domaine skiable : évolution ouvertures",
      date: "2026-12-20",
      url: `${base}/evolution`,
    });
  });

  it("se tait quand la dernière nouvelle du domaine est trop ancienne", () => {
    expect(parseStationNews(page, "2027-01-15")).toBeNull();
  });

  it("refuse un lien qui sort du site de la mairie", () => {
    const piege = card("Domaine skiable : pistes ouvertes", "2026-12-21", "https://exemple.test/x");
    expect(parseStationNews(piege, "2026-12-22")).toBeNull();
  });
});
