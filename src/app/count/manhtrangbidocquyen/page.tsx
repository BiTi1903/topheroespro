"use client";

import { Gem } from "lucide-react";
import GearUpgradePlanner from "@/components/gear/GearUpgradePlanner";
import { useLanguage } from "@/context/LanguageContext";

export default function ExclusiveEquipmentCalculator() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <div className="mb-8 border-b border-gold/20 pb-6">
        <span className="chip mb-3">
          <Gem className="h-3.5 w-3.5 text-gold" />
          {t("Hero Exclusive Gear", "Trang bị Độc quyền")}
        </span>
        <h1 className="font-display text-3xl font-extrabold text-gold-gradient sm:text-4xl">
          {t("EXCLUSIVE GEAR PLANNER", "TÍNH TRANG BỊ ĐỘC QUYỀN")}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-soft sm:text-base">
          {t(
            "Calculate Exclusive Gear Shards (LVL 1–20) and Iron Cores (1★–5★ star promotion).",
            "Tính Mảnh trang bị độc quyền (Cấp 1–20) và Lõi sắt tinh luyện (Thăng sao 1★–5★)."
          )}
        </p>
      </div>
      <GearUpgradePlanner initialTab="exclusive" />
    </div>
  );
}
