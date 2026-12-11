"use client";

import Link from "next/link";
import { ArrowUpRight, Trophy } from "lucide-react";
import { SEASONS_DATA } from "@/data/seasons";
import { useLanguage } from "@/context/LanguageContext";
import SeasonArt from "./SeasonArt";
import "./chronicle.css";

export default function SeasonsHub() {
  const {t} = useLanguage();
  const [first, ...others] = SEASONS_DATA;
  return <div className="chronicle season-scope">
    <header className="chronicle-title">
      <span className="chip mb-3"><Trophy className="h-3.5 w-3.5 text-gold"/>{t("Seasons S1 – S5","Mùa giải S1 – S5")}</span>
      <h1 className="font-display text-3xl font-extrabold text-gold-gradient sm:text-5xl">{t("SEASON CHRONICLES","BIÊN NIÊN MÙA GIẢI")}</h1>
      <p className="mt-2 max-w-2xl text-sm text-ink-soft sm:text-base">{t("Explore each campaign, its guides and unlock milestones.","Khám phá từng vùng đất, đọc cẩm nang và tra cứu các mốc mở khóa.")}</p>
    </header>
    <nav className="chronicle-index" aria-label={t("Choose a season","Chọn mùa giải")}>
      <Link className="chronicle-cover" href={first.href}>
        <SeasonArt id={first.id}/>
        <div><small>{t("Season 1","Mùa 1")}</small><h2>{t(first.nameEn,first.nameVi)}</h2>
          <span>{t("Explore the season","Khám phá mùa giải")} <ArrowUpRight size={17}/></span>
        </div>
      </Link>
      <div className="chronicle-list">{others.map(s=><Link href={s.href} key={s.id}>
        <SeasonArt id={s.id} compact/><div><small>{s.code}</small><h2>{t(s.nameEn,s.nameVi)}</h2></div><ArrowUpRight size={18}/>
      </Link>)}</div>
    </nav>
  </div>;
}
