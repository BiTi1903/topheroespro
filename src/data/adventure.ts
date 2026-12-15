export type AdventureRegion = {
  vi: string;
  en: string;
  art: number;
  x: number;
  y: number;
  gates: string[];
};

export type Adventure = {
  id: string;
  vi: string;
  en: string;
  art: number;
  regions: AdventureRegion[];
  progress?: number;
  inactiveGates?: string[];
  bosses?: [number,number][];
};

function region(vi: string, en: string, art: number, x: number, y: number, chapter?: number, count = 0, first = 1): AdventureRegion {
  return { vi, en, art, x, y, gates: Array.from({length: count}, (_,i) => chapter + "-" + (i+first)) };
}

// Positions in the illustrated atlas use a 1000 × 640 coordinate system.
// Only portals shown in the reference maps are listed.
const classic = [
  region("Vương Quốc","Kingdom", 0, 650, 528),
  region("Rừng Rậm","Jungle", 6, 845, 464, 2, 4),
  region("Miền Tây Hoang Dã","Wild West", 7, 344, 490, 3, 5),
  region("Rừng Đen","Black Forest", 8, 503, 327, 4, 4),
  region("Hẻm Núi Rực Lửa","Blazing Canyon", 1, 686, 317, 5, 4),
  region("Đồng Bằng Phun Trào","Eruption Plains", 5, 877, 242, 6, 4),
  region("Bồn Địa Hoang Vu","Desolate Basin", 7, 674, 102, 7, 3),
  region("Vùng Đất Dịch Bệnh","Plaguelands", 9, 394, 151, 8, 5),
  region("Hồ Mùa Đông","Winter Lake", 10, 138, 293, 9, 5),
  region("Sa Mạc Lạc Lối","Lost Desert", 11, 156, 101, 10, 4),
];

const hardPositions = [[602,490],[205,453],[325,278],[571,296],[860,222],[605,102]];
const hard = classic.slice(1,7).map((item,i) => ({
  ...item, vi: item.vi + " - Khó", en: item.en + " - Hard",
  x: hardPositions[i][0], y: hardPositions[i][1], art: [6,7,8,1,5,4][i],
}));

// The percentages are examples from the supplied maps, not account progress.
export const ADVENTURES: Adventure[] = [
  { id:"thuong", vi:"Thường", en:"Normal", art:0, regions:classic, progress:100 },
  { id:"kho", vi:"Khó", en:"Hard", art:1, regions:hard, progress:100,
    bosses:[
      [616,405],[373,558],
      [246,572],[68,421],[153,298],
      [399,173],[429,349],
      [456,249],[526,207],[730,389],[829,394],
      [952,247],[745,208],[833,92],
      [477,129],[704,130],[691,35],
    ] },
  { id:"s1", vi:"Hắc Ảnh Đại Cổ Thụ", en:"Shadow of the World Tree", art:2, progress:91,
    regions:[
      // The lower edge cuts off the start of chapter 1. Chapter 2 has no visible name.
      region("Vùng Vàng Đen","Black Gold Lands",12,590,489,1,3,2),
      region("Chặng 2","Chapter 2",13,306,407,2,3),
      region("Ốc Đảo Hoang Tàn","Ruined Oasis",14,312,169,3,3),
      region("Hoang Mạc Cuối Cùng","The Last Desert",15,772,138,4,5),
    ],
    inactiveGates:["4-2","4-3","4-4","4-5"],
    bosses:[
      [470,596],[711,594],[798,459],
      [684,353],[508,357],[392,508],
      [168,502],[96,336],[217,305],[422,197],
      [567,282],[578,95],[913,76],
    ] },
  { id:"s2", vi:"Tro Tàn Từ Hỏa Đông", en:"Ashes of Winter Fire", art:3, progress:68,
    regions:[
      region("Vùng Đất Phiêu Du","Wandering Lands",7,444,477,1,4),
      region("Đỉnh Thiêng","Sacred Peak",3,300,160,2,4),
      region("Thủ Phủ Vĩnh Hàn","Frostbound Capital",10,785,254,5,3),
    ] },
  { id:"s3", vi:"Trận Chiến Chạng Vạng", en:"Twilight Battle", art:4, progress:84,
    regions:[
      region("Vùng Đất Nguyền Rủa","Cursed Lands",9,626,446,1,4),
      region("Thành Phố Trăng Khuyết","Crescent City",4,324,163,2,4),
    ] },
  { id:"s4", vi:"Bão Tố Hải Triều", en:"Tempest of the Tides", art:5, progress:9,
    regions:[region("Khu Xác Tàu Đắm","Shipwreck Coast",5,495,234,1,4)] },
];

export const desertObjectives = [
  { vi:"Cổng dịch chuyển", en:"Portals", count:4 },
  { vi:"Viện trợ", en:"Rescues", count:12 },
  { vi:"Rương", en:"Chests", count:8 },
  { vi:"Khu vực", en:"Areas", count:11 },
  { vi:"Thủ lĩnh quái", en:"Bosses", count:3 },
];

export const desertDrops = [
  { limit: 5, chance: 20 }, { limit: 1, chance: 5 }, { limit: 5, chance: 10 }, { limit: 5, chance: 30 },
];

// The drawn trail passes through each gate, grouped in the same order as regions.
export const trails: Record<string, [number, number][][]> = {
  thuong: [
    [],
    [[747,543],[810,594],[915,553],[930,431]],
    [[730,445],[601,435],[529,456],[449,521],[229,555]],
    [[245,460],[302,370],[370,332],[395,285]],
    [[545,230],[608,266],[608,348],[586,394]],
    [[780,366],[868,354],[959,277],[926,158]],
    [[817,109],[758,61],[580,108]],
    [[519,146],[476,100],[391,53],[313,77],[266,137]],
    [[310,259],[244,319],[187,407],[47,408],[51,251]],
    [[49,211],[44,130],[55,54],[236,73]],
  ],
  kho: [
    [[765,563],[752,485],[681,386],[475,468]],
    [[366,492],[325,540],[151,588],[100,453],[211,338]],
    [[231,239],[359,175],[418,271],[372,412]],
    [[472,318],[467,183],[668,310],[781,420]],
    [[930,368],[950,151],[734,274],[769,145]],
    [[725,57],[507,87],[388,89]],
  ],
  s1: [
    [[416,556],[744,520],[788,388]],
    [[601,336],[430,400],[282,559]],
    [[151,405],[143,290],[188,169]],
    [[477,263],[536,162],[630,60],[723,306],[914,152]],
  ],
  s2: [
    [[607,546],[259,553],[278,407],[527,324]],
    [[390,308],[209,298],[143,134],[458,94]],
    [[594,391],[636,282],[921,138]],
  ],
  s3: [
    [[356,549],[393,448],[601,298],[793,397]],
    [[571,188],[383,343],[170,203],[164,73]],
  ],
  s4: [[[529,562],[642,460],[302,353],[453,55]]],
};
