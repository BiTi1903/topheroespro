"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Map } from "lucide-react";
import RealmParticles from "@/components/seasons/RealmParticles";
import { useLanguage } from "@/context/LanguageContext";
import { CHRONICLES } from "@/data/seasons";

const objectives = {
  s0: ["Explore your settlement, assemble six heroes and find the Royal City on the World map.", "Xây dựng lãnh địa, lập đội sáu tướng và tìm Vương Thành trên bản đồ Thế Giới."],
  s1: ["Build your castle to level 40 and recruit your first heroes from all three factions.", "Nâng pháo đài lên cấp 40 và chiêu mộ đội quân đầu tiên từ cả ba hệ."],
  s2: ["Unlock the seventh Lord Gear slot and discover the Sacred Codex.", "Mở ô trang bị lãnh chúa thứ bảy và khám phá sức mạnh của Sách Thánh."],
  s3: ["Awaken your heroes and join your allies in cross-server sieges.", "Thức tỉnh anh hùng và cùng đồng minh công thành trên chiến trường liên máy chủ."],
  s4: ["Take your fleet into stormy seas and battle for control of the ports.", "Đưa hạm đội vượt biển động, giành quyền kiểm soát các cảng biển cùng đồng minh."],
  s5: ["Explore the sea of clouds and upgrade your Mythic Lord Gear to Tier 4.", "Khám phá biển mây và nâng trang bị lãnh chúa Thần Thoại lên bậc 4."],
} as const;

export default function SeasonShowcase() {
  const { t } = useLanguage();
  const [index, setIndex] = useState(0);
  const season = CHRONICLES[index];
  const objective = objectives[season.id];
  return (
    <>
      <div key={season.id} className="scene-art" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/images/seasons/chronicle/${season.id}-1200.webp`} loading="lazy" alt="" />
      </div>
      <RealmParticles realm={season.id} />
      <div className="scene-inner">
        <div className="scene-copy">
          <Link className="scene-kicker" href="/mua-giai"><Map size={18} />{t("Seasons", "Mùa giải")} · {season.code}</Link>
          <div className="scene-detail" key={season.id} aria-live="polite">
            <h2>{t(season.nameEn, season.nameVi)}</h2>
            <p className="scene-summary">{t(objective[0], objective[1])}</p>
            <Link className="scene-link" href={season.href}>{t("Explore season", "Khám phá mùa giải")} <ArrowRight size={18} /></Link>
          </div>
          <div className="season-picker" role="group" aria-label={t("Choose season", "Chọn mùa giải")}>
            {CHRONICLES.map((item, i) => (
              <button key={item.id} aria-label={`${item.code} · ${t(item.nameEn, item.nameVi)}`}
                title={t(item.nameEn, item.nameVi)} aria-pressed={index === i} onClick={() => setIndex(i)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/images/seasons/chronicle/${item.id}-480.webp`} alt="" loading="lazy" />
                <span>{item.code}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
