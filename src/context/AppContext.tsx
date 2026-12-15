import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type Lang = 'zh' | 'en';
export type ShellTheme = 'light' | 'dark';

interface AppContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  shellTheme: ShellTheme;
  setShellTheme: (t: ShellTheme) => void;
  toggleShellTheme: () => void;
  bookmarks: string[];
  toggleBookmark: (slug: string) => void;
  isBookmarked: (slug: string) => boolean;
  searchOpen: boolean;
  setSearchOpen: (v: boolean) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('forma-lang');
    return saved === 'en' ? 'en' : 'zh';
  });

  const [shellTheme, setShellTheme] = useState<ShellTheme>(() => {
    const saved = localStorage.getItem('forma-shell-theme');
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('forma-bookmarks');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('forma-lang', lang);
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('forma-shell-theme', shellTheme);
    document.documentElement.setAttribute('data-shell-theme', shellTheme);
  }, [shellTheme]);

  useEffect(() => {
    try {
      localStorage.setItem('forma-bookmarks', JSON.stringify(bookmarks));
    } catch {
      // ignore storage quota errors
    }
  }, [bookmarks]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      lang,
      setLang,
      toggleLang: () => setLang((prev) => (prev === 'zh' ? 'en' : 'zh')),
      shellTheme,
      setShellTheme,
      toggleShellTheme: () => setShellTheme((prev) => (prev === 'light' ? 'dark' : 'light')),
      bookmarks,
      toggleBookmark: (slug: string) =>
        setBookmarks((prev) =>
          prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
        ),
      isBookmarked: (slug: string) => bookmarks.includes(slug),
      searchOpen,
      setSearchOpen,
    }),
    [lang, shellTheme, bookmarks, searchOpen]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
