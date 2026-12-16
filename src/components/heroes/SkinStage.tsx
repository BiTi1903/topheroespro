import { outfitArt, type HeroSkin } from "@/data/hero-skins";
import { skinArt, type Skin } from "@/data/skins";
import { skinPlacement } from "@/data/skin-poses";
import { StageLight } from "./HeroStage";

export default function SkinStage({ skin, compact = false }: { skin: HeroSkin | Skin; compact?: boolean }) {
  const heroSkin = "hero" in skin;
  const realm = heroSkin ? skin.hero.faction : skin.scene;
  const view = compact ? "outfit-model" : "gallery-model";
  return (
    <div className={`skin-stage ${view} fr-${realm}`} style={skinPlacement(skin.id, heroSkin ? 74 : 78)}>
      {heroSkin && <StageLight skin={skin}/>}
      {compact ? <span className="stage-floor" aria-hidden/> : (
        <div className={`skin-plinth fr-${realm}`} aria-hidden><StageLight/></div>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="stage-figure skin-model" draggable={false} decoding="async" fetchPriority="high"
        src={heroSkin ? outfitArt(skin, 512) : skinArt(skin, 416)} alt={skin.name}/>
    </div>
  );
}
