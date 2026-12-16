import { Check, ChevronLeft, ChevronRight, Download, Gem, LayoutGrid } from "lucide-react";
import Link from "next/link";
import { HERO_SKINS, type HeroSkin, outfitArt, outfitLink, outfitOwner } from "@/data/hero-skins";
import { useLanguage } from "@/context/LanguageContext";
import { StageLight } from "./HeroStage";
import "./outfits.css";

interface Props {
  skin: HeroSkin;
  skins: HeroSkin[];
  onSelect: (skin: HeroSkin) => void;
}

export function OutfitPreview({ skin, skins, onSelect }: Props) {
  const { t } = useLanguage();
  const index = skins.indexOf(skin);
  const move = (step: number) => onSelect(skins[(index + step + skins.length) % skins.length]);
  return (
    <div className={`outfit-preview fr-${skin.scene}`}>
      <div aria-live="polite">
        <p>{t(skin.hero.enName, outfitOwner(skin.hero))} · {index + 1}/{skins.length}</p>
        <h2>{skin.name}</h2>
      </div>
      <div className="outfit-display">
        <button type="button" onClick={() => move(-1)} aria-label={t("Previous skin","Skin trước")}><ChevronLeft/></button>
        <div className="outfit-model">
          <StageLight/>
          <span className="stage-floor" aria-hidden />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={outfitArt(skin, 512)} key={skin.id} alt={skin.name} draggable={false}/>
        </div>
        <button type="button" onClick={() => move(1)} aria-label={t("Next skin","Skin tiếp theo")}><ChevronRight/></button>
      </div>
    </div>
  );
}

export function OutfitBonuses({ skin }: { skin: HeroSkin }) {
  const { t } = useLanguage();
  return (
    <section className="outfit-bonuses">
      <h3><Gem size={16}/>{t("Collection bonuses", "Thuộc tính thu thập")}</h3>
      {skin.bonuses ? (
        <dl>
          {skin.bonuses.map(b => {
            const required = b.requires && HERO_SKINS.find(item => item.id === b.requires);
            return (
              <div key={b.key}>
                <dt>
                  {t(b.en, b.vi)}
                  {required && <small className="mt-1 block text-gold">
                    {t("Requires activating", "Cần kích hoạt")}{" "}
                    <Link className="underline underline-offset-2" href={outfitLink(required)}>
                      {t(required.hero.enName, outfitOwner(required.hero))} · {required.name}
                    </Link>
                  </small>}
                </dt>
                <dd>{b.value}</dd>
              </div>
            );
          })}
        </dl>
      ) : (
        <p className="mt-3 text-sm leading-6 text-ink-soft">
          {t("Collection bonuses for this awakened appearance are unconfirmed.", "Thuộc tính thu thập của mẫu Thức Tỉnh đang chờ xác minh.")}
        </p>
      )}
    </section>
  );
}

export function OutfitDownload({ skin }: { skin: HeroSkin }) {
  const { t } = useLanguage();
  return (
    <a href={outfitArt(skin, 512)} download={skin.id + ".webp"} className="inline-flex items-center gap-2 py-2 text-sm font-semibold text-gold hover:underline">
      <Download size={16}/>{t("Download image","Tải hình")}
    </a>
  );
}

export function OutfitPicker({ skin, skins, onSelect }: Props) {
  const { t } = useLanguage();
  return (
    <div className="outfit-picker">
      <div className="outfit-options" role="group" aria-label={t("Hero skins", "Skin anh hùng")}>
        {skins.map(item => (
          <button key={item.id} type="button" className={`fr-${item.scene}`} aria-pressed={item === skin}
            onClick={() => onSelect(item)} title={item.name} aria-label={item.name}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={outfitArt(item)} alt=""/>
            {skin === item && <Check size={14}/>}
          </button>
        ))}
      </div>
      <OutfitBonuses skin={skin}/>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <Link href={`/skin-anh-hung?skin=${skin.id}`} className="inline-flex items-center gap-2 py-2 text-sm font-semibold text-gold hover:underline">
          <LayoutGrid size={16}/>{t("All hero skins","Tất cả skin tướng")}
        </Link>
        <OutfitDownload skin={skin}/>
      </div>
    </div>
  );
}
