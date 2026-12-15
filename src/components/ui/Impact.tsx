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
    const sparks = Array.from({ length: 10 }, () => flare.appendChild(document.createElement("i")));
    document.body.appendChild(flare);

    function activate(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const control = event.target.closest(".btn-fantasy-gold, .btn-ghost, main button[aria-pressed], .gate, .formation-flip, .gallery-arrow, .tool-card, .realm-paths a, .film-list a, .atlas-film");
      if (!control || control.matches(":disabled")) return;
      const box = control.getBoundingClientRect();
      flare.style.left = (event.detail ? event.clientX : box.left + box.width / 2) + "px";
      flare.style.top = (event.detail ? event.clientY : box.top + box.height / 2) + "px";
      sparks.forEach((spark, i) => {
        const distance = 25 + Math.random() * 40;
        const rotate = `rotate(${i * 36}deg)`;
        spark.getAnimations().forEach(animation => animation.cancel());
        spark.animate([
          { transform: `${rotate} translateY(-5px) scale(1)`, opacity: 1 },
          { transform: `${rotate} translateY(-${distance}px) scale(.15)`, opacity: 0 },
        ], { duration: 350 + distance * 3, easing: "cubic-bezier(.1,.65,.25,1)" });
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
