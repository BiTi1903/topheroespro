import type { ReactNode } from "react";

interface Props {
  emoji?: string;
  icon?: ReactNode;
  label: string;
  value: string;
  sub?: string;
  bg?: string;
  muted?: boolean;
}

export default function StatCard({ emoji, icon, label, value, sub, bg = "bg-white/90", muted }: Props) {
  return (
    <div
      className={`animate-pop-in flex flex-col justify-between rounded-2xl p-4 shadow-sm transition ${
        muted ? "bg-white/60 opacity-55" : bg
      }`}
    >
      <div className="flex items-center gap-2.5">
        {icon ? (
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white shadow-sm">{icon}</span>
        ) : emoji ? (
          <span className="text-2xl">{emoji}</span>
        ) : null}
        <span className="text-xs font-bold uppercase tracking-wide text-ink-soft">{label}</span>
      </div>
      <div className="mt-3">
        <div className="font-display text-2xl font-extrabold leading-tight text-[#1e1b2e] sm:text-3xl">{value}</div>
        {sub && <div className="mt-0.5 text-xs font-semibold text-[#8f5306]">{sub}</div>}
      </div>
    </div>
  );
}
