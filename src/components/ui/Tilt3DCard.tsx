"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glareColor?: string;
}

export default function Tilt3DCard({
  children,
  className = "",
  maxTilt = 9,
  glareColor = "rgba(255, 232, 168, 0.34)",
}: Tilt3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    if (
      event.pointerType !== "mouse" ||
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const tiltY = (px - 0.5) * maxTilt * 2;
    const tiltX = (0.5 - py) * maxTilt * 1.8;
    el.style.setProperty("--card-rx", `${tiltX.toFixed(2)}deg`);
    el.style.setProperty("--card-ry", `${tiltY.toFixed(2)}deg`);
    el.style.setProperty("--card-gx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--card-gy", `${(py * 100).toFixed(1)}%`);
    el.style.setProperty("--card-glare", glareColor);
  }

  function handleLeave() {
    const el = cardRef.current;
    if (!el) return;
    el.style.removeProperty("--card-rx");
    el.style.removeProperty("--card-ry");
    el.style.removeProperty("--card-gx");
    el.style.removeProperty("--card-gy");
  }

  return (
    <div className="tilt-3d-wrap h-full">
      <div
        ref={cardRef}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        className={`tilt-3d-card relative h-full ${className}`}
      >
        <div className="tilt-3d-glare pointer-events-none absolute inset-0 z-10 rounded-[inherit]" aria-hidden="true" />
        {children}
      </div>
    </div>
  );
}
