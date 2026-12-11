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

// Banner đầu trang dùng chung cho mọi trang: nền đá đêm, ảnh mùa giải mờ phía phải, viền vàng.
export default function PageHeader({ title, subtitle, eyebrow = "Top Heroes", icon, image = PAGE_ART.s1, actions }: Props) {
  return (
    <section className="relative isolate overflow-hidden border-b border-gold-bright/25 bg-night text-white">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={image}
        alt=""
        aria-hidden
        className="absolute inset-y-0 right-0 -z-20 h-full w-full object-cover object-center opacity-60 sm:w-[70%]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-night via-night/95 to-night/40" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-night/80 via-transparent to-night/60" />

      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 pb-10 pt-28 sm:px-6 sm:pb-12 sm:pt-32 md:flex-row md:items-end md:justify-between lg:px-8">
        <div className="max-w-3xl">
          <p className="eyebrow !text-gold-bright">
            {icon}
            {eyebrow}
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold leading-tight text-[#f7efdc] sm:text-[2.75rem]">{title}</h1>
          {subtitle && <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">{subtitle}</p>}
        </div>
        {actions && <div className="flex shrink-0 flex-wrap gap-3">{actions}</div>}
      </div>
    </section>
  );
}
