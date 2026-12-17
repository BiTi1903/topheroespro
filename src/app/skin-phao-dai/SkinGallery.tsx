"use client";

import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import IntentLink from "@/components/ui/IntentLink";
import { useSearchParams } from "next/navigation";
import { Upload, Castle, Shirt, ArrowRight, ChevronLeft, ChevronRight, Crown, Gem, Info, Search, Check, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useEffects } from "@/context/EffectsContext";
import RealmParticles from "@/components/seasons/RealmParticles";
import ModelPrompt from "@/components/heroes/ModelPrompt";
import { backdropSrc, useSkinPreview } from "@/components/heroes/useSkinPreview";
import SkinStage from "@/components/heroes/SkinStage";
import { SKINS, SKIN_GROUPS, skinArt, skinStat, type Skin } from "@/data/skins";
import { pushWithScroll, useScrollRestore } from "@/lib/historyScroll";
import { HERO_SKINS, outfitArt, outfitLink, outfitOwner, type HeroSkin } from "@/data/hero-skins";
import { OutfitBonuses } from "@/components/heroes/HeroSkins";
import { normalizeSearch } from "@/lib/search";
import HeroFilter from "./HeroFilter";
import "./skins.css";

function Bonuses({ skin, type }: { skin: Skin; type: "owned" | "equipped" }) {
  const { t } = useLanguage();
  const owned = type === "owned";
  const Icon = owned ? Gem : Crown;
  return (
    <section className={`skin-bonuses ${type}`}>
      <h3><Icon size={16}/>{owned ? t("When owned","Thuộc tính sở hữu") : t("When equipped","Thuộc tính khi dùng")}</h3>
      <dl>
        {skin[type].map(([key, value, status]) => {
          const [vi, en] = skinStat(key);
          return (
            <div key={key + value}>
              <dt>{t(en, vi)}
                {status && <small>{status === "seasonal" ? t("Seasonal","Theo mùa") : t("Not activated","Chưa kích hoạt")}</small>}
              </dt>
              <dd>+{value}</dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}

type GallerySkin = Skin | HeroSkin;

// The catalogue is immutable. Normalize each entry only once, on its first search.
const terms = new WeakMap<GallerySkin, string>();

function matches(skin: GallerySkin, group: string, term: string) {
  if (group && group !== ("hero" in skin ? skin.hero.id : skin.group)) return false;
  if (!term) return true;
  let text = terms.get(skin);
  if (!text) {
    const labels = "hero" in skin
      ? [outfitOwner(skin.hero), skin.name, skin.hero.enName, ...skin.bonuses.map(b => b.vi + " " + b.en + " " + b.value)]
      : [skin.name, ...[...skin.owned, ...skin.equipped].map(([key,v]) => skinStat(key).join(" ") + " +" + v)];
    text = normalizeSearch(labels.join(" "));
    terms.set(skin, text);
  }
  return text.includes(term);
}

// Keep the filters in the URL so Back (and shared links) return to the same list.
function galleryUrl(changes: Record<string, string | null>) {
  const url = new URL(location.href);
  url.hash = "";
  for (const [name, value] of Object.entries(changes)) {
    if (value) url.searchParams.set(name, value);
    else url.searchParams.delete(name);
  }
  return url.pathname + url.search;
}

function setSkin(skin: GallerySkin, push = false) {
  const url = galleryUrl({ skin: skin.id });
  if (push) pushWithScroll(url);
  else history.replaceState(null, "", url);
}

const SkinTile = memo(function SkinTile({ item, selected, firstRow, onPick }: {
  item: GallerySkin;
  firstRow: boolean;
  selected: boolean;
  onPick: (skin: GallerySkin) => void;
}) {
  const { t } = useLanguage();
  const thumb = ("hero" in item ? outfitArt(item) : skinArt(item)).replace("/images/", "/images/previews/");
  return (
    <button aria-pressed={selected} className={`fr-${item.scene}`} onClick={() => onPick(item)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={firstRow ? thumb : undefined} data-thumb={thumb} width={160} height={160}
        alt="" loading="lazy" decoding="async" fetchPriority="low" />
      <span className="skin-caption">{item.name}
        {"hero" in item && <small>{t(item.hero.enName, item.hero.name)}</small>}
      </span>
      {selected && <Check size={16}/>}
    </button>
  );
});

export default function SkinGallery({ heroes = false }: {heroes?: boolean}) {
  const { t } = useLanguage();
  const { reduced } = useEffects();
  const params = useSearchParams();
  const catalogue: GallerySkin[] = heroes ? HERO_SKINS : SKINS;
  const title = heroes ? t("Hero skins", "Skin anh hùng") : t("Castle skins", "Skin pháo đài");
  const [group, setGroup] = useState(() => params.get("nhom") ?? "");
  const [query, setQuery] = useState(() => params.get("q") ?? "");
  useScrollRestore();
  const swipe = useRef<{x:number;y:number;id:number} | null>(null);
  const top = useRef<HTMLDivElement>(null);
  const term = normalizeSearch(query);
  const results = useMemo(() => catalogue.filter(item => matches(item, group, term)), [catalogue, group, term]);
  // Native lazy loading can request dozens of rows before the grid is visible.
  // Keep the first row in the HTML and load subsequent rows just ahead of scrolling.
  const grid = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const images = grid.current?.querySelectorAll<HTMLImageElement>("img[data-thumb]:not([src])");
    if (!images?.length) return;
    const load = (image: HTMLImageElement) => { image.src = image.dataset.thumb!; };
    if (!("IntersectionObserver" in window)) {
      images.forEach(load);
      return;
    }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        load(entry.target as HTMLImageElement);
      }
    }, { rootMargin: "260px 0px" });
    images.forEach(image => observer.observe(image));
    return () => observer.disconnect();
  }, [results]);

  const skinId = params.get("skin");
  const requested = results.find(item => item.id === skinId);
  const selected = useSkinPreview(requested, true);
  const current = requested ? results.indexOf(requested) : -1;
  const canStep = results.length > 1;
  const pick = useCallback((item: GallerySkin) => {
    setSkin(item, true);
    top.current?.scrollIntoView({ behavior: reduced ? "instant" : "smooth", block: "start" });
  }, [reduced]);

  function filter(nextGroup: string, nextQuery: string) {
    setGroup(nextGroup);
    setQuery(nextQuery);
    const nextTerm = normalizeSearch(nextQuery);
    const keep = requested && matches(requested, nextGroup, nextTerm);
    history.replaceState(null, "", galleryUrl({ nhom: nextGroup, q: nextQuery.trim(), skin: keep ? requested.id : null }));
  }
  function step(delta: number) {
    const index = (current + delta + results.length) % results.length;
    if (results[index]) setSkin(results[index]);
  }

  const owner = !selected ? "" : "hero" in selected ? t(selected.hero.enName, outfitOwner(selected.hero))
    : t(SKIN_GROUPS[selected.group][1],SKIN_GROUPS[selected.group][0]);

  return (
    <div className="skin-gallery">
      <div className="skin-heading" ref={top}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/skins/bo-skin-160.webp" alt="" width="62" height="62"/>
        <div>
          <div className="eyebrow">{t("Collection", "Bộ sưu tập")}</div>
          <h1>{title}</h1>
        </div>
        <a className="ml-auto text-sm font-bold text-gold hover:underline" href="#bo-skin">{t("View all", "Xem tất cả")} ({catalogue.length})</a>
      </div>
      <nav className="skin-pages" aria-label={t("Collections","Bộ sưu tập skin")}>
        <IntentLink href="/skin-phao-dai" aria-current={!heroes ? "page" : undefined}>
          <Castle size={17}/>{t("Castles", "Pháo đài")} <small>{SKINS.length}</small>
        </IntentLink>
        <IntentLink href="/skin-anh-hung" aria-current={heroes ? "page" : undefined}>
          <Shirt size={17}/>{t("Heroes", "Anh hùng")} <small>{HERO_SKINS.length}</small>
        </IntentLink>
        {!heroes && <IntentLink className="fort-community" href="/bang-xep-hang?dang=1">
          <Upload size={16}/>Đăng ảnh<span>pháo đài</span>
        </IntentLink>}
      </nav>
      {!selected ? <ModelPrompt kind={heroes ? "outfit" : "castle"} /> : (
        <div className={`skin-focus fr-${selected.scene}`} aria-busy={selected !== requested}>
          <div className="skin-scene" role="group" aria-label={t("Skin preview", "Xem skin")}
            onKeyDown={event => {
              if (!canStep || !["ArrowLeft","ArrowRight"].includes(event.key)) return;
              event.preventDefault();
              step(event.key==="ArrowLeft" ? -1 : 1);
            }}
            onPointerDown={e => {
              if (!e.isPrimary || !canStep || e.button !== 0 || (e.target as Element).closest("button")) return;
              swipe.current = {x:e.clientX, y:e.clientY, id:e.pointerId};
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onLostPointerCapture={()=>{swipe.current = null;}}
            onPointerUp={e=>{
              const from = swipe.current;
              if (from?.id !== e.pointerId) return;
              swipe.current = null;
              const dx = e.clientX-from.x;
              if (Math.abs(dx)>Math.max(38, Math.abs(e.clientY-from.y)*1.3)) step(dx<0 ? 1 : -1);
            }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={selected.scene} className="skin-background" alt="" decoding="sync" src={backdropSrc(selected)}/>
            <RealmParticles realm={selected.scene}/>
            <SkinStage skin={selected}/>
            <button disabled={!canStep} aria-label={t("Previous skin","Skin trước")} onClick={()=>step(-1)}><ChevronLeft/></button>
            <button disabled={!canStep} aria-label={t("Next skin","Skin tiếp theo")} onClick={()=>step(1)}><ChevronRight/></button>
          </div>
          <div className="skin-details">
            <div aria-live="polite">
              <div className="eyebrow">{owner}</div>
              <h2>{selected.name}</h2>
            </div>
            {"hero" in selected ? (
              <>
                <OutfitBonuses skin={selected}/>
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                  <IntentLink href={outfitLink(selected)} className="btn-fantasy-gold text-xs">
                    {t("Hero profile", "Hồ sơ Anh Hùng")} <ArrowRight size={15}/>
                  </IntentLink>
                </div>
              </>
            ) : (
              <>
                <div className="skin-stats">
                  <Bonuses type="owned" skin={selected}/>
                  <Bonuses type="equipped" skin={selected}/>
                </div>
                {selected.partial && <p className="mt-4 flex items-start gap-2 text-xs leading-5 text-ink-soft">
                  <Info size={14} className="mt-0.5 shrink-0"/>{t("Some bonuses or activation conditions are missing.", "Một số thuộc tính hoặc điều kiện kích hoạt chưa có đủ thông tin.")}
                </p>}
              </>
            )}
          </div>
        </div>
      )}

      <section id="bo-skin">
        <div className="skin-tools">
          {heroes ? (
            <HeroFilter value={group} onChange={id => filter(id, query)}/>
          ) : (
            <div role="group" aria-label={t("Themes","Chủ đề")}>
              <button aria-pressed={!group} onClick={()=>filter("", query)}>{t("All","Tất cả")}</button>
              {Object.entries(SKIN_GROUPS).map(([id, [vi, en]]) => (
                <button key={id} aria-pressed={group===id} onClick={()=>filter(id, query)}>{t(en, vi)}</button>
              ))}
            </div>
          )}
          <label>
            <Search size={17}/>
            <input type="search" value={query} onChange={e=>filter(group, e.target.value)}
              aria-label={t("Search skins","Tìm skin")} placeholder={t("Name or bonus","Tên hoặc thuộc tính")}/>
          </label>
        </div>
        {(term || group) && <div role="status" className="mb-4 flex items-center gap-3 text-sm text-ink-soft">
          {results.length ? t(`${results.length} results`, `${results.length} kết quả`) : t("No matches", "Không tìm thấy skin phù hợp")}
          <button className="inline-flex items-center gap-1 py-2 text-gold" onClick={()=>filter("", "")}><X size={15}/>{t("Reset","Xóa bộ lọc")}</button>
        </div>}
        <div className="skin-grid" ref={grid}>
          {results.map((item, index) => (
            <SkinTile key={item.id} item={item} firstRow={index < 6} selected={item === requested} onPick={pick} />
          ))}
        </div>
      </section>
    </div>
  );
}
