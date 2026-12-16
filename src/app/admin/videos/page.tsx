"use client";

import { useEffect, useRef, useState } from "react";
import { doc, runTransaction, serverTimestamp } from "firebase/firestore";
import { Reorder, useDragControls } from "framer-motion";
import { ArrowDown, ArrowUp, GripVertical, Play, Plus, RotateCcw, Save, Trash2, X } from "lucide-react";
import { db } from "@/firebase";
import { usePublishedHome } from "@/components/home/homeContent";
import { entryId, resolveHome, type PlaylistEntry, type UploadedFilm } from "@/components/home/homeFields";
import { useFilmCatalog, type FilmInfo } from "@/components/home/filmCatalog";
import FilmForm from "./FilmForm";
import "./videos.css";

type Draft = { base: PlaylistEntry[]; next: PlaylistEntry[] };

export default function VideoAdmin() {
  const { home, state, reload } = usePublishedHome();
  const { catalog, describe } = useFilmCatalog(true, home);
  const [draft, setDraft] = useState<Draft>();
  const [preview, setPreview] = useState<FilmInfo>();
  const [adding, setAdding] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, notify] = useState("");
  const player = useRef<HTMLDialogElement>(null);
  const entries = draft?.next ?? home.playlist;
  const locked = busy || state !== "ready";
  const removed = catalog.filter(film => !entries.includes(film.id));

  useEffect(() => {
    if (!draft && !adding) return;
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = true; };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [draft, adding]);

  function change(next: PlaylistEntry[]) {
    if (locked) return;
    notify("");
    setDraft(current => {
      const base = current?.base ?? home.playlist;
      return JSON.stringify(next) === JSON.stringify(base) ? undefined : {base, next};
    });
  }

  function move(from: number, to: number) {
    if (to < 0 || to >= entries.length) return;
    const next = [...entries];
    next.splice(to, 0, ...next.splice(from, 1));
    change(next);
  }

  function remove(index: number) {
    const film = describe(entries[index]);
    if (confirm('Xóa “' + film.title + '” khỏi trang chủ và rạp phim? Tệp MP4 vẫn được giữ.')) {
      change(entries.filter((_, i) => i !== index));
    }
  }

  function add(video: UploadedFilm) {
    change([...entries, video]);
    setAdding(false);
  }

  async function publish() {
    if (!draft || locked) return;
    setBusy(true);
    notify("");
    try {
      const ref = doc(db, "categories", "home-content");
      await runTransaction(db, async tx => {
        const existing = await tx.get(ref);
        const published = resolveHome(existing.data()).playlist;
        if (JSON.stringify(published) !== JSON.stringify(draft.base)) throw new Error("conflict");
        // Leave any edits to the homepage copy and slide order untouched.
        tx.set(ref, {playlist: draft.next, playlistVersion: home.playlistVersion, updatedAt: serverTimestamp()}, {merge: true});
      });
      setDraft(undefined);
      notify("Đã cập nhật trang chủ và rạp phim.");
    } catch (error) {
      notify(error instanceof Error && error.message === "conflict"
        ? "Danh sách vừa được sửa ở nơi khác. Hãy hủy thay đổi để xem bản mới nhất."
        : "Chưa lưu được danh sách. Hãy kiểm tra kết nối và quyền quản trị.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="studio-page video-admin">
      <div className="studio-publish">
        <div className="studio-heading">
          <div>
            <div className="studio-label">Trang chủ và rạp phim</div>
            <h1>Quản lý video</h1>
          </div>
          <div>
            <button className="btn-ghost" disabled={locked} onClick={() => setAdding(true)}>
              <Plus size={17}/> Thêm video
            </button>
            <button className="btn-fantasy-gold" disabled={!draft || locked} onClick={publish}>
              <Save size={17}/> {busy ? "Đang lưu…" : "Lưu lên web"}
            </button>
          </div>
        </div>
        <div className="studio-status" role="status">
          {state === "error" ? <>Chưa kết nối được Firebase. <button onClick={reload}>Thử lại</button></> :
            state === "loading" ? "Đang tải video…" :
            message || (draft ? "Có thay đổi chưa lưu." : "Kéo để sắp xếp. Trang chủ phát video đầu danh sách.")}
          {draft && !busy && <button onClick={() => { setDraft(undefined); notify(""); }}>Hủy thay đổi</button>}
        </div>
      </div>

      {state === "ready" && <>
        <Reorder.Group axis="y" as="ol" aria-label="Danh sách video" className="video-queue" values={entries} onReorder={change}>
          {entries.map((entry, i) => (
            <FilmRow key={entryId(entry)} entry={entry} film={describe(entry)} index={i}
              locked={locked} last={i === entries.length-1}
              onMove={delta => move(i, i + delta)} onRemove={() => remove(i)}
              onPreview={() => { setPreview(describe(entry)); player.current?.showModal(); }} />
          ))}
        </Reorder.Group>
        {!entries.length && <p className="video-empty studio-panel">Danh sách trống. Thêm video hoặc khôi phục một phim bên dưới.</p>}
        {!!removed.length && <div className="video-restore studio-panel">
          <h2>Phim có sẵn đã gỡ</h2>
          {removed.map(film => (
            <button key={film.id} disabled={locked} onClick={() => change([...entries, film.id])}>
              <RotateCcw size={16}/> Khôi phục {film.title}
            </button>
          ))}
        </div>}
      </>}

      <dialog className="video-dialog" aria-label="Xem thử video" ref={player} onClose={() => setPreview(undefined)}>
        {preview && <>
          <div className="video-dialog-head">
            <h2>{preview.title}</h2>
            <button aria-label="Đóng" onClick={() => player.current?.close()}><X/></button>
          </div>
          <video controls playsInline autoPlay src={preview.source} poster={preview.poster} />
        </>}
      </dialog>
      {adding && <FilmForm sources={entries.map(item => describe(item).source)} onCancel={() => setAdding(false)} onAdd={add} />}
    </div>
  );
}

type RowProps = {
  film: FilmInfo;
  entry: PlaylistEntry;
  index: number;
  last: boolean;
  locked: boolean;
  onMove: (delta: number) => void;
  onRemove: () => void;
  onPreview: () => void;
};

function FilmRow({film, entry, index, last, locked, onMove, onRemove, onPreview}: RowProps) {
  const controls = useDragControls();
  return (
    <Reorder.Item value={entry} className="video-row" dragListener={false} dragControls={controls}
      dragMomentum={false} layout="position" whileDrag={{scale: 1.012, borderColor: "#ffda8f"}}>
      <span className="video-grip" title="Kéo để sắp xếp" aria-hidden
        onPointerDown={event => { if (!locked) controls.start(event); }}>
        <GripVertical size={21}/>
        {String(index+1).padStart(2,"0")}
      </span>
      <button className="video-open" onClick={onPreview} aria-label={"Xem thử " + film.title}>
        <span className="video-thumb" style={{backgroundImage: "url(" + JSON.stringify(film.thumbnail) + ")"}}>
          <Play size={14} fill="currentColor" />
        </span>
        <span className="video-copy">
          <strong>{film.title}</strong>
          <span>{index === 0 && <b>Mặc định</b>}{[film.duration, film.format].filter(Boolean).join(" · ")}</span>
        </span>
      </button>
      <div className="video-actions">
        <button disabled={locked || !index} onClick={() => onMove(-1)} title="Đưa lên" aria-label={"Đưa lên " + film.title}><ArrowUp size={17}/></button>
        <button disabled={locked || last} onClick={() => onMove(1)} title="Đưa xuống" aria-label={"Đưa xuống " + film.title}><ArrowDown size={17}/></button>
        <button disabled={locked} onClick={onRemove} title="Xóa video" aria-label={"Xóa " + film.title}><Trash2 size={17}/></button>
      </div>
    </Reorder.Item>
  );
}
