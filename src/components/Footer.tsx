"use client";

import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import Brand from "./Brand";

export function SiteCredits() {
  const { t } = useLanguage();
  return (
    <footer className="site-credits">
      <div>
        <Brand />
        <p>{t("A community guide with fan illustrations. Game artwork belongs to its respective owners.",
          "Cẩm nang và tranh bìa do cộng đồng thực hiện. Hình ảnh trong game thuộc về chủ sở hữu tương ứng.")}</p>
      </div>
    </footer>
  );
}

export default function Footer() {
  // The last slide includes the credits so they don't create an extra scroll stop.
  return usePathname() === "/" ? null : <SiteCredits />;
}
