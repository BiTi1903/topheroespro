import type { Metadata } from "next";

import DaiChienClient from "./DaiChienClient";

export const metadata: Metadata = {
  title: "Tam Hệ Tranh Bá: Đại Chiến Vương Thành",
  description:
    "Xem bốn trận đấu tay đôi và màn hỗn chiến Tam Hệ trong phim 90 giây ở 1080p 60fps. Một hiểm họa từ vũ trụ bất ngờ xuất hiện trên bầu trời Vương Thành.",
  openGraph: {
    title: "Tam Hệ Tranh Bá: Đại Chiến Vương Thành | Top Heroes",
    description:
      "Thẩm Phán, Hoàng Tử Sa Mạc, Du Sĩ, Hào Sĩ, Phong Hành Giả, Phù Thủy, Na Tra, Pháp Sư Lửa và Tu Nữ tung tuyệt kỹ trong 4 trận 1-1 và trận hỗn chiến.",
    images: [
      {
        url: "/images/art/dai-chien-poster.webp",
        width: 1920,
        height: 1080,
        alt: "Tam Hệ Tranh Bá: Đại Chiến Vương Thành",
      },
    ],
  },
};

export default function DaiChienPage() {
  return <DaiChienClient />;
}
