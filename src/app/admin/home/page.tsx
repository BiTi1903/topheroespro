"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { doc, runTransaction, serverTimestamp } from "firebase/firestore";
import { ArrowDown, ArrowUp, Eye, Save, Upload, X } from "lucide-react";
import { db } from "@/firebase";
import { fields, groups, keyFor, resolveHome, valid, type Home, type Field } from "@/components/home/homeFields";
import { usePublishedHome } from "@/components/home/homeContent";
import { uploadImage } from "../utils";

export default function HomeEditor() {
  const {home,state,reload}=usePublishedHome();
  const [draft,edit]=useState<{base:Home; next:Home}>();
  const [selected,select]=useState("trang-chu");
  const [lang,language]=useState<"vi"|"en">("vi");
  const [busy,setBusy]=useState(false);
  const [message,notify]=useState("");
  const [preview,show]=useState(false);
  const formPanel=useRef<HTMLDivElement>(null);
  const dialog=useRef<HTMLDialogElement>(null);
  const data=draft?.next ?? home;
  const group=groups.find(g=>g.id===selected)!;
  const invalid=fields.find(f=>(["vi","en"] as const).some(l=>{
    const v=data.values[keyFor(f,l)];
    return v!==undefined && !valid(f,v);
  }));
  useEffect(()=>{
    if(!draft && !busy)return;
    const warn=(e:BeforeUnloadEvent)=>{e.preventDefault();e.returnValue=true;};
    window.addEventListener("beforeunload",warn);
    return ()=>window.removeEventListener("beforeunload",warn);
  },[draft,busy]);

  function change(next:Home) {
    notify("");
    edit({base:draft?.base ?? home,next});
  }
  function update(f:Field,value:string) {
    const key=keyFor(f,lang);
    const values={...data.values};
    if(value===f[lang]) delete values[key];
    else values[key]=value;
    change({...data,values});
  }
  function move(index:number,delta:number) {
    const order=[...data.order];
    order.splice(index+delta,0,...order.splice(index,1));
    change({...data,order});
  }
  async function upload(f:Field,file:File) {
    const video=f.kind==="video";
    if(video ? file.type!=="video/mp4" : !/^image\/(jpeg|png|webp|gif|avif)$/.test(file.type)){
      notify(video?"Chọn video MP4.":"Chọn ảnh JPG, PNG, WebP, GIF hoặc AVIF.");return;
    }
    setBusy(true);
    try { update(f,await uploadImage(file,video?"guides/videos":"guides/main",setBusy)); }
    catch {notify("Tải tệp chưa thành công. Bạn có thể dùng đường dẫn HTTPS.");}
    finally {setBusy(false);}
  }
  function openPreview() {
    try {
      sessionStorage.setItem("home-preview-lang",lang);
      sessionStorage.setItem("home-preview",JSON.stringify(resolveHome(data)));
      show(true);
      dialog.current?.showModal();
    } catch {notify("Không thể mở bản xem trước. Kiểm tra quyền lưu trữ của trình duyệt.");}
  }
  async function publish() {
    if(!draft || invalid || busy || state!=="ready")return;
    setBusy(true);
    notify("");
    const ref=doc(db,"categories","home-content");
    try {
      await runTransaction(db,async tx=>{
        const existing=await tx.get(ref);
        if(JSON.stringify(resolveHome(existing.data()))!==JSON.stringify(draft.base))throw new Error("conflict");
        tx.set(ref,{...resolveHome(data),updatedAt:serverTimestamp()});
      });
      edit(undefined);
      notify("Đã cập nhật trang chủ.");
    } catch(e) {
      notify(e instanceof Error && e.message==="conflict"?"Trang chủ vừa được sửa ở nơi khác. Sao chép nội dung cần giữ rồi tải lại trang.":"Chưa lưu được. Kiểm tra kết nối và quyền ghi Firebase.");
    } finally {setBusy(false);}
  }
  return <div className="studio-page">
    <div className="studio-publish">
    <div className="studio-heading">
      <div><div className="studio-label">Nội dung website</div><h1>Trang chủ</h1></div>
      <div>
        <button className="btn-ghost" disabled={busy||!!invalid} onClick={openPreview}><Eye size={17}/> Xem trước</button>
        <button className="btn-fantasy-gold" disabled={!draft||busy||!!invalid||state!=="ready"} onClick={publish}><Save size={17}/> {busy?"Đang xử lý…":"Lưu lên web"}</button>
      </div>
    </div>
    <div className="studio-status" role="status">
      {state==="error"?<>Chưa kết nối được Firebase. <button onClick={reload}>Thử lại</button></>:
        state==="loading"?"Đang tải nội dung…":invalid?"Kiểm tra trường “"+invalid.label+"”. Nhập nội dung hoặc đường dẫn hợp lệ.":message || (draft?"Có thay đổi chưa lưu.":"Chọn một slide để chỉnh sửa. Dùng mũi tên để đổi thứ tự.")}
      {draft&&!busy && <button onClick={()=>{if(confirm("Bỏ toàn bộ thay đổi chưa lưu?")){edit(undefined);notify("");}}}>Hủy thay đổi</button>}
    </div>
    </div>
    <div className="studio-grid">
      <aside className="studio-panel">
        {data.order.map((id,i)=>{
          const item=groups.find(g=>g.id===id)!;
          return <div key={id} className="studio-item" data-selected={id===selected}>
            <button onClick={()=>{
              select(id);
              formPanel.current?.scrollIntoView({block:"start"});
            }} aria-pressed={id===selected}><small>0{i+1}</small>{item.name}</button>
            {[-1,1].map(delta=><button key={delta} disabled={state!=="ready"||busy||!data.order[i+delta]} aria-label={(delta===1?"Hạ ":"Nâng ")+item.name} onClick={()=>move(i,delta)}>
              {delta===1?<ArrowDown size={16}/>:<ArrowUp size={16}/>}
            </button>)}
          </div>;
        })}
      </aside>
      <div ref={formPanel} className="studio-panel studio-fields">
        <div className="studio-heading"><h2>{group.name}</h2>
          <select aria-label="Ngôn ngữ nội dung" value={lang} disabled={busy} onChange={e=>language(e.target.value==="vi"?"vi":"en")}>
            <option value="vi">Tiếng Việt</option><option value="en">English</option>
          </select>
        </div>
        {selected==="news" && <Link href="/admin/update">Đăng bài mới cho mục này ↗</Link>}
        {selected==="gioi-thieu" && <>
          <Link href="/admin/videos">Sắp xếp, thêm hoặc xóa video trong rạp chiếu →</Link>
          <p>Tiêu đề, mô tả, ảnh bìa, tệp MP4 và liên kết bên dưới áp dụng cho phim Đại Chiến Vũ Trụ trên trang chủ.</p>
        </>}
        <fieldset disabled={busy || state!=="ready"}>
          {group.fields.map(f=>{
            const value=data.values[keyFor(f,lang)]??f[lang];
            const media=f.kind==="image"||f.kind==="video";
            const props={id:f.key,value,onChange:(e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>)=>update(f,e.target.value),"aria-invalid":!valid(f,value)};
            return <div key={f.key} className="studio-field">
              <label htmlFor={f.key}>{f.label}</label>
              {f.kind==="body"?<textarea rows={3} maxLength={650} {...props}/>:<input maxLength={f.kind==="text"?90:4096} {...props}/>}
              {media&&<div className="studio-media">
                {valid(f,value)&&(f.kind==="image"?
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={value} alt="" loading="lazy"/>:<video src={value} preload="none" controls playsInline/>)}
                <label className="btn-ghost"><Upload size={15}/>Tải tệp lên
                  <input type="file" className="sr-only" accept={f.kind==="image"?"image/*":"video/mp4"} onChange={e=>{
                    const file=e.target.files?.[0]; if(file) upload(f,file); e.target.value="";
                  }}/>
                </label>
              </div>}
            </div>;
          })}
          <button className="text-sm text-gold" onClick={()=>{
            if(!confirm("Khôi phục nội dung mặc định của slide này cho cả hai ngôn ngữ?"))return;
            const values={...data.values};
            group.fields.forEach(f=>{delete values[f.key];delete values[f.key+"_en"];});
            change({...data,values});
          }}>Khôi phục slide mặc định</button>
        </fieldset>
      </div>
    </div>
    <dialog className="studio-preview" ref={dialog} onClose={()=>{show(false);sessionStorage.removeItem("home-preview");sessionStorage.removeItem("home-preview-lang");}}>
      <button onClick={()=>dialog.current?.close()}><X size={18}/> Đóng xem trước</button>
      {preview&&<iframe title="Xem trước trang chủ" src={"/?home-preview#"+selected}/>}
    </dialog>
  </div>;
}
