"use client";

import Link from "next/link";
import Brand from "./Brand";
import { ExternalLink } from "lucide-react";
import { NAV, SITE } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { lang, t } = useLanguage();

  return (
    <footer className="border-t border-gold-bright/20 bg-[#060d19] text-white/65">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Brand />
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/65">
              {t("Community guides and upgrade calculators for Top Heroes.", SITE.taglineVi)}
            </p>
            <p className="mt-4 text-xs leading-relaxed text-white/65">
              {t(
                "Community-built strategy portal & upgrade calculator. Game assets belong to their respective owners. Cover illustrations are fan art.",
                "Cổng cẩm nang và công cụ tính tài nguyên do cộng đồng người chơi xây dựng. Tên game và hình ảnh trong trò chơi thuộc về chủ sở hữu tương ứng. Tranh bìa là minh họa của cộng đồng."
              )}{" "}
              <a
                href={SITE.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline transition hover:text-gold-bright"
              >
                {t("Top Heroes – Funtap Games", "Top Heroes – Funtap Games")}
              </a>
            </p>
          </div>

          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-gold-bright">
              {t("Navigation", "Điều Hướng")}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="font-medium text-white/65 transition hover:text-gold-bright">
                    {lang === "vi" ? n.nameVi : n.nameEn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-gold-bright">
              {t("Official Links", "Liên Kết Chính Thức")}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={SITE.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-white/65 transition hover:text-gold-bright"
                >
                  {t("Top Heroes Official Portal (VN)", "Trang chủ tải game Top Heroes")}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={SITE.topupUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-white/65 transition hover:text-gold-bright"
                >
                  {t("Official Top-Up Center", "Cổng nạp chính thức")}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
