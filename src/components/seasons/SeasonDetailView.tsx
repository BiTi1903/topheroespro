"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, BookOpen, Images, List, ChevronDown } from "lucide-react";
import { CHRONICLES, type SeasonEntry, type ChronicleId } from "@/data/seasons";
import { getSeasonWorldContent } from "@/data/seasons3d";
import { useLanguage } from "@/context/LanguageContext";
import RealmParticles from "./RealmParticles";
import MapLandmarks from "./MapLandmarks";
import SeasonArt from "./SeasonArt";
import "./chronicle.css";

export default function SeasonDetailView({season:s}:{season:SeasonEntry<ChronicleId>}) {
  const {t,lang} = useLanguage();
  const gallery = s.id === "s0"
    ? [{ src: s.desktopImage, captionVi: s.imageAltVi, captionEn: s.imageAltEn }]
    : getSeasonWorldContent(s.id).gallery;
  return <article className="chronicle chronicle-article season-scope">
    <nav className="chronicle-nav" aria-label={t("Seasons","Mùa giải")}>
      <Link href="/mua-giai"><ArrowLeft size={16}/>{t("All seasons","Tất cả mùa")}</Link>
      <div>{CHRONICLES.map(item=><Link key={item.id} href={item.href} aria-current={s.id===item.id?"page":undefined}>{item.code}</Link>)}</div>
    </nav>
    <header data-season={s.id} className="chronicle-banner"><SeasonArt id={s.id}/><RealmParticles realm={s.id}/><div><small>{t("Season","Mùa")} {s.code}</small>
      <h1>{t(s.nameEn,s.nameVi)}</h1><p>{t(s.sceneCaptionEn,s.sceneCaptionVi)}</p></div></header>
    <div className="chronicle-body" id="noi-dung-mua">
      <div><h2>{t("Overview","Giới thiệu mùa")}</h2><p>{t(s.summaryEn,s.summaryVi)}</p></div>
      <div className="chronicle-sections">
        <details open><summary><BookOpen/>{t("Season guide","Cẩm nang mùa")}<ChevronDown/></summary>
          <ul>{(lang==="vi"?s.highlightsVi:s.highlightsEn).map(item=><li key={item}>{item}</li>)}</ul>
          {s.guideDocId ? <Link className="chronicle-action" href={'/guides/'+s.guideDocId}>{t("Read the full guide","Đọc hướng dẫn chi tiết")} <ArrowUpRight size={16}/></Link>
            : s.hasPendingGuide && <p>{t("The detailed guide is being updated.","Cẩm nang chi tiết đang được cập nhật.")}</p>}
        </details>
        <details><summary><Images/>{t("Gallery","Hình ảnh mùa")}<ChevronDown/></summary>
          <div className="chronicle-gallery">{gallery.map(item=><a href={item.src} key={item.src} target="_blank" rel="noopener noreferrer">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img loading="lazy" decoding="async" width="320" height="180" alt="" src={item.src}/><span>{t(item.captionEn,item.captionVi)}</span></a>)}</div>
        </details>
        <details><summary><List/>{t("Season details","Chi tiết mùa")}<ChevronDown/></summary>
          <dl>{s.milestones.map(m=><div key={m.phaseVi+m.titleVi}><dt>{t(m.phaseEn,m.phaseVi)} · {t(m.titleEn,m.titleVi)}</dt><dd>{t(m.detailEn,m.detailVi)}</dd></div>)}</dl>
          <div className="chronicle-tools">{s.toolLinks.map(tool=><Link key={tool.href} href={tool.href}>{t(tool.labelEn,tool.labelVi)} ↗</Link>)}</div>
        </details>
      </div>
    </div>
    {s.id === "s0" && <MapLandmarks />}
  </article>;
}
