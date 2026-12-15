import { Check } from "lucide-react";
import HeroStage from "@/components/heroes/HeroStage";
import type { HeroProfile } from "@/data/heroes";
import { skinsOf } from "@/data/hero-skins";
import { useLanguage } from "@/context/LanguageContext";
import { CommunityDialog } from "./MemberDialog";

export default function SkinPicker({ hero, current, choose, dismiss }: {
  hero: HeroProfile;
  current?: string;
  choose: (skin: string) => void;
  dismiss: () => void;
}) {
  const { t } = useLanguage();
  const options = [{id: "", name: t("Default","Mặc định")}, ...skinsOf(hero)];
  return <CommunityDialog title={"Skin · " + t(hero.enName, hero.name)} close={dismiss} error="" busy={false}>
    <div className="skin-options">
      {options.map(skin => <button type="button" key={skin.id} aria-pressed={skin.id === (current ?? "")}
        onClick={() => choose(skin.id)}>
        <HeroStage hero={hero} skinId={skin.id} variant="portrait"/>
        <span>{skin.name}</span>
        {skin.id === (current ?? "") && <Check size={16}/>}
      </button>)}
    </div>
  </CommunityDialog>;
}
