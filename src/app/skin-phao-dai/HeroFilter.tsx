import { useRef, useState } from "react";
import { Check, ChevronDown, Search, UsersRound, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FACTIONS } from "@/data/site";
import { heroThumb } from "@/data/heroes";
import { SKIN_HEROES, outfitOwner, skinsOf } from "@/data/hero-skins";
import FactionLogo from "@/components/ui/FactionLogo";
import { normalizeSearch } from "@/lib/search";

const groups = FACTIONS.map(faction => ({
  ...faction,
  heroes: SKIN_HEROES.filter(hero => hero.faction === faction.id).map(hero => ({
    hero, count: skinsOf(hero).length,
    search: normalizeSearch(outfitOwner(hero) + " " + hero.enName),
  })),
}));

export default function HeroFilter({ value, onChange }: { value: string; onChange: (id: string) => void }) {
  const { t } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const selected = SKIN_HEROES.find(h => h.id === value);
  const term = normalizeSearch(query);
  const visible = groups.map(group => ({
    ...group, heroes: group.heroes.filter(h => h.search.includes(term)),
  })).filter(group => group.heroes.length);
  const all = t("All heroes", "Tất cả Anh Hùng");

  function open() {
    const modal = dialog.current!;
    modal.showModal();
    if (window.matchMedia("(pointer: fine)").matches) search.current?.focus();
    modal.querySelector('[aria-pressed="true"]')?.scrollIntoView({ block: "nearest" });
  }

  function choose(id: string) {
    dialog.current?.close();
    onChange(id);
  }

  return <>
    <button className="hero-filter-trigger" aria-haspopup="dialog" onClick={open}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {selected ? <img src={heroThumb(selected, true)} width={34} height={34} alt=""/> : <UsersRound size={21}/>}
      {selected ? t(selected.enName, outfitOwner(selected)) : all}
      <ChevronDown size={17}/>
    </button>
    <dialog className="hero-filter" ref={dialog} aria-labelledby="hero-filter-title"
      onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}
      onClose={() => setQuery("")}>
      <div className="hero-filter-body">
        <div className="hero-filter-head">
          <h2 id="hero-filter-title">{t("Choose a hero", "Chọn Anh Hùng")}</h2>
          <button aria-label={t("Close", "Đóng")} onClick={() => dialog.current?.close()}><X size={20}/></button>
        </div>
        <div className="hero-filter-tools">
          <label>
            <Search size={18}/>
            <input type="search" ref={search} aria-label={t("Search heroes", "Tìm Anh Hùng")}
              placeholder={t("Hero name", "Tìm tên Anh Hùng")} value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={e => {
                if (e.key === "Enter" && !e.nativeEvent.isComposing && visible.length === 1 && visible[0].heroes.length === 1) {
                  e.preventDefault();
                  choose(visible[0].heroes[0].hero.id);
                }
              }}/>
          </label>
          <button aria-pressed={!value} onClick={() => choose("")}>
            {!value && <Check size={16}/>}{all}
          </button>
        </div>
        <div className="hero-filter-list" key={term}>
          {!visible.length && <p role="status">{t("No heroes found", "Không tìm thấy Anh Hùng")}</p>}
          {visible.map(group => (
            <section key={group.id} data-faction={group.id}>
              <h3><FactionLogo faction={group.id} size={21}/>{t(group.nameEn, group.nameVi)}</h3>
              <div className="hero-filter-grid">
                {group.heroes.map(({hero, count}) => (
                  <button key={hero.id} aria-pressed={value === hero.id} onClick={() => choose(hero.id)}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={heroThumb(hero, true)} loading="lazy" width={64} height={64} alt=""/>
                    <span>{t(hero.enName, outfitOwner(hero))}
                      <small>{count} {t(count === 1 ? "skin" : "skins", "skin")}</small>
                    </span>
                    {value === hero.id && <Check size={15}/>}
                  </button>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </dialog>
  </>;
}
