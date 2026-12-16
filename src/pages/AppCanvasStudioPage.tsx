import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  Download,
  Globe,
  Grid2X2,
  LayoutList,
  Maximize2,
  Minus,
  Moon,
  MousePointerClick,
  PanelRightClose,
  PanelRightOpen,
  Plus,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Sun,
} from 'lucide-react';
import type { AppSuiteItem, ParamDefinition, StageTheme } from '../engine/types';
import {
  buildAppScreenHtml,
  buildAppSuiteAiPromptBundle,
  getDefaultParams,
} from '../engine/sandboxBuilder';
import { APP_SUITES } from '../catalog';
import { useApp } from '../context/AppContext';

interface AppCanvasStudioPageProps {
  suite: AppSuiteItem;
}

const PHONE_W = 286;
const PHONE_H = 619;
const BEZEL_PAD = 11;
const FRAME_W = PHONE_W + BEZEL_PAD * 2;
const FRAME_H = PHONE_H + BEZEL_PAD * 2;

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export const AppCanvasStudioPage: React.FC<AppCanvasStudioPageProps> = ({ suite }) => {
  const navigate = useNavigate();
  const { lang, toggleLang } = useApp();

  const [canvasTheme, setCanvasTheme] = useState<StageTheme>(suite.defaultStageTheme);
  const [params, setParams] = useState<Record<string, number | string | boolean>>(() =>
    getDefaultParams(suite)
  );
  const [prototypeMode, setPrototypeMode] = useState(false);
  const [activeScreen, setActiveScreen] = useState<string | null>(null);
  const [selectedScreens, setSelectedScreens] = useState<string[]>(() =>
    suite.screens.map((s) => s.index)
  );
  const [layoutMode, setLayoutMode] = useState<'row' | 'grid'>('row');
  const [zoom, setZoom] = useState(80);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [inspectedIdx, setInspectedIdx] = useState(0);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [zipLoading, setZipLoading] = useState(false);

  const canvasViewportRef = useRef<HTMLDivElement | null>(null);
  const iframeRefs = useRef<(HTMLIFrameElement | null)[]>([null, null, null, null]);
  const panStartRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);

  // Reset state cleanly when switching between app suites
  useEffect(() => {
    setCanvasTheme(suite.defaultStageTheme);
    setParams(getDefaultParams(suite));
    setPrototypeMode(false);
    setActiveScreen(null);
    setSelectedScreens(suite.screens.map((s) => s.index));
    setInspectedIdx(0);
    setPan({ x: 0, y: 0 });
  }, [suite]);

  // Build initial HTML per screen once per suite so subsequent param/theme edits go via postMessage without flicker
  const initialScreenHtmls = useMemo(() => {
    const defaults = getDefaultParams(suite);
    return suite.screens.map((screen) =>
      buildAppScreenHtml(suite, screen, defaults, suite.defaultStageTheme, 1)
    );
  }, [suite]);

  const suiteIndex = useMemo(
    () => APP_SUITES.findIndex((s) => s.slug === suite.slug),
    [suite.slug]
  );

  const prevSuite = suiteIndex > 0 ? APP_SUITES[suiteIndex - 1] : APP_SUITES[APP_SUITES.length - 1];
  const nextSuite =
    suiteIndex >= 0 && suiteIndex < APP_SUITES.length - 1
      ? APP_SUITES[suiteIndex + 1]
      : APP_SUITES[0];

  const postToAllScreens = useCallback((payload: Record<string, unknown>) => {
    for (const frame of iframeRefs.current) {
      try {
        frame?.contentWindow?.postMessage({ source: 'forma-studio', ...payload }, '*');
      } catch {
        // ignore cross-frame init race
      }
    }
  }, []);

  useEffect(() => {
    postToAllScreens({ type: 'SET_PARAMS', params });
  }, [params, postToAllScreens]);

  useEffect(() => {
    postToAllScreens({ type: 'SET_THEME', theme: canvasTheme });
  }, [canvasTheme, postToAllScreens]);

  const syncSingleFrame = useCallback(
    (index: number) => {
      const frame = iframeRefs.current[index];
      if (!frame?.contentWindow) return;
      frame.contentWindow.postMessage(
        { source: 'forma-studio', type: 'RESET', params, theme: canvasTheme, speed: 1 },
        '*'
      );
    },
    [params, canvasTheme]
  );

  const fitToScreen = useCallback(() => {
    const vp = canvasViewportRef.current;
    if (!vp) {
      setZoom(80);
      setPan({ x: 0, y: 0 });
      return;
    }
    const rect = vp.getBoundingClientRect();
    const gap = 36;
    const headerH = 44;
    const contentW =
      layoutMode === 'row' ? FRAME_W * 4 + gap * 3 + 96 : FRAME_W * 2 + gap + 96;
    const contentH =
      layoutMode === 'row'
        ? FRAME_H + headerH + 140
        : (FRAME_H + headerH) * 2 + gap + 140;
    const scaleW = (rect.width / contentW) * 100;
    const scaleH = (rect.height / contentH) * 100;
    const nextZoom = clamp(Math.floor(Math.min(scaleW, scaleH) / 5) * 5, 35, 115);
    setZoom(nextZoom);
    setPan({ x: 0, y: 0 });
  }, [layoutMode]);

  useEffect(() => {
    fitToScreen();
  }, [fitToScreen, suite.slug, drawerOpen]);

  const focusScreen = useCallback(
    (idx: number) => {
      const gap = 36;
      const headerH = 44;
      const scale = zoom / 100;
      if (layoutMode === 'row') {
        const offsetFromCenter = (idx - 1.5) * (FRAME_W + gap);
        setPan({ x: -offsetFromCenter * scale, y: 0 });
      } else {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const offsetX = (col - 0.5) * (FRAME_W + gap);
        const offsetY = (row - 0.5) * (FRAME_H + headerH + gap);
        setPan({ x: -offsetX * scale, y: -offsetY * scale });
      }
      setActiveScreen(suite.screens[idx].index);
      setInspectedIdx(idx);
    },
    [layoutMode, zoom, suite.screens]
  );

  // Keyboard shortcuts: Cmd/Ctrl + 0 fit to screen, Escape exits focused screen
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if ((e.metaKey || e.ctrlKey) && e.key === '0') {
        e.preventDefault();
        fitToScreen();
      } else if (e.key === 'Escape') {
        setActiveScreen(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [fitToScreen]);

  // Wheel zoom (Cmd/Ctrl + wheel) or pan
  const handleWheel = useCallback((e: React.WheelEvent<HTMLDivElement>) => {
    if (e.metaKey || e.ctrlKey) {
      e.preventDefault();
      const delta = e.deltaY > 0 ? -5 : 5;
      setZoom((prev) => clamp(prev + delta, 35, 135));
    } else {
      setPan((prev) => ({
        x: prev.x - e.deltaX,
        y: prev.y - e.deltaY,
      }));
    }
  }, []);

  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('[data-no-pan="true"]')) return;
    if (e.button !== 0) return;
    setActiveScreen(null);
    setIsPanning(true);
    panStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleCanvasPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isPanning || !panStartRef.current) return;
    const dx = e.clientX - panStartRef.current.x;
    const dy = e.clientY - panStartRef.current.y;
    setPan({
      x: panStartRef.current.panX + dx,
      y: panStartRef.current.panY + dy,
    });
  };

  const handleCanvasPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isPanning) return;
    setIsPanning(false);
    panStartRef.current = null;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if already released
    }
  };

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
      // fallback textarea copy
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      flashCopied(key);
    }
  };

  const handleCopySuitePrompt = () => {
    const prompt = buildAppSuiteAiPromptBundle(suite, params, canvasTheme, lang);
    copyText('suite-prompt', prompt);
  };

  const handleCopySingleScreen = (idx: number) => {
    const screen = suite.screens[idx];
    const html = buildAppScreenHtml(suite, screen, params, canvasTheme, 1);
    copyText(`screen-${screen.index}`, html);
  };

  const handleDownloadSingleScreen = (idx: number) => {
    const screen = suite.screens[idx];
    const html = buildAppScreenHtml(suite, screen, params, canvasTheme, 1);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${suite.slug}-${screen.index}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadZip = async () => {
    if (zipLoading) return;
    setZipLoading(true);
    try {
      const { default: JSZip } = await import('jszip');
      const zip = new JSZip();
      const folder = zip.folder(suite.slug) || zip;
      const activeSet =
        selectedScreens.length > 0 ? new Set(selectedScreens) : new Set(suite.screens.map((s) => s.index));

      for (const screen of suite.screens) {
        if (!activeSet.has(screen.index)) continue;
        const html = buildAppScreenHtml(suite, screen, params, canvasTheme, 1);
        const safeName = screen.titleEn.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        folder.file(`${screen.index}-${safeName || 'screen'}.html`, html);
      }

      const readme = `# ${suite.titleEn} (${suite.titleZh}) — Forma Studio 4-Screen App Suite\n\n${suite.summaryEn}\n\n## Included Screens\n${suite.screens
        .filter((s) => activeSet.has(s.index))
        .map((s) => `- **${s.index} ${s.titleEn}** (${s.titleZh}): ${s.subtitleEn}`)
        .join('\n')}\n\n## Tuned Parameters\n\`\`\`json\n${JSON.stringify(params, null, 2)}\n\`\`\`\n\n## AI Integration Prompt\n${buildAppSuiteAiPromptBundle(suite, params, canvasTheme, lang)}\n`;
      folder.file('README.md', readme);

      const blob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${suite.slug}-4-screens.zip`;
      a.click();
      URL.revokeObjectURL(url);
      flashCopied('zip');
    } finally {
      setZipLoading(false);
    }
  };

  const toggleSelectScreen = (indexStr: string) => {
    setSelectedScreens((prev) =>
      prev.includes(indexStr) ? prev.filter((s) => s !== indexStr) : [...prev, indexStr]
    );
  };

  const updateParam = (key: string, value: number | string | boolean) => {
    setParams((prev) => ({ ...prev, [key]: value }));
  };

  const resetParams = () => {
    const defaults = getDefaultParams(suite);
    setParams(defaults);
    postToAllScreens({ type: 'RESET', params: defaults, theme: canvasTheme, speed: 1 });
  };

  const inspectedScreen = suite.screens[inspectedIdx] || suite.screens[0];
  const inspectedHtml = useMemo(
    () => buildAppScreenHtml(suite, inspectedScreen, params, canvasTheme, 1),
    [suite, inspectedScreen, params, canvasTheme]
  );

  const isDarkCanvas = canvasTheme === 'dark';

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
          <label className="flex items-center gap-2 px-2 py-1 rounded-lg border border-[var(--hairline)] bg-[var(--surface)] cursor-pointer">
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
            className="w-full h-8 px-2.5 text-xs rounded-lg border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)] outline-none"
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
          className="w-full h-8 px-2.5 text-xs rounded-lg border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)] outline-none focus:border-[var(--accent)]"
        />
      </div>
    );
  };

  const activeFocusIndex = suite.screens.findIndex((s) => s.index === activeScreen);

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-[var(--bg)] text-[var(--ink)]">
      {/* Top Studio Bar */}
      <header className="h-14 shrink-0 px-3 sm:px-4 flex items-center justify-between gap-2 border-b border-[var(--hairline)] bg-[var(--glass-header)] backdrop-blur-xl z-30">
        {/* Left: Back + Title + Pager */}
        <div className="flex items-center gap-2 min-w-0">
          <Link
            to="/zh/library?section=app"
            className="press-tactile inline-flex items-center gap-1.5 h-8 px-2.5 rounded-full text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-[var(--surface)] border border-[var(--hairline)]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{lang === 'zh' ? '返回画廊' : 'Gallery'}</span>
          </Link>

          <div className="h-4 w-px bg-[var(--hairline)] mx-0.5 hidden sm:block" />

          <div className="flex items-center gap-2 min-w-0">
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: String(params.accent || suite.accentColor) }}
            />
            <h1 className="text-sm font-semibold tracking-[-0.015em] truncate">
              {lang === 'zh' ? suite.titleZh : suite.titleEn}
            </h1>
            <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-[var(--surface)] text-[var(--ink-secondary)] border border-[var(--hairline)] tabular-nums shrink-0">
              {lang === 'zh' ? '4 屏' : '4 Screens'}
            </span>
          </div>

          {APP_SUITES.length > 1 && (
            <div className="hidden lg:flex items-center gap-0.5 ml-1 p-0.5 rounded-full border border-[var(--hairline)] bg-[var(--surface)]">
              <button
                type="button"
                onClick={() => prevSuite && navigate(`/design/${prevSuite.slug}`)}
                className="press-tactile w-6 h-6 rounded-full flex items-center justify-center hover:bg-[var(--bg)] text-[var(--ink-secondary)] hover:text-[var(--ink)] cursor-pointer"
                title={lang === 'zh' ? '上一套应用' : 'Previous suite'}
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <span className="px-1.5 text-[11px] font-mono-code tabular-nums text-[var(--ink-secondary)]">
                {suiteIndex + 1}/{APP_SUITES.length}
              </span>
              <button
                type="button"
                onClick={() => nextSuite && navigate(`/design/${nextSuite.slug}`)}
                className="press-tactile w-6 h-6 rounded-full flex items-center justify-center hover:bg-[var(--bg)] text-[var(--ink-secondary)] hover:text-[var(--ink)] cursor-pointer"
                title={lang === 'zh' ? '下一套应用' : 'Next suite'}
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Right: Prototype Mode + AI Prompt + ZIP + Canvas Theme + Lang + Drawer */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setPrototypeMode((v) => !v)}
            className={`press-tactile inline-flex items-center gap-1.5 h-8 px-3 rounded-full text-xs font-medium border cursor-pointer ${
              prototypeMode
                ? 'bg-[var(--accent)] text-white border-transparent shadow-sm'
                : 'bg-[var(--surface)] text-[var(--ink)] border-[var(--hairline)] hover:bg-[var(--surface-hover)]'
            }`}
          >
            <MousePointerClick className="w-3.5 h-3.5" />
            <span className="hidden md:inline">
              {lang === 'zh' ? '交互原型模式' : 'Prototype'}
            </span>
          </button>

          <button
            type="button"
            onClick={handleCopySuitePrompt}
            className="press-tactile inline-flex items-center gap-1.5 h-8 px-3 rounded-full text-xs font-medium border border-[var(--hairline)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] text-[var(--ink)] cursor-pointer"
          >
            {copiedKey === 'suite-prompt' ? (
              <Check className="w-3.5 h-3.5 text-[var(--accent-green)]" />
            ) : (
              <Sparkles className="w-3.5 h-3.5 text-[var(--accent)]" />
            )}
            <span className="hidden xl:inline">
              {copiedKey === 'suite-prompt'
                ? lang === 'zh'
                  ? '已复制提示词'
                  : 'Copied Prompt'
                : lang === 'zh'
                  ? '复制整套 AI 提示词'
                  : 'Copy AI Bundle'}
            </span>
          </button>

          <button
            type="button"
            onClick={handleDownloadZip}
            disabled={zipLoading}
            className="press-tactile inline-flex items-center gap-1.5 h-8 px-3 rounded-full text-xs font-medium bg-[var(--ink)] text-[var(--bg)] hover:opacity-90 cursor-pointer disabled:opacity-50"
          >
            {copiedKey === 'zip' ? (
              <Check className="w-3.5 h-3.5" />
            ) : (
              <Download className="w-3.5 h-3.5" />
            )}
            <span className="hidden sm:inline">
              {zipLoading
                ? lang === 'zh'
                  ? '打包中…'
                  : 'Zipping…'
                : lang === 'zh'
                  ? '下载 ZIP'
                  : 'Download ZIP'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setCanvasTheme((t) => (t === 'light' ? 'dark' : 'light'))}
            className="press-tactile w-8 h-8 rounded-full flex items-center justify-center border border-[var(--hairline)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] text-[var(--ink-secondary)] hover:text-[var(--ink)] cursor-pointer"
            title={lang === 'zh' ? '切换画布明暗' : 'Toggle canvas theme'}
          >
            {isDarkCanvas ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>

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
            onClick={() => setDrawerOpen((v) => !v)}
            className={`press-tactile inline-flex items-center gap-1.5 h-8 px-2.5 rounded-full text-xs font-medium border cursor-pointer ${
              drawerOpen
                ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                : 'border-[var(--hairline)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-hover)]'
            }`}
          >
            {drawerOpen ? (
              <PanelRightClose className="w-3.5 h-3.5" />
            ) : (
              <PanelRightOpen className="w-3.5 h-3.5" />
            )}
            <span className="hidden lg:inline">
              {lang === 'zh' ? '参数与源码' : 'Params & Code'}
            </span>
          </button>
        </div>
      </header>

      {/* Main Split Area: Infinite Dot-Grid Canvas + Optional Right Inspector */}
      <div className="flex-1 flex min-h-0 relative overflow-hidden">
        {/* Infinite Canvas */}
        <div
          ref={canvasViewportRef}
          onWheel={handleWheel}
          onPointerDown={handleCanvasPointerDown}
          onPointerMove={handleCanvasPointerMove}
          onPointerUp={handleCanvasPointerUp}
          onPointerCancel={handleCanvasPointerUp}
          className={`flex-1 relative overflow-hidden select-none ${
            isDarkCanvas ? 'dot-grid-dark text-[#f5f5f7]' : 'dot-grid-light text-[#111111]'
          } ${isPanning ? 'cursor-grabbing' : 'cursor-grab'}`}
        >
          {/* Transformed 4-Phone Board */}
          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            style={{
              transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom / 100})`,
              transformOrigin: 'center center',
              transition: isPanning ? 'none' : 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <div
              className={
                layoutMode === 'row'
                  ? 'flex items-start gap-9 pointer-events-auto'
                  : 'grid grid-cols-2 gap-9 pointer-events-auto'
              }
            >
              {suite.screens.map((screen, idx) => {
                const isInteractive = prototypeMode || activeScreen === screen.index;
                const isSelected = selectedScreens.includes(screen.index);
                const isCopied = copiedKey === `screen-${screen.index}`;

                return (
                  <div
                    key={screen.index}
                    className="flex flex-col items-center gap-2.5"
                    style={{ width: FRAME_W }}
                  >
                    {/* Per-screen Canvas Header */}
                    <div
                      data-no-pan="true"
                      className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl border backdrop-blur-md ${
                        isDarkCanvas
                          ? 'bg-[#141416]/85 border-white/10 text-[#f5f5f7]'
                          : 'bg-white/85 border-black/8 text-[#111111]'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleSelectScreen(screen.index)}
                          className="w-3.5 h-3.5 rounded accent-[var(--accent)] cursor-pointer shrink-0"
                          title={lang === 'zh' ? '包含在 ZIP 导出中' : 'Include in ZIP export'}
                        />
                        <span
                          className={`text-[11px] font-mono-code font-semibold px-1.5 py-0.5 rounded-md tabular-nums ${
                            isInteractive
                              ? 'bg-[var(--accent)] text-white'
                              : isDarkCanvas
                                ? 'bg-white/10 text-white/75'
                                : 'bg-black/6 text-black/65'
                          }`}
                        >
                          {screen.index}
                        </span>
                        <span className="text-xs font-medium truncate">
                          {lang === 'zh' ? screen.titleZh : screen.titleEn}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopySingleScreen(idx)}
                        className={`press-tactile shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium cursor-pointer ${
                          isDarkCanvas
                            ? 'hover:bg-white/10 text-white/75 hover:text-white'
                            : 'hover:bg-black/6 text-black/65 hover:text-black'
                        }`}
                      >
                        {isCopied ? (
                          <Check className="w-3 h-3 text-[#34c759]" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                        <span>
                          {isCopied
                            ? lang === 'zh'
                              ? '已复制'
                              : 'Copied'
                            : lang === 'zh'
                              ? '复制此屏'
                              : 'Copy'}
                        </span>
                      </button>
                    </div>

                    {/* iPhone 16 Pro Realistic Device Frame */}
                    <div
                      onDoubleClick={(e) => {
                        e.stopPropagation();
                        setActiveScreen(screen.index);
                        setInspectedIdx(idx);
                      }}
                      className={`relative rounded-[44px] p-[11px] transition-shadow duration-200 ${
                        isInteractive
                          ? 'ring-2 ring-[var(--accent)] ring-offset-2 ring-offset-transparent'
                          : ''
                      }`}
                      style={{
                        width: FRAME_W,
                        height: FRAME_H,
                        background: isDarkCanvas
                          ? 'linear-gradient(145deg, #2c2c30 0%, #17171a 55%, #0e0e11 100%)'
                          : 'linear-gradient(145deg, #2a2a2e 0%, #18181b 60%, #111113 100%)',
                        boxShadow: isDarkCanvas
                          ? '0 28px 70px rgba(0,0,0,0.65), inset 0 0 0 1px rgba(255,255,255,0.18)'
                          : '0 24px 60px rgba(0,0,0,0.22), inset 0 0 0 1px rgba(255,255,255,0.2)',
                      }}
                    >
                      {/* Side Hardware Buttons */}
                      <span className="absolute -left-[2.5px] top-[96px] w-[2.5px] h-7 rounded-l bg-[#3a3a40]" />
                      <span className="absolute -left-[2.5px] top-[138px] w-[2.5px] h-11 rounded-l bg-[#3a3a40]" />
                      <span className="absolute -left-[2.5px] top-[192px] w-[2.5px] h-11 rounded-l bg-[#3a3a40]" />
                      <span className="absolute -right-[2.5px] top-[148px] w-[2.5px] h-16 rounded-r bg-[#3a3a40]" />

                      {/* Inner OLED Viewport */}
                      <div
                        className="relative w-full h-full rounded-[34px] overflow-hidden"
                        style={{
                          width: PHONE_W,
                          height: PHONE_H,
                          backgroundColor: isDarkCanvas ? '#050507' : '#f5f5f7',
                        }}
                      >
                        {/* Dynamic Island Pill */}
                        <div className="pointer-events-none absolute top-2.5 left-1/2 -translate-x-1/2 z-20 w-[86px] h-[24px] rounded-full bg-[#09090b] flex items-center justify-end pr-2 shadow-inner border border-white/5">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#151822] ring-1 ring-white/10" />
                        </div>

                        {/* Live Screen Iframe */}
                        <iframe
                          ref={(el) => {
                            iframeRefs.current[idx] = el;
                          }}
                          title={`${suite.titleEn} ${screen.index} ${screen.titleEn}`}
                          srcDoc={initialScreenHtmls[idx]}
                          onLoad={() => syncSingleFrame(idx)}
                          sandbox="allow-scripts allow-same-origin"
                          className="w-full h-full border-0 block"
                          style={{
                            pointerEvents: isInteractive ? 'auto' : 'none',
                          }}
                        />

                        {/* Transparent Drag / Double-Click Shield when not in interactive mode */}
                        {!isInteractive && (
                          <div
                            className="absolute inset-0 z-10 flex items-end justify-center pb-8 opacity-0 hover:opacity-100 transition-opacity duration-200"
                            style={{
                              background:
                                'linear-gradient(to top, rgba(0,0,0,0.34) 0%, rgba(0,0,0,0) 28%)',
                            }}
                          >
                            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-black/75 text-white backdrop-blur-md border border-white/15">
                              {lang === 'zh' ? '双击进入交互' : 'Double-click to interact'}
                            </span>
                          </div>
                        )}

                        {/* Home Indicator Bar */}
                        <div
                          className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 z-20 w-[104px] h-[4px] rounded-full"
                          style={{
                            backgroundColor: isDarkCanvas
                              ? 'rgba(255,255,255,0.42)'
                              : 'rgba(0,0,0,0.26)',
                          }}
                        />
                      </div>
                    </div>

                    {/* Subtitle under phone */}
                    <p
                      className={`text-[11px] text-center max-w-[260px] truncate ${
                        isDarkCanvas ? 'text-white/50' : 'text-black/50'
                      }`}
                    >
                      {lang === 'zh' ? screen.subtitleZh : screen.subtitleEn}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Floating Control Dock */}
          <div
            data-no-pan="true"
            className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 max-w-[calc(100%-24px)]"
          >
            <div
              className={`flex items-center flex-nowrap whitespace-nowrap gap-1.5 sm:gap-2 px-2.5 py-1.5 rounded-full border backdrop-blur-xl shadow-lg overflow-x-auto ${
                isDarkCanvas
                  ? 'bg-[#141416]/88 border-white/12 text-[#f5f5f7]'
                  : 'bg-white/90 border-black/10 text-[#111111]'
              }`}
            >
              {/* Interaction Hint */}
              {!drawerOpen && (
                <>
                  <span
                    className={`hidden xl:inline-block shrink-0 whitespace-nowrap text-[11px] pl-1.5 pr-1 ${
                      isDarkCanvas ? 'text-white/55' : 'text-black/55'
                    }`}
                  >
                    {prototypeMode
                      ? lang === 'zh'
                        ? '原型模式：4 屏均可直接交互'
                        : 'Prototype: all 4 screens live'
                      : lang === 'zh'
                        ? '拖拽平移 · ⌘滚轮缩放 · 双击交互'
                        : 'Drag to pan · ⌘+Wheel zoom · Double-click screen'}
                  </span>

                  <span className="hidden xl:block shrink-0 h-3.5 w-px bg-current opacity-15" />
                </>
              )}

              {/* Screen Focus Switcher (< 01 02 03 04 >) */}
              <div className="flex items-center shrink-0 gap-0.5">
                <button
                  type="button"
                  onClick={() =>
                    focusScreen(activeFocusIndex <= 0 ? 3 : activeFocusIndex - 1)
                  }
                  className="press-tactile w-6 h-6 rounded-full flex items-center justify-center hover:bg-current/10 cursor-pointer shrink-0"
                  title={lang === 'zh' ? '聚焦上一屏' : 'Previous screen'}
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                {suite.screens.map((s, i) => (
                  <button
                    key={s.index}
                    type="button"
                    onClick={() => focusScreen(i)}
                    className={`press-tactile h-6 px-2 rounded-full text-[11px] font-mono-code font-medium tabular-nums cursor-pointer shrink-0 whitespace-nowrap ${
                      activeScreen === s.index
                        ? 'bg-[var(--accent)] text-white'
                        : 'hover:bg-current/10 opacity-75 hover:opacity-100'
                    }`}
                  >
                    {s.index}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    focusScreen(activeFocusIndex < 0 || activeFocusIndex >= 3 ? 0 : activeFocusIndex + 1)
                  }
                  className="press-tactile w-6 h-6 rounded-full flex items-center justify-center hover:bg-current/10 cursor-pointer shrink-0"
                  title={lang === 'zh' ? '聚焦下一屏' : 'Next screen'}
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <span className="h-3.5 w-px bg-current opacity-15 shrink-0" />

              {/* Layout Toggle */}
              <div className="flex items-center shrink-0 gap-0.5 p-0.5 rounded-full bg-current/8">
                <button
                  type="button"
                  onClick={() => setLayoutMode('row')}
                  className={`press-tactile inline-flex items-center gap-1 h-6 px-2.5 rounded-full text-[11px] font-medium cursor-pointer shrink-0 whitespace-nowrap ${
                    layoutMode === 'row'
                      ? isDarkCanvas
                        ? 'bg-white text-black'
                        : 'bg-black text-white'
                      : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <LayoutList className="w-3 h-3 shrink-0" />
                  <span className="hidden sm:inline whitespace-nowrap">
                    {lang === 'zh' ? '单行展开' : 'Row'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setLayoutMode('grid')}
                  className={`press-tactile inline-flex items-center gap-1 h-6 px-2.5 rounded-full text-[11px] font-medium cursor-pointer shrink-0 whitespace-nowrap ${
                    layoutMode === 'grid'
                      ? isDarkCanvas
                        ? 'bg-white text-black'
                        : 'bg-black text-white'
                      : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <Grid2X2 className="w-3 h-3 shrink-0" />
                  <span className="hidden sm:inline whitespace-nowrap">
                    {lang === 'zh' ? '2×2 网格' : '2×2'}
                  </span>
                </button>
              </div>

              <span className="h-3.5 w-px bg-current opacity-15 shrink-0" />

              {/* Fit to Screen */}
              <button
                type="button"
                onClick={fitToScreen}
                className="press-tactile inline-flex items-center gap-1 h-6 px-2.5 rounded-full text-[11px] font-medium hover:bg-current/10 cursor-pointer shrink-0 whitespace-nowrap"
                title={lang === 'zh' ? '适应屏幕 (⌘0)' : 'Fit to screen (⌘0)'}
              >
                <Maximize2 className="w-3 h-3 shrink-0" />
                <span className="hidden md:inline whitespace-nowrap">
                  {lang === 'zh' ? '适应屏幕 (⌘0)' : 'Fit (⌘0)'}
                </span>
              </button>

              {/* Zoom Stepper */}
              <div className="flex items-center shrink-0 gap-0.5 pl-0.5">
                <button
                  type="button"
                  onClick={() => setZoom((z) => clamp(z - 10, 35, 135))}
                  className="press-tactile w-6 h-6 rounded-full flex items-center justify-center hover:bg-current/10 cursor-pointer shrink-0"
                  aria-label="Zoom out"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="w-10 text-center text-[11px] font-mono-code tabular-nums shrink-0">
                  {zoom}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoom((z) => clamp(z + 10, 35, 135))}
                  className="press-tactile w-6 h-6 rounded-full flex items-center justify-center hover:bg-current/10 cursor-pointer shrink-0"
                  aria-label="Zoom in"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Collapsible Right Params & Code Drawer */}
        {drawerOpen && (
          <aside className="w-[380px] lg:w-[410px] shrink-0 h-full border-l border-[var(--hairline)] bg-[var(--bg)] flex flex-col min-h-0 z-20">
            <div className="p-4 border-b border-[var(--hairline)] space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-[var(--accent)]" />
                  <h2 className="text-sm font-semibold">
                    {lang === 'zh' ? '实时调参 & 4 屏源码' : 'Live Params & 4-Screen Code'}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={resetParams}
                  className="press-tactile inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-[var(--surface)] cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>{lang === 'zh' ? '重置' : 'Reset'}</span>
                </button>
              </div>
              <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                {lang === 'zh' ? suite.summaryZh : suite.summaryEn}
              </p>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-5">
              {/* Live Params */}
              {suite.params.length > 0 && (
                <div className="p-3.5 rounded-2xl border border-[var(--hairline)] bg-[var(--surface)]/55 space-y-3.5">
                  {suite.params.map(renderParamControl)}
                </div>
              )}

              {/* Screen Inspector Tabs */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink)]">
                    <Code2 className="w-3.5 h-3.5 text-[var(--accent)]" />
                    {lang === 'zh' ? '单屏完整源码（100% 开放）' : 'Standalone Screen HTML (Open)'}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleCopySingleScreen(inspectedIdx)}
                      className="press-tactile inline-flex items-center gap-1 h-7 px-2.5 rounded-lg text-xs font-medium border border-[var(--hairline)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] cursor-pointer"
                    >
                      {copiedKey === `screen-${inspectedScreen.index}` ? (
                        <Check className="w-3 h-3 text-[var(--accent-green)]" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                      <span>{lang === 'zh' ? '复制' : 'Copy'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadSingleScreen(inspectedIdx)}
                      className="press-tactile inline-flex items-center gap-1 h-7 px-2.5 rounded-lg text-xs font-medium border border-[var(--hairline)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] cursor-pointer"
                    >
                      <Download className="w-3 h-3" />
                      <span>.html</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-[var(--surface)] border border-[var(--hairline)]">
                  {suite.screens.map((s, idx) => (
                    <button
                      key={s.index}
                      type="button"
                      onClick={() => setInspectedIdx(idx)}
                      className={`press-tactile py-1.5 rounded-lg text-xs font-mono-code font-medium tabular-nums cursor-pointer ${
                        inspectedIdx === idx
                          ? 'bg-[var(--bg)] text-[var(--ink)] shadow-xs border border-[var(--hairline)]'
                          : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {s.index}
                    </button>
                  ))}
                </div>

                <div className="text-xs text-[var(--ink-secondary)]">
                  <strong className="text-[var(--ink)] font-medium">
                    {lang === 'zh' ? inspectedScreen.titleZh : inspectedScreen.titleEn}
                  </strong>{' '}
                  — {lang === 'zh' ? inspectedScreen.subtitleZh : inspectedScreen.subtitleEn}
                </div>

                <pre className="p-3.5 rounded-2xl bg-[#141413] text-[#e7e6e0] font-mono-code text-[11px] leading-relaxed overflow-x-auto max-h-[380px] overflow-y-auto border border-white/10">
                  <code>{inspectedHtml}</code>
                </pre>
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
};

export default AppCanvasStudioPage;
