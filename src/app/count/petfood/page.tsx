"use client";

import { useMemo, useState } from "react";
import PageHeader from "@/components/ui/PageHeader";
import LevelRange from "@/components/ui/LevelRange";
import StatCard from "@/components/ui/StatCard";
import { PET_LEVELS } from "@/data/pet";
import { full, short } from "@/lib/format";

export default function PetFoodCalculator() {
  const [from, setFrom] = useState(1);
  const [to, setTo] = useState(40);

  const rows = useMemo(() => PET_LEVELS.filter((r) => r.level > from && r.level <= to), [from, to]);
  const sum = (k: "food" | "same" | "any" | "essence") => rows.reduce((a, r) => a + (r[k] || 0), 0);
  const milestones = rows.filter((r) => r.promo);

  return (
    <>
      <PageHeader emoji="🍖" title="Thức ăn thú cưng" subtitle="Tổng thịt, phôi và tinh chất để nuôi thú cưng từ cấp 1 đến 90." kind="ranger" color="#ff6b5a" />
      <div className="mx-auto mt-8 max-w-5xl space-y-6 px-3 sm:px-6">
        <LevelRange min={1} max={90} from={from} to={to} onChange={(a, b) => { setFrom(a); setTo(b); }} />

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard emoji="🍖" label="Thức ăn" value={short(sum("food"))} sub={full(sum("food"))} bg="bg-horde-soft" />
          <StatCard emoji="🥚" label="Phôi cùng loại" value={String(sum("same"))} bg="bg-[#fff1c9]" muted={!sum("same")} />
          <StatCard emoji="🐣" label="Phôi bất kỳ" value={String(sum("any"))} bg="bg-sky/60" muted={!sum("any")} />
          <StatCard emoji="✨" label="Tinh chất thú cưng" value={String(sum("essence"))} bg="bg-[#efe6ff]" muted={!sum("essence")} />
        </div>

        {milestones.length > 0 && (
          <div>
            <h2 className="section-title mb-4">Mốc thăng bậc trên đường đi</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {milestones.map((m) => (
                <div key={m.level} className="card p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-extrabold">Cấp {m.level}</span>
                    <span className="chip bg-ink text-sm text-white">{m.promo}</span>
                  </div>
                  <div className="mt-1 text-sm font-semibold text-ink-soft">
                    {[m.same && `${m.same} phôi cùng loại`, m.any && `${m.any} phôi bất kỳ`, m.essence && `${m.essence} tinh chất`]
                      .filter(Boolean)
                      .join(" + ") || "Không cần phôi"}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
