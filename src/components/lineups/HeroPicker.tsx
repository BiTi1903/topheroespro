import { useEffect, useRef, useState } from "react";
import { ArrowLeftRight, Blend, Check, Shirt, Trash2, X } from "lucide-react";
import HeroStage from "@/components/heroes/HeroStage";
import FactionLogo from "@/components/ui/FactionLogo";
import { useLanguage } from "@/context/LanguageContext";
import { ALL_HEROES, POSITION_META, type HeroProfile } from "@/data/heroes";
import { type LineupSkins, selectedSkins } from "@/data/lineupSkins";
import { skinsOf } from "@/data/hero-skins";
import SkinPicker from "./SkinPicker";
import { CommunityDialog } from "./MemberDialog";
import { validSlots, type Lineup } from "@/data/lineups";
import { normalizeSearch } from "@/lib/search";
import { FACTIONS } from "@/data/site";
import FormationCourt, { placeHero, useHeroDrag } from "./FormationCourt";

type Props = {
  dismiss: () => void;
} & ({
  hero: HeroProfile;
  slots: string[];
  skins: LineupSkins;
  choose: (id: string, skins: LineupSkins) => void;
} | {
  hero?: never;
  build: (ids: string[], skins: LineupSkins) => void;
});

export default function HeroPicker(props: Props) {
  const { t } = useLanguage();
  const [group, setGroup] = useState<Lineup["faction"]>();
  if (!props.hero && !group) {
    return <CommunityDialog title={t("Choose a faction","Chọn hệ lập đội")} close={props.dismiss} busy={false} error="">
      <div className="builder-groups">
        {FACTIONS.map(f => <button type="button" key={f.id} onClick={() => setGroup(f.id)} className={"fr-" + f.id}>
          <FactionLogo faction={f.id} size={36}/>
          <strong>{t(f.nameEn, f.nameVi)}</strong>
          <span>{ALL_HEROES.filter(h => h.faction === f.id).length} {t("heroes","Anh Hùng")}</span>
        </button>)}
        <button type="button" onClick={() => setGroup("mixed")}>
          <Blend size={34}/><strong>{t("Mixed","Hỗn hợp")}</strong>
          <span>{t("All 3 factions","Cả 3 hệ")}</span>
        </button>
      </div>
    </CommunityDialog>;
  }
  return <Roster {...props} group={group}/>;
}

function Roster(props: Props & { group?: Lineup["faction"] }) {
  const { hero, dismiss } = props;
  const { t } = useLanguage();
  const [draft, setDraft] = useState<string[]>(() => Array(6).fill(""));
  const [target, setTarget] = useState(0);
  const slots = hero ? props.slots : draft;
  const filled = draft.filter(Boolean).length;
  const [outfits, setOutfits] = useState<LineupSkins>({});
  const skins = hero ? props.skins : outfits;
  const [dressing, setDressing] = useState<HeroProfile>();
  const fixed = FACTIONS.find(f => f.id === props.group);
  function choose(id: string, to: number, nextSkins = skins) {
    if (props.hero) return props.choose(id, nextSkins);
    const next = placeHero(draft, id, to);
    setDraft(next);
    setOutfits(selectedSkins(next, nextSkins));
    setTarget(next.includes("") ? next.indexOf("") : to);
  }
  const drag = useHeroDrag(choose);
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [faction, setFaction] = useState(fixed?.id ?? "");
  const term = normalizeSearch(query);
  const results = ALL_HEROES.filter(h => (!faction || h.faction === faction) && normalizeSearch(h.name + " " + h.enName).includes(term));

  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog ref={dialog} className={hero ? "hero-picker" : "hero-picker draft-picker"} aria-labelledby="picker-title" onCancel={dismiss}
      onClick={event => { if (event.target === dialog.current) dismiss(); }}>
      <div className={hero ? "flex max-h-[85dvh] flex-col p-4 sm:p-6" : "draft-layout"}>
        <div className="flex items-center justify-between gap-2">
          <h2 id="picker-title" className="font-display text-lg font-bold">
            {hero ? t("Replace " + hero.enName, "Thay " + hero.name) : fixed ? t(fixed.nameEn, fixed.nameVi) : t("Mixed team", "Đội hỗn hợp")}
          </h2>
          {!hero && <span className="ml-auto text-sm font-bold text-gold" aria-live="polite">{filled}/6 {t("heroes","Anh Hùng")}</span>}
          <button onClick={dismiss} className="p-2" aria-label={t("Close","Đóng")}><X /></button>
        </div>
        {!hero && <div className="draft-field">
          <FormationCourt slots={draft} skins={skins} selected={target} select={setTarget} drag={drag}/>
          <p>{t("Drag a hero onto the field, or tap a spot and then a hero.", "Kéo Anh Hùng vào sân hoặc chạm vào ô rồi chọn Anh Hùng.")}</p>
        </div>}
        <div className="hero-filters my-3 flex gap-2">
          <input type="search" className="min-w-0 flex-1 rounded-xl border border-line bg-night p-3" value={query}
            placeholder={t("Find a hero", "Tìm tên Anh Hùng")} aria-label={t("Find a hero", "Tìm tên Anh Hùng")} onChange={e=>setQuery(e.target.value)} />
          {fixed ? <div className="roster-faction"><FactionLogo faction={fixed.id} size={19}/>{t(fixed.nameEn, fixed.nameVi)}</div> :
          <select value={faction} onChange={e=>setFaction(e.target.value)} aria-label={t("Faction","Hệ")} className="rounded-xl border border-line bg-night px-2">
            <option value="">{t("All factions","Tất cả hệ")}</option>
            {FACTIONS.map(f=><option key={f.id} value={f.id}>{t(f.nameEn, f.nameVi)}</option>)}
          </select>}
        </div>
        <div key={faction + term} className="hero-choices grid grid-cols-3 gap-2 overflow-y-auto overscroll-contain p-1 sm:grid-cols-5">
          {results.length === 0 && <p className="col-span-full py-10 text-center">{t("No matching heroes","Không tìm thấy Anh Hùng phù hợp")}</p>}
          {results.map(h => (
            <div className="hero-option" key={h.id}>
            <button disabled={h.id === hero?.id} onClick={() => choose(h.id, target)}
              {...(!hero && drag(h.id))} data-in-team={slots.includes(h.id)}
              className="relative flex flex-col items-center rounded-xl border border-line bg-night pb-2 text-xs hover:border-gold disabled:opacity-50">
              <HeroStage variant="portrait" hero={h} skinId={skins[h.id]} />
              {!faction && <FactionLogo faction={h.faction} size={18} className="pointer-events-none absolute left-1 top-1"/>}
              <span className="mb-1 flex-1 px-1 font-semibold">{t(h.enName, h.name)}</span>
              <span className="inline-flex items-center gap-1 text-[11px] text-gold-bright">
                {h.id === (hero?.id ?? draft[target]) ? <><Check size={13}/>{t("Selected","Đã chọn")}</> : slots.includes(h.id) ?
                  <><ArrowLeftRight size={13}/>{t("Swap","Đổi chỗ")}</> :
                  t(POSITION_META[h.position].en, POSITION_META[h.position].label)}
              </span>
            </button>
            {skinsOf(h).length > 0 && <button type="button" className="outfit-pick" onClick={() => setDressing(h)}
              aria-label={"Skin · " + t(h.enName, h.name)} title={"Skin · " + t(h.enName, h.name)}><Shirt size={16}/></button>}
            </div>
          ))}
        </div>
        {!props.hero && <div className="draft-actions">
          <button className="formation-action" disabled={!draft[target]} onClick={() => {
            const next = draft.map((id,i) => i === target ? "" : id);
            setDraft(next);
            setOutfits(selectedSkins(next, skins));
          }}>
            <Trash2 size={16}/>{t("Remove", "Bỏ Anh Hùng")}
          </button>
          <button className="formation-action primary" disabled={!validSlots(draft)} onClick={() => props.build(draft, skins)}>
            <Check size={16}/>{t("Use team", "Đưa vào sân")}
          </button>
        </div>}
      </div>
      {dressing && <SkinPicker hero={dressing} current={skins[dressing.id]} dismiss={() => setDressing(undefined)}
        choose={skin => {
          const id = dressing.id;
          const index = draft.indexOf(id);
          choose(id, index >= 0 ? index : target, { ...skins, [id]: skin });
          setDressing(undefined);
        }}/>}
    </dialog>
  );
}
