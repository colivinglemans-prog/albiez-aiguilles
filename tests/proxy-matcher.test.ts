import { describe, expect, it } from "vitest";
import { ENCODED_PATH_MATCHERS } from "@sejour/socle/lib/proxy";
import { config } from "@/proxy";

/**
 * Le matcher de `proxy.ts` doit être un littéral (Next l'analyse au build) : les motifs des
 * chemins encodés du socle y sont donc **recopiés**. Ce test casse si la copie dérive du socle.
 */
describe("matcher du proxy", () => {
  it("contient les motifs ENCODED_PATH_MATCHERS du socle, à l'identique", () => {
    for (const motif of ENCODED_PATH_MATCHERS) expect(config.matcher).toContain(motif);
  });

  it("garde la racine, le dashboard et son API", () => {
    expect(config.matcher.slice(0, 3)).toEqual(["/", "/dashboard/:path*", "/api/dashboard/:path*"]);
  });
});
