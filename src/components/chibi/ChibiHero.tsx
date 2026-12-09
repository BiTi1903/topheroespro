type Kind = "knight" | "mage" | "ranger";

interface Props {
  kind?: Kind;
  color?: string; // màu chủ đạo (áo, mũ)
  size?: number;
  className?: string;
}

const INK = "#2b2350";
const SKIN = "#ffe0c7";

/**
 * Anh hùng chibi tự vẽ (SVG thuần, không dùng hình của game).
 * Đầu to, thân nhỏ, mắt tròn long lanh.
 */
export default function ChibiHero({ kind = "knight", color = "#4f8cff", size = 160, className }: Props) {
  return (
    <svg
      viewBox="0 0 200 220"
      width={size}
      height={(size * 220) / 200}
      className={className}
      role="img"
      aria-label={kind === "knight" ? "Hiệp sĩ chibi" : kind === "mage" ? "Pháp sư chibi" : "Cung thủ chibi"}
    >
      {/* bóng dưới chân */}
      <ellipse cx="100" cy="210" rx="52" ry="8" fill={INK} opacity="0.15" />

      {/* vũ khí phía sau */}
      {kind === "knight" && (
        <g transform="rotate(-25 150 150)">
          <rect x="146" y="70" width="12" height="90" rx="4" fill="#e9eef7" stroke={INK} strokeWidth="5" />
          <rect x="134" y="155" width="36" height="10" rx="5" fill="#ffc94a" stroke={INK} strokeWidth="5" />
          <rect x="147" y="165" width="10" height="22" rx="4" fill="#8a5a3c" stroke={INK} strokeWidth="5" />
        </g>
      )}
      {kind === "mage" && (
        <g>
          <rect x="150" y="80" width="10" height="120" rx="5" fill="#8a5a3c" stroke={INK} strokeWidth="5" />
          <circle cx="155" cy="72" r="16" fill="#9b7bff" stroke={INK} strokeWidth="5" />
          <circle cx="150" cy="67" r="5" fill="#fff" opacity="0.8" />
        </g>
      )}
      {kind === "ranger" && (
        <g>
          <path d="M150 70 Q190 135 150 200" fill="none" stroke="#8a5a3c" strokeWidth="9" strokeLinecap="round" />
          <path d="M150 70 Q190 135 150 200" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" opacity="0.4" />
          <line x1="150" y1="70" x2="150" y2="200" stroke={INK} strokeWidth="2.5" />
        </g>
      )}

      {/* thân */}
      <path d="M62 200 Q60 150 100 145 Q140 150 138 200 Z" fill={color} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      <path d="M100 150 L100 200" stroke={INK} strokeWidth="4" opacity="0.25" />
      <rect x="70" y="178" width="60" height="9" rx="4" fill="#ffc94a" stroke={INK} strokeWidth="4" />
      {/* tay */}
      <circle cx="62" cy="178" r="11" fill={SKIN} stroke={INK} strokeWidth="5" />
      <circle cx="140" cy="172" r="11" fill={SKIN} stroke={INK} strokeWidth="5" />

      {/* đầu */}
      <circle cx="100" cy="92" r="62" fill={SKIN} stroke={INK} strokeWidth="5" />

      {/* mũ / tóc */}
      {kind === "knight" && (
        <g>
          <path d="M38 92 Q38 28 100 28 Q162 28 162 92 L150 92 Q148 66 100 64 Q52 66 50 92 Z" fill="#cfd8ea" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
          <rect x="94" y="30" width="12" height="36" rx="5" fill="#ffc94a" stroke={INK} strokeWidth="4" />
          <path d="M100 30 Q118 4 140 14 Q122 18 112 34 Z" fill={color} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        </g>
      )}
      {kind === "mage" && (
        <g>
          <path d="M32 82 Q100 66 168 82 Q150 92 100 90 Q50 92 32 82 Z" fill={color} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
          <path d="M58 80 L104 0 Q118 30 142 78 Z" fill={color} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
          <circle cx="102" cy="46" r="7" fill="#ffc94a" stroke={INK} strokeWidth="3" />
        </g>
      )}
      {kind === "ranger" && (
        <g>
          <path d="M38 96 Q34 30 100 30 Q166 30 162 96 Q150 70 122 62 Q100 76 72 64 Q46 74 38 96 Z" fill={color} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
          <path d="M150 50 L178 30 L168 62 Z" fill="#7fe0b5" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        </g>
      )}

      {/* mắt */}
      <g>
        <ellipse cx="78" cy="104" rx="10" ry="13" fill={INK} />
        <ellipse cx="122" cy="104" rx="10" ry="13" fill={INK} />
        <circle cx="82" cy="99" r="4" fill="#fff" />
        <circle cx="126" cy="99" r="4" fill="#fff" />
        <circle cx="75" cy="110" r="2" fill="#fff" />
        <circle cx="119" cy="110" r="2" fill="#fff" />
      </g>
      {/* má hồng + miệng */}
      <ellipse cx="62" cy="124" rx="10" ry="6" fill="#ff7aa8" opacity="0.55" />
      <ellipse cx="138" cy="124" rx="10" ry="6" fill="#ff7aa8" opacity="0.55" />
      <path d="M92 124 Q100 132 108 124" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
