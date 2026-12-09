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
  return pathname.startsWith(href);
}

export default function Navbar() {
  const pathname = usePathname() || "/";
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solidBg = scrolled || pathname !== "/";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solidBg
          ? "border-b border-gold/25 bg-[#0b0a12]/92 shadow-[0_8px_32px_rgba(0,0,0,0.55)] backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-black/70 via-black/35 to-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Emblem + Brand */}
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-xl border border-gold/70 bg-gradient-to-b from-amber-500/30 to-amber-950/70 shadow-[0_0_16px_rgba(245,197,66,0.28)] transition group-hover:scale-105">
            <Shield className="h-5 w-5 text-gold" />
          </span>
          <span className="leading-tight">
            <span className="font-display block text-lg font-extrabold tracking-widest text-gold-gradient sm:text-xl">
              {SITE.name}
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
              {t("Fantasy Strategy Portal", "Cẩm nang & Nâng cấp")}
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
                  className={`rounded-lg px-3.5 py-2 text-sm font-semibold tracking-wide transition ${
                    active
                      ? "bg-gold/15 text-gold-soft ring-1 ring-gold/45"
                      : "text-parchment/85 hover:bg-white/5 hover:text-gold-soft"
                  }`}
                >
                  {lang === "vi" ? item.nameVi : item.nameEn}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right Controls: Language Switcher + Play Now CTA */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setLang(lang === "en" ? "vi" : "en")}
            aria-label="Switch language"
            className="inline-flex items-center gap-1.5 rounded-lg border border-gold/30 bg-black/45 px-2.5 py-1.5 text-xs font-bold uppercase tracking-wider text-parchment transition hover:border-gold/70 hover:text-gold-soft cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5 text-gold" />
            <span>{lang === "en" ? "EN" : "VI"}</span>
          </button>

          <a
            href={SITE.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-fantasy-gold hidden !px-4 !py-2 text-xs uppercase tracking-wider sm:inline-flex"
          >
            <span>{t("Play Now", "Chơi ngay")}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="grid h-10 w-10 place-items-center rounded-lg border border-gold/30 bg-black/50 text-parchment lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5 text-gold" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-gold/20 bg-[#0d0b15]/98 px-4 pb-5 pt-3 backdrop-blur-xl lg:hidden">
          <ul className="space-y-1">
            {NAV.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                      active
                        ? "border border-gold/40 bg-gold/15 text-gold-soft"
                        : "text-parchment/90 hover:bg-white/5"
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
            <span>{t("Play Now", "Chơi ngay")}</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      )}
    </header>
  );
}
