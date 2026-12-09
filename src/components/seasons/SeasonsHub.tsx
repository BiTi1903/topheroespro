"use client";

import Link from "next/link";
import { ArrowRight, Compass, Trophy } from "lucide-react";
import { SEASONS_DATA } from "@/data/seasons";
import { useLanguage } from "@/context/LanguageContext";

export default function SeasonsHub() {
  const { lang, t } = useLanguage();

  return (
    <div className="season-scope mx-auto max-w-7xl px-4 pb-16 pt-24 sm:px-6 sm:pt-28 lg:px-8">
      {/* Header */}
      <header className="mb-8 max-w-3xl sm:mb-10">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFE3CC] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#5A3214]">
          <Trophy className="h-3.5 w-3.5 text-[#9C4F30]" />
          {t("Campaign Chronicles · S1 – S5", "Biên Niên Sử Mùa Giải · S1 – S5")}
        </span>
        <h1 className="season-heading mt-3 text-3xl leading-tight text-[#1E1B2E] sm:text-5xl">
          {t("FIVE REALMS OF TOP HEROES", "NĂM MÙA GIẢI TOP HEROES")}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#474156] sm:text-base">
          {t(
            "Select any campaign below to step into its realm, view verified milestones, and open its season guide.",
            "Chọn một chiến dịch bên dưới để bước vào vùng đất riêng của mùa đó, xem các mốc mở khóa và đọc ngay cẩm nang tương ứng."
          )}
        </p>
      </header>

      {/* 5 Illustrated Campaign Cards (S1 -> S5, Unified Castle Gate Motif & Title Placement) */}
      <section aria-label={t("Seasons S1 to S5", "Danh sách 5 mùa giải S1 đến S5")}>
        <div className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SEASONS_DATA.map((season) => {
            const isLightHero = season.id === "s5";
            return (
              <Link
                key={season.id}
                href={season.href}
                className="group relative flex flex-col overflow-hidden rounded-2xl border shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg"
                style={{
                  borderColor: season.theme.borderColor,
                  backgroundColor: season.theme.surfaceBg,
                }}
              >
                {/* Illustrated Campaign Scene with Dedicated Mobile Crop */}
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <picture>
                    <source media="(max-width: 639px)" srcSet={season.mobileImage} />
                    <img
                      src={season.desktopImage}
                      alt={lang === "vi" ? season.imageAltVi : season.imageAltEn}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </picture>

                  {/* Consistent Scrim & Unified Title Placement Across All 5 Cards */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background: isLightHero
                        ? "linear-gradient(to top, rgba(250,248,242,0.96) 0%, rgba(250,248,242,0.72) 42%, rgba(250,248,242,0.06) 78%)"
                        : season.theme.heroScrim,
                    }}
                  />

                  {/* Top Row: Season Number Pill + Status Badge */}
                  <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between gap-2">
                    <span
                      className="rounded-lg px-2.5 py-1 text-xs font-bold tracking-wider shadow-sm"
                      style={{
                        backgroundColor: season.theme.primaryBtnBg,
                        color: season.theme.primaryBtnText,
                      }}
                    >
                      {season.code}
                    </span>
                    <span
                      className="rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-sm"
                      style={{
                        backgroundColor: season.theme.badgeBg,
                        color: season.theme.badgeText,
                      }}
                    >
                      {lang === "vi" ? season.statusBadgeVi : season.statusBadgeEn}
                    </span>
                  </div>

                  {/* Unified Bottom Title Placement (HTML rendered for crispness & i18n) */}
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <h2
                      className="season-heading text-xl leading-snug sm:text-2xl"
                      style={{ color: season.theme.heroTitleColor }}
                    >
                      {lang === "vi" ? season.nameVi : season.nameEn}
                    </h2>
                  </div>
                </div>

                {/* Flat Readable Card Footer */}
                <div
                  className="flex flex-1 flex-col justify-between gap-4 p-4 sm:p-5"
                  style={{ backgroundColor: season.theme.surfaceBg }}
                >
                  <p className="text-sm leading-relaxed" style={{ color: season.theme.textSecondary }}>
                    {lang === "vi" ? season.sceneCaptionVi : season.sceneCaptionEn}
                  </p>

                  <div
                    className="inline-flex items-center gap-1.5 text-sm font-semibold"
                    style={{ color: season.theme.textPrimary }}
                  >
                    <span>
                      {t(`Enter ${season.code}`, `Khám phá ${season.code}`)}
                    </span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Compact Pre-Season (Giai Đoạn Tân Thủ) Entry Strip */}
      <aside className="mt-8 rounded-2xl border border-[#DFC9A6] bg-[#FBF5E8] p-5 sm:p-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3.5">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#E7C99B] text-[#3B1E11]">
              <Compass className="h-5 w-5" />
            </span>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#7A3F20]">
                {t("Before Season 1", "Trước Mùa 1")}
              </div>
              <h2 className="season-heading text-lg text-[#3B1E11] sm:text-xl">
                {t("Beginner Phase", "Giai Đoạn Tân Thủ")}
              </h2>
              <p className="mt-1 text-sm text-[#5E3421]">
                {t(
                  "New server opening steps: clear adventure fog, build Castle & Research Cottage, and choose 1 of 3 Hero Systems.",
                  "Khởi đầu máy chủ mới: khám phá bản đồ, nâng Pháo Đài, Viện Nghiên Cứu, Sân Tập và chọn 1 trong 3 hệ Anh Hùng."
                )}
              </p>
            </div>
          </div>

          <Link
            href="/#tan-thu"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#9C4F30] px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
          >
            <span>{t("Beginner Roadmap", "Xem Lộ Trình Tân Thủ")}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </aside>
    </div>
  );
}
