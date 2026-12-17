import React, { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  Download,
  Globe,
  Layers,
  Maximize2,
  Minimize2,
  Minus,
  Monitor,
  Moon,
  PanelRightClose,
  PanelRightOpen,
  Plus,
  RotateCcw,
  Share2,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Sun,
} from 'lucide-react';
import { ALL_CATALOG_ITEMS, isAppSuite, preloadItemBySlug, useCatalogItem } from '../catalog';
import {
  buildAiPromptBundle,
  buildStandaloneHtml,
  getDefaultParams,
} from '../engine/sandboxBuilder';
import type { ComponentItem, ParamDefinition, StageTheme } from '../engine/types';
import { useApp } from '../context/AppContext';

const AppCanvasStudioPage = lazy(() =>
  import('./AppCanvasStudioPage').then((m) => ({ default: m.AppCanvasStudioPage }))
);

type InspectorTab = 'prompt' | 'code' | 'notes' | 'spec';

const SPEEDS = [0.5, 1, 1.5] as const;

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

const ComponentWorkbench: React.FC<{ item: ComponentItem }> = ({ item }) => {
  const navigate = useNavigate();
  const { lang, toggleLang, shellTheme, toggleShellTheme, toggleBookmark, isBookmarked } = useApp();

  const [params, setParams] = useState<Record<string, number | string | boolean>>(() =>
    getDefaultParams(item)
  );
  const [stageTheme, setStageTheme] = useState<StageTheme>(item.defaultStageTheme);
  const [speed, setSpeed] = useState<number>(1);
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [zoom, setZoom] = useState<number>(100);
  const [fullscreen, setFullscreen] = useState<boolean>(false);
  const [inspectorOpen, setInspectorOpen] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<InspectorTab>('prompt');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  // Reset workbench state when switching components
  useEffect(() => {
    setParams(getDefaultParams(item));
    setStageTheme(item.defaultStageTheme);
    setSpeed(1);
    setZoom(100);
  }, [item]);

  // Build initial HTML once per slug so subsequent updates flow cleanly over postMessage with zero flicker
  const initialHtml = useMemo(
    () => buildStandaloneHtml(item, getDefaultParams(item), item.defaultStageTheme, 1),
    [item]
  );

  const postMessageToFrame = useCallback((payload: Record<string, unknown>) => {
    try {
      iframeRef.current?.contentWindow?.postMessage({ source: 'forma-studio', ...payload }, '*');
    } catch {
      // ignore initial load race
    }
  }, []);

  useEffect(() => {
    postMessageToFrame({ type: 'SET_PARAMS', params });
  }, [params, postMessageToFrame]);

  useEffect(() => {
    postMessageToFrame({ type: 'SET_THEME', theme: stageTheme });
  }, [stageTheme, postMessageToFrame]);

  useEffect(() => {
    postMessageToFrame({ type: 'SET_SPEED', speed });
  }, [speed, postMessageToFrame]);

  const handleIframeLoad = useCallback(() => {
    postMessageToFrame({
      type: 'RESET',
      params,
      theme: stageTheme,
      speed,
    });
  }, [params, stageTheme, speed, postMessageToFrame]);

  // Prev / Next catalog pager + keyboard ArrowLeft / ArrowRight
  const currentIdx = useMemo(
    () => ALL_CATALOG_ITEMS.findIndex((c) => c.slug === item.slug),
    [item.slug]
  );
  const prevItem =
    currentIdx > 0
      ? ALL_CATALOG_ITEMS[currentIdx - 1]
      : ALL_CATALOG_ITEMS[ALL_CATALOG_ITEMS.length - 1];
  const nextItem =
    currentIdx >= 0 && currentIdx < ALL_CATALOG_ITEMS.length - 1
      ? ALL_CATALOG_ITEMS[currentIdx + 1]
      : ALL_CATALOG_ITEMS[0];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'ArrowLeft' && prevItem) {
        e.preventDefault();
        navigate(`/design/${prevItem.slug}`);
      } else if (e.key === 'ArrowRight' && nextItem) {
        e.preventDefault();
        navigate(`/design/${nextItem.slug}`);
      } else if (e.key === 'Escape' && fullscreen) {
        setFullscreen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [prevItem, nextItem, navigate, fullscreen]);

  const flashCopied = (key: string) => {
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((curr) => (curr === key ? null : curr));
    }, 1800);
  };

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      flashCopied(key);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      flashCopied(key);
    }
  };

  const updateParam = (key: string, value: number | string | boolean) => {
    setParams((prev) => ({ ...prev, [key]: value }));
  };

  const resetParams = () => {
    const defaults = getDefaultParams(item);
    setParams(defaults);
    postMessageToFrame({ type: 'RESET', params: defaults, theme: stageTheme, speed });
  };

  const aiPrompt = useMemo(
    () => buildAiPromptBundle(item, params, stageTheme, lang),
    [item, params, stageTheme, lang]
  );

  const standaloneCode = useMemo(
    () => buildStandaloneHtml(item, params, stageTheme, speed),
    [item, params, stageTheme, speed]
  );

  const handleDownloadHtml = () => {
    const blob = new Blob([standaloneCode], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${item.slug}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const bookmarked = isBookmarked(item.slug);

  const resolvedNotes = useMemo(() => {
    if (item.designNotes) return item.designNotes;
    return {
      intentZh: `${item.summaryZh} 通过阻尼弹簧物理与精准的 1px 光学边界，实现可随时打断、无闪烁的 60fps 苹果级交互手感。`,
      intentEn: `${item.summaryEn} Engineered with damped spring continuity and crisp 1px optical rims for interruptible 60fps Apple-grade craft.`,
      useCasesZh: [
        '桌面端与移动端核心交互反馈组件',
        '旗舰产品官网、AI 工作台与金融级控制台',
        '设计系统规范验证与前端快速落地参考',
      ],
      useCasesEn: [
        'High-craft desktop & mobile interactive controls',
        'Flagship product launches, AI workspaces, and fintech consoles',
        'Design system prototyping and direct production integration',
      ],
      engineeringZh: [
        '零外部框架依赖，单文件 HTML 开箱运行，可直接粘贴给 AI 迁移至 React / Vue / SwiftUI。',
        '所有高频位移与缩放严格约束在 GPU 合成层（transform / opacity），杜绝布局抖动。',
        item.usesWebGL
          ? '采用单 Pass WebGL2 SDF 光学引擎，包含 1.12/1.00/0.88 三通道色散、双方向 Fresnel 高光与 2D 自动降级。'
          : '采用速度连续阻尼弹簧与 Pointer Capture 拖拽接管，支持静止自动演示循环。',
      ],
      engineeringEn: [
        'Zero external framework dependencies; standalone HTML ready for instant AI adaptation to React / Vue / SwiftUI.',
        'All high-frequency motion strictly targets GPU-composited properties (transform / opacity).',
        item.usesWebGL
          ? 'Powered by single-pass WebGL2 SDF optics with 1.12/1.00/0.88 RGB dispersion, dual Fresnel specular rims, and Canvas 2D fallback.'
          : 'Velocity-preserving damped spring solver with Pointer Capture and seamless idle showcase loop.',
      ],
    };
  }, [item]);

  const visualSpecText = useMemo(() => {
    if (item.visualPromptSpec) return item.visualPromptSpec;
    return `${item.titleEn} | Stage: ${
      stageTheme === 'dark' ? '#050507 OLED Obsidian (+4% elevation)' : '#F5F5F7 Apple Gallery Paper'
    } | Hairline: 1px translucent ring | Press Depth: scale(0.97) 80ms | Spring: stiffness 280, damping 24 (~240ms) | ${
      item.usesWebGL ? 'WebGL2 SDF pow(edgeT,2.05) refraction + 1.12/1.00/0.88 RGB dispersion' : 'GPU transform/opacity 60fps'
    }`;
  }, [item, stageTheme]);

  const renderParamControl = (p: ParamDefinition) => {
    const val = params[p.key] ?? p.defaultValue;
    const label = lang === 'zh' ? p.labelZh : p.labelEn;

    if (p.type === 'range') {
      const numVal = Number(val);
      return (
        <div key={p.key} className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-[var(--ink)]">{label}</span>
            <span className="font-mono-code tabular-nums text-[var(--ink-secondary)]">
              {numVal}
              {p.unit || ''}
            </span>
          </div>
          <input
            type="range"
            min={p.min ?? 0}
            max={p.max ?? 100}
            step={p.step ?? 1}
            value={numVal}
            onChange={(e) => updateParam(p.key, Number(e.target.value))}
            className="w-full accent-[var(--accent)] cursor-pointer h-1.5 rounded-full"
          />
        </div>
      );
    }

    if (p.type === 'color') {
      return (
        <div key={p.key} className="flex items-center justify-between gap-3">
          <span className="text-xs font-medium text-[var(--ink)]">{label}</span>
          <label className="flex items-center gap-2 px-2 py-1 rounded-lg border border-[var(--hairline)] bg-[var(--bg)] cursor-pointer">
            <input
              type="color"
              value={String(val)}
              onChange={(e) => updateParam(p.key, e.target.value)}
              className="w-5 h-5 rounded border-0 bg-transparent cursor-pointer p-0"
            />
            <span className="text-xs font-mono-code uppercase text-[var(--ink-secondary)]">
              {String(val)}
            </span>
          </label>
        </div>
      );
    }

    if (p.type === 'toggle') {
      const checked = Boolean(val);
      return (
        <div key={p.key} className="flex items-center justify-between gap-3">
          <span className="text-xs font-medium text-[var(--ink)]">{label}</span>
          <button
            type="button"
            role="switch"
            aria-checked={checked}
            onClick={() => updateParam(p.key, !checked)}
            className={`relative w-10 h-6 rounded-full transition-colors cursor-pointer ${
              checked ? 'bg-[var(--accent-green)]' : 'bg-[var(--hairline-strong)]'
            }`}
          >
            <span
              className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                checked ? 'translate-x-4' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      );
    }

    if (p.type === 'select' && p.options) {
      return (
        <div key={p.key} className="space-y-1.5">
          <span className="block text-xs font-medium text-[var(--ink)]">{label}</span>
          <select
            value={String(val)}
            onChange={(e) => updateParam(p.key, e.target.value)}
            className="w-full h-8 px-2.5 text-xs rounded-lg border border-[var(--hairline-strong)] bg-[var(--bg)] text-[var(--ink)] outline-none focus:border-[var(--accent)]"
          >
            {p.options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {lang === 'zh' ? opt.labelZh : opt.labelEn}
              </option>
            ))}
          </select>
        </div>
      );
    }

    return (
      <div key={p.key} className="space-y-1.5">
        <span className="block text-xs font-medium text-[var(--ink)]">{label}</span>
        <input
          type="text"
          value={String(val)}
          onChange={(e) => updateParam(p.key, e.target.value)}
          className="w-full h-8 px-2.5 text-xs rounded-lg border border-[var(--hairline-strong)] bg-[var(--bg)] text-[var(--ink)] outline-none focus:border-[var(--accent)]"
        />
      </div>
    );
  };

  return (
    <div className="h-screen w-screen overflow-hidden flex bg-[var(--bg)] text-[var(--ink)]">
      {/* Left / Center Stage */}
      <div className="flex-1 min-w-0 h-full flex flex-col relative bg-[var(--surface)]">
        {/* Floating Top Toolbar */}
        <div className="shrink-0 p-3 pb-0 z-20">
          <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-2xl border border-[var(--hairline)] bg-[var(--glass-header)] backdrop-blur-xl shadow-xs">
            {/* Back + Prev/Next Pager */}
            <div className="flex items-center gap-2">
              <Link
                to="/zh/library"
                className="press-tactile inline-flex items-center gap-1.5 h-8 px-2.5 rounded-full text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-[var(--surface)] border border-[var(--hairline)]"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{lang === 'zh' ? '返回组件库' : 'Library'}</span>
              </Link>

              <div className="flex items-center gap-0.5 p-0.5 rounded-full border border-[var(--hairline)] bg-[var(--surface)]">
                <button
                  type="button"
                  onClick={() => prevItem && navigate(`/design/${prevItem.slug}`)}
                  className="press-tactile w-7 h-7 rounded-full flex items-center justify-center hover:bg-[var(--bg)] text-[var(--ink-secondary)] hover:text-[var(--ink)] cursor-pointer"
                  title={lang === 'zh' ? '上一个 (←)' : 'Previous (←)'}
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <span className="px-2 text-[11px] font-mono-code tabular-nums text-[var(--ink-secondary)]">
                  {currentIdx + 1} / {ALL_CATALOG_ITEMS.length}
                </span>
                <button
                  type="button"
                  onClick={() => nextItem && navigate(`/design/${nextItem.slug}`)}
                  className="press-tactile w-7 h-7 rounded-full flex items-center justify-center hover:bg-[var(--bg)] text-[var(--ink-secondary)] hover:text-[var(--ink)] cursor-pointer"
                  title={lang === 'zh' ? '下一个 (→)' : 'Next (→)'}
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Center Controls: Viewport, Stage Backdrop, Speed, Zoom */}
            <div className="flex flex-wrap items-center gap-1.5">
              {/* Viewport Frame Toggle */}
              <div className="flex items-center p-0.5 rounded-full border border-[var(--hairline)] bg-[var(--surface)]">
                <button
                  type="button"
                  onClick={() => setViewport('desktop')}
                  className={`press-tactile inline-flex items-center gap-1 h-7 px-2.5 rounded-full text-xs font-medium cursor-pointer ${
                    viewport === 'desktop'
                      ? 'bg-[var(--bg)] text-[var(--ink)] shadow-xs'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                  }`}
                  title="Desktop"
                >
                  <Monitor className="w-3.5 h-3.5" />
                  <span className="hidden xl:inline">Desktop</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewport('mobile')}
                  className={`press-tactile inline-flex items-center gap-1 h-7 px-2.5 rounded-full text-xs font-medium cursor-pointer ${
                    viewport === 'mobile'
                      ? 'bg-[var(--bg)] text-[var(--ink)] shadow-xs'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                  }`}
                  title="Mobile 390×700"
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span className="hidden xl:inline">390×700</span>
                </button>
              </div>

              {/* Stage Backdrop Toggle */}
              <div className="flex items-center p-0.5 rounded-full border border-[var(--hairline)] bg-[var(--surface)]">
                <button
                  type="button"
                  onClick={() => setStageTheme('light')}
                  className={`press-tactile h-7 px-2.5 rounded-full text-xs font-medium cursor-pointer ${
                    stageTheme === 'light'
                      ? 'bg-[var(--bg)] text-[var(--ink)] shadow-xs'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                  }`}
                >
                  {lang === 'zh' ? '浅底' : 'Light'}
                </button>
                <button
                  type="button"
                  onClick={() => setStageTheme('dark')}
                  className={`press-tactile h-7 px-2.5 rounded-full text-xs font-medium cursor-pointer ${
                    stageTheme === 'dark'
                      ? 'bg-[#111111] text-white shadow-xs'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                  }`}
                >
                  {lang === 'zh' ? '深底' : 'Dark'}
                </button>
              </div>

              {/* Speed Selector */}
              <div className="hidden sm:flex items-center p-0.5 rounded-full border border-[var(--hairline)] bg-[var(--surface)]">
                {SPEEDS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSpeed(s)}
                    className={`press-tactile h-7 px-2 rounded-full text-[11px] font-mono-code tabular-nums font-medium cursor-pointer ${
                      speed === s
                        ? 'bg-[var(--bg)] text-[var(--ink)] shadow-xs'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {s}×
                  </button>
                ))}
              </div>

              {/* Zoom Stepper */}
              <div className="hidden md:flex items-center gap-0.5 px-1 h-8 rounded-full border border-[var(--hairline)] bg-[var(--surface)]">
                <button
                  type="button"
                  onClick={() => setZoom((z) => clamp(z - 10, 60, 140))}
                  className="press-tactile w-6 h-6 rounded-full flex items-center justify-center hover:bg-[var(--bg)] text-[var(--ink-secondary)] hover:text-[var(--ink)] cursor-pointer"
                  aria-label="Zoom out"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom(100)}
                  className="w-10 text-center text-[11px] font-mono-code tabular-nums text-[var(--ink)] cursor-pointer"
                  title={lang === 'zh' ? '重置为 100%' : 'Reset to 100%'}
                >
                  {zoom}%
                </button>
                <button
                  type="button"
                  onClick={() => setZoom((z) => clamp(z + 10, 60, 140))}
                  className="press-tactile w-6 h-6 rounded-full flex items-center justify-center hover:bg-[var(--bg)] text-[var(--ink-secondary)] hover:text-[var(--ink)] cursor-pointer"
                  aria-label="Zoom in"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Right Utility Controls: Lang, Shell Theme, Fullscreen, Inspector Collapse */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={toggleLang}
                className="press-tactile h-8 px-2.5 rounded-full inline-flex items-center gap-1 border border-[var(--hairline)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)] cursor-pointer"
                title="ZH / EN"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{lang === 'zh' ? 'EN' : '中'}</span>
              </button>

              <button
                type="button"
                onClick={toggleShellTheme}
                className="press-tactile w-8 h-8 rounded-full flex items-center justify-center border border-[var(--hairline)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] text-[var(--ink-secondary)] hover:text-[var(--ink)] cursor-pointer"
                title={lang === 'zh' ? '切换工作台外观' : 'Toggle shell theme'}
              >
                {shellTheme === 'dark' ? (
                  <Sun className="w-3.5 h-3.5" />
                ) : (
                  <Moon className="w-3.5 h-3.5" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setFullscreen((v) => !v)}
                className="press-tactile w-8 h-8 rounded-full flex items-center justify-center border border-[var(--hairline)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] text-[var(--ink-secondary)] hover:text-[var(--ink)] cursor-pointer"
                title={lang === 'zh' ? '全屏舞台' : 'Fullscreen stage'}
              >
                {fullscreen ? (
                  <Minimize2 className="w-3.5 h-3.5" />
                ) : (
                  <Maximize2 className="w-3.5 h-3.5" />
                )}
              </button>

              {!fullscreen && (
                <button
                  type="button"
                  onClick={() => setInspectorOpen((v) => !v)}
                  className={`press-tactile w-8 h-8 rounded-full flex items-center justify-center border cursor-pointer ${
                    inspectorOpen
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                      : 'border-[var(--hairline)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                  }`}
                  title={lang === 'zh' ? '折叠/展开右侧检查器' : 'Toggle inspector'}
                >
                  {inspectorOpen ? (
                    <PanelRightClose className="w-3.5 h-3.5" />
                  ) : (
                    <PanelRightOpen className="w-3.5 h-3.5" />
                  )}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Live Sandboxed Stage Viewport */}
        <div className="flex-1 min-h-0 flex items-center justify-center p-4 sm:p-6 overflow-auto">
          <div
            className="transition-transform duration-200 ease-out flex items-center justify-center"
            style={{
              transform: `scale(${zoom / 100})`,
              transformOrigin: 'center center',
            }}
          >
            {viewport === 'desktop' ? (
              <div
                className="relative rounded-[20px] overflow-hidden border border-[var(--hairline-strong)] transition-colors duration-200"
                style={{
                  width: fullscreen
                    ? 'min(1280px, calc(100vw - 48px))'
                    : item.section === 'web'
                      ? 'min(1180px, calc(100vw - 468px))'
                      : 'min(920px, calc(100vw - 490px))',
                  minWidth: 'min(340px, calc(100vw - 32px))',
                  height: fullscreen
                    ? 'calc(100vh - 116px)'
                    : item.section === 'web'
                      ? 'calc(100vh - 116px)'
                      : 'min(640px, calc(100vh - 130px))',
                  boxShadow: 'var(--shadow-studio)',
                  backgroundColor: stageTheme === 'dark' ? '#050507' : '#f5f5f7',
                }}
              >
                <iframe
                  key={item.slug}
                  ref={iframeRef}
                  title={item.titleEn}
                  srcDoc={initialHtml}
                  onLoad={handleIframeLoad}
                  sandbox="allow-scripts allow-same-origin"
                  className="w-full h-full border-0 block"
                />
              </div>
            ) : (
              <div
                className="relative rounded-[44px] p-3 border border-white/15"
                style={{
                  width: 414,
                  height: 724,
                  background: 'linear-gradient(145deg, #2a2a2e 0%, #17171a 60%, #0e0e11 100%)',
                  boxShadow: 'var(--shadow-studio)',
                }}
              >
                <div
                  className="relative w-[390px] h-[700px] rounded-[34px] overflow-hidden"
                  style={{
                    backgroundColor: stageTheme === 'dark' ? '#050507' : '#f5f5f7',
                  }}
                >
                  <div className="pointer-events-none absolute top-2.5 left-1/2 -translate-x-1/2 z-10 w-[96px] h-[26px] rounded-full bg-[#09090b] border border-white/10" />
                  <iframe
                    key={item.slug}
                    ref={iframeRef}
                    title={item.titleEn}
                    srcDoc={initialHtml}
                    onLoad={handleIframeLoad}
                    sandbox="allow-scripts allow-same-origin"
                    className="w-full h-full border-0 block"
                  />
                  <div
                    className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 z-10 w-[112px] h-[4px] rounded-full"
                    style={{
                      backgroundColor:
                        stageTheme === 'dark' ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.25)',
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Right Inspector Drawer (420px, collapsible, 100% open & unlocked) */}
      {!fullscreen && inspectorOpen && (
        <aside className="w-[420px] max-w-[92vw] shrink-0 h-full border-l border-[var(--hairline)] bg-[var(--bg)] flex flex-col min-h-0">
          <div className="flex-1 overflow-y-auto p-5 space-y-5">
            {/* Metadata Bar */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[var(--surface)] text-[var(--ink-secondary)] border border-[var(--hairline)]">
                  {item.section === 'apple'
                    ? lang === 'zh'
                      ? 'Apple UI · 液态玻璃'
                      : 'Apple UI · Liquid Glass'
                    : item.section === 'web'
                      ? lang === 'zh'
                        ? '旗舰官网 · 整页'
                        : 'Flagship Web Page'
                      : lang === 'zh'
                        ? '60fps 动效'
                        : '60fps Motion'}
                </span>
                {item.usesWebGL && (
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-mono-code font-medium bg-[var(--accent-soft)] text-[var(--accent)]">
                    WebGL2 SDF
                  </span>
                )}
                <span className="text-[11px] font-mono-code tabular-nums text-[var(--ink-muted)]">
                  {item.dateAdded}
                </span>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => toggleBookmark(item.slug)}
                  className={`press-tactile w-8 h-8 rounded-full flex items-center justify-center border cursor-pointer ${
                    bookmarked
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                      : 'border-[var(--hairline)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                  }`}
                  title={lang === 'zh' ? '收藏组件' : 'Bookmark'}
                >
                  <Bookmark className="w-3.5 h-3.5" fill={bookmarked ? 'currentColor' : 'none'} />
                </button>
                <button
                  type="button"
                  onClick={() => copyText('link', window.location.href)}
                  className="press-tactile h-8 px-2.5 rounded-full inline-flex items-center gap-1 border border-[var(--hairline)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)] cursor-pointer"
                  title={lang === 'zh' ? '复制分享链接' : 'Copy share link'}
                >
                  {copiedKey === 'link' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[var(--accent-green)]" />
                      <span className="text-[var(--accent-green)]">
                        {lang === 'zh' ? '已复制' : 'Copied'}
                      </span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5" />
                      <span>{lang === 'zh' ? '分享' : 'Share'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Title, Summary & Clickable Tag Pills */}
            <div className="space-y-2.5">
              <div>
                <h1 className="text-xl font-semibold tracking-[-0.02em] text-[var(--ink)]">
                  {lang === 'zh' ? item.titleZh : item.titleEn}
                </h1>
                <p className="text-xs font-mono-code text-[var(--ink-muted)] mt-0.5">
                  {lang === 'zh' ? item.titleEn : item.titleZh}
                </p>
              </div>
              <p className="text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                {lang === 'zh' ? item.summaryZh : item.summaryEn}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {item.tags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => navigate(`/zh/library?tag=${encodeURIComponent(tag)}`)}
                    className="press-tactile px-2.5 py-1 rounded-full text-[11px] font-medium bg-[var(--surface)] hover:bg-[var(--surface-hover)] text-[var(--ink-secondary)] hover:text-[var(--ink)] border border-[var(--hairline)] cursor-pointer"
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Live Parameter Tuning */}
            {item.params.length > 0 && (
              <section className="p-4 rounded-2xl border border-[var(--hairline)] bg-[var(--surface)]/60 space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-[var(--accent)]" />
                    <h2 className="text-xs font-semibold tracking-tight text-[var(--ink)]">
                      {lang === 'zh' ? '实时调参' : 'Live Parameter Tuning'}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={resetParams}
                    className="press-tactile inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-[var(--bg)] cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>{lang === 'zh' ? '重置' : 'Reset'}</span>
                  </button>
                </div>

                <div className="space-y-3">{item.params.map(renderParamControl)}</div>
              </section>
            )}

            {/* 4-Tab Inspector */}
            <section className="space-y-3">
              <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-[var(--surface)] border border-[var(--hairline)]">
                {(
                  [
                    {
                      id: 'prompt' as const,
                      labelZh: 'AI 提示词',
                      labelEn: 'AI Prompt',
                      icon: Sparkles,
                    },
                    {
                      id: 'code' as const,
                      labelZh: '单文件源码',
                      labelEn: 'Source',
                      icon: Code2,
                    },
                    {
                      id: 'notes' as const,
                      labelZh: '设计说明',
                      labelEn: 'Notes',
                      icon: BookOpen,
                    },
                    {
                      id: 'spec' as const,
                      labelZh: '视觉规范',
                      labelEn: 'Visual Spec',
                      icon: Layers,
                    },
                  ] as const
                ).map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`press-tactile flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-lg text-[11px] font-medium cursor-pointer ${
                        active
                          ? 'bg-[var(--bg)] text-[var(--ink)] shadow-xs border border-[var(--hairline)]'
                          : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span className="truncate">{lang === 'zh' ? tab.labelZh : tab.labelEn}</span>
                    </button>
                  );
                })}
              </div>

              {/* Tab 1: AI Prompt Bundle */}
              {activeTab === 'prompt' && (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-[var(--ink-secondary)]">
                      {lang === 'zh'
                        ? '已自动同步当前实时参数与舞台主题'
                        : 'Synced with active params & stage theme'}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyText('prompt', aiPrompt)}
                      className="press-tactile inline-flex items-center gap-1.5 h-7 px-3 rounded-full text-xs font-medium bg-[var(--ink)] text-[var(--bg)] hover:opacity-90 cursor-pointer shrink-0"
                    >
                      {copiedKey === 'prompt' ? (
                        <Check className="w-3.5 h-3.5 text-[#34c759]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {copiedKey === 'prompt'
                          ? lang === 'zh'
                            ? '已复制'
                            : 'Copied'
                          : lang === 'zh'
                            ? '一键复制'
                            : 'Copy Prompt'}
                      </span>
                    </button>
                  </div>
                  <pre className="p-3.5 rounded-2xl bg-[#141413] text-[#e7e6e0] font-mono-code text-[11px] leading-relaxed overflow-x-auto max-h-[380px] overflow-y-auto border border-white/10 whitespace-pre-wrap break-words">
                    <code>{aiPrompt}</code>
                  </pre>
                </div>
              )}

              {/* Tab 2: Standalone HTML Source */}
              {activeTab === 'code' && (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono-code text-[var(--ink-secondary)]">
                      {item.slug}.html
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => copyText('code', standaloneCode)}
                        className="press-tactile inline-flex items-center gap-1 h-7 px-2.5 rounded-full text-xs font-medium border border-[var(--hairline)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] text-[var(--ink)] cursor-pointer"
                      >
                        {copiedKey === 'code' ? (
                          <Check className="w-3 h-3 text-[var(--accent-green)]" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                        <span>
                          {copiedKey === 'code'
                            ? lang === 'zh'
                              ? '已复制'
                              : 'Copied'
                            : lang === 'zh'
                              ? '复制源码'
                              : 'Copy'}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={handleDownloadHtml}
                        className="press-tactile inline-flex items-center gap-1 h-7 px-2.5 rounded-full text-xs font-medium bg-[var(--ink)] text-[var(--bg)] hover:opacity-90 cursor-pointer"
                      >
                        <Download className="w-3 h-3" />
                        <span>{lang === 'zh' ? '下载 .html' : 'Download'}</span>
                      </button>
                    </div>
                  </div>
                  <pre className="p-3.5 rounded-2xl bg-[#141413] text-[#e7e6e0] font-mono-code text-[11px] leading-relaxed overflow-x-auto max-h-[380px] overflow-y-auto border border-white/10">
                    <code>{standaloneCode}</code>
                  </pre>
                </div>
              )}

              {/* Tab 3: Design Notes */}
              {activeTab === 'notes' && (
                <div className="space-y-4 p-4 rounded-2xl border border-[var(--hairline)] bg-[var(--surface)]/50">
                  <div className="space-y-1.5">
                    <h3 className="text-xs font-semibold text-[var(--ink)]">
                      {lang === 'zh' ? '设计意图' : 'Design Intent'}
                    </h3>
                    <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {lang === 'zh' ? resolvedNotes.intentZh : resolvedNotes.intentEn}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-xs font-semibold text-[var(--ink)]">
                      {lang === 'zh' ? '适用场景' : 'Use Cases'}
                    </h3>
                    <ul className="space-y-1.5 text-xs text-[var(--ink-secondary)]">
                      {(lang === 'zh' ? resolvedNotes.useCasesZh : resolvedNotes.useCasesEn).map(
                        (u, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-1.5 shrink-0" />
                            <span className="leading-relaxed">{u}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-xs font-semibold text-[var(--ink)]">
                      {lang === 'zh' ? '工程要点' : 'Engineering Key Points'}
                    </h3>
                    <ul className="space-y-1.5 text-xs text-[var(--ink-secondary)]">
                      {(lang === 'zh'
                        ? resolvedNotes.engineeringZh
                        : resolvedNotes.engineeringEn
                      ).map((e, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-green)] mt-1.5 shrink-0" />
                          <span className="leading-relaxed">{e}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Tab 4: Visual Spec */}
              {activeTab === 'spec' && (
                <div className="space-y-3.5 p-4 rounded-2xl border border-[var(--hairline)] bg-[var(--surface)]/50">
                  <div className="space-y-2">
                    <h3 className="text-xs font-semibold text-[var(--ink)]">
                      {lang === 'zh' ? '舞台色彩 Token' : 'Stage Color Tokens'}
                    </h3>
                    <div className="grid grid-cols-2 gap-2">
                      {(stageTheme === 'dark'
                        ? [
                            { name: 'OLED Stage', hex: '#050507' },
                            { name: 'Card Surface', hex: '#141416' },
                            { name: 'Raised +4%', hex: '#1C1C1E' },
                            {
                              name: 'Apple Blue (Dark)',
                              hex: String(params.accent || '#0091FF'),
                            },
                          ]
                        : [
                            { name: 'Gallery Stage', hex: '#F5F5F7' },
                            { name: 'Pure Card', hex: '#FFFFFF' },
                            { name: 'Soft Surface', hex: '#EFEFF4' },
                            {
                              name: 'Apple Blue (Light)',
                              hex: String(params.accent || '#0088FF'),
                            },
                          ]
                      ).map((tok) => (
                        <div
                          key={tok.name}
                          className="flex items-center gap-2 p-2 rounded-xl border border-[var(--hairline)] bg-[var(--bg)]"
                        >
                          <span
                            className="w-6 h-6 rounded-lg border border-black/10 shrink-0"
                            style={{ backgroundColor: tok.hex }}
                          />
                          <div className="min-w-0">
                            <div className="text-[11px] font-medium text-[var(--ink)] truncate">
                              {tok.name}
                            </div>
                            <div className="text-[10px] font-mono-code text-[var(--ink-muted)] uppercase">
                              {tok.hex}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xs font-semibold text-[var(--ink)]">
                      {lang === 'zh' ? '物理与光学参数' : 'Spring & Optical Parameters'}
                    </h3>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="p-2.5 rounded-xl border border-[var(--hairline)] bg-[var(--bg)]">
                        <div className="text-[10px] text-[var(--ink-muted)]">Spring</div>
                        <div className="font-mono-code font-medium tabular-nums mt-0.5">
                          k=280 · c=24
                        </div>
                      </div>
                      <div className="p-2.5 rounded-xl border border-[var(--hairline)] bg-[var(--bg)]">
                        <div className="text-[10px] text-[var(--ink-muted)]">Press Scale</div>
                        <div className="font-mono-code font-medium tabular-nums mt-0.5">
                          0.97 · 80ms
                        </div>
                      </div>
                      <div className="p-2.5 rounded-xl border border-[var(--hairline)] bg-[var(--bg)]">
                        <div className="text-[10px] text-[var(--ink-muted)]">Concentric</div>
                        <div className="font-mono-code font-medium tabular-nums mt-0.5">
                          R_out = R_in + P
                        </div>
                      </div>
                      <div className="p-2.5 rounded-xl border border-[var(--hairline)] bg-[var(--bg)]">
                        <div className="text-[10px] text-[var(--ink-muted)]">
                          {item.usesWebGL ? 'RGB Dispersion' : 'Target FPS'}
                        </div>
                        <div className="font-mono-code font-medium tabular-nums mt-0.5">
                          {item.usesWebGL ? '1.12 / 1.00 / 0.88' : '60fps GPU'}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-semibold text-[var(--ink)]">
                        {lang === 'zh' ? '视觉提示词规范' : 'Visual Prompt Spec'}
                      </h3>
                      <button
                        type="button"
                        onClick={() => copyText('spec', visualSpecText)}
                        className="press-tactile inline-flex items-center gap-1 text-[11px] font-medium text-[var(--accent)] cursor-pointer"
                      >
                        {copiedKey === 'spec' ? (
                          <Check className="w-3 h-3" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                        <span>{copiedKey === 'spec' ? 'Copied' : lang === 'zh' ? '复制' : 'Copy'}</span>
                      </button>
                    </div>
                    <pre className="p-3 rounded-xl bg-[#141413] text-[#e7e6e0] font-mono-code text-[11px] leading-relaxed whitespace-pre-wrap break-words border border-white/10">
                      <code>{visualSpecText}</code>
                    </pre>
                  </div>
                </div>
              )}
            </section>
          </div>
        </aside>
      )}
    </div>
  );
};

export const ComponentStudioPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { lang } = useApp();
  const { item, meta, loading } = useCatalogItem(slug);

  // Warm adjacent catalog chunks so ArrowLeft / ArrowRight paging feels instant
  useEffect(() => {
    if (!slug) return;
    const idx = ALL_CATALOG_ITEMS.findIndex((c) => c.slug === slug);
    if (idx < 0) return;
    const prev = ALL_CATALOG_ITEMS[idx > 0 ? idx - 1 : ALL_CATALOG_ITEMS.length - 1];
    const next = ALL_CATALOG_ITEMS[idx < ALL_CATALOG_ITEMS.length - 1 ? idx + 1 : 0];
    if (prev) preloadItemBySlug(prev.slug);
    if (next) preloadItemBySlug(next.slug);
  }, [slug]);

  if (loading) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center gap-3 bg-[var(--surface)] text-[var(--ink-secondary)]">
        <div className="h-7 w-7 rounded-full border-2 border-[var(--hairline-strong)] border-t-[var(--accent)] animate-spin" />
        <div className="text-xs font-medium tracking-[-0.01em]">
          {meta ? (lang === 'zh' ? meta.titleZh : meta.titleEn) : lang === 'zh' ? '正在加载交互工作台…' : 'Loading Studio…'}
        </div>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[var(--bg)] text-[var(--ink)] text-center space-y-4">
        <div className="text-5xl font-semibold tracking-tight font-mono-code text-[var(--ink-muted)]">
          404
        </div>
        <h1 className="text-xl font-semibold">
          {lang === 'zh' ? '未找到对应组件或应用套件' : 'Component or App Suite not found'}
        </h1>
        <p className="text-sm text-[var(--ink-secondary)] max-w-md">
          {lang === 'zh'
            ? `无法定位标识符 "${slug || ''}"，请返回组件库浏览全部开放组件。`
            : `Could not locate "${slug || ''}". Return to the open component library to browse all items.`}
        </p>
        <Link
          to="/zh/library"
          className="press-tactile inline-flex items-center gap-2 h-10 px-5 rounded-full text-sm font-medium bg-[var(--ink)] text-[var(--bg)]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{lang === 'zh' ? '返回组件库' : 'Back to Library'}</span>
        </Link>
      </div>
    );
  }

  if (isAppSuite(item)) {
    return (
      <Suspense
        fallback={
          <div className="h-screen w-screen flex items-center justify-center bg-[var(--surface)]">
            <div className="h-7 w-7 rounded-full border-2 border-[var(--hairline-strong)] border-t-[var(--accent)] animate-spin" />
          </div>
        }
      >
        <AppCanvasStudioPage suite={item} />
      </Suspense>
    );
  }

  return <ComponentWorkbench item={item} />;
};

export default ComponentStudioPage;
