import type { Metadata } from "next";

import DaiChienClient from "./DaiChienClient";

export const metadata: Metadata = {
  title: "Tam Hệ Tranh Bá: Đại Chiến Vương Thành",
  description:
    "Video đại chiến Tam Hệ Full HD 1080p quy tụ 33 Anh Hùng Liên Minh, Thiên Nhiên, Bộ Tộc cùng 6 Skin Pháo Đài, Skin Thức Tỉnh và 10 Trang Bị Độc Quyền.",
  openGraph: {
    title: "Tam Hệ Tranh Bá: Đại Chiến Vương Thành | Top Heroes",
    description:
      "Cuộc tổng giao tranh 3 hệ với đầy đủ Choáng, Đóng Băng, Câm Lặng, Mê Hoặc, Hút Máu, Hồi Máu, Tử Trận và Hồi Sinh.",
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
