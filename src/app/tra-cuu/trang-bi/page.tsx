import type { Metadata } from "next";
import { Suspense } from "react";
import GearUpgradeHubClient from "./GearUpgradeHubClient";

export const metadata: Metadata = {
  title: "Bảng Nâng Cấp Trang Bị & Sách Thánh",
  description:
    "Tra cứu vật phẩm cần & số lượng nâng cấp Top Heroes: Cường Hóa Trang Bị (1–40), Đột Phá Trang Bị (1★–5★), Trang Bị Độc Quyền, Trang Bị Lãnh Chúa (Thường → Thần Thoại Bậc 4) và Sách Thánh.",
};

export default function GearLookupPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-24 text-center text-ink-soft">Đang tải...</div>}>
      <GearUpgradeHubClient />
    </Suspense>
  );
}
