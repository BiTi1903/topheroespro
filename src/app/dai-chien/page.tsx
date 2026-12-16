import type { Metadata } from "next";
import DaiChienClient from "./DaiChienClient";
import type { FilmId } from "@/components/home/BattleCinema";

type Props = { searchParams: Promise<{ phim?: string }> };

function resolveFilm(phim?: string): FilmId {
  if (phim === "co-thu") return "co-thu";
  if (phim === "coming-soon") return "coming-soon";
  if (phim === "gioi-thieu") return "gioi-thieu";
  if (phim === "tinh-nang") return "tinh-nang";
  return "dai-chien";
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const filmId = resolveFilm((await searchParams).phim);
  const meta: Record<FilmId, [title: string, description: string, image: string]> = {
    "co-thu": ["Trái Tim Cổ Thụ", "Phim 4K 60 fps dài một phút. Ba Anh Hùng vượt thung lũng, đánh bầy sói và hạ gã khổng lồ để mang trái tim pha lê về Vương Thành.", "/images/art/co-thu.webp?v=impact60"],
    "coming-soon": ["Cẩm Nang · Coming Soon", "Video teaser demo Cẩm Nang: Mở Rương, Lập Đội 6 ô, Skin Anh Hùng Hào Sĩ, Skin Pháo Đài, Linh Thể Ngọc Long, Trang Bị Độc Quyền, Thuật Ngữ, Chiêu Mộ & Nâng Pháo Đài.", "/images/art/cam-nang-demo-coming-soon-poster.webp"],
    "gioi-thieu": ["Giới Thiệu Web Top Heroes Pro · Demo Tính Năng", "Video Full HD quay trực tiếp trên web: mở 100 Rương Vàng nổ hũ 9999 Kim Cương, sắp xếp đội hình, tính tiền đã nạp, xem skin anh hùng và Linh Thể.", "/images/art/gioi-thieu-web-poster.webp"],
    "tinh-nang": ["Cẩm Nang Top Heroes · 9 Tính Năng", "Trailer Cẩm Nang quay trên web thật: mở rương, chiêu mộ, đội hình, skin Hào Sĩ, Linh Thể, trang bị độc quyền, skin pháo đài, nâng pháo đài và thuật ngữ.", "/images/art/gioi-thieu-9-tinh-nang-poster.webp"],
    "dai-chien": ["Tam Hệ Tranh Bá · Đại Chiến Vũ Trụ", "Chín anh hùng của ba hệ giao chiến và hợp chiêu mở ra hố đen trên bầu trời Vương Thành.", "/images/art/dai-chien-poster.webp?v=f778d3a9"],
  };
  const [title, description, image] = meta[filmId];
  return {
    title, description,
    openGraph: {
      title, description,
      images: [{ url: image, alt: title }],
    },
  };
}

export default async function DaiChienPage({ searchParams }: Props) {
  const filmId = resolveFilm((await searchParams).phim);
  return <DaiChienClient adventure={filmId === "co-thu"} initialFilm={filmId} />;
}
