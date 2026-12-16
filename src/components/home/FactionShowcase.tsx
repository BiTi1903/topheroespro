"use client";

import { lazy, Suspense, useState } from "react";
import Link from "next/link";
import { ArrowRight, Swords } from "lucide-react";
import { FACTIONS } from "@/data/site";
import type { HeroFactionId } from "@/data/heroes";
import FactionLogo from "@/components/ui/FactionLogo";
import { useLanguage } from "@/context/LanguageContext";
import SceneBackdrop from "./SceneBackdrop";
import { useHomeText } from "./homeContent";
import { useNearViewport } from "./useNearViewport";

const HeroRing = lazy(() => import("./HeroRing"));

const placeholder = (
  <div aria-hidden>
    <div className="gallery-track relative" />
    <div className="gallery-info mt-2" />
  </div>
);

export default function FactionShowcase() {
  const { t } = useLanguage();
  const [active, setActive] = useState<HeroFactionId>("league");
  const copy = useHomeText();
  const { ref, near } = useNearViewport();
  return (
    <>
      {near && <SceneBackdrop src={copy(active+"Art")} />}
      <div className={`scene-inner faction-layout fr-${active}`}>
        <div className="scene-copy">
          <p className="scene-kicker"><Swords size={18} />{copy("factions")}</p>
          <div className="scene-detail" key={active} aria-live="polite">
            <h2>{copy(active)}</h2>
            <p className="scene-summary">{copy(active+"Text")}</p>
          </div>
          <div className="faction-picker" role="group" aria-label={t("Choose faction", "Chọn hệ")}>
            {FACTIONS.map(f => (
              <button key={f.id} aria-pressed={active === f.id} onClick={() => setActive(f.id)}>
                <FactionLogo faction={f.id} size={22} />
                {copy(f.id)}
              </button>
            ))}
          </div>
          <Link className="scene-link" href={copy("rosterUrl")}>{copy("roster")} <ArrowRight size={17} /></Link>
        </div>
        <div className="scene-feature" ref={ref}>
          {near ? (
            <Suspense fallback={placeholder}>
              <HeroRing key={active} faction={active} />
            </Suspense>
          ) : placeholder}
        </div>
      </div>
    </>
  );
}
