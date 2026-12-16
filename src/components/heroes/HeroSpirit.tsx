import { useRef, useState } from "react";
import Image from "next/image";
import HeroStage from "./HeroStage";
import Link from "next/link";
import { ChevronDown, Crown, Ghost, Images, Maximize2, Star, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { ALL_HEROES, type HeroProfile } from "@/data/heroes";
import { HERO_SPIRITS, SPIRIT_LEVELS, type HeroSpirit } from "@/data/heroSpirits";
import "./spirit.css";

const withSpirit = ALL_HEROES.filter(hero => HERO_SPIRITS[hero.id]);

type SpiritProps = { hero: HeroProfile; spirit: HeroSpirit };

function SpiritModel({ hero, spirit }: SpiritProps) {
  const { t } = useLanguage();
  const viewer = useRef<HTMLDialogElement>(null);
  const [solo, setSolo] = useState(false);
  return (
    <>
      <button type="button" className="spirit-model" aria-haspopup="dialog"
        aria-label={t(`Enlarge ${spirit.name}`, `Phóng to ${spirit.name}`)}
        onClick={() => viewer.current?.showModal()}>
        <HeroStage hero={hero} variant="spirit" />
        <Maximize2 size={24} aria-hidden />
      </button>
      <dialog className="spirit-viewer" ref={viewer} aria-label={spirit.name}
        onClose={() => setSolo(false)} onClick={event => {
          if (event.currentTarget === event.target) viewer.current?.close();
        }}>
        <div className="p-4 text-center sm:p-6">
          <button type="button" autoFocus className="absolute right-2 top-2 grid size-10 cursor-pointer place-items-center rounded-full bg-night/80 text-ink"
            aria-label={t("Close", "Đóng")} onClick={() => viewer.current?.close()}><X size={20}/></button>
          <p className="text-xs font-bold text-violet-200">{t(hero.enName, hero.name)}</p>
          <h3 className="mx-6 mt-1 font-display text-xl font-bold text-[#fff1cb]">{spirit.name}</h3>
          <div className={solo ? "spirit-solo" : ""}>
            <HeroStage hero={hero} variant="spirit" />
          </div>
          <div className="inline-flex gap-1 rounded-xl bg-night p-1 text-xs font-bold text-ink">
            {[t("Hero + Spirit", "Tướng + Linh Thể"), t("Spirit only", "Chỉ Linh Thể")].map((label, i) => (
              <button type="button" className="min-h-10 cursor-pointer rounded-lg px-3 aria-pressed:bg-night-3 aria-pressed:text-gold-deep"
                key={label} aria-pressed={solo === (i === 1)} onClick={() => setSolo(i === 1)}>{label}</button>
            ))}
          </div>
        </div>
      </dialog>
    </>
  );
}

function SkillIcon({ hero, spirit }: SpiritProps) {
  const [left, top] = spirit.icon;
  return (
    <span className="spirit-icon">
      <Image
        src={`/images/spirits/${hero.id}.png`}
        alt=""
        width={spirit.imageWidth}
        height={spirit.imageHeight}
        loading="eager"
        sizes="410px"
        style={{ width: `${100 * spirit.imageWidth / 68}%`, left: `${-100 * left / 68}%`, top: `${-100 * top / 68}%` }}
      />
    </span>
  );
}

export function SpiritPreview({ hero, spirit }: SpiritProps) {
  const { t } = useLanguage();
  const { preview, bonus } = spirit;
  return (
    <header className="spirit-preview">
      <SpiritModel hero={hero} spirit={spirit} />
      <div>
        <p className="flex items-center gap-1.5 text-xs font-bold text-violet-200">
          <Ghost size={15}/>{t(hero.enName, hero.name)}
        </p>
        <h2 className="my-1 font-display text-2xl font-bold text-[#fff1cb]">{spirit.name}</h2>
        <p className="flex flex-wrap items-center gap-2 text-xs font-bold">
          <span className="rounded-md bg-violet-300/15 px-2 py-1 text-violet-100">{t("Lv.", "Cấp")} {preview.level}</span>
          <span className="text-gold-deep">{t("Power", "Lực chiến")} {preview.power}</span>
        </p>
      </div>
      <dl className="spirit-stats">
        <div><dt>{t("Hero ATK", "ATK Anh Hùng")}</dt><dd>{preview.attack} <span>+{preview.attackPercent}%</span></dd></div>
        <div><dt>{t("Hero HP", "HP Anh Hùng")}</dt><dd>{preview.hp} <span>+{preview.hpPercent}%</span></dd></div>
        <div><dt>{t("Hero level cap", "Giới hạn cấp Anh Hùng")}</dt><dd>+{preview.levelCap}</dd></div>
        <div><dt>{t(bonus.en, bonus.vi)}</dt><dd>+{bonus.percent}%</dd></div>
      </dl>
    </header>
  );
}

type DetailsProps = {
  hero: HeroProfile;
  spirit?: HeroSpirit;
  onSelect: (hero: HeroProfile) => void;
};

export function SpiritDetails({ hero, spirit, onSelect }: DetailsProps) {
  const { t } = useLanguage();
  return (
    <section className="space-y-5">
      {spirit ? (
        <>
          <div>
            <div className="flex items-center gap-3">
              <SkillIcon hero={hero} spirit={spirit} />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-gold-deep">{t("Exclusive skill", "Kỹ năng độc quyền")}</p>
                <h3 className="mt-1 font-display text-lg font-bold leading-snug text-ink">{spirit.skill}</h3>
              </div>
            </div>
            <p className="mt-3 whitespace-pre-line text-sm leading-6 text-ink/90">{spirit.description}</p>
          </div>
          <dl className="relic-levels spirit-levels">
            {SPIRIT_LEVELS.map(level => (
              <div key={level}>
                <dt>{t("Lv.", "Cấp")} {level}</dt>
                <dd className="whitespace-pre-line">
                  {spirit.milestones[level]}
                  {spirit.croppedLevel === level && (
                    <small className="mt-1 block text-amber-200">{t("The source image ends here.", "Ảnh gốc bị cắt ở đây.")}</small>
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <p className="flex items-start gap-2 rounded-xl bg-violet-400/10 p-3 text-sm leading-6 text-violet-100">
            <Crown size={17} className="mt-1 shrink-0 text-gold-deep"/>
            {t("The spirit appearance is visible when you rank first in the Arena or hold the title of King.",
              "Ngoại trang Linh Thể hiển thị khi bạn đạt hạng 1 trong Đấu Trường hoặc đang nắm giữ chức Vua.")}
          </p>
          <details className="spirit-sources">
            <summary><Images size={16}/>{t("View both screenshots", "Xem 2 ảnh gốc")}<ChevronDown size={16}/></summary>
            {["", "-levels"].map((suffix, i) => (
              <a key={suffix} href={`/images/spirits/${hero.id}${suffix}.png`} target="_blank" rel="noopener noreferrer">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img loading="lazy" decoding="async" src={`/images/spirits/${hero.id}${suffix}.png`}
                  alt={`${spirit.name} · ${t("Screenshot", "Ảnh")} ${i + 1}/2`} />
              </a>
            ))}
          </details>
        </>
      ) : (
        <p className="text-sm leading-6 text-ink-soft">
          {t(`No verified spirit data yet for ${hero.enName}.`, `Chưa có dữ liệu Linh Thể của ${hero.name}.`)}
        </p>
      )}
      <details className="spirit-picker" open={!spirit}>
        <summary><Ghost size={16}/>{t("Heroes with spirit data", "Tướng có dữ liệu Linh Thể")} ({withSpirit.length})<ChevronDown size={16}/></summary>
        <div className="flex flex-wrap gap-2 pt-3">
          {withSpirit.map(h => (
            <button key={h.id} type="button" disabled={h === hero} onClick={() => onSelect(h)}
              className="min-h-10 cursor-pointer rounded-xl border border-line bg-night px-3 text-xs font-bold text-ink hover:border-gold/60 disabled:cursor-default disabled:border-gold disabled:text-gold-deep">
              {t(h.enName, h.name)}
            </button>
          ))}
        </div>
      </details>
      <Link href="/count/manhanhhung" prefetch={false} className="btn-fantasy-gold text-xs">
        <Star size={16}/>{t("Calculate hero shards", "Tính Mảnh Tăng Sao")}
      </Link>
    </section>
  );
}
