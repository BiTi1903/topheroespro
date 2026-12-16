export type SeasonId = "s1" | "s2" | "s3" | "s4" | "s5";

export type ChronicleId = "s0" | SeasonId;

export interface SeasonMilestone {
  phaseVi: string;
  phaseEn: string;
  titleVi: string;
  titleEn: string;
  detailVi: string;
  detailEn: string;
}

export interface SeasonToolLink {
  labelVi: string;
  labelEn: string;
  href: string;
  primary?: boolean;
}

export interface SeasonTheme {
  isDark: boolean;
  pageBg: string;
  surfaceBg: string;
  surfaceAltBg: string;
  borderColor: string;
  textPrimary: string;
  textSecondary: string;
  accentColor: string;
  badgeBg: string;
  badgeText: string;
  primaryBtnBg: string;
  primaryBtnText: string;
  secondaryBtnBg: string;
  secondaryBtnText: string;
  heroTitleColor: string;
  heroSubtitleColor: string;
  heroScrim: string;
  heroTopScrim?: string;
  tableHeaderBg: string;
  tableHeaderText: string;
  switcherActiveBg: string;
  switcherActiveText: string;
  switcherIdleBg: string;
  switcherIdleText: string;
}

export interface SeasonEntry<Id extends ChronicleId = SeasonId> {
  id: Id;
  code: Uppercase<Id>;
  href: string;
  nameVi: string;
  nameEn: string;
  sceneCaptionVi: string;
  sceneCaptionEn: string;
  statusBadgeVi: string;
  statusBadgeEn: string;
  summaryVi: string;
  summaryEn: string;
  desktopImage: string;
  mobileImage: string;
  imageAltVi: string;
  imageAltEn: string;
  milestones: SeasonMilestone[];
  highlightsVi: string[];
  highlightsEn: string[];
  toolLinks: SeasonToolLink[];
  guideDocId?: string;
  hasPendingGuide?: boolean;
  theme: SeasonTheme;
}

export const SEASONS_DATA: SeasonEntry[] = [
  {
    id: "s1",
    code: "S1",
    href: "/seasons/s1",
    nameVi: "Hắc Ảnh Đại Cổ Thụ",
    nameEn: "Shadow of the World Tree",
    sceneCaptionVi: "Thành sa thạch, đất nứt và rễ cổ thụ khô giữa gió nóng.",
    sceneCaptionEn: "Sandstone gate, cracked dry earth, and gnarled ancient tree roots.",
    statusBadgeVi: "Mùa 1 · Khởi Đầu",
    statusBadgeEn: "Season 1 · Starter",
    summaryVi:
      "Tiếp nối Vương Thành, hãy xây dựng Pháo Đài lên cấp 40, hoàn thiện Viện Nghiên Cứu, Sân Tập, Trại Lính Liên Minh và chiêu mộ đội hình 3 hệ Anh Hùng.",
    summaryEn:
      "After the Royal City, raise your Castle to LVL 40, complete Research Cottage, Training Ground, and Barracks, and recruit your core 3-system Hero lineup.",
    desktopImage: "/images/seasons/s1.svg",
    mobileImage: "/images/seasons/s1-mobile.svg",
    imageAltVi: "Tranh minh họa Mùa S1 Hắc Ảnh Đại Cổ Thụ: cổng thành sa thạch, đất nứt và rễ cổ thụ khô",
    imageAltEn: "Season 1 illustration: sandstone castle gate gripped by dry ancient tree roots",
    milestones: [
      {
        phaseVi: "Công trình cốt lõi",
        phaseEn: "Core Buildings",
        titleVi: "Pháo Đài Cấp 1 → 40 & Công trình nền tảng",
        titleEn: "Castle LVL 1 → 40 & Core Structures",
        detailVi: "Ưu tiên nâng Pháo Đài, Viện Nghiên Cứu, Sân Tập và Trại Lính Liên Minh; tích trữ Gỗ, Đá và Ruby.",
        detailEn: "Prioritize Castle, Research Cottage, Training Ground, and League Barracks while stockpiling Wood, Stone, and Ruby.",
      },
      {
        phaseVi: "Đội hình Anh Hùng",
        phaseEn: "Hero Roster",
        titleVi: "Xây dựng đội hình 3 hệ Anh Hùng",
        titleEn: "Build a Core Hero System Team",
        detailVi: "Chiêu mộ Anh Hùng thuộc Liên Minh, Thiên Nhiên hoặc Bộ Tộc và dồn Mảnh Anh Hùng Huyền Thoại cho đội hình chính.",
        detailEn: "Recruit heroes from League, Nature, or Horde and focus Legendary Hero Shards on your main squad.",
      },
      {
        phaseVi: "Hoạt động mùa giải",
        phaseEn: "Season Activities",
        titleVi: "Sự kiện khai mạc máy chủ, PvP & Dị Quái",
        titleEn: "Server Launch Events, PvP & Behemoths",
        detailVi: "Tham gia sự kiện mở máy chủ, săn Dị Quái cùng liên minh, tích lũy điểm liên minh và Rune Cường Hóa Trang Bị.",
        detailEn: "Join launch events, alliance Behemoth hunts, PvP rankings, and collect Enhancement Runes.",
      },
    ],
    highlightsVi: [
      "Xây dựng Pháo Đài, Viện Nghiên Cứu, Sân Tập và Trại Lính Liên Minh.",
      "Chiêu mộ đội hình 3 hệ Anh Hùng: Liên Minh, Thiên Nhiên và Bộ Tộc.",
      "Tham gia sự kiện khai mạc máy chủ, PvP và tích lũy điểm liên minh.",
      "Chuẩn bị tài nguyên Gỗ, Đá, Ruby cho giai đoạn nâng cấp Pháo Đài lên 40 và tích Rune Cường Hóa Trang Bị.",
    ],
    highlightsEn: [
      "Upgrade Castle, Research Cottage, Training Ground, and League Barracks.",
      "Assemble your primary team from League, Nature, or Horde.",
      "Participate in server launch events, PvP, and alliance Behemoth hunts.",
      "Stockpile Wood, Stone, Ruby for Castle 40 and Hero Gear Enhancement Runes.",
    ],
    toolLinks: [
      { labelVi: "Tính Nâng Cấp Pháo Đài", labelEn: "Castle Calculator", href: "/cong-cu/phao-dai", primary: true },
      { labelVi: "Bảng Nâng Cấp Trang Bị", labelEn: "Gear Upgrade Tables", href: "/cong-cu/trang-bi" },
      { labelVi: "Xem 3 Hệ Anh Hùng", labelEn: "Explore 3 Hero Systems", href: "/anh-hung" },
    ],
    theme: {
      isDark: false,
      pageBg: "#F5E8D0",
      surfaceBg: "#FBF5E8",
      surfaceAltBg: "#F1DFBF",
      borderColor: "#D6B586",
      textPrimary: "#3B1E11",
      textSecondary: "#5E3421",
      accentColor: "#9C4F30",
      badgeBg: "#E7C99B",
      badgeText: "#3B1E11",
      primaryBtnBg: "#9C4F30",
      primaryBtnText: "#FFFFFF",
      secondaryBtnBg: "#EFE0C4",
      secondaryBtnText: "#3B1E11",
      heroTitleColor: "#FFF9EE",
      heroSubtitleColor: "#F6E4C6",
      heroScrim: "linear-gradient(to top, rgba(46,21,11,0.92) 0%, rgba(46,21,11,0.56) 48%, rgba(46,21,11,0.12) 100%)",
      tableHeaderBg: "#E7C99B",
      tableHeaderText: "#3B1E11",
      switcherActiveBg: "#9C4F30",
      switcherActiveText: "#FFFFFF",
      switcherIdleBg: "#FBF5E8",
      switcherIdleText: "#3B1E11",
    },
  },
  {
    id: "s2",
    code: "S2",
    href: "/seasons/s2",
    nameVi: "Tro Tàn Từ Hỏa Đông",
    nameEn: "Ashes of Winter Fire",
    sceneCaptionVi: "Pháo đài băng giá sắc cạnh và đốm than hồng cháy âm ỉ sau cổng.",
    sceneCaptionEn: "Glacial fortress encrusted with sharp ice facets and a glowing ember behind the gate.",
    statusBadgeVi: "Mùa 2 · Mở Sách Thánh",
    statusBadgeEn: "Season 2 · Sacred Codex",
    summaryVi:
      "Mùa S2 đánh dấu bước nhảy vọt về lực chiến với 2 mốc mở khóa cực quan trọng: ô Trang Bị Lãnh Chúa thứ 7 ở tuần 3 và hệ thống Sách Thánh ở tuần 4.",
    summaryEn:
      "Season 2 introduces two major power unlocks: the 7th Lord Gear slot in Week 3 and the Sacred Codex system in Week 4.",
    desktopImage: "/images/seasons/s2.svg",
    mobileImage: "/images/seasons/s2-mobile.svg",
    imageAltVi: "Tranh minh họa Mùa S2 Tro Tàn Từ Hỏa Đông: pháo đài băng lam thép và đốm than hồng sau cổng thành",
    imageAltEn: "Season 2 illustration: icy steel-blue castle fortress with a warm glowing ember behind the gate",
    milestones: [
      {
        phaseVi: "Tuần 3 Mùa S2",
        phaseEn: "Season 2 · Week 3",
        titleVi: "Mở khóa ô Trang Bị Lãnh Chúa thứ 7",
        titleEn: "7th Lord Gear Slot Unlock",
        detailVi: "Yêu cầu 6 món Trang Bị Lãnh Chúa còn lại đạt mốc Huyền Thoại Bậc 1.",
        detailEn: "Requires all 6 existing Lord Gear pieces to reach Legendary Tier 1.",
      },
      {
        phaseVi: "Tuần 4 Mùa S2",
        phaseEn: "Season 2 · Week 4",
        titleVi: "Mở khóa hệ thống Sách Thánh",
        titleEn: "Sacred Codex Unlock",
        detailVi: "Yêu cầu 6 món Trang Bị Lãnh Chúa còn lại đạt mốc Huyền Thoại Bậc 2.",
        detailEn: "Requires all 6 existing Lord Gear pieces to reach Legendary Tier 2.",
      },
      {
        phaseVi: "Tích trữ tài nguyên",
        phaseEn: "Material Stockpile",
        titleVi: "Vật phẩm Tăng Bậc & Clan War",
        titleEn: "Tier Up Materials & Clan War",
        detailVi: "Tham gia thử thách liên minh, Clan War và tích Cuộn Tơ Ma Thuật, Thỏi Hợp Kim Hoàng Kim, Bình Tinh Chất Đỏ.",
        detailEn: "Participate in Clan War and stock Magic Silk Rolls, Golden Alloy Ingots, and Red Essence Vials.",
      },
    ],
    highlightsVi: [
      "Tuần thứ 3 Mùa S2: Mở khóa ô Trang Bị Lãnh Chúa thứ 7 (yêu cầu 6 món còn lại đạt Huyền Thoại Bậc 1).",
      "Tuần thứ 4 Mùa S2: Mở khóa Sách Thánh (yêu cầu 6 món còn lại đạt Huyền Thoại Bậc 2).",
      "Tham gia các sự kiện thử thách liên minh, Clan War và tích lũy vật phẩm Tăng Bậc Trang Bị Lãnh Chúa.",
      "Tích trữ Cuộn Tơ Ma Thuật, Thỏi Hợp Kim Hoàng Kim và Bình Tinh Chất Đỏ cho giai đoạn Quang Huy.",
    ],
    highlightsEn: [
      "Week 3 of S2: Unlocks the 7th Lord Gear slot (requires 6 pieces at Legendary Tier 1).",
      "Week 4 of S2: Unlocks the Sacred Codex (requires 6 pieces at Legendary Tier 2).",
      "Compete in Clan War and alliance events for Lord Gear Tier Up Materials.",
      "Stockpile Magic Silk, Golden Alloy Ingots, and Red Essence Vials ahead of Brilliance tiers.",
    ],
    toolLinks: [
      { labelVi: "Tính Trang Bị Lãnh Chúa", labelEn: "Lord Gear Calculator", href: "/cong-cu/trang-bi?tab=lord-gear", primary: true },
      { labelVi: "Xem Bảng Sách Thánh", labelEn: "Sacred Codex Table", href: "/cong-cu/trang-bi?tab=sacred-codex" },
    ],
    theme: {
      isDark: false,
      pageBg: "#EAF7FF",
      surfaceBg: "#FFFFFF",
      surfaceAltBg: "#D8EEF9",
      borderColor: "#A9CDE4",
      textPrimary: "#102B46",
      textSecondary: "#254969",
      accentColor: "#28577A",
      badgeBg: "#D3ECFA",
      badgeText: "#102B46",
      primaryBtnBg: "#102B46",
      primaryBtnText: "#EAF7FF",
      secondaryBtnBg: "#D8EEF9",
      secondaryBtnText: "#102B46",
      heroTitleColor: "#EAF7FF",
      heroSubtitleColor: "#D1EAFA",
      heroScrim: "linear-gradient(to top, rgba(16,43,70,0.92) 0%, rgba(16,43,70,0.58) 50%, rgba(16,43,70,0.14) 100%)",
      tableHeaderBg: "#D8EEF9",
      tableHeaderText: "#102B46",
      switcherActiveBg: "#102B46",
      switcherActiveText: "#EAF7FF",
      switcherIdleBg: "#FFFFFF",
      switcherIdleText: "#102B46",
    },
  },
  {
    id: "s3",
    code: "S3",
    href: "/seasons/s3",
    nameVi: "Trận Chiến Chạng Vạng",
    nameEn: "Twilight Battle",
    sceneCaptionVi: "Bóng thành trì trước trời tím sẫm, dải hoàng hôn hổ phách và đuốc tháp.",
    sceneCaptionEn: "Silhouetted fortress against a deep twilight sky, amber horizon, and tower torches.",
    statusBadgeVi: "Mùa 3 · Có Cẩm Nang Chi Tiết",
    statusBadgeEn: "Season 3 · Full Guide",
    summaryVi:
      "Mùa S3: Trận Chiến Chạng Vạng mở ra các chiến trường công thành liên máy chủ, đẩy mạnh Pháo Đài Quang Huy (Cấp 41–55), Thức Tỉnh Anh Hùng và tối ưu Sách Thánh Bậc 1 – Bậc 2.",
    summaryEn:
      "Season 3: Twilight Battle opens cross-server sieges, Brilliance Castle levels (41–55), Hero Awakening, and Sacred Codex Tier 1–2.",
    desktopImage: "/images/seasons/s3.svg",
    mobileImage: "/images/seasons/s3-mobile.svg",
    imageAltVi: "Tranh minh họa Mùa S3 Trận Chiến Chạng Vạng: thành trì bóng đen, trời tím chàm, chân trời hổ phách và đuốc sáng",
    imageAltEn: "Season 3 illustration: silhouetted twilight citadel with glowing amber torches and indigo sky",
    milestones: [
      {
        phaseVi: "Pháo Đài Quang Huy",
        phaseEn: "Brilliance Castle",
        titleVi: "Đẩy Pháo Đài lên mốc Quang Huy (Cấp 41–55)",
        titleEn: "Upgrade Castle to Brilliance (LVL 41–55)",
        detailVi: "Sử dụng Tinh Chất Rồng cùng tài nguyên Gỗ, Đá, Ruby để mở khóa các tầng Quang Huy.",
        detailEn: "Use Dragon Essence alongside Wood, Stone, and Ruby to advance through Brilliance tiers.",
      },
      {
        phaseVi: "Thức Tỉnh & Linh Thể",
        phaseEn: "Awakening & Spirit",
        titleVi: "Thức Tỉnh Anh Hùng & nâng cấp Linh Thể",
        titleEn: "Hero Awakening & Heroic Spirit",
        detailVi: "Dùng Đá Thức Tỉnh để Thức Tỉnh Anh Hùng chủ lực, đẩy mạnh Linh Thể và Đột Phá Trang Bị.",
        detailEn: "Use Awakening Stones to awaken core heroes, advance Heroic Spirit, and promote gear.",
      },
      {
        phaseVi: "Giải đấu liên máy chủ",
        phaseEn: "Cross-Server Arena",
        titleVi: "Chiến dịch công thành & Sách Thánh Bậc 1–2",
        titleEn: "Siege Campaigns & Sacred Codex T1–T2",
        detailVi: "Tham gia giải đấu xếp hạng toàn máy chủ nhận thưởng Quân Trang và Bí Bảo giá trị.",
        detailEn: "Compete in cross-server ranking tournaments for Troop Skins and Relics.",
      },
    ],
    highlightsVi: [
      "Chiến trường liên máy chủ quy mô lớn với nhiều sự kiện xếp hạng và tranh đoạt lãnh địa.",
      "Đẩy Pháo Đài lên mốc Quang Huy (Cấp 41–55) bằng Tinh Chất Rồng.",
      "Thức Tỉnh Anh Hùng bằng Đá Thức Tỉnh, nâng cấp Linh Thể và Đột Phá Trang Bị.",
      "Tối ưu Sách Thánh Bậc 1 – Bậc 2 và săn phần thưởng Quân Trang, Bí Bảo.",
    ],
    highlightsEn: [
      "Large-scale cross-server battlefields and territory ranking events.",
      "Advance Castle into Brilliance tiers (LVL 41–55) using Dragon Essence.",
      "Awaken key heroes with Awakening Stones and develop Heroic Spirit.",
      "Progress Sacred Codex Tier 1–2 and earn Troop Skins & Relics.",
    ],
    toolLinks: [
      { labelVi: "Tính Pháo Đài Quang Huy", labelEn: "Brilliance Castle Calculator", href: "/cong-cu/phao-dai", primary: true },
      { labelVi: "Mở Riêng Trang Cẩm Nang S3", labelEn: "Open Standalone S3 Guide", href: "/guides/76e9EiC8iwLG4M1DO0Ij" },
    ],
    guideDocId: "76e9EiC8iwLG4M1DO0Ij",
    theme: {
      isDark: true,
      pageBg: "#19182D",
      surfaceBg: "#23203A",
      surfaceAltBg: "#2E2744",
      borderColor: "#463753",
      textPrimary: "#F6F2E9",
      textSecondary: "#D8CEE2",
      accentColor: "#F4BB72",
      badgeBg: "#463753",
      badgeText: "#F4BB72",
      primaryBtnBg: "#F4BB72",
      primaryBtnText: "#19182D",
      secondaryBtnBg: "#332949",
      secondaryBtnText: "#F6F2E9",
      heroTitleColor: "#FFF5E2",
      heroSubtitleColor: "#E8DAC5",
      heroScrim: "linear-gradient(to top, rgba(25,24,45,0.95) 0%, rgba(25,24,45,0.6) 50%, rgba(25,24,45,0.16) 100%)",
      tableHeaderBg: "#352946",
      tableHeaderText: "#F4BB72",
      switcherActiveBg: "#F4BB72",
      switcherActiveText: "#19182D",
      switcherIdleBg: "#27223F",
      switcherIdleText: "#F6F2E9",
    },
  },
  {
    id: "s4",
    code: "S4",
    href: "/seasons/s4",
    nameVi: "Bão Tố Hải Triều",
    nameEn: "Tempest of the Tides",
    sceneCaptionVi: "Pháo đài chắn sóng ven biển, sóng lớn xanh cổ vịt xô chéo và bọt trắng.",
    sceneCaptionEn: "Coastal sea-wall fortress bracing against diagonal teal waves and white spray.",
    statusBadgeVi: "Mùa 4 · Cẩm nang đang cập nhật",
    statusBadgeEn: "Season 4 · Guide Updating",
    summaryVi:
      "Mở rộng chiến trường ra vùng biển bão tố với các trận thủy chiến, tranh đoạt cảng biển và lãnh thổ liên máy chủ quy mô lớn, nâng tầm Quân Trang và đội hình Thần Thoại.",
    summaryEn:
      "Expands the campaign onto stormy seas with coastal port battles, large-scale cross-server territory wars, and Mythic roster progression.",
    desktopImage: "/images/seasons/s4.svg",
    mobileImage: "/images/seasons/s4-mobile.svg",
    imageAltVi: "Tranh minh họa Mùa S4 Bão Tố Hải Triều: pháo đài chắn sóng ven biển, sóng xanh cổ vịt và bọt trắng",
    imageAltEn: "Season 4 illustration: coastal fortress with surging diagonal teal waves and sea foam",
    milestones: [
      {
        phaseVi: "Chiến trường đại dương",
        phaseEn: "Oceanic Front",
        titleVi: "Bản đồ đại dương & tranh đoạt cảng biển",
        titleEn: "Oceanic Map & Port Territory Wars",
        detailVi: "Các trận thủy chiến và tranh đoạt lãnh thổ liên máy chủ quy mô lớn cùng liên minh.",
        detailEn: "Large-scale oceanic territory wars and coastal port contests with your alliance.",
      },
      {
        phaseVi: "Nâng cấp sức mạnh",
        phaseEn: "Power Progression",
        titleVi: "Quân Trang, Bí Bảo & Đột Phá 5★ Thần Thoại",
        titleEn: "Troop Skins, Relics & 5★ Mythic Promotion",
        detailVi: "Mở rộng hệ thống Quân Trang, Bí Bảo và Đột Phá Trang Bị 5★ Thần Thoại cho đội hình đa tuyến KvK.",
        detailEn: "Expand Troop Skins, Relics, and 5★ Mythic Gear Promotion for multi-queue KvK battles.",
      },
    ],
    highlightsVi: [
      "Cơ chế bản đồ đại dương & tranh đoạt cảng biển cùng liên minh.",
      "Mở rộng hệ thống Quân Trang, Bí Bảo và Đột Phá Trang Bị 5★ Thần Thoại.",
      "Tối ưu đội hình đa tuyến cho chiến trường KvK cường độ cao.",
    ],
    highlightsEn: [
      "Oceanic map mechanics and alliance coastal port battles.",
      "Expanded Troop Skins, Relics, and 5★ Mythic Gear Promotion.",
      "Multi-queue team optimization for high-intensity KvK.",
    ],
    toolLinks: [
      { labelVi: "Bảng Đột Phá Trang Bị 5★", labelEn: "5★ Gear Promotion Table", href: "/cong-cu/trang-bi?tab=hero-promo", primary: true },
      { labelVi: "Xem 3 Hệ Anh Hùng", labelEn: "Explore 3 Hero Systems", href: "/anh-hung" },
    ],
    hasPendingGuide: true,
    theme: {
      isDark: false,
      pageBg: "#E4F5F2",
      surfaceBg: "#FFFFFF",
      surfaceAltBg: "#D1ECE8",
      borderColor: "#98CFCB",
      textPrimary: "#103E50",
      textSecondary: "#1D5664",
      accentColor: "#167D83",
      badgeBg: "#167D83",
      badgeText: "#FFFFFF",
      primaryBtnBg: "#103E50",
      primaryBtnText: "#E4F5F2",
      secondaryBtnBg: "#D1ECE8",
      secondaryBtnText: "#103E50",
      heroTitleColor: "#F2FCFA",
      heroSubtitleColor: "#D6F1EC",
      heroScrim: "linear-gradient(to top, rgba(16,62,80,0.92) 0%, rgba(16,62,80,0.56) 50%, rgba(16,62,80,0.14) 100%)",
      tableHeaderBg: "#D1ECE8",
      tableHeaderText: "#103E50",
      switcherActiveBg: "#103E50",
      switcherActiveText: "#E4F5F2",
      switcherIdleBg: "#FFFFFF",
      switcherIdleText: "#103E50",
    },
  },
  {
    id: "s5",
    code: "S5",
    href: "/seasons/s5",
    nameVi: "Du Hành Vân Hải",
    nameEn: "Voyage of the Cloud Sea",
    sceneCaptionVi: "Thành nổi nhô khỏi biển mây trắng, cầu đá khuất sương và ánh bình minh.",
    sceneCaptionEn: "Floating citadel rising above white clouds, stone bridge in mist, and dawn light.",
    statusBadgeVi: "Mùa 5 · Mùa Mới Nhất",
    statusBadgeEn: "Season 5 · Latest Season",
    summaryVi:
      "Hành trình chinh phục biển mây cùng những thử thách mùa giải mới nhất, hoàn thiện Trang Bị Lãnh Chúa Thần Thoại Bậc 4, Sách Thánh và các chiến dịch công thành liên máy chủ đỉnh cao.",
    summaryEn:
      "The latest cloud-sea campaign featuring endgame Mythic Tier 4 Lord Gear, Sacred Codex completion, and pinnacle cross-server sieges.",
    desktopImage: "/images/seasons/s5.svg",
    mobileImage: "/images/seasons/s5-mobile.svg",
    imageAltVi: "Tranh minh họa Mùa S5 Du Hành Vân Hải: thành nổi giữa biển mây trắng, cầu đá và ánh bình minh",
    imageAltEn: "Season 5 illustration: floating sky citadel above white clouds with stone bridge and dawn glow",
    milestones: [
      {
        phaseVi: "Chiến dịch biển mây",
        phaseEn: "Cloud Sea Campaign",
        titleVi: "Khám phá vùng đất trên mây",
        titleEn: "Explore the Cloud Sea Realm",
        detailVi: "Chinh phục vùng đất trên mây cùng hệ thống mục tiêu và phần thưởng mùa giải mới nhất.",
        detailEn: "Conquer the floating cloud-sea territories with the newest season objectives.",
      },
      {
        phaseVi: "Đỉnh cao cuối game",
        phaseEn: "Endgame Pinnacle",
        titleVi: "Trang Bị Lãnh Chúa Thần Thoại Bậc 4 & Sách Thánh",
        titleEn: "Mythic Tier 4 Lord Gear & Sacred Codex",
        detailVi: "Giai đoạn tối đa hóa Trang Bị Lãnh Chúa Thần Thoại Bậc 4, Sách Thánh và các trận công thành liên máy chủ.",
        detailEn: "Maximize Mythic T4 Lord Gear, Sacred Codex, and cross-server alliance sieges.",
      },
    ],
    highlightsVi: [
      "Khám phá vùng đất trên mây với hệ thống mục tiêu và phần thưởng mới.",
      "Giai đoạn tối đa hóa Trang Bị Lãnh Chúa Thần Thoại Bậc 4 & Sách Thánh.",
      "Các trận công thành liên máy chủ quy tụ những liên minh mạnh nhất.",
    ],
    highlightsEn: [
      "Explore the cloud-sea territories with new seasonal objectives and rewards.",
      "Maximize Mythic Tier 4 Lord Gear and Sacred Codex progression.",
      "Pinnacle cross-server alliance sieges.",
    ],
    toolLinks: [
      { labelVi: "Tính Trang Bị Lãnh Chúa Bậc 4", labelEn: "Lord Gear T4 Calculator", href: "/cong-cu/trang-bi?tab=lord-gear", primary: true },
      { labelVi: "Xem Bảng Sách Thánh", labelEn: "Sacred Codex Table", href: "/cong-cu/trang-bi?tab=sacred-codex" },
    ],
    hasPendingGuide: true,
    theme: {
      isDark: false,
      pageBg: "#FAF8F2",
      surfaceBg: "#FFFFFF",
      surfaceAltBg: "#EEF4F8",
      borderColor: "#CFDCE6",
      textPrimary: "#2D4153",
      textSecondary: "#465D73",
      accentColor: "#2D4153",
      badgeBg: "#D9E7EF",
      badgeText: "#2D4153",
      primaryBtnBg: "#2D4153",
      primaryBtnText: "#FAF8F2",
      secondaryBtnBg: "#E6EFF5",
      secondaryBtnText: "#2D4153",
      heroTitleColor: "#1E3040",
      heroSubtitleColor: "#334A5E",
      heroScrim: "linear-gradient(to bottom, rgba(250,248,242,0.92) 0%, rgba(250,248,242,0.72) 38%, rgba(250,248,242,0.08) 76%, rgba(250,248,242,0.88) 100%)",
      tableHeaderBg: "#E6EFF5",
      tableHeaderText: "#2D4153",
      switcherActiveBg: "#2D4153",
      switcherActiveText: "#FAF8F2",
      switcherIdleBg: "#FFFFFF",
      switcherIdleText: "#2D4153",
    },
  },
];

export function getSeasonById(id: SeasonId): SeasonEntry {
  return SEASONS_DATA.find((s) => s.id === id) ?? SEASONS_DATA[0];
}

// S0 có tranh riêng và chưa có cảnh trong bản đồ 3D S1–S5.
export const ROYAL_CITY: SeasonEntry<"s0"> = {
  id: "s0",
  code: "S0",
  href: "/seasons/s0",
  nameVi: "Vương Thành",
  nameEn: "Royal City",
  sceneCaptionVi: "Dưới vòm sáng xanh, bốn tháp canh bao quanh cung điện mái vàng.",
  sceneCaptionEn: "Four towers guard the golden palace beneath a dome of blue light.",
  statusBadgeVi: "Mùa S0 · Vương Thành",
  statusBadgeEn: "Season S0 · Royal City",
  summaryVi: "Từ những mái nhà đỏ trong lãnh địa, mở bản đồ Thế Giới để tìm Vương Thành. Cung điện xây trên nền đá cao, có tường thành nhiều cạnh và các tháp pha lê ở bốn góc.",
  summaryEn: "Leave the red roofs of your settlement and open the World map to find the Royal City. Look for the palace on a high stone platform, surrounded by angular walls and four crystal towers.",
  desktopImage: "/images/seasons/chronicle/s0-1200.webp",
  mobileImage: "/images/seasons/chronicle/s0-480.webp",
  imageAltVi: "Tranh Vương Thành S0 dưới vòm sáng xanh",
  imageAltEn: "The Royal City of S0 beneath a blue dome",
  milestones: [
    {
      phaseVi: "Lãnh địa", phaseEn: "Settlement",
      titleVi: "Chuẩn bị đội hình", titleEn: "Prepare your team",
      detailVi: "Thử đặt hai Anh Hùng đỡ đòn ở hàng trước, hai Anh Hùng hỗ trợ ở giữa và hai Anh Hùng gây sát thương ở sau.",
      detailEn: "Try two tanks in front, two supports in the middle and two damage dealers in the back.",
    },
    {
      phaseVi: "Thế Giới", phaseEn: "World",
      titleVi: "Đọc thông tin trên bản đồ", titleEn: "Read the map",
      detailVi: "Chọn mục tiêu để xem tên, trạng thái kiểm soát và thời gian bảo vệ còn lại nếu có.",
      detailEn: "Select a target to see its name, who controls it and any remaining protection time.",
    },
  ],
  highlightsVi: [
    "Trong lãnh địa, kiểm tra gỗ, đá và lương thực trước khi chọn công trình cần nâng.",
    "Trên bản đồ Thế Giới, phân biệt Vương Thành có nhiều tháp canh với Tháp Ma Thuật có một viên pha lê vàng trên đỉnh.",
    "Đọc tên và tọa độ mục tiêu trước khi chia sẻ vị trí với đồng minh. Ngoại trang có thể khiến các lâu đài trông rất khác nhau.",
  ],
  highlightsEn: [
    "Check wood, stone and food in your settlement before choosing your next upgrade.",
    "On the World map, look for several towers around the Royal City. The Magic Tower has a single gold crystal at its peak.",
    "Check the target name and coordinates before sharing a location with allies. Castle skins can change how a building looks.",
  ],
  toolLinks: [
    { labelVi: "Lập đội", labelEn: "Team builder", href: "/doi-hinh" },
    { labelVi: "Nâng cấp Pháo Đài", labelEn: "Castle upgrades", href: "/cong-cu/phao-dai" },
  ],
  theme: SEASONS_DATA[0].theme,
};

export const CHRONICLES: SeasonEntry<ChronicleId>[] = [ROYAL_CITY, ...SEASONS_DATA];
