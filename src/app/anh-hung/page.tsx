import type { Metadata } from "next";
import HeroShowcase from "@/components/heroes/HeroShowcase";

export const metadata: Metadata = {
  title: "Anh Hùng Theo Hệ — Liên Minh, Thiên Nhiên, Bộ Tộc",
  description:
    "Thư viện 33 Anh Hùng theo 3 hệ Liên Minh (10 Anh Hùng), Thiên Nhiên (11 Anh Hùng) và Bộ Tộc (12 Anh Hùng) kèm mô hình Chibi, vai trò, vị trí hàng trước, giữa, sau, bộ kỹ năng, skin, Linh Thể và Trang Bị Độc Quyền.",
};

export default async function HeroesPage({ searchParams }: { searchParams: Promise<{hero?: string}> }) {
  const { hero } = await searchParams;
  return <HeroShowcase key={hero} initialHero={hero} />;
}
