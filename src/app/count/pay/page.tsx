"use client";

import { useState } from "react";
import PageHeader from "@/components/ui/PageHeader";

// Điểm VIP cần cho từng cấp
const VIP_LEVELS = [6, 60, 100, 300, 500, 1000, 3000, 6000, 10000, 30000, 50000, 80000, 120000, 160000, 200000, 300000, 600000, 1000000].map(
  (points, i) => ({ level: i + 1, points })
);

// Gói 648 điểm ≈ 2.300.000đ
const VND_PER_POINT = 2300000 / 648;

export default function RechargeCalculator() {
  const [points, setPoints] = useState("");
  const value = parseFloat(points) || 0;
  const money = Math.floor(value * VND_PER_POINT);

  return (
    <>
      <PageHeader emoji="💰" title="Tính tiền đã nạp" subtitle="Nhập điểm VIP hoặc chọn cấp VIP để ước tính số tiền tương ứng." kind="knight" color="#f5a623" />
      <div className="mx-auto mt-8 max-w-3xl space-y-6 px-3 sm:px-6">
        <div className="card space-y-5 p-5">
          <div>
            <span className="mb-2 block font-extrabold">Chọn cấp VIP</span>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
              {VIP_LEVELS.map((v) => (
                <button
                  key={v.level}
                  type="button"
                  onClick={() => setPoints(String(v.points))}
                  className={`rounded-xl border-2 border-ink px-2 py-1.5 text-sm font-extrabold transition ${
                    value === v.points ? "bg-sun shadow-[0_3px_0_#2b2350]" : "bg-white hover:bg-sky/50"
                  }`}
                >
                  VIP {v.level}
                </button>
              ))}
            </div>
          </div>
          <label className="block">
            <span className="mb-1 block font-extrabold">💎 Hoặc nhập điểm VIP</span>
            <input
              type="number"
              min="0"
              inputMode="numeric"
              className="field text-xl"
              placeholder="Ví dụ: 30000"
              value={points}
              onChange={(e) => setPoints(e.target.value)}
            />
          </label>
          {points && (
            <button type="button" className="btn btn-white" onClick={() => setPoints("")}>
              ↺ Làm mới
            </button>
          )}
        </div>

        <div className={`card p-6 text-center ${value > 0 ? "animate-pop-in bg-mint" : "opacity-60"}`}>
          <div className="font-bold text-ink-soft">Số tiền tương ứng</div>
          <div className="text-4xl font-extrabold sm:text-5xl">{value > 0 ? money.toLocaleString("vi-VN") : "0"} ₫</div>
        </div>

        <div className="card bg-cream p-5 text-sm font-semibold text-ink-soft">
          <p className="mb-1 font-extrabold text-ink">📌 Lưu ý</p>
          <p>• Điểm VIP có thể nhận thêm từ hoạt động trong game, nên số tiền thực tế thường thấp hơn.</p>
          <p>• Kết quả chỉ để tham khảo (khoảng 80–90%).</p>
        </div>
      </div>
    </>
  );
}
