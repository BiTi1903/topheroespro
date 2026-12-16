import type { Metadata } from "next";
import { connection } from "next/server";
import SkinGallery from "../skin-phao-dai/SkinGallery";

export const metadata: Metadata = {
  title: "Skin Anh Hùng",
  description: "Bộ sưu tập skin anh hùng Top Heroes. Chọn Anh Hùng, tìm trang phục và xem thuộc tính thu thập của từng mẫu.",
};

export default async function HeroSkinsPage() {
  await connection();
  return <SkinGallery heroes />;
}
