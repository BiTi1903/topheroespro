"use client";

import { useHomeText } from "./homeContent";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Castle, Compass, Swords, Users } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const icons = [Castle, Users, Swords, Compass];

export default function GettingStarted() {
  const { t } = useLanguage();
  const [index, setIndex] = useState(0);
  const copy = useHomeText();
  return (
    <>
      <div key={index} className="scene-art" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={copy("art"+index)} loading="lazy" alt="" />
      </div>
      <div className="scene-inner">
        <div className="scene-copy">
          <p className="scene-kicker"><Compass size={19} />{copy("begin")}</p>
          <div key={index} className="scene-detail" aria-live="polite">
            <h2>{copy("step"+index)}</h2>
            <p className="scene-summary">{copy("body"+index)}</p>
            <Link className="scene-link" href={copy("url"+index)}>{copy("action"+index)} <ArrowRight size={18} /></Link>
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
