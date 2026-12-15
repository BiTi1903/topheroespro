import { useState } from "react";
import Link from "next/link";
import { Pencil, Trash2, Pin, Search } from "lucide-react";
import { normalizeSearch } from "@/lib/search";
import { Guide } from "../types";

export default function GuideTable({guides,onEdit,onDelete}: {
  guides: Guide[]; onEdit:(guide:Guide)=>void; onDelete:(id:string)=>void;
}) {
  const [text, search] = useState("");
  const [category, select] = useState("");
  const list = guides.filter(g => (!category || g.category===category) &&
    normalizeSearch(g.title+" "+g.description).includes(normalizeSearch(text)));
  return <div className="studio-panel">
    <div className="studio-filters">
      <label><Search size={18}/><input aria-label="Tìm bài viết" type="search" value={text} onChange={e=>search(e.target.value)} placeholder="Tìm bài viết…"/></label>
      <select aria-label="Lọc danh mục" value={category} onChange={e=>select(e.target.value)}>
        <option value="">Tất cả danh mục</option>
        {Array.from(new Set(guides.map(g=>g.category).filter(Boolean))).map(x=><option key={x}>{x}</option>)}
      </select>
      <small>{list.length} bài</small>
    </div>
    {list.map(g=><div key={g.id} className="post-row">
      <Link href={'/guides/'+g.id}>
        {g.pinned && <Pin size={14}/>} {g.title}
        <small>{g.game} · {g.createdAt?.toDate().toLocaleDateString("vi-VN")}</small>
      </Link>
      <span>{g.category || "Chưa phân loại"}</span>
      <div>
        <button title="Sửa" aria-label={"Sửa "+g.title} onClick={()=>onEdit(g)}><Pencil size={17}/></button>
        <button title="Xóa" aria-label={"Xóa "+g.title} onClick={()=>{if(confirm("Xóa bài “"+g.title+"”?"))onDelete(g.id);}}><Trash2 size={17}/></button>
      </div>
    </div>)}
    {!list.length && <p className="p-10 text-center text-ink-soft">Không có bài viết phù hợp.</p>}
  </div>;
}
