"use client";

import { useEffect } from "react";

const SELECTOR = ".skeleton, .crystal-tower, .formation-slot .stage-figure, .atlas-map, .page-banner, .vista, .chest-selected, .banner-art, .btn-fantasy-gold, .sunlight, .frame-run, .shine-sweep, .text-gold-shimmer, .animate-kenburns, .ember, .gold-mote, .stage-light, .stage-floor, .ph-rays, .ph-edge, .enemy-cue";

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
    function track(node: Node, added: boolean) {
      if (!(node instanceof Element)) return;
      const update = (element: Element) => {
        if (added) io.observe(element);
        else io.unobserve(element);
      };
      if (node.matches(SELECTOR)) update(node);
      node.querySelectorAll(SELECTOR).forEach(update);
    }
    track(document.body, true);
    const mo = new MutationObserver(records => {
      for (const record of records) {
        record.removedNodes.forEach(node => track(node, false));
        record.addedNodes.forEach(node => track(node, true));
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}
