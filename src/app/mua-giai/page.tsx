import type { Metadata } from "next";
import SeasonsHub from "@/components/seasons/SeasonsHub";

export const metadata: Metadata = {
  title: "Mùa Giải S1 – S5 · Biên Niên Sử Top Heroes",
  description:
    "Khám phá năm mùa giải Top Heroes với năm vùng đất riêng biệt: S1 Hắc Ảnh Đại Cổ Thụ, S2 Tro Tàn Từ Hỏa Đông, S3 Trận Chiến Chạng Vạng, S4 Bão Tố Hải Triều, S5 Du Hành Vân Hải.",
};

export default function SeasonsPage() {
  return <SeasonsHub />;
}
