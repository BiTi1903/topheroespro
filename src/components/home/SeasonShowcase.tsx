"use client";

import SceneBackdrop from "./SceneBackdrop";
import { useHomeText } from "./homeContent";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Map } from "lucide-react";
import RealmParticles from "@/components/seasons/RealmParticles";
import { useLanguage } from "@/context/LanguageContext";
import { CHRONICLES } from "@/data/seasons";

export default function SeasonShowcase() {
  const { t } = useLanguage();
  const [index, setIndex] = useState(0);
  const season = CHRONICLES[index];
  const copy = useHomeText();
  return (
    <>
      <SceneBackdrop src={copy(season.id+"Art")} />
      <RealmParticles realm={season.id} />
      <div className="scene-inner">
        <div className="scene-copy">
          <Link className="scene-kicker" href={copy("seasonsUrl")}><Map size={18} />{copy("seasons")} · {season.code}</Link>
          <div className="scene-detail" key={season.id} aria-live="polite">
            <h2>{copy(season.id)}</h2>
            <p className="scene-summary">{copy(season.id+"Body")}</p>
            <Link className="scene-link" href={copy(season.id+"Url")}>{copy("explore")} <ArrowRight size={18} /></Link>
          </div>
          <div className="season-picker" role="group" aria-label={t("Choose season", "Chọn mùa giải")}>
            {CHRONICLES.map((item, i) => (
              <button key={item.id} aria-label={`${item.code} · ${copy(item.id)}`}
                title={copy(item.id)} aria-pressed={index === i} onClick={() => setIndex(i)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={copy(item.id+"Art") === "/images/seasons/chronicle/"+item.id+"-1200.webp" ? "/images/seasons/chronicle/"+item.id+"-480.webp" : copy(item.id+"Art")} alt="" loading="lazy" />
                <span>{item.code}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
