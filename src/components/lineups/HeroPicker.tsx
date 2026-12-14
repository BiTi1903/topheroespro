import { useEffect, useRef, useState } from "react";
import { ArrowLeftRight, X } from "lucide-react";
import HeroStage from "@/components/heroes/HeroStage";
import { useLanguage } from "@/context/LanguageContext";
import { ALL_HEROES, POSITION_META, type HeroProfile } from "@/data/heroes";
import { normalizeSearch } from "@/lib/search";
import { FACTIONS } from "@/data/site";

interface Props {
  hero: HeroProfile;
  slots: string[];
  choose: (id: string) => void;
  dismiss: () => void;
}

export default function HeroPicker({ hero, slots, choose, dismiss }: Props) {
  const { t } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [faction, setFaction] = useState("");
  const term = normalizeSearch(query);
  const results = ALL_HEROES.filter(h => (!faction || h.faction === faction) && normalizeSearch(h.name + " " + h.enName).includes(term));

  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog ref={dialog} className="hero-picker" aria-labelledby="picker-title" onCancel={dismiss}
      onClick={event => { if (event.target === dialog.current) dismiss(); }}>
      <div className="flex max-h-[85dvh] flex-col p-4 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <h2 id="picker-title" className="font-display text-lg font-bold">{t("Replace", "Thay")} {t(hero.enName, hero.name)}</h2>
          <button onClick={dismiss} className="p-2" aria-label={t("Close","Đóng")}><X /></button>
        </div>
        <div className="my-3 flex gap-2">
          <input type="search" className="min-w-0 flex-1 rounded-xl border border-line bg-night p-3" value={query}
            placeholder={t("Find a hero", "Tìm tên tướng")} aria-label={t("Find a hero", "Tìm tên tướng")} onChange={e=>setQuery(e.target.value)} />
          <select value={faction} onChange={e=>setFaction(e.target.value)} aria-label={t("Faction","Hệ")} className="rounded-xl border border-line bg-night px-2">
            <option value="">{t("All factions","Tất cả hệ")}</option>
            {FACTIONS.map(f=><option key={f.id} value={f.id}>{t(f.nameEn, f.nameVi)}</option>)}
          </select>
        </div>
        <div className="grid grid-cols-3 gap-2 overflow-y-auto overscroll-contain p-1 sm:grid-cols-5">
          {results.length === 0 && <p className="col-span-full py-10 text-center">{t("No matching heroes","Không tìm thấy tướng phù hợp")}</p>}
          {results.map(h => (
            <button key={h.id} disabled={h.id===hero.id} onClick={() => choose(h.id)}
              className="flex flex-col items-center rounded-xl border border-line bg-night pb-2 text-xs hover:border-gold disabled:opacity-50">
              <HeroStage variant="portrait" hero={h} />
              <span className="mb-1 flex-1 px-1 font-semibold">{t(h.enName, h.name)}</span>
              <span className="inline-flex items-center gap-1 text-[11px] text-gold-bright">
                {h.id === hero.id ? t("Selected","Đã chọn") : slots.includes(h.id) ?
                  <><ArrowLeftRight size={13}/>{t("Swap","Đổi chỗ")}</> :
                  t(POSITION_META[h.position].en, POSITION_META[h.position].label)}
              </span>
            </button>
          ))}
        </div>
      </div>
    </dialog>
  );
}
