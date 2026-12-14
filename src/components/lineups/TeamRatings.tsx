import { Swords, Sprout, Map } from "lucide-react";
import FactionLogo from "@/components/ui/FactionLogo";
import { useLanguage } from "@/context/LanguageContext";
import { METRICS, type Scores } from "@/data/ratings";

function ScoreIcon({ metric }: { metric: keyof Scores }) {
  if (metric === "pvp") return <Swords size={14}/>;
  if (metric === "pve") return <Map size={14}/>;
  if (metric === "beginner") return <Sprout size={14}/>;
  return <FactionLogo faction={metric} size={15}/>;
}

export default function TeamRatings({ scores, estimated }: { scores: Scores; estimated: boolean }) {
  const { t } = useLanguage();
  const labels = {
    pvp: "PvP", pve: "PvE", beginner: t("Beginner", "Tân thủ"),
    league: t("League", "Liên Minh"), nature: t("Nature", "Thiên Nhiên"), horde: t("Horde", "Bộ Tộc"),
  };

  return (
    <section className="team-ratings" aria-labelledby="ratings-title">
      <h3 id="ratings-title" className="font-display text-base font-bold text-ink">
        {estimated ? t("Estimated ratings","Điểm ước tính") : t("Suggested ratings","Điểm tham khảo")}
        <span className="text-xs text-ink-soft"> / 10</span>
      </h3>
      {([false, true] as const).map(opponents => (
        <div key={String(opponents)}>
          <p className="rating-caption">{opponents ? t("Matchups","Đối đầu") : t("Suitability","Mức độ phù hợp")}</p>
          <div className="rating-grid">
            {METRICS.slice(opponents ? 3 : 0, opponents ? 6 : 3).map(metric => {
              const label = labels[metric];
              const value = scores[metric];
              return (
                <div key={metric} className={`score fr-${metric}`}>
                  <div><ScoreIcon metric={metric}/>{label}</div>
                  <strong>{value}</strong>
                  <div className="rating-bar"><span style={{ width: value*10+"%" }}/></div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
      <p className="rating-note">
        {estimated ? t("Estimated from heroes and rows shared with presets.", "Ước tính từ các tướng và hàng trùng với đội mẫu.") :
          t("Higher starter ratings mean easier recruitment. Matchups assume comparable power.", "Điểm tân thủ càng cao càng dễ lập đội. Điểm đối đầu giả định lực chiến tương đương.")}
      </p>
    </section>
  );
}
