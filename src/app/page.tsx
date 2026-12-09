import Link from "next/link";
import ChibiHero from "@/components/chibi/ChibiHero";
import ToolCard from "@/components/ui/ToolCard";
import LatestGuides from "@/components/home/LatestGuides";
import { FACTIONS, SITE, TOOLS } from "@/data/site";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-14 px-3 pt-6 sm:px-6">
      {/* Banner */}
      <section className="card relative overflow-hidden bg-gradient-to-br from-sky via-[#d8f0ff] to-[#ffe9f2] p-6 sm:p-10">
        {/* mây */}
        <div className="pointer-events-none absolute -left-6 top-6 h-10 w-28 rounded-full bg-white/80" />
        <div className="pointer-events-none absolute right-1/3 top-3 h-8 w-20 rounded-full bg-white/70" />
        {/* đồi */}
        <div className="pointer-events-none absolute -bottom-24 -left-10 h-48 w-[70%] rounded-[50%] border-[3px] border-ink bg-mint" />
        <div className="pointer-events-none absolute -bottom-28 -right-10 h-52 w-[60%] rounded-[50%] border-[3px] border-ink bg-[#a8ecc8]" />

        <div className="relative z-10 grid grid-cols-1 items-center gap-2 md:gap-6 md:grid-cols-[1.2fr_1fr]">
          <div className="min-w-0 pb-4 md:pb-10">
            <span className="chip mb-3 bg-sun">⚔️ Game công thành chibi</span>
            <h1 className="text-4xl font-extrabold leading-[1.05] sm:text-6xl">
              Xây lâu đài,
              <br />
              <span className="text-league">gọi anh hùng</span>,
              <br />
              chinh phục vương quốc!
            </h1>
            <p className="mt-4 max-w-md text-lg font-semibold text-ink-soft">
              Công cụ tính tài nguyên, bảng tra cứu và cẩm nang cho người chơi {SITE.name}.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/cong-cu" className="btn btn-sun">🧮 Mở công cụ tính</Link>
              <Link href="/tra-cuu" className="btn btn-white">📜 Tra cứu dữ liệu</Link>
            </div>
          </div>

          <div className="relative flex min-w-0 origin-bottom scale-[0.8] items-end justify-center gap-0 pb-6 sm:scale-100">
            <ChibiHero kind="mage" color="#ff6b5a" size={120} className="-mr-6 animate-bob [animation-delay:-1s]" />
            <ChibiHero kind="knight" color="#4f8cff" size={170} className="relative z-10 animate-bob" />
            <ChibiHero kind="ranger" color="#3fbf78" size={120} className="-ml-6 animate-bob [animation-delay:-2s]" />
          </div>
        </div>
      </section>

      {/* Công cụ */}
      <section>
        <div className="mb-5 flex items-end justify-between gap-3">
          <div>
            <h2 className="section-title">🧮 Công cụ tính</h2>
            <p className="font-semibold text-ink-soft">Biết trước cần bao nhiêu tài nguyên, khỏi tính tay.</p>
          </div>
          <Link href="/cong-cu" className="btn btn-white !px-3 !py-1 text-sm">Xem tất cả</Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.slice(0, 6).map((t) => (
            <ToolCard key={t.href} tool={t} />
          ))}
        </div>
      </section>

      {/* Phe phái */}
      <section>
        <h2 className="section-title mb-1">🛡️ Ba phe anh hùng</h2>
        <p className="mb-5 font-semibold text-ink-soft">Mỗi phe một lối chơi. Đội hình cùng phe nhận thêm sức mạnh.</p>
        <div className="grid gap-5 md:grid-cols-3">
          {FACTIONS.map((f) => (
            <Link key={f.id} href={`/anh-hung#${f.id}`} className={`card card-hover flex flex-col items-center p-5 text-center ${f.soft}`}>
              <ChibiHero kind={f.kind} color={f.color} size={120} />
              <h3 className="mt-2 text-2xl font-extrabold" style={{ color: f.color }}>
                {f.name}
              </h3>
              <p className="text-sm font-semibold text-ink-soft">{f.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Hướng dẫn */}
      <section>
        <h2 className="section-title mb-1">📖 Hướng dẫn mới</h2>
        <p className="mb-5 font-semibold text-ink-soft">Mẹo, sự kiện và cách xử lý lỗi thường gặp.</p>
        <LatestGuides />
      </section>
    </div>
  );
}
