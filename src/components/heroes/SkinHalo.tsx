import { useId } from "react";

export type HaloTier = "blue" | "gold" | "red" | "white";

const rings = { blue: 1, gold: 1, red: 2, white: 3 };
const tracks = [
  { radius: 129, scale: 1, phase: 0 },
  { radius: 102, scale: .75, phase: 22.5 },
  { radius: 81, scale: .58, phase: 0 },
];
const stones = 8;

// One local drawing, mirrored on the gem's radial axis. Every instance
// shares the same facets, setting, wings, and distance from its track.
function Jewel({ id }: { id: string }) {
  return (
    <g id={id} strokeLinejoin="round">
      {[-1, 1].map(side => (
        <g key={side} transform={`scale(${side} 1)`}>
          <path d="M7 -7 Q20 -13 40 2 Q25 -5 18 -2 L12 2 Z"
            fill="currentColor" fillOpacity=".28" strokeWidth="1.3"/>
          <path d="M5 -14 L11 -11 Q19 -12 27 -7 L13 -8 Z M7 8 Q16 6 20 1 L15 8 Z"
            fill="currentColor" stroke="none"/>
          <path d="M11 2Q21 7 30 5L38 7 M15 5Q22 0 26 2L29 4" opacity=".93"/>
          <path d="M31 -2L33 0 31 2 29 0Z" fill="var(--halo-core)" stroke="none"/>
        </g>
      ))}
      <path d="M0 -18 L12 0 0 14 -12 0Z" strokeWidth="1.5" fill="var(--halo-ink)"/>
      <path d="M0 -14 L8.5 0 0 10 -8.5 0Z" fill="var(--halo-facet, var(--fr-c))" stroke="var(--halo-core)"/>
      <g stroke="none">
        <path d="M0 -14 L-8.5 0 -3 -1 0 -6 3 -1 8.5 0Z" fill="var(--halo-core)" opacity=".85"/>
        <path d="M0 10 L-8.5 0 -3 -1 0 4 3 -1 8.5 0Z" fill="var(--halo-ink)" opacity=".6"/>
        <path d="M0 -6 L-3 -1 0 4 3 -1Z" fill="var(--halo-ink)" opacity=".42"/>
        <path d="M0 -8 L1.4 -2 5 -1 1.4 0 0 6 -1.4 0 -5 -1 -1.4 -2Z" fill="var(--halo-core)"/>
      </g>
    </g>
  );
}

export default function SkinHalo({ tier }: { tier: HaloTier }) {
  const jewel = useId();
  return (
    <svg className={`skin-halo ${tier}-halo`} viewBox="-150 -150 300 300"
      fill="none" stroke="currentColor" aria-hidden>
      <defs><Jewel id={jewel}/></defs>
      <g className="halo-orbit">
        {tracks.slice(0, rings[tier]).map(({ radius, scale, phase }) => (
          <g key={radius} className="halo-track" transform={`rotate(${phase})`}>
            <circle r={radius} strokeWidth={8 * scale} opacity=".18"/>
            <circle r={radius} strokeWidth={1.6 * scale}/>
            <circle r={radius - 5 * scale} strokeWidth={3 * scale} opacity=".88"
              pathLength="360" strokeDasharray="0.6 2.4" strokeDashoffset=".3"/>
            {Array.from({ length: stones }, (_, i) => (
              <g key={i} transform={`rotate(${i * 360 / stones})`}>
                <use href={`#${jewel}`} transform={`translate(0 -${radius}) scale(${scale})`}/>
                <g transform={`rotate(${180 / stones}) translate(0 -${radius}) scale(${scale})`}>
                  <path d="M-15 -2Q-6 -4 0 -9Q6 -4 15 -2 M-13 6L0 9 13 6"/>
                  <path d="M0 -5L1.6 -1.5 6 0 1.6 1.5 0 5 -1.6 1.5 -6 0 -1.6 -1.5Z"
                    fill="var(--halo-core)" stroke="none"/>
                </g>
              </g>
            ))}
          </g>
        ))}
      </g>
    </svg>
  );
}
