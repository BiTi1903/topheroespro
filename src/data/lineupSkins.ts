import { HERO_SKINS } from "./hero-skins";

// Key by hero so a skin follows its owner when two positions are swapped.
export type LineupSkins = Record<string, string>;

export function skinOf(id: string, skin?: string) {
  return skin ? HERO_SKINS.find(s => s.hero.id === id && s.id === skin) : undefined;
}

export function validSkins(slots: string[], value: unknown): value is LineupSkins {
  return !!value && typeof value === "object" && !Array.isArray(value) &&
    Object.entries(value).every(([id, skin]) => slots.includes(id) && !!skinOf(id, skin));
}

export function selectedSkins(slots: string[], skins: LineupSkins) {
  return Object.fromEntries(slots.filter(id => skinOf(id, skins[id])).map(id => [id, skins[id]]));
}

export function encodeSkins(slots: string[], skins: LineupSkins) {
  return slots.some(id => skins[id]) ? slots.map(id => skins[id] ?? "").join(",") : "";
}

export function parseSkins(slots: string[], value: string | null): LineupSkins {
  const choices = value?.split(",") ?? [];
  if (choices.length !== slots.length) return {};
  return selectedSkins(slots, Object.fromEntries(slots.map((id, i) => [id, choices[i]])));
}
