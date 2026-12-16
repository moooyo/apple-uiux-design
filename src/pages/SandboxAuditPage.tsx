import React, { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ALL_CATALOG_ITEMS, isAppSuite, useCatalogItem } from '../catalog';
import { buildAppScreenHtml, buildStandaloneHtml } from '../engine/sandboxBuilder';
import type { AppSuiteItem } from '../engine/types';

function buildAppSuiteShowcaseHtml(suite: AppSuiteItem): string {
  const isDark = suite.defaultStageTheme === 'dark';
  const screenHtmls = suite.screens.map((s) => buildAppScreenHtml(suite, s));
  const serializedScreens = JSON.stringify(screenHtmls).replace(/<\/script/gi, '<\\/script');
  const labels = suite.screens.map((s) => ({ index: s.index, title: s.titleZh }));
  const serializedLabels = JSON.stringify(labels).replace(/<\/script/gi, '<\\/script');

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${suite.titleEn} — 4-Screen Showcase</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", Inter, "PingFang SC", system-ui, sans-serif;
      background-color: ${isDark ? '#0b0b0d' : '#f3f3f6'};
      background-image: radial-gradient(${isDark ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.12)'} 1px, transparent 1px);
      background-size: 16px 16px;
      color: ${isDark ? '#f5f5f7' : '#111111'};
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .board {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      padding: 16px;
      width: 100%;
      height: 100%;
    }
    .phone-col {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      will-change: transform;
      animation: floatPhone 4.2s ease-in-out infinite;
    }
    .phone-col:nth-child(2) { animation-delay: -1.05s; }
    .phone-col:nth-child(3) { animation-delay: -2.1s; }
    .phone-col:nth-child(4) { animation-delay: -3.15s; }
    @keyframes floatPhone {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-4px); }
    }
    .phone-label {
      font-size: 9px;
      font-weight: 600;
      letter-spacing: -0.01em;
      color: ${isDark ? 'rgba(245,245,247,0.72)' : 'rgba(17,17,17,0.65)'};
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .phone-idx {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 8px;
      padding: 1px 4px;
      border-radius: 4px;
      background: ${isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.07)'};
    }
    .bezel {
      position: relative;
      width: 114px;
      height: 242px;
      padding: 4px;
      border-radius: 20px;
      background: linear-gradient(145deg, #2d2d32 0%, #17171a 60%, #0d0d10 100%);
      box-shadow: ${
        isDark
          ? '0 14px 32px rgba(0,0,0,0.65), inset 0 0 0 0.75px rgba(255,255,255,0.22)'
          : '0 12px 26px rgba(0,0,0,0.18), inset 0 0 0 0.75px rgba(255,255,255,0.24)'
      };
    }
    .viewport {
      position: relative;
      width: 106px;
      height: 234px;
      border-radius: 16px;
      overflow: hidden;
      background: ${isDark ? '#050507' : '#f5f5f7'};
    }
    .island {
      position: absolute;
      top: 5px;
      left: 50%;
      transform: translateX(-50%);
      width: 32px;
      height: 9px;
      border-radius: 999px;
      background: #09090b;
      z-index: 5;
      pointer-events: none;
    }
    .screen-frame {
      position: absolute;
      top: 0;
      left: 0;
      width: 286px;
      height: 619px;
      border: 0;
      transform: scale(0.371);
      transform-origin: top left;
      pointer-events: none;
    }
  </style>
</head>
<body>
  <div class="board" id="board"></div>
  <script>
    (function() {
      const htmls = ${serializedScreens};
      const labels = ${serializedLabels};
      const board = document.getElementById('board');
      htmls.forEach((doc, idx) => {
        const col = document.createElement('div');
        col.className = 'phone-col';
        const lbl = document.createElement('div');
        lbl.className = 'phone-label';
        lbl.innerHTML = '<span class="phone-idx">' + labels[idx].index + '</span><span>' + labels[idx].title + '</span>';
        const bezel = document.createElement('div');
        bezel.className = 'bezel';
        const vp = document.createElement('div');
        vp.className = 'viewport';
        const island = document.createElement('div');
        island.className = 'island';
        const iframe = document.createElement('iframe');
        iframe.className = 'screen-frame';
        iframe.setAttribute('sandbox', 'allow-scripts allow-same-origin');
        iframe.srcdoc = doc;
        vp.appendChild(island);
        vp.appendChild(iframe);
        bezel.appendChild(vp);
        col.appendChild(lbl);
        col.appendChild(bezel);
        board.appendChild(col);
      });
    })();
  </script>
</body>
</html>`;
}

export const SandboxManifestPage: React.FC = () => {
  const manifest = useMemo(
    () =>
      ALL_CATALOG_ITEMS.map((i) => ({
        slug: i.slug,
        titleZh: i.titleZh,
        section: i.section,
        group: 'group' in i ? i.group : 'app',
      })),
    []
  );

  return (
    <pre
      id="manifest-json"
      style={{
        margin: 0,
        padding: 16,
        fontFamily: 'monospace',
        fontSize: 12,
        whiteSpace: 'pre-wrap',
      }}
    >
      {JSON.stringify(manifest)}
    </pre>
  );
};

export const SandboxAuditPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [ready, setReady] = useState(false);

  const { item, meta, loading } = useCatalogItem(slug);

  useEffect(() => {
    setReady(false);
  }, [slug]);

  const srcDoc = useMemo(() => {
    if (!item) return '';
    if (isAppSuite(item)) {
      return buildAppSuiteShowcaseHtml(item);
    }
    return buildStandaloneHtml(item);
  }, [item]);

  if (loading) {
    return (
      <div
        style={{
          width: '100vw',
          height: '100vh',
          background: meta?.defaultStageTheme === 'dark' ? '#040406' : '#ffffff',
        }}
      />
    );
  }

  if (!item) {
    return (
      <div
        style={{
          width: '100vw',
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'monospace',
          background: '#111',
          color: '#f5f5f7',
        }}
      >
        Unknown sandbox slug: {slug}
      </div>
    );
  }

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        margin: 0,
        padding: 0,
        background: item.defaultStageTheme === 'dark' ? '#050507' : '#f5f5f7',
      }}
    >
      <iframe
        key={item.slug}
        title={item.titleEn}
        data-sandbox-ready={ready ? 'true' : 'false'}
        srcDoc={srcDoc}
        sandbox="allow-scripts allow-same-origin"
        onLoad={() => {
          const delay = isAppSuite(item) ? 180 : 40;
          window.setTimeout(() => setReady(true), delay);
        }}
        style={{
          width: '100%',
          height: '100%',
          border: 0,
          display: 'block',
        }}
      />
    </div>
  );
};

export default SandboxAuditPage;
