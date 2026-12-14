// Thứ tự mỗi cặp tính từ trái sang phải khi nhìn vào sân.
import { ALL_HEROES, type HeroFactionId, type HeroProfile } from "./heroes";

export interface Lineup {
  id: string;
  name: string;
  nameEn: string;
  /** Giai đoạn phù hợp */
  stage: "Cuối game" | "Giữa game" | "Tân thủ";
  faction: HeroFactionId | "mixed";
  front: [string, string];
  middle: [string, string];
  back: [string, string];
  summary: string;
  summaryEn: string;
  tipsEn: string[];
  tips: string[];
}

export const ROWS = ["back", "middle", "front"] as const;

export const LINEUPS: Lineup[] = [
  {
    id: "lien-minh-hoa-diem",
    name: "Hỏa Diệm Liên Minh",
    nameEn: "League of Fire",
    stage: "Giữa game",
    faction: "league",
    front: ["cong-chua-tuong-vy", "tham-phan"],
    middle: ["tu-nu", "thi-nhan"],
    back: ["phap-su-lua", "thanh-do"],
    summary: "Tu Nữ và Thi Nhân hỗ trợ từ hai bên trụ pha lê. Pháp Sư Lửa cùng Thánh Đồ gây sát thương từ hàng sau.",
    summaryEn: "Nun and Bard support the team on either side of the crystal. Pyromancer and Paragon attack from the back.",
    tipsEn: [
      "Check the defensive gear on Rose Princess and Adjudicator if your front row falls early.",
      "Try Astrologer in place of Pyromancer to compare back rows.",
    ],
    tips: [
      "Nếu tuyến trước bị hạ sớm, hãy kiểm tra trang bị phòng thủ của Công Chúa Tường Vy và Thẩm Phán.",
      "Thử đổi Pháp Sư Lửa lấy Chiêm Tinh để so sánh hai cách xếp hàng sau.",
    ],
  },
  {
    id: "lien-minh-thanh-quang",
    name: "Thánh Quang Liên Minh",
    nameEn: "League of Light",
    stage: "Cuối game",
    faction: "league",
    front: ["cong-chua-tuong-vy", "tham-phan"],
    middle: ["tho-phep", "tu-nu"],
    back: ["thanh-do", "giam-muc"],
    summary:
      "Bộ ba Công Chúa Tường Vy – Thánh Đồ – Giám Mục kích hoạt liên kết Liên Minh, Thợ Phép đẩy tốc độ và Tu Nữ giữ máu cho hàng trước.",
    summaryEn: "Rose Princess, Paragon and Bishop form the core of this League team. Artificer provides speed and Nun heals the front row.",
    tipsEn: [
      "Raise Paragon’s star level first for a team attack boost.",
      "Try Secret Keeper instead of Adjudicator in the early game.",
      "Bishop’s area attacks help against Nature summons.",
    ],
    tips: [
      "Ưu tiên Thánh Đồ lên sao trước, buff công cả đội.",
      "Thẩm Phán có thể đổi bằng Người Giữ Bí Mật khi mới chơi.",
      "Mạnh khi gặp đội triệu hồi Thiên Nhiên nhờ sát thương diện rộng của Giám Mục.",
    ],
  },
  {
    id: "thien-nhien-dai-duong",
    name: "Đại Dương Thiên Nhiên",
    nameEn: "Ocean Tide",
    stage: "Cuối game",
    faction: "nature",
    front: ["tam-thai-tu", "hao-si"],
    middle: ["ho-ly-sen-dao", "thieu-nu-rung-xanh"],
    back: ["su-gia-thuy-trieu", "yeu-tinh"],
    summary:
      "Tam Thái Tử và Hào Sĩ giữ tuyến đầu. Hồ Ly Sen Đào và Thiếu Nữ Rừng Xanh đứng giữa, hỗ trợ Sứ Giả Thủy Triều và Yêu Tinh.",
    summaryEn: "Ne Zha and Monk hold the front. Petalis and Forest Maiden support Tidecaller and Pixie from the middle.",
    tipsEn: [
      "Focus attack and critical gear on Tidecaller.",
      "Try Windwalker in place of Pixie if resources are scarce.",
      "Try this formation for longer arena battles.",
    ],
    tips: [
      "Sứ Giả Thủy Triều là chủ lực, dồn trang bị Công và Bạo Kích.",
      "Yêu Tinh có thể thay bằng Phong Hành Giả nếu thiếu tài nguyên.",
      "Thử đội hình này khi cần trụ lâu trong đấu trường.",
    ],
  },
  {
    id: "bo-toc-bao-cat",
    name: "Bão Cát Bộ Tộc",
    nameEn: "Horde Sandstorm",
    stage: "Cuối game",
    faction: "horde",
    front: ["hoang-tu-sa-mac", "nha-luyen-thu"],
    middle: ["phu-thuy", "linh-su-hac-am"],
    back: ["du-si", "thanh-nu-gio-bao"],
    summary:
      "Hoàng Tử Sa Mạc và Nhà Luyện Thú đứng trước hút đòn, Du Sĩ và Thánh Nữ Gió Bão dồn sát thương, Phù Thủy và Linh Sư Hắc Ám hồi máu và gây hiệu ứng.",
    summaryEn: "Desert Prince and Beastmaster take the lead. Witch and Shadow Priest keep them fighting while Wukong and Storm Maiden deal damage.",
    tipsEn: [
      "Prioritize Desert Prince on the front line.",
      "Build critical chance on Wukong to target the enemy back row.",
      "Two healers help sustain long sieges.",
    ],
    tips: [
      "Nâng Hoàng Tử Sa Mạc trước, đây là trụ cột của mọi đội Bộ Tộc.",
      "Du Sĩ cần nhiều Bạo Kích để kết liễu hàng sau đối thủ.",
      "Hai tướng hồi máu giúp đội trụ rất lâu trong công thành.",
    ],
  },
  {
    id: "thien-nhien-tan-thu",
    name: "Rừng Già Tân Thủ",
    nameEn: "Forest Scouts",
    stage: "Tân thủ",
    faction: "nature",
    front: ["hien-gia", "nguoi-cay"],
    middle: ["tu-si", "thieu-nu-rung-xanh"],
    back: ["yeu-tinh", "phong-hanh-gia"],
    summary:
      "Sáu tướng Huyền Thoại cùng hệ Thiên Nhiên. Hiền Giả và Người Cây đỡ đòn, Yêu Tinh và Phong Hành Giả gây sát thương.",
    summaryEn: "Six Legendary Nature heroes. Sage and Treeguard take the front while Pixie and Windwalker attack.",
    tipsEn: [
      "Use this team early and gradually bring in Mythic heroes.",
      "Place Druid in the middle to heal the front row.",
    ],
    tips: [
      "Dùng để vượt ải đầu game, sau đó thay dần bằng tướng Thần Thoại.",
      "Đặt Tu Sĩ ở giữa để hồi máu cho hàng trước.",
    ],
  },
  {
    id: "bo-toc-tan-thu",
    name: "Man Tộc Tân Thủ",
    nameEn: "Horde Starters",
    stage: "Tân thủ",
    faction: "horde",
    front: ["dau-si-man-ro", "giao-quan-kiem-thuat"],
    middle: ["shaman", "thay-dong"],
    back: ["tho-san-hoang-da", "thuat-si"],
    summary:
      "Hai đấu sĩ cận chiến đứng trước, Shaman và Thầy Đồng hỗ trợ ở giữa. Thợ Săn Hoang Dã và Thuật Sĩ đứng sau.",
    summaryEn: "Two melee fighters stand in front. Shaman and Soulmancer support Wilderness Hunter and Warlock from the middle.",
    tipsEn: [
      "Replace Swordmaster when you recruit Desert Prince.",
      "Keep Warlock and Soulmancer through the mid game.",
    ],
    tips: [
      "Có Hoàng Tử Sa Mạc thì thay ngay vào chỗ Giáo Quan Kiếm Thuật.",
      "Thuật Sĩ và Thầy Đồng vẫn dùng tốt tới giữa game.",
    ],
  },
  {
    id: "lien-minh-tan-thu",
    name: "Hiệp Sĩ Tân Thủ",
    nameEn: "League Knights",
    stage: "Giữa game",
    faction: "league",
    front: ["nguoi-giu-bi-mat", "tham-phan"],
    middle: ["tu-nu", "thi-nhan"],
    back: ["thanh-do", "chiem-tinh"],
    summary:
      "Hai tướng Huyền Thoại giữ hàng trước. Thi Nhân tăng tốc đánh cho đồng đội, còn Chiêm Tinh gây sát thương diện rộng.",
    summaryEn: "Two Legendary tanks hold the front. Bard improves attack speed and Astrologer deals area damage.",
    tipsEn: [
      "Replace Secret Keeper when you recruit Rose Princess.",
      "Pair Bard with Paragon for the extra attack speed.",
    ],
    tips: [
      "Khi có Công Chúa Tường Vy, thay Người Giữ Bí Mật.",
      "Thi Nhân tăng tốc đánh, rất hợp với Thánh Đồ.",
    ],
  },
];

const BY_ID = new Map(ALL_HEROES.map((h) => [h.id, h]));
export const lineupHeroes = (ids: string[]): HeroProfile[] =>
  ids.map((id) => BY_ID.get(id)).filter((h): h is HeroProfile => !!h);

export const teamSlots = (team: Lineup) => ROWS.flatMap(row => team[row]);

// Chỉ nhận đội hình đủ 6 tướng khác nhau từ liên kết chia sẻ.
export function parseSlots(team: Lineup, value?: string): string[] {
  const ids = value?.split(",") ?? [];
  return ids.length === 6 && new Set(ids).size === 6 && ids.every(id => BY_ID.has(id))
    ? ids : teamSlots(team);
}
