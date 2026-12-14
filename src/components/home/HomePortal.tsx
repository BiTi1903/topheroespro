"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import {
  Compass,
  Castle,
  Swords,
  Users,
  ExternalLink,
  ArrowRight,
} from "lucide-react";
import RealmParticles from "@/components/seasons/RealmParticles";
import Kingdom from "./Kingdom";
import { SITE } from "@/data/site";
import LatestGuides from "@/components/home/LatestGuides";
import FactionShowcase from "@/components/home/FactionShowcase";
import SeasonShowcase from "@/components/home/SeasonShowcase";
import BattleCinema from "@/components/home/BattleCinema";
import Reveal from "@/components/home/Reveal";
import { useLanguage } from "@/context/LanguageContext";

const BEGINNER_STEPS = [
  {
    step: "01",
    icon: Castle,
    titleVi: "Xây pháo đài và công trình chính",
    titleEn: "Build Your Castle & Core Buildings",
    descVi:
      "Dành tài nguyên đầu game cho Pháo Đài, Viện Nghiên Cứu, Sân Tập và Trại Lính Liên Minh. Các công trình phụ có thể nâng sau.",
    descEn:
      "Prioritize your Castle alongside Research Cottage, Training Ground, and Barracks instead of spreading resources thin early.",
    href: "/tra-cuu/lau-dai",
    ctaVi: "Xem lộ trình Pháo Đài",
    ctaEn: "Castle Roadmap",
    image: "/images/seasons/chronicle/s0-1200.webp",
  },
  {
    step: "02",
    icon: Users,
    titleVi: "Chọn hệ anh hùng",
    titleEn: "Pick One of the 3 Hero Systems",
    descVi:
      "Tập trung dồn Mảnh Anh Hùng cho một đội hình cùng hệ (Liên Minh, Bộ Tộc hoặc Thiên Nhiên) để kích hoạt cộng hưởng chỉ số cao nhất.",
    descEn:
      "Focus Hero Shards on a single system (League, Horde, or Nature) to unlock maximum full-team aura bonuses.",
    href: "/doi-hinh",
    ctaVi: "Lập đội sáu tướng",
    ctaEn: "Build a team of six",
    image: "/images/art/company.webp",
  },
  {
    step: "03",
    icon: Swords,
    titleVi: "Cường hóa và đột phá trang bị",
    titleEn: "Upgrade Gear, Promotion & Exclusive Gear",
    descVi:
      "Cường hóa Trang Bị Anh Hùng lên cấp 40, Đột Phá Sao và chuẩn bị sẵn vật phẩm Tăng Bậc cho Trang Bị Lãnh Chúa trước khi sang Mùa S2.",
    descEn:
      "Enhance Hero Gear to LVL 40, promote stars, and stock up Lord Gear materials ahead of Season 2.",
    href: "/tra-cuu/trang-bi",
    ctaVi: "Mở bảng Trang Bị",
    ctaEn: "Open Gear Ledger",
    image: "/images/seasons/chronicle/s3-1200.webp",
  },
  {
    step: "04",
    icon: Compass,
    titleVi: "Vào liên minh, săn dị quái và bí bảo",
    titleEn: "Join an Alliance, Hunt Behemoths & Relics",
    descVi:
      "Tham gia liên minh hoạt động mạnh để nhận hỗ trợ tăng tốc xây dựng, tập kết Dị Quái, mở Bí Bảo và tham gia chiến tranh KvK.",
    descEn:
      "Join an active alliance for construction help, Behemoth rallies, Relic unlocks, and KvK rewards.",
    href: "/cong-cu",
    ctaVi: "Mở kho Công Cụ",
    ctaEn: "Open Tools Hub",
    image: "/images/art/treasury.webp",
  },
];

export default function HomePortal() {
  const { t } = useLanguage();
  const [chapter, setChapter] = useState(0);
  return (
    <div className="relative overflow-hidden">
      <Kingdom />
      <section id="tan-thu" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Reveal className="mb-10 max-w-2xl">
          <p className="eyebrow">{t("Getting started", "Nhập môn")}</p>
          <h2 className="section-title mt-3 sm:!text-4xl">{t("4 steps to start strong", "4 bước khởi đầu cho tân thủ")}</h2>
        </Reveal>

        <Reveal className="journey">
          {BEGINNER_STEPS.map((step, i) => {
            const Icon = step.icon;
            const active = chapter === i;
            return (
              <Fragment key={step.step}>
                <button
                  className="journey-choice"
                  aria-pressed={active}
                  onClick={event => {
                    const button = event.currentTarget;
                    setChapter(i);
                    requestAnimationFrame(() => {
                      if (button.getBoundingClientRect().top < 82) button.scrollIntoView({ block: "start" });
                    });
                  }}
                >
                  <Icon size={23} aria-hidden />
                  <span>
                    <small>{t("Step", "Bước")} {step.step}</small>
                    {t(step.titleEn, step.titleVi)}
                  </span>
                  <ArrowRight size={18} aria-hidden />
                </button>
                {active && (
                  <div className="journey-stage">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={step.image} alt="" loading="lazy" />
                    <div className="rise-in">
                      <p>{t(step.descEn, step.descVi)}</p>
                      <Link href={step.href}>
                        {t(step.ctaEn, step.ctaVi)} <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                )}
              </Fragment>
            );
          })}
        </Reveal>
      </section>

      <div id="ba-he">
        <FactionShowcase />
      </div>

      <div id="gioi-thieu">
        <BattleCinema compact />
      </div>

      <section id="mua-giai" className="bg-night py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow !text-gold-bright">{t("Campaign map", "Bản đồ chiến dịch")}</p>
              <h2 className="mt-3 font-display text-3xl font-bold text-[#f7efdc] sm:text-4xl">
                {t("From the Royal City to the Sea of Clouds", "Từ Vương Thành đến Vân Hải")}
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

      <section className="relative isolate overflow-hidden bg-night py-20 text-center text-white sm:py-24">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/seasons/chronicle/s5-1200.webp" alt="" aria-hidden loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-night via-night/50 to-night" />
        <RealmParticles realm="s5" />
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
