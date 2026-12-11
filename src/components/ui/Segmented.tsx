"use client";

interface Props<T extends string> {
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}

/** Nút chọn kiểu viên thuốc mềm mại (vd: Huyền Thoại / Thần Thoại) */
export default function Segmented<T extends string>({ value, options, onChange }: Props<T>) {
  return (
    <div className="inline-flex flex-wrap gap-1.5 rounded-xl border border-line bg-white p-1.5">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          className={`rounded-lg px-4 py-2 text-sm font-bold transition cursor-pointer ${
            value === o.value
              ? "bg-night text-gold-bright shadow-sm"
              : "text-ink-soft hover:text-[#141927]"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
