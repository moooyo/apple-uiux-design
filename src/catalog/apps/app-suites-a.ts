import type { AppSuiteItem } from '../../engine/types';

const COMMON_IOS_BASE = `
.ios-status {
  position: relative;
  z-index: 12;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 54px;
  padding: 14px 2px 0;
  flex-shrink: 0;
  color: var(--app-ink);
  user-select: none;
}
.ios-time {
  font-size: 14.5px;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1;
}
.ios-status-icons {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.ios-status-icons svg {
  display: block;
  fill: currentColor;
}
.ios-screen {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 0 22px 18px;
  overflow: hidden;
  background: var(--app-bg);
  color: var(--app-ink);
}
.ios-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
  flex-shrink: 0;
}
.ios-eyebrow {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--app-muted);
}
.ios-title {
  font-size: 24px;
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.12;
  margin-top: 2px;
}
.ios-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 11px;
  border-radius: 999px;
  font-size: 11.5px;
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
  gap: 12px;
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
  font-size: 10px;
  font-weight: 500;
  color: var(--app-muted);
  opacity: 0.72;
  background: transparent;
  border: none;
  padding: 0;
  cursor: pointer;
}
.ios-tab svg {
  width: 18px;
  height: 18px;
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
  width: 120px;
  height: 4px;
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

function buildIosStatusBar(): string {
  return `<div class="ios-status" aria-hidden="true">
  <span class="ios-time tabular">9:41</span>
  <span class="ios-status-icons">
    <svg width="17" height="11" viewBox="0 0 17 11"><rect x="0.5" y="7" width="2.6" height="3.5" rx="0.8"/><rect x="4.5" y="5" width="2.6" height="5.5" rx="0.8"/><rect x="8.5" y="2.8" width="2.6" height="7.7" rx="0.8"/><rect x="12.5" y="0.6" width="2.6" height="9.9" rx="0.8"/></svg>
    <svg width="15" height="11" viewBox="0 0 16 12"><path d="M8 9.2a1.35 1.35 0 1 1 0 2.7 1.35 1.35 0 0 1 0-2.7zm-3.5-2.1a5.4 5.4 0 0 1 7 0 .75.75 0 0 1-1.02 1.1 3.9 3.9 0 0 0-4.96 0 .75.75 0 1 1-1.02-1.1zm-2.8-2.6a9.3 9.3 0 0 1 12.6 0 .75.75 0 0 1-1.03 1.09 7.8 7.8 0 0 0-10.54 0 .75.75 0 1 1-1.03-1.09z"/></svg>
    <svg width="25" height="12" viewBox="0 0 25 12"><rect x="0.7" y="1" width="20.6" height="10" rx="3" fill="none" stroke="currentColor" stroke-width="1.15" opacity="0.4"/><rect x="2.6" y="2.8" width="16.8" height="6.4" rx="1.6"/><path d="M22.8 4.1c.85.22 1.4.96 1.4 1.9s-.55 1.68-1.4 1.9V4.1z" opacity="0.45"/></svg>
  </span>
</div>`;
}

const LUMEN_THEME_CSS = `
${COMMON_IOS_BASE}
:root, [data-theme="light"] {
  --app-bg: #f6f4ef;
  --app-surface: #ffffff;
  --app-surface-2: #eae7e0;
  --app-ink: #141414;
  --app-muted: #8a867e;
  --app-line: rgba(20, 20, 20, 0.06);
  --app-shadow: 0 8px 24px rgba(24, 20, 14, 0.055), 0 1px 4px rgba(24, 20, 14, 0.03);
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
  --app-shadow: 0 10px 28px rgba(0, 0, 0, 0.42);
  --pill-active-bg: #f5f2ec;
  --pill-active-fg: #121110;
}
.lumen-screen {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 0 22px 20px;
  overflow: hidden;
  background: var(--app-bg);
  color: var(--app-ink);
}
.lumen-dock {
  margin-top: auto;
  padding: 6px;
  border-radius: 999px;
  background: var(--app-surface);
  border: 1px solid var(--app-line);
  box-shadow: var(--app-shadow);
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 4px;
  flex-shrink: 0;
  position: relative;
  z-index: 5;
}
.lumen-tab {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 10px 4px;
  border: none;
  background: transparent;
  border-radius: 999px;
  font-size: 10.5px;
  font-weight: 500;
  color: var(--app-muted);
  cursor: pointer;
  transition: background-color 180ms ease, color 180ms ease, transform 140ms ease;
}
.lumen-tab:active { transform: scale(0.96); }
.lumen-tab svg {
  width: 18px;
  height: 18px;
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
  width: 50px;
  height: 28px;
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
  top: 3px;
  left: 3px;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
  transition: transform 220ms cubic-bezier(0.2, 0.9, 0.2, 1);
}
[data-theme="dark"] .lumen-toggle.on i {
  background: #141414;
}
.lumen-toggle.on i {
  transform: translateX(22px);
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
        `<button type="button" class="lumen-tab${i === activeIndex ? ' active' : ''}" aria-current="${i === activeIndex ? 'page' : 'false'}">${LUMEN_ICONS[i]}<span>${label}</span></button>`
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
  padding: 0 22px 20px;
  overflow: hidden;
  background: var(--app-bg);
  color: var(--app-ink);
}
.pulse-dock {
  margin-top: auto;
  padding: 6px;
  border-radius: 999px;
  background: var(--app-surface);
  border: 1px solid var(--app-line);
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 4px;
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
  gap: 4px;
  padding: 10px 4px 12px;
  border: none;
  background: transparent;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 500;
  color: var(--app-muted);
  cursor: pointer;
  transition: background-color 180ms ease, color 180ms ease, transform 140ms ease;
}
.pulse-tab:active { transform: scale(0.96); }
.pulse-tab svg {
  width: 18px;
  height: 18px;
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
  bottom: 4px;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--pulse-em);
  box-shadow: 0 0 8px var(--pulse-em);
}
.pulse-seg {
  padding: 4px;
  border-radius: 999px;
  background: var(--app-surface);
  border: 1px solid var(--app-line);
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 4px;
  flex-shrink: 0;
}
.pulse-seg-btn {
  padding: 10px 6px;
  border-radius: 999px;
  border: none;
  background: transparent;
  color: var(--app-muted);
  font-size: 13px;
  font-weight: 600;
  transition: background-color 160ms ease, color 160ms ease;
}
.pulse-seg-btn.active {
  background: var(--app-surface-2);
  color: var(--app-ink);
}
.em-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--pulse-em);
  box-shadow: 0 0 10px var(--pulse-em);
  display: inline-block;
  flex-shrink: 0;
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
        `<button type="button" class="pulse-tab${i === activeIndex ? ' active' : ''}" aria-current="${i === activeIndex ? 'page' : 'false'}">${PULSE_ICONS[i]}<span>${label}</span></button>`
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
  padding: 0 24px 22px;
  overflow: hidden;
  background: var(--app-bg);
  color: var(--app-ink);
}
.kohi-nav {
  margin-top: auto;
  padding-top: 10px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  flex-shrink: 0;
  position: relative;
  z-index: 5;
}
.kohi-tab {
  position: relative;
  text-align: center;
  padding: 4px 0 9px;
  border: none;
  background: transparent;
  font-size: 13px;
  font-weight: 500;
  color: var(--app-muted);
  letter-spacing: -0.01em;
  cursor: pointer;
  transition: color 160ms ease, transform 140ms ease;
}
.kohi-tab:active { transform: scale(0.96); }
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
  width: 22px;
  height: 2.5px;
  border-radius: 999px;
  background: var(--kohi-accent);
}
`;

function buildKohiNav(activeIndex: number): string {
  const labels = ['Brew', 'Beans', 'Taste', 'Cup'];
  return `<nav class="kohi-nav" aria-label="Kohi Navigation">${labels
    .map(
      (l, i) =>
        `<button type="button" class="kohi-tab${i === activeIndex ? ' active' : ''}" aria-current="${i === activeIndex ? 'page' : 'false'}">${l}</button>`
    )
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
  padding: 0 22px 22px;
  overflow: hidden;
  background: var(--app-bg);
  color: var(--app-ink);
}
.ev-dock {
  margin: auto auto 0;
  width: 78%;
  height: 54px;
  padding: 0 12px;
  border-radius: 999px;
  background: rgba(16, 20, 27, 0.9);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.6);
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
  border: none;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(244, 247, 251, 0.36);
  cursor: pointer;
  transition: color 160ms ease, transform 140ms ease;
}
.ev-tab:active { transform: scale(0.94); }
.ev-tab svg {
  width: 20px;
  height: 20px;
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
  bottom: 7px;
  left: 50%;
  transform: translateX(-50%);
  width: 16px;
  height: 2.4px;
  border-radius: 999px;
  background: var(--ev-blue);
  box-shadow: 0 0 10px var(--ev-blue);
}
`;

const VEKTOR_ICONS: [string, string, string, string] = [
  '<svg viewBox="0 0 24 24"><rect x="6" y="10.5" width="12" height="9.5" rx="2.5"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M4.5 9c2.2-1.8 4.8-1.8 7 0s4.8 1.8 7 0"/><path d="M4.5 15c2.2-1.8 4.8-1.8 7 0s4.8 1.8 7 0"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M13 2.5L5.5 13.5h5.8L10.5 21.5l8-11h-5.8l.3-8z"/></svg>',
  '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.2"/></svg>',
];

function buildVektorDock(activeIndex: number): string {
  const labels = ['Cockpit', 'Cabin', 'Charge', 'Key'];
  return `<nav class="ev-dock" aria-label="Vektor Navigation">${VEKTOR_ICONS.map(
    (ic, i) =>
      `<button type="button" class="ev-tab${i === activeIndex ? ' active' : ''}" aria-label="${labels[i]}" aria-current="${i === activeIndex ? 'page' : 'false'}">${ic}</button>`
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
  ${buildIosStatusBar()}
  <header class="s1-top">
    <div class="lumen-wordmark">lumen.</div>
    <button type="button" id="pwrBtn" class="pwr-circle tactile" aria-label="Toggle power">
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
      <div class="s1-pct tabular"><span id="briNum">96</span>%</div>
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
      <span class="kel-val tabular" id="kelVal">4400K</span>
    </div>
  </div>
  ${buildLumenDock(0)}
</div>`,
        css: `
${LUMEN_THEME_CSS}
.s1-wrap { padding-top: 0; }
#lampCanvas {
  position: absolute; inset: 0; width: 100%; height: 100%;
  pointer-events: none; z-index: 0;
}
.s1-top {
  position: relative; z-index: 4;
  display: flex; align-items: center; justify-content: space-between;
  margin-top: 8px;
  flex-shrink: 0;
}
.lumen-wordmark {
  font-size: 20px; font-weight: 700; letter-spacing: -0.04em;
  color: var(--app-ink);
}
.pwr-circle {
  width: 40px; height: 40px; border-radius: 50%; border: none;
  background: var(--pill-active-bg); color: var(--pill-active-fg);
  display: inline-flex; align-items: center; justify-content: center;
  box-shadow: 0 5px 14px rgba(0, 0, 0, 0.16);
}
.pwr-circle svg {
  width: 18px; height: 18px; stroke: currentColor; fill: none;
  stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
}
.pwr-circle.off {
  background: var(--app-surface-2); color: var(--app-muted);
  box-shadow: none;
}
.s1-spacer {
  position: relative; z-index: 3; flex: 1; min-height: 280px;
  cursor: ns-resize; touch-action: none;
}
.s1-controls {
  position: relative; z-index: 4;
  display: flex; flex-direction: column; gap: 14px;
  margin-bottom: 18px; flex-shrink: 0;
}
.s1-meta {
  display: flex; align-items: flex-end; justify-content: space-between;
  padding: 0 2px;
}
.s1-room { font-size: 22px; font-weight: 600; letter-spacing: -0.03em; line-height: 1.15; }
.s1-mood { font-size: 13px; color: var(--app-muted); margin-top: 3px; font-weight: 500; }
.s1-pct { font-size: 34px; font-weight: 600; letter-spacing: -0.035em; line-height: 1; }
.bri-pill {
  position: relative; height: 48px; border-radius: 999px;
  background: rgba(20, 20, 20, 0.08);
  overflow: hidden; touch-action: none;
}
[data-theme="dark"] .bri-pill { background: rgba(255, 255, 255, 0.1); }
.bri-fill {
  position: absolute; left: 0; top: 0; bottom: 0; min-width: 48px;
  border-radius: 999px; background: var(--pill-active-bg);
  color: var(--pill-active-fg);
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 14px 0 15px; pointer-events: none;
}
.bri-sun {
  width: 18px; height: 18px; stroke: currentColor; fill: none;
  stroke-width: 1.85; stroke-linecap: round; opacity: 0.92;
}
.bri-bar {
  width: 2.5px; height: 18px; border-radius: 999px;
  background: currentColor; opacity: 0.55;
}
.kel-row { display: flex; align-items: center; gap: 12px; }
.kel-pill {
  position: relative; flex: 1; height: 28px; border-radius: 999px;
  background: linear-gradient(90deg, #f39c44 0%, #f9cf92 36%, #f4efe8 66%, #cbe1f7 100%);
  box-shadow: inset 0 0 0 1px rgba(20, 20, 20, 0.07);
  touch-action: none;
}
.kel-thumb {
  position: absolute; top: 50%; width: 24px; height: 24px;
  border-radius: 50%; background: #ffffff;
  border: 2px solid rgba(20, 20, 20, 0.72);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  transform: translate(-50%, -50%); pointer-events: none;
}
.kel-val {
  font-size: 12px; font-weight: 500; color: var(--app-muted);
  min-width: 44px; text-align: right;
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
const briSpring = new FORMA.Spring(0.81, { stiffness: 210, damping: 24 });
const kelSpring = new FORMA.Spring(0.29, { stiffness: 210, damping: 24 });
const pwrSpring = new FORMA.Spring(1, { stiffness: 180, damping: 22 });
const idle = FORMA.createIdleController(stage, 3600);

function kelvinToRGB(t) {
  if (t < 0.5) {
    const u = t * 2;
    return [255, Math.round(FORMA.lerp(174, 218, u)), Math.round(FORMA.lerp(96, 162, u))];
  }
  const u = (t - 0.5) * 2;
  return [Math.round(FORMA.lerp(255, 224, u)), Math.round(FORMA.lerp(218, 238, u)), Math.round(FORMA.lerp(162, 255, u))];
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
    briSpring.set(0.81 + Math.sin(elapsed * 0.55) * 0.025);
    kelSpring.set(0.29 + Math.sin(elapsed * 0.42 + 0.3) * 0.032);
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
  ctx.fillStyle = dark ? '#0f0e0c' : '#f7f4ee';
  ctx.fillRect(0, 0, w, h);

  const cx = w * 0.5;
  const domeCy = h * 0.338;
  const domeR = w * 0.275;
  const baseTopY = domeCy + domeR * 0.72;
  const baseW = w * 0.214;
  const baseH = h * 0.160;
  const baseBotY = baseTopY + baseH;

  // 1. Broad architectural wall light wash behind & around the lamp
  if (b > 0.01) {
    const breathe = 1 + Math.sin(elapsed * 1.25) * 0.018;
    const wash = ctx.createRadialGradient(cx, domeCy + 10, domeR * 0.16, cx, domeCy + 28, w * 1.22 * breathe);
    const alpha0 = Math.min(0.92, (dark ? 0.38 : 0.62) * b * glowMul);
    const alpha1 = Math.min(0.72, (dark ? 0.18 : 0.32) * b * glowMul);
    const alpha2 = Math.min(0.40, (dark ? 0.06 : 0.11) * b * glowMul);
    wash.addColorStop(0, 'rgba(' + cr + ',' + cg + ',' + cb + ',' + alpha0.toFixed(3) + ')');
    wash.addColorStop(0.38, 'rgba(' + cr + ',' + cg + ',' + cb + ',' + alpha1.toFixed(3) + ')');
    wash.addColorStop(0.72, 'rgba(' + cr + ',' + cg + ',' + cb + ',' + alpha2.toFixed(3) + ')');
    wash.addColorStop(1, 'rgba(' + cr + ',' + cg + ',' + cb + ',0)');
    ctx.fillStyle = wash;
    ctx.fillRect(0, 0, w, h * 0.85);

    const underPool = ctx.createRadialGradient(cx, domeCy + domeR * 0.40, 6, cx, domeCy + domeR * 0.56, domeR * 1.6);
    underPool.addColorStop(0, 'rgba(255,248,234,' + (0.46 * b).toFixed(3) + ')');
    underPool.addColorStop(0.55, 'rgba(' + cr + ',' + cg + ',' + cb + ',' + (0.20 * b).toFixed(3) + ')');
    underPool.addColorStop(1, 'rgba(' + cr + ',' + cg + ',' + cb + ',0)');
    ctx.fillStyle = underPool;
    ctx.fillRect(0, domeCy - 12, w, baseBotY - domeCy + 48);
  }

  // 2. Layered studio contact shadow
  const shPen = ctx.createRadialGradient(cx, baseBotY + 6, 3, cx, baseBotY + 6, baseW * 1.32);
  shPen.addColorStop(0, dark ? 'rgba(0,0,0,0.68)' : 'rgba(54,42,28,0.20)');
  shPen.addColorStop(0.50, dark ? 'rgba(0,0,0,0.26)' : 'rgba(54,42,28,0.07)');
  shPen.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = shPen;
  ctx.beginPath();
  ctx.ellipse(cx, baseBotY + 6, baseW * 1.28, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  const shUmb = ctx.createRadialGradient(cx, baseBotY + 4, 2, cx, baseBotY + 4, baseW * 0.64);
  shUmb.addColorStop(0, dark ? 'rgba(0,0,0,0.85)' : 'rgba(28,22,16,0.36)');
  shUmb.addColorStop(0.72, dark ? 'rgba(0,0,0,0.44)' : 'rgba(28,22,16,0.14)');
  shUmb.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = shUmb;
  ctx.beginPath();
  ctx.ellipse(cx, baseBotY + 4.2, baseW * 0.58, 6.4, 0, 0, Math.PI * 2);
  ctx.fill();

  // 3. Slender brushed-steel stem
  const stemW = baseW * 0.205;
  const stemG = ctx.createLinearGradient(cx - stemW / 2, 0, cx + stemW / 2, 0);
  stemG.addColorStop(0, '#6a655e');
  stemG.addColorStop(0.26, '#e9e5dd');
  stemG.addColorStop(0.48, '#f8f5ef');
  stemG.addColorStop(0.70, '#8d877f');
  stemG.addColorStop(0.88, '#55504a');
  stemG.addColorStop(1, '#7e7971');
  ctx.fillStyle = stemG;
  ctx.fillRect(cx - stemW / 2, domeCy + 4, stemW, baseTopY - domeCy + 3);

  if (b > 0.02) {
    const stemGlow = ctx.createLinearGradient(0, domeCy + 8, 0, baseTopY);
    stemGlow.addColorStop(0, 'rgba(' + cr + ',' + cg + ',' + cb + ',' + (0.65 * b).toFixed(3) + ')');
    stemGlow.addColorStop(0.6, 'rgba(' + cr + ',' + cg + ',' + cb + ',' + (0.24 * b).toFixed(3) + ')');
    stemGlow.addColorStop(1, 'rgba(' + cr + ',' + cg + ',' + cb + ',0)');
    ctx.fillStyle = stemGlow;
    ctx.fillRect(cx - stemW / 2, domeCy + 8, stemW, baseTopY - domeCy - 4);
  }

  // 4. Machined satin brushed stainless cylindrical base
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx - baseW / 2, baseTopY);
  ctx.lineTo(cx - baseW / 2, baseBotY);
  ctx.ellipse(cx, baseBotY, baseW / 2, 6.2, 0, Math.PI, 0, true);
  ctx.lineTo(cx + baseW / 2, baseTopY);
  ctx.closePath();

  const cylG = ctx.createLinearGradient(cx - baseW / 2, 0, cx + baseW / 2, 0);
  cylG.addColorStop(0, '#625d56');
  cylG.addColorStop(0.12, '#969189');
  cylG.addColorStop(0.26, '#e2ded6');
  cylG.addColorStop(0.38, '#f5f2ea');
  cylG.addColorStop(0.52, '#bab5ac');
  cylG.addColorStop(0.70, '#726d66');
  cylG.addColorStop(0.86, '#9c978e');
  cylG.addColorStop(0.95, '#bfbab1');
  cylG.addColorStop(1, '#5a5650');
  ctx.fillStyle = cylG;
  ctx.fill();

  ctx.clip();
  for (let gx = -baseW / 2 + 1.4; gx < baseW / 2; gx += 2.1) {
    const shade = ((Math.sin(gx * 13.3) * 0.5 + 0.5) > 0.5) ? 'rgba(255,255,255,0.05)' : 'rgba(26,22,18,0.04)';
    ctx.fillStyle = shade;
    ctx.fillRect(cx + gx, baseTopY, 0.9, baseH + 10);
  }

  if (b > 0.02) {
    const cylBounce = ctx.createLinearGradient(0, baseTopY, 0, baseTopY + baseH * 0.72);
    cylBounce.addColorStop(0, 'rgba(' + cr + ',' + cg + ',' + cb + ',' + (0.36 * b).toFixed(3) + ')');
    cylBounce.addColorStop(0.5, 'rgba(' + cr + ',' + cg + ',' + cb + ',' + (0.14 * b).toFixed(3) + ')');
    cylBounce.addColorStop(1, 'rgba(' + cr + ',' + cg + ',' + cb + ',0)');
    ctx.fillStyle = cylBounce;
    ctx.fillRect(cx - baseW / 2, baseTopY, baseW, baseH + 10);
  }

  const footSh = ctx.createLinearGradient(0, baseBotY - 14, 0, baseBotY + 8);
  footSh.addColorStop(0, 'rgba(20,16,12,0)');
  footSh.addColorStop(1, 'rgba(20,16,12,0.22)');
  ctx.fillStyle = footSh;
  ctx.fillRect(cx - baseW / 2, baseBotY - 14, baseW, 22);
  ctx.restore();

  const capG = ctx.createLinearGradient(cx - baseW / 2, baseTopY, cx + baseW / 2, baseTopY);
  capG.addColorStop(0, '#7e7971');
  capG.addColorStop(0.34, '#ebe7df');
  capG.addColorStop(0.70, '#b3aea6');
  capG.addColorStop(1, '#6e6962');
  ctx.fillStyle = capG;
  ctx.beginPath();
  ctx.ellipse(cx, baseTopY, baseW / 2, 4.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.48)';
  ctx.lineWidth = 0.85;
  ctx.stroke();

  ctx.fillStyle = 'rgba(30,26,22,0.46)';
  ctx.beginPath();
  ctx.ellipse(cx, baseTopY, stemW * 0.78, 2.2, 0, 0, Math.PI * 2);
  ctx.fill();

  // 5. Frosted Opaline Glass Dome Shade (creamy white translucent blown glass)
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, domeCy, domeR, Math.PI, 0, false);
  ctx.bezierCurveTo(cx + domeR, domeCy + 10.5, cx + domeR * 0.56, domeCy + 13, cx, domeCy + 13);
  ctx.bezierCurveTo(cx - domeR * 0.56, domeCy + 13, cx - domeR, domeCy + 10.5, cx - domeR, domeCy);
  ctx.closePath();

  const shadeG = ctx.createRadialGradient(
    cx - domeR * 0.08, domeCy - domeR * 0.28, domeR * 0.06,
    cx, domeCy + domeR * 0.06, domeR * 1.18
  );
  if (b > 0.03) {
    shadeG.addColorStop(0, '#ffffff');
    shadeG.addColorStop(0.45, 'rgb(' + Math.round(FORMA.lerp(249, 255, b)) + ',' + Math.round(FORMA.lerp(247, Math.min(252, cg + 38), b)) + ',' + Math.round(FORMA.lerp(242, Math.min(244, cb + 76), b)) + ')');
    shadeG.addColorStop(0.82, 'rgb(' + Math.round(FORMA.lerp(238, Math.min(253, cr), b)) + ',' + Math.round(FORMA.lerp(234, Math.min(244, cg + 28), b)) + ',' + Math.round(FORMA.lerp(226, Math.min(228, cb + 54), b)) + ')');
    shadeG.addColorStop(1, 'rgb(' + Math.round(FORMA.lerp(224, Math.round(cr * 0.94 + 12), b)) + ',' + Math.round(FORMA.lerp(218, Math.round(cg * 0.90 + 20), b)) + ',' + Math.round(FORMA.lerp(210, Math.round(cb * 0.88 + 34), b)) + ')');
  } else {
    shadeG.addColorStop(0, dark ? '#3e3c39' : '#f4f1eb');
    shadeG.addColorStop(0.75, dark ? '#292724' : '#ded9cf');
    shadeG.addColorStop(1, dark ? '#1f1d1b' : '#cbc4b8');
  }
  ctx.fillStyle = shadeG;
  ctx.fill();

  if (b > 0.05) {
    ctx.save();
    ctx.clip();
    const core = ctx.createRadialGradient(cx, domeCy - domeR * 0.04, 3, cx, domeCy + domeR * 0.02, domeR * 0.82);
    core.addColorStop(0, 'rgba(255,253,246,' + (0.84 * b).toFixed(3) + ')');
    core.addColorStop(0.55, 'rgba(' + cr + ',' + cg + ',' + cb + ',' + (0.24 * b).toFixed(3) + ')');
    core.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = core;
    ctx.fillRect(cx - domeR, domeCy - domeR, domeR * 2, domeR * 1.4);

    const rimShade = ctx.createRadialGradient(cx, domeCy - domeR * 0.1, domeR * 0.78, cx, domeCy, domeR * 1.06);
    rimShade.addColorStop(0, 'rgba(0,0,0,0)');
    rimShade.addColorStop(1, dark ? 'rgba(0,0,0,0.18)' : 'rgba(155,140,120,0.08)');
    ctx.fillStyle = rimShade;
    ctx.fillRect(cx - domeR, domeCy - domeR, domeR * 2, domeR * 1.4);
    ctx.restore();
  }

  ctx.strokeStyle = b > 0.05 ? 'rgba(188,172,152,0.10)' : 'rgba(20,20,20,0.08)';
  ctx.lineWidth = 0.7;
  ctx.stroke();

  const lipG = ctx.createRadialGradient(cx, domeCy + 7.5, 3, cx, domeCy + 7.5, domeR * 0.96);
  lipG.addColorStop(0, b > 0.03 ? 'rgba(255,253,246,' + (0.86 + b * 0.14).toFixed(3) + ')' : 'rgba(180,174,165,0.4)');
  lipG.addColorStop(0.68, b > 0.03 ? 'rgba(' + cr + ',' + cg + ',' + cb + ',' + (0.28 + b * 0.36).toFixed(3) + ')' : 'rgba(160,154,146,0.35)');
  lipG.addColorStop(1, 'rgba(190,174,154,0.22)');
  ctx.fillStyle = lipG;
  ctx.beginPath();
  ctx.ellipse(cx, domeCy + 7.5, domeR * 0.96, 6.8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(160,145,126,0.13)';
  ctx.lineWidth = 0.65;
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
  ${buildIosStatusBar()}
  <header class="s2-head">
    <div class="s2-title">Scenes</div>
  </header>
  <div class="s2-grid" id="sceneGrid">
    <button type="button" class="sc-item tactile" data-idx="0">
      <div class="sc-thumb"><canvas class="sc-cv" data-room="0"></canvas></div>
      <div class="sc-foot"><span>Morning</span><i class="sc-dot"></i></div>
    </button>
    <button type="button" class="sc-item tactile active" data-idx="1">
      <div class="sc-thumb"><canvas class="sc-cv" data-room="1"></canvas></div>
      <div class="sc-foot"><span>Reading</span><i class="sc-dot"></i></div>
    </button>
    <button type="button" class="sc-item tactile" data-idx="2">
      <div class="sc-thumb"><canvas class="sc-cv" data-room="2"></canvas></div>
      <div class="sc-foot"><span>Cinema</span><i class="sc-dot"></i></div>
    </button>
    <button type="button" class="sc-item tactile" data-idx="3">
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
    <button type="button" id="roomSwitch" class="lumen-toggle on tactile" aria-label="Toggle Living Room"><i></i></button>
  </div>
  ${buildLumenDock(1)}
</div>`,
        css: `
${LUMEN_THEME_CSS}
.s2-head { margin: 10px 0 18px; flex-shrink: 0; }
.s2-title { font-size: 28px; font-weight: 700; letter-spacing: -0.035em; line-height: 1.08; }
.s2-grid {
  display: grid; grid-template-columns: 1fr 1fr; gap: 18px 14px;
  flex-shrink: 0;
}
.sc-item {
  border: none; background: transparent; padding: 0; text-align: left;
  color: var(--app-ink); display: flex; flex-direction: column; gap: 8px;
}
.sc-thumb {
  position: relative; width: 100%; aspect-ratio: 1 / 1.02;
  border-radius: 20px; overflow: hidden;
  box-shadow: 0 6px 18px rgba(20, 16, 12, 0.12);
  transition: transform 180ms ease, box-shadow 180ms ease;
}
.sc-item.active .sc-thumb {
  box-shadow: 0 0 0 1.6px rgba(20, 20, 20, 0.78), 0 8px 20px rgba(20, 16, 12, 0.15);
}
.sc-cv { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.sc-foot {
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 2px; font-size: 13.5px; font-weight: 600; letter-spacing: -0.015em;
}
.sc-dot {
  width: 7px; height: 7px; border-radius: 50%;
  background: #ea7a1a; opacity: 0; transform: scale(0.5);
  transition: opacity 180ms ease, transform 200ms cubic-bezier(0.2, 0.9, 0.2, 1);
}
.sc-item.active .sc-dot { opacity: 1; transform: scale(1); }
.room-bar {
  margin-top: 22px; padding: 15px 18px; border-radius: 22px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  box-shadow: var(--app-shadow);
  display: flex; align-items: center; gap: 14px; flex-shrink: 0;
}
.room-orb {
  width: 34px; height: 34px; border-radius: 50%; flex-shrink: 0;
  background: radial-gradient(circle at 35% 32%, #fff8eb 0%, #f6ba6e 56%, #d97706 100%);
  box-shadow: 0 4px 12px rgba(217, 119, 6, 0.36);
  transition: opacity 200ms ease, filter 200ms ease;
}
.room-orb.off { opacity: 0.35; filter: grayscale(0.9); box-shadow: none; }
.room-copy { flex: 1; min-width: 0; }
.room-name { font-size: 15px; font-weight: 600; letter-spacing: -0.015em; }
.room-spec { font-size: 12px; color: var(--app-muted); margin-top: 2px; }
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
  const pulse = isActive ? 1 + Math.sin(t * 1.9) * 0.045 : 0.96;
  if (room === 0) {
    // Morning: sunlit architectural limestone living room with soft plaster walls, tall draped window, bouclé sofa & travertine coffee table
    const backWall = ctx.createLinearGradient(0, 0, w, h * 0.72);
    backWall.addColorStop(0, '#f3ede3');
    backWall.addColorStop(0.42, '#dbd1c2');
    backWall.addColorStop(0.78, '#b9ab99');
    backWall.addColorStop(1, '#988977');
    ctx.fillStyle = backWall;
    ctx.fillRect(0, 0, w, h * 0.72);

    // Subtle right architectural return wall with corner ambient occlusion
    const rightWall = ctx.createLinearGradient(w * 0.68, 0, w, h * 0.68);
    rightWall.addColorStop(0, '#c6baa8');
    rightWall.addColorStop(0.6, '#b0a28f');
    rightWall.addColorStop(1, '#8d7f6d');
    ctx.fillStyle = rightWall;
    ctx.beginPath();
    ctx.moveTo(w * 0.68, 0); ctx.lineTo(w, 0); ctx.lineTo(w, h * 0.70); ctx.lineTo(w * 0.68, h * 0.60);
    ctx.closePath(); ctx.fill();

    // Soft ceiling/corner shadow gradient
    const ceilSh = ctx.createLinearGradient(0, 0, 0, h * 0.16);
    ceilSh.addColorStop(0, 'rgba(64,52,40,0.22)');
    ceilSh.addColorStop(1, 'rgba(64,52,40,0)');
    ctx.fillStyle = ceilSh;
    ctx.fillRect(0, 0, w, h * 0.16);

    // Travertine stone floor plane with soft bounce light
    const fl = ctx.createLinearGradient(0, h * 0.60, w * 0.85, h);
    fl.addColorStop(0, '#e8dfd3');
    fl.addColorStop(0.45, '#d1c4b3');
    fl.addColorStop(1, '#9f907e');
    ctx.fillStyle = fl;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.66); ctx.lineTo(w * 0.68, h * 0.59); ctx.lineTo(w, h * 0.68); ctx.lineTo(w, h); ctx.lineTo(0, h);
    ctx.closePath(); ctx.fill();

    // Tall recessed left window reveal + sunlit sheer linen drapery
    ctx.fillStyle = '#fffef9';
    ctx.fillRect(0, 0, w * 0.34, h * 0.70);
    // Deep recessed window jamb shadow
    const jambG = ctx.createLinearGradient(w * 0.32, 0, w * 0.42, 0);
    jambG.addColorStop(0, 'rgba(78,66,54,0.34)');
    jambG.addColorStop(1, 'rgba(78,66,54,0)');
    ctx.fillStyle = jambG;
    ctx.fillRect(w * 0.32, 0, w * 0.10, h * 0.70);
    // Flowing organic sheer curtain folds
    for (let i = 0; i < 7; i++) {
      const cx0 = i * (w * 0.049);
      const fold = ctx.createLinearGradient(cx0, 0, cx0 + w * 0.049, 0);
      fold.addColorStop(0, 'rgba(188,176,160,0.48)');
      fold.addColorStop(0.38, 'rgba(255,253,248,0.88)');
      fold.addColorStop(0.75, 'rgba(226,216,202,0.52)');
      fold.addColorStop(1, 'rgba(168,155,140,0.42)');
      ctx.fillStyle = fold;
      ctx.fillRect(cx0, 0, w * 0.049, h * 0.72);
    }

    // Diagonal golden morning sunbeams & floor sunlight patches
    const beam = ctx.createLinearGradient(w * 0.12, h * 0.10, w * 0.90, h * 0.92);
    beam.addColorStop(0, 'rgba(255,251,238,' + (0.62 * pulse).toFixed(2) + ')');
    beam.addColorStop(0.45, 'rgba(255,244,220,' + (0.30 * pulse).toFixed(2) + ')');
    beam.addColorStop(1, 'rgba(255,236,198,0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(w * 0.14, h * 0.04); ctx.lineTo(w * 0.38, h * 0.04);
    ctx.lineTo(w, h * 0.62); ctx.lineTo(w * 0.32, h);
    ctx.closePath(); ctx.fill();

    // Soft sunlit floor window pane projection
    ctx.fillStyle = 'rgba(255,250,238,' + (0.46 * pulse).toFixed(2) + ')';
    ctx.beginPath();
    ctx.moveTo(w * 0.06, h * 0.72); ctx.lineTo(w * 0.44, h * 0.72);
    ctx.lineTo(w * 0.32, h * 0.99); ctx.lineTo(0, h * 0.99);
    ctx.closePath(); ctx.fill();

    // Soft bouclé sofa in mid-right with sculpted backrest & ambient occlusion
    ctx.fillStyle = 'rgba(62,50,38,0.22)';
    ctx.beginPath(); ctx.roundRect(w * 0.48, h * 0.60, w * 0.54, h * 0.09, 4); ctx.fill();
    const sofaBack = ctx.createLinearGradient(w * 0.48, h * 0.44, w * 0.48, h * 0.64);
    sofaBack.addColorStop(0, '#e7dfd3'); sofaBack.addColorStop(0.55, '#cfc3b3'); sofaBack.addColorStop(1, '#a99b88');
    ctx.fillStyle = sofaBack;
    ctx.beginPath(); ctx.roundRect(w * 0.48, h * 0.44, w * 0.54, h * 0.19, 6); ctx.fill();
    const sofaSeat = ctx.createLinearGradient(w * 0.46, h * 0.53, w * 0.46, h * 0.66);
    sofaSeat.addColorStop(0, '#f0e9de'); sofaSeat.addColorStop(1, '#c3b6a4');
    ctx.fillStyle = sofaSeat;
    ctx.beginPath(); ctx.roundRect(w * 0.46, h * 0.53, w * 0.56, h * 0.11, 5); ctx.fill();

    // Low travertine monolith coffee table with soft cast shadow & ceramic vessel
    const tblSh = ctx.createLinearGradient(w * 0.40, h * 0.76, w * 0.98, h * 0.92);
    tblSh.addColorStop(0, 'rgba(64,52,40,0.28)'); tblSh.addColorStop(1, 'rgba(64,52,40,0.06)');
    ctx.fillStyle = tblSh;
    ctx.beginPath();
    ctx.moveTo(w * 0.38, h * 0.77); ctx.lineTo(w * 0.92, h * 0.75);
    ctx.lineTo(w * 1.0, h * 0.89); ctx.lineTo(w * 0.46, h * 0.90);
    ctx.closePath(); ctx.fill();

    const tblTop = ctx.createLinearGradient(w * 0.38, h * 0.65, w * 0.92, h * 0.74);
    tblTop.addColorStop(0, '#f4ede2'); tblTop.addColorStop(0.6, '#e4d9c9'); tblTop.addColorStop(1, '#cfc2b0');
    ctx.fillStyle = tblTop;
    ctx.beginPath();
    ctx.moveTo(w * 0.38, h * 0.68); ctx.lineTo(w * 0.86, h * 0.66);
    ctx.lineTo(w * 0.93, h * 0.73); ctx.lineTo(w * 0.44, h * 0.75);
    ctx.closePath(); ctx.fill();
    const tblFront = ctx.createLinearGradient(0, h * 0.73, 0, h * 0.83);
    tblFront.addColorStop(0, '#c8bba9'); tblFront.addColorStop(1, '#9d8f7d');
    ctx.fillStyle = tblFront;
    ctx.fillRect(w * 0.44, h * 0.74, w * 0.49, h * 0.085);
    ctx.fillStyle = '#978977';
    ctx.beginPath();
    ctx.moveTo(w * 0.38, h * 0.68); ctx.lineTo(w * 0.44, h * 0.74);
    ctx.lineTo(w * 0.44, h * 0.825); ctx.lineTo(w * 0.38, h * 0.765);
    ctx.closePath(); ctx.fill();

    // Sculptural ceramic vessel with cast shadow on table
    ctx.fillStyle = 'rgba(72,58,44,0.22)';
    ctx.beginPath(); ctx.ellipse(w * 0.68, h * 0.695, w * 0.085, h * 0.026, 0, 0, Math.PI * 2); ctx.fill();
    const bowlG = ctx.createLinearGradient(w * 0.58, h * 0.65, w * 0.72, h * 0.70);
    bowlG.addColorStop(0, '#fcfaf5'); bowlG.addColorStop(1, '#d3c8b9');
    ctx.fillStyle = bowlG;
    ctx.beginPath(); ctx.ellipse(w * 0.65, h * 0.68, w * 0.072, h * 0.030, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(84,70,56,0.26)';
    ctx.beginPath(); ctx.ellipse(w * 0.65, h * 0.674, w * 0.050, h * 0.014, 0, 0, Math.PI * 2); ctx.fill();
  } else if (room === 1) {
    // Reading: warm micro-cement study with dark walnut desk, chrome banker lamp, glowing volumetric cone & open art monograph
    const wallG = ctx.createRadialGradient(w * 0.48, h * 0.35, 4, w * 0.5, h * 0.44, w * 0.88);
    wallG.addColorStop(0, '#a89985');
    wallG.addColorStop(0.52, '#6f6150');
    wallG.addColorStop(1, '#2f261e');
    ctx.fillStyle = wallG;
    ctx.fillRect(0, 0, w, h * 0.64);

    // Subtle lime-wash plaster striations
    ctx.fillStyle = 'rgba(255,244,226,0.032)';
    for (let y = 5; y < h * 0.58; y += 6.5) {
      ctx.fillRect(0, y, w, 1.3);
    }

    // Warm wall-grazing halo + soft downward volumetric light cone from desk lamp
    const lx = w * 0.46, ly = h * 0.39;
    const pool = ctx.createRadialGradient(lx + 4, ly + 10, 2, lx + 8, ly + 22, w * 0.68);
    pool.addColorStop(0, 'rgba(255,238,198,' + (0.92 * pulse).toFixed(2) + ')');
    pool.addColorStop(0.36, 'rgba(234,174,98,' + (0.42 * pulse).toFixed(2) + ')');
    pool.addColorStop(1, 'rgba(32,20,12,0)');
    ctx.fillStyle = pool;
    ctx.fillRect(0, 0, w, h);

    // Rich dark walnut wood desk surface with warm sheen
    const desk = ctx.createLinearGradient(0, h * 0.55, 0, h);
    desk.addColorStop(0, '#6a462b');
    desk.addColorStop(0.45, '#492d19');
    desk.addColorStop(1, '#1c0f07');
    ctx.fillStyle = desk;
    ctx.fillRect(0, h * 0.55, w, h * 0.45);
    ctx.fillStyle = 'rgba(255,216,162,0.18)';
    ctx.fillRect(0, h * 0.55, w, 1.4);

    ctx.strokeStyle = 'rgba(18,9,4,0.22)';
    ctx.lineWidth = 0.8;
    for (let y = h * 0.59; y < h; y += 5) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y + Math.sin(y) * 1.4); ctx.stroke();
    }

    // Bright specular warm light pool on desk top
    const deskGlow = ctx.createRadialGradient(w * 0.54, h * 0.72, 3, w * 0.54, h * 0.74, w * 0.50);
    deskGlow.addColorStop(0, 'rgba(255,228,176,' + (0.58 * pulse).toFixed(2) + ')');
    deskGlow.addColorStop(0.58, 'rgba(224,156,84,' + (0.22 * pulse).toFixed(2) + ')');
    deskGlow.addColorStop(1, 'rgba(255,214,154,0)');
    ctx.fillStyle = deskGlow;
    ctx.fillRect(0, h * 0.55, w, h * 0.45);

    // Subtle volumetric cone beneath lamp shade
    const coneG = ctx.createLinearGradient(w * 0.49, h * 0.40, w * 0.53, h * 0.78);
    coneG.addColorStop(0, 'rgba(255,244,214,' + (0.34 * pulse).toFixed(2) + ')');
    coneG.addColorStop(1, 'rgba(255,220,160,0)');
    ctx.fillStyle = coneG;
    ctx.beginPath();
    ctx.moveTo(w * 0.37, h * 0.40); ctx.lineTo(w * 0.61, h * 0.40);
    ctx.lineTo(w * 0.80, h * 0.78); ctx.lineTo(w * 0.24, h * 0.78);
    ctx.closePath(); ctx.fill();

    // Brushed-chrome architectural desk lamp
    ctx.fillStyle = 'rgba(16,9,4,0.52)';
    ctx.beginPath(); ctx.ellipse(w * 0.43, h * 0.64, w * 0.11, h * 0.032, 0, 0, Math.PI * 2); ctx.fill();
    const baseG = ctx.createLinearGradient(w * 0.35, h * 0.61, w * 0.50, h * 0.64);
    baseG.addColorStop(0, '#5a534b'); baseG.addColorStop(0.4, '#d2ccc2'); baseG.addColorStop(1, '#3b352f');
    ctx.fillStyle = baseG;
    ctx.beginPath(); ctx.ellipse(w * 0.42, h * 0.625, w * 0.082, h * 0.025, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#dad4cb';
    ctx.fillRect(w * 0.415, h * 0.37, 2.8, h * 0.255);

    ctx.fillStyle = 'rgba(255,246,220,' + (0.96 * pulse).toFixed(2) + ')';
    ctx.beginPath(); ctx.ellipse(w * 0.49, h * 0.405, w * 0.125, h * 0.028, 0, 0, Math.PI * 2); ctx.fill();
    const sh = ctx.createLinearGradient(w * 0.36, h * 0.33, w * 0.62, h * 0.40);
    sh.addColorStop(0, '#6e6860'); sh.addColorStop(0.35, '#f0ece4'); sh.addColorStop(0.75, '#9d968c'); sh.addColorStop(1, '#4c4640');
    ctx.fillStyle = sh;
    ctx.beginPath(); ctx.roundRect(w * 0.36, h * 0.335, w * 0.26, h * 0.064, 4); ctx.fill();

    // Dark ceramic mug on right side
    ctx.fillStyle = 'rgba(14,7,3,0.48)';
    ctx.beginPath(); ctx.ellipse(w * 0.85, h * 0.72, w * 0.065, h * 0.026, 0, 0, Math.PI * 2); ctx.fill();
    const mugG = ctx.createLinearGradient(w * 0.79, 0, w * 0.89, 0);
    mugG.addColorStop(0, '#1e1915'); mugG.addColorStop(0.35, '#4c4036'); mugG.addColorStop(1, '#14100d');
    ctx.fillStyle = mugG;
    ctx.beginPath(); ctx.roundRect(w * 0.79, h * 0.62, w * 0.095, h * 0.10, 3); ctx.fill();

    // Open thick editorial art book with curved illuminated pages + spine shadow
    ctx.fillStyle = 'rgba(14,7,3,0.54)';
    ctx.beginPath();
    ctx.moveTo(w * 0.22, h * 0.80); ctx.lineTo(w * 0.86, h * 0.83);
    ctx.lineTo(w * 0.73, h * 0.93); ctx.lineTo(w * 0.15, h * 0.86);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#33251a';
    ctx.beginPath();
    ctx.moveTo(w * 0.20, h * 0.81); ctx.lineTo(w * 0.48, h * 0.88);
    ctx.lineTo(w * 0.74, h * 0.91); ctx.lineTo(w * 0.84, h * 0.82);
    ctx.lineTo(w * 0.72, h * 0.89); ctx.lineTo(w * 0.46, h * 0.86);
    ctx.closePath(); ctx.fill();

    const lp = ctx.createLinearGradient(w * 0.20, h * 0.74, w * 0.56, h * 0.85);
    lp.addColorStop(0, '#f3ecdf'); lp.addColorStop(0.75, '#e5dac8'); lp.addColorStop(1, '#b5a38d');
    ctx.fillStyle = lp;
    ctx.beginPath();
    ctx.moveTo(w * 0.24, h * 0.75);
    ctx.quadraticCurveTo(w * 0.42, h * 0.69, w * 0.55, h * 0.74);
    ctx.lineTo(w * 0.46, h * 0.86);
    ctx.quadraticCurveTo(w * 0.33, h * 0.80, w * 0.19, h * 0.82);
    ctx.closePath(); ctx.fill();

    const rp = ctx.createLinearGradient(w * 0.52, h * 0.74, w * 0.84, h * 0.85);
    rp.addColorStop(0, '#c8b8a2'); rp.addColorStop(0.28, '#faf4ea'); rp.addColorStop(1, '#e1d6c4');
    ctx.fillStyle = rp;
    ctx.beginPath();
    ctx.moveTo(w * 0.55, h * 0.74);
    ctx.quadraticCurveTo(w * 0.72, h * 0.72, w * 0.83, h * 0.79);
    ctx.lineTo(w * 0.71, h * 0.89);
    ctx.quadraticCurveTo(w * 0.58, h * 0.83, w * 0.46, h * 0.86);
    ctx.closePath(); ctx.fill();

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
    // Cinema: board-formed stone lounge with warm recessed ceiling LED cove & low charcoal sectional sofa
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#1e1914');
    bg.addColorStop(0.5, '#2d241c');
    bg.addColorStop(1, '#0e0d0c');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Architectural textured horizontal stone wall on left 76%
    const wall = ctx.createLinearGradient(0, 0, w * 0.76, h * 0.65);
    wall.addColorStop(0, '#6a5239');
    wall.addColorStop(0.45, '#423325');
    wall.addColorStop(1, '#1a1511');
    ctx.fillStyle = wall;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.10); ctx.lineTo(w * 0.76, h * 0.22);
    ctx.lineTo(w * 0.76, h * 0.68); ctx.lineTo(0, h * 0.60);
    ctx.closePath(); ctx.fill();

    // Soft warm LED cove wash grazing down stone wall
    const cove = ctx.createLinearGradient(0, h * 0.10, 0, h * 0.62);
    cove.addColorStop(0, 'rgba(255,212,138,' + (0.90 * pulse).toFixed(2) + ')');
    cove.addColorStop(0.22, 'rgba(228,154,76,' + (0.46 * pulse).toFixed(2) + ')');
    cove.addColorStop(0.58, 'rgba(148,92,42,' + (0.16 * pulse).toFixed(2) + ')');
    cove.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = cove;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.10); ctx.lineTo(w * 0.76, h * 0.22);
    ctx.lineTo(w * 0.76, h * 0.68); ctx.lineTo(0, h * 0.58);
    ctx.closePath(); ctx.fill();

    // Sculpted stone courses
    for (let y = h * 0.17; y < h * 0.58; y += 7) {
      const dy = (y - h * 0.17) / (h * 0.42);
      ctx.strokeStyle = 'rgba(0,0,0,' + (0.34 - dy * 0.12).toFixed(2) + ')';
      ctx.lineWidth = 1.05;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w * 0.76, y + h * 0.11); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,216,160,' + (0.14 * (1 - dy)).toFixed(2) + ')';
      ctx.lineWidth = 0.7;
      ctx.beginPath(); ctx.moveTo(0, y + 1.1); ctx.lineTo(w * 0.76, y + h * 0.11 + 1.1); ctx.stroke();
    }

    // Crisp recessed ceiling cove LED glow bar
    ctx.strokeStyle = 'rgba(255,242,204,0.96)';
    ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.moveTo(0, h * 0.115); ctx.lineTo(w * 0.76, h * 0.235); ctx.stroke();

    // Right return wall + warm ambient bounce
    const rRecess = ctx.createLinearGradient(w * 0.76, 0, w, 0);
    rRecess.addColorStop(0, '#181411'); rRecess.addColorStop(1, '#090908');
    ctx.fillStyle = rRecess;
    ctx.fillRect(w * 0.76, 0, w * 0.24, h);

    // Matte floor with subtle warm reflection
    const cFl = ctx.createLinearGradient(0, h * 0.74, 0, h);
    cFl.addColorStop(0, '#1f1b18'); cFl.addColorStop(1, '#0c0b0a');
    ctx.fillStyle = cFl;
    ctx.fillRect(0, h * 0.74, w, h * 0.26);

    // Sculpted plush charcoal sectional sofa with soft warm top-edge rim highlights
    ctx.fillStyle = '#292522';
    ctx.beginPath(); ctx.roundRect(w * 0.04, h * 0.56, w * 0.78, h * 0.22, 6); ctx.fill();
    for (let ci = 0; ci < 3; ci++) {
      const cx0 = w * (0.06 + ci * 0.25);
      const cush = ctx.createLinearGradient(0, h * 0.56, 0, h * 0.72);
      cush.addColorStop(0, '#4c4239'); cush.addColorStop(0.22, '#2d2825'); cush.addColorStop(1, '#181716');
      ctx.fillStyle = cush;
      ctx.beginPath(); ctx.roundRect(cx0, h * 0.57, w * 0.235, h * 0.15, 4); ctx.fill();
    }
    const seatG = ctx.createLinearGradient(0, h * 0.68, 0, h * 0.83);
    seatG.addColorStop(0, '#332e2a'); seatG.addColorStop(0.35, '#211e1c'); seatG.addColorStop(1, '#141312');
    ctx.fillStyle = seatG;
    ctx.beginPath(); ctx.roundRect(w * 0.02, h * 0.68, w * 0.84, h * 0.15, 5); ctx.fill();
    // Low dark lounge table in foreground
    ctx.fillStyle = '#141312';
    ctx.beginPath(); ctx.roundRect(w * 0.34, h * 0.83, w * 0.46, h * 0.11, 4); ctx.fill();
    ctx.strokeStyle = 'rgba(255,208,144,0.18)';
    ctx.lineWidth = 0.85;
    ctx.beginPath(); ctx.moveTo(w * 0.36, h * 0.835); ctx.lineTo(w * 0.78, h * 0.835); ctx.stroke();
  } else {
    // Night: serene moonlit architectural bedroom with tall left recessed window & softly draped dark-linen platform bed
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#32373e');
    bg.addColorStop(0.45, '#1d2126');
    bg.addColorStop(1, '#0c0e11');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle right corner return wall for spatial depth
    const nRight = ctx.createLinearGradient(w * 0.74, 0, w, h * 0.68);
    nRight.addColorStop(0, '#22262c'); nRight.addColorStop(1, '#111418');
    ctx.fillStyle = nRight;
    ctx.beginPath();
    ctx.moveTo(w * 0.74, 0); ctx.lineTo(w, 0); ctx.lineTo(w, h * 0.72); ctx.lineTo(w * 0.74, h * 0.64);
    ctx.closePath(); ctx.fill();

    // Tall moonlit vertical window slit on left wall
    const winG = ctx.createLinearGradient(0, 0, w * 0.24, h * 0.74);
    winG.addColorStop(0, 'rgba(188,206,228,' + (0.46 * pulse).toFixed(2) + ')');
    winG.addColorStop(0.6, 'rgba(120,138,162,' + (0.22 * pulse).toFixed(2) + ')');
    winG.addColorStop(1, 'rgba(30,36,44,0)');
    ctx.fillStyle = winG;
    ctx.fillRect(w * 0.03, h * 0.05, w * 0.17, h * 0.66);
    ctx.strokeStyle = 'rgba(18,22,28,0.65)';
    ctx.lineWidth = 1.4;
    ctx.strokeRect(w * 0.03, h * 0.05, w * 0.17, h * 0.66);

    // Diagonal cool silver-blue moonlight beam onto wall & bed
    const moon = ctx.createRadialGradient(w * 0.18, h * 0.24, 4, w * 0.38, h * 0.44, w * 0.86);
    moon.addColorStop(0, 'rgba(190,210,234,' + (0.28 * pulse).toFixed(2) + ')');
    moon.addColorStop(0.55, 'rgba(122,140,164,' + (0.11 * pulse).toFixed(2) + ')');
    moon.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = moon;
    ctx.fillRect(0, 0, w, h);

    // Perspective floor
    const nFl = ctx.createLinearGradient(0, h * 0.68, w, h);
    nFl.addColorStop(0, '#252930'); nFl.addColorStop(1, '#0e1013');
    ctx.fillStyle = nFl;
    ctx.fillRect(0, h * 0.68, w, h * 0.32);

    // Warm subtle under-bed nightlight glow
    const under = ctx.createRadialGradient(w * 0.62, h * 0.87, 2, w * 0.62, h * 0.87, w * 0.42);
    under.addColorStop(0, 'rgba(232,168,98,' + (0.18 * pulse).toFixed(2) + ')');
    under.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = under;
    ctx.fillRect(0, h * 0.68, w, h * 0.32);

    // Upholstered dark headboard
    const hbG = ctx.createLinearGradient(w * 0.30, h * 0.39, w * 0.94, h * 0.59);
    hbG.addColorStop(0, '#272b31'); hbG.addColorStop(1, '#16191d');
    ctx.fillStyle = hbG;
    ctx.beginPath(); ctx.roundRect(w * 0.30, h * 0.39, w * 0.64, h * 0.21, 4); ctx.fill();

    // Sculpted low platform bed with layered charcoal linen duvet & soft moonlight specular folds
    const bedG = ctx.createLinearGradient(w * 0.16, h * 0.56, w * 0.94, h * 0.88);
    bedG.addColorStop(0, '#444b54'); bedG.addColorStop(0.42, '#282d34'); bedG.addColorStop(1, '#13161a');
    ctx.fillStyle = bedG;
    ctx.beginPath();
    ctx.moveTo(w * 0.28, h * 0.56); ctx.lineTo(w * 0.96, h * 0.62);
    ctx.lineTo(w * 0.88, h * 0.86); ctx.lineTo(w * 0.14, h * 0.78);
    ctx.closePath(); ctx.fill();

    // Folded top duvet turn-down layer
    const foldG = ctx.createLinearGradient(w * 0.22, h * 0.63, w * 0.92, h * 0.76);
    foldG.addColorStop(0, '#505863'); foldG.addColorStop(0.55, '#30353d'); foldG.addColorStop(1, '#1a1e23');
    ctx.fillStyle = foldG;
    ctx.beginPath();
    ctx.moveTo(w * 0.22, h * 0.64);
    ctx.quadraticCurveTo(w * 0.56, h * 0.66, w * 0.92, h * 0.71);
    ctx.lineTo(w * 0.88, h * 0.86);
    ctx.lineTo(w * 0.14, h * 0.78);
    ctx.closePath(); ctx.fill();

    // Plump dark-linen pillows catching soft window moonlight
    for (let pi = 0; pi < 2; pi++) {
      const px = w * (0.34 + pi * 0.27);
      const py = h * (0.49 + pi * 0.024);
      const pg = ctx.createLinearGradient(px, py, px + w * 0.18, py + h * 0.11);
      pg.addColorStop(0, '#5a626e'); pg.addColorStop(0.45, '#373d45'); pg.addColorStop(1, '#21252b');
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
  ${buildIosStatusBar()}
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
      <button type="button" id="minusBtn" class="cir-step tactile" aria-label="Decrease">−</button>
      <button type="button" id="plusBtn" class="cir-step tactile" aria-label="Increase">+</button>
    </div>
  </div>
  <div class="seg-bar" id="modePills">
    <button type="button" class="seg-btn tactile active" data-mode="Cool">Cool</button>
    <button type="button" class="seg-btn tactile" data-mode="Heat">Heat</button>
    <button type="button" class="seg-btn tactile" data-mode="Eco">Eco</button>
  </div>
  ${buildLumenDock(2)}
</div>`,
        css: `
${LUMEN_THEME_CSS}
.s3-head {
  display: flex; align-items: baseline; justify-content: space-between;
  margin-top: 10px;
  flex-shrink: 0;
}
.s3-title { font-size: 28px; font-weight: 700; letter-spacing: -0.035em; line-height: 1.08; }
.s3-indoor { font-size: 13px; color: var(--app-muted); font-weight: 500; }
.s3-body {
  flex: 1; display: flex; flex-direction: column;
  align-items: center; justify-content: center; gap: 22px;
}
.s3-dial {
  position: relative; width: 286px; height: 286px;
  display: flex; align-items: center; justify-content: center;
}
#dialCanvas {
  position: absolute; inset: 0; width: 100%; height: 100%;
  cursor: grab; touch-action: none;
}
.ceramic-disc {
  position: relative; z-index: 2; width: 184px; height: 184px;
  border-radius: 50%; background: var(--app-surface);
  box-shadow: 0 22px 48px rgba(24, 20, 14, 0.095), 0 3px 10px rgba(24, 20, 14, 0.045), inset 0 1px 0 rgba(255,255,255,0.9);
  border: 1px solid var(--app-line);
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  pointer-events: none;
}
.disc-temp { font-size: 46px; font-weight: 700; letter-spacing: -0.045em; line-height: 1; }
.disc-sub { font-size: 12.5px; color: var(--app-muted); margin-top: 7px; font-weight: 500; }
.s3-steppers { display: flex; align-items: center; gap: 26px; }
.cir-step {
  width: 46px; height: 46px; border-radius: 50%;
  border: 1px solid var(--app-line); background: var(--app-surface);
  box-shadow: var(--app-shadow); color: var(--app-ink);
  font-size: 21px; font-weight: 400; line-height: 1;
  display: inline-flex; align-items: center; justify-content: center;
}
.seg-bar {
  padding: 5px; border-radius: 999px; background: var(--app-surface-2);
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px;
  margin-bottom: 18px; flex-shrink: 0;
}
.seg-btn {
  padding: 13px 6px; border-radius: 999px; border: none;
  background: transparent; color: var(--app-muted);
  font-size: 13.5px; font-weight: 600;
  transition: background-color 180ms ease, color 180ms ease, box-shadow 180ms ease;
}
.seg-btn.active {
  background: var(--app-surface); color: var(--app-ink);
  box-shadow: 0 3px 10px rgba(20, 18, 14, 0.08);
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

const MIN_T = 16, MAX_T = 30;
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
    tempSpring.set(MODE_META[mode].def + Math.sin(elapsed * 0.52) * 0.16);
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
  const outerR = Math.min(w, h) * 0.458;
  const start = Math.PI * 0.75, span = Math.PI * 1.5;
  const ratio = FORMA.clamp((t - MIN_T) / (MAX_T - MIN_T), 0, 1);
  const tickColor = MODE_META[mode].color;
  const dark = FORMA.theme === 'dark';

  const halo = ctx.createRadialGradient(cx, cy, outerR * 0.52, cx, cy, outerR * 1.02);
  halo.addColorStop(0, 'rgba(27,133,216,0)');
  halo.addColorStop(0.75, mode === 'Cool' ? 'rgba(27,133,216,0.045)' : mode === 'Heat' ? 'rgba(217,119,6,0.045)' : 'rgba(16,185,129,0.045)');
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
    const inner = outerR - (isHead ? 19 : 11.5);
    const outer = outerR + (isHead ? 3.5 : 0);
    ctx.strokeStyle = isLit ? tickColor : (dark ? 'rgba(255,255,255,0.16)' : 'rgba(20,20,20,0.13)');
    ctx.lineWidth = isHead ? 2.8 : 1.5;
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
  ${buildIosStatusBar()}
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
      <button type="button" id="swLights" class="lumen-toggle on tactile" aria-label="Toggle All Lights"><i></i></button>
    </div>
    <div class="sw-card">
      <div>
        <div class="sw-name">Away Mode</div>
        <div class="sw-sub">Lights off · Climate Eco</div>
      </div>
      <button type="button" id="swAway" class="lumen-toggle tactile" aria-label="Toggle Away Mode"><i></i></button>
    </div>
  </div>
  ${buildLumenDock(3)}
</div>`,
        css: `
${LUMEN_THEME_CSS}
.s4-head {
  display: flex; align-items: baseline; justify-content: space-between;
  margin-top: 10px;
  flex-shrink: 0;
}
.s4-title { font-size: 28px; font-weight: 700; letter-spacing: -0.035em; line-height: 1.08; }
.s4-status { font-size: 13px; color: var(--app-muted); font-weight: 500; }
.s4-hero { margin: 24px 0 22px; flex-shrink: 0; }
.s4-watt { font-size: 52px; font-weight: 700; letter-spacing: -0.045em; line-height: 1; }
.s4-watt small { font-size: 19px; font-weight: 500; color: var(--app-muted); margin-left: 5px; }
.s4-sub { font-size: 13px; color: var(--app-muted); margin-top: 7px; font-weight: 500; }
.chart-card {
  height: 176px; padding: 18px 18px 14px; border-radius: 22px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  box-shadow: var(--app-shadow);
  display: flex; flex-direction: column; flex-shrink: 0;
}
#curveCanvas { flex: 1; min-height: 0; width: 100%; cursor: ew-resize; touch-action: none; }
.chart-axis {
  display: flex; justify-content: space-between;
  font-size: 11px; color: var(--app-muted); margin-top: 10px; font-weight: 500;
}
.switch-stack {
  display: flex; flex-direction: column; gap: 14px;
  margin-top: 18px; flex-shrink: 0;
}
.sw-card {
  padding: 18px 18px; border-radius: 22px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  box-shadow: var(--app-shadow);
  display: flex; align-items: center; justify-content: space-between;
}
.sw-name { font-size: 15.5px; font-weight: 600; letter-spacing: -0.015em; }
.sw-sub { font-size: 12px; color: var(--app-muted); margin-top: 3px; }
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
  ${buildIosStatusBar()}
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
    <button type="button" id="startBtn" class="p1-cta tactile">Start Training</button>
    <button type="button" id="nightBtn" class="p1-icon-btn tactile" aria-label="Sleep Mode">
      <svg viewBox="0 0 24 24"><path d="M20 13.5A8.5 8.5 0 1 1 10.5 4a6.6 6.6 0 0 0 9.5 9.5z"/></svg>
    </button>
  </div>
  ${buildPulseDock(0)}
</div>`,
        css: `
${PULSE_THEME_CSS}
.p1-head {
  display: flex; align-items: center; justify-content: space-between;
  margin-top: 8px;
  flex-shrink: 0;
}
.p1-brand {
  display: inline-flex; align-items: center; gap: 8px;
  font-size: 19px; font-weight: 700; letter-spacing: -0.035em;
}
.em-dot {
  width: 7px; height: 7px; border-radius: 50%;
  background: var(--pulse-em);
  box-shadow: 0 0 10px var(--pulse-em);
}
.p1-pill {
  display: inline-flex; align-items: center; gap: 7px;
  padding: 6px 13px; border-radius: 999px;
  background: rgba(16, 217, 129, 0.12);
  border: 1px solid rgba(16, 217, 129, 0.28);
  font-size: 12px; font-weight: 600; color: var(--app-ink);
}
.p1-stage {
  position: relative; flex: 1; min-height: 280px;
  margin: 4px -22px;
}
#ringCanvas {
  position: absolute; inset: 0; width: 100%; height: 100%;
  cursor: grab; touch-action: none;
}
.p1-stats {
  display: flex; align-items: flex-end; justify-content: space-between;
  margin-bottom: 14px; flex-shrink: 0;
}
.p1-lbl { font-size: 13px; color: var(--app-muted); font-weight: 500; margin-bottom: 4px; }
.p1-big { font-size: 64px; font-weight: 600; letter-spacing: -0.05em; line-height: 0.92; }
.p1-right-metrics { display: flex; gap: 22px; padding-bottom: 4px; }
.p1-m { text-align: right; }
.p1-m b { display: block; font-size: 18px; font-weight: 600; letter-spacing: -0.02em; }
.p1-m span { display: block; font-size: 12px; color: var(--app-muted); margin-top: 2px; }
.p1-grad-line {
  height: 3.5px; width: 100%; border-radius: 999px;
  background: var(--app-surface-2); overflow: hidden;
  margin-bottom: 18px; flex-shrink: 0;
}
.p1-grad-line i {
  display: block; width: 92%; height: 100%; border-radius: 999px;
  background: linear-gradient(90deg, #10d981 0%, #2dd4bf 55%, #38bdf8 100%);
  box-shadow: 0 0 12px rgba(16, 217, 129, 0.55);
}
.p1-actions {
  display: flex; align-items: center; gap: 12px;
  margin-bottom: 18px; flex-shrink: 0;
}
.p1-cta {
  flex: 1; height: 52px; border-radius: 999px; border: none;
  background: var(--pulse-cta-bg); color: var(--pulse-cta-fg);
  font-size: 15px; font-weight: 700; letter-spacing: -0.015em;
}
.p1-icon-btn {
  width: 52px; height: 52px; border-radius: 50%;
  border: 1px solid var(--app-line); background: var(--app-surface);
  color: var(--app-ink); display: inline-flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}
.p1-icon-btn svg {
  width: 20px; height: 20px; stroke: currentColor; fill: none;
  stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round;
}
.p1-icon-btn.active { border-color: var(--pulse-em); color: var(--pulse-em); }
`,
        js: `
const canvas = document.getElementById('ringCanvas');
const ctx = canvas.getContext('2d');
const startBtn = document.getElementById('startBtn');
const nightBtn = document.getElementById('nightBtn');

let yaw = 0.76;
let pitch = 0.16;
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

function titaniumShade(nx, ny, nz, isInner, accentBounce) {
  const len = Math.hypot(nx, ny, nz) || 1;
  const x = nx / len, y = ny / len, z = nz / len;
  // Studio dual-softbox HDRI reflection for satin-brushed Grade-5 Titanium
  // Primary upper-left studio softbox + secondary lower-right rim softbox + deep studio horizon trough
  const vx = 0, vy = 0, vz = 1;
  const ndv = Math.max(0, x * vx + y * vy + z * vz);
  // Reflection vector R = 2*(N.V)*N - V
  const rx = 2 * ndv * x - vx;
  const ry = 2 * ndv * y - vy;
  const rz = 2 * ndv * z - vz;

  // Softbox 1: bright top-left studio strip
  const sb1 = Math.max(0, rx * -0.58 + ry * -0.70 + rz * 0.42);
  // Softbox 2: crisp lower-right secondary catchlight
  const sb2 = Math.max(0, rx * 0.68 + ry * 0.56 + rz * 0.47);
  // Softbox 3: subtle top grazing rim
  const sb3 = Math.max(0, rx * 0.12 + ry * -0.88 + rz * 0.46);
  // Broad diffuse studio fill
  const diff = Math.max(0, x * -0.45 + y * -0.55 + z * 0.70);
  // Fresnel grazing sheen
  const fresnel = Math.pow(1 - ndv, 2.8);

  let lum;
  if (isInner) {
    // Darker brushed cavity with crisp secondary reflections & subtle emerald bounce
    lum = 0.045 + diff * 0.24 + Math.pow(sb1, 4.5) * 0.42 + Math.pow(sb2, 3.2) * 0.36 + fresnel * 0.14;
  } else {
    // High-contrast satin metallic titanium with crisp silver-white specular bands
    const horizonDark = Math.exp(-Math.pow((ry + 0.06) * 3.4, 2)) * 0.16;
    lum = 0.10 + diff * 0.24 + Math.pow(sb1, 5.5) * 0.88 + Math.pow(sb1, 18) * 0.35 + Math.pow(sb2, 6.0) * 0.58 + Math.pow(sb3, 9.0) * 0.32 + fresnel * 0.18 - horizonDark;
  }
  lum = FORMA.clamp(lum, 0.035, 0.985);
  // Natural silver-titanium tint (warm-neutral pearl silver with whisper of emerald inside cavity)
  const em = isInner ? accentBounce * 0.07 : accentBounce * 0.015;
  const r = Math.round(FORMA.clamp(lum * 238, 8, 252));
  const g = Math.round(FORMA.clamp(lum * 241 + em * 190, 10, 255));
  const b = Math.round(FORMA.clamp(lum * 238 + em * 115, 10, 252));
  return 'rgb(' + r + ',' + g + ',' + b + ')';
}

// Precompute smooth 14-point chamfered smart-ring cross-section (rOffset from R_MID, zOffset from 0, normal nr, nz, isInner)
const RING_PROFILE = (() => {
  // Smart ring proportions: slightly crowned satin outer wall, crisp micro-chamfers, smooth comfort-fit concave inner wall
  const pts = [
    // Outer crowned wall (back to front)
    [0.985, -0.82, 0.78, -0.62, false],
    [1.000, -0.52, 0.98, -0.18, false],
    [1.006,  0.00, 1.00,  0.00, false],
    [1.000,  0.52, 0.98,  0.18, false],
    [0.985,  0.82, 0.78,  0.62, false],
    // Front chamfered rim bevel (smoothly curved radial normals so studio light sweeps naturally across rim)
    [0.945,  0.97, 0.52,  0.85, false],
    [0.868,  1.00, 0.22,  0.97, false],
    [0.802,  0.93, -0.45, 0.89, true],
    // Inner comfort-fit wall (front to back)
    [0.778,  0.55, -0.96, 0.26, true],
    [0.770,  0.00, -1.00, 0.00, true],
    [0.778, -0.55, -0.96,-0.26, true],
    // Back chamfered rim bevel
    [0.802, -0.93, -0.45,-0.89, true],
    [0.868, -1.00, 0.22, -0.97, false],
    [0.945, -0.97, 0.52, -0.85, false],
  ];
  return pts;
})();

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
      yaw = 0.76 + Math.sin(elapsed * 0.52) * 0.14;
      pitch = 0.16 + Math.cos(elapsed * 0.40) * 0.05;
    }
  }

  const cx = w * 0.5, cy = h * 0.5;
  const accent = FORMA.params.accent || '#10d981';

  // Soft biometric emerald halo behind & inside the ring cavity
  const bgGlow = ctx.createRadialGradient(cx, cy, 8, cx, cy, Math.min(w, h) * 0.52);
  bgGlow.addColorStop(0, accent + '2e');
  bgGlow.addColorStop(0.45, accent + '12');
  bgGlow.addColorStop(1, accent + '00');
  ctx.fillStyle = bgGlow;
  ctx.fillRect(0, 0, w, h);

  // Delicate tilted 3D orbital telemetry track (back half drawn behind ring, front half drawn after)
  const orbitR = Math.min(w, h) * 0.43;
  const beadAngle = 2.48 + Math.sin(elapsed * 0.45) * 0.12;
  const drawOrbitHalf = (isFront) => {
    ctx.save();
    ctx.translate(cx, cy + 12);
    ctx.rotate(-0.32);
    ctx.strokeStyle = isFront ? 'rgba(210,230,224,0.18)' : 'rgba(210,230,224,0.09)';
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    ctx.ellipse(0, 0, orbitR, orbitR * 0.34, 0, isFront ? 0 : Math.PI, isFront ? Math.PI : Math.PI * 2);
    ctx.stroke();

    const ticks = 96;
    for (let i = 0; i < ticks; i++) {
      const a = (i / ticks) * Math.PI * 2 + elapsed * 0.12;
      const sa = Math.sin(a);
      if ((isFront && sa < 0) || (!isFront && sa >= 0)) continue;
      const ca = Math.cos(a);
      const isMaj = i % 8 === 0;
      const r0 = orbitR - (isMaj ? 2.0 : 0);
      const r1 = orbitR + (isMaj ? 8.5 : 4.2);
      const alpha = isFront ? 0.18 + sa * 0.30 : 0.08 + (1 + sa) * 0.09;
      ctx.strokeStyle = i % 16 === 0 ? accent : 'rgba(218,232,226,' + alpha.toFixed(2) + ')';
      ctx.lineWidth = isMaj ? 1.15 : 0.75;
      ctx.beginPath();
      ctx.moveTo(ca * r0, sa * r0 * 0.34);
      ctx.lineTo(ca * r1, sa * r1 * 0.34);
      ctx.stroke();
    }
    // Luminous emerald orbital telemetry bead on front-left arc
    if (isFront) {
      const bx = Math.cos(beadAngle) * orbitR;
      const by = Math.sin(beadAngle) * orbitR * 0.34;
      const glow = ctx.createRadialGradient(bx, by, 1, bx, by, 22);
      glow.addColorStop(0, '#ecfdf5');
      glow.addColorStop(0.28, accent + 'cc');
      glow.addColorStop(0.65, accent + '36');
      glow.addColorStop(1, accent + '00');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(bx, by, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(bx, by, 3.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  };
  drawOrbitHalf(false);

  // High-resolution smooth beveled 3D Grade-5 Titanium Smart Ring
  const R_OUT = Math.min(w, h) * 0.272;
  const HALF_W = R_OUT * 0.44;
  const SEGS = 88;
  const P_LEN = RING_PROFILE.length;
  const roll = -0.24;
  const fov = 460;

  function project(x0, y0, z0) {
    const [x, y, z] = rot3(x0, y0, z0, pitch, yaw, roll);
    const sc = fov / (fov - z);
    return [cx + x * sc, cy + y * sc, z, sc];
  }

  // Precompute ring grid vertices [SEGS][P_LEN]
  const grid = new Array(SEGS);
  for (let i = 0; i < SEGS; i++) {
    const a = (i / SEGS) * Math.PI * 2;
    const ca = Math.cos(a), sa = Math.sin(a);
    const col = new Array(P_LEN);
    for (let j = 0; j < P_LEN; j++) {
      const pr = RING_PROFILE[j];
      const rad = pr[0] * R_OUT;
      const zz = pr[1] * HALF_W;
      col[j] = project(ca * rad, sa * rad, zz);
    }
    grid[i] = col;
  }

  const faces = [];
  for (let i = 0; i < SEGS; i++) {
    const i1 = (i + 1) % SEGS;
    const am = ((i + 0.5) / SEGS) * Math.PI * 2;
    const cm = Math.cos(am), sm = Math.sin(am);
    for (let j = 0; j < P_LEN; j++) {
      const j1 = (j + 1) % P_LEN;
      const pr0 = RING_PROFILE[j];
      const pr1 = RING_PROFILE[j1];
      const nr = (pr0[2] + pr1[2]) * 0.5;
      const nz = (pr0[3] + pr1[3]) * 0.5;
      const isInner = pr0[4] && pr1[4];

      const n = rot3(cm * nr, sm * nr, nz, pitch, yaw, roll);
      if (n[2] < -0.14) continue;

      const p00 = grid[i][j];
      const p10 = grid[i1][j];
      const p11 = grid[i1][j1];
      const p01 = grid[i][j1];
      const zAvg = (p00[2] + p10[2] + p11[2] + p01[2]) * 0.25;
      const accentBounce = isInner ? Math.max(0, 0.65 - Math.abs(n[1])) : 0.1;

      faces.push({
        z: zAvg,
        pts: [p00, p10, p11, p01],
        col: titaniumShade(n[0], n[1], n[2], isInner, accentBounce),
      });
    }
  }

  // Add 3 sculpted recessed optical PPG sensor bumps nestled along the visible inner cavity wall
  const sensorAngles = [2.15, 2.62, 3.08];
  const sensors = [];
  for (let s = 0; s < sensorAngles.length; s++) {
    const sa = sensorAngles[s];
    const ca = Math.cos(sa), ssa = Math.sin(sa);
    const nIn = rot3(-ca, -ssa, 0, pitch, yaw, roll);
    if (nIn[2] > 0.08) {
      const rad = 0.774 * R_OUT;
      const pt = project(ca * rad, ssa * rad, (s - 1) * HALF_W * 0.14);
      sensors.push({ z: pt[2] + 1.2, pt, n: nIn, idx: s });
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
    ctx.lineWidth = 0.65;
    ctx.stroke();
  }

  // Render embedded dark-sapphire optical PPG sensor domes on top of visible inner cavity
  for (let s = 0; s < sensors.length; s++) {
    const sn = sensors[s];
    const [sx, sy, , sc] = sn.pt;
    const rx = 5.4 * sc, ry = 3.2 * sc;
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(-0.42 + s * 0.26);
    // Metallic bezel housing
    ctx.fillStyle = 'rgba(20, 24, 24, 0.85)';
    ctx.beginPath();
    ctx.ellipse(0, 0, rx + 1.1, ry + 0.8, 0, 0, Math.PI * 2);
    ctx.fill();
    // Glossy obsidian sensor dome
    const domeG = ctx.createRadialGradient(-rx * 0.25, -ry * 0.3, 0.4, 0, 0, rx);
    domeG.addColorStop(0, 'rgba(180, 210, 200, 0.55)');
    domeG.addColorStop(0.35, 'rgba(32, 42, 40, 0.92)');
    domeG.addColorStop(1, 'rgba(10, 14, 14, 0.96)');
    ctx.fillStyle = domeG;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    // Crisp specular pinpoint + whisper of emerald PPG emitter on center sensor
    ctx.fillStyle = sn.idx === 1 ? 'rgba(52, 245, 168, 0.65)' : 'rgba(235, 248, 244, 0.72)';
    ctx.beginPath();
    ctx.arc(-rx * 0.28, -ry * 0.22, 1.05 * sc, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Draw front half of tilted orbital telemetry track overlapping the ring cleanly
  drawOrbitHalf(true);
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
  ${buildIosStatusBar()}
  <header class="p2-head">
    <div class="p2-title">Train</div>
  </header>
  <div class="pulse-seg" id="actSeg">
    <button type="button" class="pulse-seg-btn tactile active" data-act="0">Run</button>
    <button type="button" class="pulse-seg-btn tactile" data-act="1">Cycle</button>
    <button type="button" class="pulse-seg-btn tactile" data-act="2">Lift</button>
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
      <button type="button" class="z-seg tactile" data-z="0" style="background:#8e97a4" aria-label="Zone 1"></button>
      <button type="button" class="z-seg tactile" data-z="1" style="background:#38a7e8" aria-label="Zone 2"></button>
      <button type="button" class="z-seg tactile active" data-z="2" style="background:#10d981" aria-label="Zone 3"></button>
      <button type="button" class="z-seg tactile" data-z="3" style="background:#5a4022" aria-label="Zone 4"></button>
      <button type="button" class="z-seg tactile" data-z="4" style="background:#4b2126" aria-label="Zone 5"></button>
      <div class="z-knob" id="zKnob"></div>
    </div>
  </div>
  <button type="button" id="sessBtn" class="p2-cta tactile">Start Session</button>
  ${buildPulseDock(1)}
</div>`,
        css: `
${PULSE_THEME_CSS}
.p2-head { margin: 10px 0 14px; flex-shrink: 0; }
.p2-title { font-size: 28px; font-weight: 700; letter-spacing: -0.035em; line-height: 1.08; }
.p2-bpm-row {
  display: flex; align-items: center; justify-content: space-between;
  margin-top: 26px; flex-shrink: 0;
}
.p2-bpm-left { display: flex; align-items: baseline; gap: 8px; }
.p2-bpm-left .em-dot { align-self: center; }
.p2-bpm { font-size: 58px; font-weight: 600; letter-spacing: -0.05em; line-height: 0.94; }
.p2-unit { font-size: 16px; color: var(--app-muted); font-weight: 500; }
.p2-zone {
  padding: 7px 14px; border-radius: 999px;
  background: rgba(16, 217, 129, 0.14);
  border: 1px solid rgba(16, 217, 129, 0.32);
  color: var(--pulse-em); font-size: 12px; font-weight: 600;
}
.p2-ecg-wrap {
  position: relative; flex: 0 0 218px;
  margin: 12px -22px 8px;
}
#ecgCanvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.p2-int { margin-bottom: 24px; flex-shrink: 0; }
.p2-int-head {
  display: flex; justify-content: space-between; align-items: center;
  font-size: 13px; color: var(--app-muted); margin-bottom: 12px;
}
.p2-int-head span:last-child { color: var(--app-ink); font-weight: 600; }
.zone-bar {
  position: relative; display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px;
  height: 26px; align-items: center;
}
.z-seg {
  height: 24px; border-radius: 999px; border: none; padding: 0; opacity: 0.9;
}
.z-knob {
  position: absolute; top: 50%; width: 22px; height: 22px;
  border-radius: 50%; background: #ffffff;
  box-shadow: 0 0 14px rgba(16, 217, 129, 0.72), 0 2px 6px rgba(0, 0, 0, 0.45);
  transform: translate(-50%, -50%); pointer-events: none;
  transition: left 220ms cubic-bezier(0.2, 0.9, 0.2, 1);
}
.p2-cta {
  width: 100%; height: 52px; border-radius: 999px; border: none;
  background: var(--pulse-cta-bg); color: var(--pulse-cta-fg);
  font-size: 15px; font-weight: 700; margin-bottom: 48px; flex-shrink: 0;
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
  const amp = h * 0.24;

  // Ambient emerald glow behind waveform
  const mist = ctx.createRadialGradient(w * 0.52, midY, 8, w * 0.52, midY, w * 0.54);
  mist.addColorStop(0, accent + '20');
  mist.addColorStop(0.6, accent + '08');
  mist.addColorStop(1, accent + '00');
  ctx.fillStyle = mist;
  ctx.fillRect(0, 0, w, h);

  // Subtle band-limited dark ECG micro-grid
  const gridTop = midY - amp * 1.15;
  const gridBot = midY + amp * 1.05;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.025)';
  ctx.lineWidth = 0.7;
  const gridStep = 26;
  ctx.beginPath();
  for (let gx = gridStep; gx < w; gx += gridStep) {
    ctx.moveTo(gx, gridTop); ctx.lineTo(gx, gridBot);
  }
  for (let gy = gridTop; gy <= gridBot; gy += gridStep) {
    ctx.moveTo(0, gy); ctx.lineTo(w, gy);
  }
  ctx.stroke();

  // Horizontal stroke gradient fading from left to crisp bright right phosphor tip
  const tipX = w - 18;
  const lineG = ctx.createLinearGradient(0, 0, tipX, 0);
  lineG.addColorStop(0, accent + '06');
  lineG.addColorStop(0.24, accent + '66');
  lineG.addColorStop(0.86, accent);
  lineG.addColorStop(1, '#d1fae5');

  ctx.save();
  ctx.strokeStyle = lineG;
  ctx.lineWidth = 2.0;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.shadowColor = accent;
  ctx.shadowBlur = 10;
  ctx.beginPath();
  let lastY = midY;
  for (let x = 0; x <= tipX; x += 1.25) {
    const phase = (x / tipX) * 2.15 - elapsed * 0.72 * rate;
    const y = midY - ecgSample(phase) * amp;
    if (x === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
    lastY = y;
  }
  ctx.stroke();

  // Luminous leading phosphor dot with outer bloom
  const tipBloom = ctx.createRadialGradient(tipX, lastY, 1, tipX, lastY, 18);
  tipBloom.addColorStop(0, '#ecfdf5');
  tipBloom.addColorStop(0.32, accent + 'aa');
  tipBloom.addColorStop(1, accent + '00');
  ctx.fillStyle = tipBloom;
  ctx.beginPath();
  ctx.arc(tipX, lastY, 18, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.shadowColor = accent;
  ctx.shadowBlur = 14;
  ctx.beginPath();
  ctx.arc(tipX, lastY, 3.6, 0, Math.PI * 2);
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
  ${buildIosStatusBar()}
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
    <button type="button" class="p3-card tactile" data-n="0"><b>Peak</b><span class="tabular">8h 36m</span></button>
    <button type="button" class="p3-card tactile active" data-n="1"><b>Last Night</b><span class="tabular">7h 48m</span></button>
    <button type="button" class="p3-card tactile" data-n="2"><b>Short</b><span class="tabular">5h 42m</span></button>
  </div>
  ${buildPulseDock(2)}
</div>`,
        css: `
${PULSE_THEME_CSS}
.p3-head { margin: 10px 0 8px; flex-shrink: 0; }
.p3-title { font-size: 28px; font-weight: 700; letter-spacing: -0.035em; line-height: 1.08; }
.p3-hero {
  display: flex; align-items: baseline; justify-content: space-between;
  margin-bottom: 18px; flex-shrink: 0;
}
.p3-dur { font-size: 38px; font-weight: 700; letter-spacing: -0.04em; line-height: 1; }
.p3-ready { font-size: 13px; font-weight: 600; color: var(--pulse-em); }
.p3-wave-wrap {
  position: relative; height: 224px; margin: 4px -22px 0; flex-shrink: 0;
}
#sleepCanvas { position: absolute; inset: 0; width: 100%; height: 100%; cursor: ew-resize; touch-action: none; }
.p3-axis {
  display: flex; justify-content: space-between;
  font-size: 11px; color: var(--app-muted); margin-top: 12px; flex-shrink: 0;
}
.p3-stages {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;
  margin: 28px 0 28px; flex-shrink: 0;
}
.p3-st-lbl {
  display: flex; align-items: center; gap: 6px;
  font-size: 13px; color: var(--app-muted); margin-bottom: 6px;
}
.p3-st-lbl i { width: 6px; height: 6px; border-radius: 50%; display: inline-block; }
.p3-st b { font-size: 21px; font-weight: 700; letter-spacing: -0.025em; }
.p3-cards {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;
  margin-bottom: 22px; flex-shrink: 0;
}
.p3-card {
  padding: 16px 8px; border-radius: 18px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  color: var(--app-muted); text-align: center;
  display: flex; flex-direction: column; align-items: center; gap: 4px;
  transition: background-color 180ms ease, color 180ms ease;
}
.p3-card b { font-size: 13.5px; font-weight: 600; color: var(--app-ink); }
.p3-card span { font-size: 11px; }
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

  const BARS = 76;
  const padX = 8;
  const usableW = w - padX * 2;
  const pts = [];

  for (let i = 0; i <= BARS; i++) {
    const t = i / BARS;
    const x = padX + t * usableW;
    // Realistic 3-cycle sleep architecture depth contour (0=Awake top, 1=Deep bottom)
    const cycle1 = Math.exp(-Math.pow((t - 0.19) / 0.13, 2)) * 0.86;
    const cycle2 = Math.exp(-Math.pow((t - 0.50) / 0.115, 2)) * 0.78;
    const cycle3 = Math.exp(-Math.pow((t - 0.79) / 0.095, 2)) * 0.52;
    const ripple = Math.sin(t * 18 + sd + elapsed * 0.65) * 0.036 + Math.cos(t * 31 + sd * 1.4) * 0.02;
    const depth = FORMA.clamp(0.14 + cycle1 + cycle2 + cycle3 + ripple, 0.08, 0.92);
    const y = 12 + depth * (h - 24);
    pts.push({ x, y, depth, t });

    // Smooth curved top envelope + delicate bioluminescent vertical spectral curtain line
    const topY = 8 + Math.pow(Math.abs(t - 0.5) * 1.4, 1.8) * 12;
    const barG = ctx.createLinearGradient(0, topY, 0, y);
    const isDeep = depth > 0.60;
    const isRem = depth > 0.38 && !isDeep;
    const colBot = isDeep ? accent : isRem ? '#2dd4bf' : '#38bdf8';
    const colMid = isDeep ? 'rgba(16, 217, 129, 0.34)' : isRem ? 'rgba(45, 212, 191, 0.28)' : 'rgba(56, 189, 248, 0.28)';
    barG.addColorStop(0, 'rgba(0, 0, 0, 0)');
    barG.addColorStop(0.45, colMid);
    barG.addColorStop(1, colBot);
    ctx.strokeStyle = barG;
    ctx.lineWidth = Math.max(1.0, usableW / BARS - 1.55);
    ctx.beginPath();
    ctx.moveTo(x, topY);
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
  ${buildIosStatusBar()}
  <header class="p4-head">
    <div class="p4-title">Trends</div>
  </header>
  <div class="pulse-seg" id="metricSeg">
    <button type="button" class="pulse-seg-btn tactile active" data-m="0">Readiness</button>
    <button type="button" class="pulse-seg-btn tactile" data-m="1">HRV</button>
    <button type="button" class="pulse-seg-btn tactile" data-m="2">Strain</button>
  </div>
  <div class="p4-hero">
    <div class="p4-val tabular" id="dayVal">92</div>
    <div class="p4-day" id="dayLbl">Today</div>
  </div>
  <div class="p4-chart">
    <canvas id="trendCanvas"></canvas>
  </div>
  <div class="p4-days" id="daysRow">
    <button type="button" class="d-btn tactile" data-d="0">M</button>
    <button type="button" class="d-btn tactile" data-d="1">T</button>
    <button type="button" class="d-btn tactile" data-d="2">W</button>
    <button type="button" class="d-btn tactile" data-d="3">T</button>
    <button type="button" class="d-btn tactile" data-d="4">F</button>
    <button type="button" class="d-btn tactile" data-d="5">S</button>
    <button type="button" class="d-btn tactile active" data-d="6">S</button>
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
.p4-head { margin: 10px 0 14px; flex-shrink: 0; }
.p4-title { font-size: 28px; font-weight: 700; letter-spacing: -0.035em; line-height: 1.08; }
.p4-hero {
  display: flex; align-items: baseline; justify-content: space-between;
  margin: 26px 0 20px; flex-shrink: 0;
}
.p4-val { font-size: 46px; font-weight: 700; letter-spacing: -0.045em; line-height: 1; }
.p4-day { font-size: 13px; color: var(--app-muted); font-weight: 500; }
.p4-chart { position: relative; height: 224px; flex-shrink: 0; }
#trendCanvas { position: absolute; inset: 0; width: 100%; height: 100%; cursor: pointer; }
.p4-days {
  display: grid; grid-template-columns: repeat(7, 1fr); gap: 8px;
  margin: 14px 0 32px; flex-shrink: 0;
}
.d-btn {
  height: 28px; width: 28px; margin: 0 auto; border-radius: 8px;
  border: none; background: transparent; color: var(--app-muted);
  font-size: 12px; font-weight: 600;
  display: inline-flex; align-items: center; justify-content: center;
}
.d-btn.active {
  background: var(--pulse-cta-bg); color: var(--pulse-cta-fg); font-weight: 700;
}
.p4-foot {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;
  margin-bottom: 18px; flex-shrink: 0;
}
.p4-stat span { display: block; font-size: 12.5px; color: var(--app-muted); margin-bottom: 4px; }
.p4-stat b { font-size: 21px; font-weight: 700; letter-spacing: -0.025em; }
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
  { vals: [80, 86, 74, 88, 95, 86, 92], max: 122, avg: '88', peak: '95', str: '14d', unit: '' },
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
    ctx.fillStyle = dark ? 'rgba(255,255,255,0.036)' : 'rgba(13,18,21,0.06)';
    ctx.beginPath();
    ctx.roundRect(x, 4, colW, h - 4, 6);
    ctx.fill();

    // Deep moody luminous emerald vertical fill fading cleanly to OLED black
    const g = ctx.createLinearGradient(0, y, 0, h);
    g.addColorStop(0, isSel ? accent + 'a6' : accent + '58');
    g.addColorStop(0.45, isSel ? accent + '52' : accent + '28');
    g.addColorStop(0.85, isSel ? accent + '18' : accent + '0c');
    g.addColorStop(1, accent + '00');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.roundRect(x, y, colW, bh, [4, 4, 5, 5]);
    ctx.fill();

    // Crisp luminous top edge cap
    ctx.save();
    ctx.fillStyle = isSel ? '#f0fdf4' : '#34d399';
    ctx.shadowColor = isSel ? '#a7f3d0' : accent;
    ctx.shadowBlur = isSel ? 12 : 6;
    ctx.beginPath();
    ctx.roundRect(x + 0.5, y, colW - 1, 2.3, 1.5);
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
  ${buildIosStatusBar()}
  <header class="k1-head">
    <div class="k1-title">Yirgacheffe</div>
    <div class="k1-temp"><i class="k-dot"></i><span class="tabular">93°</span></div>
  </header>
  <div class="k1-spacer" id="pourTap"></div>
  <div class="k1-bottom">
    <div class="k1-weight-row">
      <div class="k1-grams tabular"><span id="gramTxt">240</span>g</div>
      <div class="k1-dose">
        <button type="button" id="doseDown" class="k-step tactile" aria-label="Decrease dose">−</button>
        <span class="tabular" id="doseTxt">15g</span>
        <button type="button" id="doseUp" class="k-step tactile" aria-label="Increase dose">+</button>
      </div>
    </div>
    <button type="button" id="pourBtn" class="k1-bar tactile">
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
  margin-top: 10px;
  flex-shrink: 0;
}
.k1-title { font-size: 25px; font-weight: 700; letter-spacing: -0.035em; line-height: 1.08; }
.k1-temp {
  display: inline-flex; align-items: center; gap: 7px;
  padding: 7px 14px; border-radius: 999px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  box-shadow: 0 4px 12px rgba(28, 20, 12, 0.06);
  font-size: 13px; font-weight: 600;
}
.k-dot {
  width: 6px; height: 6px; border-radius: 50%;
  background: #df7d24; display: inline-block;
}
.k1-spacer { position: relative; z-index: 3; flex: 1; cursor: pointer; }
.k1-bottom {
  position: relative; z-index: 4;
  display: flex; flex-direction: column; gap: 16px;
  margin-bottom: 18px; flex-shrink: 0;
}
.k1-weight-row {
  display: flex; align-items: center; justify-content: space-between;
}
.k1-grams { font-size: 46px; font-weight: 700; letter-spacing: -0.045em; line-height: 1; }
.k1-dose { display: flex; align-items: center; gap: 12px; font-size: 14px; font-weight: 600; }
.k-step {
  width: 32px; height: 32px; border-radius: 50%;
  border: 1px solid var(--app-line); background: var(--app-surface-2);
  color: var(--app-ink); font-size: 18px; line-height: 1;
  display: inline-flex; align-items: center; justify-content: center;
}
.k1-bar {
  position: relative; width: 100%; height: 52px; border-radius: 999px;
  border: none; background: #1e1611; overflow: hidden;
  display: flex; align-items: center; justify-content: center;
  padding: 0;
}
.k1-bar-fill {
  position: absolute; left: 0; top: 0; bottom: 0; width: 82%;
  background: linear-gradient(90deg, #5c2e10 0%, #86471c 100%);
  pointer-events: none;
}
.k1-bar-lbl {
  position: relative; z-index: 2;
  display: inline-flex; align-items: center; gap: 8px;
  color: #fff8f0; font-size: 14px; font-weight: 600;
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
let progress = 0.64;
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

  // Soft warm golden morning light wash in upper right
  const sun = ctx.createRadialGradient(w * 0.78, h * 0.14, 10, w * 0.68, h * 0.25, w * 0.96);
  sun.addColorStop(0, dark ? 'rgba(228,148,74,0.18)' : 'rgba(246,198,140,0.48)');
  sun.addColorStop(0.52, dark ? 'rgba(228,148,74,0.06)' : 'rgba(249,224,188,0.20)');
  sun.addColorStop(1, 'rgba(250,247,242,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, w, h * 0.68);

  const cx = w * 0.46;
  const coneTopY = h * 0.268;
  const coneBotY = h * 0.415;
  const serverTopY = h * 0.435;
  const serverBotY = h * 0.642;
  const srvW = w * 0.375;

  // 1. Soft studio floor contact shadow + warm amber glass caustic bounce
  const sh = ctx.createRadialGradient(cx, serverBotY + 6, 4, cx, serverBotY + 6, srvW * 0.96);
  sh.addColorStop(0, dark ? 'rgba(0,0,0,0.68)' : 'rgba(64,38,16,0.24)');
  sh.addColorStop(0.52, dark ? 'rgba(0,0,0,0.28)' : 'rgba(72,44,18,0.09)');
  sh.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = sh;
  ctx.beginPath();
  ctx.ellipse(cx, serverBotY + 6.5, srvW * 0.86, 11.5, 0, 0, Math.PI * 2);
  ctx.fill();

  const caustic = ctx.createRadialGradient(cx, serverBotY + 6, 2, cx, serverBotY + 6, srvW * 0.56);
  caustic.addColorStop(0, 'rgba(218, 122, 36, 0.24)');
  caustic.addColorStop(1, 'rgba(218, 122, 36, 0)');
  ctx.fillStyle = caustic;
  ctx.beginPath();
  ctx.ellipse(cx, serverBotY + 6, srvW * 0.52, 7.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // 2. Delicate rising steam wisps above V60
  ctx.save();
  ctx.filter = 'blur(3.5px)';
  for (let i = 0; i < 3; i++) {
    const sx = cx + (i - 1) * 14;
    const phase = (elapsed * 0.45 + i * 0.33) % 1;
    const alpha = Math.sin(phase * Math.PI) * (dark ? 0.14 : 0.28);
    ctx.strokeStyle = 'rgba(255,252,246,' + alpha.toFixed(3) + ')';
    ctx.lineWidth = 4.5 + phase * 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(sx, coneTopY - 4 - phase * 16);
    ctx.bezierCurveTo(
      sx - 7 + Math.sin(elapsed * 1.2 + i) * 4, coneTopY - 20 - phase * 22,
      sx + 7, coneTopY - 38 - phase * 24,
      sx - 2, coneTopY - 54 - phase * 26
    );
    ctx.stroke();
  }
  ctx.restore();

  // 3. Borosilicate Glass Carafe C-handle (right side with crystal glass inner reflection)
  ctx.save();
  ctx.strokeStyle = dark ? 'rgba(235,230,224,0.34)' : 'rgba(138,128,118,0.34)';
  ctx.lineWidth = 8.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx + srvW * 0.48, serverTopY + 13);
  ctx.bezierCurveTo(
    cx + srvW * 0.90, serverTopY + 10,
    cx + srvW * 0.90, serverBotY - 12,
    cx + srvW * 0.50, serverBotY - 16
  );
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.85)';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.restore();

  // 4. Carafe borosilicate glass body path (with refined pouring spout lip on upper left)
  function carafePath() {
    ctx.beginPath();
    ctx.moveTo(cx - srvW * 0.55, serverTopY - 1);
    ctx.quadraticCurveTo(cx - srvW * 0.46, serverTopY + 5, cx - srvW * 0.47, serverTopY + 12);
    ctx.bezierCurveTo(cx - srvW * 0.56, serverTopY + 34, cx - srvW * 0.57, serverBotY - 16, cx - srvW * 0.46, serverBotY - 3);
    ctx.quadraticCurveTo(cx - srvW * 0.38, serverBotY + 6, cx, serverBotY + 6);
    ctx.quadraticCurveTo(cx + srvW * 0.38, serverBotY + 6, cx + srvW * 0.46, serverBotY - 3);
    ctx.bezierCurveTo(cx + srvW * 0.57, serverBotY - 16, cx + srvW * 0.56, serverTopY + 34, cx + srvW * 0.47, serverTopY + 12);
    ctx.quadraticCurveTo(cx + srvW * 0.46, serverTopY + 5, cx + srvW * 0.50, serverTopY);
    ctx.closePath();
  }

  // Translucent crystal glass tint & internal coffee volume
  ctx.save();
  carafePath();
  const glassTint = ctx.createLinearGradient(cx - srvW * 0.54, 0, cx + srvW * 0.54, 0);
  glassTint.addColorStop(0, dark ? 'rgba(255,255,255,0.16)' : 'rgba(205,198,188,0.34)');
  glassTint.addColorStop(0.14, 'rgba(255,255,255,0.28)');
  glassTint.addColorStop(0.32, 'rgba(255,255,255,0.04)');
  glassTint.addColorStop(0.76, 'rgba(255,255,255,0.04)');
  glassTint.addColorStop(0.90, 'rgba(255,255,255,0.22)');
  glassTint.addColorStop(1, dark ? 'rgba(255,255,255,0.16)' : 'rgba(195,188,178,0.38)');
  ctx.fillStyle = glassTint;
  ctx.fill();
  ctx.clip();

  // 5. Brewed Translucent Amber-Mahogany Coffee inside glass server
  const liqH = (serverBotY - serverTopY) * (0.45 + progress * 0.22);
  const liqY = serverBotY + 5 - liqH;
  const liqG = ctx.createLinearGradient(0, liqY, 0, serverBotY + 6);
  liqG.addColorStop(0, '#d27322');
  liqG.addColorStop(0.24, '#9e430e');
  liqG.addColorStop(0.68, '#541e06');
  liqG.addColorStop(0.90, '#3a1303');
  liqG.addColorStop(1, '#b85a18'); // warm refractive bottom glass caustic
  ctx.fillStyle = liqG;
  ctx.fillRect(cx - srvW, liqY, srvW * 2, liqH + 8);

  // Warm backlit amber transmission glow inside center-right of liquid
  const transG = ctx.createRadialGradient(cx + srvW * 0.10, liqY + liqH * 0.45, 2, cx + srvW * 0.08, liqY + liqH * 0.5, srvW * 0.42);
  transG.addColorStop(0, 'rgba(236, 134, 42, 0.34)');
  transG.addColorStop(1, 'rgba(236, 134, 42, 0)');
  ctx.fillStyle = transG;
  ctx.fillRect(cx - srvW, liqY, srvW * 2, liqH + 8);

  // Subtle shadow cast by V60 flange onto upper glass walls
  const neckSh = ctx.createLinearGradient(0, serverTopY, 0, serverTopY + 16);
  neckSh.addColorStop(0, 'rgba(54, 38, 22, 0.22)');
  neckSh.addColorStop(1, 'rgba(54, 38, 22, 0)');
  ctx.fillStyle = neckSh;
  ctx.fillRect(cx - srvW, serverTopY, srvW * 2, 16);

  // Glossy coffee meniscus surface ellipse + golden rim highlight + expanding ripples
  const menG = ctx.createRadialGradient(cx + 6, liqY - 1, 2, cx, liqY, srvW * 0.50);
  menG.addColorStop(0, '#e8953d');
  menG.addColorStop(0.55, '#c96b1f');
  menG.addColorStop(1, '#8c3b0e');
  ctx.fillStyle = menG;
  ctx.beginPath();
  ctx.ellipse(cx, liqY, srvW * 0.49, 5.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 228, 184, 0.48)';
  ctx.lineWidth = 0.85;
  ctx.stroke();

  for (let i = ripples.length - 1; i >= 0; i--) {
    ripples[i].r += dt * 18 * flow;
    ripples[i].a -= dt * 0.82 * flow;
    if (ripples[i].a <= 0 || ripples[i].r > srvW * 0.42) { ripples.splice(i, 1); continue; }
    ctx.strokeStyle = 'rgba(255, 232, 192,' + ripples[i].a.toFixed(3) + ')';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.ellipse(cx, liqY, ripples[i].r, ripples[i].r * 0.24, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Live glossy amber coffee stream dripping from V60 tip into carafe
  if (pouring) {
    const streamW = 2.3 + Math.sin(elapsed * 9) * 0.3;
    const stG = ctx.createLinearGradient(0, coneBotY + 12, 0, liqY);
    stG.addColorStop(0, '#6e2b08');
    stG.addColorStop(0.50, '#c8661a');
    stG.addColorStop(1, '#f0a24c');
    ctx.strokeStyle = stG;
    ctx.lineWidth = streamW;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, coneBotY + 11);
    ctx.lineTo(cx, liqY);
    ctx.stroke();
    // Specular highlight thread along stream
    ctx.strokeStyle = 'rgba(255,244,224,0.52)';
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.moveTo(cx + 0.5, coneBotY + 13);
    ctx.lineTo(cx + 0.5, liqY - 1);
    ctx.stroke();
  }

  // Curved borosilicate specular reflections along left & right glass shoulders
  const specL = ctx.createLinearGradient(cx - srvW * 0.44, 0, cx - srvW * 0.34, 0);
  specL.addColorStop(0, 'rgba(255,255,255,0)');
  specL.addColorStop(0.45, 'rgba(255,253,248,0.48)');
  specL.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = specL;
  ctx.beginPath();
  ctx.moveTo(cx - srvW * 0.43, serverTopY + 10);
  ctx.quadraticCurveTo(cx - srvW * 0.49, (serverTopY + serverBotY) * 0.55, cx - srvW * 0.40, serverBotY - 6);
  ctx.lineTo(cx - srvW * 0.33, serverBotY - 6);
  ctx.quadraticCurveTo(cx - srvW * 0.42, (serverTopY + serverBotY) * 0.55, cx - srvW * 0.36, serverTopY + 10);
  ctx.closePath();
  ctx.fill();

  const specR = ctx.createLinearGradient(cx + srvW * 0.33, 0, cx + srvW * 0.44, 0);
  specR.addColorStop(0, 'rgba(255,255,255,0)');
  specR.addColorStop(0.55, 'rgba(255,253,248,0.34)');
  specR.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = specR;
  ctx.beginPath();
  ctx.moveTo(cx + srvW * 0.34, serverTopY + 10);
  ctx.quadraticCurveTo(cx + srvW * 0.42, (serverTopY + serverBotY) * 0.55, cx + srvW * 0.34, serverBotY - 6);
  ctx.lineTo(cx + srvW * 0.41, serverBotY - 6);
  ctx.quadraticCurveTo(cx + srvW * 0.49, (serverTopY + serverBotY) * 0.55, cx + srvW * 0.41, serverTopY + 10);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Double-edge borosilicate glass rim & outer wall contour
  carafePath();
  ctx.strokeStyle = dark ? 'rgba(255,255,255,0.26)' : 'rgba(116,104,92,0.26)';
  ctx.lineWidth = 1.25;
  ctx.stroke();

  // 6. Matte Ivory Stoneware V60 Flange Disc with realistic bevel & shadow
  const flW = srvW * 0.565;
  ctx.fillStyle = dark ? '#36302a' : '#cfc5b7';
  ctx.beginPath();
  ctx.ellipse(cx, coneBotY + 11.5, flW, 5.8, 0, 0, Math.PI * 2);
  ctx.fill();
  const flTop = ctx.createLinearGradient(cx - flW, coneBotY + 8, cx + flW, coneBotY + 8);
  flTop.addColorStop(0, dark ? '#b8afa2' : '#ded6c9');
  flTop.addColorStop(0.32, '#f4efe7');
  flTop.addColorStop(0.66, '#fffdf9');
  flTop.addColorStop(1, dark ? '#9a9082' : '#d7cec0');
  ctx.fillStyle = flTop;
  ctx.beginPath();
  ctx.ellipse(cx, coneBotY + 9, flW, 5.4, 0, 0, Math.PI * 2);
  ctx.fill();

  // 7. Sculpted Spiral-Fluted Matte Ivory Ceramic V60 Cone Dripper
  const topW = srvW * 0.635;
  const botW = srvW * 0.245;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx - topW, coneTopY);
  ctx.lineTo(cx - botW, coneBotY + 8);
  ctx.ellipse(cx, coneBotY + 8, botW, 3.8, 0, Math.PI, 0, true);
  ctx.lineTo(cx + topW, coneTopY);
  ctx.closePath();

  // Warm directional stoneware studio shading (lit softly from upper-right)
  const cerG = ctx.createLinearGradient(cx - topW, coneTopY, cx + topW, coneBotY);
  cerG.addColorStop(0, '#c2b8aa');
  cerG.addColorStop(0.22, '#dcd4c8');
  cerG.addColorStop(0.50, '#eee8de');
  cerG.addColorStop(0.76, '#f8f4ed');
  cerG.addColorStop(0.92, '#dfd7ca');
  cerG.addColorStop(1, '#c4b9aa');
  ctx.fillStyle = cerG;
  ctx.fill();

  // Sculpted diagonal spiral stoneware flutes + soft lathe shading inside cone
  ctx.clip();
  for (let i = -3; i <= 4; i++) {
    const xTop = cx + i * (topW * 0.29);
    const xBot = cx + (i - 0.85) * (botW * 0.42);
    // Soft shadow edge of flute
    ctx.strokeStyle = 'rgba(128, 114, 98, 0.14)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(xTop, coneTopY + 2);
    ctx.quadraticCurveTo((xTop + xBot) * 0.5 - 5, (coneTopY + coneBotY) * 0.54, xBot, coneBotY + 9);
    ctx.stroke();
    // Bright highlight ridge beside flute
    ctx.strokeStyle = 'rgba(255, 253, 248, 0.52)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(xTop + 2.2, coneTopY + 2);
    ctx.quadraticCurveTo((xTop + xBot) * 0.5 - 2.8, (coneTopY + coneBotY) * 0.54, xBot + 1.8, coneBotY + 9);
    ctx.stroke();
  }
  // Subtle bottom occlusion shadow where cone meets flange
  const baseOcc = ctx.createLinearGradient(0, coneBotY - 6, 0, coneBotY + 10);
  baseOcc.addColorStop(0, 'rgba(96,82,66,0)');
  baseOcc.addColorStop(1, 'rgba(96,82,66,0.16)');
  ctx.fillStyle = baseOcc;
  ctx.fillRect(cx - topW, coneBotY - 6, topW * 2, 18);
  ctx.restore();

  // Warm recessed ceramic cone interior + crisp glazed porcelain rim
  const inG = ctx.createRadialGradient(cx + 8, coneTopY, 2, cx, coneTopY, topW);
  inG.addColorStop(0, '#9a8e80');
  inG.addColorStop(0.65, '#bfb4a5');
  inG.addColorStop(1, '#dcd3c6');
  ctx.fillStyle = inG;
  ctx.beginPath();
  ctx.ellipse(cx, coneTopY, topW, 8.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#fbf8f3';
  ctx.lineWidth = 2.2;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(136,122,106,0.18)';
  ctx.lineWidth = 0.7;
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
  ${buildIosStatusBar()}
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
    <button type="button" id="nextBtn" class="k2-next tactile">Next →</button>
  </div>
  ${buildKohiNav(1)}
</div>`,
        css: `
${KOHI_THEME_CSS}
.k2-head {
  display: flex; align-items: center; justify-content: space-between;
  margin-top: 10px;
  flex-shrink: 0;
}
.k2-title { font-size: 25px; font-weight: 700; letter-spacing: -0.035em; line-height: 1.08; }
.k2-dots { display: flex; align-items: center; gap: 6px; }
.k2-dots i {
  width: 5px; height: 5px; border-radius: 999px;
  background: var(--app-muted); opacity: 0.45;
  transition: width 220ms ease, opacity 220ms ease, background-color 220ms ease;
}
.k2-dots i.on { width: 18px; background: var(--app-ink); opacity: 1; }
.k2-deck {
  position: relative; flex: 1;
  display: flex; align-items: center; justify-content: center;
  margin: 12px 0;
}
.deck-back {
  position: absolute; width: 300px; height: 356px; border-radius: 28px;
  background: linear-gradient(145deg, #c8bfb0 0%, #b3a796 100%);
  transform: rotate(5.8deg) translate(11px, 6px);
  box-shadow: 0 18px 36px rgba(32, 24, 16, 0.12);
}
.deck-front {
  position: relative; z-index: 2; width: 308px; height: 364px;
  border-radius: 28px; overflow: hidden; cursor: pointer;
  box-shadow: 0 24px 48px rgba(32, 24, 16, 0.18), 0 4px 12px rgba(32, 24, 16, 0.08);
  transition: transform 280ms cubic-bezier(0.2, 0.9, 0.2, 1);
  will-change: transform;
}
#beansCanvas { width: 100%; height: 100%; display: block; }
.k2-foot {
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 18px; flex-shrink: 0;
}
.k2-name { font-size: 22px; font-weight: 700; letter-spacing: -0.025em; }
.k2-spec { font-size: 13px; color: var(--app-muted); margin-top: 3px; }
.k2-next {
  padding: 13px 24px; border-radius: 999px; border: none;
  background: var(--kohi-dark); color: var(--app-bg);
  font-size: 14px; font-weight: 600;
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

  // 1. Honed fine-pored Roman travertine limestone slab (no harsh stripes)
  const stone = ctx.createLinearGradient(0, 0, w, h);
  stone.addColorStop(0, '#eae3d8');
  stone.addColorStop(0.45, '#ddd4c5');
  stone.addColorStop(1, '#c9bcab');
  ctx.fillStyle = stone;
  ctx.fillRect(0, 0, w, h);

  // Subtle organic mineral cloud patches & fine travertine pores
  for (let i = 0; i < 12; i++) {
    const px = rand(i * 5.1 + 1) * w;
    const py = rand(i * 5.1 + 2) * h;
    const pr = 26 + rand(i * 5.1 + 3) * 44;
    const cg = ctx.createRadialGradient(px, py, 2, px, py, pr);
    cg.addColorStop(0, i % 2 === 0 ? 'rgba(255,251,244,0.16)' : 'rgba(138,122,102,0.08)');
    cg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = cg;
    ctx.fillRect(px - pr, py - pr, pr * 2, pr * 2);
  }
  for (let i = 0; i < 64; i++) {
    const px = rand(i * 9.7 + 4) * w;
    const py = rand(i * 9.7 + 5) * h;
    const pw = 1.4 + rand(i * 9.7 + 6) * 4.2;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(255,252,246,0.22)' : 'rgba(120,104,86,0.11)';
    ctx.beginPath();
    ctx.ellipse(px, py, pw, 0.8 + rand(i + 1) * 0.8, 0.12, 0, Math.PI * 2);
    ctx.fill();
  }

  // Warm diagonal afternoon window sunlight band across center-right of stone
  const light = ctx.createLinearGradient(w * 0.08, 0, w * 0.92, h);
  light.addColorStop(0, 'rgba(82,66,50,0.18)');
  light.addColorStop(0.28, 'rgba(255,249,238,0.44)');
  light.addColorStop(0.62, 'rgba(255,246,232,0.26)');
  light.addColorStop(1, 'rgba(78,62,46,0.26)');
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, w, h);

  // Soft dappled afternoon botanical leaf shadow drifting gently across top-left
  const drift = Math.sin(elapsed * 0.6) * 2.2;
  ctx.save();
  ctx.filter = 'blur(7px)';
  ctx.fillStyle = 'rgba(64,48,34,0.24)';
  ctx.beginPath();
  ctx.moveTo(-10 + drift, -8);
  ctx.quadraticCurveTo(36 + drift, 12, 74 + drift, 34);
  ctx.quadraticCurveTo(50 + drift, 48, 22 + drift, 38);
  ctx.quadraticCurveTo(48 + drift, 64, 62 + drift, 86);
  ctx.quadraticCurveTo(26 + drift, 80, -8 + drift, 52);
  ctx.closePath();
  ctx.fill();
  // Secondary soft frond shadow along upper-right corner
  ctx.fillStyle = 'rgba(64,48,34,0.12)';
  ctx.beginPath();
  ctx.ellipse(w * 0.86 + drift * 0.6, h * 0.14, 34, 14, -0.45, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 2. Natural cluster of 26 sculptural 3D roasted Arabica coffee beans
  const o = ORIGINS[idx];
  const count = 26;
  const beans = [];
  for (let i = 0; i < count; i++) {
    const s = o.seed + i * 7.31;
    // Organic dense center cluster with a few scattered edge beans
    const rad = Math.pow(rand(s), 0.68) * w * 0.36;
    const ang = rand(s + 1.4) * Math.PI * 2;
    const bx = w * 0.50 + Math.cos(ang) * rad;
    const by = h * 0.52 + Math.sin(ang) * rad * 0.94;
    const rot = rand(s + 2.8) * Math.PI * 2;
    const rx = 12.2 + rand(s + 4.1) * 3.8;
    const ry = rx * (0.66 + rand(s + 5.2) * 0.08);
    beans.push({ bx, by, rot, rx, ry });
  }
  // Pass 1: Soft directional cast shadows onto travertine stone
  ctx.save();
  ctx.filter = 'blur(2.4px)';
  for (let i = 0; i < beans.length; i++) {
    const b = beans[i];
    ctx.fillStyle = 'rgba(40, 24, 12, 0.30)';
    ctx.beginPath();
    ctx.ellipse(b.bx + 4.2, b.by + 5.0, b.rx * 0.98, b.ry * 0.92, b.rot, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Pass 2: Crisp 3D roasted beans with specular oil sheen & curved S-cleft chaff
  for (let i = 0; i < beans.length; i++) {
    const b = beans[i];
    ctx.save();
    ctx.translate(b.bx, b.by);
    // Tight contact occlusion shadow directly under bean
    ctx.fillStyle = 'rgba(26, 14, 6, 0.38)';
    ctx.beginPath();
    ctx.ellipse(1.2, 1.8, b.rx * 0.96, b.ry * 0.90, b.rot, 0, Math.PI * 2);
    ctx.fill();

    ctx.rotate(b.rot);
    const bg = ctx.createRadialGradient(-b.rx * 0.28, -b.ry * 0.34, 0.8, 0, 0, b.rx * 1.18);
    bg.addColorStop(0, o.roast[0]);
    bg.addColorStop(0.48, o.roast[1]);
    bg.addColorStop(0.86, o.roast[2]);
    bg.addColorStop(1, '#190b04');
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.ellipse(0, 0, b.rx, b.ry, 0, 0, Math.PI * 2);
    ctx.fill();

    // Subtle warm roasted-oil specular catchlight on upper-left crown
    ctx.fillStyle = 'rgba(255, 224, 188, 0.20)';
    ctx.beginPath();
    ctx.ellipse(-b.rx * 0.28, -b.ry * 0.32, b.rx * 0.36, b.ry * 0.22, -0.2, 0, Math.PI * 2);
    ctx.fill();

    // Characteristic curved S-center crease + warm pale silverskin chaff line
    ctx.strokeStyle = 'rgba(16, 7, 2, 0.78)';
    ctx.lineWidth = 1.35;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-b.rx * 0.80, 0.5);
    ctx.bezierCurveTo(-b.rx * 0.26, -1.9, b.rx * 0.26, 1.9, b.rx * 0.80, -0.5);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(232, 188, 138, 0.42)';
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.moveTo(-b.rx * 0.68, -0.4);
    ctx.bezierCurveTo(-b.rx * 0.22, -2.5, b.rx * 0.22, 1.0, b.rx * 0.68, -1.1);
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
  ${buildIosStatusBar()}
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
  margin-top: 10px;
  flex-shrink: 0;
}
.k3-title { font-size: 25px; font-weight: 700; letter-spacing: -0.035em; line-height: 1.08; }
.k3-origin { font-size: 13.5px; color: var(--app-muted); font-weight: 500; }
.k3-stage {
  flex: 1; display: flex; align-items: center; justify-content: center;
}
.porcelain-cup {
  position: relative; width: 316px; height: 316px;
  border-radius: 50%; padding: 11px;
  background: linear-gradient(145deg, #ffffff 0%, #efebe4 100%);
  box-shadow: 0 28px 56px rgba(38, 24, 12, 0.16), 0 5px 14px rgba(38, 24, 12, 0.07);
  cursor: grab; touch-action: none;
}
#swirlCanvas {
  width: 100%; height: 100%; border-radius: 50%; display: block;
}
.k3-foot {
  display: flex; align-items: baseline; justify-content: space-between;
  margin-bottom: 18px; flex-shrink: 0;
}
.k3-note { font-size: 24px; font-weight: 700; letter-spacing: -0.025em; }
.k3-spec { font-size: 16.5px; font-weight: 600; color: var(--kohi-accent); }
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
    pxS.set(-0.24 + Math.cos(elapsed * 0.52) * 0.10);
    pyS.set(-0.22 + Math.sin(elapsed * 0.42) * 0.10);
  }
  const px = pxS.step(dt), py = pyS.step(dt);

  let best = REGIONS[0], bestD = 99;
  for (const reg of REGIONS) {
    const d = Math.hypot(px - reg.x, py - reg.y);
    if (d < bestD) { bestD = d; best = reg; }
  }
  noteTxt.textContent = best.name;
  tasteSpec.textContent = best.spec;

  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(rect.width, 220), h = Math.max(rect.height, 220);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const cx = w / 2, cy = h / 2, R = w / 2;
  const rx = cx + px * R * 0.72;
  const ry = cy + py * R * 0.72;

  // Luminous golden-honey to rich chestnut-caramel crema radial fill
  const crema = ctx.createRadialGradient(rx * 0.65 + cx * 0.35, ry * 0.65 + cy * 0.35, 8, cx, cy, R * 1.04);
  crema.addColorStop(0, '#dfa04a');
  crema.addColorStop(0.36, '#b9782e');
  crema.addColorStop(0.70, '#854e1d');
  crema.addColorStop(0.92, '#5a3111');
  crema.addColorStop(1, '#3d1e08');
  ctx.fillStyle = crema;
  ctx.fillRect(0, 0, w, h);

  // Subtle inner porcelain cup lip occlusion shadow
  const rimSh = ctx.createRadialGradient(cx, cy, R * 0.80, cx, cy, R);
  rimSh.addColorStop(0, 'rgba(0,0,0,0)');
  rimSh.addColorStop(1, 'rgba(24,10,2,0.34)');
  ctx.fillStyle = rimSh;
  ctx.fillRect(0, 0, w, h);

  // Delicate organic topographic swirl contour lines warped smoothly around probe
  const rings = 7;
  for (let k = 1; k <= rings; k++) {
    const baseR = (k / (rings + 0.35)) * R * 1.08;
    ctx.strokeStyle = 'rgba(255, 246, 228,' + (0.34 - k * 0.025).toFixed(3) + ')';
    ctx.lineWidth = 1.15;
    ctx.beginPath();
    const steps = 72;
    for (let i = 0; i <= steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      const wobble =
        Math.sin(a * 3 + elapsed * 0.65 + k * 0.85) * (5.2 + k * 1.5) +
        Math.cos(a * 2 - elapsed * 0.42 + px * 2) * (6.4 + k * 1.1);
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

  // Crisp floating white circular tasting probe reticle
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.96)';
  ctx.lineWidth = 2.4;
  ctx.shadowColor = 'rgba(0,0,0,0.22)';
  ctx.shadowBlur = 8;
  ctx.beginPath();
  ctx.arc(rx, ry, 17, 0, Math.PI * 2);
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
  ${buildIosStatusBar()}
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
    <button type="button" id="addCupBtn" class="k4-add tactile">+ Add Cup</button>
  </div>
  ${buildKohiNav(3)}
</div>`,
        css: `
${KOHI_THEME_CSS}
.k4-head {
  display: flex; align-items: baseline; justify-content: space-between;
  margin-top: 10px;
  flex-shrink: 0;
}
.k4-title { font-size: 25px; font-weight: 700; letter-spacing: -0.035em; line-height: 1.08; }
.k4-origin { font-size: 13.5px; color: var(--app-muted); font-weight: 500; }
.k4-stage {
  flex: 1; display: flex; align-items: center; justify-content: center;
}
.cup-card {
  position: relative; width: 262px; height: 362px;
  border-radius: 34px; background: var(--app-surface);
  box-shadow: 0 28px 56px rgba(32, 20, 10, 0.13), 0 4px 14px rgba(32, 20, 10, 0.06);
  border: 1px solid var(--app-line);
  overflow: hidden; cursor: pointer;
}
.cup-grams {
  position: relative; z-index: 3; text-align: center;
  margin-top: 38px; font-size: 46px; font-weight: 700;
  letter-spacing: -0.045em; line-height: 1;
}
#liqCanvas { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 1; }
.cup-state {
  position: absolute; bottom: 26px; left: 0; right: 0; z-index: 3;
  text-align: center; font-size: 13.5px; font-weight: 600;
  color: rgba(255, 246, 236, 0.94); letter-spacing: 0.015em;
}
.k4-foot {
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 18px; flex-shrink: 0;
}
.k4-count { font-size: 22px; font-weight: 700; letter-spacing: -0.025em; }
.k4-add {
  padding: 13px 22px; border-radius: 999px; border: none;
  background: var(--kohi-dark); color: var(--app-bg);
  font-size: 14px; font-weight: 600;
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
  const amp = 3.8 + Math.abs(splash) * 0.65;

  // Rear translucent warm golden honey crema wave
  ctx.beginPath();
  ctx.moveTo(0, h);
  for (let x = 0; x <= w; x += 3) {
    const y = baseY - 2.5 + Math.sin((x / w) * Math.PI * 2.1 - elapsed * 1.8 * flow + 1.1) * (amp * 0.8);
    ctx.lineTo(x, y);
  }
  ctx.lineTo(w, h);
  ctx.closePath();
  const rearG = ctx.createLinearGradient(0, baseY - 8, 0, baseY + 32);
  rearG.addColorStop(0, 'rgba(234, 158, 72, 0.42)');
  rearG.addColorStop(1, 'rgba(180, 92, 28, 0.12)');
  ctx.fillStyle = rearG;
  ctx.fill();

  // Front rich translucent amber-to-espresso coffee liquid wave
  ctx.beginPath();
  ctx.moveTo(0, h);
  const wavePts = [];
  for (let x = 0; x <= w; x += 2) {
    const y = baseY + Math.sin((x / w) * Math.PI * 1.9 + elapsed * 2.2 * flow) * amp;
    ctx.lineTo(x, y);
    wavePts.push([x, y]);
  }
  ctx.lineTo(w, h);
  ctx.closePath();
  const liqG = ctx.createLinearGradient(0, baseY - 6, 0, h);
  liqG.addColorStop(0, '#e3903d');
  liqG.addColorStop(0.25, '#b65b22');
  liqG.addColorStop(0.68, '#743412');
  liqG.addColorStop(1, '#471d08');
  ctx.fillStyle = liqG;
  ctx.fill();

  // Delicate luminous amber-gold meniscus highlight hugging the liquid crest
  ctx.beginPath();
  wavePts.forEach((pt, i) => { if (i === 0) ctx.moveTo(pt[0], pt[1]); else ctx.lineTo(pt[0], pt[1]); });
  ctx.strokeStyle = 'rgba(255, 224, 178, 0.46)';
  ctx.lineWidth = 1.25;
  ctx.stroke();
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
  ${buildIosStatusBar()}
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
    <button type="button" id="btnLock" class="e-cir tactile active" aria-label="Toggle Lock">
      <svg viewBox="0 0 24 24"><rect x="6" y="10.5" width="12" height="9.5" rx="2.5"/><path id="lockArc" d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/></svg>
    </button>
    <button type="button" id="btnClim" class="e-temp-pill tactile">
      <i class="c-dot"></i>
      <span class="tabular" id="climVal">20.5°</span>
    </button>
    <button type="button" id="btnTrunk" class="e-cir tactile" aria-label="Toggle Trunk">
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
  margin-top: 10px;
  flex-shrink: 0;
}
.e1-range { font-size: 38px; font-weight: 300; letter-spacing: -0.035em; line-height: 1; }
.e1-range small { font-size: 14px; color: var(--app-muted); margin-left: 4px; font-weight: 400; }
.e1-soc {
  display: inline-flex; align-items: center; gap: 7px;
  padding: 7px 13px; border-radius: 999px;
  background: rgba(14, 24, 34, 0.85);
  border: 1px solid rgba(56, 189, 248, 0.28);
  font-size: 12.5px; font-weight: 600; color: #e2f2fc;
}
.e1-soc .bolt { width: 12px; height: 12px; fill: var(--ev-blue); stroke: none; }
.mini-bat {
  width: 20px; height: 10px; border-radius: 3px;
  border: 1.2px solid rgba(56, 189, 248, 0.55); padding: 1.5px; display: inline-flex;
}
.mini-bat i { width: 82%; height: 100%; border-radius: 1.5px; background: var(--ev-blue); display: block; }
.e1-spacer { position: relative; z-index: 3; flex: 1; cursor: pointer; }
.e1-ctrls {
  position: relative; z-index: 4;
  display: flex; align-items: center; justify-content: center; gap: 16px;
  margin-bottom: 22px; flex-shrink: 0;
}
.e-cir {
  width: 52px; height: 52px; border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(20, 24, 31, 0.88); color: #dce5f0;
  display: inline-flex; align-items: center; justify-content: center;
}
.e-cir svg {
  width: 20px; height: 20px; stroke: currentColor; fill: none;
  stroke-width: 1.65; stroke-linecap: round; stroke-linejoin: round;
}
.e-cir.active { border-color: rgba(56, 189, 248, 0.48); color: #ffffff; }
.e-temp-pill {
  height: 52px; padding: 0 22px; border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(20, 24, 31, 0.88); color: #f4f7fb;
  display: inline-flex; align-items: center; gap: 9px;
  font-size: 15px; font-weight: 500;
}
.c-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--ev-blue); box-shadow: 0 0 9px var(--ev-blue); }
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

  // 1. Sleek conical volumetric ice-blue matrix headlight beams originating from headlamp corners
  if (beam > 0.02) {
    const fl = 1 + Math.sin(elapsed * 1.8) * 0.03;
    ctx.save();
    ctx.filter = 'blur(6px)';
    [-38, 38].forEach((dx) => {
      const sign = dx < 0 ? -1 : 1;
      const g = ctx.createLinearGradient(dx, -110, dx + sign * 8, -182 * fl);
      g.addColorStop(0, 'rgba(218, 246, 255,' + Math.min(0.85, 0.62 * beam * bMul).toFixed(3) + ')');
      g.addColorStop(0.28, 'rgba(56, 189, 248,' + Math.min(0.45, 0.28 * beam * bMul).toFixed(3) + ')');
      g.addColorStop(0.70, 'rgba(56, 189, 248,' + Math.min(0.16, 0.10 * beam * bMul).toFixed(3) + ')');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(dx - sign * 8, -112);
      ctx.lineTo(dx + sign * 6, -112);
      ctx.lineTo(dx + sign * 22, -180 * fl);
      ctx.lineTo(dx - sign * 12, -180 * fl);
      ctx.closePath();
      ctx.fill();
    });
    ctx.restore();
  }

  // 2. Ground contact shadow + subtle crimson rear floor bounce
  const sh = ctx.createRadialGradient(0, 8, 22, 0, 8, 154);
  sh.addColorStop(0, 'rgba(0,0,0,0.94)');
  sh.addColorStop(0.75, 'rgba(0,0,0,0.48)');
  sh.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = sh;
  ctx.beginPath();
  ctx.ellipse(0, 10, 78, 146, 0, 0, Math.PI * 2);
  ctx.fill();

  const tailGlow = ctx.createRadialGradient(0, 126, 4, 0, 130, 56);
  tailGlow.addColorStop(0, 'rgba(244, 63, 94, 0.26)');
  tailGlow.addColorStop(1, 'rgba(244, 63, 94, 0)');
  ctx.fillStyle = tailGlow;
  ctx.fillRect(-64, 100, 128, 60);

  // 3. Sculpted aerodynamic side mirrors (metallic cap + dark stem)
  [-1, 1].forEach((side) => {
    ctx.fillStyle = '#252b34';
    ctx.fillRect(side > 0 ? 48 : -54, -41, 6, 3.5);
    const mirG = ctx.createLinearGradient(side * 50, -45, side * 66, -33);
    mirG.addColorStop(0, '#cfd6df');
    mirG.addColorStop(0.55, '#86909e');
    mirG.addColorStop(1, '#313742');
    ctx.fillStyle = mirG;
    ctx.beginPath();
    ctx.ellipse(side * 59, -39, 10.5, 4.2, side * 0.24, 0, Math.PI * 2);
    ctx.fill();
  });

  // 4. Sculpted Flagship GT Fastback Liquid-Silver Body Silhouette (muscular front/rear haunches)
  function bodyPath() {
    ctx.beginPath();
    ctx.moveTo(0, -129);
    // Tapered aerodynamic front nose into muscular front fender arch (right)
    ctx.bezierCurveTo(26, -129, 46, -118, 53, -94);
    ctx.bezierCurveTo(58, -74, 57, -50, 51, -26);
    // Taut pinched waist along doors into wide muscular rear GT haunch
    ctx.bezierCurveTo(48, -2, 51, 24, 57, 56);
    ctx.bezierCurveTo(60, 82, 55, 108, 38, 121);
    ctx.bezierCurveTo(25, 128, 12, 129, 0, 129);
    // Mirror left side
    ctx.bezierCurveTo(-12, 129, -25, 128, -38, 121);
    ctx.bezierCurveTo(-55, 108, -60, 82, -57, 56);
    ctx.bezierCurveTo(-51, 24, -48, -2, -51, -26);
    ctx.bezierCurveTo(-57, -50, -58, -74, -53, -94);
    ctx.bezierCurveTo(-46, -118, -26, -129, 0, -129);
    ctx.closePath();
  }

  ctx.save();
  bodyPath();
  // Studio metallic gunmetal-silver body base gradient
  const silverG = ctx.createLinearGradient(-59, 0, 59, 0);
  silverG.addColorStop(0, '#1c212a');
  silverG.addColorStop(0.10, '#6e7886');
  silverG.addColorStop(0.20, '#c8d1dc');
  silverG.addColorStop(0.32, '#8b95a4');
  silverG.addColorStop(0.47, '#586270');
  silverG.addColorStop(0.54, '#6a7482');
  silverG.addColorStop(0.69, '#c2cbd7');
  silverG.addColorStop(0.82, '#d5dde7');
  silverG.addColorStop(0.92, '#68717f');
  silverG.addColorStop(1, '#191e26');
  ctx.fillStyle = silverG;
  ctx.fill();
  ctx.clip();

  // Longitudinal studio reflection falloff (bright nose & rear deck, deeper waist)
  const vSpec = ctx.createLinearGradient(0, -129, 0, 129);
  vSpec.addColorStop(0, 'rgba(255,255,255,0.22)');
  vSpec.addColorStop(0.24, 'rgba(255,255,255,0.04)');
  vSpec.addColorStop(0.52, 'rgba(8,12,18,0.26)');
  vSpec.addColorStop(0.80, 'rgba(255,255,255,0.16)');
  vSpec.addColorStop(0.94, 'rgba(18,22,30,0.42)');
  vSpec.addColorStop(1, 'rgba(6,8,12,0.72)');
  ctx.fillStyle = vSpec;
  ctx.fillRect(-65, -135, 130, 270);

  // Sculpted muscular wheel-arch fender highlights (4 corners)
  [[-43, -78, 12, 34], [43, -78, 12, 34], [-45, 68, 13, 38], [45, 68, 13, 38]].forEach(([fx, fy, frx, fry]) => {
    const fg = ctx.createRadialGradient(fx * 0.94, fy, 1, fx, fy, fry);
    fg.addColorStop(0, 'rgba(255,255,255,0.34)');
    fg.addColorStop(0.55, 'rgba(220,228,238,0.08)');
    fg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.ellipse(fx, fy, frx, fry, 0, 0, Math.PI * 2);
    ctx.fill();
  });

  // Recessed central sculpted hood valley & crisp power-dome character lines
  const hoodValley = ctx.createLinearGradient(0, -124, 0, -56);
  hoodValley.addColorStop(0, 'rgba(20,24,32,0.22)');
  hoodValley.addColorStop(0.5, 'rgba(255,255,255,0.14)');
  hoodValley.addColorStop(1, 'rgba(12,16,22,0.26)');
  ctx.fillStyle = hoodValley;
  ctx.beginPath();
  ctx.moveTo(-24, -120);
  ctx.quadraticCurveTo(-30, -88, -28, -56);
  ctx.lineTo(28, -56);
  ctx.quadraticCurveTo(30, -88, 24, -120);
  ctx.closePath();
  ctx.fill();

  // Hood shutline & fender crease highlights
  ctx.strokeStyle = 'rgba(20,24,32,0.38)';
  ctx.lineWidth = 0.85;
  ctx.beginPath();
  ctx.moveTo(-25, -118); ctx.quadraticCurveTo(-32, -86, -29, -58);
  ctx.moveTo(25, -118); ctx.quadraticCurveTo(32, -86, 29, -58);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255,255,255,0.48)';
  ctx.lineWidth = 1.05;
  ctx.beginPath();
  ctx.moveTo(-26.5, -117); ctx.quadraticCurveTo(-33.5, -86, -30.5, -58);
  ctx.moveTo(26.5, -117); ctx.quadraticCurveTo(33.5, -86, 30.5, -58);
  ctx.stroke();

  // Rear haunch shoulder crease lines
  ctx.strokeStyle = 'rgba(255,255,255,0.36)';
  ctx.lineWidth = 0.95;
  ctx.beginPath();
  ctx.moveTo(-45, 22); ctx.quadraticCurveTo(-51, 64, -40, 106);
  ctx.moveTo(45, 22); ctx.quadraticCurveTo(51, 64, 40, 106);
  ctx.stroke();

  // Dark recessed rear diffuser lip at very bottom
  ctx.fillStyle = 'rgba(8, 10, 15, 0.78)';
  ctx.beginPath();
  ctx.ellipse(0, 128, 36, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Crisp metallic outer silhouette catchlight
  bodyPath();
  ctx.strokeStyle = 'rgba(232,240,250,0.30)';
  ctx.lineWidth = 0.9;
  ctx.stroke();

  // 5. Sculpted Teardrop Smoked Panoramic Glass Canopy (Windshield + Roof + Rear Backlight)
  function canopyPath() {
    ctx.beginPath();
    ctx.moveTo(0, -64);
    ctx.bezierCurveTo(28, -64, 41, -50, 39, -22);
    ctx.bezierCurveTo(38, 14, 34, 58, 25, 88);
    ctx.bezierCurveTo(18, 99, -18, 99, -25, 88);
    ctx.bezierCurveTo(-34, 58, -38, 14, -39, -22);
    ctx.bezierCurveTo(-41, -50, -28, -64, 0, -64);
    ctx.closePath();
  }

  ctx.save();
  canopyPath();
  const glassG = ctx.createLinearGradient(-34, -64, 34, 96);
  glassG.addColorStop(0, '#1c2430');
  glassG.addColorStop(0.20, '#0a0e14');
  glassG.addColorStop(0.45, '#19222e');
  glassG.addColorStop(0.72, '#090c12');
  glassG.addColorStop(1, '#161d28');
  ctx.fillStyle = glassG;
  ctx.fill();
  ctx.clip();

  // Subtle dark interior cockpit visible beneath smoked glass: dash, steering wheel, center console, 4 bucket seats
  ctx.fillStyle = 'rgba(255,255,255,0.045)';
  ctx.beginPath();
  ctx.roundRect(-28, -36, 56, 12, 5); // dashboard cowl
  ctx.roundRect(-4, -22, 8, 66, 3);   // center tunnel console
  ctx.fill();
  // Steering wheel ring (left driver side)
  ctx.strokeStyle = 'rgba(210,220,235,0.14)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.ellipse(-16, -24, 7.5, 4.2, 0, 0, Math.PI * 2);
  ctx.stroke();
  // Front & rear sculpted leather bucket seats
  ctx.fillStyle = 'rgba(255,255,255,0.065)';
  ctx.beginPath();
  ctx.roundRect(-27, -12, 19, 34, 6);
  ctx.roundRect(8, -12, 19, 34, 6);
  ctx.roundRect(-24, 32, 17, 26, 5);
  ctx.roundRect(7, 32, 17, 26, 5);
  ctx.fill();

  // Warm driver seat ambient heater bloom beneath smoked glass
  const seatG = ctx.createRadialGradient(-17, 6, 1, -17, 6, 22);
  seatG.addColorStop(0, 'rgba(249,115,22,0.52)');
  seatG.addColorStop(0.55, 'rgba(234,88,12,0.18)');
  seatG.addColorStop(1, 'rgba(249,115,22,0)');
  ctx.fillStyle = seatG;
  ctx.fillRect(-39, -22, 48, 56);

  // Curved raked windshield sky reflection band at top of glass
  const wsG = ctx.createLinearGradient(0, -64, 0, -34);
  wsG.addColorStop(0, 'rgba(220,234,248,0.28)');
  wsG.addColorStop(0.5, 'rgba(180,202,224,0.08)');
  wsG.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = wsG;
  ctx.fillRect(-42, -64, 84, 32);

  // Subtle cross-beam B-pillar & C-pillar roof frame seams under glass
  ctx.strokeStyle = 'rgba(0,0,0,0.65)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-40, -34); ctx.quadraticCurveTo(0, -39, 40, -34);
  ctx.moveTo(-36, 48); ctx.quadraticCurveTo(0, 52, 36, 48);
  ctx.stroke();

  // Sleek curved specular highlights along left & right canopy glass bevels
  ctx.strokeStyle = 'rgba(255,255,255,0.26)';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(-25, -52); ctx.bezierCurveTo(-32, -14, -29, 36, -19, 78);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.14)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(25, -52); ctx.bezierCurveTo(32, -14, 29, 36, 19, 78);
  ctx.stroke();
  ctx.restore();

  // Satin-silver metallic roof cant-rails & A/C-pillar frame
  canopyPath();
  ctx.strokeStyle = 'rgba(228,236,246,0.48)';
  ctx.lineWidth = 1.3;
  ctx.stroke();

  // 6. Front Matrix LED Headlamp Housings & Razor-Sharp White-Cyan Blades
  ctx.save();
  ctx.strokeStyle = '#e8f8ff';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  ctx.shadowColor = accent;
  ctx.shadowBlur = 12 * beam;
  ctx.beginPath();
  ctx.moveTo(-46, -102); ctx.quadraticCurveTo(-40, -114, -29, -119);
  ctx.moveTo(46, -102); ctx.quadraticCurveTo(40, -114, 29, -119);
  ctx.stroke();
  ctx.restore();

  // 7. Full-Width Recessed Crimson Rear LED Tail-Light Bar
  ctx.save();
  ctx.strokeStyle = '#24080e';
  ctx.lineWidth = 5.0;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-44, 110); ctx.quadraticCurveTo(0, 121, 44, 110);
  ctx.stroke();

  ctx.strokeStyle = trunkOpen ? '#ff7b8b' : '#f43f5e';
  ctx.lineWidth = trunkOpen ? 3.2 : 2.5;
  ctx.shadowColor = '#f43f5e';
  ctx.shadowBlur = trunkOpen ? 18 : 12;
  ctx.beginPath();
  ctx.moveTo(-43, 110); ctx.quadraticCurveTo(0, 121, 43, 110);
  ctx.stroke();
  // Bright inner hot core along center of tail bar
  ctx.strokeStyle = 'rgba(255, 210, 218, 0.72)';
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(-36, 112); ctx.quadraticCurveTo(0, 120.5, 36, 112);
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

  drawTopDownGT(ctx, cx, cy, Math.min(w / 252, h / 500) * 0.96, elapsed, beam, accent, bMul, trunkOpen);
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
  ${buildIosStatusBar()}
  <header class="e2-head">
    <button type="button" id="tDown" class="e2-step tactile" aria-label="Decrease temp">−</button>
    <div class="e2-temp tabular"><span id="tVal">20.5</span>°</div>
    <button type="button" id="tUp" class="e2-step tactile" aria-label="Increase temp">+</button>
  </header>
  <div class="e2-seats">
    <button type="button" id="seatL" class="seat-btn tactile active" aria-label="Driver seat heat">
      <svg viewBox="0 0 24 24"><path d="M8 14c-1-1.5-1-3.2 0-4.8M12 14c-1-1.5-1-3.2 0-4.8M16 14c-1-1.5-1-3.2 0-4.8M6 17h12"/></svg>
    </button>
    <button type="button" id="seatR" class="seat-btn tactile" aria-label="Passenger seat heat">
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
  padding: 0 2px; margin-top: 10px; flex-shrink: 0;
}
.e2-step {
  width: 42px; height: 42px; border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(16, 20, 28, 0.78); color: #e2eaf4;
  font-size: 20px; font-weight: 400; line-height: 1;
  display: inline-flex; align-items: center; justify-content: center;
}
.e2-temp { font-size: 50px; font-weight: 300; letter-spacing: -0.04em; line-height: 1; }
.e2-seats {
  position: relative; z-index: 4; flex: 1;
  display: flex; align-items: center; justify-content: center; gap: 58px;
  padding-top: 24px;
}
.seat-btn {
  width: 54px; height: 54px; border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(16, 22, 30, 0.74); color: rgba(255, 255, 255, 0.58);
  display: inline-flex; align-items: center; justify-content: center;
  backdrop-filter: blur(10px);
}
.seat-btn svg {
  width: 22px; height: 22px; stroke: currentColor; fill: none;
  stroke-width: 1.75; stroke-linecap: round; stroke-linejoin: round;
}
.seat-btn.active {
  background: rgba(234, 88, 12, 0.28);
  border-color: rgba(249, 115, 22, 0.82);
  color: #fb923c;
  box-shadow: 0 0 28px rgba(249, 115, 22, 0.48);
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
    tempS.set(20.5 + Math.sin(elapsed * 0.45) * 0.35);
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

  const cx = w * 0.5, cy = h * 0.525;
  const accent = FORMA.params.accent || '#38bdf8';
  const warm = t >= 23.0;
  const flowCol = warm ? '#fb923c' : accent;

  // 1. Macro Close-Up Top-Down Sculpted Liquid-Silver GT Body, Fenders & Panoramic Roof
  ctx.save();
  ctx.translate(cx, cy);
  const s = (w / 130);
  ctx.scale(s, s);

  // Aerodynamic sculpted side mirrors with dark stems & metallic caps
  [-1, 1].forEach((side) => {
    ctx.fillStyle = '#1b2029';
    ctx.fillRect(side > 0 ? 50 : -56, -50, 6, 4);
    const mg = ctx.createLinearGradient(side * 52, -54, side * 66, -42);
    mg.addColorStop(0, '#d5dce6'); mg.addColorStop(0.6, '#7c8694'); mg.addColorStop(1, '#262c36');
    ctx.fillStyle = mg;
    ctx.beginPath();
    ctx.ellipse(side * 60, -48, 10, 4.4, side * 0.24, 0, Math.PI * 2);
    ctx.fill();
  });

  function macroBody() {
    ctx.beginPath();
    ctx.moveTo(0, -126);
    ctx.bezierCurveTo(28, -126, 48, -114, 54, -88);
    ctx.bezierCurveTo(59, -64, 57, -38, 52, -16);
    ctx.bezierCurveTo(49, 8, 52, 34, 58, 64);
    ctx.bezierCurveTo(60, 88, 55, 112, 36, 123);
    ctx.bezierCurveTo(22, 128, -22, 128, -36, 123);
    ctx.bezierCurveTo(-55, 112, -60, 88, -58, 64);
    ctx.bezierCurveTo(-52, 34, -49, 8, -52, -16);
    ctx.bezierCurveTo(-57, -38, -59, -64, -54, -88);
    ctx.bezierCurveTo(-48, -114, -28, -126, 0, -126);
    ctx.closePath();
  }

  ctx.save();
  macroBody();
  const bodyG = ctx.createLinearGradient(-60, 0, 60, 0);
  bodyG.addColorStop(0, '#222730');
  bodyG.addColorStop(0.09, '#8b94a2');
  bodyG.addColorStop(0.18, '#e1e7ee');
  bodyG.addColorStop(0.28, '#9aa3b2');
  bodyG.addColorStop(0.50, '#5a6370');
  bodyG.addColorStop(0.72, '#a3acb9');
  bodyG.addColorStop(0.83, '#e4e9f0');
  bodyG.addColorStop(0.92, '#7c8593');
  bodyG.addColorStop(1, '#1e232b');
  ctx.fillStyle = bodyG;
  ctx.fill();
  ctx.clip();

  // Longitudinal hood & rear haunch studio shading
  const mLong = ctx.createLinearGradient(0, -126, 0, 128);
  mLong.addColorStop(0, 'rgba(18,22,28,0.45)');
  mLong.addColorStop(0.22, 'rgba(255,255,255,0.12)');
  mLong.addColorStop(0.52, 'rgba(8,10,16,0.22)');
  mLong.addColorStop(0.82, 'rgba(255,255,255,0.14)');
  mLong.addColorStop(1, 'rgba(4,6,10,0.85)');
  ctx.fillStyle = mLong;
  ctx.fillRect(-66, -130, 132, 265);

  // Muscular fender crease highlights & shutlines
  ctx.strokeStyle = 'rgba(255,255,255,0.42)';
  ctx.lineWidth = 1.05;
  ctx.beginPath();
  ctx.moveTo(-27, -118); ctx.quadraticCurveTo(-36, -86, -34, -64);
  ctx.moveTo(27, -118); ctx.quadraticCurveTo(36, -86, 34, -64);
  ctx.moveTo(-48, 12); ctx.quadraticCurveTo(-55, 56, -42, 108);
  ctx.moveTo(48, 12); ctx.quadraticCurveTo(55, 56, 42, 108);
  ctx.stroke();

  // Door window sill dark separation grooves
  ctx.strokeStyle = 'rgba(8,10,14,0.55)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-49, -46); ctx.bezierCurveTo(-52, -4, -49, 44, -39, 86);
  ctx.moveTo(49, -46); ctx.bezierCurveTo(52, -4, 49, 44, 39, 86);
  ctx.stroke();
  ctx.restore();

  // Wide panoramic smoked glass canopy with raked windshield reflection & interior details
  function macroCanopy() {
    ctx.beginPath();
    ctx.moveTo(0, -76);
    ctx.bezierCurveTo(33, -76, 46, -58, 44, -22);
    ctx.bezierCurveTo(43, 18, 38, 66, 28, 94);
    ctx.bezierCurveTo(19, 104, -19, 104, -28, 94);
    ctx.bezierCurveTo(-38, 66, -43, 18, -44, -22);
    ctx.bezierCurveTo(-46, -58, -33, -76, 0, -76);
    ctx.closePath();
  }
  ctx.save();
  macroCanopy();
  const canopyG = ctx.createLinearGradient(0, -76, 0, 104);
  canopyG.addColorStop(0, '#1e2734');
  canopyG.addColorStop(0.18, '#0b0f16');
  canopyG.addColorStop(0.46, '#151d28');
  canopyG.addColorStop(0.76, '#080b10');
  canopyG.addColorStop(1, '#121822');
  ctx.fillStyle = canopyG;
  ctx.fill();
  ctx.clip();

  // Subtle dashboard, center console tunnel, and 4 sculpted seats visible under tinted glass
  ctx.fillStyle = 'rgba(255,255,255,0.04)';
  ctx.beginPath();
  ctx.roundRect(-34, -48, 68, 13, 5);
  ctx.roundRect(-4.5, -34, 9, 82, 3);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.055)';
  ctx.beginPath();
  ctx.roundRect(-32, -16, 23, 40, 7);
  ctx.roundRect(9, -16, 23, 40, 7);
  ctx.roundRect(-27, 36, 20, 30, 6);
  ctx.roundRect(7, 36, 20, 30, 6);
  ctx.fill();

  // Curved windshield sky reflection band + side glass rim highlights
  const ws = ctx.createLinearGradient(0, -76, 0, -40);
  ws.addColorStop(0, 'rgba(218,232,248,0.24)');
  ws.addColorStop(0.55, 'rgba(180,202,224,0.07)');
  ws.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = ws;
  ctx.fillRect(-48, -76, 96, 36);

  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-30, -64); ctx.bezierCurveTo(-37, -18, -33, 38, -22, 84);
  ctx.moveTo(30, -64); ctx.bezierCurveTo(37, -18, 33, 38, 22, 84);
  ctx.stroke();

  // Subtle panoramic glass roof cross-seam
  ctx.strokeStyle = 'rgba(0,0,0,0.62)';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(-45, -42); ctx.quadraticCurveTo(0, -48, 45, -42);
  ctx.moveTo(-40, 50); ctx.quadraticCurveTo(0, 55, 40, 50);
  ctx.stroke();
  ctx.restore();

  // Metallic A/C-pillar canopy frame surround
  macroCanopy();
  ctx.strokeStyle = 'rgba(226,236,248,0.44)';
  ctx.lineWidth = 1.25;
  ctx.stroke();
  ctx.restore();

  // Top & bottom obsidian vignette masks so macro car emerges smoothly beneath temp header
  ctx.fillStyle = '#030508';
  ctx.fillRect(0, 0, w, 126);
  const topMask = ctx.createLinearGradient(0, 124, 0, h * 0.25);
  topMask.addColorStop(0, '#030508');
  topMask.addColorStop(1, 'rgba(3,5,8,0)');
  ctx.fillStyle = topMask;
  ctx.fillRect(0, 124, w, h * 0.14);

  const botMask = ctx.createLinearGradient(0, h * 0.78, 0, h * 0.91);
  botMask.addColorStop(0, 'rgba(3,5,8,0)');
  botMask.addColorStop(1, '#030508');
  ctx.fillStyle = botMask;
  ctx.fillRect(0, h * 0.76, w, h * 0.24);

  // 2. Graceful Curving Laminar Cabin Airflow Ribbons (fanning smoothly from windshield vents across cabin)
  const lanes = [-1.0, -0.72, -0.44, -0.16, 0.16, 0.44, 0.72, 1.0];
  const bMul = Number(FORMA.params.beam || 1);
  lanes.forEach((normX, i) => {
    const startY = h * 0.27;
    const endY = h * 0.78;
    const x0 = cx + normX * 42;
    const x1 = cx + normX * 84 + Math.sin(elapsed * 1.3 + i * 0.8) * 4.5;
    const x2 = cx + normX * 76 - Math.sin(elapsed * 1.1 + i * 0.6) * 3.5;
    const x3 = cx + normX * 50;

    // Soft translucent aerodynamic airflow channel ribbon
    const railG = ctx.createLinearGradient(0, startY, 0, endY);
    railG.addColorStop(0, flowCol + '00');
    railG.addColorStop(0.18, flowCol + '55');
    railG.addColorStop(0.76, flowCol + '42');
    railG.addColorStop(1, flowCol + '00');
    ctx.strokeStyle = railG;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(x0, startY);
    ctx.bezierCurveTo(x1, h * 0.42, x2, h * 0.62, x3, endY);
    ctx.stroke();

    // Long silky glowing luminous wind streaks flowing continuously along each curved path
    const streakG = ctx.createLinearGradient(0, startY, 0, endY);
    streakG.addColorStop(0, 'rgba(224,244,255,0)');
    streakG.addColorStop(0.18, warm ? 'rgba(255,222,184,0.92)' : 'rgba(228,246,255,0.92)');
    streakG.addColorStop(0.78, warm ? 'rgba(255,222,184,0.82)' : 'rgba(218,242,255,0.82)');
    streakG.addColorStop(1, 'rgba(224,244,255,0)');

    ctx.save();
    ctx.strokeStyle = streakG;
    ctx.lineWidth = 1.65;
    ctx.lineCap = 'round';
    ctx.shadowColor = flowCol;
    ctx.shadowBlur = 10 * bMul;
    ctx.setLineDash([210, 100]);
    ctx.lineDashOffset = -elapsed * (58 + (i % 3) * 10) - i * 42;
    ctx.beginPath();
    ctx.moveTo(x0, startY);
    ctx.bezierCurveTo(x1, h * 0.42, x2, h * 0.62, x3, endY);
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
  ${buildIosStatusBar()}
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
  <button type="button" id="chgPill" class="e3-pill tactile">
    <svg viewBox="0 0 24 24"><path d="M13 2L5 14h6l-1 8 9-12h-6l0-8z"/></svg>
    <span class="tabular" id="kwTxt">248 kW · Charging</span>
  </button>
  ${buildVektorDock(2)}
</div>`,
        css: `
${VEKTOR_THEME_CSS}
.e3-head {
  display: flex; align-items: flex-start; justify-content: space-between;
  margin-top: 12px;
  flex-shrink: 0;
}
.e3-soc { font-size: 54px; font-weight: 300; letter-spacing: -0.045em; line-height: 0.94; }
.e3-soc small { font-size: 21px; color: var(--app-muted); margin-left: 3px; font-weight: 400; }
.e3-right { text-align: right; padding-top: 6px; }
.e3-km { font-size: 16.5px; font-weight: 500; }
.e3-eta { font-size: 13px; color: var(--ev-blue); margin-top: 3px; font-weight: 500; }
.e3-stage {
  position: relative; flex: 1; min-height: 300px;
  margin: 0 -22px; cursor: ew-resize; touch-action: none;
}
#chgCanvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.e3-pill {
  margin: 0 auto 48px; height: 54px; padding: 0 34px; border-radius: 999px;
  border: 1px solid rgba(56, 189, 248, 0.34);
  background: rgba(10, 26, 40, 0.68); color: #e6f4fc;
  display: inline-flex; align-items: center; gap: 9px;
  font-size: 14.5px; font-weight: 500; flex-shrink: 0;
  box-shadow: 0 0 28px rgba(56, 189, 248, 0.16);
}
.e3-pill svg { width: 14px; height: 14px; fill: var(--ev-blue); stroke: none; }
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
  // Deep rubber tire with subtle sidewall sheen
  const tireG = ctx.createRadialGradient(-r * 0.15, -r * 0.25, r * 0.62, 0, 0, r);
  tireG.addColorStop(0, '#12151b');
  tireG.addColorStop(0.84, '#1b1f27');
  tireG.addColorStop(1, '#080a0e');
  ctx.fillStyle = tireG;
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 0.85; ctx.stroke();

  // Inner dark brake rotor & metallic disc behind spokes
  ctx.fillStyle = '#0d1016';
  ctx.beginPath(); ctx.arc(0, 0, r * 0.74, 0, Math.PI * 2); ctx.fill();
  const discG = ctx.createRadialGradient(0, 0, r * 0.18, 0, 0, r * 0.56);
  discG.addColorStop(0, '#2a303a'); discG.addColorStop(1, '#181d25');
  ctx.fillStyle = discG;
  ctx.beginPath(); ctx.arc(0, 0, r * 0.55, 0, Math.PI * 2); ctx.fill();

  // Machined silver outer alloy lip
  ctx.strokeStyle = '#aeb8c6'; ctx.lineWidth = 1.35;
  ctx.beginPath(); ctx.arc(0, 0, r * 0.73, 0, Math.PI * 2); ctx.stroke();

  // 5-twin-spoke (10-spoke) GT turbine machined alloy spokes
  for (let i = 0; i < 5; i++) {
    const baseA = rot + (i / 5) * Math.PI * 2;
    [-0.14, 0.14].forEach((off) => {
      const a = baseA + off;
      ctx.strokeStyle = '#d4dce6';
      ctx.lineWidth = 1.15;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * r * 0.18, Math.sin(a) * r * 0.18);
      ctx.lineTo(Math.cos(a) * r * 0.71, Math.sin(a) * r * 0.71);
      ctx.stroke();
    });
  }
  // Center crest hub
  ctx.fillStyle = '#e2e8f0';
  ctx.beginPath(); ctx.arc(0, 0, r * 0.16, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#181e27';
  ctx.beginPath(); ctx.arc(0, 0, r * 0.08, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawSideGT(ctx, cx, baseY, w, accent, elapsed) {
  const carW = w * 0.92;
  const carH = carW * 0.224;
  const x0 = cx - carW * 0.5;
  const wheelR = carW * 0.084;
  const rearWX = x0 + carW * 0.21;
  const frontWX = x0 + carW * 0.81;
  const wheelY = baseY - wheelR;

  // Floor contact shadow & subtle electric cyan underbody studio reflection
  const ug = ctx.createRadialGradient(cx, baseY + 10, 12, cx, baseY + 16, carW * 0.55);
  ug.addColorStop(0, accent + '36');
  ug.addColorStop(0.55, accent + '12');
  ug.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = ug;
  ctx.beginPath();
  ctx.ellipse(cx, baseY + 16, carW * 0.55, 28, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(0,0,0,0.92)';
  ctx.beginPath();
  ctx.ellipse(cx, baseY + 3, carW * 0.50, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Sculpted Flagship GT Fastback Coupe Silhouette (facing right, true automotive proportions)
  function sideBodyPath() {
    ctx.beginPath();
    ctx.moveTo(x0 + carW * 0.02, wheelY - carH * 0.04);
    ctx.lineTo(x0 + carW * 0.008, wheelY - carH * 0.34);
    ctx.quadraticCurveTo(x0 + carW * 0.028, wheelY - carH * 0.48, x0 + carW * 0.11, wheelY - carH * 0.54);
    // Dramatic sweeping fastback coupe roofline peaking above B-pillar
    ctx.bezierCurveTo(x0 + carW * 0.28, wheelY - carH * 0.90, x0 + carW * 0.49, wheelY - carH * 0.94, x0 + carW * 0.68, wheelY - carH * 0.53);
    // Long low sloping sports hood & muscular front fender peak
    ctx.bezierCurveTo(x0 + carW * 0.80, wheelY - carH * 0.48, x0 + carW * 0.94, wheelY - carH * 0.38, x0 + carW * 0.992, wheelY - carH * 0.16);
    // Aerodynamic front nose & splitter
    ctx.quadraticCurveTo(x0 + carW * 0.99, wheelY + carH * 0.06, x0 + carW * 0.90, wheelY + carH * 0.08);
    ctx.lineTo(x0 + carW * 0.08, wheelY + carH * 0.08);
    ctx.quadraticCurveTo(x0 + carW * 0.025, wheelY + carH * 0.05, x0 + carW * 0.02, wheelY - carH * 0.04);
    ctx.closePath();
  }

  ctx.save();
  sideBodyPath();
  const paintG = ctx.createLinearGradient(0, wheelY - carH * 0.94, 0, wheelY + carH * 0.10);
  paintG.addColorStop(0.00, '#f4f7fb');
  paintG.addColorStop(0.22, '#d5dde7');
  paintG.addColorStop(0.42, '#8f99a8');
  paintG.addColorStop(0.54, '#3a4250');
  paintG.addColorStop(0.68, '#c6d0dc');
  paintG.addColorStop(0.82, '#5c6574');
  paintG.addColorStop(0.93, '#232934');
  paintG.addColorStop(1.00, '#0f131a');
  ctx.fillStyle = paintG;
  ctx.fill();
  ctx.clip();

  const hWrap = ctx.createLinearGradient(x0, 0, x0 + carW, 0);
  hWrap.addColorStop(0, 'rgba(0,0,0,0.34)');
  hWrap.addColorStop(0.18, 'rgba(255,255,255,0.12)');
  hWrap.addColorStop(0.56, 'rgba(255,255,255,0.18)');
  hWrap.addColorStop(0.88, 'rgba(255,255,255,0.10)');
  hWrap.addColorStop(1, 'rgba(0,0,0,0.34)');
  ctx.fillStyle = hWrap;
  ctx.fillRect(x0, wheelY - carH, carW, carH * 1.15);

  // Crisp upper shoulder beltline highlight
  ctx.strokeStyle = 'rgba(255,255,255,0.74)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(x0 + carW * 0.04, wheelY - carH * 0.42);
  ctx.bezierCurveTo(x0 + carW * 0.34, wheelY - carH * 0.49, x0 + carW * 0.68, wheelY - carH * 0.42, x0 + carW * 0.94, wheelY - carH * 0.25);
  ctx.stroke();

  // Sculpted lower rocker shadow scoop
  ctx.strokeStyle = 'rgba(8,12,18,0.68)';
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.moveTo(x0 + carW * 0.31, wheelY - carH * 0.06);
  ctx.lineTo(x0 + carW * 0.69, wheelY - carH * 0.08);
  ctx.stroke();

  // Door panel shutlines & flush handles
  ctx.strokeStyle = 'rgba(16,20,28,0.44)';
  ctx.lineWidth = 0.95;
  ctx.beginPath();
  ctx.moveTo(x0 + carW * 0.44, wheelY - carH * 0.50); ctx.lineTo(x0 + carW * 0.43, wheelY - carH * 0.03);
  ctx.moveTo(x0 + carW * 0.66, wheelY - carH * 0.46); ctx.lineTo(x0 + carW * 0.67, wheelY - carH * 0.05);
  ctx.stroke();
  ctx.fillStyle = 'rgba(224,234,246,0.6)';
  ctx.fillRect(x0 + carW * 0.36, wheelY - carH * 0.36, 9, 2);
  ctx.fillRect(x0 + carW * 0.54, wheelY - carH * 0.36, 9, 2);
  ctx.restore();

  // Dark tinted greenhouse side windows
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x0 + carW * 0.20, wheelY - carH * 0.52);
  ctx.bezierCurveTo(x0 + carW * 0.33, wheelY - carH * 0.84, x0 + carW * 0.50, wheelY - carH * 0.86, x0 + carW * 0.655, wheelY - carH * 0.54);
  ctx.quadraticCurveTo(x0 + carW * 0.43, wheelY - carH * 0.49, x0 + carW * 0.20, wheelY - carH * 0.52);
  ctx.closePath();
  const winG = ctx.createLinearGradient(x0 + carW * 0.20, wheelY - carH * 0.86, x0 + carW * 0.64, wheelY - carH * 0.48);
  winG.addColorStop(0, '#0a0e16');
  winG.addColorStop(0.45, '#1d2736');
  winG.addColorStop(0.56, '#0c111a');
  winG.addColorStop(1, '#141c28');
  ctx.fillStyle = winG;
  ctx.fill();
  ctx.strokeStyle = 'rgba(232,240,248,0.58)';
  ctx.lineWidth = 1.25;
  ctx.stroke();
  // Glossy black B-pillar divider
  ctx.strokeStyle = '#0c1018';
  ctx.lineWidth = 3.0;
  ctx.beginPath();
  ctx.moveTo(x0 + carW * 0.45, wheelY - carH * 0.83);
  ctx.lineTo(x0 + carW * 0.43, wheelY - carH * 0.50);
  ctx.stroke();
  // Wing mirror on A-pillar corner
  ctx.fillStyle = '#aeb8c7';
  ctx.beginPath();
  ctx.ellipse(x0 + carW * 0.625, wheelY - carH * 0.53, 6.2, 3.2, -0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Rear crimson LED tail lamp & front ice-blue matrix headlamp
  ctx.save();
  ctx.strokeStyle = '#f43f5e';
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  ctx.shadowColor = '#f43f5e';
  ctx.shadowBlur = 12;
  ctx.beginPath();
  ctx.moveTo(x0 + carW * 0.012, wheelY - carH * 0.37);
  ctx.lineTo(x0 + carW * 0.08, wheelY - carH * 0.37);
  ctx.stroke();

  ctx.strokeStyle = '#e6f6ff';
  ctx.lineWidth = 2.6;
  ctx.shadowColor = accent;
  ctx.shadowBlur = 14;
  ctx.beginPath();
  ctx.moveTo(x0 + carW * 0.90, wheelY - carH * 0.30);
  ctx.lineTo(x0 + carW * 0.985, wheelY - carH * 0.22);
  ctx.stroke();
  ctx.restore();

  // Deep wheel arch cutouts + detailed 10-spoke GT turbine wheels
  ctx.fillStyle = '#030508';
  ctx.beginPath();
  ctx.arc(rearWX, wheelY + 2, wheelR + 4.5, 0, Math.PI * 2);
  ctx.arc(frontWX, wheelY + 2, wheelR + 4.5, 0, Math.PI * 2);
  ctx.fill();
  drawWheel(ctx, rearWX, wheelY + 2, wheelR, 0.25);
  drawWheel(ctx, frontWX, wheelY + 2, wheelR, 0.52);

  // Subtle glowing charging port node right behind front fender
  const portX = x0 + carW * 0.695;
  const portY = wheelY - carH * 0.32;
  const pGlow = ctx.createRadialGradient(portX, portY, 1, portX, portY, 18);
  pGlow.addColorStop(0, '#e6f6ff');
  pGlow.addColorStop(0.35, accent + 'cc');
  pGlow.addColorStop(1, accent + '00');
  ctx.fillStyle = pGlow;
  ctx.beginPath(); ctx.arc(portX, portY, 18, 0, Math.PI * 2); ctx.fill();

  return { portX, portY, roofTopY: wheelY - carH * 0.94 };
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
  const carBaseY = h * 0.51;

  // 1. Draw sculptural side-profile GT coupe
  const port = drawSideGT(ctx, cx, carBaseY, w, accent, elapsed);

  // 2. Sleek 800V Segmented Gradient Battery Pill Bar
  const padX = 24;
  const barW = w - padX * 2;
  const barY = h * 0.615;
  const barH = 18;
  const segs = 18;
  const gap = 2.2;
  const segW = (barW - gap * (segs - 1)) / segs;
  const litSegs = Math.round(soc * segs);

  const barGlow = ctx.createRadialGradient(cx, barY + barH / 2, 12, cx, barY + 10, barW * 0.60);
  barGlow.addColorStop(0, accent + '38');
  barGlow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = barGlow;
  ctx.fillRect(0, barY - 28, w, 86);

  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.beginPath();
  ctx.roundRect(padX - 3, barY - 3, barW + 6, barH + 6, 9);
  ctx.fill();

  for (let i = 0; i < segs; i++) {
    const sx = padX + i * (segW + gap);
    const isLit = i < litSegs;
    const isHead = i === litSegs - 1;
    ctx.save();
    if (isLit) {
      const frac = i / Math.max(litSegs - 1, 1);
      const cellG = ctx.createLinearGradient(sx, barY, sx, barY + barH);
      if (isHead) {
        cellG.addColorStop(0, '#ffffff');
        cellG.addColorStop(1, '#bae6fd');
      } else {
        const r = Math.round(FORMA.lerp(42, 110, frac));
        const g = Math.round(FORMA.lerp(116, 208, frac));
        const b = Math.round(FORMA.lerp(220, 255, frac));
        cellG.addColorStop(0, 'rgb(' + Math.min(255, r + 30) + ',' + Math.min(255, g + 26) + ',' + b + ')');
        cellG.addColorStop(1, 'rgb(' + r + ',' + g + ',' + Math.max(180, b - 24) + ')');
      }
      ctx.fillStyle = cellG;
      ctx.shadowColor = accent;
      ctx.shadowBlur = (isHead ? 18 : 7) * bMul;
      if (charging) {
        const wave = 0.84 + Math.sin(elapsed * 4.5 - i * 0.42) * 0.16;
        ctx.globalAlpha = isHead ? 1 : wave;
      }
    } else {
      ctx.fillStyle = 'rgba(255,255,255,0.075)';
    }
    const rad = i === 0 ? [6, 2, 2, 6] : i === segs - 1 ? [2, 6, 6, 2] : 2;
    ctx.beginPath();
    ctx.roundRect(sx, barY, segW, barH, rad);
    ctx.fill();
    ctx.restore();
  }

  // 3. Glowing charge-port energy stream & cascading particles
  if (charging) {
    const headX = padX + (litSegs - 0.5) * (segW + gap);
    const ctrlX = (port.portX + headX) * 0.5 - 8;
    const ctrlY = (port.portY + barY) * 0.52;
    ctx.save();
    const arcG = ctx.createLinearGradient(port.portX, port.portY, headX, barY);
    arcG.addColorStop(0, '#bae6fd');
    arcG.addColorStop(0.5, accent + '88');
    arcG.addColorStop(1, '#e0f4ff');
    ctx.strokeStyle = arcG;
    ctx.lineWidth = 1.6;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.moveTo(port.portX, port.portY);
    ctx.quadraticCurveTo(ctrlX, ctrlY, headX, barY);
    ctx.stroke();

    for (let p = 0; p < 3; p++) {
      const tBead = (elapsed * 0.82 + p / 3) % 1;
      const u = 1 - tBead;
      const bx = u * u * port.portX + 2 * u * tBead * ctrlX + tBead * tBead * headX;
      const by = u * u * port.portY + 2 * u * tBead * ctrlY + tBead * tBead * barY;
      const pG = ctx.createRadialGradient(bx, by, 1, bx, by, 9);
      pG.addColorStop(0, '#ffffff');
      pG.addColorStop(0.4, accent + 'cc');
      pG.addColorStop(1, accent + '00');
      ctx.fillStyle = pG;
      ctx.beginPath();
      ctx.arc(bx, by, 9, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // 4. Vertical Charge Limit Cap Marker (pill right above hood + hairline + km below)
  const capX = padX + cap * barW;
  const pillW = 54, pillH = 26;
  const pillY = Math.max(18, port.roofTopY - 58);
  const pillX = FORMA.clamp(capX - pillW / 2, 16, w - pillW - 16);

  ctx.strokeStyle = 'rgba(255,255,255,0.28)';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(capX, pillY + pillH);
  ctx.lineTo(capX, barY + barH + 18);
  ctx.stroke();

  ctx.fillStyle = 'rgba(18, 22, 30, 0.92)';
  ctx.strokeStyle = 'rgba(255,255,255,0.24)';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.roundRect(pillX, pillY, pillW, pillH, 13);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#f4f7fb';
  ctx.font = '600 12px -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(capPct + '%', pillX + pillW / 2, pillY + 17);

  ctx.fillStyle = '#768499';
  ctx.font = '500 12px -apple-system, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(capKm + ' km', Math.min(w - 18, capX + 18), barY + barH + 38);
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
  ${buildIosStatusBar()}
  <header class="e4-head">
    <span class="e4-dot" id="keyDot"></span>
    <span id="keyState">Locked</span>
  </header>
  <div class="e4-stage" id="keyStage">
    <canvas id="keyCanvas"></canvas>
  </div>
  <div class="e4-actions">
    <div class="e4-act">
      <button type="button" id="btnFrunk" class="e-cir tactile" aria-label="Open Frunk">
        <svg viewBox="0 0 24 24"><path d="M4 15h15l-2-5-5-2-2 3H5z"/><path d="M8 8L6 5"/></svg>
      </button>
      <span>Frunk</span>
    </div>
    <div class="e4-act">
      <button type="button" id="btnRear" class="e-cir tactile" aria-label="Open Trunk">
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
  display: flex; align-items: center; justify-content: center; gap: 8px;
  font-size: 18px; font-weight: 500; color: #dbe4f0;
  margin-top: 14px; flex-shrink: 0;
}
.e4-dot {
  width: 6px; height: 6px; border-radius: 50%;
  background: #6c7788; transition: background-color 200ms ease, box-shadow 200ms ease;
}
.e4-dot.unlocked { background: var(--ev-blue); box-shadow: 0 0 10px var(--ev-blue); }
.e4-stage {
  position: relative; flex: 1; min-height: 340px;
  margin: 0 -22px; cursor: pointer; touch-action: none;
}
#keyCanvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.e4-actions {
  display: flex; align-items: center; justify-content: center; gap: 38px;
  margin-bottom: 46px; flex-shrink: 0;
}
.e4-act { display: flex; flex-direction: column; align-items: center; gap: 8px; }
.e4-act span { font-size: 12.5px; color: var(--app-muted); font-weight: 500; }
.e-cir {
  width: 58px; height: 58px; border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(20, 24, 31, 0.88); color: #dce5f0;
  display: inline-flex; align-items: center; justify-content: center;
}
.e-cir svg {
  width: 22px; height: 22px; stroke: currentColor; fill: none;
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
  // Angular faceted architectural titanium smart-key monolith
  ctx.beginPath();
  ctx.moveTo(0, -h * 0.50);
  ctx.bezierCurveTo(w * 0.30, -h * 0.50, w * 0.44, -h * 0.42, w * 0.49, -h * 0.24);
  ctx.lineTo(w * 0.47, h * 0.16);
  ctx.bezierCurveTo(w * 0.45, h * 0.35, w * 0.36, h * 0.47, w * 0.20, h * 0.50);
  ctx.bezierCurveTo(w * 0.09, h * 0.515, -w * 0.09, h * 0.515, -w * 0.20, h * 0.50);
  ctx.bezierCurveTo(-w * 0.36, h * 0.47, -w * 0.45, h * 0.35, -w * 0.47, h * 0.16);
  ctx.lineTo(-w * 0.49, -h * 0.24);
  ctx.bezierCurveTo(-w * 0.44, -h * 0.42, -w * 0.30, -h * 0.50, 0, -h * 0.50);
  ctx.closePath();
}

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle) {
    tiltX.set(0.18 + Math.sin(elapsed * 0.72) * 0.16);
    tiltY.set(Math.cos(elapsed * 0.55) * 0.10);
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

  // Subtle dark ambient metallic halo behind key
  const halo = ctx.createRadialGradient(cx, cy, 18, cx, cy, 185);
  halo.addColorStop(0, 'rgba(130, 178, 220, 0.11)');
  halo.addColorStop(0.55, 'rgba(56, 189, 248, 0.04)');
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, w, h);

  // Subtle concentric UWB halo circles
  ctx.strokeStyle = 'rgba(255,255,255,0.036)';
  ctx.lineWidth = 1.0;
  [124, 172].forEach((rad) => {
    ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.stroke();
  });

  // Tilted 3D UWB radar orbit split cleanly into back half (behind fob) and front half (in front of fob)
  const orbR = 154;
  const uwbDotAngle = 2.65 + Math.sin(elapsed * 0.45) * 0.18;
  const drawUwbOrbit = (isFront) => {
    ctx.save();
    ctx.translate(cx, cy + 8);
    ctx.rotate(-0.34);
    ctx.strokeStyle = isFront ? 'rgba(186,216,242,0.20)' : 'rgba(186,216,242,0.08)';
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    ctx.ellipse(0, 0, orbR, orbR * 0.34, 0, isFront ? 0 : Math.PI, isFront ? Math.PI : Math.PI * 2);
    ctx.stroke();

    const ticks = 84;
    for (let i = 0; i < ticks; i++) {
      const a = (i / ticks) * Math.PI * 2 + elapsed * 0.24;
      const sa = Math.sin(a);
      if ((isFront && sa < 0) || (!isFront && sa >= 0)) continue;
      const ca = Math.cos(a);
      const isMaj = i % 12 === 0;
      const r0 = orbR - (isMaj ? 2.5 : 0);
      const r1 = orbR + (isMaj ? 7.5 : 3.6);
      const alpha = isFront ? 0.18 + sa * 0.36 : 0.08 + (1 + sa) * 0.09;
      ctx.strokeStyle = i % 21 === 0 ? accent : 'rgba(192,220,244,' + alpha.toFixed(2) + ')';
      ctx.lineWidth = isMaj ? 1.2 : 0.75;
      ctx.beginPath();
      ctx.moveTo(ca * r0, sa * r0 * 0.34);
      ctx.lineTo(ca * r1, sa * r1 * 0.34);
      ctx.stroke();
    }
    if (isFront) {
      const bx = Math.cos(uwbDotAngle) * orbR;
      const by = Math.sin(uwbDotAngle) * orbR * 0.34;
      const trailG = ctx.createRadialGradient(bx, by, 1, bx, by, 24);
      trailG.addColorStop(0, '#e0f4ff');
      trailG.addColorStop(0.28, accent + 'cc');
      trailG.addColorStop(0.65, accent + '34');
      trailG.addColorStop(1, accent + '00');
      ctx.fillStyle = trailG;
      ctx.beginPath();
      ctx.arc(bx, by, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(bx, by, 3.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  };
  drawUwbOrbit(false);

  // Interactive UWB ping pulses
  for (let i = pings.length - 1; i >= 0; i--) {
    pings[i].r += dt * 135;
    pings[i].a -= dt * 1.1;
    if (pings[i].a <= 0) { pings.splice(i, 1); continue; }
    ctx.strokeStyle = accent;
    ctx.globalAlpha = pings[i].a;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(cx, cy, pings[i].r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  // 3D Sculpted Brushed Warm-Titanium & Obsidian-Sapphire Smart Key Fob
  const fw = 104, fh = 266;
  ctx.save();
  ctx.translate(cx - 4, cy);
  ctx.rotate(0.08 + tx * 0.12);

  // Multi-slice extruded 3D titanium side flank
  const depthX = 16 + tx * 11;
  const depthY = 8 + ty * 6;
  for (let s = 7; s >= 1; s--) {
    const f = s / 7;
    ctx.save();
    ctx.translate(depthX * f, depthY * f);
    fobPath(ctx, fw + 6 * f, fh + 3 * f);
    const sideG = ctx.createLinearGradient(-fw * 0.5, -fh * 0.5, fw * 0.5, fh * 0.5);
    sideG.addColorStop(0, '#3e3d3a');
    sideG.addColorStop(0.22, '#a8a399');
    sideG.addColorStop(0.45, '#595854');
    sideG.addColorStop(0.68, '#c2bdb2');
    sideG.addColorStop(0.86, '#383836');
    sideG.addColorStop(1, '#75726a');
    ctx.fillStyle = sideG;
    ctx.fill();
    ctx.restore();
  }

  // Outer machined satin-titanium chamfered bezel chassis
  fobPath(ctx, fw, fh);
  const tiG = ctx.createLinearGradient(-fw * 0.65 + tx * 28, -fh * 0.45, fw * 0.65 + tx * 28, fh * 0.45);
  tiG.addColorStop(0, '#4f4e4b');
  tiG.addColorStop(0.18, '#dfdacf');
  tiG.addColorStop(0.38, '#f7f4ec');
  tiG.addColorStop(0.54, '#7d7b76');
  tiG.addColorStop(0.76, '#d0ccc3');
  tiG.addColorStop(0.92, '#8b8882');
  tiG.addColorStop(1, '#3e3e3c');
  ctx.fillStyle = tiG;
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,253,248,0.54)';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Inner dark recessed chamfer bevel surrounding the glass face
  fobPath(ctx, fw * 0.83, fh * 0.915);
  ctx.fillStyle = '#181a1f';
  ctx.fill();

  // Flush glossy obsidian-sapphire black glass faceplate
  ctx.save();
  fobPath(ctx, fw * 0.77, fh * 0.875);
  const obG = ctx.createLinearGradient(-fw * 0.38, -fh * 0.45, fw * 0.38, fh * 0.45);
  obG.addColorStop(0, '#242b36');
  obG.addColorStop(0.24, '#0c1017');
  obG.addColorStop(0.52, '#06080c');
  obG.addColorStop(0.80, '#121720');
  obG.addColorStop(1, '#040508');
  ctx.fillStyle = obG;
  ctx.fill();
  ctx.clip();

  // Crisp curved upper studio softbox reflection across top of obsidian glass
  const topGlint = ctx.createRadialGradient(0, -fh * 0.36, 3, 0, -fh * 0.30, fw * 0.62);
  topGlint.addColorStop(0, 'rgba(232,244,255,0.34)');
  topGlint.addColorStop(0.52, 'rgba(180,206,232,0.08)');
  topGlint.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = topGlint;
  ctx.fillRect(-fw, -fh * 0.55, fw * 2, fh * 0.55);

  // Subtle moving diagonal sapphire glass reflection sheen
  const sheenX = -10 + tx * 46;
  const shG = ctx.createLinearGradient(sheenX - 34, -fh * 0.5, sheenX + 34, fh * 0.5);
  shG.addColorStop(0, 'rgba(255,255,255,0)');
  shG.addColorStop(0.45, 'rgba(220,234,250,0.14)');
  shG.addColorStop(0.55, 'rgba(220,234,250,0.03)');
  shG.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = shG;
  ctx.fillRect(-fw, -fh, fw * 2, fh * 2);
  ctx.restore();

  // Subtle metallic inner glass rim catchlight
  fobPath(ctx, fw * 0.77, fh * 0.875);
  ctx.strokeStyle = 'rgba(255,255,255,0.18)';
  ctx.lineWidth = 0.9;
  ctx.stroke();

  // Top luminous ice-blue LED status slit
  ctx.save();
  ctx.fillStyle = unlocked ? '#a5f3fc' : '#e0f4ff';
  ctx.shadowColor = accent;
  ctx.shadowBlur = (unlocked ? 18 : 12) * bMul;
  ctx.beginPath();
  ctx.roundRect(-11, -fh * 0.345, 22, 3.6, 1.8);
  ctx.fill();
  ctx.restore();

  // Minimalist centered lock/unlock glyph etched into obsidian glass
  ctx.save();
  ctx.strokeStyle = unlocked ? accent : 'rgba(232,240,250,0.56)';
  ctx.lineWidth = 1.9;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.roundRect(-8.5, -1.5, 17, 13.5, 3);
  ctx.stroke();
  ctx.beginPath();
  if (unlocked) {
    ctx.arc(0, -1.5, 5.4, Math.PI, Math.PI * 1.78, false);
  } else {
    ctx.arc(0, -1.5, 5.4, Math.PI, 0, false);
  }
  ctx.stroke();
  ctx.restore();
  ctx.restore();

  // Front half of tilted 3D UWB radar orbit crossing smoothly in front of the key fob
  drawUwbOrbit(true);
});
`,
      },
    ],
  },
];
