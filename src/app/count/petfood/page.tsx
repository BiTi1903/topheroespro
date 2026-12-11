"use client";

import { useMemo, useState } from "react";
import { Egg, Sparkles, Layers } from "lucide-react";
import PageHeader, { PAGE_ART } from "@/components/ui/PageHeader";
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
      <PageHeader
        image={PAGE_ART.s2}
        eyebrow="Công cụ tính"
        title="Thức Ăn Thú Cưng"
        subtitle="Tính tổng thịt, phôi và tinh chất cần để nuôi thú cưng từ cấp 1 đến 90."
      />
      <div className="mx-auto mt-10 max-w-7xl space-y-8 px-4 pb-16 sm:px-6 lg:px-8 [&>*]:max-w-5xl">
        <LevelRange
          min={1}
          max={90}
          from={from}
          to={to}
          onChange={(a, b) => {
            setFrom(a);
            setTo(b);
          }}
        />

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard
            icon={<img src="/images/thit.png" alt="Thức ăn" className="h-7 w-7 object-contain" />}
            label="Thức Ăn (Thịt)"
            value={short(sum("food"))}
            sub={full(sum("food"))}
            bg="bg-gradient-to-br from-rose-50 to-orange-100/70"
          />
          <StatCard
            icon={<Egg className="h-5 w-5 text-amber-600" />}
            label="Phôi Cùng Loại"
            value={full(sum("same"))}
            bg="bg-gradient-to-br from-amber-50 to-yellow-100/70"
            muted={!sum("same")}
          />
          <StatCard
            icon={<Layers className="h-5 w-5 text-sky-600" />}
            label="Phôi Bất Kỳ"
            value={full(sum("any"))}
            bg="bg-gradient-to-br from-sky-50 to-blue-100/70"
            muted={!sum("any")}
          />
          <StatCard
            icon={<Sparkles className="h-5 w-5 text-purple-600" />}
            label="Tinh Chất Thú Cưng"
            value={full(sum("essence"))}
            bg="bg-gradient-to-br from-purple-50 to-fuchsia-100/70"
            muted={!sum("essence")}
          />
        </div>

        {milestones.length > 0 && (
          <div>
            <h2 className="font-display mb-4 text-2xl font-bold text-[#141927]">Mốc Tăng Bậc Trên Đường Đi</h2>
            <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {milestones.map((m) => (
                <div key={m.level} className="rounded-2xl bg-white/85 p-4 shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-lg font-extrabold text-[#141927]">Cấp {m.level}</span>
                    <span className="rounded-full bg-amber-100 px-3 py-0.5 text-xs font-bold text-[#8a5a0b]">
                      {m.promo}
                    </span>
                  </div>
                  <div className="mt-2 text-sm font-medium text-ink-soft">
                    {[
                      m.same && `${m.same} phôi cùng loại`,
                      m.any && `${m.any} phôi bất kỳ`,
                      m.essence && `${m.essence} tinh chất`,
                    ]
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
