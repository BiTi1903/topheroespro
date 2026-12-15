"use client";

import { useHomeText } from "./homeContent";

import { ArrowRight, Play, Swords } from "lucide-react";
import RealmParticles from "@/components/seasons/RealmParticles";


export default function Kingdom() {
  const copy = useHomeText();
  return (
    <>
      <div className="scene-art" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" fetchPriority="high" src={copy("cover")}
          srcSet={copy("cover")==="/images/art/kingdom.webp" ? "/images/art/kingdom-small.webp 1120w, /images/art/kingdom.webp 1921w" : undefined}
          sizes="(max-width: 650px) 1020px, 100vw" />
      </div>
      <div className="royal-sky" aria-hidden><i /><i /><i /></div>
      <RealmParticles realm="atlas" />
      <div className="scene-inner">
        <div className="scene-copy">
          <p className="scene-kicker"><Swords size={19} />{copy("eyebrow")}</p>
          <h1 data-custom={copy("title")!=="Top Heroes"}>{copy("title")}</h1>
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
      </div>
    </>
  );
}
