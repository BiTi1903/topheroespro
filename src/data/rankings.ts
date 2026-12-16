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
};
export type RankedTeam = Standing & { kind: "team"; slots: string[]; skins: LineupSkins };
export type Photo = Standing & { kind: "photo"; own: boolean; score: number | null };
export type BoardPage = {
  account: string | null; entries: (RankedTeam | Photo)[]; total: number; page: number;
};
