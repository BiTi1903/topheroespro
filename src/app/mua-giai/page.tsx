import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Mùa giải" };

const SEASONS = [
  { id: "S3", href: "/guides/76e9EiC8iwLG4M1DO0Ij", note: "Hướng dẫn chi tiết mùa 3", current: true },
  { id: "S2", href: "/seasons/s2", note: "Mở ô trang bị Lãnh chúa thứ 7 (tuần 3) và Sách Thánh (tuần 4)" },
  { id: "S1", href: "/seasons/s1", note: "Mùa đầu tiên cho người mới" },
];

export default function SeasonsPage() {
  return (
    <>
      <PageHeader emoji="🏆" title="Mùa giải" subtitle="Sự kiện, mốc mở khoá và mẹo cho từng mùa." kind="knight" color="#f5a623" />
      <div className="mx-auto mt-8 grid max-w-6xl gap-5 px-3 sm:grid-cols-3 sm:px-6">
        {SEASONS.map((s) => (
          <Link key={s.id} href={s.href} className={`card card-hover p-6 ${s.current ? "bg-sun" : ""}`}>
            <div className="text-5xl font-extrabold">{s.id}</div>
            {s.current && <span className="chip mt-1 text-xs">Mới nhất</span>}
            <p className="mt-2 font-semibold text-ink-soft">{s.note}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
