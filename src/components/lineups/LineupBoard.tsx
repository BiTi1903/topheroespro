"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronsUp, Shield, Sparkles, Swords, HeartPulse } from "lucide-react";
import { LINEUPS, lineupHeroes, type Lineup } from "@/data/lineups";
import { heroThumb, RARITY_META, ROLE_META, type HeroProfile, type HeroFactionId } from "@/data/heroes";
import { FACTIONS } from "@/data/site";
import FactionLogo from "@/components/ui/FactionLogo";
import { PAGE_ART } from "@/components/ui/PageHeader";

const FACTION_ART: Record<HeroFactionId | "mixed", string> = {
  league: PAGE_ART.s1,
  nature: PAGE_ART.s2,
  horde: PAGE_ART.s4,
  mixed: PAGE_ART.s5,
};

const factionName = (id: HeroFactionId) => FACTIONS.find((f) => f.id === id)?.nameVi ?? id;

function HeroSlot({ hero, index }: { hero: HeroProfile; index: number }) {
  const mythic = hero.rarity === "mythic";
  return (
    <Link
      href={`/anh-hung?hero=${hero.id}`}
      className={`hero-slot summon-in group relative block overflow-hidden rounded-xl bg-gradient-to-b from-white/[0.06] to-white/[0.02] frame-run fr-${hero.faction} ${
        mythic ? "frame-glow" : ""
      }`}
      style={{ animationDelay: `${index * 80}ms` }}
      title={`${hero.name} — xem chi tiết`}
    >
      <div className="relative aspect-[6/5]">
        <span className={`foot-ring frame-run frame-live fr-${hero.faction}`} aria-hidden />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={heroThumb(hero)}
          alt={hero.name}
          loading="lazy"
          className="slot-idle absolute inset-x-0 bottom-[8%] mx-auto h-[86%] w-auto max-w-none object-contain transition-transform duration-300 group-hover:scale-[1.06]"
          style={{ animationDelay: `${-index * 0.7}s` }}
        />
        <span
          className={`absolute left-2 top-2 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${RARITY_META[hero.rarity].badgeCls}`}
        >
          {RARITY_META[hero.rarity].label}
        </span>
        <FactionLogo faction={hero.faction} size={18} className="absolute right-2 top-2 opacity-90" />
      </div>
      <div className="relative border-t border-white/10 bg-night/70 px-2 py-2 text-center">
        <p className="text-balance font-display text-[13px] font-bold text-[#f7efdc] sm:text-sm">{hero.name}</p>
        <p className="truncate text-[10px] font-semibold uppercase tracking-wider text-white/50">{ROLE_META[hero.role].label}</p>
      </div>
    </Link>
  );
}

function RowLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-gold-bright">
      <span className="h-px w-5 bg-gold-bright/60" />
      {children}
    </p>
  );
}

function Stats({ heroes, lineup }: { heroes: HeroProfile[]; lineup: Lineup }) {
  const byFaction = new Map<HeroFactionId, number>();
  heroes.forEach((h) => byFaction.set(h.faction, (byFaction.get(h.faction) ?? 0) + 1));
  const top = [...byFaction.entries()].sort((a, b) => b[1] - a[1])[0];
  const roles = [
    { label: "Tank", n: heroes.filter((h) => h.role === "tank").length, Icon: Shield, cls: "text-sky-300 bg-sky-500/15" },
    { label: "Dame", n: heroes.filter((h) => h.role === "damage").length, Icon: Swords, cls: "text-rose-300 bg-rose-500/15" },
    { label: "Buff · Hồi", n: heroes.filter((h) => h.role === "buff" || h.role === "healer").length, Icon: HeartPulse, cls: "text-emerald-300 bg-emerald-500/15" },
  ];
  const mythic = heroes.filter((h) => h.rarity === "mythic").length;
  return (
    <div className="space-y-4">
      {top && (
        <div>
          <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-ink-soft">
            <span className="flex items-center gap-1.5">
              <FactionLogo faction={top[0]} size={16} />
              Liên kết hệ {factionName(top[0])}
            </span>
            <span className="font-bold text-ink">{top[1]}/6</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-line">
            <div
              key={lineup.id}
              className={`bar-fill h-full rounded-full fr-${top[0]}`}
              style={{ width: `${(top[1] / 6) * 100}%`, background: "var(--fr-c)" }}
            />
          </div>
        </div>
      )}
      <div className="grid grid-cols-3 gap-2">
        {roles.map(({ label, n, Icon, cls }) => (
          <div key={label} className={`rounded-lg px-2 py-2 text-center ${cls}`}>
            <Icon className="mx-auto h-4 w-4" />
            <p className="mt-1 text-lg font-bold leading-none">{n}</p>
            <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider">{label}</p>
          </div>
        ))}
      </div>
      <p className="text-xs text-ink-soft">
        <span className="font-bold text-red-400">{mythic} Thần Thoại</span> ·{" "}
        <span className="font-bold text-gold-deep">{6 - mythic} Huyền Thoại</span>
      </p>
    </div>
  );
}

export default function LineupBoard({ initialTeam }: { initialTeam?: string }) {
  const [activeId, setActiveId] = useState(initialTeam ?? LINEUPS[0].id);
  const lineup = LINEUPS.find((l) => l.id === activeId) ?? LINEUPS[0];
  const front = lineupHeroes(lineup.front);
  const back = lineupHeroes(lineup.back);
  const faction = lineup.faction === "mixed" ? "league" : lineup.faction;

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 pb-16 pt-10 sm:px-6 lg:px-8">
      {/* Chọn đội hình */}
      <div className="-mx-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 xl:grid-cols-6">
          {LINEUPS.map((l) => {
            const active = l.id === lineup.id;
            const f = l.faction === "mixed" ? "league" : l.faction;
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => {
                  setActiveId(l.id);
                  history.replaceState(null, "", "/doi-hinh?team=" + l.id);
                }}
                aria-pressed={active}
                className={`relative min-w-0 cursor-pointer rounded-xl border px-2.5 py-3 text-left transition sm:min-w-0 frame-run fr-${f} ${
                  active ? "frame-glow border-transparent bg-night-3 text-gold-bright" : "border-line bg-night-2 text-ink hover:border-gold/50"
                }`}
              >
                <span className="flex items-center gap-2">
                  <FactionLogo faction={f} size={20} />
                  <span className="font-display text-xs font-bold leading-snug sm:text-sm">{l.name}</span>
                </span>
                <span className={`mt-1 block text-[10px] font-bold uppercase tracking-[0.16em] ${active ? "text-gold-bright" : "text-gold-deep"}`}>
                  {l.stage}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        {/* Chiến trường */}
        <section
          className={`relative isolate self-start overflow-hidden rounded-2xl bg-night p-4 sm:p-6 frame-run frame-static fr-${faction}`}
          aria-label={`Đội hình ${lineup.name}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={FACTION_ART[lineup.faction]} alt="" aria-hidden key={lineup.id} className="battle-backdrop absolute inset-0 -z-20 h-full w-full object-cover opacity-25" />
          <div className="battle-floor absolute inset-0 -z-10" aria-hidden />
          <div className={`battle-glow fr-${faction} absolute inset-0 -z-10`} aria-hidden />

          <div key={`team-${lineup.id}`} className="grid gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_auto] lg:items-center">
            {/* Hướng địch: trên cùng (mobile) / bên phải (desktop) */}
            <div className="order-1 flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-red-300/90 lg:order-3 lg:h-full lg:flex-col">
              <ChevronsUp className="enemy-cue h-5 w-5 lg:rotate-90" />
              <span className="lg:[writing-mode:vertical-rl]">Hướng địch</span>
            </div>

            <div className="order-2 lg:order-2">
              <RowLabel>Hàng trước</RowLabel>
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
                {front.map((h, i) => (
                  <HeroSlot key={h.id} hero={h}  index={i} />
                ))}
              </div>
            </div>

            <div className="order-3 lg:order-1">
              <RowLabel>Hàng sau</RowLabel>
              <div className="grid grid-cols-2 gap-3">
                {back.map((h, i) => (
                  <HeroSlot key={h.id} hero={h} index={i + 2} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Thông tin đội hình */}
        <aside key={lineup.id} className="card rise-in self-start p-5">
          <p className="eyebrow">
            <Sparkles className="h-3.5 w-3.5" />
            {lineup.stage}
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-ink">{lineup.name}</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">{lineup.summary}</p>
          <div className="my-5 h-px bg-line" />
          <Stats heroes={[...front, ...back]} lineup={lineup} />
          <div className="my-5 h-px bg-line" />
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-gold-deep">Mẹo dùng</p>
          <ul className="space-y-2 text-sm leading-relaxed text-ink-soft">
            {lineup.tips.map((t) => (
              <li key={t} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
                {t}
              </li>
            ))}
          </ul>
          <Link href="/anh-hung" className="btn-fantasy-gold mt-6 w-full text-sm">
            Xem chi tiết tướng
            <ArrowRight className="h-4 w-4" />
          </Link>
        </aside>
      </div>

      <p className="text-center text-xs text-ink-soft">
        Hàng trước gồm 2 tướng chịu đòn, hàng sau gồm 4 tướng gây sát thương và hỗ trợ. Bấm vào tướng để xem kỹ năng.
      </p>
    </div>
  );
}
