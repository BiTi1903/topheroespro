"use client";

import { SITE } from "@/data/site";
import { useHomeText } from "./homeContent";

import IntentLink from "@/components/ui/IntentLink";
import { useLanguage } from "@/context/LanguageContext";
import { ArrowRight, ArrowUpRight, Play, Swords } from "lucide-react";
import RealmParticles from "@/components/seasons/RealmParticles";


export default function Kingdom() {
  const copy = useHomeText();
  const { t } = useLanguage();
  const shortcuts = [
    { href: "/anh-hung", title: t("Heroes","Anh Hùng"), label: t("Roster","Danh sách"), art: "/images/art/company-card.webp" },
    { href: "/mao-hiem", title: t("Adventure","Mạo Hiểm"), label: t("World map","Bản đồ"), art: "/images/home/starter/portal-card.webp" },
    // The hero already has a film button, so the third card leads to the rankings.
    { href: "/bang-xep-hang?muc=doi-hinh", title: t("Rankings","BXH Đội Hình"), label: t("Community","Cộng đồng"), art: "/images/art/treasury-card.webp" },
  ];
  return (
    <>
      <div className="scene-art" aria-hidden>
        {copy("cover") === "/images/art/kingdom.webp" ? <picture>
          {/* Phones only show the right half of the art: serve that crop alone. */}
          <source media="(max-width: 540px)" srcSet="/images/art/kingdom-mobile.webp"/>
          <img alt="" fetchPriority="high" src="/images/art/kingdom.webp"
            srcSet="/images/art/kingdom-small.webp 1120w, /images/art/kingdom.webp 1921w" sizes="100vw"/>
        </picture> : (
          // eslint-disable-next-line @next/next/no-img-element
          <img alt="" fetchPriority="high" src={copy("cover")} sizes="100vw"/>
        )}
      </div>
      <div className="royal-sky" aria-hidden><i /><i /><i /></div>
      <RealmParticles realm="atlas" />
      <div className="scene-inner">
        <div className="scene-copy">
          <p className="scene-kicker"><Swords size={19} />{copy("eyebrow")}</p>
          <h1 data-custom={copy("title") !== SITE.name}>{copy("title")}</h1>
          <div className="crown-rule" aria-hidden><i /></div>
          <p className="scene-summary">{copy("intro")}</p>
          <div className="scene-actions">
            <a href={copy("startUrl")} className="btn-fantasy-gold">
              {copy("start")} <ArrowRight size={19} />
            </a>
            <a href={copy("playUrl")} className="film-link">
              <span><Play size={15} fill="currentColor" /></span>
              {copy("play")}
            </a>
          </div>
        </div>
        <nav className="realm-paths" aria-label={t("Quick access","Truy cập nhanh")}>
          {shortcuts.map(item => <IntentLink key={item.href} href={item.href}>
            <span aria-hidden style={{ backgroundImage: "url(" + item.art + ")" }} />
            <div><small>{item.label}</small><strong>{item.title}</strong></div>
            <ArrowUpRight size={16} />
          </IntentLink>)}
        </nav>
      </div>
    </>
  );
}
