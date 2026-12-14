import { useLanguage } from "@/context/LanguageContext";

const landmarks = [
  {
    art: "tower", title: "Tháp Ma Thuật III", en: "Magic Tower III",
    description: "Tinh thể vàng nổi trên đỉnh tháp. Chọn tháp để xem bên chiếm giữ và thời gian bảo vệ.",
    descriptionEn: "A golden crystal floats above the tower. Select it to check its owner and protection timer.",
  },
  {
    art: "cat", title: "Lâu đài mèo phù thủy", en: "Witch cat castle",
    description: "Mèo đen đội mũ tím, phím đàn và loa kèn là dấu hiệu nhận ra ngoại trang lâu đài này.",
    descriptionEn: "Look for a black cat in a purple hat, piano keys and a brass horn to spot this castle skin.",
  },
  {
    art: "lache", title: "Nguồn Hỗn Loạn · Lache", en: "Source of Chaos · Lache",
    description: "Rồng xanh hai đầu canh giữ Di Tích Hộ Vệ. Kiểm tra trạng thái kiểm soát ngay dưới biểu tượng khiên.",
    descriptionEn: "A two-headed green dragon guards the ruins. Check the control status below the shield.",
  },
];

export default function MapLandmarks() {
  const { t } = useLanguage();
  return (
    <section className="landmarks">
      <div className="eyebrow">{t("Illustrated guide", "Cẩm nang bằng hình")}</div>
      <h2>{t("Reading the World map", "Nhận diện trên bản đồ Thế Giới")}</h2>
      <div className="landmark-list">
        {landmarks.map(item => (
          <figure key={item.art} data-art={item.art}>
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/images/formation/${item.art}.webp`} loading="lazy" alt="" width="220" height="220"/>
            </div>
            <figcaption>
              <h3>{t(item.en, item.title)}</h3>
              <p>{t(item.descriptionEn, item.description)}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
