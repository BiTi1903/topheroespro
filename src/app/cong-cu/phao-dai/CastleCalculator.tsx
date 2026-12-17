"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Check, Copy, Sparkles } from "lucide-react";
import { CASTLE_LEVELS } from "@/data/castle";
import MaterialIcon from "@/components/gear/MaterialIcon";
import { full, short } from "@/lib/format";
import { useLanguage } from "@/context/LanguageContext";
import PageHeader, { PAGE_ART } from "@/components/ui/PageHeader";

const MIN = CASTLE_LEVELS[0].level - 1;
const MAX = CASTLE_LEVELS[CASTLE_LEVELS.length - 1].level;

const RESOURCES = [
  { key: "wood", labelVi: "Gỗ", labelEn: "Wood", tint: "from-amber-50 to-orange-100/70" },
  { key: "stone", labelVi: "Đá", labelEn: "Stone", tint: "from-slate-100 to-slate-200/70" },
  { key: "ruby", labelVi: "Ruby", labelEn: "Ruby", tint: "from-rose-50 to-red-100/70" },
  { key: "dragon", labelVi: "Tinh Chất Rồng", labelEn: "Dragon Essence", tint: "from-purple-50 to-indigo-100/70" },
] as const;

function tier(level: number, lang: "en" | "vi") {
  if (level > 40) {
    const brilliance = Math.ceil((level - 40) / 5);
    return {
      name: lang === "vi" ? `Quang Huy ${brilliance}` : `Brilliance ${brilliance}`,
      cls: "bg-purple-500/20 text-purple-200",
    };
  }
  return {
    name: lang === "vi" ? "Pháo Đài" : "Castle",
    cls: "bg-amber-400/15 text-amber-200",
  };
}

export default function CastleCalculator() {
  const { lang, t } = useLanguage();
  const [from, setFrom] = useState(30);
  const [to, setTo] = useState(40);
  const [discount, setDiscount] = useState(false);
  const [copied, setCopied] = useState(false);

  const rows = useMemo(() => CASTLE_LEVELS.filter((r) => r.level > from && r.level <= to), [from, to]);
  const factor = discount ? 0.95 : 1;

  const total = useMemo(
    () =>
      rows.reduce(
        (acc, r) => ({
          wood: acc.wood + r.wood * factor,
          stone: acc.stone + r.stone * factor,
          ruby: acc.ruby + r.ruby * factor,
          dragon: acc.dragon + r.dragon,
        }),
        { wood: 0, stone: 0, ruby: 0, dragon: 0 }
      ),
    [rows, factor]
  );

  const options = (lo: number, hi: number) =>
    Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).map((l) => (
      <option key={l} value={l}>
        {t(`Level ${l}`, `Cấp ${l}`)}
      </option>
    ));

  const handleCopy = async () => {
    const lines = [
      `[${t(`Castle Upgrade: LVL ${from} -> LVL ${to}`, `Nâng cấp Pháo Đài: Cấp ${from} -> Cấp ${to}`)}]`,
      ...RESOURCES.map((r) => `- ${lang === "vi" ? r.labelVi : r.labelEn}: ${full(Math.round(total[r.key]))}`),
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <>
      <PageHeader
        image={PAGE_ART.s1}
        actions={<Link href="/skin-phao-dai" className="btn-ghost"><Sparkles size={17}/>{t("Castle skins","Skin pháo đài")}</Link>}
        eyebrow={t("Kingdom Stronghold", "Xây dựng lãnh địa")}
        title={t("Castle & Brilliance Upgrade", "Nâng cấp Pháo Đài & Quang Huy")}
        subtitle={t(
          "Plan Wood, Stone, Ruby, Dragon Essence, and prerequisite buildings from Castle 21 to Brilliance 55.",
          "Tính tổng Gỗ, Đá, Ruby, Tinh Chất Rồng và công trình cần nâng trước (Viện Nghiên Cứu, Sân Tập, Trại Lính Liên Minh...) từ Pháo Đài 21 đến Quang Huy 55."
        )}
      />
    <div className="mx-auto max-w-7xl space-y-10 px-4 pb-16 pt-10 sm:px-6 lg:px-8">
      {/* Cái cần nâng -> Vật phẩm cần & Số lượng (Open sunlit layout) */}
      <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col justify-between gap-5 card p-6">
          <div className="space-y-4">
            <div>
              <span className="text-[12px] font-bold uppercase tracking-[0.18em] text-gold-deep">
                {t("Upgrade Target", "Cái Cần Nâng")}
              </span>
              <h2 className="font-display text-xl font-bold text-ink">
                {t("Castle Level Range", "Mốc Cấp Pháo Đài")}
              </h2>
            </div>

            <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-3">
              <label className="block">
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ink-soft">
                  {t("Current", "Cấp hiện tại")}
                </span>
                <select
                  className="field"
                  value={from}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setFrom(v);
                    if (to <= v) setTo(Math.min(v + 1, MAX));
                  }}
                >
                  {options(MIN, MAX - 1)}
                </select>
              </label>
              <ArrowRight className="mb-3 h-5 w-5 text-gold" />
              <label className="block">
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ink-soft">
                  {t("Target", "Cấp mục tiêu")}
                </span>
                <select className="field" value={to} onChange={(e) => setTo(Number(e.target.value))}>
                  {options(from + 1, MAX)}
                </select>
              </label>
            </div>

            <label className="flex cursor-pointer items-center gap-2.5 rounded-2xl bg-amber-500/10 px-4 py-3 text-sm font-semibold text-ink">
              <input
                type="checkbox"
                className="h-4 w-4 accent-[#b7801c]"
                checked={discount}
                onChange={(e) => setDiscount(e.target.checked)}
              />
              <Sparkles className="h-4 w-4 text-gold" />
              {t("Apply -5% Research Discount", "Giảm 5% tài nguyên (Nghiên cứu)")}
            </label>
          </div>

          <div className="flex items-center justify-between pt-2 text-xs text-ink-soft">
            <span>{t("Server 108+ dataset", "Số liệu máy chủ 108 trở lên")}</span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg bg-night-3 px-3.5 py-1.5 font-bold text-gold-deep ring-1 ring-line transition hover:ring-gold/60 cursor-pointer"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-300" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? t("Copied", "Đã sao chép") : t("Copy List", "Sao chép")}
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <span className="text-[12px] font-bold uppercase tracking-[0.18em] text-gold-deep">
              {t("Required Materials & Quantity", "Vật Phẩm Cần & Số Lượng")}
            </span>
            <p className="text-sm font-semibold text-ink">
              {t(`Castle LVL ${from} -> LVL ${to}`, `Pháo Đài Cấp ${from} -> Cấp ${to}`)}
            </p>
          </div>

          <div aria-live="polite" className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {RESOURCES.map((r) => {
              const val = Math.round(total[r.key]);
              return (
                <div
                  key={r.key}
                  className={`flex items-center gap-4 card p-4 ${val === 0 ? "opacity-50" : ""}`}
                >
                  <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-night-3 p-2">
                    <MaterialIcon id={r.key} size={38} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold uppercase tracking-wide text-ink-soft">
                      {lang === "vi" ? r.labelVi : r.labelEn}
                    </div>
                    <div key={val} className="live-value font-display text-2xl font-extrabold text-ink">{short(val)}</div>
                    <div className="text-xs font-semibold text-gold-deep">{full(val)}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Step-by-step Table */}
      <div className="overflow-hidden card">
        <div className="flex items-center justify-between gap-3 px-6 py-4">
          <h2 className="font-display text-lg font-bold text-ink">
            {t("Level-by-Level Breakdown", "Chi tiết từng cấp Pháo Đài")}
          </h2>
          <span className="inline-flex items-center rounded-full bg-night-3 px-2.5 py-1 text-[12px] font-bold text-gold-deep sm:hidden">
            {t("Swipe →", "Vuốt ngang →")}
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>{t("Level", "Cấp")}</th>
                <th>
                  <span className="inline-flex items-center gap-1.5">
                    <MaterialIcon id="wood" size={18} /> {t("Wood", "Gỗ")}
                  </span>
                </th>
                <th>
                  <span className="inline-flex items-center gap-1.5">
                    <MaterialIcon id="stone" size={18} /> {t("Stone", "Đá")}
                  </span>
                </th>
                <th>
                  <span className="inline-flex items-center gap-1.5">
                    <MaterialIcon id="ruby" size={18} /> Ruby
                  </span>
                </th>
                <th>
                  <span className="inline-flex items-center gap-1.5">
                    <MaterialIcon id="dragon" size={18} /> {t("Dragon Essence", "Tinh Chất Rồng")}
                  </span>
                </th>
                <th>{t("Prerequisites", "Cần nâng trước")}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const tr = tier(r.level, lang);
                return (
                  <tr key={r.level}>
                    <td>
                      <span className="font-display text-base font-extrabold text-ink">{r.level}</span>
                      <span className={`ml-2 rounded-full px-2.5 py-0.5 text-[12px] font-bold ${tr.cls}`}>
                        {tr.name}
                      </span>
                    </td>
                    <td className="font-semibold">{short(r.wood * factor)}</td>
                    <td className="font-semibold">{r.stone ? short(r.stone * factor) : "—"}</td>
                    <td className="font-semibold">{r.ruby ? short(r.ruby * factor) : "—"}</td>
                    <td className="font-semibold">{r.dragon ? full(r.dragon) : "—"}</td>
                    <td className="text-sm text-ink-soft">{r.requirements || "—"}</td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr>
                <td>{t("TOTAL", "TỔNG CỘNG")}</td>
                <td>{short(Math.round(total.wood))}</td>
                <td>{short(Math.round(total.stone))}</td>
                <td>{short(Math.round(total.ruby))}</td>
                <td>{full(Math.round(total.dragon))}</td>
                <td className="text-xs font-normal text-amber-100/80">{rows.length} {t("levels", "cấp")}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
    </>
  );
}
