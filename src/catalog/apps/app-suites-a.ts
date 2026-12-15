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

function buildTabbar(activeIndex: number, labels: [string, string, string, string], icons: [string, string, string, string]): string {
  return `<nav class="ios-tabbar" aria-label="Navigation">${labels
    .map(
      (label, i) =>
        `<div class="ios-tab${i === activeIndex ? ' active' : ''}">${icons[i]}<span>${label}</span></div>`
    )
    .join('')}</nav><div class="ios-home-pill"></div>`;
}

const LUMEN_THEME_CSS = `
${COMMON_IOS_BASE}
:root, [data-theme="light"] {
  --app-bg: #f8f6f2;
  --app-surface: #ffffff;
  --app-surface-2: #efece6;
  --app-ink: #1a1816;
  --app-muted: #78726a;
  --app-line: rgba(26, 24, 22, 0.08);
}
[data-theme="dark"] {
  --app-bg: #0c0b0a;
  --app-surface: #171513;
  --app-surface-2: #221f1c;
  --app-ink: #f6f3ee;
  --app-muted: #968f86;
  --app-line: rgba(255, 250, 242, 0.1);
}
`;

const LUMEN_ICONS: [string, string, string, string] = [
  '<svg viewBox="0 0 24 24"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg>',
  '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
  '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l2.5 2.5"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/></svg>',
];

const PULSE_THEME_CSS = `
${COMMON_IOS_BASE}
:root, [data-theme="dark"] {
  --app-bg: #050608;
  --app-surface: #111318;
  --app-surface-2: #191d25;
  --app-ink: #f4f7fb;
  --app-muted: #8490a3;
  --app-line: rgba(255, 255, 255, 0.1);
}
[data-theme="light"] {
  --app-bg: #f3f5f8;
  --app-surface: #ffffff;
  --app-surface-2: #e7ebf2;
  --app-ink: #0f141c;
  --app-muted: #647084;
  --app-line: rgba(15, 20, 28, 0.09);
}
`;

const PULSE_ICONS: [string, string, string, string] = [
  '<svg viewBox="0 0 24 24"><path d="M3 12h4l2.5-6 4 12 2.5-6H21"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>',
  '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/></svg>',
  '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="3.2"/></svg>',
];

const KOHI_THEME_CSS = `
${COMMON_IOS_BASE}
:root, [data-theme="light"] {
  --app-bg: #f7f3ec;
  --app-surface: #fffdf9;
  --app-surface-2: #ede6da;
  --app-ink: #221b16;
  --app-muted: #7c6f63;
  --app-line: rgba(34, 27, 22, 0.09);
}
[data-theme="dark"] {
  --app-bg: #120f0d;
  --app-surface: #1c1714;
  --app-surface-2: #27201c;
  --app-ink: #f6efe6;
  --app-muted: #9e8f82;
  --app-line: rgba(246, 239, 230, 0.11);
}
`;

const KOHI_ICONS: [string, string, string, string] = [
  '<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5M9 2h6"/></svg>',
  '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="12" rx="6" ry="9" transform="rotate(-24 12 12)"/><path d="M9.5 6.5c2 3.5 2 7.5 4.5 11"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M4 7h16M7 12h10M10 17h4"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M5 4h14v16l-7-4-7 4V4z"/></svg>',
];

const VEKTOR_THEME_CSS = `
${COMMON_IOS_BASE}
:root, [data-theme="dark"] {
  --app-bg: #05070a;
  --app-surface: #10141c;
  --app-surface-2: #171d28;
  --app-ink: #f2f6fb;
  --app-muted: #7d8ba1;
  --app-line: rgba(255, 255, 255, 0.1);
}
[data-theme="light"] {
  --app-bg: #f2f5f9;
  --app-surface: #ffffff;
  --app-surface-2: #e5ebf3;
  --app-ink: #0e141d;
  --app-muted: #606e82;
  --app-line: rgba(14, 20, 29, 0.09);
}
`;

const VEKTOR_ICONS: [string, string, string, string] = [
  '<svg viewBox="0 0 24 24"><path d="M5 15l1.5-5.5A2 2 0 0 1 8.4 8h7.2a2 2 0 0 1 1.9 1.5L19 15M4 15h16v3H4z"/><circle cx="7.5" cy="18" r="1.5"/><circle cx="16.5" cy="18" r="1.5"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M4 9c2.5-2 5.5-2 8 0s5.5 2 8 0M4 15c2.5-2 5.5-2 8 0s5.5 2 8 0"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M13 2L5 14h6l-1 8 9-12h-6l0-8z"/></svg>',
  '<svg viewBox="0 0 24 24"><rect x="4" y="6" width="16" height="12" rx="3"/><circle cx="9.5" cy="12" r="1.5"/><path d="M13 12h4"/></svg>',
];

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
      // 01 Living Room Light
      {
        index: '01',
        titleZh: '客厅主灯',
        titleEn: 'Living Room Light',
        subtitleZh: '磨砂穹顶灯色温与亮度调光',
        subtitleEn: 'Frosted dome lamp dimmer & Kelvin control',
        html: `
<div class="ios-screen">
  <header class="ios-header">
    <div>
      <div class="ios-eyebrow">LUMEN · PAVILION</div>
      <div class="ios-title">Living Dome</div>
    </div>
    <button id="pwrBtn" class="pwr-btn tactile" aria-label="Toggle power">
      <span class="ios-dot"></span>
      <span id="pwrLabel">ON</span>
    </button>
  </header>
  <div class="ios-body">
    <div class="lamp-card">
      <canvas id="lampCanvas"></canvas>
      <div class="lamp-readout">
        <div class="lamp-pct tabular"><span id="briNum">78</span><small>%</small></div>
        <div class="lamp-kelvin mono" id="kelvinTxt">3200K · Warm Gallery</div>
      </div>
    </div>
    <div class="ctrl-card">
      <div class="ctrl-row">
        <span class="ctrl-label">Brightness</span>
        <span class="ctrl-val mono" id="briVal">78%</span>
      </div>
      <div id="briTrack" class="slider-track tactile">
        <div id="briFill" class="slider-fill"></div>
        <div id="briThumb" class="slider-thumb"></div>
      </div>
      <div class="ctrl-row" style="margin-top:10px;">
        <span class="ctrl-label">Color Temp</span>
        <span class="ctrl-val mono" id="kelVal">3200K</span>
      </div>
      <div id="kelTrack" class="slider-track kel-track tactile">
        <div id="kelThumb" class="slider-thumb"></div>
      </div>
    </div>
  </div>
  ${buildTabbar(0, ['Light', 'Scenes', 'Climate', 'Energy'], LUMEN_ICONS)}
</div>`,
        css: `
${LUMEN_THEME_CSS}
.pwr-btn {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 5px 10px; border-radius: 999px;
  border: 1px solid var(--app-line); background: var(--app-surface);
  color: var(--app-ink); font-size: 10px; font-weight: 700; letter-spacing: 0.06em;
}
.pwr-btn.off .ios-dot { background: var(--app-muted); box-shadow: none; opacity: 0.4; }
.lamp-card {
  position: relative; flex: 1; min-height: 220px;
  border-radius: 22px; background: var(--app-surface);
  border: 1px solid var(--app-line); overflow: hidden;
  display: flex; flex-direction: column; justify-content: flex-end;
}
#lampCanvas { position: absolute; inset: 0; width: 100%; height: 100%; cursor: ns-resize; touch-action: none; }
.lamp-readout {
  position: relative; z-index: 2; padding: 12px 16px;
  display: flex; align-items: baseline; justify-content: space-between;
  pointer-events: none;
}
.lamp-pct { font-size: 32px; font-weight: 600; letter-spacing: -0.04em; line-height: 1; }
.lamp-pct small { font-size: 14px; font-weight: 500; color: var(--app-muted); margin-left: 2px; }
.lamp-kelvin { font-size: 10px; color: var(--app-muted); font-weight: 500; }
.ctrl-card {
  padding: 13px 14px; border-radius: 18px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  flex-shrink: 0;
}
.ctrl-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 7px; }
.ctrl-label { font-size: 11px; font-weight: 600; color: var(--app-ink); }
.ctrl-val { font-size: 10.5px; color: var(--app-muted); }
.slider-track {
  position: relative; height: 22px; border-radius: 999px;
  background: var(--app-surface-2); touch-action: none;
}
.kel-track {
  background: linear-gradient(90deg, #f59e0b 0%, #fde68a 42%, #f8fafc 72%, #bae6fd 100%);
  border: 1px solid var(--app-line);
}
.slider-fill {
  position: absolute; left: 0; top: 0; bottom: 0; border-radius: 999px;
  background: var(--accent); opacity: 0.9; pointer-events: none;
}
.slider-thumb {
  position: absolute; top: 50%; width: 18px; height: 18px;
  border-radius: 50%; background: #ffffff;
  border: 1.5px solid rgba(0,0,0,0.14);
  box-shadow: 0 2px 6px rgba(0,0,0,0.18);
  transform: translate(-50%, -50%); pointer-events: none;
}
`,
        js: `
const canvas = document.getElementById('lampCanvas');
const ctx = canvas.getContext('2d');
const pwrBtn = document.getElementById('pwrBtn');
const pwrLabel = document.getElementById('pwrLabel');
const briNum = document.getElementById('briNum');
const briVal = document.getElementById('briVal');
const kelVal = document.getElementById('kelVal');
const kelvinTxt = document.getElementById('kelvinTxt');
const briTrack = document.getElementById('briTrack');
const briFill = document.getElementById('briFill');
const briThumb = document.getElementById('briThumb');
const kelTrack = document.getElementById('kelTrack');
const kelThumb = document.getElementById('kelThumb');

let isOn = true;
const briSpring = new FORMA.Spring(0.78, { stiffness: 220, damping: 24 });
const kelSpring = new FORMA.Spring(0.18, { stiffness: 220, damping: 24 }); // 0=2700K, 1=6500K
const idle = FORMA.createIdleController(stage, 3600);

function kelvinToRGB(t) {
  // t in [0, 1] -> 2700K amber to 6500K cool gallery white
  const r = Math.round(FORMA.lerp(255, 214, t));
  const g = Math.round(FORMA.lerp(184, 234, t));
  const b = Math.round(FORMA.lerp(104, 255, t));
  return [r, g, b];
}

function updateUI() {
  const b = FORMA.clamp(briSpring.value, 0, 1);
  const k = FORMA.clamp(kelSpring.value, 0, 1);
  const pct = Math.round(b * 100);
  const kelvin = Math.round(FORMA.lerp(2700, 6500, k) / 50) * 50;
  briNum.textContent = String(isOn ? pct : 0);
  briVal.textContent = (isOn ? pct : 0) + '%';
  kelVal.textContent = kelvin + 'K';
  const mood = kelvin < 3400 ? 'Warm Gallery' : kelvin < 4800 ? 'Neutral Plaster' : 'North Daylight';
  kelvinTxt.textContent = isOn ? (kelvin + 'K · ' + mood) : 'Standby · Off';
  const dispB = isOn ? b : 0;
  briFill.style.width = (dispB * 100).toFixed(1) + '%';
  briThumb.style.left = FORMA.clamp(dispB * 100, 6, 94).toFixed(1) + '%';
  kelThumb.style.left = FORMA.clamp(k * 100, 6, 94).toFixed(1) + '%';
  pwrBtn.classList.toggle('off', !isOn);
  pwrLabel.textContent = isOn ? 'ON' : 'OFF';
}

function bindSlider(track, onRatio) {
  let dragging = false;
  const setFromEvent = (e) => {
    const r = track.getBoundingClientRect();
    const ratio = FORMA.clamp((e.clientX - r.left) / Math.max(r.width, 1), 0, 1);
    isOn = true;
    idle.markInput();
    onRatio(ratio);
  };
  track.addEventListener('pointerdown', (e) => { dragging = true; track.setPointerCapture(e.pointerId); setFromEvent(e); });
  track.addEventListener('pointermove', (e) => { if (dragging) setFromEvent(e); });
  track.addEventListener('pointerup', () => { dragging = false; });
}

bindSlider(briTrack, (r) => briSpring.set(FORMA.clamp(r, 0.05, 1)));
bindSlider(kelTrack, (r) => kelSpring.set(r));

// Drag vertically on canvas to dim
let canvasDrag = false;
canvas.addEventListener('pointerdown', (e) => {
  canvasDrag = true;
  canvas.setPointerCapture(e.pointerId);
  const r = canvas.getBoundingClientRect();
  isOn = true;
  briSpring.set(FORMA.clamp(1 - (e.clientY - r.top) / Math.max(r.height, 1), 0.08, 1));
});
canvas.addEventListener('pointermove', (e) => {
  if (!canvasDrag) return;
  const r = canvas.getBoundingClientRect();
  briSpring.set(FORMA.clamp(1 - (e.clientY - r.top) / Math.max(r.height, 1), 0.08, 1));
});
canvas.addEventListener('pointerup', () => { canvasDrag = false; });

pwrBtn.addEventListener('click', () => {
  isOn = !isOn;
  idle.markInput();
  updateUI();
});

FORMA.createLoop(({ dt, elapsed }) => {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(rect.width, 200);
  const h = Math.max(rect.height, 200);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (idle.idle && isOn) {
    briSpring.set(0.74 + Math.sin(elapsed * 0.7) * 0.14);
    kelSpring.set(0.24 + Math.sin(elapsed * 0.45 + 1.1) * 0.18);
  }
  briSpring.step(dt);
  kelSpring.step(dt);
  updateUI();

  const glowMul = Number(FORMA.params.glow || 1);
  const b = isOn ? FORMA.clamp(briSpring.value, 0, 1) : 0.02;
  const k = FORMA.clamp(kelSpring.value, 0, 1);
  const [cr, cg, cb] = kelvinToRGB(k);
  const dark = FORMA.theme === 'dark';

  const cx = w * 0.5;
  const domeY = h * 0.42;
  const domeR = Math.min(w * 0.28, 66);

  // Volumetric downward light cone
  if (b > 0.03) {
    const breathe = 1 + Math.sin(elapsed * 1.8) * 0.025;
    const coneGrad = ctx.createRadialGradient(cx, domeY + 14, 6, cx, domeY + 62, h * 0.72 * breathe);
    coneGrad.addColorStop(0, 'rgba(' + cr + ',' + cg + ',' + cb + ',' + (b * 0.55 * glowMul).toFixed(3) + ')');
    coneGrad.addColorStop(0.52, 'rgba(' + cr + ',' + cg + ',' + cb + ',' + (b * 0.18 * glowMul).toFixed(3) + ')');
    coneGrad.addColorStop(1, 'rgba(' + cr + ',' + cg + ',' + cb + ',0)');
    ctx.fillStyle = coneGrad;
    ctx.beginPath();
    ctx.moveTo(cx - domeR * 0.9, domeY + 4);
    ctx.lineTo(cx + domeR * 0.9, domeY + 4);
    ctx.lineTo(cx + w * 0.65, h);
    ctx.lineTo(cx - w * 0.65, h);
    ctx.closePath();
    ctx.fill();
  }

  // Pendant cord
  ctx.strokeStyle = dark ? 'rgba(255,255,255,0.22)' : 'rgba(26,24,22,0.22)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(cx, 0);
  ctx.lineTo(cx, domeY - domeR * 0.85);
  ctx.stroke();

  // Brass cap
  ctx.fillStyle = dark ? '#3a342e' : '#3d352e';
  ctx.beginPath();
  ctx.roundRect(cx - 12, domeY - domeR * 0.92, 24, 10, 4);
  ctx.fill();

  // Frosted Flos-style dome shade
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, domeY, domeR, Math.PI, 0, false);
  ctx.quadraticCurveTo(cx + domeR, domeY + 12, cx, domeY + 12);
  ctx.quadraticCurveTo(cx - domeR, domeY + 12, cx - domeR, domeY);
  ctx.closePath();

  const domeGrad = ctx.createRadialGradient(cx - domeR * 0.25, domeY - domeR * 0.45, 6, cx, domeY + 4, domeR * 1.15);
  if (dark) {
    domeGrad.addColorStop(0, 'rgba(' + Math.min(255, cr + 25) + ',' + Math.min(255, cg + 25) + ',' + Math.min(255, cb + 25) + ',' + (0.28 + b * 0.7).toFixed(3) + ')');
    domeGrad.addColorStop(0.7, 'rgba(' + cr + ',' + cg + ',' + cb + ',' + (0.14 + b * 0.45).toFixed(3) + ')');
    domeGrad.addColorStop(1, 'rgba(32,29,26,0.92)');
  } else {
    domeGrad.addColorStop(0, '#ffffff');
    domeGrad.addColorStop(0.55, 'rgba(' + cr + ',' + cg + ',' + cb + ',' + (0.25 + b * 0.52).toFixed(3) + ')');
    domeGrad.addColorStop(1, 'rgba(218,210,198,0.92)');
  }
  ctx.fillStyle = domeGrad;
  ctx.fill();
  ctx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(26,24,22,0.1)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Inner glowing bulb diffuser ellipse
  ctx.beginPath();
  ctx.ellipse(cx, domeY + 4, domeR * 0.86, 8, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(' + cr + ',' + cg + ',' + cb + ',' + (0.16 + b * 0.84).toFixed(3) + ')';
  ctx.fill();
  ctx.restore();

  // Subtle floor pool reflection
  if (b > 0.05) {
    const pool = ctx.createRadialGradient(cx, h - 34, 4, cx, h - 34, w * 0.42);
    pool.addColorStop(0, 'rgba(' + cr + ',' + cg + ',' + cb + ',' + (b * 0.28 * glowMul).toFixed(3) + ')');
    pool.addColorStop(1, 'rgba(' + cr + ',' + cg + ',' + cb + ',0)');
    ctx.fillStyle = pool;
    ctx.beginPath();
    ctx.ellipse(cx, h - 34, w * 0.42, 18, 0, 0, Math.PI * 2);
    ctx.fill();
  }
});
`,
      },
      // 02 Spatial Scenes
      {
        index: '02',
        titleZh: '空间场景',
        titleEn: 'Spatial Scenes',
        subtitleZh: '四组建筑级光影场景平滑过渡',
        subtitleEn: '4 architectural light scenes with smooth glow transitions',
        html: `
<div class="ios-screen">
  <header class="ios-header">
    <div>
      <div class="ios-eyebrow">LUMEN · ATMOSPHERE</div>
      <div class="ios-title">Spatial Scenes</div>
    </div>
    <div class="ios-badge"><span class="ios-dot"></span><span id="activeTag">Gallery</span></div>
  </header>
  <div class="ios-body">
    <div class="preview-strip">
      <canvas id="sceneCanvas"></canvas>
      <div class="preview-meta">
        <div class="preview-name" id="sceneTitle">Gallery Daylight</div>
        <div class="preview-sub mono" id="sceneSpecs">4200K · 82% · 4 Zones</div>
      </div>
    </div>
    <div class="scene-grid" id="sceneGrid">
      <button class="scene-card tactile" data-scene="0">
        <span class="scene-orb" style="background:radial-gradient(circle at 30% 30%, #fef3c7, #f59e0b)"></span>
        <div class="scene-name">Morning</div>
        <div class="scene-k mono">3400K · 70%</div>
      </button>
      <button class="scene-card tactile active" data-scene="1">
        <span class="scene-orb" style="background:radial-gradient(circle at 30% 30%, #ffffff, #bae6fd)"></span>
        <div class="scene-name">Gallery</div>
        <div class="scene-k mono">4200K · 82%</div>
      </button>
      <button class="scene-card tactile" data-scene="2">
        <span class="scene-orb" style="background:radial-gradient(circle at 30% 30%, #fed7aa, #9a3412)"></span>
        <div class="scene-name">Cinema</div>
        <div class="scene-k mono">2400K · 22%</div>
      </button>
      <button class="scene-card tactile" data-scene="3">
        <span class="scene-orb" style="background:radial-gradient(circle at 30% 30%, #c7d2fe, #312e81)"></span>
        <div class="scene-name">Night</div>
        <div class="scene-k mono">2200K · 12%</div>
      </button>
    </div>
  </div>
  ${buildTabbar(1, ['Light', 'Scenes', 'Climate', 'Energy'], LUMEN_ICONS)}
</div>`,
        css: `
${LUMEN_THEME_CSS}
.preview-strip {
  position: relative; height: 156px; border-radius: 22px;
  overflow: hidden; border: 1px solid var(--app-line);
  background: var(--app-surface); display: flex; align-items: flex-end;
  flex-shrink: 0;
}
#sceneCanvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.preview-meta {
  position: relative; z-index: 2; padding: 14px 16px; width: 100%;
  background: linear-gradient(180deg, transparent, rgba(0,0,0,0.42));
  color: #ffffff;
}
.preview-name { font-size: 16px; font-weight: 600; letter-spacing: -0.02em; }
.preview-sub { font-size: 10px; opacity: 0.85; margin-top: 2px; }
.scene-grid {
  flex: 1; display: grid; grid-template-columns: 1fr 1fr; gap: 10px;
}
.scene-card {
  position: relative; border-radius: 18px; padding: 14px 12px;
  background: var(--app-surface); border: 1.5px solid var(--app-line);
  display: flex; flex-direction: column; align-items: flex-start; justify-content: space-between;
  text-align: left; color: var(--app-ink);
}
.scene-card.active {
  border-color: var(--accent);
  box-shadow: 0 8px 20px rgba(0,0,0,0.06);
}
.scene-orb {
  width: 28px; height: 28px; border-radius: 50%;
  box-shadow: 0 4px 12px rgba(0,0,0,0.14);
}
.scene-name { font-size: 13.5px; font-weight: 600; letter-spacing: -0.015em; margin-top: 10px; }
.scene-k { font-size: 10px; color: var(--app-muted); margin-top: 2px; }
`,
        js: `
const SCENES = [
  { key: 'Morning', title: 'Morning Sunbeam', specs: '3400K · 70% · 4 Zones', c1: [254, 215, 130], c2: [245, 158, 11], bg: [46, 34, 22] },
  { key: 'Gallery', title: 'Gallery Daylight', specs: '4200K · 82% · 4 Zones', c1: [244, 248, 255], c2: [186, 218, 245], bg: [38, 44, 54] },
  { key: 'Cinema', title: 'Cinema Ember', specs: '2400K · 22% · 2 Zones', c1: [251, 146, 60], c2: [124, 45, 18], bg: [22, 14, 12] },
  { key: 'Night', title: 'Nocturne Sanctuary', specs: '2200K · 12% · 1 Zone', c1: [165, 180, 252], c2: [49, 46, 129], bg: [12, 13, 24] }
];
let currentIdx = 1;
const curC1 = [...SCENES[1].c1];
const curC2 = [...SCENES[1].c2];
const curBg = [...SCENES[1].bg];
const idle = FORMA.createIdleController(stage, 4200);
let lastAuto = 0;

const canvas = document.getElementById('sceneCanvas');
const ctx = canvas.getContext('2d');
const cards = Array.from(document.querySelectorAll('.scene-card'));
const activeTag = document.getElementById('activeTag');
const sceneTitle = document.getElementById('sceneTitle');
const sceneSpecs = document.getElementById('sceneSpecs');

function selectScene(idx) {
  currentIdx = idx;
  cards.forEach((c, i) => c.classList.toggle('active', i === idx));
  activeTag.textContent = SCENES[idx].key;
  sceneTitle.textContent = SCENES[idx].title;
  sceneSpecs.textContent = SCENES[idx].specs;
}

cards.forEach((card) => {
  card.addEventListener('click', () => {
    idle.markInput();
    selectScene(Number(card.dataset.scene));
  });
});

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle && elapsed - lastAuto > 3.6) {
    lastAuto = elapsed;
    selectScene((currentIdx + 1) % SCENES.length);
  }
  const target = SCENES[currentIdx];
  const k = 1 - Math.exp(-dt * 4.5);
  for (let i = 0; i < 3; i++) {
    curC1[i] = FORMA.lerp(curC1[i], target.c1[i], k);
    curC2[i] = FORMA.lerp(curC2[i], target.c2[i], k);
    curBg[i] = FORMA.lerp(curBg[i], target.bg[i], k);
  }

  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(rect.width, 200);
  const h = Math.max(rect.height, 140);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  ctx.fillStyle = 'rgb(' + curBg.map(Math.round).join(',') + ')';
  ctx.fillRect(0, 0, w, h);

  // Architectural wall wash beams
  const glow = Number(FORMA.params.glow || 1);
  for (let i = 0; i < 3; i++) {
    const bx = w * (0.2 + i * 0.3) + Math.sin(elapsed * 0.6 + i) * 6;
    const g = ctx.createRadialGradient(bx, 18, 4, bx, h * 0.65, w * 0.42);
    g.addColorStop(0, 'rgba(' + curC1.map(Math.round).join(',') + ',' + (0.72 * glow).toFixed(2) + ')');
    g.addColorStop(0.55, 'rgba(' + curC2.map(Math.round).join(',') + ',' + (0.3 * glow).toFixed(2) + ')');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }

  // Minimalist architectural louver lines
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 1;
  for (let x = 24; x < w; x += 36) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
});
`,
      },
      // 03 Thermostat Dial
      {
        index: '03',
        titleZh: '恒温旋钮',
        titleEn: 'Thermostat Dial',
        subtitleZh: '磁吸刻度精密温控环与模式切换',
        subtitleEn: 'Precision circular ring with magnetic ticks & HVAC pills',
        html: `
<div class="ios-screen">
  <header class="ios-header">
    <div>
      <div class="ios-eyebrow">LUMEN · CLIMATE</div>
      <div class="ios-title">Thermostat</div>
    </div>
    <div class="ios-badge"><span class="ios-dot"></span><span id="modePill">Heat</span></div>
  </header>
  <div class="ios-body">
    <div class="dial-stage">
      <canvas id="dialCanvas"></canvas>
      <div class="dial-center">
        <div class="dial-tag">TARGET</div>
        <div class="dial-temp tabular"><span id="tempVal">22.0</span><small>°C</small></div>
        <div class="dial-sub mono" id="roomInfo">Indoor 21.2° · 46% RH</div>
      </div>
    </div>
    <div class="stepper-row">
      <button id="minusBtn" class="step-btn tactile">−</button>
      <div class="mode-pills" id="modePills">
        <button class="m-pill tactile active" data-mode="Heat">Heat</button>
        <button class="m-pill tactile" data-mode="Cool">Cool</button>
        <button class="m-pill tactile" data-mode="Eco">Eco</button>
      </div>
      <button id="plusBtn" class="step-btn tactile">+</button>
    </div>
  </div>
  ${buildTabbar(2, ['Light', 'Scenes', 'Climate', 'Energy'], LUMEN_ICONS)}
</div>`,
        css: `
${LUMEN_THEME_CSS}
.dial-stage {
  position: relative; flex: 1; min-height: 260px;
  border-radius: 24px; background: var(--app-surface);
  border: 1px solid var(--app-line);
  display: flex; align-items: center; justify-content: center;
}
#dialCanvas { position: absolute; inset: 0; width: 100%; height: 100%; cursor: grab; touch-action: none; }
.dial-center { position: relative; z-index: 2; text-align: center; pointer-events: none; }
.dial-tag { font-size: 9px; font-weight: 700; letter-spacing: 0.14em; color: var(--app-muted); }
.dial-temp { font-size: 40px; font-weight: 600; letter-spacing: -0.04em; line-height: 1.05; margin: 2px 0; }
.dial-temp small { font-size: 16px; font-weight: 500; color: var(--app-muted); }
.dial-sub { font-size: 10px; color: var(--app-muted); }
.stepper-row {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  padding: 10px; border-radius: 18px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  flex-shrink: 0;
}
.step-btn {
  width: 38px; height: 38px; border-radius: 12px;
  border: 1px solid var(--app-line); background: var(--app-surface-2);
  color: var(--app-ink); font-size: 18px; font-weight: 500;
}
.mode-pills { display: flex; gap: 4px; flex: 1; justify-content: center; }
.m-pill {
  flex: 1; padding: 8px 6px; border-radius: 11px;
  border: 1px solid transparent; background: transparent;
  color: var(--app-muted); font-size: 11px; font-weight: 600;
}
.m-pill.active {
  background: var(--accent); color: #ffffff;
}
`,
        js: `
const canvas = document.getElementById('dialCanvas');
const ctx = canvas.getContext('2d');
const tempVal = document.getElementById('tempVal');
const modePill = document.getElementById('modePill');
const minusBtn = document.getElementById('minusBtn');
const plusBtn = document.getElementById('plusBtn');
const pills = Array.from(document.querySelectorAll('.m-pill'));

const MIN_T = 16, MAX_T = 28;
const tempSpring = new FORMA.Spring(22.0, { stiffness: 240, damping: 24 });
let mode = 'Heat';
let dragging = false;
const idle = FORMA.createIdleController(stage, 3800);

function setTemp(t) {
  const snapped = Math.round(FORMA.clamp(t, MIN_T, MAX_T) * 2) / 2;
  tempSpring.set(snapped);
}

minusBtn.addEventListener('click', () => { idle.markInput(); setTemp(tempSpring.target - 0.5); });
plusBtn.addEventListener('click', () => { idle.markInput(); setTemp(tempSpring.target + 0.5); });
pills.forEach((p) => {
  p.addEventListener('click', () => {
    idle.markInput();
    mode = p.dataset.mode;
    modePill.textContent = mode;
    pills.forEach((b) => b.classList.toggle('active', b === p));
    if (mode === 'Cool') setTemp(19.5);
    else if (mode === 'Eco') setTemp(20.5);
    else setTemp(22.5);
  });
});

function updateFromPointer(e) {
  const r = canvas.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;
  let ang = Math.atan2(e.clientY - cy, e.clientX - cx);
  // Arc spans from 135deg (0.75*PI) clockwise to 405deg (2.25*PI)
  if (ang < Math.PI * 0.5) ang += Math.PI * 2;
  const start = Math.PI * 0.75;
  const span = Math.PI * 1.5;
  const ratio = FORMA.clamp((ang - start) / span, 0, 1);
  setTemp(FORMA.lerp(MIN_T, MAX_T, ratio));
}

canvas.addEventListener('pointerdown', (e) => { dragging = true; canvas.setPointerCapture(e.pointerId); idle.markInput(); updateFromPointer(e); });
canvas.addEventListener('pointermove', (e) => { if (dragging) updateFromPointer(e); });
canvas.addEventListener('pointerup', () => { dragging = false; });

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle) {
    tempSpring.set(22 + Math.sin(elapsed * 0.65) * 1.8);
  }
  const t = tempSpring.step(dt);
  tempVal.textContent = t.toFixed(1);

  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(rect.width, 200);
  const h = Math.max(rect.height, 220);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const cx = w / 2, cy = h / 2;
  const radius = Math.min(w, h) * 0.4;
  const start = Math.PI * 0.75;
  const span = Math.PI * 1.5;
  const ratio = FORMA.clamp((t - MIN_T) / (MAX_T - MIN_T), 0, 1);
  const accent = FORMA.params.accent || '#d97706';
  const dark = FORMA.theme === 'dark';

  // Magnetic ticks
  const ticks = 48;
  for (let i = 0; i <= ticks; i++) {
    const tr = i / ticks;
    const a = start + tr * span;
    const active = tr <= ratio;
    const major = i % 8 === 0;
    const inner = radius - (major ? 14 : 9);
    const outer = radius + (active && Math.abs(tr - ratio) < 0.03 ? 4 : 0);
    ctx.strokeStyle = active ? accent : (dark ? 'rgba(255,255,255,0.16)' : 'rgba(26,24,22,0.13)');
    ctx.lineWidth = major ? 2 : 1.25;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
    ctx.lineTo(cx + Math.cos(a) * outer, cy + Math.sin(a) * outer);
    ctx.stroke();
  }

  // Active glowing arc
  ctx.save();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.shadowColor = accent;
  ctx.shadowBlur = 12 * Number(FORMA.params.glow || 1);
  ctx.beginPath();
  ctx.arc(cx, cy, radius - 22, start, start + ratio * span);
  ctx.stroke();
  ctx.restore();

  // Knob indicator dot
  const ka = start + ratio * span;
  const kx = cx + Math.cos(ka) * (radius - 22);
  const ky = cy + Math.sin(ka) * (radius - 22);
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = accent;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(kx, ky, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
});
`,
      },
      // 04 Whole-Home Energy
      {
        index: '04',
        titleZh: '全屋能耗',
        titleEn: 'Whole-Home Energy',
        subtitleZh: '分时千瓦时柱状图与房间能耗拆分',
        subtitleEn: 'Minimalist hourly kWh bar chart & room breakdown',
        html: `
<div class="ios-screen">
  <header class="ios-header">
    <div>
      <div class="ios-eyebrow">LUMEN · TELEMETRY</div>
      <div class="ios-title">Home Energy</div>
    </div>
    <div class="ios-badge mono">−12% wk</div>
  </header>
  <div class="ios-body">
    <div class="energy-hero">
      <div class="energy-top">
        <div>
          <div class="energy-num tabular"><span id="kwhVal">14.8</span><small>kWh</small></div>
          <div class="energy-sub mono" id="hourLabel">Today · Peak 19:00 (2.4 kWh)</div>
        </div>
        <div class="solar-tag">Solar 64%</div>
      </div>
      <canvas id="barCanvas"></canvas>
    </div>
    <div class="rooms-card">
      <div class="room-row"><span class="r-name">Living Pavilion</span><div class="r-bar"><i style="width:76%"></i></div><span class="r-val mono">6.2 kWh</span></div>
      <div class="room-row"><span class="r-name">Atelier Studio</span><div class="r-bar"><i style="width:52%"></i></div><span class="r-val mono">4.4 kWh</span></div>
      <div class="room-row"><span class="r-name">Kitchen & Dining</span><div class="r-bar"><i style="width:38%"></i></div><span class="r-val mono">4.2 kWh</span></div>
    </div>
  </div>
  ${buildTabbar(3, ['Light', 'Scenes', 'Climate', 'Energy'], LUMEN_ICONS)}
</div>`,
        css: `
${LUMEN_THEME_CSS}
.energy-hero {
  flex: 1; min-height: 215px; padding: 14px;
  border-radius: 22px; background: var(--app-surface);
  border: 1px solid var(--app-line);
  display: flex; flex-direction: column;
}
.energy-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px; }
.energy-num { font-size: 30px; font-weight: 600; letter-spacing: -0.04em; line-height: 1; }
.energy-num small { font-size: 12px; color: var(--app-muted); margin-left: 3px; font-weight: 500; }
.energy-sub { font-size: 9.5px; color: var(--app-muted); margin-top: 4px; }
.solar-tag {
  font-size: 9.5px; font-weight: 700; padding: 4px 8px; border-radius: 999px;
  background: var(--app-surface-2); color: var(--accent);
}
#barCanvas { flex: 1; width: 100%; min-height: 120px; cursor: pointer; touch-action: none; }
.rooms-card {
  padding: 12px 14px; border-radius: 18px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  display: flex; flex-direction: column; gap: 11px; flex-shrink: 0;
}
.room-row { display: grid; grid-template-columns: 92px 1fr 48px; align-items: center; gap: 8px; }
.r-name { font-size: 11px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.r-bar { height: 6px; border-radius: 999px; background: var(--app-surface-2); overflow: hidden; }
.r-bar i { display: block; height: 100%; border-radius: 999px; background: var(--accent); opacity: 0.85; }
.r-val { font-size: 10px; color: var(--app-muted); text-align: right; }
`,
        js: `
const canvas = document.getElementById('barCanvas');
const ctx = canvas.getContext('2d');
const hourLabel = document.getElementById('hourLabel');
const DATA = [0.6, 0.5, 0.8, 1.3, 1.1, 0.9, 1.2, 1.6, 1.9, 2.4, 1.7, 0.8];
const HOURS = ['08:00','09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','19:00','21:00','23:00'];
let selected = 9;
const idle = FORMA.createIdleController(stage, 3600);

function pickFromEvent(e) {
  const r = canvas.getBoundingClientRect();
  const idx = Math.floor(FORMA.clamp((e.clientX - r.left) / Math.max(r.width, 1), 0, 0.999) * DATA.length);
  selected = idx;
  hourLabel.textContent = HOURS[idx] + ' · ' + DATA[idx].toFixed(1) + ' kWh ' + (idx === 9 ? '(Peak)' : '');
}
canvas.addEventListener('pointerdown', (e) => { idle.markInput(); pickFromEvent(e); });
canvas.addEventListener('pointermove', (e) => { if (e.buttons > 0) pickFromEvent(e); });

FORMA.createLoop(({ elapsed }) => {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(rect.width, 180);
  const h = Math.max(rect.height, 110);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const accent = FORMA.params.accent || '#d97706';
  const dark = FORMA.theme === 'dark';
  const gap = 6;
  const barW = (w - gap * (DATA.length - 1)) / DATA.length;
  const maxV = 2.6;
  const bottom = h - 18;

  // Baseline
  ctx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(26,24,22,0.08)';
  ctx.beginPath();
  ctx.moveTo(0, bottom);
  ctx.lineTo(w, bottom);
  ctx.stroke();

  DATA.forEach((val, i) => {
    const pulse = i === selected ? 1 + Math.sin(elapsed * 3) * 0.03 : 1;
    const bh = (val / maxV) * (bottom - 14) * pulse;
    const x = i * (barW + gap);
    const y = bottom - bh;

    ctx.save();
    if (i === selected) {
      ctx.fillStyle = accent;
      ctx.shadowColor = accent;
      ctx.shadowBlur = 12 * Number(FORMA.params.glow || 1);
    } else {
      ctx.fillStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(26,24,22,0.13)';
    }
    ctx.beginPath();
    ctx.roundRect(x, y, barW, bh, 4);
    ctx.fill();
    ctx.restore();

    if (i % 3 === 0 || i === selected) {
      ctx.fillStyle = i === selected ? accent : (dark ? '#8e8880' : '#78726a');
      ctx.font = '600 8.5px ui-monospace, SFMono-Regular, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(HOURS[i].slice(0, 2), x + barW / 2, h - 4);
    }
  });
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
    summaryZh: '面向智能体能指环的暗黑硬件感四屏套件，包含 3D 钛银指环与实时心电、睡眠分期结构、三环运动负荷与指环固件遥测。',
    summaryEn: 'A 4-screen OLED dark wearable suite featuring a 3D brushed titanium smart ring with live ECG trace, layered sleep architecture, triple activity arcs, and hardware telemetry.',
    tags: ['4 屏套系', '运动健康', '暗黑质感'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    accentColor: '#38bdf8',
    params: [
      { key: 'accent', labelZh: '光学主题色', labelEn: 'Optical Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'pulseRate', labelZh: '心率演示倍率', labelEn: 'Pulse Cadence', type: 'range', defaultValue: 1, min: 0.6, max: 1.6, step: 0.1 },
    ],
    designNotes: {
      intentZh: '以 OLED 深黑底板衬托拉丝钛金属光泽与生物传感微光，所有指标使用等宽数字确保呼吸级可读性。',
      intentEn: 'Frames brushed titanium reflections and optical sensor glow against OLED black with tabular biometric typography.',
      useCasesZh: ['智能指环与可穿戴健康 App', '运动恢复与睡眠监测面板', '医疗级心电遥测移动端'],
      useCasesEn: ['Smart ring companion apps', 'Sleep & recovery dashboards', 'Wearable biometric telemetry'],
      engineeringZh: ['Canvas 金属各向异性高光与滚动 ECG 心电示波', '触摸可擦洗的睡眠分期轴与三环发光圆弧'],
      engineeringEn: ['Canvas anisotropic titanium ring shader & live ECG oscilloscope', 'Scrubbable sleep architecture timeline & luminous radial rings'],
    },
    screens: [
      // 01 Readiness & ECG
      {
        index: '01',
        titleZh: '就绪指数',
        titleEn: 'Readiness & ECG',
        subtitleZh: '3D 钛银指环、就绪分 92 与实时心电',
        subtitleEn: '3D brushed titanium ring, readiness 92 & live ECG',
        html: `
<div class="ios-screen">
  <header class="ios-header">
    <div>
      <div class="ios-eyebrow">PULSE · TI-RING GEN 4</div>
      <div class="ios-title">Readiness</div>
    </div>
    <div class="ios-badge"><span class="ios-dot"></span><span class="mono">62 BPM</span></div>
  </header>
  <div class="ios-body">
    <div class="ring-hero">
      <canvas id="ringCanvas"></canvas>
      <div class="score-overlay">
        <div class="score-num tabular" id="scoreNum">92</div>
        <div class="score-label">OPTIMAL PEAK</div>
      </div>
      <div class="spin-hint mono">DRAG TO INSPECT TI-6AL-4V</div>
    </div>
    <div class="ecg-card">
      <div class="ecg-head">
        <span>Live Optical ECG</span>
        <span class="mono" style="color:var(--accent)">HRV 74 ms</span>
      </div>
      <canvas id="ecgCanvas"></canvas>
    </div>
  </div>
  ${buildTabbar(0, ['Readiness', 'Sleep', 'Activity', 'Ring'], PULSE_ICONS)}
</div>`,
        css: `
${PULSE_THEME_CSS}
.ring-hero {
  position: relative; flex: 1; min-height: 225px;
  border-radius: 22px; background: var(--app-surface);
  border: 1px solid var(--app-line); overflow: hidden;
  display: flex; align-items: center; justify-content: center;
}
#ringCanvas { position: absolute; inset: 0; width: 100%; height: 100%; cursor: grab; touch-action: none; }
.score-overlay { position: relative; z-index: 2; text-align: center; pointer-events: none; margin-top: -6px; }
.score-num { font-size: 42px; font-weight: 700; letter-spacing: -0.05em; line-height: 1; }
.score-label { font-size: 8.5px; font-weight: 700; letter-spacing: 0.16em; color: var(--accent); margin-top: 3px; }
.spin-hint {
  position: absolute; bottom: 10px; left: 0; right: 0; text-align: center;
  font-size: 8.5px; color: var(--app-muted); letter-spacing: 0.1em; pointer-events: none;
}
.ecg-card {
  height: 112px; padding: 11px 13px; border-radius: 18px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  display: flex; flex-direction: column; flex-shrink: 0;
}
.ecg-head { display: flex; justify-content: space-between; font-size: 10.5px; font-weight: 600; margin-bottom: 6px; }
#ecgCanvas { flex: 1; width: 100%; }
`,
        js: `
const ringCanvas = document.getElementById('ringCanvas');
const rctx = ringCanvas.getContext('2d');
const ecgCanvas = document.getElementById('ecgCanvas');
const ectx = ecgCanvas.getContext('2d');

let spinAngle = 0;
let spinVel = 0.55;
let dragging = false;
let lastX = 0;

ringCanvas.addEventListener('pointerdown', (e) => {
  dragging = true; lastX = e.clientX;
  ringCanvas.setPointerCapture(e.pointerId);
});
ringCanvas.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const dx = e.clientX - lastX;
  lastX = e.clientX;
  spinAngle += dx * 0.025;
  spinVel = dx * 0.12;
});
ringCanvas.addEventListener('pointerup', () => { dragging = false; });

function ecgWave(phase) {
  const p = ((phase % 1) + 1) % 1;
  if (p > 0.14 && p < 0.21) return Math.sin((p - 0.14) / 0.07 * Math.PI) * 0.22;
  if (p > 0.27 && p < 0.30) return -0.25;
  if (p >= 0.30 && p < 0.34) return Math.sin((p - 0.30) / 0.04 * Math.PI) * 1.0;
  if (p >= 0.34 && p < 0.38) return -0.35 * Math.sin((p - 0.34) / 0.04 * Math.PI);
  if (p > 0.48 && p < 0.62) return Math.sin((p - 0.48) / 0.14 * Math.PI) * 0.32;
  return 0;
}

FORMA.createLoop(({ dt, elapsed }) => {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const accent = FORMA.params.accent || '#38bdf8';
  const rate = Number(FORMA.params.pulseRate || 1);

  if (!dragging) {
    spinVel = FORMA.lerp(spinVel, 0.42, 1 - Math.exp(-dt * 2.5));
    spinAngle += spinVel * dt;
  }

  // Draw 3D Titanium Ring
  const rr = ringCanvas.getBoundingClientRect();
  const rw = Math.max(rr.width, 200), rh = Math.max(rr.height, 200);
  if (ringCanvas.width !== Math.round(rw * dpr) || ringCanvas.height !== Math.round(rh * dpr)) {
    ringCanvas.width = Math.round(rw * dpr); ringCanvas.height = Math.round(rh * dpr);
  }
  rctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  rctx.clearRect(0, 0, rw, rh);

  const cx = rw / 2, cy = rh / 2 - 4;
  const R = Math.min(rw, rh) * 0.36;

  // Ambient optical glow behind ring
  const glow = rctx.createRadialGradient(cx, cy, R * 0.4, cx, cy, R * 1.45);
  glow.addColorStop(0, accent + '30');
  glow.addColorStop(1, accent + '00');
  rctx.fillStyle = glow;
  rctx.beginPath();
  rctx.arc(cx, cy, R * 1.45, 0, Math.PI * 2);
  rctx.fill();

  // Outer brushed titanium torus
  const lx = cx + Math.cos(spinAngle) * R;
  const ly = cy + Math.sin(spinAngle) * R;
  const metal = rctx.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
  metal.addColorStop(0, '#eef2f7');
  metal.addColorStop(0.24, '#7d8796');
  metal.addColorStop(0.48, '#2b303a');
  metal.addColorStop(0.72, '#cfd8e3');
  metal.addColorStop(1, '#4c5463');

  rctx.save();
  rctx.strokeStyle = metal;
  rctx.lineWidth = 17;
  rctx.beginPath();
  rctx.arc(cx, cy, R, 0, Math.PI * 2);
  rctx.stroke();

  // Rotating specular highlight arc
  const spec = rctx.createRadialGradient(lx, ly, 2, lx, ly, R * 0.9);
  spec.addColorStop(0, 'rgba(255,255,255,0.95)');
  spec.addColorStop(0.35, 'rgba(255,255,255,0.25)');
  spec.addColorStop(1, 'rgba(255,255,255,0)');
  rctx.strokeStyle = spec;
  rctx.lineWidth = 15;
  rctx.beginPath();
  rctx.arc(cx, cy, R, 0, Math.PI * 2);
  rctx.stroke();

  // Inner optical sensor pulse arc
  rctx.strokeStyle = accent;
  rctx.lineWidth = 2;
  rctx.shadowColor = accent;
  rctx.shadowBlur = 10;
  rctx.beginPath();
  rctx.arc(cx, cy, R - 11, spinAngle - 0.5, spinAngle + 0.5);
  rctx.stroke();
  rctx.restore();

  // Draw Live ECG trace
  const er = ecgCanvas.getBoundingClientRect();
  const ew = Math.max(er.width, 180), eh = Math.max(er.height, 56);
  if (ecgCanvas.width !== Math.round(ew * dpr) || ecgCanvas.height !== Math.round(eh * dpr)) {
    ecgCanvas.width = Math.round(ew * dpr); ecgCanvas.height = Math.round(eh * dpr);
  }
  ectx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ectx.clearRect(0, 0, ew, eh);

  // Subtle grid
  ectx.strokeStyle = FORMA.theme === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(15,20,28,0.07)';
  ectx.lineWidth = 1;
  ectx.beginPath();
  ectx.moveTo(0, eh * 0.58);
  ectx.lineTo(ew, eh * 0.58);
  ectx.stroke();

  ectx.save();
  ectx.strokeStyle = accent;
  ectx.lineWidth = 1.9;
  ectx.shadowColor = accent;
  ectx.shadowBlur = 8;
  ectx.beginPath();
  const midY = eh * 0.62;
  const amp = eh * 0.45;
  for (let x = 0; x <= ew; x += 2) {
    const phase = (x / ew) * 2.2 - elapsed * 0.9 * rate;
    const y = midY - ecgWave(phase) * amp;
    if (x === 0) ectx.moveTo(x, y);
    else ectx.lineTo(x, y);
  }
  ectx.stroke();
  ectx.restore();
});
`,
      },
      // 02 Sleep Architecture
      {
        index: '02',
        titleZh: '睡眠结构',
        titleEn: 'Sleep Architecture',
        subtitleZh: '深睡 / REM / 核心 / 清醒分层时间轴',
        subtitleEn: 'Deep / REM / Core / Awake layered timeline with scrub readout',
        html: `
<div class="ios-screen">
  <header class="ios-header">
    <div>
      <div class="ios-eyebrow">PULSE · RESTORATION</div>
      <div class="ios-title">Sleep Stages</div>
    </div>
    <div class="ios-badge mono">94% EFF</div>
  </header>
  <div class="ios-body">
    <div class="sleep-hero">
      <div class="sleep-top">
        <div>
          <div class="sleep-dur tabular">7h 48m</div>
          <div class="sleep-sub mono" id="scrubInfo">02:15 AM · Deep Restoration</div>
        </div>
        <div class="stage-pill" id="stagePill">DEEP</div>
      </div>
      <canvas id="sleepCanvas"></canvas>
      <div class="time-axis mono"><span>23:10</span><span>01:30</span><span>04:00</span><span>06:58</span></div>
    </div>
    <div class="stage-grid" id="stageGrid">
      <button class="st-item tactile active" data-stage="0"><i style="background:#38bdf8"></i><div><b>Deep</b><span class="mono">1h 52m</span></div></button>
      <button class="st-item tactile" data-stage="1"><i style="background:#818cf8"></i><div><b>REM</b><span class="mono">2h 04m</span></div></button>
      <button class="st-item tactile" data-stage="2"><i style="background:#64748b"></i><div><b>Core</b><span class="mono">3h 36m</span></div></button>
      <button class="st-item tactile" data-stage="3"><i style="background:#f59e0b"></i><div><b>Awake</b><span class="mono">16m</span></div></button>
    </div>
  </div>
  ${buildTabbar(1, ['Readiness', 'Sleep', 'Activity', 'Ring'], PULSE_ICONS)}
</div>`,
        css: `
${PULSE_THEME_CSS}
.sleep-hero {
  flex: 1; min-height: 225px; padding: 14px;
  border-radius: 22px; background: var(--app-surface);
  border: 1px solid var(--app-line);
  display: flex; flex-direction: column;
}
.sleep-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px; }
.sleep-dur { font-size: 28px; font-weight: 700; letter-spacing: -0.04em; line-height: 1; }
.sleep-sub { font-size: 9.5px; color: var(--app-muted); margin-top: 4px; }
.stage-pill {
  font-size: 9.5px; font-weight: 700; padding: 4px 9px; border-radius: 999px;
  background: var(--app-surface-2); color: var(--accent); letter-spacing: 0.08em;
}
#sleepCanvas { flex: 1; width: 100%; cursor: ew-resize; touch-action: none; }
.time-axis {
  display: flex; justify-content: space-between;
  font-size: 8.5px; color: var(--app-muted); margin-top: 6px;
}
.stage-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; flex-shrink: 0; }
.st-item {
  display: flex; align-items: center; gap: 9px; padding: 10px 11px;
  border-radius: 14px; background: var(--app-surface); border: 1.5px solid var(--app-line);
  color: var(--app-ink); text-align: left;
}
.st-item.active { border-color: var(--accent); }
.st-item i { width: 8px; height: 24px; border-radius: 999px; flex-shrink: 0; }
.st-item b { display: block; font-size: 11.5px; }
.st-item span { font-size: 10px; color: var(--app-muted); }
`,
        js: `
const canvas = document.getElementById('sleepCanvas');
const ctx = canvas.getContext('2d');
const scrubInfo = document.getElementById('scrubInfo');
const stagePill = document.getElementById('stagePill');
const btns = Array.from(document.querySelectorAll('.st-item'));

// 0=Deep, 1=REM, 2=Core, 3=Awake
const BLOCKS = [
  [0, 0.05, 3], [0.05, 0.16, 2], [0.16, 0.30, 0], [0.30, 0.40, 1],
  [0.40, 0.52, 2], [0.52, 0.64, 0], [0.64, 0.76, 1], [0.76, 0.80, 3],
  [0.80, 0.90, 2], [0.90, 0.97, 1], [0.97, 1.0, 3]
];
const NAMES = ['Deep Restoration', 'REM Dreaming', 'Core Light Sleep', 'Brief Awakening'];
const SHORT = ['DEEP', 'REM', 'CORE', 'AWAKE'];
const COLORS = ['#38bdf8', '#818cf8', '#64748b', '#f59e0b'];

let focusStage = -1;
let scrubX = 0.24;
const idle = FORMA.createIdleController(stage, 3600);

btns.forEach((b) => {
  b.addEventListener('click', () => {
    idle.markInput();
    const s = Number(b.dataset.stage);
    focusStage = focusStage === s ? -1 : s;
    btns.forEach((el) => el.classList.toggle('active', Number(el.dataset.stage) === focusStage));
  });
});

function setScrub(e) {
  const r = canvas.getBoundingClientRect();
  scrubX = FORMA.clamp((e.clientX - r.left) / Math.max(r.width, 1), 0, 0.999);
}
canvas.addEventListener('pointerdown', (e) => { idle.markInput(); setScrub(e); });
canvas.addEventListener('pointermove', (e) => { if (e.buttons > 0) setScrub(e); });

FORMA.createLoop(({ elapsed }) => {
  if (idle.idle) {
    scrubX = 0.5 + Math.sin(elapsed * 0.45) * 0.42;
  }
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(rect.width, 180), h = Math.max(rect.height, 110);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const accent = FORMA.params.accent || '#38bdf8';
  const palette = [accent, COLORS[1], COLORS[2], COLORS[3]];
  const rows = [0.78, 0.54, 0.30, 0.10]; // Deep bottom, Awake top
  const barH = Math.max(14, h * 0.14);

  // Faint lane guides
  ctx.strokeStyle = FORMA.theme === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(15,20,28,0.06)';
  rows.forEach((ry) => {
    ctx.beginPath();
    ctx.moveTo(0, h * ry + barH / 2);
    ctx.lineTo(w, h * ry + barH / 2);
    ctx.stroke();
  });

  let activeStage = 2;
  BLOCKS.forEach(([s, e, st]) => {
    const x = s * w;
    const bw = Math.max(4, (e - s) * w - 2);
    const y = h * rows[st];
    const dimmed = focusStage !== -1 && focusStage !== st;
    if (scrubX >= s && scrubX <= e) activeStage = st;

    ctx.save();
    ctx.globalAlpha = dimmed ? 0.2 : 0.92;
    ctx.fillStyle = palette[st];
    if (!dimmed && st === activeStage) {
      ctx.shadowColor = palette[st];
      ctx.shadowBlur = 10;
    }
    ctx.beginPath();
    ctx.roundRect(x, y, bw, barH, 5);
    ctx.fill();
    ctx.restore();
  });

  // Scrub cursor
  const cx = scrubX * w;
  ctx.strokeStyle = FORMA.theme === 'dark' ? 'rgba(255,255,255,0.6)' : 'rgba(15,20,28,0.5)';
  ctx.lineWidth = 1.25;
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.moveTo(cx, 2);
  ctx.lineTo(cx, h - 2);
  ctx.stroke();
  ctx.setLineDash([]);

  const minsTotal = Math.round(23 * 60 + 10 + scrubX * (7 * 60 + 48));
  const hh = String(Math.floor(minsTotal / 60) % 24).padStart(2, '0');
  const mm = String(minsTotal % 60).padStart(2, '0');
  scrubInfo.textContent = hh + ':' + mm + ' · ' + NAMES[activeStage];
  stagePill.textContent = SHORT[activeStage];
  stagePill.style.color = palette[activeStage];
});
`,
      },
      // 03 Activity Load
      {
        index: '03',
        titleZh: '运动负荷',
        titleEn: 'Activity Load',
        subtitleZh: '三层发光径向圆弧与等宽运动遥测',
        subtitleEn: 'Triple luminous radial arcs & tabular activity telemetry',
        html: `
<div class="ios-screen">
  <header class="ios-header">
    <div>
      <div class="ios-eyebrow">PULSE · KINETIC</div>
      <div class="ios-title">Activity Load</div>
    </div>
    <div class="ios-badge mono" id="goalBadge">104% GOAL</div>
  </header>
  <div class="ios-body">
    <div class="arc-card">
      <canvas id="arcCanvas"></canvas>
      <div class="arc-center">
        <div class="arc-val tabular" id="centerVal">648</div>
        <div class="arc-lbl" id="centerLbl">ACTIVE KCAL</div>
      </div>
    </div>
    <div class="metrics-row">
      <button class="m-chip tactile active" data-k="0"><span class="m-dot" style="background:var(--accent)"></span><b>648</b><small>KCAL</small></button>
      <button class="m-chip tactile" data-k="1"><span class="m-dot" style="background:#34d399"></span><b>11,420</b><small>STEPS</small></button>
      <button class="m-chip tactile" data-k="2"><span class="m-dot" style="background:#a78bfa"></span><b>86%</b><small>STRAIN</small></button>
    </div>
  </div>
  ${buildTabbar(2, ['Readiness', 'Sleep', 'Activity', 'Ring'], PULSE_ICONS)}
</div>`,
        css: `
${PULSE_THEME_CSS}
.arc-card {
  position: relative; flex: 1; min-height: 250px;
  border-radius: 24px; background: var(--app-surface);
  border: 1px solid var(--app-line);
  display: flex; align-items: center; justify-content: center;
}
#arcCanvas { position: absolute; inset: 0; width: 100%; height: 100%; cursor: pointer; }
.arc-center { position: relative; z-index: 2; text-align: center; pointer-events: none; }
.arc-val { font-size: 30px; font-weight: 700; letter-spacing: -0.04em; line-height: 1; }
.arc-lbl { font-size: 8.5px; font-weight: 700; letter-spacing: 0.14em; color: var(--app-muted); margin-top: 4px; }
.metrics-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; flex-shrink: 0; }
.m-chip {
  padding: 11px 8px; border-radius: 16px;
  background: var(--app-surface); border: 1.5px solid var(--app-line);
  color: var(--app-ink); display: flex; flex-direction: column; align-items: center; gap: 3px;
}
.m-chip.active { border-color: var(--accent); }
.m-dot { width: 7px; height: 7px; border-radius: 50%; margin-bottom: 2px; }
.m-chip b { font-size: 13.5px; font-variant-numeric: tabular-nums; }
.m-chip small { font-size: 8.5px; color: var(--app-muted); letter-spacing: 0.08em; }
`,
        js: `
const canvas = document.getElementById('arcCanvas');
const ctx = canvas.getContext('2d');
const centerVal = document.getElementById('centerVal');
const centerLbl = document.getElementById('centerLbl');
const chips = Array.from(document.querySelectorAll('.m-chip'));

const METRICS = [
  { val: '648', lbl: 'ACTIVE KCAL', target: 0.88 },
  { val: '11.4k', lbl: 'DAILY STEPS', target: 0.92 },
  { val: '86%', lbl: 'STRAIN CAP', target: 0.78 }
];
let focus = 0;
const springs = [
  new FORMA.Spring(0.1, { stiffness: 120, damping: 18 }),
  new FORMA.Spring(0.1, { stiffness: 110, damping: 18 }),
  new FORMA.Spring(0.1, { stiffness: 100, damping: 18 })
];
springs.forEach((s, i) => s.set(METRICS[i].target));

function setFocus(idx) {
  focus = idx;
  chips.forEach((c, i) => c.classList.toggle('active', i === idx));
  centerVal.textContent = METRICS[idx].val;
  centerLbl.textContent = METRICS[idx].lbl;
  springs[idx].impulse(1.1);
}
chips.forEach((c) => c.addEventListener('click', () => setFocus(Number(c.dataset.k))));
canvas.addEventListener('click', () => setFocus((focus + 1) % 3));

FORMA.createLoop(({ dt, elapsed }) => {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(rect.width, 200), h = Math.max(rect.height, 220);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const cx = w / 2, cy = h / 2;
  const maxR = Math.min(w, h) * 0.41;
  const accent = FORMA.params.accent || '#38bdf8';
  const colors = [accent, '#34d399', '#a78bfa'];
  const dark = FORMA.theme === 'dark';

  springs.forEach((sp, i) => {
    sp.set(METRICS[i].target + Math.sin(elapsed * 1.1 + i * 1.4) * 0.03);
    const v = FORMA.clamp(sp.step(dt), 0.05, 1);
    const r = maxR - i * 20;
    const isF = i === focus;

    // Track
    ctx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,20,28,0.08)';
    ctx.lineWidth = 11;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();

    // Active arc
    ctx.save();
    ctx.strokeStyle = colors[i];
    ctx.globalAlpha = isF ? 1 : 0.65;
    ctx.lineWidth = isF ? 12 : 10;
    ctx.lineCap = 'round';
    ctx.shadowColor = colors[i];
    ctx.shadowBlur = isF ? 14 : 6;
    const start = -Math.PI / 2;
    const end = start + v * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(cx, cy, r, start, end);
    ctx.stroke();
    ctx.restore();
  });
});
`,
      },
      // 04 Ring Hardware
      {
        index: '04',
        titleZh: '指环硬件',
        titleEn: 'Ring Hardware',
        subtitleZh: '电池遥测环、固件状态与触感同步脉冲',
        subtitleEn: 'Battery telemetry ring, firmware status & tactile sync pulse',
        html: `
<div class="ios-screen">
  <header class="ios-header">
    <div>
      <div class="ios-eyebrow">PULSE · HARDWARE</div>
      <div class="ios-title">My Ti-Ring</div>
    </div>
    <div class="ios-badge"><span class="ios-dot"></span><span>BLE 5.4</span></div>
  </header>
  <div class="ios-body">
    <div class="hw-card">
      <canvas id="batCanvas"></canvas>
      <div class="hw-center">
        <div class="hw-pct tabular">84<small>%</small></div>
        <div class="hw-days mono">5.2 DAYS LEFT</div>
      </div>
    </div>
    <div class="hw-meta">
      <div class="hw-row"><span>Firmware</span><span class="mono">v3.4.2 · Latest</span></div>
      <div class="hw-row"><span>Chassis</span><span class="mono">Grade 5 Titanium · Size 9</span></div>
      <div class="hw-row"><span>Last Sync</span><span class="mono" id="syncTime">Just now</span></div>
    </div>
    <button id="syncBtn" class="sync-btn tactile">
      <span id="syncText">Sync Telemetry Now</span>
    </button>
  </div>
  ${buildTabbar(3, ['Readiness', 'Sleep', 'Activity', 'Ring'], PULSE_ICONS)}
</div>`,
        css: `
${PULSE_THEME_CSS}
.hw-card {
  position: relative; flex: 1; min-height: 190px;
  border-radius: 22px; background: var(--app-surface);
  border: 1px solid var(--app-line);
  display: flex; align-items: center; justify-content: center;
}
#batCanvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.hw-center { position: relative; z-index: 2; text-align: center; }
.hw-pct { font-size: 36px; font-weight: 700; letter-spacing: -0.04em; line-height: 1; }
.hw-pct small { font-size: 15px; color: var(--app-muted); margin-left: 2px; }
.hw-days { font-size: 9px; color: var(--accent); letter-spacing: 0.12em; margin-top: 4px; }
.hw-meta {
  padding: 11px 14px; border-radius: 16px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  display: flex; flex-direction: column; gap: 8px; flex-shrink: 0;
}
.hw-row { display: flex; justify-content: space-between; font-size: 11px; }
.hw-row span:first-child { color: var(--app-muted); }
.sync-btn {
  padding: 12px; border-radius: 14px; border: none;
  background: var(--accent); color: #041019;
  font-size: 12px; font-weight: 700; letter-spacing: 0.01em;
  flex-shrink: 0;
}
`,
        js: `
const canvas = document.getElementById('batCanvas');
const ctx = canvas.getContext('2d');
const syncBtn = document.getElementById('syncBtn');
const syncText = document.getElementById('syncText');
const syncTime = document.getElementById('syncTime');

const ripples = [];
let syncing = false;
let syncTimer = 0;

function triggerSync() {
  syncing = true;
  syncTimer = 1.6;
  syncText.textContent = 'Syncing Biometrics…';
  ripples.push({ r: 44, a: 0.9 });
  setTimeout(() => ripples.push({ r: 44, a: 0.75 }), 240);
}
syncBtn.addEventListener('click', triggerSync);

FORMA.createLoop(({ dt, elapsed }) => {
  if (syncing) {
    syncTimer -= dt;
    if (syncTimer <= 0) {
      syncing = false;
      syncText.textContent = 'Synced · 100% Verified';
      syncTime.textContent = '0s ago';
      setTimeout(() => { if (!syncing) syncText.textContent = 'Sync Telemetry Now'; }, 1800);
    }
  }

  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(rect.width, 200), h = Math.max(rect.height, 170);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const cx = w / 2, cy = h / 2;
  const R = Math.min(w, h) * 0.37;
  const accent = FORMA.params.accent || '#38bdf8';
  const dark = FORMA.theme === 'dark';

  // Ambient idle beacon
  const idleR = R + ((elapsed * 18) % 34);
  const idleA = Math.max(0, 1 - (idleR - R) / 34) * 0.25;
  ctx.strokeStyle = accent;
  ctx.globalAlpha = idleA;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(cx, cy, idleR, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 1;

  // Interactive sync ripples
  for (let i = ripples.length - 1; i >= 0; i--) {
    ripples[i].r += dt * 78;
    ripples[i].a -= dt * 0.9;
    if (ripples[i].a <= 0) { ripples.splice(i, 1); continue; }
    ctx.strokeStyle = accent;
    ctx.globalAlpha = ripples[i].a;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, ripples[i].r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  // Segmented telemetry ring (24 segments, 84% = 20 lit)
  const segs = 24;
  for (let i = 0; i < segs; i++) {
    const a0 = -Math.PI / 2 + (i / segs) * Math.PI * 2 + 0.04;
    const a1 = -Math.PI / 2 + ((i + 1) / segs) * Math.PI * 2 - 0.04;
    const lit = i < 20;
    ctx.strokeStyle = lit ? accent : (dark ? 'rgba(255,255,255,0.1)' : 'rgba(15,20,28,0.1)');
    ctx.lineWidth = 8;
    ctx.lineCap = 'butt';
    ctx.beginPath();
    ctx.arc(cx, cy, R, a0, a1);
    ctx.stroke();
  }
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
    summaryZh: '温暖极简的精品咖啡手冲四屏系统，包含同心水波闷蒸计时、产区风味雷达、动态粉水比萃取计算与感官品鉴笔记。',
    summaryEn: 'A warm minimalist 4-screen specialty pour-over suite featuring concentric dripper ripples, origin flavor radar, dynamic 1:15 extraction calculator, and sensory tasting journal.',
    tags: ['4 屏套系', '咖啡生活', '温暖极简'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    accentColor: '#92400e',
    params: [
      { key: 'accent', labelZh: '烘焙铜色', labelEn: 'Roast Accent', type: 'color', defaultValue: '#92400e' },
      { key: 'flow', labelZh: '水流波纹速率', labelEn: 'Pour Ripple Speed', type: 'range', defaultValue: 1, min: 0.5, max: 1.8, step: 0.1 },
    ],
    designNotes: {
      intentZh: '模拟和纸与手工陶器的温润质感，将手冲注水、风味轮与粉水比转化为直观静谧的器物交互。',
      intentEn: 'Evokes washi paper and ceramic craftsmanship, turning pour timing, flavor radars, and brew ratios into serene rituals.',
      useCasesZh: ['精品咖啡小程序与会员点单', '蓝牙咖啡秤配套手冲 App', '烘焙工坊豆单品鉴档案'],
      useCasesEn: ['Specialty coffee mini-programs', 'Bluetooth brew scale companion apps', 'Roastery tasting journals'],
      engineeringZh: ['Canvas 俯视滤杯注水水波物理扩展与克重积分', '五轴风味雷达顶点插值动画与实时配比换算'],
      engineeringEn: ['Top-down dripper ripple physics & live gram integration', '5-axis radar vertex morphing & real-time ratio math'],
    },
    screens: [
      // 01 Brew Timer & Flow
      {
        index: '01',
        titleZh: '手冲计时',
        titleEn: 'Brew Timer & Flow',
        subtitleZh: '俯视滤杯同心水波、闷蒸计时与实时克重',
        subtitleEn: 'Pour-over dripper ripples, bloom timer & live gram scale',
        html: `
<div class="ios-screen">
  <header class="ios-header">
    <div>
      <div class="ios-eyebrow">KŌHĪ · V60 CERAMIC</div>
      <div class="ios-title">Pour-Over</div>
    </div>
    <div class="ios-badge mono" id="phaseTag">POUR 2/3</div>
  </header>
  <div class="ios-body">
    <div class="dripper-card">
      <canvas id="brewCanvas"></canvas>
      <div class="tap-note mono">TAP DRIPPER TO POUR PULSE</div>
    </div>
    <div class="scale-row">
      <div class="scale-box">
        <span class="sc-lbl">TIMER</span>
        <b class="sc-val mono" id="timeTxt">01:24</b>
      </div>
      <div class="scale-box">
        <span class="sc-lbl">WEIGHT</span>
        <b class="sc-val mono"><span id="gramTxt">162.4</span><small>g</small></b>
      </div>
    </div>
    <div class="brew-actions">
      <button id="brewToggle" class="brew-primary tactile">Pause Brew</button>
      <button id="brewReset" class="brew-sec tactile">Reset</button>
    </div>
  </div>
  ${buildTabbar(0, ['Brew', 'Origins', 'Ratio', 'Journal'], KOHI_ICONS)}
</div>`,
        css: `
${KOHI_THEME_CSS}
.dripper-card {
  position: relative; flex: 1; min-height: 215px;
  border-radius: 22px; background: var(--app-surface);
  border: 1px solid var(--app-line); overflow: hidden;
}
#brewCanvas { position: absolute; inset: 0; width: 100%; height: 100%; cursor: pointer; }
.tap-note {
  position: absolute; bottom: 9px; left: 0; right: 0; text-align: center;
  font-size: 8.5px; color: var(--app-muted); letter-spacing: 0.1em; pointer-events: none;
}
.scale-row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; flex-shrink: 0; }
.scale-box {
  padding: 11px 13px; border-radius: 16px;
  background: var(--app-surface); border: 1px solid var(--app-line);
}
.sc-lbl { display: block; font-size: 8.5px; font-weight: 700; letter-spacing: 0.12em; color: var(--app-muted); }
.sc-val { display: block; font-size: 22px; font-weight: 600; margin-top: 2px; letter-spacing: -0.02em; }
.sc-val small { font-size: 12px; color: var(--app-muted); margin-left: 2px; }
.brew-actions { display: grid; grid-template-columns: 1fr 74px; gap: 8px; flex-shrink: 0; }
.brew-primary {
  padding: 11px; border-radius: 14px; border: none;
  background: var(--accent); color: #fffaf3; font-size: 12px; font-weight: 600;
}
.brew-sec {
  padding: 11px; border-radius: 14px; border: 1px solid var(--app-line);
  background: var(--app-surface); color: var(--app-ink); font-size: 12px; font-weight: 600;
}
`,
        js: `
const canvas = document.getElementById('brewCanvas');
const ctx = canvas.getContext('2d');
const timeTxt = document.getElementById('timeTxt');
const gramTxt = document.getElementById('gramTxt');
const phaseTag = document.getElementById('phaseTag');
const brewToggle = document.getElementById('brewToggle');
const brewReset = document.getElementById('brewReset');

let running = true;
let brewSec = 68;
let grams = 148;
const ripples = [{ r: 10, a: 0.8 }, { r: 32, a: 0.45 }];

brewToggle.addEventListener('click', () => {
  running = !running;
  brewToggle.textContent = running ? 'Pause Brew' : 'Resume Brew';
});
brewReset.addEventListener('click', () => {
  brewSec = 0; grams = 0; running = true;
  brewToggle.textContent = 'Pause Brew';
  ripples.push({ r: 6, a: 0.9 });
});
canvas.addEventListener('pointerdown', () => {
  ripples.push({ r: 6, a: 0.95 });
  grams = Math.min(240, grams + 6.5);
});

let spawnAcc = 0;
FORMA.createLoop(({ dt, elapsed }) => {
  const flow = Number(FORMA.params.flow || 1);
  if (running) {
    brewSec += dt;
    if (brewSec > 165) { brewSec = 0; grams = 0; }
    grams = Math.min(240, (brewSec / 150) * 240);
    spawnAcc += dt * flow;
    if (spawnAcc > 0.85) {
      spawnAcc = 0;
      ripples.push({ r: 6, a: 0.85 });
    }
  }

  const mm = String(Math.floor(brewSec / 60)).padStart(2, '0');
  const ss = String(Math.floor(brewSec % 60)).padStart(2, '0');
  timeTxt.textContent = mm + ':' + ss;
  gramTxt.textContent = grams.toFixed(1);
  phaseTag.textContent = brewSec < 40 ? 'BLOOM' : brewSec < 105 ? 'POUR 2/3' : 'DRAWDOWN';

  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(rect.width, 200), h = Math.max(rect.height, 200);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const cx = w / 2, cy = h / 2 - 4;
  const R = Math.min(w, h) * 0.37;
  const accent = FORMA.params.accent || '#92400e';
  const dark = FORMA.theme === 'dark';

  // Ceramic outer rim
  ctx.fillStyle = dark ? '#241e1a' : '#f2ece2';
  ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(34,27,22,0.12)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, R + 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Spiral ceramic ribs
  ctx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(34,27,22,0.07)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * (R + 10), cy + Math.sin(a) * (R + 10));
    ctx.quadraticCurveTo(cx + Math.cos(a + 0.35) * (R * 0.7), cy + Math.sin(a + 0.35) * (R * 0.7), cx + Math.cos(a + 0.5) * (R * 0.4), cy + Math.sin(a + 0.5) * (R * 0.4));
    ctx.stroke();
  }

  // Coffee bed crema pool
  const bed = ctx.createRadialGradient(cx, cy, 4, cx, cy, R);
  bed.addColorStop(0, '#c68b53');
  bed.addColorStop(0.55, accent);
  bed.addColorStop(1, '#3b2112');
  ctx.fillStyle = bed;
  ctx.beginPath();
  ctx.arc(cx, cy, R - 2, 0, Math.PI * 2);
  ctx.fill();

  // Expanding ripples clipped to coffee bed
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, R - 3, 0, Math.PI * 2);
  ctx.clip();
  for (let i = ripples.length - 1; i >= 0; i--) {
    ripples[i].r += dt * 36 * flow;
    ripples[i].a -= dt * 0.42 * flow;
    if (ripples[i].a <= 0 || ripples[i].r > R) { ripples.splice(i, 1); continue; }
    ctx.strokeStyle = 'rgba(255, 244, 226,' + ripples[i].a.toFixed(3) + ')';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(cx, cy, ripples[i].r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Orbiting kettle pour dot
  const pa = elapsed * 1.4 * flow;
  const px = cx + Math.cos(pa) * (R * 0.32);
  const py = cy + Math.sin(pa) * (R * 0.32);
  ctx.fillStyle = '#fff7eb';
  ctx.shadowColor = '#fff7eb';
  ctx.shadowBlur = 8;
  ctx.beginPath();
  ctx.arc(px, py, 3.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
});
`,
      },
      // 02 Bean Origin Catalog
      {
        index: '02',
        titleZh: '豆单风味',
        titleEn: 'Bean Origin Catalog',
        subtitleZh: '精品产区豆单与交互式五轴风味雷达',
        subtitleEn: 'Editorial roast cards with morphing flavor radar',
        html: `
<div class="ios-screen">
  <header class="ios-header">
    <div>
      <div class="ios-eyebrow">KŌHĪ · ROASTERY</div>
      <div class="ios-title">Origin Catalog</div>
    </div>
    <div class="ios-badge mono" id="elevBadge">2,150M</div>
  </header>
  <div class="ios-body">
    <div class="radar-card">
      <canvas id="radarCanvas"></canvas>
      <div class="origin-notes mono" id="originNotes">Jasmine · Bergamot · White Peach</div>
    </div>
    <div class="bean-list">
      <button class="bean-card tactile active" data-bean="0">
        <div>
          <div class="bean-name">Ethiopia Yirgacheffe</div>
          <div class="bean-meta mono">Washed · Light Roast · 2,150m</div>
        </div>
        <span class="bean-score mono">91.5</span>
      </button>
      <button class="bean-card tactile" data-bean="1">
        <div>
          <div class="bean-name">Panama Boquete Geisha</div>
          <div class="bean-meta mono">Natural · Nordic Light · 1,850m</div>
        </div>
        <span class="bean-score mono">94.0</span>
      </button>
      <button class="bean-card tactile" data-bean="2">
        <div>
          <div class="bean-name">Kenya Nyeri AA</div>
          <div class="bean-meta mono">Double Washed · Medium-Light · 1,920m</div>
        </div>
        <span class="bean-score mono">90.2</span>
      </button>
    </div>
  </div>
  ${buildTabbar(1, ['Brew', 'Origins', 'Ratio', 'Journal'], KOHI_ICONS)}
</div>`,
        css: `
${KOHI_THEME_CSS}
.radar-card {
  position: relative; flex: 1; min-height: 185px;
  border-radius: 22px; background: var(--app-surface);
  border: 1px solid var(--app-line);
  display: flex; flex-direction: column; align-items: center; justify-content: flex-end;
  padding-bottom: 10px; overflow: hidden;
}
#radarCanvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.origin-notes { position: relative; z-index: 2; font-size: 9.5px; color: var(--accent); font-weight: 600; }
.bean-list { display: flex; flex-direction: column; gap: 7px; flex-shrink: 0; }
.bean-card {
  display: flex; align-items: center; justify-content: space-between;
  padding: 10px 12px; border-radius: 15px;
  background: var(--app-surface); border: 1.5px solid var(--app-line);
  color: var(--app-ink); text-align: left;
}
.bean-card.active { border-color: var(--accent); }
.bean-name { font-size: 12.5px; font-weight: 600; }
.bean-meta { font-size: 9.5px; color: var(--app-muted); margin-top: 2px; }
.bean-score {
  font-size: 11px; font-weight: 700; color: var(--accent);
  padding: 4px 7px; border-radius: 8px; background: var(--app-surface-2);
}
`,
        js: `
const canvas = document.getElementById('radarCanvas');
const ctx = canvas.getContext('2d');
const originNotes = document.getElementById('originNotes');
const elevBadge = document.getElementById('elevBadge');
const cards = Array.from(document.querySelectorAll('.bean-card'));

const AXES = ['Floral', 'Citrus', 'Sweet', 'Body', 'Clarity'];
const BEANS = [
  { elev: '2,150M', notes: 'Jasmine · Bergamot · White Peach', v: [0.92, 0.85, 0.78, 0.52, 0.90] },
  { elev: '1,850M', notes: 'Orange Blossom · Honey · Oolong', v: [0.98, 0.76, 0.95, 0.62, 0.96] },
  { elev: '1,920M', notes: 'Blackcurrant · Hibiscus · Cane Sugar', v: [0.64, 0.96, 0.82, 0.84, 0.78] }
];
let active = 0;
const cur = [...BEANS[0].v];
const idle = FORMA.createIdleController(stage, 4400);
let lastFlip = 0;

function pickBean(i) {
  active = i;
  cards.forEach((c, idx) => c.classList.toggle('active', idx === i));
  originNotes.textContent = BEANS[i].notes;
  elevBadge.textContent = BEANS[i].elev;
}
cards.forEach((c) => c.addEventListener('click', () => { idle.markInput(); pickBean(Number(c.dataset.bean)); }));

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle && elapsed - lastFlip > 3.6) {
    lastFlip = elapsed;
    pickBean((active + 1) % BEANS.length);
  }
  const k = 1 - Math.exp(-dt * 6);
  for (let i = 0; i < 5; i++) cur[i] = FORMA.lerp(cur[i], BEANS[active].v[i], k);

  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(rect.width, 180), h = Math.max(rect.height, 160);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const cx = w / 2, cy = h * 0.45;
  const R = Math.min(w, h) * 0.31;
  const accent = FORMA.params.accent || '#92400e';
  const dark = FORMA.theme === 'dark';

  // Rings
  ctx.strokeStyle = dark ? 'rgba(255,255,255,0.1)' : 'rgba(34,27,22,0.1)';
  ctx.lineWidth = 1;
  [0.35, 0.68, 1].forEach((f) => {
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i / 5) * Math.PI * 2;
      const x = cx + Math.cos(a) * R * f, y = cy + Math.sin(a) * R * f;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.stroke();
  });

  // Labels & spokes
  ctx.font = '600 9px -apple-system, sans-serif';
  ctx.fillStyle = dark ? '#a6988b' : '#7c6f63';
  ctx.textAlign = 'center';
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i / 5) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
    ctx.stroke();
    ctx.fillText(AXES[i], cx + Math.cos(a) * (R + 17), cy + Math.sin(a) * (R + 15) + 3);
  }

  // Polygon
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i / 5) * Math.PI * 2;
    const pulse = 1 + Math.sin(elapsed * 2 + i) * 0.015;
    const x = cx + Math.cos(a) * R * cur[i] * pulse;
    const y = cy + Math.sin(a) * R * cur[i] * pulse;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = accent + '36';
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2;
  ctx.stroke();
});
`,
      },
      // 03 Extraction Ratio
      {
        index: '03',
        titleZh: '萃取配比',
        titleEn: 'Extraction Ratio',
        subtitleZh: '1:15 黄金粉水比滑块与分段注水演算',
        subtitleEn: 'Interactive 1:15 ratio slider recalculating dose & pour stages',
        html: `
<div class="ios-screen">
  <header class="ios-header">
    <div>
      <div class="ios-eyebrow">KŌHĪ · FORMULA</div>
      <div class="ios-title">Brew Ratio</div>
    </div>
    <div class="ios-badge mono">93°C · FINE-MED</div>
  </header>
  <div class="ios-body">
    <div class="ratio-hero">
      <div class="ratio-big tabular">1 : <span id="ratioNum">15</span></div>
      <div class="ratio-sub mono" id="yieldSub">16g Coffee → 240 ml Water</div>
      <div class="dose-row">
        <button id="doseDown" class="dose-btn tactile">−</button>
        <span class="mono" id="doseLabel">Dose 16 g</span>
        <button id="doseUp" class="dose-btn tactile">+</button>
      </div>
      <div id="ratioTrack" class="r-track tactile">
        <div id="ratioFill" class="r-fill"></div>
        <div id="ratioThumb" class="r-thumb"></div>
      </div>
      <div class="r-ticks mono"><span>1:12 Bold</span><span>1:15 Gold</span><span>1:18 Tea</span></div>
    </div>
    <div class="stages-card">
      <div class="st-title">WATER STAGES</div>
      <div class="st-bar"><i id="s1" style="width:20%"></i><i id="s2" style="width:45%"></i><i id="s3" style="width:35%"></i></div>
      <div class="st-list mono">
        <div><span>01 Bloom (0:40)</span><b id="w1">48 ml</b></div>
        <div><span>02 Body Pour (1:15)</span><b id="w2">108 ml</b></div>
        <div><span>03 Clarity Finish (2:15)</span><b id="w3">84 ml</b></div>
      </div>
    </div>
  </div>
  ${buildTabbar(2, ['Brew', 'Origins', 'Ratio', 'Journal'], KOHI_ICONS)}
</div>`,
        css: `
${KOHI_THEME_CSS}
.ratio-hero {
  flex: 1; padding: 18px 15px 14px; border-radius: 22px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  display: flex; flex-direction: column; align-items: center; justify-content: center;
}
.ratio-big { font-size: 42px; font-weight: 600; letter-spacing: -0.04em; line-height: 1; }
.ratio-sub { font-size: 10.5px; color: var(--accent); margin-top: 6px; font-weight: 600; }
.dose-row {
  margin: 14px 0 16px; display: flex; align-items: center; gap: 14px;
  font-size: 11px; color: var(--app-muted);
}
.dose-btn {
  width: 30px; height: 30px; border-radius: 999px;
  border: 1px solid var(--app-line); background: var(--app-surface-2);
  color: var(--app-ink); font-size: 16px;
}
.r-track {
  position: relative; width: 100%; height: 22px; border-radius: 999px;
  background: var(--app-surface-2); touch-action: none;
}
.r-fill { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 999px; background: var(--accent); opacity: 0.88; }
.r-thumb {
  position: absolute; top: 50%; width: 18px; height: 18px; border-radius: 50%;
  background: #ffffff; border: 1.5px solid rgba(0,0,0,0.16);
  transform: translate(-50%, -50%); box-shadow: 0 2px 6px rgba(0,0,0,0.18);
}
.r-ticks {
  width: 100%; display: flex; justify-content: space-between;
  font-size: 8.5px; color: var(--app-muted); margin-top: 6px;
}
.stages-card {
  padding: 13px 14px; border-radius: 18px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  flex-shrink: 0;
}
.st-title { font-size: 9px; font-weight: 700; letter-spacing: 0.12em; color: var(--app-muted); margin-bottom: 8px; }
.st-bar { display: flex; gap: 4px; height: 7px; margin-bottom: 10px; }
.st-bar i { display: block; border-radius: 999px; background: var(--accent); }
.st-bar i:nth-child(1) { opacity: 0.45; }
.st-bar i:nth-child(2) { opacity: 0.78; }
.st-bar i:nth-child(3) { opacity: 1; }
.st-list { display: flex; flex-direction: column; gap: 6px; font-size: 10.5px; }
.st-list div { display: flex; justify-content: space-between; }
.st-list span { color: var(--app-muted); }
`,
        js: `
const ratioNum = document.getElementById('ratioNum');
const yieldSub = document.getElementById('yieldSub');
const doseLabel = document.getElementById('doseLabel');
const ratioTrack = document.getElementById('ratioTrack');
const ratioFill = document.getElementById('ratioFill');
const ratioThumb = document.getElementById('ratioThumb');
const w1 = document.getElementById('w1');
const w2 = document.getElementById('w2');
const w3 = document.getElementById('w3');

let dose = 16;
const ratioSpring = new FORMA.Spring(15, { stiffness: 240, damping: 24 });
const idle = FORMA.createIdleController(stage, 3600);

function render(rVal) {
  const r = Math.round(rVal * 2) / 2;
  const total = Math.round(dose * r);
  const b = Math.round(dose * 3);
  const p2 = Math.round((total - b) * 0.56);
  const p3 = Math.max(0, total - b - p2);
  ratioNum.textContent = r % 1 === 0 ? String(r) : r.toFixed(1);
  yieldSub.textContent = dose + 'g Coffee → ' + total + ' ml Water';
  doseLabel.textContent = 'Dose ' + dose + ' g';
  w1.textContent = b + ' ml';
  w2.textContent = p2 + ' ml';
  w3.textContent = p3 + ' ml';
  const pct = FORMA.clamp((rVal - 12) / 6, 0, 1) * 100;
  ratioFill.style.width = pct.toFixed(1) + '%';
  ratioThumb.style.left = FORMA.clamp(pct, 6, 94).toFixed(1) + '%';
}

document.getElementById('doseDown').addEventListener('click', () => { idle.markInput(); dose = Math.max(12, dose - 1); });
document.getElementById('doseUp').addEventListener('click', () => { idle.markInput(); dose = Math.min(24, dose + 1); });

let dragging = false;
function setFromPointer(e) {
  const rect = ratioTrack.getBoundingClientRect();
  const t = FORMA.clamp((e.clientX - rect.left) / Math.max(rect.width, 1), 0, 1);
  ratioSpring.set(12 + t * 6);
}
ratioTrack.addEventListener('pointerdown', (e) => { dragging = true; ratioTrack.setPointerCapture(e.pointerId); idle.markInput(); setFromPointer(e); });
ratioTrack.addEventListener('pointermove', (e) => { if (dragging) setFromPointer(e); });
ratioTrack.addEventListener('pointerup', () => { dragging = false; });

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle) {
    ratioSpring.set(15 + Math.sin(elapsed * 0.7) * 1.4);
  }
  render(ratioSpring.step(dt));
});
`,
      },
      // 04 Tasting Journal
      {
        index: '04',
        titleZh: '品鉴笔记',
        titleEn: 'Tasting Journal',
        subtitleZh: '酸质 / 甜感 / 醇厚度感官滑块与风味标签',
        subtitleEn: 'Sensory slider cards with live tasting profile tags',
        html: `
<div class="ios-screen">
  <header class="ios-header">
    <div>
      <div class="ios-eyebrow">KŌHĪ · CUPPING LOG</div>
      <div class="ios-title">Tasting Notes</div>
    </div>
    <div class="ios-badge mono" id="cupScore">89.5 PTS</div>
  </header>
  <div class="ios-body">
    <div class="tags-card">
      <div class="tags-head">LIVE SENSORY PROFILE</div>
      <div class="tag-wrap" id="tagWrap">
        <span class="t-tag on" data-t="0">Bergamot</span>
        <span class="t-tag on" data-t="1">Wild Honey</span>
        <span class="t-tag on" data-t="2">Silky Tea</span>
        <span class="t-tag" data-t="3">Dark Cacao</span>
        <span class="t-tag on" data-t="4">Jasmine</span>
      </div>
    </div>
    <div class="sliders-card">
      <div class="s-row" data-idx="0">
        <div class="s-top"><span>Acidity · 酸质</span><b class="mono" id="sv0">8.6</b></div>
        <div class="s-bar tactile"><div class="s-fill" id="sf0"></div></div>
      </div>
      <div class="s-row" data-idx="1">
        <div class="s-top"><span>Sweetness · 甜感</span><b class="mono" id="sv1">9.1</b></div>
        <div class="s-bar tactile"><div class="s-fill" id="sf1"></div></div>
      </div>
      <div class="s-row" data-idx="2">
        <div class="s-top"><span>Body · 醇厚度</span><b class="mono" id="sv2">7.4</b></div>
        <div class="s-bar tactile"><div class="s-fill" id="sf2"></div></div>
      </div>
    </div>
    <button id="saveBtn" class="save-btn tactile">Log Cupping Entry</button>
  </div>
  ${buildTabbar(3, ['Brew', 'Origins', 'Ratio', 'Journal'], KOHI_ICONS)}
</div>`,
        css: `
${KOHI_THEME_CSS}
.tags-card {
  padding: 13px 14px; border-radius: 18px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  flex-shrink: 0;
}
.tags-head { font-size: 9px; font-weight: 700; letter-spacing: 0.12em; color: var(--app-muted); margin-bottom: 9px; }
.tag-wrap { display: flex; flex-wrap: wrap; gap: 6px; }
.t-tag {
  font-size: 10.5px; font-weight: 600; padding: 5px 10px; border-radius: 999px;
  background: var(--app-surface-2); color: var(--app-muted);
  transition: all 180ms ease;
}
.t-tag.on { background: var(--accent); color: #fffaf3; }
.sliders-card {
  flex: 1; padding: 14px; border-radius: 20px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  display: flex; flex-direction: column; justify-content: space-around;
}
.s-top { display: flex; justify-content: space-between; font-size: 11px; font-weight: 600; margin-bottom: 7px; }
.s-top b { color: var(--accent); }
.s-bar {
  position: relative; height: 14px; border-radius: 999px;
  background: var(--app-surface-2); overflow: hidden; touch-action: none;
}
.s-fill { height: 100%; border-radius: 999px; background: var(--accent); opacity: 0.88; }
.save-btn {
  padding: 12px; border-radius: 14px; border: none;
  background: var(--app-ink); color: var(--app-bg);
  font-size: 12px; font-weight: 600; flex-shrink: 0;
}
`,
        js: `
const vals = [8.6, 9.1, 7.4];
const springs = vals.map((v) => new FORMA.Spring(v, { stiffness: 230, damping: 24 }));
const rows = Array.from(document.querySelectorAll('.s-row'));
const tags = Array.from(document.querySelectorAll('.t-tag'));
const cupScore = document.getElementById('cupScore');
const saveBtn = document.getElementById('saveBtn');
const idle = FORMA.createIdleController(stage, 3800);

rows.forEach((row) => {
  const idx = Number(row.dataset.idx);
  const bar = row.querySelector('.s-bar');
  let down = false;
  const setFrom = (e) => {
    const r = bar.getBoundingClientRect();
    const ratio = FORMA.clamp((e.clientX - r.left) / Math.max(r.width, 1), 0.1, 1);
    springs[idx].set(4 + ratio * 6);
  };
  bar.addEventListener('pointerdown', (e) => { down = true; bar.setPointerCapture(e.pointerId); idle.markInput(); setFrom(e); });
  bar.addEventListener('pointermove', (e) => { if (down) setFrom(e); });
  bar.addEventListener('pointerup', () => { down = false; });
});

saveBtn.addEventListener('click', () => {
  idle.markInput();
  saveBtn.textContent = 'Saved to Roastery Log ✓';
  setTimeout(() => { saveBtn.textContent = 'Log Cupping Entry'; }, 1600);
});

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle) {
    springs[0].set(8.3 + Math.sin(elapsed * 0.65) * 0.7);
    springs[1].set(8.9 + Math.sin(elapsed * 0.55 + 1) * 0.6);
    springs[2].set(7.5 + Math.sin(elapsed * 0.6 + 2.2) * 1.1);
  }
  const cur = springs.map((s) => s.step(dt));
  cur.forEach((v, i) => {
    document.getElementById('sv' + i).textContent = v.toFixed(1);
    document.getElementById('sf' + i).style.width = FORMA.clamp(((v - 4) / 6) * 100, 10, 100).toFixed(1) + '%';
  });
  const total = (65 + (cur[0] + cur[1] + cur[2]) * 0.96).toFixed(1);
  cupScore.textContent = total + ' PTS';
  tags[0].classList.toggle('on', cur[0] > 7.8);
  tags[1].classList.toggle('on', cur[1] > 8.0);
  tags[2].classList.toggle('on', cur[2] < 8.1);
  tags[3].classList.toggle('on', cur[2] >= 8.1);
  tags[4].classList.toggle('on', cur[0] + cur[1] > 16.5);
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
    summaryZh: '面向 800V 旗舰纯电车型的黑曜石暗黑四屏车控套件，涵盖矩阵车灯雕塑主控、双温区全景气流、底盘超充能量流与 3D 钛金 UWB 车钥匙。',
    summaryEn: 'An obsidian dark 4-screen EV control suite featuring volumetric headlight vehicle control, dual-zone panoramic airflow, 800V chassis supercharging, and a tilting 3D titanium UWB key.',
    tags: ['4 屏套系', '新能源汽车', '暗黑质感'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    accentColor: '#0284c7',
    params: [
      { key: 'accent', labelZh: '电感蓝主色', labelEn: 'Electric Accent', type: 'color', defaultValue: '#0284c7' },
      { key: 'beam', labelZh: '光效能量强度', labelEn: 'Energy Intensity', type: 'range', defaultValue: 1, min: 0.4, max: 1.6, step: 0.05 },
    ],
    designNotes: {
      intentZh: '以极暗炭黑金属层与体积光束突出新能源硬件秩序，将锁车、空调流线、超充与 UWB 钥匙浓缩为可单手掌控的卡片。',
      intentEn: 'Combines matte carbon depth with volumetric lighting so locks, airflow, charging, and UWB proximity feel unmistakably automotive.',
      useCasesZh: ['新能源汽车车主 App 主控', '车联网微信小程序', '800V 超充桩交互大屏与移动端'],
      useCasesEn: ['EV companion mobile apps', 'Connected-vehicle mini-programs', 'Supercharging telemetry clients'],
      engineeringZh: ['Canvas 车灯体积光锥与底盘电芯能量粒子流', '指针驱动 3D 倾斜金属反光与 UWB 雷达波纹'],
      engineeringEn: ['Volumetric headlight beams & chassis battery particle flow', 'Pointer-tilted metallic key specular sweep & UWB proximity radar'],
    },
    screens: [
      // 01 Vehicle & Headlights
      {
        index: '01',
        titleZh: '车辆主控',
        titleEn: 'Vehicle & Headlights',
        subtitleZh: '黑曜石车身轮廓、体积车灯与 584km 续航',
        subtitleEn: 'Obsidian EV silhouette, volumetric headlights & 584 km range',
        html: `
<div class="ios-screen">
  <header class="ios-header">
    <div>
      <div class="ios-eyebrow">VEKTOR · 01 GT</div>
      <div class="ios-title">584 <small style="font-size:12px;color:var(--app-muted);font-weight:500">km</small></div>
    </div>
    <div class="ios-badge"><span class="ios-dot"></span><span id="lockBadge" class="mono">LOCKED</span></div>
  </header>
  <div class="ios-body">
    <div class="ev-stage">
      <canvas id="evCanvas"></canvas>
      <div class="ev-meta mono"><span>SOC 86%</span><span>PARKED · 21°C</span></div>
    </div>
    <div class="ev-actions">
      <button id="btnLock" class="ev-btn tactile active"><span>Lock</span></button>
      <button id="btnLights" class="ev-btn tactile active"><span>Lights</span></button>
      <button id="btnTrunk" class="ev-btn tactile"><span>Trunk</span></button>
      <button id="btnFlash" class="ev-btn tactile"><span>Flash</span></button>
    </div>
  </div>
  ${buildTabbar(0, ['Vehicle', 'Climate', 'Charge', 'Key'], VEKTOR_ICONS)}
</div>`,
        css: `
${VEKTOR_THEME_CSS}
.ev-stage {
  position: relative; flex: 1; min-height: 255px;
  border-radius: 24px; background: var(--app-surface);
  border: 1px solid var(--app-line); overflow: hidden;
  display: flex; align-items: flex-end;
}
#evCanvas { position: absolute; inset: 0; width: 100%; height: 100%; cursor: pointer; }
.ev-meta {
  position: relative; z-index: 2; width: 100%; padding: 11px 14px;
  display: flex; justify-content: space-between;
  font-size: 9.5px; color: var(--app-muted); pointer-events: none;
}
.ev-actions { display: grid; grid-template-columns: repeat(4, 1fr); gap: 7px; flex-shrink: 0; }
.ev-btn {
  height: 52px; border-radius: 15px; border: 1.5px solid var(--app-line);
  background: var(--app-surface); color: var(--app-ink);
  font-size: 10.5px; font-weight: 600;
}
.ev-btn.active { border-color: var(--accent); background: var(--app-surface-2); color: var(--accent); }
`,
        js: `
const canvas = document.getElementById('evCanvas');
const ctx = canvas.getContext('2d');
const lockBadge = document.getElementById('lockBadge');
const btnLock = document.getElementById('btnLock');
const btnLights = document.getElementById('btnLights');
const btnTrunk = document.getElementById('btnTrunk');
const btnFlash = document.getElementById('btnFlash');

let locked = true;
let lightsOn = true;
let trunkOpen = false;
const beamSpring = new FORMA.Spring(1, { stiffness: 180, damping: 22 });
const pulses = [];

btnLock.addEventListener('click', () => {
  locked = !locked;
  btnLock.classList.toggle('active', locked);
  lockBadge.textContent = locked ? 'LOCKED' : 'UNLOCKED';
  pulses.push({ r: 22, a: 0.9 });
});
btnLights.addEventListener('click', () => {
  lightsOn = !lightsOn;
  btnLights.classList.toggle('active', lightsOn);
  beamSpring.set(lightsOn ? 1 : 0);
});
btnTrunk.addEventListener('click', () => {
  trunkOpen = !trunkOpen;
  btnTrunk.classList.toggle('active', trunkOpen);
  pulses.push({ r: 26, a: 0.7 });
});
btnFlash.addEventListener('click', () => {
  beamSpring.snap(1.45);
  beamSpring.set(lightsOn ? 1 : 0);
  pulses.push({ r: 18, a: 0.95 });
});
canvas.addEventListener('click', () => btnLights.click());

FORMA.createLoop(({ dt, elapsed }) => {
  const beam = FORMA.clamp(beamSpring.step(dt), 0, 1.5);
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(rect.width, 200), h = Math.max(rect.height, 220);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const cx = w / 2, cy = h * 0.54;
  const accent = FORMA.params.accent || '#0284c7';
  const bMul = Number(FORMA.params.beam || 1);

  // Lock/unlock acoustic pulses
  for (let i = pulses.length - 1; i >= 0; i--) {
    pulses[i].r += dt * 110;
    pulses[i].a -= dt * 1.1;
    if (pulses[i].a <= 0) { pulses.splice(i, 1); continue; }
    ctx.strokeStyle = accent;
    ctx.globalAlpha = pulses[i].a;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(cx, cy, pulses[i].r * 0.85, pulses[i].r * 1.2, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  // Volumetric matrix headlight beams projecting upward
  if (beam > 0.02) {
    const fl = 1 + Math.sin(elapsed * 2.1) * 0.03;
    [-25, 25].forEach((dx) => {
      const g = ctx.createRadialGradient(cx + dx, cy - 68, 2, cx + dx * 1.4, cy - 135, 115 * fl);
      g.addColorStop(0, 'rgba(224,244,255,' + Math.min(0.85, beam * 0.62 * bMul).toFixed(3) + ')');
      g.addColorStop(0.5, accent + '44');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(cx + dx - 8, cy - 68);
      ctx.lineTo(cx + dx + 8, cy - 68);
      ctx.lineTo(cx + dx * 2.4 + 34, 0);
      ctx.lineTo(cx + dx * 2.4 - 34, 0);
      ctx.closePath();
      ctx.fill();
    });
  }

  // Sleek top-down EV sculptural body
  const carW = 74, carH = 148;
  ctx.save();
  const bodyG = ctx.createLinearGradient(cx - carW / 2, cy, cx + carW / 2, cy);
  bodyG.addColorStop(0, '#12161f');
  bodyG.addColorStop(0.28, '#283142');
  bodyG.addColorStop(0.5, '#191f2b');
  bodyG.addColorStop(0.75, '#303b4f');
  bodyG.addColorStop(1, '#10141c');
  ctx.fillStyle = bodyG;
  ctx.strokeStyle = 'rgba(255,255,255,0.18)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(cx - carW / 2, cy - carH / 2, carW, carH, [28, 28, 22, 22]);
  ctx.fill();
  ctx.stroke();

  // Panoramic dark glass roof
  const glassG = ctx.createLinearGradient(cx, cy - 42, cx, cy + 48);
  glassG.addColorStop(0, '#070a10');
  glassG.addColorStop(0.5, '#131b29');
  glassG.addColorStop(1, '#080b12');
  ctx.fillStyle = glassG;
  ctx.beginPath();
  ctx.roundRect(cx - 26, cy - 36, 52, 82, 16);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.stroke();

  // LED light blade front
  ctx.strokeStyle = beam > 0.05 ? '#e0f2fe' : 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 2.6;
  ctx.shadowColor = accent;
  ctx.shadowBlur = beam > 0.05 ? 12 : 0;
  ctx.beginPath();
  ctx.moveTo(cx - 28, cy - 66);
  ctx.quadraticCurveTo(cx, cy - 72, cx + 28, cy - 66);
  ctx.stroke();

  // Rear tail light bar (brighter if trunk open)
  ctx.strokeStyle = trunkOpen ? '#fb7185' : 'rgba(244,63,94,0.55)';
  ctx.shadowColor = '#f43f5e';
  ctx.shadowBlur = trunkOpen ? 12 : 4;
  ctx.beginPath();
  ctx.moveTo(cx - 26, cy + 68);
  ctx.lineTo(cx + 26, cy + 68);
  ctx.stroke();
  ctx.restore();
});
`,
      },
      // 02 Panoramic Climate
      {
        index: '02',
        titleZh: '全景空调',
        titleEn: 'Panoramic Climate',
        subtitleZh: '双温区座舱气流动画与左右独立步进调温',
        subtitleEn: 'Animated dual-zone cabin airflow & left/right steppers',
        html: `
<div class="ios-screen">
  <header class="ios-header">
    <div>
      <div class="ios-eyebrow">VEKTOR · CABIN AIR</div>
      <div class="ios-title">Dual Climate</div>
    </div>
    <div class="ios-badge mono">HEPA PM 3</div>
  </header>
  <div class="ios-body">
    <div class="air-stage">
      <canvas id="airCanvas"></canvas>
      <div class="zone-badges mono"><span>DRIVER</span><span>PASSENGER</span></div>
    </div>
    <div class="dual-ctrl">
      <div class="zone-box">
        <button id="lDown" class="z-btn tactile">−</button>
        <div class="z-val tabular" id="lVal">20.5°</div>
        <button id="lUp" class="z-btn tactile">+</button>
      </div>
      <div class="zone-box">
        <button id="rDown" class="z-btn tactile">−</button>
        <div class="z-val tabular" id="rVal">23.0°</div>
        <button id="rUp" class="z-btn tactile">+</button>
      </div>
    </div>
    <div class="air-pills">
      <button id="btnBio" class="a-pill tactile active">Auto Flow</button>
      <button id="btnSeat" class="a-pill tactile">Seat Heat</button>
      <button id="btnDef" class="a-pill tactile">Defrost</button>
    </div>
  </div>
  ${buildTabbar(1, ['Vehicle', 'Climate', 'Charge', 'Key'], VEKTOR_ICONS)}
</div>`,
        css: `
${VEKTOR_THEME_CSS}
.air-stage {
  position: relative; flex: 1; min-height: 215px;
  border-radius: 22px; background: var(--app-surface);
  border: 1px solid var(--app-line); overflow: hidden;
  display: flex; align-items: flex-end;
}
#airCanvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.zone-badges {
  position: relative; z-index: 2; width: 100%; padding: 9px 22px;
  display: flex; justify-content: space-between;
  font-size: 8.5px; letter-spacing: 0.12em; color: var(--app-muted);
}
.dual-ctrl { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; flex-shrink: 0; }
.zone-box {
  display: flex; align-items: center; justify-content: space-between;
  padding: 7px; border-radius: 15px;
  background: var(--app-surface); border: 1px solid var(--app-line);
}
.z-btn {
  width: 28px; height: 28px; border-radius: 9px;
  border: 1px solid var(--app-line); background: var(--app-surface-2);
  color: var(--app-ink); font-size: 15px;
}
.z-val { font-size: 16px; font-weight: 700; }
.air-pills { display: grid; grid-template-columns: repeat(3, 1fr); gap: 7px; flex-shrink: 0; }
.a-pill {
  padding: 9px 4px; border-radius: 12px;
  border: 1px solid var(--app-line); background: var(--app-surface);
  color: var(--app-muted); font-size: 10px; font-weight: 600;
}
.a-pill.active { border-color: var(--accent); color: var(--accent); background: var(--app-surface-2); }
`,
        js: `
const canvas = document.getElementById('airCanvas');
const ctx = canvas.getContext('2d');
const lVal = document.getElementById('lVal');
const rVal = document.getElementById('rVal');
let leftT = 20.5, rightT = 23.0;

function syncTxt() {
  lVal.textContent = leftT.toFixed(1) + '°';
  rVal.textContent = rightT.toFixed(1) + '°';
}
document.getElementById('lDown').addEventListener('click', () => { leftT = Math.max(16, leftT - 0.5); syncTxt(); });
document.getElementById('lUp').addEventListener('click', () => { leftT = Math.min(28, leftT + 0.5); syncTxt(); });
document.getElementById('rDown').addEventListener('click', () => { rightT = Math.max(16, rightT - 0.5); syncTxt(); });
document.getElementById('rUp').addEventListener('click', () => { rightT = Math.min(28, rightT + 0.5); syncTxt(); });
document.querySelectorAll('.a-pill').forEach((p) => p.addEventListener('click', () => p.classList.toggle('active')));

function tempColor(t, accent) {
  return t >= 22.5 ? '#f97316' : t <= 20 ? '#38bdf8' : accent;
}

FORMA.createLoop(({ elapsed }) => {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(rect.width, 200), h = Math.max(rect.height, 190);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const cx = w / 2, cy = h * 0.48;
  const accent = FORMA.params.accent || '#0284c7';

  // Cabin wireframe outline
  ctx.strokeStyle = FORMA.theme === 'dark' ? 'rgba(255,255,255,0.14)' : 'rgba(14,20,29,0.14)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.roundRect(cx - 58, cy - 72, 116, 144, 34);
  ctx.stroke();

  // Seat outlines
  ctx.fillStyle = FORMA.theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(14,20,29,0.05)';
  ctx.beginPath();
  ctx.roundRect(cx - 42, cy - 16, 32, 46, 10);
  ctx.roundRect(cx + 10, cy - 16, 32, 46, 10);
  ctx.fill();

  // Dual-zone animated streamlines
  const zones = [
    { x0: cx - 26, col: tempColor(leftT, accent), dir: -1 },
    { x0: cx + 26, col: tempColor(rightT, accent), dir: 1 }
  ];
  zones.forEach((z) => {
    for (let i = 0; i < 4; i++) {
      const ox = (i - 1.5) * 9;
      ctx.save();
      ctx.strokeStyle = z.col;
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.shadowColor = z.col;
      ctx.shadowBlur = 8 * Number(FORMA.params.beam || 1);
      ctx.setLineDash([16, 18]);
      ctx.lineDashOffset = -elapsed * 58 - i * 11;
      ctx.beginPath();
      ctx.moveTo(z.x0 + ox * 0.5, cy - 62);
      ctx.bezierCurveTo(
        z.x0 + ox + Math.sin(elapsed * 2 + i) * 4, cy - 22,
        z.x0 + ox * 1.4, cy + 16,
        z.x0 + ox * 1.1, cy + 58
      );
      ctx.stroke();
      ctx.restore();
    }
  });
});
`,
      },
      // 03 800V Supercharging
      {
        index: '03',
        titleZh: '800V 超充',
        titleEn: '800V Supercharging',
        subtitleZh: '底盘电芯能量流、实时功率曲线与充电上限',
        subtitleEn: 'Chassis battery energy flow, live kW curve & charge cap',
        html: `
<div class="ios-screen">
  <header class="ios-header">
    <div>
      <div class="ios-eyebrow">VEKTOR · 800V ARCHITECTURE</div>
      <div class="ios-title">Supercharge</div>
    </div>
    <div class="ios-badge mono" style="color:var(--accent)">268 kW</div>
  </header>
  <div class="ios-body">
    <div class="chg-stage">
      <canvas id="chgCanvas"></canvas>
      <div class="chg-readout">
        <div class="chg-soc tabular"><span id="socNum">64</span><small>%</small></div>
        <div class="chg-eta mono" id="etaTxt">14 min to 80% Cap</div>
      </div>
    </div>
    <div class="cap-card">
      <div class="cap-head">
        <span>Charge Limit Cap</span>
        <span class="mono" id="capVal">80%</span>
      </div>
      <div class="cap-btns" id="capBtns">
        <button class="cap-b tactile active" data-cap="80">80% Daily</button>
        <button class="cap-b tactile" data-cap="90">90% Long</button>
        <button class="cap-b tactile" data-cap="100">100% Trip</button>
      </div>
    </div>
  </div>
  ${buildTabbar(2, ['Vehicle', 'Climate', 'Charge', 'Key'], VEKTOR_ICONS)}
</div>`,
        css: `
${VEKTOR_THEME_CSS}
.chg-stage {
  position: relative; flex: 1; min-height: 235px;
  border-radius: 22px; background: var(--app-surface);
  border: 1px solid var(--app-line); overflow: hidden;
  display: flex; align-items: flex-end;
}
#chgCanvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.chg-readout {
  position: relative; z-index: 2; width: 100%; padding: 12px 15px;
  display: flex; align-items: baseline; justify-content: space-between;
}
.chg-soc { font-size: 32px; font-weight: 700; letter-spacing: -0.04em; line-height: 1; }
.chg-soc small { font-size: 14px; color: var(--app-muted); margin-left: 2px; }
.chg-eta { font-size: 10px; color: var(--app-muted); }
.cap-card {
  padding: 13px 14px; border-radius: 18px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  flex-shrink: 0;
}
.cap-head { display: flex; justify-content: space-between; font-size: 11px; font-weight: 600; margin-bottom: 9px; }
.cap-btns { display: grid; grid-template-columns: repeat(3, 1fr); gap: 7px; }
.cap-b {
  padding: 9px 4px; border-radius: 11px;
  border: 1.5px solid var(--app-line); background: var(--app-surface-2);
  color: var(--app-muted); font-size: 10px; font-weight: 600;
}
.cap-b.active { border-color: var(--accent); color: var(--accent); }
`,
        js: `
const canvas = document.getElementById('chgCanvas');
const ctx = canvas.getContext('2d');
const socNum = document.getElementById('socNum');
const etaTxt = document.getElementById('etaTxt');
const capVal = document.getElementById('capVal');
const capBtns = Array.from(document.querySelectorAll('.cap-b'));

let cap = 80;
let soc = 64;
const particles = Array.from({ length: 18 }, (_, i) => ({ t: i / 18, lane: (i % 3) - 1 }));

capBtns.forEach((b) => {
  b.addEventListener('click', () => {
    cap = Number(b.dataset.cap);
    capBtns.forEach((el) => el.classList.toggle('active', el === b));
    capVal.textContent = cap + '%';
    const rem = Math.max(4, Math.round((cap - soc) * 0.85));
    etaTxt.textContent = rem + ' min to ' + cap + '% Cap';
  });
});

FORMA.createLoop(({ dt, elapsed }) => {
  soc = 62 + ((elapsed * 1.6) % (cap - 60));
  socNum.textContent = String(Math.round(soc));

  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(rect.width, 200), h = Math.max(rect.height, 210);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const cx = w / 2;
  const accent = FORMA.params.accent || '#0284c7';
  const bMul = Number(FORMA.params.beam || 1);

  // Chassis battery pack cells (2 cols x 6 rows)
  const packW = 92, packH = 112;
  const px = cx - packW / 2, py = 26;
  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.roundRect(px - 6, py - 6, packW + 12, packH + 12, 14);
  ctx.stroke();

  const litCells = Math.round((soc / 100) * 12);
  for (let row = 0; row < 6; row++) {
    for (let col = 0; col < 2; col++) {
      const idx = (5 - row) * 2 + col;
      const lit = idx < litCells;
      const cellX = px + col * 48;
      const cellY = py + row * 19;
      ctx.save();
      ctx.fillStyle = lit ? accent : 'rgba(255,255,255,0.08)';
      if (lit) {
        ctx.globalAlpha = 0.72 + Math.sin(elapsed * 4 - row * 0.6) * 0.24;
        ctx.shadowColor = accent;
        ctx.shadowBlur = 10 * bMul;
      }
      ctx.beginPath();
      ctx.roundRect(cellX, cellY, 44, 14, 4);
      ctx.fill();
      ctx.restore();
    }
  }

  // Energy particles streaming from top charge port into battery pack
  particles.forEach((p) => {
    p.t = (p.t + dt * 0.75) % 1;
    const x = cx + p.lane * 20;
    const y = p.t * (py + packH);
    ctx.fillStyle = '#e0f2fe';
    ctx.globalAlpha = Math.sin(p.t * Math.PI) * 0.85;
    ctx.beginPath();
    ctx.arc(x, y, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  });

  // Mini live kW curve near bottom
  const gy = h - 54;
  ctx.strokeStyle = accent;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  for (let i = 0; i <= 24; i++) {
    const x = 16 + (i / 24) * (w - 32);
    const curve = i < 14 ? 1 - Math.abs(i - 6) * 0.03 : Math.max(0.25, 1 - (i - 14) * 0.07);
    const y = gy - curve * 22 + Math.sin(elapsed * 3 + i * 0.4) * 1.2;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
});
`,
      },
      // 04 3D UWB Car Key
      {
        index: '04',
        titleZh: '钛金车钥匙',
        titleEn: '3D UWB Car Key',
        subtitleZh: '倾斜拉丝钛金数字钥匙与 UWB 近场雷达',
        subtitleEn: 'Tilting brushed titanium UWB digital key & proximity radar',
        html: `
<div class="ios-screen">
  <header class="ios-header">
    <div>
      <div class="ios-eyebrow">VEKTOR · UWB DIGITAL KEY</div>
      <div class="ios-title">Titanium Key</div>
    </div>
    <div class="ios-badge"><span class="ios-dot"></span><span class="mono">1.4 M</span></div>
  </header>
  <div class="ios-body">
    <div class="key-stage" id="keyStage">
      <canvas id="radarBg"></canvas>
      <div class="ti-card" id="tiCard">
        <div class="ti-sheen" id="tiSheen"></div>
        <div class="ti-top">
          <span class="ti-brand">VEKTOR</span>
          <span class="ti-chip mono">UWB</span>
        </div>
        <div class="ti-bot">
          <div class="ti-model">01 GT · FOUNDERS</div>
          <div class="ti-id mono">KEY #0042 · ACTIVE</div>
        </div>
      </div>
    </div>
    <div class="key-triggers">
      <button class="k-btn tactile" data-act="Frunk Opened">Frunk</button>
      <button class="k-btn tactile primary" data-act="Doors Unlocked">Unlock</button>
      <button class="k-btn tactile" data-act="Trunk Opened">Trunk</button>
    </div>
    <div class="key-toast mono" id="keyToast">UWB Ultra-Wideband · Ready</div>
  </div>
  ${buildTabbar(3, ['Vehicle', 'Climate', 'Charge', 'Key'], VEKTOR_ICONS)}
</div>`,
        css: `
${VEKTOR_THEME_CSS}
.key-stage {
  position: relative; flex: 1; min-height: 220px;
  border-radius: 22px; background: var(--app-surface);
  border: 1px solid var(--app-line); overflow: hidden;
  display: flex; align-items: center; justify-content: center;
  perspective: 700px; touch-action: none;
}
#radarBg { position: absolute; inset: 0; width: 100%; height: 100%; }
.ti-card {
  position: relative; z-index: 2; width: 198px; height: 120px;
  border-radius: 16px; padding: 14px 15px;
  background: linear-gradient(135deg, #3c4352 0%, #1d212b 45%, #4a5364 100%);
  border: 1px solid rgba(255,255,255,0.26);
  box-shadow: 0 18px 36px rgba(0,0,0,0.45);
  display: flex; flex-direction: column; justify-content: space-between;
  color: #f3f6fb; overflow: hidden; will-change: transform;
}
.ti-sheen {
  position: absolute; inset: -40%; pointer-events: none;
  background: linear-gradient(115deg, transparent 35%, rgba(255,255,255,0.32) 50%, transparent 65%);
}
.ti-top { display: flex; justify-content: space-between; align-items: center; position: relative; z-index: 2; }
.ti-brand { font-size: 11px; font-weight: 800; letter-spacing: 0.22em; }
.ti-chip { font-size: 8.5px; padding: 2px 6px; border-radius: 6px; background: rgba(255,255,255,0.14); }
.ti-bot { position: relative; z-index: 2; }
.ti-model { font-size: 10px; font-weight: 600; letter-spacing: 0.08em; }
.ti-id { font-size: 8.5px; opacity: 0.65; margin-top: 2px; }
.key-triggers { display: grid; grid-template-columns: 1fr 1.25fr 1fr; gap: 8px; flex-shrink: 0; }
.k-btn {
  padding: 12px 6px; border-radius: 14px;
  border: 1px solid var(--app-line); background: var(--app-surface);
  color: var(--app-ink); font-size: 11.5px; font-weight: 600;
}
.k-btn.primary { background: var(--accent); color: #ffffff; border-color: transparent; }
.key-toast { text-align: center; font-size: 9.5px; color: var(--app-muted); flex-shrink: 0; }
`,
        js: `
const keyStage = document.getElementById('keyStage');
const tiCard = document.getElementById('tiCard');
const tiSheen = document.getElementById('tiSheen');
const canvas = document.getElementById('radarBg');
const ctx = canvas.getContext('2d');
const keyToast = document.getElementById('keyToast');

const rxS = new FORMA.Spring(0, { stiffness: 180, damping: 18 });
const ryS = new FORMA.Spring(0, { stiffness: 180, damping: 18 });
const idle = FORMA.createIdleController(keyStage, 2600);
let pingBoost = 0;

keyStage.addEventListener('pointermove', (e) => {
  const r = keyStage.getBoundingClientRect();
  const nx = ((e.clientX - r.left) / Math.max(r.width, 1) - 0.5) * 2;
  const ny = ((e.clientY - r.top) / Math.max(r.height, 1) - 0.5) * 2;
  ryS.set(nx * 18);
  rxS.set(-ny * 14);
});
keyStage.addEventListener('pointerleave', () => { rxS.set(0); ryS.set(0); });

document.querySelectorAll('.k-btn').forEach((b) => {
  b.addEventListener('click', () => {
    pingBoost = 1;
    keyToast.textContent = b.dataset.act + ' · UWB Verified ✓';
    keyToast.style.color = 'var(--accent)';
    setTimeout(() => {
      keyToast.textContent = 'UWB Ultra-Wideband · Ready';
      keyToast.style.color = '';
    }, 1700);
  });
});

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle) {
    ryS.set(Math.sin(elapsed * 0.9) * 12);
    rxS.set(Math.cos(elapsed * 0.7) * 8);
  }
  const rx = rxS.step(dt), ry = ryS.step(dt);
  tiCard.style.transform = 'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
  tiSheen.style.transform = 'translateX(' + (ry * 2.6).toFixed(1) + 'px)';
  pingBoost = Math.max(0, pingBoost - dt * 1.6);

  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(rect.width, 200), h = Math.max(rect.height, 200);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const cx = w / 2, cy = h / 2;
  const accent = FORMA.params.accent || '#0284c7';
  for (let i = 0; i < 4; i++) {
    const prog = ((elapsed * (0.38 + pingBoost * 0.4) + i * 0.25) % 1);
    const rad = 28 + prog * Math.max(w, h) * 0.56;
    ctx.strokeStyle = accent;
    ctx.globalAlpha = (1 - prog) * (0.32 + pingBoost * 0.4);
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
});
`,
      },
    ],
  },
];
