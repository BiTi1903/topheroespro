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

  const darkChrome = pathname === "/" && !scrolled && !mobileOpen;
  const headerBg = darkChrome
      ? "bg-gradient-to-b from-[#1a1628]/72 via-[#1a1628]/32 to-transparent"
      : "bg-white/96 shadow-[0_4px_24px_rgba(30,27,46,0.08)] backdrop-blur-md";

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
        className="fixed inset-0 z-40 bg-[#1e1b2e]/45 backdrop-blur-[2px] lg:hidden"
      />
    )}
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${headerBg}`}>
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Emblem + Brand */}
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-b from-[#ffe27a] to-[#d98d14] text-[#241502] shadow-sm transition group-hover:scale-105">
            <Shield className="h-5 w-5" />
          </span>
          <span className="leading-tight">
            <span
              className={`font-display block text-lg font-extrabold tracking-wide sm:text-xl ${
                darkChrome ? "text-hero-gold" : "text-gold-gradient"
              }`}
            >
              {SITE.name}
            </span>
            <span
              className={`block whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.18em] ${
                darkChrome ? "text-amber-100/85" : "text-ink-soft"
              }`}
            >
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
                  className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                    active
                      ? darkChrome
                        ? "bg-amber-300/20 text-amber-200"
                        : "bg-amber-100/90 text-[#8f5306]"
                      : darkChrome
                        ? "text-white/92 hover:bg-white/15 hover:text-amber-200"
                        : "text-[#2c2740] hover:bg-amber-50 hover:text-[#9c5f08]"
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
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
              darkChrome
                ? "bg-white/15 text-white backdrop-blur-sm hover:bg-white/25"
                : "bg-[#f4ede0] text-[#2c2740] hover:bg-amber-100"
            }`}
          >
            <Globe className="h-3.5 w-3.5 text-[#c98212]" />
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
            className={`grid h-10 w-10 place-items-center rounded-lg lg:hidden cursor-pointer ${
              darkChrome ? "bg-white/15 text-white" : "bg-[#f4ede0] text-[#1e1b2e]"
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="bg-white/98 px-4 pb-5 pt-3 shadow-lg backdrop-blur-xl lg:hidden">
          <ul className="space-y-1">
            {NAV.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                      active ? "bg-amber-100 text-[#8f5306]" : "text-[#2c2740] hover:bg-[#f4ede0]"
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
