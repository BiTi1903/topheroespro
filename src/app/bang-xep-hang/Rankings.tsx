"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Castle, ChevronLeft, ChevronRight, Crown, Expand, ImagePlus, Images,
  Hourglass, LogIn, LogOut, Star, Trash2, Trophy, Upload, Users, UsersRound } from "lucide-react";
import HeroStage from "@/components/heroes/HeroStage";
import MemberDialog, { CommunityDialog } from "@/components/lineups/MemberDialog";
import { lineupHeroes } from "@/data/lineups";
import { encodeSkins } from "@/data/lineupSkins";
import { boards, MIN_VOTES, RANK_PAGE, IMAGE_LIMIT, PHOTO_LIMIT, type Board, type BoardPage, type Photo,
  type RankedTeam, type Standing } from "@/data/rankings";
import "@/components/lineups/formation.css";
import "@/components/lineups/community.css";
import "./rankings.css";

const messages: Record<string,string> = {
  invalid:"Kiểm tra lại thông tin đã nhập.", password:"Mật khẩu cần từ 6 đến 128 ký tự.",
  taken:"Email hoặc tên đăng nhập đã được sử dụng.", credentials:"Email, tên đăng nhập hoặc mật khẩu không đúng.",
  tooMany:"Vui lòng thử lại sau 10 phút.", login:"Phiên đã hết hạn. Vui lòng đăng nhập lại.",
  missing:"Ảnh này đã được gỡ.", duplicate:"Bạn đã đăng ảnh này rồi.", own:"Bạn không thể tự chấm ảnh của mình.",
  limit:"Bạn đã đăng đủ "+PHOTO_LIMIT+" ảnh. Hãy gỡ một ảnh trước khi đăng thêm.",
  size:"Ảnh quá lớn. Hãy chọn ảnh tối đa 4 MB.", image:"Hãy chọn ảnh tĩnh PNG, JPG hoặc WebP hợp lệ, tối đa 24 megapixel.",
  denied:"Bạn không có quyền thực hiện thao tác này.", unavailable:"Chưa kết nối được với cộng đồng. Vui lòng thử lại.",
};
const icons = { latest:Images, "phao-dai":Castle, "doi-hinh":UsersRound };
const source = (id: string, thumb=false) => "/api/rankings?image="+id+(thumb ? "&thumb=1" : "");

async function send<T>(url: string, body?: FormData | Record<string,unknown>): Promise<T> {
  const init: RequestInit = { cache:"no-store" };
  if (body) {
    init.method = "POST";
    if (body instanceof FormData) init.body = body;
    else {
      init.headers = { "Content-Type":"application/json" };
      init.body = JSON.stringify(body);
    }
  }
  const result = await fetch(url, init);
  if (result.status === 413) throw Error("size");
  const data = await result.json();
  if (!result.ok) throw Error(data.error);
  return data;
}

function Score({ item }: { item: Standing }) {
  if (item.votes < MIN_VOTES) return <span className="rank-score pending">
    <span><Hourglass size={15} aria-hidden/><small>Đang đánh giá</small></span>
    <span>{item.votes}/{MIN_VOTES} người bình chọn</span>
  </span>;
  return <span className="rank-score">
    <span title="Điểm xếp hạng"><Star fill="currentColor" size={16} aria-hidden/>{item.score?.toFixed(1)}<small>/10</small></span>
    <span>TB {item.average?.toFixed(1)} · {item.votes} người bình chọn</span>
  </span>;
}

function Place({ value }: { value: number | null }) {
  return <span className="rank-position" data-rank={value} aria-label={value ? "Hạng "+value : "Chưa xếp hạng"}>
    {value && value <= 3 && <Crown size={20} aria-hidden fill="currentColor"/>}
    {value ?? "–"}
  </span>;
}

function Caption({ item }: { item: Standing }) {
  return <span className="rank-caption"><strong>{item.title}</strong><span>{item.author}</span></span>;
}

function TeamRow({ item }: { item: RankedTeam }) {
  const heroes = lineupHeroes(item.slots);
  const params = new URLSearchParams({ slots:item.slots.join(","), post:item.id });
  const skins = encodeSkins(item.slots,item.skins);
  if (skins) params.set("skins",skins);
  return <Link href={"/doi-hinh?"+params} className="rank-row team-row" prefetch={false}>
    <Place value={item.rank}/>
    <Caption item={item}/>
    <span className="rank-squad">
      {heroes.map(hero => <span key={hero.id} title={hero.name} role="img" aria-label={hero.name}>
        <HeroStage variant="portrait" hero={hero} skinId={item.skins[hero.id]}/>
      </span>)}
    </span>
    <Score item={item}/>
    <span className="rank-open"><span>Xem đội</span><ArrowUpRight size={17}/></span>
  </Link>;
}

function PhotoEntry({ item, open, gallery }: { item: Photo; open: () => void; gallery: boolean }) {
  return <button className={gallery ? "photo-entry" : "rank-row photo-row"} onClick={open}>
    {!gallery && <Place value={item.rank}/>}
    <span className="rank-image">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={source(item.id,true)} alt="" loading="lazy"/>
      {gallery && <Expand size={17}/>}
    </span>
    <Caption item={item}/>
    <Score item={item}/>
    <span className="rank-open"><span>{item.own ? "Ảnh của bạn" : item.mine ? "Sửa điểm" : "Chấm điểm"}</span><ArrowUpRight size={17}/></span>
  </button>;
}

function FilePicker({ file, change, error }: { file: File | null; change:(file: File | null) => void; error:(s:string) => void }) {
  const [preview,setPreview] = useState("");
  const [over,setOver] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (!file) { setPreview("");return; }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);
  function choose(next?: File) {
    if (!next) return;
    const problem = next.size > IMAGE_LIMIT ? "size" : !["image/png","image/jpeg","image/webp"].includes(next.type) ? "image" : "";
    error(messages[problem] ?? "");
    change(problem ? null : next);
  }
  return <>
    <input ref={input} type="file" hidden accept="image/png,image/jpeg,image/webp" aria-label="Chọn ảnh pháo đài"
      onChange={e => {choose(e.currentTarget.files?.[0]);e.currentTarget.value="";}}/>
    <button type="button" className="rank-drop" data-over={over} onClick={()=>input.current?.click()}
      onDragOver={e=>{e.preventDefault();setOver(true);}} onDragLeave={()=>setOver(false)}
      onDrop={e=>{e.preventDefault();setOver(false);choose(e.dataTransfer.files[0]);}}>
      {file && preview ? <>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="Ảnh xem trước" src={preview} onError={()=>{change(null);error(messages.image);}}/>
        <span>Chọn ảnh khác</span>
      </> : <><ImagePlus size={32}/><span>Chọn ảnh hoặc kéo thả vào đây</span><small>PNG, JPG, WebP · Tối đa 4 MB</small></>}
    </button>
  </>;
}

export default function Rankings({ board, startUpload }: { board: Board; startUpload: boolean }) {
  const [data,setData] = useState<BoardPage>();
  const [loading,setLoading] = useState(true);
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState("");
  const [notice,setNotice] = useState("");
  const [auth,setAuth] = useState(false);
  const [upload,setUpload] = useState(startUpload);
  const [file,setFile] = useState<File | null>(null);
  const [title,setTitle] = useState("");
  const [selected,setSelected] = useState<Photo>();
  const [score,setScore] = useState<number | null>(null);
  const [removing,setRemoving] = useState(false);
  const teams = board === "doi-hinh";
  const gallery = board === "latest";
  const account = data?.account;
  const page = data?.page ?? 1;
  const tabs = useRef<HTMLElement>(null);
  const load = (number: number) => send<BoardPage>("/api/rankings?muc="+board+"&page="+number);
  useEffect(() => {
    if (startUpload) history.replaceState(null,"",boards.latest.href);
    let active = true;
    send<BoardPage>("/api/rankings?muc="+board).then(value => {
      if (active) setData(value);
    }).catch(()=>{if (active) setError(messages.unavailable);})
      .finally(()=>{if (active) setLoading(false);});
    return () => {active=false;};
  },[board,startUpload]);

  function close() {
    setError("");setSelected(undefined);setRemoving(false);setUpload(false);setFile(null);setTitle("");setScore(null);
  }
  function openUpload() { close();setNotice("");setUpload(true); }
  function openPhoto(item: Photo) { close();setNotice("");setSelected(item);setScore(item.mine); }

  async function run(action: () => Promise<void>) {
    if (busy || loading) return;
    setBusy(true);setNotice("");setError("");
    try { await action(); }
    catch (e) {
      const key = e instanceof Error ? e.message : "";
      setError(messages[key] ?? messages.unavailable);
      if (key === "login") setAuth(true);
    } finally { setBusy(false); }
  }

  async function session(input: Record<string,string>) {
    await send("/api/lineups",input);
    const fresh = await load(page);
    setData(fresh);
    setAuth(false);
    if (selected) {
      const item = fresh.entries.find(item => item.id === selected.id);
      if (item?.kind === "photo") {
        setSelected(item);
        if (score === null) setScore(item.mine);
      } else { close();setNotice("Danh sách đã thay đổi. Hãy chọn lại ảnh."); }
    }
  }

  async function save(body: FormData | Record<string,unknown>, message:string) {
    if (!account) { setAuth(true);return; }
    await send("/api/rankings",body);
    close();setNotice(message);
    setData(await load(body instanceof FormData ? 1 : page));
  }

  const pages = Math.ceil((data?.total ?? 0) / RANK_PAGE);
  function move(next: number) {
    run(async () => {
      setData(await load(next));
      tabs.current?.scrollIntoView({block:"start"});
    });
  }

  const shared = {busy,error,close};
  return <div className="rank-page">
    <header className="rank-banner" data-board={board}>
      <p><Trophy size={16}/>Cộng đồng Top Heroes Pro</p>
      <h1 className="font-display">{gallery ? "Pháo Đài Cộng Đồng" : <>Bảng Xếp Hạng <span>{teams ? "Đội Hình" : "Pháo Đài"}</span></>}</h1>
      <div className="rank-actions">
        {teams ? <Link className="formation-action primary" href="/doi-hinh"><Users size={18}/>Lập đội</Link> :
          <button className="formation-action primary" onClick={openUpload} disabled={busy}><Upload size={17}/>Đăng ảnh</button>}
        {account ? <div className="member-session"><span>{account}</span>
          <button aria-label="Đăng xuất" title="Đăng xuất" disabled={busy} onClick={()=>run(()=>session({action:"logout"}))}><LogOut size={17}/></button>
        </div> : <button disabled={loading||busy} onClick={()=>{setError("");setAuth(true);}}><LogIn size={17}/>Đăng nhập</button>}
      </div>
    </header>
    <nav ref={tabs} className="rank-tabs" aria-label="Bảng xếp hạng">
      {(Object.keys(boards) as Board[]).map(key => {
        const Icon = icons[key];
        return <Link key={key} href={boards[key].href} aria-current={board===key ? "page":undefined} scroll={false}>
          <Icon size={18}/>{boards[key].name}
        </Link>;
      })}
    </nav>
    <div className="rank-intro">
      {gallery ? "Mở ảnh để xem toàn cảnh và chấm từ 1 đến 10 điểm." :
        <>Từ {MIN_VOTES} người bình chọn trở lên mới vào BXH. Điểm có trọng số theo số phiếu, bằng điểm thì bài nhiều phiếu hơn đứng trước.</>}
    </div>
    {notice && <p className="rank-notice" role="status">{notice}</p>}
    {error && !auth && !upload && !selected && <p className="rank-error" role="alert">{error}
      <button onClick={()=>move(page)} disabled={busy}>Thử lại</button></p>}
    {loading ? <div className={gallery ? "photo-album" : "rank-list"} role="status" aria-label="Đang tải bảng xếp hạng">
      {Array.from({length:gallery ? 6 : 4},(_,i)=><span key={i} className={"skeleton "+(gallery ? "photo-entry" : "rank-row")}/>)}
    </div> :
      data && (data.total ? <div className={gallery ? "photo-album" : "rank-list"} aria-busy={busy}>
        {data.entries.map(item=>item.kind === "team" ? <TeamRow key={item.id} item={item}/> :
          <PhotoEntry key={item.id} item={item} gallery={gallery} open={()=>openPhoto(item)}/>)}
      </div> : <div className="rank-empty">
        {teams ? <><UsersRound size={36}/><strong>Chưa có đội hình nào</strong><Link href="/doi-hinh">Chia sẻ đội hình đầu tiên</Link></> :
          <><ImagePlus size={36}/><strong>Chưa có ảnh pháo đài</strong><button onClick={openUpload}>Đăng ảnh đầu tiên</button><small>PNG, JPG, WebP · Tối đa 4 MB</small></>}
      </div>)}
    {pages>1 && <div className="rank-pager">
      <button aria-label="Trang trước" disabled={busy||page===1} onClick={()=>move(page-1)}><ChevronLeft/></button>
      <span>Trang {page} / {pages}</span>
      <button aria-label="Trang sau" disabled={busy||page===pages} onClick={()=>move(page+1)}><ChevronRight/></button>
    </div>}
    {auth ? <MemberDialog {...shared} close={()=>{setAuth(false);setError("");}} submit={input=>run(()=>session(input))}
      reason="Dùng tài khoản Lập Đội để chia sẻ ảnh và bình chọn."/> :
      upload ? <CommunityDialog {...shared} title="Đăng ảnh pháo đài">
        <form onSubmit={e=>{
          e.preventDefault();
          if (!file || !title.trim()) return;
          const body = new FormData();body.set("title",title.trim());body.set("file",file);
          run(()=>save(body,"Đã đăng ảnh pháo đài. Bạn có thể xem ảnh trong mục Ảnh mới."));
        }}>
          <FilePicker file={file} change={setFile} error={setError}/>
          <label>Tên pháo đài
            <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Thành Trăng Bạc" required maxLength={60}/>
          </label>
          <small>Ảnh sẽ hiển thị công khai cùng tên của bạn. Hãy che thông tin riêng tư trước khi đăng. Mỗi tài khoản được đăng tối đa {PHOTO_LIMIT} ảnh.</small>
          <button className="formation-action primary" disabled={!file||!title.trim()||busy||loading}>
            {busy ? "Đang đăng…" : account ? "Đăng ảnh" : "Đăng nhập để đăng ảnh"}
          </button>
        </form>
      </CommunityDialog> :
      selected && <CommunityDialog {...shared} title={selected.title}>
        <a className="rank-full" href={source(selected.id)} target="_blank" rel="noopener noreferrer" aria-label="Mở ảnh toàn màn hình">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={source(selected.id)} alt={selected.title}/><Expand size={18}/>
        </a>
        <div className="rank-author"><span>{selected.author}</span><Score item={selected}/></div>
        {selected.own ? removing ?
          <div className="rank-confirm">Gỡ ảnh này và tất cả bình chọn?
            <button disabled={busy} onClick={()=>setRemoving(false)}>Hủy</button>
            <button disabled={busy} onClick={()=>run(()=>save({action:"delete",id:selected.id},"Đã gỡ ảnh."))}>Xác nhận gỡ</button>
          </div> :
          <button className="rank-remove" disabled={busy} onClick={()=>setRemoving(true)}><Trash2 size={16}/>Gỡ ảnh của bạn</button> :
          <form onSubmit={e=>{e.preventDefault();run(()=>save({action:"rate",id:selected.id,score},"Đã lưu bình chọn của bạn."));}}>
            <fieldset disabled={busy}>
              <legend>Điểm của bạn{score && <strong> · {score}/10</strong>}</legend>
              <div className="community-choices">
                {Array.from({length:10},(_,i)=><button key={i} type="button" aria-pressed={score===i+1} onClick={()=>setScore(i+1)}>{i+1}</button>)}
              </div>
            </fieldset>
            <button className="formation-action primary" disabled={busy||!!account&&(!score||score===selected.mine)}>
              {!account ? "Đăng nhập để bình chọn" : selected.mine ? "Cập nhật điểm" : "Gửi điểm"}
            </button>
          </form>}
      </CommunityDialog>}
  </div>;
}
