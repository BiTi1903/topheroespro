// Dữ liệu nâng cấp Lâu đài (pháo đài) cấp 21–55.
// Nguồn: bảng TopHeroes Tables + dữ liệu web cũ. Giá trị có thể giảm ~5% nhờ nghiên cứu "Cải tiến công cụ I".

export interface CastleLevel {
  level: number;
  wood: number;
  stone: number;
  ruby: number;
  dragon: number; // Tinh chất rồng
  requirements: string;
}

export const CASTLE_LEVELS: CastleLevel[] = [
  { level: 21, wood: 2040000, stone: 2040000, ruby: 0, dragon: 0, requirements: "Viện Nghiên Cứu (20), Bệnh Viện (20)" },
  { level: 22, wood: 2300000, stone: 2300000, ruby: 0, dragon: 0, requirements: "Guild (21), Sân Tập (21)" },
  { level: 23, wood: 2680000, stone: 2680000, ruby: 0, dragon: 0, requirements: "Viện Nghiên Cứu (22), Bệnh Viện (22)" },
  { level: 24, wood: 3550000, stone: 3550000, ruby: 0, dragon: 0, requirements: "Guild (23), Sân Tập (23)" },
  { level: 25, wood: 5760000, stone: 5760000, ruby: 0, dragon: 0, requirements: "Viện Nghiên Cứu (24), Bệnh Viện (24)" },
  { level: 26, wood: 6000000, stone: 6000000, ruby: 0, dragon: 0, requirements: "Guild (25), Sân Tập (25)" },
  { level: 27, wood: 7120000, stone: 7120000, ruby: 0, dragon: 0, requirements: "Viện Nghiên Cứu (26), Bệnh Viện (26)" },
  { level: 28, wood: 8550000, stone: 8550000, ruby: 0, dragon: 0, requirements: "Guild (27), Sân Tập (27)" },
  { level: 29, wood: 9970000, stone: 9970000, ruby: 1330000, dragon: 0, requirements: "Viện Nghiên Cứu (28), Bệnh Viện (28)" },
  { level: 30, wood: 11800000, stone: 11800000, ruby: 2270000, dragon: 0, requirements: "Guild (29), Sân Tập (29)" },
  { level: 31, wood: 13700000, stone: 13700000, ruby: 3230000, dragon: 0, requirements: "Viện Nghiên Cứu (30), Bệnh Viện (30)" },
  { level: 32, wood: 17500000, stone: 17500000, ruby: 4180000, dragon: 0, requirements: "Guild (31), Sân Tập (31)" },
  { level: 33, wood: 21300000, stone: 21300000, ruby: 5220000, dragon: 0, requirements: "Viện Nghiên Cứu (32), Bệnh Viện (32)" },
  { level: 34, wood: 30400000, stone: 30400000, ruby: 6360000, dragon: 0, requirements: "Guild (33), Sân Tập (33)" },
  { level: 35, wood: 36100000, stone: 36100000, ruby: 11400000, dragon: 0, requirements: "Viện Nghiên Cứu (34), Bệnh Viện (34)" },
  { level: 36, wood: 47500000, stone: 47500000, ruby: 16100000, dragon: 0, requirements: "Guild (35), Sân Tập (35)" },
  { level: 37, wood: 61700000, stone: 61700000, ruby: 0, dragon: 0, requirements: "Viện Nghiên Cứu (36), Bệnh Viện (36)" },
  { level: 38, wood: 90200000, stone: 90200000, ruby: 28000000, dragon: 0, requirements: "Guild (37), Sân Tập (37)" },
  { level: 39, wood: 118000000, stone: 118000000, ruby: 38900000, dragon: 0, requirements: "Viện Nghiên Cứu (38), Bệnh Viện (38)" },
  { level: 40, wood: 147000000, stone: 147000000, ruby: 54100000, dragon: 0, requirements: "Guild (39), Sân Tập (39)" },
  { level: 41, wood: 99700000, stone: 0, ruby: 17100000, dragon: 126, requirements: "Viện Nghiên Cứu (40), Bệnh Viện (40)" },
  { level: 42, wood: 99700000, stone: 0, ruby: 17100000, dragon: 126, requirements: "" },
  { level: 43, wood: 99700000, stone: 0, ruby: 17100000, dragon: 126, requirements: "" },
  { level: 44, wood: 99700000, stone: 0, ruby: 17100000, dragon: 126, requirements: "" },
  { level: 45, wood: 133000000, stone: 0, ruby: 22800000, dragon: 126, requirements: "Lên Quang Huy Level 1" },
  { level: 46, wood: 166000000, stone: 0, ruby: 28500000, dragon: 151, requirements: "" },
  { level: 47, wood: 166000000, stone: 0, ruby: 28500000, dragon: 151, requirements: "Trại lính Liên Minh (45), Guild (45)" },
  { level: 48, wood: 166000000, stone: 0, ruby: 28500000, dragon: 151, requirements: "" },
  { level: 49, wood: 166000000, stone: 0, ruby: 28500000, dragon: 151, requirements: "" },
  { level: 50, wood: 249000000, stone: 0, ruby: 42700000, dragon: 151, requirements: "Lên Quang Huy Level 2" },
  { level: 51, wood: 216000000, stone: 0, ruby: 37000000, dragon: 227, requirements: "" },
  { level: 52, wood: 216000000, stone: 0, ruby: 37000000, dragon: 227, requirements: "Trại lính Bộ Tộc (50), Bệnh Viện (50)" },
  { level: 53, wood: 216000000, stone: 0, ruby: 37000000, dragon: 227, requirements: "" },
  { level: 54, wood: 216000000, stone: 0, ruby: 37000000, dragon: 227, requirements: "" },
  { level: 55, wood: 216000000, stone: 0, ruby: 37000000, dragon: 227, requirements: "Lên Quang Huy Level 3" },
];
