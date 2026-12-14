"use client";

import { useEffect, useState } from "react";
import { DEFAULT_RATINGS, type Ratings } from "@/data/ratings";

export function useLineupRatings() {
  const [ratings, setRatings] = useState<Ratings>(DEFAULT_RATINGS);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    let unsubscribe: (() => void) | undefined;
    function unavailable() {
      if (active) setStatus("error");
    }
    const timeout = window.setTimeout(unavailable, 12000);
    import("@/lib/lineupRatings").then(({ watchRatings }) => {
      if (!active) return;
      unsubscribe = watchRatings(data => {
        clearTimeout(timeout);
        setRatings(data);
        setStatus("ready");
      }, unavailable);
    }).catch(unavailable);
    return () => {
      active = false;
      clearTimeout(timeout);
      unsubscribe?.();
    };
  }, [attempt]);

  function retry() {
    setStatus("loading");
    setAttempt(n => n + 1);
  }
  return { ratings, status, retry };
}
