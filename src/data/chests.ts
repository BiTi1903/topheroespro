// Dữ liệu rương cho trang Vận may (tỉ lệ từ web cũ).

export type ChestId = "fortress" | "silver" | "gold";

export interface ChestItem {
  name: string;
  rate: number; // %
  image: string;
}

export interface Chest {
  name: string;
  color: string;
  icon: string;
  items: ChestItem[];
}

export const CHEST_IMAGES: Record<ChestId, string> = {
  fortress: "/images/vanmay/ruongtrangtriskinphaodai.png",
  silver: "/images/vanmay/ruongbac.png",
  gold: "/images/vanmay/ruongvang.png",
};

// Phần thưởng "jackpot" của từng rương
export const JACKPOT: Record<ChestId, string> = {
  gold: "9999 Kim Cương",
  silver: "999 Kim Cương",
  fortress: "999 vé",
};

export const RARE_ITEMS = ["9999 Kim Cương", "Linh Vật Gấu", "Linh Vật Đại Bàng", "999 Kim Cương", "999 vé"];

export const CHESTS: Record<ChestId, Chest> = {
  fortress: {
    name: 'Rương Skin Pháo Đài',
    color: 'from-purple-500 to-pink-500',
    icon: '🏰',
    items: [
      { name: '1 vé', rate: 7.69, image: '/images/vanmay/1ve.png' },
      { name: '2 vé', rate: 9.62, image: '/images/vanmay/2ve.png' },
      { name: '3 vé', rate: 11.54, image: '/images/vanmay/3ve.png' },
      { name: '4 vé', rate: 13.46, image: '/images/vanmay/4ve.png' },
      { name: '5 vé', rate: 15.38, image: '/images/vanmay/5ve.png' },
      { name: '6 vé', rate: 13.46, image: '/images/vanmay/6ve.png' },
      { name: '7 vé', rate: 11.54, image: '/images/vanmay/7ve.png' },
      { name: '8 vé', rate: 9.62, image: '/images/vanmay/8ve.png' },
      { name: '9 vé', rate: 7.96, image: '/images/vanmay/9ve.png' },
      { name: '999 vé', rate: 0.01, image: '/images/vanmay/999ve.png' },
      { name: 'Rương Rune 2', rate: 12.12, image: '/images/vanmay/ruongrune2.png' },
      { name: '10 Bảng Pha Lê Tím', rate: 12.12, image: '/images/vanmay/10bangphaletim.png' },
      { name: '8x 10 Kim Cương', rate: 25.25, image: '/images/vanmay/8x10kimcuong.png' },
      { name: '25 Sách Skill', rate: 25.25, image: '/images/vanmay/25sachskill.png' },
      { name: '150 Rune Cường Hóa', rate: 25.25, image: '/images/vanmay/150runecuonghoa.png' }
    ]
  },
  silver: {
    name: 'Rương Bạc',
    color: 'from-gray-400 to-gray-600',
    icon: '🥈',
    items: [
      { name: '999 Kim Cương', rate: 0.18, image: '/images/vanmay/999kimcuong.png' },
      { name: 'Lệnh Chiêu Mộ', rate: 0.92, image: '/images/vanmay/lenhchieumo.png' },
      { name: 'Mảnh Vạn Năng Anh Hùng Cam', rate: 0.46, image: '/images/vanmay/manhvannanganhhungcam.png' },
      { name: 'Mảnh Vạn Năng Anh Hùng Tím', rate: 4.58, image: '/images/vanmay/manhvannanganhhungtim.png' },
      { name: '1k Gỗ', rate: 6.87, image: '/images/vanmay/1kgo.png' },
      { name: '1k Đá', rate: 6.87, image: '/images/vanmay/1kda.png' },
      { name: '1k Thịt', rate: 6.87, image: '/images/vanmay/1kthit.png' },
      { name: '2x 1k Gỗ', rate: 2.29, image: '/images/vanmay/2x1kgo.png' },
      { name: '2x 1k Đá', rate: 2.29, image: '/images/vanmay/2x1kda.png' },
      { name: '2x 1k Thịt', rate: 2.29, image: '/images/vanmay/2x1kthit.png' },
      { name: '20 Bảng Pha Lê Tím', rate: 2.29, image: '/images/vanmay/20bangphaletim.png' },
      { name: '50 Bảng Pha Lê Tím', rate: 2.29, image: '/images/vanmay/50bangphaletim.png' },
      { name: '1 Bảng Pha Lê Tím', rate: 2.29, image: '/images/vanmay/1bangphaletim.png' },
      { name: '2 Bảng Pha Lê Tím', rate: 2.29, image: '/images/vanmay/2bangphaletim.png' },
      { name: '10 Sách Skill', rate: 13.74, image: '/images/vanmay/10sachskill.png' },
      { name: '30 Sách Skill', rate: 6.87, image: '/images/vanmay/30sachskill.png' },
      { name: 'Gia Tốc Huấn Luyện 5p', rate: 4.58, image: '/images/vanmay/giatochuanluyen5p.png' },
      { name: 'Gia Tốc Xây 5p', rate: 4.58, image: '/images/vanmay/giatocxaydung5p.png' },
      { name: 'Gia Tốc 5p', rate: 4.48, image: '/images/vanmay/giatoc5p.png' },
      { name: 'Gia Tốc Nghiên Cứu 5p', rate: 4.58, image: '/images/vanmay/giatocnghiencuu5p.png' },
      { name: '500 Rune Cường Hóa', rate: 4.58, image: '/images/vanmay/500runecuonghoa.png' },
      { name: '200 Rune Cường Hóa', rate: 4.58, image: '/images/vanmay/200runecuonghoa.png' },
      { name: '2000 Ruby', rate: 4.58, image: '/images/vanmay/2000ruby.png' },
      { name: '10000 Ruby', rate: 4.58, image: '/images/vanmay/10000ruby.png' }
    ]
  },
  gold: {
    name: 'Rương Vàng',
    color: 'from-yellow-400 to-yellow-600',
    icon: '🏆',
    items: [
      { name: 'Linh Vật Gấu', rate: 0.13, image: '/images/vanmay/linhvatgau.png' },
      { name: 'Linh Vật Đại Bàng', rate: 0.13, image: '/images/vanmay/linhvatdaibang.png' },
      { name: '9999 Kim Cương', rate: 0.13, image: '/images/vanmay/9999kimcuong.png' },
      { name: 'Lệnh Chiêu Mộ', rate: 4.37, image: '/images/vanmay/lenhchieumo.png' },
      { name: 'Rương Trang Trí Tím', rate: 2.18, image: '/images/vanmay/ruongtrangtritim.png' },
      { name: '10k Gỗ', rate: 3.28, image: '/images/vanmay/10kgo.png' },
      { name: '10k Đá', rate: 3.28, image: '/images/vanmay/10kda.png' },
      { name: '10k Thịt', rate: 3.28, image: '/images/vanmay/10kthit.png' },
      { name: '2x 10k Gỗ', rate: 1.09, image: '/images/vanmay/2x10kgo.png' },
      { name: '2x 10k Đá', rate: 1.09, image: '/images/vanmay/2x10kda.png' },
      { name: '2x 10k Thịt', rate: 1.09, image: '/images/vanmay/2x10kthit.png' },
      { name: '5 Bảng Pha Lê Tím', rate: 0.66, image: '/images/vanmay/5bangphaletim.png' },
      { name: '10 Bảng Pha Lê Tím', rate: 0.66, image: '/images/vanmay/10bangphaletim.png' },
      { name: '200 Bảng Pha Lê Tím', rate: 0.66, image: '/images/vanmay/200bangphaletim.png' },
      { name: '500 Bảng Pha Lê Tím', rate: 0.66, image: '/images/vanmay/500bangphaletim.png' },
      { name: '30 Sách Skill', rate: 26.21, image: '/images/vanmay/30sachskill.png' },
      { name: '100 Sách Skill', rate: 13.11, image: '/images/vanmay/100sachskill.png' },
      { name: 'Gia Tốc Huấn Luyện 60p', rate: 4.37, image: '/images/vanmay/giatochuanluyen60p.png' },
      { name: 'Gia Tốc Xây Dựng 60p', rate: 4.37, image: '/images/vanmay/giatocxaydung60p.png' },
      { name: 'Gia Tốc Nghiên Cứu 60p', rate: 4.37, image: '/images/vanmay/giatocnghiencuu60p.png' },
      { name: 'Gia Tốc 60p', rate: 4.37, image: '/images/vanmay/giatoc60p.png' },
      { name: 'Thuốc 25 Năng Lượng', rate: 4.3, image: '/images/vanmay/thuoc25nl.png' },
      { name: 'Vé Làm Mới Giao Dịch', rate: 0.87, image: '/images/vanmay/velammoi.png' },
      { name: '40 Rương Tự Chọn Tài Nguyên Lam', rate: 1.31, image: '/images/vanmay/40ruongtuchontainguyenlam.png' },
      { name: '80 Rương Tự Chọn Tài Nguyên Lam', rate: 1.31, image: '/images/vanmay/80ruongtuchontainguyenlam.png' },
      { name: '20 Rương Tự Chọn Tài Nguyên Tím', rate: 1.31, image: '/images/vanmay/20ruongtuchontainguyentim.png' },
      { name: '2000 Rune Cường Hóa', rate: 2.84, image: '/images/vanmay/2000runecuonghoa.png' },
      { name: '4000 Rune Cường Hóa', rate: 2.84, image: '/images/vanmay/4000runecuonghoa.png' },
      { name: '100 Rune Cường Hóa', rate: 2.84, image: '/images/vanmay/100runecuonghoa.png' },
      { name: '500 Rune Cường Hóa', rate: 2.84, image: '/images/vanmay/500runecuonghoa.png' }
    ]
  }
};
