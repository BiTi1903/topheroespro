import type { Metadata } from "next";
import Link from "next/link";
import { Flame, Trees, Sunset, Waves, Cloud, Compass, ArrowRight, Trophy } from "lucide-react";

export const metadata: Metadata = {
  title: "Giai Đoạn Tân Thủ & Mùa Giải (S1 – S5) — Top Heroes",
  description:
    "Tổng hợp Giai Đoạn Tân Thủ và các mùa giải Top Heroes: S1 Hắc Ảnh Đại Cổ Thụ, S2 Tro Tàn Từ Hỏa Đông, S3 Trận Chiến Chạng Vạng, S4 Bão Tố Hải Triều, S5 Du Hành Vân Hải.",
};

const SEASONS = [
  {
    id: "S5",
    label: "Mùa S5",
    name: "Du Hành Vân Hải",
    note: "Hành trình chinh phục biển mây cùng những thử thách và cơ chế mùa giải mới nhất.",
    href: null as string | null,
    badge: "Mùa Mới Nhất",
    icon: Cloud,
    accent: "from-sky-50 to-indigo-50/70",
    iconCls: "bg-sky-100 text-sky-700",
  },
  {
    id: "S4",
    label: "Mùa S4",
    name: "Bão Tố Hải Triều",
    note: "Sóng lớn đại dương, chiến trường thủy chiến và các sự kiện tranh đoạt lãnh thổ quy mô lớn.",
    href: null as string | null,
    badge: "Mùa 4",
    icon: Waves,
    accent: "from-cyan-50 to-blue-50/70",
    iconCls: "bg-cyan-100 text-cyan-700",
  },
  {
    id: "S3",
    label: "Mùa S3",
    name: "Trận Chiến Chạng Vạng",
    note: "Hướng dẫn chi tiết Mùa 3: chiến thuật công thành, sự kiện và tối ưu đội hình Anh Hùng.",
    href: "/guides/76e9EiC8iwLG4M1DO0Ij",
    badge: "Có Cẩm Nang",
    icon: Sunset,
    accent: "from-purple-50 to-fuchsia-50/70",
    iconCls: "bg-purple-100 text-purple-700",
  },
  {
    id: "S2",
    label: "Mùa S2",
    name: "Tro Tàn Từ Hỏa Đông",
    note: "Mở ô Trang Bị Lãnh Chúa thứ 7 (tuần 3, yêu cầu 6 món Huyền Thoại Bậc 1) và Sách Thánh (tuần 4, Huyền Thoại Bậc 2).",
    href: "/seasons/s2",
    badge: "Mở Sách Thánh",
    icon: Flame,
    accent: "from-orange-50 to-rose-50/70",
    iconCls: "bg-orange-100 text-orange-700",
  },
  {
    id: "S1",
    label: "Mùa S1",
    name: "Hắc Ảnh Đại Cổ Thụ",
    note: "Mùa giải đầu tiên: mở rộng chiến trường liên minh, đẩy Pháo Đài lên cấp 40 và hoàn thiện đội hình cùng hệ.",
    href: "/seasons/s1",
    badge: "Mùa 1",
    icon: Trees,
    accent: "from-emerald-50 to-teal-50/70",
    iconCls: "bg-emerald-100 text-emerald-700",
  },
  {
    id: "S0",
    label: "Trước Mùa 1",
    name: "Giai Đoạn Tân Thủ",
    note: "Khởi đầu máy chủ mới: khám phá bản đồ sương mù, xây Pháo Đài, Viện Nghiên Cứu, Sân Tập và chọn 1 trong 3 hệ Anh Hùng.",
    href: "/#tan-thu",
    badge: "Nhập Môn",
    icon: Compass,
    accent: "from-amber-50 to-yellow-50/80",
    iconCls: "bg-amber-100 text-amber-800",
  },
];

export default function SeasonsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <div className="mb-10">
        <span className="chip mb-3">
          <Trophy className="h-3.5 w-3.5 text-[#c98212]" />
          Biên Niên Sử Mùa Giải
        </span>
        <h1 className="font-display text-3xl font-extrabold text-gold-gradient sm:text-5xl">
          GIAI ĐOẠN TÂN THỦ & MÙA GIẢI (S1 – S5)
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-soft sm:text-base">
          Tổng hợp lộ trình từ Giai Đoạn Tân Thủ (trước Mùa 1) đến các mùa giải S1 – S5.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SEASONS.map((s) => {
          const Icon = s.icon;
          const content = (
            <div
              className={`flex h-full flex-col justify-between gap-4 rounded-3xl bg-gradient-to-br p-6 shadow-[0_8px_24px_rgba(30,27,46,0.05)] transition-all duration-200 ${s.accent} ${
                s.href ? "hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(30,27,46,0.1)]" : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className={`grid h-12 w-12 place-items-center rounded-2xl ${s.iconCls}`}>
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="rounded-full bg-white/85 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#9c5f08]">
                    {s.badge}
                  </span>
                </div>
                <div className="font-display mt-4 text-xs font-bold uppercase tracking-[0.18em] text-[#9c5f08]">
                  {s.label}
                </div>
                <h2 className="font-display mt-1 text-2xl font-extrabold text-[#1e1b2e]">{s.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.note}</p>
              </div>

              {s.href ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9c5f08]">
                  Xem chi tiết
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              ) : (
                <span className="text-xs font-semibold text-ink-soft/75">Đang cập nhật cẩm nang chi tiết</span>
              )}
            </div>
          );

          return s.href ? (
            <Link key={s.id} href={s.href} className="block">
              {content}
            </Link>
          ) : (
            <div key={s.id}>{content}</div>
          );
        })}
      </div>
    </div>
  );
}
