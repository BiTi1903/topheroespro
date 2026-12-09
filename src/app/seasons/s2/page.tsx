import type { Metadata } from "next";
import SeasonDetailView from "@/components/seasons/SeasonDetailView";
import { getSeasonById } from "@/data/seasons";

export const metadata: Metadata = {
  title: "Mùa S2: Tro Tàn Từ Hỏa Đông",
  description: "Mốc mở khóa Mùa S2: Tro Tàn Từ Hỏa Đông — ô Trang Bị Lãnh Chúa thứ 7 (tuần 3) và Sách Thánh (tuần 4).",
};

export default function SeasonS2Page() {
  return <SeasonDetailView season={getSeasonById("s2")} />;
}
