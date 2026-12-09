import type { Metadata } from "next";
import { Suspense } from "react";
import GearUpgradeHubClient from "./GearUpgradeHubClient";

export const metadata: Metadata = {
  title: "Gear & Lord Upgrade Planner — Trang bị & Nâng cấp",
  description:
    "Interactive Top Heroes upgrade blueprint: Hero Gear (1-40), Hero Gear Promotion (1★-5★), Exclusive Gear, Lord Gear (Green to Mythic T4), and Sacred Codex.",
};

export default function GearLookupPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-24 text-center text-ink-soft">Loading...</div>}>
      <GearUpgradeHubClient />
    </Suspense>
  );
}
