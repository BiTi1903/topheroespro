"use client";

import GearUpgradePlanner from "@/components/gear/GearUpgradePlanner";
import { useLanguage } from "@/context/LanguageContext";
import PageHeader, { PAGE_ART } from "@/components/ui/PageHeader";

export default function ExclusiveEquipmentCalculator() {
  const { t } = useLanguage();

  return (
    <>
      <PageHeader
        image={PAGE_ART.s3}
        eyebrow={t("Hero Exclusive Gear", "Trang Bị Độc Quyền")}
        title={t("EXCLUSIVE GEAR PLANNER", "TÍNH TRANG BỊ ĐỘC QUYỀN")}
        subtitle={t(
            "Calculate Exclusive Gear Shards (LVL 1–20) and Iron Cores (1★–5★ Star Up).",
            "Tính Mảnh Trang Bị Độc Quyền (Cấp 1–20) và Lõi Sắt Tinh Luyện (Tăng Sao 1★–5★)."
          )}
      />
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
      <GearUpgradePlanner initialTab="exclusive" />
    </div>
    </>
  );
}
