"use client";

import { useEffects } from "@/context/EffectsContext";
import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";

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
  const { reduced } = useEffects();
  const cardRef = useRef<HTMLDivElement>(null);

  const frame = useRef<number | null>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => () => {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
  }, []);

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || reduced) return;
    pointer.current.x = event.clientX;
    pointer.current.y = event.clientY;
    if (frame.current === null) frame.current = requestAnimationFrame(paint);
  }

  function paint() {
    frame.current = null;
    const el = cardRef.current;
    const rect = el?.parentElement?.getBoundingClientRect();
    if (!el || !rect?.width || !rect.height) return;
    const px = (pointer.current.x - rect.left) / rect.width;
    const py = (pointer.current.y - rect.top) / rect.height;
    const tiltY = (px - 0.5) * maxTilt * 2;
    const tiltX = (0.5 - py) * maxTilt * 1.8;
    el.style.setProperty("--card-rx", `${tiltX.toFixed(2)}deg`);
    el.style.setProperty("--card-ry", `${tiltY.toFixed(2)}deg`);
    el.style.setProperty("--card-gx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--card-gy", `${(py * 100).toFixed(1)}%`);
    el.style.setProperty("--card-glare", glareColor);
  }

  function handleLeave() {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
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
