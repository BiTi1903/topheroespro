import type { ReactNode } from "react";

export type HaloTier = "blue" | "gold" | "red" | "white";

function Radial({ count, children }: { count: number; children: ReactNode }) {
  return Array.from({ length: count }, (_, i) => (
    <g key={i} transform={`rotate(${i * 360 / count})`}>{children}</g>
  ));
}

// Each crest stays outside r=127. Its feathers fit within one 45° sector.
function Crest({ tier }: { tier: HaloTier }) {
  const white = tier === "white";
  const red = tier === "red";
  return (
    <g fill="currentColor" stroke="none">
      {red ? (
        <path d="M0 -147C1 -140 10 -138 3 -129Q4 -135 0 -137Q-4 -135 -3 -129C-10 -136 -1 -139 0 -147Z"/>
      ) : (
        <path className="halo-star" d="M0 -147Q1 -138 7 -137Q1 -136 0 -127Q-1 -136 -7 -137Q-1 -138 0 -147Z"/>
      )}
      {[-1, 1].map(sign => (
        <g key={sign} transform={`scale(${sign} 1)`}>
          <path d="M6 -129Q17 -138 42 -131Q24 -132 16 -128Z"/>
          {(white || red) && <path d="M9 -136Q17 -142 33 -138Q21 -138 15 -136Z"/>}
          {white && <>
            <path d="M20 -127Q29 -131 40 -128Q34 -128 28 -126Z"/>
            <path d="M6 -141Q10 -146 19 -144Q13 -143 6 -141Z"/>
          </>}
        </g>
      ))}
    </g>
  );
}

// A separate inner band for the top tier. The tips never reach the rim at r=105.
function Filigree() {
  return (
    <g className="halo-lace">
      <Radial count={8}>
        <path d="M-34 -94Q-14 -103 -6 -96C1 -89 -12 -86 -12 -93Q-12 -96 -9 -94M34 -94Q14 -103 6 -96C-1 -89 12 -86 12 -93Q12 -96 9 -94" />
        <path fill="currentColor" stroke="none" d="M0 -100Q4 -96 0 -92Q-4 -96 0 -100ZM-4 -88Q0 -86 0 -80Q0 -86 4 -88Q0 -90 -4 -88Z"/>
        <path fill="currentColor" stroke="none" d="M-26 -93Q-18 -97 -15 -90Q-19 -93 -26 -93ZM26 -93Q18 -97 15 -90Q19 -93 26 -93Z"/>
        <circle transform="rotate(22.5)" cy="-97" r="1.5" fill="currentColor"/>
      </Radial>
    </g>
  );
}

export default function SkinHalo({ tier }: { tier: HaloTier }) {
  const white = tier === "white";
  const ornate = white || tier === "red";
  return (
    <svg className={`skin-halo ${tier}-halo`} viewBox="-150 -150 300 300"
      fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      {white && <Filigree/>}
      {ornate && <circle r="105" strokeWidth=".8"/>}
      <g className="halo-orbit">
        <Radial count={ornate ? 12 : 8}>
          <path d="M-22 -112A114 114 0 0 1 22 -112" strokeWidth={ornate ? 1.6 : 1.25}/>
          <path d="M-12 -118Q0 -121 12 -118Q0 -118 -12 -118Z" stroke="none" fill="currentColor"/>
          {ornate && <path d="M-13 -109L-16 -107M-7 -110L-8 -108M0 -111V-108M7 -110L8 -108M13 -109L16 -107"/>}
        </Radial>
        <Radial count={4}>
          <g transform={`rotate(${ornate ? 15 : 22.5})`}>
            <path d="M0 -120Q1 -115 5 -114Q1 -113 0 -108Q-1 -113 -5 -114Q-1 -115 0 -120Z"
              stroke="none" fill="currentColor"/>
            {ornate ? <>
              <path transform="rotate(30)" d="M-3 -116L0 -112 3 -116"/>
              <path transform="rotate(60)" d="M-3 -116L0 -112 3 -116"/>
            </> : <path transform="rotate(45)" d="M-13 -113Q0 -107 13 -113M-7 -115Q0 -111 7 -115"/>}
          </g>
        </Radial>
      </g>
      <circle r="124" strokeWidth={white ? 2.1 : 1.6}/>
      <g className="halo-crown">
        <Radial count={white ? 8 : ornate ? 6 : 4}>
          <Crest tier={tier}/>
          <g transform={`rotate(${white ? 22.5 : ornate ? 30 : 45})`}>
            {white ? (
              <path d="M-3 -132Q0 -134 0 -141Q0 -134 3 -132L0 -129Z" fill="currentColor" stroke="none"/>
            ) : ornate ? (
              <path d="M-15 -130A131 131 0 0 1 15 -130M-9 -135Q0 -134 0 -140Q0 -134 9 -135"/>
            ) : (
              <path d="M-40 -125A131 131 0 0 1 40 -125M-22 -134Q-4 -138 0 -133Q4 -138 22 -134"/>
            )}
          </g>
        </Radial>
      </g>
    </svg>
  );
}
