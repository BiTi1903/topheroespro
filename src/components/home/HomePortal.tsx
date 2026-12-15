"use client";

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

const scenes = [
  { id: "trang-chu", en: "Home", vi: "Trang chủ", Content: Kingdom },
  { id: "tan-thu", en: "Getting started", vi: "Tân thủ", Content: GettingStarted },
  { id: "ba-he", en: "Factions", vi: "Ba hệ anh hùng", Content: FactionShowcase },
  { id: "gioi-thieu", en: "Film", vi: "Phim giới thiệu", Content: Film },
  { id: "mua-giai", en: "Seasons", vi: "Mùa giải", Content: SeasonShowcase },
  { id: "news", en: "Guides", vi: "Cẩm nang", Content: Guides },
];

function Film() {
  return <BattleCinema compact />;
}

function Guides() {
  const { t } = useLanguage();
  return (
    <>
      <div className="scene-art" aria-hidden />
      <div className="scene-inner guides-layout">
        <div className="scene-copy">
          <p className="scene-kicker"><BookOpen size={18} />{t("Library", "Thư viện")}</p>
          <h2>{t("Latest guides", "Cẩm nang mới nhất")}</h2>
          <Link href="/tra-cuu" className="scene-link">{t("Reference & glossary", "Kho tra cứu và thuật ngữ")} <ArrowRight size={17} /></Link>
        </div>
        <LatestGuides />
      </div>
      <SiteCredits />
    </>
  );
}

export default function HomePortal() {
  const { t } = useLanguage();
  const { root, active } = useSectionNavigation();

  return (
    <div className="home-deck" ref={root}>
      {scenes.map(({ id, en, vi, Content }, index) => (
        <section key={id} id={id} aria-label={t(en, vi)} className="home-scene" data-active={index === active || undefined}>
          <Content />
          {index === 0 && (
            <a href="#tan-thu" className="scroll-cue">
              {t("Scroll to explore", "Cuộn để khám phá")}
              <ChevronsDown size={23} strokeWidth={1.6} aria-hidden />
            </a>
          )}
        </section>
      ))}
      <nav className="scene-rail" aria-label={t("Jump to section", "Chuyển mục")}>
        {scenes.map(({ id, en, vi }, i) => (
          <a key={id} href={'#' + id} aria-label={t(en, vi)} aria-current={active === i ? "location" : undefined}>
            <span>{t(en, vi)}</span>
          </a>
        ))}
      </nav>
      {active === scenes.length - 1 && (
        <a className="back-to-start" href="#trang-chu" aria-label={t("Back to top", "Lên đầu trang")}><ChevronUp /></a>
      )}
    </div>
  );
}
