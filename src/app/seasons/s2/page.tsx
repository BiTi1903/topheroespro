import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Flame, CheckCircle2, Crown, BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: "Mùa S2: Tro Tàn Từ Hỏa Đông",
  description: "Thông tin chi tiết Mùa S2: Tro Tàn Từ Hỏa Đông — mốc mở ô Trang Bị Lãnh Chúa thứ 7 và Sách Thánh.",
};

const HIGHLIGHTS = [
  "Tuần thứ 3 Mùa S2: Mở khóa ô Trang Bị Lãnh Chúa thứ 7 (yêu cầu 6 món còn lại đạt Huyền Thoại Bậc 1).",
  "Tuần thứ 4 Mùa S2: Mở khóa Sách Thánh (yêu cầu 6 món còn lại đạt Huyền Thoại Bậc 2).",
  "Tham gia các sự kiện thử thách liên minh, Clan War và tích lũy vật phẩm Tăng Bậc Trang Bị Lãnh Chúa.",
  "Tích trữ Cuộn Tơ Ma Thuật, Thỏi Hợp Kim Hoàng Kim và Bình Tinh Chất Đỏ cho giai đoạn Quang Huy.",
];

export default function SeasonS2Page() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <Link href="/mua-giai" className="inline-flex items-center gap-1.5 text-sm font-bold text-[#9c5f08] hover:underline">
        <ArrowLeft className="h-4 w-4" />
        Quay lại danh sách Mùa Giải
      </Link>

      <div className="overflow-hidden rounded-3xl bg-white/90 shadow-[0_12px_36px_rgba(30,27,46,0.08)]">
        <div className="relative aspect-[21/9] w-full overflow-hidden">
          <img src="/images/art/heroes-clash.png" alt="Mùa S2: Tro Tàn Từ Hỏa Đông" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1e1b2e]/85 via-transparent to-transparent" />
          <div className="absolute bottom-5 left-6 right-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-900">
              <Flame className="h-3.5 w-3.5" />
              Mùa S2 · Mở Sách Thánh
            </span>
            <h1 className="font-display mt-2 text-3xl font-extrabold text-hero-gold sm:text-5xl">
              Tro Tàn Từ Hỏa Đông
            </h1>
          </div>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <p className="text-base leading-relaxed text-ink-soft">
            Mùa S2 mang đến bước nhảy vọt về sức mạnh với ô Trang Bị Lãnh Chúa thứ 7 và hệ thống Sách Thánh. Chuẩn bị
            trước vật phẩm sẽ giúp bạn bứt tốc ngay khi tuần 3 và tuần 4 mở khóa.
          </p>

          <div>
            <h2 className="font-display mb-3 text-xl font-bold text-[#1e1b2e]">Mốc mở khóa quan trọng Mùa S2</h2>
            <ul className="space-y-2.5">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-[#1e1b2e]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/tra-cuu/trang-bi?tab=lord-gear" className="btn-fantasy-gold text-xs uppercase tracking-wider">
              <Crown className="h-4 w-4" />
              Tính Trang Bị Lãnh Chúa
            </Link>
            <Link href="/tra-cuu/trang-bi?tab=sacred-codex" className="btn-white text-xs uppercase tracking-wider">
              <BookOpen className="h-4 w-4 text-[#c98212]" />
              Xem Bảng Sách Thánh
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
