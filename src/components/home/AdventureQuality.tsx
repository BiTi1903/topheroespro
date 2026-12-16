"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export const cinemaFile = "/videos/trai-tim-co-thu.mp4?v=impact60";
export const mobileFile = "/videos/trai-tim-co-thu-preview.mp4?v=impact60";
const stream = "/videos/co-thu-impact/film.m3u8";

type Player = RefObject<HTMLVideoElement | null>;
type Quality = "hd" | "4k" | "goc";
const options = ["hd", "4k", "goc"] as const;
const label = (quality: Quality, original: string) =>
  quality === "goc" ? original : quality === "hd" ? "1080p" : "4K";

export function useAdventureStream(player: Player, enabled: boolean) {
  const [quality, setQuality] = useState<Quality>("4k");
  const [fallback, setFallback] = useState(false);
  const position = useRef({ time: 0, playing: false });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const initial = new URLSearchParams(window.location.search).get("chat-luong");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    setQuality(initial === "goc" ? "goc" : initial === "hd" || (!initial && connection?.saveData) ? "hd" : "4k");
    setLoaded(true);
    return () => {
      position.current = { time: 0, playing: false };
      setLoaded(false);
      setFallback(false);
    };
  }, [enabled]);

  function choose(next: Quality) {
    const video = player.current;
    if (!video || next === quality) return;
    if (video.readyState >= 1) {
      position.current = { time: video.ended ? 0 : video.currentTime, playing: !video.paused };
    }
    setFallback(false);
    setQuality(next);
    const url = new URL(location.href);
    url.searchParams.set("chat-luong", next);
    window.history.replaceState(window.history.state, "", url);
  }

  useEffect(() => {
    const video = player.current;
    if (!video || !enabled || !loaded) return;
    let disposed = false;
    let destroy: (() => void) | undefined;
    const { time, playing } = position.current;
    // A native media error pauses the element before its error callback runs.
    let requestedPlay = playing;
    const onPlay = () => { requestedPlay = true; };
    const onPause = () => { if (!video.error) requestedPlay = false; };

    const recover = () => {
      if (disposed || quality === "hd") return;
      position.current = {
        time: video.currentTime || time,
        playing: requestedPlay || !video.paused,
      };
      setFallback(true);
      setQuality(quality === "goc" ? "4k" : "hd");
    };
    const resume = () => {
      if (time > 0 && Math.abs(video.currentTime - time) > .15) video.currentTime = time;
      if (playing) video.play().catch(() => {});
    };
    video.addEventListener("loadedmetadata", resume, { once: true });
    video.addEventListener("error", recover);
    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    if (quality !== "goc") {
      video.src = quality === "hd" ? mobileFile : cinemaFile;
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = stream;
    } else {
      import("hls.js").then(({ default: Hls }) => {
        if (disposed) return;
        if (!Hls.isSupported()) return recover();
        const hls = new Hls({
          startPosition: time, maxBufferLength: 4, maxMaxBufferLength: 6,
          maxBufferSize: 46000000, backBufferLength: 5, enableWorker: true,
        });
        destroy = () => hls.destroy();
        hls.on(Hls.Events.ERROR, (_, data) => {
          if (data.fatal || data.response?.code === 404) recover();
        });
        hls.loadSource(stream);
        hls.attachMedia(video);
      }).catch(recover);
    }
    return () => {
      disposed = true;
      video.removeEventListener("loadedmetadata", resume);
      video.removeEventListener("error", recover);
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
      destroy?.();
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  }, [player, quality, enabled, loaded]);

  return { quality, choose, fallback };
}

export function AdventureQuality({ quality, choose, fallback }: ReturnType<typeof useAdventureStream>) {
  const { t } = useLanguage();
  return (
    <div className="film-quality">
      <div role="group" aria-label={t("Video quality", "Chất lượng video")}>
        {options.map(option =>
          <button type="button" key={option} aria-pressed={quality === option} onClick={() => choose(option)}>
            {quality === option && <Check size={14}/>}
            {label(option, t("Original 4K", "4K gốc"))}
          </button>
        )}
      </div>
      <small role="status">
        {fallback
          ? t("Stream unavailable. Switched to a lighter version.", "Đã chuyển sang bản nhẹ hơn do lỗi phát.")
          : quality === "goc"
            ? t("≈ 546 MB · Fast connection recommended", "≈ 546 MB · Nên dùng mạng nhanh")
            : quality === "hd"
              ? t("Data saver", "Tiết kiệm dữ liệu")
              : t("Choose Original 4K for maximum detail", "Chọn 4K gốc để xem rõ nhất")}
      </small>
    </div>
  );
}
