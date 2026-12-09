"use client";

import Link from "next/link";
import { Castle, Sword, Gem, Crown, Star, Flame, Coins, ArrowUpRight } from "lucide-react";
import type { Tool } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";

const ICONS = {
  castle: Castle,
  sword: Sword,
  gem: Gem,
  crown: Crown,
  star: Star,
  drumstick: Flame,
  coins: Coins,
};

export default function ToolCard({ tool }: { tool: Tool }) {
  const { lang, t } = useLanguage();
  const Icon = ICONS[tool.iconName] ?? Sword;

  return (
    <Link
      href={tool.href}
      className={`group relative flex flex-col justify-between gap-4 overflow-hidden rounded-2xl border bg-gradient-to-br p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(0,0,0,0.55)] ${tool.accent}`}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-gold/40 bg-black/45 text-gold shadow-inner transition group-hover:scale-105 group-hover:border-gold">
          <Icon className="h-6 w-6" />
        </span>
        <div className="flex items-center gap-2">
          {tool.isNew && (
            <span className="rounded-full border border-gold/60 bg-gold/20 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-gold-soft">
              {t("Featured", "Mới")}
            </span>
          )}
          <ArrowUpRight className="h-4 w-4 text-ink-soft transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold" />
        </div>
      </div>

      <div>
        <h3 className="font-display text-lg font-bold text-parchment group-hover:text-gold-soft">
          {lang === "vi" ? tool.title : tool.titleEn}
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-ink-soft">
          {lang === "vi" ? tool.desc : tool.descEn}
        </p>
      </div>
    </Link>
  );
}
