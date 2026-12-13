'use client';
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { langs, type Lang } from './translations';

const isLang = (v: unknown): v is Lang => langs.some((l) => l.id === v);

type LangCtx = { lang: Lang; setLang: (l: Lang) => void };
const LangContext = createContext<LangCtx>({ lang: 'en', setLang: () => {} });

export function LangProvider({ children }: { children: React.ReactNode }) {
  // الإنجليزية افتراضية (لغة المراجعين)، ثم الرابط، ثم اللغة المحفوظة، ثم لغة المتصفح
  const [lang, setLangState] = useState<Lang>('en');

  useEffect(() => {
    try {
      const fromUrl = new URLSearchParams(window.location.search).get('lang');
      const saved = localStorage.getItem('lang');
      const browser = navigator.language?.slice(0, 2);
      const next = isLang(fromUrl) ? fromUrl : isLang(saved) ? saved : isLang(browser) ? browser : null;
      if (next) setLangState(next);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try { localStorage.setItem('lang', l); } catch {}
  }, []);

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
