"use client";

import Link from "next/link";
import { Castle, Sword, Gem, Crown, BookOpen, ArrowRight, ScrollText } from "lucide-react";
import { GLOSSARY } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";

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
    accent: "from-amber-50 to-orange-50/70",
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
    accent: "from-sky-50 to-blue-50/70",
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
    accent: "from-rose-50 to-pink-50/70",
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
    accent: "from-purple-50 to-indigo-50/70",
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
    accent: "from-emerald-50 to-teal-50/70",
  },
];

export default function LookupPage() {
  const { lang, t } = useLanguage();

  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <div>
        <span className="chip mb-3">{t("Royal Archives", "Kho Dữ Liệu Tra Cứu")}</span>
        <h1 className="font-display text-3xl font-extrabold text-gold-gradient sm:text-5xl">
          {t("UPGRADE BLUEPRINTS & DATA", "TRA CỨU DỮ LIỆU NÂNG CẤP")}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-soft sm:text-base">
          {t(
            "Verified upgrade tables for Castle, Hero Gear, Exclusive Gear, Lord Gear, and Sacred Codex.",
            "Hệ thống bảng tra cứu chuẩn xác cho Pháo Đài, Trang Bị Anh Hùng, Đột Phá, Trang Bị Độc Quyền, Trang Bị Lãnh Chúa và Sách Thánh."
          )}
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {TABLES.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`group flex items-start gap-4 rounded-3xl bg-gradient-to-br p-6 shadow-[0_8px_24px_rgba(30,27,46,0.05)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(30,27,46,0.1)] ${item.accent}`}
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-[#c98212] shadow-sm">
                <Icon className="h-6 w-6" />
              </span>
              <div className="min-w-0 flex-1">
                <span className="mb-1 inline-block rounded-full bg-white/85 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#9c5f08]">
                  {lang === "vi" ? item.badgeVi : item.badgeEn}
                </span>
                <h2 className="font-display text-lg font-bold text-[#1e1b2e] group-hover:text-[#9c5f08]">
                  {lang === "vi" ? item.titleVi : item.titleEn}
                </h2>
                <p className="mt-1 text-sm text-ink-soft">{lang === "vi" ? item.descVi : item.descEn}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#9c5f08]">
                  {t("Open Blueprint", "Mở bảng tính")}
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Từ điển thuật ngữ Việt - Anh chuẩn Top Heroes */}
      <section>
        <div className="mb-4 flex items-center gap-2">
          <ScrollText className="h-5 w-5 text-[#c98212]" />
          <h2 className="font-display text-xl font-bold text-[#1e1b2e]">
            {t("Top Heroes Terminology Glossary", "Bảng Thuật Ngữ Chuẩn Tiếng Việt Top Heroes")}
          </h2>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {GLOSSARY.map((g) => (
            <div key={g.en} className="flex items-center justify-between gap-2 rounded-2xl bg-white/85 px-4 py-3 text-xs shadow-sm">
              <span className="font-semibold text-ink-soft">{g.en}</span>
              <span className="text-right font-bold text-[#9c5f08]">{g.vi}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
