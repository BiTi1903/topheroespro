"use client";

import { useMemo, useState } from "react";
import { CASTLE_LEVELS } from "@/data/castle";
import { full, short } from "@/lib/format";

const MIN = CASTLE_LEVELS[0].level - 1; // cấp hiện tại thấp nhất có dữ liệu
const MAX = CASTLE_LEVELS[CASTLE_LEVELS.length - 1].level;

const RESOURCES = [
  { key: "wood", label: "Gỗ", emoji: "🪵", bg: "bg-[#ffe3c2]" },
  { key: "stone", label: "Đá", emoji: "🪨", bg: "bg-[#e6e9f2]" },
  { key: "ruby", label: "Ruby", emoji: "💎", bg: "bg-horde-soft" },
  { key: "dragon", label: "Tinh chất rồng", emoji: "🐉", bg: "bg-[#efe6ff]" },
] as const;

function tier(level: number) {
  if (level > 40) return { name: `Quang Huy ${Math.ceil((level - 40) / 5)}`, cls: "bg-grape text-white" };
  return { name: "Lâu đài", cls: "bg-sky" };
}

export default function CastleCalculator() {
  const [from, setFrom] = useState(30);
  const [to, setTo] = useState(40);
  const [discount, setDiscount] = useState(false);

  const rows = useMemo(() => CASTLE_LEVELS.filter((r) => r.level > from && r.level <= to), [from, to]);
  const factor = discount ? 0.95 : 1;
  const total = useMemo(
    () =>
      rows.reduce(
        (acc, r) => ({
          wood: acc.wood + r.wood * factor,
          stone: acc.stone + r.stone * factor,
          ruby: acc.ruby + r.ruby * factor,
          dragon: acc.dragon + r.dragon,
        }),
        { wood: 0, stone: 0, ruby: 0, dragon: 0 }
      ),
    [rows, factor]
  );

  const options = (lo: number, hi: number) =>
    Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).map((l) => (
      <option key={l} value={l}>
        Cấp {l}
      </option>
    ));

  return (
    <div className="mx-auto mt-8 max-w-6xl space-y-8 px-3 sm:px-6">
      {/* Chọn cấp */}
      <div className="card grid gap-4 p-5 sm:grid-cols-[1fr_auto_1fr_auto] sm:items-end">
        <label className="block">
          <span className="mb-1 block font-extrabold">Cấp hiện tại</span>
          <select
            className="field"
            value={from}
            onChange={(e) => {
              const v = Number(e.target.value);
              setFrom(v);
              if (to <= v) setTo(Math.min(v + 1, MAX));
            }}
          >
            {options(MIN, MAX - 1)}
          </select>
        </label>
        <span className="hidden pb-2 text-3xl sm:block">➜</span>
        <label className="block">
          <span className="mb-1 block font-extrabold">Cấp muốn lên</span>
          <select className="field" value={to} onChange={(e) => setTo(Number(e.target.value))}>
            {options(from + 1, MAX)}
          </select>
        </label>
        <label className="flex cursor-pointer items-center gap-2 pb-2 font-bold">
          <input type="checkbox" className="h-5 w-5 accent-[#f5a623]" checked={discount} onChange={(e) => setDiscount(e.target.checked)} />
          Giảm 5% (nghiên cứu)
        </label>
      </div>

      {/* Tổng */}
      <div>
        <h2 className="section-title mb-4">
          Tổng cần để lên {from} ➜ {to}
        </h2>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {RESOURCES.map((r) => (
            <div key={r.key} className={`card animate-pop-in p-4 ${r.bg}`}>
              <div className="text-3xl">{r.emoji}</div>
              <div className="font-bold text-ink-soft">{r.label}</div>
              <div className="text-3xl font-extrabold">{short(Math.round(total[r.key]))}</div>
              <div className="text-xs font-semibold text-ink-soft">{full(Math.round(total[r.key]))}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bảng chi tiết */}
      <div>
        <h2 className="section-title mb-4">Chi tiết từng cấp</h2>
        <div className="card overflow-x-auto p-0">
          <table className="data-table">
            <thead>
              <tr>
                <th className="rounded-tl-[21px]">Cấp</th>
                <th>🪵 Gỗ</th>
                <th>🪨 Đá</th>
                <th>💎 Ruby</th>
                <th>🐉 Tinh chất</th>
                <th className="rounded-tr-[21px]">Cần nâng trước</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const t = tier(r.level);
                return (
                  <tr key={r.level}>
                    <td>
                      <span className="text-lg font-extrabold">{r.level}</span>{" "}
                      <span className={`ml-1 rounded-full border-2 border-ink px-2 text-xs font-bold ${t.cls}`}>{t.name}</span>
                    </td>
                    <td className="font-bold">{short(r.wood * factor)}</td>
                    <td className="font-bold">{short(r.stone * factor)}</td>
                    <td className="font-bold">{short(r.ruby * factor)}</td>
                    <td className="font-bold">{short(r.dragon)}</td>
                    <td className="text-sm text-ink-soft">{r.requirements || "–"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm font-semibold text-ink-soft">
          Số liệu dành cho máy chủ 108 trở lên. Dấu “–” là chưa có dữ liệu hoặc không cần.
        </p>
      </div>
    </div>
  );
}
