import { useEffect, useRef, useState } from "react";

function needsNativeInput(event: Event) {
  return event.defaultPrevented || !!document.querySelector("dialog[open]") || !!document.fullscreenElement ||
    (window.visualViewport?.scale ?? 1) > 1 ||
    (event.target instanceof Element && (
      !!event.target.closest("select, input, textarea, [contenteditable]") ||
      (event.type !== "wheel" && !!event.target.closest("video"))
    ));
}

/** Keep one step per wheel gesture. Touchscreens use native CSS snapping. */
export function useSectionNavigation(order: string) {
  const root = useRef<HTMLDivElement>(null);
  const atStart = useRef(true);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const deck = root.current!;
    const slides = Array.from(deck.querySelectorAll<HTMLElement>(".home-scene"));
    let current = -1;
    // During smooth scrolling the midpoint still belongs to the old slide.
    // Keep deliberate follow-up gestures relative to the requested slide.
    let pending: { index: number; y: number } | undefined;
    const release = () => { pending = undefined; };
    // Slide heights can change with fonts, admin copy and mobile browser chrome.
    // Cache the edges so the scroll handler never forces a layout per slide.
    let bottoms: number[] = [];
    function measure() {
      const y = window.scrollY;
      bottoms = slides.map(el => el.getBoundingClientRect().bottom + y);
      sync();
    }
    function sync() {
      const y = window.scrollY;
      if (pending && Math.abs(y - pending.y) <= 2) release();
      const midpoint = y + innerHeight / 2;
      const index = bottoms.findIndex(bottom => bottom > midpoint);
      if (index < 0 || current === index) return;
      atStart.current = index === 0;
      current = index;
      setActive(index);
    }
    function destination(direction: number) {
      const index = pending?.index ?? current;
      const y = pending?.y ?? window.scrollY;
      const next = index + direction;
      if (!slides[index] || !slides[next]) return;
      // Leave native scrolling within a slide taller than the screen.
      if ((direction > 0 && bottoms[index] > y + innerHeight + 2) ||
          (direction < 0 && (bottoms[index - 1] ?? 0) < y - 2)) return;
      const target = direction > 0 ? bottoms[index] : bottoms[next] - innerHeight;
      return { index: next, y: Math.max(0, target) };
    }
    function step(direction: number, event: Event) {
      const next = destination(direction);
      if (!next) return;
      event.preventDefault();
      pending = next;
      window.scrollTo({ top: next.y });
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
      const now = event.timeStamp;
      const gap = now - lastWheel;
      if (gap > 170 || (gap > 110 && Math.abs(event.deltaY) >= 80) || event.deltaY * distance < 0) {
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

    const anchor = slides.find(el=>"#"+el.id===location.hash);
    if (anchor) anchor.scrollIntoView({behavior:"instant"});
    else if (atStart.current && order) window.scrollTo({top:0,behavior:"instant"});
    measure();
    const sizes = new ResizeObserver(measure);
    slides.forEach(slide => sizes.observe(slide));
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("scrollend", release);
    window.addEventListener("pointerdown", release, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("keydown", key);
    window.addEventListener("wheel", wheel, { passive: false });
    return () => {
      sizes.disconnect();
      window.removeEventListener("scroll", sync);
      window.removeEventListener("scrollend", release);
      window.removeEventListener("pointerdown", release);
      window.removeEventListener("resize", measure);
      window.removeEventListener("keydown", key);
      window.removeEventListener("wheel", wheel);
    };
  }, [order]);

  return { root, active };
}
