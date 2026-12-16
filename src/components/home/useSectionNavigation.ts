import { useEffect, useRef, useState } from "react";

function needsNativeInput(event: Event) {
  return event.defaultPrevented || !!document.querySelector("dialog[open]") || !!document.fullscreenElement ||
    (window.visualViewport?.scale ?? 1) > 1 ||
    (event.target instanceof Element && !!event.target.closest("select, input, textarea, [contenteditable], .library-links"));
}

/** One vertical gesture advances one section. The browser animates the scroll. */
export function useSectionNavigation(order: string) {
  const root = useRef<HTMLDivElement>(null);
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
      current = index;
      setActive(index);
    }
    function destination(direction: number) {
      const index = pending?.index ?? current;
      const y = pending?.y ?? window.scrollY;
      if (!slides[index]) return;
      const top = bottoms[index - 1] ?? 0;
      const end = bottoms[index] - innerHeight;
      // Keep all content reachable if a section exceeds the viewport (e.g. large text).
      if (direction > 0 && end > y + 2) return { index, y: Math.min(y + innerHeight, end) };
      if (direction < 0 && top < y - 2) return { index, y: Math.max(y - innerHeight, top) };
      const next = index + direction;
      if (!slides[next]) return;
      const start = bottoms[next - 1] ?? 0;
      return { index: next, y: direction > 0 ? start : Math.max(start, bottoms[next] - innerHeight) };
    }
    function step(direction: number, event: Event) {
      const next = destination(direction);
      if (!next) return;
      event.preventDefault();
      pending = next;
      window.scrollTo({ top: next.y });
    }
    function key(event: KeyboardEvent) {
      if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey || event.target instanceof HTMLVideoElement || needsNativeInput(event)) return;
      if (["ArrowDown", "PageDown"].includes(event.key)) step(1, event);
      if (["ArrowUp", "PageUp"].includes(event.key)) step(-1, event);
    }

    // A trackpad sends a stream of deltas, including inertia after liftoff.
    // Consume the whole stream, starting a new step only after a pause or reversal.
    let lastWheel = -Infinity;
    let distance = 0;
    let taken = false;
    function wheel(event: WheelEvent) {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !event.cancelable ||
          Math.abs(event.deltaX) >= Math.abs(event.deltaY) || needsNativeInput(event)) return;
      if (event.timeStamp - lastWheel > 180 || distance * event.deltaY < 0) {
        distance = 0;
        taken = false;
      }
      lastWheel = event.timeStamp;
      event.preventDefault();
      if (taken) return;
      distance += event.deltaY * (event.deltaMode === 0 ? 1 : 40);
      if (Math.abs(distance) < 8) return;
      taken = true;
      step(Math.sign(distance), event);
    }

    // Only claim a vertical swipe. Leave horizontal gallery drags, taps and zoom alone.
    let swipe: { x: number; y: number; taken: boolean } | undefined;
    function startSwipe(event: TouchEvent) {
      const point = event.touches[0];
      swipe = event.touches.length === 1 && !needsNativeInput(event)
        ? { x: point.clientX, y: point.clientY, taken: false } : undefined;
    }
    function moveSwipe(event: TouchEvent) {
      if (!swipe || event.touches.length !== 1 || !event.cancelable) return;
      const dx = event.touches[0].clientX - swipe.x;
      const dy = swipe.y - event.touches[0].clientY;
      if (!swipe.taken && Math.abs(dx) > Math.abs(dy)) {
        swipe = undefined;
        return;
      }
      event.preventDefault();
      if (swipe.taken || Math.abs(dy) < 32) return;
      swipe.taken = true;
      step(Math.sign(dy), event);
    }

    const anchor = slides.find(el => "#" + el.id === location.hash);
    if (anchor && window.scrollY === 0) anchor.scrollIntoView({ behavior: "instant" });
    measure();
    const sizes = new ResizeObserver(measure);
    slides.forEach(slide => sizes.observe(slide));
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("scrollend", release);
    window.addEventListener("pointerdown", release, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("keydown", key);
    window.addEventListener("wheel", wheel, { passive: false });
    deck.addEventListener("touchstart", startSwipe, { passive: true });
    deck.addEventListener("touchmove", moveSwipe, { passive: false });
    return () => {
      sizes.disconnect();
      window.removeEventListener("scroll", sync);
      window.removeEventListener("scrollend", release);
      window.removeEventListener("pointerdown", release);
      window.removeEventListener("resize", measure);
      window.removeEventListener("keydown", key);
      window.removeEventListener("wheel", wheel);
      deck.removeEventListener("touchstart", startSwipe);
      deck.removeEventListener("touchmove", moveSwipe);
    };
  }, [order]);

  return { root, active };
}
