"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { doc, getDoc } from "firebase/firestore";
import { BookOpen, ExternalLink, List, X } from "lucide-react";
import { db } from "@/firebase-db";
import type { Guide } from "@/app/guides/[id]/types/guide";
import type { SeasonTheme } from "@/data/seasons";
import { useLanguage } from "@/context/LanguageContext";

interface SeasonGuideEmbedProps {
  guideId: string;
  theme: SeasonTheme;
}

export default function SeasonGuideEmbed({ guideId, theme }: SeasonGuideEmbedProps) {
  const { t } = useLanguage();
  const [guide, setGuide] = useState<Guide | null>(null);
  const [loading, setLoading] = useState(true);
  const [modalImage, setModalImage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const fetchGuide = async () => {
      try {
        const docRef = doc(db, "guides", guideId);
        const docSnap = await getDoc(docRef);
        if (active) {
          if (docSnap.exists()) {
            setGuide({ id: docSnap.id, ...docSnap.data() } as Guide);
          } else {
            setGuide(null);
          }
        }
      } catch {
        if (active) setGuide(null);
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchGuide();
    return () => {
      active = false;
    };
  }, [guideId]);

  if (loading) {
    return (
      <section
        id="cam-nang-chi-tiet"
        className="rounded-2xl border p-6 sm:p-8"
        style={{ backgroundColor: theme.surfaceBg, borderColor: theme.borderColor }}
      >
        <div className="flex items-center gap-2.5 text-sm font-semibold" style={{ color: theme.accentColor }}>
          <BookOpen className="h-4 w-4" />
          <span>{t("Loading Season 3 detailed guide...", "Đang tải cẩm nang chi tiết Mùa S3...")}</span>
        </div>
        <div className="mt-4 space-y-3">
          <div className="h-5 w-2/3 rounded opacity-20" style={{ backgroundColor: theme.textSecondary }} />
          <div className="h-4 w-full rounded opacity-15" style={{ backgroundColor: theme.textSecondary }} />
          <div className="h-4 w-5/6 rounded opacity-15" style={{ backgroundColor: theme.textSecondary }} />
        </div>
      </section>
    );
  }

  if (!guide) {
    return (
      <section
        id="cam-nang-chi-tiet"
        className="rounded-2xl border p-6 sm:p-8"
        style={{ backgroundColor: theme.surfaceBg, borderColor: theme.borderColor }}
      >
        <h2 className="season-heading text-xl sm:text-2xl" style={{ color: theme.accentColor }}>
          {t("Season 3 Detailed Guide", "Cẩm Nang Chi Tiết Mùa S3")}
        </h2>
        <p className="mt-2 text-sm leading-relaxed" style={{ color: theme.textSecondary }}>
          {t(
            "Unable to load the embedded guide right now. You can open the full Season 3 guide page directly below.",
            "Hiện chưa tải được nội dung nhúng từ máy chủ dữ liệu. Bạn có thể mở trực tiếp trang cẩm nang Mùa 3 bên dưới."
          )}
        </p>
        <div className="mt-4">
          <Link
            href={`/guides/${guideId}`}
            className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition hover:opacity-90"
            style={{ backgroundColor: theme.primaryBtnBg, color: theme.primaryBtnText }}
          >
            <BookOpen className="h-4 w-4" />
            <span>{t("Open Full S3 Guide", "Mở Cẩm Nang Mùa 3")}</span>
            <ExternalLink className="h-4 w-4" />
          </Link>
        </div>
      </section>
    );
  }

  const sections = guide.sections ?? [];

  return (
    <section
      id="cam-nang-chi-tiet"
      className="space-y-6 rounded-2xl border p-5 sm:p-8"
      style={{ backgroundColor: theme.surfaceBg, borderColor: theme.borderColor }}
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b pb-5" style={{ borderColor: theme.borderColor }}>
        <div>
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
            style={{ backgroundColor: theme.badgeBg, color: theme.badgeText }}
          >
            <BookOpen className="h-3.5 w-3.5" />
            {t("Official Repo Guide · Season 3", "Cẩm Nang Chi Tiết Trong Dự Án · Mùa 3")}
          </span>
          <h2 className="season-heading mt-3 text-2xl sm:text-3xl" style={{ color: theme.textPrimary }}>
            {guide.title}
          </h2>
          {guide.description && (
            <p className="mt-2 max-w-2xl text-sm leading-relaxed" style={{ color: theme.textSecondary }}>
              {guide.description}
            </p>
          )}
          {guide.time && (
            <p className="mt-1.5 text-xs" style={{ color: theme.textSecondary }}>
              {t("Updated", "Cập nhật")}: {guide.time}
            </p>
          )}
        </div>

        <Link
          href={`/guides/${guideId}`}
          className="inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition hover:opacity-90"
          style={{
            backgroundColor: theme.secondaryBtnBg,
            color: theme.secondaryBtnText,
            borderColor: theme.borderColor,
          }}
        >
          <span>{t("Standalone View", "Xem trang riêng")}</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Flat Guide Table of Contents */}
      {sections.length > 0 && (
        <nav
          aria-label={t("Guide Table of Contents", "Mục lục cẩm nang Mùa 3")}
          className="rounded-xl border p-4 sm:p-5"
          style={{ backgroundColor: theme.surfaceAltBg, borderColor: theme.borderColor }}
        >
          <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: theme.accentColor }}>
            <List className="h-4 w-4" />
            <span>{t("Guide Sections", "Mục lục bài hướng dẫn")}</span>
          </div>
          <ol className="mt-3 grid gap-2 sm:grid-cols-2">
            {sections.map((sec, idx) => (
              <li key={sec.id || idx}>
                <a
                  href={`#s3-sec-${sec.id || idx}`}
                  className="inline-flex items-baseline gap-2 text-sm underline-offset-4 hover:underline"
                  style={{ color: theme.textPrimary }}
                >
                  <span className="font-semibold" style={{ color: theme.accentColor }}>
                    {idx + 1}.
                  </span>
                  <span>{sec.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}

      {/* Flat Readable Guide Sections */}
      <div className="space-y-8">
        {sections.map((sec, idx) => (
          <article
            key={sec.id || idx}
            id={`s3-sec-${sec.id || idx}`}
            className="scroll-mt-24 space-y-4 border-b pb-7 last:border-b-0 last:pb-0"
            style={{ borderColor: theme.borderColor }}
          >
            <h3 className="season-heading text-xl sm:text-2xl" style={{ color: theme.accentColor }}>
              {idx + 1}. {sec.title}
            </h3>

            {sec.content && (
              <div
                className="whitespace-pre-line text-sm leading-7 sm:text-base"
                style={{ color: theme.textPrimary }}
              >
                {sec.content}
              </div>
            )}

            {sec.images && sec.images.length > 0 && (
              <div className="grid gap-3 sm:grid-cols-2">
                {sec.images.map((imgUrl, iIdx) => (
                  <button
                    key={iIdx}
                    type="button"
                    onClick={() => setModalImage(imgUrl)}
                    className="overflow-hidden rounded-xl border text-left transition hover:opacity-95 cursor-pointer"
                    style={{ borderColor: theme.borderColor }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={imgUrl}
                      alt={`${sec.title} — hình ${iIdx + 1}`}
                      loading="lazy"
                      className="h-auto w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {sec.subSections && sec.subSections.length > 0 && (
              <div className="space-y-4 pl-3 sm:pl-5" style={{ borderLeft: `2px solid ${theme.borderColor}` }}>
                {sec.subSections.map((sub, sIdx) => (
                  <div key={sub.id || sIdx} className="space-y-2.5">
                    {sub.title && (
                      <h4 className="season-heading text-lg" style={{ color: theme.textPrimary }}>
                        {sub.title}
                      </h4>
                    )}
                    {sub.content && (
                      <div
                        className="whitespace-pre-line text-sm leading-7 sm:text-base"
                        style={{ color: theme.textSecondary }}
                      >
                        {sub.content}
                      </div>
                    )}
                    {sub.images && sub.images.length > 0 && (
                      <div className="grid gap-3 sm:grid-cols-2">
                        {sub.images.map((imgUrl, jIdx) => (
                          <button
                            key={jIdx}
                            type="button"
                            onClick={() => setModalImage(imgUrl)}
                            className="overflow-hidden rounded-xl border text-left transition hover:opacity-95 cursor-pointer"
                            style={{ borderColor: theme.borderColor }}
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={imgUrl}
                              alt={`${sub.title || sec.title} — hình ${jIdx + 1}`}
                              loading="lazy"
                              className="h-auto w-full object-cover"
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>

      {/* Lightbox Modal */}
      {modalImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t("Image preview", "Xem ảnh phóng to")}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setModalImage(null)}
        >
          <button
            type="button"
            onClick={() => setModalImage(null)}
            aria-label={t("Close image", "Đóng ảnh")}
            className="absolute right-4 top-4 rounded-full bg-white/15 p-2 text-white hover:bg-white/25 cursor-pointer"
          >
            <X className="h-6 w-6" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={modalImage}
            alt={t("Enlarged guide illustration", "Ảnh minh họa cẩm nang")}
            className="max-h-[88vh] max-w-full rounded-xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
