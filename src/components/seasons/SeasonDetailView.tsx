"use client";

import { useEffect, useState } from "react";
import RealmStage from "./RealmStage";
import Link from "next/link";
import {

  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  List,
  Wrench,
} from "lucide-react";
import { SEASONS_DATA, type SeasonEntry } from "@/data/seasons";
import SeasonGuideEmbed from "@/components/seasons/SeasonGuideEmbed";
import { useLanguage } from "@/context/LanguageContext";

interface SeasonDetailViewProps {
  season: SeasonEntry;
}

export default function SeasonDetailView({ season }: SeasonDetailViewProps) {
  const { lang, t } = useLanguage();
  const { theme } = season;
  const [reading, setReading] = useState(false);
  useEffect(() => {
    function syncPanel() {
      const id = window.location.hash.slice(1);
      const target = document.getElementById(id);
      const open = Boolean(target?.closest("#noi-dung-mua"));
      setReading(open);
      requestAnimationFrame(() => {
        if (open && target) {
          target.scrollIntoView({ block: "start", behavior: "instant" });
          document.getElementById("noi-dung-mua")?.focus({ preventScroll: true });
        } else if (id === "scene") {
          document.querySelector<HTMLAnchorElement>(".realm-enter")?.focus();
        }
      });
    }
    syncPanel();
    window.addEventListener("hashchange", syncPanel);
    return () => window.removeEventListener("hashchange", syncPanel);
  }, [season.id]);

  return (
    <div className="season-scope" style={{ backgroundColor: theme.pageBg, color: theme.textPrimary }}>
      <div id="scene" hidden={reading}><RealmStage season={season} /></div>
      <div hidden={!reading} className="realm-reader">
        <div id="noi-dung-mua" tabIndex={-1} className="mx-auto max-w-5xl space-y-6 px-4 pb-16 pt-24 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <a href="#scene" className="inline-flex w-fit items-center gap-2 font-semibold underline-offset-4 hover:underline">
              <ArrowLeft size={16} />
              <span>{t("Back to 3D realm", "Trở về chiến trường 3D")} · {season.code}</span>
            </a>

            <nav aria-label={t("Switch season guide", "Chuyển cẩm nang mùa giải")} className="flex items-center gap-1.5 overflow-x-auto pb-0.5 sm:pb-0">
              {SEASONS_DATA.map((item) => {
                const active = item.id === season.id;
                return (
                  <Link
                    key={item.id}
                    href={`${item.href}#noi-dung-mua`}
                    aria-current={active ? "page" : undefined}
                    className="inline-flex shrink-0 items-center justify-center rounded-xl border px-3.5 py-1.5 text-xs font-bold tracking-wider transition-colors"
                    style={{
                      backgroundColor: active ? theme.switcherActiveBg : theme.switcherIdleBg,
                      color: active ? theme.switcherActiveText : theme.switcherIdleText,
                      borderColor: active ? theme.switcherActiveBg : theme.borderColor,
                    }}
                  >
                    {item.code}
                  </Link>
                );
              })}
            </nav>
          </div>
          {/* Overview + Quick Table of Contents */}
          <section
            className="grid gap-5 rounded-2xl border p-5 sm:p-7 lg:grid-cols-[1.45fr_0.85fr]"
            style={{ backgroundColor: theme.surfaceBg, borderColor: theme.borderColor }}
          >
            <div>
              <h2 className="season-heading text-xl sm:text-2xl" style={{ color: theme.textPrimary }}>
                {t(`About ${season.code}`, `Tổng Quan Mùa ${season.code}`)}
              </h2>
              <p className="mt-3 text-sm leading-7 sm:text-base" style={{ color: theme.textSecondary }}>
                {lang === "vi" ? season.summaryVi : season.summaryEn}
              </p>
            </div>

            <nav
              aria-label={t("Page contents", "Mục lục trang mùa giải")}
              className="rounded-xl border p-4"
              style={{ backgroundColor: theme.surfaceAltBg, borderColor: theme.borderColor }}
            >
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider" style={{ color: theme.accentColor }}>
                <List className="h-4 w-4" />
                <span>{t("On This Page", "Mục Lục Nhanh")}</span>
              </div>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <a href="#moc-mo-khoa" className="underline-offset-4 hover:underline" style={{ color: theme.textPrimary }}>
                    1. {t("Milestones & Events", "Mốc mở khóa & sự kiện")}
                  </a>
                </li>
                <li>
                  <a href="#diem-nhan" className="underline-offset-4 hover:underline" style={{ color: theme.textPrimary }}>
                    2. {t("Key Objectives", "Điểm nhấn & mục tiêu")}
                  </a>
                </li>
                {season.guideDocId && (
                  <li>
                    <a href="#cam-nang-chi-tiet" className="underline-offset-4 hover:underline" style={{ color: theme.textPrimary }}>
                      3. {t("Detailed Season 3 Guide", "Cẩm nang chi tiết Mùa 3")}
                    </a>
                  </li>
                )}
                {season.hasPendingGuide && (
                  <li>
                    <a href="#cam-nang-cap-nhat" className="underline-offset-4 hover:underline" style={{ color: theme.textPrimary }}>
                      3. {t("Detailed Guide Status", "Cẩm nang chi tiết")}
                    </a>
                  </li>
                )}
                <li>
                  <a href="#cong-cu-mua" className="underline-offset-4 hover:underline" style={{ color: theme.textPrimary }}>
                    4. {t("Related Calculators", "Công cụ hỗ trợ")}
                  </a>
                </li>
              </ul>
            </nav>
          </section>

          {/* Verified Milestones & Events Table (Flat High-Contrast Surface) */}
          <section
            id="moc-mo-khoa"
            className="scroll-mt-24 rounded-2xl border p-5 sm:p-7"
            style={{ backgroundColor: theme.surfaceBg, borderColor: theme.borderColor }}
          >
            <h2 className="season-heading text-xl sm:text-2xl" style={{ color: theme.textPrimary }}>
              {t(`Verified Milestones & Events (${season.code})`, `Mốc Mở Khóa & Sự Kiện (${season.code})`)}
            </h2>

            <div className="mt-4 overflow-x-auto rounded-xl border" style={{ borderColor: theme.borderColor }}>
              <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                <thead>
                  <tr style={{ backgroundColor: theme.tableHeaderBg, color: theme.tableHeaderText }}>
                    <th className="px-4 py-3 font-semibold">{t("Phase / Timing", "Giai đoạn / Mốc")}</th>
                    <th className="px-4 py-3 font-semibold">{t("Unlock / Event", "Nội dung chính")}</th>
                    <th className="px-4 py-3 font-semibold">{t("Details", "Chi tiết & Yêu cầu")}</th>
                  </tr>
                </thead>
                <tbody>
                  {season.milestones.map((m, idx) => (
                    <tr
                      key={idx}
                      className="border-t align-top"
                      style={{ borderColor: theme.borderColor }}
                    >
                      <td className="px-4 py-3.5 font-semibold whitespace-nowrap" style={{ color: theme.accentColor }}>
                        {lang === "vi" ? m.phaseVi : m.phaseEn}
                      </td>
                      <td className="px-4 py-3.5 font-semibold" style={{ color: theme.textPrimary }}>
                        {lang === "vi" ? m.titleVi : m.titleEn}
                      </td>
                      <td className="px-4 py-3.5 leading-relaxed" style={{ color: theme.textSecondary }}>
                        {lang === "vi" ? m.detailVi : m.detailEn}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Highlights & Checklist */}
          <section
            id="diem-nhan"
            className="scroll-mt-24 rounded-2xl border p-5 sm:p-7"
            style={{ backgroundColor: theme.surfaceBg, borderColor: theme.borderColor }}
          >
            <h2 className="season-heading text-xl sm:text-2xl" style={{ color: theme.textPrimary }}>
              {t(`Key Objectives in ${season.code}`, `Điểm Nhấn & Mục Tiêu Mùa ${season.code}`)}
            </h2>
            <ul className="mt-4 space-y-3">
              {(lang === "vi" ? season.highlightsVi : season.highlightsEn).map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed sm:text-base">
                  <CheckCircle2
                    className="mt-1 h-4 w-4 shrink-0"
                    style={{ color: theme.accentColor }}
                  />
                  <span style={{ color: theme.textPrimary }}>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* S3 Embedded Detailed Guide */}
          {season.guideDocId && (
            <SeasonGuideEmbed guideId={season.guideDocId} theme={theme} />
          )}

          {/* S4 / S5 Pending Detailed Guide Notice */}
          {season.hasPendingGuide && (
            <section
              id="cam-nang-cap-nhat"
              className="scroll-mt-24 rounded-2xl border p-5 sm:p-7"
              style={{ backgroundColor: theme.surfaceAltBg, borderColor: theme.borderColor }}
            >
              <div className="flex items-start gap-3.5">
                <span
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-xl"
                  style={{ backgroundColor: theme.badgeBg, color: theme.badgeText }}
                >
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="season-heading text-xl" style={{ color: theme.textPrimary }}>
                    {t("Guide Updating", "Cẩm nang đang cập nhật")}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed sm:text-base" style={{ color: theme.textSecondary }}>
                    {t(
                      `Detailed event schedules and walkthrough articles for ${season.code} are being compiled from verified sources and will appear right here.`,
                      `Cẩm nang đang cập nhật: lịch sự kiện chi tiết theo từng tuần và bài hướng dẫn chuyên sâu cho Mùa ${season.code} sẽ được bổ sung ngay tại đây khi có dữ liệu xác thực.`
                    )}
                  </p>
                </div>
              </div>
            </section>
          )}

          {/* Related Repo Tools & Calculators */}
          <section
            id="cong-cu-mua"
            className="scroll-mt-24 rounded-2xl border p-5 sm:p-7"
            style={{ backgroundColor: theme.surfaceBg, borderColor: theme.borderColor }}
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider" style={{ color: theme.accentColor }}>
              <Wrench className="h-4 w-4" />
              <span>{t("Preparation Tools", "Công Cụ Chuẩn Bị")}</span>
            </div>
            <h2 className="season-heading mt-1.5 text-xl sm:text-2xl" style={{ color: theme.textPrimary }}>
              {t(`Calculators for ${season.code}`, `Công Cụ Hữu Ích Cho Mùa ${season.code}`)}
            </h2>

            <div className="mt-4 flex flex-wrap gap-3">
              {season.toolLinks.map((tool) => (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition hover:opacity-90"
                  style={{
                    backgroundColor: tool.primary ? theme.primaryBtnBg : theme.secondaryBtnBg,
                    color: tool.primary ? theme.primaryBtnText : theme.secondaryBtnText,
                    borderColor: tool.primary ? theme.primaryBtnBg : theme.borderColor,
                  }}
                >
                  {tool.primary ? <BookOpen className="h-4 w-4" /> : null}
                  <span>{lang === "vi" ? tool.labelVi : tool.labelEn}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
