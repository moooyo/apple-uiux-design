import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { ALL_CATALOG_ITEMS } from '../catalog';
import { useApp } from '../context/AppContext';

export const FormaWordmark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <span className={['inline-flex items-center gap-2 select-none', className].join(' ')}>
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="2"
        y="2"
        width="20"
        height="20"
        rx="6"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <circle cx="9.5" cy="9.5" r="2.75" fill="currentColor" />
      <path
        d="M9.5 14.75H16.5M14.75 9.5H16.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
    <span
      className="text-[16px] font-semibold tracking-[-0.03em]"
      style={{ color: 'var(--ink)' }}
    >
      Forma<span style={{ color: 'var(--accent)' }}>.</span>
    </span>
  </span>
);

export const Navbar: React.FC = () => {
  const { lang, toggleLang, shellTheme, toggleShellTheme, setSearchOpen } = useApp();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    {
      to: '/zh/library',
      label: lang === 'zh' ? '组件库' : 'Library',
      count: ALL_CATALOG_ITEMS.length,
      isActive: location.pathname.startsWith('/zh/library') || location.pathname.startsWith('/library'),
    },
    {
      to: '/zh/spec',
      label: lang === 'zh' ? '设计指南' : 'Design Guide',
      isNewDot: true,
      isActive: location.pathname.startsWith('/zh/spec') || location.pathname.startsWith('/spec'),
    },
    {
      to: '/kits',
      label: lang === 'zh' ? '场景套件' : 'Scene Kits',
      isActive: location.pathname.startsWith('/kits'),
    },
    {
      to: '/liquid-glass',
      label: 'Liquid Glass',
      isActive: location.pathname.startsWith('/liquid-glass'),
    },
  ];

  return (
    <header
      className="sticky top-0 z-40 w-full border-b"
      style={{
        backgroundColor: 'var(--glass-header)',
        borderColor: 'var(--hairline)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
      }}
    >
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Minimalist Geometric Wordmark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="press-tactile inline-flex items-center rounded-lg py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          style={{ color: 'var(--ink)' }}
        >
          <FormaWordmark />
        </Link>

        {/* Center: Primary Editorial Nav Links */}
        <nav
          aria-label={lang === 'zh' ? '主导航' : 'Primary Navigation'}
          className="hidden md:flex items-center gap-1"
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              style={{
                color: link.isActive ? 'var(--ink)' : 'var(--ink-secondary)',
                backgroundColor: link.isActive ? 'var(--surface)' : 'transparent',
              }}
              className="press-tactile inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-medium tracking-[-0.01em] hover:text-[var(--ink)] hover:bg-[var(--surface)]"
            >
              <span>{link.label}</span>
              {typeof link.count === 'number' && (
                <span
                  className="tabular-nums rounded-full px-1.5 py-0.5 text-[10.5px] font-medium leading-none"
                  style={{
                    backgroundColor: link.isActive ? 'var(--bg)' : 'var(--surface)',
                    color: 'var(--ink-muted)',
                    border: '1px solid var(--hairline)',
                  }}
                >
                  {link.count}
                </span>
              )}
              {link.isNewDot && (
                <span
                  className="inline-flex items-center gap-1 text-[10px] font-semibold tracking-[0.02em]"
                  style={{ color: 'var(--accent)' }}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                  NEW
                </span>
              )}
            </Link>
          ))}
        </nav>

        {/* Right: Search + Language + Theme Controls */}
        <div className="flex items-center gap-2">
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
            <span className="hidden sm:inline">
              {lang === 'zh' ? '搜索组件' : 'Search'}
            </span>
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
            className="press-tactile inline-flex h-8 items-center justify-center rounded-full border px-2.5 text-[12px] font-medium tracking-[0.01em] hover:border-[var(--hairline-strong)]"
            aria-label={lang === 'zh' ? '切换语言为英文' : 'Switch language to Chinese'}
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

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--hairline)',
              color: 'var(--ink-card)',
            }}
            className="press-tactile md:hidden inline-flex h-8 w-8 items-center justify-center rounded-full border"
            aria-label={lang === 'zh' ? '打开导航菜单' : 'Toggle navigation menu'}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div
          className="md:hidden border-t px-4 py-3 space-y-1"
          style={{
            borderColor: 'var(--hairline)',
            backgroundColor: 'var(--bg)',
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              style={{
                color: link.isActive ? 'var(--ink)' : 'var(--ink-secondary)',
                backgroundColor: link.isActive ? 'var(--surface)' : 'transparent',
              }}
              className="flex items-center justify-between rounded-[12px] px-3 py-2.5 text-[14px] font-medium"
            >
              <span className="inline-flex items-center gap-2">
                {link.label}
                {link.isNewDot && (
                  <span
                    className="inline-flex items-center gap-1 text-[10px] font-semibold"
                    style={{ color: 'var(--accent)' }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: 'var(--accent)' }}
                    />
                    NEW
                  </span>
                )}
              </span>
              {typeof link.count === 'number' && (
                <span
                  className="tabular-nums text-[12px]"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {link.count}
                </span>
              )}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
