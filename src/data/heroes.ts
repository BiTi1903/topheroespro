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

export interface HeroSpiritInfo {
  name?: string;
  unlockNote?: string;
  effect?: string;
}

export interface HeroExclusiveGearInfo {
  name?: string;
  milestones?: { level: string; effect: string }[];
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
  heroicSpirit?: HeroSpiritInfo;
  exclusiveGear?: HeroExclusiveGearInfo;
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

export const NATURE_HEROES: HeroProfile[] = [
  {
    id: "su-gia-thuy-trieu",
    name: "Sứ Giả Thủy Triều",
    enName: "Tidecaller",
    faction: "nature",
    rarity: "mythic",
    role: "damage",
    roleLabel: "Dame Triệu Hồi · Hồi Máu",
    position: "mid",
    positionLabel: "Hàng Giữa",
    image: "/images/heroes/thien-nhien/su-gia-thuy-trieu.jpg",
    tagline: "Nữ thần biển cả — vừa triệu hồi thủy tinh linh áp đảo, vừa gây sát thương và hồi máu cực mạnh.",
    summary:
      "Sứ Giả Thủy Triều là trụ cột Thần Thoại số 1 của hệ Thiên Nhiên. Khi đầu tư sao và Trang Bị Độc Quyền đủ cao, cô có thể một mình tạo ra lượng sát thương và hồi phục vượt trội, gánh cả đội hình Thiên Nhiên qua mọi chiến trường KvK.",
    recommendedGear: "Huyết Nộ hoặc Vinh Quang Hiệp Sĩ (ưu tiên Công, Máu, Hồi Năng Lượng)",
    priority: "Ưu tiên tối đa",
    synergyIds: ["tam-thai-tu", "hao-si", "ho-ly-sen-dao"],
    skills: [
      {
        name: "Sóng Thần Triệu Hồi",
        type: "Tuyệt Kỹ",
        desc: "Gọi đại thủy triều quét diện rộng kết hợp triệu hồi thủy linh tham chiến, gây sát thương liên tục.",
      },
      {
        name: "Dòng Chảy Hồi Sinh",
        type: "Chủ Động",
        desc: "Hồi máu cho bản thân và đồng minh xung quanh, tăng độ bền cực lớn cho đội hình Thiên Nhiên.",
      },
      {
        name: "Uy Lực Đại Dương",
        type: "Nội Tại / Liên Kết",
        desc: "Khuếch đại sức mạnh theo số lượng đơn vị triệu hồi trên sân, cực hợp với Thiếu Nữ Rừng Xanh và Tu Sĩ.",
      },
    ],
  },
  {
    id: "tam-thai-tu",
    name: "Tam Thái Tử",
    enName: "Ne Zha",
    faction: "nature",
    rarity: "mythic",
    role: "tank",
    roleLabel: "Tanker · Đấu Sĩ Sát Thương Lửa",
    position: "front",
    positionLabel: "Hàng Trước",
    image: "/images/heroes/thien-nhien/tam-thai-tu.jpg",
    tagline: "Phong Hỏa Luân bùng cháy — đấu sĩ tuyến đầu vừa trâu vừa thiêu đốt diện rộng.",
    summary:
      "Tam Thái Tử là tướng Thần Thoại hàng trước đa năng bậc nhất hệ Thiên Nhiên. Sở hữu khả năng chống chịu mạnh mẽ kết hợp sát thương lửa dồn dập, giúp hệ Thiên Nhiên không bị thiếu sát thương tuyến đầu khi đối đầu Bộ Tộc và Liên Minh.",
    recommendedGear: "Huyết Nộ hoặc Sức Mạnh Titan (ưu tiên Công, Máu, Thủ)",
    priority: "Ưu tiên tối đa",
    synergyIds: ["hao-si", "su-gia-thuy-trieu", "yeu-tinh"],
    skills: [
      {
        name: "Hỏa Tiêm Thương",
        type: "Tuyệt Kỹ",
        desc: "Lao vào trung tâm đội hình địch trên Phong Hỏa Luân, gây sát thương lửa diện rộng và hiệu ứng thiêu đốt.",
      },
      {
        name: "Hỗn Thiên Lăng",
        type: "Chủ Động",
        desc: "Tạo giáp bảo vệ và giảm sát thương nhận vào, giúp đứng vững ở hàng trước.",
      },
      {
        name: "Chí Khí Tam Thái Tử",
        type: "Nội Tại / Liên Kết",
        desc: "Tăng mạnh sát thương tấn công và độ bền khi đi cùng Hào Sĩ và Sứ Giả Thủy Triều.",
      },
    ],
  },
  {
    id: "hao-si",
    name: "Hào Sĩ",
    enName: "Monk",
    faction: "nature",
    rarity: "mythic",
    role: "tank",
    roleLabel: "Tanker · Khiên & Đỡ Đòn",
    position: "front",
    positionLabel: "Hàng Trước",
    image: "/images/heroes/thien-nhien/hao-si.png",
    tagline: "Võ tăng gấu trúc — bức tường khiên cứng cáp nhất tuyến đầu hệ Thiên Nhiên.",
    summary:
      "Hào Sĩ là Tanker Thần Thoại trụ cột giúp che chắn hoàn hảo cho dàn triệu hồi và pháp sư tuyến sau của Thiên Nhiên. Với lượng Máu dày, khiên bảo hộ và khả năng giảm sát thương, Hào Sĩ kết hợp cùng Tam Thái Tử tạo cặp hàng trước cực khó bị xuyên thủng.",
    recommendedGear: "Huyết Nộ (ưu tiên Máu, Thủ, Kháng Sát Thương)",
    priority: "Ưu tiên tối đa",
    synergyIds: ["tam-thai-tu", "su-gia-thuy-trieu", "thieu-nu-rung-xanh"],
    skills: [
      {
        name: "Trúc Trượng Trấn Sơn",
        type: "Tuyệt Kỹ",
        desc: "Đập gậy trúc tạo sóng chấn động làm choáng tuyến trước địch và dựng khiên bảo vệ bản thân.",
      },
      {
        name: "Nội Công Hộ Thể",
        type: "Chủ Động",
        desc: "Tăng mạnh phòng thủ, hồi phục sinh lực và chia sẻ chống chịu cho đồng đội hàng trước.",
      },
      {
        name: "Bản Lĩnh Võ Tăng",
        type: "Nội Tại / Liên Kết",
        desc: "Giảm sát thương nhận vào theo thời gian giao tranh, giúp kéo dài trận đấu cho Sứ Giả Thủy Triều xả chiêu.",
      },
    ],
  },
  {
    id: "thieu-nu-rung-xanh",
    name: "Thiếu Nữ Rừng Xanh",
    enName: "Forest Maiden",
    faction: "nature",
    rarity: "legendary",
    role: "buff",
    roleLabel: "Buff · Triệu Hồi & Hồi Phục",
    position: "back",
    positionLabel: "Hàng Sau",
    image: "/images/heroes/thien-nhien/thieu-nu-rung-xanh.png",
    tagline: "Chuông vàng gọi cừu rừng — nguồn triệu hồi & buff cực hợp với Sứ Giả Thủy Triều.",
    summary:
      "Thiếu Nữ Rừng Xanh là hỗ trợ Huyền Thoại rất được ưa chuộng trong đội hình Thiên Nhiên nhờ khả năng triệu hồi tinh linh rừng, hồi máu và tăng năng lượng/chỉ số khi đơn vị triệu hồi ngã xuống.",
    recommendedGear: "Huyết Nộ (ưu tiên Hồi Năng Lượng, Máu, Tốc Độ)",
    priority: "Đầu tư lâu dài",
    synergyIds: ["su-gia-thuy-trieu", "yeu-tinh", "hao-si"],
    skills: [
      {
        name: "Chuông Gọi Rừng Xanh",
        type: "Tuyệt Kỹ",
        desc: "Rung chuông triệu hồi sinh vật rừng tham chiến, hút đòn và cộng hưởng sát thương cho cả đội.",
      },
      {
        name: "Phước Lành Thảo Nguyên",
        type: "Chủ Động",
        desc: "Hồi máu và tăng sức chống chịu cho đồng đội cùng các đơn vị triệu hồi.",
      },
      {
        name: "Vòng Tuần Hoàn Tự Nhiên",
        type: "Nội Tại / Liên Kết",
        desc: "Mỗi khi sinh vật triệu hồi hy sinh sẽ tiếp thêm sức mạnh và hồi phục cho đội hình Thiên Nhiên.",
      },
    ],
  },
  {
    id: "hien-gia",
    name: "Hiền Giả",
    enName: "Sage",
    faction: "nature",
    rarity: "legendary",
    role: "tank",
    roleLabel: "Tanker · Giảm Sát Thương",
    position: "front",
    positionLabel: "Hàng Trước",
    image: "/images/heroes/thien-nhien/hien-gia.png",
    tagline: "Trưởng lão sừng hươu — lá chắn Huyền Thoại bền bỉ cho đội hình Thiên Nhiên.",
    summary:
      "Hiền Giả là Tanker Huyền Thoại rất đáng tin cậy ở giai đoạn đầu đến giữa game (trước khi đủ cặp Hào Sĩ + Tam Thái Tử). Có khả năng tăng giáp, giảm sát thương toàn đội và khống chế tốt.",
    recommendedGear: "Huyết Nộ (ưu tiên Máu, Thủ)",
    priority: "Đầu tư lâu dài",
    synergyIds: ["su-gia-thuy-trieu", "yeu-tinh", "tu-si"],
    skills: [
      {
        name: "Cội Rễ Ràng Buộc",
        type: "Tuyệt Kỹ",
        desc: "Triệu hồi rễ cây cổ thụ trói chân kẻ địch phía trước và gây sát thương.",
      },
      {
        name: "Giáp Vỏ Cổ Thụ",
        type: "Chủ Động",
        desc: "Tăng mạnh phòng thủ và giảm sát thương nhận vào cho bản thân cùng tuyến đầu.",
      },
      {
        name: "Trí Tuệ Rừng Già",
        type: "Nội Tại / Liên Kết",
        desc: "Cộng thêm chỉ số phòng thủ cho đồng đội hệ Thiên Nhiên khi ra trận cùng nhau.",
      },
    ],
  },
  {
    id: "yeu-tinh",
    name: "Yêu Tinh",
    enName: "Pixie",
    faction: "nature",
    rarity: "legendary",
    role: "damage",
    roleLabel: "Dame Phép · Khống Chế",
    position: "mid",
    positionLabel: "Hàng Giữa",
    image: "/images/heroes/thien-nhien/yeu-tinh.png",
    tagline: "Tinh linh cánh bướm — sát thương phép ổn định kèm khống chế cực khó chịu.",
    summary:
      "Yêu Tinh là một trong những tướng Huyền Thoại hệ Thiên Nhiên giữ slot lâu nhất nhờ sát thương phép diện rộng tốt, khống chế mạnh và dễ kết hợp với Sứ Giả Thủy Triều, Tam Thái Tử và Hồ Ly Sen Đào.",
    recommendedGear: "Vinh Quang Hiệp Sĩ (ưu tiên Công, Bạo Kích, Tốc Độ)",
    priority: "Đầu tư lâu dài",
    synergyIds: ["su-gia-thuy-trieu", "tam-thai-tu", "ho-ly-sen-dao"],
    skills: [
      {
        name: "Trái Cấm Ma Thuật",
        type: "Tuyệt Kỹ",
        desc: "Phóng quả cầu năng lượng ngọc lục bảo phát nổ diện rộng, gây sát thương phép và làm choáng địch.",
      },
      {
        name: "Bụi Phấn Tinh Linh",
        type: "Chủ Động",
        desc: "Gây sát thương liên tục và làm suy yếu khả năng tấn công của mục tiêu.",
      },
      {
        name: "Cộng Hưởng Tinh Linh",
        type: "Nội Tại / Liên Kết",
        desc: "Tăng sát thương kỹ năng khi đứng trong đội hình cùng hệ Thiên Nhiên.",
      },
    ],
  },
  {
    id: "nguoi-cay",
    name: "Người Cây",
    enName: "Treeguard",
    faction: "nature",
    rarity: "legendary",
    role: "tank",
    roleLabel: "Tanker (Tân Thủ)",
    position: "front",
    positionLabel: "Hàng Trước",
    image: "/images/heroes/thien-nhien/nguoi-cay.png",
    tagline: "Mộc nhân vác thân gỗ — Tanker dễ kiếm đầu game và có đặc tính tăng tốc khai thác Gỗ.",
    summary:
      "Người Cây giúp người chơi Thiên Nhiên giữ hàng trước ở giai đoạn Tân Thủ và Mùa S1 trước khi có Hiền Giả, Hào Sĩ hay Tam Thái Tử. Ngoài ra còn sở hữu đặc tính tăng tốc độ thu thập Gỗ rất hữu ích cho phát triển Pháo Đài.",
    recommendedGear: "Huyết Nộ (nâng vừa đủ giai đoạn đầu)",
    priority: "Tướng chuyển tiếp tân thủ",
    synergyIds: ["tu-si", "phong-hanh-gia", "hien-gia"],
    skills: [
      {
        name: "Đập Thân Cổ Thụ",
        type: "Tuyệt Kỹ",
        desc: "Vung thân gỗ lớn đập xuống mặt đất gây sát thương và hất văng kẻ địch hàng trước.",
      },
      {
        name: "Bọc Dây Leo",
        type: "Chủ Động",
        desc: "Tự tạo lớp giáp tự nhiên giúp giảm sát thương vật lý nhận vào.",
      },
      {
        name: "Đặc Tính Khai Thác Gỗ",
        type: "Nội Tại / Liên Kết",
        desc: "Tăng tốc độ thu thập tài nguyên Gỗ trên bản đồ thế giới.",
      },
    ],
  },
  {
    id: "tu-si",
    name: "Tu Sĩ",
    enName: "Druid",
    faction: "nature",
    rarity: "legendary",
    role: "healer",
    roleLabel: "Hồi Máu · Triệu Hồi",
    position: "back",
    positionLabel: "Hàng Sau",
    image: "/images/heroes/thien-nhien/tu-si.png",
    tagline: "Nữ tu sĩ rừng cổ đại — hồi máu ổn định và gọi gấu rừng hỗ trợ tuyến đầu.",
    summary:
      "Tu Sĩ đảm nhiệm vai trò hồi máu và triệu hồi gấu rừng cho đội hình Thiên Nhiên ở giai đoạn đầu và giữa game, giúp tuyến trước trụ vững trong PvE và săn Dị Quái.",
    recommendedGear: "Huyết Nộ (ưu tiên Hồi Phục, Máu)",
    priority: "Tướng chuyển tiếp tân thủ",
    synergyIds: ["nguoi-cay", "hien-gia", "thieu-nu-rung-xanh"],
    skills: [
      {
        name: "Triệu Hồi Hộ Vệ Rừng",
        type: "Tuyệt Kỹ",
        desc: "Gọi linh thú rừng tham chiến chắn đòn và tấn công kẻ địch tuyến trước.",
      },
      {
        name: "Dòng Suối Chữa Lành",
        type: "Chủ Động",
        desc: "Hồi phục sinh lực cho đồng đội bị thương nặng nhất trên chiến trường.",
      },
      {
        name: "Ân Điển Cổ Thụ",
        type: "Nội Tại / Liên Kết",
        desc: "Tăng hiệu quả hồi máu cho đội hình Thiên Nhiên trong giao tranh kéo dài.",
      },
    ],
  },
  {
    id: "phong-hanh-gia",
    name: "Phong Hành Giả",
    enName: "Windwalker",
    faction: "nature",
    rarity: "legendary",
    role: "damage",
    roleLabel: "Dame Cung Thủ Vật Lý",
    position: "back",
    positionLabel: "Hàng Sau",
    image: "/images/heroes/thien-nhien/phong-hanh-gia.png",
    tagline: "Cung thủ tinh linh gió — bắn nhanh, sát thương đơn mục tiêu tốt đầu game.",
    summary:
      "Phong Hành Giả là xạ thủ hàng sau chuyên gây sát thương vật lý tốc độ cao, thích hợp dùng trong đội hình Thiên Nhiên tân thủ để đánh Boss và vượt ải trước khi chuyển sang dàn tướng Thần Thoại.",
    recommendedGear: "Sức Mạnh Titan (ưu tiên Công, Tốc Đánh, Bạo Kích)",
    priority: "Tướng chuyển tiếp tân thủ",
    synergyIds: ["nguoi-cay", "yeu-tinh", "tu-si"],
    skills: [
      {
        name: "Mưa Tên Bão Tố",
        type: "Tuyệt Kỹ",
        desc: "Bắn liên hoàn nhiều mũi tên năng lượng gió gây sát thương vật lý cao lên mục tiêu.",
      },
      {
        name: "Bước Chân Cơn Gió",
        type: "Chủ Động",
        desc: "Tăng tốc độ đánh và tỉ lệ bạo kích trong thời gian ngắn.",
      },
      {
        name: "Xạ Thủ Rừng Xanh",
        type: "Nội Tại / Liên Kết",
        desc: "Hỗ trợ nguồn sát thương vật lý ổn định ở giai đoạn đầu mùa S1.",
      },
    ],
  },
  {
    id: "nguoi-canh-gac",
    name: "Người Canh Gác",
    enName: "Watcher",
    faction: "nature",
    rarity: "legendary",
    role: "buff",
    roleLabel: "Hỗ Trợ · Khống Chế & Quạ Đen",
    position: "mid",
    positionLabel: "Hàng Giữa",
    image: "/images/heroes/thien-nhien/nguoi-canh-gac.png",
    tagline: "Bù nhìn cánh đồng cùng quạ đen — gây rối đội hình địch & tăng sức chứa quân.",
    summary:
      "Người Canh Gác chuyên khống chế và quấy nhiễu đội hình địch bằng bầy quạ đen, đồng thời có đặc tính tăng sức chứa binh lính rất giá trị cho đội quân hành quân.",
    recommendedGear: "Vinh Quang Hiệp Sĩ (nâng vừa đủ hoặc lấy đặc tính)",
    priority: "Tướng chuyển tiếp tân thủ",
    synergyIds: ["hien-gia", "yeu-tinh", "thieu-nu-rung-xanh"],
    skills: [
      {
        name: "Bầy Quạ Hắc Ám",
        type: "Tuyệt Kỹ",
        desc: "Thả đàn quạ tấn công kẻ địch diện rộng, gây sát thương và hiệu ứng hoảng loạn/làm chậm.",
      },
      {
        name: "Đinh Ba Canh Giữ",
        type: "Chủ Động",
        desc: "Tấn công kẻ địch tiếp cận và giảm hiệu quả tấn công của mục tiêu.",
      },
      {
        name: "Đặc Tính Sức Chứa Quân",
        type: "Nội Tại / Liên Kết",
        desc: "Nâng đặc tính giúp tăng thêm sức chứa quân tối đa cho đội hình xuất chinh.",
      },
    ],
  },
  {
    id: "ho-ly-sen-dao",
    name: "Hồ Ly Sen Đào",
    enName: "Petalis",
    faction: "nature",
    rarity: "mythic",
    role: "buff",
    roleLabel: "Buff · Hỗ Trợ & Dame Phép",
    position: "back",
    positionLabel: "Hàng Sau",
    image: "/images/heroes/thien-nhien/ho-ly-sen-dao.png",
    tagline: "Hồ ly ngự đài sen — buff sức mạnh phép thuật và khuếch đại toàn đội Thiên Nhiên.",
    summary:
      "Hồ Ly Sen Đào là tướng hỗ trợ Thần Thoại cao cấp của hệ Thiên Nhiên. Với đài sen ma thuật, cô vừa buff sức mạnh, tăng tốc độ vận hành kỹ năng vừa bổ trợ sát thương phép tuyệt vời cho Sứ Giả Thủy Triều và Tam Thái Tử ở cuối game.",
    recommendedGear: "Vinh Quang Hiệp Sĩ (ưu tiên Hồi Năng Lượng, Công, Tốc Độ)",
    priority: "Ưu tiên tối đa",
    synergyIds: ["su-gia-thuy-trieu", "tam-thai-tu", "hao-si"],
    skills: [
      {
        name: "Sen Đào Khai Nở",
        type: "Tuyệt Kỹ",
        desc: "Tỏa năng lượng từ đóa sen lam buff mạnh chỉ số chiến đấu cho đồng đội và gây sát thương phép lên địch.",
      },
      {
        name: "Hương Sen Mê Hoặc",
        type: "Chủ Động",
        desc: "Hỗ trợ khống chế kẻ địch và tăng hiệu quả kỹ năng cho dàn chủ lực hệ Thiên Nhiên.",
      },
      {
        name: "Linh Khí Hồ Ly",
        type: "Nội Tại / Liên Kết",
        desc: "Mảnh ghép hoàn thiện đội hình Thiên Nhiên Thần Thoại cùng Sứ Giả Thủy Triều, Tam Thái Tử và Hào Sĩ.",
      },
    ],
  },
];

export const ALL_HEROES: HeroProfile[] = [...LEAGUE_HEROES, ...NATURE_HEROES];
