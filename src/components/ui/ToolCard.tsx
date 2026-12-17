"use client";

import IntentLink from "@/components/ui/IntentLink";
import { ArrowUpRight } from "lucide-react";
import type { Tool } from "@/data/site";
import type { SeasonId } from "@/data/seasons";
import { useLanguage } from "@/context/LanguageContext";
import { toolIcons } from "./toolIcons";

const illustrations: Record<Tool["iconName"], { season: SeasonId; hero?: string }> = {
  ticket: { season: "s4", hero: "tham-phan" },
  star: { season: "s2", hero: "chiem-tinh" },
  drumstick: { season: "s1", hero: "nha-luyen-thu" },
  gift: { season: "s4" },
  coins: { season: "s5" },
};

export default function ToolCard({ tool }: { tool: Tool }) {
  const { lang, t } = useLanguage();
  const Icon = toolIcons[tool.iconName];

  const { season, hero } = illustrations[tool.iconName];
  const landscape = tool.iconName === "ticket" ? "/images/previews/art/citadel.webp" : tool.iconName === "gift" ? "/images/previews/art/treasury.webp" : `/images/seasons/chronicle/${season}-480.webp`;

  return (
    <IntentLink href={tool.href} className={`tool-card card card-hover group fr-${season}`}>
      <span className="tool-landscape" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={landscape} alt="" loading="lazy" />
        {hero && (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="tool-figure" src={`/images/home/heroes/thumb/${hero}.webp`} alt="" loading="lazy" />
        )}
      </span>
      <div className="tool-top">
        <span className="icon-rune grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-night text-gold-bright group-hover:bg-night-3">
          <Icon className="h-6 w-6" />
        </span>
        {tool.isNew && (
          <span className="rounded-md bg-crimson px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
            {t("Featured", "Nổi bật")}
          </span>
        )}
      </div>
      <div>
        <h2 className="flex items-start justify-between gap-3 font-display text-lg font-bold text-ink group-hover:text-gold-deep">
          {lang === "vi" ? tool.title : tool.titleEn}
          <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-gold-bright transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </h2>
        <p className="mt-1 text-sm leading-relaxed text-ink-soft">
          {lang === "vi" ? tool.desc : tool.descEn}
        </p>
      </div>
    </IntentLink>
  );
}
