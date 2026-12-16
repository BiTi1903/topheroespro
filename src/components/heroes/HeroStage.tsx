import { useId, type CSSProperties } from "react";
import { heroThumb, type HeroProfile } from "@/data/heroes";
import { outfitArt, type HeroSkin } from "@/data/hero-skins";
import { skinOf } from "@/data/lineupSkins";
import "./stage.css";

// Coordinates are percentages of the *uncropped* 512px PNG (also used by the
// 512px WebP). Use the stance, ignoring capes, equipment and transparent edges.
// On the court use the visual centre of the stance, accounting for asymmetrical
// equipment. The other views still use the exact foot axis for their halo.
type Pose = [footX: number, footY: number, height: number, courtX?: number];
const POSES: Record<string, Pose> = {
  "nu-hau-lyly": [53, 85, 69, 51],
  "phap-su-lua": [52, 94, 89, 51],
  "thanh-do": [53, 95, 81, 52],
  "cong-chua-tuong-vy": [37, 95, 82, 42],
  "tu-nu": [46, 93, 86, 47],
  "thi-nhan": [54, 94, 87, 52],
  "tham-phan": [43, 95, 62, 46],
  "giam-muc": [41, 95, 80, 45],
  "chiem-tinh": [51, 95, 88, 50],
  "nguoi-giu-bi-mat": [55, 94, 87, 53],
  "tho-phep": [61, 95, 88, 57],
  "trinh-sat-rai-nam": [55, 95, 70, 52],
  "su-gia-thuy-trieu": [50, 95, 88, 50],
  "tam-thai-tu": [39, 94, 77, 43],
  "hao-si": [44, 90, 61, 46],
  "thieu-nu-rung-xanh": [53, 95, 70, 54],
  "hien-gia": [47, 95, 77, 49],
  "yeu-tinh": [54, 95, 76, 52],
  "nguoi-cay": [55, 95, 71, 53],
  "tu-si": [43, 90, 80, 45],
  "phong-hanh-gia": [45, 95, 63, 49],
  "nguoi-canh-gac": [52, 91, 83, 51],
  "ho-ly-sen-dao": [49, 88, 77, 50],
  "hoang-tu-sa-mac": [45, 90, 63, 48],
  shaman: [51, 88, 79, 53],
  "giao-quan-kiem-thuat": [41, 84, 56, 43],
  "thuat-si": [55, 89, 70, 55],
  "phu-thuy": [47, 92, 83, 47],
  "thay-dong": [52, 95, 87, 50],
  "tho-san-hoang-da": [44, 89, 66, 47],
  "du-si": [42, 89, 68, 45],
  "dau-si-man-ro": [37, 93, 67, 43],
  "linh-su-hac-am": [46, 95, 75, 48],
  "nha-luyen-thu": [41, 95, 87, 44],
  "thanh-nu-gio-bao": [51, 95, 65, 50],
};

function skinRing(skin: HeroSkin) {
  if (skin.name === "Thức Tỉnh") return "blue";
  const count = skin.bonuses.length;
  return count >= 4 ? "white" : count === 3 ? "red" : count === 2 ? "gold" : undefined;
}

// A fixed crown of faceted crystals surrounds two independently moving orbits.
function WhiteHalo() {
  const id = useId();
  const prism = `url(#${id})`;
  return (
    <svg className="white-halo" viewBox="-120 -120 240 240" fill="none" stroke="currentColor" strokeLinejoin="round">
      <defs>
        <linearGradient id={id} x2="100%" y2="70%">
          <stop stopColor="#7ea6ff" />
          <stop offset=".25" stopColor="#c6fdff" />
          <stop offset=".5" stopColor="#fff" />
          <stop offset=".78" stopColor="#cebfff" />
          <stop offset="1" stopColor="#fff" />
        </linearGradient>
      </defs>
      <circle r="98" stroke={prism} strokeWidth="3.5"/>
      <circle r="94" strokeWidth=".65" />
      <circle r="103" strokeWidth=".75" />
      <g className="halo-orbit">
        <circle r="88" pathLength="360" strokeDasharray="1 3" strokeWidth="4" opacity=".82"/>
        <circle r="80" strokeWidth=".6" strokeOpacity=".72" />
        {Array.from({length:12}, (_,i) => (
          <g key={i} transform={`rotate(${i * 30})`}>
            <path d="M-22 -82 Q-5 -87 0 -72 Q5 -87 22 -82 M-13 -87 0 -94 13 -87" />
            <path d="M0 -91 3 -85 0 -79 -3 -85Z" fill={prism}/>
          </g>
        ))}
      </g>
      <g className="halo-comets" strokeLinecap="round">
        <circle r="108" strokeDasharray="31 29" pathLength="360" strokeWidth=".65"/>
        <circle r="110" strokeDasharray="6 24" pathLength="360" strokeWidth="1.5" />
        <circle r="110" strokeDasharray=".1 29.9" pathLength="360" strokeWidth="3.2" />
        <circle r="114" strokeDasharray=".1 4.9" pathLength="360" strokeWidth="1.2" opacity=".85"/>
      </g>
      {Array.from({length:8}, (_,i) => (
        <g key={i} transform={`rotate(${i * 45})`}>
          <path d="M-34 -98Q-13 -99 -4 -114L0 -119 4 -114Q13 -99 34 -98Q12 -96 0 -84Q-12 -96 -34 -98Z" fill="#273965" fillOpacity=".76" strokeWidth="1.1" />
          <path d="M-31 -107Q-18 -99 -6 -104L-11 -98Q-25 -97 -31 -107ZM31 -107Q18 -99 6 -104L11 -98Q25 -97 31 -107Z" fill={prism}/>
          <path d="M0 -119 9 -101 0 -84 -9 -101Z" fill={prism} strokeWidth="1.5" />
          <path d="M0 -116 6 -101 0 -105 -6 -101ZM0 -87 -6 -101 0 -97 6 -101Z" fill="#779fee" strokeWidth=".5" />
          <path d="M0 -116V-87M-8 -101H8" strokeWidth=".75"/>
          <g transform="rotate(22.5)">
            <path d="M0 -115 3 -102 12 -98 3 -95 0 -82 -3 -95 -12 -98 -3 -102Z" fill="white" stroke={prism} className="halo-star" style={{ animationDelay: `${i * -.65}s` }} />
          </g>
        </g>
      ))}
    </svg>
  );
}

// Only the decoration spins. The light, silhouette and floor share a fixed axis.
export function StageLight({ skin }: { skin?: HeroSkin }) {
  const ring = skin && skinRing(skin);
  return (
    <span className="stage-light" data-ring={ring} aria-hidden>
      {ring === "white" ? <WhiteHalo /> : (
        <svg viewBox="-120 -120 240 240" fill="none" stroke="currentColor">
          <circle r="106" strokeOpacity=".55" />
          <circle r="88" strokeOpacity=".48" />
          <circle r="101" strokeWidth="4" strokeDasharray="1 4" pathLength="360" />
          <circle r="93" strokeWidth="2" strokeDasharray="33 12" strokeDashoffset="-6" pathLength="360" />
          {skin && <circle r="83" strokeWidth=".8" strokeDasharray="3 3" pathLength="360" />}
          {skin && Array.from({length: 8}, (_, i) => (
            <g key={i} transform={`rotate(${22.5 + i * 45})`} strokeLinejoin="round">
              <path d="M-26 -94Q-10 -97 0 -109Q10 -97 26 -94M-16 -88Q0 -86 0 -78Q0 -86 16 -88" strokeWidth="1.4"/>
              <path d="M0 -110 6 -98 0 -87 -6 -98Z" fill="var(--fr-c)" strokeWidth="1.5"/>
              <path d="M0 -104 2.5 -98 0 -92 -2.5 -98Z" fill="var(--ring-gem,currentColor)" />
              <circle cy="-114" r="1.5" fill="currentColor"/>
            </g>
          ))}
          {[0, 90, 180, 270].map(angle => (
            <g key={angle} transform={`rotate(${angle})`} stroke="currentColor">
              <path d="M-22 -108 Q0 -111 22 -108 M-8 -99 L0 -116 L8 -99 L0 -86Z" />
              <path fill="var(--ring-gem,#fff4c8)" d="M-3 -101 0 -109 3 -101 0 -94Z" />
              <circle cx="73" cy="-73" r="2.5" fill="currentColor" />
            </g>
          ))}
        </svg>
      )}
    </span>
  );
}

interface Props {
  hero: HeroProfile;
  variant: "detail" | "gallery" | "slot" | "portrait" | "spirit";
  active?: boolean;
  skinId?: string;
}

export default function HeroStage({ hero, variant, active = false, skinId }: Props) {
  const skin = skinOf(hero.id, skinId);
  const [x, y, height, courtX = x] = POSES[hero.id] ?? [50, 96, 70];
  const detail = variant === "detail";
  const large = detail || variant === "gallery";
  const onCourt = variant === "slot";
  const spirit = variant === "spirit";
  // Leave the top half of the stage clear for the spirit behind the hero.
  const scale = spirit ? Math.min(46 / height, .67)
    : onCourt ? Math.min(69 / height, .86)
    : Math.min((large ? 77 : 75) / height, large ? 1.04 : .94);
  const style = {
    "--foot-x": `${onCourt ? courtX : x}%`,
    "--foot-y": `${onCourt ? y - 2.5 : y}%`,
    "--figure-size": `${scale * 100}%`,
    "--figure-half": `${scale * height / 2}%`,
  } as CSSProperties;

  return (
    <span className={`model-stage stage-${variant} fr-${hero.faction}`} data-hero={hero.id} data-skin={skin?.id} style={style}>
      {spirit && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="stage-spirit-art" src={`/images/spirits/${hero.id}.webp`} width={512} height={512} alt="" decoding="async" />
      )}
      {(detail || active) && <StageLight skin={skin} />}
      {variant !== "portrait" && <span className="stage-floor" aria-hidden />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="stage-figure"
        src={skin ? outfitArt(skin, onCourt ? 512 : 160) : heroThumb(hero, variant === "portrait" || (variant === "gallery" && !active))}
        srcSet={onCourt && !skin ? `${heroThumb(hero, true)} 192w, ${heroThumb(hero)} 512w` : undefined}
        sizes={onCourt && !skin ? "(max-width: 560px) 23vw, (max-width: 1050px) 20vw, 178px" : undefined}
        width={512}
        height={512}
        decoding="async"
        loading={detail || spirit ? "eager" : "lazy"}
        fetchPriority={detail || active ? "high" : "auto"}
        draggable={false}
        alt={detail ? hero.name : ""}
      />
    </span>
  );
}
