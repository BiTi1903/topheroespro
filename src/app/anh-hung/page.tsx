import type { Metadata } from "next";
import HeroShowcase from "@/components/heroes/HeroShowcase";

export const metadata: Metadata = {
  title: "Anh Hùng Theo Hệ — Liên Minh, Bộ Tộc, Thiên Nhiên",
  description:
    "Giới thiệu chi tiết các Anh Hùng hệ Liên Minh (Thánh Đồ, Công Chúa Tường Vy, Tu Nữ, Thi Nhân, Thẩm Phán, Giám Mục, Chiêm Tinh, Người Giữ Bí Mật, Thợ Phép) kèm mô hình Chibi, vai trò, vị trí và kỹ năng.",
};

export default function HeroesPage() {
  return <HeroShowcase />;
}
