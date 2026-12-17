"use client";

import { useState } from "react";
import IntentLink from "@/components/ui/IntentLink";
import { ArrowRight } from "lucide-react";
import ToolCard from "@/components/ui/ToolCard";
import { toolIcons } from "@/components/ui/toolIcons";
import { TOOLS, UPGRADE_TABLES, KINGDOM_TABLES } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";
import { normalizeSearch } from "@/lib/search";
import PageHeader, { PAGE_ART } from "@/components/ui/PageHeader";
import Picture from "./_kingdom/Picture";
import CatalogSearch from "@/components/ui/CatalogSearch";

export default function ToolsPage() {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const [query, setQuery] = useState("");
  const term = normalizeSearch(query);
  const categories = [
    { label: t("All", "Tất cả"), icons: [] },
    { label: t("Kingdom", "Lãnh địa"), icons: KINGDOM_TABLES.map(item => item.iconName) as string[] },
    { label: t("Gear", "Trang bị"), icons: ["crown", "sword", "gem", "book", "sparkles"] },
    { label: t("Growth", "Phát triển"), icons: ["ticket", "castle", "food", "beast", "star", "drumstick"] },
    { label: t("Chests & VIP", "Rương & VIP"), icons: ["gift", "coins"] },
  ];
  function matches(icon: string, ...fields: string[]) {
    return (active === 0 || categories[active].icons.includes(icon)) &&
      normalizeSearch(fields.join(" ")).includes(term);
  }
  const tables = UPGRADE_TABLES.filter(item => matches(item.iconName,
    item.titleVi, item.titleEn, item.descVi, item.descEn, item.badgeVi, item.badgeEn));
  const tools = TOOLS.filter(tool => matches(tool.iconName, tool.title, tool.titleEn, tool.desc, tool.descEn));
  const count = [
    tables.length && tables.length + " " + t(tables.length === 1 ? "table" : "tables", "bảng"),
    tools.length && tools.length + " " + t(tools.length === 1 ? "tool" : "tools", "công cụ"),
  ].filter(Boolean).join(" · ");

  return (
    <>
      <PageHeader
        image={PAGE_ART.treasury}
        title={t("Tools & Upgrade Tables", "Công cụ và bảng nâng cấp")}
        subtitle={t(
          "Plan your gear and castle upgrades, calculate resources, or simulate opening chests.",
          "Xem các mốc nâng trang bị và pháo đài, tính tài nguyên cần chuẩn bị hoặc thử vận may mở rương."
        )}
      />
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <CatalogSearch value={query} onChange={setQuery}
          placeholder={t("Find a tool or upgrade table…", "Tìm công cụ hoặc bảng nâng cấp…")} status={count} />
        <div className="tool-filters" role="group" aria-label={t("Tool type", "Nhóm công cụ")}>
          {categories.map(({label}, i) => (
            <button key={i} aria-pressed={i === active} onClick={() => setActive(i)}>{label}</button>
          ))}
        </div>
        {tables.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2">
            {tables.map(item => {
              const Icon = toolIcons[item.iconName];
              return (
                <IntentLink key={item.href} href={item.href} data-art={item.iconName}
                  className="archive-entry card card-hover group flex items-start gap-4 p-4 sm:p-6">
                  <span className="icon-rune grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-night text-gold-bright">
                    {"art" in item ? <Picture id={item.art} size={42} /> : <Icon className="h-6 w-6" aria-hidden />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <span className="mb-1 inline-block rounded-md bg-amber-400/15 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-gold-deep">
                      {t(item.badgeEn, item.badgeVi)}
                    </span>
                    <h2 className="font-display text-lg font-bold text-ink group-hover:text-gold-deep">
                      {t(item.titleEn, item.titleVi)}
                    </h2>
                    <p className="mt-1 text-sm text-ink-soft">{t(item.descEn, item.descVi)}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-gold-deep">
                      {item.iconName === "village" ? t("View villagers", "Xem dân làng") : t("Open calculator", "Mở bảng tính")}
                      <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                    </span>
                  </div>
                </IntentLink>
              );
            })}
          </div>
        )}
        {tools.length > 0 && (
          <div className="tool-shelf mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map(tool => <ToolCard key={tool.href} tool={tool} />)}
          </div>
        )}
      </div>
    </>
  );
}
