"use client";

import type { HeroFactionId } from "@/data/heroes";

interface Props {
  faction: HeroFactionId;
  size?: number;
  className?: string;
}

/** Logo 3 hệ chính thức: Liên Minh (Khiên xanh), Thiên Nhiên (Lá xanh), Bộ Tộc (Ngọn lửa đỏ cam) */
export default function FactionLogo({ faction, size = 24, className = "" }: Props) {
  if (faction === "league") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        className={`shrink-0 ${className}`}
        aria-label="Logo Liên Minh"
      >
        <defs>
          <linearGradient id="lg-shield" x1="20" y1="4" x2="20" y2="36" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8CE6FF" />
            <stop offset="0.45" stopColor="#48A8F8" />
            <stop offset="1" stopColor="#1D6AC4" />
          </linearGradient>
        </defs>
        {/* Outer dark-navy shield outline */}
        <path
          d="M20 3.5L26 8.5L33 7.5L35.5 14V25.5L20 36.5L4.5 25.5V14L7 7.5L14 8.5L20 3.5Z"
          fill="#102944"
          stroke="#102944"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Inner bright blue shield body */}
        <path
          d="M20 6.5L25.2 10.8L31.5 10L33 14.8V24.2L20 33.4L7 24.2V14.8L8.5 10L14.8 10.8L20 6.5Z"
          fill="url(#lg-shield)"
        />
        {/* Upper crown chevron */}
        <path
          d="M7.5 16.5L13.8 16.5L20 22L26.2 16.5L32.5 16.5"
          stroke="#102944"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Central diamond */}
        <path d="M20 11.2L23.2 14.5L20 17.8L16.8 14.5L20 11.2Z" fill="#D8F6FF" stroke="#102944" strokeWidth="1.6" />
        {/* Inner shield rim highlight */}
        <path
          d="M11 20.5V23.8L20 30L29 23.8V20.5"
          stroke="#D8F6FF"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.7"
        />
      </svg>
    );
  }

  if (faction === "nature") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        className={`shrink-0 ${className}`}
        aria-label="Logo Thiên Nhiên"
      >
        <defs>
          <linearGradient id="nt-leaf" x1="8" y1="32" x2="34" y2="6" gradientUnits="userSpaceOnUse">
            <stop stopColor="#5EC428" />
            <stop offset="0.55" stopColor="#9CE638" />
            <stop offset="1" stopColor="#D8FF6B" />
          </linearGradient>
        </defs>
        {/* Organic leaf silhouette with dark forest outline */}
        <path
          d="M9.5 32.5C6.5 28 6.5 19.5 12 14.5C15 11.8 19 11.5 23.5 10.2C27.5 9 31.2 6.5 33.2 5C34.2 11.5 33 20.5 27.2 26.8C22.2 32.2 15.2 33.8 9.5 32.5Z"
          fill="url(#nt-leaf)"
          stroke="#274E13"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Leaf vein */}
        <path
          d="M9.5 32.5C13.5 25.5 19 20.5 26 15.5"
          stroke="#274E13"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        {/* Highlight curve */}
        <path
          d="M12.5 19.5C15 15.5 19.5 13.8 26.5 11.5"
          stroke="#ECFFB0"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.8"
        />
      </svg>
    );
  }

  // Horde (Bộ Tộc) — Fiery red-orange tribal crest
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      className={`shrink-0 ${className}`}
      aria-label="Logo Bộ Tộc"
    >
      <defs>
        <linearGradient id="hd-flame" x1="20" y1="4" x2="20" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FF9E64" />
          <stop offset="0.5" stopColor="#F25C36" />
          <stop offset="1" stopColor="#B92519" />
        </linearGradient>
      </defs>
      {/* Tribal horned/flame crest */}
      <path
        d="M20 4L25.5 12.5L31.5 9.5L30 18.5L34 23L27.5 33L20 36L12.5 33L6 23L10 18.5L8.5 9.5L14.5 12.5L20 4Z"
        fill="url(#hd-flame)"
        stroke="#4A0D0A"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Inner dark cutout triangle */}
      <path
        d="M20 12.5L26.5 22L20 26L13.5 22L20 12.5Z"
        fill="#4A0D0A"
      />
      {/* Glowing ember diamond center */}
      <path d="M20 16.5L22.8 20.5L20 23.5L17.2 20.5L20 16.5Z" fill="#FFB87A" />
      {/* Lower tribal fangs */}
      <path d="M14.5 30.5L16.8 26.5L19 31.5" stroke="#4A0D0A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M25.5 30.5L23.2 26.5L21 31.5" stroke="#4A0D0A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
