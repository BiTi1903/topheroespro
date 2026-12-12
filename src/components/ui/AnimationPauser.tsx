"use client";

import { useEffect } from "react";

const SELECTOR = ".frame-run, .shine-sweep, .text-gold-shimmer, .animate-kenburns, .ember, .gold-mote, .pedestal-ring, .animate-bob, .ph-rays, .ph-edge, .slot-idle, .enemy-cue";

/**
 * Dừng các hiệu ứng lặp vô hạn khi phần tử nằm ngoài màn hình (gắn data-off),
 * để trình duyệt không phải vẽ lại liên tục những thứ người xem không thấy.
 */
export default function AnimationPauser() {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) e.target.removeAttribute("data-off");
          else e.target.setAttribute("data-off", "");
        }
      },
      { rootMargin: "120px" }
    );
    const seen = new WeakSet<Element>();
    const scan = () =>
      document.querySelectorAll(SELECTOR).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        io.observe(el);
      });
    scan();
    let raf = 0;
    const mo = new MutationObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(scan);
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}
