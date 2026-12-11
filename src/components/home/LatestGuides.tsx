"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
      <div className="grid gap-3 sm:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-[72px] animate-pulse rounded-2xl bg-white/70 shadow-sm" />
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
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((g) => (
        <Link
          key={g.id}
          href={`/guides/${g.id}`}
          className="group flex items-center gap-4 rounded-2xl bg-white/85 p-4 shadow-sm transition hover:bg-white hover:shadow-md"
        >
          <div className="min-w-0 flex-1">
            <h3 className="font-display line-clamp-1 text-base font-bold text-[#1e1b2e] group-hover:text-[#9c5f08]">
              {g.title}
            </h3>
            <p className="mt-1 flex items-center gap-2 text-xs text-ink-soft">
              {g.category && <span className="font-semibold text-[#8f5306]">{g.category}</span>}
              {g.category && g.createdAt && <span aria-hidden>·</span>}
              {g.createdAt && <span>{g.createdAt.toLocaleDateString("vi-VN")}</span>}
            </p>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-[#c98212] transition group-hover:translate-x-0.5" />
        </Link>
      ))}
    </div>
  );
}
