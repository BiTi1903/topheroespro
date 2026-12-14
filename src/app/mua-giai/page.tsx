import type { Metadata } from "next";
import SeasonsHub from "@/components/seasons/SeasonsHub";

export const metadata: Metadata = {
  title: "Mùa Giải S0 – S5 · Biên Niên Sử Top Heroes",
  description:
    "Khám phá sáu mùa giải Top Heroes từ S0 Vương Thành đến S5 Vân Hải. Xem thêm các mùa S1 Hắc Ảnh Đại Cổ Thụ, S2 Tro Tàn Từ Hỏa Đông, S3 Trận Chiến Chạng Vạng và S4 Bão Tố Hải Triều.",
};

export default function SeasonsPage() {
  return <SeasonsHub />;
}
