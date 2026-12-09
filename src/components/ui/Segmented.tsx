"use client";

interface Props<T extends string> {
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}

/** Nút chọn kiểu viên thuốc (vd: Huyền Thoại / Thần Thoại) */
export default function Segmented<T extends string>({ value, options, onChange }: Props<T>) {
  return (
    <div className="inline-flex flex-wrap gap-2 rounded-2xl border-[3px] border-ink bg-white p-1.5">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          className={`rounded-xl px-4 py-1.5 font-extrabold transition ${
            value === o.value ? "bg-sun shadow-[0_3px_0_#2b2350]" : "hover:bg-sky/50"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
