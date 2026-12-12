// Đội hình ra trận gợi ý — 6 tướng, 2 hàng: 2 tướng hàng trước (chịu đòn), 4 tướng hàng sau.
// Chỉnh sửa tự do: đổi id tướng trong front/back, nội dung mô tả và mẹo.
import { ALL_HEROES, type HeroFactionId, type HeroProfile } from "./heroes";

export interface Lineup {
  id: string;
  name: string;
  /** Giai đoạn phù hợp */
  stage: "Cuối game" | "Giữa game" | "Tân thủ";
  faction: HeroFactionId | "mixed";
  /** 2 tướng hàng trước, từ trái sang phải */
  front: string[];
  /** 4 tướng hàng sau */
  back: string[];
  summary: string;
  tips: string[];
}

export const LINEUPS: Lineup[] = [
  {
    id: "lien-minh-thanh-quang",
    name: "Thánh Quang Liên Minh",
    stage: "Cuối game",
    faction: "league",
    front: ["cong-chua-tuong-vy", "tham-phan"],
    back: ["thanh-do", "giam-muc", "tho-phep", "tu-nu"],
    summary:
      "Bộ ba Công Chúa Tường Vy – Thánh Đồ – Giám Mục kích hoạt liên kết Liên Minh, Thợ Phép đẩy tốc độ và Tu Nữ giữ máu cho hàng trước.",
    tips: [
      "Ưu tiên Thánh Đồ lên sao trước, buff công cả đội.",
      "Thẩm Phán có thể đổi bằng Người Giữ Bí Mật khi mới chơi.",
      "Mạnh khi gặp đội triệu hồi Thiên Nhiên nhờ sát thương diện rộng của Giám Mục.",
    ],
  },
  {
    id: "thien-nhien-dai-duong",
    name: "Đại Dương Thiên Nhiên",
    stage: "Cuối game",
    faction: "nature",
    front: ["tam-thai-tu", "hao-si"],
    back: ["su-gia-thuy-trieu", "ho-ly-sen-dao", "yeu-tinh", "thieu-nu-rung-xanh"],
    summary:
      "Hai tank Thần Thoại Tam Thái Tử và Hào Sĩ chặn tuyến đầu, Sứ Giả Thủy Triều dồn sát thương, Hồ Ly Sen Đào và Thiếu Nữ Rừng Xanh buff liên tục.",
    tips: [
      "Sứ Giả Thủy Triều là chủ lực, dồn trang bị Công và Bạo Kích.",
      "Yêu Tinh có thể thay bằng Phong Hành Giả nếu thiếu tài nguyên.",
      "Đội trâu, đánh lâu dài rất tốt trong đấu trường.",
    ],
  },
  {
    id: "bo-toc-bao-cat",
    name: "Bão Cát Bộ Tộc",
    stage: "Cuối game",
    faction: "horde",
    front: ["hoang-tu-sa-mac", "nha-luyen-thu"],
    back: ["du-si", "thanh-nu-gio-bao", "phu-thuy", "linh-su-hac-am"],
    summary:
      "Hoàng Tử Sa Mạc và Nhà Luyện Thú đứng trước hút đòn, Du Sĩ và Thánh Nữ Gió Bão dồn sát thương, Phù Thủy và Linh Sư Hắc Ám hồi máu và gây hiệu ứng.",
    tips: [
      "Nâng Hoàng Tử Sa Mạc trước, đây là trụ cột của mọi đội Bộ Tộc.",
      "Du Sĩ cần nhiều Bạo Kích để kết liễu hàng sau đối thủ.",
      "Hai tướng hồi máu giúp đội trụ rất lâu trong công thành.",
    ],
  },
  {
    id: "thien-nhien-tan-thu",
    name: "Rừng Già Tân Thủ",
    stage: "Tân thủ",
    faction: "nature",
    front: ["hien-gia", "nguoi-cay"],
    back: ["yeu-tinh", "phong-hanh-gia", "tu-si", "thieu-nu-rung-xanh"],
    summary:
      "Toàn tướng Huyền Thoại dễ kiếm, cùng hệ Thiên Nhiên nên có liên kết hệ ngay từ đầu. Hai tank cây chịu đòn, Yêu Tinh và Phong Hành Giả gây sát thương.",
    tips: [
      "Dùng để vượt ải đầu game, sau đó thay dần bằng tướng Thần Thoại.",
      "Tu Sĩ giữ máu cho hai tank, đừng để Tu Sĩ chết sớm.",
    ],
  },
  {
    id: "bo-toc-tan-thu",
    name: "Man Tộc Tân Thủ",
    stage: "Tân thủ",
    faction: "horde",
    front: ["dau-si-man-ro", "giao-quan-kiem-thuat"],
    back: ["tho-san-hoang-da", "thuat-si", "shaman", "thay-dong"],
    summary:
      "Đội Bộ Tộc toàn Huyền Thoại: hai đấu sĩ cận chiến đứng trước, Thợ Săn Hoang Dã bắn từ xa, Thuật Sĩ và Thầy Đồng buff, Shaman hồi máu.",
    tips: [
      "Có Hoàng Tử Sa Mạc thì thay ngay vào chỗ Giáo Quan Kiếm Thuật.",
      "Thuật Sĩ và Thầy Đồng vẫn dùng tốt tới giữa game.",
    ],
  },
  {
    id: "lien-minh-tan-thu",
    name: "Hiệp Sĩ Tân Thủ",
    stage: "Giữa game",
    faction: "league",
    front: ["nguoi-giu-bi-mat", "tham-phan"],
    back: ["thanh-do", "chiem-tinh", "thi-nhan", "tu-nu"],
    summary:
      "Khung Liên Minh dễ ráp: hai tank Huyền Thoại chắn trước, Thánh Đồ là tướng Thần Thoại đầu tiên nên nhắm tới, Chiêm Tinh gây sát thương diện rộng.",
    tips: [
      "Khi có Công Chúa Tường Vy, thay Người Giữ Bí Mật.",
      "Thi Nhân tăng tốc đánh, rất hợp với Thánh Đồ.",
    ],
  },
];

const BY_ID = new Map(ALL_HEROES.map((h) => [h.id, h]));
export const lineupHeroes = (ids: string[]): HeroProfile[] =>
  ids.map((id) => BY_ID.get(id)).filter((h): h is HeroProfile => !!h);
