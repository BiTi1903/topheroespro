import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Tra cứu dữ liệu" };

const TABLES = [
  { title: "Lâu đài & Quang Huy", desc: "Gỗ, đá, ruby, tinh chất rồng và công trình cần cho từng cấp 21–55.", href: "/tra-cuu/lau-dai", emoji: "🏰", ready: true },
  { title: "Trang bị anh hùng", desc: "Cường hoá cấp 1–40 và thăng cấp trang bị.", href: "/count/trangbianhhung", emoji: "🗡️", ready: true },
  { title: "Trang bị độc quyền", desc: "Mảnh và tài nguyên nâng trang bị độc quyền.", href: "/count/manhtrangbidocquyen", emoji: "💎", ready: true },
  { title: "Trang bị Lãnh chúa", desc: "Cấp 1–40, mốc T1–T4, điều kiện mở ô thứ 7 và Sách Thánh.", href: "#", emoji: "👑", ready: false },
];

export default function LookupPage() {
  return (
    <>
      <PageHeader emoji="📜" title="Tra cứu dữ liệu" subtitle="Bảng số liệu game, xem gọn trên điện thoại." kind="ranger" color="#3fbf78" />
      <div className="mx-auto mt-8 grid max-w-6xl gap-5 px-3 sm:grid-cols-2 sm:px-6">
        {TABLES.map((t) => {
          const inner = (
            <>
              <span className="text-4xl">{t.emoji}</span>
              <span>
                <span className="block text-xl font-extrabold">{t.title}</span>
                <span className="block font-semibold text-ink-soft">{t.desc}</span>
                {!t.ready && <span className="chip mt-2 bg-cream text-xs">Sắp có</span>}
              </span>
            </>
          );
          return t.ready ? (
            <Link key={t.title} href={t.href} className="card card-hover flex items-start gap-4 p-5">
              {inner}
            </Link>
          ) : (
            <div key={t.title} className="card flex items-start gap-4 p-5 opacity-70">
              {inner}
            </div>
          );
        })}
      </div>
    </>
  );
}
