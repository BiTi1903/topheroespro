import { UPDATE_COVER } from "@/components/updates/cover";
import { CHRONICLES } from "@/data/seasons";
import { FACTIONS, SITE } from "@/data/site";

const steps = [
  {
    title: ["Build your castle", "Xây pháo đài"],
    text: ["Upgrade your Castle, Research Cottage, Training Ground and League Barracks first. Save less urgent buildings for later.",
      "Ưu tiên nâng Pháo Đài, Viện Nghiên Cứu, Sân Tập và Trại Lính Liên Minh. Các công trình phụ có thể nâng sau."],
    link: ["Castle roadmap", "Lộ trình nâng pháo đài"], href: "/cong-cu/phao-dai", art: "home/journey/fortress",
  },
  {
    title: ["Choose your team", "Chọn đội hình"],
    text: ["Choose League, Nature or Horde. Invest your shards in six heroes of the same faction for the full team bonus.",
      "Chọn Liên Minh, Thiên Nhiên hoặc Bộ Tộc. Dồn mảnh cho sáu Anh Hùng cùng hệ để nhận trọn chỉ số cộng hưởng."],
    link: ["Build a team", "Lập đội sáu Anh Hùng"], href: "/doi-hinh", art: "home/journey/company",
  },
  {
    title: ["Explore Adventure", "Khám Phá Mạo Hiểm"],
    text: ["Find portals and explore each region for rewards in Classic mode and the seasonal adventures.",
      "Tìm cổng dịch chuyển, khám phá từng vùng đất và tra cứu phần thưởng từ Cổ Điển đến các mùa Mạo Hiểm."],
    link: ["Explore", "Khám phá"], href: "/mao-hiem", art: "home/journey/portal",
  },
  {
    title: ["Join an alliance", "Gia Nhập Hội"],
    text: ["Find an active alliance to speed up construction, rally against Behemoths and hunt for relics together.",
      "Tìm một Hội hoạt động thường xuyên để hỗ trợ xây dựng, cùng tập kết săn Dị Quái và mở Bí Bảo."],
    link: ["Open tools", "Mở kho công cụ"], href: "/cong-cu", art: "home/journey/guild",
  },
] as const;

const objectives = {
  s0: ["Explore your settlement, assemble six heroes and find the Royal City on the World map.", "Xây dựng lãnh địa, lập đội sáu Anh Hùng và tìm Vương Thành trên bản đồ Thế Giới."],
  s1: ["Build your castle to level 40 and recruit your first heroes from all three factions.", "Nâng pháo đài lên cấp 40 và chiêu mộ đội quân đầu tiên từ cả ba hệ."],
  s2: ["Unlock the seventh Lord Gear slot and discover the Sacred Codex.", "Mở ô trang bị lãnh chúa thứ bảy và khám phá sức mạnh của Sách Thánh."],
  s3: ["Awaken your heroes and join your allies in cross-server sieges.", "Thức tỉnh anh hùng và cùng đồng minh công thành trên chiến trường liên máy chủ."],
  s4: ["Take your fleet into stormy seas and battle for control of the ports.", "Đưa hạm đội vượt biển động, giành quyền kiểm soát các cảng biển cùng đồng minh."],
  s5: ["Explore the sea of clouds and upgrade your Mythic Lord Gear to Tier 4.", "Khám phá biển mây và nâng trang bị lãnh chúa Thần Thoại lên bậc 4."],
} as const;

  const descriptions = {
    league: ["The knights of the League hold the front line with enchanted shields and steady healing.",
      "Hiệp sĩ Liên Minh giữ vững hàng trước nhờ khiên phép và khả năng hồi phục bền bỉ."],
    nature: ["Spirits and rangers control the field with summons, crowd control and revival.",
      "Tinh linh và cung thủ Thiên Nhiên làm chủ chiến trường bằng khống chế, triệu hồi và hồi sinh."],
    horde: ["Horde warriors use explosive bursts of damage to overwhelm their rivals from the first strike.",
      "Chiến binh Bộ Tộc áp đảo đối thủ ngay từ đầu trận bằng những đòn đánh có sát thương bùng nổ."],
  } as const;

type Kind = "text" | "body" | "image" | "video" | "link";
export type Field = { key:string; label:string; kind:Kind; vi:string; en:string };
function field(key:string,label:string,initial:string | readonly [string,string],kind:Kind="text"): Field {
  const [en,vi] = typeof initial==="string" ? [initial,initial] : initial;
  return {key,label,vi,en,kind};
}
const image = (key:string,path:string,label="Ảnh nền")=>field(key,label,path,"image");
const link = (key:string,path:string,label="Liên kết nút")=>field(key,label,path,"link");
export const groups = [
  {id:"trang-chu", name:"Mở đầu", fields:[
    field("eyebrow","Nhãn",["Community guide","Cẩm nang cộng đồng"]),
    field("title","Tiêu đề",SITE.name),
    field("intro","Giới thiệu",["Meet the heroes, build your team and chart a course from the Royal City to the Sea of Clouds.","Khám phá Thời Đại Anh Hùng, xây dựng đội hình, cùng hội chinh phục, cùng server chinh chiến qua các mùa giải!"],"body"),
    image("cover","/images/art/kingdom.webp"),
    field("start","Nút chính",["Get started","Khám phá"]),link("startUrl","#tan-thu"),
    field("play","Nút rạp phim",["Watch film","Rạp phim"]),link("playUrl","#gioi-thieu","Liên kết phim"),
    field("scroll","Gợi ý cuộn",["Scroll to explore","Cuộn để khám phá"]),
  ]},
  {id:"tan-thu",name:"Khám phá", fields:[
    field("begin","Nhãn",["Getting started","Khám phá"]),
    ...steps.flatMap((s,i)=>[
      field("step"+i,"Bước "+(i+1),s.title),field("body"+i,"Nội dung",s.text,"body"),
      image("art"+i,"/images/"+s.art+".webp"),field("action"+i,"Tên nút",s.link),link("url"+i,s.href),
      field("stepLabel"+i,"Nút chọn bước",[["Castle","Team","Adventure","Guild"][i],["Pháo Đài","Đội Hình","Mạo Hiểm","Hội"][i]])
    ])
  ]},
  {id:"ba-he",name:"Ba hệ anh hùng",fields:[
    field("factions","Nhãn",["Three factions","Ba hệ anh hùng"]),
    field("roster","Tên nút",["All heroes","Xem tất cả anh hùng"]),link("rosterUrl","/anh-hung"),
    ...FACTIONS.flatMap((f,i)=>[
      field(f.id,"Tên hệ "+(i+1),[f.nameEn.toLowerCase(),f.nameVi.toLowerCase()]),
      field(f.id+"Text","Mô tả",descriptions[f.id],"body"),
      image(f.id+"Art","/images/seasons/chronicle/s"+[5,2,1][i]+"-1200.webp")
    ])
  ]},
  {id:"gioi-thieu",name:"Rạp Phim",fields:[
    field("film","Nhãn",["Introduction","Rạp Phim"]),
    field("filmTitle","Tiêu đề",["Cosmic Clash","Đại Chiến Vũ Trụ"]),
    field("filmBody","Mô tả",["Nine heroes face off beneath a sky about to split open above the Royal City.","Chín anh hùng của ba hệ giao chiến giữa lúc bầu trời Vương Thành sắp nứt vỡ."],"body"),
    image("poster","/images/art/dai-chien-poster.webp?v=f778d3a9","Ảnh bìa"),
    field("movie","Video MP4","/videos/dai-chien-3-he-am-thanh.mp4?v=37ee73cc","video"),
    field("cinema","Tên nút",["Open theater","Mở rạp phim"]),link("cinemaUrl","/dai-chien")
  ]},
  {id:"mua-giai",name:"Mùa giải",fields:[
    field("seasons","Nhãn",["Seasons","Mùa giải"]),link("seasonsUrl","/mua-giai","Liên kết nhãn"),
    field("explore","Tên nút",["Explore season","Khám phá mùa giải"]),
    ...CHRONICLES.flatMap(s=>[
      field(s.id,s.code+" · Tên mùa",[s.nameEn,s.nameVi]),field(s.id+"Body","Mô tả",objectives[s.id],"body"),
      image(s.id+"Art","/images/seasons/chronicle/"+s.id+"-1200.webp"),link(s.id+"Url",s.href)
    ])
  ]},
  {id:"news",name:"Cập nhật mới",fields:[
    field("library","Nhãn",["Library","Thư viện"]),field("latest","Tiêu đề",["Latest guides","Cập nhật mới"]),
    image("newsArt",UPDATE_COVER,"Ảnh Cập Nhật"),field("archive","Tên nút",["Upgrade tools","Công cụ nâng cấp"]),link("archiveUrl","/cong-cu")
  ]}
];
// Absent on older home documents. An explicitly empty playlist must stay empty.
export const builtInIds = ["gioi-thieu", "cam-nang-pro", "tinh-nang", "dai-chien", "co-thu", "den-hien-nha", "coming-soon"] as const;
export type BuiltInId = (typeof builtInIds)[number];
export type UploadedFilm = { id: string; title: string; body: string; source: string; poster: string };
export type PlaylistEntry = BuiltInId | UploadedFilm;
export const entryId = (entry: PlaylistEntry) => typeof entry === "string" ? entry : entry.id;
export const defaults = {
  order: groups.map(g=>g.id),
  values:{} as Record<string,string>,
  playlistVersion: 1,
  playlist: [...builtInIds] as PlaylistEntry[],
};
export type Home = typeof defaults;
export const fields = groups.flatMap(g=>g.fields);
export function keyFor(f:Field,lang:"vi"|"en") {
  return lang==="en" && (f.kind==="text" || f.kind==="body") ? f.key+"_en" : f.key;
}
export function valid(f:Field, value:string) {
  if (!value.trim()) return false;
  if (f.kind==="text" || f.kind==="body") return value.length <= (f.kind==="text"?90:650);
  if (f.kind==="link" && /^#[a-zA-Z0-9-]+$/.test(value)) return true;
  return validMediaPath(value);
}
export function validMediaPath(value: string) {
  if (/[\\\s]/.test(value) || /\p{Cc}/u.test(value)) return false;
  if (value.startsWith("/") && !value.startsWith("//")) return true;
  try { return value.startsWith("https://") && !!new URL(value).hostname; } catch { return false; }
}

export function resolvePlaylist(raw: unknown): PlaylistEntry[] {
  if (!Array.isArray(raw)) return defaults.playlist;
  const seen = new Set<string>();
  const entries: PlaylistEntry[] = [];
  for (const item of raw) {
    if (typeof item === "string" && builtInIds.some(id => id === item)) {
      if (!seen.has(item)) entries.push(item as BuiltInId);
      seen.add(item);
    } else if (item && typeof item === "object") {
      const {id, title, body, source, poster} = item;
      if (typeof id !== "string" || !/^video-[a-z0-9-]{1,64}$/.test(id) || seen.has(id)) continue;
      if (typeof title !== "string" || !title.trim() || title.length > 90 ||
          typeof body !== "string" || body.length > 650 ||
          typeof source !== "string" || source.length > 4096 || !validMediaPath(source) ||
          typeof poster !== "string" || poster.length > 4096 || (poster && !validMediaPath(poster))) continue;
      entries.push({id, title: title.trim(), body: body.trim(), source, poster});
      seen.add(id);
    }
  }
  return entries;
}

export function resolveHome(data?: Partial<Home>):Home {
  const order = Array.isArray(data?.order) && data.order.length===groups.length && defaults.order.every(id=>data.order?.includes(id)) ? data.order : defaults.order;
  const values: Home["values"] = {};
  for(const f of fields) for(const lang of ["vi","en"] as const) {
    const key=keyFor(f,lang);
    const v=data?.values?.[key];
    if(typeof v==="string" && valid(f,v)) {
      // Apply the current vocabulary to older Vietnamese copy, never to links or filenames.
      values[key] = lang === "vi" && (f.kind === "text" || f.kind === "body")
        ? v.trim().replace(/(?<!Thượng )(?<!\p{L})tướng(?!\p{L})/giu, "Anh Hùng")
        : v.trim();
    }
  }
  // Retire only previous defaults. Keep custom copy and media from the editor.
  const previous: Record<string,string[]> = {
    intro: ["Khám phá anh hùng, xây dựng đội hình và chinh phục từng mùa giải từ Vương Thành đến Vân Hải."],
    title: ["Top Heroes", "Topheroes Pro"], start: ["Hướng dẫn tân thủ"], begin: ["Hướng dẫn tân thủ"],
    step3: ["Vào liên minh", "Gia nhập liên minh"], play: ["Xem phim", "Rạp chiếu"],
    cinema: ["Mở rạp chiếu", "Rạp chiếu"], film: ["Phim giới thiệu"],
    latest: ["Cẩm nang mới", "Cẩm nang mới nhất"], newsArt: ["/images/art/mage.webp"],
    art0: ["/images/home/starter/fortress.webp"], art1: ["/images/art/company.webp"],
    art2: ["/images/home/starter/portal.webp"], art3: ["/images/home/starter/guild.webp"],
  };
  for (const [key, old] of Object.entries(previous)) {
    if (old.some(value => value.toLowerCase() === values[key]?.toLowerCase())) delete values[key];
  }
  if (values.body3) values.body3 = values.body3.replace(/một liên minh/i, "một Hội");
  // Older published home pages can still contain the retired archive shortcut.
  if (values.url0 === "/tra-cuu/lau-dai") delete values.url0;
  if (values.archiveUrl === "/tra-cuu") {
    delete values.archiveUrl;
    delete values.archive;
    delete values.archive_en;
  }
  const playlist = resolvePlaylist(data?.playlist);
  // Pair the short with Elder Tree on existing playlists. Saving from either
  // admin editor records the version so a later removal stays permanent.
  const adventure = playlist.indexOf("co-thu");
  if (!data?.playlistVersion && adventure !== -1 && !playlist.includes("den-hien-nha")) {
    playlist.splice(adventure + 1, 0, "den-hien-nha");
  }
  return {order, values, playlistVersion: defaults.playlistVersion, playlist};
}
