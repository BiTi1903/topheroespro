"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Clock, Image as ImageIcon, Info, X } from "lucide-react";
import { getSeasonById, type SeasonId } from "@/data/seasons";
import { getSeasonWorldContent, type StationType } from "@/data/seasons3d";
import SeasonGuideEmbed from "@/components/seasons/SeasonGuideEmbed";
import { useLanguage } from "@/context/LanguageContext";

interface StationModalProps {
  seasonId: SeasonId;
  stationType: StationType;
  onClose: () => void;
}

export default function StationModal({ seasonId, stationType, onClose }: StationModalProps) {
  const { lang, t } = useLanguage();
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  const season = getSeasonById(seasonId);
  const content = getSeasonWorldContent(seasonId);
  const stationMeta = content.stations.find((s) => s.type === stationType) ?? content.stations[0];
  const { theme } = season;

  const icon =
    stationType === "guide" ? (
      <BookOpen className="h-4 w-4" />
    ) : stationType === "gallery" ? (
      <ImageIcon className="h-4 w-4" />
    ) : (
      <Info className="h-4 w-4" />
    );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={lang === "vi" ? stationMeta.labelVi : stationMeta.labelEn}
      className="season-scope fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
    >
      <div
        className="relative flex max-h-[86vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border shadow-2xl"
        style={{
          backgroundColor: theme.surfaceBg,
          borderColor: theme.borderColor,
          color: theme.textPrimary,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Flat High-Contrast Modal Header */}
        <div
          className="flex items-start justify-between gap-4 border-b px-5 py-4 sm:px-7"
          style={{ backgroundColor: theme.surfaceAltBg, borderColor: theme.borderColor }}
        >
          <div>
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-xs font-semibold"
              style={{ backgroundColor: theme.badgeBg, color: theme.badgeText }}
            >
              {icon}
              <span>
                {season.code} · {lang === "vi" ? stationMeta.labelVi : stationMeta.labelEn}
              </span>
            </span>
            <h2 className="season-heading mt-2 text-xl sm:text-2xl" style={{ color: theme.textPrimary }}>
              {lang === "vi" ? season.nameVi : season.nameEn}
            </h2>
            <p className="mt-0.5 text-xs sm:text-sm" style={{ color: theme.textSecondary }}>
              {lang === "vi" ? stationMeta.landmarkVi : stationMeta.landmarkEn}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t("Close panel", "Đóng bảng nội dung")}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border transition hover:opacity-80 cursor-pointer"
            style={{
              backgroundColor: theme.surfaceBg,
              borderColor: theme.borderColor,
              color: theme.textPrimary,
            }}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Independently Scrollable Body (does not move 3D camera!) */}
        <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
          {/* 1. CẨM NANG MÙA */}
          {stationType === "guide" && (
            <>
              <div className="space-y-3">
                <p className="text-sm leading-7 sm:text-base" style={{ color: theme.textSecondary }}>
                  {lang === "vi" ? season.summaryVi : season.summaryEn}
                </p>

                <ul className="space-y-2.5 pt-1">
                  {(lang === "vi" ? season.highlightsVi : season.highlightsEn).map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed sm:text-base">
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0" style={{ color: theme.accentColor }} />
                      <span style={{ color: theme.textPrimary }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {season.guideDocId ? (
                <SeasonGuideEmbed guideId={season.guideDocId} theme={theme} />
              ) : (
                <div
                  className="flex items-start gap-3 rounded-xl border p-4"
                  style={{ backgroundColor: theme.surfaceAltBg, borderColor: theme.borderColor }}
                >
                  <Clock className="mt-0.5 h-5 w-5 shrink-0" style={{ color: theme.accentColor }} />
                  <div>
                    <div className="font-semibold text-sm" style={{ color: theme.textPrimary }}>
                      {t("Detailed Guide Status", "Nội dung đang cập nhật")}
                    </div>
                    <p className="mt-1 text-xs sm:text-sm" style={{ color: theme.textSecondary }}>
                      {t(
                        "In-depth walkthrough articles for this season are being updated and will be added directly here.",
                        "Nội dung đang cập nhật: bài hướng dẫn chuyên sâu theo từng tuần cho mùa này sẽ được bổ sung ngay trong bảng này."
                      )}
                    </p>
                  </div>
                </div>
              )}
            </>
          )}

          {/* 2. HÌNH ẢNH MÙA */}
          {stationType === "gallery" && (
            <>
              {content.gallery.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {content.gallery.map((item) => (
                    <button
                      key={item.src}
                      type="button"
                      onClick={() => setLightboxSrc(item.src)}
                      className="group overflow-hidden rounded-xl border text-left transition hover:shadow-md cursor-pointer"
                      style={{ backgroundColor: theme.surfaceAltBg, borderColor: theme.borderColor }}
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden bg-black/10">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.src}
                          alt={lang === "vi" ? item.captionVi : item.captionEn}
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-3 text-xs font-medium sm:text-sm" style={{ color: theme.textPrimary }}>
                        {lang === "vi" ? item.captionVi : item.captionEn}
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div
                  className="rounded-xl border p-6 text-center text-sm"
                  style={{ backgroundColor: theme.surfaceAltBg, borderColor: theme.borderColor, color: theme.textSecondary }}
                >
                  {t("Gallery updating", "Nội dung đang cập nhật")}
                </div>
              )}
            </>
          )}

          {/* 3. CHI TIẾT MÙA */}
          {stationType === "details" && (
            <>
              <div className="overflow-x-auto rounded-xl border" style={{ borderColor: theme.borderColor }}>
                <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                  <thead>
                    <tr style={{ backgroundColor: theme.tableHeaderBg, color: theme.tableHeaderText }}>
                      <th className="px-4 py-3 font-semibold">{t("Phase / Timing", "Giai đoạn / Mốc")}</th>
                      <th className="px-4 py-3 font-semibold">{t("Unlock / Event", "Nội dung chính")}</th>
                      <th className="px-4 py-3 font-semibold">{t("Details", "Chi tiết & Yêu cầu")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {season.milestones.map((m, idx) => (
                      <tr key={idx} className="border-t align-top" style={{ borderColor: theme.borderColor }}>
                        <td className="px-4 py-3 font-semibold whitespace-nowrap" style={{ color: theme.accentColor }}>
                          {lang === "vi" ? m.phaseVi : m.phaseEn}
                        </td>
                        <td className="px-4 py-3 font-semibold" style={{ color: theme.textPrimary }}>
                          {lang === "vi" ? m.titleVi : m.titleEn}
                        </td>
                        <td className="px-4 py-3 leading-relaxed" style={{ color: theme.textSecondary }}>
                          {lang === "vi" ? m.detailVi : m.detailEn}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {season.hasPendingGuide && (
                <div
                  className="rounded-xl border p-4 text-sm"
                  style={{ backgroundColor: theme.surfaceAltBg, borderColor: theme.borderColor, color: theme.textSecondary }}
                >
                  {t("Additional event tables are updating.", "Nội dung đang cập nhật cho các mốc sự kiện bổ sung.")}
                </div>
              )}

              <div className="flex flex-wrap gap-2.5 pt-1">
                {season.toolLinks.map((tool) => (
                  <Link
                    key={tool.href}
                    href={tool.href}
                    className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition hover:opacity-90"
                    style={{
                      backgroundColor: tool.primary ? theme.primaryBtnBg : theme.secondaryBtnBg,
                      color: tool.primary ? theme.primaryBtnText : theme.secondaryBtnText,
                      borderColor: tool.primary ? theme.primaryBtnBg : theme.borderColor,
                    }}
                  >
                    <span>{lang === "vi" ? tool.labelVi : tool.labelEn}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Fullscreen Image Lightbox inside Gallery */}
      {lightboxSrc && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setLightboxSrc(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxSrc(null)}
            aria-label={t("Close image", "Đóng ảnh phóng to")}
            className="absolute right-4 top-4 rounded-full bg-white/15 p-2 text-white hover:bg-white/25 cursor-pointer"
          >
            <X className="h-6 w-6" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={lightboxSrc}
            alt={t("Enlarged season image", "Ảnh mùa giải phóng to")}
            className="max-h-[88vh] max-w-full rounded-xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
