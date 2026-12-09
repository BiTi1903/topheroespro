"use client";

import Link from "next/link";
import { useState, type PointerEvent } from "react";
import { ArrowLeft, ArrowUpRight, Compass, Sparkles } from "lucide-react";
import { SEASONS_DATA, type SeasonEntry, type SeasonId } from "@/data/seasons";
import { useLanguage } from "@/context/LanguageContext";
import type { RealmKey } from "./RealmParticles";
import dynamic from "next/dynamic";
const RealmViewer = dynamic(() => import("./RealmViewer"), { ssr: false });
import "./realm.css";

export default function RealmStage({ season }: { season?: SeasonEntry }) {
  const { t, lang } = useLanguage();
  const [hoveredId, setHoveredId] = useState<SeasonId | null>(null);

  const baseKey: RealmKey = season?.id ?? "atlas";
  const activeKey: RealmKey = hoveredId ?? baseKey;
  const previewSeason = hoveredId
    ? SEASONS_DATA.find((s) => s.id === hoveredId) ?? season
    : season;

  // Per-card 3D holographic tilt + dynamic glare highlight
  function handleTileMove(event: PointerEvent<HTMLAnchorElement>) {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const tiltY = (px - 0.5) * 22; // -11deg to +11deg
    const tiltX = (0.5 - py) * 18; // -9deg to +9deg
    el.style.setProperty("--tx", `${tiltX.toFixed(2)}deg`);
    el.style.setProperty("--ty", `${tiltY.toFixed(2)}deg`);
    el.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
  }

  function handleTileLeave(event: PointerEvent<HTMLAnchorElement>) {
    const el = event.currentTarget;
    el.style.removeProperty("--tx");
    el.style.removeProperty("--ty");
    el.style.removeProperty("--gx");
    el.style.removeProperty("--gy");
  }

  return (
    <section
      className="realm-stage season-scope"
      data-realm={activeKey}
    >
      <div className="realm-fallback" style={{backgroundImage: `url(/images/seasons/${activeKey}.webp)`}} />
      <RealmViewer key={baseKey} realm={baseKey} />
      <div className="realm-frame" aria-hidden="true" />

      {/* Elevated 3D Foreground Content */}
      <div className="realm-shell">
        <div className="realm-copy">
          {season ? (
            <Link className="realm-back" href="/mua-giai">
              <ArrowLeft size={16} />
              <span>
                {t("All seasons", "Tất cả mùa giải")} · {season.code}
              </span>
            </Link>
          ) : (
            <div className="realm-back">
              <Compass size={18} />
              <span>{t("Season atlas · 3D Interactive", "Bản đồ mùa giải · Tương tác 3D")}</span>
            </div>
          )}

          {hoveredId && hoveredId !== season?.id && previewSeason && (
            <div className="realm-preview-pill">
              <Sparkles size={13} />
              <span>
                {t("Previewing", "Đang xem trước")}: {previewSeason.code} ·{" "}
                {lang === "vi" ? previewSeason.nameVi : previewSeason.nameEn}
              </span>
            </div>
          )}

          <h1 className="season-heading">
            {previewSeason
              ? lang === "vi"
                ? previewSeason.nameVi
                : previewSeason.nameEn
              : t("Five realms", "Năm miền chiến dịch")}
          </h1>

          <p>
            {previewSeason
              ? lang === "vi"
                ? previewSeason.sceneCaptionVi
                : previewSeason.sceneCaptionEn
              : t(
                  "Select an island to enter its realm.",
                  "Chạm vào một đảo để bước vào chiến trường của mùa."
                )}
          </p>

          {season && (
            <a className="realm-enter" href="#noi-dung-mua">
              <span>{t("Open campaign guide", "Mở cẩm nang mùa")}</span>
              <ArrowUpRight size={18} />
            </a>
          )}
        </div>

        {/* 3D Interactive Holographic Season Deck */}
        <nav
          className="realm-deck"
          aria-label={t("Choose a season", "Chọn mùa giải")}
          onMouseLeave={() => setHoveredId(null)}
          onPointerLeave={() => setHoveredId(null)}
        >
          {SEASONS_DATA.map((item) => {
            const isCurrent = item.id === season?.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={isCurrent ? "page" : undefined}
                className="realm-tile"
                onMouseEnter={() => setHoveredId(item.id)}
                onPointerEnter={() => setHoveredId(item.id)}
                onPointerMove={handleTileMove}
                onPointerLeave={handleTileLeave}
                onFocus={() => setHoveredId(item.id)}
                onBlur={() => setHoveredId(null)}
              >
                <span
                  className="realm-thumb"
                  style={{ backgroundImage: `url(/images/seasons/${item.id}.webp)` }}
                />
                <span className="realm-tile-glare" aria-hidden="true" />
                <span className="realm-tile-copy">
                  <small>{item.code}</small>
                  <strong>{lang === "vi" ? item.nameVi : item.nameEn}</strong>
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
    </section>
  );
}
