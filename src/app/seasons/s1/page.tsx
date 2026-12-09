import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Trees, CheckCircle2, Castle, Crown } from "lucide-react";

export const metadata: Metadata = {
  title: "Mùa S1: Hắc Ảnh Đại Cổ Thụ",
  description: "Thông tin chi tiết Mùa S1: Hắc Ảnh Đại Cổ Thụ trong Top Heroes.",
};

const HIGHLIGHTS = [
  "Xây dựng Pháo Đài, Viện Nghiên Cứu, Sân Tập và Trại Lính Liên Minh.",
  "Chiêu mộ đội hình 3 hệ Anh Hùng: Liên Minh, Bộ Tộc và Thiên Nhiên.",
  "Tham gia sự kiện khai mạc máy chủ, PvP và tích lũy điểm liên minh.",
  "Chuẩn bị tài nguyên Gỗ, Đá, Ruby cho giai đoạn nâng cấp Pháo Đài lên 40.",
];

export default function SeasonS1Page() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <Link href="/mua-giai" className="inline-flex items-center gap-1.5 text-sm font-bold text-[#9c5f08] hover:underline">
        <ArrowLeft className="h-4 w-4" />
        Quay lại danh sách Mùa Giải
      </Link>

      <div className="overflow-hidden rounded-3xl bg-white/90 shadow-[0_12px_36px_rgba(30,27,46,0.08)]">
        <div className="relative aspect-[21/9] w-full overflow-hidden">
          <img src="/images/art/hero-adventure.png" alt="Mùa S1: Hắc Ảnh Đại Cổ Thụ" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1e1b2e]/80 via-transparent to-transparent" />
          <div className="absolute bottom-5 left-6 right-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-900">
              <Trees className="h-3.5 w-3.5" />
              Mùa S1 · Khởi Đầu
            </span>
            <h1 className="font-display mt-2 text-3xl font-extrabold text-hero-gold sm:text-5xl">
              Hắc Ảnh Đại Cổ Thụ
            </h1>
          </div>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <p className="text-base leading-relaxed text-ink-soft">
            Mùa giải đầu tiên dành cho người chơi mới bước vào thế giới Top Heroes. Trọng tâm giai đoạn này là nâng cấp
            Pháo Đài, tối ưu đội hình cùng hệ và hoàn thành chuỗi sự kiện khởi đầu cùng liên minh.
          </p>

          <div>
            <h2 className="font-display mb-3 text-xl font-bold text-[#1e1b2e]">Điểm nhấn & Mục tiêu Mùa S1</h2>
            <ul className="space-y-2.5">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-[#1e1b2e]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/tra-cuu/lau-dai" className="btn-fantasy-gold text-xs uppercase tracking-wider">
              <Castle className="h-4 w-4" />
              Tính Nâng Cấp Pháo Đài
            </Link>
            <Link href="/tra-cuu/trang-bi" className="btn-white text-xs uppercase tracking-wider">
              <Crown className="h-4 w-4 text-[#c98212]" />
              Bảng Nâng Cấp Trang Bị
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
