import type { Metadata } from "next";
import { connection } from "next/server";
import SkinGallery from "./SkinGallery";

export const metadata: Metadata = {
  title: "Skin Pháo Đài",
  description: "Khám phá ngoại trang Pháo Đài Top Heroes, so sánh thuộc tính sở hữu và thuộc tính khi dùng từng skin.",
};

export default async function SkinsPage() {
  await connection();
  return <SkinGallery />;
}
