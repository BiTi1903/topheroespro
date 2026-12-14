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
          "Watch nine League, Horde, and Nature heroes fight four one-on-one duels with their signature skills, then a full melee with healing and a tri-faction finisher.",
          "Xem 9 Anh Hùng Liên Minh, Bộ Tộc và Thiên Nhiên đấu 4 trận tướng đấu tướng bằng tuyệt kỹ riêng, rồi hỗn chiến với hồi máu và hợp chiêu Tam Hệ."
        )}
        eyebrow={t("Special Cinema Edition · 1920×1080 · 60fps", "Phim Chiến Trận Đặc Biệt · 1920×1080 · 60fps")}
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
