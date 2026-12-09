import type { Metadata } from "next";
import SeasonDetailView from "@/components/seasons/SeasonDetailView";
import { getSeasonById } from "@/data/seasons";

export const metadata: Metadata = {
  title: "Mùa S5: Du Hành Vân Hải",
  description: "Thông tin Mùa S5: Du Hành Vân Hải — chiến dịch biển mây và Trang Bị Lãnh Chúa Thần Thoại Bậc 4.",
};

export default function SeasonS5Page() {
  return <SeasonDetailView season={getSeasonById("s5")} />;
}
