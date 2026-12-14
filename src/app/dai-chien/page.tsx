import type { Metadata } from "next";

import DaiChienClient from "./DaiChienClient";

export const metadata: Metadata = {
  title: "Tam Hệ Tranh Bá: Đại Chiến Vương Thành",
  description:
    "Video đại chiến Tam Hệ 1080p 60fps có nhạc nền và âm thanh skill: 9 Anh Hùng Liên Minh, Bộ Tộc, Thiên Nhiên đấu 4 trận tướng đấu tướng rồi hỗn chiến với hợp chiêu Tam Hệ.",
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
