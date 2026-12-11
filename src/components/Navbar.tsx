"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Globe, Shield, ExternalLink } from "lucide-react";
import { NAV, SITE } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href.startsWith("/#")) return false;
  if (href === "/mua-giai") return pathname.startsWith("/mua-giai") || pathname.startsWith("/seasons/");
  if (href === "/cong-cu") {
    return pathname.startsWith("/cong-cu") || pathname.startsWith("/vanmay") || pathname.startsWith("/count/");
  }
  return pathname.startsWith(href);
}

export default function Navbar() {
  const pathname = usePathname() || "/";
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Luôn là thanh đá đêm; ở đầu trang chủ thì trong suốt để lộ banner.
  const transparent = pathname === "/" && !scrolled && !mobileOpen;
  const headerBg = transparent
    ? "bg-gradient-to-b from-night/80 to-transparent"
    : "bg-night/95 shadow-[0_8px_30px_rgba(0,0,0,0.25)] backdrop-blur-md border-b border-white/5";

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
    {mobileOpen && (
      <button
        type="button"
        aria-label="Đóng menu"
        onClick={() => setMobileOpen(false)}
        className="fixed inset-0 z-40 bg-night/60 backdrop-blur-[2px] lg:hidden"
      />
    )}
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${headerBg}`}>
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Emblem + Brand */}
        <Link href="/" className="group flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-lg border border-[#b98328] bg-gradient-to-b from-[#f3cd78] to-[#c8902e] text-[#1a1205] shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] transition group-hover:brightness-110">
            <Shield className="h-5 w-5" />
          </span>
          <span className="leading-tight">
            <span className="font-display block text-lg font-bold tracking-wide text-[#f7efdc] sm:text-xl">
              {SITE.name}
            </span>
            <span className="block whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-bright/80">
              {t("Guides & Upgrades", "Cẩm Nang & Nâng Cấp")}
            </span>
          </span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative block px-3.5 py-2 text-sm font-semibold transition after:absolute after:inset-x-3.5 after:-bottom-0.5 after:h-0.5 after:rounded-full after:transition ${
                    active
                      ? "text-gold-bright after:bg-gold-bright"
                      : "text-white/80 after:bg-transparent hover:text-white"
                  }`}
                >
                  {lang === "vi" ? item.nameVi : item.nameEn}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setLang(lang === "en" ? "vi" : "en")}
            aria-label="Chuyển ngôn ngữ"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white/90 transition hover:border-gold-bright/50"
          >
            <Globe className="h-3.5 w-3.5 text-gold-bright" />
            <span>{lang === "en" ? "EN" : "VI"}</span>
          </button>

          <a
            href={SITE.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-fantasy-gold hidden !px-4 !py-2 text-xs uppercase tracking-wider sm:inline-flex"
          >
            <span>{t("Play Now", "Chơi Ngay")}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Đóng menu" : "Mở menu"}
            aria-expanded={mobileOpen}
            className="grid h-10 w-10 cursor-pointer place-items-center rounded-lg border border-white/10 bg-white/5 text-white lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/5 bg-night px-4 pb-5 pt-3 shadow-lg lg:hidden">
          <ul className="space-y-1">
            {NAV.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-lg border-l-2 px-4 py-2.5 text-sm font-bold transition ${
                      active
                        ? "border-gold-bright bg-white/5 text-gold-bright"
                        : "border-transparent text-white/80 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {lang === "vi" ? item.nameVi : item.nameEn}
                  </Link>
                </li>
              );
            })}
          </ul>
          <a
            href={SITE.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-fantasy-gold mt-4 flex w-full text-sm uppercase tracking-wider"
          >
            <span>{t("Play Now", "Chơi Ngay")}</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      )}
    </header>
    </>
  );
}
