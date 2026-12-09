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
      className={`group relative flex flex-col justify-between gap-4 overflow-hidden rounded-3xl bg-gradient-to-br p-6 shadow-[0_8px_24px_rgba(30,27,46,0.05)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(30,27,46,0.1)] ${tool.accent}`}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-[#c98212] shadow-sm transition group-hover:scale-105">
          <Icon className="h-6 w-6" />
        </span>
        <div className="flex items-center gap-2">
          {tool.isNew && (
            <span className="rounded-full bg-amber-200/80 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-900">
              {t("Featured", "Mới")}
            </span>
          )}
          <ArrowUpRight className="h-4 w-4 text-ink-soft transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#c98212]" />
        </div>
      </div>

      <div>
        <h3 className="font-display text-lg font-bold text-[#1e1b2e] group-hover:text-[#9c5f08]">
          {lang === "vi" ? tool.title : tool.titleEn}
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-ink-soft">
          {lang === "vi" ? tool.desc : tool.descEn}
        </p>
      </div>
    </Link>
  );
}
