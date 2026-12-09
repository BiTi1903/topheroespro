"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Check, Copy, Castle, Sparkles } from "lucide-react";
import { CASTLE_LEVELS } from "@/data/castle";
import MaterialIcon from "@/components/gear/MaterialIcon";
import { full, short } from "@/lib/format";
import { useLanguage } from "@/context/LanguageContext";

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
      cls: "bg-purple-100 text-purple-800",
    };
  }
  return {
    name: lang === "vi" ? "Pháo Đài" : "Castle",
    cls: "bg-amber-100 text-amber-900",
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
    <div className="mx-auto max-w-7xl space-y-10 px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <div>
        <span className="chip mb-3">
          <Castle className="h-3.5 w-3.5 text-[#c98212]" />
          {t("Kingdom Stronghold", "Xây Dựng Lãnh Địa")}
        </span>
        <h1 className="font-display text-3xl font-extrabold text-gold-gradient sm:text-5xl">
          {t("CASTLE & BRILLIANCE UPGRADE", "NÂNG CẤP PHÁO ĐÀI & QUANG HUY")}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-soft sm:text-base">
          {t(
            "Plan Wood, Stone, Ruby, Dragon Essence, and prerequisite buildings from Castle 21 to Brilliance 55.",
            "Tính tổng Gỗ, Đá, Ruby, Tinh Chất Rồng và công trình cần nâng trước (Viện Nghiên Cứu, Sân Tập, Trại Lính Liên Minh...) từ Pháo Đài 21 đến Quang Huy 55."
          )}
        </p>
      </div>

      {/* Cái cần nâng -> Vật phẩm cần & Số lượng (Open sunlit layout) */}
      <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col justify-between gap-5 rounded-3xl bg-white/85 p-6 shadow-[0_10px_32px_rgba(30,27,46,0.06)]">
          <div className="space-y-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9c5f08]">
                {t("Upgrade Target", "Cái Cần Nâng")}
              </span>
              <h2 className="font-display text-xl font-bold text-[#1e1b2e]">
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
              <ArrowRight className="mb-3 h-5 w-5 text-[#c98212]" />
              <label className="block">
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ink-soft">
                  {t("Target", "Cấp mục tiêu")}
                </span>
                <select className="field" value={to} onChange={(e) => setTo(Number(e.target.value))}>
                  {options(from + 1, MAX)}
                </select>
              </label>
            </div>

            <label className="flex cursor-pointer items-center gap-2.5 rounded-2xl bg-amber-50/80 px-4 py-3 text-sm font-semibold text-[#1e1b2e]">
              <input
                type="checkbox"
                className="h-4 w-4 accent-[#c98212]"
                checked={discount}
                onChange={(e) => setDiscount(e.target.checked)}
              />
              <Sparkles className="h-4 w-4 text-[#c98212]" />
              {t("Apply -5% Research Discount", "Giảm 5% tài nguyên (Nghiên cứu)")}
            </label>
          </div>

          <div className="flex items-center justify-between pt-2 text-xs text-ink-soft">
            <span>{t("Server 108+ dataset", "Số liệu máy chủ 108 trở lên")}</span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-100/80 px-3.5 py-1.5 font-bold text-[#8f5306] transition hover:bg-amber-200/80 cursor-pointer"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-700" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? t("Copied", "Đã sao chép") : t("Copy List", "Sao chép")}
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9c5f08]">
              {t("Required Materials & Quantity", "Vật Phẩm Cần & Số Lượng")}
            </span>
            <p className="text-sm font-semibold text-[#1e1b2e]">
              {t(`Castle LVL ${from} -> LVL ${to}`, `Pháo Đài Cấp ${from} -> Cấp ${to}`)}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {RESOURCES.map((r) => {
              const val = Math.round(total[r.key]);
              return (
                <div
                  key={r.key}
                  className={`flex items-center gap-4 rounded-2xl bg-gradient-to-br p-4 shadow-sm ${
                    val === 0 ? "from-stone-100 to-stone-50 opacity-50" : r.tint
                  }`}
                >
                  <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white p-2 shadow-sm">
                    <MaterialIcon id={r.key} size={38} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold uppercase tracking-wide text-ink-soft">
                      {lang === "vi" ? r.labelVi : r.labelEn}
                    </div>
                    <div className="font-display text-2xl font-extrabold text-[#1e1b2e]">{short(val)}</div>
                    <div className="text-xs font-semibold text-[#8f5306]">{full(val)}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Step-by-step Table */}
      <div className="overflow-hidden rounded-3xl bg-white/90 shadow-[0_10px_32px_rgba(30,27,46,0.06)]">
        <div className="flex items-center justify-between gap-3 px-6 py-4">
          <h2 className="font-display text-lg font-bold text-[#1e1b2e]">
            {t("Level-by-Level Breakdown", "Chi tiết từng cấp Pháo Đài")}
          </h2>
          <span className="inline-flex items-center rounded-full bg-[#f4ede0] px-2.5 py-1 text-[11px] font-bold text-[#8f5306] sm:hidden">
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
                      <span className="font-display text-base font-extrabold text-[#1e1b2e]">{r.level}</span>
                      <span className={`ml-2 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${tr.cls}`}>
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
  );
}
