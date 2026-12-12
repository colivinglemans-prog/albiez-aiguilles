import { NextRequest, NextResponse } from "next/server";
import { del, list, put } from "@vercel/blob";
import { verifyCronAuth } from "@sejour/socle/lib/cron-auth";
import { backupSummary, runBeds24Backup, type BackupStore } from "@sejour/socle/lib/beds24-backup";
import { sendNtfy } from "@sejour/socle/lib/ntfy";
import { todayParis } from "@sejour/socle/lib/time";
import { toutesLesReservations } from "@/lib/beds24";
import { beat } from "@/lib/heartbeat";

/**
 * Sauvegarde hebdomadaire du compte Beds24 d'Albiez vers Vercel Blob, **stockage privé**
 * (audit du 09/12/2026, constat N1 : Barbusse sauvegardait le sien depuis le 2026-11-07, Albiez
 * jamais). Le cœur est dans le socle (`lib/beds24-backup.ts`, v4.4.0) : nom
 * `beds24-backup/AAAA-MM-JJ_N.json.gz`, refus d'une sauvegarde vide ou sous la moitié de la
 * précédente (rien d'effacé), 8 sauvegardes gardées, aucun contenu dans la réponse, les logs ou
 * la notification — des comptes seulement.
 *
 * Lecture par la voie `lecture` (`toutesLesReservations`) : réservations, prix, lignes de facture
 * et infoItems, **sans l'identité des voyageurs**, que seule la voie `messagerie` peut lire.
 *
 * Store `albiez-sauvegardes` (privé), relié au projet en **Production seulement** :
 * `BLOB_READ_WRITE_TOKEN` n'existe ni en preview ni en local, où la route répond 500 (stockage
 * inaccessible). Planifiée par `vercel.json` (dimanche 03:35 UTC, hors du passage de la
 * messagerie à :30 ; en-tête `Authorization: Bearer $CRON_SECRET` posé par Vercel). Succès → ntfy priorité 1 ; échec → priorité 4.
 *
 * `?dry=1` lit Beds24 et le store et rend les comptes, sans rien écrire ni effacer.
 */
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const blobStore: BackupStore = {
  async list(prefix) {
    const paths: string[] = [];
    let cursor: string | undefined;
    do {
      const page = await list({ prefix, limit: 1000, cursor });
      paths.push(...page.blobs.map((b) => b.pathname));
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);
    return paths;
  },
  async put(pathname, body) {
    await put(pathname, body, {
      access: "private",
      contentType: "application/gzip",
      addRandomSuffix: false,
      allowOverwrite: true,
    });
  },
  async del(pathnames) {
    await del(pathnames);
  },
};

export async function GET(request: NextRequest) {
  if (!verifyCronAuth(request)) {
    return NextResponse.json({ erreur: "Non autorisé" }, { status: 401 });
  }
  const dry = request.nextUrl.searchParams.get("dry") === "1";
  const today = todayParis();

  try {
    const result = await runBeds24Backup({ fetchAll: toutesLesReservations, store: blobStore, today, dry });
    if (result.dry) return NextResponse.json({ success: true, ...result });

    await sendNtfy(backupSummary(result), {
      title: `Albiez — sauvegarde Beds24 du ${today}`,
      priority: 1,
      tags: ["floppy_disk"],
    }).catch((e) => console.error("[beds24-backup] ntfy", e instanceof Error ? e.message : e));
    await beat("beds24-backup", "ok");
    return NextResponse.json({
      success: true,
      pathname: result.pathname,
      count: result.count,
      byProperty: result.byProperty,
      gzipBytes: result.gzipBytes,
      kept: result.kept,
      deleted: result.deleted,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("[beds24-backup]", message);
    if (!dry) {
      await beat("beds24-backup", "error");
      await sendNtfy(`Échec : ${message}`, {
        title: `Albiez — sauvegarde Beds24 du ${today}`,
        priority: 4,
        tags: ["warning"],
      }).catch((e) => console.error("[beds24-backup] ntfy", e instanceof Error ? e.message : e));
    }
    return NextResponse.json({ success: false, erreur: message }, { status: 500 });
  }
}
