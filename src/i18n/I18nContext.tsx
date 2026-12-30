import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import rawTranslations from './translations.json';

export type LangCode = 'en' | 'hy' | 'ru';

const LANGS: readonly LangCode[] = ['en', 'hy', 'ru'];
const DICT = rawTranslations as Record<'hy' | 'ru', Record<string, string>>;

function norm(s: string): string {
  return String(s).replace(/\s+/g, ' ').trim();
}

function stripAttrs(html: string): string {
  return norm(html.replace(/<(\w+)(\s[^>]*)?>/g, '<$1>'));
}

function ruPlural(n: number, a: string, b: string, c: string): string {
  const mod100 = Math.abs(n) % 100;
  const d = mod100 % 10;
  if (mod100 > 10 && mod100 < 20) return c;
  if (d > 1 && d < 5) return b;
  return d === 1 ? a : c;
}

function translateString(lang: LangCode, s: string): string {
  if (lang === 'en' || !s) return s;
  const k = norm(s);
  if (!k) return s;
  const dict = DICT[lang];
  if (dict[k] != null) return dict[k];

  // Dynamic patterns mirrored from the original prototype
  const patterns: Array<[RegExp, (m: RegExpMatchArray) => string]> = [
    [/^(\d+) hours?$/, (m) => (lang === 'hy' ? `${m[1]} ժամ` : `${m[1]} ${ruPlural(+m[1], 'час', 'часа', 'часов')}`)],
    [/^(\d+) days?$/, (m) => (lang === 'hy' ? `${m[1]} օր` : `${m[1]} ${ruPlural(+m[1], 'день', 'дня', 'дней')}`)],
    [
      /^© (\d{4}) Tetev Lockers\. All rights reserved\.$/,
      (m) =>
        lang === 'hy'
          ? `© ${m[1]} Tetev Lockers։ Բոլոր իրավունքները պաշտպանված են։`
          : `© ${m[1]} Tetev Lockers. Все права защищены.`,
    ],
    [/^(\d+x\d+x\d+) cm$/, (m) => `${m[1]}${lang === 'hy' ? ' սմ' : ' см'}`],
  ];

  for (const [re, fn] of patterns) {
    const m = k.match(re);
    if (m) return fn(m);
  }
  return s;
}

function preserveAttributes(translatedHtml: string, originalHtml: string): string {
  if (typeof document === 'undefined') return translatedHtml;
  const srcTpl = document.createElement('template');
  srcTpl.innerHTML = originalHtml;
  const srcEls = [...srcTpl.content.querySelectorAll('*')];

  const dstTpl = document.createElement('template');
  dstTpl.innerHTML = translatedHtml;
  const used: Record<string, number> = {};

  dstTpl.content.querySelectorAll('*').forEach((el) => {
    const idx = used[el.tagName] || 0;
    used[el.tagName] = idx + 1;
    const orig = srcEls.filter((x) => x.tagName === el.tagName)[idx];
    if (orig) {
      [...orig.attributes].forEach((attr) => el.setAttribute(attr.name, attr.value));
    }
  });

  return dstTpl.innerHTML;
}

function getInitialLang(): LangCode {
  try {
    const q = new URLSearchParams(window.location.search).get('lang');
    if (q && LANGS.includes(q as LangCode)) return q as LangCode;
    const stored = localStorage.getItem('tetevLang');
    if (stored && LANGS.includes(stored as LangCode)) return stored as LangCode;
  } catch {
    // Ignore storage/URL access errors
  }
  return 'en';
}

interface I18nContextValue {
  lang: LangCode;
  setLang: (next: LangCode) => void;
  t: (english: string) => string;
  tHtml: (englishHtml: string) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

let armenianFontLoaded = false;

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LangCode>(getInitialLang);

  const setLang = useCallback((next: LangCode) => {
    const safe: LangCode = LANGS.includes(next) ? next : 'en';
    setLangState(safe);
    try {
      if (safe === 'en') localStorage.removeItem('tetevLang');
      else localStorage.setItem('tetevLang', safe);
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    if (lang === 'hy' && !armenianFontLoaded) {
      armenianFontLoaded = true;
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+Armenian:wght@400;500;600;700&display=swap';
      document.head.append(link);
    }
  }, [lang]);

  const t = useCallback((english: string) => translateString(lang, english), [lang]);

  const tHtml = useCallback(
    (englishHtml: string) => {
      if (lang === 'en') return englishHtml;
      const key = stripAttrs(englishHtml);
      const translated = DICT[lang][key];
      if (!translated) return englishHtml;
      return preserveAttributes(translated, englishHtml);
    },
    [lang],
  );

  const value = useMemo(() => ({ lang, setLang, t, tHtml }), [lang, setLang, t, tHtml]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider');
  return ctx;
}
