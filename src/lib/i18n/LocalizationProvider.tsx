import { createContext, useContext, useMemo, useState } from "react";
import { useQueries } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { blocksClient } from "../blocks/client";
import { defaultDictionary } from "./dictionary";
import type { TranslationKey } from "./dictionary";

type Dictionary = Record<string, string>;
export type LocalizationLanguage = { code: string; isDefault: boolean; name: string };
type LocalizationValue = {
  language: string;
  languages: LocalizationLanguage[];
  setLanguage: (language: string) => void;
  t: (key: TranslationKey, fallback?: string) => string;
};

const LocalizationContext = createContext<LocalizationValue | undefined>(undefined);
const LANGUAGE_KEY = "app-language";
const MODULES = ["app-42a53ea7"];

// The app speaks the project's two languages. Kept in code, not read from
// the service at runtime, so the switch always offers exactly these.
const LANGUAGES: LocalizationLanguage[] = [
  { code: "en-US", isDefault: true, name: "English" },
  { code: "bn-BD", isDefault: false, name: "বাংলা" }
];

export function LocalizationProvider({ children }: { children: ReactNode }) {
  const [languageOverride, setLanguageOverride] = useState(() => localStorage.getItem(LANGUAGE_KEY) ?? "");

  const languages = LANGUAGES;
  const defaultLanguage = languages.find((entry) => entry.isDefault)?.code ?? "en-US";
  const language = languages.some((entry) => entry.code === languageOverride) ? languageOverride : defaultLanguage;

  function setLanguage(next: string) {
    localStorage.setItem(LANGUAGE_KEY, next);
    setLanguageOverride(next);
  }

  const moduleQueries = useQueries({
    queries: MODULES.map((moduleName) => ({
      queryFn: () => blocksClient.localization.translations(moduleName, language),
      queryKey: ["i18n", "translations", language, moduleName],
      staleTime: 5 * 60_000
    }))
  });

  const cloudDictionary = useMemo<Dictionary>(() => {
    const merged: Dictionary = {};
    moduleQueries.forEach((query) => {
      for (const [key, value] of Object.entries(query.data ?? {})) {
        merged[key] = value as string;
      }
    });
    return merged;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [moduleQueries.map((query) => query.dataUpdatedAt).join()]);

  const value = useMemo<LocalizationValue>(() => ({
    language,
    languages,
    setLanguage,
    t: (key, fallback) => {
      const cloud = cloudDictionary[key];
      if (cloud && cloud.trim() && !cloud.trim().startsWith("[")) return cloud;
      return defaultDictionary[key] ?? fallback ?? key;
    }
  }), [cloudDictionary, language, languages]);

  return <LocalizationContext.Provider value={value}>{children}</LocalizationContext.Provider>;
}

export function useT() {
  const context = useContext(LocalizationContext);
  if (!context) throw new Error("useT must be used within LocalizationProvider");
  return context;
}
