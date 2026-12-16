import { boardOf } from "@/data/rankings";
import Rankings from "./Rankings";

export const metadata = {
  title: "Ảnh Pháo Đài và Bảng Xếp Hạng",
  description: "Chia sẻ hình ảnh pháo đài, chấm điểm và xem những pháo đài, đội hình được cộng đồng Top Heroes yêu thích.",
};

export default async function RankingsPage({ searchParams }: { searchParams: Promise<{ muc?: string; dang?: string }> }) {
  const { muc, dang } = await searchParams;
  const board = boardOf(muc);
  return <Rankings key={board} board={board} startUpload={board === "latest" && dang === "1"}/>;
}
