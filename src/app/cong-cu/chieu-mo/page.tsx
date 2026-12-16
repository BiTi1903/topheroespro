import type { Metadata } from "next";
import Recruitment from "./Recruitment";

export const metadata: Metadata = {
  title: "Chiêu Mộ Anh Hùng",
  description:
    "Thử chiêu mộ Anh Hùng cấp 20 và xem tỷ lệ nhận từng Anh Hùng Huyền Thoại, Sử Thi, Hiếm và đạo cụ trong Top Heroes.",
};

export default function RecruitmentPage() {
  return <Recruitment />;
}
