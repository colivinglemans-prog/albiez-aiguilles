import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

/**
 * Magasin partagé des access tokens Beds24 sur Upstash (`lib/kv.ts`) : un faux Upstash et un faux
 * Beds24 derrière `fetch`, sans réseau. Chaque `import` après `vi.resetModules()` joue une
 * instance serverless froide.
 */

const KV_URL = "https://kv.exemple.invalid";
const ENV = {
  BEDS24_PROPERTY_ID: "000000",
  BEDS24_PUBLIC_REFRESH_TOKEN: "rt-public-factice",
  BEDS24_READ_REFRESH_TOKEN: "rt-lecture-factice",
  BEDS24_REFRESH_TOKEN: "rt-ecriture-factice",
  BEDS24_MESSAGES_REFRESH_TOKEN: "rt-messagerie-factice",
  KV_REST_API_URL: KV_URL,
  KV_REST_API_TOKEN: "kv-factice",
};

let kv: Map<string, string>;
let echanges: string[];

async function faux(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
  const url = new URL(input instanceof Request ? input.url : String(input));
  if (url.origin === KV_URL) {
    if (url.pathname.startsWith("/get/")) {
      return Response.json({ result: kv.get(decodeURIComponent(url.pathname.slice(5))) ?? null });
    }
    const [cmd, key, value] = JSON.parse(String(init?.body)) as string[];
    if (cmd === "SET") kv.set(key, value);
    if (cmd === "DEL") kv.delete(key);
    return Response.json({ result: "OK" });
  }
  if (url.pathname.endsWith("/authentication/token")) {
    const rt = new Headers(init?.headers).get("refreshToken") ?? "";
    echanges.push(rt);
    return Response.json({ token: `access-${rt}`, expiresIn: 86_400 });
  }
  return Response.json({ data: [] });
}

const instanceFroide = async () => {
  vi.resetModules();
  return import("@/lib/beds24");
};

beforeEach(() => {
  kv = new Map();
  echanges = [];
  for (const [k, v] of Object.entries(ENV)) vi.stubEnv(k, v);
  vi.stubGlobal("fetch", vi.fn(faux));
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("jetons Beds24 partagés dans Upstash", () => {
  it("une seconde instance froide relit le jeton au lieu de refaire un échange", async () => {
    await (await instanceFroide()).contraintes("2027-02-01", "2027-02-07");
    expect(echanges).toEqual([ENV.BEDS24_PUBLIC_REFRESH_TOKEN]);

    await (await instanceFroide()).contraintes("2027-02-01", "2027-02-07");
    expect(echanges).toEqual([ENV.BEDS24_PUBLIC_REFRESH_TOKEN]);
  });

  it("une clé par jeton, préfixée albiez:, sans le refresh token en clair", async () => {
    const beds24 = await instanceFroide();
    await beds24.contraintes("2027-02-01", "2027-02-07");
    await beds24.kitLingePris(1);
    const cles = [...kv.keys()];
    expect(cles).toHaveLength(2);
    for (const k of cles) {
      expect(k).toMatch(/^albiez:beds24:access:/);
      for (const rt of Object.values(ENV)) expect(k).not.toContain(rt);
    }
    // Chaque voie a reçu l'access token de son propre refresh token.
    expect(echanges.sort()).toEqual([ENV.BEDS24_PUBLIC_REFRESH_TOKEN, ENV.BEDS24_READ_REFRESH_TOKEN].sort());
  });

  it("sans KV configuré, rien n'est écrit et le client échange comme avant", async () => {
    vi.stubEnv("KV_REST_API_URL", "");
    await (await instanceFroide()).contraintes("2027-02-01", "2027-02-07");
    await (await instanceFroide()).contraintes("2027-02-01", "2027-02-07");
    expect(kv.size).toBe(0);
    expect(echanges).toEqual([ENV.BEDS24_PUBLIC_REFRESH_TOKEN, ENV.BEDS24_PUBLIC_REFRESH_TOKEN]);
  });

  it("une valeur illisible dans Upstash vaut « rien » : nouvel échange, pas d'erreur", async () => {
    const beds24 = await instanceFroide();
    await beds24.contraintes("2027-02-01", "2027-02-07");
    for (const k of kv.keys()) kv.set(k, "pas du json");
    await expect((await instanceFroide()).contraintes("2027-02-01", "2027-02-07")).resolves.toBeDefined();
    expect(echanges).toHaveLength(2);
  });
});
