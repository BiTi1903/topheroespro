"use client";

import { Fragment, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  Swords,
  Sparkles,
  Heart,
  MapPin,
  Star,
  Gem,
  CheckCircle2,
  ArrowRight,
  Ghost,
  Clock,
} from "lucide-react";
import { FACTIONS } from "@/data/site";
import HeroStage from "./HeroStage";
import FactionLogo from "@/components/ui/FactionLogo";
import Tilt3DCard from "@/components/ui/Tilt3DCard";
import { useEffects } from "@/context/EffectsContext";
import { useLanguage } from "@/context/LanguageContext";
import PageHeader, { PAGE_ART } from "@/components/ui/PageHeader";
import {
  ALL_HEROES,
  ROLE_META,
  POSITION_META,
  heroThumb,
  RARITY_META,
  type HeroFactionId,
  type HeroRole,
  type HeroPosition,
  type HeroProfile,
} from "@/data/heroes";

const ROLE_ICONS: Record<HeroRole, typeof Shield> = {
  tank: Shield,
  damage: Swords,
  buff: Sparkles,
  healer: Heart,
};

const SYSTEM_ORDER: HeroFactionId[] = ["league", "nature", "horde"];
type DetailTab = "skills" | "spirit" | "exclusive";

export default function HeroShowcase({ initialHero }: { initialHero?: string }) {
  const { t } = useLanguage();
  const { reduced } = useEffects();
  const initial = ALL_HEROES.find(hero => hero.id === initialHero);
  const [faction, setFaction] = useState<HeroFactionId>(initial?.faction ?? "league");
  const [roleFilter, setRoleFilter] = useState<HeroRole | "all">("all");
  const [posFilter, setPosFilter] = useState<HeroPosition | "all">("all");
  const [selectedId, setSelectedId] = useState<string>(initial?.id ?? "thanh-do");
  const [detailTab, setDetailTab] = useState<DetailTab>("skills");

  const orderedFactions = SYSTEM_ORDER.map((id) => FACTIONS.find((f) => f.id === id)!).filter(Boolean);
  const factionInfo = FACTIONS.find((f) => f.id === faction) ?? FACTIONS[0];

  const factionHeroes = useMemo(() => ALL_HEROES.filter((h) => h.faction === faction), [faction]);

  const filteredHeroes = useMemo(
    () =>
      factionHeroes.filter((h) => {
        const matchRole =
          roleFilter === "all" || h.role === roleFilter || (roleFilter === "buff" && h.role === "healer");
        const matchPos = posFilter === "all" || h.position === posFilter;
        return matchRole && matchPos;
      }),
    [factionHeroes, roleFilter, posFilter]
  );

  const selectedHero: HeroProfile | undefined = useMemo(() => {
    const found = filteredHeroes.find((h) => h.id === selectedId);
    return found ?? filteredHeroes[0];
  }, [filteredHeroes, selectedId]);

  // mở thẳng một tướng qua /anh-hung?hero=<id> (từ vòng xoay ở trang chủ)
  useEffect(() => {
    if (!initial) return;
    const frame = requestAnimationFrame(() =>
      document.getElementById("hero-detail-panel")?.scrollIntoView({ block: "start" })
    );
    return () => cancelAnimationFrame(frame);
  }, [initial]);

  useEffect(() => {
    const tile = document.querySelector<HTMLElement>('.roster-strip [aria-pressed="true"]');
    const strip = tile?.parentElement;
    if (tile && strip && strip.clientWidth) {
      strip.scrollLeft = tile.offsetLeft - (strip.clientWidth - tile.offsetWidth) / 2;
    }
  }, [selectedHero, filteredHeroes]);

  const handleSelectHero = (hero: HeroProfile) => {
    history.replaceState(null, "", "/anh-hung?hero=" + hero.id);
    setFaction(hero.faction);
    setSelectedId(hero.id);
    setDetailTab("skills");
    const el = document.getElementById("hero-detail-panel");
    if (el && window.innerWidth < 1024) {
      el.scrollIntoView({ block: "start" });
    }
  };

  return (
    <>
      <PageHeader
        image={PAGE_ART.mage}
        eyebrow={t("Three factions","Ba hệ anh hùng")}
        title={t("Hero library","Thư viện anh hùng")}
        subtitle={t("Filter by faction, role and position to explore each hero’s skills and gear.","Chọn hệ, vai trò và vị trí để xem kỹ năng, linh thể và trang bị của từng tướng.")}
        actions={
          <Link href="/doi-hinh" className="btn-ghost text-xs uppercase tracking-wider">
            <Swords className="h-4 w-4" />
            {t("Lineups","Đội hình gợi ý")}
            <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />
    <div className="mx-auto max-w-7xl space-y-5 px-4 pb-16 pt-6 sm:space-y-8 sm:px-6 lg:px-8">
      {/* 3 System Tabs with Official Logos (Liên Minh, Thiên Nhiên, Bộ Tộc) */}
      <div id="hero-filters" className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:gap-2.5">
        {orderedFactions.map((f) => {
          const count = ALL_HEROES.filter((h) => h.faction === f.id).length;
          const active = faction === f.id;
          return (
            <button
              key={f.id}
              aria-pressed={active}
              type="button"
              onClick={() => {
                history.replaceState(null, "", "/anh-hung");
                setFaction(f.id);
                setRoleFilter("all");
                setPosFilter("all");
                setDetailTab("skills");
              }}
              className={`flex flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2.5 font-display text-xs font-bold tracking-wide transition-all cursor-pointer active:scale-[0.97] sm:inline-flex sm:flex-row sm:gap-2.5 sm:rounded-full sm:px-5 sm:text-sm ${
                active ? `bg-night-3 text-ink frame-run frame-glow fr-${f.id} relative shadow-md` : "bg-night-2 text-ink-soft hover:bg-night-3 hover:text-gold-bright"
              }`}
            >
              <FactionLogo faction={f.id} size={22} />
              <span>{t(f.nameEn,f.nameVi)}</span>
              <span className="rounded-full bg-night-2 px-2 py-0.5 text-[10px] font-extrabold text-ink sm:text-[11px]">
                {count > 0 ? `${count} ${t("heroes","tướng")}` : "Sắp có"}
              </span>
            </button>
          );
        })}
      </div>

      <details>
        <summary className="cursor-pointer py-2 text-sm font-semibold text-gold-deep">
          {t("Faction traits and recommended lineup", "Đặc tính hệ và đội hình gợi ý")}
        </summary>
      <div className={`frame-run fr-${factionInfo.id} relative rounded-3xl bg-night-2 p-5 shadow-sm sm:p-7`}>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4 max-w-3xl">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-night-2 shadow-sm">
              <FactionLogo faction={factionInfo.id} size={36} />
            </span>
            <div>
              <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-xs font-bold uppercase tracking-wider ${factionInfo.badge}`}>
                {t(factionInfo.nameEn, factionInfo.nameVi)} · {t(factionInfo.mottoEn, factionInfo.mottoVi)}
              </span>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft sm:text-base">{t(factionInfo.descEn,factionInfo.descVi)}</p>
            </div>
          </div>

          {faction === "league" && (
            <div className="shrink-0 rounded-2xl bg-night-2 px-4 py-3 text-xs shadow-sm">
              <div className="font-bold text-ink">Đội hình Liên Minh chuẩn cuối game:</div>
              <div className="mt-1 text-ink-soft">
                Hàng Trước: <strong className="text-ink">Công Chúa Tường Vy · Thẩm Phán</strong>
              </div>
              <div className="text-ink-soft">
                Hàng Sau: <strong className="text-ink">Thánh Đồ · Giám Mục · Thợ Phép · Thi Nhân</strong>
              </div>
            </div>
          )}

          {faction === "nature" && (
            <div className="shrink-0 rounded-2xl bg-night-2 px-4 py-3 text-xs shadow-sm">
              <div className="font-bold text-ink">Đội hình Thiên Nhiên chuẩn cuối game:</div>
              <div className="mt-1 text-ink-soft">
                Hàng Trước: <strong className="text-ink">Hào Sĩ · Tam Thái Tử</strong>
              </div>
              <div className="text-ink-soft">
                Hàng Sau:{" "}
                <strong className="text-ink">Sứ Giả Thủy Triều · Yêu Tinh · Hồ Ly Sen Đào · Thiếu Nữ Rừng Xanh</strong>
              </div>
            </div>
          )}

          {faction === "horde" && (
            <div className="shrink-0 rounded-2xl bg-night-2 px-4 py-3 text-xs shadow-sm">
              <div className="font-bold text-ink">Đội hình Bộ Tộc chuẩn cuối game:</div>
              <div className="mt-1 text-ink-soft">
                Hàng Trước: <strong className="text-ink">Hoàng Tử Sa Mạc · Nhà Luyện Thú</strong>
              </div>
              <div className="text-ink-soft">
                Hàng Sau:{" "}
                <strong className="text-ink">Du Sĩ · Thánh Nữ Gió Bão · Phù Thủy · Linh Sư Hắc Ám (hoặc Thầy Đồng)</strong>
              </div>
            </div>
          )}
        </div>
      </div>

      </details>
      {factionHeroes.length === 0 ? (
        <div className="rounded-3xl bg-night-2 p-10 text-center shadow-sm">
          <div className="mx-auto mb-3 grid h-16 w-16 place-items-center rounded-2xl bg-rose-500/15">
            <FactionLogo faction={faction} size={40} />
          </div>
          <h2 className="font-display text-2xl font-bold text-ink">
            Danh sách Anh Hùng hệ {factionInfo.nameVi} đang được cập nhật
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-ink-soft">
            Hiện tại hệ <strong>Liên Minh (9 tướng)</strong> và <strong>Thiên Nhiên (11 tướng)</strong> đã sẵn sàng.
            Gửi thêm ảnh tướng hệ {factionInfo.nameVi} để bổ sung ngay nhé!
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setFaction("league")}
              className="btn-fantasy-gold text-xs uppercase tracking-wider"
            >
              Xem Hệ Liên Minh
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setFaction("nature")}
              className="btn-white text-xs uppercase tracking-wider"
            >
              Xem Hệ Thiên Nhiên
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Filters Bar */}
          <div className="filter-row flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4">
            <div className="flex min-w-0 flex-wrap items-center gap-1.5 sm:gap-2">
              <span className="w-full text-xs font-bold uppercase tracking-wider text-ink-soft sm:w-auto">{t("Role","Vai trò")}</span>
              {(
                [
                  { id: "all", label: t("All","Tất cả") },
                  { id: "tank", label: t("Tank","Tanker") },
                  { id: "damage", label: t("Damage","Dame") },
                  { id: "buff", label: t("Support","Buff · Hồi Máu") },
                ] as const
              ).map((r) => (
                <button
                  key={r.id}
                  type="button"
                  aria-pressed={roleFilter === r.id}
                  onClick={() => setRoleFilter(r.id)}
                  className={`min-h-10 rounded-xl px-2.5 py-2 text-xs font-bold transition cursor-pointer sm:px-3.5 sm:rounded-full ${
                    roleFilter === r.id
                      ? "bg-gold-bright text-night shadow-sm"
                      : "bg-night-3 text-ink-soft ring-1 ring-line hover:text-ink hover:ring-gold/50"
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>

            <div className="flex min-w-0 flex-wrap items-center gap-1.5 sm:gap-2">
              <span className="w-full text-xs font-bold uppercase tracking-wider text-ink-soft sm:w-auto">{t("Position","Vị trí")}</span>
              {(
                [
                  { id: "all", label: t("All","Tất cả") },
                  { id: "front", label: t("Front","Hàng Trước") },
                  { id: "back", label: t("Back","Hàng Sau") },
                ] as const
              ).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={posFilter === p.id}
                  onClick={() => setPosFilter(p.id)}
                  className={`min-h-10 rounded-xl px-2.5 py-2 text-xs font-bold transition cursor-pointer sm:px-3.5 sm:rounded-full ${
                    posFilter === p.id
                      ? "bg-gold-bright text-night shadow-sm"
                      : "bg-night-3 text-ink-soft ring-1 ring-line hover:text-ink hover:ring-gold/50"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Main 2-Column Interactive Layout */}
          <div className="grid items-start gap-8 lg:grid-cols-[1.05fr_1.15fr]">
            {/* LEFT: 3D TILT CHIBI HERO ROSTER GRID */}
            <div className="min-w-0 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-3.5">
              {filteredHeroes.map((hero, idx) => {
                const isSelected = selectedHero?.id === hero.id;
                const roleMeta = ROLE_META[hero.role];
                const rarityMeta = RARITY_META[hero.rarity];
                const glare =
                  hero.rarity === "mythic"
                    ? "rgba(255, 200, 96, 0.42)"
                    : "rgba(255, 232, 178, 0.32)";
                const groupStart = idx === 0 || filteredHeroes[idx - 1].rarity !== hero.rarity;
                const groupCount = filteredHeroes.filter((h) => h.rarity === hero.rarity).length;
                return (
                  <Fragment key={hero.id}>
                  {groupStart && (
                    <div className={`col-span-full flex items-center gap-3 ${idx > 0 ? "mt-4" : ""}`}>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.14em] shadow-sm ${
                          hero.rarity === "mythic"
                            ? "bg-gradient-to-b from-[#ef4444] to-[#b91c1c] text-white ring-1 ring-[#991b1b]"
                            : "bg-gradient-to-b from-[#ffe7a8] to-[#e9b54f] text-[#4a2f04] ring-1 ring-[#c99231]"
                        }`}
                      >
                        {rarityMeta.label}
                      </span>
                      <span className="text-xs font-semibold tabular-nums text-ink-soft">{groupCount} tướng</span>
                      <span aria-hidden className={`h-px flex-1 bg-gradient-to-r to-transparent ${hero.rarity === "mythic" ? "from-red-400/70" : "from-[#e3cfa4]"}`} />
                    </div>
                  )}
                  <Tilt3DCard
                    maxTilt={9}
                    glareColor={glare}
                    className={`roster-frame fr-${hero.faction} rounded-2xl`}
                  >
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleSelectHero(hero)}
                      className={`roster-card group flex h-full w-full flex-col items-center justify-between rounded-2xl p-2.5 text-center transition-all cursor-pointer ${
                        isSelected
                          ? "bg-night-3 shadow-[0_14px_32px_rgba(183,128,28,0.28),0_0_0_4px_rgba(226,179,90,0.18)] ring-2 ring-gold-bright"
                          : "bg-night-2 ring-1 ring-line hover:bg-night-3 hover:shadow-lg"
                      }`}
                    >
                      <div className="roster-portrait">
                        <HeroStage hero={hero} variant="portrait" />
                        {isSelected && <CheckCircle2 aria-label={t("Selected", "Đang chọn")} size={18} />}
                      </div>
                      <div className="mt-2.5 flex w-full flex-1 flex-col justify-between gap-1.5">
                        <div className="font-display line-clamp-2 min-h-[2.35rem] text-sm font-bold leading-tight text-ink">
                          {hero.name}
                        </div>
                        <div className="flex flex-wrap items-center justify-center gap-1">
                          <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${roleMeta.badgeCls}`}>
                            {roleMeta.label}
                          </span>
                          <span className="rounded-full bg-night-3 px-2 py-0.5 text-[10px] font-bold text-ink-soft">
                            {POSITION_META[hero.position].label}
                          </span>
                        </div>
                      </div>
                    </button>
                  </Tilt3DCard>
                  </Fragment>
                );
              })}

              {filteredHeroes.length === 0 && (
                <div className="col-span-full rounded-3xl bg-night-2 p-8 text-center text-sm font-semibold text-ink-soft">
                  {t(
                    "No heroes match your filters. Select All to view the full roster.",
                    'Không có Anh Hùng nào khớp bộ lọc. Hãy chọn "Tất cả" để xem đầy đủ danh sách.'
                  )}
                  <button className="btn-white mx-auto mt-4 block" onClick={() => {
                    setRoleFilter("all");
                    setPosFilter("all");
                  }}>{t("Reset filters","Đặt lại bộ lọc")}</button>
                </div>
              )}
            </div>

            {/* RIGHT: SELECTED HERO 3D PEDESTAL DETAIL SPOTLIGHT */}
            {selectedHero && (
              <div id="hero-detail-panel" className="min-w-0 scroll-mt-2 space-y-3 lg:sticky lg:top-24">
                <a href="#hero-filters" className="inline-flex items-center gap-2 py-2 text-sm font-semibold text-gold-deep lg:hidden">
                  ↑ {t("Back to roster","Về danh sách tướng")}
                </a>
                {/* Mobile Quick Avatar Switcher Strip (avoids scrolling all the way back up) */}
                <div className="roster-strip flex items-center gap-2 overflow-x-auto rounded-2xl bg-night-2 p-2 shadow-sm lg:hidden">
                  {filteredHeroes.map((h) => {
                    const active = h.id === selectedHero.id;
                    return (
                      <button
                        key={h.id}
                        type="button"
                        onClick={() => {
                          handleSelectHero(h);
                        }}
                        aria-label={h.name}
                        aria-pressed={active}
                        className={`flex shrink-0 items-center gap-1.5 rounded-xl p-1 pr-2.5 text-left transition cursor-pointer ${
                          active ? "bg-amber-400/15 ring-2 ring-[#d98d14]" : "bg-night-2"
                        }`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={heroThumb(h)}
                          alt=""
                          className="h-9 w-9 rounded-lg object-cover"
                        />
                        <span className="max-w-[84px] truncate text-[11px] font-bold text-ink">
                          {h.name}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedHero.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: reduced ? 0 : 0.22 }}
                    className="overflow-hidden rounded-3xl bg-night-2 shadow-[0_18px_46px_rgba(30,27,46,0.1)]"
                  >
                    <div className={`hero-profile fr-${selectedHero.faction}`}>
                      <HeroStage hero={selectedHero} variant="detail" />

                      <div className="relative z-10 min-w-0 space-y-3 text-center sm:text-left">
                        <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
                          <span className={`rounded-full px-3 py-0.5 text-xs font-extrabold ${RARITY_META[selectedHero.rarity].badgeCls}`}>
                            {RARITY_META[selectedHero.rarity].label}
                          </span>
                          <span className={`inline-flex items-center gap-1 rounded-full px-3 py-0.5 text-xs font-bold ${ROLE_META[selectedHero.role].badgeCls}`}>
                            {(() => {
                              const RIcon = ROLE_ICONS[selectedHero.role];
                              return <RIcon className="h-3.5 w-3.5" />;
                            })()}
                            {selectedHero.roleLabel}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-0.5 text-xs font-bold text-amber-100 backdrop-blur-sm">
                            <MapPin className="h-3.5 w-3.5 text-amber-300" />
                            {selectedHero.positionLabel}
                          </span>
                        </div>

                        <div>
                          <h2 className="font-display text-2xl xl:text-3xl font-black text-[#fff7e2] drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
                            {selectedHero.name}
                          </h2>
                          <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-amber-200">
                            <FactionLogo faction={selectedHero.faction} size={16} />
                            {selectedHero.enName} · {t("System", "Hệ")} {factionInfo.nameVi}
                          </p>
                        </div>

                        <p className="text-sm font-medium leading-relaxed text-white/88">{selectedHero.tagline}</p>

                        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-300/20 px-3 py-1 text-xs font-bold text-amber-200 ring-1 ring-amber-300/35">
                          <CheckCircle2 className="h-3.5 w-3.5 text-amber-300" />
                          {t("Rating", "Đánh giá")}: {selectedHero.priority}
                        </span>
                      </div>
                    </div>

                    {/* 3-Tab Sub-Navigation (fits 390px cleanly without clipping) */}
                    <div className="hero-tabs grid grid-cols-3 gap-1.5 bg-night p-2 sm:flex sm:px-5 sm:py-2.5">
                      {(
                        [
                          { id: "skills", label: t("Skills", "Kỹ Năng"), icon: Swords },
                          { id: "spirit", label: t("Heroic Spirit", "Linh Thể"), icon: Ghost },
                          { id: "exclusive", label: t("Exclusive Gear", "Độc Quyền"), icon: Gem },
                        ] as const
                      ).map((tab) => {
                        const TIcon = tab.icon;
                        const active = detailTab === tab.id;
                        return (
                          <button
                            key={tab.id}
                            aria-pressed={active}
                            type="button"
                            onClick={() => setDetailTab(tab.id)}
                            className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-bold transition cursor-pointer sm:px-3.5 ${
                              active
                                ? "bg-night-3 text-gold-deep shadow-sm"
                                : "text-ink-soft hover:bg-night-3 hover:text-ink"
                            }`}
                          >
                            <TIcon className="h-3.5 w-3.5 shrink-0" />
                            <span className="truncate">{tab.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Tab Body */}
                    <div key={detailTab} className="rise-in space-y-6 p-5 sm:p-7">
                      {detailTab === "skills" && (
                        <>
                          <div>
                            <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-gold-deep">
                              Tổng Quan Vai Trò
                            </h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-ink/90">{selectedHero.summary}</p>
                          </div>

                          <div>
                            <h3 className="font-display mb-3 text-sm font-extrabold uppercase tracking-wider text-gold-deep">
                              Kỹ Năng Chính
                            </h3>
                            <div className="space-y-2.5">
                              {selectedHero.skills.map((skill, i) => (
                                <div key={skill.name} style={{ animationDelay: `${i * 65}ms` }} className="rise-in rounded-2xl border border-line bg-night-2 p-4">
                                  <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="font-display text-base font-bold text-ink">{skill.name}</span>
                                    <span className="rounded-full bg-amber-400/15 px-2.5 py-0.5 text-[11px] font-bold text-gold-deep">
                                      {skill.type}
                                    </span>
                                  </div>
                                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{skill.desc}</p>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="grid gap-4 sm:grid-cols-2">
                            <div className="rounded-2xl bg-sky-500/10 p-4">
                              <div className="text-xs font-bold uppercase tracking-wider text-sky-300">
                                Bộ Trang Bị Đề Xuất
                              </div>
                              <div className="mt-1 text-sm font-semibold text-ink">
                                {selectedHero.recommendedGear}
                              </div>
                            </div>

                            <div className="rounded-2xl bg-amber-500/10 p-4">
                              <div className="text-xs font-bold uppercase tracking-wider text-gold-deep">
                                Đồng Đội Kết Hợp Tốt
                              </div>
                              <div className="mt-2 flex flex-wrap gap-1.5">
                                {selectedHero.synergyIds.map((sid) => {
                                  const mate = ALL_HEROES.find((h) => h.id === sid);
                                  if (!mate) return null;
                                  return (
                                    <button
                                      key={sid}
                                      type="button"
                                      onClick={() => {
                                        setRoleFilter("all");
                                        setPosFilter("all");
                                        handleSelectHero(mate);
                                      }}
                                      className="rounded-full bg-night-3 px-2.5 py-1 text-xs font-bold text-ink shadow-xs transition hover:bg-amber-400/15 cursor-pointer"
                                    >
                                      {mate.name}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                        </>
                      )}

                      {/* TAB 2: LINH THỂ (HEROIC SPIRIT) — Pre-designed ready to populate */}
                      {detailTab === "spirit" && (
                        <div className="space-y-5">
                          <div className="flex items-start justify-between gap-3 rounded-2xl bg-gradient-to-br from-purple-950/70 to-night-2 p-5">
                            <div className="space-y-1.5">
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-500/20 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-purple-200">
                                <Ghost className="h-3.5 w-3.5" />
                                Linh Thể · Heroic Spirit
                              </span>
                              <h3 className="font-display text-xl font-extrabold text-ink">
                                Linh Thể của {selectedHero.name}
                              </h3>
                              <p className="text-sm text-ink-soft">
                                {selectedHero.heroicSpirit?.effect ??
                                  "Khu vực hiển thị chỉ số cộng thêm, hiệu ứng Thức Tỉnh bằng Đá Thức Tỉnh và mốc nâng cấp Linh Thể (HS50 / HS100) của tướng."}
                              </p>
                            </div>
                            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-night-3 px-3 py-1 text-[11px] font-bold text-gold-deep shadow-xs">
                              <Clock className="h-3 w-3" />
                              Sắp bổ sung
                            </span>
                          </div>

                          <div className="grid gap-3 sm:grid-cols-2">
                            <div className="rounded-2xl bg-night-2 p-4">
                              <div className="text-xs font-bold uppercase tracking-wider text-gold-deep">
                                Mốc Linh Thể 50 (HS50)
                              </div>
                              <p className="mt-1 text-sm text-ink-soft">Đang chờ cập nhật số liệu chi tiết.</p>
                            </div>
                            <div className="rounded-2xl bg-night-2 p-4">
                              <div className="text-xs font-bold uppercase tracking-wider text-gold-deep">
                                Mốc Linh Thể 100 (HS100)
                              </div>
                              <p className="mt-1 text-sm text-ink-soft">Đang chờ cập nhật số liệu chi tiết.</p>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-3">
                            <Link href="/count/manhanhhung" className="btn-fantasy-gold text-xs uppercase tracking-wider">
                              <Star className="h-4 w-4" />
                              Tính Mảnh Tăng Sao
                            </Link>
                          </div>
                        </div>
                      )}

                      {/* TAB 3: TRANG BỊ ĐỘC QUYỀN (EXCLUSIVE GEAR) — Pre-designed ready to populate */}
                      {detailTab === "exclusive" && (
                        <div className="space-y-5">
                          <div className="flex items-start justify-between gap-3 rounded-2xl bg-night-2 p-5">
                            <div className="space-y-1.5">
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/15 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-gold-deep">
                                <Gem className="h-3.5 w-3.5" />
                                Trang Bị Độc Quyền · Exclusive Gear
                              </span>
                              <h3 className="font-display text-xl font-extrabold text-ink">
                                {selectedHero.exclusiveGear?.name ?? `Trang Bị Độc Quyền của ${selectedHero.name}`}
                              </h3>
                              <p className="text-sm text-ink-soft">
                                Nâng cấp bằng Mảnh Trang Bị Độc Quyền (Cấp 1–20) và Tăng Sao 1★–5★ bằng Lõi Sắt Tinh
                                Luyện để mở khóa kỹ năng cường hóa riêng của tướng.
                              </p>
                            </div>
                            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-night-3 px-3 py-1 text-[11px] font-bold text-gold-deep shadow-xs">
                              <Clock className="h-3 w-3" />
                              Sắp bổ sung
                            </span>
                          </div>

                          <div className="grid gap-3 sm:grid-cols-2">
                            {["Cấp 5", "Cấp 10", "Cấp 15", "Cấp 20"].map((lv) => (
                              <div key={lv} className="rounded-2xl bg-night-2 p-4">
                                <div className="text-xs font-bold uppercase tracking-wider text-gold-deep">
                                  Mốc {lv}
                                </div>
                                <p className="mt-1 text-sm text-ink-soft">Đang chờ cập nhật hiệu ứng chi tiết.</p>
                              </div>
                            ))}
                          </div>

                          <div className="flex flex-wrap gap-3">
                            <Link href="/count/manhtrangbidocquyen" className="btn-fantasy-gold text-xs uppercase tracking-wider">
                              <Gem className="h-4 w-4" />
                              Tính Mảnh & Lõi Sắt Độc Quyền
                            </Link>
                          </div>
                        </div>
                      )}

                      {/* Bottom Quick Links on Skills Tab */}
                      {detailTab === "skills" && (
                        <div className="flex flex-wrap gap-3 pt-1">
                          <Link href="/count/manhanhhung" className="btn-fantasy-gold text-xs uppercase tracking-wider">
                            <Star className="h-4 w-4" />
                            Tính Mảnh Tăng Sao
                          </Link>
                          <Link href="/count/manhtrangbidocquyen" className="btn-white text-xs uppercase tracking-wider">
                            <Gem className="h-4 w-4 text-gold" />
                            Tính Trang Bị Độc Quyền
                          </Link>
                        </div>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            )}
          </div>
        </>
      )}
    </div>
    </>
  );
}
