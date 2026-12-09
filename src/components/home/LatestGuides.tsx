"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BookOpen, Calendar } from "lucide-react";
import { collection, getDocs, limit, orderBy, query, Timestamp } from "firebase/firestore";
import { db } from "@/firebase";

interface GuideItem {
  id: string;
  title: string;
  image?: string;
  description?: string;
  category?: string;
  createdAt?: Date;
}

function GuideThumbnail({ src, title }: { src?: string; title: string }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-amber-50 via-[#f6ebd4] to-amber-100/70 p-4 text-center">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/90 text-[#c98212] shadow-sm">
          <BookOpen className="h-6 w-6" />
        </span>
        <span className="line-clamp-1 text-xs font-bold uppercase tracking-wider text-[#9c5f08]">
          Cẩm Nang Top Heroes
        </span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={title}
      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

export default function LatestGuides({ count = 6 }: { count?: number }) {
  const [items, setItems] = useState<GuideItem[] | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const snap = await getDocs(query(collection(db, "guides"), orderBy("createdAt", "desc"), limit(count)));
        setItems(
          snap.docs.map((d) => {
            const data = d.data();
            return {
              id: d.id,
              title: data.title,
              image: data.image,
              description: data.description,
              category: data.category,
              createdAt: (data.createdAt as Timestamp | undefined)?.toDate(),
            };
          })
        );
      } catch (e) {
        console.error("Không tải được bài viết:", e);
        setItems([]);
      }
    })();
  }, [count]);

  if (items === null) {
    return (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-64 animate-pulse rounded-3xl bg-white/70 shadow-sm" />
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="rounded-3xl bg-white/80 p-8 text-center text-sm font-semibold text-ink-soft shadow-sm">
        Chưa có bài hướng dẫn nào.
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((g) => (
        <Link
          key={g.id}
          href={`/guides/${g.id}`}
          className="group flex flex-col overflow-hidden rounded-3xl bg-white/90 shadow-[0_8px_24px_rgba(30,27,46,0.06)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(30,27,46,0.11)]"
        >
          <div className="aspect-[16/9] w-full overflow-hidden bg-[#f4ede0]">
            <GuideThumbnail src={g.image} title={g.title} />
          </div>
          <div className="flex flex-1 flex-col justify-between p-5">
            <div>
              {g.category && (
                <span className="mb-2 inline-block rounded-full bg-amber-100/80 px-2.5 py-0.5 text-[11px] font-bold text-[#8f5306]">
                  {g.category}
                </span>
              )}
              <h3 className="font-display line-clamp-2 text-lg font-bold leading-snug text-[#1e1b2e] group-hover:text-[#9c5f08]">
                {g.title}
              </h3>
              {g.description && <p className="mt-1.5 line-clamp-2 text-sm text-ink-soft">{g.description}</p>}
            </div>
            {g.createdAt && (
              <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-ink-soft">
                <Calendar className="h-3.5 w-3.5 text-[#c98212]" />
                {g.createdAt.toLocaleDateString("vi-VN")}
              </p>
            )}
          </div>
        </Link>
      ))}
    </div>
  );
}
