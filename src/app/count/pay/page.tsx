"use client";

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
  const [points, setPoints] = useState("");
  const value = parseFloat(points) || 0;
  const money = Math.floor(value * VND_PER_POINT);

  return (
    <>
      <PageHeader
        image={PAGE_ART.s5}
        eyebrow="Công cụ tính"
        title="Tính Tiền Đã Nạp"
        subtitle="Nhập điểm VIP hoặc chọn cấp VIP để ước tính tổng chi phí tương ứng."
      />
      <div className="mx-auto mt-10 max-w-7xl space-y-6 px-4 pb-16 sm:px-6 lg:px-8 [&>*]:max-w-3xl">
        <div className="space-y-5 rounded-3xl bg-white/85 p-6 shadow-[0_10px_32px_rgba(30,27,46,0.06)]">
          <div>
            <span className="mb-3 block text-xs font-bold uppercase tracking-wider text-ink-soft">Chọn nhanh cấp VIP</span>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {VIP_LEVELS.map((v) => (
                <button
                  key={v.level}
                  type="button"
                  onClick={() => setPoints(String(v.points))}
                  className={`rounded-xl px-2 py-2 text-sm font-bold transition cursor-pointer ${
                    value === v.points
                      ? "bg-amber-200/90 text-[#7c4704] shadow-sm"
                      : "bg-[#ece7dc] text-[#141927] hover:bg-amber-100/70"
                  }`}
                >
                  VIP {v.level}
                </button>
              ))}
            </div>
          </div>

          <label className="block">
            <span className="mb-1.5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ink-soft">
              <Gem className="h-3.5 w-3.5 text-[#b7801c]" />
              Hoặc nhập điểm VIP
            </span>
            <input
              type="number"
              min="0"
              inputMode="numeric"
              className="field text-lg"
              placeholder="Ví dụ: 30000"
              value={points}
              onChange={(e) => setPoints(e.target.value)}
            />
          </label>

          {points && (
            <button type="button" className="btn-white text-xs" onClick={() => setPoints("")}>
              <RotateCcw className="h-3.5 w-3.5" />
              Làm mới
            </button>
          )}
        </div>

        <div
          className={`rounded-3xl p-7 text-center shadow-sm transition ${
            value > 0
              ? "animate-pop-in bg-gradient-to-br from-emerald-50 to-teal-100/70"
              : "bg-white/60 opacity-65"
          }`}
        >
          <div className="text-xs font-bold uppercase tracking-wider text-ink-soft">Số tiền ước tính tương ứng</div>
          <div className="font-display mt-1 text-4xl font-black text-[#141927] sm:text-5xl">
            {value > 0 ? money.toLocaleString("vi-VN") : "0"} ₫
          </div>
        </div>

        <div className="rounded-2xl bg-amber-50/85 p-5 text-sm text-amber-950">
          <div className="mb-1.5 flex items-center gap-1.5 font-bold text-[#8a5a0b]">
            <Info className="h-4 w-4" />
            Lưu ý
          </div>
          <p>• Điểm VIP có thể nhận thêm từ hoạt động trong game, nên số tiền thực tế thường thấp hơn.</p>
          <p>• Kết quả chỉ mang tính tham khảo (độ chính xác khoảng 80–90%).</p>
        </div>
      </div>
    </>
  );
}
