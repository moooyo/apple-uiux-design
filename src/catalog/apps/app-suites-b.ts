import type { AppSuiteItem } from '../../engine/types';

const COMMON_IOS_BASE = `
.ios-status {
  position: relative;
  z-index: 12;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 54px;
  padding: 12px 4px 0;
  flex-shrink: 0;
  color: var(--app-ink);
  user-select: none;
}
.ios-time {
  font-size: 15px;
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
  padding: 0 20px 18px;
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
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.025em;
  line-height: 1.15;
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

const STILL_THEME_CSS = `
${COMMON_IOS_BASE}
:root, [data-theme="light"] {
  --app-bg: #f6f8fb;
  --app-surface: #ffffff;
  --app-surface-2: #eaedf2;
  --app-ink: #12151c;
  --app-muted: #7b8494;
  --app-line: rgba(18, 21, 28, 0.06);
  --app-shadow: 0 10px 28px rgba(18, 28, 45, 0.06), 0 1px 3px rgba(18, 28, 45, 0.03);
  --still-accent: #2580ee;
  --still-pill-bg: #14171f;
  --still-pill-fg: #ffffff;
}
[data-theme="dark"] {
  --app-bg: #0b0e14;
  --app-surface: #141923;
  --app-surface-2: #1e2533;
  --app-ink: #f1f5fb;
  --app-muted: #8a95a8;
  --app-line: rgba(241, 245, 251, 0.09);
  --app-shadow: 0 10px 28px rgba(0, 0, 0, 0.42);
  --still-accent: #3b94ff;
  --still-pill-bg: #f1f5fb;
  --still-pill-fg: #0b0e14;
}
.still-screen {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 0 18px 20px;
  overflow: hidden;
  background: var(--app-bg);
  color: var(--app-ink);
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", Inter, system-ui, sans-serif;
}
.still-dock {
  margin: auto auto 2px;
  padding: 6px;
  border-radius: 999px;
  background: var(--app-surface);
  border: 1px solid var(--app-line);
  box-shadow: 0 10px 30px rgba(18, 28, 45, 0.09), 0 1px 3px rgba(18, 28, 45, 0.04);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
  position: relative;
  z-index: 6;
}
.still-tab {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  height: 40px;
  padding: 0 13px;
  border-radius: 999px;
  border: none;
  background: transparent;
  cursor: pointer;
  font-size: 13px;
  font-weight: 600;
  color: var(--app-muted);
  transition: background-color 180ms ease, color 180ms ease, transform 140ms ease;
}
.still-tab:active { transform: scale(0.95); }
.still-tab svg {
  width: 17px;
  height: 17px;
  stroke: currentColor;
  fill: none;
  stroke-width: 1.85;
  stroke-linecap: round;
  stroke-linejoin: round;
  flex-shrink: 0;
}
.still-tab span { display: none; }
.still-tab.active {
  background: var(--still-pill-bg);
  color: var(--still-pill-fg);
  padding: 0 18px;
}
.still-tab.active span { display: inline; }
.still-circle-btn {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid var(--app-line);
  background: var(--app-surface);
  color: var(--app-ink);
  box-shadow: 0 3px 10px rgba(15,23,42,0.06);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.still-circle-btn svg {
  width: 16px; height: 16px; stroke: currentColor; fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
}
`;

const STILL_ICONS: [string, string, string, string] = [
  '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M3 16l5-5 4 4 9-9"/></svg>',
  '<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="14" rx="3"/><path d="M7.5 14c1.5-3 3-3 4.5 0s3 3 4.5 0"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M4 12v0M8 8v8M12 5v14M16 9v6M20 12v0"/></svg>',
];

function buildStillDock(activeIndex: number): string {
  const labels = ['Focus', 'Insights', 'Review', 'Sound'];
  return `<nav class="still-dock" aria-label="Still Navigation">${labels
    .map(
      (label, i) =>
        `<button type="button" class="still-tab${i === activeIndex ? ' active' : ''}" data-tab="${i}">${STILL_ICONS[i]}<span>${label}</span></button>`
    )
    .join('')}</nav>`;
}

const VELA_THEME_CSS = `
${COMMON_IOS_BASE}
:root, [data-theme="dark"] {
  --app-bg: #090a0c;
  --app-surface: #121418;
  --app-surface-2: #191c22;
  --app-ink: #f4f5f7;
  --app-muted: #7b808b;
  --app-subtle: #4e535d;
  --app-line: rgba(255, 255, 255, 0.08);
  --vela-inv-bg: #f4f5f7;
  --vela-inv-fg: #090a0c;
}
[data-theme="light"] {
  --app-bg: #f5f6f8;
  --app-surface: #ffffff;
  --app-surface-2: #eaecf0;
  --app-ink: #0f1115;
  --app-muted: #686e7a;
  --app-subtle: #959ba6;
  --app-line: rgba(15, 17, 21, 0.08);
  --vela-inv-bg: #0f1115;
  --vela-inv-fg: #ffffff;
}
.vela-screen {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 0 22px 14px;
  overflow: hidden;
  background: var(--app-bg);
  color: var(--app-ink);
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", Inter, system-ui, sans-serif;
}
.vela-dock {
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px solid var(--app-line);
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  align-items: center;
  flex-shrink: 0;
  position: relative;
  z-index: 4;
}
.vela-tab {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 34px;
  border: none;
  background: transparent;
  cursor: pointer;
  color: var(--app-subtle);
  transition: color 160ms ease, transform 140ms ease;
}
.vela-tab:active { transform: scale(0.92); }
.vela-tab svg {
  width: 20px;
  height: 20px;
  stroke: currentColor;
  fill: none;
  stroke-width: 1.75;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.vela-tab.active {
  color: var(--app-ink);
}
.vela-home-bar {
  width: 124px;
  height: 4px;
  border-radius: 999px;
  background: var(--app-ink);
  opacity: 0.22;
  margin: 10px auto 0;
  flex-shrink: 0;
}
`;

const VELA_ICONS: [string, string, string, string] = [
  '<svg viewBox="0 0 24 24"><path d="M12 3v3.5M12 17.5V21M3 12h3.5M17.5 12H21"/><circle cx="12" cy="12" r="2.2"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M5 11v2M9 7.5v9M13 4.5v15M17 8v8M21 11v2"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h12M4 17h9"/></svg>',
  '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/></svg>',
];

function buildVelaDock(activeIndex: number): string {
  return `<nav class="vela-dock" aria-label="Vela Navigation">${VELA_ICONS.map(
    (ico, i) => `<button type="button" class="vela-tab${i === activeIndex ? ' active' : ''}" data-tab="${i}" aria-label="Tab ${i + 1}">${ico}</button>`
  ).join('')}</nav><div class="vela-home-bar"></div>`;
}

const AURUM_THEME_CSS = `
${COMMON_IOS_BASE}
:root, [data-theme="light"] {
  --app-bg: #ffffff;
  --app-surface: #f5f5f7;
  --app-surface-2: #ececef;
  --app-ink: #111113;
  --app-muted: #8a8a93;
  --app-line: rgba(17, 17, 19, 0.07);
  --au-btn-bg: #111113;
  --au-btn-fg: #ffffff;
  --au-green: #16a34a;
}
[data-theme="dark"] {
  --app-bg: #0c0c0e;
  --app-surface: #17171b;
  --app-surface-2: #222228;
  --app-ink: #f6f6f8;
  --app-muted: #8e8e98;
  --app-line: rgba(255, 255, 255, 0.09);
  --au-btn-bg: #f6f6f8;
  --au-btn-fg: #0c0c0e;
  --au-green: #22c55e;
}
.aurum-screen {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 0 22px 14px;
  overflow: hidden;
  background: var(--app-bg);
  color: var(--app-ink);
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", Inter, system-ui, sans-serif;
}
.au-dock {
  margin-top: auto;
  padding-top: 10px;
  border-top: 1px solid var(--app-line);
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 4px;
  flex-shrink: 0;
}
.au-tab {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  border: none;
  background: transparent;
  padding: 2px 0;
  cursor: pointer;
  font-size: 10.5px;
  font-weight: 500;
  color: var(--app-muted);
  transition: color 160ms ease, transform 140ms ease;
}
.au-tab:active { transform: scale(0.94); }
.au-tab svg {
  width: 19px;
  height: 19px;
  stroke: currentColor;
  fill: none;
  stroke-width: 1.75;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.au-tab.active {
  color: var(--app-ink);
  font-weight: 700;
}
.au-back {
  width: 34px; height: 34px; border-radius: 50%; border: none;
  background: var(--app-surface); color: var(--app-ink);
  display: inline-flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}
.au-back svg { width: 17px; height: 17px; stroke: currentColor; fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
`;

const AURUM_ICONS: [string, string, string, string] = [
  '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
  '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="2.5"/><path d="M3 10.5h18"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M6 18v-5M10 18V8M14 18v-7M18 18v-9"/></svg>',
];

function buildAurumDock(activeIndex: number): string {
  const labels = ['Vault', 'Pay', 'Cards', 'Summary'];
  return `<nav class="au-dock" aria-label="Aurum Navigation">${labels
    .map(
      (l, i) =>
        `<button type="button" class="au-tab${i === activeIndex ? ' active' : ''}" data-tab="${i}">${AURUM_ICONS[i]}<span>${l}</span></button>`
    )
    .join('')}</nav><div class="ios-home-pill"></div>`;
}

const DRAW_BULLION_COIN_JS = `
function drawBullionCoin(ctx, cx, cy, R, angle, luster, showShadow, shadeMul) {
  const sm = shadeMul == null ? 1 : shadeMul;
  const cosA = Math.cos(angle);
  const sinA = Math.sin(angle);
  const rx = Math.max(5, Math.abs(cosA) * R);
  const edgeShift = sinA * Math.max(6, R * 0.27);
  const dark = FORMA.theme === 'dark';

  if (showShadow) {
    const sh = ctx.createRadialGradient(cx - edgeShift * 0.35, cy + R + 16, 2, cx - edgeShift * 0.35, cy + R + 16, rx * 0.88 + 10);
    sh.addColorStop(0, dark ? 'rgba(0,0,0,0.58)' : 'rgba(26,22,16,0.19)');
    sh.addColorStop(0.5, dark ? 'rgba(0,0,0,0.22)' : 'rgba(26,22,16,0.07)');
    sh.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = sh;
    ctx.beginPath();
    ctx.ellipse(cx - edgeShift * 0.35, cy + R + 16, rx * 0.88 + 10, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Sculpted 3D milled coin edge extrusion (14 slices for photoreal brushed cylinder)
  const slices = 14;
  for (let s = slices; s >= 1; s--) {
    const t = s / slices;
    const ox = cx - edgeShift * t;
    const rimG = ctx.createLinearGradient(ox, cy - R, ox, cy + R);
    rimG.addColorStop(0, '#c2b49a');
    rimG.addColorStop(0.18, '#7e7058');
    rimG.addColorStop(0.42, '#ded2ba');
    rimG.addColorStop(0.58, '#a4957b');
    rimG.addColorStop(0.82, '#6c5f48');
    rimG.addColorStop(1, '#9d8e74');
    ctx.fillStyle = rimG;
    ctx.beginPath();
    ctx.ellipse(ox, cy, rx, R, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Fine milled reeding grooves along the exposed 3D rim
  if (Math.abs(edgeShift) > 2.0) {
    ctx.save();
    const sign = edgeShift >= 0 ? -1 : 1;
    for (let k = -13; k <= 13; k++) {
      const a = (k / 15) * (Math.PI * 0.47);
      const y = cy + Math.sin(a) * (R - 1.5);
      const xEdge = cx + sign * Math.cos(a) * rx;
      ctx.strokeStyle = k % 2 === 0 ? 'rgba(54, 45, 32, 0.30)' : 'rgba(255, 248, 232, 0.22)';
      ctx.lineWidth = 0.75;
      ctx.beginPath();
      ctx.moveTo(xEdge, y);
      ctx.lineTo(xEdge - edgeShift * 0.92, y);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Stepped outer bullion rim face
  const faceG = ctx.createLinearGradient(cx - rx, cy - R, cx + rx, cy + R);
  faceG.addColorStop(0, '#f4ede0');
  faceG.addColorStop(0.28, '#cfc2a9');
  faceG.addColorStop(0.52, '#e6dcc8');
  faceG.addColorStop(0.78, '#a89a80');
  faceG.addColorStop(1, '#8b7d64');
  ctx.fillStyle = faceG;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, R, 0, 0, Math.PI * 2);
  ctx.fill();

  // Outer specular bevel highlight
  ctx.strokeStyle = 'rgba(255, 252, 244, ' + Math.min(0.88, 0.65 * luster).toFixed(2) + ')';
  ctx.lineWidth = 1.15;
  ctx.beginPath();
  ctx.ellipse(cx, cy, Math.max(1, rx - 0.8), R - 0.8, 0, 0, Math.PI * 2);
  ctx.stroke();

  if (rx > 8) {
    // Seamless conic-gradient anisotropic lathe-brushed champagne starburst
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx * 0.87, R * 0.87, 0, 0, Math.PI * 2);
    ctx.clip();

    ctx.translate(cx, cy);
    ctx.scale(rx / R, 1);

    const rot = angle * 0.7 - 0.85;
    if (typeof ctx.createConicGradient === 'function') {
      const cg = ctx.createConicGradient(rot, 0, 0);
      cg.addColorStop(0.00, '#d2c6b0');
      cg.addColorStop(0.11, '#f4efe4');
      cg.addColorStop(0.22, '#c5b89f');
      cg.addColorStop(0.34, '#aa9c83');
      cg.addColorStop(0.46, '#dfd6c2');
      cg.addColorStop(0.58, '#f6f1e6');
      cg.addColorStop(0.70, '#ccc0a7');
      cg.addColorStop(0.84, '#a6987f');
      cg.addColorStop(0.94, '#dad0bc');
      cg.addColorStop(1.00, '#d2c6b0');
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(0, 0, R, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle soft directional studio keylight
    const keyG = ctx.createLinearGradient(-R, -R, R, R);
    keyG.addColorStop(0, 'rgba(255,253,247,' + Math.min(0.28, 0.20 * luster).toFixed(2) + ')');
    keyG.addColorStop(0.55, 'rgba(255,253,247,0)');
    keyG.addColorStop(1, 'rgba(68,58,42,' + (0.14 / Math.max(0.65, sm)).toFixed(2) + ')');
    ctx.fillStyle = keyG;
    ctx.beginPath();
    ctx.arc(0, 0, R, 0, Math.PI * 2);
    ctx.fill();

    // Fine concentric lathe micro-grooves
    for (let gr = R * 0.14; gr < R * 0.86; gr += 3.4) {
      ctx.strokeStyle = 'rgba(255,252,244,0.075)';
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.arc(0, 0, gr, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Subtle center lathe dimple
    const cd = ctx.createRadialGradient(-0.8, -0.8, 0.4, 0, 0, 3.6);
    cd.addColorStop(0, 'rgba(255,253,248,0.58)');
    cd.addColorStop(1, 'rgba(116,104,84,0.22)');
    ctx.fillStyle = cd;
    ctx.beginPath();
    ctx.arc(0, 0, 2.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();

    // Recessed inner bevel ring (crisp shadow + bright catchlight)
    ctx.strokeStyle = 'rgba(92, 80, 62, 0.30)';
    ctx.lineWidth = 1.15;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx * 0.87, R * 0.87, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255, 252, 246, 0.58)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.ellipse(cx + 0.6, cy + 0.6, rx * 0.84, R * 0.84, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Optional rear-coin depth shading
  if (sm < 0.99) {
    ctx.fillStyle = 'rgba(54, 45, 32, ' + ((1 - sm) * 0.42).toFixed(3) + ')';
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, R, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}
`;

const KLANG_THEME_CSS = `
${COMMON_IOS_BASE}
:root, [data-theme="dark"] {
  --app-bg: #0a0a0c;
  --app-surface: #141518;
  --app-surface-2: #1f2127;
  --app-ink: #f4f4f6;
  --app-muted: #767a84;
  --app-subtle: #4c5059;
  --app-line: rgba(255, 255, 255, 0.075);
  --kl-orange: #f25c19;
  --kl-white: #f5f5f7;
  --kl-black: #0c0c0e;
}
[data-theme="light"] {
  --app-bg: #f1f0ec;
  --app-surface: #ffffff;
  --app-surface-2: #e5e3dc;
  --app-ink: #141416;
  --app-muted: #6e6d68;
  --app-subtle: #9a9890;
  --app-line: rgba(20, 20, 22, 0.08);
  --kl-orange: #e6510e;
  --kl-white: #141416;
  --kl-black: #ffffff;
}
.klang-screen {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 0 20px 18px;
  overflow: hidden;
  background: var(--app-bg);
  color: var(--app-ink);
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", Inter, system-ui, sans-serif;
}
.kl-dock {
  margin-top: auto;
  padding: 6px;
  border-radius: 999px;
  background: var(--app-surface);
  border: 1px solid var(--app-line);
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 4px;
  flex-shrink: 0;
}
.kl-tab {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 8px 6px 11px;
  border-radius: 999px;
  border: none;
  background: transparent;
  cursor: pointer;
  font-size: 11px;
  font-weight: 500;
  color: var(--app-muted);
  transition: background-color 180ms ease, color 180ms ease, transform 140ms ease;
}
.kl-tab:active { transform: scale(0.95); }
.kl-tab svg {
  width: 19px;
  height: 19px;
  stroke: currentColor;
  fill: none;
  stroke-width: 1.75;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.kl-tab.active {
  background: var(--app-surface-2);
  color: var(--app-ink);
  font-weight: 600;
}
.kl-tab.active::after {
  content: "";
  position: absolute;
  bottom: 4.5px;
  width: 4.5px;
  height: 4.5px;
  border-radius: 50%;
  background: var(--kl-orange);
  box-shadow: 0 0 6px var(--kl-orange);
}
.kl-led {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--kl-orange);
  box-shadow: 0 0 7px var(--kl-orange);
  display: inline-block;
  flex-shrink: 0;
}
`;

const KLANG_ICONS: [string, string, string, string] = [
  '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.2"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M6 5v14M12 5v14M18 5v14M4 14h4M10 9h4M16 15h4"/></svg>',
  '<svg viewBox="0 0 24 24"><rect x="4" y="5" width="14" height="14" rx="2"/><circle cx="19" cy="12" r="2.5"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h11M4 17h13"/></svg>',
];

function buildKlangDock(activeIndex: number): string {
  const labels = ['Deck', 'EQ', 'Crate', 'Lyrics'];
  return `<nav class="kl-dock" aria-label="Klang Navigation">${labels
    .map(
      (l, i) =>
        `<button type="button" class="kl-tab${i === activeIndex ? ' active' : ''}" data-tab="${i}">${KLANG_ICONS[i]}<span>${l}</span></button>`
    )
    .join('')}</nav>`;
}

export const APP_SUITES_B: AppSuiteItem[] = [
  // =========================================================================
  // 5. STILL — DEEP FOCUS & FLOW APP
  // =========================================================================
  {
    slug: 'app-still-focus',
    section: 'app',
    titleZh: '静流 · 深度专注与心流 App',
    titleEn: 'Still · Deep Focus & Flow App',
    summaryZh: '以北欧水天渐变氛围卡、呼吸同心光环与空间声景混音盘为核心的四屏心流专注系统，包含专注计时器、心流洞察、专注复盘丝带与二维空间声景。',
    summaryEn: 'An airy 4-screen deep-focus suite featuring an atmospheric gradient timer with breathing halo rings, Bento flow insights, interactive session ribbon review, and a 2D spatial sound blender.',
    tags: ['4 屏套系', '专注冥想', '极简画廊'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    accentColor: '#2580ee',
    params: [
      { key: 'accent', labelZh: '晴空湛蓝色', labelEn: 'Cerulean Accent', type: 'color', defaultValue: '#2580ee' },
      { key: 'breath', labelZh: '呼吸节律速率', labelEn: 'Breathing Cadence', type: 'range', defaultValue: 1, min: 0.5, max: 1.6, step: 0.1 },
    ],
    designNotes: {
      intentZh: '以大面积低饱和北欧水天渐变为视觉锚点，配以悬浮黑曜石胶囊导航与极轻盈的卡片层级，降低深度工作前的认知阻力。',
      intentEn: 'Anchors calm attention with atmospheric sky-to-celadon-to-sand mesh gradients, floating pill navigation, and tactile spatial sound blending.',
      useCasesZh: ['深度专注与心流计时 iOS App', '空间白噪音与环境声景混音器', '个人专注数据复盘与节律洞察'],
      useCasesEn: ['Deep work & flow timer iOS apps', '2D spatial soundscape blenders', 'Personal focus analytics & session reviews'],
      engineeringZh: ['正弦呼吸光环与实时弧形进度 Canvas', '可擦洗多层谐波心流丝带曲线与二维象限插值声景球'],
      engineeringEn: ['Sinusoidal breathing concentric halo & arc progress canvas', 'Scrubbable multi-strand flow ribbon & 2D bilinear spatial sound orb'],
    },
    screens: [
      // 01 Focus Timer
      {
        index: '01',
        titleZh: '心流计时',
        titleEn: 'Focus Timer',
        subtitleZh: '水天渐变呼吸光环、模式切换与今日双格 Bento 卡片',
        subtitleEn: 'Atmospheric gradient timer with breathing halo, mode tabs & Bento summary',
        html: `
<div class="still-screen">
  ${buildIosStatusBar()}
  <header class="st-top">
    <div class="st-brand">still<span class="st-dot">.</span></div>
    <div class="st-top-r">
      <div class="st-streak"><i class="st-bdot"></i><span>14d streak</span></div>
      <button class="still-circle-btn tactile" aria-label="Sound">
        <svg viewBox="0 0 24 24" style="width:16px;height:16px;stroke-width:1.9"><path d="M5 11v2M9 7.5v9M13 4.5v15M17 8v8M21 11v2"/></svg>
      </button>
    </div>
  </header>

  <div class="st-seg" id="modeSeg">
    <button class="st-seg-b tactile active" data-mode="0">Deep Work</button>
    <button class="st-seg-b tactile" data-mode="1">Reading</button>
    <button class="st-seg-b tactile" data-mode="2">Unwind</button>
  </div>

  <div class="st-hero" id="heroCard">
    <canvas id="haloCanvas"></canvas>
    <div class="st-hero-top">
      <div class="st-sprint-pill"><i class="st-wdot"></i><span id="sprintLbl">Architecture · Sprint 04</span></div>
      <span class="st-daily" id="dailyLbl">48% daily</span>
    </div>
    <div class="st-clock-center">
      <div class="st-clock tabular" id="clockVal">25:00</div>
      <div class="st-clock-sub" id="clockSub">Ready for deep flow</div>
    </div>
    <div class="st-ctrl-dock">
      <div class="st-prog-line"><i id="heroProg" style="width:100%"></i></div>
      <div class="st-ctrl-row">
        <button id="minusBtn" class="st-adj tactile">-5m</button>
        <button id="startBtn" class="st-start tactile"><span id="startIco">▶</span> <span id="startTxt">Start Session</span></button>
        <button id="plusBtn" class="st-adj tactile">+5m</button>
      </div>
    </div>
  </div>

  <div class="st-bento">
    <div class="st-card st-card-flow">
      <div class="st-c-head">
        <span>Today's Flow</span>
        <i class="st-mini-ico">↗</i>
      </div>
      <canvas id="miniFlowCanvas"></canvas>
      <div class="st-c-val tabular">3.8 hrs</div>
      <div class="st-c-sub">+24% vs weekly avg</div>
    </div>
    <div class="st-card st-card-mix">
      <div class="st-c-head">
        <span>Spatial Mix</span>
        <div class="st-eq-mini" id="eqMini"><i></i><i></i><i></i></div>
      </div>
      <div class="st-mix-body">
        <div class="st-mini-pad"><i class="st-mini-orb" id="miniOrb"></i></div>
        <div class="st-mix-meta">
          <div class="st-c-val" style="font-size:16px">Rain 42%</div>
          <div class="st-c-sub">Pine 26% · Active</div>
        </div>
      </div>
    </div>
  </div>

  ${buildStillDock(0)}
</div>`,
        css: `
${STILL_THEME_CSS}
.st-top {
  display: flex; align-items: center; justify-content: space-between;
  margin-top: 8px; margin-bottom: 14px; flex-shrink: 0;
}
.st-brand {
  font-size: 23px; font-weight: 800; letter-spacing: -0.045em; line-height: 1;
}
.st-dot { color: var(--still-accent); }
.st-top-r { display: flex; align-items: center; gap: 8px; }
.st-streak {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 7px 12px; border-radius: 999px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  box-shadow: 0 3px 10px rgba(15,23,42,0.05);
  font-size: 12px; font-weight: 600; color: var(--app-ink);
}
.st-bdot {
  width: 6.5px; height: 6.5px; border-radius: 50%; background: var(--still-accent);
  box-shadow: 0 0 7px var(--still-accent);
}
.st-seg {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px;
  padding: 4px; border-radius: 999px;
  background: var(--app-surface-2); margin-bottom: 16px; flex-shrink: 0;
}
.st-seg-b {
  border: none; border-radius: 999px; padding: 9px 6px;
  background: transparent; color: var(--app-muted);
  font-size: 13px; font-weight: 600;
}
.st-seg-b.active {
  background: var(--app-surface); color: var(--app-ink);
  box-shadow: 0 3px 8px rgba(15,23,42,0.08);
}
.st-hero {
  position: relative; flex: 0 0 auto; height: 368px;
  border-radius: 28px; overflow: hidden; padding: 18px 16px 16px;
  display: flex; flex-direction: column; justify-content: space-between;
  background:
    radial-gradient(circle at 14% 20%, #1c78e6 0%, rgba(28,120,230,0) 60%),
    radial-gradient(circle at 92% 28%, #28b69b 0%, rgba(40,182,155,0) 56%),
    radial-gradient(circle at 80% 94%, #ecc8a5 0%, rgba(236,200,165,0) 58%),
    radial-gradient(circle at 20% 96%, #749bd0 0%, rgba(116,155,208,0) 54%),
    linear-gradient(150deg, #2784ee 0%, #4db4b4 54%, #cbbca8 100%);
  box-shadow: 0 18px 38px rgba(37, 128, 238, 0.22);
  color: #ffffff; margin-bottom: 14px;
}
.st-hero.mode-1 {
  background:
    radial-gradient(circle at 16% 24%, #4f7df3 0%, rgba(79,125,243,0) 62%),
    radial-gradient(circle at 86% 26%, #59a8c9 0%, rgba(89,168,201,0) 58%),
    radial-gradient(circle at 74% 94%, #edd3c0 0%, rgba(237,211,192,0) 58%),
    linear-gradient(155deg, #4b79ea 0%, #6ea8c9 54%, #d6cabd 100%);
}
.st-hero.mode-2 {
  background:
    radial-gradient(circle at 18% 24%, #3ba696 0%, rgba(59,166,150,0) 62%),
    radial-gradient(circle at 86% 28%, #77b8a8 0%, rgba(119,184,168,0) 58%),
    radial-gradient(circle at 72% 94%, #f0cfb4 0%, rgba(240,207,180,0) 58%),
    linear-gradient(155deg, #329b8e 0%, #7eb8a8 52%, #e0c9b5 100%);
}
#haloCanvas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.st-hero-top {
  position: relative; z-index: 2;
  display: flex; align-items: center; justify-content: space-between;
}
.st-sprint-pill {
  display: inline-flex; align-items: center; gap: 7px;
  padding: 6px 12px; border-radius: 999px;
  background: rgba(255,255,255,0.18); backdrop-filter: blur(10px);
  border: 0.75px solid rgba(255,255,255,0.28);
  font-size: 12px; font-weight: 500; color: rgba(255,255,255,0.95);
}
.st-wdot { width: 5.5px; height: 5.5px; border-radius: 50%; background: #ffffff; }
.st-daily { font-size: 12px; font-weight: 500; color: rgba(255,255,255,0.86); }
.st-clock-center {
  position: relative; z-index: 2; text-align: center;
  margin: 6px 0 4px;
}
.st-clock {
  font-size: 56px; font-weight: 300; letter-spacing: -0.03em; line-height: 1;
  text-shadow: 0 6px 22px rgba(15, 36, 68, 0.18);
}
.st-clock-sub {
  font-size: 13px; font-weight: 400; color: rgba(255,255,255,0.86); margin-top: 8px;
}
.st-ctrl-dock {
  position: relative; z-index: 2;
  padding: 13px 12px 12px; border-radius: 20px;
  background: rgba(255,255,255,0.16); backdrop-filter: blur(14px);
  border: 0.75px solid rgba(255,255,255,0.3);
}
.st-prog-line {
  height: 3px; border-radius: 999px; background: rgba(255,255,255,0.26);
  margin: 0 4px 11px; overflow: hidden;
}
.st-prog-line i {
  display: block; height: 100%; border-radius: 999px; background: rgba(255,255,255,0.9);
  transition: width 260ms ease;
}
.st-ctrl-row { display: flex; align-items: center; gap: 9px; }
.st-adj {
  width: 50px; height: 42px; border-radius: 999px;
  border: 0.75px solid rgba(255,255,255,0.28);
  background: rgba(255,255,255,0.16); color: rgba(255,255,255,0.95);
  font-size: 13px; font-weight: 600; flex-shrink: 0;
}
.st-start {
  flex: 1; height: 42px; border-radius: 999px; border: none;
  background: #ffffff; color: #12151c;
  font-size: 14px; font-weight: 700;
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  box-shadow: 0 6px 16px rgba(15, 23, 42, 0.16);
}
.st-bento {
  display: grid; grid-template-columns: 1fr 1fr; gap: 12px;
  margin-bottom: 14px; flex-shrink: 0;
}
.st-card {
  border-radius: 22px; padding: 14px 15px;
  border: 1px solid var(--app-line);
  box-shadow: var(--app-shadow);
  display: flex; flex-direction: column; justify-content: space-between;
  min-height: 134px;
}
.st-card-flow {
  background: linear-gradient(160deg, var(--app-surface) 38%, rgba(37,128,238,0.14) 100%);
}
.st-card-mix {
  background:
    radial-gradient(circle at 86% 86%, rgba(240,185,140,0.26), transparent 58%),
    radial-gradient(circle at 18% 20%, rgba(56,192,160,0.16), transparent 58%),
    var(--app-surface);
}
.st-c-head {
  display: flex; align-items: center; justify-content: space-between;
  font-size: 12.5px; font-weight: 600; color: var(--app-muted);
}
.st-mini-ico {
  font-style: normal; width: 24px; height: 24px; border-radius: 50%;
  background: var(--app-surface-2); color: var(--app-ink);
  display: inline-flex; align-items: center; justify-content: center; font-size: 12px;
}
#miniFlowCanvas { width: 100%; height: 34px; margin: 4px 0; }
.st-c-val { font-size: 19px; font-weight: 700; letter-spacing: -0.03em; line-height: 1.1; white-space: nowrap; }
.st-c-sub { font-size: 10.5px; color: var(--app-muted); margin-top: 3px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.st-eq-mini { display: flex; align-items: flex-end; gap: 2.5px; height: 15px; }
.st-eq-mini i { width: 3px; height: 8px; border-radius: 2px; background: var(--still-accent); }
.st-mix-body { display: flex; align-items: center; gap: 10px; margin-top: 12px; }
.st-mini-pad {
  position: relative; width: 36px; height: 36px; border-radius: 11px; flex-shrink: 0;
  background:
    radial-gradient(circle at 25% 25%, rgba(37,128,238,0.34), transparent 65%),
    radial-gradient(circle at 80% 30%, rgba(46,184,155,0.28), transparent 65%),
    radial-gradient(circle at 30% 80%, rgba(236,168,120,0.32), transparent 65%),
    var(--app-surface-2);
  border: 0.75px solid var(--app-line);
}
.st-mini-orb {
  position: absolute; left: 11px; top: 11px; width: 10px; height: 10px; border-radius: 50%;
  background: var(--still-accent); box-shadow: 0 0 0 3.5px rgba(255,255,255,0.88);
}
.st-mix-meta { min-width: 0; }
`,
        js: `
const haloC = document.getElementById('haloCanvas');
const hctx = haloC.getContext('2d');
const miniC = document.getElementById('miniFlowCanvas');
const mctx = miniC.getContext('2d');
const heroCard = document.getElementById('heroCard');
const clockVal = document.getElementById('clockVal');
const clockSub = document.getElementById('clockSub');
const sprintLbl = document.getElementById('sprintLbl');
const dailyLbl = document.getElementById('dailyLbl');
const heroProg = document.getElementById('heroProg');
const startBtn = document.getElementById('startBtn');
const startIco = document.getElementById('startIco');
const startTxt = document.getElementById('startTxt');
const eqBars = Array.from(document.querySelectorAll('#eqMini i'));
const miniOrb = document.getElementById('miniOrb');
const segBtns = Array.from(document.querySelectorAll('.st-seg-b'));
const dockTabs = Array.from(document.querySelectorAll('.still-tab'));

dockTabs.forEach((t) => {
  t.addEventListener('click', () => {
    dockTabs.forEach((el) => el.classList.toggle('active', el === t));
  });
});

const MODES = [
  { min: 25, sprint: 'Architecture · Sprint 04', daily: '48% daily', sub: 'Ready for deep flow' },
  { min: 35, sprint: 'Essay Study · Chapter 06', daily: '64% daily', sub: 'Calm comprehension' },
  { min: 15, sprint: 'Evening Breath · Reset', daily: '82% daily', sub: 'Soft nervous decompression' }
];
let modeIdx = 0;
let totalSec = 25 * 60;
let remaining = 25 * 60;
let running = false;
const pulseS = new FORMA.Spring(1, { stiffness: 120, damping: 16 });

function syncClock() {
  const mm = String(Math.floor(remaining / 60)).padStart(2, '0');
  const ss = String(Math.floor(remaining % 60)).padStart(2, '0');
  clockVal.textContent = mm + ':' + ss;
  heroProg.style.width = ((remaining / Math.max(60, totalSec)) * 100).toFixed(1) + '%';
}

segBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    modeIdx = Number(btn.dataset.mode);
    segBtns.forEach((b) => b.classList.toggle('active', b === btn));
    heroCard.className = 'st-hero' + (modeIdx > 0 ? ' mode-' + modeIdx : '');
    totalSec = MODES[modeIdx].min * 60;
    remaining = totalSec;
    running = false;
    sprintLbl.textContent = MODES[modeIdx].sprint;
    dailyLbl.textContent = MODES[modeIdx].daily;
    clockSub.textContent = MODES[modeIdx].sub;
    startIco.textContent = '▶';
    startTxt.textContent = 'Start Session';
    pulseS.impulse(1.8);
    syncClock();
  });
});

startBtn.addEventListener('click', () => {
  running = !running;
  startIco.textContent = running ? '❚❚' : '▶';
  startTxt.textContent = running ? 'Pause Flow' : 'Start Session';
  clockSub.textContent = running ? 'Deep immersion active' : MODES[modeIdx].sub;
  pulseS.set(running ? 1.04 : 1);
});

document.getElementById('minusBtn').addEventListener('click', () => {
  totalSec = Math.max(5 * 60, totalSec - 5 * 60);
  remaining = Math.min(remaining, totalSec);
  if (!running) remaining = totalSec;
  syncClock();
});
document.getElementById('plusBtn').addEventListener('click', () => {
  totalSec = Math.min(90 * 60, totalSec + 5 * 60);
  if (!running) remaining = totalSec;
  else remaining = Math.min(totalSec, remaining + 5 * 60);
  syncClock();
});

syncClock();

FORMA.createLoop(({ dt, elapsed }) => {
  const cadence = Number(FORMA.params.breath || 1);
  if (running) {
    remaining = Math.max(0, remaining - dt);
    syncClock();
  }
  const ps = pulseS.step(dt);
  const wave = Math.sin(elapsed * 1.15 * cadence);

  const r = haloC.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(r.width, 280), h = Math.max(r.height, 300);
  if (haloC.width !== Math.round(w * dpr) || haloC.height !== Math.round(h * dpr)) {
    haloC.width = Math.round(w * dpr); haloC.height = Math.round(h * dpr);
  }
  hctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  hctx.clearRect(0, 0, w, h);

  const cx = w / 2, cy = h * 0.43;
  const baseR = Math.min(w, h) * 0.295 * ps;

  for (let i = 0; i < 3; i++) {
    const rr = baseR * (0.94 + i * 0.16) + wave * (2.4 + i * 1.8);
    hctx.strokeStyle = 'rgba(255,255,255,' + (0.30 - i * 0.09).toFixed(3) + ')';
    hctx.lineWidth = i === 0 ? 1.6 : 1.05;
    hctx.beginPath();
    hctx.arc(cx, cy, rr, 0, Math.PI * 2);
    hctx.stroke();
  }

  const bloom = hctx.createRadialGradient(cx, cy, 12, cx, cy, baseR * 1.35);
  bloom.addColorStop(0, 'rgba(255,255,255,0.18)');
  bloom.addColorStop(0.6, 'rgba(255,255,255,0.05)');
  bloom.addColorStop(1, 'rgba(255,255,255,0)');
  hctx.fillStyle = bloom;
  hctx.beginPath();
  hctx.arc(cx, cy, baseR * 1.35, 0, Math.PI * 2);
  hctx.fill();

  const ringR = baseR * 0.94 + wave * 2.4;
  const frac = running ? (remaining / Math.max(60, totalSec)) : (0.50 + Math.sin(elapsed * 0.65) * 0.025);
  const startA = -Math.PI / 2;
  const endA = startA + Math.PI * 2 * frac;
  hctx.strokeStyle = 'rgba(255,255,255,0.94)';
  hctx.lineWidth = 2.4;
  hctx.lineCap = 'round';
  hctx.beginPath();
  hctx.arc(cx, cy, ringR, startA, endA);
  hctx.stroke();

  const bx = cx + Math.cos(endA) * ringR;
  const by = cy + Math.sin(endA) * ringR;
  hctx.fillStyle = 'rgba(255,255,255,0.36)';
  hctx.beginPath();
  hctx.arc(bx, by, 8.5, 0, Math.PI * 2);
  hctx.fill();
  hctx.fillStyle = '#ffffff';
  hctx.beginPath();
  hctx.arc(bx, by, 3.8, 0, Math.PI * 2);
  hctx.fill();

  const mr = miniC.getBoundingClientRect();
  const mw = Math.max(mr.width, 120), mh = Math.max(mr.height, 30);
  if (miniC.width !== Math.round(mw * dpr) || miniC.height !== Math.round(mh * dpr)) {
    miniC.width = Math.round(mw * dpr); miniC.height = Math.round(mh * dpr);
  }
  mctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  mctx.clearRect(0, 0, mw, mh);

  const acc = FORMA.params.accent || '#2580ee';
  const pts = [0.25, 0.36, 0.32, 0.56, 0.64, 0.78, 0.84 + Math.sin(elapsed * 1.6) * 0.05];
  const coords = pts.map((v, i) => ({ x: 4 + (i / (pts.length - 1)) * (mw - 10), y: mh - 4 - v * (mh - 10) }));
  const fg = mctx.createLinearGradient(0, 0, 0, mh);
  fg.addColorStop(0, acc + '38');
  fg.addColorStop(1, acc + '00');
  mctx.fillStyle = fg;
  mctx.beginPath();
  coords.forEach((c, i) => i === 0 ? mctx.moveTo(c.x, c.y) : mctx.lineTo(c.x, c.y));
  mctx.lineTo(coords[coords.length - 1].x, mh);
  mctx.lineTo(coords[0].x, mh);
  mctx.closePath();
  mctx.fill();

  mctx.strokeStyle = acc;
  mctx.lineWidth = 2.1;
  mctx.lineCap = 'round';
  mctx.lineJoin = 'round';
  mctx.beginPath();
  coords.forEach((c, i) => i === 0 ? mctx.moveTo(c.x, c.y) : mctx.lineTo(c.x, c.y));
  mctx.stroke();

  const last = coords[coords.length - 1];
  mctx.fillStyle = acc;
  mctx.beginPath();
  mctx.arc(last.x, last.y, 3.2, 0, Math.PI * 2);
  mctx.fill();

  eqBars.forEach((b, i) => {
    const bh = 5 + Math.abs(Math.sin(elapsed * (3.2 + i * 1.1) + i)) * 10;
    b.style.height = bh.toFixed(1) + 'px';
  });
  const ox = 11 + Math.sin(elapsed * 0.9) * 3.5;
  const oy = 11 + Math.cos(elapsed * 0.7) * 3.5;
  miniOrb.style.left = ox.toFixed(1) + 'px';
  miniOrb.style.top = oy.toFixed(1) + 'px';
});
`,
      },
      // 02 Flow Insights
      {
        index: '02',
        titleZh: '心流洞察',
        titleEn: 'Flow Insights',
        subtitleZh: '周度深度专注曲线、无干扰率竖条与高峰清醒度 Bento',
        subtitleEn: 'Weekly deep-focus spline chart, uninterrupted meter & clarity Bento grid',
        html: `
<div class="still-screen">
  ${buildIosStatusBar()}
  <header class="ins-head">
    <div class="ins-head-l">
      <button class="still-circle-btn tactile" aria-label="Back">
        <svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>
      </button>
      <div class="ins-title">Flow Insights</div>
    </div>
    <div class="ins-seg">
      <button class="ins-seg-b tactile active" data-p="0">Week</button>
      <button class="ins-seg-b tactile" data-p="1">Month</button>
    </div>
  </header>

  <div class="ins-chart-card">
    <div class="ins-ch-top">
      <div>
        <div class="ins-lbl">Total Deep Focus</div>
        <div class="ins-hrs tabular" id="totalHrs">18.4 hrs</div>
      </div>
      <div class="ins-delta mono" id="totalDelta">+24%</div>
    </div>
    <canvas id="insCanvas"></canvas>
    <div class="ins-days" id="insDays">
      <span>Mon</span><span>Tue</span><span>Wed</span><b id="dayFocus">Thu · 3.8h</b><span>Fri</span><span>Sat</span><span>Sun</span>
    </div>
  </div>

  <div class="ins-bento">
    <div class="ins-tall">
      <div class="ins-lbl">Uninterrupted Ratio</div>
      <div class="ins-ratio-mid">
        <div class="ins-pct tabular" id="ratioVal">86%</div>
        <div class="ins-meter"><i id="meterFill" style="height:82%"></i></div>
      </div>
      <div class="ins-foot">
        <div class="ins-f-t">Deep Immersion</div>
        <div class="ins-f-s">Zero phone pickups during active blocks</div>
      </div>
    </div>
    <div class="ins-col-r">
      <div class="ins-mini ins-peach">
        <div class="ins-lbl">Peak Clarity</div>
        <div class="ins-m-val tabular" id="peakVal">09:30</div>
        <div class="ins-f-s">Morning focus window</div>
      </div>
      <div class="ins-mini ins-blue">
        <div class="ins-lbl">Completed</div>
        <div class="ins-m-val tabular" id="blocksVal">24 blocks</div>
        <div class="ins-f-s">Avg 38m per session</div>
      </div>
    </div>
  </div>

  <div class="ins-session tactile" id="sessRow">
    <div class="ins-score tabular">94</div>
    <div class="ins-s-meta">
      <div class="ins-s-t">Architecture Sprint 04</div>
      <div class="ins-s-sub">45 min uninterrupted · Tap for flow ribbon</div>
    </div>
    <div class="ins-s-go">↗</div>
  </div>

  ${buildStillDock(1)}
</div>`,
        css: `
${STILL_THEME_CSS}
.ins-head {
  display: flex; align-items: center; justify-content: space-between;
  margin-top: 8px; margin-bottom: 16px; flex-shrink: 0;
}
.ins-head-l { display: flex; align-items: center; gap: 10px; }
.ins-title { font-size: 20px; font-weight: 700; letter-spacing: -0.025em; }
.ins-seg {
  display: inline-flex; padding: 3.5px; border-radius: 999px;
  background: var(--app-surface-2);
}
.ins-seg-b {
  border: none; border-radius: 999px; padding: 6px 13px;
  background: transparent; color: var(--app-muted);
  font-size: 12px; font-weight: 600;
}
.ins-seg-b.active {
  background: var(--app-surface); color: var(--app-ink);
  box-shadow: 0 3px 8px rgba(15,23,42,0.08);
}
.ins-chart-card {
  border-radius: 26px; padding: 18px 18px 14px;
  background:
    radial-gradient(circle at 86% 18%, rgba(37,128,238,0.18), transparent 56%),
    linear-gradient(180deg, rgba(222,238,255,0.66) 0%, var(--app-surface) 78%);
  border: 1px solid var(--app-line);
  box-shadow: var(--app-shadow);
  margin-bottom: 14px; flex-shrink: 0;
}
[data-theme="dark"] .ins-chart-card {
  background:
    radial-gradient(circle at 86% 18%, rgba(59,148,255,0.22), transparent 58%),
    linear-gradient(180deg, rgba(26,42,68,0.65) 0%, var(--app-surface) 78%);
}
.ins-ch-top { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 8px; }
.ins-lbl { font-size: 12px; font-weight: 600; color: var(--app-muted); }
.ins-hrs { font-size: 31px; font-weight: 700; letter-spacing: -0.035em; line-height: 1.1; margin-top: 3px; }
.ins-delta {
  padding: 5px 10px; border-radius: 999px; font-size: 12px; font-weight: 700;
  background: rgba(37,128,238,0.14); color: var(--still-accent);
}
#insCanvas { width: 100%; height: 96px; cursor: ew-resize; touch-action: none; }
.ins-days {
  display: flex; align-items: center; justify-content: space-between;
  font-size: 11px; color: var(--app-muted); margin-top: 4px;
}
.ins-days b { color: var(--app-ink); font-weight: 700; }
.ins-bento {
  flex: 0 0 auto; height: 224px;
  display: grid; grid-template-columns: 1.04fr 0.96fr; gap: 12px;
  margin-bottom: 14px;
}
.ins-tall {
  border-radius: 24px; padding: 16px;
  background:
    radial-gradient(circle at 18% 16%, rgba(46,184,114,0.28), transparent 64%),
    radial-gradient(circle at 82% 86%, rgba(46,184,114,0.12), transparent 58%),
    var(--app-surface);
  border: 1px solid var(--app-line);
  box-shadow: var(--app-shadow);
  display: flex; flex-direction: column; justify-content: space-between;
}
.ins-ratio-mid { display: flex; align-items: flex-end; justify-content: space-between; margin: 6px 0; }
.ins-pct { font-size: 34px; font-weight: 700; letter-spacing: -0.04em; line-height: 1; }
.ins-meter {
  width: 18px; height: 70px; border-radius: 999px; padding: 3px;
  background: rgba(46,184,114,0.16); display: flex; align-items: flex-end;
}
.ins-meter i {
  width: 100%; border-radius: 999px;
  background: linear-gradient(180deg, #34d399 0%, #10b981 100%);
  box-shadow: 0 3px 10px rgba(16,185,129,0.35);
  transition: height 360ms cubic-bezier(0.2, 0.9, 0.2, 1);
}
.ins-f-t { font-size: 14.5px; font-weight: 700; line-height: 1.2; }
.ins-f-s { font-size: 11.5px; color: var(--app-muted); line-height: 1.32; margin-top: 3px; }
.ins-col-r { display: flex; flex-direction: column; gap: 12px; }
.ins-mini {
  flex: 1; border-radius: 24px; padding: 14px 16px;
  border: 1px solid var(--app-line);
  box-shadow: var(--app-shadow);
  display: flex; flex-direction: column; justify-content: space-between;
}
.ins-peach {
  background:
    radial-gradient(circle at 86% 18%, rgba(242,175,116,0.32), transparent 62%),
    var(--app-surface);
}
.ins-blue {
  background:
    radial-gradient(circle at 85% 85%, rgba(37,128,238,0.18), transparent 64%),
    var(--app-surface);
}
.ins-m-val { font-size: 24px; font-weight: 700; letter-spacing: -0.03em; line-height: 1.1; }
.ins-session {
  display: flex; align-items: center; gap: 12px;
  padding: 13px 14px; border-radius: 22px;
  background:
    linear-gradient(90deg, rgba(37,128,238,0.13) 0%, var(--app-surface) 45%);
  border: 1px solid var(--app-line);
  box-shadow: var(--app-shadow);
  margin-bottom: 12px; flex-shrink: 0;
}
.ins-score {
  width: 40px; height: 40px; border-radius: 13px; flex-shrink: 0;
  background: rgba(37,128,238,0.14); color: var(--still-accent);
  display: flex; align-items: center; justify-content: center;
  font-size: 15px; font-weight: 700;
}
.ins-s-meta { flex: 1; min-width: 0; }
.ins-s-t { font-size: 14.5px; font-weight: 700; line-height: 1.2; }
.ins-s-sub { font-size: 11px; color: var(--app-muted); margin-top: 3px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ins-s-go {
  width: 32px; height: 32px; border-radius: 50%; flex-shrink: 0;
  background: var(--still-pill-bg); color: var(--still-pill-fg);
  display: flex; align-items: center; justify-content: center; font-size: 14px;
}
`,
        js: `
const canvas = document.getElementById('insCanvas');
const ctx = canvas.getContext('2d');
const totalHrs = document.getElementById('totalHrs');
const totalDelta = document.getElementById('totalDelta');
const ratioVal = document.getElementById('ratioVal');
const meterFill = document.getElementById('meterFill');
const peakVal = document.getElementById('peakVal');
const blocksVal = document.getElementById('blocksVal');
const dayFocus = document.getElementById('dayFocus');
const segBtns = Array.from(document.querySelectorAll('.ins-seg-b'));
const dockTabs = Array.from(document.querySelectorAll('.still-tab'));

dockTabs.forEach((t) => {
  t.addEventListener('click', () => {
    dockTabs.forEach((el) => el.classList.toggle('active', el === t));
  });
});

const DATA = [
  { hrs: '18.4 hrs', delta: '+24%', ratio: '86%', meter: '82%', peak: '09:30', blocks: '24 blocks', pts: [1.9, 2.6, 2.7, 3.8, 3.3, 2.9, 3.2], names: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'] },
  { hrs: '74.2 hrs', delta: '+31%', ratio: '91%', meter: '90%', peak: '09:15', blocks: '96 blocks', pts: [2.4, 3.1, 3.6, 4.2, 3.8, 4.0, 4.4], names: ['W1','W2','W3','W4','W5','W6','W7'] }
];
let period = 0;
let activeIdx = 3;
const idle = FORMA.createIdleController(stage, 3600);

segBtns.forEach((b) => {
  b.addEventListener('click', () => {
    idle.markInput();
    period = Number(b.dataset.p);
    segBtns.forEach((el) => el.classList.toggle('active', el === b));
    const d = DATA[period];
    totalHrs.textContent = d.hrs;
    totalDelta.textContent = d.delta;
    ratioVal.textContent = d.ratio;
    meterFill.style.height = d.meter;
    peakVal.textContent = d.peak;
    blocksVal.textContent = d.blocks;
  });
});

canvas.addEventListener('pointerdown', (e) => {
  idle.markInput();
  const r = canvas.getBoundingClientRect();
  const nx = FORMA.clamp((e.clientX - r.left) / Math.max(r.width, 1), 0, 1);
  activeIdx = Math.round(nx * 6);
});

FORMA.createLoop(({ elapsed }) => {
  const d = DATA[period];
  const floatIdx = idle.idle ? (3 + Math.sin(elapsed * 0.42) * 0.42) : activeIdx;
  const hi = FORMA.clamp(Math.round(floatIdx), 0, 6);
  dayFocus.textContent = d.names[hi] + ' · ' + d.pts[hi].toFixed(1) + 'h';

  const r = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(r.width, 260), h = Math.max(r.height, 84);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const acc = FORMA.params.accent || '#2580ee';
  const minV = 1.35, maxV = 4.35;
  const coords = d.pts.map((v, i) => ({
    x: 8 + (i / (d.pts.length - 1)) * (w - 16),
    y: h - 12 - ((v + Math.sin(elapsed * 1.4 + i * 0.7) * 0.05 - minV) / (maxV - minV)) * (h - 24)
  }));

  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, acc + '2e');
  grad.addColorStop(1, acc + '00');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(coords[0].x, coords[0].y);
  for (let i = 0; i < coords.length - 1; i++) {
    const mx = (coords[i].x + coords[i + 1].x) / 2;
    const my = (coords[i].y + coords[i + 1].y) / 2;
    ctx.quadraticCurveTo(coords[i].x, coords[i].y, mx, my);
  }
  ctx.lineTo(coords[coords.length - 1].x, coords[coords.length - 1].y);
  ctx.lineTo(coords[coords.length - 1].x, h);
  ctx.lineTo(coords[0].x, h);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = acc;
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(coords[0].x, coords[0].y);
  for (let i = 0; i < coords.length - 1; i++) {
    const mx = (coords[i].x + coords[i + 1].x) / 2;
    const my = (coords[i].y + coords[i + 1].y) / 2;
    ctx.quadraticCurveTo(coords[i].x, coords[i].y, mx, my);
  }
  ctx.lineTo(coords[coords.length - 1].x, coords[coords.length - 1].y);
  ctx.stroke();

  const p = coords[hi];
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = acc;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(p.x, p.y, 5.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
});
`,
      },
      // 03 Session Review
      {
        index: '03',
        titleZh: '专注复盘',
        titleEn: 'Session Review',
        subtitleZh: '毛玻璃悬浮复盘卡与可擦洗多层心流丝带波形',
        subtitleEn: 'Frosted review sheet with scrubbable multi-strand luminous flow ribbon',
        html: `
<div class="still-screen rev-screen">
  <div class="rev-backdrop"></div>
  ${buildIosStatusBar()}
  <div class="rev-spacer"></div>

  <div class="rev-header-pill">
    <div class="rev-badge tabular">94</div>
    <div class="rev-h-meta">
      <div class="rev-h-t">Architecture Sprint 04</div>
      <div class="rev-h-sub">Today · 09:30 – 10:15</div>
    </div>
    <div class="rev-tag">Peak Flow</div>
  </div>

  <div class="rev-hero">
    <div class="rev-top">
      <div class="rev-score-wrap">
        <span class="rev-score tabular" id="revScore">94</span>
        <span class="rev-score-lbl" id="revMeta">flow index · 28m peak</span>
      </div>
      <button id="revReset" class="rev-close tactile" aria-label="Reset">×</button>
    </div>
    <div class="rev-desc" id="revDesc">Entered deep immersion in 6 min · Scrub ribbon to inspect</div>

    <div class="rev-canvas-wrap">
      <canvas id="ribbonCanvas"></canvas>
    </div>

    <div class="rev-axis mono">
      <span>00m</span><span>15m</span><span>30m</span><span>45m</span>
    </div>

    <div class="rev-stats">
      <div class="rev-stat">
        <small>Pickups</small>
        <b>0 times</b>
      </div>
      <div class="rev-stat">
        <small>Calm HR</small>
        <b id="revHr">58 bpm</b>
      </div>
      <div class="rev-stat">
        <small>Sound Mix</small>
        <b>Rain + Pine</b>
      </div>
    </div>
  </div>
</div>`,
        css: `
${STILL_THEME_CSS}
.rev-screen {
  padding: 0 14px 16px;
  justify-content: flex-start;
  gap: 10px;
}
.rev-backdrop {
  position: absolute; inset: 0; pointer-events: none;
  background:
    radial-gradient(ellipse 88% 36% at 62% 22%, rgba(92,168,255,0.28), transparent 64%),
    radial-gradient(ellipse 75% 28% at 24% 18%, rgba(182,216,250,0.24), transparent 62%),
    radial-gradient(ellipse 84% 20% at 70% 42%, rgba(246,194,152,0.40), transparent 62%),
    radial-gradient(ellipse 68% 22% at 20% 42%, rgba(132,216,192,0.28), transparent 62%),
    var(--app-bg);
}
.rev-spacer { flex: 1; min-height: 268px; position: relative; z-index: 1; }
.rev-header-pill {
  position: relative; z-index: 2;
  display: flex; align-items: center; gap: 12px;
  padding: 14px 16px; border-radius: 24px;
  background: rgba(255,255,255,0.92); backdrop-filter: blur(20px);
  border: 1px solid rgba(255,255,255,0.85);
  box-shadow: 0 10px 28px rgba(15,23,42,0.07);
  flex-shrink: 0;
}
[data-theme="dark"] .rev-header-pill {
  background: rgba(24,30,42,0.88);
  border-color: rgba(255,255,255,0.1);
}
.rev-badge {
  width: 42px; height: 42px; border-radius: 50%; flex-shrink: 0;
  background: rgba(37,128,238,0.14); color: var(--still-accent);
  display: flex; align-items: center; justify-content: center;
  font-size: 15px; font-weight: 700;
}
.rev-h-meta { flex: 1; min-width: 0; }
.rev-h-t { font-size: 15px; font-weight: 700; line-height: 1.2; }
.rev-h-sub { font-size: 12px; color: var(--app-muted); margin-top: 3px; }
.rev-tag {
  padding: 6px 12px; border-radius: 999px; font-size: 12px; font-weight: 700;
  background: rgba(37,128,238,0.12); color: var(--still-accent); flex-shrink: 0;
}
.rev-hero {
  position: relative; z-index: 2; flex: 0 0 auto; height: 398px;
  border-radius: 30px; padding: 20px 18px 16px;
  display: flex; flex-direction: column;
  background:
    radial-gradient(circle at 18% 12%, #227de8 0%, rgba(34,125,232,0) 60%),
    radial-gradient(circle at 86% 24%, #35b49f 0%, rgba(53,180,159,0) 56%),
    radial-gradient(circle at 26% 90%, #e0c19d 0%, rgba(224,193,157,0) 58%),
    linear-gradient(165deg, #257ee6 0%, #4ba7b2 55%, #8bb0a6 100%);
  box-shadow: 0 20px 44px rgba(24, 65, 118, 0.24);
  color: #ffffff;
}
.rev-top { display: flex; align-items: flex-start; justify-content: space-between; }
.rev-score-wrap { display: flex; align-items: baseline; gap: 10px; }
.rev-score { font-size: 48px; font-weight: 400; letter-spacing: -0.04em; line-height: 0.94; }
.rev-score-lbl { font-size: 13px; color: rgba(255,255,255,0.84); font-weight: 500; }
.rev-close {
  width: 34px; height: 34px; border-radius: 50%;
  border: 0.75px solid rgba(255,255,255,0.3);
  background: rgba(255,255,255,0.18); color: #ffffff;
  font-size: 18px; line-height: 1; display: inline-flex; align-items: center; justify-content: center;
}
.rev-desc {
  font-size: 13.5px; line-height: 1.42; color: rgba(255,255,255,0.86);
  margin-top: 10px; max-width: 94%;
}
.rev-canvas-wrap {
  flex: 1; min-height: 158px; margin: 12px -4px 6px;
  position: relative;
}
#ribbonCanvas { width: 100%; height: 100%; cursor: ew-resize; touch-action: none; }
.rev-axis {
  display: flex; justify-content: space-between;
  font-size: 11px; color: rgba(255,255,255,0.72);
  margin-bottom: 12px; padding: 0 2px;
}
.rev-stats {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; flex-shrink: 0;
}
.rev-stat {
  padding: 11px 10px; border-radius: 17px;
  background: rgba(255,255,255,0.17); backdrop-filter: blur(12px);
  border: 0.75px solid rgba(255,255,255,0.24);
}
.rev-stat small { display: block; font-size: 10.5px; color: rgba(255,255,255,0.76); }
.rev-stat b { display: block; font-size: 13.5px; font-weight: 700; margin-top: 3px; color: #ffffff; }
`,
        js: `
const canvas = document.getElementById('ribbonCanvas');
const ctx = canvas.getContext('2d');
const revScore = document.getElementById('revScore');
const revMeta = document.getElementById('revMeta');
const revHr = document.getElementById('revHr');
const revReset = document.getElementById('revReset');

const idle = FORMA.createIdleController(stage, 3600);
const scrubS = new FORMA.Spring(0.622, { stiffness: 180, damping: 22 });
let down = false;

function sampleFlow(t) {
  return (
    0.26 +
    0.28 * Math.exp(-Math.pow((t - 0.28) / 0.26, 2)) +
    0.34 * Math.exp(-Math.pow((t - 0.66) / 0.28, 2)) +
    0.04 * Math.sin(t * Math.PI * 3.1)
  );
}

function setFrom(e) {
  const r = canvas.getBoundingClientRect();
  scrubS.set(FORMA.clamp((e.clientX - r.left) / Math.max(r.width, 1), 0.04, 0.96));
}
canvas.addEventListener('pointerdown', (e) => { down = true; canvas.setPointerCapture(e.pointerId); idle.markInput(); setFrom(e); });
canvas.addEventListener('pointermove', (e) => { if (down) setFrom(e); });
canvas.addEventListener('pointerup', () => { down = false; });
revReset.addEventListener('click', () => { idle.markInput(); scrubS.set(0.622); });

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle) {
    scrubS.set(0.622 + Math.sin(elapsed * 0.52) * 0.018);
  }
  const sc = FORMA.clamp(scrubS.step(dt), 0.04, 0.96);
  const fVal = sampleFlow(sc);
  const idx = Math.round(FORMA.clamp(68.2 + fVal * 40.5, 70, 98));
  const mins = Math.round(sc * 45);
  revScore.textContent = String(idx);
  revMeta.textContent = 'flow index · ' + mins + (Math.abs(mins - 28) <= 2 ? 'm peak' : 'm mark');
  revHr.textContent = String(Math.round(64 - fVal * 9.5)) + ' bpm';

  const r = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(r.width, 280), h = Math.max(r.height, 148);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const steps = 72;
  const ag = ctx.createLinearGradient(0, h * 0.14, 0, h);
  ag.addColorStop(0, 'rgba(255,255,255,0.24)');
  ag.addColorStop(1, 'rgba(255,255,255,0.0)');
  ctx.fillStyle = ag;
  ctx.beginPath();
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const y = h - 18 - sampleFlow(t) * (h - 36) + Math.sin(t * 7 + elapsed * 1.4) * 2.2;
    const x = 8 + t * (w - 16);
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.lineTo(w - 8, h);
  ctx.lineTo(8, h);
  ctx.closePath();
  ctx.fill();

  for (let s = 0; s < 6; s++) {
    ctx.strokeStyle = 'rgba(255,255,255,' + (s === 0 ? 0.94 : 0.36 - s * 0.052).toFixed(3) + ')';
    ctx.lineWidth = s === 0 ? 2.1 : 1.05;
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const spread = (s - 2.5) * (3.2 + 4.2 * Math.sin(t * Math.PI));
      const ripple = Math.sin(t * 8.5 + elapsed * (1.25 + s * 0.2) + s * 0.85) * (2.0 + s * 0.45);
      const y = h - 18 - sampleFlow(t) * (h - 36) + spread + ripple;
      const x = 8 + t * (w - 16);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  const px = 8 + sc * (w - 16);
  const py = h - 18 - fVal * (h - 36) + Math.sin(sc * 7 + elapsed * 1.4) * 2.2;
  ctx.save();
  ctx.setLineDash([3, 4]);
  ctx.strokeStyle = 'rgba(255,255,255,0.48)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(px, py + 8);
  ctx.lineTo(px, h - 4);
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = 'rgba(255,255,255,0.32)';
  ctx.beginPath(); ctx.arc(px, py, 10.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(px, py, 4.4, 0, Math.PI * 2); ctx.fill();
});
`,
      },
      // 04 Spatial Sound
      {
        index: '04',
        titleZh: '空间声景',
        titleEn: 'Spatial Sound',
        subtitleZh: '拖拽二维声景球混合四象限环境音与精选预设',
        subtitleEn: 'Draggable 2D spatial orb blending 4 environments & curated presets',
        html: `
<div class="still-screen">
  ${buildIosStatusBar()}
  <header class="sp-head">
    <div class="sp-head-l">
      <button class="still-circle-btn tactile" aria-label="Back">
        <svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>
      </button>
      <div>
        <div class="sp-title">Spatial Sound</div>
        <div class="sp-sub">Drag orb to blend 4 environments</div>
      </div>
    </div>
    <button id="timerPill" class="sp-timer mono tactile">25m</button>
  </header>

  <div class="sp-pad" id="spPad">
    <canvas id="spCanvas"></canvas>
    <span class="sp-corner tl">Rain</span>
    <span class="sp-corner tr">Pine Wind</span>
    <span class="sp-corner bl">Hearth</span>
    <span class="sp-corner br">Brown Noise</span>
  </div>

  <div class="sp-readout">
    <div class="sp-tile"><b class="tabular" id="pct0">42%</b><span>Rain</span></div>
    <div class="sp-tile"><b class="tabular" id="pct1">26%</b><span>Pine</span></div>
    <div class="sp-tile"><b class="tabular" id="pct2">20%</b><span>Hearth</span></div>
    <div class="sp-tile"><b class="tabular" id="pct3">12%</b><span>Brown</span></div>
  </div>

  <div class="sp-curated-lbl">Curated Blends</div>
  <div class="sp-presets">
    <button class="sp-pre tactile active" data-x="0.38" data-y="0.32">Deep Code</button>
    <button class="sp-pre tactile" data-x="0.70" data-y="0.28">Nordic Air</button>
    <button class="sp-pre tactile" data-x="0.32" data-y="0.72">Warm Study</button>
  </div>

  <div class="sp-player">
    <div class="sp-pl-l"><i class="st-bdot" id="plDot"></i><span id="plTxt">Spatial Mix · Playing</span></div>
    <button id="plBtn" class="sp-pl-btn tactile" aria-label="Toggle playback">
      <svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor"><rect x="3.5" y="3" width="2.8" height="10" rx="1"/><rect x="9.7" y="3" width="2.8" height="10" rx="1"/></svg>
    </button>
  </div>

  ${buildStillDock(3)}
</div>`,
        css: `
${STILL_THEME_CSS}
.sp-head {
  display: flex; align-items: center; justify-content: space-between;
  margin-top: 8px; margin-bottom: 14px; flex-shrink: 0;
}
.sp-head-l { display: flex; align-items: center; gap: 10px; }
.sp-title { font-size: 19px; font-weight: 700; letter-spacing: -0.025em; line-height: 1.1; }
.sp-sub { font-size: 11.5px; color: var(--app-muted); margin-top: 3px; }
.sp-timer {
  padding: 6px 12px; border-radius: 999px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  box-shadow: 0 3px 10px rgba(15,23,42,0.06);
  color: var(--app-ink); font-size: 12px; font-weight: 700;
}
.sp-pad {
  position: relative; flex: 0 0 auto; height: 332px;
  border-radius: 28px; overflow: hidden;
  border: 1px solid var(--app-line);
  box-shadow: var(--app-shadow);
  background:
    radial-gradient(circle at 16% 16%, rgba(56,144,248,0.34), transparent 56%),
    radial-gradient(circle at 86% 16%, rgba(56,196,154,0.30), transparent 56%),
    radial-gradient(circle at 16% 86%, rgba(242,174,120,0.32), transparent 56%),
    radial-gradient(circle at 86% 86%, rgba(188,180,174,0.26), transparent 56%),
    var(--app-surface);
  margin-bottom: 14px; touch-action: none; cursor: grab;
}
#spCanvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.sp-corner {
  position: absolute; z-index: 2; pointer-events: none;
  padding: 6px 12px; border-radius: 999px;
  background: rgba(255,255,255,0.86); backdrop-filter: blur(10px);
  border: 0.75px solid rgba(255,255,255,0.75);
  box-shadow: 0 2px 8px rgba(15,23,42,0.05);
  font-size: 12px; font-weight: 600; color: #1b2230;
}
[data-theme="dark"] .sp-corner {
  background: rgba(20,25,35,0.78); border-color: rgba(255,255,255,0.12); color: #eef3fb;
}
.sp-corner.tl { top: 14px; left: 14px; }
.sp-corner.tr { top: 14px; right: 14px; }
.sp-corner.bl { bottom: 14px; left: 14px; }
.sp-corner.br { bottom: 14px; right: 14px; }
.sp-readout {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 9px;
  margin-bottom: 14px; flex-shrink: 0;
}
.sp-tile {
  padding: 12px 6px; border-radius: 18px; text-align: center;
  background: var(--app-surface); border: 1px solid var(--app-line);
  box-shadow: var(--app-shadow);
}
.sp-tile b { display: block; font-size: 16px; font-weight: 700; line-height: 1.1; }
.sp-tile span { display: block; font-size: 11px; color: var(--app-muted); margin-top: 3px; }
.sp-curated-lbl { font-size: 12px; font-weight: 600; color: var(--app-muted); margin-bottom: 8px; flex-shrink: 0; }
.sp-presets {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 9px;
  margin-bottom: 12px; flex-shrink: 0;
}
.sp-pre {
  padding: 12px 6px; border-radius: 16px;
  border: 1px solid var(--app-line); background: var(--app-surface);
  color: var(--app-ink); font-size: 12.5px; font-weight: 600;
  box-shadow: 0 3px 10px rgba(15,23,42,0.05);
}
.sp-pre.active {
  background: var(--still-pill-bg); color: var(--still-pill-fg); border-color: transparent;
}
.sp-player {
  display: flex; align-items: center; justify-content: space-between;
  padding: 10px 12px 10px 16px; border-radius: 20px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  box-shadow: var(--app-shadow);
  margin-bottom: 14px; flex-shrink: 0;
}
.sp-pl-l { display: flex; align-items: center; gap: 9px; font-size: 13px; font-weight: 600; }
.st-bdot {
  width: 7px; height: 7px; border-radius: 50%; background: var(--still-accent);
  box-shadow: 0 0 7px var(--still-accent); flex-shrink: 0;
}
.sp-pl-btn {
  width: 34px; height: 34px; border-radius: 50%; border: none;
  background: var(--still-pill-bg); color: var(--still-pill-fg);
  font-size: 12px; font-weight: 800; display: inline-flex; align-items: center; justify-content: center;
}
`,
        js: `
const pad = document.getElementById('spPad');
const canvas = document.getElementById('spCanvas');
const ctx = canvas.getContext('2d');
const pcts = [0, 1, 2, 3].map((i) => document.getElementById('pct' + i));
const presets = Array.from(document.querySelectorAll('.sp-pre'));
const plBtn = document.getElementById('plBtn');
const plTxt = document.getElementById('plTxt');
const plDot = document.getElementById('plDot');
const timerPill = document.getElementById('timerPill');
const dockTabs = Array.from(document.querySelectorAll('.still-tab'));

dockTabs.forEach((t) => {
  t.addEventListener('click', () => {
    dockTabs.forEach((el) => el.classList.toggle('active', el === t));
  });
});

const oxS = new FORMA.Spring(0.38, { stiffness: 210, damping: 22 });
const oyS = new FORMA.Spring(0.32, { stiffness: 210, damping: 22 });
const idle = FORMA.createIdleController(stage, 3800);
let playing = true;
let down = false;
const TIMERS = ['15m', '25m', '45m', '60m'];
let tIdx = 1;
const PAUSE_SVG = '<svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor"><rect x="3.5" y="3" width="2.8" height="10" rx="1"/><rect x="9.7" y="3" width="2.8" height="10" rx="1"/></svg>';
const PLAY_SVG = '<svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor"><path d="M4.5 3.2L12.8 8 4.5 12.8z"/></svg>';

timerPill.addEventListener('click', () => {
  tIdx = (tIdx + 1) % TIMERS.length;
  timerPill.textContent = TIMERS[tIdx];
});

plBtn.addEventListener('click', () => {
  playing = !playing;
  plBtn.innerHTML = playing ? PAUSE_SVG : PLAY_SVG;
  plTxt.textContent = playing ? 'Spatial Mix · Playing' : 'Spatial Mix · Paused';
  plDot.style.opacity = playing ? '1' : '0.28';
});

presets.forEach((btn) => {
  btn.addEventListener('click', () => {
    idle.markInput();
    presets.forEach((b) => b.classList.toggle('active', b === btn));
    oxS.set(Number(btn.dataset.x));
    oyS.set(Number(btn.dataset.y));
  });
});

function setOrb(e) {
  const r = pad.getBoundingClientRect();
  oxS.set(FORMA.clamp((e.clientX - r.left) / Math.max(r.width, 1), 0.1, 0.9));
  oyS.set(FORMA.clamp((e.clientY - r.top) / Math.max(r.height, 1), 0.1, 0.9));
}
pad.addEventListener('pointerdown', (e) => { down = true; pad.setPointerCapture(e.pointerId); idle.markInput(); setOrb(e); });
pad.addEventListener('pointermove', (e) => { if (down) setOrb(e); });
pad.addEventListener('pointerup', () => { down = false; });

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle && playing) {
    oxS.set(0.38 + Math.sin(elapsed * 0.55) * 0.032);
    oyS.set(0.32 + Math.cos(elapsed * 0.42) * 0.028);
  }
  const ox = FORMA.clamp(oxS.step(dt), 0.08, 0.92);
  const oy = FORMA.clamp(oyS.step(dt), 0.08, 0.92);

  const w0 = (1 - ox) * (1 - oy);
  const w1 = ox * (1 - oy);
  const w2 = (1 - ox) * oy;
  const w3 = ox * oy;
  const sum = w0 + w1 + w2 + w3 || 1;
  const vals = [w0, w1, w2, w3].map((v) => Math.round((v / sum) * 100));
  vals[3] = Math.max(0, 100 - vals[0] - vals[1] - vals[2]);
  vals.forEach((v, i) => { pcts[i].textContent = v + '%'; });

  const r = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(r.width, 280), h = Math.max(r.height, 280);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  ctx.strokeStyle = FORMA.theme === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(18,21,28,0.06)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(w / 2, 18); ctx.lineTo(w / 2, h - 18);
  ctx.moveTo(18, h / 2); ctx.lineTo(w - 18, h / 2);
  ctx.stroke();

  const px = ox * w, py = oy * h;
  const acc = FORMA.params.accent || '#2580ee';
  const breath = playing ? Math.sin(elapsed * 2.4) * 3.5 : 0;

  const aura = ctx.createRadialGradient(px, py, 10, px, py, 64 + breath);
  aura.addColorStop(0, acc + '38');
  aura.addColorStop(0.55, acc + '16');
  aura.addColorStop(1, acc + '00');
  ctx.fillStyle = aura;
  ctx.beginPath(); ctx.arc(px, py, 64 + breath, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = 'rgba(255,255,255,0.52)';
  ctx.shadowColor = 'rgba(37,128,238,0.22)';
  ctx.shadowBlur = 18;
  ctx.beginPath(); ctx.arc(px, py, 32 + breath * 0.45, 0, Math.PI * 2); ctx.fill();
  ctx.shadowBlur = 0;

  ctx.strokeStyle = 'rgba(255,255,255,0.86)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.beginPath(); ctx.arc(px, py, 17, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = acc;
  ctx.beginPath(); ctx.arc(px, py, 6.8, 0, Math.PI * 2); ctx.fill();
});
`,
      },
    ],
  },

  // =========================================================================
  // 6. VELA — MINIMALIST DARK AI COMPANION
  // =========================================================================
  {
    slug: 'app-vela-ai',
    section: 'app',
    titleZh: 'Vela · 极简暗黑随身助手',
    titleEn: 'Vela · Minimalist Dark AI Companion',
    summaryZh: '致敬徕卡单色菜单与纸质专著排版的暗黑极简 AI 随身助手四屏系统，包含微光地平线主页、歌词流声波语音、对话线程索引与单色硬件偏好。',
    summaryEn: 'A Leica-monochrome 4-screen dark AI companion suite featuring an atmospheric horizon home, lyric-flow bar-waveform voice mode, editorial thread archive, and monochrome model/voice preferences.',
    tags: ['4 屏套系', 'AI 交互', '暗黑质感'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    accentColor: '#e4e6eb',
    params: [
      { key: 'accent', labelZh: '银辉微光色', labelEn: 'Silver Horizon', type: 'color', defaultValue: '#e4e6eb' },
      { key: 'energy', labelZh: '声波活跃度', labelEn: 'Voice Cadence', type: 'range', defaultValue: 1, min: 0.5, max: 1.8, step: 0.1 },
    ],
    designNotes: {
      intentZh: '彻底摒弃浮夸霓虹装饰，以 #090A0C 哑光炭黑、#F4F5F7 象牙白正文与 1px 银辉地平线微光营造安静克制的夜间思考空间。',
      intentEn: 'Trades neon chrome for Leica-inspired #090A0C obsidian charcoal, #F4F5F7 ivory typography, and a quiet 1px silver horizon glow.',
      useCasesZh: ['极简 AI 语音对话助手 App', '夜间专注写作与思考客户端', '端侧隐私 AI 硬件伴侣应用'],
      useCasesEn: ['Minimalist dark AI companion apps', 'Night-first writing & reasoning clients', 'Local-first privacy AI assistants'],
      engineeringZh: ['高斯包络 42 轨实时声波柱 Canvas', '微光地平线呼吸光束与交互式思考深度滑块'],
      engineeringEn: ['Gaussian-enveloped 42-bar real-time voice cadence canvas', 'Breathing silver horizon beam & interactive thinking-depth slider'],
    },
    screens: [
      // 01 Home
      {
        index: '01',
        titleZh: '微光主页',
        titleEn: 'Home',
        subtitleZh: '暗黑静谧开场、微光地平线与快捷思考芯片',
        subtitleEn: 'Quiet dark editorial home with luminous silver horizon & quick prompt chips',
        html: `
<div class="vela-screen v-home">
  ${buildIosStatusBar()}
  <header class="vh-top">
    <div class="vh-brand">Vela</div>
    <div class="vh-avatar">L</div>
  </header>

  <div class="vh-center">
    <div class="vh-title" id="vhTitle">What's on your mind?</div>
    <div class="vh-sub" id="vhSub">A quiet space to think, write, and continue your threads.</div>

    <div class="vh-horizon-wrap">
      <canvas id="horizonCanvas"></canvas>
    </div>

    <div class="vh-reply" id="vhReply"></div>

    <div class="vh-continue tactile" id="contRow">
      <span>Continue yesterday's architecture notes</span><i>›</i>
    </div>
    <div class="vh-chips">
      <button class="vh-chip tactile" data-q="Morning notes">Morning notes</button>
      <button class="vh-chip tactile" data-q="Tighten headline">Tighten headline</button>
      <button class="vh-chip tactile" data-q="3-min brief">3-min brief</button>
    </div>
  </div>

  <div class="vh-composer">
    <span class="vh-ph" id="vhPh">Ask Vela...</span>
    <div class="vh-comp-r">
      <span class="vh-mic" aria-hidden="true">
        <svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>
      </span>
      <button id="sendBtn" class="vh-send tactile" aria-label="Send">↑</button>
    </div>
  </div>

  ${buildVelaDock(0)}
</div>`,
        css: `
${VELA_THEME_CSS}
.v-home { padding-bottom: 14px; }
.vh-top {
  display: flex; align-items: center; justify-content: space-between;
  flex-shrink: 0; margin-top: 10px; margin-bottom: 16px;
}
.vh-brand { font-size: 19px; font-weight: 700; letter-spacing: -0.02em; }
.vh-avatar {
  width: 34px; height: 34px; border-radius: 50%;
  background: var(--app-surface); border: 1px solid var(--app-line);
  color: var(--app-muted); font-size: 13px; font-weight: 600;
  display: flex; align-items: center; justify-content: center;
}
.vh-center {
  flex: 1; display: flex; flex-direction: column; justify-content: center;
  padding-bottom: 14px; min-height: 0;
}
.vh-title {
  font-size: 31px; font-weight: 400; letter-spacing: -0.03em; line-height: 1.18;
  color: var(--app-ink); position: relative; z-index: 2;
}
.vh-sub {
  font-size: 14.5px; line-height: 1.48; color: var(--app-muted);
  margin-top: 10px; max-width: 84%; position: relative; z-index: 2;
}
.vh-horizon-wrap {
  position: relative; height: 196px; margin: -24px -22px -28px;
  pointer-events: none; z-index: 1;
}
#horizonCanvas { width: 100%; height: 100%; display: block; }
.vh-reply {
  font-size: 13.5px; line-height: 1.5; color: var(--app-ink); opacity: 0.88;
  min-height: 0; margin-bottom: 0; transition: margin 200ms ease;
}
.vh-reply.show { margin-bottom: 16px; }
.vh-continue {
  display: inline-flex; align-items: center; gap: 6px;
  font-size: 13.5px; font-weight: 500; color: var(--app-ink); opacity: 0.8;
  margin-bottom: 14px;
}
.vh-continue i { font-style: normal; color: var(--app-muted); font-size: 16px; }
.vh-chips { display: flex; gap: 8px; flex-wrap: nowrap; }
.vh-chip {
  padding: 8.5px 12.5px; border-radius: 999px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  color: var(--app-muted); font-size: 12px; font-weight: 500; white-space: nowrap;
}
.vh-chip.active, .vh-chip:hover { color: var(--app-ink); border-color: rgba(255,255,255,0.24); }
.vh-composer {
  height: 52px; border-radius: 999px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  padding: 0 7px 0 18px; margin-bottom: 14px;
  display: flex; align-items: center; justify-content: space-between;
  flex-shrink: 0;
}
.vh-ph { font-size: 14px; color: var(--app-subtle); }
.vh-comp-r { display: flex; align-items: center; gap: 12px; }
.vh-mic svg { width: 17px; height: 17px; stroke: var(--app-muted); fill: none; stroke-width: 1.8; stroke-linecap: round; }
.vh-send {
  width: 38px; height: 38px; border-radius: 50%; border: none;
  background: var(--vela-inv-bg); color: var(--vela-inv-fg);
  font-size: 17px; font-weight: 700;
  display: inline-flex; align-items: center; justify-content: center;
}
`,
        js: `
const canvas = document.getElementById('horizonCanvas');
const ctx = canvas.getContext('2d');
const vhReply = document.getElementById('vhReply');
const vhPh = document.getElementById('vhPh');
const chips = Array.from(document.querySelectorAll('.vh-chip'));
const dockTabs = Array.from(document.querySelectorAll('.vela-tab'));

dockTabs.forEach((t) => {
  t.addEventListener('click', () => {
    dockTabs.forEach((el) => el.classList.toggle('active', el === t));
  });
});

const NOTES = {
  'Morning notes': 'Captured 3 priorities: finalize 48px mobile canvas rhythm, review Q4 Day-7 retention lift, and lock ivory contrast tokens.',
  'Tighten headline': 'Option A: “Quiet intelligence, held in your palm.” — Option B: “Think clearly, without the noise.”',
  '3-min brief': 'Retention +18% after two-step onboarding · Voice latency 1.2s · Local encryption active.'
};

let targetText = '';
let streamIdx = 0;
let acc = 0;
const glowS = new FORMA.Spring(1, { stiffness: 120, damping: 18 });

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    chips.forEach((c) => c.classList.toggle('active', c === chip));
    const q = chip.dataset.q;
    targetText = NOTES[q] || '';
    streamIdx = 0;
    vhReply.textContent = '';
    vhReply.classList.add('show');
    vhPh.textContent = q + '...';
    glowS.impulse(2.4);
  });
});

document.getElementById('contRow').addEventListener('click', () => {
  targetText = 'Architecture Notes · Locked 4-screen mobile canvas spacing at 48px and tuned matte charcoal contrast.';
  streamIdx = 0;
  vhReply.textContent = '';
  vhReply.classList.add('show');
  glowS.impulse(2.0);
});

document.getElementById('sendBtn').addEventListener('click', () => {
  targetText = '';
  streamIdx = 0;
  vhReply.textContent = '';
  vhReply.classList.remove('show');
  vhPh.textContent = 'Ask Vela...';
  chips.forEach((c) => c.classList.remove('active'));
  glowS.impulse(1.8);
});

FORMA.createLoop(({ dt, elapsed }) => {
  if (streamIdx < targetText.length) {
    acc += dt * 58;
    const step = Math.floor(acc);
    if (step > 0) {
      acc -= step;
      streamIdx = Math.min(targetText.length, streamIdx + step);
      vhReply.textContent = targetText.slice(0, streamIdx);
    }
  }

  const gMul = glowS.step(dt);
  const r = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(r.width, 320), h = Math.max(r.height, 140);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const midY = h * 0.52;
  const breath = 0.80 + Math.sin(elapsed * 1.1) * 0.16;
  const dark = FORMA.theme !== 'light';
  const col = dark ? '228,234,244' : '25,28,34';

  ctx.save();
  ctx.translate(w * 0.5, midY);
  ctx.scale(1, 0.48);
  const rad = ctx.createRadialGradient(0, 0, 2, 0, 0, w * 0.56);
  rad.addColorStop(0, 'rgba(' + col + ',' + (0.26 * breath * gMul).toFixed(3) + ')');
  rad.addColorStop(0.38, 'rgba(' + col + ',' + (0.105 * breath).toFixed(3) + ')');
  rad.addColorStop(0.74, 'rgba(' + col + ',' + (0.025 * breath).toFixed(3) + ')');
  rad.addColorStop(1, 'rgba(' + col + ',0)');
  ctx.fillStyle = rad;
  ctx.beginPath();
  ctx.arc(0, 0, w * 0.56, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const lg = ctx.createLinearGradient(0, midY, w, midY);
  lg.addColorStop(0, 'rgba(' + col + ',0.02)');
  lg.addColorStop(0.22, 'rgba(' + col + ',' + (0.20 * breath).toFixed(3) + ')');
  lg.addColorStop(0.5, 'rgba(' + col + ',' + (0.68 * breath).toFixed(3) + ')');
  lg.addColorStop(0.78, 'rgba(' + col + ',' + (0.20 * breath).toFixed(3) + ')');
  lg.addColorStop(1, 'rgba(' + col + ',0.02)');
  ctx.strokeStyle = lg;
  ctx.lineWidth = 1.05;
  ctx.beginPath();
  ctx.moveTo(0, midY);
  ctx.lineTo(w, midY);
  ctx.stroke();
});
`,
      },
      // 02 Voice
      {
        index: '02',
        titleZh: '声波语音',
        titleEn: 'Voice',
        subtitleZh: '静谧歌词流实时转写、高斯竖条声波与一键打断',
        subtitleEn: 'Editorial lyric transcript, Gaussian vertical bar waveform & interrupt control',
        html: `
<div class="vela-screen v-voice">
  <div class="vv-mist"></div>
  ${buildIosStatusBar()}
  <header class="vv-top">
    <span class="vv-ico">‹</span>
    <div class="vv-status"><i class="vv-dot" id="vvDot"></i><span id="vvTimer" class="tabular">Speaking · 00:42</span></div>
    <span class="vv-ico">◎</span>
  </header>

  <div class="vv-lyrics">
    <div class="vv-quote">“Compare Q4 retention across iOS and web onboarding.”</div>
    <div class="vv-active" id="vvActive">Mobile Day-7 retention climbed 18% after trimming onboarding down to two steps.</div>
    <div class="vv-follow" id="vvFollow">Would you like me to save a clean summary to your architecture thread?</div>
    <button id="saveEx" class="vv-save tactile">+ Save excerpt to Threads</button>
  </div>

  <div class="vv-wave-sec">
    <canvas id="voiceWave"></canvas>
    <div class="vv-meta">
      <span>Voice · Sol</span>
      <span id="cadenceLbl">Natural cadence</span>
    </div>
  </div>

  <div class="vv-ctrls">
    <button id="micBtn" class="vv-round tactile" aria-label="Mic">
      <svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>
    </button>
    <button id="intBtn" class="vv-pill tactile">Interrupt</button>
    <button id="endBtn" class="vv-round tactile" aria-label="Close">×</button>
  </div>
</div>`,
        css: `
${VELA_THEME_CSS}
.v-voice { justify-content: flex-start; padding-bottom: 24px; }
.vv-mist {
  position: absolute; inset: 0; pointer-events: none;
  background:
    radial-gradient(ellipse 92% 38% at 50% 15%, rgba(232,238,248,0.10), transparent 66%),
    radial-gradient(ellipse 70% 24% at 50% 62%, rgba(232,238,248,0.035), transparent 62%);
}
.vv-top {
  position: relative; z-index: 2;
  display: flex; align-items: center; justify-content: space-between;
  flex-shrink: 0; margin-top: 10px;
}
.vv-ico { color: var(--app-muted); font-size: 20px; width: 28px; text-align: center; }
.vv-status {
  display: inline-flex; align-items: center; gap: 8px;
  font-size: 13px; font-weight: 500; color: var(--app-muted);
}
.vv-dot {
  width: 6px; height: 6px; border-radius: 50%; background: var(--app-ink);
}
.vv-lyrics {
  position: relative; z-index: 2;
  flex: 1; display: flex; flex-direction: column; justify-content: center;
  gap: 20px; padding: 14px 2px;
}
.vv-quote { font-size: 17.5px; line-height: 1.42; color: #5b606c; }
.vv-active {
  font-size: 23px; font-weight: 500; line-height: 1.36;
  letter-spacing: -0.025em; color: var(--app-ink);
}
.vv-follow { font-size: 15.5px; line-height: 1.48; color: var(--app-muted); }
.vv-save {
  align-self: flex-start; border: none; background: transparent; padding: 4px 0;
  color: var(--app-muted); font-size: 12.5px; font-weight: 500;
}
.vv-save.saved { color: var(--app-ink); }
.vv-wave-sec { position: relative; z-index: 2; flex-shrink: 0; margin-bottom: 18px; }
#voiceWave { width: 100%; height: 82px; display: block; cursor: pointer; }
.vv-meta {
  display: flex; justify-content: space-between;
  font-size: 11.5px; color: var(--app-subtle); margin-top: 14px;
}
.vv-ctrls {
  position: relative; z-index: 2;
  display: flex; align-items: center; gap: 14px; flex-shrink: 0;
}
.vv-round {
  width: 52px; height: 52px; border-radius: 50%; flex-shrink: 0;
  background: var(--app-surface); border: 1px solid var(--app-line);
  color: var(--app-ink); font-size: 21px;
  display: inline-flex; align-items: center; justify-content: center;
}
.vv-round svg { width: 19px; height: 19px; stroke: currentColor; fill: none; stroke-width: 1.8; stroke-linecap: round; }
.vv-round.muted { opacity: 0.45; }
.vv-pill {
  flex: 1; height: 52px; border-radius: 999px; border: none;
  background: var(--vela-inv-bg); color: var(--vela-inv-fg);
  font-size: 15px; font-weight: 700; letter-spacing: -0.01em;
}
`,
        js: `
const canvas = document.getElementById('voiceWave');
const ctx = canvas.getContext('2d');
const vvTimer = document.getElementById('vvTimer');
const vvDot = document.getElementById('vvDot');
const intBtn = document.getElementById('intBtn');
const micBtn = document.getElementById('micBtn');
const saveEx = document.getElementById('saveEx');
const cadenceLbl = document.getElementById('cadenceLbl');

let speaking = true;
let sec = 42;
const ampS = new FORMA.Spring(1, { stiffness: 140, damping: 18 });

intBtn.addEventListener('click', () => {
  speaking = !speaking;
  intBtn.textContent = speaking ? 'Interrupt' : 'Resume';
  cadenceLbl.textContent = speaking ? 'Natural cadence' : 'Listening quietly';
  ampS.set(speaking ? 1 : 0.16);
});
micBtn.addEventListener('click', () => micBtn.classList.toggle('muted'));
saveEx.addEventListener('click', () => {
  const s = saveEx.classList.toggle('saved');
  saveEx.textContent = s ? '✓ Saved excerpt to Threads' : '+ Save excerpt to Threads';
});
canvas.addEventListener('click', () => { ampS.impulse(2.2); });

FORMA.createLoop(({ dt, elapsed }) => {
  if (speaking) sec += dt;
  const mm = String(Math.floor(sec / 60)).padStart(2, '0');
  const ss = String(Math.floor(sec % 60)).padStart(2, '0');
  vvTimer.textContent = (speaking ? 'Speaking · ' : 'Paused · ') + mm + ':' + ss;
  vvDot.style.opacity = speaking ? (0.45 + 0.55 * Math.abs(Math.sin(elapsed * 2.6))).toFixed(2) : '0.25';

  const amp = ampS.step(dt) * Number(FORMA.params.energy || 1);
  const r = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(r.width, 300), h = Math.max(r.height, 74);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const dark = FORMA.theme !== 'light';
  const baseRgb = dark ? '244,245,247' : '15,17,21';
  const bars = 43;
  const step = w / (bars - 1);
  const midY = h / 2;

  for (let i = 0; i < bars; i++) {
    const u = (i / (bars - 1)) * 2 - 1;
    const env = Math.exp(-u * u * 2.8);
    const speech =
      0.46 +
      0.34 * Math.sin(elapsed * 6.0 + i * 0.55) +
      0.22 * Math.cos(elapsed * 3.6 - i * 0.88);
    const bh = Math.max(3.5, env * Math.abs(speech) * h * 0.92 * amp);
    const x = i * step;
    ctx.fillStyle = 'rgba(' + baseRgb + ',' + (0.22 + env * 0.74).toFixed(3) + ')';
    ctx.beginPath();
    ctx.roundRect(x - 1.2, midY - bh / 2, 2.4, bh, 1.2);
    ctx.fill();
  }
});
`,
      },
      // 03 Threads
      {
        index: '03',
        titleZh: '对话线程',
        titleEn: 'Threads',
        subtitleZh: '纸质专著感单色对话列表、置顶索引与语音转录标识',
        subtitleEn: 'Monochrome editorial thread list with pinned & voice transcript filters',
        html: `
<div class="vela-screen v-threads">
  ${buildIosStatusBar()}
  <header class="vt-top">
    <div class="vt-top-l"><span class="vt-chev">‹</span><span class="vt-title">Threads</span></div>
    <span class="vt-plus">+</span>
  </header>

  <div class="vt-search">
    <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
    <span>Search threads, voice notes...</span>
  </div>

  <div class="vt-tabs" id="vtTabs">
    <button class="vt-tab tactile active" data-f="all">All</button>
    <button class="vt-tab tactile" data-f="pin">Pinned</button>
    <button class="vt-tab tactile" data-f="voice">Voice Notes</button>
  </div>

  <div class="vt-list" id="vtList">
    <div class="vt-sec">TODAY</div>
    <article class="vt-item tactile" data-pin="1" data-voice="0">
      <div class="vt-row-h"><b><i class="vt-dot"></i>Architecture Notes</b><time>09:30</time></div>
      <p>Locked 4-screen mobile canvas spacing at 48px and moved gallery trays to light matte contrast.</p>
      <small>14 messages · Updated 11m ago</small>
    </article>
    <article class="vt-item tactile" data-pin="1" data-voice="1">
      <div class="vt-row-h"><b><i class="vt-dot"></i>Q4 Retention Briefing</b><time>08:15</time></div>
      <p>Mobile Day-7 retention rose 18% after trimming onboarding down to two calm steps.</p>
      <small>Voice · 04:18 · Transcribed</small>
    </article>

    <div class="vt-sec">EARLIER THIS WEEK</div>
    <article class="vt-item tactile" data-pin="0" data-voice="0">
      <div class="vt-row-h"><b>Launch Positioning Draft</b><time>Dec 07</time></div>
      <p>Shortened homepage hero to five crisp words and removed redundant feature grids.</p>
      <small>8 messages</small>
    </article>
    <article class="vt-item tactile" data-pin="0" data-voice="1">
      <div class="vt-row-h"><b>Evening Walk Reflection</b><time>Dec 05</time></div>
      <p>Ideas for monochrome dark typography inspired by Leica camera menus and print monographs.</p>
      <small>Voice · 02:54 · Transcribed</small>
    </article>
    <article class="vt-item tactile" data-pin="0" data-voice="0">
      <div class="vt-row-h"><b>Typography &amp; Contrast Audit</b><time>Dec 03</time></div>
      <p>Standardized ivory #F4F5F7 primary text over #090A0C charcoal for effortless night reading.</p>
      <small>6 messages</small>
    </article>
  </div>

  ${buildVelaDock(2)}
</div>`,
        css: `
${VELA_THEME_CSS}
.vt-top {
  display: flex; align-items: center; justify-content: space-between;
  margin-top: 10px; margin-bottom: 16px; flex-shrink: 0;
}
.vt-top-l { display: flex; align-items: center; gap: 10px; }
.vt-chev { color: var(--app-muted); font-size: 20px; line-height: 1; }
.vt-title { font-size: 20px; font-weight: 700; letter-spacing: -0.025em; }
.vt-plus { color: var(--app-muted); font-size: 22px; font-weight: 400; line-height: 1; }
.vt-search {
  display: flex; align-items: center; gap: 10px;
  padding: 11px 14px; border-radius: 13px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  color: var(--app-subtle); font-size: 13.5px;
  margin-bottom: 16px; flex-shrink: 0;
}
.vt-search svg { width: 16px; height: 16px; stroke: currentColor; fill: none; stroke-width: 2; flex-shrink: 0; }
.vt-tabs {
  display: flex; gap: 20px; border-bottom: 1px solid var(--app-line);
  margin-bottom: 12px; flex-shrink: 0;
}
.vt-tab {
  position: relative; border: none; background: transparent;
  padding: 0 0 9px; color: var(--app-muted); font-size: 13.5px; font-weight: 600;
}
.vt-tab.active { color: var(--app-ink); }
.vt-tab.active::after {
  content: ""; position: absolute; left: 0; right: 0; bottom: -1px;
  height: 2px; background: var(--app-ink);
}
.vt-list {
  flex: 1; min-height: 0; overflow: hidden; display: flex; flex-direction: column;
  -webkit-mask-image: linear-gradient(180deg, #000 0%, #000 84%, transparent 100%);
  mask-image: linear-gradient(180deg, #000 0%, #000 84%, transparent 100%);
}
.vt-sec {
  font-size: 10.5px; font-weight: 700; letter-spacing: 0.12em;
  color: var(--app-subtle); margin: 10px 0 6px;
}
.vt-item {
  padding: 11px 0; border-bottom: 1px solid var(--app-line);
}
.vt-item.hidden { display: none; }
.vt-row-h {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
}
.vt-row-h b {
  display: inline-flex; align-items: center; gap: 7px;
  font-size: 15px; font-weight: 600; color: var(--app-ink);
}
.vt-dot {
  width: 5.5px; height: 5.5px; border-radius: 50%; background: var(--app-ink); display: inline-block;
}
.vt-row-h time { font-size: 11.5px; color: var(--app-subtle); flex-shrink: 0; }
.vt-item p {
  margin: 5px 0 6px; font-size: 12.5px; line-height: 1.44; color: #8c919e;
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
}
.vt-item small { display: block; font-size: 11px; color: var(--app-subtle); }
`,
        js: `
const tabs = Array.from(document.querySelectorAll('.vt-tab'));
const items = Array.from(document.querySelectorAll('.vt-item'));
const dots = Array.from(document.querySelectorAll('.vt-dot'));
const dockTabs = Array.from(document.querySelectorAll('.vela-tab'));

dockTabs.forEach((t) => {
  t.addEventListener('click', () => {
    dockTabs.forEach((el) => el.classList.toggle('active', el === t));
  });
});

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const f = tab.dataset.f;
    tabs.forEach((t) => t.classList.toggle('active', t === tab));
    items.forEach((it) => {
      const show = f === 'all' || (f === 'pin' && it.dataset.pin === '1') || (f === 'voice' && it.dataset.voice === '1');
      it.classList.toggle('hidden', !show);
    });
  });
});

FORMA.createLoop(({ elapsed }) => {
  dots.forEach((d, i) => {
    d.style.opacity = (0.45 + 0.55 * Math.abs(Math.sin(elapsed * 1.8 + i))).toFixed(2);
  });
});
`,
      },
      // 04 Preferences
      {
        index: '04',
        titleZh: '偏好设置',
        titleEn: 'Preferences',
        subtitleZh: '单色模型切换、思考深度滑块、音色试听与端侧隐私开关',
        subtitleEn: 'Monochrome model selector, thinking-depth slider, voice cadence & privacy toggles',
        html: `
<div class="vela-screen v-prefs">
  ${buildIosStatusBar()}
  <header class="vp-top">
    <div class="vp-top-l"><span class="vp-chev">‹</span><span class="vp-title">Preferences</span></div>
    <span class="vp-done">Done</span>
  </header>

  <div class="vp-body">
    <div class="vp-sec">MODEL</div>
    <div class="vp-card">
      <div class="vp-seg">
        <button class="vp-seg-b tactile active" data-m="0">Vela 4.2</button>
        <button class="vp-seg-b tactile" data-m="1">Fast</button>
        <button class="vp-seg-b tactile" data-m="2">Local</button>
      </div>
      <div class="vp-depth-head">
        <span>Thinking depth</span>
        <small id="depthLbl" class="tabular">Balanced · 1.2s</small>
      </div>
      <div id="depthTrack" class="vp-slider tactile">
        <div id="depthFill" class="vp-s-fill"></div>
        <div id="depthThumb" class="vp-s-thumb"></div>
      </div>
      <div class="vp-axis"><span>Brief</span><span>Balanced</span><span>Thorough</span></div>
    </div>

    <div class="vp-sec">VOICE</div>
    <div class="vp-card vp-list">
      <button class="vp-vrow tactile active" data-v="0">
        <div><b>Sol</b><small>Warm, unhurried cadence</small></div>
        <div class="vp-vr"><span class="vp-eq"><i></i><i></i><i></i></span><span class="vp-chk">✓</span></div>
      </button>
      <button class="vp-vrow tactile" data-v="1">
        <div><b>Kael</b><small>Clear, studio crispness</small></div>
        <div class="vp-vr"><span class="vp-eq"><i></i><i></i><i></i></span><span class="vp-chk">✓</span></div>
      </button>
      <button class="vp-vrow tactile" data-v="2">
        <div><b>Nyx</b><small>Low, quiet evening tone</small></div>
        <div class="vp-vr"><span class="vp-eq"><i></i><i></i><i></i></span><span class="vp-chk">✓</span></div>
      </button>
    </div>

    <div class="vp-sec">PRIVACY &amp; MEMORY</div>
    <div class="vp-card vp-list">
      <button class="vp-trow tactile on">
        <div><b>On-device memory</b><small>Keep personal context encrypted locally</small></div>
        <i class="vp-sw"><b></b></i>
      </button>
      <button class="vp-trow tactile on">
        <div><b>Save voice transcripts</b><small>Archive voice sessions inside Threads</small></div>
        <i class="vp-sw"><b></b></i>
      </button>
      <button class="vp-trow tactile">
        <div><b>Subtle haptics</b><small>Tactile feedback on voice handoff</small></div>
        <i class="vp-sw"><b></b></i>
      </button>
    </div>
  </div>

  ${buildVelaDock(3)}
</div>`,
        css: `
${VELA_THEME_CSS}
.vp-top {
  display: flex; align-items: center; justify-content: space-between;
  margin-top: 8px; margin-bottom: 12px; flex-shrink: 0;
}
.vp-top-l { display: flex; align-items: center; gap: 10px; }
.vp-chev { color: var(--app-muted); font-size: 20px; line-height: 1; }
.vp-title { font-size: 20px; font-weight: 700; letter-spacing: -0.025em; }
.vp-done { font-size: 14.5px; font-weight: 600; color: var(--app-ink); }
.vp-body { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 8px; }
.vp-sec {
  font-size: 10.5px; font-weight: 700; letter-spacing: 0.12em;
  color: var(--app-subtle); margin-top: 5px;
}
.vp-card {
  border-radius: 18px; padding: 14px 15px;
  background: var(--app-surface); border: 1px solid var(--app-line);
}
.vp-card.vp-list { padding: 4px 15px; }
.vp-seg {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px;
  padding: 4px; border-radius: 13px; background: var(--app-bg);
  border: 1px solid var(--app-line); margin-bottom: 15px;
}
.vp-seg-b {
  border: none; border-radius: 9px; padding: 8.5px 6px;
  background: transparent; color: var(--app-muted); font-size: 13.5px; font-weight: 600;
}
.vp-seg-b.active { background: var(--vela-inv-bg); color: var(--vela-inv-fg); }
.vp-depth-head {
  display: flex; justify-content: space-between; align-items: center;
  font-size: 14px; font-weight: 600; margin-bottom: 12px;
}
.vp-depth-head small { font-size: 12.5px; font-weight: 500; color: var(--app-muted); }
.vp-slider {
  position: relative; height: 20px; display: flex; align-items: center;
  touch-action: none;
}
.vp-slider::before {
  content: ""; position: absolute; left: 0; right: 0; height: 4px;
  border-radius: 999px; background: rgba(255,255,255,0.14);
}
.vp-s-fill {
  position: absolute; left: 0; height: 4px; border-radius: 999px;
  background: var(--vela-inv-bg);
}
.vp-s-thumb {
  position: absolute; width: 16px; height: 16px; border-radius: 50%;
  background: var(--vela-inv-bg); transform: translateX(-50%);
  box-shadow: 0 2px 8px rgba(0,0,0,0.45);
}
.vp-axis {
  display: flex; justify-content: space-between;
  font-size: 11px; color: var(--app-subtle); margin-top: 6px;
}
.vp-vrow, .vp-trow {
  width: 100%; border: none; background: transparent; color: var(--app-ink);
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  padding: 9.5px 0; text-align: left;
  border-bottom: 1px solid var(--app-line);
}
.vp-vrow:last-child, .vp-trow:last-child { border-bottom: none; }
.vp-vrow b, .vp-trow b { display: block; font-size: 14px; font-weight: 600; line-height: 1.22; }
.vp-vrow small, .vp-trow small { display: block; font-size: 11.2px; color: var(--app-muted); margin-top: 2.5px; }
.vp-vr { display: flex; align-items: center; gap: 9px; opacity: 0; transition: opacity 180ms ease; }
.vp-vrow.active .vp-vr { opacity: 1; }
.vp-eq { display: inline-flex; align-items: flex-end; gap: 2px; height: 13px; }
.vp-eq i { width: 2.2px; height: 5px; border-radius: 1.5px; background: var(--app-ink); }
.vp-chk { font-size: 14px; font-weight: 700; color: var(--app-ink); }
.vp-sw {
  width: 44px; height: 26px; border-radius: 999px; padding: 3px; flex-shrink: 0;
  background: #23262e; border: 1px solid rgba(255,255,255,0.12);
  display: inline-flex; align-items: center;
  transition: background-color 200ms ease, border-color 200ms ease;
}
.vp-sw b {
  width: 18px; height: 18px; border-radius: 50%; background: #7b808b;
  transition: transform 200ms cubic-bezier(0.2, 0.9, 0.25, 1), background-color 200ms ease;
}
.vp-trow.on .vp-sw { background: var(--vela-inv-bg); border-color: transparent; }
.vp-trow.on .vp-sw b { transform: translateX(18px); background: var(--vela-inv-fg); }
`,
        js: `
const depthTrack = document.getElementById('depthTrack');
const depthFill = document.getElementById('depthFill');
const depthThumb = document.getElementById('depthThumb');
const depthLbl = document.getElementById('depthLbl');
const vRows = Array.from(document.querySelectorAll('.vp-vrow'));
const dockTabs = Array.from(document.querySelectorAll('.vela-tab'));

dockTabs.forEach((t) => {
  t.addEventListener('click', () => {
    dockTabs.forEach((el) => el.classList.toggle('active', el === t));
  });
});

document.querySelectorAll('.vp-seg-b').forEach((b) => {
  b.addEventListener('click', () => {
    document.querySelectorAll('.vp-seg-b').forEach((el) => el.classList.toggle('active', el === b));
  });
});
vRows.forEach((r) => {
  r.addEventListener('click', () => {
    vRows.forEach((el) => el.classList.toggle('active', el === r));
  });
});
document.querySelectorAll('.vp-trow').forEach((r) => {
  r.addEventListener('click', () => r.classList.toggle('on'));
});

const depthS = new FORMA.Spring(0.50, { stiffness: 220, damping: 24 });
const idle = FORMA.createIdleController(stage, 3600);
let down = false;
function setD(e) {
  const r = depthTrack.getBoundingClientRect();
  depthS.set(FORMA.clamp((e.clientX - r.left) / Math.max(r.width, 1), 0.06, 0.94));
}
depthTrack.addEventListener('pointerdown', (e) => { down = true; depthTrack.setPointerCapture(e.pointerId); idle.markInput(); setD(e); });
depthTrack.addEventListener('pointermove', (e) => { if (down) setD(e); });
depthTrack.addEventListener('pointerup', () => { down = false; });

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle) depthS.set(0.50 + Math.sin(elapsed * 0.52) * 0.028);
  const v = FORMA.clamp(depthS.step(dt), 0.05, 0.95);
  depthFill.style.width = (v * 100).toFixed(1) + '%';
  depthThumb.style.left = (v * 100).toFixed(1) + '%';
  const lbl = v < 0.34 ? 'Brief' : v < 0.72 ? 'Balanced' : 'Thorough';
  const sec = (0.5 + v * 1.4).toFixed(1);
  depthLbl.textContent = lbl + ' · ' + sec + 's';

  const activeEq = document.querySelectorAll('.vp-vrow.active .vp-eq i');
  activeEq.forEach((bar, i) => {
    const h = 4 + Math.abs(Math.sin(elapsed * (4.2 + i * 1.3) + i)) * 9;
    bar.style.height = h.toFixed(1) + 'px';
  });
});
`,
      },
    ],
  },

  // =========================================================================
  // 7. AURUM — MINIMALIST PHYSICAL GOLD COIN BANK
  // =========================================================================
  {
    slug: 'app-nord-bank',
    section: 'app',
    titleZh: 'Aurum · 极简实体金币银行',
    titleEn: 'Aurum · Minimal Bullion Banking',
    summaryZh: '纯白画廊光影舞台与拉丝香槟钛金实体货币雕塑融合的四屏私人银行套件，包含金库金币总览、黑曜石滑动支付卡、缎面钛金可翻转卡片与三联金币月度结清页。',
    summaryEn: 'A pure-white studio 4-screen bullion banking suite featuring a 3D brushed champagne-gold bullion coin vault, obsidian swipe-to-pay deck, flippable satin titanium card, and triple-coin monthly settlement summary.',
    tags: ['4 屏套系', '金融科技', '极简画廊'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    accentColor: '#b8aa90',
    params: [
      { key: 'accent', labelZh: '香槟钛金色', labelEn: 'Champagne Gold', type: 'color', defaultValue: '#b8aa90' },
      { key: 'luster', labelZh: '金属光泽度', labelEn: 'Metallic Luster', type: 'range', defaultValue: 1, min: 0.5, max: 1.6, step: 0.1 },
    ],
    designNotes: {
      intentZh: '以苹果工业设计级的纯白摄影棚留白托举精雕香槟钛金硬币与哑光黑曜石金融排版，克制且极具私人银行信任厚重感。',
      intentEn: 'Pairs pure studio-white gallery negative space with lathe-brushed champagne-titanium bullion coins and crisp matte-black financial typography.',
      useCasesZh: ['高端数字银行与私人财富 App', '贵金属与跨境零汇损钱包', 'Apple Card 级金融交互系统'],
      useCasesEn: ['Private digital banking apps', 'Bullion & zero-FX multi-currency wallets', 'Minimalist fintech payment flows'],
      engineeringZh: ['Canvas 3D 圆柱分层铣齿硬币与各向异性星芒拉丝高光', '弹性水平拖拽支付卡与 3D 缎面金属卡翻转'],
      engineeringEn: ['Canvas 3D multi-slice milled bullion coin with anisotropic brushed sheen', 'Spring-driven horizontal swipe payment card & 3D satin card flip'],
    },
    screens: [
      // 01 Vault
      {
        index: '01',
        titleZh: '金库资产',
        titleEn: 'Vault',
        subtitleZh: '3D 拉丝香槟金币、多币种净值与单色走势曲线',
        subtitleEn: '3D brushed champagne bullion coin, multi-currency balance & crisp sparkline',
        html: `
<div class="aurum-screen">
  ${buildIosStatusBar()}
  <header class="au-top">
    <div class="au-brand">aurum.</div>
    <div class="au-top-r">
      <div class="au-cur" id="curSeg">
        <button class="au-cur-b tactile active" data-c="0">USD</button>
        <button class="au-cur-b tactile" data-c="1">EUR</button>
        <button class="au-cur-b tactile" data-c="2">JPY</button>
      </div>
      <button id="eyeBtn" class="au-eye tactile" aria-label="Toggle privacy">
        <svg viewBox="0 0 24 24"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="2.8"/></svg>
      </button>
    </div>
  </header>

  <div class="au-coin-wrap">
    <canvas id="vaultCoin"></canvas>
  </div>

  <div class="au-bal-block">
    <div class="au-bal tabular" id="balMain">$48,920<span class="au-cents" id="balCents">.40</span></div>
    <div class="au-delta"><b id="balDelta">+$4,280.00 (+9.6%)</b> <span>Past month</span></div>
  </div>

  <div class="au-spark-wrap">
    <canvas id="vaultSpark"></canvas>
    <div class="au-tf-row">
      <div class="au-tfs">
        <button class="au-tf tactile" data-tf="0">1D</button>
        <button class="au-tf tactile" data-tf="1">1W</button>
        <button class="au-tf tactile active" data-tf="2">1M</button>
        <button class="au-tf tactile" data-tf="3">1Y</button>
      </div>
      <span class="au-au mono">999.9 Au · 4.85%</span>
    </div>
  </div>

  <div class="au-acts">
    <button id="payQuick" class="au-act-dark tactile">↑ Pay</button>
    <button id="addQuick" class="au-act-soft tactile">+ Add Money</button>
    <button id="moreQuick" class="au-act-round tactile">✳</button>
  </div>

  ${buildAurumDock(0)}
</div>`,
        css: `
${AURUM_THEME_CSS}
.au-top {
  display: flex; align-items: center; justify-content: space-between;
  margin-top: 8px; margin-bottom: 6px; flex-shrink: 0;
}
.au-brand { font-size: 20px; font-weight: 800; letter-spacing: -0.04em; }
.au-top-r { display: flex; align-items: center; gap: 8px; }
.au-cur {
  display: inline-flex; padding: 3px; border-radius: 999px;
  background: var(--app-surface);
}
.au-cur-b {
  border: none; border-radius: 999px; padding: 5px 10px;
  background: transparent; color: var(--app-muted);
  font-size: 11px; font-weight: 700; letter-spacing: 0.02em;
}
.au-cur-b.active {
  background: var(--app-bg); color: var(--app-ink);
  box-shadow: 0 2px 6px rgba(0,0,0,0.08);
}
.au-eye {
  width: 32px; height: 32px; border-radius: 50%; border: none;
  background: var(--app-surface); color: var(--app-muted);
  display: inline-flex; align-items: center; justify-content: center;
}
.au-eye svg { width: 15px; height: 15px; stroke: currentColor; fill: none; stroke-width: 1.8; }
.au-coin-wrap {
  position: relative; height: 248px; flex-shrink: 0; margin-top: 12px;
  display: flex; align-items: center; justify-content: center;
}
#vaultCoin { width: 100%; height: 100%; cursor: grab; touch-action: none; }
.au-bal-block { text-align: center; margin-top: 6px; margin-bottom: 18px; flex-shrink: 0; }
.au-bal {
  font-size: 42px; font-weight: 700; letter-spacing: -0.04em; line-height: 1.04;
}
.au-cents { font-size: 24px; font-weight: 500; color: var(--app-muted); }
.au-delta { font-size: 12.5px; margin-top: 7px; color: var(--app-muted); }
.au-delta b { color: var(--au-green); font-weight: 700; }
.au-spark-wrap {
  flex: 1; min-height: 124px; display: flex; flex-direction: column;
  justify-content: flex-end; margin-bottom: 22px;
}
#vaultSpark { width: 100%; height: 102px; cursor: ew-resize; touch-action: none; }
.au-tf-row {
  display: flex; align-items: center; justify-content: space-between;
  margin-top: 10px;
}
.au-tfs { display: inline-flex; gap: 5px; }
.au-tf {
  border: none; border-radius: 8px; padding: 5px 9px;
  background: transparent; color: var(--app-muted);
  font-size: 11.5px; font-weight: 600;
}
.au-tf.active { background: var(--app-surface); color: var(--app-ink); font-weight: 700; }
.au-au { font-size: 11.5px; color: var(--app-muted); }
.au-acts {
  display: flex; align-items: center; gap: 10px; margin-bottom: 18px; flex-shrink: 0;
}
.au-act-dark {
  flex: 1; height: 50px; border-radius: 999px; border: none;
  background: var(--au-btn-bg); color: var(--au-btn-fg);
  font-size: 14px; font-weight: 700;
}
.au-act-soft {
  flex: 1.18; height: 50px; border-radius: 999px; border: none;
  background: var(--app-surface); color: var(--app-ink);
  font-size: 14px; font-weight: 600;
}
.au-act-round {
  width: 50px; height: 50px; border-radius: 50%; border: none; flex-shrink: 0;
  background: var(--app-surface); color: var(--app-ink);
  font-size: 17px; display: inline-flex; align-items: center; justify-content: center;
}
`,
        js: `
${DRAW_BULLION_COIN_JS}
const coinC = document.getElementById('vaultCoin');
const cctx = coinC.getContext('2d');
const sparkC = document.getElementById('vaultSpark');
const sctx = sparkC.getContext('2d');
const balMain = document.getElementById('balMain');
const balDelta = document.getElementById('balDelta');
const curBtns = Array.from(document.querySelectorAll('.au-cur-b'));
const tfBtns = Array.from(document.querySelectorAll('.au-tf'));
const dockTabs = Array.from(document.querySelectorAll('.au-tab'));

dockTabs.forEach((t) => {
  t.addEventListener('click', () => {
    dockTabs.forEach((el) => el.classList.toggle('active', el === t));
  });
});

const CUR = [
  { sym: '$', mul: 1, delta: '+$4,280.00 (+9.6%)' },
  { sym: '€', mul: 0.92, delta: '+€3,938.00 (+9.6%)' },
  { sym: '¥', mul: 151.4, delta: '+¥648,000 (+9.6%)' }
];
const SERIES = [
  [48520, 48610, 48580, 48700, 48790, 48850, 48920.4],
  [47400, 47680, 47550, 47920, 48200, 48650, 48920.4],
  [44640, 45020, 44890, 45520, 45680, 46340, 46880, 47480, 48120, 48920.4],
  [38200, 39800, 41200, 42400, 43900, 45800, 47100, 48920.4]
];
let curIdx = 0, tfIdx = 2, hidden = false;
let coinAngle = 0.50, coinVel = 0, draggingCoin = false, lastX = 0;

function renderBalance(val) {
  if (hidden) {
    balMain.innerHTML = '••••••';
    return;
  }
  const c = CUR[curIdx];
  const conv = val * c.mul;
  const whole = Math.floor(conv).toLocaleString('en-US');
  const dec = c.sym === '¥' ? '' : ('.' + (conv % 1).toFixed(2).slice(2));
  balMain.innerHTML = c.sym + whole + (dec ? '<span class="au-cents">' + dec + '</span>' : '');
  balDelta.textContent = c.delta;
}

curBtns.forEach((b) => {
  b.addEventListener('click', () => {
    curIdx = Number(b.dataset.c);
    curBtns.forEach((el) => el.classList.toggle('active', el === b));
    coinVel = 4.5;
    renderBalance(48920.4);
  });
});
tfBtns.forEach((b) => {
  b.addEventListener('click', () => {
    tfIdx = Number(b.dataset.tf);
    tfBtns.forEach((el) => el.classList.toggle('active', el === b));
  });
});
document.getElementById('eyeBtn').addEventListener('click', () => {
  hidden = !hidden;
  renderBalance(48920.4);
});
document.getElementById('payQuick').addEventListener('click', () => { coinVel = 7.5; });
document.getElementById('addQuick').addEventListener('click', () => { coinVel = -6.5; });

coinC.addEventListener('pointerdown', (e) => { draggingCoin = true; lastX = e.clientX; coinC.setPointerCapture(e.pointerId); });
coinC.addEventListener('pointermove', (e) => {
  if (!draggingCoin) return;
  const dx = e.clientX - lastX; lastX = e.clientX;
  coinAngle += dx * 0.026;
  coinVel = dx * 0.14;
});
coinC.addEventListener('pointerup', () => { draggingCoin = false; });

let scrub = 1;
sparkC.addEventListener('pointerdown', (e) => {
  const r = sparkC.getBoundingClientRect();
  scrub = FORMA.clamp((e.clientX - r.left) / Math.max(r.width, 1), 0, 1);
});
sparkC.addEventListener('pointermove', (e) => {
  if (e.buttons <= 0) return;
  const r = sparkC.getBoundingClientRect();
  scrub = FORMA.clamp((e.clientX - r.left) / Math.max(r.width, 1), 0, 1);
});

renderBalance(48920.4);

FORMA.createLoop(({ dt, elapsed }) => {
  if (!draggingCoin) {
    coinVel *= Math.exp(-dt * 2.6);
    coinAngle += coinVel * dt;
    if (Math.abs(coinVel) < 0.08) {
      const target = 0.50 + Math.sin(elapsed * 0.72) * 0.14;
      coinAngle = FORMA.lerp(coinAngle, target, 1 - Math.exp(-dt * 2.4));
    }
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cr = coinC.getBoundingClientRect();
  const cw = Math.max(cr.width, 300), ch = Math.max(cr.height, 230);
  if (coinC.width !== Math.round(cw * dpr) || coinC.height !== Math.round(ch * dpr)) {
    coinC.width = Math.round(cw * dpr); coinC.height = Math.round(ch * dpr);
  }
  cctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  cctx.clearRect(0, 0, cw, ch);

  const floatY = Math.sin(elapsed * 1.4) * 3.2;
  const luster = Number(FORMA.params.luster || 1);
  drawBullionCoin(cctx, cw / 2, ch * 0.45 + floatY, Math.min(cw, ch) * 0.315, coinAngle, luster, true);

  const sr = sparkC.getBoundingClientRect();
  const sw = Math.max(sr.width, 280), sh = Math.max(sr.height, 84);
  if (sparkC.width !== Math.round(sw * dpr) || sparkC.height !== Math.round(sh * dpr)) {
    sparkC.width = Math.round(sw * dpr); sparkC.height = Math.round(sh * dpr);
  }
  sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  sctx.clearRect(0, 0, sw, sh);

  const pts = SERIES[tfIdx];
  const minV = Math.min(...pts) * 0.996;
  const maxV = Math.max(...pts) * 1.003;
  const coords = pts.map((v, i) => ({
    x: 6 + (i / (pts.length - 1)) * (sw - 14),
    y: sh - 10 - ((v - minV) / Math.max(1, maxV - minV)) * (sh - 22)
  }));

  const ink = FORMA.theme === 'dark' ? '#f6f6f8' : '#111113';
  const fillG = sctx.createLinearGradient(0, 0, 0, sh);
  fillG.addColorStop(0, FORMA.theme === 'dark' ? 'rgba(255,255,255,0.12)' : 'rgba(17,17,19,0.09)');
  fillG.addColorStop(1, 'rgba(0,0,0,0)');
  sctx.fillStyle = fillG;
  sctx.beginPath();
  coords.forEach((c, i) => i === 0 ? sctx.moveTo(c.x, c.y) : sctx.lineTo(c.x, c.y));
  sctx.lineTo(coords[coords.length - 1].x, sh);
  sctx.lineTo(coords[0].x, sh);
  sctx.closePath();
  sctx.fill();

  sctx.strokeStyle = ink;
  sctx.lineWidth = 1.9;
  sctx.lineJoin = 'round';
  sctx.lineCap = 'round';
  sctx.beginPath();
  coords.forEach((c, i) => i === 0 ? sctx.moveTo(c.x, c.y) : sctx.lineTo(c.x, c.y));
  sctx.stroke();

  const fIdx = scrub * (pts.length - 1);
  const i0 = Math.floor(fIdx), i1 = Math.min(pts.length - 1, i0 + 1);
  const fr = fIdx - i0;
  const px = FORMA.lerp(coords[i0].x, coords[i1].x, fr);
  const py = FORMA.lerp(coords[i0].y, coords[i1].y, fr);
  const curVal = FORMA.lerp(pts[i0], pts[i1], fr);
  if (scrub < 0.99) renderBalance(curVal);

  sctx.fillStyle = ink;
  sctx.strokeStyle = FORMA.theme === 'dark' ? '#0c0c0e' : '#ffffff';
  sctx.lineWidth = 2.4;
  sctx.beginPath();
  sctx.arc(px, py, 4.2, 0, Math.PI * 2);
  sctx.fill();
  sctx.stroke();
});
`,
      },
      // 02 Swipe Pay
      {
        index: '02',
        titleZh: '滑动支付',
        titleEn: 'Swipe Pay',
        subtitleZh: '悬浮金币与可拖拽黑曜石账单卡一键核准付款',
        subtitleEn: 'Floating bullion coin above draggable matte-black bill card with instant approve',
        html: `
<div class="aurum-screen spay-screen">
  ${buildIosStatusBar()}
  <header class="spay-top">
    <button class="au-back tactile" aria-label="Back">
      <svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>
    </button>
    <div class="spay-pend tabular" id="pendLbl">4 pending · $48,920</div>
  </header>

  <div class="spay-coin">
    <canvas id="payCoin"></canvas>
  </div>

  <div class="spay-deck">
    <div class="spay-card" id="payCard">
      <div class="spay-plate">
        <div class="spay-mono" id="billMono">ML</div>
        <div class="spay-amt tabular" id="billAmt">$240</div>
        <div class="spay-note" id="billNote">Dinner Split · Zero fee</div>
      </div>
      <div class="spay-foot">
        <div>
          <div class="spay-name" id="billName">Maya Lind</div>
          <div class="spay-hint" id="billHint">Swipe right or tap ✓</div>
        </div>
        <button id="tipBtn" class="spay-tip tactile">+$50</button>
      </div>
    </div>
  </div>

  <div class="spay-btns">
    <button id="skipBtn" class="spay-no tactile" aria-label="Skip">×</button>
    <button id="okBtn" class="spay-ok tactile" aria-label="Approve">✓</button>
  </div>
  <div class="ios-home-pill" style="margin-top:auto"></div>
</div>`,
        css: `
${AURUM_THEME_CSS}
.spay-screen { padding-bottom: 14px; }
.spay-top {
  display: flex; align-items: center; justify-content: space-between;
  flex-shrink: 0; margin-top: 8px; margin-bottom: 8px;
}
.spay-pend { font-size: 12.5px; color: var(--app-muted); font-weight: 500; }
.spay-coin {
  height: 184px; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
}
#payCoin { width: 100%; height: 100%; }
.spay-deck {
  flex: 0 0 auto; display: flex; align-items: center; justify-content: center;
  padding: 6px 2px 24px;
}
.spay-card {
  width: 100%; border-radius: 28px; padding: 14px;
  background: var(--app-bg);
  border: 1px solid var(--app-line);
  box-shadow: 0 22px 48px rgba(17, 17, 19, 0.09), 0 3px 8px rgba(17, 17, 19, 0.04);
  cursor: grab; touch-action: none; user-select: none;
  will-change: transform;
}
[data-theme="dark"] .spay-card {
  background: var(--app-surface);
  box-shadow: 0 22px 48px rgba(0, 0, 0, 0.52);
}
.spay-plate {
  border-radius: 22px; padding: 50px 18px 48px;
  background: linear-gradient(160deg, #17171a 0%, #0d0d0f 100%);
  color: #ffffff; text-align: center;
  display: flex; flex-direction: column; align-items: center; gap: 12px;
}
.spay-mono {
  width: 46px; height: 46px; border-radius: 50%;
  background: rgba(255,255,255,0.12);
  display: flex; align-items: center; justify-content: center;
  font-size: 14.5px; font-weight: 700; letter-spacing: 0.02em;
}
.spay-amt { font-size: 44px; font-weight: 700; letter-spacing: -0.04em; line-height: 1; }
.spay-note { font-size: 12.5px; color: rgba(255,255,255,0.58); }
.spay-foot {
  display: flex; align-items: center; justify-content: space-between;
  padding: 18px 8px 8px;
}
.spay-name { font-size: 16px; font-weight: 700; line-height: 1.2; }
.spay-hint { font-size: 12px; color: var(--app-muted); margin-top: 3px; }
.spay-tip {
  border: none; border-radius: 999px; padding: 8px 14px;
  background: var(--app-surface); color: var(--app-ink);
  font-size: 12.5px; font-weight: 700;
}
.spay-btns {
  display: flex; align-items: center; justify-content: center; gap: 22px;
  padding-top: 8px; padding-bottom: 18px; flex-shrink: 0;
}
.spay-no {
  width: 58px; height: 58px; border-radius: 50%; border: none;
  background: var(--app-surface); color: var(--app-muted);
  font-size: 22px; display: inline-flex; align-items: center; justify-content: center;
}
.spay-ok {
  width: 62px; height: 62px; border-radius: 50%; border: none;
  background: var(--au-btn-bg); color: var(--au-btn-fg);
  font-size: 22px; font-weight: 700;
  box-shadow: 0 12px 26px rgba(17,17,19,0.22);
  display: inline-flex; align-items: center; justify-content: center;
}
`,
        js: `
${DRAW_BULLION_COIN_JS}
const coinC = document.getElementById('payCoin');
const cctx = coinC.getContext('2d');
const card = document.getElementById('payCard');
const billMono = document.getElementById('billMono');
const billAmt = document.getElementById('billAmt');
const billNote = document.getElementById('billNote');
const billName = document.getElementById('billName');
const billHint = document.getElementById('billHint');
const pendLbl = document.getElementById('pendLbl');

const BILLS = [
  { mono: 'ML', amt: 240, note: 'Dinner Split · Zero fee', name: 'Maya Lind' },
  { mono: 'SN', amt: 1250, note: 'Studio Retainer · SEPA', name: 'Studio Nord' },
  { mono: 'KR', amt: 38, note: 'Single Origin Beans · Zero fee', name: 'Kōhī Roasters' },
  { mono: 'AN', amt: 410, note: 'Copenhagen Return · Zero FX', name: 'Air Nordic' }
];
let idx = 0;
let balance = 48920;
let extra = 0;
let coinAngle = 0.48, coinVel = 0;
const xS = new FORMA.Spring(0, { stiffness: 240, damping: 22 });
let down = false, startX = 0;

function syncBill() {
  const b = BILLS[idx];
  billMono.textContent = b.mono;
  billAmt.textContent = '$' + (b.amt + extra).toLocaleString('en-US');
  billNote.textContent = b.note;
  billName.textContent = b.name;
  billHint.textContent = 'Swipe right or tap ✓';
  pendLbl.textContent = (4 - idx) + ' pending · $' + balance.toLocaleString('en-US');
}

function advance(approved) {
  if (approved) {
    balance = Math.max(1000, balance - (BILLS[idx].amt + extra));
    coinVel = 11;
    billHint.textContent = 'Settled instantaneously ✓';
  } else {
    coinVel = -4;
  }
  xS.snap(approved ? 120 : -120);
  extra = 0;
  idx = (idx + 1) % BILLS.length;
  setTimeout(() => {
    syncBill();
    xS.set(0);
  }, 150);
}

document.getElementById('okBtn').addEventListener('click', () => advance(true));
document.getElementById('skipBtn').addEventListener('click', () => advance(false));
document.getElementById('tipBtn').addEventListener('click', (e) => {
  e.stopPropagation();
  extra += 50;
  syncBill();
  coinVel = 3.2;
});

card.addEventListener('pointerdown', (e) => {
  if (e.target.closest('button')) return;
  down = true; startX = e.clientX; card.setPointerCapture(e.pointerId);
});
card.addEventListener('pointermove', (e) => {
  if (!down) return;
  xS.snap(FORMA.clamp(e.clientX - startX, -140, 140));
});
card.addEventListener('pointerup', () => {
  if (!down) return;
  down = false;
  if (xS.value > 70) advance(true);
  else if (xS.value < -70) advance(false);
  else xS.set(0);
});

syncBill();

FORMA.createLoop(({ dt, elapsed }) => {
  const x = xS.step(dt);
  card.style.transform = 'translateX(' + x.toFixed(1) + 'px) rotate(' + (x * 0.05).toFixed(2) + 'deg)';

  coinVel *= Math.exp(-dt * 2.8);
  coinAngle += coinVel * dt;
  if (Math.abs(coinVel) < 0.08) {
    coinAngle = FORMA.lerp(coinAngle, 0.48 + Math.sin(elapsed * 0.78) * 0.14, 1 - Math.exp(-dt * 2.5));
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const r = coinC.getBoundingClientRect();
  const w = Math.max(r.width, 280), h = Math.max(r.height, 160);
  if (coinC.width !== Math.round(w * dpr) || coinC.height !== Math.round(h * dpr)) {
    coinC.width = Math.round(w * dpr); coinC.height = Math.round(h * dpr);
  }
  cctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  cctx.clearRect(0, 0, w, h);

  const floatY = Math.sin(elapsed * 1.5) * 2.4;
  drawBullionCoin(cctx, w / 2, h * 0.44 + floatY, Math.min(w, h) * 0.34, coinAngle, Number(FORMA.params.luster || 1), true);
});
`,
      },
      // 03 Cards
      {
        index: '03',
        titleZh: '金属卡片',
        titleEn: 'Cards',
        subtitleZh: '缎面钛金 3D 可翻转卡片、月度额度滑块与冻结控制',
        subtitleEn: 'Flippable satin titanium 3D card, monthly limit slider & instant freeze',
        html: `
<div class="aurum-screen">
  ${buildIosStatusBar()}
  <header class="ac-top">
    <div class="ac-top-l">
      <button class="au-back tactile" aria-label="Back">
        <svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>
      </button>
      <span class="ac-title">Cards</span>
    </div>
    <button id="addVirt" class="ac-virt tactile">+ Virtual</button>
  </header>

  <div class="ac-pills">
    <button class="ac-pill tactile active" data-k="0">Titanium ··4829</button>
    <button class="ac-pill tactile" data-k="1">Black ··1094</button>
    <button class="ac-pill tactile" data-k="2">Virtual ··7731</button>
  </div>

  <div class="ac-stage">
    <div class="ac-card3d" id="acCard">
      <div class="ac-face ac-front" id="acFront">
        <div class="ac-f-top">
          <span class="ac-f-brand">aurum.</span>
          <span class="ac-chip"></span>
        </div>
        <div class="ac-f-num mono" id="acNum">••••  ••••  ••••  4829</div>
        <div class="ac-f-bot">
          <span id="acTier">Titanium Card</span>
          <span id="acStat">09/29 · Active</span>
        </div>
      </div>
      <div class="ac-face ac-back">
        <div class="ac-mag"></div>
        <div class="ac-cvv mono"><span>24K BULLION BACKED</span><b>CVV 842</b></div>
      </div>
    </div>
  </div>

  <div class="ac-actions">
    <button id="flipBtn" class="ac-act tactile">Flip Card</button>
    <button id="copyBtn" class="ac-act tactile">Copy #</button>
    <button id="pinBtn" class="ac-act tactile">Hold PIN</button>
  </div>

  <div class="ac-limit">
    <div class="ac-lim-h">
      <span>Monthly Limit</span>
      <b class="tabular" id="limVal">$8,000</b>
    </div>
    <div id="limTrack" class="ac-slider tactile">
      <div id="limFill" class="ac-s-fill"></div>
      <div id="limThumb" class="ac-s-thumb"></div>
    </div>
    <div class="ac-lim-f">
      <span class="tabular">$3,420 spent</span>
      <span id="limPct" class="tabular">43% of limit</span>
    </div>
  </div>

  <div class="ac-toggles">
    <button id="freezeRow" class="ac-trow tactile">
      <div><b>Freeze Card</b><small>Pause all charges immediately</small></div>
      <i class="ac-sw"><b></b></i>
    </button>
    <button id="fxRow" class="ac-trow tactile on">
      <div><b>Contactless &amp; 0% FX</b><small>Apple Pay worldwide</small></div>
      <i class="ac-sw"><b></b></i>
    </button>
  </div>

  ${buildAurumDock(2)}
</div>`,
        css: `
${AURUM_THEME_CSS}
.ac-top {
  display: flex; align-items: center; justify-content: space-between;
  margin-top: 8px; margin-bottom: 16px; flex-shrink: 0;
}
.ac-top-l { display: flex; align-items: center; gap: 10px; }
.ac-title { font-size: 20px; font-weight: 700; letter-spacing: -0.025em; }
.ac-virt {
  border: none; border-radius: 999px; padding: 8px 14px;
  background: var(--au-btn-bg); color: var(--au-btn-fg);
  font-size: 12px; font-weight: 700;
}
.ac-pills {
  display: flex; gap: 8px; margin-bottom: 18px; flex-shrink: 0;
}
.ac-pill {
  border: none; border-radius: 999px; padding: 8px 12px;
  background: var(--app-surface); color: var(--app-muted);
  font-size: 11.5px; font-weight: 600; white-space: nowrap;
}
.ac-pill.active { background: var(--au-btn-bg); color: var(--au-btn-fg); }
.ac-stage {
  height: 210px; display: flex; align-items: center; justify-content: center;
  perspective: 900px; margin-bottom: 16px; flex-shrink: 0;
}
.ac-card3d {
  position: relative; width: 100%; height: 202px;
  transform-style: preserve-3d; cursor: pointer;
  transition: transform 520ms cubic-bezier(0.2, 0.9, 0.25, 1), filter 240ms ease;
}
.ac-card3d.frozen { filter: saturate(0.2) opacity(0.65); }
.ac-face {
  position: absolute; inset: 0; border-radius: 22px; padding: 20px 22px;
  backface-visibility: hidden; -webkit-backface-visibility: hidden;
  display: flex; flex-direction: column; justify-content: space-between;
  background: linear-gradient(142deg, #ffffff 0%, #f4f5f7 44%, #e5e7ec 100%);
  color: #16161a; border: 1px solid rgba(17,17,19,0.08);
  box-shadow: 0 18px 36px rgba(17, 17, 19, 0.08), inset 0 1px 0 rgba(255,255,255,0.9);
}
.ac-card3d.dark-card .ac-face {
  background: linear-gradient(142deg, #24252a 0%, #131417 58%, #0a0a0c 100%);
  color: #f5f5f7; border-color: rgba(255,255,255,0.12);
  box-shadow: 0 18px 36px rgba(0, 0, 0, 0.28);
}
.ac-card3d.virt-card .ac-face {
  background: linear-gradient(142deg, #f9f6ef 0%, #ebe4d5 56%, #dfd5c2 100%);
  color: #1f1b14;
}
.ac-back { transform: rotateY(180deg); padding: 24px 0; }
.ac-f-top { display: flex; align-items: center; justify-content: space-between; }
.ac-f-brand { font-size: 16px; font-weight: 800; letter-spacing: -0.03em; }
.ac-chip {
  width: 34px; height: 24px; border-radius: 6px;
  background: linear-gradient(135deg, rgba(160,164,172,0.45), rgba(210,213,220,0.75));
  border: 0.75px solid rgba(0,0,0,0.08);
}
.ac-f-num { font-size: 15.5px; font-weight: 600; letter-spacing: 0.1em; opacity: 0.78; }
.ac-f-bot { display: flex; justify-content: space-between; font-size: 12.5px; opacity: 0.65; font-weight: 500; }
.ac-mag { height: 34px; background: #141418; width: 100%; }
.ac-cvv { padding: 0 22px; display: flex; justify-content: space-between; font-size: 12px; }
.ac-actions {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;
  margin-bottom: 24px; flex-shrink: 0;
}
.ac-act {
  border: none; border-radius: 14px; padding: 11px 6px;
  background: var(--app-surface); color: var(--app-ink);
  font-size: 12.5px; font-weight: 600;
}
.ac-limit { margin-bottom: 22px; flex-shrink: 0; }
.ac-lim-h { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 12px; }
.ac-lim-h span { font-size: 13.5px; color: var(--app-muted); font-weight: 500; }
.ac-lim-h b { font-size: 18px; font-weight: 700; }
.ac-slider {
  position: relative; height: 20px; display: flex; align-items: center; touch-action: none;
}
.ac-slider::before {
  content: ""; position: absolute; left: 0; right: 0; height: 3.5px;
  border-radius: 999px; background: var(--app-surface-2);
}
.ac-s-fill {
  position: absolute; left: 0; height: 3.5px; border-radius: 999px; background: var(--app-ink);
}
.ac-s-thumb {
  position: absolute; width: 16px; height: 16px; border-radius: 50%;
  background: var(--app-bg); border: 2.2px solid var(--app-ink);
  transform: translateX(-50%);
}
.ac-lim-f {
  display: flex; justify-content: space-between;
  font-size: 11.5px; color: var(--app-muted); margin-top: 8px;
}
.ac-toggles { display: flex; flex-direction: column; gap: 12px; flex: 1; }
.ac-trow {
  border: none; background: transparent; color: var(--app-ink);
  display: flex; align-items: center; justify-content: space-between;
  padding: 6px 0; text-align: left;
}
.ac-trow b { display: block; font-size: 14px; font-weight: 700; line-height: 1.22; }
.ac-trow small { display: block; font-size: 11.5px; color: var(--app-muted); margin-top: 2.5px; }
.ac-sw {
  width: 44px; height: 26px; border-radius: 999px; padding: 3px; flex-shrink: 0;
  background: var(--app-surface-2); display: inline-flex; align-items: center;
  transition: background-color 200ms ease;
}
.ac-sw b {
  width: 20px; height: 20px; border-radius: 50%; background: #ffffff;
  box-shadow: 0 2px 5px rgba(0,0,0,0.16);
  transition: transform 200ms cubic-bezier(0.2, 0.9, 0.25, 1);
}
.ac-trow.on .ac-sw { background: var(--au-btn-bg); }
.ac-trow.on .ac-sw b { transform: translateX(18px); background: var(--au-btn-fg); }
`,
        js: `
const card = document.getElementById('acCard');
const acNum = document.getElementById('acNum');
const acTier = document.getElementById('acTier');
const acStat = document.getElementById('acStat');
const flipBtn = document.getElementById('flipBtn');
const copyBtn = document.getElementById('copyBtn');
const pinBtn = document.getElementById('pinBtn');
const freezeRow = document.getElementById('freezeRow');
const fxRow = document.getElementById('fxRow');
const limTrack = document.getElementById('limTrack');
const limFill = document.getElementById('limFill');
const limThumb = document.getElementById('limThumb');
const limVal = document.getElementById('limVal');
const limPct = document.getElementById('limPct');
const pills = Array.from(document.querySelectorAll('.ac-pill'));
const dockTabs = Array.from(document.querySelectorAll('.au-tab'));

dockTabs.forEach((t) => {
  t.addEventListener('click', () => {
    dockTabs.forEach((el) => el.classList.toggle('active', el === t));
  });
});

const CARDS = [
  { cls: '', num: '••••  ••••  ••••  4829', tier: 'Titanium Card', exp: '09/29' },
  { cls: 'dark-card', num: '••••  ••••  ••••  1094', tier: 'Obsidian Metal', exp: '11/28' },
  { cls: 'virt-card', num: '••••  ••••  ••••  7731', tier: 'Bullion Virtual', exp: '04/30' }
];
let cIdx = 0, flipped = false, frozen = false;

function syncCard() {
  const c = CARDS[cIdx];
  card.className = 'ac-card3d' + (c.cls ? ' ' + c.cls : '') + (frozen ? ' frozen' : '');
  acNum.textContent = c.num;
  acTier.textContent = c.tier;
  acStat.textContent = c.exp + ' · ' + (frozen ? 'Frozen' : 'Active');
}

pills.forEach((p) => {
  p.addEventListener('click', () => {
    cIdx = Number(p.dataset.k);
    pills.forEach((el) => el.classList.toggle('active', el === p));
    syncCard();
  });
});
function toggleFlip() { flipped = !flipped; }
card.addEventListener('click', toggleFlip);
flipBtn.addEventListener('click', toggleFlip);
copyBtn.addEventListener('click', () => {
  copyBtn.textContent = 'Copied ✓';
  setTimeout(() => { copyBtn.textContent = 'Copy #'; }, 1200);
});
pinBtn.addEventListener('click', () => {
  pinBtn.textContent = 'PIN 4829';
  setTimeout(() => { pinBtn.textContent = 'Hold PIN'; }, 1400);
});
freezeRow.addEventListener('click', () => {
  frozen = freezeRow.classList.toggle('on');
  syncCard();
});
fxRow.addEventListener('click', () => fxRow.classList.toggle('on'));

const limS = new FORMA.Spring(0.46, { stiffness: 220, damping: 24 });
const idle = FORMA.createIdleController(stage, 3800);
let down = false;
function setLim(e) {
  const r = limTrack.getBoundingClientRect();
  limS.set(FORMA.clamp((e.clientX - r.left) / Math.max(r.width, 1), 0.12, 0.94));
}
limTrack.addEventListener('pointerdown', (e) => { down = true; limTrack.setPointerCapture(e.pointerId); idle.markInput(); setLim(e); });
limTrack.addEventListener('pointermove', (e) => { if (down) setLim(e); });
limTrack.addEventListener('pointerup', () => { down = false; });

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle) limS.set(0.46 + Math.sin(elapsed * 0.45) * 0.035);
  const v = FORMA.clamp(limS.step(dt), 0.1, 0.95);
  const limit = Math.round((4000 + v * 8700) / 500) * 500;
  const pct = Math.min(100, Math.round((3420 / limit) * 100));
  limFill.style.width = (v * 100).toFixed(1) + '%';
  limThumb.style.left = (v * 100).toFixed(1) + '%';
  limVal.textContent = '$' + limit.toLocaleString('en-US');
  limPct.textContent = pct + '% of limit';

  if (flipped) {
    card.style.transform = 'rotateY(180deg)';
  } else {
    const ry = Math.sin(elapsed * 0.85) * 5.5;
    const rx = Math.cos(elapsed * 0.7) * 2.5;
    card.style.transform = 'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
  }
});
`,
      },
      // 04 Summary
      {
        index: '04',
        titleZh: '月度结清',
        titleEn: 'Summary',
        subtitleZh: '三联拉丝金币雕塑、极简月度统计与分类支出明细',
        subtitleEn: 'Triple 3D bullion coin fan, monthly settlement metrics & category breakdown',
        html: `
<div class="aurum-screen sum-screen">
  ${buildIosStatusBar()}
  <div class="sum-coins">
    <canvas id="trioCoins"></canvas>
  </div>

  <div class="sum-head">
    <div class="sum-title">All settled.</div>
    <div class="sum-date">Nov 2026</div>
  </div>

  <div class="sum-kpis">
    <div class="sum-kpi"><b class="tabular">4</b><span>Bills paid</span></div>
    <div class="sum-kpi"><b class="tabular">64%</b><span>Saved</span></div>
    <div class="sum-kpi"><b class="tabular">$0</b><span>FX fees</span></div>
  </div>

  <div class="sum-list">
    <div class="sum-row tactile">
      <div class="sum-ico dark">
        <svg viewBox="0 0 24 24"><path d="M21 3L10 14M21 3l-7 18-4-7-7-4 18-7z"/></svg>
      </div>
      <div class="sum-meta"><b>Travel</b><small>34% · Under cap</small></div>
      <span class="sum-amt tabular">$1,163</span>
    </div>
    <div class="sum-row tactile">
      <div class="sum-ico">
        <svg viewBox="0 0 24 24"><path d="M5 10h11v4a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5v-4zM16 11h2a2 2 0 0 1 0 4h-2"/></svg>
      </div>
      <div class="sum-meta"><b>Dining</b><small>26% · On track</small></div>
      <span class="sum-amt tabular">$889</span>
    </div>
    <div class="sum-row tactile">
      <div class="sum-ico">
        <svg viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/></svg>
      </div>
      <div class="sum-meta"><b>Software</b><small>24% · Recurring</small></div>
      <span class="sum-amt tabular">$821</span>
    </div>
  </div>

  <button id="backVault" class="sum-cta tactile">Back to Vault</button>
  <div class="ios-home-pill"></div>
</div>`,
        css: `
${AURUM_THEME_CSS}
.sum-screen { padding-bottom: 14px; }
.sum-coins {
  height: 212px; flex-shrink: 0; margin-top: 6px;
  display: flex; align-items: center; justify-content: center;
}
#trioCoins { width: 100%; height: 100%; cursor: pointer; }
.sum-head {
  display: flex; align-items: center; justify-content: space-between;
  margin: 8px 0 18px; flex-shrink: 0;
}
.sum-title { font-size: 29px; font-weight: 700; letter-spacing: -0.035em; }
.sum-date {
  padding: 6px 12px; border-radius: 999px;
  background: var(--app-surface); color: var(--app-muted);
  font-size: 11.5px; font-weight: 600;
}
.sum-kpis {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;
  margin-bottom: 22px; flex-shrink: 0;
}
.sum-kpi {
  padding: 16px 14px; border-radius: 18px;
  background: var(--app-surface);
}
.sum-kpi b { display: block; font-size: 22px; font-weight: 700; letter-spacing: -0.03em; line-height: 1.1; }
.sum-kpi span { display: block; font-size: 11.5px; color: var(--app-muted); margin-top: 5px; }
.sum-list { flex: 1; display: flex; flex-direction: column; gap: 6px; }
.sum-row {
  display: flex; align-items: center; gap: 13px; padding: 11px 0;
  border-bottom: 1px solid var(--app-line);
}
.sum-row:last-child { border-bottom: none; }
.sum-ico {
  width: 38px; height: 38px; border-radius: 50%; flex-shrink: 0;
  background: var(--app-surface); color: var(--app-muted);
  display: flex; align-items: center; justify-content: center;
}
.sum-ico.dark { background: var(--au-btn-bg); color: var(--au-btn-fg); }
.sum-ico svg { width: 16px; height: 16px; stroke: currentColor; fill: none; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.sum-meta { flex: 1; min-width: 0; }
.sum-meta b { display: block; font-size: 15px; font-weight: 700; line-height: 1.22; }
.sum-meta small { display: block; font-size: 11.5px; color: var(--app-muted); margin-top: 2.5px; }
.sum-amt { font-size: 15px; font-weight: 700; }
.sum-cta {
  width: 100%; height: 52px; border-radius: 999px; border: none;
  background: var(--au-btn-bg); color: var(--au-btn-fg);
  font-size: 15px; font-weight: 700; margin-top: auto; margin-bottom: 6px; flex-shrink: 0;
}
`,
        js: `
${DRAW_BULLION_COIN_JS}
const canvas = document.getElementById('trioCoins');
const ctx = canvas.getContext('2d');
let burst = 0;

function triggerSpin() { burst = 5.5; }
canvas.addEventListener('click', triggerSpin);
document.getElementById('backVault').addEventListener('click', triggerSpin);

FORMA.createLoop(({ dt, elapsed }) => {
  burst *= Math.exp(-dt * 2.5);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const r = canvas.getBoundingClientRect();
  const w = Math.max(r.width, 320), h = Math.max(r.height, 210);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const luster = Number(FORMA.params.luster || 1);
  const cy = h * 0.50;
  const R = Math.min(w, h) * 0.325;
  const sway = Math.sin(elapsed * 0.85) * 0.10;

  drawBullionCoin(ctx, w * 0.27, cy + 4 + Math.sin(elapsed * 1.2 + 1) * 2.0, R * 0.82, 0.46 + sway + burst * 0.5, luster * 0.94, false, 0.88);
  drawBullionCoin(ctx, w * 0.74, cy + 2 + Math.sin(elapsed * 1.2 + 2.2) * 2.0, R * 0.78, -0.34 + sway + burst * 0.6, luster * 0.96, false, 0.90);

  const ao = ctx.createRadialGradient(w * 0.50, cy + 3, R * 0.72, w * 0.50, cy + 3, R * 1.18);
  ao.addColorStop(0, 'rgba(38, 32, 22, 0.22)');
  ao.addColorStop(0.7, 'rgba(38, 32, 22, 0.08)');
  ao.addColorStop(1, 'rgba(38, 32, 22, 0)');
  ctx.fillStyle = ao;
  ctx.beginPath();
  ctx.ellipse(w * 0.50, cy + 3, R * 1.16, R * 1.14, 0, 0, Math.PI * 2);
  ctx.fill();

  drawBullionCoin(ctx, w * 0.50, cy - 2 + Math.sin(elapsed * 1.2) * 2.4, R * 1.04, 0.32 + sway + burst * 0.8, luster * 1.06, false, 1.0);
});
`,
      },
    ],
  },

  // =========================================================================
  // 8. KLANG — TACTILE VINYL TURNTABLE
  // =========================================================================
  {
    slug: 'app-klang-vinyl',
    section: 'app',
    titleZh: 'Klang · 触感黑胶唱机',
    titleEn: 'Klang · Tactile Vinyl Deck',
    summaryZh: '致敬 Dieter Rams 与 Braun 工业器物美学的暗黑四屏黑胶播放器，包含微纹唱盘与拉丝直臂、双声道 LED 峰值电平与五段实体均衡器、建筑摄影唱片箱架与同步歌词队列。',
    summaryEn: 'A Braun-inspired tactile dark Hi-Fi 4-screen vinyl deck featuring a photorealistic micro-groove platter & aluminum tonearm, stereo LED VU meter & 5-band hardware EQ, architectural album crate with peeking vinyl, and synced lyrics/queue.',
    tags: ['4 屏套系', '音频器物', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    accentColor: '#f25c19',
    params: [
      { key: 'accent', labelZh: '信号橙色', labelEn: 'Signal Orange', type: 'color', defaultValue: '#f25c19' },
      { key: 'warmth', labelZh: '模拟暖光', labelEn: 'Analog Glow', type: 'range', defaultValue: 1, min: 0.4, max: 1.6, step: 0.1 },
    ],
    designNotes: {
      intentZh: '以哑光阳极氧化黑铝机箱与 Braun 信号橙 LED 指示灯重现模拟黑胶唱机的机械仪式感，每次点按、旋转与推拉皆具物理阻尼。',
      intentEn: 'Reimagines Braun industrial Hi-Fi rituals with matte anodized obsidian aluminum, signal-orange LED indicators, and inertial mechanical controls.',
      useCasesZh: ['发烧级无损音乐与黑胶 App', '播客与数字音频播放器', 'Hi-Fi DAC 解码耳放硬件伴侣'],
      useCasesEn: ['Audiophile & lossless music players', 'Vinyl collection & playback apps', 'Hi-Fi DAC hardware companion UIs'],
      engineeringZh: ['Canvas 180g 黑胶微纹斜向各向异性反光与两色标签旋转', '22 段双声道 LED 峰值电平表与标尺五段实体推子'],
      engineeringEn: ['Canvas 180g vinyl micro-groove anisotropic sheen & two-tone spinning label', '22-segment stereo LED VU meter & ruled 5-band hardware faders'],
    },
    screens: [
      // 01 Turntable
      {
        index: '01',
        titleZh: '黑胶唱盘',
        titleEn: 'Turntable',
        subtitleZh: '微纹黑胶唱盘、可动拉丝唱臂与实体旋钮音量控制',
        subtitleEn: 'Spinning micro-groove vinyl platter, aluminum tonearm & rotary volume dial',
        html: `
<div class="klang-screen">
  ${buildIosStatusBar()}
  <header class="kd-top">
    <div class="kd-brand"><i class="kl-led"></i><span>klang.</span></div>
    <button id="rpmBtn" class="kd-rpm mono tactile"><i class="kl-led"></i><span id="rpmTxt">33.3 RPM</span></button>
  </header>

  <div class="kd-plinth">
    <canvas id="vinylCanvas"></canvas>
  </div>

  <div class="kd-time-row">
    <span class="mono" id="curTime">01:36</span>
    <div class="kd-mini-eq" id="kdEq"><i></i><i></i><i></i><i></i></div>
    <span class="mono">04:38</span>
  </div>

  <div class="kd-meta">
    <div>
      <div class="kd-title">Glass Pavilion</div>
      <div class="kd-art">Nils Frahm &amp; Co.</div>
    </div>
    <button id="favBtn" class="kd-fav on tactile" aria-label="Favorite">♥</button>
  </div>

  <div class="kd-trans">
    <div class="kd-tr-l">
      <button id="prevBtn" class="kd-sm-btn tactile" aria-label="Previous">
        <svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor"><rect x="3" y="3.5" width="1.8" height="9" rx="0.6"/><path d="M12.5 3.8L6.2 8l6.3 4.2z"/></svg>
      </button>
      <button id="playBtn" class="kd-play tactile" aria-label="Play Pause">
        <svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor"><rect x="3.5" y="2.8" width="3" height="10.4" rx="1"/><rect x="9.5" y="2.8" width="3" height="10.4" rx="1"/></svg>
      </button>
      <button id="nextBtn" class="kd-sm-btn tactile" aria-label="Next">
        <svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor"><rect x="11.2" y="3.5" width="1.8" height="9" rx="0.6"/><path d="M3.5 3.8L9.8 8l-6.3 4.2z"/></svg>
      </button>
    </div>
    <div class="kd-vol">
      <span class="mono" id="volTxt">74%</span>
      <canvas id="volKnob" width="96" height="96"></canvas>
    </div>
  </div>

  ${buildKlangDock(0)}
</div>`,
        css: `
${KLANG_THEME_CSS}
.kd-top {
  display: flex; align-items: center; justify-content: space-between;
  margin-top: 10px; margin-bottom: 62px; flex-shrink: 0;
}
.kd-brand {
  display: inline-flex; align-items: center; gap: 8px;
  font-size: 20px; font-weight: 700; letter-spacing: -0.025em;
}
.kd-rpm {
  display: inline-flex; align-items: center; gap: 7px;
  padding: 6px 12px; border-radius: 999px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  color: var(--app-muted); font-size: 11.5px; font-weight: 600;
}
.kd-plinth {
  position: relative; width: 100%; aspect-ratio: 1 / 0.96; max-height: 318px;
  border-radius: 26px; overflow: hidden;
  background: linear-gradient(155deg, #16171b 0%, #0e0f12 100%);
  border: 1px solid var(--app-line);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.06), 0 18px 36px rgba(0,0,0,0.48);
  margin-bottom: 16px; flex-shrink: 0;
}
#vinylCanvas { position: absolute; inset: 0; width: 100%; height: 100%; cursor: grab; touch-action: none; }
.kd-time-row {
  display: flex; align-items: center; justify-content: space-between;
  font-size: 11.5px; color: var(--app-muted); margin-bottom: 24px; flex-shrink: 0;
}
.kd-mini-eq { display: inline-flex; align-items: flex-end; gap: 2.5px; height: 13px; }
.kd-mini-eq i { width: 2.5px; height: 5px; border-radius: 1.5px; background: var(--kl-orange); }
.kd-meta {
  display: flex; align-items: center; justify-content: space-between;
  margin-top: auto; margin-bottom: 20px; flex-shrink: 0;
}
.kd-title { font-size: 22px; font-weight: 700; letter-spacing: -0.025em; line-height: 1.15; }
.kd-art { font-size: 13.5px; color: var(--app-muted); margin-top: 4px; }
.kd-fav {
  width: 40px; height: 40px; border-radius: 50%;
  background: var(--app-surface); border: 1px solid var(--app-line);
  color: var(--app-muted); font-size: 16px;
  display: inline-flex; align-items: center; justify-content: center;
}
.kd-fav.on { color: var(--kl-orange); border-color: rgba(242,92,25,0.36); background: rgba(242,92,25,0.08); }
.kd-trans {
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 20px; flex-shrink: 0;
}
.kd-tr-l { display: flex; align-items: center; gap: 12px; }
.kd-sm-btn {
  width: 40px; height: 40px; border-radius: 50%;
  background: var(--app-surface); border: 1px solid var(--app-line);
  color: var(--app-ink); font-size: 12px;
  display: inline-flex; align-items: center; justify-content: center;
}
.kd-play {
  width: 58px; height: 58px; border-radius: 50%; border: none;
  background: var(--kl-white); color: var(--kl-black);
  font-size: 16px; font-weight: 800;
  box-shadow: 0 8px 22px rgba(0,0,0,0.42);
  display: inline-flex; align-items: center; justify-content: center;
}
.kd-vol { display: flex; align-items: center; gap: 10px; font-size: 12.5px; font-weight: 700; color: var(--app-ink); }
#volKnob { width: 48px; height: 48px; cursor: ns-resize; touch-action: none; }
`,
        js: `
const canvas = document.getElementById('vinylCanvas');
const ctx = canvas.getContext('2d');
const volC = document.getElementById('volKnob');
const vctx = volC.getContext('2d');
const rpmBtn = document.getElementById('rpmBtn');
const rpmTxt = document.getElementById('rpmTxt');
const playBtn = document.getElementById('playBtn');
const favBtn = document.getElementById('favBtn');
const curTime = document.getElementById('curTime');
const volTxt = document.getElementById('volTxt');
const eqBars = Array.from(document.querySelectorAll('#kdEq i'));
const dockTabs = Array.from(document.querySelectorAll('.kl-tab'));

dockTabs.forEach((t) => {
  t.addEventListener('click', () => {
    dockTabs.forEach((el) => el.classList.toggle('active', el === t));
  });
});

let playing = true, rpm = 33.3, angle = 0.7, vel = 1.85, trackSec = 94;
let dragging = false, lastX = 0;
const armS = new FORMA.Spring(1, { stiffness: 120, damping: 18 });
const volS = new FORMA.Spring(0.74, { stiffness: 220, damping: 24 });

const KL_PAUSE = '<svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor"><rect x="3.5" y="2.8" width="3" height="10.4" rx="1"/><rect x="9.5" y="2.8" width="3" height="10.4" rx="1"/></svg>';
const KL_PLAY = '<svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor"><path d="M4.5 2.8L13 8l-8.5 5.2z"/></svg>';

rpmBtn.addEventListener('click', () => {
  rpm = rpm < 40 ? 45.0 : 33.3;
  rpmTxt.textContent = rpm.toFixed(1) + ' RPM';
});
playBtn.addEventListener('click', () => {
  playing = !playing;
  playBtn.innerHTML = playing ? KL_PAUSE : KL_PLAY;
  armS.set(playing ? 1 : 0);
});
favBtn.addEventListener('click', () => favBtn.classList.toggle('on'));
document.getElementById('prevBtn').addEventListener('click', () => { trackSec = Math.max(0, trackSec - 15); vel = -3; });
document.getElementById('nextBtn').addEventListener('click', () => { trackSec = (trackSec + 15) % 278; vel = 4; });

canvas.addEventListener('pointerdown', (e) => { dragging = true; lastX = e.clientX; canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const dx = e.clientX - lastX; lastX = e.clientX;
  angle += dx * 0.022; vel = dx * 0.09;
});
canvas.addEventListener('pointerup', () => { dragging = false; });

let vDown = false, vLastY = 0;
volC.addEventListener('pointerdown', (e) => { vDown = true; vLastY = e.clientY; volC.setPointerCapture(e.pointerId); });
volC.addEventListener('pointermove', (e) => {
  if (!vDown) return;
  const dy = vLastY - e.clientY; vLastY = e.clientY;
  volS.set(FORMA.clamp(volS.target + dy * 0.009, 0.05, 1));
});
volC.addEventListener('pointerup', () => { vDown = false; });

FORMA.createLoop(({ dt, elapsed }) => {
  const targetOmega = playing ? (rpm / 60) * Math.PI * 1.15 : 0;
  if (!dragging) {
    vel = FORMA.lerp(vel, targetOmega, 1 - Math.exp(-dt * 4));
    angle += vel * dt;
  }
  if (playing) trackSec = (trackSec + dt) % 278;
  const mm = String(Math.floor(trackSec / 60)).padStart(2, '0');
  const ss = String(Math.floor(trackSec % 60)).padStart(2, '0');
  curTime.textContent = mm + ':' + ss;

  const armPos = armS.step(dt);
  const vv = FORMA.clamp(volS.step(dt), 0.05, 1);
  volTxt.textContent = Math.round(vv * 100) + '%';

  eqBars.forEach((b, i) => {
    const h = playing ? (4 + Math.abs(Math.sin(elapsed * (4.6 + i * 1.2) + i * 0.9)) * 9) : 3;
    b.style.height = h.toFixed(1) + 'px';
  });

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const acc = FORMA.params.accent || '#f25c19';
  const r = canvas.getBoundingClientRect();
  const w = Math.max(r.width, 300), h = Math.max(r.height, 280);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const cx = w * 0.47, cy = h * 0.51;
  const R = Math.min(w, h) * 0.415;

  const rivets = [[18, 18], [w - 18, 18], [18, h - 18], [w - 18, h - 18]];
  rivets.forEach(([rx, ry]) => {
    ctx.fillStyle = 'rgba(255,255,255,0.065)';
    ctx.beginPath(); ctx.arc(rx, ry, 2.8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.58)';
    ctx.beginPath(); ctx.arc(rx, ry, 1.4, 0, Math.PI * 2); ctx.fill();
  });

  ctx.fillStyle = '#060608';
  ctx.beginPath(); ctx.arc(cx, cy, R + 9.5, 0, Math.PI * 2); ctx.fill();

  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(cx, cy, R + 7.5, 0, Math.PI * 2); ctx.stroke();

  const rimGlow = ctx.createLinearGradient(cx, cy - R, cx + R, cy + R * 0.35);
  rimGlow.addColorStop(0, 'rgba(242,92,25,0.68)');
  rimGlow.addColorStop(0.55, 'rgba(242,92,25,0.44)');
  rimGlow.addColorStop(1, 'rgba(242,92,25,0)');
  ctx.strokeStyle = rimGlow;
  ctx.lineWidth = 2.0;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(cx, cy, R + 7.5, -Math.PI * 0.54, Math.PI * 0.22);
  ctx.stroke();

  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
  if (typeof ctx.createConicGradient === 'function') {
    const cg = ctx.createConicGradient(-1.58, cx, cy);
    cg.addColorStop(0.00, '#5a606a');
    cg.addColorStop(0.07, '#343840');
    cg.addColorStop(0.16, '#0d0e11');
    cg.addColorStop(0.28, '#07080a');
    cg.addColorStop(0.42, '#1c1e23');
    cg.addColorStop(0.50, '#525861');
    cg.addColorStop(0.57, '#2d3138');
    cg.addColorStop(0.67, '#0b0c0e');
    cg.addColorStop(0.79, '#07080a');
    cg.addColorStop(0.92, '#22252b');
    cg.addColorStop(1.00, '#5a606a');
    ctx.fillStyle = cg;
    ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
  } else {
    ctx.fillStyle = '#0c0d10';
    ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
  }
  const vig = ctx.createRadialGradient(cx, cy, R * 0.30, cx, cy, R);
  vig.addColorStop(0, 'rgba(6,7,9,0.72)');
  vig.addColorStop(0.22, 'rgba(6,7,9,0.18)');
  vig.addColorStop(0.78, 'rgba(6,7,9,0.10)');
  vig.addColorStop(1, 'rgba(4,5,7,0.75)');
  ctx.fillStyle = vig;
  ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
  ctx.restore();

  for (let gr = R * 0.37; gr < R - 2; gr += 2.6) {
    ctx.strokeStyle = gr % 7.8 < 2.6 ? 'rgba(255,255,255,0.085)' : 'rgba(0,0,0,0.34)';
    ctx.lineWidth = 0.7;
    ctx.beginPath(); ctx.arc(cx, cy, gr, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 0.8;
  ctx.beginPath(); ctx.arc(cx, cy, R * 0.37, 0, Math.PI * 2); ctx.stroke();

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  const lr = R * 0.31;
  ctx.fillStyle = '#1b1b1f';
  ctx.beginPath(); ctx.arc(0, 0, lr, 0, Math.PI * 2); ctx.fill();

  const lblG = ctx.createLinearGradient(-lr, -lr, lr, lr);
  lblG.addColorStop(0, '#f46a22');
  lblG.addColorStop(1, '#c9430c');
  ctx.fillStyle = lblG;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, lr, -Math.PI * 0.85, -Math.PI * 0.25); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, lr, Math.PI * 0.15, Math.PI * 0.75); ctx.closePath(); ctx.fill();

  ctx.strokeStyle = 'rgba(0,0,0,0.48)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, 0, lr * 0.56, 0, Math.PI * 2); ctx.stroke();

  ctx.strokeStyle = 'rgba(255,255,255,0.10)';
  ctx.lineWidth = 0.9;
  ctx.beginPath(); ctx.arc(0, 0, lr - 0.5, 0, Math.PI * 2); ctx.stroke();

  ctx.fillStyle = '#09090b';
  ctx.beginPath(); ctx.arc(0, 0, 6.8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#b4b4bc';
  ctx.beginPath(); ctx.arc(0, 0, 2.6, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  const px = w - 38, py = 40;
  const gBase = ctx.createRadialGradient(px - 5, py - 5, 2, px, py, 21);
  gBase.addColorStop(0, '#6a6d76');
  gBase.addColorStop(0.52, '#2c2d33');
  gBase.addColorStop(1, '#111216');
  ctx.fillStyle = gBase;
  ctx.beginPath(); ctx.arc(px, py, 20.5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(0,0,0,0.55)';
  ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(px, py, 14, 0, Math.PI * 2); ctx.stroke();

  const armA = FORMA.lerp(0.06, 0.38, armPos);
  ctx.save();
  ctx.translate(px, py);
  ctx.rotate(armA);
  ctx.strokeStyle = 'rgba(0,0,0,0.52)';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(2.5, 2.5); ctx.lineTo(2.5, R * 1.15); ctx.stroke();

  const armG = ctx.createLinearGradient(-2.5, 0, 2.5, 0);
  armG.addColorStop(0, '#a1a1aa');
  armG.addColorStop(0.5, '#f4f4f5');
  armG.addColorStop(1, '#71717a');
  ctx.strokeStyle = armG;
  ctx.lineWidth = 3.4;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(0, R * 1.14); ctx.stroke();

  ctx.fillStyle = '#e4e4e7';
  ctx.beginPath(); ctx.arc(0, 0, 5.5, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = '#1f2026';
  ctx.strokeStyle = 'rgba(255,255,255,0.20)';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.roundRect(-6, R * 1.06, 12, 24, 3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = acc;
  ctx.fillRect(-3.2, R * 1.16, 6.4, 3.2);
  ctx.restore();

  const kw = 48, kh = 48;
  if (volC.width !== Math.round(kw * dpr) || volC.height !== Math.round(kh * dpr)) {
    volC.width = Math.round(kw * dpr); volC.height = Math.round(kh * dpr);
  }
  vctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  vctx.clearRect(0, 0, kw, kh);
  const kcx = 24, kcy = 24, st = Math.PI * 0.75, sp = Math.PI * 1.5;
  vctx.strokeStyle = 'rgba(255,255,255,0.1)';
  vctx.lineWidth = 2.6;
  vctx.beginPath(); vctx.arc(kcx, kcy, 20, st, st + sp); vctx.stroke();
  vctx.strokeStyle = acc;
  vctx.lineCap = 'round';
  vctx.beginPath(); vctx.arc(kcx, kcy, 20, st, st + vv * sp); vctx.stroke();
  vctx.fillStyle = '#1b1c22';
  vctx.beginPath(); vctx.arc(kcx, kcy, 15.5, 0, Math.PI * 2); vctx.fill();
  const ka = st + vv * sp;
  vctx.strokeStyle = acc;
  vctx.lineWidth = 2.1;
  vctx.beginPath();
  vctx.moveTo(kcx + Math.cos(ka) * 5.5, kcy + Math.sin(ka) * 5.5);
  vctx.lineTo(kcx + Math.cos(ka) * 12.5, kcy + Math.sin(ka) * 12.5);
  vctx.stroke();
});
`,
      },
      // 02 Analog EQ
      {
        index: '02',
        titleZh: '模拟均衡',
        titleEn: 'Analog EQ',
        subtitleZh: '双声道 LED 峰值电平表、四预设与五段标尺实体推子',
        subtitleEn: 'Stereo 22-LED peak VU meter, 4 curve presets & ruled 5-band tactile faders',
        html: `
<div class="klang-screen">
  ${buildIosStatusBar()}
  <header class="ke-top">
    <button class="ke-back tactile" aria-label="Back">‹</button>
    <div class="ke-title">Analog EQ</div>
    <span style="width:34px"></span>
  </header>

  <div class="ke-vu-card">
    <div class="ke-vu-row"><span class="mono">L</span><div class="ke-leds" id="vuL"></div></div>
    <div class="ke-vu-row"><span class="mono">R</span><div class="ke-leds" id="vuR"></div></div>
  </div>

  <div class="ke-presets">
    <button class="ke-pre tactile" data-p="0">Flat</button>
    <button class="ke-pre tactile active" data-p="1">Warm</button>
    <button class="ke-pre tactile" data-p="2">Night</button>
    <button class="ke-pre tactile" data-p="3">Club</button>
  </div>

  <div class="ke-bank">
    <div class="ke-col" data-b="0">
      <span class="ke-db mono" id="db0">+2.5</span>
      <div class="ke-slot tactile"><div class="ke-ticks"></div><div class="ke-glow" id="gl0"></div><div class="ke-cap" id="cp0"><i></i></div></div>
      <span class="ke-hz mono">60Hz</span>
    </div>
    <div class="ke-col" data-b="1">
      <span class="ke-db mono" id="db1">+1.0</span>
      <div class="ke-slot tactile"><div class="ke-ticks"></div><div class="ke-glow" id="gl1"></div><div class="ke-cap" id="cp1"><i></i></div></div>
      <span class="ke-hz mono">250Hz</span>
    </div>
    <div class="ke-col" data-b="2">
      <span class="ke-db mono" id="db2">-0.5</span>
      <div class="ke-slot tactile"><div class="ke-ticks"></div><div class="ke-glow" id="gl2"></div><div class="ke-cap" id="cp2"><i></i></div></div>
      <span class="ke-hz mono">1kHz</span>
    </div>
    <div class="ke-col" data-b="3">
      <span class="ke-db mono" id="db3">+1.5</span>
      <div class="ke-slot tactile"><div class="ke-ticks"></div><div class="ke-glow" id="gl3"></div><div class="ke-cap" id="cp3"><i></i></div></div>
      <span class="ke-hz mono">4kHz</span>
    </div>
    <div class="ke-col" data-b="4">
      <span class="ke-db mono" id="db4">+3.0</span>
      <div class="ke-slot tactile"><div class="ke-ticks"></div><div class="ke-glow" id="gl4"></div><div class="ke-cap" id="cp4"><i></i></div></div>
      <span class="ke-hz mono">12kHz</span>
    </div>
  </div>

  <div class="ke-foot">
    <div class="ke-f-l">
      <canvas id="eqKnob" width="108" height="108"></canvas>
      <div>
        <div class="ke-f-pct tabular" id="eqPct">74%</div>
        <div class="ke-f-sub">Glass Pavilion</div>
      </div>
    </div>
    <div class="ke-spin"><i class="kl-led"></i><span>Spinning</span></div>
  </div>

  ${buildKlangDock(1)}
</div>`,
        css: `
${KLANG_THEME_CSS}
.ke-top {
  display: flex; align-items: center; justify-content: space-between;
  margin-top: 10px; margin-bottom: 18px; flex-shrink: 0;
}
.ke-back {
  width: 34px; height: 34px; border-radius: 50%;
  background: var(--app-surface); border: 1px solid var(--app-line);
  color: var(--app-muted); font-size: 19px;
  display: inline-flex; align-items: center; justify-content: center;
}
.ke-title { font-size: 17.5px; font-weight: 700; letter-spacing: -0.015em; }
.ke-vu-card {
  padding: 16px 15px; border-radius: 18px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  display: flex; flex-direction: column; gap: 9px;
  margin-bottom: 16px; flex-shrink: 0;
}
.ke-vu-row { display: flex; align-items: center; gap: 10px; }
.ke-vu-row span { font-size: 11px; color: var(--app-muted); width: 12px; }
.ke-leds { flex: 1; display: grid; grid-template-columns: repeat(22, 1fr); gap: 3px; }
.ke-leds i {
  height: 10px; border-radius: 2px; background: rgba(255,255,255,0.08);
  transition: background-color 60ms linear;
}
.ke-leds i.lit { background: #e8e9ee; }
.ke-leds i.hot { background: var(--kl-orange); box-shadow: 0 0 7px var(--kl-orange); }
.ke-presets {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px;
  margin-bottom: 16px; flex-shrink: 0;
}
.ke-pre {
  padding: 10px 6px; border-radius: 999px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  color: var(--app-muted); font-size: 12.5px; font-weight: 600;
}
.ke-pre.active { background: var(--kl-white); color: var(--kl-black); border-color: transparent; font-weight: 700; }
.ke-bank {
  flex: 0 0 auto; height: 296px;
  display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px;
  padding: 18px 12px 16px; border-radius: 22px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  margin-bottom: 16px;
}
.ke-col { display: flex; flex-direction: column; align-items: center; gap: 11px; }
.ke-db { font-size: 11.5px; font-weight: 700; color: var(--app-ink); opacity: 0.9; }
.ke-hz { font-size: 11px; color: var(--app-muted); }
.ke-slot {
  position: relative; flex: 1; width: 44px; touch-action: none;
  display: flex; align-items: center; justify-content: center;
}
.ke-slot::before {
  content: ""; position: absolute; top: 4px; bottom: 4px; width: 4px;
  border-radius: 999px; background: #09090b;
  box-shadow: inset 0 0 3px rgba(0,0,0,0.9);
}
.ke-ticks {
  position: absolute; inset: 10px 4px; pointer-events: none;
  background-image:
    repeating-linear-gradient(to bottom, rgba(255,255,255,0.12) 0 1px, transparent 1px 16px);
  mask-image: linear-gradient(90deg, #000 0 8px, transparent 8px 28px, #000 28px 100%);
  -webkit-mask-image: linear-gradient(90deg, #000 0 8px, transparent 8px 28px, #000 28px 100%);
}
.ke-glow {
  position: absolute; width: 2.8px; border-radius: 999px;
  background: var(--kl-orange); box-shadow: 0 0 4px rgba(242,92,25,0.5);
  pointer-events: none;
}
.ke-cap {
  position: absolute; left: 50%; width: 34px; height: 19px; border-radius: 5px;
  transform: translate(-50%, 50%);
  background: linear-gradient(180deg, #3a3d46 0%, #202229 48%, #131419 100%);
  border: 0.9px solid rgba(255,255,255,0.16);
  border-top-color: rgba(255,255,255,0.28);
  box-shadow: 0 6px 14px rgba(0,0,0,0.72), inset 0 1px 0 rgba(255,255,255,0.12);
  display: flex; align-items: center; justify-content: center;
  pointer-events: none;
}
.ke-cap i {
  width: 18px; height: 2px; border-radius: 1px;
  background: var(--kl-orange); box-shadow: 0 0 4px rgba(242,92,25,0.8);
}
.ke-foot {
  display: flex; align-items: center; justify-content: space-between;
  padding: 15px 16px; border-radius: 22px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  margin-bottom: 16px; flex-shrink: 0;
}
.ke-f-l { display: flex; align-items: center; gap: 14px; }
#eqKnob { width: 54px; height: 54px; cursor: ns-resize; touch-action: none; }
.ke-f-pct { font-size: 20px; font-weight: 700; line-height: 1.1; }
.ke-f-sub { font-size: 12px; color: var(--app-muted); margin-top: 2px; }
.ke-spin {
  display: inline-flex; align-items: center; gap: 7px;
  padding: 8px 14px; border-radius: 999px;
  background: var(--app-surface-2); border: 1px solid var(--app-line);
  font-size: 12px; font-weight: 600; color: var(--app-ink);
}
`,
        js: `
const vuL = document.getElementById('vuL');
const vuR = document.getElementById('vuR');
const eqKnob = document.getElementById('eqKnob');
const kctx = eqKnob.getContext('2d');
const eqPct = document.getElementById('eqPct');
const dockTabs = Array.from(document.querySelectorAll('.kl-tab'));

dockTabs.forEach((t) => {
  t.addEventListener('click', () => {
    dockTabs.forEach((el) => el.classList.toggle('active', el === t));
  });
});

for (let i = 0; i < 22; i++) {
  vuL.appendChild(document.createElement('i'));
  vuR.appendChild(document.createElement('i'));
}
const ledsL = Array.from(vuL.children);
const ledsR = Array.from(vuR.children);

const PRESETS = [
  [0.50, 0.50, 0.50, 0.50, 0.50],
  [0.71, 0.58, 0.46, 0.625, 0.75],
  [0.64, 0.54, 0.42, 0.38, 0.34],
  [0.84, 0.70, 0.44, 0.66, 0.78]
];
const bands = PRESETS[1].map((v) => new FORMA.Spring(v, { stiffness: 220, damping: 24 }));
const gainS = new FORMA.Spring(0.74, { stiffness: 220, damping: 24 });
const idle = FORMA.createIdleController(stage, 3800);

document.querySelectorAll('.ke-pre').forEach((btn) => {
  btn.addEventListener('click', () => {
    idle.markInput();
    document.querySelectorAll('.ke-pre').forEach((b) => b.classList.toggle('active', b === btn));
    const arr = PRESETS[Number(btn.dataset.p)];
    arr.forEach((v, i) => bands[i].set(v));
  });
});

document.querySelectorAll('.ke-col').forEach((col) => {
  const i = Number(col.dataset.b);
  const slot = col.querySelector('.ke-slot');
  let down = false;
  const setFrom = (e) => {
    const r = slot.getBoundingClientRect();
    bands[i].set(FORMA.clamp(1 - (e.clientY - r.top) / Math.max(r.height, 1), 0.08, 0.92));
  };
  slot.addEventListener('pointerdown', (e) => { down = true; slot.setPointerCapture(e.pointerId); idle.markInput(); setFrom(e); });
  slot.addEventListener('pointermove', (e) => { if (down) setFrom(e); });
  slot.addEventListener('pointerup', () => { down = false; });
});

let kDown = false, kLastY = 0;
eqKnob.addEventListener('pointerdown', (e) => { kDown = true; kLastY = e.clientY; eqKnob.setPointerCapture(e.pointerId); idle.markInput(); });
eqKnob.addEventListener('pointermove', (e) => {
  if (!kDown) return;
  const dy = kLastY - e.clientY; kLastY = e.clientY;
  gainS.set(FORMA.clamp(gainS.target + dy * 0.008, 0.05, 1));
});
eqKnob.addEventListener('pointerup', () => { kDown = false; });

FORMA.createLoop(({ dt, elapsed }) => {
  const vals = bands.map((b) => FORMA.clamp(b.step(dt), 0.08, 0.92));
  vals.forEach((v, i) => {
    const db = (v - 0.5) * 12;
    document.getElementById('db' + i).textContent = (db >= 0 ? '+' : '') + db.toFixed(1);
    const pct = v * 100;
    document.getElementById('cp' + i).style.bottom = pct.toFixed(1) + '%';
    const gl = document.getElementById('gl' + i);
    const lo = Math.min(50, pct), hi = Math.max(50, pct);
    gl.style.bottom = lo.toFixed(1) + '%';
    gl.style.height = Math.max(2, hi - lo).toFixed(1) + '%';
  });

  const lvlL = Math.round(13 + Math.sin(elapsed * 4.8) * 3.2 + Math.cos(elapsed * 8.3) * 1.8);
  const lvlR = Math.round(12 + Math.sin(elapsed * 4.5 + 0.7) * 3.0 + Math.cos(elapsed * 7.6 + 1.1) * 1.6);
  ledsL.forEach((el, i) => {
    el.className = i < lvlL ? (i >= 15 ? 'hot' : 'lit') : '';
  });
  ledsR.forEach((el, i) => {
    el.className = i < lvlR ? (i >= 15 ? 'hot' : 'lit') : '';
  });

  const gv = FORMA.clamp(gainS.step(dt), 0.05, 1);
  eqPct.textContent = Math.round(gv * 100) + '%';
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const acc = FORMA.params.accent || '#f25c19';
  const kw = 54, kh = 54;
  if (eqKnob.width !== Math.round(kw * dpr) || eqKnob.height !== Math.round(kh * dpr)) {
    eqKnob.width = Math.round(kw * dpr); eqKnob.height = Math.round(kh * dpr);
  }
  kctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  kctx.clearRect(0, 0, kw, kh);
  const cx = 27, cy = 27, st = Math.PI * 0.75, sp = Math.PI * 1.5;
  kctx.strokeStyle = 'rgba(255,255,255,0.1)'; kctx.lineWidth = 2.6;
  kctx.beginPath(); kctx.arc(cx, cy, 22, st, st + sp); kctx.stroke();
  kctx.strokeStyle = acc; kctx.lineCap = 'round';
  kctx.beginPath(); kctx.arc(cx, cy, 22, st, st + gv * sp); kctx.stroke();
  kctx.fillStyle = '#1b1c22';
  kctx.beginPath(); kctx.arc(cx, cy, 17, 0, Math.PI * 2); kctx.fill();
  const a = st + gv * sp;
  kctx.strokeStyle = acc; kctx.lineWidth = 2.2;
  kctx.beginPath();
  kctx.moveTo(cx + Math.cos(a) * 6, cy + Math.sin(a) * 6);
  kctx.lineTo(cx + Math.cos(a) * 14, cy + Math.sin(a) * 14);
  kctx.stroke();
});
`,
      },
      // 03 Vinyl Crate
      {
        index: '03',
        titleZh: '唱片箱架',
        titleEn: 'Vinyl Crate',
        subtitleZh: '建筑光影唱片封套、侧探旋转黑胶与四张发烧压片列表',
        subtitleEn: 'Architectural album sleeve with peeking spinning vinyl & 4-record crate list',
        html: `
<div class="klang-screen">
  ${buildIosStatusBar()}
  <header class="kc-top">
    <div class="kc-title">Vinyl Crate</div>
  </header>

  <div class="kc-hero">
    <canvas id="crateCanvas"></canvas>
  </div>

  <div class="kc-sel-row">
    <b id="selTitle">Glass Pavilion</b>
    <span class="mono" id="selDur">04:38</span>
  </div>

  <div class="kc-act-row">
    <button id="spinBtn" class="kc-spin-pill tactile"><i class="kl-led"></i><span id="spinTxt">Spinning on Platter</span></button>
    <button id="nextRec" class="kc-go tactile" aria-label="Next record">›</button>
  </div>

  <div class="kc-list" id="kcList">
    <button class="kc-row tactile active" data-i="0">
      <span class="kc-th th-0"></span>
      <div class="kc-rmeta"><b>Glass Pavilion</b><small>Nils Frahm &amp; Co.</small></div>
      <div class="kc-rdur mono"><i class="kl-led"></i><span>04:38</span></div>
    </button>
    <button class="kc-row tactile" data-i="1">
      <span class="kc-th th-1"></span>
      <div class="kc-rmeta"><b>Koto in Rain</b><small>Ryuichi Studio</small></div>
      <div class="kc-rdur mono"><i class="kl-led"></i><span>05:12</span></div>
    </button>
    <button class="kc-row tactile" data-i="2">
      <span class="kc-th th-2"></span>
      <div class="kc-rmeta"><b>Nocturne 09</b><small>Braun Tape Lab</small></div>
      <div class="kc-rdur mono"><i class="kl-led"></i><span>03:54</span></div>
    </button>
    <button class="kc-row tactile" data-i="3">
      <span class="kc-th th-3"></span>
      <div class="kc-rmeta"><b>Sub-Zero Drift</b><small>Klangwerk Berlin</small></div>
      <div class="kc-rdur mono"><i class="kl-led"></i><span>06:05</span></div>
    </button>
  </div>

  ${buildKlangDock(2)}
</div>`,
        css: `
${KLANG_THEME_CSS}
.kc-top { margin-top: 10px; margin-bottom: 22px; flex-shrink: 0; }
.kc-title { font-size: 20px; font-weight: 700; letter-spacing: -0.025em; }
.kc-hero {
  position: relative; height: 236px; flex-shrink: 0;
  margin: 0 -2px 26px;
}
#crateCanvas { width: 100%; height: 100%; cursor: pointer; }
.kc-sel-row {
  display: flex; align-items: baseline; justify-content: space-between;
  margin-bottom: 14px; flex-shrink: 0;
}
.kc-sel-row b { font-size: 19px; font-weight: 700; letter-spacing: -0.02em; }
.kc-sel-row span { font-size: 12.5px; color: var(--app-muted); }
.kc-act-row { display: flex; gap: 10px; margin-bottom: 16px; flex-shrink: 0; }
.kc-spin-pill {
  flex: 1; height: 48px; border-radius: 999px;
  background: var(--app-surface-2); border: 1px solid var(--app-line);
  color: var(--app-ink); font-size: 13.5px; font-weight: 600;
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
}
.kc-go {
  width: 48px; height: 48px; border-radius: 50%; flex-shrink: 0;
  background: var(--app-surface); border: 1px solid var(--app-line);
  color: var(--app-muted); font-size: 20px;
  display: inline-flex; align-items: center; justify-content: center;
}
.kc-list { flex: 1; display: flex; flex-direction: column; gap: 6px; margin-bottom: 12px; }
.kc-row {
  border: 1px solid transparent; background: transparent; color: var(--app-ink);
  display: flex; align-items: center; gap: 12px;
  padding: 9px 11px; border-radius: 16px; text-align: left;
}
.kc-row.active { background: var(--app-surface); border-color: var(--app-line); }
.kc-th {
  width: 36px; height: 36px; border-radius: 9px; flex-shrink: 0;
  border: 0.75px solid rgba(255,255,255,0.12);
}
.th-0 { background: radial-gradient(circle at 68% 66%, rgba(226,118,46,0.72), transparent 52%), linear-gradient(135deg, #272b2f 0%, #1d282e 55%, #111417 100%); }
.th-1 { background: radial-gradient(circle at 60% 45%, rgba(122,165,194,0.35), transparent 56%), linear-gradient(135deg, #1b2026 0%, #242f38 58%, #0e1114 100%); }
.th-2 { background: radial-gradient(circle at 48% 58%, rgba(210,140,78,0.42), transparent 54%), linear-gradient(135deg, #241e19 0%, #332922 55%, #12100e 100%); }
.th-3 { background: radial-gradient(circle at 52% 40%, rgba(168,192,214,0.35), transparent 55%), linear-gradient(135deg, #171a1f 0%, #28313a 58%, #0d0f12 100%); }
.kc-rmeta { flex: 1; min-width: 0; }
.kc-rmeta b { display: block; font-size: 14px; font-weight: 600; line-height: 1.2; }
.kc-rmeta small { display: block; font-size: 11.5px; color: var(--app-muted); margin-top: 2px; }
.kc-rdur { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; color: var(--app-muted); }
.kc-rdur .kl-led { opacity: 0; }
.kc-row.active .kc-rdur .kl-led { opacity: 1; }
`,
        js: `
const canvas = document.getElementById('crateCanvas');
const ctx = canvas.getContext('2d');
const selTitle = document.getElementById('selTitle');
const selDur = document.getElementById('selDur');
const spinTxt = document.getElementById('spinTxt');
const rows = Array.from(document.querySelectorAll('.kc-row'));
const dockTabs = Array.from(document.querySelectorAll('.kl-tab'));

dockTabs.forEach((t) => {
  t.addEventListener('click', () => {
    dockTabs.forEach((el) => el.classList.toggle('active', el === t));
  });
});

const RECORDS = [
  { title: 'Glass Pavilion', dur: '04:38', wall: '#2c3135', glass: '#36525c', beam: '#e86f24', lbl: '#f25c19' },
  { title: 'Koto in Rain', dur: '05:12', wall: '#1f2830', glass: '#3a576d', beam: '#7db5d8', lbl: '#38bdf8' },
  { title: 'Nocturne 09', dur: '03:54', wall: '#2d241d', glass: '#584434', beam: '#e79e54', lbl: '#f59e0b' },
  { title: 'Sub-Zero Drift', dur: '06:05', wall: '#1d2228', glass: '#4c5f72', beam: '#b6cce0', lbl: '#94a3b8' }
];
let active = 0;
let vinylAngle = 0;
const peekS = new FORMA.Spring(1, { stiffness: 160, damping: 20 });

function selectRec(i) {
  active = i % RECORDS.length;
  rows.forEach((r, idx) => r.classList.toggle('active', idx === active));
  selTitle.textContent = RECORDS[active].title;
  selDur.textContent = RECORDS[active].dur;
  spinTxt.textContent = 'Spinning on Platter';
  peekS.snap(0.45);
  peekS.set(1);
}

rows.forEach((r) => r.addEventListener('click', () => selectRec(Number(r.dataset.i))));
document.getElementById('nextRec').addEventListener('click', () => selectRec(active + 1));
document.getElementById('spinBtn').addEventListener('click', () => {
  peekS.impulse(2.5);
  spinTxt.textContent = 'Cued on Direct-Drive ✓';
  setTimeout(() => { spinTxt.textContent = 'Spinning on Platter'; }, 1300);
});
canvas.addEventListener('click', () => selectRec(active + 1));

FORMA.createLoop(({ dt }) => {
  vinylAngle += dt * 1.65;
  const peek = FORMA.clamp(peekS.step(dt), 0.3, 1.12);

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const r = canvas.getBoundingClientRect();
  const w = Math.max(r.width, 320), h = Math.max(r.height, 220);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const rec = RECORDS[active];
  const sq = Math.min(h - 10, w * 0.68);
  const sx = 4, sy = (h - sq) / 2;

  const vR = sq * 0.48;
  const vcx = sx + sq * (0.68 + 0.34 * peek);
  const vcy = sy + sq / 2;

  ctx.save();
  ctx.beginPath(); ctx.arc(vcx, vcy, vR, 0, Math.PI * 2); ctx.clip();
  if (typeof ctx.createConicGradient === 'function') {
    const vcg = ctx.createConicGradient(-1.1, vcx, vcy);
    vcg.addColorStop(0.0, '#0a0b0d');
    vcg.addColorStop(0.14, '#454951');
    vcg.addColorStop(0.24, '#181a1e');
    vcg.addColorStop(0.50, '#090a0c');
    vcg.addColorStop(0.64, '#3a3e46');
    vcg.addColorStop(0.76, '#141519');
    vcg.addColorStop(1.0, '#0a0b0d');
    ctx.fillStyle = vcg;
    ctx.fillRect(vcx - vR, vcy - vR, vR * 2, vR * 2);
  } else {
    ctx.fillStyle = '#0d0e11';
    ctx.fillRect(vcx - vR, vcy - vR, vR * 2, vR * 2);
  }
  ctx.restore();

  for (let gr = vR * 0.38; gr < vR - 2; gr += 2.8) {
    ctx.strokeStyle = gr % 5.6 < 2.8 ? 'rgba(255,255,255,0.085)' : 'rgba(0,0,0,0.35)';
    ctx.lineWidth = 0.7;
    ctx.beginPath(); ctx.arc(vcx, vcy, gr, 0, Math.PI * 2); ctx.stroke();
  }

  ctx.save();
  ctx.translate(vcx, vcy);
  ctx.rotate(vinylAngle);
  ctx.fillStyle = '#18181b';
  ctx.beginPath(); ctx.arc(0, 0, vR * 0.34, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = rec.lbl;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, vR * 0.34, -0.7, 0.9); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, vR * 0.34, Math.PI - 0.7, Math.PI + 0.9); ctx.closePath(); ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.75)';
  ctx.shadowBlur = 28;
  ctx.shadowOffsetX = 10;
  ctx.beginPath();
  ctx.roundRect(sx, sy, sq, sq, 12);
  ctx.fillStyle = '#121417';
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(sx, sy, sq, sq, 12);
  ctx.clip();

  // Overcast Nordic twilight sky behind brutalist roofline
  const sky = ctx.createLinearGradient(sx, sy, sx + sq, sy + sq * 0.35);
  sky.addColorStop(0, '#506478');
  sky.addColorStop(0.5, '#7c8e9e');
  sky.addColorStop(1, '#263440');
  ctx.fillStyle = sky;
  ctx.fillRect(sx, sy, sq, sq);

  // Angled weathered board-formed concrete pavilion monolith (left 54%)
  const wallG = ctx.createLinearGradient(sx, sy, sx + sq * 0.56, sy + sq * 0.78);
  wallG.addColorStop(0, '#3e4144');
  wallG.addColorStop(0.42, '#2b2e31');
  wallG.addColorStop(0.78, '#1d2023');
  wallG.addColorStop(1, '#121417');
  ctx.fillStyle = wallG;
  ctx.beginPath();
  ctx.moveTo(sx, sy);
  ctx.lineTo(sx + sq * 0.24, sy);
  ctx.lineTo(sx + sq * 0.54, sy + sq * 0.14);
  ctx.lineTo(sx + sq * 0.54, sy + sq * 0.80);
  ctx.lineTo(sx, sy + sq * 0.86);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(0,0,0,0.28)';
  ctx.lineWidth = 0.9;
  for (let row = 1; row <= 3; row++) {
    const ry = sy + sq * (row * 0.21);
    ctx.beginPath();
    ctx.moveTo(sx, ry + 3);
    ctx.lineTo(sx + sq * 0.54, ry - 1);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(sx + sq * 0.27, sy + sq * 0.04);
  ctx.lineTo(sx + sq * 0.27, sy + sq * 0.83);
  ctx.stroke();

  // Smoked architectural glass pavilion corridor (right 46%)
  const glG = ctx.createLinearGradient(sx + sq * 0.54, sy, sx + sq, sy + sq * 0.85);
  glG.addColorStop(0, rec.glass);
  glG.addColorStop(0.45, '#22353d');
  glG.addColorStop(0.85, '#131b20');
  glG.addColorStop(1, '#0c1013');
  ctx.fillStyle = glG;
  ctx.beginPath();
  ctx.moveTo(sx + sq * 0.54, sy + sq * 0.14);
  ctx.lineTo(sx + sq * 0.84, sy);
  ctx.lineTo(sx + sq, sy);
  ctx.lineTo(sx + sq, sy + sq * 0.88);
  ctx.lineTo(sx + sq * 0.54, sy + sq * 0.80);
  ctx.closePath();
  ctx.fill();

  const shaft = ctx.createRadialGradient(sx + sq * 0.64, sy + sq * 0.68, 3, sx + sq * 0.64, sy + sq * 0.56, sq * 0.36);
  shaft.addColorStop(0, rec.beam + 'd4');
  shaft.addColorStop(0.32, rec.beam + '72');
  shaft.addColorStop(0.68, rec.beam + '24');
  shaft.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = shaft;
  ctx.fillRect(sx + sq * 0.54, sy + sq * 0.14, sq * 0.38, sq * 0.70);

  const glow = ctx.createRadialGradient(sx + sq * 0.62, sy + sq * 0.74, 3, sx + sq * 0.62, sy + sq * 0.68, sq * 0.44);
  glow.addColorStop(0, rec.beam + '9c');
  glow.addColorStop(0.38, rec.beam + '38');
  glow.addColorStop(0.75, rec.beam + '12');
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(sx + sq * 0.20, sy + sq * 0.18, sq * 0.80, sq * 0.82);

  ctx.strokeStyle = 'rgba(8,10,12,0.82)';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(sx + sq * 0.54, sy + sq * 0.14); ctx.lineTo(sx + sq * 0.54, sy + sq * 0.80);
  ctx.moveTo(sx + sq * 0.78, sy + sq * 0.03); ctx.lineTo(sx + sq * 0.78, sy + sq * 0.84);
  ctx.stroke();

  const flG = ctx.createLinearGradient(sx, sy + sq * 0.78, sx, sy + sq);
  flG.addColorStop(0, '#14171a');
  flG.addColorStop(1, '#090a0c');
  ctx.fillStyle = flG;
  ctx.beginPath();
  ctx.moveTo(sx, sy + sq * 0.86);
  ctx.lineTo(sx + sq * 0.54, sy + sq * 0.80);
  ctx.lineTo(sx + sq, sy + sq * 0.88);
  ctx.lineTo(sx + sq, sy + sq);
  ctx.lineTo(sx, sy + sq);
  ctx.closePath();
  ctx.fill();

  const bm = ctx.createLinearGradient(sx + sq * 0.68, sy + sq * 0.79, sx + sq * 0.02, sy + sq * 0.98);
  bm.addColorStop(0, rec.beam + 'de');
  bm.addColorStop(0.45, rec.beam + '9a');
  bm.addColorStop(0.85, rec.beam + '38');
  bm.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = bm;
  ctx.beginPath();
  ctx.moveTo(sx + sq * 0.54, sy + sq * 0.80);
  ctx.lineTo(sx + sq * 0.74, sy + sq * 0.82);
  ctx.lineTo(sx + sq * 0.20, sy + sq);
  ctx.lineTo(sx, sy + sq * 0.94);
  ctx.closePath();
  ctx.fill();

  const sv = ctx.createRadialGradient(sx + sq * 0.5, sy + sq * 0.5, sq * 0.34, sx + sq * 0.5, sy + sq * 0.5, sq * 0.78);
  sv.addColorStop(0, 'rgba(0,0,0,0)');
  sv.addColorStop(1, 'rgba(0,0,0,0.40)');
  ctx.fillStyle = sv;
  ctx.fillRect(sx, sy, sq, sq);

  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(sx + 0.6, sy + 0.6, sq - 1.2, sq - 1.2);
  ctx.restore();
});
`,
      },
      // 04 Lyrics & Queue
      {
        index: '04',
        titleZh: '歌词队列',
        titleEn: 'Lyrics & Queue',
        subtitleZh: '紧凑迷你唱盘顶栏、同步歌词流与橙光进度滑条',
        subtitleEn: 'Mini spinning disc header, synced editorial lyrics/queue toggle & orange scrubber',
        html: `
<div class="klang-screen">
  ${buildIosStatusBar()}
  <div class="kl-mini-bar">
    <div class="kl-mb-l">
      <div class="kl-mini-disc" id="miniDisc"><i></i></div>
      <div>
        <div class="kl-mb-t">Glass Pavilion</div>
        <div class="kl-mb-s">Nils Frahm &amp; Co.</div>
      </div>
    </div>
    <button id="lqPlay" class="kl-mb-btn tactile" aria-label="Play Pause">
      <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor"><rect x="3.5" y="3" width="2.8" height="10" rx="1"/><rect x="9.7" y="3" width="2.8" height="10" rx="1"/></svg>
    </button>
  </div>

  <div class="kl-seg">
    <button class="kl-seg-b tactile active" data-v="lyrics">Lyrics</button>
    <button class="kl-seg-b tactile" data-v="queue">Queue</button>
  </div>

  <div class="kl-lyrics" id="lyricsPane">
    <div class="kl-line tactile" data-l="0">Soft felt hammers in a quiet room</div>
    <div class="kl-line tactile" data-l="1">Dust suspended in the late afternoon</div>
    <div class="kl-line tactile active" data-l="2"><i class="kl-led"></i><span>Needle settles on the warm obsidian groove</span></div>
    <div class="kl-line tactile" data-l="3">Every harmonic begins to breathe and move</div>
    <div class="kl-line tactile" data-l="4">Analog shimmer through the glass pavilion</div>
    <div class="kl-line tactile" data-l="5">Thirty-three turns, a slow steady rhythm</div>
    <div class="kl-line tactile" data-l="6">Hold the silence till the final chord fades</div>
  </div>

  <div class="kl-queue hidden" id="queuePane">
    <div class="kl-q-lbl mono">UP NEXT · SIDE A</div>
    <div class="kl-q-row"><b>02 · Koto in Rain</b><span class="mono">05:12</span></div>
    <div class="kl-q-row"><b>03 · Nocturne 09</b><span class="mono">03:54</span></div>
    <div class="kl-q-row"><b>04 · Sub-Zero Drift</b><span class="mono">06:05</span></div>
  </div>

  <div class="kl-prog-sec">
    <div id="lqTrack" class="kl-ptrack tactile">
      <div id="lqFill" class="kl-pfill"></div>
      <div id="lqThumb" class="kl-pthumb"></div>
    </div>
    <div class="kl-ptimes mono">
      <span id="lqCur">01:34</span>
      <span>04:38</span>
    </div>
  </div>

  ${buildKlangDock(3)}
</div>`,
        css: `
${KLANG_THEME_CSS}
.kl-mini-bar {
  display: flex; align-items: center; justify-content: space-between;
  padding: 11px 13px; border-radius: 20px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  margin-top: 8px; margin-bottom: 14px; flex-shrink: 0;
}
.kl-mb-l { display: flex; align-items: center; gap: 12px; }
.kl-mini-disc {
  width: 36px; height: 36px; border-radius: 50%; flex-shrink: 0;
  background: radial-gradient(circle, #18181b 32%, #0a0a0c 34%, #1e1f24 68%, #0c0d10 100%);
  border: 0.9px solid rgba(255,255,255,0.15);
  display: flex; align-items: center; justify-content: center;
}
.kl-mini-disc i {
  width: 14px; height: 14px; border-radius: 50%;
  background: conic-gradient(var(--kl-orange) 0 90deg, #1b1b1f 90deg 180deg, var(--kl-orange) 180deg 270deg, #1b1b1f 270deg);
}
.kl-mb-t { font-size: 14px; font-weight: 700; line-height: 1.15; }
.kl-mb-s { font-size: 11.5px; color: var(--app-muted); margin-top: 2px; }
.kl-mb-btn {
  width: 36px; height: 36px; border-radius: 50%; border: none;
  background: var(--kl-white); color: var(--kl-black);
  font-size: 12px; font-weight: 800;
  display: inline-flex; align-items: center; justify-content: center;
}
.kl-seg {
  display: grid; grid-template-columns: 1fr 1fr; gap: 4px;
  padding: 4px; border-radius: 15px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  margin-bottom: 24px; flex-shrink: 0;
}
.kl-seg-b {
  border: none; border-radius: 11px; padding: 9px 6px;
  background: transparent; color: var(--app-muted); font-size: 13px; font-weight: 600;
}
.kl-seg-b.active { background: var(--app-surface-2); color: var(--app-ink); }
.kl-lyrics {
  flex: 1; display: flex; flex-direction: column; justify-content: flex-start;
  gap: 15px; padding: 6px 2px 12px; min-height: 0;
}
.kl-line {
  font-size: 19px; font-weight: 500; line-height: 1.36; letter-spacing: -0.015em;
  color: #5b5f6a; transition: color 220ms ease;
}
.kl-line.active {
  color: var(--app-ink); font-weight: 600;
  display: flex; align-items: flex-start; gap: 9px;
}
.kl-line.active .kl-led { margin-top: 9px; }
.kl-line:not(.active) .kl-led { display: none; }
.kl-queue { flex: 1; display: flex; flex-direction: column; gap: 10px; padding-top: 8px; }
.kl-queue.hidden, .kl-lyrics.hidden { display: none; }
.kl-q-lbl { font-size: 11px; letter-spacing: 0.12em; color: var(--app-muted); margin-bottom: 4px; }
.kl-q-row {
  display: flex; justify-content: space-between; align-items: center;
  padding: 15px 16px; border-radius: 16px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  font-size: 14.5px;
}
.kl-q-row span { font-size: 12px; color: var(--app-muted); }
.kl-prog-sec { margin: auto 0 18px; flex-shrink: 0; }
.kl-ptrack {
  position: relative; height: 18px; display: flex; align-items: center; touch-action: none;
}
.kl-ptrack::before {
  content: ""; position: absolute; left: 0; right: 0; height: 3px;
  border-radius: 999px; background: rgba(255,255,255,0.14);
}
.kl-pfill {
  position: absolute; left: 0; height: 3px; border-radius: 999px;
  background: var(--kl-orange); box-shadow: 0 0 4px rgba(242,92,25,0.55);
}
.kl-pthumb {
  position: absolute; width: 10px; height: 10px; border-radius: 50%;
  background: #ffffff; transform: translateX(-50%);
  box-shadow: 0 0 6px rgba(255,255,255,0.55);
}
.kl-ptimes {
  display: flex; justify-content: space-between;
  font-size: 11.5px; color: var(--app-muted); margin-top: 6px;
}
`,
        js: `
const miniDisc = document.getElementById('miniDisc');
const lqPlay = document.getElementById('lqPlay');
const lqTrack = document.getElementById('lqTrack');
const lqFill = document.getElementById('lqFill');
const lqThumb = document.getElementById('lqThumb');
const lqCur = document.getElementById('lqCur');
const lines = Array.from(document.querySelectorAll('.kl-line'));
const lyricsPane = document.getElementById('lyricsPane');
const queuePane = document.getElementById('queuePane');
const dockTabs = Array.from(document.querySelectorAll('.kl-tab'));

dockTabs.forEach((t) => {
  t.addEventListener('click', () => {
    dockTabs.forEach((el) => el.classList.toggle('active', el === t));
  });
});

let playing = true;
let sec = 94;
const total = 278;
let discDeg = 0;

const LQ_PAUSE = '<svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor"><rect x="3.5" y="3" width="2.8" height="10" rx="1"/><rect x="9.7" y="3" width="2.8" height="10" rx="1"/></svg>';
const LQ_PLAY = '<svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor"><path d="M4.5 3.2L12.8 8 4.5 12.8z"/></svg>';

lqPlay.addEventListener('click', () => {
  playing = !playing;
  lqPlay.innerHTML = playing ? LQ_PAUSE : LQ_PLAY;
});

document.querySelectorAll('.kl-seg-b').forEach((b) => {
  b.addEventListener('click', () => {
    document.querySelectorAll('.kl-seg-b').forEach((el) => el.classList.toggle('active', el === b));
    const isL = b.dataset.v === 'lyrics';
    lyricsPane.classList.toggle('hidden', !isL);
    queuePane.classList.toggle('hidden', isL);
  });
});

function setLine(idx) {
  lines.forEach((l, i) => {
    const on = i === idx;
    l.classList.toggle('active', on);
    if (on && !l.querySelector('.kl-led')) {
      const txt = l.textContent;
      l.innerHTML = '<i class="kl-led"></i><span>' + txt + '</span>';
    }
  });
}

lines.forEach((l) => {
  l.addEventListener('click', () => {
    const idx = Number(l.dataset.l);
    setLine(idx);
    sec = Math.round((idx / lines.length) * total + 14);
  });
});

let down = false;
function scrub(e) {
  const r = lqTrack.getBoundingClientRect();
  const frac = FORMA.clamp((e.clientX - r.left) / Math.max(r.width, 1), 0, 1);
  sec = frac * total;
}
lqTrack.addEventListener('pointerdown', (e) => { down = true; lqTrack.setPointerCapture(e.pointerId); scrub(e); });
lqTrack.addEventListener('pointermove', (e) => { if (down) scrub(e); });
lqTrack.addEventListener('pointerup', () => { down = false; });

FORMA.createLoop(({ dt }) => {
  if (playing) {
    sec = (sec + dt) % total;
    discDeg = (discDeg + dt * 110) % 360;
    miniDisc.style.transform = 'rotate(' + discDeg.toFixed(1) + 'deg)';
  }
  const frac = FORMA.clamp(sec / total, 0, 1);
  lqFill.style.width = (frac * 100).toFixed(1) + '%';
  lqThumb.style.left = (frac * 100).toFixed(1) + '%';
  const mm = String(Math.floor(sec / 60)).padStart(2, '0');
  const ss = String(Math.floor(sec % 60)).padStart(2, '0');
  lqCur.textContent = mm + ':' + ss;
});
`,
      },
    ],
  },
];
