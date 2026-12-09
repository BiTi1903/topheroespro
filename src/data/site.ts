// Site-wide configuration for TOP HEROES portal & upgrade calculators

export const SITE = {
  name: "TOP HEROES",
  short: "Top Heroes Guide",
  slogan: "Gather Your Heroes. Build Your Kingdom. Conquer the World.",
  tagline: "Medieval Fantasy RPG Portal, Upgrade Blueprints & Resource Calculators for Top Heroes",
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
  { nameEn: "Home", nameVi: "Trang chủ", href: "/" },
  { nameEn: "Upgrades", nameVi: "Nâng cấp TB", href: "/tra-cuu/trang-bi" },
  { nameEn: "Castle", nameVi: "Lâu đài", href: "/tra-cuu/lau-dai" },
  { nameEn: "Factions", nameVi: "Phe phái", href: "/#factions" },
  { nameEn: "Tools", nameVi: "Công cụ", href: "/cong-cu" },
  { nameEn: "Guides", nameVi: "Cẩm nang", href: "/#news" },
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
    title: "Trang bị & Sách Thánh (5 Bảng)",
    titleEn: "Gear & Sacred Codex (5 Tables)",
    desc: "Cường hóa 1–40, Thăng cấp 1★–5★, TB Độc quyền, TB Lãnh chúa T1–T4 & Sách Thánh",
    descEn: "Hero Gear 1–40, Promotion 1★–5★, Exclusive Gear, Lord Gear T1–T4 & Sacred Codex",
    href: "/tra-cuu/trang-bi",
    iconName: "crown",
    accent: "from-amber-500/25 to-amber-950/40 border-amber-400/50",
    isNew: true,
  },
  {
    title: "Lâu đài & Quang Huy",
    titleEn: "Castle & Brilliance",
    desc: "Tổng gỗ, đá, ruby, tinh chất rồng & công trình cần từ cấp 21 đến 55",
    descEn: "Wood, Stone, Ruby, Dragon Essence & building prerequisites from Lv 21 to 55",
    href: "/tra-cuu/lau-dai",
    iconName: "castle",
    accent: "from-sky-500/25 to-blue-950/40 border-sky-400/45",
  },
  {
    title: "Trang bị anh hùng",
    titleEn: "Hero Gear & Promotion",
    desc: "Rune cường hóa, Ruby, Thỏi vàng & Đá thăng cấp Huyền thoại / Thần thoại",
    descEn: "Enhancement Runes, Ruby, Gold Bars & Legendary / Mythical Promotion Stones",
    href: "/count/trangbianhhung",
    iconName: "sword",
    accent: "from-indigo-500/25 to-slate-900/40 border-indigo-400/45",
  },
  {
    title: "Trang bị độc quyền",
    titleEn: "Exclusive Gear",
    desc: "Mảnh trang bị độc quyền (1–20) & Lõi sắt tinh luyện (1★–5★)",
    descEn: "Exclusive Gear Shards (Lv 1–20) & Iron Cores (1★–5★ star promotion)",
    href: "/count/manhtrangbidocquyen",
    iconName: "gem",
    accent: "from-purple-500/25 to-indigo-950/40 border-purple-400/45",
  },
  {
    title: "Mảnh anh hùng",
    titleEn: "Hero Shards",
    desc: "Tính tổng mảnh anh hùng cần thiết để nâng sao đội hình",
    descEn: "Calculate total Hero Shards required for star upgrades",
    href: "/count/manhanhhung",
    iconName: "star",
    accent: "from-rose-500/25 to-rose-950/40 border-rose-400/45",
  },
  {
    title: "Thức ăn Pet",
    titleEn: "Pet Food",
    desc: "Tính lượng thịt cần thiết để nuôi và nâng cấp thú cưng",
    descEn: "Calculate total Meat required to level up your Pets",
    href: "/count/petfood",
    iconName: "drumstick",
    accent: "from-emerald-500/25 to-emerald-950/40 border-emerald-400/45",
  },
  {
    title: "Tiền đã nạp",
    titleEn: "Top-up Tracker",
    desc: "Ước tính tổng chi phí gói nạp trong game",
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
    mottoVi: "Đoàn kết, Danh dự & Nền văn minh",
    descEn:
      "Champions of order, steel, and divine light. League formations anchor the front line with stalwart knights, arcane shields, and enduring battlefield sustain.",
    descVi:
      "Đại diện cho tinh thần đoàn kết, danh dự và sức mạnh nền văn minh. Đội hình Liên Minh vững chắc với hiệp sĩ, khiên phép và khả năng hồi phục bền bỉ.",
    settingEn: "Royal Citadels, Fortified Kingdoms & Knight Orders",
    settingVi: "Lâu đài hoàng gia, vương quốc & hội hiệp sĩ",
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
    mottoVi: "Sức mạnh, Bản năng & Ý chí bất khuất",
    descEn:
      "Forged in untamed frontiers and endless battlefields. Horde warriors overwhelm enemies with explosive burst damage, fiery warcries, and relentless momentum.",
    descVi:
      "Đại diện cho sức mạnh, bản năng chiến đấu và tinh thần bất khuất. Chiến binh Bộ Tộc áp đảo chiến trường bằng sát thương bùng nổ và khí thế rực lửa.",
    settingEn: "Untamed Wildlands, Scorched Fortresses & Battlefields",
    settingVi: "Vùng đất hoang dã, pháo đài rực lửa & chiến trường",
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
    nameVi: "TỰ NHIÊN",
    mottoEn: "Life, Ancient Woods & Arcane Harmony",
    mottoVi: "Sự sống, Rừng cổ đại & Phép thuật tự nhiên",
    descEn:
      "Guardians of the World Tree and enchanted wilds. Nature spirits and rangers weave crowd control, summons, and emerald restoration to outlast any siege.",
    descVi:
      "Đại diện cho sự sống, thiên nhiên và nguồn năng lượng huyền bí. Tinh linh và cung thủ rừng cổ đại làm chủ khống chế, triệu hồi và hồi sinh.",
    settingEn: "Ancient Enchanted Forests, World Tree & Mystic Groves",
    settingVi: "Rừng cổ đại, cây thần & sinh vật ma thuật",
    effectEn: "Drifting Emerald Leaves & Arcane Forest Glow",
    effectVi: "Lá bay, ánh sáng ngọc lục bảo & phép thuật tự nhiên",
    color: "#1fb57a",
    glow: "rgba(31, 181, 122, 0.35)",
    gradient: "from-emerald-950/90 via-[#0c261d]/95 to-obsidian",
    border: "border-emerald-400/45",
    badge: "bg-emerald-500/20 text-emerald-200 border-emerald-400/50",
    kind: "ranger",
  },
];
