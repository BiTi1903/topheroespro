"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHeader, { PAGE_ART } from "@/components/ui/PageHeader";
import { SEASONS_DATA } from "@/data/seasons";
import { useLanguage } from "@/context/LanguageContext";
import SeasonArt from "./SeasonArt";
import "./chronicle.css";

export default function SeasonsHub() {
  const {t} = useLanguage();
  const [first, ...others] = SEASONS_DATA;
  return <>
    <PageHeader image={PAGE_ART.s5} eyebrow={t("Seasons S1 – S5","Mùa giải S1 – S5")}
      title={t("Season Chronicles","Biên niên mùa giải")}
      subtitle={t("Explore each campaign, its guides and unlock milestones.","Khám phá từng vùng đất, đọc cẩm nang và tra cứu các mốc mở khóa.")}/>
  <div className="chronicle chronicle-hub season-scope">
    <nav className="chronicle-index" aria-label={t("Choose a season","Chọn mùa giải")}>
      <Link className={`chronicle-cover frame-run frame-glow fr-${first.id}`} href={first.href}>
        <SeasonArt id={first.id}/>
        <div><small>{t("Season 1","Mùa 1")}</small><h2>{t(first.nameEn,first.nameVi)}</h2>
          <span>{t("Explore the season","Khám phá mùa giải")} <ArrowUpRight size={17}/></span>
        </div>
      </Link>
      <div className="chronicle-list">{others.map(s=><Link href={s.href} key={s.id}>
        <span className={`frame-run fr-${s.id} relative block rounded-[10px]`}><SeasonArt id={s.id} compact/></span><div><small>{s.code}</small><h2>{t(s.nameEn,s.nameVi)}</h2></div><ArrowUpRight size={18}/>
      </Link>)}</div>
    </nav>
  </div>
  </>;
}
