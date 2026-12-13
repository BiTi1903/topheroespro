"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, ChevronLeft, ChevronRight, Compass, Swords } from "lucide-react";
import { SEASONS_DATA } from "@/data/seasons";
import { useLanguage } from "@/context/LanguageContext";
import { SITE } from "@/data/site";
import "./kingdom.css";

const destinations = [
  { href: "/anh-hung", vi: "Anh hùng", en: "Heroes", scene: 2, portrait: "lien-minh/chiem-tinh" },
  { href: "/doi-hinh", vi: "Đội hình", en: "Lineups", scene: 1, portrait: "thien-nhien/tam-thai-tu" },
  { href: "/mua-giai", vi: "Mùa giải", en: "Seasons", scene: 5 },
  { href: "/cong-cu", vi: "Công cụ", en: "Tools", scene: 4, portrait: "thien-nhien/hien-gia" },
];

export default function Kingdom() {
  const { t } = useLanguage();
  const [index, setIndex] = useState(2);
  const current = SEASONS_DATA[index];
  function step(delta: number) {
    setIndex(i => (i + delta + SEASONS_DATA.length) % SEASONS_DATA.length);
  }
  return (
    <div className="kingdom">
      <section className="vista" aria-label={t("Season landscapes", "Phong cảnh mùa giải")}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={current.id} className="landscape" alt="" fetchPriority="high"
          src={`/images/seasons/chronicle/${current.id}-1200.webp`} />
        <div className="vista-inner">
          <div className="vista-copy">
            <div className="royal-label"><Swords size={19}/>{t("Community guide", "Cẩm nang cộng đồng")}</div>
            <h1>Top Heroes</h1>
            <p>{t("Recruit heroes, build your kingdom and lead your team through five seasons of adventure.", "Chiêu mộ anh hùng, xây dựng vương quốc và dẫn dắt đội hình của bạn chinh phục năm mùa giải.")}</p>
            <div className="vista-actions">
              <a className="royal-action" href={SITE.downloadUrl} target="_blank" rel="noopener noreferrer">
                <Swords size={19}/>{t("Play now", "Chơi ngay")}
              </a>
              <a href="#tan-thu"><BookOpen size={18}/>{t("Getting started", "Hướng dẫn tân thủ")}</a>
            </div>
          </div>
          <div className="vista-controls">
            <div className="vista-picker">
              <button onClick={() => step(-1)} aria-label={t("Previous season", "Mùa trước")}><ChevronLeft/></button>
              {SEASONS_DATA.map((s,i) => (
                <button key={s.id} aria-pressed={i === index} aria-label={t(s.nameEn,s.nameVi)}
                  onClick={() => setIndex(i)}><span/></button>
              ))}
              <button onClick={() => step(1)} aria-label={t("Next season", "Mùa sau")}><ChevronRight/></button>
            </div>
            <Link href={current.href} aria-live="polite">
              <span>{current.code}</span>{t(current.nameEn,current.nameVi)}<ArrowRight size={16}/>
            </Link>
          </div>
        </div>
      </section>
      <section className="gateways">
        <div className="flex items-center gap-4">
          <h2>{t("Explore", "Khám phá")}</h2>
          <span className="gold-rule"/>
          <Link className="archive" href="/tra-cuu"><Compass size={17}/>{t("Reference", "Kho tra cứu")}</Link>
        </div>
        <div className="gate-grid">
          {destinations.map(item => (
            <Link key={item.href} href={item.href} className="gate">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="gate-scene" src={`/images/seasons/chronicle/s${item.scene}-480.webp`} alt=""/>
              {item.portrait && (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="gate-hero" src={`/images/heroes/${item.portrait}.png`} alt="" loading="lazy"/>
              )}
              <span>{t(item.en,item.vi)}<ArrowRight size={19}/></span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
