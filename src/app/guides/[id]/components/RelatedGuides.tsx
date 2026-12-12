"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { collection, query, where, getDocs, limit } from "firebase/firestore";
import { ArrowRight } from "lucide-react";
import { db } from "@/firebase-db";

interface Item {
  id: string;
  title: string;
}

export default function RelatedGuides({ currentId, category }: { currentId: string; category: string }) {
  const [items, setItems] = useState<Item[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const snap = await getDocs(query(collection(db, "guides"), where("category", "==", category), limit(6)));
        setItems(
          snap.docs.filter((d) => d.id !== currentId).slice(0, 5).map((d) => ({ id: d.id, title: String(d.data().title ?? "") }))
        );
      } catch {
        setItems([]);
      }
    })();
  }, [currentId, category]);

  if (!items.length) return null;

  return (
    <div className="card p-5">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-gold-deep">Bài liên quan</p>
      <ul className="divide-y divide-line">
        {items.map((g) => (
          <li key={g.id}>
            <Link href={`/guides/${g.id}`} className="group flex items-center justify-between gap-3 py-2.5 text-sm font-semibold text-[#141927] hover:text-gold-deep">
              <span className="line-clamp-2">{g.title}</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-gold transition group-hover:translate-x-0.5" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
