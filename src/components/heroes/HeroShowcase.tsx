"use client";

import { useMemo, useState } from "react";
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
  Users,
  Ghost,
  Clock,
} from "lucide-react";
import { FACTIONS } from "@/data/site";
import FactionLogo from "@/components/ui/FactionLogo";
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

const ROLE_ICONS: Record<HeroRole, typeof Shield> = {
  tank: Shield,
  damage: Swords,
  buff: Sparkles,
  healer: Heart,
};

const SYSTEM_ORDER: HeroFactionId[] = ["league", "nature", "horde"];
type DetailTab = "skills" | "spirit" | "exclusive";

export default function HeroShowcase() {
  const [faction, setFaction] = useState<HeroFactionId>("league");
  const [roleFilter, setRoleFilter] = useState<HeroRole | "all">("all");
  const [posFilter, setPosFilter] = useState<HeroPosition | "all">("all");
  const [selectedId, setSelectedId] = useState<string>("thanh-do");
  const [detailTab, setDetailTab] = useState<DetailTab>("skills");

  const orderedFactions = SYSTEM_ORDER.map((id) => FACTIONS.find((f) => f.id === id)!).filter(Boolean);
  const factionInfo = FACTIONS.find((f) => f.id === faction) ?? FACTIONS[0];

  const factionHeroes = useMemo(() => ALL_HEROES.filter((h) => h.faction === faction), [faction]);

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
    setDetailTab("skills");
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
          Chọn hệ và ấn vào từng Anh Hùng để xem chi tiết vai trò (Tanker, Dame, Buff, Hồi Máu), vị trí hàng trước /
          hàng giữa / hàng sau, kỹ năng, Linh Thể và Trang Bị Độc Quyền.
        </p>
      </div>

      {/* 3 System Tabs with Official Logos (Liên Minh, Thiên Nhiên, Bộ Tộc) */}
      <div className="flex flex-wrap gap-2.5">
        {orderedFactions.map((f) => {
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
                setDetailTab("skills");
              }}
              className={`inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 font-display text-sm font-bold tracking-wide transition-all cursor-pointer ${
                active ? `${f.badge} shadow-md` : "bg-white/85 text-ink-soft hover:bg-white hover:text-[#1e1b2e]"
              }`}
            >
              <FactionLogo faction={f.id} size={22} />
              <span>{f.nameVi}</span>
              <span className="rounded-full bg-white/80 px-2 py-0.5 text-[11px] font-extrabold text-[#1e1b2e]">
                {count > 0 ? `${count} tướng` : "Sắp có"}
              </span>
            </button>
          );
        })}
      </div>

      {/* System Overview Banner */}
      <div className={`rounded-3xl bg-gradient-to-br p-6 shadow-sm sm:p-7 ${factionInfo.gradient}`}>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4 max-w-3xl">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/90 shadow-sm">
              <FactionLogo faction={factionInfo.id} size={36} />
            </span>
            <div>
              <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-xs font-bold uppercase tracking-wider ${factionInfo.badge}`}>
                Hệ {factionInfo.nameVi} · {factionInfo.mottoVi}
              </span>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft sm:text-base">{factionInfo.descVi}</p>
            </div>
          </div>

          {faction === "league" && (
            <div className="shrink-0 rounded-2xl bg-white/85 px-4 py-3 text-xs shadow-sm">
              <div className="font-bold text-[#1e1b2e]">Đội hình Liên Minh chuẩn cuối game:</div>
              <div className="mt-1 text-ink-soft">
                Hàng Trước: <strong className="text-[#1e1b2e]">Công Chúa Tường Vy · Thẩm Phán</strong>
              </div>
              <div className="text-ink-soft">
                Hàng Giữa / Sau: <strong className="text-[#1e1b2e]">Thánh Đồ · Giám Mục · Thợ Phép · Thi Nhân</strong>
              </div>
            </div>
          )}

          {faction === "nature" && (
            <div className="shrink-0 rounded-2xl bg-white/85 px-4 py-3 text-xs shadow-sm">
              <div className="font-bold text-[#1e1b2e]">Đội hình Thiên Nhiên chuẩn cuối game:</div>
              <div className="mt-1 text-ink-soft">
                Hàng Trước: <strong className="text-[#1e1b2e]">Hào Sĩ · Tam Thái Tử</strong>
              </div>
              <div className="text-ink-soft">
                Hàng Giữa / Sau:{" "}
                <strong className="text-[#1e1b2e]">Sứ Giả Thủy Triều · Yêu Tinh · Hồ Ly Sen Đào · Thiếu Nữ Rừng Xanh</strong>
              </div>
            </div>
          )}

          {faction === "horde" && (
            <div className="shrink-0 rounded-2xl bg-white/85 px-4 py-3 text-xs shadow-sm">
              <div className="font-bold text-[#1e1b2e]">Đội hình Bộ Tộc chuẩn cuối game:</div>
              <div className="mt-1 text-ink-soft">
                Hàng Trước: <strong className="text-[#1e1b2e]">Hoàng Tử Sa Mạc · Nhà Luyện Thú</strong>
              </div>
              <div className="text-ink-soft">
                Hàng Giữa / Sau:{" "}
                <strong className="text-[#1e1b2e]">Du Sĩ · Thánh Nữ Gió Bão · Phù Thủy · Linh Sư Hắc Ám (hoặc Thầy Đồng)</strong>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Empty State for Horde (coming next) */}
      {factionHeroes.length === 0 ? (
        <div className="rounded-3xl bg-white/85 p-10 text-center shadow-sm">
          <div className="mx-auto mb-3 grid h-16 w-16 place-items-center rounded-2xl bg-rose-50">
            <FactionLogo faction={faction} size={40} />
          </div>
          <h2 className="font-display text-2xl font-bold text-[#1e1b2e]">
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

          {/* Main 2-Column Interactive Layout */}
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
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                      <span
                        className={`absolute left-2 top-2 rounded-full px-2 py-0.5 text-[10px] font-extrabold shadow-xs ${rarityMeta.badgeCls}`}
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
                  Không có Anh Hùng nào khớp bộ lọc. Hãy chọn &quot;Tất cả&quot; để xem đầy đủ danh sách.
                </div>
              )}
            </div>

            {/* RIGHT: SELECTED HERO DETAIL SPOTLIGHT (with Kỹ Năng / Linh Thể / Trang Bị Độc Quyền tabs) */}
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
                    {/* Top Spotlight Stage */}
                    <div className={`grid items-center gap-6 bg-gradient-to-br p-6 sm:grid-cols-[190px_1fr] sm:p-7 ${factionInfo.gradient}`}>
                      <div className="mx-auto w-44 sm:w-full">
                        <div className="overflow-hidden rounded-3xl bg-[#faf6ee] p-1.5 shadow-inner">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={selectedHero.image}
                            alt={selectedHero.name}
                            className="animate-bob aspect-square w-full rounded-2xl object-cover"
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
                          <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#9c5f08]">
                            <FactionLogo faction={selectedHero.faction} size={16} />
                            {selectedHero.enName} · Hệ {factionInfo.nameVi}
                          </p>
                        </div>

                        <p className="text-sm font-medium leading-relaxed text-ink-soft">{selectedHero.tagline}</p>

                        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100/90 px-3 py-1 text-xs font-bold text-[#8f5306]">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Đánh giá: {selectedHero.priority}
                        </span>
                      </div>
                    </div>

                    {/* 3-Tab Sub-Navigation inside Hero Detail: Kỹ Năng / Linh Thể / Trang Bị Độc Quyền */}
                    <div className="flex gap-1.5 overflow-x-auto bg-[#f6efe2] px-5 py-2.5">
                      {(
                        [
                          { id: "skills", label: "Kỹ Năng & Vai Trò", icon: Swords },
                          { id: "spirit", label: "Linh Thể", icon: Ghost },
                          { id: "exclusive", label: "Trang Bị Độc Quyền", icon: Gem },
                        ] as const
                      ).map((t) => {
                        const TIcon = t.icon;
                        const active = detailTab === t.id;
                        return (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => setDetailTab(t.id)}
                            className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                              active
                                ? "bg-white text-[#8f5306] shadow-sm"
                                : "text-ink-soft hover:bg-white/60 hover:text-[#1e1b2e]"
                            }`}
                          >
                            <TIcon className="h-3.5 w-3.5" />
                            <span>{t.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Tab Body */}
                    <div className="space-y-6 p-6 sm:p-7">
                      {detailTab === "skills" && (
                        <>
                          <div>
                            <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-[#9c5f08]">
                              Tổng Quan Vai Trò
                            </h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-[#1e1b2e]/90">{selectedHero.summary}</p>
                          </div>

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
                        </>
                      )}

                      {/* TAB 2: LINH THỂ (HEROIC SPIRIT) — Pre-designed ready to populate */}
                      {detailTab === "spirit" && (
                        <div className="space-y-5">
                          <div className="flex items-start justify-between gap-3 rounded-2xl bg-gradient-to-br from-purple-50 to-indigo-50/70 p-5">
                            <div className="space-y-1.5">
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-purple-800">
                                <Ghost className="h-3.5 w-3.5" />
                                Linh Thể · Heroic Spirit
                              </span>
                              <h3 className="font-display text-xl font-extrabold text-[#1e1b2e]">
                                Linh Thể của {selectedHero.name}
                              </h3>
                              <p className="text-sm text-ink-soft">
                                {selectedHero.heroicSpirit?.effect ??
                                  "Khu vực hiển thị chỉ số cộng thêm, hiệu ứng Thức Tỉnh bằng Đá Thức Tỉnh và mốc nâng cấp Linh Thể (HS50 / HS100) của tướng."}
                              </p>
                            </div>
                            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#9c5f08] shadow-xs">
                              <Clock className="h-3 w-3" />
                              Sắp bổ sung
                            </span>
                          </div>

                          <div className="grid gap-3 sm:grid-cols-2">
                            <div className="rounded-2xl bg-[#faf6ee] p-4">
                              <div className="text-xs font-bold uppercase tracking-wider text-[#9c5f08]">
                                Mốc Linh Thể 50 (HS50)
                              </div>
                              <p className="mt-1 text-sm text-ink-soft">Đang chờ cập nhật số liệu chi tiết.</p>
                            </div>
                            <div className="rounded-2xl bg-[#faf6ee] p-4">
                              <div className="text-xs font-bold uppercase tracking-wider text-[#9c5f08]">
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
                          <div className="flex items-start justify-between gap-3 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50/70 p-5">
                            <div className="space-y-1.5">
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#8f5306]">
                                <Gem className="h-3.5 w-3.5" />
                                Trang Bị Độc Quyền · Exclusive Gear
                              </span>
                              <h3 className="font-display text-xl font-extrabold text-[#1e1b2e]">
                                {selectedHero.exclusiveGear?.name ?? `Trang Bị Độc Quyền của ${selectedHero.name}`}
                              </h3>
                              <p className="text-sm text-ink-soft">
                                Nâng cấp bằng Mảnh Trang Bị Độc Quyền (Cấp 1–20) và Tăng Sao 1★–5★ bằng Lõi Sắt Tinh
                                Luyện để mở khóa kỹ năng cường hóa riêng của tướng.
                              </p>
                            </div>
                            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#9c5f08] shadow-xs">
                              <Clock className="h-3 w-3" />
                              Sắp bổ sung
                            </span>
                          </div>

                          <div className="grid gap-3 sm:grid-cols-2">
                            {["Cấp 5", "Cấp 10", "Cấp 15", "Cấp 20"].map((lv) => (
                              <div key={lv} className="rounded-2xl bg-[#faf6ee] p-4">
                                <div className="text-xs font-bold uppercase tracking-wider text-[#9c5f08]">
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
                            <Gem className="h-4 w-4 text-[#c98212]" />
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
  );
}
