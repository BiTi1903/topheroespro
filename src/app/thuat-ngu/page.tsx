"use client";

import { useState } from "react";
import { GLOSSARY } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";
import { normalizeSearch } from "@/lib/search";
import PageHeader from "@/components/ui/PageHeader";
import CatalogSearch from "@/components/ui/CatalogSearch";

export default function GlossaryPage() {
  const { t } = useLanguage();
  const [query, setQuery] = useState("");
  const term = normalizeSearch(query);
  const terms = GLOSSARY.filter(item => normalizeSearch(item.en + " " + item.vi).includes(term));

  return (
    <>
      <PageHeader
        title={t("English–Vietnamese Glossary", "Thuật ngữ Anh – Việt")}
        subtitle={t("Find in-game terms in either language.", "Tìm tên vật phẩm, công trình và chỉ số trong game bằng tiếng Anh hoặc tiếng Việt.")}
      />
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <CatalogSearch value={query} onChange={setQuery}
          placeholder={t("Search terms…", "Tìm thuật ngữ…")}
          status={terms.length ? terms.length + " " + t(terms.length === 1 ? "term" : "terms", "thuật ngữ") : ""} />
        {terms.length > 0 && (
          <dl className="grid gap-3 md:grid-cols-2">
            {terms.map(({ en, vi }) => (
              <div key={en} className="grid content-center gap-1.5 rounded-xl border border-line bg-night-3 px-5 py-4">
                <dt lang="en" className="text-sm text-ink-soft">{en}</dt>
                <dd lang="vi" className="font-semibold text-gold-deep">{vi}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </>
  );
}
