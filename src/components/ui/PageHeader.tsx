import RealmParticles from "@/components/seasons/RealmParticles";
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
  mage: "/images/art/mage.webp",
  company: "/images/art/company.webp",
  treasury: "/images/art/treasury.webp",
  citadel: "/images/art/citadel.webp",
  s1: "/images/seasons/chronicle/s1-1200.webp",
  s2: "/images/seasons/chronicle/s2-1200.webp",
  s3: "/images/seasons/chronicle/s3-1200.webp",
  s4: "/images/seasons/chronicle/s4-1200.webp",
  s5: "/images/seasons/chronicle/s5-1200.webp",
};

const SEASONS = ["s1", "s2", "s3", "s4", "s5"] as const;

export default function PageHeader({ title, subtitle, eyebrow = "Top Heroes", icon, image = PAGE_ART.s1, actions }: Props) {
  const realm = SEASONS.find(id => PAGE_ART[id] === image) ?? "atlas";
  return (
    <section className="page-banner">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={realm === "atlas" ? "banner-art portrait" : "banner-art"} src={image} alt="" />
      <div className="ph-rays" aria-hidden />
      <RealmParticles realm={realm} />
      <div aria-hidden className="ph-edge pointer-events-none absolute inset-x-0 bottom-0 h-px" />
      <div className="banner-wrap">
        <div>
          <div className="eyebrow rise-in">{icon}{eyebrow}</div>
          <h1 className="rise-in font-display font-bold" style={{ animationDelay: "80ms" }}>{title}</h1>
          {subtitle && <p className="rise-in" style={{ animationDelay: "160ms" }}>{subtitle}</p>}
        </div>
        {actions && <div className="rise-in flex flex-wrap gap-3" style={{ animationDelay: "240ms" }}>{actions}</div>}
      </div>
    </section>
  );
}
