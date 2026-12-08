/**
 * Lecture du bulletin Lumiplan (`lib/station-bulletin.ts`), sans réseau.
 *
 * Les deux extraits sont recopiés de vraies pages, relevées le 2026-12-07 : Albiez hors
 * saison (neige remise à 0, bloc des pistes vide) et une station ouverte (Les Menuires),
 * seule façon de voir la forme des totaux de pistes et de remontées avant l'ouverture
 * d'Albiez.
 */
import { describe, expect, it } from "vitest";
import { isBulletinStale, parseStationBulletin } from "@/lib/station-bulletin";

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
    });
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
