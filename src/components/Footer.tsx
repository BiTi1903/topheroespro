import Link from "next/link";
import { NAV, OFFICIAL, SITE } from "@/data/site";

export default function Footer() {
  return (
    <footer className="mx-auto mb-24 mt-16 w-full max-w-6xl px-3 sm:px-6 md:mb-8">
      <div className="card flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xl font-extrabold">{SITE.name}</p>
          <p className="text-sm font-semibold text-ink-soft">{SITE.tagline}</p>
          <p className="mt-2 text-xs text-ink-soft">
            Web do người chơi làm, không phải trang chính thức. Tên game, logo và hình ảnh thuộc về nhà phát hành.{" "}
            <a href={OFFICIAL.site} target="_blank" rel="noopener noreferrer" className="underline">
              {OFFICIAL.credit}
            </a>
          </p>
        </div>
        <ul className="flex flex-wrap gap-2">
          {NAV.slice(1).map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="chip hover:bg-sky">
                {n.emoji} {n.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
