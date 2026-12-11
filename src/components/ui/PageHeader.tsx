import { Shield } from "lucide-react";

interface Props {
  title: string;
  subtitle?: string;
  emoji?: string;
  kind?: "knight" | "mage" | "ranger";
  color?: string;
}

// Tiêu đề trang dùng chung: cùng khung, chip, cỡ chữ với các trang Anh Hùng, Công Cụ, Tra Cứu.
export default function PageHeader({ title, subtitle }: Props) {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-28 sm:px-6 lg:px-8">
      <span className="chip mb-3">
        <Shield className="h-3.5 w-3.5 text-gold" />
        TOP HEROES
      </span>
      <h1 className="font-display text-3xl font-extrabold text-gold-gradient sm:text-5xl">{title}</h1>
      {subtitle && <p className="mt-2 max-w-2xl text-sm text-ink-soft sm:text-base">{subtitle}</p>}
    </section>
  );
}
