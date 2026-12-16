import type { Metadata } from "next";
import DaiChienClient from "./DaiChienClient";

type Props = { searchParams: Promise<{ phim?: string }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const adventure = (await searchParams).phim === "co-thu";
  const title = adventure ? "Trái Tim Cổ Thụ" : "Tam Hệ Tranh Bá · Đại Chiến Vũ Trụ";
  const description = adventure
    ? "Phim 4K 60 fps dài một phút. Ba Anh Hùng vượt thung lũng, đánh bầy sói và hạ gã khổng lồ để mang trái tim pha lê về Vương Thành."
    : "Chín anh hùng của ba hệ giao chiến và hợp chiêu mở ra hố đen trên bầu trời Vương Thành.";
  return {
    title, description,
    openGraph: {
      title, description,
      images: [{ url: adventure ? "/images/art/co-thu.webp?v=legends60" : "/images/art/dai-chien-poster.webp?v=f778d3a9", alt: title }],
    },
  };
}

export default async function DaiChienPage({ searchParams }: Props) {
  return <DaiChienClient adventure={(await searchParams).phim === "co-thu"} />;
}
