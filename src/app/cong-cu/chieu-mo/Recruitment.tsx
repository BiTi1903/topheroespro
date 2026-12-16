"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  ArrowLeft,
  BookOpen,
  Check,
  ChevronRight,
  CircleHelp,
  Flame,
  History,
  Leaf,
  LockKeyhole,
  RotateCcw,
  Shield,
  Ticket,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useEffects } from "@/context/EffectsContext";
import { groups, rate, recruit, type Reward } from "./pool";
import Hall from "./Hall";
import "./recruit.css";

const badges = { nature: Leaf, league: Shield, horde: Flame };
const rewards = groups.flatMap((group) => group.rewards);
const visitors = ["tham-phan", "phap-su-lua", "chiem-tinh"];
const initial = { free: 3, tickets: 1524, history: [] as number[] };
const storageKey = "th_recruitment_20_v1";

function load() {
  try {
    const saved: typeof initial = JSON.parse(localStorage.getItem(storageKey) ?? "null");
    if (
      saved &&
      Number.isInteger(saved.free) &&
      saved.free >= 0 &&
      saved.free <= 3 &&
      Number.isInteger(saved.tickets) &&
      saved.tickets >= 0 &&
      saved.tickets <= initial.tickets &&
      Array.isArray(saved.history) &&
      saved.history.length === initial.tickets + 3 - saved.free - saved.tickets &&
      saved.history.every((i) => Number.isInteger(i) && rewards[i] && !rewards[i].locked)
    )
      return saved;
  } catch {
    /* Sessions with storage disabled can still play. */
  }
  return initial;
}

function Portrait({ reward }: { reward: Reward }) {
  const { image, crop, faction } = reward;
  const Badge = faction && badges[faction];
  let style: CSSProperties;
  if (typeof image === "number") {
    style = {
      backgroundImage: "url(/images/recruit/portraits.webp)",
      backgroundSize: "400% 400%",
      backgroundPosition: ((image % 4) * 100) / 3 + "% " + (Math.floor(image / 4) * 100) / 3 + "%",
    };
  } else if (crop) {
    const [x, y, size] = crop;
    const src =
      image === "giao-quan-kiem-thuat"
        ? "/images/hero-skins/giao-quan-kiem-thuat-thuc-tinh-512.webp"
        : "/images/home/heroes/" + image + ".webp";
    style = {
      backgroundImage: "url(" + src + ")",
      backgroundSize: 16000 / size + "%",
      backgroundPosition:
        ((x - size / 2) * 100) / (160 - size) + "% " + ((y - size / 2) * 100) / (160 - size) + "%",
    };
  } else {
    style = {
      backgroundImage: "url(" + image + ")",
      backgroundSize: image.endsWith(".svg") ? "86%" : "111%",
      backgroundPosition: "center",
    };
  }
  return (
    <span className="recruit-portrait" data-item={reward.weight} aria-hidden>
      <span className="recruit-art" style={style} />
      {Badge && <Badge className={"recruit-crest " + faction} fill="currentColor" strokeWidth={2} />}
    </span>
  );
}

function Rates() {
  const { t, lang } = useLanguage();
  return (
    <div
      className="recruit-rates"
      tabIndex={0}
      role="region"
      aria-label={t("Recruitment odds", "Tỷ lệ chiêu mộ")}
    >
      {groups.map((group) => (
        <section key={group.tier} data-tier={group.tier}>
          <h3>
            {group[lang]} <span>{(group.weight / 10).toFixed(1)}%</span>
          </h3>
          <ul className="recruit-cards">
            {group.rewards.map((reward) => (
              <li key={reward.vi} className={reward.locked ? "is-locked" : ""}>
                <strong>{reward[lang]}</strong>
                <Portrait reward={reward} />
                <b>
                  {reward.locked ? (
                    <>
                      <LockKeyhole size={12} />
                      {t("Locked", "Cần kích hoạt")}
                    </>
                  ) : (
                    rate(group, reward)
                  )}
                </b>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p>
        {t(
          "The group odds are shared equally by unlocked heroes. Individual percentages are rounded to two decimals.",
          "Mỗi nhóm chia đều tỷ lệ cho các Anh Hùng đã mở. Tỷ lệ từng Anh Hùng được làm tròn đến hai chữ số thập phân.",
        )}
      </p>
    </div>
  );
}

function Modal({
  title,
  close,
  children,
  kind,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
  kind: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { t } = useLanguage();
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      className={"recruit-dialog " + kind}
      ref={dialog}
      aria-label={title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="scroll-case">
        <h2>
          {title}
          <button type="button" aria-label={t("Close", "Đóng")} onClick={close}>
            <X size={21} />
          </button>
        </h2>
        {children}
      </div>
    </dialog>
  );
}

type View = "rates" | "results" | "reset" | "history";
export default function Recruitment() {
  const { t, lang } = useLanguage();
  const { reduced } = useEffects();
  const [state, setState] = useState(initial);
  const [view, setView] = useState<View | null>(null);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Reward[]>([]);
  const [ready, setReady] = useState(false);
  const [guest, setGuest] = useState(0);
  const timer = useRef<number | undefined>(undefined);
  const { free, tickets, history } = state;
  useEffect(() => {
    setState(load());
    setReady(true);
    return () => window.clearTimeout(timer.current);
  }, []);
  const save = (next: typeof initial) => {
    setState(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      /* Browser storage optional. */
    }
  };
  const draw = (count: number) => {
    const useFree = count === 1 && free > 0;
    if (!ready || busy || (!useFree && tickets < count)) return;
    const picks = Array.from({ length: count }, () => recruit());
    save({
      tickets: useFree ? tickets : tickets - count,
      free: useFree ? free - 1 : free,
      history: [...history, ...picks.map((r) => rewards.indexOf(r))],
    });
    setView(null);
    setBusy(true);
    setResult(picks);
    timer.current = window.setTimeout(
      () => {
        setBusy(false);
        setView("results");
        setGuest((previous) => (previous + 1) % visitors.length);
      },
      reduced ? 0 : 835,
    );
  };
  const titles = {
    rates: t("Reward probabilities", "Xem trước tỷ lệ nhận"),
    history: t("Recruitment history", "Lịch sử chiêu mộ"),
    results: t("Recruited", "Kết quả chiêu mộ"),
    reset: t("Reset simulation?", "Đặt lại mô phỏng?"),
  };
  const ticket = <Ticket size={19} fill="#ffbe37" color="#743b11" strokeWidth={1.8} aria-hidden />;
  const name = t("Hero Recruitment", "Chiêu Mộ Anh Hùng");
  const drawLabel = (n: number) =>
    n === 1 && free ? t("Free", "Miễn Phí") : t("Recruit ×", "Chiêu Mộ ×") + n;
  const canDraw = (n: number) => ready && !busy && ((n === 1 && free > 0) || n <= tickets);
  const close = () => setView(null);
  return (
    <div className="recruit-page">
      <div className="recruit-layout">
        <section className={"recruit-stage" + (busy ? " summoning" : "")} aria-busy={busy}>
          <Hall />
          <div className="inn-leaves" aria-hidden>
            {Array.from({ length: 7 }, (_, i) => (
              <i
                key={i}
                style={{
                  left: 26 + 7 * i + "%",
                  animationDelay: -1.79 * i + "s",
                  animationDuration: 5.1 + (i % 3) + "s",
                }}
              />
            ))}
          </div>
          <div className="inn-visitor" aria-hidden>
            <div style={{ backgroundImage: "url(/images/heroes/lien-minh/" + visitors[guest] + ".png)" }} />
            {busy && !reduced && (
              <>
                <i />
                <i />
              </>
            )}
          </div>
          <div className="recruit-hud">
            <Link href="/cong-cu" aria-label={t("Back to tools", "Về Công cụ")}>
              <ArrowLeft size={21} />
            </Link>
            <span>{t("Simulator", "Mô phỏng")}</span>
            <b aria-label={t("Tickets", "Vé chiêu mộ")}>
              {ticket}
              {tickets}
            </b>
          </div>
          <div className="recruit-name">
            <h1>{name}</h1>
            <span>{t("Lv 20 · Max level", "Lv 20 · Cấp độ tối đa")}</span>
          </div>
          <div className="recruit-actions">
            <div className="summon-stats">
              <button onClick={() => setView("history")} disabled={busy}>
                <History size={18} />
                {history.length} {t("pulls", "lượt")}
                <ChevronRight size={14} />
              </button>
              <button className="rates-mobile" onClick={() => setView("rates")} disabled={busy}>
                <CircleHelp size={18} />
                {t("Odds", "Tỷ lệ nhận")}
              </button>
            </div>
            <div className="draw-pair">
              {[1, 10].map((n) => (
                <button key={n} disabled={!canDraw(n)} className="draw-btn" onClick={() => draw(n)}>
                  {drawLabel(n)}
                  <small>
                    {n === 1 && free > 0 ? (
                      free + "/3"
                    ) : (
                      <>
                        {ticket}
                        {n} {t("tickets", "vé")}
                      </>
                    )}
                  </small>
                </button>
              ))}
            </div>
            <button className="reset-btn" onClick={() => setView("reset")} disabled={busy}>
              <RotateCcw size={15} />
              {t("Reset", "Đặt lại")}
            </button>
          </div>
        </section>
        <aside className="scroll-case odds-desktop">
          <h2>
            <BookOpen size={21} />
            {titles.rates}
          </h2>
          <Rates />
        </aside>
      </div>
      <p className="recruit-caption">
        {t(
          "Simulation only. Pulls are independent and use no in-game resources.",
          "Mô phỏng trên trình duyệt. Mỗi lượt quay độc lập và không tiêu tốn tài nguyên trong game.",
        )}
      </p>
      {view && (
        <Modal kind={view} title={titles[view]} close={close}>
          {view === "rates" && <Rates />}
          {view === "results" && (
            <>
              <ul className={"recruit-wins" + (result.length === 1 ? " single" : "")}>
                {result.map((reward, i) => {
                  const group = groups.find((g) => g.rewards.includes(reward))!;
                  return (
                    <li key={i} data-tier={group.tier} style={{ animationDelay: 55 * i + "ms" }}>
                      <Portrait reward={reward} />
                      <strong>{reward[lang]}</strong>
                      <small>{group[lang]}</small>
                    </li>
                  );
                })}
              </ul>
              <div className="recruit-choice">
                <button onClick={close}>
                  <Check size={17} />
                  {t("Done", "Xong")}
                </button>
                {canDraw(result.length) && (
                  <button onClick={() => draw(result.length)}>
                    {drawLabel(result.length)}
                    <small>
                      {result.length === 1 && free > 0 ? (
                        free + "/3"
                      ) : (
                        <>
                          {ticket}
                          {result.length}
                        </>
                      )}
                    </small>
                  </button>
                )}
              </div>
            </>
          )}
          {view === "history" && (
            <div className="summon-record">
              <p>
                {history.length
                  ? t("Total pulls", "Tổng lượt") + " · " + history.length
                  : t("You haven’t recruited yet.", "Bạn chưa chiêu mộ lần nào.")}
              </p>
              {history.length > 0 && (
                <ol>
                  {history
                    .slice()
                    .reverse()
                    .map((id, i) => (
                      <li key={i} data-tier={groups.find((g) => g.rewards.includes(rewards[id]))!.tier}>
                        <small>#{history.length - i}</small>
                        <Portrait reward={rewards[id]} />
                        <strong>{rewards[id][lang]}</strong>
                      </li>
                    ))}
                </ol>
              )}
            </div>
          )}
          {view === "reset" && (
            <>
              <p className="reset-copy">
                {t(
                  "Clear your pull history and restore 3 free pulls and 1,524 tickets in this browser?",
                  "Xóa lịch sử trên trình duyệt này và khôi phục 3 lượt miễn phí cùng 1.524 vé chiêu mộ?",
                )}
              </p>
              <div className="recruit-choice">
                <button onClick={close}>{t("Cancel", "Hủy")}</button>
                <button
                  onClick={() => {
                    save(initial);
                    setGuest(0);
                    close();
                  }}
                >
                  <RotateCcw size={16} />
                  {t("Reset", "Đặt lại")}
                </button>
              </div>
            </>
          )}
        </Modal>
      )}
    </div>
  );
}
