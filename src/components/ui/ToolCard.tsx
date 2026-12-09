"use client";

import Link from "next/link";
import { Castle, Sword, Gem, Crown, Star, Flame, Coins, Gift, ArrowUpRight } from "lucide-react";
import type { Tool } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";
import Tilt3DCard from "@/components/ui/Tilt3DCard";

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
    <Tilt3DCard maxTilt={8} glareColor="rgba(255, 224, 148, 0.36)" className="rounded-3xl">
      <Link
        href={tool.href}
        className={`group relative flex h-full flex-col justify-between gap-4 overflow-hidden rounded-3xl bg-gradient-to-br p-6 shadow-[0_10px_28px_rgba(30,27,46,0.06)] transition-shadow duration-200 hover:shadow-[0_20px_42px_rgba(30,27,46,0.12)] ${tool.accent}`}
      >
        <div className="flex items-start justify-between gap-3">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-[#c98212] shadow-md transition-transform duration-200 group-hover:scale-110">
            <Icon className="h-6 w-6" />
          </span>
          <div className="flex items-center gap-2">
            {tool.isNew && (
              <span className="rounded-full bg-amber-200/85 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-900">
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
    </Tilt3DCard>
  );
}
