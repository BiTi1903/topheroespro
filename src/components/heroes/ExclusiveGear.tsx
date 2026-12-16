import Link from "next/link";
import { Gem, Sparkles } from "lucide-react";
import { gearArt, heroThumb, type HeroProfile } from "@/data/heroes";
import { useLanguage } from "@/context/LanguageContext";
import { StageLight } from "./HeroStage";
import "./exclusive.css";

export function GearShowcase({ hero }: { hero: HeroProfile }) {
  const { t } = useLanguage();
  const name = hero.exclusiveGear?.name ?? hero.gearConcept;
  return (
    <div className="relic-header">
      <div className="relic-stage">
        <StageLight />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={gearArt(hero)} alt={name} width={480} height={480}/>
      </div>
      <div>
        <p className="eyebrow">{hero.exclusiveGear ? t("Exclusive gear", "Trang bị độc quyền") : t("Hero artwork", "Hình minh họa")}</p>
        <h2 className="my-2 font-display text-2xl font-bold text-[#fff1cb] xl:text-3xl">{name}</h2>
        <p className="inline-flex items-center gap-2 text-sm text-ink">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" width={34} height={34} src={heroThumb(hero, true)} className="rounded-lg bg-night/50"/>
          {t(hero.enName, hero.name)}
        </p>
      </div>
    </div>
  );
}

export function ExclusiveGear({ hero }: { hero: HeroProfile }) {
  const { t } = useLanguage();
  const gear = hero.exclusiveGear;
  return (
    <section className="space-y-5">
      {gear ? (
        <>
          <div>
            <p className="eyebrow"><Sparkles size={15}/>{t("Exclusive skill","Kỹ năng độc quyền")}</p>
            <h3 className="mt-2 font-display text-xl font-bold text-ink">{gear.skill}</h3>
            <p className="mt-2 text-sm leading-6 text-ink/90">{gear.description}</p>
          </div>
          <dl className="relic-levels">
            {([5,10,15,20] as const).map(level => (
              <div key={level}>
                <dt>{t("Lv.", "Cấp")} {level}</dt>
                <dd>{gear.milestones[level]}</dd>
              </div>
            ))}
          </dl>
        </>
      ) : (
        <p className="text-sm leading-6 text-ink-soft">
          {hero.gearConcept && t("The artwork is based on the hero’s portrait. ", "Hình minh họa dựa trên mẫu Anh Hùng. ")}
          {t("Exclusive gear and skill details are pending verification.", "Tên trang bị độc quyền và kỹ năng đang chờ xác minh.")}
        </p>
      )}
      <Link href="/count/manhtrangbidocquyen" className="btn-fantasy-gold text-xs">
        <Gem size={16}/>{t("Calculate shards and cores","Tính mảnh và lõi sắt")}
      </Link>
    </section>
  );
}
