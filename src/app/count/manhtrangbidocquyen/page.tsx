"use client";

import { useState } from "react";
import PageHeader from "@/components/ui/PageHeader";
import LevelRange from "@/components/ui/LevelRange";

// Mảnh cần để lên từ cấp i -> i+1
const FRAGMENTS = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 80, 90, 100, 110, 130, 150];
const MAX = FRAGMENTS.length;

export default function ExclusiveEquipmentCalculator() {
  const [from, setFrom] = useState(0);
  const [to, setTo] = useState(5);
  const total = FRAGMENTS.slice(from, to).reduce((a, b) => a + b, 0);

  return (
    <>
      <PageHeader emoji="💎" title="Mảnh trang bị độc quyền" subtitle="Số mảnh cần để nâng trang bị độc quyền từ cấp 0 đến 20." kind="mage" color="#9b7bff" />
      <div className="mx-auto mt-8 max-w-4xl space-y-6 px-3 sm:px-6">
        <LevelRange min={0} max={MAX} from={from} to={to} onChange={(a, b) => { setFrom(a); setTo(b); }} />

        <div className="card animate-pop-in flex items-center justify-between gap-4 bg-[#efe6ff] p-6" key={`${from}-${to}`}>
          <div>
            <div className="font-bold text-ink-soft">Tổng mảnh cần ({from} ➜ {to})</div>
            <div className="text-5xl font-extrabold">{total.toLocaleString("vi-VN")}</div>
          </div>
          <span className="text-6xl">💎</span>
        </div>

        <div className="card overflow-x-auto p-0">
          <table className="data-table">
            <thead>
              <tr><th className="rounded-tl-[21px]">Lên cấp</th><th>Mảnh</th><th className="rounded-tr-[21px]">Cộng dồn từ 0</th></tr>
            </thead>
            <tbody>
              {FRAGMENTS.map((f, i) => (
                <tr key={i} className={i >= from && i < to ? "bg-sun/30" : ""}>
                  <td className="font-extrabold">{i} ➜ {i + 1}</td>
                  <td className="font-bold">{f}</td>
                  <td className="text-ink-soft">{FRAGMENTS.slice(0, i + 1).reduce((a, b) => a + b, 0)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
