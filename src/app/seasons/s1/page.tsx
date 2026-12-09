import type { Metadata } from "next";
import SeasonDetailView from "@/components/seasons/SeasonDetailView";
import { getSeasonById } from "@/data/seasons";

export const metadata: Metadata = {
  title: "Mùa S1: Hắc Ảnh Đại Cổ Thụ",
  description: "Cẩm nang và mốc mở khóa Mùa S1: Hắc Ảnh Đại Cổ Thụ trong Top Heroes.",
};

export default function SeasonS1Page() {
  return <SeasonDetailView season={getSeasonById("s1")} />;
}
