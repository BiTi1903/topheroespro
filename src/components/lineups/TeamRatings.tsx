import { useState, type ReactNode } from "react";
import { Check, Swords, Sprout, Map } from "lucide-react";
import FactionLogo from "@/components/ui/FactionLogo";
import { useLanguage } from "@/context/LanguageContext";
import { METRICS, type Scores } from "@/data/ratings";
import { mapScores, validVote, type CommunityTeam } from "@/data/community";

type Metric = keyof Scores;

function ScoreIcon({ metric }: { metric: Metric }) {
  if (metric === "pvp") return <Swords size={14}/>;
  if (metric === "pve") return <Map size={14}/>;
  if (metric === "beginner") return <Sprout size={14}/>;
  return <FactionLogo faction={metric} size={15}/>;
}

function useLabels() {
  const { t } = useLanguage();
  return {
    pvp: "PvP", pve: "PvE", beginner: t("Beginner", "Tân thủ"),
    league: t("League", "Liên Minh"), nature: t("Nature", "Thiên Nhiên"), horde: t("Horde", "Bộ Tộc"),
  };
}

function RatingGrid({ children }: { children: (key: Metric, label: ReactNode) => ReactNode }) {
  const { t } = useLanguage();
  const labels = useLabels();
  return <>{[false, true].map(opponents => (
    <div key={String(opponents)}>
      <p className="rating-caption">{opponents ? t("Matchups","Đối đầu") : t("Suitability","Mức độ phù hợp")}</p>
      <div className="rating-grid">
        {METRICS.slice(opponents ? 3 : 0, opponents ? 6 : 3).map(metric =>
          children(metric, <span className="metric-label"><ScoreIcon metric={metric}/>{labels[metric]}</span>))}
      </div>
    </div>
  ))}</>;
}

function Bar({ value }: { value?: number }) {
  return <span className="rating-bar"><span style={{ width: (value ?? 0)*10+"%" }}/></span>;
}

export default function TeamRatings({ scores, estimated, post, rate }: {
  scores: Scores;
  estimated: boolean;
  post?: CommunityTeam;
  rate?: (metric: Metric) => void;
}) {
  const { t } = useLanguage();
  const values = post ? post.averages : scores;
  return (
    <section className="team-ratings" aria-labelledby="ratings-title">
      <h3 id="ratings-title" className="font-display text-base font-bold text-ink">
        {post ? t("Community ratings","Điểm cộng đồng") : estimated ? t("Estimated ratings","Điểm ước tính") : t("Suggested ratings","Điểm tham khảo")}
        <span className="text-xs text-ink-soft"> / 10</span>
      </h3>
      <RatingGrid>{(metric, label) => {
        const value = values?.[metric];
        const content = <>{label}<strong>{value ?? "—"}</strong><Bar value={value}/></>;
        const className = "score fr-" + metric;
        return post ? <button type="button" className={className} key={metric} onClick={() => rate?.(metric)}>{content}</button>
          : <div key={metric} className={className}>{content}</div>;
      }}</RatingGrid>
      <p className="rating-note">
        {post ? <>{post.votes} {t("votes · Tap a metric to rate this team.", "lượt chấm · Chạm vào chỉ số để chấm điểm.")}</> :
          estimated ? t("Estimated from heroes and rows shared with presets.", "Ước tính từ các Anh Hùng và hàng trùng với đội mẫu.") :
          t("Higher starter ratings mean easier recruitment. Matchups assume comparable power.", "Điểm tân thủ càng cao càng dễ lập đội. Điểm đối đầu giả định lực chiến tương đương.")}
      </p>
      {post?.legacy && <p className="rating-note">
        {t("Earlier overall rating", "Điểm chung trước đây")} {post.legacy.average}/10 ({post.legacy.votes} {t("votes","lượt")}).
      </p>}
    </section>
  );
}

export function VoteForm({ team, initial, busy, submit }: {
  team: CommunityTeam;
  initial?: Metric;
  busy: boolean;
  submit: (scores: Scores) => void;
}) {
  const { t } = useLanguage();
  const labels = useLabels();
  const [active, setActive] = useState<Metric>(initial ?? "pvp");
  const [fields, setFields] = useState<Record<string,string>>(() =>
    Object.fromEntries(METRICS.map(key => [key, String(team.scores?.[key] ?? "")])));
  const scores = mapScores(key => Number(fields[key].replace(",", ".")));
  const invalid = (key: Metric) => !/^(?:[1-9](?:[.,]\d)?|10(?:[.,]0)?)$/.test(fields[key]);
  const ready = !METRICS.some(invalid) && validVote(scores) && METRICS.some(key => team.scores?.[key] !== scores[key]);

  function choose(value: number) {
    const next = { ...fields, [active]: String(value) };
    setFields(next);
    const index = METRICS.indexOf(active);
    const order = [...METRICS.slice(index+1), ...METRICS.slice(0,index)];
    setActive(order.find(key => !next[key]) ?? active);
  }

  return <form className="vote-form" onSubmit={event => { event.preventDefault(); if (ready) submit(scores); }}>
    <div>
      <p className="font-bold text-gold">{team.title}</p>
      <p className="rating-note">{t("Rate all six metrics from 1 to 10. You may enter one decimal place.", "Chấm đủ 6 chỉ số từ 1 đến 10. Có thể nhập 1 chữ số thập phân.")}</p>
      <RatingGrid>{(key, label) => (
        <label key={key} className={"score fr-" + key} data-active={active === key}>
          {label}
          <input aria-label={labels[key]} inputMode="decimal" value={fields[key]} placeholder="—" maxLength={4}
            aria-invalid={!!fields[key] && invalid(key)} onFocus={e => { setActive(key); e.target.select(); }}
            onChange={e => setFields({ ...fields, [key]: e.target.value })}/>
          <Bar value={invalid(key) ? 0 : scores[key]}/>
        </label>
      )}</RatingGrid>
    </div>
    <div>
      <p className="text-sm font-semibold" aria-live="polite">{t("Quick score", "Chấm nhanh")} · {labels[active]}</p>
      <div className="community-choices" role="group" aria-label={labels[active]}>
        {Array.from({length:10}, (_,i) => <button type="button" key={i} aria-pressed={scores[active] === i+1}
          onClick={() => choose(i+1)}>{i+1}</button>)}
      </div>
    </div>
    <button className="formation-action primary" disabled={busy || !ready}>
      <Check size={16}/>{team.scores ? t("Update score","Cập nhật điểm") : t("Submit score","Gửi điểm")}
    </button>
  </form>;
}
