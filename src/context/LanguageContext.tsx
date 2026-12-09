"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type Lang = "en" | "vi";

interface LanguageContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: <T,>(en: T, vi: T) => T;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  t: (en) => en,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("th_lang");
      if (saved === "vi" || saved === "en") setLangState(saved);
    } catch {
      // ignore storage errors
    }
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem("th_lang", next);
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
