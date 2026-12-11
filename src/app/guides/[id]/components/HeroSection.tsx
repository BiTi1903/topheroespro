import { useRouter } from "next/navigation";
import { ChevronLeft, Eye } from "lucide-react";
import { Guide } from "../types/guide";

interface HeroSectionProps {
  guide: Guide;
}

export default function HeroSection({ guide }: HeroSectionProps) {
  const router = useRouter();

  return (
    <div className="relative h-[58vh] min-h-[380px] w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={guide.image || "/images/art/hero-adventure.png"}
          alt={guide.title}
          className="h-full w-full object-cover"
          onError={(e) => (e.currentTarget.src = "/images/art/hero-adventure.png")}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#f3f0ea] via-[#0c111d]/55 to-[#0c111d]/45" />
      </div>

      {/* Top controls positioned cleanly below the fixed Navbar */}
      <div className="absolute left-0 right-0 top-20 z-20 mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-8">
        <button
          type="button"
          onClick={() => router.back()}
          className="group inline-flex items-center gap-2 rounded-xl bg-white/90 px-4 py-2 text-sm font-bold text-[#141927] shadow-md backdrop-blur transition hover:bg-white cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
          <span>Quay lại</span>
        </button>

        {guide.category && (
          <span className="rounded-full bg-amber-100/95 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#8a5a0b] shadow-sm">
            {guide.category}
          </span>
        )}
      </div>

      {/* Hero Title */}
      <div className="absolute bottom-6 left-0 right-0 z-10 mx-auto max-w-6xl px-4 sm:px-8">
        <h1 className="font-display text-3xl font-black leading-[1.18] text-[#141927] sm:text-5xl">
          {guide.title}
        </h1>
        <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/85 px-3.5 py-1 text-xs font-bold text-[#8a5a0b] shadow-sm backdrop-blur">
          <Eye className="h-3.5 w-3.5 text-[#b7801c]" />
          <span>{guide.views || "0"} lượt xem</span>
        </div>
      </div>
    </div>
  );
}