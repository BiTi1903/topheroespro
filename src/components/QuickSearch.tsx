"use client";

import { useState } from "react";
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
    <>
      <label className="flex items-center gap-3 border-b border-white/15 pb-4">
        <Search size={20} className="text-gold-bright"/>
        <input autoFocus value={query} onChange={e => setQuery(e.target.value)}
          aria-label={t("Search","Tìm kiếm")} className="min-w-0 flex-1 py-2 outline-none"
          type="search" placeholder={t("Heroes, tools, seasons…","Tên tướng, công cụ, mùa giải…")}/>
      </label>
      {!results.length && <p role="status" className="py-5">{t("No matches","Không tìm thấy kết quả")}</p>}
      {results.map(item => (
        <Link key={item.vi} href={item.href} onClick={close}
          className="flex items-center justify-between gap-3 border-b border-white/10 py-3.5 text-sm hover:text-gold-bright">
          {t(item.en,item.vi)}<ArrowUpRight size={16} className="shrink-0 text-gold-bright"/>
        </Link>
      ))}
    </>
  );
}
