"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Crown, Search, ArrowUpRight } from "lucide-react";
import { NAV, SITE } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";

import dynamic from "next/dynamic";

const QuickSearch = dynamic(() => import("./QuickSearch"));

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
      className="border-b border-transparent py-4 text-sm font-medium text-white/85 transition-colors hover:text-gold-bright aria-[current]:border-gold-bright aria-[current]:text-gold-bright">
      {lang === "vi" ? item.nameVi : item.nameEn}
    </Link>
  ));
  const play = (
    <a href={SITE.downloadUrl} target="_blank" rel="noopener noreferrer" onClick={close}
      className="inline-flex items-center justify-center gap-2 rounded-md bg-linear-to-br from-[#ffe5a5] to-[#dfa94e] px-5 py-3 text-sm font-bold text-[#261807] transition hover:brightness-110">
      {t("Play now","Chơi ngay")}<ArrowUpRight size={16}/>
    </a>
  );
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#f6d59226] bg-[#090d19]/95 text-white backdrop-blur-lg">
        <div className="mx-auto flex h-16 w-[91%] max-w-[1216px] items-center justify-between gap-2 sm:h-[76px] sm:w-[89%]">
          <Link href="/" className="flex items-center gap-2.5 font-display text-[17px] font-bold tracking-tight text-[#fff1d4] sm:text-[22px]">
            <Crown className="size-7 text-[#f4ce82] sm:size-8" strokeWidth={1.65}/>Top Heroes
          </Link>
          <nav className="hidden gap-5 min-[1160px]:flex xl:gap-7">{links}</nav>
          <div className="flex items-center gap-1 sm:gap-3">
            <button className="grid size-10 place-items-center hover:text-gold-bright" onClick={() => setPanel("search")}
              aria-label={t("Search","Tìm kiếm")}><Search size={20}/></button>
            <button className="h-10 min-w-9 text-sm font-semibold text-gold-bright" aria-label={t("Switch language","Chuyển ngôn ngữ")}
              onClick={() => setLang(lang === "en" ? "vi" : "en")}>{lang.toUpperCase()}</button>
            <div className="hidden sm:flex">{play}</div>
            <button className="grid size-10 place-items-center min-[1160px]:hidden" onClick={() => setPanel("menu")}
              aria-expanded={panel === "menu"} aria-label={t("Open menu","Mở menu")}><Menu/></button>
          </div>
        </div>
      </header>
      <dialog ref={dialog} onClose={() => setPanel(null)} onClick={e => { if (e.currentTarget === e.target) close(); }}
        className="fixed m-auto max-h-[85dvh] w-[92%] max-w-lg overscroll-contain rounded-2xl border border-gold-bright/30 bg-night text-white shadow-2xl backdrop:bg-black/70"
        aria-label={panel === "search" ? t("Search","Tìm kiếm") : "Menu"}>
        <div className="px-6 pb-6">
          <div className="sticky top-0 flex items-center justify-between bg-night py-3">
            <strong className="font-display text-xl text-[#ffe0a4]">{panel === "search" ? t("Search","Tìm kiếm") : "Top Heroes"}</strong>
            <button className="grid size-10 place-items-center" aria-label={t("Close","Đóng")} onClick={close}><X/></button>
          </div>
          {panel === "menu" && <nav className="flex flex-col">{links}{play}</nav>}
          {panel === "search" && <QuickSearch close={close}/>}
        </div>
      </dialog>
    </>
  );
}
