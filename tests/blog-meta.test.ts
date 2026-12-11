/**
 * Les métadonnées des articles du guide respectent la règle Bing, dans les cinq langues :
 * titre ≤ 65 caractères, meta description entre 120 et 155. Longueurs comptées en
 * caractères Unicode (`[...s].length`), comme les compte un moteur, pas en unités UTF-16.
 *
 * Et la date de modification : jamais avant la publication, toujours au format ISO.
 */
import { describe, expect, it } from "vitest";
import { BLOG_POSTS } from "../lib/blog/posts";
import { LOCALES } from "../lib/i18n/types";

const length = (s: string) => [...s].length;

describe("guide : titres et meta descriptions", () => {
  for (const post of BLOG_POSTS) {
    for (const locale of LOCALES) {
      it(`${post.slug} [${locale}]`, () => {
        const loc = post.locales[locale];
        expect(length(loc.title), loc.title).toBeLessThanOrEqual(65);
        expect(length(loc.metaDescription), loc.metaDescription).toBeGreaterThanOrEqual(120);
        expect(length(loc.metaDescription), loc.metaDescription).toBeLessThanOrEqual(155);
      });
    }
  }
});

describe("guide : date de modification", () => {
  for (const post of BLOG_POSTS) {
    const updated = post.updated;
    if (!updated) continue;
    it(post.slug, () => {
      expect(updated).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(updated > post.date).toBe(true);
    });
  }
});
