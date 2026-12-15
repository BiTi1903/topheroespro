"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sparkles, Search, Pause, ChevronRight, ChevronDown, ChevronUp,
  House, Shield, Users, Map, Calculator, Library, Swords, Castle, Shirt, Crown, Newspaper, Compass, Film, type LucideIcon } from "lucide-react";
import { NAV } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";

import Brand from "./Brand";
import { useEffects } from "@/context/EffectsContext";
import dynamic from "next/dynamic";

const QuickSearch = dynamic(() => import("./QuickSearch"));

const mainLinks = NAV.filter(item => !["/tra-cuu/trang-bi", "/tra-cuu/lau-dai", "/skin-phao-dai"].includes(item.href));
const library = [
  { nameEn: "Reference", nameVi: "Kho tra cứu", href: "/tra-cuu" },
  ...NAV.filter(item => item.href.startsWith("/tra-cuu/")),
  { nameEn: "Hero skins", nameVi: "Skin anh hùng", href: "/skin-anh-hung" },
  { nameEn: "Castle skins", nameVi: "Skin pháo đài", href: "/skin-phao-dai" },
  { nameEn: "New guides", nameVi: "Cẩm nang mới", href: "/#news" },
  { nameEn: "Getting started", nameVi: "Hướng dẫn tân thủ", href: "/#tan-thu" },
  { nameEn: "Adventure map", nameVi: "Bản đồ Mạo Hiểm", href: "/mao-hiem" },
  { nameEn: "Cinema", nameVi: "Rạp chiếu", href: "/dai-chien" },
];

const symbols: Record<string, LucideIcon> = {
  "/": House, "/anh-hung": Shield, "/doi-hinh": Users, "/mua-giai": Map,
  "/cong-cu": Calculator, "/tra-cuu": Library, "/tra-cuu/trang-bi": Swords,
  "/tra-cuu/lau-dai": Castle, "/skin-anh-hung": Shirt, "/skin-phao-dai": Crown,
  "/#news": Newspaper, "/#tan-thu": Compass, "/dai-chien": Film
};

function NavSymbol({ href }: {href: string}) {
  const Icon = symbols[href] ?? Compass;
  return <Icon className="nav-symbol" size={18} aria-hidden strokeWidth={1.65}/>;
}

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href.startsWith("/#")) return false;
  if (href === "/tra-cuu") return pathname === href;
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
  const dropdown = useRef<HTMLDetailsElement>(null);
  const [deep, setDeep] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    function dismiss(event: Event) {
      const menu = dropdown.current;
      if (menu?.open && !menu.contains(event.target as Node)) menu.open = false;
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, []);
  useEffect(() => {
    let lastScrolled = false;
    let lastDeep = false;
    const scroll = () => {
      const y = window.scrollY;
      const scrolled = y > 30;
      const deep = y > window.innerHeight * .85;
      if (scrolled !== lastScrolled) setScrolled(scrolled);
      if (deep !== lastDeep) setDeep(deep);
      lastScrolled = scrolled;
      lastDeep = deep;
    };
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
    };
  }, []);
  const admin = pathname.startsWith("/admin");
  const dialog = useRef<HTMLDialogElement>(null);
  const [panel, setPanel] = useState<"search" | "menu" | null>(null);
  const close = () => {
    dialog.current?.close();
    if (dropdown.current) dropdown.current.open = false;
  };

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
    if (admin) return;
    function shortcut(event: KeyboardEvent) {
      if (document.querySelector("dialog[open]:not(.nav-panel)")) return;
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dropdown.current) dropdown.current.open = false;
        setPanel("search");
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [admin]);

  if (admin) return null;
  const links = mainLinks.map(item => (
    <Link key={item.href} href={item.href} onClick={close}
      aria-current={isActive(pathname,item.href) ? "page" : undefined}
      className="nav-item">
      <NavSymbol href={item.href} />
      {lang === "vi" ? item.nameVi : item.nameEn}
      <ChevronRight size={16} aria-hidden />
    </Link>
  ));
  const shelf = (
    <div className="library-links">
      {library.map(item => (
        <Link href={item.href} key={item.href} onClick={close} aria-current={isActive(pathname, item.href) ? "page" : undefined}>
          <NavSymbol href={item.href} />
          {t(item.nameEn, item.nameVi)}
        </Link>
      ))}
      <button className="effect-toggle" aria-pressed={!reduced} disabled={systemReduced} onClick={toggle}>
        {reduced ? <Pause size={16} /> : <Sparkles size={16} />}{effectLabel}
      </button>
    </div>
  );
  return (
    <>
      <header className={`masthead ${pathname === "/" ? "over-scene" : ""} ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-shell">
          <Brand />
          <nav className="hidden min-[1180px]:flex primary-nav">
            {links}
            <details className="nav-library" ref={dropdown} onKeyDown={e => {
              if (e.key === "Escape") {
                e.currentTarget.open = false;
                e.currentTarget.querySelector("summary")?.focus();
              }
            }}>
              <summary className="nav-item" data-selected={library.some(item => isActive(pathname, item.href))}>
                {t("Library", "Thư viện")} <ChevronDown size={14} />
              </summary>
              {shelf}
            </details>
          </nav>
          <div className="nav-controls">
            <button className="nav-icon" onClick={() => setPanel("search")}
              aria-label={t("Search","Tìm kiếm")} title="Ctrl / ⌘ K"><Search size={19}/><kbd aria-hidden>Ctrl K</kbd></button>
            <button className="language" aria-label={t("Switch language","Chuyển ngôn ngữ")}
              onClick={() => setLang(lang === "en" ? "vi" : "en")}>{lang.toUpperCase()}</button>
            <button className="grid size-10 place-items-center min-[1180px]:hidden" onClick={() => setPanel("menu")}
              aria-expanded={panel === "menu"} aria-label={t("Open menu","Mở menu")}><Menu/></button>
          </div>
        </div>
      </header>
      {deep && pathname !== "/" && <a className="jump-top" href="#content"
        onClick={e => {e.preventDefault(); window.scrollTo({top: 0}); document.getElementById("content")?.focus({preventScroll:true});}}
        aria-label={t("Back to top", "Lên đầu trang")}><ChevronUp size={20}/></a>}
      <dialog data-panel={panel} ref={dialog} onClose={() => setPanel(null)} onClick={e => { if (e.currentTarget === e.target) close(); }}
        className="nav-panel fixed m-auto max-h-[85dvh] w-[92%] max-w-lg overscroll-contain rounded-2xl border border-gold-bright/30 bg-night text-white shadow-2xl backdrop:bg-black/70"
        aria-label={panel === "search" ? t("Search","Tìm kiếm") : "Menu"}>
        <div className="px-4 pb-5 sm:px-6 sm:pb-6">
          <div className="sticky top-0 z-10 flex items-center justify-between bg-night py-3">
            <strong className="font-display text-xl text-[#ffe0a4]">{panel === "search" ? t("Search","Tìm kiếm") : "Top Heroes"}</strong>
            <button className="grid size-10 place-items-center" aria-label={t("Close","Đóng")} onClick={close}><X/></button>
          </div>
          {panel === "menu" && <nav className="flex flex-col menu-items">
            <button className="menu-search" onClick={()=>setPanel("search")}><Search size={17}/>{t("Find heroes, skins, tools…","Tìm tướng, skin, công cụ…")}</button>
            {links}
            <p className="search-count">{t("Library", "Thư viện")}</p>
            {shelf}
          </nav>}
          {panel === "search" && <QuickSearch close={close}/>}
        </div>
      </dialog>
    </>
  );
}
