"use client";

import Link from "next/link";
import { ALL_HEROES, gearArt, gearLink } from "@/data/heroes";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sword,
  Sparkles,
  Gem,
  Crown,
  BookOpen,
  ArrowRight,
  Copy,
  Check,
  Info,
  Layers,
  Filter,
} from "lucide-react";
import {
  MATERIALS,
  HERO_GEAR_LEVELS,
  HERO_GEAR_PROMOTION,
  EXCLUSIVE_GEAR_LEVELS,
  EXCLUSIVE_GEAR_STARS,
  LORD_GEAR_STEPS,
  LORD_MILESTONES,
  LORD_RARITY_META,
  SACRED_CODEX_STEPS,
  SACRED_CODEX_NOTES,
  formatTierVi,
  type MaterialId,
  type LordRarity,
} from "@/data/gear";
import MaterialIcon from "./MaterialIcon";
import { full, short } from "@/lib/format";
import { useEffects } from "@/context/EffectsContext";
import { useLanguage } from "@/context/LanguageContext";

export type GearTabId = "hero-gear" | "hero-promo" | "exclusive" | "lord-gear" | "sacred-codex";

interface Props {
  initialTab?: GearTabId;
  compact?: boolean;
}

interface SummaryMaterial {
  id: MaterialId;
  amount: number;
}

const TABS: {
  id: GearTabId;
  icon: typeof Sword;
  labelVi: string;
  labelEn: string;
  subVi: string;
  subEn: string;
}[] = [
  {
    id: "hero-gear",
    icon: Sword,
    labelVi: "Cường Hóa Trang Bị",
    labelEn: "Hero Gear",
    subVi: "Cấp 1 – 40",
    subEn: "LVL 1 – 40",
  },
  {
    id: "hero-promo",
    icon: Sparkles,
    labelVi: "Đột Phá Trang Bị",
    labelEn: "Gear Promotion",
    subVi: "1★ – 5★",
    subEn: "1★ – 5★",
  },
  {
    id: "exclusive",
    icon: Gem,
    labelVi: "Trang Bị Độc Quyền",
    labelEn: "Exclusive Gear",
    subVi: "Cấp 1–20 & Tăng Sao",
    subEn: "LVL 1–20 & Star Up",
  },
  {
    id: "lord-gear",
    icon: Crown,
    labelVi: "Trang Bị Lãnh Chúa",
    labelEn: "Lord Gear",
    subVi: "Thường → Thần Thoại",
    subEn: "Uncommon → Mythic T4",
  },
  {
    id: "sacred-codex",
    icon: BookOpen,
    labelVi: "Sách Thánh",
    labelEn: "Sacred Codex",
    subVi: "0★ → Bậc 2 3★ & Chỉ Số",
    subEn: "0★ → T2 3★ & Stats",
  },
];

export default function GearUpgradePlanner({ initialTab = "hero-gear", compact = false }: Props) {
  const { lang, t } = useLanguage();
  const { reduced } = useEffects();
  const [tab, setTab] = useState<GearTabId>(initialTab);
  const [multiplier, setMultiplier] = useState<number>(1);
  const [copied, setCopied] = useState(false);

  // Tab 1: Hero Gear (0..40)
  const [hgFrom, setHgFrom] = useState(0);
  const [hgTo, setHgTo] = useState(40);

  // Tab 2: Hero Gear Promotion (0..25)
  const [hpFrom, setHpFrom] = useState(0);
  const [hpTo, setHpTo] = useState(25);

  // Tab 3: Exclusive Gear (mode: levels 0..20 or stars 0..25)
  const [exMode, setExMode] = useState<"level" | "star">("level");
  const [exLvFrom, setExLvFrom] = useState(0);
  const [exLvTo, setExLvTo] = useState(20);
  const [exStarFrom, setExStarFrom] = useState(0);
  const [exStarTo, setExStarTo] = useState(25);

  // Tab 4: Lord Gear (milestone index 0..LORD_MILESTONES.length-1)
  const [lgFromIdx, setLgFromIdx] = useState(0);
  const [lgToIdx, setLgToIdx] = useState(LORD_MILESTONES.length - 1);
  const [lgRarityFilter, setLgRarityFilter] = useState<LordRarity | "all">("all");

  // Tab 5: Sacred Codex (0..SACRED_CODEX_STEPS.length-1)
  const [scFrom, setScFrom] = useState(0);
  const [scTo, setScTo] = useState(SACRED_CODEX_STEPS.length - 1);

  // Filtered rows & material summary per active tab
  const heroGearRows = useMemo(
    () => HERO_GEAR_LEVELS.filter((r) => r.level > hgFrom && r.level <= hgTo),
    [hgFrom, hgTo]
  );

  const heroPromoRows = useMemo(
    () => HERO_GEAR_PROMOTION.filter((r) => r.index > hpFrom && r.index <= hpTo),
    [hpFrom, hpTo]
  );

  const exLevelRows = useMemo(
    () => EXCLUSIVE_GEAR_LEVELS.filter((r) => r.level > exLvFrom && r.level <= exLvTo),
    [exLvFrom, exLvTo]
  );

  const exStarRows = useMemo(
    () => EXCLUSIVE_GEAR_STARS.filter((r) => r.index > exStarFrom && r.index <= exStarTo),
    [exStarFrom, exStarTo]
  );

  const lordGearRows = useMemo(() => {
    const startId = LORD_MILESTONES[lgFromIdx]?.endStepId ?? 0;
    const endId = LORD_MILESTONES[lgToIdx]?.endStepId ?? LORD_GEAR_STEPS.length;
    return LORD_GEAR_STEPS.filter((r) => {
      const inRange = r.id > startId && r.id <= endId;
      const inRarity = lgRarityFilter === "all" || r.rarity === lgRarityFilter;
      return inRange && inRarity;
    });
  }, [lgFromIdx, lgToIdx, lgRarityFilter]);

  const codexRows = useMemo(
    () => SACRED_CODEX_STEPS.filter((r) => r.id > scFrom && r.id <= scTo),
    [scFrom, scTo]
  );

  // Compute current target label & required materials
  const { targetSummary, summaryMaterials } = useMemo((): {
    targetSummary: string;
    summaryMaterials: SummaryMaterial[];
  } => {
    if (tab === "hero-gear") {
      const blueCrystal = heroGearRows.reduce((a, r) => a + r.blueCrystal, 0) * multiplier;
      const ruby = heroGearRows.reduce((a, r) => a + r.ruby, 0) * multiplier;
      return {
        targetSummary: t(
          `Hero Gear: LVL ${hgFrom} -> LVL ${hgTo} (x${multiplier})`,
          `Cường hóa Trang bị Anh hùng: Cấp ${hgFrom} -> Cấp ${hgTo} (x${multiplier})`
        ),
        summaryMaterials: [
          { id: "blueCrystal", amount: blueCrystal },
          { id: "ruby", amount: ruby },
        ],
      };
    }

    if (tab === "hero-promo") {
      const blueCrystal = heroPromoRows.reduce((a, r) => a + r.blueCrystal, 0) * multiplier;
      const goldBar = heroPromoRows.reduce((a, r) => a + r.goldBar, 0) * multiplier;
      const ruby = heroPromoRows.reduce((a, r) => a + r.ruby, 0) * multiplier;
      const legendaryStone = heroPromoRows.reduce((a, r) => a + r.legendaryStone, 0) * multiplier;
      const mythicalStone = heroPromoRows.reduce((a, r) => a + r.mythicalStone, 0) * multiplier;
      return {
        targetSummary: t(
          `Hero Gear Promotion: Step ${hpFrom} -> Step ${hpTo} (x${multiplier})`,
          `Đột Phá Trang Bị Anh Hùng: Bậc ${hpFrom} -> Bậc ${hpTo} (x${multiplier})`
        ),
        summaryMaterials: [
          { id: "blueCrystal", amount: blueCrystal },
          { id: "goldBar", amount: goldBar },
          { id: "ruby", amount: ruby },
          { id: "legendaryStone", amount: legendaryStone },
          { id: "mythicalStone", amount: mythicalStone },
        ],
      };
    }

    if (tab === "exclusive") {
      if (exMode === "level") {
        const shards = exLevelRows.reduce((a, r) => a + r.shards, 0) * multiplier;
        return {
          targetSummary: t(
            `Hero Exclusive Gear: LVL ${exLvFrom} -> LVL ${exLvTo} (x${multiplier})`,
            `Trang Bị Độc Quyền: Cấp ${exLvFrom} -> Cấp ${exLvTo} (x${multiplier})`
          ),
          summaryMaterials: [{ id: "exclusiveShard", amount: shards }],
        };
      }
      const ironCore = exStarRows.reduce((a, r) => a + r.ironCore, 0) * multiplier;
      return {
        targetSummary: t(
          `Exclusive Gear Star Up: Step ${exStarFrom} -> Step ${exStarTo} (x${multiplier})`,
          `Tăng Sao Trang Bị Độc Quyền: Bậc ${exStarFrom} -> Bậc ${exStarTo} (x${multiplier})`
        ),
        summaryMaterials: [{ id: "ironCore", amount: ironCore }],
      };
    }

    if (tab === "lord-gear") {
      const silverBlock = lordGearRows.reduce((a, r) => a + r.silverBlock, 0) * multiplier;
      const blueThread = lordGearRows.reduce((a, r) => a + r.blueThread, 0) * multiplier;
      const goldIngot = lordGearRows.reduce((a, r) => a + r.goldIngot, 0) * multiplier;
      const redVial = lordGearRows.reduce((a, r) => a + r.redVial, 0) * multiplier;
      const fromLbl = lang === "vi" ? LORD_MILESTONES[lgFromIdx]?.labelVi : LORD_MILESTONES[lgFromIdx]?.labelEn;
      const toLbl = lang === "vi" ? LORD_MILESTONES[lgToIdx]?.labelVi : LORD_MILESTONES[lgToIdx]?.labelEn;
      return {
        targetSummary: t(
          `Lord Gear: ${fromLbl} -> ${toLbl} (x${multiplier})`,
          `Trang bị Lãnh chúa: ${fromLbl} -> ${toLbl} (x${multiplier})`
        ),
        summaryMaterials: [
          { id: "silverBlock", amount: silverBlock },
          { id: "blueThread", amount: blueThread },
          { id: "goldIngot", amount: goldIngot },
          { id: "redVial", amount: redVial },
        ],
      };
    }

    // Sacred Codex
    const blueThread = codexRows.reduce((a, r) => a + (r.blueThread ?? 0), 0) * multiplier;
    const goldIngot = codexRows.reduce((a, r) => a + (r.goldIngot ?? 0), 0) * multiplier;
    const redVial = codexRows.reduce((a, r) => a + (r.redVial ?? 0), 0) * multiplier;
    return {
      targetSummary: t(
        `Sacred Codex: ${SACRED_CODEX_STEPS[scFrom]?.starLabel} -> ${SACRED_CODEX_STEPS[scTo]?.starLabel}`,
        `Sách Thánh: ${SACRED_CODEX_STEPS[scFrom]?.starLabel} -> ${SACRED_CODEX_STEPS[scTo]?.starLabel}`
      ),
      summaryMaterials: [
        { id: "blueThread", amount: blueThread },
        { id: "goldIngot", amount: goldIngot },
        { id: "redVial", amount: redVial },
      ],
    };
  }, [
    tab,
    multiplier,
    heroGearRows,
    heroPromoRows,
    exMode,
    exLevelRows,
    exStarRows,
    lordGearRows,
    codexRows,
    hgFrom,
    hgTo,
    hpFrom,
    hpTo,
    exLvFrom,
    exLvTo,
    exStarFrom,
    exStarTo,
    lgFromIdx,
    lgToIdx,
    scFrom,
    scTo,
    lang,
    t,
  ]);

  function selectTab(next: GearTabId) {
    setTab(next);
    setMultiplier(1);
    setCopied(false);
    if (location.pathname === "/tra-cuu/trang-bi") {
      const url = new URL(location.href);
      url.searchParams.set("tab", next);
      history.replaceState(null, "", url);
    }
  }

  const handleCopy = async () => {
    const lines = [
      `[${targetSummary}]`,
      ...summaryMaterials
        .filter((m) => m.amount > 0)
        .map((m) => {
          const meta = MATERIALS[m.id];
          const name = lang === "vi" ? meta.nameVi : meta.nameEn;
          return `- ${name}: ${full(m.amount)}`;
        }),
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="space-y-8">
      {/* Category Selector Tabs — "Chọn cái cần nâng" */}
      <label className="block text-sm font-semibold sm:hidden">
        {t("Upgrade type", "Hạng mục nâng cấp")}
        <select className="field mt-2" value={tab} onChange={e => selectTab(e.target.value as GearTabId)}>
          {TABS.map(item => <option key={item.id} value={item.id}>{t(item.labelEn, item.labelVi)}</option>)}
        </select>
      </label>
      <div className="hidden gap-2.5 sm:grid sm:grid-cols-3 xl:grid-cols-5">
        {TABS.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              onClick={() => selectTab(item.id)}
              className={`group relative flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3 text-left transition-all cursor-pointer sm:shrink ${
                active
                  ? "bg-[#233450] ring-1 ring-gold-bright shadow-lg"
                  : "border border-line bg-night-3 hover:border-gold/50"
              }`}
            >
              <span
                className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl transition ${
                  active
                    ? "bg-gold-bright text-night"
                    : "bg-night-3 text-ink-soft group-hover:text-gold-deep"
                }`}
              >
                <Icon className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className={`block text-sm font-bold ${active ? "text-white" : "text-ink"}`}>
                  {lang === "vi" ? item.labelVi : item.labelEn}
                </span>
                <span className={`block text-xs ${active ? "text-white/75" : "text-ink-soft"}`}>
                  {lang === "vi" ? item.subVi : item.subEn}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Blueprint: "Cái cần nâng" (Left) -> "Vật phẩm cần & Số lượng" (Right) */}
      <div className="grid gap-8 lg:grid-cols-[1.05fr_1.35fr]">
        {/* LEFT: CÁI CẦN NÂNG */}
        <div className="flex flex-col justify-between gap-5 card p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3 pb-2">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold-deep">
                  {t("Upgrade Target", "Cái Cần Nâng")}
                </span>
                <h3 className="font-display text-lg font-bold text-ink sm:text-xl">
                  {lang === "vi"
                    ? TABS.find((x) => x.id === tab)?.labelVi
                    : TABS.find((x) => x.id === tab)?.labelEn}
                </h3>
              </div>

              {/* Piece Multiplier (not for Sacred Codex) */}
              {tab !== "sacred-codex" && (
                <div className="flex items-center gap-1 rounded-xl bg-night-3 p-1">
                  <Layers className="ml-1.5 h-3.5 w-3.5 text-gold-deep" />
                  {[1, 4, 6].map((m) => (
                    <button
                      key={m}
                      type="button"
                      aria-pressed={multiplier === m}
                      onClick={() => setMultiplier(m)}
                      className={`min-h-8 rounded-lg px-2.5 py-1 text-xs font-bold transition cursor-pointer ${
                        multiplier === m
                          ? "bg-gold-bright text-night shadow-sm"
                          : "text-ink-soft hover:text-ink"
                      }`}
                    >
                      ×{m}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Tab-specific selectors */}
            {tab === "hero-gear" && (
              <div className="space-y-4">
                <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-3">
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ink-soft">
                      {t("Current Level", "Cấp hiện tại")}
                    </span>
                    <select
                      className="field"
                      value={hgFrom}
                      onChange={(e) => {
                        const v = Number(e.target.value);
                        setHgFrom(v);
                        if (hgTo <= v) setHgTo(Math.min(v + 1, 40));
                      }}
                    >
                      {Array.from({ length: 40 }, (_, i) => (
                        <option key={i} value={i}>
                          {t(`LVL ${i}`, `Cấp ${i}`)}
                        </option>
                      ))}
                    </select>
                  </label>
                  <ArrowRight className="mb-3 h-5 w-5 text-gold" />
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ink-soft">
                      {t("Target Level", "Cấp mục tiêu")}
                    </span>
                    <select className="field" value={hgTo} onChange={(e) => setHgTo(Number(e.target.value))}>
                      {Array.from({ length: 40 - hgFrom }, (_, i) => hgFrom + 1 + i).map((lv) => (
                        <option key={lv} value={lv}>
                          {t(`LVL ${lv}`, `Cấp ${lv}`)}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: "0 → 20", a: 0, b: 20 },
                    { label: "20 → 40", a: 20, b: 40 },
                    { label: t("Full 0 → 40", "Toàn bộ 0 → 40"), a: 0, b: 40 },
                  ].map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => {
                        setHgFrom(p.a);
                        setHgTo(p.b);
                      }}
                      className="rounded-lg bg-night-3 px-3 py-1.5 text-xs font-bold text-gold-deep ring-1 ring-line transition hover:ring-gold/60 cursor-pointer"
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {tab === "hero-promo" && (
              <div className="space-y-4">
                <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-3">
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ink-soft">
                      {t("From Star Step", "Từ mốc sao")}
                    </span>
                    <select
                      className="field"
                      value={hpFrom}
                      onChange={(e) => {
                        const v = Number(e.target.value);
                        setHpFrom(v);
                        if (hpTo <= v) setHpTo(Math.min(v + 1, 25));
                      }}
                    >
                      <option value={0}>{t("0★ (Start)", "0★ (Chưa đột phá)")}</option>
                      {HERO_GEAR_PROMOTION.slice(0, -1).map((s) => (
                        <option key={s.index} value={s.index}>
                          {lang === "vi" ? s.labelVi : s.labelEn}
                        </option>
                      ))}
                    </select>
                  </label>
                  <ArrowRight className="mb-3 h-5 w-5 text-gold" />
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ink-soft">
                      {t("To Star Step", "Đến mốc sao")}
                    </span>
                    <select className="field" value={hpTo} onChange={(e) => setHpTo(Number(e.target.value))}>
                      {HERO_GEAR_PROMOTION.filter((s) => s.index > hpFrom).map((s) => (
                        <option key={s.index} value={s.index}>
                          {lang === "vi" ? s.labelVi : s.labelEn}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: t("1★ Full", "Trọn 1★"), a: 0, b: 5 },
                    { label: t("1★ → 4★ (Legendary)", "1★ → 4★ (Huyền Thoại)"), a: 0, b: 20 },
                    { label: t("4★ → 5★ (Mythical)", "4★ → 5★ (Thần Thoại)"), a: 20, b: 25 },
                    { label: t("Full 1★ → 5★", "Toàn bộ 1★ → 5★"), a: 0, b: 25 },
                  ].map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => {
                        setHpFrom(p.a);
                        setHpTo(p.b);
                      }}
                      className="rounded-lg bg-night-3 px-3 py-1.5 text-xs font-bold text-gold-deep ring-1 ring-line transition hover:ring-gold/60 cursor-pointer"
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {tab === "exclusive" && (
              <div className="space-y-4">
                <details className="rounded-xl border border-line p-3">
                  <summary className="cursor-pointer text-sm font-bold text-gold">{t("Exclusive skills by hero", "Kỹ năng độc quyền theo tướng")}</summary>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {ALL_HEROES.map(hero => hero.exclusiveGear && (
                      <Link key={hero.id} href={gearLink(hero)} className="flex items-center gap-2 rounded-lg bg-night p-2 text-xs hover:text-gold">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img width="36" height="36" src={gearArt(hero, true)} alt="" loading="lazy" />
                        <span>{hero.exclusiveGear.name}<span className="mt-1 block text-ink-soft">{t(hero.enName, hero.name)}</span></span>
                      </Link>
                    ))}
                  </div>
                </details>
                <div className="inline-flex rounded-xl bg-night-3 p-1">
                  <button
                    type="button"
                    aria-pressed={exMode === "level"}
                    onClick={() => setExMode("level")}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                      exMode === "level" ? "bg-gold text-[#1a1105]" : "text-ink-soft hover:text-parchment"
                    }`}
                  >
                    {t("Level 1–20 (Shards)", "Cấp 1–20 (Mảnh)")}
                  </button>
                  <button
                    type="button"
                    aria-pressed={exMode === "star"}
                    onClick={() => setExMode("star")}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                      exMode === "star" ? "bg-gold text-[#1a1105]" : "text-ink-soft hover:text-parchment"
                    }`}
                  >
                    {t("1★–5★ (Iron Cores)", "Tăng Sao 1★–5★ (Lõi Sắt)")}
                  </button>
                </div>

                {exMode === "level" ? (
                  <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-3">
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ink-soft">
                        {t("From Level", "Từ cấp")}
                      </span>
                      <select
                        className="field"
                        value={exLvFrom}
                        onChange={(e) => {
                          const v = Number(e.target.value);
                          setExLvFrom(v);
                          if (exLvTo <= v) setExLvTo(Math.min(v + 1, 20));
                        }}
                      >
                        {Array.from({ length: 20 }, (_, i) => (
                          <option key={i} value={i}>
                            {t(`LVL ${i}`, `Cấp ${i}`)}
                          </option>
                        ))}
                      </select>
                    </label>
                    <ArrowRight className="mb-3 h-5 w-5 text-gold" />
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ink-soft">
                        {t("To Level", "Đến cấp")}
                      </span>
                      <select className="field" value={exLvTo} onChange={(e) => setExLvTo(Number(e.target.value))}>
                        {Array.from({ length: 20 - exLvFrom }, (_, i) => exLvFrom + 1 + i).map((lv) => (
                          <option key={lv} value={lv}>
                            {t(`LVL ${lv}`, `Cấp ${lv}`)}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                ) : (
                  <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-3">
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ink-soft">
                        {t("From Star", "Từ sao")}
                      </span>
                      <select
                        className="field"
                        value={exStarFrom}
                        onChange={(e) => {
                          const v = Number(e.target.value);
                          setExStarFrom(v);
                          if (exStarTo <= v) setExStarTo(Math.min(v + 1, 25));
                        }}
                      >
                        <option value={0}>0★</option>
                        {EXCLUSIVE_GEAR_STARS.slice(0, -1).map((s) => (
                          <option key={s.index} value={s.index}>
                            {lang === "vi" ? s.labelVi : s.labelEn}
                          </option>
                        ))}
                      </select>
                    </label>
                    <ArrowRight className="mb-3 h-5 w-5 text-gold" />
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ink-soft">
                        {t("To Star", "Đến sao")}
                      </span>
                      <select className="field" value={exStarTo} onChange={(e) => setExStarTo(Number(e.target.value))}>
                        {EXCLUSIVE_GEAR_STARS.filter((s) => s.index > exStarFrom).map((s) => (
                          <option key={s.index} value={s.index}>
                            {lang === "vi" ? s.labelVi : s.labelEn}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                )}
              </div>
            )}

            {tab === "lord-gear" && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 items-end gap-3 sm:grid-cols-[1fr_auto_1fr]">
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ink-soft">
                      {t("Current Milestone", "Mốc hiện tại")}
                    </span>
                    <select
                      className="field"
                      value={lgFromIdx}
                      onChange={(e) => {
                        const v = Number(e.target.value);
                        setLgFromIdx(v);
                        if (lgToIdx <= v) setLgToIdx(Math.min(v + 1, LORD_MILESTONES.length - 1));
                      }}
                    >
                      {LORD_MILESTONES.slice(0, -1).map((m, idx) => (
                        <option key={m.key} value={idx}>
                          {lang === "vi" ? m.labelVi : m.labelEn}
                        </option>
                      ))}
                    </select>
                  </label>
                  <ArrowRight className="mx-auto hidden h-5 w-5 text-gold sm:mb-3 sm:block" />
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ink-soft">
                      {t("Target Milestone", "Mốc mục tiêu")}
                    </span>
                    <select className="field" value={lgToIdx} onChange={(e) => setLgToIdx(Number(e.target.value))}>
                      {LORD_MILESTONES.map((m, idx) =>
                        idx > lgFromIdx ? (
                          <option key={m.key} value={idx}>
                            {lang === "vi" ? m.labelVi : m.labelEn}
                          </option>
                        ) : null
                      )}
                    </select>
                  </label>
                </div>

                {/* Quick Rarity Filter */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <Filter className="mr-1 h-3.5 w-3.5 text-gold/80" />
                  <button
                    type="button"
                    onClick={() => setLgRarityFilter("all")}
                    className={`rounded-full px-3 py-1 text-xs font-bold transition cursor-pointer ${
                      lgRarityFilter === "all"
                        ? "bg-night text-gold-bright"
                        : "bg-night-3 text-ink-soft ring-1 ring-line hover:text-ink hover:ring-gold/50"
                    }`}
                  >
                    {t("All", "Tất cả")}
                  </button>
                  {(Object.keys(LORD_RARITY_META) as LordRarity[]).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setLgRarityFilter(r)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold transition cursor-pointer ${
                        lgRarityFilter === r
                          ? LORD_RARITY_META[r].badgeCls
                          : "bg-night-3 text-ink-soft ring-1 ring-line hover:text-ink hover:ring-gold/50"
                      }`}
                    >
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: LORD_RARITY_META[r].dot }} />
                      {lang === "vi"
                        ? LORD_RARITY_META[r].nameVi.split(" (")[0]
                        : LORD_RARITY_META[r].nameEn.split(" (")[0]}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {tab === "sacred-codex" && (
              <div className="space-y-4">
                <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-3">
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ink-soft">
                      {t("From Star", "Từ mốc")}
                    </span>
                    <select
                      className="field"
                      value={scFrom}
                      onChange={(e) => {
                        const v = Number(e.target.value);
                        setScFrom(v);
                        if (scTo <= v) setScTo(Math.min(v + 1, SACRED_CODEX_STEPS.length - 1));
                      }}
                    >
                      {SACRED_CODEX_STEPS.slice(0, -1).map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.starLabel}
                        </option>
                      ))}
                    </select>
                  </label>
                  <ArrowRight className="mb-3 h-5 w-5 text-gold" />
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ink-soft">
                      {t("To Star", "Đến mốc")}
                    </span>
                    <select className="field" value={scTo} onChange={(e) => setScTo(Number(e.target.value))}>
                      {SACRED_CODEX_STEPS.filter((s) => s.id > scFrom).map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.starLabel}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                {/* Unlock condition callouts from sheet */}
                <div className="space-y-2 rounded-xl border border-line bg-night-2 p-4 text-xs leading-relaxed text-ink-soft">
                  <div className="flex items-start gap-2">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <p>{lang === "vi" ? SACRED_CODEX_NOTES.slot7Vi : SACRED_CODEX_NOTES.slot7En}</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <p>{lang === "vi" ? SACRED_CODEX_NOTES.codexVi : SACRED_CODEX_NOTES.codexEn}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between gap-2 pt-2 text-xs text-ink-soft">
            <span>{t("Source: TopHeroes Tables (Gear)", "Nguồn: Bảng TopHeroes Tables")}</span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg bg-night-3 px-3.5 py-1.5 font-bold text-gold-deep ring-1 ring-line transition hover:ring-gold/60 cursor-pointer"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-300" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? t("Copied", "Đã sao chép") : t("Copy List", "Sao chép danh sách")}
            </button>
          </div>
        </div>

        {/* RIGHT: VẬT PHẨM CẦN & SỐ LƯỢNG (Open, unboxed airy layout) */}
        <div className="space-y-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold-deep">
              {t("Required Materials & Quantity", "Vật Phẩm Cần & Số Lượng")}
            </span>
            <p className="text-sm font-semibold text-ink">{targetSummary}</p>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${tab}-${exMode}`}
              aria-live="polite"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: reduced ? 0 : 0.2 }}
              className={`grid gap-3.5 ${
                summaryMaterials.length === 1 ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"
              }`}
            >
              {summaryMaterials.map((item) => {
                const meta = MATERIALS[item.id];
                const isZero = item.amount === 0;
                return (
                  <div
                    key={item.id}
                    className={`relative flex items-center gap-4 card p-4 transition ${isZero ? "opacity-50" : ""}`}
                  >
                    <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-night-3 p-2">
                      <MaterialIcon id={item.id} size={40} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold uppercase leading-snug tracking-wide text-ink-soft">
                        {lang === "vi" ? meta.nameVi : meta.nameEn}
                      </div>
                      <div key={item.amount} className="live-value font-display text-2xl font-extrabold leading-tight text-ink">
                        {short(item.amount)}
                      </div>
                      <div className="text-xs font-semibold text-gold-deep">{full(item.amount)}</div>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* DETAILED STEP-BY-STEP TABLE (hidden in compact preview mode on home) */}
      {!compact && (
        <div className="overflow-hidden card">
          <div className="flex flex-wrap items-center justify-between gap-2 px-6 py-4">
            <h3 className="font-display text-lg font-bold text-ink">
              {t("Step-by-Step Upgrade Ledger", "Bảng chi tiết từng mốc nâng cấp")}
            </h3>
            <div className="flex items-center gap-3 text-xs font-semibold text-ink-soft">
              <span>
                {multiplier > 1
                  ? t(`Numbers multiplied by x${multiplier} pieces`, `Số liệu đã nhân ×${multiplier} món`)
                  : t("Exact 1-piece values from TopHeroes Tables", "Số liệu chuẩn 1 món theo bảng TopHeroes Tables")}
              </span>
              <span className="rounded-full bg-amber-400/15 px-2.5 py-0.5 text-[11px] font-bold text-gold-deep md:hidden">
                {t("Swipe table →", "Vuốt ngang →")}
              </span>
            </div>
          </div>

          <div className="max-h-[560px] overflow-auto">
            {tab === "hero-gear" && (
              <table className="data-table">
                <thead className="sticky top-0 z-10">
                  <tr>
                    <th>{t("Gear Level", "Cấp trang bị")}</th>
                    <th>
                      <span className="inline-flex items-center gap-1.5">
                        <MaterialIcon id="blueCrystal" size={18} />
                        {lang === "vi" ? MATERIALS.blueCrystal.nameVi : MATERIALS.blueCrystal.nameEn}
                      </span>
                    </th>
                    <th>
                      <span className="inline-flex items-center gap-1.5">
                        <MaterialIcon id="ruby" size={18} />
                        Ruby
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {heroGearRows.map((r) => (
                    <tr key={r.level}>
                      <td className="font-bold text-gold-soft">{t(`LVL ${r.level}`, `Cấp ${r.level}`)}</td>
                      <td className="font-semibold">{full(r.blueCrystal * multiplier)}</td>
                      <td className="font-semibold">{full(r.ruby * multiplier)}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="sticky bottom-0 z-10">
                  <tr>
                    <td>{t("TOTAL", "TỔNG CỘNG")}</td>
                    <td>{full(heroGearRows.reduce((a, r) => a + r.blueCrystal, 0) * multiplier)}</td>
                    <td>{full(heroGearRows.reduce((a, r) => a + r.ruby, 0) * multiplier)}</td>
                  </tr>
                </tfoot>
              </table>
            )}

            {tab === "hero-promo" && (
              <table className="data-table">
                <thead className="sticky top-0 z-10">
                  <tr>
                    <th>{t("Star Tier", "Mốc Sao")}</th>
                    <th>
                      <span className="inline-flex items-center gap-1.5">
                        <MaterialIcon id="blueCrystal" size={18} />
                        {t("Rune", "Rune")}
                      </span>
                    </th>
                    <th>
                      <span className="inline-flex items-center gap-1.5">
                        <MaterialIcon id="goldBar" size={18} />
                        {t("Gold Bar", "Thỏi Vàng")}
                      </span>
                    </th>
                    <th>
                      <span className="inline-flex items-center gap-1.5">
                        <MaterialIcon id="ruby" size={18} />
                        Ruby
                      </span>
                    </th>
                    <th>
                      <span className="inline-flex items-center gap-1.5">
                        <MaterialIcon id="legendaryStone" size={18} />
                        {t("Promotion Stone", "Đá Đột Phá")}
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {heroPromoRows.map((r) => (
                    <tr key={r.index} className={r.subStep === 5 ? "bg-amber-500/10" : ""}>
                      <td className="font-bold text-gold-soft">{lang === "vi" ? r.labelVi : r.labelEn}</td>
                      <td className="font-semibold">{full(r.blueCrystal * multiplier)}</td>
                      <td className="font-semibold">{full(r.goldBar * multiplier)}</td>
                      <td className="font-semibold">{r.ruby ? short(r.ruby * multiplier) : "—"}</td>
                      <td className="font-semibold">
                        {r.legendaryStone > 0 && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-bold text-orange-800">
                            {full(r.legendaryStone * multiplier)} {t("Legendary", "Huyền Thoại")}
                          </span>
                        )}
                        {r.mythicalStone > 0 && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-bold text-rose-800">
                            {full(r.mythicalStone * multiplier)} {t("Mythical", "Thần Thoại")}
                          </span>
                        )}
                        {r.legendaryStone === 0 && r.mythicalStone === 0 && "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="sticky bottom-0 z-10">
                  <tr>
                    <td>{t("TOTAL", "TỔNG CỘNG")}</td>
                    <td>{full(heroPromoRows.reduce((a, r) => a + r.blueCrystal, 0) * multiplier)}</td>
                    <td>{full(heroPromoRows.reduce((a, r) => a + r.goldBar, 0) * multiplier)}</td>
                    <td>{full(heroPromoRows.reduce((a, r) => a + r.ruby, 0) * multiplier)}</td>
                    <td>
                      {full(heroPromoRows.reduce((a, r) => a + r.legendaryStone, 0) * multiplier)}{" "}
                      {t("Leg", "Huyền Thoại")} /{" "}
                      {full(heroPromoRows.reduce((a, r) => a + r.mythicalStone, 0) * multiplier)}{" "}
                      {t("Myth", "Thần Thoại")}
                    </td>
                  </tr>
                </tfoot>
              </table>
            )}

            {tab === "exclusive" && exMode === "level" && (
              <table className="data-table">
                <thead className="sticky top-0 z-10">
                  <tr>
                    <th>{t("Level", "Cấp")}</th>
                    <th>
                      <span className="inline-flex items-center gap-1.5">
                        <MaterialIcon id="exclusiveShard" size={18} />
                        {t("Per Level", "Mỗi Cấp")}
                      </span>
                    </th>
                    <th>{t("Cumulative", "Cộng Dồn")}</th>
                  </tr>
                </thead>
                <tbody>
                  {exLevelRows.map((r) => (
                    <tr key={r.level}>
                      <td className="font-bold text-gold-soft">{t(`LVL ${r.level}`, `Cấp ${r.level}`)}</td>
                      <td className="font-semibold">{full(r.shards * multiplier)}</td>
                      <td className="text-ink-soft">{full(r.cumulative * multiplier)}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="sticky bottom-0 z-10">
                  <tr>
                    <td>{t("TOTAL", "TỔNG CỘNG")}</td>
                    <td>{full(exLevelRows.reduce((a, r) => a + r.shards, 0) * multiplier)}</td>
                    <td>—</td>
                  </tr>
                </tfoot>
              </table>
            )}

            {tab === "exclusive" && exMode === "star" && (
              <table className="data-table">
                <thead className="sticky top-0 z-10">
                  <tr>
                    <th>{t("Star Step", "Mốc Sao")}</th>
                    <th>
                      <span className="inline-flex items-center gap-1.5">
                        <MaterialIcon id="ironCore" size={18} />
                        {t("Iron Cores", "Lõi Sắt")}
                      </span>
                    </th>
                    <th>{t("Cumulative", "Cộng Dồn")}</th>
                  </tr>
                </thead>
                <tbody>
                  {exStarRows.map((r) => (
                    <tr key={r.index} className={r.subStep === 5 ? "bg-orange-500/10" : ""}>
                      <td className="font-bold text-gold-soft">{lang === "vi" ? r.labelVi : r.labelEn}</td>
                      <td className="font-semibold">{full(r.ironCore * multiplier)}</td>
                      <td className="text-ink-soft">{full(r.cumulative * multiplier)}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="sticky bottom-0 z-10">
                  <tr>
                    <td>{t("TOTAL", "TỔNG CỘNG")}</td>
                    <td>{full(exStarRows.reduce((a, r) => a + r.ironCore, 0) * multiplier)}</td>
                    <td>—</td>
                  </tr>
                </tfoot>
              </table>
            )}

            {tab === "lord-gear" && (
              <table className="data-table">
                <thead className="sticky top-0 z-10">
                  <tr>
                    <th>{t("Rarity / Tier", "Phẩm Chất / Bậc")}</th>
                    <th>
                      <span className="inline-flex items-center gap-1.5">
                        <MaterialIcon id="silverBlock" size={18} />
                        {t("Silver Crystal", "Tinh Thể Bạc")}
                      </span>
                    </th>
                    <th>
                      <span className="inline-flex items-center gap-1.5">
                        <MaterialIcon id="blueThread" size={18} />
                        {t("Magic Thread", "Cuộn Tơ")}
                      </span>
                    </th>
                    <th>
                      <span className="inline-flex items-center gap-1.5">
                        <MaterialIcon id="goldIngot" size={18} />
                        {t("Gold Ingot", "Thỏi Hợp Kim")}
                      </span>
                    </th>
                    <th>
                      <span className="inline-flex items-center gap-1.5">
                        <MaterialIcon id="redVial" size={18} />
                        {t("Crimson Vial", "Tinh Chất Đỏ")}
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {lordGearRows.map((r) => {
                    const rMeta = LORD_RARITY_META[r.rarity];
                    return (
                      <tr key={r.id} className={rMeta.rowCls}>
                        <td>
                          <span className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-bold ${rMeta.badgeCls}`}>
                            {lang === "vi" ? formatTierVi(r.tier) : r.tier} · #{r.stepInTier}
                          </span>
                        </td>
                        <td className="font-semibold">{full(r.silverBlock * multiplier)}</td>
                        <td className="font-semibold">{full(r.blueThread * multiplier)}</td>
                        <td className="font-semibold">{r.goldIngot ? full(r.goldIngot * multiplier) : "—"}</td>
                        <td className="font-semibold">{r.redVial ? full(r.redVial * multiplier) : "—"}</td>
                      </tr>
                    );
                  })}
                </tbody>
                <tfoot className="sticky bottom-0 z-10">
                  <tr>
                    <td>
                      {t("TOTAL", "TỔNG CỘNG")} ({lordGearRows.length})
                    </td>
                    <td>{full(lordGearRows.reduce((a, r) => a + r.silverBlock, 0) * multiplier)}</td>
                    <td>{full(lordGearRows.reduce((a, r) => a + r.blueThread, 0) * multiplier)}</td>
                    <td>{full(lordGearRows.reduce((a, r) => a + r.goldIngot, 0) * multiplier)}</td>
                    <td>{full(lordGearRows.reduce((a, r) => a + r.redVial, 0) * multiplier)}</td>
                  </tr>
                </tfoot>
              </table>
            )}

            {tab === "sacred-codex" && (
              <table className="data-table">
                <thead className="sticky top-0 z-10">
                  <tr>
                    <th>{t("Star Level", "Mốc Sao")}</th>
                    <th>
                      <span className="inline-flex items-center gap-1.5">
                        <MaterialIcon id="blueThread" size={18} />
                        {t("Thread", "Cuộn Tơ")}
                      </span>
                    </th>
                    <th>
                      <span className="inline-flex items-center gap-1.5">
                        <MaterialIcon id="goldIngot" size={18} />
                        {t("Ingot", "Thỏi Hợp Kim")}
                      </span>
                    </th>
                    <th>
                      <span className="inline-flex items-center gap-1.5">
                        <MaterialIcon id="redVial" size={18} />
                        {t("Vial", "Tinh Chất Đỏ")}
                      </span>
                    </th>
                    <th>{t("Master Attr", "Thuộc Tính Chủ")}</th>
                    <th>{t("Def Break", "Xuyên Giáp")}</th>
                    <th>{t("Hero ATK", "Công Anh Hùng")}</th>
                    <th>{t("Hero HP", "Máu Anh Hùng")}</th>
                  </tr>
                </thead>
                <tbody>
                  {codexRows.map((r) => (
                    <tr key={r.id}>
                      <td className="font-bold text-gold-soft">
                        {lang === "vi" ? formatTierVi(r.starLabel) : r.starLabel}
                      </td>
                      <td className="font-semibold">{r.blueThread ? full(r.blueThread) : "—"}</td>
                      <td className="font-semibold">{r.goldIngot ? full(r.goldIngot) : "—"}</td>
                      <td className="font-semibold">{r.redVial ? full(r.redVial) : "—"}</td>
                      <td className="text-emerald font-semibold">{r.masterAttr ?? "—"}</td>
                      <td>{r.defenseBreak ? full(r.defenseBreak) : "—"}</td>
                      <td className="font-semibold text-amber-200">{r.heroAtk ?? "—"}</td>
                      <td className="font-semibold text-sky-300">{r.heroHp ?? "—"}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="sticky bottom-0 z-10">
                  <tr>
                    <td>{t("TOTAL", "TỔNG CỘNG")}</td>
                    <td>{full(codexRows.reduce((a, r) => a + (r.blueThread ?? 0), 0))}</td>
                    <td>{full(codexRows.reduce((a, r) => a + (r.goldIngot ?? 0), 0))}</td>
                    <td>{full(codexRows.reduce((a, r) => a + (r.redVial ?? 0), 0))}</td>
                    <td colSpan={4} className="text-right text-xs font-normal text-ink-soft">
                      {t("Partial T1/T2 stats reflect verified sheet rows", "Một số ô Bậc 1/Bậc 2 để trống theo bảng gốc")}
                    </td>
                  </tr>
                </tfoot>
              </table>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
