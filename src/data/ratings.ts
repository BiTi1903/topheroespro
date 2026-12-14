import defaults from "./lineup-ratings.json";
import { LINEUPS, teamSlots } from "./lineups";
import type { HeroProfile } from "./heroes";

export const METRICS = ["pvp", "pve", "beginner", "league", "nature", "horde"] as const;
export type Scores = Record<typeof METRICS[number], number>;

export function validScores(input: unknown): input is Scores {
  if (!input || typeof input !== "object") return false;
  const scores = input as Partial<Scores>;
  return METRICS.every(key => {
    const n = scores[key];
    return typeof n === "number" && Number.isFinite(n) && n >= 0 && n <= 10;
  });
}

// Left/right swaps preserve a score. Moving a hero between rows creates a different lineup.
function signature(ids: string[]) {
  return [0, 2, 4].map(i => ids.slice(i, i + 2).sort().join(",")).join("/");
}

const presets = LINEUPS.map(team => {
  const ids = teamSlots(team);
  return { id: team.id, ids, signature: signature(ids), scores: defaults[team.id] };
});

export function teamRating(heroes: HeroProfile[]) {
  const ids = heroes.map(hero => hero.id);
  const key = signature(ids);
  const preset = presets.find(p => p.signature === key);
  if (preset) return { key, scores: preset.scores, estimated: false };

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
    const sum = presets.reduce((n, p, i) => n + weights[i] * p.scores[metric], 0);
    scores[metric] = total ? Math.round(sum / total * 10) / 10 : 5;
  }
  return { key, scores, estimated: true };
}
