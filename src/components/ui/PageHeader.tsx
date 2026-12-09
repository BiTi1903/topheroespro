import ChibiHero from "@/components/chibi/ChibiHero";

interface Props {
  title: string;
  subtitle?: string;
  emoji?: string;
  kind?: "knight" | "mage" | "ranger";
  color?: string;
}

export default function PageHeader({ title, subtitle, emoji, kind = "knight", color = "#4f8cff" }: Props) {
  return (
    <section className="mx-auto mt-6 max-w-6xl px-3 sm:px-6">
      <div className="card relative flex items-center justify-between gap-4 overflow-hidden bg-sky p-6 sm:p-8">
        <div className="relative z-10">
          {emoji && <span className="mb-2 inline-block text-4xl">{emoji}</span>}
          <h1 className="text-3xl font-extrabold sm:text-4xl">{title}</h1>
          {subtitle && <p className="mt-1 max-w-xl font-semibold text-ink-soft">{subtitle}</p>}
        </div>
        <ChibiHero kind={kind} color={color} size={130} className="hidden shrink-0 animate-bob sm:block" />
      </div>
    </section>
  );
}
