import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { Trophy, ArrowUpRight, Ellipsis, Heart, LogIn, LogOut, Plus, Star, Upload, Users } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { lineupHeroes, lineupFaction, ROWS } from "@/data/lineups";
import { FACTIONS } from "@/data/site";
import HeroStage from "@/components/heroes/HeroStage";
import HeroPicker from "./HeroPicker";
import { rowLabels } from "./FormationCourt";
import { useEffects } from "@/context/EffectsContext";
import MemberDialog, { CommunityDialog } from "./MemberDialog";
import { VoteForm } from "./TeamRatings";
import { MAX_LINEUPS, type CommunityAccount as Account, type CommunityTeam as Team } from "@/data/community";
import { encodeSkins, type LineupSkins } from "@/data/lineupSkins";
import type { Scores } from "@/data/ratings";
import "./community.css";

type Page = { account: Account | null; teams: Team[]; more: boolean };
type Action = { kind: "build" | "publish" } | { kind: "heart" | "rate"; id: string; metric?: keyof Scores };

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

function TeamStrip({ slots, skins }: { slots: string[]; skins: LineupSkins }) {
  const { t } = useLanguage();
  const heroes = lineupHeroes(slots);
  return (
    <div className="community-strip">
      {ROWS.map((row, i) => <div key={row}>
        <span>{t(row, rowLabels[i])}</span>
        {heroes.slice(i*2, i*2+2).map(hero => (
          <div key={hero.id} title={t(hero.enName,hero.name)} role="img" aria-label={t(hero.enName,hero.name)}>
            <HeroStage variant="portrait" hero={hero} skinId={skins[hero.id]}/>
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
        <>{team.average.toFixed(1)}/10 <small>({team.votes} người)</small></>}
    </span>
    {team.own ? <span className="community-own">{t("Your lineup", "Đội của bạn")}</span> :
      <button disabled={busy} onClick={() => run({ kind: "rate", id: team.id })}>
        {team.scores ? t("Edit rating", "Sửa điểm") : t("Rate", "Chấm điểm")}
      </button>}
  </div>;
}

export default function LineupCommunity({ slots, skins, postId, onApply, children }: {
  slots: string[];
  skins: LineupSkins;
  postId: string | null;
  onApply: (ids: string[], skins: LineupSkins, id?: string) => void;
  children: (post: Team | undefined, heading: ReactNode, rate: (metric: keyof Scores) => void) => ReactNode;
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
  const gallery = useRef<HTMLElement>(null);
  const moreMenu = useRef<HTMLDetailsElement>(null);
  const { account, teams, more } = page;
  const active = teams.find(team => team.id === postId && team.slots.join() === slots.join() &&
    encodeSkins(slots, team.skins) === encodeSkins(slots, skins));
  const voting = intent?.kind === "rate" ? teams.find(team => team.id === intent.id) : null;

  const messages: Record<string, string> = {
    invalid: t("Check the information you entered.","Kiểm tra lại thông tin đã nhập."),
    password: t("Use 6–128 characters.","Mật khẩu cần từ 6 đến 128 ký tự."),
    taken: t("Email or username already in use.","Email hoặc tên đăng nhập đã được sử dụng."),
    credentials: t("Incorrect login or password.","Email, tên đăng nhập hoặc mật khẩu không đúng."),
    tooMany: t("Try again in 10 minutes.","Vui lòng thử lại sau 10 phút."),
    duplicate: t("You already posted these six heroes in this order.","Bạn đã đăng đội hình này với cùng vị trí Anh Hùng."),
    limit: t("You have published all 3 lineups.", "Bạn đã đăng đủ 3 đội hình."),
    login: t("Sign in again to continue.","Vui lòng đăng nhập lại để tiếp tục."),
    missing: t("Team unavailable.","Không tìm thấy đội hình."),
    own: t("You cannot rate your own lineup.","Bạn không thể tự chấm đội hình của mình."),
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

  useEffect(() => {
    function dismiss(event: PointerEvent) {
      if (!moreMenu.current?.contains(event.target as Node)) moreMenu.current?.removeAttribute("open");
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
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

  async function feedback(action: Action, current: Team[], scores?: Scores, afterLogin = false) {
    if (!("id" in action)) return;
    const target = current.find(team => team.id === action.id);
    if (!target) throw new Error("missing");
    const updated = await request<Team>({ action: action.kind, id: action.id, liked: afterLogin || !target.liked, scores });
    setPage(data => ({ ...data, teams: data.teams.map(item => item.id === updated.id ? updated : item) }));
    close();
  }

  function run(action: Action) {
    setError("");
    setIntent(action);
    // Building, swapping heroes, skins and sharing links never need an account.
    if (action.kind === "build") return;
    if (!account) {
      setAuth(true);
    } else if (action.kind === "heart") {
      perform(() => feedback(action, teams));
    }
  }

  async function changeSession(data: Record<string, string>) {
    await request(data);
    setAuth(false);
    setPage({ teams: [], more: false, account: null });
    const include = intent && "id" in intent ? intent.id : postId;
    const result = await latestTeams(include).catch(error => {
      setOffline(true);
      throw error;
    });
    setOffline(false);
    setPage(result);
    if (intent?.kind === "heart") await feedback(intent, result.teams, undefined, true);
  }

  function showBoard(ids: string[], chosenSkins: LineupSkins, id = "") {
    close();
    onApply(ids, chosenSkins, id);
    requestAnimationFrame(() => {
      board.current?.focus({ preventScroll: true });
      board.current?.scrollIntoView({ block: "start", behavior: reduced ? "instant" : "smooth" });
    });
  }

  async function publish(title: string) {
    const result = await request<{team: Team; published: number}>({ action: "publish", title, slots, skins });
    setPage(data => ({
      ...data,
      account: data.account && { ...data.account, published: result.published },
      teams: [result.team, ...data.teams],
    }));
    onApply(slots, skins, result.team.id);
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
      {account && <span className="member-session">
        <span>{account.displayName}</span>
        <small title={t("Published teams","Đội đã đăng")}>{account.published}/{MAX_LINEUPS}</small>
      </span>}
      <details className="community-more" ref={moreMenu}>
        <summary aria-label={t("More actions","Thao tác khác")}><Ellipsis size={19}/><span>{t("More","Thêm")}</span></summary>
        <div onClick={() => moreMenu.current?.removeAttribute("open")}>
          <a href="#cong-dong"><Users size={17}/>{t("Community lineups", "Đội hình cộng đồng")}</a>
          <Link href="/bang-xep-hang?muc=doi-hinh"><Trophy size={17}/>BXH Đội Hình</Link>
          {account ? <button disabled={busy} onClick={() => perform(() => changeSession({ action: "logout" }))}>
            <LogOut size={17}/>{t("Sign out","Đăng xuất")}
          </button> : <button disabled={busy} onClick={() => { close(); setAuth(true); }}>
            <LogIn size={17}/>{t("Sign in","Đăng nhập")}
          </button>}
        </div>
      </details>
    </div>
    {children(active,
      <div ref={board} className="board-anchor" tabIndex={-1} role="region" aria-label={active?.title ?? t("Your formation","Đội hình của bạn")}>
        {active && <div className="community-active">
          <div>
            <strong>{active.title}</strong>
            <p>{active.author.displayName}</p>
          </div>
          <Feedback team={active} busy={busy} run={run}/>
        </div>}
      </div>,
      metric => { if (active && !active.own && !busy) run({ kind: "rate", id: active.id, metric }); }
    )}
    <section id="cong-dong" ref={gallery} className="community-gallery">
      <h2 className="font-display">{t("Community lineups", "Đội hình cộng đồng")}</h2>
      {offline ? <div className="community-empty">
        <p>{messages.unavailable}</p>
        <button className="formation-action" disabled={busy} onClick={() => perform(loadMore)}>{t("Retry", "Thử lại")}</button>
      </div> : teams.length === 0 && busy ? <div className="community-grid" role="status" aria-label={t("Loading…","Đang tải…")}>
        {[0,1,2].map(i => <article key={i} className="skeleton community-skeleton"/>)}
      </div> : teams.length === 0 ? <div className="community-empty">
        {<>
          <p>{t("Be the first to share a lineup.", "Hãy là người đầu tiên chia sẻ đội hình.")}</p>
          <button className="formation-action" onClick={() => run({ kind: "publish" })}>
            <Upload size={16}/>{t("Post lineup","Tải lên đội hình")}
          </button>
        </>}
      </div> : <div className="community-grid">
        {teams.map(team => {
          const faction = FACTIONS.find(f => f.id === lineupFaction(lineupHeroes(team.slots)));
          return <article key={team.id}>
            <button className="community-open" onClick={() => showBoard(team.slots, team.skins, team.id)} aria-current={team === active}
              aria-label={t("View team", "Xem đội hình") + " " + team.title}>
              <span className="community-byline">
                <span>{team.author.displayName}</span>
                <span>{faction ? t(faction.nameEn, faction.nameVi) : t("Mixed","Hỗn hợp")}</span>
              </span>
              <strong>{team.title} <ArrowUpRight size={18}/></strong>
              <TeamStrip slots={team.slots} skins={team.skins}/>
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
    : intent?.kind === "build" ? <HeroPicker build={showBoard} dismiss={close}/>
    : intent?.kind === "publish" ? <CommunityDialog title={t("Post lineup","Tải lên đội hình")} close={close} busy={busy} error={error}>
      <TeamStrip slots={slots} skins={skins}/>
      {account && account.published >= MAX_LINEUPS ? <p className="mt-4 text-gold">{messages.limit}</p> : <>
      <p className="rating-note">{t("Published teams","Đội đã đăng")} · {account?.published ?? 0}/{MAX_LINEUPS}</p>
      <form onSubmit={e => {
        e.preventDefault();
        const title = String(new FormData(e.currentTarget).get("title"));
        perform(() => publish(title));
      }}>
        <label>{t("Team name","Tên đội hình")}<input name="title" required maxLength={60} autoFocus/></label>
        <button className="formation-action primary" disabled={busy}><Upload size={16}/>{t("Publish","Đăng đội hình")}</button>
      </form></>}
    </CommunityDialog>
    : voting && intent?.kind === "rate" ? <CommunityDialog title={t("Rate lineup","Chấm điểm đội hình")} close={close} busy={busy} error={error}>
      <VoteForm team={voting} initial={intent.metric} busy={busy} submit={scores => perform(() => feedback(intent, teams, scores))}/>
    </CommunityDialog>
    : error && <button role="alert" className="community-error" onClick={close}>{error}</button>}
  </>;
}
