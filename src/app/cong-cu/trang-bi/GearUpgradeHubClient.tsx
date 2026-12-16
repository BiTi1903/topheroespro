"use client";

import { useSearchParams } from "next/navigation";

import GearUpgradePlanner, { type GearTabId } from "@/components/gear/GearUpgradePlanner";
import { useLanguage } from "@/context/LanguageContext";
import PageHeader, { PAGE_ART } from "@/components/ui/PageHeader";

const VALID_TABS: GearTabId[] = ["hero-gear", "hero-promo", "exclusive", "lord-gear", "sacred-codex"];

export default function GearUpgradeHubClient() {
  const params = useSearchParams();
  const { t } = useLanguage();
  const rawTab = params.get("tab");
  const selectedTab = rawTab === "promotion" ? "hero-promo" : VALID_TABS.find(tab => tab === rawTab) ?? "hero-gear";

  function changeTab(next: GearTabId) {
    const url = new URL(location.href);
    url.searchParams.set("tab", next);
    history.replaceState(null, "", url);
  }

  return (
    <>
      <PageHeader
        image={PAGE_ART.s4}
        eyebrow={t("Armory & Upgrade Blueprint", "Xưởng rèn & bảng nâng cấp")}
        title={t("Gear Upgrade Ledger", "Bảng nâng cấp trang bị")}
        subtitle={t(
          "Choose a gear type and level range to calculate the required materials.",
          "Chọn loại trang bị và mốc nâng cấp để tính số vật phẩm cần chuẩn bị."
        )}
      />
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
        <GearUpgradePlanner selectedTab={selectedTab} onTabChange={changeTab} />
      </div>
    </>
  );
}
