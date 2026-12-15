import type { Metadata } from "next";
import AdventureAtlas from "./AdventureAtlas";

export const metadata: Metadata = {
  title: "Bản đồ Mạo Hiểm Top Heroes",
  description: "Tra cứu vùng đất, cổng dịch chuyển và thưởng khám phá của Mạo Hiểm Thường, Khó và các mùa S1 – S4.",
};

export default function AdventurePage() {
  return <AdventureAtlas/>;
}
