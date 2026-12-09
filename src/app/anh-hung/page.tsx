import type { Metadata } from "next";
import Link from "next/link";
import ChibiHero from "@/components/chibi/ChibiHero";
import PageHeader from "@/components/ui/PageHeader";
import { FACTIONS } from "@/data/site";

export const metadata: Metadata = { title: "Anh hùng" };

const TIPS = [
  { emoji: "🤝", title: "Xếp cùng phe", text: "Đội hình nhiều anh hùng cùng phe được cộng thêm chỉ số." },
  { emoji: "⭐", title: "Tập trung mảnh", text: "Dồn mảnh cho vài anh hùng chủ lực thay vì rải đều." },
  { emoji: "🗡️", title: "Trang bị cho chủ lực", text: "Đồ tốt nhất ưu tiên cho anh hùng mạnh nhất đội." },
];

export default function HeroesPage() {
  return (
    <>
      <PageHeader emoji="🛡️" title="Anh hùng" subtitle="Ba phe, ba lối chơi. Chọn phe hợp với bạn." />
      <div className="mx-auto mt-8 max-w-6xl space-y-6 px-3 sm:px-6">
        {FACTIONS.map((f, i) => (
          <section
            key={f.id}
            id={f.id}
            className={`card flex scroll-mt-28 flex-col items-center gap-6 p-6 sm:flex-row ${f.soft} ${i % 2 ? "sm:flex-row-reverse" : ""}`}
          >
            <ChibiHero kind={f.kind} color={f.color} size={170} className="shrink-0 animate-bob" />
            <div>
              <span className="chip mb-2 text-xs">{f.en}</span>
              <h2 className="text-3xl font-extrabold" style={{ color: f.color }}>
                {f.name}
              </h2>
              <p className="mt-1 text-lg font-semibold text-ink-soft">{f.desc}</p>
              <p className="mt-3 text-sm font-semibold text-ink-soft">Danh sách anh hùng của phe đang được cập nhật.</p>
            </div>
          </section>
        ))}

        <section>
          <h2 className="section-title mb-4">Mẹo nuôi anh hùng</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {TIPS.map((t) => (
              <div key={t.title} className="card p-5">
                <div className="text-3xl">{t.emoji}</div>
                <div className="text-lg font-extrabold">{t.title}</div>
                <p className="font-semibold text-ink-soft">{t.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/count/manhanhhung" className="btn btn-sun">⭐ Tính mảnh anh hùng</Link>
            <Link href="/count/trangbianhhung" className="btn btn-white">🗡️ Tính trang bị</Link>
          </div>
        </section>
      </div>
    </>
  );
}
