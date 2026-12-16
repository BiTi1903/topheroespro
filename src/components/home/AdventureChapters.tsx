"use client";

import { useEffect, useState, type RefObject } from "react";
import { useLanguage } from "@/context/LanguageContext";

const chapters = [
  [0, "Forest gate", "Cổng rừng"],
  [9, "Wolf pack", "Bầy sói"],
  [20, "The crossing", "Vượt cầu"],
  [25, "Ogre battle", "Đánh trùm"],
  [42, "Treasure", "Rương báu"],
  [48, "Royal City", "Vương Thành"],
] as const;

export default function AdventureChapters({ player }: { player: RefObject<HTMLVideoElement | null> }) {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const video = player.current;
    if (!video) return;
    const sync = () => {
      const time = video.currentTime;
      const next = chapters.findIndex(([start]) => start > time);
      setActive(next < 0 ? chapters.length - 1 : Math.max(0, next - 1));
    };
    sync();
    video.addEventListener("timeupdate", sync);
    return () => video.removeEventListener("timeupdate", sync);
  }, [player]);

  function seek(start: number) {
    const video = player.current;
    if (!video) return;
    video.currentTime = start;
    // Native controls remain available when a browser requires another tap.
    video.play().catch(() => {});
  }

  return (
    <div className="adventure-chapters" role="group" aria-label={t("Jump to scene", "Chọn cảnh phim")}>
      {chapters.map(([start, en, vi], index) => (
        <button key={start} type="button" aria-current={index === active ? "step" : undefined}
          onClick={() => seek(start)}>
          <span style={{ backgroundImage: `url(/images/art/co-thu-${start}.webp?v=legends60)` }}>
            <time dateTime={`PT${start}S`}>0:{String(start).padStart(2, "0")}</time>
          </span>
          {t(en, vi)}
        </button>
      ))}
    </div>
  );
}
