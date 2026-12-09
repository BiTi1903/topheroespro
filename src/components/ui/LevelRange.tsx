"use client";

interface Props {
  min: number;
  max: number;
  from: number;
  to: number;
  onChange: (from: number, to: number) => void;
  fromLabel?: string;
  toLabel?: string;
  format?: (lv: number) => string;
}

/** Hai ô chọn "cấp hiện tại ➜ cấp mục tiêu" dùng chung cho các công cụ tính */
export default function LevelRange({ min, max, from, to, onChange, fromLabel = "Cấp hiện tại", toLabel = "Cấp mục tiêu", format = (l) => `Cấp ${l}` }: Props) {
  const range = (lo: number, hi: number) => Array.from({ length: Math.max(0, hi - lo + 1) }, (_, i) => lo + i);
  return (
    <div className="card grid gap-4 p-5 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
      <label className="block">
        <span className="mb-1 block font-extrabold">{fromLabel}</span>
        <select
          className="field"
          value={from}
          onChange={(e) => {
            const v = Number(e.target.value);
            onChange(v, to <= v ? v + 1 : to);
          }}
        >
          {range(min, max - 1).map((l) => (
            <option key={l} value={l}>{format(l)}</option>
          ))}
        </select>
      </label>
      <span className="hidden pb-2 text-3xl sm:block">➜</span>
      <label className="block">
        <span className="mb-1 block font-extrabold">{toLabel}</span>
        <select className="field" value={to} onChange={(e) => onChange(from, Number(e.target.value))}>
          {range(from + 1, max).map((l) => (
            <option key={l} value={l}>{format(l)}</option>
          ))}
        </select>
      </label>
    </div>
  );
}
