import type { Metadata } from "next";
import { SITE } from "@/data/site";
import DaiChienClient from "./DaiChienClient";
import { builtInIds, type BuiltInId } from "@/components/home/homeFields";

type Props = { searchParams: Promise<{ phim?: string }> };

function resolveFilm(phim?: string): BuiltInId {
  return builtInIds.find(id => id === phim) ?? "dai-chien";
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { phim } = await searchParams;
  if (typeof phim === "string" && phim.startsWith("video-")) return { title: "Rạp phim" };
  const filmId = resolveFilm(phim);
  const meta: Record<BuiltInId, [title: string, description: string, image: string]> = {
    "cam-nang-pro": [`${SITE.short} · 10 Tính Năng`, `Khám phá 10 tính năng của ${SITE.name} trong 65 giây. Xem Pháp Sư Lửa đấu Na Tra, mô phỏng mở rương và chiêu mộ, lập đội, so sánh chi phí ước tính cho VIP 8 và VIP 18 rồi nâng cấp pháo đài.`, "/images/art/cam-nang-topheroes-pro-poster.webp?v=bd9bc485"],
    "den-hien-nha": ["Đèn Hiên Nhà", "Phim chibi 3D dài một phút với Pháp Sư Lửa, Thẩm Phán và Nhà Chiêm Tinh. Ba người bạn tìm cách gửi một đốm lửa về nhà.", "/images/art/den-hien-nha.webp?v=lantern30"],
    "co-thu": ["Trái Tim Cổ Thụ", "Phim 4K 60 fps dài một phút. Ba Anh Hùng vượt thung lũng, đánh bầy sói và hạ gã khổng lồ để mang trái tim pha lê về Vương Thành.", "/images/art/co-thu.webp?v=impact60"],
    "coming-soon": ["Cẩm Nang · Coming Soon", "Video teaser demo Cẩm Nang: Mở Rương, Lập Đội 6 ô, Skin Anh Hùng Hào Sĩ, Skin Pháo Đài, Linh Thể Ngọc Long, Trang Bị Độc Quyền, Thuật Ngữ, Chiêu Mộ & Nâng Pháo Đài.", "/images/art/cam-nang-demo-coming-soon-poster.webp"],
    "gioi-thieu": [`Giới Thiệu Web ${SITE.name} · Demo Tính Năng`, "Video Full HD quay trực tiếp trên web: mở 100 Rương Vàng nổ hũ 9999 Kim Cương, sắp xếp đội hình, tính tiền đã nạp, xem skin anh hùng và Linh Thể.", "/images/art/gioi-thieu-web-poster.webp"],
    "tinh-nang": [`${SITE.short} · 9 Tính Năng`, "Trailer Cẩm Nang quay trên web thật: mở rương, chiêu mộ, đội hình, skin Hào Sĩ, Linh Thể, trang bị độc quyền, skin pháo đài, nâng pháo đài và thuật ngữ.", "/images/art/gioi-thieu-9-tinh-nang-poster.webp"],
    "dai-chien": ["Tam Hệ Tranh Bá · Đại Chiến Vũ Trụ", "Chín anh hùng của ba hệ giao chiến và hợp chiêu mở ra hố đen trên bầu trời Vương Thành.", "/images/art/dai-chien-poster.webp?v=f778d3a9"],
  };
  const [title, description, image] = meta[filmId];
  return {
    title: title.includes(SITE.name) ? { absolute: title } : title, description,
    openGraph: {
      title, description,
      images: [{ url: image, alt: title }],
    },
  };
}

export default async function DaiChienPage({ searchParams }: Props) {
  const { phim } = await searchParams;
  return <DaiChienClient initialFilm={typeof phim === "string" ? phim : "dai-chien"} />;
}
