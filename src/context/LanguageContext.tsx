"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type Lang = "vi" | "en";

interface LanguageContextValue {
  lang: Lang;
  t: <T,>(en: T, vi: T) => T;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "vi",
  t: (_en, vi) => vi,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("vi");

  useEffect(() => {
    try {
      const saved = window.parent !== window && location.search === "?home-preview"
        ? sessionStorage.getItem("home-preview-lang")
        : "vi";
      if (saved === "vi" || saved === "en") setLangState(saved);
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  return (
    <LanguageContext.Provider
      value={{
        lang,
        t: (en, vi) => (lang === "vi" ? vi : en),
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
