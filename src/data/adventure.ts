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
};

function region(vi: string, en: string, art: number, x: number, y: number, chapter?: number, count = 0): AdventureRegion {
  return { vi, en, art, x, y, gates: Array.from({length: count}, (_,i) => chapter + "-" + (i+1)) };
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

const hardPositions = [[646,504],[255,462],[404,282],[632,300],[855,216],[562,110]];
const hard = classic.slice(1,7).map((item,i) => ({
  ...item, x: hardPositions[i][0], y: hardPositions[i][1], art: [6,7,8,1,5,4][i],
}));

// The percentages are examples from the supplied maps, not account progress.
export const ADVENTURES: Adventure[] = [
  { id:"thuong", vi:"Thường", en:"Normal", art:0, regions:classic, progress:100 },
  { id:"kho", vi:"Khó", en:"Hard", art:1, regions:hard, progress:100 },
  { id:"s1", vi:"Hắc Ảnh Đại Cổ Thụ", en:"Shadow of the World Tree", art:2,
    regions:[region("Hắc Ảnh Đại Cổ Thụ","Shadow of the World Tree",2,500,304)] },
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
    [[763,579],[798,511],[761,418],[504,385]],
    [[502,473],[438,540],[326,595],[159,477],[191,364]],
    [[266,305],[297,339],[429,412],[517,290]],
    [[528,240],[721,235],[746,316],[841,368]],
    [[922,354],[953,209],[889,108],[744,160]],
    [[735,91],[684,77],[454,91]],
  ],
  s1: [[]],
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
