"use client";

import Link from "next/link";
import { BookOpen, ArrowRight } from "lucide-react";
import ToolCard from "@/components/ui/ToolCard";
import { TOOLS } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";
import PageHeader, { PAGE_ART } from "@/components/ui/PageHeader";

export default function ToolsPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHeader
        image={PAGE_ART.s2}
        eyebrow={t("All Calculators & Features", "Tổng hợp công cụ")}
        title={t("Upgrade & Resource Tools", "Công cụ tính & tính năng game")}
        subtitle={t(
          "All upgrade planners, resource calculators, and chest simulators gathered in one place.",
          "Toàn bộ công cụ tính tài nguyên nâng cấp Trang Bị, Pháo Đài, Mảnh Anh Hùng, Thức Ăn Pet, Tiền Nạp và Thử Vận May được gộp gọn tại đây."
        )}
        actions={
          <Link href="/tra-cuu" className="btn-ghost text-xs uppercase tracking-wider">
            <BookOpen className="h-4 w-4 text-gold-bright" />
            {t("Archives & Glossary", "Kho Tra Cứu & Thuật Ngữ")}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        }
      />
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {TOOLS.map((tool) => (
          <ToolCard key={tool.href} tool={tool} />
        ))}
      </div>
    </div>
    </>
  );
}
