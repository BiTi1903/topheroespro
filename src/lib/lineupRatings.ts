import { doc, onSnapshot } from "firebase/firestore";
import { db } from "@/firebase-db";
import { resolveRatings, type Ratings } from "@/data/ratings";

// Use the site's existing public-read / admin-write catalogue. This metadata
// doc has no "name", so orderBy("name") excludes it from both category lists.
export const ratingsDocument = doc(db, "categories", "lineup-ratings");

export function watchRatings(onData: (ratings: Ratings) => void, onError: () => void) {
  return onSnapshot(ratingsDocument, { includeMetadataChanges: true }, snapshot => {
    // Do not treat a missing offline cache entry or an uncommitted edit as published.
    if (!snapshot.metadata.fromCache && !snapshot.metadata.hasPendingWrites) {
      onData(resolveRatings(snapshot.data()));
    }
  }, onError);
}
