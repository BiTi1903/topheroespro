"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, animate, motion, useInView, useMotionValue, useMotionValueEvent, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Gem } from "lucide-react";
import { FACTIONS } from "@/data/site";
import { ALL_HEROES, RARITY_META, heroThumb, type HeroFactionId } from "@/data/heroes";
import FactionLogo from "@/components/ui/FactionLogo";
import { useLanguage } from "@/context/LanguageContext";

const ACCENT: Record<HeroFactionId, string> = {
  league: "#4f86ff",
  nature: "#2fbf83",
  horde: "#ff5a4f",
};

const AUTOPLAY_MS = 3800;

/** Bụi vàng bay lên trong luồng sáng (vị trí cố định để không lệch khi hydrate). */
const MOTES = [
  { x: 44, y: 14, d: 4.2, delay: 0, dx: -8 },
  { x: 52, y: 10, d: 5.1, delay: 1.2, dx: 10 },
  { x: 48, y: 20, d: 3.8, delay: 2.1, dx: 4 },
  { x: 57, y: 16, d: 4.6, delay: 0.6, dx: -12 },
  { x: 41, y: 22, d: 5.4, delay: 2.8, dx: 14 },
  { x: 55, y: 8, d: 4.0, delay: 3.4, dx: -4 },
];
const SPRING = { type: "spring", stiffness: 140, damping: 22, mass: 0.9 } as const;

const mod = (n: number, m: number) => ((n % m) + m) % m;

/** Danh sách đã sắp: Thần Thoại → Huyền Thoại, Tank → Dame → Buff. */
const heroesOf = (f: HeroFactionId) => ALL_HEROES.filter((h) => h.faction === f);

export default function FactionShowcase() {
  const { lang, t } = useLanguage();
  const [active, setActive] = useState<HeroFactionId>("league");
  const faction = FACTIONS.find((f) => f.id === active)!;
  const accent = ACCENT[active];

  return (
    <section className="relative isolate overflow-hidden bg-night-2 py-20 text-white sm:py-24">
      {/* quầng sáng theo màu hệ */}
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 -z-10 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-3xl transition-colors duration-700 lg:left-[68%]"
        style={{ background: `radial-gradient(circle, ${accent} 0%, transparent 65%)` }}
      />
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10 lg:px-8">
        <div>
          <p className="eyebrow !text-gold-bright">{t("Three factions", "Ba hệ Anh Hùng")}</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#f7efdc] sm:text-4xl">
            {t("Choose your banner", "Chọn ngọn cờ của bạn")}
          </h2>

          <div role="tablist" className="mt-8 grid grid-cols-3 gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-1.5">
            {FACTIONS.map((f) => {
              const on = f.id === active;
              return (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={on}
                  type="button"
                  onClick={() => setActive(f.id)}
                  className={`flex cursor-pointer flex-col items-center justify-center gap-1 whitespace-nowrap rounded-lg px-2 py-2.5 text-[11px] font-bold uppercase tracking-wider transition sm:flex-row sm:gap-2 sm:text-sm ${
                    on ? "bg-white/10 text-white shadow-inner" : "text-white/55 hover:text-white"
                  }`}
                >
                  <FactionLogo faction={f.id} size={18} />
                  {lang === "vi" ? f.nameVi : f.nameEn}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="mt-8"
            >
              <p className="text-sm font-bold uppercase tracking-[0.16em]" style={{ color: accent }}>
                {lang === "vi" ? faction.mottoVi : faction.mottoEn}
              </p>
              <p className="mt-3 max-w-lg text-base leading-relaxed text-white/70">
                {lang === "vi" ? faction.descVi : faction.descEn}
              </p>
              <Link href="/anh-hung" className="btn-ghost mt-7 text-sm uppercase tracking-wider">
                {t("Meet the heroes", "Xem toàn bộ Anh Hùng")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <HeroRing faction={active} accent={accent} />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Vòng xoay tướng: các tướng xếp trên một vòng elip, kéo/vuốt để xoay */
/* ------------------------------------------------------------------ */

function HeroRing({ faction, accent }: { faction: HeroFactionId; accent: string }) {
  const { t } = useLanguage();
  const heroes = useMemo(() => heroesOf(faction), [faction]);
  const n = heroes.length;

  const stageRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [width, setWidth] = useState(0);
  const [front, setFront] = useState(0);
  const [hover, setHover] = useState(false);
  const [dragging, setDragging] = useState(false);
  const rot = useMotionValue(0);
  const inView = useInView(stageRef, { amount: 0.4 });
  const reduce = useReducedMotion();

  // đo bề rộng sân khấu
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // vẽ vị trí từng tướng theo góc xoay (ghi thẳng vào style, không re-render)
  // Mỗi tướng có "khoảng cách vị trí" o tới chỗ đứng giữa (âm = bên trái, dương = bên phải),
  // vòng lặp tròn nên o luôn nằm trong [-n/2, n/2). Chỉ 2 tướng mỗi bên còn hiện, phía sau ẩn hẳn.
  const paint = useCallback(
    (r: number) => {
      if (!width) return;
      const mobile = width < 520;
      const gap = width * (mobile ? 0.3 : 0.25); // khoảng cách giữa tướng giữa và tướng kề
      const maxShown = mobile ? 1.6 : 2.5; // xa hơn thì ẩn
      for (let i = 0; i < n; i++) {
        const el = itemRefs.current[i];
        if (!el) continue;
        let o = mod(i - r + n / 2, n) - n / 2;
        if (o === -n / 2 && n % 2 === 0) o = n / 2;
        const a = Math.abs(o);
        const dir = Math.sign(o);
        // vị trí: kề thì cách 1 gap, xa hơn thì sát lại như đi vòng ra sau
        const x = dir * gap * (a <= 1 ? a : 1 + (a - 1) * 0.62);
        const y = -Math.min(a, 2.5) * (mobile ? 6 : 10);
        const sc = a <= 1 ? 1 - 0.3 * a : Math.max(0.7 - 0.16 * (a - 1), 0.45);
        const fade = a <= 1 ? 1 - 0.3 * a : Math.max(0, 0.7 * (1 - (a - 1) / (maxShown - 1)));
        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), ${y.toFixed(1)}px, 0) scale(${sc.toFixed(3)})`;
        el.style.opacity = fade.toFixed(3);
        el.style.visibility = fade < 0.01 ? "hidden" : "visible";
        el.style.pointerEvents = fade < 0.2 ? "none" : "auto";
        el.style.zIndex = String(100 - Math.round(a * 10));
      }
    },
    [n, width]
  );

  useEffect(() => paint(rot.get()), [paint, rot]);
  useMotionValueEvent(rot, "change", (r) => {
    paint(r);
    const f = mod(Math.round(r), n);
    setFront((prev) => (prev === f ? prev : f));
  });

  const goTo = useCallback(
    (target: number) => {
      animate(rot, target, reduce ? { duration: 0 } : SPRING);
    },
    [rot, reduce]
  );
  const step = useCallback((d: number) => goTo(Math.round(rot.get()) + d), [goTo, rot]);

  // xoay tới tướng i theo đường ngắn nhất
  const focus = (i: number) => {
    const cur = rot.get();
    let d = mod(i - cur, n);
    if (d > n / 2) d -= n;
    goTo(Math.round(cur + d));
  };

  // tự xoay khi đang trong màn hình, không rê chuột, không kéo
  useEffect(() => {
    if (!inView || hover || dragging || reduce) return;
    const id = window.setInterval(() => step(1), AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [inView, hover, dragging, reduce, step]);

  // kéo / vuốt
  const drag = useRef<{ x: number; y: number; r: number; t: number; v: number; moved: boolean; axis: "x" | "y" | null } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    rot.stop();
    drag.current = { x: e.clientX, y: e.clientY, r: rot.get(), t: performance.now(), v: 0, moved: false, axis: null };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.axis) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      d.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      if (d.axis === "y") return; // để trang cuộn dọc bình thường
      d.moved = true;
      setDragging(true);
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    }
    if (d.axis !== "x") return;
    const per = Math.max(width, 1) * 0.32; // số px để xoay 1 tướng
    const next = d.r - dx / per;
    const now = performance.now();
    const dt = Math.max(now - d.t, 1);
    d.v = 0.8 * ((next - rot.get()) / dt) + 0.2 * d.v;
    d.t = now;
    rot.set(next);
  };
  const endDrag = () => {
    const d = drag.current;
    drag.current = null;
    if (!d || !d.moved) return;
    setDragging(false);
    const fling = Math.max(-3, Math.min(3, d.v * 220));
    goTo(Math.round(rot.get() + fling));
  };

  const hero = heroes[front];
  const rarity = RARITY_META[hero.rarity];

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}
      role="region"
      aria-roledescription="carousel"
      aria-label={t("Hero ring", "Vòng xoay Anh Hùng")}
    >
      <div
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className={`relative h-[290px] select-none touch-pan-y sm:h-[400px] ${dragging ? "cursor-grabbing" : "cursor-grab"}`}
      >
        {/* vòng bệ đứng */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-[4%] bottom-1 h-[34%] rounded-[50%] border transition-colors duration-700"
          style={{ borderColor: `${accent}40`, background: `radial-gradient(ellipse at center, ${accent}26 0%, transparent 70%)` }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-[22%] bottom-[9%] h-[14%] rounded-[50%] blur-md"
          style={{ background: `radial-gradient(ellipse, ${accent}55, transparent 70%)` }}
        />

        {/* đèn vàng chiếu xuống tướng đứng giữa */}
        <div aria-hidden className="pointer-events-none absolute inset-0 z-[95]">
          <div className="gold-beam" />
          <div className="gold-beam-core" />
        </div>
        <div aria-hidden key={`floor-${front}`} className="gold-floor" />
        {!reduce &&
          MOTES.map((m, i) => (
            <span
              key={i}
              aria-hidden
              className="gold-mote z-[96]"
              style={{ left: `${m.x}%`, bottom: `${m.y}%`, animationDuration: `${m.d}s`, animationDelay: `${m.delay}s`, ["--dx" as string]: `${m.dx}px` }}
            />
          ))}

        {heroes.map((h, i) => {
          const isFront = i === front;
          return (
            <div
              key={h.id}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              className="absolute bottom-[8%] left-1/2 w-[62%] max-w-[290px] origin-bottom will-change-transform sm:w-[44%]"
              style={{ transform: "translate3d(-50%,0,0) scale(0.3)", opacity: 0 }}
            >
              {isFront ? (
                <Link
                  href={`/anh-hung?hero=${h.id}`}
                  draggable={false}
                  onClick={(e) => dragging && e.preventDefault()}
                  className="block focus-visible:outline-none"
                  aria-label={h.name}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={heroThumb(h)} alt={h.name} width={384} height={384} draggable={false} className="h-auto w-full" />
                </Link>
              ) : (
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={() => focus(i)}
                  className="block w-full cursor-pointer"
                  aria-label={h.name}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={heroThumb(h)} alt="" width={384} height={384} loading="lazy" draggable={false} className="h-auto w-full" />
                </button>
              )}
            </div>
          );
        })}

        {/* nút xoay */}
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label={t("Previous hero", "Tướng trước")}
          className="absolute left-0 top-1/2 z-[200] grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/15 bg-night/70 text-white/80 backdrop-blur transition hover:border-white/40 hover:text-white sm:h-11 sm:w-11"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label={t("Next hero", "Tướng sau")}
          className="absolute right-0 top-1/2 z-[200] grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/15 bg-night/70 text-white/80 backdrop-blur transition hover:border-white/40 hover:text-white sm:h-11 sm:w-11"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* thông tin tướng đang đứng giữa */}
      <div className="mt-4 flex flex-col items-center text-center" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={hero.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="flex flex-col items-center"
          >
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-[0.16em] ${
                hero.rarity === "mythic"
                  ? "bg-gradient-to-b from-[#ffe7b0] to-[#e9b95a] text-[#4a2f04] shadow-[0_4px_14px_-4px_rgba(255,200,96,0.7)]"
                  : "border border-gold-bright/50 bg-gold-bright/10 text-gold-bright"
              }`}
            >
              <Gem className="h-3 w-3" />
              {rarity.label}
            </span>
            <h3 className="mt-2 font-display text-xl font-bold text-[#f7efdc] sm:text-2xl">{hero.name}</h3>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-white/55">
              {hero.roleLabel} · {hero.positionLabel}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-4 flex items-center gap-3">
          <span className="w-10 text-right text-xs font-semibold tabular-nums text-white/45">
            {String(front + 1).padStart(2, "0")}
          </span>
          <div className="flex items-center gap-1.5">
            {heroes.map((h, i) => (
              <button
                key={h.id}
                type="button"
                onClick={() => focus(i)}
                aria-label={h.name}
                aria-current={i === front}
                className="group grid h-5 cursor-pointer place-items-center"
              >
                <span
                  className="block h-1.5 rounded-full transition-all duration-300"
                  style={{
                    width: i === front ? 18 : 6,
                    background: i === front ? accent : "rgba(255,255,255,0.25)",
                  }}
                />
              </button>
            ))}
          </div>
          <span className="w-10 text-left text-xs font-semibold tabular-nums text-white/45">{String(n).padStart(2, "0")}</span>
        </div>
      </div>
    </div>
  );
}
