import type { ReactNode } from "react";

interface Props {
  title: string;
  subtitle?: string;
  /** Nhãn nhỏ phía trên tiêu đề */
  eyebrow?: string;
  icon?: ReactNode;
  /** Ảnh nền banner (mặc định: thành S1) */
  image?: string;
  /** Nút / huy hiệu bên phải tiêu đề */
  actions?: ReactNode;
  // giữ tương thích với các trang cũ
  emoji?: string;
  kind?: "knight" | "mage" | "ranger";
  color?: string;
}

export const PAGE_ART = {
  s1: "/images/seasons/chronicle/s1-1200.webp",
  s2: "/images/seasons/chronicle/s2-1200.webp",
  s3: "/images/seasons/chronicle/s3-1200.webp",
  s4: "/images/seasons/chronicle/s4-1200.webp",
  s5: "/images/seasons/chronicle/s5-1200.webp",
};

// tàn lửa bay lên trong banner: [vị trí %, độ trễ s, thời lượng s, lệch ngang px]
const EMBERS: [number, number, number, number][] = [
  [12, 1.2, 9, 24], [28, 3.4, 11, -18], [46, 2.1, 10, 30], [63, 4.6, 12, -26], [79, 1.8, 9.5, 16], [91, 3.9, 11.5, -12],
];

// Banner đầu trang dùng chung cho mọi trang: nền đá đêm, ảnh mùa giải mờ phía phải, viền vàng.
export default function PageHeader({ title, subtitle, eyebrow = "Top Heroes", icon, image = PAGE_ART.s1, actions }: Props) {
  return (
    <section className="relative isolate overflow-hidden border-b border-gold-bright/25 bg-night text-white">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={image}
        alt=""
        aria-hidden
        className="absolute inset-y-0 right-0 -z-20 h-full w-full object-cover object-center opacity-80 sm:w-[72%]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-night via-night/80 to-night/35 sm:to-transparent" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-night/65 via-transparent to-night/30" />
      {/* tia sáng vàng quét chéo + tàn lửa */}
      <div aria-hidden className="ph-rays pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {EMBERS.map(([left, delay, dur, drift], i) => (
          <span
            key={i}
            className="ember"
            style={{ left: `${left}%`, animationDelay: `${delay}s`, animationDuration: `${dur}s`, ["--drift" as string]: `${drift}px` }}
          />
        ))}
      </div>
      {/* đường viền vàng có tia sáng chạy */}
      <div aria-hidden className="ph-edge pointer-events-none absolute inset-x-0 bottom-0 h-px" />

      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 pb-7 pt-24 sm:px-6 sm:pb-12 sm:pt-32 lg:flex-row lg:items-end lg:justify-between lg:px-8">
        <div className="min-w-0 max-w-3xl">
          <div className="rise-in">
          <p className="eyebrow !text-gold-bright">
            {icon}
            {eyebrow}
          </p>
          </div>
          <h1 className="rise-in mt-3 font-display text-3xl font-bold leading-tight text-[#f7efdc] sm:text-[2.75rem]" style={{ animationDelay: "80ms" }}>
            <span className="text-[#fff1d5]">{title}</span>
          </h1>
          {subtitle && <p style={{ animationDelay: "160ms" }} className="rise-in mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">{subtitle}</p>}
        </div>
        {actions && <div className="rise-in flex max-w-full flex-wrap gap-3" style={{ animationDelay: "240ms" }}>{actions}</div>}
      </div>
    </section>
  );
}
