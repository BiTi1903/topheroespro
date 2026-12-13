"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { ALL_HEROES } from "@/data/heroes";
import { LINEUPS } from "@/data/lineups";
import { NAV, TOOLS } from "@/data/site";
import { SEASONS_DATA } from "@/data/seasons";
import { useLanguage } from "@/context/LanguageContext";

function normalize(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/g, "d").trim();
}

export default function QuickSearch({ close }: { close: () => void }) {
  const [query, setQuery] = useState("");
  const { t } = useLanguage();
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const items = [
    ...NAV.map(n => ({ vi:n.nameVi, en:n.nameEn, href:n.href })),
    { vi:"Kho tra cứu", en:"Reference", href:"/tra-cuu" },
    { vi:"Hướng dẫn tân thủ", en:"Getting started", href:"/#tan-thu" },
    ...ALL_HEROES.map(h => ({ vi:h.name, en:h.enName, href:"/anh-hung?hero="+h.id })),
    ...LINEUPS.map(l => ({ vi:l.name, en:l.name, href:"/doi-hinh?team="+l.id })),
    ...SEASONS_DATA.map(s => ({ vi:s.code+" · "+s.nameVi, en:s.code+" · "+s.nameEn, href:s.href })),
    ...TOOLS.map(tool => ({ vi:tool.title, en:tool.titleEn, href:tool.href })),
  ];
  const term = normalize(query);
  const results = term ? items.filter(item => normalize(item.vi+" "+item.en).includes(term)) : items.slice(1,9);
  return (
    <div onKeyDown={event => {
      if (event.nativeEvent.isComposing || !results.length) return;
      const links = list.current?.querySelectorAll("a");
      if (!links?.length) return;
      if (event.key === "Enter" && event.target === input.current) {
        event.preventDefault();
        links[0].click();
        return;
      }
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      event.preventDefault();
      const index = Array.from(links).findIndex(link => link === event.target);
      const next = index + (event.key === "ArrowDown" ? 1 : -1);
      if (next === -1 || next >= links.length) input.current?.focus();
      else links[next < 0 ? links.length - 1 : next].focus();
    }}>
      <label className="flex items-center gap-3 border-b border-white/15 pb-4">
        <Search size={20} className="text-gold-bright"/>
        <input ref={input} autoFocus value={query} onChange={e => setQuery(e.target.value)}
          aria-label={t("Search","Tìm kiếm")} className="min-w-0 flex-1 py-2 outline-none"
          type="search" placeholder={t("Heroes, tools, seasons…","Tên tướng, công cụ, mùa giải…")}/>
      </label>
      {!results.length && <p role="status" className="py-5">{t("No matches","Không tìm thấy kết quả")}</p>}
      <div ref={list} className="max-h-[50dvh] overflow-y-auto overscroll-contain">
        {results.map(item => (
          <Link key={item.vi+item.href} href={item.href} onClick={close}
            className="flex items-center justify-between gap-3 border-b border-white/10 py-3.5 text-sm px-2 hover:bg-night-2 hover:text-gold-bright focus-visible:bg-night-3 focus-visible:text-gold-bright focus-visible:outline-offset-[-2px]">
            {t(item.en,item.vi)}<ArrowUpRight size={16} className="shrink-0 text-gold-bright"/>
          </Link>
        ))}
      </div>
    </div>
  );
}
