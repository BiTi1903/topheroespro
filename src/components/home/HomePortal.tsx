"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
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
import FactionShowcase from "@/components/home/FactionShowcase";
import SeasonShowcase from "@/components/home/SeasonShowcase";
import Reveal from "@/components/home/Reveal";
import { useLanguage } from "@/context/LanguageContext";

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

// Vị trí cố định cho tàn lửa bay (tránh random để không lệch khi hydrate)
const EMBERS = [
  [6, 0, 11, 30], [14, 3.2, 14, -20], [22, 6.5, 12, 40], [31, 1.4, 16, -30], [39, 8.1, 13, 25],
  [47, 4.6, 15, -15], [56, 2.2, 12, 35], [63, 7.3, 14, -40], [71, 0.8, 13, 20], [79, 5.5, 16, -25],
  [86, 3.9, 12, 30], [93, 6.9, 15, -10],
];

export default function HomePortal() {
  const { lang, t } = useLanguage();
  const reduce = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;
  const fade = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay, ease } };

  return (
    <div className="relative overflow-hidden">
      {/* 1. BANNER TOÀN MÀN HÌNH */}
      <section className="relative isolate flex items-center sm:min-h-[100svh] overflow-hidden bg-night text-white">
        <div className="absolute inset-0 -z-30 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/seasons/chronicle/s1-1200.webp"
            alt=""
            aria-hidden
            className="animate-kenburns h-full w-full object-cover opacity-45"
          />
        </div>
        <div className="absolute inset-0 -z-20 bg-gradient-to-r from-night via-night/85 to-night/40" />
        <div className="absolute inset-0 -z-20 bg-gradient-to-t from-night via-transparent to-night/70" />
        <div aria-hidden className="absolute -left-40 top-1/3 -z-10 h-[520px] w-[520px] rounded-full bg-gold-bright/10 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          {EMBERS.map(([left, delay, dur, drift], i) => (
            <span
              key={i}
              className="ember"
              style={{ left: `${left}%`, animationDelay: `${delay}s`, animationDuration: `${dur}s`, ["--drift" as string]: `${drift}px` }}
            />
          ))}
        </div>

        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 pb-16 pt-28 sm:px-6 sm:pb-24 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:px-8">
          <div>
            <motion.p {...fade(0.05)} className="eyebrow !text-gold-bright">
              {t("Vietnamese community guide", "Cẩm nang cộng đồng Việt Nam")}
            </motion.p>
            <motion.h1
              {...fade(0.15)}
              className="mt-5 font-display text-[2.6rem] font-bold leading-[1.08] text-[#f7efdc] sm:text-6xl lg:text-[4.4rem]"
            >
              {t("Build your castle,", "Xây pháo đài,")}
              <span className="text-gold-shimmer block pb-1">
                {t("conquer every season", "chinh phục mọi mùa giải")}
              </span>
            </motion.h1>
            <motion.p {...fade(0.28)} className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
              {t(
                "Starter roadmap, three hero factions, five seasons and every upgrade calculator — in one place.",
                "Lộ trình tân thủ, ba hệ Anh Hùng, năm mùa giải và toàn bộ công cụ tính nâng cấp — gọn trong một nơi."
              )}
            </motion.p>

            <motion.div {...fade(0.4)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={SITE.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-fantasy-gold !px-7 !py-3.5 text-sm uppercase tracking-wider"
              >
                <span>{t("Play Now", "Chơi Ngay")}</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <Link href="/mua-giai" className="btn-ghost !px-7 !py-3.5 text-sm uppercase tracking-wider">
                <Trophy className="h-4 w-4 text-gold-bright" />
                <span>{t("Season guides", "Cẩm nang mùa giải")}</span>
              </Link>
            </motion.div>

            <motion.dl {...fade(0.52)} className="mt-12 grid max-w-md grid-cols-3 border-t border-white/10 pt-6">
              {[
                ["32", t("Heroes", "Anh Hùng")],
                ["5", t("Seasons", "Mùa giải")],
                [String(TOOLS.length), t("Calculators", "Công cụ tính")],
              ].map(([n, label], i) => (
                <div key={label} className={i ? "border-l border-white/10 pl-5" : ""}>
                  <dt className="sr-only">{label}</dt>
                  <dd className="font-display text-3xl font-bold text-gold-bright">{n}</dd>
                  <dd className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50">{label}</dd>
                </div>
              ))}
            </motion.dl>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, x: 30, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease }}
            className="relative"
          >
            <div aria-hidden className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-gold-bright/25 via-transparent to-transparent blur-2xl" />
            <div className="ornate-corners">
              <span aria-hidden className="corner tl" />
              <span aria-hidden className="corner tr" />
              <span aria-hidden className="corner bl" />
              <span aria-hidden className="corner br" />
            <figure className="shine-sweep relative overflow-hidden rounded-2xl border border-gold-bright/35 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.7)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/art/hero-adventure-960.webp"
                srcSet="/images/art/hero-adventure-960.webp 960w, /images/art/hero-adventure-1600.webp 1600w"
                sizes="(min-width: 1024px) 600px, 90vw"
                width={1600}
                height={900}
                alt={t("Top Heroes world", "Thế giới Top Heroes")}
                fetchPriority="high"
                className="aspect-[16/10] w-full object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-night/90 to-transparent px-5 pb-4 pt-10 text-xs font-semibold uppercase tracking-[0.16em] text-white/75">
                <span>Top Heroes · Kingdom Saga</span>
                <span className="text-gold-bright">S1 – S5</span>
              </figcaption>
            </figure>
            </div>
          </motion.div>
        </div>

        <a
          href="#ba-he"
          aria-label={t("Scroll down", "Cuộn xuống")}
          className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/50 transition hover:text-gold-bright sm:flex"
        >
          {t("Scroll", "Cuộn")}
          <span className="grid h-9 w-6 justify-center rounded-full border border-white/25 pt-2">
            <span className="animate-scroll-cue block h-2 w-0.5 rounded-full bg-gold-bright" />
          </span>
        </a>
      </section>

      {/* 2. BA HỆ ANH HÙNG */}
      <div id="ba-he">
        <FactionShowcase />
      </div>

      {/* 3. MÙA GIẢI — sân khấu chuyển cảnh */}
      <section id="mua-giai" className="bg-night py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow !text-gold-bright">{t("Campaign map", "Bản đồ chiến dịch")}</p>
              <h2 className="mt-3 font-display text-3xl font-bold text-[#f7efdc] sm:text-4xl">
                {t("Five seasons, five realms", "Năm mùa giải, năm vùng đất")}
              </h2>
            </div>
            <Link href="/mua-giai" className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-bright hover:underline">
              {t("All seasons", "Xem tất cả mùa giải")}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>
          <Reveal delay={0.1}>
            <SeasonShowcase seasons={SEASONS_ROADMAP.filter((s) => s.id !== "S0")} />
          </Reveal>
        </div>
      </section>

      {/* 4. LỘ TRÌNH TÂN THỦ */}
      <section id="tan-thu" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <Reveal className="mb-10 max-w-2xl">
          <p className="eyebrow">{t("Getting started", "Nhập môn")}</p>
          <h2 className="section-title mt-3 sm:!text-4xl">{t("4 steps to start strong", "4 bước nhập môn cho tân thủ")}</h2>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-2">
          {BEGINNER_STEPS.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.step} delay={i * 0.06}>
                <Link href={item.href} className="card card-hover group relative flex h-full gap-5 overflow-hidden p-6">
                  <span aria-hidden className="pointer-events-none absolute -bottom-8 right-3 font-display text-[6.5rem] font-bold leading-none text-[#141927]/[0.04]">
                    {item.step}
                  </span>
                  <span className="icon-rune grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-night text-gold-bright group-hover:bg-night-3">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="relative min-w-0">
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-gold">{t("Step", "Bước")} {Number(item.step)}</span>
                    <span className="mt-1 block font-display text-lg font-bold text-[#141927] group-hover:text-gold-deep">
                      {lang === "vi" ? item.titleVi : item.titleEn}
                    </span>
                    <span className="mt-1.5 block text-sm leading-relaxed text-ink-soft">
                      {lang === "vi" ? item.descVi : item.descEn}
                    </span>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-deep">
                      {lang === "vi" ? item.ctaVi : item.ctaEn}
                      <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                    </span>
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 5. CẨM NANG MỚI NHẤT */}
      <section id="news" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 sm:pb-24 lg:px-8">
        <Reveal className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">{t("Updates", "Cập nhật")}</p>
            <h2 className="section-title mt-3 sm:!text-4xl">{t("Latest guides", "Cẩm nang mới nhất")}</h2>
          </div>
          <Link href="/tra-cuu" className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-deep hover:underline">
            {t("Archives & glossary", "Kho tra cứu & thuật ngữ")}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Reveal>
        <Reveal delay={0.08}>
          <LatestGuides />
        </Reveal>
      </section>

      {/* 6. KÊU GỌI CHƠI */}
      <section className="relative isolate overflow-hidden bg-night py-20 text-center text-white sm:py-24">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/seasons/chronicle/s5-1200.webp" alt="" aria-hidden loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-night via-night/70 to-night" />
        <Reveal className="mx-auto max-w-2xl px-4">
          <p className="eyebrow justify-center !text-gold-bright">{t("Your kingdom awaits", "Vương quốc đang chờ")}</p>
          <h2 className="mt-4 font-display text-3xl font-bold text-[#f7efdc] sm:text-5xl">
            {t("Ready to raise your banner?", "Sẵn sàng giương cờ xuất trận?")}
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-white/65">
            {t("Download Top Heroes and put every guide here to work.", "Tải Top Heroes và áp dụng ngay mọi cẩm nang ở đây.")}
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={SITE.downloadUrl} target="_blank" rel="noopener noreferrer" className="btn-fantasy-gold !px-8 !py-3.5 text-sm uppercase tracking-wider">
              {t("Play Now", "Chơi Ngay")}
              <ExternalLink className="h-4 w-4" />
            </a>
            <Link href="/cong-cu" className="btn-ghost !px-8 !py-3.5 text-sm uppercase tracking-wider">
              {t("Open the tools", "Mở kho công cụ")}
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
