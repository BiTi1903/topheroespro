import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import CastleCalculator from "./CastleCalculator";

export const metadata: Metadata = { title: "Nâng cấp Lâu đài" };

export default function CastlePage() {
  return (
    <>
      <PageHeader
        emoji="🏰"
        title="Nâng cấp Lâu đài"
        subtitle="Chọn cấp hiện tại và cấp muốn lên để xem tổng tài nguyên, kèm công trình cần nâng trước."
      />
      <CastleCalculator />
    </>
  );
}
