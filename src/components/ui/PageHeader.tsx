import { Shield } from "lucide-react";

interface Props {
  title: string;
  subtitle?: string;
  emoji?: string;
  kind?: "knight" | "mage" | "ranger";
  color?: string;
}

export default function PageHeader({ title, subtitle }: Props) {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-28 sm:px-6 lg:px-8">
      <div className="fantasy-panel relative overflow-hidden p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-gold/10 blur-3xl" />
        <div className="relative z-10 flex items-start justify-between gap-4">
          <div>
            <span className="chip mb-3">
              <Shield className="h-3.5 w-3.5 text-gold" />
              TOP HEROES
            </span>
            <h1 className="font-display text-3xl font-extrabold text-gold-gradient sm:text-4xl">{title}</h1>
            {subtitle && <p className="mt-2 max-w-2xl text-sm text-ink-soft sm:text-base">{subtitle}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
