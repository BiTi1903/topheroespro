import { ALL_HEROES, type HeroProfile } from "./heroes";
import type { ChronicleId } from "./seasons";

// A collection effect can belong to the named hero, all heroes, the party or the account.
const attributes = {
  atk: ["ATK tất cả Anh Hùng", "All heroes’ ATK"],
  hp: ["HP tất cả Anh Hùng", "All heroes’ HP"],
  attackSpeed: ["Tốc độ đánh", "Attack speed"],
  basicDamage: ["Tăng sát thương đánh thường", "Basic attack damage"],
  basicRange: ["Khoảng cách đòn đánh thường", "Basic attack range"],
  skillDamage: ["Tăng sát thương kỹ năng", "Skill damage"],
  iceBosses: ["Sát thương của đội lên Titan Băng Sương và Rồng Băng Cốt", "Team damage to Frost Titan and Bone Ice Dragon"],
  treasureShip: ["Tăng sát thương lên Tàu Vận Bảo", "Damage to the Treasure Ship"],
  freeWind: ["Lượt Thổi Gió miễn phí hằng ngày", "Free daily Wind Blows"],
  freeBoost: ["Lượt tăng cường miễn phí mỗi ngày", "Free daily boosts"],
  thawTiles: ["Số ô làm tan mỗi lần", "Tiles thawed per attempt"],
  dodge: ["Né", "Dodge"],
  heroHealing: ["Tỉ lệ trị liệu Anh Hùng", "Hero healing rate"],
  natureReduction: ["Giảm sát thương của tất cả Anh Hùng Thiên Nhiên", "Damage reduction for all Nature heroes"],
  drain: ["Hút máu", "Life steal"],
  crit: ["Bạo kích", "Crit rate"],
  critDamage: ["Sát thương bạo kích", "Critical damage"],
  summonHp: ["HP của Vật Triệu Hồi", "Summon HP"],
  crystalYield: ["Sản lượng Tinh Thạch trong Tranh Đoạt Mạch Khoáng", "Crystal production in the Mineral Vein Contest"],
  desertBosses: ["Sát thương của đội lên Bạo Chúa Sa Mạc và Vua Hoang Vu", "Team damage to the Desert Tyrant and the Wasteland King"],
  seaBosses: ["Sát thương của đội lên Cá Mập Megalodon và Người Khổng Lồ", "Team damage to Megalodon and the Giant"],
  resist: ["Kháng bạo", "Crit resistance"],
  summon: ["Sát thương lên Vật Triệu Hồi", "Damage to summons"],
  ultimate: ["Hệ số Tất Sát", "Ultimate multiplier"],
  shield: ["Tăng điểm khiên", "Shield strength"],
  armor: ["Phá giáp", "Armor penetration"],
  defense: ["Phòng thủ", "Defense"],
  block: ["Đỡ đòn", "Block"],
  basicReduction: ["Giảm sát thương đánh thường", "Basic attack damage reduction"],
  critReduction: ["Giảm sát thương bạo kích", "Critical damage reduction"],
  skillReduction: ["Giảm sát thương kỹ năng", "Skill damage reduction"],
  damageReduction: ["Giảm sát thương", "Damage reduction"],
  cooldown: ["Thời gian hồi chiêu", "Cooldown"],
  heroHp: ["HP Anh Hùng", "HP"],
  bosses: ["Sát thương của đội lên Cự Thạch Thần và Quạ Đêm Đen", "Team damage to Cự Thạch Thần and Quạ Đêm Đen"],
  relic: ["Sản lượng Linh Vật Tổ Tiên", "Ancestral relic production"],
  rubyHunt: ["Tốc độ thu thập Ruby khi săn bắt Tiểu Binh", "Ruby gathering speed when hunting minions"],
  ruby: ["Tất cả tốc độ thu thập Ruby", "All Ruby gathering speed"],
};

type Attribute = keyof typeof attributes;
const globalEffects = new Set<Attribute>([
  "atk", "hp", "bosses", "desertBosses", "seaBosses", "iceBosses", "crystalYield",
  "natureReduction", "relic", "rubyHunt", "ruby", "treasureShip", "freeWind", "freeBoost", "thawTiles",
]);
const flatEffects = new Set<Attribute>(["armor", "defense", "freeWind", "freeBoost", "thawTiles"]);
type Effect = [key: Attribute, value: number, requires?: string];
type Entry = [id: string, name: string, scene: ChronicleId, effects: Effect[] | null];
const common: Effect[] = [["atk", 3], ["hp", 10]];
const boss: Effect = ["bosses", 15];

// null means the screenshot has no attribute panel. Do not infer bonuses from another skin.
const collection: Record<string, Entry[]> = {
  "phap-su-lua": [
    ["rang-nanh", "Răng Nanh", "s2", common],
    ["hau-due-rong", "Hậu Duệ Rồng", "s2", common],
    ["bai-bien-nong-bong", "Bãi Biển Nóng Bỏng", "s0", common],
    ["cong-chua-bong-ma", "Công Chúa Bóng Ma", "s4", [["drain", 4], ["atk", 8], boss]],
  ],
  "thanh-do": [
    ["am-nguyet", "Ám Nguyệt", "s3", [["crit", 3], ...common, boss]],
    ["dau-bep", "Đầu Bếp", "s5", [["summon", 10], ...common]],
    ["ngoi-sao-uoc-nguyen", "Ngôi Sao Ước Nguyện", "s2", [["ultimate", 20], ...common]],
    ["tho-con", "Thỏ Con", "s1", common],
    ["ho-ve-trang-khuyet", "Hộ Vệ Trăng Khuyết", "s4", common],
  ],
  "cong-chua-tuong-vy": [
    ["tinh-than-valkyrie", "Tinh Thần Valkyrie", "s5", [["critReduction", 15], ["atk", 5], ["hp", 15]]],
    ["moc-lan", "Mộc Lan", "s2", [["armor", 2000], ...common, ["relic", 10]]],
    ["thuong-tuong-hai-quan", "Thượng Tướng Hải Quân", "s4", [["shield", 10], ...common]],
    ["nu-vuong", "Nữ Vương", "s5", [["crit", 3], ["atk", 8]]],
    ["bong-trang-hoa-quynh", "Bóng Trăng Hoa Quỳnh", "s3", [...common, ["crit", 6]]],
  ],
  "thi-nhan": [
    ["thi-nhan-thuc-tinh", "Thức Tỉnh", "s0", null],
    ["hiep-dao", "Hiệp Đạo", "s4", common],
    ["lu-khach-thi-si", "Lữ Khách Thi Sĩ", "s1", common],
  ],
  "tham-phan": [
    ["thuyen-truong-jack", "Thuyền Trưởng Jack", "s4", common],
    ["tham-phan-thuc-tinh", "Thức Tỉnh", "s5", null],
    ["doi-truong-vuong-quoc", "Đội Trưởng Vương Quốc", "s0", [["skillReduction", 5], ["hp", 10]]],
    ["tinh-yeu-cuong-nhiet", "Tình Yêu Cuồng Nhiệt", "s5", [["shield", 10], ["hp", 25], ["resist", 6], ["rubyHunt", 10]]],
    ["chien-vuong-uy-dung", "Chiến Vương Uy Dũng", "s2", [["shield", 10], ["atk", 6], ["hp", 20]]],
    ["hiep-si-anh-trang", "Hiệp Sĩ Ánh Trăng", "s3", [["shield", 10], ["hp", 20], ["crit", 6]]],
    ["quan-vuong-phu-quy", "Quân Vương Phú Quý", "s5", [...common, ["ruby", 20], ["heroHp", 5]]],
  ],
  "giam-muc": [
    ["vu-dieu-cuoi-cung", "Vũ Điệu Cuối Cùng", "s4", [["damageReduction", 3.5], ["atk", 8], ["cooldown", 6]]],
    ["hac-anh-xa", "Hắc Ảnh Xà", "s3", [["drain", 4], ["hp", 25], ["ultimate", 20]]],
    ["soda-cam", "Soda Cam", "s0", [["ultimate", 12], ["hp", 10]]],
  ],
  "chiem-tinh": [
    ["giac-mo-dem-he", "Giấc Mơ Đêm Hè", "s3", common],
    ["hoat-nao-vien", "Hoạt Náo Viên", "s0", [["armor", 2000], ...common]],
    ["hoc-gia-cung-dinh", "Học Giả Cung Đình", "s5", common],
    ["tran-chau-den", "Trân Châu Đen", "s2", common],
    ["pha-le-bang", "Pha Lê Băng", "s4", common],
    ["chiem-tinh-thuc-tinh", "Thức Tỉnh", "s0", null],
  ],
  "tu-nu": [
    ["nu-than-tri-tue", "Nữ Thần Trí Tuệ", "s5", [["critReduction", 15], ["atk", 6], ["hp", 20]]],
    ["tinh-yeu-thuan-khiet", "Tình Yêu Thuần Khiết", "s0", [["shield", 10], ["hp", 25], ["resist", 6], ["crystalYield", 20]]],
    ["phu-thuy-bi-ngo", "Phù Thủy Bí Ngô", "s3", [["resist", 8], ...common]],
    ["nu-phap-su", "Nữ Pháp Sư", "s5", common],
    ["tu-nu-thuc-tinh", "Thức Tỉnh", "s0", null],
    ["anh-sang", "Ánh Sáng", "s0", common],
  ],
  "su-gia-thuy-trieu": [
    ["thien-chieu-dai-than", "Thiên Chiếu Đại Thần", "s5", [["critDamage", 15], ["atk", 6], ["hp", 20]]],
    ["dau-bep-tai-nang", "Đầu Bếp Tài Năng", "s1", [["ultimate", 12], ["hp", 10]]],
    ["nu-hoang-bang-gia", "Nữ Hoàng Băng Giá", "s2", [["summonHp", 8], ["hp", 25], ["ultimate", 20]]],
    ["cong-chua-dai-duong", "Công Chúa Đại Dương", "s4", [["damageReduction", 3.5], ...common, ["seaBosses", 15]]],
    ["bac-ha-the-lanh", "Bạc Hà The Lạnh", "s4", common],
  ],
  "yeu-tinh": [
    ["yeu-tinh-thuc-tinh", "Thức Tỉnh", "s0", null],
    ["dich-doc", "Dịch Độc", "s3", common],
    ["tien-trang", "Tiên Trăng", "s5", common],
    ["nu-hon-cua-ran", "Nụ Hôn Của Rắn", "s3", [["drain", 4], ["hp", 25], ["ultimate", 20]]],
    ["tien-nu-tuyet", "Tiên Nữ Tuyết", "s2", [["crit", 3], ["atk", 8]]],
  ],
  "thieu-nu-rung-xanh": [
    ["nu-tuan-loc", "Nữ Tuần Lộc", "s2", [["skillReduction", 8], ...common]],
    ["phuc-hoi", "Phục Hồi", "s1", [["summonHp", 10], ["hp", 25], ["desertBosses", 15]]],
    ["cong-chua-do-ngot", "Công Chúa Đồ Ngọt", "s0", common],
    ["thieu-nu-rung-xanh-thuc-tinh", "Thức Tỉnh", "s0", null],
  ],
  "nu-hau-lyly": [
    ["tho-lam-banh", "Thợ Làm Bánh", "s0", [["basicReduction", 8], ...common]],
    ["bach-tuoc-ngot-ngao", "Bạch Tuộc Ngọt Ngào", "s4", [["skillReduction", 8], ...common, ["heroHealing", 8, "tin-nguong-bi-mat"]]],
  ],
  "ho-ly-sen-dao": [
    ["cuu-vi", "Cửu Vĩ", "s5", [["shield", 8], ["hp", 10]]],
    ["yeu-nu", "Yêu Nữ", "s3", [["armor", 2000], ...common]],
    ["quy-co-kieu-sa", "Quý Cô Kiêu Sa", "s0", [["basicReduction", 8], ...common]],
    ["hoc-gia-dai-duong", "Học Giả Đại Dương", "s4", [["skillReduction", 8], ...common, ["crystalYield", 20]]],
  ],
  "nha-luyen-thu": [
    ["nha-tham-hiem-ngay-xuan", "Nhà Thám Hiểm Ngày Xuân", "s0", common],
    ["chan-bong-ky-tai", "Chân Bông Kỳ Tài", "s5", [["shield", 10], ...common]],
    ["linh-mieu-than-su", "Linh Miêu Thần Sứ", "s1", [["shield", 10], ["atk", 6], ["hp", 20]]],
  ],
  "linh-su-hac-am": [
    ["valka", "Valka", "s2", [["heroHealing", 5], ...common]],
    ["huyen-anh", "Huyễn Ảnh", "s3", common],
    ["hoa-tien-nu", "Hoa Tiên Nữ", "s0", [["skillReduction", 8], ...common]],
    ["tin-nguong-bi-mat", "Tín Ngưỡng Bí Mật", "s3", [["basicReduction", 8], ...common, ["heroHealing", 8]]],
  ],
  "thanh-nu-gio-bao": [
    ["keo-no-sac-mau", "Kẹo Nổ Sắc Màu", "s0", [["ultimate", 12], ["hp", 10]]],
    ["phim-dan-piano", "Phím Đàn Piano", "s0", [["skillDamage", 8], ["atk", 8]]],
    ["dai-thien-su-truong", "Đại Thiên Sứ Trưởng", "s5", [["armor", 2000], ["atk", 8], ["relic", 10]]],
    ["dai-thien-cau", "Đại Thiên Cẩu", "s3", [["crit", 3], ...common]],
    ["dung-nham-thuc-tinh", "Dung Nham Thức Tỉnh", "s2", [["crit", 3], ["atk", 8], ["basicDamage", 8]]],
  ],
  "tam-thai-tu": [
    ["hiccup", "Hiccup", "s2", [["skillReduction", 8], ["atk", 6], ["hp", 20], ["natureReduction", 2]]],
    ["dan-choi-nhi-nhanh", "Dân Chơi Nhí Nhảnh", "s0", common],
    ["than-uy", "Thần Uy", "s5", [["armor", 2000], ...common]],
    ["bao-lien", "Bảo Liên", "s1", common],
  ],
  "hao-si": [
    ["stoick", "Stoick", "s2", [["dodge", 5], ["atk", 4], ["hp", 15], ["natureReduction", 1]]],
    ["ma-diem-vuong", "Ma Diệm Vương", "s3", [["skillReduction", 8], ...common, ["treasureShip", 10]]],
    ["hanh-gia-co-doc", "Hành Giả Cô Độc", "s1", common],
    ["dau-si-than-long", "Đấu Sĩ Thần Long", "s4", [["basicReduction", 8], ["atk", 8]]],
    ["gang-tay-vang", "Găng Tay Vàng", "s0", [["resist", 8], ...common]],
    ["vo-thanh-ngu-phong", "Võ Thánh Ngự Phong", "s5", [["shield", 10], ["atk", 6], ["hp", 20]]],
    ["dai-su-vo-thuat", "Đại Sư Võ Thuật", "s0", [["block", 5], ...common, ["defense", 2000]]],
  ],
  "shaman": [
    ["tin-do-den-tho", "Tín Đồ Đền Thờ", "s1", common],
    ["shaman-thuc-tinh", "Thức Tỉnh", "s0", null],
  ],
  "giao-quan-kiem-thuat": [
    ["giap-canh-cung", "Giáp Cánh Cứng", "s0", common],
    ["giao-quan-kiem-thuat-thuc-tinh", "Thức Tỉnh", "s1", null],
  ],
  "thuat-si": [
    ["rau-den", "Râu Đen", "s4", [["basicReduction", 8], ...common, ["rubyHunt", 10]]],
    ["ba-tuoc-vu-hoi", "Bá Tước Vũ Hội", "s3", common],
    ["thuat-si-thuc-tinh", "Thức Tỉnh", "s3", null],
  ],
  "phu-thuy": [
    ["thay-thuoc-diem-bao", "Thầy Thuốc Điềm Báo", "s3", [["basicReduction", 8], ...common]],
    ["nghe-nhan-thuong-tra", "Nghệ Nhân Thưởng Trà", "s5", [["skillReduction", 8], ...common]],
    ["nu-hoang-ai-cap", "Nữ Hoàng Ai Cập", "s1", [["critReduction", 15], ["atk", 6], ["hp", 20]]],
    ["nha-con-trung-hoc", "Nhà Côn Trùng Học", "s0", [["resist", 8], ["hp", 25]]],
    ["phu-thuy-vu-dieu-cuoi-cung", "Vũ Điệu Cuối Cùng", "s5", [["damageReduction", 3.5], ["atk", 8], ["resist", 6], ["freeBoost", 1]]],
  ],
  "thay-dong": [
    ["chua-he", "Chúa Hề", "s3", [["skillDamage", 8], ["atk", 8]]],
    ["vua-bat-diet", "Vua Bất Diệt", "s1", [["skillReduction", 10], ["hp", 25]]],
    ["tho-thong-linh", "Thỏ Thông Linh", "s5", common],
    ["thay-dong-thuc-tinh", "Thức Tỉnh", "s1", null],
  ],
  "dau-si-man-ro": [
    ["dien-tau-bung-no", "Diễn Tấu Bùng Nổ", "s5", common],
    ["tieng-goi-hoang-da", "Tiếng Gọi Hoang Dã", "s0", common],
    ["dau-si-man-ro-thuc-tinh", "Thức Tỉnh", "s0", null],
  ],
  "tho-san-hoang-da": [
    ["bao-tuyet", "Bão Tuyết", "s2", [["attackSpeed", 8], ["atk", 8]]],
    ["tho-san-hoang-da-thuc-tinh", "Thức Tỉnh", "s1", null],
    ["ke-san-moi", "Kẻ Săn Mồi", "s0", common],
  ],
  "du-si": [
    ["tai-tu-dao-hoa", "Tài Tử Đào Hoa", "s5", [["basicDamage", 8], ...common]],
    ["ga-lai-do-dia-nguc", "Gã Lái Đò Địa Ngục", "s3", [["armor", 2000], ...common]],
    ["tai-sinh", "Tái Sinh", "s3", [["critDamage", 5], ["atk", 8], ["thawTiles", 1]]],
    ["te-thien-dai-thanh", "Tề Thiên Đại Thánh", "s5", common],
  ],
  "hoang-tu-sa-mac": [
    ["phong-lam-hoa-son", "Phong Lâm Hỏa Sơn", "s3", [["skillReduction", 8], ...common, ["skillDamage", 8]]],
    ["kiem-si-mat-na", "Kiếm Sĩ Mặt Nạ", "s3", [["armor", 2000], ...common]],
    ["luoi-dao-bang-gia", "Lưỡi Dao Băng Giá", "s2", [["attackSpeed", 8], ["hp", 25], ["ultimate", 20], ["iceBosses", 15]]],
    ["quy-vo-si", "Quỷ Võ Sĩ", "s3", [["basicRange", 5], ...common]],
    ["ho-ve", "Hộ Vệ", "s1", common],
    ["xung-ba", "Xưng Bá", "s1", common],
  ],
  "hien-gia": [
    ["ve-than-tri-thuc", "Vệ Thần Tri Thức", "s5", [["skillReduction", 8], ["hp", 25], ["freeWind", 1]]],
    ["titan", "Titan", "s1", [["basicReduction", 8], ["hp", 25]]],
    ["tu-te-mua-he", "Tư Tế Mùa Hè", "s4", common],
    ["hien-gia-thuc-tinh", "Thức Tỉnh", "s0", null],
  ],
  "nguoi-canh-gac": [
    ["nong-dan", "Nông Dân", "s0", common],
    ["nguoi-canh-gac-thuc-tinh", "Thức Tỉnh", "s0", null],
  ],
  "nguoi-cay": [
    ["giang-sinh", "Giáng Sinh", "s2", common],
    ["nguoi-cay-thuc-tinh", "Thức Tỉnh", "s0", null],
    ["loi-nguyen", "Lời Nguyền", "s3", common],
  ],
  "tu-si": [
    ["thay-boi-san-ho", "Thầy Bói San Hô", "s4", common],
    ["su-gia-mua-mang", "Sứ Giả Mùa Màng", "s0", common],
    ["phu-thuy-tru-ta", "Phù Thủy Trừ Tà", "s3", [["basicReduction", 8], ...common, ["skillReduction", 5, "tho-san-ac-linh"]]],
    ["tu-si-thuc-tinh", "Thức Tỉnh", "s0", null],
  ],
  "phong-hanh-gia": [
    ["tho-san-ac-linh", "Thợ Săn Ác Linh", "s3", [["basicDamage", 8], ...common, ["skillReduction", 5, "phu-thuy-tru-ta"]]],
    ["dua-con-phuong-bac", "Đứa Con Phương Bắc", "s2", common],
    ["phong-hanh-gia-thuc-tinh", "Thức Tỉnh", "s0", null],
    ["cat-bo-hanh", "Cát Bộ Hành", "s1", common],
  ],
  "nguoi-giu-bi-mat": [
    ["ve-binh", "Vệ Binh", "s0", common],
    ["nguoi-giu-bi-mat-thuc-tinh", "Thức Tỉnh", "s3", null],
    ["dai-nguyen-soai", "Đại Nguyên Soái", "s5", [["shield", 10], ["hp", 25]]],
  ],
};

export const SKIN_HEROES = Object.keys(collection).map(id => ALL_HEROES.find(h => h.id === id)!);

export const HERO_SKINS = SKIN_HEROES.flatMap(hero =>
  collection[hero.id].map(([id, name, scene, effects]) => ({
    id, name, hero, scene,
    bonuses: (name === "Thức Tỉnh" ? [] : effects ?? []).map(([key, value, requires]) => {
      const [vi, en] = attributes[key];
      const personal = !globalEffects.has(key);
      return {
        key, requires,
        vi: personal ? hero.name + " · " + vi : vi,
        en: personal ? hero.enName + " · " + en : en,
        value: "+" + (flatEffects.has(key) ? String(value) : value.toFixed(2) + "%"),
      };
    }),
  }))
);

export type HeroSkin = (typeof HERO_SKINS)[number];
export const skinsOf = (hero: HeroProfile) => HERO_SKINS.filter(s => s.hero.id === hero.id);
export const outfitArt = (s: HeroSkin, size: 160 | 512 = 160) => `/images/hero-skins/${s.id}-${size}.webp`;
export const outfitLink = (s: HeroSkin) => `/anh-hung?hero=${s.hero.id}&tab=skins&skin=${s.id}`;
export const outfitOwner = (hero: HeroProfile) => hero.id === "thi-nhan" ? "Thi Nhân Tự Do" : hero.name;
