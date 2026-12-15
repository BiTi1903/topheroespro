"use client";

import { useState } from "react";
import { normalizeSearch } from "@/lib/search";
import Link from "next/link";
import { Castle, Sword, Gem, Crown, BookOpen, ArrowRight, ScrollText, Search } from "lucide-react";
import { GLOSSARY } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";
import PageHeader, { PAGE_ART } from "@/components/ui/PageHeader";

const TABLES = [
  {
    titleVi: "Bảng Nâng Cấp Trang Bị (Full 5 Bảng)",
    titleEn: "Complete Gear Upgrade Ledger (5 Tables)",
    descVi: "Cường hóa 1–40, Đột Phá 1★–5★, Trang Bị Độc Quyền, Trang Bị Lãnh Chúa Bậc 1–4 & Sách Thánh.",
    descEn: "Hero Gear 1–40, Promotion 1★–5★, Exclusive Gear, Lord Gear T1–T4 & Sacred Codex.",
    href: "/tra-cuu/trang-bi",
    icon: Crown,
    badgeVi: "Đầy Đủ 5 Bảng",
    badgeEn: "Full 5 Tables",
  },
  {
    titleVi: "Pháo Đài & Quang Huy (21–55)",
    titleEn: "Castle & Brilliance (Lv 21–55)",
    descVi: "Gỗ, Đá, Ruby, Tinh Chất Rồng và công trình cần nâng trước (Viện Nghiên Cứu, Sân Tập, Trại Lính Liên Minh).",
    descEn: "Wood, Stone, Ruby, Dragon Essence, and prerequisite buildings per level.",
    href: "/tra-cuu/lau-dai",
    icon: Castle,
    badgeVi: "Công Trình Chính",
    badgeEn: "Stronghold",
  },
  {
    titleVi: "Trang Bị Lãnh Chúa (Thường → Thần Thoại Bậc 4)",
    titleEn: "Lord Gear (Uncommon → Mythic T4)",
    descVi: "Tra cứu 163 mốc Tăng Bậc & Tăng Sao: Tinh Thể Bạc, Cuộn Tơ Ma Thuật, Thỏi Hợp Kim & Bình Tinh Chất Đỏ.",
    descEn: "All 163 upgrade steps for Silver Crystals, Magic Threads, Gold Ingots & Crimson Vials.",
    href: "/tra-cuu/trang-bi?tab=lord-gear",
    icon: Sword,
    badgeVi: "163 Mốc Nâng Cấp",
    badgeEn: "163 Steps",
  },
  {
    titleVi: "Sách Thánh",
    titleEn: "Sacred Codex (0★ → T2 3★)",
    descVi: "Điều kiện mở ô thứ 7, điều kiện mở Sách Thánh (Mùa S2: Tro Tàn Từ Hỏa Đông), vật phẩm cần & chỉ số.",
    descEn: "7th slot & Codex unlock requirements, material costs, and combat stat bonuses.",
    href: "/tra-cuu/trang-bi?tab=sacred-codex",
    icon: BookOpen,
    badgeVi: "Mùa S2+",
    badgeEn: "Season 2+",
  },
  {
    titleVi: "Trang Bị Độc Quyền (Mảnh & Lõi Sắt)",
    titleEn: "Exclusive Gear (Shards & Iron Cores)",
    descVi: "Mảnh Trang Bị Độc Quyền cấp 1–20 và Lõi Sắt Tinh Luyện Tăng Sao 1★–5★.",
    descEn: "Exclusive Gear Shards (Lv 1–20) and Iron Cores (1★–5★ Star Up).",
    href: "/tra-cuu/trang-bi?tab=exclusive",
    icon: Gem,
    badgeVi: "Cấp & Tăng Sao",
    badgeEn: "Levels & Star Up",
  },
];

export default function LookupPage() {
  const { lang, t } = useLanguage();
  const [query, setQuery] = useState("");
  const term = normalizeSearch(query);
  const tables = TABLES.filter(item =>
    normalizeSearch([item.titleVi,item.titleEn,item.descVi,item.descEn].join(" ")).includes(term));
  const terms = GLOSSARY.filter(item => normalizeSearch(item.en+" "+item.vi).includes(term));

  return (
    <>
      <PageHeader
        image={PAGE_ART.s1}
        eyebrow={t("Royal Archives", "Kho dữ liệu tra cứu")}
        title={t("Upgrade Blueprints & Data", "Tra cứu dữ liệu nâng cấp")}
        subtitle={t(
          "Verified upgrade tables for Castle, Hero Gear, Exclusive Gear, Lord Gear, and Sacred Codex.",
          "Hệ thống bảng tra cứu chuẩn xác cho Pháo Đài, Trang Bị Anh Hùng, Đột Phá, Trang Bị Độc Quyền, Trang Bị Lãnh Chúa và Sách Thánh."
        )}
      />
    <div className="mx-auto max-w-7xl space-y-14 px-4 pb-16 pt-10 sm:px-6 lg:px-8">
      <div className="archive-search">
        <label className="menu-search"><Search size={18} />
          <input className="min-w-0 flex-1" type="search" value={query} onChange={e=>setQuery(e.target.value)}
            aria-label={t("Search reference","Tìm trong kho tra cứu")}
            placeholder={t("Find tables and terms…","Tìm bảng nâng cấp, thuật ngữ…")} />
        </label>
        <div role="status">
          {term && <button onClick={()=>setQuery("")}>{t("Clear","Xóa bộ lọc")}</button>}
          {tables.length + terms.length === 0 ? t("No results","Không tìm thấy kết quả") :
            <>{tables.length} {t("tables", "bảng")} · {terms.length} {t("terms","thuật ngữ")}</>}
        </div>
      </div>
      {tables.length > 0 && <div className="grid gap-5 sm:grid-cols-2">
        {tables.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="archive-entry card card-hover group flex items-start gap-4 p-4 sm:p-6"
            >
              <span className="icon-rune grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-night text-gold-bright">
                <Icon className="h-6 w-6" />
              </span>
              <div className="min-w-0 flex-1">
                <span className="mb-1 inline-block rounded-md bg-amber-400/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold-deep">
                  {lang === "vi" ? item.badgeVi : item.badgeEn}
                </span>
                <h2 className="font-display text-lg font-bold text-ink group-hover:text-gold-deep">
                  {lang === "vi" ? item.titleVi : item.titleEn}
                </h2>
                <p className="mt-1 text-sm text-ink-soft">{lang === "vi" ? item.descVi : item.descEn}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-gold-deep">
                  {t("Open Blueprint", "Mở bảng tính")}
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>}

      {/* Từ điển thuật ngữ Việt - Anh chuẩn Top Heroes */}
      {terms.length > 0 && <section>
        <div className="mb-4 flex items-center gap-2">
          <ScrollText className="h-5 w-5 text-gold" />
          <h2 className="font-display text-xl font-bold text-ink">
            {t("Top Heroes glossary", "Thuật ngữ Anh – Việt")}
          </h2>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {terms.map((g) => (
            <div key={g.en} className="flex items-center justify-between gap-2 rounded-lg border border-line bg-night-3 px-4 py-3 text-xs">
              <span className="font-semibold text-ink-soft">{g.en}</span>
              <span className="text-right font-bold text-gold-deep">{g.vi}</span>
            </div>
          ))}
        </div>
      </section>}
    </div>
    </>
  );
}
