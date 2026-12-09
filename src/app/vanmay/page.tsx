"use client";

import { useEffect, useRef, useState } from "react";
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

  useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);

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
    }, 180);
  };

  const done = results.length > 0 && shown >= results.length;
  const jackpot = JACKPOT[chestId];
  const hitJackpot = results.some((r) => r.name === jackpot);

  return (
    <>
      <PageHeader emoji="🍀" title="Thử vận may" subtitle="Mô phỏng mở rương theo tỉ lệ, xem bạn có trúng giải lớn không. Chỉ để vui thôi nhé!" kind="mage" color="#3fbf78" />
      <div className="mx-auto mt-8 max-w-5xl space-y-6 px-3 sm:px-6">
        {/* Chọn rương */}
        <div className="grid grid-cols-3 gap-3 sm:gap-5">
          {(Object.keys(CHESTS) as ChestId[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => { setChestId(id); setResults([]); }}
              className={`card card-hover flex flex-col items-center p-3 sm:p-5 ${chestId === id ? "bg-sun" : ""}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={CHEST_IMAGES[id]} alt="" className="h-16 w-16 object-contain sm:h-24 sm:w-24" />
              <span className="mt-1 text-center text-sm font-extrabold sm:text-lg">{CHESTS[id].name}</span>
              <span className="hidden text-xs font-semibold text-ink-soft sm:block">Giải lớn: {JACKPOT[id]}</span>
            </button>
          ))}
        </div>

        {/* Số lượng */}
        <div className="card flex flex-col gap-4 p-5 sm:flex-row sm:items-end">
          <label className="block flex-1">
            <span className="mb-1 block font-extrabold">Số rương</span>
            <input
              type="number"
              min={1}
              max={10000}
              className="field"
              value={quantity}
              onChange={(e) => setQuantity(Math.min(10000, Math.max(1, parseInt(e.target.value) || 1)))}
            />
          </label>
          <div className="flex gap-2">
            {QUICK.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => setQuantity(q)}
                className={`rounded-xl border-2 border-ink px-3 py-2 font-extrabold ${quantity === q ? "bg-sky-deep text-white" : "bg-white hover:bg-sky/50"}`}
              >
                {q}
              </button>
            ))}
          </div>
          <button type="button" onClick={open} className="btn btn-berry text-lg">
            🎁 Mở rương
          </button>
        </div>

        {/* Kết quả */}
        {results.length > 0 && (
          <div ref={resultRef} className="scroll-mt-24">
            {done && (
              <div className={`card mb-5 animate-pop-in p-5 text-center ${hitJackpot ? "bg-sun" : "bg-white"}`}>
                <div className="text-4xl">{hitJackpot ? "🎉🎉🎉" : "🥲"}</div>
                <div className="text-xl font-extrabold">
                  {hitJackpot ? `Trúng ${jackpot}! Đỏ quá trời!` : `Mở ${opened} rương mà chưa trúng ${jackpot}. Thử lại nha!`}
                </div>
              </div>
            )}
            <h2 className="section-title mb-4">Kết quả mở {opened} rương</h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {results.slice(0, shown).map((r) => {
                const rare = RARE_ITEMS.includes(r.name);
                return (
                  <div key={r.name} className={`card animate-pop-in flex items-center gap-3 p-3 ${rare ? "bg-sun" : r.rate < 5 ? "bg-[#efe6ff]" : ""}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={r.image} alt="" className="h-12 w-12 shrink-0 rounded-xl border-2 border-ink bg-cream object-contain" />
                    <div className="min-w-0">
                      <div className="truncate text-sm font-extrabold">{r.name}</div>
                      <div className="text-xl font-extrabold">×{r.count}</div>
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
