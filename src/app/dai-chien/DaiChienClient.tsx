"use client";

import Link from "next/link";
import { ArrowLeft, Film, Swords } from "lucide-react";

import BattleCinema from "@/components/home/BattleCinema";
import PageHeader, { PAGE_ART } from "@/components/ui/PageHeader";
import { useLanguage } from "@/context/LanguageContext";

export default function DaiChienClient() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen bg-night text-white">
      <PageHeader
        title={t("Tri-Faction War: Siege of the Royal City", "Tam Hệ Tranh Bá: Đại Chiến Vương Thành")}
        subtitle={t(
          "Watch 33 verified League, Nature, and Horde heroes clash with authentic Citadel Skins, Hero Skin awakenings, Exclusive Weapons, Crowd Control, Lifesteal, Casualties, and Resurrection.",
          "Theo dõi cuộc tổng giao tranh giữa 33 Anh Hùng Liên Minh, Thiên Nhiên và Bộ Tộc cùng Skin Pháo Đài, Skin Thức Tỉnh, Trang Bị Độc Quyền, Khống Chế, Choáng, Hút Máu, Tử Trận và Hồi Sinh."
        )}
        eyebrow={t("Special Cinema Edition · 1920×1080", "Phim Chiến Trận Đặc Biệt · 1920×1080")}
        icon={<Film className="h-5 w-5" />}
        image={PAGE_ART.s5}
        actions={
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/anh-hung"
              className="inline-flex items-center gap-2 rounded-lg border border-gold-bright/40 bg-night/80 px-3.5 py-2 text-xs font-semibold text-gold-bright transition hover:border-gold-bright hover:bg-night"
            >
              <Swords className="h-3.5 w-3.5" />
              <span>{t("Hero Roster", "Kho Anh Hùng")}</span>
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-night/70 px-3.5 py-2 text-xs font-semibold text-white/85 transition hover:border-white/35 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{t("Back Home", "Về Trang Chủ")}</span>
            </Link>
          </div>
        }
      />

      <BattleCinema />
    </main>
  );
}
