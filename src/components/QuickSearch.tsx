"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, Compass, Users, Calculator, X, CircleX, Shield, Shirt, Castle, Trophy, BookOpen, Map, SearchX, type LucideIcon } from "lucide-react";
import { ALL_HEROES, gearArt, gearLink, heroThumb } from "@/data/heroes";
import { HERO_SKINS, outfitArt, outfitLink, outfitOwner } from "@/data/hero-skins";
import { LINEUPS, presetName } from "@/data/lineups";
import { SKINS, skinArt, skinLink } from "@/data/skins";
import { FACTIONS, NAV, SEASONS_LINK, GLOSSARY_LINK, SKIN_LINKS, TOOLS, UPGRADE_TABLES } from "@/data/site";
import { CHRONICLES } from "@/data/seasons";
import { useLanguage } from "@/context/LanguageContext";
import { normalizeSearch } from "@/lib/search";

const items: {
  vi: string;
  en: string;
  href: string;
  kind?: "hero" | "skill" | "gear" | "skin" | "season" | "team" | "tool";
  image?: string;
}[] = [
  ...[...NAV, SEASONS_LINK, GLOSSARY_LINK].map(n => ({ vi:n.nameVi, en:n.nameEn, href:n.href })),
  { vi:"Công Cụ", en:"Tools", href:"/cong-cu", kind:"tool" },
  ...SKIN_LINKS.map(s => ({ vi:s.nameVi, en:s.nameEn, href:s.href, kind:"skin" as const, image:s.image })),
  ...UPGRADE_TABLES.map(item => ({ vi:item.titleVi, en:item.titleEn, href:item.href, kind:"tool" as const })),
  { vi:"Khám phá", en:"Getting started", href:"/#tan-thu" },
  { vi:"Rạp Phim", en:"Introduction film", href:"/#gioi-thieu" },
  { vi:"Phim 3D Trái Tim Cổ Thụ", en:"Heart of the Elder Tree 3D film", href:"/dai-chien?phim=co-thu" },
  { vi:"Bản đồ Mạo Hiểm", en:"Adventure map", href:"/mao-hiem" },
  { vi:"Rạp phim Đại Chiến Vũ Trụ", en:"Battle cinema", href:"/dai-chien" },
  { vi:"Cập nhật mới", en:"Latest guides", href:"/#news" },
  ...ALL_HEROES.map(h => ({ vi:h.name, en:h.enName, href:"/anh-hung?hero="+h.id, kind:"hero" as const, image:heroThumb(h, true) })),
  { vi:"Bảng xếp hạng · Ảnh pháo đài", en:"Community photos", href:"/bang-xep-hang" },
  { vi:"BXH Pháo Đài", en:"Castle rankings", href:"/bang-xep-hang?muc=phao-dai", kind:"skin" },
  { vi:"BXH Đội Hình", en:"Team rankings", href:"/bang-xep-hang?muc=doi-hinh", kind:"team" },
  ...ALL_HEROES.flatMap(h => h.skills.map(s => ({
    vi: s.name+" · "+h.name, en:s.name+" · "+h.enName, href:"/anh-hung?hero="+h.id,
    kind:"skill" as const, image:heroThumb(h,true),
  }))),
  ...ALL_HEROES.flatMap(h => h.exclusiveGear ? [{
    vi: `${h.exclusiveGear.name} · ${h.exclusiveGear.skill} · ${h.name}`,
    en: `${h.exclusiveGear.name} · ${h.exclusiveGear.skill} · ${h.enName}`,
    href: gearLink(h), kind: "gear" as const, image: gearArt(h, true),
  }] : []),
  ...LINEUPS.map(l => ({ vi:presetName(l) + " · " + (FACTIONS.find(f => f.id === l.faction)?.nameVi ?? "Hỗn hợp"), en:l.nameEn, href:"/doi-hinh?team="+l.id, kind:"team" as const })),
  ...HERO_SKINS.map(s => ({
    vi: `Skin ${outfitOwner(s.hero)} · ${s.name}`,
    en: `${s.hero.enName} · ${s.name}`,
    href: outfitLink(s), kind: "skin" as const, image: outfitArt(s),
  })),
  ...SKINS.map(s => ({ vi:"Skin · "+s.name, en:"Skin · "+s.name, href:skinLink(s), kind:"skin" as const, image:skinArt(s) })),
  ...CHRONICLES.map(s => ({ vi:s.code+" · "+s.nameVi, en:s.code+" · "+s.nameEn, href:s.href, kind:"season" as const, image:`/images/seasons/chronicle/${s.id}-480.webp` })),
  ...TOOLS.map(tool => ({ vi:tool.title, en:tool.titleEn, href:tool.href, kind:"tool" as const })),
];

const quick: [string, LucideIcon][] = [
  ["/anh-hung",Shield], ["/doi-hinh",Users], ["/skin-anh-hung",Shirt], ["/skin-phao-dai",Castle],
  ["/bang-xep-hang",Trophy], ["/thuat-ngu",BookOpen], ["/cong-cu",Calculator], ["/mua-giai",Map],
];
const shortcuts = quick.map(([href, Icon]) => ({...items.find(i => i.href === href)!, Icon}));
const keyOf = (text: string) => normalizeSearch(text.replace(/[^\p{L}\p{M}\d]+/gu," "));
const indexed = items.map(item => ({ ...item, viKey: keyOf(item.vi), enKey: keyOf(item.en) }));

function rank(item: typeof indexed[number], term: string) {
  if (item.viKey === term || item.enKey === term) return 0;
  if (item.viKey.startsWith(term) || item.enKey.startsWith(term)) return 1;
  if (item.viKey.includes(term) || item.enKey.includes(term)) return 2;
  return 3;
}

export default function QuickSearch({ close }: { close: () => void }) {
  const { t } = useLanguage();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const kinds = {
    hero: "Anh hùng", skin: "Skin", gear: "Trang bị", skill: "Kỹ năng", team: "Đội hình", tool: "Công cụ", season: "Mùa giải"
  };
  const term = keyOf(query);
  const words = term.split(" ");
  const idle = !term && !category;
  const results = idle ? [] : indexed.filter(i => (!category || category === i.kind)
    && words.every(w => i.viKey.includes(w) || i.enKey.includes(w)))
    .sort((a,b) => rank(a,term) - rank(b,term));

  function update(value: string, kind = category) {
    setQuery(value);
    setCategory(kind);
    if (list.current) list.current.scrollTop = 0;
  }

  return (
    <div className="quick-finder" onKeyDown={event => {
      if (event.nativeEvent.isComposing) return;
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
      <div className="quick-field">
        <Search size={21} aria-hidden/>
        <input ref={input} autoFocus value={query} onChange={e => update(e.target.value)}
          aria-label="Tìm kiếm" type="search" placeholder="Tìm anh hùng, skin, kỹ năng…" autoComplete="off"/>
        {query && <button aria-label="Xóa từ khóa" onClick={() => {update("");input.current?.focus();}}><CircleX size={17}/></button>}
        <button aria-label="Đóng" onClick={close}><X size={21}/></button>
      </div>
      <div className="search-kinds" role="group" aria-label="Danh mục">
        {Object.entries({"":"Tất cả",...kinds}).map(([id,name]) =>
          <button key={id} type="button" aria-pressed={id===category} onClick={() => update(query,id)}>{name}</button>
        )}
      </div>
      <div className="search-count" role="status">{idle ? "Truy cập nhanh" : results.length+" kết quả"}</div>
      <div ref={list} className={idle ? "quick-links" : "quick-results"}>
        {idle ? shortcuts.map(({href, Icon, vi}) =>
          <Link prefetch={false} key={href} href={href} onClick={close}>
            <Icon size={18} aria-hidden/>{href === "/bang-xep-hang" ? "Bảng xếp hạng" : vi}
          </Link>
        ) : results.length ? results.map((item,i) => (
          <Link prefetch={false} key={item.href+":"+i} href={item.href} onClick={close}
            className="search-hit" data-kind={item.kind}>
            <span className="search-thumb" aria-hidden>
              {item.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.image} alt="" loading="lazy" />
              ) : item.kind === "tool" ? <Calculator size={17} /> : item.kind === "team" ? <Users size={17} /> : <Compass size={17} />}
            </span>
            <span>{t(item.en,item.vi)}{item.kind && <small>{kinds[item.kind]}</small>}</span>
            <ArrowUpRight size={16} aria-hidden/>
          </Link>
        )) : <div className="py-4 text-center text-sm text-ink-soft">
          <SearchX className="mx-auto mb-3" size={28}/>Không có kết quả phù hợp.
          <button className="mx-auto mt-3 block text-gold" onClick={()=>{update("","");input.current?.focus();}}>Xóa bộ lọc</button>
        </div>}
      </div>
    </div>
  );
}
