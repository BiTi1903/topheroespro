import { ALL_HEROES, type HeroProfile } from "./heroes";
import type { ChronicleId } from "./seasons";

// A collection effect can belong to the named hero, all heroes, the party or the account.
const attributes = {
  atk: ["ATK tất cả Anh Hùng", "All heroes’ ATK"],
  hp: ["HP tất cả Anh Hùng", "All heroes’ HP"],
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
type Effect = [key: Attribute, value: number];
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
  "tam-thai-tu": [
    ["dan-choi-nhi-nhanh", "Dân Chơi Nhí Nhảnh", "s0", common],
    ["than-uy", "Thần Uy", "s5", [["armor", 2000], ...common]],
    ["bao-lien", "Bảo Liên", "s1", common],
  ],
  "hao-si": [
    ["hanh-gia-co-doc", "Hành Giả Cô Độc", "s1", common],
    ["dau-si-than-long", "Đấu Sĩ Thần Long", "s4", [["basicReduction", 8], ["atk", 8]]],
    ["gang-tay-vang", "Găng Tay Vàng", "s0", [["resist", 8], ...common]],
    ["vo-thanh-ngu-phong", "Võ Thánh Ngự Phong", "s5", [["shield", 10], ["atk", 6], ["hp", 20]]],
    ["dai-su-vo-thuat", "Đại Sư Võ Thuật", "s0", [["block", 5], ...common, ["defense", 2000]]],
  ],
};

export const SKIN_HEROES = Object.keys(collection).map(id => ALL_HEROES.find(h => h.id === id)!);

export const HERO_SKINS = SKIN_HEROES.flatMap(hero =>
  collection[hero.id].map(([id, name, scene, effects]) => ({
    id, name, hero, scene,
    bonuses: effects?.map(([key, value]) => {
      const [vi, en] = attributes[key];
      const personal = !["atk", "hp", "bosses", "desertBosses", "seaBosses", "crystalYield", "relic", "rubyHunt", "ruby"].includes(key);
      return {
        key,
        vi: personal ? hero.name + " · " + vi : vi,
        en: personal ? hero.enName + " · " + en : en,
        value: "+" + (key === "armor" || key === "defense" ? String(value) : value.toFixed(2) + "%"),
      };
    }),
  }))
);

export type HeroSkin = (typeof HERO_SKINS)[number];
export const skinsOf = (hero: HeroProfile) => HERO_SKINS.filter(s => s.hero.id === hero.id);
export const outfitArt = (s: HeroSkin, size: 160 | 512 = 160) => `/images/hero-skins/${s.id}-${size}.webp`;
export const outfitLink = (s: HeroSkin) => `/anh-hung?hero=${s.hero.id}&tab=skins&skin=${s.id}`;
export const outfitOwner = (hero: HeroProfile) => hero.id === "thi-nhan" ? "Thi Nhân Tự Do" : hero.name;
