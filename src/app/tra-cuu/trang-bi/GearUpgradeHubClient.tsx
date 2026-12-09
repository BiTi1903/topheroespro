"use client";

import { useSearchParams } from "next/navigation";
import { Shield, Sword } from "lucide-react";
import GearUpgradePlanner, { type GearTabId } from "@/components/gear/GearUpgradePlanner";
import { useLanguage } from "@/context/LanguageContext";

const VALID_TABS: GearTabId[] = ["hero-gear", "hero-promo", "exclusive", "lord-gear", "sacred-codex"];

export default function GearUpgradeHubClient() {
  const params = useSearchParams();
  const { t } = useLanguage();
  const rawTab = params.get("tab") as GearTabId | null;
  const initialTab: GearTabId = rawTab && VALID_TABS.includes(rawTab) ? rawTab : "hero-gear";

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 border-b border-gold/20 pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="chip mb-3">
            <Sword className="h-3.5 w-3.5 text-gold" />
            {t("Armory & Upgrade Blueprint", "Xưởng rèn & Bảng nâng cấp")}
          </span>
          <h1 className="font-display text-3xl font-extrabold tracking-wide text-gold-gradient sm:text-5xl">
            {t("GEAR UPGRADE LEDGER", "BẢNG NÂNG CẤP TRANG BỊ")}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-ink-soft sm:text-base">
            {t(
              "Select what you want to upgrade to calculate exact required materials and quantities — verified directly against TopHeroes Tables.",
              "Chọn cái cần nâng để xem chính xác vật phẩm cần và số lượng — đối chiếu 100% từ bảng TopHeroes Tables."
            )}
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-xl border border-gold/25 bg-stone/80 px-4 py-2.5 text-xs font-semibold text-gold-soft">
          <Shield className="h-4 w-4 text-gold" />
          {t("5 Complete Tables · Verified Totals", "5 Bảng đầy đủ · Khớp tổng 100%")}
        </div>
      </div>

      <GearUpgradePlanner initialTab={initialTab} />
    </div>
  );
}
