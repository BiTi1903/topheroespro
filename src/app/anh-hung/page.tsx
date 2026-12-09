"use client";

import Link from "next/link";
import { Shield, Flame, Leaf, Swords, Star, ArrowRight } from "lucide-react";
import { FACTIONS } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";

const FACTION_ICONS = {
  league: Shield,
  horde: Flame,
  nature: Leaf,
};

export default function HeroesPage() {
  const { lang, t } = useLanguage();

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <div className="border-b border-gold/20 pb-6">
        <span className="chip mb-3">{t("Three Great Realms", "Ba đại phe phái")}</span>
        <h1 className="font-display text-3xl font-extrabold text-gold-gradient sm:text-5xl">
          {t("FACTIONS & HERO STRATEGY", "PHE PHÁI & CHIẾN THUẬT ANH HÙNG")}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-soft sm:text-base">
          {t(
            "Matching heroes from the same faction unlocks powerful team-wide synergy bonuses in Top Heroes.",
            "Đội hình cùng phe trong Top Heroes sẽ kích hoạt cộng hưởng chỉ số mạnh mẽ cho toàn đội."
          )}
        </p>
      </div>

      <div className="grid gap-6">
        {FACTIONS.map((f) => {
          const Icon = FACTION_ICONS[f.id];
          return (
            <section
              key={f.id}
              id={f.id}
              className={`relative overflow-hidden rounded-2xl border bg-gradient-to-br p-6 sm:p-8 ${f.gradient} ${f.border}`}
            >
              <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl">
                  <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-wider ${f.badge}`}>
                    <Icon className="h-3.5 w-3.5" />
                    {lang === "vi" ? f.mottoVi : f.mottoEn}
                  </span>
                  <h2 className="font-display mt-3 text-3xl font-extrabold text-parchment">
                    {lang === "vi" ? f.nameVi : f.nameEn}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-parchment/85 sm:text-base">
                    {lang === "vi" ? f.descVi : f.descEn}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-4 text-xs text-ink-soft">
                    <span>
                      <strong className="text-gold-soft">{t("Realm:", "Bối cảnh:")}</strong>{" "}
                      {lang === "vi" ? f.settingVi : f.settingEn}
                    </span>
                    <span>
                      <strong className="text-gold-soft">{t("Signature Aura:", "Hiệu ứng:")}</strong>{" "}
                      {lang === "vi" ? f.effectVi : f.effectEn}
                    </span>
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap gap-3">
                  <Link href="/count/manhanhhung" className="btn-white text-xs">
                    <Star className="h-4 w-4 text-gold" />
                    {t("Hero Shards", "Tính mảnh AH")}
                  </Link>
                  <Link href="/tra-cuu/trang-bi" className="btn-fantasy-gold text-xs">
                    <Swords className="h-4 w-4" />
                    {t("Gear Planner", "Nâng trang bị")}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
