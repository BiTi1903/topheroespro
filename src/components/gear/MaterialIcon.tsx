"use client";

import NextImage from "next/image";
import type { MaterialId } from "@/data/gear";
import { MATERIALS } from "@/data/gear";

interface Props {
  id: MaterialId | "wood" | "stone" | "dragon";
  size?: number;
  className?: string;
}

const EXTRA_IMAGES: Record<string, string> = {
  wood: "/images/go.png",
  stone: "/images/da.png",
  dragon: "/images/tinhchatrong.png",
};

export default function MaterialIcon({ id, size = 36, className = "" }: Props) {
  const imgSrc = id in EXTRA_IMAGES ? EXTRA_IMAGES[id] : MATERIALS[id as MaterialId]?.image;

  if (imgSrc) {
    return (
      <NextImage unoptimized
        key={imgSrc}
        src={imgSrc}
        alt={id}
        width={size}
        height={size}
        loading="eager"
        className={`shrink-0 object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)] ${className}`}
        style={{ width: size, height: size }}
      />
    );
  }

  // Custom fantasy SVG icons matching the Google Sheet's exact item icons
  switch (id) {
    case "goldBar":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
          <defs>
            <linearGradient id="gb" x1="4" y1="8" x2="36" y2="34" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFF0A6" />
              <stop offset="0.45" stopColor="#F5B82E" />
              <stop offset="1" stopColor="#9C6210" />
            </linearGradient>
          </defs>
          <path d="M9 13L29 8L35 16L15 21L9 13Z" fill="#FFE680" stroke="#4D2E05" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M5 24L9 13L15 21L11 32L5 24Z" fill="#D98F16" stroke="#4D2E05" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M11 32L15 21L35 16L31 27L11 32Z" fill="url(#gb)" stroke="#4D2E05" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M17 16L27 13.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
        </svg>
      );

    case "legendaryStone":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
          <defs>
            <linearGradient id="ls" x1="20" y1="3" x2="20" y2="37" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFE082" />
              <stop offset="0.5" stopColor="#F97316" />
              <stop offset="1" stopColor="#9A3412" />
            </linearGradient>
          </defs>
          <polygon points="20,3 34,13 30,34 10,34 6,13" fill="url(#ls)" stroke="#431407" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="20,8 29,15 26,29 14,29 11,15" fill="#FDBA74" opacity="0.5" />
          <path d="M20 3V34M6 13L20 18L34 13" stroke="#FFF7ED" strokeWidth="1.3" opacity="0.65" />
        </svg>
      );

    case "mythicalStone":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
          <defs>
            <linearGradient id="ms" x1="20" y1="2" x2="20" y2="38" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FDA4AF" />
              <stop offset="0.45" stopColor="#E11D48" />
              <stop offset="1" stopColor="#4C0519" />
            </linearGradient>
          </defs>
          <polygon points="20,2 34,12 31,34 20,38 9,34 6,12" fill="url(#ms)" stroke="#3B0714" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="20,9 28,15 25,29 20,32 15,29 12,15" fill="#FECDD3" opacity="0.45" />
          <path d="M20 2V38M6 12L20 19L34 12" stroke="#FFE4E6" strokeWidth="1.3" opacity="0.7" />
        </svg>
      );

    case "exclusiveShard":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
          <defs>
            <linearGradient id="es" x1="8" y1="4" x2="32" y2="36" gradientUnits="userSpaceOnUse">
              <stop stopColor="#E9D5FF" />
              <stop offset="0.5" stopColor="#9333EA" />
              <stop offset="1" stopColor="#3B0764" />
            </linearGradient>
          </defs>
          <path d="M20 3L33 17L20 37L7 17L20 3Z" fill="url(#es)" stroke="#2E1065" strokeWidth="2" strokeLinejoin="round" />
          <path d="M20 3L26 17L20 37L14 17L20 3Z" fill="#C084FC" opacity="0.45" />
          <path d="M7 17H33" stroke="#F3E8FF" strokeWidth="1.4" opacity="0.7" />
        </svg>
      );

    case "ironCore":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
          <defs>
            <radialGradient id="ic" cx="50%" cy="45%" r="50%">
              <stop stopColor="#FEF08A" />
              <stop offset="0.5" stopColor="#EA580C" />
              <stop offset="1" stopColor="#7C2D12" />
            </radialGradient>
          </defs>
          <circle cx="20" cy="20" r="15" fill="#334155" stroke="#0F172A" strokeWidth="2.2" />
          <circle cx="20" cy="20" r="10.5" fill="url(#ic)" stroke="#431407" strokeWidth="1.5" />
          <path d="M20 4V9M20 31V36M4 20H9M31 20H36" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="17" cy="17" r="3" fill="#FFFBEB" opacity="0.65" />
        </svg>
      );

    case "blueThread":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
          <ellipse cx="20" cy="20" rx="14" ry="8" transform="rotate(-30 20 20)" stroke="#38BDF8" strokeWidth="2.6" />
          <ellipse cx="20" cy="20" rx="14" ry="8" transform="rotate(30 20 20)" stroke="#60A5FA" strokeWidth="2.6" />
          <ellipse cx="20" cy="20" rx="14" ry="7" transform="rotate(90 20 20)" stroke="#93C5FD" strokeWidth="2.2" opacity="0.85" />
          <circle cx="20" cy="20" r="4.5" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.8" />
        </svg>
      );

    case "goldIngot":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
          <defs>
            <linearGradient id="gi" x1="6" y1="10" x2="34" y2="30" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FEF08A" />
              <stop offset="0.5" stopColor="#D97706" />
              <stop offset="1" stopColor="#78350F" />
            </linearGradient>
          </defs>
          <rect x="6" y="13" width="28" height="15" rx="6" transform="rotate(-20 20 20)" fill="url(#gi)" stroke="#451A03" strokeWidth="2" />
          <ellipse cx="10.5" cy="23.5" rx="3.5" ry="6.8" transform="rotate(-20 10.5 23.5)" fill="#FDE047" stroke="#451A03" strokeWidth="1.6" />
          <path d="M16 17L28 12.8" stroke="#FFFBEB" strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
        </svg>
      );

    case "redVial":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
          <defs>
            <radialGradient id="rv" cx="45%" cy="55%" r="55%">
              <stop stopColor="#FDA4AF" />
              <stop offset="0.45" stopColor="#E11D48" />
              <stop offset="1" stopColor="#881337" />
            </radialGradient>
          </defs>
          <rect x="16" y="4" width="8" height="5" rx="1.5" fill="#D97706" stroke="#451A03" strokeWidth="1.6" />
          <path d="M17 9H23V14L30 22C32 24.5 31.5 33 20 35C8.5 33 8 24.5 10 22L17 14V9Z" fill="url(#rv)" stroke="#4C0519" strokeWidth="2" strokeLinejoin="round" />
          <path d="M14 23C14 20.5 16 18.5 17.5 17.5" stroke="#FFE4E6" strokeWidth="2" strokeLinecap="round" opacity="0.75" />
        </svg>
      );

    default:
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
          <rect x="6" y="6" width="28" height="28" rx="6" fill="#475569" stroke="#CBD5E1" strokeWidth="2" />
        </svg>
      );
  }
}
