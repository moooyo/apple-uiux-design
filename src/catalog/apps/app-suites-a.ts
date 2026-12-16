import type { AppSuiteItem } from '../../engine/types';

const COMMON_IOS_BASE = `
.ios-screen {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 38px 16px 12px;
  overflow: hidden;
  background: var(--app-bg);
  color: var(--app-ink);
}
.ios-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
  flex-shrink: 0;
}
.ios-eyebrow {
  font-size: 9.5px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--app-muted);
}
.ios-title {
  font-size: 17px;
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.15;
  margin-top: 2px;
}
.ios-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 9px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 600;
  background: var(--app-surface);
  border: 1px solid var(--app-line);
  color: var(--app-ink);
}
.ios-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 8px var(--accent);
}
.ios-body {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.ios-tabbar {
  margin-top: 10px;
  padding-top: 8px;
  border-top: 1px solid var(--app-line);
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 4px;
  flex-shrink: 0;
}
.ios-tab {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  font-size: 9px;
  font-weight: 500;
  color: var(--app-muted);
  opacity: 0.72;
}
.ios-tab svg {
  width: 16px;
  height: 16px;
  stroke: currentColor;
  fill: none;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.ios-tab.active {
  color: var(--accent);
  opacity: 1;
  font-weight: 600;
}
.ios-home-pill {
  width: 96px;
  height: 3.5px;
  border-radius: 999px;
  background: var(--app-ink);
  opacity: 0.18;
  margin: 8px auto 0;
  flex-shrink: 0;
}
.tactile {
  cursor: pointer;
  transition: transform 140ms cubic-bezier(0.2, 0.8, 0.2, 1), background-color 180ms ease, border-color 180ms ease;
}
.tactile:active {
  transform: scale(0.97);
}
`;

const LUMEN_THEME_CSS = `
${COMMON_IOS_BASE}
:root, [data-theme="light"] {
  --app-bg: #f6f4ef;
  --app-surface: #ffffff;
  --app-surface-2: #ece9e2;
  --app-ink: #141414;
  --app-muted: #8a867e;
  --app-line: rgba(20, 20, 20, 0.06);
  --app-shadow: 0 6px 20px rgba(24, 20, 14, 0.055), 0 1px 3px rgba(24, 20, 14, 0.03);
  --pill-active-bg: #141414;
  --pill-active-fg: #ffffff;
}
[data-theme="dark"] {
  --app-bg: #0f0e0c;
  --app-surface: #1a1816;
  --app-surface-2: #25221e;
  --app-ink: #f5f2ec;
  --app-muted: #938d84;
  --app-line: rgba(255, 250, 240, 0.09);
  --app-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
  --pill-active-bg: #f5f2ec;
  --pill-active-fg: #121110;
}
.lumen-screen {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 38px 16px 12px;
  overflow: hidden;
  background: var(--app-bg);
  color: var(--app-ink);
}
.lumen-dock {
  margin-top: auto;
  padding: 4px;
  border-radius: 999px;
  background: var(--app-surface);
  border: 1px solid var(--app-line);
  box-shadow: var(--app-shadow);
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2px;
  flex-shrink: 0;
  position: relative;
  z-index: 5;
}
.lumen-tab {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  padding: 6px 4px;
  border-radius: 999px;
  font-size: 8.5px;
  font-weight: 500;
  color: var(--app-muted);
  transition: background-color 180ms ease, color 180ms ease;
}
.lumen-tab svg {
  width: 14px;
  height: 14px;
  stroke: currentColor;
  fill: none;
  stroke-width: 1.65;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.lumen-tab.active {
  background: var(--pill-active-bg);
  color: var(--pill-active-fg);
  font-weight: 600;
}
.lumen-toggle {
  position: relative;
  width: 38px;
  height: 22px;
  border-radius: 999px;
  border: none;
  background: var(--app-surface-2);
  padding: 0;
  flex-shrink: 0;
  transition: background-color 200ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
.lumen-toggle.on {
  background: var(--pill-active-bg);
}
.lumen-toggle i {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
  transition: transform 220ms cubic-bezier(0.2, 0.9, 0.2, 1);
}
[data-theme="dark"] .lumen-toggle.on i {
  background: #141414;
}
.lumen-toggle.on i {
  transform: translateX(16px);
}
`;

const LUMEN_ICONS: [string, string, string, string] = [
  '<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21.5h4M12 3a6.5 6.5 0 0 0-3.8 11.7V16.5h7.6v-1.8A6.5 6.5 0 0 0 12 3z"/></svg>',
  '<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.8"/></svg>',
  '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l2.5 2"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M4 10.5L12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19v-8.5z"/></svg>',
];

function buildLumenDock(activeIndex: number): string {
  const labels = ['Light', 'Scenes', 'Climate', 'Home'];
  return `<nav class="lumen-dock" aria-label="Lumen Navigation">${labels
    .map(
      (label, i) =>
        `<div class="lumen-tab${i === activeIndex ? ' active' : ''}">${LUMEN_ICONS[i]}<span>${label}</span></div>`
    )
    .join('')}</nav>`;
}

const PULSE_THEME_CSS = `
${COMMON_IOS_BASE}
:root, [data-theme="dark"] {
  --app-bg: #050708;
  --app-surface: #121518;
  --app-surface-2: #1c2024;
  --app-ink: #f5f7f8;
  --app-muted: #76808a;
  --app-line: rgba(255, 255, 255, 0.08);
  --pulse-em: #10d981;
  --pulse-cta-bg: #ffffff;
  --pulse-cta-fg: #07090b;
}
[data-theme="light"] {
  --app-bg: #f3f6f5;
  --app-surface: #ffffff;
  --app-surface-2: #e6ece9;
  --app-ink: #0d1215;
  --app-muted: #657178;
  --app-line: rgba(13, 18, 21, 0.08);
  --pulse-em: #059669;
  --pulse-cta-bg: #0d1215;
  --pulse-cta-fg: #ffffff;
}
.pulse-screen {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 38px 16px 12px;
  overflow: hidden;
  background: var(--app-bg);
  color: var(--app-ink);
}
.pulse-dock {
  margin-top: auto;
  padding: 4px;
  border-radius: 999px;
  background: var(--app-surface);
  border: 1px solid var(--app-line);
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2px;
  flex-shrink: 0;
  position: relative;
  z-index: 5;
}
.pulse-tab {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  padding: 6px 2px 7px;
  border-radius: 999px;
  font-size: 8px;
  font-weight: 500;
  color: var(--app-muted);
}
.pulse-tab svg {
  width: 13.5px;
  height: 13.5px;
  stroke: currentColor;
  fill: none;
  stroke-width: 1.65;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.pulse-tab.active {
  background: var(--app-surface-2);
  color: var(--app-ink);
  font-weight: 600;
}
.pulse-tab.active::after {
  content: '';
  position: absolute;
  bottom: 2px;
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: var(--pulse-em);
  box-shadow: 0 0 6px var(--pulse-em);
}
.pulse-seg {
  padding: 3px;
  border-radius: 999px;
  background: var(--app-surface);
  border: 1px solid var(--app-line);
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2px;
  flex-shrink: 0;
}
.pulse-seg-btn {
  padding: 6px 4px;
  border-radius: 999px;
  border: none;
  background: transparent;
  color: var(--app-muted);
  font-size: 10px;
  font-weight: 600;
  transition: background-color 160ms ease, color 160ms ease;
}
.pulse-seg-btn.active {
  background: var(--app-surface-2);
  color: var(--app-ink);
}
`;

const PULSE_ICONS: [string, string, string, string] = [
  '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M3 12h4l2.5-6.5 4.2 13L16.5 12H21"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M20 13.5A8.5 8.5 0 1 1 10.5 4a6.6 6.6 0 0 0 9.5 9.5z"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M4 17l5-5 4 3 7-8"/><path d="M16 7h4v4"/></svg>',
];

function buildPulseDock(activeIndex: number): string {
  const labels = ['Readiness', 'Train', 'Sleep', 'Trends'];
  return `<nav class="pulse-dock" aria-label="Pulse Navigation">${labels
    .map(
      (label, i) =>
        `<div class="pulse-tab${i === activeIndex ? ' active' : ''}">${PULSE_ICONS[i]}<span>${label}</span></div>`
    )
    .join('')}</nav>`;
}

const KOHI_THEME_CSS = `
${COMMON_IOS_BASE}
:root, [data-theme="light"] {
  --app-bg: #faf7f2;
  --app-surface: #ffffff;
  --app-surface-2: #f0ebe3;
  --app-ink: #1a1410;
  --app-muted: #988d82;
  --app-line: rgba(26, 20, 16, 0.07);
  --kohi-accent: #c8641b;
  --kohi-dark: #19130f;
}
[data-theme="dark"] {
  --app-bg: #120f0d;
  --app-surface: #1d1815;
  --app-surface-2: #28211d;
  --app-ink: #f6efe7;
  --app-muted: #9a8d81;
  --app-line: rgba(246, 239, 231, 0.09);
  --kohi-accent: #e07b30;
  --kohi-dark: #f6efe7;
}
.kohi-screen {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 38px 18px 14px;
  overflow: hidden;
  background: var(--app-bg);
  color: var(--app-ink);
}
.kohi-nav {
  margin-top: auto;
  padding-top: 8px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  flex-shrink: 0;
  position: relative;
  z-index: 5;
}
.kohi-tab {
  position: relative;
  text-align: center;
  padding-bottom: 6px;
  font-size: 9.5px;
  font-weight: 500;
  color: var(--app-muted);
  letter-spacing: -0.01em;
}
.kohi-tab.active {
  color: var(--app-ink);
  font-weight: 700;
}
.kohi-tab.active::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: 0;
  transform: translateX(-50%);
  width: 13px;
  height: 1.8px;
  border-radius: 999px;
  background: var(--kohi-accent);
}
`;

function buildKohiNav(activeIndex: number): string {
  const labels = ['Brew', 'Beans', 'Taste', 'Cup'];
  return `<nav class="kohi-nav" aria-label="Kohi Navigation">${labels
    .map((l, i) => `<div class="kohi-tab${i === activeIndex ? ' active' : ''}">${l}</div>`)
    .join('')}</nav>`;
}

const VEKTOR_THEME_CSS = `
${COMMON_IOS_BASE}
:root, [data-theme="dark"] {
  --app-bg: #030508;
  --app-surface: #0e131b;
  --app-surface-2: #171e2a;
  --app-ink: #f4f7fb;
  --app-muted: #768499;
  --app-line: rgba(255, 255, 255, 0.09);
  --ev-blue: #38bdf8;
}
[data-theme="light"] {
  --app-bg: #080b10;
  --app-surface: #121822;
  --app-surface-2: #1c2432;
  --app-ink: #f4f7fb;
  --app-muted: #7e8ca0;
  --app-line: rgba(255, 255, 255, 0.11);
  --ev-blue: #38bdf8;
}
.ev-screen {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 38px 16px 14px;
  overflow: hidden;
  background: var(--app-bg);
  color: var(--app-ink);
}
.ev-dock {
  margin: auto auto 0;
  width: 82%;
  height: 38px;
  padding: 0 8px;
  border-radius: 999px;
  background: rgba(16, 20, 27, 0.88);
  border: 1px solid rgba(255, 255, 255, 0.09);
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.55);
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  align-items: center;
  flex-shrink: 0;
  position: relative;
  z-index: 6;
}
.ev-tab {
  position: relative;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(244, 247, 251, 0.36);
}
.ev-tab svg {
  width: 14.5px;
  height: 14.5px;
  stroke: currentColor;
  fill: none;
  stroke-width: 1.65;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.ev-tab.active {
  color: #ffffff;
}
.ev-tab.active::after {
  content: '';
  position: absolute;
  bottom: 5px;
  left: 50%;
  transform: translateX(-50%);
  width: 11px;
  height: 1.8px;
  border-radius: 999px;
  background: var(--ev-blue);
  box-shadow: 0 0 8px var(--ev-blue);
}
`;

const VEKTOR_ICONS: [string, string, string, string] = [
  '<svg viewBox="0 0 24 24"><rect x="6" y="10.5" width="12" height="9.5" rx="2.5"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M4.5 9c2.2-1.8 4.8-1.8 7 0s4.8 1.8 7 0"/><path d="M4.5 15c2.2-1.8 4.8-1.8 7 0s4.8 1.8 7 0"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M13 2.5L5.5 13.5h5.8L10.5 21.5l8-11h-5.8l.3-8z"/></svg>',
  '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.2"/></svg>',
];

function buildVektorDock(activeIndex: number): string {
  return `<nav class="ev-dock" aria-label="Vektor Navigation">${VEKTOR_ICONS.map(
    (ic, i) => `<div class="ev-tab${i === activeIndex ? ' active' : ''}">${ic}</div>`
  ).join('')}</nav>`;
}

export const APP_SUITES_A: AppSuiteItem[] = [
  // =========================================================================
  // 1. LUMEN — ARCHITECTURAL LIGHT HOME
  // =========================================================================
  {
    slug: 'app-lumen-home',
    section: 'app',
    titleZh: 'Lumen · 建筑光影家居',
    titleEn: 'Lumen · Architectural Light Home',
    summaryZh: '以建筑光影与 Flos 磨砂穹顶灯为视觉核心的四屏智能家居设计系统，涵盖色温调光、空间场景、磁吸恒温旋钮与全屋能耗分析。',
    summaryEn: 'A 4-screen architectural smart-home design system anchored by a frosted dome lamp shader, spatial light scenes, magnetic thermostat dial, and energy telemetry.',
    tags: ['4 屏套系', '智能家居', '极简画廊'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    accentColor: '#d97706',
    params: [
      { key: 'accent', labelZh: '品牌主色', labelEn: 'Accent Color', type: 'color', defaultValue: '#d97706' },
      { key: 'glow', labelZh: '光晕强度', labelEn: 'Luminance Glow', type: 'range', defaultValue: 1, min: 0.4, max: 1.6, step: 0.05 },
    ],
    designNotes: {
      intentZh: '用石膏白与暖钨丝光晕构建美术馆级别的物理照明触感，让光强、色温和温度调节拥有真实阻尼。',
      intentEn: 'Pairs gallery alabaster surfaces with physical light falloff so dimming, color temperature, and climate feel tactile.',
      useCasesZh: ['高端智能家居 App 主控', '建筑灯光系统 iOS 客户端', '物联网设备微信小程序'],
      useCasesEn: ['Architectural smart-home control', 'Connected lighting iOS apps', 'IoT mini-program suites'],
      engineeringZh: ['Canvas 径向体积光锥与开尔文黑体色温插值', '圆环极坐标磁吸阻尼旋钮与等宽数字排版'],
      engineeringEn: ['Canvas volumetric light cone with Kelvin color interpolation', 'Polar coordinate magnetic thermostat dial with tabular numerals'],
    },
    screens: [
      // 01 Living Lamp
      {
        index: '01',
        titleZh: '客厅主灯',
        titleEn: 'Living Lamp',
        subtitleZh: '磨砂穹顶台灯与色温无级调光',
        subtitleEn: 'Frosted dome table lamp & continuous Kelvin dimmer',
        html: `
<div class="lumen-screen s1-wrap">
  <canvas id="lampCanvas"></canvas>
  <header class="s1-top">
    <div class="lumen-wordmark">lumen.</div>
    <button id="pwrBtn" class="pwr-circle tactile" aria-label="Toggle power">
      <svg viewBox="0 0 24 24"><path d="M12 3.5v7.5"/><path d="M7.4 6.6a7.5 7.5 0 1 0 9.2 0"/></svg>
    </button>
  </header>
  <div class="s1-spacer" id="lampHit"></div>
  <div class="s1-controls">
    <div class="s1-meta">
      <div>
        <div class="s1-room">Living Room</div>
        <div class="s1-mood" id="moodTxt">Reading</div>
      </div>
      <div class="s1-pct tabular"><span id="briNum">90</span>%</div>
    </div>
    <div id="briTrack" class="bri-pill tactile">
      <div id="briFill" class="bri-fill">
        <svg class="bri-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2.5 12h2M19.5 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
        <span class="bri-bar"></span>
      </div>
    </div>
    <div class="kel-row">
      <div id="kelTrack" class="kel-pill tactile">
        <div id="kelThumb" class="kel-thumb"></div>
      </div>
      <span class="kel-val tabular" id="kelVal">4150K</span>
    </div>
  </div>
  ${buildLumenDock(0)}
</div>`,
        css: `
${LUMEN_THEME_CSS}
.s1-wrap { padding-top: 38px; }
#lampCanvas {
  position: absolute; inset: 0; width: 100%; height: 100%;
  pointer-events: none; z-index: 0;
}
.s1-top {
  position: relative; z-index: 4;
  display: flex; align-items: center; justify-content: space-between;
  flex-shrink: 0;
}
.lumen-wordmark {
  font-size: 16px; font-weight: 700; letter-spacing: -0.04em;
  color: var(--app-ink);
}
.pwr-circle {
  width: 30px; height: 30px; border-radius: 50%; border: none;
  background: var(--pill-active-bg); color: var(--pill-active-fg);
  display: inline-flex; align-items: center; justify-content: center;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.14);
}
.pwr-circle svg {
  width: 14px; height: 14px; stroke: currentColor; fill: none;
  stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
}
.pwr-circle.off {
  background: var(--app-surface-2); color: var(--app-muted);
  box-shadow: none;
}
.s1-spacer {
  position: relative; z-index: 3; flex: 1; min-height: 240px;
  cursor: ns-resize; touch-action: none;
}
.s1-controls {
  position: relative; z-index: 4;
  display: flex; flex-direction: column; gap: 10px;
  margin-bottom: 14px; flex-shrink: 0;
}
.s1-meta {
  display: flex; align-items: flex-end; justify-content: space-between;
  padding: 0 2px;
}
.s1-room { font-size: 15.5px; font-weight: 600; letter-spacing: -0.025em; line-height: 1.15; }
.s1-mood { font-size: 10px; color: var(--app-muted); margin-top: 2px; }
.s1-pct { font-size: 22px; font-weight: 600; letter-spacing: -0.03em; line-height: 1; }
.bri-pill {
  position: relative; height: 32px; border-radius: 999px;
  background: rgba(20, 20, 20, 0.08);
  overflow: hidden; touch-action: none;
}
[data-theme="dark"] .bri-pill { background: rgba(255, 255, 255, 0.1); }
.bri-fill {
  position: absolute; left: 0; top: 0; bottom: 0; min-width: 34px;
  border-radius: 999px; background: var(--pill-active-bg);
  color: var(--pill-active-fg);
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 10px 0 11px; pointer-events: none;
}
.bri-sun {
  width: 13px; height: 13px; stroke: currentColor; fill: none;
  stroke-width: 1.8; stroke-linecap: round; opacity: 0.92;
}
.bri-bar {
  width: 2px; height: 12px; border-radius: 999px;
  background: currentColor; opacity: 0.5;
}
.kel-row { display: flex; align-items: center; gap: 10px; }
.kel-pill {
  position: relative; flex: 1; height: 18px; border-radius: 999px;
  background: linear-gradient(90deg, #f39c44 0%, #f9cf92 36%, #f4efe8 66%, #cbe1f7 100%);
  box-shadow: inset 0 0 0 1px rgba(20, 20, 20, 0.07);
  touch-action: none;
}
.kel-thumb {
  position: absolute; top: 50%; width: 17px; height: 17px;
  border-radius: 50%; background: #ffffff;
  border: 1.5px solid rgba(20, 20, 20, 0.55);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.18);
  transform: translate(-50%, -50%); pointer-events: none;
}
.kel-val {
  font-size: 9.5px; font-weight: 500; color: var(--app-muted);
  min-width: 34px; text-align: right;
}
`,
        js: `
const canvas = document.getElementById('lampCanvas');
const ctx = canvas.getContext('2d');
const lampHit = document.getElementById('lampHit');
const pwrBtn = document.getElementById('pwrBtn');
const briNum = document.getElementById('briNum');
const moodTxt = document.getElementById('moodTxt');
const kelVal = document.getElementById('kelVal');
const briTrack = document.getElementById('briTrack');
const briFill = document.getElementById('briFill');
const kelTrack = document.getElementById('kelTrack');
const kelThumb = document.getElementById('kelThumb');

let isOn = true;
const briSpring = new FORMA.Spring(0.96, { stiffness: 210, damping: 24 });
const kelSpring = new FORMA.Spring(0.45, { stiffness: 210, damping: 24 });
const pwrSpring = new FORMA.Spring(1, { stiffness: 180, damping: 22 });
const idle = FORMA.createIdleController(stage, 3600);

function kelvinToRGB(t) {
  if (t < 0.5) {
    const u = t * 2;
    return [255, Math.round(FORMA.lerp(186, 228, u)), Math.round(FORMA.lerp(116, 186, u))];
  }
  const u = (t - 0.5) * 2;
  return [Math.round(FORMA.lerp(255, 224, u)), Math.round(FORMA.lerp(228, 240, u)), Math.round(FORMA.lerp(186, 255, u))];
}

function updateUI() {
  const b = FORMA.clamp(briSpring.value, 0, 1);
  const k = FORMA.clamp(kelSpring.value, 0, 1);
  const pct = Math.round(b * 100);
  const kelvin = Math.round(FORMA.lerp(2700, 6500, k) / 50) * 50;
  briNum.textContent = String(isOn ? pct : 0);
  kelVal.textContent = kelvin + 'K';
  moodTxt.textContent = !isOn ? 'Standby' : kelvin < 3400 ? 'Evening' : kelvin < 4700 ? 'Reading' : 'Daylight';
  const fillPct = isOn ? FORMA.clamp(b * 100, 14, 100) : 14;
  briFill.style.width = fillPct.toFixed(1) + '%';
  kelThumb.style.left = FORMA.clamp(k * 100, 6, 94).toFixed(1) + '%';
  pwrBtn.classList.toggle('off', !isOn);
}

function bindSlider(track, onRatio) {
  let down = false;
  const apply = (e) => {
    const r = track.getBoundingClientRect();
    const ratio = FORMA.clamp((e.clientX - r.left) / Math.max(r.width, 1), 0, 1);
    isOn = true;
    pwrSpring.set(1);
    idle.markInput();
    onRatio(ratio);
  };
  track.addEventListener('pointerdown', (e) => { down = true; track.setPointerCapture(e.pointerId); apply(e); });
  track.addEventListener('pointermove', (e) => { if (down) apply(e); });
  track.addEventListener('pointerup', () => { down = false; });
}

bindSlider(briTrack, (r) => briSpring.set(FORMA.clamp(r, 0.08, 1)));
bindSlider(kelTrack, (r) => kelSpring.set(r));

let lampDrag = false;
lampHit.addEventListener('pointerdown', (e) => {
  lampDrag = true;
  lampHit.setPointerCapture(e.pointerId);
  isOn = true; pwrSpring.set(1); idle.markInput();
  const r = lampHit.getBoundingClientRect();
  briSpring.set(FORMA.clamp(1 - (e.clientY - r.top) / Math.max(r.height, 1), 0.1, 1));
});
lampHit.addEventListener('pointermove', (e) => {
  if (!lampDrag) return;
  const r = lampHit.getBoundingClientRect();
  briSpring.set(FORMA.clamp(1 - (e.clientY - r.top) / Math.max(r.height, 1), 0.1, 1));
});
lampHit.addEventListener('pointerup', () => { lampDrag = false; });

pwrBtn.addEventListener('click', () => {
  isOn = !isOn;
  pwrSpring.set(isOn ? 1 : 0);
  idle.markInput();
});

FORMA.createLoop(({ dt, elapsed }) => {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(rect.width, 240), h = Math.max(rect.height, 500);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  if (idle.idle && isOn) {
    briSpring.set(0.94 + Math.sin(elapsed * 0.72) * 0.045);
    kelSpring.set(0.44 + Math.sin(elapsed * 0.48 + 0.6) * 0.09);
  }
  const bVal = FORMA.clamp(briSpring.step(dt), 0, 1);
  const kVal = FORMA.clamp(kelSpring.step(dt), 0, 1);
  const pwr = FORMA.clamp(pwrSpring.step(dt), 0, 1);
  const b = bVal * pwr;
  updateUI();

  const glowMul = Number(FORMA.params.glow || 1);
  const [cr, cg, cb] = kelvinToRGB(kVal);
  const dark = FORMA.theme === 'dark';

  // Full-bleed warm gallery alabaster background
  ctx.fillStyle = dark ? '#0f0e0c' : '#f6f4ef';
  ctx.fillRect(0, 0, w, h);

  const cx = w * 0.5;
  const domeCy = h * 0.365;
  const domeR = w * 0.254;
  const baseTopY = domeCy + domeR * 0.66;
  const baseW = w * 0.194;
  const baseH = h * 0.172;
  const baseBotY = baseTopY + baseH;

  // 1. Broad architectural wall light wash behind & around the lamp
  if (b > 0.01) {
    const breathe = 1 + Math.sin(elapsed * 1.4) * 0.025;
    const wash = ctx.createRadialGradient(cx, domeCy - 4, domeR * 0.18, cx, domeCy + 14, w * 1.05 * breathe);
    const alpha0 = Math.min(0.95, (dark ? 0.34 : 0.56) * b * glowMul);
    const alpha1 = Math.min(0.65, (dark ? 0.13 : 0.24) * b * glowMul);
    wash.addColorStop(0, 'rgba(' + cr + ',' + cg + ',' + cb + ',' + alpha0.toFixed(3) + ')');
    wash.addColorStop(0.40, 'rgba(' + cr + ',' + cg + ',' + cb + ',' + alpha1.toFixed(3) + ')');
    wash.addColorStop(0.84, 'rgba(' + cr + ',' + cg + ',' + cb + ',0)');
    ctx.fillStyle = wash;
    ctx.fillRect(0, 0, w, h * 0.76);
  }

  // 2. Layered studio contact shadow (broad penumbra + tight dark umbra)
  const shPen = ctx.createRadialGradient(cx, baseBotY + 5, 2, cx, baseBotY + 5, baseW * 1.15);
  shPen.addColorStop(0, dark ? 'rgba(0,0,0,0.68)' : 'rgba(54,42,28,0.18)');
  shPen.addColorStop(0.48, dark ? 'rgba(0,0,0,0.28)' : 'rgba(54,42,28,0.075)');
  shPen.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = shPen;
  ctx.beginPath();
  ctx.ellipse(cx, baseBotY + 5, baseW * 1.12, 12.5, 0, 0, Math.PI * 2);
  ctx.fill();

  const shUmb = ctx.createRadialGradient(cx, baseBotY + 3.5, 1, cx, baseBotY + 3.5, baseW * 0.62);
  shUmb.addColorStop(0, dark ? 'rgba(0,0,0,0.85)' : 'rgba(30,24,18,0.34)');
  shUmb.addColorStop(0.7, dark ? 'rgba(0,0,0,0.45)' : 'rgba(30,24,18,0.14)');
  shUmb.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = shUmb;
  ctx.beginPath();
  ctx.ellipse(cx, baseBotY + 3.8, baseW * 0.56, 5.2, 0, 0, Math.PI * 2);
  ctx.fill();

  // 3. Slender brushed-steel stem with warm upper reflection
  const stemW = baseW * 0.205;
  const stemG = ctx.createLinearGradient(cx - stemW / 2, 0, cx + stemW / 2, 0);
  stemG.addColorStop(0, '#6a655e');
  stemG.addColorStop(0.24, '#e6e2da');
  stemG.addColorStop(0.48, '#f4f1ea');
  stemG.addColorStop(0.68, '#8d877f');
  stemG.addColorStop(0.88, '#534e48');
  stemG.addColorStop(1, '#7d7870');
  ctx.fillStyle = stemG;
  ctx.fillRect(cx - stemW / 2, domeCy + 3, stemW, baseTopY - domeCy + 2);

  if (b > 0.02) {
    const stemGlow = ctx.createLinearGradient(0, domeCy + 6, 0, baseTopY);
    stemGlow.addColorStop(0, 'rgba(' + cr + ',' + cg + ',' + cb + ',' + (0.68 * b).toFixed(3) + ')');
    stemGlow.addColorStop(0.6, 'rgba(' + cr + ',' + cg + ',' + cb + ',' + (0.22 * b).toFixed(3) + ')');
    stemGlow.addColorStop(1, 'rgba(' + cr + ',' + cg + ',' + cb + ',0)');
    ctx.fillStyle = stemGlow;
    ctx.fillRect(cx - stemW / 2, domeCy + 6, stemW, baseTopY - domeCy - 3);
  }

  // 4. Machined satin-anodized brushed aluminum cylindrical base
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx - baseW / 2, baseTopY);
  ctx.lineTo(cx - baseW / 2, baseBotY);
  ctx.ellipse(cx, baseBotY, baseW / 2, 5.4, 0, Math.PI, 0, true);
  ctx.lineTo(cx + baseW / 2, baseTopY);
  ctx.closePath();

  const cylG = ctx.createLinearGradient(cx - baseW / 2, 0, cx + baseW / 2, 0);
  cylG.addColorStop(0, '#635f59');
  cylG.addColorStop(0.11, '#8f8a82');
  cylG.addColorStop(0.26, '#d9d5cd');
  cylG.addColorStop(0.36, '#efece4');
  cylG.addColorStop(0.49, '#b5b0a7');
  cylG.addColorStop(0.70, '#726d66');
  cylG.addColorStop(0.86, '#969188');
  cylG.addColorStop(0.95, '#b8b3aa');
  cylG.addColorStop(1, '#5d5953');
  ctx.fillStyle = cylG;
  ctx.fill();

  // Ultra-fine vertical brushed aluminum grain inside clipped cylinder
  ctx.clip();
  for (let gx = -baseW / 2 + 1.5; gx < baseW / 2; gx += 2.2) {
    const shade = ((Math.sin(gx * 12.7) * 0.5 + 0.5) > 0.5) ? 'rgba(255,255,255,0.055)' : 'rgba(30,26,22,0.045)';
    ctx.fillStyle = shade;
    ctx.fillRect(cx + gx, baseTopY, 0.9, baseH + 8);
  }

  // Warm downward ambient reflection on upper cylinder
  if (b > 0.02) {
    const cylBounce = ctx.createLinearGradient(0, baseTopY, 0, baseTopY + baseH * 0.65);
    cylBounce.addColorStop(0, 'rgba(' + cr + ',' + cg + ',' + cb + ',' + (0.34 * b).toFixed(3) + ')');
    cylBounce.addColorStop(0.5, 'rgba(' + cr + ',' + cg + ',' + cb + ',' + (0.12 * b).toFixed(3) + ')');
    cylBounce.addColorStop(1, 'rgba(' + cr + ',' + cg + ',' + cb + ',0)');
    ctx.fillStyle = cylBounce;
    ctx.fillRect(cx - baseW / 2, baseTopY, baseW, baseH + 8);
  }

  // Subtle vertical darkening at the very bottom foot contact
  const footSh = ctx.createLinearGradient(0, baseBotY - 12, 0, baseBotY + 6);
  footSh.addColorStop(0, 'rgba(20,16,12,0)');
  footSh.addColorStop(1, 'rgba(20,16,12,0.22)');
  ctx.fillStyle = footSh;
  ctx.fillRect(cx - baseW / 2, baseBotY - 12, baseW, 18);
  ctx.restore();

  // Cylinder machined beveled top cap ellipse
  const capG = ctx.createLinearGradient(cx - baseW / 2, baseTopY, cx + baseW / 2, baseTopY);
  capG.addColorStop(0, '#8d8880');
  capG.addColorStop(0.32, '#f0ede6');
  capG.addColorStop(0.68, '#b9b4ac');
  capG.addColorStop(1, '#78736c');
  ctx.fillStyle = capG;
  ctx.beginPath();
  ctx.ellipse(cx, baseTopY, baseW / 2, 4.6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.58)';
  ctx.lineWidth = 0.85;
  ctx.stroke();

  // Dark recessed collar ring where stem enters cylinder
  ctx.fillStyle = 'rgba(34,30,25,0.42)';
  ctx.beginPath();
  ctx.ellipse(cx, baseTopY, stemW * 0.82, 2.3, 0, 0, Math.PI * 2);
  ctx.fill();

  // 5. Frosted Opaline Glass Dome Shade (sculpted milky white glass with warm inner bulb core)
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, domeCy, domeR, Math.PI, 0, false);
  ctx.bezierCurveTo(cx + domeR, domeCy + 8.5, cx + domeR * 0.56, domeCy + 10.5, cx, domeCy + 10.5);
  ctx.bezierCurveTo(cx - domeR * 0.56, domeCy + 10.5, cx - domeR, domeCy + 8.5, cx - domeR, domeCy);
  ctx.closePath();

  const shadeG = ctx.createRadialGradient(
    cx - domeR * 0.14, domeCy - domeR * 0.28, domeR * 0.08,
    cx, domeCy + domeR * 0.06, domeR * 1.12
  );
  if (b > 0.03) {
    shadeG.addColorStop(0, '#ffffff');
    shadeG.addColorStop(0.42, 'rgb(' + Math.round(FORMA.lerp(248, 255, b)) + ',' + Math.round(FORMA.lerp(246, Math.min(253, cg + 48), b)) + ',' + Math.round(FORMA.lerp(240, Math.min(246, cb + 72), b)) + ')');
    shadeG.addColorStop(0.78, 'rgb(' + Math.round(FORMA.lerp(236, Math.min(252, cr + 2), b)) + ',' + Math.round(FORMA.lerp(231, Math.min(241, cg + 26), b)) + ',' + Math.round(FORMA.lerp(222, Math.min(226, cb + 48), b)) + ')');
    shadeG.addColorStop(1, 'rgb(' + Math.round(FORMA.lerp(212, Math.round(cr * 0.89), b)) + ',' + Math.round(FORMA.lerp(206, Math.round(cg * 0.86 + 14), b)) + ',' + Math.round(FORMA.lerp(196, Math.round(cb * 0.84 + 26), b)) + ')');
  } else {
    shadeG.addColorStop(0, dark ? '#3e3c39' : '#f4f1eb');
    shadeG.addColorStop(0.75, dark ? '#292724' : '#ded9cf');
    shadeG.addColorStop(1, dark ? '#1f1d1b' : '#cbc4b8');
  }
  ctx.fillStyle = shadeG;
  ctx.fill();

  // Warm inner core bulb radiance blooming near lower center of opal glass
  if (b > 0.05) {
    ctx.save();
    ctx.clip();
    const core = ctx.createRadialGradient(cx, domeCy - domeR * 0.06, 2, cx, domeCy - domeR * 0.02, domeR * 0.72);
    core.addColorStop(0, 'rgba(255,253,246,' + (0.72 * b).toFixed(3) + ')');
    core.addColorStop(0.5, 'rgba(' + cr + ',' + cg + ',' + cb + ',' + (0.28 * b).toFixed(3) + ')');
    core.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = core;
    ctx.fillRect(cx - domeR, domeCy - domeR, domeR * 2, domeR * 1.4);

    // Subtle cool-alabaster top-edge thickness falloff for real opaline glass volume
    const rimShade = ctx.createRadialGradient(cx, domeCy - domeR * 0.1, domeR * 0.68, cx, domeCy, domeR * 1.04);
    rimShade.addColorStop(0, 'rgba(0,0,0,0)');
    rimShade.addColorStop(1, dark ? 'rgba(0,0,0,0.22)' : 'rgba(130,118,104,0.16)');
    ctx.fillStyle = rimShade;
    ctx.fillRect(cx - domeR, domeCy - domeR, domeR * 2, domeR * 1.4);
    ctx.restore();
  }

  // Crisp subtle glass edge contour
  ctx.strokeStyle = b > 0.05 ? 'rgba(180,168,152,0.24)' : 'rgba(20,20,20,0.09)';
  ctx.lineWidth = 0.85;
  ctx.stroke();

  // Underside luminous opaline diffuser lip + subtle shadow edge
  const lipG = ctx.createRadialGradient(cx, domeCy + 6, 2, cx, domeCy + 6, domeR * 0.96);
  lipG.addColorStop(0, b > 0.03 ? 'rgba(255,253,246,' + (0.78 + b * 0.22).toFixed(3) + ')' : 'rgba(180,174,165,0.4)');
  lipG.addColorStop(0.62, b > 0.03 ? 'rgba(' + cr + ',' + cg + ',' + cb + ',' + (0.30 + b * 0.44).toFixed(3) + ')' : 'rgba(160,154,146,0.35)');
  lipG.addColorStop(1, 'rgba(176,162,144,0.36)');
  ctx.fillStyle = lipG;
  ctx.beginPath();
  ctx.ellipse(cx, domeCy + 6.2, domeR * 0.96, 6.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(145,132,116,0.22)';
  ctx.lineWidth = 0.7;
  ctx.stroke();
  ctx.restore();
});
`,
      },
      // 02 Scenes
      {
        index: '02',
        titleZh: '空间场景',
        titleEn: 'Scenes',
        subtitleZh: '四组建筑空间光影画廊与客厅联动',
        subtitleEn: '2x2 architectural room light gallery & Living Room switch',
        html: `
<div class="lumen-screen">
  <header class="s2-head">
    <div class="s2-title">Scenes</div>
  </header>
  <div class="s2-grid" id="sceneGrid">
    <button class="sc-item tactile" data-idx="0">
      <div class="sc-thumb"><canvas class="sc-cv" data-room="0"></canvas></div>
      <div class="sc-foot"><span>Morning</span><i class="sc-dot"></i></div>
    </button>
    <button class="sc-item tactile active" data-idx="1">
      <div class="sc-thumb"><canvas class="sc-cv" data-room="1"></canvas></div>
      <div class="sc-foot"><span>Reading</span><i class="sc-dot"></i></div>
    </button>
    <button class="sc-item tactile" data-idx="2">
      <div class="sc-thumb"><canvas class="sc-cv" data-room="2"></canvas></div>
      <div class="sc-foot"><span>Cinema</span><i class="sc-dot"></i></div>
    </button>
    <button class="sc-item tactile" data-idx="3">
      <div class="sc-thumb"><canvas class="sc-cv" data-room="3"></canvas></div>
      <div class="sc-foot"><span>Night</span><i class="sc-dot"></i></div>
    </button>
  </div>
  <div class="room-bar">
    <span class="room-orb" id="roomOrb"></span>
    <div class="room-copy">
      <div class="room-name">Living Room</div>
      <div class="room-spec tabular" id="roomSpec">82% · 3200K</div>
    </div>
    <button id="roomSwitch" class="lumen-toggle on tactile" aria-label="Toggle Living Room"><i></i></button>
  </div>
  ${buildLumenDock(1)}
</div>`,
        css: `
${LUMEN_THEME_CSS}
.s2-head { margin-bottom: 12px; flex-shrink: 0; }
.s2-title { font-size: 21px; font-weight: 700; letter-spacing: -0.03em; line-height: 1.1; }
.s2-grid {
  display: grid; grid-template-columns: 1fr 1fr; gap: 11px 10px;
  flex-shrink: 0;
}
.sc-item {
  border: none; background: transparent; padding: 0; text-align: left;
  color: var(--app-ink); display: flex; flex-direction: column; gap: 6px;
}
.sc-thumb {
  position: relative; width: 100%; aspect-ratio: 1 / 0.98;
  border-radius: 16px; overflow: hidden;
  box-shadow: 0 5px 14px rgba(20, 16, 12, 0.11);
  transition: transform 180ms ease, box-shadow 180ms ease;
}
.sc-item.active .sc-thumb {
  box-shadow: 0 0 0 1.25px rgba(20, 20, 20, 0.72), 0 6px 16px rgba(20, 16, 12, 0.14);
}
.sc-cv { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.sc-foot {
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 2px; font-size: 11.5px; font-weight: 600; letter-spacing: -0.01em;
}
.sc-dot {
  width: 6px; height: 6px; border-radius: 50%;
  background: #ea7a1a; opacity: 0; transform: scale(0.5);
  transition: opacity 180ms ease, transform 200ms cubic-bezier(0.2, 0.9, 0.2, 1);
}
.sc-item.active .sc-dot { opacity: 1; transform: scale(1); }
.room-bar {
  margin-top: 14px; padding: 11px 13px; border-radius: 17px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  box-shadow: var(--app-shadow);
  display: flex; align-items: center; gap: 10px; flex-shrink: 0;
}
.room-orb {
  width: 24px; height: 24px; border-radius: 50%; flex-shrink: 0;
  background: radial-gradient(circle at 35% 32%, #fff8eb 0%, #f6ba6e 56%, #d97706 100%);
  box-shadow: 0 3px 10px rgba(217, 119, 6, 0.34);
  transition: opacity 200ms ease, filter 200ms ease;
}
.room-orb.off { opacity: 0.35; filter: grayscale(0.9); box-shadow: none; }
.room-copy { flex: 1; min-width: 0; }
.room-name { font-size: 11.5px; font-weight: 600; letter-spacing: -0.01em; }
.room-spec { font-size: 9.5px; color: var(--app-muted); margin-top: 1px; }
`,
        js: `
const SCENES = [
  { spec: '94% · 4600K', orb: 'radial-gradient(circle at 35% 32%, #ffffff 0%, #fde6ba 58%, #e2a44c 100%)' },
  { spec: '82% · 3200K', orb: 'radial-gradient(circle at 35% 32%, #fff8eb 0%, #f6ba6e 56%, #d97706 100%)' },
  { spec: '28% · 2400K', orb: 'radial-gradient(circle at 35% 32%, #fed7aa 0%, #b45309 62%, #451a03 100%)' },
  { spec: '12% · 2200K', orb: 'radial-gradient(circle at 35% 32%, #cbd5e1 0%, #475569 60%, #1e293b 100%)' },
];
let activeIdx = 1;
let roomOn = true;
const items = Array.from(document.querySelectorAll('.sc-item'));
const canvases = Array.from(document.querySelectorAll('.sc-cv'));
const roomSpec = document.getElementById('roomSpec');
const roomOrb = document.getElementById('roomOrb');
const roomSwitch = document.getElementById('roomSwitch');
const idle = FORMA.createIdleController(stage, 4400);
let lastAuto = 0;

function syncScene(idx) {
  activeIdx = idx;
  items.forEach((el, i) => el.classList.toggle('active', i === idx));
  roomSpec.textContent = roomOn ? SCENES[idx].spec : 'Off · Standby';
  roomOrb.style.background = SCENES[idx].orb;
}
items.forEach((el) => {
  el.addEventListener('click', () => {
    idle.markInput();
    roomOn = true;
    roomSwitch.classList.add('on');
    roomOrb.classList.remove('off');
    syncScene(Number(el.dataset.idx));
  });
});
roomSwitch.addEventListener('click', () => {
  idle.markInput();
  roomOn = !roomOn;
  roomSwitch.classList.toggle('on', roomOn);
  roomOrb.classList.toggle('off', !roomOn);
  roomSpec.textContent = roomOn ? SCENES[activeIdx].spec : 'Off · Standby';
});

function drawRoom(ctx, room, w, h, t, isActive) {
  const pulse = isActive ? 1 + Math.sin(t * 2.1) * 0.055 : 0.94;
  if (room === 0) {
    // Morning: sunlit architectural limestone living room with floor-to-ceiling sheer drapery, sofa & travertine plinth
    const backWall = ctx.createLinearGradient(0, 0, w, h * 0.65);
    backWall.addColorStop(0, '#f4efe6');
    backWall.addColorStop(0.45, '#ded5c7');
    backWall.addColorStop(1, '#b8ab9a');
    ctx.fillStyle = backWall;
    ctx.fillRect(0, 0, w, h * 0.72);

    // Subtle right perspective return wall
    const rightWall = ctx.createLinearGradient(w * 0.72, 0, w, h * 0.7);
    rightWall.addColorStop(0, '#cfc5b5');
    rightWall.addColorStop(1, '#a99c8a');
    ctx.fillStyle = rightWall;
    ctx.beginPath();
    ctx.moveTo(w * 0.74, 0); ctx.lineTo(w, 0); ctx.lineTo(w, h * 0.72); ctx.lineTo(w * 0.74, h * 0.64);
    ctx.closePath(); ctx.fill();

    // Floor plane with warm travertine reflection
    const fl = ctx.createLinearGradient(0, h * 0.62, w, h);
    fl.addColorStop(0, '#e3dace');
    fl.addColorStop(0.5, '#cdc1b0');
    fl.addColorStop(1, '#a79886');
    ctx.fillStyle = fl;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.68); ctx.lineTo(w * 0.74, h * 0.62); ctx.lineTo(w, h * 0.70); ctx.lineTo(w, h); ctx.lineTo(0, h);
    ctx.closePath(); ctx.fill();

    // Left sunlit window bay with dark architectural mullions
    ctx.fillStyle = '#fffef9';
    ctx.fillRect(0, 0, w * 0.36, h * 0.72);
    ctx.fillStyle = 'rgba(72,62,52,0.45)';
    ctx.fillRect(w * 0.35, 0, 2, h * 0.72);
    ctx.fillRect(w * 0.17, 0, 1.4, h * 0.72);

    // Billowing sheer linen curtain folds over left window
    for (let i = 0; i < 6; i++) {
      const cx0 = i * (w * 0.062);
      const fold = ctx.createLinearGradient(cx0, 0, cx0 + w * 0.062, 0);
      fold.addColorStop(0, 'rgba(205,193,178,0.52)');
      fold.addColorStop(0.45, 'rgba(255,253,247,0.82)');
      fold.addColorStop(1, 'rgba(182,169,154,0.44)');
      ctx.fillStyle = fold;
      ctx.fillRect(cx0, 0, w * 0.062, h * 0.74);
    }

    // Crisp diagonal volumetric morning sunbeam across wall & floor
    const beam = ctx.createLinearGradient(w * 0.14, h * 0.16, w * 0.92, h * 0.94);
    beam.addColorStop(0, 'rgba(255,250,236,' + (0.68 * pulse).toFixed(2) + ')');
    beam.addColorStop(0.55, 'rgba(255,242,216,' + (0.34 * pulse).toFixed(2) + ')');
    beam.addColorStop(1, 'rgba(255,236,198,0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(w * 0.18, h * 0.06); ctx.lineTo(w * 0.42, h * 0.06);
    ctx.lineTo(w, h * 0.64); ctx.lineTo(w * 0.34, h);
    ctx.closePath(); ctx.fill();

    // Sunlit floor parallelogram patches
    ctx.fillStyle = 'rgba(255,251,240,' + (0.48 * pulse).toFixed(2) + ')';
    ctx.beginPath();
    ctx.moveTo(w * 0.10, h * 0.74); ctx.lineTo(w * 0.48, h * 0.74);
    ctx.lineTo(w * 0.36, h * 0.98); ctx.lineTo(0, h * 0.98);
    ctx.closePath(); ctx.fill();

    // Sculpted beige bouclé sofa in mid-right background
    ctx.fillStyle = '#bfb4a4';
    ctx.beginPath(); ctx.roundRect(w * 0.50, h * 0.46, w * 0.50, h * 0.22, 5); ctx.fill();
    ctx.fillStyle = '#ddd4c7';
    ctx.beginPath(); ctx.roundRect(w * 0.52, h * 0.47, w * 0.48, h * 0.12, 4); ctx.fill();

    // Low travertine monolith coffee table with cast shadow & ceramic bowl
    ctx.fillStyle = 'rgba(72,60,48,0.22)';
    ctx.beginPath();
    ctx.moveTo(w * 0.42, h * 0.78); ctx.lineTo(w * 0.96, h * 0.78);
    ctx.lineTo(w * 1.0, h * 0.88); ctx.lineTo(w * 0.48, h * 0.88);
    ctx.closePath(); ctx.fill();

    ctx.fillStyle = '#ede5d9';
    ctx.beginPath();
    ctx.moveTo(w * 0.40, h * 0.67); ctx.lineTo(w * 0.88, h * 0.65);
    ctx.lineTo(w * 0.94, h * 0.72); ctx.lineTo(w * 0.46, h * 0.74);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#c5b9a8';
    ctx.fillRect(w * 0.46, h * 0.73, w * 0.48, h * 0.08);
    ctx.fillStyle = '#a39583';
    ctx.beginPath();
    ctx.moveTo(w * 0.40, h * 0.67); ctx.lineTo(w * 0.46, h * 0.73);
    ctx.lineTo(w * 0.46, h * 0.81); ctx.lineTo(w * 0.40, h * 0.75);
    ctx.closePath(); ctx.fill();

    // Sculptural off-white ceramic bowl on plinth
    ctx.fillStyle = '#f9f6ef';
    ctx.beginPath(); ctx.ellipse(w * 0.66, h * 0.67, w * 0.075, h * 0.032, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(92,80,66,0.28)';
    ctx.beginPath(); ctx.ellipse(w * 0.66, h * 0.665, w * 0.055, h * 0.016, 0, 0, Math.PI * 2); ctx.fill();
  } else if (room === 1) {
    // Reading: architectural warm micro-cement study with walnut desk, brushed chrome lamp & open art monograph
    const wallG = ctx.createRadialGradient(w * 0.48, h * 0.36, 4, w * 0.5, h * 0.45, w * 0.86);
    wallG.addColorStop(0, '#9f917f');
    wallG.addColorStop(0.55, '#6d6051');
    wallG.addColorStop(1, '#362d24');
    ctx.fillStyle = wallG;
    ctx.fillRect(0, 0, w, h * 0.64);

    // Subtle micro-cement plaster texture lines
    ctx.fillStyle = 'rgba(255,244,226,0.035)';
    for (let y = 6; y < h * 0.58; y += 7) {
      ctx.fillRect(0, y, w, 1.5);
    }

    // Warm wall-grazing halo from desk lamp
    const lx = w * 0.46, ly = h * 0.39;
    const pool = ctx.createRadialGradient(lx + 4, ly + 10, 2, lx + 8, ly + 22, w * 0.66);
    pool.addColorStop(0, 'rgba(255,234,192,' + (0.88 * pulse).toFixed(2) + ')');
    pool.addColorStop(0.38, 'rgba(232,172,98,' + (0.38 * pulse).toFixed(2) + ')');
    pool.addColorStop(1, 'rgba(32,20,12,0)');
    ctx.fillStyle = pool;
    ctx.fillRect(0, 0, w, h);

    // Rich dark walnut wood desk surface with subtle grain striations
    const desk = ctx.createLinearGradient(0, h * 0.56, 0, h);
    desk.addColorStop(0, '#624129');
    desk.addColorStop(0.45, '#472c1a');
    desk.addColorStop(1, '#211209');
    ctx.fillStyle = desk;
    ctx.fillRect(0, h * 0.56, w, h * 0.44);

    // Desk rear beveled edge highlight
    ctx.fillStyle = 'rgba(255,214,158,0.16)';
    ctx.fillRect(0, h * 0.56, w, 1.5);

    // Subtle horizontal walnut grain fibers
    ctx.strokeStyle = 'rgba(18,9,4,0.22)';
    ctx.lineWidth = 0.8;
    for (let y = h * 0.60; y < h; y += 5.5) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y + Math.sin(y) * 1.4); ctx.stroke();
    }

    // Bright specular warm light pool on desk top
    const deskGlow = ctx.createRadialGradient(w * 0.54, h * 0.72, 3, w * 0.54, h * 0.74, w * 0.48);
    deskGlow.addColorStop(0, 'rgba(255,222,166,' + (0.50 * pulse).toFixed(2) + ')');
    deskGlow.addColorStop(0.6, 'rgba(220,152,82,' + (0.18 * pulse).toFixed(2) + ')');
    deskGlow.addColorStop(1, 'rgba(255,214,154,0)');
    ctx.fillStyle = deskGlow;
    ctx.fillRect(0, h * 0.56, w, h * 0.44);

    // Architectural brushed-chrome desk lamp (weighted base, slender rod, cylindrical hood with bright underside)
    ctx.fillStyle = 'rgba(16,9,4,0.48)';
    ctx.beginPath(); ctx.ellipse(w * 0.43, h * 0.64, w * 0.11, h * 0.032, 0, 0, Math.PI * 2); ctx.fill();
    const baseG = ctx.createLinearGradient(w * 0.35, h * 0.61, w * 0.50, h * 0.64);
    baseG.addColorStop(0, '#5a534b'); baseG.addColorStop(0.4, '#c7c1b8'); baseG.addColorStop(1, '#3b352f');
    ctx.fillStyle = baseG;
    ctx.beginPath(); ctx.ellipse(w * 0.42, h * 0.625, w * 0.082, h * 0.025, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#d3cdc4';
    ctx.fillRect(w * 0.415, h * 0.37, 2.8, h * 0.255);

    // Lamp shade cylinder + glowing diffuser underside
    ctx.fillStyle = 'rgba(255,244,216,' + (0.95 * pulse).toFixed(2) + ')';
    ctx.beginPath(); ctx.ellipse(w * 0.49, h * 0.405, w * 0.12, h * 0.026, 0, 0, Math.PI * 2); ctx.fill();
    const sh = ctx.createLinearGradient(w * 0.36, h * 0.33, w * 0.62, h * 0.40);
    sh.addColorStop(0, '#6e6860'); sh.addColorStop(0.35, '#ebe7df'); sh.addColorStop(0.75, '#9d968c'); sh.addColorStop(1, '#4c4640');
    ctx.fillStyle = sh;
    ctx.beginPath(); ctx.roundRect(w * 0.36, h * 0.335, w * 0.26, h * 0.064, 4); ctx.fill();

    // Small dark ceramic mug on right side of desk
    ctx.fillStyle = 'rgba(14,7,3,0.45)';
    ctx.beginPath(); ctx.ellipse(w * 0.85, h * 0.72, w * 0.065, h * 0.026, 0, 0, Math.PI * 2); ctx.fill();
    const mugG = ctx.createLinearGradient(w * 0.79, 0, w * 0.89, 0);
    mugG.addColorStop(0, '#1e1915'); mugG.addColorStop(0.35, '#463b32'); mugG.addColorStop(1, '#14100d');
    ctx.fillStyle = mugG;
    ctx.beginPath(); ctx.roundRect(w * 0.79, h * 0.62, w * 0.095, h * 0.10, 3); ctx.fill();

    // Open thick editorial art book with curved illuminated pages + spine shadow
    ctx.fillStyle = 'rgba(14,7,3,0.52)';
    ctx.beginPath();
    ctx.moveTo(w * 0.22, h * 0.80); ctx.lineTo(w * 0.86, h * 0.83);
    ctx.lineTo(w * 0.73, h * 0.93); ctx.lineTo(w * 0.15, h * 0.86);
    ctx.closePath(); ctx.fill();

    // Hardcover edge underneath pages
    ctx.fillStyle = '#33251a';
    ctx.beginPath();
    ctx.moveTo(w * 0.20, h * 0.81); ctx.lineTo(w * 0.48, h * 0.88);
    ctx.lineTo(w * 0.74, h * 0.91); ctx.lineTo(w * 0.84, h * 0.82);
    ctx.lineTo(w * 0.72, h * 0.89); ctx.lineTo(w * 0.46, h * 0.86);
    ctx.closePath(); ctx.fill();

    // Left page
    const lp = ctx.createLinearGradient(w * 0.20, h * 0.74, w * 0.56, h * 0.85);
    lp.addColorStop(0, '#efe7da'); lp.addColorStop(0.75, '#e2d7c5'); lp.addColorStop(1, '#b5a38d');
    ctx.fillStyle = lp;
    ctx.beginPath();
    ctx.moveTo(w * 0.24, h * 0.75);
    ctx.quadraticCurveTo(w * 0.42, h * 0.69, w * 0.55, h * 0.74);
    ctx.lineTo(w * 0.46, h * 0.86);
    ctx.quadraticCurveTo(w * 0.33, h * 0.80, w * 0.19, h * 0.82);
    ctx.closePath(); ctx.fill();

    // Right page
    const rp = ctx.createLinearGradient(w * 0.52, h * 0.74, w * 0.84, h * 0.85);
    rp.addColorStop(0, '#c8b8a2'); rp.addColorStop(0.28, '#f7f1e7'); rp.addColorStop(1, '#dfd4c2');
    ctx.fillStyle = rp;
    ctx.beginPath();
    ctx.moveTo(w * 0.55, h * 0.74);
    ctx.quadraticCurveTo(w * 0.72, h * 0.72, w * 0.83, h * 0.79);
    ctx.lineTo(w * 0.71, h * 0.89);
    ctx.quadraticCurveTo(w * 0.58, h * 0.83, w * 0.46, h * 0.86);
    ctx.closePath(); ctx.fill();

    // Tiny subtle printed text rows on open pages
    ctx.strokeStyle = 'rgba(72,56,42,0.22)';
    ctx.lineWidth = 0.7;
    for (let li = 0; li < 4; li++) {
      const ly0 = h * (0.755 + li * 0.02);
      ctx.beginPath(); ctx.moveTo(w * 0.28, ly0); ctx.lineTo(w * 0.46, ly0 + 1.5); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(w * 0.58, ly0 + 1); ctx.lineTo(w * 0.74, ly0 + 3.5); ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(62,44,28,0.48)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(w * 0.55, h * 0.74); ctx.lineTo(w * 0.46, h * 0.86); ctx.stroke();
  } else if (room === 2) {
    // Cinema: board-formed horizontal stone/concrete lounge with warm grazing ceiling cove & dark sectional sofa
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#1e1914');
    bg.addColorStop(0.5, '#2b241d');
    bg.addColorStop(1, '#0e0d0c');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Architectural textured horizontal stone wall on left 76%
    const wall = ctx.createLinearGradient(0, 0, w * 0.76, h * 0.65);
    wall.addColorStop(0, '#5a4632');
    wall.addColorStop(0.45, '#3b2e22');
    wall.addColorStop(1, '#1a1511');
    ctx.fillStyle = wall;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.10); ctx.lineTo(w * 0.76, h * 0.22);
    ctx.lineTo(w * 0.76, h * 0.68); ctx.lineTo(0, h * 0.60);
    ctx.closePath(); ctx.fill();

    // Warm LED cove light grazing smoothly down the textured stone courses
    const cove = ctx.createLinearGradient(0, h * 0.11, 0, h * 0.60);
    cove.addColorStop(0, 'rgba(255,204,128,' + (0.86 * pulse).toFixed(2) + ')');
    cove.addColorStop(0.24, 'rgba(222,148,72,' + (0.42 * pulse).toFixed(2) + ')');
    cove.addColorStop(0.62, 'rgba(140,86,38,' + (0.14 * pulse).toFixed(2) + ')');
    cove.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = cove;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.11); ctx.lineTo(w * 0.76, h * 0.23);
    ctx.lineTo(w * 0.76, h * 0.68); ctx.lineTo(0, h * 0.58);
    ctx.closePath(); ctx.fill();

    // Sculpted horizontal board-formed stone course grooves with micro-highlights
    for (let y = h * 0.17; y < h * 0.58; y += 7.5) {
      const dy = (y - h * 0.17) / (h * 0.42);
      ctx.strokeStyle = 'rgba(0,0,0,' + (0.32 - dy * 0.12).toFixed(2) + ')';
      ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w * 0.76, y + h * 0.11); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,214,158,' + (0.12 * (1 - dy)).toFixed(2) + ')';
      ctx.lineWidth = 0.7;
      ctx.beginPath(); ctx.moveTo(0, y + 1.1); ctx.lineTo(w * 0.76, y + h * 0.11 + 1.1); ctx.stroke();
    }

    // Bright crisp recessed ceiling LED hairline
    ctx.strokeStyle = 'rgba(255,238,196,0.96)';
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(0, h * 0.115); ctx.lineTo(w * 0.76, h * 0.235); ctx.stroke();

    // Right dark return wall recess
    const rRecess = ctx.createLinearGradient(w * 0.76, 0, w, 0);
    rRecess.addColorStop(0, '#141210'); rRecess.addColorStop(1, '#090908');
    ctx.fillStyle = rRecess;
    ctx.fillRect(w * 0.76, 0, w * 0.24, h);

    // Dark matte floor
    const cFl = ctx.createLinearGradient(0, h * 0.76, 0, h);
    cFl.addColorStop(0, '#171513'); cFl.addColorStop(1, '#0c0b0a');
    ctx.fillStyle = cFl;
    ctx.fillRect(0, h * 0.76, w, h * 0.24);

    // Plush charcoal modular sectional sofa with individual cushions & warm top rim catch
    ctx.fillStyle = '#252321';
    ctx.beginPath(); ctx.roundRect(w * 0.04, h * 0.56, w * 0.78, h * 0.22, 6); ctx.fill();
    for (let ci = 0; ci < 3; ci++) {
      const cx0 = w * (0.06 + ci * 0.25);
      const cush = ctx.createLinearGradient(0, h * 0.56, 0, h * 0.72);
      cush.addColorStop(0, '#3a342e'); cush.addColorStop(0.25, '#272422'); cush.addColorStop(1, '#181716');
      ctx.fillStyle = cush;
      ctx.beginPath(); ctx.roundRect(cx0, h * 0.57, w * 0.235, h * 0.15, 4); ctx.fill();
    }
    // Lower seat cushions & chaise base
    ctx.fillStyle = '#1e1c1a';
    ctx.beginPath(); ctx.roundRect(w * 0.02, h * 0.68, w * 0.84, h * 0.15, 5); ctx.fill();
    ctx.fillStyle = '#121110';
    ctx.beginPath(); ctx.roundRect(w * 0.34, h * 0.82, w * 0.44, h * 0.12, 4); ctx.fill();
    ctx.strokeStyle = 'rgba(255,204,138,0.14)';
    ctx.lineWidth = 0.8;
    ctx.beginPath(); ctx.moveTo(w * 0.36, h * 0.825); ctx.lineTo(w * 0.76, h * 0.825); ctx.stroke();
  } else {
    // Night: serene twilight architectural bedroom with tall moonlit left window & sculpted platform bed
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#2a2f36');
    bg.addColorStop(0.5, '#191d22');
    bg.addColorStop(1, '#0c0e11');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Tall moonlit vertical window slit on left wall
    const winG = ctx.createLinearGradient(0, 0, w * 0.26, h * 0.75);
    winG.addColorStop(0, 'rgba(176,198,224,' + (0.42 * pulse).toFixed(2) + ')');
    winG.addColorStop(0.6, 'rgba(116,136,162,' + (0.20 * pulse).toFixed(2) + ')');
    winG.addColorStop(1, 'rgba(30,36,44,0)');
    ctx.fillStyle = winG;
    ctx.fillRect(w * 0.03, h * 0.06, w * 0.19, h * 0.64);
    ctx.strokeStyle = 'rgba(20,24,30,0.65)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(w * 0.03, h * 0.06, w * 0.19, h * 0.64);

    // Soft cool moonlight wash across back wall & bed top
    const moon = ctx.createRadialGradient(w * 0.18, h * 0.24, 4, w * 0.36, h * 0.42, w * 0.84);
    moon.addColorStop(0, 'rgba(182,204,230,' + (0.26 * pulse).toFixed(2) + ')');
    moon.addColorStop(0.55, 'rgba(120,140,168,' + (0.10 * pulse).toFixed(2) + ')');
    moon.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = moon;
    ctx.fillRect(0, 0, w, h);

    // Perspective floor
    const nFl = ctx.createLinearGradient(0, h * 0.68, w, h);
    nFl.addColorStop(0, '#22262c'); nFl.addColorStop(1, '#0e1013');
    ctx.fillStyle = nFl;
    ctx.fillRect(0, h * 0.68, w, h * 0.32);

    // Subtle warm 2200K under-bed nightlight grazing floor
    const under = ctx.createRadialGradient(w * 0.64, h * 0.86, 2, w * 0.64, h * 0.86, w * 0.42);
    under.addColorStop(0, 'rgba(235,172,102,' + (0.22 * pulse).toFixed(2) + ')');
    under.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = under;
    ctx.fillRect(0, h * 0.68, w, h * 0.32);

    // Headboard panel
    ctx.fillStyle = '#1b1e23';
    ctx.beginPath(); ctx.roundRect(w * 0.30, h * 0.38, w * 0.64, h * 0.22, 4); ctx.fill();

    // Sculpted low platform bed with layered charcoal linen duvet & soft moonlight top highlights
    const bedG = ctx.createLinearGradient(w * 0.20, h * 0.56, w * 0.92, h * 0.86);
    bedG.addColorStop(0, '#3a4049'); bedG.addColorStop(0.45, '#252930'); bedG.addColorStop(1, '#14171b');
    ctx.fillStyle = bedG;
    ctx.beginPath();
    ctx.moveTo(w * 0.28, h * 0.56); ctx.lineTo(w * 0.96, h * 0.62);
    ctx.lineTo(w * 0.88, h * 0.86); ctx.lineTo(w * 0.14, h * 0.78);
    ctx.closePath(); ctx.fill();

    // Soft duvet fold crease highlight
    ctx.strokeStyle = 'rgba(195,212,232,0.16)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(w * 0.24, h * 0.65); ctx.quadraticCurveTo(w * 0.56, h * 0.68, w * 0.90, h * 0.72);
    ctx.stroke();

    // Plump pillows with moonlight top edge catch
    for (let pi = 0; pi < 2; pi++) {
      const px = w * (0.34 + pi * 0.27);
      const py = h * (0.49 + pi * 0.025);
      const pg = ctx.createLinearGradient(px, py, px, py + h * 0.11);
      pg.addColorStop(0, '#4c535e'); pg.addColorStop(1, '#262a31');
      ctx.fillStyle = pg;
      ctx.beginPath(); ctx.roundRect(px, py, w * 0.24, h * 0.105, 5); ctx.fill();
    }
  }
}

FORMA.createLoop(({ elapsed }) => {
  if (idle.idle && elapsed > 6.5 && elapsed - lastAuto > 4.2) {
    lastAuto = elapsed;
    syncScene((activeIdx + 1) % SCENES.length);
  }
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvases.forEach((cv, idx) => {
    const r = cv.getBoundingClientRect();
    const w = Math.max(r.width, 100), h = Math.max(r.height, 96);
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    }
    const c = cv.getContext('2d');
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawRoom(c, idx, w, h, elapsed, idx === activeIdx && roomOn);
  });
});
`,
      },
      // 03 Climate
      {
        index: '03',
        titleZh: '恒温旋钮',
        titleEn: 'Climate',
        subtitleZh: '无边界精密刻度环与陶瓷温控盘',
        subtitleEn: 'Borderless precision tick ring & tactile ceramic thermostat disc',
        html: `
<div class="lumen-screen">
  <header class="s3-head">
    <div class="s3-title">Climate</div>
    <div class="s3-indoor tabular">Indoor 21.5°</div>
  </header>
  <div class="s3-body">
    <div class="s3-dial">
      <canvas id="dialCanvas"></canvas>
      <div class="ceramic-disc">
        <div class="disc-temp tabular"><span id="tempVal">22.0</span>°</div>
        <div class="disc-sub" id="modeStatus">Cooling</div>
      </div>
    </div>
    <div class="s3-steppers">
      <button id="minusBtn" class="cir-step tactile" aria-label="Decrease">−</button>
      <button id="plusBtn" class="cir-step tactile" aria-label="Increase">+</button>
    </div>
  </div>
  <div class="seg-bar" id="modePills">
    <button class="seg-btn tactile active" data-mode="Cool">Cool</button>
    <button class="seg-btn tactile" data-mode="Heat">Heat</button>
    <button class="seg-btn tactile" data-mode="Eco">Eco</button>
  </div>
  ${buildLumenDock(2)}
</div>`,
        css: `
${LUMEN_THEME_CSS}
.s3-head {
  display: flex; align-items: baseline; justify-content: space-between;
  flex-shrink: 0;
}
.s3-title { font-size: 21px; font-weight: 700; letter-spacing: -0.03em; line-height: 1.1; }
.s3-indoor { font-size: 10px; color: var(--app-muted); font-weight: 500; }
.s3-body {
  flex: 1; display: flex; flex-direction: column;
  align-items: center; justify-content: center; gap: 14px;
}
.s3-dial {
  position: relative; width: 230px; height: 230px;
  display: flex; align-items: center; justify-content: center;
}
#dialCanvas {
  position: absolute; inset: 0; width: 100%; height: 100%;
  cursor: grab; touch-action: none;
}
.ceramic-disc {
  position: relative; z-index: 2; width: 132px; height: 132px;
  border-radius: 50%; background: var(--app-surface);
  box-shadow: 0 16px 38px rgba(24, 20, 14, 0.085), 0 2px 6px rgba(24, 20, 14, 0.04), inset 0 1px 0 rgba(255,255,255,0.85);
  border: 1px solid var(--app-line);
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  pointer-events: none;
}
.disc-temp { font-size: 32px; font-weight: 700; letter-spacing: -0.045em; line-height: 1; }
.disc-sub { font-size: 9.5px; color: var(--app-muted); margin-top: 5px; font-weight: 500; }
.s3-steppers { display: flex; align-items: center; gap: 18px; }
.cir-step {
  width: 34px; height: 34px; border-radius: 50%;
  border: 1px solid var(--app-line); background: var(--app-surface);
  box-shadow: var(--app-shadow); color: var(--app-ink);
  font-size: 17px; font-weight: 400; line-height: 1;
  display: inline-flex; align-items: center; justify-content: center;
}
.seg-bar {
  padding: 3px; border-radius: 999px; background: var(--app-surface-2);
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px;
  margin-bottom: 14px; flex-shrink: 0;
}
.seg-btn {
  padding: 8px 4px; border-radius: 999px; border: none;
  background: transparent; color: var(--app-muted);
  font-size: 11px; font-weight: 600;
  transition: background-color 180ms ease, color 180ms ease, box-shadow 180ms ease;
}
.seg-btn.active {
  background: var(--app-surface); color: var(--app-ink);
  box-shadow: 0 2px 8px rgba(20, 18, 14, 0.08);
}
`,
        js: `
const canvas = document.getElementById('dialCanvas');
const ctx = canvas.getContext('2d');
const tempVal = document.getElementById('tempVal');
const modeStatus = document.getElementById('modeStatus');
const minusBtn = document.getElementById('minusBtn');
const plusBtn = document.getElementById('plusBtn');
const pills = Array.from(document.querySelectorAll('.seg-btn'));

const MIN_T = 16, MAX_T = 28;
const MODE_META = {
  Cool: { label: 'Cooling', color: '#1b85d8', def: 22.0 },
  Heat: { label: 'Heating', color: '#d97706', def: 23.5 },
  Eco:  { label: 'Eco Save', color: '#10b981', def: 20.5 },
};
let mode = 'Cool';
const tempSpring = new FORMA.Spring(22.0, { stiffness: 220, damping: 24 });
let dragging = false;
const idle = FORMA.createIdleController(stage, 3800);

function setTemp(t) {
  tempSpring.set(Math.round(FORMA.clamp(t, MIN_T, MAX_T) * 2) / 2);
}
minusBtn.addEventListener('click', () => { idle.markInput(); setTemp(tempSpring.target - 0.5); });
plusBtn.addEventListener('click', () => { idle.markInput(); setTemp(tempSpring.target + 0.5); });
pills.forEach((p) => {
  p.addEventListener('click', () => {
    idle.markInput();
    mode = p.dataset.mode;
    pills.forEach((b) => b.classList.toggle('active', b === p));
    modeStatus.textContent = MODE_META[mode].label;
    setTemp(MODE_META[mode].def);
  });
});

function updateFromPointer(e) {
  const r = canvas.getBoundingClientRect();
  const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  let ang = Math.atan2(e.clientY - cy, e.clientX - cx);
  if (ang < Math.PI * 0.5) ang += Math.PI * 2;
  const start = Math.PI * 0.75, span = Math.PI * 1.5;
  setTemp(FORMA.lerp(MIN_T, MAX_T, FORMA.clamp((ang - start) / span, 0, 1)));
}
canvas.addEventListener('pointerdown', (e) => { dragging = true; canvas.setPointerCapture(e.pointerId); idle.markInput(); updateFromPointer(e); });
canvas.addEventListener('pointermove', (e) => { if (dragging) updateFromPointer(e); });
canvas.addEventListener('pointerup', () => { dragging = false; });

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle) {
    tempSpring.set(MODE_META[mode].def + Math.sin(elapsed * 0.62) * 0.45);
  }
  const t = tempSpring.step(dt);
  tempVal.textContent = t.toFixed(1);

  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(rect.width, 200), h = Math.max(rect.height, 200);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const cx = w / 2, cy = h / 2;
  const outerR = Math.min(w, h) * 0.452;
  const start = Math.PI * 0.75, span = Math.PI * 1.5;
  const ratio = FORMA.clamp((t - MIN_T) / (MAX_T - MIN_T), 0, 1);
  const tickColor = MODE_META[mode].color;
  const dark = FORMA.theme === 'dark';

  // Subtle ambient halo behind active arc
  const halo = ctx.createRadialGradient(cx, cy, outerR * 0.52, cx, cy, outerR * 1.02);
  halo.addColorStop(0, 'rgba(27,133,216,0)');
  halo.addColorStop(0.75, mode === 'Cool' ? 'rgba(27,133,216,0.04)' : mode === 'Heat' ? 'rgba(217,119,6,0.045)' : 'rgba(16,185,129,0.04)');
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = halo;
  ctx.beginPath(); ctx.arc(cx, cy, outerR * 1.02, 0, Math.PI * 2); ctx.fill();

  const ticks = 54;
  const headIdx = Math.round(ratio * ticks);
  for (let i = 0; i <= ticks; i++) {
    const tr = i / ticks;
    const a = start + tr * span;
    const isLit = i <= headIdx;
    const isHead = i === headIdx;
    const inner = outerR - (isHead ? 15.5 : 9.5);
    const outer = outerR + (isHead ? 2.5 : 0);
    ctx.strokeStyle = isLit ? tickColor : (dark ? 'rgba(255,255,255,0.16)' : 'rgba(20,20,20,0.12)');
    ctx.lineWidth = isHead ? 2.3 : 1.15;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
    ctx.lineTo(cx + Math.cos(a) * outer, cy + Math.sin(a) * outer);
    ctx.stroke();
  }
});
`,
      },
      // 04 Home Energy
      {
        index: '04',
        titleZh: '全屋能耗',
        titleEn: 'Home Energy',
        subtitleZh: '实时功率波形曲线与全屋一键离家模式',
        subtitleEn: 'Live wattage contour chart & whole-home switch cards',
        html: `
<div class="lumen-screen">
  <header class="s4-head">
    <div class="s4-title">Home</div>
    <div class="s4-status" id="homeState">Active</div>
  </header>
  <div class="s4-hero">
    <div class="s4-watt tabular"><span id="wattNum">48</span><small>W</small></div>
    <div class="s4-sub tabular" id="wattSub">Now · 22.0°</div>
  </div>
  <div class="chart-card">
    <canvas id="curveCanvas"></canvas>
    <div class="chart-axis tabular"><span>00:00</span><span>08:00</span><span>16:00</span><span>Now</span></div>
  </div>
  <div class="switch-stack">
    <div class="sw-card">
      <div>
        <div class="sw-name">All Lights</div>
        <div class="sw-sub tabular" id="lightsSub">82% · 3200K</div>
      </div>
      <button id="swLights" class="lumen-toggle on tactile" aria-label="Toggle All Lights"><i></i></button>
    </div>
    <div class="sw-card">
      <div>
        <div class="sw-name">Away Mode</div>
        <div class="sw-sub">Lights off · Climate Eco</div>
      </div>
      <button id="swAway" class="lumen-toggle tactile" aria-label="Toggle Away Mode"><i></i></button>
    </div>
  </div>
  ${buildLumenDock(3)}
</div>`,
        css: `
${LUMEN_THEME_CSS}
.s4-head {
  display: flex; align-items: baseline; justify-content: space-between;
  flex-shrink: 0;
}
.s4-title { font-size: 21px; font-weight: 700; letter-spacing: -0.03em; line-height: 1.1; }
.s4-status { font-size: 10px; color: var(--app-muted); font-weight: 500; }
.s4-hero { margin: 14px 0 12px; flex-shrink: 0; }
.s4-watt { font-size: 36px; font-weight: 700; letter-spacing: -0.045em; line-height: 1; }
.s4-watt small { font-size: 14px; font-weight: 500; color: var(--app-muted); margin-left: 3px; }
.s4-sub { font-size: 10px; color: var(--app-muted); margin-top: 4px; }
.chart-card {
  height: 142px; padding: 14px 14px 10px; border-radius: 18px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  box-shadow: var(--app-shadow);
  display: flex; flex-direction: column; flex-shrink: 0;
}
#curveCanvas { flex: 1; width: 100%; cursor: ew-resize; touch-action: none; }
.chart-axis {
  display: flex; justify-content: space-between;
  font-size: 8.5px; color: var(--app-muted); margin-top: 4px;
}
.switch-stack {
  display: flex; flex-direction: column; gap: 9px;
  margin-top: 12px; flex-shrink: 0;
}
.sw-card {
  padding: 12px 14px; border-radius: 16px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  box-shadow: var(--app-shadow);
  display: flex; align-items: center; justify-content: space-between;
}
.sw-name { font-size: 12px; font-weight: 600; letter-spacing: -0.01em; }
.sw-sub { font-size: 9.5px; color: var(--app-muted); margin-top: 2px; }
`,
        js: `
const canvas = document.getElementById('curveCanvas');
const ctx = canvas.getContext('2d');
const wattNum = document.getElementById('wattNum');
const wattSub = document.getElementById('wattSub');
const homeState = document.getElementById('homeState');
const lightsSub = document.getElementById('lightsSub');
const swLights = document.getElementById('swLights');
const swAway = document.getElementById('swAway');

const BASE_SERIES = [18, 18, 17, 16, 17, 16, 17, 18, 20, 22, 24, 32, 34, 38, 41, 43, 41, 39, 36, 34, 33, 33, 35, 37, 40, 42, 44, 46, 48];
const TIMES = ['00:00','00:50','01:40','02:30','03:20','04:10','05:00','05:50','06:40','07:30','08:20','09:10','10:00','10:50','11:40','12:30','13:20','14:10','15:00','15:50','16:40','17:30','18:20','19:10','20:00','20:50','21:40','22:30','Now'];
let lightsOn = true;
let awayOn = false;
let scrubT = 1;
const wattSpring = new FORMA.Spring(48, { stiffness: 180, damping: 22 });
const idle = FORMA.createIdleController(stage, 3600);

function updateState() {
  swLights.classList.toggle('on', lightsOn);
  swAway.classList.toggle('on', awayOn);
  homeState.textContent = awayOn ? 'Away' : 'Active';
  lightsSub.textContent = lightsOn ? '82% · 3200K' : 'All Off · 0W';
}
swLights.addEventListener('click', () => {
  idle.markInput();
  lightsOn = !lightsOn;
  if (lightsOn) awayOn = false;
  updateState();
});
swAway.addEventListener('click', () => {
  idle.markInput();
  awayOn = !awayOn;
  if (awayOn) lightsOn = false;
  updateState();
});

function pickX(e) {
  const r = canvas.getBoundingClientRect();
  scrubT = FORMA.clamp((e.clientX - r.left) / Math.max(r.width, 1), 0, 1);
}
canvas.addEventListener('pointerdown', (e) => { idle.markInput(); pickX(e); });
canvas.addEventListener('pointermove', (e) => { if (e.buttons > 0) pickX(e); });

FORMA.createLoop(({ dt, elapsed }) => {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(rect.width, 180), h = Math.max(rect.height, 76);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const mul = awayOn ? 0.25 : lightsOn ? 1 : 0.45;
  const pts = BASE_SERIES.map((v, i) => {
    const wave = Math.sin(elapsed * 1.3 + i * 0.55) * 1.1;
    const val = Math.max(6, v * mul + wave);
    return {
      x: 4 + (i / (BASE_SERIES.length - 1)) * (w - 8),
      y: h - 8 - (val / 56) * (h - 20),
      val,
    };
  });

  const idxFloat = scrubT * (pts.length - 1);
  const i0 = Math.floor(idxFloat);
  const i1 = Math.min(pts.length - 1, i0 + 1);
  const frac = idxFloat - i0;
  const activeVal = FORMA.lerp(pts[i0].val, pts[i1].val, frac);
  const dotX = FORMA.lerp(pts[i0].x, pts[i1].x, frac);
  const dotY = FORMA.lerp(pts[i0].y, pts[i1].y, frac);

  wattSpring.set(activeVal);
  wattNum.textContent = String(Math.round(wattSpring.step(dt)));
  const lbl = TIMES[Math.round(idxFloat)];
  wattSub.textContent = lbl + ' · ' + (awayOn ? '19.5°' : '22.0°');

  const dark = FORMA.theme === 'dark';
  const ink = dark ? '#f5f2ec' : '#141414';

  // Soft gradient fill under curve
  ctx.beginPath();
  ctx.moveTo(pts[0].x, h);
  ctx.lineTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) {
    const xc = (pts[i - 1].x + pts[i].x) / 2;
    const yc = (pts[i - 1].y + pts[i].y) / 2;
    ctx.quadraticCurveTo(pts[i - 1].x, pts[i - 1].y, xc, yc);
  }
  const last = pts[pts.length - 1];
  ctx.lineTo(last.x, last.y);
  ctx.lineTo(last.x, h);
  ctx.closePath();
  const fillG = ctx.createLinearGradient(0, 8, 0, h);
  fillG.addColorStop(0, dark ? 'rgba(245,242,236,0.16)' : 'rgba(20,20,20,0.11)');
  fillG.addColorStop(1, 'rgba(20,20,20,0)');
  ctx.fillStyle = fillG;
  ctx.fill();

  // Crisp stroke curve
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) {
    const xc = (pts[i - 1].x + pts[i].x) / 2;
    const yc = (pts[i - 1].y + pts[i].y) / 2;
    ctx.quadraticCurveTo(pts[i - 1].x, pts[i - 1].y, xc, yc);
  }
  ctx.lineTo(last.x, last.y);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.7;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();

  // Hollow endpoint dot
  ctx.fillStyle = dark ? '#1a1816' : '#ffffff';
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(dotX, dotY, 3.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
});
`,
      },
    ],
  },

  // =========================================================================
  // 2. PULSE — TITANIUM FITNESS RING
  // =========================================================================
  {
    slug: 'app-pulse-ring',
    section: 'app',
    titleZh: 'Pulse · 钛银体能指环',
    titleEn: 'Pulse · Titanium Fitness Ring',
    summaryZh: '面向智能体能指环的 OLED 极暗四屏套件，包含 3D 钛银指环与就绪指数、实时心电训练、光谱波浪睡眠结构与 7 日趋势柱图。',
    summaryEn: 'An OLED obsidian 4-screen wearable suite featuring a 3D perspective brushed titanium ring, live optical ECG training, spectral wave sleep hypnogram, and 7-day luminous emerald trends.',
    tags: ['4 屏套系', '运动健康', '暗黑质感'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    accentColor: '#10d981',
    params: [
      { key: 'accent', labelZh: '光学主题色', labelEn: 'Optical Accent', type: 'color', defaultValue: '#10d981' },
      { key: 'pulseRate', labelZh: '心率演示倍率', labelEn: 'Pulse Cadence', type: 'range', defaultValue: 1, min: 0.6, max: 1.6, step: 0.1 },
    ],
    designNotes: {
      intentZh: '以纯粹 OLED 黑曜石底板衬托 3D 拉丝钛金属指环与翠绿生物光学微光，无边框排版让关键生理读数一眼直达。',
      intentEn: 'Frames a 3D perspective brushed titanium ring and emerald optical telemetry against true OLED black with borderless precision typography.',
      useCasesZh: ['智能指环与可穿戴健康 App', '运动心电与恢复监测面板', '睡眠光谱与周期趋势客户端'],
      useCasesEn: ['Smart ring companion apps', 'Live ECG & athletic recovery dashboards', 'Spectral sleep & biometric trend clients'],
      engineeringZh: ['Canvas 深度排序 3D 钛环网格着色与轨道刻度环', '实时 QRS 心电磷光扫描与光谱垂直条睡眠波形'],
      engineeringEn: ['Depth-sorted 3D titanium ring canvas shader with orbital tick halo', 'Phosphor-tip ECG trace & vertical-spectrum sleep wave hypnogram'],
    },
    screens: [
      // 01 Readiness
      {
        index: '01',
        titleZh: '就绪指数',
        titleEn: 'Readiness',
        subtitleZh: '3D 钛银指环、就绪分 92 与 HRV 恢复指标',
        subtitleEn: '3D brushed titanium ring, readiness 92 & HRV recovery metrics',
        html: `
<div class="pulse-screen">
  <header class="p1-head">
    <div class="p1-brand"><span class="em-dot"></span><span>pulse.</span></div>
    <div class="p1-pill"><span class="em-dot"></span><span>Peak</span></div>
  </header>
  <div class="p1-stage">
    <canvas id="ringCanvas"></canvas>
  </div>
  <div class="p1-stats">
    <div class="p1-readiness">
      <div class="p1-lbl">Readiness</div>
      <div class="p1-big tabular" id="scoreNum">92</div>
    </div>
    <div class="p1-right-metrics">
      <div class="p1-m">
        <b class="tabular">74 ms</b>
        <span>HRV</span>
      </div>
      <div class="p1-m">
        <b class="tabular">51</b>
        <span>Resting</span>
      </div>
    </div>
  </div>
  <div class="p1-grad-line"><i id="gradFill"></i></div>
  <div class="p1-actions">
    <button id="startBtn" class="p1-cta tactile">Start Training</button>
    <button id="nightBtn" class="p1-icon-btn tactile" aria-label="Sleep Mode">
      <svg viewBox="0 0 24 24"><path d="M20 13.5A8.5 8.5 0 1 1 10.5 4a6.6 6.6 0 0 0 9.5 9.5z"/></svg>
    </button>
  </div>
  ${buildPulseDock(0)}
</div>`,
        css: `
${PULSE_THEME_CSS}
.p1-head {
  display: flex; align-items: center; justify-content: space-between;
  flex-shrink: 0;
}
.p1-brand {
  display: inline-flex; align-items: center; gap: 6px;
  font-size: 14.5px; font-weight: 700; letter-spacing: -0.03em;
}
.em-dot {
  width: 5.5px; height: 5.5px; border-radius: 50%;
  background: var(--pulse-em);
  box-shadow: 0 0 8px var(--pulse-em);
}
.p1-pill {
  display: inline-flex; align-items: center; gap: 5px;
  padding: 4px 10px; border-radius: 999px;
  background: rgba(16, 217, 129, 0.11);
  border: 1px solid rgba(16, 217, 129, 0.24);
  font-size: 9.5px; font-weight: 600; color: var(--app-ink);
}
.p1-stage {
  position: relative; flex: 1; min-height: 230px;
  margin: 4px -16px;
}
#ringCanvas {
  position: absolute; inset: 0; width: 100%; height: 100%;
  cursor: grab; touch-action: none;
}
.p1-stats {
  display: flex; align-items: flex-end; justify-content: space-between;
  margin-bottom: 10px; flex-shrink: 0;
}
.p1-lbl { font-size: 10px; color: var(--app-muted); font-weight: 500; margin-bottom: 2px; }
.p1-big { font-size: 40px; font-weight: 600; letter-spacing: -0.05em; line-height: 0.96; }
.p1-right-metrics { display: flex; gap: 18px; padding-bottom: 3px; }
.p1-m { text-align: right; }
.p1-m b { display: block; font-size: 13px; font-weight: 600; letter-spacing: -0.02em; }
.p1-m span { display: block; font-size: 9px; color: var(--app-muted); margin-top: 1px; }
.p1-grad-line {
  height: 2.5px; width: 100%; border-radius: 999px;
  background: var(--app-surface-2); overflow: hidden;
  margin-bottom: 13px; flex-shrink: 0;
}
.p1-grad-line i {
  display: block; width: 92%; height: 100%; border-radius: 999px;
  background: linear-gradient(90deg, #10d981 0%, #2dd4bf 55%, #38bdf8 100%);
  box-shadow: 0 0 10px rgba(16, 217, 129, 0.55);
}
.p1-actions {
  display: flex; align-items: center; gap: 9px;
  margin-bottom: 14px; flex-shrink: 0;
}
.p1-cta {
  flex: 1; height: 38px; border-radius: 999px; border: none;
  background: var(--pulse-cta-bg); color: var(--pulse-cta-fg);
  font-size: 11.5px; font-weight: 700; letter-spacing: -0.01em;
}
.p1-icon-btn {
  width: 38px; height: 38px; border-radius: 50%;
  border: 1px solid var(--app-line); background: var(--app-surface);
  color: var(--app-ink); display: inline-flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}
.p1-icon-btn svg {
  width: 15px; height: 15px; stroke: currentColor; fill: none;
  stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round;
}
.p1-icon-btn.active { border-color: var(--pulse-em); color: var(--pulse-em); }
`,
        js: `
const canvas = document.getElementById('ringCanvas');
const ctx = canvas.getContext('2d');
const startBtn = document.getElementById('startBtn');
const nightBtn = document.getElementById('nightBtn');

let yaw = -0.62;
let pitch = 0.24;
let yawVel = 0;
let dragging = false;
let lastX = 0, lastY = 0;
let training = false;
const idle = FORMA.createIdleController(stage, 2800);

startBtn.addEventListener('click', () => {
  training = !training;
  startBtn.textContent = training ? 'Training Active · Live' : 'Start Training';
});
nightBtn.addEventListener('click', () => nightBtn.classList.toggle('active'));

canvas.addEventListener('pointerdown', (e) => {
  dragging = true; lastX = e.clientX; lastY = e.clientY;
  canvas.setPointerCapture(e.pointerId);
  idle.markInput();
});
canvas.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const dx = e.clientX - lastX;
  const dy = e.clientY - lastY;
  lastX = e.clientX; lastY = e.clientY;
  yaw += dx * 0.015;
  pitch = FORMA.clamp(pitch + dy * 0.01, -0.55, 0.72);
  yawVel = dx * 0.08;
});
canvas.addEventListener('pointerup', () => { dragging = false; });

function rot3(x, y, z, rx, ry, rz) {
  // Z roll
  let x1 = x * Math.cos(rz) - y * Math.sin(rz);
  let y1 = x * Math.sin(rz) + y * Math.cos(rz);
  let z1 = z;
  // Y yaw
  let x2 = x1 * Math.cos(ry) + z1 * Math.sin(ry);
  let y2 = y1;
  let z2 = -x1 * Math.sin(ry) + z1 * Math.cos(ry);
  // X pitch
  let x3 = x2;
  let y3 = y2 * Math.cos(rx) - z2 * Math.sin(rx);
  let z3 = y2 * Math.sin(rx) + z2 * Math.cos(rx);
  return [x3, y3, z3];
}

function titaniumShade(nx, ny, nz, isInner, theta) {
  const len = Math.hypot(nx, ny, nz) || 1;
  const x = nx / len, y = ny / len, z = nz / len;
  // High-contrast studio environment reflection map for brushed Grade-5 Titanium
  const envAngle = Math.atan2(y, x) + z * 1.15;
  const band1 = Math.pow(Math.max(0, Math.cos(envAngle * 2.0 + 0.9)), 3.2);
  const band2 = Math.pow(Math.max(0, Math.cos(envAngle * 2.0 - 2.1)), 5.0);
  const darkTrough = Math.pow(Math.max(0, Math.sin(envAngle * 2.0 - 0.3)), 2.2);
  const key = Math.max(0, x * -0.58 + y * -0.68 + z * 0.45);
  const rim = Math.pow(Math.max(0, x * 0.72 + y * 0.42 + z * 0.55), 4.0);
  const grain = Math.sin(theta * 24) * 0.018;
  let lum;
  if (isInner) {
    lum = 0.07 + key * 0.28 + band2 * 0.32 + rim * 0.25 - darkTrough * 0.05;
  } else {
    lum = 0.14 + band1 * 0.68 + band2 * 0.38 + Math.pow(key, 6) * 0.48 + rim * 0.22 - darkTrough * 0.12 + grain;
  }
  lum = FORMA.clamp(lum, 0.05, 0.97);
  // Subtle cool-titanium metallic tint
  const r = Math.round(lum * 228);
  const g = Math.round(lum * 234);
  const b = Math.round(lum * 230);
  return 'rgb(' + r + ',' + g + ',' + b + ')';
}

FORMA.createLoop(({ dt, elapsed }) => {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(rect.width, 220), h = Math.max(rect.height, 220);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (!dragging) {
    yawVel *= Math.exp(-dt * 4);
    yaw += yawVel * dt;
    if (idle.idle) {
      yaw = -0.62 + Math.sin(elapsed * 0.55) * 0.22;
      pitch = 0.22 + Math.cos(elapsed * 0.42) * 0.08;
    }
  }

  const cx = w * 0.5, cy = h * 0.5;
  const accent = FORMA.params.accent || '#10d981';

  // Soft biometric emerald halo behind ring
  const bgGlow = ctx.createRadialGradient(cx, cy, 12, cx, cy, Math.min(w, h) * 0.52);
  bgGlow.addColorStop(0, accent + '26');
  bgGlow.addColorStop(0.55, accent + '0a');
  bgGlow.addColorStop(1, accent + '00');
  ctx.fillStyle = bgGlow;
  ctx.fillRect(0, 0, w, h);

  // Tilted 3D elliptical orbital telemetry tick ring (behind & around the titanium ring)
  const orbitR = Math.min(w, h) * 0.43;
  ctx.save();
  ctx.translate(cx, cy + 4);
  ctx.rotate(-0.46);
  const ticks = 88;
  for (let i = 0; i < ticks; i++) {
    const a = (i / ticks) * Math.PI * 2 + elapsed * 0.14;
    const ca = Math.cos(a), sa = Math.sin(a);
    const r0 = orbitR;
    const r1 = orbitR + (i % 8 === 0 ? 7.5 : 4.2);
    const alpha = 0.12 + (sa + 1) * 0.16;
    ctx.strokeStyle = i % 11 === 0 ? accent : 'rgba(210,225,220,' + alpha.toFixed(2) + ')';
    ctx.lineWidth = i % 8 === 0 ? 1.1 : 0.7;
    ctx.beginPath();
    ctx.moveTo(ca * r0, sa * r0 * 0.36);
    ctx.lineTo(ca * r1, sa * r1 * 0.36);
    ctx.stroke();
  }
  ctx.restore();

  // Build 3D Titanium Smart Ring faces (outer band, inner band, front & back bevel rims)
  const R_OUT = Math.min(w, h) * 0.285;
  const R_IN = R_OUT * 0.785;
  const HALF_W = R_OUT * 0.39;
  const SEGS = 68;
  const roll = -0.34;
  const fov = 420;

  function project(pt) {
    const [x, y, z] = rot3(pt[0], pt[1], pt[2], pitch, yaw, roll);
    const sc = fov / (fov - z);
    return [cx + x * sc, cy + y * sc, z, sc];
  }

  const faces = [];
  for (let i = 0; i < SEGS; i++) {
    const a0 = (i / SEGS) * Math.PI * 2;
    const a1 = ((i + 1) / SEGS) * Math.PI * 2;
    const am = (a0 + a1) * 0.5;
    const c0 = Math.cos(a0), s0 = Math.sin(a0);
    const c1 = Math.cos(a1), s1 = Math.sin(a1);
    const cm = Math.cos(am), sm = Math.sin(am);

    // 4 ring profiles: outer front, outer back, inner front, inner back
    const of0 = project([c0 * R_OUT, s0 * R_OUT, HALF_W]);
    const of1 = project([c1 * R_OUT, s1 * R_OUT, HALF_W]);
    const ob0 = project([c0 * R_OUT, s0 * R_OUT, -HALF_W]);
    const ob1 = project([c1 * R_OUT, s1 * R_OUT, -HALF_W]);
    const if0 = project([c0 * R_IN, s0 * R_IN, HALF_W]);
    const if1 = project([c1 * R_IN, s1 * R_IN, HALF_W]);
    const ib0 = project([c0 * R_IN, s0 * R_IN, -HALF_W]);
    const ib1 = project([c1 * R_IN, s1 * R_IN, -HALF_W]);

    // Outer band face
    const nOut = rot3(cm, sm, 0, pitch, yaw, roll);
    if (nOut[2] > -0.22) {
      faces.push({
        z: (of0[2] + of1[2] + ob0[2] + ob1[2]) * 0.25,
        pts: [of0, of1, ob1, ob0],
        col: titaniumShade(nOut[0], nOut[1], nOut[2], false, am),
      });
    }
    // Inner band face (with realistic recessed optical sensor bumps at lower wall)
    const nIn = rot3(-cm, -sm, 0, pitch, yaw, roll);
    if (nIn[2] > -0.22) {
      const isSensor = (i >= 10 && i <= 15) || (i >= 20 && i <= 24);
      faces.push({
        z: (if0[2] + if1[2] + ib0[2] + ib1[2]) * 0.25,
        pts: [if0, if1, ib1, ib0],
        col: isSensor ? '#343a3e' : titaniumShade(nIn[0], nIn[1], nIn[2], true, am),
        sensor: isSensor && (i === 12 || i === 22),
      });
    }
    // Front rim bevel
    const nFront = rot3(cm * 0.38, sm * 0.38, 0.92, pitch, yaw, roll);
    if (nFront[2] > -0.1) {
      faces.push({
        z: (of0[2] + of1[2] + if0[2] + if1[2]) * 0.25 + 0.5,
        pts: [of0, of1, if1, if0],
        col: titaniumShade(nFront[0], nFront[1], nFront[2], false, am + 0.6),
      });
    }
    // Back rim bevel
    const nBack = rot3(cm * 0.38, sm * 0.38, -0.92, pitch, yaw, roll);
    if (nBack[2] > -0.1) {
      faces.push({
        z: (ob0[2] + ob1[2] + ib0[2] + ib1[2]) * 0.25 + 0.5,
        pts: [ob0, ob1, ib1, ib0],
        col: titaniumShade(nBack[0], nBack[1], nBack[2], false, am - 0.6),
      });
    }
  }

  faces.sort((a, b) => a.z - b.z);
  for (let i = 0; i < faces.length; i++) {
    const f = faces[i];
    ctx.beginPath();
    ctx.moveTo(f.pts[0][0], f.pts[0][1]);
    ctx.lineTo(f.pts[1][0], f.pts[1][1]);
    ctx.lineTo(f.pts[2][0], f.pts[2][1]);
    ctx.lineTo(f.pts[3][0], f.pts[3][1]);
    ctx.closePath();
    ctx.fillStyle = f.col;
    ctx.fill();
    ctx.strokeStyle = f.col;
    ctx.lineWidth = 0.7;
    ctx.stroke();

    if (f.sensor) {
      const mx = (f.pts[0][0] + f.pts[2][0]) * 0.5;
      const my = (f.pts[0][1] + f.pts[2][1]) * 0.5;
      ctx.fillStyle = 'rgba(220,235,230,0.85)';
      ctx.beginPath();
      ctx.arc(mx, my, 2.3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
});
`,
      },
      // 02 Train & ECG
      {
        index: '02',
        titleZh: '训练心电',
        titleEn: 'Train & ECG',
        subtitleZh: '实时光学心率、磷光心电波形与强度区间',
        subtitleEn: 'Live optical BPM, phosphor ECG oscilloscope & intensity zones',
        html: `
<div class="pulse-screen">
  <header class="p2-head">
    <div class="p2-title">Train</div>
  </header>
  <div class="pulse-seg" id="actSeg">
    <button class="pulse-seg-btn tactile active" data-act="0">Run</button>
    <button class="pulse-seg-btn tactile" data-act="1">Cycle</button>
    <button class="pulse-seg-btn tactile" data-act="2">Lift</button>
  </div>
  <div class="p2-bpm-row">
    <div class="p2-bpm-left">
      <span class="em-dot"></span>
      <span class="p2-bpm tabular" id="bpmNum">142</span>
      <span class="p2-unit">bpm</span>
    </div>
    <div class="p2-zone" id="zonePill">Zone 3 · Aerobic</div>
  </div>
  <div class="p2-ecg-wrap">
    <canvas id="ecgCanvas"></canvas>
  </div>
  <div class="p2-int">
    <div class="p2-int-head">
      <span>Intensity</span>
      <span class="tabular" id="strainTxt">Strain 11.4</span>
    </div>
    <div class="zone-bar" id="zoneBar">
      <button class="z-seg tactile" data-z="0" style="background:#8e97a4"></button>
      <button class="z-seg tactile" data-z="1" style="background:#38a7e8"></button>
      <button class="z-seg tactile active" data-z="2" style="background:#10d981"></button>
      <button class="z-seg tactile" data-z="3" style="background:#5a4022"></button>
      <button class="z-seg tactile" data-z="4" style="background:#4b2126"></button>
      <div class="z-knob" id="zKnob"></div>
    </div>
  </div>
  <button id="sessBtn" class="p2-cta tactile">Start Session</button>
  ${buildPulseDock(1)}
</div>`,
        css: `
${PULSE_THEME_CSS}
.p2-head { margin-bottom: 10px; flex-shrink: 0; }
.p2-title { font-size: 20px; font-weight: 700; letter-spacing: -0.03em; line-height: 1.1; }
.p2-bpm-row {
  display: flex; align-items: center; justify-content: space-between;
  margin-top: 18px; flex-shrink: 0;
}
.p2-bpm-left { display: flex; align-items: baseline; gap: 6px; }
.p2-bpm-left .em-dot { align-self: center; }
.p2-bpm { font-size: 42px; font-weight: 600; letter-spacing: -0.05em; line-height: 0.95; }
.p2-unit { font-size: 11px; color: var(--app-muted); font-weight: 500; }
.p2-zone {
  padding: 4px 9px; border-radius: 999px;
  background: rgba(16, 217, 129, 0.14);
  border: 1px solid rgba(16, 217, 129, 0.3);
  color: var(--pulse-em); font-size: 9px; font-weight: 600;
}
.p2-ecg-wrap {
  position: relative; flex: 1; min-height: 120px;
  margin: 8px -16px 4px;
}
#ecgCanvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.p2-int { margin-bottom: 14px; flex-shrink: 0; }
.p2-int-head {
  display: flex; justify-content: space-between; align-items: center;
  font-size: 9.5px; color: var(--app-muted); margin-bottom: 8px;
}
.p2-int-head span:last-child { color: var(--app-ink); font-weight: 600; }
.zone-bar {
  position: relative; display: grid; grid-template-columns: repeat(5, 1fr); gap: 4px;
  height: 14px; align-items: center;
}
.z-seg {
  height: 12px; border-radius: 999px; border: none; padding: 0; opacity: 0.85;
}
.z-knob {
  position: absolute; top: 50%; width: 17px; height: 17px;
  border-radius: 50%; background: #ffffff;
  box-shadow: 0 0 12px rgba(16, 217, 129, 0.7), 0 2px 6px rgba(0, 0, 0, 0.5);
  transform: translate(-50%, -50%); pointer-events: none;
  transition: left 220ms cubic-bezier(0.2, 0.9, 0.2, 1);
}
.p2-cta {
  width: 100%; height: 38px; border-radius: 999px; border: none;
  background: var(--pulse-cta-bg); color: var(--pulse-cta-fg);
  font-size: 11.5px; font-weight: 700; margin-bottom: 16px; flex-shrink: 0;
}
`,
        js: `
const canvas = document.getElementById('ecgCanvas');
const ctx = canvas.getContext('2d');
const bpmNum = document.getElementById('bpmNum');
const zonePill = document.getElementById('zonePill');
const strainTxt = document.getElementById('strainTxt');
const zKnob = document.getElementById('zKnob');
const sessBtn = document.getElementById('sessBtn');
const actBtns = Array.from(document.querySelectorAll('#actSeg .pulse-seg-btn'));
const zBtns = Array.from(document.querySelectorAll('.z-seg'));

const ZONES = [
  { bpm: 106, tag: 'Zone 1 · Recovery', strain: '5.2', col: '#94a3b8' },
  { bpm: 124, tag: 'Zone 2 · Base', strain: '8.1', col: '#38bdf8' },
  { bpm: 142, tag: 'Zone 3 · Aerobic', strain: '11.4', col: '#10d981' },
  { bpm: 164, tag: 'Zone 4 · Threshold', strain: '15.2', col: '#f59e0b' },
  { bpm: 181, tag: 'Zone 5 · Peak VO2', strain: '18.6', col: '#f43f5e' },
];
const ACTS = [2, 1, 3];
let zIdx = 2;
let activeSession = false;
const bpmSpring = new FORMA.Spring(142, { stiffness: 160, damping: 20 });

function selectZone(idx) {
  zIdx = FORMA.clamp(idx, 0, 4);
  zKnob.style.left = ((zIdx + 0.5) * 20).toFixed(1) + '%';
  bpmSpring.set(ZONES[zIdx].bpm);
  zonePill.textContent = ZONES[zIdx].tag;
  strainTxt.textContent = 'Strain ' + ZONES[zIdx].strain;
}
selectZone(2);

actBtns.forEach((b) => {
  b.addEventListener('click', () => {
    actBtns.forEach((el) => el.classList.toggle('active', el === b));
    selectZone(ACTS[Number(b.dataset.act)]);
  });
});
zBtns.forEach((b) => b.addEventListener('click', () => selectZone(Number(b.dataset.z))));
sessBtn.addEventListener('click', () => {
  activeSession = !activeSession;
  sessBtn.textContent = activeSession ? 'Pause Session' : 'Start Session';
});

function ecgSample(phase) {
  const p = ((phase % 1) + 1) % 1;
  if (p > 0.14 && p < 0.22) return Math.sin((p - 0.14) / 0.08 * Math.PI) * 0.16;
  if (p > 0.27 && p < 0.30) return -0.22 * Math.sin((p - 0.27) / 0.03 * Math.PI);
  if (p >= 0.30 && p < 0.345) return Math.sin((p - 0.30) / 0.045 * Math.PI) * 1.0;
  if (p >= 0.345 && p < 0.385) return -0.38 * Math.sin((p - 0.345) / 0.04 * Math.PI);
  if (p > 0.48 && p < 0.62) return Math.sin((p - 0.48) / 0.14 * Math.PI) * 0.28;
  return 0;
}

FORMA.createLoop(({ dt, elapsed }) => {
  const rate = Number(FORMA.params.pulseRate || 1) * (ZONES[zIdx].bpm / 142);
  const bVal = bpmSpring.step(dt) + Math.sin(elapsed * 1.8) * 1.2;
  bpmNum.textContent = String(Math.round(bVal));

  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(rect.width, 220), h = Math.max(rect.height, 110);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const accent = FORMA.params.accent || '#10d981';
  const midY = h * 0.56;
  const amp = h * 0.38;

  // Ambient emerald glow behind waveform
  const mist = ctx.createRadialGradient(w * 0.55, midY, 10, w * 0.55, midY, w * 0.58);
  mist.addColorStop(0, accent + '26');
  mist.addColorStop(1, accent + '00');
  ctx.fillStyle = mist;
  ctx.fillRect(0, 0, w, h);

  // Horizontal stroke gradient fading from left to crisp bright right phosphor tip
  const tipX = w - 18;
  const lineG = ctx.createLinearGradient(0, 0, tipX, 0);
  lineG.addColorStop(0, accent + '08');
  lineG.addColorStop(0.28, accent + '70');
  lineG.addColorStop(0.88, accent);
  lineG.addColorStop(1, '#d1fae5');

  ctx.save();
  ctx.strokeStyle = lineG;
  ctx.lineWidth = 1.85;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.shadowColor = accent;
  ctx.shadowBlur = 10;
  ctx.beginPath();
  let lastY = midY;
  for (let x = 0; x <= tipX; x += 1.5) {
    const phase = (x / tipX) * 2.15 - elapsed * 0.72 * rate;
    const y = midY - ecgSample(phase) * amp;
    if (x === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
    lastY = y;
  }
  ctx.stroke();

  // Luminous leading phosphor dot
  ctx.fillStyle = '#ffffff';
  ctx.shadowColor = accent;
  ctx.shadowBlur = 14;
  ctx.beginPath();
  ctx.arc(tipX, lastY, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
});
`,
      },
      // 03 Sleep Stages
      {
        index: '03',
        titleZh: '睡眠结构',
        titleEn: 'Sleep Stages',
        subtitleZh: '光谱垂直条睡眠波形与三档夜览切换',
        subtitleEn: 'Spectral vertical-bar sleep wave hypnogram & night presets',
        html: `
<div class="pulse-screen">
  <header class="p3-head">
    <div class="p3-title">Sleep</div>
  </header>
  <div class="p3-hero">
    <div class="p3-dur tabular" id="sleepDur">7h 48m</div>
    <div class="p3-ready tabular" id="sleepReady">Readiness 92</div>
  </div>
  <div class="p3-wave-wrap">
    <canvas id="sleepCanvas"></canvas>
  </div>
  <div class="p3-axis tabular"><span>23:10</span><span>01:30</span><span>04:00</span><span>06:58</span></div>
  <div class="p3-stages">
    <div class="p3-st"><div class="p3-st-lbl"><i style="background:#10d981"></i>Deep</div><b class="tabular" id="stDeep">22%</b></div>
    <div class="p3-st"><div class="p3-st-lbl"><i style="background:#2dd4bf"></i>REM</div><b class="tabular" id="stRem">21%</b></div>
    <div class="p3-st"><div class="p3-st-lbl"><i style="background:#38bdf8"></i>Core</div><b class="tabular" id="stCore">53%</b></div>
  </div>
  <div class="p3-cards" id="nightCards">
    <button class="p3-card tactile" data-n="0"><b>Peak</b><span class="tabular">8h 36m</span></button>
    <button class="p3-card tactile active" data-n="1"><b>Last Night</b><span class="tabular">7h 48m</span></button>
    <button class="p3-card tactile" data-n="2"><b>Short</b><span class="tabular">5h 42m</span></button>
  </div>
  ${buildPulseDock(2)}
</div>`,
        css: `
${PULSE_THEME_CSS}
.p3-head { margin-bottom: 6px; flex-shrink: 0; }
.p3-title { font-size: 20px; font-weight: 700; letter-spacing: -0.03em; line-height: 1.1; }
.p3-hero {
  display: flex; align-items: baseline; justify-content: space-between;
  margin-bottom: 10px; flex-shrink: 0;
}
.p3-dur { font-size: 26px; font-weight: 700; letter-spacing: -0.04em; line-height: 1; }
.p3-ready { font-size: 10px; font-weight: 600; color: var(--pulse-em); }
.p3-wave-wrap {
  position: relative; height: 148px; margin: 4px -10px 0; flex-shrink: 0;
}
#sleepCanvas { position: absolute; inset: 0; width: 100%; height: 100%; cursor: ew-resize; touch-action: none; }
.p3-axis {
  display: flex; justify-content: space-between;
  font-size: 8.5px; color: var(--app-muted); margin-top: 6px; flex-shrink: 0;
}
.p3-stages {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px;
  margin: 18px 0 18px; flex-shrink: 0;
}
.p3-st-lbl {
  display: flex; align-items: center; gap: 5px;
  font-size: 9.5px; color: var(--app-muted); margin-bottom: 4px;
}
.p3-st-lbl i { width: 4.5px; height: 4.5px; border-radius: 50%; display: inline-block; }
.p3-st b { font-size: 14px; font-weight: 700; letter-spacing: -0.02em; }
.p3-cards {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 7px;
  margin-bottom: 16px; flex-shrink: 0;
}
.p3-card {
  padding: 10px 6px; border-radius: 13px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  color: var(--app-muted); text-align: center;
  display: flex; flex-direction: column; align-items: center; gap: 2px;
  transition: background-color 180ms ease, color 180ms ease;
}
.p3-card b { font-size: 10px; font-weight: 600; color: var(--app-ink); }
.p3-card span { font-size: 8.5px; }
.p3-card.active {
  background: var(--pulse-cta-bg); color: var(--pulse-cta-fg);
  border-color: transparent;
}
.p3-card.active b { color: var(--pulse-cta-fg); }
.p3-card.active span { color: var(--pulse-cta-fg); opacity: 0.65; }
`,
        js: `
const canvas = document.getElementById('sleepCanvas');
const ctx = canvas.getContext('2d');
const sleepDur = document.getElementById('sleepDur');
const sleepReady = document.getElementById('sleepReady');
const stDeep = document.getElementById('stDeep');
const stRem = document.getElementById('stRem');
const stCore = document.getElementById('stCore');
const cards = Array.from(document.querySelectorAll('.p3-card'));

const NIGHTS = [
  { dur: '8h 36m', ready: 'Readiness 96', deep: '26%', rem: '24%', core: '48%', seed: 0.7 },
  { dur: '7h 48m', ready: 'Readiness 92', deep: '22%', rem: '21%', core: '53%', seed: 1.9 },
  { dur: '5h 42m', ready: 'Readiness 74', deep: '14%', rem: '16%', core: '62%', seed: 3.3 },
];
let activeN = 1;
const seedSpring = new FORMA.Spring(NIGHTS[1].seed, { stiffness: 120, damping: 18 });
const idle = FORMA.createIdleController(stage, 4400);
let lastFlip = 0;

function pickNight(idx) {
  activeN = idx;
  cards.forEach((c, i) => c.classList.toggle('active', i === idx));
  sleepDur.textContent = NIGHTS[idx].dur;
  sleepReady.textContent = NIGHTS[idx].ready;
  stDeep.textContent = NIGHTS[idx].deep;
  stRem.textContent = NIGHTS[idx].rem;
  stCore.textContent = NIGHTS[idx].core;
  seedSpring.set(NIGHTS[idx].seed);
}
cards.forEach((c) => c.addEventListener('click', () => { idle.markInput(); pickNight(Number(c.dataset.n)); }));

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle && elapsed - lastFlip > 4.2) {
    lastFlip = elapsed;
    pickNight((activeN + 1) % NIGHTS.length);
  }
  const sd = seedSpring.step(dt);

  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(rect.width, 200), h = Math.max(rect.height, 130);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const accent = FORMA.params.accent || '#10d981';

  // Soft deep teal ambient glow behind wave
  const bg = ctx.createRadialGradient(w * 0.5, h * 0.5, 10, w * 0.5, h * 0.5, w * 0.62);
  bg.addColorStop(0, 'rgba(20, 184, 166, 0.16)');
  bg.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const BARS = 56;
  const padX = 8;
  const usableW = w - padX * 2;
  const pts = [];

  for (let i = 0; i <= BARS; i++) {
    const t = i / BARS;
    const x = padX + t * usableW;
    // Realistic 3-cycle sleep architecture depth contour (0=Awake top, 1=Deep bottom)
    const cycle1 = Math.exp(-Math.pow((t - 0.18) / 0.14, 2)) * 0.88;
    const cycle2 = Math.exp(-Math.pow((t - 0.49) / 0.12, 2)) * 0.78;
    const cycle3 = Math.exp(-Math.pow((t - 0.78) / 0.10, 2)) * 0.56;
    const ripple = Math.sin(t * 17 + sd + elapsed * 0.7) * 0.045 + Math.cos(t * 29 + sd * 1.4) * 0.025;
    const depth = FORMA.clamp(0.14 + cycle1 + cycle2 + cycle3 + ripple, 0.08, 0.94);
    const y = 12 + depth * (h - 24);
    pts.push({ x, y, depth, t });

    // Vertical spectral bar from subtle top fade down to curve
    const barG = ctx.createLinearGradient(0, 8, 0, y);
    const isDeep = depth > 0.62;
    const colTop = isDeep ? 'rgba(16, 217, 129, 0.03)' : 'rgba(56, 189, 248, 0.03)';
    const colBot = isDeep ? accent : '#38bdf8';
    barG.addColorStop(0, colTop);
    barG.addColorStop(0.55, isDeep ? 'rgba(16, 217, 129, 0.35)' : 'rgba(56, 189, 248, 0.32)');
    barG.addColorStop(1, colBot);
    ctx.strokeStyle = barG;
    ctx.lineWidth = Math.max(1.4, usableW / BARS - 2.3);
    ctx.beginPath();
    ctx.moveTo(x, 10);
    ctx.lineTo(x, y);
    ctx.stroke();
  }

  // Crisp luminous contour trace along bottom edge of hypnogram
  ctx.save();
  const traceG = ctx.createLinearGradient(padX, 0, w - padX, 0);
  traceG.addColorStop(0, '#7dd3fc');
  traceG.addColorStop(0.25, '#34d399');
  traceG.addColorStop(0.55, '#6ee7b7');
  traceG.addColorStop(0.85, '#38bdf8');
  traceG.addColorStop(1, '#bae6fd');
  ctx.strokeStyle = traceG;
  ctx.lineWidth = 1.7;
  ctx.shadowColor = accent;
  ctx.shadowBlur = 8;
  ctx.beginPath();
  pts.forEach((p, i) => { if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); });
  ctx.stroke();
  ctx.restore();
});
`,
      },
      // 04 Trends
      {
        index: '04',
        titleZh: '周期趋势',
        titleEn: 'Trends',
        subtitleZh: '7 日光学翠绿柱状趋势与峰值连胜统计',
        subtitleEn: '7-day luminous emerald bar chart & average/peak/streak telemetry',
        html: `
<div class="pulse-screen">
  <header class="p4-head">
    <div class="p4-title">Trends</div>
  </header>
  <div class="pulse-seg" id="metricSeg">
    <button class="pulse-seg-btn tactile active" data-m="0">Readiness</button>
    <button class="pulse-seg-btn tactile" data-m="1">HRV</button>
    <button class="pulse-seg-btn tactile" data-m="2">Strain</button>
  </div>
  <div class="p4-hero">
    <div class="p4-val tabular" id="dayVal">92</div>
    <div class="p4-day" id="dayLbl">Today</div>
  </div>
  <div class="p4-chart">
    <canvas id="trendCanvas"></canvas>
  </div>
  <div class="p4-days" id="daysRow">
    <button class="d-btn tactile" data-d="0">M</button>
    <button class="d-btn tactile" data-d="1">T</button>
    <button class="d-btn tactile" data-d="2">W</button>
    <button class="d-btn tactile" data-d="3">T</button>
    <button class="d-btn tactile" data-d="4">F</button>
    <button class="d-btn tactile" data-d="5">S</button>
    <button class="d-btn tactile active" data-d="6">S</button>
  </div>
  <div class="p4-foot">
    <div class="p4-stat"><span>Average</span><b class="tabular" id="stAvg">88</b></div>
    <div class="p4-stat"><span>Peak</span><b class="tabular" id="stPeak">95</b></div>
    <div class="p4-stat"><span>Streak</span><b class="tabular" id="stStr">14d</b></div>
  </div>
  ${buildPulseDock(3)}
</div>`,
        css: `
${PULSE_THEME_CSS}
.p4-head { margin-bottom: 10px; flex-shrink: 0; }
.p4-title { font-size: 20px; font-weight: 700; letter-spacing: -0.03em; line-height: 1.1; }
.p4-hero {
  display: flex; align-items: baseline; justify-content: space-between;
  margin: 18px 0 12px; flex-shrink: 0;
}
.p4-val { font-size: 34px; font-weight: 700; letter-spacing: -0.045em; line-height: 1; }
.p4-day { font-size: 10px; color: var(--app-muted); font-weight: 500; }
.p4-chart { position: relative; height: 152px; flex-shrink: 0; }
#trendCanvas { position: absolute; inset: 0; width: 100%; height: 100%; cursor: pointer; }
.p4-days {
  display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px;
  margin: 8px 0 22px; flex-shrink: 0;
}
.d-btn {
  height: 22px; width: 22px; margin: 0 auto; border-radius: 6px;
  border: none; background: transparent; color: var(--app-muted);
  font-size: 9px; font-weight: 600;
  display: inline-flex; align-items: center; justify-content: center;
}
.d-btn.active {
  background: var(--pulse-cta-bg); color: var(--pulse-cta-fg); font-weight: 700;
}
.p4-foot {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px;
  margin-bottom: 16px; flex-shrink: 0;
}
.p4-stat span { display: block; font-size: 9.5px; color: var(--app-muted); margin-bottom: 3px; }
.p4-stat b { font-size: 14px; font-weight: 700; letter-spacing: -0.02em; }
.p4-stat:nth-child(2) { text-align: center; }
.p4-stat:nth-child(3) { text-align: right; }
`,
        js: `
const canvas = document.getElementById('trendCanvas');
const ctx = canvas.getContext('2d');
const dayVal = document.getElementById('dayVal');
const dayLbl = document.getElementById('dayLbl');
const stAvg = document.getElementById('stAvg');
const stPeak = document.getElementById('stPeak');
const stStr = document.getElementById('stStr');
const mBtns = Array.from(document.querySelectorAll('#metricSeg .pulse-seg-btn'));
const dBtns = Array.from(document.querySelectorAll('.d-btn'));

const DAY_NAMES = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Today'];
const SERIES = [
  { vals: [80, 86, 74, 88, 95, 86, 92], max: 105, avg: '88', peak: '95', str: '14d', unit: '' },
  { vals: [64, 71, 62, 76, 82, 69, 74], max: 96,  avg: '71 ms', peak: '82 ms', str: '9d', unit: '' },
  { vals: [10.4, 13.8, 8.2, 14.6, 16.1, 11.2, 12.8], max: 19, avg: '12.4', peak: '16.1', str: '6d', unit: '' },
];
let mIdx = 0;
let dIdx = 6;
const bars = SERIES[0].vals.map((v) => new FORMA.Spring(v / SERIES[0].max, { stiffness: 150, damping: 20 }));

function syncReadout() {
  const s = SERIES[mIdx];
  const v = s.vals[dIdx];
  dayVal.textContent = v % 1 === 0 ? String(v) : v.toFixed(1);
  dayLbl.textContent = DAY_NAMES[dIdx];
  stAvg.textContent = s.avg;
  stPeak.textContent = s.peak;
  stStr.textContent = s.str;
  dBtns.forEach((b, i) => b.classList.toggle('active', i === dIdx));
  s.vals.forEach((val, i) => bars[i].set(val / s.max));
}

mBtns.forEach((b) => {
  b.addEventListener('click', () => {
    mIdx = Number(b.dataset.m);
    mBtns.forEach((el) => el.classList.toggle('active', el === b));
    syncReadout();
  });
});
dBtns.forEach((b) => b.addEventListener('click', () => { dIdx = Number(b.dataset.d); syncReadout(); }));
canvas.addEventListener('pointerdown', (e) => {
  const r = canvas.getBoundingClientRect();
  dIdx = Math.floor(FORMA.clamp((e.clientX - r.left) / Math.max(r.width, 1), 0, 0.999) * 7);
  syncReadout();
});

FORMA.createLoop(({ dt, elapsed }) => {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(rect.width, 200), h = Math.max(rect.height, 120);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const accent = FORMA.params.accent || '#10d981';
  const dark = FORMA.theme === 'dark';
  const gap = 8;
  const colW = (w - gap * 6) / 7;

  // Ambient subtle emerald glow from top-right
  const halo = ctx.createRadialGradient(w * 0.72, h * 0.28, 6, w * 0.72, h * 0.35, w * 0.6);
  halo.addColorStop(0, accent + '20');
  halo.addColorStop(1, accent + '00');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, w, h);

  bars.forEach((sp, i) => {
    const ratio = FORMA.clamp(sp.step(dt) + (i === dIdx ? Math.sin(elapsed * 2.2) * 0.015 : 0), 0.12, 0.96);
    const x = i * (colW + gap);
    const bh = ratio * (h - 10);
    const y = h - bh;
    const isSel = i === dIdx;

    // Dark recessed column track
    ctx.fillStyle = dark ? 'rgba(255,255,255,0.045)' : 'rgba(13,18,21,0.06)';
    ctx.beginPath();
    ctx.roundRect(x, 4, colW, h - 4, 6);
    ctx.fill();

    // Glowing emerald vertical fill
    const g = ctx.createLinearGradient(0, y, 0, h);
    g.addColorStop(0, isSel ? accent : accent + '9c');
    g.addColorStop(0.65, isSel ? accent + '48' : accent + '26');
    g.addColorStop(1, accent + '08');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.roundRect(x, y, colW, bh, 5);
    ctx.fill();

    // Crisp luminous top edge cap
    ctx.save();
    ctx.fillStyle = isSel ? '#ecfdf5' : accent;
    ctx.shadowColor = accent;
    ctx.shadowBlur = isSel ? 12 : 5;
    ctx.beginPath();
    ctx.roundRect(x + 1, y, colW - 2, 2.5, 2);
    ctx.fill();
    ctx.restore();
  });
});
`,
      },
    ],
  },

  // =========================================================================
  // 3. KŌHĪ — SPECIALTY POUR-OVER CRAFT
  // =========================================================================
  {
    slug: 'app-kohi-brew',
    section: 'app',
    titleZh: 'Kōhī · 精品手冲器物',
    titleEn: 'Kōhī · Specialty Pour-Over Craft',
    summaryZh: '温暖极简的日式手冲咖啡四屏器物系统，包含陶瓷 V60 滤杯与玻璃分享壶实时萃取、洞石咖啡豆卡片堆、杯面等高线风味漩涡与动态液位杯。',
    summaryEn: 'A serene minimalist 4-screen tactile pour-over suite featuring a ceramic V60 & borosilicate server pour animation, stacked travertine bean cards, topographic crema taste swirl, and living liquid level cup.',
    tags: ['4 屏套系', '咖啡生活', '温暖极简'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    accentColor: '#c8641b',
    params: [
      { key: 'accent', labelZh: '烘焙铜色', labelEn: 'Roast Accent', type: 'color', defaultValue: '#c8641b' },
      { key: 'flow', labelZh: '水流波纹速率', labelEn: 'Pour Ripple Speed', type: 'range', defaultValue: 1, min: 0.5, max: 1.8, step: 0.1 },
    ],
    designNotes: {
      intentZh: '以和纸米白、素烧白瓷与高硼硅玻璃折射光影构建静谧的器物手冲体验，去边框排版突出液流、烘焙豆与风味漩涡本身。',
      intentEn: 'Pairs washi ivory, matte porcelain, and amber glass caustics in a borderless editorial layout where pour stream, roasted beans, and crema contours take center stage.',
      useCasesZh: ['精品咖啡小程序与手冲器物品牌', '蓝牙咖啡秤配套手冲 App', '烘焙工坊豆单品鉴档案'],
      useCasesEn: ['Specialty coffee craft brands', 'Bluetooth brew scale companion apps', 'Roastery tactile tasting journals'],
      engineeringZh: ['Canvas 素烧陶瓷 V60 肋纹、硼硅玻璃折射与琥珀液流涟漪', '洞石光影豆堆卡片切换与交互式风味等高线液面'],
      engineeringEn: ['Canvas matte ceramic V60 ribs, borosilicate server reflections & live amber stream', 'Travertine botanical-shadow bean deck & interactive topographic crema swirl'],
    },
    screens: [
      // 01 Pour-Over
      {
        index: '01',
        titleZh: '手冲萃取',
        titleEn: 'Pour-Over',
        subtitleZh: '白瓷 V60 滤杯、玻璃分享壶实时注水与粉重控制',
        subtitleEn: 'Ceramic V60 dripper, glass server amber pour & dose control',
        html: `
<div class="kohi-screen k1-wrap">
  <canvas id="brewCanvas"></canvas>
  <header class="k1-head">
    <div class="k1-title">Yirgacheffe</div>
    <div class="k1-temp"><i class="k-dot"></i><span class="tabular">93°</span></div>
  </header>
  <div class="k1-spacer" id="pourTap"></div>
  <div class="k1-bottom">
    <div class="k1-weight-row">
      <div class="k1-grams tabular"><span id="gramTxt">240</span>g</div>
      <div class="k1-dose">
        <button id="doseDown" class="k-step tactile" aria-label="Decrease dose">−</button>
        <span class="tabular" id="doseTxt">15g</span>
        <button id="doseUp" class="k-step tactile" aria-label="Increase dose">+</button>
      </div>
    </div>
    <button id="pourBtn" class="k1-bar tactile">
      <div id="pourFill" class="k1-bar-fill"></div>
      <span class="k1-bar-lbl"><i class="k-dot"></i><span id="pourLabel">Pouring</span></span>
    </button>
  </div>
  ${buildKohiNav(0)}
</div>`,
        css: `
${KOHI_THEME_CSS}
#brewCanvas {
  position: absolute; inset: 0; width: 100%; height: 100%;
  pointer-events: none; z-index: 0;
}
.k1-head {
  position: relative; z-index: 4;
  display: flex; align-items: center; justify-content: space-between;
  flex-shrink: 0;
}
.k1-title { font-size: 16.5px; font-weight: 700; letter-spacing: -0.03em; }
.k1-temp {
  display: inline-flex; align-items: center; gap: 5px;
  padding: 4px 9px; border-radius: 999px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  box-shadow: 0 3px 10px rgba(28, 20, 12, 0.05);
  font-size: 9.5px; font-weight: 600;
}
.k-dot {
  width: 4.5px; height: 4.5px; border-radius: 50%;
  background: #df7d24; display: inline-block;
}
.k1-spacer { position: relative; z-index: 3; flex: 1; cursor: pointer; }
.k1-bottom {
  position: relative; z-index: 4;
  display: flex; flex-direction: column; gap: 11px;
  margin-bottom: 12px; flex-shrink: 0;
}
.k1-weight-row {
  display: flex; align-items: center; justify-content: space-between;
}
.k1-grams { font-size: 28px; font-weight: 700; letter-spacing: -0.04em; line-height: 1; }
.k1-dose { display: flex; align-items: center; gap: 8px; font-size: 10px; font-weight: 600; }
.k-step {
  width: 22px; height: 22px; border-radius: 50%;
  border: 1px solid var(--app-line); background: var(--app-surface-2);
  color: var(--app-ink); font-size: 13px; line-height: 1;
  display: inline-flex; align-items: center; justify-content: center;
}
.k1-bar {
  position: relative; width: 100%; height: 36px; border-radius: 999px;
  border: none; background: #1e1611; overflow: hidden;
  display: flex; align-items: center; justify-content: center;
  padding: 0;
}
.k1-bar-fill {
  position: absolute; left: 0; top: 0; bottom: 0; width: 82%;
  background: linear-gradient(90deg, #52280d 0%, #7d4119 100%);
  pointer-events: none;
}
.k1-bar-lbl {
  position: relative; z-index: 2;
  display: inline-flex; align-items: center; gap: 6px;
  color: #fff8f0; font-size: 10.5px; font-weight: 600;
}
`,
        js: `
const canvas = document.getElementById('brewCanvas');
const ctx = canvas.getContext('2d');
const gramTxt = document.getElementById('gramTxt');
const doseTxt = document.getElementById('doseTxt');
const pourBtn = document.getElementById('pourBtn');
const pourFill = document.getElementById('pourFill');
const pourLabel = document.getElementById('pourLabel');
const pourTap = document.getElementById('pourTap');

let dose = 15;
let pouring = true;
let progress = 0.84;
const ripples = [{ r: 4, a: 0.85 }, { r: 14, a: 0.45 }];

function syncDose() {
  doseTxt.textContent = dose + 'g';
  gramTxt.textContent = String(dose * 16);
}
document.getElementById('doseDown').addEventListener('click', () => { dose = Math.max(10, dose - 1); syncDose(); });
document.getElementById('doseUp').addEventListener('click', () => { dose = Math.min(24, dose + 1); syncDose(); });
function togglePour() {
  pouring = !pouring;
  pourLabel.textContent = pouring ? 'Pouring' : 'Paused';
}
pourBtn.addEventListener('click', togglePour);
pourTap.addEventListener('click', () => ripples.push({ r: 3, a: 0.95 }));

let ripAcc = 0;
FORMA.createLoop(({ dt, elapsed }) => {
  const flow = Number(FORMA.params.flow || 1);
  if (pouring) {
    progress += dt * 0.035 * flow;
    if (progress > 0.96) progress = 0.56;
    ripAcc += dt * flow;
    if (ripAcc > 0.72) { ripAcc = 0; ripples.push({ r: 3, a: 0.9 }); }
  }
  pourFill.style.width = (progress * 100).toFixed(1) + '%';

  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(rect.width, 240), h = Math.max(rect.height, 500);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const dark = FORMA.theme === 'dark';
  ctx.fillStyle = dark ? '#120f0d' : '#faf7f2';
  ctx.fillRect(0, 0, w, h);

  // Soft warm golden light wash in upper right
  const sun = ctx.createRadialGradient(w * 0.76, h * 0.14, 12, w * 0.68, h * 0.24, w * 0.92);
  sun.addColorStop(0, dark ? 'rgba(220,140,68,0.16)' : 'rgba(245,204,152,0.42)');
  sun.addColorStop(0.55, dark ? 'rgba(220,140,68,0.05)' : 'rgba(248,225,192,0.16)');
  sun.addColorStop(1, 'rgba(250,247,242,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, w, h * 0.65);

  const cx = w * 0.475;
  const coneTopY = h * 0.315;
  const coneBotY = h * 0.435;
  const serverTopY = h * 0.455;
  const serverBotY = h * 0.635;
  const srvW = w * 0.34;

  // 1. Soft floor shadow under glass carafe
  const sh = ctx.createRadialGradient(cx, serverBotY + 5, 6, cx, serverBotY + 5, srvW * 0.95);
  sh.addColorStop(0, dark ? 'rgba(0,0,0,0.65)' : 'rgba(62,40,20,0.20)');
  sh.addColorStop(0.58, dark ? 'rgba(0,0,0,0.25)' : 'rgba(62,40,20,0.07)');
  sh.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = sh;
  ctx.beginPath();
  ctx.ellipse(cx, serverBotY + 6, srvW * 0.88, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  // 2. Delicate rising steam wisps above V60
  ctx.save();
  for (let i = 0; i < 3; i++) {
    const sx = cx + (i - 1) * 16;
    const phase = (elapsed * 0.55 + i * 0.33) % 1;
    const alpha = Math.sin(phase * Math.PI) * (dark ? 0.16 : 0.28);
    ctx.strokeStyle = 'rgba(255,252,246,' + alpha.toFixed(3) + ')';
    ctx.lineWidth = 4 + phase * 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(sx, coneTopY - 4 - phase * 18);
    ctx.bezierCurveTo(
      sx - 7 + Math.sin(elapsed * 1.4 + i) * 4, coneTopY - 20 - phase * 22,
      sx + 7, coneTopY - 36 - phase * 24,
      sx - 2, coneTopY - 50 - phase * 26
    );
    ctx.stroke();
  }
  ctx.restore();

  // 3. Borosilicate Glass Carafe C-handle (right side)
  ctx.save();
  ctx.strokeStyle = dark ? 'rgba(235,230,224,0.34)' : 'rgba(130,122,114,0.34)';
  ctx.lineWidth = 5.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx + srvW * 0.49, serverTopY + 12);
  ctx.bezierCurveTo(
    cx + srvW * 0.88, serverTopY + 10,
    cx + srvW * 0.88, serverBotY - 14,
    cx + srvW * 0.52, serverBotY - 16
  );
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.72)';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.restore();

  // 4. Carafe glass body path (reused for clipping liquid + outer stroke)
  function carafePath() {
    ctx.beginPath();
    ctx.moveTo(cx - srvW * 0.54, serverTopY);
    ctx.lineTo(cx - srvW * 0.45, serverTopY + 6);
    ctx.quadraticCurveTo(cx - srvW * 0.56, serverBotY - 16, cx - srvW * 0.47, serverBotY - 4);
    ctx.quadraticCurveTo(cx - srvW * 0.40, serverBotY + 5, cx, serverBotY + 5);
    ctx.quadraticCurveTo(cx + srvW * 0.40, serverBotY + 5, cx + srvW * 0.47, serverBotY - 4);
    ctx.quadraticCurveTo(cx + srvW * 0.56, serverBotY - 16, cx + srvW * 0.46, serverTopY + 4);
    ctx.lineTo(cx + srvW * 0.48, serverTopY);
    ctx.closePath();
  }

  // Translucent glass background tint
  ctx.save();
  carafePath();
  const glassTint = ctx.createLinearGradient(cx - srvW * 0.5, 0, cx + srvW * 0.5, 0);
  glassTint.addColorStop(0, dark ? 'rgba(255,255,255,0.12)' : 'rgba(220,215,208,0.34)');
  glassTint.addColorStop(0.22, 'rgba(255,255,255,0.06)');
  glassTint.addColorStop(0.8, 'rgba(255,255,255,0.05)');
  glassTint.addColorStop(1, dark ? 'rgba(255,255,255,0.14)' : 'rgba(210,204,196,0.36)');
  ctx.fillStyle = glassTint;
  ctx.fill();
  ctx.clip();

  // 5. Brewed Amber-Chestnut Coffee inside glass server
  const liqH = (serverBotY - serverTopY) * (0.44 + progress * 0.24);
  const liqY = serverBotY + 4 - liqH;
  const liqG = ctx.createLinearGradient(0, liqY, 0, serverBotY + 5);
  liqG.addColorStop(0, '#c6681e');
  liqG.addColorStop(0.28, '#933e0d');
  liqG.addColorStop(0.75, '#5b2207');
  liqG.addColorStop(1, '#a94f14'); // warm bottom glass caustic bounce
  ctx.fillStyle = liqG;
  ctx.fillRect(cx - srvW, liqY, srvW * 2, liqH + 6);

  // Subtle vertical specular glass highlights on left/right walls over liquid
  ctx.fillStyle = 'rgba(255,250,242,0.28)';
  ctx.fillRect(cx - srvW * 0.41, serverTopY + 6, 4, serverBotY - serverTopY - 12);
  ctx.fillStyle = 'rgba(255,250,242,0.18)';
  ctx.fillRect(cx + srvW * 0.35, serverTopY + 6, 3, serverBotY - serverTopY - 12);

  // Coffee meniscus surface ellipse + expanding golden ripples
  ctx.fillStyle = '#cf7426';
  ctx.beginPath();
  ctx.ellipse(cx, liqY, srvW * 0.48, 5.5, 0, 0, Math.PI * 2);
  ctx.fill();

  for (let i = ripples.length - 1; i >= 0; i--) {
    ripples[i].r += dt * 19 * flow;
    ripples[i].a -= dt * 0.85 * flow;
    if (ripples[i].a <= 0 || ripples[i].r > srvW * 0.42) { ripples.splice(i, 1); continue; }
    ctx.strokeStyle = 'rgba(255, 224, 178,' + ripples[i].a.toFixed(3) + ')';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.ellipse(cx, liqY, ripples[i].r, ripples[i].r * 0.26, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Live amber coffee stream dripping from V60 tip into carafe
  if (pouring) {
    const streamW = 2.4 + Math.sin(elapsed * 9) * 0.35;
    const stG = ctx.createLinearGradient(0, coneBotY + 12, 0, liqY);
    stG.addColorStop(0, '#7c340b');
    stG.addColorStop(0.55, '#c46319');
    stG.addColorStop(1, '#e8933c');
    ctx.strokeStyle = stG;
    ctx.lineWidth = streamW;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, coneBotY + 11);
    ctx.lineTo(cx, liqY);
    ctx.stroke();
  }
  ctx.restore();

  // Crisp outer borosilicate glass outline
  carafePath();
  ctx.strokeStyle = dark ? 'rgba(255,255,255,0.24)' : 'rgba(110,100,90,0.26)';
  ctx.lineWidth = 1.3;
  ctx.stroke();

  // 6. Matte White Ceramic V60 Flange Disc
  const flW = srvW * 0.56;
  ctx.fillStyle = dark ? '#3a342e' : '#dcd5c9';
  ctx.beginPath();
  ctx.ellipse(cx, coneBotY + 12, flW, 6.2, 0, 0, Math.PI * 2);
  ctx.fill();
  const flTop = ctx.createLinearGradient(cx - flW, coneBotY + 8, cx + flW, coneBotY + 8);
  flTop.addColorStop(0, dark ? '#d8d0c4' : '#f3eee6');
  flTop.addColorStop(0.45, '#ffffff');
  flTop.addColorStop(1, dark ? '#a69d90' : '#ddd5c8');
  ctx.fillStyle = flTop;
  ctx.beginPath();
  ctx.ellipse(cx, coneBotY + 9, flW, 5.8, 0, 0, Math.PI * 2);
  ctx.fill();

  // 7. Ribbed Matte Ceramic V60 Cone Dripper
  const topW = srvW * 0.62;
  const botW = srvW * 0.25;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx - topW, coneTopY);
  ctx.lineTo(cx - botW, coneBotY + 8);
  ctx.ellipse(cx, coneBotY + 8, botW, 4, 0, Math.PI, 0, true);
  ctx.lineTo(cx + topW, coneTopY);
  ctx.closePath();

  const cerG = ctx.createLinearGradient(cx - topW, 0, cx + topW, 0);
  cerG.addColorStop(0, '#dbd3c6');
  cerG.addColorStop(0.24, '#f7f3ec');
  cerG.addColorStop(0.48, '#ede7dd');
  cerG.addColorStop(0.76, '#d6cec1');
  cerG.addColorStop(1, '#c5bbb0');
  ctx.fillStyle = cerG;
  ctx.fill();

  // Subtle sculptural horizontal ceramic lathe bands / ribs
  ctx.clip();
  for (let i = 0; i < 6; i++) {
    const ry = coneTopY + 10 + i * 11;
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(255,255,255,0.45)' : 'rgba(130,118,104,0.14)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(cx, ry, topW * (1 - i * 0.08), 5.5, 0, 0.1, Math.PI - 0.1);
    ctx.stroke();
  }
  ctx.restore();

  // Ceramic cone top rim + recessed warm interior
  ctx.fillStyle = '#d3c8b8';
  ctx.beginPath();
  ctx.ellipse(cx, coneTopY, topW, 6.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#f8f5ef';
  ctx.lineWidth = 2.2;
  ctx.stroke();
});
`,
      },
      // 02 Beans Deck
      {
        index: '02',
        titleZh: '豆单卡片',
        titleEn: 'Beans Deck',
        subtitleZh: '洞石光影与烘焙咖啡豆立体卡堆切换',
        subtitleEn: 'Stacked travertine stone bean cards with botanical sunlight shadows',
        html: `
<div class="kohi-screen">
  <header class="k2-head">
    <div class="k2-title">Beans</div>
    <div class="k2-dots" id="deckDots">
      <i class="on"></i><i></i><i></i><i></i>
    </div>
  </header>
  <div class="k2-deck" id="beanDeck">
    <div class="deck-back"></div>
    <div class="deck-front" id="deckFront">
      <canvas id="beansCanvas"></canvas>
    </div>
  </div>
  <div class="k2-foot">
    <div>
      <div class="k2-name" id="beanName">Yirgacheffe</div>
      <div class="k2-spec tabular" id="beanSpec">93° · 1:16</div>
    </div>
    <button id="nextBtn" class="k2-next tactile">Next →</button>
  </div>
  ${buildKohiNav(1)}
</div>`,
        css: `
${KOHI_THEME_CSS}
.k2-head {
  display: flex; align-items: center; justify-content: space-between;
  flex-shrink: 0;
}
.k2-title { font-size: 16.5px; font-weight: 700; letter-spacing: -0.03em; }
.k2-dots { display: flex; align-items: center; gap: 4px; }
.k2-dots i {
  width: 4px; height: 4px; border-radius: 999px;
  background: var(--app-muted); opacity: 0.45;
  transition: width 220ms ease, opacity 220ms ease, background-color 220ms ease;
}
.k2-dots i.on { width: 13px; background: var(--app-ink); opacity: 1; }
.k2-deck {
  position: relative; flex: 1;
  display: flex; align-items: center; justify-content: center;
  margin: 10px 0;
}
.deck-back {
  position: absolute; width: 206px; height: 214px; border-radius: 22px;
  background: linear-gradient(145deg, #c8bfb0 0%, #b3a796 100%);
  transform: rotate(6.5deg) translate(9px, 4px);
  box-shadow: 0 12px 26px rgba(32, 24, 16, 0.10);
}
.deck-front {
  position: relative; z-index: 2; width: 212px; height: 220px;
  border-radius: 22px; overflow: hidden; cursor: pointer;
  box-shadow: 0 18px 36px rgba(32, 24, 16, 0.16), 0 3px 8px rgba(32, 24, 16, 0.08);
  transition: transform 280ms cubic-bezier(0.2, 0.9, 0.2, 1);
  will-change: transform;
}
#beansCanvas { width: 100%; height: 100%; display: block; }
.k2-foot {
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 14px; flex-shrink: 0;
}
.k2-name { font-size: 14.5px; font-weight: 700; letter-spacing: -0.02em; }
.k2-spec { font-size: 9.5px; color: var(--app-muted); margin-top: 2px; }
.k2-next {
  padding: 8px 15px; border-radius: 999px; border: none;
  background: var(--kohi-dark); color: var(--app-bg);
  font-size: 10.5px; font-weight: 600;
}
`,
        js: `
const canvas = document.getElementById('beansCanvas');
const ctx = canvas.getContext('2d');
const deckFront = document.getElementById('deckFront');
const beanName = document.getElementById('beanName');
const beanSpec = document.getElementById('beanSpec');
const nextBtn = document.getElementById('nextBtn');
const dots = Array.from(document.querySelectorAll('#deckDots i'));

const ORIGINS = [
  { name: 'Yirgacheffe', spec: '93° · 1:16', roast: ['#744a2a', '#4a2b15', '#2a160a'], seed: 11 },
  { name: 'Boquete Geisha', spec: '92° · 1:17', roast: ['#855732', '#58361b', '#331c0c'], seed: 27 },
  { name: 'Kenya Nyeri AA', spec: '94° · 1:15', roast: ['#613b20', '#3d2210', '#211006'], seed: 43 },
  { name: 'Huila Pink', spec: '91° · 1:16', roast: ['#6d4325', '#462712', '#261308'], seed: 59 },
];
let idx = 0;
const flipSpring = new FORMA.Spring(0, { stiffness: 190, damping: 18 });
const idle = FORMA.createIdleController(stage, 4400);
let lastAuto = 0;

function rand(s) {
  const x = Math.sin(s * 127.1) * 43758.5453;
  return x - Math.floor(x);
}

function showOrigin(nextIdx) {
  idx = nextIdx % ORIGINS.length;
  beanName.textContent = ORIGINS[idx].name;
  beanSpec.textContent = ORIGINS[idx].spec;
  dots.forEach((d, i) => d.classList.toggle('on', i === idx));
  flipSpring.snap(-14);
  flipSpring.set(0);
}
nextBtn.addEventListener('click', () => { idle.markInput(); showOrigin(idx + 1); });
deckFront.addEventListener('click', () => { idle.markInput(); showOrigin(idx + 1); });

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle && elapsed - lastAuto > 4.2) {
    lastAuto = elapsed;
    showOrigin(idx + 1);
  }
  const tilt = flipSpring.step(dt);
  const breatheRot = Math.sin(elapsed * 0.7) * 0.7;
  deckFront.style.transform = 'rotate(' + (tilt * 0.25 + breatheRot).toFixed(2) + 'deg) translateX(' + tilt.toFixed(1) + 'px)';

  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(rect.width, 190), h = Math.max(rect.height, 190);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // 1. Honed warm travertine stone slab surface
  const stone = ctx.createLinearGradient(0, 0, w, h);
  stone.addColorStop(0, '#e3dbd0');
  stone.addColorStop(0.45, '#d5cab9');
  stone.addColorStop(1, '#c6b8a4');
  ctx.fillStyle = stone;
  ctx.fillRect(0, 0, w, h);

  // Subtle horizontal sedimentary travertine veins
  for (let i = 0; i < 16; i++) {
    const y = (i / 16) * h + rand(i + 3) * 8;
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(255,252,245,0.22)' : 'rgba(130,115,96,0.12)';
    ctx.lineWidth = 1.5 + rand(i + 9) * 3;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(w * 0.35, y + 4, w * 0.65, y - 3, w, y + 2);
    ctx.stroke();
  }

  // Diagonal warm window sunlight band + soft botanical leaf shadow
  const light = ctx.createLinearGradient(w * 0.15, 0, w * 0.85, h);
  light.addColorStop(0, 'rgba(92,78,62,0.14)');
  light.addColorStop(0.32, 'rgba(255,248,236,0.38)');
  light.addColorStop(0.68, 'rgba(255,246,232,0.24)');
  light.addColorStop(1, 'rgba(84,68,52,0.22)');
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, w, h);

  // Soft dappled afternoon botanical leaf shadow in top-left corner
  const drift = Math.sin(elapsed * 0.7) * 2.5;
  ctx.save();
  ctx.filter = 'blur(5px)';
  ctx.fillStyle = 'rgba(78,62,46,0.16)';
  ctx.beginPath();
  ctx.moveTo(-6 + drift, -4);
  ctx.quadraticCurveTo(28 + drift, 18, 62 + drift, 42);
  ctx.quadraticCurveTo(42 + drift, 52, 16 + drift, 36);
  ctx.quadraticCurveTo(38 + drift, 62, 52 + drift, 76);
  ctx.quadraticCurveTo(22 + drift, 74, -4 + drift, 44);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // 2. Cluster of ~24 photorealistic 3D roasted Arabica coffee beans
  const o = ORIGINS[idx];
  const count = 24;
  for (let i = 0; i < count; i++) {
    const s = o.seed + i * 7.3;
    const rad = Math.sqrt(rand(s)) * w * 0.34;
    const ang = rand(s + 1.4) * Math.PI * 2;
    const bx = w * 0.5 + Math.cos(ang) * rad;
    const by = h * 0.52 + Math.sin(ang) * rad * 0.96;
    const rot = rand(s + 2.8) * Math.PI * 2;
    const rx = 7.4 + rand(s + 4.1) * 2.2;
    const ry = rx * 0.68;

    ctx.save();
    ctx.translate(bx, by);
    // Directional cast shadow on stone
    ctx.fillStyle = 'rgba(42, 28, 16, 0.28)';
    ctx.beginPath();
    ctx.ellipse(3.5, 4.2, rx * 0.96, ry * 0.9, rot, 0, Math.PI * 2);
    ctx.fill();

    // 3D roasted bean body
    ctx.rotate(rot);
    const bg = ctx.createRadialGradient(-rx * 0.28, -ry * 0.32, 1, 0, 0, rx * 1.15);
    bg.addColorStop(0, o.roast[0]);
    bg.addColorStop(0.55, o.roast[1]);
    bg.addColorStop(1, o.roast[2]);
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();

    // Characteristic curved S-center crease + chaff highlight
    ctx.strokeStyle = 'rgba(20, 10, 4, 0.72)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-rx * 0.78, 0.4);
    ctx.bezierCurveTo(-rx * 0.25, -1.6, rx * 0.25, 1.6, rx * 0.78, -0.4);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(222, 178, 132, 0.32)';
    ctx.lineWidth = 0.65;
    ctx.beginPath();
    ctx.moveTo(-rx * 0.65, -0.5);
    ctx.bezierCurveTo(-rx * 0.2, -2.2, rx * 0.2, 0.9, rx * 0.65, -1.0);
    ctx.stroke();
    ctx.restore();
  }
});
`,
      },
      // 03 Taste Swirl
      {
        index: '03',
        titleZh: '风味漩涡',
        titleEn: 'Taste Swirl',
        subtitleZh: '白瓷杯俯视等高线风味液面与拖拽探针',
        subtitleEn: 'Overhead porcelain cup with interactive topographic crema swirl',
        html: `
<div class="kohi-screen">
  <header class="k3-head">
    <div class="k3-title">Taste</div>
    <div class="k3-origin">Yirgacheffe</div>
  </header>
  <div class="k3-stage">
    <div class="porcelain-cup" id="cupRing">
      <canvas id="swirlCanvas"></canvas>
    </div>
  </div>
  <div class="k3-foot">
    <div class="k3-note" id="noteTxt">Floral</div>
    <div class="k3-spec tabular" id="tasteSpec">93° · 1:16</div>
  </div>
  ${buildKohiNav(2)}
</div>`,
        css: `
${KOHI_THEME_CSS}
.k3-head {
  display: flex; align-items: baseline; justify-content: space-between;
  flex-shrink: 0;
}
.k3-title { font-size: 16.5px; font-weight: 700; letter-spacing: -0.03em; }
.k3-origin { font-size: 10px; color: var(--app-muted); font-weight: 500; }
.k3-stage {
  flex: 1; display: flex; align-items: center; justify-content: center;
}
.porcelain-cup {
  position: relative; width: 204px; height: 204px;
  border-radius: 50%; padding: 6.5px;
  background: linear-gradient(145deg, #ffffff 0%, #efebe4 100%);
  box-shadow: 0 22px 44px rgba(38, 24, 12, 0.14), 0 4px 10px rgba(38, 24, 12, 0.06);
  cursor: grab; touch-action: none;
}
#swirlCanvas {
  width: 100%; height: 100%; border-radius: 50%; display: block;
}
.k3-foot {
  display: flex; align-items: baseline; justify-content: space-between;
  margin-bottom: 14px; flex-shrink: 0;
}
.k3-note { font-size: 15px; font-weight: 700; letter-spacing: -0.02em; }
.k3-spec { font-size: 11px; font-weight: 600; color: var(--kohi-accent); }
`,
        js: `
const cupRing = document.getElementById('cupRing');
const canvas = document.getElementById('swirlCanvas');
const ctx = canvas.getContext('2d');
const noteTxt = document.getElementById('noteTxt');
const tasteSpec = document.getElementById('tasteSpec');

const pxS = new FORMA.Spring(-0.22, { stiffness: 160, damping: 20 });
const pyS = new FORMA.Spring(-0.24, { stiffness: 160, damping: 20 });
const idle = FORMA.createIdleController(stage, 3600);
let dragging = false;

const REGIONS = [
  { name: 'Floral', spec: '93° · 1:16', x: -0.25, y: -0.25 },
  { name: 'Bergamot', spec: '92° · 1:17', x: 0.28, y: -0.22 },
  { name: 'Wild Honey', spec: '93° · 1:15', x: 0.02, y: 0.06 },
  { name: 'Velvet Peach', spec: '91° · 1:16', x: -0.26, y: 0.28 },
  { name: 'Dark Cacao', spec: '94° · 1:14', x: 0.26, y: 0.26 },
];

function setFromPointer(e) {
  const r = cupRing.getBoundingClientRect();
  let nx = ((e.clientX - r.left) / Math.max(r.width, 1) - 0.5) * 2;
  let ny = ((e.clientY - r.top) / Math.max(r.height, 1) - 0.5) * 2;
  const dist = Math.hypot(nx, ny);
  if (dist > 0.68) { nx = (nx / dist) * 0.68; ny = (ny / dist) * 0.68; }
  pxS.set(nx);
  pyS.set(ny);
}
cupRing.addEventListener('pointerdown', (e) => { dragging = true; cupRing.setPointerCapture(e.pointerId); idle.markInput(); setFromPointer(e); });
cupRing.addEventListener('pointermove', (e) => { if (dragging) setFromPointer(e); });
cupRing.addEventListener('pointerup', () => { dragging = false; });

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle) {
    pxS.set(-0.20 + Math.cos(elapsed * 0.65) * 0.26);
    pyS.set(-0.18 + Math.sin(elapsed * 0.52) * 0.24);
  }
  const px = pxS.step(dt), py = pyS.step(dt);

  // Find nearest sensory region
  let best = REGIONS[0], bestD = 99;
  for (const reg of REGIONS) {
    const d = Math.hypot(px - reg.x, py - reg.y);
    if (d < bestD) { bestD = d; best = reg; }
  }
  noteTxt.textContent = best.name;
  tasteSpec.textContent = best.spec;

  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(rect.width, 160), h = Math.max(rect.height, 160);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const cx = w / 2, cy = h / 2, R = w / 2;
  const rx = cx + px * R * 0.72;
  const ry = cy + py * R * 0.72;

  // Velvety chestnut-to-espresso crema radial fill centered softly toward probe
  const crema = ctx.createRadialGradient(rx * 0.65 + cx * 0.35, ry * 0.65 + cy * 0.35, 6, cx, cy, R);
  crema.addColorStop(0, '#c88c42');
  crema.addColorStop(0.38, '#9d6224');
  crema.addColorStop(0.76, '#6e3b14');
  crema.addColorStop(1, '#3e1e08');
  ctx.fillStyle = crema;
  ctx.fillRect(0, 0, w, h);

  // Subtle inner porcelain cup shadow
  const rimSh = ctx.createRadialGradient(cx, cy, R * 0.76, cx, cy, R);
  rimSh.addColorStop(0, 'rgba(0,0,0,0)');
  rimSh.addColorStop(1, 'rgba(20,9,2,0.42)');
  ctx.fillStyle = rimSh;
  ctx.fillRect(0, 0, w, h);

  // Organic topographic swirl contour lines warped smoothly around probe
  const rings = 7;
  for (let k = 1; k <= rings; k++) {
    const baseR = (k / (rings + 0.5)) * R * 1.05;
    ctx.strokeStyle = 'rgba(255, 240, 214,' + (0.28 - k * 0.024).toFixed(3) + ')';
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    const steps = 64;
    for (let i = 0; i <= steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      const wobble =
        Math.sin(a * 3 + elapsed * 0.7 + k * 0.9) * (4 + k * 1.1) +
        Math.cos(a * 2 - elapsed * 0.45 + px * 2) * (5 + k * 0.8);
      const r = baseR + wobble;
      const ox = FORMA.lerp(rx, cx, k / (rings + 1));
      const oy = FORMA.lerp(ry, cy, k / (rings + 1));
      const x = ox + Math.cos(a) * r;
      const y = oy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.stroke();
  }

  // Crisp floating white circular reticle probe
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.92)';
  ctx.lineWidth = 1.6;
  ctx.shadowColor = 'rgba(0,0,0,0.28)';
  ctx.shadowBlur = 6;
  ctx.beginPath();
  ctx.arc(rx, ry, 11.5, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
});
`,
      },
      // 04 Living Cup
      {
        index: '04',
        titleZh: '动态液位',
        titleEn: 'Living Cup',
        subtitleZh: '极简浮动液位器皿与多杯份量即时换算',
        subtitleEn: 'Floating minimalist liquid vessel card & live multi-cup scaler',
        html: `
<div class="kohi-screen">
  <header class="k4-head">
    <div class="k4-title">Cup</div>
    <div class="k4-origin">Yirgacheffe</div>
  </header>
  <div class="k4-stage">
    <div class="cup-card" id="cupCard">
      <div class="cup-grams tabular"><span id="cupGrams">240</span>g</div>
      <canvas id="liqCanvas"></canvas>
      <div class="cup-state" id="cupState">Pouring</div>
    </div>
  </div>
  <div class="k4-foot">
    <div class="k4-count" id="cupCount">2 Cups</div>
    <button id="addCupBtn" class="k4-add tactile">+ Add Cup</button>
  </div>
  ${buildKohiNav(3)}
</div>`,
        css: `
${KOHI_THEME_CSS}
.k4-head {
  display: flex; align-items: baseline; justify-content: space-between;
  flex-shrink: 0;
}
.k4-title { font-size: 16.5px; font-weight: 700; letter-spacing: -0.03em; }
.k4-origin { font-size: 10px; color: var(--app-muted); font-weight: 500; }
.k4-stage {
  flex: 1; display: flex; align-items: center; justify-content: center;
}
.cup-card {
  position: relative; width: 166px; height: 248px;
  border-radius: 26px; background: var(--app-surface);
  box-shadow: 0 22px 44px rgba(32, 20, 10, 0.11), 0 3px 10px rgba(32, 20, 10, 0.05);
  border: 1px solid var(--app-line);
  overflow: hidden; cursor: pointer;
}
.cup-grams {
  position: relative; z-index: 3; text-align: center;
  margin-top: 26px; font-size: 30px; font-weight: 700;
  letter-spacing: -0.045em; line-height: 1;
}
#liqCanvas { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 1; }
.cup-state {
  position: absolute; bottom: 16px; left: 0; right: 0; z-index: 3;
  text-align: center; font-size: 9.5px; font-weight: 600;
  color: rgba(255, 246, 236, 0.92); letter-spacing: 0.02em;
}
.k4-foot {
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 14px; flex-shrink: 0;
}
.k4-count { font-size: 13.5px; font-weight: 700; letter-spacing: -0.02em; }
.k4-add {
  padding: 8px 14px; border-radius: 999px; border: none;
  background: var(--kohi-dark); color: var(--app-bg);
  font-size: 10px; font-weight: 600;
}
`,
        js: `
const canvas = document.getElementById('liqCanvas');
const ctx = canvas.getContext('2d');
const cupGrams = document.getElementById('cupGrams');
const cupCount = document.getElementById('cupCount');
const cupState = document.getElementById('cupState');
const addCupBtn = document.getElementById('addCupBtn');
const cupCard = document.getElementById('cupCard');

let cups = 2;
const levelSpring = new FORMA.Spring(0.42, { stiffness: 110, damping: 14 });
const gramSpring = new FORMA.Spring(240, { stiffness: 150, damping: 20 });
const splashSpring = new FORMA.Spring(0, { stiffness: 180, damping: 10 });

function bumpCup() {
  cups = cups >= 4 ? 1 : cups + 1;
  cupCount.textContent = cups === 1 ? '1 Cup' : cups + ' Cups';
  gramSpring.set(cups * 120);
  levelSpring.set(0.24 + cups * 0.12);
  splashSpring.impulse(10);
  cupState.textContent = cups === 4 ? 'Carafe Full' : 'Pouring';
}
addCupBtn.addEventListener('click', bumpCup);
cupCard.addEventListener('click', bumpCup);

FORMA.createLoop(({ dt, elapsed }) => {
  const flow = Number(FORMA.params.flow || 1);
  const lvl = FORMA.clamp(levelSpring.step(dt), 0.15, 0.78);
  const gVal = gramSpring.step(dt);
  const splash = splashSpring.step(dt);
  cupGrams.textContent = String(Math.round(gVal));

  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(rect.width, 140), h = Math.max(rect.height, 200);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const baseY = h * (1 - lvl);
  const amp = 4.2 + Math.abs(splash) * 0.7;

  // Rear translucent warm golden crema wave
  ctx.beginPath();
  ctx.moveTo(0, h);
  for (let x = 0; x <= w; x += 4) {
    const y = baseY - 3 + Math.sin((x / w) * Math.PI * 2.2 - elapsed * 1.9 * flow + 1.2) * (amp * 0.85);
    ctx.lineTo(x, y);
  }
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fillStyle = 'rgba(222, 134, 52, 0.45)';
  ctx.fill();

  // Front rich amber-to-espresso coffee liquid wave
  ctx.beginPath();
  ctx.moveTo(0, h);
  for (let x = 0; x <= w; x += 3) {
    const y = baseY + Math.sin((x / w) * Math.PI * 2.0 + elapsed * 2.4 * flow) * amp;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(w, h);
  ctx.closePath();
  const liqG = ctx.createLinearGradient(0, baseY - 8, 0, h);
  liqG.addColorStop(0, '#dc7b28');
  liqG.addColorStop(0.28, '#9f4614');
  liqG.addColorStop(0.72, '#5a2208');
  liqG.addColorStop(1, '#311104');
  ctx.fillStyle = liqG;
  ctx.fill();
});
`,
      },
    ],
  },

  // =========================================================================
  // 4. VEKTOR — MINIMALIST PURE EV CONTROL
  // =========================================================================
  {
    slug: 'app-vektor-ev',
    section: 'app',
    titleZh: 'Vektor · 极简纯电车控',
    titleEn: 'Vektor · Minimalist Pure EV Control',
    summaryZh: '面向 800V 旗舰纯电轿跑的黑曜石四屏车控套件，涵盖俯视液态银车身与体积车灯、特写座舱全景气流、侧视 800V 分段超充与 3D 钛金 UWB 车钥匙。',
    summaryEn: 'An obsidian dark 4-screen EV control suite featuring a liquid-silver GT coupe with volumetric headlights, macro cabin airflow & seat heating, 800V side-profile supercharging, and a 3D titanium UWB key fob.',
    tags: ['4 屏套系', '新能源汽车', '暗黑质感'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    accentColor: '#38bdf8',
    params: [
      { key: 'accent', labelZh: '电感蓝主色', labelEn: 'Electric Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'beam', labelZh: '光效能量强度', labelEn: 'Energy Intensity', type: 'range', defaultValue: 1, min: 0.4, max: 1.6, step: 0.05 },
    ],
    designNotes: {
      intentZh: '以纯粹黑曜石底板衬托液态银轿跑曲面高光与冰蓝体积光束，极简无字图标胶囊导航让车控焦点完全回归硬件雕塑。',
      intentEn: 'Pairs pure OLED obsidian with liquid-silver automotive body reflections and volumetric ice-blue lighting anchored by a minimal icon-only dock.',
      useCasesZh: ['新能源汽车车主 App 主控', '旗舰纯电轿跑车联网客户端', '800V 超充与 UWB 数字钥匙系统'],
      useCasesEn: ['Flagship EV companion apps', 'Connected-vehicle mobile suites', '800V supercharging & UWB digital key clients'],
      engineeringZh: ['Canvas 液态银轿跑俯视/侧视雕塑着色、体积光锥与 10 辐轮毂', '全景座舱气流流线、可拖拽充电上限标尺与 3D 钛金钥匙 UWB 轨道'],
      engineeringEn: ['Canvas liquid-silver top/side GT coupe shading, volumetric beams & 10-spoke wheels', 'Cabin airflow streamlines, draggable 800V cap marker & 3D titanium key UWB orbit'],
    },
    screens: [
      // 01 Cockpit
      {
        index: '01',
        titleZh: '车辆主控',
        titleEn: 'Cockpit',
        subtitleZh: '液态银俯视轿跑、冰蓝矩阵车灯与 486km 续航',
        subtitleEn: 'Liquid-silver top-down GT coupe, volumetric headlights & 486 km range',
        html: `
<div class="ev-screen e1-wrap">
  <canvas id="evCanvas"></canvas>
  <header class="e1-head">
    <div class="e1-range tabular">486<small>km</small></div>
    <div class="e1-soc">
      <svg class="bolt" viewBox="0 0 24 24"><path d="M13 2L5 14h6l-1 8 9-12h-6l0-8z"/></svg>
      <span class="tabular">82%</span>
      <span class="mini-bat"><i></i></span>
    </div>
  </header>
  <div class="e1-spacer" id="carTap"></div>
  <div class="e1-ctrls">
    <button id="btnLock" class="e-cir tactile active" aria-label="Toggle Lock">
      <svg viewBox="0 0 24 24"><rect x="6" y="10.5" width="12" height="9.5" rx="2.5"/><path id="lockArc" d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/></svg>
    </button>
    <button id="btnClim" class="e-temp-pill tactile">
      <i class="c-dot"></i>
      <span class="tabular" id="climVal">20.5°</span>
    </button>
    <button id="btnTrunk" class="e-cir tactile" aria-label="Toggle Trunk">
      <svg viewBox="0 0 24 24"><path d="M4 15h14l2-5-5-2-2 3H5z"/><path d="M15 8l2-3"/></svg>
    </button>
  </div>
  ${buildVektorDock(0)}
</div>`,
        css: `
${VEKTOR_THEME_CSS}
#evCanvas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 0; }
.e1-head {
  position: relative; z-index: 4;
  display: flex; align-items: center; justify-content: space-between;
  flex-shrink: 0;
}
.e1-range { font-size: 22px; font-weight: 300; letter-spacing: -0.03em; line-height: 1; }
.e1-range small { font-size: 9.5px; color: var(--app-muted); margin-left: 3px; font-weight: 400; }
.e1-soc {
  display: inline-flex; align-items: center; gap: 5px;
  padding: 4px 8px; border-radius: 999px;
  background: rgba(14, 24, 34, 0.85);
  border: 1px solid rgba(56, 189, 248, 0.24);
  font-size: 9px; font-weight: 600; color: #e2f2fc;
}
.e1-soc .bolt { width: 9px; height: 9px; fill: var(--ev-blue); stroke: none; }
.mini-bat {
  width: 14px; height: 7px; border-radius: 2px;
  border: 1px solid rgba(56, 189, 248, 0.5); padding: 1px; display: inline-flex;
}
.mini-bat i { width: 82%; height: 100%; border-radius: 1px; background: var(--ev-blue); display: block; }
.e1-spacer { position: relative; z-index: 3; flex: 1; cursor: pointer; }
.e1-ctrls {
  position: relative; z-index: 4;
  display: flex; align-items: center; justify-content: center; gap: 12px;
  margin-bottom: 14px; flex-shrink: 0;
}
.e-cir {
  width: 34px; height: 34px; border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.11);
  background: rgba(20, 24, 31, 0.86); color: #dce5f0;
  display: inline-flex; align-items: center; justify-content: center;
}
.e-cir svg {
  width: 13.5px; height: 13.5px; stroke: currentColor; fill: none;
  stroke-width: 1.65; stroke-linecap: round; stroke-linejoin: round;
}
.e-cir.active { border-color: rgba(56, 189, 248, 0.45); color: #ffffff; }
.e-temp-pill {
  height: 34px; padding: 0 14px; border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.11);
  background: rgba(20, 24, 31, 0.86); color: #f4f7fb;
  display: inline-flex; align-items: center; gap: 6px;
  font-size: 10.5px; font-weight: 500;
}
.c-dot { width: 4.5px; height: 4.5px; border-radius: 50%; background: var(--ev-blue); box-shadow: 0 0 7px var(--ev-blue); }
`,
        js: `
const canvas = document.getElementById('evCanvas');
const ctx = canvas.getContext('2d');
const carTap = document.getElementById('carTap');
const btnLock = document.getElementById('btnLock');
const btnClim = document.getElementById('btnClim');
const btnTrunk = document.getElementById('btnTrunk');
const climVal = document.getElementById('climVal');

let locked = true;
let trunkOpen = false;
let cabinT = 20.5;
const beamSpring = new FORMA.Spring(1, { stiffness: 170, damping: 20 });
const pulses = [];

btnLock.addEventListener('click', () => {
  locked = !locked;
  btnLock.classList.toggle('active', locked);
  beamSpring.snap(1.45); beamSpring.set(1);
  pulses.push({ r: 30, a: 0.85 });
});
btnClim.addEventListener('click', () => {
  cabinT = cabinT >= 22.5 ? 19.5 : cabinT + 1.0;
  climVal.textContent = cabinT.toFixed(1) + '°';
});
btnTrunk.addEventListener('click', () => {
  trunkOpen = !trunkOpen;
  btnTrunk.classList.toggle('active', trunkOpen);
  pulses.push({ r: 28, a: 0.7 });
});
carTap.addEventListener('click', () => {
  beamSpring.snap(1.55); beamSpring.set(1);
  pulses.push({ r: 24, a: 0.9 });
});

function drawTopDownGT(ctx, cx, cy, s, elapsed, beam, accent, bMul, trunkOpen) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);

  // 1. Feathered volumetric ice-blue matrix headlight beams projecting forward
  if (beam > 0.02) {
    const fl = 1 + Math.sin(elapsed * 2.0) * 0.03;
    ctx.save();
    ctx.filter = 'blur(5px)';
    [-38, 38].forEach((dx) => {
      const g = ctx.createRadialGradient(dx, -114, 2, dx * 1.12, -165, 68 * fl);
      g.addColorStop(0, 'rgba(218, 246, 255,' + Math.min(0.9, 0.72 * beam * bMul).toFixed(3) + ')');
      g.addColorStop(0.38, 'rgba(56, 189, 248,' + Math.min(0.55, 0.34 * beam * bMul).toFixed(3) + ')');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(dx * 1.06, -152, 13 * fl, 48 * fl, dx < 0 ? -0.1 : 0.1, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  }

  // 2. Ground contact shadow
  const sh = ctx.createRadialGradient(0, 6, 24, 0, 6, 148);
  sh.addColorStop(0, 'rgba(0,0,0,0.92)');
  sh.addColorStop(0.75, 'rgba(0,0,0,0.45)');
  sh.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = sh;
  ctx.beginPath();
  ctx.ellipse(0, 8, 76, 142, 0, 0, Math.PI * 2);
  ctx.fill();

  // 3. Slender aerodynamic side mirrors
  ctx.fillStyle = '#9aa3b0';
  ctx.beginPath();
  ctx.ellipse(-57, -38, 12, 4.2, -0.22, 0, Math.PI * 2);
  ctx.ellipse(57, -38, 12, 4.2, 0.22, 0, Math.PI * 2);
  ctx.fill();

  // 4. Sculpted GT Fastback Liquid-Silver Body Silhouette
  function bodyPath() {
    ctx.beginPath();
    ctx.moveTo(0, -128);
    // Front nose & muscular front wheel arch right
    ctx.bezierCurveTo(28, -128, 48, -114, 52, -88);
    ctx.bezierCurveTo(56, -64, 53, -38, 50, -14);
    // Sculpted waist into wide rear GT haunch right
    ctx.bezierCurveTo(49, 14, 57, 46, 56, 78);
    ctx.bezierCurveTo(55, 108, 38, 125, 0, 126);
    // Mirror left side
    ctx.bezierCurveTo(-38, 125, -55, 108, -56, 78);
    ctx.bezierCurveTo(-57, 46, -49, 14, -50, -14);
    ctx.bezierCurveTo(-53, -38, -56, -64, -52, -88);
    ctx.bezierCurveTo(-48, -114, -28, -128, 0, -128);
    ctx.closePath();
  }

  ctx.save();
  bodyPath();
  const silverG = ctx.createLinearGradient(-58, 0, 58, 0);
  silverG.addColorStop(0, '#3a414c');
  silverG.addColorStop(0.14, '#c4cbd4');
  silverG.addColorStop(0.28, '#eef2f7');
  silverG.addColorStop(0.46, '#9ca5b2');
  silverG.addColorStop(0.56, '#7a8391');
  silverG.addColorStop(0.75, '#dce2ea');
  silverG.addColorStop(0.89, '#a5aebc');
  silverG.addColorStop(1, '#313742');
  ctx.fillStyle = silverG;
  ctx.fill();

  // Vertical studio specular sweep across hood & rear deck
  const vSpec = ctx.createLinearGradient(0, -128, 0, 128);
  vSpec.addColorStop(0, 'rgba(255,255,255,0.28)');
  vSpec.addColorStop(0.25, 'rgba(255,255,255,0.06)');
  vSpec.addColorStop(0.55, 'rgba(10,14,22,0.22)');
  vSpec.addColorStop(0.85, 'rgba(255,255,255,0.20)');
  vSpec.addColorStop(1, 'rgba(10,14,22,0.45)');
  ctx.fillStyle = vSpec;
  ctx.fill();

  // Sculpted hood crease lines
  ctx.strokeStyle = 'rgba(255,255,255,0.34)';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(-25, -116); ctx.quadraticCurveTo(-31, -82, -26, -54);
  ctx.moveTo(25, -116); ctx.quadraticCurveTo(31, -82, 26, -54);
  ctx.stroke();

  // Outer body hairline rim
  bodyPath();
  ctx.strokeStyle = 'rgba(255,255,255,0.28)';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.restore();

  // 5. Dark Tinted Teardrop Panoramic Glass Canopy
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, -64);
  ctx.bezierCurveTo(28, -64, 40, -48, 38, -22);
  ctx.bezierCurveTo(37, 14, 34, 58, 25, 86);
  ctx.bezierCurveTo(18, 97, -18, 97, -25, 86);
  ctx.bezierCurveTo(-34, 58, -37, 14, -38, -22);
  ctx.bezierCurveTo(-40, -48, -28, -64, 0, -64);
  ctx.closePath();

  const glassG = ctx.createLinearGradient(-34, -60, 34, 90);
  glassG.addColorStop(0, '#10151d');
  glassG.addColorStop(0.32, '#2a3340');
  glassG.addColorStop(0.55, '#0b0e14');
  glassG.addColorStop(0.82, '#1f2732');
  glassG.addColorStop(1, '#090c11');
  ctx.fillStyle = glassG;
  ctx.fill();
  ctx.clip();

  // Subtle interior cockpit console + seats visible beneath smoked glass
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.beginPath();
  ctx.roundRect(-24, -14, 18, 34, 6);
  ctx.roundRect(6, -14, 18, 34, 6);
  ctx.fill();
  // Warm subtle driver seat glow
  const seatG = ctx.createRadialGradient(-15, 4, 2, -15, 4, 22);
  seatG.addColorStop(0, 'rgba(249,115,22,0.42)');
  seatG.addColorStop(1, 'rgba(249,115,22,0)');
  ctx.fillStyle = seatG;
  ctx.fillRect(-38, -24, 48, 56);

  // Curved glass roof specular streak
  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-22, -52);
  ctx.bezierCurveTo(-28, -14, -26, 36, -18, 76);
  ctx.stroke();
  ctx.restore();

  // Crisp bright metallic canopy frame
  ctx.strokeStyle = 'rgba(235,242,250,0.42)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(0, -64);
  ctx.bezierCurveTo(28, -64, 40, -48, 38, -22);
  ctx.bezierCurveTo(37, 14, 34, 58, 25, 86);
  ctx.bezierCurveTo(18, 97, -18, 97, -25, 86);
  ctx.bezierCurveTo(-34, 58, -37, 14, -38, -22);
  ctx.bezierCurveTo(-40, -48, -28, -64, 0, -64);
  ctx.stroke();

  // 6. Front Matrix LED Corner Blades
  ctx.save();
  ctx.strokeStyle = '#e0f4ff';
  ctx.lineWidth = 2.4;
  ctx.shadowColor = accent;
  ctx.shadowBlur = 10 * beam;
  ctx.beginPath();
  ctx.moveTo(-45, -104); ctx.quadraticCurveTo(-39, -114, -30, -118);
  ctx.moveTo(45, -104); ctx.quadraticCurveTo(39, -114, 30, -118);
  ctx.stroke();
  ctx.restore();

  // 7. Full-Width Glowing Crimson Rear LED Tail-Light Bar
  ctx.save();
  ctx.strokeStyle = trunkOpen ? '#ff6b7d' : '#f43f5e';
  ctx.lineWidth = trunkOpen ? 3.4 : 2.6;
  ctx.lineCap = 'round';
  ctx.shadowColor = '#f43f5e';
  ctx.shadowBlur = trunkOpen ? 18 : 11;
  ctx.beginPath();
  ctx.moveTo(-40, 113);
  ctx.quadraticCurveTo(0, 121, 40, 113);
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}

FORMA.createLoop(({ dt, elapsed }) => {
  const beam = FORMA.clamp(beamSpring.step(dt), 0.2, 1.6);
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(rect.width, 240), h = Math.max(rect.height, 500);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  ctx.fillStyle = '#030508';
  ctx.fillRect(0, 0, w, h);

  const cx = w * 0.5, cy = h * 0.48;
  const accent = FORMA.params.accent || '#38bdf8';
  const bMul = Number(FORMA.params.beam || 1);

  // Subtle floor atmospheric aura
  const aura = ctx.createRadialGradient(cx, cy, 18, cx, cy, w * 0.62);
  aura.addColorStop(0, 'rgba(56, 189, 248, 0.08)');
  aura.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = aura;
  ctx.fillRect(0, 0, w, h);

  // Expanding lock/flash acoustic rings
  for (let i = pulses.length - 1; i >= 0; i--) {
    pulses[i].r += dt * 130;
    pulses[i].a -= dt * 1.1;
    if (pulses[i].a <= 0) { pulses.splice(i, 1); continue; }
    ctx.strokeStyle = accent;
    ctx.globalAlpha = pulses[i].a;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(cx, cy, pulses[i].r * 0.62, pulses[i].r * 1.12, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  drawTopDownGT(ctx, cx, cy, Math.min(w / 245, h / 540) * 0.96, elapsed, beam, accent, bMul, trunkOpen);
});
`,
      },
      // 02 Cabin Climate
      {
        index: '02',
        titleZh: '全景空调',
        titleEn: 'Cabin Climate',
        subtitleZh: '特写全景座舱气流流线与座椅加热控制',
        subtitleEn: 'Macro panoramic cabin airflow streamlines & seat heater toggles',
        html: `
<div class="ev-screen e2-wrap">
  <canvas id="airCanvas"></canvas>
  <header class="e2-head">
    <button id="tDown" class="e2-step tactile" aria-label="Decrease temp">−</button>
    <div class="e2-temp tabular"><span id="tVal">20.5</span>°</div>
    <button id="tUp" class="e2-step tactile" aria-label="Increase temp">+</button>
  </header>
  <div class="e2-seats">
    <button id="seatL" class="seat-btn tactile active" aria-label="Driver seat heat">
      <svg viewBox="0 0 24 24"><path d="M8 14c-1-1.5-1-3.2 0-4.8M12 14c-1-1.5-1-3.2 0-4.8M16 14c-1-1.5-1-3.2 0-4.8M6 17h12"/></svg>
    </button>
    <button id="seatR" class="seat-btn tactile" aria-label="Passenger seat heat">
      <svg viewBox="0 0 24 24"><path d="M8 14c-1-1.5-1-3.2 0-4.8M12 14c-1-1.5-1-3.2 0-4.8M16 14c-1-1.5-1-3.2 0-4.8M6 17h12"/></svg>
    </button>
  </div>
  ${buildVektorDock(1)}
</div>`,
        css: `
${VEKTOR_THEME_CSS}
#airCanvas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 0; }
.e2-head {
  position: relative; z-index: 4;
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 2px; flex-shrink: 0;
}
.e2-step {
  width: 28px; height: 28px; border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(16, 20, 28, 0.72); color: #e2eaf4;
  font-size: 14px; font-weight: 400; line-height: 1;
  display: inline-flex; align-items: center; justify-content: center;
}
.e2-temp { font-size: 30px; font-weight: 300; letter-spacing: -0.04em; line-height: 1; }
.e2-seats {
  position: relative; z-index: 4; flex: 1;
  display: flex; align-items: center; justify-content: center; gap: 38px;
  padding-top: 26px;
}
.seat-btn {
  width: 38px; height: 38px; border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(16, 22, 30, 0.72); color: rgba(255, 255, 255, 0.55);
  display: inline-flex; align-items: center; justify-content: center;
  backdrop-filter: blur(8px);
}
.seat-btn svg {
  width: 16px; height: 16px; stroke: currentColor; fill: none;
  stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round;
}
.seat-btn.active {
  background: rgba(234, 88, 12, 0.24);
  border-color: rgba(249, 115, 22, 0.78);
  color: #fb923c;
  box-shadow: 0 0 20px rgba(249, 115, 22, 0.42);
}
`,
        js: `
const canvas = document.getElementById('airCanvas');
const ctx = canvas.getContext('2d');
const tVal = document.getElementById('tVal');
const seatL = document.getElementById('seatL');
const seatR = document.getElementById('seatR');

const tempS = new FORMA.Spring(20.5, { stiffness: 200, damping: 22 });
const idle = FORMA.createIdleController(stage, 4200);

document.getElementById('tDown').addEventListener('click', () => { idle.markInput(); tempS.set(Math.max(16, tempS.target - 0.5)); });
document.getElementById('tUp').addEventListener('click', () => { idle.markInput(); tempS.set(Math.min(28, tempS.target + 0.5)); });
seatL.addEventListener('click', () => { idle.markInput(); seatL.classList.toggle('active'); });
seatR.addEventListener('click', () => { idle.markInput(); seatR.classList.toggle('active'); });

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle) {
    tempS.set(20.5 + Math.sin(elapsed * 0.55) * 1.0);
  }
  const t = tempS.step(dt);
  tVal.textContent = (Math.round(t * 2) / 2).toFixed(1);

  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(rect.width, 240), h = Math.max(rect.height, 500);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  ctx.fillStyle = '#030508';
  ctx.fillRect(0, 0, w, h);

  const cx = w * 0.5, cy = h * 0.53;
  const accent = FORMA.params.accent || '#38bdf8';
  const warm = t >= 23.0;
  const flowCol = warm ? '#fb923c' : accent;

  // 1. Macro Close-Up Top-Down Liquid-Silver GT Body & Roof
  ctx.save();
  ctx.translate(cx, cy);
  const s = (w / 128);
  ctx.scale(s, s);

  // Side mirrors peeking at upper flanks
  ctx.fillStyle = '#8b95a3';
  ctx.beginPath();
  ctx.ellipse(-60, -48, 12, 4.5, -0.2, 0, Math.PI * 2);
  ctx.ellipse(60, -48, 12, 4.5, 0.2, 0, Math.PI * 2);
  ctx.fill();

  // Wide metallic body
  ctx.beginPath();
  ctx.moveTo(0, -124);
  ctx.bezierCurveTo(32, -124, 52, -110, 56, -82);
  ctx.bezierCurveTo(60, -56, 56, -24, 54, 4);
  ctx.bezierCurveTo(53, 32, 60, 62, 58, 88);
  ctx.bezierCurveTo(56, 114, 38, 124, 0, 124);
  ctx.bezierCurveTo(-38, 124, -56, 114, -58, 88);
  ctx.bezierCurveTo(-60, 62, -53, 32, -54, 4);
  ctx.bezierCurveTo(-56, -24, -60, -56, -56, -82);
  ctx.bezierCurveTo(-52, -110, -32, -124, 0, -124);
  ctx.closePath();

  const bodyG = ctx.createLinearGradient(-60, 0, 60, 0);
  bodyG.addColorStop(0, '#2c323c');
  bodyG.addColorStop(0.12, '#a7b0bd');
  bodyG.addColorStop(0.24, '#dce2ea');
  bodyG.addColorStop(0.5, '#68717e');
  bodyG.addColorStop(0.76, '#d6dde6');
  bodyG.addColorStop(0.9, '#939caa');
  bodyG.addColorStop(1, '#272d36');
  ctx.fillStyle = bodyG;
  ctx.fill();

  // Wide panoramic dark smoked glass canopy
  ctx.beginPath();
  ctx.moveTo(0, -76);
  ctx.bezierCurveTo(34, -76, 46, -56, 44, -22);
  ctx.bezierCurveTo(43, 18, 38, 66, 28, 92);
  ctx.bezierCurveTo(20, 102, -20, 102, -28, 92);
  ctx.bezierCurveTo(-38, 66, -43, 18, -44, -22);
  ctx.bezierCurveTo(-46, -56, -34, -76, 0, -76);
  ctx.closePath();
  const canopyG = ctx.createLinearGradient(0, -76, 0, 100);
  canopyG.addColorStop(0, '#0a0e14');
  canopyG.addColorStop(0.4, '#18202c');
  canopyG.addColorStop(1, '#070a0f');
  ctx.fillStyle = canopyG;
  ctx.fill();
  ctx.strokeStyle = 'rgba(235,243,252,0.34)';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Subtle interior front seats outline
  ctx.fillStyle = 'rgba(255,255,255,0.045)';
  ctx.beginPath();
  ctx.roundRect(-30, -8, 22, 42, 7);
  ctx.roundRect(8, -8, 22, 42, 7);
  ctx.fill();
  ctx.restore();

  // Top & bottom obsidian vignette masks so macro car emerges cleanly beneath the temp header
  ctx.fillStyle = '#030508';
  ctx.fillRect(0, 0, w, 78);
  const topMask = ctx.createLinearGradient(0, 76, 0, h * 0.25);
  topMask.addColorStop(0, '#030508');
  topMask.addColorStop(1, 'rgba(3,5,8,0)');
  ctx.fillStyle = topMask;
  ctx.fillRect(0, 76, w, h * 0.22);

  const botMask = ctx.createLinearGradient(0, h * 0.72, 0, h * 0.89);
  botMask.addColorStop(0, 'rgba(3,5,8,0)');
  botMask.addColorStop(1, '#030508');
  ctx.fillStyle = botMask;
  ctx.fillRect(0, h * 0.70, w, h * 0.30);

  // 2. Silky Luminous Vertical Cabin Airflow Streamlines
  const lanes = [-42, -28, -14, 0, 14, 28, 42];
  const bMul = Number(FORMA.params.beam || 1);
  lanes.forEach((dx, i) => {
    const startY = h * 0.24;
    const endY = h * 0.79;
    const sway = Math.sin(elapsed * 1.4 + i * 0.85) * 3.0;

    const railG = ctx.createLinearGradient(0, startY, 0, endY);
    railG.addColorStop(0, flowCol + '00');
    railG.addColorStop(0.22, flowCol + '48');
    railG.addColorStop(0.78, flowCol + '48');
    railG.addColorStop(1, flowCol + '00');
    ctx.strokeStyle = railG;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(cx + dx * 0.72, startY);
    ctx.bezierCurveTo(cx + dx + sway, h * 0.43, cx + dx - sway, h * 0.61, cx + dx * 0.88, endY);
    ctx.stroke();

    // Long silky laminar light ribbons traveling smoothly down the cabin
    const streakG = ctx.createLinearGradient(0, startY, 0, endY);
    streakG.addColorStop(0, 'rgba(224,244,255,0)');
    streakG.addColorStop(0.2, warm ? 'rgba(254,215,170,0.92)' : 'rgba(224,244,255,0.92)');
    streakG.addColorStop(0.8, warm ? 'rgba(254,215,170,0.85)' : 'rgba(224,244,255,0.85)');
    streakG.addColorStop(1, 'rgba(224,244,255,0)');

    ctx.save();
    ctx.strokeStyle = streakG;
    ctx.lineWidth = 1.65;
    ctx.lineCap = 'round';
    ctx.shadowColor = flowCol;
    ctx.shadowBlur = 9 * bMul;
    ctx.setLineDash([56, 48]);
    ctx.lineDashOffset = -elapsed * (64 + (i % 3) * 11) - i * 27;
    ctx.beginPath();
    ctx.moveTo(cx + dx * 0.72, startY);
    ctx.bezierCurveTo(cx + dx + sway, h * 0.43, cx + dx - sway, h * 0.61, cx + dx * 0.88, endY);
    ctx.stroke();
    ctx.restore();
  });

  // 3. Right-edge minimalist vertical climate tick ruler
  const rx = w - 12;
  const rTop = h * 0.34, rBot = h * 0.72;
  const norm = FORMA.clamp((t - 16) / 12, 0, 1);
  const activeY = FORMA.lerp(rBot, rTop, norm);
  for (let i = 0; i <= 18; i++) {
    const ty = rTop + (i / 18) * (rBot - rTop);
    const near = Math.abs(ty - activeY) < 6;
    ctx.strokeStyle = near ? flowCol : 'rgba(255,255,255,0.16)';
    ctx.lineWidth = near ? 2 : 1;
    ctx.beginPath();
    ctx.moveTo(rx - (near ? 8 : 4), ty);
    ctx.lineTo(rx, ty);
    ctx.stroke();
  }
});
`,
      },
      // 03 800V Charge
      {
        index: '03',
        titleZh: '800V 超充',
        titleEn: '800V Charge',
        subtitleZh: '侧视液态银轿跑、分段电芯与可调充电上限',
        subtitleEn: 'Side-profile GT coupe, 800V segmented battery bar & draggable cap',
        html: `
<div class="ev-screen e3-wrap">
  <header class="e3-head">
    <div class="e3-soc tabular"><span id="socNum">82</span><small>%</small></div>
    <div class="e3-right">
      <div class="e3-km tabular" id="kmTxt">486 km</div>
      <div class="e3-eta tabular" id="etaTxt">18 min</div>
    </div>
  </header>
  <div class="e3-stage" id="chgStage">
    <canvas id="chgCanvas"></canvas>
  </div>
  <button id="chgPill" class="e3-pill tactile">
    <svg viewBox="0 0 24 24"><path d="M13 2L5 14h6l-1 8 9-12h-6l0-8z"/></svg>
    <span class="tabular" id="kwTxt">248 kW · Charging</span>
  </button>
  ${buildVektorDock(2)}
</div>`,
        css: `
${VEKTOR_THEME_CSS}
.e3-head {
  display: flex; align-items: flex-start; justify-content: space-between;
  flex-shrink: 0;
}
.e3-soc { font-size: 34px; font-weight: 300; letter-spacing: -0.045em; line-height: 0.95; }
.e3-soc small { font-size: 13px; color: var(--app-muted); margin-left: 2px; font-weight: 400; }
.e3-right { text-align: right; padding-top: 3px; }
.e3-km { font-size: 11.5px; font-weight: 500; }
.e3-eta { font-size: 9.5px; color: var(--ev-blue); margin-top: 2px; font-weight: 500; }
.e3-stage {
  position: relative; flex: 1; min-height: 280px;
  margin: 0 -16px; cursor: ew-resize; touch-action: none;
}
#chgCanvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.e3-pill {
  margin: 0 auto 22px; padding: 10px 22px; border-radius: 999px;
  border: 1px solid rgba(56, 189, 248, 0.30);
  background: rgba(10, 26, 40, 0.62); color: #e6f4fc;
  display: inline-flex; align-items: center; gap: 7px;
  font-size: 10.5px; font-weight: 500; flex-shrink: 0;
  box-shadow: 0 0 24px rgba(56, 189, 248, 0.14);
}
.e3-pill svg { width: 10px; height: 10px; fill: var(--ev-blue); stroke: none; }
`,
        js: `
const canvas = document.getElementById('chgCanvas');
const ctx = canvas.getContext('2d');
const chgStage = document.getElementById('chgStage');
const chgPill = document.getElementById('chgPill');
const kwTxt = document.getElementById('kwTxt');
const socNum = document.getElementById('socNum');
const kmTxt = document.getElementById('kmTxt');
const etaTxt = document.getElementById('etaTxt');

let charging = true;
const capS = new FORMA.Spring(0.90, { stiffness: 180, damping: 22 });
let draggingCap = false;

chgPill.addEventListener('click', () => {
  charging = !charging;
  kwTxt.textContent = charging ? '248 kW · Charging' : '0 kW · Paused';
});

function setCapFromPointer(e) {
  const r = chgStage.getBoundingClientRect();
  const pad = 22;
  const ratio = FORMA.clamp((e.clientX - r.left - pad) / Math.max(r.width - pad * 2, 1), 0.70, 1.0);
  capS.set(Math.round(ratio * 20) / 20);
}
chgStage.addEventListener('pointerdown', (e) => { draggingCap = true; chgStage.setPointerCapture(e.pointerId); setCapFromPointer(e); });
chgStage.addEventListener('pointermove', (e) => { if (draggingCap) setCapFromPointer(e); });
chgStage.addEventListener('pointerup', () => { draggingCap = false; });

function drawWheel(ctx, x, y, r, rot) {
  ctx.save();
  ctx.translate(x, y);
  // Tire
  ctx.fillStyle = '#0c0e12';
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.14)'; ctx.lineWidth = 1; ctx.stroke();
  // Alloy rim outer ring
  ctx.fillStyle = '#1b2029';
  ctx.beginPath(); ctx.arc(0, 0, r * 0.72, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#9aa5b4'; ctx.lineWidth = 1.4; ctx.stroke();
  // 10 crisp alloy spokes
  ctx.strokeStyle = '#c5ceda'; ctx.lineWidth = 1.1;
  for (let i = 0; i < 10; i++) {
    const a = rot + (i / 10) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r * 0.18, Math.sin(a) * r * 0.18);
    ctx.lineTo(Math.cos(a) * r * 0.70, Math.sin(a) * r * 0.70);
    ctx.stroke();
  }
  // Center hub
  ctx.fillStyle = '#dce3ec';
  ctx.beginPath(); ctx.arc(0, 0, r * 0.16, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawSideGT(ctx, cx, baseY, w, accent, elapsed) {
  const carW = w * 0.86;
  const x0 = cx - carW * 0.5;
  const wheelR = carW * 0.088;
  const rearWX = x0 + carW * 0.21;
  const frontWX = x0 + carW * 0.81;
  const wheelY = baseY - wheelR;

  // Floor shadow & subtle electric underbody glow
  const ug = ctx.createRadialGradient(cx, baseY + 6, 12, cx, baseY + 12, carW * 0.55);
  ug.addColorStop(0, accent + '36');
  ug.addColorStop(0.6, accent + '0c');
  ug.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = ug;
  ctx.beginPath();
  ctx.ellipse(cx, baseY + 12, carW * 0.56, 26, 0, 0, Math.PI * 2);
  ctx.fill();

  // Sleek side-profile GT Fastback body silhouette (facing right)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x0 + carW * 0.02, wheelY - 4);
  // Rear bumper & crisp fastback deck
  ctx.lineTo(x0 + carW * 0.01, wheelY - 22);
  ctx.quadraticCurveTo(x0 + carW * 0.04, wheelY - 30, x0 + carW * 0.14, wheelY - 33);
  // Sweeping coupe roofline
  ctx.bezierCurveTo(x0 + carW * 0.30, wheelY - 50, x0 + carW * 0.48, wheelY - 52, x0 + carW * 0.65, wheelY - 34);
  // Low aerodynamic sloping hood
  ctx.bezierCurveTo(x0 + carW * 0.78, wheelY - 32, x0 + carW * 0.94, wheelY - 26, x0 + carW * 0.99, wheelY - 12);
  // Front splitter & lower rocker line
  ctx.quadraticCurveTo(x0 + carW * 0.98, wheelY + 2, x0 + carW * 0.91, wheelY + 3);
  ctx.lineTo(x0 + carW * 0.08, wheelY + 3);
  ctx.closePath();

  const paintG = ctx.createLinearGradient(0, wheelY - 52, 0, wheelY + 4);
  paintG.addColorStop(0, '#eef3f8');
  paintG.addColorStop(0.32, '#c8d0dc');
  paintG.addColorStop(0.52, '#6c7583');
  paintG.addColorStop(0.66, '#b8c2cf');
  paintG.addColorStop(0.86, '#39404c');
  paintG.addColorStop(1, '#1a1f27');
  ctx.fillStyle = paintG;
  ctx.fill();

  // Crisp bright shoulder crease highlight
  ctx.strokeStyle = 'rgba(255,255,255,0.58)';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(x0 + carW * 0.05, wheelY - 24);
  ctx.bezierCurveTo(x0 + carW * 0.36, wheelY - 28, x0 + carW * 0.72, wheelY - 24, x0 + carW * 0.94, wheelY - 16);
  ctx.stroke();
  ctx.restore();

  // Dark tinted greenhouse side windows
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x0 + carW * 0.21, wheelY - 30);
  ctx.bezierCurveTo(x0 + carW * 0.34, wheelY - 45, x0 + carW * 0.49, wheelY - 46, x0 + carW * 0.62, wheelY - 31);
  ctx.closePath();
  ctx.fillStyle = '#0c1018';
  ctx.fill();
  ctx.strokeStyle = 'rgba(220,230,242,0.45)';
  ctx.lineWidth = 0.9;
  ctx.stroke();
  // B-pillar
  ctx.strokeStyle = '#141922';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x0 + carW * 0.43, wheelY - 44);
  ctx.lineTo(x0 + carW * 0.41, wheelY - 30);
  ctx.stroke();
  ctx.restore();

  // Rear crimson LED tail lamp & front ice-blue matrix headlamp
  ctx.save();
  ctx.strokeStyle = '#f43f5e';
  ctx.lineWidth = 2.6;
  ctx.shadowColor = '#f43f5e';
  ctx.shadowBlur = 10;
  ctx.beginPath();
  ctx.moveTo(x0 + carW * 0.015, wheelY - 23);
  ctx.lineTo(x0 + carW * 0.07, wheelY - 23);
  ctx.stroke();

  ctx.strokeStyle = '#e0f4ff';
  ctx.lineWidth = 2.2;
  ctx.shadowColor = accent;
  ctx.shadowBlur = 12;
  ctx.beginPath();
  ctx.moveTo(x0 + carW * 0.91, wheelY - 19);
  ctx.lineTo(x0 + carW * 0.98, wheelY - 15);
  ctx.stroke();
  ctx.restore();

  // Wheel arches + alloy wheels
  ctx.fillStyle = '#040609';
  ctx.beginPath();
  ctx.arc(rearWX, wheelY + 1, wheelR + 3, 0, Math.PI * 2);
  ctx.arc(frontWX, wheelY + 1, wheelR + 3, 0, Math.PI * 2);
  ctx.fill();
  drawWheel(ctx, rearWX, wheelY + 1, wheelR, 0.2);
  drawWheel(ctx, frontWX, wheelY + 1, wheelR, 0.4);

  return { portX: x0 + carW * 0.69, portY: wheelY - 18 };
}

FORMA.createLoop(({ dt, elapsed }) => {
  const cap = FORMA.clamp(capS.step(dt), 0.70, 1.0);
  const soc = 0.82;
  socNum.textContent = '82';
  const kwLive = charging ? Math.round(248 + Math.sin(elapsed * 2.1) * 3) : 0;
  if (charging) kwTxt.textContent = kwLive + ' kW · Charging';
  const capPct = Math.round(cap * 100);
  const capKm = Math.round(capPct * 5.93);
  etaTxt.textContent = Math.max(4, Math.round((capPct - 82) * 2.2)) + ' min';

  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(rect.width, 240), h = Math.max(rect.height, 260);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const cx = w * 0.5;
  const accent = FORMA.params.accent || '#38bdf8';
  const bMul = Number(FORMA.params.beam || 1);
  const carBaseY = h * 0.50;

  // 1. Draw side-profile GT coupe
  const port = drawSideGT(ctx, cx, carBaseY, w, accent, elapsed);

  // 2. Horizontal 800V Segmented Battery Bar
  const padX = 20;
  const barW = w - padX * 2;
  const barY = h * 0.64;
  const barH = 11;
  const segs = 16;
  const gap = 2.4;
  const segW = (barW - gap * (segs - 1)) / segs;
  const litSegs = Math.round(soc * segs);

  // Soft glow beneath battery bar
  const barGlow = ctx.createRadialGradient(cx, barY + barH / 2, 10, cx, barY + 10, barW * 0.55);
  barGlow.addColorStop(0, accent + '30');
  barGlow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = barGlow;
  ctx.fillRect(0, barY - 18, w, 64);

  for (let i = 0; i < segs; i++) {
    const sx = padX + i * (segW + gap);
    const isLit = i < litSegs;
    const isHead = i === litSegs - 1;
    ctx.save();
    if (isLit) {
      const frac = i / Math.max(litSegs - 1, 1);
      ctx.fillStyle = isHead
        ? '#e0f4ff'
        : frac < 0.55 ? '#2b6cb0' : '#38bdf8';
      ctx.shadowColor = accent;
      ctx.shadowBlur = (isHead ? 14 : 6) * bMul;
      if (charging) {
        const wave = 0.8 + Math.sin(elapsed * 4.5 - i * 0.45) * 0.2;
        ctx.globalAlpha = isHead ? 1 : wave;
      }
    } else {
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
    }
    ctx.beginPath();
    ctx.roundRect(sx, barY, segW, barH, 2.8);
    ctx.fill();
    ctx.restore();
  }

  // 3. Glowing charge-port energy line arcing from fender port into battery head
  if (charging) {
    const headX = padX + (litSegs - 0.5) * (segW + gap);
    ctx.save();
    ctx.strokeStyle = accent + '78';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(port.portX, port.portY);
    ctx.quadraticCurveTo(port.portX - 8, (port.portY + barY) * 0.52, headX, barY);
    ctx.stroke();

    // Animated energy spark bead along the arc
    const tBead = (elapsed * 0.9) % 1;
    const bx = (1 - tBead) * (1 - tBead) * port.portX + 2 * (1 - tBead) * tBead * (port.portX - 8) + tBead * tBead * headX;
    const by = (1 - tBead) * (1 - tBead) * port.portY + 2 * (1 - tBead) * tBead * ((port.portY + barY) * 0.52) + tBead * tBead * barY;
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = accent;
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.arc(bx, by, 2.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 4. Vertical Charge Limit Cap Marker (pill above + hairline + km below)
  const capX = padX + cap * barW;
  ctx.strokeStyle = 'rgba(255,255,255,0.28)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(capX, 28);
  ctx.lineTo(capX, barY + barH + 14);
  ctx.stroke();

  // Cap pill badge above
  const pillW = 36, pillH = 18;
  const pillX = FORMA.clamp(capX - pillW / 2, 12, w - pillW - 12);
  ctx.fillStyle = 'rgba(18, 22, 30, 0.92)';
  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(pillX, 12, pillW, pillH, 9);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#f4f7fb';
  ctx.font = '600 8.5px -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(capPct + '%', pillX + pillW / 2, 24);

  // Target km label below bar
  ctx.fillStyle = '#768499';
  ctx.font = '500 8.5px -apple-system, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(capKm + ' km', Math.min(w - 14, capX + 12), barY + barH + 26);
});
`,
      },
      // 04 Digital Key
      {
        index: '04',
        titleZh: '钛金车钥匙',
        titleEn: 'Digital Key',
        subtitleZh: '3D 雕塑钛金黑曜石车钥匙与 UWB 雷达环',
        subtitleEn: '3D sculpted brushed-titanium UWB smart key fob & proximity radar',
        html: `
<div class="ev-screen e4-wrap">
  <header class="e4-head">
    <span class="e4-dot" id="keyDot"></span>
    <span id="keyState">Locked</span>
  </header>
  <div class="e4-stage" id="keyStage">
    <canvas id="keyCanvas"></canvas>
  </div>
  <div class="e4-actions">
    <div class="e4-act">
      <button id="btnFrunk" class="e-cir tactile" aria-label="Open Frunk">
        <svg viewBox="0 0 24 24"><path d="M4 15h15l-2-5-5-2-2 3H5z"/><path d="M8 8L6 5"/></svg>
      </button>
      <span>Frunk</span>
    </div>
    <div class="e4-act">
      <button id="btnRear" class="e-cir tactile" aria-label="Open Trunk">
        <svg viewBox="0 0 24 24"><path d="M4 15h14l2-5-5-2-2 3H5z"/><path d="M16 8l2-3"/></svg>
      </button>
      <span>Trunk</span>
    </div>
  </div>
  ${buildVektorDock(3)}
</div>`,
        css: `
${VEKTOR_THEME_CSS}
.e4-head {
  display: flex; align-items: center; justify-content: center; gap: 6px;
  font-size: 12px; font-weight: 500; color: #dbe4f0;
  margin-top: 2px; flex-shrink: 0;
}
.e4-dot {
  width: 4.5px; height: 4.5px; border-radius: 50%;
  background: #6c7788; transition: background-color 200ms ease, box-shadow 200ms ease;
}
.e4-dot.unlocked { background: var(--ev-blue); box-shadow: 0 0 8px var(--ev-blue); }
.e4-stage {
  position: relative; flex: 1; min-height: 290px;
  margin: 0 -16px; cursor: pointer; touch-action: none;
}
#keyCanvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.e4-actions {
  display: flex; align-items: center; justify-content: center; gap: 28px;
  margin-bottom: 22px; flex-shrink: 0;
}
.e4-act { display: flex; flex-direction: column; align-items: center; gap: 6px; }
.e4-act span { font-size: 8.5px; color: var(--app-muted); font-weight: 500; }
.e-cir {
  width: 34px; height: 34px; border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.11);
  background: rgba(20, 24, 31, 0.86); color: #dce5f0;
  display: inline-flex; align-items: center; justify-content: center;
}
.e-cir svg {
  width: 13.5px; height: 13.5px; stroke: currentColor; fill: none;
  stroke-width: 1.65; stroke-linecap: round; stroke-linejoin: round;
}
.e-cir.active { border-color: rgba(56, 189, 248, 0.55); color: var(--ev-blue); }
`,
        js: `
const keyStage = document.getElementById('keyStage');
const canvas = document.getElementById('keyCanvas');
const ctx = canvas.getContext('2d');
const keyDot = document.getElementById('keyDot');
const keyState = document.getElementById('keyState');
const btnFrunk = document.getElementById('btnFrunk');
const btnRear = document.getElementById('btnRear');

let unlocked = false;
const tiltX = new FORMA.Spring(0.18, { stiffness: 150, damping: 18 });
const tiltY = new FORMA.Spring(0, { stiffness: 150, damping: 18 });
const idle = FORMA.createIdleController(keyStage, 2600);
const pings = [];

keyStage.addEventListener('pointermove', (e) => {
  const r = keyStage.getBoundingClientRect();
  const nx = ((e.clientX - r.left) / Math.max(r.width, 1) - 0.5) * 2;
  const ny = ((e.clientY - r.top) / Math.max(r.height, 1) - 0.5) * 2;
  tiltX.set(nx * 0.55);
  tiltY.set(ny * 0.45);
});
keyStage.addEventListener('pointerleave', () => { tiltX.set(0.18); tiltY.set(0); });
keyStage.addEventListener('click', () => {
  unlocked = !unlocked;
  keyDot.classList.toggle('unlocked', unlocked);
  keyState.textContent = unlocked ? 'Unlocked' : 'Locked';
  pings.push({ r: 34, a: 0.95 });
});
btnFrunk.addEventListener('click', () => { btnFrunk.classList.toggle('active'); pings.push({ r: 30, a: 0.8 }); });
btnRear.addEventListener('click', () => { btnRear.classList.toggle('active'); pings.push({ r: 30, a: 0.8 }); });

function fobPath(ctx, w, h) {
  ctx.beginPath();
  ctx.moveTo(0, -h * 0.5);
  ctx.bezierCurveTo(w * 0.42, -h * 0.5, w * 0.54, -h * 0.36, w * 0.50, -h * 0.14);
  ctx.bezierCurveTo(w * 0.44, h * 0.06, w * 0.48, h * 0.28, w * 0.41, h * 0.42);
  ctx.bezierCurveTo(w * 0.33, h * 0.52, -w * 0.33, h * 0.52, -w * 0.41, h * 0.42);
  ctx.bezierCurveTo(-w * 0.48, h * 0.28, -w * 0.44, h * 0.06, -w * 0.50, -h * 0.14);
  ctx.bezierCurveTo(-w * 0.54, -h * 0.36, -w * 0.42, -h * 0.5, 0, -h * 0.5);
  ctx.closePath();
}

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle) {
    tiltX.set(0.18 + Math.sin(elapsed * 0.8) * 0.22);
    tiltY.set(Math.cos(elapsed * 0.6) * 0.14);
  }
  const tx = tiltX.step(dt), ty = tiltY.step(dt);

  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(rect.width, 220), h = Math.max(rect.height, 260);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const cx = w * 0.5, cy = h * 0.49;
  const accent = FORMA.params.accent || '#38bdf8';
  const bMul = Number(FORMA.params.beam || 1);

  // Subtle concentric UWB halo circles
  ctx.strokeStyle = 'rgba(255,255,255,0.035)';
  ctx.lineWidth = 1;
  [82, 114].forEach((rad) => {
    ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.stroke();
  });

  // Tilted 3D elliptical dotted UWB radar orbit
  ctx.save();
  ctx.translate(cx, cy + 4);
  ctx.rotate(-0.34);
  const dots = 64;
  const orbR = 96;
  for (let i = 0; i < dots; i++) {
    const a = (i / dots) * Math.PI * 2 + elapsed * 0.35;
    const x = Math.cos(a) * orbR;
    const y = Math.sin(a) * orbR * 0.34;
    const depth = (Math.sin(a) + 1) * 0.5;
    ctx.fillStyle = i % 16 === 0 ? accent : 'rgba(180,210,235,' + (0.12 + depth * 0.35).toFixed(2) + ')';
    ctx.beginPath();
    ctx.arc(x, y, i % 16 === 0 ? 1.8 : 0.95, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Interactive UWB ping pulses
  for (let i = pings.length - 1; i >= 0; i--) {
    pings[i].r += dt * 115;
    pings[i].a -= dt * 1.1;
    if (pings[i].a <= 0) { pings.splice(i, 1); continue; }
    ctx.strokeStyle = accent;
    ctx.globalAlpha = pings[i].a;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, pings[i].r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  // 3D Sculpted Brushed-Titanium & Obsidian-Glass Smart Key Fob
  const fw = 76, fh = 178;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(0.11 + tx * 0.14);

  // Side extruded titanium thickness shadow (creates authentic 3D depth)
  ctx.save();
  ctx.translate(6 + tx * 8, 5 + ty * 6);
  fobPath(ctx, fw + 4, fh + 2);
  const sideG = ctx.createLinearGradient(-fw * 0.5, -fh * 0.5, fw * 0.5, fh * 0.5);
  sideG.addColorStop(0, '#4f5256');
  sideG.addColorStop(0.35, '#9d9a92');
  sideG.addColorStop(0.65, '#3a3b3e');
  sideG.addColorStop(1, '#7c7972');
  ctx.fillStyle = sideG;
  ctx.fill();
  ctx.restore();

  // Outer machined brushed-titanium bevel chassis
  fobPath(ctx, fw, fh);
  const tiG = ctx.createLinearGradient(-fw * 0.6 + tx * 28, -fh * 0.4, fw * 0.6 + tx * 28, fh * 0.4);
  tiG.addColorStop(0, '#626366');
  tiG.addColorStop(0.22, '#e2dfd7');
  tiG.addColorStop(0.45, '#8a8985');
  tiG.addColorStop(0.72, '#d5d2ca');
  tiG.addColorStop(1, '#4c4d50');
  ctx.fillStyle = tiG;
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.42)';
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Flush glossy obsidian black glass inner faceplate
  ctx.save();
  fobPath(ctx, fw * 0.78, fh * 0.89);
  const obG = ctx.createLinearGradient(-fw * 0.4, -fh * 0.45, fw * 0.4, fh * 0.45);
  obG.addColorStop(0, '#141820');
  obG.addColorStop(0.32, '#07090d');
  obG.addColorStop(0.68, '#10151e');
  obG.addColorStop(1, '#040508');
  ctx.fillStyle = obG;
  ctx.fill();
  ctx.clip();

  // Moving diagonal studio glass reflection sheen
  const sheenX = -10 + tx * 42;
  const shG = ctx.createLinearGradient(sheenX - 24, -fh * 0.5, sheenX + 24, fh * 0.5);
  shG.addColorStop(0, 'rgba(255,255,255,0)');
  shG.addColorStop(0.45, 'rgba(255,255,255,0.14)');
  shG.addColorStop(0.55, 'rgba(255,255,255,0.03)');
  shG.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = shG;
  ctx.fillRect(-fw, -fh, fw * 2, fh * 2);
  ctx.restore();

  // Top luminous ice-blue LED status slit
  ctx.save();
  ctx.fillStyle = unlocked ? '#a5f3fc' : '#bae6fd';
  ctx.shadowColor = accent;
  ctx.shadowBlur = (unlocked ? 14 : 9) * bMul;
  ctx.beginPath();
  ctx.roundRect(-7, -fh * 0.34, 14, 2.6, 1.3);
  ctx.fill();
  ctx.restore();

  // Minimalist centered lock/unlock glyph on obsidian glass
  ctx.save();
  ctx.strokeStyle = unlocked ? accent : 'rgba(230,238,248,0.48)';
  ctx.lineWidth = 1.35;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.roundRect(-5.5, -1, 11, 8.5, 2);
  ctx.stroke();
  ctx.beginPath();
  if (unlocked) {
    ctx.arc(0, -1, 3.4, Math.PI, Math.PI * 1.78, false);
  } else {
    ctx.arc(0, -1, 3.4, Math.PI, 0, false);
  }
  ctx.stroke();
  ctx.restore();

  ctx.restore();
});
`,
      },
    ],
  },
];
