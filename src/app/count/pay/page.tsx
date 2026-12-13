"use client";

import { useLanguage } from "@/context/LanguageContext";
import { useState } from "react";
import { Gem, RotateCcw, Info } from "lucide-react";
import PageHeader, { PAGE_ART } from "@/components/ui/PageHeader";

// Điểm VIP cần cho từng cấp
const VIP_LEVELS = [
  6, 60, 100, 300, 500, 1000, 3000, 6000, 10000, 30000, 50000, 80000, 120000, 160000, 200000, 300000, 600000, 1000000,
].map((points, i) => ({ level: i + 1, points }));

// Gói 648 điểm ≈ 2.300.000đ
const VND_PER_POINT = 2300000 / 648;

export default function RechargeCalculator() {
  const { t: translate } = useLanguage();
  const [points, setPoints] = useState("");
  const value = Math.max(0, Math.trunc(Number(points) || 0));
  const money = Math.round(value * VND_PER_POINT);

  return (
    <>
      <PageHeader
        image={PAGE_ART.s5}
        eyebrow={translate("Calculators", "Công cụ tính")}
        title={translate("VIP spending estimate", "Tính Tiền Đã Nạp")}
        subtitle={translate("Enter points or choose a VIP level to estimate your spending.", "Nhập điểm VIP hoặc chọn cấp VIP để ước tính tổng chi phí tương ứng.")}
      />
      <div className="mx-auto mt-6 sm:mt-10 max-w-3xl space-y-6 px-4 pb-16 sm:px-6 lg:px-8 [&>*]:max-w-3xl">
        <div className="space-y-5 card p-6">
          <div>
            <span className="mb-3 block text-xs font-bold uppercase tracking-wider text-ink-soft">{translate("Select VIP level", "Chọn nhanh cấp VIP")}</span>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {VIP_LEVELS.map((v) => (
                <button
                  key={v.level}
                  aria-pressed={value === v.points}
                  type="button"
                  onClick={() => setPoints(String(v.points))}
                  className={`rounded-xl px-2 py-2 text-sm font-bold transition cursor-pointer ${
                    value === v.points
                      ? "bg-gold-bright text-night shadow-sm"
                      : "bg-night-3 text-ink ring-1 ring-line hover:ring-gold/50"
                  }`}
                >
                  VIP {v.level}
                </button>
              ))}
            </div>
          </div>

          <label className="block">
            <span className="mb-1.5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ink-soft">
              <Gem className="h-3.5 w-3.5 text-gold" />
              {translate("Or enter VIP points", "Hoặc nhập điểm VIP")}
            </span>
            <input
              type="number"
              min="0"
              inputMode="numeric"
              className="field text-lg"
              placeholder={translate("Example: 30000", "Ví dụ: 30000")}
              value={points}
              onChange={(e) => setPoints(e.target.value)}
            />
          </label>

          {points && (
            <button type="button" className="btn-white text-xs" onClick={() => setPoints("")}>
              <RotateCcw className="h-3.5 w-3.5" />
              {translate("Reset", "Làm mới")}
            </button>
          )}
        </div>

        <div
          aria-live="polite"
          className={`rounded-2xl border border-gold/35 bg-night-2 p-7 text-center text-white shadow-sm transition ${value > 0 ? "animate-pop-in" : "opacity-80"}`}
        >
          <div className="text-xs font-bold uppercase tracking-wider text-white/60">{translate("Estimated spending", "Số tiền ước tính tương ứng")}</div>
          <div key={money} className="live-value font-display mt-1 break-words text-3xl font-bold text-gold-bright sm:text-5xl">
            {value > 0 ? money.toLocaleString("vi-VN") : "0"} ₫
          </div>
        </div>

        <div className="rounded-xl border border-line bg-night-2 p-5 text-sm text-ink-soft">
          <div className="mb-1.5 flex items-center gap-1.5 font-bold text-gold-deep">
            <Info className="h-4 w-4" />
            {translate("Note", "Lưu ý")}
          </div>
          <p>{translate("VIP points from events can reduce your actual spending.", "• Điểm VIP có thể nhận thêm từ hoạt động trong game, nên số tiền thực tế thường thấp hơn.")}</p>
          <p>{translate("Estimate based on 2,300,000 VND for 648 points.", "Ước tính theo gói 648 điểm giá 2.300.000 ₫.")}</p>
        </div>
      </div>
    </>
  );
}
