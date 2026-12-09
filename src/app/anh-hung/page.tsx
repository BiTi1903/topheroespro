"use client";

import Link from "next/link";
import { Shield, Flame, Leaf, Swords, Star, ArrowRight, CheckCircle2 } from "lucide-react";
import { FACTIONS } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";

const FACTION_ICONS = {
  league: Shield,
  horde: Flame,
  nature: Leaf,
};

const FACTION_TACTICS: Record<"league" | "horde" | "nature", { vi: string[]; en: string[] }> = {
  league: {
    vi: [
      "Mạnh về phòng thủ tuyến đầu, khiên phép và hồi phục kéo dài giao tranh.",
      "Ưu tiên nâng Trại Lính Liên Minh và Trang Bị Độc Quyền cho chủ lực.",
    ],
    en: [
      "Excels in frontline defense, arcane shields, and sustained healing.",
      "Prioritize League Barracks and Exclusive Gear on your core carry.",
    ],
  },
  horde: {
    vi: [
      "Sát thương bùng nổ cực nhanh, lý tưởng cho công thành và PvP dồn sát thương.",
      "Dồn Mảnh Anh Hùng & Đá Thức Tỉnh cho tướng sát thương chủ lực trước.",
    ],
    en: [
      "Explosive burst damage ideal for sieges and aggressive PvP rallies.",
      "Focus Hero Shards and Awakening Stones on your main damage dealer first.",
    ],
  },
  nature: {
    vi: [
      "Khống chế diện rộng, triệu hồi và hồi sinh bền bỉ trong chiến trận dài hơi.",
      "Đội hình cùng hệ Thiên Nhiên kích hoạt cộng hưởng chỉ số rất cao ở cuối game.",
    ],
    en: [
      "Strong crowd control, summons, and sustain in protracted battles.",
      "Full Nature synergy scales exceptionally well into late-game seasons.",
    ],
  },
};

export default function HeroesPage() {
  const { lang, t } = useLanguage();

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <div>
        <span className="chip mb-3">{t("Three Great Systems", "3 Hệ Anh Hùng")}</span>
        <h1 className="font-display text-3xl font-extrabold text-gold-gradient sm:text-5xl">
          {t("FACTIONS & HERO STRATEGY", "3 HỆ ANH HÙNG & CHIẾN THUẬT")}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-soft sm:text-base">
          {t(
            "Matching heroes from the same system unlocks powerful team-wide synergy bonuses in Top Heroes.",
            "Xếp đội hình cùng hệ (Liên Minh, Bộ Tộc hoặc Thiên Nhiên) trong Top Heroes sẽ kích hoạt cộng hưởng chỉ số mạnh mẽ cho toàn đội."
          )}
        </p>
      </div>

      <div className="grid gap-6">
        {FACTIONS.map((f) => {
          const Icon = FACTION_ICONS[f.id];
          const tactics = lang === "vi" ? FACTION_TACTICS[f.id].vi : FACTION_TACTICS[f.id].en;
          return (
            <section
              key={f.id}
              id={f.id}
              className={`relative overflow-hidden rounded-3xl bg-gradient-to-br p-6 shadow-[0_12px_34px_rgba(30,27,46,0.06)] sm:p-8 ${f.gradient}`}
            >
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl space-y-3">
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider ${f.badge}`}>
                    <Icon className="h-3.5 w-3.5" />
                    {lang === "vi" ? f.mottoVi : f.mottoEn}
                  </span>
                  <h2 className="font-display text-3xl font-extrabold text-[#1e1b2e]">
                    {lang === "vi" ? f.nameVi : f.nameEn}
                  </h2>
                  <p className="text-sm leading-relaxed text-ink-soft sm:text-base">
                    {lang === "vi" ? f.descVi : f.descEn}
                  </p>
                  <ul className="space-y-1.5 pt-1">
                    {tactics.map((tip) => (
                      <li key={tip} className="flex items-start gap-2 text-xs font-medium text-[#1e1b2e] sm:text-sm">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: f.color }} />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex shrink-0 flex-wrap gap-3">
                  <Link href="/count/manhanhhung" className="btn-white text-xs">
                    <Star className="h-4 w-4 text-[#c98212]" />
                    {t("Hero Shards", "Tính Mảnh Anh Hùng")}
                  </Link>
                  <Link href="/tra-cuu/trang-bi" className="btn-fantasy-gold text-xs">
                    <Swords className="h-4 w-4" />
                    {t("Gear Planner", "Nâng Trang Bị")}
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
