import { useId } from "react";

export type HaloTier = "base" | "blue" | "gold" | "red" | "white";

const quarters = [0, 90, 180, 270];
const crystalSize = { base: .88, blue: .88, gold: 1, red: 1.1, white: 1.18 };

// The dial has one rim. Each half quadrant runs from a cardinal crystal
// to the small index at 45°. Leave clear space at both ends for the mounts.
function Scale({ tier }: { tier: HaloTier }) {
  const white = tier === "white";
  const divisions = white ? 16 : tier === "red" ? 14 : 12;
  const start = divisions > 12 ? 3 : 2;
  return (
    <g>
      <path d="M13 -128.35 A129 129 0 0 1 83 -98.76" opacity=".72" strokeWidth=".95"/>
      {Array.from({ length: divisions - start * 2 + 1 }, (_, i) => {
        const major = i + start === divisions / 2;
        return (
          <path key={i} transform={`rotate(${(i + start) * 45 / divisions})`}
            d={major ? "M0 -127V-119.5" : "M0 -125.5V-121"}
            strokeWidth={major ? 2.5 : 1.6} opacity={major ? 1 : .9}/>
        );
      })}
      {tier === "gold" && <path fill="currentColor" stroke="none" d="M9 -126 16 -134 34 -126 18 -130Z"/>}
      {tier === "red" && (
        <path fill="currentColor" stroke="none" d="M9 -125 21 -138 19 -132 39 -126 18 -129Z M23 -138 42 -128 31 -131Z"/>
      )}
      {white && (
        <g fill="currentColor" stroke="none">
          <path d="M11 -126 19 -139 26 -142 18 -132Z M20 -132 32 -139 30 -134 44 -126 29 -130Z"/>
          <path d="M35 -136 47 -127 41 -129Z M12 -119 27 -113 16 -114Z"/>
          <path transform="rotate(22.5)" d="M0 -141 1.5 -136 6 -135 1.5 -134 0 -130 -1.5 -134 -6 -135 -1.5 -136Z"/>
        </g>
      )}
    </g>
  );
}

function Compass({ tier }: { tier: HaloTier }) {
  const white = tier === "white";
  const ornate = white || tier === "red";
  return (
    <>
      <g transform={`translate(0 -123) scale(${crystalSize[tier]})`}>
        <path d="M0 -18 10 0 0 16 -10 0Z" strokeWidth="1.55" strokeLinejoin="round"/>
        {white ? (
          <path fill="currentColor" stroke="none" d="M0 -12 2.5 -3 6 0 2.5 2 0 10 -2.5 2 -6 0 -2.5 -3Z"/>
        ) : (
          <g stroke="none">
            <path fill="currentColor" d="M0 -12 6 0 0 10 -6 0Z"/>
            <path fill="var(--halo-core)" d="M0 -12 0 -1 -6 0Z M0 -1 6 0 0 10Z"/>
          </g>
        )}
        {ornate && <path d="M-7 12 0 22 7 12" strokeWidth="1.4"/>}
      </g>
      <g transform="rotate(45) translate(0 -123)">
        <path fill="currentColor" stroke="none" d={ornate
          ? "M0 -11 2 -2 9 0 2 2 0 9 -2 2 -9 0 -2 -2Z"
          : "M0 -4 3.5 0 0 4 -3.5 0Z"}/>
        {tier === "gold" && <path d="M-6 -3 0 -10 6 -3" strokeWidth="1.5"/>}
        {white && <path d="M-10 -4 -4 -6 0 -17 4 -6 10 -4 M-10 5 -4 7 0 15 4 7 10 5" strokeWidth="1.2"/>}
      </g>
    </>
  );
}

export default function SkinHalo({ tier }: { tier: HaloTier }) {
  const id = useId();
  const white = tier === "white";
  const ornate = white || tier === "red";
  return (
    <svg className={`skin-halo ${tier}-halo`} viewBox="-150 -150 300 300"
      fill="none" stroke="currentColor" aria-hidden>
      <defs>
        <g id={id}><Scale tier={tier}/></g>
        <g id={id + "-quarter"}>
          <use href={`#${id}`}/>
          <use href={`#${id}`} transform="rotate(90) scale(-1 1)"/>
          <Compass tier={tier}/>
        </g>
      </defs>
      {/* Interrupt the rim at the crystal mounts, and at the stars on higher tiers. */}
      <circle r="117" pathLength="360" strokeDasharray={ornate ? "37 6 37 10" : "84 6"}
        strokeDashoffset={ornate ? -5 : -3}
        strokeWidth={white ? 1.65 : 1.4}/>
      {quarters.map((angle, i) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <use href={`#${id}-quarter`}/>
          <g className="halo-glint" style={{ animationDelay: `${-i * 1.15}s` }} fill="var(--halo-core)" stroke="none">
            <path transform={white ? "rotate(67.5) translate(0 -135)" : "rotate(67.5) translate(0 -123)"}
              d="M0 -11 1.5 -1.5 9 0 1.5 1.5 0 11 -1.5 1.5 -9 0 -1.5 -1.5Z"/>
            {white && <path transform="rotate(33)" d="M0 -143 1 -139 5 -138 1 -137 0 -132 -1 -137 -5 -138 -1 -139Z M-9 -132 -7 -134 -5 -132 -7 -130Z"/>}
          </g>
        </g>
      ))}
    </svg>
  );
}
