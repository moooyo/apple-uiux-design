import { LIQUID_GLASS_RUNTIME_JS } from './liquidGlassRuntime';
import { SPRING_RUNTIME_JS } from './springRuntime';
import { STUDIO_BRIDGE_JS } from './studioBridge';
import type { AppScreenDefinition, AppSuiteItem, ComponentItem, StageTheme } from './types';

export function getDefaultParams(item: { params: { key: string; defaultValue: number | string | boolean }[] }): Record<string, number | string | boolean> {
  const out: Record<string, number | string | boolean> = {};
  for (const p of item.params) {
    out[p.key] = p.defaultValue;
  }
  return out;
}

const SANDBOX_BASE_CSS = `
*, *::before, *::after { box-sizing: border-box; }
html, body {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", Inter, "PingFang SC", "Noto Sans SC", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
  user-select: none;
  -webkit-user-select: none;
  transition: background-color 220ms cubic-bezier(0.4, 0, 0.2, 1), color 220ms cubic-bezier(0.4, 0, 0.2, 1);
}
:root, [data-theme="light"] {
  --stage-bg: #ffffff;
  --stage-gallery: #f6f7fa;
  --card-bg: #ffffff;
  --card-surface: #f2f2f7;
  --ink: #111111;
  --ink-2: #6e6e73;
  --ink-3: #86868b;
  --line: rgba(0, 0, 0, 0.08);
  --line-strong: rgba(0, 0, 0, 0.14);
  --glass-bg: rgba(255, 255, 255, 0.78);
  --glass-border: rgba(255, 255, 255, 0.92);
  --glass-clear-bg: rgba(255, 255, 255, 0.34);
  --glass-clear-dim: rgba(0, 0, 0, 0.35);
  --glass-prominent-bg: #0088ff;
  --accent: #0088ff;
  --apple-blue: #0088ff;
  --apple-green: #34c759;
  --apple-red: #ff383c;
  --apple-amber: #ff8d28;
  --apple-orange: #ff8d28;
  --apple-yellow: #ffcc00;
  --apple-mint: #00c8b3;
  --apple-teal: #00c3d0;
  --apple-cyan: #00c0e8;
  --apple-indigo: #6155f5;
  --apple-purple: #cb30e0;
  --apple-pink: #ff2d55;
  --apple-brown: #ac7f5e;
}
[data-theme="dark"] {
  --stage-bg: #040406;
  --stage-gallery: #07070a;
  --card-bg: #111114;
  --card-surface: #1c1c1e;
  --ink: #f5f5f7;
  --ink-2: #a1a1a6;
  --ink-3: #6e6e73;
  --line: rgba(255, 255, 255, 0.11);
  --line-strong: rgba(255, 255, 255, 0.2);
  --glass-bg: rgba(28, 28, 32, 0.74);
  --glass-border: rgba(255, 255, 255, 0.18);
  --glass-clear-bg: rgba(255, 255, 255, 0.1);
  --glass-clear-dim: rgba(0, 0, 0, 0.35);
  --glass-prominent-bg: #0091ff;
  --accent: #0091ff;
  --apple-blue: #0091ff;
  --apple-green: #30d158;
  --apple-red: #ff4245;
  --apple-amber: #ff9230;
  --apple-orange: #ff9230;
  --apple-yellow: #ffd600;
  --apple-mint: #00dac3;
  --apple-teal: #00d2e0;
  --apple-cyan: #3cd3fe;
  --apple-indigo: #6d7cff;
  --apple-purple: #db34f2;
  --apple-pink: #ff375f;
  --apple-brown: #b78a66;
}
@media (prefers-contrast: more) {
  :root, [data-theme="light"] {
    --accent: #1e6ef4;
    --apple-blue: #1e6ef4;
    --apple-green: #008932;
    --apple-red: #e9152d;
    --apple-amber: #c55300;
    --apple-orange: #c55300;
    --apple-yellow: #a16a00;
    --apple-mint: #008575;
    --apple-teal: #008198;
    --apple-cyan: #007eae;
    --apple-indigo: #564ade;
    --apple-purple: #b02fc2;
    --apple-pink: #e7124d;
    --apple-brown: #956d51;
    --line: rgba(0, 0, 0, 0.24);
    --line-strong: rgba(0, 0, 0, 0.4);
    --glass-bg: rgba(255, 255, 255, 0.94);
  }
  [data-theme="dark"] {
    --accent: #5cb8ff;
    --apple-blue: #5cb8ff;
    --apple-green: #4ad968;
    --apple-red: #ff6165;
    --apple-amber: #ffa056;
    --apple-orange: #ffa056;
    --apple-yellow: #fedf43;
    --apple-mint: #54dfcb;
    --apple-teal: #3bddec;
    --apple-cyan: #6dd9ff;
    --apple-indigo: #a7aaff;
    --apple-purple: #ea8dff;
    --apple-pink: #ff8ac4;
    --apple-brown: #dba679;
    --line: rgba(255, 255, 255, 0.26);
    --line-strong: rgba(255, 255, 255, 0.44);
    --glass-bg: rgba(18, 18, 22, 0.94);
  }
}
@media (prefers-reduced-transparency: reduce) {
  :root, [data-theme="light"] {
    --glass-bg: #ffffff;
    --glass-clear-bg: #f5f5f7;
  }
  [data-theme="dark"] {
    --glass-bg: #1c1c1e;
    --glass-clear-bg: #1c1c1e;
  }
  * {
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
  }
}
body {
  background: var(--stage-bg);
  color: var(--ink);
  display: flex;
  align-items: center;
  justify-content: center;
}
#stage {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.mono {
  font-family: "JetBrains Mono", "SF Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
  font-variant-numeric: tabular-nums;
}
.tabular {
  font-variant-numeric: tabular-nums;
}
`;

export function buildStandaloneHtml(
  item: ComponentItem,
  params?: Record<string, number | string | boolean>,
  stageTheme?: StageTheme,
  speed = 1
): string {
  const resolvedParams = { ...getDefaultParams(item), ...(params || {}) };
  const resolvedTheme = stageTheme ?? item.defaultStageTheme;
  const serializedInit = JSON.stringify({
    slug: item.slug,
    theme: resolvedTheme,
    speed,
    params: resolvedParams,
  }).replace(/<\/script/gi, '<\\/script');

  const webglScript = item.usesWebGL ? `<script>${LIQUID_GLASS_RUNTIME_JS}</script>` : '';
  const webPageBaseCss =
    item.section === 'web'
      ? `
html, body {
  height: auto;
  min-height: 100%;
  overflow-x: hidden;
  overflow-y: auto;
  display: block;
  user-select: auto;
  -webkit-user-select: auto;
}
#stage {
  display: block;
  width: 100%;
  height: auto;
  min-height: 100%;
  overflow: visible;
}
`
      : '';

  return `<!DOCTYPE html>
<html lang="zh-CN" data-theme="${resolvedTheme}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${item.titleEn} — Forma Studio</title>
  <style>${SANDBOX_BASE_CSS}${webPageBaseCss}\n${item.css}</style>
</head>
<body data-theme="${resolvedTheme}">
  <div id="stage">${item.html}</div>
  <script>
    window.FORMA = Object.assign(window.FORMA || {}, ${serializedInit});
  </script>
  <script>${SPRING_RUNTIME_JS}</script>
  ${webglScript}
  <script>${STUDIO_BRIDGE_JS}</script>
  <script>
    (function() {
      const stage = document.getElementById('stage');
      const FORMA = window.FORMA;
      ${item.js}
    })();
  </script>
</body>
</html>`;
}

export function buildAppScreenHtml(
  suite: AppSuiteItem,
  screen: AppScreenDefinition,
  params?: Record<string, number | string | boolean>,
  stageTheme?: StageTheme,
  speed = 1
): string {
  const resolvedParams = { ...getDefaultParams(suite), ...(params || {}) };
  const resolvedTheme = stageTheme ?? suite.defaultStageTheme;
  const serializedInit = JSON.stringify({
    slug: `${suite.slug}-${screen.index}`,
    suiteSlug: suite.slug,
    screenIndex: screen.index,
    theme: resolvedTheme,
    speed,
    params: resolvedParams,
  }).replace(/<\/script/gi, '<\\/script');

  return `<!DOCTYPE html>
<html lang="zh-CN" data-theme="${resolvedTheme}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${suite.titleEn} · ${screen.index} ${screen.titleEn}</title>
  <style>
    ${SANDBOX_BASE_CSS}
    body { display: block; overflow: hidden; }
    #stage { display: block; width: 100%; height: 100%; }
    ${screen.css}
  </style>
</head>
<body data-theme="${resolvedTheme}">
  <div id="stage">${screen.html}</div>
  <script>
    window.FORMA = Object.assign(window.FORMA || {}, ${serializedInit});
  </script>
  <script>${SPRING_RUNTIME_JS}</script>
  <script>${STUDIO_BRIDGE_JS}</script>
  <script>
    (function() {
      const stage = document.getElementById('stage');
      const FORMA = window.FORMA;
      ${screen.js}
    })();
  </script>
</body>
</html>`;
}

export function buildAiPromptBundle(
  item: ComponentItem,
  params: Record<string, number | string | boolean>,
  stageTheme: StageTheme,
  lang: 'zh' | 'en'
): string {
  const standalone = buildStandaloneHtml(item, params, stageTheme, 1);
  if (lang === 'zh') {
    return `# Forma 组件集成提示词 — ${item.titleZh} (${item.titleEn})

## 设计目标
- **组件定位**：${item.summaryZh}
- **所属分类**：${item.section === 'apple' ? 'Apple UI · 液态玻璃' : item.section === 'web' ? '旗舰官网整页 · 交互体验' : '60fps UI 动效与微交互'} (${item.tags.join(' · ')})
- **视觉材质**：${stageTheme === 'dark' ? 'OLED 黑曜石暗黑舞台 (#050507)，+4% 亮度阶梯与 1px 顶光描边' : 'Apple Gallery 纯白/浅灰光学舞台 (#F5F5F7 / #FFFFFF) 与 1px 极细半透明轮廓'}${item.usesWebGL ? '，单 Pass WebGL2 SDF 物理折射液态玻璃' : ''}
- **当前实时调参配置**：
\`\`\`json
${JSON.stringify(params, null, 2)}
\`\`\`

## 集成要求
1. 保持阻尼弹簧物理、0.97 按压景深与 GPU 合成属性（transform / opacity），严禁卡顿或抖动。
2. 支持鼠标/触控无缝接管与静止自动循环演示，响应 \`prefers-reduced-motion\`。
3. 请直接根据当前项目的框架（React / Vue / Next.js / 原生 HTML）重构以下零依赖完整源码，保留全部动效与参数能力：

\`\`\`html
${standalone}
\`\`\`
`;
  }

  return `# Forma Component Integration Prompt — ${item.titleEn}

## Design Intent
- **Overview**: ${item.summaryEn}
- **Category**: ${item.section === 'apple' ? 'Apple UI · Liquid Glass' : item.section === 'web' ? 'Flagship Web Page' : '60fps UI Motion'} (${item.tags.join(' · ')})
- **Material Stage**: ${stageTheme === 'dark' ? 'OLED Obsidian hardware stage (#050507) with +4% luminance steps & 1px top-lit hairlines' : 'Apple-Gallery crisp white optical stage (#F5F5F7 / #FFFFFF) with 1px translucent rings'}${item.usesWebGL ? ' + single-pass WebGL2 SDF Liquid Glass refraction' : ''}
- **Active Tuned Parameters**:
\`\`\`json
${JSON.stringify(params, null, 2)}
\`\`\`

## Integration Requirements
1. Preserve damped spring continuity, 0.97 tactile press depth, and GPU-composited transforms at 60fps.
2. Maintain seamless pointer handoff, idle showcase loop, and \`prefers-reduced-motion\` support.
3. Adapt the zero-dependency standalone implementation below cleanly into the target framework:

\`\`\`html
${standalone}
\`\`\`
`;
}

export function buildAppSuiteAiPromptBundle(
  suite: AppSuiteItem,
  params: Record<string, number | string | boolean>,
  stageTheme: StageTheme,
  lang: 'zh' | 'en'
): string {
  const screensCode = suite.screens
    .map(
      (s) =>
        `### Screen ${s.index} — ${lang === 'zh' ? s.titleZh : s.titleEn}\n\`\`\`html\n${buildAppScreenHtml(suite, s, params, stageTheme, 1)}\n\`\`\``
    )
    .join('\n\n');

  return `# ${lang === 'zh' ? suite.titleZh : suite.titleEn} — 4-Screen Mobile Design System Bundle\n\n${lang === 'zh' ? suite.summaryZh : suite.summaryEn}\n\n${screensCode}`;
}
