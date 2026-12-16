import type { ReactNode } from "react";

export type HaloTier = "blue" | "gold" | "red" | "white";

function Radial({ count, children }: { count: number; children: ReactNode }) {
  return Array.from({ length: count }, (_, i) => (
    <g key={i} transform={`rotate(${i * 360 / count})`}>{children}</g>
  ));
}

// Outer armour, r=126–148. The gaps between the plates stay transparent.
function Armour({ tier }: { tier: HaloTier }) {
  const white = tier === "white";
  const red = tier === "red";
  return (
    <g className="halo-crown" stroke="none" fill="currentColor">
      <Radial count={red ? 6 : 4}>
        <path d={red
          ? "M-13 -142L-5 -138L0 -130L5 -138L13 -142L6 -128L0 -125L-6 -128Z M0 -148L3 -140L0 -135L-3 -140Z"
          : "M0 -148L9 -130L0 -135L-9 -130Z M0 -131L6 -127L-6 -127Z"}/>
        {[-1, 1].map(side => (
          <g key={side} transform={`scale(${side} 1)`}>
            <path d={red
              ? "M17 -139L39 -131L50 -120L32 -126L12 -130Z"
              : "M9 -139L31 -131L43 -122L19 -128L14 -128Z"}/>
            {white && <path d="M13 -144L34 -137L43 -128L29 -135L17 -139Z"/>}
            {red && <path d="M24 -140L37 -136L44 -131L35 -134Z"/>}
          </g>
        ))}
        <g transform={`rotate(${red ? 30 : 45})`}>
          {white ? (
            <path d="M-38 -124L-12 -134L0 -144L12 -134L38 -124L20 -126L7 -133L0 -136L-7 -133L-20 -126Z M0 -132L9 -127H-9Z"/>
          ) : red ? (
            <path d="M-10 -128L0 -137L10 -128L0 -131Z"/>
          ) : (
            <path d="M-38 -123L-6 -132L0 -138L6 -132L38 -123L5 -128L0 -131L-5 -128Z"/>
          )}
        </g>
      </Radial>
    </g>
  );
}

// The rune band travels against the armour in a separate track, r=106–118.
function RuneBand({ ornate }: { ornate: boolean }) {
  return (
    <g className="halo-orbit">
      <Radial count={ornate ? 12 : 8}>
        <path d="M-22 -113A115 115 0 0 1 22 -113" strokeWidth="2"/>
        <path d="M-18 -108L-12 -110H12L18 -108" strokeWidth=".95"/>
        {ornate && <path stroke="none" fill="currentColor"
          d="M-14 -105L-10 -108H-6L-10 -105Z M-3 -108H3L0 -105Z M14 -105L10 -108H6L10 -105Z"/>}
      </Radial>
      <Radial count={4}>
        {ornate ? <>
          <path transform="rotate(15)" d="M-4 -109L0 -117L4 -109M0 -112V-106"/>
          <path transform="rotate(45)" d="M-4 -116L4 -112L-4 -108V-116Z"/>
          <path transform="rotate(75)" d="M-3 -117V-110L3 -114V-107"/>
        </> : (
          <path d="M-12 -111L-6 -115L0 -108L6 -115L12 -111" transform="rotate(22.5)" strokeWidth="1.5"/>
        )}
      </Radial>
    </g>
  );
}

function InnerSeal() {
  return (
    <g className="halo-seal">
      <Radial count={8}>
        <path d="M-34 -90L-15 -96H-9L0 -88L9 -96H15L34 -90" strokeWidth="1.2"/>
        <path fill="currentColor" stroke="none"
          d="M-28 -88L-13 -93L0 -83L13 -93L28 -88L14 -89L0 -79L-14 -89Z M-5 -97H5L0 -92Z"/>
        <path transform="rotate(22.5)" d="M-3 -93L0 -98L3 -93" strokeWidth="1.6"/>
      </Radial>
    </g>
  );
}

export default function SkinHalo({ tier }: { tier: HaloTier }) {
  const white = tier === "white";
  const ornate = white || tier === "red";
  return (
    <svg className={`skin-halo ${tier}-halo`} viewBox="-150 -150 300 300"
      fill="none" stroke="currentColor" strokeLinejoin="miter">
      {white && <InnerSeal/>}
      {ornate && <circle r="101" strokeWidth="1" />}
      {white && <circle className="halo-sweep" r="101" pathLength="360" strokeWidth="3"
        strokeDasharray="24 3 5 3 2 143"/>}
      <RuneBand ornate={ornate}/>
      <circle r="122" strokeWidth={white ? 2.2 : 1.5}/>
      <Armour tier={tier}/>
    </svg>
  );
}
