"use client";

import { useEffects } from "@/context/EffectsContext";
import { useEffect, useRef } from "react";

import type { ChronicleId } from "@/data/seasons";

export type RealmKey = "atlas" | ChronicleId;

interface Particle {
  x: number;
  y: number;
  z: number; // 0.3 (far) -> 1.4 (near) for 3D depth parallax
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  tint: number;
  accent: boolean;
}

const REALM_PALETTES: Record<
  RealmKey,
  { colors: string[]; vx: [number, number]; vy: [number, number]; count: number; streak?: boolean }
> = {
  atlas: {
    colors: ["#FFBE47", "#FFE496", "#FFFFFF"],
    vx: [-0.22, 0.22],
    vy: [-0.45, -0.12],
    count: 58,
  },
  s0: {
    colors: ["#61EFFF", "#BBFFFF", "#FFEC8C"],
    vx: [-0.2, 0.2],
    vy: [-0.64, -0.18],
    count: 48,
  },
  s1: {
    colors: ["#F4C47A", "#E68A45", "#FFE6B3"],
    vx: [0.45, 1.25],
    vy: [-0.28, 0.14],
    count: 62,
  },
  s2: {
    colors: ["#EAF7FF", "#B6E2FA", "#A7EDFF"],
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

export default function RealmParticles({ realm }: { realm: RealmKey }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { reduced } = useEffects();

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = canvas?.parentElement;
    if (reduced || !canvas || !stage) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const opening = stage.id === "trang-chu";
    const backdrop = stage.closest(".home-deck") ? null : stage.querySelector<HTMLElement>(".scene-art, .banner-art, .chronicle-cover img, .chronicle-banner > img");
    const config = REALM_PALETTES[realm];
    const random = (min: number, max: number) => min + Math.random() * (max - min);
    const particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let visible = false;
    let scrolling = false;
    let resumeTimer: number | undefined;
    let dx = 0;
    let dy = 0;
    let windX = 0;
    let windY = 0;
    const trail: { x:number; y:number; born:number }[] = [];
    let pointerX = 0;
    let pointerY = 0;
    let pointerMoved = false;

    // Pre-render the halo once per color, instead of blurring every particle every frame.
    const halos = config.colors.map(color => {
      const sprite = document.createElement("canvas");
      sprite.width = sprite.height = 36;
      const brush = sprite.getContext("2d")!;
      const glow = brush.createRadialGradient(18, 18, 0, 18, 18, 18);
      glow.addColorStop(0, "#fffbe1");
      glow.addColorStop(0.15, color);
      glow.addColorStop(0.32, color + "70");
      glow.addColorStop(1, color + "00");
      brush.fillStyle = glow;
      brush.fillRect(0, 0, 36, 36);
      return sprite;
    });

    // Reuse one small texture per scene. Draw highlights on just a few of the
    // existing particles so the weather stays within the same particle budget.
    const detail = document.createElement("canvas");
    detail.width = detail.height = 48;
    const pen = detail.getContext("2d")!;
    pen.translate(24, 24);
    pen.fillStyle = config.colors[1];
    if (realm === "s1") {
      pen.fill(new Path2D("M-19 10Q-15 -10 19 -10Q10 11 -19 10"));
      pen.strokeStyle = "#ca652c";
      pen.stroke(new Path2D("M-21 11Q0 3 14 -7"));
    } else if (realm === "s2") {
      pen.strokeStyle = "#edfbff";
      pen.lineWidth = 2.4;
      for (let n = 0; n < 6; n++) {
        pen.stroke(new Path2D("M0 0V-21M-6 -15L0 -10L6 -15"));
        pen.rotate(Math.PI / 3);
      }
    } else {
      pen.fillStyle = realm === "s3" ? "#ffae72" : "#fffce3";
      pen.fill(new Path2D("M0 -23Q2 -2 18 0Q2 2 0 23Q-2 2 -18 0Q-2 -2 0 -23"));
    }

    const petal = document.createElement("canvas");
    if (opening) {
      petal.width = petal.height = 42;
      const brush = petal.getContext("2d")!;
      const tint = brush.createLinearGradient(8, 12, 24, 30);
      tint.addColorStop(0, "#ffdcc0");
      tint.addColorStop(.45, "#ff95a3");
      tint.addColorStop(1, "#db3a59");
      brush.fillStyle = tint;
      brush.fill(new Path2D("M2 29Q13 3 39 10Q27 36 2 29"));
      brush.fillStyle = "#ffdfa988";
      brush.fill(new Path2D("M4 28Q24 21 38 11Q23 24 4 28"));
    }
    const resize = () => {
      width = stage.clientWidth;
      height = stage.clientHeight;
      // Avoid allocating full device-resolution surfaces for small glowing sprites.
      const ratio = Math.min(1, window.devicePixelRatio || 1, Math.sqrt(540000 / Math.max(1, width * height)));
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.round(config.count * Math.min(1.2, 0.35 + width * height / 820000));
      particles.length = 0;
      for (let i = 0; i < count; i++) {
        const depth = random(0.35, 1.3);
        particles.push({
          x: random(0, width), y: random(0, height), z: depth,
          vx: random(...config.vx) * depth,
          vy: random(...config.vy) * depth,
          size: random(1.2, 3.1) * depth,
          alpha: random(0.42, 1),
          phase: random(0, Math.PI * 2),
          tint: i % halos.length,
          accent: i % 6 === 0,
        });
      }
    };
    const observer = new ResizeObserver(() => {
      if (visible && !scrolling && (width !== stage.clientWidth || height !== stage.clientHeight)) resize();
    });
    observer.observe(stage);
    const onMove = (event: PointerEvent) => {
      if (!visible || event.pointerType !== "mouse") return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      pointerMoved = true;
    };
    const reset = () => { dx = 0; dy = 0; pointerMoved = false; };
    stage.addEventListener("pointermove", onMove, { passive: true });
    stage.addEventListener("pointerleave", reset);

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      // Batch pointer samples and layout reads. Only update the background
      // and its particles once per visual frame, including on 120 Hz screens.
      if (now - last < 32) return;
      const delta = Math.min(3, (now - last) / 16.67);
      last = now;
      if (pointerMoved) {
        const box = stage.getBoundingClientRect();
        dx = (pointerX - box.left) / (box.width || 1) - .5;
        dy = (pointerY - box.top) / (box.height || 1) - .5;
        if (opening) trail.push({ x: (dx+.5)*width, y: (dy+.5)*height, born:now });
        pointerMoved = false;
      }
      if (Math.abs(dx - windX) + Math.abs(dy - windY) > .001) {
        const follow = 1 - Math.pow(.88, delta);
        windX += (dx - windX) * follow;
        windY += (dy - windY) * follow;
        backdrop?.style.setProperty("--pan-x", (-windX * 22).toFixed(2) + "px");
        backdrop?.style.setProperty("--pan-y", (-windY * 12).toFixed(2) + "px");
      }
      ctx.clearRect(0, 0, width, height);
      while (trail.length && now-trail[0].born > 460) trail.shift();
      for (const point of trail) {
        const age = (now-point.born)/460;
        const r = 13*(1-age);
        ctx.globalAlpha = .72*(1-age);
        ctx.drawImage(halos[1], point.x-r, point.y-r-age*18, r*2, r*2);
      }
      for (const p of particles) {
        const wave = Math.sin(now * .002 + p.phase);
        p.x += (p.vx + wave * .09) * delta;
        p.y += p.vy * delta;
        if (p.x < -30) p.x = width + 30;
        if (p.x > width + 30) p.x = -30;
        if (p.y < -24) p.y = height + 24;
        if (p.y > height + 24) p.y = -24;
        const x = p.x - windX * 62 * p.z;
        const y = p.y - windY * 45 * p.z;
        // Fade the particles behind the copy without a full-screen CSS mask.
        const fade = .6 + .4 * Math.min(1, p.x / Math.max(1, width * .48));
        ctx.globalAlpha = p.alpha * fade * (.68 + .32 * wave);
        if (opening && p.accent && p.tint === 0 && p.z > .76) {
          const size = 13 * p.z;
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(p.phase + wave * .65);
          ctx.scale(1, Math.cos(now * .0014 + p.phase));
          ctx.drawImage(petal, -size, -size, 2 * size, 2 * size);
          ctx.restore();
        } else if (config.streak) {
          ctx.strokeStyle = config.colors[p.tint];
          ctx.lineWidth = p.size * .45;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x - p.vx * 6, y - p.vy * 6);
          ctx.stroke();
        } else {
          const radius = p.size * 4;
          ctx.drawImage(halos[p.tint], x - radius, y - radius, 2 * radius, 2 * radius);
          if (p.accent) {
            const size = (5 + p.z * 4) * (1 + wave * .28);
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(p.phase + now * .00045);
            ctx.drawImage(detail, -size, -size, size * 2, size * 2);
            ctx.restore();
          }
        }
      }
    };

    const sync = () => {
      cancelAnimationFrame(frame);
      if (visible && !scrolling && !document.hidden) {
        if (width !== stage.clientWidth || height !== stage.clientHeight) resize();
        frame = requestAnimationFrame(tick);
      }
    };
    // Leave the last frame in place while the compositor scrolls the page.
    const resume = () => {
      scrolling = false;
      sync();
    };
    const onScroll = () => {
      if (!visible) return;
      if (!scrolling) {
        scrolling = true;
        cancelAnimationFrame(frame);
      }
      window.clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(resume, 120);
    };
    const viewport = new IntersectionObserver(([entry]) => {
      // Adjacent scenes share an edge. A zero-area intersection
      // must not keep the next full-screen canvas running in the background.
      visible = entry.isIntersecting && entry.intersectionRatio >= .01;
      sync();
    }, { threshold: .01 });
    viewport.observe(canvas);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      viewport.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(resumeTimer);
      document.removeEventListener("visibilitychange", sync);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", reset);
      backdrop?.style.removeProperty("--pan-x");
      backdrop?.style.removeProperty("--pan-y");
      cancelAnimationFrame(frame);
    };
  }, [realm, reduced]);

  return <canvas ref={canvasRef} className="weather" aria-hidden="true" />;
}
