"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { Box, Download, Minus, Plus, RotateCcw, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { Stage } from "./modelStage";

const cast = [
  ["tham-phan", "Thẩm Phán", "Adjudicator"],
  ["phap-su-lua", "Pháp Sư Lửa", "Pyromancer"],
  ["chiem-tinh", "Nhà Chiêm Tinh", "Astrologer"],
] as const;

function modelFile(i: number) {
  return `/models/co-thu/${cast[i][0]}.glb`;
}

export default function AdventureModels({ player }: { player: RefObject<HTMLVideoElement | null> }) {
  const { t } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const stage = useRef<Stage | null>(null);
  const [selection, setSelection] = useState<number | null>(null);
  const [status, setStatus] = useState<"ready" | "loading" | "fallback">("loading");
  const index = selection ?? 0;
  const [slug, vi, en] = cast[index];

  useEffect(() => {
    const key = new URLSearchParams(window.location.search).get("model");
    const initial = cast.findIndex(([id]) => key === id);
    if (initial >= 0) setSelection(initial);
  }, []);

  const open = selection !== null;
  useEffect(() => {
    const modal = dialog.current;
    if (!open || !modal) return;
    player.current?.pause();
    modal.showModal();
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = before;
      modal.close();
    };
  }, [open, player]);

  useEffect(() => {
    if (selection === null) return;
    const el = viewport.current;
    if (!el) return;
    let disposed = false;
    setStatus("loading");
    import("./modelStage").then(({ createStage }) => {
      if (disposed) return;
      stage.current = createStage(el, modelFile(selection), (ok) => {
        if (!disposed) setStatus(ok ? "ready" : "fallback");
      });
    }).catch(() => { if (!disposed) setStatus("fallback"); });
    return () => {
      disposed = true;
      stage.current?.dispose();
      stage.current = null;
    };
  }, [selection]);

  function close() {
    setSelection(null);
    const url = new URL(window.location.href);
    if (url.searchParams.has("model")) {
      url.searchParams.delete("model");
      window.history.replaceState(window.history.state, "", url);
    }
  }

  return (
    <>
      <button type="button" className="open-cast" onClick={() => setSelection(0)}>
        <Box size={17} />{t("View 3D models", "Xem mô hình 3D")}
      </button>
      <dialog className="cast-modal" ref={dialog} aria-labelledby="cast-title"
        onCancel={(e) => { e.preventDefault(); close(); }}
        onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
        {open && <div className="cast-panel">
          <div className="cast-heading">
            <div>
              <small>{t("Heart of the Elder Tree", "Trái Tim Cổ Thụ")}</small>
              <h2 id="cast-title">{t(en, vi)}</h2>
            </div>
            <button type="button" onClick={close} aria-label={t("Close", "Đóng")}><X size={20}/></button>
          </div>
          <div className="cast-view">
            <div ref={viewport} className="cast-viewport" role="img" aria-label={t(en, vi)}/>
            {status !== "ready" && <div className="cast-loading" role="status">
              {status === "loading" ? t("Loading model…", "Đang tải mô hình…") : <>
                <span style={{ backgroundImage: `url(/models/co-thu/${slug}.webp)` }} />
                {t("3D unavailable. You can still download the model.", "Không mở được 3D. Bạn vẫn có thể tải mô hình.")}
              </>}
            </div>}
            {status === "ready" && <div className="cast-controls">
              <button type="button" aria-label={t("Zoom in", "Phóng to")} onClick={() => stage.current?.zoom(1.21)}><Plus size={17}/></button>
              <button type="button" aria-label={t("Zoom out", "Thu nhỏ")} onClick={() => stage.current?.zoom(1 / 1.21)}><Minus size={17}/></button>
              <button type="button" aria-label={t("Reset camera", "Đặt lại góc nhìn")} onClick={() => stage.current?.reset()}><RotateCcw size={16}/></button>
            </div>}
          </div>
          <div className="cast-options" role="group" aria-label={t("Select a hero", "Chọn anh hùng")}>
            {cast.map(([id, name, english], i) => (
              <button type="button" key={id} aria-pressed={i === selection} onClick={() => setSelection(i)}>
                <span style={{ backgroundImage: `url(/models/co-thu/${id}.webp)` }} />
                {t(english, name)}
              </button>
            ))}
          </div>
          <div className="cast-footer">
            <span>{status === "ready" && t("Drag to rotate", "Kéo để xoay")}</span>
            <a href={modelFile(index)} download><Download size={16}/>{t("Download GLB", "Tải tệp GLB")}</a>
          </div>
        </div>}
      </dialog>
    </>
  );
}
