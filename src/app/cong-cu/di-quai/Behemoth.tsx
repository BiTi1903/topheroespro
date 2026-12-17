"use client";

import { useState } from "react";
import { levels, stars } from "@/data/kingdom/behemoth.json";
import { useLanguage } from "@/context/LanguageContext";
import { Breakdown, Choices, LevelRange, Metric, useNumbers, useRange } from "../_kingdom/Kingdom";
import Picture from "../_kingdom/Picture";

function sumKnown(values: (number | null)[]) {
  const known = values.filter((v): v is number => v != null);
  return { value: known.length ? known.reduce((a, b) => a + b, 0) : null, missing: values.length - known.length };
}

export default function Behemoth() {
  const { t } = useLanguage();
  const fmt = useNumbers();
  const [mode, change] = useState(0);
  const level = useRange(1, 60);
  const star = useRange(0, 25);
  const selected = levels.slice(level.from, level.to);
  const steps = stars.slice(star.from + 1, star.to + 1);
  const target = levels[level.to - 1];
  const rank = stars[star.to];
  const materials = mode
    ? [
        { image: "13-N3", label: t("Covenant Seal", "Ấn Khế Ước"), ...sumKnown(steps.map((r) => r.seals)) },
        {
          image: "13-O3",
          label: t("Second material", "Vật phẩm thứ hai"),
          ...sumKnown(steps.map((r) => r.stones)),
        },
      ]
    : [
        { image: "13-C3", label: t("Magicite", "Ma thạch"), ...sumKnown(selected.map((r) => r.magicite)) },
        { image: "13-D3", label: t("Magic Core", "Lõi ma thuật"), ...sumKnown(selected.map((r) => r.core)) },
      ];
  const missing = Math.max(...materials.map((m) => m.missing));
  const names = [t("Levels", "Nâng cấp"), t("Stars", "Tăng sao")];
  const tiers = [
    t("Gold", "Vàng"),
    t("Red", "Đỏ"),
    t("White", "Trắng"),
    t("Hollow", "Rỗng"),
    t("Purple", "Tím"),
    t("Blue", "Lam"),
  ];
  function describe(n: number) {
    if (!n) return "0 ★";
    const step = ((n - 1) % 25) + 1;
    return (
      tiers[Math.floor((n - 1) / 25)] +
      " " +
      Math.floor(step / 5) +
      "★" +
      (step % 5 ? " + " + (step % 5) + "/5" : "")
    );
  }
  const matLabels = materials.map((m) => (
    <span key={m.image}>
      <Picture id={m.image} size={23} /> {m.label}
    </span>
  ));
  const summary = materials.map((m) => fmt(m.value));
  return (
    <>
      <div className="kd-tools">
        <Choices active={mode} onPick={change} names={names} label={t("Upgrade type", "Loại nâng cấp")} />
        <small>
          {mode
            ? t("Five steps per star · 6 tiers", "5 bước mỗi sao · 6 bậc")
            : t("The sheet lists full costs through level 121.", "Có đủ chi phí liên tục đến cấp 121.")}
        </small>
      </div>
      <section className="kd-plan">
        <div className="card kd-panel">
          {mode ? (
            <>
              <div className="kd-tools">
                <h2>{t("Star rank", "Bậc sao")}</h2>
                <Picture id={rank.art} wide size={30} alt={describe(star.to)} />
              </div>
              <LevelRange range={star} min={0} max={150} label={describe} />
              <Choices
                label={t("Whole tier", "Trọn bậc")}
                names={tiers}
                active={star.from % 25 === 0 && star.to - star.from === 25 ? star.from / 25 : -1}
                onPick={(i) => star.set(i * 25, (i + 1) * 25)}
              />
            </>
          ) : (
            <>
              <h2>{t("Behemoth level", "Cấp Dị Quái")}</h2>
              <LevelRange
                range={level}
                min={1}
                max={200}
                presets={[
                  [1, 60],
                  [60, 100],
                  [100, 120],
                  [1, 121],
                  [121, 150],
                  [150, 200],
                ]}
              />
            </>
          )}
        </div>
        <div className="kd-metrics" aria-live="polite">
          {materials.map((m) => (
            <Metric
              key={m.image}
              image={m.image}
              label={m.label}
              hint={m.missing ? t("Incomplete", "Chưa đủ dữ liệu") : t("Required", "Cần dùng")}
            >
              {fmt(m.value)}
            </Metric>
          ))}
          {mode ? (
            <>
              <Metric label={t("Level cap", "Giới hạn cấp")} image="13-G3">
                {fmt(rank.limit)}
              </Metric>
              <Metric label={t("Conversion rate", "Tỉ lệ chuyển đổi")}>{fmt(rank.rate)}</Metric>
            </>
          ) : (
            <>
              <Metric image="13-E3" label={t("Deployed · ATK", "Ra trận · Công")}>
                {fmt(target.attack)}
              </Metric>
              <Metric image="13-F3" label={t("Deployed · HP", "Ra trận · HP")}>
                {fmt(target.health)}
              </Metric>
            </>
          )}
        </div>
      </section>
      {missing > 0 && (
        <p
          role="status"
          className="rounded-xl border border-amber-300/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-100"
        >
          {t(
            `Costs missing at ${missing} steps. Only known amounts are summed. The full cost is unknown.`,
            `Thiếu chi phí ở ${missing} mốc. Số hiển thị chỉ cộng các mốc có dữ liệu. Chưa thể xác định tổng cần dùng.`,
          )}
        </p>
      )}
      {mode ? (
        <>
          <small>
            {t(
              "The second item has an icon but no name in the source. Hero bonuses apply to all heroes.",
              "Bảng nguồn chỉ có hình cho vật phẩm thứ hai. Chỉ số công, HP và sát thương áp dụng cho tất cả anh hùng.",
            )}
          </small>
          <Breakdown
            title={t("Hero bonuses and Behemoth attributes", "Thuộc tính anh hùng và Dị Quái")}
            headers={[
              t("Star step", "Bước sao"),
              ...matLabels,
              t("ATK", "Công"),
              "HP",
              <span key="damage">
                <Picture id="13-R3" size={21} /> {t("Damage", "Tăng sát thương")}
              </span>,
              t("Cap", "Giới hạn cấp"),
              t("Conversion", "Chuyển đổi"),
            ]}
            rows={(star.from === 0 ? [stars[0], ...steps] : steps).map((r) => [
              <span key={r.step} className="inline-flex flex-col" title={describe(r.step)}>
                <Picture id={r.art} wide size={22} />
                {describe(r.step)}
              </span>,
              fmt(r.seals),
              fmt(r.stones),
              fmt(r.atk),
              fmt(r.hp),
              fmt(r.damage),
              fmt(r.limit),
              fmt(r.rate),
            ])}
            foot={[missing ? t("Known", "Đã biết") : t("Total", "Tổng"), ...summary, "", "", "", "", ""]}
          />
        </>
      ) : (
        <>
          <small>
            {t(
              "Covenant ATK and HP are examples. Your own hero bonuses change them. Deployed bonuses are shown separately.",
              "Công và HP khế ước là ví dụ vì còn phụ thuộc vào chỉ số của từng anh hùng. Các cột ra trận ghi hiệu ứng khi triển khai Dị Quái.",
            )}
          </small>
          <Breakdown
            title={t("Covenant and deployment", "Khế ước và hiệu ứng ra trận")}
            headers={[
              t("Level", "Cấp"),
              ...matLabels,
              t("Covenant ATK", "Công khế ước"),
              t("Covenant HP", "HP khế ước"),
              t("Hero cap +", "Trần cấp tướng +"),
              t("Deploy ATK", "Công ra trận"),
              t("Deploy HP", "HP ra trận"),
              <span key="reduction">
                <Picture id="13-J3" size={23} /> {t("Damage reduction", "Giảm sát thương")}
              </span>,
            ]}
            rows={(level.from === 1 ? [levels[0], ...selected] : selected).map((r) => [
              r.lvl,
              fmt(r.magicite),
              fmt(r.core),
              fmt(r.atk),
              fmt(r.hp),
              fmt(r.limit),
              fmt(r.attack),
              fmt(r.health),
              fmt(r.reduction),
            ])}
            foot={[missing ? t("Known", "Đã biết") : t("Total", "Tổng"), ...summary, "", "", "", "", "", ""]}
          />
        </>
      )}
    </>
  );
}
