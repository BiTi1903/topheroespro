"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  Flame,
  Leaf,
  Compass,
  Castle,
  Swords,
  Users,
  Trophy,
  Sparkles,
  ExternalLink,
  ArrowRight,
  ScrollText,
  Crown,
  BookOpen,
} from "lucide-react";
import { FACTIONS, SITE } from "@/data/site";
import GearUpgradePlanner from "@/components/gear/GearUpgradePlanner";
import LatestGuides from "@/components/home/LatestGuides";
import { useLanguage } from "@/context/LanguageContext";

const PARTICLES = [
  { left: "8%", top: "24%", size: 5, delay: "0s", dur: "6.5s", color: "bg-gold" },
  { left: "18%", top: "68%", size: 4, delay: "1.2s", dur: "7.2s", color: "bg-emerald" },
  { left: "32%", top: "18%", size: 6, delay: "2.1s", dur: "8s", color: "bg-gold-soft" },
  { left: "48%", top: "76%", size: 4, delay: "0.7s", dur: "6.8s", color: "bg-sky-400" },
  { left: "64%", top: "28%", size: 5, delay: "1.8s", dur: "7.5s", color: "bg-gold" },
  { left: "78%", top: "62%", size: 6, delay: "0.4s", dur: "8.4s", color: "bg-amber-300" },
  { left: "89%", top: "22%", size: 4, delay: "2.6s", dur: "6.2s", color: "bg-emerald" },
];

const FACTION_ICONS = {
  league: Shield,
  horde: Flame,
  nature: Leaf,
};

const GAMEPLAY_PILLARS = [
  {
    id: "explore",
    icon: Compass,
    titleEn: "EXPLORE THE UNKNOWN",
    titleVi: "KHÁM PHÁ VÙNG ĐẤT BÍ ẨN",
    descEn: "Venture beyond the fog of war, defeat ancient monsters, and uncover hidden relics across a vast fantasy frontier.",
    descVi: "Tiến vào vùng sương mù bí ẩn, tiêu diệt Dị Quái và truy tìm Bí Bảo quý hiếm khắp lục địa.",
    accent: "from-sky-500/20 via-blue-950/40 to-stone border-sky-400/35",
    span: "md:col-span-2",
  },
  {
    id: "kingdom",
    icon: Castle,
    titleEn: "BUILD YOUR KINGDOM",
    titleVi: "XÂY DỰNG LÃNH ĐỊA",
    descEn: "Raise your Castle from LVL 1 to Brilliance 55, forge Lord Gear, and fortify your stronghold against sieges.",
    descVi: "Nâng cấp Pháo Đài lên Quang Huy 55, rèn Trang Bị Lãnh Chúa, mở Quân Trang và củng cố lãnh địa vững chắc.",
    accent: "from-amber-500/20 via-amber-950/40 to-stone border-amber-400/40",
    span: "md:col-span-1",
  },
  {
    id: "team",
    icon: Swords,
    titleEn: "ASSEMBLE YOUR TEAM",
    titleVi: "XÂY DỰNG ĐỘI HÌNH",
    descEn: "Recruit heroes from League, Horde, and Nature, unlock Exclusive Gear, and combine tactical faction synergies.",
    descVi: "Chiêu mộ Anh Hùng Liên Minh, Bộ Tộc, Thiên Nhiên, Thức Tỉnh Linh Thể và mở Trang Bị Độc Quyền.",
    accent: "from-purple-500/20 via-indigo-950/40 to-stone border-purple-400/35",
    span: "md:col-span-1",
  },
  {
    id: "alliance",
    icon: Users,
    titleEn: "FORGE ALLIANCES",
    titleVi: "THÀNH LẬP LIÊN MINH",
    descEn: "Unite with commanders worldwide to rally against world bosses, share reinforcements, and claim territory.",
    descVi: "Sát cánh cùng đồng minh công thành, tập kết Dị Quái thế giới và mở rộng lãnh thổ liên minh.",
    accent: "from-emerald-500/20 via-emerald-950/40 to-stone border-emerald-400/35",
    span: "md:col-span-1",
  },
  {
    id: "battlefield",
    icon: Trophy,
    titleEn: "DOMINATE THE BATTLEFIELD",
    titleVi: "CHINH PHỤC CHIẾN TRƯỜNG",
    descEn: "Lead your legions into cross-server KvK wars, Guild Arms Races, and high-stakes competitive sieges.",
    descVi: "Dẫn quân vào chiến tranh liên máy chủ KvK, Đua Vũ Trang Bang Hội và các trận công thành qua 5 mùa giải S1–S5.",
    accent: "from-rose-500/20 via-red-950/40 to-stone border-rose-400/35",
    span: "md:col-span-1",
  },
];

export default function HomePortal() {
  const { lang, t } = useLanguage();
  const [activeFactionId, setActiveFactionId] = useState<"league" | "horde" | "nature">("league");
  const activeFaction = FACTIONS.find((f) => f.id === activeFactionId) ?? FACTIONS[0];
  const ActiveFactionIcon = FACTION_ICONS[activeFaction.id];

  return (
    <div className="relative overflow-hidden">
      {/* =====================================================================
          1. CINEMATIC HERO BANNER (Full Viewport)
         ===================================================================== */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden pt-20">
        {/* Background Artwork */}
        <div className="pointer-events-none absolute inset-0">
          <img
            src="/images/art/hero-adventure.png"
            alt="Thế giới Top Heroes"
            className="h-full w-full object-cover object-center scale-[1.03]"
          />
          {/* Deep medieval vignette + warm atmospheric sunbeam */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#09080f]/95 via-[#0b0a14]/75 to-[#09080f]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-black/50" />
          <div
            className="absolute inset-0 opacity-60"
            style={{
              background:
                "radial-gradient(circle at 70% 25%, rgba(245, 197, 66, 0.25), transparent 55%)",
            }}
          />
        </div>

        {/* Floating Magic Dust Particles */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {PARTICLES.map((p, idx) => (
            <span
              key={idx}
              className={`absolute rounded-full blur-[1px] ${p.color}`}
              style={{
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.size,
                animation: `float-slow ${p.dur} ease-in-out ${p.delay} infinite`,
              }}
            />
          ))}
        </div>

        {/* Foreground Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <span className="chip mb-5">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              {t("TOP HEROES · STRATEGY RPG & UPGRADE PORTAL", "TOP HEROES · GAME CÔNG THÀNH & CẨM NANG VIỆT NAM")}
            </span>

            <h1 className="font-display text-4xl font-black leading-[1.16] tracking-wide text-gold-gradient sm:text-6xl lg:text-7xl">
              {t("YOUR LEGEND BEGINS HERE", "HUYỀN THOẠI BẮT ĐẦU TẠI ĐÂY")}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-parchment/90 sm:text-lg">
              {t(
                "Recruit legendary heroes, build your kingdom, forge powerful alliances, and embark on an epic adventure in the world of Top Heroes.",
                "Chiêu mộ Anh Hùng Huyền Thoại, xây dựng Pháo Đài, thành lập liên minh hùng mạnh và bắt đầu hành trình phiêu lưu chinh phục thế giới Top Heroes."
              )}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={SITE.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-fantasy-gold !px-7 !py-3.5 text-sm uppercase tracking-wider"
              >
                <span>{t("Play Now", "Chơi Ngay")}</span>
                <ExternalLink className="h-4 w-4" />
              </a>

              <Link href="/tra-cuu/trang-bi" className="btn-white !px-6 !py-3.5 text-sm uppercase tracking-wider">
                <Crown className="h-4 w-4 text-gold" />
                <span>{t("Upgrade Blueprint", "Bảng Nâng Cấp Trang Bị")}</span>
              </Link>

              <Link href="/tra-cuu/lau-dai" className="btn-white !px-5 !py-3.5 text-sm">
                <Castle className="h-4 w-4 text-sky-400" />
                <span>{t("Castle 21–55", "Pháo Đài 21–55")}</span>
              </Link>
            </div>

            {/* Verified Portal Links */}
            <div className="mt-8 flex flex-wrap items-center gap-4 text-xs font-semibold text-ink-soft">
              <span className="uppercase tracking-[0.18em] text-gold/80">
                {t("Official Portals:", "Cổng chính thức:")}
              </span>
              <a
                href={SITE.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-black/50 px-3 py-1.5 text-parchment transition hover:border-gold/60 hover:text-gold-soft"
              >
                topheroes.hhgame.vn
                <ExternalLink className="h-3 w-3 text-gold" />
              </a>
              <a
                href={SITE.topupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-black/50 px-3 py-1.5 text-parchment transition hover:border-gold/60 hover:text-gold-soft"
              >
                nap.hhgame.vn
                <ExternalLink className="h-3 w-3 text-gold" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          2. UPGRADE BLUEPRINT SHOWCASE ("Cái cần nâng -> Vật phẩm cần, số lượng")
         ===================================================================== */}
      <section id="upgrades" className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="chip mb-3">
              <ScrollText className="h-3.5 w-3.5 text-gold" />
              {t("Royal Forge · Upgrade Target -> Required Materials", "Xưởng Rèn · Cái Cần Nâng → Vật Phẩm Cần & Số Lượng")}
            </span>
            <h2 className="section-title text-gold-gradient">
              {t("GEAR & LORD UPGRADE PLANNER", "TRA CỨU VẬT PHẨM NÂNG CẤP")}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-ink-soft sm:text-base">
              {t(
                "Choose what you want to upgrade — Hero Gear, Star Promotion, Exclusive Gear, Lord Gear, or Sacred Codex — and instantly see every required material and exact quantity.",
                "Chọn cái cần nâng — Cường Hóa Trang Bị, Đột Phá Trang Bị, Trang Bị Độc Quyền, Trang Bị Lãnh Chúa hoặc Sách Thánh — để xem ngay từng vật phẩm cần và số lượng chuẩn."
              )}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Link href="/tra-cuu/trang-bi" className="btn-fantasy-gold !px-4 !py-2.5 text-xs uppercase tracking-wider">
              <BookOpen className="h-4 w-4" />
              {t("Open Full 5-Table Ledger", "Xem bảng chi tiết 5 mục")}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <GearUpgradePlanner initialTab="lord-gear" compact />
      </section>

      {/* =====================================================================
          3. DISCOVER THE WORLD
         ===================================================================== */}
      <section id="about" className="relative border-y border-gold/15 bg-[#100d19]/85 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:px-8">
          <div className="relative overflow-hidden rounded-2xl border border-gold/40 shadow-[0_20px_60px_rgba(0,0,0,0.65)]">
            <img
              src="/images/art/heroes-clash.png"
              alt="3 Hệ Anh Hùng Top Heroes"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-bold uppercase tracking-widest text-gold-soft">
              <span>{t("League · Horde · Nature", "Liên Minh · Bộ Tộc · Thiên Nhiên")}</span>
              <span>TOP HEROES</span>
            </div>
          </div>

          <div className="space-y-5">
            <span className="chip">
              <Compass className="h-3.5 w-3.5 text-gold" />
              {t("Discover the World", "Khám Phá Thế Giới")}
            </span>
            <h2 className="section-title text-gold-gradient">
              {t("A WORLD OF ENDLESS ADVENTURES", "THẾ GIỚI PHIÊU LƯU BẤT TẬN")}
            </h2>
            <p className="text-sm leading-relaxed text-parchment/85 sm:text-base">
              {t(
                "Step into a vibrant 3D fantasy realm where every march across the frontier brings ancient ruins, monstrous bosses, and hidden chests. Recruit distinct heroes, raise your fortress, and forge alliances that reshape the kingdom map.",
                "Bước vào thế giới Fantasy sống động nơi mỗi chuyến viễn chinh mở ra di tích cổ, Dị Quái hung hãn và Bí Bảo quý giá. Chiêu mộ Anh Hùng, nâng cấp Pháo Đài và cùng liên minh chinh phục bản đồ qua các mùa giải S1–S5."
              )}
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2">
              {[
                { labelEn: "Siege & Stronghold", labelVi: "Công Thành & Pháo Đài", subEn: "Castle 1 → Brilliance 55", subVi: "Pháo Đài 1 → Quang Huy 55" },
                { labelEn: "Tactical Formations", labelVi: "3 Hệ Anh Hùng", subEn: "League · Horde · Nature", subVi: "Liên Minh · Bộ Tộc · Thiên Nhiên" },
              ].map((item) => (
                <div key={item.labelEn} className="rounded-xl border border-gold/25 bg-black/35 p-4">
                  <div className="font-display text-sm font-bold text-gold-soft">
                    {lang === "vi" ? item.labelVi : item.labelEn}
                  </div>
                  <div className="mt-1 text-xs text-ink-soft">
                    {lang === "vi" ? item.subVi : item.subEn}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. INTERACTIVE FACTION SYSTEM (LEAGUE / HORDE / NATURE)
         ===================================================================== */}
      <section id="factions" className="relative py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <span className="chip mb-3">{t("Faction System", "Hệ thống phe phái")}</span>
            <h2 className="section-title text-gold-gradient">
              {t("CHOOSE YOUR BANNER", "CHỌN NGỌN CỜ CỦA BẠN")}
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-ink-soft sm:text-base">
              {t(
                "Select a faction to explore its realm, signature elemental aura, and combat identity.",
                "Chọn một phe phái để khám phá bối cảnh, hiệu ứng đặc trưng và bản sắc chiến đấu."
              )}
            </p>
          </div>

          {/* Interactive Switcher Pills */}
          <div className="mb-8 flex flex-wrap justify-center gap-3">
            {FACTIONS.map((f) => {
              const Icon = FACTION_ICONS[f.id];
              const isSelected = f.id === activeFactionId;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setActiveFactionId(f.id)}
                  className={`inline-flex items-center gap-2.5 rounded-xl border px-5 py-3 font-display text-sm font-bold tracking-wider transition-all cursor-pointer ${
                    isSelected
                      ? `${f.badge} scale-[1.03] shadow-[0_0_24px_rgba(0,0,0,0.5)]`
                      : "border-white/15 bg-stone/80 text-ink-soft hover:border-gold/40 hover:text-parchment"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{lang === "vi" ? f.nameVi : f.nameEn}</span>
                </button>
              );
            })}
          </div>

          {/* Dynamic Faction Stage */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFaction.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className={`relative overflow-hidden rounded-2xl border bg-gradient-to-br p-6 sm:p-10 ${activeFaction.gradient} ${activeFaction.border}`}
              style={{ boxShadow: `0 20px 60px -15px ${activeFaction.glow}` }}
            >
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full blur-3xl opacity-45"
                style={{ backgroundColor: activeFaction.color }}
              />

              <div className="relative z-10 grid items-center gap-8 md:grid-cols-[1.35fr_0.9fr]">
                <div>
                  <span className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-bold uppercase tracking-wider ${activeFaction.badge}`}>
                    <ActiveFactionIcon className="h-3.5 w-3.5" />
                    {lang === "vi" ? activeFaction.mottoVi : activeFaction.mottoEn}
                  </span>

                  <h3 className="font-display mt-4 text-4xl font-black tracking-wider text-parchment sm:text-5xl">
                    {lang === "vi" ? activeFaction.nameVi : activeFaction.nameEn}
                  </h3>

                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-parchment/90 sm:text-base">
                    {lang === "vi" ? activeFaction.descVi : activeFaction.descEn}
                  </p>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-white/10 bg-black/35 p-4">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-gold">
                        {t("Domain & Setting", "Bối cảnh")}
                      </div>
                      <div className="mt-1 text-sm font-semibold text-parchment">
                        {lang === "vi" ? activeFaction.settingVi : activeFaction.settingEn}
                      </div>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-black/35 p-4">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-gold">
                        {t("Elemental Aura", "Hiệu ứng đặc trưng")}
                      </div>
                      <div className="mt-1 text-sm font-semibold text-parchment">
                        {lang === "vi" ? activeFaction.effectVi : activeFaction.effectEn}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link href={`/anh-hung#${activeFaction.id}`} className="btn-white text-xs uppercase tracking-wider">
                      {t("Explore Faction Guide", "Xem chiến thuật phe")}
                      <ArrowRight className="h-3.5 w-3.5 text-gold" />
                    </Link>
                    <Link href="/count/manhanhhung" className="btn-fantasy-gold text-xs uppercase tracking-wider">
                      {t("Hero Shard Calculator", "Tính mảnh anh hùng")}
                    </Link>
                  </div>
                </div>

                {/* Emblem Crest Visual */}
                <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-black/35 p-8 text-center">
                  <div
                    className="grid h-28 w-28 place-items-center rounded-full border-2 shadow-2xl"
                    style={{
                      borderColor: activeFaction.color,
                      background: `radial-gradient(circle, ${activeFaction.glow} 0%, rgba(11,10,18,0.9) 75%)`,
                    }}
                  >
                    <ActiveFactionIcon className="h-14 w-14 text-parchment" />
                  </div>
                  <div className="font-display mt-5 text-xl font-bold tracking-widest text-gold-soft">
                    {activeFaction.nameEn}
                  </div>
                  <div className="mt-1 text-xs uppercase tracking-[0.2em] text-ink-soft">
                    {lang === "vi" ? activeFaction.nameVi : activeFaction.mottoEn}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* =====================================================================
          5. GAMEPLAY FEATURES (Asymmetric Fantasy Grid)
         ===================================================================== */}
      <section id="gameplay" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8">
          <span className="chip mb-3">{t("Gameplay Features", "Tính năng nổi bật")}</span>
          <h2 className="section-title text-gold-gradient">
            {t("MASTER EVERY FRONTIER", "LÀM CHỦ MỌI MẶT TRẬN")}
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {GAMEPLAY_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className={`relative overflow-hidden rounded-2xl border bg-gradient-to-br p-6 transition hover:-translate-y-1 hover:border-gold/60 ${item.accent} ${item.span}`}
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl border border-gold/40 bg-black/45 text-gold">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="font-display mt-5 text-xl font-extrabold tracking-wide text-parchment">
                  {lang === "vi" ? item.titleVi : item.titleEn}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {lang === "vi" ? item.descVi : item.descEn}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* =====================================================================
          6. NEWS & GUIDES (Live Firebase Guides)
         ===================================================================== */}
      <section id="news" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="chip mb-3">{t("News, Events & Guides", "Tin tức, Sự kiện & Cẩm nang")}</span>
            <h2 className="section-title text-gold-gradient">
              {t("LATEST CHRONICLES", "CẨM NANG & CẬP NHẬT MỚI")}
            </h2>
          </div>
          <Link href="/tra-cuu" className="btn-white text-xs uppercase tracking-wider">
            {t("View All Archives", "Xem kho tra cứu")}
            <ArrowRight className="h-3.5 w-3.5 text-gold" />
          </Link>
        </div>

        <LatestGuides />
      </section>

      {/* =====================================================================
          7. COMMUNITY & FINAL DOWNLOAD CTA ("THE NEXT LEGEND IS YOU")
         ===================================================================== */}
      <section id="community" className="mx-auto max-w-7xl px-4 pb-10 pt-10 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-gold/40 shadow-[0_24px_64px_rgba(0,0,0,0.65)]">
          <img
            src="/images/art/hero-adventure.png"
            alt="Top Heroes Adventure Call to Action"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b0914]/95 via-[#130f22]/85 to-[#0b0914]/90" />

          <div className="relative z-10 flex flex-col items-center px-6 py-16 text-center sm:px-12 sm:py-20">
            <span className="chip mb-4">
              <Users className="h-3.5 w-3.5 text-gold" />
              {t("STRONGER TOGETHER", "ĐOÀN KẾT TẠO SỨC MẠNH")}
            </span>
            <h2 className="font-display max-w-3xl text-3xl font-black tracking-wide text-gold-gradient sm:text-5xl">
              {t("THE NEXT LEGEND IS YOU", "HUYỀN THOẠI TIẾP THEO CHÍNH LÀ BẠN")}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-parchment/85 sm:text-base">
              {t(
                "Your heroes are waiting. Your kingdom awaits. Begin your adventure today.",
                "Các anh hùng đang chờ lệnh. Vương quốc đang chờ bạn xây dựng. Bắt đầu hành trình ngay hôm nay."
              )}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <a
                href={SITE.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-fantasy-gold !px-8 !py-3.5 text-sm uppercase tracking-wider"
              >
                <span>{t("Play Now", "Tải & Chơi ngay")}</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <Link href="/tra-cuu/trang-bi" className="btn-white !px-6 !py-3.5 text-sm uppercase tracking-wider">
                <Crown className="h-4 w-4 text-gold" />
                <span>{t("Open Gear Planner", "Mở bảng nâng cấp")}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
