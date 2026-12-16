import type { ReactNode } from "react";

export type HaloTier = "blue" | "gold" | "red" | "white";

function Radial({ count, children }: { count: number; children: ReactNode }) {
  return Array.from({ length: count }, (_, i) => (
    <g key={i} transform={`rotate(${i * 360 / count})`}>{children}</g>
  ));
}

// As on the faction stage, the four compass points straddle the outer track.
// Their tips stop at r=114 so the inner dial can turn freely underneath.
function Compass({ tier }: { tier: HaloTier }) {
  const crystal = tier === "white";
  const wings = crystal || tier === "red";
  return (
    <g className="halo-crown">
      <circle r="125" opacity=".65" />
      <circle r="130" pathLength="360" strokeDasharray="63 27" strokeDashoffset="-13.5" opacity=".74" />
      <Radial count={4}>
        <path d="M-31 -129Q0 -137 31 -129 M-11 -125L0 -146 11 -125 0 -114Z" strokeWidth="1.5"/>
        <path d="M0 -141L6 -126 0 -119 -6 -126Z" fill="currentColor" fillOpacity=".34"/>
        <path d="M0 -141V-119L-6 -126Z M0 -126L6 -126 0 -119Z" fill="currentColor" stroke="none"/>
        <path d="M0 -133L1.6 -128 6 -126 1.6 -125 0 -120 -1.6 -125 -6 -126 -1.6 -128Z"
          stroke="none" fill="var(--halo-core)"/>
        {wings && [-1, 1].map(side => (
          <g key={side} transform={`scale(${side} 1)`}>
            <path d="M7 -137Q24 -136 44 -127L22 -131 14 -129Z" fill="currentColor" fillOpacity=".45"/>
            <path d="M8 -137Q24 -136 44 -127" strokeWidth="1.8"/>
            {crystal && <path d="M6 -145L14 -141 35 -136 19 -137 12 -139Z M37 -132L41 -133 45 -129Z"
              fill="currentColor" stroke="none"/>}
          </g>
        ))}
        <g transform="rotate(45)">
          <circle cy="-127" r="3" fill="var(--halo-core)"/>
          {wings && <path d="M-18 -129L-8 -131 0 -139 8 -131 18 -129 M-6 -125L0 -119 6 -125" strokeWidth="1.4"/>}
          {crystal && <path d="M0 -144L2 -135 8 -131 2 -131 0 -126 -2 -131 -8 -131 -2 -135Z"
            stroke="none" fill="currentColor"/>}
        </g>
      </Radial>
    </g>
  );
}

export default function SkinHalo({ tier }: { tier: HaloTier }) {
  const crystal = tier === "white";
  const ornate = crystal || tier === "red";
  return (
    <svg className={`skin-halo ${tier}-halo`} viewBox="-150 -150 300 300"
      fill="none" stroke="currentColor" aria-hidden>
      <Compass tier={tier}/>
      <g className="halo-orbit">
        <circle r="118" pathLength="360" strokeWidth="5" strokeDasharray="1 4"/>
        <circle r="110" pathLength="360" strokeWidth="2" strokeDasharray="33 12" strokeDashoffset="-6"/>
        <circle r="104" opacity=".57"/>
        {ornate && <Radial count={8}>
          <path d="M-7 -110L0 -114 7 -110 0 -106Z" strokeWidth="1.3"/>
          <circle cy="-110" r="1.5" fill="var(--halo-core)" stroke="none"/>
        </Radial>}
      </g>
      {crystal && <>
        <g className="halo-seal">
          <circle r="98" opacity=".38"/>
          <Radial count={8}>
            <path d="M-33 -91Q-12 -95 0 -83Q12 -95 33 -91" opacity=".85"/>
            <path d="M0 -99L4 -94 0 -89 -4 -94Z" fill="currentColor"/>
            <path d="M0 -87V-80" strokeWidth="1.6"/>
          </Radial>
        </g>
        <circle className="halo-sweep" r="130" pathLength="360" strokeWidth="2.6"
          strokeDasharray="16 3 4 3 1 153" strokeLinecap="round"/>
      </>}
    </svg>
  );
}
