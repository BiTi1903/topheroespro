"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BookOpen, ChevronLeft, ChevronRight, Compass, Crown, Play, Swords } from "lucide-react";
import { CHRONICLES } from "@/data/seasons";
import { useEffects } from "@/context/EffectsContext";
import { useLanguage } from "@/context/LanguageContext";
import { SITE } from "@/data/site";
import RealmParticles from "@/components/seasons/RealmParticles";
import Tilt3DCard from "@/components/ui/Tilt3DCard";
import "./kingdom.css";

const destinations = [
  { href: "/anh-hung", vi: "Anh hùng", en: "Heroes", art: "mage" },
  { href: "/doi-hinh", vi: "Lập đội", en: "Team builder", art: "company" },
  { href: "/mua-giai", vi: "Mùa giải", en: "Seasons", art: "citadel" },
  { href: "/cong-cu", vi: "Công cụ", en: "Tools", art: "treasury" },
];

const slides = [null, ...CHRONICLES];

const objectives = {
  s0: ["Explore your settlement, assemble six heroes and find the Royal City on the World map.", "Xây dựng lãnh địa, lập đội sáu tướng và tìm Vương Thành trên bản đồ Thế Giới."],
  s1: ["Build your castle to level 40 and recruit your first heroes from all three factions.", "Nâng pháo đài lên cấp 40 và chiêu mộ đội quân đầu tiên từ cả ba hệ."],
  s2: ["Unlock the seventh Lord Gear slot and discover the Sacred Codex.", "Mở ô trang bị lãnh chúa thứ bảy và khám phá sức mạnh của Sách Thánh."],
  s3: ["Awaken your heroes and join your allies in cross-server sieges.", "Thức tỉnh anh hùng và cùng đồng minh công thành trên chiến trường liên máy chủ."],
  s4: ["Take your fleet into stormy seas and battle for control of the ports.", "Đưa hạm đội vượt biển động, giành quyền kiểm soát các cảng biển cùng đồng minh."],
  s5: ["Explore the sea of clouds and upgrade your Mythic Lord Gear to Tier 4.", "Khám phá biển mây và nâng trang bị lãnh chúa Thần Thoại lên bậc 4."],
} as const;

export default function Kingdom() {
  const { t } = useLanguage();
  const { reduced } = useEffects();
  const [index, setIndex] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const current = slides[index];
  const realm = current?.id ?? "atlas";
  const cover = current ? `/images/seasons/chronicle/${realm}-1200.webp` : "/images/art/kingdom.webp";
  function step(delta: number) {
    setIndex(i => (i + delta + slides.length) % slides.length);
  }

  return (
    <div className="kingdom">
      <section className="vista" data-scene={realm} aria-label={t("Season landscapes", "Phong cảnh mùa giải")}
        onTouchStart={event => {
          const point = event.touches[0];
          touch.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
        }}
        onTouchEnd={event => {
          if (!touch.current) return;
          const point = event.changedTouches[0];
          const dx = point.clientX - touch.current.x;
          const dy = point.clientY - touch.current.y;
          if (Math.abs(dx) > Math.max(55, Math.abs(dy) * 1.6)) step(dx > 0 ? -1 : 1);
          touch.current = null;
        }}
      >
        <div className="landscape" aria-hidden>
          <AnimatePresence initial={false}>
            <motion.img key={realm} alt="" fetchPriority="high" src={cover}
              srcSet={current ? undefined : "/images/art/kingdom-small.webp 1120w, /images/art/kingdom.webp 1921w"}
              sizes="(max-width: 700px) 850px, 100vw"
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : .76, ease: [.22, .65, .28, 1] }}
            />
          </AnimatePresence>
        </div>
        <div key={realm} className="sunlight" aria-hidden />
        <RealmParticles realm={realm} />
        {!current && <div className="sky-trails" aria-hidden><i/><i/></div>}
        <div className="vista-inner">
          <div className="vista-copy">
            <div key={realm} className="royal-label"><Swords size={19}/>{current ? t(current.statusBadgeEn,current.statusBadgeVi) : t("Community guide", "Cẩm nang cộng đồng")}</div>
            <h1>Top Heroes</h1>
            <div className="vista-summary">
              {slides.map((slide,i) => (
                <p key={slide?.id ?? "atlas"} aria-hidden={i !== index}>
                  {slide ? t(objectives[slide.id][0], objectives[slide.id][1]) :
                    t("Recruit heroes, build your kingdom and lead your team from the Royal City to the Sea of Clouds.", "Chiêu mộ anh hùng, xây dựng vương quốc và dẫn đội quân từ Vương Thành đến Vân Hải.")}
                </p>
              ))}
            </div>
            <div className="vista-actions">
              <a className="btn-fantasy-gold" href={SITE.downloadUrl} target="_blank" rel="noopener noreferrer">
                <Play size={17} fill="currentColor"/>{t("Play now", "Chơi ngay")}
              </a>
              <a href="#tan-thu" className="btn-ghost">
                <BookOpen size={18}/>{t("Getting started", "Hướng dẫn tân thủ")}
              </a>
            </div>
          </div>
          <div className="vista-controls">
            <div className="vista-picker" role="group" aria-label={t("Preview a season","Xem trước mùa giải")}>
              <button onClick={() => step(-1)} aria-label={t("Previous season", "Mùa trước")}><ChevronLeft/></button>
              {slides.map((slide,i) => {
                const name = slide ? t(slide.nameEn,slide.nameVi) : "Top Heroes";
                return (
                  <button key={slide?.id ?? "atlas"} aria-pressed={i === index} aria-label={name} title={name}
                    onClick={() => setIndex(i)}>
                    {slide ? (
                      <>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img alt="" src={`/images/seasons/chronicle/${slide.id}-480.webp`} width={480} height={270} fetchPriority="low" />
                        <span>{slide.code}</span>
                      </>
                    ) : <Crown size={20} />}
                  </button>
                );
              })}
              <button onClick={() => step(1)} aria-label={t("Next season", "Mùa sau")}><ChevronRight/></button>
            </div>
            <div aria-live="polite">
              {current && (
                <Link key={realm} className="scene-link" href={current.href}>
                  <span>{current.code}</span>{t(current.nameEn,current.nameVi)}<ArrowRight size={16}/>
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="gateways">
        <div className="gate-heading">
          <h2>{t("Explore", "Khám phá")}</h2>
          <span className="gold-rule"/>
          <Link className="archive" href="/tra-cuu"><Compass size={17}/>{t("Reference", "Kho tra cứu")}</Link>
        </div>
        <div className="gate-grid">
          {destinations.map(item => (
            <Tilt3DCard key={item.href} className="rounded-xl" maxTilt={7}>
              <Link href={item.href} className="gate" data-art={item.art}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/images/art/${item.art}.webp`} alt="" width={960} height={597}/>
                <span>{t(item.en,item.vi)}<ArrowRight size={20}/></span>
              </Link>
            </Tilt3DCard>
          ))}
        </div>
      </section>
    </div>
  );
}
