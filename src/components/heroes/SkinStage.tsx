import { outfitArt, type HeroSkin } from "@/data/hero-skins";
import { skinArt, type Skin } from "@/data/skins";
import { skinPlacement } from "@/data/skin-poses";
import { modelSrc } from "./useSkinPreview";
import { StageLight } from "./HeroStage";

export default function SkinStage({ skin, compact = false }: { skin: HeroSkin | Skin; compact?: boolean }) {
  const heroSkin = "hero" in skin;
  const src = modelSrc(skin);
  const realm = heroSkin ? skin.hero.faction : skin.scene;
  const view = compact ? "outfit-model" : "gallery-model";
  return (
    <div className={`skin-stage ${view} fr-${realm}`} style={skinPlacement(skin.id, heroSkin ? 74 : 78)}>
      {heroSkin && <StageLight skin={skin}/>}
      {compact ? <span className="stage-floor" aria-hidden/> : (
        <div className={`skin-plinth fr-${realm}`} aria-hidden><StageLight/></div>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img key={src} className="stage-figure skin-model" draggable={false} decoding="sync" fetchPriority="high"
        src={src} alt={skin.name} onError={event => {
          const img = event.currentTarget;
          if (img.getAttribute("src") === src) img.src = heroSkin ? outfitArt(skin) : skinArt(skin);
        }}/>
    </div>
  );
}
