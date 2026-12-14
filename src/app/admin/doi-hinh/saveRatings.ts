import type { User } from "firebase/auth";
import { deleteField, runTransaction } from "firebase/firestore";
import { auth, db } from "@/firebase";
import { ratingsDocument } from "@/lib/lineupRatings";
import { DEFAULT_RATINGS, equalScores, resolveRatings, validScores, type Scores } from "@/data/ratings";
import type { Lineup } from "@/data/lineups";

export class RatingsConflict extends Error {}

// Respect an explicit admin claim. For the existing /admin login without
// custom claims, Firestore enforces the same write rights as the category editor.
export async function canEditRatings(user: User) {
  if (user.isAnonymous) return false;
  const { claims } = await user.getIdTokenResult();
  return claims.admin === undefined || claims.admin === true;
}

export async function saveRatings(id: Lineup["id"], original: Scores, next: Scores) {
  if (!auth.currentUser || !(await canEditRatings(auth.currentUser))) throw new Error("Sign in required");
  if (!Object.hasOwn(DEFAULT_RATINGS, id) || !validScores(next)) throw new Error("Invalid team or scores");

  await runTransaction(db, async transaction => {
    const snapshot = await transaction.get(ratingsDocument);
    const current = resolveRatings(snapshot.data())[id];
    if (!equalScores(current, original) && !equalScores(current, next)) throw new RatingsConflict();
    if (equalScores(next, DEFAULT_RATINGS[id])) {
      if (snapshot.exists()) transaction.update(ratingsDocument, { [id]: deleteField() });
    } else {
      transaction.set(ratingsDocument, { [id]: next }, { mergeFields: [id] });
    }
  });
}
