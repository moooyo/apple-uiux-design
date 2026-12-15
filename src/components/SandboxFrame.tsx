import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  buildAppScreenHtml,
  buildStandaloneHtml,
  getDefaultParams,
} from '../engine/sandboxBuilder';
import type {
  AnyCatalogItem,
  AppScreenDefinition,
  AppSuiteItem,
  ComponentItem,
  StageTheme,
} from '../engine/types';
import { isAppSuite } from '../engine/types';

export interface SandboxFrameProps {
  item: AnyCatalogItem;
  /**
   * For AppSuiteItem: 0..3 renders a single full screen; undefined renders a 4-screen miniature preview.
   */
  screenIndex?: number;
  params?: Record<string, number | string | boolean>;
  stageTheme?: StageTheme;
  speed?: number;
  interactive?: boolean;
  className?: string;
  title?: string;
  resetNonce?: number;
}

interface SingleIframeProps {
  docKey: string;
  initialSrcDoc: string;
  params: Record<string, number | string | boolean>;
  stageTheme: StageTheme;
  speed: number;
  interactive: boolean;
  title: string;
  className?: string;
  resetNonce?: number;
  onReadyChange?: (ready: boolean) => void;
}

const SingleSandboxIframe: React.FC<SingleIframeProps> = ({
  docKey,
  initialSrcDoc,
  params,
  stageTheme,
  speed,
  interactive,
  title,
  className,
  resetNonce,
  onReadyChange,
}) => {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const loadedRef = useRef(false);
  const [ready, setReady] = useState(false);

  const latestRef = useRef({ params, stageTheme, speed });
  latestRef.current = { params, stageTheme, speed };

  const paramsKey = useMemo(() => JSON.stringify(params), [params]);

  useEffect(() => {
    loadedRef.current = false;
    setReady(false);
    onReadyChange?.(false);
  }, [docKey, onReadyChange]);

  const postToFrame = (payload: Record<string, unknown>) => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    try {
      win.postMessage({ source: 'forma-studio', ...payload }, '*');
    } catch {
      // Ignore cross-origin or detached iframe errors
    }
  };

  const handleLoad = () => {
    loadedRef.current = true;
    setReady(true);
    onReadyChange?.(true);
    const { params: curParams, stageTheme: curTheme, speed: curSpeed } = latestRef.current;
    postToFrame({ type: 'SET_THEME', theme: curTheme });
    postToFrame({ type: 'SET_SPEED', speed: curSpeed });
    postToFrame({ type: 'SET_PARAMS', params: curParams });
  };

  useEffect(() => {
    if (!loadedRef.current) return;
    postToFrame({ type: 'SET_THEME', theme: stageTheme });
  }, [stageTheme]);

  useEffect(() => {
    if (!loadedRef.current) return;
    postToFrame({ type: 'SET_SPEED', speed });
  }, [speed]);

  useEffect(() => {
    if (!loadedRef.current) return;
    postToFrame({ type: 'SET_PARAMS', params });
  }, [paramsKey]);

  useEffect(() => {
    if (!loadedRef.current || !resetNonce) return;
    postToFrame({
      type: 'RESET',
      params: latestRef.current.params,
      theme: latestRef.current.stageTheme,
      speed: latestRef.current.speed,
    });
  }, [resetNonce]);

  return (
    <iframe
      ref={iframeRef}
      key={docKey}
      srcDoc={initialSrcDoc}
      title={title}
      sandbox="allow-scripts allow-same-origin"
      loading="lazy"
      onLoad={handleLoad}
      data-sandbox-ready={ready ? 'true' : undefined}
      className={[
        'block border-0 bg-transparent',
        interactive ? 'pointer-events-auto' : 'pointer-events-none',
        className || 'w-full h-full',
      ].join(' ')}
    />
  );
};

interface QuadAppPreviewProps {
  suite: AppSuiteItem;
  params: Record<string, number | string | boolean>;
  stageTheme: StageTheme;
  speed: number;
  interactive: boolean;
  className?: string;
  resetNonce?: number;
}

const PHONE_W = 375;
const PHONE_H = 780;

const QuadAppPreview: React.FC<QuadAppPreviewProps> = ({
  suite,
  params,
  stageTheme,
  speed,
  interactive,
  className,
  resetNonce,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(0.2);
  const [readyMask, setReadyMask] = useState<[boolean, boolean, boolean, boolean]>([
    false,
    false,
    false,
    false,
  ]);

  // Capture initial params/theme/speed per suite slug so srcDoc remains stable
  const initialDocs = useMemo(() => {
    const resolvedTheme = stageTheme ?? suite.defaultStageTheme;
    return suite.screens.map((screen: AppScreenDefinition) =>
      buildAppScreenHtml(suite, screen, params, resolvedTheme, speed)
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [suite.slug]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const computeScale = () => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const paddingX = 20;
      const gapX = 8 * 3;
      const paddingY = 20;
      const cellW = Math.max(32, (rect.width - paddingX - gapX) / 4);
      const cellH = Math.max(60, rect.height - paddingY);
      const nextScale = Math.min(cellW / PHONE_W, cellH / PHONE_H);
      setScale(Math.max(0.12, Math.min(0.6, nextScale)));
    };

    computeScale();
    const ro = new ResizeObserver(computeScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const allReady = readyMask.every(Boolean);
  const isDark = stageTheme === 'dark';

  return (
    <div
      ref={containerRef}
      data-sandbox-ready={allReady ? 'true' : undefined}
      className={[
        'relative w-full h-full flex items-center justify-center gap-2 px-2.5 py-2.5 overflow-hidden select-none',
        isDark ? 'dot-grid-dark' : 'dot-grid-light',
        interactive ? 'pointer-events-auto' : 'pointer-events-none',
        className || '',
      ].join(' ')}
    >
      {suite.screens.map((screen, idx) => {
        const frameW = Math.round(PHONE_W * scale);
        const frameH = Math.round(PHONE_H * scale);
        return (
          <div
            key={screen.index}
            style={{ width: frameW, height: frameH }}
            className={[
              'relative shrink-0 overflow-hidden rounded-[12px] border shadow-sm',
              isDark
                ? 'border-white/15 bg-[#050507] shadow-black/50'
                : 'border-black/12 bg-white shadow-black/10',
            ].join(' ')}
          >
            <div
              style={{
                width: PHONE_W,
                height: PHONE_H,
                transform: `scale(${scale})`,
                transformOrigin: 'top left',
              }}
            >
              <SingleSandboxIframe
                docKey={`${suite.slug}-quad-${screen.index}`}
                initialSrcDoc={initialDocs[idx]}
                params={params}
                stageTheme={stageTheme}
                speed={speed}
                interactive={interactive}
                title={`${suite.titleEn} · ${screen.index} ${screen.titleEn}`}
                resetNonce={resetNonce}
                onReadyChange={(r) => {
                  setReadyMask((prev) => {
                    if (prev[idx] === r) return prev;
                    const next = [...prev] as [boolean, boolean, boolean, boolean];
                    next[idx] = r;
                    return next;
                  });
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

const SingleAppScreenFrame: React.FC<{
  suite: AppSuiteItem;
  screenIndex: number;
  params: Record<string, number | string | boolean>;
  stageTheme: StageTheme;
  speed: number;
  interactive: boolean;
  className: string;
  title?: string;
  resetNonce?: number;
}> = ({ suite, screenIndex, params, stageTheme, speed, interactive, className, title, resetNonce }) => {
  const safeIdx = Math.max(0, Math.min(suite.screens.length - 1, screenIndex));
  const screen = suite.screens[safeIdx];
  const docKey = `${suite.slug}-screen-${screen.index}`;

  const initialSrcDoc = useMemo(
    () => buildAppScreenHtml(suite, screen, params, stageTheme, speed),
    // Intentionally only rebuild srcDoc when item or screen changes;
    // live updates to params/stageTheme/speed flow through postMessage.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [docKey]
  );

  return (
    <SingleSandboxIframe
      docKey={docKey}
      initialSrcDoc={initialSrcDoc}
      params={params}
      stageTheme={stageTheme}
      speed={speed}
      interactive={interactive}
      title={title || `${suite.titleEn} · ${screen.index} ${screen.titleEn}`}
      className={className}
      resetNonce={resetNonce}
    />
  );
};

const ComponentSandboxFrame: React.FC<{
  comp: ComponentItem;
  params: Record<string, number | string | boolean>;
  stageTheme: StageTheme;
  speed: number;
  interactive: boolean;
  className: string;
  title?: string;
  resetNonce?: number;
}> = ({ comp, params, stageTheme, speed, interactive, className, title, resetNonce }) => {
  const docKey = `comp-${comp.slug}`;

  const initialSrcDoc = useMemo(
    () => buildStandaloneHtml(comp, params, stageTheme, speed),
    // Intentionally keyed only on docKey so prop changes use postMessage smoothly.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [docKey]
  );

  return (
    <SingleSandboxIframe
      docKey={docKey}
      initialSrcDoc={initialSrcDoc}
      params={params}
      stageTheme={stageTheme}
      speed={speed}
      interactive={interactive}
      title={title || `${comp.titleEn} — Forma Studio`}
      className={className}
      resetNonce={resetNonce}
    />
  );
};

export const SandboxFrame: React.FC<SandboxFrameProps> = ({
  item,
  screenIndex,
  params,
  stageTheme,
  speed = 1,
  interactive = true,
  className = 'w-full h-full',
  title,
  resetNonce,
}) => {
  const resolvedTheme: StageTheme = stageTheme ?? item.defaultStageTheme;
  const paramsSerialized = JSON.stringify(params || {});
  const resolvedParams = useMemo(
    () => ({ ...getDefaultParams(item), ...(params || {}) }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [item.slug, paramsSerialized]
  );

  // AppSuite 4-screen miniature preview mode
  if (isAppSuite(item) && screenIndex === undefined) {
    return (
      <QuadAppPreview
        suite={item}
        params={resolvedParams}
        stageTheme={resolvedTheme}
        speed={speed}
        interactive={interactive}
        className={className}
        resetNonce={resetNonce}
      />
    );
  }

  // AppSuite single screen mode
  if (isAppSuite(item)) {
    return (
      <SingleAppScreenFrame
        suite={item}
        screenIndex={screenIndex ?? 0}
        params={resolvedParams}
        stageTheme={resolvedTheme}
        speed={speed}
        interactive={interactive}
        className={className}
        title={title}
        resetNonce={resetNonce}
      />
    );
  }

  // Standard ComponentItem mode
  return (
    <ComponentSandboxFrame
      comp={item as ComponentItem}
      params={resolvedParams}
      stageTheme={resolvedTheme}
      speed={speed}
      interactive={interactive}
      className={className}
      title={title}
      resetNonce={resetNonce}
    />
  );
};

export default SandboxFrame;
