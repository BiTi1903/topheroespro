import type { ChronicleId } from "./seasons";

export const SKIN_GROUPS = {
  fantasy: ["Kỳ ảo", "Fantasy"],
  ocean: ["Đại dương", "Ocean"],
  celestial: ["Thiên giới", "Celestial"],
  festive: ["Lễ hội", "Festive"],
  machine: ["Cơ giới", "Mechanical"],
};

const effects = {
  hp: ["HP của tất cả Lính", "All troops’ HP"],
  atk: ["Tấn Công của tất cả Lính", "All troops’ ATK"],
  limit: ["Giới Hạn Xuất Chinh", "March capacity"],
  training: ["Giới Hạn Huấn Luyện", "Training capacity"],
  speed: ["Tốc độ huấn luyện lính", "Training speed"],
  relic: ["Sản lượng Linh Vật Tổ Tiên", "Ancestral relic production"],
  skill: ["Tăng Sát Thương Skill", "Skill damage"],
  healing: ["Tốc độ trị liệu", "Healing speed"],
  resist: ["Giảm ST Đánh Thường", "Basic attack damage reduction"],
  reduction: ["Giảm ST", "Damage reduction"],
  damage: ["Tăng ST", "Damage bonus"],
  power: ["ATK Anh Hùng", "Hero ATK"],
  health: ["HP Anh Hùng", "Hero HP"],
  level: ["Giới hạn Lv Anh Hùng", "Hero level cap"],
  reverse: ["Tăng Sát Thương Khắc Chế Ngược", "Reverse counter damage"],
  sentry: ["Thời gian bắt Tiểu Binh mỗi ngày", "Daily minion capture time"],
  natureHp: ["HP của Lính Thiên Nhiên", "Nature troop HP"],
  natureAtk: ["Tấn Công của Lính Thiên Nhiên", "Nature troop ATK"],
  mono: ["ATK Lính nếu tất cả anh hùng cùng phe", "Troop ATK with all heroes of one faction"],
  injured: ["Giảm tỷ lệ thương binh phe ta khi phòng thủ", "Fewer wounded troops on defense"],
  defense: ["HP của lính khi Thủ Thành", "Troop HP on city defense"],
  siege: ["Tấn Công khi Công Thành", "Siege ATK"],
  morale: ["Sĩ Khí Lính", "Troop morale"],
  critResist: ["Kháng Bạo", "Crit resistance"],
  leagueHp: ["HP của Lính Liên Minh", "League troop HP"],
  leagueAtk: ["Tấn Công của Lính Liên Minh", "League troop ATK"],
  capacity: ["Sức chứa lính (của mỗi phe)", "Troop capacity per faction"],
  healingCost: ["Giảm tiêu hao trị liệu", "Healing cost reduction"],
  block: ["Đỡ Đòn", "Block"],
};

type Stat = [effect: keyof typeof effects, value: string, status?: "inactive" | "seasonal"];
export interface Skin {
  id: string;
  name: string;
  group: keyof typeof SKIN_GROUPS;
  scene: ChronicleId;
  owned: Stat[];
  equipped: Stat[];
  partial?: boolean;
}

const fort: Stat[] = [["hp","20%"], ["limit","15"]];
const march: Stat[] = [["hp","20%"], ["limit","20"]];
const guard: Stat[] = [["atk","3%"], ["hp","5%"]];
const attack: Stat[] = [["damage","5%"], ["atk","5%"]];
const armor: Stat[] = [["hp","10%"], ["resist","5%"]];
const party: Stat[] = [["atk","5%"], ["hp","15%"]];
const feast: Stat[] = [["atk","2%"], ["hp","3%"]];

// Only complete bonuses from the supplied screenshots. Seasonal text may be truncated.
export const SKINS: Skin[] = [
  { id: "nam", name: "Nấm", group: "fantasy", scene: "s0",
    owned: [["training","5"],["speed","15%"]], equipped: [["hp","10%"]], partial: true },
  { id: "thien-van-do-thanh", name: "Thiên Văn Đô Thành", group: "celestial", scene: "s5",
    owned: [["relic","10%","seasonal"]], equipped: guard, partial: true },
  { id: "den-tho-hai-trieu", name: "Đền Thờ Hải Triều", group: "ocean", scene: "s4", owned: fort, equipped: guard },
  { id: "thanh-duong-thoi-gian", name: "Thánh Đường Thời Gian", group: "fantasy", scene: "s1", owned: fort, equipped: guard },
  { id: "phao-dai-chang-vang", name: "Pháo Đài Chạng Vạng", group: "fantasy", scene: "s3", owned: fort, equipped: guard },
  { id: "cay-hy-vong", name: "Cây Hy Vọng", group: "fantasy", scene: "s0", owned: fort, equipped: guard },
  { id: "nham-bang-son", name: "Nham Băng Sơn", group: "fantasy", scene: "s2", owned: fort, equipped: guard },
  { id: "gau-gau-dam-boc", name: "Gấu Gấu Đấm Bốc", group: "festive", scene: "s5",
    owned: [["atk","5%"], ["hp","10%"], ["limit","20"]], equipped: [["atk","5%"], ["skill","10%"]] },
  { id: "giai-dieu-ma-mi", name: "Giai Điệu Ma Mị", group: "festive", scene: "s3",
    owned: [["atk","5%"], ["hp","10%"], ["limit","20"]], equipped: [["atk","5%"], ["skill","10%"]] },
  { id: "thanh-phuong-hoang-lua", name: "Thành Phượng Hoàng Lửa", group: "fantasy", scene: "s1",
    owned: [["atk","10%"],["healing","10%"],["limit","15"]], equipped: [["hp","15%"], ["resist","5%"]] },
  { id: "dj-meo", name: "DJ Mèo", group: "festive", scene: "s4", owned: march, equipped: [["reduction","5%"], ["atk","5%"]] },
  { id: "ngoi-vuong-anh-trang", name: "Ngôi Vương Ánh Trăng", group: "celestial", scene: "s2",
    owned: [["health","15%"], ["level","10"]], equipped: [["damage","5%"], ["power","5%"]], partial: true },
  { id: "vinh-hang", name: "Vĩnh Hằng", group: "celestial", scene: "s3",
    owned: [["reverse","1%","inactive"]], equipped: [["atk","5%","inactive"]], partial: true },
  { id: "san-bong-toa-sang", name: "Sân Bóng Tỏa Sáng", group: "festive", scene: "s0",
    owned: march, equipped: [["critResist","5%"], ["atk","5%"]] },
  { id: "atlantis", name: "Atlantis", group: "ocean", scene: "s4",
    owned: [["sentry","10%","seasonal"]], equipped: attack, partial: true },
  { id: "kho-bau-rong", name: "Kho Báu Rồng", group: "fantasy", scene: "s1",
    owned: [["atk","5%"], ["hp","5%"], ["natureHp","15%"]], equipped: [["natureAtk","15%"]], partial: true },
  { id: "vuong-trieu-bien-sau", name: "Vương Triều Biển Sâu", group: "ocean", scene: "s4",
    owned: march, equipped: [["atk","5%"], ["skill","10%"]] },
  { id: "gau-tuyet-bong-bong", name: "Gấu Tuyết Bong Bóng", group: "festive", scene: "s2",
    owned: march, equipped: feast },
  { id: "ngua-sat-phu-dong", name: "Ngựa Sắt Phù Đổng", group: "machine", scene: "s1",
    owned: [["atk","5%"], ["hp","5%"], ["leagueHp","15%"]], equipped: [["leagueAtk","15%"]], partial: true },
  { id: "phi-thuyen-hoi-nuoc", name: "Phi Thuyền Hơi Nước", group: "machine", scene: "s5",
    owned: [["atk","15%"],["level","10"]], equipped: attack },
  { id: "du-quay-mong-mo", name: "Đu Quay Mộng Mơ", group: "ocean", scene: "s4", owned: march,
    equipped: [["reduction","5%"],["atk","5%"]] },
  { id: "banh-deo-dong-lanh", name: "Bánh Dẻo Đông Lạnh", group: "festive", scene: "s2", owned: party, equipped: feast },
  { id: "thanh-pho-canh-tien", name: "Thành Phố Cánh Tiên", group: "fantasy", scene: "s0", owned: march, equipped: attack },
  { id: "vong-dai-mang-xa", name: "Vòng Đai Mãng Xà", group: "fantasy", scene: "s1",
    owned: [["atk","5%"], ["mono","5%"]], equipped: [["injured","10%"], ["defense","5%"]] },
  { id: "khoi-nguyen", name: "Khởi Nguyên", group: "celestial", scene: "s5",
    owned: [["reverse","1%","inactive"]], equipped: [["atk","5%","inactive"],["atk","10%"]], partial: true },
  { id: "thanh-luy-thep", name: "Thành Lũy Thép", group: "machine", scene: "s1", owned: march,
    equipped: [["hp","15%"],["siege","15%"]] },
  { id: "ga-tay-may-man", name: "Gà Tây May Mắn", group: "festive", scene: "s1", owned: party, equipped: feast },
  { id: "thi-tran-bi-ngo", name: "Thị Trấn Bí Ngô", group: "festive", scene: "s3",
    owned: [["hp","30%"], ["limit","30"]], equipped: [["atk","5%"],["damage","5%"]] },
  { id: "hoa-tau", name: "Hòa Tấu", group: "festive", scene: "s5",
    owned: [["hp","30%"], ["limit","20"]], equipped: [["atk","3%"],["morale","5%"]] },
  { id: "vu-hoi-huyen-ao", name: "Vũ Hội Huyền Ảo", group: "festive", scene: "s5",
    owned: [["hp","30%"], ["limit","30"]], equipped: [["atk","5%"], ["damage","5%"]] },
  { id: "thanh-cat-cu-giai", name: "Thành Cát Cự Giải", group: "ocean", scene: "s4",
    owned: [["hp","30%"],["limit","30"]], equipped: [["hp","10%"],["block","10%"]] },
  { id: "cu-diem-di-dong", name: "Cứ Điểm Di Động", group: "machine", scene: "s2",
    owned: [["capacity","4500"]], equipped: [["healing","30%"], ["healingCost","20%"]], partial: true },
  { id: "bay-luon", name: "Bay Lượn", group: "ocean", scene: "s4", owned: march, equipped: armor, partial: true },
  { id: "thanh-banh-kem", name: "Thành Bánh Kem", group: "festive", scene: "s5", owned: march, equipped: armor, partial: true },
];

export const skinStat = (effect: keyof typeof effects) => effects[effect];
export const skinArt = (skin: Skin, size: 160 | 416 = 160) => `/images/skins/${skin.id}-${size}.webp`;
export const skinLink = (skin: Skin) => `/skin-phao-dai?skin=${skin.id}`;
