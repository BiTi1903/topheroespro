import type { Metadata } from "next";
import Link from "next/link";
import { Compass, Home, Search, Swords } from "lucide-react";
import PageHeader, { PAGE_ART } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Không tìm thấy trang",
  robots: { index: false },
};

const LINKS = [
  { href: "/anh-hung", label: "Anh Hùng", sub: "Tạo hình, kỹ năng và skin", Icon: Compass },
  { href: "/doi-hinh", label: "Lập Đội", sub: "Xếp đội hình và chấm điểm", Icon: Swords },
  { href: "/cong-cu", label: "Công Cụ", sub: "Tính chi phí Lãnh địa", Icon: Search },
];

export default function NotFound() {
  return (
    <main className="min-h-[70vh] bg-night pb-16">
      <PageHeader
        eyebrow="Lỗi 404"
        title="Lạc khỏi Vương Thành"
        subtitle="Trang bạn tìm không tồn tại hoặc đã được dời đi. Hãy quay về trang chủ hoặc chọn một lối đi bên dưới."
        image={PAGE_ART.s3}
        actions={
          <Link href="/" className="btn-fantasy-gold inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold">
            <Home size={16} /> Về trang chủ
          </Link>
        }
      />
      <div className="mx-auto mt-10 grid max-w-5xl gap-4 px-4 sm:grid-cols-3">
        {LINKS.map(({ href, label, sub, Icon }) => (
          <Link
            key={href}
            href={href}
            className="group rounded-2xl border border-white/10 bg-night-2/85 p-5 transition hover:-translate-y-0.5 hover:border-[#f0c869]/45"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#f0c869]/30 text-[#f0c869]">
              <Icon className="h-5 w-5" />
            </span>
            <h2 className="mt-4 font-display text-base font-bold text-[#f7efdc] group-hover:text-[#f0c869]">{label}</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#b9ae94]">{sub}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
