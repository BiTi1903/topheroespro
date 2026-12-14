import type { CSSProperties } from "react";
import { heroThumb, type HeroProfile } from "@/data/heroes";
import "./stage.css";

// Coordinates are percentages of the *uncropped* 512px PNG (also used by the
// 512px WebP). Use the stance, ignoring capes, equipment and transparent edges.
// The last value is the visible height in the image, used to centre the halo.
type Pose = [footX: number, footY: number, height: number];
const POSES: Record<string, Pose> = {
  "phap-su-lua": [52, 94, 89],
  "thanh-do": [53, 95, 81],
  "cong-chua-tuong-vy": [37, 95, 82],
  "tu-nu": [46, 93, 86],
  "thi-nhan": [54, 94, 87],
  "tham-phan": [43, 95, 62],
  "giam-muc": [41, 95, 80],
  "chiem-tinh": [51, 95, 88],
  "nguoi-giu-bi-mat": [55, 94, 87],
  "tho-phep": [61, 95, 88],
  "su-gia-thuy-trieu": [50, 95, 88],
  "tam-thai-tu": [39, 94, 77],
  "hao-si": [44, 90, 61],
  "thieu-nu-rung-xanh": [53, 95, 70],
  "hien-gia": [47, 95, 77],
  "yeu-tinh": [54, 95, 76],
  "nguoi-cay": [55, 95, 71],
  "tu-si": [43, 90, 80],
  "phong-hanh-gia": [45, 95, 63],
  "nguoi-canh-gac": [52, 91, 83],
  "ho-ly-sen-dao": [49, 88, 77],
  "hoang-tu-sa-mac": [45, 90, 63],
  shaman: [51, 88, 79],
  "giao-quan-kiem-thuat": [41, 84, 56],
  "thuat-si": [55, 89, 70],
  "phu-thuy": [47, 92, 83],
  "thay-dong": [52, 95, 87],
  "tho-san-hoang-da": [44, 89, 66],
  "du-si": [42, 89, 68],
  "dau-si-man-ro": [37, 93, 67],
  "linh-su-hac-am": [46, 95, 75],
  "nha-luyen-thu": [41, 95, 87],
  "thanh-nu-gio-bao": [51, 95, 65],
};

// Only the decoration spins. The light, silhouette and floor share a fixed axis.
export function StageLight() {
  return (
    <span className="stage-light" aria-hidden>
      <svg viewBox="-120 -120 240 240" fill="none" stroke="currentColor">
        <circle r="106" strokeOpacity=".55" />
        <circle r="88" strokeOpacity=".48" />
        <circle r="101" strokeWidth="4" strokeDasharray="1 4" pathLength="360" />
        <circle r="93" strokeWidth="2" strokeDasharray="33 12" strokeDashoffset="-6" pathLength="360" />
        {[0, 90, 180, 270].map(angle => (
          <g key={angle} transform={`rotate(${angle})`} stroke="#ffe6a5">
            <path d="M-22 -108 Q0 -111 22 -108 M-8 -99 L0 -116 L8 -99 L0 -86Z" />
            <path fill="#fff4c8" d="M-3 -101 0 -109 3 -101 0 -94Z" />
            <circle cx="73" cy="-73" r="2.5" fill="currentColor" />
          </g>
        ))}
      </svg>
    </span>
  );
}

interface Props {
  hero: HeroProfile;
  variant: "detail" | "gallery" | "slot" | "portrait";
  active?: boolean;
}

export default function HeroStage({ hero, variant, active = false }: Props) {
  const [x, y, height] = POSES[hero.id] ?? [50, 96, 70];
  const detail = variant === "detail";
  const large = detail || variant === "gallery";
  const scale = Math.min((large ? 77 : 75) / height, large ? 1.04 : .94);
  const style = {
    "--foot-x": `${x}%`,
    "--foot-y": `${y}%`,
    "--figure-size": `${scale * 100}%`,
    "--figure-half": `${scale * height / 2}%`,
  } as CSSProperties;

  return (
    <span className={`model-stage stage-${variant} fr-${hero.faction}`} data-hero={hero.id} style={style}>
      {(detail || active) && <StageLight />}
      {variant !== "portrait" && <span className="stage-floor" aria-hidden />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="stage-figure"
        src={heroThumb(hero)}
        width={512}
        height={512}
        loading={detail || active ? "eager" : "lazy"}
        draggable={false}
        alt={detail ? hero.name : ""}
      />
    </span>
  );
}
