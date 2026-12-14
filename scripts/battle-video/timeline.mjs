// Master choreography & event timeline for "TAM HỆ TRANH BÁ: ĐẠI CHIẾN VƯƠNG THÀNH"
// Deterministic 78.0s @ 30fps = 2,340 frames showcasing all 4 asset categories:
// - public/images/heroes/{lien-minh,thien-nhien,bo-toc}/*.png
// - public/images/hero-skins/*-512.webp
// - public/images/skins/*-416.webp
// - public/images/exclusive/*.webp

export const VIDEO_CONFIG = {
  width: 1920,
  height: 1080,
  fps: 30,
  duration: 78.0,
  totalFrames: 2340,
  titleVi: "TAM HỆ TRANH BÁ: ĐẠI CHIẾN VƯƠNG THÀNH",
  subtitleVi: "LIÊN MINH · THIÊN NHIÊN · BỘ TỘC — ĐẠI CHIẾN THẦN BINH & KỸ NĂNG",
};

export const FACTION_STYLE = {
  league: {
    nameVi: "LIÊN MINH",
    primary: "#38bdf8",
    secondary: "#fde047",
    dark: "#0c2b52",
    glow: "rgba(56, 189, 248, 0.78)",
  },
  nature: {
    nameVi: "THIÊN NHIÊN",
    primary: "#34d399",
    secondary: "#22d3ee",
    dark: "#0a3b2e",
    glow: "rgba(52, 211, 153, 0.78)",
  },
  horde: {
    nameVi: "BỘ TỘC",
    primary: "#f97316",
    secondary: "#ef4444",
    dark: "#4a120d",
    glow: "rgba(249, 115, 22, 0.78)",
  },
};

export const ACTS = [
  { id: "intro", start: 0.0, end: 6.0, labelVi: "MỞ MÀN · TAM THÀNH ĐỐI ĐẦU", bg: "/images/seasons/chronicle/s0-1200.webp", tint: "#0a162d" },
  { id: "act1", start: 6.0, end: 23.0, labelVi: "HỒI I · THIẾT GIÁP & BĂNG LỬA", bg: "/images/seasons/chronicle/s1-1200.webp", tint: "#231208" },
  { id: "act2", start: 23.0, end: 40.5, labelVi: "HỒI II · RỪNG CỔ ĐẠI & ĐẠI THỦY TRIỀU", bg: "/images/seasons/chronicle/s4-1200.webp", tint: "#08222a" },
  { id: "act3", start: 40.5, end: 58.0, labelVi: "HỒI III · PHÉP MÀU HỒI SINH & KIM CÔ CHẤN THIÊN", bg: "/images/seasons/chronicle/s3-1200.webp", tint: "#1a0e29" },
  { id: "act4", start: 58.0, end: 73.5, labelVi: "HỒI IV · THỨC TỈNH NGOẠI TRANG & TẤT SÁT TAM HỆ", bg: "/images/seasons/chronicle/s5-1200.webp", tint: "#0e1d36" },
  { id: "outro", start: 73.5, end: 78.0, labelVi: "VĨ THANH · CHỌN HỆ CỦA BẠN", bg: "/images/seasons/chronicle/s5-1200.webp", tint: "#091326" },
];

export const CASTLE_SKINS = [
  { id: "thien-van", nameVi: "Thiên Văn Đô Thành", faction: "league", image: "/images/skins/thien-van-do-thanh-416.webp" },
  { id: "ngoi-vuong", nameVi: "Ngôi Vương Ánh Trăng", faction: "league", image: "/images/skins/ngoi-vuong-anh-trang-416.webp" },
  { id: "cay-hy-vong", nameVi: "Cây Hy Vọng", faction: "nature", image: "/images/skins/cay-hy-vong-416.webp" },
  { id: "den-tho-hai-trieu", nameVi: "Đền Thờ Hải Triều", faction: "nature", image: "/images/skins/den-tho-hai-trieu-416.webp" },
  { id: "phuong-hoang-lua", nameVi: "Thành Phượng Hoàng Lửa", faction: "horde", image: "/images/skins/thanh-phuong-hoang-lua-416.webp" },
  { id: "kho-bau-rong", nameVi: "Kho Báu Rồng", faction: "horde", image: "/images/skins/kho-bau-rong-416.webp" },
];

export const EXCLUSIVE_ICONS = [
  "/images/exclusive/thanh-do.webp",
  "/images/exclusive/cong-chua-tuong-vy.webp",
  "/images/exclusive/tham-phan.webp",
  "/images/exclusive/giam-muc.webp",
  "/images/exclusive/phap-su-lua.webp",
  "/images/exclusive/nguoi-giu-bi-mat.webp",
  "/images/exclusive/tho-phep.webp",
  "/images/exclusive/chiem-tinh.webp",
  "/images/exclusive/tu-nu.webp",
  "/images/exclusive/thi-nhan.webp",
];

// Full cast of all 33 heroes across 3 factions + skins & exclusive weapons
export const HERO_CATALOG = {
  // === LIÊN MINH (10) ===
  "cong-chua-tuong-vy": { name: "Công Chúa Tường Vi", role: "Tanker", faction: "league", img: "/images/heroes/lien-minh/cong-chua-tuong-vy.png", skin: "/images/hero-skins/tinh-than-valkyrie-512.webp", skinName: "Tinh Thần Valkyrie", excl: "/images/exclusive/cong-chua-tuong-vy.webp", exclName: "Thời Đại Anh Hùng", maxHp: 115000 },
  "tham-phan": { name: "Thẩm Phán", role: "Tanker", faction: "league", img: "/images/heroes/lien-minh/tham-phan.png", skin: "/images/hero-skins/chien-vuong-uy-dung-512.webp", skinName: "Chiến Vương Uy Dũng", excl: "/images/exclusive/tham-phan.webp", exclName: "Xét Xử", maxHp: 108000 },
  "nguoi-giu-bi-mat": { name: "Người Giữ Bí Mật", role: "Tanker", faction: "league", img: "/images/heroes/lien-minh/nguoi-giu-bi-mat.png", skin: null, skinName: null, excl: "/images/exclusive/nguoi-giu-bi-mat.webp", exclName: "0 Độ Tuyệt Đối", maxHp: 98000 },
  "tu-nu": { name: "Tu Nữ", role: "Hồi Máu", faction: "league", img: "/images/heroes/lien-minh/tu-nu.png", skin: null, skinName: null, excl: "/images/exclusive/tu-nu.webp", exclName: "Thánh Ân", maxHp: 82000 },
  "thi-nhan": { name: "Thi Nhân", role: "Buff", faction: "league", img: "/images/heroes/lien-minh/thi-nhan.png", skin: "/images/hero-skins/hiep-dao-512.webp", skinName: "Hiệp Đạo", excl: "/images/exclusive/thi-nhan.webp", exclName: "Hạc Cầm Hoàng Gia", maxHp: 80000 },
  "phap-su-lua": { name: "Pháp Sư Lửa", role: "Dame", faction: "league", img: "/images/heroes/lien-minh/phap-su-lua.png", skin: "/images/hero-skins/hau-due-rong-512.webp", skinName: "Hậu Duệ Rồng", excl: "/images/exclusive/phap-su-lua.webp", exclName: "Hơi Thở Rồng", maxHp: 86000 },
  "thanh-do": { name: "Thánh Đồ", role: "Dame Thần Thoại", faction: "league", img: "/images/heroes/lien-minh/thanh-do.png", skin: "/images/hero-skins/am-nguyet-512.webp", skinName: "Ám Nguyệt", excl: "/images/exclusive/thanh-do.webp", exclName: "Chính Nghĩa Bất Bại", maxHp: 112000 },
  "giam-muc": { name: "Giám Mục", role: "Dame Thần Thoại", faction: "league", img: "/images/heroes/lien-minh/giam-muc.png", skin: "/images/hero-skins/hac-anh-xa-512.webp", skinName: "Hắc Ảnh Xà", excl: "/images/exclusive/giam-muc.webp", exclName: "Thánh Ước Ánh Sáng", maxHp: 102000 },
  "chiem-tinh": { name: "Nhà Chiêm Tinh", role: "Dame", faction: "league", img: "/images/heroes/lien-minh/chiem-tinh.png", skin: "/images/hero-skins/pha-le-bang-512.webp", skinName: "Pha Lê Băng", excl: "/images/exclusive/chiem-tinh.webp", exclName: "Tinh Hà", maxHp: 84000 },
  "tho-phep": { name: "Thợ Phép", role: "Buff Thần Thoại", faction: "league", img: "/images/heroes/lien-minh/tho-phep.png", skin: null, skinName: null, excl: "/images/exclusive/tho-phep.webp", exclName: "Hỏa Thần Tư", maxHp: 94000 },

  // === THIÊN NHIÊN (11) ===
  "tam-thai-tu": { name: "Tam Thái Tử", role: "Tanker Thần Thoại", faction: "nature", img: "/images/heroes/thien-nhien/tam-thai-tu.png", skin: null, skinName: null, excl: null, exclName: null, maxHp: 118000 },
  "hao-si": { name: "Hào Sĩ", role: "Tanker Thần Thoại", faction: "nature", img: "/images/heroes/thien-nhien/hao-si.png", skin: null, skinName: null, excl: null, exclName: null, maxHp: 112000 },
  "hien-gia": { name: "Hiền Giả", role: "Tanker", faction: "nature", img: "/images/heroes/thien-nhien/hien-gia.png", skin: null, skinName: null, excl: null, exclName: null, maxHp: 102000 },
  "nguoi-cay": { name: "Người Cây", role: "Tanker", faction: "nature", img: "/images/heroes/thien-nhien/nguoi-cay.png", skin: null, skinName: null, excl: null, exclName: null, maxHp: 104000 },
  "tu-si": { name: "Tu Sĩ", role: "Hồi Máu", faction: "nature", img: "/images/heroes/thien-nhien/tu-si.png", skin: null, skinName: null, excl: null, exclName: null, maxHp: 86000 },
  "thieu-nu-rung-xanh": { name: "Thiếu Nữ Rừng Xanh", role: "Buff", faction: "nature", img: "/images/heroes/thien-nhien/thieu-nu-rung-xanh.png", skin: null, skinName: null, excl: null, exclName: null, maxHp: 84000 },
  "ho-ly-sen-dao": { name: "Hồ Ly Sen Đào", role: "Buff Thần Thoại", faction: "nature", img: "/images/heroes/thien-nhien/ho-ly-sen-dao.png", skin: null, skinName: null, excl: null, exclName: null, maxHp: 94000 },
  "su-gia-thuy-trieu": { name: "Sứ Giả Thủy Triều", role: "Dame Thần Thoại", faction: "nature", img: "/images/heroes/thien-nhien/su-gia-thuy-trieu.png", skin: null, skinName: null, excl: null, exclName: null, maxHp: 110000 },
  "yeu-tinh": { name: "Yêu Tinh", role: "Dame", faction: "nature", img: "/images/heroes/thien-nhien/yeu-tinh.png", skin: null, skinName: null, excl: null, exclName: null, maxHp: 82000 },
  "phong-hanh-gia": { name: "Phong Hành Giả", role: "Dame", faction: "nature", img: "/images/heroes/thien-nhien/phong-hanh-gia.png", skin: null, skinName: null, excl: null, exclName: null, maxHp: 80000 },
  "nguoi-canh-gac": { name: "Người Canh Gác", role: "Buff", faction: "nature", img: "/images/heroes/thien-nhien/nguoi-canh-gac.png", skin: null, skinName: null, excl: null, exclName: null, maxHp: 84000 },

  // === BỘ TỘC (12) ===
  "hoang-tu-sa-mac": { name: "Hoàng Tử Sa Mạc", role: "Tanker Thần Thoại", faction: "horde", img: "/images/heroes/bo-toc/hoang-tu-sa-mac.png", skin: null, skinName: null, excl: null, exclName: null, maxHp: 120000 },
  "dau-si-man-ro": { name: "Đấu Sĩ Man Rợ", role: "Tanker", faction: "horde", img: "/images/heroes/bo-toc/dau-si-man-ro.png", skin: null, skinName: null, excl: null, exclName: null, maxHp: 105000 },
  "giao-quan-kiem-thuat": { name: "Giáo Quan Kiếm Thuật", role: "Tanker", faction: "horde", img: "/images/heroes/bo-toc/giao-quan-kiem-thuat.png", skin: null, skinName: null, excl: null, exclName: null, maxHp: 96000 },
  "nha-luyen-thu": { name: "Nhà Luyện Thú", role: "Tanker Thần Thoại", faction: "horde", img: "/images/heroes/bo-toc/nha-luyen-thu.png", skin: null, skinName: null, excl: null, exclName: null, maxHp: 114000 },
  "shaman": { name: "Shaman", role: "Hồi Máu", faction: "horde", img: "/images/heroes/bo-toc/shaman.png", skin: null, skinName: null, excl: null, exclName: null, maxHp: 84000 },
  "phu-thuy": { name: "Phù Thủy", role: "Hồi Máu Thần Thoại", faction: "horde", img: "/images/heroes/bo-toc/phu-thuy.png", skin: null, skinName: null, excl: null, exclName: null, maxHp: 96000 },
  "linh-su-hac-am": { name: "Linh Sư Hắc Ám", role: "Hồi Máu Thần Thoại", faction: "horde", img: "/images/heroes/bo-toc/linh-su-hac-am.png", skin: null, skinName: null, excl: null, exclName: null, maxHp: 95000 },
  "thay-dong": { name: "Thầy Đồng", role: "Buff", faction: "horde", img: "/images/heroes/bo-toc/thay-dong.png", skin: null, skinName: null, excl: null, exclName: null, maxHp: 85000 },
  "thuat-si": { name: "Thuật Sĩ", role: "Buff", faction: "horde", img: "/images/heroes/bo-toc/thuat-si.png", skin: null, skinName: null, excl: null, exclName: null, maxHp: 83000 },
  "tho-san-hoang-da": { name: "Thợ Săn Hoang Dã", role: "Dame", faction: "horde", img: "/images/heroes/bo-toc/tho-san-hoang-da.png", skin: null, skinName: null, excl: null, exclName: null, maxHp: 82000 },
  "du-si": { name: "Du Sĩ", role: "Dame Thần Thoại", faction: "horde", img: "/images/heroes/bo-toc/du-si.png", skin: null, skinName: null, excl: null, exclName: null, maxHp: 112000 },
  "thanh-nu-gio-bao": { name: "Thánh Nữ Gió Bão", role: "Dame Thần Thoại", faction: "horde", img: "/images/heroes/bo-toc/thanh-nu-gio-bao.png", skin: null, skinName: null, excl: null, exclName: null, maxHp: 102000 },
};

// Actor placements across Acts. Each actor tracks position waypoints + baseline scale
export const ACTOR_STAGES = [
  // === INTRO / ALL HERO CAMEOS SHOWCASE (0..6s handled separately + Act placements) ===
  // Act I League Left vs Horde Right (6..23s) & carried forward with dynamic reinforcements
  { id: "cong-chua-tuong-vy", baseX: 670, baseY: 635, facing: 1, spawnAt: 5.8, despawnAt: 78.0, size: 185 },
  { id: "tham-phan", baseX: 625, baseY: 765, facing: 1, spawnAt: 5.8, despawnAt: 78.0, size: 185 },
  { id: "nguoi-giu-bi-mat", baseX: 550, baseY: 545, facing: 1, spawnAt: 5.8, despawnAt: 58.0, size: 175 },
  { id: "tu-nu", baseX: 375, baseY: 605, facing: 1, spawnAt: 5.9, despawnAt: 78.0, size: 165 },
  { id: "thi-nhan", baseX: 350, baseY: 745, facing: 1, spawnAt: 5.9, despawnAt: 58.0, size: 165 },
  { id: "phap-su-lua", baseX: 215, baseY: 660, facing: 1, spawnAt: 6.0, despawnAt: 58.0, size: 175 },

  { id: "hoang-tu-sa-mac", baseX: 1245, baseY: 645, facing: -1, spawnAt: 5.8, despawnAt: 78.0, size: 192 },
  { id: "dau-si-man-ro", baseX: 1295, baseY: 775, facing: -1, spawnAt: 5.8, despawnAt: 58.0, size: 182 },
  { id: "giao-quan-kiem-thuat", baseX: 1355, baseY: 545, facing: -1, spawnAt: 5.8, despawnAt: 58.0, size: 175 },
  { id: "shaman", baseX: 1525, baseY: 615, facing: -1, spawnAt: 5.9, despawnAt: 58.0, size: 165 },
  { id: "thuat-si", baseX: 1555, baseY: 750, facing: -1, spawnAt: 5.9, despawnAt: 58.0, size: 168 },
  { id: "tho-san-hoang-da", baseX: 1695, baseY: 670, facing: -1, spawnAt: 6.0, despawnAt: 58.0, size: 170 },

  // Act II Nature Arrival in Upper-Center / Tri-Angle Storm (23..78s)
  { id: "tam-thai-tu", baseX: 915, baseY: 645, facing: 1, spawnAt: 22.8, despawnAt: 78.0, size: 185 },
  { id: "hao-si", baseX: 1050, baseY: 650, facing: -1, spawnAt: 23.0, despawnAt: 78.0, size: 182 },
  { id: "hien-gia", baseX: 780, baseY: 660, facing: -1, spawnAt: 23.2, despawnAt: 58.0, size: 170 },
  { id: "nguoi-cay", baseX: 1150, baseY: 665, facing: 1, spawnAt: 23.2, despawnAt: 58.0, size: 176 },
  { id: "ho-ly-sen-dao", baseX: 870, baseY: 560, facing: 1, spawnAt: 23.4, despawnAt: 78.0, size: 168 },
  { id: "su-gia-thuy-trieu", baseX: 1055, baseY: 555, facing: -1, spawnAt: 23.4, despawnAt: 78.0, size: 178 },
  { id: "tu-si", baseX: 705, baseY: 575, facing: -1, spawnAt: 23.6, despawnAt: 78.0, size: 160 },
  { id: "thieu-nu-rung-xanh", baseX: 1220, baseY: 575, facing: 1, spawnAt: 23.6, despawnAt: 78.0, size: 160 },
  { id: "yeu-tinh", baseX: 590, baseY: 515, facing: 1, spawnAt: 24.0, despawnAt: 58.0, size: 155 },
  { id: "phong-hanh-gia", baseX: 1320, baseY: 515, facing: -1, spawnAt: 24.0, despawnAt: 58.0, size: 155 },
  { id: "nguoi-canh-gac", baseX: 960, baseY: 505, facing: 1, spawnAt: 24.2, despawnAt: 58.0, size: 156 },

  // Act III Horde Mythic Reinforcements (40.5..78s)
  { id: "nha-luyen-thu", baseX: 1380, baseY: 850, facing: -1, spawnAt: 40.3, despawnAt: 78.0, size: 184 },
  { id: "phu-thuy", baseX: 1500, baseY: 525, facing: -1, spawnAt: 40.3, despawnAt: 78.0, size: 174 },
  { id: "linh-su-hac-am", baseX: 1630, baseY: 815, facing: -1, spawnAt: 40.5, despawnAt: 78.0, size: 172 },
  { id: "thay-dong", baseX: 1715, baseY: 560, facing: -1, spawnAt: 40.5, despawnAt: 58.0, size: 166 },
  { id: "du-si", baseX: 1410, baseY: 705, facing: -1, spawnAt: 40.6, despawnAt: 78.0, size: 192 },
  { id: "thanh-nu-gio-bao", baseX: 1690, baseY: 720, facing: -1, spawnAt: 40.6, despawnAt: 78.0, size: 178 },

  // Act IV League Mythic Vanguard (58..78s)
  { id: "thanh-do", baseX: 430, baseY: 700, facing: 1, spawnAt: 57.6, despawnAt: 78.0, size: 192 },
  { id: "giam-muc", baseX: 235, baseY: 625, facing: 1, spawnAt: 57.8, despawnAt: 78.0, size: 178 },
  { id: "tho-phep", baseX: 470, baseY: 830, facing: 1, spawnAt: 57.8, despawnAt: 78.0, size: 176 },
  { id: "chiem-tinh", baseX: 255, baseY: 805, facing: 1, spawnAt: 58.0, despawnAt: 78.0, size: 176 },
];

// Scripted combat events, dialogue, skins, exclusive cut-ins, CC, stun, lifesteal, heal, KO & resurrection
export const COMBAT_EVENTS = [
  // === INTRO ===
  {
    type: "dialogue", start: 1.8, end: 5.5, heroId: "thanh-do",
    text: "Ba thế lực hội tụ trước Vương Thành! Liên Minh — chuẩn bị nghênh chiến!"
  },
  {
    type: "fx", start: 0.6, end: 5.8, kind: "intro_clash", sfx: "horn_intro", pan: 0.0
  },

  // === ACT I: LIÊN MINH vs BỘ TỘC (6..23s) ===
  {
    type: "skin_awaken", start: 6.4, end: 8.1, heroId: "thi-nhan",
    newSkin: "/images/hero-skins/hiep-dao-512.webp", skinLabel: "Hiệp Đạo",
    feedText: "Thi Nhân thức tỉnh skin Hiệp Đạo!", pan: -0.5, sfx: "awaken"
  },
  {
    type: "skill", start: 6.8, end: 8.6, caster: "thi-nhan", targets: ["cong-chua-tuong-vy", "tham-phan", "phap-su-lua"],
    skillName: "Khúc Ca Khích Lệ", style: "music_buff", excl: "/images/exclusive/thi-nhan.webp",
    text: "+TỐC ĐÁNH", color: "#fde047", sfx: "harp_buff", pan: -0.5
  },
  {
    type: "dialogue", start: 7.4, end: 10.6, heroId: "cong-chua-tuong-vy",
    text: "Khiên Hoàng Gia giáng lâm — giữ vững phòng tuyến Liên Minh!"
  },
  {
    type: "shield", start: 8.0, end: 10.2, caster: "cong-chua-tuong-vy", targets: ["cong-chua-tuong-vy", "tham-phan", "nguoi-giu-bi-mat"],
    skillName: "Khiên Hoàng Gia", amount: 34000, excl: "/images/exclusive/cong-chua-tuong-vy.webp",
    color: "#38bdf8", sfx: "shield", pan: -0.35
  },
  {
    type: "dash_slash", start: 9.6, end: 11.4, caster: "hoang-tu-sa-mac", targets: ["cong-chua-tuong-vy", "tham-phan"],
    skillName: "Bão Cát Song Đao", dmg: [29800, 31400], crit: true, color: "#fb923c",
    sfx: "sand_slash", pan: 0.25, shake: 12
  },
  {
    type: "dialogue", start: 10.7, end: 13.5, heroId: "hoang-tu-sa-mac",
    text: "Bão cát Bộ Tộc sẽ xé nát bức tường thép của các ngươi!"
  },
  {
    type: "jump_slam", start: 11.5, end: 13.6, caster: "dau-si-man-ro", targets: ["cong-chua-tuong-vy", "tham-phan"],
    skillName: "Chùy Gai Nghiền Nát", dmg: [26400, 28900], status: "stun", statusLabel: "⚡ CHOÁNG",
    statusDur: 2.5, color: "#f97316", sfx: "heavy_slam", pan: -0.2, shake: 18,
    feedText: "Đấu Sĩ Man Rợ làm CHOÁNG tuyến đầu!"
  },
  {
    type: "lifesteal", start: 13.3, end: 15.2, caster: "thuat-si", targets: ["cong-chua-tuong-vy", "tham-phan", "tu-nu"],
    healTargets: ["thuat-si", "hoang-tu-sa-mac", "dau-si-man-ro"],
    skillName: "Khế Ước Huyết Thuật", dmg: [22500, 21800, 19400], healAmt: 26800,
    color: "#e11d48", sfx: "lifesteal", pan: 0.45,
    feedText: "Thuật Sĩ kích hoạt HÚT MÁU toàn đội!"
  },
  {
    type: "cutin", start: 15.1, end: 16.4, heroId: "nguoi-giu-bi-mat",
    skillName: "0 Độ Tuyệt Đối · Kết Giới Cấm", excl: "/images/exclusive/nguoi-giu-bi-mat.webp",
    faction: "league", sfx: "cutin_ice", pan: -0.3
  },
  {
    type: "dialogue", start: 15.2, end: 18.2, heroId: "nguoi-giu-bi-mat",
    text: "Kết Giới Cấm kích hoạt — đóng băng và câm lặng toàn tuyến địch!"
  },
  {
    type: "cc_nova", start: 16.4, end: 18.2, caster: "nguoi-giu-bi-mat", targets: ["hoang-tu-sa-mac", "dau-si-man-ro", "giao-quan-kiem-thuat", "thuat-si"],
    skillName: "Kết Giới Cấm", dmg: [24200, 22900, 27500, 21000],
    statuses: { "hoang-tu-sa-mac": "freeze", "dau-si-man-ro": "silence", "giao-quan-kiem-thuat": "freeze", "thuat-si": "silence" },
    statusDur: 2.8, color: "#67e8f9", sfx: "ice_shatter", pan: 0.35, shake: 11,
    feedText: "Người Giữ Bí Mật ĐÓNG BĂNG & CÂM LẶNG!"
  },
  {
    type: "skin_awaken", start: 17.6, end: 19.1, heroId: "phap-su-lua",
    newSkin: "/images/hero-skins/hau-due-rong-512.webp", skinLabel: "Hậu Duệ Rồng",
    feedText: "Pháp Sư Lửa thức tỉnh skin Hậu Duệ Rồng!", pan: -0.6, sfx: "awaken"
  },
  {
    type: "meteor_barrage", start: 18.2, end: 20.6, caster: "phap-su-lua", targets: ["giao-quan-kiem-thuat", "hoang-tu-sa-mac", "tho-san-hoang-da"],
    skillName: "Hơi Thở Rồng Bất Định", excl: "/images/exclusive/phap-su-lua.webp",
    dmg: [69500, 34200, 38100], crit: true, koIds: ["giao-quan-kiem-thuat"],
    color: "#fb7185", sfx: "fire_dragon", pan: 0.4, shake: 16,
    feedText: "💀 Giáo Quan Kiếm Thuật TỬ TRẬN!"
  },
  {
    type: "heal_wave", start: 20.3, end: 22.8, caster: "tu-nu", targets: ["cong-chua-tuong-vy", "tham-phan", "tu-nu"],
    skillName: "Thánh Quang Chữa Lành", excl: "/images/exclusive/tu-nu.webp",
    healAmt: 38500, color: "#4ade80", sfx: "heal_chime", pan: -0.45,
    feedText: "Tu Nữ hồi +38,500 HP cho Liên Minh"
  },
  {
    type: "heal_wave", start: 20.7, end: 22.8, caster: "shaman", targets: ["hoang-tu-sa-mac", "dau-si-man-ro", "tho-san-hoang-da"],
    skillName: "Nhịp Trống Linh Hồn", healAmt: 29400, color: "#facc15", sfx: "drum_heal", pan: 0.5
  },

  // === ACT II: THIÊN NHIÊN GIÁNG LÂM & SÓNG THẦN (23..40.5s) ===
  {
    type: "wave_entry", start: 22.8, end: 25.0, faction: "nature",
    castleImage: "/images/skins/den-tho-hai-trieu-416.webp", castleName: "Đền Thờ Hải Triều",
    sfx: "nature_arrive", pan: 0.0, feedText: "🌿 Phe THIÊN NHIÊN đổ bộ chiến trường!"
  },
  {
    type: "dialogue", start: 24.2, end: 27.3, heroId: "tam-thai-tu",
    text: "Phong Hỏa Luân xuất kích — không ai cản nổi sức mạnh Thiên Nhiên!"
  },
  {
    type: "dash_slash", start: 24.5, end: 26.7, caster: "tam-thai-tu", targets: ["tham-phan", "hoang-tu-sa-mac", "dau-si-man-ro"],
    skillName: "Hỏa Tiêm Thương", dmg: [34800, 36200, 29400], crit: true,
    color: "#f97316", sfx: "fire_dash", pan: 0.0, shake: 14
  },
  {
    type: "root_bind", start: 26.8, end: 29.4, caster: "hien-gia", targets: ["tham-phan", "dau-si-man-ro", "tho-san-hoang-da"],
    skillName: "Cội Rễ Ràng Buộc", dmg: [24600, 27200, 23800], status: "root",
    statusDur: 2.8, color: "#22c55e", sfx: "root_snare", pan: -0.1,
    feedText: "🌿 Hiền Giả TRÓI CHÂN ba tướng địch!"
  },
  {
    type: "charm_lotus", start: 29.2, end: 31.8, caster: "ho-ly-sen-dao", targets: ["thuat-si", "hoang-tu-sa-mac", "phap-su-lua"],
    skillName: "Sen Đào Khai Nở · Mê Hoặc", dmg: [28400, 26100, 25500], status: "charm",
    statusDur: 2.6, color: "#f472b6", sfx: "lotus_charm", pan: 0.0,
    feedText: "🌸 Hồ Ly Sen Đào MÊ HOẶC chiến tuyến!"
  },
  {
    type: "dialogue", start: 29.6, end: 32.5, heroId: "ho-ly-sen-dao",
    text: "Hương sen đã tỏa — mọi đòn công của các ngươi sẽ chệch hướng!"
  },
  {
    type: "jump_slam", start: 31.6, end: 33.8, caster: "hao-si", targets: ["nguoi-giu-bi-mat", "dau-si-man-ro"],
    skillName: "Trúc Trượng Trấn Sơn", dmg: [36400, 38800], status: "stun", statusLabel: "⚡ CHOÁNG",
    statusDur: 2.3, color: "#34d399", sfx: "heavy_slam", pan: 0.0, shake: 16
  },
  {
    type: "volley", start: 32.4, end: 34.0, caster: "phong-hanh-gia", targets: ["cong-chua-tuong-vy", "shaman", "hoang-tu-sa-mac"],
    skillName: "Mưa Tên Bão Tố & Bầy Quạ", dmg: [24500, 28900, 21200],
    color: "#34d399", sfx: "arrow_volley", pan: 0.1
  },
  {
    type: "cutin", start: 33.9, end: 35.15, heroId: "su-gia-thuy-trieu",
    skillName: "Sóng Thần Triệu Hồi", excl: null, faction: "nature", sfx: "cutin_wave", pan: 0.0
  },
  {
    type: "dialogue", start: 34.1, end: 37.8, heroId: "su-gia-thuy-trieu",
    text: "Đại dương nghe lệnh — nhấn chìm toàn bộ chiến trường bằng Sóng Thần!"
  },
  {
    type: "tsunami", start: 35.15, end: 38.2, caster: "su-gia-thuy-trieu",
    targets: ["nguoi-giu-bi-mat", "dau-si-man-ro", "cong-chua-tuong-vy", "hoang-tu-sa-mac", "thuat-si"],
    skillName: "Sóng Thần Triệu Hồi", dmg: [74200, 71800, 35400, 34900, 33000], crit: true,
    koIds: ["nguoi-giu-bi-mat", "dau-si-man-ro"],
    color: "#22d3ee", sfx: "tsunami", pan: 0.0, shake: 20,
    feedText: "💀 Người Giữ Bí Mật & Đấu Sĩ Man Rợ TỬ TRẬN!"
  },
  {
    type: "heal_wave", start: 38.0, end: 40.3, caster: "tu-si", targets: ["tam-thai-tu", "hao-si", "hien-gia", "nguoi-cay"],
    skillName: "Dòng Suối Chữa Lành", healAmt: 34600, color: "#4ade80", sfx: "heal_chime", pan: -0.1
  },

  // === ACT III: PHÉP MÀU HỒI SINH & KIM CÔ CHẤN THIÊN (40.5..58s) ===
  {
    type: "wave_entry", start: 40.4, end: 42.5, faction: "horde",
    castleImage: "/images/skins/kho-bau-rong-416.webp", castleName: "Kho Báu Rồng",
    sfx: "horde_arrive", pan: 0.45, feedText: "🔥 Viện binh Thần Thoại BỘ TỘC xung trận!"
  },
  {
    type: "dash_slash", start: 41.8, end: 43.3, caster: "nha-luyen-thu", targets: ["tam-thai-tu", "hien-gia", "tham-phan"],
    skillName: "Capybara Xung Kích", dmg: [29400, 32100, 27800], crit: false,
    color: "#fb923c", sfx: "heavy_slam", pan: 0.2, shake: 12
  },
  {
    type: "cutin", start: 43.3, end: 44.55, heroId: "phu-thuy",
    skillName: "Linh Hồn Hồi Sinh", excl: null, faction: "horde", sfx: "cutin_revive", pan: 0.3
  },
  {
    type: "dialogue", start: 43.5, end: 47.4, heroId: "phu-thuy",
    text: "Linh hồn bất diệt, nghe ta hiệu triệu — HỒI SINH và xoay chuyển cục diện!"
  },
  {
    type: "resurrect", start: 44.55, end: 47.5, caster: "phu-thuy",
    reviveIds: ["dau-si-man-ro", "giao-quan-kiem-thuat", "nguoi-giu-bi-mat"],
    skillName: "Linh Hồn Hồi Sinh & Thánh Ân", healAmt: 58000,
    color: "#fde047", sfx: "resurrect", pan: 0.0, shake: 8,
    feedText: "✦ HỒI SINH! 3 Tướng tử trận trở lại chiến trường!"
  },
  {
    type: "lifesteal", start: 47.5, end: 49.9, caster: "linh-su-hac-am",
    targets: ["yeu-tinh", "phong-hanh-gia", "tu-nu", "thi-nhan"],
    healTargets: ["linh-su-hac-am", "hoang-tu-sa-mac", "nha-luyen-thu", "du-si"],
    skillName: "Nghi Lễ Bóng Tối", dmg: [32400, 34800, 26000, 27500], healAmt: 35800,
    color: "#c084fc", sfx: "lifesteal", pan: 0.35,
    feedText: "🩸 Linh Sư Hắc Ám hút +35,800 Sinh Lực!"
  },
  {
    type: "cutin", start: 49.9, end: 51.1, heroId: "du-si",
    skillName: "Kim Cô Chấn Thiên", excl: null, faction: "horde", sfx: "cutin_wukong", pan: 0.2
  },
  {
    type: "dialogue", start: 50.1, end: 53.5, heroId: "du-si",
    text: "Kim Cô Chấn Thiên! Phân thân hợp kích — nghiền nát cả tam quân!"
  },
  {
    type: "wukong_slam", start: 51.1, end: 54.0, caster: "du-si",
    targets: ["phong-hanh-gia", "nguoi-cay", "tam-thai-tu", "tham-phan", "hien-gia"],
    skillName: "Kim Cô Chấn Thiên", dmg: [68400, 72500, 44200, 41000, 39800], crit: true,
    status: "stun", statusDur: 2.5, koIds: ["phong-hanh-gia", "nguoi-cay"],
    color: "#f59e0b", sfx: "wukong_boom", pan: 0.0, shake: 24,
    feedText: "💀 Phong Hành Giả & Người Cây TỬ TRẬN bởi Kim Cô!"
  },
  {
    type: "storm_dance", start: 53.9, end: 56.3, caster: "thanh-nu-gio-bao",
    targets: ["yeu-tinh", "su-gia-thuy-trieu", "tam-thai-tu"],
    skillName: "Vũ Điệu Lông Vũ Bão Tố", dmg: [34200, 31500, 36800], crit: true,
    color: "#fb923c", sfx: "wind_storm", pan: 0.25, shake: 12
  },
  {
    type: "heal_wave", start: 55.2, end: 57.8, caster: "thieu-nu-rung-xanh",
    targets: ["tam-thai-tu", "hao-si", "su-gia-thuy-trieu", "tu-si"],
    skillName: "Chuông Gọi Rừng Xanh · Cứu Nguy", healAmt: 42500,
    color: "#4ade80", sfx: "heal_chime", pan: -0.1,
    feedText: "💚 Thiếu Nữ Rừng Xanh cứu nguy Tam Thái Tử (+42,500)"
  },

  // === ACT IV: THỨC TỈNH NGOẠI TRANG & ĐẠI VA CHẠM TAM HỆ (58..73.5s) ===
  {
    type: "wave_entry", start: 57.6, end: 59.5, faction: "league",
    castleImage: "/images/skins/ngoi-vuong-anh-trang-416.webp", castleName: "Ngôi Vương Ánh Trăng",
    sfx: "league_arrive", pan: -0.4, feedText: "🛡️ Đội hình Thần Thoại LIÊN MINH xuất kích!"
  },
  {
    type: "skill", start: 58.3, end: 59.9, caster: "tho-phep",
    targets: ["thanh-do", "cong-chua-tuong-vy", "tham-phan", "giam-muc", "chiem-tinh"],
    skillName: "Hỏa Thần Tư · Cơ Quan Tăng Tốc", excl: "/images/exclusive/tho-phep.webp",
    text: "FULL NỘ!", color: "#facc15", sfx: "gears_overdrive", pan: -0.45
  },
  {
    type: "skin_awaken", start: 59.4, end: 61.1, heroId: "thanh-do",
    newSkin: "/images/hero-skins/am-nguyet-512.webp", skinLabel: "Ám Nguyệt",
    feedText: "★ Thánh Đồ thức tỉnh skin Ám Nguyệt + Chính Nghĩa Bất Bại!", pan: -0.35, sfx: "awaken"
  },
  {
    type: "cutin", start: 59.9, end: 61.5, heroId: "thanh-do",
    skillName: "Chính Nghĩa Bất Bại · Ám Nguyệt", excl: "/images/exclusive/thanh-do.webp",
    faction: "league", sfx: "cutin_paragon", pan: -0.25
  },
  {
    type: "dialogue", start: 60.0, end: 63.3, heroId: "thanh-do",
    text: "Thức tỉnh Ám Nguyệt! Hào quang Liên Minh sẽ định đoạt trận chiến hôm nay!"
  },
  {
    type: "skin_awaken", start: 61.1, end: 62.5, heroId: "cong-chua-tuong-vy",
    newSkin: "/images/hero-skins/tinh-than-valkyrie-512.webp", skinLabel: "Tinh Thần Valkyrie",
    feedText: "★ Công Chúa Tường Vi thức tỉnh Tinh Thần Valkyrie!", pan: -0.3, sfx: "awaken"
  },
  {
    type: "skin_awaken", start: 61.6, end: 63.0, heroId: "tham-phan",
    newSkin: "/images/hero-skins/chien-vuong-uy-dung-512.webp", skinLabel: "Chiến Vương Uy Dũng",
    feedText: "★ Thẩm Phán thức tỉnh Chiến Vương Uy Dũng!", pan: -0.25, sfx: "awaken"
  },
  {
    type: "jump_slam", start: 62.0, end: 63.8, caster: "tham-phan", targets: ["hoang-tu-sa-mac", "nha-luyen-thu"],
    skillName: "Xét Xử · Búa Phán Xét", excl: "/images/exclusive/tham-phan.webp",
    dmg: [46500, 44200], status: "stun", statusDur: 2.2, color: "#fde047", sfx: "heavy_slam", pan: 0.0, shake: 16
  },
  {
    type: "skin_awaken", start: 62.8, end: 64.2, heroId: "giam-muc",
    newSkin: "/images/hero-skins/hac-anh-xa-512.webp", skinLabel: "Hắc Ảnh Xà",
    feedText: "★ Giám Mục thức tỉnh Hắc Ảnh Xà + Thánh Ước Ánh Sáng!", pan: -0.4, sfx: "awaken"
  },
  {
    type: "lifesteal", start: 63.3, end: 65.4, caster: "giam-muc",
    targets: ["thanh-nu-gio-bao", "du-si", "hao-si"],
    healTargets: ["giam-muc", "thanh-do", "cong-chua-tuong-vy"],
    skillName: "Thánh Ước Ánh Sáng · Hắc Ảnh Xà", excl: "/images/exclusive/giam-muc.webp",
    dmg: [39400, 35800, 33200], healAmt: 34200, color: "#a855f7", sfx: "lifesteal", pan: -0.15
  },
  {
    type: "skin_awaken", start: 64.1, end: 65.5, heroId: "chiem-tinh",
    newSkin: "/images/hero-skins/pha-le-bang-512.webp", skinLabel: "Pha Lê Băng",
    feedText: "★ Nhà Chiêm Tinh thức tỉnh Pha Lê Băng!", pan: -0.35, sfx: "awaken"
  },
  {
    type: "cc_nova", start: 64.6, end: 66.2, caster: "chiem-tinh", targets: ["nha-luyen-thu", "hoang-tu-sa-mac", "hao-si"],
    skillName: "Tinh Hà · Mưa Sao Băng", excl: "/images/exclusive/chiem-tinh.webp",
    dmg: [38500, 36200, 37100],
    statuses: { "nha-luyen-thu": "freeze", "hoang-tu-sa-mac": "freeze", "hao-si": "silence" },
    statusDur: 1.7, color: "#60a5fa", sfx: "ice_shatter", pan: 0.1, shake: 12
  },
  {
    type: "dialogue", start: 66.0, end: 69.8, heroId: "du-si",
    text: "TAM HỆ HỢP LỰC! TẤT SÁT ĐỈNH CAO — XEM ĐÂY!"
  },
  {
    type: "tri_collision", start: 66.4, end: 72.0,
    heroes: ["thanh-do", "su-gia-thuy-trieu", "du-si"],
    sfx: "tri_climax", pan: 0.0, shake: 26,
    feedText: "⚡ ĐẠI VA CHẠM TAM HỆ: ÁM NGUYỆT vs SÓNG THẦN vs KIM CÔ!"
  },
  {
    type: "resurrect", start: 71.7, end: 73.6, caster: "tu-nu",
    reviveIds: ["phong-hanh-gia", "nguoi-cay"],
    skillName: "Phước Lành Toàn Chiến Trường", healAmt: 62000,
    color: "#38bdf8", sfx: "resurrect", pan: 0.0, shake: 6,
    feedText: "✦ Tam hệ HỒI SINH toàn chiến binh cho khúc vĩ thanh!"
  },

  // === OUTRO (73.5..78s) ===
  {
    type: "dialogue", start: 73.8, end: 77.6, heroId: "su-gia-thuy-trieu",
    text: "Chọn hệ của bạn — Thức tỉnh Thần Binh — Chinh phục Vương Thành Top Heroes!"
  },
];
