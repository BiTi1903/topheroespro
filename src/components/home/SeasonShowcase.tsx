"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export interface SeasonSlide {
  id: string;
  nameVi: string;
  nameEn: string;
  tagVi: string;
  tagEn: string;
  summaryVi: string;
  summaryEn: string;
  href: string;
}

const DURATION = 7000;

// Sân khấu mùa giải: ảnh lớn chuyển mờ, tự chạy, dừng khi rê chuột.
export default function SeasonShowcase({ seasons }: { seasons: SeasonSlide[] }) {
  const { lang, t } = useLanguage();
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const s = seasons[index];
  const vi = lang === "vi";

  useEffect(() => {
    if (paused || reduce) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % seasons.length), DURATION);
    return () => window.clearTimeout(id);
  }, [index, paused, reduce, seasons.length]);

  const img = `/images/seasons/chronicle/${s.id.toLowerCase()}-1200.webp`;

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className={`frame-run fr-${s.id.toLowerCase()} relative isolate aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-night-3 sm:aspect-[16/8]`}>
        <AnimatePresence initial={false}>
          <motion.img
            key={img}
            src={img}
            alt={vi ? s.nameVi : s.nameEn}
            width={1200}
            height={675}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 -z-10 h-full w-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 -z-[5] bg-gradient-to-t from-night via-night/45 to-transparent sm:bg-gradient-to-r sm:from-night/95 sm:via-night/55 sm:to-transparent" />

        <div className="flex h-full flex-col justify-end p-6 sm:max-w-xl sm:justify-center sm:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.45 }}
            >
              <span className="inline-flex items-center gap-2 rounded-md bg-gold-bright px-2 py-0.5 text-xs font-bold text-night">
                {s.id}
                <span className="font-semibold">· {vi ? s.tagVi : s.tagEn}</span>
              </span>
              <h3 className="mt-4 font-display text-3xl font-bold leading-tight text-[#f7efdc] sm:text-5xl">
                {vi ? s.nameVi : s.nameEn.replace(/^Season \d+: /, "")}
              </h3>
              <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-white/75 sm:text-base">{vi ? s.summaryVi : s.summaryEn}</p>
              <Link href={s.href} className="btn-fantasy-gold mt-6 text-sm uppercase tracking-wider">
                {t("Explore season", "Khám phá mùa giải")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Thanh chọn mùa + tiến trình */}
      <div role="tablist" className="no-scrollbar mt-4 flex gap-2 overflow-x-auto sm:grid sm:grid-cols-5 sm:overflow-visible">
        {seasons.map((item, i) => {
          const on = i === index;
          return (
            <button
              key={item.id}
              role="tab"
              aria-selected={on}
              type="button"
              onClick={() => setIndex(i)}
              className={`group relative min-w-[9.5rem] shrink-0 cursor-pointer overflow-hidden rounded-lg border px-4 pb-3 pt-3.5 text-left transition sm:min-w-0 ${
                `frame-run frame-live fr-${item.id.toLowerCase()} border-transparent ${on ? "frame-glow bg-white/[0.08]" : "opacity-80 hover:opacity-100 hover:bg-white/[0.04]"}`
              }`}
            >
              <span className={`text-xs font-bold ${on ? "text-gold-bright" : "text-white/45"}`}>{item.id}</span>
              <span className={`mt-0.5 block truncate text-sm font-semibold ${on ? "text-white" : "text-white/65 group-hover:text-white"}`}>
                {vi ? item.nameVi : item.nameEn.replace(/^Season \d+: /, "")}
              </span>
              <span className="absolute inset-x-0 bottom-0 h-0.5 bg-white/5">
                {on && !reduce && (
                  <span
                    key={`${index}-${paused}`}
                    className="animate-progress block h-full bg-gold-bright"
                    style={{ animationDuration: `${DURATION}ms`, animationPlayState: paused ? "paused" : "running" }}
                  />
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
