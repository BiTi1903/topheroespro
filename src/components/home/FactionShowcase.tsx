"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FACTIONS } from "@/data/site";
import FactionLogo from "@/components/ui/FactionLogo";
import { useLanguage } from "@/context/LanguageContext";
import type { HeroFactionId } from "@/data/heroes";

const SHOWCASE: Record<HeroFactionId, { name: string; img: string }[]> = {
  league: [
    { name: "Công Chúa Tường Vy", img: "cong-chua-tuong-vy" },
    { name: "Thánh Đồ", img: "thanh-do" },
    { name: "Giám Mục", img: "giam-muc" },
  ],
  nature: [
    { name: "Hồ Ly Sen Đào", img: "ho-ly-sen-dao" },
    { name: "Tam Thái Tử", img: "tam-thai-tu" },
    { name: "Sứ Giả Thủy Triều", img: "su-gia-thuy-trieu" },
  ],
  horde: [
    { name: "Thánh Nữ Gió Bão", img: "thanh-nu-gio-bao" },
    { name: "Hoàng Tử Sa Mạc", img: "hoang-tu-sa-mac" },
    { name: "Linh Sư Hắc Ám", img: "linh-su-hac-am" },
  ],
};

const ACCENT: Record<HeroFactionId, string> = {
  league: "#4f86ff",
  nature: "#2fbf83",
  horde: "#ff5a4f",
};

export default function FactionShowcase() {
  const { lang, t } = useLanguage();
  const [active, setActive] = useState<HeroFactionId>("league");
  const faction = FACTIONS.find((f) => f.id === active)!;
  const heroes = SHOWCASE[active];
  const accent = ACCENT[active];

  return (
    <section className="relative isolate overflow-hidden bg-night-2 py-20 text-white sm:py-24">
      {/* quầng sáng theo màu hệ */}
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 -z-10 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-3xl transition-colors duration-700 lg:left-[68%]"
        style={{ background: `radial-gradient(circle, ${accent} 0%, transparent 65%)` }}
      />
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div>
          <p className="eyebrow !text-gold-bright">{t("Three factions", "Ba hệ Anh Hùng")}</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#f7efdc] sm:text-4xl">
            {t("Choose your banner", "Chọn ngọn cờ của bạn")}
          </h2>

          <div role="tablist" className="mt-8 grid grid-cols-3 gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-1.5">
            {FACTIONS.map((f) => {
              const on = f.id === active;
              return (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={on}
                  type="button"
                  onClick={() => setActive(f.id)}
                  className={`flex cursor-pointer flex-col items-center justify-center gap-1 whitespace-nowrap rounded-lg px-2 py-2.5 text-[11px] font-bold uppercase tracking-wider transition sm:flex-row sm:gap-2 sm:text-sm ${
                    on ? "bg-white/10 text-white shadow-inner" : "text-white/55 hover:text-white"
                  }`}
                >
                  <FactionLogo faction={f.id} size={18} />
                  {lang === "vi" ? f.nameVi : f.nameEn}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="mt-8"
            >
              <p className="text-sm font-bold uppercase tracking-[0.16em]" style={{ color: accent }}>
                {lang === "vi" ? faction.mottoVi : faction.mottoEn}
              </p>
              <p className="mt-3 max-w-lg text-base leading-relaxed text-white/70">
                {lang === "vi" ? faction.descVi : faction.descEn}
              </p>
              <Link href="/anh-hung" className="btn-ghost mt-7 text-sm uppercase tracking-wider">
                {t("Meet the heroes", "Xem toàn bộ Anh Hùng")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="relative h-[230px] sm:h-[420px]">
          {/* bệ đứng */}
          <div
            aria-hidden
            className="absolute inset-x-[8%] bottom-4 h-16 rounded-[50%] border transition-colors duration-700"
            style={{ borderColor: `${accent}55`, background: `radial-gradient(ellipse, ${accent}33, transparent 70%)` }}
          />
          <AnimatePresence>
            {heroes.map((h, i) => {
              const center = i === 1;
              const pos = ["left-0", "left-1/2 -translate-x-1/2", "right-0"][i];
              return (
                <div key={active + h.img} className={`absolute bottom-6 ${pos} ${center ? "z-10 w-[46%]" : "w-[38%]"}`}>
                  <motion.figure
                    initial={{ opacity: 0, y: 30, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.96 }}
                    transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/images/home/${h.img}.webp`} alt={h.name} width={512} height={512} loading="lazy" className="h-auto w-full" />
                    <figcaption className="mt-1 text-center text-xs font-semibold text-white/60">{h.name}</figcaption>
                  </motion.figure>
                </div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
