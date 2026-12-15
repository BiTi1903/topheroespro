"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import Link from "next/link";
import { CHRONICLES } from "@/data/seasons";
import { ArrowRight, ChevronLeft, ChevronRight, RefreshCw } from "lucide-react";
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
  const [page, setPage] = useState(0);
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
        setPage(0);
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
    ...CHRONICLES.map(season => ({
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

  const pages = Math.ceil(guides.length / 3);

  return (
    <div className="guide-list scene-feature" ref={target}>
      <div key={page} aria-live="polite" className="scene-detail">
        {guides.slice(page * 3, page * 3 + 3).map(guide => (
          <Link key={guide.href} href={guide.href}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={guide.image || "/images/art/citadel.webp"} alt="" loading="lazy"
              onError={event => {
                if (!event.currentTarget.src.endsWith("/citadel.webp")) event.currentTarget.src = "/images/art/citadel.webp";
              }} />
            <div>
              <small>{guide.category}{guide.createdAt && " · " + guide.createdAt.toLocaleDateString("vi-VN")}</small>
              <h3 className="line-clamp-2">{guide.title}</h3>
            </div>
            <ArrowRight size={18} />
          </Link>
        ))}
      </div>
      <div className="guide-options">
        <span role="status">
          {failed ? (
            <button onClick={() => { setFailed(false); setAttempt(n => n + 1); }}>
              <RefreshCw size={14} />{t("Retry latest guides", "Tải lại bài mới")}
            </button>
          ) : !items?.length ? t("Season guides", "Cẩm nang mùa giải") : null}
        </span>
        {pages > 1 && (
          <>
            <button aria-label={t("Previous guides", "Bài trước")} disabled={page === 0} onClick={() => setPage(page - 1)}><ChevronLeft size={20} /></button>
            {page+1} / {pages}
            <button aria-label={t("Next guides", "Bài tiếp")} disabled={page === pages - 1} onClick={() => setPage(page + 1)}><ChevronRight size={20} /></button>
          </>
        )}
      </div>
    </div>
  );
}
