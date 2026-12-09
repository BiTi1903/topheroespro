"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  Flame,
  Leaf,
  Swords,
  Sparkles,
  Heart,
  MapPin,
  Star,
  Gem,
  CheckCircle2,
  ArrowRight,
  Users,
} from "lucide-react";
import { FACTIONS } from "@/data/site";
import {
  ALL_HEROES,
  ROLE_META,
  POSITION_META,
  RARITY_META,
  type HeroFactionId,
  type HeroRole,
  type HeroPosition,
  type HeroProfile,
} from "@/data/heroes";

const FACTION_ICONS = {
  league: Shield,
  horde: Flame,
  nature: Leaf,
};

const ROLE_ICONS: Record<HeroRole, typeof Shield> = {
  tank: Shield,
  damage: Swords,
  buff: Sparkles,
  healer: Heart,
};

export default function HeroShowcase() {
  const [faction, setFaction] = useState<HeroFactionId>("league");
  const [roleFilter, setRoleFilter] = useState<HeroRole | "all">("all");
  const [posFilter, setPosFilter] = useState<HeroPosition | "all">("all");
  const [selectedId, setSelectedId] = useState<string>("thanh-do");

  const factionInfo = FACTIONS.find((f) => f.id === faction) ?? FACTIONS[0];

  const factionHeroes = useMemo(
    () => ALL_HEROES.filter((h) => h.faction === faction),
    [faction]
  );

  const filteredHeroes = useMemo(
    () =>
      factionHeroes.filter((h) => {
        const matchRole = roleFilter === "all" || h.role === roleFilter;
        const matchPos = posFilter === "all" || h.position === posFilter;
        return matchRole && matchPos;
      }),
    [factionHeroes, roleFilter, posFilter]
  );

  const selectedHero: HeroProfile | undefined = useMemo(() => {
    const found = filteredHeroes.find((h) => h.id === selectedId);
    return found ?? filteredHeroes[0] ?? factionHeroes[0];
  }, [filteredHeroes, factionHeroes, selectedId]);

  const handleSelectHero = (hero: HeroProfile) => {
    setSelectedId(hero.id);
    const el = document.getElementById("hero-detail-panel");
    if (el && window.innerWidth < 1024) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      {/* Page Title */}
      <div>
        <span className="chip mb-3">
          <Users className="h-3.5 w-3.5 text-[#c98212]" />
          Bách Khoa Anh Hùng Theo Hệ
        </span>
        <h1 className="font-display text-3xl font-extrabold text-gold-gradient sm:text-5xl">
          GIỚI THIỆU ANH HÙNG TOP HEROES
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-soft sm:text-base">
          Chọn hệ và ấn vào từng mô hình Chibi Anh Hùng để xem chi tiết vai trò (Tanker, Dame, Buff, Hồi Máu), vị trí
          hàng trước / hàng giữa / hàng sau, kỹ năng và bộ trang bị đề xuất.
        </p>
      </div>

      {/* 3 System Tabs */}
      <div className="flex flex-wrap gap-2.5">
        {FACTIONS.map((f) => {
          const Icon = FACTION_ICONS[f.id];
          const count = ALL_HEROES.filter((h) => h.faction === f.id).length;
          const active = faction === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                setFaction(f.id);
                setRoleFilter("all");
                setPosFilter("all");
              }}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-display text-sm font-bold tracking-wide transition-all cursor-pointer ${
                active ? `${f.badge} shadow-md` : "bg-white/85 text-ink-soft hover:bg-white hover:text-[#1e1b2e]"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{f.nameVi}</span>
              <span className="rounded-full bg-white/75 px-2 py-0.5 text-[11px] font-extrabold text-[#1e1b2e]">
                {count > 0 ? `${count} tướng` : "Sắp có"}
              </span>
            </button>
          );
        })}
      </div>

      {/* System Overview Banner */}
      <div className={`rounded-3xl bg-gradient-to-br p-6 shadow-sm sm:p-7 ${factionInfo.gradient}`}>
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="max-w-3xl">
            <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-xs font-bold uppercase tracking-wider ${factionInfo.badge}`}>
              Hệ {factionInfo.nameVi} · {factionInfo.mottoVi}
            </span>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft sm:text-base">{factionInfo.descVi}</p>
          </div>
          {faction === "league" && (
            <div className="shrink-0 rounded-2xl bg-white/80 px-4 py-3 text-xs shadow-sm">
              <div className="font-bold text-[#1e1b2e]">Đội hình Liên Minh chuẩn cuối game:</div>
              <div className="mt-1 text-ink-soft">
                Hàng Trước: <strong className="text-[#1e1b2e]">Công Chúa Tường Vy · Thẩm Phán</strong>
              </div>
              <div className="text-ink-soft">
                Hàng Giữa / Sau: <strong className="text-[#1e1b2e]">Thánh Đồ · Giám Mục · Thợ Phép · Thi Nhân / Tu Nữ</strong>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Empty State for Horde / Nature (coming next) */}
      {factionHeroes.length === 0 ? (
        <div className="rounded-3xl bg-white/85 p-10 text-center shadow-sm">
          <h2 className="font-display text-2xl font-bold text-[#1e1b2e]">
            Danh sách Anh Hùng hệ {factionInfo.nameVi} đang được cập nhật
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-ink-soft">
            Hiện tại hệ <strong>Liên Minh</strong> đã hoàn thiện đầy đủ 9 mô hình Chibi và thông tin chi tiết. Bạn có
            thể chuyển sang tab Liên Minh để xem trước hoặc gửi thêm ảnh tướng hệ {factionInfo.nameVi} để bổ sung!
          </p>
          <button
            type="button"
            onClick={() => setFaction("league")}
            className="btn-fantasy-gold mt-5 text-xs uppercase tracking-wider"
          >
            Xem 9 Anh Hùng Liên Minh
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : (
        <>
          {/* Filters Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-ink-soft">Vai trò:</span>
              {(
                [
                  { id: "all", label: "Tất cả" },
                  { id: "tank", label: "Tanker" },
                  { id: "damage", label: "Dame" },
                  { id: "buff", label: "Buff" },
                  { id: "healer", label: "Hồi Máu" },
                ] as const
              ).map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRoleFilter(r.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                    roleFilter === r.id
                      ? "bg-amber-200/90 text-[#7c4704] shadow-sm"
                      : "bg-[#f4ede0] text-ink-soft hover:bg-amber-100/70 hover:text-[#1e1b2e]"
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-ink-soft">Vị trí:</span>
              {(
                [
                  { id: "all", label: "Tất cả" },
                  { id: "front", label: "Hàng Trước" },
                  { id: "mid", label: "Hàng Giữa" },
                  { id: "back", label: "Hàng Sau" },
                ] as const
              ).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPosFilter(p.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                    posFilter === p.id
                      ? "bg-blue-100 text-blue-800 shadow-sm"
                      : "bg-[#f4ede0] text-ink-soft hover:bg-blue-50 hover:text-[#1e1b2e]"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Main 2-Column Interactive Layout: Chibi Roster Grid + Selected Hero Detail */}
          <div className="grid items-start gap-8 lg:grid-cols-[1.05fr_1.15fr]">
            {/* LEFT: CHIBI HERO ROSTER GRID */}
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3">
              {filteredHeroes.map((hero) => {
                const isSelected = selectedHero?.id === hero.id;
                const roleMeta = ROLE_META[hero.role];
                const rarityMeta = RARITY_META[hero.rarity];
                return (
                  <button
                    key={hero.id}
                    type="button"
                    onClick={() => handleSelectHero(hero)}
                    className={`group flex flex-col items-center rounded-3xl p-3.5 text-center transition-all cursor-pointer ${
                      isSelected
                        ? "bg-gradient-to-b from-amber-100/95 to-white shadow-[0_12px_30px_rgba(201,130,18,0.2)] ring-2 ring-[#d98d14]"
                        : "bg-white/85 shadow-sm hover:-translate-y-1 hover:bg-white hover:shadow-md"
                    }`}
                  >
                    <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#faf6ee]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={hero.image}
                        alt={hero.name}
                        loading="eager"
                        className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                      />
                      <span
                        className={`absolute left-2 top-2 rounded-full px-2 py-0.5 text-[10px] font-extrabold ${rarityMeta.badgeCls}`}
                      >
                        {rarityMeta.label}
                      </span>
                    </div>

                    <div className="mt-3 w-full">
                      <div className="font-display truncate text-sm font-extrabold text-[#1e1b2e] sm:text-base">
                        {hero.name}
                      </div>
                      <div className="mt-1 flex flex-wrap items-center justify-center gap-1">
                        <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${roleMeta.badgeCls}`}>
                          {roleMeta.label}
                        </span>
                        <span className="rounded-full bg-[#f4ede0] px-2 py-0.5 text-[10px] font-bold text-ink-soft">
                          {POSITION_META[hero.position].label}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}

              {filteredHeroes.length === 0 && (
                <div className="col-span-full rounded-3xl bg-white/80 p-8 text-center text-sm font-semibold text-ink-soft">
                  Không có Anh Hùng nào khớp bộ lọc. Hãy chọn &quot;Tất cả&quot; để xem đầy đủ 9 tướng Liên Minh.
                </div>
              )}
            </div>

            {/* RIGHT: SELECTED HERO DETAIL SPOTLIGHT */}
            {selectedHero && (
              <div id="hero-detail-panel" className="scroll-mt-28 lg:sticky lg:top-24">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedHero.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22 }}
                    className="overflow-hidden rounded-3xl bg-white/92 shadow-[0_14px_42px_rgba(30,27,46,0.08)]"
                  >
                    {/* Top Spotlight Stage with Chibi Model */}
                    <div className="grid items-center gap-6 bg-gradient-to-br from-[#faf6ee] via-amber-50/70 to-blue-50/60 p-6 sm:grid-cols-[200px_1fr] sm:p-7">
                      <div className="mx-auto w-44 sm:w-full">
                        <div className="overflow-hidden rounded-3xl bg-[#faf6ee] p-2 shadow-inner">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={selectedHero.image}
                            alt={selectedHero.name}
                            className="animate-bob aspect-square w-full object-contain"
                          />
                        </div>
                      </div>

                      <div className="space-y-3 text-center sm:text-left">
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
                          <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-0.5 text-xs font-bold text-[#1e1b2e] shadow-xs">
                            <MapPin className="h-3.5 w-3.5 text-[#c98212]" />
                            {selectedHero.positionLabel}
                          </span>
                        </div>

                        <div>
                          <h2 className="font-display text-3xl font-black text-[#1e1b2e]">{selectedHero.name}</h2>
                          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9c5f08]">
                            {selectedHero.enName} · Hệ Liên Minh
                          </p>
                        </div>

                        <p className="text-sm font-medium leading-relaxed text-ink-soft">{selectedHero.tagline}</p>

                        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100/90 px-3 py-1 text-xs font-bold text-[#8f5306]">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Đánh giá: {selectedHero.priority}
                        </span>
                      </div>
                    </div>

                    {/* Detailed Info & Skills */}
                    <div className="space-y-6 p-6 sm:p-7">
                      <div>
                        <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-[#9c5f08]">
                          Tổng Quan Vai Trò
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#1e1b2e]/90">{selectedHero.summary}</p>
                      </div>

                      {/* Skills */}
                      <div>
                        <h3 className="font-display mb-3 text-sm font-extrabold uppercase tracking-wider text-[#9c5f08]">
                          Kỹ Năng Chính
                        </h3>
                        <div className="space-y-2.5">
                          {selectedHero.skills.map((skill) => (
                            <div key={skill.name} className="rounded-2xl bg-[#faf6ee] p-4">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="font-display text-base font-bold text-[#1e1b2e]">{skill.name}</span>
                                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-[#8f5306]">
                                  {skill.type}
                                </span>
                              </div>
                              <p className="mt-1 text-sm leading-relaxed text-ink-soft">{skill.desc}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Recommended Gear + Synergy Teammates */}
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="rounded-2xl bg-sky-50/75 p-4">
                          <div className="text-xs font-bold uppercase tracking-wider text-sky-800">
                            Bộ Trang Bị Đề Xuất
                          </div>
                          <div className="mt-1 text-sm font-semibold text-[#1e1b2e]">
                            {selectedHero.recommendedGear}
                          </div>
                        </div>

                        <div className="rounded-2xl bg-amber-50/75 p-4">
                          <div className="text-xs font-bold uppercase tracking-wider text-[#9c5f08]">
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
                                    setSelectedId(mate.id);
                                  }}
                                  className="rounded-full bg-white px-2.5 py-1 text-xs font-bold text-[#1e1b2e] shadow-xs transition hover:bg-amber-100 cursor-pointer"
                                >
                                  {mate.name}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      {/* Quick links to calculators */}
                      <div className="flex flex-wrap gap-3 pt-1">
                        <Link href="/count/manhanhhung" className="btn-fantasy-gold text-xs uppercase tracking-wider">
                          <Star className="h-4 w-4" />
                          Tính Mảnh Tăng Sao
                        </Link>
                        <Link href="/count/manhtrangbidocquyen" className="btn-white text-xs uppercase tracking-wider">
                          <Gem className="h-4 w-4 text-[#c98212]" />
                          Tính Trang Bị Độc Quyền
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
