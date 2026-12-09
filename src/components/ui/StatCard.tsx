interface Props {
  emoji: string;
  label: string;
  value: string;
  sub?: string;
  bg?: string;
  muted?: boolean;
}

export default function StatCard({ emoji, label, value, sub, bg = "bg-white", muted }: Props) {
  return (
    <div className={`card animate-pop-in p-4 ${muted ? "bg-white opacity-60" : bg}`}>
      <div className="text-3xl">{emoji}</div>
      <div className="font-bold text-ink-soft">{label}</div>
      <div className="text-3xl font-extrabold leading-tight">{value}</div>
      {sub && <div className="text-xs font-semibold text-ink-soft">{sub}</div>}
    </div>
  );
}
