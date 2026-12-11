import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { enPortfolioData } from '../data/locales/en';
import { jaPortfolioData } from '../data/locales/ja';
import { koPortfolioData } from '../data/locales/ko';
import type { PortfolioLocaleData } from './types';
import { uiDictionaries } from './ui';
import type { Language, UiDictionary } from './ui';

const STORAGE_KEY = 'portfolio-lang';
const VALID_LANGS: Language[] = ['ko', 'en', 'ja'];

const localeDataMap: Record<Language, PortfolioLocaleData> = {
  ko: koPortfolioData,
  en: enPortfolioData,
  ja: jaPortfolioData,
};

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'ko';

  // URL 쿼리 파라미터(?lang=en / ?lang=ja / ?lang=ko) 우선 지원
  try {
    const params = new URLSearchParams(window.location.search);
    const queryLang = params.get('lang') as Language | null;
    if (queryLang && VALID_LANGS.includes(queryLang)) {
      return queryLang;
    }
  } catch {
    // 무시
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY) as Language | null;
    if (saved && VALID_LANGS.includes(saved)) {
      return saved;
    }
  } catch {
    // 무시
  }

  return 'ko';
}

interface LanguageContextValue {
  lang: Language;
  setLang: (next: Language) => void;
  ui: UiDictionary;
  data: PortfolioLocaleData;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

/**
 * 다국어(한국어/영어/일본어) 전역 상태 공급자
 * - HTML lang 속성, 페이지 제목(document.title), localStorage를 자동 동기화합니다.
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(getInitialLanguage);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // 무시
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    document.title = uiDictionaries[lang].pageTitle;
  }, [lang]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      ui: uiDictionaries[lang],
      data: localeDataMap[lang],
    }),
    [lang, setLang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
