"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

import { ArrowUpRight, CheckCircle, Send } from "lucide-react";
import { auth } from "@/firebase";

import { saveGuide } from "../services";

export default function UpdateEditor() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [published, setPublished] = useState<string | null>(null);

  async function publish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving || !title.trim() || !content.trim()) return;
    setError("");
    setSaving(true);
    try {
      if (!auth.currentUser) throw new Error("Session changed");
      const id = await saveGuide({
        title, content, description: "", category: "Cập nhật", game: "Top Heroes",
        image: "/images/art/citadel.webp", sections: [], mainContentImages: [], pinned: false,
      });
      setPublished(id);
      setTitle("");
      setContent("");
    } catch {
      setError("Chưa đăng được bài. Hãy kiểm tra kết nối và quyền đăng bài rồi thử lại.");
    } finally {
      setSaving(false);
    }
  }

  const field = "mt-2 block w-full rounded-xl border border-white/15 bg-night px-4 py-3 text-base font-normal leading-7 text-white placeholder:text-slate-500 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20";
  return (
    <div className="studio-page narrow">
      <h1 className="mt-5 text-3xl text-[#fff0ce] sm:text-4xl">Đăng cập nhật</h1>
      <p className="mt-3 text-sm leading-6 text-ink-soft">Bài sẽ hiện ngay trong mục <Link className="text-gold-bright underline" href="/#news">Cẩm nang mới nhất</Link> trên trang chủ.</p>
      <form className="card mt-6 space-y-6 p-5 sm:p-8" onSubmit={publish} aria-busy={saving}>
        <label className="block text-sm font-semibold">
          Tiêu đề
          <input className={field} required disabled={saving} value={title} placeholder="Ví dụ: Cập nhật mùa giải mới"
            onChange={e => { setTitle(e.target.value); setPublished(null); }} />
        </label>
        <label className="block text-sm font-semibold">
          Nội dung
          <textarea className={field + " min-h-48 resize-y"} required disabled={saving} rows={9} value={content}
            placeholder="Nhập hoặc dán nội dung cập nhật…" onChange={e => { setContent(e.target.value); setPublished(null); }} />
        </label>
        {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
        {published ? (
          <div role="status" className="flex flex-wrap items-center gap-4 text-sm">
            <span className="flex items-center gap-2 text-emerald-300"><CheckCircle size={18} /> Đã đăng lên web</span>
            <Link className="inline-flex items-center gap-1 text-gold-bright" href={`/guides/${published}`}>Xem bài <ArrowUpRight size={16} /></Link>
            <button type="button" className="btn-ghost sm:ml-auto" onClick={() => setPublished(null)}>Viết bài khác</button>
          </div>
        ) : (
          <div className="flex justify-end">
            <button type="submit" disabled={saving || !title.trim() || !content.trim()} className="btn-fantasy-gold w-full disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto">
              <Send size={17} /> {saving ? "Đang đăng…" : "Đăng lên web"}
            </button>
          </div>
        )}
      </form>
    </div>
  );
}
