import type { Metadata } from "next";
import SeasonDetailView from "@/components/seasons/SeasonDetailView";
import { getSeasonById } from "@/data/seasons";

export const metadata: Metadata = {
  title: "Mùa S3: Trận Chiến Chạng Vạng",
  description: "Cẩm nang chi tiết Mùa S3: Trận Chiến Chạng Vạng, Pháo Đài Quang Huy và Thức Tỉnh Linh Thể trong Top Heroes.",
};

export default function SeasonS3Page() {
  return <SeasonDetailView season={getSeasonById("s3")} />;
}
