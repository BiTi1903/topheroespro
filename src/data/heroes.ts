// Dữ liệu Anh Hùng theo 3 Hệ (Liên Minh, Bộ Tộc, Thiên Nhiên) — Top Heroes

export type HeroFactionId = "league" | "horde" | "nature";
export type HeroRarity = "mythic" | "legendary" | "pending";
export type HeroRole = "tank" | "damage" | "buff" | "healer" | "pending";
/** Vị trí gợi ý, có thể đổi tự do khi lập đội. */
export type HeroPosition = "front" | "middle" | "back" | "pending";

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
  name: string;
  skill: string;
  description: string;
  milestones: Record<5 | 10 | 15 | 20, string>;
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
  image: string;
  tagline: string;
  summary: string;
  recommendedGear?: string;
  priority?: "Ưu tiên tối đa" | "Đầu tư lâu dài" | "Anh Hùng chuyển tiếp tân thủ";
  synergyIds: string[];
  skills: HeroSkill[];
  heroicSpirit?: HeroSpiritInfo;
  exclusiveGear?: HeroExclusiveGearInfo;
  /** Hình tham khảo từ trang phục tướng, chưa có ảnh trang bị để đối chiếu. */
  gearConcept?: string;
}

export const ROLE_META: Record<HeroRole, { label: string; badgeCls: string }> = {
  pending: { label: "Chờ xác minh", badgeCls: "bg-slate-100 text-slate-700" },
  tank: { label: "Tanker", badgeCls: "bg-sky-100 text-sky-800" },
  damage: { label: "Dame", badgeCls: "bg-rose-100 text-rose-800" },
  buff: { label: "Buff / Hỗ Trợ", badgeCls: "bg-amber-100 text-amber-900" },
  healer: { label: "Hồi Máu / Buff", badgeCls: "bg-emerald-100 text-emerald-800" },
};

export const POSITION_META: Record<HeroPosition, { label: string; en: string }> = {
  pending: { label: "Tùy chọn", en: "Flexible" },
  front: { label: "Hàng Trước", en: "Front" },
  middle: { label: "Hàng Giữa", en: "Middle" },
  back: { label: "Hàng Sau", en: "Back" },
};

export const RARITY_META: Record<HeroRarity, { label: string; badgeCls: string }> = {
  pending: { label: "Mới cập nhật", badgeCls: "bg-teal-100 text-teal-900" },
  mythic: { label: "Thần Thoại", badgeCls: "bg-red-600 text-white" },
  legendary: { label: "Huyền Thoại", badgeCls: "bg-gradient-to-b from-[#ffe7a8] to-[#e9b54f] text-[#4a2f04]" },
};

export const LEAGUE_HEROES: HeroProfile[] = [
  {
    id: "nu-hau-lyly",
    name: "Nữ Hầu LyLy",
    enName: "Maid Lily",
    faction: "league",
    rarity: "pending",
    role: "pending",
    roleLabel: "Vai trò chờ xác minh",
    position: "pending",
    image: "/images/heroes/lien-minh/nu-hau-lyly.png",
    tagline: "Nữ hầu tóc tím của Liên Minh với chiếc rìu hình trái tim.",
    summary:
      "Thợ Làm Bánh giúp LyLy giảm sát thương đánh thường, còn Bạch Tuộc Ngọt Ngào giúp giảm sát thương kỹ năng. Để mở thêm 8% trị liệu cho LyLy, hãy kích hoạt Tín Ngưỡng Bí Mật của Linh Sư Hắc Ám.",
    synergyIds: [],
    skills: [],
  },
  {
    id: "thanh-do",
    name: "Thánh Đồ",
    enName: "Paragon",
    faction: "league",
    rarity: "mythic",
    role: "damage",
    roleLabel: "Dame Chủ Lực · Buff Công",
    position: "back",
    image: "/images/heroes/lien-minh/thanh-do.png",
    exclusiveGear: {
      name: "Chính Nghĩa Bất Bại",
      skill: "Cuộc Chiến Chính Nghĩa",
      description: "Khi tấn công thường, có 30% cơ hội gây một lần sát thương bằng 100% Tấn Công của Thánh Đồ. Sát thương có thể nhảy thêm 2 lần, ưu tiên chọn Anh Hùng làm mục tiêu.",
      milestones: {
        5: "Sát thương kỹ năng tăng 10%.",
        10: "Tỷ lệ kích hoạt tăng 10%, hệ số sát thương kỹ năng tăng 50%. Mục tiêu trúng đòn giảm 45% lượng trị liệu nhận được trong 3 giây.",
        15: "Khi bắt đầu chiến đấu, tăng 10% Tấn Công cho tất cả Anh Hùng Liên Minh phe ta.",
        20: "Mọi đòn tấn công của Thánh Đồ đều có thể kích hoạt hiệu ứng này, trừ hiệu ứng thiêu đốt. Tỷ lệ kích hoạt tăng thêm 10%, hệ số sát thương tăng thêm 70% và sát thương có thể nhảy thêm 2 lần.",
      },
    },
    tagline: "Nữ kỵ sĩ phất cờ đỏ — đầu tàu sát thương & buff công toàn đội Liên Minh.",
    summary:
      "Thánh Đồ là chủ lực sát thương hàng sau không thể thiếu của đội hình Liên Minh cuối game. Vừa gây sát thương diện rộng mạnh mẽ, vừa cộng thêm chỉ số tấn công liên tục cho cả đội và kích hoạt liên kết bộ ba cùng Công Chúa Tường Vi & Giám Mục.",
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
        desc: "Tăng tấn công ổn định cho đồng đội cùng hệ và hỗ trợ hút máu giúp trụ vững ở hàng sau.",
      },
      {
        name: "Liên Kết Liên Minh",
        type: "Nội Tại / Liên Kết",
        desc: "Khi ra trận cùng Công Chúa Tường Vi và Giám Mục sẽ kích hoạt cộng hưởng chỉ số lớn cho cả đội hình.",
      },
    ],
  },
  {
    id: "cong-chua-tuong-vy",
    name: "Công Chúa Tường Vi",
    enName: "Rose Princess",
    faction: "league",
    rarity: "mythic",
    role: "tank",
    roleLabel: "Tanker · Đỡ Đòn & Dame",
    position: "front",
    image: "/images/heroes/lien-minh/cong-chua-tuong-vy.png",
    exclusiveGear: {
      name: "Thời Đại Anh Hùng",
      skill: "Bảo Vệ Kiên Định",
      description: "Tạo khiên bằng 5% HP tối đa cho tất cả đồng đội. Khiên hấp thụ 65% mỗi đòn tấn công, kéo dài 8 giây và cộng dồn tối đa 3 lần. Anh Hùng Liên Minh nhận gấp đôi giá trị khiên. Thời gian hồi chiêu là 12 giây.",
      milestones: {
        5: "Sát thương bạo kích kỹ năng tăng 15%.",
        10: "Mỗi khi có 1 Anh Hùng địch hoặc Vật Triệu Hồi tử trận xung quanh bản thân, lập tức thi triển 1 lần Bảo Vệ Kiên Định.",
        15: "Khi bắt đầu chiến đấu, tăng 20% HP cho tất cả Anh Hùng Liên Minh phe ta.",
        20: "Tăng giá trị khiên lên 5%. Khi kích hoạt, cung cấp 20% kháng bạo kích và giảm 15% sát thương bạo kích.",
      },
    },
    tagline: "Lá chắn hoàng gia hàng đầu — vừa cực trâu vừa chém sát thương theo Máu.",
    summary:
      "Công Chúa Tường Vi là Tanker Thần Thoại số 1 của hệ Liên Minh. Kỹ năng tỷ lệ theo Máu tối đa giúp cô vừa chống chịu tuyến đầu cực bền, kháng bạo kích cao, vừa tạo giáp và gây sát thương đáng kể. Là Anh Hùng nên ưu tiên nâng Trang Bị Độc Quyền sớm nhất.",
    recommendedGear: "Huyết Nộ (ưu tiên Máu, Thủ, Kháng Bạo)",
    priority: "Ưu tiên tối đa",
    synergyIds: ["tham-phan", "thanh-do", "giam-muc"],
    skills: [
      {
        name: "Đại Kiếm Tường Vi",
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
    position: "middle",
    image: "/images/heroes/lien-minh/tu-nu.png",
    gearConcept: "Trượng của Tu Nữ",
    tagline: "Vú em hồi máu chủ lực duy nhất của hệ Liên Minh, giữ tuyến trước bền bỉ.",
    summary:
      "Tu Nữ đảm nhiệm vai trò hồi máu duy trì cho cả đội hình trong các trận PvE dài hơi lẫn chiến trường liên minh. Rất quan trọng từ đầu đến giữa game giúp Công Chúa Tường Vi và Thẩm Phán trụ vững trước các đợt giao tranh nhiều nhịp.",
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
    position: "middle",
    image: "/images/heroes/lien-minh/thi-nhan.png",
    gearConcept: "Đàn của Thi Nhân",
    tagline: "Nhạc sĩ tăng tốc đánh, khích lệ sĩ khí và hỗ trợ quay chiêu cực mạnh.",
    summary:
      "Thi Nhân là hỗ trợ đa năng hàng giữa giúp tăng tốc đánh, sĩ khí và nhịp xả chiêu cho toàn đội. Khi được Thức Tỉnh và đi cùng Thợ Phép, Thi Nhân cực kỳ lợi hại trong PvP cuối game; ngoài ra còn có đặc tính tăng tốc độ xây dựng Pháo Đài.",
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
    image: "/images/heroes/lien-minh/tham-phan.png",
    exclusiveGear: {
      name: "Xét Xử",
      skill: "Lãnh Địa Công Bằng",
      description: "Khi Thẩm Phán tấn công, tạo một khu vực quanh bản thân. Tất cả Anh Hùng phe ta trong phạm vi được giảm sát thương bằng 6% Tấn Công của Thẩm Phán. Duy trì 3 giây, hồi chiêu 10 giây.",
      milestones: {
        5: "Giảm thêm 15% sát thương đòn đánh thường.",
        10: "Thời gian duy trì khu vực Công Bằng tăng thêm 2 giây, hiệu ứng giảm sát thương tăng thêm 6%.",
        15: "Khi bắt đầu chiến đấu, tăng 4% Giảm Sát Thương và 10% HP cho tất cả Anh Hùng Liên Minh phe ta.",
        20: "Giảm 1 giây hồi chiêu của khu vực Công Bằng và tăng phạm vi. Mỗi giây, gây sát thương bằng 120% Tấn Công lên kẻ địch trong phạm vi.",
      },
    },
    tagline: "Bức tường thép hệ Liên Minh — Đỡ Đòn cao, búa choáng và bảo kê tuyến sau.",
    summary:
      "Thẩm Phán là Tanker Huyền Thoại đáng đầu tư lâu dài nhất của Liên Minh, sánh đôi hoàn hảo cùng Công Chúa Tường Vi ở hàng trước. Sở hữu chỉ số Đỡ Đòn cao, giáp dày và khống chế tốt; khi Thức Tỉnh sức chống chịu không thua kém Anh Hùng Thần Thoại.",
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
    position: "back",
    image: "/images/heroes/lien-minh/giam-muc.png",
    exclusiveGear: {
      name: "Thánh Ước Ánh Sáng",
      skill: "Thánh Quang",
      description: "Đòn tấn công kỹ năng của Giám Mục gắn dấu Thánh Quang lên mục tiêu, giảm 2% Phòng Thủ của mục tiêu (mỗi cộng dồn giảm tối đa 600 điểm). Dấu kéo dài 8 giây và cộng dồn tối đa 10 lần.",
      milestones: {
        5: "Sát thương kỹ năng tăng 10%.",
        10: "Hiệu ứng giảm Phòng Thủ tăng thêm 2% (mỗi cộng dồn giảm tối đa 1.500 điểm). Mọi đòn tấn công của Giám Mục đều gắn dấu Thánh Quang.",
        15: "Khi bắt đầu chiến đấu, tăng 10% Tấn Công cho tất cả Anh Hùng Liên Minh phe ta.",
        20: "Hiệu ứng giảm Phòng Thủ tăng thêm 2% (mỗi cộng dồn giảm tối đa 2.500 điểm). Mỗi cộng dồn Thánh Quang giảm 2% thuộc tính “Tăng Sát Thương” của mục tiêu.",
      },
    },
    tagline: "Pháp sư thánh điển — dọn lính triệu hồi & xả sát thương phép diện rộng.",
    summary:
      "Giám Mục là Anh Hùng Thần Thoại hàng sau chuyên sát thương phép diện rộng và đặc biệt hiệu quả khi đối đầu đội hình triệu hồi hệ Thiên Nhiên. Là mảnh ghép kích hoạt liên kết bộ ba cùng Công Chúa Tường Vi và Thánh Đồ.",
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
        desc: "Kích hoạt cộng hưởng hệ Liên Minh cùng Thánh Đồ và Công Chúa Tường Vi để tăng tổng sát thương đội.",
      },
    ],
  },
  {
    id: "phap-su-lua",
    name: "Pháp Sư Lửa",
    enName: "Pyromancer",
    faction: "league",
    rarity: "legendary",
    role: "damage",
    roleLabel: "Sát thương phép",
    position: "back",
    image: "/images/heroes/lien-minh/phap-su-lua.png",
    exclusiveGear: {
      name: "Hơi Thở Rồng",
      skill: "Hơi Thở Rồng Bất Định",
      description: "Khi thi triển kỹ năng, có 70% cơ hội gọi 1 Cột Lửa ngẫu nhiên, gây sát thương bằng 60% Tấn Công cho 2 mục tiêu ngẫu nhiên trong phạm vi.",
      milestones: {
        5: "Sát thương bạo kích kỹ năng tăng 15%.",
        10: "Sát thương Cột Lửa tăng 60%, phạm vi tấn công tăng và số mục tiêu tối đa tăng 1. Gây thêm 300% sát thương cho Vật Triệu Hồi.",
        15: "Trong chiến đấu, tăng 10% Tấn Công cho tất cả Anh Hùng Liên Minh phe ta.",
        20: "Sát thương Cột Lửa tăng 60%. Có 35% cơ hội thi triển thêm một Cột Lửa giống hệt.",
      },
    },
    tagline: "Pháp sư áo đỏ với hai ngọn lửa trên tay.",
    summary: "Thử xếp Pháp Sư Lửa ở hàng sau bên cạnh Thánh Đồ. Đặt Tu Nữ và Thi Nhân ở giữa để hỗ trợ hai Anh Hùng gây sát thương.",
    recommendedGear: "Ưu tiên trang bị tăng tấn công.",
    priority: "Anh Hùng chuyển tiếp tân thủ",
    synergyIds: ["thanh-do", "tu-nu", "thi-nhan"],
    skills: [],
  },
  {
    id: "chiem-tinh",
    name: "Nhà Chiêm Tinh",
    enName: "Astrologer",
    faction: "league",
    rarity: "legendary",
    role: "damage",
    roleLabel: "Dame Phép (Tân Thủ)",
    position: "back",
    image: "/images/heroes/lien-minh/chiem-tinh.png",
    exclusiveGear: {
      name: "Tinh Hà",
      skill: "Dấu Ấn Trời Sao",
      description: "Gắn 1 Dấu Ấn lên 1 Anh Hùng địch ngẫu nhiên. Dấu Ấn phát nổ khi mục tiêu nhận sát thương, gây sát thương bằng 125% Tấn Công của Nhà Chiêm Tinh. Dấu tồn tại tối đa 6 giây, hồi chiêu 8 giây.",
      milestones: {
        5: "Sát thương bạo kích kỹ năng tăng 15%.",
        10: "Hồi chiêu Dấu Ấn Trời Sao giảm 2 giây. Số mục tiêu được đánh dấu tăng thêm 1. Tấn Công của Anh Hùng bị đánh dấu giảm 15% cho đến khi Dấu Ấn phát nổ.",
        15: "Trong chiến đấu, tăng 10% Tấn Công cho tất cả Anh Hùng Liên Minh phe ta.",
        20: "Hệ số sát thương của Dấu Ấn tăng thêm 125%. Khi nổ, Dấu Ấn làm choáng mục tiêu 0,5 giây.",
      },
    },
    tagline: "Pháp sư tinh tú hàng sau — dễ kiếm đầu game cho đội hình Liên Minh tân thủ.",
    summary:
      "Chiêm Tinh là pháp sư gây sát thương phép hàng sau dễ sở hữu trong giai đoạn đầu mùa S1. Phù hợp đi cùng Người Giữ Bí Mật và Tu Nữ ở đội hình tân thủ, sau đó nên chuyển dần tài nguyên sang dàn Thần Thoại như Thánh Đồ, Giám Mục và Thợ Phép.",
    recommendedGear: "Vinh Quang Hiệp Sĩ (chỉ nâng vừa đủ giai đoạn đầu)",
    priority: "Anh Hùng chuyển tiếp tân thủ",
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
        desc: "Dùng tốt để lấp đủ 6 Anh Hùng cùng hệ Liên Minh ở đầu game; không nên dồn quá nhiều Mảnh Vạn Năng.",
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
    image: "/images/heroes/lien-minh/nguoi-giu-bi-mat.png",
    exclusiveGear: {
      name: "0 Độ Tuyệt Đối",
      skill: "Tường Băng Giá",
      description: "Cứ 12 giây, tạo khiên cho 3 Anh Hùng phe ta ngẫu nhiên. Khiên bằng 180% Tấn Công của Người Giữ Bí Mật, duy trì 10 giây và hấp thụ 50% sát thương phải chịu mỗi lần.",
      milestones: {
        5: "Hiệu ứng giảm sát thương kỹ năng tăng 15%.",
        10: "Giá trị khiên tăng thêm 40%. Anh Hùng có khiên nhận 15% Giảm Sát Thương Kỹ Năng.",
        15: "Khi bắt đầu chiến đấu, tăng 10% Tăng Sát Thương và 10% HP cho tất cả Anh Hùng Liên Minh phe ta.",
        20: "Giá trị hấp thụ của khiên tăng thêm 80%, áp dụng cho tất cả Anh Hùng phe ta. Khi Người Giữ Bí Mật thi triển Tất Sát, lập tức thi triển 1 lần Tường Băng Giá.",
      },
    },
    tagline: "Kiếm sĩ tuyến đầu dễ mở sớm — câm lặng 2 giây & dựng khiên chống phép.",
    summary:
      "Người Giữ Bí Mật là Tanker Huyền Thoại đầu tiên người chơi dễ mở khóa ở quán rượu. Sở hữu tuyệt kỹ câm lặng địch 2 giây và khiên giảm sát thương kỹ năng, rất hữu ích gánh hàng trước cùng Thẩm Phán trước khi thay bằng Công Chúa Tường Vi.",
    recommendedGear: "Huyết Nộ (ưu tiên Máu, Giảm Sát Thương Kỹ Năng)",
    priority: "Anh Hùng chuyển tiếp tân thủ",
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
        desc: "Có đặc tính tăng tốc độ hành quân PvP; giai đoạn sau nên nhường vị trí hàng trước cho Công Chúa Tường Vi.",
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
    position: "middle",
    image: "/images/heroes/lien-minh/tho-phep.png",
    exclusiveGear: {
      name: "Hỏa Thần Tư",
      skill: "Đồng Tâm",
      description: "Khi bắt đầu chiến đấu, Thợ Phép đồng bộ với Anh Hùng có Tấn Công cao nhất (trừ bản thân), ban cho đồng đội đó 12% Tấn Công và HP của Thợ Phép. Nếu đồng đội này tử trận, chọn một Anh Hùng khác để đồng bộ sau 6 giây.",
      milestones: {
        5: "Tăng Tấn Công thêm 10%.",
        10: "Đồng bộ tăng thêm 6% Tấn Công và HP. Thời gian chuyển sang Anh Hùng đồng bộ kế tiếp giảm 1 giây.",
        15: "Khi bắt đầu chiến đấu, tăng 10% Tấn Công cho tất cả Anh Hùng Liên Minh phe ta.",
        20: "Đồng bộ tăng thêm 7% Tấn Công và HP. Nếu Anh Hùng đồng bộ tử trận, Thợ Phép dùng xung kích làm choáng tất cả kẻ địch ở gần trong 2 giây.",
      },
    },
    tagline: "Thiên tài cơ khí — giảm hồi chiêu toàn đội, nâng tốc độ xả tuyệt kỹ lên tầm mới.",
    summary:
      "Thợ Phép là quân bài hỗ trợ Thần Thoại cực kỳ giá trị của hệ Liên Minh. Khả năng giảm 15% thời gian hồi chiêu cho toàn đội giúp Công Chúa Tường Vi, Thánh Đồ và Giám Mục quay vòng tuyệt kỹ nhanh vượt trội trong mọi trận KvK và PvP.",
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
        desc: "Kết hợp cùng Thi Nhân tạo bộ đôi hỗ trợ hàng giữa tối ưu cho đội hình Liên Minh cuối game.",
      },
    ],
  },
];

export const NATURE_HEROES: HeroProfile[] = [
  {
    id: "trinh-sat-rai-nam",
    name: "Trinh Sát Rải Nấm",
    enName: "Mushroom Scout",
    faction: "nature",
    rarity: "pending",
    role: "pending",
    roleLabel: "Vai trò chờ xác minh",
    position: "pending",
    image: "/images/heroes/thien-nhien/trinh-sat-rai-nam.png",
    tagline: "Chú sóc trinh sát với chiếc mũ lá và cặp kính đồng.",
    summary:
      "Trinh Sát Rải Nấm là Anh Hùng mới của hệ Thiên Nhiên. Bạn có thể nhận ra chú sóc qua chiếc đuôi xù, khăn quàng đỏ chấm trắng và những cây nấm nhỏ trên lưng.",
    synergyIds: [],
    skills: [],
  },
  {
    id: "su-gia-thuy-trieu",
    name: "Sứ Giả Thủy Triều",
    enName: "Tidecaller",
    faction: "nature",
    rarity: "mythic",
    role: "damage",
    roleLabel: "Dame Triệu Hồi · Hồi Máu",
    position: "back",
    image: "/images/heroes/thien-nhien/su-gia-thuy-trieu.png",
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
    image: "/images/heroes/thien-nhien/tam-thai-tu.png",
    tagline: "Phong Hỏa Luân bùng cháy — đấu sĩ tuyến đầu vừa trâu vừa thiêu đốt diện rộng.",
    summary:
      "Tam Thái Tử là Anh Hùng Thần Thoại hàng trước đa năng bậc nhất hệ Thiên Nhiên. Sở hữu khả năng chống chịu mạnh mẽ kết hợp sát thương lửa dồn dập, giúp hệ Thiên Nhiên không bị thiếu sát thương tuyến đầu khi đối đầu Bộ Tộc và Liên Minh.",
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
    position: "middle",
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
    position: "back",
    image: "/images/heroes/thien-nhien/yeu-tinh.png",
    tagline: "Tinh linh cánh bướm — sát thương phép ổn định kèm khống chế cực khó chịu.",
    summary:
      "Yêu Tinh là một trong những Anh Hùng Huyền Thoại hệ Thiên Nhiên giữ slot lâu nhất nhờ sát thương phép diện rộng tốt, khống chế mạnh và dễ kết hợp với Sứ Giả Thủy Triều, Tam Thái Tử và Hồ Ly Sen Đào.",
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
    image: "/images/heroes/thien-nhien/nguoi-cay.png",
    tagline: "Mộc nhân vác thân gỗ — Tanker dễ kiếm đầu game và có đặc tính tăng tốc khai thác Gỗ.",
    summary:
      "Người Cây giúp người chơi Thiên Nhiên giữ hàng trước ở giai đoạn Tân Thủ và Mùa S1 trước khi có Hiền Giả, Hào Sĩ hay Tam Thái Tử. Ngoài ra còn sở hữu đặc tính tăng tốc độ thu thập Gỗ rất hữu ích cho phát triển Pháo Đài.",
    recommendedGear: "Huyết Nộ (nâng vừa đủ giai đoạn đầu)",
    priority: "Anh Hùng chuyển tiếp tân thủ",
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
    position: "middle",
    image: "/images/heroes/thien-nhien/tu-si.png",
    tagline: "Nữ tu sĩ rừng cổ đại — hồi máu ổn định và gọi gấu rừng hỗ trợ tuyến đầu.",
    summary:
      "Tu Sĩ đảm nhiệm vai trò hồi máu và triệu hồi gấu rừng cho đội hình Thiên Nhiên ở giai đoạn đầu và giữa game, giúp tuyến trước trụ vững trong PvE và săn Dị Quái.",
    recommendedGear: "Huyết Nộ (ưu tiên Hồi Phục, Máu)",
    priority: "Anh Hùng chuyển tiếp tân thủ",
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
    image: "/images/heroes/thien-nhien/phong-hanh-gia.png",
    tagline: "Cung thủ tinh linh gió — bắn nhanh, sát thương đơn mục tiêu tốt đầu game.",
    summary:
      "Phong Hành Giả là xạ thủ hàng sau chuyên gây sát thương vật lý tốc độ cao, thích hợp dùng trong đội hình Thiên Nhiên tân thủ để đánh Boss và vượt ải trước khi chuyển sang dàn Anh Hùng Thần Thoại.",
    recommendedGear: "Sức Mạnh Titan (ưu tiên Công, Tốc Đánh, Bạo Kích)",
    priority: "Anh Hùng chuyển tiếp tân thủ",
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
    position: "back",
    image: "/images/heroes/thien-nhien/nguoi-canh-gac.png",
    tagline: "Bù nhìn cánh đồng cùng quạ đen — gây rối đội hình địch & tăng sức chứa quân.",
    summary:
      "Người Canh Gác chuyên khống chế và quấy nhiễu đội hình địch bằng bầy quạ đen, đồng thời có đặc tính tăng sức chứa binh lính rất giá trị cho đội quân hành quân.",
    recommendedGear: "Vinh Quang Hiệp Sĩ (nâng vừa đủ hoặc lấy đặc tính)",
    priority: "Anh Hùng chuyển tiếp tân thủ",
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
    position: "middle",
    image: "/images/heroes/thien-nhien/ho-ly-sen-dao.png",
    tagline: "Hồ ly ngự đài sen — buff sức mạnh phép thuật và khuếch đại toàn đội Thiên Nhiên.",
    summary:
      "Hồ Ly Sen Đào là Anh Hùng hỗ trợ Thần Thoại cao cấp của hệ Thiên Nhiên. Với đài sen ma thuật, cô vừa buff sức mạnh, tăng tốc độ vận hành kỹ năng vừa bổ trợ sát thương phép tuyệt vời cho Sứ Giả Thủy Triều và Tam Thái Tử ở cuối game.",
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

export const HORDE_HEROES: HeroProfile[] = [
  {
    id: "hoang-tu-sa-mac",
    name: "Hoàng Tử Sa Mạc",
    enName: "Desert Prince",
    faction: "horde",
    rarity: "mythic",
    role: "tank",
    roleLabel: "Tanker Chủ Lực · Sát Thương",
    position: "front",
    image: "/images/heroes/bo-toc/hoang-tu-sa-mac.png",
    tagline: "Hoàng tử song đao sa mạc — lá chắn Thần Thoại số 1 kiêm đấu sĩ càn lướt của hệ Bộ Tộc.",
    summary:
      "Hoàng Tử Sa Mạc là trụ cột hàng trước không thể thiếu của hệ Bộ Tộc. Không chỉ sở hữu độ chống chịu và lá chắn cực dày, anh còn gây lượng sát thương diện rộng lớn và tự hồi phục bền bỉ trong giao tranh dài hơi.",
    recommendedGear: "Huyết Nộ (ưu tiên Máu, Giảm Sát Thương, Phòng Thủ)",
    priority: "Ưu tiên tối đa",
    synergyIds: ["nha-luyen-thu", "du-si", "phu-thuy", "thanh-nu-gio-bao"],
    skills: [
      {
        name: "Bão Cát Song Đao",
        type: "Tuyệt Kỹ",
        desc: "Chém xoáy song đao hoàng kim tạo bão cát gây sát thương lớn phía trước, đồng thời kích hoạt giáp bảo hộ và hồi phục.",
      },
      {
        name: "Uy Quyền Vương Tử",
        type: "Chủ Động",
        desc: "Tăng mạnh giảm sát thương nhận vào và phản công kẻ địch tấn công tuyến đầu.",
      },
      {
        name: "Huyết Thống Bộ Tộc",
        type: "Nội Tại / Liên Kết",
        desc: "Khuếch đại sức chống chịu khi kết hợp cùng Nhà Luyện Thú, Du Sĩ và Thánh Nữ Gió Bão.",
      },
    ],
  },
  {
    id: "shaman",
    name: "Shaman",
    enName: "Shaman",
    faction: "horde",
    rarity: "legendary",
    role: "healer",
    roleLabel: "Hồi Máu · Buff Chiến Trận",
    position: "middle",
    image: "/images/heroes/bo-toc/shaman.png",
    tagline: "Nữ pháp sư trống sói — nguồn hồi máu ổn định và gọi sói hỗ trợ cho Bộ Tộc đầu game.",
    summary:
      "Shaman là Anh Hùng hồi máu Huyền Thoại dễ tiếp cận nhất của hệ Bộ Tộc. Cô giữ máu cho tuyến đầu rất tốt ở giai đoạn Tân Thủ và Mùa S1–S2 trước khi bạn hoàn thiện Phù Thủy hoặc Linh Sư Hắc Ám.",
    recommendedGear: "Huyết Nộ (ưu tiên Hồi Phục, Máu, Tốc Độ)",
    priority: "Anh Hùng chuyển tiếp tân thủ",
    synergyIds: ["hoang-tu-sa-mac", "dau-si-man-ro", "thuat-si"],
    skills: [
      {
        name: "Nhịp Trống Linh Hồn",
        type: "Tuyệt Kỹ",
        desc: "Gõ trống bộ tộc hồi máu diện rộng cho toàn đội và kích thích sĩ khí chiến đấu.",
      },
      {
        name: "Linh Sói Hộ Mệnh",
        type: "Chủ Động",
        desc: "Triệu hồi tinh linh sói quấy rối kẻ địch và giảm áp lực sát thương cho hàng trước.",
      },
      {
        name: "Phúc Lành Thảo Nguyên",
        type: "Nội Tại / Liên Kết",
        desc: "Tăng hiệu quả hồi phục cho các Anh Hùng hệ Bộ Tộc trong cùng đội hình.",
      },
    ],
  },
  {
    id: "giao-quan-kiem-thuat",
    name: "Giáo Quan Kiếm Thuật",
    enName: "Swordmaster",
    faction: "horde",
    rarity: "legendary",
    role: "tank",
    roleLabel: "Tanker · Đấu Sĩ Cận Chiến",
    position: "front",
    image: "/images/heroes/bo-toc/giao-quan-kiem-thuat.png",
    tagline: "Chiến binh giáp bọ cánh cứng đỏ — tiên phong cận chiến bền bỉ ở giai đoạn đầu và giữa game.",
    summary:
      "Giáo Quan Kiếm Thuật là Tanker Huyền Thoại giữ tuyến đầu chắc chắn cho đội hình Bộ Tộc trước khi mở đủ bộ đôi Thần Thoại Hoàng Tử Sa Mạc và Nhà Luyện Thú.",
    recommendedGear: "Huyết Nộ (ưu tiên Phòng Thủ, Máu)",
    priority: "Anh Hùng chuyển tiếp tân thủ",
    synergyIds: ["hoang-tu-sa-mac", "dau-si-man-ro", "shaman"],
    skills: [
      {
        name: "Thương Trảm Xung Phong",
        type: "Tuyệt Kỹ",
        desc: "Lao vào hàng trước vung trọng thương gây sát thương và hất văng kẻ địch.",
      },
      {
        name: "Giáp Trùng Cứng Cáp",
        type: "Chủ Động",
        desc: "Cường hóa phòng thủ và giảm sát thương vật lý nhận vào trong giao tranh.",
      },
      {
        name: "Kỷ Luật Chiến Binh",
        type: "Nội Tại / Liên Kết",
        desc: "Tăng chỉ số sinh tồn cho tuyến đầu khi đi cùng đội hình Bộ Tộc.",
      },
    ],
  },
  {
    id: "thuat-si",
    name: "Thuật Sĩ",
    enName: "Warlock",
    faction: "horde",
    rarity: "legendary",
    role: "buff",
    roleLabel: "Buff Công · Hút Máu",
    position: "back",
    image: "/images/heroes/bo-toc/thuat-si.png",
    tagline: "Cú pháp sư trượng sọ — khuếch đại sát thương toàn đội và nguyền rủa làm suy yếu địch.",
    summary:
      "Thuật Sĩ là Anh Hùng hỗ trợ Huyền Thoại rất đáng dùng của hệ Bộ Tộc nhờ khả năng buff tấn công, tăng tốc độ ra đòn và hút máu cho đồng đội. Rất hữu ích cả khi đi PvE, đánh trùm lẫn đội hình PvP giai đoạn giữa game.",
    recommendedGear: "Vinh Quang Hiệp Sĩ (ưu tiên Hồi Năng Lượng, Công)",
    priority: "Đầu tư lâu dài",
    synergyIds: ["du-si", "hoang-tu-sa-mac", "thay-dong", "phu-thuy"],
    skills: [
      {
        name: "Khế Ước Huyết Thuật",
        type: "Tuyệt Kỹ",
        desc: "Tăng mạnh tấn công và khả năng hút máu cho toàn đội Bộ Tộc trong thời gian giao tranh.",
      },
      {
        name: "Lời Nguyền Hắc Ám",
        type: "Chủ Động",
        desc: "Gắn ấn nguyền rủa lên mục tiêu, làm tăng sát thương kẻ địch phải chịu.",
      },
      {
        name: "Bí Thuật Cổ Xưa",
        type: "Nội Tại / Liên Kết",
        desc: "Tăng tốc độ hồi năng lượng và sát thương kỹ năng cho đồng đội cùng hệ.",
      },
    ],
  },
  {
    id: "phu-thuy",
    name: "Phù Thủy",
    enName: "Witch",
    faction: "horde",
    rarity: "mythic",
    role: "healer",
    roleLabel: "Hồi Máu · Khống Chế Hoảng Sợ",
    position: "middle",
    image: "/images/heroes/bo-toc/phu-thuy.png",
    tagline: "Nữ phù thủy linh hồn — hồi máu cực khỏe kèm hiệu ứng hoảng sợ phá đội hình đối thủ.",
    summary:
      "Phù Thủy là hỗ trợ Thần Thoại hàng đầu của hệ Bộ Tộc. Cô vừa cung cấp lượng hồi phục và lá chắn lớn giúp đội hình trụ giao tranh dài, vừa tung hiệu ứng hoảng sợ (Fear) làm gián đoạn chuỗi kỹ năng của đối phương.",
    recommendedGear: "Huyết Nộ hoặc Vinh Quang Hiệp Sĩ (ưu tiên Hồi Năng Lượng, Máu)",
    priority: "Ưu tiên tối đa",
    synergyIds: ["hoang-tu-sa-mac", "du-si", "nha-luyen-thu", "thanh-nu-gio-bao"],
    skills: [
      {
        name: "Linh Hồn Hồi Sinh",
        type: "Tuyệt Kỹ",
        desc: "Phóng năng lượng linh hồn xanh hồi máu mạnh cho đồng đội và gây hiệu ứng hoảng sợ lên kẻ địch.",
      },
      {
        name: "Ngọn Lửa Hắc Linh",
        type: "Chủ Động",
        desc: "Gây sát thương phép lên địch đồng thời chuyển hóa thành giáp bảo hộ cho đồng minh thấp máu.",
      },
      {
        name: "Quyền Năng Phù Thủy",
        type: "Nội Tại / Liên Kết",
        desc: "Tăng mạnh khả năng sống sót và hiệu quả hồi phục cho toàn bộ đội hình Bộ Tộc.",
      },
    ],
  },
  {
    id: "thay-dong",
    name: "Thầy Đồng",
    enName: "Soulmancer",
    faction: "horde",
    rarity: "legendary",
    role: "buff",
    roleLabel: "Buff · Liên Kết Chia Sẻ Sát Thương",
    position: "middle",
    image: "/images/heroes/bo-toc/thay-dong.png",
    tagline: "Linh miêu dẫn hồn — chia sẻ sát thương, tạo giáp và khuếch đại sức mạnh trong PvP.",
    summary:
      "Thầy Đồng là Anh Hùng hỗ trợ chiến thuật độc đáo bậc nhất của hệ Bộ Tộc. Nhờ cơ chế liên kết linh hồn chia sẻ sát thương và tăng cường tấn công khi đồng đội chịu đòn, anh giữ slot rất lâu thậm chí trong nhiều đội hình Bộ Tộc cuối game.",
    recommendedGear: "Huyết Nộ (ưu tiên Máu, Giảm Sát Thương, Hồi Năng Lượng)",
    priority: "Đầu tư lâu dài",
    synergyIds: ["hoang-tu-sa-mac", "nha-luyen-thu", "du-si", "linh-su-hac-am"],
    skills: [
      {
        name: "Liên Kết Linh Hồn",
        type: "Tuyệt Kỹ",
        desc: "Kết nối linh hồn đồng đội để chia sẻ sát thương gánh chịu, giúp tuyến trước và chủ lực khó bị sốc chết.",
      },
      {
        name: "Hiến Tế Sức Mạnh",
        type: "Chủ Động",
        desc: "Chuyển hóa sát thương nhận vào thành buff tấn công và lá chắn cho toàn đội.",
      },
      {
        name: "Bản Năng Linh Miêu",
        type: "Nội Tại / Liên Kết",
        desc: "Tăng độ bền và sức bùng nổ của đội hình Bộ Tộc trong các trận PvP kéo dài.",
      },
    ],
  },
  {
    id: "tho-san-hoang-da",
    name: "Thợ Săn Hoang Dã",
    enName: "Wilderness Hunter",
    faction: "horde",
    rarity: "legendary",
    role: "damage",
    roleLabel: "Dame Chính (Giai Đoạn Đầu)",
    position: "back",
    image: "/images/heroes/bo-toc/tho-san-hoang-da.png",
    tagline: "Nữ thợ săn phóng lao — sát thương đơn mục tiêu mạnh mẽ cho đội hình Bộ Tộc đầu game.",
    summary:
      "Thợ Săn Hoang Dã đảm nhiệm vai trò gây sát thương chủ lực ở hàng sau cho Bộ Tộc ở giai đoạn đầu và đánh trùm đơn mục tiêu trước khi bạn chuyển dần sang Du Sĩ và Thánh Nữ Gió Bão.",
    recommendedGear: "Cơn Thịnh Nộ Của Titan (ưu tiên Công, Bạo Kích, Tốc Độ Đánh)",
    priority: "Anh Hùng chuyển tiếp tân thủ",
    synergyIds: ["thuat-si", "shaman", "hoang-tu-sa-mac"],
    skills: [
      {
        name: "Mũi Lao Xuyên Thấu",
        type: "Tuyệt Kỹ",
        desc: "Phóng mũi lao cực mạnh xuyên qua kẻ địch, gây sát thương vật lý lớn lên mục tiêu.",
      },
      {
        name: "Dấu Ấn Săn Mồi",
        type: "Chủ Động",
        desc: "Đánh dấu con mồi giúp tăng tốc độ đánh và tỉ lệ bạo kích khi tấn công.",
      },
      {
        name: "Bản Năng Hoang Dã",
        type: "Nội Tại / Liên Kết",
        desc: "Tăng sát thương vật lý khi ra trận cùng đội hình hệ Bộ Tộc.",
      },
    ],
  },
  {
    id: "du-si",
    name: "Du Sĩ",
    enName: "Wukong",
    faction: "horde",
    rarity: "mythic",
    role: "damage",
    roleLabel: "Dame Chủ Lực Số 1 · Khống Chế",
    position: "back",
    image: "/images/heroes/bo-toc/du-si.png",
    tagline: "Tề Thiên cầm thiết bảng — nguồn sát thương hủy diệt và MVP không thể thay thế của Bộ Tộc.",
    summary:
      "Du Sĩ (Wukong) là chủ lực sát thương Thần Thoại mạnh nhất của hệ Bộ Tộc. Với khả năng phân thân, càn lướt diện rộng và gây sát thương bùng nổ kết hợp khống chế, đây là Anh Hùng cần dồn Mảnh Anh Hùng và Trang Bị Độc Quyền ưu tiên hàng đầu.",
    recommendedGear: "Cơn Thịnh Nộ Của Titan (ưu tiên Công, Bạo Kích, Sát Thương Kỹ Năng)",
    priority: "Ưu tiên tối đa",
    synergyIds: ["hoang-tu-sa-mac", "nha-luyen-thu", "thanh-nu-gio-bao", "phu-thuy"],
    skills: [
      {
        name: "Kim Cô Chấn Thiên",
        type: "Tuyệt Kỹ",
        desc: "Vung thiết bảng giáng đòn diện rộng gây sát thương khổng lồ và làm choáng kẻ địch trong vùng ảnh hưởng.",
      },
      {
        name: "Phân Thân Chiến Đấu",
        type: "Chủ Động",
        desc: "Tạo phân thân cùng tấn công, khuếch đại mạnh lượng sát thương và gây rối loạn đội hình địch.",
      },
      {
        name: "Bất Khuất Đại Thánh",
        type: "Nội Tại / Liên Kết",
        desc: "Tăng mạnh sát thương bạo kích và khả năng sinh tồn trong đội hình Bộ Tộc cuối game.",
      },
    ],
  },
  {
    id: "dau-si-man-ro",
    name: "Đấu Sĩ Man Rợ",
    enName: "Barbarian",
    faction: "horde",
    rarity: "legendary",
    role: "tank",
    roleLabel: "Tanker · Khống Chế Tuyến Đầu",
    position: "front",
    image: "/images/heroes/bo-toc/dau-si-man-ro.png",
    tagline: "Chiến binh mặt nạ lợn rừng — Tanker trâu bò dễ nâng sao cho Bộ Tộc đầu và giữa game.",
    summary:
      "Đấu Sĩ Man Rợ là lá chắn Huyền Thoại đáng tin cậy để ghép cặp cùng Hoàng Tử Sa Mạc ở hàng trước trước khi bạn mở khóa và nuôi đủ sao cho Nhà Luyện Thú.",
    recommendedGear: "Huyết Nộ (ưu tiên Máu, Phòng Thủ)",
    priority: "Anh Hùng chuyển tiếp tân thủ",
    synergyIds: ["hoang-tu-sa-mac", "shaman", "thuat-si"],
    skills: [
      {
        name: "Chùy Gai Nghiền Nát",
        type: "Tuyệt Kỹ",
        desc: "Đập mạnh chùy gai xuống mặt đất gây sát thương và làm choáng hàng trước của đối thủ.",
      },
      {
        name: "Cuồng Nộ Man Rợ",
        type: "Chủ Động",
        desc: "Tăng mạnh máu tối đa và giảm sát thương nhận vào khi lượng máu xuống thấp.",
      },
      {
        name: "Sức Mạnh Hoang Dã",
        type: "Nội Tại / Liên Kết",
        desc: "Gia tăng độ cứng cáp cho tuyến đầu đội hình Bộ Tộc.",
      },
    ],
  },
  {
    id: "linh-su-hac-am",
    name: "Linh Sư Hắc Ám",
    enName: "Shadow Priest",
    faction: "horde",
    rarity: "mythic",
    role: "healer",
    roleLabel: "Hồi Máu · Hỗ Trợ Phản Công",
    position: "middle",
    image: "/images/heroes/bo-toc/linh-su-hac-am.png",
    tagline: "Tư tế bóng tối — hồi phục mạnh mẽ kết hợp cơ chế kích hoạt phản công cực gắt cuối game.",
    summary:
      "Linh Sư Hắc Ám là Anh Hùng hỗ trợ / hồi máu Thần Thoại cao cấp của hệ Bộ Tộc ở các mùa giải sau. Cô kết hợp khả năng hồi phục ổn định với cơ chế hỗ trợ phản công và gia tăng sức mạnh giao tranh cực lợi hại trong đội hình Bộ Tộc cuối game.",
    recommendedGear: "Huyết Nộ hoặc Vinh Quang Hiệp Sĩ (ưu tiên Hồi Năng Lượng, Máu)",
    priority: "Ưu tiên tối đa",
    synergyIds: ["hoang-tu-sa-mac", "nha-luyen-thu", "du-si", "thanh-nu-gio-bao"],
    skills: [
      {
        name: "Nghi Lễ Bóng Tối",
        type: "Tuyệt Kỹ",
        desc: "Truyền năng lượng hắc ám hồi máu cho toàn đội và kích hoạt hiệu ứng hỗ trợ phản công.",
      },
      {
        name: "Quả Cầu Hư Không",
        type: "Chủ Động",
        desc: "Gây sát thương phép và làm suy yếu sức tấn công của kẻ địch tuyến đầu.",
      },
      {
        name: "Áo Choàng Hắc Linh",
        type: "Nội Tại / Liên Kết",
        desc: "Tăng độ bền giao tranh và hiệu quả hồi phục cho đội hình Bộ Tộc Thần Thoại.",
      },
    ],
  },
  {
    id: "nha-luyen-thu",
    name: "Nhà Luyện Thú",
    enName: "Beastmaster",
    faction: "horde",
    rarity: "mythic",
    role: "tank",
    roleLabel: "Tanker · Khống Chế & Buff",
    position: "front",
    image: "/images/heroes/bo-toc/nha-luyen-thu.png",
    tagline: "Cô bé cưỡi Capybara — Tanker Thần Thoại cực trâu kèm khống chế và buff toàn đội Bộ Tộc.",
    summary:
      "Nhà Luyện Thú là mảnh ghép hàng trước Thần Thoại hoàn hảo bên cạnh Hoàng Tử Sa Mạc. Không chỉ hứng sát thương cực tốt, cô còn lao lên khống chế đội hình địch và cung cấp buff sinh tồn giúp dàn chủ lực phía sau xả sát thương an toàn.",
    recommendedGear: "Huyết Nộ (ưu tiên Máu, Giảm Sát Thương, Phòng Thủ)",
    priority: "Ưu tiên tối đa",
    synergyIds: ["hoang-tu-sa-mac", "du-si", "thanh-nu-gio-bao", "linh-su-hac-am"],
    skills: [
      {
        name: "Capybara Xung Kích",
        type: "Tuyệt Kỹ",
        desc: "Cưỡi thú cưng lao thẳng vào tuyến địch, gây sát thương, khống chế diện rộng và tạo lớp chắn cực dày.",
      },
      {
        name: "Tiếng Hú Đàn Thú",
        type: "Chủ Động",
        desc: "Tăng phòng thủ và khả năng chống chịu cho toàn bộ đồng minh hệ Bộ Tộc.",
      },
      {
        name: "Bạn Đồng Hành Chiến Trận",
        type: "Nội Tại / Liên Kết",
        desc: "Ghép cặp hoàn hảo cùng Hoàng Tử Sa Mạc tạo thành hàng trước bất khả xâm phạm của Bộ Tộc.",
      },
    ],
  },
  {
    id: "thanh-nu-gio-bao",
    name: "Thánh Nữ Gió Bão",
    enName: "Storm Maiden",
    faction: "horde",
    rarity: "mythic",
    role: "damage",
    roleLabel: "Dame Đa Mục Tiêu · Tiện Ích",
    position: "back",
    image: "/images/heroes/bo-toc/thanh-nu-gio-bao.png",
    tagline: "Nữ chiến binh đôi cánh bão tố — xả sát thương đa mục tiêu cực rát cùng Du Sĩ.",
    summary:
      "Thánh Nữ Gió Bão là chủ lực sát thương Thần Thoại thứ hai của hệ Bộ Tộc bên cạnh Du Sĩ. Cô gây sát thương liên hoàn đa mục tiêu mạnh mẽ, cơ động cao và mang lại nhiều hiệu ứng hỗ trợ giao tranh trong đội hình Bộ Tộc cuối game.",
    recommendedGear: "Cơn Thịnh Nộ Của Titan hoặc Vinh Quang Hiệp Sĩ (ưu tiên Công, Bạo Kích)",
    priority: "Ưu tiên tối đa",
    synergyIds: ["du-si", "hoang-tu-sa-mac", "nha-luyen-thu", "phu-thuy"],
    skills: [
      {
        name: "Vũ Điệu Lông Vũ Bão Tố",
        type: "Tuyệt Kỹ",
        desc: "Tạo cơn lốc lông vũ càn quét nhiều kẻ địch cùng lúc, gây sát thương lớn trên diện rộng.",
      },
      {
        name: "Đôi Cánh Cuồng Phong",
        type: "Chủ Động",
        desc: "Tăng tốc độ ra đòn và khuếch đại sát thương lên các mục tiêu bị ảnh hưởng bởi gió bão.",
      },
      {
        name: "Sứ Giả Bão Tố",
        type: "Nội Tại / Liên Kết",
        desc: "Cộng hưởng sát thương cực mạnh khi đứng cùng Du Sĩ và đội hình Thần Thoại Bộ Tộc.",
      },
    ],
  },
];

/** Thứ tự hiển thị: Thần Thoại → Huyền Thoại, trong mỗi bậc: Tank → Dame → Buff (gồm Hồi Máu). */
const RARITY_ORDER: Record<HeroRarity, number> = { mythic: 0, legendary: 1, pending: 2 };
const ROLE_ORDER: Record<HeroRole, number> = { tank: 0, damage: 1, buff: 2, healer: 2, pending: 3 };

/** Both sizes share the same uncropped frame and foot coordinates. */
export const heroThumb = (h: Pick<HeroProfile, "image">, small = false) =>
  `/images/home/heroes/${small ? "thumb/" : ""}${h.image.split("/").pop()!.replace(/\.png$/, "")}.webp`;

export const gearArt = (hero: HeroProfile, small = false) =>
  `/images/exclusive/${small ? "thumb/" : ""}${hero.id}.webp`;
export const gearLink = (hero: HeroProfile) => `/anh-hung?hero=${hero.id}&tab=exclusive`;

export function sortHeroes(list: HeroProfile[]): HeroProfile[] {
  return list
    .map((h, i) => ({ h, i }))
    .sort((a, b) =>
      RARITY_ORDER[a.h.rarity] - RARITY_ORDER[b.h.rarity] ||
      ROLE_ORDER[a.h.role] - ROLE_ORDER[b.h.role] ||
      a.i - b.i
    )
    .map((x) => x.h);
}

export const ALL_HEROES: HeroProfile[] = sortHeroes([...LEAGUE_HEROES, ...NATURE_HEROES, ...HORDE_HEROES]);
