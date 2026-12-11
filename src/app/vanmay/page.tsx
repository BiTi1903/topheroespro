"use client";

import { useEffect, useRef, useState } from "react";
import { Gift, Trophy, Sparkles, Package } from "lucide-react";
import PageHeader, { PAGE_ART } from "@/components/ui/PageHeader";
import Tilt3DCard from "@/components/ui/Tilt3DCard";
import { CHESTS, CHEST_IMAGES, JACKPOT, RARE_ITEMS, type ChestId } from "@/data/chests";
import { useLanguage } from "@/context/LanguageContext";

interface ResultItem {
  name: string;
  count: number;
  rate: number;
  image: string;
}

const QUICK = [10, 50, 100, 500];

const CHEST_NAMES_EN: Record<ChestId, string> = {
  fortress: "Castle Skin Chest",
  silver: "Silver Chest",
  gold: "Gold Chest",
};

function roll(chestId: ChestId, quantity: number): ResultItem[] {
  const chest = CHESTS[chestId];
  const total = chest.items.reduce((s, i) => s + i.rate, 0);
  const counts: Record<string, number> = {};
  for (let n = 0; n < quantity; n++) {
    const r = Math.random() * total;
    let acc = 0;
    for (const item of chest.items) {
      acc += item.rate;
      if (r <= acc) {
        counts[item.name] = (counts[item.name] || 0) + 1;
        break;
      }
    }
  }
  return chest.items
    .filter((i) => counts[i.name])
    .map((i) => ({ name: i.name, count: counts[i.name], rate: i.rate, image: i.image }))
    .sort((a, b) => Number(RARE_ITEMS.includes(b.name)) - Number(RARE_ITEMS.includes(a.name)) || a.rate - b.rate || b.count - a.count);
}

function LootIcon({ src, name }: { src: string; name: string }) {
  const [failed, setFailed] = useState(false);
  if (failed || !src) {
    return <Package className="h-6 w-6 text-[#b7801c]" />;
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={name}
      loading="eager"
      onError={() => setFailed(true)}
      className="h-full w-full object-contain"
    />
  );
}

export default function LuckPage() {
  const { lang, t } = useLanguage();
  const [chestId, setChestId] = useState<ChestId>("fortress");
  const [quantity, setQuantity] = useState(10);
  const [results, setResults] = useState<ResultItem[]>([]);
  const [shown, setShown] = useState(0);
  const [opened, setOpened] = useState(0);
  const [opening, setOpening] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const shakeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(
    () => () => {
      if (timer.current) clearInterval(timer.current);
      if (shakeTimer.current) clearTimeout(shakeTimer.current);
    },
    []
  );

  const open = () => {
    if (timer.current) clearInterval(timer.current);
    if (shakeTimer.current) clearTimeout(shakeTimer.current);

    const r = roll(chestId, quantity);
    setResults([]);
    setShown(0);
    setOpened(quantity);
    setOpening(true);

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const reveal = () => {
      setOpening(false);
      setResults(r);
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
      if (prefersReduced) {
        setShown(r.length);
        return;
      }
      let i = 0;
      timer.current = setInterval(() => {
        i++;
        setShown(i);
        if (i >= r.length && timer.current) clearInterval(timer.current);
      }, 95);
    };

    if (prefersReduced) {
      reveal();
    } else {
      shakeTimer.current = setTimeout(reveal, 520);
    }
  };

  const done = !opening && results.length > 0 && shown >= results.length;
  const jackpot = JACKPOT[chestId];
  const hitJackpot = results.some((r) => r.name === jackpot);

  return (
    <>
      <PageHeader
        image={PAGE_ART.s4}
        eyebrow="Công cụ tính"
        title={t("3D Chest Luck Simulator", "Thử Vận May Mở Rương 3D")}
        subtitle={t(
          "Simulate opening chests with real in-game drop rates and 3D reveal effects.",
          "Mô phỏng mở rương theo tỉ lệ thực tế với hiệu ứng rung rương và lật thẻ 3D trước khi mở trong game."
        )}
      />
      <div className="mx-auto mt-10 max-w-7xl space-y-6 px-4 pb-16 sm:px-6 lg:px-8 [&>*]:max-w-5xl">
        {/* 3D Tilt Chest Selector */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {(Object.keys(CHESTS) as ChestId[]).map((id) => {
            const active = chestId === id;
            const label = lang === "vi" ? CHESTS[id].name : CHEST_NAMES_EN[id];
            return (
              <Tilt3DCard key={id} maxTilt={8} className="rounded-3xl">
                <button
                  type="button"
                  onClick={() => {
                    setChestId(id);
                    setResults([]);
                    setOpening(false);
                  }}
                  className={`flex h-full w-full items-center gap-4 rounded-3xl p-4 text-left transition-all cursor-pointer sm:flex-col sm:p-5 sm:text-center ${
                    active
                      ? "bg-gradient-to-br from-amber-100 to-yellow-50 shadow-[0_14px_30px_rgba(201,130,18,0.22)] ring-2 ring-[#d98d14]"
                      : "bg-white/90 shadow-sm hover:bg-white hover:shadow-md"
                  }`}
                >
                  <span className="relative grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-white p-2 shadow-sm sm:h-20 sm:w-20">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={CHEST_IMAGES[id]} alt={label} loading="eager" className="h-full w-full object-contain" />
                  </span>
                  <span className="min-w-0">
                    <span className="font-display block text-base font-extrabold text-[#141927] sm:text-lg">
                      {label}
                    </span>
                    <span className="mt-0.5 block text-xs font-semibold text-ink-soft">
                      {t("Jackpot", "Giải lớn")}: {JACKPOT[id]}
                    </span>
                  </span>
                </button>
              </Tilt3DCard>
            );
          })}
        </div>

        {/* Quantity + Open CTA */}
        <div className="flex flex-col gap-4 rounded-3xl bg-white/90 p-6 shadow-[0_10px_32px_rgba(30,27,46,0.06)] sm:flex-row sm:items-end">
          <label className="block flex-1">
            <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ink-soft">
              {t("Chest quantity", "Số lượng rương")}
            </span>
            <input
              type="number"
              min={1}
              max={10000}
              className="field"
              value={quantity}
              onChange={(e) => setQuantity(Math.min(10000, Math.max(1, parseInt(e.target.value) || 1)))}
            />
          </label>
          <div className="flex flex-wrap gap-2">
            {QUICK.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => setQuantity(q)}
                className={`rounded-xl px-3.5 py-2.5 text-sm font-bold transition cursor-pointer ${
                  quantity === q
                    ? "bg-amber-200/90 text-[#7c4704] shadow-sm"
                    : "bg-[#ece7dc] text-[#141927] hover:bg-amber-100/70"
                }`}
              >
                {q}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={open}
            disabled={opening}
            className="btn-fantasy-gold !px-6 !py-3 text-sm uppercase tracking-wider disabled:opacity-70"
          >
            <Gift className="h-4 w-4" />
            <span>{opening ? t("Opening...", "Đang mở...") : t("Open Chests", "Mở Rương")}</span>
          </button>
        </div>

        {/* 3D Shaking Chest Opening Stage */}
        {opening && (
          <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-b from-[#1e1834] to-[#2c2147] p-10 text-center text-white shadow-xl">
            <div className="pedestal-ring pointer-events-none absolute h-44 w-44 rounded-full border-2 border-dashed border-amber-300/60" />
            <div className="pointer-events-none absolute h-32 w-32 rounded-full bg-amber-400/30 blur-2xl" />
            <div className="animate-chest-shake relative z-10 grid h-28 w-28 place-items-center rounded-3xl bg-white/10 p-3 backdrop-blur-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={CHEST_IMAGES[chestId]}
                alt={CHESTS[chestId].name}
                className="h-full w-full object-contain drop-shadow-[0_10px_24px_rgba(255,210,90,0.5)]"
              />
            </div>
            <p className="font-display relative z-10 mt-4 text-lg font-bold text-amber-200">
              {t(`Opening ${opened} chests...`, `Đang mở ${opened} rương...`)}
            </p>
          </div>
        )}

        {/* 3D Flip Loot Results */}
        {results.length > 0 && (
          <div ref={resultRef} className="scroll-mt-28 space-y-5">
            {done && (
              <div
                className={`animate-pop-in flex flex-col items-center gap-2 rounded-3xl p-6 text-center shadow-sm ${
                  hitJackpot
                    ? "bg-gradient-to-r from-amber-100 via-yellow-50 to-amber-100 ring-2 ring-amber-400/60"
                    : "bg-white/95"
                }`}
              >
                <span
                  className={`grid h-12 w-12 place-items-center rounded-2xl ${
                    hitJackpot ? "bg-amber-200 text-[#8a5a0b]" : "bg-[#ece7dc] text-ink-soft"
                  }`}
                >
                  {hitJackpot ? <Trophy className="h-6 w-6" /> : <Sparkles className="h-6 w-6" />}
                </span>
                <div className="font-display text-xl font-extrabold text-[#141927]">
                  {hitJackpot
                    ? t(`Congratulations! You hit ${jackpot}!`, `Chúc mừng! Bạn đã trúng ${jackpot}!`)
                    : t(
                        `Opened ${opened} chests without ${jackpot}. Try again!`,
                        `Đã mở ${opened} rương nhưng chưa ra ${jackpot}. Thử lại lần nữa nhé!`
                      )}
                </div>
              </div>
            )}

            <h2 className="font-display text-2xl font-bold text-[#141927]">
              {t(`Results from ${opened} chests`, `Kết quả mở ${opened} rương`)}
            </h2>
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4">
              {results.slice(0, shown).map((r) => {
                const rare = RARE_ITEMS.includes(r.name);
                return (
                  <Tilt3DCard
                    key={r.name}
                    maxTilt={7}
                    glareColor={rare ? "rgba(255, 210, 96, 0.45)" : "rgba(255, 255, 255, 0.35)"}
                    className="rounded-2xl"
                  >
                    <div
                      className={`animate-card-flip flex h-full items-center gap-3 rounded-2xl p-3.5 shadow-sm ${
                        rare
                          ? "bg-gradient-to-br from-amber-100 to-yellow-50 ring-1 ring-amber-400/60"
                          : r.rate < 5
                            ? "bg-gradient-to-br from-purple-50 to-fuchsia-50 ring-1 ring-purple-200/70"
                            : "bg-white/95"
                      }`}
                    >
                      <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-xl bg-white p-1.5 shadow-sm">
                        <LootIcon src={r.image} name={r.name} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="line-clamp-2 text-xs font-bold leading-snug text-[#141927]">
                          {r.name}
                        </div>
                        <div className="font-display text-xl font-extrabold text-[#8a5a0b]">×{r.count}</div>
                        <div className="text-[11px] font-semibold text-ink-soft">
                          {t("Rate", "Tỉ lệ")} {r.rate}%
                        </div>
                      </div>
                    </div>
                  </Tilt3DCard>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
