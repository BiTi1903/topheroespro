"use client";

import { useEffect, useRef, useState } from "react";
import { Plus, Upload, X } from "lucide-react";
import { validMediaPath, type UploadedFilm } from "@/components/home/homeFields";
import { uploadImage } from "../utils";

type Props = { sources: string[]; onCancel: () => void; onAdd: (film: UploadedFilm) => void };

export default function FilmForm({ sources, onCancel, onAdd }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [source, setSource] = useState("");
  const [poster, setPoster] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, notify] = useState("");

  useEffect(() => { dialog.current?.showModal(); }, []);

  async function upload(file: File, video: boolean) {
    if (video ? file.type !== "video/mp4" : !/^image\/(jpeg|png|webp|gif|avif)$/.test(file.type)) {
      notify(video ? "Chọn tệp MP4." : "Chọn ảnh JPG, PNG, WebP, GIF hoặc AVIF.");
      return;
    }
    notify("");
    try {
      const url = await uploadImage(file, video ? "guides/videos" : "guides/main", setBusy);
      if (video) setSource(url);
      else setPoster(url);
    } catch {
      notify("Chưa tải được tệp. Bạn có thể dán đường dẫn HTTPS.");
    }
  }

  return (
    <dialog ref={dialog} className="video-dialog video-form studio-panel" aria-labelledby="add-film"
      onCancel={event => { event.preventDefault(); if (!busy) onCancel(); }}>
      <form onSubmit={event => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const title = String(form.get("title")).trim();
        const body = String(form.get("body")).trim();
        if (!title) return notify("Nhập tên video.");
        if (!validMediaPath(source.trim()) || (poster.trim() && !validMediaPath(poster.trim())))
          return notify("Dùng đường dẫn HTTPS hoặc đường dẫn trên web bắt đầu bằng /.");
        if (sources.includes(source.trim())) return notify("Video này đã có trong danh sách.");
        onAdd({id: "video-" + crypto.randomUUID(), title, body, source: source.trim(), poster: poster.trim()});
      }}>
        <div className="video-dialog-head">
          <h2 id="add-film">Thêm video</h2>
          <button type="button" disabled={busy} aria-label="Đóng" onClick={onCancel}><X/></button>
        </div>
        <fieldset disabled={busy}>
          <label className="editor-label">Tên video<input required name="title" maxLength={90}/></label>
          <label className="editor-label">Mô tả (tùy chọn)<textarea name="body" rows={2} maxLength={650}/></label>
          {[true, false].map(video => (
            <div className="video-input" key={String(video)}>
              <label className="editor-label">{video ? "Video MP4" : "Ảnh bìa (tùy chọn)"}
                <input value={video ? source : poster} onChange={e => (video ? setSource : setPoster)(e.target.value)}
                  required={video} maxLength={4096} placeholder={video ? "/videos/ten-video.mp4" : "https://…"}/>
              </label>
              <label className="btn-ghost"><Upload size={16}/> Tải lên
                <input className="sr-only" type="file" accept={video ? "video/mp4" : "image/*"} onChange={e => {
                  const file = e.target.files?.[0];
                  if (file) upload(file, video);
                  e.target.value = "";
                }}/>
              </label>
            </div>
          ))}
          <p role="status">{busy ? "Đang tải tệp…" : error}</p>
          <button className="btn-fantasy-gold"><Plus size={17}/> Thêm vào danh sách</button>
        </fieldset>
      </form>
    </dialog>
  );
}
