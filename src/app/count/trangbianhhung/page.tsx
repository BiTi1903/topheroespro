"use client";

import { useMemo, useState } from "react";
import PageHeader from "@/components/ui/PageHeader";
import LevelRange from "@/components/ui/LevelRange";
import StatCard from "@/components/ui/StatCard";
import { full, short } from "@/lib/format";

// Cường hoá trang bị anh hùng cấp 1–40: mỗi 4 cấp tăng 750 rune, ruby = rune × 4,8
const GEAR = Array.from({ length: 40 }, (_, i) => {
  const rune = 1500 + 750 * Math.floor(i / 4);
  return { level: i + 1, rune, ruby: rune * 4.8 };
});

export default function HeroGearUpgradeCalculator() {
  const [from, setFrom] = useState(0);
  const [to, setTo] = useState(20);
  const rows = useMemo(() => GEAR.filter((g) => g.level > from && g.level <= to), [from, to]);
  const rune = rows.reduce((a, r) => a + r.rune, 0);
  const ruby = rows.reduce((a, r) => a + r.ruby, 0);

  return (
    <>
      <PageHeader emoji="🗡️" title="Trang bị anh hùng" subtitle="Rune cường hoá và ruby cần để nâng trang bị từ cấp 0 đến 40." kind="knight" color="#6cc0ff" />
      <div className="mx-auto mt-8 max-w-4xl space-y-6 px-3 sm:px-6">
        <LevelRange min={0} max={40} from={from} to={to} onChange={(a, b) => { setFrom(a); setTo(b); }} />

        <div className="grid grid-cols-2 gap-4">
          <StatCard emoji="🔷" label="Rune cường hoá" value={short(rune)} sub={full(rune)} bg="bg-sky/60" />
          <StatCard emoji="💎" label="Ruby" value={short(ruby)} sub={full(ruby)} bg="bg-horde-soft" />
        </div>

        <div className="card overflow-x-auto p-0">
          <table className="data-table">
            <thead>
              <tr><th className="rounded-tl-[21px]">Cấp</th><th>🔷 Rune</th><th className="rounded-tr-[21px]">💎 Ruby</th></tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.level}>
                  <td className="font-extrabold">{r.level}</td>
                  <td className="font-bold">{full(r.rune)}</td>
                  <td className="font-bold">{full(r.ruby)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
