"use client";

import { useEffect } from "react";
import { useEffects } from "@/context/EffectsContext";

// One short, local flare for primary actions and selection controls.
export default function Impact() {
  const { reduced } = useEffects();
  useEffect(() => {
    if (reduced || !Element.prototype.animate) return;
    const flare = document.createElement("span");
    flare.className = "impact";
    flare.setAttribute("aria-hidden", "true");
    const count = window.matchMedia("(pointer: coarse)").matches ? 4 : 7;
    const sparks = Array.from({ length: count }, () => flare.appendChild(document.createElement("i")));
    document.body.appendChild(flare);

    function activate(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const control = event.target.closest(".btn-fantasy-gold, .btn-ghost, main button[aria-pressed], .gate, .formation-flip, .gallery-arrow, .tool-card, .realm-paths a, .film-list a, .atlas-film");
      if (!control || control.matches(":disabled")) return;
      const box = event.detail ? null : control.getBoundingClientRect();
      flare.style.left = (box ? box.left + box.width / 2 : event.clientX) + "px";
      flare.style.top = (box ? box.top + box.height / 2 : event.clientY) + "px";
      sparks.forEach((spark, i) => {
        const distance = 25 + Math.random() * 40;
        const rotate = `rotate(${i * 360 / count}deg)`;
        spark.getAnimations().forEach(animation => animation.cancel());
        spark.animate([
          { transform: `${rotate} translateY(-5px) scale(1)`, opacity: 1 },
          { transform: `${rotate} translateY(-${distance}px) scale(.15)`, opacity: 0 },
        ], { duration: 170 + distance * 2, easing: "cubic-bezier(.1,.65,.25,1)" });
      });
    }
    document.addEventListener("click", activate, true);
    return () => {
      document.removeEventListener("click", activate, true);
      flare.remove();
    };
  }, [reduced]);
  return null;
}
