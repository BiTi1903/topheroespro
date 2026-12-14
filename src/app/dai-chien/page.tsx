import type { Metadata } from "next";

import DaiChienClient from "./DaiChienClient";

export const metadata: Metadata = {
  title: "Tam Hệ Tranh Bá: Đại Chiến Vương Thành",
  description:
    "Xem bốn trận đấu tay đôi và màn hỗn chiến Tam Hệ trong phim 82 giây ở 1440p 60fps. Sau khi Tu Nữ hồi máu, cả ba hệ hợp chiêu làm nứt vỡ không gian và mở ra hố đen.",
  openGraph: {
    title: "Tam Hệ Tranh Bá: Đại Chiến Vương Thành | Top Heroes",
    description:
      "Thẩm Phán, Hoàng Tử Sa Mạc, Du Sĩ, Hào Sĩ, Phong Hành Giả, Phù Thủy, Na Tra, Pháp Sư Lửa và Tu Nữ tung tuyệt kỹ trong 4 trận 1-1 và trận hỗn chiến.",
    images: [
      {
        url: "/images/art/dai-chien-poster.webp?v=f778d3a9",
        width: 2560,
        height: 1440,
        alt: "Tam Hệ Tranh Bá: Đại Chiến Vương Thành",
      },
    ],
  },
};

export default function DaiChienPage() {
  return <DaiChienClient />;
}
