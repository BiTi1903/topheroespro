// Cấu hình chung của web: menu, công cụ, phe phái.
// Sửa ở đây là cả web cập nhật theo.

export const SITE = {
  name: "Thời Đại Anh Hùng",
  short: "TĐAH Pro",
  tagline: "Cẩm nang & công cụ tính cho người chơi Top Heroes Việt Nam",
  downloadUrl: "https://topheroes.hhgame.vn/",
  topupUrl: "https://nap.hhgame.vn/top-heroes",
};

export const NAV = [
  { name: "Trang chủ", href: "/", emoji: "🏠" },
  { name: "Công cụ", href: "/cong-cu", emoji: "🧮" },
  { name: "Tra cứu", href: "/tra-cuu", emoji: "📜" },
  { name: "Anh hùng", href: "/anh-hung", emoji: "🛡️" },
  { name: "Mùa giải", href: "/mua-giai", emoji: "🏆" },
  { name: "Vận may", href: "/vanmay", emoji: "🍀" },
];

export interface Tool {
  title: string;
  desc: string;
  href: string;
  emoji: string;
  color: string; // nền icon
  isNew?: boolean;
}

export const TOOLS: Tool[] = [
  { title: "Lâu đài / Pháo đài", desc: "Tổng gỗ, đá, ruby từ cấp A đến cấp B", href: "/tra-cuu/lau-dai", emoji: "🏰", color: "bg-sun", isNew: true },
  { title: "Mảnh anh hùng", desc: "Cần bao nhiêu mảnh để lên sao", href: "/count/manhanhhung", emoji: "⭐", color: "bg-berry" },
  { title: "Trang bị anh hùng", desc: "Tài nguyên cường hoá & thăng cấp", href: "/count/trangbianhhung", emoji: "🗡️", color: "bg-sky-deep" },
  { title: "Trang bị độc quyền", desc: "Mảnh trang bị độc quyền theo cấp", href: "/count/manhtrangbidocquyen", emoji: "💎", color: "bg-grape" },
  { title: "Thức ăn Pet", desc: "Thịt cần để nuôi thú cưng", href: "/count/petfood", emoji: "🍖", color: "bg-horde" },
  { title: "Tiền đã nạp", desc: "Ước tính số tiền đã nạp vào game", href: "/count/pay", emoji: "💰", color: "bg-sun-deep" },
];

export const FACTIONS = [
  {
    id: "lien-minh",
    name: "Liên Minh",
    en: "League",
    color: "#4f8cff",
    soft: "bg-league-soft",
    kind: "knight" as const,
    desc: "Hiệp sĩ và pháp sư loài người. Phòng thủ chắc, hồi máu và hỗ trợ đồng đội tốt.",
  },
  {
    id: "bo-toc",
    name: "Bộ Tộc",
    en: "Horde",
    color: "#ff6b5a",
    soft: "bg-horde-soft",
    kind: "mage" as const,
    desc: "Chiến binh hoang dã. Sát thương bùng nổ, mạnh khi lao vào tấn công.",
  },
  {
    id: "tu-nhien",
    name: "Tự Nhiên",
    en: "Nature",
    color: "#3fbf78",
    soft: "bg-nature-soft",
    kind: "ranger" as const,
    desc: "Tinh linh và cung thủ rừng xanh. Khống chế, gây hiệu ứng và đánh xa.",
  },
];

// Hình chính thức của game (link trực tiếp từ trang topheroes.hhgame.vn).
// Bản quyền thuộc nhà phát hành; web chỉ dùng để giới thiệu và có ghi nguồn.
export const OFFICIAL = {
  keyArt: "https://portal-cdn.smobgame.com/108/game/109/66f0e6a26acd2.jpg",
  logo: "https://cdn.smobgame.com/template/CP90/images/home/section1/logo.png",
  credit: "Hình ảnh: Top Heroes – Funtap Games",
  site: "https://topheroes.hhgame.vn/",
};
