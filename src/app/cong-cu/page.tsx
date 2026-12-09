"use client";

import ToolCard from "@/components/ui/ToolCard";
import { TOOLS } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";

export default function ToolsPage() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <div className="mb-8 border-b border-gold/20 pb-6">
        <span className="chip mb-3">{t("Strategy Calculators", "Công cụ chiến thuật")}</span>
        <h1 className="font-display text-3xl font-extrabold text-gold-gradient sm:text-5xl">
          {t("UPGRADE & RESOURCE CALCULATORS", "CÔNG CỤ TÍNH TÀI NGUYÊN")}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-soft sm:text-base">
          {t(
            "Select your current level and target milestone — every required material is summed automatically.",
            "Chọn cái cần nâng và mốc mục tiêu — hệ thống tự động cộng tổng từng loại vật phẩm cần thiết."
          )}
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {TOOLS.map((tool) => (
          <ToolCard key={tool.href} tool={tool} />
        ))}
      </div>
    </div>
  );
}
