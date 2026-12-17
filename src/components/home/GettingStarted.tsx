"use client";

import RealmParticles from "@/components/seasons/RealmParticles";
import SceneBackdrop from "./SceneBackdrop";
import { useHomeText } from "./homeContent";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Castle, Compass, Swords, Users } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const icons = [Castle, Swords, Compass, Users];

export default function GettingStarted() {
  const { t } = useLanguage();
  const [index, setIndex] = useState(0);
  const copy = useHomeText();
  return (
    <>
      <RealmParticles realm={index === 2 ? "s0" : index === 3 ? "s1" : "atlas"}/>
      <SceneBackdrop src={copy("art"+index)} />
      <div className="scene-inner">
        <div className="scene-copy">
          <p className="scene-kicker"><Compass size={19} />{copy("begin")}</p>
          <div className="step-details" aria-live="polite">
            {icons.map((_, i) => {
              const href = copy("url"+i);
              const action = copy("action"+i);
              const active = i === index;
              return (
                <div key={i} className="scene-detail" inert={!active} aria-hidden={!active}>
                  <h2>{copy("step"+i)}</h2>
                  <p className="scene-summary">{copy("body"+i)}</p>
                  <Link className="scene-link" prefetch={active ? null : false}
                    href={i === 2 && href === "/tra-cuu/trang-bi" ? "/mao-hiem" : href}>
                    {i === 2 && action === "Mạo Hiểm" ? t("Explore","Khám phá") : action} <ArrowRight size={18} />
                  </Link>
                </div>
              );
            })}
          </div>
          <div className="step-picker" role="group" aria-label={t("Four steps", "Bốn bước khởi đầu")}>
            {icons.map((Icon, i) => (
              <button key={i} aria-pressed={index === i} aria-label={copy("step"+i)}
                title={copy("step"+i)} onClick={() => setIndex(i)}>
                <Icon size={22} strokeWidth={1.6} />
                <span>{copy("stepLabel"+i)}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
