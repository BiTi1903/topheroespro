"use client";

import Link from "next/link";
import { Crown, ExternalLink } from "lucide-react";
import { NAV, SITE } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { lang, t } = useLanguage();

  return (
    <footer className="border-t-2 border-gold-bright/40 bg-night text-white/65">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-lg border border-[#b98328] bg-gradient-to-b from-[#f3cd78] to-[#c8902e] text-[#1a1205]">
                <Crown className="h-5 w-5" />
              </span>
              <span className="font-display text-xl font-bold tracking-wide text-[#f7efdc]">
                {SITE.name}
              </span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/65">
              {t("Community guides and upgrade calculators for Top Heroes.", SITE.taglineVi)}
            </p>
            <p className="mt-4 text-xs leading-relaxed text-white/45">
              {t(
                "Community-built strategy portal & upgrade calculator. Game titles, characters, and artwork belong to their respective owners.",
                "Cổng cẩm nang và công cụ tính tài nguyên do cộng đồng người chơi xây dựng. Tên game, nhân vật và hình ảnh thuộc về nhà phát hành."
              )}{" "}
              <a
                href={SITE.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline transition hover:text-gold-bright"
              >
                {t("Images: Top Heroes – Funtap Games", "Hình ảnh: Top Heroes – Funtap Games")}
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
