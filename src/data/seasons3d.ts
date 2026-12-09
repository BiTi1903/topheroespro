import { SEASONS_DATA, type SeasonId } from "@/data/seasons";

export type StationType = "guide" | "gallery" | "details";

export interface StationGalleryItem {
  src: string;
  captionVi: string;
  captionEn: string;
}

export interface SeasonStationMeta {
  type: StationType;
  t: number; // Position along journey spline [0..1]
  labelVi: string;
  labelEn: string;
  landmarkVi: string;
  landmarkEn: string;
  segmentVi: string;
  segmentEn: string;
}

export interface SeasonWorldContent {
  id: SeasonId;
  code: "S1" | "S2" | "S3" | "S4" | "S5";
  href: string;
  nameVi: string;
  nameEn: string;
  shortDescVi: string;
  shortDescEn: string;
  roadIntroVi: string;
  roadIntroEn: string;
  guideDocId?: string;
  guideNoteVi?: string;
  guideNoteEn?: string;
  gallery: StationGalleryItem[];
  stations: SeasonStationMeta[];
}

export const DEFAULT_STATIONS: Record<SeasonId, SeasonStationMeta[]> = {
  s1: [
    {
      type: "guide",
      t: 0.14,
      labelVi: "Cẩm nang mùa",
      labelEn: "Season Guide",
      landmarkVi: "Sổ bản đồ dưới mái che trại nghỉ",
      landmarkEn: "Open map book at the desert rest camp",
      segmentVi: "Đầu đường · Cồn cát",
      segmentEn: "Start · Desert Dunes",
    },
    {
      type: "gallery",
      t: 0.50,
      labelVi: "Hình ảnh mùa",
      labelEn: "Season Gallery",
      landmarkVi: "Khung tranh bên phế tích & cổ thụ khô",
      landmarkEn: "Framed gallery beside ruins & dry tree",
      segmentVi: "Giữa đường · Sống cát",
      segmentEn: "Midway · Dune Ridge",
    },
    {
      type: "details",
      t: 0.86,
      labelVi: "Chi tiết mùa",
      labelEn: "Season Details",
      landmarkVi: "Bia đá & huy hiệu trước cổng thành",
      landmarkEn: "Carved stele before the citadel gate",
      segmentVi: "Cuối đường · Trước cổng thành",
      segmentEn: "Finale · Citadel Gate",
    },
  ],
  s2: [
    {
      type: "guide",
      t: 0.15,
      labelVi: "Cẩm nang mùa",
      labelEn: "Season Guide",
      landmarkVi: "Trạm lửa trại đầu khe băng",
      landmarkEn: "Hearth camp at the ice gorge",
      segmentVi: "Đầu đường · Khe băng",
      segmentEn: "Start · Ice Gorge",
    },
    {
      type: "gallery",
      t: 0.50,
      labelVi: "Hình ảnh mùa",
      labelEn: "Season Gallery",
      landmarkVi: "Khung tranh bên cầu tuyết",
      landmarkEn: "Gallery frame by the snow bridge",
      segmentVi: "Giữa đường · Cầu tuyết",
      segmentEn: "Midway · Snow Bridge",
    },
    {
      type: "details",
      t: 0.86,
      labelVi: "Chi tiết mùa",
      labelEn: "Season Details",
      landmarkVi: "Bia băng trước cổng pháo đài",
      landmarkEn: "Ice stele before the fortress",
      segmentVi: "Cuối đường · Pháo đài băng",
      segmentEn: "Finale · Ice Fortress",
    },
  ],
  s3: [
    {
      type: "guide",
      t: 0.15,
      labelVi: "Cẩm nang mùa",
      labelEn: "Season Guide",
      landmarkVi: "Bàn chiến thuật dưới ánh đuốc",
      landmarkEn: "Tactical table under torchlight",
      segmentVi: "Đầu đường · Đường đá chạng vạng",
      segmentEn: "Start · Twilight Road",
    },
    {
      type: "gallery",
      t: 0.50,
      labelVi: "Hình ảnh mùa",
      labelEn: "Season Gallery",
      landmarkVi: "Khung tranh bên tháp đuốc",
      landmarkEn: "Gallery frame by torch ruins",
      segmentVi: "Giữa đường · Dốc đuốc sáng",
      segmentEn: "Midway · Torch Ridge",
    },
    {
      type: "details",
      t: 0.86,
      labelVi: "Chi tiết mùa",
      labelEn: "Season Details",
      landmarkVi: "Bia chiến dịch trước cổng thành",
      landmarkEn: "Campaign stele before the gate",
      segmentVi: "Cuối đường · Thành Chạng Vạng",
      segmentEn: "Finale · Twilight Citadel",
    },
  ],
  s4: [
    {
      type: "guide",
      t: 0.15,
      labelVi: "Cẩm nang mùa",
      labelEn: "Season Guide",
      landmarkVi: "Trạm hải đồ đầu đê biển",
      landmarkEn: "Chart desk at the seawall",
      segmentVi: "Đầu đường · Đê chắn sóng",
      segmentEn: "Start · Seawall",
    },
    {
      type: "gallery",
      t: 0.50,
      labelVi: "Hình ảnh mùa",
      labelEn: "Season Gallery",
      landmarkVi: "Khung tranh bên cầu cảng",
      landmarkEn: "Gallery frame at the pier",
      segmentVi: "Giữa đường · Cầu cảng",
      segmentEn: "Midway · Harbor Pier",
    },
    {
      type: "details",
      t: 0.86,
      labelVi: "Chi tiết mùa",
      labelEn: "Season Details",
      landmarkVi: "Bia đá cảng trước cổng thành",
      landmarkEn: "Harbor stele before the gate",
      segmentVi: "Cuối đường · Pháo đài biển",
      segmentEn: "Finale · Coastal Fortress",
    },
  ],
  s5: [
    {
      type: "guide",
      t: 0.15,
      labelVi: "Cẩm nang mùa",
      labelEn: "Season Guide",
      landmarkVi: "Bàn tinh đồ trên đảo khởi hành",
      landmarkEn: "Star chart on the launch isle",
      segmentVi: "Đầu đường · Đảo mây",
      segmentEn: "Start · Cloud Isle",
    },
    {
      type: "gallery",
      t: 0.50,
      labelVi: "Hình ảnh mùa",
      labelEn: "Season Gallery",
      landmarkVi: "Khung tranh giữa cầu đá trên mây",
      landmarkEn: "Gallery frame on the sky bridge",
      segmentVi: "Giữa đường · Cầu đá Vân Hải",
      segmentEn: "Midway · Cloud Bridge",
    },
    {
      type: "details",
      t: 0.86,
      labelVi: "Chi tiết mùa",
      labelEn: "Season Details",
      landmarkVi: "Bia bình minh trước cổng thành nổi",
      landmarkEn: "Dawn stele before the sky citadel",
      segmentVi: "Cuối đường · Thành Vân Hải",
      segmentEn: "Finale · Cloud Citadel",
    },
  ],
};

export const SEASON_GALLERIES: Record<SeasonId, StationGalleryItem[]> = {
  s1: [
    {
      src: "/images/seasons/s1-castle-ref.png",
      captionVi: "Ảnh tham chiếu Thánh Thành S1 trong game Top Heroes",
      captionEn: "In-game S1 Citadel reference screenshot",
    },
    {
      src: "/images/seasons/s1.webp",
      captionVi: "Bối cảnh Mùa S1: Hắc Ảnh Đại Cổ Thụ",
      captionEn: "Season 1 artwork: Shadow of the World Tree",
    },
    {
      src: "/images/art/hero-adventure.png",
      captionVi: "Hành trình khám phá vùng đất khởi đầu Top Heroes",
      captionEn: "Opening adventure across Top Heroes",
    },
  ],
  s2: [
    {
      src: "/images/seasons/s2.webp",
      captionVi: "Bối cảnh Mùa S2: Tro Tàn Từ Hỏa Đông",
      captionEn: "Season 2 artwork: Ashes of Winter Fire",
    },
    {
      src: "/images/trangbilanhchua/trangbiso7.jpg",
      captionVi: "Mở khóa ô Trang Bị Lãnh Chúa thứ 7 (Tuần 3 Mùa S2)",
      captionEn: "7th Lord Gear slot unlock (S2 Week 3)",
    },
    {
      src: "/images/trangbilanhchua/dieukiensacht1.png",
      captionVi: "Điều kiện mở Sách Thánh (Tuần 4 Mùa S2)",
      captionEn: "Sacred Codex unlock requirement (S2 Week 4)",
    },
  ],
  s3: [
    {
      src: "/images/seasons/s3.webp",
      captionVi: "Bối cảnh Mùa S3: Trận Chiến Chạng Vạng",
      captionEn: "Season 3 artwork: Twilight Battle",
    },
    {
      src: "/images/s3/tongquans3.jpg",
      captionVi: "Tổng quan chiến dịch Mùa S3",
      captionEn: "Season 3 campaign overview",
    },
    {
      src: "/images/s3/thanhphochangvang.webp",
      captionVi: "Thành phố Chạng Vạng trong Mùa S3",
      captionEn: "Twilight City in Season 3",
    },
    {
      src: "/images/s3/cuahangs3.png",
      captionVi: "Cửa hàng sự kiện Mùa S3",
      captionEn: "Season 3 event shop",
    },
  ],
  s4: [
    {
      src: "/images/seasons/s4.webp",
      captionVi: "Bối cảnh Mùa S4: Bão Tố Hải Triều",
      captionEn: "Season 4 artwork: Tempest of the Tides",
    },
  ],
  s5: [
    {
      src: "/images/seasons/s5.webp",
      captionVi: "Bối cảnh Mùa S5: Du Hành Vân Hải",
      captionEn: "Season 5 artwork: Voyage of the Cloud Sea",
    },
  ],
};

export function getSeasonWorldContent(id: SeasonId): SeasonWorldContent {
  const base = SEASONS_DATA.find((s) => s.id === id) ?? SEASONS_DATA[0];
  return {
    id: base.id,
    code: base.code,
    href: base.href,
    nameVi: base.nameVi,
    nameEn: base.nameEn,
    shortDescVi: base.sceneCaptionVi,
    shortDescEn: base.sceneCaptionEn,
    roadIntroVi: base.summaryVi,
    roadIntroEn: base.summaryEn,
    guideDocId: base.guideDocId,
    gallery: SEASON_GALLERIES[id] ?? [],
    stations: DEFAULT_STATIONS[id],
  };
}
