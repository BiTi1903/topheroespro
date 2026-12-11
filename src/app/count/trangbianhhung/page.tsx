"use client";

import GearUpgradePlanner from "@/components/gear/GearUpgradePlanner";
import { useLanguage } from "@/context/LanguageContext";
import PageHeader, { PAGE_ART } from "@/components/ui/PageHeader";

export default function HeroGearUpgradeCalculator() {
  const { t } = useLanguage();

  return (
    <>
      <PageHeader
        image={PAGE_ART.s4}
        eyebrow={t("Hero Gear & Promotion", "Trang Bị Anh Hùng & Đột Phá")}
        title={t("HERO GEAR UPGRADE PLANNER", "TÍNH NÂNG CẤP & ĐỘT PHÁ TRANG BỊ ANH HÙNG")}
        subtitle={t(
            "Calculate Enhancement Runes, Ruby, Gold Bars, and Promotion Stones from LVL 1–40 and 1★–5★.",
            "Tính chính xác Rune Cường Hóa, Ruby, Thỏi Vàng và Đá Đột Phá Huyền Thoại / Thần Thoại từ cấp 1–40 và Đột Phá 1★–5★."
          )}
      />
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
      <GearUpgradePlanner initialTab="hero-gear" />
    </div>
    </>
  );
}
