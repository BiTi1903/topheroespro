import RealmParticles from "@/components/seasons/RealmParticles";
import { guideCover, UPDATE_COVER } from "@/components/updates/cover";
import Link from "next/link";
import { ChevronLeft, Eye } from "lucide-react";
import { Guide } from "../types/guide";

interface HeroSectionProps {
  guide: Guide;
}

export default function HeroSection({ guide }: HeroSectionProps) {
  const fallback = "/images/seasons/chronicle/s1-1200.webp";
  const cover = guideCover(guide, fallback);
  const banner = cover === UPDATE_COVER;
  return (
    <section className="relative isolate overflow-hidden border-b border-gold-bright/25 bg-night text-white">
      {!banner && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={cover}
          alt=""
          aria-hidden
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-40"
          onError={event => {
            if (event.currentTarget.getAttribute("src") !== fallback) event.currentTarget.src = fallback;
          }}
        />
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-night via-night/92 to-night/60" />
      <RealmParticles realm="atlas" />
      <div className="rise-in mx-auto flex max-w-7xl flex-col gap-5 px-4 pb-10 pt-24 sm:px-6 sm:pb-12 sm:pt-28 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="min-w-0">
          <Link href="/#news" className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/70 transition hover:text-gold-bright">
            <ChevronLeft className="h-4 w-4" />
            Cập nhật mới
          </Link>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            {guide.category && <span className="eyebrow !text-gold-bright">{guide.category}</span>}
            <span className="inline-flex items-center gap-1.5 text-xs text-white/60">
              <Eye className="h-3.5 w-3.5" />
              {guide.views || "0"} lượt xem
            </span>
          </div>
          <h1 className="mt-3 max-w-4xl font-display text-3xl font-bold leading-tight text-[#f7efdc] sm:text-[2.75rem]">
            {guide.title}
          </h1>
        </div>
        {banner && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={cover} alt="" width={1000} height={563}
            className="w-full max-w-sm shrink-0 self-center rounded-2xl border border-gold-bright/25 md:w-1/3"/>
        )}
      </div>
    </section>
  );
}
