import type { DocumentReference, Firestore } from "firebase-admin/firestore";
import { mapScores } from "@/data/community";
import { millis, rankKey, teamStanding } from "../lineups/standing";

// Version 2 of the boards stores a precomputed rankKey on every post so the
// rankings page can page directly in Firestore. Posts written before that
// (and any self-ratings left by owners) are fixed once, the first time a
// board is opened after deploy.
const VERSION = 2;
let done = false;

async function inChunks<T>(items: T[], work: (item: T) => Promise<unknown>) {
  for (let i = 0; i < items.length; i += 20) await Promise.all(items.slice(i, i + 20).map(work));
}

async function fixTeam(db: Firestore, ref: DocumentReference) {
  await db.runTransaction(async tx => {
    const team = (await tx.get(ref)).data();
    if (!team) return;
    const own = team.ownerId ? ref.collection("reactions").doc(team.ownerId) : null;
    const self = own ? (await tx.get(own)).data() : undefined;
    if (self?.scores) {
      team.totals = mapScores(key => (team.totals?.[key] ?? 0) - Math.round(self.scores[key] * 10));
      team.ratingCount = Math.max(0, (team.ratingCount ?? 0) - 1);
    }
    if (self?.score != null) {
      team.points = (team.points ?? 0) - self.score;
      team.votes = Math.max(0, (team.votes ?? 0) - 1);
    }
    if (own && (self?.scores || self?.score != null)) {
      if (self.liked) tx.set(own, { liked: true });
      else tx.delete(own);
    }
    if (!team.ratingCount) team.totals = mapScores(() => 0);
    const { votes, average } = teamStanding(team);
    tx.update(ref, {
      totals: team.totals ?? mapScores(() => 0), ratingCount: team.ratingCount ?? 0,
      votes: team.votes ?? 0, points: team.points ?? 0,
      rankKey: rankKey(average, votes, millis(team.createdAt)),
    });
  });
}

async function fixPhoto(db: Firestore, ref: DocumentReference) {
  await db.runTransaction(async tx => {
    const photo = (await tx.get(ref)).data();
    if (!photo) return;
    const average = photo.votes ? photo.points / photo.votes : null;
    tx.update(ref, { rankKey: rankKey(average, photo.votes, millis(photo.createdAt)) });
  });
}

export async function ensureRankKeys(db: Firestore) {
  if (done) return;
  const marker = db.collection("communityMeta").doc("ranking");
  if ((await marker.get()).get("version") === VERSION) { done = true; return; }
  const [teams, photos] = await Promise.all([
    db.collection("communityLineups").select().get(),
    db.collection("communityFortresses").select().get(),
  ]);
  await inChunks(teams.docs, doc => fixTeam(db, doc.ref));
  await inChunks(photos.docs, doc => fixPhoto(db, doc.ref));
  await marker.set({ version: VERSION, at: new Date() });
  done = true;
}

