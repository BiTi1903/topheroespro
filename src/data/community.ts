import type { LineupSkins } from "./lineupSkins";
import { METRICS, validScores, type Scores } from "./ratings";

export const MAX_LINEUPS = 3;

export type CommunityAccount = { displayName: string; published: number };
export type CommunityTeam = {
  id: string;
  title: string;
  slots: string[];
  skins: LineupSkins;
  author: { displayName: string };
  own: boolean;
  hearts: number;
  liked: boolean;
  scores: Scores | null;
  averages: Scores | null;
  votes: number;
  average: number | null;
  legacy: { votes: number; average: number } | null;
};

export function validVote(value: unknown): value is Scores {
  return validScores(value) && METRICS.every(key => value[key] >= 1);
}

export function mapScores(value: (key: keyof Scores) => number): Scores {
  return Object.fromEntries(METRICS.map(key => [key, value(key)])) as Scores;
}
