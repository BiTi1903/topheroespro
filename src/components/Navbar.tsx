"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ChibiHero from "./chibi/ChibiHero";
import { NAV, SITE } from "@/data/site";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href);
}

export default function Navbar() {
  const pathname = usePathname() || "/";

  return (
    <>
      {/* Thanh trên */}
      <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6">
        <nav className="card mx-auto flex max-w-6xl items-center justify-between gap-3 px-3 py-2 sm:px-5">
          <Link href="/" className="group flex items-center gap-2">
            <span className="grid h-11 w-11 place-items-center overflow-hidden rounded-2xl border-[3px] border-ink bg-sky group-hover:animate-wiggle">
              <ChibiHero size={46} className="translate-y-1.5" />
            </span>
            <span className="leading-none">
              <span className="block text-lg font-extrabold sm:text-xl">{SITE.name}</span>
              <span className="block text-xs font-bold text-ink-soft">{SITE.short}</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {NAV.slice(1).map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`rounded-xl px-3 py-1.5 font-bold transition ${
                    isActive(pathname, item.href) ? "bg-sun border-2 border-ink" : "border-2 border-transparent hover:bg-sky/60"
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          <a href={SITE.downloadUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sun hidden !px-4 !py-1.5 sm:inline-flex">
            Tải game
          </a>
        </nav>
      </header>

      {/* Thanh dưới cho điện thoại */}
      <nav className="fixed inset-x-0 bottom-0 z-50 px-2 pb-2 md:hidden">
        <ul className="card grid grid-cols-6 px-1 py-1.5">
          {NAV.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.href}>
                <Link href={item.href} className="flex flex-col items-center gap-0.5 py-0.5">
                  <span
                    className={`grid h-9 w-9 place-items-center rounded-xl text-lg transition ${
                      active ? "bg-sun border-2 border-ink -translate-y-1" : ""
                    }`}
                  >
                    {item.emoji}
                  </span>
                  <span className={`text-[10px] font-bold leading-none ${active ? "text-ink" : "text-ink-soft"}`}>{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
