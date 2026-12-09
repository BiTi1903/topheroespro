import type { Metadata } from "next";
import CastleCalculator from "./CastleCalculator";

export const metadata: Metadata = {
  title: "Nâng Cấp Pháo Đài & Quang Huy (21–55)",
  description: "Tính tổng Gỗ, Đá, Ruby, Tinh Chất Rồng và công trình cần nâng trước từ Pháo Đài 21 đến Quang Huy 55.",
};

export default function CastlePage() {
  return <CastleCalculator />;
}
