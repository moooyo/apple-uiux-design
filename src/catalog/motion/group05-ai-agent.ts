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
<div class="tp-scene" id="tpScene">
  <canvas class="tp-bg-cv" id="tpBgCv"></canvas>
  <button class="tp-pill" id="tpPill" type="button">
    <span class="tp-specular"></span>
    <span class="tp-content">
      <span class="tp-spinner">
        <svg viewBox="0 0 36 36" width="34" height="34">
          <circle cx="18" cy="18" r="13.5" fill="none" class="tp-ring-track" stroke-width="2" />
          <circle cx="18" cy="18" r="13.5" fill="none" class="tp-ring-arc" id="tpArc" stroke-width="2.3" stroke-linecap="round" stroke-dasharray="32 58" />
        </svg>
        <span class="tp-core-dot" id="tpDot"></span>
      </span>
      <span class="tp-meta">
        <span class="tp-top-line">
          <span class="tp-heading">Reasoning</span>
          <span class="tp-sep" aria-hidden="true"></span>
          <span class="tp-time mono" id="tpTime">1.5s</span>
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
[data-theme="light"] body { background: #f8f9fb; }
[data-theme="dark"] body { background: #050608; }
.tp-scene {
  position: relative;
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
}
.tp-bg-cv {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.tp-pill {
  position: relative;
  z-index: 2;
  width: 382px;
  max-width: 88vw;
  height: 74px;
  border-radius: 999px;
  border: 1px solid color-mix(in srgb, var(--accent) 26%, rgba(148, 163, 184, 0.34));
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.72) 0%, rgba(244, 249, 255, 0.56) 100%);
  box-shadow:
    0 18px 42px rgba(15, 23, 42, 0.08),
    0 6px 22px color-mix(in srgb, var(--accent) 18%, transparent),
    inset 0 1.5px 1px rgba(255, 255, 255, 0.96),
    inset 0 -1.5px 3px color-mix(in srgb, var(--accent) 16%, transparent);
  padding: 0 20px 0 18px;
  overflow: hidden;
  cursor: pointer;
  backdrop-filter: blur(16px) saturate(1.25);
  -webkit-backdrop-filter: blur(16px) saturate(1.25);
  transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1), border-color 200ms ease;
}
.tp-pill:hover {
  border-color: color-mix(in srgb, var(--accent) 44%, rgba(148, 163, 184, 0.36));
}
[data-theme="dark"] .tp-pill {
  background: linear-gradient(180deg, rgba(24, 30, 44, 0.74) 0%, rgba(14, 19, 30, 0.68) 100%);
  border-color: color-mix(in srgb, var(--accent) 38%, rgba(255, 255, 255, 0.14));
  box-shadow:
    0 18px 44px rgba(0, 0, 0, 0.55),
    0 4px 20px color-mix(in srgb, var(--accent) 24%, transparent),
    inset 0 1px 1px rgba(255, 255, 255, 0.16);
}
.tp-pill:active { transform: scale(0.975); }
.tp-specular {
  position: absolute;
  top: 2px;
  left: 24px;
  right: 24px;
  height: 22px;
  border-radius: 999px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.85), rgba(255, 255, 255, 0));
  pointer-events: none;
  z-index: 2;
}
[data-theme="dark"] .tp-specular {
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.18), rgba(255, 255, 255, 0));
}
.tp-content {
  position: relative;
  z-index: 3;
  display: flex;
  align-items: center;
  gap: 15px;
  width: 100%;
  height: 100%;
}
.tp-spinner {
  position: relative;
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}
.tp-ring-track { stroke: color-mix(in srgb, var(--accent) 22%, rgba(148, 163, 184, 0.28)); }
.tp-ring-arc {
  stroke: color-mix(in srgb, var(--accent) 92%, #0284c7);
  transform-origin: 18px 18px;
}
.tp-core-dot {
  position: absolute;
  width: 6.5px;
  height: 6.5px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--accent) 92%, #0284c7);
  box-shadow: 0 0 10px var(--accent);
}
.tp-meta {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 2px;
  min-width: 0;
}
.tp-top-line {
  display: flex;
  align-items: center;
  gap: 6px;
  line-height: 1.2;
}
.tp-heading {
  font-size: 16px;
  font-weight: 650;
  letter-spacing: -0.02em;
  color: var(--ink);
}
.tp-sep {
  display: inline-block;
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: var(--ink-2);
  opacity: 0.65;
  flex-shrink: 0;
}
.tp-time {
  font-size: 13.5px;
  font-weight: 500;
  color: var(--ink-2);
  font-variant-numeric: tabular-nums;
}
.tp-sub-wrap {
  height: 19px;
  overflow: hidden;
  display: flex;
  align-items: center;
}
.tp-sub {
  display: inline-block;
  font-size: 13px;
  font-weight: 500;
  color: var(--ink-2);
  letter-spacing: -0.005em;
  will-change: transform, opacity;
}
.tp-step {
  flex-shrink: 0;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 650;
  letter-spacing: 0.02em;
  color: color-mix(in srgb, var(--accent) 88%, #0369a1);
  background: color-mix(in srgb, var(--accent) 13%, rgba(255, 255, 255, 0.82));
  border: 1px solid color-mix(in srgb, var(--accent) 28%, transparent);
}
[data-theme="dark"] .tp-step {
  color: color-mix(in srgb, var(--accent) 92%, #e0f2fe);
  background: color-mix(in srgb, var(--accent) 18%, rgba(15, 23, 42, 0.72));
}
`,
    js: `
const phases = [
  'Analyzing layout',
  'Refining optics',
  'Synthesizing motion',
];
const scene = document.getElementById('tpScene');
const bgCv = document.getElementById('tpBgCv');
const ctx = bgCv.getContext('2d');
const pill = document.getElementById('tpPill');
const arcEl = document.getElementById('tpArc');
const dotEl = document.getElementById('tpDot');
const timeEl = document.getElementById('tpTime');
const subEl = document.getElementById('tpSub');
const stepEl = document.getElementById('tpStep');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

let W = 640, H = 400, DPR = 1;
function resize() {
  const r = scene.getBoundingClientRect();
  W = Math.max(1, r.width || 640);
  H = Math.max(1, r.height || 400);
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  bgCv.width = Math.round(W * DPR);
  bgCv.height = Math.round(H * DPR);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
resize();
if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize).observe(scene);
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

const idle = FORMA.createIdleController(stage, 2200);
const subY = new FORMA.Spring(0, { stiffness: 300, damping: 24 });
const pulseS = new FORMA.Spring(0, { stiffness: 220, damping: 18 });
const hoverX = new FORMA.Spring(0, { stiffness: 160, damping: 20 });
const hoverAmt = new FORMA.Spring(0, { stiffness: 200, damping: 22 });
let idx = 0;
let phaseClock = 0;
let totalTimer = 1.4;
let isHover = false;

function setPhase(next) {
  idx = ((next % phases.length) + phases.length) % phases.length;
  subEl.textContent = phases[idx];
  stepEl.textContent = (idx + 1) + ' / ' + phases.length;
  subY.snap(14);
  subY.set(0);
  pulseS.snap(1);
  pulseS.set(0);
}

scene.addEventListener('pointermove', (e) => {
  const r = pill.getBoundingClientRect();
  isHover = true;
  hoverAmt.set(1);
  hoverX.set(FORMA.clamp(((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2, -1.15, 1.15));
});
scene.addEventListener('pointerleave', () => {
  isHover = false;
  hoverAmt.set(0);
});
pill.addEventListener('click', () => {
  idle.markInput();
  phaseClock = 0;
  setPhase(idx + 1);
});

function roundRectPath(c, x, y, w, h, r) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
}

FORMA.createLoop(({ dt, elapsed }) => {
  const spd = Number(params.shimmerSpeed) || 1.1;
  const glow = Number(params.glow) || 1.0;
  const dark = FORMA.theme === 'dark';
  const ac = hexRgb(params.accent, [56, 189, 248]);
  const deepBlue = [59, 130, 246];

  phaseClock += dt;
  totalTimer = (totalTimer + dt) % 9.9;
  if (idle.idle && phaseClock > 1.85) {
    phaseClock = 0;
    setPhase(idx + 1);
  }

  const pulse = pulseS.step(dt);
  const hAmt = hoverAmt.step(dt);
  const hx = hoverX.step(dt);
  const autoWave = Math.sin(elapsed * 1.95 * spd + 0.65);
  const normX = FORMA.lerp(autoWave, hx, hAmt * 0.72);

  const sr = scene.getBoundingClientRect();
  const pr = pill.getBoundingClientRect();
  const px = pr.left - sr.left;
  const py = pr.top - sr.top;
  const pw = pr.width || 382;
  const ph = pr.height || 74;
  const cx = px + pw * 0.5;
  const cy = py + ph * 0.5;
  const sweepCenter = cx + normX * (pw * 0.44);

  ctx.clearRect(0, 0, W, H);

  // Volumetric soft cyan/blue bloom beneath the pill traveling with the caustic ribbon
  const auraR = (128 + pulse * 24) * (0.9 + 0.14 * glow);
  ctx.save();
  ctx.translate(sweepCenter, cy + 8);
  ctx.scale(1.32, 0.72);
  const auraG = ctx.createRadialGradient(0, 0, 6, 0, 0, auraR);
  auraG.addColorStop(0, rgba(ac, FORMA.clamp((dark ? 0.48 : 0.38) * glow, 0, 0.82)));
  auraG.addColorStop(0.45, rgba(deepBlue, FORMA.clamp((dark ? 0.20 : 0.16) * glow, 0, 0.48)));
  auraG.addColorStop(1, rgba(ac, 0));
  ctx.fillStyle = auraG;
  ctx.beginPath();
  ctx.arc(0, 0, auraR, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Secondary counter-caustic ambient reflection on opposite edge
  const oppX = cx - normX * (pw * 0.36);
  ctx.save();
  ctx.translate(oppX, cy);
  ctx.scale(1.25, 0.68);
  const oppG = ctx.createRadialGradient(0, 0, 4, 0, 0, 88);
  oppG.addColorStop(0, rgba(ac, FORMA.clamp((dark ? 0.16 : 0.13) * glow, 0, 0.35)));
  oppG.addColorStop(1, rgba(ac, 0));
  ctx.fillStyle = oppG;
  ctx.beginPath();
  ctx.arc(0, 0, 88, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Clipped interior refractive liquid caustic wave inside the glass pill silhouette
  ctx.save();
  roundRectPath(ctx, px, py, pw, ph, ph * 0.5);
  ctx.clip();

  // Broad cyan refractive pool inside pill
  const innerG = ctx.createRadialGradient(sweepCenter, cy + 4, 4, sweepCenter, cy, 126);
  innerG.addColorStop(0, rgba(ac, FORMA.clamp((dark ? 0.62 : 0.56) * glow, 0, 0.92)));
  innerG.addColorStop(0.48, rgba(deepBlue, FORMA.clamp((dark ? 0.28 : 0.24) * glow, 0, 0.6)));
  innerG.addColorStop(1, rgba(ac, 0));
  ctx.fillStyle = innerG;
  ctx.fillRect(px - 20, py - 20, pw + 40, ph + 40);

  // Diagonal optical caustic ribbon (sharp bright ice-white blade + cyan chromatic flank)
  ctx.save();
  ctx.translate(sweepCenter, cy);
  ctx.rotate(-0.34);
  const rib = ctx.createLinearGradient(-56, 0, 56, 0);
  rib.addColorStop(0, rgba(ac, 0));
  rib.addColorStop(0.24, rgba(ac, FORMA.clamp(0.45 * glow, 0, 0.85)));
  rib.addColorStop(0.46, 'rgba(255,255,255,' + (dark ? 0.52 : 0.96) + ')');
  rib.addColorStop(0.56, 'rgba(224,242,254,' + (dark ? 0.36 : 0.88) + ')');
  rib.addColorStop(0.76, rgba(deepBlue, FORMA.clamp(0.38 * glow, 0, 0.72)));
  rib.addColorStop(1, rgba(ac, 0));
  ctx.fillStyle = rib;
  ctx.fillRect(-58, -ph, 116, ph * 2);

  // Secondary narrow prismatic shimmer strand
  const rib2 = ctx.createLinearGradient(14, 0, 52, 0);
  rib2.addColorStop(0, 'rgba(255,255,255,0)');
  rib2.addColorStop(0.5, 'rgba(255,255,255,' + (dark ? 0.28 : 0.72) + ')');
  rib2.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = rib2;
  ctx.fillRect(14, -ph, 38, ph * 2);
  ctx.restore();

  // Luminous bottom edge caustic rim light
  const rimG = ctx.createLinearGradient(sweepCenter - 78, py + ph - 2, sweepCenter + 78, py + ph - 2);
  rimG.addColorStop(0, rgba(ac, 0));
  rimG.addColorStop(0.3, rgba(ac, 0.85));
  rimG.addColorStop(0.5, 'rgba(255,255,255,0.98)');
  rimG.addColorStop(0.7, rgba(ac, 0.85));
  rimG.addColorStop(1, rgba(ac, 0));
  ctx.fillStyle = rimG;
  ctx.fillRect(sweepCenter - 78, py + ph - 3.5, 156, 3.5);
  ctx.restore();

  arcEl.style.transform = 'rotate(' + ((elapsed * 230 * spd) % 360).toFixed(1) + 'deg)';
  const dScale = 0.84 + 0.24 * Math.sin(elapsed * 4.4);
  dotEl.style.transform = 'scale(' + dScale.toFixed(3) + ')';

  const y = subY.step(dt);
  subEl.style.transform = 'translate3d(0, ' + y.toFixed(2) + 'px, 0)';
  subEl.style.opacity = String(FORMA.clamp(1 - Math.abs(y) / 14, 0.15, 1).toFixed(2));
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
    html: `<canvas id="orbHud"></canvas><canvas id="orbGl"></canvas>`,
    css: `
[data-theme="dark"] body { background: #050608; }
[data-theme="light"] body { background: #f4f7fb; }
#orbHud, #orbGl {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
}
#orbHud { z-index: 1; pointer-events: none; }
#orbGl { z-index: 2; cursor: pointer; }
`,
    js: `
const hudCv = document.getElementById('orbHud');
const hctx = hudCv.getContext('2d');
const glCv = document.getElementById('orbGl');
const gl = glCv.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: false });
const fallbackCtx = gl ? null : glCv.getContext('2d');

let W = 640, H = 400, DPR = 1;

function hexRgb(hex, fb) {
  const s = typeof hex === 'string' ? hex.replace('#', '').trim() : '';
  if (s.length === 6) {
    const n = parseInt(s, 16);
    if (!Number.isNaN(n)) return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  return fb || [56, 189, 248];
}
const rgba = (c, a) => 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')';

// WebGL2 3D organic liquid-mercury plasma orb shader
let prog = null, locs = {};
if (gl) {
  const VS = \`#version 300 es
  precision highp float;
  out vec2 vUv;
  void main() {
    vec2 pos[3] = vec2[](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
    gl_Position = vec4(pos[gl_VertexID], 0.0, 1.0);
    vUv = pos[gl_VertexID] * 0.5 + 0.5;
  }\`;

  const FS = \`#version 300 es
  precision highp float;
  in vec2 vUv;
  out vec4 fragColor;

  uniform vec2 uRes;
  uniform vec2 uCenter;
  uniform float uRadius;
  uniform float uTime;
  uniform float uTurb;
  uniform float uEnergy;
  uniform float uDark;
  uniform vec3 uAccent;

  // Smooth C-infinity analytic 3D domain-warped liquid-silk field (zero high-freq grain)
  float smoothWave(vec3 p, float t) {
    vec3 w1 = vec3(
      sin(p.y * 2.4 + p.z * 1.9 + t * 0.85),
      cos(p.z * 2.3 - p.x * 2.0 - t * 0.78),
      sin(p.x * 2.2 + p.y * 2.1 + t * 0.72)
    );
    vec3 q = p * 2.05 + w1 * 0.62;
    vec3 w2 = vec3(
      cos(q.y * 1.7 - q.z * 1.5 - t * 0.64),
      sin(q.z * 1.8 + q.x * 1.6 + t * 0.70),
      cos(q.x * 1.6 - q.y * 1.7 + t * 0.58)
    );
    vec3 r = q + w2 * 0.52;
    float s1 = sin(r.x * 1.55 + t * 0.55) * cos(r.y * 1.45 - t * 0.48) * cos(r.z * 1.35 + t * 0.42);
    float s2 = sin((r.x * 0.82 - r.y * 0.58) * 1.9 - t * 0.66) * cos((r.y * 0.74 + r.z * 0.68) * 1.8 + t * 0.52);
    return (s1 * 0.58 + s2 * 0.42) * 0.5 + 0.5;
  }

  float contourOffset(float a, float t, float e) {
    float d = sin(a * 3.0 + t * 1.35) * 0.030
            + cos(a * 5.0 - t * 1.15 + 1.1) * 0.022
            + sin(a * 4.0 + t * 1.05 + 2.2) * 0.016
            + cos(a * 7.0 - t * 1.65 - 0.4) * 0.010;
    return d * e;
  }

  void main() {
    vec2 px = vec2(vUv.x * uRes.x, (1.0 - vUv.y) * uRes.y);
    vec2 d = px - uCenter;
    float dist = length(d);
    float ang = atan(d.y, d.x);
    float t = uTime * uTurb;

    float rad = uRadius * (1.0 + contourOffset(ang, t, uEnergy));
    float edgeDist = dist - rad;

    // Soft outer plasma glow
    float outerGlow = exp(-max(edgeDist, 0.0) / (uRadius * 0.14)) * 0.44;
    float wideBloom = exp(-dist / (uRadius * 1.28)) * 0.14;

    if (edgeDist > uRadius * 0.65) {
      vec3 gcol = uAccent * wideBloom * (uDark > 0.5 ? 0.55 : 0.32);
      fragColor = vec4(gcol, wideBloom * 0.42);
      return;
    }

    vec2 nxy = d / max(rad, 1.0);
    float r2 = dot(nxy, nxy);
    float nz = sqrt(max(0.001, 1.04 - min(r2, 1.03)));
    vec3 sp = normalize(vec3(nxy, nz));

    // Smooth liquid-glass surface height & analytical finite-difference normal
    float eps = 0.028;
    float h0 = smoothWave(sp, t);
    float hx = smoothWave(normalize(sp + vec3(eps, 0.0, 0.0)), t);
    float hy = smoothWave(normalize(sp + vec3(0.0, eps, 0.0)), t);
    float hz = smoothWave(normalize(sp + vec3(0.0, 0.0, eps)), t);
    vec3 grad = vec3(hx - h0, hy - h0, hz - h0) / eps;
    vec3 N = normalize(sp - grad * (0.58 + 0.16 * uEnergy));

    // Silky thin folded caustic ribbons wrapping deep obsidian-sapphire valleys
    float fold1 = 1.0 - abs(h0 * 2.0 - 1.0);
    float ribbon1 = pow(clamp(fold1, 0.0, 1.0), 4.6);
    float ribbonCore = pow(clamp(fold1, 0.0, 1.0), 14.0);

    float hSub = smoothWave(sp * 1.22 + vec3(0.85, -0.65, 0.45), t * 0.92 + 1.4);
    float fold2 = 1.0 - abs(hSub * 2.0 - 1.0);
    float ribbon2 = pow(clamp(fold2, 0.0, 1.0), 6.0);
    float ribbonCore2 = pow(clamp(fold2, 0.0, 1.0), 18.0);

    vec3 V = vec3(0.0, 0.0, 1.0);
    float ndv = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = pow(1.0 - ndv, 3.0);
    float rimEdge = smoothstep(0.56, 1.0, sqrt(min(r2, 1.0)));

    vec3 L1 = normalize(vec3(-0.48, -0.56, 0.67));
    vec3 L2 = normalize(vec3(0.58, 0.44, 0.68));
    vec3 H1 = normalize(L1 + V);
    vec3 H2 = normalize(L2 + V);

    float diff1 = max(dot(N, L1), 0.0);
    float diff2 = max(dot(N, L2), 0.0);
    float spec1 = pow(max(dot(N, H1), 0.0), 44.0);
    float spec2 = pow(max(dot(N, H2), 0.0), 28.0);

    // Deep velvety obsidian-sapphire interior + electric royal-blue midtones + bright ice-white ribbons
    vec3 deepCol = vec3(0.010, 0.028, 0.090);
    vec3 midCol = mix(vec3(0.05, 0.22, 0.64), uAccent, 0.44);
    vec3 iceCol = mix(uAccent, vec3(0.94, 0.99, 1.0), 0.78);

    vec3 col = deepCol;
    col = mix(col, midCol, clamp(pow(diff1, 2.4) * 0.34 + pow(diff2, 2.4) * 0.18 + ribbon1 * 0.66 + ribbon2 * 0.42, 0.0, 1.0));
    col += uAccent * (ribbon1 * 0.42 + ribbon2 * 0.30 + fresnel * 0.48);
    col += iceCol * (ribbonCore * 0.95 + ribbonCore2 * 0.65 + spec1 * 0.95 + spec2 * 0.42);
    col += mix(vec3(0.18, 0.50, 1.0), uAccent, 0.55) * pow(rimEdge, 2.6) * 0.62;

    // Bright icy Fresnel silhouette rim
    float crispRim = smoothstep(-4.8, 0.0, edgeDist) * smoothstep(2.0, -0.5, edgeDist);
    col += mix(uAccent, vec3(0.92, 0.98, 1.0), 0.70) * crispRim * 0.95;

    float mask = 1.0 - smoothstep(-1.4, 1.4, edgeDist);
    vec3 glowCol = mix(uAccent, vec3(0.75, 0.94, 1.0), 0.35) * outerGlow + uAccent * wideBloom * 0.45;
    vec3 finalCol = mix(glowCol, col, mask);
    float finalAlpha = clamp(mask + outerGlow * 0.80 + wideBloom * 0.32, 0.0, 1.0);
    fragColor = vec4(finalCol, finalAlpha);
  }\`;

  function compile(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) return null;
    return sh;
  }
  const vs = compile(gl.VERTEX_SHADER, VS);
  const fs = compile(gl.FRAGMENT_SHADER, FS);
  if (vs && fs) {
    prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      ['uRes','uCenter','uRadius','uTime','uTurb','uEnergy','uDark','uAccent'].forEach((k) => {
        locs[k] = gl.getUniformLocation(prog, k);
      });
    } else {
      prog = null;
    }
  }
}

function resize() {
  const r = stage.getBoundingClientRect();
  W = Math.max(1, r.width || 640);
  H = Math.max(1, r.height || 400);
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  hudCv.width = Math.round(W * DPR);
  hudCv.height = Math.round(H * DPR);
  hctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  glCv.width = Math.round(W * DPR);
  glCv.height = Math.round(H * DPR);
  if (gl) gl.viewport(0, 0, glCv.width, glCv.height);
  if (fallbackCtx) fallbackCtx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
resize();
if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize).observe(stage);
window.addEventListener('resize', resize);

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
stage.addEventListener('pointerdown', () => { boostS.set(1.2); });
window.addEventListener('pointerup', () => { boostS.set(0); });

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const ac = hexRgb(params.accent, [56, 189, 248]);
  const amp = Number(params.amplitude) || 1.1;
  const turb = Number(params.turbulence) || 1.0;

  if (idle.idle) {
    oxS.set(Math.sin(elapsed * 0.72) * 3.5);
    oyS.set(Math.cos(elapsed * 0.58) * 3.0);
  } else {
    oxS.set((px - 0.5) * 26);
    oyS.set((py - 0.5) * 20);
  }
  const boost = boostS.step(dt);
  const cx = W * 0.5 + oxS.step(dt);
  const cy = H * 0.5 + oyS.step(dt);
  const baseR = Math.min(Math.min(W, H) * 0.275, 118);

  const speech =
    0.62 +
    0.26 * Math.sin(elapsed * 3.2) * Math.cos(elapsed * 1.4) +
    0.18 * Math.sin(elapsed * 5.4 + 0.9) +
    boost * 0.6;
  const energy = speech * amp;

  // Draw crisp acoustic HUD tick reticle on back canvas
  hctx.fillStyle = dark ? '#050608' : '#f4f7fb';
  hctx.fillRect(0, 0, W, H);

  const halo = hctx.createRadialGradient(cx, cy, baseR * 0.35, cx, cy, baseR * 2.15);
  halo.addColorStop(0, rgba(ac, dark ? 0.34 : 0.22));
  halo.addColorStop(0.5, rgba([37, 99, 235], dark ? 0.14 : 0.08));
  halo.addColorStop(1, rgba(ac, 0));
  hctx.fillStyle = halo;
  hctx.beginPath();
  hctx.arc(cx, cy, baseR * 2.15, 0, Math.PI * 2);
  hctx.fill();

  const innerRingR = baseR * 1.24;
  const outerRingR = baseR * 1.40;
  hctx.save();
  hctx.strokeStyle = rgba(ac, dark ? 0.22 : 0.26);
  hctx.lineWidth = 1;
  hctx.beginPath();
  hctx.arc(cx, cy, innerRingR, 0, Math.PI * 2);
  hctx.stroke();

  hctx.strokeStyle = rgba(ac, dark ? 0.12 : 0.16);
  hctx.beginPath();
  hctx.arc(cx, cy, outerRingR, 0, Math.PI * 2);
  hctx.stroke();

  const ticks = 96;
  for (let i = 0; i < ticks; i++) {
    const a = (i / ticks) * Math.PI * 2 + elapsed * 0.06;
    const isMajor = i % 8 === 0;
    const pulse = 0.5 + 0.5 * Math.sin(a * 6 - elapsed * 3.0 * turb);
    const len = (isMajor ? 9.5 : 4.2) + pulse * 5.2 * energy;
    const r0 = innerRingR + 1.5;
    const r1 = r0 + len;
    hctx.strokeStyle = rgba(ac, (isMajor ? 0.44 : 0.18) * (dark ? 1 : 1.2));
    hctx.lineWidth = isMajor ? 1.2 : 0.8;
    hctx.beginPath();
    hctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    hctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    hctx.stroke();
  }
  hctx.restore();

  // Render WebGL2 3D liquid plasma orb
  if (gl && prog) {
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(prog);
    gl.uniform2f(locs.uRes, W, H);
    gl.uniform2f(locs.uCenter, cx, cy);
    gl.uniform1f(locs.uRadius, baseR);
    gl.uniform1f(locs.uTime, elapsed);
    gl.uniform1f(locs.uTurb, turb);
    gl.uniform1f(locs.uEnergy, energy);
    gl.uniform1f(locs.uDark, dark ? 1.0 : 0.0);
    gl.uniform3f(locs.uAccent, ac[0] / 255, ac[1] / 255, ac[2] / 255);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  } else if (fallbackCtx) {
    fallbackCtx.clearRect(0, 0, W, H);
    const g = fallbackCtx.createRadialGradient(cx - baseR * 0.25, cy - baseR * 0.25, baseR * 0.1, cx, cy, baseR);
    g.addColorStop(0, '#e0f2fe');
    g.addColorStop(0.5, rgba(ac, 0.85));
    g.addColorStop(1, '#081b3d');
    fallbackCtx.fillStyle = g;
    fallbackCtx.beginPath();
    fallbackCtx.arc(cx, cy, baseR, 0, Math.PI * 2);
    fallbackCtx.fill();
  }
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
<div class="mp-stage" id="mpStage">
  <canvas class="mp-cv" id="mpCv"></canvas>
  <div class="mp-shell" id="mpShell">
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
</div>
`,
    css: `
[data-theme="light"] body { background: #f8f9fb; }
[data-theme="dark"] body { background: #050608; }
.mp-stage {
  position: relative;
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
}
.mp-cv {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.mp-shell {
  position: relative;
  z-index: 2;
  width: 438px;
  max-width: 92%;
  display: flex;
  flex-direction: column;
  gap: 11px;
  align-items: stretch;
}
.mp-chips {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.mp-chip {
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 9px 11px;
  border-radius: 999px;
  border: 1px solid rgba(148, 163, 184, 0.24);
  background: rgba(255, 255, 255, 0.88);
  color: var(--ink-2);
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.04);
  will-change: transform;
  transition: color 200ms ease, border-color 200ms ease, background-color 200ms ease, box-shadow 200ms ease;
}
[data-theme="dark"] .mp-chip {
  background: rgba(22, 26, 36, 0.88);
  border-color: rgba(255, 255, 255, 0.1);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.36);
}
.mp-chip:hover:not(.active) {
  color: var(--ink);
  border-color: color-mix(in srgb, var(--accent) 36%, rgba(148, 163, 184, 0.36));
  background: rgba(255, 255, 255, 0.98);
  box-shadow: 0 6px 16px rgba(15, 23, 42, 0.08);
}
[data-theme="dark"] .mp-chip:hover:not(.active) {
  background: rgba(32, 38, 52, 0.96);
  border-color: color-mix(in srgb, var(--accent) 40%, rgba(255, 255, 255, 0.16));
}
.mp-dot {
  width: 0;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
  opacity: 0;
  transition: width 200ms ease, opacity 200ms ease;
}
.mp-chip.active {
  color: color-mix(in srgb, var(--accent) 92%, #1d4ed8);
  font-weight: 600;
  border-color: color-mix(in srgb, var(--accent) 52%, transparent);
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.96), color-mix(in srgb, var(--accent) 9%, #ffffff));
  box-shadow:
    0 8px 22px color-mix(in srgb, var(--accent) 24%, transparent),
    inset 0 1px 0 rgba(255, 255, 255, 0.98);
}
[data-theme="dark"] .mp-chip.active {
  color: color-mix(in srgb, var(--accent) 88%, #dbeafe);
  background: color-mix(in srgb, var(--accent) 20%, #111622);
}
.mp-chip.active .mp-dot { width: 6px; opacity: 1; }
.mp-card {
  position: relative;
  z-index: 2;
  padding: 22px 22px 17px;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid rgba(148, 163, 184, 0.24);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  box-shadow:
    0 20px 44px rgba(15, 23, 42, 0.08),
    0 3px 10px rgba(15, 23, 42, 0.03),
    inset 0 1px 0 rgba(255, 255, 255, 0.95);
  overflow: hidden;
}
[data-theme="dark"] .mp-card {
  background: rgba(16, 20, 30, 0.9);
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 22px 50px rgba(0, 0, 0, 0.58);
}
.mp-card-glow {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0.45;
}
.mp-prompt-row {
  position: relative;
  min-height: 28px;
  font-size: 14.5px;
  font-weight: 500;
  letter-spacing: -0.012em;
  color: var(--ink);
  line-height: 1.48;
  margin-bottom: 16px;
}
.mp-caret {
  display: inline-block;
  width: 2px;
  height: 17px;
  margin-left: 2px;
  vertical-align: -3px;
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
  gap: 10px;
}
.mp-badge {
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.06em;
  padding: 4px 10px;
  border-radius: 7px;
  color: color-mix(in srgb, var(--accent) 92%, #1d4ed8);
  background: color-mix(in srgb, var(--accent) 12%, transparent);
}
.mp-model {
  font-size: 12.5px;
  color: var(--ink-3);
}
.mp-send {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 0;
  background: #0f172a;
  color: #ffffff;
  font-size: 15px;
  font-weight: 700;
  display: grid;
  place-items: center;
  cursor: pointer;
  box-shadow: 0 6px 14px rgba(15, 23, 42, 0.22);
  transition: transform 160ms ease, background-color 160ms ease;
}
.mp-send:hover { transform: scale(1.06); }
[data-theme="dark"] .mp-send {
  background: #f8fafc;
  color: #090c14;
}
.mp-send:active { transform: scale(0.92); }
`,
    js: `
const stg = document.getElementById('mpStage');
const cv = document.getElementById('mpCv');
const ctx = cv.getContext('2d');
const shell = document.getElementById('mpShell');
const cardGlow = document.getElementById('mpCardGlow');
const queryEl = document.getElementById('mpQuery');
const caret = document.getElementById('mpCaret');
const badgeEl = document.getElementById('mpBadge');
const sendBtn = document.getElementById('mpSend');
const chips = Array.from(document.querySelectorAll('.mp-chip'));

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

let W = 640, H = 400, DPR = 1;
function resize() {
  const r = stg.getBoundingClientRect();
  W = Math.max(1, r.width || 640);
  H = Math.max(1, r.height || 400);
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = Math.round(W * DPR);
  cv.height = Math.round(H * DPR);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
resize();
if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize).observe(stg);
window.addEventListener('resize', resize);

function hexRgb(hex, fb) {
  const s = typeof hex === 'string' ? hex.replace('#', '').trim() : '';
  if (s.length === 6) {
    const n = parseInt(s, 16);
    if (!Number.isNaN(n)) return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  return fb || [59, 130, 246];
}
const rgba = (c, a) => 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')';

const idle = FORMA.createIdleController(stage, 2400);
const haloX = new FORMA.Spring(0, { stiffness: 190, damping: 22 });
const haloY = new FORMA.Spring(0, { stiffness: 190, damping: 22 });
const springs = chips.map(() => ({
  x: new FORMA.Spring(0, { stiffness: 260, damping: 18 }),
  y: new FORMA.Spring(0, { stiffness: 260, damping: 18 }),
}));

let activeIdx = 0;
let hoverIdx = -1;
let ptrX = 0, ptrY = 0;
let cycleClock = 0;
let targetText = chips[0].dataset.prompt;
let typedLen = targetText.length;

function selectChip(i, instant) {
  activeIdx = ((i % chips.length) + chips.length) % chips.length;
  chips.forEach((c, idx) => c.classList.toggle('active', idx === activeIdx));
  targetText = chips[activeIdx].dataset.prompt;
  badgeEl.textContent = chips[activeIdx].dataset.tag;
  typedLen = instant ? targetText.length : Math.max(8, Math.floor(targetText.length * 0.25));
  if (instant) queryEl.textContent = targetText;
}

chips.forEach((c, i) => {
  c.addEventListener('click', () => { idle.markInput(); cycleClock = 0; selectChip(i, false); });
  c.addEventListener('pointerenter', () => { idle.markInput(); hoverIdx = i; selectChip(i, false); });
  c.addEventListener('pointerleave', () => { if (hoverIdx === i) hoverIdx = -1; });
});
sendBtn.addEventListener('click', () => { idle.markInput(); cycleClock = 0; selectChip(activeIdx + 1, false); });

stage.addEventListener('pointermove', (e) => {
  ptrX = e.clientX;
  ptrY = e.clientY;
});

FORMA.createLoop(({ dt, elapsed }) => {
  const pull = Number(params.magnetism) || 9;
  const glowStr = Number(params.glowStrength) || 1.0;
  const dark = FORMA.theme === 'dark';
  const ac = hexRgb(params.accent, [59, 130, 246]);
  const sky = [56, 189, 248];

  cycleClock += dt;
  if (idle.idle && cycleClock > 1.85) {
    cycleClock = 0;
    selectChip(activeIdx + 1, false);
  }

  if (typedLen < targetText.length) {
    typedLen = Math.min(targetText.length, typedLen + dt * 80);
    queryEl.textContent = targetText.slice(0, Math.ceil(typedLen));
  }
  caret.style.opacity = String((0.25 + 0.75 * Math.abs(Math.sin(elapsed * 4.2))).toFixed(2));

  const sr = stg.getBoundingClientRect();
  const shR = shell.getBoundingClientRect();
  const activeChip = chips[activeIdx];
  const ar = activeChip.getBoundingClientRect();
  const txHalo = (ar.left - sr.left) + ar.width * 0.5;
  const tyHalo = (ar.top - sr.top) + ar.height * 0.5;
  if (haloX.value === 0 && haloY.value === 0) {
    haloX.snap(txHalo);
    haloY.snap(tyHalo);
  } else {
    haloX.set(txHalo);
    haloY.set(tyHalo);
  }
  const hx = haloX.step(dt);
  const hy = haloY.step(dt);

  ctx.clearRect(0, 0, W, H);
  const breath = 1 + 0.08 * Math.sin(elapsed * 2.4);
  ctx.save();
  ctx.translate(hx, hy + 8);
  ctx.scale(1.22, 0.72);
  const g1 = ctx.createRadialGradient(0, 0, 6, 0, 0, 132 * breath);
  g1.addColorStop(0, rgba(sky, FORMA.clamp((dark ? 0.38 : 0.30) * glowStr, 0, 0.72)));
  g1.addColorStop(0.46, rgba(ac, FORMA.clamp((dark ? 0.18 : 0.14) * glowStr, 0, 0.42)));
  g1.addColorStop(1, rgba(ac, 0));
  ctx.fillStyle = g1;
  ctx.beginPath();
  ctx.arc(0, 0, 132 * breath, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Subtle card under-glow anchored below active chip
  const cardCy = (shR.bottom - sr.top) - 24;
  ctx.save();
  ctx.translate(hx, cardCy);
  ctx.scale(1.38, 0.55);
  const g2 = ctx.createRadialGradient(0, 0, 8, 0, 0, 168);
  g2.addColorStop(0, rgba(ac, FORMA.clamp((dark ? 0.18 : 0.10) * glowStr, 0, 0.34)));
  g2.addColorStop(1, rgba(ac, 0));
  ctx.fillStyle = g2;
  ctx.beginPath();
  ctx.arc(0, 0, 168, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const gx = FORMA.clamp(((hx - (shR.left - sr.left)) / Math.max(1, shR.width)) * 100, 5, 95);
  cardGlow.style.background = 'radial-gradient(280px 100px at ' + gx.toFixed(1) + '% 0%, color-mix(in srgb, var(--accent) 16%, transparent), transparent 72%)';
  cardGlow.style.opacity = String(FORMA.clamp(0.88 * glowStr, 0.15, 1).toFixed(2));

  chips.forEach((chip, i) => {
    const r = chip.getBoundingClientRect();
    const cx = r.left + r.width * 0.5;
    const cy = r.top + r.height * 0.5;
    if (idle.idle) {
      const lift = i === activeIdx ? -2.5 - Math.sin(elapsed * 3.0) * 1.2 : 0;
      springs[i].x.set(0);
      springs[i].y.set(lift);
    } else {
      const dx = ptrX - cx;
      const dy = ptrY - cy;
      const d = Math.hypot(dx, dy);
      if (d < 98) {
        const f = (1 - d / 98) * pull;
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
<div class="st-stage" id="stStage">
  <canvas class="st-cv" id="stCv"></canvas>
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
</div>
`,
    css: `
[data-theme="dark"] body { background: #050608; }
[data-theme="light"] body { background: #f4f7fb; }
.st-stage {
  position: relative;
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
}
.st-cv {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.st-term {
  position: relative;
  z-index: 2;
  width: 446px;
  max-width: 93%;
  border-radius: 18px;
  background: linear-gradient(180deg, rgba(14, 19, 31, 0.94) 0%, rgba(8, 12, 21, 0.96) 100%);
  border: 1px solid rgba(148, 163, 184, 0.18);
  box-shadow:
    0 28px 68px rgba(0, 0, 0, 0.78),
    0 0 0 1px rgba(56, 189, 248, 0.08),
    inset 0 1px 0 rgba(255, 255, 255, 0.09);
  overflow: hidden;
  cursor: pointer;
  transition: border-color 200ms ease, transform 180ms ease;
}
.st-term:hover {
  border-color: color-mix(in srgb, var(--accent) 34%, rgba(148, 163, 184, 0.24));
}
[data-theme="light"] .st-term {
  box-shadow: 0 22px 52px rgba(15, 23, 42, 0.18);
}
.st-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 17px;
  border-bottom: 1px solid rgba(148, 163, 184, 0.1);
  background: rgba(255, 255, 255, 0.025);
}
.st-left { display: flex; align-items: center; gap: 11px; }
.st-dots { display: flex; gap: 6px; }
.st-dots span {
  width: 7.5px;
  height: 7.5px;
  border-radius: 50%;
  background: rgba(148, 163, 184, 0.34);
}
.st-file { font-size: 12px; color: rgba(226, 232, 240, 0.65); }
.st-badge {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: color-mix(in srgb, var(--accent) 90%, #e0f2fe);
  padding: 4.5px 11px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 14%, rgba(15, 23, 42, 0.78));
  border: 1px solid color-mix(in srgb, var(--accent) 32%, transparent);
}
.st-bdot {
  width: 5.5px;
  height: 5.5px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 9px var(--accent);
}
.st-body {
  position: relative;
  padding: 12px 0 12px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-height: 188px;
  overflow: hidden;
}
.st-cursor-bloom {
  position: absolute;
  top: 0;
  left: 0;
  width: 196px;
  height: 76px;
  margin-left: -108px;
  margin-top: -26px;
  border-radius: 999px;
  background: radial-gradient(
    ellipse 58% 48% at 58% 50%,
    color-mix(in srgb, var(--accent) 68%, #e0f2fe) 0%,
    color-mix(in srgb, var(--accent) 32%, transparent) 40%,
    transparent 74%
  );
  filter: blur(12px);
  pointer-events: none;
  z-index: 0;
  will-change: transform, opacity;
}
.st-line {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  height: 27px;
  padding: 0 17px;
  font-size: 13px;
  line-height: 27px;
  color: rgba(241, 245, 249, 0.92);
  white-space: pre;
  overflow: hidden;
}
.st-line.active {
  background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 22%, transparent) 0%, color-mix(in srgb, var(--accent) 9%, transparent) 60%, transparent 96%);
  border-left: 2.5px solid color-mix(in srgb, var(--accent) 94%, #e0f2fe);
  padding-left: 14.5px;
}
.st-ln {
  width: 28px;
  flex-shrink: 0;
  font-size: 11.5px;
  color: rgba(148, 163, 184, 0.36);
  user-select: none;
}
.st-line.active .st-ln { color: color-mix(in srgb, var(--accent) 88%, #e0f2fe); }
.st-code { position: relative; z-index: 1; }
.st-kw { color: #7dd3fc; }
.st-num { color: #38bdf8; }
.st-fn { color: #f1f5f9; }
.st-caret {
  position: relative;
  z-index: 2;
  display: inline-block;
  width: 7.5px;
  height: 15px;
  margin-left: 2px;
  vertical-align: -2.5px;
  border-radius: 2px;
  background: #f0f9ff;
}
.st-prog {
  height: 2px;
  background: rgba(148, 163, 184, 0.1);
  overflow: hidden;
}
.st-prog-fill {
  height: 100%;
  width: 50%;
  background: linear-gradient(90deg, transparent, var(--accent), #e0f2fe);
  box-shadow: 0 0 12px var(--accent);
}
.st-foot {
  display: flex;
  justify-content: space-between;
  padding: 8px 17px 10px;
  font-size: 10.5px;
  letter-spacing: 0.05em;
  color: rgba(148, 163, 184, 0.52);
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

const stg = document.getElementById('stStage');
const cv = document.getElementById('stCv');
const ctx = cv.getContext('2d');
const term = document.getElementById('stTerm');
const bodyEl = document.getElementById('stBody');
const bloomEl = document.getElementById('stBloom');
const tokEl = document.getElementById('stTok');
const progEl = document.getElementById('stProg');
const lnEl = document.getElementById('stLn');
const pctEl = document.getElementById('stPct');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

let W = 640, H = 400, DPR = 1;
function resize() {
  const r = stg.getBoundingClientRect();
  W = Math.max(1, r.width || 640);
  H = Math.max(1, r.height || 400);
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = Math.round(W * DPR);
  cv.height = Math.round(H * DPR);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
resize();
if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize).observe(stg);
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

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function highlightGlsl(src) {
  return esc(src)
    .replace(/\\b(vec2|vec3|vec4|float|int|return|const)\\b/g, '<span class="st-kw">$1</span>')
    .replace(/\\b(\\d+(?:\\.\\d+)?)\\b/g, '<span class="st-num">$1</span>');
}

let lineCounter = 3;
let charCursor = 6;
let hoverBoost = 0;
const pulseS = new FORMA.Spring(0, { stiffness: 200, damping: 18 });

term.addEventListener('pointerenter', () => { hoverBoost = 1; });
term.addEventListener('pointerleave', () => { hoverBoost = 0; });
term.addEventListener('click', () => {
  lineCounter = (lineCounter + 1) % glslLines.length;
  charCursor = 0;
  pulseS.snap(1);
  pulseS.set(0);
});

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
  const ac = hexRgb(params.accent, [56, 189, 248]);
  const clickPulse = pulseS.step(dt);

  const activeText = glslLines[lineCounter];
  const rateScale = 1 + hoverBoost * 0.45 + clickPulse * 0.6;
  charCursor += dt * (tps * 0.22 * rateScale);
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
      rowEls[i].row.style.opacity = String((0.36 + (i / (VISIBLE - 1)) * 0.52).toFixed(2));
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

  const jitter = Math.round(tps * (1 + hoverBoost * 0.14) + Math.sin(elapsed * 4.8) * 6);
  tokEl.textContent = 'STREAMING · ' + jitter + ' tok/s';

  const pulse = 0.72 + 0.28 * Math.sin(elapsed * 8.0);
  caretEl.style.opacity = String(pulse.toFixed(2));
  caretEl.style.boxShadow =
    '0 0 ' + Math.round(18 * glow) + 'px var(--accent), ' +
    '-18px 0 ' + Math.round(32 * glow) + 'px color-mix(in srgb, var(--accent) 82%, transparent), ' +
    '0 0 ' + Math.round(7 * glow) + 'px #ffffff';

  const sr = stg.getBoundingClientRect();
  const br = bodyEl.getBoundingClientRect();
  const cr = caretEl.getBoundingClientRect();
  const bx = cr.left - br.left + cr.width * 0.5;
  const by = cr.top - br.top + cr.height * 0.5;
  bloomEl.style.transform = 'translate3d(' + bx.toFixed(1) + 'px, ' + by.toFixed(1) + 'px, 0)';
  bloomEl.style.opacity = String(FORMA.clamp((0.76 + 0.24 * pulse) * glow, 0.28, 1).toFixed(2));

  // Volumetric cyan ambient glow behind terminal synced to live cursor coordinates
  ctx.clearRect(0, 0, W, H);
  const gx = cr.left - sr.left + cr.width * 0.5;
  const gy = cr.top - sr.top + cr.height * 0.5;
  const rad = 210 + clickPulse * 45 + hoverBoost * 24;
  const g = ctx.createRadialGradient(gx, gy, 10, gx, gy, rad);
  g.addColorStop(0, rgba(ac, FORMA.clamp((0.26 + clickPulse * 0.14 + hoverBoost * 0.08) * glow, 0, 0.55)));
  g.addColorStop(0.5, rgba([37, 99, 235], FORMA.clamp(0.1 * glow, 0, 0.25)));
  g.addColorStop(1, rgba(ac, 0));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(gx, gy, rad, 0, Math.PI * 2);
  ctx.fill();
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
<div class="pr-scene" id="prScene">
  <canvas class="pr-bg-cv" id="prBgCv"></canvas>
  <div class="pr-track" id="prTrack">
    <div class="pr-lens" id="prLens">
      <div class="pr-dot"></div>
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
  <canvas class="pr-fg-cv" id="prFgCv"></canvas>
</div>
`,
    css: `
[data-theme="light"] body { background: #f8f9fb; }
[data-theme="dark"] body { background: #050608; }
.pr-scene {
  position: relative;
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
}
.pr-bg-cv, .pr-fg-cv {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
.pr-bg-cv { z-index: 0; }
.pr-fg-cv { z-index: 4; }
.pr-track {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  width: 446px;
  max-width: 90vw;
  height: 86px;
  padding: 6px;
  border-radius: 999px;
  background: linear-gradient(180deg, rgba(241, 245, 251, 0.92) 0%, rgba(248, 250, 253, 0.94) 100%);
  border: 1px solid rgba(148, 163, 184, 0.25);
  box-shadow:
    inset 0 2px 6px rgba(15, 23, 42, 0.045),
    0 8px 24px rgba(15, 23, 42, 0.045);
  touch-action: none;
}
[data-theme="dark"] .pr-track {
  background: linear-gradient(180deg, #101520 0%, #151c2a 100%);
  border-color: rgba(255, 255, 255, 0.1);
  box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.5), 0 14px 32px rgba(0, 0, 0, 0.45);
}
.pr-lens {
  position: absolute;
  top: 4px;
  left: 5px;
  height: calc(100% - 8px);
  width: calc((100% - 10px) / 3);
  border-radius: 999px;
  z-index: 1;
  background:
    radial-gradient(70% 56% at 50% 16%, rgba(255, 255, 255, 0.98) 0%, rgba(255, 255, 255, 0.55) 56%, transparent 100%),
    linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.92) 0%,
      rgba(241, 249, 255, 0.88) 54%,
      color-mix(in srgb, var(--accent) 26%, rgba(224, 242, 254, 0.95)) 100%
    );
  border: 1.5px solid color-mix(in srgb, var(--accent) 70%, #ffffff);
  box-shadow:
    0 12px 28px color-mix(in srgb, var(--accent) 34%, transparent),
    0 3px 10px rgba(14, 165, 233, 0.18),
    inset 0 2.5px 3px rgba(255, 255, 255, 0.98),
    inset 0 -4px 8px color-mix(in srgb, var(--accent) 24%, transparent);
  overflow: hidden;
  pointer-events: none;
  will-change: transform;
}
[data-theme="dark"] .pr-lens {
  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--accent) 28%, rgba(255, 255, 255, 0.12)) 0%,
    color-mix(in srgb, var(--accent) 18%, rgba(15, 23, 42, 0.38)) 100%
  );
  border-color: color-mix(in srgb, var(--accent) 74%, rgba(255, 255, 255, 0.4));
  box-shadow:
    0 12px 30px color-mix(in srgb, var(--accent) 44%, transparent),
    inset 0 1.5px 1px rgba(255, 255, 255, 0.25);
}
.pr-dot {
  position: absolute;
  top: 8px;
  left: 50%;
  width: 5px;
  height: 5px;
  margin-left: -2.5px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--accent) 95%, #0284c7);
  box-shadow: 0 0 8px var(--accent);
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
  gap: 3px;
  cursor: pointer;
  padding-top: 4px;
  transition: transform 200ms ease;
}
.pr-name {
  font-size: 16.5px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--ink-2);
  transition: color 200ms ease;
}
.pr-sub {
  font-size: 11px;
  letter-spacing: 0.02em;
  color: var(--ink-3);
  transition: color 200ms ease;
}
.pr-seg.active .pr-name { color: var(--ink); font-weight: 700; }
.pr-seg.active .pr-sub { color: color-mix(in srgb, var(--accent) 88%, #0369a1); }
`,
    js: `
const scene = document.getElementById('prScene');
const bgCv = document.getElementById('prBgCv');
const bctx = bgCv.getContext('2d');
const fgCv = document.getElementById('prFgCv');
const fctx = fgCv.getContext('2d');
const track = document.getElementById('prTrack');
const lens = document.getElementById('prLens');
const segs = Array.from(document.querySelectorAll('.pr-seg'));

let W = 640, H = 400, DPR = 1;
function resize() {
  const r = scene.getBoundingClientRect();
  W = Math.max(1, r.width || 640);
  H = Math.max(1, r.height || 400);
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  bgCv.width = fgCv.width = Math.round(W * DPR);
  bgCv.height = fgCv.height = Math.round(H * DPR);
  bctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  fctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
resize();
if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize).observe(scene);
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
const posS = new FORMA.Spring(0, { stiffness: 185, damping: 18 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  posS.stiffness = Math.min(260, (Number(params.stiffness) || 260) * 0.72);
});

const idle = FORMA.createIdleController(stage, 2400);
let idx = 0;
let clock = 0;
let dragging = false;

function pick(i) {
  idx = ((i % 3) + 3) % 3;
  posS.set(idx);
  segs.forEach((s, k) => s.classList.toggle('active', k === idx));
}

function indexFromClientX(clientX) {
  const tr = track.getBoundingClientRect();
  const frac = FORMA.clamp((clientX - tr.left) / Math.max(1, tr.width), 0, 0.999);
  return Math.floor(frac * 3);
}

segs.forEach((s, i) => {
  s.addEventListener('click', () => { idle.markInput(); clock = 0; pick(i); });
  s.addEventListener('pointerenter', () => { idle.markInput(); clock = 0; pick(i); });
});
track.addEventListener('pointerdown', (e) => {
  dragging = true;
  idle.markInput();
  clock = 0;
  pick(indexFromClientX(e.clientX));
});
stage.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  idle.markInput();
  pick(indexFromClientX(e.clientX));
});
window.addEventListener('pointerup', () => { dragging = false; });

FORMA.createLoop(({ dt, elapsed }) => {
  clock += dt;
  if (idle.idle && !dragging && clock > 1.85) {
    clock = 0;
    pick(idx + 1);
  }
  const p = posS.step(dt);
  const vel = Math.abs(posS.velocity);
  const stretchX = 1 + Math.min(0.18, vel * 0.036);
  const squishY = 1 - Math.min(0.08, vel * 0.016);

  const sr = scene.getBoundingClientRect();
  const tr = track.getBoundingClientRect();
  const trackW = (tr.width || 446) - 10;
  const segW = trackW / 3;
  const px = p * segW;

  lens.style.transform = 'translate3d(' + px.toFixed(2) + 'px, 0, 0) scaleX(' + stretchX.toFixed(3) + ') scaleY(' + squishY.toFixed(3) + ')';

  segs.forEach((s, k) => {
    const dist = Math.abs(p - k);
    const mag = Math.max(0, 1 - dist * 1.45);
    const sc = 1 + mag * 0.055;
    s.style.transform = 'scale(' + sc.toFixed(3) + ')';
  });

  const dark = FORMA.theme === 'dark';
  const ac = hexRgb(params.accent, [56, 189, 248]);
  const blue = [59, 130, 246];
  const sheen = Number(params.sheen) || 1.15;

  const lx = (tr.left - sr.left) + 5 + px + segW * 0.5;
  const ly = (tr.top - sr.top) + tr.height * 0.5;
  const lw = segW * stretchX;
  const lh = (tr.height - 8) * squishY;

  // Back canvas: generous luminous cyan/blue prism halo under active crystal lens
  bctx.clearRect(0, 0, W, H);
  const auraR = (108 + Math.min(22, vel * 11)) * (0.9 + 0.12 * sheen);
  bctx.save();
  bctx.translate(lx, ly + 8);
  bctx.scale(1.18, 0.84);
  const ag = bctx.createRadialGradient(0, 0, 8, 0, 0, auraR);
  ag.addColorStop(0, rgba(ac, FORMA.clamp((dark ? 0.48 : 0.38) * sheen, 0, 0.78)));
  ag.addColorStop(0.46, rgba(blue, FORMA.clamp((dark ? 0.22 : 0.16) * sheen, 0, 0.46)));
  ag.addColorStop(1, rgba(ac, 0));
  bctx.fillStyle = ag;
  bctx.beginPath();
  bctx.arc(0, 0, auraR, 0, Math.PI * 2);
  bctx.fill();
  bctx.restore();

  // Foreground canvas: crisp specular crystal dome highlight & travelling prismatic dispersion glint
  fctx.clearRect(0, 0, W, H);
  fctx.save();
  fctx.beginPath();
  fctx.roundRect(lx - lw * 0.5, ly - lh * 0.5, lw, lh, lh * 0.5);
  fctx.clip();

  // Top curved glass specular bevel
  const topSpec = fctx.createLinearGradient(lx, ly - lh * 0.5, lx, ly - lh * 0.05);
  topSpec.addColorStop(0, 'rgba(255,255,255,' + (dark ? 0.26 : 0.72) + ')');
  topSpec.addColorStop(1, 'rgba(255,255,255,0)');
  fctx.fillStyle = topSpec;
  fctx.beginPath();
  fctx.ellipse(lx, ly - lh * 0.34, lw * 0.44, lh * 0.24, 0, 0, Math.PI * 2);
  fctx.fill();

  // Travelling optical prism reflection ribbon across the crystal lens
  const sweep = (((elapsed * 0.55 + p * 0.35) % 1.8) - 0.9) * lw * 1.1;
  fctx.save();
  fctx.translate(lx + sweep, ly);
  fctx.rotate(-0.36);
  const sg = fctx.createLinearGradient(-34, 0, 34, 0);
  sg.addColorStop(0, 'rgba(255,255,255,0)');
  sg.addColorStop(0.35, rgba(ac, FORMA.clamp(0.18 * sheen, 0, 0.45)));
  sg.addColorStop(0.5, 'rgba(255,255,255,' + FORMA.clamp((dark ? 0.24 : 0.52) * sheen, 0, 0.75) + ')');
  sg.addColorStop(0.68, 'rgba(168,85,247,' + FORMA.clamp(0.14 * sheen, 0, 0.3) + ')');
  sg.addColorStop(1, 'rgba(255,255,255,0)');
  fctx.fillStyle = sg;
  fctx.fillRect(-34, -lh, 68, lh * 2);
  fctx.restore();
  fctx.restore();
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
    css: `
[data-theme="dark"] body { background: #050608; }
[data-theme="light"] body { background: #f4f7fb; }
#tgCv { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; }
`,
    js: `
const canvas = document.getElementById('tgCv');
const ctx = canvas.getContext('2d');
let W = 640, H = 400, DPR = 1;
function resize() {
  const r = stage.getBoundingClientRect();
  W = Math.max(1, r.width || 640);
  H = Math.max(1, r.height || 400);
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
const idle = FORMA.createIdleController(stage, 2400);
const levelS = new FORMA.Spring(0.53, { stiffness: 92, damping: 16 });
const sloshS = new FORMA.Spring(0, { stiffness: 140, damping: 10 });
let customTarget = null;
let dragging = false;
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  if (u.reason === 'params') customTarget = (Number(params.usage) || 64) / 100;
});

function setLevelFromPointer(e) {
  const r = stage.getBoundingClientRect();
  const norm = FORMA.clamp(1 - (e.clientY - r.top) / Math.max(1, r.height), 0.14, 0.94);
  customTarget = norm;
  levelS.set(norm);
  sloshS.snap(1);
  sloshS.set(0);
}
stage.addEventListener('pointerdown', (e) => { dragging = true; setLevelFromPointer(e); });
stage.addEventListener('pointermove', (e) => {
  if (dragging) {
    setLevelFromPointer(e);
  } else {
    sloshS.set(0.45);
  }
});
stage.addEventListener('pointerleave', () => { sloshS.set(0); });
window.addEventListener('pointerup', () => { dragging = false; });

const bubbles = Array.from({ length: 18 }, (_, i) => ({
  x: Math.sin(i * 7.3) * 0.72,
  phase: (i * 0.17) % 1,
  r: 1.0 + (i % 3) * 0.55,
  spd: 0.16 + (i % 4) * 0.05,
}));

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const baseCol = hexRgb(params.accent, [56, 189, 248]);
  const midCol = [Math.round(baseCol[0] * 0.34), Math.round(baseCol[1] * 0.50), Math.min(255, Math.round(baseCol[2] * 0.90 + 26))];
  const deepCol = [Math.round(baseCol[0] * 0.12), Math.round(baseCol[1] * 0.22), Math.min(255, Math.round(baseCol[2] * 0.58 + 34))];
  const warnCol = [245, 158, 11];
  const alertCol = [239, 68, 68];
  const wSpd = Number(params.waveSpeed) || 1.0;

  if (idle.idle && !dragging) {
    const baseU = (Number(params.usage) || 64) / 100;
    levelS.set(FORMA.clamp(baseU + Math.sin(elapsed * 0.72 - 0.85) * 0.16, 0.22, 0.92));
  } else if (customTarget !== null) {
    levelS.set(customTarget);
  }
  const lv = levelS.step(dt);
  const slosh = Math.abs(sloshS.step(dt));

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

  ctx.fillStyle = dark ? '#050608' : '#f4f7fb';
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.5;
  const R = Math.min(Math.min(W, H) * 0.39, 140);
  const bezelW = R * 0.185;

  // Soft outer ambient halo
  const glow = ctx.createRadialGradient(cx, cy, R * 0.6, cx, cy, R * 1.55);
  glow.addColorStop(0, rgba(col, dark ? 0.24 : 0.15));
  glow.addColorStop(1, rgba(col, 0));
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, cy, R * 1.55, 0, Math.PI * 2);
  ctx.fill();

  // Outer machined metallic bezel
  ctx.save();
  const bezGrad = ctx.createLinearGradient(cx, cy - R, cx, cy + R);
  bezGrad.addColorStop(0, dark ? '#131b29' : '#edf2f9');
  bezGrad.addColorStop(1, dark ? '#070b12' : '#dde6f2');
  ctx.fillStyle = bezGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = dark ? 'rgba(148, 163, 184, 0.24)' : 'rgba(15, 23, 42, 0.12)';
  ctx.lineWidth = 1.3;
  ctx.stroke();
  ctx.restore();

  // 60 radial bezel ticks + glowing progress arc
  const startA = -Math.PI * 0.5;
  const endA = startA + lv * Math.PI * 2;
  const tickCount = 60;
  const tickIn = R - bezelW * 0.78;
  const tickOut = R - bezelW * 0.20;
  for (let i = 0; i < tickCount; i++) {
    const frac = i / tickCount;
    const a = startA + frac * Math.PI * 2;
    const active = frac <= lv;
    const isMajor = i % 5 === 0;
    const r0 = isMajor ? tickIn - 3 : tickIn;
    ctx.strokeStyle = active
      ? rgba(col, isMajor ? 0.94 : 0.58)
      : (dark ? 'rgba(148, 163, 184, 0.22)' : 'rgba(15, 23, 42, 0.15)');
    ctx.lineWidth = isMajor ? 1.55 : 1;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    ctx.lineTo(cx + Math.cos(a) * tickOut, cy + Math.sin(a) * tickOut);
    ctx.stroke();
  }

  // Thin glowing progress arc & bright cyan-white orbital head bead
  ctx.save();
  ctx.strokeStyle = rgba(col, 0.72);
  ctx.lineWidth = 1.8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(cx, cy, R - bezelW * 0.5, startA, endA);
  ctx.stroke();

  const hx = cx + Math.cos(endA) * (R - bezelW * 0.5);
  const hy = cy + Math.sin(endA) * (R - bezelW * 0.5);
  const beadHalo = ctx.createRadialGradient(hx, hy, 1, hx, hy, 16);
  beadHalo.addColorStop(0, 'rgba(224, 242, 254, 0.98)');
  beadHalo.addColorStop(0.32, rgba(col, 0.76));
  beadHalo.addColorStop(1, rgba(col, 0));
  ctx.fillStyle = beadHalo;
  ctx.beginPath();
  ctx.arc(hx, hy, 16, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(hx, hy, 4.0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Inner glass basin
  const innerR = R - bezelW;
  ctx.save();
  const bg = ctx.createRadialGradient(cx, cy - innerR * 0.35, innerR * 0.1, cx, cy, innerR);
  bg.addColorStop(0, dark ? '#182133' : '#f8fbff');
  bg.addColorStop(1, dark ? '#050810' : '#e2ebf6');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
  ctx.fill();

  ctx.clip();

  const surfaceY = cy + innerR - lv * innerR * 2;
  const ampW = 4.8 + Math.abs(levelS.velocity) * 14 + slosh * 4.5;

  // Back wave
  ctx.beginPath();
  ctx.moveTo(cx - innerR - 4, cy + innerR + 4);
  for (let x = -innerR; x <= innerR; x += 3) {
    const wy = surfaceY + Math.sin(x * 0.036 - elapsed * 2.2 * wSpd) * ampW * 0.92;
    ctx.lineTo(cx + x, wy);
  }
  ctx.lineTo(cx + innerR + 4, cy + innerR + 4);
  ctx.closePath();
  ctx.fillStyle = rgba(midCol, dark ? 0.44 : 0.3);
  ctx.fill();

  // Front deep cobalt-to-luminous liquid wave
  ctx.beginPath();
  ctx.moveTo(cx - innerR - 4, cy + innerR + 4);
  const pts = [];
  for (let x = -innerR; x <= innerR; x += 3) {
    const wy = surfaceY + Math.sin(x * 0.031 + elapsed * 2.8 * wSpd + 1.2) * ampW + Math.cos(x * 0.068 - elapsed * 2.0) * 1.6;
    ctx.lineTo(cx + x, wy);
    pts.push([cx + x, wy]);
  }
  ctx.lineTo(cx + innerR + 4, cy + innerR + 4);
  ctx.closePath();
  const fg = ctx.createLinearGradient(0, surfaceY - 8, 0, cy + innerR);
  fg.addColorStop(0, rgba(col, dark ? 0.76 : 0.7));
  fg.addColorStop(0.32, rgba(midCol, dark ? 0.88 : 0.8));
  fg.addColorStop(0.75, rgba(deepCol, dark ? 0.95 : 0.88));
  fg.addColorStop(1, dark ? 'rgba(6, 16, 48, 0.98)' : rgba(deepCol, 0.95));
  ctx.fillStyle = fg;
  ctx.fill();

  // Bright cyan meniscus highlight crest
  ctx.save();
  ctx.shadowColor = rgba(col, 0.82);
  ctx.shadowBlur = 9;
  ctx.beginPath();
  for (let i = 0; i < pts.length; i++) {
    if (i === 0) ctx.moveTo(pts[i][0], pts[i][1]);
    else ctx.lineTo(pts[i][0], pts[i][1]);
  }
  ctx.strokeStyle = 'rgba(204, 240, 255, 0.92)';
  ctx.lineWidth = 2.0;
  ctx.stroke();
  ctx.restore();

  // Subtle rising micro-bubbles inside fluid
  for (let i = 0; i < bubbles.length; i++) {
    const b = bubbles[i];
    const p = (b.phase + elapsed * b.spd) % 1;
    const bx = cx + b.x * innerR * 0.85 + Math.sin(elapsed * 2 + i) * 3;
    const by = (cy + innerR) - p * (cy + innerR - surfaceY - 4);
    if (by > surfaceY + 4) {
      ctx.fillStyle = 'rgba(224, 242, 254, ' + ((1 - p) * 0.5).toFixed(2) + ')';
      ctx.beginPath();
      ctx.arc(bx, by, b.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Subtle top glass dome sheen + inner edge depth vignette
  const dome = ctx.createLinearGradient(cx, cy - innerR, cx, cy - innerR * 0.15);
  dome.addColorStop(0, dark ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.62)');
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
  ctx.strokeStyle = dark ? 'rgba(186, 230, 253, 0.26)' : 'rgba(15, 23, 42, 0.12)';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
  ctx.stroke();

  // Center tabular readout with dark pill badge for context percentage
  const kTokens = (lv * 128).toFixed(1);
  const pctStr = (lv * 100).toFixed(1) + '% CONTEXT';
  const inkMain = dark ? '#ffffff' : (lv > 0.52 ? '#ffffff' : '#0f172a');
  const inkSub = dark ? 'rgba(196, 232, 255, 0.82)' : (lv > 0.45 ? 'rgba(224, 242, 254, 0.92)' : 'rgba(15, 23, 42, 0.55)');
  const fHero = Math.max(19, Math.round(R * 0.20));
  const fCap = Math.max(11, Math.round(R * 0.10));
  const fTiny = Math.max(8.5, Math.round(R * 0.068));

  ctx.save();
  if (dark) {
    ctx.shadowColor = 'rgba(2, 8, 22, 0.72)';
    ctx.shadowBlur = 7;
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

  // Sleek dark translucent pill behind percentage badge
  ctx.font = '600 ' + fTiny + 'px "SF Mono", Menlo, monospace';
  const badgeW = ctx.measureText(pctStr).width + 18;
  const badgeH = fTiny + 10;
  const badgeY = cy + Math.round(R * 0.22) - badgeH * 0.7;
  ctx.shadowBlur = 0;
  ctx.fillStyle = dark ? 'rgba(6, 12, 26, 0.56)' : 'rgba(15, 23, 42, 0.14)';
  ctx.strokeStyle = dark ? rgba(col, 0.26) : 'rgba(255, 255, 255, 0.35)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(cx - badgeW * 0.5, badgeY, badgeW, badgeH, badgeH * 0.5);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = inkSub;
  ctx.fillText(pctStr, cx, badgeY + badgeH * 0.68);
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
    <div class="ts-val mono" id="tsVal">0.20</div>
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
[data-theme="light"] body { background: #ffffff; }
[data-theme="dark"] body { background: #050608; }
.ts-card {
  width: 348px;
  max-width: 90%;
  padding: 19px 21px 17px;
  border-radius: 19px;
  background: var(--card-bg);
  border: 1px solid rgba(148, 163, 184, 0.24);
  box-shadow:
    0 18px 40px rgba(15, 23, 42, 0.075),
    0 2px 8px rgba(15, 23, 42, 0.03);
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
  margin-bottom: 14px;
}
.ts-title {
  font-size: 14.5px;
  font-weight: 650;
  letter-spacing: -0.015em;
  color: var(--ink);
}
.ts-val {
  font-size: 12.5px;
  font-weight: 700;
  padding: 4.5px 10px;
  border-radius: 8px;
  background: var(--card-surface);
  border: 1px solid rgba(148, 163, 184, 0.2);
  color: var(--ink);
  font-variant-numeric: tabular-nums;
}
.ts-viz {
  position: relative;
  width: 100%;
  height: 64px;
  border-radius: 12px;
  background: linear-gradient(180deg, rgba(241, 246, 255, 0.72) 0%, rgba(248, 250, 252, 0.92) 100%);
  border: 1px solid rgba(148, 163, 184, 0.16);
  margin-bottom: 16px;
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
  height: 4.5px;
  border-radius: 999px;
  background: rgba(148, 163, 184, 0.24);
  overflow: hidden;
}
.ts-fill {
  height: 100%;
  width: 20%;
  border-radius: 999px;
  background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 82%, #38bdf8), var(--accent));
}
.ts-thumb {
  position: absolute;
  top: 50%;
  left: 0;
  width: 16px;
  height: 16px;
  margin-left: -8px;
  margin-top: -8px;
  border-radius: 50%;
  background: #ffffff;
  border: 2.2px solid var(--accent);
  box-shadow: 0 2px 10px color-mix(in srgb, var(--accent) 36%, rgba(15, 23, 42, 0.18));
  will-change: transform;
}
.ts-labels {
  display: flex;
  justify-content: space-between;
  margin-top: 7px;
}
.ts-lbl {
  font-size: 11px;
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

let cw = 324, ch = 64, dpr = 1;
function resizeCv() {
  const r = cv.getBoundingClientRect();
  cw = Math.max(100, r.width || 324);
  ch = Math.max(44, r.height || 64);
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
const tS = new FORMA.Spring(0.20, { stiffness: 165, damping: 20 });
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

const stops = [0.20, 0.65, 0.88, 0.42];
let stopClock = 0;
let stopIdx = 0;
const dotOffsets = [-1.45, -0.72, 0, 0.72, 1.45];

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle && !dragging) {
    stopClock += dt;
    if (stopClock > 1.4) {
      stopClock = 0;
      stopIdx = (stopIdx + 1) % stops.length;
    }
    tS.set(stops[stopIdx]);
  }
  const v = FORMA.clamp(tS.step(dt), 0.05, 1.0);
  const pct = v * 100;
  const w = wrap.getBoundingClientRect().width || 324;

  fill.style.width = pct.toFixed(2) + '%';
  thumb.style.transform = 'translateX(' + (v * w).toFixed(2) + 'px)';
  valEl.textContent = v.toFixed(2);

  lblLow.classList.toggle('active', v < 0.52);
  lblHigh.classList.toggle('creative-on', v >= 0.52);

  const dark = FORMA.theme === 'dark';
  const col = hexRgb(params.accent, [37, 99, 235]);
  ctx.clearRect(0, 0, cw, ch);

  const baseY = ch - 12;
  const sigma = 0.055 + Math.pow(v, 1.25) * 0.30;
  const peakH = (ch - 22) * (1.0 - v * 0.48);

  ctx.strokeStyle = dark ? 'rgba(148,163,184,0.16)' : 'rgba(148,163,184,0.26)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(12, baseY);
  ctx.lineTo(cw - 12, baseY);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(12, baseY);
  for (let x = 12; x <= cw - 12; x += 2) {
    const nx = (x - cw * 0.5) / (cw * 0.45);
    const g = Math.exp(-(nx * nx) / (2 * sigma * sigma));
    const y = baseY - g * peakH;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(cw - 12, baseY);
  ctx.closePath();
  const fg = ctx.createLinearGradient(0, baseY - peakH, 0, baseY);
  fg.addColorStop(0, rgba(col, dark ? 0.28 : 0.16));
  fg.addColorStop(1, rgba(col, 0.01));
  ctx.fillStyle = fg;
  ctx.fill();

  ctx.beginPath();
  for (let x = 12; x <= cw - 12; x += 2) {
    const nx = (x - cw * 0.5) / (cw * 0.45);
    const g = Math.exp(-(nx * nx) / (2 * sigma * sigma));
    const y = baseY - g * peakH;
    if (x === 12) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = rgba(col, dark ? 0.65 : 0.42);
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // 5 sample token spheres tightly clustered at low temp, dispersing smoothly at high temp
  const spread = 4.5 + Math.pow(v, 1.45) * (cw * 0.26);
  for (let i = 0; i < dotOffsets.length; i++) {
    const jitterX = Math.sin(elapsed * (1.8 + i * 0.45) + i * 1.9) * (0.8 + v * v * 8.5);
    const px = cw * 0.5 + dotOffsets[i] * spread + jitterX;
    const nx = (px - cw * 0.5) / (cw * 0.45);
    const g = Math.exp(-(nx * nx) / (2 * sigma * sigma));
    const bobY = Math.cos(elapsed * (2.4 + i * 0.35) + i * 1.2) * (0.7 + v * 5.2);
    const py = FORMA.clamp(baseY - 7 - g * peakH * 0.54 - v * 10 + bobY, 10, baseY - 7);
    const rad = i === 2 ? 4.5 : (i === 1 || i === 3 ? 3.9 : 3.3);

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
<div class="cit-wrap" id="citWrap">
  <canvas class="cit-cv" id="citCv"></canvas>
  <div class="cit-stage" id="citStage">
    <div class="cit-pop-track">
      <div class="cit-pop" id="citPop">
        <div class="cit-pop-top">
          <span class="cit-dot"></span>
          <span class="cit-spec mono" id="citSpec">MOTION_SPEC · Section 2</span>
          <span class="cit-arrow">↗</span>
        </div>
        <div class="cit-desc" id="citDesc">C2 quintic easing & damped springs</div>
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
</div>
`,
    css: `
[data-theme="dark"] body { background: #050608; }
[data-theme="light"] body { background: #f8f9fb; }
.cit-wrap {
  position: relative;
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
}
.cit-cv {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.cit-stage {
  position: relative;
  z-index: 2;
  width: 416px;
  max-width: 92%;
  display: flex;
  flex-direction: column;
  gap: 13px;
}
.cit-pop-track {
  position: relative;
  height: 64px;
  width: 100%;
}
.cit-pop {
  position: absolute;
  top: 0;
  left: 0;
  width: 264px;
  padding: 11px 15px;
  border-radius: 13px;
  background: linear-gradient(180deg, rgba(22, 31, 48, 0.96) 0%, rgba(13, 18, 30, 0.96) 100%);
  border: 1px solid color-mix(in srgb, var(--accent) 48%, rgba(148, 163, 184, 0.22));
  box-shadow:
    0 16px 38px rgba(0, 0, 0, 0.64),
    0 0 28px color-mix(in srgb, var(--accent) 26%, transparent),
    inset 0 1px 0 rgba(255, 255, 255, 0.09);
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
  gap: 8px;
  margin-bottom: 5px;
}
.cit-dot {
  width: 6.5px;
  height: 6.5px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 9px var(--accent);
  flex-shrink: 0;
}
.cit-spec {
  font-size: 11.5px;
  font-weight: 700;
  color: #f1f5f9;
  letter-spacing: 0.02em;
  flex: 1;
}
[data-theme="light"] .cit-spec { color: #0f172a; }
.cit-arrow {
  font-size: 12px;
  color: rgba(148, 163, 184, 0.78);
}
.cit-desc {
  font-size: 12px;
  color: rgba(148, 163, 184, 0.88);
  line-height: 1.38;
}
[data-theme="light"] .cit-desc { color: #475569; }
.cit-stem {
  position: absolute;
  bottom: -13px;
  left: 50%;
  width: 1px;
  height: 13px;
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 70%, transparent), transparent);
}
.cit-prose {
  width: 100%;
  padding: 20px 24px;
  border-radius: 16px;
  background: linear-gradient(180deg, rgba(20, 26, 38, 0.94) 0%, rgba(13, 17, 26, 0.96) 100%);
  border: 1px solid rgba(148, 163, 184, 0.16);
  box-shadow: 0 20px 46px rgba(0, 0, 0, 0.56);
}
[data-theme="light"] .cit-prose {
  background: #ffffff;
  border-color: rgba(148, 163, 184, 0.26);
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.07);
}
.cit-prose p {
  margin: 0;
  font-size: 14.5px;
  line-height: 1.9;
  color: rgba(226, 232, 240, 0.86);
}
[data-theme="light"] .cit-prose p { color: #334155; }
.cit-chip {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 23px;
  padding: 0 7px;
  margin: 0 3px;
  border-radius: 6.5px;
  border: 1px solid rgba(148, 163, 184, 0.24);
  background: rgba(30, 41, 59, 0.72);
  color: rgba(148, 163, 184, 0.88);
  font-family: "SF Mono", Menlo, monospace;
  font-size: 11px;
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
  background: color-mix(in srgb, var(--accent) 28%, #0f172a);
  border-color: color-mix(in srgb, var(--accent) 88%, #93c5fd);
  color: #dbeafe;
  box-shadow: 0 0 16px color-mix(in srgb, var(--accent) 56%, transparent);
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
  { spec: 'MOTION_SPEC · Section 2', desc: 'C2 quintic easing & damped springs' },
  { spec: 'UI_UX_SPEC · Section 4', desc: 'Zero-latency pointer takeover rules' },
];
const citWrap = document.getElementById('citWrap');
const citCv = document.getElementById('citCv');
const ctx = citCv.getContext('2d');
const citStage = document.getElementById('citStage');
const pop = document.getElementById('citPop');
const specEl = document.getElementById('citSpec');
const descEl = document.getElementById('citDesc');
const chips = Array.from(document.querySelectorAll('.cit-chip'));

let W = 640, H = 400, DPR = 1;
function resize() {
  const r = citWrap.getBoundingClientRect();
  W = Math.max(1, r.width || 640);
  H = Math.max(1, r.height || 400);
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  citCv.width = Math.round(W * DPR);
  citCv.height = Math.round(H * DPR);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
resize();
if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize).observe(citWrap);
window.addEventListener('resize', resize);

function hexRgb(hex, fb) {
  const s = typeof hex === 'string' ? hex.replace('#', '').trim() : '';
  if (s.length === 6) {
    const n = parseInt(s, 16);
    if (!Number.isNaN(n)) return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  return fb || [59, 130, 246];
}
const rgba = (c, a) => 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')';

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 2400);

const xS = new FORMA.Spring(34, { stiffness: 240, damping: 24 });
const yS = new FORMA.Spring(0, { stiffness: 300, damping: 22 });
const scS = new FORMA.Spring(1, { stiffness: 320, damping: 24 });
let idx = 0, clock = 0;

function computeTargetX(i) {
  const sr = citStage.getBoundingClientRect();
  const cr = chips[i].getBoundingClientRect();
  const popW = pop.getBoundingClientRect().width || 288;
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
  const dark = FORMA.theme === 'dark';
  const ac = hexRgb(params.accent, [59, 130, 246]);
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

  const wr = citWrap.getBoundingClientRect();
  const pr = pop.getBoundingClientRect();
  const gx = (pr.left - wr.left) + pr.width * 0.5;
  const gy = (pr.top - wr.top) + pr.height * 0.6;
  ctx.clearRect(0, 0, W, H);
  ctx.save();
  ctx.translate(gx, gy);
  ctx.scale(1.3, 0.72);
  const g = ctx.createRadialGradient(0, 0, 10, 0, 0, 155);
  g.addColorStop(0, rgba(ac, dark ? 0.22 : 0.12));
  g.addColorStop(0.55, rgba([56, 189, 248], dark ? 0.07 : 0.03));
  g.addColorStop(1, rgba(ac, 0));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, 155, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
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
<div class="rw-scene" id="rwScene">
  <canvas class="rw-cv" id="rwCv"></canvas>
  <div class="rw-card" id="rwCard">
    <div class="rw-prose" id="rwProse">
      <span>Refine motion to </span><span class="rw-old" id="rwOld">make it fast</span><span class="rw-new" id="rwNew">achieve 60fps clarity</span><span> on every frame.</span>
    </div>
    <div class="rw-foot-wrap" id="rwFootWrap">
      <div class="rw-foot">
        <span class="rw-status" id="rwStatus">✦ Refined</span>
        <div class="rw-actions">
          <button class="rw-undo" id="rwUndo" type="button">Undo</button>
          <button class="rw-accept" id="rwAccept" type="button">✓ Accept</button>
        </div>
      </div>
    </div>
  </div>
</div>
`,
    css: `
[data-theme="light"] body { background: #f8f9fb; }
[data-theme="dark"] body { background: #050608; }
.rw-scene {
  position: relative;
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
}
.rw-cv {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 3;
}
.rw-card {
  position: relative;
  z-index: 2;
  width: 416px;
  max-width: 92%;
  min-height: 132px;
  padding: 20px 22px 16px;
  border-radius: 18px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid rgba(148, 163, 184, 0.24);
  box-shadow:
    0 20px 44px rgba(15, 23, 42, 0.075),
    0 3px 10px rgba(15, 23, 42, 0.03);
  overflow: hidden;
  transition: border-color 220ms ease, box-shadow 220ms ease;
}
.rw-card:hover {
  border-color: color-mix(in srgb, var(--accent) 34%, rgba(148, 163, 184, 0.28));
}
[data-theme="dark"] .rw-card {
  background: rgba(16, 20, 30, 0.94);
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 22px 52px rgba(0, 0, 0, 0.56);
}
.rw-prose {
  position: relative;
  z-index: 2;
  font-size: 16.5px;
  line-height: 1.75;
  font-weight: 500;
  letter-spacing: -0.014em;
  color: var(--ink);
}
.rw-old {
  display: inline;
  color: var(--ink);
  text-decoration: none;
  transition: color 240ms ease, opacity 240ms ease;
}
.rw-old.struck {
  color: var(--ink-3);
  text-decoration: line-through;
  text-decoration-color: rgba(148, 163, 184, 0.78);
  margin-right: 5px;
}
.rw-old.hidden { display: none; }
.rw-new {
  display: inline-block;
  padding: 2px 10px;
  border-radius: 8px;
  font-weight: 600;
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 13%, transparent);
  border: 1px solid color-mix(in srgb, var(--accent) 28%, transparent);
  transition: background-color 260ms ease, border-color 260ms ease, color 260ms ease, padding 260ms ease, opacity 220ms ease;
}
.rw-new.hidden { display: none; }
.rw-new.applied {
  display: inline;
  padding: 0;
  border-color: transparent;
  background: transparent;
  color: var(--ink);
  font-weight: 500;
}
.rw-foot-wrap {
  overflow: hidden;
  will-change: height, opacity;
}
.rw-foot {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 14px;
  margin-top: 14px;
  border-top: 1px solid var(--line);
}
.rw-status {
  font-size: 13px;
  font-weight: 600;
  color: var(--ink-3);
  transition: color 220ms ease;
}
.rw-status.applied { color: var(--accent); }
.rw-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}
.rw-undo {
  border: 1px solid rgba(148, 163, 184, 0.3);
  background: var(--card-surface);
  color: var(--ink-2);
  font-size: 13px;
  font-weight: 600;
  padding: 6px 15px;
  border-radius: 999px;
  cursor: pointer;
}
.rw-accept {
  border: 0;
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 92%, #60a5fa), var(--accent));
  color: #ffffff;
  font-size: 13px;
  font-weight: 600;
  padding: 6px 16px;
  border-radius: 999px;
  cursor: pointer;
  box-shadow: 0 5px 14px color-mix(in srgb, var(--accent) 36%, transparent);
  transition: opacity 220ms ease, transform 220ms ease;
}
.rw-accept:active { transform: scale(0.95); }
.rw-accept.hidden { display: none; }
`,
    js: `
const scene = document.getElementById('rwScene');
const cv = document.getElementById('rwCv');
const ctx = cv.getContext('2d');
const card = document.getElementById('rwCard');
const oldEl = document.getElementById('rwOld');
const newEl = document.getElementById('rwNew');
const footWrap = document.getElementById('rwFootWrap');
const statusEl = document.getElementById('rwStatus');
const undoBtn = document.getElementById('rwUndo');
const acceptBtn = document.getElementById('rwAccept');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

let W = 640, H = 400, DPR = 1;
function resize() {
  const r = scene.getBoundingClientRect();
  W = Math.max(1, r.width || 640);
  H = Math.max(1, r.height || 400);
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = Math.round(W * DPR);
  cv.height = Math.round(H * DPR);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
resize();
if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize).observe(scene);
window.addEventListener('resize', resize);

function hexRgb(hex, fb) {
  const s = typeof hex === 'string' ? hex.replace('#', '').trim() : '';
  if (s.length === 6) {
    const n = parseInt(s, 16);
    if (!Number.isNaN(n)) return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  return fb || [37, 99, 235];
}
const rgba = (c, a) => 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')';

const idle = FORMA.createIdleController(stage, 2800);
const footS = new FORMA.Spring(0, { stiffness: 240, damping: 24 });

// Cycle: 0..0.65s clean original -> 0.65..1.55s optical scan -> 1.55..3.15s refined diff -> 3.15..4.7s applied
let clock = 0.0;
let manualState = null;

function applyVisual(mode, sweepP) {
  const alpha = Number(params.highlightAlpha) || 0.14;
  if (mode === 'orig') {
    oldEl.classList.remove('hidden', 'struck');
    oldEl.style.opacity = '1';
    newEl.classList.add('hidden');
    newEl.classList.remove('applied');
    footS.set(0);
  } else if (mode === 'scan') {
    oldEl.classList.remove('hidden');
    oldEl.classList.add('struck');
    oldEl.style.opacity = String(FORMA.clamp(1 - sweepP * 0.35, 0.58, 1).toFixed(2));
    newEl.classList.remove('hidden', 'applied');
    newEl.style.background = 'color-mix(in srgb, var(--accent) ' + Math.round(alpha * 100) + '%, transparent)';
    newEl.style.opacity = String(FORMA.clamp(sweepP * 1.35, 0.25, 1).toFixed(2));
    statusEl.textContent = '✦ Refined';
    statusEl.classList.remove('applied');
    acceptBtn.classList.remove('hidden');
    footS.set(1);
  } else if (mode === 'diff') {
    oldEl.classList.remove('hidden');
    oldEl.classList.add('struck');
    oldEl.style.opacity = '0.72';
    newEl.classList.remove('hidden', 'applied');
    newEl.style.background = 'color-mix(in srgb, var(--accent) ' + Math.round(alpha * 100) + '%, transparent)';
    newEl.style.opacity = '1';
    statusEl.textContent = '✦ Refined';
    statusEl.classList.remove('applied');
    acceptBtn.classList.remove('hidden');
    footS.set(1);
  } else {
    oldEl.classList.add('hidden');
    newEl.classList.remove('hidden');
    newEl.classList.add('applied');
    newEl.style.background = 'transparent';
    newEl.style.opacity = '1';
    statusEl.textContent = '✦ Applied';
    statusEl.classList.add('applied');
    acceptBtn.classList.add('hidden');
    footS.set(1);
  }
}

card.addEventListener('pointerenter', () => {
  idle.markInput();
  if (clock < 0.65 && manualState === null) clock = 0.72;
});
acceptBtn.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); manualState = 'applied'; });
undoBtn.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); manualState = 'diff'; clock = 0.66; });
card.addEventListener('click', () => {
  idle.markInput();
  manualState = manualState === 'applied' ? 'diff' : 'applied';
});

FORMA.createLoop(({ dt }) => {
  const spd = Number(params.sweepSpeed) || 1.0;
  const ac = hexRgb(params.accent, [37, 99, 235]);
  const sky = [56, 189, 248];
  if (idle.idle) manualState = null;

  let mode = 'orig';
  let sweepP = 0;

  if (manualState === 'applied') {
    mode = 'applied';
  } else if (manualState === 'diff') {
    mode = 'diff';
  } else {
    clock = (clock + dt * spd) % 5.1;
    if (clock < 1.15) {
      mode = 'orig';
    } else if (clock < 2.05) {
      mode = 'scan';
      sweepP = (clock - 1.15) / 0.90;
    } else if (clock < 3.55) {
      mode = 'diff';
    } else {
      mode = 'applied';
    }
  }

  applyVisual(mode, sweepP);
  const fv = FORMA.clamp(footS.step(dt), 0, 1);
  footWrap.style.height = (fv * 60).toFixed(1) + 'px';
  footWrap.style.opacity = String(fv.toFixed(2));

  // Draw sweeping optical scan beam clipped to card bounds
  ctx.clearRect(0, 0, W, H);
  if (mode === 'scan') {
    const sr = scene.getBoundingClientRect();
    const cr = card.getBoundingClientRect();
    const cx = cr.left - sr.left;
    const cy = cr.top - sr.top;
    const cw = cr.width;
    const ch = cr.height;
    const bx = cx - 40 + sweepP * (cw + 80);
    const amp = Math.sin(sweepP * Math.PI);

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(cx, cy, cw, ch, 20);
    ctx.clip();

    const g = ctx.createLinearGradient(bx - 76, cy, bx + 76, cy);
    g.addColorStop(0, rgba(sky, 0));
    g.addColorStop(0.35, rgba(sky, 0.16 * amp));
    g.addColorStop(0.5, 'rgba(255,255,255,' + (0.62 * amp).toFixed(2) + ')');
    g.addColorStop(0.62, rgba(ac, 0.18 * amp));
    g.addColorStop(1, rgba(sky, 0));
    ctx.fillStyle = g;
    ctx.fillRect(bx - 76, cy, 152, ch);

    // Razor-thin vertical laser core
    ctx.fillStyle = rgba(sky, 0.65 * amp);
    ctx.fillRect(bx - 1, cy, 2, ch);
    ctx.restore();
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
      { key: 'spread', labelZh: '展开间距', labelEn: 'Fan Spread', type: 'range', defaultValue: 98, min: 84, max: 120, step: 2, unit: 'px' },
      { key: 'accent', labelZh: '聚焦光色', labelEn: 'Focus Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
<div class="mm-stage" id="mmStage">
  <canvas class="mm-cv" id="mmCv"></canvas>
  <div class="mm-row" id="mmRow">
    <button class="mm-plus" id="mmPlus" type="button" aria-label="Toggle attachments">
      <span class="mm-plus-glyph" id="mmGlyph">+</span>
    </button>
    <div class="mm-items" id="mmItems">
      <button class="mm-pill" data-i="0" type="button">
        <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.45"><rect x="2" y="3" width="12" height="10" rx="2"/><circle cx="5.5" cy="6.5" r="1"/><path d="M2.5 11.5L6.2 8.2L9 10.6L11 8.8L13.5 11.5"/></svg>
        <span>Image</span>
      </button>
      <button class="mm-pill" data-i="1" type="button">
        <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.45"><path d="M5.5 4.5L2 8L5.5 11.5M10.5 4.5L14 8L10.5 11.5M9 3.5L7 12.5"/></svg>
        <span>Code</span>
      </button>
      <button class="mm-pill" data-i="2" type="button">
        <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.45"><path d="M3 6.5V9.5M6 4V12M9 5.5V10.5M12 3V13"/></svg>
        <span>Audio</span>
      </button>
    </div>
  </div>
</div>
`,
    css: `
[data-theme="dark"] body { background: #040507; }
[data-theme="light"] body { background: #f8f9fb; }
.mm-stage {
  position: relative;
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
}
.mm-cv {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.mm-row {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  height: 52px;
  width: 368px;
  max-width: 92vw;
}
.mm-plus {
  position: relative;
  z-index: 4;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  border: 1px solid rgba(148, 163, 184, 0.30);
  background: linear-gradient(180deg, #1d2638 0%, #111622 100%);
  color: #f1f5f9;
  display: grid;
  place-items: center;
  cursor: pointer;
  flex-shrink: 0;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.14);
  transition: border-color 180ms ease, box-shadow 180ms ease;
}
.mm-plus.open {
  border-color: color-mix(in srgb, var(--accent) 68%, rgba(255, 255, 255, 0.28));
  box-shadow:
    0 0 28px color-mix(in srgb, var(--accent) 40%, transparent),
    0 10px 26px rgba(0, 0, 0, 0.6),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
}
[data-theme="light"] .mm-plus {
  background: #ffffff;
  color: #0f172a;
  border-color: rgba(148, 163, 184, 0.35);
  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.1);
}
.mm-plus-glyph {
  display: inline-block;
  font-size: 25px;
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
  left: 12px;
  height: 38px;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 0 15px;
  border-radius: 999px;
  border: 1px solid rgba(148, 163, 184, 0.20);
  background: linear-gradient(180deg, rgba(24, 31, 46, 0.94) 0%, rgba(14, 19, 30, 0.95) 100%);
  color: rgba(226, 232, 240, 0.84);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.08);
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
  border-color: rgba(148, 163, 184, 0.42);
  color: #f8fafc;
  background: linear-gradient(180deg, rgba(32, 42, 62, 0.96) 0%, rgba(20, 26, 42, 0.96) 100%);
}
[data-theme="light"] .mm-pill:hover:not(.active) {
  border-color: rgba(148, 163, 184, 0.48);
  color: #0f172a;
  background: #f8fafc;
}
.mm-pill.active {
  border-color: color-mix(in srgb, var(--accent) 82%, rgba(255, 255, 255, 0.36));
  color: #f0f9ff;
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 32%, #172742) 0%, color-mix(in srgb, var(--accent) 18%, #0f172a) 100%);
  box-shadow:
    0 0 28px color-mix(in srgb, var(--accent) 44%, transparent),
    0 8px 22px rgba(0, 0, 0, 0.5),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
}
[data-theme="light"] .mm-pill.active {
  color: #0369a1;
  background: color-mix(in srgb, var(--accent) 12%, #ffffff);
  box-shadow: 0 6px 18px color-mix(in srgb, var(--accent) 22%, transparent);
}
.mm-pill.confirmed {
  border-color: color-mix(in srgb, var(--accent) 96%, #ffffff);
  box-shadow:
    0 0 0 2px color-mix(in srgb, var(--accent) 36%, transparent),
    0 0 32px color-mix(in srgb, var(--accent) 56%, transparent),
    0 8px 22px rgba(0, 0, 0, 0.5);
}
`,
    js: `
const stg = document.getElementById('mmStage');
const cv = document.getElementById('mmCv');
const ctx = cv.getContext('2d');
const rowEl = document.getElementById('mmRow');
const plus = document.getElementById('mmPlus');
const glyph = document.getElementById('mmGlyph');
const pills = Array.from(document.querySelectorAll('.mm-pill'));
const origIcons = pills.map((p) => {
  const svg = p.querySelector('svg');
  return svg ? svg.outerHTML : '';
});
const checkIcon = '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3.2 8.4 6.5 11.6 12.8 4.8"/></svg>';

let W = 640, H = 400, DPR = 1;
function resize() {
  const r = stg.getBoundingClientRect();
  W = Math.max(1, r.width || 640);
  H = Math.max(1, r.height || 400);
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = Math.round(W * DPR);
  cv.height = Math.round(H * DPR);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
resize();
if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize).observe(stg);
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
const rotS = new FORMA.Spring(0, { stiffness: 300, damping: 20 });
const shiftS = new FORMA.Spring(161, { stiffness: 220, damping: 22 });
const itemS = pills.map(() => new FORMA.Spring(0, { stiffness: 300, damping: 20 }));
const popS = pills.map(() => new FORMA.Spring(0, { stiffness: 420, damping: 18 }));

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  const k = Number(params.stiffness) || 300;
  rotS.stiffness = k;
  itemS.forEach((s) => { s.stiffness = k; });
});

let open = false;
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
  shiftS.set(open ? 0 : 161);
  if (!open) {
    clearConfirm();
    activePill = -1;
    hoverPill = -1;
    pills.forEach((p) => p.classList.remove('active'));
  }
}
setOpen(false);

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

plus.addEventListener('pointerenter', () => { idle.markInput(); if (!open) { setOpen(true); setFocus(1); } });
plus.addEventListener('click', () => { idle.markInput(); clock = 0; setOpen(!open); });
pills.forEach((p, i) => {
  p.addEventListener('pointerenter', () => { idle.markInput(); if (open) { hoverPill = i; setFocus(i); } });
  p.addEventListener('pointerleave', () => { if (hoverPill === i) hoverPill = -1; });
  p.addEventListener('click', () => { idle.markInput(); if (open) confirmPill(i); });
});

FORMA.createLoop(({ dt }) => {
  clock += dt;
  if (idle.idle) {
    hoverPill = -1;
    const cyc = clock % 5.1;
    if (cyc < 1.15) {
      if (open) setOpen(false);
    } else if (cyc < 4.4) {
      if (!open) setOpen(true);
      if (cyc < 1.95) setFocus(1);
      else if (cyc < 2.8) setFocus(0);
      else if (cyc < 3.6) setFocus(2);
      else setFocus(1);
    } else {
      if (open) setOpen(false);
    }
  }

  const spread = Number(params.spread) || 98;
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
    const sc = 0.72 + v * 0.28 + (i === activePill && open ? 0.035 : 0) + (isHov ? 0.015 : 0) + pop * 0.09;
    p.style.transform = 'translate3d(' + tx.toFixed(1) + 'px, ' + ty.toFixed(1) + 'px, 0) scale(' + sc.toFixed(3) + ')';
    p.style.opacity = String(FORMA.clamp(v * 1.25, 0, 1).toFixed(2));
    p.style.pointerEvents = v > 0.4 ? 'auto' : 'none';
  });

  // Volumetric cyan ambient glow behind trigger / active pill
  const dark = FORMA.theme === 'dark';
  const ac = hexRgb(params.accent, [56, 189, 248]);
  const sr = stg.getBoundingClientRect();
  ctx.clearRect(0, 0, W, H);
  const targetEl = (open && activePill >= 0) ? pills[activePill] : plus;
  const tr = targetEl.getBoundingClientRect();
  const gx = (tr.left - sr.left) + tr.width * 0.5;
  const gy = (tr.top - sr.top) + tr.height * 0.5;
  const rad = open ? (activePill >= 0 ? 128 : 96) : 68;
  ctx.save();
  ctx.translate(gx, gy);
  ctx.scale(1.22, 0.72);
  const g = ctx.createRadialGradient(0, 0, 6, 0, 0, rad);
  g.addColorStop(0, rgba(ac, dark ? (open ? 0.24 : 0.12) : 0.12));
  g.addColorStop(0.55, rgba([37, 99, 235], dark ? (open ? 0.09 : 0.03) : 0.03));
  g.addColorStop(1, rgba(ac, 0));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, rad, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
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
<div class="ra-scene" id="raScene">
  <canvas class="ra-cv" id="raCv"></canvas>
  <div class="ra-box" id="raBox">
    <button class="ra-head" id="raHead" type="button">
      <span class="ra-spark">✦</span>
      <span class="ra-title">Thought for <strong>2.4s</strong></span>
      <span class="ra-chev" id="raChev">
        <svg viewBox="0 0 14 14" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5L7 4.5L11 8.5"/></svg>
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
</div>
`,
    css: `
[data-theme="light"] body { background: #ffffff; }
[data-theme="dark"] body { background: #050608; }
.ra-scene {
  position: relative;
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
}
.ra-cv {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.ra-box {
  position: relative;
  z-index: 2;
  width: 446px;
  max-width: 92%;
  border-radius: 20px;
  background: var(--card-bg);
  border: 1px solid rgba(148, 163, 184, 0.24);
  box-shadow:
    0 18px 42px rgba(15, 23, 42, 0.065),
    0 2px 8px rgba(15, 23, 42, 0.03);
  overflow: hidden;
  will-change: width, border-radius;
}
[data-theme="dark"] .ra-box {
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 20px 46px rgba(0, 0, 0, 0.52);
}
.ra-head {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 15px 20px;
  border: 0;
  background: transparent;
  color: var(--ink);
  cursor: pointer;
  text-align: left;
  white-space: nowrap;
}
.ra-spark {
  color: var(--accent);
  font-size: 14px;
  line-height: 1;
}
.ra-title {
  flex: 1;
  font-size: 15px;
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
  padding: 8px 14px 16px;
  border-top: 1px solid var(--line);
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.ra-rail {
  position: absolute;
  left: 26.5px;
  top: 26px;
  bottom: 30px;
  width: 1.8px;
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
  gap: 13px;
  padding: 9px 12px 9px 8px;
  border-radius: 11px;
  font-size: 14px;
  color: var(--ink-2);
  cursor: pointer;
  transition: background-color 220ms ease, color 220ms ease;
}
.ra-step.active {
  background: color-mix(in srgb, var(--accent) 9%, transparent);
  color: var(--ink);
  font-weight: 600;
}
.ra-dot {
  position: relative;
  z-index: 2;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--card-bg);
  border: 2px solid rgba(148, 163, 184, 0.45);
  flex-shrink: 0;
  transition: border-color 220ms ease, background-color 220ms ease, box-shadow 220ms ease;
}
.ra-step.done .ra-dot {
  border-color: color-mix(in srgb, var(--accent) 60%, #93c5fd);
  background: color-mix(in srgb, var(--accent) 24%, var(--card-bg));
}
.ra-step.active .ra-dot {
  border-color: var(--accent);
  background: var(--accent);
  box-shadow: 0 0 0 3.5px color-mix(in srgb, var(--accent) 22%, transparent);
}
.ra-txt { flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ra-ms {
  font-size: 12.5px;
  color: var(--ink-3);
  font-variant-numeric: tabular-nums;
}
.ra-step.active .ra-ms { color: var(--accent); font-weight: 600; }
`,
    js: `
const scene = document.getElementById('raScene');
const cv = document.getElementById('raCv');
const ctx = cv.getContext('2d');
const box = document.getElementById('raBox');
const head = document.getElementById('raHead');
const body = document.getElementById('raBody');
const chev = document.getElementById('raChev');
const railFill = document.getElementById('raRailFill');
const steps = Array.from(document.querySelectorAll('.ra-step'));

let W = 640, H = 400, DPR = 1;
function resize() {
  const r = scene.getBoundingClientRect();
  W = Math.max(1, r.width || 640);
  H = Math.max(1, r.height || 400);
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = Math.round(W * DPR);
  cv.height = Math.round(H * DPR);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
resize();
if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize).observe(scene);
window.addEventListener('resize', resize);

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
const openS = new FORMA.Spring(0, { stiffness: 230, damping: 24 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  openS.stiffness = Number(params.stiffness) || 230;
});

const idle = FORMA.createIdleController(stage, 2800);
let isOpen = false;
let manualStep = -1;
let traceClock = 0.0;

head.addEventListener('click', () => {
  idle.markInput();
  isOpen = !isOpen;
  openS.set(isOpen ? 1 : 0);
});
box.addEventListener('pointerenter', () => {
  idle.markInput();
  if (!isOpen) {
    isOpen = true;
    openS.set(1);
  }
});
steps.forEach((s, i) => {
  s.addEventListener('pointerenter', () => { idle.markInput(); manualStep = i; });
  s.addEventListener('click', () => { idle.markInput(); manualStep = i; });
});

FORMA.createLoop(({ dt }) => {
  const pace = Number(params.stepPace) || 1.0;
  const dark = FORMA.theme === 'dark';
  const ac = hexRgb(params.accent, [37, 99, 235]);
  traceClock = (traceClock + dt * pace) % 5.2;

  if (idle.idle) {
    manualStep = -1;
    isOpen = traceClock >= 1.15 && traceClock < 4.55;
    openS.set(isOpen ? 1 : 0);
  }

  const autoStep = Math.floor(Math.max(0, traceClock - 1.15) / 1.05) % steps.length;
  const activeStep = manualStep >= 0 ? manualStep : autoStep;
  steps.forEach((el, i) => {
    el.classList.toggle('active', i === activeStep);
    el.classList.toggle('done', i < activeStep);
  });
  railFill.style.height = (activeStep === 0 ? 14 : activeStep === 1 ? 54 : 100) + '%';

  const v = FORMA.clamp(openS.step(dt), 0, 1);
  const targetW = FORMA.lerp(220, Math.min(392, W * 0.9), v);
  const targetR = FORMA.lerp(28, 18, v);
  box.style.width = targetW.toFixed(1) + 'px';
  box.style.borderRadius = targetR.toFixed(1) + 'px';
  body.style.height = (v * 144).toFixed(1) + 'px';
  body.style.opacity = String(v.toFixed(2));
  chev.style.transform = 'rotate(' + ((1 - v) * 180).toFixed(1) + 'deg)';

  // Soft outer pale-blue glow around reasoning card when open
  ctx.clearRect(0, 0, W, H);
  if (v > 0.02) {
    const sr = scene.getBoundingClientRect();
    const br = box.getBoundingClientRect();
    const gx = (br.left - sr.left) + br.width * 0.5;
    const gy = (br.top - sr.top) + br.height * 0.52;
    ctx.save();
    ctx.translate(gx, gy);
    ctx.scale(1.38, 0.78);
    const g = ctx.createRadialGradient(0, 0, 16, 0, 0, 188);
    g.addColorStop(0, rgba([56, 189, 248], (dark ? 0.18 : 0.11) * v));
    g.addColorStop(0.55, rgba(ac, (dark ? 0.07 : 0.04) * v));
    g.addColorStop(1, rgba(ac, 0));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 188, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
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
    summaryZh: '暗黑悬浮金属胶囊按钮，高能冰蓝彗星光束沿圆角边缘疾驰环绕并绽放星芒耀斑。',
    summaryEn: 'Obsidian floating pill button with a high-energy cyan comet orbiting its rim with star-flare specular bloom.',
    tags: ['AI 交互', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'beamSpeed', labelZh: '光束转速', labelEn: 'Beam Speed', type: 'range', defaultValue: 1.15, min: 0.4, max: 2.4, step: 0.05 },
      { key: 'glowIntensity', labelZh: '光晕强度', labelEn: 'Glow', type: 'range', defaultValue: 1.15, min: 0.4, max: 2.0, step: 0.05 },
      { key: 'accent', labelZh: '光束主色', labelEn: 'Beam Color', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
<div class="pe-scene" id="peScene">
  <canvas class="pe-cv" id="peCv"></canvas>
  <button class="pe-btn" id="peBtn" type="button">
    <span class="pe-inner">
      <span class="pe-star" id="peStar">✦</span>
      <span class="pe-label" id="peLabel">Enhance</span>
    </span>
  </button>
</div>
`,
    css: `
[data-theme="dark"] body { background: #050608; }
[data-theme="light"] body { background: #f4f7fb; }
.pe-scene {
  position: relative;
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
}
.pe-cv {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 3;
}
.pe-btn {
  position: relative;
  z-index: 2;
  width: 234px;
  height: 62px;
  border-radius: 999px;
  border: 1px solid rgba(148, 163, 184, 0.24);
  padding: 0;
  background: linear-gradient(180deg, #1b2334 0%, #0f1420 52%, #0a0e18 100%);
  box-shadow:
    0 22px 52px rgba(0, 0, 0, 0.78),
    inset 0 1px 1px rgba(255, 255, 255, 0.16),
    inset 0 -1px 2px rgba(0, 0, 0, 0.7);
  cursor: pointer;
  overflow: visible;
  transition: transform 160ms cubic-bezier(0.22, 1, 0.36, 1), border-color 200ms ease;
}
[data-theme="light"] .pe-btn {
  background: linear-gradient(180deg, #1e293b 0%, #0f172a 100%);
  box-shadow: 0 16px 36px rgba(15, 23, 42, 0.24);
}
.pe-btn:active { transform: scale(0.96); }
.pe-inner {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 11px;
  color: #f8fafc;
  font-size: 18px;
  font-weight: 600;
  letter-spacing: -0.015em;
}
.pe-star {
  color: color-mix(in srgb, var(--accent) 88%, #e0f2fe);
  font-size: 18px;
  will-change: transform;
}
`,
    js: `
const scene = document.getElementById('peScene');
const cv = document.getElementById('peCv');
const ctx = cv.getContext('2d');
const btn = document.getElementById('peBtn');
const star = document.getElementById('peStar');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

let W = 640, H = 400, DPR = 1;
function resize() {
  const r = scene.getBoundingClientRect();
  W = Math.max(1, r.width || 640);
  H = Math.max(1, r.height || 400);
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = Math.round(W * DPR);
  cv.height = Math.round(H * DPR);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
resize();
if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize).observe(scene);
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

function pointOnPill(s, x0, y0, w, h) {
  const R = h * 0.5;
  const straight = Math.max(1, w - 2 * R);
  const arc = Math.PI * R;
  const perim = 2 * straight + 2 * arc;
  let d = ((s % perim) + perim) % perim;
  if (d < straight) return [x0 + R + d, y0];
  d -= straight;
  if (d < arc) {
    const a = -Math.PI * 0.5 + (d / arc) * Math.PI;
    return [x0 + w - R + Math.cos(a) * R, y0 + R + Math.sin(a) * R];
  }
  d -= arc;
  if (d < straight) return [x0 + w - R - d, y0 + h];
  d -= straight;
  const a = Math.PI * 0.5 + (d / arc) * Math.PI;
  return [x0 + R + Math.cos(a) * R, y0 + R + Math.sin(a) * R];
}

const hoverS = new FORMA.Spring(0, { stiffness: 180, damping: 20 });
const burstS = new FORMA.Spring(0, { stiffness: 150, damping: 14 });
let cycle = 0.0;
let orbitPos = 0.0;

btn.addEventListener('pointerenter', () => { hoverS.set(1); });
btn.addEventListener('pointerleave', () => { hoverS.set(0); });
btn.addEventListener('click', () => {
  burstS.snap(1.4);
  burstS.set(0);
  if (cycle < 0.65) cycle = 0.68;
});

FORMA.createLoop(({ dt, elapsed }) => {
  const spd = Number(params.beamSpeed) || 1.15;
  const glow = Number(params.glowIntensity) || 1.15;
  const ac = hexRgb(params.accent, [56, 189, 248]);
  const hv = hoverS.step(dt);
  const br = burstS.step(dt);

  cycle = (cycle + dt) % 4.9;
  // Calm resting pill at start (0..1.15s), then vivid orbiting comet + star flare (1.15..4.9s)
  const activeAmt = FORMA.clamp((cycle > 1.15 ? Math.min(1, (cycle - 1.15) / 0.25) : 0) + hv * 0.95 + br, 0, 1.35);

  const sr = scene.getBoundingClientRect();
  const pr = btn.getBoundingClientRect();
  const bx = pr.left - sr.left;
  const by = pr.top - sr.top;
  const bw = pr.width || 234;
  const bh = pr.height || 62;
  const R = bh * 0.5;
  const perim = 2 * (bw - 2 * R) + 2 * Math.PI * R;

  orbitPos = (orbitPos + dt * perim * (0.58 + hv * 0.35 + br * 0.45) * spd) % perim;

  ctx.clearRect(0, 0, W, H);

  if (activeAmt > 0.02) {
    const headDist = (perim * 0.66 + orbitPos) % perim;
    const [fx, fy] = pointOnPill(headDist, bx, by, bw, bh);

    // Refined focused cyan halo behind comet head
    const haloR = (62 + br * 22) * glow;
    const hg = ctx.createRadialGradient(fx, fy, 1, fx, fy, haloR);
    hg.addColorStop(0, rgba(ac, FORMA.clamp(0.32 * activeAmt * glow, 0, 0.58)));
    hg.addColorStop(0.45, rgba([59, 130, 246], FORMA.clamp(0.13 * activeAmt * glow, 0, 0.30)));
    hg.addColorStop(1, rgba(ac, 0));
    ctx.fillStyle = hg;
    ctx.beginPath();
    ctx.arc(fx, fy, haloR, 0, Math.PI * 2);
    ctx.fill();

    // Subtle full-rim energized cyan outline
    ctx.save();
    ctx.strokeStyle = rgba(ac, FORMA.clamp(0.28 * activeAmt * glow, 0, 0.5));
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, R);
    ctx.stroke();
    ctx.restore();

    // Multi-segment tapered comet tail hugging the pill border
    const tailLen = 138;
    const segs = 36;
    for (let i = 0; i < segs; i++) {
      const f0 = i / segs;
      const f1 = (i + 1) / segs;
      const p0 = pointOnPill(headDist - f0 * tailLen, bx, by, bw, bh);
      const p1 = pointOnPill(headDist - f1 * tailLen, bx, by, bw, bh);
      const falloff = Math.pow(1 - f0, 2.2) * activeAmt;

      ctx.strokeStyle = rgba(ac, FORMA.clamp(falloff * 0.82 * glow, 0, 0.95));
      ctx.lineWidth = 4.6 * (1 - f0 * 0.75);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(p0[0], p0[1]);
      ctx.lineTo(p1[0], p1[1]);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(240, 249, 255, ' + FORMA.clamp(falloff * 0.96, 0, 1).toFixed(2) + ')';
      ctx.lineWidth = 1.8 * (1 - f0 * 0.7);
      ctx.beginPath();
      ctx.moveTo(p0[0], p0[1]);
      ctx.lineTo(p1[0], p1[1]);
      ctx.stroke();
    }

    // Crisp 4-point optical star flare at comet head
    const starR = (15 + 3 * Math.sin(elapsed * 14) + br * 8) * Math.min(1.2, glow);
    ctx.save();
    ctx.translate(fx, fy);
    const coreG = ctx.createRadialGradient(0, 0, 0, 0, 0, starR * 1.1);
    coreG.addColorStop(0, 'rgba(255,255,255,1)');
    coreG.addColorStop(0.28, 'rgba(224,242,254,0.92)');
    coreG.addColorStop(0.6, rgba(ac, 0.45));
    coreG.addColorStop(1, rgba(ac, 0));
    ctx.fillStyle = coreG;
    ctx.beginPath();
    ctx.arc(0, 0, starR * 1.1, 0, Math.PI * 2);
    ctx.fill();

    // Horizontal & vertical flare spikes
    const spikeH = ctx.createLinearGradient(-starR * 1.9, 0, starR * 1.9, 0);
    spikeH.addColorStop(0, 'rgba(255,255,255,0)');
    spikeH.addColorStop(0.5, 'rgba(255,255,255,' + FORMA.clamp(0.95 * activeAmt, 0, 1).toFixed(2) + ')');
    spikeH.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = spikeH;
    ctx.fillRect(-starR * 1.9, -0.9, starR * 3.8, 1.8);

    const spikeV = ctx.createLinearGradient(0, -starR * 1.4, 0, starR * 1.4);
    spikeV.addColorStop(0, 'rgba(255,255,255,0)');
    spikeV.addColorStop(0.5, 'rgba(255,255,255,' + FORMA.clamp(0.92 * activeAmt, 0, 1).toFixed(2) + ')');
    spikeV.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = spikeV;
    ctx.fillRect(-0.9, -starR * 1.4, 1.8, starR * 2.8);
    ctx.restore();
  }

  star.style.transform = 'rotate(' + ((elapsed * (45 + activeAmt * 135) * spd) % 360).toFixed(1) + 'deg) scale(' + (1 + activeAmt * 0.1).toFixed(2) + ')';
  btn.style.boxShadow =
    '0 22px 52px rgba(0,0,0,0.78), 0 0 ' + Math.round(28 * glow * activeAmt) + 'px color-mix(in srgb, var(--accent) 26%, transparent), inset 0 1px 1px rgba(255,255,255,0.16)';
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
<div class="pc-scene" id="pcScene">
  <canvas class="pc-cv" id="pcCv"></canvas>
  <div class="pc-wrap" id="pcWrap">
    <div class="pc-input" id="pcInput">
      <span class="pc-spark">✦</span>
      <span class="pc-slot" id="pcSlot">
        <span class="pc-val placeholder" id="pcVal">Ask anything...</span><span class="pc-cursor" id="pcCur"></span>
      </span>
      <button class="pc-send" id="pcSend" type="button" aria-label="Send">↑</button>
    </div>
    <div class="pc-bar" id="pcBar">
      <button class="pc-chip" data-t="Refactor UI" type="button">
        <svg viewBox="0 0 14 14" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.45"><path d="M2.5 7a4.5 4.5 0 1 1 1.2 3.1M2.5 10.5V7.3h3.2"/></svg>
        <span>Refactor UI</span>
      </button>
      <button class="pc-chip" data-t="Add spring" type="button">
        <svg viewBox="0 0 14 14" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.45"><path d="M2 7c1.5-3.5 3.5-3.5 5 0s3.5 3.5 5 0"/></svg>
        <span>Add spring</span>
      </button>
      <button class="pc-chip" data-t="Bake 60fps" type="button">
        <svg viewBox="0 0 14 14" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.45"><path d="M8 1.5L3 8h4l-1 4.5L11 6H7z"/></svg>
        <span>Bake 60fps</span>
      </button>
    </div>
    <div class="pc-fly" id="pcFly">Add spring</div>
  </div>
</div>
`,
    css: `
[data-theme="light"] body { background: #ffffff; }
[data-theme="dark"] body { background: #050608; }
.pc-scene {
  position: relative;
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
}
.pc-cv {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.pc-wrap {
  position: relative;
  z-index: 2;
  width: 454px;
  max-width: 92%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}
.pc-input {
  position: relative;
  width: 100%;
  height: 60px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 9px 0 20px;
  border-radius: 999px;
  background: var(--card-bg);
  border: 1px solid rgba(148, 163, 184, 0.28);
  box-shadow:
    0 14px 34px rgba(15, 23, 42, 0.065),
    0 2px 8px rgba(15, 23, 42, 0.03);
  transition: border-color 220ms ease, box-shadow 220ms ease;
}
.pc-input.filled {
  border-color: color-mix(in srgb, var(--accent) 44%, rgba(148, 163, 184, 0.25));
  box-shadow:
    0 16px 36px color-mix(in srgb, var(--accent) 16%, rgba(15, 23, 42, 0.06)),
    0 0 0 3.5px color-mix(in srgb, var(--accent) 8%, transparent);
}
[data-theme="dark"] .pc-input {
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.48);
}
.pc-spark { color: var(--accent); font-size: 15px; flex-shrink: 0; }
.pc-slot {
  flex: 1;
  display: inline-flex;
  align-items: center;
  min-width: 0;
}
.pc-val {
  font-size: 15.5px;
  font-weight: 500;
  color: var(--ink);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.pc-val.placeholder { color: var(--ink-3); font-weight: 400; }
.pc-cursor {
  width: 2px;
  height: 17px;
  margin-left: 2px;
  background: var(--accent);
  border-radius: 2px;
  opacity: 0;
}
.pc-send {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 0;
  background: rgba(148, 163, 184, 0.20);
  color: var(--ink-3);
  font-size: 17px;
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
  box-shadow: 0 6px 18px color-mix(in srgb, var(--accent) 44%, transparent);
}
.pc-send:active { transform: scale(0.92); }
.pc-bar {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
}
.pc-chip {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 15px;
  border-radius: 999px;
  border: 1px solid rgba(148, 163, 184, 0.28);
  background: var(--card-bg);
  color: var(--ink-2);
  font-size: 13.5px;
  font-weight: 500;
  cursor: pointer;
  box-shadow: 0 3px 10px rgba(15, 23, 42, 0.04);
  transition: transform 180ms ease, border-color 180ms ease, color 180ms ease, background-color 180ms ease, box-shadow 180ms ease;
}
.pc-chip:hover:not(.active) {
  border-color: color-mix(in srgb, var(--accent) 34%, rgba(148, 163, 184, 0.36));
  color: var(--ink);
}
.pc-chip.active {
  border-color: color-mix(in srgb, var(--accent) 56%, transparent);
  background: color-mix(in srgb, var(--accent) 10%, var(--card-bg));
  color: var(--accent);
  font-weight: 600;
  box-shadow: 0 6px 16px color-mix(in srgb, var(--accent) 16%, transparent);
}
.pc-fly {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 6;
  padding: 7px 14px;
  border-radius: 999px;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 13%, #ffffff);
  border: 1px solid color-mix(in srgb, var(--accent) 52%, transparent);
  box-shadow: 0 10px 24px color-mix(in srgb, var(--accent) 28%, transparent);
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
const scene = document.getElementById('pcScene');
const cv = document.getElementById('pcCv');
const ctx = cv.getContext('2d');
const wrapEl = document.getElementById('pcWrap');
const inputEl = document.getElementById('pcInput');
const slotEl = document.getElementById('pcSlot');
const valEl = document.getElementById('pcVal');
const curEl = document.getElementById('pcCur');
const barEl = document.getElementById('pcBar');
const sendBtn = document.getElementById('pcSend');
const flyEl = document.getElementById('pcFly');
const chips = Array.from(document.querySelectorAll('.pc-chip'));

let W = 640, H = 400, DPR = 1;
function resize() {
  const r = scene.getBoundingClientRect();
  W = Math.max(1, r.width || 640);
  H = Math.max(1, r.height || 400);
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = Math.round(W * DPR);
  cv.height = Math.round(H * DPR);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
resize();
if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize).observe(scene);
window.addEventListener('resize', resize);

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
const flyP = new FORMA.Spring(1, { stiffness: 260, damping: 22 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  flyP.stiffness = Number(params.springTension) || 260;
  barEl.style.gap = (Number(params.chipGap) || 10) + 'px';
});

const idle = FORMA.createIdleController(stage, 2400);
let idx = -1;
let clock = 0;
let fromX = 140, fromY = 74, toX = 48, toY = 14;
let landed = false;
let inFlight = false;

function resetEmpty() {
  idx = -1;
  landed = false;
  inFlight = false;
  chips.forEach((c) => c.classList.remove('active'));
  inputEl.classList.remove('filled');
  valEl.textContent = 'Ask anything...';
  valEl.classList.add('placeholder');
  flyEl.style.opacity = '0';
}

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
  toY = sr.top - wr.top - 5;
  flyEl.textContent = c.dataset.t;
  landed = false;
  inFlight = true;
  inputEl.classList.remove('filled');
  valEl.textContent = 'Ask anything...';
  valEl.classList.add('placeholder');
  flyP.snap(0);
  flyP.set(1);
}

resetEmpty();

chips.forEach((c, i) => {
  c.addEventListener('pointerenter', () => { idle.markInput(); if (idx !== i) { clock = 0; launchChip(i); } });
  c.addEventListener('click', () => { idle.markInput(); clock = 0; launchChip(i); });
});
sendBtn.addEventListener('click', () => { idle.markInput(); clock = 0; launchChip(idx < 0 ? 1 : idx + 1); });

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const ac = hexRgb(params.accent, [37, 99, 235]);
  clock += dt;
  if (idle.idle) {
    if (idx === -1 && clock > 0.72) {
      clock = 0;
      launchChip(1);
    } else if (idx !== -1 && clock > 1.85) {
      clock = 0;
      launchChip(idx + 1);
    }
  }

  let flyVis = 0;
  let fx = 0, fy = 0;
  if (inFlight) {
    const p = FORMA.clamp(flyP.step(dt), 0, 1.04);
    if (p < 0.94 && !landed) {
      const arcLift = Math.sin(FORMA.clamp(p, 0, 1) * Math.PI) * -22;
      fx = FORMA.lerp(fromX, toX, p);
      fy = FORMA.lerp(fromY, toY, p) + arcLift;
      const sc = 1 - p * 0.05;
      flyVis = FORMA.clamp(1 - Math.max(0, (p - 0.72) / 0.22), 0, 1);
      flyEl.style.transform = 'translate3d(' + fx.toFixed(1) + 'px,' + fy.toFixed(1) + 'px,0) scale(' + sc.toFixed(3) + ')';
      flyEl.style.opacity = String(flyVis.toFixed(2));
    } else if (!landed) {
      landed = true;
      inFlight = false;
      flyEl.style.opacity = '0';
      valEl.textContent = chips[idx].dataset.t;
      valEl.classList.remove('placeholder');
      inputEl.classList.add('filled');
    }
  }

  chips.forEach((c, k) => {
    const lift = k === idx ? -2.0 - Math.sin(elapsed * 3.6) * 1.2 : 0;
    c.style.transform = 'translate3d(0,' + lift.toFixed(2) + 'px,0)';
  });
  curEl.style.opacity = landed ? String((0.2 + 0.8 * Math.abs(Math.sin(elapsed * 4.5))).toFixed(2)) : '0';

  // Soft ambient blue glow beneath filled input / flying chip
  ctx.clearRect(0, 0, W, H);
  if (landed || flyVis > 0.05) {
    const sr = scene.getBoundingClientRect();
    const ir = inputEl.getBoundingClientRect();
    const gx = (ir.left - sr.left) + ir.width * 0.5;
    const gy = (ir.top - sr.top) + ir.height * 0.55;
    const amt = landed ? 1 : flyVis * 0.7;
    ctx.save();
    ctx.translate(gx, gy);
    ctx.scale(1.48, 0.56);
    const g = ctx.createRadialGradient(0, 0, 10, 0, 0, 165);
    g.addColorStop(0, rgba([56, 189, 248], (dark ? 0.20 : 0.10) * amt));
    g.addColorStop(0.55, rgba(ac, (dark ? 0.08 : 0.04) * amt));
    g.addColorStop(1, rgba(ac, 0));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 165, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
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
<div class="at-scene" id="atScene">
  <canvas class="at-cv" id="atCv"></canvas>
  <div class="at-card" id="atCard">
    <button class="at-head" id="atHead" type="button">
      <span class="at-head-ic" id="atHeadIc"></span>
      <span class="at-title">3 tool calls</span>
      <span class="at-chev" id="atChev">
        <svg viewBox="0 0 14 14" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"><path d="M3 5.2L7 9.2L11 5.2"/></svg>
      </span>
    </button>
    <div class="at-body-wrap" id="atBodyWrap">
      <div class="at-body">
        <div class="at-rail"><div class="at-rail-fill" id="atRailFill"></div></div>
        <div class="at-rows">
          <div class="at-row" data-i="0"><span class="at-dot"></span><span class="at-fn mono">read_tokens()</span><span class="at-stat-ic"></span></div>
          <div class="at-row" data-i="1"><span class="at-dot"></span><span class="at-fn mono">audit_curves()</span><span class="at-stat-ic"></span></div>
          <div class="at-row" data-i="2"><span class="at-dot"></span><span class="at-fn mono">export_bundle()</span><span class="at-stat-ic"></span></div>
        </div>
      </div>
    </div>
  </div>
</div>
`,
    css: `
[data-theme="dark"] body { background: #050608; }
[data-theme="light"] body { background: #f8f9fb; }
.at-scene {
  position: relative;
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
}
.at-cv {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.at-card {
  position: relative;
  z-index: 2;
  width: 420px;
  max-width: 92%;
  border-radius: 18px;
  background: linear-gradient(180deg, rgba(18, 24, 38, 0.96) 0%, rgba(11, 15, 25, 0.97) 100%);
  border: 1px solid rgba(148, 163, 184, 0.18);
  box-shadow:
    0 26px 60px rgba(0, 0, 0, 0.7),
    0 0 32px color-mix(in srgb, var(--accent) 14%, transparent),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
  overflow: hidden;
  will-change: width, border-radius;
}
[data-theme="light"] .at-card {
  background: #ffffff;
  border-color: rgba(148, 163, 184, 0.26);
  box-shadow: 0 16px 38px rgba(15, 23, 42, 0.08);
}
.at-head {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 15px 18px;
  border: 0;
  background: transparent;
  cursor: pointer;
  text-align: left;
  white-space: nowrap;
}
.at-head-ic {
  width: 17px;
  height: 17px;
  border-radius: 50%;
  border: 1.8px solid color-mix(in srgb, var(--accent) 88%, #e0f2fe);
  border-top-color: transparent;
  display: grid;
  place-items: center;
  font-size: 10px;
  font-weight: 700;
  color: #e0f2fe;
  flex-shrink: 0;
}
.at-head-ic.done {
  border-color: var(--accent);
  background: color-mix(in srgb, var(--accent) 28%, rgba(15, 23, 42, 0.7));
  box-shadow: 0 0 12px color-mix(in srgb, var(--accent) 72%, transparent);
}
.at-title {
  flex: 1;
  font-size: 14.5px;
  font-weight: 600;
  color: #eef2f8;
  letter-spacing: -0.01em;
}
[data-theme="light"] .at-title { color: #0f172a; }
.at-chev { color: rgba(148, 163, 184, 0.62); display: grid; place-items: center; will-change: transform; }
.at-body-wrap {
  overflow: hidden;
  will-change: height, opacity;
}
.at-body {
  position: relative;
  padding: 11px 14px 15px;
  border-top: 1px solid rgba(148, 163, 184, 0.12);
}
[data-theme="light"] .at-body { border-top-color: rgba(148, 163, 184, 0.18); }
.at-rail {
  position: absolute;
  left: 26.5px;
  top: 26px;
  bottom: 28px;
  width: 1.8px;
  background: rgba(148, 163, 184, 0.18);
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
  gap: 7px;
}
.at-row {
  position: relative;
  display: flex;
  align-items: center;
  gap: 13px;
  height: 40px;
  padding: 0 13px 0 9px;
  border-radius: 11px;
  border: 1px solid transparent;
  cursor: pointer;
  transition: background-color 140ms ease, border-color 140ms ease, opacity 180ms ease, transform 180ms ease;
}
.at-row.pending { opacity: 0.42; transform: translateY(1px); }
.at-row.pending .at-stat-ic { opacity: 0.25; }
.at-row.running {
  opacity: 1;
  transform: translateY(0);
  background: color-mix(in srgb, var(--accent) 16%, rgba(15, 23, 42, 0.56));
  border-color: color-mix(in srgb, var(--accent) 38%, transparent);
}
[data-theme="light"] .at-row.running {
  background: color-mix(in srgb, var(--accent) 10%, #f8fafc);
}
.at-row.done { opacity: 0.96; transform: translateY(0); }
.at-dot {
  position: relative;
  z-index: 2;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: rgba(148, 163, 184, 0.44);
  flex-shrink: 0;
}
.at-row.running .at-dot,
.at-row.done .at-dot {
  background: var(--accent);
  box-shadow: 0 0 9px var(--accent);
}
.at-fn {
  flex: 1;
  font-size: 13.5px;
  color: rgba(241, 245, 249, 0.94);
}
[data-theme="light"] .at-fn { color: #1e293b; }
.at-stat-ic {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 10.5px;
  font-weight: 700;
  flex-shrink: 0;
}
.at-row.running .at-stat-ic {
  border: 1.8px solid var(--accent);
  border-top-color: transparent;
}
.at-row.done .at-stat-ic {
  background: color-mix(in srgb, var(--accent) 26%, rgba(30, 58, 138, 0.55));
  border: 1px solid color-mix(in srgb, var(--accent) 76%, #93c5fd);
  color: #e0f2fe;
}
[data-theme="light"] .at-row.done .at-stat-ic {
  background: var(--accent);
  border-color: var(--accent);
  color: #ffffff;
}
`,
    js: `
const scene = document.getElementById('atScene');
const cv = document.getElementById('atCv');
const ctx = cv.getContext('2d');
const card = document.getElementById('atCard');
const head = document.getElementById('atHead');
const bodyWrap = document.getElementById('atBodyWrap');
const chev = document.getElementById('atChev');
const headIc = document.getElementById('atHeadIc');
const railFill = document.getElementById('atRailFill');
const rows = Array.from(document.querySelectorAll('.at-row'));

let W = 640, H = 400, DPR = 1;
function resize() {
  const r = scene.getBoundingClientRect();
  W = Math.max(1, r.width || 640);
  H = Math.max(1, r.height || 400);
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = Math.round(W * DPR);
  cv.height = Math.round(H * DPR);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
resize();
if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize).observe(scene);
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
const idle = FORMA.createIdleController(stage, 2800);
const openS = new FORMA.Spring(0, { stiffness: 230, damping: 24 });

let isOpen = false;
let clock = 0.0;

head.addEventListener('click', () => {
  idle.markInput();
  isOpen = !isOpen;
  openS.set(isOpen ? 1 : 0);
  if (isOpen && clock < 0.65) clock = 0.72;
});
card.addEventListener('pointerenter', () => {
  idle.markInput();
  if (!isOpen) {
    isOpen = true;
    openS.set(1);
    if (clock < 0.65) clock = 0.72;
  }
});
rows.forEach((r, i) => {
  r.addEventListener('click', () => { idle.markInput(); clock = 0.72 + i * 1.0; });
});

FORMA.createLoop(({ dt, elapsed }) => {
  const pace = Number(params.pace) || 1.0;
  const glow = Number(params.glow) || 1.0;
  const dark = FORMA.theme === 'dark';
  const ac = hexRgb(params.accent, [56, 189, 248]);
  clock = (clock + dt * pace) % 5.3;

  if (idle.idle) {
    isOpen = clock >= 1.15 && clock < 4.75;
    openS.set(isOpen ? 1 : 0);
  }

  let active = 0;
  const runT = Math.max(0, clock - 1.15);
  if (runT >= 2.85) active = 3;
  else if (runT >= 1.65) active = 2;
  else if (runT >= 0.75) active = 1;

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
      ? '0 0 ' + Math.round(12 * glow) + 'px color-mix(in srgb, var(--accent) 52%, transparent)'
      : 'none';
  });

  const v = FORMA.clamp(openS.step(dt), 0, 1);
  const targetW = FORMA.lerp(186, Math.min(368, W * 0.9), v);
  const targetR = FORMA.lerp(28, 17, v);
  card.style.width = targetW.toFixed(1) + 'px';
  card.style.borderRadius = targetR.toFixed(1) + 'px';
  bodyWrap.style.height = (v * 158).toFixed(1) + 'px';
  bodyWrap.style.opacity = String(v.toFixed(2));
  chev.style.transform = 'rotate(' + ((1 - v) * -90).toFixed(1) + 'deg)';

  ctx.clearRect(0, 0, W, H);
  const sr = scene.getBoundingClientRect();
  const cr = card.getBoundingClientRect();
  const gx = (cr.left - sr.left) + cr.width * 0.5;
  const gy = (cr.top - sr.top) + cr.height * 0.55;
  ctx.save();
  ctx.translate(gx, gy);
  ctx.scale(1.38, 0.78);
  const g = ctx.createRadialGradient(0, 0, 12, 0, 0, 175);
  g.addColorStop(0, rgba(ac, (dark ? 0.16 : 0.09) * (0.35 + 0.65 * v) * glow));
  g.addColorStop(0.55, rgba([37, 99, 235], (dark ? 0.07 : 0.03) * v * glow));
  g.addColorStop(1, rgba(ac, 0));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, 175, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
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
      { key: 'barHeight', labelZh: '进度条高', labelEn: 'Bar Height', type: 'range', defaultValue: 13, min: 8, max: 18, step: 1, unit: 'px' },
      { key: 'accent', labelZh: '文件段色', labelEn: 'Files Color', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<div class="cw-scene" id="cwScene">
  <canvas class="cw-cv" id="cwCv"></canvas>
  <div class="cw-card" id="cwCard">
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
</div>
`,
    css: `
[data-theme="light"] body { background: #f8f9fb; }
[data-theme="dark"] body { background: #050608; }
.cw-scene {
  position: relative;
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
}
.cw-cv {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.cw-card {
  position: relative;
  z-index: 2;
  width: 448px;
  max-width: 92%;
  padding: 24px 26px 22px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid rgba(148, 163, 184, 0.24);
  box-shadow:
    0 18px 42px rgba(15, 23, 42, 0.065),
    0 3px 8px rgba(15, 23, 42, 0.03);
}
[data-theme="dark"] .cw-card {
  background: rgba(16, 20, 30, 0.94);
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 22px 52px rgba(0, 0, 0, 0.54);
}
.cw-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 18px;
}
.cw-title {
  font-size: 16px;
  font-weight: 650;
  color: var(--ink);
  letter-spacing: -0.015em;
}
.cw-total { font-size: 14px; color: var(--ink-3); font-variant-numeric: tabular-nums; }
.cw-total strong { color: var(--ink); font-weight: 700; }
.cw-bar {
  display: flex;
  align-items: center;
  gap: 4px;
  width: 100%;
  height: 13px;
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
.cw-seg { opacity: 0.62; }
.cw-seg.active {
  opacity: 1;
  transform: scaleY(1.42);
}
.cw-seg.s0.active { box-shadow: 0 4px 14px rgba(51, 65, 85, 0.38); }
.cw-seg.s1.active { box-shadow: 0 4px 16px color-mix(in srgb, var(--accent) 52%, transparent); }
.cw-seg.s2.active { box-shadow: 0 4px 16px rgba(56, 189, 248, 0.56); }
.cw-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: 18px;
}
.cw-legend { display: flex; align-items: center; gap: 6px; }
.cw-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4.5px 10px;
  border-radius: 999px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--ink-3);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: color 200ms ease, background-color 200ms ease, border-color 200ms ease;
}
.cw-item.active {
  color: var(--ink);
  font-weight: 650;
  background: rgba(148, 163, 184, 0.12);
  border-color: rgba(148, 163, 184, 0.24);
}
.dot { width: 7px; height: 7px; border-radius: 50%; display: inline-block; }
.cw-pill {
  font-size: 13px;
  font-weight: 650;
  padding: 5px 12px;
  border-radius: 999px;
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 12%, transparent);
  font-variant-numeric: tabular-nums;
}
`,
    js: `
const scene = document.getElementById('cwScene');
const cv = document.getElementById('cwCv');
const ctx = cv.getContext('2d');
const barEl = document.getElementById('cwBar');
const totalEl = document.getElementById('cwTotal');
const pillEl = document.getElementById('cwPill');
const segEls = Array.from(document.querySelectorAll('.cw-seg'));
const legEls = Array.from(document.querySelectorAll('.cw-item'));

let W = 640, H = 400, DPR = 1;
function resize() {
  const r = scene.getBoundingClientRect();
  W = Math.max(1, r.width || 640);
  H = Math.max(1, r.height || 400);
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = Math.round(W * DPR);
  cv.height = Math.round(H * DPR);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
resize();
if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize).observe(scene);
window.addEventListener('resize', resize);

function hexRgb(hex, fb) {
  const s = typeof hex === 'string' ? hex.replace('#', '').trim() : '';
  if (s.length === 6) {
    const n = parseInt(s, 16);
    if (!Number.isNaN(n)) return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  return fb || [59, 130, 246];
}
const rgba = (c, a) => 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')';

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 2400);
const chatS = new FORMA.Spring(12, { stiffness: 150, damping: 20 });
const glowX = new FORMA.Spring(220, { stiffness: 180, damping: 22 });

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
legEls.forEach((el, i) => {
  el.addEventListener('pointerenter', () => { idle.markInput(); focus(i); });
  el.addEventListener('click', () => { idle.markInput(); focus(i); });
});
focus(0);

FORMA.createLoop(({ dt }) => {
  const targetChat = Number(params.chatLoad) || 12;
  const dark = FORMA.theme === 'dark';
  const ac = hexRgb(params.accent, [59, 130, 246]);
  barEl.style.height = (Number(params.barHeight) || 13) + 'px';

  clock += dt;
  if (idle.idle && clock > 1.35) {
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

  // Soft ambient halo tracking the active bar segment
  const sr = scene.getBoundingClientRect();
  const segR = segEls[active].getBoundingClientRect();
  const tx = (segR.left - sr.left) + segR.width * 0.5;
  const ty = (segR.top - sr.top) + segR.height * 0.5;
  glowX.set(tx);
  const gx = glowX.step(dt);
  const segCols = [[71, 85, 105], ac, [56, 189, 248]];
  const c = segCols[active];

  ctx.clearRect(0, 0, W, H);
  ctx.save();
  ctx.translate(gx, ty);
  ctx.scale(1.42, 0.72);
  const g = ctx.createRadialGradient(0, 0, 8, 0, 0, 145);
  g.addColorStop(0, rgba(c, dark ? 0.20 : 0.11));
  g.addColorStop(1, rgba(c, 0));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, 145, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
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
    summaryZh: '暗黑紧凑听写悬浮胶囊，左侧麦克风平滑切换至发光蓝停止钮、13 条实时声学频谱波形与右侧秒表读数。',
    summaryEn: 'Compact obsidian dictation pill morphing from mic standby to glowing blue stop button with reactive 13-bar cyan waveform.',
    tags: ['AI 交互', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'bars', labelZh: '频谱条数', labelEn: 'Wave Bars', type: 'range', defaultValue: 13, min: 9, max: 17, step: 2 },
      { key: 'sensitivity', labelZh: '拾音灵敏度', labelEn: 'Mic Gain', type: 'range', defaultValue: 1.15, min: 0.4, max: 2.0, step: 0.05 },
      { key: 'accent', labelZh: '波形主色', labelEn: 'Wave Color', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<div class="vd-scene" id="vdScene">
  <canvas class="vd-cv" id="vdCv"></canvas>
  <div class="vd-pill" id="vdPill">
    <button class="vd-btn" id="vdBtn" type="button" aria-label="Toggle dictation">
      <span class="vd-ring" id="vdRing"></span>
      <span class="vd-sq" id="vdSq"></span>
      <span class="vd-mic" id="vdMic" aria-hidden="true">
        <svg viewBox="0 0 16 16" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <rect x="5.5" y="2" width="5" height="7.5" rx="2.5" fill="currentColor" stroke="none"/>
          <path d="M3.5 7.8a4.5 4.5 0 0 0 9 0M8 12.3V14.2M6 14.2h4"/>
        </svg>
      </span>
    </button>
    <div class="vd-wave" id="vdWave"></div>
    <div class="vd-time-wrap mono">
      <span class="vd-dot" id="vdDot"></span>
      <span id="vdTime">0:01</span>
    </div>
  </div>
</div>
`,
    css: `
[data-theme="dark"] body { background: #040507; }
[data-theme="light"] body { background: #f8f9fb; }
.vd-scene {
  position: relative;
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
}
.vd-cv {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.vd-pill {
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 20px;
  height: 68px;
  padding: 0 24px 0 12px;
  border-radius: 999px;
  background: linear-gradient(180deg, rgba(24, 31, 46, 0.96) 0%, rgba(12, 16, 26, 0.98) 100%);
  border: 1px solid rgba(148, 163, 184, 0.24);
  box-shadow:
    0 24px 58px rgba(0, 0, 0, 0.78),
    inset 0 1px 0 rgba(255, 255, 255, 0.14);
}
[data-theme="light"] .vd-pill {
  background: linear-gradient(180deg, #1e293b 0%, #0f172a 100%);
  box-shadow: 0 16px 36px rgba(15, 23, 42, 0.22);
}
.vd-btn {
  position: relative;
  width: 44px;
  height: 44px;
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
  border-color: rgba(191, 219, 254, 0.76);
  box-shadow: 0 0 28px color-mix(in srgb, var(--accent) 84%, transparent);
}
.vd-ring {
  position: absolute;
  inset: -6px;
  border-radius: 50%;
  border: 1.8px solid color-mix(in srgb, var(--accent) 66%, transparent);
  pointer-events: none;
  opacity: 0;
}
.vd-btn.recording .vd-ring { opacity: 1; }
.vd-sq {
  width: 14px;
  height: 14px;
  border-radius: 3.5px;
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
  gap: 5.5px;
  height: 38px;
}
.vd-bar {
  width: 3.8px;
  height: 36px;
  border-radius: 999px;
  background: linear-gradient(180deg, #e0f2fe 0%, #38bdf8 52%, var(--accent) 100%);
  box-shadow: 0 0 10px rgba(56, 189, 248, 0.48);
  transform-origin: center;
  will-change: transform, opacity;
}
.vd-time-wrap {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 15px;
  font-weight: 500;
  color: rgba(226, 232, 240, 0.88);
  font-variant-numeric: tabular-nums;
  min-width: 52px;
}
.vd-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #38bdf8;
  box-shadow: 0 0 7px #38bdf8;
  opacity: 0;
}
`,
    js: `
const scene = document.getElementById('vdScene');
const cv = document.getElementById('vdCv');
const ctx = cv.getContext('2d');
const pill = document.getElementById('vdPill');
const btn = document.getElementById('vdBtn');
const ring = document.getElementById('vdRing');
const waveEl = document.getElementById('vdWave');
const dotEl = document.getElementById('vdDot');
const timeEl = document.getElementById('vdTime');

let W = 640, H = 400, DPR = 1;
function resize() {
  const r = scene.getBoundingClientRect();
  W = Math.max(1, r.width || 640);
  H = Math.max(1, r.height || 400);
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = Math.round(W * DPR);
  cv.height = Math.round(H * DPR);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
resize();
if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize).observe(scene);
window.addEventListener('resize', resize);

function hexRgb(hex, fb) {
  const s = typeof hex === 'string' ? hex.replace('#', '').trim() : '';
  if (s.length === 6) {
    const n = parseInt(s, 16);
    if (!Number.isNaN(n)) return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  return fb || [59, 130, 246];
}
const rgba = (c, a) => 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')';

let params = Object.assign({}, FORMA.params);
const idle = FORMA.createIdleController(stage, 3000);
const recS = new FORMA.Spring(0, { stiffness: 180, damping: 20 });
let barEls = [];
let barSprings = [];
let recording = false;
let recTime = 1.0;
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
    barSprings.push(new FORMA.Spring(0.11, { stiffness: 320, damping: 18 }));
  }
}
rebuildBars(Number(params.bars) || 13);

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  const n = Math.round(Number(params.bars) || 13);
  if (n !== barEls.length) rebuildBars(n);
});

function setRecording(next) {
  recording = next;
  btn.classList.toggle('recording', recording);
  recS.set(recording ? 1 : 0);
  dotEl.style.opacity = recording ? '1' : '0';
}
setRecording(false);

pill.addEventListener('pointerenter', () => {
  idle.markInput();
  if (!recording) setRecording(true);
});
btn.addEventListener('click', (e) => {
  e.stopPropagation();
  idle.markInput();
  cycleClock = 0;
  setRecording(!recording);
});
pill.addEventListener('click', () => {
  idle.markInput();
  cycleClock = 0;
  setRecording(!recording);
});

FORMA.createLoop(({ dt, elapsed }) => {
  const gain = Number(params.sensitivity) || 1.15;
  const ac = hexRgb(params.accent, [59, 130, 246]);
  const sky = [56, 189, 248];
  cycleClock += dt;
  if (idle.idle) {
    const cyc = cycleClock % 5.4;
    const shouldRec = cyc >= 1.15 && cyc < 4.75;
    if (shouldRec !== recording) {
      setRecording(shouldRec);
      if (shouldRec) recTime = 2.0;
    }
  }
  if (recording) recTime += dt;

  const rv = FORMA.clamp(recS.step(dt), 0, 1);
  const mins = Math.floor(recTime / 60);
  const secs = String(Math.floor(recTime % 60)).padStart(2, '0');
  timeEl.textContent = mins + ':' + secs;
  timeEl.style.opacity = recording ? '0.92' : '0.48';

  if (recording) {
    const rp = 1 + 0.16 * Math.sin(elapsed * 4.8);
    ring.style.transform = 'scale(' + rp.toFixed(3) + ')';
    ring.style.opacity = String((0.36 + 0.36 * Math.sin(elapsed * 4.8)).toFixed(2));
    dotEl.style.opacity = String((0.35 + 0.65 * Math.abs(Math.sin(elapsed * 5.2))).toFixed(2));
  } else {
    ring.style.opacity = '0';
  }

  const mid = (barEls.length - 1) * 0.5;
  for (let i = 0; i < barEls.length; i++) {
    const env = 1 - Math.abs(i - mid) / Math.max(1, mid + 1.15);
    const wave = recording
      ? FORMA.clamp((0.20 + Math.abs(Math.sin(elapsed * (5.6 + i * 0.44) + i * 0.85)) * 0.88 * env) * gain, 0.14, 1.08)
      : 0.10;
    barSprings[i].set(wave);
    const h = barSprings[i].step(dt);
    barEls[i].style.transform = 'scaleY(' + h.toFixed(3) + ')';
    barEls[i].style.opacity = recording ? String((0.48 + h * 0.52).toFixed(2)) : '0.32';
  }

  // Volumetric blue acoustic glow & sonar pulse behind pill
  ctx.clearRect(0, 0, W, H);
  if (rv > 0.02) {
    const sr = scene.getBoundingClientRect();
    const pr = pill.getBoundingClientRect();
    const br = btn.getBoundingClientRect();
    const bx = (br.left - sr.left) + br.width * 0.5;
    const by = (br.top - sr.top) + br.height * 0.5;
    const px = (pr.left - sr.left) + pr.width * 0.5;
    const py = (pr.top - sr.top) + pr.height * 0.5;

    ctx.save();
    ctx.translate(bx + 28, by);
    ctx.scale(1.42, 0.68);
    const g1 = ctx.createRadialGradient(0, 0, 8, 0, 0, 128);
    g1.addColorStop(0, rgba(ac, 0.36 * rv));
    g1.addColorStop(0.5, rgba(sky, 0.14 * rv));
    g1.addColorStop(1, rgba(ac, 0));
    ctx.fillStyle = g1;
    ctx.beginPath();
    ctx.arc(0, 0, 128, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.translate(px, py);
    ctx.scale(1.55, 0.62);
    const g2 = ctx.createRadialGradient(0, 0, 10, 0, 0, 148);
    g2.addColorStop(0, rgba(sky, 0.14 * rv));
    g2.addColorStop(1, rgba(sky, 0));
    ctx.fillStyle = g2;
    ctx.beginPath();
    ctx.arc(0, 0, 148, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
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
      { key: 'expandedWidth', labelZh: '展开宽度', labelEn: 'Expanded Width', type: 'range', defaultValue: 444, min: 340, max: 500, step: 6, unit: 'px' },
      { key: 'accent', labelZh: '搜索主色', labelEn: 'Accent', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<div class="sm-scene" id="smScene">
  <canvas class="sm-cv" id="smCv"></canvas>
  <div class="sm-bar" id="smBar">
    <button class="sm-icon" id="smToggle" type="button" aria-label="Toggle search">
      <svg viewBox="0 0 18 18" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round"><circle cx="8" cy="8" r="5.2"/><path d="M12.2 12.2L15.6 15.6"/></svg>
    </button>
    <div class="sm-mid" id="smMid">
      <span class="sm-q" id="smQ"></span><span class="sm-caret" id="smCaret"></span>
    </div>
    <div class="sm-tags" id="smTags">
      <button class="sm-tag hi" data-tag="0" type="button">WebGL</button>
      <button class="sm-tag" data-tag="1" type="button">UI</button>
    </div>
  </div>
</div>
`,
    css: `
[data-theme="light"] body { background: #f8f9fb; }
[data-theme="dark"] body { background: #050608; }
.sm-scene {
  position: relative;
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
}
.sm-cv {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.sm-bar {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  height: 58px;
  padding: 0 10px 0 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid rgba(148, 163, 184, 0.28);
  box-shadow:
    0 16px 36px rgba(15, 23, 42, 0.075),
    0 2px 8px rgba(15, 23, 42, 0.03);
  overflow: hidden;
  cursor: pointer;
  transition: border-color 240ms ease, box-shadow 240ms ease;
}
.sm-bar.open {
  border-color: color-mix(in srgb, var(--accent) 46%, rgba(148, 163, 184, 0.25));
  box-shadow:
    0 16px 38px color-mix(in srgb, var(--accent) 18%, rgba(15, 23, 42, 0.06)),
    0 0 0 4px color-mix(in srgb, var(--accent) 9%, transparent);
}
[data-theme="dark"] .sm-bar {
  background: rgba(16, 20, 30, 0.94);
  border-color: rgba(255, 255, 255, 0.14);
  box-shadow: 0 18px 44px rgba(0, 0, 0, 0.55);
}
.sm-icon {
  width: 44px;
  height: 44px;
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
  font-size: 16px;
  font-weight: 500;
  color: var(--ink);
  white-space: nowrap;
}
.sm-caret {
  width: 2px;
  height: 18px;
  margin-left: 2px;
  border-radius: 2px;
  background: var(--accent);
  flex-shrink: 0;
}
.sm-tags {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  flex-shrink: 0;
  will-change: opacity, transform;
}
.sm-tag {
  font-size: 12.5px;
  font-weight: 600;
  padding: 5px 11px;
  border-radius: 999px;
  background: var(--card-surface);
  color: var(--ink-2);
  border: 1px solid rgba(148, 163, 184, 0.24);
  cursor: pointer;
  transition: background-color 180ms ease, border-color 180ms ease, color 180ms ease;
}
.sm-tag.hi {
  background: color-mix(in srgb, var(--accent) 13%, transparent);
  border-color: color-mix(in srgb, var(--accent) 32%, transparent);
  color: var(--accent);
}
`,
    js: `
const scene = document.getElementById('smScene');
const cv = document.getElementById('smCv');
const ctx = cv.getContext('2d');
const bar = document.getElementById('smBar');
const midEl = document.getElementById('smMid');
const qEl = document.getElementById('smQ');
const caretEl = document.getElementById('smCaret');
const tagsEl = document.getElementById('smTags');
const tagBtns = Array.from(document.querySelectorAll('.sm-tag'));

let W = 640, H = 400, DPR = 1;
function resize() {
  const r = scene.getBoundingClientRect();
  W = Math.max(1, r.width || 640);
  H = Math.max(1, r.height || 400);
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = Math.round(W * DPR);
  cv.height = Math.round(H * DPR);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
resize();
if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize).observe(scene);
window.addEventListener('resize', resize);

function hexRgb(hex, fb) {
  const s = typeof hex === 'string' ? hex.replace('#', '').trim() : '';
  if (s.length === 6) {
    const n = parseInt(s, 16);
    if (!Number.isNaN(n)) return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  return fb || [59, 130, 246];
}
const rgba = (c, a) => 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')';

let params = Object.assign({}, FORMA.params);
const openS = new FORMA.Spring(0, { stiffness: 250, damping: 22 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  openS.stiffness = Number(params.stiffness) || 250;
});

const idle = FORMA.createIdleController(stage, 2800);
const queryText = 'liquid glass';
let expanded = false;
let clock = 0.0;
let activeTag = 0;

function setExpanded(next) {
  expanded = next;
  bar.classList.toggle('open', expanded);
  openS.set(expanded ? 1 : 0);
}
setExpanded(false);

bar.addEventListener('pointerenter', () => {
  idle.markInput();
  if (!expanded) setExpanded(true);
});
bar.addEventListener('click', () => {
  idle.markInput();
  clock = 0;
  setExpanded(!expanded);
});
tagBtns.forEach((tb, i) => {
  tb.addEventListener('click', (e) => {
    e.stopPropagation();
    idle.markInput();
    activeTag = i;
    tagBtns.forEach((b, k) => b.classList.toggle('hi', k === activeTag));
  });
});

FORMA.createLoop(({ dt, elapsed }) => {
  const maxW = Math.min(Number(params.expandedWidth) || 444, W * 0.92);
  const dark = FORMA.theme === 'dark';
  const ac = hexRgb(params.accent, [59, 130, 246]);
  clock += dt;

  // 0..1.15s compact circle -> 1.15..2.35s expand & type "liquid glass" -> 2.35..4.35s full + tags -> 4.35..5.25s collapse
  let typedChars = 0;
  let showTags = 0;
  if (idle.idle) {
    const cyc = clock % 5.3;
    if (cyc < 1.15) {
      if (expanded) setExpanded(false);
    } else if (cyc < 2.35) {
      if (!expanded) setExpanded(true);
      const tp = (cyc - 1.15) / 1.05;
      typedChars = Math.max(1, Math.min(queryText.length, Math.floor(tp * queryText.length)));
      showTags = FORMA.clamp((cyc - 1.65) / 0.45, 0, 1);
    } else if (cyc < 4.35) {
      if (!expanded) setExpanded(true);
      typedChars = queryText.length;
      showTags = 1;
    } else {
      if (expanded) setExpanded(false);
    }
  } else {
    typedChars = expanded ? queryText.length : 0;
    showTags = expanded ? 1 : 0;
  }

  const v = FORMA.clamp(openS.step(dt), 0, 1.03);
  const w = 58 + FORMA.clamp(v, 0, 1) * (maxW - 58);
  bar.style.width = w.toFixed(1) + 'px';

  const vis = FORMA.clamp((v - 0.32) * 1.6, 0, 1);
  midEl.style.opacity = String(vis.toFixed(2));
  qEl.textContent = queryText.slice(0, typedChars);
  caretEl.style.opacity = vis > 0.5 ? String((0.2 + 0.8 * Math.abs(Math.sin(elapsed * 4.5))).toFixed(2)) : '0';

  const tv = vis * showTags;
  tagsEl.style.opacity = String(tv.toFixed(2));
  tagsEl.style.transform = 'translateX(' + ((1 - tv) * 10).toFixed(1) + 'px)';

  ctx.clearRect(0, 0, W, H);
  if (v > 0.03) {
    const sr = scene.getBoundingClientRect();
    const br = bar.getBoundingClientRect();
    const gx = (br.left - sr.left) + br.width * 0.5;
    const gy = (br.top - sr.top) + br.height * 0.5;
    ctx.save();
    ctx.translate(gx, gy);
    ctx.scale(1.52, 0.56);
    const g = ctx.createRadialGradient(0, 0, 10, 0, 0, 165);
    g.addColorStop(0, rgba([56, 189, 248], (dark ? 0.22 : 0.12) * v));
    g.addColorStop(0.55, rgba(ac, (dark ? 0.09 : 0.05) * v));
    g.addColorStop(1, rgba(ac, 0));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 165, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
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
<div class="cp-scene" id="cpScene">
  <canvas class="cp-cv" id="cpCv"></canvas>
  <div class="cp-card" id="cpCard">
    <div class="cp-list" id="cpList">
      <div class="cp-bg" id="cpBg"><span class="cp-bar"></span></div>
      <button class="cp-item active" type="button">
        <span class="cp-left">
          <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.45"><rect x="2.5" y="2.5" width="11" height="11" rx="2.5"/><path d="M8 5.2v5.6M5.2 8h5.6"/></svg>
          <span>New Canvas</span>
        </span>
        <kbd class="mono">⌘N</kbd>
      </button>
      <button class="cp-item" type="button">
        <span class="cp-left">
          <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.45"><path d="M3 5h10M3 11h10"/><circle cx="6" cy="5" r="1.4" fill="currentColor"/><circle cx="10.5" cy="11" r="1.4" fill="currentColor"/></svg>
          <span>Inspect Tokens</span>
        </span>
        <kbd class="mono">⌘I</kbd>
      </button>
      <button class="cp-item" type="button">
        <span class="cp-left">
          <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.45"><path d="M5.5 4.5L2 8l3.5 3.5M10.5 4.5L14 8l-3.5 3.5M9 3.5L7 12.5"/></svg>
          <span>Export HTML</span>
        </span>
        <kbd class="mono">⌘E</kbd>
      </button>
      <button class="cp-item" type="button">
        <span class="cp-left">
          <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.45"><circle cx="8" cy="8" r="5.5"/><path d="M6.8 5.8L10.6 8l-3.8 2.2z" fill="currentColor"/></svg>
          <span>Bake 60fps</span>
        </span>
        <kbd class="mono">⌘B</kbd>
      </button>
      <button class="cp-item" type="button">
        <span class="cp-left">
          <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.45"><path d="M9.5 3H13v3.5M13 3L7.5 8.5M11.5 9.2V12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5.5a1 1 0 0 1 1-1h2.8"/></svg>
          <span>Share Link</span>
        </span>
        <kbd class="mono">⌘L</kbd>
      </button>
    </div>
  </div>
</div>
`,
    css: `
[data-theme="dark"] body { background: #040507; }
[data-theme="light"] body { background: #f8f9fb; }
.cp-scene {
  position: relative;
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
}
.cp-cv {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.cp-card {
  position: relative;
  z-index: 2;
  width: 348px;
  max-width: 92%;
  padding: 9px;
  border-radius: 18px;
  background: linear-gradient(180deg, rgba(18, 24, 38, 0.96) 0%, rgba(11, 15, 25, 0.98) 100%);
  border: 1px solid rgba(148, 163, 184, 0.18);
  box-shadow:
    0 28px 66px rgba(0, 0, 0, 0.76),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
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
  height: 42px;
  border-radius: 11px;
  background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 26%, rgba(22, 36, 62, 0.92)) 0%, color-mix(in srgb, var(--accent) 14%, rgba(15, 23, 42, 0.78)) 100%);
  border: 1px solid color-mix(in srgb, var(--accent) 52%, transparent);
  box-shadow:
    0 0 28px color-mix(in srgb, var(--accent) 24%, transparent),
    inset 0 1px 0 rgba(255, 255, 255, 0.14);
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
  left: 5px;
  top: 10px;
  width: 3px;
  height: 20px;
  border-radius: 99px;
  background: color-mix(in srgb, var(--accent) 95%, #e0f2fe);
  box-shadow: 0 0 12px var(--accent);
}
.cp-item {
  position: relative;
  z-index: 2;
  height: 42px;
  padding: 0 12px 0 16px;
  border: 0;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13.5px;
  color: rgba(148, 163, 184, 0.80);
  cursor: pointer;
  transition: color 160ms ease;
}
[data-theme="light"] .cp-item { color: #64748b; }
.cp-left {
  display: inline-flex;
  align-items: center;
  gap: 11px;
}
.cp-left svg { opacity: 0.72; transition: opacity 160ms ease, color 160ms ease; }
.cp-item.active { color: #f8fafc; font-weight: 600; }
[data-theme="light"] .cp-item.active { color: #0f172a; }
.cp-item.active .cp-left svg { opacity: 1; color: color-mix(in srgb, var(--accent) 92%, #e0f2fe); }
[data-theme="light"] .cp-item.active .cp-left svg { color: var(--accent); }
.cp-item kbd {
  font-size: 11.5px;
  padding: 4px 8px;
  border-radius: 6.5px;
  background: rgba(255, 255, 255, 0.045);
  border: 1px solid rgba(148, 163, 184, 0.16);
  color: rgba(148, 163, 184, 0.68);
  transition: border-color 160ms ease, color 160ms ease, background-color 160ms ease;
}
[data-theme="light"] .cp-item kbd {
  background: #f1f5f9;
  border-color: rgba(148, 163, 184, 0.24);
  color: #64748b;
}
.cp-item.active kbd {
  border-color: color-mix(in srgb, var(--accent) 48%, transparent);
  background: color-mix(in srgb, var(--accent) 18%, rgba(15, 23, 42, 0.54));
  color: #e0f2fe;
}
[data-theme="light"] .cp-item.active kbd {
  background: color-mix(in srgb, var(--accent) 12%, #ffffff);
  color: var(--accent);
}
`,
    js: `
const scene = document.getElementById('cpScene');
const cv = document.getElementById('cpCv');
const ctx = cv.getContext('2d');
const listEl = document.getElementById('cpList');
const bg = document.getElementById('cpBg');
const items = Array.from(document.querySelectorAll('.cp-item'));

let W = 640, H = 400, DPR = 1;
function resize() {
  const r = scene.getBoundingClientRect();
  W = Math.max(1, r.width || 640);
  H = Math.max(1, r.height || 400);
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = Math.round(W * DPR);
  cv.height = Math.round(H * DPR);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
resize();
if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize).observe(scene);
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
const ROW_H = 42;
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
  yS.set(idx * ROW_H);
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
  const dark = FORMA.theme === 'dark';
  const ac = hexRgb(params.accent, [56, 189, 248]);
  clock += dt;
  if (idle.idle && clock > 0.85) {
    clock = 0;
    focus(idx + 1);
  }
  const y = yS.step(dt);
  const sc = scS.step(dt);
  const stretchY = 1 + Math.min(0.08, Math.abs(yS.velocity) * 0.00022);
  bg.style.transform = 'translate3d(0,' + y.toFixed(2) + 'px,0) scale(' + sc.toFixed(3) + ',' + (sc * stretchY).toFixed(3) + ')';

  const sr = scene.getBoundingClientRect();
  const lr = listEl.getBoundingClientRect();
  const gx = (lr.left - sr.left) + lr.width * 0.5;
  const gy = (lr.top - sr.top) + y + ROW_H * 0.5;
  ctx.clearRect(0, 0, W, H);
  ctx.save();
  ctx.translate(gx, gy);
  ctx.scale(1.42, 0.72);
  const g = ctx.createRadialGradient(0, 0, 14, 0, 0, 175);
  g.addColorStop(0, rgba(ac, dark ? 0.20 : 0.10));
  g.addColorStop(0.55, rgba([37, 99, 235], dark ? 0.08 : 0.03));
  g.addColorStop(1, rgba(ac, 0));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, 175, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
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
      { key: 'accent', labelZh: '标签主色', labelEn: 'Tag Color', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
<div class="ta-scene" id="taScene">
  <canvas class="ta-cv" id="taCv"></canvas>
  <div class="ta-field" id="taField">
    <span class="ta-static">Motion</span>
    <span class="ta-static">UI</span>
    <span class="ta-new hidden" id="taNew"><span id="taNewLabel">WebGL</span><button class="ta-x" id="taX" type="button" aria-label="Remove">×</button></span>
    <span class="ta-inline" id="taInline"><span class="ta-typed" id="taTyped"></span><span class="ta-cur" id="taCur"></span><span class="ta-ghost" id="taGhost"></span></span>
  </div>
</div>
`,
    css: `
[data-theme="dark"] body { background: #040507; }
[data-theme="light"] body { background: #f8f9fb; }
.ta-scene {
  position: relative;
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
}
.ta-cv {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.ta-field {
  position: relative;
  z-index: 2;
  width: 396px;
  max-width: 92vw;
  height: 58px;
  padding: 0 14px;
  border-radius: 15px;
  background: linear-gradient(180deg, rgba(20, 26, 40, 0.96) 0%, rgba(12, 16, 26, 0.98) 100%);
  border: 1px solid rgba(148, 163, 184, 0.22);
  box-shadow:
    0 24px 56px rgba(0, 0, 0, 0.7),
    inset 0 1px 0 rgba(255, 255, 255, 0.09);
  display: flex;
  align-items: center;
  gap: 9px;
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
  height: 36px;
  padding: 0 13px;
  border-radius: 10px;
  background: rgba(30, 41, 59, 0.76);
  border: 1px solid rgba(148, 163, 184, 0.2);
  color: rgba(226, 232, 240, 0.88);
  font-size: 14.5px;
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
  gap: 7px;
  height: 36px;
  padding: 0 11px 0 14px;
  border-radius: 10px;
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 34%, #172d52), color-mix(in srgb, var(--accent) 22%, #0f1f3d));
  border: 1px solid color-mix(in srgb, var(--accent) 84%, #bae6fd);
  color: #f0f9ff;
  font-size: 14.5px;
  font-weight: 600;
  box-shadow:
    0 0 24px color-mix(in srgb, var(--accent) 46%, transparent),
    inset 0 1px 0 rgba(255, 255, 255, 0.24);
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
  color: rgba(224, 242, 254, 0.88);
  font-size: 16px;
  line-height: 1;
  padding: 0 2px;
  cursor: pointer;
}
.ta-inline {
  display: inline-flex;
  align-items: center;
  font-size: 15px;
  font-weight: 500;
  margin-left: 2px;
}
.ta-typed { color: #f8fafc; }
[data-theme="light"] .ta-typed { color: #0f172a; }
.ta-ghost { color: rgba(148, 163, 184, 0.48); }
.ta-cur {
  width: 2px;
  height: 18px;
  margin: 0 1.5px;
  border-radius: 2px;
  background: color-mix(in srgb, var(--accent) 88%, #bae6fd);
  box-shadow: 0 0 8px var(--accent);
}
`,
    js: `
const words = ['WebGL', 'Shader', '60fps'];
const scene = document.getElementById('taScene');
const cv = document.getElementById('taCv');
const ctx = cv.getContext('2d');
const field = document.getElementById('taField');
const newChip = document.getElementById('taNew');
const newLabel = document.getElementById('taNewLabel');
const xBtn = document.getElementById('taX');
const typedEl = document.getElementById('taTyped');
const ghostEl = document.getElementById('taGhost');
const curEl = document.getElementById('taCur');

let W = 640, H = 400, DPR = 1;
function resize() {
  const r = scene.getBoundingClientRect();
  W = Math.max(1, r.width || 640);
  H = Math.max(1, r.height || 400);
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = Math.round(W * DPR);
  cv.height = Math.round(H * DPR);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
resize();
if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize).observe(scene);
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
const idle = FORMA.createIdleController(stage, 2800);

const chipSc = new FORMA.Spring(0.7, { stiffness: 360, damping: 17 });
const glowS = new FORMA.Spring(0, { stiffness: 180, damping: 20 });
let wordIdx = 0;
let clock = 0.0;
let committed = false;

function commitChip() {
  committed = true;
  newLabel.textContent = words[wordIdx];
  newChip.classList.remove('hidden');
  newChip.style.opacity = '1';
  typedEl.textContent = '';
  ghostEl.textContent = '';
  chipSc.snap(0.72);
  chipSc.set(1);
  glowS.set(1);
}

function resetCycle(advance) {
  if (advance) wordIdx = (wordIdx + 1) % words.length;
  committed = false;
  newChip.classList.add('hidden');
  typedEl.textContent = '';
  ghostEl.textContent = '';
  glowS.set(0);
  clock = 0;
}

xBtn.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); resetCycle(true); });
field.addEventListener('pointerenter', () => {
  idle.markInput();
  if (!committed) commitChip();
});
field.addEventListener('click', () => {
  idle.markInput();
  if (!committed) commitChip();
  else resetCycle(true);
});

FORMA.createLoop(({ dt, elapsed }) => {
  const pace = Number(params.pace) || 1.0;
  const dark = FORMA.theme === 'dark';
  const ac = hexRgb(params.accent, [56, 189, 248]);
  chipSc.damping = Number(params.bounce) || 17;
  clock += dt * pace;

  const w = words[wordIdx];
  // 0..1.15s idle cursor -> 1.15..1.85s type + ghost -> 1.85..4.45s committed glowing cyan glass tag -> 4.45..5.1s fade
  if (idle.idle) {
    if (clock < 1.15) {
      if (committed) { committed = false; newChip.classList.add('hidden'); }
      typedEl.textContent = '';
      ghostEl.textContent = '';
      glowS.set(0);
    } else if (clock < 1.85) {
      if (committed) { committed = false; newChip.classList.add('hidden'); }
      const n = Math.max(1, Math.min(w.length - 1, Math.floor(((clock - 1.15) / 0.62) * (w.length - 1)) + 1));
      typedEl.textContent = w.slice(0, n);
      ghostEl.textContent = w.slice(n);
      glowS.set(0.45);
    } else if (clock < 4.45) {
      if (!committed) commitChip();
      glowS.set(1);
    } else if (clock < 5.05) {
      chipSc.set(0.74);
      const fade = FORMA.clamp(1 - (clock - 4.45) / 0.5, 0, 1);
      newChip.style.opacity = String(fade.toFixed(2));
      glowS.set(fade * 0.6);
    } else {
      newChip.style.opacity = '1';
      resetCycle(true);
    }
  } else if (committed) {
    newChip.style.opacity = '1';
    glowS.set(1);
  }

  const sc = chipSc.step(dt);
  const gv = FORMA.clamp(glowS.step(dt), 0, 1);
  if (committed) {
    newChip.style.transform = 'scale(' + sc.toFixed(3) + ')';
  }
  curEl.style.opacity = String((0.2 + 0.8 * Math.abs(Math.sin(elapsed * 4.8))).toFixed(2));

  // Wide cyan-blue volumetric glow anchored on the committed tag
  ctx.clearRect(0, 0, W, H);
  if (gv > 0.02) {
    const sr = scene.getBoundingClientRect();
    const targetR = committed ? newChip.getBoundingClientRect() : field.getBoundingClientRect();
    const gx = (targetR.left - sr.left) + targetR.width * 0.5;
    const gy = (targetR.top - sr.top) + targetR.height * 0.5;
    ctx.save();
    ctx.translate(gx, gy);
    ctx.scale(1.45, 0.72);
    const g = ctx.createRadialGradient(0, 0, 10, 0, 0, 152);
    g.addColorStop(0, rgba(ac, (dark ? 0.34 : 0.16) * gv));
    g.addColorStop(0.48, rgba([37, 99, 235], (dark ? 0.14 : 0.06) * gv));
    g.addColorStop(1, rgba(ac, 0));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 152, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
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
      { key: 'radius', labelZh: '卡片圆角', labelEn: 'Corner Radius', type: 'range', defaultValue: 20, min: 12, max: 28, step: 2, unit: 'px' },
      { key: 'accent', labelZh: '便签主色', labelEn: 'Note Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<div class="qn-scene" id="qnScene">
  <canvas class="qn-cv" id="qnCv"></canvas>
  <div class="qn-card" id="qnCard">
    <div class="qn-collapsed" id="qnCol">
      <span class="qn-pen">
        <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11.2 2.8l2 2L5.5 12.5 2.5 13.5l1-3z"/></svg>
      </span>
      <span class="qn-ph">Quick note...</span>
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
</div>
`,
    css: `
[data-theme="light"] body { background: #ffffff; }
[data-theme="dark"] body { background: #050608; }
.qn-scene {
  position: relative;
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
}
.qn-cv {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.qn-card {
  position: relative;
  z-index: 2;
  width: 416px;
  max-width: 92vw;
  background: var(--card-bg);
  border: 1px solid rgba(148, 163, 184, 0.26);
  box-shadow:
    0 18px 42px rgba(15, 23, 42, 0.075),
    0 2px 8px rgba(15, 23, 42, 0.03);
  overflow: hidden;
  cursor: pointer;
  will-change: width, height, border-radius;
  transition: border-color 240ms ease, box-shadow 240ms ease;
}
.qn-card.open {
  border-color: color-mix(in srgb, var(--accent) 38%, rgba(148, 163, 184, 0.26));
  box-shadow:
    0 22px 48px color-mix(in srgb, var(--accent) 14%, rgba(15, 23, 42, 0.08)),
    0 0 0 3.5px color-mix(in srgb, var(--accent) 7%, transparent);
}
[data-theme="dark"] .qn-card {
  border-color: rgba(255, 255, 255, 0.14);
  box-shadow: 0 22px 50px rgba(0, 0, 0, 0.56);
}
.qn-collapsed {
  position: absolute;
  inset: 0;
  height: 54px;
  padding: 0 12px 0 18px;
  display: flex;
  align-items: center;
  gap: 10px;
  pointer-events: none;
  white-space: nowrap;
}
.qn-pen { color: var(--ink-3); display: grid; place-items: center; }
.qn-ph { flex: 1; font-size: 15px; color: var(--ink-3); }
.qn-plus {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: var(--card-surface);
  border: 1px solid rgba(148, 163, 184, 0.24);
  color: var(--ink-2);
  display: grid;
  place-items: center;
  font-size: 17px;
  line-height: 1;
}
.qn-expanded {
  padding: 20px 22px 17px;
  display: flex;
  flex-direction: column;
  gap: 13px;
}
.qn-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.qn-title {
  font-size: 17px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--ink);
}
.qn-dot {
  width: 6.5px;
  height: 6.5px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 9px var(--accent);
}
.qn-list {
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.qn-line {
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 14.5px;
  color: var(--ink-2);
  white-space: nowrap;
}
.qn-bul {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--accent);
  flex-shrink: 0;
}
.qn-cur {
  width: 1.8px;
  height: 15px;
  margin-left: 1.5px;
  border-radius: 2px;
  background: var(--accent);
}
.qn-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 11px;
  border-top: 1px solid var(--line);
}
.qn-count { font-size: 13px; color: var(--ink-3); }
.qn-save {
  border: 0;
  min-width: 68px;
  padding: 7px 18px;
  border-radius: 999px;
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 90%, #60a5fa), var(--accent));
  color: #ffffff;
  font-size: 13.5px;
  font-weight: 650;
  cursor: pointer;
  box-shadow: 0 5px 14px color-mix(in srgb, var(--accent) 36%, transparent);
  transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 200ms ease, background 200ms ease;
}
.qn-save.saved {
  box-shadow: 0 7px 20px color-mix(in srgb, var(--accent) 50%, transparent);
}
`,
    js: `
const scene = document.getElementById('qnScene');
const cv = document.getElementById('qnCv');
const ctx = cv.getContext('2d');
const card = document.getElementById('qnCard');
const colEl = document.getElementById('qnCol');
const expEl = document.getElementById('qnExp');
const typeEl = document.getElementById('qnType');
const curEl = document.getElementById('qnCur');
const saveBtn = document.getElementById('qnSave');
const plusEl = card.querySelector('.qn-plus');
const dotEl = card.querySelector('.qn-dot');

let W = 640, H = 400, DPR = 1;
function resize() {
  const r = scene.getBoundingClientRect();
  W = Math.max(1, r.width || 640);
  H = Math.max(1, r.height || 400);
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = Math.round(W * DPR);
  cv.height = Math.round(H * DPR);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
resize();
if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize).observe(scene);
window.addEventListener('resize', resize);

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
const openS = new FORMA.Spring(0, { stiffness: 240, damping: 23 });
const savePopS = new FORMA.Spring(1, { stiffness: 360, damping: 18 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  openS.stiffness = Number(params.stiffness) || 240;
});

const idle = FORMA.createIdleController(stage, 2800);
const line2 = 'Verify dark glass contrast';
let isOpen = false;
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
setOpen(false);

card.addEventListener('pointerenter', () => {
  idle.markInput();
  if (!isOpen) {
    setSaved(false);
    setOpen(true);
  }
});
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
  } else {
    setSaved(!savedState);
  }
});

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const ac = hexRgb(params.accent, [37, 99, 235]);
  clock += dt;
  let typedLen = line2.length;

  if (idle.idle) {
    // 0..1.15s compact pill -> 1.15..2.7s expand & type line2 -> 2.7..3.9s ready -> 3.9..4.55s Save->✓ -> 4.55..5.4s collapse
    const cyc = clock % 5.45;
    if (cyc < 1.15) {
      if (isOpen) setOpen(false);
      setSaved(false);
    } else if (cyc < 4.55) {
      if (!isOpen) setOpen(true);
      if (cyc < 2.7) {
        setSaved(false);
        typedLen = Math.max(1, Math.min(line2.length, Math.floor(((cyc - 1.15) / 1.48) * line2.length) + 1));
      } else if (cyc < 3.9) {
        setSaved(false);
        typedLen = line2.length;
      } else {
        setSaved(true);
        typedLen = line2.length;
      }
    } else {
      if (isOpen) setOpen(false);
      if (cyc > 5.1) setSaved(false);
    }
  }

  const v = FORMA.clamp(openS.step(dt), 0, 1.04);
  const sp = savePopS.step(dt);
  const maxR = Number(params.radius) || 20;
  const maxW = Math.min(378, W * 0.90);
  const w = 232 + FORMA.clamp(v, 0, 1) * (maxW - 232);
  const h = 52 + v * (174 - 52);
  const rad = 26 + v * (maxR - 26);
  const breatheY = Math.sin(elapsed * 2.1) * 1.2;

  card.style.width = w.toFixed(1) + 'px';
  card.style.height = h.toFixed(1) + 'px';
  card.style.borderRadius = rad.toFixed(1) + 'px';
  card.style.transform = 'translate3d(0,' + breatheY.toFixed(2) + 'px,0)';
  colEl.style.opacity = String(FORMA.clamp(1 - v * 2.4, 0, 1).toFixed(2));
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

  ctx.clearRect(0, 0, W, H);
  if (v > 0.02) {
    const sr = scene.getBoundingClientRect();
    const cr = card.getBoundingClientRect();
    const gx = (cr.left - sr.left) + cr.width * 0.5;
    const gy = (cr.top - sr.top) + cr.height * 0.5;
    ctx.save();
    ctx.translate(gx, gy);
    ctx.scale(1.38, 0.82);
    const g = ctx.createRadialGradient(0, 0, 16, 0, 0, 185);
    g.addColorStop(0, rgba([56, 189, 248], (dark ? 0.18 : 0.10) * v));
    g.addColorStop(0.55, rgba(ac, (dark ? 0.08 : 0.04) * v));
    g.addColorStop(1, rgba(ac, 0));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 185, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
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
<div class="ch-scene" id="chScene">
  <canvas class="ch-cv" id="chCv"></canvas>
  <div class="ch-card" id="chCard">
    <div class="ch-list" id="chList">
      <div class="ch-hi" id="chHi"><span class="ch-bar"></span></div>
      <button class="ch-row active" data-i="0" data-sub="Text · 20 chars" data-kbd="⌘1" type="button">
        <span class="ch-ic">
          <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 4.5h10M8 4.5v7.5M5.8 12h4.4"/></svg>
        </span>
        <span class="ch-info">
          <span class="ch-main">Design system tokens</span>
          <span class="ch-sub">Text · 20 chars</span>
        </span>
        <span class="ch-kbd mono">⌘1</span>
      </button>
      <button class="ch-row" data-i="1" data-sub="Link · Saved" data-kbd="⌘2" type="button">
        <span class="ch-ic">
          <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6.5 9.5l3-3M5.2 7.8L4 9a2.5 2.5 0 0 0 3.5 3.5l1.2-1.2M10.8 8.2L12 7a2.5 2.5 0 0 0-3.5-3.5L7.3 4.7"/></svg>
        </span>
        <span class="ch-info">
          <span class="ch-main">forma.design/library</span>
          <span class="ch-sub">Link · Saved</span>
        </span>
        <span class="ch-kbd mono">⌘2</span>
      </button>
      <button class="ch-row" data-i="2" data-sub="Code · CSS" data-kbd="⌘3" type="button">
        <span class="ch-ic">
          <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5.5 4.8L2.5 8l3 3.2M10.5 4.8L13.5 8l-3 3.2"/></svg>
        </span>
        <span class="ch-info">
          <span class="ch-main mono">cubic-bezier(0.22, 1, 0.36, 1)</span>
          <span class="ch-sub">Code · CSS</span>
        </span>
        <span class="ch-kbd mono">⌘3</span>
      </button>
    </div>
  </div>
</div>
`,
    css: `
[data-theme="light"] body { background: #f8f9fb; }
[data-theme="dark"] body { background: #050608; }
.ch-scene {
  position: relative;
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
}
.ch-cv {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.ch-card {
  position: relative;
  z-index: 2;
  width: 374px;
  max-width: 92%;
  padding: 9px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid rgba(148, 163, 184, 0.24);
  box-shadow:
    0 18px 42px rgba(15, 23, 42, 0.07),
    0 3px 8px rgba(15, 23, 42, 0.03);
}
[data-theme="dark"] .ch-card {
  background: rgba(16, 20, 30, 0.94);
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 22px 52px rgba(0, 0, 0, 0.56);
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
  height: 54px;
  border-radius: 12px;
  background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 10%, #f4f9ff), color-mix(in srgb, var(--accent) 5%, #f8fbff));
  border: 1px solid color-mix(in srgb, var(--accent) 30%, transparent);
  box-shadow: 0 5px 18px color-mix(in srgb, var(--accent) 10%, transparent);
  pointer-events: none;
  will-change: transform;
}
[data-theme="dark"] .ch-hi {
  background: color-mix(in srgb, var(--accent) 16%, rgba(15, 23, 42, 0.72));
  border-color: color-mix(in srgb, var(--accent) 38%, transparent);
}
.ch-bar {
  position: absolute;
  left: 4.5px;
  top: 14px;
  width: 3px;
  height: 24px;
  border-radius: 99px;
  background: var(--accent);
  box-shadow: 0 0 10px color-mix(in srgb, var(--accent) 50%, transparent);
}
.ch-row {
  position: relative;
  z-index: 2;
  height: 54px;
  padding: 0 12px 0 15px;
  border: 0;
  background: transparent;
  display: flex;
  align-items: center;
  gap: 11px;
  cursor: pointer;
  text-align: left;
}
.ch-ic {
  width: 30px;
  height: 30px;
  border-radius: 9px;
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
  border-color: color-mix(in srgb, var(--accent) 32%, transparent);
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
  font-size: 13px;
  font-weight: 600;
  letter-spacing: -0.012em;
  color: var(--ink);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ch-sub {
  font-size: 11px;
  color: var(--ink-3);
  transition: color 180ms ease;
}
.ch-row.copied .ch-sub { color: var(--accent); font-weight: 600; }
.ch-kbd {
  min-width: 34px;
  height: 27px;
  padding: 0 8px;
  border-radius: 8px;
  background: var(--card-surface);
  border: 1px solid rgba(148, 163, 184, 0.22);
  color: var(--ink-3);
  font-size: 12px;
  font-weight: 600;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  transition: background-color 200ms ease, color 200ms ease, border-color 200ms ease, box-shadow 200ms ease;
}
.ch-row.active .ch-kbd {
  border-color: color-mix(in srgb, var(--accent) 38%, transparent);
  background: color-mix(in srgb, var(--accent) 10%, #ffffff);
  color: var(--accent);
}
.ch-row.copied .ch-kbd {
  border-color: color-mix(in srgb, var(--accent) 62%, transparent);
  background: color-mix(in srgb, var(--accent) 14%, #ffffff);
  color: var(--accent);
  box-shadow: 0 0 12px color-mix(in srgb, var(--accent) 28%, transparent);
}
[data-theme="dark"] .ch-row.active .ch-kbd,
[data-theme="dark"] .ch-row.copied .ch-kbd {
  background: color-mix(in srgb, var(--accent) 22%, #0f172a);
  color: #dbeafe;
}
`,
    js: `
const scene = document.getElementById('chScene');
const cv = document.getElementById('chCv');
const ctx = cv.getContext('2d');
const listEl = document.getElementById('chList');
const hi = document.getElementById('chHi');
const rows = Array.from(document.querySelectorAll('.ch-row'));

let W = 640, H = 400, DPR = 1;
function resize() {
  const r = scene.getBoundingClientRect();
  W = Math.max(1, r.width || 640);
  H = Math.max(1, r.height || 400);
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = Math.round(W * DPR);
  cv.height = Math.round(H * DPR);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
resize();
if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize).observe(scene);
window.addEventListener('resize', resize);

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
const ROW_H = 54;
const yS = new FORMA.Spring(0, { stiffness: 300, damping: 24 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  yS.stiffness = Number(params.stiffness) || 300;
});

const idle = FORMA.createIdleController(stage, 2600);
let activeIdx = 0;
let copiedIdx = -1;
let copiedTimer = 0;
let clock = 0.0;

function setFocus(i, triggerCopy) {
  activeIdx = ((i % rows.length) + rows.length) % rows.length;
  yS.set(activeIdx * ROW_H);
  if (triggerCopy) {
    copiedIdx = activeIdx;
    copiedTimer = 1.25;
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
    r.querySelector('.ch-kbd').textContent = r.dataset.kbd;
  });
}
syncRows();

rows.forEach((r, i) => {
  r.addEventListener('pointerenter', () => { idle.markInput(); setFocus(i, false); });
  r.addEventListener('click', () => { idle.markInput(); clock = 0; setFocus(i, true); });
});

FORMA.createLoop(({ dt }) => {
  const pace = Number(params.cyclePace) || 1.0;
  const dark = FORMA.theme === 'dark';
  const ac = hexRgb(params.accent, [37, 99, 235]);
  clock += dt * pace;

  if (copiedTimer > 0) {
    copiedTimer = Math.max(0, copiedTimer - dt);
    if (copiedTimer === 0) { copiedIdx = -1; syncRows(); }
  }

  if (idle.idle) {
    // 0..0.85s row 0 -> 0.85..2.1s row 1 (Copied to clipboard) -> 2.1..3.5s row 1 steady -> 3.5..4.9s row 2
    const cyc = clock % 4.9;
    if (cyc < 0.85) {
      if (activeIdx !== 0 || copiedIdx !== -1) { copiedIdx = -1; copiedTimer = 0; setFocus(0, false); }
    } else if (cyc < 2.2) {
      if (activeIdx !== 1 || copiedIdx !== 1) setFocus(1, true);
    } else if (cyc < 3.6) {
      if (activeIdx !== 1) { copiedIdx = -1; copiedTimer = 0; setFocus(1, false); }
    } else {
      if (activeIdx !== 2) { copiedIdx = -1; copiedTimer = 0; setFocus(2, false); }
    }
  }

  const y = yS.step(dt);
  hi.style.transform = 'translate3d(0,' + y.toFixed(2) + 'px,0)';

  const sr = scene.getBoundingClientRect();
  const lr = listEl.getBoundingClientRect();
  const gx = (lr.left - sr.left) + lr.width * 0.5;
  const gy = (lr.top - sr.top) + y + ROW_H * 0.5;
  ctx.clearRect(0, 0, W, H);
  ctx.save();
  ctx.translate(gx, gy);
  ctx.scale(1.42, 0.72);
  const g = ctx.createRadialGradient(0, 0, 14, 0, 0, 165);
  g.addColorStop(0, rgba([56, 189, 248], dark ? 0.18 : 0.10));
  g.addColorStop(0.55, rgba(ac, dark ? 0.08 : 0.04));
  g.addColorStop(1, rgba(ac, 0));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, 165, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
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
  <canvas class="ca-cv" id="caCv"></canvas>
  <div class="ca-board" id="caBoard">
    <svg class="ca-arc-svg" viewBox="0 0 510 290" width="510" height="290" aria-hidden="true">
      <path id="caPath" d="M 244 162 Q 282 64 374 38" fill="none" class="ca-arc-path" />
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
        <button class="ca-copy-btn" id="caCopyBtn" type="button">Copy</button>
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
[data-theme="light"] body { background: #f8f9fb; }
[data-theme="dark"] body { background: #050608; }
.ca-stage {
  position: relative;
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
}
.ca-cv {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.ca-board {
  position: relative;
  z-index: 2;
  cursor: pointer;
  width: 452px;
  max-width: 94vw;
  height: 258px;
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
  stroke: color-mix(in srgb, var(--accent) 46%, rgba(148, 163, 184, 0.36));
  stroke-width: 1.5;
  stroke-dasharray: 4 5;
  stroke-linecap: round;
}
.ca-dock-wrap {
  position: absolute;
  top: 8px;
  right: 8px;
  z-index: 4;
  display: grid;
  place-items: center;
}
.ca-ripple {
  position: absolute;
  inset: -8px;
  border-radius: 999px;
  border: 2px solid var(--accent);
  opacity: 0;
  pointer-events: none;
}
.ca-capsule {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 9px;
  height: 46px;
  padding: 0 12px 0 16px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid color-mix(in srgb, var(--accent) 32%, rgba(148, 163, 184, 0.28));
  box-shadow:
    0 12px 30px color-mix(in srgb, var(--accent) 16%, rgba(15, 23, 42, 0.08)),
    0 2px 6px rgba(15, 23, 42, 0.04);
  will-change: transform;
}
[data-theme="dark"] .ca-capsule {
  background: rgba(16, 20, 30, 0.94);
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.55);
}
.ca-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 9px var(--accent);
}
.ca-cap-name {
  font-size: 14px;
  font-weight: 650;
  color: var(--ink);
}
.ca-count {
  font-size: 12.5px;
  font-weight: 700;
  padding: 3px 9px;
  border-radius: 999px;
  background: var(--card-surface);
  color: var(--ink-2);
  font-variant-numeric: tabular-nums;
}
.ca-code-card {
  position: absolute;
  left: 6px;
  bottom: 10px;
  width: 356px;
  max-width: 84vw;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid rgba(148, 163, 184, 0.24);
  box-shadow:
    0 20px 46px rgba(15, 23, 42, 0.075),
    0 3px 8px rgba(15, 23, 42, 0.03);
  overflow: hidden;
  z-index: 3;
}
[data-theme="dark"] .ca-code-card {
  background: rgba(16, 20, 30, 0.94);
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 20px 46px rgba(0, 0, 0, 0.52);
}
.ca-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 11px 15px;
  border-bottom: 1px solid var(--line);
}
.ca-head-left { display: flex; align-items: center; gap: 10px; }
.ca-dots { display: flex; gap: 5px; }
.ca-dots i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: rgba(148, 163, 184, 0.42);
  display: block;
}
.ca-dots i:first-child { background: color-mix(in srgb, var(--accent) 68%, #93c5fd); }
.ca-file { font-size: 12.5px; color: var(--ink-3); }
.ca-copy-btn {
  border: 1px solid rgba(148, 163, 184, 0.30);
  background: var(--card-surface);
  color: var(--ink-2);
  font-size: 12.5px;
  font-weight: 650;
  padding: 4.5px 12px;
  border-radius: 999px;
  cursor: pointer;
  transition: background-color 200ms ease, border-color 200ms ease, color 200ms ease;
}
.ca-copy-btn.copied {
  border-color: color-mix(in srgb, var(--accent) 38%, transparent);
  background: color-mix(in srgb, var(--accent) 11%, transparent);
  color: var(--accent);
}
.ca-lines {
  padding: 13px 16px 16px;
  font-size: 12.5px;
  line-height: 1.75;
  color: var(--ink);
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.ca-lines div { white-space: pre; }
.ca-lines .ln { color: var(--ink-3); opacity: 0.58; margin-right: 11px; }
.ca-lines .kw { color: var(--accent); font-weight: 600; }
.ca-lines .ty { color: #0284c7; }
.ca-lines .fn { color: #3b82f6; }
.ca-lines .nm { color: #0ea5e9; }
.ca-ghost {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 6;
  width: 114px;
  padding: 10px 12px;
  border-radius: 12px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.96), color-mix(in srgb, var(--accent) 14%, #ffffff));
  border: 1.2px solid color-mix(in srgb, var(--accent) 56%, transparent);
  box-shadow:
    0 12px 28px color-mix(in srgb, var(--accent) 30%, transparent),
    inset 0 1px 0 rgba(255, 255, 255, 0.95);
  display: flex;
  flex-direction: column;
  gap: 5px;
  pointer-events: none;
  opacity: 0;
  will-change: transform, opacity;
}
[data-theme="dark"] .ca-ghost {
  background: color-mix(in srgb, var(--accent) 28%, #0f172a);
}
.ca-g-line {
  display: block;
  height: 3.5px;
  border-radius: 99px;
  background: color-mix(in srgb, var(--accent) 72%, #60a5fa);
}
.ca-g-line.w1 { width: 88%; }
.ca-g-line.w2 { width: 64%; }
.ca-g-line.w3 { width: 76%; }
`,
    js: `
const caStage = document.getElementById('caStage');
const cv = document.getElementById('caCv');
const ctx = cv.getContext('2d');
const board = document.getElementById('caBoard');
const cap = document.getElementById('caCap');
const countEl = document.getElementById('caCount');
const ripple = document.getElementById('caRipple');
const ghost = document.getElementById('caGhost');
const copyBtn = document.getElementById('caCopyBtn');
const arcPath = document.getElementById('caPath');

let W = 640, H = 400, DPR = 1;
function resize() {
  const r = caStage.getBoundingClientRect();
  W = Math.max(1, r.width || 640);
  H = Math.max(1, r.height || 400);
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = Math.round(W * DPR);
  cv.height = Math.round(H * DPR);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
resize();
if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize).observe(caStage);
window.addEventListener('resize', resize);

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
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

const capScaleS = new FORMA.Spring(1, { stiffness: 320, damping: 14 });
let stored = 3;
let clock = 0.0;
let absorbed = false;
let ripT = 1;

// Quadratic Bezier control points matching SVG path M 244 162 Q 282 64 374 38
function bezier(t) {
  const u = 1 - t;
  const x = u * u * 244 + 2 * u * t * 282 + t * t * 374;
  const y = u * u * 162 + 2 * u * t * 64 + t * t * 38;
  return [x, y];
}

function triggerFlight() {
  clock = 1.16;
  absorbed = false;
}

copyBtn.addEventListener('click', (e) => { e.stopPropagation(); triggerFlight(); });
caStage.addEventListener('click', triggerFlight);
board.addEventListener('pointerenter', () => {
  if (clock < 1.14) clock = 1.16;
});

FORMA.createLoop(({ dt }) => {
  const spd = Number(params.flightSpeed) || 1.0;
  const bounce = Number(params.absorbBounce) || 1.1;
  const dark = FORMA.theme === 'dark';
  const ac = hexRgb(params.accent, [37, 99, 235]);
  const sky = [56, 189, 248];

  clock += dt * spd;
  if (clock > 5.0) {
    clock = 0;
    absorbed = false;
  }

  // 0..1.15s clean resting Copy state -> 1.15..2.85s Copied ✓ + ghost flies along Bezier arc -> 2.85..5.0s absorbed
  const inCycle = clock >= 1.15;
  copyBtn.classList.toggle('copied', inCycle);
  copyBtn.textContent = inCycle ? 'Copied ✓' : 'Copy';

  const f = inCycle ? FORMA.clamp((clock - 1.15) / 1.70, 0, 1) : 0;
  const ease = f * f * (3 - 2 * f);
  const [gx, gy] = bezier(ease);
  const scaleW = board.getBoundingClientRect().width / 510;
  const scaleH = board.getBoundingClientRect().height / 290;
  const sc = 1.0 - ease * 0.65;
  const rot = Math.sin(ease * Math.PI) * -14;
  const op = !inCycle ? 0 : (f < 0.08 ? f / 0.08 : (f < 0.86 ? 1 : FORMA.clamp(1 - (f - 0.86) / 0.14, 0, 1)));

  ghost.style.transform = 'translate3d(' + (gx * scaleW - 57).toFixed(1) + 'px,' + (gy * scaleH - 22).toFixed(1) + 'px,0) scale(' + sc.toFixed(3) + ') rotate(' + rot.toFixed(1) + 'deg)';
  ghost.style.opacity = String(op.toFixed(2));
  arcPath.style.opacity = !inCycle ? '0.18' : String((0.35 + (1 - f) * 0.58).toFixed(2));

  if (inCycle && f >= 0.96 && !absorbed) {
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
    ripple.style.transform = 'scale(' + (1 + ripT * 0.44).toFixed(3) + ')';
    ripple.style.opacity = String(((1 - ripT) * 0.72).toFixed(2));
  } else {
    ripple.style.opacity = '0';
  }

  // Subtle architectural studio grid backdrop + blue wake glow tracking flying snippet
  ctx.clearRect(0, 0, W, H);
  ctx.strokeStyle = dark ? 'rgba(148, 163, 184, 0.045)' : 'rgba(148, 163, 184, 0.08)';
  ctx.lineWidth = 1;
  const step = 24;
  ctx.beginPath();
  for (let x = step; x < W; x += step) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
  for (let y = step; y < H; y += step) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
  ctx.stroke();

  if (op > 0.02) {
    const sr = caStage.getBoundingClientRect();
    const br = board.getBoundingClientRect();
    const sx = (br.left - sr.left) + gx * (br.width / 510);
    const sy = (br.top - sr.top) + gy * (br.height / 290);
    const wg = ctx.createRadialGradient(sx, sy, 6, sx, sy, 124);
    wg.addColorStop(0, rgba(sky, (dark ? 0.34 : 0.24) * op));
    wg.addColorStop(0.55, rgba(ac, (dark ? 0.14 : 0.08) * op));
    wg.addColorStop(1, rgba(ac, 0));
    ctx.fillStyle = wg;
    ctx.beginPath();
    ctx.arc(sx, sy, 124, 0, Math.PI * 2);
    ctx.fill();
  }
});
`,
  },
];
