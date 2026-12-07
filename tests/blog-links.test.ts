/**
 * Liens internes des articles du guide (socle v4.1.0, `testing/blog-links`).
 *
 * Chaque `href="/…"` écrit dans `lib/blog/content/{locale}/*.tsx` doit viser un article publié
 * ou une page du site, dans la langue du fichier, et chaque article doit renvoyer au moins une
 * fois vers une page qui vend : l'accueil ou une page de saison (avec ou sans `#reserver`).
 * `/tarifs` reste discrète (jamais liée depuis un article) et le guide d'arrivée est caché.
 */
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { auditBlogLinks, formatBlogLinkIssues } from "@sejour/socle/testing/blog-links";
import { BLOG_POSTS } from "@/lib/blog/posts";
import { LOCALES } from "@/lib/i18n/locales";
import { SEASON_SLUGS } from "@/lib/seasons";

const contentDir = fileURLToPath(new URL("../lib/blog/content/", import.meta.url));

/** Pages qui vendent : l'accueil et les deux pages de saison. */
function sellingPages(locale: string): string[] {
  const seasons = SEASON_SLUGS[locale as keyof typeof SEASON_SLUGS];
  return [`/${locale}`, `/${locale}/${seasons.hiver}`, `/${locale}/${seasons.ete}`];
}

describe("liens internes des articles du guide", () => {
  it("visent une page existante, dans la bonne langue, et chaque article renvoie vers une page qui vend", () => {
    const issues = auditBlogLinks({
      contentDir,
      locales: LOCALES,
      articleSegment: "guide",
      slugs: BLOG_POSTS.map((p) => p.slug),
      pages: (l) => [
        ...sellingPages(l),
        `/${l}/guide`,
        `/${l}/sejour`,
        `/${l}/conditions`,
        `/${l}/mentions-legales`,
      ],
      anchors: [
        "reserver",
        "appartement",
        "avis",
        "galerie",
        "linge",
        "situation",
        "infos-pratiques",
        "hote",
        "distinctions",
        "saisons",
        "activites",
      ],
      sellingPages,
      forbidden: (l) => [`/${l}/tarifs`, `/${l}/guide-arrivee`, `/${l}/sejour-longue-duree`, `/${l}/residence`],
    });
    expect(issues, formatBlogLinkIssues(issues)).toEqual([]);
  });
});
