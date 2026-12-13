import type { Metadata } from "next";
import HeroShowcase from "@/components/heroes/HeroShowcase";

export const metadata: Metadata = {
  title: "Anh Hùng Theo Hệ — Liên Minh, Thiên Nhiên, Bộ Tộc",
  description:
    "Thư viện đầy đủ 32 Anh Hùng theo 3 hệ Liên Minh (9 tướng), Thiên Nhiên (11 tướng) và Bộ Tộc (12 tướng) kèm mô hình Chibi, vai trò, vị trí hàng trước/sau, bộ kỹ năng, Linh Thể và Trang Bị Độc Quyền.",
};

export default async function HeroesPage({ searchParams }: { searchParams: Promise<{hero?: string}> }) {
  const { hero } = await searchParams;
  return <HeroShowcase key={hero} initialHero={hero} />;
}
