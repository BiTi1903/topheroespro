import type { Metadata } from "next";
import { connection } from "next/server";
import AdventureAtlas from "./AdventureAtlas";

export const metadata: Metadata = {
  title: "Bản đồ Mạo Hiểm Top Heroes",
  description: "Tra cứu vùng đất, cổng dịch chuyển và thưởng khám phá của Mạo Hiểm Tân Thủ (Thường, Khó) và các mùa S1 – S4.",
};

export default async function AdventurePage() {
  await connection();
  return <AdventureAtlas/>;
}
