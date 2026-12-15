"use client";

import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/data/site";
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
        <nav aria-label={t("Official links", "Liên kết chính thức")}>
          <a href={SITE.downloadUrl} target="_blank" rel="noopener noreferrer">{t("Download game", "Tải game")} <ArrowUpRight size={15} /></a>
          <a href={SITE.topupUrl} target="_blank" rel="noopener noreferrer">{t("Official top-up", "Cổng nạp chính thức")} <ArrowUpRight size={15} /></a>
        </nav>
      </div>
    </footer>
  );
}

export default function Footer() {
  // The last slide includes the credits so they don't create an extra scroll stop.
  return usePathname() === "/" ? null : <SiteCredits />;
}
