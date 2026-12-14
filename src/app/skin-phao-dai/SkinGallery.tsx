"use client";

import { useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight, Crown, Gem, Info, Search, Check, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useEffects } from "@/context/EffectsContext";
import RealmParticles from "@/components/seasons/RealmParticles";
import { StageLight } from "@/components/heroes/HeroStage";
import { SKINS, SKIN_GROUPS, skinArt, skinLink, skinStat, type Skin } from "@/data/skins";
import { normalizeSearch } from "@/lib/search";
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

export default function SkinGallery() {
  const { t } = useLanguage();
  const { reduced } = useEffects();
  const params = useSearchParams();
  const selected = SKINS.find(item => item.id === params.get("skin")) ?? SKINS[0];
  const [group, setGroup] = useState("");
  const [query, setQuery] = useState("");
  const top = useRef<HTMLDivElement>(null);
  const term = normalizeSearch(query);
  const results = SKINS.filter(item => {
    if (group && item.group !== group) return false;
    const stats = [...item.owned,...item.equipped].map(([key,v]) => skinStat(key).join(" ")+" +"+v);
    return normalizeSearch([item.name, ...stats].join(" ")).includes(term);
  });
  const current = results.indexOf(selected);
  const canStep = results.length > 1 || (results.length === 1 && current < 0);
  const setSkin = (skin: Skin) => history.replaceState(null, "", skinLink(skin));
  function step(delta: number) {
    const index = current === -1 && delta < 0 ? results.length - 1 : (current + delta + results.length) % results.length;
    if (results[index]) setSkin(results[index]);
  }

  return (
    <div className="skin-gallery">
      <div className="skin-heading" ref={top}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/skins/bo-skin-160.webp" alt="" width="62" height="62"/>
        <div>
          <div className="eyebrow">{t("Castle collection", "Bộ sưu tập")}</div>
          <h1>{t("Castle skins", "Skin pháo đài")}</h1>
        </div>
        <a className="ml-auto text-sm font-bold text-gold hover:underline" href="#bo-skin">{t("View all", "Xem tất cả")} ({SKINS.length})</a>
      </div>
      <div className={`skin-focus fr-${selected.scene}`}>
        <div className="skin-scene">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="skin-background" alt="" src={`/images/seasons/chronicle/${selected.scene}-480.webp`}/>
          <RealmParticles realm={selected.scene}/>
          <div className="skin-plinth" aria-hidden><StageLight /></div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="skin-model" key={selected.id} src={skinArt(selected,416)} width={416} height={416}
            fetchPriority="high" alt={selected.name}/>
          <button disabled={!canStep} aria-label={t("Previous skin","Skin trước")} onClick={()=>step(-1)}><ChevronLeft/></button>
          <button disabled={!canStep} aria-label={t("Next skin","Skin tiếp theo")} onClick={()=>step(1)}><ChevronRight/></button>
        </div>
        <div className="skin-details">
          <div aria-live="polite">
            <div className="eyebrow">{t(SKIN_GROUPS[selected.group][1],SKIN_GROUPS[selected.group][0])} · {String(SKINS.indexOf(selected)+1).padStart(2,"0")} / {SKINS.length}</div>
            <h2>{selected.name}</h2>
          </div>
          <div className="skin-stats">
            <Bonuses type="owned" skin={selected}/>
            <Bonuses type="equipped" skin={selected}/>
          </div>
          {selected.partial && <p className="mt-4 flex items-start gap-2 text-xs leading-5 text-ink-soft">
            <Info size={14} className="mt-0.5 shrink-0"/>{t("Some bonuses or activation conditions are missing.", "Một số thuộc tính hoặc điều kiện kích hoạt chưa có đủ thông tin.")}
          </p>}
        </div>
      </div>

      <section id="bo-skin">
        <div className="skin-tools">
          <div role="group" aria-label={t("Themes","Chủ đề")}>
            <button aria-pressed={!group} onClick={()=>setGroup("")}>{t("All","Tất cả")}</button>
            {Object.entries(SKIN_GROUPS).map(([id,[vi,en]])=>(
              <button key={id} aria-pressed={group===id} onClick={()=>setGroup(id)}>{t(en,vi)}</button>
            ))}
          </div>
          <label>
            <Search size={17}/>
            <input type="search" value={query} onChange={e=>setQuery(e.target.value)}
              aria-label={t("Search skins","Tìm skin")} placeholder={t("Name or bonus","Tên hoặc thuộc tính")}/>
          </label>
        </div>
        {(term || group) && <div role="status" className="mb-4 flex items-center gap-3 text-sm text-ink-soft">
          {results.length ? t(`${results.length} results`, `${results.length} kết quả`) : t("No matches", "Không tìm thấy skin phù hợp")}
          <button className="inline-flex items-center gap-1 py-2 text-gold" onClick={()=>{ setGroup(""); setQuery(""); }}><X size={15}/>{t("Reset","Xóa bộ lọc")}</button>
        </div>}
        <div className="skin-grid">
          {results.map(item => (
            <button key={item.id} aria-pressed={item===selected} className={`fr-${item.scene}`}
              onClick={() => {
                setSkin(item);
                top.current?.scrollIntoView({ behavior: reduced ? "instant" : "smooth", block: "start" });
              }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={skinArt(item)} width={160} height={160} alt="" loading="lazy" />
              <span>{item.name}</span>
              {selected===item && <Check size={16}/>}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
