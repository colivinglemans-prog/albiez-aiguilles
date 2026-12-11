/**
 * Chaque photo affichée avec `Photo.alt` a son texte alternatif dans les cinq langues
 * (`PHOTO_ALTS`, lib/photo-alts.ts) : le nom de fichier n'est qu'un repli, il ne doit jamais
 * arriver en production. Une photo déposée dans une galerie sans entrée dans la table fait
 * échouer ce test.
 *
 * Photos couvertes : la visite des deux saisons (galerie, hero de repli, couchages), le hero
 * désigné, les mosaïques des cartes de saison et les photos d'activités réellement appariées
 * à une activité du dictionnaire.
 */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { PHOTO_ALTS } from "../lib/photo-alts";
import { gallerySpaces, listPhotos } from "../lib/photos";
import { HERO_PHOTOS, SLEEPING_PHOTOS } from "../lib/property";
import { getDictionary } from "../lib/i18n/dictionaries";
import { DEFAULT_LOCALE, LOCALES } from "../lib/i18n/locales";
import { SEASONS } from "../lib/seasons";

const relative = (src: string) => src.replace(/^\/images\//, "");

function displayedPhotos(): string[] {
  const t = getDictionary(DEFAULT_LOCALE);
  const set = new Set<string>();
  for (const season of SEASONS) {
    for (const { photos } of gallerySpaces(season, DEFAULT_LOCALE)) {
      for (const p of photos) set.add(relative(p.src));
    }
    set.add(`${season}/${HERO_PHOTOS[season]}`);
    set.add(`${season}/_mosaique-${season}.jpg`);
    // Les photos d'activités sont appariées par position : seules les N premières s'affichent.
    const count = t.seasons[season].activities.length;
    for (const p of listPhotos(`activites-${season}`).slice(0, count)) set.add(relative(p.src));
  }
  for (const files of Object.values(SLEEPING_PHOTOS)) {
    for (const f of files) set.add(`commun/${f}`);
  }
  return [...set].sort();
}

describe("textes alternatifs des photos", () => {
  const photos = displayedPhotos();

  it("la liste des photos affichées n'est pas vide", () => {
    expect(photos.length).toBeGreaterThan(20);
  });

  for (const photo of photos) {
    it(photo, () => {
      const alts = PHOTO_ALTS[photo];
      expect(alts, `${photo} : aucune entrée dans PHOTO_ALTS`).toBeDefined();
      for (const locale of LOCALES) {
        const alt = alts?.[locale] ?? "";
        expect(alt.trim().length, `${photo} [${locale}]`).toBeGreaterThan(10);
        expect(alt).not.toMatch(/wi-?fi/i);
        expect(alt).not.toMatch(/sud-ouest|south-west|südwest|suroeste|sud-ovest/i);
      }
    });
  }

  it("chaque entrée de la table désigne un fichier qui existe", () => {
    for (const key of Object.keys(PHOTO_ALTS)) {
      expect(fs.existsSync(path.join(process.cwd(), "public", "images", key)), key).toBe(true);
    }
  });
});
