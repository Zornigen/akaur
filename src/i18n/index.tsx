import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Lang = "en" | "ru";

/** A localised string. Every piece of copy in /content is one of these. */
export type L = { en: string; ru: string };

/** Terse constructor so content files stay readable: l("English", "Русский"). */
export const l = (en: string, ru: string): L => ({ en, ru });

export const LANGS: { code: Lang; label: string; htmlLocale: string }[] = [
  { code: "en", label: "EN", htmlLocale: "en" },
  { code: "ru", label: "RU", htmlLocale: "ru" },
];

const STORAGE_KEY = "ak.lang";

function initialLang(): Lang {
  if (typeof document !== "undefined") {
    const fromHtml = document.documentElement.dataset.lang;
    if (fromHtml === "ru" || fromHtml === "en") return fromHtml;
  }
  return "en";
}

type Ctx = { lang: Lang; setLang: (next: Lang) => void };

const LangContext = createContext<Ctx>({ lang: "en", setLang: () => {} });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* private mode — the choice just won't persist */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang }), [lang, setLang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

/** Resolver: t(someL) -> string in the active language. */
export function useT() {
  const { lang } = useContext(LangContext);
  return useCallback((value: L) => value[lang], [lang]);
}
