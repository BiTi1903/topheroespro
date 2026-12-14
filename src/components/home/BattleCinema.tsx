"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Castle,
  Clock,
  Crown,
  Download,
  Film,
  Play,
  Shield,
  Sparkles,
  Swords,
} from "lucide-react";

import FactionLogo from "@/components/ui/FactionLogo";
import { useLanguage } from "@/context/LanguageContext";

interface Chapter {
  id: string;
  time: number;
  timeLabel: string;
  titleEn: string;
  titleVi: string;
  descEn: string;
  descVi: string;
}

const CHAPTERS: Chapter[] = [
  {
    id: "intro",
    time: 0,
    timeLabel: "00:00",
    titleVi: "Khai Màn Tam Hệ",
    titleEn: "Tri-Faction Prologue",
    descVi: "Liên Minh, Thiên Nhiên và Bộ Tộc dàn quân trước Vương Thành.",
    descEn: "League, Nature, and Horde armies muster before the Royal City.",
  },
  {
    id: "act1",
    time: 6,
    timeLabel: "00:06",
    titleVi: "Hồi I · Khai Cuộc & Tiền Tuyến",
    titleEn: "Act I · Clash of Vanguards",
    descVi: "Giao tranh mở màn, khiên bảo hộ và các đòn đánh hội đồng đầu tiên.",
    descEn: "Opening vanguard clashes, heavy shields, and AoE barrages.",
  },
  {
    id: "act2",
    time: 23,
    timeLabel: "00:23",
    titleVi: "Hồi II · Khống Chế & Hồi Phục",
    titleEn: "Act II · Crowd Control & Sustain",
    descVi: "Choáng, Đóng Băng, Trói Chân, Câm Lặng, Mê Hoặc, Hút Máu và Hồi Máu.",
    descEn: "Stun, Freeze, Root, Silence, Charm, Lifesteal, and Healing surges.",
  },
  {
    id: "act3",
    time: 40.5,
    timeLabel: "00:40",
    titleVi: "Hồi III · Thức Tỉnh & Đoạt Mệnh",
    titleEn: "Act III · Skin Awakening & Fallen",
    descVi: "Trang bị Độc Quyền và Skin Anh Hùng thức tỉnh giữa khói lửa tử trận.",
    descEn: "Exclusive Gear and Hero Skins awaken amid decisive casualties.",
  },
  {
    id: "act4",
    time: 58,
    timeLabel: "00:58",
    titleVi: "Hồi IV · Phục Sinh & Tam Hệ Tụ Lực",
    titleEn: "Act IV · Revival & Tri-Beam Climax",
    descVi: "Hồi sinh nghẹt thở và đại chiêu hợp kích Tam Hệ rung chuyển chiến trường.",
    descEn: "Dramatic resurrections and the Tri-Faction beam convergence climax.",
  },
];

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
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [currentTime, setCurrentTime] = useState(0);

  const activeChapter = CHAPTERS.reduce((acc, ch) => {
    return currentTime >= ch.time ? ch : acc;
  }, CHAPTERS[0]);

  function handleSeek(timeSec: number) {
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = timeSec;
    setCurrentTime(timeSec);
    el.play().catch(() => {});
  }

  return (
    <section
      id="dai-chien-tam-he"
      className="relative overflow-hidden border-y border-[#f0c869]/20 bg-night py-14 text-white sm:py-20"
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
              <span>{t("Cinematic Battle Showcase · 1080p", "Phim Chiến Trận · 1080p Full HD")}</span>
            </div>

            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#f7efdc] sm:text-4xl lg:text-[2.6rem]">
              {t("Tri-Faction War: Siege of the Royal City", "Tam Hệ Tranh Bá: Đại Chiến Vương Thành")}
            </h2>

            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#d7cfb8] sm:text-base">
              {t(
                "33 authentic heroes across League, Nature, and Horde clash with 6 Castle Skins, Hero Skin awakenings, Exclusive Weapons, full Crowd Control, Stun, Lifesteal, Healing, Casualties, and Resurrection.",
                "Cuộc tổng giao tranh quy tụ 33 Anh Hùng thuộc Liên Minh, Thiên Nhiên và Bộ Tộc cùng 6 Skin Pháo Đài, Skin Thức Tỉnh, 10 Trang Bị Độc Quyền và đầy đủ Choáng, Đóng Băng, Hút Máu, Hồi Máu, Tử Trận và Hồi Sinh."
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
              href="/videos/dai-chien-tam-he.mp4"
              download="dai-chien-tam-he.mp4"
              className="inline-flex items-center gap-2 rounded-lg border border-[#f0c869]/40 bg-[#251d14] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#f5d784] transition hover:border-[#f0c869] hover:bg-[#332718]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{t("Download MP4", "Tải Video MP4")}</span>
            </a>

            {compact && (
              <Link
                href="/dai-chien"
                className="btn-fantasy-gold inline-flex items-center gap-2 !px-4 !py-2 text-xs font-bold uppercase tracking-wider"
              >
                <span>{t("Theater & Breakdown", "Rạp Chiếu & Chi Tiết")}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </div>

        {/* Theater Player Frame */}
        <div className="overflow-hidden rounded-2xl border border-[#f0c869]/30 bg-night-2 shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
          <div className="relative aspect-video w-full bg-black">
            <video
              ref={videoRef}
              src="/videos/dai-chien-tam-he.mp4"
              poster="/images/art/dai-chien-poster.webp"
              controls
              playsInline
              preload="metadata"
              onTimeUpdate={() => {
                if (videoRef.current) setCurrentTime(videoRef.current.currentTime);
              }}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Interactive Chapter Seek Strip */}
          <div className="border-t border-[#f0c869]/20 bg-[#121622] p-4 sm:p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#cbbd9b]">
              <div className="flex items-center gap-2 font-semibold uppercase tracking-wider text-[#f0c869]">
                <Clock className="h-3.5 w-3.5" />
                <span>{t("Battle Chapters (Click to Seek)", "Phân Đoạn Chiến Trận (Nhấn Để Tua Nhanh)")}</span>
              </div>
              <span className="text-[#a99e85]">
                {t(activeChapter.descEn, activeChapter.descVi)}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5">
              {CHAPTERS.map((ch) => {
                const isActive = activeChapter.id === ch.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => handleSeek(ch.time)}
                    className={`group flex items-start gap-2.5 rounded-xl border px-3 py-2.5 text-left transition ${
                      isActive
                        ? "border-[#f0c869] bg-[#f0c869]/15 text-[#fff4d4]"
                        : "border-white/10 bg-[#191f2f]/80 text-[#cbbd9b] hover:border-[#f0c869]/45 hover:bg-[#1f2639]"
                    }`}
                  >
                    <Play
                      className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                        isActive ? "text-[#f0c869]" : "text-white/45 group-hover:text-[#f0c869]"
                      }`}
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#f0c869]">
                        <span>{ch.timeLabel}</span>
                      </div>
                      <p className="truncate text-xs font-semibold">
                        {t(ch.titleEn, ch.titleVi)}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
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
              {t("Stun & 4 CC Effects", "Choáng & 4 Khống Chế")}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Swords className="h-3.5 w-3.5 text-[#ff786e]" />
              {t("Lifesteal, KO & Revival", "Hút Máu, Tử Trận & Hồi Sinh")}
            </span>
          </div>
          <span className="font-mono text-[11px] text-[#9b9178]">
            1920×1080 · 30fps · 48kHz Stereo AAC · 78s
          </span>
        </div>

        {/* Full-Page Asset Breakdown Cards */}
        {!compact && (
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
        )}
      </div>
    </section>
  );
}
