import { Maximize2 } from "lucide-react";

interface Props {
  src: string;
  alt: string;
  onOpen: (src: string) => void;
}

// Ảnh trong bài: khung trắng viền mảnh, giữ đúng tỉ lệ ảnh gốc (không phóng to gây mờ), bấm để xem lớn.
export default function GuideFigure({ src, alt, onOpen }: Props) {
  return (
    <button
      type="button"
      onClick={() => onOpen(src)}
      className="group relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-line bg-[#f7f4ee] p-2 text-left transition hover:border-gold/50"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="mx-auto h-auto max-h-[560px] w-auto max-w-full rounded-lg object-contain"
        onError={(e) => (e.currentTarget.style.display = "none")}
      />
      <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-lg bg-night/75 text-white opacity-0 transition group-hover:opacity-100">
        <Maximize2 className="h-4 w-4" />
      </span>
    </button>
  );
}

export function FigureGrid({ images, alt, onOpen }: { images: string[]; alt: string; onOpen: (s: string) => void }) {
  if (!images?.length) return null;
  return (
    <div className={images.length === 1 ? "" : "grid gap-4 sm:grid-cols-2"}>
      {images.map((img, i) => (
        <GuideFigure key={img + i} src={img} alt={`${alt} – ảnh ${i + 1}`} onOpen={onOpen} />
      ))}
    </div>
  );
}
