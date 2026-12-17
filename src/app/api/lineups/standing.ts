import type { DocumentData } from "firebase-admin/firestore";
import { METRICS } from "@/data/ratings";
import { MIN_VOTES, rankScore, tenth } from "@/data/rankings";

// Each member contributes one score. The first six-metric ballot by a legacy
// voter retires their old overall score in the same transaction (see react).
export function teamStanding(team: DocumentData) {
  const votes = (team.ratingCount ?? 0) + (team.votes ?? 0);
  const units = 10 * METRICS.length;
  const total = METRICS.reduce((sum, key) => sum + (team.totals?.[key] ?? 0), 0);
  const average = votes ? (total + (team.points ?? 0) * units) / (votes * units) : null;
  return { votes, average };
}

const pad = (value: number, width: number) => String(Math.max(0, Math.floor(value))).padStart(width, "0");

/**
 * One indexed string that Firestore sorts (descending) in board order:
 * ranked posts first, then the weighted score as displayed (one decimal),
 * then more voters, then the newer post. Pending posts follow, by voters.
 */
export function rankKey(average: number | null, votes: number, createdMillis: number) {
  const ranked = votes >= MIN_VOTES;
  const score = ranked ? tenth(rankScore(average, votes)) ?? 0 : 0;
  return (ranked ? "1" : "0") + "-" + pad(score * 10, 3) + "-" + pad(votes, 9) + "-" + pad(createdMillis, 15);
}

export function millis(value: unknown) {
  return value && typeof value === "object" && "toMillis" in value ? (value as { toMillis(): number }).toMillis() : Date.now();
}
