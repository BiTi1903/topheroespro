"use client";

import Link from "next/link";
import { BookOpen, ArrowRight } from "lucide-react";
import ToolCard from "@/components/ui/ToolCard";
import { TOOLS } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";

export default function ToolsPage() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="chip mb-3">{t("All Calculators & Features", "Tổng Hợp Tính Năng & Công Cụ")}</span>
          <h1 className="font-display text-3xl font-extrabold text-gold-gradient sm:text-5xl">
            {t("UPGRADE & RESOURCE TOOLS", "CÔNG CỤ TÍNH & TÍNH NĂNG GAME")}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-ink-soft sm:text-base">
            {t(
              "All upgrade planners, resource calculators, and chest simulators gathered in one place.",
              "Toàn bộ công cụ tính tài nguyên nâng cấp Trang Bị, Pháo Đài, Mảnh Anh Hùng, Thức Ăn Pet, Tiền Nạp và Thử Vận May được gộp gọn tại đây."
            )}
          </p>
        </div>

        <Link href="/tra-cuu" className="btn-white text-xs uppercase tracking-wider">
          <BookOpen className="h-4 w-4 text-[#c98212]" />
          {t("Archives & Glossary", "Kho Tra Cứu & Thuật Ngữ")}
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {TOOLS.map((tool) => (
          <ToolCard key={tool.href} tool={tool} />
        ))}
      </div>
    </div>
  );
}
