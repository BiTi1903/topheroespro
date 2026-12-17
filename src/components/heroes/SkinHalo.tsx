import { useId } from "react";

export type HaloTier = "base" | "blue" | "gold" | "red" | "white";

const quarters = [0, 90, 180, 270];
const crystalSize = { base: .78, blue: .78, gold: .9, red: 1, white: 1.08 };

// One quarter of the dial, with gaps for the compass point and halfway mark.
function Quarter({ tier }: { tier: HaloTier }) {
  const white = tier === "white";
  const bright = white || tier === "red";
  const ticks = bright ? 12 : 8;
  return (
    <>
      <path d="M12 -127.44 A128 128 0 0 1 127.44 -12" opacity=".62"/>
      {Array.from({ length: ticks - 1 }, (_, i) => {
        if (i + 1 === ticks / 2) return null;
        const major = (i + 1) % (ticks / 4) === 0;
        return (
          <path key={i} transform={`rotate(${(i + 1) * 90 / ticks})`}
            d={major ? "M0 -128V-119.5" : "M0 -126V-122"}
            strokeWidth={major ? 2.4 : 1.6} opacity={major ? 1 : .8}/>
        );
      })}
      <g transform={`translate(0 -122) scale(${crystalSize[tier]})`}>
        <path d="M0 -15 9 0 0 15 -9 0Z" strokeWidth="1.6"/>
        <path fill="currentColor" stroke="none" d="M0 -10 5 0 0 10 -5 0Z"/>
        <path fill="var(--halo-core)" stroke="none" d="M0 -10 0 -1 -5 0Z M0 -1 5 0 0 10Z"/>
        {bright && <path d="M-6 12 0 20 6 12" strokeWidth="1.5"/>}
      </g>
      <g transform="rotate(45) translate(0 -122)">
        <path fill="currentColor" stroke="none" d={bright
          ? "M0 -10 2 -2 7 0 2 2 0 8 -2 2 -7 0 -2 -2Z"
          : "M0 -5 3 0 0 5 -3 0Z"}/>
      </g>
    </>
  );
}

export default function SkinHalo({ tier }: { tier: HaloTier }) {
  const id = useId();
  return (
    <svg className={`skin-halo ${tier}-halo`} viewBox="-150 -150 300 300"
      fill="none" stroke="currentColor" aria-hidden>
      <defs><g id={id}><Quarter tier={tier}/></g></defs>
      <circle r="116" pathLength="360" strokeDasharray="38 5 38 9" strokeDashoffset="-4.5"
        strokeWidth={tier === "white" ? 1.8 : 1.4}/>
      {quarters.map(angle => <use key={angle} href={`#${id}`} transform={`rotate(${angle})`}/>)}
    </svg>
  );
}
