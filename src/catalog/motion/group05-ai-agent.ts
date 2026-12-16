import type { ComponentItem } from '../../engine/types';

export const MOTION_GROUP_05: ComponentItem[] = [
  // 90. motion-ai-thinking-pill
  {
    slug: 'motion-ai-thinking-pill',
    section: 'motion',
    group: 'ai-agent',
    titleZh: 'AI 思维链液态流光胶囊',
    titleEn: 'AI Thinking Shimmer Pill',
    summaryZh: '半透明光学胶囊以液态流光扫过推理阶段文案，支持点击即时切换思考状态。',
    summaryEn: 'Luminous glass pill cycling smoothly through reasoning phases with a traveling optical light sweep.',
    tags: ['AI 交互', '微交互'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'shimmerSpeed', labelZh: '流光速率', labelEn: 'Shimmer Speed', type: 'range', defaultValue: 1.1, min: 0.4, max: 2.4, step: 0.1 },
      { key: 'glow', labelZh: '光学晕染', labelEn: 'Glow', type: 'range', defaultValue: 1.0, min: 0.3, max: 1.8, step: 0.1 },
      { key: 'accent', labelZh: '思维主色', labelEn: 'Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
<div class="tp-scene">
  <div class="tp-aura" id="tpAura"></div>
  <button class="tp-pill" id="tpPill" type="button">
    <span class="tp-caustic" id="tpCaustic"></span>
    <span class="tp-blade" id="tpBlade"></span>
    <span class="tp-rim-beam" id="tpRimBeam"></span>
    <span class="tp-specular"></span>
    <span class="tp-content">
      <span class="tp-spinner">
        <svg viewBox="0 0 32 32" width="30" height="30">
          <circle cx="16" cy="16" r="12" fill="none" class="tp-ring-track" stroke-width="2" />
          <circle cx="16" cy="16" r="12" fill="none" class="tp-ring-arc" id="tpArc" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="28 52" />
        </svg>
        <span class="tp-core-dot" id="tpDot"></span>
      </span>
      <span class="tp-meta">
        <span class="tp-top-line">
          <span class="tp-heading">Reasoning</span>
          <span class="tp-sep" aria-hidden="true"></span>
          <span class="tp-time mono" id="tpTime">1.6s</span>
        </span>
        <span class="tp-sub-wrap">
          <span class="tp-sub" id="tpSub">Analyzing layout</span>
        </span>
      </span>
      <span class="tp-step mono" id="tpStep">1 / 3</span>
    </span>
  </button>
</div>
`,
    css: `
.tp-scene {
  position: relative;
  display: grid;
  place-items: center;
  padding: 40px;
}
.tp-aura {
  position: absolute;
  width: 210px;
  height: 118px;
  border-radius: 999px;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 42%, #60a5fa) 0%, color-mix(in srgb, var(--accent) 16%, transparent) 46%, transparent 74%);
  filter: blur(24px);
  pointer-events: none;
  will-change: transform, opacity;
}
.tp-pill {
  position: relative;
  width: 316px;
  max-width: 88vw;
  height: 60px;
  border-radius: 999px;
  border: 1px solid color-mix(in srgb, var(--accent) 30%, rgba(148, 163, 184, 0.34));
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.94) 0%, rgba(242, 248, 255, 0.88) 100%);
  box-shadow:
    0 14px 32px rgba(15, 23, 42, 0.08),
    0 6px 18px color-mix(in srgb, var(--accent) 20%, transparent),
    inset 0 1.5px 1px rgba(255, 255, 255, 0.96),
    inset 0 -1.5px 3px color-mix(in srgb, var(--accent) 20%, transparent);
  padding: 0 16px 0 14px;
  overflow: hidden;
  cursor: pointer;
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  transition: transform 160ms cubic-bezier(0.22, 1, 0.36, 1);
}
[data-theme="dark"] .tp-pill {
  background: linear-gradient(180deg, rgba(24, 30, 44, 0.92) 0%, rgba(14, 19, 30, 0.9) 100%);
  border-color: color-mix(in srgb, var(--accent) 38%, rgba(255, 255, 255, 0.14));
  box-shadow:
    0 16px 40px rgba(0, 0, 0, 0.55),
    0 4px 18px color-mix(in srgb, var(--accent) 24%, transparent),
    inset 0 1px 1px rgba(255, 255, 255, 0.16);
}
.tp-pill:active { transform: scale(0.975); }
.tp-caustic {
  position: absolute;
  inset: -16px;
  background:
    radial-gradient(112px 58px at 50% 58%, color-mix(in srgb, var(--accent) 56%, #60a5fa) 0%, color-mix(in srgb, var(--accent) 26%, transparent) 48%, transparent 76%);
  pointer-events: none;
  will-change: transform, opacity;
}
[data-theme="dark"] .tp-caustic {
  background:
    radial-gradient(116px 56px at 50% 56%, color-mix(in srgb, var(--accent) 46%, transparent) 0%, color-mix(in srgb, var(--accent) 18%, transparent) 52%, transparent 78%);
}
.tp-blade {
  position: absolute;
  top: -18px;
  bottom: -18px;
  left: 50%;
  width: 88px;
  margin-left: -44px;
  background: linear-gradient(
    114deg,
    transparent 18%,
    rgba(255, 255, 255, 0.32) 34%,
    rgba(255, 255, 255, 0.96) 48%,
    rgba(255, 255, 255, 0.92) 53%,
    color-mix(in srgb, var(--accent) 44%, rgba(255, 255, 255, 0.5)) 61%,
    transparent 76%
  );
  filter: blur(0.6px);
  pointer-events: none;
  z-index: 1;
  will-change: transform, opacity;
}
[data-theme="dark"] .tp-blade {
  background: linear-gradient(
    114deg,
    transparent 20%,
    rgba(224, 242, 254, 0.14) 36%,
    rgba(255, 255, 255, 0.44) 49%,
    rgba(224, 242, 254, 0.22) 57%,
    transparent 74%
  );
}
.tp-rim-beam {
  position: absolute;
  bottom: 0;
  left: 50%;
  width: 118px;
  margin-left: -59px;
  height: 2.5px;
  border-radius: 99px;
  background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--accent) 85%, #2563eb), #ffffff, var(--accent), transparent);
  filter: blur(0.45px);
  pointer-events: none;
  z-index: 2;
  will-change: transform, opacity;
}
.tp-specular {
  position: absolute;
  top: 2px;
  left: 18px;
  right: 18px;
  height: 17px;
  border-radius: 999px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0));
  pointer-events: none;
  z-index: 2;
}
[data-theme="dark"] .tp-specular {
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.16), rgba(255, 255, 255, 0));
}
.tp-content {
  position: relative;
  z-index: 3;
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  height: 100%;
}
.tp-spinner {
  position: relative;
  width: 30px;
  height: 30px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}
.tp-ring-track { stroke: color-mix(in srgb, var(--accent) 22%, rgba(148, 163, 184, 0.28)); }
.tp-ring-arc {
  stroke: color-mix(in srgb, var(--accent) 92%, #0284c7);
  transform-origin: 16px 16px;
}
.tp-core-dot {
  position: absolute;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--accent) 92%, #0284c7);
  box-shadow: 0 0 8px var(--accent);
}
.tp-meta {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 1px;
  min-width: 0;
}
.tp-top-line {
  display: flex;
  align-items: center;
  gap: 5px;
  line-height: 1.2;
}
.tp-heading {
  font-size: 13.5px;
  font-weight: 650;
  letter-spacing: -0.015em;
  color: var(--ink);
}
.tp-sep {
  display: inline-block;
  width: 2.8px;
  height: 2.8px;
  border-radius: 50%;
  background: var(--ink-2);
  opacity: 0.68;
  flex-shrink: 0;
}
.tp-time {
  font-size: 12px;
  font-weight: 500;
  color: var(--ink-2);
  font-variant-numeric: tabular-nums;
}
.tp-sub-wrap {
  height: 16px;
  overflow: hidden;
  display: flex;
  align-items: center;
}
.tp-sub {
  display: inline-block;
  font-size: 11.5px;
  font-weight: 500;
  color: var(--ink-2);
  letter-spacing: -0.005em;
  will-change: transform, opacity;
}
.tp-step {
  flex-shrink: 0;
  padding: 5px 10px;
  border-radius: 999px;
  font-size: 10.5px;
  font-weight: 650;
  letter-spacing: 0.02em;
  color: color-mix(in srgb, var(--accent) 88%, #0369a1);
  background: color-mix(in srgb, var(--accent) 14%, rgba(255, 255, 255, 0.76));
  border: 1px solid color-mix(in srgb, var(--accent) 28%, transparent);
}
[data-theme="dark"] .tp-step {
  color: color-mix(in srgb, var(--accent) 92%, #e0f2fe);
  background: color-mix(in srgb, var(--accent) 18%, rgba(15, 23, 42, 0.7));
}
`,
    js: `
const phases = [
  'Analyzing layout',
  'Refining optics',
  'Synthesizing motion',
];
const pill = document.getElementById('tpPill');
const aura = document.getElementById('tpAura');
const caustic = document.getElementById('tpCaustic');
const blade = document.getElementById('tpBlade');
const rimBeam = document.getElementById('tpRimBeam');
const arcEl = document.getElementById('tpArc');
const dotEl = document.getElementById('tpDot');
const timeEl = document.getElementById('tpTime');
const subEl = document.getElementById('tpSub');
const stepEl = document.getElementById('tpStep');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

const idle = FORMA.createIdleController(stage, 2400);
const subY = new FORMA.Spring(0, { stiffness: 300, damping: 24 });
const pulseS = new FORMA.Spring(0, { stiffness: 220, damping: 18 });
let idx = 0;
let phaseClock = 0;
let totalTimer = 1.15;

function setPhase(next) {
  idx = ((next % phases.length) + phases.length) % phases.length;
  subEl.textContent = phases[idx];
  stepEl.textContent = (idx + 1) + ' / ' + phases.length;
  subY.snap(12);
  subY.set(0);
  pulseS.snap(1);
  pulseS.set(0);
}

pill.addEventListener('click', () => {
  idle.markInput();
  phaseClock = 0;
  setPhase(idx + 1);
});

FORMA.createLoop(({ dt, elapsed }) => {
  const spd = Number(params.shimmerSpeed) || 1.1;
  const glow = Number(params.glow) || 1.0;

  phaseClock += dt;
  totalTimer = (totalTimer + dt) % 9.9;
  if (idle.idle && phaseClock > 1.95) {
    phaseClock = 0;
    setPhase(idx + 1);
  }

  const wave = Math.sin(elapsed * 1.65 * spd + 0.35);
  const sweepX = wave * 122;
  const pulse = pulseS.step(dt);

  caustic.style.transform = 'translate3d(' + sweepX.toFixed(1) + 'px, 0, 0)';
  caustic.style.opacity = String(FORMA.clamp((0.76 + pulse * 0.24) * glow, 0.28, 1).toFixed(2));

  blade.style.transform = 'translate3d(' + (sweepX * 1.06).toFixed(1) + 'px, 0, 0)';
  blade.style.opacity = String(FORMA.clamp((0.88 + pulse * 0.14) * glow, 0.3, 1).toFixed(2));

  aura.style.transform = 'translate3d(' + (sweepX * 0.78).toFixed(1) + 'px, 4px, 0) scale(' + (0.98 + pulse * 0.18).toFixed(3) + ')';
  aura.style.opacity = String(FORMA.clamp((0.78 + pulse * 0.22) * glow, 0.2, 1).toFixed(2));

  rimBeam.style.transform = 'translate3d(' + (sweepX * 0.96).toFixed(1) + 'px, 0, 0)';
  rimBeam.style.opacity = String(FORMA.clamp(0.92 * glow, 0.3, 1).toFixed(2));

  arcEl.style.transform = 'rotate(' + ((elapsed * 220 * spd) % 360).toFixed(1) + 'deg)';
  const dScale = 0.84 + 0.24 * Math.sin(elapsed * 4.2);
  dotEl.style.transform = 'scale(' + dScale.toFixed(3) + ')';

  const y = subY.step(dt);
  subEl.style.transform = 'translate3d(0, ' + y.toFixed(2) + 'px, 0)';
  subEl.style.opacity = String(FORMA.clamp(1 - Math.abs(y) / 13, 0.15, 1).toFixed(2));
  timeEl.textContent = totalTimer.toFixed(1) + 's';
});
`,
  },

  // 91. motion-voice-orb
  {
    slug: 'motion-voice-orb',
    section: 'motion',
    group: 'ai-agent',
    titleZh: '语音输入流体声球',
    titleEn: 'Fluid Voice Input Orb',
    summaryZh: '高帧率发光液态玻璃声球随模拟声学振幅有机形变，悬停与按压实时激发声浪。',
    summaryEn: 'Reactive luminescent plasma-glass orb morphing smoothly with simulated acoustic amplitude.',
    tags: ['AI 交互', '暗黑质感', '光学材质'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'amplitude', labelZh: '声学振幅', labelEn: 'Amplitude', type: 'range', defaultValue: 1.1, min: 0.4, max: 2.0, step: 0.1 },
      { key: 'turbulence', labelZh: '流体扰动', labelEn: 'Turbulence', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '声球光色', labelEn: 'Orb Color', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `<canvas id="orbCv"></canvas>`,
    css: `#orbCv { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; }`,
    js: `
const canvas = document.getElementById('orbCv');
const ctx = canvas.getContext('2d');
let W = 540, H = 338, DPR = 1;

// Offscreen procedural 3D liquid-glass sphere buffer (3D cellular caustic web + sculptural hills)
const TEX = 148;
const off = document.createElement('canvas');
off.width = TEX;
off.height = TEX;
const octx = off.getContext('2d');
const img = octx.createImageData(TEX, TEX);
const data = img.data;

// 11 animated 3D spherical caustic nuclei for closed organic water-caustic loops
const CELL_N = 11;
const cellSeeds = Array.from({ length: CELL_N }, (_, i) => ({
  a0: i * 2.399963,
  b0: Math.acos(1 - 2 * (i + 0.5) / CELL_N),
  wa: 0.42 + (i % 4) * 0.14,
  wb: 0.35 + ((i + 2) % 3) * 0.15,
  ph: i * 1.17,
}));
const cellPos = new Float32Array(CELL_N * 3);

function updateCells(tt) {
  for (let i = 0; i < CELL_N; i++) {
    const s = cellSeeds[i];
    const az = s.a0 + tt * s.wa * (i % 2 === 0 ? 1 : -1) + Math.sin(tt * 0.6 + s.ph) * 0.38;
    const pol = FORMA.clamp(s.b0 + Math.sin(tt * s.wb + s.ph) * 0.45, 0.2, Math.PI - 0.2);
    const sp = Math.sin(pol);
    cellPos[i * 3] = sp * Math.cos(az);
    cellPos[i * 3 + 1] = sp * Math.sin(az);
    cellPos[i * 3 + 2] = Math.cos(pol);
  }
}

function liquidHeight(sx, sy, tt) {
  // Smooth domain warp for sculptural 3D organic mounds
  const wx = 0.24 * Math.sin(sy * 3.4 + tt * 0.9) + 0.14 * Math.cos(sx * 3.6 - sy * 2.5 - tt * 0.76);
  const wy = 0.24 * Math.cos(sx * 3.3 - tt * 0.84) + 0.14 * Math.sin(sx * 2.4 + sy * 3.5 + tt * 0.94);
  const qx = sx + wx;
  const qy = sy + wy;
  const b1 = Math.sin(qx * 4.2 + tt * 1.0) * Math.cos(qy * 4.0 - tt * 0.88);
  const b2 = Math.sin((qx * 0.8 - qy * 0.6) * 5.0 - tt * 1.1) * Math.cos((qx * 0.6 + qy * 0.8) * 4.8 + tt * 0.92);
  return b1 * 0.56 + b2 * 0.44;
}

function resize() {
  const r = stage.getBoundingClientRect();
  W = Math.max(1, r.width || 540);
  H = Math.max(1, r.height || 338);
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(W * DPR);
  canvas.height = Math.round(H * DPR);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
resize();
if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize).observe(stage);
window.addEventListener('resize', resize);

function hexRgb(hex, fb) {
  const s = typeof hex === 'string' ? hex.replace('#', '').trim() : '';
  if (s.length === 6) {
    const n = parseInt(s, 16);
    if (!Number.isNaN(n)) return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  return fb || [56, 189, 248];
}
const rgba = (c, a) => 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')';

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 2200);
const boostS = new FORMA.Spring(0, { stiffness: 180, damping: 16 });
const oxS = new FORMA.Spring(0, { stiffness: 120, damping: 18 });
const oyS = new FORMA.Spring(0, { stiffness: 120, damping: 18 });
let px = 0.5, py = 0.5;

stage.addEventListener('pointermove', (e) => {
  const r = stage.getBoundingClientRect();
  px = FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 1);
  py = FORMA.clamp((e.clientY - r.top) / Math.max(1, r.height), 0, 1);
});
stage.addEventListener('pointerdown', () => { boostS.set(1.1); });
window.addEventListener('pointerup', () => { boostS.set(0); });

function contourRadius(a, baseR, t, turb, energy) {
  const d1 = Math.sin(a * 3 + t * 1.85 * turb) * 0.036;
  const d2 = Math.cos(a * 5 - t * 1.65 * turb + 1.1) * 0.030;
  const d3 = Math.sin(a * 7 + t * 2.35 * turb - 0.6) * 0.022;
  const d4 = Math.cos(a * 4 + t * 1.42 * turb + 2.3) * 0.020;
  const d5 = Math.sin(a * 9 - t * 2.85 * turb + 0.4) * 0.012;
  return baseR * (1 + (d1 + d2 + d3 + d4 + d5) * energy);
}

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [56, 189, 248]);
  const deep = [Math.round(accent[0] * 0.05), Math.round(accent[1] * 0.11), Math.min(255, Math.round(accent[2] * 0.28 + 14))];
  const mid = [Math.round(accent[0] * 0.24), Math.round(accent[1] * 0.44), Math.min(255, Math.round(accent[2] * 0.82 + 12))];
  const amp = Number(params.amplitude) || 1.1;
  const turb = Number(params.turbulence) || 1.0;

  if (idle.idle) {
    oxS.set(Math.sin(elapsed * 0.7) * 4);
    oyS.set(Math.cos(elapsed * 0.55) * 3.5);
  } else {
    oxS.set((px - 0.5) * 24);
    oyS.set((py - 0.5) * 18);
  }
  const boost = boostS.step(dt);
  const cx = W * 0.5 + oxS.step(dt);
  const cy = H * 0.5 + oyS.step(dt);
  const baseR = Math.min(Math.min(W, H) * 0.25, 118);

  const speech =
    0.58 +
    0.26 * Math.sin(elapsed * 3.1) * Math.cos(elapsed * 1.3) +
    0.18 * Math.sin(elapsed * 5.2 + 0.9) +
    boost * 0.55;
  const energy = speech * amp;

  ctx.fillStyle = dark ? '#050507' : '#f4f7fb';
  ctx.fillRect(0, 0, W, H);

  // Subtle deep ambient bloom
  const halo = ctx.createRadialGradient(cx, cy, baseR * 0.35, cx, cy, baseR * 2.05);
  halo.addColorStop(0, rgba(accent, dark ? 0.34 : 0.22));
  halo.addColorStop(0.5, rgba(mid, dark ? 0.13 : 0.08));
  halo.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(cx, cy, baseR * 2.05, 0, Math.PI * 2);
  ctx.fill();

  // Outer precision acoustic tick reticle
  const innerRingR = baseR * 1.2;
  const outerRingR = baseR * 1.34;
  ctx.save();
  ctx.strokeStyle = rgba(accent, dark ? 0.24 : 0.28);
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(cx, cy, innerRingR, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = rgba(accent, dark ? 0.14 : 0.18);
  ctx.beginPath();
  ctx.arc(cx, cy, outerRingR, 0, Math.PI * 2);
  ctx.stroke();

  const ticks = 84;
  for (let i = 0; i < ticks; i++) {
    const a = (i / ticks) * Math.PI * 2 + elapsed * 0.08;
    const isMajor = i % 7 === 0;
    const pulse = 0.5 + 0.5 * Math.sin(a * 5 - elapsed * 2.8 * turb);
    const len = (isMajor ? 9 : 4.5) + pulse * 5 * energy;
    const r0 = innerRingR + 1.5;
    const r1 = r0 + len;
    ctx.strokeStyle = rgba(accent, (isMajor ? 0.45 : 0.2) * (dark ? 1 : 1.2));
    ctx.lineWidth = isMajor ? 1.25 : 0.85;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    ctx.stroke();
  }
  ctx.restore();

  // Procedural 3D displaced liquid-glass sphere with cellular caustic web & velvety valleys
  const tt = elapsed * 1.25 * turb;
  updateCells(tt);
  const half = TEX * 0.5;
  const eps = 0.045;
  let ptr = 0;
  for (let pyi = 0; pyi < TEX; pyi++) {
    const ny = (pyi - half) / half;
    for (let pxi = 0; pxi < TEX; pxi++) {
      const nx = (pxi - half) / half;
      const r2 = nx * nx + ny * ny;
      if (r2 > 1.26) {
        data[ptr] = 0; data[ptr + 1] = 0; data[ptr + 2] = 0; data[ptr + 3] = 0;
        ptr += 4;
        continue;
      }
      const r = Math.sqrt(r2);
      const z = Math.sqrt(Math.max(0.001, 1.26 - r2));
      const invZ = 1 / (z + 0.42);
      const sx = nx * invZ;
      const sy = ny * invZ;

      const h0 = liquidHeight(sx, sy, tt);
      const hx = liquidHeight(sx + eps, sy, tt);
      const hy = liquidHeight(sx, sy + eps, tt);
      const gx = (hx - h0) / eps;
      const gy = (hy - h0) / eps;

      // 3D spherical Voronoi cellular caustic ridge (closed bright organic loops wrapping dark pockets)
      const invS = 1 / Math.sqrt(r2 + z * z);
      const ux = nx * invS + h0 * 0.11;
      const uy = ny * invS + (hx - hy) * 0.45;
      const uz = z * invS;
      let d1 = 99, d2 = 99;
      for (let c = 0; c < CELL_N; c++) {
        const dx = ux - cellPos[c * 3];
        const dy = uy - cellPos[c * 3 + 1];
        const dz = uz - cellPos[c * 3 + 2];
        const dd = dx * dx + dy * dy + dz * dz;
        if (dd < d1) { d2 = d1; d1 = dd; }
        else if (dd < d2) { d2 = dd; }
      }
      const cellEdge = Math.sqrt(d2) - Math.sqrt(d1);
      const causticLoop = Math.exp(-cellEdge * 6.8);
      const causticCore = Math.exp(-cellEdge * 14.5);

      // Perturbed 3D liquid surface normal for glossy sculptural pillows
      let snx = nx - gx * 0.46;
      let sny = ny - gy * 0.46;
      let snz = z;
      const invLen = 1 / Math.sqrt(snx * snx + sny * sny + snz * snz);
      snx *= invLen; sny *= invLen; snz *= invLen;

      // Key light + opposing caustic bounce lights for velvety dark-navy valleys & bright glossy hills
      const diff1 = Math.max(0, snx * -0.44 + sny * -0.52 + snz * 0.73);
      const diff2 = Math.max(0, snx * 0.54 + sny * 0.44 + snz * 0.71);

      // Broad glossy Blinn-Phong reflections on smooth rounded liquid crests
      const ndh1 = Math.max(0, snx * -0.26 + sny * -0.32 + snz * 0.91);
      const spec1 = Math.pow(ndh1, 22) * 1.15 + Math.pow(ndh1, 6) * 0.28;
      const ndh2 = Math.max(0, snx * 0.34 + sny * 0.26 + snz * 0.90);
      const spec2 = Math.pow(ndh2, 16) * 0.58;

      // Deep velvety midnight pockets + bright cellular caustic loops + luminous Fresnel rim
      const pocket = Math.min(1, Math.sqrt(d1) * 1.25);
      const fresnel = Math.pow(Math.min(1, r / 0.99), 3.0) * (0.62 + 0.38 * (1 - snz));
      const shade = 0.015 + 0.30 * Math.pow(diff1, 2.2) * pocket + 0.16 * Math.pow(diff2, 2.0) + 0.42 * causticLoop;

      const hotSpec = spec1 * 0.78 + spec2 * 0.52 + causticCore * 0.82;
      const cyanGlow = spec1 * 0.44 + spec2 * 0.48 + causticLoop * 0.85 + fresnel * 0.90;
      let rr = deep[0] * 0.45 + (mid[0] - deep[0] * 0.45) * shade + accent[0] * cyanGlow * 0.72 + 255 * (hotSpec * 0.62 + fresnel * 0.42);
      let gg = deep[1] * 0.52 + (mid[1] - deep[1] * 0.52) * shade + accent[1] * cyanGlow * 0.90 + 255 * (hotSpec * 0.70 + fresnel * 0.48);
      let bb = deep[2] * 0.65 + (mid[2] - deep[2] * 0.65) * shade + accent[2] * cyanGlow * 1.05 + 255 * (hotSpec * 0.78 + fresnel * 0.56);

      data[ptr] = rr > 255 ? 255 : rr;
      data[ptr + 1] = gg > 255 ? 255 : gg;
      data[ptr + 2] = bb > 255 ? 255 : bb;
      data[ptr + 3] = 255;
      ptr += 4;
    }
  }
  octx.putImageData(img, 0, 0);

  // Build smooth morphing organic contour path
  const segs = 128;
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i <= segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    const rad = contourRadius(a, baseR, elapsed, turb, energy);
    const x = cx + Math.cos(a) * rad;
    const y = cy + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();

  // Clip & paint upscaled caustic plasma
  ctx.save();
  ctx.clip();
  const drawR = baseR * 1.24;
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(off, cx - drawR, cy - drawR, drawR * 2, drawR * 2);

  // Inner depth vignette for 3D spherical glass curvature
  const innerVig = ctx.createRadialGradient(cx - baseR * 0.14, cy - baseR * 0.18, baseR * 0.2, cx, cy, baseR * 1.15);
  innerVig.addColorStop(0, 'rgba(255,255,255,0.16)');
  innerVig.addColorStop(0.65, 'rgba(6,18,48,0.08)');
  innerVig.addColorStop(0.9, rgba(accent, 0.34));
  innerVig.addColorStop(1, 'rgba(224,242,254,0.85)');
  ctx.fillStyle = innerVig;
  ctx.fillRect(cx - drawR, cy - drawR, drawR * 2, drawR * 2);
  ctx.restore();

  // Outer luminous cyan Fresnel rim stroke
  ctx.shadowColor = rgba(accent, 0.85);
  ctx.shadowBlur = 18;
  ctx.strokeStyle = 'rgba(205, 240, 255, 0.88)';
  ctx.lineWidth = 2.1;
  ctx.stroke();

  // Secondary soft plasma halo contour
  ctx.shadowBlur = 28;
  ctx.strokeStyle = rgba(accent, 0.45);
  ctx.lineWidth = 4.2;
  ctx.stroke();
  ctx.restore();
});
`,
  },

  // 92. motion-magnetic-prompt
  {
    slug: 'motion-magnetic-prompt',
    section: 'motion',
    group: 'ai-agent',
    titleZh: '提示词磁吸快捷条',
    titleEn: 'Magnetic Prompt Bar',
    summaryZh: '悬浮 AI 提示词输入栏配磁吸快捷指令芯片与呼吸聚焦光环，悬停丝滑吸附指针。',
    summaryEn: 'Floating AI prompt bar with spring-magnetic quick-action chips and live breathing focus glow.',
    tags: ['AI 交互', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'magnetism', labelZh: '磁吸偏移', labelEn: 'Magnet Pull', type: 'range', defaultValue: 9, min: 4, max: 18, step: 1, unit: 'px' },
      { key: 'glowStrength', labelZh: '聚焦辉光', labelEn: 'Focus Glow', type: 'range', defaultValue: 1.0, min: 0.3, max: 1.8, step: 0.1 },
      { key: 'accent', labelZh: '光环主色', labelEn: 'Accent', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<div class="mp-shell" id="mpShell">
  <div class="mp-halo" id="mpHalo"></div>
  <div class="mp-chips" id="mpChips">
    <button class="mp-chip active" data-tag="LAYOUT" data-prompt="Tighten typographic rhythm and glass elevation" type="button"><span class="mp-dot"></span>Refine UI</button>
    <button class="mp-chip" data-tag="OPTICS" data-prompt="Add WebGL2 convex SDF lens with edge dispersion" type="button"><span class="mp-dot"></span>Glass Shader</button>
    <button class="mp-chip" data-tag="BUILD" data-prompt="Bundle zero-dependency 60fps preview artifact" type="button"><span class="mp-dot"></span>Export HTML</button>
    <button class="mp-chip" data-tag="CHECK" data-prompt="Verify 16:10 safe margins and studio contrast" type="button"><span class="mp-dot"></span>Audit Grid</button>
  </div>
  <div class="mp-card" id="mpCard">
    <div class="mp-card-glow" id="mpCardGlow"></div>
    <div class="mp-prompt-row">
      <span class="mp-query" id="mpQuery">Tighten typographic rhythm and glass elevation</span><span class="mp-caret" id="mpCaret"></span>
    </div>
    <div class="mp-footer">
      <div class="mp-meta">
        <span class="mp-badge mono" id="mpBadge">LAYOUT</span>
        <span class="mp-model">Pro Model · Auto Context</span>
      </div>
      <button class="mp-send" id="mpSend" type="button" aria-label="Send prompt">↑</button>
    </div>
  </div>
</div>
`,
    css: `
.mp-shell {
  position: relative;
  width: 410px;
  max-width: 90%;
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: stretch;
}
.mp-halo {
  position: absolute;
  top: -36px;
  left: 0;
  width: 176px;
  height: 112px;
  border-radius: 999px;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 44%, #60a5fa) 0%, color-mix(in srgb, var(--accent) 16%, transparent) 48%, transparent 74%);
  filter: blur(22px);
  pointer-events: none;
  will-change: transform, opacity;
}
.mp-chips {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 7px;
}
.mp-chip {
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 7px 10px;
  border-radius: 999px;
  border: 1px solid rgba(148, 163, 184, 0.28);
  background: rgba(255, 255, 255, 0.92);
  color: var(--ink-2);
  font-size: 11.5px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  box-shadow: 0 3px 10px rgba(15, 23, 42, 0.04);
  will-change: transform;
  transition: color 200ms ease, border-color 200ms ease, background-color 200ms ease, box-shadow 200ms ease;
}
[data-theme="dark"] .mp-chip {
  background: rgba(22, 26, 36, 0.9);
  border-color: rgba(255, 255, 255, 0.1);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.32);
}
.mp-chip:hover:not(.active) {
  color: var(--ink);
  border-color: color-mix(in srgb, var(--accent) 34%, rgba(148, 163, 184, 0.36));
  background: rgba(255, 255, 255, 0.99);
  box-shadow: 0 5px 14px rgba(15, 23, 42, 0.08);
}
[data-theme="dark"] .mp-chip:hover:not(.active) {
  background: rgba(32, 38, 52, 0.96);
  border-color: color-mix(in srgb, var(--accent) 38%, rgba(255, 255, 255, 0.16));
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.42);
}
.mp-dot {
  width: 0;
  height: 5px;
  border-radius: 50%;
  background: var(--accent);
  opacity: 0;
  transition: width 200ms ease, opacity 200ms ease;
}
.mp-chip.active {
  color: color-mix(in srgb, var(--accent) 92%, #1d4ed8);
  font-weight: 600;
  border-color: color-mix(in srgb, var(--accent) 48%, transparent);
  background: color-mix(in srgb, var(--accent) 9%, #ffffff);
  box-shadow: 0 6px 18px color-mix(in srgb, var(--accent) 20%, transparent);
}
[data-theme="dark"] .mp-chip.active {
  color: color-mix(in srgb, var(--accent) 88%, #dbeafe);
  background: color-mix(in srgb, var(--accent) 18%, #111622);
}
.mp-chip.active .mp-dot { width: 5px; opacity: 1; }
.mp-card {
  position: relative;
  z-index: 2;
  padding: 18px 18px 14px;
  border-radius: 18px;
  background: var(--card-bg);
  border: 1px solid rgba(148, 163, 184, 0.28);
  box-shadow:
    0 16px 38px rgba(15, 23, 42, 0.08),
    0 2px 8px rgba(15, 23, 42, 0.03);
  overflow: hidden;
}
[data-theme="dark"] .mp-card {
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 20px 46px rgba(0, 0, 0, 0.55);
}
.mp-card-glow {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0.4;
}
.mp-prompt-row {
  position: relative;
  min-height: 24px;
  font-size: 12.5px;
  font-weight: 500;
  letter-spacing: -0.01em;
  color: var(--ink);
  line-height: 1.45;
  margin-bottom: 13px;
}
.mp-caret {
  display: inline-block;
  width: 1.8px;
  height: 15px;
  margin-left: 2px;
  vertical-align: -2px;
  border-radius: 2px;
  background: var(--accent);
}
.mp-footer {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.mp-meta {
  display: flex;
  align-items: center;
  gap: 8px;
}
.mp-badge {
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.06em;
  padding: 3px 8px;
  border-radius: 6px;
  color: color-mix(in srgb, var(--accent) 92%, #1d4ed8);
  background: color-mix(in srgb, var(--accent) 12%, transparent);
}
.mp-model {
  font-size: 11px;
  color: var(--ink-3);
}
.mp-send {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 0;
  background: #0f172a;
  color: #ffffff;
  font-size: 13px;
  font-weight: 700;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: transform 160ms ease;
}
[data-theme="dark"] .mp-send {
  background: #f8fafc;
  color: #090c14;
}
.mp-send:active { transform: scale(0.92); }
`,
    js: `
const shell = document.getElementById('mpShell');
const halo = document.getElementById('mpHalo');
const cardGlow = document.getElementById('mpCardGlow');
const queryEl = document.getElementById('mpQuery');
const caret = document.getElementById('mpCaret');
const badgeEl = document.getElementById('mpBadge');
const sendBtn = document.getElementById('mpSend');
const chips = Array.from(document.querySelectorAll('.mp-chip'));

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

const idle = FORMA.createIdleController(stage, 2400);
const haloX = new FORMA.Spring(0, { stiffness: 200, damping: 22 });
const springs = chips.map(() => ({
  x: new FORMA.Spring(0, { stiffness: 260, damping: 18 }),
  y: new FORMA.Spring(0, { stiffness: 260, damping: 18 }),
}));

let activeIdx = 0;
let ptrX = 0, ptrY = 0;
let cycleClock = 0.72;
let targetText = chips[0].dataset.prompt;
let typedLen = targetText.length;

function selectChip(i) {
  activeIdx = ((i % chips.length) + chips.length) % chips.length;
  chips.forEach((c, idx) => c.classList.toggle('active', idx === activeIdx));
  targetText = chips[activeIdx].dataset.prompt;
  badgeEl.textContent = chips[activeIdx].dataset.tag;
  typedLen = Math.max(8, Math.floor(targetText.length * 0.25));
}

chips.forEach((c, i) => {
  c.addEventListener('click', () => { idle.markInput(); cycleClock = 0; selectChip(i); });
  c.addEventListener('pointerenter', () => { idle.markInput(); });
});
sendBtn.addEventListener('click', () => { idle.markInput(); cycleClock = 0; selectChip(activeIdx + 1); });

stage.addEventListener('pointermove', (e) => {
  ptrX = e.clientX;
  ptrY = e.clientY;
});

FORMA.createLoop(({ dt, elapsed }) => {
  const pull = Number(params.magnetism) || 9;
  const glowStr = Number(params.glowStrength) || 1.0;

  cycleClock += dt;
  if (idle.idle && cycleClock > 1.65) {
    cycleClock = 0;
    selectChip(activeIdx + 1);
  }

  if (typedLen < targetText.length) {
    typedLen = Math.min(targetText.length, typedLen + dt * 76);
    queryEl.textContent = targetText.slice(0, Math.ceil(typedLen));
  }
  caret.style.opacity = String((0.25 + 0.75 * Math.abs(Math.sin(elapsed * 4.2))).toFixed(2));

  const sr = shell.getBoundingClientRect();
  const activeChip = chips[activeIdx];
  const ar = activeChip.getBoundingClientRect();
  const targetHaloX = (ar.left - sr.left) + ar.width * 0.5 - 88;
  haloX.set(targetHaloX);
  const hx = haloX.step(dt);
  halo.style.transform = 'translate3d(' + hx.toFixed(1) + 'px, 0, 0)';
  halo.style.opacity = String(FORMA.clamp(0.92 * glowStr, 0.25, 1).toFixed(2));

  const gx = FORMA.clamp(((hx + 88) / Math.max(1, sr.width)) * 100, 5, 95);
  cardGlow.style.background = 'radial-gradient(240px 90px at ' + gx.toFixed(1) + '% 0%, color-mix(in srgb, var(--accent) 15%, transparent), transparent 72%)';
  cardGlow.style.opacity = String(FORMA.clamp(0.85 * glowStr, 0.15, 1).toFixed(2));

  chips.forEach((chip, i) => {
    const r = chip.getBoundingClientRect();
    const cx = r.left + r.width * 0.5;
    const cy = r.top + r.height * 0.5;
    if (idle.idle) {
      const lift = i === activeIdx ? -2.5 - Math.sin(elapsed * 3.2) * 1.4 : 0;
      springs[i].x.set(0);
      springs[i].y.set(lift);
    } else {
      const dx = ptrX - cx;
      const dy = ptrY - cy;
      const d = Math.hypot(dx, dy);
      if (d < 86) {
        const f = (1 - d / 86) * pull;
        springs[i].x.set((dx / Math.max(1, d)) * f);
        springs[i].y.set((dy / Math.max(1, d)) * f);
      } else {
        springs[i].x.set(0);
        springs[i].y.set(0);
      }
    }
    const tx = springs[i].x.step(dt);
    const ty = springs[i].y.step(dt);
    chip.style.transform = 'translate3d(' + tx.toFixed(2) + 'px,' + ty.toFixed(2) + 'px,0)';
  });
});
`,
  },

  // 93. motion-streaming-terminal
  {
    slug: 'motion-streaming-terminal',
    section: 'motion',
    group: 'ai-agent',
    titleZh: '流式输出高光终端光标',
    titleEn: 'Streaming Token Cursor Terminal',
    summaryZh: '暗黑流式 Token 终端逐字输出高亮代码与拖尾发光光标，实时显示 tok/s 速率。',
    summaryEn: 'Dark code-and-text token streamer with glowing trailing caret and live tok/s telemetry badge.',
    tags: ['AI 交互', '暗黑质感'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'tokensPerSec', labelZh: '输出速率', labelEn: 'Token Rate', type: 'range', defaultValue: 142, min: 40, max: 220, step: 4, unit: 't/s' },
      { key: 'caretGlow', labelZh: '光标辉光', labelEn: 'Caret Glow', type: 'range', defaultValue: 1.2, min: 0.4, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '高光主色', labelEn: 'Caret Color', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
<div class="st-term" id="stTerm">
  <div class="st-head">
    <div class="st-left">
      <div class="st-dots"><span></span><span></span><span></span></div>
      <div class="st-file mono">refract.glsl</div>
    </div>
    <div class="st-badge mono"><span class="st-bdot"></span><span id="stTok">STREAMING · 142 tok/s</span></div>
  </div>
  <div class="st-body mono" id="stBody">
    <div class="st-cursor-bloom" id="stBloom"></div>
  </div>
  <div class="st-prog"><div class="st-prog-fill" id="stProg"></div></div>
  <div class="st-foot mono">
    <span id="stLn">LN 05 · GLSL 300 ES</span>
    <span id="stPct">UTF-8 · 52%</span>
  </div>
</div>
`,
    css: `
.st-term {
  width: 408px;
  max-width: 92%;
  border-radius: 16px;
  background: linear-gradient(180deg, #0b101b 0%, #070b13 100%);
  border: 1px solid rgba(148, 163, 184, 0.16);
  box-shadow:
    0 24px 60px rgba(0, 0, 0, 0.72),
    0 0 0 1px rgba(56, 189, 248, 0.06),
    inset 0 1px 0 rgba(255, 255, 255, 0.07);
  overflow: hidden;
  cursor: pointer;
}
[data-theme="light"] .st-term {
  box-shadow: 0 20px 48px rgba(15, 23, 42, 0.18);
}
.st-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 9px 14px;
  border-bottom: 1px solid rgba(148, 163, 184, 0.09);
  background: rgba(255, 255, 255, 0.02);
}
.st-left { display: flex; align-items: center; gap: 10px; }
.st-dots { display: flex; gap: 5px; }
.st-dots span {
  width: 6.5px;
  height: 6.5px;
  border-radius: 50%;
  background: rgba(148, 163, 184, 0.3);
}
.st-file { font-size: 10.5px; color: rgba(226, 232, 240, 0.56); }
.st-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: color-mix(in srgb, var(--accent) 88%, #e0f2fe);
  padding: 3.5px 9px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 12%, rgba(15, 23, 42, 0.72));
  border: 1px solid color-mix(in srgb, var(--accent) 28%, transparent);
}
.st-bdot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 8px var(--accent);
}
.st-body {
  position: relative;
  padding: 10px 0 10px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-height: 150px;
  overflow: hidden;
}
.st-cursor-bloom {
  position: absolute;
  top: 0;
  left: 0;
  width: 168px;
  height: 68px;
  margin-left: -94px;
  margin-top: -22px;
  border-radius: 999px;
  background: radial-gradient(
    ellipse 58% 48% at 58% 50%,
    color-mix(in srgb, var(--accent) 62%, #e0f2fe) 0%,
    color-mix(in srgb, var(--accent) 30%, transparent) 38%,
    transparent 74%
  );
  filter: blur(11px);
  pointer-events: none;
  z-index: 0;
  will-change: transform, opacity;
}
.st-line {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  height: 22px;
  padding: 0 14px;
  font-size: 11px;
  line-height: 22px;
  color: rgba(226, 232, 240, 0.88);
  white-space: pre;
  overflow: hidden;
}
.st-line.active {
  background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 18%, transparent) 0%, color-mix(in srgb, var(--accent) 7%, transparent) 58%, transparent 94%);
  border-left: 2px solid color-mix(in srgb, var(--accent) 90%, #e0f2fe);
  padding-left: 12px;
}
.st-ln {
  width: 24px;
  flex-shrink: 0;
  font-size: 10px;
  color: rgba(148, 163, 184, 0.32);
  user-select: none;
}
.st-line.active .st-ln { color: color-mix(in srgb, var(--accent) 82%, #e0f2fe); }
.st-code { position: relative; z-index: 1; }
.st-kw { color: #7dd3fc; }
.st-num { color: #38bdf8; }
.st-fn { color: #e2e8f0; }
.st-caret {
  position: relative;
  z-index: 2;
  display: inline-block;
  width: 6.5px;
  height: 12.5px;
  margin-left: 1.5px;
  vertical-align: -2px;
  border-radius: 1.5px;
  background: #f0f9ff;
}
.st-prog {
  height: 1.5px;
  background: rgba(148, 163, 184, 0.08);
  overflow: hidden;
}
.st-prog-fill {
  height: 100%;
  width: 50%;
  background: linear-gradient(90deg, transparent, var(--accent), #e0f2fe);
  box-shadow: 0 0 10px var(--accent);
}
.st-foot {
  display: flex;
  justify-content: space-between;
  padding: 6px 14px 8px;
  font-size: 9px;
  letter-spacing: 0.05em;
  color: rgba(148, 163, 184, 0.44);
}
`,
    js: `
const glslLines = [
  'vec2 p = (uv - 0.5) * u_res;',
  'float d = sdCapsule(p, halfSize, r);',
  'vec2 n = normalize(gradSDF(p));',
  'float rim = pow(edgeT, 2.4);',
  'vec2 disp = -n * rim * 0.032;',
  'col.r = sampleTex(uv + disp * 1.12);',
  'col.g = sampleTex(uv + disp * 1.00);',
  'col.b = sampleTex(uv + disp * 0.88);',
];
const VISIBLE = 6;

const term = document.getElementById('stTerm');
const bodyEl = document.getElementById('stBody');
const bloomEl = document.getElementById('stBloom');
const tokEl = document.getElementById('stTok');
const progEl = document.getElementById('stProg');
const lnEl = document.getElementById('stLn');
const pctEl = document.getElementById('stPct');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function highlightGlsl(src) {
  return esc(src)
    .replace(/\\b(vec2|vec3|vec4|float|int|return|const)\\b/g, '<span class="st-kw">$1</span>')
    .replace(/\\b(\\d+(?:\\.\\d+)?)\\b/g, '<span class="st-num">$1</span>');
}

// Rolling line index starting mid-way so all 6 rows are populated immediately
let lineCounter = 4; // 0-based index into glslLines (displaying 05 active initially)
let charCursor = 4;

term.addEventListener('click', () => {
  lineCounter = (lineCounter + 1) % glslLines.length;
  charCursor = 0;
});

// Pre-build 6 DOM rows for zero-allocation 60fps updates
const rowEls = [];
for (let i = 0; i < VISIBLE; i++) {
  const row = document.createElement('div');
  row.className = 'st-line' + (i === VISIBLE - 1 ? ' active' : '');
  const ln = document.createElement('span');
  ln.className = 'st-ln';
  const code = document.createElement('span');
  code.className = 'st-code';
  row.appendChild(ln);
  row.appendChild(code);
  if (i === VISIBLE - 1) {
    const caret = document.createElement('span');
    caret.className = 'st-caret';
    caret.id = 'stCaret';
    row.appendChild(caret);
  }
  bodyEl.appendChild(row);
  rowEls.push({ row, ln, code });
}
const caretEl = document.getElementById('stCaret');

FORMA.createLoop(({ dt, elapsed }) => {
  const tps = Number(params.tokensPerSec) || 142;
  const glow = Number(params.caretGlow) || 1.2;

  const activeText = glslLines[lineCounter];
  charCursor += dt * (tps * 0.21);
  if (charCursor >= activeText.length + 5) {
    charCursor = 0;
    lineCounter = (lineCounter + 1) % glslLines.length;
  }

  for (let i = 0; i < VISIBLE; i++) {
    const offset = i - (VISIBLE - 1);
    const idx = ((lineCounter + offset) % glslLines.length + glslLines.length) % glslLines.length;
    const lineNum = String(idx + 1).padStart(2, '0');
    rowEls[i].ln.textContent = lineNum;
    if (i < VISIBLE - 1) {
      rowEls[i].code.innerHTML = highlightGlsl(glslLines[idx]);
      rowEls[i].row.style.opacity = String((0.32 + (i / (VISIBLE - 1)) * 0.5).toFixed(2));
    } else {
      const sliced = glslLines[idx].slice(0, Math.min(glslLines[idx].length, Math.floor(charCursor)));
      rowEls[i].code.innerHTML = highlightGlsl(sliced);
      rowEls[i].row.style.opacity = '1';
    }
  }

  const lineFrac = FORMA.clamp(charCursor / Math.max(1, glslLines[lineCounter].length), 0, 1);
  const totalPct = Math.round(((lineCounter + lineFrac) / glslLines.length) * 100);
  progEl.style.width = totalPct + '%';
  lnEl.textContent = 'LN ' + String(lineCounter + 1).padStart(2, '0') + ' · GLSL 300 ES';
  pctEl.textContent = 'UTF-8 · ' + totalPct + '%';

  const jitter = Math.round(tps + Math.sin(elapsed * 4.8) * 6);
  tokEl.textContent = 'STREAMING · ' + jitter + ' tok/s';

  const pulse = 0.72 + 0.28 * Math.sin(elapsed * 8.0);
  caretEl.style.opacity = String(pulse.toFixed(2));
  caretEl.style.boxShadow =
    '0 0 ' + Math.round(16 * glow) + 'px var(--accent), ' +
    '-16px 0 ' + Math.round(28 * glow) + 'px color-mix(in srgb, var(--accent) 78%, transparent), ' +
    '0 0 ' + Math.round(6 * glow) + 'px #ffffff';

  const br = bodyEl.getBoundingClientRect();
  const cr = caretEl.getBoundingClientRect();
  const bx = cr.left - br.left + cr.width * 0.5;
  const by = cr.top - br.top + cr.height * 0.5;
  bloomEl.style.transform = 'translate3d(' + bx.toFixed(1) + 'px, ' + by.toFixed(1) + 'px, 0)';
  bloomEl.style.opacity = String(FORMA.clamp((0.72 + 0.22 * pulse) * glow, 0.25, 1).toFixed(2));
});
`,
  },

  // 94. motion-model-prism
  {
    slug: 'motion-model-prism',
    section: 'motion',
    group: 'ai-agent',
    titleZh: '多模型切换折射棱镜',
    titleEn: 'Multi-Model Prism Switcher',
    summaryZh: 'Fast / Pro / Ultra 三档模型选择器，滑行虹彩折射棱镜指示器配实时参数预览。',
    summaryEn: 'Fast / Pro / Ultra model selector with a spring-gliding iridescent prism lens indicator.',
    tags: ['AI 交互', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 260, min: 150, max: 440, step: 10 },
      { key: 'sheen', labelZh: '棱镜折射', labelEn: 'Prism Sheen', type: 'range', defaultValue: 1.15, min: 0.4, max: 2.0, step: 0.05 },
      { key: 'accent', labelZh: '光谱主色', labelEn: 'Prism Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
<div class="pr-scene">
  <div class="pr-aura" id="prAura"></div>
  <div class="pr-track" id="prTrack">
    <div class="pr-lens" id="prLens">
      <div class="pr-dot"></div>
      <div class="pr-shine" id="prShine"></div>
    </div>
    <button class="pr-seg active" data-i="0" type="button">
      <span class="pr-name">Fast</span>
      <span class="pr-sub mono">18ms · Lite</span>
    </button>
    <button class="pr-seg" data-i="1" type="button">
      <span class="pr-name">Pro</span>
      <span class="pr-sub mono">42ms · Core</span>
    </button>
    <button class="pr-seg" data-i="2" type="button">
      <span class="pr-name">Ultra</span>
      <span class="pr-sub mono">Deep · 128K</span>
    </button>
  </div>
</div>
`,
    css: `
.pr-scene {
  position: relative;
  display: grid;
  place-items: center;
  padding: 36px;
}
.pr-aura {
  position: absolute;
  left: 24px;
  top: 50%;
  width: 146px;
  height: 88px;
  margin-top: -36px;
  border-radius: 999px;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 36%, #60a5fa) 0%, color-mix(in srgb, #60a5fa 14%, transparent) 48%, transparent 76%);
  filter: blur(22px);
  pointer-events: none;
  will-change: transform, opacity;
}
.pr-track {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  width: 348px;
  max-width: 88vw;
  height: 62px;
  padding: 5px;
  border-radius: 999px;
  background: linear-gradient(180deg, #f3f6fb 0%, #f8fafd 100%);
  border: 1px solid rgba(148, 163, 184, 0.26);
  box-shadow:
    inset 0 2px 5px rgba(15, 23, 42, 0.045),
    0 6px 20px rgba(15, 23, 42, 0.04);
}
[data-theme="dark"] .pr-track {
  background: linear-gradient(180deg, #101520 0%, #151c2a 100%);
  border-color: rgba(255, 255, 255, 0.1);
  box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.5), 0 12px 30px rgba(0, 0, 0, 0.45);
}
.pr-lens {
  position: absolute;
  top: 3px;
  left: 4px;
  height: calc(100% - 6px);
  width: calc((100% - 8px) / 3);
  border-radius: 999px;
  z-index: 1;
  background:
    radial-gradient(66% 54% at 50% 18%, rgba(255, 255, 255, 0.98) 0%, rgba(255, 255, 255, 0.52) 58%, transparent 100%),
    linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.96) 0%,
      rgba(244, 250, 255, 0.92) 58%,
      color-mix(in srgb, var(--accent) 20%, rgba(226, 244, 255, 0.95)) 100%
    );
  border: 1.4px solid color-mix(in srgb, var(--accent) 68%, #ffffff);
  box-shadow:
    0 9px 24px color-mix(in srgb, var(--accent) 30%, transparent),
    0 2px 8px rgba(14, 165, 233, 0.16),
    inset 0 2.5px 3px rgba(255, 255, 255, 0.98),
    inset 0 -3px 6px color-mix(in srgb, var(--accent) 22%, transparent);
  overflow: hidden;
  pointer-events: none;
  will-change: transform;
}
.pr-lens::before {
  content: '';
  position: absolute;
  top: 3px;
  left: 12px;
  right: 12px;
  height: 15px;
  border-radius: 999px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.84), rgba(255, 255, 255, 0));
  pointer-events: none;
}
[data-theme="dark"] .pr-lens {
  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--accent) 26%, rgba(255, 255, 255, 0.1)) 0%,
    color-mix(in srgb, var(--accent) 16%, rgba(15, 23, 42, 0.35)) 100%
  );
  border-color: color-mix(in srgb, var(--accent) 72%, rgba(255, 255, 255, 0.4));
  box-shadow:
    0 10px 28px color-mix(in srgb, var(--accent) 42%, transparent),
    inset 0 1.5px 1px rgba(255, 255, 255, 0.25);
}
.pr-dot {
  position: absolute;
  top: 6px;
  left: 50%;
  width: 4px;
  height: 4px;
  margin-left: -2px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--accent) 95%, #0284c7);
  box-shadow: 0 0 6px var(--accent);
}
.pr-shine {
  position: absolute;
  inset: -14px;
  background: linear-gradient(112deg, transparent 28%, rgba(255, 255, 255, 0.75) 48%, color-mix(in srgb, #a855f7 22%, transparent) 58%, transparent 74%);
  pointer-events: none;
  will-change: transform, opacity;
}
.pr-seg {
  position: relative;
  z-index: 2;
  border: 0;
  background: transparent;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  cursor: pointer;
  padding-top: 3px;
  transition: transform 200ms ease;
}
.pr-name {
  font-size: 13.5px;
  font-weight: 600;
  letter-spacing: -0.015em;
  color: var(--ink-2);
  transition: color 200ms ease;
}
.pr-sub {
  font-size: 9px;
  letter-spacing: 0.02em;
  color: var(--ink-3);
  transition: color 200ms ease;
}
.pr-seg.active .pr-name { color: var(--ink); font-weight: 700; }
.pr-seg.active .pr-sub { color: color-mix(in srgb, var(--accent) 85%, #0369a1); }
`,
    js: `
const track = document.getElementById('prTrack');
const lens = document.getElementById('prLens');
const shine = document.getElementById('prShine');
const aura = document.getElementById('prAura');
const segs = Array.from(document.querySelectorAll('.pr-seg'));

let params = Object.assign({}, FORMA.params);
const posS = new FORMA.Spring(0, { stiffness: 175, damping: 17 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  posS.stiffness = Math.min(240, (Number(params.stiffness) || 260) * 0.68);
});

const idle = FORMA.createIdleController(stage, 2400);
let idx = 0;
let clock = 0.56;

function pick(i) {
  idx = ((i % 3) + 3) % 3;
  posS.set(idx);
  segs.forEach((s, k) => s.classList.toggle('active', k === idx));
}

segs.forEach((s, i) => s.addEventListener('click', () => { idle.markInput(); clock = 0; pick(i); }));

FORMA.createLoop(({ dt, elapsed }) => {
  clock += dt;
  if (idle.idle && clock > 1.72) {
    clock = 0;
    pick(idx + 1);
  }
  const p = posS.step(dt);
  const vel = Math.abs(posS.velocity);
  const stretchX = 1 + Math.min(0.18, vel * 0.036);
  const squishY = 1 - Math.min(0.08, vel * 0.016);

  const trackW = (track.getBoundingClientRect().width || 348) - 8;
  const segW = trackW / 3;
  const px = p * segW;

  lens.style.transform = 'translate3d(' + px.toFixed(2) + 'px, 0, 0) scaleX(' + stretchX.toFixed(3) + ') scaleY(' + squishY.toFixed(3) + ')';
  aura.style.transform = 'translate3d(' + px.toFixed(2) + 'px, 0, 0) scale(' + (1 + Math.min(0.14, vel * 0.024)).toFixed(3) + ')';

  // Optical refraction magnification on text underneath the moving prism lens
  segs.forEach((s, k) => {
    const dist = Math.abs(p - k);
    const mag = Math.max(0, 1 - dist * 1.45);
    const sc = 1 + mag * 0.045;
    s.style.transform = 'scale(' + sc.toFixed(3) + ')';
  });

  const sheen = Number(params.sheen) || 1.15;
  const shift = ((elapsed * 65 + p * 45) % 220) - 110;
  shine.style.transform = 'translateX(' + shift.toFixed(1) + '%)';
  shine.style.opacity = String(FORMA.clamp((0.55 + vel * 0.1) * sheen, 0.22, 1).toFixed(2));
  aura.style.opacity = String(FORMA.clamp(0.76 * sheen, 0.22, 0.92).toFixed(2));
});
`,
  },

  // 95. motion-token-gauge
  {
    slug: 'motion-token-gauge',
    section: 'motion',
    group: 'ai-agent',
    titleZh: '上下文 Token 液位计量环',
    titleEn: 'Context Token Liquid Ring',
    summaryZh: '环形玻璃液位 Token 仪表盘实时涌动双层波面，临近上下文阈值平滑过渡预警色。',
    summaryEn: 'Circular fluid-fill context token usage ring shifting color smoothly near capacity threshold.',
    tags: ['AI 交互', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'usage', labelZh: '当前占用', labelEn: 'Usage %', type: 'range', defaultValue: 64, min: 10, max: 96, step: 2, unit: '%' },
      { key: 'waveSpeed', labelZh: '液面波动', labelEn: 'Wave Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1 },
      { key: 'accent', labelZh: '常规液色', labelEn: 'Normal Color', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `<canvas id="tgCv"></canvas>`,
    css: `#tgCv { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; }`,
    js: `
const canvas = document.getElementById('tgCv');
const ctx = canvas.getContext('2d');
let W = 540, H = 338, DPR = 1;
function resize() {
  const r = stage.getBoundingClientRect();
  W = Math.max(1, r.width || 540);
  H = Math.max(1, r.height || 338);
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(W * DPR);
  canvas.height = Math.round(H * DPR);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
resize();
if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize).observe(stage);
window.addEventListener('resize', resize);

function hexRgb(hex, fb) {
  const s = typeof hex === 'string' ? hex.replace('#', '').trim() : '';
  if (s.length === 6) {
    const n = parseInt(s, 16);
    if (!Number.isNaN(n)) return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  return fb || [56, 189, 248];
}
const rgba = (c, a) => 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')';

let params = Object.assign({}, FORMA.params);
const idle = FORMA.createIdleController(stage, 2600);
const levelS = new FORMA.Spring(0.51, { stiffness: 90, damping: 16 });
let customTarget = null;
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  if (u.reason === 'params') customTarget = (Number(params.usage) || 64) / 100;
});

stage.addEventListener('pointerdown', (e) => {
  const r = stage.getBoundingClientRect();
  const norm = FORMA.clamp(1 - (e.clientY - r.top) / Math.max(1, r.height), 0.14, 0.94);
  customTarget = norm;
  levelS.set(norm);
});

const bubbles = Array.from({ length: 16 }, (_, i) => ({
  x: Math.sin(i * 7.3) * 0.72,
  phase: (i * 0.17) % 1,
  r: 0.95 + (i % 3) * 0.55,
  spd: 0.16 + (i % 4) * 0.05,
}));

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const baseCol = hexRgb(params.accent, [56, 189, 248]);
  const midCol = [Math.round(baseCol[0] * 0.36), Math.round(baseCol[1] * 0.52), Math.min(255, Math.round(baseCol[2] * 0.88 + 26))];
  const deepCol = [Math.round(baseCol[0] * 0.14), Math.round(baseCol[1] * 0.22), Math.min(255, Math.round(baseCol[2] * 0.56 + 34))];
  const warnCol = [245, 158, 11];
  const alertCol = [239, 68, 68];
  const wSpd = Number(params.waveSpeed) || 1.0;

  if (idle.idle) {
    const baseU = (Number(params.usage) || 64) / 100;
    levelS.set(FORMA.clamp(baseU + 0.03 + Math.sin(elapsed * 0.68 - 1.32) * 0.16, 0.2, 0.92));
  } else if (customTarget !== null) {
    levelS.set(customTarget);
  }
  const lv = levelS.step(dt);

  let col = baseCol;
  if (lv > 0.82) {
    const t = FORMA.clamp((lv - 0.82) / 0.1, 0, 1);
    col = [
      Math.round(FORMA.lerp(baseCol[0], warnCol[0], t)),
      Math.round(FORMA.lerp(baseCol[1], warnCol[1], t)),
      Math.round(FORMA.lerp(baseCol[2], warnCol[2], t)),
    ];
  }
  if (lv > 0.9) {
    const t = FORMA.clamp((lv - 0.9) / 0.07, 0, 1);
    col = [
      Math.round(FORMA.lerp(col[0], alertCol[0], t)),
      Math.round(FORMA.lerp(col[1], alertCol[1], t)),
      Math.round(FORMA.lerp(col[2], alertCol[2], t)),
    ];
  }

  ctx.fillStyle = dark ? '#050507' : '#f4f7fb';
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.5;
  const R = Math.min(Math.min(W, H) * 0.36, 128);
  const bezelW = R * 0.19;

  // Soft outer ambient halo
  const glow = ctx.createRadialGradient(cx, cy, R * 0.62, cx, cy, R * 1.55);
  glow.addColorStop(0, rgba(col, dark ? 0.22 : 0.14));
  glow.addColorStop(1, rgba(col, 0));
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, cy, R * 1.55, 0, Math.PI * 2);
  ctx.fill();

  // Outer metallic bezel
  ctx.save();
  const bezGrad = ctx.createLinearGradient(cx, cy - R, cx, cy + R);
  bezGrad.addColorStop(0, dark ? '#111824' : '#edf2f9');
  bezGrad.addColorStop(1, dark ? '#070b12' : '#dde6f2');
  ctx.fillStyle = bezGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = dark ? 'rgba(148, 163, 184, 0.22)' : 'rgba(15, 23, 42, 0.12)';
  ctx.lineWidth = 1.25;
  ctx.stroke();
  ctx.restore();

  // 60 radial bezel ticks + glowing progress arc
  const startA = -Math.PI * 0.5;
  const endA = startA + lv * Math.PI * 2;
  const tickCount = 60;
  const tickIn = R - bezelW * 0.78;
  const tickOut = R - bezelW * 0.22;
  for (let i = 0; i < tickCount; i++) {
    const frac = i / tickCount;
    const a = startA + frac * Math.PI * 2;
    const active = frac <= lv;
    const isMajor = i % 5 === 0;
    const r0 = isMajor ? tickIn - 2.5 : tickIn;
    ctx.strokeStyle = active
      ? rgba(col, isMajor ? 0.92 : 0.58)
      : (dark ? 'rgba(148, 163, 184, 0.2)' : 'rgba(15, 23, 42, 0.15)');
    ctx.lineWidth = isMajor ? 1.5 : 1;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    ctx.lineTo(cx + Math.cos(a) * tickOut, cy + Math.sin(a) * tickOut);
    ctx.stroke();
  }

  // Thin glowing progress arc & bright cyan-white orbital head bead
  ctx.save();
  ctx.strokeStyle = rgba(col, 0.65);
  ctx.lineWidth = 1.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(cx, cy, R - bezelW * 0.5, startA, endA);
  ctx.stroke();

  const hx = cx + Math.cos(endA) * (R - bezelW * 0.5);
  const hy = cy + Math.sin(endA) * (R - bezelW * 0.5);
  const beadHalo = ctx.createRadialGradient(hx, hy, 1, hx, hy, 14);
  beadHalo.addColorStop(0, 'rgba(224, 242, 254, 0.95)');
  beadHalo.addColorStop(0.32, rgba(col, 0.72));
  beadHalo.addColorStop(1, rgba(col, 0));
  ctx.fillStyle = beadHalo;
  ctx.beginPath();
  ctx.arc(hx, hy, 14, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(hx, hy, 3.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Inner glass basin
  const innerR = R - bezelW;
  ctx.save();
  const bg = ctx.createRadialGradient(cx, cy - innerR * 0.35, innerR * 0.1, cx, cy, innerR);
  bg.addColorStop(0, dark ? '#161e2e' : '#f8fbff');
  bg.addColorStop(1, dark ? '#050810' : '#e2ebf6');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
  ctx.fill();

  ctx.clip();

  const surfaceY = cy + innerR - lv * innerR * 2;
  const ampW = 4.0 + Math.abs(levelS.velocity) * 12;

  // Back wave
  ctx.beginPath();
  ctx.moveTo(cx - innerR - 4, cy + innerR + 4);
  for (let x = -innerR; x <= innerR; x += 3) {
    const wy = surfaceY + Math.sin(x * 0.042 - elapsed * 2.1 * wSpd) * ampW * 0.85;
    ctx.lineTo(cx + x, wy);
  }
  ctx.lineTo(cx + innerR + 4, cy + innerR + 4);
  ctx.closePath();
  ctx.fillStyle = rgba(midCol, dark ? 0.42 : 0.3);
  ctx.fill();

  // Front deep cobalt-to-luminous liquid wave
  ctx.beginPath();
  ctx.moveTo(cx - innerR - 4, cy + innerR + 4);
  const pts = [];
  for (let x = -innerR; x <= innerR; x += 3) {
    const wy = surfaceY + Math.sin(x * 0.036 + elapsed * 2.7 * wSpd + 1.2) * ampW + Math.cos(x * 0.075 - elapsed * 1.9) * 1.4;
    ctx.lineTo(cx + x, wy);
    pts.push([cx + x, wy]);
  }
  ctx.lineTo(cx + innerR + 4, cy + innerR + 4);
  ctx.closePath();
  const fg = ctx.createLinearGradient(0, surfaceY - 6, 0, cy + innerR);
  fg.addColorStop(0, rgba(col, dark ? 0.72 : 0.68));
  fg.addColorStop(0.32, rgba(midCol, dark ? 0.86 : 0.78));
  fg.addColorStop(0.75, rgba(deepCol, dark ? 0.94 : 0.88));
  fg.addColorStop(1, dark ? 'rgba(6, 16, 48, 0.98)' : rgba(deepCol, 0.95));
  ctx.fillStyle = fg;
  ctx.fill();

  // Bright cyan meniscus highlight crest
  ctx.save();
  ctx.shadowColor = rgba(col, 0.72);
  ctx.shadowBlur = 7;
  ctx.beginPath();
  for (let i = 0; i < pts.length; i++) {
    if (i === 0) ctx.moveTo(pts[i][0], pts[i][1]);
    else ctx.lineTo(pts[i][0], pts[i][1]);
  }
  ctx.strokeStyle = 'rgba(186, 232, 255, 0.84)';
  ctx.lineWidth = 1.75;
  ctx.stroke();
  ctx.restore();

  // Subtle rising micro-bubbles inside fluid
  for (let i = 0; i < bubbles.length; i++) {
    const b = bubbles[i];
    const p = (b.phase + elapsed * b.spd) % 1;
    const bx = cx + b.x * innerR * 0.85 + Math.sin(elapsed * 2 + i) * 3;
    const by = (cy + innerR) - p * (cy + innerR - surfaceY - 4);
    if (by > surfaceY + 4) {
      ctx.fillStyle = 'rgba(224, 242, 254, ' + ((1 - p) * 0.48).toFixed(2) + ')';
      ctx.beginPath();
      ctx.arc(bx, by, b.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Subtle top glass dome sheen + inner edge depth vignette
  const dome = ctx.createLinearGradient(cx, cy - innerR, cx, cy - innerR * 0.15);
  dome.addColorStop(0, dark ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.62)');
  dome.addColorStop(0.55, dark ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.18)');
  dome.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = dome;
  ctx.beginPath();
  ctx.ellipse(cx, cy - innerR * 0.56, innerR * 0.72, innerR * 0.34, 0, 0, Math.PI * 2);
  ctx.fill();

  const innerShadow = ctx.createRadialGradient(cx, cy, innerR * 0.58, cx, cy, innerR);
  innerShadow.addColorStop(0, 'rgba(0,0,0,0)');
  innerShadow.addColorStop(1, dark ? 'rgba(2, 6, 18, 0.52)' : 'rgba(15, 23, 42, 0.08)');
  ctx.fillStyle = innerShadow;
  ctx.beginPath();
  ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Inner glass rim
  ctx.strokeStyle = dark ? 'rgba(186, 230, 253, 0.24)' : 'rgba(15, 23, 42, 0.12)';
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
  ctx.stroke();

  // Center tabular readout scaled harmoniously to R with subtle contrast shadow
  const kTokens = (lv * 128).toFixed(1);
  const pctStr = (lv * 100).toFixed(1) + '% CONTEXT';
  const inkMain = dark ? '#ffffff' : (lv > 0.52 ? '#ffffff' : '#0f172a');
  const inkSub = dark ? 'rgba(196, 232, 255, 0.78)' : (lv > 0.45 ? 'rgba(224, 242, 254, 0.9)' : 'rgba(15, 23, 42, 0.52)');
  const fHero = Math.max(17, Math.round(R * 0.195));
  const fCap = Math.max(10, Math.round(R * 0.098));
  const fTiny = Math.max(8, Math.round(R * 0.070));

  ctx.save();
  if (dark) {
    ctx.shadowColor = 'rgba(2, 8, 22, 0.65)';
    ctx.shadowBlur = 6;
    ctx.shadowOffsetY = 1;
  }
  ctx.textAlign = 'center';
  ctx.font = '600 ' + fTiny + 'px "SF Mono", Menlo, monospace';
  ctx.fillStyle = inkSub;
  ctx.fillText('TOKEN WINDOW', cx, cy - Math.round(R * 0.16));

  ctx.font = '700 ' + fHero + 'px -apple-system, BlinkMacSystemFont, sans-serif';
  const mainStr = kTokens + 'K';
  const capStr = ' / 128K';
  const wMain = ctx.measureText(mainStr).width;
  ctx.font = '500 ' + fCap + 'px -apple-system, BlinkMacSystemFont, sans-serif';
  const wCap = ctx.measureText(capStr).width;
  const startX = cx - (wMain + wCap) * 0.5;

  ctx.textAlign = 'left';
  ctx.font = '700 ' + fHero + 'px -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillStyle = inkMain;
  ctx.fillText(mainStr, startX, cy + Math.round(R * 0.07));
  ctx.font = '500 ' + fCap + 'px -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillStyle = inkSub;
  ctx.fillText(capStr, startX + wMain, cy + Math.round(R * 0.06));

  ctx.textAlign = 'center';
  ctx.font = '600 ' + fTiny + 'px "SF Mono", Menlo, monospace';
  ctx.fillStyle = inkSub;
  ctx.fillText(pctStr, cx, cy + Math.round(R * 0.22));
  ctx.restore();
});
`,
  },

  // 96. motion-model-temp-slider
  {
    slug: 'motion-model-temp-slider',
    section: 'motion',
    group: 'ai-agent',
    titleZh: '模型采样温度双态标尺',
    titleEn: 'Model Temperature Dual Slider',
    summaryZh: '从 Precise 到 Creative 的精密阻尼温度滑块，伴随实时高斯采样分布曲线与粒子离散反馈。',
    summaryEn: 'Precise-to-Creative damped temperature slider with live Gaussian sampling curve and particle dispersion.',
    tags: ['AI 交互', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'temperature', labelZh: '默认温度', labelEn: 'Temperature', type: 'range', defaultValue: 0.55, min: 0.05, max: 1.0, step: 0.05 },
      { key: 'snapStrength', labelZh: '刻度磁吸', labelEn: 'Detent Snap', type: 'range', defaultValue: 0.5, min: 0, max: 1, step: 0.1 },
      { key: 'accent', labelZh: '采样主色', labelEn: 'Sample Hue', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<div class="ts-card" id="tsCard">
  <div class="ts-head">
    <div class="ts-title">Temperature</div>
    <div class="ts-val mono" id="tsVal">0.21</div>
  </div>
  <div class="ts-viz">
    <canvas id="tsCv"></canvas>
  </div>
  <div class="ts-track-wrap" id="tsTrackWrap">
    <div class="ts-track"><div class="ts-fill" id="tsFill"></div></div>
    <div class="ts-thumb" id="tsThumb"></div>
  </div>
  <div class="ts-labels">
    <span class="ts-lbl active" id="tsLblLow">Precise</span>
    <span class="ts-lbl" id="tsLblHigh">Creative</span>
  </div>
</div>
`,
    css: `
.ts-card {
  width: 344px;
  max-width: 90%;
  padding: 18px 20px 16px;
  border-radius: 18px;
  background: var(--card-bg);
  border: 1px solid rgba(148, 163, 184, 0.26);
  box-shadow:
    0 16px 38px rgba(15, 23, 42, 0.07),
    0 2px 6px rgba(15, 23, 42, 0.03);
  touch-action: none;
  cursor: ew-resize;
}
[data-theme="dark"] .ts-card {
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.52);
}
.ts-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}
.ts-title {
  font-size: 13.5px;
  font-weight: 650;
  letter-spacing: -0.015em;
  color: var(--ink);
}
.ts-val {
  font-size: 12px;
  font-weight: 700;
  padding: 4px 9px;
  border-radius: 8px;
  background: var(--card-surface);
  border: 1px solid rgba(148, 163, 184, 0.2);
  color: var(--ink);
  font-variant-numeric: tabular-nums;
}
.ts-viz {
  position: relative;
  width: 100%;
  height: 58px;
  border-radius: 11px;
  background: linear-gradient(180deg, rgba(241, 246, 255, 0.72) 0%, rgba(248, 250, 252, 0.92) 100%);
  border: 1px solid rgba(148, 163, 184, 0.18);
  margin-bottom: 14px;
  overflow: hidden;
}
[data-theme="dark"] .ts-viz {
  background: linear-gradient(180deg, rgba(22, 30, 48, 0.85) 0%, rgba(14, 19, 32, 0.92) 100%);
  border-color: rgba(255, 255, 255, 0.08);
}
#tsCv { width: 100%; height: 100%; display: block; }
.ts-track-wrap {
  position: relative;
  height: 22px;
  display: flex;
  align-items: center;
}
.ts-track {
  position: relative;
  width: 100%;
  height: 4px;
  border-radius: 999px;
  background: rgba(148, 163, 184, 0.24);
  overflow: hidden;
}
.ts-fill {
  height: 100%;
  width: 21%;
  border-radius: 999px;
  background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 82%, #38bdf8), var(--accent));
}
.ts-thumb {
  position: absolute;
  top: 50%;
  left: 0;
  width: 15px;
  height: 15px;
  margin-left: -7.5px;
  margin-top: -7.5px;
  border-radius: 50%;
  background: #ffffff;
  border: 2px solid var(--accent);
  box-shadow: 0 2px 8px color-mix(in srgb, var(--accent) 34%, rgba(15, 23, 42, 0.18));
  will-change: transform;
}
.ts-labels {
  display: flex;
  justify-content: space-between;
  margin-top: 6px;
}
.ts-lbl {
  font-size: 10.5px;
  font-weight: 600;
  color: var(--ink-3);
  transition: color 200ms ease;
}
.ts-lbl.active { color: var(--ink); }
.ts-lbl.creative-on { color: var(--accent); }
`,
    js: `
const card = document.getElementById('tsCard');
const wrap = document.getElementById('tsTrackWrap');
const fill = document.getElementById('tsFill');
const thumb = document.getElementById('tsThumb');
const valEl = document.getElementById('tsVal');
const lblLow = document.getElementById('tsLblLow');
const lblHigh = document.getElementById('tsLblHigh');
const cv = document.getElementById('tsCv');
const ctx = cv.getContext('2d');

let cw = 304, ch = 58, dpr = 1;
function resizeCv() {
  const r = cv.getBoundingClientRect();
  cw = Math.max(100, r.width || 304);
  ch = Math.max(40, r.height || 58);
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = Math.round(cw * dpr);
  cv.height = Math.round(ch * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeCv();
if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resizeCv).observe(cv);

function hexRgb(hex, fb) {
  const s = typeof hex === 'string' ? hex.replace('#', '').trim() : '';
  if (s.length === 6) {
    const n = parseInt(s, 16);
    if (!Number.isNaN(n)) return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  return fb || [37, 99, 235];
}
const rgba = (c, a) => 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')';

let params = Object.assign({}, FORMA.params);
const idle = FORMA.createIdleController(stage, 2400);
const tS = new FORMA.Spring(0.21, { stiffness: 160, damping: 20 });
let dragging = false;

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  if (u.reason === 'params') tS.set(FORMA.clamp(Number(params.temperature) || 0.55, 0.05, 1.0));
});

function updateFromPointer(clientX) {
  const r = wrap.getBoundingClientRect();
  let norm = FORMA.clamp((clientX - r.left) / Math.max(1, r.width), 0.05, 1.0);
  const snap = Number(params.snapStrength ?? 0.5);
  if (snap > 0) norm = FORMA.magneticSnap(norm, [0.2, 0.5, 0.8], 0.05, snap * 0.65);
  tS.set(norm);
}

card.addEventListener('pointerdown', (e) => { dragging = true; updateFromPointer(e.clientX); });
stage.addEventListener('pointermove', (e) => { if (dragging) updateFromPointer(e.clientX); });
window.addEventListener('pointerup', () => { dragging = false; });

const stops = [0.21, 0.65, 0.90, 0.42];
let stopClock = 0;
let stopIdx = 0;
const dotOffsets = [-1.45, -0.72, 0, 0.72, 1.45];

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle && !dragging) {
    stopClock += dt;
    if (stopClock > 1.35) {
      stopClock = 0;
      stopIdx = (stopIdx + 1) % stops.length;
    }
    tS.set(stops[stopIdx]);
  }
  const v = FORMA.clamp(tS.step(dt), 0.05, 1.0);
  const pct = v * 100;
  const w = wrap.getBoundingClientRect().width || 304;

  fill.style.width = pct.toFixed(2) + '%';
  thumb.style.transform = 'translateX(' + (v * w).toFixed(2) + 'px)';
  valEl.textContent = v.toFixed(2);

  lblLow.classList.toggle('active', v < 0.52);
  lblHigh.classList.toggle('creative-on', v >= 0.52);

  // Draw live Gaussian probability curve & 5 sample particles
  const dark = FORMA.theme === 'dark';
  const col = hexRgb(params.accent, [37, 99, 235]);
  ctx.clearRect(0, 0, cw, ch);

  const baseY = ch - 11;
  const sigma = 0.075 + v * 0.27;
  const peakH = (ch - 22) * (1.0 - v * 0.52);

  // Subtle horizontal baseline
  ctx.strokeStyle = dark ? 'rgba(148,163,184,0.16)' : 'rgba(148,163,184,0.28)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(10, baseY);
  ctx.lineTo(cw - 10, baseY);
  ctx.stroke();

  // Gaussian curve & soft fill
  ctx.beginPath();
  ctx.moveTo(10, baseY);
  for (let x = 10; x <= cw - 10; x += 2) {
    const nx = (x - cw * 0.5) / (cw * 0.45);
    const g = Math.exp(-(nx * nx) / (2 * sigma * sigma));
    const y = baseY - g * peakH;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(cw - 10, baseY);
  ctx.closePath();
  const fg = ctx.createLinearGradient(0, baseY - peakH, 0, baseY);
  fg.addColorStop(0, rgba(col, dark ? 0.28 : 0.16));
  fg.addColorStop(1, rgba(col, 0.01));
  ctx.fillStyle = fg;
  ctx.fill();

  ctx.beginPath();
  for (let x = 10; x <= cw - 10; x += 2) {
    const nx = (x - cw * 0.5) / (cw * 0.45);
    const g = Math.exp(-(nx * nx) / (2 * sigma * sigma));
    const y = baseY - g * peakH;
    if (x === 10) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = rgba(col, dark ? 0.65 : 0.45);
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // 5 sample token spheres dispersing smoothly with temperature
  for (let i = 0; i < dotOffsets.length; i++) {
    const spread = 14 + v * (cw * 0.25);
    const jitterX = Math.sin(elapsed * (1.8 + i * 0.45) + i * 1.9) * (1.5 + v * 7);
    const px = cw * 0.5 + dotOffsets[i] * spread + jitterX;
    const nx = (px - cw * 0.5) / (cw * 0.45);
    const g = Math.exp(-(nx * nx) / (2 * sigma * sigma));
    const bobY = Math.cos(elapsed * (2.4 + i * 0.35) + i * 1.2) * (1.2 + v * 5.2);
    const py = FORMA.clamp(baseY - 6 - g * peakH * 0.62 - v * 11 + bobY, 10, baseY - 6);
    const rad = i === 2 ? 4.4 : (i === 1 || i === 3 ? 3.8 : 3.2);

    ctx.save();
    ctx.shadowColor = rgba(col, 0.55);
    ctx.shadowBlur = 8;
    const dg = ctx.createRadialGradient(px - rad * 0.3, py - rad * 0.3, 0.5, px, py, rad);
    dg.addColorStop(0, '#93c5fd');
    dg.addColorStop(0.55, rgba(col, 0.96));
    dg.addColorStop(1, rgba(col, 0.72));
    ctx.fillStyle = dg;
    ctx.beginPath();
    ctx.arc(px, py, rad, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
});
`,
  },

  // 97. motion-citation-hover-pill
  {
    slug: 'motion-citation-hover-pill',
    section: 'motion',
    group: 'ai-agent',
    titleZh: '引用溯源悬浮预览芯片',
    titleEn: 'Citation Source Hover Chip',
    summaryZh: '暗黑行内编号 [1] [2] 引用芯片，悬停或轮播弹出弹簧景深溯源悬浮卡片并自动对齐指针。',
    summaryEn: 'Dark inline numbered citation chips popping crisp source preview cards aligned above the active chip.',
    tags: ['AI 交互', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'elevation', labelZh: '浮卡高度', labelEn: 'Card Lift', type: 'range', defaultValue: 10, min: 4, max: 20, step: 2, unit: 'px' },
      { key: 'cycleSpeed', labelZh: '轮播节奏', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '芯片主色', labelEn: 'Chip Accent', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<div class="cit-stage" id="citStage">
  <div class="cit-pop-track">
    <div class="cit-pop" id="citPop">
      <div class="cit-pop-top">
        <span class="cit-dot"></span>
        <span class="cit-spec mono" id="citSpec">MOTION_SPEC · Section 2</span>
        <span class="cit-arrow">↗</span>
      </div>
      <div class="cit-desc" id="citDesc">C2 quintic easing & damped spring</div>
      <div class="cit-stem" id="citStem"></div>
    </div>
  </div>
  <div class="cit-prose">
    <p>
      Deterministic timing
      <button class="cit-chip active" data-i="0" type="button">[1]</button>
      keeps motion crisp<br/>
      with instant pointer takeover on focus
      <button class="cit-chip" data-i="1" type="button">[2]</button>
    </p>
  </div>
</div>
`,
    css: `
.cit-stage {
  position: relative;
  width: 396px;
  max-width: 92%;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.cit-pop-track {
  position: relative;
  height: 58px;
  width: 100%;
}
.cit-pop {
  position: absolute;
  top: 0;
  left: 0;
  width: 244px;
  padding: 10px 14px;
  border-radius: 12px;
  background: linear-gradient(180deg, rgba(22, 30, 46, 0.96) 0%, rgba(14, 19, 30, 0.96) 100%);
  border: 1px solid color-mix(in srgb, var(--accent) 44%, rgba(148, 163, 184, 0.2));
  box-shadow:
    0 14px 34px rgba(0, 0, 0, 0.6),
    0 0 24px color-mix(in srgb, var(--accent) 22%, transparent),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
  will-change: transform, opacity;
}
[data-theme="light"] .cit-pop {
  background: #ffffff;
  border-color: color-mix(in srgb, var(--accent) 36%, rgba(148, 163, 184, 0.3));
  box-shadow: 0 14px 32px rgba(15, 23, 42, 0.12);
}
.cit-pop-top {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 4px;
}
.cit-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 8px var(--accent);
  flex-shrink: 0;
}
.cit-spec {
  font-size: 10.5px;
  font-weight: 700;
  color: #f1f5f9;
  letter-spacing: 0.02em;
  flex: 1;
}
[data-theme="light"] .cit-spec { color: #0f172a; }
.cit-arrow {
  font-size: 11px;
  color: rgba(148, 163, 184, 0.72);
}
.cit-desc {
  font-size: 10.5px;
  color: rgba(148, 163, 184, 0.85);
  line-height: 1.35;
}
[data-theme="light"] .cit-desc { color: #475569; }
.cit-stem {
  position: absolute;
  bottom: -11px;
  left: 50%;
  width: 1px;
  height: 11px;
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 65%, transparent), transparent);
}
.cit-prose {
  width: 100%;
  padding: 16px 20px;
  border-radius: 14px;
  background: linear-gradient(180deg, rgba(20, 25, 36, 0.92) 0%, rgba(14, 18, 27, 0.94) 100%);
  border: 1px solid rgba(148, 163, 184, 0.14);
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.5);
}
[data-theme="light"] .cit-prose {
  background: #ffffff;
  border-color: rgba(148, 163, 184, 0.26);
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.07);
}
.cit-prose p {
  margin: 0;
  font-size: 13px;
  line-height: 1.85;
  color: rgba(226, 232, 240, 0.84);
}
[data-theme="light"] .cit-prose p { color: #334155; }
.cit-chip {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 20px;
  padding: 0 6px;
  margin: 0 2px;
  border-radius: 6px;
  border: 1px solid rgba(148, 163, 184, 0.22);
  background: rgba(30, 41, 59, 0.65);
  color: rgba(148, 163, 184, 0.85);
  font-family: "SF Mono", Menlo, monospace;
  font-size: 10px;
  font-weight: 700;
  cursor: pointer;
  vertical-align: 1px;
  transition: background-color 200ms ease, border-color 200ms ease, color 200ms ease, box-shadow 200ms ease, transform 180ms ease;
}
[data-theme="light"] .cit-chip {
  background: #f1f5f9;
  color: #475569;
  border-color: #cbd5e1;
}
.cit-chip.active {
  background: color-mix(in srgb, var(--accent) 26%, #0f172a);
  border-color: color-mix(in srgb, var(--accent) 85%, #93c5fd);
  color: #dbeafe;
  box-shadow: 0 0 14px color-mix(in srgb, var(--accent) 52%, transparent);
  transform: translateY(-0.5px);
}
[data-theme="light"] .cit-chip.active {
  background: var(--accent);
  border-color: var(--accent);
  color: #ffffff;
}
`,
    js: `
const sources = [
  { spec: 'MOTION_SPEC · Section 2', desc: 'C2 quintic easing & damped spring' },
  { spec: 'UI_UX_SPEC · Section 4', desc: 'Zero-latency pointer takeover rules' },
];
const citStage = document.getElementById('citStage');
const pop = document.getElementById('citPop');
const specEl = document.getElementById('citSpec');
const descEl = document.getElementById('citDesc');
const chips = Array.from(document.querySelectorAll('.cit-chip'));

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 2400);

const xS = new FORMA.Spring(28, { stiffness: 240, damping: 24 });
const yS = new FORMA.Spring(0, { stiffness: 300, damping: 22 });
const scS = new FORMA.Spring(1, { stiffness: 320, damping: 24 });
let idx = 0, clock = 0;

function computeTargetX(i) {
  const sr = citStage.getBoundingClientRect();
  const cr = chips[i].getBoundingClientRect();
  const popW = pop.getBoundingClientRect().width || 244;
  const cx = (cr.left - sr.left) + cr.width * 0.5;
  return FORMA.clamp(cx - popW * 0.5, 4, Math.max(4, sr.width - popW - 4));
}

function show(i, snapX) {
  idx = ((i % sources.length) + sources.length) % sources.length;
  chips.forEach((c, k) => c.classList.toggle('active', k === idx));
  specEl.textContent = sources[idx].spec;
  descEl.textContent = sources[idx].desc;
  const tx = computeTargetX(idx);
  if (snapX) xS.snap(tx);
  else xS.set(tx);
  const lift = Number(params.elevation) || 10;
  yS.snap(lift * 0.6);
  yS.set(0);
  scS.snap(0.96);
  scS.set(1);
}
requestAnimationFrame(() => show(0, true));

chips.forEach((c, i) => {
  c.addEventListener('pointerenter', () => { idle.markInput(); clock = 0; show(i, false); });
  c.addEventListener('click', () => { idle.markInput(); clock = 0; show(i, false); });
});

FORMA.createLoop(({ dt, elapsed }) => {
  const spd = Number(params.cycleSpeed) || 1.0;
  clock += dt * spd;
  if (idle.idle && clock > 2.2) {
    clock = 0;
    show(idx + 1, false);
  }
  xS.set(computeTargetX(idx));
  const x = xS.step(dt);
  const y = yS.step(dt) + Math.sin(elapsed * 2.2) * 1.4;
  const sc = scS.step(dt);
  pop.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(2) + 'px,0) scale(' + sc.toFixed(3) + ')';
});
`,
  },

  // 98. motion-ai-rewrite-diff
  {
    slug: 'motion-ai-rewrite-diff',
    section: 'motion',
    group: 'ai-agent',
    titleZh: '智能润色高亮对比条',
    titleEn: 'AI Rewrite Diff Highlight',
    summaryZh: '极简智能改写对比卡片，光学扫描光束划除旧词、蓝色胶囊高亮新词，并支持一键 Accept 合入。',
    summaryEn: 'Minimalist inline AI rewrite card sweeping a cyan beam across old text into a highlighted diff with Accept & Undo.',
    tags: ['AI 交互', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'sweepSpeed', labelZh: '扫描速率', labelEn: 'Sweep Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.0, step: 0.1 },
      { key: 'highlightAlpha', labelZh: '高亮浓度', labelEn: 'Highlight', type: 'range', defaultValue: 0.14, min: 0.08, max: 0.3, step: 0.02 },
      { key: 'accent', labelZh: '润色主色', labelEn: 'Polish Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<div class="rw-scene">
  <div class="rw-aura" id="rwAura"></div>
  <div class="rw-card" id="rwCard">
    <div class="rw-beam" id="rwBeam"></div>
    <div class="rw-prose" id="rwProse">
      <span>Refine motion to </span><span class="rw-old" id="rwOld">make it fast</span><span class="rw-new" id="rwNew">achieve 60fps clarity</span><span> on every frame.</span>
    </div>
    <div class="rw-foot">
      <span class="rw-status" id="rwStatus">✦ Refined</span>
      <div class="rw-actions">
        <button class="rw-undo" id="rwUndo" type="button">Undo</button>
        <button class="rw-accept" id="rwAccept" type="button">✓ Accept</button>
      </div>
    </div>
  </div>
</div>
`,
    css: `
.rw-scene {
  position: relative;
  display: grid;
  place-items: center;
  padding: 28px;
  width: 100%;
}
.rw-aura {
  position: absolute;
  width: 318px;
  height: 118px;
  border-radius: 999px;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 26%, #60a5fa) 0%, color-mix(in srgb, var(--accent) 10%, transparent) 48%, transparent 74%);
  filter: blur(28px);
  pointer-events: none;
  transition: opacity 320ms ease;
}
.rw-card {
  position: relative;
  width: 334px;
  max-width: 92%;
  padding: 16px 18px 13px;
  border-radius: 16px;
  background: var(--card-bg);
  border: 1px solid rgba(148, 163, 184, 0.25);
  box-shadow:
    0 16px 38px rgba(15, 23, 42, 0.07),
    0 2px 6px rgba(15, 23, 42, 0.03);
  overflow: hidden;
}
[data-theme="dark"] .rw-card {
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.52);
}
.rw-beam {
  position: absolute;
  top: -12px;
  bottom: -12px;
  left: -42%;
  width: 136px;
  background: linear-gradient(90deg, transparent 0%, color-mix(in srgb, #60a5fa 12%, transparent) 36%, rgba(255, 255, 255, 0.42) 56%, color-mix(in srgb, #38bdf8 14%, transparent) 72%, transparent 100%);
  filter: blur(10px);
  pointer-events: none;
  z-index: 3;
  will-change: transform, opacity;
}
.rw-prose {
  position: relative;
  z-index: 2;
  font-size: 13px;
  line-height: 1.85;
  font-weight: 500;
  color: var(--ink);
  margin-bottom: 14px;
}
.rw-old {
  display: inline;
  color: var(--ink-3);
  text-decoration: line-through;
  text-decoration-color: rgba(148, 163, 184, 0.75);
  margin-right: 4px;
  transition: opacity 260ms ease;
}
.rw-old.hidden { display: none; }
.rw-new {
  display: inline-block;
  padding: 1px 8px;
  border-radius: 7px;
  font-weight: 600;
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 13%, transparent);
  border: 1px solid color-mix(in srgb, var(--accent) 26%, transparent);
  transition: background-color 280ms ease, border-color 280ms ease, color 280ms ease, padding 280ms ease, opacity 220ms ease;
}
.rw-new.applied {
  display: inline;
  padding: 0;
  border-color: transparent;
  background: transparent;
  color: var(--ink);
  font-weight: 500;
}
.rw-foot {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 10px;
  border-top: 1px solid var(--line);
}
.rw-status {
  font-size: 11px;
  font-weight: 600;
  color: var(--ink-3);
  transition: color 220ms ease;
}
.rw-status.applied { color: var(--accent); }
.rw-actions {
  display: flex;
  align-items: center;
  gap: 7px;
}
.rw-undo {
  border: 1px solid rgba(148, 163, 184, 0.3);
  background: var(--card-surface);
  color: var(--ink-2);
  font-size: 11px;
  font-weight: 600;
  padding: 5px 12px;
  border-radius: 999px;
  cursor: pointer;
}
.rw-accept {
  border: 0;
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 92%, #60a5fa), var(--accent));
  color: #ffffff;
  font-size: 11px;
  font-weight: 600;
  padding: 5px 13px;
  border-radius: 999px;
  cursor: pointer;
  box-shadow: 0 4px 12px color-mix(in srgb, var(--accent) 34%, transparent);
  transition: opacity 220ms ease, transform 220ms ease;
}
.rw-accept.hidden { display: none; }
`,
    js: `
const aura = document.getElementById('rwAura');
const beam = document.getElementById('rwBeam');
const oldEl = document.getElementById('rwOld');
const newEl = document.getElementById('rwNew');
const statusEl = document.getElementById('rwStatus');
const undoBtn = document.getElementById('rwUndo');
const acceptBtn = document.getElementById('rwAccept');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 2800);

// Cycle timeline: 0..0.9s optical scan sweep -> 0.9..2.55s refined diff -> 2.55..4.4s applied
let clock = 0.0;
let manualApplied = null;

function applyVisual(mode, sweepP) {
  const alpha = Number(params.highlightAlpha) || 0.14;
  if (mode === 'scan') {
    oldEl.classList.remove('hidden');
    oldEl.style.opacity = String(FORMA.clamp(1 - sweepP * 0.35, 0.55, 1).toFixed(2));
    newEl.classList.remove('applied');
    newEl.style.background = 'color-mix(in srgb, var(--accent) ' + Math.round(alpha * 100) + '%, transparent)';
    newEl.style.opacity = String(FORMA.clamp(sweepP * 1.3, 0.25, 1).toFixed(2));
    statusEl.textContent = '✦ Refining…';
    statusEl.classList.remove('applied');
    acceptBtn.classList.remove('hidden');
    acceptBtn.style.opacity = String(FORMA.clamp(0.45 + sweepP * 0.55, 0.45, 1).toFixed(2));
    aura.style.opacity = '0.72';
    beam.style.opacity = String((Math.sin(sweepP * Math.PI) * 0.52).toFixed(2));
    beam.style.transform = 'translate3d(' + (sweepP * 520).toFixed(1) + 'px, 0, 0)';
  } else if (mode === 'diff') {
    oldEl.classList.remove('hidden');
    oldEl.style.opacity = '0.68';
    newEl.classList.remove('applied');
    newEl.style.background = 'color-mix(in srgb, var(--accent) ' + Math.round(alpha * 100) + '%, transparent)';
    newEl.style.opacity = '1';
    statusEl.textContent = '✦ Refined';
    statusEl.classList.remove('applied');
    acceptBtn.classList.remove('hidden');
    acceptBtn.style.opacity = '1';
    aura.style.opacity = '0.78';
    beam.style.opacity = '0';
  } else {
    oldEl.classList.add('hidden');
    newEl.classList.add('applied');
    newEl.style.background = 'transparent';
    newEl.style.opacity = '1';
    statusEl.textContent = '✦ Applied';
    statusEl.classList.add('applied');
    acceptBtn.classList.add('hidden');
    aura.style.opacity = '0.28';
    beam.style.opacity = '0';
  }
}

acceptBtn.addEventListener('click', () => { idle.markInput(); manualApplied = true; applyVisual('applied', 1); });
undoBtn.addEventListener('click', () => { idle.markInput(); manualApplied = false; clock = 0; });

FORMA.createLoop(({ dt }) => {
  const spd = Number(params.sweepSpeed) || 1.0;
  if (idle.idle) manualApplied = null;

  if (manualApplied === true) {
    applyVisual('applied', 1);
    return;
  }

  clock = (clock + dt * spd) % 4.3;
  if (clock < 0.85) {
    applyVisual('scan', clock / 0.85);
  } else if (clock < 2.55 || manualApplied === false) {
    applyVisual('diff', 1);
  } else {
    applyVisual('applied', 1);
  }
});
`,
  },

  // 99. motion-multimodal-attach
  {
    slug: 'motion-multimodal-attach',
    section: 'motion',
    group: 'ai-agent',
    titleZh: '多模态附件磁吸扩展钮',
    titleEn: 'Multimodal Attach Fan Button',
    summaryZh: '暗黑悬浮 + 号触发钮以交错弹簧物理展开 Image、Code、Audio 多模态玻璃胶囊。',
    summaryEn: 'Dark floating + trigger fanning out Image, Code, and Audio glass pills with staggered spring momentum.',
    tags: ['AI 交互', '暗黑质感', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 300, min: 160, max: 440, step: 10 },
      { key: 'spread', labelZh: '展开间距', labelEn: 'Fan Spread', type: 'range', defaultValue: 82, min: 68, max: 98, step: 2, unit: 'px' },
      { key: 'accent', labelZh: '聚焦光色', labelEn: 'Focus Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
<div class="mm-stage">
  <div class="mm-row" id="mmRow">
    <button class="mm-plus" id="mmPlus" type="button" aria-label="Toggle attachments">
      <span class="mm-plus-glyph" id="mmGlyph">+</span>
    </button>
    <div class="mm-items" id="mmItems">
      <button class="mm-pill" data-i="0" type="button">
        <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="2" y="3" width="12" height="10" rx="2"/><circle cx="5.5" cy="6.5" r="1"/><path d="M2.5 11.5L6.2 8.2L9 10.6L11 8.8L13.5 11.5"/></svg>
        <span>Image</span>
      </button>
      <button class="mm-pill" data-i="1" type="button">
        <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M5.5 4.5L2 8L5.5 11.5M10.5 4.5L14 8L10.5 11.5M9 3.5L7 12.5"/></svg>
        <span>Code</span>
      </button>
      <button class="mm-pill" data-i="2" type="button">
        <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3 6.5V9.5M6 4V12M9 5.5V10.5M12 3V13"/></svg>
        <span>Audio</span>
      </button>
    </div>
  </div>
</div>
`,
    css: `
.mm-stage {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
}
.mm-row {
  position: relative;
  display: flex;
  align-items: center;
  height: 44px;
  width: 312px;
  max-width: 90vw;
}
.mm-plus {
  position: relative;
  z-index: 4;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid rgba(148, 163, 184, 0.30);
  background: linear-gradient(180deg, #1d2638 0%, #111622 100%);
  color: #f1f5f9;
  display: grid;
  place-items: center;
  cursor: pointer;
  flex-shrink: 0;
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.55);
  transition: border-color 180ms ease, box-shadow 180ms ease;
}
.mm-plus.open {
  border-color: color-mix(in srgb, var(--accent) 62%, rgba(255, 255, 255, 0.24));
  box-shadow:
    0 0 26px color-mix(in srgb, var(--accent) 36%, transparent),
    0 8px 22px rgba(0, 0, 0, 0.55);
}
[data-theme="light"] .mm-plus {
  background: #ffffff;
  color: #0f172a;
  border-color: rgba(148, 163, 184, 0.35);
  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.1);
}
.mm-plus-glyph {
  display: inline-block;
  font-size: 19px;
  font-weight: 400;
  line-height: 1;
  will-change: transform;
}
.mm-items {
  position: relative;
  flex: 1;
  height: 100%;
  display: flex;
  align-items: center;
}
.mm-pill {
  position: absolute;
  left: 10px;
  height: 32px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0 13px;
  border-radius: 999px;
  border: 1px solid rgba(148, 163, 184, 0.18);
  background: linear-gradient(180deg, rgba(22, 28, 42, 0.94) 0%, rgba(14, 19, 30, 0.94) 100%);
  color: rgba(226, 232, 240, 0.8);
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.45);
  will-change: transform, opacity;
  transition: border-color 140ms ease, color 140ms ease, box-shadow 140ms ease, background-color 140ms ease;
}
[data-theme="light"] .mm-pill {
  background: #ffffff;
  color: #334155;
  border-color: rgba(148, 163, 184, 0.28);
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.08);
}
.mm-pill:hover:not(.active) {
  border-color: rgba(148, 163, 184, 0.36);
  color: #f1f5f9;
  background: linear-gradient(180deg, rgba(30, 39, 58, 0.96) 0%, rgba(19, 25, 40, 0.96) 100%);
}
[data-theme="light"] .mm-pill:hover:not(.active) {
  border-color: rgba(148, 163, 184, 0.48);
  color: #0f172a;
  background: #f8fafc;
}
.mm-pill.active {
  border-color: color-mix(in srgb, var(--accent) 78%, rgba(255, 255, 255, 0.34));
  color: #f0f9ff;
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 28%, #16233b) 0%, color-mix(in srgb, var(--accent) 16%, #0f172a) 100%);
  box-shadow:
    0 0 24px color-mix(in srgb, var(--accent) 40%, transparent),
    0 6px 18px rgba(0, 0, 0, 0.45);
}
[data-theme="light"] .mm-pill.active {
  color: #0369a1;
  background: color-mix(in srgb, var(--accent) 12%, #ffffff);
  box-shadow: 0 6px 18px color-mix(in srgb, var(--accent) 22%, transparent);
}
.mm-pill.confirmed {
  border-color: color-mix(in srgb, var(--accent) 95%, #ffffff);
  box-shadow:
    0 0 0 2px color-mix(in srgb, var(--accent) 34%, transparent),
    0 0 28px color-mix(in srgb, var(--accent) 52%, transparent),
    0 6px 18px rgba(0, 0, 0, 0.45);
}
`,
    js: `
const rowEl = document.getElementById('mmRow');
const plus = document.getElementById('mmPlus');
const glyph = document.getElementById('mmGlyph');
const pills = Array.from(document.querySelectorAll('.mm-pill'));
const origIcons = pills.map((p) => {
  const svg = p.querySelector('svg');
  return svg ? svg.outerHTML : '';
});
const checkIcon = '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3.2 8.4 6.5 11.6 12.8 4.8"/></svg>';

let params = Object.assign({}, FORMA.params);
const idle = FORMA.createIdleController(stage, 2600);
const rotS = new FORMA.Spring(45, { stiffness: 300, damping: 20 });
const shiftS = new FORMA.Spring(0, { stiffness: 220, damping: 22 });
const itemS = pills.map(() => new FORMA.Spring(1, { stiffness: 300, damping: 20 }));
const popS = pills.map(() => new FORMA.Spring(0, { stiffness: 420, damping: 18 }));

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  const k = Number(params.stiffness) || 300;
  rotS.stiffness = k;
  itemS.forEach((s) => { s.stiffness = k; });
});

let open = true;
let activePill = -1;
let hoverPill = -1;
let clock = 0;
let confirmTimer = 0;

function clearConfirm() {
  clearTimeout(confirmTimer);
  confirmTimer = 0;
  pills.forEach((p, idx) => {
    p.classList.remove('confirmed');
    const svg = p.querySelector('svg');
    if (svg && origIcons[idx]) svg.outerHTML = origIcons[idx];
  });
}

function setOpen(next) {
  open = next;
  plus.classList.toggle('open', open);
  rotS.set(open ? 45 : 0);
  shiftS.set(open ? 0 : 122);
  if (!open) {
    clearConfirm();
    activePill = -1;
    hoverPill = -1;
    pills.forEach((p) => p.classList.remove('active'));
  }
}
setOpen(true);

function setFocus(i) {
  activePill = i;
  pills.forEach((p, k) => p.classList.toggle('active', k === activePill));
}

function confirmPill(i) {
  clearConfirm();
  setFocus(i);
  popS[i].impulse(2.4);
  const p = pills[i];
  p.classList.add('confirmed');
  const svg = p.querySelector('svg');
  if (svg) svg.outerHTML = checkIcon;
  confirmTimer = setTimeout(() => {
    clearConfirm();
  }, 950);
}

plus.addEventListener('click', () => { idle.markInput(); clock = 0; setOpen(!open); });
pills.forEach((p, i) => {
  p.addEventListener('pointerenter', () => { idle.markInput(); if (open) hoverPill = i; });
  p.addEventListener('pointerleave', () => { if (hoverPill === i) hoverPill = -1; });
  p.addEventListener('click', () => { idle.markInput(); if (open) confirmPill(i); });
});

FORMA.createLoop(({ dt }) => {
  clock += dt;
  if (idle.idle) {
    hoverPill = -1;
    // Open with clean single-chip focus sweep (Image -> Code -> Audio), collapse cleanly to +, then reopen
    const cyc = clock % 4.35;
    if (cyc < 2.85) {
      if (!open) setOpen(true);
      if (cyc < 0.95) setFocus(0);
      else if (cyc < 1.85) setFocus(1);
      else setFocus(2);
    } else {
      if (open) setOpen(false);
    }
  }

  const spread = Number(params.spread) || 82;
  const r = rotS.step(dt);
  const sx = shiftS.step(dt);
  glyph.style.transform = 'rotate(' + r.toFixed(1) + 'deg)';
  rowEl.style.transform = 'translate3d(' + sx.toFixed(1) + 'px, 0, 0)';

  pills.forEach((p, i) => {
    itemS[i].set(open ? 1 : 0);
    const v = itemS[i].step(dt);
    const pop = popS[i].step(dt);
    const isHov = open && i === hoverPill && i !== activePill;
    const tx = v * (i * spread);
    const ty = isHov ? -1.5 : 0;
    const sc = 0.72 + v * 0.28 + (i === activePill && open ? 0.03 : 0) + (isHov ? 0.015 : 0) + pop * 0.09;
    p.style.transform = 'translate3d(' + tx.toFixed(1) + 'px, ' + ty.toFixed(1) + 'px, 0) scale(' + sc.toFixed(3) + ')';
    p.style.opacity = String(FORMA.clamp(v * 1.25, 0, 1).toFixed(2));
    p.style.pointerEvents = v > 0.4 ? 'auto' : 'none';
  });
});
`,
  },

  // 100. motion-reasoning-accordion
  {
    slug: 'motion-reasoning-accordion',
    section: 'motion',
    group: 'ai-agent',
    titleZh: '思考链折叠展开胶囊',
    titleEn: 'Reasoning Trace Accordion',
    summaryZh: '可折叠的多步 AI 思考链时间轴卡片，沿垂直蓝线依次点亮各推理节点与耗时读数。',
    summaryEn: 'Collapsible multi-step AI reasoning timeline highlighting each step along a vertical progress rail.',
    tags: ['AI 交互', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stepPace', labelZh: '推理步速', labelEn: 'Step Pace', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1 },
      { key: 'stiffness', labelZh: '展开弹力', labelEn: 'Spring', type: 'range', defaultValue: 240, min: 140, max: 380, step: 10 },
      { key: 'accent', labelZh: '状态主色', labelEn: 'Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<div class="ra-box">
  <button class="ra-head" id="raHead" type="button">
    <span class="ra-spark">✦</span>
    <span class="ra-title">Thought for <strong>2.4s</strong></span>
    <span class="ra-chev" id="raChev">
      <svg viewBox="0 0 14 14" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5L7 4.5L11 8.5"/></svg>
    </span>
  </button>
  <div class="ra-body" id="raBody">
    <div class="ra-list">
      <div class="ra-rail"><div class="ra-rail-fill" id="raRailFill"></div></div>
      <div class="ra-step active" data-i="0"><span class="ra-dot"></span><span class="ra-txt">Parsed layout tokens &amp; bounds</span><span class="ra-ms mono">0.6s</span></div>
      <div class="ra-step" data-i="1"><span class="ra-dot"></span><span class="ra-txt">Verified 60fps spring continuity</span><span class="ra-ms mono">0.9s</span></div>
      <div class="ra-step" data-i="2"><span class="ra-dot"></span><span class="ra-txt">Synthesized minimal diff patch</span><span class="ra-ms mono">0.9s</span></div>
    </div>
  </div>
</div>
`,
    css: `
.ra-box {
  width: 356px;
  max-width: 92%;
  border-radius: 16px;
  background: var(--card-bg);
  border: 1px solid rgba(148, 163, 184, 0.25);
  box-shadow:
    0 14px 34px rgba(15, 23, 42, 0.06),
    0 2px 6px rgba(15, 23, 42, 0.03);
  overflow: hidden;
}
[data-theme="dark"] .ra-box {
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 20px 46px rgba(0, 0, 0, 0.52);
}
.ra-head {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 13px 16px;
  border: 0;
  background: transparent;
  color: var(--ink);
  cursor: pointer;
  text-align: left;
}
.ra-spark {
  color: var(--accent);
  font-size: 12px;
  line-height: 1;
}
.ra-title {
  flex: 1;
  font-size: 12.5px;
  font-weight: 500;
  color: var(--ink-2);
  font-variant-numeric: tabular-nums;
}
.ra-title strong { color: var(--ink); font-weight: 700; }
.ra-chev {
  display: grid;
  place-items: center;
  color: var(--ink-3);
  will-change: transform;
}
.ra-body {
  overflow: hidden;
  will-change: height, opacity;
}
.ra-list {
  position: relative;
  padding: 6px 10px 12px;
  border-top: 1px solid var(--line);
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.ra-rail {
  position: absolute;
  left: 20.5px;
  top: 20px;
  bottom: 24px;
  width: 1.5px;
  background: rgba(148, 163, 184, 0.24);
  border-radius: 99px;
  overflow: hidden;
}
.ra-rail-fill {
  width: 100%;
  height: 33%;
  background: var(--accent);
  transition: height 280ms cubic-bezier(0.22, 1, 0.36, 1);
}
.ra-step {
  position: relative;
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 7px 10px 7px 7px;
  border-radius: 9px;
  font-size: 12px;
  color: var(--ink-2);
  transition: background-color 220ms ease, color 220ms ease;
}
.ra-step.active {
  background: color-mix(in srgb, var(--accent) 8%, transparent);
  color: var(--ink);
  font-weight: 600;
}
.ra-dot {
  position: relative;
  z-index: 2;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--card-bg);
  border: 1.8px solid rgba(148, 163, 184, 0.45);
  flex-shrink: 0;
  transition: border-color 220ms ease, background-color 220ms ease, box-shadow 220ms ease;
}
.ra-step.done .ra-dot {
  border-color: color-mix(in srgb, var(--accent) 55%, #93c5fd);
  background: color-mix(in srgb, var(--accent) 22%, var(--card-bg));
}
.ra-step.active .ra-dot {
  border-color: var(--accent);
  background: var(--accent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 20%, transparent);
}
.ra-txt { flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ra-ms {
  font-size: 10.5px;
  color: var(--ink-3);
  font-variant-numeric: tabular-nums;
}
.ra-step.active .ra-ms { color: var(--accent); font-weight: 600; }
`,
    js: `
const head = document.getElementById('raHead');
const body = document.getElementById('raBody');
const chev = document.getElementById('raChev');
const railFill = document.getElementById('raRailFill');
const steps = Array.from(document.querySelectorAll('.ra-step'));

let params = Object.assign({}, FORMA.params);
const openS = new FORMA.Spring(0.55, { stiffness: 240, damping: 24 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  openS.stiffness = Number(params.stiffness) || 240;
});

const idle = FORMA.createIdleController(stage, 2800);
let isOpen = true;
let traceClock = 0.0;

head.addEventListener('click', () => {
  idle.markInput();
  isOpen = !isOpen;
  openS.set(isOpen ? 1 : 0);
});

FORMA.createLoop(({ dt }) => {
  const pace = Number(params.stepPace) || 1.0;
  traceClock = (traceClock + dt * pace) % 4.6;

  // Cycle active step smoothly across 0 -> 1 -> 2 -> 0, then collapse near end
  const activeStep = Math.floor(traceClock / 0.85) % steps.length;
  steps.forEach((el, i) => {
    el.classList.toggle('active', i === activeStep);
    el.classList.toggle('done', i < activeStep);
  });
  railFill.style.height = (activeStep === 0 ? 12 : activeStep === 1 ? 54 : 100) + '%';

  if (idle.idle) {
    isOpen = traceClock < 3.45;
    openS.set(isOpen ? 1 : 0);
  }

  const v = FORMA.clamp(openS.step(dt), 0, 1);
  body.style.height = (v * 114).toFixed(1) + 'px';
  body.style.opacity = String(v.toFixed(2));
  chev.style.transform = 'rotate(' + ((1 - v) * 180).toFixed(1) + 'deg)';
});
`,
  },

  // 101. motion-prompt-enhance-btn
  {
    slug: 'motion-prompt-enhance-btn',
    section: 'motion',
    group: 'ai-agent',
    titleZh: '一键提示词增强光束钮',
    titleEn: 'One-Click Prompt Enhance Beam',
    summaryZh: '暗黑悬浮金属胶囊按钮，高能冰蓝彗星光束沿圆角边缘疾驰环绕后丝滑切换至 Enhanced ✓ 状态。',
    summaryEn: 'Obsidian floating pill button with a high-energy cyan comet orbiting its rim before settling into Enhanced ✓.',
    tags: ['AI 交互', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'beamSpeed', labelZh: '光束转速', labelEn: 'Beam Speed', type: 'range', defaultValue: 1.15, min: 0.4, max: 2.4, step: 0.05 },
      { key: 'glowIntensity', labelZh: '光晕强度', labelEn: 'Glow', type: 'range', defaultValue: 1.15, min: 0.4, max: 2.0, step: 0.05 },
      { key: 'accent', labelZh: '光束主色', labelEn: 'Beam Color', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
<div class="pe-scene">
  <button class="pe-btn" id="peBtn" type="button">
    <svg class="pe-svg" viewBox="0 0 212 62" width="212" height="62" aria-hidden="true">
      <defs>
        <filter id="peBlur" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2.8" />
        </filter>
      </defs>
      <rect class="pe-track-rect" x="6" y="6" width="200" height="50" rx="25" ry="25" fill="none" />
      <rect class="pe-trail-glow" id="peTrailGlow" x="6" y="6" width="200" height="50" rx="25" ry="25" fill="none" filter="url(#peBlur)" />
      <rect class="pe-trail-core" id="peTrailCore" x="6" y="6" width="200" height="50" rx="25" ry="25" fill="none" />
    </svg>
    <span class="pe-flare" id="peFlare"></span>
    <span class="pe-inner">
      <span class="pe-star" id="peStar">✦</span>
      <span class="pe-label" id="peLabel">Enhance</span>
      <span class="pe-check" id="peCheck">✓</span>
    </span>
  </button>
</div>
`,
    css: `
.pe-scene {
  display: grid;
  place-items: center;
  padding: 40px;
}
.pe-btn {
  position: relative;
  width: 200px;
  height: 50px;
  border-radius: 999px;
  border: 0;
  padding: 0;
  background: linear-gradient(180deg, #1b2232 0%, #0e131e 52%, #0a0e17 100%);
  box-shadow:
    0 18px 42px rgba(0, 0, 0, 0.7),
    inset 0 1px 1px rgba(255, 255, 255, 0.14),
    inset 0 -1px 2px rgba(0, 0, 0, 0.65);
  cursor: pointer;
  overflow: visible;
  transition: transform 160ms cubic-bezier(0.22, 1, 0.36, 1);
}
[data-theme="light"] .pe-btn {
  background: linear-gradient(180deg, #1e293b 0%, #0f172a 100%);
  box-shadow: 0 14px 32px rgba(15, 23, 42, 0.24);
}
.pe-btn:active { transform: scale(0.96); }
.pe-svg {
  position: absolute;
  top: -6px;
  left: -6px;
  width: 212px;
  height: 62px;
  pointer-events: none;
  overflow: visible;
}
.pe-track-rect {
  stroke: rgba(148, 163, 184, 0.22);
  stroke-width: 1.1;
}
.pe-trail-glow {
  stroke: var(--accent);
  stroke-width: 2.6;
  stroke-linecap: round;
  stroke-dasharray: 64 398;
}
.pe-trail-core {
  stroke: #e0f2fe;
  stroke-width: 1.15;
  stroke-linecap: round;
  stroke-dasharray: 34 428;
}
.pe-flare {
  position: absolute;
  top: 0;
  left: 0;
  width: 11px;
  height: 11px;
  margin-left: -5.5px;
  margin-top: -5.5px;
  border-radius: 50%;
  background: radial-gradient(circle, #ffffff 0%, #bae6fd 38%, color-mix(in srgb, var(--accent) 62%, transparent) 66%, transparent 100%);
  box-shadow: 0 0 11px 2px var(--accent);
  pointer-events: none;
  will-change: transform, opacity;
}
.pe-btn.done {
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 16%, #1b2436) 0%, #0e1421 56%, #0a0f19 100%);
}
.pe-inner {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: #f8fafc;
  font-size: 13.5px;
  font-weight: 600;
  letter-spacing: -0.01em;
}
.pe-star {
  color: color-mix(in srgb, var(--accent) 88%, #e0f2fe);
  font-size: 13px;
  will-change: transform;
}
.pe-check {
  color: var(--accent);
  font-size: 13px;
  font-weight: 700;
  display: none;
}
.pe-btn.done .pe-check { display: inline; }
`,
    js: `
const btn = document.getElementById('peBtn');
const trailGlow = document.getElementById('peTrailGlow');
const trailCore = document.getElementById('peTrailCore');
const flare = document.getElementById('peFlare');
const star = document.getElementById('peStar');
const label = document.getElementById('peLabel');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

// Exact perimeter math for 200x50 pill (straight=150, radius=25)
const W = 200, H = 50, R = 25, STRAIGHT = W - 2 * R;
const ARC = Math.PI * R;
const PERIM = 2 * STRAIGHT + 2 * ARC;

function pointOnPill(s) {
  let d = ((s % PERIM) + PERIM) % PERIM;
  // Top straight (left -> right)
  if (d < STRAIGHT) return [R + d, 0];
  d -= STRAIGHT;
  // Right semicircle (-PI/2 -> +PI/2)
  if (d < ARC) {
    const a = -Math.PI * 0.5 + (d / ARC) * Math.PI;
    return [W - R + Math.cos(a) * R, R + Math.sin(a) * R];
  }
  d -= ARC;
  // Bottom straight (right -> left)
  if (d < STRAIGHT) return [W - R - d, H];
  d -= STRAIGHT;
  // Left semicircle (+PI/2 -> +3PI/2)
  const a = Math.PI * 0.5 + (d / ARC) * Math.PI;
  return [R + Math.cos(a) * R, R + Math.sin(a) * R];
}

// Start mid-orbit on left curve so t=0.45s immediately showcases the luminous comet
let cycle = 0.0;
btn.addEventListener('click', () => { cycle = 0; });

FORMA.createLoop(({ dt, elapsed }) => {
  const spd = Number(params.beamSpeed) || 1.15;
  const glow = Number(params.glowIntensity) || 1.15;

  cycle = (cycle + dt) % 4.15;
  const orbiting = cycle < 1.55;
  const enhanced = cycle >= 1.55 && cycle < 2.95;

  btn.classList.toggle('done', enhanced);
  label.textContent = enhanced ? 'Enhanced' : 'Enhance';

  if (orbiting) {
    const headDist = (PERIM * 0.08 + cycle * PERIM * 0.88 * spd) % PERIM;
    const [fx, fy] = pointOnPill(headDist);
    // Align razor-fine comet tail cleanly behind headDist
    const glowLen = 64;
    const coreLen = 34;
    trailGlow.setAttribute('stroke-dasharray', glowLen + ' ' + (PERIM - glowLen).toFixed(1));
    trailGlow.setAttribute('stroke-dashoffset', (-(headDist - glowLen)).toFixed(1));
    trailCore.setAttribute('stroke-dasharray', coreLen + ' ' + (PERIM - coreLen).toFixed(1));
    trailCore.setAttribute('stroke-dashoffset', (-(headDist - coreLen)).toFixed(1));
    trailGlow.style.opacity = String(FORMA.clamp(0.76 * glow, 0.25, 1).toFixed(2));
    trailCore.style.opacity = String(FORMA.clamp(0.92 * glow, 0.3, 1).toFixed(2));

    flare.style.transform = 'translate3d(' + fx.toFixed(1) + 'px,' + fy.toFixed(1) + 'px,0) scale(' + (0.92 + 0.14 * Math.sin(elapsed * 14)).toFixed(2) + ')';
    flare.style.opacity = String(FORMA.clamp(0.95 * glow, 0.3, 1).toFixed(2));
    star.style.transform = 'rotate(' + ((elapsed * 160 * spd) % 360).toFixed(1) + 'deg) scale(1.08)';
    btn.style.boxShadow =
      '0 18px 42px rgba(0,0,0,0.7), 0 0 ' + Math.round(22 * glow) + 'px color-mix(in srgb, var(--accent) 22%, transparent), inset 0 1px 1px rgba(255,255,255,0.14)';
  } else if (enhanced) {
    // Calm luminous verified state
    trailGlow.setAttribute('stroke-dasharray', PERIM.toFixed(1) + ' 0');
    trailCore.setAttribute('stroke-dasharray', PERIM.toFixed(1) + ' 0');
    trailGlow.style.opacity = String(FORMA.clamp(0.28 * glow, 0.1, 0.5).toFixed(2));
    trailCore.style.opacity = '0.26';
    flare.style.opacity = '0';
    star.style.transform = 'rotate(0deg) scale(1)';
    btn.style.boxShadow =
      '0 18px 42px rgba(0,0,0,0.7), 0 0 ' + Math.round(28 * glow) + 'px color-mix(in srgb, var(--accent) 26%, transparent), inset 0 1px 1px rgba(255,255,255,0.16)';
  } else {
    // Calm idle before next enhance pulse
    trailGlow.style.opacity = '0.08';
    trailCore.style.opacity = '0.08';
    flare.style.opacity = '0';
    star.style.transform = 'rotate(0deg) scale(1)';
    btn.style.boxShadow = '0 18px 42px rgba(0,0,0,0.7), inset 0 1px 1px rgba(255,255,255,0.14)';
  }
});
`,
  },

  // 102. motion-prompt-chip-bar
  {
    slug: 'motion-prompt-chip-bar',
    section: 'motion',
    group: 'ai-agent',
    titleZh: '提示词预设快捷芯片栏',
    titleEn: 'Preset Prompt Chip Bar',
    summaryZh: '横向预设快捷芯片点击后化作飞行胶囊沿弹簧弧线跃入输入框，并同步点亮发送钮。',
    summaryEn: 'Horizontal preset chips launching as flying ghost pills along a spring arc straight into the prompt bar.',
    tags: ['AI 交互', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'springTension', labelZh: '吸附张力', labelEn: 'Spring Tension', type: 'range', defaultValue: 280, min: 160, max: 420, step: 10 },
      { key: 'chipGap', labelZh: '芯片间距', labelEn: 'Chip Gap', type: 'range', defaultValue: 8, min: 4, max: 16, step: 1, unit: 'px' },
      { key: 'accent', labelZh: '焦点主色', labelEn: 'Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<div class="pc-wrap" id="pcWrap">
  <div class="pc-input" id="pcInput">
    <span class="pc-spark">✦</span>
    <span class="pc-slot" id="pcSlot">
      <span class="pc-val" id="pcVal">Ask anything…</span><span class="pc-cursor" id="pcCur"></span>
    </span>
    <button class="pc-send" id="pcSend" type="button" aria-label="Send">↑</button>
  </div>
  <div class="pc-bar" id="pcBar">
    <button class="pc-chip active" data-t="Refactor UI" type="button">
      <svg viewBox="0 0 14 14" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M2.5 7a4.5 4.5 0 1 1 1.2 3.1M2.5 10.5V7.3h3.2"/></svg>
      <span>Refactor UI</span>
    </button>
    <button class="pc-chip" data-t="Add spring" type="button">
      <svg viewBox="0 0 14 14" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M2 7c1.5-3.5 3.5-3.5 5 0s3.5 3.5 5 0"/></svg>
      <span>Add spring</span>
    </button>
    <button class="pc-chip" data-t="Bake 60fps" type="button">
      <svg viewBox="0 0 14 14" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M8 1.5L3 8h4l-1 4.5L11 6H7z"/></svg>
      <span>Bake 60fps</span>
    </button>
  </div>
  <div class="pc-fly" id="pcFly">Refactor UI</div>
</div>
`,
    css: `
.pc-wrap {
  position: relative;
  width: 344px;
  max-width: 92%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 11px;
}
.pc-input {
  position: relative;
  width: 100%;
  height: 46px;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 0 7px 0 16px;
  border-radius: 999px;
  background: var(--card-bg);
  border: 1px solid rgba(148, 163, 184, 0.28);
  box-shadow:
    0 12px 28px rgba(15, 23, 42, 0.06),
    0 2px 6px rgba(15, 23, 42, 0.03);
  transition: border-color 220ms ease, box-shadow 220ms ease;
}
.pc-input.filled {
  border-color: color-mix(in srgb, var(--accent) 42%, rgba(148, 163, 184, 0.25));
  box-shadow:
    0 12px 30px color-mix(in srgb, var(--accent) 14%, rgba(15, 23, 42, 0.06)),
    0 0 0 3px color-mix(in srgb, var(--accent) 7%, transparent);
}
[data-theme="dark"] .pc-input {
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.48);
}
.pc-spark { color: var(--accent); font-size: 12px; flex-shrink: 0; }
.pc-slot {
  flex: 1;
  display: inline-flex;
  align-items: center;
  min-width: 0;
}
.pc-val {
  font-size: 13px;
  font-weight: 500;
  color: var(--ink);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.pc-val.placeholder { color: var(--ink-3); font-weight: 400; }
.pc-cursor {
  width: 1.6px;
  height: 14px;
  margin-left: 2px;
  background: var(--accent);
  border-radius: 2px;
}
.pc-send {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 0;
  background: rgba(148, 163, 184, 0.22);
  color: var(--ink-3);
  font-size: 14px;
  font-weight: 700;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  cursor: pointer;
  transition: background-color 220ms ease, color 220ms ease, box-shadow 220ms ease, transform 160ms ease;
}
.pc-input.filled .pc-send {
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 88%, #60a5fa), var(--accent));
  color: #ffffff;
  box-shadow: 0 4px 14px color-mix(in srgb, var(--accent) 40%, transparent);
}
.pc-send:active { transform: scale(0.92); }
.pc-bar {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
}
.pc-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid rgba(148, 163, 184, 0.28);
  background: var(--card-bg);
  color: var(--ink-2);
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
  transition: transform 180ms ease, border-color 180ms ease, color 180ms ease, background-color 180ms ease;
}
.pc-chip.active {
  border-color: color-mix(in srgb, var(--accent) 52%, transparent);
  background: color-mix(in srgb, var(--accent) 9%, var(--card-bg));
  color: var(--accent);
  font-weight: 600;
}
.pc-fly {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 6;
  padding: 5px 11px;
  border-radius: 999px;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 12%, #ffffff);
  border: 1px solid color-mix(in srgb, var(--accent) 50%, transparent);
  box-shadow: 0 8px 20px color-mix(in srgb, var(--accent) 26%, transparent);
  pointer-events: none;
  opacity: 0;
  will-change: transform, opacity;
}
[data-theme="dark"] .pc-fly {
  background: color-mix(in srgb, var(--accent) 24%, #0f172a);
  color: #dbeafe;
}
`,
    js: `
const wrapEl = document.getElementById('pcWrap');
const inputEl = document.getElementById('pcInput');
const slotEl = document.getElementById('pcSlot');
const valEl = document.getElementById('pcVal');
const curEl = document.getElementById('pcCur');
const barEl = document.getElementById('pcBar');
const sendBtn = document.getElementById('pcSend');
const flyEl = document.getElementById('pcFly');
const chips = Array.from(document.querySelectorAll('.pc-chip'));

let params = Object.assign({}, FORMA.params);
const flyP = new FORMA.Spring(1, { stiffness: 280, damping: 22 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  flyP.stiffness = Number(params.springTension) || 280;
  barEl.style.gap = (Number(params.chipGap) || 8) + 'px';
});

const idle = FORMA.createIdleController(stage, 2400);
let idx = 0;
let clock = 0.75;
let fromX = 24, fromY = 58, toX = 36, toY = 10;
let landed = false;

function launchChip(i) {
  idx = ((i % chips.length) + chips.length) % chips.length;
  chips.forEach((c, k) => c.classList.toggle('active', k === idx));
  const c = chips[idx];
  const wr = wrapEl.getBoundingClientRect();
  const cr = c.getBoundingClientRect();
  const sr = slotEl.getBoundingClientRect();
  fromX = cr.left - wr.left;
  fromY = cr.top - wr.top;
  toX = sr.left - wr.left - 4;
  toY = sr.top - wr.top - 4;
  flyEl.textContent = c.dataset.t;
  landed = false;
  inputEl.classList.remove('filled');
  valEl.textContent = 'Ask anything…';
  valEl.classList.add('placeholder');
  flyP.snap(0);
  flyP.set(1);
}

requestAnimationFrame(() => launchChip(0));

chips.forEach((c, i) => c.addEventListener('click', () => { idle.markInput(); clock = 0; launchChip(i); }));
sendBtn.addEventListener('click', () => { idle.markInput(); clock = 0; launchChip(idx + 1); });

FORMA.createLoop(({ dt, elapsed }) => {
  clock += dt;
  if (idle.idle && clock > 1.2) {
    clock = 0;
    launchChip(idx + 1);
  }

  const p = FORMA.clamp(flyP.step(dt), 0, 1.04);
  if (p < 0.94 && !landed) {
    const arcLift = Math.sin(FORMA.clamp(p, 0, 1) * Math.PI) * -18;
    const x = FORMA.lerp(fromX, toX, p);
    const y = FORMA.lerp(fromY, toY, p) + arcLift;
    const sc = 1 - p * 0.06;
    flyEl.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) scale(' + sc.toFixed(3) + ')';
    flyEl.style.opacity = String(FORMA.clamp(1 - Math.max(0, (p - 0.72) / 0.22), 0, 1).toFixed(2));
  } else if (!landed) {
    landed = true;
    flyEl.style.opacity = '0';
    valEl.textContent = chips[idx].dataset.t;
    valEl.classList.remove('placeholder');
    inputEl.classList.add('filled');
  }

  chips.forEach((c, k) => {
    const lift = k === idx ? -1.8 - Math.sin(elapsed * 3.6) * 1.2 : 0;
    c.style.transform = 'translate3d(0,' + lift.toFixed(2) + 'px,0)';
  });
  curEl.style.opacity = landed ? String((0.2 + 0.8 * Math.abs(Math.sin(elapsed * 4.5))).toFixed(2)) : '0';
});
`,
  },

  // 103. motion-agent-tool-trace
  {
    slug: 'motion-agent-tool-trace',
    section: 'motion',
    group: 'ai-agent',
    titleZh: '智能体工具调用折叠条',
    titleEn: 'Agent Tool Call Trace',
    summaryZh: '暗黑多步骤智能体工具调用追踪卡片，沿发光时间轴依次完成旋转加载至蓝色校验对勾。',
    summaryEn: 'Dark agent tool execution card stepping down a luminous vertical rail from spinner to verified blue checks.',
    tags: ['AI 交互', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'pace', labelZh: '执行节奏', labelEn: 'Execution Pace', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1 },
      { key: 'glow', labelZh: '状态光晕', labelEn: 'Status Glow', type: 'range', defaultValue: 1.0, min: 0.3, max: 1.8, step: 0.1 },
      { key: 'accent', labelZh: '验证主色', labelEn: 'Trace Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
<div class="at-card" id="atCard">
  <div class="at-head">
    <span class="at-head-ic" id="atHeadIc"></span>
    <span class="at-title">3 tool calls</span>
    <span class="at-chev">
      <svg viewBox="0 0 14 14" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 5.2L7 9.2L11 5.2"/></svg>
    </span>
  </div>
  <div class="at-body">
    <div class="at-rail"><div class="at-rail-fill" id="atRailFill"></div></div>
    <div class="at-rows">
      <div class="at-row" data-i="0"><span class="at-dot"></span><span class="at-fn mono">read_tokens()</span><span class="at-stat-ic"></span></div>
      <div class="at-row" data-i="1"><span class="at-dot"></span><span class="at-fn mono">audit_curves()</span><span class="at-stat-ic"></span></div>
      <div class="at-row" data-i="2"><span class="at-dot"></span><span class="at-fn mono">export_bundle()</span><span class="at-stat-ic"></span></div>
    </div>
  </div>
</div>
`,
    css: `
.at-card {
  width: 348px;
  max-width: 92%;
  border-radius: 16px;
  background: linear-gradient(180deg, #101522 0%, #0b0f19 100%);
  border: 1px solid rgba(148, 163, 184, 0.16);
  box-shadow:
    0 24px 56px rgba(0, 0, 0, 0.65),
    0 0 28px color-mix(in srgb, var(--accent) 12%, transparent),
    inset 0 1px 0 rgba(255, 255, 255, 0.07);
  overflow: hidden;
  cursor: pointer;
}
[data-theme="light"] .at-card {
  background: #ffffff;
  border-color: rgba(148, 163, 184, 0.26);
  box-shadow: 0 16px 38px rgba(15, 23, 42, 0.08);
}
.at-head {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 12px 15px;
  border-bottom: 1px solid rgba(148, 163, 184, 0.1);
}
[data-theme="light"] .at-head { border-bottom-color: rgba(148, 163, 184, 0.18); }
.at-head-ic {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 1.6px solid color-mix(in srgb, var(--accent) 85%, #e0f2fe);
  border-top-color: transparent;
  display: grid;
  place-items: center;
  font-size: 8.5px;
  font-weight: 700;
  color: #e0f2fe;
  flex-shrink: 0;
}
.at-head-ic.done {
  border-color: var(--accent);
  background: color-mix(in srgb, var(--accent) 26%, rgba(15, 23, 42, 0.7));
  box-shadow: 0 0 10px color-mix(in srgb, var(--accent) 70%, transparent);
}
.at-title {
  flex: 1;
  font-size: 12px;
  font-weight: 600;
  color: #e2e8f0;
  letter-spacing: -0.01em;
}
[data-theme="light"] .at-title { color: #0f172a; }
.at-chev { color: rgba(148, 163, 184, 0.55); display: grid; place-items: center; }
.at-body {
  position: relative;
  padding: 10px 12px 13px;
}
.at-rail {
  position: absolute;
  left: 22.5px;
  top: 22px;
  bottom: 24px;
  width: 1.5px;
  background: rgba(148, 163, 184, 0.15);
  border-radius: 99px;
  overflow: hidden;
}
.at-rail-fill {
  width: 100%;
  height: 0%;
  background: linear-gradient(180deg, var(--accent), #60a5fa);
  transition: height 280ms cubic-bezier(0.22, 1, 0.36, 1);
}
.at-rows {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.at-row {
  position: relative;
  display: flex;
  align-items: center;
  gap: 11px;
  height: 31px;
  padding: 0 10px 0 8px;
  border-radius: 9px;
  border: 1px solid transparent;
  transition: background-color 140ms ease, border-color 140ms ease, opacity 180ms ease, transform 180ms ease;
}
.at-row.pending { opacity: 0.08; transform: translateY(3px); }
.at-row.pending .at-stat-ic { opacity: 0; }
.at-row.running {
  opacity: 1;
  transform: translateY(0);
  background: color-mix(in srgb, var(--accent) 12%, rgba(15, 23, 42, 0.5));
  border-color: color-mix(in srgb, var(--accent) 32%, transparent);
}
[data-theme="light"] .at-row.running {
  background: color-mix(in srgb, var(--accent) 10%, #f8fafc);
}
.at-row.done { opacity: 0.94; transform: translateY(0); }
.at-dot {
  position: relative;
  z-index: 2;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(148, 163, 184, 0.4);
  flex-shrink: 0;
}
.at-row.running .at-dot,
.at-row.done .at-dot {
  background: var(--accent);
  box-shadow: 0 0 8px var(--accent);
}
.at-fn {
  flex: 1;
  font-size: 11.5px;
  color: rgba(226, 232, 240, 0.92);
}
[data-theme="light"] .at-fn { color: #1e293b; }
.at-stat-ic {
  width: 15px;
  height: 15px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 9px;
  font-weight: 700;
  flex-shrink: 0;
}
.at-row.running .at-stat-ic {
  border: 1.6px solid var(--accent);
  border-top-color: transparent;
}
.at-row.done .at-stat-ic {
  background: color-mix(in srgb, var(--accent) 22%, rgba(30, 58, 138, 0.5));
  border: 1px solid color-mix(in srgb, var(--accent) 72%, #93c5fd);
  color: #e0f2fe;
}
[data-theme="light"] .at-row.done .at-stat-ic {
  background: var(--accent);
  border-color: var(--accent);
  color: #ffffff;
}
`,
    js: `
const card = document.getElementById('atCard');
const headIc = document.getElementById('atHeadIc');
const railFill = document.getElementById('atRailFill');
const rows = Array.from(document.querySelectorAll('.at-row'));

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

let clock = 0.0;
card.addEventListener('click', () => { clock = 0; });

FORMA.createLoop(({ dt, elapsed }) => {
  const pace = Number(params.pace) || 1.0;
  const glow = Number(params.glow) || 1.0;
  clock = (clock + dt * pace) % 4.5;

  // 0..1.05s row0 running -> 1.05..2.00s row1 running -> 2.00..3.15s row2 running -> 3.15..4.5s all done
  let active = 0;
  if (clock >= 3.15) active = 3;
  else if (clock >= 2.0) active = 2;
  else if (clock >= 1.05) active = 1;

  const allDone = active >= rows.length;
  headIc.classList.toggle('done', allDone);
  headIc.textContent = allDone ? '✓' : '';
  headIc.style.transform = allDone ? 'none' : 'rotate(' + ((elapsed * 320) % 360).toFixed(0) + 'deg)';

  railFill.style.height = (active === 0 ? 15 : active === 1 ? 52 : 100) + '%';

  rows.forEach((row, i) => {
    const ic = row.querySelector('.at-stat-ic');
    const isDone = i < active;
    const isRun = i === active && !allDone;
    row.classList.toggle('done', isDone);
    row.classList.toggle('running', isRun);
    row.classList.toggle('pending', !isDone && !isRun);
    ic.textContent = isDone ? '✓' : '';
    ic.style.transform = isRun ? 'rotate(' + ((elapsed * 340) % 360).toFixed(0) + 'deg)' : 'none';
    ic.style.boxShadow = isDone
      ? '0 0 ' + Math.round(10 * glow) + 'px color-mix(in srgb, var(--accent) 48%, transparent)'
      : 'none';
  });
});
`,
  },

  // 104. motion-context-window-bar
  {
    slug: 'motion-context-window-bar',
    section: 'motion',
    group: 'ai-agent',
    titleZh: '上下文窗口占比分段条',
    titleEn: 'Context Window Segmented Bar',
    summaryZh: '极简分段上下文窗口占比卡片，清晰拆解 System、Files 与 Chat Token 并在聚焦段呈现浮起辉光。',
    summaryEn: 'Clean segmented context window card breaking down System, Files, and Chat tokens with active segment glow.',
    tags: ['AI 交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'chatLoad', labelZh: '对话占比', labelEn: 'Chat Load %', type: 'range', defaultValue: 12, min: 6, max: 28, step: 2, unit: '%' },
      { key: 'barHeight', labelZh: '进度条高', labelEn: 'Bar Height', type: 'range', defaultValue: 9, min: 6, max: 16, step: 1, unit: 'px' },
      { key: 'accent', labelZh: '文件段色', labelEn: 'Files Color', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<div class="cw-card">
  <div class="cw-head">
    <span class="cw-title">Context Window</span>
    <span class="cw-total mono" id="cwTotal"><strong>64k</strong> / 128k</span>
  </div>
  <div class="cw-bar" id="cwBar">
    <button class="cw-seg s0 active" data-i="0" type="button" aria-label="System"></button>
    <button class="cw-seg s1" data-i="1" type="button" aria-label="Files"></button>
    <button class="cw-seg s2" data-i="2" type="button" aria-label="Chat"></button>
  </div>
  <div class="cw-foot">
    <div class="cw-legend">
      <button class="cw-item active" data-i="0" type="button"><i class="dot d0"></i>System</button>
      <button class="cw-item" data-i="1" type="button"><i class="dot d1"></i>Files</button>
      <button class="cw-item" data-i="2" type="button"><i class="dot d2"></i>Chat</button>
    </div>
    <span class="cw-pill mono" id="cwPill">18k · 14%</span>
  </div>
</div>
`,
    css: `
.cw-card {
  width: 364px;
  max-width: 92%;
  padding: 18px 20px 16px;
  border-radius: 16px;
  background: var(--card-bg);
  border: 1px solid rgba(148, 163, 184, 0.25);
  box-shadow:
    0 14px 36px rgba(15, 23, 42, 0.06),
    0 2px 6px rgba(15, 23, 42, 0.03);
}
[data-theme="dark"] .cw-card {
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.52);
}
.cw-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 13px;
}
.cw-title {
  font-size: 12.5px;
  font-weight: 650;
  color: var(--ink);
  letter-spacing: -0.01em;
}
.cw-total { font-size: 11px; color: var(--ink-3); font-variant-numeric: tabular-nums; }
.cw-total strong { color: var(--ink); font-weight: 700; }
.cw-bar {
  display: flex;
  align-items: center;
  gap: 3px;
  width: 100%;
  height: 9px;
  padding: 0;
  border-radius: 999px;
  background: rgba(148, 163, 184, 0.16);
  overflow: visible;
}
.cw-seg {
  height: 100%;
  border: 0;
  padding: 0;
  border-radius: 999px;
  cursor: pointer;
  transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease, box-shadow 240ms ease;
}
.s0, .d0 { background: #334155; }
[data-theme="dark"] .s0, [data-theme="dark"] .d0 { background: #94a3b8; }
.s1, .d1 { background: var(--accent); }
.s2, .d2 { background: #38bdf8; }
.cw-seg { opacity: 0.58; }
.cw-seg.active {
  opacity: 1;
  transform: scaleY(1.36);
}
.cw-seg.s0.active { box-shadow: 0 3px 12px rgba(51, 65, 85, 0.35); }
.cw-seg.s1.active { box-shadow: 0 3px 14px color-mix(in srgb, var(--accent) 50%, transparent); }
.cw-seg.s2.active { box-shadow: 0 3px 14px rgba(56, 189, 248, 0.52); }
.cw-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: 14px;
}
.cw-legend { display: flex; align-items: center; gap: 10px; }
.cw-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--ink-3);
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  transition: color 200ms ease;
}
.cw-item.active { color: var(--ink); font-weight: 650; }
.dot { width: 6px; height: 6px; border-radius: 50%; display: inline-block; }
.cw-pill {
  font-size: 10.5px;
  font-weight: 650;
  padding: 4px 10px;
  border-radius: 999px;
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 11%, transparent);
  font-variant-numeric: tabular-nums;
}
`,
    js: `
const barEl = document.getElementById('cwBar');
const totalEl = document.getElementById('cwTotal');
const pillEl = document.getElementById('cwPill');
const segEls = Array.from(document.querySelectorAll('.cw-seg'));
const legEls = Array.from(document.querySelectorAll('.cw-item'));

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 2400);
const chatS = new FORMA.Spring(12, { stiffness: 150, damping: 20 });

let active = 0;
let clock = 0;

function focus(i) {
  active = ((i % 3) + 3) % 3;
  legEls.forEach((el, k) => el.classList.toggle('active', k === active));
  segEls.forEach((el, k) => el.classList.toggle('active', k === active));
}

segEls.forEach((el, i) => {
  el.addEventListener('pointerenter', () => { idle.markInput(); focus(i); });
  el.addEventListener('click', () => { idle.markInput(); focus(i); });
});
legEls.forEach((el, i) => el.addEventListener('click', () => { idle.markInput(); focus(i); }));
focus(0);

FORMA.createLoop(({ dt }) => {
  const targetChat = Number(params.chatLoad) || 12;
  barEl.style.height = (Number(params.barHeight) || 9) + 'px';

  clock += dt;
  if (idle.idle && clock > 1.25) {
    clock = 0;
    focus(active + 1);
  }

  chatS.set(targetChat);
  const vals = [14, 24, chatS.step(dt)];
  const sum = vals[0] + vals[1] + vals[2];
  vals.forEach((v, i) => { segEls[i].style.width = v.toFixed(2) + '%'; });

  const totalK = Math.round((sum / 100) * 128);
  totalEl.innerHTML = '<strong>' + totalK + 'k</strong> / 128k';

  const curV = vals[active];
  const curK = Math.round((curV / 100) * 128);
  pillEl.textContent = curK + 'k · ' + Math.round(curV) + '%';
});
`,
  },

  // 105. motion-voice-dictate-pill
  {
    slug: 'motion-voice-dictate-pill',
    section: 'motion',
    group: 'ai-agent',
    titleZh: '实时语音听写浮动胶囊',
    titleEn: 'Live Voice Dictation Pill',
    summaryZh: '暗黑紧凑听写悬浮胶囊，左侧发光蓝停止钮、11 条实时声学频谱波形与右侧秒表读数，结束平滑转为校验对勾。',
    summaryEn: 'Compact obsidian dictation pill with glowing blue stop trigger, 11-bar cyan waveform, and verified idle checkmark.',
    tags: ['AI 交互', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'bars', labelZh: '频谱条数', labelEn: 'Wave Bars', type: 'range', defaultValue: 11, min: 9, max: 17, step: 2 },
      { key: 'sensitivity', labelZh: '拾音灵敏度', labelEn: 'Mic Gain', type: 'range', defaultValue: 1.15, min: 0.4, max: 2.0, step: 0.05 },
      { key: 'accent', labelZh: '波形主色', labelEn: 'Wave Color', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<div class="vd-scene">
  <div class="vd-aura" id="vdAura"></div>
  <div class="vd-pill" id="vdPill">
    <button class="vd-btn recording" id="vdBtn" type="button" aria-label="Toggle dictation">
      <span class="vd-ring" id="vdRing"></span>
      <span class="vd-sq" id="vdSq"></span>
      <span class="vd-mic" id="vdMic" aria-hidden="true">
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <rect x="5.5" y="2" width="5" height="7.5" rx="2.5" fill="currentColor" stroke="none"/>
          <path d="M3.5 7.8a4.5 4.5 0 0 0 9 0M8 12.3V14.2M6 14.2h4"/>
        </svg>
      </span>
    </button>
    <div class="vd-wave" id="vdWave"></div>
    <div class="vd-time-wrap mono">
      <span class="vd-dot" id="vdDot"></span>
      <span id="vdTime">0:02</span>
    </div>
  </div>
</div>
`,
    css: `
.vd-scene {
  position: relative;
  display: grid;
  place-items: center;
  padding: 40px;
}
.vd-aura {
  position: absolute;
  width: 280px;
  height: 112px;
  border-radius: 999px;
  background: radial-gradient(circle at 30% 50%, color-mix(in srgb, var(--accent) 44%, transparent) 0%, color-mix(in srgb, #38bdf8 18%, transparent) 44%, transparent 74%);
  filter: blur(26px);
  pointer-events: none;
  transition: opacity 320ms ease;
}
.vd-pill {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 18px;
  height: 60px;
  padding: 0 22px 0 11px;
  border-radius: 999px;
  background: linear-gradient(180deg, #161d2b 0%, #0b1019 100%);
  border: 1px solid rgba(148, 163, 184, 0.22);
  box-shadow:
    0 22px 52px rgba(0, 0, 0, 0.72),
    inset 0 1px 0 rgba(255, 255, 255, 0.12);
}
[data-theme="light"] .vd-pill {
  background: linear-gradient(180deg, #1e293b 0%, #0f172a 100%);
  box-shadow: 0 16px 36px rgba(15, 23, 42, 0.22);
}
.vd-btn {
  position: relative;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid rgba(148, 163, 184, 0.28);
  background: rgba(24, 32, 48, 0.92);
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: background-color 240ms ease, border-color 240ms ease, box-shadow 240ms ease;
}
.vd-btn.recording {
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 85%, #60a5fa), var(--accent));
  border-color: rgba(191, 219, 254, 0.72);
  box-shadow: 0 0 24px color-mix(in srgb, var(--accent) 82%, transparent);
}
.vd-ring {
  position: absolute;
  inset: -5px;
  border-radius: 50%;
  border: 1.6px solid color-mix(in srgb, var(--accent) 62%, transparent);
  pointer-events: none;
  opacity: 0;
}
.vd-btn.recording .vd-ring { opacity: 1; }
.vd-sq {
  width: 11px;
  height: 11px;
  border-radius: 3px;
  background: #ffffff;
  display: none;
}
.vd-btn.recording .vd-sq { display: block; }
.vd-mic {
  color: rgba(226, 232, 240, 0.88);
  display: grid;
  place-items: center;
}
.vd-btn.recording .vd-mic { display: none; }
.vd-wave {
  display: flex;
  align-items: center;
  gap: 4.5px;
  height: 28px;
}
.vd-bar {
  width: 3px;
  height: 26px;
  border-radius: 999px;
  background: linear-gradient(180deg, #e0f2fe 0%, #38bdf8 52%, var(--accent) 100%);
  box-shadow: 0 0 8px rgba(56, 189, 248, 0.45);
  transform-origin: center;
  will-change: transform, opacity;
}
.vd-time-wrap {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 500;
  color: rgba(226, 232, 240, 0.84);
  font-variant-numeric: tabular-nums;
  min-width: 42px;
}
.vd-dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #38bdf8;
  box-shadow: 0 0 6px #38bdf8;
}
`,
    js: `
const aura = document.getElementById('vdAura');
const btn = document.getElementById('vdBtn');
const ring = document.getElementById('vdRing');
const waveEl = document.getElementById('vdWave');
const dotEl = document.getElementById('vdDot');
const timeEl = document.getElementById('vdTime');

let params = Object.assign({}, FORMA.params);
const idle = FORMA.createIdleController(stage, 3000);
let barEls = [];
let barSprings = [];
let recording = true;
let recTime = 2.0;
let cycleClock = 0;

function rebuildBars(count) {
  waveEl.innerHTML = '';
  barEls = [];
  barSprings = [];
  for (let i = 0; i < count; i++) {
    const d = document.createElement('span');
    d.className = 'vd-bar';
    waveEl.appendChild(d);
    barEls.push(d);
    barSprings.push(new FORMA.Spring(0.25, { stiffness: 320, damping: 18 }));
  }
}
rebuildBars(Number(params.bars) || 11);

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  const n = Math.round(Number(params.bars) || 11);
  if (n !== barEls.length) rebuildBars(n);
});

function setRecording(next) {
  recording = next;
  btn.classList.toggle('recording', recording);
  aura.style.opacity = recording ? '1' : '0.25';
  dotEl.style.opacity = recording ? '1' : '0';
}
setRecording(true);

btn.addEventListener('click', () => {
  idle.markInput();
  cycleClock = 0;
  setRecording(!recording);
});

FORMA.createLoop(({ dt, elapsed }) => {
  const gain = Number(params.sensitivity) || 1.15;
  cycleClock += dt;
  if (idle.idle) {
    const cyc = cycleClock % 4.6;
    const shouldRec = cyc < 3.0;
    if (shouldRec !== recording) {
      setRecording(shouldRec);
      recTime = shouldRec ? 3.0 : 0.0;
    }
  }
  if (recording) recTime += dt;

  const mins = Math.floor(recTime / 60);
  const secs = String(Math.floor(recTime % 60)).padStart(2, '0');
  timeEl.textContent = mins + ':' + secs;
  timeEl.style.opacity = recording ? '0.88' : '0.45';

  if (recording) {
    const rp = 1 + 0.14 * Math.sin(elapsed * 4.6);
    ring.style.transform = 'scale(' + rp.toFixed(3) + ')';
    ring.style.opacity = String((0.35 + 0.35 * Math.sin(elapsed * 4.6)).toFixed(2));
    dotEl.style.opacity = String((0.35 + 0.65 * Math.abs(Math.sin(elapsed * 5.0))).toFixed(2));
  }

  const mid = (barEls.length - 1) * 0.5;
  for (let i = 0; i < barEls.length; i++) {
    const env = 1 - Math.abs(i - mid) / Math.max(1, mid + 1.2);
    const wave = recording
      ? FORMA.clamp((0.18 + Math.abs(Math.sin(elapsed * (5.4 + i * 0.42) + i * 0.85)) * 0.86 * env) * gain, 0.14, 1.05)
      : 0.11;
    barSprings[i].set(wave);
    const h = barSprings[i].step(dt);
    barEls[i].style.transform = 'scaleY(' + h.toFixed(3) + ')';
    barEls[i].style.opacity = recording ? String((0.45 + h * 0.55).toFixed(2)) : '0.26';
  }
});
`,
  },

  // 106. motion-search-morph-bar
  {
    slug: 'motion-search-morph-bar',
    section: 'motion',
    group: 'ai-agent',
    titleZh: '液态展开搜索胶囊',
    titleEn: 'Liquid Morph Search Bar',
    summaryZh: '极简圆形搜索按钮以阻尼弹簧液态展开为完整搜索胶囊，实时打字并浮现行内 WebGL / UI 过滤芯片。',
    summaryEn: 'Minimal circular search trigger morphing smoothly via spring physics into a full query pill with inline filter chips.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '展开弹力', labelEn: 'Stiffness', type: 'range', defaultValue: 260, min: 150, max: 400, step: 10 },
      { key: 'expandedWidth', labelZh: '展开宽度', labelEn: 'Expanded Width', type: 'range', defaultValue: 344, min: 270, max: 400, step: 6, unit: 'px' },
      { key: 'accent', labelZh: '搜索主色', labelEn: 'Accent', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<div class="sm-scene">
  <div class="sm-bar" id="smBar">
    <button class="sm-icon" id="smToggle" type="button" aria-label="Toggle search">
      <svg viewBox="0 0 18 18" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="8" cy="8" r="5.2"/><path d="M12.2 12.2L15.6 15.6"/></svg>
    </button>
    <div class="sm-mid" id="smMid">
      <span class="sm-q" id="smQ">liquid glass</span><span class="sm-caret" id="smCaret"></span>
    </div>
    <div class="sm-tags" id="smTags">
      <span class="sm-tag hi">WebGL</span>
      <span class="sm-tag">UI</span>
    </div>
  </div>
</div>
`,
    css: `
.sm-scene {
  display: grid;
  place-items: center;
  padding: 36px;
}
.sm-bar {
  display: flex;
  align-items: center;
  height: 44px;
  padding: 0 8px 0 4px;
  border-radius: 999px;
  background: var(--card-bg);
  border: 1px solid rgba(148, 163, 184, 0.28);
  box-shadow:
    0 12px 30px rgba(15, 23, 42, 0.07),
    0 2px 6px rgba(15, 23, 42, 0.03);
  overflow: hidden;
  cursor: pointer;
  transition: border-color 240ms ease, box-shadow 240ms ease;
}
.sm-bar.open {
  border-color: color-mix(in srgb, var(--accent) 44%, rgba(148, 163, 184, 0.25));
  box-shadow:
    0 12px 32px color-mix(in srgb, var(--accent) 16%, rgba(15, 23, 42, 0.06)),
    0 0 0 3px color-mix(in srgb, var(--accent) 8%, transparent);
}
[data-theme="dark"] .sm-bar {
  border-color: rgba(255, 255, 255, 0.14);
  box-shadow: 0 18px 44px rgba(0, 0, 0, 0.55);
}
.sm-icon {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 0;
  background: transparent;
  color: var(--ink-2);
  display: grid;
  place-items: center;
  flex-shrink: 0;
  cursor: pointer;
  transition: color 200ms ease;
}
.sm-bar.open .sm-icon { color: var(--accent); }
.sm-mid {
  flex: 1;
  display: inline-flex;
  align-items: center;
  min-width: 0;
  margin-left: 2px;
  overflow: hidden;
}
.sm-q {
  font-size: 13px;
  font-weight: 500;
  color: var(--ink);
  white-space: nowrap;
}
.sm-caret {
  width: 1.6px;
  height: 14px;
  margin-left: 1.5px;
  border-radius: 2px;
  background: var(--accent);
  flex-shrink: 0;
}
.sm-tags {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex-shrink: 0;
  will-change: opacity, transform;
}
.sm-tag {
  font-size: 10px;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: 999px;
  background: var(--card-surface);
  color: var(--ink-2);
  border: 1px solid rgba(148, 163, 184, 0.22);
}
.sm-tag.hi {
  background: color-mix(in srgb, var(--accent) 12%, transparent);
  border-color: color-mix(in srgb, var(--accent) 28%, transparent);
  color: var(--accent);
}
`,
    js: `
const bar = document.getElementById('smBar');
const midEl = document.getElementById('smMid');
const qEl = document.getElementById('smQ');
const caretEl = document.getElementById('smCaret');
const tagsEl = document.getElementById('smTags');

let params = Object.assign({}, FORMA.params);
const openS = new FORMA.Spring(1, { stiffness: 260, damping: 22 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  openS.stiffness = Number(params.stiffness) || 260;
});

const idle = FORMA.createIdleController(stage, 2800);
const queryText = 'liquid glass';
let expanded = true;
let clock = 0.0;

function setExpanded(next) {
  expanded = next;
  bar.classList.toggle('open', expanded);
  openS.set(expanded ? 1 : 0);
}
setExpanded(true);

bar.addEventListener('click', () => {
  idle.markInput();
  clock = 0;
  setExpanded(!expanded);
});

FORMA.createLoop(({ dt, elapsed }) => {
  const maxW = Number(params.expandedWidth) || 344;
  clock += dt;

  // 0..1.1s type "liquid glass" -> 1.1..2.65s full + tags -> 2.65..3.3s clear -> 3.3..4.4s collapse to circle
  let typedChars = queryText.length;
  let showTags = 1;
  if (idle.idle) {
    const cyc = clock % 4.45;
    if (cyc < 1.0) {
      if (!expanded) setExpanded(true);
      typedChars = Math.max(1, Math.floor((cyc / 0.9) * queryText.length));
      showTags = FORMA.clamp((cyc - 0.55) / 0.4, 0, 1);
    } else if (cyc < 2.65) {
      if (!expanded) setExpanded(true);
      typedChars = queryText.length;
      showTags = 1;
    } else if (cyc < 3.3) {
      if (!expanded) setExpanded(true);
      typedChars = 0;
      showTags = 0;
    } else {
      if (expanded) setExpanded(false);
      typedChars = 0;
      showTags = 0;
    }
  } else {
    typedChars = expanded ? queryText.length : 0;
    showTags = expanded ? 1 : 0;
  }

  const v = FORMA.clamp(openS.step(dt), 0, 1.03);
  const w = 44 + FORMA.clamp(v, 0, 1) * (maxW - 44);
  bar.style.width = w.toFixed(1) + 'px';

  const vis = FORMA.clamp((v - 0.35) * 1.6, 0, 1);
  midEl.style.opacity = String(vis.toFixed(2));
  qEl.textContent = queryText.slice(0, typedChars);
  caretEl.style.opacity = vis > 0.5 ? String((0.2 + 0.8 * Math.abs(Math.sin(elapsed * 4.5))).toFixed(2)) : '0';

  const tv = vis * showTags;
  tagsEl.style.opacity = String(tv.toFixed(2));
  tagsEl.style.transform = 'translateX(' + ((1 - tv) * 8).toFixed(1) + 'px)';
});
`,
  },

  // 107. motion-command-palette-list
  {
    slug: 'motion-command-palette-list',
    section: 'motion',
    group: 'ai-agent',
    titleZh: '键盘焦点磁吸菜单',
    titleEn: 'Magnetic Focus Command List',
    summaryZh: '暗黑命令面板列表，带左侧发光竖条的弹簧滑行磨砂高亮胶囊无缝追踪悬停、点击与方向键焦点。',
    summaryEn: 'Dark command menu with a left-lit spring-gliding highlight pill tracking hover, clicks, and keyboard focus.',
    tags: ['暗黑质感', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'stiffness', labelZh: '滑行刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 320, min: 180, max: 480, step: 10 },
      { key: 'damping', labelZh: '滑行阻尼', labelEn: 'Damping', type: 'range', defaultValue: 26, min: 14, max: 38, step: 1 },
      { key: 'accent', labelZh: '高亮主色', labelEn: 'Highlight', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
<div class="cp-card">
  <div class="cp-list" id="cpList">
    <div class="cp-bg" id="cpBg"><span class="cp-bar"></span></div>
    <button class="cp-item active" type="button">
      <span class="cp-left">
        <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="2.5" y="2.5" width="11" height="11" rx="2.5"/><path d="M8 5.2v5.6M5.2 8h5.6"/></svg>
        <span>New Canvas</span>
      </span>
      <kbd class="mono">⌘N</kbd>
    </button>
    <button class="cp-item" type="button">
      <span class="cp-left">
        <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3 5h10M3 11h10"/><circle cx="6" cy="5" r="1.4" fill="currentColor"/><circle cx="10.5" cy="11" r="1.4" fill="currentColor"/></svg>
        <span>Inspect Tokens</span>
      </span>
      <kbd class="mono">⌘I</kbd>
    </button>
    <button class="cp-item" type="button">
      <span class="cp-left">
        <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M5.5 4.5L2 8l3.5 3.5M10.5 4.5L14 8l-3.5 3.5M9 3.5L7 12.5"/></svg>
        <span>Export HTML</span>
      </span>
      <kbd class="mono">⌘E</kbd>
    </button>
    <button class="cp-item" type="button">
      <span class="cp-left">
        <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="8" cy="8" r="5.5"/><path d="M6.8 5.8L10.6 8l-3.8 2.2z" fill="currentColor"/></svg>
        <span>Bake 60fps</span>
      </span>
      <kbd class="mono">⌘B</kbd>
    </button>
    <button class="cp-item" type="button">
      <span class="cp-left">
        <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M9.5 3H13v3.5M13 3L7.5 8.5M11.5 9.2V12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5.5a1 1 0 0 1 1-1h2.8"/></svg>
        <span>Share Link</span>
      </span>
      <kbd class="mono">⌘L</kbd>
    </button>
  </div>
</div>
`,
    css: `
.cp-card {
  width: 320px;
  max-width: 92%;
  padding: 8px;
  border-radius: 16px;
  background: linear-gradient(180deg, #101522 0%, #0b0f19 100%);
  border: 1px solid rgba(148, 163, 184, 0.16);
  box-shadow:
    0 24px 56px rgba(0, 0, 0, 0.68),
    inset 0 1px 0 rgba(255, 255, 255, 0.07);
}
[data-theme="light"] .cp-card {
  background: #ffffff;
  border-color: rgba(148, 163, 184, 0.26);
  box-shadow: 0 18px 42px rgba(15, 23, 42, 0.1);
}
.cp-list {
  position: relative;
  display: flex;
  flex-direction: column;
}
.cp-bg {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 36px;
  border-radius: 10px;
  background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 22%, rgba(20, 30, 50, 0.88)) 0%, color-mix(in srgb, var(--accent) 12%, rgba(15, 23, 42, 0.72)) 100%);
  border: 1px solid color-mix(in srgb, var(--accent) 44%, transparent);
  box-shadow: 0 0 22px color-mix(in srgb, var(--accent) 18%, transparent);
  pointer-events: none;
  will-change: transform;
}
[data-theme="light"] .cp-bg {
  background: color-mix(in srgb, var(--accent) 11%, #f8fafc);
  border-color: color-mix(in srgb, var(--accent) 36%, transparent);
  box-shadow: 0 4px 14px color-mix(in srgb, var(--accent) 14%, transparent);
}
.cp-bar {
  position: absolute;
  left: 4px;
  top: 9px;
  width: 3px;
  height: 16px;
  border-radius: 99px;
  background: color-mix(in srgb, var(--accent) 95%, #e0f2fe);
  box-shadow: 0 0 10px var(--accent);
}
.cp-item {
  position: relative;
  z-index: 2;
  height: 36px;
  padding: 0 10px 0 15px;
  border: 0;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  color: rgba(148, 163, 184, 0.78);
  cursor: pointer;
  transition: color 160ms ease;
}
[data-theme="light"] .cp-item { color: #64748b; }
.cp-left {
  display: inline-flex;
  align-items: center;
  gap: 9px;
}
.cp-left svg { opacity: 0.7; transition: opacity 160ms ease, color 160ms ease; }
.cp-item.active { color: #f8fafc; font-weight: 600; }
[data-theme="light"] .cp-item.active { color: #0f172a; }
.cp-item.active .cp-left svg { opacity: 1; color: color-mix(in srgb, var(--accent) 90%, #e0f2fe); }
[data-theme="light"] .cp-item.active .cp-left svg { color: var(--accent); }
.cp-item kbd {
  font-size: 9.5px;
  padding: 3px 6px;
  border-radius: 5px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(148, 163, 184, 0.14);
  color: rgba(148, 163, 184, 0.65);
  transition: border-color 160ms ease, color 160ms ease, background-color 160ms ease;
}
[data-theme="light"] .cp-item kbd {
  background: #f1f5f9;
  border-color: rgba(148, 163, 184, 0.24);
  color: #64748b;
}
.cp-item.active kbd {
  border-color: color-mix(in srgb, var(--accent) 44%, transparent);
  background: color-mix(in srgb, var(--accent) 16%, rgba(15, 23, 42, 0.5));
  color: #e0f2fe;
}
[data-theme="light"] .cp-item.active kbd {
  background: color-mix(in srgb, var(--accent) 12%, #ffffff);
  color: var(--accent);
}
`,
    js: `
const bg = document.getElementById('cpBg');
const items = Array.from(document.querySelectorAll('.cp-item'));

let params = Object.assign({}, FORMA.params);
const yS = new FORMA.Spring(0, { stiffness: 320, damping: 26 });
const scS = new FORMA.Spring(1, { stiffness: 380, damping: 22 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  yS.stiffness = Number(params.stiffness) || 320;
  yS.damping = Number(params.damping) || 26;
});

const idle = FORMA.createIdleController(stage, 2200);
let idx = 0, clock = 0;

function focus(i) {
  idx = ((i % items.length) + items.length) % items.length;
  items.forEach((el, k) => el.classList.toggle('active', k === idx));
  yS.set(idx * 36);
}

items.forEach((el, i) => {
  el.addEventListener('pointerenter', () => { idle.markInput(); clock = 0; focus(i); });
  el.addEventListener('click', () => {
    idle.markInput();
    clock = 0;
    focus(i);
    scS.snap(0.97);
    scS.set(1);
  });
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown') { idle.markInput(); focus(idx + 1); }
  if (e.key === 'ArrowUp') { idle.markInput(); focus(idx - 1); }
});

FORMA.createLoop(({ dt }) => {
  clock += dt;
  if (idle.idle && clock > 0.85) {
    clock = 0;
    focus(idx + 1);
  }
  const y = yS.step(dt);
  const sc = scS.step(dt);
  const stretchY = 1 + Math.min(0.08, Math.abs(yS.velocity) * 0.00025);
  bg.style.transform = 'translate3d(0,' + y.toFixed(2) + 'px,0) scale(' + sc.toFixed(3) + ',' + (sc * stretchY).toFixed(3) + ')';
});
`,
  },

  // 108. motion-tag-autocomplete
  {
    slug: 'motion-tag-autocomplete',
    section: 'motion',
    group: 'ai-agent',
    titleZh: '标签输入自动补全栏',
    titleEn: 'Tag Input Autocomplete',
    summaryZh: '暗黑行内标签输入胶囊，支持实时灰显补全预测与弹性蓝色荧光标签芯片一键提交。',
    summaryEn: 'Dark inline tag input capsule with live ghost-text completion snapping elastically into a glowing blue tag pill.',
    tags: ['AI 交互', '暗黑质感', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'bounce', labelZh: '弹性阻尼', labelEn: 'Damping', type: 'range', defaultValue: 17, min: 11, max: 30, step: 1 },
      { key: 'pace', labelZh: '补全节奏', labelEn: 'Type Pace', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '标签主色', labelEn: 'Tag Color', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<div class="ta-scene">
  <div class="ta-aura" id="taAura"></div>
  <div class="ta-field" id="taField">
    <span class="ta-static">Motion</span>
    <span class="ta-static">UI</span>
    <span class="ta-new hidden" id="taNew"><span id="taNewLabel">WebGL</span><button class="ta-x" id="taX" type="button" aria-label="Remove">×</button></span>
    <span class="ta-inline" id="taInline"><span class="ta-typed" id="taTyped"></span><span class="ta-cur" id="taCur"></span><span class="ta-ghost" id="taGhost"></span></span>
  </div>
</div>
`,
    css: `
.ta-scene {
  position: relative;
  display: grid;
  place-items: center;
  padding: 40px;
  width: 100%;
}
.ta-aura {
  position: absolute;
  width: 240px;
  height: 110px;
  border-radius: 999px;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 34%, transparent) 0%, transparent 72%);
  filter: blur(26px);
  pointer-events: none;
  transition: opacity 280ms ease;
}
.ta-field {
  position: relative;
  width: 344px;
  max-width: 90vw;
  height: 46px;
  padding: 0 12px;
  border-radius: 13px;
  background: linear-gradient(180deg, #121724 0%, #0b0f18 100%);
  border: 1px solid rgba(148, 163, 184, 0.2);
  box-shadow:
    0 20px 48px rgba(0, 0, 0, 0.62),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
  display: flex;
  align-items: center;
  gap: 7px;
  cursor: pointer;
}
[data-theme="light"] .ta-field {
  background: #ffffff;
  border-color: rgba(148, 163, 184, 0.3);
  box-shadow: 0 14px 34px rgba(15, 23, 42, 0.08);
}
.ta-static {
  display: inline-flex;
  align-items: center;
  height: 26px;
  padding: 0 10px;
  border-radius: 8px;
  background: rgba(30, 41, 59, 0.72);
  border: 1px solid rgba(148, 163, 184, 0.18);
  color: rgba(226, 232, 240, 0.85);
  font-size: 11.5px;
  font-weight: 500;
  flex-shrink: 0;
}
[data-theme="light"] .ta-static {
  background: #f1f5f9;
  border-color: rgba(148, 163, 184, 0.26);
  color: #334155;
}
.ta-new {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 26px;
  padding: 0 8px 0 11px;
  border-radius: 8px;
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 44%, #1e3a8a), color-mix(in srgb, var(--accent) 34%, #172554));
  border: 1px solid color-mix(in srgb, var(--accent) 82%, #93c5fd);
  color: #e0f2fe;
  font-size: 11.5px;
  font-weight: 600;
  box-shadow: 0 0 18px color-mix(in srgb, var(--accent) 42%, transparent);
  flex-shrink: 0;
  transform-origin: left center;
  will-change: transform, opacity;
}
[data-theme="light"] .ta-new {
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 90%, #60a5fa), var(--accent));
  color: #ffffff;
}
.ta-new.hidden { display: none; }
.ta-x {
  border: 0;
  background: transparent;
  color: rgba(224, 242, 254, 0.85);
  font-size: 13px;
  line-height: 1;
  padding: 0 1px;
  cursor: pointer;
}
.ta-inline {
  display: inline-flex;
  align-items: center;
  font-size: 12px;
  font-weight: 500;
  margin-left: 2px;
}
.ta-typed { color: #f8fafc; }
[data-theme="light"] .ta-typed { color: #0f172a; }
.ta-ghost { color: rgba(148, 163, 184, 0.44); }
.ta-cur {
  width: 1.6px;
  height: 14px;
  margin: 0 1px;
  border-radius: 2px;
  background: color-mix(in srgb, var(--accent) 85%, #93c5fd);
  box-shadow: 0 0 6px var(--accent);
}
`,
    js: `
const words = ['WebGL', 'Shader', '60fps'];
const aura = document.getElementById('taAura');
const field = document.getElementById('taField');
const newChip = document.getElementById('taNew');
const newLabel = document.getElementById('taNewLabel');
const xBtn = document.getElementById('taX');
const typedEl = document.getElementById('taTyped');
const ghostEl = document.getElementById('taGhost');
const curEl = document.getElementById('taCur');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 2800);

const chipSc = new FORMA.Spring(0.6, { stiffness: 360, damping: 17 });
let wordIdx = 0;
let clock = 0.25;
let committed = false;

function commitChip() {
  committed = true;
  newLabel.textContent = words[wordIdx];
  newChip.classList.remove('hidden');
  typedEl.textContent = '';
  ghostEl.textContent = '';
  chipSc.snap(0.72);
  chipSc.set(1);
}

function resetCycle(advance) {
  if (advance) wordIdx = (wordIdx + 1) % words.length;
  committed = false;
  newChip.classList.add('hidden');
  clock = 0;
}

xBtn.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); resetCycle(true); });
field.addEventListener('click', () => {
  idle.markInput();
  if (!committed) commitChip();
  else resetCycle(true);
});

FORMA.createLoop(({ dt, elapsed }) => {
  const pace = Number(params.pace) || 1.0;
  chipSc.damping = Number(params.bounce) || 17;
  clock += dt * pace;

  const w = words[wordIdx];
  // 0..1.05s type prefix + ghost suffix -> 1.05..3.4s committed glowing pill -> 3.4..4.2s collapse out
  if (idle.idle) {
    if (clock < 1.05) {
      if (committed) { committed = false; newChip.classList.add('hidden'); }
      const n = Math.max(1, Math.min(w.length - 1, Math.floor((clock / 0.85) * (w.length - 1)) + 1));
      typedEl.textContent = w.slice(0, n);
      ghostEl.textContent = w.slice(n);
      aura.style.opacity = '0.52';
    } else if (clock < 3.45) {
      if (!committed) commitChip();
      aura.style.opacity = '0.92';
    } else if (clock < 4.15) {
      chipSc.set(0.72);
      const fade = FORMA.clamp(1 - (clock - 3.45) / 0.55, 0, 1);
      newChip.style.opacity = String(fade.toFixed(2));
      aura.style.opacity = String((0.3 + fade * 0.5).toFixed(2));
    } else {
      newChip.style.opacity = '1';
      resetCycle(true);
    }
  } else if (committed) {
    newChip.style.opacity = '1';
    aura.style.opacity = '0.92';
  }

  const sc = chipSc.step(dt);
  if (committed) {
    newChip.style.transform = 'scale(' + sc.toFixed(3) + ')';
  }
  curEl.style.opacity = String((0.2 + 0.8 * Math.abs(Math.sin(elapsed * 4.8))).toFixed(2));
});
`,
  },

  // 109. motion-quick-note-expand
  {
    slug: 'motion-quick-note-expand',
    section: 'motion',
    group: 'ai-agent',
    titleZh: '极简随手记展开便签',
    titleEn: 'Quick Note Expanding Pill',
    summaryZh: '紧凑随手记胶囊经阻尼弹簧形变展开为结构化发布清单便签，支持实时录入与一键 Save 收起。',
    summaryEn: 'Compact Quick Note pill unfolding via spring morphing into a clean Release Checklist card with Save action.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '展开弹力', labelEn: 'Stiffness', type: 'range', defaultValue: 250, min: 150, max: 380, step: 10 },
      { key: 'radius', labelZh: '卡片圆角', labelEn: 'Corner Radius', type: 'range', defaultValue: 16, min: 10, max: 26, step: 2, unit: 'px' },
      { key: 'accent', labelZh: '便签主色', labelEn: 'Note Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<div class="qn-card" id="qnCard">
  <div class="qn-collapsed" id="qnCol">
    <span class="qn-pen">
      <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11.2 2.8l2 2L5.5 12.5 2.5 13.5l1-3z"/></svg>
    </span>
    <span class="qn-ph">Quick note…</span>
    <span class="qn-plus">+</span>
  </div>
  <div class="qn-expanded" id="qnExp">
    <div class="qn-head">
      <span class="qn-title">Release Checklist</span>
      <span class="qn-dot"></span>
    </div>
    <div class="qn-list">
      <div class="qn-line"><span class="qn-bul"></span><span>Audit 60fps spring curves</span></div>
      <div class="qn-line"><span class="qn-bul"></span><span id="qnType">Verify dark glass contrast</span><span class="qn-cur" id="qnCur"></span></div>
    </div>
    <div class="qn-foot">
      <span class="qn-count">2 items</span>
      <button class="qn-save" id="qnSave" type="button">Save</button>
    </div>
  </div>
</div>
`,
    css: `
.qn-card {
  position: relative;
  width: 316px;
  max-width: 90vw;
  background: var(--card-bg);
  border: 1px solid rgba(148, 163, 184, 0.28);
  box-shadow:
    0 14px 34px rgba(15, 23, 42, 0.07),
    0 2px 6px rgba(15, 23, 42, 0.03);
  overflow: hidden;
  cursor: pointer;
  will-change: height, border-radius;
  transition: border-color 240ms ease, box-shadow 240ms ease;
}
.qn-card.open {
  border-color: color-mix(in srgb, var(--accent) 36%, rgba(148, 163, 184, 0.26));
  box-shadow:
    0 18px 40px color-mix(in srgb, var(--accent) 12%, rgba(15, 23, 42, 0.08)),
    0 0 0 3px color-mix(in srgb, var(--accent) 6%, transparent);
}
[data-theme="dark"] .qn-card {
  border-color: rgba(255, 255, 255, 0.14);
  box-shadow: 0 22px 50px rgba(0, 0, 0, 0.56);
}
.qn-collapsed {
  position: absolute;
  inset: 0;
  height: 44px;
  padding: 0 10px 0 15px;
  display: flex;
  align-items: center;
  gap: 8px;
  pointer-events: none;
}
.qn-pen { color: var(--ink-3); display: grid; place-items: center; }
.qn-ph { flex: 1; font-size: 12.5px; color: var(--ink-3); }
.qn-plus {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--card-surface);
  border: 1px solid rgba(148, 163, 184, 0.24);
  color: var(--ink-2);
  display: grid;
  place-items: center;
  font-size: 14px;
  line-height: 1;
}
.qn-expanded {
  padding: 15px 17px 13px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.qn-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.qn-title {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: -0.015em;
  color: var(--ink);
}
.qn-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 8px var(--accent);
}
.qn-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.qn-line {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 11.5px;
  color: var(--ink-2);
  white-space: nowrap;
}
.qn-bul {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--accent);
  flex-shrink: 0;
}
.qn-cur {
  width: 1.5px;
  height: 12px;
  margin-left: 1px;
  border-radius: 2px;
  background: var(--accent);
}
.qn-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 8px;
  border-top: 1px solid var(--line);
}
.qn-count { font-size: 10.5px; color: var(--ink-3); }
.qn-save {
  border: 0;
  min-width: 54px;
  padding: 5px 14px;
  border-radius: 999px;
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 90%, #60a5fa), var(--accent));
  color: #ffffff;
  font-size: 11px;
  font-weight: 650;
  cursor: pointer;
  box-shadow: 0 4px 12px color-mix(in srgb, var(--accent) 34%, transparent);
  transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 200ms ease, background 200ms ease;
}
.qn-save.saved {
  box-shadow: 0 6px 18px color-mix(in srgb, var(--accent) 48%, transparent);
}
`,
    js: `
const card = document.getElementById('qnCard');
const colEl = document.getElementById('qnCol');
const expEl = document.getElementById('qnExp');
const typeEl = document.getElementById('qnType');
const curEl = document.getElementById('qnCur');
const saveBtn = document.getElementById('qnSave');
const plusEl = card.querySelector('.qn-plus');
const dotEl = card.querySelector('.qn-dot');

let params = Object.assign({}, FORMA.params);
const openS = new FORMA.Spring(0.88, { stiffness: 240, damping: 22 });
const savePopS = new FORMA.Spring(1, { stiffness: 360, damping: 18 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  openS.stiffness = Number(params.stiffness) || 240;
});

const idle = FORMA.createIdleController(stage, 2800);
const line2 = 'Verify dark glass contrast';
let isOpen = true;
let savedState = false;
let clock = 0.0;

function setOpen(next) {
  isOpen = next;
  card.classList.toggle('open', isOpen);
  openS.set(isOpen ? 1 : 0);
}
function setSaved(next) {
  if (savedState === next) return;
  savedState = next;
  saveBtn.classList.toggle('saved', savedState);
  saveBtn.textContent = savedState ? '✓' : 'Save';
  if (savedState) {
    savePopS.snap(1.14);
    savePopS.set(1);
  }
}
setOpen(true);

saveBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  idle.markInput();
  clock = 0;
  setSaved(true);
  setOpen(false);
});
card.addEventListener('click', () => {
  idle.markInput();
  clock = 0;
  if (!isOpen) {
    setSaved(false);
    setOpen(true);
  }
});

FORMA.createLoop(({ dt, elapsed }) => {
  clock += dt;
  let typedLen = line2.length;

  if (idle.idle) {
    // 0..1.55s live typing line2 -> 1.55..2.45s ready -> 2.45..3.25s Save->check -> 3.25..4.45s collapse pill
    const cyc = clock % 4.55;
    if (cyc < 3.25) {
      if (!isOpen) setOpen(true);
      if (cyc < 1.55) {
        setSaved(false);
        typedLen = Math.max(1, Math.min(line2.length, Math.floor((cyc / 1.45) * line2.length) + 1));
      } else if (cyc < 2.45) {
        setSaved(false);
        typedLen = line2.length;
      } else {
        setSaved(true);
        typedLen = line2.length;
      }
    } else {
      if (isOpen) setOpen(false);
      if (cyc > 4.2) setSaved(false);
    }
  }

  const v = FORMA.clamp(openS.step(dt), 0, 1.04);
  const sp = savePopS.step(dt);
  const maxR = Number(params.radius) || 16;
  const h = 44 + v * (134 - 44);
  const rad = 22 + v * (maxR - 22);
  const breatheY = Math.sin(elapsed * 2.1) * 1.4;

  card.style.height = h.toFixed(1) + 'px';
  card.style.borderRadius = rad.toFixed(1) + 'px';
  card.style.transform = 'translate3d(0,' + breatheY.toFixed(2) + 'px,0)';
  colEl.style.opacity = String(FORMA.clamp(1 - v * 2.2, 0, 1).toFixed(2));
  expEl.style.opacity = String(FORMA.clamp((v - 0.3) * 1.5, 0, 1).toFixed(2));
  saveBtn.style.transform = 'scale(' + sp.toFixed(3) + ')';

  if (dotEl) {
    const ds = 0.85 + 0.25 * Math.sin(elapsed * 4.2);
    dotEl.style.transform = 'scale(' + ds.toFixed(3) + ')';
  }
  if (plusEl && v < 0.3) {
    const ps = 1 + 0.06 * Math.sin(elapsed * 3.8);
    plusEl.style.transform = 'scale(' + ps.toFixed(3) + ')';
  }

  typeEl.textContent = line2.slice(0, typedLen);
  curEl.style.opacity = (v > 0.7 && !savedState) ? String((0.2 + 0.8 * Math.abs(Math.sin(elapsed * 4.8))).toFixed(2)) : '0';
});
`,
  },

  // 110. motion-clipboard-history
  {
    slug: 'motion-clipboard-history',
    section: 'motion',
    group: 'ai-agent',
    titleZh: '剪贴板历史三行快选卡',
    titleEn: '3-Row Clipboard History Stack',
    summaryZh: '统一极简三行剪贴板历史卡片，弹簧高亮条带左侧蓝标滑行切换，触发复制即时闪烁 Copied to clipboard 与蓝色对勾。',
    summaryEn: 'Unified 3-row clipboard card with spring-gliding left-lit focus bar and instant Copied to clipboard checkmark feedback.',
    tags: ['微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '滑行刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 300, min: 160, max: 440, step: 10 },
      { key: 'cyclePace', labelZh: '切换节奏', labelEn: 'Cycle Pace', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '聚焦主色', labelEn: 'Focus Color', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<div class="ch-card">
  <div class="ch-list" id="chList">
    <div class="ch-hi" id="chHi"><span class="ch-bar"></span></div>
    <button class="ch-row" data-i="0" data-sub="Text · 20 chars" data-kbd="⌘1" type="button">
      <span class="ch-ic">
        <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 4.5h10M8 4.5v7.5M5.8 12h4.4"/></svg>
      </span>
      <span class="ch-info">
        <span class="ch-main">Design system tokens</span>
        <span class="ch-sub">Text · 20 chars</span>
      </span>
      <span class="ch-kbd mono">⌘1</span>
    </button>
    <button class="ch-row active" data-i="1" data-sub="Link · Saved" data-kbd="⌘2" type="button">
      <span class="ch-ic">
        <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6.5 9.5l3-3M5.2 7.8L4 9a2.5 2.5 0 0 0 3.5 3.5l1.2-1.2M10.8 8.2L12 7a2.5 2.5 0 0 0-3.5-3.5L7.3 4.7"/></svg>
      </span>
      <span class="ch-info">
        <span class="ch-main">forma.design/library</span>
        <span class="ch-sub">Link · Saved</span>
      </span>
      <span class="ch-kbd mono">⌘2</span>
    </button>
    <button class="ch-row" data-i="2" data-sub="Code · CSS" data-kbd="⌘3" type="button">
      <span class="ch-ic">
        <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5.5 4.8L2.5 8l3 3.2M10.5 4.8L13.5 8l-3 3.2"/></svg>
      </span>
      <span class="ch-info">
        <span class="ch-main mono">cubic-bezier(0.22, 1, 0.36, 1)</span>
        <span class="ch-sub">Code · CSS</span>
      </span>
      <span class="ch-kbd mono">⌘3</span>
    </button>
  </div>
</div>
`,
    css: `
.ch-card {
  width: 356px;
  max-width: 92%;
  padding: 8px;
  border-radius: 16px;
  background: var(--card-bg);
  border: 1px solid rgba(148, 163, 184, 0.25);
  box-shadow:
    0 16px 38px rgba(15, 23, 42, 0.07),
    0 2px 6px rgba(15, 23, 42, 0.03);
}
[data-theme="dark"] .ch-card {
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.55);
}
.ch-list {
  position: relative;
  display: flex;
  flex-direction: column;
}
.ch-hi {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 48px;
  border-radius: 11px;
  background: color-mix(in srgb, var(--accent) 8%, #f8fbff);
  border: 1px solid color-mix(in srgb, var(--accent) 26%, transparent);
  pointer-events: none;
  will-change: transform;
}
[data-theme="dark"] .ch-hi {
  background: color-mix(in srgb, var(--accent) 16%, rgba(15, 23, 42, 0.72));
  border-color: color-mix(in srgb, var(--accent) 38%, transparent);
}
.ch-bar {
  position: absolute;
  left: 4px;
  top: 13px;
  width: 2.5px;
  height: 20px;
  border-radius: 99px;
  background: var(--accent);
}
.ch-row {
  position: relative;
  z-index: 2;
  height: 48px;
  padding: 0 10px 0 13px;
  border: 0;
  background: transparent;
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  text-align: left;
}
.ch-ic {
  width: 26px;
  height: 26px;
  border-radius: 8px;
  background: var(--card-surface);
  border: 1px solid rgba(148, 163, 184, 0.18);
  color: var(--ink-2);
  display: grid;
  place-items: center;
  flex-shrink: 0;
  transition: background-color 200ms ease, color 200ms ease, border-color 200ms ease;
}
.ch-row.active .ch-ic {
  background: color-mix(in srgb, var(--accent) 14%, transparent);
  border-color: color-mix(in srgb, var(--accent) 30%, transparent);
  color: var(--accent);
}
.ch-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.ch-main {
  font-size: 12px;
  font-weight: 600;
  color: var(--ink);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ch-sub {
  font-size: 10px;
  color: var(--ink-3);
  transition: color 180ms ease;
}
.ch-row.copied .ch-sub { color: var(--accent); font-weight: 600; }
.ch-kbd {
  min-width: 24px;
  height: 20px;
  padding: 0 6px;
  border-radius: 6px;
  background: var(--card-surface);
  border: 1px solid rgba(148, 163, 184, 0.22);
  color: var(--ink-3);
  font-size: 9.5px;
  font-weight: 600;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  transition: background-color 200ms ease, color 200ms ease, border-color 200ms ease;
}
.ch-row.active .ch-kbd {
  border-color: color-mix(in srgb, var(--accent) 34%, transparent);
  color: var(--accent);
}
.ch-row.copied .ch-kbd {
  background: var(--accent);
  border-color: var(--accent);
  color: #ffffff;
}
`,
    js: `
const hi = document.getElementById('chHi');
const rows = Array.from(document.querySelectorAll('.ch-row'));

let params = Object.assign({}, FORMA.params);
const yS = new FORMA.Spring(48, { stiffness: 300, damping: 24 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  yS.stiffness = Number(params.stiffness) || 300;
});

const idle = FORMA.createIdleController(stage, 2600);
let activeIdx = 1;
let copiedIdx = -1;
let copiedTimer = 0;
let clock = 0.0;

function setFocus(i, triggerCopy) {
  activeIdx = ((i % rows.length) + rows.length) % rows.length;
  yS.set(activeIdx * 48);
  if (triggerCopy) {
    copiedIdx = activeIdx;
    copiedTimer = 0.95;
  }
  syncRows();
}

function syncRows() {
  rows.forEach((r, k) => {
    const isAct = k === activeIdx;
    const isCop = k === copiedIdx && copiedTimer > 0;
    r.classList.toggle('active', isAct);
    r.classList.toggle('copied', isCop);
    r.querySelector('.ch-sub').textContent = isCop ? 'Copied to clipboard' : r.dataset.sub;
    r.querySelector('.ch-kbd').textContent = isCop ? '✓' : r.dataset.kbd;
  });
}
syncRows();

rows.forEach((r, i) => {
  r.addEventListener('pointerenter', () => { idle.markInput(); setFocus(i, false); });
  r.addEventListener('click', () => { idle.markInput(); clock = 0; setFocus(i, true); });
});

FORMA.createLoop(({ dt }) => {
  const pace = Number(params.cyclePace) || 1.0;
  clock += dt * pace;

  if (copiedTimer > 0) {
    copiedTimer = Math.max(0, copiedTimer - dt);
    if (copiedTimer === 0) { copiedIdx = -1; syncRows(); }
  }

  if (idle.idle) {
    // 0..1.65s focus row 1 -> 1.65..2.55s copy row 1 -> 2.55..4.1s focus row 2 -> 4.1..5.2s focus row 0
    const cyc = clock % 5.2;
    if (cyc < 1.65) {
      if (activeIdx !== 1 || copiedIdx !== -1) { copiedIdx = -1; copiedTimer = 0; setFocus(1, false); }
    } else if (cyc < 2.55) {
      if (copiedIdx !== 1) setFocus(1, true);
    } else if (cyc < 4.15) {
      if (activeIdx !== 2) { copiedIdx = -1; copiedTimer = 0; setFocus(2, false); }
    } else {
      if (activeIdx !== 0) { copiedIdx = -1; copiedTimer = 0; setFocus(0, false); }
    }
  }

  const y = yS.step(dt);
  hi.style.transform = 'translate3d(0,' + y.toFixed(2) + 'px,0)';
});
`,
  },

  // 111. motion-clipboard-absorb
  {
    slug: 'motion-clipboard-absorb',
    section: 'motion',
    group: 'ai-agent',
    titleZh: '剪贴板粘贴飞入收纳胶囊',
    titleEn: 'Clipboard Fly-In Absorb Pill',
    summaryZh: '代码卡片点击复制后生成微缩片段沿虚线弧轨飞入右上角 Clipboard 胶囊，触发弹性吞咽回弹与计数滚升。',
    summaryEn: 'Code snippet ghost flying along a dotted Bézier arc into the top-right Clipboard pill with elastic swallow & counter roll.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'flightSpeed', labelZh: '飞入速率', labelEn: 'Flight Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1 },
      { key: 'absorbBounce', labelZh: '吞咽弹力', labelEn: 'Absorb Bounce', type: 'range', defaultValue: 1.1, min: 0.5, max: 1.8, step: 0.1 },
      { key: 'accent', labelZh: '胶囊主色', labelEn: 'Capsule Tint', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<div class="ca-stage" id="caStage">
  <div class="ca-board" id="caBoard">
    <svg class="ca-arc-svg" viewBox="0 0 388 220" width="388" height="220" aria-hidden="true">
      <path id="caPath" d="M 188 122 Q 214 48 282 28" fill="none" class="ca-arc-path" />
    </svg>
    <div class="ca-dock-wrap">
      <div class="ca-ripple" id="caRipple"></div>
      <div class="ca-capsule" id="caCap">
        <span class="ca-dot"></span>
        <span class="ca-cap-name">Clipboard</span>
        <span class="ca-count mono" id="caCount">#3</span>
      </div>
    </div>
    <div class="ca-code-card">
      <div class="ca-head">
        <div class="ca-head-left">
          <span class="ca-dots"><i></i><i></i><i></i></span>
          <span class="ca-file mono">spring-damp.ts</span>
        </div>
        <button class="ca-copy-btn" id="caCopyBtn" type="button">Copied ✓</button>
      </div>
      <div class="ca-lines mono">
        <div><span class="ln">01</span><span class="kw">const</span> damp = (k: <span class="ty">number</span>, dt: <span class="ty">number</span>) =&gt;</div>
        <div><span class="ln">02</span>  <span class="nm">1</span> - Math.<span class="fn">exp</span>(-k * Math.<span class="fn">min</span>(dt, <span class="nm">0.05</span>));</div>
        <div><span class="ln">03</span><span class="kw">export const</span> springArc = (t: <span class="ty">number</span>) =&gt;</div>
        <div><span class="ln">04</span>  t * t * t * (t * (t * <span class="nm">6</span> - <span class="nm">15</span>) + <span class="nm">10</span>);</div>
      </div>
    </div>
    <div class="ca-ghost" id="caGhost">
      <span class="ca-g-line w1"></span>
      <span class="ca-g-line w2"></span>
      <span class="ca-g-line w3"></span>
    </div>
  </div>
</div>
`,
    css: `
.ca-stage {
  position: relative;
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
}
.ca-board {
  position: relative;
  cursor: pointer;
  width: 396px;
  max-width: 92vw;
  height: 226px;
}
.ca-arc-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 2;
}
.ca-arc-path {
  stroke: color-mix(in srgb, var(--accent) 44%, rgba(148, 163, 184, 0.35));
  stroke-width: 1.35;
  stroke-dasharray: 3.5 4.5;
  stroke-linecap: round;
}
.ca-dock-wrap {
  position: absolute;
  top: 6px;
  right: 8px;
  z-index: 4;
  display: grid;
  place-items: center;
}
.ca-ripple {
  position: absolute;
  inset: -6px;
  border-radius: 999px;
  border: 2px solid var(--accent);
  opacity: 0;
  pointer-events: none;
}
.ca-capsule {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 36px;
  padding: 0 9px 0 13px;
  border-radius: 999px;
  background: var(--card-bg);
  border: 1px solid color-mix(in srgb, var(--accent) 32%, rgba(148, 163, 184, 0.28));
  box-shadow:
    0 10px 26px color-mix(in srgb, var(--accent) 16%, rgba(15, 23, 42, 0.08)),
    0 2px 6px rgba(15, 23, 42, 0.04);
  will-change: transform;
}
[data-theme="dark"] .ca-capsule {
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.55);
}
.ca-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 8px var(--accent);
}
.ca-cap-name {
  font-size: 11.5px;
  font-weight: 650;
  color: var(--ink);
}
.ca-count {
  font-size: 10px;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 999px;
  background: var(--card-surface);
  color: var(--ink-2);
  font-variant-numeric: tabular-nums;
}
.ca-code-card {
  position: absolute;
  left: 6px;
  bottom: 8px;
  width: 306px;
  max-width: 82vw;
  border-radius: 14px;
  background: var(--card-bg);
  border: 1px solid rgba(148, 163, 184, 0.25);
  box-shadow:
    0 16px 38px rgba(15, 23, 42, 0.07),
    0 2px 6px rgba(15, 23, 42, 0.03);
  overflow: hidden;
  z-index: 3;
}
[data-theme="dark"] .ca-code-card {
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 20px 46px rgba(0, 0, 0, 0.52);
}
.ca-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 11px;
  border-bottom: 1px solid var(--line);
}
.ca-head-left { display: flex; align-items: center; gap: 8px; }
.ca-dots { display: flex; gap: 4px; }
.ca-dots i {
  width: 5.5px;
  height: 5.5px;
  border-radius: 50%;
  background: rgba(148, 163, 184, 0.4);
  display: block;
}
.ca-dots i:first-child { background: color-mix(in srgb, var(--accent) 65%, #93c5fd); }
.ca-file { font-size: 10px; color: var(--ink-3); }
.ca-copy-btn {
  border: 1px solid color-mix(in srgb, var(--accent) 34%, transparent);
  background: color-mix(in srgb, var(--accent) 10%, transparent);
  color: var(--accent);
  font-size: 10px;
  font-weight: 650;
  padding: 3px 9px;
  border-radius: 999px;
  cursor: pointer;
}
.ca-lines {
  padding: 10px 12px 12px;
  font-size: 10px;
  line-height: 1.65;
  color: var(--ink);
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.ca-lines div { white-space: pre; }
.ca-lines .ln { color: var(--ink-3); opacity: 0.6; margin-right: 9px; }
.ca-lines .kw { color: var(--accent); font-weight: 600; }
.ca-lines .ty { color: #0284c7; }
.ca-lines .fn { color: #3b82f6; }
.ca-lines .nm { color: #0ea5e9; }
.ca-ghost {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 6;
  width: 66px;
  padding: 6px 8px;
  border-radius: 9px;
  background: color-mix(in srgb, var(--accent) 12%, #ffffff);
  border: 1px solid color-mix(in srgb, var(--accent) 52%, transparent);
  box-shadow: 0 8px 20px color-mix(in srgb, var(--accent) 26%, transparent);
  display: flex;
  flex-direction: column;
  gap: 3.5px;
  pointer-events: none;
  will-change: transform, opacity;
}
[data-theme="dark"] .ca-ghost {
  background: color-mix(in srgb, var(--accent) 26%, #0f172a);
}
.ca-g-line {
  display: block;
  height: 2.5px;
  border-radius: 99px;
  background: color-mix(in srgb, var(--accent) 68%, #93c5fd);
}
.ca-g-line.w1 { width: 88%; }
.ca-g-line.w2 { width: 64%; }
.ca-g-line.w3 { width: 76%; }
`,
    js: `
const caStage = document.getElementById('caStage');
const cap = document.getElementById('caCap');
const countEl = document.getElementById('caCount');
const ripple = document.getElementById('caRipple');
const ghost = document.getElementById('caGhost');
const copyBtn = document.getElementById('caCopyBtn');
const arcPath = document.getElementById('caPath');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

const capScaleS = new FORMA.Spring(1, { stiffness: 320, damping: 14 });
let stored = 3;
let clock = 0.0;
let absorbed = false;
let ripT = 1;

// Quadratic Bezier control points matching SVG path M 188 122 Q 214 48 282 28
function bezier(t) {
  const u = 1 - t;
  const x = u * u * 188 + 2 * u * t * 214 + t * t * 282;
  const y = u * u * 122 + 2 * u * t * 48 + t * t * 28;
  return [x, y];
}

function triggerFlight() {
  clock = 0;
  absorbed = false;
}

copyBtn.addEventListener('click', (e) => { e.stopPropagation(); triggerFlight(); });
caStage.addEventListener('click', triggerFlight);

FORMA.createLoop(({ dt }) => {
  const spd = Number(params.flightSpeed) || 1.0;
  const bounce = Number(params.absorbBounce) || 1.1;

  clock += dt * spd;
  if (clock > 4.2) {
    clock = 0;
    absorbed = false;
  }

  // 0..1.75s fly along dotted Bezier arc into Clipboard pill -> 1.75..4.2s absorbed & counted
  const f = FORMA.clamp(clock / 1.75, 0, 1);
  const ease = f * f * (3 - 2 * f);
  const [gx, gy] = bezier(ease);
  const sc = 1.0 - ease * 0.62;
  const rot = Math.sin(ease * Math.PI) * -10;
  const op = f < 0.06 ? f / 0.06 : (f < 0.86 ? 1 : FORMA.clamp(1 - (f - 0.86) / 0.14, 0, 1));

  ghost.style.transform = 'translate3d(' + (gx - 33).toFixed(1) + 'px,' + (gy - 14).toFixed(1) + 'px,0) scale(' + sc.toFixed(3) + ') rotate(' + rot.toFixed(1) + 'deg)';
  ghost.style.opacity = String(op.toFixed(2));
  arcPath.style.opacity = String((0.35 + (1 - f) * 0.55).toFixed(2));

  if (f >= 0.96 && !absorbed) {
    absorbed = true;
    stored = stored >= 9 ? 3 : stored + 1;
    countEl.textContent = '#' + stored;
    capScaleS.impulse(2.6 * bounce);
    ripT = 0;
  }

  const cs = capScaleS.step(dt);
  cap.style.transform = 'scaleX(' + (1 + (cs - 1) * 1.18).toFixed(3) + ') scaleY(' + (1 - (cs - 1) * 0.68).toFixed(3) + ')';

  if (ripT < 1) {
    ripT = Math.min(1, ripT + dt * 2.1);
    ripple.style.transform = 'scale(' + (1 + ripT * 0.42).toFixed(3) + ')';
    ripple.style.opacity = String(((1 - ripT) * 0.72).toFixed(2));
  } else {
    ripple.style.opacity = '0';
  }
});
`,
  },
];
