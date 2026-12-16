export function normalizeSearch(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/g, "d").replace(/\btuong vy\b/g, "tuong vi").replace(/\bly ly\b/g, "lyly").trim();
}
