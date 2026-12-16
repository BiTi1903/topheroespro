"use client";

import { memo, useCallback, useEffect, useState, useRef, type ReactNode } from "react";
import IntentLink from "@/components/ui/IntentLink";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import {
  Menu, X, Sparkles, Search, Pause, ChevronRight, ChevronDown, ChevronUp,
  House, Shield, Users, Map, Calculator, Library, BookOpen, Shirt, Newspaper, Compass, Film, type LucideIcon,
} from "lucide-react";
import { NAV, SEASONS_LINK, GLOSSARY_LINK, SKIN_LINKS, TOOLS, UPGRADE_TABLES, type NavItem } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";
import { useEffects } from "@/context/EffectsContext";
import { toolIcons } from "./ui/toolIcons";
import Brand from "./Brand";

const QuickSearch = dynamic(() => import("./QuickSearch"));

const library = [
  SEASONS_LINK, GLOSSARY_LINK,
  { nameEn: "New guides", nameVi: "Cẩm nang mới", href: "/#news" },
  { nameEn: "Getting started", nameVi: "Hướng dẫn tân thủ", href: "/#tan-thu" },
  { nameEn: "Adventure map", nameVi: "Bản đồ Mạo Hiểm", href: "/mao-hiem" },
  { nameEn: "Cinema", nameVi: "Rạp chiếu", href: "/dai-chien" },
];

const symbols: Record<string, LucideIcon> = {
  "/": House, "/anh-hung": Shield, "/doi-hinh": Users, "/mua-giai": Map, "/thuat-ngu": BookOpen,
  "/#news": Newspaper, "/#tan-thu": Compass, "/dai-chien": Film,
};

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href === "/mua-giai") return pathname.startsWith("/mua-giai") || pathname.startsWith("/seasons/");
  if (href === "/cong-cu") {
    return pathname.startsWith("/cong-cu") || pathname.startsWith("/vanmay") || pathname.startsWith("/count/");
  }
  return pathname.startsWith(href);
}

type Group = "tools" | "skin" | "library";

const Navigation = memo(function Navigation({ pathname, close, mobile = false }: { pathname: string; close: () => void; mobile?: boolean }) {
  const { t } = useLanguage();
  const { reduced, systemReduced, toggle } = useEffects();
  const effectLabel = systemReduced ? t("Reduced motion enabled on your device", "Thiết bị đang giảm chuyển động")
    : reduced ? t("Enable effects", "Bật hiệu ứng") : t("Pause effects", "Tắt hiệu ứng");
  const [open, setOpen] = useState<Group | null>(null);
  const dropdown = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const hovered = useRef(false);

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (!open || mobile) return;
    function dismiss(event: Event) {
      if (!dropdown.current?.contains(event.target as Node)) setOpen(null);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        dropdown.current?.querySelector<HTMLButtonElement>("button[aria-expanded]")?.focus();
        setOpen(null);
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open, mobile]);

  function navigate() {
    setOpen(null);
    close();
  }

  function link(item: NavItem, primary = false) {
    const Icon = symbols[item.href] ?? Compass;
    return (
      <IntentLink key={item.href} href={item.href} onClick={navigate} className={primary ? "nav-item" : undefined}
        aria-current={isActive(pathname, item.href) ? "page" : undefined}>
        <Icon className="nav-symbol" size={18} aria-hidden strokeWidth={1.65}/>
        {t(item.nameEn, item.nameVi)}
        {primary && <ChevronRight size={16} aria-hidden />}
      </IntentLink>
    );
  }

  function group(id: Group, label: string, Icon: LucideIcon, active: boolean, children: ReactNode) {
    const expanded = open === id;
    const panelId = (mobile ? "mobile-" : "desktop-") + id;
    const split = id === "tools" && !mobile;
    return (
      <div className="nav-library" data-group={id} ref={expanded ? dropdown : undefined}
        onPointerEnter={e => {
          if (mobile || e.pointerType !== "mouse") return;
          clearTimeout(timer.current);
          hovered.current = true;
          setOpen(id);
        }}
        onPointerLeave={e => {
          if (mobile || e.pointerType !== "mouse") return;
          clearTimeout(timer.current);
          timer.current = setTimeout(() => setOpen(current => current === id ? null : current), 160);
        }}>
        <div className="nav-item" data-selected={active}>
          {split && <IntentLink href="/cong-cu" onClick={navigate}>{label}</IntentLink>}
          <button type="button" aria-expanded={expanded} aria-controls={expanded ? panelId : undefined}
            aria-label={split ? t("Tools menu", "Menu công cụ") : undefined}
            onClick={event => {
              clearTimeout(timer.current);
              const firstClickAfterHover = hovered.current && event.detail > 0;
              setOpen(expanded && !firstClickAfterHover ? null : id);
              hovered.current = false;
            }}>
            {mobile && <Icon className="nav-symbol" size={18} aria-hidden />}
            {!split && label}
            <ChevronDown className="nav-chevron" size={15} aria-hidden />
          </button>
        </div>
        {expanded && <div className="library-links" id={panelId}>{children}</div>}
      </div>
    );
  }

  return (
    <>
      {NAV.map(item => link(item, true))}
      {group("tools", t("Tools", "Công Cụ"), Calculator, isActive(pathname, "/cong-cu"), <>
        <IntentLink className="all-tools" href="/cong-cu" onClick={navigate}>
          {t("All tools", "Tất cả công cụ")} <ChevronRight size={16} aria-hidden />
        </IntentLink>
        <div>
          <p>{t("Upgrade tables", "Bảng nâng cấp")}</p>
          {UPGRADE_TABLES.map(item => {
            const Icon = toolIcons[item.iconName];
            return (
              <IntentLink key={item.href} href={item.href} onClick={navigate}>
                <Icon className="nav-symbol" size={18} aria-hidden />{t(item.nameEn, item.nameVi)}
              </IntentLink>
            );
          })}
        </div>
        <div>
          <p>{t("Other tools", "Công cụ khác")}</p>
          {TOOLS.map(item => {
            const Icon = toolIcons[item.iconName];
            return (
              <IntentLink key={item.href} href={item.href} onClick={navigate}>
                <Icon className="nav-symbol" size={18} aria-hidden />{t(item.titleEn, item.title)}
              </IntentLink>
            );
          })}
        </div>
      </>)}
      {group("skin", "Skin", Shirt, SKIN_LINKS.some(item => isActive(pathname, item.href)),
        SKIN_LINKS.map(item => (
          <IntentLink key={item.href} href={item.href} onClick={navigate}
            aria-current={isActive(pathname, item.href) ? "page" : undefined}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.image} alt="" className="size-11 shrink-0 object-contain" />
            {t(item.nameEn, item.nameVi)}
            <ChevronRight size={16} aria-hidden className="ml-auto text-gold" />
          </IntentLink>
        )))}
      {group("library", t("Library", "Thư viện"), Library, library.some(item => isActive(pathname, item.href)), <>
        {library.map(item => link(item))}
        <button className="effect-toggle" aria-pressed={!reduced} disabled={systemReduced} onClick={toggle}>
          {reduced ? <Pause size={16} /> : <Sparkles size={16} />}{effectLabel}
        </button>
      </>)}
    </>
  );
});

export default function Navbar() {
  const pathname = usePathname() || "/";
  const { lang, setLang, t } = useLanguage();
  const [deep, setDeep] = useState(false);
  const [scrolled, setScrolled] = useState(false);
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
  const close = useCallback(() => dialog.current?.close(), []);

  useEffect(() => {
    close();
  }, [pathname, close]);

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
        setPanel("search");
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [admin]);

  if (admin) return null;
  return (
    <>
      <header className={`masthead ${pathname === "/" ? "over-scene" : ""} ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-shell">
          <Brand />
          <nav className="primary-nav">
            <Navigation key={pathname} pathname={pathname} close={close} />
          </nav>
          <div className="nav-controls">
            <button className="nav-icon" onClick={() => setPanel("search")}
              aria-label={t("Search","Tìm kiếm")} title="Ctrl / ⌘ K"><Search size={19}/><kbd aria-hidden>Ctrl K</kbd></button>
            <button className="language" aria-label={t("Switch language","Chuyển ngôn ngữ")}
              onClick={() => setLang(lang === "en" ? "vi" : "en")}>{lang.toUpperCase()}</button>
            <button className="grid size-10 place-items-center lg:hidden" onClick={() => setPanel("menu")}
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
            <button className="menu-search" onClick={()=>setPanel("search")}><Search size={17}/>{t("Find heroes, skins, tools…","Tìm Anh Hùng, skin, công cụ…")}</button>
            <Navigation pathname={pathname} close={close} mobile />
          </nav>}
          {panel === "search" && <QuickSearch close={close}/>}
        </div>
      </dialog>
    </>
  );
}
