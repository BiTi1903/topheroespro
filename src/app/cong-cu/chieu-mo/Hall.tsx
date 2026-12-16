import { memo } from "react";

// Each moving part has its own pivot in the scene. Only transforms animate.
function Hall() {
  return (
    <svg className="inn" viewBox="0 0 500 750" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#9ac5c9" />
          <stop offset=".59" stopColor="#ffebbb" />
          <stop offset="1" stopColor="#e5a166" />
        </linearGradient>
        <linearGradient id="stone" x2=".18" y2="1">
          <stop stopColor="#624135" />
          <stop offset=".6" stopColor="#a37756" />
          <stop offset="1" stopColor="#73503e" />
        </linearGradient>
        <linearGradient id="floor" x2="0" y2="1">
          <stop stopColor="#c68f59" />
          <stop offset="1" stopColor="#482c28" />
        </linearGradient>
        <linearGradient id="timber" x2=".12" y2="1">
          <stop stopColor="#442926" />
          <stop offset=".52" stopColor="#8e4e31" />
          <stop offset="1" stopColor="#553126" />
        </linearGradient>
        <linearGradient id="trim" x2=".23" y2="1">
          <stop stopColor="#dbab71" />
          <stop offset=".55" stopColor="#b17c4a" />
          <stop offset="1" stopColor="#8b5839" />
        </linearGradient>
        <pattern id="brick" patternUnits="userSpaceOnUse" width="144" height="84">
          <path
            d="M1 4 12 1h55l7 6-2 29-6 4H4L0 32ZM77 5l5-4h57l5 6v28l-7 5H80l-5-8zm-42 44 7-6h57l5 6v26l-7 7-54 1-9-6ZM0 43h26l5 8v24l-5 8H0m144-40h-29l-7 6v27l8 7h28"
            fill="#e4bd85"
            fillOpacity=".1"
            stroke="#492823"
            strokeWidth="2"
          />
          <path
            d="M6 8 13 5h43m24 5 4-4h30M40 55l6-7h40"
            fill="none"
            stroke="#fcdca1"
            strokeOpacity=".25"
            strokeWidth="3"
          />
        </pattern>
        <clipPath id="arch">
          <path d="M110 508V334a140 140 0 0 1 280 0v174Z" />
        </clipPath>
        <g id="lantern" stroke="#42251d" strokeWidth="4" strokeLinejoin="round">
          <path d="M0 0v47" />
          <circle cy="51" r="8" fill="none" />
          <path d="m-24 75 24-19 24 19-6 51-18 13-18-13Z" fill="#754028" />
          <path d="m-20 78 40-1-6 44-14 6-14-6Z" fill="#ffcc6a" />
          <path d="M0 76v49" strokeWidth="3" />
          <path d="m-13 85 4 23" stroke="#fff2bb" strokeWidth="5" />
          <path d="M-26 75h52" stroke="#9b5836" strokeWidth="6" />
        </g>
        <g id="banner">
          <path d="M0 0h55v115l-28 24-27-24Z" fill="#7e2925" stroke="#4b2a23" strokeWidth="4" />
          <path
            d="M6 0v111l21 19 22-19V0M27 108 13 80l14-22 14 22Z"
            fill="none"
            stroke="#c9904e"
            strokeWidth="3"
          />
          <path d="m27 68 6 12-6 15-6-15Z" fill="#f7bc65" />
        </g>
        <g id="door" stroke="#41251e" strokeWidth="3" strokeLinejoin="round">
          <path d="M45 309 137 324v187l-92 6Z" fill="url(#timber)" />
          <path d="m51 318 80 13v171l-81 4Z" fill="none" stroke="#bb7e48" strokeWidth="4" />
          <path d="M69 323v181m22-178v177m23-173v172" strokeOpacity=".65" />
          <path
            d="M62 353v42l-3 40m21-100 3 58m18 9 3 23v42m16-115 3 43"
            fill="none"
            stroke="#e9a16a"
            strokeWidth="2"
            opacity=".23"
          />
          {[337, 409, 479].map((y) => (
            <g key={y} transform={`translate(0 ${y})`}>
              <path d="M43-7H138V8H43Z" fill="#70402c" />
              <path d="M46-4h88" stroke="#bf8153" strokeWidth="2" />
              <circle cx="56" r="3.8" fill="#e7a54f" />
              <circle cx="126" r="3.8" fill="#e7a54f" />
            </g>
          ))}
          <path d="M135 325v184" stroke="#f0b979" strokeWidth="4" />
          <circle cx="118" cy="390" r="11" fill="#563326" />
          <ellipse cx="118" cy="399" rx="7" ry="11" fill="none" stroke="#ebb461" strokeWidth="4" />
          <circle cx="118" cy="388" r="5" fill="#d29545" />
        </g>
        <g id="bush">
          <path
            d="M0 0q22-68 47-80l-7 44q38-30 57-23l-32 37 24 3-25 29H0Z"
            fill="#354433"
            stroke="#30291d"
            strokeWidth="3"
          />
          <path d="M4-4 39-70 24-20 86-53 46-13" fill="#697242" />
          <path d="M17-21Q-9-83 8-99q19 14 19 58" fill="#52613c" />
        </g>
      </defs>
      <rect width="500" height="750" fill="url(#stone)" />
      <rect width="500" height="503" fill="url(#brick)" />
      <g clipPath="url(#arch)">
        <path fill="url(#sky)" d="M100 188h300v320H100z" />
        <g className="inn-clouds" fill="#fff5db" opacity=".81">
          <path d="M106 302q19-23 46-12 13-24 38-19 21 1 27 16 23-4 35 15Zm146-42q17-13 34-9 22-29 45-8 42-5 51 17Z" />
          <path d="M216 316h101l-26 4h-53zm-63 12h57l-17 4h-36Z" />
        </g>
        <g className="inn-birds" fill="none" stroke="#8d674f" strokeWidth="2.7" strokeLinecap="round">
          <path d="M177 309q7-4 11 2 5-8 12-6M193 298q5-4 9 0 4-5 8-5M168 295q5-3 10 1 3-6 8-5" />
        </g>
        <path d="m90 359 58-39 57 36 54-24 26 11 64-49 62 38v120H100" fill="#bb9990" />
        <path d="m277 366 72-72-17 35-21 9Z" fill="#e9c9a6" />
        <path d="m85 377 79-21 46 11 63-7 43-13 76 15v98H98" fill="#979370" />
        <g transform="translate(289 350)">
          {[
            [-17, 18],
            [-8, 32],
            [0, 48],
            [11, 26],
            [19, 16],
          ].map(([x, h]) => (
            <g key={x} transform={`translate(${x} ${-h})`}>
              <rect x="-4" width="9" height={h + 6} fill="#fff2c6" />
              <rect x="1" width="4" height={h + 6} fill="#d9a178" />
              <path d="M-6 0 0-13 7 0Z" fill="#526a86" />
              <path d="M-1 3v6" stroke="#906d5a" strokeWidth="2" />
            </g>
          ))}
          <path d="M0-60v-14" stroke="#685660" strokeWidth="1.3" />
          <path className="inn-flag" d="M0-74 19-69 0-65Z" fill="#ab4733" />
        </g>
        <path d="M98 406q227-115 314-19v122H98Z" fill="#b9b460" />
        <path d="M99 367q136 10 313 86v56H99Z" fill="#7e9658" />
        <path d="M98 411q80-41 156-4-101-8-156 42Zm204 9q88-79 105-46v128H259Z" fill="#5e794c" />
        <path d="M190 507q119-46 41-80-43-19 37-39-46 20-14 32 130 56 64 88Z" fill="#ebc584" />
        <path
          d="M98 460q57-7 95 15l-12 7 31 4-24 21H90Zm296-22-43 11 12 7-34 16 18 9-33 26h80Z"
          fill="#49643d"
        />
      </g>
      <path d="M92 510V334a158 158 0 1 1 316 0v176" stroke="#48281d" strokeWidth="42" fill="none" />
      {Array.from({ length: 13 }, (_, i) => (
        <g key={i} transform={`rotate(${((i - 6) * 180) / 13} 250 334)`}>
          <path
            d="m229 161 5-5h32l5 5-5 34h-32Z"
            fill={i % 3 === 0 ? "#d29c60" : "url(#trim)"}
            stroke="#68402a"
            strokeWidth="2.6"
          />
          <path d="M234 162h31m-29 29h28" stroke="#f0c28a" strokeWidth="3" />
        </g>
      ))}
      <path d="M223 150h54l-8 51h-38Z" fill="#a96d39" stroke="#57331f" strokeWidth="4" />
      <path d="m250 153 13 20-13 19-13-19Z" fill="#fdc873" stroke="#804724" strokeWidth="3" />
      <path d="M0 500h500v250H0Z" fill="url(#floor)" />
      <path d="M139 500H361L494 710H-4Z" fill="#f4b863" opacity=".51" />
      {[500, 517, 541, 574, 618, 676, 748].map((y, i) => (
        <g key={y} transform={`translate(0 ${y})`} strokeWidth={2 + i * 0.44}>
          <path d="M0 0h500" stroke="#573226" opacity=".72" />
          <path d="M6 3h484" stroke="#ffd289" opacity=".36" />
          {[-3, -2, -1, 0, 1, 2, 3].map((n) => (
            <path
              key={n}
              d={`M${250 + (n + (i % 2) * 0.5) * (80 + i * 16)} 1l${n * 10} ${[17, 24, 33, 44, 58, 72, 2][i]}`}
              stroke="#60382b"
              opacity=".6"
            />
          ))}
        </g>
      ))}
      {[false, true].map((side) => (
        <g key={String(side)} transform={side ? "translate(500 0) scale(-1 1)" : undefined}>
          <use href="#banner" x="8" y="112" />
          <path d="M0 0H49V507H0Z" fill="url(#timber)" stroke="#351e1a" strokeWidth="7" />
          <path d="M43 119v381M5 255v211" stroke="#ba7541" strokeWidth="4" />
          <path d="M30 331h84v176H26Zm-5-27h91v25H25Z" fill="url(#trim)" stroke="#4c291d" strokeWidth="4" />
          <use href="#door" className="inn-door" />
          <g transform="translate(48 128)">
            <use className="inn-lamp" href="#lantern" />
          </g>
          <g transform="translate(-25 553)">
            <path d="M6-112h72Q98-50 74 0H5Z" fill="url(#timber)" stroke="#36231c" strokeWidth="4" />
            <path d="M50-107q13 44 0 102" stroke="#552c1c" strokeWidth="3" fill="none" />
            <path d="M4-103h77l2 13H4ZM4-33h80l-3 13H4Z" fill="#584941" stroke="#302523" strokeWidth="3" />
            <use href="#bush" x="-2" y="10" />
          </g>
        </g>
      ))}
      <path d="M0 0h500v126H0Z" fill="url(#timber)" />
      <path
        d="M33 0v121M68-16l135 139M464 0v121M428-16 295 123M250 0v123"
        stroke="#381e18"
        strokeWidth="33"
      />
      <path d="M0 117h500v27H0Z" fill="#723d28" stroke="#381f1b" strokeWidth="5" />
      <path d="M0 138h500" stroke="#b17142" strokeWidth="3" />
    </svg>
  );
}
export default memo(Hall);
