"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import Link from "next/link";
import { SEASONS_DATA } from "@/data/seasons";
import { ArrowRight, RefreshCw } from "lucide-react";
import type { Timestamp } from "firebase/firestore";

interface GuideItem {
  href: string;
  title: string;
  image?: string;
  category?: string;
  createdAt?: Date;
}

export default function LatestGuides({ count = 6 }: { count?: number }) {
  const [items, setItems] = useState<GuideItem[] | null>(null);

  const target = useRef<HTMLDivElement>(null);
  const visible = useInView(target, { once: true, margin: "360px" });
  const { t } = useLanguage();
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!visible) return;
    let active = true;
    const timeout = setTimeout(() => {
      active = false;
      setFailed(true);
    }, 12000);
    (async () => {
      try {
        // nạp Firestore khi cần (không nằm trong gói JS đầu của trang chủ)
        const [{ collection, getDocs, limit, orderBy, query }, { db }] = await Promise.all([
          import("firebase/firestore"),
          import("@/firebase-db"),
        ]);
        const snap = await getDocs(query(collection(db, "guides"), orderBy("createdAt", "desc"), limit(count)));
        if (!active) return;
        if (snap.empty && snap.metadata.fromCache) {
          setFailed(true);
          return;
        }
        setItems(
          snap.docs.map((d) => {
            const data = d.data();
            return {
              href: `/guides/${d.id}`,
              title: data.title,
              image: data.image,
              category: data.category,
              createdAt: (data.createdAt as Timestamp | undefined)?.toDate(),
            };
          })
        );
      } catch (e) {
        console.error("Không tải được bài viết:", e);
        if (!active) return;
        setFailed(true);
      } finally {
        clearTimeout(timeout);
      }
    })();
    return () => {
      active = false;
      clearTimeout(timeout);
    };
  }, [count, visible, attempt]);

  // Keep evergreen articles accessible even when Firestore is slow, empty or offline.
  const fallback: GuideItem[] = [
    ...SEASONS_DATA.map(season => ({
      href: season.href + "#noi-dung-mua",
      title: t(season.nameEn, season.nameVi),
      category: t("Season guide", "Cẩm nang mùa") + " " + season.code,
      image: `/images/seasons/chronicle/${season.id}-480.webp`,
    })),
    {
      href: "/tra-cuu",
      title: t("Upgrades and glossary", "Bảng nâng cấp và thuật ngữ"),
      category: t("Reference", "Kho tra cứu"),
      image: "/images/art/treasury.webp",
    },
  ];
  const guides = items?.length ? items : fallback.slice(0, count);

  return (
    <div ref={target}>
      {!items?.length && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 text-sm text-ink-soft" role="status">
          {failed ? (
            <>
              {t("Latest posts unavailable. Explore the season guides below.", "Chưa tải được bài mới. Bạn có thể xem cẩm nang mùa giải bên dưới.")}
              <button className="btn-white" onClick={() => {
                setFailed(false);
                setAttempt(value => value + 1);
              }}>
                <RefreshCw size={15} /> {t("Retry", "Thử lại")}
              </button>
            </>
          ) : items === null ? (
            <span className="animate-pulse">{t("Checking for new guides…", "Đang tìm bài mới…")}</span>
          ) : (
            t("No new posts yet. Browse the season guides.", "Chưa có bài mới. Mời bạn xem cẩm nang mùa giải.")
          )}
        </div>
      )}
      <div className="grid gap-3 sm:grid-cols-2">
        {guides.map(guide => (
          <Link
            key={guide.href}
            href={guide.href}
            className="card card-hover group flex items-center gap-4 p-3 sm:p-4"
          >
            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg sm:w-24">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={guide.image || "/images/art/citadel.webp"} alt="" loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                onError={event => {
                  if (!event.currentTarget.src.endsWith("/citadel.webp")) event.currentTarget.src = "/images/art/citadel.webp";
                }} />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="line-clamp-2 text-base font-bold text-ink group-hover:text-gold-deep">
                {guide.title}
              </h3>
              <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-ink-soft">
                {guide.category && <span className="font-semibold text-gold-deep">{guide.category}</span>}
                {guide.createdAt && <span>{guide.createdAt.toLocaleDateString("vi-VN")}</span>}
              </p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-gold transition group-hover:translate-x-0.5" />
          </Link>
        ))}
      </div>
    </div>
  );
}
