"use client";

import { useState } from "react";
import Picture from "../_kingdom/Picture";
import costs from "@/data/kingdom/food.json";
import { useLanguage } from "@/context/LanguageContext";
import { Amount, Breakdown, Choices, LevelRange, Metric, useNumbers, useRange } from "../_kingdom/Kingdom";

export default function Food() {
  const { t } = useLanguage();
  const fmt = useNumbers();
  const range = useRange(1, 100);
  const { from, to } = range;
  const [count, heroes] = useState(1);
  const [stock, inventory] = useState(0);
  const [group, groupBy] = useState(0);
  const step = group ? 1 : 10;
  const selected = costs.slice(from, to);
  const each = selected.reduce((a, b) => a + b, 0);
  const total = each * count;
  let spent = 0;
  const rows = [];
  for (let start = from + 1; start <= to; ) {
    const end = Math.min(to, Math.ceil(start / step) * step);
    const amount = costs.slice(start - 1, end).reduce((a, b) => a + b, 0);
    spent += amount * count;
    rows.push([
      start === end ? end : start + "–" + end,
      fmt(amount),
      fmt(amount * count),
      fmt(spent),
      fmt(Math.max(0, spent - stock)),
    ]);
    start = end + 1;
  }
  return (
    <>
      <section className="kd-plan">
        <div className="card kd-panel">
          <h2>{t("Level up your team", "Nâng cấp đội hình")}</h2>
          <LevelRange
            range={range}
            min={1}
            max={costs.length}
            presets={[
              [1, 100],
              [100, 200],
              [200, 300],
              [300, 340],
              [1, 340],
            ]}
          />
          <div className="grid grid-cols-[.85fr_1.15fr] gap-3">
            <Amount label={t("Heroes", "Số anh hùng")} value={count} min={1} onChange={heroes} />
            <Amount label={t("Meat in stock", "Thịt trong kho")} value={stock} onChange={inventory} />
          </div>
        </div>
        <div className="kd-metrics" aria-live="polite">
          <div className="kd-metric kd-highlight">
            <div className="kd-portrait">
              <Picture id="4-B2" size={112} />
            </div>
            <div>
              <span>{t("Meat still needed", "Thịt cần bổ sung")}</span>
              <strong>{fmt(Math.max(0, total - stock))}</strong>
              <small>
                {stock > total
                  ? t("Surplus ", "Còn dư ") + fmt(stock - total)
                  : t("Level ", "Cấp ") + from + " → " + to + " · " + count + t(" heroes", " anh hùng")}
              </small>
            </div>
          </div>
          <Metric label={t("Per hero", "Mỗi anh hùng")}>{fmt(each)}</Metric>
          <Metric label={t("Team total", "Cả đội")}>{fmt(total)}</Metric>
        </div>
      </section>
      <div className="kd-tools">
        <Choices
          label={t("Group levels", "Gộp cấp")}
          names={[t("10 levels", "Mỗi 10 cấp"), t("Per level", "Từng cấp")]}
          active={group}
          onPick={groupBy}
        />
        <small>
          {t(
            "All heroes start at the same level. Costs start at the next level.",
            "Các anh hùng cùng cấp xuất phát. Chi phí tính từ cấp kế tiếp.",
          )}
        </small>
      </div>
      <Breakdown
        title={t("Hero food requirements", "Lượng thịt theo cấp")}
        headers={[
          t("Level", "Cấp"),
          t("Per hero", "Mỗi anh hùng"),
          t("Team", "Cả đội"),
          t("Running total", "Lũy kế cả đội"),
          t("Shortfall", "Còn thiếu"),
        ]}
        rows={rows}
        foot={[t("Total", "Tổng"), fmt(each), fmt(total), fmt(total), fmt(Math.max(0, total - stock))]}
      />
    </>
  );
}
