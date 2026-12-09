"use client";

import { Sword } from "lucide-react";
import GearUpgradePlanner from "@/components/gear/GearUpgradePlanner";
import { useLanguage } from "@/context/LanguageContext";

export default function HeroGearUpgradeCalculator() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <div className="mb-8 border-b border-gold/20 pb-6">
        <span className="chip mb-3">
          <Sword className="h-3.5 w-3.5 text-gold" />
          {t("Hero Gear & Promotion", "Trang Bị Anh Hùng & Đột Phá")}
        </span>
        <h1 className="font-display text-3xl font-extrabold text-gold-gradient sm:text-4xl">
          {t("HERO GEAR UPGRADE PLANNER", "TÍNH NÂNG CẤP & ĐỘT PHÁ TRANG BỊ ANH HÙNG")}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-soft sm:text-base">
          {t(
            "Calculate Enhancement Runes, Ruby, Gold Bars, and Promotion Stones from LVL 1–40 and 1★–5★.",
            "Tính chính xác Rune Cường Hóa, Ruby, Thỏi Vàng và Đá Đột Phá Huyền Thoại / Thần Thoại từ cấp 1–40 và Đột Phá 1★–5★."
          )}
        </p>
      </div>
      <GearUpgradePlanner initialTab="hero-gear" />
    </div>
  );
}
