import React from 'react';
import { Link } from 'react-router-dom';
import { ALL_CATALOG_ITEMS, APPLE_COMPONENTS, APP_SUITES, MOTION_COMPONENTS, WEB_COMPONENTS } from '../catalog';
import { useApp } from '../context/AppContext';
import { FormaWordmark } from './Navbar';

export const Footer: React.FC = () => {
  const { lang, setSearchOpen } = useApp();

  return (
    <footer
      className="border-t"
      style={{
        borderColor: 'var(--hairline)',
        backgroundColor: 'var(--bg)',
      }}
    >
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Column 1: Brand & Craft Philosophy */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center" style={{ color: 'var(--ink)' }}>
              <FormaWordmark />
            </Link>
            <p
              className="max-w-sm text-[13.5px] leading-[1.65]"
              style={{ color: 'var(--ink-secondary)' }}
            >
              {lang === 'zh'
                ? '完全开放的 Apple 级 UI/UX、单 Pass WebGL2 SDF 液态玻璃与 60fps 阻尼弹簧动效工程库。每一个组件皆为零依赖独立源码，自由调参、即刻复制落地。'
                : 'An open Apple-grade UI/UX, single-pass WebGL2 SDF Liquid Glass, and 60fps damped-spring motion engineering library. Every component ships as zero-dependency standalone source.'}
            </p>
            <div
              className="inline-flex flex-wrap items-center gap-2 pt-1 text-[11.5px] tabular-nums"
              style={{ color: 'var(--ink-muted)' }}
            >
              <span
                className="rounded-full border px-2.5 py-0.5"
                style={{ borderColor: 'var(--hairline)', backgroundColor: 'var(--surface)' }}
              >
                {lang === 'zh'
                  ? `${ALL_CATALOG_ITEMS.length} 款开源组件`
                  : `${ALL_CATALOG_ITEMS.length} Open Components`}
              </span>
              <span
                className="rounded-full border px-2.5 py-0.5"
                style={{ borderColor: 'var(--hairline)', backgroundColor: 'var(--surface)' }}
              >
                {lang === 'zh' ? '0 外部依赖' : 'Zero Dependencies'}
              </span>
              <span
                className="rounded-full border px-2.5 py-0.5"
                style={{ borderColor: 'var(--hairline)', backgroundColor: 'var(--surface)' }}
              >
                60fps · WebGL2
              </span>
            </div>
          </div>

          {/* Column 2: Explore */}
          <div className="md:col-span-3 md:col-start-7">
            <h4
              className="text-[12px] font-semibold uppercase tracking-[0.06em]"
              style={{ color: 'var(--ink)' }}
            >
              {lang === 'zh' ? '探索作品' : 'Explore'}
            </h4>
            <ul className="mt-4 space-y-2.5 text-[13.5px]">
              <li>
                <Link
                  to="/zh/library"
                  className="transition-colors hover:text-[var(--ink)]"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {lang === 'zh' ? '全部组件库' : 'Component Library'}
                  <span className="ml-1.5 tabular-nums text-[11.5px]" style={{ color: 'var(--ink-muted)' }}>
                    ({ALL_CATALOG_ITEMS.length})
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  to="/zh/library?section=apple"
                  className="transition-colors hover:text-[var(--ink)]"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {lang === 'zh' ? 'Apple UI · 液态玻璃' : 'Apple UI · Liquid Glass'}
                  <span className="ml-1.5 tabular-nums text-[11.5px]" style={{ color: 'var(--ink-muted)' }}>
                    ({APPLE_COMPONENTS.length})
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  to="/zh/library?section=motion"
                  className="transition-colors hover:text-[var(--ink)]"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {lang === 'zh' ? '60fps 动效与交互' : '60fps Motion'}
                  <span className="ml-1.5 tabular-nums text-[11.5px]" style={{ color: 'var(--ink-muted)' }}>
                    ({MOTION_COMPONENTS.length})
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  to="/zh/library?section=app"
                  className="transition-colors hover:text-[var(--ink)]"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {lang === 'zh' ? 'App & 小程序套系' : 'App Suites'}
                  <span className="ml-1.5 tabular-nums text-[11.5px]" style={{ color: 'var(--ink-muted)' }}>
                    ({APP_SUITES.length})
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  to="/zh/library?section=web"
                  className="transition-colors hover:text-[var(--ink)]"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {lang === 'zh' ? '旗舰官网整页' : 'Flagship Web Pages'}
                  <span className="ml-1.5 tabular-nums text-[11.5px]" style={{ color: 'var(--ink-muted)' }}>
                    ({WEB_COMPONENTS.length})
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  to="/kits"
                  className="transition-colors hover:text-[var(--ink)]"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {lang === 'zh' ? '场景组合套件' : 'Scene Kits'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div className="md:col-span-3">
            <h4
              className="text-[12px] font-semibold uppercase tracking-[0.06em]"
              style={{ color: 'var(--ink)' }}
            >
              {lang === 'zh' ? '工程与资源' : 'Resources'}
            </h4>
            <ul className="mt-4 space-y-2.5 text-[13.5px]">
              <li>
                <Link
                  to="/zh/spec"
                  className="transition-colors hover:text-[var(--ink)]"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {lang === 'zh' ? 'AI 设计规范指南' : 'AI Design Guide'}
                </Link>
              </li>
              <li>
                <Link
                  to="/liquid-glass"
                  className="transition-colors hover:text-[var(--ink)]"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {lang === 'zh' ? 'Liquid Glass 光学引擎' : 'Liquid Glass Tech'}
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[var(--ink)]"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  <span>{lang === 'zh' ? '快捷键与全局搜索' : 'Keyboard Shortcuts'}</span>
                  <kbd
                    className="rounded border px-1.5 py-0.5 text-[10.5px] font-medium"
                    style={{
                      borderColor: 'var(--hairline-strong)',
                      backgroundColor: 'var(--surface)',
                      color: 'var(--ink-muted)',
                    }}
                  >
                    ⌘K
                  </kbd>
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Editorial Strip */}
        <div
          className="mt-12 flex flex-col items-start justify-between gap-3 border-t pt-6 text-[12px] sm:flex-row sm:items-center"
          style={{
            borderColor: 'var(--hairline)',
            color: 'var(--ink-muted)',
          }}
        >
          <p>
            {lang === 'zh'
              ? 'Forma Studio · 开源设计工程画廊 · 遵循 90/8/2 光学与阻尼弹簧规范'
              : 'Forma Studio · Open Design Engineering Gallery · 90/8/2 Optical & Damped-Spring Craft'}
          </p>
          <p className="tabular-nums">
            {lang === 'zh' ? '完全开放 · 无需登录' : '100% Open Source · No Account Required'}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
