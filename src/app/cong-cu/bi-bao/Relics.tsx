"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { items, price, sets } from "@/data/kingdom/relics.json";
import { normalizeSearch } from "@/lib/search";
import {
  Breakdown,
  Choices,
  Finder,
  LevelRange,
  Metric,
  useNumbers,
  useRange,
  useRarities,
} from "../_kingdom/Kingdom";
import Picture from "../_kingdom/Picture";
import Picker from "../_kingdom/Picker";

const setNames = ["Liên Minh · Kho Huyền Thuật", "Bộ Tộc · Uy Long", "Thiên Nhiên · Lời Thề Rừng Thiêng"];
const bonuses = [
  "Tăng 1 giây trói của Cung Dây Leo và 1 giây Che Chở của Vương Miện Bất Bại.",
  "Tăng 1 giây Lôi Trói của Phán Quyết Lôi Đình và 1 giây Bất Khuất của Trái Tim Rồng.",
  "Tăng 1 giây hóa đá của Trượng Hóa Đá và 1 giây Kháng Cự của Ngọc Hộ Hồn.",
];

function Shards({ rarity }: { rarity: number }) {
  const { t } = useLanguage();
  const fmt = useNumbers();
  const rarities = useRarities();
  const ranks = price[rarity];
  const range = useRange(0, 25);
  const { from, to } = range;
  const colors = [t("Gold", "Vàng"), t("Red", "Đỏ"), t("White", "Trắng"), t("Hollow", "Rỗng")];
  const star = (rank: number) =>
    rank === 0 ? "0 ★" : colors[Math.floor((rank - 1) / 5)] + " " + (((rank - 1) % 5) + 1) + "★";
  const describe = (n: number) => star(Math.floor(n / 5)) + (n % 5 ? " + " + (n % 5) + "/5" : "");
  const cost = (n: number) =>
    (ranks[Math.floor(n / 5) - 1]?.total ?? 0) + (n % 5) * (ranks[Math.floor(n / 5)]?.per ?? 0);
  const reached = ranks[Math.floor(to / 5) - 1];
  const selected = ranks
    .map((r, i) => ({ ...r, i, steps: Math.min(to, (i + 1) * 5) - Math.max(from, i * 5) }))
    .filter((r) => r.steps > 0);
  const total = cost(to) - cost(from);
  return (
    <>
      <h2>
        {t("Star upgrades", "Tăng sao Bí Bảo")} · {rarities[rarity]}
      </h2>
      <section className="kd-plan">
        <div className="card kd-panel">
          <LevelRange range={range} min={0} max={100} label={describe} />
          <Choices
            label={t("Full tier", "Trọn bậc")}
            names={[...colors, t("All", "Tất cả")]}
            active={to - from === 25 && from % 25 === 0 ? from / 25 : from === 0 && to === 100 ? 4 : -1}
            onPick={(i) => range.set(i === 4 ? 0 : i * 25, i === 4 ? 100 : (i + 1) * 25)}
          />
        </div>
        <div className="kd-metrics" aria-live="polite">
          <div className="kd-metric kd-highlight">
            {reached && <Picture id={reached.pic} wide size={25} />}
            <div>
              <span>
                {t("Shards required", "Mảnh cần dùng")} · {describe(to)}
              </span>
              <strong>{fmt(total)}</strong>
            </div>
          </div>
          <Metric label={t("All heroes · ATK", "Mọi anh hùng · Công")} image="13-E3">
            {fmt(reached?.atk)}
          </Metric>
          <Metric label={t("All heroes · HP", "Mọi anh hùng · HP")} image="13-F3">
            {fmt(reached?.hp)}
          </Metric>
        </div>
      </section>
      <small>
        {t(
          "Bonuses are shown at the last complete star. Each star has five steps.",
          "Mỗi sao có 5 bước. Thuộc tính hiển thị theo sao trọn vẹn gần nhất đã đạt.",
        )}
      </small>
      <Breakdown
        title={t("Shards by rank", "Mảnh theo từng sao")}
        headers={[
          t("Star", "Sao"),
          t("Per 1/5", "Mỗi 1/5"),
          t("Full star", "Trọn sao"),
          t("Selected", "Cần dùng"),
          t("Full tier", "Trọn bậc"),
          t("Total at star", "Lũy kế đủ sao"),
          t("ATK", "Công"),
          "HP",
        ]}
        rows={selected.map((r) => [
          <span key="star">
            <Picture id={r.pic} size={22} wide /> {star(r.i + 1)}
          </span>,
          fmt(r.per),
          fmt(r.full),
          fmt(r.per * r.steps),
          fmt(r.tier),
          fmt(r.total),
          fmt(r.atk),
          fmt(r.hp),
        ])}
        foot={[t("Total", "Tổng"), "", "", fmt(total), "", "", "", ""]}
      />
    </>
  );
}

export default function Relics() {
  const { t, lang } = useLanguage();
  const rarities = useRarities();
  const [name, select] = useState("Petrification Staff");
  const [filter, byRarity] = useState(0);
  const [group, bySet] = useState(0);
  const [query, search] = useState("");
  const choices = items
    .filter(
      (i) =>
        (!filter || i.rarity === filter - 1) &&
        (!group || i.set === group - 1) &&
        normalizeSearch([i.name, i.vi, ...i.skills.flatMap((s) => [s.en, s.vi])].join(" ")).includes(
          normalizeSearch(query),
        ),
    )
    .sort((a, b) => a.rarity - b.rarity || (a.set ?? 3) - (b.set ?? 3));
  const item = choices.find((i) => i.name === name) ?? choices[0];
  const set = item?.set == null ? null : sets[item.set];
  const variable = item?.skills.some((s) => s.en.includes("{"));
  return (
    <>
      <div className="kd-tools">
        <Choices
          label={t("Rarity", "Phẩm chất")}
          active={filter}
          names={[t("All", "Tất cả"), ...rarities]}
          onPick={(i) => {
            byRarity(i);
            bySet(0);
          }}
        />
        <select
          className="field w-full! text-sm sm:w-auto!"
          aria-label={t("Faction set", "Bộ theo hệ")}
          value={group}
          onChange={(e) => {
            bySet(+e.target.value);
            byRarity(0);
          }}
        >
          <option value={0}>{t("All sets", "Tất cả các bộ")}</option>
          {sets.map((s, i) => (
            <option key={i} value={i + 1}>
              {t(s.name, setNames[i])}
            </option>
          ))}
        </select>
        <Finder
          query={query}
          update={search}
          placeholder={t("Find a relic or effect…", "Tìm Bí Bảo, hiệu ứng…")}
        />
      </div>
      <div className="kd-gallery">
        <Picker
          items={choices}
          label={(i) => t(i.name, i.vi)}
          current={item}
          choose={(i) => select(i.name)}
          title={t("Relics", "Kho Bí Bảo")}
        />
        {item && (
          <article className="card kd-panel kd-detail">
            <header>
              <div className="kd-portrait">
                <Picture id={item.art} size={112} />
              </div>
              <div>
                <span className="kd-tag" data-rarity={item.rarity}>
                  <Picture id={item.role} size={23} />
                  {rarities[item.rarity]}
                </span>
                <h2>{t(item.name, item.vi)}</h2>
                {lang === "vi" && <small>{item.name}</small>}
              </div>
            </header>
            {item.skills.map((s) => (
              <div className="kd-skill" key={s.art}>
                <Picture id={s.art} size={39} />
                <p>{lang === "vi" && "summary" in s ? s.summary : t(s.en, s.vi).replace(/\{\d+\}/g, "…")}</p>
              </div>
            ))}
            {variable && (
              <details key={item.name} className="text-sm text-ink-soft">
                <summary className="cursor-pointer text-gold">
                  {t("Source with missing coefficients", "Chi tiết · Bảng nguồn còn thiếu hệ số")}
                </summary>
                {item.skills.map((s) => (
                  <p key={s.art} className="mt-3">
                    {t(s.en, s.vi).replace(/\{\d+\}/g, "…")}
                  </p>
                ))}
                <p className="mt-2">
                  {t("… indicates an unspecified value.", "Dấu … chỉ giá trị chưa có trong bảng.")}
                </p>
              </details>
            )}
            {set && item.set != null && (
              <section className="space-y-3 rounded-xl bg-night/50 p-4">
                <h3 className="flex items-center gap-2">
                  <Picture id={set.art} size={24} />
                  {t(set.name, setNames[item.set])}
                </h3>
                <div className="flex items-center gap-2">
                  {items
                    .filter((i) => i.set === item.set)
                    .map((i) => (
                      <button
                        className="kd-preset"
                        key={i.name}
                        title={t(i.name, i.vi)}
                        aria-pressed={item === i}
                        onClick={() => {
                          search("");
                          select(i.name);
                        }}
                      >
                        <Picture id={i.art} size={40} alt={t(i.name, i.vi)} />
                      </button>
                    ))}
                </div>
                <div className="kd-skill">
                  <Picture id={set.icon} size={30} />
                  <p className="whitespace-pre-line text-sm">{t(set.bonus, bonuses[item.set])}</p>
                </div>
                <div className="kd-skill">
                  <Picture id={set.extra} size={30} />
                  <p className="text-sm">
                    {t(
                      "If your team's relics outrank the enemy's in stars, enemy relic damage, healing and effect durations are halved. Only Legendary or higher relics count.",
                      "Khi sao Bí Bảo của đội cao hơn địch, sát thương, hồi máu và thời gian hiệu lực của Bí Bảo địch giảm một nửa. Chỉ tính Bí Bảo từ Huyền Thoại trở lên.",
                    )}
                  </p>
                </div>
              </section>
            )}
          </article>
        )}
      </div>
      {item && <Shards rarity={item.rarity} />}
    </>
  );
}
