// Cấu hình chung của cổng thông tin & công cụ tính Top Heroes (chuẩn thuật ngữ tiếng Việt)

const brand = "Top Heroes Pro";
export const SITE = {
  name: brand,
  short: `Cẩm Nang ${brand}`,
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
  { nameEn: "Heroes", nameVi: "Anh Hùng", href: "/anh-hung" },
  { nameEn: "Team builder", nameVi: "Lập Đội", href: "/doi-hinh" },
];

export const SEASONS_LINK: NavItem = { nameEn: "Seasons", nameVi: "Mùa Giải", href: "/mua-giai" };
export const GLOSSARY_LINK: NavItem = { nameEn: "Glossary", nameVi: "Thuật Ngữ", href: "/thuat-ngu" };

export const SKIN_LINKS = [
  { nameEn: "Hero Skins", nameVi: "Skin Anh Hùng", href: "/skin-anh-hung", image: "/images/hero-skins/ve-binh-160.webp" },
  { nameEn: "Castle Skins", nameVi: "Skin Pháo Đài", href: "/skin-phao-dai", image: "/images/skins/atlantis-160.webp" },
];

export const KINGDOM_TABLES = [
  {
    titleVi: "Pháo Đài & Quang Huy (10–80)", titleEn: "Castle & Brilliance (Lv 10–80)",
    descVi: "Tính gỗ, đá, Ruby, Tinh Chất Rồng và xem công trình cần nâng trước cho từng cấp.",
    descEn: "Plan wood, stone, Ruby and Dragon Essence costs and check building requirements.",
    href: "/cong-cu/phao-dai", iconName: "castle", nameVi: "Pháo Đài", nameEn: "Castle",
    badgeVi: "Quang Huy 1–8", badgeEn: "Brilliance 1–8", art: "14-J4", gid: 0,
  },
  {
    titleVi: "Thức Ăn Anh Hùng", titleEn: "Hero Food",
    descVi: "Chọn cấp, số anh hùng và lượng thịt đang có để tính phần còn thiếu cho đội hình.",
    descEn: "Calculate meat per hero and for your team after deducting your current supply.",
    href: "/cong-cu/thuc-an-anh-hung", iconName: "food", nameVi: "Thức Ăn Anh Hùng", nameEn: "Hero Food",
    badgeVi: "Cấp 1–340", badgeEn: "Levels 1–340", art: "4-B2", gid: 82630546,
  },
  {
    titleVi: "Quân Trang", titleEn: "Troop Skins",
    descVi: "So sánh thuộc tính của 15 mẫu quân trang. Tính huy chương, bản sao và cấp Vinh Dự.",
    descEn: "Compare 15 troop skins and plan medals, copies and Honor levels.",
    href: "/cong-cu/quan-trang", iconName: "troop", nameVi: "Quân Trang", nameEn: "Troop Skins",
    badgeVi: "3 phẩm chất", badgeEn: "3 rarities", art: "8-B107", gid: 659248196,
  },
  {
    titleVi: "Bí Bảo", titleEn: "Relics",
    descVi: "Xem kỹ năng, hiệu ứng bộ của ba hệ và tính mảnh tăng sao theo phẩm chất.",
    descEn: "Explore skills, three faction sets and shard costs for every star rank.",
    href: "/cong-cu/bi-bao", iconName: "relic", nameVi: "Bí Bảo", nameEn: "Relics",
    badgeVi: "29 Bí Bảo", badgeEn: "29 relics", art: "9-Z3", gid: 1272384525,
  },
  {
    titleVi: "Dị Quái", titleEn: "Behemoth",
    descVi: "Tính nguyên liệu nâng cấp và tăng sao. Xem giới hạn cấp, thuộc tính khế ước và hiệu ứng ra trận.",
    descEn: "Plan level and star costs and check level caps, Covenant bonuses and deployment stats.",
    href: "/cong-cu/di-quai", iconName: "beast", nameVi: "Dị Quái", nameEn: "Behemoth",
    badgeVi: "Cấp & sao", badgeEn: "Levels & stars", art: "13-O3", gid: 969060110,
  },
  {
    titleVi: "Dân Làng", titleEn: "Villagers",
    descVi: "Tìm dân làng theo công trình và kỹ năng. So sánh chỉ số từng cấp để chọn nơi làm việc.",
    descEn: "Find villagers by building or skill and compare perk values across levels.",
    href: "/cong-cu/dan-lang", iconName: "village", nameVi: "Dân Làng", nameEn: "Villagers",
    badgeVi: "36 công trình", badgeEn: "36 buildings", art: "14-L4", gid: 42683215,
  },
] as const;

export const UPGRADE_TABLES = [
  {
    titleVi: "Bảng Nâng Cấp Trang Bị",
    titleEn: "Gear Upgrade Tables",
    descVi: "Cường hóa Trang Bị Anh Hùng 1–40, Đột Phá 1★–5★, Trang Bị Độc Quyền, Trang Bị Lãnh Chúa Bậc 1–4 & Sách Thánh.",
    descEn: "Hero Gear 1–40, Promotion 1★–5★, Exclusive Gear, Lord Gear T1–T4 & Sacred Codex.",
    href: "/cong-cu/trang-bi",
    iconName: "crown", nameVi: "Trang Bị", nameEn: "Gear",
    badgeVi: "Đầy Đủ 5 Bảng",
    badgeEn: "Full 5 Tables",
  },
  ...KINGDOM_TABLES,
  {
    titleVi: "Trang Bị Lãnh Chúa (Thường → Thần Thoại Bậc 4)",
    titleEn: "Lord Gear (Uncommon → Mythic T4)",
    descVi: "Vật phẩm cần để tăng bậc và tăng sao gồm Tinh Thể Bạc, Cuộn Tơ Ma Thuật, Thỏi Hợp Kim và Bình Tinh Chất Đỏ.",
    descEn: "All 163 upgrade steps for Silver Crystals, Magic Threads, Gold Ingots & Crimson Vials.",
    href: "/cong-cu/trang-bi?tab=lord-gear",
    iconName: "sword", nameVi: "Trang Bị Lãnh Chúa", nameEn: "Lord Gear",
    badgeVi: "163 Mốc Nâng Cấp",
    badgeEn: "163 Steps",
  },
  {
    titleVi: "Sách Thánh",
    titleEn: "Sacred Codex (0★ → T2 3★)",
    descVi: "Điều kiện mở ô thứ 7, điều kiện mở Sách Thánh (Mùa S2: Tro Tàn Từ Hỏa Đông), vật phẩm cần & chỉ số.",
    descEn: "7th slot & Codex unlock requirements, material costs, and combat stat bonuses.",
    href: "/cong-cu/trang-bi?tab=sacred-codex",
    iconName: "book", nameVi: "Sách Thánh", nameEn: "Sacred Codex",
    badgeVi: "Mùa S2+",
    badgeEn: "Season 2+",
  },
  {
    titleVi: "Trang Bị Độc Quyền (Mảnh & Lõi Sắt)",
    titleEn: "Exclusive Gear (Shards & Iron Cores)",
    descVi: "Mảnh Trang Bị Độc Quyền cấp 1–20 và Lõi Sắt Tinh Luyện Tăng Sao 1★–5★.",
    descEn: "Exclusive Gear Shards (Lv 1–20) and Iron Cores (1★–5★ Star Up).",
    href: "/cong-cu/trang-bi?tab=exclusive",
    iconName: "gem", nameVi: "Trang Bị Độc Quyền", nameEn: "Exclusive Gear",
    badgeVi: "Cấp & Tăng Sao",
    badgeEn: "Levels & Star Up",
  },
  {
    nameVi: "Đột Phá Trang Bị", nameEn: "Gear Promotion",
    titleVi: "Đột Phá Trang Bị Anh Hùng",
    titleEn: "Hero Gear Promotion",
    descVi: "Tính Ruby, Thỏi Vàng và Đá Đột Phá Huyền Thoại hoặc Thần Thoại để tăng sao trang bị.",
    descEn: "Calculate Ruby, Gold Bars, and Legendary or Mythical Promotion Stones for each star level.",
    href: "/cong-cu/trang-bi?tab=hero-promo",
    iconName: "sparkles",
    badgeVi: "1★ – 5★",
    badgeEn: "1★ – 5★",
  },
  {
    titleVi: "Mảnh Anh Hùng",
    titleEn: "Hero Shards",
    descVi: "Tính tổng Mảnh Anh Hùng cần thiết để Tăng Sao & lên Sao Bạc cho đội hình",
    descEn: "Calculate total Hero Shards required for Star Up & Silver Stars",
    href: "/count/manhanhhung",
    iconName: "star",
    nameVi: "Mảnh Anh Hùng", nameEn: "Hero Shards", badgeVi: "Tăng Sao", badgeEn: "Star Up",
  },
  {
    titleVi: "Thức Ăn Pet",
    titleEn: "Pet Food",
    descVi: "Tính lượng thịt cần thiết để nuôi và nâng cấp thú cưng",
    descEn: "Calculate total Meat required to level up your Pets",
    href: "/count/petfood",
    iconName: "drumstick",
    nameVi: "Thức Ăn Pet", nameEn: "Pet Food", badgeVi: "Nâng cấp Pet", badgeEn: "Pet Level",
  },
] as const;

export interface Tool {
  title: string;
  titleEn: string;
  desc: string;
  descEn: string;
  href: string;
  iconName: "star" | "drumstick" | "coins" | "gift" | "ticket";
  accent: string;
  isNew?: boolean;
}

export const TOOLS: Tool[] = [
  {
    title: "Chiêu Mộ Anh Hùng",
    titleEn: "Hero Recruitment",
    desc: "Thử chiêu mộ từng lượt hoặc 10 lượt và xem tỷ lệ nhận từng Anh Hùng, đạo cụ.",
    descEn: "Try a single pull or recruit ten at once and check the odds for every hero and item.",
    href: "/cong-cu/chieu-mo",
    iconName: "ticket",
    accent: "from-amber-50 to-orange-50/70",
    isNew: true,
  },
  {
    title: "Thử Vận May Mở Rương",
    titleEn: "Chest Luck Simulator",
    desc: "Mô phỏng mở Rương Pháo Đài, Rương Vàng, Rương Bạc theo tỉ lệ thực tế",
    descEn: "Simulate opening chests with real drop rates",
    href: "/vanmay",
    iconName: "gift",
    accent: "from-orange-50 to-amber-50/70",
  },
  {
    title: "Tiền Đã Nạp",
    titleEn: "Top-up Tracker",
    desc: "Ước tính tổng chi phí các gói nạp theo mốc điểm VIP",
    descEn: "Estimate total in-game pack spending by VIP points",
    href: "/count/pay",
    iconName: "coins",
    accent: "from-yellow-50 to-amber-50/70",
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
    color: "#2563eb",
    glow: "rgba(37, 99, 235, 0.14)",
    gradient: "from-blue-50 via-sky-50/80 to-white",
    border: "border-blue-200/70",
    badge: "bg-blue-100 text-blue-800",
    kind: "knight",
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
    color: "#129460",
    glow: "rgba(18, 148, 96, 0.14)",
    gradient: "from-emerald-50 via-teal-50/75 to-white",
    border: "border-emerald-200/70",
    badge: "bg-emerald-100 text-emerald-800",
    kind: "ranger",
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
    color: "#dc2626",
    glow: "rgba(220, 38, 38, 0.14)",
    gradient: "from-rose-50 via-orange-50/75 to-white",
    border: "border-rose-200/70",
    badge: "bg-rose-100 text-rose-800",
    kind: "mage",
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
