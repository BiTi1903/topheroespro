"use client";

import { useMemo, useState } from "react";
import PageHeader from "@/components/ui/PageHeader";
import Segmented from "@/components/ui/Segmented";
import StatCard from "@/components/ui/StatCard";

type Rarity = "legendary" | "mythical";
type Tier = "gold" | "red" | "white";

// Số mảnh để lên từ (sao k) -> (sao k+1) ở mỗi bậc màu
const FRAGMENTS: Record<Rarity, Record<Tier, number[]>> = {
  legendary: { gold: [5, 5, 10, 10, 20], red: [30, 20, 20, 40, 40], white: [80, 20, 40, 80, 80] },
  mythical: { gold: [10, 10, 20, 20, 40], red: [60, 40, 40, 80, 80], white: [160, 40, 80, 160, 160] },
};

const TIER_INFO: Record<Tier, { name: string; star: string; bg: string }> = {
  gold: { name: "Vàng", star: "text-sun-deep", bg: "bg-[#fff1c9]" },
  red: { name: "Đỏ", star: "text-horde", bg: "bg-horde-soft" },
  white: { name: "Bạc", star: "text-[#9aa3b8]", bg: "bg-[#eef1f7]" },
};

// Các mốc: Vàng 0–5, Đỏ 1–5, Bạc 1–5 (Vàng 5 sao = Đỏ 0 sao)
const STEPS: { tier: Tier; star: number }[] = [
  ...[0, 1, 2, 3, 4, 5].map((s) => ({ tier: "gold" as Tier, star: s })),
  ...[1, 2, 3, 4, 5].map((s) => ({ tier: "red" as Tier, star: s })),
  ...[1, 2, 3, 4, 5].map((s) => ({ tier: "white" as Tier, star: s })),
];

const label = (i: number) => `${TIER_INFO[STEPS[i].tier].name} ${STEPS[i].star} sao`;

function Stars({ i }: { i: number }) {
  const s = STEPS[i];
  return (
    <span className={`tracking-tighter ${TIER_INFO[s.tier].star}`}>
      {"★".repeat(s.star)}
      <span className="opacity-20">{"★".repeat(5 - s.star)}</span>
    </span>
  );
}

export default function HeroFragmentCalculator() {
  const [rarity, setRarity] = useState<Rarity>("legendary");
  const [from, setFrom] = useState(0);
  const [to, setTo] = useState(1);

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
      <PageHeader emoji="⭐" title="Tính mảnh anh hùng" subtitle="Số mảnh cần để nâng sao từ mốc hiện tại đến mốc mục tiêu." kind="knight" color="#ff7aa8" />
      <div className="mx-auto mt-8 max-w-4xl space-y-6 px-3 sm:px-6">
        <Segmented
          value={rarity}
          onChange={setRarity}
          options={[
            { value: "legendary", label: "Huyền Thoại" },
            { value: "mythical", label: "Thần Thoại" },
          ]}
        />

        <div className="card grid gap-4 p-5 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1 block font-extrabold">Hiện tại</span>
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
                <option key={i} value={i}>{label(i)}</option>
              ))}
            </select>
            <div className="mt-1 text-2xl"><Stars i={from} /></div>
          </label>
          <label className="block">
            <span className="mb-1 block font-extrabold">Mục tiêu</span>
            <select className="field" value={to} onChange={(e) => setTo(Number(e.target.value))}>
              {STEPS.map((_, i) => i > from && <option key={i} value={i}>{label(i)}</option>)}
            </select>
            <div className="mt-1 text-2xl"><Stars i={to} /></div>
          </label>
        </div>

        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          {(Object.keys(TIER_INFO) as Tier[]).map((t) => (
            <StatCard key={t} emoji="🧩" label={`Mảnh ${TIER_INFO[t].name}`} value={String(result[t])} bg={TIER_INFO[t].bg} muted={!result[t]} />
          ))}
        </div>

        <div className="card flex items-center justify-between gap-4 bg-sun p-5">
          <span className="text-xl font-extrabold">Tổng mảnh cần</span>
          <span className="text-4xl font-extrabold">{total}</span>
        </div>

        <p className="text-sm font-semibold text-ink-soft">
          Vàng 5 sao lên thẳng Đỏ 1 sao, Đỏ 5 sao lên thẳng Bạc 1 sao.
        </p>
      </div>
    </>
  );
}
