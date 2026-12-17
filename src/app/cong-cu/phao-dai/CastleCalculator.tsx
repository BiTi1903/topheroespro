"use client";

import { useState } from "react";
import { Check, Copy, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CASTLE_LEVELS } from "@/data/castle";
import current from "@/data/kingdom/castle.json";
import { Breakdown, Choices, LevelRange, Metric, useNumbers, useRange } from "../_kingdom/Kingdom";
import Picture from "../_kingdom/Picture";

const previous = CASTLE_LEVELS.map((r) => ({ ...r, req: r.requirements, badge: null, boost: false }));
const keys = ["wood", "stone", "ruby", "dragon"] as const;
const icons = ["1-C2", "1-D2", "1-E2", "1-I2"];

function translate(req: string) {
  return req
    .replace("Research Cottage", "Viện Nghiên Cứu")
    .replace("Hospital", "Bệnh Viện")
    .replace("Guild", "Bang Hội")
    .replace("Training Ground", "Sân Tập")
    .replace("League Barracks", "Trại Lính Liên Minh")
    .replace("Horde Barracks", "Trại Lính Bộ Tộc")
    .replace("Nature Barracks", "Trại Lính Thiên Nhiên")
    .replace(/Any (of )?Barracks?/, "Trại Lính bất kỳ")
    .replace(/Brilliance Lv\.|B(?=\d)/gi, "Quang Huy ");
}

export default function CastleCalculator() {
  const { t } = useLanguage();
  const fmt = useNumbers();
  const [legacy, choose] = useState(0);
  const range = useRange(40, 45);
  const { from, to } = range;
  const [discount, setDiscount] = useState(false);
  const [copied, setCopied] = useState(false);
  const data = legacy ? previous : current;
  const rows = data.filter((r) => r.level > from && r.level <= to);
  const names = [t("Wood", "Gỗ"), t("Stone", "Đá"), "Ruby", t("Dragon Essence", "Tinh Chất Rồng")];
  const amounts = rows.map((row) => keys.map((k) => Math.round(row[k] * (discount && k !== "dragon" ? 0.95 : 1))));
  const totals = keys.map((_, i) => amounts.reduce((sum, row) => sum + row[i], 0));
  const br = t("Brilliance", "Quang Huy");
  const level = (n: number) =>
    n > 40 && n % 5 === 0 ? n + " · " + br + " " + (n - 40) / 5 : t("Lv. ", "Cấp ") + n;
  const [copyError, setError] = useState(false);
  async function copy() {
    const text = [
      t("Castle", "Pháo Đài") + " " + from + " → " + to + (discount ? " (−5%)" : ""),
      ...names.map((n, i) => n + " · " + fmt(totals[i])),
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setError(false);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError(true);
    }
  }
  return (
    <>
      <div className="kd-tools">
        <Choices
          label={t("Data", "Dữ liệu")}
          active={legacy}
          onPick={(i) => {
            if (i !== legacy) {
              choose(i);
              range.set(i ? 30 : 40, i ? 40 : 45);
            }
          }}
          names={["TopHeroes Tables · 10–80", t("Previous · 21–55", "Bảng cũ · 21–55")]}
        />
        <small>
          {legacy
            ? t("Archived costs", "Chi phí lưu từ bản trước")
            : t("Brilliance for servers 108+", "Quang Huy áp dụng cho máy chủ 108 trở lên")}
        </small>
      </div>
      <section className="kd-plan">
        <div className="card kd-panel">
          <h2>{t("Castle levels", "Cấp Pháo Đài")}</h2>
          <LevelRange
            range={range}
            min={legacy ? 20 : 9}
            max={legacy ? 55 : 80}
            label={(n) =>
              n > 40 && n % 5 === 0 ? t("Lv. ", "Cấp ") + n + " · " + t("B", "QH") + (n - 40) / 5 : level(n)
            }
            presets={
              legacy
                ? [
                    [20, 40],
                    [40, 55],
                  ]
                : [
                    [9, 40],
                    [40, 45],
                    [40, 80],
                    [75, 80],
                  ]
            }
          />
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={discount}
              className="h-4 w-4 accent-amber-400"
              onChange={(e) => setDiscount(e.target.checked)}
            />
            <Sparkles size={15} className="text-gold" />
            {t("Tool Improvement I · −5% wood, stone and Ruby", "Cải tiến công cụ I · Giảm 5% gỗ, đá và Ruby")}
          </label>
          <div className="kd-tools">
            <small>
              {rows.length} {t("levels", "cấp")} · {from} → {to}
            </small>
            <button className="kd-preset" onClick={copy}>
              {copied ? <Check size={15} /> : <Copy size={15} />}
              {copied ? t("Copied", "Đã sao chép") : t("Copy costs", "Sao chép chi phí")}
            </button>
            {copyError && (
              <small role="alert">{t("Clipboard access denied.", "Trình duyệt chặn quyền sao chép.")}</small>
            )}
          </div>
        </div>
        <div className="kd-metrics" aria-live="polite">
          {names.map((n, i) => (
            <Metric key={i} label={n} image={icons[i]}>
              {fmt(totals[i])}
            </Metric>
          ))}
        </div>
      </section>
      {!legacy && (
        <div className="flex flex-wrap justify-between gap-2">
          {current
            .filter((r) => r.badge)
            .map((r) => (
              <button
                className="kd-preset grow"
                key={r.level}
                aria-pressed={to === r.level && from === to - 5}
                aria-label={level(r.level)}
                onClick={() => range.set(r.level - 5, r.level)}
              >
                <Picture id={r.badge!} size={31} />
                {r.level - 5} → {r.level}
              </button>
            ))}
        </div>
      )}
      <Breakdown
        title={t("Level costs & requirements", "Chi phí và điều kiện từng cấp")}
        headers={[
          t("Level", "Cấp"),
          ...names.map((n, i) => (
            <span key={i}>
              <Picture id={icons[i]} size={20} /> {n}
            </span>
          )),
          t("Requirements", "Điều kiện"),
        ]}
        rows={rows.map((r, i) => [
          <span key="rank">
            {r.level} {r.badge && <Picture id={r.badge} size={32} alt={level(r.level)} />}
          </span>,
          ...amounts[i].map(fmt),
          <div key="req" className="max-w-80 min-w-52 text-left whitespace-normal text-ink-soft">
            {r.boost && <b className="block text-gold">{t("+5 hero levels", "+5 cấp anh hùng")}</b>}
            {r.badge && <b className="block text-gold">{level(r.level)}</b>}
            {t(r.req, translate(r.req)) || (!r.badge && "—")}
          </div>,
        ])}
        foot={[t("Total", "Tổng"), ...totals.map(fmt), from + " → " + to]}
      />
    </>
  );
}
