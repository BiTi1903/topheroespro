"use client";

import { useEffect } from "react";

const BTN = ".btn-fantasy-gold, .btn-sun, .btn-ghost, .btn-white";

/**
 * Hiệu ứng tương tác dùng chung:
 * - bấm nút: vòng sáng + tia lửa vàng bắn ra (Web Animations API, tự xoá)
 * - rê chuột trên thẻ: ghi vị trí con trỏ vào --mx/--my để đốm sáng đi theo
 * Chỉ dùng transform/opacity; tắt khi người dùng bật giảm chuyển động.
 */
export default function GameFx() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const ease = "cubic-bezier(0.23, 1, 0.32, 1)";

    const burst = (x: number, y: number) => {
      const ring = document.createElement("span");
      ring.className = "fx-ring";
      ring.style.left = `${x}px`;
      ring.style.top = `${y}px`;
      document.body.appendChild(ring);
      ring
        .animate([{ transform: "scale(0.4)", opacity: 1 }, { transform: "scale(3.2)", opacity: 0 }], { duration: 480, easing: ease })
        .finished.finally(() => ring.remove());

      const n = 9;
      for (let i = 0; i < n; i++) {
        const s = document.createElement("span");
        s.className = "fx-spark";
        s.style.left = `${x}px`;
        s.style.top = `${y}px`;
        document.body.appendChild(s);
        const a = (i / n) * Math.PI * 2 + Math.random() * 0.5;
        const d = 26 + Math.random() * 26;
        s.animate(
          [
            { transform: "translate(0,0) scale(1)", opacity: 1 },
            { transform: `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d + 8}px) scale(0.2)`, opacity: 0 },
          ],
          { duration: 520 + Math.random() * 200, easing: ease }
        ).finished.finally(() => s.remove());
      }
    };

    const onDown = (e: PointerEvent) => {
      if (reduce.matches || e.button !== 0) return;
      const t = (e.target as Element | null)?.closest?.(BTN);
      if (t) burst(e.clientX, e.clientY);
    };

    let raf = 0;
    let last: PointerEvent | null = null;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      last = e;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const ev = last;
        if (!ev) return;
        const card = (ev.target as Element | null)?.closest?.(".card.card-hover") as HTMLElement | null;
        if (!card) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${ev.clientX - r.left}px`);
        card.style.setProperty("--my", `${ev.clientY - r.top}px`);
      });
    };

    document.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}
