"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, Compass, Users, Calculator } from "lucide-react";
import { ALL_HEROES, gearArt, gearLink, heroThumb } from "@/data/heroes";
import { HERO_SKINS, outfitArt, outfitLink, outfitOwner } from "@/data/hero-skins";
import { LINEUPS } from "@/data/lineups";
import { SKINS, skinArt, skinLink } from "@/data/skins";
import { NAV, TOOLS } from "@/data/site";
import { CHRONICLES } from "@/data/seasons";
import { useLanguage } from "@/context/LanguageContext";
import { normalizeSearch } from "@/lib/search";

const items: {
  vi: string;
  en: string;
  href: string;
  kind?: "hero" | "gear" | "skin" | "season" | "team" | "tool";
  image?: string;
}[] = [
  ...NAV.map(n => ({ vi:n.nameVi, en:n.nameEn, href:n.href })),
  { vi:"Kho tra cứu", en:"Reference", href:"/tra-cuu" },
  { vi:"Hướng dẫn tân thủ", en:"Getting started", href:"/#tan-thu" },
  { vi:"Phim giới thiệu", en:"Introduction film", href:"/#gioi-thieu" },
  { vi:"Rạp chiếu Đại Chiến Vương Thành", en:"Battle cinema", href:"/dai-chien" },
  { vi:"Cẩm nang mới", en:"Latest guides", href:"/#news" },
  ...ALL_HEROES.map(h => ({ vi:h.name, en:h.enName, href:"/anh-hung?hero="+h.id, kind:"hero" as const, image:heroThumb(h) })),
  ...ALL_HEROES.flatMap(h => h.exclusiveGear ? [{
    vi: `${h.exclusiveGear.name} · ${h.exclusiveGear.skill} · ${h.name}`,
    en: `${h.exclusiveGear.name} · ${h.exclusiveGear.skill} · ${h.enName}`,
    href: gearLink(h), kind: "gear" as const, image: gearArt(h),
  }] : []),
  ...LINEUPS.map(l => ({ vi:l.name, en:l.nameEn, href:"/doi-hinh?team="+l.id, kind:"team" as const })),
  { vi:"Skin pháo đài", en:"Castle skins", href:"/skin-phao-dai", kind:"skin", image:"/images/skins/bo-skin-160.webp" },
  { vi:"Skin anh hùng", en:"Hero skins", href:"/skin-anh-hung", kind:"skin" },
  ...HERO_SKINS.map(s => ({
    vi: `Skin ${outfitOwner(s.hero)} · ${s.name}`,
    en: `${s.hero.enName} · ${s.name}`,
    href: outfitLink(s), kind: "skin" as const, image: outfitArt(s),
  })),
  ...SKINS.map(s => ({ vi:"Skin · "+s.name, en:"Skin · "+s.name, href:skinLink(s), kind:"skin" as const, image:skinArt(s) })),
  ...CHRONICLES.map(s => ({ vi:s.code+" · "+s.nameVi, en:s.code+" · "+s.nameEn, href:s.href, kind:"season" as const, image:`/images/seasons/chronicle/${s.id}-480.webp` })),
  ...TOOLS.map(tool => ({ vi:tool.title, en:tool.titleEn, href:tool.href, kind:"tool" as const })),
];

export default function QuickSearch({ close }: { close: () => void }) {
  const [query, setQuery] = useState("");
  const { t } = useLanguage();
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const term = normalizeSearch(query);
  const results = term ? items.filter(item => normalizeSearch(item.vi+" "+item.en).includes(term)) : items.slice(1,9);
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
          type="search" placeholder={t("Heroes, gear, skills…","Tướng, trang bị, kỹ năng…")}/>
      </label>
      <p role="status" className="search-count">
        {term ? t(`${results.length} results`, `${results.length} kết quả`) : t("Quick links","Truy cập nhanh")}
      </p>
      {!results.length && <p className="pb-5 text-sm text-ink-soft">{t("Try a hero name or a season such as S3.", "Thử tên một tướng hoặc mã mùa giải như S3.")}</p>}
      <div ref={list} className="max-h-[50dvh] overflow-y-auto overscroll-contain">
        {results.map(item => (
          <Link key={item.vi+item.href} href={item.href} onClick={close}
            className="search-hit" data-kind={item.kind}>
            <span className="search-thumb" aria-hidden>
              {item.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.image} alt="" loading="lazy" />
              ) : item.kind === "tool" ? <Calculator size={17} /> : item.kind === "team" ? <Users size={17} /> : <Compass size={17} />}
            </span>
            {t(item.en,item.vi)}<ArrowUpRight size={16} className="shrink-0 text-gold-bright"/>
          </Link>
        ))}
      </div>
    </div>
  );
}
