import { SITE } from "@/data/site";
import { useContext } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { HomeContext, useHomeText } from "./homeContent";
import { type BuiltInId, type Home, type PlaylistEntry } from "./homeFields";
import { cinemaFile } from "./AdventureQuality";

const movie = "/videos/dai-chien-3-he-am-thanh.mp4?v=37ee73cc";
const comingSoonMovie = "/videos/cam-nang-demo-coming-soon.mp4";
const comingSoonPoster = "/images/art/cam-nang-demo-coming-soon-poster.webp";
const guideMovie = "/videos/cam-nang-topheroes-pro.mp4?v=92b1a044";
const campfireMovie = "/videos/den-hien-nha.mp4?v=lantern30";
const campfirePoster = "/images/art/den-hien-nha.webp?v=lantern30";
const promoMovie = "/videos/gioi-thieu-web.mp4";
const promoPoster = "/images/art/gioi-thieu-web-poster.webp";
const featureMovie = "/videos/gioi-thieu-9-tinh-nang.mp4";
const featurePoster = "/images/art/gioi-thieu-9-tinh-nang-poster.webp";
const oldPoster = "/images/art/dai-chien-poster.webp?v=f778d3a9";

export type FilmInfo = {
  id: string;
  title: string;
  body: string;
  tag: string;
  source: string;
  preview: string;
  poster: string;
  thumbnail: string;
  duration: string;
  format: string;
  url: string;
};

export function useFilmCatalog(compact: boolean, override?: Home) {
  const context = useContext(HomeContext);
  const home = override ?? context;
  const { t } = useLanguage();
  const copy = useHomeText(home);
  const original = !compact || copy("movie") === movie;
  const standardPoster = !compact || copy("poster") === oldPoster;
  const catalog: (FilmInfo & {id: BuiltInId})[] = [
    {
      id: "gioi-thieu",
      title: t("Portal Demo: Chests, Teams & Skins", "Giới Thiệu Web · Demo Tính Năng"),
      body: t(
        "A one-minute tour recorded on the real site: open 100 Gold Chests for the 9999 Diamond jackpot, drag heroes around a lineup, work out VIP top-up spending, browse hero skins and Heroic Spirits.",
        "Một phút quay trực tiếp trên web: mở 100 Rương Vàng nổ hũ 9999 Kim Cương, kéo thả sắp xếp đội hình, tính tiền đã nạp theo VIP, xem skin anh hùng và Linh Thể."
      ),
      tag: t("Website Demo", "Giới Thiệu Web"),
      source: promoMovie,
      preview: promoMovie,
      poster: promoPoster,
      thumbnail: "/images/previews/art/gioi-thieu-web-poster.webp",
      duration: "1:07",
      format: "1080p · 30 fps",
      url: "/dai-chien?phim=gioi-thieu",
    },
    {
      id: "cam-nang-pro",
      title: t(`${SITE.name} Guide · 10 Features`, `${SITE.short} · 10 Tính Năng`),
      body: t(
        "Watch a three-hero battle, then open Gold Chests for 9,999 Diamonds and the Bear and Eagle totems. Recruit heroes, compare lineup ratings and explore Monk skins, the Jade Dragon spirit, exclusive gear, battle terms, estimated spending up to VIP 18, castle upgrades and skins.",
        "Xem ba tướng tung chiêu, mở Rương Vàng trúng 9.999 Kim Cương, Linh Vật Gấu và Linh Vật Đại Bàng. Chiêu mộ, xếp đội, xem điểm đối đầu, skin Hào Sĩ, Linh Thể Ngọc Long và trang bị độc quyền. Tra thuật ngữ, ước tính tiền nạp đến VIP 18, nâng pháo đài và chọn skin."
      ),
      tag: SITE.name,
      source: guideMovie,
      preview: guideMovie,
      poster: "/images/art/cam-nang-topheroes-pro-poster.webp",
      thumbnail: "/images/previews/art/cam-nang-topheroes-pro-poster.webp",
      duration: "1:15",
      format: "1080p · 60 fps",
      url: "/dai-chien?phim=cam-nang-pro",
    },
    {
      id: "tinh-nang",
      title: t("Guide Trailer: 9 Features", "Cẩm Nang · 9 Tính Năng"),
      body: t(
        "Chests, hero recruitment, lineups, Monk skins, the Jade Dragon spirit, exclusive gear, castle skins, castle upgrades and battle terms, recorded on the real site with an original score.",
        "Mở rương, chiêu mộ, đội hình, skin Hào Sĩ, Linh Thể Ngọc Long, trang bị độc quyền, skin pháo đài, nâng pháo đài và thuật ngữ, quay trên web thật với nhạc riêng."
      ),
      tag: t("Coming Soon", "Sắp Ra Mắt"),
      source: featureMovie,
      preview: featureMovie,
      poster: featurePoster,
      thumbnail: "/images/previews/art/gioi-thieu-9-tinh-nang-poster.webp",
      duration: "1:09",
      format: "1080p · 30 fps",
      url: "/dai-chien?phim=tinh-nang",
    },
    {
      id: "dai-chien",
      title: compact ? copy("filmTitle") : t("Cosmic Clash", "Đại Chiến Vũ Trụ"),
      body: compact ? copy("filmBody") : t(
        "After four duels, the Nun heals her allies. All nine heroes strike as one, opening a black hole above the Royal City.",
        "Sau bốn trận đấu tay đôi, Tu Nữ hồi máu cho đồng đội. Chín Anh Hùng cùng tung một đòn khiến không gian nứt vỡ và hố đen mở ra trên bầu trời Vương Thành."
      ),
      tag: t("Tri-Faction War", "Tam Hệ Tranh Bá"),
      source: compact ? copy("movie") : movie,
      preview: original ? "/videos/dai-chien-3-he-am-thanh-preview.mp4" : copy("movie"),
      poster: standardPoster ? "/images/art/dai-chien-poster-preview.webp" : copy("poster"),
      thumbnail: standardPoster ? "/images/art/dai-chien-poster-card.webp" : copy("poster"),
      duration: original ? "1:22" : "",
      format: "1440p · 60 fps",
      url: compact ? copy("cinemaUrl") : "/dai-chien",
    },
    {
      id: "co-thu",
      title: t("Heart of the Elder Tree", "Trái Tim Cổ Thụ"),
      body: t("A wolf pack blocks the road through the valley. Beyond the second bridge, the Adjudicator, Pyromancer and Astrologer must defeat the ogre guarding the Elder Tree’s crystal.",
        "Bầy sói chặn đường qua thung lũng. Bên kia cây cầu thứ hai, Thẩm Phán, Pháp Sư Lửa và Nhà Chiêm Tinh phải hạ gã khổng lồ để lấy viên pha lê đánh thức Cổ Thụ."),
      tag: t("Adventure", "Mạo Hiểm"),
      source: cinemaFile,
      preview: cinemaFile,
      poster: compact ? "/images/art/co-thu-preview.webp?v=impact60" : "/images/art/co-thu.webp?v=impact60",
      thumbnail: "/images/art/co-thu-card.webp?v=impact60",
      duration: "1:00",
      format: "4K UHD · 60 fps",
      url: "/dai-chien?phim=co-thu",
    },
    {
      id: "den-hien-nha",
      title: t("The Porch Light", "Đèn Hiên Nhà"),
      body: t(
        "A tiny fox sleeps by the fire as the Pyromancer remembers the lantern her mother used to leave out. Can three friends send a light home? Told through Vietnamese captions, music and the sounds of the night.",
        "Cáo con ngủ bên bếp lửa. Pháp Sư Lửa kể về chiếc đèn mẹ vẫn treo trước hiên mỗi khi cô về muộn. Đêm nay, ba người bạn muốn gửi một đốm sáng về nhà."
      ),
      tag: t("Campfire Tales · Vietnamese subtitles", "Chuyện Bên Bếp Lửa · Phụ đề Việt"),
      source: campfireMovie,
      preview: campfireMovie,
      poster: campfirePoster,
      thumbnail: "/images/previews/art/den-hien-nha.webp",
      duration: "1:00",
      format: "1080p · 30 fps",
      url: "/dai-chien?phim=den-hien-nha",
    },
    {
      id: "coming-soon",
      title: t("Guidebook · Coming Soon", "Cẩm Nang · Coming Soon"),
      body: t(
        "Teaser demo of all core tools: 100x Chest Jackpot, 6-slot Nature Team Builder, Monk (Hào Sĩ) Hero Skins, Castle Skins, Jade Dragon Spirit, Exclusive Gear, Glossary, 10x Hero Recruitment & Castle Planner.",
        "Video teaser giới thiệu toàn diện: Mở 100 Rương Vàng, Sắp Xếp Đội Hình 6 ô, Skin Anh Hùng Hào Sĩ, Skin Pháo Đài, Linh Thể Ngọc Long, Trang Bị Độc Quyền, Thuật Ngữ, Chiêu Mộ x10 & Nâng Pháo Đài."
      ),
      tag: t("Coming Soon", "Coming Soon"),
      source: comingSoonMovie,
      preview: comingSoonMovie,
      poster: comingSoonPoster,
      thumbnail: "/images/previews/art/cam-nang-demo-coming-soon-poster.webp",
      duration: "1:04",
      format: "1080p · 30 fps",
      url: "/dai-chien?phim=coming-soon",
    },
  ];

  function describe(entry: PlaylistEntry): FilmInfo {
    if (typeof entry === "string") return catalog.find(film => film.id === entry)!;
    const poster = entry.poster || "/images/art/kingdom.webp";
    return {
      ...entry, poster, thumbnail: poster, preview: entry.source,
      format: "MP4", duration: "", tag: SITE.name,
      url: "/dai-chien?phim=" + entry.id,
    };
  }
  return { catalog, describe, films: home.playlist.map(describe) };
}
