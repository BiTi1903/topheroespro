"use client";

import { memo, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight, Compass, Gift, Film, MapPinned, Minus, Plus, Swords } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { ADVENTURES, desertDrops, desertObjectives, trails, type Adventure } from "@/data/adventure";
import "./adventure.css";

function Art({ id, item = false }: { id: number; item?: boolean }) {
  if (!item && id >= 12) {
    const tile = id - 12;
    return <span aria-hidden className="adv-model desert-model" style={{
      backgroundPosition: (tile % 2 * 100) + "% " + Math.floor(tile / 2) * 100 + "%",
    }}/>;
  }
  return <span aria-hidden className={item ? "adv-item" : "adv-model"} style={{
    backgroundPosition: (id % 4 * 100 / 3) + "% " + Math.floor(id / 4) * 50 + "%",
  }}/>;
}

function position(x: number, y: number) {
  return { left: x/10+"%", top: y/6.4+"%" };
}

// Share the same Bézier points between the static SVG and a single moving
// highlight. The browser can move this small element without repainting the map.
const Trail = memo(function Trail({ adventure }: { adventure: Adventure }) {
  const { id, regions } = adventure;
  const points = trails[id].flat();
  const start = id === "thuong" ? [650,528] : points[0];
  const route = id === "thuong" ? [start,...points] : points;
  const percent = (x: number, y: number) => x / 10 + "% " + y / 6.4 + "%";
  const motion: string[] = [];
  const path = route.map(([x,y], i) => {
    if (!i) {
      motion.push("from " + percent(x, y));
      return "M" + x + " " + y;
    }
    const [px,py] = route[i-1];
    const [ax,ay] = route[Math.max(0,i-2)];
    const [nx,ny] = route[i+1] ?? [x,y];
    const cx = px + (x-ax)/6, cy = py + (y-ay)/6;
    const dx = x - (nx-px)/6, dy = y - (ny-py)/6;
    motion.push(`curve to ${percent(x,y)} with ${percent(cx,cy)} / ${percent(dx,dy)}`);
    return "C" + [cx,cy,dx,dy,x,y].join(" ");
  }).join(" ");

  return <>
    <svg className="atlas-trail" viewBox="0 0 1000 640" aria-hidden>
      <defs>
        <pattern id="peaks" width="102" height="52" patternUnits="userSpaceOnUse">
          <path d="M1 41 23 14 37 30 54 4 84 41 M44 20 50 18 54 21 59 17 68 22 M13 45h65M74 31l8-12 17 23" fill="none" stroke="currentColor" strokeWidth="2"/>
        </pattern>
        <pattern id="waves" width="39" height="24" patternUnits="userSpaceOnUse">
          <path d="M0 7q10 -10 20 0t20 0 M-20 19q10 -10 20 0t20 0t20 0" stroke="currentColor" strokeWidth="2" fill="none"/>
        </pattern>
      </defs>
      <g opacity=".22">
        <path d="M0 521l110-105 123 113-26 111H0Z M404 22l81 109 140-32 51-104Z M774 453l99-124 136 105v106Z" fill="url(#peaks)"/>
        <path d="M-15 167q86-110 193-44l58 59-106 55-133-12z M791 615q196-88 244-33v84H783Z" fill="url(#waves)"/>
      </g>
      {path && <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={path} stroke="currentColor" strokeWidth="54" opacity=".12"/>
        <path d={path} stroke="#ffdf94" strokeWidth="32" opacity=".42"/>
        <path d={path} stroke="#85532d" strokeWidth="4" strokeDasharray="4 9"/>
      </g>}
    </svg>
    {motion.length > 1 && <span className="atlas-glint" aria-hidden style={{ offsetPath: "shape(" + motion.join(", ") + ")" }}/>}
    {trails[id].map((group,i) => group.map(([x,y],j) =>
      <span className="atlas-gate" key={i+"-"+j} style={position(x,y)}
        data-inactive={adventure.inactiveGates?.includes(regions[i].gates[j])}>
        <Art item id={0}/><b>{regions[i].gates[j]}</b>
      </span>))}
    {adventure.bosses?.map(([x,y],i) =>
      <span className="atlas-boss-pin" key={i} style={position(x,y)}><Art item id={4}/></span>)}
  </>;
});

function MapView({ adventure, selected, select }: {
  adventure: Adventure;
  selected: number;
  select: (index: number) => void;
}) {
  const { t } = useLanguage();
  const [zoom, setZoom] = useState(1);
  const viewport = useRef<HTMLDivElement>(null);
  const current = adventure.regions[selected];
  const pointer = useRef<{x:number; y:number; left:number; top:number} | null>(null);
  useEffect(() => {
    const view = viewport.current;
    if (!view) return;
    view.scrollTo({
      left: view.scrollWidth * current.x/1000 - view.clientWidth/2,
      top: view.scrollHeight * current.y/640 - view.clientHeight/2,
      behavior: "instant",
    });
  }, [zoom, current]);

  return <><div className="atlas-map">
    <div className="map-viewport" ref={viewport} data-zoom={zoom}
      onPointerDown={e => {
        if (zoom === 1 || e.pointerType !== "mouse" || e.button || (e.target as HTMLElement).closest("button")) return;
        const view = e.currentTarget;
        view.setPointerCapture(e.pointerId);
        pointer.current = {x:e.clientX, y:e.clientY, left:view.scrollLeft, top:view.scrollTop};
      }}
      onPointerMove={e => {
        const p = pointer.current;
        if (p) e.currentTarget.scrollTo(p.left+p.x-e.clientX,p.top+p.y-e.clientY);
      }}
      onLostPointerCapture={() => {pointer.current = null; }}>
      <div className="atlas-paper" style={{ width: zoom*100+"%" }}>
        <Trail adventure={adventure}/>
        <Compass aria-hidden className="atlas-rose" strokeWidth={1}/>
        {adventure.regions.map((region,i) =>
          <button type="button" key={region.vi} className="atlas-land" aria-pressed={selected === i}
            data-edge={region.x < 200 ? "left" : region.x > 810 ? "right" : undefined}
            aria-label={t(region.en,region.vi)} onClick={()=>select(i)} style={position(region.x,region.y)}>
            <Art key={region.vi} id={region.art}/>
            {!adventure.bosses && region.gates.length>0 && <span className="land-boss"><Art id={4} item/></span>}
            <span className="atlas-name">{t(region.en,region.vi)}</span>
          </button>
        )}
      </div>
    </div>
    </div>
    <div className="atlas-legend">
      <span><Art item id={0}/>{t("Portal","Cổng dịch chuyển")}</span>
      {adventure.inactiveGates && <span data-inactive="true"><Art item id={0}/>{t("Inactive","Chưa mở")}</span>}
      <span><Art item id={4}/>{t("Boss","Thủ lĩnh")}</span>
      <div className="atlas-tools">
      <button type="button" disabled={zoom <= 1} aria-label={t("Zoom out","Thu nhỏ")} onClick={()=>setZoom(zoom-.5)}><Minus size={17}/></button>
      <button type="button" aria-label={t("Reset zoom","Thu vừa bản đồ")} onClick={()=>setZoom(1)}>{zoom*100}%</button>
      <button type="button" disabled={zoom >= 3} aria-label={t("Zoom in","Phóng to")} onClick={()=>setZoom(zoom+.5)}><Plus size={17}/></button>
      </div>
    </div>
  </>;
}

function DesertRewards() {
  const { t } = useLanguage();
  return <div className="atlas-rewards">
    <h3><Gift size={17}/>{t("Exploration rewards","Thưởng độ khám phá")}</h3>
    <div className="reward-milestones">
      <span><Art item id={5}/>100 {t("diamonds","kim cương")}</span>
      <span><Art item id={6}/>{t("Ticket","Vé thưởng")}</span>
    </div>
    <ul>{desertObjectives.map((goal,i) =>
      <li key={goal.vi}><Art item id={i}/>{t(goal.en,goal.vi)}<b>{goal.count}/{goal.count}</b></li>
    )}</ul>
    <h3><Swords size={17}/>{t("Boss rewards","Thưởng đánh bại thủ lĩnh")}</h3>
    <div className="atlas-boss">
      <Art item id={7}/>
      <div><strong>{t("Mountain Spirit","Sơn Thần")}</strong><p>{t("Core rewards","Thưởng cốt lõi")}</p></div>
    </div>
    <div className="boss-drops">{desertDrops.map((drop,i) =>
      <div key={i}>
        <span><Art id={8+i} item/><small>{drop.limit}/{drop.limit}</small></span>
        <b>{drop.chance}%</b>
      </div>
    )}</div>
    <small>{t("Four example drops shown. Icons are illustrative.", "Minh họa 4 phần thưởng và tỷ lệ trong ảnh mẫu.")}</small>
  </div>;
}

function Details({ adventure, index, select }: {
  adventure: Adventure;
  index: number;
  select: (index:number) => void;
}) {
  const { t } = useLanguage();
  const { regions, id } = adventure;
  const region = regions[index];
  const desert = id === "thuong" && region.art === 11;
  return <aside className="atlas-details">
    <h2 className="font-display"><MapPinned size={20}/>{t("Exploration","Độ khám phá")}</h2>
    <div className="atlas-select">
      <button type="button" disabled={!index} aria-label={t("Previous region","Vùng trước")} onClick={()=>select(index-1)}><ChevronLeft/></button>
      <select aria-label={t("Region","Vùng đất")} value={index} onChange={e=>select(Number(e.target.value))}>
        {regions.map((r,i)=><option value={i} key={r.vi}>{t(r.en,r.vi)}</option>)}
      </select>
      <button type="button" disabled={index===regions.length-1} aria-label={t("Next region","Vùng tiếp theo")} onClick={()=>select(index+1)}><ChevronRight/></button>
    </div>
    {desert ? <DesertRewards/> : <div className="region-info">
      <Art id={region.art}/>
      <h3>{t(region.en,region.vi)}</h3>
      {region.gates.length>0 && <>
        <h4>{t("Portals","Cổng dịch chuyển")}</h4>
        <div className="region-gates">{region.gates.map(gate => {
          const inactive = adventure.inactiveGates?.includes(gate);
          return <span key={gate} data-inactive={inactive}>
            <Art id={0} item/>{gate}
            {inactive && <span className="sr-only">{t("Inactive","Chưa mở")}</span>}
          </span>;
        })}</div>
      </>}
      <p>{t("Reward details are not yet available for this region.", "Chưa có dữ liệu thưởng cho vùng này.")}</p>
      {id.startsWith("s") && <Link href={"/seasons/"+id}>{t("Season guide","Cẩm nang mùa giải")}<ChevronRight size={16}/></Link>}
      {id === "thuong" && <button type="button" onClick={()=>select(regions.length-1)}><Gift size={16}/>{t("Lost Desert rewards","Thưởng Sa Mạc Lạc Lối")}</button>}
    </div>}
  </aside>;
}

export default function AdventureAtlas() {
  const { t } = useLanguage();
  const map = useSearchParams().get("map");
  const adventure = ADVENTURES.find(item => item.id === map) ?? ADVENTURES[0];

  function switchMap(next: Adventure) {
    if (next === adventure) return;
    const url = new URL(window.location.href);
    url.searchParams.set("map", next.id);
    window.history.replaceState(null, "", url);
  }

  return <div className="adventure-page" data-world={adventure.id}>
    <div className="atlas-sky" key={adventure.id} aria-hidden style={{
      backgroundImage: "url(/images/seasons/chronicle/" + (adventure.id.startsWith("s") ? adventure.id : "s0") + "-480.webp)"
    }}/>
    <header className="atlas-header">
      <div>
        <Link href="/#tan-thu"><ChevronLeft size={16}/>{t("Getting started","Hướng dẫn tân thủ")}</Link>
        <h1 className="font-display">{t("Adventure map","Bản đồ Mạo Hiểm")}</h1>
      </div>
      <Link className="atlas-film" href="/dai-chien?phim=co-thu">
        <Film size={17}/>{t("Watch the S1 film","Xem phim S1")}
      </Link>
    </header>
    <nav className="atlas-tabs" aria-label={t("Adventure maps","Bản đồ mạo hiểm")}>
      {ADVENTURES.map(chapter => {
        const season = chapter.id.startsWith("s");
        const scene = season ? chapter.id : "s0";
        return <button type="button" key={chapter.id} onClick={()=>switchMap(chapter)} aria-pressed={chapter===adventure}
          data-map={chapter.id} style={{ backgroundImage: "url(/images/seasons/chronicle/"+scene+"-480.webp)" }}>
          <Art id={chapter.art}/>
          <span><small>{season ? chapter.id.toUpperCase() : t("Beginner","Tân thủ")}</small>
            {t(chapter.en,chapter.vi)}</span>
        </button>;
      })}
    </nav>
    <AtlasContent key={adventure.id} adventure={adventure}/>
  </div>;
}

function AtlasContent({ adventure }: { adventure: Adventure }) {
  const { t } = useLanguage();
  const classic = !adventure.id.startsWith("s");
  const [index, setIndex] = useState(adventure.id === "thuong" ? adventure.regions.length-1 : 0);
  return <div className="atlas-layout">
    <section className="atlas-panel">
      <div className="atlas-title">
        <h2 className="font-display" aria-live="polite">{classic ? t("Classic","Cổ Điển") + " · " : ""}{t(adventure.en, adventure.vi)}</h2>
        {adventure.progress !== undefined && <div className="atlas-progress">
          <Gift size={16}/><span>{t("Example progress","Tiến độ mẫu")}</span>
          <meter value={adventure.progress} min={0} max={100} aria-label={t("Example progress","Tiến độ mẫu")}/>{adventure.progress}%
        </div>}
      </div>
      <MapView adventure={adventure} selected={index} select={setIndex}/>
    </section>
    <Details adventure={adventure} index={index} select={setIndex}/>
  </div>;
}
