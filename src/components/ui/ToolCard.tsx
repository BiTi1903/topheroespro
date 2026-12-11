"use client";

import Link from "next/link";
import { Castle, Sword, Gem, Crown, Star, Flame, Coins, Gift, ArrowUpRight } from "lucide-react";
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
  gift: Gift,
};

export default function ToolCard({ tool }: { tool: Tool }) {
  const { lang, t } = useLanguage();
  const Icon = ICONS[tool.iconName] ?? Sword;

  return (
      <Link
        href={tool.href}
        className="card card-hover group relative flex h-full flex-col gap-5 p-6"
      >
        <div className="flex items-start justify-between gap-3">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-night text-gold-bright transition-colors duration-200 group-hover:bg-night-3">
            <Icon className="h-6 w-6" />
          </span>
          <div className="flex items-center gap-2">
            {tool.isNew && (
              <span className="rounded-md bg-crimson px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                {t("Featured", "Mới")}
              </span>
            )}
            <ArrowUpRight className="h-4 w-4 text-ink-soft transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold" />
          </div>
        </div>

        <div>
          <h3 className="font-display text-lg font-bold text-[#141927] group-hover:text-gold-deep">
            {lang === "vi" ? tool.title : tool.titleEn}
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-ink-soft">
            {lang === "vi" ? tool.desc : tool.descEn}
          </p>
        </div>
      </Link>
  );
}
