import type { Metadata } from "next";
import { ALL_HEROES, LEAGUE_HEROES, NATURE_HEROES, HORDE_HEROES } from "@/data/heroes";
import HeroShowcase from "@/components/heroes/HeroShowcase";

export const metadata: Metadata = {
  title: "Anh Hùng Theo Hệ — Liên Minh, Thiên Nhiên, Bộ Tộc",
  description:
    `Khám phá ${ALL_HEROES.length} Anh Hùng thuộc Liên Minh (${LEAGUE_HEROES.length}), Thiên Nhiên (${NATURE_HEROES.length}) và Bộ Tộc (${HORDE_HEROES.length}). Xem tạo hình, kỹ năng, skin, Linh Thể và Trang Bị Độc Quyền.`,
};

export default async function HeroesPage({ searchParams }: { searchParams: Promise<{hero?: string}> }) {
  const { hero } = await searchParams;
  return <HeroShowcase key={hero} initialHero={hero} />;
}
