"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sparkles, Search, Download, Pause, ChevronRight } from "lucide-react";
import { NAV, SITE } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";

import Brand from "./Brand";
import { useEffects } from "@/context/EffectsContext";
import dynamic from "next/dynamic";

const QuickSearch = dynamic(() => import("./QuickSearch"));

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href.startsWith("/#")) return false;
  if (href === "/skin-phao-dai") return pathname === href || pathname === "/skin-anh-hung";
  if (href === "/mua-giai") return pathname.startsWith("/mua-giai") || pathname.startsWith("/seasons/");
  if (href === "/cong-cu") {
    return pathname.startsWith("/cong-cu") || pathname.startsWith("/vanmay") || pathname.startsWith("/count/");
  }
  return pathname.startsWith(href);
}

export default function Navbar() {
  const pathname = usePathname() || "/";
  const { lang, setLang, t } = useLanguage();
  const { reduced, systemReduced, toggle } = useEffects();
  const effectLabel = systemReduced ? t("Reduced motion enabled on your device", "Thiết bị đang giảm chuyển động")
    : reduced ? t("Enable effects", "Bật hiệu ứng") : t("Pause effects", "Tắt hiệu ứng");
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 30);
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  const dialog = useRef<HTMLDialogElement>(null);
  const [panel, setPanel] = useState<"search" | "menu" | null>(null);
  const close = () => dialog.current?.close();

  useEffect(() => {
    close();
  }, [pathname]);

  useEffect(() => {
    if (!panel) return;
    const element = dialog.current!;
    element.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [panel]);

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPanel("search");
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);

  const links = NAV.map(item => (
    <Link key={item.href} href={item.href} onClick={close}
      aria-current={isActive(pathname,item.href) ? "page" : undefined}
      className="nav-item">
      {lang === "vi" ? item.nameVi : item.nameEn}
      <ChevronRight size={16} aria-hidden />
    </Link>
  ));
  const play = (
    <a href={SITE.downloadUrl} target="_blank" rel="noopener noreferrer" onClick={close}
      className="btn-fantasy-gold download">
      <Download size={16}/>{t("Download","Tải game")}
    </a>
  );
  return (
    <>
      <header className={`masthead ${pathname === "/" && !scrolled ? "over-scene" : ""}`}>
        <div className="nav-shell">
          <Brand />
          <nav className="hidden min-[1180px]:flex primary-nav">{links}</nav>
          <div className="nav-controls">
            <button className="nav-icon" onClick={() => setPanel("search")}
              aria-label={t("Search","Tìm kiếm")} title="Ctrl / ⌘ K"><Search size={20}/></button>
            <button className="nav-icon effect-toggle" title={effectLabel} aria-label={effectLabel}
              aria-pressed={!reduced} disabled={systemReduced} onClick={toggle}>
              {reduced ? <Pause size={18}/> : <Sparkles size={19}/>}
            </button>
            <button className="language" aria-label={t("Switch language","Chuyển ngôn ngữ")}
              onClick={() => setLang(lang === "en" ? "vi" : "en")}>{lang.toUpperCase()}</button>
            <div className="hidden sm:flex">{play}</div>
            <button className="grid size-10 place-items-center min-[1180px]:hidden" onClick={() => setPanel("menu")}
              aria-expanded={panel === "menu"} aria-label={t("Open menu","Mở menu")}><Menu/></button>
          </div>
        </div>
      </header>
      <dialog ref={dialog} onClose={() => setPanel(null)} onClick={e => { if (e.currentTarget === e.target) close(); }}
        className="nav-panel fixed m-auto max-h-[85dvh] w-[92%] max-w-lg overscroll-contain rounded-2xl border border-gold-bright/30 bg-night text-white shadow-2xl backdrop:bg-black/70"
        aria-label={panel === "search" ? t("Search","Tìm kiếm") : "Menu"}>
        <div className="px-6 pb-6">
          <div className="sticky top-0 z-10 flex items-center justify-between bg-night py-3">
            <strong className="font-display text-xl text-[#ffe0a4]">{panel === "search" ? t("Search","Tìm kiếm") : "Top Heroes"}</strong>
            <button className="grid size-10 place-items-center" aria-label={t("Close","Đóng")} onClick={close}><X/></button>
          </div>
          {panel === "menu" && <nav className="flex flex-col menu-items">{links}{play}</nav>}
          {panel === "search" && <QuickSearch close={close}/>}
        </div>
      </dialog>
    </>
  );
}
