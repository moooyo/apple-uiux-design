import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Bookmark,
  ChevronDown,
  ChevronRight,
  Home,
  Layers,
  LayoutGrid,
  Menu,
  Moon,
  Package,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import {
  ALL_CATALOG_ITEMS,
  APPLE_COMPONENTS,
  APP_SUITES,
  MOTION_COMPONENTS,
  WEB_COMPONENTS,
  getNewItems,
  getTagCounts,
} from '../catalog';
import { ComponentCard } from '../components/ComponentCard';
import { FormaWordmark } from '../components/Navbar';
import { useApp } from '../context/AppContext';
import type { CatalogMeta, ComponentSection } from '../engine/types';

type SectionFilter = 'all' | ComponentSection;

const BATCH_SIZE = 48;

export const LibraryPage: React.FC = () => {
  const {
    lang,
    toggleLang,
    shellTheme,
    toggleShellTheme,
    bookmarks,
    setSearchOpen,
  } = useApp();

  const [searchParams, setSearchParams] = useSearchParams();

  // Derive filter state from URL search params for deep linking & clean history
  const sectionParam = searchParams.get('section');
  const activeSection: SectionFilter =
    sectionParam === 'motion' ||
    sectionParam === 'apple' ||
    sectionParam === 'app' ||
    sectionParam === 'web'
      ? sectionParam
      : 'all';
  const activeTag = searchParams.get('tag') || null;
  const filterParam = searchParams.get('filter');
  const onlyNew = filterParam === 'new';
  const onlyBookmarks = filterParam === 'bookmarks';

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [expandedTrees, setExpandedTrees] = useState<Record<ComponentSection, boolean>>({
    motion: true,
    apple: true,
    app: false,
    web: true,
  });
  const [visibleLimit, setVisibleLimit] = useState(BATCH_SIZE);

  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  // Tag counts computed dynamically once
  const motionTags = useMemo(() => getTagCounts('motion'), []);
  const appleTags = useMemo(() => getTagCounts('apple'), []);
  const appTags = useMemo(() => getTagCounts('app'), []);
  const webTags = useMemo(() => getTagCounts('web'), []);
  const newItemsCount = useMemo(() => getNewItems().length, []);

  // Reset pagination batch when filters change
  useEffect(() => {
    setVisibleLimit(BATCH_SIZE);
  }, [activeSection, activeTag, onlyNew, onlyBookmarks]);

  const updateFilters = (next: {
    section?: SectionFilter;
    tag?: string | null;
    filter?: 'new' | 'bookmarks' | null;
  }) => {
    const params = new URLSearchParams();
    const resolvedSection = next.section !== undefined ? next.section : activeSection;
    const resolvedTag = next.tag !== undefined ? next.tag : activeTag;
    const resolvedFilter =
      next.filter !== undefined
        ? next.filter
        : onlyNew
          ? 'new'
          : onlyBookmarks
            ? 'bookmarks'
            : null;

    if (resolvedSection !== 'all') params.set('section', resolvedSection);
    if (resolvedTag) params.set('tag', resolvedTag);
    if (resolvedFilter) params.set('filter', resolvedFilter);

    setSearchParams(params, { replace: false });
    setMobileDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Filtered item list
  const filteredItems = useMemo<CatalogMeta[]>(() => {
    let list: CatalogMeta[] = ALL_CATALOG_ITEMS;

    if (onlyBookmarks) {
      const bmSet = new Set(bookmarks);
      list = list.filter((it) => bmSet.has(it.slug));
    }
    if (onlyNew) {
      list = list.filter((it) => it.isNew);
    }
    if (activeSection !== 'all') {
      list = list.filter((it) => it.section === activeSection);
    }
    if (activeTag) {
      list = list.filter((it) => it.tags.includes(activeTag));
    }
    return list;
  }, [activeSection, activeTag, onlyNew, onlyBookmarks, bookmarks]);

  const isGroupedView = activeSection === 'all' && !activeTag && !onlyBookmarks;

  const groupedSections = useMemo(() => {
    if (!isGroupedView) return [];
    const web = filteredItems.filter((i) => i.section === 'web');
    const apple = filteredItems.filter((i) => i.section === 'apple');
    const app = filteredItems.filter((i) => i.section === 'app');
    const motion = filteredItems.filter((i) => i.section === 'motion');

    const raw = [
      {
        section: 'web' as ComponentSection,
        titleZh: '旗舰官网 · 整页交互',
        titleEn: 'Flagship Web Pages',
        dotColor: 'var(--apple-indigo, #6155f5)',
        allItems: web,
      },
      {
        section: 'apple' as ComponentSection,
        titleZh: 'Apple UI · 液态玻璃',
        titleEn: 'Apple UI · Liquid Glass',
        dotColor: 'var(--accent-apple)',
        allItems: apple,
      },
      {
        section: 'app' as ComponentSection,
        titleZh: 'App & 小程序 4 屏套系',
        titleEn: 'App & Mini-Program 4-Screen Suites',
        dotColor: 'var(--accent-green)',
        allItems: app,
      },
      {
        section: 'motion' as ComponentSection,
        titleZh: '60fps 动效与交互',
        titleEn: '60fps Motion & Micro-Interactions',
        dotColor: 'var(--accent)',
        allItems: motion,
      },
    ].filter((g) => g.allItems.length > 0);

    // Distribute progressive visibleLimit across groups cleanly
    let remaining = visibleLimit;
    return raw
      .map((group) => {
        if (remaining <= 0) {
          return { ...group, visibleItems: [] as CatalogMeta[] };
        }
        const slice = group.allItems.slice(0, remaining);
        remaining -= slice.length;
        return { ...group, visibleItems: slice };
      })
      .filter((group) => group.visibleItems.length > 0);
  }, [isGroupedView, filteredItems, visibleLimit]);

  const flatVisibleItems = useMemo(
    () => (isGroupedView ? [] : filteredItems.slice(0, visibleLimit)),
    [isGroupedView, filteredItems, visibleLimit]
  );

  const hasMore = visibleLimit < filteredItems.length;

  // IntersectionObserver for automatic 60fps progressive batch loading
  useEffect(() => {
    if (!hasMore) return;
    const el = loadMoreRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleLimit((prev) => Math.min(filteredItems.length, prev + BATCH_SIZE));
        }
      },
      { rootMargin: '320px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [hasMore, filteredItems.length]);

  // Header dynamic title
  const currentTitle = useMemo(() => {
    if (onlyBookmarks) return lang === 'zh' ? '我的收藏' : 'Bookmarks';
    if (activeTag) {
      return `${activeTag}`;
    }
    if (activeSection === 'apple') {
      return lang === 'zh' ? 'Apple UI · 液态玻璃' : 'Apple UI · Liquid Glass';
    }
    if (activeSection === 'motion') {
      return lang === 'zh' ? '动效与交互' : '60fps Motion';
    }
    if (activeSection === 'app') {
      return lang === 'zh' ? 'App & 小程序' : 'App Suites';
    }
    if (activeSection === 'web') {
      return lang === 'zh' ? '旗舰官网' : 'Web Flagships';
    }
    if (onlyNew) {
      return lang === 'zh' ? '本周上新' : 'New This Week';
    }
    return lang === 'zh' ? '全部开源作品' : 'All Open Works';
  }, [onlyBookmarks, activeTag, activeSection, onlyNew, lang]);

  const categoryTrees: {
    section: ComponentSection;
    labelZh: string;
    labelEn: string;
    count: number;
    dotColor: string;
    tags: { tag: string; count: number }[];
  }[] = [
    {
      section: 'web',
      labelZh: '旗舰官网',
      labelEn: 'Web Flagships',
      count: WEB_COMPONENTS.length,
      dotColor: '#6155f5',
      tags: webTags,
    },
    {
      section: 'motion',
      labelZh: '动效与交互',
      labelEn: 'Motion & UI',
      count: MOTION_COMPONENTS.length,
      dotColor: 'var(--accent)',
      tags: motionTags,
    },
    {
      section: 'apple',
      labelZh: 'Apple UI',
      labelEn: 'Apple UI',
      count: APPLE_COMPONENTS.length,
      dotColor: 'var(--accent-apple)',
      tags: appleTags,
    },
    {
      section: 'app',
      labelZh: 'App & 小程序',
      labelEn: 'App Suites',
      count: APP_SUITES.length,
      dotColor: 'var(--accent-green)',
      tags: appTags,
    },
  ];

  const renderSidebarContent = (isMobile: boolean) => (
    <div className="flex h-full flex-col">
      {/* Sidebar Top: Brand + Collapse Button */}
      <div
        className="flex h-14 shrink-0 items-center justify-between border-b px-4"
        style={{ borderColor: 'var(--hairline)' }}
      >
        <Link
          to="/"
          onClick={() => setMobileDrawerOpen(false)}
          style={{ color: 'var(--ink)' }}
          className="inline-flex items-center"
        >
          <FormaWordmark />
        </Link>
        <button
          type="button"
          onClick={() => (isMobile ? setMobileDrawerOpen(false) : setSidebarOpen(false))}
          style={{ color: 'var(--ink-secondary)' }}
          className="press-tactile flex h-7 w-7 items-center justify-center rounded-lg hover:bg-[var(--surface)] hover:text-[var(--ink)]"
          aria-label={lang === 'zh' ? '收起侧边栏' : 'Collapse sidebar'}
        >
          {isMobile ? <X className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
        </button>
      </div>

      {/* Scrollable Navigation Body */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-5">
        {/* Quick Views */}
        <div className="space-y-0.5">
          <Link
            to="/"
            className="flex items-center gap-2.5 rounded-[10px] px-2.5 py-2 text-[13px] font-medium transition-colors hover:bg-[var(--surface)]"
            style={{ color: 'var(--ink-secondary)' }}
          >
            <Home className="h-3.5 w-3.5 shrink-0" />
            <span>{lang === 'zh' ? '返回首页' : 'Back to Home'}</span>
          </Link>

          <button
            type="button"
            onClick={() => updateFilters({ section: 'all', tag: null, filter: null })}
            style={{
              backgroundColor:
                activeSection === 'all' && !activeTag && !onlyNew && !onlyBookmarks
                  ? 'var(--surface)'
                  : 'transparent',
              color:
                activeSection === 'all' && !activeTag && !onlyNew && !onlyBookmarks
                  ? 'var(--ink)'
                  : 'var(--ink-secondary)',
            }}
            className="flex w-full items-center justify-between rounded-[10px] px-2.5 py-2 text-[13px] font-medium transition-colors hover:bg-[var(--surface)] hover:text-[var(--ink)]"
          >
            <span className="inline-flex items-center gap-2.5">
              <LayoutGrid className="h-3.5 w-3.5 shrink-0" />
              <span>{lang === 'zh' ? '全部作品' : 'All Works'}</span>
            </span>
            <span className="tabular-nums text-[11.5px]" style={{ color: 'var(--ink-muted)' }}>
              {ALL_CATALOG_ITEMS.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => updateFilters({ section: 'all', tag: null, filter: 'new' })}
            style={{
              backgroundColor: onlyNew && activeSection === 'all' && !activeTag ? 'var(--surface)' : 'transparent',
              color: onlyNew && activeSection === 'all' && !activeTag ? 'var(--ink)' : 'var(--ink-secondary)',
            }}
            className="flex w-full items-center justify-between rounded-[10px] px-2.5 py-2 text-[13px] font-medium transition-colors hover:bg-[var(--surface)] hover:text-[var(--ink)]"
          >
            <span className="inline-flex items-center gap-2.5">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[var(--apple-green)]" />
              <span>{lang === 'zh' ? '本周上新' : 'New This Week'}</span>
            </span>
            <span
              className="tabular-nums rounded-full px-1.5 py-0.5 text-[10.5px] font-medium"
              style={{
                backgroundColor: 'rgba(52, 199, 89, 0.14)',
                color: 'var(--accent-green)',
              }}
            >
              +{newItemsCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => updateFilters({ section: 'all', tag: null, filter: 'bookmarks' })}
            style={{
              backgroundColor: onlyBookmarks ? 'var(--surface)' : 'transparent',
              color: onlyBookmarks ? 'var(--ink)' : 'var(--ink-secondary)',
            }}
            className="flex w-full items-center justify-between rounded-[10px] px-2.5 py-2 text-[13px] font-medium transition-colors hover:bg-[var(--surface)] hover:text-[var(--ink)]"
          >
            <span className="inline-flex items-center gap-2.5">
              <Bookmark className="h-3.5 w-3.5 shrink-0" />
              <span>{lang === 'zh' ? '我的收藏' : 'Bookmarks'}</span>
            </span>
            <span className="tabular-nums text-[11.5px]" style={{ color: 'var(--ink-muted)' }}>
              {bookmarks.length}
            </span>
          </button>
        </div>

        {/* Expandable Category Tree */}
        <div>
          <div
            className="px-2.5 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.06em]"
            style={{ color: 'var(--ink-muted)' }}
          >
            {lang === 'zh' ? '分类目录' : 'Categories'}
          </div>

          <div className="space-y-1">
            {categoryTrees.map((cat) => {
              const isExpanded = expandedTrees[cat.section];
              const isCatActive = activeSection === cat.section && !activeTag && !onlyBookmarks;

              return (
                <div key={cat.section}>
                  <div
                    style={{
                      backgroundColor: isCatActive ? 'var(--surface)' : 'transparent',
                    }}
                    className="flex items-center justify-between rounded-[10px] pr-1 transition-colors hover:bg-[var(--surface)]"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        updateFilters({
                          section: cat.section,
                          tag: null,
                          filter: onlyNew ? 'new' : null,
                        })
                      }
                      style={{
                        color: isCatActive ? 'var(--ink)' : 'var(--ink-card)',
                      }}
                      className="flex min-w-0 flex-1 items-center gap-2 px-2.5 py-2 text-left text-[13px] font-medium"
                    >
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: cat.dotColor }}
                      />
                      <span className="truncate">
                        {lang === 'zh' ? cat.labelZh : cat.labelEn}
                      </span>
                      <span
                        className="ml-auto tabular-nums text-[11.5px]"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        {cat.count}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setExpandedTrees((prev) => ({
                          ...prev,
                          [cat.section]: !prev[cat.section],
                        }))
                      }
                      aria-label={isExpanded ? 'Collapse category' : 'Expand category'}
                      style={{ color: 'var(--ink-muted)' }}
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md hover:text-[var(--ink)]"
                    >
                      {isExpanded ? (
                        <ChevronDown className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronRight className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>

                  {isExpanded && cat.tags.length > 0 && (
                    <div
                      className="mt-0.5 ml-3.5 space-y-0.5 border-l pl-2.5"
                      style={{ borderColor: 'var(--hairline)' }}
                    >
                      {cat.tags.map((t) => {
                        const isTagActive = activeSection === cat.section && activeTag === t.tag;
                        return (
                          <button
                            key={t.tag}
                            type="button"
                            onClick={() =>
                              updateFilters({
                                section: cat.section,
                                tag: isTagActive ? null : t.tag,
                                filter: onlyNew ? 'new' : null,
                              })
                            }
                            style={{
                              backgroundColor: isTagActive ? 'var(--accent-soft)' : 'transparent',
                              color: isTagActive ? 'var(--accent)' : 'var(--ink-secondary)',
                            }}
                            className="flex w-full items-center justify-between rounded-[8px] px-2 py-1.5 text-left text-[12px] font-medium transition-colors hover:bg-[var(--surface)] hover:text-[var(--ink)]"
                          >
                            <span className="truncate">{t.tag}</span>
                            <span
                              className="tabular-nums text-[11px]"
                              style={{
                                color: isTagActive ? 'var(--accent)' : 'var(--ink-muted)',
                              }}
                            >
                              {t.count}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Auxiliary Engineering Links */}
        <div className="border-t pt-4" style={{ borderColor: 'var(--hairline)' }}>
          <div
            className="px-2.5 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.06em]"
            style={{ color: 'var(--ink-muted)' }}
          >
            {lang === 'zh' ? '工程指南' : 'Guides & Tech'}
          </div>
          <div className="space-y-0.5">
            <Link
              to="/zh/spec"
              onClick={() => setMobileDrawerOpen(false)}
              className="flex items-center justify-between rounded-[10px] px-2.5 py-2 text-[13px] font-medium transition-colors hover:bg-[var(--surface)] hover:text-[var(--ink)]"
              style={{ color: 'var(--ink-secondary)' }}
            >
              <span className="inline-flex items-center gap-2.5">
                <BookOpen className="h-3.5 w-3.5 shrink-0" />
                <span>{lang === 'zh' ? 'AI 设计指南' : 'AI Design Guide'}</span>
              </span>
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: 'var(--accent)' }}
              />
            </Link>

            <Link
              to="/kits"
              onClick={() => setMobileDrawerOpen(false)}
              className="flex items-center gap-2.5 rounded-[10px] px-2.5 py-2 text-[13px] font-medium transition-colors hover:bg-[var(--surface)] hover:text-[var(--ink)]"
              style={{ color: 'var(--ink-secondary)' }}
            >
              <Package className="h-3.5 w-3.5 shrink-0" />
              <span>{lang === 'zh' ? '场景组合包' : 'Scene Kits'}</span>
            </Link>

            <Link
              to="/liquid-glass"
              onClick={() => setMobileDrawerOpen(false)}
              className="flex items-center gap-2.5 rounded-[10px] px-2.5 py-2 text-[13px] font-medium transition-colors hover:bg-[var(--surface)] hover:text-[var(--ink)]"
              style={{ color: 'var(--ink-secondary)' }}
            >
              <Layers className="h-3.5 w-3.5 shrink-0" />
              <span>{lang === 'zh' ? 'Liquid Glass 深潜' : 'Liquid Glass Deep Dive'}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div
      className="min-h-screen flex"
      style={{ backgroundColor: 'var(--bg)', color: 'var(--ink)' }}
    >
      {/* Desktop Collapsible Left Sidebar (244px) */}
      {sidebarOpen && (
        <aside
          className="hidden lg:block sticky top-0 h-screen w-[244px] shrink-0 border-r"
          style={{
            borderColor: 'var(--hairline)',
            backgroundColor: 'var(--bg)',
          }}
        >
          {renderSidebarContent(false)}
        </aside>
      )}

      {/* Mobile Slide-Over Sidebar Drawer */}
      {mobileDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setMobileDrawerOpen(false)}
          className="fixed inset-0 z-50 flex lg:hidden bg-black/45 backdrop-blur-sm"
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            className="h-full w-[268px] max-w-[85vw] border-r shadow-2xl"
            style={{
              backgroundColor: 'var(--bg)',
              borderColor: 'var(--hairline-strong)',
            }}
          >
            {renderSidebarContent(true)}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Sticky 56px Top Header */}
        <header
          className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b px-4 sm:px-6"
          style={{
            backgroundColor: 'var(--glass-header)',
            borderColor: 'var(--hairline)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
          }}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            {/* Mobile drawer open button */}
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--hairline)',
                color: 'var(--ink-card)',
              }}
              className="press-tactile lg:hidden inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border"
              aria-label={lang === 'zh' ? '打开分类目录' : 'Open categories drawer'}
            >
              <Menu className="h-4 w-4" />
            </button>

            {/* Desktop sidebar expand toggle when collapsed */}
            {!sidebarOpen && (
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--hairline)',
                  color: 'var(--ink-card)',
                }}
                className="press-tactile hidden lg:inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border hover:border-[var(--hairline-strong)]"
                aria-label={lang === 'zh' ? '展开侧边栏' : 'Expand sidebar'}
              >
                <PanelLeftOpen className="h-4 w-4" />
              </button>
            )}

            <h1
              className="truncate text-[15px] font-semibold tracking-[-0.015em]"
              style={{ color: 'var(--ink)' }}
            >
              {currentTitle}
            </h1>
            <span
              className="tabular-nums shrink-0 rounded-full border px-2 py-0.5 text-[11.5px] font-medium"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--hairline)',
                color: 'var(--ink-secondary)',
              }}
            >
              {filteredItems.length}
            </span>
          </div>

          {/* Global Controls: Search, Language, Theme */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--hairline)',
                color: 'var(--ink-secondary)',
              }}
              className="press-tactile inline-flex h-8 items-center gap-2 rounded-full border px-3 text-[12.5px] hover:border-[var(--hairline-strong)] hover:text-[var(--ink)]"
              aria-label={lang === 'zh' ? '搜索组件 (⌘K)' : 'Search components (⌘K)'}
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{lang === 'zh' ? '搜索' : 'Search'}</span>
              <kbd
                className="hidden sm:inline-flex items-center rounded px-1 py-0.5 text-[10.5px] font-medium leading-none"
                style={{
                  backgroundColor: 'var(--bg)',
                  color: 'var(--ink-muted)',
                  border: '1px solid var(--hairline)',
                }}
              >
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleLang}
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--hairline)',
                color: 'var(--ink-card)',
              }}
              className="press-tactile inline-flex h-8 items-center justify-center rounded-full border px-2.5 text-[12px] font-medium hover:border-[var(--hairline-strong)]"
            >
              {lang === 'zh' ? '中 / EN' : 'EN / 中'}
            </button>

            <button
              type="button"
              onClick={toggleShellTheme}
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--hairline)',
                color: 'var(--ink-card)',
              }}
              className="press-tactile inline-flex h-8 w-8 items-center justify-center rounded-full border hover:border-[var(--hairline-strong)]"
              aria-label={
                shellTheme === 'light'
                  ? lang === 'zh'
                    ? '切换暗黑界面'
                    : 'Switch to dark theme'
                  : lang === 'zh'
                    ? '切换浅色界面'
                    : 'Switch to light theme'
              }
            >
              {shellTheme === 'light' ? (
                <Moon className="h-3.5 w-3.5" />
              ) : (
                <Sun className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </header>

        {/* Filter Toolbar */}
        <div
          className="border-b px-4 py-3 sm:px-6"
          style={{ borderColor: 'var(--hairline)', backgroundColor: 'var(--bg)' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Primary Section Type Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'all', zh: '全部', en: 'All', count: ALL_CATALOG_ITEMS.length },
                  { id: 'web', zh: '旗舰官网', en: 'Web Flagships', count: WEB_COMPONENTS.length },
                  { id: 'motion', zh: '动效与交互', en: 'Motion', count: MOTION_COMPONENTS.length },
                  { id: 'apple', zh: 'Apple UI', en: 'Apple UI', count: APPLE_COMPONENTS.length },
                  { id: 'app', zh: 'App & 小程序', en: 'App Suites', count: APP_SUITES.length },
                ] as const
              ).map((pill) => {
                const selected = activeSection === pill.id && !onlyBookmarks;
                return (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() =>
                      updateFilters({
                        section: pill.id,
                        tag: pill.id === activeSection ? activeTag : null,
                        filter: onlyNew ? 'new' : null,
                      })
                    }
                    className={[
                      'press-tactile inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12.5px] font-medium',
                      selected
                        ? 'border-transparent bg-[var(--ink)] text-[var(--bg)]'
                        : 'border-[var(--hairline)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:border-[var(--hairline-strong)] hover:text-[var(--ink)]',
                    ].join(' ')}
                  >
                    <span>{lang === 'zh' ? pill.zh : pill.en}</span>
                    <span
                      className="tabular-nums text-[11px] opacity-70"
                    >
                      {pill.count}
                    </span>
                  </button>
                );
              })}

              {/* Active Tag Clear Chip */}
              {activeTag && (
                <button
                  type="button"
                  onClick={() => updateFilters({ tag: null })}
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    color: 'var(--accent)',
                    borderColor: 'var(--accent)',
                  }}
                  className="press-tactile inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[12px] font-medium"
                >
                  <span>#{activeTag}</span>
                  <X className="h-3 w-3" />
                </button>
              )}

              {/* Active Bookmarks Chip */}
              {onlyBookmarks && (
                <button
                  type="button"
                  onClick={() => updateFilters({ filter: null })}
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    color: 'var(--accent)',
                  }}
                  className="press-tactile inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[12px] font-medium"
                >
                  <Bookmark className="h-3 w-3 fill-current" />
                  <span>{lang === 'zh' ? '仅看收藏' : 'Bookmarks Only'}</span>
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>

            {/* Recency Filter Pills */}
            <div
              className="inline-flex items-center rounded-full border p-0.5"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--hairline)',
              }}
            >
              <button
                type="button"
                onClick={() => updateFilters({ filter: onlyBookmarks ? 'bookmarks' : null })}
                style={{
                  backgroundColor: !onlyNew ? 'var(--bg)' : 'transparent',
                  color: !onlyNew ? 'var(--ink)' : 'var(--ink-secondary)',
                  boxShadow: !onlyNew ? 'var(--shadow-card)' : 'none',
                }}
                className="press-tactile rounded-full px-3 py-1 text-[12px] font-medium"
              >
                {lang === 'zh' ? '全部时间' : 'All Time'}
              </button>
              <button
                type="button"
                onClick={() => updateFilters({ filter: 'new' })}
                style={{
                  backgroundColor: onlyNew ? 'var(--bg)' : 'transparent',
                  color: onlyNew ? 'var(--ink)' : 'var(--ink-secondary)',
                  boxShadow: onlyNew ? 'var(--shadow-card)' : 'none',
                }}
                className="press-tactile inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#30d158]" />
                <span>{lang === 'zh' ? '本周上新' : 'New This Week'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Gallery Grid Content */}
        <main className="flex-1 px-4 py-7 sm:px-6">
          {filteredItems.length === 0 ? (
            <div
              className="mx-auto my-16 flex max-w-md flex-col items-center rounded-[24px] border p-10 text-center"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--hairline)',
              }}
            >
              <Bookmark className="h-7 w-7 opacity-40" style={{ color: 'var(--ink-muted)' }} />
              <h2 className="mt-4 text-[16px] font-semibold" style={{ color: 'var(--ink)' }}>
                {onlyBookmarks
                  ? lang === 'zh'
                    ? '还没有收藏的组件'
                    : 'No bookmarked components yet'
                  : lang === 'zh'
                    ? '当前筛选条件下暂无作品'
                    : 'No components match these filters'}
              </h2>
              <p className="mt-1.5 text-[13px]" style={{ color: 'var(--ink-secondary)' }}>
                {onlyBookmarks
                  ? lang === 'zh'
                    ? '悬停任意组件卡片并点击右上角书签即可收藏，方便随时回访调参。'
                    : 'Hover any component card and click the bookmark icon to save it here.'
                  : lang === 'zh'
                    ? '你可以重置筛选条件查看全部开源组件。'
                    : 'Reset active filters to browse the entire open library.'}
              </p>
              <button
                type="button"
                onClick={() => updateFilters({ section: 'all', tag: null, filter: null })}
                style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
                className="press-tactile mt-5 inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-[13px] font-medium"
              >
                {lang === 'zh' ? '查看全部作品' : 'Show All Works'}
              </button>
            </div>
          ) : isGroupedView ? (
            <div className="space-y-12">
              {groupedSections.map((group) => (
                <section key={group.section}>
                  <div className="mb-5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: group.dotColor }}
                      />
                      <h2
                        className="text-[17px] font-semibold tracking-[-0.02em] sm:text-[19px]"
                        style={{ color: 'var(--ink)' }}
                      >
                        {lang === 'zh' ? group.titleZh : group.titleEn}
                      </h2>
                      <span
                        className="tabular-nums rounded-full border px-2 py-0.5 text-[11.5px] font-medium"
                        style={{
                          backgroundColor: 'var(--surface)',
                          borderColor: 'var(--hairline)',
                          color: 'var(--ink-muted)',
                        }}
                      >
                        {group.allItems.length}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        updateFilters({
                          section: group.section,
                          tag: null,
                          filter: onlyNew ? 'new' : null,
                        })
                      }
                      style={{ color: 'var(--ink-secondary)' }}
                      className="press-tactile inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[12.5px] font-medium hover:bg-[var(--surface)] hover:text-[var(--ink)]"
                    >
                      <span>{lang === 'zh' ? '仅看此分类' : 'Filter Section'}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {group.visibleItems.map((item) => (
                      <ComponentCard key={item.slug} item={item} />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {flatVisibleItems.map((item) => (
                <ComponentCard key={item.slug} item={item} />
              ))}
            </div>
          )}

          {/* Progressive Load Sentinel & Manual Fallback */}
          {hasMore && (
            <div ref={loadMoreRef} className="mt-12 flex flex-col items-center gap-3 pb-8">
              <button
                type="button"
                onClick={() =>
                  setVisibleLimit((prev) => Math.min(filteredItems.length, prev + BATCH_SIZE))
                }
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--hairline-strong)',
                  color: 'var(--ink)',
                }}
                className="press-tactile inline-flex items-center gap-2 rounded-full border px-5 py-2 text-[13px] font-medium hover:bg-[var(--surface-hover)]"
              >
                <span>
                  {lang === 'zh'
                    ? `加载更多组件 (${visibleLimit} / ${filteredItems.length})`
                    : `Load More (${visibleLimit} / ${filteredItems.length})`}
                </span>
              </button>
            </div>
          )}

          {!hasMore && filteredItems.length > 0 && (
            <div
              className="mt-12 pb-6 text-center text-[12px] tabular-nums"
              style={{ color: 'var(--ink-muted)' }}
            >
              {lang === 'zh'
                ? `已展示全部 ${filteredItems.length} 款组件`
                : `Showing all ${filteredItems.length} components`}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default LibraryPage;
