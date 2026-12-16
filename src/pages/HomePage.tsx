import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Layers,
  Moon,
  Sliders,
  Sparkles,
  Sun,
  Terminal,
  Zap,
} from 'lucide-react';
import {
  ALL_CATALOG_ITEMS,
  APPLE_COMPONENTS,
  APP_SUITES,
  MOTION_COMPONENTS,
  getMetaBySlug,
  getNewItems,
  useCatalogItem,
} from '../catalog';
import { ComponentCard } from '../components/ComponentCard';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { SandboxFrame } from '../components/SandboxFrame';
import { useApp } from '../context/AppContext';
import { SCENE_KITS } from '../data/guidesAndKits';
import type { CatalogMeta, StageTheme } from '../engine/types';

const FEATURED_SLUGS = [
  'apple-glass-dock',
  'apple-glass-share-sheet',
  'motion-dynamic-island',
  'motion-specular-bento',
  'motion-ai-thinking-pill',
];

const WORKBENCH_MOTION_SLUGS = [
  'motion-dynamic-island',
  'motion-specular-bento',
  'motion-ai-thinking-pill',
  'motion-spotlight-nav',
];

const WORKBENCH_APPLE_SLUGS = [
  'apple-glass-dock',
  'apple-glass-share-sheet',
  'apple-glass-volume-capsule',
  'apple-glass-flight-island',
];

interface HeroMosaicTileProps {
  item: CatalogMeta;
}

const HeroMosaicTile: React.FC<HeroMosaicTileProps> = ({ item }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const isDark = item.defaultStageTheme === 'dark';

  return (
    <div
      className={[
        'relative h-[108px] w-[176px] sm:h-[124px] sm:w-[202px] shrink-0 overflow-hidden rounded-[16px] border',
        isDark
          ? 'border-white/10 bg-[#0b0b0e]'
          : 'border-black/8 bg-[#f2f2f7]',
      ].join(' ')}
    >
      {!imgFailed ? (
        <img
          src={`${import.meta.env.BASE_URL}covers/${item.slug}.webp`}
          alt=""
          loading="lazy"
          decoding="async"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover opacity-90"
        />
      ) : (
        <div
          className={[
            'flex h-full w-full flex-col justify-between p-3',
            isDark
              ? 'bg-gradient-to-br from-[#16161b] via-[#0e0e12] to-[#050507]'
              : 'bg-gradient-to-br from-[#ffffff] via-[#f4f4f8] to-[#e9e9f0]',
          ].join(' ')}
        >
          <div className="flex items-center justify-between">
            <span
              className="h-2 w-2 rounded-full"
              style={{
                backgroundColor:
                  item.section === 'apple'
                    ? '#007aff'
                    : item.section === 'app'
                      ? '#34c759'
                      : '#0284c7',
              }}
            />
            <span
              className={[
                'h-2.5 w-10 rounded-full',
                isDark ? 'bg-white/10' : 'bg-black/8',
              ].join(' ')}
            />
          </div>
          <div
            className={[
              'mx-auto h-7 w-24 rounded-full border backdrop-blur-sm',
              isDark
                ? 'border-white/15 bg-white/[0.06]'
                : 'border-black/10 bg-white/80',
            ].join(' ')}
          />
          <div
            className={[
              'truncate text-[10px] font-medium tracking-[-0.01em]',
              isDark ? 'text-white/55' : 'text-black/50',
            ].join(' ')}
          >
            {item.titleEn}
          </div>
        </div>
      )}
    </div>
  );
};

interface FaqItem {
  qZh: string;
  qEn: string;
  aZh: string;
  aEn: string;
}

const TECHNICAL_FAQS: FaqItem[] = [
  {
    qZh: '如何将组件集成到 React、Next.js、Vue 或原生 HTML 项目中？',
    qEn: 'How do I integrate components into React, Next.js, Vue, or vanilla HTML?',
    aZh: '每个组件都在详情工作台提供完整的单文件 HTML/CSS/JS 源码与结构化 AI 集成提示词。你可以直接复制独立代码运行，或将 AI 提示词粘贴至 Cursor / Claude Code，按你的项目技术栈与设计 Token 一键转换为类型安全的 React / Vue 组件。',
    aEn: 'Every component ships with standalone zero-dependency HTML/CSS/JS source plus a structured AI integration prompt. Drop it directly into any page or hand the prompt bundle to Cursor / Claude Code to adapt cleanly into typed React, Next.js, or Vue components.',
  },
  {
    qZh: '单 Pass WebGL2 SDF 液态玻璃是如何实现的？浏览器不支持怎么办？',
    qEn: 'How does single-pass WebGL2 SDF Liquid Glass work, and what about fallback?',
    aZh: '液态玻璃组件使用解析 SDF（Signed Distance Field）在单个片元着色器中完成圆角胶囊融合（Smooth-Min）、凸面折射、1.12/1.00/0.88 三通道克制色散与双方向 Fresnel 边缘高光，同时使用 DPR 感知离屏 2D Canvas 烘焙文字纹理。若目标环境关闭 WebGL2，可平滑降级至 CSS backdrop-filter 磨砂材质。',
    aEn: 'Our Liquid Glass widgets evaluate analytical SDFs in a single fragment pass for smooth-min pill fusion, convex normal refraction, restrained 1.12/1.00/0.88 RGB edge dispersion, and dual Fresnel specular rims over DPR-aware offscreen 2D canvas textures, degrading cleanly to CSS backdrop-filter where WebGL2 is disabled.',
  },
  {
    qZh: '组件库是否有任何运行时依赖、权限限制或使用门槛？',
    qEn: 'Are there any runtime dependencies, accounts, or usage restrictions?',
    aZh: '完全没有。Forma Studio 是 100% 开放的 Clean-Room 开源设计工程库，所有组件、4 屏 App 套系、实时调参工作台与场景套件均可直接浏览、调试和导出，无需登录且零外部第三方运行时依赖。',
    aEn: 'None at all. Forma Studio is a 100% open clean-room design engineering library. Every component, 4-screen App suite, live parameter workbench, and scene kit is completely unlocked with zero external runtime dependencies.',
  },
  {
    qZh: '动效如何保证 60fps 流畅度与低端设备兼容性？',
    qEn: 'How is 60fps motion smoothness guaranteed across devices?',
    aZh: '所有微交互均采用速度连续的阻尼弹簧积分器（stiffness 260–340 / damping 22–28），仅对 GPU 合成属性（transform、opacity）施加动画以杜绝 Layout Thrashing；列表画廊默认展示轻量 WebP 静态封面，仅在指针悬停或进入视口时按需挂载实时沙箱，并全面响应 prefers-reduced-motion。',
    aEn: 'Every interaction uses velocity-preserving damped spring physics animating strictly GPU-composited transform and opacity properties. Gallery browsing serves crisp static WebP posters and mounts live sandboxes lazily on hover or intersection, while respecting prefers-reduced-motion.',
  },
  {
    qZh: '在详情工作台调节的参数会同步到导出的代码和 AI 提示词吗？',
    qEn: 'Do live parameter adjustments sync into exported code and AI prompts?',
    aZh: '会的。你在工作台中实时调整的每一个滑块、颜色、圆角、倍率与明暗舞台主题都会通过 postMessage 即时反映在沙箱中，并自动写入导出的单文件源码与 AI 集成提示词 JSON 配置块。',
    aEn: 'Yes. Every slider, color swatch, toggle, speed multiplier, and stage theme you tune streams live via postMessage and is serialized straight into the exported standalone HTML and AI integration prompt.',
  },
];

export const HomePage: React.FC = () => {
  const { lang } = useApp();

  // Workbench state
  const [wbMode, setWbMode] = useState<'motion' | 'apple'>('apple');
  const [wbStep, setWbStep] = useState<number>(0);
  const [wbIndex, setWbIndex] = useState<number>(0);
  const [wbSpeed, setWbSpeed] = useState<number>(1);
  const [wbThemeOverride, setWbThemeOverride] = useState<StageTheme | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const newItemsCount = useMemo(() => getNewItems().length, []);

  // Mosaic rows (3 staggered rows mixing light & dark tiles)
  const mosaicRows = useMemo(() => {
    const pool = ALL_CATALOG_ITEMS.slice(0, 36);
    if (pool.length === 0) return [[], [], []] as CatalogMeta[][];
    const rowSize = 10;
    const makeRow = (offset: number) => {
      const items: CatalogMeta[] = [];
      for (let i = 0; i < rowSize; i++) {
        items.push(pool[(offset + i) % pool.length]);
      }
      return [...items, ...items];
    };
    return [makeRow(0), makeRow(8), makeRow(16)];
  }, []);

  // Featured 5-column flagship showcase
  const featuredItems = useMemo(() => {
    const picked: CatalogMeta[] = [];
    const seen = new Set<string>();
    for (const slug of FEATURED_SLUGS) {
      const found = getMetaBySlug(slug);
      if (found && !seen.has(found.slug)) {
        picked.push(found);
        seen.add(found.slug);
      }
    }
    for (const item of ALL_CATALOG_ITEMS) {
      if (picked.length >= 5) break;
      if (!seen.has(item.slug)) {
        picked.push(item);
        seen.add(item.slug);
      }
    }
    return picked;
  }, []);

  // Workbench selectable tabs per mode
  const wbItems = useMemo<CatalogMeta[]>(() => {
    const preferred = wbMode === 'apple' ? WORKBENCH_APPLE_SLUGS : WORKBENCH_MOTION_SLUGS;
    const fallbackPool = wbMode === 'apple' ? APPLE_COMPONENTS : MOTION_COMPONENTS;
    const picked: CatalogMeta[] = [];
    const seen = new Set<string>();

    for (const slug of preferred) {
      const found = fallbackPool.find((c) => c.slug === slug);
      if (found && !seen.has(found.slug)) {
        picked.push(found);
        seen.add(found.slug);
      }
    }
    for (const c of fallbackPool) {
      if (picked.length >= 4) break;
      if (!seen.has(c.slug)) {
        picked.push(c);
        seen.add(c.slug);
      }
    }
    return picked;
  }, [wbMode]);

  const activeWbItem = wbItems[Math.min(wbIndex, Math.max(0, wbItems.length - 1))];
  const { item: activeWbFullItem } = useCatalogItem(activeWbItem?.slug);
  const activeWbTheme: StageTheme =
    wbThemeOverride ?? activeWbItem?.defaultStageTheme ?? 'dark';

  const handleModeSwitch = (mode: 'motion' | 'apple') => {
    setWbMode(mode);
    setWbIndex(0);
    setWbThemeOverride(null);
  };

  const handleTabSelect = (idx: number) => {
    setWbIndex(idx);
    setWbThemeOverride(null);
  };

  const workflowSteps = [
    {
      num: '01',
      icon: Sliders,
      titleZh: '实时调节手感与参数',
      titleEn: 'Tune Physics & Optics Live',
      descZh: '在真实 60fps 沙箱中微调阻尼弹簧、折射强度、倍速（0.5×–1.5×）与明暗硬件舞台，所见即所得。',
      descEn: 'Dial spring stiffness, refraction bevels, playback speed (0.5×–1.5×), and light/dark OLED stages directly in real time.',
    },
    {
      num: '02',
      icon: Terminal,
      titleZh: '一键复制 AI 提示词或单文件源码',
      titleEn: 'Copy AI Prompt or Standalone Source',
      descZh: '当前调参配置自动序列化为结构化 AI 提示词包与独立 HTML/CSS/JS 文件，完美契合 Cursor / Claude Code 工作流。',
      descEn: 'Your tuned parameters serialize automatically into structured AI prompt bundles and standalone HTML/CSS/JS ready for Cursor or Claude Code.',
    },
    {
      num: '03',
      icon: Zap,
      titleZh: '零依赖直接落地项目',
      titleEn: 'Ship with Zero Dependencies',
      descZh: '无第三方动效包锁死、无框架绑定。原生 GPU 合成变换与 WebGL2 单 Pass 着色器让每一帧都稳定流畅。',
      descEn: 'No heavy animation runtimes or vendor lock-in. Pure GPU-composited transforms and single-pass WebGL2 shaders run cleanly anywhere.',
    },
  ];

  const compatStack = ['React', 'Next.js', 'Vue', 'Vanilla HTML', 'WebGL2'];

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--bg)', color: 'var(--ink)' }}>
      <Navbar />

      <main className="flex-1">
        {/* ================= HERO SECTION ================= */}
        <section className="relative overflow-hidden border-b" style={{ borderColor: 'var(--hairline)' }}>
          {/* Diagonal Animated Component Mosaic Backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.42]"
          >
            <div className="absolute -inset-x-24 -top-12 flex flex-col gap-3.5 -rotate-6 scale-105">
              {mosaicRows.map((row, rIdx) => (
                <div
                  key={rIdx}
                  className={[
                    'flex w-max gap-3.5',
                    rIdx % 2 === 0 ? 'animate-marquee-left' : 'animate-marquee-right',
                  ].join(' ')}
                >
                  {row.map((item, cIdx) => (
                    <HeroMosaicTile key={`${rIdx}-${cIdx}-${item.slug}`} item={item} />
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Radial + Vertical Optical Vignette for Razor-Sharp Readability */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 72% 68% at 50% 48%, var(--bg) 34%, transparent 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(to bottom, var(--bg) 0%, transparent 18%, transparent 72%, var(--bg) 100%)',
            }}
          />

          {/* Centered Hero Editorial Content */}
          <div className="relative z-10 mx-auto flex max-w-[960px] flex-col items-center px-4 pt-20 pb-20 text-center sm:px-6 sm:pt-28 sm:pb-24">
            {/* Floating Update Pill */}
            <Link
              to="/zh/library?filter=new"
              className="press-tactile inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium backdrop-blur-xl"
              style={{
                backgroundColor: 'var(--glass-header)',
                borderColor: 'var(--hairline-strong)',
                color: 'var(--ink-card)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <span className="h-2 w-2 rounded-full bg-[#30d158]" />
              <span className="tabular-nums">
                {lang === 'zh'
                  ? `+${newItemsCount} 本周上新 · 共 ${ALL_CATALOG_ITEMS.length} 款开源组件`
                  : `+${newItemsCount} New This Week · ${ALL_CATALOG_ITEMS.length} Open Components`}
              </span>
              <ArrowRight className="h-3.5 w-3.5 opacity-60" />
            </Link>

            {/* 52-60px Two-Line Display Headline */}
            <h1
              className="mt-7 text-[38px] font-semibold leading-[1.06] tracking-[-0.03em] sm:text-[52px] lg:text-[60px]"
              style={{ color: 'var(--ink)' }}
            >
              {lang === 'zh' ? (
                <>
                  Apple 级液态玻璃与
                  <br />
                  60fps 精密动效组件库
                </>
              ) : (
                <>
                  Apple-Grade Liquid Glass &amp;
                  <br />
                  60fps Motion Engineering
                </>
              )}
            </h1>

            {/* Concise Subtitle */}
            <p
              className="mt-5 max-w-[600px] text-[15.5px] leading-[1.6] sm:text-[17px]"
              style={{ color: 'var(--ink-secondary)' }}
            >
              {lang === 'zh'
                ? '单 Pass WebGL2 SDF 光学折射、阻尼弹簧微交互与 4 屏移动端套系。全部开源、实时调参、零依赖一键复制到你的项目。'
                : 'Single-pass WebGL2 SDF refraction, damped-spring micro-interactions, and 4-screen mobile suites. 100% open, live-tunable, and zero-dependency.'}
            </p>

            {/* Dual Pill CTAs */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/zh/library"
                className="press-tactile inline-flex h-11 items-center gap-2 rounded-full px-6 text-[14px] font-medium tracking-[-0.01em]"
                style={{
                  backgroundColor: 'var(--ink)',
                  color: 'var(--bg)',
                }}
              >
                <span>{lang === 'zh' ? '浏览全部组件' : 'Browse All Components'}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="/liquid-glass"
                className="press-tactile inline-flex h-11 items-center gap-2 rounded-full border px-6 text-[14px] font-medium tracking-[-0.01em] backdrop-blur-xl hover:bg-[var(--surface)]"
                style={{
                  backgroundColor: 'var(--glass-header)',
                  borderColor: 'var(--hairline-strong)',
                  color: 'var(--ink)',
                }}
              >
                <Sparkles className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                <span>{lang === 'zh' ? '探索 Liquid Glass' : 'Explore Liquid Glass'}</span>
              </Link>
            </div>

            {/* Compatibility Pill Bar */}
            <div
              className="mt-9 inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 rounded-full border px-4 py-1.5 text-[12px] font-medium backdrop-blur-md"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--hairline)',
                color: 'var(--ink-secondary)',
              }}
            >
              {compatStack.map((tech, idx) => (
                <React.Fragment key={tech}>
                  <span>{tech}</span>
                  {idx < compatStack.length - 1 && (
                    <span className="opacity-35" aria-hidden="true">
                      ·
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>

        {/* ================= FEATURED SHOWCASE ROW (5-COLUMN) ================= */}
        <section className="mx-auto max-w-[1440px] px-4 pt-16 pb-8 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-[12px] font-medium" style={{ color: 'var(--accent)' }}>
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
                <span>{lang === 'zh' ? '旗舰交互精选' : 'Flagship Selection'}</span>
              </div>
              <h2
                className="mt-1 text-[22px] font-semibold tracking-[-0.025em] sm:text-[26px]"
                style={{ color: 'var(--ink)' }}
              >
                {lang === 'zh' ? '悬停即可实时把玩 60fps 原生手感' : 'Hover Any Tile for Live 60fps Physics'}
              </h2>
            </div>

            <Link
              to="/zh/library"
              className="press-tactile inline-flex shrink-0 items-center gap-1 rounded-full border px-3.5 py-1.5 text-[13px] font-medium hover:bg-[var(--surface)]"
              style={{ borderColor: 'var(--hairline)', color: 'var(--ink-card)' }}
            >
              <span>{lang === 'zh' ? '浏览全部' : 'View All'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {featuredItems.map((item) => (
              <ComponentCard key={item.slug} item={item} />
            ))}
          </div>
        </section>

        {/* ================= APP & MINI-PROGRAM 4-SCREEN SUITES ROW ================= */}
        {APP_SUITES.length > 0 && (
          <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <div
                  className="flex items-center gap-2 text-[12px] font-medium"
                  style={{ color: 'var(--accent-green)' }}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: 'var(--accent-green)' }}
                  />
                  <span>{lang === 'zh' ? 'App & 小程序多屏设计系统' : 'Multi-Screen Mobile Suites'}</span>
                </div>
                <h2
                  className="mt-1 text-[22px] font-semibold tracking-[-0.025em] sm:text-[26px]"
                  style={{ color: 'var(--ink)' }}
                >
                  {lang === 'zh' ? '4 屏联动完整业务画布' : 'Cohesive 4-Screen App Canvases'}
                </h2>
              </div>

              <Link
                to="/zh/library?section=app"
                className="press-tactile inline-flex shrink-0 items-center gap-1 rounded-full border px-3.5 py-1.5 text-[13px] font-medium hover:bg-[var(--surface)]"
                style={{ borderColor: 'var(--hairline)', color: 'var(--ink-card)' }}
              >
                <span>{lang === 'zh' ? '全部 App 套系' : 'All App Suites'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
              {APP_SUITES.slice(0, 4).map((suite) => (
                <ComponentCard key={suite.slug} item={suite} />
              ))}
            </div>
          </section>
        )}

        {/* ================= INTERACTIVE 3-STEP MINI-WORKBENCH ================= */}
        {activeWbItem && (
          <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8">
            <div
              className="overflow-hidden rounded-[28px] border"
              style={{
                backgroundColor: 'var(--bg)',
                borderColor: 'var(--hairline)',
                boxShadow: 'var(--shadow-studio)',
              }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left Column: Mode Switcher + 3 Clickable Workflow Steps */}
                <div
                  className="flex flex-col justify-between border-b p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0"
                  style={{ borderColor: 'var(--hairline)' }}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span
                        className="text-[12px] font-semibold uppercase tracking-[0.06em]"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        {lang === 'zh' ? '实时工程工作台' : 'Live Studio Workbench'}
                      </span>

                      {/* Mode Switcher Pill */}
                      <div
                        className="inline-flex rounded-full border p-0.5"
                        style={{
                          backgroundColor: 'var(--surface)',
                          borderColor: 'var(--hairline)',
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => handleModeSwitch('motion')}
                          style={{
                            backgroundColor: wbMode === 'motion' ? 'var(--bg)' : 'transparent',
                            color: wbMode === 'motion' ? 'var(--ink)' : 'var(--ink-secondary)',
                            boxShadow: wbMode === 'motion' ? 'var(--shadow-card)' : 'none',
                          }}
                          className="press-tactile rounded-full px-3 py-1 text-[12px] font-medium"
                        >
                          {lang === 'zh' ? 'UI 动效' : 'UI Motion'}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleModeSwitch('apple')}
                          style={{
                            backgroundColor: wbMode === 'apple' ? 'var(--bg)' : 'transparent',
                            color: wbMode === 'apple' ? 'var(--ink)' : 'var(--ink-secondary)',
                            boxShadow: wbMode === 'apple' ? 'var(--shadow-card)' : 'none',
                          }}
                          className="press-tactile rounded-full px-3 py-1 text-[12px] font-medium"
                        >
                          {lang === 'zh' ? 'Apple 液态玻璃' : 'Apple Liquid Glass'}
                        </button>
                      </div>
                    </div>

                    <h2
                      className="mt-4 text-[24px] font-semibold leading-[1.2] tracking-[-0.025em] sm:text-[28px]"
                      style={{ color: 'var(--ink)' }}
                    >
                      {lang === 'zh'
                        ? '从调参到代码落地，只需三步'
                        : 'From Live Tuning to Production in Three Steps'}
                    </h2>

                    {/* 3 Clickable Workflow Steps */}
                    <div className="mt-6 space-y-2.5">
                      {workflowSteps.map((step, idx) => {
                        const isActive = wbStep === idx;
                        const Icon = step.icon;
                        return (
                          <button
                            key={step.num}
                            type="button"
                            onClick={() => {
                              setWbStep(idx);
                              if (idx === 0) setWbSpeed(1);
                              if (idx === 1) setWbSpeed(0.5);
                              if (idx === 2) setWbSpeed(1.5);
                            }}
                            style={{
                              backgroundColor: isActive ? 'var(--surface)' : 'transparent',
                              borderColor: isActive ? 'var(--hairline-strong)' : 'transparent',
                            }}
                            className="press-tactile w-full rounded-[16px] border p-4 text-left transition-colors hover:bg-[var(--surface)]"
                          >
                            <div className="flex items-start gap-3.5">
                              <span
                                className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold tabular-nums"
                                style={{
                                  backgroundColor: isActive ? 'var(--ink)' : 'var(--surface-hover)',
                                  color: isActive ? 'var(--bg)' : 'var(--ink-secondary)',
                                }}
                              >
                                {step.num}
                              </span>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2">
                                  <Icon
                                    className="h-3.5 w-3.5 shrink-0"
                                    style={{
                                      color: isActive ? 'var(--accent)' : 'var(--ink-muted)',
                                    }}
                                  />
                                  <span
                                    className="text-[14px] font-medium tracking-[-0.01em]"
                                    style={{ color: 'var(--ink)' }}
                                  >
                                    {lang === 'zh' ? step.titleZh : step.titleEn}
                                  </span>
                                </div>
                                <p
                                  className="mt-1.5 text-[12.5px] leading-[1.55]"
                                  style={{ color: 'var(--ink-secondary)' }}
                                >
                                  {lang === 'zh' ? step.descZh : step.descEn}
                                </p>
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Quick Open in Full Studio */}
                  <div className="mt-6 pt-4 border-t flex items-center justify-between gap-3" style={{ borderColor: 'var(--hairline)' }}>
                    <div className="min-w-0">
                      <div className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                        {lang === 'zh' ? '当前舞台组件' : 'Active Stage Component'}
                      </div>
                      <div className="truncate text-[13.5px] font-medium" style={{ color: 'var(--ink)' }}>
                        {lang === 'zh' ? activeWbItem.titleZh : activeWbItem.titleEn}
                      </div>
                    </div>
                    <Link
                      to={`/design/${activeWbItem.slug}`}
                      className="press-tactile inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-medium"
                      style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
                    >
                      <span>{lang === 'zh' ? '进入完整工作台' : 'Open in Studio'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>

                {/* Right Column: macOS Window Chrome + Live Interactive SandboxFrame */}
                <div
                  className="flex flex-col lg:col-span-7"
                  style={{ backgroundColor: 'var(--surface)' }}
                >
                  {/* macOS Window Chrome Header */}
                  <div
                    className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3"
                    style={{
                      borderColor: 'var(--hairline)',
                      backgroundColor: 'var(--bg)',
                    }}
                  >
                    {/* Traffic Light Dots + Component Tabs */}
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="hidden sm:flex items-center gap-1.5" aria-hidden="true">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/90" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/90" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/90" />
                      </div>
                      <div className="flex items-center gap-1 overflow-x-auto">
                        {wbItems.map((comp, idx) => {
                          const selected = idx === wbIndex;
                          return (
                            <button
                              key={comp.slug}
                              type="button"
                              onClick={() => handleTabSelect(idx)}
                              style={{
                                backgroundColor: selected ? 'var(--surface)' : 'transparent',
                                color: selected ? 'var(--ink)' : 'var(--ink-secondary)',
                                borderColor: selected ? 'var(--hairline-strong)' : 'transparent',
                              }}
                              className="press-tactile shrink-0 rounded-full border px-2.5 py-1 text-[11.5px] font-medium hover:text-[var(--ink)]"
                            >
                              {lang === 'zh' ? comp.titleZh : comp.titleEn}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Speed (0.5x / 1x / 1.5x) & Stage Theme Toggle */}
                    <div className="flex items-center gap-1.5">
                      <div
                        className="inline-flex items-center rounded-full border p-0.5 tabular-nums"
                        style={{
                          borderColor: 'var(--hairline)',
                          backgroundColor: 'var(--surface)',
                        }}
                      >
                        {[0.5, 1, 1.5].map((spd) => {
                          const active = wbSpeed === spd;
                          return (
                            <button
                              key={spd}
                              type="button"
                              onClick={() => setWbSpeed(spd)}
                              style={{
                                backgroundColor: active ? 'var(--bg)' : 'transparent',
                                color: active ? 'var(--ink)' : 'var(--ink-secondary)',
                              }}
                              className="press-tactile rounded-full px-2 py-0.5 text-[11px] font-medium"
                            >
                              {spd}×
                            </button>
                          );
                        })}
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setWbThemeOverride(activeWbTheme === 'dark' ? 'light' : 'dark')
                        }
                        style={{
                          borderColor: 'var(--hairline)',
                          backgroundColor: 'var(--surface)',
                          color: 'var(--ink-card)',
                        }}
                        className="press-tactile inline-flex h-7 w-7 items-center justify-center rounded-full border"
                        aria-label={
                          activeWbTheme === 'dark'
                            ? lang === 'zh'
                              ? '切换浅色舞台'
                              : 'Switch to light stage'
                            : lang === 'zh'
                              ? '切换暗黑舞台'
                              : 'Switch to dark stage'
                        }
                      >
                        {activeWbTheme === 'dark' ? (
                          <Sun className="h-3.5 w-3.5" />
                        ) : (
                          <Moon className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Interactive Stage Area */}
                  <div
                    className={[
                      'relative h-[380px] sm:h-[440px] lg:h-full lg:min-h-[460px] w-full overflow-hidden',
                      activeWbTheme === 'dark' ? 'bg-[#050507]' : 'bg-[#f5f5f7]',
                    ].join(' ')}
                  >
                    {activeWbFullItem ? (
                      <SandboxFrame
                        item={activeWbFullItem}
                        stageTheme={activeWbTheme}
                        speed={wbSpeed}
                        interactive
                        className="h-full w-full"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <img
                          src={`${import.meta.env.BASE_URL}covers/${activeWbItem.slug}.webp`}
                          alt={activeWbItem.titleEn}
                          className="h-full w-full object-cover opacity-80"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ================= CURATED SCENE KITS PREVIEW ================= */}
        <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <div
                className="flex items-center gap-2 text-[12px] font-medium"
                style={{ color: 'var(--ink-muted)' }}
              >
                <Layers className="h-3.5 w-3.5" />
                <span>{lang === 'zh' ? '场景组合套件' : 'Curated Scene Kits'}</span>
              </div>
              <h2
                className="mt-1 text-[22px] font-semibold tracking-[-0.025em] sm:text-[26px]"
                style={{ color: 'var(--ink)' }}
              >
                {lang === 'zh'
                  ? '按业务场景编排的成套交互组合'
                  : 'Cohesive Component Sets Built to Ship Together'}
              </h2>
            </div>

            <Link
              to="/kits"
              className="press-tactile inline-flex shrink-0 items-center gap-1 rounded-full border px-3.5 py-1.5 text-[13px] font-medium hover:bg-[var(--surface)]"
              style={{ borderColor: 'var(--hairline)', color: 'var(--ink-card)' }}
            >
              <span>{lang === 'zh' ? '查看全部套件' : 'Explore All Kits'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
            {SCENE_KITS.map((kit) => (
              <Link
                key={kit.id}
                to="/kits"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--hairline)',
                }}
                className="press-tactile group flex flex-col justify-between rounded-[20px] border p-5 transition-all hover:border-[var(--hairline-strong)]"
              >
                <div>
                  <span
                    className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium"
                    style={{
                      backgroundColor: 'var(--bg)',
                      borderColor: 'var(--hairline)',
                      color: 'var(--accent)',
                    }}
                  >
                    {lang === 'zh' ? kit.badgeZh : kit.badgeEn}
                  </span>
                  <h3
                    className="mt-3.5 text-[16px] font-semibold tracking-[-0.015em] group-hover:text-[var(--accent)] transition-colors"
                    style={{ color: 'var(--ink)' }}
                  >
                    {lang === 'zh' ? kit.titleZh : kit.titleEn}
                  </h3>
                  <p
                    className="mt-2 text-[13px] leading-[1.6]"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {lang === 'zh' ? kit.subtitleZh : kit.subtitleEn}
                  </p>
                </div>

                <div
                  className="mt-5 flex items-center justify-between border-t pt-3.5 text-[12px] font-medium"
                  style={{ borderColor: 'var(--hairline)', color: 'var(--ink-card)' }}
                >
                  <span className="tabular-nums" style={{ color: 'var(--ink-muted)' }}>
                    {lang === 'zh'
                      ? `含 ${kit.slugs.length} 个精选组件`
                      : `${kit.slugs.length} Components`}
                  </span>
                  <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    {lang === 'zh' ? '查看组合' : 'Open Kit'}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ================= TECHNICAL & INTEGRATION FAQ ACCORDION ================= */}
        <section className="mx-auto max-w-[880px] px-4 pt-12 pb-24 sm:px-6 lg:px-8">
          <div className="text-center">
            <span
              className="text-[12px] font-semibold uppercase tracking-[0.06em]"
              style={{ color: 'var(--ink-muted)' }}
            >
              {lang === 'zh' ? '工程与集成问答' : 'Technical & Integration FAQ'}
            </span>
            <h2
              className="mt-2 text-[24px] font-semibold tracking-[-0.025em] sm:text-[30px]"
              style={{ color: 'var(--ink)' }}
            >
              {lang === 'zh' ? '关于架构、渲染与落地' : 'Architecture, Rendering & Integration'}
            </h2>
          </div>

          <div
            className="mt-8 divide-y rounded-[20px] border"
            style={{
              borderColor: 'var(--hairline)',
              backgroundColor: 'var(--bg)',
            }}
          >
            {TECHNICAL_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} style={{ borderColor: 'var(--hairline)' }}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4.5 text-left transition-colors hover:bg-[var(--surface)]/60"
                  >
                    <span
                      className="text-[14.5px] font-medium tracking-[-0.01em]"
                      style={{ color: 'var(--ink)' }}
                    >
                      {lang === 'zh' ? faq.qZh : faq.qEn}
                    </span>
                    <ChevronDown
                      className={[
                        'h-4 w-4 shrink-0 transition-transform duration-200',
                        isOpen ? 'rotate-180' : '',
                      ].join(' ')}
                      style={{ color: 'var(--ink-muted)' }}
                    />
                  </button>
                  {isOpen && (
                    <div
                      className="px-5 pb-5 text-[13.5px] leading-[1.7]"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {lang === 'zh' ? faq.aZh : faq.aEn}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default HomePage;
