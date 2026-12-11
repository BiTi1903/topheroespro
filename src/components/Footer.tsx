"use client";

import Link from "next/link";
import { Shield, ExternalLink } from "lucide-react";
import { NAV, SITE } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { lang, t } = useLanguage();

  return (
    <footer className="mt-20 border-t border-amber-900/10 bg-[#f3ebdc]/80">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-b from-[#ffe27a] to-[#d98d14] text-[#241502] shadow-sm">
                <Shield className="h-5 w-5" />
              </span>
              <span className="font-display text-xl font-extrabold tracking-wide text-gold-gradient">
                {SITE.name}
              </span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-soft">
              {t(SITE.slogan, SITE.taglineVi)}
            </p>
            <p className="mt-4 text-xs leading-relaxed text-ink-soft/80">
              {t(
                "Community-built strategy portal & upgrade calculator. Game titles, characters, and artwork belong to their respective owners.",
                "Cổng cẩm nang và công cụ tính tài nguyên do cộng đồng người chơi xây dựng. Tên game, nhân vật và hình ảnh thuộc về nhà phát hành."
              )}{" "}
              <a
                href={SITE.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline transition hover:text-[#9c5f08]"
              >
                {t("Images: Top Heroes – Funtap Games", "Hình ảnh: Top Heroes – Funtap Games")}
              </a>
            </p>
          </div>

          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#9c5f08]">
              {t("Navigation", "Điều Hướng")}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="font-medium text-ink-soft transition hover:text-[#9c5f08]">
                    {lang === "vi" ? n.nameVi : n.nameEn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#9c5f08]">
              {t("Official Links", "Liên Kết Chính Thức")}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={SITE.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-ink-soft transition hover:text-[#9c5f08]"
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
                  className="inline-flex items-center gap-1.5 font-medium text-ink-soft transition hover:text-[#9c5f08]"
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
