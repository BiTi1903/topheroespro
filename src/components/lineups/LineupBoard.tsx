"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Blend, Shirt, Undo2, ArrowUpRight, Check, ChevronDown, HeartPulse, MousePointerClick, RotateCcw, Share2, Shield, Swords, UserRoundPlus } from "lucide-react";
import { LINEUPS, ROWS, lineupFaction, lineupHeroes, parseSlots, teamSlots, type Lineup } from "@/data/lineups";
import { type CommunityTeam } from "@/data/community";
import { encodeSkins, parseSkins, selectedSkins, skinOf, type LineupSkins } from "@/data/lineupSkins";
import { outfitLink, skinsOf } from "@/data/hero-skins";
import { type Scores } from "@/data/ratings";
import SkinPicker from "./SkinPicker";
import { type HeroProfile } from "@/data/heroes";
import { FACTIONS } from "@/data/site";
import { useEffects } from "@/context/EffectsContext";
import { useLanguage } from "@/context/LanguageContext";
import HeroStage from "@/components/heroes/HeroStage";
import FactionLogo from "@/components/ui/FactionLogo";
import HeroPicker from "./HeroPicker";
import FormationCourt, { placeHero, rowLabels, useHeroDrag } from "./FormationCourt";
import LineupCommunity from "./LineupCommunity";
import TeamRatings from "./TeamRatings";
import { teamRating } from "@/data/ratings";
import { useLineupRatings } from "./useLineupRatings";
import "./formation.css";

const groups = [
  { id: "league", vi: "Liên Minh", en: "League" },
  { id: "nature", vi: "Thiên Nhiên", en: "Nature" },
  { id: "horde", vi: "Bộ Tộc", en: "Horde" },
  { id: "mixed", vi: "Hỗn hợp", en: "Mixed" },
] as const;

const stages = { "Tân thủ": "Beginner", "Giữa game": "Mid game", "Cuối game": "Late game" };

function TeamInfo({ heroes, team, custom, post, skins, rate }: {
  heroes: HeroProfile[]; team: Lineup; custom: boolean; post?: CommunityTeam;
  skins: LineupSkins; rate: (metric: keyof Scores) => void;
}) {
  const title = post?.title;
  const { t } = useLanguage();
  const { ratings } = useLineupRatings();
  const rating = teamRating(heroes, ratings);
  const roles = [
    { label: t("Tank","Đỡ đòn"), count: heroes.filter(h => h.role === "tank").length, Icon: Shield, color: "text-sky-300" },
    { label: t("Damage","Sát thương"), count: heroes.filter(h => h.role === "damage").length, Icon: Swords, color: "text-rose-300" },
    { label: t("Support","Hỗ trợ"), count: heroes.filter(h => h.role === "buff" || h.role === "healer").length, Icon: HeartPulse, color: "text-emerald-300" },
  ];
  const mythic = heroes.filter(h => h.rarity === "mythic").length;
  const legendary = heroes.filter(h => h.rarity === "legendary").length;
  const pending = heroes.length - mythic - legendary;
  return (
    <aside className="formation-info">
      <p className="eyebrow">{title ? t("Community","Cộng đồng") : custom ? t("Custom team","Đội tùy chỉnh") : t(stages[team.stage], team.stage)}</p>
      <h2 className="mt-1 font-display text-[22px] font-bold">{title ?? (custom ? t("Your formation","Đội hình của bạn") : t(team.nameEn, team.name))}</h2>
      <TeamRatings {...rating} post={post} rate={rate}/>
      <div className="my-4 space-y-2">
        {ROWS.map((row, i) => (
          <div className="team-pair" key={row}>
            <span>{t(row, rowLabels[i])}</span>
            {heroes.slice(i*2,i*2+2).map(hero => {
              const skin = skinOf(hero.id, skins[hero.id]);
              return <Link href={skin ? outfitLink(skin) : "/anh-hung?hero=" + hero.id} key={hero.id}>
                <HeroStage variant="portrait" hero={hero} skinId={skin?.id}/>
                <span>{t(hero.enName, hero.name)}{skin && <small className="block text-gold">{skin.name}</small>}</span>
              </Link>;
            })}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2 border-y border-line py-3">
        {roles.map(({label, count, Icon, color}) => (
          <div key={label} className="text-center text-xs text-ink-soft">
            <span className={`mb-0.5 flex items-center justify-center gap-2 text-lg font-bold ${color}`}><Icon size={17}/>{count}</span>
            {label}
          </div>
        ))}
      </div>
      <div className="my-3 space-y-2">
        {FACTIONS.map(f => {
          const count = heroes.filter(h => h.faction === f.id).length;
          return count > 0 && (
            <div key={f.id} className={`fr-${f.id} flex items-center gap-2 text-xs font-semibold`}>
              <FactionLogo faction={f.id} size={18} /> {t(f.nameEn, f.nameVi)}
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
                <div className="bar-fill h-full rounded-full" style={{width: `${count/6*100}%`, background:"var(--fr-c)"}}/>
              </div>
              {count}/6
            </div>
          );
        })}
      </div>
      <p className="text-xs text-ink-soft">
        {mythic} {t("Mythic","Thần Thoại")} · {legendary} {t("Legendary","Huyền Thoại")}
        {pending > 0 && <> · {pending} {t("Unconfirmed","Chờ xác minh")}</>}
      </p>
    </aside>
  );
}

export default function LineupBoard() {
  const { t } = useLanguage();
  // The URL is also the source of truth when returning from a hero profile.
  const params = useSearchParams();
  const currentPost = params.get("post") ?? undefined;
  const team = LINEUPS.find(l => l.id === params.get("team")) ?? LINEUPS[0];
  const values = params.getAll("slots");
  const slots = parseSlots(team, values.length === 1 ? values[0] : undefined);
  const skins = parseSkins(slots, params.get("skins"));
  const [editingSkin, setEditingSkin] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [picking, setPicking] = useState(false);
  const [shared, setShared] = useState<"copied" | "manual" | null>(null);
  const heroes = lineupHeroes(slots);
  const faction = lineupFaction(heroes);
  const presets = LINEUPS.filter(item => item.faction === faction);
  const custom = slots.join() !== teamSlots(team).join();
  const active = selected === null ? undefined : heroes[selected];

  const [past, setPast] = useState<{team:Lineup; slots:string[]; skins:LineupSkins; postId?:string}[]>([]);
  const { reduced } = useEffects();
  const court = useRef<HTMLDivElement>(null);
  const start = useRef<Map<string, DOMRect> | null>(null);

  const slotKey = slots.join();
  // Measure only on team edits. Keep the court and all hit targets in their final positions.
  useLayoutEffect(() => {
    const previous = start.current;
    if (!previous || reduced || !court.current) return;
    start.current = null;
    const ids = slotKey.split(",");
    const targets = Array.from(court.current.querySelectorAll<HTMLElement>(".formation-slot"));
    const bounds = targets.map(tile => tile.getBoundingClientRect());
    targets.forEach((tile, i) => {
      const before = previous.get(ids[i]);
      const model = tile.querySelector<HTMLElement>(".stage-slot");
      if (!model?.animate) return;
      const x = before ? before.left - bounds[i].left : 0;
      const y = before ? before.top - bounds[i].top : 0;
      if (before && !x && !y) return;
      model.animate(before ? [
        { transform: `translate3d(${x}px,${y}px,0)` },
        { transform: `translate3d(${x/2}px,${y/2 - 14}px,0) scale(1.04)` },
        { transform: "none" }
      ] : [{ transform: "translateY(-15px) scale(.87)", opacity: .25 }, { transform: "none", opacity: 1 }],
        {duration:340, easing:"cubic-bezier(.24,.7,.32,1)"});
    });
  }, [slotKey, reduced]);

  function apply(next: Lineup, ids = teamSlots(next), options: { undo?: boolean; postId?: string; skins?: LineupSkins } = {}) {
    const { undo, postId } = options;
    const outfits = encodeSkins(ids, options.skins ?? {});
    if (slots.join() !== ids.join() || team.id !== next.id || currentPost !== postId || outfits !== encodeSkins(slots, skins)) {
      if (!undo) setPast(items => [...items.slice(-19), {team,slots,skins,postId:currentPost}]);
      if (!reduced && court.current && slotKey !== ids.join()) {
        start.current = new Map(Array.from(court.current.querySelectorAll(".formation-slot"),
          (el,i) => [slots[i], el.getBoundingClientRect()]));
      }
    }
    setSelected(null);
    setShared(null);
    setPicking(false);
    setEditingSkin(false);
    const url = new URL(location.href);
    url.hash = "";
    if (outfits) url.searchParams.set("skins", outfits);
    else url.searchParams.delete("skins");
    if (postId) url.searchParams.set("post", postId);
    else url.searchParams.delete("post");
    url.searchParams.set("team", next.id);
    if (ids.join() === teamSlots(next).join()) url.searchParams.delete("slots");
    else url.searchParams.set("slots", ids.join());
    history.replaceState(null, "", url);
  }

  function move(from: number, id: string, chosenSkins = skins) {
    const next = placeHero(slots, id, from);
    if (slots[from] !== id || chosenSkins !== skins) apply(team, next, { skins: selectedSkins(next, chosenSkins) });
  }

  const drag = useHeroDrag((id, index) => move(index, id));

  function select(i: number) {
    if (selected === null) setSelected(i);
    else if (selected === i) setSelected(null);
    else move(selected, slots[i]);
  }

  async function share() {
    try {
      await navigator.clipboard.writeText(location.href);
      setShared("copied");
    } catch {
      setShared("manual");
    }
  }

  return (
    <div className="formation-page" onKeyDown={e => { if (e.key === "Escape" && !picking && !editingSkin) setSelected(null); }}>
      <header className="formation-header">
        <div>
          <div className="eyebrow"><Swords size={15}/> {t("Top Heroes · Formation", "Top Heroes · Đội hình")}</div>
          <h1 className="font-display font-bold">{t("Team builder","Lập đội")}</h1>
        </div>
        <div className="formation-tools">
          <button className="formation-action" disabled={!past.length} title={t("Undo","Hoàn tác")} aria-label={t("Undo","Hoàn tác")}
            onClick={() => {
              const last = past[past.length - 1];
              if (!last) return;
              setPast(past.slice(0,-1));
              apply(last.team, last.slots, { undo: true, skins: last.skins, postId: last.postId });
            }}><Undo2 size={17}/><span>{t("Undo","Hoàn tác")}</span></button>
          <button className="formation-action" disabled={!custom && !Object.keys(skins).length && !currentPost} onClick={() => apply(team)} title={t("Reset","Đặt lại")} aria-label={t("Reset","Đặt lại")}>
            <RotateCcw size={17}/> <span>{t("Reset","Đặt lại")}</span>
          </button>
          <button className="formation-action" onClick={share} aria-label={t("Copy team link","Sao chép liên kết đội hình")} title={t("Copy team link","Sao chép liên kết đội hình")}>
            {shared === "copied" ? <Check size={17}/> : <Share2 size={17}/>}
            <span>{shared === "copied" ? t("Copied","Đã chép") : t("Share","Chia sẻ")}</span>
          </button>
        </div>
      </header>
      <LineupCommunity slots={slots} skins={skins} postId={params.get("post")} onApply={(ids, outfits, postId) => {
        const group = lineupFaction(lineupHeroes(ids));
        const preset = LINEUPS.find(item => teamSlots(item).join() === ids.join());
        apply(preset ?? LINEUPS.find(item => item.faction === group)!, ids, { skins: outfits, postId });
      }}>
        {(post, heading, rate) => <>
          <div className="formation-selection">
            <div className="team-groups" role="group" aria-label={t("Choose a faction","Chọn hệ")}>
              {groups.map(group => (
                <button key={group.id} aria-label={t(group.en, group.vi)} aria-pressed={faction === group.id}
                  onClick={() => {
                    if (group.id === faction) return;
                    apply(LINEUPS.find(l => l.faction === group.id)!);
                  }}>
                  {group.id === "mixed" ? <Blend size={21}/> : <FactionLogo faction={group.id} size={22}/>}
                  {t(group.en,group.vi)}
                </button>
              ))}
            </div>
            <label className="preset">
              <Swords size={19}/>
              <select aria-label={t("Team preset","Đội hình mẫu")} value={post || custom ? "" : team.id} onChange={e => apply(presets.find(l => l.id === e.target.value)!)}>
                {(post || custom) && <option value="" disabled>{post?.title ?? t("Your formation","Đội hình của bạn")}</option>}
                {presets.map(l => <option key={l.id} value={l.id}>{t(l.nameEn, l.name)} · {t(stages[l.stage], l.stage)}</option>)}
              </select>
              <ChevronDown size={17} />
            </label>
          </div>
          {shared === "manual" && <input className="mb-4 w-full rounded-lg bg-night-2 p-3" aria-label={t("Copy link","Sao chép liên kết")} readOnly value={location.href} autoFocus onFocus={e=>e.target.select()} />}
          {heading}
          <div className="formation-layout">
            <section aria-label={t("Battle formation","Sân lập đội")} className="formation-field">
              <FormationCourt courtRef={court} slots={slots} skins={skins} selected={selected} select={select} drag={drag}
                flip={() => apply(team, slots.map((_,i) => slots[i%2 ? i-1 : i+1]), { skins })}/>
              <div className="formation-hint" aria-live="polite">
                {active ? <>
                  <div>
                    <Link className="inline-flex items-center gap-1 font-bold text-gold" href={`/anh-hung?hero=${active.id}`}>
                      {t(active.enName,active.name)} <ArrowUpRight size={15}/>
                    </Link>
                    <p>{t("Pick another hero to swap.", "Chọn Anh Hùng khác để đổi chỗ.")}</p>
                  </div>
                  {skinsOf(active).length > 0 && <button className="formation-action" onClick={() => setEditingSkin(true)}>
                    <Shirt size={16}/>Skin
                  </button>}
                  <button className="formation-action primary" onClick={() => setPicking(true)}><UserRoundPlus size={17}/>{t("Replace","Thay Anh Hùng")}</button>
                </> : <>
                  <MousePointerClick className="shrink-0 text-gold" size={23}/>
                  <p>{t("Drag heroes to swap places. Select a hero to replace them.", "Kéo Anh Hùng để đổi chỗ. Chạm vào một Anh Hùng để thay.")}</p>
                </>}
              </div>
            </section>
            <TeamInfo team={team} custom={custom} heroes={heroes} post={post} skins={skins} rate={rate}/>
            {!custom && (
              <div className="formation-tips text-sm leading-relaxed text-ink-soft">
                <p>{t(team.summaryEn, team.summary)}</p>
                <details className="mt-2">
                  <summary className="cursor-pointer py-1 font-bold text-gold">{t("Tips","Mẹo xếp đội")}</summary>
                  <ul className="list-disc space-y-1 pl-5">{t(team.tipsEn, team.tips).map(tip => <li key={tip}>{tip}</li>)}</ul>
                </details>
              </div>
            )}
          </div>
          {picking && active && selected !== null && <HeroPicker hero={active} slots={slots} skins={skins}
            choose={(id, outfits) => move(selected, id, outfits)} dismiss={()=>setPicking(false)}/>}
          {editingSkin && active && <SkinPicker hero={active} current={skins[active.id]} dismiss={() => setEditingSkin(false)}
            choose={id => {
              if (id === (skins[active.id] ?? "")) setEditingSkin(false);
              else apply(team, slots, { skins: selectedSkins(slots, { ...skins, [active.id]: id }) });
            }}/>}
        </>}
      </LineupCommunity>
    </div>
  );
}
