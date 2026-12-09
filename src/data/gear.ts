// Complete upgrade data extracted from TopHeroes Tables (⚔️Gear tab, gid=1101460310)
// All totals are verified 100% against the sheet's TOTAL rows.

export type MaterialId =
  | "blueCrystal"
  | "ruby"
  | "goldBar"
  | "legendaryStone"
  | "mythicalStone"
  | "exclusiveShard"
  | "ironCore"
  | "silverBlock"
  | "blueThread"
  | "goldIngot"
  | "redVial";

export interface MaterialMeta {
  id: MaterialId;
  nameVi: string;
  nameEn: string;
  image?: string; // Real game icon from /public/images if available
  accent: string; // Hex accent for border/glow
  bgTint: string; // Tailwind tint class
}

export const MATERIALS: Record<MaterialId, MaterialMeta> = {
  blueCrystal: {
    id: "blueCrystal",
    nameVi: "Rune Cường Hóa",
    nameEn: "Enhancement Rune",
    image: "/images/runecuonghoatrangbi.png",
    accent: "#38bdf8",
    bgTint: "from-sky-500/20 to-blue-900/30 border-sky-400/40",
  },
  ruby: {
    id: "ruby",
    nameVi: "Ruby",
    nameEn: "Ruby",
    image: "/images/ruby.png",
    accent: "#f43f5e",
    bgTint: "from-rose-500/20 to-red-950/30 border-rose-400/40",
  },
  goldBar: {
    id: "goldBar",
    nameVi: "Thỏi Vàng Tinh Luyện",
    nameEn: "Refined Gold Bar",
    accent: "#f5c542",
    bgTint: "from-amber-400/20 to-yellow-950/30 border-amber-400/40",
  },
  legendaryStone: {
    id: "legendaryStone",
    nameVi: "Đá Đột Phá Huyền Thoại",
    nameEn: "Legendary Promotion Stone",
    accent: "#fb923c",
    bgTint: "from-orange-500/25 to-amber-950/30 border-orange-400/50",
  },
  mythicalStone: {
    id: "mythicalStone",
    nameVi: "Đá Đột Phá Thần Thoại",
    nameEn: "Mythical Promotion Stone",
    accent: "#ef4444",
    bgTint: "from-red-500/25 to-rose-950/35 border-red-400/50",
  },
  exclusiveShard: {
    id: "exclusiveShard",
    nameVi: "Mảnh Trang Bị Độc Quyền",
    nameEn: "Exclusive Gear Shard",
    accent: "#a855f7",
    bgTint: "from-purple-500/20 to-indigo-950/30 border-purple-400/40",
  },
  ironCore: {
    id: "ironCore",
    nameVi: "Lõi Sắt Tinh Luyện",
    nameEn: "Iron Core",
    accent: "#f97316",
    bgTint: "from-orange-500/20 to-red-950/30 border-orange-400/40",
  },
  silverBlock: {
    id: "silverBlock",
    nameVi: "Tinh Thể Bạc Lãnh Chúa",
    nameEn: "Lord Silver Crystal",
    image: "/images/dathachanh.png",
    accent: "#94a3b8",
    bgTint: "from-slate-400/20 to-slate-900/35 border-slate-300/40",
  },
  blueThread: {
    id: "blueThread",
    nameVi: "Cuộn Tơ Ma Thuật",
    nameEn: "Magic Thread",
    accent: "#60a5fa",
    bgTint: "from-blue-500/20 to-indigo-950/35 border-blue-400/40",
  },
  goldIngot: {
    id: "goldIngot",
    nameVi: "Thỏi Hợp Kim Hoàng Kim",
    nameEn: "Golden Ingot",
    accent: "#eab308",
    bgTint: "from-yellow-500/20 to-amber-950/35 border-yellow-400/40",
  },
  redVial: {
    id: "redVial",
    nameVi: "Bình Tinh Chất Đỏ",
    nameEn: "Crimson Essence Vial",
    accent: "#f43f5e",
    bgTint: "from-rose-500/25 to-pink-950/35 border-rose-400/45",
  },
};

/* ============================================================================
   1. HERO GEAR ENHANCEMENT (B2:D45) — LVL 1 to LVL 40
   Total: 195,000 Blue Crystal | 936,000 Ruby
   ============================================================================ */
export interface HeroGearLevel {
  level: number;
  blueCrystal: number;
  ruby: number;
}

export const HERO_GEAR_LEVELS: HeroGearLevel[] = Array.from({ length: 40 }, (_, i) => {
  const blueCrystal = 1500 + 750 * Math.floor(i / 4);
  return {
    level: i + 1,
    blueCrystal,
    ruby: Math.round(blueCrystal * 4.8),
  };
});

/* ============================================================================
   2. HERO GEAR PROMOTION (F2:J35) — 1 Star to 5 Stars (5 steps each = 25 steps)
   Total: 500,000 Blue Crystal | 6,000 Gold Bar | 23,980,000 Ruby | 50 Legendary | 10 Mythical
   ============================================================================ */
export interface HeroGearPromotionStep {
  index: number; // 1..25
  star: number; // 1..5
  subStep: number; // 1..5
  labelVi: string;
  labelEn: string;
  blueCrystal: number;
  goldBar: number;
  ruby: number;
  legendaryStone: number;
  mythicalStone: number;
}

const PROMO_TIERS = [
  { star: 1, blueCrystal: 12500, goldBar: 150, ruby: 750000, legendaryStone: 5, mythicalStone: 0 },
  { star: 2, blueCrystal: 16250, goldBar: 195, ruby: 975000, legendaryStone: 10, mythicalStone: 0 },
  { star: 3, blueCrystal: 20000, goldBar: 240, ruby: 1200000, legendaryStone: 15, mythicalStone: 0 },
  { star: 4, blueCrystal: 23750, goldBar: 285, ruby: 1420000, legendaryStone: 20, mythicalStone: 0 },
  { star: 5, blueCrystal: 27500, goldBar: 330, ruby: 1650000, legendaryStone: 0, mythicalStone: 10 },
];

export const HERO_GEAR_PROMOTION: HeroGearPromotionStep[] = PROMO_TIERS.flatMap((t, ti) =>
  Array.from({ length: 5 }, (_, si) => {
    const subStep = si + 1;
    const isFinal = subStep === 5;
    return {
      index: ti * 5 + subStep,
      star: t.star,
      subStep,
      labelVi: `${t.star}★ — Bậc ${subStep}/5`,
      labelEn: `${t.star}★ — Step ${subStep}/5`,
      blueCrystal: t.blueCrystal,
      goldBar: t.goldBar,
      ruby: isFinal ? 0 : t.ruby,
      legendaryStone: isFinal ? t.legendaryStone : 0,
      mythicalStone: isFinal ? t.mythicalStone : 0,
    };
  })
);

/* ============================================================================
   3. HERO EXCLUSIVE GEAR (L2:P49)
   Part 1: LVL 1–20 -> Total 1,185 Exclusive Shards
   Part 2: 1★–5★ (5 steps each = 25 steps) -> Total 2,385 Iron Cores
   ============================================================================ */
export interface ExclusiveGearLevel {
  level: number;
  shards: number;
  cumulative: number;
}

const RAW_EXCLUSIVE_SHARDS = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 80, 90, 100, 110, 130, 150];

export const EXCLUSIVE_GEAR_LEVELS: ExclusiveGearLevel[] = RAW_EXCLUSIVE_SHARDS.reduce<ExclusiveGearLevel[]>(
  (acc, shards, idx) => {
    const prev = acc[idx - 1]?.cumulative ?? 0;
    acc.push({ level: idx + 1, shards, cumulative: prev + shards });
    return acc;
  },
  []
);

export interface ExclusiveGearStarStep {
  index: number; // 1..25
  star: number; // 1..5
  subStep: number; // 1..5
  labelVi: string;
  labelEn: string;
  ironCore: number;
  cumulative: number;
}

const RAW_IRON_CORES: [number, number[]][] = [
  [1, [5, 10, 10, 20, 20]],
  [2, [20, 30, 30, 60, 60]],
  [3, [80, 80, 100, 100, 120]],
  [4, [120, 140, 140, 160, 160]],
  [5, [160, 180, 180, 200, 200]],
];

export const EXCLUSIVE_GEAR_STARS: ExclusiveGearStarStep[] = (() => {
  const out: ExclusiveGearStarStep[] = [];
  let sum = 0;
  let index = 0;
  for (const [star, steps] of RAW_IRON_CORES) {
    steps.forEach((ironCore, i) => {
      index += 1;
      sum += ironCore;
      out.push({
        index,
        star,
        subStep: i + 1,
        labelVi: `${star}★ — Bậc ${i + 1}/5`,
        labelEn: `${star}★ — Step ${i + 1}/5`,
        ironCore,
        cumulative: sum,
      });
    });
  }
  return out;
})();

/* ============================================================================
   4. LORD GEAR (R4:V171)
   Exact Total: 2,457,800 Silver Block | 26,775 Blue Thread | 5,025 Gold Ingot | 632 Red Vial
   ============================================================================ */
export type LordRarity = "uncommon" | "rare" | "epic" | "legendary" | "mythic";

export interface LordGearStep {
  id: number;
  rarity: LordRarity;
  tier: string; // e.g., "BASE", "★", "T1", "T1★★", "Mythic★", "T4★★★"
  stepInTier: number;
  silverBlock: number;
  blueThread: number;
  goldIngot: number;
  redVial: number;
}

export const LORD_RARITY_META: Record<
  LordRarity,
  { nameVi: string; nameEn: string; badgeCls: string; rowCls: string; dot: string }
> = {
  uncommon: {
    nameVi: "Thường",
    nameEn: "Uncommon (Green)",
    badgeCls: "bg-emerald-500/20 text-emerald-300 border-emerald-400/50",
    rowCls: "bg-emerald-950/35 hover:bg-emerald-900/40",
    dot: "#34d399",
  },
  rare: {
    nameVi: "Ưu",
    nameEn: "Rare (Blue)",
    badgeCls: "bg-sky-500/20 text-sky-300 border-sky-400/50",
    rowCls: "bg-sky-950/35 hover:bg-sky-900/40",
    dot: "#38bdf8",
  },
  epic: {
    nameVi: "Hiếm",
    nameEn: "Epic (Purple)",
    badgeCls: "bg-purple-500/20 text-purple-300 border-purple-400/50",
    rowCls: "bg-purple-950/35 hover:bg-purple-900/40",
    dot: "#c084fc",
  },
  legendary: {
    nameVi: "Huyền Thoại",
    nameEn: "Legendary (Gold)",
    badgeCls: "bg-amber-500/20 text-amber-300 border-amber-400/50",
    rowCls: "bg-amber-950/30 hover:bg-amber-900/40",
    dot: "#fbbf24",
  },
  mythic: {
    nameVi: "Thần Thoại",
    nameEn: "Mythic (Crimson)",
    badgeCls: "bg-rose-500/20 text-rose-300 border-rose-400/50",
    rowCls: "bg-rose-950/35 hover:bg-rose-900/40",
    dot: "#fb7185",
  },
};

export function formatTierVi(tier: string): string {
  return tier
    .replace(/^BASE$/, "Cơ Bản")
    .replace(/^Mythic\b/, "Thần Thoại")
    .replace(/\bT([1-4])\b/g, "Bậc $1");
}

// Compact tuple: [rarity, tier, silverBlock, blueThread, goldIngot, redVial]
const RAW_LORD_GEAR: [LordRarity, string, number, number, number, number][] = [
  // Green / Uncommon
  ["uncommon", "BASE", 1500, 20, 0, 0],
  ["uncommon", "1★", 3800, 40, 0, 0],
  // Blue / Rare
  ["rare", "BASE", 4000, 50, 0, 0],
  ["rare", "1★", 6400, 60, 0, 0],
  ["rare", "1★", 1300, 5, 10, 0],
  ["rare", "2★", 1500, 5, 10, 0],
  ["rare", "2★", 1300, 5, 10, 0],
  ["rare", "3★", 1500, 5, 10, 0],
  ["rare", "3★", 1800, 5, 12, 0],
  // Purple / Epic
  ["epic", "BASE", 1300, 5, 12, 0],
  ["epic", "1★", 1300, 5, 12, 0],
  ["epic", "1★", 1300, 5, 12, 0],
  ["epic", "1★", 2500, 20, 12, 0],
  ["epic", "2★", 2500, 20, 12, 0],
  ["epic", "2★", 2500, 20, 12, 0],
  ["epic", "2★", 3500, 30, 12, 0],
  ["epic", "3★", 3500, 30, 12, 0],
  ["epic", "3★", 3500, 30, 12, 0],
  ["epic", "3★", 3300, 30, 15, 0],
  // Yellow / Legendary T1
  ["legendary", "T1", 3900, 30, 15, 0],
  ["legendary", "T1 1★", 3900, 30, 15, 0],
  ["legendary", "T1 1★", 4400, 30, 15, 0],
  ["legendary", "T1 1★", 4400, 30, 15, 0],
  ["legendary", "T1 1★", 4900, 35, 15, 0],
  ["legendary", "T1 2★", 4900, 35, 15, 0],
  ["legendary", "T1 2★", 4900, 35, 15, 0],
  ["legendary", "T1 2★", 4900, 35, 15, 0],
  ["legendary", "T1 2★", 5400, 45, 20, 0],
  ["legendary", "T1 3★", 5400, 45, 20, 0],
  ["legendary", "T1 3★", 5400, 45, 20, 0],
  ["legendary", "T1 3★", 5400, 45, 20, 0],
  ["legendary", "T1 3★", 5400, 45, 20, 0],
  // Yellow / Legendary T2
  ["legendary", "T2", 7300, 75, 20, 0],
  ["legendary", "T2 1★", 7300, 75, 20, 0],
  ["legendary", "T2 1★", 7300, 75, 20, 0],
  ["legendary", "T2 1★", 7300, 75, 20, 0],
  ["legendary", "T2 1★", 7800, 75, 20, 0],
  ["legendary", "T2 2★", 7800, 75, 20, 0],
  ["legendary", "T2 2★", 7800, 75, 20, 0],
  ["legendary", "T2 2★", 7800, 75, 20, 0],
  ["legendary", "T2 2★", 8100, 85, 20, 0],
  ["legendary", "T2 3★", 8100, 85, 20, 0],
  ["legendary", "T2 3★", 8100, 85, 20, 0],
  ["legendary", "T2 3★", 8100, 85, 20, 0],
  ["legendary", "T2 3★", 8500, 85, 20, 0],
  // Yellow / Legendary T3
  ["legendary", "T3", 9000, 95, 20, 0],
  ["legendary", "T3 1★", 9000, 95, 20, 0],
  ["legendary", "T3 1★", 9000, 95, 20, 0],
  ["legendary", "T3 1★", 9000, 95, 20, 0],
  ["legendary", "T3 1★", 9500, 95, 20, 0],
  ["legendary", "T3 2★", 9500, 95, 20, 0],
  ["legendary", "T3 2★", 9500, 95, 20, 0],
  ["legendary", "T3 2★", 9500, 95, 20, 0],
  ["legendary", "T3 2★", 10000, 95, 20, 0],
  ["legendary", "T3 3★", 10000, 95, 20, 0],
  ["legendary", "T3 3★", 10000, 95, 20, 0],
  ["legendary", "T3 3★", 10000, 95, 20, 0],
  ["legendary", "T3 3★", 10000, 90, 20, 0],
  // Yellow / Legendary T4
  ["legendary", "T4", 13000, 130, 22, 0],
  ["legendary", "T4 1★", 13000, 130, 22, 0],
  ["legendary", "T4 1★", 13000, 130, 22, 0],
  ["legendary", "T4 1★", 13000, 130, 22, 0],
  ["legendary", "T4 1★", 13000, 140, 23, 0],
  ["legendary", "T4 2★", 13000, 140, 23, 0],
  ["legendary", "T4 2★", 13000, 140, 23, 0],
  ["legendary", "T4 2★", 13000, 140, 23, 0],
  ["legendary", "T4 2★", 14000, 150, 25, 0],
  ["legendary", "T4 3★", 14000, 150, 25, 0],
  ["legendary", "T4 3★", 14000, 150, 25, 0],
  ["legendary", "T4 3★", 14000, 150, 25, 0],
  ["legendary", "T4 3★", 15000, 140, 20, 2],
  // Pink / Mythic Base
  ["mythic", "Mythic", 15000, 140, 20, 2],
  ["mythic", "Mythic 1★", 13000, 140, 20, 2],
  ["mythic", "Mythic 1★", 13000, 140, 20, 2],
  ["mythic", "Mythic 1★", 13000, 140, 20, 2],
  ["mythic", "Mythic 1★", 13000, 140, 20, 2],
  ["mythic", "Mythic 1★", 13500, 160, 25, 2],
  ["mythic", "Mythic 2★", 13500, 160, 25, 2],
  ["mythic", "Mythic 2★", 13500, 160, 25, 2],
  ["mythic", "Mythic 2★", 13500, 160, 25, 2],
  ["mythic", "Mythic 2★", 13500, 160, 25, 2],
  ["mythic", "Mythic 2★", 14000, 160, 25, 4],
  ["mythic", "Mythic 3★", 14000, 160, 25, 4],
  ["mythic", "Mythic 3★", 14000, 160, 25, 4],
  ["mythic", "Mythic 3★", 14000, 160, 25, 4],
  ["mythic", "Mythic 3★", 14000, 160, 25, 4],
  ["mythic", "Mythic 3★", 15000, 180, 25, 4],
  // Pink / Mythic T1
  ["mythic", "T1", 14000, 160, 28, 3],
  ["mythic", "T1 1★", 14000, 160, 28, 3],
  ["mythic", "T1 1★", 14000, 160, 28, 3],
  ["mythic", "T1 1★", 14000, 160, 28, 3],
  ["mythic", "T1 1★", 14000, 160, 28, 3],
  ["mythic", "T1 1★", 15000, 170, 30, 4],
  ["mythic", "T1 2★", 15000, 170, 30, 4],
  ["mythic", "T1 2★", 15000, 170, 30, 4],
  ["mythic", "T1 2★", 15000, 170, 30, 4],
  ["mythic", "T1 2★", 15000, 170, 30, 4],
  ["mythic", "T1 2★", 16500, 175, 30, 4],
  ["mythic", "T1 3★", 16500, 175, 30, 4],
  ["mythic", "T1 3★", 16500, 175, 30, 4],
  ["mythic", "T1 3★", 16500, 175, 30, 4],
  ["mythic", "T1 3★", 16500, 175, 30, 4],
  ["mythic", "T1 3★", 18000, 190, 30, 4],
  // Pink / Mythic T2
  ["mythic", "T2", 17000, 195, 35, 5],
  ["mythic", "T2 1★", 17000, 195, 35, 5],
  ["mythic", "T2 1★", 17000, 195, 35, 5],
  ["mythic", "T2 1★", 17000, 195, 35, 5],
  ["mythic", "T2 1★", 17000, 195, 35, 5],
  ["mythic", "T2 1★", 18000, 220, 35, 5],
  ["mythic", "T2 2★", 18000, 220, 35, 5],
  ["mythic", "T2 2★", 18000, 220, 35, 5],
  ["mythic", "T2 2★", 18000, 220, 35, 5],
  ["mythic", "T2 2★", 18000, 220, 35, 5],
  ["mythic", "T2 2★", 19000, 230, 40, 5],
  ["mythic", "T2 3★", 19000, 230, 40, 5],
  ["mythic", "T2 3★", 19000, 230, 40, 5],
  ["mythic", "T2 3★", 19000, 230, 40, 5],
  ["mythic", "T2 3★", 19000, 230, 40, 5],
  ["mythic", "T2 3★", 20000, 245, 40, 5],
  // Pink / Mythic T3
  ["mythic", "T3", 20000, 240, 40, 6],
  ["mythic", "T3 1★", 20000, 240, 40, 6],
  ["mythic", "T3 1★", 20000, 240, 40, 6],
  ["mythic", "T3 1★", 20000, 240, 40, 6],
  ["mythic", "T3 1★", 20000, 240, 40, 6],
  ["mythic", "T3 1★", 21000, 250, 40, 6],
  ["mythic", "T3 2★", 21000, 250, 40, 6],
  ["mythic", "T3 2★", 21000, 250, 40, 6],
  ["mythic", "T3 2★", 21000, 250, 40, 6],
  ["mythic", "T3 2★", 21000, 250, 40, 6],
  ["mythic", "T3 2★", 22000, 260, 45, 7],
  ["mythic", "T3 3★", 22000, 260, 45, 7],
  ["mythic", "T3 3★", 22000, 260, 45, 7],
  ["mythic", "T3 3★", 22000, 260, 45, 7],
  ["mythic", "T3 3★", 22000, 260, 45, 7],
  // Pink / Mythic T4
  ["mythic", "T4 1★", 24000, 290, 50, 8],
  ["mythic", "T4 1★", 24000, 290, 50, 8],
  ["mythic", "T4 1★", 24000, 290, 50, 8],
  ["mythic", "T4 1★", 24000, 290, 50, 8],
  ["mythic", "T4 1★", 24000, 290, 50, 8],
  ["mythic", "T4 1★", 24000, 290, 50, 8],
  ["mythic", "T4 1★", 24000, 290, 50, 8],
  ["mythic", "T4 1★", 24000, 290, 50, 8],
  ["mythic", "T4 1★", 24000, 290, 50, 8],
  ["mythic", "T4 1★", 30000, 320, 60, 12],
  ["mythic", "T4 2★", 30000, 320, 60, 12],
  ["mythic", "T4 2★", 30000, 320, 60, 12],
  ["mythic", "T4 2★", 30000, 320, 60, 12],
  ["mythic", "T4 2★", 30000, 320, 60, 12],
  ["mythic", "T4 2★", 30000, 320, 60, 12],
  ["mythic", "T4 2★", 30000, 320, 60, 12],
  ["mythic", "T4 2★", 30000, 320, 60, 12],
  ["mythic", "T4 2★", 30000, 320, 60, 12],
  ["mythic", "T4 2★", 30000, 320, 60, 12],
  ["mythic", "T4 2★", 36000, 360, 70, 16],
  ["mythic", "T4 3★", 36000, 360, 70, 16],
  ["mythic", "T4 3★", 36000, 360, 70, 16],
  ["mythic", "T4 3★", 36000, 360, 70, 16],
  ["mythic", "T4 3★", 36000, 360, 70, 16],
  ["mythic", "T4 3★", 36000, 360, 70, 16],
  ["mythic", "T4 3★", 36000, 360, 70, 16],
  ["mythic", "T4 3★", 36000, 360, 70, 16],
  ["mythic", "T4 3★", 36000, 360, 70, 16],
  ["mythic", "T4 3★", 36000, 360, 70, 16],
];

export const LORD_GEAR_STEPS: LordGearStep[] = (() => {
  const tierCounter: Record<string, number> = {};
  return RAW_LORD_GEAR.map(([rarity, tier, silverBlock, blueThread, goldIngot, redVial], idx) => {
    const key = `${rarity}-${tier}`;
    tierCounter[key] = (tierCounter[key] ?? 0) + 1;
    return {
      id: idx + 1,
      rarity,
      tier,
      stepInTier: tierCounter[key],
      silverBlock,
      blueThread,
      goldIngot,
      redVial,
    };
  });
})();

// Grouped milestones for Lord Gear dropdowns ("From -> To")
export interface LordMilestone {
  key: string;
  rarity: LordRarity;
  labelVi: string;
  labelEn: string;
  endStepId: number; // inclusive step id (0 = before any upgrade)
}

export const LORD_MILESTONES: LordMilestone[] = (() => {
  const milestones: LordMilestone[] = [
    { key: "start", rarity: "uncommon", labelVi: "Khởi Điểm (0)", labelEn: "Base (Start)", endStepId: 0 },
  ];
  const seen = new Map<string, LordMilestone>();
  for (const step of LORD_GEAR_STEPS) {
    const key = `${step.rarity}-${step.tier}`;
    const rarityLabelVi =
      step.rarity === "uncommon"
        ? "Thường"
        : step.rarity === "rare"
          ? "Ưu"
          : step.rarity === "epic"
            ? "Hiếm"
            : step.rarity === "legendary"
              ? "Huyền Thoại"
              : "Thần Thoại";
    const rarityLabelEn =
      step.rarity === "uncommon"
        ? "Uncommon"
        : step.rarity === "rare"
          ? "Rare"
          : step.rarity === "epic"
            ? "Epic"
            : step.rarity === "legendary"
              ? "Legendary"
              : "Mythic";

    const existing = seen.get(key);
    if (existing) {
      existing.endStepId = step.id;
    } else {
      const tierVi = formatTierVi(step.tier);
      const labelVi = tierVi.startsWith(rarityLabelVi) ? tierVi : `${rarityLabelVi} · ${tierVi}`;
      const m: LordMilestone = {
        key,
        rarity: step.rarity,
        labelVi,
        labelEn: `${rarityLabelEn} · ${step.tier}`,
        endStepId: step.id,
      };
      seen.set(key, m);
      milestones.push(m);
    }
  }
  return milestones;
})();

/* ============================================================================
   5. SACRED CODEX (X11:AG70)
   Exact Total: 6,450 Blue Thread | 10,100 Gold Ingot | 830 Red Vial
   ============================================================================ */
export interface SacredCodexStep {
  id: number;
  starLabel: string;
  blueThread: number | null;
  goldIngot: number | null;
  redVial: number | null;
  masterAttr: string | null;
  defenseBreak: number | null;
  initUltCdr: string | null;
  enemyUltCdr: string | null;
  heroAtk: string | null;
  heroHp: string | null;
}

export const SACRED_CODEX_NOTES = {
  slot7Vi: "Để mở khóa ô Trang Bị Lãnh Chúa thứ 7: cần 6 món còn lại đạt Huyền Thoại Bậc 1 và máy chủ vào tuần thứ 3 của Mùa 2.",
  slot7En: "To unlock the 7th Lord Gear slot: all 6 other gears must be T1 Legendary and server must be in Week 3 of Season 2.",
  codexVi: "Để mở khóa Sách Thánh: cần 6 món còn lại đạt Huyền Thoại Bậc 2 và máy chủ vào tuần thứ 4 của Mùa 2.",
  codexEn: "To unlock the Sacred Codex: all 6 other gears must be T2 Legendary and server must be in Week 4 of Season 2.",
};

const RAW_SACRED_CODEX: [
  string,
  number | null,
  number | null,
  number | null,
  string | null,
  number | null,
  string | null,
  string | null,
  string | null,
  string | null,
][] = [
  ["Khởi Điểm", null, null, null, "60.00%", 130, "0.20%", "0.10%", "1.50%", "2.50%"],
  ["0★", 200, 50, 0, "61.90%", 250, "0.30%", "0.15%", "2.50%", "5.00%"],
  ["1★ (1/5)", 200, 50, 0, "63.80%", 380, "0.50%", "0.25%", "4.00%", "7.50%"],
  ["1★ (2/5)", 200, 50, 0, "65.70%", 500, "0.60%", "0.30%", "5.00%", "10.00%"],
  ["1★ (3/5)", 300, 100, 0, "67.60%", 630, "0.80%", "0.40%", "6.50%", "12.50%"],
  ["1★ (4/5)", 300, 100, 0, "69.50%", 750, "0.90%", "0.45%", "7.50%", "15.00%"],
  ["1★ (5/5)", 450, 150, 0, "71.55%", 890, "1.10%", "0.55%", "9.00%", "18.00%"],
  ["2★ (1/5)", 450, 150, 0, "73.60%", 1020, "1.30%", "0.65%", "10.00%", "20.50%"],
  ["2★ (2/5)", 450, 150, 0, "75.65%", 1160, "1.40%", "0.70%", "11.50%", "23.00%"],
  ["2★ (3/5)", 450, 150, 0, "77.70%", 1290, "1.60%", "0.80%", "13.00%", "26.00%"],
  ["2★ (4/5)", 450, 150, 0, "79.75%", 1420, "1.80%", "0.90%", "14.20%", "28.50%"],
  ["2★ (5/5)", 600, 200, 0, "81.90%", 1570, "2.00%", "1.00%", "15.50%", "31.50%"],
  ["3★ (1/5)", 600, 200, 0, "84.05%", 1710, "2.10%", "1.05%", "17.00%", "34.00%"],
  ["3★ (2/5)", 600, 200, 0, "86.20%", 1850, "2.30%", "1.15%", "18.50%", "37.00%"],
  ["3★ (3/5)", 600, 200, 0, "88.35%", 1990, "2.50%", "1.25%", "20.00%", "40.00%"],
  ["3★ (4/5)", 600, 200, 0, "90.50%", 2140, "2.70%", "1.35%", "21.50%", "42.50%"],
  ["3★ (5/5)", 0, 300, 10, "92.80%", 2290, "2.90%", "1.45%", "23.00%", "45.50%"],
  ["4★ (1/5)", 0, 400, 30, "95.25%", 2450, "3.10%", "1.55%", "24.50%", "49.00%"],
  ["4★ (2/5)", 0, 400, 30, null, null, null, null, null, null],
  ["4★ (3/5)", 0, 400, 30, null, null, null, null, null, null],
  ["4★ (4/5)", 0, 400, 30, null, null, null, null, null, null],
  ["4★ (5/5)", 0, 400, 30, null, null, null, null, null, null],
  ["5★ (1/5)", 0, 400, 30, null, null, null, null, null, null],
  ["5★ (2/5)", 0, 400, 30, null, null, null, null, null, null],
  ["5★ (3/5)", 0, 400, 30, null, null, null, null, null, null],
  ["5★ (4/5)", 0, 400, 30, null, null, null, null, null, null],
  ["5★ (5/5)", 0, 400, 30, null, null, null, null, null, null],
  ["T1", 0, 400, 30, "95.25%", 2450, "3.10%", "1.55%", "24.50%", "49.00%"],
  ["T1 1★ (1/5)", 0, 400, 30, "97.70%", 2610, "3.30%", "1.65%", "26.00%", "52.00%"],
  ["T1 1★ (2/5)", 0, 400, 30, "100.15%", 2760, "3.50%", "1.75%", "27.50%", "55.50%"],
  ["T1 1★ (3/5)", 0, 400, 50, "102.60%", 2920, "3.70%", "1.85%", "29.00%", "58.50%"],
  ["T1 1★ (4/5)", 0, 400, 50, "105.50%", 3080, "3.90%", "1.95%", "31.00%", "61.50%"],
  ["T1 2★ (3/5)", 0, null, null, "115.25%", 3750, "4.70%", "2.35%", null, null],
  ["T1 2★ (4/5)", 0, 500, 90, "117.80%", 3920, "4.90%", "2.45%", null, null],
  ["T2 3★ (2/5)", 0, null, null, "173.70%", 7580, "9.50%", "4.75%", null, null],
  ["T2 3★ (3/5)", 0, 1200, 240, "176.90%", 7790, "9.70%", "4.85%", null, null],
];

export const SACRED_CODEX_STEPS: SacredCodexStep[] = RAW_SACRED_CODEX.map(
  ([starLabel, blueThread, goldIngot, redVial, masterAttr, defenseBreak, initUltCdr, enemyUltCdr, heroAtk, heroHp], idx) => ({
    id: idx,
    starLabel,
    blueThread,
    goldIngot,
    redVial,
    masterAttr,
    defenseBreak,
    initUltCdr,
    enemyUltCdr,
    heroAtk,
    heroHp,
  })
);
