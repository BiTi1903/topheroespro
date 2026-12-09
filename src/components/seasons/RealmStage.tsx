"use client";

import Link from "next/link";
import { useRef, type PointerEvent } from "react";
import { ArrowLeft, ArrowUpRight, Compass } from "lucide-react";
import { SEASONS_DATA, type SeasonEntry } from "@/data/seasons";
import { useLanguage } from "@/context/LanguageContext";
import "./realm.css";

export default function RealmStage({ season }: { season?: SeasonEntry }) {
  const { t, lang } = useLanguage();
  const stage = useRef<HTMLElement>(null);
  const key = season?.id ?? "atlas";

  function move(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    stage.current?.style.setProperty("--dx", x.toFixed(3));
    stage.current?.style.setProperty("--dy", y.toFixed(3));
  }

  return (
    <section className="realm-stage season-scope" data-realm={key} ref={stage} onPointerMove={move}
      onPointerLeave={() => { stage.current?.style.removeProperty("--dx"); stage.current?.style.removeProperty("--dy"); }}>
      <div className="realm-land" style={{ backgroundImage: `url(/images/seasons/${key}.webp)` }} />
      <div className="realm-shade" />
      <div className="realm-orbit" aria-hidden="true" />
      <div className="realm-frame" aria-hidden="true" />
      <div className="realm-shell">
        <div className="realm-copy">
          {season ? <Link className="realm-back" href="/mua-giai"><ArrowLeft size={16}/>{t("All seasons", "Tất cả mùa giải")} · {season.code}</Link>
            : <div className="realm-back"><Compass size={18}/>{t("Season atlas", "Bản đồ mùa giải")}</div>}
          <h1 className="season-heading">{season ? (lang === "vi" ? season.nameVi : season.nameEn) : t("Five realms", "Năm miền chiến dịch")}</h1>
          <p>{season ? (lang === "vi" ? season.sceneCaptionVi : season.sceneCaptionEn) : t("Choose a realm to explore its milestones and guides.", "Chọn một vùng đất để khám phá chiến trường, mốc mở khóa và cẩm nang của mùa.")}</p>
          {season && <a className="realm-enter" href="#noi-dung-mua">{t("Open campaign guide", "Mở cẩm nang mùa")} <ArrowUpRight size={18}/></a>}
        </div>
        <nav className="realm-deck" aria-label={t("Choose a season","Chọn mùa giải")}>
          {SEASONS_DATA.map(item => <Link key={item.id} href={item.href} aria-current={item.id === season?.id ? "page" : undefined}>
            <span className="realm-thumb" style={{backgroundImage:`url(/images/seasons/${item.id}.webp)`}} />
            <span className="realm-tile-copy"><small>{item.code}</small><strong>{lang === "vi" ? item.nameVi : item.nameEn}</strong></span>
          </Link>)}
        </nav>
      </div>
    </section>
  );
}
