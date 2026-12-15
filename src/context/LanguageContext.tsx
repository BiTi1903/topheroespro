"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type Lang = "vi" | "en";

interface LanguageContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: <T,>(en: T, vi: T) => T;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "vi",
  setLang: () => {},
  t: (_en, vi) => vi,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("vi");

  useEffect(() => {
    try {
      const saved = window.parent !== window && location.search === "?home-preview"
        ? sessionStorage.getItem("home-preview-lang")
        : window.localStorage.getItem("th_lang");
      if (saved === "vi" || saved === "en") setLangState(saved);
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      if (window.parent === window || location.search !== "?home-preview") window.localStorage.setItem("th_lang", next);
    } catch {
      // ignore
    }
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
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
