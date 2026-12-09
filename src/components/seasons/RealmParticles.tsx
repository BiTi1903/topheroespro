"use client";

import { useEffect, useRef } from "react";

export type RealmKey = "atlas" | "s1" | "s2" | "s3" | "s4" | "s5";

interface Particle {
  x: number;
  y: number;
  z: number; // 0.3 (far) -> 1.4 (near) for 3D depth parallax
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  color: string;
}

const REALM_PALETTES: Record<
  RealmKey,
  { colors: string[]; vx: [number, number]; vy: [number, number]; count: number; streak?: boolean }
> = {
  atlas: {
    colors: ["#FFE8A3", "#C7B8FF", "#FFFFFF"],
    vx: [-0.22, 0.22],
    vy: [-0.45, -0.12],
    count: 58,
  },
  s1: {
    colors: ["#F4C47A", "#E68A45", "#FFE6B3"],
    vx: [0.45, 1.25],
    vy: [-0.28, 0.14],
    count: 62,
  },
  s2: {
    colors: ["#EAF7FF", "#B6E2FA", "#FF9A44"],
    vx: [-0.35, 0.35],
    vy: [0.4, 1.15],
    count: 68,
  },
  s3: {
    colors: ["#F4BB72", "#FF9248", "#D3A6FF"],
    vx: [-0.25, 0.25],
    vy: [-0.85, -0.25],
    count: 60,
  },
  s4: {
    colors: ["#E4F5F2", "#7CE0E0", "#FFFFFF"],
    vx: [0.95, 2.1],
    vy: [0.35, 0.95],
    count: 72,
    streak: true,
  },
  s5: {
    colors: ["#FFF7DC", "#FFFFFF", "#F3D282"],
    vx: [-0.18, 0.28],
    vy: [-0.42, -0.1],
    count: 54,
  },
};

interface RealmParticlesProps {
  realm: RealmKey;
  pointerRef: React.RefObject<{ dx: number; dy: number; x: number; y: number; active: boolean }>;
}

export default function RealmParticles({ realm, pointerRef }: RealmParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const cfg = REALM_PALETTES[realm];
    const rand = (min: number, max: number) => min + Math.random() * (max - min);

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const particles: Particle[] = Array.from({ length: cfg.count }, (_, idx) => {
      const z = rand(0.35, 1.35);
      // For S2, ~18% of particles are warm embers rising from behind the gate
      const isS2Ember = realm === "s2" && idx % 6 === 0;
      const color = isS2Ember
        ? "#FF8C3B"
        : cfg.colors[idx % (realm === "s2" ? 2 : cfg.colors.length)];
      return {
        x: Math.random() * (width || 1200),
        y: Math.random() * (height || 800),
        z,
        vx: rand(cfg.vx[0], cfg.vx[1]) * z,
        vy: (isS2Ember ? rand(-0.9, -0.35) : rand(cfg.vy[0], cfg.vy[1])) * z,
        size: rand(1.3, 3.6) * z,
        alpha: rand(0.28, 0.85),
        phase: rand(0, Math.PI * 2),
        color,
      };
    });

    const tick = (now: number) => {
      ctx.clearRect(0, 0, width, height);
      const ptr = pointerRef.current;
      const px = ptr ? ptr.dx : 0;
      const py = ptr ? ptr.dy : 0;

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        // Gentle cursor wind repulsion in 3D space
        if (ptr && ptr.active) {
          const sx = p.x + px * -36 * p.z;
          const sy = p.y + py * -26 * p.z;
          const dx = sx - ptr.x;
          const dy = sy - ptr.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 19000 && distSq > 1) {
            const force = (1 - distSq / 19000) * 0.45 * p.z;
            p.x += (dx / Math.sqrt(distSq)) * force;
            p.y += (dy / Math.sqrt(distSq)) * force;
          }
        }

        // Wrap around edges
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;

        // 3D depth parallax offset
        const drawX = p.x + px * -42 * p.z;
        const drawY = p.y + py * -28 * p.z;
        const twinkle = 0.7 + 0.3 * Math.sin(now * 0.0025 + p.phase);

        ctx.save();
        ctx.globalAlpha = p.alpha * twinkle;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = p.size * 3.2;

        if (cfg.streak) {
          ctx.strokeStyle = p.color;
          ctx.lineWidth = Math.max(1, p.size * 0.55);
          ctx.beginPath();
          ctx.moveTo(drawX, drawY);
          ctx.lineTo(drawX - p.vx * 5, drawY - p.vy * 5);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(drawX, drawY, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [realm, pointerRef]);

  return (
    <canvas
      ref={canvasRef}
      className="realm-particles"
      aria-hidden="true"
    />
  );
}
