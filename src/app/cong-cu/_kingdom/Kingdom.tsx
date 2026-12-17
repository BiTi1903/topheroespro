"use client";

import { useState, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, BookOpen, Search, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { KINGDOM_TABLES } from "@/data/site";
import IntentLink from "@/components/ui/IntentLink";
import PageHeader, { PAGE_ART } from "@/components/ui/PageHeader";
import Picture from "./Picture";
import "./kingdom.css";

type Tool = (typeof KINGDOM_TABLES)[number];
const banners = {
  castle: "s1",
  food: "company",
  troop: "s3",
  relic: "treasury",
  beast: "s4",
  village: "s2",
} as const;

export function Kingdom({ tool, children }: { tool: Tool; children: ReactNode }) {
  const { t } = useLanguage();
  return (
    <>
      <PageHeader
        compact
        image={PAGE_ART[banners[tool.iconName]]}
        eyebrow={t("Kingdom", "Lãnh địa")}
        title={t(tool.titleEn, tool.titleVi)}
        subtitle={t(tool.descEn, tool.descVi)}
        actions={
          tool.iconName === "castle" ? (
            <IntentLink href="/skin-phao-dai" className="btn-ghost">
              <Sparkles size={17} />
              {t("Castle skins", "Skin pháo đài")}
            </IntentLink>
          ) : (
            <IntentLink href="/cong-cu" className="btn-ghost">
              <BookOpen size={17} />
              {t("All tools", "Tất cả công cụ")}
            </IntentLink>
          )
        }
      />
      <div className="kingdom mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <nav aria-label={t("Kingdom tools", "Công cụ lãnh địa")} className="kd-nav">
          {KINGDOM_TABLES.map((entry) => (
            <IntentLink
              key={entry.href}
              href={entry.href}
              aria-current={entry.href === tool.href ? "page" : undefined}
            >
              <Picture id={entry.art} size={32} />
              {entry.iconName === "food" ? (
                <>
                  <span className="sm:hidden">{t("Hero Food", "Thức Ăn")}</span>
                  <span className="hidden sm:inline">{t(entry.nameEn, entry.nameVi)}</span>
                </>
              ) : (
                t(entry.nameEn, entry.nameVi)
              )}
            </IntentLink>
          ))}
        </nav>
        {children}
        <footer className="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs text-ink-soft">
          <span>{t("A dash marks an unlisted value.", "Dấu — chỉ ô chưa có số liệu.")}</span>
          <a
            href={`https://docs.google.com/spreadsheets/d/16mg03LE5tF8ECH-2RPLOpY7V67pjNBkHsIqQvi-RkGE/htmlview#gid=${tool.gid}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-gold"
          >
            {t("Source", "Nguồn")} · TopHeroes Tables <ArrowUpRight size={14} />
          </a>
        </footer>
      </div>
    </>
  );
}

export function useNumbers() {
  const { lang } = useLanguage();
  const format = new Intl.NumberFormat(lang === "vi" ? "vi-VN" : "en-US");
  return (n?: string | number | null) =>
    n == null
      ? "—"
      : typeof n === "number"
        ? format.format(n)
        : lang === "vi"
          ? n.replace(".", ",")
          : n.replace(",", ".");
}

export function useRarities() {
  const { t } = useLanguage();
  return [t("Legendary", "Huyền Thoại"), t("Epic", "Hiếm"), t("Rare", "Ưu")];
}

export function Choices({
  names,
  active,
  onPick,
  label,
}: {
  names: ReactNode[];
  active: number;
  onPick: (i: number) => void;
  label: string;
}) {
  return (
    <div className="kd-choices" role="group" aria-label={label}>
      {names.map((name, i) => (
        <button key={i} type="button" aria-pressed={active === i} onClick={() => onPick(i)}>
          {name}
        </button>
      ))}
    </div>
  );
}

export function Finder({
  query,
  update,
  placeholder,
}: {
  query: string;
  update: (q: string) => void;
  placeholder: string;
}) {
  return (
    <label className="relative block min-w-0 grow">
      <Search className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-soft" size={17} />
      <input
        type="search"
        aria-label={placeholder}
        className="field pl-10! text-sm"
        value={query}
        placeholder={placeholder}
        onChange={(e) => update(e.target.value)}
      />
    </label>
  );
}

export function useRange(initial: number, target: number) {
  const [[from, to], set] = useState([initial, target]);
  return { from, to, set: (from: number, to: number) => set([from, to]) };
}

export function LevelRange({
  range,
  min,
  max,
  presets = [],
  label,
  unit,
}: {
  range: ReturnType<typeof useRange>;
  min: number;
  max: number;
  presets?: number[][];
  label?: (n: number) => string;
  unit?: string;
}) {
  const { t } = useLanguage();
  const { from, to, set } = range;
  const options = (low: number, high: number) =>
    Array.from({ length: high - low + 1 }, (_, i) => {
      const n = low + i;
      return (
        <option key={n} value={n}>
          {label ? label(n) : (unit ?? t("Lv.", "Cấp")) + " " + n}
        </option>
      );
    });
  return (
    <>
      <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-2">
        <label>
          {t("Current", "Hiện tại")}
          <select
            className="field"
            value={from}
            onChange={(e) => {
              const v = +e.target.value;
              set(v, Math.max(v + 1, to));
            }}
          >
            {options(min, max - 1)}
          </select>
        </label>
        <ArrowRight className="mb-3 text-gold" size={18} />
        <label>
          {t("Target", "Mục tiêu")}
          <select className="field" value={to} onChange={(e) => set(from, +e.target.value)}>
            {options(from + 1, max)}
          </select>
        </label>
      </div>
      {presets.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {presets.map(([a, b]) => (
            <button
              type="button"
              key={a + "-" + b}
              className="kd-preset"
              aria-pressed={a === from && b === to}
              onClick={() => set(a, b)}
            >
              {a} → {b}
            </button>
          ))}
        </div>
      )}
    </>
  );
}

export function Amount({
  label,
  value,
  onChange,
  min = 0,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
}) {
  const [draft, setDraft] = useState<string>();
  return (
    <label>
      {label}
      <input
        className="field"
        inputMode="numeric"
        value={draft ?? value}
        onFocus={(e) => e.target.select()}
        onBlur={() => setDraft(undefined)}
        onChange={(e) => {
          const str = e.target.value.replace(/\D/g, "").slice(0, min === 1 ? 6 : 15);
          setDraft(str);
          onChange(Math.max(min, +str));
        }}
      />
    </label>
  );
}

export function Metric({
  image,
  label,
  children,
  hint,
}: {
  image?: string;
  label: ReactNode;
  children: ReactNode;
  hint?: ReactNode;
}) {
  return (
    <div className="kd-metric">
      {image && <Picture id={image} size={46} />}
      <div>
        <span>{label}</span>
        <strong>{children}</strong>
        {hint && <small>{hint}</small>}
      </div>
    </div>
  );
}

export function Breakdown({
  title,
  headers,
  rows,
  foot,
  compact = false,
}: {
  title: string;
  headers: ReactNode[];
  rows: ReactNode[][];
  foot?: ReactNode[];
  compact?: boolean;
}) {
  const { t } = useLanguage();
  return (
    <section className={compact ? "kd-grid kd-compact" : "kd-grid card"}>
      <h2>
        {title}
        <small>{t("Scroll for details", "Vuốt xem thêm")} →</small>
      </h2>
      <div className="kd-scroll" tabIndex={0} role="region" aria-label={title}>
        <table className="data-table">
          <thead>
            <tr>
              {headers.map((head, i) => (
                <th scope="col" key={i}>
                  {head}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, j) => (
              <tr key={j}>
                {row.map((cell, i) => (
                  <td key={i}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
          {foot && (
            <tfoot>
              <tr>
                {foot.map((cell, i) => (
                  <td key={i}>{cell}</td>
                ))}
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </section>
  );
}
