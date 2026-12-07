/**
 * Prévisions de neige (`lib/snow-forecast.ts`), sans réseau : altitudes tirées de `RESORT`,
 * lecture d'une réponse Open-Meteo à plusieurs points (forme relevée le 2026-12-07).
 * `Math.round(-4.5)` vaut −4 en JavaScript (arrondi vers +∞ à mi-chemin).
 */
import { describe, expect, it } from "vitest";
import { RESORT } from "@/lib/property";
import { forecastAltitudes, parseOpenMeteo } from "@/lib/snow-forecast";

const daily = (snow: number[], rain: number[]) => ({
  daily: {
    time: ["2026-12-10", "2026-12-11"],
    snowfall_sum: snow,
    rain_sum: rain,
    temperature_2m_min: [-2.4, -4.5],
    temperature_2m_max: [0.1, -1.3],
  },
});

describe("prévisions de neige", () => {
  it("prend le haut et le bas des pistes dans RESORT, le milieu entre les deux", () => {
    const [haut, milieu, bas] = forecastAltitudes();
    expect(haut).toBe(RESORT.altitudeMax);
    expect(bas).toBe(RESORT.altitudeMin);
    expect(milieu).toBeGreaterThan(bas);
    expect(milieu).toBeLessThan(haut);
  });

  it("lit une réponse à plusieurs altitudes, dans l'ordre demandé", () => {
    const f = parseOpenMeteo([daily([2.73, 11.9], [0, 0]), daily([1.2, 9.04], [3.1, 0])], [2060, 1500]);
    expect(f).toEqual([
      {
        altitude: 2060,
        days: [
          { date: "2026-12-10", snowCm: 2.7, rainMm: 0, tempMin: -2, tempMax: 0 },
          { date: "2026-12-11", snowCm: 11.9, rainMm: 0, tempMin: -4, tempMax: -1 },
        ],
      },
      {
        altitude: 1500,
        days: [
          { date: "2026-12-10", snowCm: 1.2, rainMm: 3.1, tempMin: -2, tempMax: 0 },
          { date: "2026-12-11", snowCm: 9, rainMm: 0, tempMin: -4, tempMax: -1 },
        ],
      },
    ]);
  });

  it("refuse une réponse incomplète plutôt que d'afficher des zéros", () => {
    expect(() => parseOpenMeteo([daily([1], [0])], [2060, 1500])).toThrow();
    expect(() => parseOpenMeteo([{}, {}], [2060, 1500])).toThrow();
  });
});
