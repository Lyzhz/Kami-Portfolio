"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { ui, type Lang, type UI } from "@/lib/content";

interface LangState {
  lang: Lang;
  t: UI;
  toggle: () => void;
}

const LangContext = createContext<LangState>({ lang: "pt", t: ui.pt, toggle: () => {} });

const STORAGE_KEY = "lang";

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("pt");

  // First load: a saved choice wins, otherwise follow the browser language.
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch {
      // Storage can be blocked; fall through to the browser language.
    }
    if (saved === "pt" || saved === "en") setLang(saved);
    else setLang(navigator.language.toLowerCase().startsWith("pt") ? "pt" : "en");
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  }, [lang]);

  const toggle = useCallback(() => {
    setLang((current) => {
      const next: Lang = current === "pt" ? "en" : "pt";
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Not persisted, still applied for this visit.
      }
      return next;
    });
  }, []);

  const value = useMemo(() => ({ lang, t: ui[lang], toggle }), [lang, toggle]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}
