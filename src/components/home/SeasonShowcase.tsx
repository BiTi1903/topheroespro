"use client";

import RealmParticles from "@/components/seasons/RealmParticles";
import { useEffects } from "@/context/EffectsContext";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

import { SEASONS_DATA as seasons } from "@/data/seasons";

export default function SeasonShowcase() {
  const { lang, t } = useLanguage();
  const { reduced: reduce } = useEffects();
  const [index, setIndex] = useState(0);
  const s = seasons[index];
  const vi = lang === "vi";
  const img = `/images/seasons/chronicle/${s.id}-1200.webp`;

  return (
    <div>
      <div className={`frame-run fr-${s.id} relative isolate flex min-h-[420px] overflow-hidden rounded-2xl border border-white/10 bg-night-3 sm:min-h-[460px] lg:min-h-[520px]`}>
        <AnimatePresence initial={false}>
          <motion.img
            key={img}
            src={img} loading="lazy"
            alt={vi ? s.nameVi : s.nameEn}
            width={1200}
            height={675}
            initial={{ opacity: 0, scale: 1.14 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 -z-10 h-full w-full object-cover object-[73%_5%]"
          />
        </AnimatePresence>
        <div className="absolute inset-0 -z-[5] bg-gradient-to-t from-night via-night/45 to-transparent sm:bg-gradient-to-r sm:from-night/95 sm:via-night/55 sm:to-transparent" />

        <RealmParticles realm={s.id} />
        <div className="flex flex-col justify-end p-6 sm:max-w-xl sm:justify-center sm:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={s.code}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: reduce ? 0 : 0.35 }}
            >
              <span className="inline-flex items-center gap-2 rounded-md bg-gold-bright px-2 py-0.5 text-xs font-bold text-night">
                {t(s.statusBadgeEn, s.statusBadgeVi)}
              </span>
              <h3 className="mt-4 text-balance font-display text-3xl font-bold leading-tight text-[#f7efdc] sm:text-5xl">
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

      <div className="mt-4 grid grid-cols-5 gap-1.5 sm:gap-3">
        {seasons.map((item, i) => {
          const on = i === index;
          return (
            <button
              key={item.id}
              aria-label={`${item.code} · ${t(item.nameEn, item.nameVi)}`}
              aria-pressed={on}
              type="button"
              onClick={() => setIndex(i)}
              className={`group relative min-w-0 cursor-pointer overflow-hidden rounded-lg border px-1 py-3 text-center transition sm:px-3 sm:text-left frame-run fr-${item.id} border-transparent ${
                on ? "frame-glow bg-white/[0.08]" : "opacity-80 hover:opacity-100 hover:bg-white/[0.04]"
              }`}
            >
              <span className={`text-xs font-bold ${on ? "text-gold-bright" : "text-white/75"}`}>{item.code}</span>
              <span className={`mt-0.5 hidden sm:block truncate text-sm font-semibold ${on ? "text-white" : "text-white/65 group-hover:text-white"}`}>
                {vi ? item.nameVi : item.nameEn.replace(/^Season \d+: /, "")}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
