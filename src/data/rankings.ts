import type { LineupSkins } from "./lineupSkins";

export const IMAGE_LIMIT = 4 * 1024 * 1024;
export const PHOTO_LIMIT = 6;
export const RANK_PAGE = 12;
export const boards = {
  latest: { href: "/bang-xep-hang", name: "Ảnh mới" },
  "phao-dai": { href: "/bang-xep-hang?muc=phao-dai", name: "BXH Pháo Đài" },
  "doi-hinh": { href: "/bang-xep-hang?muc=doi-hinh", name: "BXH Đội Hình" },
};
export type Board = keyof typeof boards;
export function boardOf(value: unknown): Board {
  return value === "doi-hinh" || value === "phao-dai" ? value : "latest";
}
export type Standing = {
  id: string; title: string; author: string; rank: number | null;
  average: number | null; votes: number;
  /** Weighted ranking score, rounded as shown. Null while under review. */
  score: number | null;
};
export type RankedTeam = Standing & { kind: "team"; slots: string[]; skins: LineupSkins };
export type Photo = Standing & { kind: "photo"; own: boolean; mine: number | null };
export type BoardPage = {
  account: string | null; entries: (RankedTeam | Photo)[]; total: number; page: number;
};

// Shared by both boards. A post joins the official ranking once it has
// MIN_VOTES voters; before that it is shown as "Đang đánh giá".
export const MIN_VOTES = 5;
// Bayesian average: every post starts with PRIOR_WEIGHT imaginary votes of
// PRIOR_SCORE, so a handful of perfect scores cannot outrank many good ones.
export const PRIOR_SCORE = 7;
export const PRIOR_WEIGHT = 5;

export function rankScore(average: number | null, votes: number) {
  if (average === null || !votes) return null;
  return (average * votes + PRIOR_SCORE * PRIOR_WEIGHT) / (votes + PRIOR_WEIGHT);
}

export const tenth = (value: number | null) => value === null ? null : Math.round(value * 10) / 10;
