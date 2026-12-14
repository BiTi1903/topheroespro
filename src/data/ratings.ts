import defaults from "./lineup-ratings.json";
import { LINEUPS, teamSlots, type Lineup } from "./lineups";
import type { HeroProfile } from "./heroes";

export const METRICS = ["pvp", "pve", "beginner", "league", "nature", "horde"] as const;
export type Scores = Record<typeof METRICS[number], number>;

export type Ratings = Record<Lineup["id"], Scores>;
export const DEFAULT_RATINGS: Ratings = defaults;

export function validScores(input: unknown): input is Scores {
  if (!input || typeof input !== "object" || Object.keys(input).length !== METRICS.length) return false;
  const scores = input as Partial<Scores>;
  return METRICS.every(key => {
    const n = scores[key];
    return typeof n === "number" && Number.isFinite(n) && n >= 0 && n <= 10 && Number.isInteger(n * 10);
  });
}

export function equalScores(a: Scores, b: Scores) {
  return METRICS.every(key => a[key] === b[key]);
}

// Ignore unknown teams and malformed overrides independently.
export function resolveRatings(data?: Record<string, unknown>): Ratings {
  const ratings = { ...DEFAULT_RATINGS };
  for (const team of LINEUPS) {
    const scores = data?.[team.id];
    if (validScores(scores)) ratings[team.id] = scores;
  }
  return ratings;
}

// Left/right swaps preserve a score. Moving a hero between rows creates a different lineup.
function signature(ids: string[]) {
  return [0, 2, 4].map(i => ids.slice(i, i + 2).sort().join(",")).join("/");
}

const presets = LINEUPS.map(team => {
  const ids = teamSlots(team);
  return { id: team.id, ids, signature: signature(ids) };
});

export function teamRating(heroes: HeroProfile[], ratings: Ratings) {
  const ids = heroes.map(hero => hero.id);
  const key = signature(ids);
  const preset = presets.find(p => p.signature === key);
  if (preset) return { scores: ratings[preset.id], estimated: false };

  // Estimate a custom lineup from similar presets. A hero in the same row
  // carries twice the weight of a match in a different row.
  const weights = presets.map(p => {
    let matches = 0;
    ids.forEach((id, i) => {
      const slot = p.ids.indexOf(id);
      if (slot >= 0) matches += Math.floor(slot / 2) === Math.floor(i / 2) ? 2 : 1;
    });
    return matches ** 3;
  });
  const total = weights.reduce((sum, w) => sum + w, 0);
  const scores = {} as Scores;
  for (const metric of METRICS) {
    const sum = presets.reduce((n, p, i) => n + weights[i] * ratings[p.id][metric], 0);
    scores[metric] = total ? Math.round(sum / total * 10) / 10 : 5;
  }
  return { scores, estimated: true };
}
