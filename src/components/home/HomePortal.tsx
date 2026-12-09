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
    tint: "bg-sky-50/85",
    iconTint: "bg-sky-100 text-sky-700",
    span: "md:col-span-2",
  },
  {
    id: "kingdom",
    icon: Castle,
    titleEn: "BUILD YOUR KINGDOM",
    titleVi: "XÂY DỰNG LÃNH ĐỊA",
    descEn: "Raise your Castle from LVL 1 to Brilliance 55, forge Lord Gear, and fortify your stronghold against sieges.",
    descVi: "Nâng cấp Pháo Đài lên Quang Huy 55, rèn Trang Bị Lãnh Chúa, mở Quân Trang và củng cố lãnh địa vững chắc.",
    tint: "bg-amber-50/85",
    iconTint: "bg-amber-100 text-amber-800",
    span: "md:col-span-1",
  },
  {
    id: "team",
    icon: Swords,
    titleEn: "ASSEMBLE YOUR TEAM",
    titleVi: "XÂY DỰNG ĐỘI HÌNH",
    descEn: "Recruit heroes from League, Horde, and Nature, unlock Exclusive Gear, and combine tactical faction synergies.",
    descVi: "Chiêu mộ Anh Hùng Liên Minh, Bộ Tộc, Thiên Nhiên, Thức Tỉnh Linh Thể và mở Trang Bị Độc Quyền.",
    tint: "bg-purple-50/85",
    iconTint: "bg-purple-100 text-purple-700",
    span: "md:col-span-1",
  },
  {
    id: "alliance",
    icon: Users,
    titleEn: "FORGE ALLIANCES",
    titleVi: "THÀNH LẬP LIÊN MINH",
    descEn: "Unite with commanders worldwide to rally against world bosses, share reinforcements, and claim territory.",
    descVi: "Sát cánh cùng đồng minh công thành, tập kết Dị Quái thế giới và mở rộng lãnh thổ liên minh.",
    tint: "bg-emerald-50/85",
    iconTint: "bg-emerald-100 text-emerald-700",
    span: "md:col-span-1",
  },
  {
    id: "battlefield",
    icon: Trophy,
    titleEn: "DOMINATE THE BATTLEFIELD",
    titleVi: "CHINH PHỤC CHIẾN TRƯỜNG",
    descEn: "Lead your legions into cross-server KvK wars, Guild Arms Races, and high-stakes competitive sieges.",
    descVi: "Dẫn quân vào chiến tranh liên máy chủ KvK, Đua Vũ Trang Bang Hội và các trận công thành qua 5 mùa giải S1–S5.",
    tint: "bg-rose-50/85",
    iconTint: "bg-rose-100 text-rose-700",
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
          1. SUNLIT HERO BANNER
         ===================================================================== */}
      <section className="relative flex min-h-[86vh] items-center overflow-hidden pt-20">
        {/* Background Artwork — cropped slightly to hide corner watermark & stronger mobile scrim */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src="/images/art/hero-adventure.png"
            alt="Thế giới Top Heroes"
            className="h-full w-full scale-[1.09] object-cover object-[35%_center]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1b152c]/92 via-[#1b152c]/70 to-[#1b152c]/25 sm:via-[#1b152c]/52 sm:to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#faf6ee] via-[#faf6ee]/60 to-transparent" />
        </div>

        {/* Foreground Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <span className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-200 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              {t("TOP HEROES · STRATEGY RPG & UPGRADE PORTAL", "TOP HEROES · GAME CÔNG THÀNH & CẨM NANG VIỆT NAM")}
            </span>

            <h1 className="font-display text-4xl font-black leading-[1.16] tracking-wide text-hero-gold drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)] sm:text-6xl lg:text-7xl">
              {t("YOUR LEGEND BEGINS HERE", "HUYỀN THOẠI BẮT ĐẦU TẠI ĐÂY")}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/92 drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)] sm:text-lg">
              {t(
                "Recruit legendary heroes, build your kingdom, forge powerful alliances, and embark on an epic adventure in the world of Top Heroes.",
                "Chiêu mộ Anh Hùng Huyền Thoại, xây dựng Pháo Đài, thành lập liên minh hùng mạnh và bắt đầu hành trình phiêu lưu chinh phục thế giới Top Heroes."
              )}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={SITE.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-fantasy-gold !px-7 !py-3.5 text-sm uppercase tracking-wider"
              >
                <span>{t("Play Now", "Chơi Ngay")}</span>
                <ExternalLink className="h-4 w-4" />
              </a>

              <Link
                href="/tra-cuu/trang-bi"
                className="inline-flex items-center gap-2 rounded-xl bg-white/92 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-[#1e1b2e] shadow-md backdrop-blur transition hover:bg-white"
              >
                <Crown className="h-4 w-4 text-[#c98212]" />
                <span>{t("Upgrade Blueprint", "Bảng Nâng Cấp Trang Bị")}</span>
              </Link>

              <Link
                href="/tra-cuu/lau-dai"
                className="inline-flex items-center gap-2 rounded-xl bg-white/20 px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-white backdrop-blur-md transition hover:bg-white/30"
              >
                <Castle className="h-4 w-4 text-amber-200" />
                <span>{t("Castle 21–55", "Pháo Đài 21–55")}</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          2. UPGRADE BLUEPRINT SHOWCASE ("Cái cần nâng -> Vật phẩm cần, số lượng")
         ===================================================================== */}
      <section id="upgrades" className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="chip mb-3">
              <ScrollText className="h-3.5 w-3.5 text-[#c98212]" />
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

          <Link href="/tra-cuu/trang-bi" className="btn-fantasy-gold !px-5 !py-2.5 text-xs uppercase tracking-wider">
            <BookOpen className="h-4 w-4" />
            {t("Open Full 5-Table Ledger", "Xem bảng chi tiết 5 mục")}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <GearUpgradePlanner initialTab="lord-gear" compact />
      </section>

      {/* =====================================================================
          3. DISCOVER THE WORLD (Open, unboxed editorial flow)
         ===================================================================== */}
      <section id="about" className="relative py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:px-8">
          <div className="relative overflow-hidden rounded-3xl shadow-[0_20px_50px_rgba(30,27,46,0.14)]">
            <img
              src="/images/art/heroes-clash.png"
              alt="3 Hệ Anh Hùng Top Heroes"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs font-bold uppercase tracking-widest text-amber-100">
              <span>{t("League · Horde · Nature", "Liên Minh · Bộ Tộc · Thiên Nhiên")}</span>
              <span>TOP HEROES</span>
            </div>
          </div>

          <div className="space-y-5">
            <span className="chip">
              <Compass className="h-3.5 w-3.5 text-[#c98212]" />
              {t("Discover the World", "Khám Phá Thế Giới")}
            </span>
            <h2 className="section-title text-gold-gradient">
              {t("A WORLD OF ENDLESS ADVENTURES", "THẾ GIỚI PHIÊU LƯU BẤT TẬN")}
            </h2>
            <p className="text-sm leading-relaxed text-ink-soft sm:text-base">
              {t(
                "Step into a vibrant 3D fantasy realm where every march across the frontier brings ancient ruins, monstrous bosses, and hidden chests. Recruit distinct heroes, raise your fortress, and forge alliances that reshape the kingdom map.",
                "Bước vào thế giới Fantasy sống động nơi mỗi chuyến viễn chinh mở ra di tích cổ, Dị Quái hung hãn và Bí Bảo quý giá. Chiêu mộ Anh Hùng, nâng cấp Pháo Đài và cùng liên minh chinh phục bản đồ qua các mùa giải S1–S5."
              )}
            </p>
            <div className="grid grid-cols-2 gap-6 pt-3">
              <div className="border-l-2 border-[#d98d14] pl-4">
                <div className="font-display text-base font-bold text-[#1e1b2e]">
                  {t("Siege & Stronghold", "Công Thành & Pháo Đài")}
                </div>
                <div className="mt-1 text-xs text-ink-soft">
                  {t("Castle 1 → Brilliance 55", "Pháo Đài 1 → Quang Huy 55")}
                </div>
              </div>
              <div className="border-l-2 border-[#129460] pl-4">
                <div className="font-display text-base font-bold text-[#1e1b2e]">
                  {t("Tactical Formations", "3 Hệ Anh Hùng")}
                </div>
                <div className="mt-1 text-xs text-ink-soft">
                  {t("League · Horde · Nature", "Liên Minh · Bộ Tộc · Thiên Nhiên")}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. INTERACTIVE FACTION SYSTEM (Airy sunlit stage)
         ===================================================================== */}
      <section id="factions" className="relative py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <span className="chip mb-3">{t("Faction System", "3 Hệ Anh Hùng")}</span>
            <h2 className="section-title text-gold-gradient">
              {t("CHOOSE YOUR BANNER", "CHỌN NGỌN CỜ CỦA BẠN")}
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-ink-soft sm:text-base">
              {t(
                "Select a faction to explore its realm, signature elemental aura, and combat identity.",
                "Chọn một hệ để khám phá bối cảnh, hiệu ứng đặc trưng và bản sắc chiến đấu."
              )}
            </p>
          </div>

          <div className="mb-8 flex flex-wrap justify-center gap-2.5">
            {FACTIONS.map((f) => {
              const Icon = FACTION_ICONS[f.id];
              const isSelected = f.id === activeFactionId;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setActiveFactionId(f.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-display text-sm font-bold tracking-wide transition-all cursor-pointer ${
                    isSelected
                      ? `${f.badge} shadow-md`
                      : "bg-white/80 text-ink-soft hover:bg-white hover:text-[#1e1b2e]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{lang === "vi" ? f.nameVi : f.nameEn}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeFaction.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
              className={`relative overflow-hidden rounded-3xl bg-gradient-to-br p-7 shadow-[0_16px_45px_rgba(30,27,46,0.08)] sm:p-11 ${activeFaction.gradient}`}
            >
              <div className="relative z-10 grid items-center gap-8 md:grid-cols-[1.35fr_0.85fr]">
                <div>
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider ${activeFaction.badge}`}>
                    <ActiveFactionIcon className="h-3.5 w-3.5" />
                    {lang === "vi" ? activeFaction.mottoVi : activeFaction.mottoEn}
                  </span>

                  <h3 className="font-display mt-4 text-4xl font-black text-[#1e1b2e] sm:text-5xl">
                    {lang === "vi" ? activeFaction.nameVi : activeFaction.nameEn}
                  </h3>

                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft sm:text-base">
                    {lang === "vi" ? activeFaction.descVi : activeFaction.descEn}
                  </p>

                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#9c5f08]">
                        {t("Domain & Setting", "Bối Cảnh")}
                      </div>
                      <div className="mt-1 text-sm font-semibold text-[#1e1b2e]">
                        {lang === "vi" ? activeFaction.settingVi : activeFaction.settingEn}
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#9c5f08]">
                        {t("Elemental Aura", "Hiệu Ứng Đặc Trưng")}
                      </div>
                      <div className="mt-1 text-sm font-semibold text-[#1e1b2e]">
                        {lang === "vi" ? activeFaction.effectVi : activeFaction.effectEn}
                      </div>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link href={`/anh-hung#${activeFaction.id}`} className="btn-white text-xs uppercase tracking-wider">
                      {t("Explore Faction Guide", "Xem Chiến Thuật Hệ")}
                      <ArrowRight className="h-3.5 w-3.5 text-[#c98212]" />
                    </Link>
                    <Link href="/count/manhanhhung" className="btn-fantasy-gold text-xs uppercase tracking-wider">
                      {t("Hero Shard Calculator", "Tính Mảnh Anh Hùng")}
                    </Link>
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center rounded-3xl bg-white/65 p-8 text-center shadow-inner backdrop-blur-sm">
                  <div
                    className="grid h-32 w-32 place-items-center rounded-full p-2.5"
                    style={{ background: `radial-gradient(circle, ${activeFaction.glow} 0%, transparent 72%)` }}
                  >
                    <div
                      className="grid h-24 w-24 place-items-center rounded-full bg-white shadow-[0_12px_30px_rgba(30,27,46,0.12)]"
                      style={{ color: activeFaction.color }}
                    >
                      <ActiveFactionIcon className="h-12 w-12" />
                    </div>
                  </div>
                  <div className="font-display mt-4 text-2xl font-extrabold text-[#1e1b2e]">
                    {lang === "vi" ? activeFaction.nameVi : activeFaction.nameEn}
                  </div>
                  <div className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-ink-soft">
                    {activeFaction.nameEn}
                  </div>
                  <span className={`mt-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${activeFaction.badge}`}>
                    {t("Full-Team Aura Bonus", "Cộng Hưởng Đội Hình Cùng Hệ")}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* =====================================================================
          5. GAMEPLAY FEATURES (Airy pastel tiles, no heavy borders)
         ===================================================================== */}
      <section id="gameplay" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8">
          <span className="chip mb-3">{t("Gameplay Features", "Tính Năng Nổi Bật")}</span>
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
                className={`rounded-3xl p-7 transition duration-200 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(30,27,46,0.08)] ${item.tint} ${item.span}`}
              >
                <span className={`grid h-12 w-12 place-items-center rounded-2xl ${item.iconTint}`}>
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="font-display mt-5 text-xl font-extrabold text-[#1e1b2e]">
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
          6. NEWS & GUIDES
         ===================================================================== */}
      <section id="news" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="chip mb-3">{t("News, Events & Guides", "Tin Tức, Sự Kiện & Cẩm Nang")}</span>
            <h2 className="section-title text-gold-gradient">
              {t("LATEST CHRONICLES", "CẨM NANG & CẬP NHẬT MỚI")}
            </h2>
          </div>
          <Link href="/tra-cuu" className="btn-white text-xs uppercase tracking-wider">
            {t("View All Archives", "Xem Kho Tra Cứu")}
            <ArrowRight className="h-3.5 w-3.5 text-[#c98212]" />
          </Link>
        </div>

        <LatestGuides />
      </section>

      {/* =====================================================================
          7. FINAL DOWNLOAD CTA
         ===================================================================== */}
      <section id="community" className="mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl shadow-[0_24px_56px_rgba(30,27,46,0.16)]">
          <img
            src="/images/art/hero-adventure.png"
            alt="Bắt đầu hành trình Top Heroes"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1c162d]/88 via-[#231b38]/76 to-[#1c162d]/82" />

          <div className="relative z-10 flex flex-col items-center px-6 py-16 text-center sm:px-12 sm:py-20">
            <span className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-200 backdrop-blur-md">
              <Users className="h-3.5 w-3.5 text-amber-300" />
              {t("STRONGER TOGETHER", "ĐOÀN KẾT TẠO SỨC MẠNH")}
            </span>
            <h2 className="font-display max-w-3xl text-3xl font-black leading-[1.16] text-hero-gold sm:text-5xl">
              {t("THE NEXT LEGEND IS YOU", "HUYỀN THOẠI TIẾP THEO CHÍNH LÀ BẠN")}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/88 sm:text-base">
              {t(
                "Your heroes are waiting. Your kingdom awaits. Begin your adventure today.",
                "Các Anh Hùng đang chờ lệnh. Pháo Đài đang chờ bạn xây dựng. Bắt đầu hành trình ngay hôm nay."
              )}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <a
                href={SITE.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-fantasy-gold !px-8 !py-3.5 text-sm uppercase tracking-wider"
              >
                <span>{t("Play Now", "Tải & Chơi Ngay")}</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <Link
                href="/tra-cuu/trang-bi"
                className="inline-flex items-center gap-2 rounded-xl bg-white/92 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-[#1e1b2e] shadow-md transition hover:bg-white"
              >
                <Crown className="h-4 w-4 text-[#c98212]" />
                <span>{t("Open Gear Planner", "Mở Bảng Nâng Cấp")}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
