"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { Language, PageContent } from "@/data/content";

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  content: PageContent;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

// The chosen language is remembered in the visitor's own browser, so it is
// still there on the next visit.
const STORAGE_KEY = "wbl-language";
const listeners = new Set<() => void>();
let chosen: Language | undefined;

function readLanguage(): Language {
  if (!chosen) {
    try {
      chosen = localStorage.getItem(STORAGE_KEY) === "sw" ? "sw" : "en";
    } catch {
      chosen = "en"; // Storage is blocked in this browser.
    }
  }
  return chosen;
}

function setLanguage(language: Language) {
  chosen = language;
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // Storage is blocked. The choice still lasts until the site is closed.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

interface LanguageProviderProps {
  initialContent: Record<Language, PageContent>;
  children: ReactNode;
}

export function LanguageProvider({
  initialContent,
  children,
}: LanguageProviderProps) {
  const language = useSyncExternalStore<Language>(
    subscribe,
    readLanguage,
    () => "en"
  );

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = initialContent[language].title;
  }, [language, initialContent]);

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, content: initialContent[language] }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
