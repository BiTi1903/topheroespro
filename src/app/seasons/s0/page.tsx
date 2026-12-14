import type { Metadata } from "next";
import SeasonDetailView from "@/components/seasons/SeasonDetailView";
import { ROYAL_CITY } from "@/data/seasons";

export const metadata: Metadata = {
  title: "Mùa S0 · Vương Thành",
  description: "Nhận biết Vương Thành trên bản đồ Thế Giới, chuẩn bị đội hình và khám phá các công trình trong Top Heroes.",
};

export default function SeasonS0Page() {
  return <SeasonDetailView season={ROYAL_CITY} />;
}
