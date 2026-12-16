// The Lv 20 preview rounds individual heroes to two decimals.
// Use the group totals for the draw, then split equally among unlocked heroes.
export type Reward = {
  vi: string;
  en: string;
  faction?: "nature" | "league" | "horde";
  image: number | string;
  crop?: [number, number, number]; // portrait center and width in the 160 × 160 source guide
  locked?: boolean;
  weight?: number; // item odds in tenths of a percent
};

type Group = {
  vi: string;
  en: string;
  tier: "legend" | "epic" | "rare" | "item";
  weight: number;
  rewards: Reward[];
};

const league = "league",
  nature = "nature",
  horde = "horde";
function hero(
  vi: string,
  en: string,
  faction: Reward["faction"],
  image: Reward["image"],
  crop?: Reward["crop"],
): Reward {
  return { vi, en, faction, image, crop };
}

export const groups: Group[] = [
  {
    vi: "Anh Hùng Huyền Thoại",
    en: "Legendary Heroes",
    weight: 30,
    tier: "legend",
    rewards: [
      hero("Tu Sĩ", "Druid", nature, "tu-si", [70, 71, 84]),
      hero("Đấu Sĩ Man Rợ", "Barbarian", horde, "dau-si-man-ro", [63, 77, 88]),
      hero("Người Giữ Bí Mật", "Secret Keeper", league, "nguoi-giu-bi-mat", [85, 52, 91]),
      hero("Thủ Vệ Người Cây", "Treeguard", nature, "nguoi-cay", [91, 74, 91]),
      hero("Giáo Quan Kiếm Thuật", "Swordmaster", horde, "giao-quan-kiem-thuat", [87, 57, 98]),
      hero("Người Canh Gác", "Watcher", nature, "nguoi-canh-gac", [83, 76, 100]),
      hero("Thợ Săn Hoang Dã", "Wilderness Hunter", horde, "tho-san-hoang-da", [74, 73, 81]),
      hero("Nhà Chiêm Tinh", "Astrologer", league, "chiem-tinh", [79, 60, 92]),
      hero("Pháp Sư Lửa", "Pyromancer", league, "phap-su-lua", [85, 67, 85]),
      hero("Tu Nữ", "Nun", league, "tu-nu", [69, 58, 94]),
      hero("Thuật Sĩ", "Warlock", horde, "thuat-si", [91, 76, 87]),
      hero("Thi Nhân Tự Do", "Bard", league, "thi-nhan", [85, 68, 87]),
      hero("Thẩm Phán", "Adjudicator", league, "tham-phan", [73, 84, 72]),
      hero("Shaman", "Shaman", horde, "shaman", [85, 65, 91]),
      hero("Hiền Giả", "Sage", nature, "hien-gia", [74, 63, 88]),
      hero("Thiếu Nữ Rừng Xanh", "Forest Maiden", nature, "thieu-nu-rung-xanh", [78, 76, 85]),
      hero("Yêu Tinh", "Pixie", nature, "yeu-tinh", [83, 69, 95]),
      hero("Thầy Đồng", "Soulmancer", horde, "thay-dong", [77, 59, 102]),
      hero("Phong Hành Giả", "Windwalker", nature, "phong-hanh-gia", [73, 74, 76]),
      { ...hero("Săn Đầu Người", "Headhunter", horde, 0), locked: true },
      { ...hero("Thợ Đá", "Stonemason", nature, 1), locked: true },
    ],
  },
  {
    vi: "Anh Hùng Sử Thi",
    en: "Epic Heroes",
    weight: 109,
    tier: "epic",
    rewards: [
      hero("Mục Sư", "Minister", league, 2),
      hero("Kỵ Sĩ", "Knight", league, 3),
      hero("Vũ Công", "Dancer", nature, 4),
      hero("Đạo Tặc", "Rogue", horde, 5),
      hero("Tư Tế", "Priestess", nature, 6),
      hero("Người bảo vệ rừng", "Ranger", league, 7),
      hero("Tội Phạm", "Outlaw", horde, 8),
      hero("Đấu Sĩ", "Brawler", horde, 9),
    ],
  },
  {
    vi: "Anh Hùng Hiếm",
    en: "Rare Heroes",
    weight: 630,
    tier: "rare",
    rewards: [
      hero("Chiến Binh", "Warrior", league, 10),
      hero("Cung Thủ", "Archer", nature, 11),
      hero("Pháp Sư Già", "Old Mage", league, 12),
      hero("Dược Sư", "Apothecary", nature, 13),
      hero("Thợ Rèn", "Blacksmith", horde, 14),
      hero("Hộ Vệ", "Guard", horde, 15),
    ],
  },
  {
    vi: "Đạo Cụ",
    en: "Items",
    weight: 231,
    tier: "item",
    rewards: [
      { vi: "100 thịt", en: "100 Meat", image: "/images/recruit/meat.svg", weight: 60 },
      { vi: "Sách Skill", en: "Skill Book", image: "/images/recruit/book.svg", weight: 59 },
      {
        vi: "Rune Cường Hóa Trang Bị",
        en: "Gear Enhancement Rune",
        image: "/images/runecuonghoatrangbi.png",
        weight: 112,
      },
    ],
  },
];

const pools = groups.map((group) => group.rewards.filter((reward) => !reward.locked));
export function rate(group: Group, reward: Reward) {
  const weight = reward.weight ?? group.weight / pools[groups.indexOf(group)].length;
  return (weight / 10).toFixed(2) + "%";
}

export function recruit(random = Math.random) {
  let roll = random() * 1000;
  for (const [i, group] of groups.entries()) {
    if (roll < group.weight) {
      const pool = pools[i];
      if (group.tier !== "item") return pool[Math.floor(random() * pool.length)];
      for (const item of pool) {
        if (roll < item.weight!) return item;
        roll -= item.weight!;
      }
    }
    roll -= group.weight;
  }
  throw new RangeError("Invalid recruitment weights");
}
