// Số liệu trong màn hình Xem Trước Nâng Cấp. Không nội suy chỉ số cấp thấp hơn.
export const SPIRIT_LEVELS = [25, 50, 75, 100] as const;

interface SpiritPreview {
  level: number;
  power: string;
  attack: number;
  hp: number;
  attackPercent: number;
  hpPercent: number;
  levelCap: number;
}

export interface HeroSpirit {
  name: string;
  preview: SpiritPreview;
  bonus: { vi: string; en: string; percent: number };
  skill: string;
  description: string;
  milestones: Record<(typeof SPIRIT_LEVELS)[number], string>;
  croppedLevel?: (typeof SPIRIT_LEVELS)[number];
  // Tọa độ trong ảnh gốc, dùng chung một lần tải cho minh họa và biểu tượng.
  imageWidth: number;
  imageHeight: number;
  art: [left: number, top: number, size: number];
  icon: [left: number, top: number];
}

const level100: SpiritPreview = {
  level: 100, power: "628K", attack: 8000, hp: 240000,
  attackPercent: 320, hpPercent: 960, levelCap: 10,
};
const hp20 = "Khi bắt đầu chiến đấu, HP của bản thân tăng 20%.";
const attack10 = "Khi bắt đầu cuộc chiến, tăng Tấn Công thêm 10%.";

export const HERO_SPIRITS: Readonly<Partial<Record<string, HeroSpirit>>> = {
  "tam-thai-tu": {
    name: "Liên Hoa Hộ Pháp",
    preview: level100,
    bonus: { vi: "Kháng Bạo", en: "Crit resistance", percent: 30 },
    imageWidth: 525, imageHeight: 759, art: [33, 116, 241], icon: [40, 470],
    skill: "Hỏa Thiêu",
    description: "Khi sử dụng Tất Sát, Liên Hoa Hộ Pháp tung ra thêm đòn Hỏa Thiêu gây sát thương bằng 250% Tấn Công lên tất cả kẻ địch.",
    milestones: {
      25: hp20,
      50: "Tăng sát thương của Hỏa Thiêu lên thành 500%. Liên Hoa Hộ Pháp làm giảm sát thương cho Tam Thái Tử bằng với 10% Tấn Công của anh hùng này.",
      75: "Khi bắt đầu trận chiến, tăng 7.5% Tấn Công và 10% HP cho tất cả anh hùng Thiên Nhiên.",
      100: "Sát thương của Hỏa Thiêu tăng lên thành 750%, lượng giảm sát thương được tăng lên thành 20%.",
    },
  },
  "hao-si": {
    name: "Ngọc Long",
    preview: level100,
    bonus: { vi: "Giảm ST Skill", en: "Skill DMG reduction", percent: 50 },
    imageWidth: 525, imageHeight: 790, art: [46, 116, 236], icon: [35, 471],
    skill: "Lãnh Địa Rồng",
    description: "Khi kích hoạt Siêu Cực Tự Tại, Hào Sĩ sẽ tạo ra Lãnh Địa Thanh Long, ban cho tất cả anh hùng phe ta trong phạm vi được nhận 10% Giảm Sát Thương.",
    milestones: {
      25: hp20,
      50: "Chỉ số Giảm Sát Thương từ Lãnh Địa được tăng thành 20%. Các anh hùng lần đầu bước vào Lãnh Địa được nhận khiên tương đương 12% HP của Hào Sĩ, giúp hấp thụ 40% sát thương nhận vào, kéo dài trong 9 giây. Hào Sĩ trước khi sử dụng skill tất sát lần đầu tiên, sẽ được miễn nhiễm với Làm Choáng.",
      75: "Khi trận đấu bắt đầu, toàn bộ anh hùng Thiên Nhiên phe ta nhận 15% HP và 10% Giảm Sát Thương Bạo Kích.",
      100: "Chỉ số Giảm Sát Thương từ Lãnh Địa được tăng thành 30%, Giá Trị Khiên tăng thành 24% HP của Hào Sĩ. Trước khi sử dụng skill tất sát lần đầu tiên, Hào Sĩ nhận thêm 10% Giảm Sát Thương.",
    },
  },
  "yeu-tinh": {
    name: "Hoa Linh Dệt Mộng",
    preview: level100,
    bonus: { vi: "Hút Máu", en: "Lifesteal", percent: 30 },
    imageWidth: 527, imageHeight: 730, art: [50, 118, 232], icon: [39, 473],
    skill: "Tinh Nghịch",
    description: "Khi thi triển skill Tất Sát, triệu hồi 3 phân thân kế thừa 50% chỉ số của kẻ triệu hồi và nhận 90% Giảm Sát Thương. Hồi chiêu 15 giây. Phân thân sở hữu kỹ năng [Hương Hoa].\n[Hương Hoa] Gây sát thương bằng 100% Tấn Công lên kẻ địch trong vùng phạm vi nhỏ. Hồi chiêu 10 giây.",
    milestones: {
      25: attack10,
      50: "Khi phân thân biến mất, tạo Khiên cho bản thân bằng 10% HP tối đa, có thể cộng dồn tối đa 3 lần. Mỗi phân thân đang được kích hoạt sẽ tăng cho bản thân 8% Tăng Sát Thương và 8% Giảm Sát Thương. Sát thương của [Hương Hoa] +100%.",
      75: "Khi trận đấu bắt đầu, toàn bộ anh hùng Thiên Nhiên +8% Tỷ Lệ Bạo Kích và +8% Kháng Bạo.",
      100: "Chỉ số mà phân thân kế thừa từ bản thể tăng 60%. Sát thương do [Hương Hoa] gây ra tăng 60%.",
    },
  },
  "su-gia-thuy-trieu": {
    name: "Nữ Vương Naga",
    preview: level100,
    bonus: { vi: "Hút Máu", en: "Lifesteal", percent: 20 },
    imageWidth: 526, imageHeight: 773, art: [49, 115, 234], icon: [38, 470],
    skill: "Khúc Ca Tiên Cá",
    description: "Khi sử dụng chiêu tất sát, Nữ Vương Naga sẽ ngân lên khúc ca hào hùng, khiến kẻ địch bị giảm đi 10% Tấn Công trong 5 giây.",
    milestones: {
      25: hp20,
      50: "Hiệu ứng giảm Tấn Công được tăng thành 20%, Sứ Giả Thủy Triều được nhận thêm 10% Tăng Sát Thương trong 5 giây.",
      75: "Khi trận đấu bắt đầu, toàn bộ anh hùng Thiên Nhiên phe ta nhận 7.5% Tấn Công và 10% Sát Thương Bạo Kích.",
      100: "Hiệu ứng giảm Tấn Công tăng thành 30%, bonus Tăng Sát Thương cho Sứ Giả Thủy Triều được tăng thành 20%.",
    },
  },
  "trinh-sat-rai-nam": {
    name: "Tinh Linh Nấm Rừng",
    preview: level100,
    bonus: { vi: "Giảm ST Skill", en: "Skill DMG reduction", percent: 50 },
    imageWidth: 534, imageHeight: 767, art: [51, 119, 234], icon: [40, 474],
    skill: "Khiên Nấm",
    description: "Khi sử dụng tất sát, ban cho tất cả đồng minh một lớp khiên tương đương với 200% Tấn Công, giúp hấp thụ 50% sát thương trong 4 giây.",
    milestones: {
      25: "Khi bắt đầu cuộc chiến, tăng Tỷ Lệ Trị Liệu thêm 20%.",
      50: "Tăng giá trị Khiên thành 400% Tấn Công của bản thân, đồng thời tăng thêm 20% Giảm Sát Thương cho các mục tiêu nhận khiên khi nó đang được kích hoạt.",
      75: "Khi trận đấu bắt đầu, toàn bộ anh hùng Thiên Nhiên nhận 10% HP và 4% Giảm Sát Thương.",
      100: "Khi Khiên được kích hoạt sẽ được nhận hiệu ứng Phản Kích. Mỗi khi nhận vào sát thương, sẽ phản lại lượng sát thương bằng 2% HP tối đa của bản thân lên kẻ tấn công (đạt tối đa tại 200% Tấn Công của bản thân), với khoảng thời gian tối thiểu là 0.5 giây. Hiệu ứng Phản Kích làm giảm Tấn Công của mục tiêu đi 3%, cộng dồn tối đa 10 lần.",
    },
  },
  "ho-ly-sen-dao": {
    name: "Bông Sen Huyền Ảnh",
    preview: level100,
    bonus: { vi: "Giảm ST Skill", en: "Skill DMG reduction", percent: 50 },
    imageWidth: 524, imageHeight: 817, art: [48, 115, 234], icon: [37, 471],
    skill: "Ân Huệ Từ Sen",
    description: "Khi sử dụng chiêu tất sát, Bông Sen Huyền Ảnh sẽ ban phước cho toàn bộ các anh hùng phe ta, giúp họ nhận thêm 5% Tăng Sát Thương Skill và 10% giá trị Xuyên Giáp trong 5 giây.",
    milestones: {
      25: hp20,
      50: "Bonus Sát Thương Skill tăng thành 10%, Giá trị Xuyên Giáp tăng thành 20%, thời gian hiệu lực tăng thành 6.5 giây.",
      75: "Khi bắt đầu trận chiến, tăng 7.5% Tấn Công và 10% HP cho tất cả anh hùng Thiên Nhiên.",
      100: "Bonus Sát Thương Skill tăng thành 15%, Giá trị Xuyên Giáp tăng thành 30%, thời gian hiệu lực tăng thành 8 giây.",
    },
  },
  "tho-phep": {
    name: "Vệ Binh Cơ Khí",
    preview: level100,
    bonus: { vi: "Giảm ST Skill", en: "Skill DMG reduction", percent: 50 },
    imageWidth: 519, imageHeight: 779, art: [51, 123, 235], icon: [40, 477],
    skill: "Kết Cấu Quá Tải",
    description: "Khi sử dụng chiêu tất sát, Vệ Binh Cơ Khí sẽ giúp toàn bộ các anh hùng phe ta nhận trạng thái Quá Tải, tăng thêm 5% Tấn Công và 10% giá trị Xuyên Giáp trong 5 giây.",
    milestones: {
      25: hp20,
      50: "Bonus Tấn Công được tăng thành 10%, Giá trị Xuyên Giáp được tăng thành 20%, thời gian hiệu lực tăng thành 6.5 giây.",
      75: "Khi bắt đầu trận chiến, tăng 7.5% Tấn Công và 10% HP cho tất cả anh hùng Liên Minh.",
      100: "Bonus Tấn Công được tăng thành 15%, Giá trị Xuyên Giáp được tăng thành 30%, thời gian hiệu lực tăng thành 8 giây.",
    },
  },
  "cong-chua-tuong-vy": {
    name: "Hiệp Sĩ Thệ Ước",
    preview: level100,
    bonus: { vi: "Giảm ST Skill", en: "Skill DMG reduction", percent: 50 },
    imageWidth: 522, imageHeight: 794, art: [46, 111, 235], icon: [35, 467],
    skill: "Lời Thề Hiệp Sĩ",
    description: "Khi sử dụng Tất Sát sẽ triệu hồi ra Hiệp Sĩ Thệ Ước trong 8 giây. Cứ mỗi 2 giây sẽ gây Sát Thương Chuẩn bằng với 120% Tấn Công lên một kẻ địch ngẫu nhiên, bỏ qua Khiên.",
    milestones: {
      25: hp20,
      50: "Sát thương của Hiệp Sĩ tăng lên thành 240% và giúp Công Chúa Tường Vi được miễn nhiễm với một số hiệu ứng khống chế trong khoảng thời gian nhất định.\nCác hiệu ứng khống chế gồm Choáng, Đẩy Lùi, Hất Tung, Tê Liệt, Sợ Hãi, Băng Giá, Hóa Đá, Câm Lặng.",
      75: "Khi bắt đầu trận chiến, tăng 7.5% Tấn Công và 10% HP cho tất cả anh hùng Liên Minh.",
      100: "Mỗi 3 giây, Hiệp Sĩ sẽ tung ra Đòn Chí Tử, gây sát thương bằng 6% HP của Công Chúa Tường Vi lên 2 kẻ địch ngẫu nhiên trong phạm vi và làm choáng chúng trong 0.5 giây.",
    },
  },
  "giam-muc": {
    name: "Linh Mục Tiên Tri",
    preview: level100,
    bonus: { vi: "Tăng ST", en: "DMG increase", percent: 50 },
    imageWidth: 525, imageHeight: 805, art: [48, 111, 235], icon: [37, 467],
    skill: "Thánh Quang Hóa Thân",
    description: "Khi thi triển skill Tất Sát, triệu hồi 1 Thánh Quang Hóa Thân kế thừa 110% chỉ số của kẻ triệu hồi và nhận 95% Giảm Sát Thương. Hồi chiêu 15 giây. Ảo ảnh sở hữu kỹ năng [Trừng Phạt Thần Thánh].\n[Thần Thánh Trừng Phạt] Gây sát thương bằng 150% Tấn Công lên kẻ địch trong vùng phạm vi nhỏ. Hồi chiêu 10 giây.",
    milestones: {
      25: attack10,
      50: "Số lượng triệu hồi Thánh Quang Hóa Thân +1. Sát thương [Thần Thánh Trừng Phạt] +150%.",
      75: "Khi trận đấu bắt đầu, toàn bộ anh hùng Liên Minh nhận 10% Hút Máu và 10% Tốc Độ Đánh.",
      100: "Số lượng triệu hồi Thánh Quang Hóa Thân +1, sau khi chúng biến mất, sẽ tạo Khiên cho bản thân bằng 10% HP tối đa, cộng dồn tối đa 3 lần. Với mỗi Thánh Quang Hóa Thân đang được kích hoạt sẽ tăng cho bản thân 8% Tăng Sát Thương và 8% Giảm Sát Thương.",
    },
  },
  "tham-phan": {
    name: "Kim Sư",
    preview: level100,
    bonus: { vi: "Giảm ST Skill", en: "Skill DMG reduction", percent: 50 },
    imageWidth: 527, imageHeight: 823, art: [43, 115, 235], icon: [32, 470],
    skill: "Huyết Thống Sư Tử",
    description: "Khi tung ra skill tất sát sẽ gây thêm Sát Thương Chuẩn bằng với 3% HP của tất cả kẻ địch, đạt tối đa tại 150% Tấn Công của bản thân.",
    milestones: {
      25: hp20,
      50: "Phần sát thương thêm được tăng thành 6%, đạt tối đa tại 300% Tấn Công. Đồng thời được nhận Bất Bại trong 1 giây.",
      75: "Khi trận đấu bắt đầu, toàn bộ anh hùng Liên Minh phe ta nhận 15% HP và 10% Giảm Sát Thương Bạo Kích.",
      100: "Phần sát thương thêm được tăng thành 9%, đạt tối đa tại 450% Tấn Công của bản thân. Đồng thời được nhận Bất Bại trong 2 giây.",
    },
  },
  "nu-hau-lyly": {
    name: "Hồ Lô Phép",
    preview: level100,
    bonus: { vi: "Giảm ST Skill", en: "Skill DMG reduction", percent: 50 },
    imageWidth: 526, imageHeight: 803, art: [50, 119, 235], icon: [39, 465],
    skill: "Muốn thể hiện lòng hiếu khách, cứ cho nổ tung ấm trà nhé.",
    description: "Khi sử dụng kỹ năng Tất Sát, triệu hồi một Ấm Trà Tích Nhiệt ở trung tâm đội hình phe địch và thừa hưởng 100% Tấn Công và 300% HP Tối Đa của chúng, nó khiêu khích tất cả kẻ địch trong 3 giây và duy trì tối đa trong 3 giây.",
    milestones: {
      25: "Khi bắt đầu cuộc chiến, tăng Tỷ Lệ Trị Liệu thêm 20%.",
      50: "Khi Ấm Trà rời khỏi chiến trường, nó sẽ phát nổ, gây sát thương bằng 10% HP tối đa của Ấm Trà lên các kẻ địch trong phạm vi 300, đạt tối đa tại 500%…",
      75: "Khi trận đấu bắt đầu, toàn bộ anh hùng Liên Minh được tăng 10% Tấn Công và 6% Tăng Sát Thương Skill.",
      100: "Vụ nổ khiến kẻ địch trúng đòn bị giảm 20% Giảm Sát Thương, 50% Tốc Độ Đánh và 50% Tỷ Lệ Trị Liệu trong 4 giây.",
    },
    croppedLevel: 50,
  },
};
