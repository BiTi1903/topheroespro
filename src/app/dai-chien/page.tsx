import type { Metadata } from "next";
import DaiChienClient from "./DaiChienClient";

type Props = { searchParams: Promise<{ phim?: string }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const adventure = (await searchParams).phim === "co-thu";
  const title = adventure ? "Trái Tim Cổ Thụ" : "Tam Hệ Tranh Bá · Đại Chiến Vương Thành";
  const description = adventure
    ? "Theo đốm sáng vượt cổng không gian vào sa mạc S1 trong phim Mạo Hiểm 3D của Top Heroes."
    : "Chín anh hùng của ba hệ giao chiến và hợp chiêu mở ra hố đen trên bầu trời Vương Thành.";
  return {
    title, description,
    openGraph: {
      title, description,
      images: [{ url: adventure ? "/images/art/co-thu.webp" : "/images/art/dai-chien-poster.webp?v=f778d3a9", alt: title }],
    },
  };
}

export default async function DaiChienPage({ searchParams }: Props) {
  return <DaiChienClient adventure={(await searchParams).phim === "co-thu"} />;
}
