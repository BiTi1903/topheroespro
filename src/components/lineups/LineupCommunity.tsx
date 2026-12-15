import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, Check, Heart, LogIn, LogOut, Plus, Star, Upload, Users } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { lineupHeroes, lineupFaction, ROWS } from "@/data/lineups";
import { FACTIONS } from "@/data/site";
import HeroStage from "@/components/heroes/HeroStage";
import HeroPicker from "./HeroPicker";
import { rowLabels } from "./FormationCourt";
import { useEffects } from "@/context/EffectsContext";
import MemberDialog, { CommunityDialog } from "./MemberDialog";
import "./community.css";

type Account = { username: string; displayName: string };
type Team = {
  id: string;
  title: string;
  slots: string[];
  author: Account;
  hearts: number;
  liked: boolean;
  score: number | null;
  votes: number;
  average: number | null;
};
type Page = { account: Account | null; teams: Team[]; more: boolean };
type Action = { kind: "build" | "publish" } | { kind: "heart" | "rate"; id: string };

async function request<T>(body?: Record<string, unknown>, params?: Record<string, string>): Promise<T> {
  const endpoint = "/api/lineups" + (params ? "?" + new URLSearchParams(params) : "");
  const response = await fetch(endpoint, body ? {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
  } : { cache: "no-store" });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error);
  return result;
}

function latestTeams(include?: string | null) {
  return request<Page>(undefined, include && /^[a-f0-9]{64}$/.test(include) ? { include } : undefined);
}

function TeamStrip({ slots }: { slots: string[] }) {
  const { t } = useLanguage();
  const heroes = lineupHeroes(slots);
  return (
    <div className="community-strip">
      {ROWS.map((row, i) => <div key={row}>
        <span>{t(row, rowLabels[i])}</span>
        {heroes.slice(i*2, i*2+2).map(hero => (
          <div key={hero.id} title={t(hero.enName,hero.name)} role="img" aria-label={t(hero.enName,hero.name)}>
            <HeroStage variant="portrait" hero={hero}/>
          </div>
        ))}
      </div>)}
    </div>
  );
}

function Feedback({ team, run, busy }: { team: Team; run: (action: Action) => void; busy: boolean }) {
  const { t } = useLanguage();
  return <div className="community-feedback">
    <button disabled={busy} aria-label={team.liked ? t("Unlike","Bỏ tim") : t("Like","Thả tim")}
      aria-pressed={team.liked} onClick={() => run({ kind: "heart", id: team.id })}>
      <Heart size={17} fill={team.liked ? "currentColor" : "none"}/>{team.hearts}
    </button>
    <span aria-live="polite">
      <Star size={15} fill="currentColor"/>
      {team.average === null ? t("Unrated","Chưa có điểm") :
        <>{team.average.toFixed(1)}/10 <small>({team.votes} {t("votes", "lượt")})</small></>}
    </span>
    <button disabled={busy} onClick={() => run({ kind: "rate", id: team.id })}>
      {team.score ? t("Your score", "Bạn chấm") + " " + team.score : t("Rate", "Chấm điểm")}
    </button>
  </div>;
}

export default function LineupCommunity({ slots, postId, onApply, children }: {
  slots: string[];
  postId: string | null;
  onApply: (ids: string[], id?: string) => void;
  children: (title: string | undefined, heading: ReactNode) => ReactNode;
}) {
  const { t } = useLanguage();
  const { reduced } = useEffects();
  const board = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState<Page>({ teams: [], account: null, more: false });
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState("");
  const [offline, setOffline] = useState(false);
  const [auth, setAuth] = useState(false);
  const [intent, setIntent] = useState<Action | null>(null);
  const initialPost = useRef(postId);
  const [choice, setChoice] = useState<number | null>(null);
  const gallery = useRef<HTMLElement>(null);
  const { account, teams, more } = page;
  const active = teams.find(team => team.id === postId && team.slots.join() === slots.join());
  const voting = intent?.kind === "rate" ? teams.find(team => team.id === intent.id) : null;

  const messages: Record<string, string> = {
    invalid: t("Check the information you entered.","Kiểm tra lại thông tin đã nhập."),
    password: t("Use 6–128 characters.","Mật khẩu cần từ 6 đến 128 ký tự."),
    taken: t("Email or username already in use.","Email hoặc tên đăng nhập đã được sử dụng."),
    credentials: t("Incorrect login or password.","Email, tên đăng nhập hoặc mật khẩu không đúng."),
    tooMany: t("Try again in 10 minutes.","Vui lòng thử lại sau 10 phút."),
    duplicate: t("You already posted these six heroes in this order.","Bạn đã đăng đội hình này với cùng vị trí tướng."),
    login: t("Sign in again to continue.","Vui lòng đăng nhập lại để tiếp tục."),
    missing: t("Team unavailable.","Không tìm thấy đội hình."),
    unavailable: t("Cannot connect to the community right now.","Chưa kết nối được với cộng đồng. Vui lòng thử lại."),
  };

  useEffect(() => {
    let live = true;
    latestTeams(initialPost.current).then(data => {
      if (live) setPage(data);
    }).catch(() => {
      if (live) setOffline(true);
    }).finally(() => {
      if (live) setBusy(false);
    });
    return () => { live = false; };
  }, []);

  function close() {
    setIntent(null);
    setAuth(false);
    setError("");
  }

  async function perform(work: () => Promise<void>) {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await work();
    } catch (e) {
      const code = e instanceof Error ? e.message : "";
      if (code === "login") setAuth(true);
      setError(messages[code] ?? messages.unavailable);
    } finally {
      setBusy(false);
    }
  }

  async function loadMore() {
    const last = teams.at(-1);
    const data = last ? await request<Page>(undefined, { after: last.id }) : await latestTeams(postId);
    setOffline(false);
    const ids = new Set(data.teams.map(team => team.id));
    setPage({ ...data, teams: [...teams.filter(team => !ids.has(team.id)), ...data.teams] });
  }

  async function feedback(action: Action, current: Team[], score?: number, afterLogin = false) {
    if (!("id" in action)) return;
    const target = current.find(team => team.id === action.id);
    if (!target) throw new Error("missing");
    const updated = await request<Team>({ action: action.kind, id: action.id, liked: afterLogin || !target.liked, score });
    setPage(data => ({ ...data, teams: data.teams.map(item => item.id === updated.id ? updated : item) }));
    close();
  }

  function run(action: Action) {
    setError("");
    setIntent(action);
    if (!account) {
      setAuth(true);
    } else if (action.kind === "heart") {
      perform(() => feedback(action, teams));
    } else if (action.kind === "rate") {
      setChoice(teams.find(team => team.id === action.id)?.score ?? null);
    }
  }

  async function changeSession(data: Record<string, string>) {
    const member = await request<Account>(data);
    setAuth(false);
    setPage({ teams: [], more: false, account: data.action === "logout" ? null : member });
    const include = intent && "id" in intent ? intent.id : postId;
    const result = await latestTeams(include).catch(error => {
      setOffline(true);
      throw error;
    });
    setOffline(false);
    setPage(result);
    if (intent?.kind === "heart") await feedback(intent, result.teams, undefined, true);
    if (intent?.kind === "rate") setChoice(result.teams.find(team => team.id === intent.id)?.score ?? null);
  }

  function showBoard(ids: string[], id = "") {
    close();
    onApply(ids, id);
    requestAnimationFrame(() => {
      board.current?.focus({ preventScroll: true });
      board.current?.scrollIntoView({ block: "start", behavior: reduced ? "instant" : "smooth" });
    });
  }

  async function publish(title: string) {
    const item = await request<Team>({ action: "publish", title, slots });
    setPage(data => ({ ...data, teams: [item, ...data.teams] }));
    onApply(slots, item.id);
    close();
    requestAnimationFrame(() => gallery.current?.scrollIntoView({ block: "start" }));
  }

  return <>
    <div className="community-toolbar">
      <button className="formation-action" disabled={busy} onClick={() => run({ kind: "build" })}>
        <Plus size={17}/>{t("New team", "Tự xếp đội")}
      </button>
      <button className="formation-action primary" disabled={busy} onClick={() => run({ kind: "publish" })}>
        <Upload size={17}/>{t("Post lineup", "Tải lên đội hình")}
      </button>
      <a href="#cong-dong"><Users size={17}/>{t("Community", "Cộng đồng")}</a>
      {account ? <div className="member-session">
        <span title={"@" + account.username}>{account.displayName}</span>
        <button aria-label={t("Sign out","Đăng xuất")} title={t("Sign out","Đăng xuất")}
          disabled={busy} onClick={() => perform(() => changeSession({ action: "logout" }))}><LogOut size={18}/></button>
      </div> : <button disabled={busy} onClick={() => { close(); setAuth(true); }}>
        <LogIn size={17}/>{t("Sign in","Đăng nhập")}
      </button>}
    </div>
    {children(active?.title,
      <div ref={board} className="board-anchor" tabIndex={-1} aria-label={active?.title ?? t("Your formation","Đội hình của bạn")}>
        {active && <div className="community-active">
          <div>
            <strong>{active.title}</strong>
            <p>{active.author.displayName} · @{active.author.username}</p>
          </div>
          <Feedback team={active} busy={busy} run={run}/>
        </div>}
      </div>
    )}
    <section id="cong-dong" ref={gallery} className="community-gallery">
      <h2 className="font-display">{t("Community lineups", "Đội hình cộng đồng")}</h2>
      {offline ? <div className="community-empty">
        <p>{messages.unavailable}</p>
        <button className="formation-action" disabled={busy} onClick={() => perform(loadMore)}>{t("Retry", "Thử lại")}</button>
      </div> : teams.length === 0 ? <div className="community-empty">
        {busy ? t("Loading…","Đang tải…") : <>
          <p>{t("Be the first to share a lineup.", "Hãy là người đầu tiên chia sẻ đội hình.")}</p>
          <button className="formation-action" onClick={() => run({ kind: "publish" })}>
            <Upload size={16}/>{t("Post lineup","Tải lên đội hình")}
          </button>
        </>}
      </div> : <div className="community-grid">
        {teams.map(team => {
          const faction = FACTIONS.find(f => f.id === lineupFaction(lineupHeroes(team.slots)));
          return <article key={team.id}>
            <button className="community-open" onClick={() => showBoard(team.slots, team.id)} aria-current={team === active}
              aria-label={t("View team", "Xem đội hình") + " " + team.title}>
              <span className="community-byline">
                <span>{team.author.displayName} · @{team.author.username}</span>
                <span>{faction ? t(faction.nameEn, faction.nameVi) : t("Mixed","Hỗn hợp")}</span>
              </span>
              <strong>{team.title} <ArrowUpRight size={18}/></strong>
              <TeamStrip slots={team.slots}/>
            </button>
            <Feedback team={team} busy={busy} run={run}/>
          </article>;
        })}
      </div>}
      {more && <button className="formation-action mx-auto mt-5" disabled={busy} onClick={() => perform(loadMore)}>
        {t("Load more", "Xem thêm")}
      </button>}
    </section>
    {auth ? <MemberDialog submit={data => perform(() => changeSession(data))} busy={busy} error={error} close={close}
      reason={intent ? t("Sign in to continue.", "Đăng nhập để tiếp tục.") : ""}/>
    : intent?.kind === "build" ? <HeroPicker build={ids => showBoard(ids)} dismiss={close}/>
    : intent?.kind === "publish" ? <CommunityDialog title={t("Post lineup","Tải lên đội hình")} close={close} busy={busy} error={error}>
      <TeamStrip slots={slots}/>
      <form onSubmit={e => {
        e.preventDefault();
        const title = String(new FormData(e.currentTarget).get("title"));
        perform(() => publish(title));
      }}>
        <label>{t("Team name","Tên đội hình")}<input name="title" required maxLength={60} autoFocus/></label>
        <button className="formation-action primary" disabled={busy}><Upload size={16}/>{t("Publish","Đăng đội hình")}</button>
      </form>
    </CommunityDialog>
    : voting && intent ? <CommunityDialog title={t("Rate lineup","Chấm điểm đội hình")} close={close} busy={busy} error={error}>
      <p className="mt-3 font-bold text-gold">{voting.title}</p>
      <TeamStrip slots={voting.slots}/>
      <div className="community-choices" role="group" aria-label={t("Score out of 10","Điểm trên 10")}>
        {Array.from({ length: 10 }, (_, i) => <button key={i} aria-pressed={choice === i+1}
          onClick={() => setChoice(i+1)}>{i+1}</button>)}
      </div>
      <p className="mb-4 text-sm text-ink-soft">
        {t("Each account has one score. You can change it at any time.","Điểm chung là trung bình của tất cả người chấm. Bạn có thể sửa điểm của mình.")}
      </p>
      <button className="formation-action primary w-full" disabled={busy || choice === null || voting.score === choice}
        onClick={() => perform(() => feedback(intent, teams, choice ?? undefined))}>
        <Check size={16}/>{voting.score ? t("Update score","Cập nhật điểm") : t("Submit score","Gửi điểm")}
      </button>
    </CommunityDialog>
    : error && <button role="alert" className="community-error" onClick={close}>{error}</button>}
  </>;
}
