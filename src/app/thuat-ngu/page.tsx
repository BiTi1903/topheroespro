"use client";

import { useState, useMemo } from "react";
import { useGlossary } from "@/lib/glossary";
import { useLanguage } from "@/context/LanguageContext";
import { normalizeSearch } from "@/lib/search";
import PageHeader, { PAGE_ART } from "@/components/ui/PageHeader";
import CatalogSearch from "@/components/ui/CatalogSearch";
import "./glossary.css";

export default function GlossaryPage() {
  const { t, lang } = useLanguage();
  const [query, setQuery] = useState("");
  const term = normalizeSearch(query);
  const { data } = useGlossary();
  const combat = useMemo(() => data.combat.map(item => ({
    ...item,
    names: normalizeSearch(item.vi + " " + item.en),
    text: normalizeSearch(item.meanings.map(m => m.vi + " " + m.en).join(" ")),
  })), [data.combat]);
  const matches = combat.filter(item => item.names.includes(term) || item.text.includes(term))
    .sort((a, b) => Number(b.names.includes(term)) - Number(a.names.includes(term)));
  const count = matches.length;
  const title = t("Combat Glossary", "Thuật Ngữ Chiến Đấu");

  return (
    <>
      <PageHeader title={title} image={PAGE_ART.s4} eyebrow={t("Library", "Thư viện")}
        subtitle={t("Learn how damage, healing and status effects work in battle.", "Tra cứu cách tính sát thương, hồi phục và các hiệu ứng trong trận.")} />
      <div className="glossary">
        {data.updatedAt && <time dateTime={data.updatedAt.toISOString()}>{t("Updated", "Cập nhật")} {data.updatedAt.toLocaleString(lang === "vi" ? "vi-VN" : "en-GB")}</time>}
        <CatalogSearch value={query} onChange={setQuery}
          placeholder={t("Search terms or definitions", "Tìm thuật ngữ hoặc ý nghĩa…")}
          status={count ? count + " " + t(count === 1 ? "term" : "terms", "thuật ngữ") : ""} />
        {count > 0 && <table aria-label={title}>
          <thead><tr>
            <th scope="col">{t("Term","Thuật ngữ")}</th>
            <th scope="col">{t("Meaning","Ý nghĩa")}</th>
          </tr></thead>
          <tbody>
            {matches.map(item => (
              <tr key={item.vi}>
                <th scope="row">{item[lang] || item.vi}</th>
                <td>{item.meanings.length === 1 ? item.meanings[0][lang] || item.meanings[0].vi : (
                  <ul>{item.meanings.map(m => <li key={m.vi}>{m[lang] || m.vi}</li>)}</ul>
                )}</td>
              </tr>
            ))}
          </tbody>
        </table>}
      </div>
    </>
  );
}
