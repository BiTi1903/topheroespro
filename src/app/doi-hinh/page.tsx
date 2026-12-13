import type { Metadata } from "next";
import PageHeader, { PAGE_ART } from "@/components/ui/PageHeader";
import LineupBoard from "@/components/lineups/LineupBoard";

export const metadata: Metadata = {
  title: "Đội Hình Ra Trận Gợi Ý",
  description:
    "Các đội hình Top Heroes gợi ý cho tân thủ và cuối game theo hệ Liên Minh, Thiên Nhiên, Bộ Tộc: 2 tướng hàng trước, 4 tướng hàng sau, kèm mẹo dùng.",
};

export default async function LineupsPage({ searchParams }: { searchParams: Promise<{team?: string}> }) {
  const { team } = await searchParams;
  return (
    <>
      <PageHeader
        image={PAGE_ART.company}
        eyebrow="Đội hình ra trận"
        title="Đội Hình Gợi Ý"
        subtitle="Chọn một đội hình để xem cách xếp 6 tướng vào hàng trước và hàng sau, liên kết hệ và mẹo dùng."
      />
      <LineupBoard key={team} initialTeam={team} />
    </>
  );
}
