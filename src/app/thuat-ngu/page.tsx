"use client";

import { useState, useMemo } from "react";
import { Languages, Swords } from "lucide-react";
import { useGlossary } from "@/lib/glossary";
import { useLanguage } from "@/context/LanguageContext";
import { normalizeSearch } from "@/lib/search";
import PageHeader, { PAGE_ART } from "@/components/ui/PageHeader";
import CatalogSearch from "@/components/ui/CatalogSearch";
import "./glossary.css";

export default function GlossaryPage() {
  const { t, lang } = useLanguage();
  const [dictionary, setDictionary] = useState(false);
  const [query, setQuery] = useState("");
  const term = normalizeSearch(query);
  const { data } = useGlossary();
  const combat = useMemo(() => data.combat.map(item => ({
    ...item,
    names: normalizeSearch(item.vi + " " + item.en),
    text: normalizeSearch(item.meanings.map(m => m.vi + " " + m.en).join(" ")),
  })), [data.combat]);
  const translations = data.dictionary.filter(item => normalizeSearch(item.en + " " + item.vi).includes(term));
  const matches = combat.filter(item => item.names.includes(term) || item.text.includes(term))
    .sort((a, b) => Number(b.names.includes(term)) - Number(a.names.includes(term)));
  const count = dictionary ? translations.length : matches.length;
  const title = dictionary ? t("English–Vietnamese Glossary", "Thuật ngữ Anh – Việt") : t("Combat Glossary", "Thuật Ngữ Chiến Đấu");

  return (
    <>
      <PageHeader title={title} image={PAGE_ART.s4} eyebrow={t("Library", "Thư viện")}
        subtitle={dictionary ? t("Look up names in either language.", "Tra tên vật phẩm, công trình và chỉ số trong game.")
          : t("Learn how damage, healing and status effects work in battle.", "Tra cứu cách tính sát thương, hồi phục và các hiệu ứng trong trận.")} />
      <div className="glossary">
        <div className="glossary-bar">
          <div role="group" aria-label={t("Glossaries", "Bộ thuật ngữ")}>
            <button aria-pressed={!dictionary} onClick={() => setDictionary(false)}>
              <Swords size={17} />{t("Combat", "Chiến đấu")}
            </button>
            <button aria-pressed={dictionary} onClick={() => setDictionary(true)}>
              <Languages size={17} />{t("English–Vietnamese", "Anh – Việt")}
            </button>
          </div>
          {data.updatedAt ? <time dateTime={data.updatedAt.toISOString()}>{t("Updated", "Cập nhật")} {data.updatedAt.toLocaleString(lang === "vi" ? "vi-VN" : "en-GB")}</time> : !dictionary && <time dateTime="2025-10-28T16:13:21">{t("Updated", "Cập nhật")} 28/10/2025 · 16:13:21</time>}
        </div>
        <CatalogSearch value={query} onChange={setQuery}
          placeholder={dictionary ? t("Search in either language", "Tìm bằng tiếng Anh hoặc tiếng Việt") :
            t("Search terms or definitions", "Tìm danh từ hoặc ý nghĩa")}
          status={count ? count + " " + t(count === 1 ? "term" : "terms", "thuật ngữ") : ""} />
        {count > 0 && <table aria-label={title}>
          <thead><tr>
            <th scope="col">{dictionary ? t("English","Tiếng Anh") : t("Term","Danh từ")}</th>
            <th scope="col">{dictionary ? t("Vietnamese","Tiếng Việt") : t("Meaning","Ý nghĩa")}</th>
          </tr></thead>
          <tbody>
            {dictionary ? translations.map(({ en, vi }) => (
              <tr key={en}><th scope="row" lang="en">{en}</th><td lang="vi">{vi}</td></tr>
            )) : matches.map(item => (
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
