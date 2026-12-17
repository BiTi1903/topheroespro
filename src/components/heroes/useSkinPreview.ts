import { useEffect, useState } from "react";
import { outfitArt, type HeroSkin } from "@/data/hero-skins";
import { skinArt, type Skin } from "@/data/skins";

type Preview = Skin | HeroSkin;

export function modelSrc(skin: Preview) {
  return "hero" in skin ? outfitArt(skin, 512) : skinArt(skin, 416);
}

export function backdropSrc(skin: Preview) {
  return `/images/seasons/chronicle/${skin.scene}-480.webp`;
}

function decode(src: string) {
  const image = new Image();
  image.fetchPriority = "high";
  image.src = src;
  return image.decode();
}

// Keep navigation responsive while swapping the art, pose, halo and stats together.
export function useSkinPreview<T extends Preview>(target: T | undefined, gallery = false) {
  const [ready, setReady] = useState(target);
  const changedHero = !gallery && target && "hero" in target && ready && "hero" in ready
    && target.hero.id !== ready.hero.id;
  const shown = !target || !ready || changedHero ? target : ready;

  useEffect(() => {
    if (!target || shown === target || !shown) {
      if (ready !== target) setReady(target);
      return;
    }
    let current = true;
    const images = [decode(modelSrc(target))];
    if (gallery && target.scene !== shown.scene) images.push(decode(backdropSrc(target)));
    // A failed asset must not leave the previous skin selected indefinitely.
    Promise.allSettled(images).then(() => {
      if (current) setReady(target);
    });
    return () => { current = false; };
  }, [target, ready, shown, gallery]);

  return shown;
}
