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

export default function StatCard({ emoji, icon, label, value, sub, muted }: Props) {
  return (
    <div
      className={`card animate-pop-in flex flex-col justify-between p-4 transition ${muted ? "opacity-55" : ""}`}
    >
      <div className="flex items-center gap-2.5">
        {icon ? (
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-night-3">{icon}</span>
        ) : emoji ? (
          <span className="text-2xl">{emoji}</span>
        ) : null}
        <span className="text-xs font-bold uppercase tracking-wide text-ink-soft">{label}</span>
      </div>
      <div className="mt-3" aria-live="polite">
        <div key={value} className="live-value font-display text-2xl font-extrabold leading-tight text-ink sm:text-3xl">{value}</div>
        {sub && <div className="mt-0.5 text-xs font-semibold text-gold-deep">{sub}</div>}
      </div>
    </div>
  );
}
