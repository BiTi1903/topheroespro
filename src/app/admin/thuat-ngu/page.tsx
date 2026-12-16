"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { runTransaction, serverTimestamp } from "firebase/firestore";
import { ArrowUpRight, Languages, Plus, Save, Search, Swords, Trash2, X } from "lucide-react";
import { db } from "@/firebase";
import { glossaryRef, useGlossary, type Book, type Entry, type Pair } from "@/lib/glossary";
import { normalizeSearch } from "@/lib/search";

const blank = { vi: "", en: "" };
const clean = (pair: Pair) => ({ vi: pair.vi.trim(), en: pair.en.trim() });

export default function GlossaryEditor() {
  const { data, state, reload } = useGlossary();
  const [book, setBook] = useState<Book>("combat");
  const [index, select] = useState(0);
  const [draft, edit] = useState<{ row: Entry; revision: number }>();
  const [query, search] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, notify] = useState("");
  const combat = book === "combat";
  const entries = data[book];
  const row = draft?.row ?? entries[index];
  const results = entries.map((item, i) => ({ item, i })).filter(({ item }) =>
    [item, ...item.meanings].some(pair => normalizeSearch(pair.vi + " " + pair.en).includes(normalizeSearch(query))));
  const conflict = draft && draft.revision !== data.revision;

  useEffect(() => {
    if (!draft) return;
    function warn(e: BeforeUnloadEvent) { e.preventDefault(); e.returnValue = true; }
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [draft]);

  function choose(next: Book, i: number) {
    if (busy || (draft && !confirm("Bỏ các thay đổi chưa lưu?"))) return;
    if (next !== book) search("");
    setBook(next);
    select(i);
    notify("");
    edit(i === -1 ? { revision: data.revision, row: { ...blank, meanings: next === "combat" ? [blank] : [] } } : undefined);
  }

  function change(patch: Partial<Entry>) {
    notify("");
    edit({ revision: draft?.revision ?? data.revision, row: { ...row, ...patch } });
  }

  async function publish(remove = false) {
    if (busy || state !== "ready" || conflict || !row) return;
    const next = entries.slice();
    if (remove) {
      if (index < 0 || !confirm("Xóa “" + entries[index].vi + "” khỏi trang Thuật ngữ?")) return;
      next.splice(index, 1);
    } else {
      const entry = { ...clean(row), meanings: row.meanings.map(clean) };
      if (!entry.vi || (!combat && !entry.en) || entry.meanings.some(m => !m.vi))
        return notify("Điền đủ các trường bắt buộc trước khi lưu.");
      if (new Set(entry.meanings.map(m=>m.vi)).size !== entry.meanings.length)
        return notify("Có hai nghĩa giống nhau. Hãy gộp lại trước khi lưu.");
      if (entries.some((e,i) => i !== index && (combat ? e.vi : e.en).toLowerCase() === (combat ? entry.vi : entry.en).toLowerCase()))
        return notify("Tên này đã có trong danh sách. Hãy sửa mục hiện có.");
      if (index < 0) next.push(entry);
      else next[index] = entry;
    }
    setBusy(true);
    try {
      await runTransaction(db, async tx => {
        const current = await tx.get(glossaryRef);
        if ((current.exists() ? current.get("revision") : 0) !== data.revision) throw Error("conflict");
        tx.set(glossaryRef, { combat: data.combat, dictionary: data.dictionary, [book]: next,
          updatedAt: serverTimestamp(), revision: data.revision + 1 });
      });
      select(index < 0 ? next.length - 1 : Math.max(0, Math.min(index, next.length - 1)));
      edit(undefined);
      search("");
      notify(remove ? "Đã xóa thuật ngữ." : "Đã cập nhật trên web.");
    } catch (err) {
      notify(err instanceof Error && err.message === "conflict" ? "Dữ liệu vừa thay đổi. Hãy tải lại danh sách." :
        "Chưa lưu được. Kiểm tra kết nối và quyền chỉnh sửa rồi thử lại.");
    } finally { setBusy(false); }
  }

  return <div className="studio-page">
    <div className="studio-heading">
      <div><div className="studio-label">Thư viện</div><h1>Thuật ngữ</h1></div>
      <div>
        <Link href="/thuat-ngu" target="_blank" className="btn-ghost">Xem trang <ArrowUpRight size={16}/></Link>
        <button className="btn-fantasy-gold" disabled={state !== "ready" || busy} onClick={() => choose(book,-1)}><Plus size={17}/>Thêm thuật ngữ</button>
      </div>
    </div>
    <div className="editor-switch mb-5">
      <button aria-pressed={combat} onClick={() => !combat && choose("combat",0)}><Swords size={16}/>Chiến đấu · {data.combat.length}</button>
      <button aria-pressed={!combat} onClick={() => combat && choose("dictionary",0)}><Languages size={16}/>Anh – Việt · {data.dictionary.length}</button>
    </div>
    {state !== "ready" && <p className="studio-status" role="status">{state === "loading" ? "Đang tải thuật ngữ…" :
      <>Chưa tải được dữ liệu mới nhất. <button onClick={reload}>Thử lại</button></>}</p>}
    <div className="studio-grid">
      <aside className="studio-panel">
        <div className="studio-filters"><label><Search size={17}/><input type="search" value={query} onChange={e=>search(e.target.value)} placeholder="Tìm thuật ngữ…" aria-label="Tìm thuật ngữ"/></label></div>
        <div className="term-list">{results.map(({ item, i }) =>
          <button key={i} aria-pressed={i===index} disabled={busy} onClick={()=>i!==index && choose(book,i)}>
            {combat ? item.vi : item.en}<small>{combat ? item.en : item.vi}</small>
          </button>)}
          {!results.length && <p className="p-4 text-sm text-ink-soft">Không có kết quả.</p>}
        </div>
      </aside>
      <form className="studio-panel studio-fields" onSubmit={e=>{e.preventDefault();publish();}}>
        {row && <fieldset disabled={busy || state !== "ready"}>
          <div className="studio-heading"><h2>{index<0 ? "Thêm thuật ngữ" : "Chỉnh sửa thuật ngữ"}</h2>
            {index>=0 && <button type="button" className="editor-delete" disabled={!!draft} onClick={()=>publish(true)}><Trash2 size={16}/>Xóa</button>}
          </div>
          <div className="editor-pair">
            <label>Tiếng Việt *<input required value={row.vi} onChange={e=>change({vi:e.target.value})}/></label>
            <label>Tiếng Anh{!combat && " *"}<input required={!combat} value={row.en} onChange={e=>change({en:e.target.value})}/></label>
          </div>
          {row.meanings.map((meaning,i)=><div key={i} className="editor-block">
            <div className="flex items-center justify-between"><strong>Ý nghĩa {i+1}</strong>
              {row.meanings.length>1 && <button type="button" aria-label={"Bỏ nghĩa "+(i+1)} onClick={()=>change({meanings:row.meanings.filter((_,j)=>j!==i)})}><X size={18}/></button>}
            </div>
            {(["vi","en"] as const).map(lang=><label className="editor-label" key={lang}>{lang==="vi"?"Tiếng Việt *":"Tiếng Anh"}
              <textarea rows={3} required={lang==="vi"} value={meaning[lang]}
                onChange={e=>change({meanings:row.meanings.map((m,j)=>i===j?{...m,[lang]:e.target.value}:m)})}/>
            </label>)}
          </div>)}
          {combat && <button type="button" className="btn-ghost mt-4" onClick={()=>change({meanings:[...row.meanings,blank]})}><Plus size={16}/>Thêm nghĩa</button>}
          <div className="editor-actions">
            {draft && <button type="button" className="btn-ghost" onClick={()=>{edit(undefined);select(index<0?0:index);notify("");}}>Hủy sửa</button>}
            <button type="submit" className="btn-fantasy-gold" disabled={!draft || conflict}><Save size={16}/>{busy?"Đang lưu…":"Lưu lên web"}</button>
          </div>
        </fieldset>}
        {!row && <p>Chọn một thuật ngữ hoặc thêm mục mới.</p>}
        <p role="status">{conflict ? "Có bản mới trên web. Sao chép phần đang sửa rồi chọn Hủy sửa để lấy bản mới." : message}</p>
      </form>
    </div>
  </div>;
}
