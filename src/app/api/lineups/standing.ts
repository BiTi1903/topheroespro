import type { DocumentData } from "firebase-admin/firestore";
import { METRICS } from "@/data/ratings";

// Each member contributes one score. The first six-metric ballot by a legacy
// voter retires their old overall score in the same transaction (see react).
export function teamStanding(team: DocumentData) {
  const votes = (team.ratingCount ?? 0) + (team.votes ?? 0);
  const units = 10 * METRICS.length;
  const total = METRICS.reduce((sum, key) => sum + (team.totals?.[key] ?? 0), 0);
  const average = votes ? (total + (team.points ?? 0) * units) / (votes * units) : null;
  return { votes, average };
}
