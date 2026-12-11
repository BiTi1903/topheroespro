"use client";

import { useSearchParams } from "next/navigation";
import { Shield } from "lucide-react";
import GearUpgradePlanner, { type GearTabId } from "@/components/gear/GearUpgradePlanner";
import { useLanguage } from "@/context/LanguageContext";
import PageHeader, { PAGE_ART } from "@/components/ui/PageHeader";

const VALID_TABS: GearTabId[] = ["hero-gear", "hero-promo", "exclusive", "lord-gear", "sacred-codex"];

export default function GearUpgradeHubClient() {
  const params = useSearchParams();
  const { t } = useLanguage();
  const rawTab = params.get("tab") as GearTabId | null;
  const initialTab: GearTabId = rawTab && VALID_TABS.includes(rawTab) ? rawTab : "hero-gear";

  return (
    <>
      <PageHeader
        image={PAGE_ART.s4}
        eyebrow={t("Armory & Upgrade Blueprint", "Xưởng rèn & bảng nâng cấp")}
        title={t("Gear Upgrade Ledger", "Bảng nâng cấp trang bị")}
        subtitle={t(
          "Select what you want to upgrade to calculate exact required materials and quantities — verified directly against TopHeroes Tables.",
          "Chọn cái cần nâng để xem chính xác vật phẩm cần và số lượng — đối chiếu 100% từ bảng TopHeroes Tables."
        )}
        actions={
          <span className="inline-flex items-center gap-2 rounded-lg border border-gold-bright/30 bg-white/5 px-4 py-2 text-xs font-bold text-[#f3dca6]">
            <Shield className="h-4 w-4 text-gold-bright" />
            {t("5 Complete Tables · Verified Totals", "5 Bảng Đầy Đủ · Khớp Tổng 100%")}
          </span>
        }
      />
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
      <GearUpgradePlanner initialTab={initialTab} />
    </div>
    </>
  );
}
