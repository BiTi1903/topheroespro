import type { Metadata } from "next";
import DaiChienClient from "./DaiChienClient";
import type { FilmId } from "@/components/home/BattleCinema";

type Props = { searchParams: Promise<{ phim?: string }> };

function resolveFilm(phim?: string): FilmId {
  if (phim === "co-thu") return "co-thu";
  if (phim === "gioi-thieu") return "gioi-thieu";
  return "dai-chien";
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const filmId = resolveFilm((await searchParams).phim);
  const title =
    filmId === "co-thu"
      ? "Trái Tim Cổ Thụ"
      : filmId === "gioi-thieu"
        ? "Giới Thiệu Web Top Heroes Pro · Demo Tính Năng"
        : "Tam Hệ Tranh Bá · Đại Chiến Vũ Trụ";
  const description =
    filmId === "co-thu"
      ? "Phim 4K 60 fps dài một phút. Ba Anh Hùng vượt thung lũng, đánh bầy sói và hạ gã khổng lồ để mang trái tim pha lê về Vương Thành."
      : filmId === "gioi-thieu"
        ? "Video demo Full HD giới thiệu các tính năng nổi bật trên web: Mở 100 Rương Vàng nổ hũ 9999 Kim Cương, Sắp Xếp Đội Hình 6 ô, Xem Skin Pháo Đài & Anh Hùng 3D."
        : "Chín anh hùng của ba hệ giao chiến và hợp chiêu mở ra hố đen trên bầu trời Vương Thành.";
  const image =
    filmId === "co-thu"
      ? "/images/art/co-thu.webp?v=impact60"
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
