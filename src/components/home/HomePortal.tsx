"use client";

import { useRef, useState, type PointerEvent } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Flame,
  Compass,
  Castle,
  Swords,
  Users,
  Sparkles,
  ExternalLink,
  ArrowRight,
  Trees,
  Sunset,
  Waves,
  Cloud,
  Calculator,
  CheckCircle2,
  Trophy,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { FACTIONS, SITE } from "@/data/site";
import { ALL_HEROES, RARITY_META } from "@/data/heroes";
import LatestGuides from "@/components/home/LatestGuides";
import FactionLogo from "@/components/ui/FactionLogo";
import Tilt3DCard from "@/components/ui/Tilt3DCard";
import { useLanguage } from "@/context/LanguageContext";

const SEASON_ARTWORKS: Record<string, string> = {
  S0: "/images/seasons/atlas.webp",
  S1: "/images/seasons/s1.webp",
  S2: "/images/seasons/s2.webp",
  S3: "/images/seasons/s3.webp",
  S4: "/images/seasons/s4.webp",
  S5: "/images/seasons/s5.webp",
};

const BEGINNER_STEPS = [
  {
    step: "01",
    icon: Castle,
    titleVi: "Xây Pháo Đài & Công Trình Chính",
    titleEn: "Build Your Castle & Core Buildings",
    descVi:
      "Ưu tiên nâng Pháo Đài cùng Viện Nghiên Cứu, Sân Tập và Trại Lính Liên Minh. Không rải tài nguyên sang các công trình phụ ở đầu game.",
    descEn:
      "Prioritize your Castle alongside Research Cottage, Training Ground, and Barracks instead of spreading resources thin early.",
    href: "/tra-cuu/lau-dai",
    ctaVi: "Xem lộ trình Pháo Đài",
    ctaEn: "Castle Roadmap",
    tint: "bg-sky-50/85",
    iconTint: "bg-sky-100 text-sky-700",
  },
  {
    step: "02",
    icon: Users,
    titleVi: "Chọn 1 Trong 3 Hệ Anh Hùng",
    titleEn: "Pick One of the 3 Hero Systems",
    descVi:
      "Tập trung dồn Mảnh Anh Hùng cho một đội hình cùng hệ (Liên Minh, Bộ Tộc hoặc Thiên Nhiên) để kích hoạt cộng hưởng chỉ số cao nhất.",
    descEn:
      "Focus Hero Shards on a single system (League, Horde, or Nature) to unlock maximum full-team aura bonuses.",
    href: "/anh-hung",
    ctaVi: "Tìm hiểu 3 Hệ",
    ctaEn: "Explore 3 Systems",
    tint: "bg-emerald-50/85",
    iconTint: "bg-emerald-100 text-emerald-700",
  },
  {
    step: "03",
    icon: Swords,
    titleVi: "Nâng Trang Bị, Đột Phá & Độc Quyền",
    titleEn: "Upgrade Gear, Promotion & Exclusive Gear",
    descVi:
      "Cường hóa Trang Bị Anh Hùng lên cấp 40, Đột Phá Sao và chuẩn bị sẵn vật phẩm Tăng Bậc cho Trang Bị Lãnh Chúa trước khi sang Mùa S2.",
    descEn:
      "Enhance Hero Gear to LVL 40, promote stars, and stock up Lord Gear materials ahead of Season 2.",
    href: "/tra-cuu/trang-bi",
    ctaVi: "Mở bảng Trang Bị",
    ctaEn: "Open Gear Ledger",
    tint: "bg-amber-50/85",
    iconTint: "bg-amber-100 text-amber-800",
  },
  {
    step: "04",
    icon: Compass,
    titleVi: "Vào Liên Minh, Săn Dị Quái & Bí Bảo",
    titleEn: "Join an Alliance, Hunt Behemoths & Relics",
    descVi:
      "Tham gia liên minh hoạt động mạnh để nhận hỗ trợ tăng tốc xây dựng, tập kết Dị Quái, mở Bí Bảo và tham gia chiến tranh KvK.",
    descEn:
      "Join an active alliance for construction help, Behemoth rallies, Relic unlocks, and KvK rewards.",
    href: "/cong-cu",
    ctaVi: "Mở kho Công Cụ",
    ctaEn: "Open Tools Hub",
    tint: "bg-purple-50/85",
    iconTint: "bg-purple-100 text-purple-700",
  },
];

const SEASONS_ROADMAP = [
  {
    id: "S0",
    labelVi: "Trước Mùa 1",
    labelEn: "Pre-Season",
    nameVi: "Giai Đoạn Tân Thủ",
    nameEn: "Beginner Phase",
    tagVi: "Khởi Đầu Vương Quốc",
    tagEn: "Kingdom Foundation",
    summaryVi:
      "Giai đoạn nhập môn ngay khi mở máy chủ mới: dọn sương mù bản đồ phiêu lưu, xây dựng Pháo Đài, mở Viện Nghiên Cứu, chọn 1 trong 3 hệ Anh Hùng và gia nhập liên minh.",
    summaryEn:
      "New-server opening phase: clear adventure fog, level your Castle & Research Cottage, pick one of the 3 Hero Systems, and join an alliance.",
    highlightsVi: [
      "Mở rộng bản đồ phiêu lưu, tiêu diệt trùm khu vực và cứu dân làng.",
      "Ưu tiên nâng Pháo Đài, Viện Nghiên Cứu, Sân Tập và Trại Lính Liên Minh.",
      "Chọn 1 hệ chủ lực (Liên Minh, Thiên Nhiên hoặc Bộ Tộc) để dồn Mảnh Anh Hùng.",
    ],
    href: "/#tan-thu",
    icon: Compass,
    tint: "from-amber-50 to-yellow-50/75",
    badgeCls: "bg-amber-100 text-amber-800",
    iconColor: "#c98212",
  },
  {
    id: "S1",
    labelVi: "Mùa S1",
    labelEn: "Season 1",
    nameVi: "Hắc Ảnh Đại Cổ Thụ",
    nameEn: "Season 1: Shadow of the World Tree",
    tagVi: "Mùa Giải Đầu Tiên",
    tagEn: "First Season",
    summaryVi:
      "Mùa giải mở màn sau Giai Đoạn Tân Thủ: đẩy Pháo Đài lên cấp 40, hoàn thiện đội hình 3 hệ Anh Hùng, săn Dị Quái và tham gia chuỗi sự kiện liên minh.",
    summaryEn:
      "Opening season after the Beginner Phase: raise Castle to LVL 40, solidify your core faction team, hunt Behemoths, and join alliance events.",
    highlightsVi: [
      "Mở khóa toàn bộ công trình cơ bản: Viện Nghiên Cứu, Sân Tập, Trại Lính.",
      "Chuỗi sự kiện mùa giải, PvP và tập kết Dị Quái cùng liên minh.",
      "Tích lũy Mảnh Anh Hùng Huyền Thoại và Rune Cường Hóa Trang Bị.",
    ],
    href: "/seasons/s1",
    icon: Trees,
    tint: "from-emerald-50 to-teal-50/70",
    badgeCls: "bg-emerald-100 text-emerald-800",
    iconColor: "#129460",
  },
  {
    id: "S2",
    labelVi: "Mùa S2",
    labelEn: "Season 2",
    nameVi: "Tro Tàn Từ Hỏa Đông",
    nameEn: "Season 2: Ashes of Winter Fire",
    tagVi: "Mở Sách Thánh",
    tagEn: "Sacred Codex Unlock",
    summaryVi:
      "Bước ngoặt sức mạnh lớn với cơ chế thời tiết khắc nghiệt, mở khóa ô Trang Bị Lãnh Chúa thứ 7 và hệ thống Sách Thánh tăng mạnh chỉ số toàn quân.",
    summaryEn:
      "Major power milestone introducing the 7th Lord Gear slot and Sacred Codex progression.",
    highlightsVi: [
      "Tuần 3 Mùa S2: Mở ô Trang Bị Lãnh Chúa thứ 7 (cần 6 món Huyền Thoại Bậc 1).",
      "Tuần 4 Mùa S2: Mở khóa Sách Thánh (cần 6 món Huyền Thoại Bậc 2).",
      "Bắt đầu xuất hiện nhiều Anh Hùng Thần Thoại và sự kiện Clan War.",
    ],
    href: "/seasons/s2",
    icon: Flame,
    tint: "from-orange-50 to-rose-50/70",
    badgeCls: "bg-orange-100 text-orange-800",
    iconColor: "#ea580c",
  },
  {
    id: "S3",
    labelVi: "Mùa S3",
    labelEn: "Season 3",
    nameVi: "Trận Chiến Chạng Vạng",
    nameEn: "Season 3: Twilight Battle",
    tagVi: "Có Cẩm Nang Chi Tiết",
    tagEn: "Full Guide Available",
    summaryVi:
      "Mùa giải giao tranh khốc liệt với giải đấu liên máy chủ, đẩy mạnh Pháo Đài Quang Huy, Thức Tỉnh Linh Thể và tối ưu Sách Thánh Bậc 1 – Bậc 2.",
    summaryEn:
      "Cross-server tournaments, Brilliance Castle tiers, Hero Awakening, and Sacred Codex T1–T2.",
    highlightsVi: [
      "Đẩy Pháo Đài lên mốc Quang Huy (Cấp 41–55) bằng Tinh Chất Rồng.",
      "Thức Tỉnh Anh Hùng bằng Đá Thức Tỉnh và nâng cấp Linh Thể.",
      "Giải đấu xếp hạng toàn máy chủ với nhiều phần thưởng Quân Trang & Bí Bảo.",
    ],
    href: "/seasons/s3",
    icon: Sunset,
    tint: "from-purple-50 to-fuchsia-50/70",
    badgeCls: "bg-purple-100 text-purple-800",
    iconColor: "#7c3aed",
  },
  {
    id: "S4",
    labelVi: "Mùa S4",
    labelEn: "Season 4",
    nameVi: "Bão Tố Hải Triều",
    nameEn: "Season 4: Tempest of the Tides",
    tagVi: "Chiến Trường Đại Dương",
    tagEn: "Oceanic Front",
    summaryVi:
      "Mở rộng chiến trường ra vùng biển bão tố với các trận tranh đoạt lãnh thổ liên máy chủ quy mô lớn, nâng tầm Quân Trang và sức mạnh đội hình Thần Thoại.",
    summaryEn:
      "Large-scale oceanic territory wars, expanded Troop Skins, and Mythic roster progression.",
    highlightsVi: [
      "Cơ chế bản đồ đại dương & tranh đoạt cảng biển cùng liên minh.",
      "Mở rộng hệ thống Quân Trang, Bí Bảo và Đột Phá Trang Bị 5★ Thần Thoại.",
      "Tối ưu đội hình đa tuyến cho chiến trường KvK cường độ cao.",
    ],
    href: "/seasons/s4",
    icon: Waves,
    tint: "from-cyan-50 to-blue-50/70",
    badgeCls: "bg-cyan-100 text-cyan-800",
    iconColor: "#0284c7",
  },
  {
    id: "S5",
    labelVi: "Mùa S5",
    labelEn: "Season 5",
    nameVi: "Du Hành Vân Hải",
    nameEn: "Season 5: Voyage of the Cloud Sea",
    tagVi: "Mùa Mới Nhất",
    tagEn: "Latest Season",
    summaryVi:
      "Hành trình chinh phục biển mây cùng những thử thách mùa giải mới nhất, hoàn thiện Trang Bị Lãnh Chúa Thần Thoại Bậc 4 và các chiến dịch liên minh đỉnh cao.",
    summaryEn:
      "Latest cloud-sea campaign with endgame Mythic T4 Lord Gear and pinnacle alliance wars.",
    highlightsVi: [
      "Khám phá vùng đất trên mây với hệ thống mục tiêu và phần thưởng mới.",
      "Giai đoạn tối đa hóa Trang Bị Lãnh Chúa Thần Thoại Bậc 4 & Sách Thánh.",
      "Các trận công thành liên máy chủ quy tụ những liên minh mạnh nhất.",
    ],
    href: "/seasons/s5",
    icon: Cloud,
    tint: "from-sky-50 to-indigo-50/70",
    badgeCls: "bg-sky-100 text-sky-800",
    iconColor: "#2563eb",
  },
];

export default function HomePortal() {
  const { lang, t } = useLanguage();
  const [activeSeasonId, setActiveSeasonId] = useState<string>("S0");
  const [activeFactionId, setActiveFactionId] = useState<"league" | "nature" | "horde">("league");
  const [heroIdx, setHeroIdx] = useState<number>(0);
  const heroBgRef = useRef<HTMLDivElement>(null);

  const activeSeason = SEASONS_ROADMAP.find((s) => s.id === activeSeasonId) ?? SEASONS_ROADMAP[0];
  const ActiveSeasonIcon = activeSeason.icon;
  const activeFaction = FACTIONS.find((f) => f.id === activeFactionId) ?? FACTIONS[0];
  const factionHeroes = ALL_HEROES.filter((h) => h.faction === activeFaction.id);
  const totalHeroes = factionHeroes.length || 1;
  const safeIdx = ((heroIdx % totalHeroes) + totalHeroes) % totalHeroes;
  const prevHero = factionHeroes[(safeIdx - 1 + totalHeroes) % totalHeroes];
  const centerHero = factionHeroes[safeIdx];
  const nextHero = factionHeroes[(safeIdx + 1) % totalHeroes];
  const visibleStageHeroes = [
    { hero: prevHero, slot: "left" as const },
    { hero: centerHero, slot: "center" as const },
    { hero: nextHero, slot: "right" as const },
  ].filter((x) => Boolean(x.hero));

  function handleHeroMove(e: PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - rect.left) / rect.width - 0.5;
    const dy = (e.clientY - rect.top) / rect.height - 0.5;
    if (heroBgRef.current) {
      heroBgRef.current.style.transform = `translate3d(${(dx * -28).toFixed(1)}px, ${(dy * -18).toFixed(1)}px, 0) scale(1.11)`;
    }
  }

  function handleHeroLeave() {
    if (heroBgRef.current) {
      heroBgRef.current.style.transform = "translate3d(0,0,0) scale(1.09)";
    }
  }

  return (
    <div className="relative overflow-hidden">
      {/* =====================================================================
          1. HERO BANNER — KHÁM PHÁ & GIỚI THIỆU TÂN THỦ (3D Parallax)
         ===================================================================== */}
      <section
        className="relative flex min-h-[84vh] items-center overflow-hidden pt-20"
        onPointerMove={handleHeroMove}
        onPointerLeave={handleHeroLeave}
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            ref={heroBgRef}
            className="h-full w-full scale-[1.09] transition-transform duration-300 ease-out will-change-transform"
          >
            <img
              src="/images/art/hero-adventure.png"
              alt="Thế giới Top Heroes"
              className="h-full w-full object-cover object-[35%_center]"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#1b152c]/92 via-[#1b152c]/70 to-[#1b152c]/25 sm:via-[#1b152c]/52 sm:to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#faf6ee] via-[#faf6ee]/60 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <span className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-200 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              {t("TOP HEROES · BEGINNER & SEASON GUIDE", "TOP HEROES · CẨM NANG TÂN THỦ & MÙA GIẢI S1–S5")}
            </span>

            <h1 className="font-display text-4xl font-black leading-[1.16] tracking-wide text-hero-gold drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)] sm:text-6xl lg:text-7xl">
              {t("YOUR LEGEND BEGINS HERE", "KHÁM PHÁ THẾ GIỚI TOP HEROES")}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/92 drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)] sm:text-lg">
              {t(
                "Everything a new commander needs: starter roadmap, 3 Hero Systems, and what awaits in Seasons 1 through 5.",
                "Lộ trình nhập môn cho tân thủ, tổng quan 3 hệ Anh Hùng và toàn bộ nội dung nổi bật qua 5 mùa giải từ S1 đến S5."
              )}
            </p>

            <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap sm:items-center">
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
                href="/mua-giai"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/92 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-[#1e1b2e] shadow-md backdrop-blur transition hover:bg-white"
              >
                <Trophy className="h-4 w-4 text-[#c98212]" />
                <span>{t("Season guides S1–S5", "Cẩm nang mùa S1–S5")}</span>
              </Link>

              <Link
                href="/cong-cu"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/20 px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-white backdrop-blur-md transition hover:bg-white/30"
              >
                <Calculator className="h-4 w-4 text-amber-200" />
                <span>{t("Tools & Calculators", "Công Cụ Tính")}</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          2. LỘ TRÌNH KHÁM PHÁ CHO TÂN THỦ (3D Tilt Cards)
         ===================================================================== */}
      <section id="tan-thu" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <span className="chip mb-3">
            <Compass className="h-3.5 w-3.5 text-[#c98212]" />
            {t("Beginner's Roadmap", "Hướng Dẫn Tân Thủ")}
          </span>
          <h2 className="section-title text-gold-gradient">
            {t("4 STEPS TO START STRONG", "4 BƯỚC NHẬP MÔN CHO TÂN THỦ")}
          </h2>
          <p className="mt-2 text-sm text-ink-soft sm:text-base">
            {t(
              "Focus on the right buildings, faction synergy, and gear milestones from day one.",
              "Nắm đúng thứ tự nâng cấp Pháo Đài, chọn hệ Anh Hùng và tích tài nguyên ngay từ những ngày đầu để không bị thọt lực chiến."
            )}
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {BEGINNER_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <Tilt3DCard key={item.step} maxTilt={6} className="rounded-3xl">
                <div
                  className={`flex h-full flex-col justify-between gap-5 rounded-3xl p-6 shadow-[0_8px_24px_rgba(30,27,46,0.06)] transition-shadow duration-200 hover:shadow-[0_18px_38px_rgba(30,27,46,0.11)] ${item.tint}`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className={`grid h-12 w-12 place-items-center rounded-2xl shadow-xs ${item.iconTint}`}>
                        <Icon className="h-6 w-6" />
                      </span>
                      <span className="font-display text-3xl font-black text-[#1e1b2e]/15">{item.step}</span>
                    </div>
                    <h3 className="font-display mt-4 text-xl font-extrabold text-[#1e1b2e]">
                      {lang === "vi" ? item.titleVi : item.titleEn}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                      {lang === "vi" ? item.descVi : item.descEn}
                    </p>
                  </div>

                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#9c5f08] hover:underline"
                  >
                    {lang === "vi" ? item.ctaVi : item.ctaEn}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </Tilt3DCard>
            );
          })}
        </div>
      </section>

      {/* =====================================================================
          3. KHÁM PHÁ 5 MÙA GIẢI (S1 -> S5 CÓ NHỮNG GÌ?)
         ===================================================================== */}
      <section id="mua-giai" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="chip mb-3">
              <Trophy className="h-3.5 w-3.5 text-[#c98212]" />
              {t("Pre-Season & Seasons S1 – S5", "Tân Thủ & 5 Mùa Giải")}
            </span>
            <h2 className="section-title text-gold-gradient">
              {t("BEGINNER PHASE & SEASONS 1 TO 5", "GIAI ĐOẠN TÂN THỦ & MÙA 1 – 5")}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-ink-soft sm:text-base">
              {t(
                "Select each season below to see its theme, major unlocks, and preparation checklist.",
                "Bấm chọn từng mùa giải bên dưới để xem bối cảnh, tính năng mở khóa quan trọng và những gì cần chuẩn bị."
              )}
            </p>
          </div>

          <Link href="/mua-giai" className="btn-white text-xs uppercase tracking-wider">
            {t("View All Seasons", "Xem Trang Mùa Giải")}
            <ArrowRight className="h-3.5 w-3.5 text-[#c98212]" />
          </Link>
        </div>

        {/* Interactive Season Selector Pills (No truncation on desktop: clean 3x2 grid; horizontal scroll on mobile) */}
        <div className="mb-6 flex gap-2.5 overflow-x-auto pb-1 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-3">
          {SEASONS_ROADMAP.map((s) => {
            const Icon = s.icon;
            const active = s.id === activeSeasonId;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveSeasonId(s.id)}
                className={`flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3 text-left transition-all cursor-pointer sm:shrink ${
                  active
                    ? "bg-amber-100/95 shadow-[0_8px_22px_rgba(201,130,18,0.18)] ring-1 ring-amber-400/50"
                    : "bg-white/85 shadow-sm hover:bg-white"
                }`}
              >
                <span
                  className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${
                    active ? "bg-gradient-to-b from-[#ffe27a] to-[#d98d14] text-[#241502]" : "bg-[#f4ede0] text-ink-soft"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className={`block text-[11px] font-extrabold uppercase tracking-wider ${active ? "text-[#9c5f08]" : "text-ink-soft"}`}>
                    {lang === "vi" ? s.labelVi : s.labelEn}
                  </span>
                  <span className="block whitespace-nowrap text-sm font-bold text-[#1e1b2e] sm:whitespace-normal">
                    {lang === "vi" ? s.nameVi : s.nameEn}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Season Spotlight */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSeason.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className={`rounded-3xl bg-gradient-to-br p-7 shadow-[0_14px_40px_rgba(30,27,46,0.07)] sm:p-10 ${activeSeason.tint}`}
          >
            <div className="grid items-center gap-8 lg:grid-cols-[1.35fr_0.95fr]">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider ${activeSeason.badgeCls}`}>
                    <ActiveSeasonIcon className="h-3.5 w-3.5" />
                    {lang === "vi" ? activeSeason.labelVi : activeSeason.labelEn} · {lang === "vi" ? activeSeason.tagVi : activeSeason.tagEn}
                  </span>
                </div>

                <h3 className="font-display text-3xl font-black text-[#1e1b2e] sm:text-4xl">
                  {lang === "vi" ? activeSeason.nameVi : activeSeason.nameEn}
                </h3>

                <p className="text-sm leading-relaxed text-ink-soft sm:text-base">
                  {lang === "vi" ? activeSeason.summaryVi : activeSeason.summaryEn}
                </p>

                <ul className="space-y-2.5 pt-2">
                  {activeSeason.highlightsVi.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm font-medium text-[#1e1b2e]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: activeSeason.iconColor }} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-3 pt-3">
                  <Link href={activeSeason.href} className="btn-fantasy-gold text-xs uppercase tracking-wider">
                    <span>
                      {activeSeason.id === "S0"
                        ? t("View Beginner Steps", "Xem Lộ Trình Tân Thủ")
                        : t(`Explore season ${activeSeason.id}`, `Khám phá mùa ${activeSeason.id}`)}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  {activeSeason.id === "S2" && (
                    <Link href="/tra-cuu/trang-bi?tab=sacred-codex" className="btn-white text-xs uppercase tracking-wider">
                      {t("Sacred Codex Table", "Xem Bảng Sách Thánh")}
                    </Link>
                  )}
                </div>
              </div>

              <Tilt3DCard maxTilt={7} className="rounded-2xl">
                <div className="relative overflow-hidden rounded-2xl shadow-lg">
                  <img
                    key={activeSeason.id}
                    src={SEASON_ARTWORKS[activeSeason.id] ?? "/images/seasons/atlas.webp"}
                    alt={lang === "vi" ? activeSeason.nameVi : activeSeason.nameEn}
                    loading="eager"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0b0d18]/85 via-[#0b0d18]/35 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-bold text-amber-100">
                    <span>{lang === "vi" ? activeSeason.labelVi : activeSeason.labelEn}</span>
                    <span>{lang === "vi" ? activeSeason.nameVi : activeSeason.nameEn}</span>
                  </div>
                </div>
              </Tilt3DCard>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* =====================================================================
          4. 3 HỆ ANH HÙNG (SÂN KHẤU 3D XẾP LỚP TƯỚNG CHỦ LỰC)
         ===================================================================== */}
      <section id="factions" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <span className="chip mb-3">{t("3 Hero Systems", "3 Hệ Anh Hùng")}</span>
          <h2 className="section-title text-gold-gradient">
            {t("CHOOSE YOUR BANNER", "CHỌN HỆ ANH HÙNG CHỦ LỰC")}
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-ink-soft sm:text-base">
            {t(
              "Select a system to explore its strengths and 3D flagship heroes.",
              "Đội hình cùng hệ kích hoạt cộng hưởng chỉ số rất lớn. Chọn một hệ để xem lối chơi và các tướng chủ lực."
            )}
          </p>
        </div>

        <div className="mb-6 flex flex-wrap justify-center gap-2.5">
          {FACTIONS.map((f) => {
            const isSelected = f.id === activeFactionId;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setActiveFactionId(f.id);
                  setHeroIdx(0);
                }}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-display text-sm font-bold tracking-wide transition-all cursor-pointer ${
                  isSelected ? `${f.badge} shadow-md` : "bg-white/80 text-ink-soft hover:bg-white hover:text-[#1e1b2e]"
                }`}
              >
                <FactionLogo faction={f.id} size={20} />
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
            transition={{ duration: 0.25 }}
            className={`relative overflow-hidden rounded-3xl bg-gradient-to-br p-7 shadow-[0_14px_40px_rgba(30,27,46,0.08)] sm:p-10 ${activeFaction.gradient}`}
          >
            <div className="grid items-center gap-8 md:grid-cols-[1.1fr_1.1fr]">
              <div>
                <span className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider ${activeFaction.badge}`}>
                  <FactionLogo faction={activeFaction.id} size={16} />
                  {lang === "vi" ? activeFaction.mottoVi : activeFaction.mottoEn}
                </span>

                <h3 className="font-display mt-4 text-3xl font-black text-[#1e1b2e] sm:text-4xl">
                  {lang === "vi" ? activeFaction.nameVi : activeFaction.nameEn}
                </h3>

                <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft sm:text-base">
                  {lang === "vi" ? activeFaction.descVi : activeFaction.descEn}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href={`/anh-hung#${activeFaction.id}`} className="btn-fantasy-gold text-xs uppercase tracking-wider">
                    <span>{t("Explore System Heroes", "Xem Danh Sách Tướng Hệ Này")}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {/* 3D Interactive Carousel Stage: 3 Visible Heroes + Left/Right Controls for Full Roster */}
              <Tilt3DCard maxTilt={5} glareColor={activeFaction.glow} className="rounded-3xl">
                <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-b from-[#1a172e] via-[#241e3c] to-[#2c2447] px-3 pb-5 pt-7 text-center text-white shadow-xl sm:px-5">
                  {/* Overhead Stage Spotlight Cone on Center Hero */}
                  <div
                    key={`home-beam-${centerHero?.id}`}
                    className="stage-spotlight-cone pointer-events-none absolute top-0 left-1/2 h-[82%] w-56 -translate-x-1/2"
                    style={{
                      background: `linear-gradient(180deg, rgba(255,244,206,0.45) 0%, ${activeFaction.glow.replace("0.14", "0.32")} 52%, transparent 100%)`,
                    }}
                    aria-hidden="true"
                  />

                  {/* 3D Perspective Magic Pedestal Ring */}
                  <div
                    className="pedestal-ring pointer-events-none absolute bottom-14 h-44 w-44 rounded-full border-2 border-dashed border-amber-200/60"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute bottom-16 h-20 w-48 rounded-full blur-2xl"
                    style={{ backgroundColor: activeFaction.glow.replace("0.14", "0.45") }}
                    aria-hidden="true"
                  />

                  {/* Left / Right Navigation Arrows + 3 Layered Depth Chibi Heroes */}
                  <div className="relative z-10 flex w-full items-center justify-between gap-1 sm:gap-2">
                    <button
                      type="button"
                      onClick={() => setHeroIdx((i) => (i - 1 + totalHeroes) % totalHeroes)}
                      aria-label={t("Previous hero", "Xem tướng trước")}
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/15 text-amber-100 backdrop-blur-sm transition hover:bg-amber-300 hover:text-[#1e1508] cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>

                    <div className="flex flex-1 items-end justify-center gap-1.5 sm:gap-2.5">
                      {visibleStageHeroes.map(({ hero, slot }) => {
                        const isCenter = slot === "center";
                        return (
                          <button
                            key={`${slot}-${hero.id}`}
                            type="button"
                            onClick={() => {
                              if (slot === "left") setHeroIdx((i) => (i - 1 + totalHeroes) % totalHeroes);
                              if (slot === "right") setHeroIdx((i) => (i + 1) % totalHeroes);
                            }}
                            aria-label={hero.name}
                            className={`flex flex-col items-center transition-all duration-300 cursor-pointer ${
                              isCenter
                                ? "z-20 -mx-1 -translate-y-2 scale-105"
                                : "z-10 opacity-75 hover:opacity-100"
                            }`}
                          >
                            <div
                              className={`relative flex items-end justify-center transition-all ${
                                isCenter
                                  ? "h-32 w-32 sm:h-36 sm:w-36"
                                  : "h-20 w-20 sm:h-24 sm:w-24"
                              }`}
                            >
                              <img
                                src={hero.image}
                                alt={hero.name}
                                loading="eager"
                                className={`h-full w-full object-contain ${
                                  isCenter
                                    ? "animate-bob drop-shadow-[0_14px_22px_rgba(0,0,0,0.65)]"
                                    : "drop-shadow-[0_8px_14px_rgba(0,0,0,0.5)]"
                                }`}
                              />
                            </div>
                            <span
                              className={`mt-1.5 max-w-[96px] truncate rounded-full px-2 py-0.5 text-[10px] font-bold shadow-xs ${
                                isCenter ? "bg-amber-300 text-[#211504]" : "bg-white/15 text-white/85"
                              }`}
                            >
                              {hero.name}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => setHeroIdx((i) => (i + 1) % totalHeroes)}
                      aria-label={t("Next hero", "Xem tướng tiếp theo")}
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/15 text-amber-100 backdrop-blur-sm transition hover:bg-amber-300 hover:text-[#1e1508] cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Center Hero Meta + Index Counter */}
                  {centerHero && (
                    <div className="relative z-10 mt-3.5 flex flex-wrap items-center justify-center gap-2 text-xs">
                      <FactionLogo faction={activeFaction.id} size={18} />
                      <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${RARITY_META[centerHero.rarity].badgeCls}`}>
                        {RARITY_META[centerHero.rarity].label}
                      </span>
                      <span className="font-semibold text-amber-100">{centerHero.roleLabel}</span>
                      <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold text-white/90">
                        {safeIdx + 1} / {totalHeroes}
                      </span>
                    </div>
                  )}
                </div>
              </Tilt3DCard>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* =====================================================================
          5. CẨM NANG & HƯỚNG DẪN MỚI
         ===================================================================== */}
      <section id="news" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="chip mb-3">{t("Guides & Updates", "Cẩm Nang & Bài Viết")}</span>
            <h2 className="section-title text-gold-gradient">
              {t("LATEST GUIDES", "CẨM NANG MỚI NHẤT")}
            </h2>
          </div>
          <Link href="/tra-cuu" className="btn-white text-xs uppercase tracking-wider">
            {t("View Archives", "Kho Tra Cứu & Thuật Ngữ")}
            <ArrowRight className="h-3.5 w-3.5 text-[#c98212]" />
          </Link>
        </div>

        <LatestGuides />
      </section>

      {/* =====================================================================
          6. CHUYỂN NHANH SANG KHO CÔNG CỤ & TẢI GAME (Unique Atlas Artwork)
         ===================================================================== */}
      <section className="mx-auto max-w-7xl px-4 pb-10 pt-6 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl shadow-[0_20px_50px_rgba(30,27,46,0.14)]">
          <img
            src="/images/seasons/atlas.webp"
            alt="Bắt đầu hành trình Top Heroes"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#141126]/90 via-[#1b1634]/80 to-[#141126]/84" />

          <div className="relative z-10 flex flex-col items-center px-6 py-14 text-center sm:px-12 sm:py-16">
            <h2 className="font-display max-w-3xl text-3xl font-black leading-[1.18] text-hero-gold sm:text-5xl">
              {t("READY TO PLAN YOUR UPGRADES?", "SẴN SÀNG TÍNH TÀI NGUYÊN NÂNG CẤP?")}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/88 sm:text-base">
              {t(
                "All calculators for Gear, Lord Gear, Sacred Codex, Castle 21–55, Hero Shards, and Pet Food are ready in the Tools Hub.",
                "Toàn bộ công cụ tính Trang Bị, Trang Bị Lãnh Chúa, Sách Thánh, Pháo Đài 21–55, Mảnh Anh Hùng và Thử Vận May đã được gộp gọn tại mục Công Cụ."
              )}
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3.5">
              <Link href="/cong-cu" className="btn-fantasy-gold !px-7 !py-3.5 text-sm uppercase tracking-wider">
                <Calculator className="h-4 w-4" />
                <span>{t("Open All Tools", "Mở Tất Cả Công Cụ")}</span>
              </Link>
              <a
                href={SITE.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-white/92 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-[#1e1b2e] shadow-md transition hover:bg-white"
              >
                <span>{t("Play Now", "Tải & Chơi Ngay")}</span>
                <ExternalLink className="h-4 w-4 text-[#c98212]" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
