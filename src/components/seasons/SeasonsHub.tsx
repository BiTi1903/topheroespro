"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHeader, { PAGE_ART } from "@/components/ui/PageHeader";
import { SEASONS_DATA, type SeasonId } from "@/data/seasons";
import { useLanguage } from "@/context/LanguageContext";
import SeasonArt from "./SeasonArt";
import RealmParticles from "./RealmParticles";
import "./chronicle.css";

export default function SeasonsHub() {
  const { t } = useLanguage();
  const [active, setActive] = useState<SeasonId>(SEASONS_DATA[0].id);

  return (
    <>
      <PageHeader
        image={PAGE_ART.citadel}
        eyebrow={t("Seasons S1 – S5", "Mùa giải S1 – S5")}
        title={t("Season Chronicles", "Biên niên mùa giải")}
        subtitle={t("Explore each campaign, its guides and unlock milestones.", "Khám phá từng vùng đất, đọc cẩm nang và tra cứu các mốc mở khóa.")}
      />
      <div className="chronicle chronicle-hub season-scope">
        <nav className="chronicle-index" aria-label={t("Choose a season", "Chọn mùa giải")}>
          {SEASONS_DATA.map((season) => {
            const selected = active === season.id;
            return (
              <Link
                href={season.href}
                key={season.id}
                className={`chronicle-cover frame-run fr-${season.id}${selected ? " preview" : ""}`}
                onFocus={() => setActive(season.id)}
                onPointerEnter={event => {
                  if (event.pointerType === "mouse") setActive(season.id);
                }}
              >
                <SeasonArt id={season.id} />
                {selected && <RealmParticles realm={season.id} />}
                <small>{season.code}</small>
                <h2>{t(season.nameEn, season.nameVi)}</h2>
                <ArrowUpRight size={22} aria-hidden />
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
}
