"use client";

import { memo } from "react";
import { useSectionNavigation } from "./useSectionNavigation";
import Link from "next/link";
import { ArrowRight, BookOpen, ChevronsDown, ChevronUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SiteCredits } from "@/components/Footer";
import Kingdom from "./Kingdom";
import GettingStarted from "./GettingStarted";
import FactionShowcase from "./FactionShowcase";
import BattleCinema from "./BattleCinema";
import SeasonShowcase from "./SeasonShowcase";
import LatestGuides from "./LatestGuides";
import "./kingdom.css";
import {HomeContext, useHomeText, usePublishedHome} from "./homeContent";

const scenes = [
  { id: "trang-chu", en: "Home", vi: "Trang chủ", Content: memo(Kingdom) },
  { id: "tan-thu", en: "Getting started", vi: "Tân thủ", Content: memo(GettingStarted) },
  { id: "ba-he", en: "Factions", vi: "Ba hệ anh hùng", Content: memo(FactionShowcase) },
  { id: "gioi-thieu", en: "Film", vi: "Phim giới thiệu", Content: memo(Film) },
  { id: "mua-giai", en: "Seasons", vi: "Mùa giải", Content: memo(SeasonShowcase) },
  { id: "news", en: "Guides", vi: "Cẩm nang", Content: memo(Guides) },
];

function Film() {
  return <BattleCinema compact />;
}

function Guides() {
  const copy = useHomeText();
  return (
    <>
      <div className="scene-art" aria-hidden style={{backgroundImage:`url(${JSON.stringify(copy("newsArt"))})`}} />
      <div className="scene-inner guides-layout">
        <div className="scene-copy">
          <p className="scene-kicker"><BookOpen size={18} />{copy("library")}</p>
          <h2>{copy("latest")}</h2>
          <Link href={copy("archiveUrl")} className="scene-link">{copy("archive")} <ArrowRight size={17} /></Link>
        </div>
        <LatestGuides />
      </div>
    </>
  );
}

export default function HomePortal() {
  const { home } = usePublishedHome();
  return <HomeContext.Provider value={home}><Deck order={home.order}/></HomeContext.Provider>;
}

function Deck({ order }: {order:string[]}) {
  const { t } = useLanguage();
  const copy = useHomeText();
  const ordered = order.map(id=>scenes.find(s=>s.id===id)!);
  const { root, active } = useSectionNavigation(order.join(","));

  return (
    <div className="home-deck" ref={root}>
      {ordered.map(({ id, en, vi, Content }, index) => (
        <section key={id} id={id} aria-label={t(en, vi)} className="home-scene" data-active={index === active || undefined}>
          <Content />
          {index === order.length - 1 && <SiteCredits />}
          {index === 0 && (
            <a href={"#"+order[1]} className="scroll-cue">
              {copy("scroll")}
              <ChevronsDown size={23} strokeWidth={1.6} aria-hidden />
            </a>
          )}
        </section>
      ))}
      <nav className="scene-rail" aria-label={t("Jump to section", "Chuyển mục")}>
        <b aria-hidden>{String(active+1).padStart(2,"0")}</b>
        <i aria-hidden style={{ transform: "translateY("+active*100+"%)" }} />
        {ordered.map(({ id, en, vi }, i) => (
          <a key={id} href={'#' + id} aria-label={t(en, vi)} aria-current={active === i ? "location" : undefined}>
            <span>{t(en, vi)}</span>
          </a>
        ))}
        <small aria-hidden>{String(order.length).padStart(2,"0")}</small>
      </nav>
      {active === scenes.length - 1 && (
        <a className="back-to-start" href={"#"+order[0]} aria-label={t("Back to top", "Lên đầu trang")}><ChevronUp /></a>
      )}
    </div>
  );
}
