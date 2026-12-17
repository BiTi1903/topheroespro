"use client";

import { useEffect } from "react";

// Picking an item on a long list (heroes, skins) adds a history entry, so the
// browser Back button returns to the list. The list's scroll position is saved
// per URL and restored when that entry comes back.
const key = (url: string) => "list-y:" + url;
const here = () => location.pathname + location.search;

export function pushWithScroll(url: string) {
  try { sessionStorage.setItem(key(here()), String(Math.round(scrollY))); } catch {}
  history.pushState(null, "", url);
}

export function useScrollRestore() {
  useEffect(() => {
    function restore() {
      let saved: string | null = null;
      try { saved = sessionStorage.getItem(key(here())); } catch {}
      if (saved === null) return;
      const top = Number(saved);
      // Wait for React to render the list for the restored URL.
      requestAnimationFrame(() => requestAnimationFrame(() => scrollTo({ top, behavior: "instant" })));
    }
    addEventListener("popstate", restore);
    return () => removeEventListener("popstate", restore);
  }, []);
}
