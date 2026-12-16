"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Castle,
  Crown,
  Download,
  Film,
  Gift,
  Play, Clock3, Compass,
  Sparkles,
  Swords,
} from "lucide-react";

import {useHomeText} from "./homeContent";
import { ALL_HEROES } from "@/data/heroes";
import { HERO_SKINS } from "@/data/hero-skins";
import { useEffects } from "@/context/EffectsContext";
import AdventureModels from "./AdventureModels";
import { AdventureQuality, cinemaFile, FilmDownload, useAdventureStream } from "./AdventureQuality";
import AdventureChapters from "./AdventureChapters";
import "./cinema.css";
import { useLanguage } from "@/context/LanguageContext";

const movie = "/videos/dai-chien-3-he-am-thanh.mp4?v=37ee73cc";
const comingSoonMovie = "/videos/cam-nang-demo-coming-soon.mp4";
const comingSoonPoster = "/images/art/cam-nang-demo-coming-soon-poster.webp";
const promoMovie = "/videos/gioi-thieu-web.mp4";
const promoPoster = "/images/art/gioi-thieu-web-poster.webp";
const featureMovie = "/videos/gioi-thieu-9-tinh-nang.mp4";
const featurePoster = "/images/art/gioi-thieu-9-tinh-nang-poster.webp";
const oldPoster = "/images/art/dai-chien-poster.webp?v=f778d3a9";

export type FilmId = "coming-soon" | "gioi-thieu" | "tinh-nang" | "dai-chien" | "co-thu";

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
  adventure = false,
  initialFilm,
}: {
  compact?: boolean;
  adventure?: boolean;
  initialFilm?: FilmId;
}) {
  const { t } = useLanguage();
  const copy = useHomeText();
  const { reduced } = useEffects();
  const defaultFilm: FilmId = initialFilm ?? (adventure ? "co-thu" : compact ? "coming-soon" : "dai-chien");
  const [selection, setSelection] = useState<FilmId>(defaultFilm);
  const activeId: FilmId = compact ? selection : defaultFilm;
  const isAdventure = activeId === "co-thu";
  const isPromo = activeId === "gioi-thieu" || activeId === "coming-soon";
  const original = !compact || copy("movie") === movie;
  const standardPoster = !compact || copy("poster") === oldPoster;
  const films: Array<{
    id: FilmId;
    title: string;
    body: string;
    tag: string;
    source: string;
    preview: string;
    poster: string;
    thumbnail: string;
    duration: string;
    format: string;
    url: string;
  }> = [
    {
      id: "coming-soon",
      title: t("Guidebook · Coming Soon", "Cẩm Nang · Coming Soon"),
      body: t(
        "Teaser demo of all core tools: 100x Chest Jackpot, 6-slot Nature Team Builder, Monk (Hào Sĩ) Hero Skins, Castle Skins, Jade Dragon Spirit, Exclusive Gear, Glossary, 10x Hero Recruitment & Castle Planner.",
        "Video teaser giới thiệu toàn diện: Mở 100 Rương Vàng, Sắp Xếp Đội Hình 6 ô, Skin Anh Hùng Hào Sĩ, Skin Pháo Đài, Linh Thể Ngọc Long, Trang Bị Độc Quyền, Thuật Ngữ, Chiêu Mộ x10 & Nâng Pháo Đài."
      ),
      tag: t("Coming Soon", "Coming Soon"),
      source: comingSoonMovie,
      preview: comingSoonMovie,
      poster: comingSoonPoster,
      thumbnail: comingSoonPoster,
      duration: "1:04",
      format: "1080p · 30 fps",
      url: "/dai-chien?phim=coming-soon",
    },
    {
      id: "gioi-thieu",
      title: t("Portal Demo: Chests, Teams & Skins", "Giới Thiệu Web · Demo Tính Năng"),
      body: t(
        "A one-minute tour recorded on the real site: open 100 Gold Chests for the 9999 Diamond jackpot, drag heroes around a lineup, work out VIP top-up spending, browse hero skins and Heroic Spirits.",
        "Một phút quay trực tiếp trên web: mở 100 Rương Vàng nổ hũ 9999 Kim Cương, kéo thả sắp xếp đội hình, tính tiền đã nạp theo VIP, xem skin anh hùng và Linh Thể."
      ),
      tag: t("Website Demo", "Giới Thiệu Web"),
      source: promoMovie,
      preview: promoMovie,
      poster: promoPoster,
      thumbnail: promoPoster,
      duration: "1:07",
      format: "1080p · 30 fps",
      url: "/dai-chien?phim=gioi-thieu",
    },
    {
      id: "tinh-nang",
      title: t("Guide Trailer: 9 Features", "Cẩm Nang · 9 Tính Năng"),
      body: t(
        "Chests, hero recruitment, lineups, Monk skins, the Jade Dragon spirit, exclusive gear, castle skins, castle upgrades and battle terms, recorded on the real site with an original score.",
        "Mở rương, chiêu mộ, đội hình, skin Hào Sĩ, Linh Thể Ngọc Long, trang bị độc quyền, skin pháo đài, nâng pháo đài và thuật ngữ, quay trên web thật với nhạc riêng."
      ),
      tag: t("Coming Soon", "Sắp Ra Mắt"),
      source: featureMovie,
      preview: featureMovie,
      poster: featurePoster,
      thumbnail: featurePoster,
      duration: "1:09",
      format: "1080p · 30 fps",
      url: "/dai-chien?phim=tinh-nang",
    },
    {
      id: "dai-chien",
      title: compact ? copy("filmTitle") : t("Cosmic Clash", "Đại Chiến Vũ Trụ"),
      body: compact ? copy("filmBody") : t(
        "After four duels, the Nun heals her allies. All nine heroes strike as one, opening a black hole above the Royal City.",
        "Sau bốn trận đấu tay đôi, Tu Nữ hồi máu cho đồng đội. Chín Anh Hùng cùng tung một đòn khiến không gian nứt vỡ và hố đen mở ra trên bầu trời Vương Thành."
      ),
      tag: t("Tri-Faction War", "Tam Hệ Tranh Bá"),
      source: compact ? copy("movie") : movie,
      preview: original ? "/videos/dai-chien-3-he-am-thanh-preview.mp4" : copy("movie"),
      poster: standardPoster ? "/images/art/dai-chien-poster-preview.webp" : copy("poster"),
      thumbnail: standardPoster ? "/images/art/dai-chien-poster-card.webp" : copy("poster"),
      duration: original ? "1:22" : "",
      format: "1440p · 60 fps",
      url: compact ? copy("cinemaUrl") : "/dai-chien",
    },
    {
      id: "co-thu",
      title: t("Heart of the Elder Tree", "Trái Tim Cổ Thụ"),
      body: t("A wolf pack blocks the road through the valley. Beyond the second bridge, the Adjudicator, Pyromancer and Astrologer must defeat the ogre guarding the Elder Tree’s crystal.",
        "Bầy sói chặn đường qua thung lũng. Bên kia cây cầu thứ hai, Thẩm Phán, Pháp Sư Lửa và Nhà Chiêm Tinh phải hạ gã khổng lồ để lấy viên pha lê đánh thức Cổ Thụ."),
      tag: t("Adventure", "Mạo Hiểm"),
      source: cinemaFile,
      preview: cinemaFile,
      poster: compact ? "/images/art/co-thu-preview.webp?v=impact60" : "/images/art/co-thu.webp?v=impact60",
      thumbnail: "/images/art/co-thu-card.webp?v=impact60",
      duration: "1:00",
      format: "4K UHD · 60 fps",
      url: "/dai-chien?phim=co-thu",
    },
  ];
  const film = films.find((entry) => entry.id === activeId) ?? films[0];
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
  }, [compact, film.preview, reduced]);

  const player = (
    <video
      ref={videoRef}
      key={film.source}
      src={compact ? film.preview : isAdventure ? undefined : film.source}
      aria-label={film.title}
      poster={film.poster}
      controls
      playsInline
      preload={compact ? "none" : "metadata"}
      className="h-full w-full object-cover"
    />
  );

  const playlist = <div className="film-list" role="group" aria-label={t("Choose film", "Chọn phim")}>
    {films.map(entry => {
      const content = <>
        <span className="film-still" style={{ backgroundImage: "url(" + JSON.stringify(entry.thumbnail) + ")" }}>
          <Play size={15} fill="currentColor" aria-hidden />
        </span>
        <span><strong>{entry.title}</strong><small>{entry.duration}</small></span>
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
              <a href={film.source} download><Download size={16} />{copy("download")}</a>
            </div>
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
          <p><Film size={17} />{t("Cinema", "Rạp chiếu")} <i /> Top Heroes</p>
          {isAdventure ? <FilmDownload quality={stream.quality} /> :
            <a href={film.source} download><Download size={16}/>{t("Download MP4","Tải phim MP4")}</a>}
        </div>
        <div className="theater-layout">
          <div className="theater-player">
            <div className="theater-screen">{player}</div>
            {isAdventure && <AdventureQuality {...stream} />}
            {isAdventure && <AdventureChapters player={videoRef} />}
          </div>
          <div className="theater-info">
            <div className="theater-story" key={film.title}>
              <small>{film.tag}</small>
              <h1>{film.title}</h1>
              <span className="theater-spec"><Clock3 size={14}/>{film.duration} · {isAdventure && stream.quality === "hd" ? "1080p · 60 fps" : film.format} · Stereo</span>
              <p>{film.body}</p>
              <Link href={isAdventure ? "/mao-hiem" : isPromo ? "/vanmay" : "/doi-hinh"}>
                {isAdventure ? <Compass size={16}/> : isPromo ? <Gift size={16}/> : <Swords size={16}/>}
                {isAdventure ? t("Explore the map", "Khám phá bản đồ") : isPromo ? t("Try Chest Opening", "Thử Mở Rương") : t("Build your team","Lập đội hình")}
                <ArrowRight size={16}/>
              </Link>
              {isAdventure && <AdventureModels player={videoRef} />}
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
