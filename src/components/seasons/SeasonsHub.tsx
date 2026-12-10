"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SEASONS_DATA } from "@/data/seasons";
import { useLanguage } from "@/context/LanguageContext";
import SeasonArt from "./SeasonArt";
import "./chronicle.css";

export default function SeasonsHub() {
  const {t} = useLanguage();
  const [first, ...others] = SEASONS_DATA;
  return <div className="chronicle season-scope">
    <header className="chronicle-title"><h1>{t("Season chronicles","Biên niên mùa giải")}</h1>
      <p>{t("Explore each campaign, its guides and unlock milestones.","Khám phá từng vùng đất, đọc cẩm nang và tra cứu các mốc mở khóa.")}</p>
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
