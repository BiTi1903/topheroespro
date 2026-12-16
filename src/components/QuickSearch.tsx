"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, Compass, Users, Calculator } from "lucide-react";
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
  kind?: "hero" | "gear" | "skin" | "season" | "team" | "tool";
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

const indexed = items.map(item => ({ ...item, viKey: normalizeSearch(item.vi), enKey: normalizeSearch(item.en) }));

function rank(item: typeof indexed[number], term: string) {
  if (item.viKey === term || item.enKey === term) return 0;
  if (item.viKey.startsWith(term) || item.enKey.startsWith(term)) return 1;
  return 2;
}

export default function QuickSearch({ close }: { close: () => void }) {
  const [query, setQuery] = useState("");
  const { t } = useLanguage();
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const term = normalizeSearch(query);
  const kinds = {
    hero: t("Heroes","Anh Hùng"), skin: "Skin", gear: t("Gear","Trang bị"), team: t("Teams","Đội hình"),
    tool: t("Tools","Công cụ"), season: t("Seasons","Mùa giải")
  };
  const [category, setCategory] = useState("");
  const matches = term ? indexed.filter(item => item.viKey.includes(term) || item.enKey.includes(term))
    .sort((a,b) => rank(a,term) - rank(b,term)) : indexed;
  const results = category ? matches.filter(item => item.kind === category)
    : term ? matches : indexed.slice(1,9);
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
      <label className="menu-search">
        <Search size={20} className="text-gold-bright"/>
        <input ref={input} autoFocus value={query} onChange={e => { setQuery(e.target.value); list.current?.scrollTo({top:0}); }}
          aria-label={t("Search","Tìm kiếm")} className="min-w-0 flex-1 py-2 outline-none"
          type="search" placeholder={t("Heroes, gear, skills…","Anh Hùng, trang bị, kỹ năng…")}/>
      </label>
      <div className="search-kinds" role="group" aria-label={t("Category","Danh mục")}>
        {Object.entries({"":t("All","Tất cả"),...kinds}).map(([id, name]) =>
          <button key={id} type="button" aria-pressed={id===category} onClick={() => {
            setCategory(id);
            list.current?.scrollTo({top:0});
          }}>{name}</button>
        )}
      </div>
      <p role="status" className="search-count">
        {term || category ? t(`${results.length} results`, `${results.length} kết quả`) : t("Quick links","Truy cập nhanh")}
      </p>
      {!results.length && <div className="py-5 text-center text-sm text-ink-soft">
        <p>{t("No matches. Try a different keyword.", "Không tìm thấy kết quả. Thử từ khóa khác.")}</p>
        <button className="btn-ghost mt-4" onClick={()=>{setQuery("");setCategory("");input.current?.focus();}}>
          {t("Reset search", "Xóa bộ lọc")}
        </button>
      </div>}
      <div ref={list} className="max-h-[50dvh] overflow-y-auto overscroll-contain">
        {results.map(item => (
          <Link prefetch={false} key={item.vi+item.href} href={item.href} onClick={close}
            className="search-hit" data-kind={item.kind}>
            <span className="search-thumb" aria-hidden>
              {item.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.image} alt="" loading="lazy" />
              ) : item.kind === "tool" ? <Calculator size={17} /> : item.kind === "team" ? <Users size={17} /> : <Compass size={17} />}
            </span>
            <span>{t(item.en,item.vi)}{item.kind && <small>{kinds[item.kind]}</small>}</span><ArrowUpRight size={16} className="shrink-0 text-gold-bright"/>
          </Link>
        ))}
      </div>
    </div>
  );
}
