import { useEffect, useRef, type MouseEvent, type PointerEvent, type Ref } from "react";
import { ArrowLeftRight, Plus } from "lucide-react";
import HeroStage from "@/components/heroes/HeroStage";
import { useLanguage } from "@/context/LanguageContext";
import { ALL_HEROES } from "@/data/heroes";
import { skinOf, type LineupSkins } from "@/data/lineupSkins";
import { ROWS } from "@/data/lineups";

export const rowLabels = ["Sau", "Giữa", "Trước"];
const positions = [[33, 35], [67, 35], [22, 62], [78, 62], [34, 89], [66, 89]];
const heroes = new Map(ALL_HEROES.map(hero => [hero.id, hero]));

export function placeHero(slots: string[], id: string, to: number) {
  const next = [...slots];
  const from = next.indexOf(id);
  if (from >= 0) next[from] = next[to];
  next[to] = id;
  return next;
}

type Drag = {
  pointer: number;
  x: number;
  y: number;
  frame?: number;
  ghost?: HTMLElement;
  over?: HTMLElement | null;
};

// Pointer capture keeps the model moving outside the scrollable roster, including on touchscreens.
export function useHeroDrag(drop: (id: string, index: number) => void) {
  const drag = useRef<Drag | null>(null);
  const dragged = useRef(false);

  function clear() {
    if (drag.current?.frame !== undefined) cancelAnimationFrame(drag.current.frame);
    drag.current?.ghost?.remove();
    drag.current?.over?.removeAttribute("data-over");
    drag.current = null;
  }
  useEffect(() => clear, []);

  return (id: string) => ({
    onPointerDown(event: PointerEvent<HTMLButtonElement>) {
      if (!event.isPrimary || event.button !== 0) return;
      dragged.current = false;
      if (!id) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      drag.current = { pointer: event.pointerId, x: event.clientX, y: event.clientY };
    },
    onPointerMove(event: PointerEvent<HTMLButtonElement>) {
      const state = drag.current;
      if (state?.pointer !== event.pointerId) return;
      const { clientX: x, clientY: y, currentTarget: button } = event;
      if (!state.ghost) {
        if (Math.hypot(x - state.x, y - state.y) < 7) return;
        const model = button.querySelector(".model-stage");
        if (!model) return;
        dragged.current = true;
        state.ghost = model.cloneNode(true) as HTMLElement;
        state.ghost.classList.add("formation-ghost");
        state.ghost.setAttribute("aria-hidden", "true");
        (button.closest("dialog") ?? document.body).append(state.ghost);
      }
      state.x = x;
      state.y = y;
      if (state.frame !== undefined) return;
      const ghost = state.ghost;
      state.frame = requestAnimationFrame(() => {
        state.frame = undefined;
        // Resolve the latest pointer position before changing any styles.
        const target = document.elementFromPoint(state.x, state.y)?.closest<HTMLElement>("[data-position]");
        ghost.style.transform = "translate3d(" + state.x + "px," + state.y + "px,0)";
        if (state.over !== target) {
          state.over?.removeAttribute("data-over");
          state.over = target;
          target?.setAttribute("data-over", "");
        }
      });
    },
    onPointerUp(event: PointerEvent<HTMLButtonElement>) {
      const state = drag.current;
      if (state?.pointer !== event.pointerId) return;
      const to = state.ghost && document.elementFromPoint(event.clientX, event.clientY)
        ?.closest<HTMLElement>("[data-position]")?.dataset.position;
      clear();
      if (to !== undefined) drop(id, Number(to));
    },
    onPointerCancel: clear,
    onLostPointerCapture: clear,
    onClickCapture(event: MouseEvent) {
      if (dragged.current && event.detail) event.stopPropagation();
      dragged.current = false;
    },
  });
}

export default function FormationCourt({ courtRef, slots, skins, selected, select, drag, flip }: {
  courtRef?: Ref<HTMLDivElement>;
  slots: string[];
  skins: LineupSkins;
  selected: number | null;
  select: (index: number) => void;
  drag: ReturnType<typeof useHeroDrag>;
  flip?: () => void;
}) {
  const { t } = useLanguage();
  const mirror = t("Mirror all rows", "Đảo trái phải cả ba hàng");
  return (
    <div ref={courtRef} className="formation-court">
      {ROWS.map((row,i) => <span className="row-flag" key={row} style={{top:positions[i*2][1]+"%"}}>{t(row,rowLabels[i])}</span>)}
      <div className="crystal-tower" aria-hidden />
      {slots.map((id,i) => {
        const hero = heroes.get(id);
        const row = Math.floor(i/2);
        const skin = skinOf(id, skins[id]);
        const name = hero ? t(hero.enName, hero.name) + (skin ? " · " + skin.name : "") : t("Empty","Trống");
        return (
          <button key={i} className="formation-slot" data-position={i} aria-pressed={selected === i}
            title={name} aria-label={t(ROWS[row], rowLabels[row]) + " " + (i%2 ? t("right","phải") : t("left","trái")) + " · " + name}
            style={{left:positions[i][0]+"%",top:positions[i][1]+"%"}}
            onClick={() => select(i)} {...drag(id)}>
            {hero ? <HeroStage key={id} variant="slot" hero={hero} skinId={skins[id]} /> :
              <span className="model-stage stage-slot" aria-hidden>
                <span className="stage-floor"/><Plus className="empty-position" strokeWidth={2.5}/>
              </span>}
          </button>
        );
      })}
      {flip && <button className="formation-flip" title={mirror} aria-label={mirror} onClick={flip}>
        <ArrowLeftRight strokeWidth={3}/>
      </button>}
    </div>
  );
}
