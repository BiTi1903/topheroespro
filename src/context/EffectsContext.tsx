"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const EffectsContext = createContext({
  reduced: true,
  systemReduced: false,
  toggle: () => {},
});

export const useEffects = () => useContext(EffectsContext);

export function EffectsProvider({ children }: { children: ReactNode }) {
  const [systemReduced, setSystemReduced] = useState(false);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setSystemReduced(preference.matches);
    sync();
    preference.addEventListener("change", sync);
    try {
      setPaused(localStorage.getItem("th_motion") === "off");
    } catch { /* Storage may be unavailable in private mode. */ }
    setReady(true);
    return () => preference.removeEventListener("change", sync);
  }, []);

  const reduced = systemReduced || paused;
  useEffect(() => {
    document.documentElement.toggleAttribute("data-still", reduced);
  }, [reduced]);

  function toggle() {
    if (systemReduced) return;
    setPaused(!paused);
    try {
      localStorage.setItem("th_motion", paused ? "on" : "off");
    } catch { /* The current session still respects the choice. */ }
  }

  return (
    <EffectsContext.Provider value={{ reduced: !ready || reduced, systemReduced, toggle }}>
      {children}
    </EffectsContext.Provider>
  );
}
