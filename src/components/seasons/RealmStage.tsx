"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { ArrowLeft, ArrowUpRight, Compass, Sparkles } from "lucide-react";
import { SEASONS_DATA, type SeasonEntry, type SeasonId } from "@/data/seasons";
import { useLanguage } from "@/context/LanguageContext";
import RealmParticles, { type RealmKey } from "./RealmParticles";
import "./realm.css";

export default function RealmStage({ season }: { season?: SeasonEntry }) {
  const { t, lang } = useLanguage();
  const stageRef = useRef<HTMLElement>(null);
  const [hoveredId, setHoveredId] = useState<SeasonId | null>(null);

  // Smooth spring-interpolated 3D pointer state
  const targetPtr = useRef({ dx: 0, dy: 0, mx: 50, my: 50, x: 0, y: 0, active: false });
  const smoothPtr = useRef({ dx: 0, dy: 0, x: 0, y: 0, active: false });

  const baseKey: RealmKey = season?.id ?? "atlas";
  const activeKey: RealmKey = hoveredId ?? baseKey;
  const previewSeason = hoveredId
    ? SEASONS_DATA.find((s) => s.id === hoveredId) ?? season
    : season;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let rafId = 0;

    const animate = () => {
      const tgt = targetPtr.current;
      const cur = smoothPtr.current;
      // Smooth spring lerp for cinematic 3D inertia
      cur.dx += (tgt.dx - cur.dx) * 0.085;
      cur.dy += (tgt.dy - cur.dy) * 0.085;
      cur.x = tgt.x;
      cur.y = tgt.y;
      cur.active = tgt.active;

      const el = stageRef.current;
      if (el) {
        el.style.setProperty("--dx", cur.dx.toFixed(4));
        el.style.setProperty("--dy", cur.dy.toFixed(4));
        el.style.setProperty("--mx", `${tgt.mx.toFixed(1)}%`);
        el.style.setProperty("--my", `${tgt.my.toFixed(1)}%`);
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, []);

  function handleStageMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const rx = (event.clientX - rect.left) / rect.width;
    const ry = (event.clientY - rect.top) / rect.height;
    targetPtr.current.dx = Math.max(-0.5, Math.min(0.5, rx - 0.5));
    targetPtr.current.dy = Math.max(-0.5, Math.min(0.5, ry - 0.5));
    targetPtr.current.mx = rx * 100;
    targetPtr.current.my = ry * 100;
    targetPtr.current.x = event.clientX - rect.left;
    targetPtr.current.y = event.clientY - rect.top;
    targetPtr.current.active = true;
  }

  function handleStageLeave() {
    targetPtr.current.dx = 0;
    targetPtr.current.dy = 0;
    targetPtr.current.mx = 50;
    targetPtr.current.my = 45;
    targetPtr.current.active = false;
  }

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
      ref={stageRef}
      onPointerMove={handleStageMove}
      onPointerLeave={handleStageLeave}
    >
      {/* 3D Camera Container: True perspective & multi-plane depth */}
      <div className="realm-3d-world" aria-hidden="true">
        {/* Base Realm Panorama */}
        <div
          className="realm-land realm-land-base"
          style={{ backgroundImage: `url(/images/seasons/${baseKey}.webp)` }}
        />

        {/* Live Portal Hover Preview Crossfade Layer */}
        {SEASONS_DATA.map((item) => (
          <div
            key={item.id}
            className={`realm-land realm-land-preview ${hoveredId === item.id ? "is-visible" : ""}`}
            style={{ backgroundImage: `url(/images/seasons/${item.id}.webp)` }}
          />
        ))}

        {/* Interactive Volumetric Cursor Spotlight */}
        <div className="realm-spotlight" />

        {/* Atmospheric Depth Vignette & Scrim */}
        <div className="realm-shade" />

        {/* Dual Counter-Rotating 3D Celestial Astrolabe Rings */}
        <div className="realm-orbit realm-orbit-outer" />
        <div className="realm-orbit realm-orbit-inner" />

        {/* 60fps 3D Parallax Realm Particles Canvas */}
        <RealmParticles realm={activeKey} pointerRef={smoothPtr} />

        {/* Floating Golden Perspective Frame */}
        <div className="realm-frame" />
      </div>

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
                  "Select or hover any realm card to preview its 3D world, milestones, and campaign guide.",
                  "Chọn hoặc rê chuột qua từng thẻ mùa để mở cổng xem trước vùng đất 3D, mốc mở khóa và cẩm nang."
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
