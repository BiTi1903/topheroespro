import type { Metadata } from "next";
import CastleCalculator from "./CastleCalculator";

export const metadata: Metadata = {
  title: "Castle & Brilliance Upgrade — Nâng cấp Lâu đài",
  description: "Calculate Wood, Stone, Ruby, Dragon Essence and prerequisite buildings for Castle 21 to 55.",
};

export default function CastlePage() {
  return <CastleCalculator />;
}
