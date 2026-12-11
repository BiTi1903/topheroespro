"use client";

import { useEffect, useState } from "react";
import { List } from "lucide-react";

interface Section {
  id: string;
  title: string;
}

interface Props {
  sections: Section[];
  onSectionClick: (id: string) => void;
}

// Mục lục dính bên phải, tự sáng mục đang đọc.
export default function TableOfContents({ sections, onSectionClick }: Props) {
  const [active, setActive] = useState<string | null>(sections[0]?.id ?? null);

  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sections]);

  return (
    <nav aria-label="Mục lục" className="card p-5">
      <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-gold-deep">
        <List className="h-4 w-4" />
        Mục lục
      </p>
      <ol className="space-y-0.5">
        {sections.map((s, i) => (
          <li key={s.id}>
            <button
              type="button"
              onClick={() => onSectionClick(s.id)}
              className={`flex w-full cursor-pointer items-start gap-2.5 rounded-md border-l-2 px-3 py-2 text-left text-sm transition ${
                active === s.id
                  ? "border-gold-bright bg-[#f7f1e4] font-semibold text-[#141927]"
                  : "border-transparent text-ink-soft hover:text-[#141927]"
              }`}
            >
              <span className="w-4 shrink-0 text-xs font-bold text-gold">{i + 1}</span>
              <span className="leading-snug">{s.title}</span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}
