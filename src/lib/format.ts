/** 1 234 567 -> "1,23M" ; 12 500 -> "12,5K" */
export function short(n: number): string {
  if (!n) return "–";
  const abs = Math.abs(n);
  const fmt = (v: number) => v.toLocaleString("vi-VN", { maximumFractionDigits: v >= 100 ? 0 : v >= 10 ? 1 : 2 });
  if (abs >= 1e9) return `${fmt(n / 1e9)}B`;
  if (abs >= 1e6) return `${fmt(n / 1e6)}M`;
  if (abs >= 1e3) return `${fmt(n / 1e3)}K`;
  return n.toLocaleString("vi-VN");
}

export function full(n: number): string {
  return n.toLocaleString("vi-VN");
}
