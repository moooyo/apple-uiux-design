import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, CornerDownLeft, Layers, Search, Sparkles, X } from 'lucide-react';
import { ALL_CATALOG_ITEMS, isAppSuiteMeta, preloadItemBySlug } from '../catalog';
import { useApp } from '../context/AppContext';
import type { CatalogMeta } from '../engine/types';

function fuzzySubsequenceScore(query: string, target: string): number {
  if (!query || !target) return 0;
  let qi = 0;
  let consecutive = 0;
  let bestConsecutive = 0;
  for (let ti = 0; ti < target.length && qi < query.length; ti++) {
    if (target[ti] === query[qi]) {
      qi++;
      consecutive++;
      if (consecutive > bestConsecutive) bestConsecutive = consecutive;
    } else {
      consecutive = 0;
    }
  }
  if (qi !== query.length) return 0;
  return 10 + bestConsecutive * 4 - Math.min(8, Math.floor((target.length - query.length) / 6));
}

function scoreCatalogItem(item: CatalogMeta, rawQuery: string): number {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return 1;

  const titleZh = item.titleZh.toLowerCase();
  const titleEn = item.titleEn.toLowerCase();
  const slug = item.slug.toLowerCase();
  const summaryZh = item.summaryZh.toLowerCase();
  const summaryEn = item.summaryEn.toLowerCase();
  const tags = item.tags.map((t) => t.toLowerCase());
  const group = isAppSuiteMeta(item) ? 'app suite 4-screen' : item.group.toLowerCase();

  let score = 0;

  // Exact / prefix matches on titles & slug
  if (titleZh === q || titleEn === q || slug === q) score += 200;
  else if (titleZh.startsWith(q) || titleEn.startsWith(q) || slug.startsWith(q)) score += 130;
  else if (titleZh.includes(q) || titleEn.includes(q)) score += 95;
  else if (slug.includes(q)) score += 80;

  // Tag & group matches
  for (const t of tags) {
    if (t === q) score += 90;
    else if (t.includes(q)) score += 55;
  }
  if (group.includes(q)) score += 45;

  // Summary matches
  if (summaryZh.includes(q) || summaryEn.includes(q)) score += 35;

  // Multi-token AND match boost
  const tokens = q.split(/\s+/).filter(Boolean);
  if (tokens.length > 1) {
    const haystack = `${titleZh} ${titleEn} ${slug} ${tags.join(' ')} ${group} ${summaryZh} ${summaryEn}`;
    if (tokens.every((tok) => haystack.includes(tok))) {
      score += 75;
    }
  }

  // Fallback fuzzy subsequence match on title / slug
  if (score === 0) {
    score = Math.max(
      fuzzySubsequenceScore(q, titleZh),
      fuzzySubsequenceScore(q, titleEn),
      fuzzySubsequenceScore(q, slug)
    );
  }

  return score;
}

const QUICK_PICK_SLUGS = [
  'apple-glass-dock',
  'apple-glass-share-sheet',
  'motion-dynamic-island',
  'motion-specular-bento',
  'motion-ai-thinking-pill',
  'motion-spotlight-nav',
];

export const CommandSearch: React.FC = () => {
  const { lang, searchOpen, setSearchOpen } = useApp();
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const results = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      const picks: CatalogMeta[] = [];
      const seen = new Set<string>();
      for (const slug of QUICK_PICK_SLUGS) {
        const found = ALL_CATALOG_ITEMS.find((it) => it.slug === slug);
        if (found && !seen.has(found.slug)) {
          picks.push(found);
          seen.add(found.slug);
        }
      }
      for (const item of ALL_CATALOG_ITEMS) {
        if (picks.length >= 12) break;
        if (!seen.has(item.slug)) {
          picks.push(item);
          seen.add(item.slug);
        }
      }
      return picks;
    }

    return ALL_CATALOG_ITEMS.map((item) => ({ item, score: scoreCatalogItem(item, trimmed) }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 36)
      .map((entry) => entry.item);
  }, [query]);

  // Focus input & reset query when opening
  useEffect(() => {
    if (searchOpen) {
      setQuery('');
      setActiveIndex(0);
      const id = window.requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(id);
    }
  }, [searchOpen]);

  // Clamp activeIndex when results shrink
  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  // Scroll active result into view
  useEffect(() => {
    if (!searchOpen || !listRef.current) return;
    const activeEl = listRef.current.querySelector<HTMLElement>(`[data-result-index="${activeIndex}"]`);
    if (activeEl) {
      activeEl.scrollIntoView({ block: 'nearest' });
    }
  }, [activeIndex, searchOpen]);

  const openItem = (item: CatalogMeta) => {
    preloadItemBySlug(item.slug);
    setSearchOpen(false);
    navigate(`/design/${item.slug}`);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (results.length > 0) {
        setActiveIndex((prev) => (prev + 1) % results.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (results.length > 0) {
        setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = results[activeIndex];
      if (target) openItem(target);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setSearchOpen(false);
    }
  };

  if (!searchOpen) return null;

  const sectionDotColor = (section: CatalogMeta['section']) => {
    if (section === 'apple') return 'var(--accent-apple)';
    if (section === 'app') return 'var(--accent-green)';
    if (section === 'web') return '#6155f5';
    return 'var(--accent)';
  };

  const sectionLabel = (section: CatalogMeta['section']) => {
    if (section === 'apple') return 'Apple UI';
    if (section === 'app') return lang === 'zh' ? 'App 套系' : 'App Suite';
    if (section === 'web') return lang === 'zh' ? '旗舰官网' : 'Web Flagship';
    return lang === 'zh' ? '动效' : 'Motion';
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'zh' ? '全局组件搜索' : 'Global component search'}
      onClick={() => setSearchOpen(false)}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-[11vh] backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
        style={{
          boxShadow: 'var(--shadow-modal)',
        }}
        className="glass-regular w-full max-w-[580px] overflow-hidden rounded-[20px]"
      >
        {/* Search Input Header */}
        <div
          className="flex items-center gap-3 px-4 py-3.5 border-b"
          style={{ borderColor: 'var(--hairline)' }}
        >
          <Search className="h-4 w-4 shrink-0" style={{ color: 'var(--ink-muted)' }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'zh'
                ? '搜索组件名称、标签、slug 或交互关键词…'
                : 'Search components, tags, slugs, or motion keywords…'
            }
            style={{ color: 'var(--ink)' }}
            className="w-full bg-transparent text-[14.5px] placeholder:text-[var(--ink-muted)] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="press-tactile flex h-6 w-6 items-center justify-center rounded-full hover:bg-[var(--surface)]"
              style={{ color: 'var(--ink-muted)' }}
              aria-label={lang === 'zh' ? '清空搜索' : 'Clear search'}
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
          <kbd
            className="hidden sm:inline-flex items-center rounded-md border px-1.5 py-0.5 text-[11px] font-medium"
            style={{
              borderColor: 'var(--hairline-strong)',
              color: 'var(--ink-muted)',
              backgroundColor: 'var(--surface)',
            }}
          >
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div ref={listRef} className="max-h-[54vh] overflow-y-auto p-2">
          <div
            className="px-2.5 pt-1 pb-1.5 text-[11px] font-medium uppercase tracking-[0.04em]"
            style={{ color: 'var(--ink-muted)' }}
          >
            {query.trim()
              ? lang === 'zh'
                ? `匹配结果 (${results.length})`
                : `Matches (${results.length})`
              : lang === 'zh'
                ? '精选推荐'
                : 'Featured Picks'}
          </div>

          {results.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-[14px] font-medium" style={{ color: 'var(--ink)' }}>
                {lang === 'zh' ? '未找到匹配的组件' : 'No matching components'}
              </p>
              <p className="mt-1 text-[12.5px]" style={{ color: 'var(--ink-secondary)' }}>
                {lang === 'zh'
                  ? '试试搜索「玻璃」「灵动岛」「按钮」或英文关键词'
                  : 'Try searching "glass", "island", "bento", or a tag name'}
              </p>
            </div>
          ) : (
            <ul className="space-y-0.5">
              {results.map((item, idx) => {
                const isActive = idx === activeIndex;
                const suite = isAppSuiteMeta(item);
                const comp = !suite ? item : null;
                const primaryTitle = lang === 'zh' ? item.titleZh : item.titleEn;
                const secondaryTitle = lang === 'zh' ? item.titleEn : item.titleZh;

                return (
                  <li key={item.slug}>
                    <button
                      type="button"
                      data-result-index={idx}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => openItem(item)}
                      style={{
                        backgroundColor: isActive ? 'var(--surface)' : 'transparent',
                      }}
                      className="flex w-full items-center justify-between gap-3 rounded-[12px] px-3 py-2.5 text-left transition-colors"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span
                            className="h-2 w-2 shrink-0 rounded-full"
                            style={{ backgroundColor: sectionDotColor(item.section) }}
                          />
                          <span
                            className="truncate text-[13.5px] font-medium tracking-[-0.01em]"
                            style={{ color: 'var(--ink)' }}
                          >
                            {primaryTitle}
                          </span>
                          <span
                            className="hidden sm:inline truncate text-[12px]"
                            style={{ color: 'var(--ink-muted)' }}
                          >
                            {secondaryTitle}
                          </span>
                        </div>
                        <div
                          className="mt-0.5 flex items-center gap-2 pl-4 text-[11.5px]"
                          style={{ color: 'var(--ink-secondary)' }}
                        >
                          <span>{sectionLabel(item.section)}</span>
                          <span className="opacity-40">·</span>
                          <span className="truncate">{item.tags.slice(0, 3).join(' · ')}</span>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-1.5">
                        {comp?.usesWebGL && (
                          <span
                            className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-medium"
                            style={{
                              backgroundColor: 'var(--accent-soft)',
                              color: 'var(--accent)',
                            }}
                          >
                            <Sparkles className="h-2.5 w-2.5" />
                            WebGL2
                          </span>
                        )}
                        {suite && (
                          <span
                            className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-medium"
                            style={{
                              backgroundColor: 'var(--surface-hover)',
                              color: 'var(--ink-secondary)',
                            }}
                          >
                            <Layers className="h-2.5 w-2.5" />
                            4P
                          </span>
                        )}
                        {isActive ? (
                          <CornerDownLeft
                            className="h-3.5 w-3.5"
                            style={{ color: 'var(--accent)' }}
                          />
                        ) : (
                          <ArrowUpRight
                            className="h-3.5 w-3.5 opacity-40"
                            style={{ color: 'var(--ink-muted)' }}
                          />
                        )}
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer Hints */}
        <div
          className="flex items-center justify-between gap-3 border-t px-4 py-2.5 text-[11.5px]"
          style={{
            borderColor: 'var(--hairline)',
            backgroundColor: 'var(--surface)',
            color: 'var(--ink-secondary)',
          }}
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <kbd
                className="rounded border px-1 py-0.5 text-[10px]"
                style={{ borderColor: 'var(--hairline-strong)', backgroundColor: 'var(--bg)' }}
              >
                ↑↓
              </kbd>
              {lang === 'zh' ? '切换' : 'Navigate'}
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd
                className="rounded border px-1 py-0.5 text-[10px]"
                style={{ borderColor: 'var(--hairline-strong)', backgroundColor: 'var(--bg)' }}
              >
                ↵
              </kbd>
              {lang === 'zh' ? '打开工作台' : 'Open Studio'}
            </span>
          </div>
          <span className="tabular-nums font-medium" style={{ color: 'var(--ink-muted)' }}>
            {lang === 'zh'
              ? `共 ${ALL_CATALOG_ITEMS.length} 款开源组件`
              : `${ALL_CATALOG_ITEMS.length} Open Components`}
          </span>
        </div>
      </div>
    </div>
  );
};

export default CommandSearch;
