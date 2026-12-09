import type { Metadata } from "next";
import SeasonDetailView from "@/components/seasons/SeasonDetailView";
import { getSeasonById } from "@/data/seasons";

export const metadata: Metadata = {
  title: "Mùa S4: Bão Tố Hải Triều",
  description: "Thông tin Mùa S4: Bão Tố Hải Triều — chiến trường đại dương, Quân Trang, Bí Bảo và Đột Phá 5★ Thần Thoại.",
};

export default function SeasonS4Page() {
  return <SeasonDetailView season={getSeasonById("s4")} />;
}
