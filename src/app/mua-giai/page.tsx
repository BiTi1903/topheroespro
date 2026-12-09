import type { Metadata } from "next";
import Link from "next/link";
import { Flame, Trees, Sunset, Waves, Cloud, ArrowRight, Trophy } from "lucide-react";

export const metadata: Metadata = {
  title: "Mùa Giải (S1 – S5) — Top Heroes",
  description:
    "Tổng hợp các mùa giải Top Heroes: S1 Hắc Ảnh Đại Cổ Thụ, S2 Tro Tàn Từ Hỏa Đông, S3 Trận Chiến Chạng Vạng, S4 Bão Tố Hải Triều, S5 Du Hành Vân Hải.",
};

const SEASONS = [
  {
    id: "S5",
    name: "Du Hành Vân Hải",
    note: "Hành trình chinh phục biển mây cùng những thử thách và cơ chế mùa giải mới nhất.",
    href: null as string | null,
    badge: "Mùa Mới Nhất",
    icon: Cloud,
    accent: "from-sky-500/25 via-indigo-950/45 to-stone border-sky-400/50",
  },
  {
    id: "S4",
    name: "Bão Tố Hải Triều",
    note: "Sóng lớn đại dương, chiến trường thủy chiến và các sự kiện tranh đoạt lãnh thổ quy mô lớn.",
    href: null as string | null,
    badge: "Mùa 4",
    icon: Waves,
    accent: "from-cyan-500/20 via-blue-950/45 to-stone border-cyan-400/45",
  },
  {
    id: "S3",
    name: "Trận Chiến Chạng Vạng",
    note: "Hướng dẫn chi tiết Mùa 3: chiến thuật công thành, sự kiện và tối ưu đội hình Anh Hùng.",
    href: "/guides/76e9EiC8iwLG4M1DO0Ij",
    badge: "Có Cẩm Nang",
    icon: Sunset,
    accent: "from-purple-500/25 via-fuchsia-950/40 to-stone border-purple-400/50",
  },
  {
    id: "S2",
    name: "Tro Tàn Từ Hỏa Đông",
    note: "Mở ô Trang Bị Lãnh Chúa thứ 7 (tuần 3, yêu cầu 6 món Huyền Thoại Bậc 1) và Sách Thánh (tuần 4, Huyền Thoại Bậc 2).",
    href: "/seasons/s2",
    badge: "Mở Sách Thánh",
    icon: Flame,
    accent: "from-orange-500/20 via-red-950/45 to-stone border-orange-400/45",
  },
  {
    id: "S1",
    name: "Hắc Ảnh Đại Cổ Thụ",
    note: "Mùa giải khởi đầu cho người chơi mới: xây dựng Pháo Đài, chiêu mộ 3 hệ Anh Hùng và làm quen liên minh.",
    href: "/seasons/s1",
    badge: "Khởi Đầu",
    icon: Trees,
    accent: "from-emerald-500/20 via-emerald-950/45 to-stone border-emerald-400/45",
  },
];

export default function SeasonsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <div className="mb-8 border-b border-gold/20 pb-6">
        <span className="chip mb-3">
          <Trophy className="h-3.5 w-3.5 text-gold" />
          Biên Niên Sử Mùa Giải
        </span>
        <h1 className="font-display text-3xl font-extrabold text-gold-gradient sm:text-5xl">
          MÙA GIẢI TOP HEROES (S1 – S5)
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-soft sm:text-base">
          Tổng hợp mốc mở khóa, sự kiện và hướng dẫn chi tiết cho từng mùa giải từ S1 đến S5.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SEASONS.map((s) => {
          const Icon = s.icon;
          const content = (
            <div
              className={`flex h-full flex-col justify-between gap-4 rounded-2xl border bg-gradient-to-br p-6 transition-all duration-200 ${s.accent} ${
                s.href ? "hover:-translate-y-1 hover:border-gold/70 hover:shadow-[0_14px_34px_rgba(0,0,0,0.55)]" : "opacity-90"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="grid h-12 w-12 place-items-center rounded-xl border border-gold/40 bg-black/45 text-gold">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="rounded-full border border-gold/40 bg-gold/15 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-gold-soft">
                    {s.badge}
                  </span>
                </div>
                <div className="font-display mt-4 text-xs font-bold uppercase tracking-[0.2em] text-gold">
                  Mùa {s.id}
                </div>
                <h2 className="font-display mt-1 text-2xl font-extrabold text-parchment">{s.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.note}</p>
              </div>

              {s.href ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-gold">
                  Xem chi tiết Mùa {s.id}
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
