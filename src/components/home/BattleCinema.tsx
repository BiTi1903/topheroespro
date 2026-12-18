"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Castle,
  Crown,
  Film,
  Gift,
  Play, Clock3, Compass, ChevronLeft, ChevronRight,
  Sparkles,
  Swords,
} from "lucide-react";

import { SITE } from "@/data/site";
import {useHomeText} from "./homeContent";
import { ALL_HEROES } from "@/data/heroes";
import { HERO_SKINS } from "@/data/hero-skins";
import { useEffects } from "@/context/EffectsContext";
import AdventureModels from "./AdventureModels";
import { AdventureQuality, useAdventureStream } from "./AdventureQuality";
import "./cinema.css";
import { useLanguage } from "@/context/LanguageContext";

import { useFilmCatalog } from "./filmCatalog";

const ASSET_CARDS = [
  {
    href: "/anh-hung",
    count: String(ALL_HEROES.length),
    labelVi: "Anh Hùng Tam Hệ",
    labelEn: "Tri-Faction Heroes",
    subVi: "Xem hồ sơ Anh Hùng của Liên Minh, Thiên Nhiên và Bộ Tộc.",
    subEn: "Explore hero profiles from the League, Nature and Horde factions.",
    icon: Swords,
    accent: "text-[#6ea8ff] border-[#6ea8ff]/30 bg-[#6ea8ff]/10",
  },
  {
    href: "/skin-anh-hung",
    count: String(HERO_SKINS.length),
    labelVi: "Skin Anh Hùng",
    labelEn: "Hero Skins",
    subVi: "Xem trang phục và thuộc tính thu thập của từng Anh Hùng.",
    subEn: "Browse each hero’s outfits and collection bonuses.",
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

export default function BattleCinema({
  compact = false,
  loadingPlaylist = false,
  initialFilm,
}: {
  compact?: boolean;
  loadingPlaylist?: boolean;
  initialFilm?: string;
}) {
  const { t } = useLanguage();
  const copy = useHomeText();
  const { reduced } = useEffects();
  const { films } = useFilmCatalog(compact);
  const [page, setPage] = useState(0);
  const pageSize = 6;
  const pageCount = Math.ceil(films.length / pageSize);
  const currentPage = Math.max(0, Math.min(page, pageCount - 1));
  const visibleFilms = compact ? films.slice(currentPage * pageSize, (currentPage + 1) * pageSize) : films;
  const [selection, setSelection] = useState<string>();
  const requested = compact ? selection : initialFilm;
  const film = films.find(entry => entry.id === requested) ?? films[0];
  const isAdventure = film?.id === "co-thu";
  const isPromo = ["gioi-thieu", "coming-soon", "cam-nang-pro"].includes(film?.id);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const stream = useAdventureStream(videoRef, !compact && isAdventure);
  useEffect(() => {
    const video = videoRef.current;
    if (!compact || !video) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const autoplay = !reduced && !connection?.saveData;
    let visible = false;
    let timer: number | undefined;
    if (autoplay) video.muted = true;

    const sync = () => {
      window.clearTimeout(timer);
      if (document.pictureInPictureElement === video || document.fullscreenElement === video) return;
      if (!visible || document.hidden) {
        video.pause();
      } else if (autoplay && video.paused) {
        // Let the incoming slide settle before starting a decoder. A quick
        // pass over this section shouldn't download either film.
        timer = window.setTimeout(() => {
          video.play().catch(() => { /* Native controls allow manual playback. */ });
        }, 260);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .55;
      sync();
    }, { threshold: .55 });
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [compact, film?.preview, reduced]);

  if (!film) {
    return <div className={compact ? "scene-inner" : "theater text-center"}>
      <h2>{t("No videos are available yet.", "Hiện chưa có video.")}</h2>
    </div>;
  }

  const player = (
    <video
      ref={videoRef}
      key={film.source}
      src={compact ? film.preview : isAdventure ? undefined : film.source}
      aria-label={film.title}
      poster={film.poster}
      controls
      controlsList="nodownload"
      playsInline
      preload={compact ? "none" : "metadata"}
      className="h-full w-full object-cover"
    />
  );

  // Wait for the published order before showing links to individual films.
  const playlist = loadingPlaylist ? (
    <div className="film-list" role="status">
      <span className="sr-only">{t("Loading films", "Đang tải danh sách phim")}</span>
      {[0,1,2,3].map(i => <div className="film-placeholder" key={i} aria-hidden>
        <span className="film-still skeleton"/><span className="skeleton"/>
      </div>)}
    </div>
  ) : <div className="film-list" role="group" aria-label={t("Choose film", "Chọn phim")}>
    {visibleFilms.map(entry => {
      const content = <>
        <span className="film-still" style={{ backgroundImage: "url(" + JSON.stringify(entry.thumbnail) + ")" }}>
          <Play size={15} fill="currentColor" aria-hidden />
        </span>
        <span><strong>{entry.title}</strong>{entry.duration && <small>{entry.duration}</small>}</span>
      </>;
      return compact
        ? <button type="button" key={entry.id} aria-pressed={entry.id === film.id} onClick={() => setSelection(entry.id)}>{content}</button>
        : <Link key={entry.id} href={entry.url} scroll={false} aria-current={entry.id === film.id ? "page" : undefined}>{content}</Link>;
    })}
  </div>;

  if (compact) {
    return (
      <>
        <div className="scene-art" aria-hidden style={{backgroundImage:`linear-gradient(105deg,#060c1e,#0b1227ae),url(${JSON.stringify(film.poster)})`}} />
        <div className="scene-inner cinema-layout" id="dai-chien-tam-he">
          <div className="scene-copy">
            <p className="scene-kicker"><Film size={18} />{copy("film")}</p>
            <div key={film.source} className="scene-detail" aria-live="polite">
              <h2>{film.title}</h2>
              <p className="scene-summary">{film.body}</p>
            </div>
            <Link href={film.url} className="scene-link">{copy("cinema")} <ArrowRight size={17} /></Link>
          </div>
          <div className="scene-feature">
            {player}
            <div className="cinema-tools">
              {playlist}
            </div>
            {pageCount > 1 && <div className="film-pages">
              <button type="button" aria-label={t("Previous videos", "Video trước")} disabled={!currentPage}
                onClick={() => setPage(currentPage - 1)}><ChevronLeft size={18}/></button>
              <span aria-live="polite">{currentPage + 1} / {pageCount}</span>
              <button type="button" aria-label={t("Next videos", "Video tiếp theo")} disabled={currentPage === pageCount - 1}
                onClick={() => setPage(currentPage + 1)}><ChevronRight size={18}/></button>
            </div>}
          </div>
        </div>
      </>
    );
  }

  return (
    <section id="dai-chien-tam-he" className="theater">
      <div key={film.poster} className="theater-backdrop" aria-hidden style={{backgroundImage: "url(" + JSON.stringify(film.thumbnail) + ")"}}/>
      <div className="theater-inner">
        <div className="theater-top">
          <p><Film size={17} />{t("Cinema", "Rạp phim")} <i /> {SITE.name}</p>
        </div>
        <div className="theater-layout">
          <div className="theater-player">
            <div className="theater-screen">{player}</div>
            {isAdventure && <AdventureQuality {...stream} />}
          </div>
          <div className="theater-info">
            <div className="theater-story" key={film.title}>
              <small>{film.tag}</small>
              <h1>{film.title}</h1>
              <span className="theater-spec"><Clock3 size={14}/>{[film.duration, isAdventure && stream.quality === "hd" ? "1080p · 60 fps" : film.format, film.duration && "Stereo"].filter(Boolean).join(" · ")}</span>
              <p>{film.body}</p>
              <Link href={isAdventure ? "/mao-hiem" : isPromo ? "/vanmay" : "/doi-hinh"}>
                {isAdventure ? <Compass size={16}/> : isPromo ? <Gift size={16}/> : <Swords size={16}/>}
                {isAdventure ? t("Explore the map", "Khám phá bản đồ") : isPromo ? t("Try Chest Opening", "Thử Mở Rương") : t("Build your team","Lập đội hình")}
                <ArrowRight size={16}/>
              </Link>
              {(film.id === "co-thu" || film.id === "den-hien-nha") && <AdventureModels key={film.id} filmId={film.id} title={film.title} player={videoRef} />}
            </div>
            {playlist}
          </div>
        </div>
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
                <h2 className="mt-4 font-display text-base font-bold text-[#f7efdc] group-hover:text-[#f0c869]">
                  {t(card.labelEn, card.labelVi)}
                </h2>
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
