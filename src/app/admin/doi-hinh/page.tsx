"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { onIdTokenChanged } from "firebase/auth";
import { ArrowLeft, ArrowUpRight, Check, RotateCcw, Save, Trophy } from "lucide-react";
import { auth } from "@/firebase";
import { heroThumb } from "@/data/heroes";
import { LINEUPS, lineupHeroes, teamSlots, type Lineup } from "@/data/lineups";
import { DEFAULT_RATINGS, METRICS, equalScores, validScores, type Scores } from "@/data/ratings";
import { useLineupRatings } from "@/components/lineups/useLineupRatings";
import LoginForm from "../components/LoginForm";
import { canEditRatings, RatingsConflict, saveRatings } from "./saveRatings";
import "./ratings.css";

const factions = { league: "Liên Minh", nature: "Thiên Nhiên", horde: "Bộ Tộc", mixed: "Kết hợp" };
const labels = { pvp: "PvP", pve: "PvE", beginner: "Tân thủ", league: "Liên Minh", nature: "Thiên Nhiên", horde: "Bộ Tộc" };
type Fields = Record<keyof Scores, string>;
type Draft = { original: Scores; fields: Fields };

function toFields(scores: Scores) {
  return Object.fromEntries(METRICS.map(key => [key, String(scores[key])])) as Fields;
}

function parseScore(field: string) {
  const text = field.trim().replace(",", ".");
  if (!/^\d{1,2}(\.\d)?$/.test(text) || Number(text) > 10) return null;
  return Number(text);
}

function parseFields(fields: Fields) {
  const scores = Object.fromEntries(METRICS.map(key => [key, parseScore(fields[key])]));
  return validScores(scores) ? scores : null;
}

function RatingsEditor() {
  const { ratings, status, retry } = useLineupRatings();
  const [team, setTeam] = useState(LINEUPS[0]);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const published = ratings[team.id];
  const defaults = DEFAULT_RATINGS[team.id];
  const fields = draft?.fields ?? toFields(published);
  const values = parseFields(fields);
  const dirty = !!draft && (!values || !equalScores(published, values));
  const stale = !!draft && !equalScores(draft.original, published) && dirty;
  const ready = status === "ready" && !saving;

  function clear() {
    setDraft(null);
    setError("");
    setNotice("");
  }

  function select(next: Lineup) {
    if (next === team || saving) return;
    if (dirty && !confirm("Bỏ thay đổi chưa lưu của đội hiện tại?")) return;
    clear();
    setTeam(next);
  }

  function change(next: Fields) {
    setDraft({ original: draft?.original ?? published, fields: next });
    setNotice("");
    setError("");
  }

  async function save(event: FormEvent) {
    event.preventDefault();
    if (!ready || !draft || !values || !dirty || stale) return;
    setSaving(true);
    setError("");
    try {
      await saveRatings(team.id, draft.original, values);
      setDraft(null);
      setNotice(equalScores(values, defaults) ? "Đã khôi phục điểm mặc định." : "Đã cập nhật điểm trên trang Lập đội.");
    } catch (e) {
      if (e instanceof RatingsConflict) {
        setError("Điểm đã thay đổi. Hãy tải lại điểm trước khi sửa tiếp.");
      } else if (e instanceof Error && "code" in e && e.code === "permission-denied") {
        setError("Tài khoản này không có quyền cập nhật điểm.");
      } else {
        setError("Chưa lưu được điểm. Hãy kiểm tra kết nối và thử lại.");
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="ratings-admin">
      <Link href="/admin" className="inline-flex items-center gap-2 py-2 text-sm text-gold">
        <ArrowLeft size={16}/> Quản trị
      </Link>
      <h1 className="mt-2 font-display text-3xl font-bold text-ink">Điểm đội hình</h1>
      <p className="mt-2 text-sm leading-6 text-ink-soft">
        Chọn một trong {LINEUPS.length} đội mẫu. Điểm đã lưu áp dụng cho tất cả người xem và dùng để ước tính điểm đội tùy chỉnh.
      </p>
      <div className="ratings-layout">
        <nav aria-label="Đội hình mẫu" className="rating-teams">
          {Object.entries(factions).map(([id, name]) => (
            <div key={id}>
              <h2>{name}</h2>
              {LINEUPS.filter(item => item.faction === id).map(item => (
                <button key={item.id} type="button" disabled={saving} aria-pressed={team === item} onClick={() => select(item)}>
                  {item.name}{team === item && <Check size={16}/>}
                </button>
              ))}
            </div>
          ))}
        </nav>
        <select className="rating-select" aria-label="Chọn đội hình" value={team.id} disabled={saving}
          onChange={e => select(LINEUPS.find(item => item.id === e.target.value)!)}>
          {Object.entries(factions).map(([id,name]) => (
            <optgroup label={name} key={id}>
              {LINEUPS.filter(item => item.faction === id).map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
            </optgroup>
          ))}
        </select>
        <form onSubmit={save} className="rating-form">
          <header className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="eyebrow">{factions[team.faction]} · {team.stage}</div>
              <h2 className="mt-2 font-display text-2xl font-bold text-ink">{team.name}</h2>
            </div>
            <Link href={`/doi-hinh?team=${team.id}`} target="_blank" rel="noopener" className="inline-flex items-center gap-1 text-sm font-semibold text-gold">
              Xem đội <ArrowUpRight size={15}/>
            </Link>
          </header>
          <div className="rating-heroes">
            {lineupHeroes(teamSlots(team)).map(hero => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={hero.id} src={heroThumb(hero)} width={60} height={60} alt={hero.name} title={hero.name}/>
            ))}
          </div>
          {status !== "ready" && <p className="mb-3 text-sm text-amber-200" role="status">
            {status === "loading" ? "Đang tải điểm đã lưu…" : <>Chưa kết nối được với kho điểm. <button type="button" onClick={retry} className="underline">Thử lại</button></>}
          </p>}
          {([false, true] as const).map(opponents => (
            <fieldset key={String(opponents)} disabled={!ready}>
              <legend>{opponents ? "Đối đầu" : "Mức độ phù hợp"}</legend>
              <div className="rating-inputs">
                {(opponents ? METRICS.slice(3) : METRICS.slice(0, 3)).map(metric => (
                  <div key={metric}>
                    <label htmlFor={metric}>{labels[metric]}</label>
                    <div className="rating-value">
                      <input id={metric} type="text" inputMode="decimal" value={fields[metric]}
                        aria-invalid={parseScore(fields[metric]) === null}
                        onChange={e => change({ ...fields, [metric]: e.target.value })}/>
                      <span>/ 10</span>
                    </div>
                    <input type="range" min={0} max={10} step={0.1} aria-label={`Điều chỉnh ${labels[metric]}`}
                      value={parseScore(fields[metric]) ?? published[metric]} onChange={e => change({ ...fields, [metric]: e.target.value })}/>
                    <small>Mặc định {defaults[metric]}</small>
                  </div>
                ))}
              </div>
            </fieldset>
          ))}
          <div className="rating-status" role="status">
            {!values ? "Nhập điểm từ 0 đến 10, tối đa một chữ số thập phân." :
              stale ? "Điểm vừa được sửa ở nơi khác. Bấm Hủy để xem điểm mới." :
              error || notice || (dirty ? "Có thay đổi chưa lưu." : "")}
          </div>
          <div className="rating-actions">
            <button type="button" disabled={!ready || stale || (!!values && equalScores(values, defaults))}
              onClick={() => change(toFields(defaults))}><RotateCcw size={15}/> Khôi phục mặc định</button>
            <button type="button" disabled={saving || !draft} onClick={clear}>Hủy</button>
            <button type="submit" disabled={!ready || !dirty || !values || stale}>
              <Save size={16}/> {saving ? "Đang lưu…" : "Lưu điểm"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AdminRatingsPage() {
  const [session, setSession] = useState<"loading" | "login" | "denied" | { uid: string }>("loading");

  useEffect(() => onIdTokenChanged(auth, async user => {
    if (!user || user.isAnonymous) {
      setSession("login");
      return;
    }
    const allowed = await canEditRatings(user).catch(() => false);
    if (auth.currentUser === user) setSession(allowed ? { uid: user.uid } : "denied");
  }), []);

  if (session === "loading") return <div className="flex min-h-screen items-center justify-center gap-2" role="status"><Trophy size={18}/> Đang tải…</div>;
  if (session === "login") return <LoginForm/>;
  if (session === "denied") return (
    <div className="ratings-admin text-center">
      <p role="alert">Tài khoản này không có quyền cập nhật điểm.</p>
      <button type="button" className="btn-white mt-4" onClick={() => auth.signOut()}>Đổi tài khoản</button>
    </div>
  );
  return <RatingsEditor key={session.uid}/>;
}
