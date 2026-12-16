"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState, type FormEvent } from "react";
import { doc, getDoc } from "firebase/firestore";
import { ArrowDown, ArrowUp, ArrowUpRight, CalendarDays, CheckCircle, Eye, FileText, Grid2X2, ListOrdered, MessageCircleQuestion, Plus, ScrollText, Send, Trash2, Upload, X } from "lucide-react";
import { auth, db } from "@/firebase";
import { guideCover, UPDATE_COVER } from "@/components/updates/cover";
import { layouts, updateLayout, type UpdateLayout } from "@/components/updates/layouts";
import GuideContent from "@/app/guides/[id]/components/GuideContent";
import HeroSection from "@/app/guides/[id]/components/HeroSection";
import ImageModal from "@/app/guides/[id]/components/ImageModal";
import { saveGuide } from "../services";
import { handleFileChange } from "../utils";
import type { Section } from "../types";

const icons = { quick: FileText, patch: ScrollText, timeline: CalendarDays, steps: ListOrdered, cards: Grid2X2, faq: MessageCircleQuestion };
const covers = [UPDATE_COVER, ...["citadel", "company", "mage", "kingdom"].map(name=>"/images/art/"+name+".webp")];
type Draft = Parameters<typeof saveGuide>[0] & { layout: UpdateLayout };
const initial: Draft = {
  title: "", description: "", content: "", category: "Cập nhật", game: "Top Heroes",
  image: covers[0], sections: [], mainContentImages: [], pinned: false, layout: "quick",
};
const newSection = (): Section => ({ id: crypto.randomUUID(), title: "", content: "", images: [], subSections: [] });
const validImage = (value: string) => !value || /^\/(?!\/)[^\s\\]+$/.test(value) || /^https:\/\/[^\s\\]+$/i.test(value);

function Editor({ id }: { id: string }) {
  const [draft, setDraft] = useState(initial);
  const [loading, setLoading] = useState(!!id);
  const [dirty, setDirty] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [published, setPublished] = useState("");
  const [zoom, setZoom] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const preview = useRef<HTMLDialogElement>(null);
  const busy = saving || uploading;
  const { layout, sections } = draft;
  const template = layouts[layout];

  useEffect(() => {
    if (!id) return;
    let active = true;
    if (id.includes("/")) { setError("Đường dẫn bài viết không hợp lệ."); return; }
    getDoc(doc(db,"guides",id)).then(snapshot => {
      if (!active) return;
      const saved = snapshot.data();
      const layout = saved && updateLayout(saved);
      if (!saved || !layout) throw Error();
      setDraft({ ...initial, ...saved, image: guideCover(saved), layout });
      setLoading(false);
    }).catch(()=>{ if(active) setError("Không mở được cập nhật. Hãy kiểm tra lại bài trong danh sách."); });
    return () => { active = false; };
  }, [id]);

  useEffect(() => {
    if (!dirty) return;
    function warn(e: BeforeUnloadEvent) { e.preventDefault(); e.returnValue = true; }
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  function change(patch: Partial<Draft>) {
    setDraft(prev=>({ ...prev, ...patch }));
    setDirty(true);
    setError("");
  }

  function update(i: number, patch: Partial<Section>) {
    change({sections: sections.map((section,j)=>i===j ? {...section,...patch} : section)});
  }

  function move(i: number, delta: number) {
    const next = [...sections];
    next.splice(i+delta,0,...next.splice(i,1));
    change({sections:next});
  }

  function imageField(value: string, set: (url: string)=>void, label: string) {
    return <div className="editor-media">
      <input type="text" aria-label={label} value={value} placeholder="https://… hoặc /images/…"
        aria-invalid={!validImage(value)} onChange={e=>set(e.target.value.trim())}/>
      <label className="btn-ghost cursor-pointer"><Upload size={16}/>Tải ảnh
        <input type="file" className="sr-only" accept="image/*" onChange={e=>{
          handleFileChange(e,set,"guides/main",setUploading);
          e.target.value="";
        }}/>
      </label>
    </div>;
  }

  const filled = sections.filter(s=>s.title.trim() || s.content.trim() || s.label?.trim() || s.images?.[0]);
  const article = { ...draft, title:draft.title.trim(), image:draft.image || covers[0], sections:filled, category:draft.category.trim() || "Cập nhật" };
  function validate() {
    if (!draft.title.trim()) return "Nhập tiêu đề bài cập nhật.";
    if (!draft.content.trim() && !filled.length) return "Nhập nội dung hoặc thêm ít nhất một mục.";
    if (!validImage(draft.image) || filled.some(s=>s.images?.some(url=>!validImage(url))))
      return "Dùng đường dẫn HTTPS hoặc đường dẫn ảnh trên website.";
    if (filled.some(s=>!s.title.trim() || (!s.content.trim() && !s.images?.[0])))
      return "Mỗi mục cần tiêu đề và nội dung hoặc ảnh. Bạn có thể bỏ trống toàn bộ mục chưa dùng.";
    return "";
  }

  async function publish(e: FormEvent) {
    e.preventDefault();
    if (busy || published) return;
    const issue = validate();
    if (issue) return setError(issue);
    setError("");
    setSaving(true);
    try {
      if (!auth.currentUser) throw Error();
      const saved = await saveGuide(article,id || undefined);
      setPublished(saved);
      setDirty(false);
    } catch {
      setError("Chưa lưu được bài. Kiểm tra kết nối và quyền đăng bài rồi thử lại.");
    } finally { setSaving(false); }
  }

  if (loading) return <div className="studio-page">{error || "Đang tải bài…"} <Link href="/admin" className="btn-ghost">Về bài viết</Link></div>;
  if (published) return <div className="studio-page narrow">
    <div className="studio-panel studio-fields">
      <CheckCircle className="text-emerald-300"/><h1 role="status">{id ? "Đã lưu thay đổi" : "Đã đăng lên web"}</h1>
      <p>{article.title}</p>
      <div className="editor-actions">
        <button className="btn-ghost" onClick={()=>{
          if(id) window.location.assign("/admin/update");
          else {setDraft(initial);setPublished("");}
        }}>Viết bài khác</button>
        <Link className="btn-ghost" href="/admin">Danh sách bài</Link>
        <Link className="btn-fantasy-gold" href={"/guides/"+published}>Xem bài <ArrowUpRight size={16}/></Link>
      </div>
    </div>
  </div>;

  return <div className="studio-page">
    <div className="studio-heading">
      <div><div className="studio-label">Cập nhật mới</div><h1>{id ? "Sửa bài cập nhật" : "Đăng cập nhật"}</h1></div>
      <div><Link href="/admin" className="btn-ghost">Danh sách bài</Link></div>
    </div>
    <form onSubmit={publish} aria-busy={busy}>
      <fieldset disabled={busy} className="min-w-0">
        <div className="layout-options" role="group" aria-label="Bố cục bài viết">
          {(Object.keys(layouts) as UpdateLayout[]).map(key=>{
            const Icon = icons[key];
            return <button type="button" key={key} aria-pressed={key===layout}
              onClick={()=>change({layout:key, sections: key!=="quick" && !sections.length ? [newSection()] : sections})}>
              <Icon size={22}/>{layouts[key].title}
            </button>;
          })}
        </div>
        <div className="update-grid">
          <div className="studio-panel studio-fields">
            <h2>Nội dung bài viết</h2>
            <label className="editor-label">Tiêu đề *
              <input required value={draft.title} placeholder="Tên bài cập nhật" onChange={e=>change({title:e.target.value})}/>
            </label>
            <label className="editor-label">{layout==="quick" ? "Nội dung" : "Lời mở đầu"}
              <textarea rows={layout==="quick"?8:3} value={draft.content} placeholder="Nhập hoặc dán nội dung…" onChange={e=>change({content:e.target.value})}/>
            </label>
            {sections.map((section,i)=><div className="editor-block" key={section.id}>
              <div className="block-tools"><strong>{template.item} {i+1}</strong>
                <button type="button" aria-label="Đưa lên" disabled={!i} onClick={()=>move(i,-1)}><ArrowUp size={17}/></button>
                <button type="button" aria-label="Đưa xuống" disabled={i===sections.length-1} onClick={()=>move(i,1)}><ArrowDown size={17}/></button>
                <button type="button" aria-label="Bỏ mục" onClick={()=>{
                  if (!filled.includes(section) || confirm("Bỏ mục này khỏi bài viết?")) change({sections:sections.filter((_,j)=>j!==i)});
                }}><Trash2 size={16}/></button>
              </div>
              {(layout==="patch" || layout==="timeline") && <label className="editor-label">{layout==="timeline"?"Thời gian":"Nhãn thay đổi"}
                <input value={section.label ?? ""} placeholder={layout==="timeline"?"20:00 ngày 15/12":"Mới, Cân bằng, Sửa lỗi…"} onChange={e=>update(i,{label:e.target.value})}/>
              </label>}
              <label className="editor-label">{template.hint}<input value={section.title} onChange={e=>update(i,{title:e.target.value})}/></label>
              <label className="editor-label">{layout==="faq"?"Câu trả lời":"Nội dung mục"}
                <textarea rows={3} value={section.content} onChange={e=>update(i,{content:e.target.value})}/>
              </label>
              <details className="mt-3 text-sm"><summary className="cursor-pointer text-gold-bright">Ảnh minh họa {section.images?.[0]?"· 1":""}</summary>
                {imageField(section.images?.[0] || "",image=>update(i,{images:image?[image]:[]}),"Ảnh minh họa")}
              </details>
            </div>)}
            <button type="button" className="btn-ghost mt-5" onClick={()=>change({sections:[...sections,newSection()]})}><Plus size={16}/>Thêm {template.item.toLowerCase()}</button>
          </div>
          <aside className="studio-panel studio-fields">
            <h2>Ảnh bìa</h2>
            <div className="cover-options">{covers.map((url,i)=><button key={url} type="button" aria-pressed={draft.image===url} aria-label={"Ảnh bìa "+(i+1)} onClick={()=>change({image:url})} style={{backgroundImage:"url("+url+")"}}/>)}</div>
            {imageField(draft.image,image=>change({image}),"Đường dẫn ảnh bìa")}
            <label className="editor-label">Danh mục<input value={draft.category} onChange={e=>change({category:e.target.value})}/></label>
            <label className="editor-label">Tóm tắt<textarea rows={3} value={draft.description} onChange={e=>change({description:e.target.value})} placeholder="Không bắt buộc"/></label>
            <p>Bài mới sẽ hiện trong Cập nhật mới trên trang chủ.</p>
            {error && <div className="mt-4 text-sm text-red-300" role="alert">{error}</div>}
            <div className="editor-actions">
              <button type="button" className="btn-ghost" onClick={()=>{
                const issue=validate();
                if (issue) return setError(issue);
                setShowPreview(true);
                preview.current?.showModal();
              }}><Eye size={16}/>Xem trước</button>
              <button type="submit" className="btn-fantasy-gold"><Send size={16}/>{saving?"Đang lưu…":uploading?"Đang tải…":id?"Lưu thay đổi":"Đăng lên web"}</button>
            </div>
          </aside>
        </div>
      </fieldset>
    </form>
    <dialog ref={preview} className="update-preview" onClose={()=>{setShowPreview(false);setZoom(null);}} aria-label="Xem trước bài viết"
      onCancel={e=>{if(zoom){e.preventDefault();setZoom(null);}}}>
      <button type="button" className="btn-ghost sticky top-2 z-20 float-right mr-3" onClick={()=>preview.current?.close()}><X size={16}/>Đóng</button>
      {showPreview && <>
      <HeroSection guide={{...article,id}}/>
      <div className="mx-auto max-w-4xl p-4 sm:p-8"><GuideContent guide={{...article,id}} onImageClick={setZoom}/></div>
      <ImageModal imageUrl={zoom} onClose={()=>setZoom(null)}/>
      </>}
    </dialog>
  </div>;
}

export default function UpdatePage() {
  return <Suspense><UpdateRoute/></Suspense>;
}

function UpdateRoute() {
  const id = useSearchParams().get("edit") || "";
  return <Editor key={id} id={id}/>;
}
