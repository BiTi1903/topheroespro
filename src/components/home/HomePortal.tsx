"use client";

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
import { SITE, TOOLS } from "@/data/site";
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
    iconColor: "#b7801c",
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

  return (
    <div className="relative overflow-hidden">
      {/* 1. BANNER — nền đá đêm, ảnh minh họa đặt đúng kích thước để luôn sắc nét */}
      <section className="relative isolate overflow-hidden bg-night text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/seasons/chronicle/s1-1200.webp"
          alt=""
          aria-hidden
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-night via-night/92 to-night/70" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-px bg-gradient-to-r from-transparent via-gold-bright/60 to-transparent" />

        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-28 sm:px-6 sm:pb-20 sm:pt-32 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="eyebrow !text-gold-bright">{t("Vietnamese community guide", "Cẩm nang cộng đồng Việt Nam")}</p>
            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.15] text-[#f7efdc] sm:text-5xl lg:text-[3.6rem]">
              {t("Build your castle,", "Xây pháo đài,")}{" "}
              <span className="text-gold-bright">{t("conquer every season", "chinh phục mọi mùa giải")}</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/72 sm:text-lg">
              {t(
                "Everything a new commander needs: starter roadmap, 3 Hero Systems, and what awaits in Seasons 1 through 5.",
                "Lộ trình nhập môn cho tân thủ, tổng quan 3 hệ Anh Hùng và toàn bộ nội dung nổi bật qua 5 mùa giải từ S1 đến S5."
              )}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={SITE.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-fantasy-gold !px-6 !py-3 text-sm uppercase tracking-wider"
              >
                <span>{t("Play Now", "Chơi Ngay")}</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <Link href="/mua-giai" className="btn-ghost !px-6 !py-3 text-sm uppercase tracking-wider">
                <Trophy className="h-4 w-4 text-gold-bright" />
                <span>{t("Season guides S1–S5", "Cẩm nang mùa S1–S5")}</span>
              </Link>
            </div>

            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-6">
              {[
                ["32", t("Heroes", "Anh Hùng")],
                ["5", t("Seasons", "Mùa giải")],
                [String(TOOLS.length), t("Calculators", "Công cụ tính")],
              ].map(([n, label]) => (
                <div key={label}>
                  <dt className="sr-only">{label}</dt>
                  <dd className="font-display text-2xl font-bold text-gold-bright sm:text-3xl">{n}</dd>
                  <dd className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-white/55">{label}</dd>
                </div>
              ))}
            </dl>
          </motion.div>

          <div className="relative">
            <div className="absolute -inset-3 -z-10 rounded-[1.75rem] bg-gold-bright/10 blur-2xl" aria-hidden />
            <figure className="overflow-hidden rounded-2xl border border-gold-bright/30 bg-night-2 shadow-[0_30px_60px_rgba(0,0,0,0.45)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/art/hero-adventure-960.webp"
                srcSet="/images/art/hero-adventure-960.webp 960w, /images/art/hero-adventure-1600.webp 1600w"
                sizes="(min-width: 1024px) 600px, 100vw"
                width={1600}
                height={900}
                alt={t("Top Heroes world", "Thế giới Top Heroes")}
                fetchPriority="high"
                className="aspect-[16/9] w-full object-cover"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* 2. LỘ TRÌNH TÂN THỦ */}
      <section id="tan-thu" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <p className="eyebrow">{t("Getting started", "Nhập môn")}</p>
          <h2 className="section-title mt-2">{t("4 steps to start strong", "4 bước nhập môn cho tân thủ")}</h2>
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
              <Link key={item.step} href={item.href} className="card card-hover group flex gap-4 p-5 sm:p-6">
                <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-night text-gold-bright">
                  <Icon className="h-5 w-5" />
                  <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full border-2 border-white bg-gold-bright px-1 text-[10px] font-bold text-night">
                    {Number(item.step)}
                  </span>
                </span>
                <span className="min-w-0">
                  <span className="font-display block text-lg font-bold text-[#141927] group-hover:text-gold-deep">
                    {lang === "vi" ? item.titleVi : item.titleEn}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-ink-soft">
                    {lang === "vi" ? item.descVi : item.descEn}
                  </span>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-deep">
                    {lang === "vi" ? item.ctaVi : item.ctaEn}
                    <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. MÙA GIẢI S1 – S5 — dải nền tối như bản đồ chiến dịch */}
      <section id="mua-giai" className="bg-night py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow !text-gold-bright">{t("Campaign map", "Bản đồ chiến dịch")}</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#f7efdc] sm:text-3xl">
                {t("Seasons S1 – S5", "Mùa giải S1 – S5")}
              </h2>
            </div>
            <Link href="/mua-giai" className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-bright hover:underline">
              {t("All seasons", "Xem tất cả mùa giải")}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="no-scrollbar -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-5">
            {SEASONS_ROADMAP.filter((s) => s.id !== "S0").map((s) => (
              <Link
                key={s.id}
                href={s.href}
                className="group relative isolate block w-60 shrink-0 snap-start overflow-hidden rounded-xl border border-white/10 transition hover:border-gold-bright/60 sm:w-auto"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={SEASON_ARTWORKS[s.id]}
                  alt={lang === "vi" ? s.nameVi : s.nameEn}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <span className="inline-block rounded bg-gold-bright px-1.5 py-0.5 text-[11px] font-bold text-night">{s.id}</span>
                  <p className="mt-2 font-display text-lg font-bold leading-snug text-[#f7efdc]">
                    {lang === "vi" ? s.nameVi : s.nameEn.replace(/^Season \d+: /, "")}
                  </p>
                  <p className="mt-1 text-xs text-white/60">{lang === "vi" ? s.tagVi : s.tagEn}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CẨM NANG MỚI NHẤT */}
      <section id="news" className="mx-auto max-w-7xl px-4 pb-8 pt-16 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">{t("Updates", "Cập nhật")}</p>
            <h2 className="section-title mt-2">{t("Latest guides", "Cẩm nang mới nhất")}</h2>
          </div>
          <Link href="/tra-cuu" className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-deep hover:underline">
            {t("Archives & glossary", "Kho tra cứu & thuật ngữ")}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <LatestGuides />
      </section>
    </div>
  );
}
