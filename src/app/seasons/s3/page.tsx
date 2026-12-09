import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Sunset, CheckCircle2, BookOpen, Castle } from "lucide-react";

export const metadata: Metadata = {
  title: "Mùa S3: Trận Chiến Chạng Vạng",
  description: "Thông tin chi tiết Mùa S3: Trận Chiến Chạng Vạng trong Top Heroes.",
};

const HIGHLIGHTS = [
  "Chiến trường liên máy chủ quy mô lớn với nhiều sự kiện xếp hạng và tranh đoạt lãnh địa.",
  "Tối ưu đội hình Anh Hùng Thần Thoại, Thức Tỉnh Linh Thể và Đột Phá Trang Bị.",
  "Đẩy mạnh Pháo Đài Quang Huy và nâng cấp Sách Thánh Bậc 1 – Bậc 2.",
];

export default function SeasonS3Page() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <Link href="/mua-giai" className="inline-flex items-center gap-1.5 text-sm font-bold text-[#9c5f08] hover:underline">
        <ArrowLeft className="h-4 w-4" />
        Quay lại danh sách Mùa Giải
      </Link>

      <div className="overflow-hidden rounded-3xl bg-white/90 shadow-[0_12px_36px_rgba(30,27,46,0.08)]">
        <div className="relative aspect-[21/9] w-full overflow-hidden">
          <img src="/images/art/heroes-clash.png" alt="Mùa S3: Trận Chiến Chạng Vạng" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1e1b2e]/85 via-transparent to-transparent" />
          <div className="absolute bottom-5 left-6 right-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3 py-1 text-xs font-bold text-purple-900">
              <Sunset className="h-3.5 w-3.5" />
              Mùa S3 · Có Cẩm Nang Chi Tiết
            </span>
            <h1 className="font-display mt-2 text-3xl font-extrabold text-hero-gold sm:text-5xl">
              Trận Chiến Chạng Vạng
            </h1>
          </div>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <p className="text-base leading-relaxed text-ink-soft">
            Mùa S3: Trận Chiến Chạng Vạng mở ra các chiến dịch công thành và giải đấu toàn máy chủ với phần thưởng giá
            trị cho các liên minh dẫn đầu.
          </p>

          <div>
            <h2 className="font-display mb-3 text-xl font-bold text-[#1e1b2e]">Nội dung nổi bật Mùa S3</h2>
            <ul className="space-y-2.5">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-[#1e1b2e]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-purple-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/guides/76e9EiC8iwLG4M1DO0Ij" className="btn-fantasy-gold text-xs uppercase tracking-wider">
              <BookOpen className="h-4 w-4" />
              Đọc Cẩm Nang Chi Tiết Mùa 3
            </Link>
            <Link href="/tra-cuu/lau-dai" className="btn-white text-xs uppercase tracking-wider">
              <Castle className="h-4 w-4 text-[#c98212]" />
              Tính Pháo Đài Quang Huy
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
