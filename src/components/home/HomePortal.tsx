"use client";

import { useRef, type PointerEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Flame,
  Compass,
  Castle,
  Swords,
  Users,
  ExternalLink,
  ArrowRight,
  Trees,
  Sunset,
  Waves,
  Cloud,
  Trophy,
} from "lucide-react";
import { SITE } from "@/data/site";
import LatestGuides from "@/components/home/LatestGuides";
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
  const heroBgRef = useRef<HTMLDivElement>(null);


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

            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. LỘ TRÌNH TÂN THỦ */}
      <section id="tan-thu" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <h2 className="section-title">{t("4 steps to start strong", "4 bước nhập môn cho tân thủ")}</h2>
          <p className="mt-2 text-sm text-ink-soft sm:text-base">
            {t(
              "Focus on the right buildings, faction synergy, and gear milestones from day one.",
              "Nắm đúng thứ tự nâng cấp Pháo Đài, chọn hệ Anh Hùng và tích tài nguyên ngay từ những ngày đầu."
            )}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {BEGINNER_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.step}
                href={item.href}
                className="group flex gap-4 rounded-2xl bg-white/85 p-5 shadow-sm transition hover:bg-white hover:shadow-md"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#f4ede0] text-[#9c5f08]">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="font-display block text-lg font-bold text-[#1e1b2e] group-hover:text-[#9c5f08]">
                    {item.step}. {lang === "vi" ? item.titleVi : item.titleEn}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-ink-soft">
                    {lang === "vi" ? item.descVi : item.descEn}
                  </span>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#9c5f08]">
                    {lang === "vi" ? item.ctaVi : item.ctaEn}
                    <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. MÙA GIẢI S1 – S5 */}
      <section id="mua-giai" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="section-title">{t("Seasons S1 – S5", "Mùa giải S1 – S5")}</h2>
          <Link href="/mua-giai" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9c5f08] hover:underline">
            {t("All seasons", "Xem tất cả mùa giải")}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-5">
          {SEASONS_ROADMAP.filter((s) => s.id !== "S0").map((s) => (
            <Link key={s.id} href={s.href} className="group w-56 shrink-0 sm:w-auto">
              <div className="overflow-hidden rounded-2xl shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={SEASON_ARTWORKS[s.id]}
                  alt={lang === "vi" ? s.nameVi : s.nameEn}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <p className="mt-2.5 text-xs font-bold uppercase tracking-wider text-[#9c5f08]">{s.id}</p>
              <p className="font-display text-base font-bold leading-snug text-[#1e1b2e] group-hover:text-[#9c5f08]">
                {lang === "vi" ? s.nameVi : s.nameEn}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. CẨM NANG MỚI NHẤT */}
      <section id="news" className="mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="section-title">{t("Latest guides", "Cẩm nang mới nhất")}</h2>
          <Link href="/tra-cuu" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9c5f08] hover:underline">
            {t("Archives & glossary", "Kho tra cứu & thuật ngữ")}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <LatestGuides />
      </section>
    </div>
  );
}
