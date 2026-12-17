"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import skins from "@/data/kingdom/troops.json";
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

const catalog = skins.flatMap((s, rarity) => s.items.map((i) => ({ ...i, art: i.image, rarity })));

export default function Troops() {
  const { lang, t } = useLanguage();
  const fmt = useNumbers();
  const rarities = useRarities();
  const [query, search] = useState("");
  const [filter, byRarity] = useState(0);
  const [name, select] = useState("");
  const [mode, view] = useState(0);
  const options = catalog.filter(
    (i) =>
      (filter === 0 || i.rarity === filter - 1) &&
      normalizeSearch([i.name, i.vi, i.desc, i.effect].join(" ")).includes(normalizeSearch(query)),
  );
  const skin = options.find((o) => o.name === name) ?? options[0] ?? catalog[0];
  const range = useRange(1, 50);
  const honor = useRange(0, 150);
  const group = skins[skin.rarity];
  const rows = group.costs.slice(range.from, range.to);
  const medals = rows.reduce((a, r) => a + r.medals, 0);
  const copies = rows.reduce((a, r) => a + r.copies, 0);
  const first = Math.max(0, Math.min(honor.to, 100) - honor.from);
  const last = honor.to - honor.from - first;
  const honorCopies = Math.ceil(first / 5) + last * 2;
  const honorMedals = group.honor * (honor.to - honor.from);
  let spent = 0;
  return (
    <>
      <div className="kd-tools">
        <Choices
          names={[t("All", "Tất cả"), ...rarities]}
          label={t("Rarity", "Phẩm chất")}
          active={filter}
          onPick={byRarity}
        />
        <Finder query={query} update={search} placeholder={t("Name, PvP, morale…", "Tên, PvP, sĩ khí…")} />
      </div>
      {!options.length ? (
        <div className="card kd-panel">
          <span>{t("No matching skins.", "Không tìm thấy quân trang.")}</span>
          <button
            className="kd-preset"
            onClick={() => {
              search("");
              byRarity(0);
            }}
          >
            {t("Clear filters", "Xóa bộ lọc")}
          </button>
        </div>
      ) : (
        <>
          <div className="kd-gallery">
            <Picker
              items={options}
              current={skin}
              choose={(x) => select(x.name)}
              label={(x) => t(x.name, x.vi)}
              title={t("Troop skins", "Mẫu quân trang")}
            />
            <article className="card kd-panel kd-detail">
              <header>
                <div className="kd-portrait">
                  <Picture id={skin.art} size={122} />
                </div>
                <div>
                  <span className="kd-tag" data-rarity={skin.rarity}>
                    <Picture id={skin.faction} size={28} />
                    {rarities[skin.rarity]}
                  </span>
                  <h2>{t(skin.name, skin.vi)}</h2>
                  {lang === "vi" && <small>{skin.name}</small>}
                </div>
              </header>
              <div className="kd-metrics">
                <Metric image="13-E3" label={t("All soldiers · ATK", "Toàn quân · Công")}>
                  +{fmt(skin.atk)}
                </Metric>
                <Metric image="13-F3" label={t("All soldiers · HP", "Toàn quân · HP")}>
                  +{fmt(skin.hp)}
                </Metric>
              </div>
              <div>
                <h3 className="mb-2">{t("Equipped queue", "Đội trang bị")}</h3>
                <p className="kd-skill">{t(skin.effect, skin.desc)}</p>
              </div>
            </article>
          </div>
          <div className="kd-tools">
            <h2>
              {t("Upgrade costs", "Chi phí nâng cấp")} · {t(skin.name, skin.vi)}
            </h2>
            <Choices
              names={[t("Level 1–50", "Cấp 1–50"), t("Honor 1–150", "Vinh Dự 1–150")]}
              active={mode}
              onPick={view}
              label={t("Stage", "Giai đoạn")}
            />
          </div>
          <section className="kd-plan">
            <div className="card kd-panel">
              {mode === 0 ? (
                <LevelRange
                  range={range}
                  min={1}
                  max={50}
                  presets={[
                    [1, 10],
                    [10, 20],
                    [20, 30],
                    [30, 40],
                    [40, 50],
                    [1, 50],
                  ]}
                />
              ) : (
                <LevelRange
                  range={honor}
                  min={0}
                  max={150}
                  presets={[
                    [0, 100],
                    [100, 150],
                    [0, 150],
                  ]}
                />
              )}
            </div>
            <div className="kd-metrics" aria-live="polite">
              <Metric image="8-K3" label={t("Medals", "Huy chương")}>
                {fmt(mode ? honorMedals : medals)}
              </Metric>
              <Metric
                image={group.copy}
                label={mode ? t("Or copies", "Hoặc bản sao") : t("Skin copies", "Bản sao quân trang")}
              >
                {fmt(mode ? honorCopies : copies)}
              </Metric>
            </div>
          </section>
          {mode === 0 ? (
            <>
              <Breakdown
                title={t("Cost per level", "Chi tiết huy chương và bản sao")}
                headers={[
                  t("Level", "Cấp"),
                  t("Steps × medals", "Bước × huy chương"),
                  t("Medals", "Huy chương"),
                  t("Copies", "Bản sao"),
                  t("Running medals", "Huy chương lũy kế"),
                ]}
                rows={rows.map((r) => {
                  spent += r.medals;
                  return [
                    r.level + (r.copies ? " ★" : ""),
                    r.steps.map((s) => s.count + " × " + fmt(s.per)).join(" + ") || "★",
                    fmt(r.medals),
                    r.copies ? (
                      <span key="copies">
                        <Picture id={group.copy} size={24} /> × {r.copies}
                      </span>
                    ) : (
                      0
                    ),
                    fmt(spent),
                  ];
                })}
                foot={[t("Total", "Tổng"), "", fmt(medals), copies, fmt(medals)]}
              />
              <p className="kd-note">
                {t(
                  "Totals use individual costs. The source lists level 17 and 17/1–2 separately. Both are included at 17. Level 50 is a star milestone paid in copies. The source running total at 7 is inconsistent.",
                  "Tổng tính theo chi phí từng dòng vì lũy kế cấp 7 trong bảng nguồn bị lệch. Cấp 17 gộp cả dòng 17 và hai bước 17/1, 17/2. Mốc 50 chỉ dùng bản sao để tăng sao.",
                )}
              </p>
            </>
          ) : (
            <>
              <Breakdown
                title={t("Two ways to upgrade Honor", "Hai cách nâng Vinh Dự")}
                headers={[
                  t("Honor", "Vinh Dự"),
                  t("Copies", "Bản sao"),
                  t("Medals per level", "Huy chương mỗi cấp"),
                ]}
                rows={[
                  [
                    <span key="start">
                      <Picture id="8-B93" size={26} /> 1–100
                    </span>,
                    t("1 per 5 levels", "1 mỗi 5 cấp"),
                    fmt(group.honor),
                  ],
                  [
                    <span key="end">
                      <Picture id="8-B101" size={26} /> 101–150
                    </span>,
                    t("2 per level", "2 mỗi cấp"),
                    fmt(group.honor),
                  ],
                ]}
              />
              <p className="kd-note">
                {t(
                  "Choose medals or copies. The copy estimate uses the written rule in the sheet, rounding up to blocks of 5 through level 100.",
                  "Chọn một trong hai cách nâng. Số bản sao tính theo mô tả trong bảng, làm tròn lên theo nhóm 5 cấp đến hết cấp 100.",
                )}
              </p>
            </>
          )}
        </>
      )}
    </>
  );
}
