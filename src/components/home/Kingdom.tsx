"use client";

import { ArrowRight, Play, Swords } from "lucide-react";
import RealmParticles from "@/components/seasons/RealmParticles";
import { useLanguage } from "@/context/LanguageContext";

export default function Kingdom() {
  const { t } = useLanguage();
  return (
    <>
      <div className="scene-art" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" fetchPriority="high" src="/images/art/kingdom.webp"
          srcSet="/images/art/kingdom-small.webp 1120w, /images/art/kingdom.webp 1921w"
          sizes="(max-width: 650px) 1020px, 100vw" />
      </div>
      <RealmParticles realm="atlas" />
      <div className="scene-inner">
        <div className="scene-copy">
          <p className="scene-kicker"><Swords size={19} />{t("Community guide", "Cẩm nang cộng đồng")}</p>
          <h1>Top Heroes</h1>
          <p className="scene-summary">{t(
            "Meet the heroes, build your team and chart a course from the Royal City to the Sea of Clouds.",
            "Khám phá anh hùng, xây dựng đội hình và chinh phục từng mùa giải từ Vương Thành đến Vân Hải."
          )}</p>
          <div className="scene-actions">
            <a href="#tan-thu" className="btn-fantasy-gold">
              {t("Get started", "Hướng dẫn tân thủ")} <ArrowRight size={19} />
            </a>
            <a href="#gioi-thieu" className="film-link">
              <span><Play size={15} fill="currentColor" /></span>
              {t("Watch film", "Xem phim")}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
