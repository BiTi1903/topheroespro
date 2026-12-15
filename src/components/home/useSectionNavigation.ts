import { useEffect, useRef, useState } from "react";

function needsNativeInput(event: Event) {
  return event.defaultPrevented || !!document.querySelector("dialog[open]") || !!document.fullscreenElement ||
    (window.visualViewport?.scale ?? 1) > 1 ||
    (event.target instanceof Element && (
      !!event.target.closest("select, input, textarea, [contenteditable]") ||
      (event.type !== "wheel" && !!event.target.closest("video"))
    ));
}

/** One adjacent slide per vertical gesture. Keep native scrolling inside tall slides. */
export function useSectionNavigation(order: string) {
  const root = useRef<HTMLDivElement>(null);
  const atStart = useRef(true);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const deck = root.current!;
    const slides = Array.from(deck.querySelectorAll<HTMLElement>(".home-scene"));
    let current = -1;
    // Slide heights can change with fonts, admin copy and mobile browser chrome.
    // Cache the edges so the scroll handler never forces a layout per slide.
    let bottoms: number[] = [];
    function measure() {
      bottoms = slides.map(el => el.getBoundingClientRect().bottom + window.scrollY);
      sync();
    }
    function sync() {
      const midpoint = window.scrollY + innerHeight / 2;
      const index = bottoms.findIndex(bottom => bottom > midpoint);
      if (index < 0 || current === index) return;
      atStart.current = index === 0;
      current = index;
      setActive(index);
    }
    function destination(direction: number) {
      const slide = slides[current];
      if (!slide || !direction) return;
      const y = window.scrollY;
      if ((direction > 0 && bottoms[current] > y + innerHeight + 2) ||
          (direction < 0 && (bottoms[current - 1] ?? 0) < y - 2)) return;
      return slides[current + direction];
    }
    function step(direction: number, event: Event) {
      const next = destination(direction);
      if (!next) return;
      event.preventDefault();
      next.scrollIntoView({ block: direction > 0 ? "start" : "end" });
    }
    function key(event: KeyboardEvent) {
      if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey || needsNativeInput(event)) return;
      if (["ArrowDown", "PageDown"].includes(event.key)) step(1, event);
      if (["ArrowUp", "PageUp"].includes(event.key)) step(-1, event);
    }

    // A trackpad keeps emitting tiny deltas after the fingers lift. Count that tail only once.
    let lastWheel = 0;
    let distance = 0;
    let advanced = false;
    function wheel(event: WheelEvent) {
      if (event.ctrlKey || event.shiftKey || event.metaKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY) ||
        !event.cancelable || needsNativeInput(event)) return;
      const now = performance.now();
      if (now - lastWheel > 170 || event.deltaY * distance < 0) {
        distance = 0;
        advanced = false;
      }
      lastWheel = now;
      const direction = Math.sign(event.deltaY);
      if (advanced) return event.preventDefault();
      if (!destination(direction)) return;
      distance += event.deltaY * (event.deltaMode === 0 ? 1 : 40);
      if (Math.abs(distance) < 25) return event.preventDefault();
      advanced = true;
      step(direction, event);
    }

    let touch: { x: number; y: number; advanced: boolean } | null = null;
    function start(event: TouchEvent) {
      const point = event.touches[0];
      touch = event.touches.length === 1 && !needsNativeInput(event)
        ? { x: point.clientX, y: point.clientY, advanced: false } : null;
    }
    function move(event: TouchEvent) {
      if (!touch || !event.cancelable || event.touches.length !== 1) return;
      if (touch.advanced) return event.preventDefault();
      const { clientX, clientY } = event.touches[0];
      const dy = touch.y - clientY;
      const direction = Math.sign(dy);
      if (Math.abs(dy) <= Math.abs(touch.x - clientX) || !destination(direction)) {
        touch = null;
        return;
      }
      if (Math.abs(dy) < 46) return event.preventDefault();
      touch.advanced = true;
      step(direction, event);
    }

    const anchor = slides.find(el=>"#"+el.id===location.hash);
    if (anchor) anchor.scrollIntoView({behavior:"instant"});
    else if (atStart.current && order) window.scrollTo({top:0,behavior:"instant"});
    measure();
    const sizes = new ResizeObserver(measure);
    slides.forEach(slide => sizes.observe(slide));
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    window.addEventListener("keydown", key);
    window.addEventListener("wheel", wheel, { passive: false });
    deck.addEventListener("touchstart", start, { passive: true });
    deck.addEventListener("touchmove", move, { passive: false });
    return () => {
      sizes.disconnect();
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
      window.removeEventListener("keydown", key);
      window.removeEventListener("wheel", wheel);
      deck.removeEventListener("touchstart", start);
      deck.removeEventListener("touchmove", move);
    };
  }, [order]);

  return { root, active };
}
