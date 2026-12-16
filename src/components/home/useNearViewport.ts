import { useEffect, useRef, useState } from "react";

/** Start loading just ahead of the viewport and keep state across return visits. */
export function useNearViewport() {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const target = ref.current;
    if (!target || !("IntersectionObserver" in window)) {
      setNear(true);
      return;
    }
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      setNear(true);
    }, { rootMargin: "640px 0px" });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return { ref, near };
}
