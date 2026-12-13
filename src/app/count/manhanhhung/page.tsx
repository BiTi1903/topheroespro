"use client";

import { useLanguage } from "@/context/LanguageContext";
import { useMemo, useState } from "react";
import { Star } from "lucide-react";
import PageHeader, { PAGE_ART } from "@/components/ui/PageHeader";
import Segmented from "@/components/ui/Segmented";
import StatCard from "@/components/ui/StatCard";

type Rarity = "legendary" | "mythical";
type Tier = "gold" | "red" | "white";

// Số mảnh để lên từ (sao k) -> (sao k+1) ở mỗi bậc màu
const FRAGMENTS: Record<Rarity, Record<Tier, number[]>> = {
  legendary: { gold: [5, 5, 10, 10, 20], red: [30, 20, 20, 40, 40], white: [80, 20, 40, 80, 80] },
  mythical: { gold: [10, 10, 20, 20, 40], red: [60, 40, 40, 80, 80], white: [160, 40, 80, 160, 160] },
};

const TIER_INFO: Record<Tier, { name: string; star: string; iconColor: string; bg: string }> = {
  gold: { name: "Sao Vàng", star: "text-amber-500", iconColor: "text-amber-500", bg: "bg-gradient-to-br from-amber-50 to-yellow-100/70" },
  red: { name: "Sao Đỏ", star: "text-rose-300", iconColor: "text-rose-300", bg: "bg-gradient-to-br from-rose-50 to-red-100/70" },
  white: { name: "Sao Bạc", star: "text-slate-400", iconColor: "text-slate-500", bg: "bg-gradient-to-br from-slate-100 to-slate-200/70" },
};

// Các mốc: Vàng 0–5, Đỏ 1–5, Bạc 1–5 (Vàng 5 sao = Đỏ 0 sao)
const STEPS: { tier: Tier; star: number }[] = [
  ...[0, 1, 2, 3, 4, 5].map((s) => ({ tier: "gold" as Tier, star: s })),
  ...[1, 2, 3, 4, 5].map((s) => ({ tier: "red" as Tier, star: s })),
  ...[1, 2, 3, 4, 5].map((s) => ({ tier: "white" as Tier, star: s })),
];



function Stars({ i }: { i: number }) {
  const s = STEPS[i];
  return (
    <span className={`tracking-tight ${TIER_INFO[s.tier].star}`}>
      {"★".repeat(s.star)}
      <span className="opacity-20">{"★".repeat(5 - s.star)}</span>
    </span>
  );
}

export default function HeroFragmentCalculator() {
  const { t: translate } = useLanguage();
  const tiers = { gold: "Gold", red: "Red", white: "Silver" };
  const label = (i: number) => {
    const { tier, star } = STEPS[i];
    return translate(tiers[tier], TIER_INFO[tier].name) + " " + star + "★";
  };
  const [rarity, setRarity] = useState<Rarity>("legendary");
  const [from, setFrom] = useState(0);
  const [to, setTo] = useState(5);

  const result = useMemo(() => {
    const r = { gold: 0, red: 0, white: 0 };
    for (let i = from + 1; i <= to; i++) {
      const s = STEPS[i];
      r[s.tier] += FRAGMENTS[rarity][s.tier][s.star - 1];
    }
    return r;
  }, [rarity, from, to]);
  const total = result.gold + result.red + result.white;

  return (
    <>
      <PageHeader
        image={PAGE_ART.s3}
        eyebrow={translate("Calculators", "Công cụ tính")}
        title={translate("Hero shards", "Tính Mảnh Anh Hùng")}
        subtitle={translate("Calculate shards for gold, red and silver star upgrades.", "Tính tổng Mảnh Anh Hùng cần thiết để Tăng Sao từ Sao Vàng, Sao Đỏ lên Sao Bạc.")}
      />
      <div className="mx-auto mt-6 sm:mt-10 max-w-4xl space-y-6 px-4 pb-16 sm:px-6 lg:px-8 [&>*]:max-w-4xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Segmented
            value={rarity}
            onChange={setRarity}
            options={[
              { value: "legendary", label: translate("Legendary","Huyền Thoại") },
              { value: "mythical", label: translate("Mythic","Thần Thoại") },
            ]}
          />
          <span className="text-xs font-semibold text-ink-soft">
            {translate("5 Gold → 1 Red · 5 Red → 1 Silver", "5 Sao Vàng → 1 Sao Đỏ · 5 Sao Đỏ → 1 Sao Bạc")}
          </span>
        </div>

        <div className="grid gap-5 card p-6 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ink-soft">{translate("Current level", "Mốc Hiện Tại")}</span>
            <select
              className="field"
              value={from}
              onChange={(e) => {
                const v = Number(e.target.value);
                setFrom(v);
                if (to <= v) setTo(v + 1);
              }}
            >
              {STEPS.slice(0, -1).map((_, i) => (
                <option key={i} value={i}>
                  {label(i)}
                </option>
              ))}
            </select>
            <div className="mt-2 text-xl">
              <Stars i={from} />
            </div>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ink-soft">{translate("Target level", "Mốc Mục Tiêu")}</span>
            <select className="field" value={to} onChange={(e) => setTo(Number(e.target.value))}>
              {STEPS.map((_, i) => i > from && <option key={i} value={i}>{label(i)}</option>)}
            </select>
            <div className="mt-2 text-xl">
              <Stars i={to} />
            </div>
          </label>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {(Object.keys(TIER_INFO) as Tier[]).map((t) => (
            <StatCard
              key={t}
              icon={<Star className={`h-5 w-5 fill-current ${TIER_INFO[t].iconColor}`} />}
              label={translate(tiers[t] + " shards", `Mảnh ${TIER_INFO[t].name}`)}
              value={result[t].toLocaleString("vi-VN")}
              bg={TIER_INFO[t].bg}
              muted={!result[t]}
            />
          ))}
        </div>

        <div aria-live="polite" className="flex items-center justify-between gap-4 rounded-2xl border border-gold/35 bg-night-2 px-6 py-5 text-white shadow-sm">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-gold-bright/80">{translate("Total required", "Tổng Vật Phẩm Cần")}</div>
            <div className="font-display text-xl font-bold text-[#f7efdc]">{translate("Hero shards", "Tổng Mảnh Anh Hùng")}</div>
          </div>
          <span key={total} className="live-value font-display text-4xl font-black text-gold-bright">{total.toLocaleString("vi-VN")}</span>
        </div>
      </div>
    </>
  );
}
