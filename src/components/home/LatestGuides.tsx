"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Timestamp } from "firebase/firestore";

interface GuideItem {
  id: string;
  title: string;
  image?: string;
  description?: string;
  category?: string;
  createdAt?: Date;
}

export default function LatestGuides({ count = 6 }: { count?: number }) {
  const [items, setItems] = useState<GuideItem[] | null>(null);

  useEffect(() => {
    (async () => {
      try {
        // nạp Firestore khi cần (không nằm trong gói JS đầu của trang chủ)
        const [{ collection, getDocs, limit, orderBy, query }, { db }] = await Promise.all([
          import("firebase/firestore"),
          import("@/firebase-db"),
        ]);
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
      <div className="grid gap-3 sm:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-[72px] animate-pulse rounded-2xl bg-white/70 border border-line" />
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="card p-8 text-center text-sm font-semibold text-ink-soft shadow-sm">
        Chưa có bài hướng dẫn nào.
      </div>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((g) => (
        <Link
          key={g.id}
          href={`/guides/${g.id}`}
          className="card card-hover group flex items-center gap-4 p-4"
        >
          <div className="min-w-0 flex-1">
            <h3 className="font-display line-clamp-1 text-base font-bold text-[#141927] group-hover:text-gold-deep">
              {g.title}
            </h3>
            <p className="mt-1 flex items-center gap-2 text-xs text-ink-soft">
              {g.category && <span className="font-semibold text-gold-deep">{g.category}</span>}
              {g.category && g.createdAt && <span aria-hidden>·</span>}
              {g.createdAt && <span>{g.createdAt.toLocaleDateString("vi-VN")}</span>}
            </p>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-[#b7801c] transition group-hover:translate-x-0.5" />
        </Link>
      ))}
    </div>
  );
}
