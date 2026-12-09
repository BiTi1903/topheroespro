// Dữ liệu Anh Hùng theo 3 Hệ (Liên Minh, Bộ Tộc, Thiên Nhiên) — Top Heroes

export type HeroFactionId = "league" | "horde" | "nature";
export type HeroRarity = "mythic" | "legendary";
export type HeroRole = "tank" | "damage" | "buff" | "healer";
export type HeroPosition = "front" | "mid" | "back";

export interface HeroSkill {
  name: string;
  type: "Tuyệt Kỹ" | "Chủ Động" | "Nội Tại / Liên Kết";
  desc: string;
}

export interface HeroProfile {
  id: string;
  name: string;
  enName: string;
  faction: HeroFactionId;
  rarity: HeroRarity;
  role: HeroRole;
  roleLabel: string;
  position: HeroPosition;
  positionLabel: string;
  image: string;
  tagline: string;
  summary: string;
  recommendedGear: string;
  priority: "Ưu tiên tối đa" | "Đầu tư lâu dài" | "Tướng chuyển tiếp tân thủ";
  synergyIds: string[];
  skills: HeroSkill[];
}

export const ROLE_META: Record<HeroRole, { label: string; badgeCls: string }> = {
  tank: { label: "Tanker", badgeCls: "bg-sky-100 text-sky-800" },
  damage: { label: "Dame", badgeCls: "bg-rose-100 text-rose-800" },
  buff: { label: "Buff / Hỗ Trợ", badgeCls: "bg-amber-100 text-amber-900" },
  healer: { label: "Hồi Máu / Buff", badgeCls: "bg-emerald-100 text-emerald-800" },
};

export const POSITION_META: Record<HeroPosition, { label: string }> = {
  front: { label: "Hàng Trước" },
  mid: { label: "Hàng Giữa" },
  back: { label: "Hàng Sau" },
};

export const RARITY_META: Record<HeroRarity, { label: string; badgeCls: string }> = {
  mythic: { label: "Thần Thoại", badgeCls: "bg-rose-100 text-rose-800" },
  legendary: { label: "Huyền Thoại", badgeCls: "bg-amber-100 text-amber-900" },
};

export const LEAGUE_HEROES: HeroProfile[] = [
  {
    id: "thanh-do",
    name: "Thánh Đồ",
    enName: "Paragon",
    faction: "league",
    rarity: "mythic",
    role: "damage",
    roleLabel: "Dame Chủ Lực · Buff Công",
    position: "mid",
    positionLabel: "Hàng Giữa",
    image: "/images/heroes/lien-minh/thanh-do.jpg",
    tagline: "Nữ kỵ sĩ phất cờ đỏ — đầu tàu sát thương & buff công toàn đội Liên Minh.",
    summary:
      "Thánh Đồ là chủ lực sát thương hàng giữa không thể thiếu của đội hình Liên Minh cuối game. Vừa gây sát thương diện rộng mạnh mẽ, vừa cộng thêm chỉ số tấn công liên tục cho cả đội và kích hoạt liên kết bộ ba cùng Công Chúa Tường Vy & Giám Mục.",
    recommendedGear: "Vinh Quang Hiệp Sĩ (ưu tiên Công, Bạo Kích)",
    priority: "Ưu tiên tối đa",
    synergyIds: ["cong-chua-tuong-vy", "giam-muc", "tho-phep"],
    skills: [
      {
        name: "Chiến Kỳ Thánh Quang",
        type: "Tuyệt Kỹ",
        desc: "Phất cờ triệu hồi uy lực thánh thương đánh diện rộng, đồng thời khuếch đại sát thương cho toàn đội Liên Minh.",
      },
      {
        name: "Hào Quang Công Kích",
        type: "Chủ Động",
        desc: "Tăng tấn công ổn định cho đồng đội cùng hệ và hỗ trợ hút máu giúp trụ vững ở hàng giữa.",
      },
      {
        name: "Liên Kết Liên Minh",
        type: "Nội Tại / Liên Kết",
        desc: "Khi ra trận cùng Công Chúa Tường Vy và Giám Mục sẽ kích hoạt cộng hưởng chỉ số lớn cho cả đội hình.",
      },
    ],
  },
  {
    id: "cong-chua-tuong-vy",
    name: "Công Chúa Tường Vy",
    enName: "Rose Princess",
    faction: "league",
    rarity: "mythic",
    role: "tank",
    roleLabel: "Tanker · Đỡ Đòn & Dame",
    position: "front",
    positionLabel: "Hàng Trước",
    image: "/images/heroes/lien-minh/cong-chua-tuong-vy.jpg",
    tagline: "Lá chắn hoàng gia hàng đầu — vừa cực trâu vừa chém sát thương theo Máu.",
    summary:
      "Công Chúa Tường Vy là Tanker Thần Thoại số 1 của hệ Liên Minh. Kỹ năng tỷ lệ theo Máu tối đa giúp cô vừa chống chịu tuyến đầu cực bền, kháng bạo kích cao, vừa tạo giáp và gây sát thương đáng kể. Là tướng nên ưu tiên nâng Trang Bị Độc Quyền sớm nhất.",
    recommendedGear: "Huyết Nộ (ưu tiên Máu, Thủ, Kháng Bạo)",
    priority: "Ưu tiên tối đa",
    synergyIds: ["tham-phan", "thanh-do", "giam-muc"],
    skills: [
      {
        name: "Đại Kiếm Tường Vy",
        type: "Tuyệt Kỹ",
        desc: "Vung đại kiếm hoàng kim gây sát thương lớn tỷ lệ theo Máu tối đa lên kẻ địch phía trước.",
      },
      {
        name: "Khiên Hoàng Gia",
        type: "Chủ Động",
        desc: "Tạo lớp giáp hấp thụ sát thương và tăng mạnh Kháng Bạo Kích, giúp đứng vững trước sát thương dồn của Bộ Tộc.",
      },
      {
        name: "Uy Nghi Vương Quốc",
        type: "Nội Tại / Liên Kết",
        desc: "Cộng hưởng sức mạnh cùng Thánh Đồ và Giám Mục, nâng trần lực chiến của toàn đội hình Liên Minh.",
      },
    ],
  },
  {
    id: "tu-nu",
    name: "Tu Nữ",
    enName: "Nun",
    faction: "league",
    rarity: "legendary",
    role: "healer",
    roleLabel: "Hồi Máu · Buff Sống Sót",
    position: "back",
    positionLabel: "Hàng Sau",
    image: "/images/heroes/lien-minh/tu-nu.jpg",
    tagline: "Vú em hồi máu chủ lực duy nhất của hệ Liên Minh, giữ tuyến trước bền bỉ.",
    summary:
      "Tu Nữ đảm nhiệm vai trò hồi máu duy trì cho cả đội hình trong các trận PvE dài hơi lẫn chiến trường liên minh. Rất quan trọng từ đầu đến giữa game giúp Công Chúa Tường Vy và Thẩm Phán trụ vững trước các đợt giao tranh nhiều nhịp.",
    recommendedGear: "Huyết Nộ (ưu tiên Hồi Phục, Máu, Tốc Độ)",
    priority: "Đầu tư lâu dài",
    synergyIds: ["tham-phan", "cong-chua-tuong-vy", "thi-nhan"],
    skills: [
      {
        name: "Thánh Quang Chữa Lành",
        type: "Tuyệt Kỹ",
        desc: "Hồi lượng máu lớn cho toàn bộ đồng đội, đặc biệt hiệu quả khi kết hợp với tuyến trước có lượng giáp dày.",
      },
      {
        name: "Lời Cầu Nguyện Bảo Hộ",
        type: "Chủ Động",
        desc: "Tăng khả năng hồi phục và giảm áp lực sát thương cho đồng đội thấp máu nhất.",
      },
      {
        name: "Tận Hiến Ánh Sáng",
        type: "Nội Tại / Liên Kết",
        desc: "Gia tăng hiệu suất hồi máu cho các Anh Hùng hệ Liên Minh xuyên suốt trận chiến.",
      },
    ],
  },
  {
    id: "thi-nhan",
    name: "Thi Nhân",
    enName: "Bard",
    faction: "league",
    rarity: "legendary",
    role: "buff",
    roleLabel: "Buff Tốc Đánh · Hỗ Trợ",
    position: "back",
    positionLabel: "Hàng Sau",
    image: "/images/heroes/lien-minh/thi-nhan.jpg",
    tagline: "Nhạc sĩ tăng tốc đánh, khích lệ sĩ khí và hỗ trợ quay chiêu cực mạnh.",
    summary:
      "Thi Nhân là hỗ trợ đa năng hàng sau giúp tăng tốc đánh, sĩ khí và nhịp xả chiêu cho toàn đội. Khi được Thức Tỉnh và đi cùng Thợ Phép, Thi Nhân cực kỳ lợi hại trong PvP cuối game; ngoài ra còn có đặc tính tăng tốc độ xây dựng Pháo Đài.",
    recommendedGear: "Vinh Quang Hiệp Sĩ (ưu tiên Hồi Năng Lượng, Tốc Độ)",
    priority: "Đầu tư lâu dài",
    synergyIds: ["tho-phep", "thanh-do", "giam-muc"],
    skills: [
      {
        name: "Khúc Ca Khích Lệ",
        type: "Tuyệt Kỹ",
        desc: "Gảy đàn hạc tăng tốc độ tấn công và sĩ khí toàn đội, cộng dồn cực tốt với buff công của Thánh Đồ.",
      },
      {
        name: "Giai Điệu Nhịp Độ",
        type: "Chủ Động",
        desc: "Hỗ trợ giảm thời gian chờ kỹ năng, giúp dàn Dame và Tanker ra chiêu sớm hơn đối thủ.",
      },
      {
        name: "Đặc Tính Kiến Thiết",
        type: "Nội Tại / Liên Kết",
        desc: "Nâng đặc tính giúp tăng thêm tốc độ xây dựng công trình trong Pháo Đài.",
      },
    ],
  },
  {
    id: "tham-phan",
    name: "Thẩm Phán",
    enName: "Adjudicator",
    faction: "league",
    rarity: "legendary",
    role: "tank",
    roleLabel: "Tanker · Khiên & Khống Chế",
    position: "front",
    positionLabel: "Hàng Trước",
    image: "/images/heroes/lien-minh/tham-phan.jpg",
    tagline: "Bức tường thép hệ Liên Minh — Đỡ Đòn cao, búa choáng và bảo kê tuyến sau.",
    summary:
      "Thẩm Phán là Tanker Huyền Thoại đáng đầu tư lâu dài nhất của Liên Minh, sánh đôi hoàn hảo cùng Công Chúa Tường Vy ở hàng trước. Sở hữu chỉ số Đỡ Đòn cao, giáp dày và khống chế tốt; khi Thức Tỉnh sức chống chịu không thua kém tướng Thần Thoại.",
    recommendedGear: "Huyết Nộ (ưu tiên Máu, Thủ, Đỡ Đòn)",
    priority: "Đầu tư lâu dài",
    synergyIds: ["cong-chua-tuong-vy", "tu-nu", "thanh-do"],
    skills: [
      {
        name: "Búa Phán Xét",
        type: "Tuyệt Kỹ",
        desc: "Giáng búa chiến hoàng kim gây sát thương diện rộng và khống chế làm gián đoạn tuyến trước đối phương.",
      },
      {
        name: "Thánh Khiên Bất Hoại",
        type: "Chủ Động",
        desc: "Tăng mạnh tỉ lệ Đỡ Đòn và dựng khiên hấp thụ sát thương, khóa chặt mặt trận hàng trước.",
      },
      {
        name: "Ý Chí Công Lý",
        type: "Nội Tại / Liên Kết",
        desc: "Tăng độ bền và giảm sát thương nhận vào khi đứng tuyến đầu cùng đội hình Liên Minh.",
      },
    ],
  },
  {
    id: "giam-muc",
    name: "Giám Mục",
    enName: "Bishop",
    faction: "league",
    rarity: "mythic",
    role: "damage",
    roleLabel: "Dame Phép Diện Rộng",
    position: "mid",
    positionLabel: "Hàng Giữa",
    image: "/images/heroes/lien-minh/giam-muc.jpg",
    tagline: "Pháp sư thánh điển — dọn lính triệu hồi & xả sát thương phép diện rộng.",
    summary:
      "Giám Mục là tướng Thần Thoại hàng giữa chuyên sát thương phép diện rộng và đặc biệt hiệu quả khi đối đầu đội hình triệu hồi hệ Thiên Nhiên. Là mảnh ghép kích hoạt liên kết bộ ba cùng Công Chúa Tường Vy và Thánh Đồ.",
    recommendedGear: "Vinh Quang Hiệp Sĩ (ưu tiên Công Kỹ Năng, Bạo Kích)",
    priority: "Ưu tiên tối đa",
    synergyIds: ["thanh-do", "cong-chua-tuong-vy", "tho-phep"],
    skills: [
      {
        name: "Thánh Điển Trừng Phạt",
        type: "Tuyệt Kỹ",
        desc: "Mở sách thánh giáng đòn phép diện rộng gây sát thương lớn lên nhiều mục tiêu cùng lúc.",
      },
      {
        name: "Ánh Sáng Thanh Tẩy",
        type: "Chủ Động",
        desc: "Khuếch đại sát thương kỹ năng, đặc biệt lợi thế khi khắc chế các đơn vị triệu hồi của hệ Thiên Nhiên.",
      },
      {
        name: "Liên Kết Thánh Điện",
        type: "Nội Tại / Liên Kết",
        desc: "Kích hoạt cộng hưởng hệ Liên Minh cùng Thánh Đồ và Công Chúa Tường Vy để tăng tổng sát thương đội.",
      },
    ],
  },
  {
    id: "chiem-tinh",
    name: "Chiêm Tinh",
    enName: "Astrologer",
    faction: "league",
    rarity: "legendary",
    role: "damage",
    roleLabel: "Dame Phép (Tân Thủ)",
    position: "back",
    positionLabel: "Hàng Sau",
    image: "/images/heroes/lien-minh/chiem-tinh.jpg",
    tagline: "Pháp sư tinh tú hàng sau — dễ kiếm đầu game cho đội hình Liên Minh tân thủ.",
    summary:
      "Chiêm Tinh là pháp sư gây sát thương phép hàng sau dễ sở hữu trong giai đoạn đầu mùa S1. Phù hợp đi cùng Người Giữ Bí Mật và Tu Nữ ở đội hình tân thủ, sau đó nên chuyển dần tài nguyên sang dàn Thần Thoại như Thánh Đồ, Giám Mục và Thợ Phép.",
    recommendedGear: "Vinh Quang Hiệp Sĩ (chỉ nâng vừa đủ giai đoạn đầu)",
    priority: "Tướng chuyển tiếp tân thủ",
    synergyIds: ["nguoi-giu-bi-mat", "tu-nu", "thi-nhan"],
    skills: [
      {
        name: "Mưa Sao Băng",
        type: "Tuyệt Kỹ",
        desc: "Triệu hồi năng lượng tinh tú từ quyền trượng gây sát thương phép lên mục tiêu từ khoảng cách an toàn.",
      },
      {
        name: "Tinh Cầu Dự Báo",
        type: "Chủ Động",
        desc: "Tăng cường sát thương kỹ năng cá nhân trong các đợt đẩy ải PvE đầu game.",
      },
      {
        name: "Khuyên Dùng Tân Thủ",
        type: "Nội Tại / Liên Kết",
        desc: "Dùng tốt để lấp đủ 6 tướng cùng hệ Liên Minh ở đầu game; không nên dồn quá nhiều Mảnh Vạn Năng.",
      },
    ],
  },
  {
    id: "nguoi-giu-bi-mat",
    name: "Người Giữ Bí Mật",
    enName: "Secret Keeper",
    faction: "league",
    rarity: "legendary",
    role: "tank",
    roleLabel: "Tanker · Câm Lặng & Khiên Phép",
    position: "front",
    positionLabel: "Hàng Trước",
    image: "/images/heroes/lien-minh/nguoi-giu-bi-mat.jpg",
    tagline: "Kiếm sĩ tuyến đầu dễ mở sớm — câm lặng 2 giây & dựng khiên chống phép.",
    summary:
      "Người Giữ Bí Mật là Tanker Huyền Thoại đầu tiên người chơi dễ mở khóa ở quán rượu. Sở hữu tuyệt kỹ câm lặng địch 2 giây và khiên giảm sát thương kỹ năng, rất hữu ích gánh hàng trước cùng Thẩm Phán trước khi thay bằng Công Chúa Tường Vy.",
    recommendedGear: "Huyết Nộ (ưu tiên Máu, Giảm Sát Thương Kỹ Năng)",
    priority: "Tướng chuyển tiếp tân thủ",
    synergyIds: ["tham-phan", "tu-nu", "chiem-tinh"],
    skills: [
      {
        name: "Kết Giới Cấm",
        type: "Tuyệt Kỹ",
        desc: "Vừa di chuyển vừa thi triển, câm lặng kẻ địch trong phạm vi 2 giây và gây sát thương.",
      },
      {
        name: "Khiên Bí Thuật",
        type: "Chủ Động",
        desc: "Tạo lớp giáp hấp thụ và giảm sát thương kỹ năng nhận vào cho tuyến trước.",
      },
      {
        name: "Đặc Tính Hành Quân",
        type: "Nội Tại / Liên Kết",
        desc: "Có đặc tính tăng tốc độ hành quân PvP; giai đoạn sau nên nhường vị trí hàng trước cho Công Chúa Tường Vy.",
      },
    ],
  },
  {
    id: "tho-phep",
    name: "Thợ Phép",
    enName: "Artificer",
    faction: "league",
    rarity: "mythic",
    role: "buff",
    roleLabel: "Buff Giảm Hồi Chiêu · Hỗ Trợ",
    position: "back",
    positionLabel: "Hàng Sau",
    image: "/images/heroes/lien-minh/tho-phep.jpg",
    tagline: "Thiên tài cơ khí — giảm hồi chiêu toàn đội, nâng tốc độ xả tuyệt kỹ lên tầm mới.",
    summary:
      "Thợ Phép là quân bài hỗ trợ Thần Thoại cực kỳ giá trị của hệ Liên Minh. Khả năng giảm 15% thời gian hồi chiêu cho toàn đội giúp Công Chúa Tường Vy, Thánh Đồ và Giám Mục quay vòng tuyệt kỹ nhanh vượt trội trong mọi trận KvK và PvP.",
    recommendedGear: "Vinh Quang Hiệp Sĩ (ưu tiên Hồi Năng Lượng, Tốc Độ)",
    priority: "Ưu tiên tối đa",
    synergyIds: ["thanh-do", "giam-muc", "thi-nhan"],
    skills: [
      {
        name: "Cơ Quan Tăng Tốc",
        type: "Tuyệt Kỹ",
        desc: "Kích hoạt cỗ máy phép thuật giảm hồi chiêu toàn đội, giúp cả đội hình xả tuyệt kỹ dày đặc hơn hẳn.",
      },
      {
        name: "Cờ Lê Gia Cố",
        type: "Chủ Động",
        desc: "Hỗ trợ tăng cường hiệu quả chiến đấu và độ bền cho các đồng đội chủ lực hệ Liên Minh.",
      },
      {
        name: "Động Cơ Liên Minh",
        type: "Nội Tại / Liên Kết",
        desc: "Kết hợp cùng Thi Nhân tạo bộ đôi hỗ trợ hàng sau tối ưu cho đội hình Liên Minh cuối game.",
      },
    ],
  },
];

export const ALL_HEROES: HeroProfile[] = [...LEAGUE_HEROES];
