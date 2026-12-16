import type { Metadata } from "next";
import LineupBoard from "@/components/lineups/LineupBoard";
import { connection } from "next/server";

export const metadata: Metadata = {
  title: "Lập đội Top Heroes",
  description: "Xếp sáu Anh Hùng theo ba hàng trước, giữa và sau. Thử đội hình Liên Minh, Thiên Nhiên và Bộ Tộc, đổi vị trí và chia sẻ đội của bạn.",
};

export default async function LineupsPage() {
  await connection();
  return <LineupBoard />;
}
