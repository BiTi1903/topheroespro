// Cấu hình chung của cổng thông tin & công cụ tính Top Heroes (chuẩn thuật ngữ tiếng Việt)

export const SITE = {
  name: "TOP HEROES",
  short: "Cẩm Nang Top Heroes",
  slogan: "Chiêu Mộ Anh Hùng. Xây Dựng Vương Quốc. Chinh Phục Thế Giới.",
  tagline: "Cẩm nang, bảng nâng cấp & công cụ tính tài nguyên cho người chơi Top Heroes Việt Nam",
  taglineVi: "Cẩm nang, bảng nâng cấp & công cụ tính tài nguyên cho người chơi Top Heroes Việt Nam",
  downloadUrl: "https://topheroes.hhgame.vn/",
  topupUrl: "https://nap.hhgame.vn/top-heroes",
};

export interface NavItem {
  nameEn: string;
  nameVi: string;
  href: string;
}

export const NAV: NavItem[] = [
  { nameEn: "Home", nameVi: "Trang Chủ", href: "/" },
  { nameEn: "Gear", nameVi: "Trang Bị", href: "/tra-cuu/trang-bi" },
  { nameEn: "Castle", nameVi: "Pháo Đài", href: "/tra-cuu/lau-dai" },
  { nameEn: "Seasons", nameVi: "Mùa Giải", href: "/mua-giai" },
  { nameEn: "Tools", nameVi: "Công Cụ", href: "/cong-cu" },
  { nameEn: "Guides", nameVi: "Cẩm Nang", href: "/#news" },
];

export interface Tool {
  title: string;
  titleEn: string;
  desc: string;
  descEn: string;
  href: string;
  iconName: "castle" | "sword" | "gem" | "crown" | "star" | "drumstick" | "coins";
  accent: string;
  isNew?: boolean;
}

export const TOOLS: Tool[] = [
  {
    title: "Trang Bị & Sách Thánh (5 Bảng)",
    titleEn: "Gear & Sacred Codex (5 Tables)",
    desc: "Cường hóa 1–40, Đột Phá 1★–5★, Trang Bị Độc Quyền, Trang Bị Lãnh Chúa Bậc 1–4 & Sách Thánh",
    descEn: "Hero Gear 1–40, Promotion 1★–5★, Exclusive Gear, Lord Gear T1–T4 & Sacred Codex",
    href: "/tra-cuu/trang-bi",
    iconName: "crown",
    accent: "from-amber-500/25 to-amber-950/40 border-amber-400/50",
    isNew: true,
  },
  {
    title: "Pháo Đài & Quang Huy",
    titleEn: "Castle & Brilliance",
    desc: "Tổng Gỗ, Đá, Ruby, Tinh Chất Rồng & công trình cần nâng trước từ cấp 21 đến Quang Huy 55",
    descEn: "Wood, Stone, Ruby, Dragon Essence & building prerequisites from Lv 21 to 55",
    href: "/tra-cuu/lau-dai",
    iconName: "castle",
    accent: "from-sky-500/25 to-blue-950/40 border-sky-400/45",
  },
  {
    title: "Trang Bị Anh Hùng & Đột Phá",
    titleEn: "Hero Gear & Promotion",
    desc: "Rune cường hóa, Ruby, Thỏi Vàng & Đá Đột Phá Huyền Thoại / Thần Thoại",
    descEn: "Enhancement Runes, Ruby, Gold Bars & Legendary / Mythical Promotion Stones",
    href: "/count/trangbianhhung",
    iconName: "sword",
    accent: "from-indigo-500/25 to-slate-900/40 border-indigo-400/45",
  },
  {
    title: "Trang Bị Độc Quyền",
    titleEn: "Exclusive Gear",
    desc: "Mảnh Trang Bị Độc Quyền (Cấp 1–20) & Lõi Sắt Tăng Sao (1★–5★)",
    descEn: "Exclusive Gear Shards (Lv 1–20) & Iron Cores (1★–5★ Star Up)",
    href: "/count/manhtrangbidocquyen",
    iconName: "gem",
    accent: "from-purple-500/25 to-indigo-950/40 border-purple-400/45",
  },
  {
    title: "Mảnh Anh Hùng",
    titleEn: "Hero Shards",
    desc: "Tính tổng Mảnh Anh Hùng cần thiết để Tăng Sao & lên Sao Bạc cho đội hình",
    descEn: "Calculate total Hero Shards required for Star Up & Silver Stars",
    href: "/count/manhanhhung",
    iconName: "star",
    accent: "from-rose-500/25 to-rose-950/40 border-rose-400/45",
  },
  {
    title: "Thức Ăn Pet",
    titleEn: "Pet Food",
    desc: "Tính lượng thịt cần thiết để nuôi và nâng cấp thú cưng",
    descEn: "Calculate total Meat required to level up your Pets",
    href: "/count/petfood",
    iconName: "drumstick",
    accent: "from-emerald-500/25 to-emerald-950/40 border-emerald-400/45",
  },
  {
    title: "Tiền Đã Nạp",
    titleEn: "Top-up Tracker",
    desc: "Ước tính tổng chi phí các gói nạp trong game",
    descEn: "Estimate total in-game pack spending",
    href: "/count/pay",
    iconName: "coins",
    accent: "from-yellow-500/20 to-amber-950/40 border-yellow-400/40",
  },
];

export interface FactionInfo {
  id: "league" | "horde" | "nature";
  nameEn: string;
  nameVi: string;
  mottoEn: string;
  mottoVi: string;
  descEn: string;
  descVi: string;
  settingEn: string;
  settingVi: string;
  effectEn: string;
  effectVi: string;
  color: string;
  glow: string;
  gradient: string;
  border: string;
  badge: string;
  kind: "knight" | "mage" | "ranger";
}

export const FACTIONS: FactionInfo[] = [
  {
    id: "league",
    nameEn: "LEAGUE",
    nameVi: "LIÊN MINH",
    mottoEn: "Unity, Honor & Civilization",
    mottoVi: "Đoàn Kết, Danh Dự & Nền Văn Minh",
    descEn:
      "Champions of order, steel, and divine light. League formations anchor the front line with stalwart knights, arcane shields, and enduring battlefield sustain.",
    descVi:
      "Đại diện cho tinh thần đoàn kết, danh dự và sức mạnh nền văn minh. Đội hình Liên Minh vững chắc với hiệp sĩ, khiên phép và khả năng hồi phục bền bỉ.",
    settingEn: "Royal Citadels, Fortified Kingdoms & Knight Orders",
    settingVi: "Pháo Đài hoàng gia, vương quốc & Trại Lính Liên Minh",
    effectEn: "Radiant Divine Light & Golden Aegis",
    effectVi: "Ánh sáng thần thánh & Hào quang hoàng kim",
    color: "#3b82f6",
    glow: "rgba(59, 130, 246, 0.35)",
    gradient: "from-blue-950/90 via-[#0e1b38]/95 to-obsidian",
    border: "border-blue-400/45",
    badge: "bg-blue-500/20 text-blue-200 border-blue-400/50",
    kind: "knight",
  },
  {
    id: "horde",
    nameEn: "HORDE",
    nameVi: "BỘ TỘC",
    mottoEn: "Fury, Instinct & Unyielding Might",
    mottoVi: "Sức Mạnh, Bản Năng & Ý Chí Bất Khuất",
    descEn:
      "Forged in untamed frontiers and endless battlefields. Horde warriors overwhelm enemies with explosive burst damage, fiery warcries, and relentless momentum.",
    descVi:
      "Đại diện cho sức mạnh, bản năng chiến đấu và tinh thần bất khuất. Chiến binh Bộ Tộc áp đảo chiến trường bằng sát thương bùng nổ và khí thế rực lửa.",
    settingEn: "Untamed Wildlands, Scorched Fortresses & Battlefields",
    settingVi: "Vùng đất hoang dã, Pháo Đài rực lửa & chiến trường",
    effectEn: "Blazing Embers, Smoke & Crimson War Energy",
    effectVi: "Lửa chiến trận, khói bụi & năng lượng đỏ rực",
    color: "#e8483c",
    glow: "rgba(232, 72, 60, 0.35)",
    gradient: "from-red-950/90 via-[#2a1112]/95 to-obsidian",
    border: "border-red-400/45",
    badge: "bg-red-500/20 text-red-200 border-red-400/50",
    kind: "mage",
  },
  {
    id: "nature",
    nameEn: "NATURE",
    nameVi: "THIÊN NHIÊN",
    mottoEn: "Life, Ancient Woods & Arcane Harmony",
    mottoVi: "Sự Sống, Rừng Cổ Đại & Phép Thuật Thiên Nhiên",
    descEn:
      "Guardians of the World Tree and enchanted wilds. Nature spirits and rangers weave crowd control, summons, and emerald restoration to outlast any siege.",
    descVi:
      "Đại diện cho sự sống, thiên nhiên và nguồn năng lượng huyền bí. Tinh linh và cung thủ hệ Thiên Nhiên làm chủ khống chế, triệu hồi và hồi sinh.",
    settingEn: "Ancient Enchanted Forests, World Tree & Mystic Groves",
    settingVi: "Rừng cổ đại, cây thần & sinh vật ma thuật",
    effectEn: "Drifting Emerald Leaves & Arcane Forest Glow",
    effectVi: "Lá bay, ánh sáng ngọc lục bảo & phép thuật Thiên Nhiên",
    color: "#1fb57a",
    glow: "rgba(31, 181, 122, 0.35)",
    gradient: "from-emerald-950/90 via-[#0c261d]/95 to-obsidian",
    border: "border-emerald-400/45",
    badge: "bg-emerald-500/20 text-emerald-200 border-emerald-400/50",
    kind: "ranger",
  },
];

// Từ điển thuật ngữ chuẩn tiếng Việt trong Top Heroes
export const GLOSSARY: { en: string; vi: string }[] = [
  { en: "League / Horde / Nature", vi: "Liên Minh / Bộ Tộc / Thiên Nhiên" },
  { en: "Castle / Brilliance", vi: "Pháo Đài / Quang Huy" },
  { en: "Hero / Hero Shard", vi: "Anh Hùng / Mảnh Anh Hùng" },
  { en: "Gear / Promotion", vi: "Trang Bị / Đột Phá" },
  { en: "Lord", vi: "Lãnh Chúa" },
  { en: "Rare / Epic / Legendary / Mythic", vi: "Ưu / Hiếm / Huyền Thoại / Thần Thoại" },
  { en: "Star / Star Up / Silver Star", vi: "Sao / Tăng Sao / Sao Bạc" },
  { en: "Tier / Tier Up / Tier Up Material", vi: "Bậc / Tăng Bậc / Vật Phẩm Tăng Bậc" },
  { en: "Awakening / Awakening Stone / Soul Stones", vi: "Thức Tỉnh / Đá Thức Tỉnh" },
  { en: "Heroic Spirit", vi: "Linh Thể" },
  { en: "Troop Skin / Relic / Behemoth", vi: "Quân Trang / Bí Bảo / Dị Quái" },
  { en: "Training Ground / Research Cottage / League Barracks", vi: "Sân Tập / Viện Nghiên Cứu / Trại Lính Liên Minh" },
];
