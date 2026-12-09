"use client";

import { useEffect, useRef, useState } from "react";
import { Gift, Trophy, Sparkles } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { CHESTS, CHEST_IMAGES, JACKPOT, RARE_ITEMS, type ChestId } from "@/data/chests";

interface ResultItem {
  name: string;
  count: number;
  rate: number;
  image: string;
}

const QUICK = [10, 50, 100, 500];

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

export default function LuckPage() {
  const [chestId, setChestId] = useState<ChestId>("fortress");
  const [quantity, setQuantity] = useState(10);
  const [results, setResults] = useState<ResultItem[]>([]);
  const [shown, setShown] = useState(0);
  const [opened, setOpened] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(
    () => () => {
      if (timer.current) clearInterval(timer.current);
    },
    []
  );

  const open = () => {
    if (timer.current) clearInterval(timer.current);
    const r = roll(chestId, quantity);
    setResults(r);
    setOpened(quantity);
    setShown(0);
    setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
    let i = 0;
    timer.current = setInterval(() => {
      i++;
      setShown(i);
      if (i >= r.length && timer.current) clearInterval(timer.current);
    }, 140);
  };

  const done = results.length > 0 && shown >= results.length;
  const jackpot = JACKPOT[chestId];
  const hitJackpot = results.some((r) => r.name === jackpot);

  return (
    <>
      <PageHeader
        title="Thử Vận May Mở Rương"
        subtitle="Mô phỏng mở rương theo tỉ lệ thực tế để thử nhân phẩm trước khi mở trong game."
      />
      <div className="mx-auto mt-8 max-w-5xl space-y-6 px-4 pb-16 sm:px-6">
        {/* Chọn rương — đồng đều chiều cao trên cả mobile & desktop */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {(Object.keys(CHESTS) as ChestId[]).map((id) => {
            const active = chestId === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setChestId(id);
                  setResults([]);
                }}
                className={`flex h-full items-center gap-4 rounded-3xl p-4 text-left transition-all cursor-pointer sm:flex-col sm:p-5 sm:text-center ${
                  active
                    ? "bg-gradient-to-br from-amber-100 to-yellow-50 shadow-[0_12px_28px_rgba(201,130,18,0.18)]"
                    : "bg-white/85 shadow-sm hover:bg-white"
                }`}
              >
                <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-white p-2 shadow-sm sm:h-20 sm:w-20">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={CHEST_IMAGES[id]} alt={CHESTS[id].name} className="h-full w-full object-contain" />
                </span>
                <span className="min-w-0">
                  <span className="font-display block text-base font-extrabold text-[#1e1b2e] sm:text-lg">
                    {CHESTS[id].name}
                  </span>
                  <span className="mt-0.5 block text-xs font-semibold text-ink-soft">Giải lớn: {JACKPOT[id]}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Số lượng */}
        <div className="flex flex-col gap-4 rounded-3xl bg-white/85 p-6 shadow-[0_10px_32px_rgba(30,27,46,0.06)] sm:flex-row sm:items-end">
          <label className="block flex-1">
            <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ink-soft">Số lượng rương</span>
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
                    : "bg-[#f4ede0] text-[#1e1b2e] hover:bg-amber-100/70"
                }`}
              >
                {q}
              </button>
            ))}
          </div>
          <button type="button" onClick={open} className="btn-fantasy-gold !px-6 !py-3 text-sm uppercase tracking-wider">
            <Gift className="h-4 w-4" />
            Mở Rương
          </button>
        </div>

        {/* Kết quả */}
        {results.length > 0 && (
          <div ref={resultRef} className="scroll-mt-28 space-y-5">
            {done && (
              <div
                className={`animate-pop-in flex flex-col items-center gap-2 rounded-3xl p-6 text-center shadow-sm ${
                  hitJackpot ? "bg-gradient-to-r from-amber-100 via-yellow-50 to-amber-100" : "bg-white/90"
                }`}
              >
                <span className={`grid h-12 w-12 place-items-center rounded-2xl ${hitJackpot ? "bg-amber-200 text-[#8f5306]" : "bg-[#f4ede0] text-ink-soft"}`}>
                  {hitJackpot ? <Trophy className="h-6 w-6" /> : <Sparkles className="h-6 w-6" />}
                </span>
                <div className="font-display text-xl font-extrabold text-[#1e1b2e]">
                  {hitJackpot
                    ? `Chúc mừng! Bạn đã trúng ${jackpot}!`
                    : `Đã mở ${opened} rương nhưng chưa ra ${jackpot}. Thử lại lần nữa nhé!`}
                </div>
              </div>
            )}

            <h2 className="font-display text-2xl font-bold text-[#1e1b2e]">Kết quả mở {opened} rương</h2>
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4">
              {results.slice(0, shown).map((r) => {
                const rare = RARE_ITEMS.includes(r.name);
                return (
                  <div
                    key={r.name}
                    className={`animate-pop-in flex items-center gap-3 rounded-2xl p-3.5 shadow-sm ${
                      rare
                        ? "bg-gradient-to-br from-amber-100 to-yellow-50"
                        : r.rate < 5
                          ? "bg-gradient-to-br from-purple-50 to-fuchsia-50"
                          : "bg-white/90"
                    }`}
                  >
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white p-1.5 shadow-sm">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={r.image} alt={r.name} className="h-full w-full object-contain" />
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold text-[#1e1b2e]">{r.name}</div>
                      <div className="font-display text-xl font-extrabold text-[#8f5306]">×{r.count}</div>
                      <div className="text-[11px] font-semibold text-ink-soft">Tỉ lệ {r.rate}%</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
