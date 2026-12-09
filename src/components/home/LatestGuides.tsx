"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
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
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="card h-56 animate-pulse bg-white/70" />
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return <div className="card p-6 text-center font-bold text-ink-soft">Chưa có bài hướng dẫn nào.</div>;
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((g) => (
        <Link key={g.id} href={`/guides/${g.id}`} className="card card-hover overflow-hidden">
          <div className="aspect-[16/9] w-full overflow-hidden border-b-[3px] border-ink bg-sky">
            {g.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={g.image} alt="" className="h-full w-full object-cover" loading="lazy" />
            ) : (
              <div className="grid h-full place-items-center text-5xl">📖</div>
            )}
          </div>
          <div className="p-4">
            {g.category && <span className="chip mb-2 bg-sky/60 text-xs">{g.category}</span>}
            <h3 className="line-clamp-2 text-lg font-extrabold leading-snug">{g.title}</h3>
            {g.description && <p className="mt-1 line-clamp-2 text-sm text-ink-soft">{g.description}</p>}
            {g.createdAt && <p className="mt-2 text-xs font-bold text-ink-soft">{g.createdAt.toLocaleDateString("vi-VN")}</p>}
          </div>
        </Link>
      ))}
    </div>
  );
}
