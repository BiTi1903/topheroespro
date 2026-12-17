"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import data from "@/data/kingdom/village.json";
import { normalizeSearch } from "@/lib/search";
import { Breakdown, Choices, Finder, useNumbers } from "../_kingdom/Kingdom";
import Picker from "../_kingdom/Picker";
import Picture from "../_kingdom/Picture";

const { people, buildings } = data;
const translations: Record<string, string> = data.translations;
type Entry = (typeof people)[number] | (typeof buildings)[number];

export default function Village() {
  const { t, lang } = useLanguage();
  const fmt = useNumbers();
  const [mode, switchTo] = useState(0);
  const [name, select] = useState("");
  const [building, filter] = useState("");
  const [query, search] = useState("");
  const wiki = (s: string) => t(s, translations[s] ?? s);
  const place = (entry: Entry) => ("building" in entry ? entry.building : entry.name) ?? "";
  const pool: Entry[] = mode ? buildings : people;
  const results = pool.filter((x) => {
    const fields = [x.name, place(x), ...x.skills.map((s) => s.name)];
    return (
      (!building || place(x) === building) &&
      normalizeSearch(fields.concat(fields.map((key) => translations[key])).join(" ")).includes(
        normalizeSearch(query),
      )
    );
  });
  const active = results.find((item) => item.name === name) ?? results[0];
  const site = active && buildings.find((b) => b.name === place(active));
  const related = site ? people.filter((p) => p.building === site.name) : [];
  const change = (i: number, key = "") => {
    switchTo(i);
    select(key);
    filter("");
    search("");
  };
  const modes = [t("Famous villagers", "Dân làng nổi tiếng"), t("Building perks", "Thuộc tính công trình")];
  const columns = Array.from({ length: mode ? 6 : 7 }, (_, i) => t("Lv. ", "Cấp ") + (i + 1));
  return (
    <>
      <div className="kd-tools">
        <Choices label={t("Browse by", "Xem theo")} names={modes} active={mode} onPick={(i) => change(i)} />
        <Finder
          query={query}
          update={search}
          placeholder={t("Name, building or skill…", "Tên, công trình hoặc kỹ năng…")}
        />
        {!mode && (
          <select
            className="field w-full! text-sm sm:w-auto!"
            aria-label={t("Building", "Công trình")}
            value={building}
            onChange={(e) => filter(e.target.value)}
          >
            <option value="">{t("All buildings", "Tất cả công trình")}</option>
            {buildings
              .filter((b) => people.some((p) => p.building === b.name))
              .map((b) => (
                <option key={b.name} value={b.name}>
                  {wiki(b.name)}
                </option>
              ))}
          </select>
        )}
      </div>
      <div className="kd-gallery">
        <Picker
          items={results}
          label={(x) => wiki(x.name)}
          current={active}
          choose={(x) => select(x.name)}
          title={modes[mode]}
        />
        {active && (
          <article className="card kd-panel kd-detail">
            <header>
              <div className="kd-portrait">
                <Picture id={active.art} size={110} />
              </div>
              <div>
                <span className="kd-tag">{mode ? t("Building", "Công trình") : t("Villager", "Dân làng")}</span>
                <h2>{wiki(active.name)}</h2>
                {!!mode && lang === "vi" && <small>{active.name}</small>}
                {!mode &&
                  (site ? (
                    <button className="kd-preset" onClick={() => change(1, site.name)}>
                      <Picture id={site.art} size={28} />
                      {wiki(site.name)} →
                    </button>
                  ) : (
                    <small>{t("Building not listed", "Chưa có thông tin công trình")}</small>
                  ))}
              </div>
            </header>
            {active.skills.length > 0 ? (
              <Breakdown
                compact
                title={t("Per-level bonuses", "Chỉ số từng cấp")}
                headers={[t("Skill", "Kỹ năng"), ...columns]}
                rows={active.skills.map((s) => [wiki(s.name), ...s.levels.map(fmt)])}
              />
            ) : (
              <p className="kd-note">
                {t("The source does not list any skills yet.", "Bảng nguồn chưa ghi kỹ năng cho dân làng này.")}
              </p>
            )}
            {!!mode && (
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="w-full">{t("Assigned villagers", "Dân làng tương ứng")}</h3>
                {related.length ? (
                  related.map((p) => (
                    <button key={p.name} className="kd-preset" onClick={() => change(0, p.name)}>
                      <Picture id={p.art} size={30} />
                      {p.name}
                    </button>
                  ))
                ) : (
                  <small>
                    {t("No villager listed for this building.", "Bảng chưa ghi dân làng cho công trình này.")}
                  </small>
                )}
              </div>
            )}
          </article>
        )}
      </div>
    </>
  );
}
