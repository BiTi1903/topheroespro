"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Castle,
  Crown,
  Download,
  Film,
  Shield,
  Sparkles,
  Swords,
} from "lucide-react";

import {useHomeText} from "./homeContent";
import FactionLogo from "@/components/ui/FactionLogo";
import { useLanguage } from "@/context/LanguageContext";

const movie = "/videos/dai-chien-3-he-am-thanh.mp4?v=37ee73cc";

const ASSET_CARDS = [
  {
    href: "/anh-hung",
    count: "33",
    labelVi: "Anh Hùng Tam Hệ",
    labelEn: "Tri-Faction Heroes",
    subVi: "Đầy đủ Liên Minh, Thiên Nhiên, Bộ Tộc với thoại và kỹ năng chuẩn.",
    subEn: "Complete League, Nature, and Horde roster with authentic dialogue & skills.",
    icon: Swords,
    accent: "text-[#6ea8ff] border-[#6ea8ff]/30 bg-[#6ea8ff]/10",
  },
  {
    href: "/skin-anh-hung",
    count: "64+",
    labelVi: "Skin Anh Hùng Thức Tỉnh",
    labelEn: "Awakened Hero Skins",
    subVi: "Biến hình Cut-In toàn màn hình với hào quang và ngoại trang chiến đấu.",
    subEn: "Full-screen Cut-In transformations featuring awakened combat skins.",
    icon: Sparkles,
    accent: "text-[#f0c869] border-[#f0c869]/30 bg-[#f0c869]/10",
  },
  {
    href: "/skin-phao-dai",
    count: "6",
    labelVi: "Skin Pháo Đài Chiến Tuyến",
    labelEn: "Citadel War Fortresses",
    subVi: "6 pháo đài đặc trưng cùng kết giới năng lượng trấn giữ hậu phương.",
    subEn: "Six iconic castle skins with Fresnel energy domes guarding each flank.",
    icon: Castle,
    accent: "text-[#4de298] border-[#4de298]/30 bg-[#4de298]/10",
  },
  {
    href: "/doi-hinh",
    count: "10",
    labelVi: "Trang Bị Độc Quyền",
    labelEn: "Exclusive Weapons",
    subVi: "Vũ khí trấn phái kích hoạt hiệu ứng đột phá và chuỗi hồi sinh.",
    subEn: "Signature relics unleashing breakthrough strikes and team revivals.",
    icon: Crown,
    accent: "text-[#ff786e] border-[#ff786e]/30 bg-[#ff786e]/10",
  },
];

export default function BattleCinema({ compact = false }: { compact?: boolean }) {
  const { t } = useLanguage();
  const copy = useHomeText();
  const source = compact ? copy("movie") : movie;
  const videoRef = useRef<HTMLVideoElement | null>(null);
  useEffect(() => {
    const video = videoRef.current;
    if (!compact || !video) return;
    let visible = false;
    video.muted = true;
    const sync = () => {
      if (document.pictureInPictureElement === video || document.fullscreenElement === video) return;
      if (visible && !document.hidden) {
        video.play().catch(error => {
          if (error.name === "NotAllowedError" && visible && !document.hidden && !video.muted) {
            video.muted = true;
            video.play().catch(() => {});
          }
        });
      } else if (!video.paused) {
        video.pause();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .55;
      sync();
    }, { threshold: .55 });
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [compact]);

  const player = (
    <video
      ref={videoRef}
      src={source}
      aria-label={compact ? copy("filmTitle") : t("Siege of the Royal City", "Đại Chiến Vương Thành")}
      poster={compact ? copy("poster") : "/images/art/dai-chien-poster.webp?v=f778d3a9"}
      controls
      playsInline
      preload={compact ? "none" : "metadata"}
      className="h-full w-full object-cover"
    />
  );

  if (compact) {
    return (
      <>
        <div className="scene-art" aria-hidden style={{backgroundImage:`linear-gradient(105deg,#060c1e,#0b1227ae),url(${JSON.stringify(copy("poster"))})`}} />
        <div className="scene-inner cinema-layout" id="dai-chien-tam-he">
          <div className="scene-copy">
            <p className="scene-kicker"><Film size={18} />{copy("film")}</p>
            <h2>{copy("filmTitle")}</h2>
            <p className="scene-summary">{copy("filmBody")}</p>
            <Link href={copy("cinemaUrl")} className="scene-link">{copy("cinema")} <ArrowRight size={17} /></Link>
          </div>
          <div className="scene-feature">
            {player}
            <div className="cinema-tools">
              <a href={source} download><Download size={16} />{copy("download")}</a>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <section
      id="dai-chien-tam-he"
      className="relative overflow-hidden border-y border-[#f0c869]/20 bg-night pb-14 pt-24 text-white sm:pt-28"
    >
      {/* Subtle atmospheric glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(240, 200, 105, 0.12), transparent 65%), radial-gradient(ellipse 45% 45% at 15% 60%, rgba(56, 130, 246, 0.10), transparent 65%), radial-gradient(ellipse 45% 45% at 85% 60%, rgba(232, 74, 63, 0.10), transparent 65%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#f0c869]/30 bg-[#1c2333]/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#f0c869]">
              <Film className="h-3.5 w-3.5" />
              <span>{t("Battle cinema", "Phim chiến trận")} · 1440p 60fps · Stereo</span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#f7efdc] sm:text-4xl lg:text-[2.6rem]">
              {t("Tri-Faction War: Siege of the Royal City", "Tam Hệ Tranh Bá: Đại Chiến Vương Thành")}
            </h1>

            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#d7cfb8] sm:text-base">
              {t(
                "After four duels, the Nun heals her allies. All nine heroes strike as one, opening a black hole above the Royal City.",
                "Sau bốn trận đấu tay đôi, Tu Nữ hồi máu cho đồng đội. Chín tướng cùng tung một đòn khiến không gian nứt vỡ và hố đen mở ra trên bầu trời Vương Thành."
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-night-2/90 px-3.5 py-2 text-xs font-medium text-[#e9dfc8]">
              <FactionLogo faction="league" size={16} />
              <span>{t("League", "Liên Minh")}</span>
              <span className="text-white/25">·</span>
              <FactionLogo faction="nature" size={16} />
              <span>{t("Nature", "Thiên Nhiên")}</span>
              <span className="text-white/25">·</span>
              <FactionLogo faction="horde" size={16} />
              <span>{t("Horde", "Bộ Tộc")}</span>
            </div>

            <a
              href={movie}
              download="dai-chien-3-he-am-thanh.mp4"
              className="inline-flex items-center gap-2 rounded-lg border border-[#f0c869]/40 bg-[#251d14] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#f5d784] transition hover:border-[#f0c869] hover:bg-[#332718]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{t("Download MP4", "Tải Video MP4")}</span>
            </a>
          </div>
        </div>

        {/* Theater Player Frame */}
        <div className="theater-view overflow-hidden rounded-2xl border border-[#f0c869]/30 bg-night-2 shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
          <div className="relative aspect-video w-full bg-black">
            {player}
          </div>
        </div>

        {/* Mechanics Strip */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-night-2/70 px-4 py-3 text-xs text-[#cbbd9b]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="inline-flex items-center gap-1.5">
              <Shield className="h-3.5 w-3.5 text-[#6ea8ff]" />
              {t("Damage & Shields", "Sát Thương & Khiên")}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[#f0c869]" />
              {t("Stun & Crowd Control", "Choáng & Khống Chế")}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Swords className="h-3.5 w-3.5 text-[#ff786e]" />
              {t("Healing & Combo Finisher", "Hồi Máu & Hợp Chiêu")}
            </span>
          </div>
          <span className="font-mono text-[11px] text-[#9b9178]">
            2560×1440 · 60fps · 82s · Stereo
          </span>
        </div>

        {/* Full-Page Asset Breakdown Cards */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ASSET_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.href}
                href={card.href}
                className="group rounded-2xl border border-white/10 bg-night-2/85 p-5 transition hover:-translate-y-0.5 hover:border-[#f0c869]/45"
              >
                <div className="flex items-center justify-between">
                  <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${card.accent}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-display text-2xl font-extrabold text-[#f7efdc]">
                    {card.count}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-[#f7efdc] group-hover:text-[#f0c869]">
                  {t(card.labelEn, card.labelVi)}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#b9ae94]">
                  {t(card.subEn, card.subVi)}
                </p>
                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#f0c869]">
                  <span>{t("Explore models", "Xem danh sách model")}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
