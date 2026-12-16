import type { Metadata } from "next";
import DaiChienClient from "./DaiChienClient";
import type { FilmId } from "@/components/home/BattleCinema";

type Props = { searchParams: Promise<{ phim?: string }> };

function resolveFilm(phim?: string): FilmId {
  if (phim === "co-thu") return "co-thu";
  if (phim === "coming-soon") return "coming-soon";
  if (phim === "gioi-thieu") return "gioi-thieu";
  return "dai-chien";
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const filmId = resolveFilm((await searchParams).phim);
  const title =
    filmId === "co-thu"
      ? "Trái Tim Cổ Thụ"
      : filmId === "coming-soon"
        ? "Cẩm Nang · Coming Soon"
        : filmId === "gioi-thieu"
          ? "Giới Thiệu Web Top Heroes Pro · Demo Tính Năng"
          : "Tam Hệ Tranh Bá · Đại Chiến Vũ Trụ";
  const description =
    filmId === "co-thu"
      ? "Phim 4K 60 fps dài một phút. Ba Anh Hùng vượt thung lũng, đánh bầy sói và hạ gã khổng lồ để mang trái tim pha lê về Vương Thành."
      : filmId === "coming-soon"
        ? "Video teaser demo Cẩm Nang: Mở Rương, Lập Đội 6 ô, Skin Anh Hùng Hào Sĩ, Skin Pháo Đài, Linh Thể Ngọc Long, Trang Bị Độc Quyền, Thuật Ngữ, Chiêu Mộ & Nâng Pháo Đài."
        : filmId === "gioi-thieu"
          ? "Video Full HD quay trực tiếp trên web: mở 100 Rương Vàng nổ hũ 9999 Kim Cương, sắp xếp đội hình, tính tiền đã nạp, xem skin anh hùng và Linh Thể."
          : "Chín anh hùng của ba hệ giao chiến và hợp chiêu mở ra hố đen trên bầu trời Vương Thành.";
  const image =
    filmId === "co-thu"
      ? "/images/art/co-thu.webp?v=impact60"
      : filmId === "coming-soon"
        ? "/images/art/cam-nang-demo-coming-soon-poster.webp"
        : filmId === "gioi-thieu"
          ? "/images/art/gioi-thieu-web-poster.webp"
          : "/images/art/dai-chien-poster.webp?v=f778d3a9";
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
