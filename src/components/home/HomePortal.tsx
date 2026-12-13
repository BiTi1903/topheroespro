"use client";

import Link from "next/link";
import {

  Compass,
  Castle,
  Swords,
  Users,
  ExternalLink,
  ArrowRight,
} from "lucide-react";
import Kingdom from "./Kingdom";
import { SITE } from "@/data/site";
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
    href: "/doi-hinh",
    ctaVi: "Xem đội hình gợi ý",
    ctaEn: "See suggested lineups",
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

export default function HomePortal() {
  const { lang, t } = useLanguage();
  return (
    <div className="relative overflow-hidden">
      <Kingdom />
      {/* 4. LỘ TRÌNH TÂN THỦ */}
      <section id="tan-thu" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Reveal className="mb-10 max-w-2xl">
          <p className="eyebrow">{t("Getting started", "Nhập môn")}</p>
          <h2 className="section-title mt-3 sm:!text-4xl">{t("4 steps to start strong", "4 bước nhập môn cho tân thủ")}</h2>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-2">
          {BEGINNER_STEPS.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.step} delay={i * 0.06}>
                <Link href={item.href} className="card card-hover group relative flex h-full gap-3 sm:gap-5 overflow-hidden p-4 sm:p-6">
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

      {/* 2. BA HỆ ANH HÙNG */}
      <div id="ba-he">
        <FactionShowcase />
      </div>

      {/* 3. MÙA GIẢI — sân khấu chuyển cảnh */}
      <section id="mua-giai" className="bg-night py-12 text-white sm:py-16">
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
            <SeasonShowcase />
          </Reveal>
        </div>
      </section>

      {/* 5. CẨM NANG MỚI NHẤT */}
      <section id="news" className="pt-14 mx-auto max-w-7xl px-4 pb-20 sm:px-6 sm:pb-24 lg:px-8">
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
