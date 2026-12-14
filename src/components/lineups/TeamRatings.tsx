import { useEffect, useState } from "react";
import { PencilLine, RotateCcw, Swords, Sprout, Map } from "lucide-react";
import FactionLogo from "@/components/ui/FactionLogo";
import { useLanguage } from "@/context/LanguageContext";
import { METRICS, validScores, type Scores } from "@/data/ratings";

function ScoreIcon({ metric }: { metric: keyof Scores }) {
  if (metric === "pvp") return <Swords size={14}/>;
  if (metric === "pve") return <Map size={14}/>;
  if (metric === "beginner") return <Sprout size={14}/>;
  return <FactionLogo faction={metric} size={15}/>;
}

export default function TeamRatings({ storageKey, defaults, estimated }: {
  storageKey: string;
  defaults: Scores;
  estimated: boolean;
}) {
  const { t } = useLanguage();
  const [saved, setSaved] = useState<Scores | null>(null);
  const [draft, setDraft] = useState<Scores | null>(null);
  const [error, setError] = useState(false);
  const key = "th_lineup_scores_v1:" + storageKey;
  const labels = {
    pvp: "PvP", pve: "PvE", beginner: t("Beginner", "Tân thủ"),
    league: t("League", "Liên Minh"), nature: t("Nature", "Thiên Nhiên"), horde: t("Horde", "Bộ Tộc"),
  };

  useEffect(() => {
    try {
      const data: unknown = JSON.parse(localStorage.getItem(key) ?? "null");
      if (validScores(data)) setSaved(data);
    } catch {
      // The reference scores remain available if storage is disabled.
    }
  }, [key]);

  function save(next: Scores | null) {
    try {
      if (next) localStorage.setItem(key, JSON.stringify(next));
      else localStorage.removeItem(key);
      setSaved(next);
      setDraft(null);
      setError(false);
    } catch {
      setError(true);
    }
  }

  const scores = draft ?? saved ?? defaults;
  return (
    <section className="team-ratings" aria-labelledby="ratings-title">
      <div className="flex items-center justify-between gap-2">
        <h3 id="ratings-title" className="font-display text-base font-bold text-ink">
          {saved ? t("Your ratings","Điểm của bạn") : estimated ? t("Estimated ratings","Điểm ước tính") : t("Suggested ratings","Điểm tham khảo")}
          <span className="text-xs text-ink-soft"> / 10</span>
        </h3>
        {!draft && <button className="rating-edit" onClick={() => setDraft(scores)}>
          <PencilLine size={13}/> {t("Edit", "Sửa điểm")}
        </button>}
      </div>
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
                  {draft ? (
                    <input type="range" aria-label={label} min={0} max={10} step={0.1} value={value}
                      onChange={e => setDraft({ ...draft, [metric]: e.target.valueAsNumber })}/>
                  ) : <div className="rating-bar"><span style={{ width: value*10+"%" }}/></div>}
                </div>
              );
            })}
          </div>
        </div>
      ))}
      {draft ? <>
        <p className="rating-note">{t("Your edits are saved in this browser only.","Điểm bạn sửa chỉ lưu trên trình duyệt này.")}</p>
        <div className="flex flex-wrap items-center justify-end gap-2 text-xs font-bold">
          <button className="mr-auto flex items-center gap-1 py-3 text-ink-soft" onClick={() => setDraft(defaults)}><RotateCcw size={13}/>{t("Defaults","Mặc định")}</button>
          <button className="px-1 py-3" onClick={() => { setDraft(null); setError(false); }}>{t("Cancel","Hủy")}</button>
          <button className="rounded-lg bg-gold px-3 py-2.5 text-night" onClick={() => save(METRICS.every(m => draft[m] === defaults[m]) ? null : draft)}>{t("Save","Lưu điểm")}</button>
        </div>
        {error && <p role="alert" className="text-xs text-red-200">{t("Storage unavailable.","Trình duyệt đang chặn lưu điểm.")}</p>}
      </> : (
        <p className="rating-note">
          {saved ? t("Saved in this browser.", "Đã lưu trên trình duyệt này.") :
            estimated ? t("Estimated from heroes and rows shared with presets.", "Ước tính từ các tướng và hàng trùng với đội mẫu.") :
              t("Higher starter ratings mean easier recruitment. Matchups assume comparable power.", "Điểm tân thủ càng cao càng dễ lập đội. Điểm đối đầu giả định lực chiến tương đương.")}
        </p>
      )}
    </section>
  );
}
