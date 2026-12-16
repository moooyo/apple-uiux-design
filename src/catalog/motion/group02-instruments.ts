import type { ComponentItem } from '../../engine/types';

export const MOTION_GROUP_02: ComponentItem[] = [
  // 26. Precision Damped Dial
  {
    slug: 'motion-damped-dial',
    section: 'motion',
    group: 'instruments',
    titleZh: '精密阻尼旋钮',
    titleEn: 'Precision Damped Dial',
    summaryZh: '暗黑硬件径向刻度阻尼旋钮，配备电光蓝至冰白渐变弧线、指针高斯波峰动态刻度、旋转发光游标与连续极角阻尼惯性。',
    summaryEn: 'Dark hardware radial tick dial with electric-blue-to-ice-white arc, dynamic Gaussian tick-length crest, luminous pip, and polar atan2 damped inertia.',
    tags: ['暗黑质感', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '辉光弧色', labelEn: 'Arc Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'damping', labelZh: '旋转阻尼', labelEn: 'Damping', type: 'range', defaultValue: 20, min: 10, max: 38, step: 1 },
      { key: 'sensitivity', labelZh: '拖拽灵敏度', labelEn: 'Sensitivity', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1 },
    ],
    designNotes: {
      intentZh: '模拟专业音频与光学仪器的金属阻尼旋钮，指针掠过处径向刻度呈高斯波峰隆起并泛起电光蓝至冰白辉光。',
      intentEn: 'Emulates machined audio and optical rotary hardware with Gaussian radial tick-cresting and weighted viscous polar spring damping.',
      useCasesZh: ['专业音频插件旋钮', '参数微调控制台', '智能硬件面板'],
      useCasesEn: ['Pro audio plugin knobs', 'Parameter control decks', 'Smart hardware panels'],
      engineeringZh: ['在 HiDPI 2D Canvas 中以连续 atan2 极角解卷驱动阻尼弹簧，实时渲染高斯长度调制刻度、渐变辉光弧线与机加工金属旋盖。'],
      engineeringEn: ['Uses continuous atan2 polar angle unwrapping into a viscous Spring on HiDPI 2D Canvas to drive Gaussian tick lengths, multi-stop electric arc, and machined cap lighting.'],
    },
    html: `
<div class="dial-shell" id="dialShell">
  <canvas class="dial-canvas" id="dialCanvas"></canvas>
</div>`,
    css: `
[data-theme="dark"] body { background: #040507; }
.dial-shell {
  position: relative;
  width: 360px;
  height: 360px;
  max-width: 92vw;
  max-height: 92vh;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: grab;
  touch-action: none;
  user-select: none;
}
.dial-shell:active { cursor: grabbing; }
.dial-canvas {
  width: 100%;
  height: 100%;
  display: block;
}
`,
    js: `
const shell = document.getElementById('dialShell');
const canvas = document.getElementById('dialCanvas');
const ctx = canvas.getContext('2d');
const idle = FORMA.createIdleController(shell, 2200);

const SIZE = 360;
const DPR = Math.min(window.devicePixelRatio || 1, 2);
canvas.width = SIZE * DPR;
canvas.height = SIZE * DPR;
ctx.scale(DPR, DPR);

function hexToRgb(hex) {
  const h = (hex || '#38bdf8').replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

const START_DEG = 135;
const SWEEP_DEG = 270;
const START_RAD = (START_DEG * Math.PI) / 180;
const SWEEP_RAD = (SWEEP_DEG * Math.PI) / 180;
const TOTAL_TICKS = 72;

const valSpring = new FORMA.Spring(0.24, { stiffness: 135, damping: 20, mass: 1.15 });
const hoverSpring = new FORMA.Spring(0, { stiffness: 220, damping: 24 });

function syncParams() {
  valSpring.damping = Number(FORMA.params.damping) || 20;
}
syncParams();
FORMA.onUpdate(syncParams);

let dragging = false;
let prevPolar = 0;
let unwrappedTarget = 0.24;

function pointerPolarAngle(e) {
  const rect = shell.getBoundingClientRect();
  const cx = rect.left + rect.width * 0.5;
  const cy = rect.top + rect.height * 0.5;
  return Math.atan2(e.clientY - cy, e.clientX - cx);
}

shell.addEventListener('pointerenter', () => {
  hoverSpring.set(1);
});
shell.addEventListener('pointerleave', () => {
  hoverSpring.set(0);
});
shell.addEventListener('pointerdown', (e) => {
  dragging = true;
  prevPolar = pointerPolarAngle(e);
  unwrappedTarget = valSpring.target;
  shell.setPointerCapture(e.pointerId);
  idle.markInput();
});
shell.addEventListener('pointermove', (e) => {
  if (!dragging) {
    hoverSpring.set(1);
    return;
  }
  const sens = Number(FORMA.params.sensitivity) || 1.0;
  const curPolar = pointerPolarAngle(e);
  let delta = curPolar - prevPolar;
  // Unwrap polar discontinuity across +-PI
  if (delta > Math.PI) delta -= Math.PI * 2;
  if (delta < -Math.PI) delta += Math.PI * 2;
  prevPolar = curPolar;
  unwrappedTarget = FORMA.clamp(unwrappedTarget + (delta / SWEEP_RAD) * sens, 0, 1);
  valSpring.set(unwrappedTarget);
  idle.markInput();
});
shell.addEventListener('pointerup', () => { dragging = false; });
shell.addEventListener('pointercancel', () => { dragging = false; });
shell.addEventListener('wheel', (e) => {
  e.preventDefault();
  unwrappedTarget = FORMA.clamp(valSpring.target - e.deltaY * 0.0009, 0, 1);
  valSpring.set(unwrappedTarget);
  idle.markInput();
}, { passive: false });

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle) {
    const wave = 0.50 + 0.34 * Math.sin(elapsed * 1.18 - 1.55);
    valSpring.set(FORMA.clamp(wave, 0.08, 0.94));
  }

  const v = FORMA.clamp(valSpring.step(dt), 0, 1);
  const hov = FORMA.clamp(hoverSpring.step(dt), 0, 1);
  const isLight = FORMA.theme === 'light';
  const rgb = hexToRgb(FORMA.params.accent || '#38bdf8');
  const cx = SIZE * 0.5;
  const cy = SIZE * 0.5;

  ctx.clearRect(0, 0, SIZE, SIZE);

  const ptrAngle = START_RAD + v * SWEEP_RAD;
  const capR = 86;
  const arcR = 99;
  const tickInnerR = 110;

  // Ambient sapphire radial glow behind dial + biased toward pointer
  const px = cx + Math.cos(ptrAngle) * arcR;
  const py = cy + Math.sin(ptrAngle) * arcR;

  const amb = ctx.createRadialGradient(cx, cy, 38, cx, cy, 165);
  amb.addColorStop(0, 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',' + ((isLight ? 0.12 : 0.18) + v * 0.1 + hov * 0.05).toFixed(3) + ')');
  amb.addColorStop(0.55, 'rgba(30, 82, 220,' + (isLight ? 0.04 : 0.08).toFixed(3) + ')');
  amb.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = amb;
  ctx.beginPath();
  ctx.arc(cx, cy, 165, 0, Math.PI * 2);
  ctx.fill();

  const ptrHalo = ctx.createRadialGradient(px, py, 2, px, py, 52);
  ptrHalo.addColorStop(0, 'rgba(186, 238, 255,' + (0.22 + hov * 0.1).toFixed(3) + ')');
  ptrHalo.addColorStop(0.35, 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',0.16)');
  ptrHalo.addColorStop(1, 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',0)');
  ctx.fillStyle = ptrHalo;
  ctx.beginPath();
  ctx.arc(px, py, 52, 0, Math.PI * 2);
  ctx.fill();

  // Dynamic Gaussian radial ticks
  for (let i = 0; i <= TOTAL_TICKS; i++) {
    const frac = i / TOTAL_TICKS;
    const rad = START_RAD + frac * SWEEP_RAD;
    const isMajor = i % 6 === 0;
    const dist = Math.abs(frac - v);
    // Gaussian crest near the active pointer
    const crest = Math.exp(-(dist * dist) / (2 * 0.062 * 0.062));
    const baseLen = isMajor ? 14 : 8;
    const tickLen = baseLen + crest * (isMajor ? 15 : 13) + hov * crest * 2.5;

    const r1 = tickInnerR;
    const r2 = tickInnerR + tickLen;
    const x1 = cx + Math.cos(rad) * r1;
    const y1 = cy + Math.sin(rad) * r1;
    const x2 = cx + Math.cos(rad) * r2;
    const y2 = cy + Math.sin(rad) * r2;

    const active = frac <= v + 0.006;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineCap = 'round';
    ctx.lineWidth = (isMajor ? 1.75 : 1.15) + crest * 0.85;

    if (active) {
      // Deep electric-blue at start -> vivid cyan -> ice-white near pointer
      const t = v > 0.01 ? FORMA.clamp(frac / v, 0, 1) : 1;
      const cr = Math.round(FORMA.lerp(28, 224, t * t * 0.72 + crest * 0.28));
      const cg = Math.round(FORMA.lerp(96, 246, t * 0.75 + crest * 0.25));
      const cb = 255;
      const al = 0.42 + t * 0.42 + crest * 0.16;
      ctx.strokeStyle = 'rgba(' + cr + ',' + cg + ',' + cb + ',' + Math.min(1, al).toFixed(3) + ')';
    } else {
      const crestBoost = crest * 0.52;
      if (isLight) {
        ctx.strokeStyle = 'rgba(15, 23, 42,' + (isMajor ? 0.22 + crestBoost : 0.10 + crestBoost * 0.6).toFixed(3) + ')';
      } else {
        const cr = Math.round(FORMA.lerp(180, rgb.r, crest));
        const cg = Math.round(FORMA.lerp(195, rgb.g, crest));
        const cb = Math.round(FORMA.lerp(220, 255, crest));
        ctx.strokeStyle = 'rgba(' + cr + ',' + cg + ',' + cb + ',' + ((isMajor ? 0.22 : 0.10) + crestBoost).toFixed(3) + ')';
      }
    }
    ctx.stroke();
  }

  // Base arc track
  ctx.beginPath();
  ctx.arc(cx, cy, arcR, START_RAD, START_RAD + SWEEP_RAD);
  ctx.strokeStyle = isLight ? 'rgba(15,23,42,0.09)' : 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  ctx.stroke();

  // Active glowing gradient arc (deep electric blue -> cyan -> ice white)
  if (v > 0.005) {
    const segs = Math.max(12, Math.round(v * 64));
    ctx.save();
    ctx.lineCap = 'round';
    // Soft bloom pass
    ctx.shadowColor = 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',0.78)';
    ctx.shadowBlur = 14;
    for (let s = 0; s < segs; s++) {
      const f0 = (s / segs) * v;
      const f1 = ((s + 1) / segs) * v;
      const t = (s + 0.5) / segs;
      const cr = Math.round(FORMA.lerp(29, 224, t * t));
      const cg = Math.round(FORMA.lerp(78, 248, t));
      const cb = 255;
      ctx.beginPath();
      ctx.arc(cx, cy, arcR, START_RAD + f0 * SWEEP_RAD, START_RAD + f1 * SWEEP_RAD);
      ctx.strokeStyle = 'rgb(' + cr + ',' + cg + ',' + cb + ')';
      ctx.lineWidth = 3.5 + t * 0.8;
      ctx.stroke();
    }
    ctx.restore();
  }

  // Machined rotary cap with drop shadow
  ctx.save();
  ctx.shadowColor = isLight ? 'rgba(15,23,42,0.16)' : 'rgba(0,0,0,0.82)';
  ctx.shadowBlur = 32;
  ctx.shadowOffsetY = 14;
  const capGrad = ctx.createRadialGradient(cx - 24, cy - 32, 6, cx, cy, capR);
  if (isLight) {
    capGrad.addColorStop(0, '#ffffff');
    capGrad.addColorStop(0.65, '#eef2f7');
    capGrad.addColorStop(1, '#dce3ee');
  } else {
    capGrad.addColorStop(0, '#202634');
    capGrad.addColorStop(0.58, '#10141c');
    capGrad.addColorStop(1, '#080a0f');
  }
  ctx.fillStyle = capGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, capR, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Outer machined specular bevel on cap
  const rimGrad = ctx.createLinearGradient(cx, cy - capR, cx, cy + capR);
  if (isLight) {
    rimGrad.addColorStop(0, 'rgba(255,255,255,0.95)');
    rimGrad.addColorStop(1, 'rgba(15,23,42,0.14)');
  } else {
    rimGrad.addColorStop(0, 'rgba(255,255,255,0.22)');
    rimGrad.addColorStop(0.5, 'rgba(255,255,255,0.06)');
    rimGrad.addColorStop(1, 'rgba(0,0,0,0.65)');
  }
  ctx.strokeStyle = rimGrad;
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.arc(cx, cy, capR - 0.6, 0, Math.PI * 2);
  ctx.stroke();

  // Subtle recessed inner hairline ring
  ctx.strokeStyle = isLight ? 'rgba(15,23,42,0.06)' : 'rgba(255,255,255,0.05)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(cx, cy, capR - 11, 0, Math.PI * 2);
  ctx.stroke();

  // Rotating luminous bezel pip on cap edge
  const pipR = capR - 13;
  const pipX = cx + Math.cos(ptrAngle) * pipR;
  const pipY = cy + Math.sin(ptrAngle) * pipR;
  const pipGlow = ctx.createRadialGradient(pipX, pipY, 1, pipX, pipY, 20);
  pipGlow.addColorStop(0, 'rgba(255,255,255,0.95)');
  pipGlow.addColorStop(0.28, 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',0.85)');
  pipGlow.addColorStop(1, 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',0)');
  ctx.fillStyle = pipGlow;
  ctx.beginPath();
  ctx.arc(pipX, pipY, 20, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#f0fbff';
  ctx.beginPath();
  ctx.arc(pipX, pipY, 4.1, 0, Math.PI * 2);
  ctx.fill();

  // Center tabular percentage readout
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = isLight ? '#0f172a' : '#f5f8fc';
  ctx.font = '600 34px "SF Pro Display", -apple-system, Inter, sans-serif';
  ctx.fillText(Math.round(v * 100) + '%', cx, cy - 5);

  ctx.fillStyle = isLight ? 'rgba(15,23,42,0.42)' : 'rgba(255,255,255,0.34)';
  ctx.font = '500 9.5px "JetBrains Mono", "SF Mono", monospace';
  ctx.fillText('D A M P I N G', cx, cy + 22);
});
`,
  },

  // 27. Magnetic Vernier Scrubber
  {
    slug: 'motion-vernier-scrubber',
    section: 'motion',
    group: 'instruments',
    titleZh: '磁力游标精密刻度尺',
    titleEn: 'Magnetic Vernier Scrubber',
    summaryZh: '暗黑悬浮游标焦距标尺，中央光学准星附带蓝宝石光晕与高斯波峰刻度，靠近整刻度自动触发磁吸顿挫。',
    summaryEn: 'Dark floating optical vernier focal-length ruler on HiDPI Canvas with Gaussian tick crest, sapphire reticle bloom, and magnetic detents.',
    tags: ['暗黑质感', '微交互', '设计工具'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '准星强调色', labelEn: 'Reticle Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'snapStrength', labelZh: '磁吸强度', labelEn: 'Snap Strength', type: 'range', defaultValue: 0.72, min: 0.1, max: 0.95, step: 0.05 },
    ],
    designNotes: {
      intentZh: '去除冗余外框，让悬浮光学准星、蓝宝石径向辉光与渐隐游标刻度直接融于暗黑舞台。',
      intentEn: 'Frameless floating vernier optics with soft radial reticle bloom and edge-faded hairline graduations.',
      useCasesZh: ['相机曝光/焦距滑尺', '音频时间轴微调', '设计软件字号标尺'],
      useCasesEn: ['Camera focal/EV scrubbers', 'Timeline fine-tuning', 'Typography scale rulers'],
      engineeringZh: ['在 HiDPI 2D Canvas 中按高斯距离函数实时调制每根刻度高度、宽度与蓝白渐变辉光，结合 FORMA.magneticSnap 实现磁吸顿挫。'],
      engineeringEn: ['Modulates tick height, thickness, and cyan-to-ice-white luminance via Gaussian distance on HiDPI 2D Canvas with magnetic detents.'],
    },
    html: `
<div class="vn-stage" id="vnStage">
  <canvas class="vn-canvas" id="vnCanvas"></canvas>
</div>`,
    css: `
[data-theme="dark"] body { background: #060709; }
.vn-stage {
  position: relative;
  width: 580px;
  height: 280px;
  max-width: 96vw;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: ew-resize;
  touch-action: none;
  user-select: none;
}
.vn-canvas {
  width: 100%;
  height: 100%;
  display: block;
}
`,
    js: `
const vnStage = document.getElementById('vnStage');
const canvas = document.getElementById('vnCanvas');
const ctx = canvas.getContext('2d');
const idle = FORMA.createIdleController(vnStage, 2300);

const W = 580;
const H = 280;
const DPR = Math.min(window.devicePixelRatio || 1, 2);
canvas.width = W * DPR;
canvas.height = H * DPR;
ctx.scale(DPR, DPR);

function hexToRgb(hex) {
  const h = (hex || '#38bdf8').replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

const MIN_MM = 0;
const MAX_MM = 100;
const STEP_PX = 10.5;
const stops = [];
for (let i = MIN_MM; i <= MAX_MM; i += 5) stops.push(i);

const pos = new FORMA.Spring(25.2, { stiffness: 190, damping: 24 });
const hoverS = new FORMA.Spring(0, { stiffness: 220, damping: 24 });
let dragging = false;
let sx = 0;
let sv = 25.2;

vnStage.addEventListener('pointerenter', () => hoverS.set(1));
vnStage.addEventListener('pointerleave', () => hoverS.set(0));
vnStage.addEventListener('pointerdown', (e) => {
  dragging = true;
  sx = e.clientX;
  sv = pos.target;
  vnStage.setPointerCapture(e.pointerId);
  idle.markInput();
});
vnStage.addEventListener('pointermove', (e) => {
  if (!dragging) {
    hoverS.set(1);
    return;
  }
  const raw = FORMA.clamp(sv - (e.clientX - sx) / STEP_PX, MIN_MM, MAX_MM);
  const strength = Number(FORMA.params.snapStrength) || 0.72;
  pos.set(FORMA.magneticSnap(raw, stops, 0.85, strength));
  idle.markInput();
});
vnStage.addEventListener('pointerup', () => { dragging = false; });
vnStage.addEventListener('pointercancel', () => { dragging = false; });
vnStage.addEventListener('wheel', (e) => {
  e.preventDefault();
  const raw = FORMA.clamp(pos.target + e.deltaY * 0.025, MIN_MM, MAX_MM);
  const strength = Number(FORMA.params.snapStrength) || 0.72;
  pos.set(FORMA.magneticSnap(raw, stops, 0.85, strength));
  idle.markInput();
}, { passive: false });

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle) {
    const raw = 50 + 34 * Math.sin(elapsed * 1.05 - 0.92);
    const strength = Number(FORMA.params.snapStrength) || 0.72;
    pos.set(FORMA.magneticSnap(raw, stops, 0.8, strength));
  }

  const v = FORMA.clamp(pos.step(dt), MIN_MM, MAX_MM);
  const hov = FORMA.clamp(hoverS.step(dt), 0, 1);
  const rgb = hexToRgb(FORMA.params.accent || '#38bdf8');
  const isLight = FORMA.theme === 'light';

  ctx.clearRect(0, 0, W, H);

  const cx = W * 0.5;
  const rulerY = 186;

  // Large readout + label
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = isLight ? '#0f172a' : '#f8fafc';
  ctx.font = '600 38px "SF Pro Display", -apple-system, Inter, sans-serif';
  ctx.fillText(v.toFixed(1) + ' mm', cx, 84);

  ctx.fillStyle = isLight ? 'rgba(15,23,42,0.42)' : 'rgba(255,255,255,0.30)';
  ctx.font = '500 9.5px "JetBrains Mono", "SF Mono", monospace';
  ctx.fillText('F O C A L   L E N G T H', cx, 114);

  // Soft sapphire radial ambient glow centered on reticle
  const bloom = ctx.createRadialGradient(cx, rulerY, 6, cx, rulerY, 108);
  bloom.addColorStop(0, 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',' + ((isLight ? 0.24 : 0.36) + hov * 0.1).toFixed(3) + ')');
  bloom.addColorStop(0.42, 'rgba(30, 100, 240,' + (isLight ? 0.08 : 0.14).toFixed(3) + ')');
  bloom.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = bloom;
  ctx.beginPath();
  ctx.arc(cx, rulerY, 108, 0, Math.PI * 2);
  ctx.fill();

  // Horizontal subtle baseline
  const baseGrad = ctx.createLinearGradient(40, 0, W - 40, 0);
  baseGrad.addColorStop(0, 'rgba(255,255,255,0)');
  baseGrad.addColorStop(0.5, isLight ? 'rgba(15,23,42,0.08)' : 'rgba(255,255,255,0.06)');
  baseGrad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.strokeStyle = baseGrad;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(40, rulerY);
  ctx.lineTo(W - 40, rulerY);
  ctx.stroke();

  // Precision ticks with Gaussian bell-curve height & cyan-white bloom
  const halfSpan = 250;
  for (let i = MIN_MM; i <= MAX_MM; i++) {
    const dx = (i - v) * STEP_PX;
    if (Math.abs(dx) > halfSpan) continue;

    const x = cx + dx;
    const edgeFade = Math.max(0, 1 - Math.pow(Math.abs(dx) / halfSpan, 1.8));
    const isMaj = i % 5 === 0;
    const dist = Math.abs(i - v);
    const crest = Math.exp(-(dist * dist) / (2 * 3.2 * 3.2));

    const halfH = (isMaj ? 15 : 8.5) + crest * (isMaj ? 21 : 17) + hov * crest * 3;
    ctx.beginPath();
    ctx.moveTo(x, rulerY - halfH);
    ctx.lineTo(x, rulerY + halfH);
    ctx.lineCap = 'round';
    ctx.lineWidth = (isMaj ? 1.8 : 1.15) + crest * 0.55;

    if (crest > 0.08) {
      const cr = Math.round(FORMA.lerp(rgb.r, 224, crest * 0.72));
      const cg = Math.round(FORMA.lerp(rgb.g, 246, crest * 0.75));
      const cb = 255;
      const al = (0.28 + crest * 0.72) * edgeFade;
      ctx.strokeStyle = 'rgba(' + cr + ',' + cg + ',' + cb + ',' + al.toFixed(3) + ')';
    } else {
      const al = (isMaj ? 0.30 : 0.14) * edgeFade;
      ctx.strokeStyle = isLight
        ? 'rgba(15,23,42,' + al.toFixed(3) + ')'
        : 'rgba(255,255,255,' + al.toFixed(3) + ')';
    }
    ctx.stroke();
  }

  // Central optical reticle needle + glowing white-cyan top pip
  ctx.save();
  ctx.shadowColor = 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',0.95)';
  ctx.shadowBlur = 14;
  const nGrad = ctx.createLinearGradient(cx, rulerY - 40, cx, rulerY + 38);
  nGrad.addColorStop(0, '#ffffff');
  nGrad.addColorStop(0.45, 'rgb(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ')');
  nGrad.addColorStop(1, 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',0.45)');
  ctx.strokeStyle = nGrad;
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx, rulerY - 37);
  ctx.lineTo(cx, rulerY + 37);
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(cx, rulerY - 44, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
});
`,
  },

  // 28. Inertia Damped Fader
  {
    slug: 'motion-inertia-fader',
    section: 'motion',
    group: 'instruments',
    titleZh: '惯性阻尼推子',
    titleEn: 'Inertia Damped Fader',
    summaryZh: '极简陶瓷白立式阻尼推子，带双侧微刻度凹槽、发光液态蓝进度轨道与加权惯性滑行。',
    summaryEn: 'Minimalist ceramic-white vertical studio fader with flanked micro-ticks, glowing blue track fill, and weighted inertia.',
    tags: ['极简硬件', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '推轨高亮色', labelEn: 'Track Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'inertia', labelZh: '惯性质量', labelEn: 'Inertia Mass', type: 'range', defaultValue: 1.4, min: 0.6, max: 2.5, step: 0.1 },
    ],
    designNotes: {
      intentZh: '以苹果工业设计风格的洁白陶瓷推子胶囊呈现阻尼滑行与柔和蓝宝石光晕。',
      intentEn: 'Captures the weighted glide of a sculpted white ceramic fader capsule with a soft sapphire fill aura.',
      useCasesZh: ['音频混音控制台', '调光与色温通道推子', '多轨道参数控制器'],
      useCasesEn: ['Audio mixing consoles', 'Lighting/color faders', 'Multi-track controllers'],
      engineeringZh: ['推手释放时注入指针速度冲量，通过高 mass Spring 自然刹停并同步点亮邻近刻度与轨道光晕。'],
      engineeringEn: ['Injects release velocity into a mass-weighted Spring for smooth coasting with proximity tick lighting and blue track glow.'],
    },
    html: `
<div class="fader-stage" id="faderStage">
  <div class="fader-deck" id="faderDeck">
    <div class="fd-ticks fd-ticks-l" id="fdTicksL"></div>
    <div class="fd-ticks fd-ticks-r" id="fdTicksR"></div>
    <div class="fd-slot" id="fdSlot">
      <div class="fd-groove">
        <div class="fd-fill" id="fdFill"></div>
      </div>
      <div class="fd-aura" id="fdAura"></div>
      <div class="fd-cap" id="fdCap">
        <div class="fd-line"></div>
      </div>
    </div>
  </div>
</div>`,
    css: `
.fader-stage {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: ns-resize;
  touch-action: none;
  user-select: none;
}
.fader-deck {
  position: relative;
  width: 118px;
  height: 314px;
  padding: 26px 0;
  border-radius: 34px;
  background: linear-gradient(180deg, #ffffff 0%, #f1f5fb 100%);
  border: 1px solid rgba(15,23,42,0.06);
  box-shadow:
    0 26px 58px rgba(15,23,42,0.095),
    0 6px 18px rgba(15,23,42,0.05),
    inset 0 2px 1px #ffffff,
    inset 0 -3px 8px rgba(15,23,42,0.03);
  display: flex;
  align-items: center;
  justify-content: center;
}
[data-theme="dark"] .fader-deck {
  background: linear-gradient(180deg, #1b1e26 0%, #111319 100%);
  border-color: rgba(255,255,255,0.1);
  box-shadow: 0 24px 48px rgba(0,0,0,0.58), inset 0 1px 0 rgba(255,255,255,0.12);
}
.fd-ticks {
  position: absolute;
  top: 34px;
  bottom: 34px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  pointer-events: none;
}
.fd-ticks-l { left: 20px; align-items: flex-end; }
.fd-ticks-r { right: 20px; align-items: flex-start; }
.fd-tk {
  width: 7px;
  height: 1.25px;
  border-radius: 1px;
  background: rgba(15,23,42,0.12);
  transition: background-color 140ms ease;
}
.fd-tk.maj { width: 12px; background: rgba(15,23,42,0.22); }
[data-theme="dark"] .fd-tk { background: rgba(255,255,255,0.12); }
[data-theme="dark"] .fd-tk.maj { background: rgba(255,255,255,0.24); }
.fd-slot {
  position: relative;
  width: 88px;
  height: 100%;
  display: flex;
  justify-content: center;
}
.fd-groove {
  position: relative;
  width: 6.5px;
  height: 100%;
  border-radius: 99px;
  background: #e2e8f1;
  box-shadow: inset 0 1.5px 4px rgba(15,23,42,0.14);
  overflow: hidden;
}
[data-theme="dark"] .fd-groove {
  background: #07080b;
  box-shadow: inset 0 2px 5px rgba(0,0,0,0.8);
}
.fd-fill {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 50%;
  border-radius: 99px;
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 62%, #60a5fa) 0%, var(--accent) 100%);
  box-shadow: 0 0 14px color-mix(in srgb, var(--accent) 65%, transparent);
  will-change: height;
}
.fd-aura {
  position: absolute;
  top: 0;
  left: 50%;
  width: 96px;
  height: 68px;
  margin-left: -48px;
  border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 38%, transparent) 0%, transparent 72%);
  filter: blur(13px);
  pointer-events: none;
  will-change: transform;
}
.fd-cap {
  position: absolute;
  top: 0;
  left: 50%;
  width: 72px;
  height: 34px;
  margin-left: -36px;
  border-radius: 12px;
  background: linear-gradient(180deg, #ffffff 0%, #f4f7fc 62%, #e8eef7 100%);
  border: 1px solid rgba(255,255,255,0.96);
  box-shadow:
    0 10px 24px rgba(15,23,42,0.12),
    0 4px 14px color-mix(in srgb, var(--accent) 28%, transparent),
    inset 0 1.5px 0 #ffffff,
    inset 0 -1.5px 3px rgba(15,23,42,0.06);
  display: flex;
  align-items: center;
  justify-content: center;
  will-change: transform;
}
[data-theme="dark"] .fd-cap {
  background: linear-gradient(180deg, #3c414e 0%, #262a34 60%, #1d2028 100%);
  border-color: rgba(255,255,255,0.2);
  box-shadow: 0 8px 18px rgba(0,0,0,0.55), 0 0 14px color-mix(in srgb, var(--accent) 28%, transparent);
}
.fd-line {
  width: 32px;
  height: 3.6px;
  border-radius: 99px;
  background: var(--accent);
  box-shadow: 0 0 10px color-mix(in srgb, var(--accent) 78%, transparent);
}
`,
    js: `
const stageEl = document.getElementById('faderStage');
const slot = document.getElementById('fdSlot');
const cap = document.getElementById('fdCap');
const aura = document.getElementById('fdAura');
const fill = document.getElementById('fdFill');
const ticksL = document.getElementById('fdTicksL');
const ticksR = document.getElementById('fdTicksR');
const idle = FORMA.createIdleController(stageEl, 2300);

const tickPairs = [];
for (let i = 0; i <= 20; i++) {
  const isMaj = i % 5 === 0;
  const dl = document.createElement('div');
  dl.className = 'fd-tk' + (isMaj ? ' maj' : '');
  ticksL.appendChild(dl);
  const dr = document.createElement('div');
  dr.className = 'fd-tk' + (isMaj ? ' maj' : '');
  ticksR.appendChild(dr);
  tickPairs.push({ dl, dr, frac: 1 - i / 20, isMaj });
}

const fader = new FORMA.Spring(0.26, { stiffness: 145, damping: 17, mass: 1.4 });
function syncParams() {
  fader.mass = Number(FORMA.params.inertia) || 1.4;
}
syncParams();
FORMA.onUpdate(syncParams);

let dragging = false;
let lastY = 0;
let lastX = 0;
let vel = 0;

function setFromPointer(cy) {
  const rect = slot.getBoundingClientRect();
  const ratio = 1 - FORMA.clamp((cy - rect.top - 17) / (rect.height - 34), 0, 1);
  fader.set(ratio);
}

stageEl.addEventListener('pointerdown', (e) => {
  dragging = true;
  lastY = e.clientY;
  lastX = e.clientX;
  vel = 0;
  stageEl.setPointerCapture(e.pointerId);
  setFromPointer(e.clientY);
  idle.markInput();
});
stageEl.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const dy = lastY - e.clientY;
  const dx = lastX - e.clientX;
  vel = (dy + dx * 0.35) * 0.04;
  lastY = e.clientY;
  lastX = e.clientX;
  const rect = slot.getBoundingClientRect();
  if (Math.abs(dy) >= Math.abs(dx) * 0.6) {
    setFromPointer(e.clientY);
  } else {
    fader.set(FORMA.clamp(fader.target + dx / (rect.height * 0.9), 0, 1));
  }
  idle.markInput();
});
stageEl.addEventListener('pointerup', () => {
  if (dragging) {
    dragging = false;
    fader.impulse(vel * 4.5);
  }
});
stageEl.addEventListener('pointercancel', () => { dragging = false; });
stageEl.addEventListener('wheel', (e) => {
  e.preventDefault();
  fader.set(FORMA.clamp(fader.target - e.deltaY * 0.001, 0, 1));
  idle.markInput();
}, { passive: false });

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle) {
    const wave = 0.52 + 0.38 * Math.sin(elapsed * 1.48 - 1.45);
    fader.set(FORMA.clamp(wave, 0.08, 0.94));
  }
  const v = FORMA.clamp(fader.step(dt), 0, 1);
  const slotH = slot.clientHeight || 262;
  const travel = slotH - 34;
  const y = (1 - v) * travel;
  const tilt = FORMA.clamp(-fader.velocity * 0.85, -3.5, 3.5);
  cap.style.transform = 'translate3d(0,' + y.toFixed(2) + 'px,0) scaleY(' + (1 + Math.min(Math.abs(fader.velocity) * 0.015, 0.05)).toFixed(3) + ')';
  aura.style.transform = 'translate3d(0,' + (y - 17).toFixed(2) + 'px,0)';
  fill.style.height = (v * 100).toFixed(2) + '%';

  const accent = FORMA.params.accent || '#007aff';
  const isDark = FORMA.theme === 'dark';
  const dimMaj = isDark ? 'rgba(255,255,255,0.24)' : 'rgba(15,23,42,0.22)';
  const dimMin = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.12)';
  for (let i = 0; i < tickPairs.length; i++) {
    const t = tickPairs[i];
    const near = Math.abs(t.frac - v) < 0.09;
    const col = near ? accent : (t.isMaj ? dimMaj : dimMin);
    t.dl.style.background = col;
    t.dr.style.background = col;
  }
  void tilt;
});
`,
  },

  // 29. Haptic Tactile Keypad
  {
    slug: 'motion-haptic-keypad',
    section: 'motion',
    group: 'instruments',
    titleZh: '触觉微动矩阵键',
    titleEn: 'Haptic Tactile Keypad',
    summaryZh: '3×3 暗黑阳极铝机械微动按键矩阵，中心环键配八向发光点阵、悬停光晕追踪与弹簧下沉反馈。',
    summaryEn: '3x3 anodized dark aluminum tactile matrix on HiDPI Canvas with central ring key, hover illumination, and spring-damped depression.',
    tags: ['暗黑质感', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: 'LED 指示色', labelEn: 'LED Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'depth', labelZh: '按压行程', labelEn: 'Key Travel', type: 'range', defaultValue: 3.5, min: 1, max: 6, step: 0.5, unit: 'px' },
    ],
    designNotes: {
      intentZh: '以极简无字机械微动矩阵呈现工业阳极氧化倒角、内阴影下沉、悬停光感与柔和蓝宝石余辉。',
      intentEn: 'Ultra-clean glyph-only tactile matrix with machined bevel highlights, hover proximity lighting, and trailing cyan glow.',
      useCasesZh: ['安全手势与快捷矩阵', '快捷宏键盘控制', 'MIDI 打击垫界面'],
      useCasesEn: ['Security gesture/macro pads', 'Shortcut decks', 'MIDI trigger matrices'],
      engineeringZh: ['在 HiDPI 2D Canvas 中为 9 枚键帽分配独立按压与发光弹簧，实现微秒级悬停光斑与扩散余辉。'],
      engineeringEn: ['Runs dedicated depression and luminance springs per keycap on HiDPI 2D Canvas for crisp bevel lighting and trailing bloom.'],
    },
    html: `
<div class="kp-stage" id="kpUnit">
  <canvas class="kp-canvas" id="kpCanvas"></canvas>
</div>`,
    css: `
[data-theme="dark"] body { background: #040507; }
.kp-stage {
  position: relative;
  width: 320px;
  height: 320px;
  max-width: 92vw;
  max-height: 92vh;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  touch-action: none;
  user-select: none;
}
.kp-canvas {
  width: 100%;
  height: 100%;
  display: block;
}
`,
    js: `
const unit = document.getElementById('kpUnit');
const canvas = document.getElementById('kpCanvas');
const ctx = canvas.getContext('2d');
const idle = FORMA.createIdleController(unit, 2300);

const SIZE = 320;
const DPR = Math.min(window.devicePixelRatio || 1, 2);
canvas.width = SIZE * DPR;
canvas.height = SIZE * DPR;
ctx.scale(DPR, DPR);

function hexToRgb(hex) {
  const h = (hex || '#38bdf8').replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function roundRectPath(x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

const TRAY = 266;
const PAD = 14;
const GAP = 10;
const KEY_SZ = (TRAY - PAD * 2 - GAP * 2) / 3;
const TRAY_X = (SIZE - TRAY) * 0.5;
const TRAY_Y = (SIZE - TRAY) * 0.5;

const keys = Array.from({ length: 9 }, (_, i) => {
  const col = i % 3;
  const row = Math.floor(i / 3);
  return {
    idx: i,
    x: TRAY_X + PAD + col * (KEY_SZ + GAP),
    y: TRAY_Y + PAD + row * (KEY_SZ + GAP),
    press: new FORMA.Spring(0, { stiffness: 420, damping: 24 }),
    glow: new FORMA.Spring(0, { stiffness: 160, damping: 18 }),
    hover: 0,
    releaseAt: 0,
  };
});

let hoveredIdx = -1;
let clock = 0;

function hitKey(e) {
  const rect = canvas.getBoundingClientRect();
  const lx = ((e.clientX - rect.left) / rect.width) * SIZE;
  const ly = ((e.clientY - rect.top) / rect.height) * SIZE;
  for (let i = 0; i < keys.length; i++) {
    const k = keys[i];
    if (lx >= k.x - 4 && lx <= k.x + KEY_SZ + 4 && ly >= k.y - 4 && ly <= k.y + KEY_SZ + 4) {
      return i;
    }
  }
  return -1;
}

function triggerKey(idx, strength = 1) {
  const k = keys[idx];
  if (!k) return;
  k.press.set(1);
  k.glow.set(strength);
  k.releaseAt = clock + 0.22;
}

unit.addEventListener('pointermove', (e) => {
  const idx = hitKey(e);
  if (idx !== hoveredIdx) {
    hoveredIdx = idx;
    if (idx >= 0) {
      keys[idx].glow.set(Math.max(keys[idx].glow.target, 0.55));
    }
  }
  if (idx >= 0) idle.markInput();
});
unit.addEventListener('pointerleave', () => { hoveredIdx = -1; });
unit.addEventListener('pointerdown', (e) => {
  const idx = hitKey(e);
  const targetIdx = idx >= 0 ? idx : 4;
  triggerKey(targetIdx, 1.15);
  // Subtle neighbor spill
  const r0 = Math.floor(targetIdx / 3), c0 = targetIdx % 3;
  keys.forEach((nk, j) => {
    const d = Math.abs(Math.floor(j / 3) - r0) + Math.abs((j % 3) - c0);
    if (d === 1) nk.glow.impulse(1.6);
  });
  idle.markInput();
});

const pattern = [0, 1, 2, 5, 4, 3, 6, 7, 8, 4];
let stepTimer = 0.2;
let stepIdx = 0;
triggerKey(0, 1.0);

FORMA.createLoop(({ dt }) => {
  clock += dt;
  if (idle.idle) {
    stepTimer += dt;
    if (stepTimer > 0.42) {
      stepTimer = 0;
      stepIdx = (stepIdx + 1) % pattern.length;
      triggerKey(pattern[stepIdx], 1.0);
    }
  }

  const rgb = hexToRgb(FORMA.params.accent || '#38bdf8');
  const travelPx = Number(FORMA.params.depth) || 3.5;
  const isLight = FORMA.theme === 'light';

  ctx.clearRect(0, 0, SIZE, SIZE);

  // Outer machined tray
  ctx.save();
  ctx.shadowColor = isLight ? 'rgba(15,23,42,0.14)' : 'rgba(0,0,0,0.76)';
  ctx.shadowBlur = 34;
  ctx.shadowOffsetY = 14;
  const trayGrad = ctx.createLinearGradient(TRAY_X, TRAY_Y, TRAY_X, TRAY_Y + TRAY);
  if (isLight) {
    trayGrad.addColorStop(0, '#ffffff');
    trayGrad.addColorStop(1, '#e8edf5');
  } else {
    trayGrad.addColorStop(0, '#141821');
    trayGrad.addColorStop(1, '#090b10');
  }
  ctx.fillStyle = trayGrad;
  roundRectPath(TRAY_X, TRAY_Y, TRAY, TRAY, 30);
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = isLight ? 'rgba(15,23,42,0.09)' : 'rgba(255,255,255,0.09)';
  ctx.lineWidth = 1.2;
  roundRectPath(TRAY_X + 0.6, TRAY_Y + 0.6, TRAY - 1.2, TRAY - 1.2, 30);
  ctx.stroke();

  // Render 9 keys
  for (let i = 0; i < keys.length; i++) {
    const k = keys[i];
    if (k.releaseAt > 0 && clock >= k.releaseAt) {
      k.press.set(0);
      k.releaseAt = 0;
    }
    const hovTarget = hoveredIdx === i ? 1 : 0;
    k.hover += (hovTarget - k.hover) * Math.min(1, dt * 14);
    if (k.releaseAt === 0) {
      k.glow.set(k.hover * 0.62);
    }

    const pr = FORMA.clamp(k.press.step(dt), -0.1, 1.3);
    const gl = FORMA.clamp(k.glow.step(dt), 0, 1.3);
    const sc = 1 - Math.max(0, pr) * 0.042;
    const dy = Math.max(0, pr) * travelPx;
    const kx = k.x + KEY_SZ * (1 - sc) * 0.5;
    const ky = k.y + KEY_SZ * (1 - sc) * 0.5 + dy;
    const kw = KEY_SZ * sc;
    const kh = KEY_SZ * sc;
    const kcx = kx + kw * 0.5;
    const kcy = ky + kh * 0.5;

    // Key ambient glow underneath when active
    if (gl > 0.04) {
      const aura = ctx.createRadialGradient(kcx, kcy, 6, kcx, kcy, kw * 0.85);
      aura.addColorStop(0, 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',' + (gl * 0.34).toFixed(3) + ')');
      aura.addColorStop(1, 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(kcx, kcy, kw * 0.85, 0, Math.PI * 2);
      ctx.fill();
    }

    // Keycap body
    ctx.save();
    ctx.shadowColor = isLight ? 'rgba(15,23,42,0.12)' : 'rgba(0,0,0,0.62)';
    ctx.shadowBlur = Math.max(2, 10 - pr * 7);
    ctx.shadowOffsetY = Math.max(0, 4 - pr * 3.5);
    const kg = ctx.createLinearGradient(kx, ky, kx, ky + kh);
    if (isLight) {
      kg.addColorStop(0, '#ffffff');
      kg.addColorStop(1, '#e6ebf3');
    } else {
      kg.addColorStop(0, '#1f2431');
      kg.addColorStop(1, '#12151e');
    }
    ctx.fillStyle = kg;
    roundRectPath(kx, ky, kw, kh, 16);
    ctx.fill();
    ctx.restore();

    // Inner cyan sheen on lit keycap
    if (gl > 0.02) {
      const sg = ctx.createRadialGradient(kcx, kcy, 2, kcx, kcy, kw * 0.72);
      sg.addColorStop(0, 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',' + (gl * 0.32).toFixed(3) + ')');
      sg.addColorStop(1, 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',0)');
      ctx.fillStyle = sg;
      roundRectPath(kx, ky, kw, kh, 16);
      ctx.fill();
    }

    // Keycap border + top specular rim
    const borderAlpha = isLight ? 0.1 : 0.085;
    ctx.strokeStyle = gl > 0.05
      ? 'rgba(' + Math.round(FORMA.lerp(180, rgb.r, gl)) + ',' + Math.round(FORMA.lerp(210, rgb.g, gl)) + ',255,' + (0.14 + gl * 0.62).toFixed(3) + ')'
      : (isLight ? 'rgba(15,23,42,' + borderAlpha + ')' : 'rgba(255,255,255,' + borderAlpha + ')');
    ctx.lineWidth = 1.15;
    roundRectPath(kx + 0.5, ky + 0.5, kw - 1, kh - 1, 16);
    ctx.stroke();

    // Top specular chamfer line
    if (!isLight) {
      ctx.strokeStyle = 'rgba(255,255,255,' + (0.12 - pr * 0.08 + gl * 0.14).toFixed(3) + ')';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(kx + 14, ky + 1.2);
      ctx.lineTo(kx + kw - 14, ky + 1.2);
      ctx.stroke();
    }

    // Center glyph (ring on center key, crisp dot on 8 surrounding keys)
    if (i === 4) {
      ctx.save();
      if (gl > 0.06) {
        ctx.shadowColor = 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',0.95)';
        ctx.shadowBlur = 12 * gl;
      }
      ctx.strokeStyle = gl > 0.06
        ? 'rgba(' + Math.round(FORMA.lerp(200, 235, gl)) + ',' + Math.round(FORMA.lerp(220, 250, gl)) + ',255,' + (0.35 + gl * 0.65).toFixed(3) + ')'
        : (isLight ? 'rgba(15,23,42,0.24)' : 'rgba(255,255,255,0.22)');
      ctx.lineWidth = 1.65;
      ctx.beginPath();
      ctx.arc(kcx, kcy, 7.5 + gl * 0.8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    } else {
      ctx.save();
      if (gl > 0.06) {
        ctx.shadowColor = 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',0.95)';
        ctx.shadowBlur = 14 * gl;
      }
      ctx.fillStyle = gl > 0.06
        ? 'rgba(240,250,255,' + (0.35 + gl * 0.65).toFixed(3) + ')'
        : (isLight ? 'rgba(15,23,42,0.22)' : 'rgba(255,255,255,0.20)');
      ctx.beginPath();
      ctx.arc(kcx, kcy, 2.0 + gl * 1.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
});
`,
  },

  // 30. Spring Ratchet Stepper
  {
    slug: 'motion-spring-stepper',
    section: 'motion',
    group: 'instruments',
    titleZh: '弹性棘轮步进胶囊',
    titleEn: 'Spring Ratchet Stepper',
    summaryZh: '极简陶瓷白胶囊步进器，中央液态蓝高光数字窗配垂直滚轮翻页与方向弹性反冲。',
    summaryEn: 'Ceramic-white tactile +/- capsule stepper with glossy liquid-blue rolling numeral badge and directional spring recoil.',
    tags: ['弹簧动画', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '主强调色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'stiffness', labelZh: '回弹刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 360, min: 180, max: 520, step: 20 },
    ],
    designNotes: {
      intentZh: '以洁净白胶囊托底与中央亮蓝浮雕数字徽章呈现极致的棘轮步进与滚轮翻页质感。',
      intentEn: 'Pairs a floating ceramic-white pill shell with a glossy sapphire rolling digit pill and spring overshoot.',
      useCasesZh: ['电商购物车数量选择', '智能家居温度步进', '表单数值调节'],
      useCasesEn: ['Cart quantity selectors', 'Thermostat controls', 'Form numeric steppers'],
      engineeringZh: ['点击 +/- 触发胶囊横向反冲、按键瞬时高亮与双位垂直等宽数字滚轮平滑过渡。'],
      engineeringEn: ['Couples directional pill impulse with active button flash and spring-driven vertical rolling digit strips.'],
    },
    html: `
<div class="st-wrap" id="stWrap">
  <div class="st-pill" id="stPill">
    <button class="st-btn" id="stDec" aria-label="Decrease">
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M4 9H14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
    </button>
    <div class="st-badge" id="stBadge">
      <div class="st-display mono">
        <div class="st-col"><div class="st-strip" id="stripTen"></div></div>
        <div class="st-col"><div class="st-strip" id="stripOne"></div></div>
      </div>
    </div>
    <button class="st-btn" id="stInc" aria-label="Increase">
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 4V14M4 9H14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
    </button>
  </div>
</div>`,
    css: `
:root:not([data-theme="dark"]) body, [data-theme="light"] body { background: #f8f9fb; }
.st-wrap {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
}
.st-pill {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 13px 16px;
  border-radius: 999px;
  background: linear-gradient(180deg, #ffffff 0%, #f4f7fc 100%);
  border: 1px solid rgba(15,23,42,0.06);
  box-shadow:
    0 24px 54px rgba(15,23,42,0.095),
    0 6px 16px rgba(15,23,42,0.045),
    inset 0 1.5px 0 #ffffff;
  will-change: transform;
}
[data-theme="dark"] .st-pill {
  background: linear-gradient(180deg, #1d212b 0%, #13161e 100%);
  border-color: rgba(255,255,255,0.12);
  box-shadow: 0 20px 44px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.12);
}
.st-btn {
  width: 58px;
  height: 58px;
  border-radius: 50%;
  border: 1px solid rgba(15,23,42,0.04);
  background: rgba(15,23,42,0.025);
  color: #475569;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 140ms cubic-bezier(0.22,1,0.36,1), background 180ms ease, color 180ms ease, border-color 180ms ease;
}
[data-theme="dark"] .st-btn {
  background: rgba(255,255,255,0.04);
  border-color: transparent;
  color: rgba(255,255,255,0.68);
}
.st-btn:hover {
  background: color-mix(in srgb, var(--accent) 12%, transparent);
  color: var(--accent);
  border-color: color-mix(in srgb, var(--accent) 22%, transparent);
}
.st-btn:active,
.st-btn.pulse {
  transform: scale(0.9);
  background: color-mix(in srgb, var(--accent) 18%, transparent);
  color: var(--accent);
  border-color: color-mix(in srgb, var(--accent) 28%, transparent);
}
.st-badge {
  position: relative;
  height: 62px;
  min-width: 108px;
  padding: 0 24px;
  border-radius: 999px;
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 52%, #8ed0ff) 0%, color-mix(in srgb, var(--accent) 92%, #2f92ff) 48%, color-mix(in srgb, var(--accent) 94%, #004ec4) 100%);
  box-shadow:
    0 14px 32px color-mix(in srgb, var(--accent) 44%, transparent),
    0 4px 12px color-mix(in srgb, var(--accent) 28%, transparent),
    inset 0 2px 2px rgba(255,255,255,0.7),
    inset 0 -2px 4px rgba(0,30,90,0.22);
  display: flex;
  align-items: center;
  justify-content: center;
  will-change: transform;
}
.st-display {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 46px;
  overflow: hidden;
  -webkit-mask-image: linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.55) 14%, #000 28%, #000 72%, rgba(0,0,0,0.55) 86%, transparent 100%);
  mask-image: linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.55) 14%, #000 28%, #000 72%, rgba(0,0,0,0.55) 86%, transparent 100%);
}
.st-col {
  width: 22px;
  height: 46px;
  overflow: hidden;
}
.st-strip {
  display: flex;
  flex-direction: column;
  padding-top: 5px;
  will-change: transform;
}
.st-strip span {
  height: 36px;
  line-height: 36px;
  text-align: center;
  font-size: 29px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #ffffff;
  text-shadow: 0 1px 3px rgba(0,30,90,0.28);
}
`,
    js: `
const wrap = document.getElementById('stWrap');
const pill = document.getElementById('stPill');
const badge = document.getElementById('stBadge');
const stripTen = document.getElementById('stripTen');
const stripOne = document.getElementById('stripOne');
const decBtn = document.getElementById('stDec');
const incBtn = document.getElementById('stInc');
const idle = FORMA.createIdleController(wrap, 2300);

for (let i = 0; i < 10; i++) {
  const a = document.createElement('span'); a.textContent = String(i); stripTen.appendChild(a);
  const b = document.createElement('span'); b.textContent = String(i); stripOne.appendChild(b);
}

let count = 4;
const tenS = new FORMA.Spring(0, { stiffness: 200, damping: 18 });
const oneS = new FORMA.Spring(4, { stiffness: 190, damping: 16 });
const kickX = new FORMA.Spring(0, { stiffness: 320, damping: 18 });
const badgePop = new FORMA.Spring(1, { stiffness: 360, damping: 18 });

function syncParams() {
  const k = Number(FORMA.params.stiffness) || 360;
  tenS.stiffness = Math.round(k * 0.56);
  oneS.stiffness = Math.round(k * 0.52);
}
syncParams();
FORMA.onUpdate(syncParams);

function pulseBtn(btn) {
  btn.classList.add('pulse');
  setTimeout(() => btn.classList.remove('pulse'), 280);
}

function step(delta) {
  count = FORMA.clamp(count + delta, 0, 99);
  tenS.set(Math.floor(count / 10));
  oneS.set(count % 10);
  kickX.impulse(delta * 140);
  badgePop.impulse(1.9);
  pulseBtn(delta > 0 ? incBtn : decBtn);
}

decBtn.addEventListener('click', () => { step(-1); idle.markInput(); });
incBtn.addEventListener('click', () => { step(1); idle.markInput(); });

const demoSeq = [1, 1, 1, 1, -1, -1, -1, -1];
let seqIdx = 0;
let timer = 0.25;
FORMA.createLoop(({ dt }) => {
  if (idle.idle) {
    timer += dt;
    if (timer > 0.85) {
      timer = 0;
      step(demoSeq[seqIdx % demoSeq.length]);
      seqIdx++;
    }
  }
  const t = tenS.step(dt);
  const o = oneS.step(dt);
  const kx = kickX.step(dt);
  const bp = badgePop.step(dt);
  stripTen.style.transform = 'translate3d(0,' + (-t * 36).toFixed(2) + 'px,0)';
  stripOne.style.transform = 'translate3d(0,' + (-o * 36).toFixed(2) + 'px,0)';
  pill.style.transform = 'translate3d(' + kx.toFixed(2) + 'px, 0, 0)';
  badge.style.transform = 'scale(' + FORMA.clamp(bp, 0.92, 1.1).toFixed(3) + ')';
});
`,
  },

  // 31. Precision Azimuth Ring
  {
    slug: 'motion-azimuth-ring',
    section: 'motion',
    group: 'instruments',
    titleZh: '精密方位角光环',
    titleEn: 'Precision Azimuth Ring',
    summaryZh: '三轴 3D 陀螺仪轨道光环与蓝宝石发光核心，真实景深遮挡并随指针平滑倾斜进动。',
    summaryEn: 'Tri-axial 3D gyroscopic orbital rings with glowing sapphire core, true depth sorting, and pointer-driven gimbal tilt.',
    tags: ['3D 动效', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '航向高亮色', labelEn: 'Heading Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'tilt', labelZh: '3D 倾斜幅度', labelEn: 'Tilt Range', type: 'range', defaultValue: 26, min: 8, max: 42, step: 1, unit: '°' },
    ],
    designNotes: {
      intentZh: '以三层空间进动金属轨道环绕高能蓝宝石星核，还原无噪点高景深陀螺仪光影。',
      intentEn: 'Three precessing metallic orbital rings wrapping a luminous sapphire core with crisp front/back depth sorting.',
      useCasesZh: ['空间音频与陀螺仪姿态', 'AI/量子核心状态指示', 'AR 定位罗盘'],
      useCasesEn: ['Spatial gyroscopic status', 'AI/quantum core indicators', 'AR orientation hubs'],
      engineeringZh: ['基于 HiDPI Canvas 实时 3D 旋转矩阵投影分段绘制环体前后半周，使银白与电光蓝光环精准穿梭于发光球核前后。'],
      engineeringEn: ['Projects 3D orbital rings via real rotation matrices on HiDPI Canvas and splits back/front arcs around the glowing sphere core.'],
    },
    html: `
<div class="az-stage" id="azStage">
  <canvas class="az-canvas" id="azCanvas"></canvas>
</div>`,
    css: `
[data-theme="dark"] body { background: #050608; }
.az-stage {
  position: relative;
  width: 420px;
  height: 390px;
  max-width: 96vw;
  max-height: 96vh;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: crosshair;
  user-select: none;
}
.az-canvas {
  width: 100%;
  height: 100%;
  display: block;
}
`,
    js: `
const azStage = document.getElementById('azStage');
const canvas = document.getElementById('azCanvas');
const ctx = canvas.getContext('2d');
const idle = FORMA.createIdleController(azStage, 2200);

const W = 420;
const H = 390;
const DPR = Math.min(window.devicePixelRatio || 1, 2);
canvas.width = W * DPR;
canvas.height = H * DPR;
ctx.scale(DPR, DPR);

const tiltX = new FORMA.Spring(0, { stiffness: 120, damping: 18 });
const tiltY = new FORMA.Spring(0, { stiffness: 120, damping: 18 });
let pointerAngle = 0;

azStage.addEventListener('pointermove', (e) => {
  const rect = azStage.getBoundingClientRect();
  const nx = FORMA.clamp((e.clientX - (rect.left + rect.width / 2)) / (rect.width * 0.48), -1, 1);
  const ny = FORMA.clamp((e.clientY - (rect.top + rect.height / 2)) / (rect.height * 0.48), -1, 1);
  const maxT = (Number(FORMA.params.tilt) || 26) * Math.PI / 180;
  tiltX.set(-ny * maxT);
  tiltY.set(nx * maxT);
  pointerAngle = Math.atan2(ny, nx);
  idle.markInput();
});

function rot3D(x, y, z, rx, ry, rz) {
  let c = Math.cos(rz), s = Math.sin(rz);
  let x1 = x * c - y * s, y1 = x * s + y * c, z1 = z;
  c = Math.cos(rx); s = Math.sin(rx);
  let y2 = y1 * c - z1 * s, z2 = y1 * s + z1 * c, x2 = x1;
  c = Math.cos(ry); s = Math.sin(ry);
  let x3 = x2 * c + z2 * s, z3 = -x2 * s + z2 * c, y3 = y2;
  return { x: x3, y: y3, z: z3 };
}

function hexToRgb(hex) {
  const h = (hex || '#38bdf8').replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

const rings = [
  { r: 148, baseX: 0.48, ampX: 0.42, freqX: 0.58, speedY: 0.56, speedZ: 0.36, phaseY: 0.32, phaseZ: 0.48, dotSpeed: 1.65, width: 1.85, tint: 'silver' },
  { r: 120, baseX: 0.92, ampX: 0.36, freqX: -0.68, speedY: -0.62, speedZ: 0.46, phaseY: 1.52, phaseZ: -0.74, dotSpeed: -2.05, width: 1.75, tint: 'accent' },
  { r: 92, baseX: 1.16, ampX: 0.32, freqX: 0.78, speedY: 0.74, speedZ: -0.52, phaseY: 2.38, phaseZ: 1.22, dotSpeed: 2.55, width: 1.6, tint: 'bright' },
];

FORMA.createLoop(({ dt, elapsed }) => {
  const maxT = (Number(FORMA.params.tilt) || 26) * Math.PI / 180;
  if (idle.idle) {
    tiltX.set(Math.sin(elapsed * 0.82) * maxT * 0.48);
    tiltY.set(Math.cos(elapsed * 0.68) * maxT * 0.54);
  }
  const gx = tiltX.step(dt);
  const gy = tiltY.step(dt);
  const rgb = hexToRgb(FORMA.params.accent || '#38bdf8');
  const isLight = FORMA.theme === 'light';

  ctx.clearRect(0, 0, W, H);
  const cx = W * 0.5;
  const cy = H * 0.5;
  const fov = 560;

  // Ambient sapphire nebula behind core
  const amb = ctx.createRadialGradient(cx, cy, 8, cx, cy, 146);
  amb.addColorStop(0, 'rgba(' + Math.round(rgb.r * 0.55) + ',' + Math.round(rgb.g * 0.88) + ',255,' + (isLight ? 0.36 : 0.58) + ')');
  amb.addColorStop(0.4, 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',0.18)');
  amb.addColorStop(1, 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',0)');
  ctx.fillStyle = amb;
  ctx.beginPath();
  ctx.arc(cx, cy, 146, 0, Math.PI * 2);
  ctx.fill();

  const segments = 112;
  const ringData = rings.map((rg) => {
    const rx = rg.baseX + Math.sin(elapsed * rg.freqX + rg.phaseY) * rg.ampX + gx * 0.9;
    const ry = rg.phaseY + elapsed * rg.speedY + gy + pointerAngle * 0.2;
    const rz = rg.phaseZ + elapsed * rg.speedZ;
    const pts = [];
    for (let i = 0; i <= segments; i++) {
      const a = (i / segments) * Math.PI * 2;
      const p = rot3D(Math.cos(a) * rg.r, Math.sin(a) * rg.r, 0, rx, ry, rz);
      const sc = fov / (fov - p.z);
      pts.push({ x: cx + p.x * sc, y: cy + p.y * sc, z: p.z, sc });
    }
    const dotA = elapsed * rg.dotSpeed;
    const dp = rot3D(Math.cos(dotA) * rg.r, Math.sin(dotA) * rg.r, 0, rx, ry, rz);
    const dsc = fov / (fov - dp.z);
    return { rg, pts, dot: { x: cx + dp.x * dsc, y: cy + dp.y * dsc, z: dp.z, sc: dsc } };
  });

  function strokeArcs(frontPass) {
    for (let k = 0; k < ringData.length; k++) {
      const { rg, pts, dot } = ringData[k];
      for (let i = 0; i < segments; i++) {
        const p0 = pts[i], p1 = pts[i + 1];
        const zm = (p0.z + p1.z) * 0.5;
        if (frontPass ? zm < 0 : zm >= 0) continue;
        const depthAlpha = FORMA.clamp((zm + rg.r) / (2 * rg.r), 0, 1);
        const alpha = (frontPass ? 0.50 + depthAlpha * 0.50 : 0.16 + depthAlpha * 0.30);
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.lineWidth = rg.width * ((p0.sc + p1.sc) * 0.5);
        if (rg.tint === 'silver') {
          ctx.strokeStyle = isLight
            ? 'rgba(30,41,59,' + (alpha * 0.74).toFixed(3) + ')'
            : 'rgba(232,242,255,' + (alpha * 0.94).toFixed(3) + ')';
        } else if (rg.tint === 'bright') {
          ctx.strokeStyle = 'rgba(' + Math.min(255, rgb.r + 95) + ',' + Math.min(255, rgb.g + 72) + ',255,' + (alpha * 0.94).toFixed(3) + ')';
        } else {
          ctx.strokeStyle = 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',' + (alpha * 0.92).toFixed(3) + ')';
        }
        ctx.stroke();
      }
      if ((frontPass && dot.z >= 0) || (!frontPass && dot.z < 0)) {
        const rDot = (rg.tint === 'silver' ? 3.2 : 2.7) * dot.sc;
        const dg = ctx.createRadialGradient(dot.x, dot.y, 0.4, dot.x, dot.y, rDot * 4.6);
        dg.addColorStop(0, '#ffffff');
        dg.addColorStop(0.32, 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',0.92)');
        dg.addColorStop(1, 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',0)');
        ctx.fillStyle = dg;
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, rDot * 4.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, rDot, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  strokeArcs(false);

  // Central glowing sapphire sphere
  const coreR = 27;
  const corona = ctx.createRadialGradient(cx, cy, coreR * 0.3, cx, cy, coreR * 3.0);
  corona.addColorStop(0, 'rgba(84,195,255,0.92)');
  corona.addColorStop(0.42, 'rgba(30,126,255,0.32)');
  corona.addColorStop(1, 'rgba(20,100,245,0)');
  ctx.fillStyle = corona;
  ctx.beginPath();
  ctx.arc(cx, cy, coreR * 3.0, 0, Math.PI * 2);
  ctx.fill();

  const sph = ctx.createRadialGradient(cx - 7, cy - 7, 1.5, cx, cy, coreR);
  sph.addColorStop(0, '#ffffff');
  sph.addColorStop(0.28, '#d2f1ff');
  sph.addColorStop(0.62, '#2aa2ff');
  sph.addColorStop(1, '#08378f');
  ctx.fillStyle = sph;
  ctx.beginPath();
  ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
  ctx.fill();

  strokeArcs(true);
});
`,
  },

  // 32. Magnetic Liquid Checkbox
  {
    slug: 'motion-magnetic-checkbox',
    section: 'motion',
    group: 'instruments',
    titleZh: '磁吸液态勾选盒',
    titleEn: 'Magnetic Liquid Checkbox',
    summaryZh: '悬浮陶瓷白超椭圆磁吸勾选盒，点击触发中心液态蓝圆扩散、外环波纹与弹性 SVG 对勾绘制。',
    summaryEn: 'Sculptural floating squircle checkbox with magnetic pull, radial liquid-blue bloom, ripple ring, and spring SVG checkmark.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '勾选液态色', labelEn: 'Check Accent', type: 'color', defaultValue: '#2563eb' },
      { key: 'magnet', labelZh: '磁吸范围', labelEn: 'Magnetic Pull', type: 'range', defaultValue: 12, min: 0, max: 20, step: 1, unit: 'px' },
    ],
    designNotes: {
      intentZh: '将复选框升华为单一雕塑级苹果超椭圆按钮：纯白双倒角待机、液态蓝径向绽放、外缘光环涟漪与清脆对勾落笔。',
      intentEn: 'Elevates the checkbox into a single sculptural squircle with double-bevel idle finish, radial liquid bloom, and drawn stroke.',
      useCasesZh: ['任务清单完成勾选', '表单协议确认', '高质感确认开关'],
      useCasesEn: ['Todo completion items', 'Form consent boxes', 'Hero tactile confirmations'],
      engineeringZh: ['独立弹簧驱动液态圆缩放、超椭圆背板阴影、外缘波纹与 SVG stroke-dashoffset 路径绘制。'],
      engineeringEn: ['Drives radial liquid orb scale, outer ripple halo, magnetic offset, and SVG stroke-dashoffset with dedicated Springs.'],
    },
    html: `
<div class="cb-stage" id="cbStage">
  <button class="cb-hero" id="cbHero" aria-label="Toggle check">
    <span class="cb-ripple" id="cbRipple"></span>
    <span class="cb-well">
      <span class="cb-inner-frame"></span>
      <span class="cb-orb" id="cbOrb"><i></i></span>
      <svg class="cb-svg" viewBox="0 0 48 48">
        <path class="cb-path" id="cbPath" d="M10.5 25L19.5 34L37.5 14.5" />
      </svg>
    </span>
  </button>
</div>`,
    css: `
.cb-stage {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
}
.cb-hero {
  position: relative;
  width: 152px;
  height: 152px;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  will-change: transform;
}
.cb-ripple {
  position: absolute;
  inset: -12px;
  border-radius: 44px;
  border: 2.5px solid color-mix(in srgb, var(--accent) 45%, transparent);
  box-shadow: 0 0 24px color-mix(in srgb, var(--accent) 26%, transparent);
  opacity: 0;
  pointer-events: none;
  will-change: transform, opacity;
}
.cb-well {
  position: relative;
  width: 142px;
  height: 142px;
  border-radius: 36px;
  background: linear-gradient(180deg, #ffffff 0%, #f1f5fb 100%);
  border: 1.5px solid rgba(15,23,42,0.08);
  box-shadow:
    0 24px 50px rgba(15,23,42,0.095),
    0 6px 16px rgba(15,23,42,0.05),
    inset 0 2px 1px #ffffff;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: box-shadow 300ms ease, border-color 300ms ease;
}
[data-theme="dark"] .cb-well {
  background: linear-gradient(180deg, #1d212b 0%, #13161e 100%);
  border-color: rgba(255,255,255,0.12);
  box-shadow: 0 20px 44px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.12);
}
.cb-hero.checked .cb-well {
  border-color: color-mix(in srgb, var(--accent) 55%, #ffffff);
  box-shadow:
    0 24px 52px color-mix(in srgb, var(--accent) 34%, transparent),
    0 6px 18px color-mix(in srgb, var(--accent) 22%, transparent),
    inset 0 1.5px 1.5px rgba(255,255,255,0.65);
}
.cb-inner-frame {
  position: absolute;
  inset: 16px;
  border-radius: 24px;
  border: 1.6px solid rgba(15,23,42,0.085);
  background: linear-gradient(180deg, rgba(255,255,255,0.8), rgba(241,245,251,0.55));
  pointer-events: none;
}
[data-theme="dark"] .cb-inner-frame {
  border-color: rgba(255,255,255,0.1);
  background: rgba(255,255,255,0.03);
}
.cb-orb {
  position: absolute;
  width: 210px;
  height: 210px;
  border-radius: 50%;
  background: radial-gradient(circle at 34% 26%, color-mix(in srgb, var(--accent) 70%, #93c5fd) 0%, var(--accent) 52%, color-mix(in srgb, var(--accent) 82%, #1e3a8a) 100%);
  transform: scale(0);
  will-change: transform;
  pointer-events: none;
}
.cb-orb i {
  position: absolute;
  top: 28%;
  left: 30%;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: rgba(255,255,255,0.48);
  filter: blur(1.5px);
}
.cb-svg {
  position: relative;
  z-index: 2;
  width: 88px;
  height: 88px;
  pointer-events: none;
}
.cb-path {
  fill: none;
  stroke: #ffffff;
  stroke-width: 4.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 48;
  stroke-dashoffset: 48;
  filter: drop-shadow(0 2px 5px rgba(0,25,90,0.24));
}
`,
    js: `
const cbStage = document.getElementById('cbStage');
const hero = document.getElementById('cbHero');
const orb = document.getElementById('cbOrb');
const path = document.getElementById('cbPath');
const ripple = document.getElementById('cbRipple');
const idle = FORMA.createIdleController(cbStage, 2400);

let checked = false;
const orbS = new FORMA.Spring(0, { stiffness: 170, damping: 18 });
const drawS = new FORMA.Spring(0, { stiffness: 220, damping: 22 });
const scaleS = new FORMA.Spring(1, { stiffness: 360, damping: 18 });
const mx = new FORMA.Spring(0, { stiffness: 220, damping: 18 });
const my = new FORMA.Spring(0, { stiffness: 220, damping: 18 });
let rippleT = 1;

function setChecked(val) {
  checked = val;
  hero.classList.toggle('checked', val);
  orbS.set(val ? 1.02 : 0);
  scaleS.impulse(val ? -2.6 : 1.8);
  if (val) {
    rippleT = 0;
  } else {
    drawS.set(0);
  }
}

hero.addEventListener('click', () => {
  setChecked(!checked);
  idle.markInput();
});
cbStage.addEventListener('pointerdown', (e) => {
  if (e.target === cbStage) {
    setChecked(!checked);
    idle.markInput();
  }
});
cbStage.addEventListener('pointermove', (e) => {
  const r = cbStage.getBoundingClientRect();
  const pull = Number(FORMA.params.magnet) ?? 12;
  const nx = FORMA.clamp((e.clientX - (r.left + r.width / 2)) / (r.width * 0.35), -1, 1);
  const ny = FORMA.clamp((e.clientY - (r.top + r.height / 2)) / (r.height * 0.35), -1, 1);
  mx.set(nx * pull);
  my.set(ny * pull);
  if (!checked && Math.hypot(nx, ny) < 0.72) {
    setChecked(true);
  }
  idle.markInput();
});
cbStage.addEventListener('pointerleave', () => {
  mx.set(0);
  my.set(0);
});

let demoT = 0;
FORMA.createLoop(({ dt }) => {
  if (idle.idle) {
    demoT += dt;
    if (demoT > 1.25 && !checked && demoT < 2.85) {
      setChecked(true);
    } else if (demoT >= 2.85 && checked) {
      setChecked(false);
    } else if (demoT >= 3.9) {
      demoT = 0;
    }
  } else {
    demoT = 0;
  }

  const o = Math.max(0, orbS.step(dt));
  drawS.set(checked && o > 0.58 ? 1 : 0);
  const d = FORMA.clamp(drawS.step(dt), 0, 1);
  const sc = FORMA.clamp(scaleS.step(dt), 0.84, 1.12);
  const x = mx.step(dt);
  const y = my.step(dt);

  orb.style.transform = 'scale(' + o.toFixed(3) + ')';
  path.style.strokeDashoffset = (48 * (1 - d)).toFixed(2);
  hero.style.transform = 'translate3d(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px,0) scale(' + sc.toFixed(3) + ')';

  if (rippleT < 1) {
    rippleT = Math.min(1, rippleT + dt * 1.45);
    const rs = 0.94 + rippleT * 0.28;
    const ro = (1 - rippleT) * 0.78;
    ripple.style.transform = 'scale(' + rs.toFixed(3) + ')';
    ripple.style.opacity = ro.toFixed(3);
  } else {
    ripple.style.opacity = '0';
  }
});
`,
  },

  // 33. Dual-Stage Camera Shutter
  {
    slug: 'motion-shutter-button',
    section: 'motion',
    group: 'instruments',
    titleZh: '相机双段快门键',
    titleEn: 'Dual-Stage Camera Shutter',
    summaryZh: '暗黑悬浮机械双段快门键，半按点亮四段蓝宝石对焦环，全按物理下沉并释放光学快门波纹。',
    summaryEn: 'Floating obsidian dual-stage shutter button with segmented cyan AF lock arcs, pearlescent dome depression, and optical shockwave flash.',
    tags: ['暗黑质感', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '对焦锁定色', labelEn: 'Focus Lock Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'flash', labelZh: '快门闪光强度', labelEn: 'Flash Intensity', type: 'range', defaultValue: 0.88, min: 0.2, max: 1.0, step: 0.05 },
    ],
    designNotes: {
      intentZh: '摒弃多余取景框装饰，以一枚精密双段圆形物理快门浓缩预对焦锁定与快门释放的光学仪式感。',
      intentEn: 'Distills DSLR two-stage shutter ergonomics into a pure sculpted circular trigger with segmented AF arcs and shockwave pulse.',
      useCasesZh: ['专业影像拍摄 App', 'AI 拍照/扫描入口', '设备录制按钮'],
      useCasesEn: ['Pro camera apps', 'Visual scan triggers', 'Capture controls'],
      engineeringZh: ['半按态旋转并点亮四段 SVG 对焦弧，全按态触发陶瓷键帽瞬态蓝白曝光与外扩光环。'],
      engineeringEn: ['Illuminates 4 segmented SVG focus arcs on half-press and fires dome bloom plus expanding ring shockwave on click.'],
    },
    html: `
<div class="sh-stage" id="shStage">
  <button class="sh-btn" id="shutterBtn" aria-label="Dual-stage shutter">
    <div class="sh-aura" id="shAura"></div>
    <div class="sh-wave" id="shWave"></div>
    <svg class="sh-svg" viewBox="0 0 260 260" width="260" height="260">
      <circle cx="130" cy="130" r="102" fill="none" stroke="rgba(255,255,255,0.065)" stroke-width="16"/>
      <circle cx="130" cy="130" r="110" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1.4"/>
      <circle cx="130" cy="130" r="94" fill="none" stroke="rgba(0,0,0,0.65)" stroke-width="1.5"/>
      <g class="sh-arcs" id="shArcs">
        <circle cx="130" cy="130" r="90" fill="none" stroke-width="3.0" stroke-linecap="round" stroke-dasharray="96 45.37" />
      </g>
    </svg>
    <span class="sh-well">
      <span class="sh-dome" id="shDome">
        <span class="sh-bloom" id="shBloom"></span>
      </span>
    </span>
  </button>
</div>`,
    css: `
[data-theme="dark"] body { background: #040507; }
.sh-stage {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
}
.sh-btn {
  position: relative;
  width: 260px;
  height: 260px;
  border: none;
  padding: 0;
  border-radius: 50%;
  background: transparent;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}
.sh-aura {
  position: absolute;
  width: 240px;
  height: 240px;
  border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 26%, transparent) 0%, transparent 72%);
  filter: blur(22px);
  opacity: 0.22;
  pointer-events: none;
  transition: opacity 220ms ease;
}
.sh-btn.half .sh-aura { opacity: 0.72; }
.sh-wave {
  position: absolute;
  width: 214px;
  height: 214px;
  border-radius: 50%;
  border: 2px solid var(--accent);
  box-shadow: 0 0 24px color-mix(in srgb, var(--accent) 62%, transparent);
  opacity: 0;
  pointer-events: none;
  will-change: transform, opacity;
}
.sh-svg {
  position: absolute;
  inset: 0;
  overflow: visible;
  pointer-events: none;
}
.sh-arcs {
  transform-origin: 130px 130px;
  will-change: transform;
}
.sh-arcs circle {
  stroke: rgba(255,255,255,0.16);
  transition: stroke 180ms ease, filter 180ms ease;
}
.sh-btn.half .sh-arcs circle {
  stroke: var(--accent);
  filter: drop-shadow(0 0 10px var(--accent));
}
.sh-well {
  position: relative;
  width: 162px;
  height: 162px;
  border-radius: 50%;
  background: radial-gradient(circle, #040508 62%, #111620 100%);
  box-shadow: inset 0 6px 18px rgba(0,0,0,0.92), 0 0 0 1.2px rgba(255,255,255,0.09);
  display: flex;
  align-items: center;
  justify-content: center;
}
[data-theme="light"] .sh-well {
  background: radial-gradient(circle, #cbd5e1 60%, #e2e8f0 100%);
  box-shadow: inset 0 3px 8px rgba(15,23,42,0.18);
}
.sh-dome {
  position: relative;
  width: 142px;
  height: 142px;
  border-radius: 50%;
  background: radial-gradient(circle at 40% 30%, #ffffff 0%, #f1f5fb 56%, #cdd7e6 100%);
  box-shadow:
    0 12px 30px rgba(0,0,0,0.68),
    inset 0 3px 6px #ffffff,
    inset 0 -8px 18px rgba(15,23,42,0.18);
  overflow: hidden;
  will-change: transform;
}
.sh-bloom {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: radial-gradient(circle at 50% 48%, #ffffff 0%, color-mix(in srgb, var(--accent) 44%, #e0f6ff) 60%, var(--accent) 100%);
  opacity: 0;
  pointer-events: none;
  will-change: opacity;
}
`,
    js: `
const shStage = document.getElementById('shStage');
const btn = document.getElementById('shutterBtn');
const dome = document.getElementById('shDome');
const bloom = document.getElementById('shBloom');
const wave = document.getElementById('shWave');
const arcs = document.getElementById('shArcs');
const idle = FORMA.createIdleController(shStage, 2400);

const domeS = new FORMA.Spring(1, { stiffness: 420, damping: 22 });
const rotS = new FORMA.Spring(0, { stiffness: 180, damping: 20 });
let flashVal = 0;
let waveT = 1;

function setHalf(on) {
  btn.classList.toggle('half', on);
  domeS.set(on ? 0.935 : 1);
  if (on) rotS.set(rotS.target + 45);
}

function fire() {
  setHalf(true);
  domeS.snap(0.82);
  domeS.set(0.935);
  rotS.set(rotS.target + 90);
  flashVal = Number(FORMA.params.flash) || 0.88;
  waveT = 0;
}

btn.addEventListener('pointerenter', () => { setHalf(true); idle.markInput(); });
btn.addEventListener('pointerleave', () => { setHalf(false); });
btn.addEventListener('pointerdown', () => { domeS.set(0.82); idle.markInput(); });
btn.addEventListener('click', () => { fire(); idle.markInput(); });
shStage.addEventListener('pointermove', (e) => {
  const r = btn.getBoundingClientRect();
  const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
  if (d < 150 && !btn.classList.contains('half')) {
    setHalf(true);
    idle.markInput();
  }
});

let phase = 0;
let firedThisCycle = false;
FORMA.createLoop(({ dt }) => {
  if (idle.idle) {
    phase += dt;
    if (phase > 0.85 && phase < 1.85 && !btn.classList.contains('half')) {
      setHalf(true);
    } else if (phase >= 1.85 && !firedThisCycle) {
      fire();
      firedThisCycle = true;
    } else if (phase > 2.7) {
      setHalf(false);
      phase = 0;
      firedThisCycle = false;
    }
  } else {
    phase = 0;
    firedThisCycle = false;
  }

  flashVal = Math.max(0, flashVal - dt * 2.1);
  bloom.style.opacity = flashVal.toFixed(3);
  dome.style.transform = 'scale(' + domeS.step(dt).toFixed(3) + ')';
  arcs.style.transform = 'rotate(' + rotS.step(dt).toFixed(2) + 'deg)';

  if (waveT < 1) {
    waveT = Math.min(1, waveT + dt * 1.45);
    const sc = 0.96 + waveT * 0.42;
    wave.style.transform = 'scale(' + sc.toFixed(3) + ')';
    wave.style.opacity = ((1 - waveT) * 0.82).toFixed(3);
  } else {
    wave.style.opacity = '0';
  }
});
`,
  },

  // 34. Damped Detent Wheel
  {
    slug: 'motion-detent-wheel',
    section: 'motion',
    group: 'instruments',
    titleZh: '阻尼棘轮旋钮',
    titleEn: 'Damped Detent Wheel',
    summaryZh: '纯白工业雕塑棘轮刻度拨盘，12 段磁吸卡点伴随外环微刻度蓝光脉冲、弧形尾迹与内凹盘点位跟随。',
    summaryEn: 'Sculptural ceramic-white rotary detent wheel on HiDPI Canvas snapping across 12 notches with glowing blue outer ticks and graphite dish pip.',
    tags: ['极简硬件', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '卡点闪光色', labelEn: 'Detent Flash', type: 'color', defaultValue: '#007aff' },
      { key: 'stiffness', labelZh: '棘轮咬合度', labelEn: 'Detent Snappiness', type: 'range', defaultValue: 340, min: 180, max: 520, step: 20 },
    ],
    designNotes: {
      intentZh: '致敬 Braun 与苹果工业美学：纯白内凹旋盘配合 60 格细微外圈刻度与液态蓝卡点闪光。',
      intentEn: 'Channels Braun-inspired ceramic minimalism with a recessed rotary dish, 60 hairline ticks, and sapphire detent bloom.',
      useCasesZh: ['相机模式拨盘', '定时/档位选择器', '硬件预设轮盘'],
      useCasesEn: ['Camera mode dials', 'Preset/timer wheels', 'Hardware selectors'],
      engineeringZh: ['在 HiDPI Canvas 中将连续极角量化至 12 档 30° 棘轮卡点，驱动弹簧旋转、外圈蓝光辉光与内凹陶瓷转盘。'],
      engineeringEn: ['Quantizes polar drag angles to 12 discrete 30-degree detents on HiDPI Canvas with glowing active ticks and ceramic dish shading.'],
    },
    html: `
<div class="dw-wrap" id="dwWrap">
  <canvas class="dw-canvas" id="dwCanvas"></canvas>
</div>`,
    css: `
.dw-wrap {
  width: 350px;
  height: 350px;
  max-width: 92vw;
  max-height: 92vh;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: grab;
  touch-action: none;
  user-select: none;
}
.dw-wrap:active { cursor: grabbing; }
.dw-canvas {
  width: 100%;
  height: 100%;
  display: block;
}
`,
    js: `
const wrap = document.getElementById('dwWrap');
const canvas = document.getElementById('dwCanvas');
const ctx = canvas.getContext('2d');
const idle = FORMA.createIdleController(wrap, 2200);

const SIZE = 350;
const DPR = Math.min(window.devicePixelRatio || 1, 2);
canvas.width = SIZE * DPR;
canvas.height = SIZE * DPR;
ctx.scale(DPR, DPR);

function hexToRgb(hex) {
  const h = (hex || '#007aff').replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

let currentDetent = 1;
const rot = new FORMA.Spring(30, { stiffness: 340, damping: 24 });
function syncParams() { rot.stiffness = Number(FORMA.params.stiffness) || 340; }
syncParams();
FORMA.onUpdate(syncParams);

function setDetent(idx) {
  currentDetent = idx;
  rot.set(idx * 30);
}

let dragging = false;
let prevPolar = 0;
let accDeg = 30;
let moved = false;

function polar(e) {
  const r = wrap.getBoundingClientRect();
  return Math.atan2(e.clientY - (r.top + r.height * 0.5), e.clientX - (r.left + r.width * 0.5));
}

wrap.addEventListener('pointerdown', (e) => {
  dragging = true;
  moved = false;
  prevPolar = polar(e);
  accDeg = currentDetent * 30;
  wrap.setPointerCapture(e.pointerId);
  idle.markInput();
});
wrap.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const cur = polar(e);
  let d = cur - prevPolar;
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  prevPolar = cur;
  if (Math.abs(d) > 0.01) moved = true;
  accDeg += (d * 180) / Math.PI;
  const next = Math.round(accDeg / 30);
  if (next !== currentDetent) setDetent(next);
  idle.markInput();
});
wrap.addEventListener('pointerup', () => {
  if (dragging && !moved) setDetent(currentDetent + 1);
  dragging = false;
});
wrap.addEventListener('pointercancel', () => { dragging = false; });
wrap.addEventListener('wheel', (e) => {
  e.preventDefault();
  setDetent(currentDetent + (e.deltaY > 0 ? 1 : -1));
  idle.markInput();
}, { passive: false });

let timer = 0.25;
FORMA.createLoop(({ dt }) => {
  if (idle.idle) {
    timer += dt;
    if (timer > 0.58) {
      timer = 0;
      setDetent(currentDetent + 1);
    }
  }
  const ang = rot.step(dt);
  const radPtr = ((ang - 90) * Math.PI) / 180;
  const normAng = ((ang % 360) + 360) % 360;
  const isDark = FORMA.theme === 'dark';
  const rgb = hexToRgb(FORMA.params.accent || '#007aff');
  const cx = SIZE * 0.5;
  const cy = SIZE * 0.5;

  ctx.clearRect(0, 0, SIZE, SIZE);

  const outerR = 102;
  const dishR = 68;
  const tickR1 = 114;

  // Glowing sapphire aura around active detent
  const px = cx + Math.cos(radPtr) * (tickR1 + 14);
  const py = cy + Math.sin(radPtr) * (tickR1 + 14);
  const aura = ctx.createRadialGradient(px, py, 2, px, py, 44);
  aura.addColorStop(0, 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',0.38)');
  aura.addColorStop(0.5, 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',0.12)');
  aura.addColorStop(1, 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',0)');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(px, py, 44, 0, Math.PI * 2);
  ctx.fill();

  // 60 precision outer radial ticks with proximity glow
  const TOTAL = 60;
  for (let i = 0; i < TOTAL; i++) {
    const tDeg = i * (360 / TOTAL);
    const tRad = ((tDeg - 90) * Math.PI) / 180;
    const isMaj = i % 5 === 0;
    let diff = Math.abs(tDeg - normAng);
    if (diff > 180) diff = 360 - diff;
    const prox = Math.exp(-(diff * diff) / (2 * 18 * 18));

    const r1 = tickR1;
    const r2 = tickR1 + (isMaj ? 16 : 9) + prox * (isMaj ? 7 : 5);
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(tRad) * r1, cy + Math.sin(tRad) * r1);
    ctx.lineTo(cx + Math.cos(tRad) * r2, cy + Math.sin(tRad) * r2);
    ctx.lineCap = 'round';
    ctx.lineWidth = (isMaj ? 1.75 : 1.05) + prox * 0.7;

    if (prox > 0.08) {
      ctx.strokeStyle = 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',' + (0.2 + prox * 0.8).toFixed(3) + ')';
    } else {
      ctx.strokeStyle = isDark
        ? 'rgba(255,255,255,' + (isMaj ? 0.22 : 0.1) + ')'
        : 'rgba(15,23,42,' + (isMaj ? 0.2 : 0.09) + ')';
    }
    ctx.stroke();
  }

  // Active detent indicator pin & luminous dot
  ctx.save();
  ctx.shadowColor = 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',0.75)';
  ctx.shadowBlur = 10;
  ctx.strokeStyle = 'rgb(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ')';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx + Math.cos(radPtr) * (tickR1 - 2), cy + Math.sin(radPtr) * (tickR1 - 2));
  ctx.lineTo(cx + Math.cos(radPtr) * (tickR1 + 21), cy + Math.sin(radPtr) * (tickR1 + 21));
  ctx.stroke();
  ctx.fillStyle = 'rgb(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ')';
  ctx.beginPath();
  ctx.arc(cx + Math.cos(radPtr) * (tickR1 - 2), cy + Math.sin(radPtr) * (tickR1 - 2), 3.0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Outer ceramic sculptural wheel
  ctx.save();
  ctx.shadowColor = isDark ? 'rgba(0,0,0,0.68)' : 'rgba(15,23,42,0.12)';
  ctx.shadowBlur = 34;
  ctx.shadowOffsetY = 14;
  const wg = ctx.createRadialGradient(cx - 28, cy - 34, 8, cx, cy, outerR);
  if (isDark) {
    wg.addColorStop(0, '#2c3240');
    wg.addColorStop(0.68, '#171a22');
    wg.addColorStop(1, '#101218');
  } else {
    wg.addColorStop(0, '#ffffff');
    wg.addColorStop(0.65, '#f4f7fb');
    wg.addColorStop(1, '#e5ebf4');
  }
  ctx.fillStyle = wg;
  ctx.beginPath();
  ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.065)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(cx, cy, outerR - 0.6, 0, Math.PI * 2);
  ctx.stroke();

  // Inner recessed ceramic dish
  const dg = ctx.createRadialGradient(cx + 22, cy + 24, 6, cx, cy, dishR);
  if (isDark) {
    dg.addColorStop(0, '#242935');
    dg.addColorStop(0.75, '#13161e');
    dg.addColorStop(1, '#0d0f15');
  } else {
    dg.addColorStop(0, '#ffffff');
    dg.addColorStop(0.7, '#eef2f8');
    dg.addColorStop(1, '#e2e8f2');
  }
  ctx.fillStyle = dg;
  ctx.beginPath();
  ctx.arc(cx, cy, dishR, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.92)';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.arc(cx, cy, dishR, 0, Math.PI * 2);
  ctx.stroke();

  // Rotating graphite dish pip
  const pipX = cx + Math.cos(radPtr) * (dishR - 17);
  const pipY = cy + Math.sin(radPtr) * (dishR - 17);
  ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
  ctx.beginPath();
  ctx.arc(pipX, pipY, 3.6, 0, Math.PI * 2);
  ctx.fill();
});
`,
  },

  // 35. Magnetic Pill Switcher
  {
    slug: 'motion-magnetic-dock-pill',
    section: 'motion',
    group: 'instruments',
    titleZh: '磁吸液态胶囊切换器',
    titleEn: 'Magnetic Pill Switcher',
    summaryZh: '暗黑液态玻璃图标胶囊停靠栏，蓝宝石半透明指示胶囊带顶部光学高光炫斑，随速度弹性拉伸并磁吸跟随指针。',
    summaryEn: 'Obsidian smoked-glass icon dock pill with luminous liquid-sapphire indicator, top specular rim flare, and magnetic hover tracking.',
    tags: ['暗黑质感', '液态玻璃', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '指示胶囊色', labelEn: 'Pill Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'stiffness', labelZh: '滑动弹性', labelEn: 'Slide Stiffness', type: 'range', defaultValue: 260, min: 150, max: 460, step: 20 },
    ],
    designNotes: {
      intentZh: '以暗黑玻璃态胶囊承托 4 枚精炼图标，让半透明液态蓝指示块在穿梭瞬间自然延展并泛出顶部白炽光学炫斑。',
      intentEn: 'Houses 4 crisp monochrome icons inside a dark glass capsule with a velocity-stretching translucent sapphire indicator and top specular flare.',
      useCasesZh: ['悬浮工具栏切换', '视图模式图标栏', '沉浸式媒体控制条'],
      useCasesEn: ['Floating tool docks', 'Iconic view switchers', 'Immersive media control bars'],
      engineeringZh: ['根据滑块瞬时速度计算 scaleX / scaleY 体积守恒形变，悬停即平滑磁吸切换目标项。'],
      engineeringEn: ['Computes volume-preserving scaleX/scaleY liquid stretch from spring velocity with instant magnetic hover tracking.'],
    },
    html: `
<div class="mp-wrap" id="mpWrap">
  <div class="mp-bar" id="mpBar">
    <div class="mp-thumb" id="mpThumb">
      <span class="mp-flare"></span>
    </div>
    <button class="mp-tab" data-i="0" aria-label="Spark">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 3L14.2 9.8L21 12L14.2 14.2L12 21L9.8 14.2L3 12L9.8 9.8L12 3Z" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"/></svg>
    </button>
    <button class="mp-tab active" data-i="1" aria-label="Grid">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="6.5" height="6.5" rx="1.8" stroke="currentColor" stroke-width="1.75"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.8" stroke="currentColor" stroke-width="1.75"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.8" stroke="currentColor" stroke-width="1.75"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.8" stroke="currentColor" stroke-width="1.75"/></svg>
    </button>
    <button class="mp-tab" data-i="2" aria-label="Focus">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="7.5" stroke="currentColor" stroke-width="1.75"/><circle cx="12" cy="12" r="2.8" fill="currentColor"/></svg>
    </button>
    <button class="mp-tab" data-i="3" aria-label="Tune">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M4 7H20M4 12H20M4 17H20" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/><circle cx="9" cy="7" r="2.1" fill="currentColor"/><circle cx="15" cy="12" r="2.1" fill="currentColor"/><circle cx="11" cy="17" r="2.1" fill="currentColor"/></svg>
    </button>
  </div>
</div>`,
    css: `
[data-theme="dark"] body { background: #040507; }
.mp-wrap {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
}
.mp-bar {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, 80px);
  padding: 10px;
  border-radius: 999px;
  background: linear-gradient(180deg, rgba(24,28,38,0.95) 0%, rgba(11,14,20,0.98) 100%);
  border: 1.2px solid rgba(255,255,255,0.11);
  box-shadow:
    0 28px 60px rgba(0,0,0,0.78),
    inset 0 1.5px 0 rgba(255,255,255,0.14),
    inset 0 -2px 4px rgba(0,0,0,0.65);
}
[data-theme="light"] .mp-bar {
  background: linear-gradient(180deg, #ffffff 0%, #eff3f8 100%);
  border-color: rgba(15,23,42,0.08);
  box-shadow: 0 16px 36px rgba(15,23,42,0.1), inset 0 1px 0 #fff;
}
.mp-thumb {
  position: absolute;
  top: 10px;
  left: 10px;
  width: 80px;
  height: 60px;
  border-radius: 999px;
  background: linear-gradient(180deg,
    color-mix(in srgb, var(--accent) 52%, rgba(96,175,255,0.48)) 0%,
    color-mix(in srgb, var(--accent) 46%, rgba(30,90,235,0.72)) 54%,
    rgba(14,36,92,0.86) 100%);
  border: 1.2px solid color-mix(in srgb, var(--accent) 68%, rgba(255,255,255,0.55));
  box-shadow:
    0 0 36px color-mix(in srgb, var(--accent) 50%, transparent),
    0 6px 18px rgba(0,0,0,0.55),
    inset 0 1.5px 2px rgba(255,255,255,0.78);
  pointer-events: none;
  will-change: transform;
}
.mp-flare {
  position: absolute;
  top: -8px;
  left: 50%;
  width: 48px;
  height: 16px;
  margin-left: -24px;
  border-radius: 50%;
  background: radial-gradient(ellipse at center, #ffffff 0%, color-mix(in srgb, var(--accent) 80%, transparent) 46%, transparent 76%);
  filter: blur(4px);
  opacity: 0.92;
  pointer-events: none;
}
.mp-tab {
  position: relative;
  z-index: 2;
  width: 80px;
  height: 60px;
  border: none;
  padding: 0;
  background: transparent;
  color: rgba(255,255,255,0.34);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 180ms ease;
}
[data-theme="light"] .mp-tab { color: rgba(15,23,42,0.42); }
.mp-tab:hover { color: rgba(255,255,255,0.82); }
[data-theme="light"] .mp-tab:hover { color: rgba(15,23,42,0.8); }
.mp-tab.active {
  color: #ffffff;
  filter: drop-shadow(0 0 8px rgba(255,255,255,0.55));
}
`,
    js: `
const wrap = document.getElementById('mpWrap');
const bar = document.getElementById('mpBar');
const thumb = document.getElementById('mpThumb');
const tabs = Array.from(bar.querySelectorAll('.mp-tab'));
const idle = FORMA.createIdleController(wrap, 2300);

const CELL = 80;
let active = 0;
const xS = new FORMA.Spring(0, { stiffness: 260, damping: 21 });
const magX = new FORMA.Spring(0, { stiffness: 240, damping: 20 });

function syncParams() { xS.stiffness = Number(FORMA.params.stiffness) || 260; }
syncParams();
FORMA.onUpdate(syncParams);

function select(idx) {
  active = idx;
  xS.set(idx * CELL);
  tabs.forEach((t, i) => t.classList.toggle('active', i === idx));
}
select(0);

tabs.forEach((t, i) => {
  t.addEventListener('pointerenter', () => { select(i); idle.markInput(); });
  t.addEventListener('click', () => { select(i); idle.markInput(); });
});
bar.addEventListener('pointermove', (e) => {
  const rect = bar.getBoundingClientRect();
  const rel = (e.clientX - rect.left - 10) / (CELL * 4);
  const idx = FORMA.clamp(Math.floor(rel * 4), 0, 3);
  if (idx !== active) select(idx);
  const cellCenter = (active + 0.5) / 4;
  magX.set(FORMA.clamp((rel - cellCenter) * 26, -8, 8));
  idle.markInput();
});
bar.addEventListener('pointerleave', () => magX.set(0));

let timer = 0.25;
FORMA.createLoop(({ dt }) => {
  if (idle.idle) {
    timer += dt;
    if (timer > 1.05) {
      timer = 0;
      select((active + 1) % tabs.length);
    }
  }
  const x = xS.step(dt);
  const mx = magX.step(dt);
  const stretch = 1 + Math.min(Math.abs(xS.velocity) / 860, 0.28);
  const squash = 1 / Math.sqrt(stretch);
  thumb.style.transform = 'translate3d(' + (x + mx).toFixed(2) + 'px,0,0) scaleX(' + stretch.toFixed(3) + ') scaleY(' + squash.toFixed(3) + ')';
});
`,
  },

  // 36. Rubber-Band Micro Slider
  {
    slug: 'motion-rubber-drawer',
    section: 'motion',
    group: 'instruments',
    titleZh: '橡皮筋阻尼微滑块',
    titleEn: 'Rubber-Band Micro Slider',
    summaryZh: '雕塑感纯白液态蓝橡皮筋滑动开关，拖越左右极限时触发 iOS 对数橡皮筋形变与高光回弹。',
    summaryEn: 'Sculptural liquid-blue rubber-band pill toggle with I/O glyphs and logarithmic over-drag stretch beyond either end.',
    tags: ['弹簧动画', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '进度填充色', labelEn: 'Fill Accent', type: 'color', defaultValue: '#2563eb' },
      { key: 'elasticity', labelZh: '橡皮筋弹性', labelEn: 'Rubber Constant', type: 'range', defaultValue: 0.55, min: 0.25, max: 0.9, step: 0.05 },
    ],
    designNotes: {
      intentZh: '以极简大号物理胶囊开关呈现液态蓝切换过渡与边界对数橡皮筋拉伸触感。',
      intentEn: 'Pairs a minimalist oversized pill toggle with glossy sapphire active fill and organic logarithmic boundary stretch.',
      useCasesZh: ['核心功能物理开关', '触控滑动确认', '移动端阻尼开关'],
      useCasesEn: ['Hero feature toggles', 'Tactile slide switches', 'Mobile rubber-band controls'],
      engineeringZh: ['点击或拖拽切换开关态，拖拽超出 0/1 边界时通过 FORMA.rubberBand 产生方向性胶囊拉伸与弹性归位。'],
      engineeringEn: ['Supports click and drag switching while applying FORMA.rubberBand horizontal stretch when pulled past limits.'],
    },
    html: `
<div class="rb-stage" id="rbStage">
  <div class="rb-pill" id="rbPill" role="switch" aria-checked="false">
    <div class="rb-bg-on" id="rbBgOn"></div>
    <span class="rb-glyph rb-g-on" aria-hidden="true"></span>
    <span class="rb-glyph rb-g-off" aria-hidden="true"></span>
    <div class="rb-thumb" id="rbThumb"></div>
  </div>
</div>`,
    css: `
.rb-stage {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
}
.rb-pill {
  position: relative;
  width: 226px;
  height: 106px;
  border-radius: 999px;
  background: linear-gradient(180deg, #e8eef6 0%, #f4f7fc 100%);
  border: 1.5px solid rgba(15,23,42,0.06);
  box-shadow:
    0 22px 48px rgba(15,23,42,0.09),
    inset 0 3px 9px rgba(15,23,42,0.08),
    inset 0 -2px 2px #ffffff;
  cursor: grab;
  touch-action: none;
  will-change: transform, box-shadow;
  transition: box-shadow 260ms ease, border-color 260ms ease;
}
.rb-pill:active { cursor: grabbing; }
[data-theme="dark"] .rb-pill {
  background: linear-gradient(180deg, #1a1e28 0%, #232836 100%);
  border-color: rgba(255,255,255,0.1);
  box-shadow: 0 18px 36px rgba(0,0,0,0.52), inset 0 2px 6px rgba(0,0,0,0.5);
}
.rb-pill.on {
  border-color: color-mix(in srgb, var(--accent) 75%, #ffffff);
  box-shadow:
    0 24px 54px color-mix(in srgb, var(--accent) 42%, transparent),
    0 8px 18px color-mix(in srgb, var(--accent) 26%, transparent),
    inset 0 1.5px 2px rgba(255,255,255,0.5);
}
.rb-bg-on {
  position: absolute;
  inset: 0;
  border-radius: 999px;
  background: linear-gradient(90deg,
    color-mix(in srgb, var(--accent) 52%, #7cc4ff) 0%,
    color-mix(in srgb, var(--accent) 88%, #3b82f6) 54%,
    color-mix(in srgb, var(--accent) 92%, #1d4ed8) 100%);
  box-shadow: inset 0 1.5px 2px rgba(255,255,255,0.55), inset 0 -3px 7px rgba(0,25,90,0.22);
  opacity: 0;
  pointer-events: none;
  will-change: opacity;
}
.rb-glyph {
  position: absolute;
  top: 50%;
  pointer-events: none;
  transition: opacity 200ms ease;
}
.rb-g-on {
  left: 44px;
  width: 2.8px;
  height: 20px;
  margin-top: -10px;
  border-radius: 99px;
  background: rgba(255,255,255,0.92);
  opacity: 0;
}
.rb-pill.on .rb-g-on { opacity: 1; }
.rb-g-off {
  right: 38px;
  width: 16px;
  height: 16px;
  margin-top: -8px;
  border-radius: 50%;
  border: 2px solid rgba(15,23,42,0.2);
  opacity: 0.9;
}
[data-theme="dark"] .rb-g-off { border-color: rgba(255,255,255,0.28); }
.rb-pill.on .rb-g-off { opacity: 0; }
.rb-thumb {
  position: absolute;
  top: 10px;
  left: 10px;
  width: 86px;
  height: 86px;
  border-radius: 50%;
  background: radial-gradient(circle at 38% 30%, #ffffff 0%, #f6f9fd 68%, #e5ecf6 100%);
  box-shadow:
    0 10px 26px rgba(15,23,42,0.16),
    0 3px 8px rgba(15,23,42,0.08),
    inset 0 2.5px 3px #ffffff;
  pointer-events: none;
  will-change: transform;
}
`,
    js: `
const rbStage = document.getElementById('rbStage');
const pill = document.getElementById('rbPill');
const bgOn = document.getElementById('rbBgOn');
const thumb = document.getElementById('rbThumb');
const idle = FORMA.createIdleController(rbStage, 2600);

let isOn = false;
const posS = new FORMA.Spring(0, { stiffness: 300, damping: 23 });
const overS = new FORMA.Spring(0, { stiffness: 260, damping: 17 });
const thumbStretch = new FORMA.Spring(1, { stiffness: 360, damping: 20 });

function setOn(val) {
  isOn = val;
  pill.classList.toggle('on', val);
  pill.setAttribute('aria-checked', String(val));
  posS.set(val ? 1 : 0);
  overS.impulse(val ? 145 : -145);
  thumbStretch.impulse(1.9);
}

let dragging = false, startX = 0, startPos = 0, moved = false;
pill.addEventListener('pointerenter', (e) => {
  const r = pill.getBoundingClientRect();
  const rightSide = e.clientX > r.left + r.width * 0.5;
  if (rightSide && !isOn) {
    setOn(true);
    idle.markInput();
  }
});
pill.addEventListener('pointerdown', (e) => {
  dragging = true;
  moved = false;
  startX = e.clientX;
  startPos = posS.target;
  pill.setPointerCapture(e.pointerId);
  idle.markInput();
});
pill.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const dx = e.clientX - startX;
  if (Math.abs(dx) > 12) moved = true;
  if (!moved) return;
  const raw = startPos + dx / 120;
  posS.set(FORMA.clamp(raw, 0, 1));
  const k = Number(FORMA.params.elasticity) || 0.55;
  if (raw < 0) overS.set(FORMA.rubberBand(raw * 100, 100, k));
  else if (raw > 1) overS.set(FORMA.rubberBand((raw - 1) * 100, 100, k));
  else overS.set(0);
  idle.markInput();
});
pill.addEventListener('pointerup', () => {
  if (!dragging) return;
  dragging = false;
  overS.set(0);
  if (!moved) setOn(!isOn);
  else setOn(posS.target >= 0.5);
});
pill.addEventListener('pointercancel', () => { dragging = false; overS.set(0); });

let demoT = 0;
FORMA.createLoop(({ dt }) => {
  if (idle.idle) {
    demoT += dt;
    if (demoT > 2.2 && demoT < 4.2 && !isOn) {
      setOn(true);
    } else if (demoT >= 4.2 && isOn) {
      setOn(false);
    } else if (demoT >= 5.6) {
      demoT = 0;
    }
  } else {
    demoT = 0;
  }

  const p = FORMA.clamp(posS.step(dt), 0, 1);
  const ov = overS.step(dt);
  const ts = FORMA.clamp(thumbStretch.step(dt), 0.92, 1.2);

  bgOn.style.opacity = p.toFixed(3);
  const travel = 226 - 86 - 20;
  const velStretch = 1 + Math.min(Math.abs(posS.velocity) / 20, 0.2);
  const sxThumb = Math.max(velStretch, ts);
  const syThumb = 1 / Math.sqrt(sxThumb);
  thumb.style.transform = 'translate3d(' + (p * travel).toFixed(2) + 'px,0,0) scaleX(' + sxThumb.toFixed(3) + ') scaleY(' + syThumb.toFixed(3) + ')';

  const stretch = 1 + Math.abs(ov) / 210;
  const squash = 1 / Math.sqrt(stretch);
  pill.style.transform = 'translate3d(' + (ov * 0.46).toFixed(2) + 'px,0,0) scaleX(' + stretch.toFixed(3) + ') scaleY(' + squash.toFixed(3) + ')';
});
`,
  },

  // 37. Optical Physics Pluck Strings
  {
    slug: 'motion-pluck-strings',
    section: 'motion',
    group: 'instruments',
    titleZh: '光学物理拨弦',
    titleEn: 'Optical Physics Pluck Strings',
    summaryZh: '7 根无框暗夜光学琴弦，蓝宝石光球或光标扫过瞬间触发真实阻尼简谐拨弦振动与多层光学余辉。',
    summaryEn: '7 frameless obsidian luminous harp strings on HiDPI Canvas plucked by a glowing cyan plectrum orb or cursor with damped harmonic resonance.',
    tags: ['光学材质', '暗黑质感', '弹簧动画'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '光学弦色', labelEn: 'String Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'tension', labelZh: '琴弦张力', labelEn: 'Tension', type: 'range', defaultValue: 500, min: 260, max: 820, step: 20 },
      { key: 'damping', labelZh: '余振衰减', labelEn: 'Decay Damping', type: 'range', defaultValue: 5.5, min: 2.5, max: 16, step: 0.5 },
    ],
    designNotes: {
      intentZh: '去除外框干扰，让 7 根悬浮光学琴弦与发光拨片光球直接在纯黑舞台上奏出优雅简谐物理波纹。',
      intentEn: 'Frameless 7-string optical harp on pure obsidian where a glowing plectrum orb excites harmonic string resonances.',
      useCasesZh: ['音频合成器可视化', '创意品牌互动背景', '物理引擎演示'],
      useCasesEn: ['Audio synth visualizers', 'Creative hero interactions', 'Physics showcases'],
      engineeringZh: ['在 HiDPI 2D Canvas 中精确检测指针或光球穿弦瞬间，为对应琴弦注入简谐冲量与多层蓝白光晕衰减。'],
      engineeringEn: ['Detects exact string crossings on HiDPI 2D Canvas from pointer or orb sweeps to inject harmonic impulses and layered bloom.'],
    },
    html: `
<div class="ps-stage" id="psStage">
  <canvas class="ps-canvas" id="psCanvas"></canvas>
</div>`,
    css: `
[data-theme="dark"] body { background: #050608; }
.ps-stage {
  width: 600px;
  height: 340px;
  max-width: 96vw;
  max-height: 94vh;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: ns-resize;
  touch-action: none;
  user-select: none;
}
.ps-canvas {
  width: 100%;
  height: 100%;
  display: block;
}
`,
    js: `
const psStage = document.getElementById('psStage');
const canvas = document.getElementById('psCanvas');
const ctx = canvas.getContext('2d');
const idle = FORMA.createIdleController(psStage, 2300);

const W = 600;
const H = 340;
const DPR = Math.min(window.devicePixelRatio || 1, 2);
canvas.width = W * DPR;
canvas.height = H * DPR;
ctx.scale(DPR, DPR);

function hexToRgb(hex) {
  const h = (hex || '#38bdf8').replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

const COUNT = 7;
const X1 = 44;
const X2 = W - 44;
const strings = Array.from({ length: COUNT }, (_, i) => ({
  baseY: 42 + i * 42.5,
  cx: W * 0.5,
  amp: new FORMA.Spring(0, { stiffness: 480 + i * 32, damping: 5.5 }),
  energy: 0,
}));

function syncParams() {
  const t = Number(FORMA.params.tension) || 500;
  const d = Number(FORMA.params.damping) || 5.5;
  strings.forEach((s, i) => {
    s.amp.stiffness = t + i * 32;
    s.amp.damping = d;
  });
}
syncParams();
FORMA.onUpdate(syncParams);

function pluck(s, x, dir, force) {
  s.cx = FORMA.clamp(x, X1 + 70, X2 - 70);
  s.amp.impulse(dir * force);
  s.energy = 1;
}

let orbX = W * 0.5;
let orbY = 170;
let orbVis = 1;
let lastPtrY = null;

psStage.addEventListener('pointermove', (e) => {
  const r = canvas.getBoundingClientRect();
  const x = ((e.clientX - r.left) / r.width) * W;
  const y = ((e.clientY - r.top) / r.height) * H;
  orbX = x;
  orbY = y;
  orbVis = 1;
  if (lastPtrY !== null) {
    strings.forEach((s) => {
      if ((lastPtrY < s.baseY && y >= s.baseY) || (lastPtrY > s.baseY && y <= s.baseY)) {
        pluck(s, x, y > lastPtrY ? 1 : -1, 560);
      }
    });
  } else {
    // Immediate subtle strum near entry
    strings.forEach((s) => {
      if (Math.abs(s.baseY - y) < 48) pluck(s, x, 1, 380);
    });
  }
  lastPtrY = y;
  idle.markInput();
});
psStage.addEventListener('pointerleave', () => { lastPtrY = null; });
psStage.addEventListener('pointerdown', (e) => {
  const r = canvas.getBoundingClientRect();
  const x = ((e.clientX - r.left) / r.width) * W;
  strings.forEach((s, i) => setTimeout(() => pluck(s, x, i % 2 === 0 ? 1 : -1, 520), i * 42));
  idle.markInput();
});

let prevOrbY = 20;
FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle) {
    const cyc = (elapsed * 0.52) % 2;
    let oy;
    let vis = 1;
    if (cyc < 0.74) {
      oy = 20 + (cyc / 0.74) * (H - 40);
    } else if (cyc < 1.0) {
      oy = H - 20;
      vis = 0;
    } else if (cyc < 1.74) {
      oy = (H - 20) - ((cyc - 1.0) / 0.74) * (H - 40);
    } else {
      oy = 20;
      vis = 0;
    }
    if (vis > 0.5) {
      strings.forEach((s) => {
        if ((prevOrbY < s.baseY && oy >= s.baseY) || (prevOrbY > s.baseY && oy <= s.baseY)) {
          pluck(s, W * 0.5, oy > prevOrbY ? 1 : -1, 460);
        }
      });
    }
    prevOrbY = oy;
    orbX = W * 0.5;
    orbY = oy;
    orbVis = vis;
  }

  const rgb = hexToRgb(FORMA.params.accent || '#38bdf8');
  const isLight = FORMA.theme === 'light';

  ctx.clearRect(0, 0, W, H);

  // Subtle vertical center reticle guide
  ctx.strokeStyle = isLight ? 'rgba(15,23,42,0.06)' : 'rgba(255,255,255,0.045)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(W * 0.5, 16);
  ctx.lineTo(W * 0.5, H - 16);
  ctx.stroke();

  // Render 7 strings
  for (let i = 0; i < strings.length; i++) {
    const s = strings[i];
    const dy = s.amp.step(dt);
    s.energy = Math.max(0, s.energy - dt * 0.68);
    const e = s.energy;

    if (e > 0.03) {
      // Hairline sapphire optical bloom
      ctx.save();
      ctx.shadowColor = 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',0.92)';
      ctx.shadowBlur = 9 * e;
      ctx.strokeStyle = 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',' + (e * 0.55).toFixed(3) + ')';
      ctx.lineWidth = 1.4 + e * 1.1;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(X1, s.baseY);
      ctx.quadraticCurveTo(s.cx, s.baseY + dy, X2, s.baseY);
      ctx.stroke();

      // Crisp inner optical core
      ctx.shadowBlur = 4 * e;
      ctx.strokeStyle = 'rgba(' + Math.round(FORMA.lerp(rgb.r, 232, e * 0.68)) + ',' + Math.round(FORMA.lerp(rgb.g, 248, e * 0.74)) + ',255,' + (0.3 + e * 0.7).toFixed(3) + ')';
      ctx.lineWidth = 0.9 + e * 0.55;
      ctx.stroke();
      ctx.restore();
    } else {
      ctx.strokeStyle = isLight ? 'rgba(15,23,42,0.14)' : 'rgba(255,255,255,0.13)';
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(X1, s.baseY);
      ctx.quadraticCurveTo(s.cx, s.baseY + dy, X2, s.baseY);
      ctx.stroke();
    }

    // Left & right machined anchor pins
    const pinCol = e > 0.05
      ? 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',' + (0.45 + e * 0.55).toFixed(3) + ')'
      : (isLight ? 'rgba(15,23,42,0.24)' : 'rgba(255,255,255,0.24)');
    ctx.fillStyle = pinCol;
    ctx.beginPath();
    ctx.arc(X1, s.baseY, 1.8, 0, Math.PI * 2);
    ctx.arc(X2, s.baseY, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }

  // Glowing plectrum orb
  if (orbVis > 0.02) {
    const og = ctx.createRadialGradient(orbX, orbY, 0.8, orbX, orbY, 14);
    og.addColorStop(0, 'rgba(255,255,255,' + orbVis.toFixed(2) + ')');
    og.addColorStop(0.28, 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',' + (orbVis * 0.88).toFixed(2) + ')');
    og.addColorStop(1, 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',0)');
    ctx.fillStyle = og;
    ctx.beginPath();
    ctx.arc(orbX, orbY, 14, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(orbX, orbY, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
});
`,
  },

  // 38. Physical Mechanical Toggle
  {
    slug: 'motion-tactile-switch',
    section: 'motion',
    group: 'instruments',
    titleZh: '物理微阻尼机械按压开关',
    titleEn: 'Physical Mechanical Toggle',
    summaryZh: '纯白工业级精密方形物理电源按压开关，配备四角微螺钉底座、下沉键帽与蓝宝石顶部状态 LED。',
    summaryEn: 'Ceramic-white machined square power toggle switch with corner micro-screws, physical keycap travel, and glowing sapphire LED.',
    tags: ['极简硬件', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '通电 LED 色', labelEn: 'LED Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'stiffness', labelZh: '按压回弹刚度', labelEn: 'Switch Spring', type: 'range', defaultValue: 340, min: 180, max: 520, step: 20 },
    ],
    designNotes: {
      intentZh: '还原 Dieter Rams 与工业精密仪器的纯白方形按压电源开关，以顶部蓝宝石 LED 光晕与微下沉手感传达通断状态。',
      intentEn: 'Channels Dieter Rams ceramic hardware with a recessed square chassis, micro-screw details, and luminous sapphire LED.',
      useCasesZh: ['设备电源控制', '硬件仿真界面', '系统模式开关'],
      useCasesEn: ['Power switches', 'Hardware emulators', 'System mode toggles'],
      engineeringZh: ['以单轴阻尼 Spring 驱动方形键帽垂直下沉与顶部蓝宝石 LED 漫反射光晕强度。'],
      engineeringEn: ['Drives physical keycap travel, shadow depth, and top sapphire LED diffusion bloom via Spring physics.'],
    },
    html: `
<div class="rk-stage" id="rkStage">
  <div class="rk-housing" id="rkHousing" role="switch" aria-checked="false">
    <i class="rk-sc rk-sc-tl"></i><i class="rk-sc rk-sc-tr"></i>
    <i class="rk-sc rk-sc-bl"></i><i class="rk-sc rk-sc-br"></i>
    <div class="rk-well">
      <div class="rk-cap" id="rkCap">
        <div class="rk-led-bloom" id="rkBloom"></div>
        <span class="rk-led" id="rkLed"></span>
        <svg class="rk-ico" viewBox="0 0 28 28" width="38" height="38" fill="none">
          <path d="M14 5.5V13.5" stroke="currentColor" stroke-width="1.95" stroke-linecap="round"/>
          <path d="M9.4 8.2C7.3 9.7 6 12.1 6 14.8C6 19.2 9.6 22.8 14 22.8C18.4 22.8 22 19.2 22 14.8C22 12.1 20.7 9.7 18.6 8.2" stroke="currentColor" stroke-width="1.95" stroke-linecap="round"/>
        </svg>
        <span class="rk-lbl mono" id="rkState">POWER · STANDBY</span>
      </div>
    </div>
  </div>
</div>`,
    css: `
:root:not([data-theme="dark"]) body, [data-theme="light"] body { background: #f8f9fb; }
.rk-stage {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
}
.rk-housing {
  position: relative;
  width: 236px;
  height: 236px;
  padding: 24px;
  border-radius: 44px;
  background: linear-gradient(180deg, #eef2f8 0%, #d8e0ec 100%);
  border: 1.2px solid rgba(15,23,42,0.065);
  box-shadow:
    0 28px 60px rgba(15,23,42,0.125),
    0 8px 20px rgba(15,23,42,0.06),
    inset 0 2.5px 2px #ffffff,
    inset 0 -4px 8px rgba(15,23,42,0.06);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
[data-theme="dark"] .rk-housing {
  background: linear-gradient(180deg, #1d212b 0%, #12151c 100%);
  border-color: rgba(255,255,255,0.1);
  box-shadow: 0 24px 48px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.12);
}
.rk-sc {
  position: absolute;
  width: 5.5px;
  height: 5.5px;
  border-radius: 50%;
  background: rgba(15,23,42,0.18);
  box-shadow: 0 1px 0 rgba(255,255,255,0.85);
  pointer-events: none;
}
[data-theme="dark"] .rk-sc { background: rgba(255,255,255,0.14); box-shadow: none; }
.rk-sc-tl { top: 17px; left: 17px; }
.rk-sc-tr { top: 17px; right: 17px; }
.rk-sc-bl { bottom: 17px; left: 17px; }
.rk-sc-br { bottom: 17px; right: 17px; }
.rk-well {
  width: 100%;
  height: 100%;
  padding: 7px;
  border-radius: 30px;
  background: linear-gradient(180deg, #cbd4e1 0%, #e3e9f2 100%);
  box-shadow: inset 0 4px 10px rgba(15,23,42,0.19), 0 1.5px 0 rgba(255,255,255,0.92);
  display: flex;
  align-items: center;
  justify-content: center;
}
[data-theme="dark"] .rk-well {
  background: #080a0e;
  box-shadow: inset 0 3px 8px rgba(0,0,0,0.8);
}
.rk-cap {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 24px;
  background: linear-gradient(180deg, #ffffff 0%, #f1f5fb 72%, #e6ecf5 100%);
  border: 1.2px solid rgba(255,255,255,0.94);
  box-shadow:
    0 8px 16px rgba(15,23,42,0.14),
    0 3px 6px rgba(15,23,42,0.08),
    inset 0 2.5px 2px #ffffff,
    inset 0 -4px 8px rgba(15,23,42,0.05);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 18px 10px 16px;
  overflow: hidden;
  will-change: transform, box-shadow;
  transition: box-shadow 220ms ease, background 220ms ease;
}
[data-theme="dark"] .rk-cap {
  background: linear-gradient(180deg, #272c38 0%, #1a1e27 100%);
  border-color: rgba(255,255,255,0.12);
  box-shadow: 0 6px 12px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.16);
}
.rk-housing.on .rk-cap {
  background: linear-gradient(180deg, #f8fbff 0%, #eef4fc 76%, #e4ecf6 100%);
  box-shadow:
    0 2px 6px rgba(15,23,42,0.1),
    inset 0 3px 8px rgba(15,23,42,0.09),
    inset 0 0 20px color-mix(in srgb, var(--accent) 16%, transparent);
}
[data-theme="dark"] .rk-housing.on .rk-cap {
  background: linear-gradient(180deg, #212633 0%, #151923 100%);
  box-shadow: inset 0 3px 8px rgba(0,0,0,0.6), inset 0 0 16px color-mix(in srgb, var(--accent) 18%, transparent);
}
.rk-led-bloom {
  position: absolute;
  top: -14px;
  left: 50%;
  width: 96px;
  height: 66px;
  margin-left: -48px;
  border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 62%, transparent) 0%, transparent 72%);
  filter: blur(11px);
  opacity: 0;
  pointer-events: none;
  will-change: opacity;
}
.rk-led {
  position: relative;
  z-index: 2;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: rgba(15,23,42,0.26);
  transition: background 200ms ease, box-shadow 200ms ease;
}
[data-theme="dark"] .rk-led { background: rgba(255,255,255,0.22); }
.rk-housing.on .rk-led {
  background: var(--accent);
  box-shadow: 0 0 5px #ffffff, 0 0 14px 3px var(--accent), 0 0 28px 6px color-mix(in srgb, var(--accent) 68%, transparent);
}
.rk-ico {
  position: relative;
  z-index: 2;
  color: #94a3b8;
  transition: color 200ms ease, filter 200ms ease;
}
.rk-housing.on .rk-ico {
  color: #0f172a;
  filter: drop-shadow(0 1px 3px rgba(15,23,42,0.12));
}
[data-theme="dark"] .rk-housing.on .rk-ico { color: #f8fafc; }
.rk-lbl {
  position: relative;
  z-index: 2;
  font-size: 9.5px;
  font-weight: 600;
  letter-spacing: 0.11em;
  color: rgba(15,23,42,0.36);
  transition: color 200ms ease;
}
[data-theme="dark"] .rk-lbl { color: rgba(255,255,255,0.36); }
.rk-housing.on .rk-lbl { color: rgba(15,23,42,0.72); }
[data-theme="dark"] .rk-housing.on .rk-lbl { color: rgba(255,255,255,0.8); }
`,
    js: `
const housing = document.getElementById('rkHousing');
const cap = document.getElementById('rkCap');
const bloom = document.getElementById('rkBloom');
const stateEl = document.getElementById('rkState');
const idle = FORMA.createIdleController(housing, 2400);

let isOn = false;
const pressS = new FORMA.Spring(0, { stiffness: 340, damping: 22 });
const glowS = new FORMA.Spring(0, { stiffness: 180, damping: 20 });

function syncParams() { pressS.stiffness = Number(FORMA.params.stiffness) || 340; }
syncParams();
FORMA.onUpdate(syncParams);

function setOn(v) {
  isOn = v;
  housing.classList.toggle('on', v);
  housing.setAttribute('aria-checked', String(v));
  pressS.set(v ? 1 : 0);
  pressS.impulse(v ? 2.6 : -1.5);
  glowS.set(v ? 1 : 0);
  stateEl.textContent = v ? 'POWER · ACTIVE' : 'POWER · STANDBY';
}

housing.addEventListener('pointerenter', () => {
  if (!isOn) {
    setOn(true);
    idle.markInput();
  }
});
housing.addEventListener('pointerdown', () => {
  pressS.set(1.38);
  idle.markInput();
});
housing.addEventListener('click', () => {
  setOn(!isOn);
  idle.markInput();
});

let demoT = 0;
FORMA.createLoop(({ dt }) => {
  if (idle.idle) {
    demoT += dt;
    if (demoT > 2.35 && !isOn && demoT < 4.5) {
      setOn(true);
    } else if (demoT >= 4.7) {
      setOn(false);
      demoT = 0;
    }
  } else {
    demoT = 0;
  }

  const p = pressS.step(dt);
  const g = FORMA.clamp(glowS.step(dt), 0, 1);
  const sc = 1 - FORMA.clamp(p, -0.1, 1.5) * 0.028;
  const ty = FORMA.clamp(p, -0.1, 1.5) * 3.0;
  cap.style.transform = 'translate3d(0,' + ty.toFixed(2) + 'px,0) scale(' + sc.toFixed(4) + ')';
  bloom.style.opacity = (g * 0.95).toFixed(3);
});
`,
  },

  // 39. Precision Detent Stepper
  {
    slug: 'motion-detent-stepper',
    section: 'motion',
    group: 'instruments',
    titleZh: '微顿感精密数字步进器',
    titleEn: 'Precision Detent Stepper',
    summaryZh: '暗黑阳极铝微顿感步进胶囊，左右圆形按键触发蓝宝石光环点亮，中央数显窗配底部微游标刻度。',
    summaryEn: 'Dark anodized precision stepper capsule with glowing sapphire circular buttons, tabular rolling display, and micro-tick vernier.',
    tags: ['暗黑质感', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '刻度高亮色', labelEn: 'Tick Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'step', labelZh: '单次步长', labelEn: 'Step Size', type: 'range', defaultValue: 1, min: 0.25, max: 2, step: 0.25 },
    ],
    designNotes: {
      intentZh: '将工业精密数字步进器收敛为暗夜金属胶囊：左右按键按下点亮蓝宝石环光，中央凹陷数显窗呈现顿挫跳变。',
      intentEn: 'Distills a tactile digital stepper into a dark titanium capsule with luminous button rings and micro-vernier ticks.',
      useCasesZh: ['专业音视频参数调节', '温控与精密仪表输入', '工程参数表单'],
      useCasesEn: ['Pro audio/video controls', 'Thermostat & instrument tuning', 'Engineering forms'],
      engineeringZh: ['单次步进触发胶囊横向弹性反冲、按键蓝宝石瞬态余辉与等宽数值滚动过渡。'],
      engineeringEn: ['Triggers directional capsule recoil, button sapphire halo decay, and crisp vertical numeral transitions.'],
    },
    html: `
<div class="ds-stage" id="dsStage">
  <div class="ds-shell" id="dsBox">
    <div class="ds-glow" id="dsGlow"></div>
    <button class="ds-btn" id="dsDown" aria-label="Step down">
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M4 9H14" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>
    </button>
    <div class="ds-center">
      <div class="ds-win" id="dsWin">
        <span class="ds-val mono" id="dsVal">22</span>
      </div>
      <div class="ds-dots" id="dsDots"><i></i><i></i><i></i><i class="c"></i><i></i><i></i><i></i></div>
    </div>
    <button class="ds-btn" id="dsUp" aria-label="Step up">
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 4V14M4 9H14" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>
    </button>
  </div>
</div>`,
    css: `
[data-theme="dark"] body { background: #050608; }
.ds-stage {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
}
.ds-shell {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 999px;
  background: linear-gradient(180deg, #1b202b 0%, #0d1017 100%);
  border: 1.2px solid rgba(255,255,255,0.11);
  box-shadow:
    0 28px 60px rgba(0,0,0,0.78),
    inset 0 1.5px 0 rgba(255,255,255,0.14),
    inset 0 -3px 6px rgba(0,0,0,0.65);
  will-change: transform;
}
[data-theme="light"] .ds-shell {
  background: linear-gradient(180deg, #ffffff 0%, #eef2f7 100%);
  border-color: rgba(15,23,42,0.1);
  box-shadow: 0 18px 36px rgba(15,23,42,0.12);
}
.ds-glow {
  position: absolute;
  inset: -24px;
  border-radius: 999px;
  background: radial-gradient(ellipse at center, color-mix(in srgb, var(--accent) 32%, transparent) 0%, transparent 72%);
  filter: blur(22px);
  opacity: 0.28;
  pointer-events: none;
  will-change: opacity;
}
.ds-btn {
  position: relative;
  z-index: 2;
  width: 68px;
  height: 68px;
  border-radius: 50%;
  border: 1.2px solid rgba(255,255,255,0.11);
  background: radial-gradient(circle at 38% 30%, #282e3b 0%, #141822 76%);
  color: rgba(255,255,255,0.62);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 6px 16px rgba(0,0,0,0.6), inset 0 1.5px 0 rgba(255,255,255,0.15);
  transition: transform 110ms ease, border-color 180ms ease, color 180ms ease, box-shadow 180ms ease, background 180ms ease;
}
[data-theme="light"] .ds-btn {
  background: linear-gradient(180deg, #ffffff, #e6ebf2);
  border-color: rgba(15,23,42,0.1);
  color: #475569;
  box-shadow: 0 3px 8px rgba(15,23,42,0.1);
}
.ds-btn:hover,
.ds-btn.lit {
  color: #e8f8ff;
  border-color: color-mix(in srgb, var(--accent) 88%, #ffffff);
  background: radial-gradient(circle at 50% 45%, color-mix(in srgb, var(--accent) 38%, #182538) 0%, #0f1624 100%);
  box-shadow:
    0 0 26px color-mix(in srgb, var(--accent) 56%, transparent),
    inset 0 0 14px color-mix(in srgb, var(--accent) 40%, transparent);
}
.ds-btn.lit { transform: scale(0.94); }
.ds-center {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}
.ds-win {
  min-width: 108px;
  height: 56px;
  padding: 0 20px;
  border-radius: 15px;
  background: #07090e;
  border: 1.2px solid rgba(255,255,255,0.08);
  box-shadow: inset 0 3px 10px rgba(0,0,0,0.88);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  transition: border-color 200ms ease, box-shadow 200ms ease;
}
[data-theme="light"] .ds-win {
  background: #f1f5f9;
  border-color: rgba(15,23,42,0.1);
  box-shadow: inset 0 2px 5px rgba(15,23,42,0.08);
}
.ds-win.lit {
  border-color: color-mix(in srgb, var(--accent) 54%, rgba(255,255,255,0.14));
  box-shadow: inset 0 3px 10px rgba(0,0,0,0.88), 0 0 18px color-mix(in srgb, var(--accent) 30%, transparent);
}
.ds-val {
  font-size: 32px;
  font-weight: 600;
  color: #f8fafc;
  letter-spacing: -0.02em;
  line-height: 1;
  font-variant-numeric: tabular-nums;
  will-change: transform;
}
[data-theme="light"] .ds-val { color: #0f172a; }
.ds-dots {
  display: flex;
  align-items: center;
  gap: 7px;
}
.ds-dots i {
  width: 2px;
  height: 4px;
  border-radius: 1px;
  background: rgba(255,255,255,0.18);
}
[data-theme="light"] .ds-dots i { background: rgba(15,23,42,0.16); }
.ds-dots i.c {
  width: 2.8px;
  height: 7px;
  background: var(--accent);
  box-shadow: 0 0 8px var(--accent);
}
`,
    js: `
const box = document.getElementById('dsBox');
const glow = document.getElementById('dsGlow');
const win = document.getElementById('dsWin');
const valEl = document.getElementById('dsVal');
const downBtn = document.getElementById('dsDown');
const upBtn = document.getElementById('dsUp');
const idle = FORMA.createIdleController(box, 2300);

let targetVal = 22;
const recoil = new FORMA.Spring(0, { stiffness: 380, damping: 21 });
const popY = new FORMA.Spring(0, { stiffness: 340, damping: 21 });
let flash = 0;
let btnTimer = null;

function formatVal(v) {
  const st = Number(FORMA.params.step) || 1;
  return Number.isInteger(st) ? String(Math.round(v)) : v.toFixed(2);
}

function nudge(dir) {
  const st = Number(FORMA.params.step) || 1;
  targetVal = FORMA.clamp(Math.round((targetVal + dir * st) * 100) / 100, 0, 99);
  valEl.textContent = formatVal(targetVal);
  recoil.impulse(dir * 125);
  popY.snap(dir * 10);
  popY.set(0);
  flash = 1;

  downBtn.classList.remove('lit');
  upBtn.classList.remove('lit');
  const activeBtn = dir > 0 ? upBtn : downBtn;
  activeBtn.classList.add('lit');
  win.classList.add('lit');
  clearTimeout(btnTimer);
  btnTimer = setTimeout(() => {
    activeBtn.classList.remove('lit');
    win.classList.remove('lit');
  }, 540);
}

downBtn.addEventListener('click', (e) => { e.stopPropagation(); nudge(-1); idle.markInput(); });
upBtn.addEventListener('click', (e) => { e.stopPropagation(); nudge(1); idle.markInput(); });
box.addEventListener('pointermove', (e) => {
  const r = box.getBoundingClientRect();
  const isRight = e.clientX >= r.left + r.width * 0.5;
  upBtn.classList.toggle('lit', isRight);
  downBtn.classList.toggle('lit', !isRight);
  win.classList.add('lit');
  flash = Math.max(flash, 0.72);
  idle.markInput();
});
box.addEventListener('pointerleave', () => {
  upBtn.classList.remove('lit');
  downBtn.classList.remove('lit');
  win.classList.remove('lit');
});
box.addEventListener('click', (e) => {
  const r = box.getBoundingClientRect();
  nudge(e.clientX >= r.left + r.width * 0.5 ? 1 : -1);
  idle.markInput();
});

const demoSeq = [1, 1, 1, -1, -1, -1];
let seqIdx = 0;
let timer = 0.25;
FORMA.createLoop(({ dt }) => {
  if (idle.idle) {
    timer += dt;
    if (timer > 0.95) {
      timer = 0;
      nudge(demoSeq[seqIdx % demoSeq.length]);
      seqIdx++;
    }
  }
  flash = Math.max(0, flash - dt * 1.5);
  const rx = recoil.step(dt);
  const py = popY.step(dt);
  box.style.transform = 'translate3d(' + rx.toFixed(2) + 'px, 0, 0)';
  valEl.style.transform = 'translate3d(0,' + py.toFixed(2) + 'px,0)';
  glow.style.opacity = (0.22 + flash * 0.72).toFixed(3);
});
`,
  },

  // 40. Hold-to-Confirm Glass Pill
  {
    slug: 'motion-hold-confirm',
    section: 'motion',
    group: 'instruments',
    titleZh: '液态玻璃长按确认键',
    titleEn: 'Hold-to-Confirm Glass Pill',
    summaryZh: '悬浮冰蓝液态玻璃长按部署胶囊，默认显示 Hold to Deploy，充能时冰蓝液面推进并沿上下边缘运行双高光彗星，满格跃迁为 Deployed · LIVE。',
    summaryEn: 'Translucent ice-blue Liquid Glass press-and-hold deploy capsule transitioning from Hold to Deploy with dual perimeter comets into Deployed · LIVE.',
    tags: ['微交互', '液态玻璃'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '充能填充色', labelEn: 'Fill Color', type: 'color', defaultValue: '#2563eb' },
      { key: 'duration', labelZh: '长按时长', labelEn: 'Hold Duration', type: 'range', defaultValue: 1.4, min: 0.7, max: 2.6, step: 0.1, unit: 's' },
    ],
    designNotes: {
      intentZh: '以通透冰蓝液态玻璃胶囊、内部渐进液面与沿跑道上下边缘疾驰的光学彗星节点，赋予关键部署仪式感。',
      intentEn: 'Combines translucent Liquid Glass fill, real-time percentage, and dual orbiting perimeter specular comets into a high-trust confirm pill.',
      useCasesZh: ['生产环境部署确认', '金融转账确认', '关键配置锁定'],
      useCasesEn: ['Production deploys', 'Payment confirmation', 'Critical state locks'],
      engineeringZh: ['利用 SVG 跑道路径的 getPointAtLength 实时定位沿胶囊边缘环绕的双蓝宝石高光彗星与外扩光环。'],
      engineeringEn: ['Samples SVG stadium path coordinates via getPointAtLength to orbit paired luminous specular comets smoothly along the border.'],
    },
    html: `
<div class="hc-stage" id="hcStage">
  <div class="hc-aura" id="hcAura"></div>
  <div class="hc-ripple" id="hcRipple"></div>
  <button class="hc-pill" id="hcPill">
    <span class="hc-fill-clip"><span class="hc-fill" id="hcFill"></span></span>
    <svg class="hc-rim-svg" viewBox="0 0 368 82" width="368" height="82">
      <defs>
        <filter id="hcGlow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2.8" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      <path id="hcPerimeter" d="M41 2 H327 A39 39 0 0 1 327 80 H41 A39 39 0 0 1 41 2 Z" fill="none" stroke="rgba(15,23,42,0.08)" stroke-width="1.5"/>
      <path id="hcTrace1" d="M41 2 H327 A39 39 0 0 1 327 80 H41 A39 39 0 0 1 41 2 Z" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round" filter="url(#hcGlow)"/>
      <path id="hcTrace2" d="M41 2 H327 A39 39 0 0 1 327 80 H41 A39 39 0 0 1 41 2 Z" fill="none" stroke="#38bdf8" stroke-width="2.0" stroke-linecap="round" filter="url(#hcGlow)"/>
      <circle id="hcCometHalo1" cx="41" cy="2" r="9" fill="var(--accent)" opacity="0" filter="url(#hcGlow)"/>
      <circle id="hcComet1" cx="41" cy="2" r="4" fill="#ffffff" stroke="var(--accent)" stroke-width="1.8" opacity="0"/>
      <circle id="hcCometHalo2" cx="327" cy="80" r="9" fill="#38bdf8" opacity="0" filter="url(#hcGlow)"/>
      <circle id="hcComet2" cx="327" cy="80" r="3.6" fill="#ffffff" stroke="#38bdf8" stroke-width="1.6" opacity="0"/>
    </svg>
    <span class="hc-content">
      <span class="hc-left">
        <span class="hc-ico" id="hcIco">
          <svg class="hc-ico-spin" viewBox="0 0 24 24" width="20" height="20" fill="none">
            <circle cx="12" cy="12" r="6.5" stroke="currentColor" stroke-width="2.1"/>
            <circle cx="12" cy="12" r="2.3" fill="currentColor"/>
          </svg>
          <svg class="hc-ico-ok" viewBox="0 0 24 24" width="18" height="18" fill="none">
            <path d="M5.5 12.5L10 17L18.5 8" stroke="#ffffff" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </span>
        <span class="hc-label" id="hcLabel">Hold to Deploy</span>
      </span>
      <span class="hc-right mono" id="hcRight">1.4s</span>
    </span>
  </button>
</div>`,
    css: `
:root:not([data-theme="dark"]) body, [data-theme="light"] body { background: #f8f9fb; }
.hc-stage {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
}
.hc-aura {
  position: absolute;
  width: 400px;
  height: 118px;
  border-radius: 999px;
  background: radial-gradient(ellipse at center, color-mix(in srgb, var(--accent) 26%, transparent) 0%, transparent 72%);
  filter: blur(22px);
  opacity: 0;
  pointer-events: none;
  will-change: opacity;
}
.hc-ripple {
  position: absolute;
  width: 368px;
  height: 82px;
  border-radius: 999px;
  border: 2px solid color-mix(in srgb, var(--accent) 38%, transparent);
  opacity: 0;
  transform: scale(1);
  pointer-events: none;
}
.hc-ripple.burst {
  animation: hcBurst 950ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
@keyframes hcBurst {
  0% { opacity: 0.7; transform: scale(1); }
  100% { opacity: 0; transform: scale(1.14, 1.42); }
}
.hc-pill {
  position: relative;
  width: 368px;
  height: 82px;
  padding: 0;
  border: none;
  border-radius: 999px;
  background: linear-gradient(180deg, #ffffff 0%, #f5f9ff 100%);
  box-shadow:
    0 24px 52px rgba(37,99,235,0.10),
    0 8px 20px rgba(15,23,42,0.06),
    inset 0 1.5px 0 #ffffff;
  color: #0f172a;
  cursor: pointer;
  overflow: visible;
  will-change: transform;
  transition: box-shadow 260ms ease;
}
[data-theme="dark"] .hc-pill {
  background: linear-gradient(180deg, #1b2230 0%, #111622 100%);
  color: #f8fafc;
  box-shadow: 0 22px 46px rgba(0,0,0,0.58);
}
.hc-pill.done {
  box-shadow:
    0 24px 52px color-mix(in srgb, var(--accent) 24%, transparent),
    0 8px 20px rgba(15,23,42,0.06),
    inset 0 1.5px 0 #ffffff;
}
.hc-fill-clip {
  position: absolute;
  inset: 2px;
  border-radius: 999px;
  overflow: hidden;
  pointer-events: none;
}
.hc-fill {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 0%;
  border-radius: 0 999px 999px 0;
  background: linear-gradient(180deg,
    color-mix(in srgb, var(--accent) 6%, #f0f9ff) 0%,
    color-mix(in srgb, var(--accent) 14%, #d6efff) 54%,
    color-mix(in srgb, var(--accent) 22%, #bce3ff) 100%);
  box-shadow: inset 0 2px 2px rgba(255,255,255,0.95), inset 0 -1.5px 3px color-mix(in srgb, var(--accent) 12%, transparent);
  pointer-events: none;
}
[data-theme="dark"] .hc-fill {
  background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 20%, transparent), color-mix(in srgb, var(--accent) 44%, transparent));
}
.hc-rim-svg {
  position: absolute;
  inset: 0;
  width: 368px;
  height: 82px;
  overflow: visible;
  pointer-events: none;
  z-index: 3;
}
.hc-content {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 100%;
  padding: 0 28px 0 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.hc-left {
  display: flex;
  align-items: center;
  gap: 14px;
}
.hc-ico {
  position: relative;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #0f172a;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 6px 14px rgba(15,23,42,0.24);
  transition: background 240ms ease, box-shadow 240ms ease, transform 240ms ease;
}
.hc-pill.done .hc-ico {
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 72%, #60a5fa), var(--accent));
  box-shadow: 0 6px 16px color-mix(in srgb, var(--accent) 44%, transparent);
}
.hc-ico svg { position: absolute; transition: opacity 200ms ease, transform 240ms ease; }
.hc-ico-ok { opacity: 0; transform: scale(0.5); }
.hc-pill.done .hc-ico-spin { opacity: 0; transform: scale(0.5); }
.hc-pill.done .hc-ico-ok { opacity: 1; transform: scale(1); }
.hc-label {
  font-size: 18px;
  font-weight: 600;
  letter-spacing: -0.015em;
  color: #0f172a;
}
[data-theme="dark"] .hc-label { color: #f8fafc; }
.hc-right {
  font-size: 13.5px;
  font-weight: 700;
  letter-spacing: 0.03em;
  color: rgba(15,23,42,0.42);
  font-variant-numeric: tabular-nums;
  transition: color 180ms ease;
}
[data-theme="dark"] .hc-right { color: rgba(255,255,255,0.5); }
.hc-pill.charging .hc-right,
.hc-pill.done .hc-right { color: var(--accent); }
`,
    js: `
const stageEl = document.getElementById('hcStage');
const pill = document.getElementById('hcPill');
const aura = document.getElementById('hcAura');
const ripple = document.getElementById('hcRipple');
const fill = document.getElementById('hcFill');
const trace1 = document.getElementById('hcTrace1');
const trace2 = document.getElementById('hcTrace2');
const comet1 = document.getElementById('hcComet1');
const cometHalo1 = document.getElementById('hcCometHalo1');
const comet2 = document.getElementById('hcComet2');
const cometHalo2 = document.getElementById('hcCometHalo2');
const label = document.getElementById('hcLabel');
const rightEl = document.getElementById('hcRight');
const idle = FORMA.createIdleController(stageEl, 2400);

const totalLen = trace1.getTotalLength();

let holding = false, hovering = false, progress = 0, doneTimer = 0, demoClock = 0, orbitPos = 0.08;
const scaleS = new FORMA.Spring(1, { stiffness: 360, damping: 22 });

function triggerBurst() {
  ripple.classList.remove('burst');
  void ripple.offsetWidth;
  ripple.classList.add('burst');
}

pill.addEventListener('pointerenter', () => { hovering = true; idle.markInput(); });
pill.addEventListener('pointerleave', () => { hovering = false; });
pill.addEventListener('pointerdown', (e) => {
  holding = true;
  doneTimer = 0;
  pill.classList.remove('done');
  pill.setPointerCapture(e.pointerId);
  scaleS.set(0.965);
  idle.markInput();
});
const release = () => {
  holding = false;
  scaleS.set(1);
};
pill.addEventListener('pointerup', release);
pill.addEventListener('pointercancel', release);

FORMA.createLoop(({ dt }) => {
  const dur = Number(FORMA.params.duration) || 1.4;
  let activeHold = holding;

  if (idle.idle) {
    demoClock += dt;
    if (demoClock < 0.72) {
      activeHold = false;
      scaleS.set(1);
    } else if (demoClock < 0.72 + dur + 0.1) {
      activeHold = true;
      scaleS.set(0.985);
    } else if (demoClock < 0.72 + dur + 1.85) {
      activeHold = false;
      scaleS.set(1);
    } else {
      demoClock = 0;
      progress = 0;
      doneTimer = 0;
      pill.classList.remove('done');
    }
  } else {
    demoClock = 0;
    if (hovering && !holding && doneTimer <= 0) {
      // Gentle hover preview fill up to 38%
      progress += (0.38 - progress) * Math.min(1, dt * 5);
    }
  }

  if (doneTimer > 0) {
    doneTimer -= dt;
    if (doneTimer <= 0 && !idle.idle) {
      pill.classList.remove('done');
      progress = 0;
    }
  } else if (activeHold) {
    progress = Math.min(1, progress + dt / dur);
    if (progress >= 1) {
      pill.classList.add('done');
      doneTimer = 1.8;
      scaleS.impulse(2.1);
      triggerBurst();
    }
  } else if (!hovering) {
    progress = Math.max(0, progress - dt * 2.4);
  }

  const isDone = pill.classList.contains('done');
  const isCharging = !isDone && progress > 0.015;
  pill.classList.toggle('charging', isCharging);
  fill.style.width = (progress * 100).toFixed(2) + '%';
  aura.style.opacity = (isDone ? 0.75 : progress * 0.85).toFixed(3);

  if (isDone) {
    label.textContent = 'Deployed';
    rightEl.textContent = '✓ LIVE';
  } else if (isCharging) {
    label.textContent = 'Deploying...';
    rightEl.textContent = Math.round(progress * 100) + '%';
  } else {
    label.textContent = 'Hold to Deploy';
    rightEl.textContent = dur.toFixed(1) + 's';
  }

  const cometVis = isDone || isCharging ? 1 : 0;
  orbitPos = (orbitPos + dt * (isDone ? 0.28 : 0.48)) % 1;
  const d1 = orbitPos * totalLen;
  const d2 = ((orbitPos + 0.5) % 1) * totalLen;
  const p1 = trace1.getPointAtLength(d1);
  const p2 = trace2.getPointAtLength(d2);

  const segLen = isDone ? totalLen * 0.42 : Math.max(58, totalLen * (0.18 + progress * 0.34));
  trace1.style.strokeDasharray = segLen.toFixed(1) + ' ' + totalLen.toFixed(1);
  trace1.style.strokeDashoffset = (-(d1 - segLen)).toFixed(1);
  trace1.style.opacity = cometVis.toFixed(2);
  trace2.style.strokeDasharray = (segLen * 0.78).toFixed(1) + ' ' + totalLen.toFixed(1);
  trace2.style.strokeDashoffset = (-(d2 - segLen * 0.78)).toFixed(1);
  trace2.style.opacity = (cometVis * 0.82).toFixed(2);

  comet1.setAttribute('cx', p1.x.toFixed(2));
  comet1.setAttribute('cy', p1.y.toFixed(2));
  comet1.setAttribute('opacity', cometVis.toFixed(2));
  cometHalo1.setAttribute('cx', p1.x.toFixed(2));
  cometHalo1.setAttribute('cy', p1.y.toFixed(2));
  cometHalo1.setAttribute('opacity', (cometVis * 0.35).toFixed(2));

  comet2.setAttribute('cx', p2.x.toFixed(2));
  comet2.setAttribute('cy', p2.y.toFixed(2));
  comet2.setAttribute('opacity', (cometVis * 0.9).toFixed(2));
  cometHalo2.setAttribute('cx', p2.x.toFixed(2));
  cometHalo2.setAttribute('cy', p2.y.toFixed(2));
  cometHalo2.setAttribute('opacity', (cometVis * 0.28).toFixed(2));

  pill.style.transform = 'scale(' + scaleS.step(dt).toFixed(3) + ')';
});
`,
  },

  // 41. Specular Border Magnetic CTA
  {
    slug: 'motion-specular-cta',
    section: 'motion',
    group: 'instruments',
    titleZh: '磁吸边界金属高光按钮',
    titleEn: 'Specular Border Magnetic CTA',
    summaryZh: '暗夜黑曜石胶囊行动按钮，白炽金属高光彗星与深蓝光晕沿跑道边框巡航并磁吸追踪指针方位。',
    summaryEn: 'Obsidian stadium CTA over a faint dark micro-grid with an orbiting white-hot specular rim flare, sapphire ambient glow, and magnetic pull.',
    tags: ['暗黑质感', '光学材质', '微交互'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '金属高光色', labelEn: 'Sheen Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'magnet', labelZh: '磁吸偏移量', labelEn: 'Magnetic Pull', type: 'range', defaultValue: 16, min: 0, max: 28, step: 1, unit: 'px' },
    ],
    designNotes: {
      intentZh: '以极细银蓝金属边框、精确沿胶囊周长运行的白炽光斑和微网格暗夜晕光塑造旗舰主按钮。',
      intentEn: 'Flagship hero CTA combining a razor-thin metallic perimeter flare, vivid radial grid bloom, and magnetic attraction.',
      useCasesZh: ['官网首屏行动召唤按钮', '暗夜产品付费转化入口', 'AI 工具启动按钮'],
      useCasesEn: ['Hero landing CTAs', 'Dark-mode upgrade buttons', 'AI launch triggers'],
      engineeringZh: ['通过 SVG 胶囊周长路径采样实时驱动双层高光尾迹、白炽炫光核心与电光蓝大范围环境漫射。'],
      engineeringEn: ['Samples the stadium SVG perimeter to synchronize specular streak dashoffset, white-hot flare, and deep sapphire grid bloom.'],
    },
    html: `
<div class="sc-zone" id="scZone">
  <div class="sc-grid"></div>
  <button class="sc-btn" id="scBtn">
    <div class="sc-aura" id="scAura"></div>
    <span class="sc-inner">
      <span class="sc-sheen" id="scSheen"></span>
      <svg class="sc-spark" width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M8 1L9.6 6.4L15 8L9.6 9.6L8 15L6.4 9.6L1 8L6.4 6.4L8 1Z" fill="currentColor"/></svg>
      <span class="sc-txt">Get Pro Access</span>
      <span class="sc-arrow">→</span>
    </span>
    <svg class="sc-svg" viewBox="0 0 328 78" width="328" height="78">
      <defs>
        <filter id="scFlare" x="-60%" y="-120%" width="220%" height="340%">
          <feGaussianBlur stdDeviation="4.5" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <radialGradient id="scSpot" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.95"/>
          <stop offset="30%" stop-color="var(--accent)" stop-opacity="0.58"/>
          <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <path id="scTrack" d="M39 1.5 H289 A37.5 37.5 0 0 1 289 76.5 H39 A37.5 37.5 0 0 1 39 1.5 Z" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="1.2"/>
      <path id="scStreak" d="M39 1.5 H289 A37.5 37.5 0 0 1 289 76.5 H39 A37.5 37.5 0 0 1 39 1.5 Z" fill="none" stroke="var(--accent)" stroke-width="2.6" stroke-linecap="round" opacity="0.96" filter="url(#scFlare)"/>
      <path id="scHot" d="M39 1.5 H289 A37.5 37.5 0 0 1 289 76.5 H39 A37.5 37.5 0 0 1 39 1.5 Z" fill="none" stroke="#ffffff" stroke-width="2.1" stroke-linecap="round" opacity="0.98"/>
      <circle id="scHalo" cx="164" cy="1.5" r="24" fill="url(#scSpot)"/>
    </svg>
  </button>
</div>`,
    css: `
[data-theme="dark"] body { background: #050608; }
.sc-zone {
  position: relative;
  width: 560px;
  height: 340px;
  max-width: 100vw;
  max-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
}
.sc-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(148,175,215,0.085) 1px, transparent 1px),
    linear-gradient(90deg, rgba(148,175,215,0.085) 1px, transparent 1px);
  background-size: 20px 20px;
  -webkit-mask-image: radial-gradient(ellipse 62% 58% at 50% 50%, #000 0%, transparent 100%);
  mask-image: radial-gradient(ellipse 62% 58% at 50% 50%, #000 0%, transparent 100%);
  pointer-events: none;
}
.sc-btn {
  position: relative;
  width: 328px;
  height: 78px;
  padding: 0;
  border: none;
  border-radius: 999px;
  background: transparent;
  cursor: pointer;
  will-change: transform;
}
.sc-aura {
  position: absolute;
  width: 210px;
  height: 118px;
  margin-left: -105px;
  margin-top: -59px;
  border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 48%, #2563eb) 0%, color-mix(in srgb, var(--accent) 15%, transparent) 42%, transparent 72%);
  filter: blur(22px);
  opacity: 0.86;
  pointer-events: none;
  will-change: transform;
}
.sc-inner {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 100%;
  border-radius: 999px;
  overflow: hidden;
  background: linear-gradient(180deg, rgba(28,35,48,0.92) 0%, rgba(11,14,22,0.98) 100%);
  box-shadow: 0 26px 56px rgba(0,0,0,0.74), inset 0 1.5px 0 rgba(255,255,255,0.16);
  color: #f8fafc;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  font-size: 18px;
  font-weight: 500;
  letter-spacing: -0.012em;
}
.sc-sheen {
  position: absolute;
  width: 165px;
  height: 110px;
  margin-left: -82.5px;
  margin-top: -55px;
  border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 34%, rgba(255,255,255,0.28)) 0%, transparent 70%);
  filter: blur(15px);
  pointer-events: none;
  will-change: transform;
}
.sc-spark {
  position: relative;
  z-index: 1;
  color: color-mix(in srgb, var(--accent) 44%, #ffffff);
  opacity: 0.95;
}
.sc-txt {
  position: relative;
  z-index: 1;
}
.sc-arrow {
  position: relative;
  z-index: 1;
  display: inline-block;
  color: rgba(255,255,255,0.8);
  transition: transform 180ms cubic-bezier(0.22,1,0.36,1);
}
.sc-btn:hover .sc-arrow { transform: translateX(5px); color: #ffffff; }
.sc-svg {
  position: absolute;
  inset: 0;
  z-index: 3;
  overflow: visible;
  pointer-events: none;
}
`,
    js: `
const zone = document.getElementById('scZone');
const btn = document.getElementById('scBtn');
const aura = document.getElementById('scAura');
const sheen = document.getElementById('scSheen');
const streak = document.getElementById('scStreak');
const hot = document.getElementById('scHot');
const halo = document.getElementById('scHalo');
const idle = FORMA.createIdleController(zone, 2100);

const totalLen = streak.getTotalLength();
const streakLen = 178;
const hotLen = 72;
streak.style.strokeDasharray = streakLen + ' ' + totalLen.toFixed(1);
hot.style.strokeDasharray = hotLen + ' ' + totalLen.toFixed(1);

const tx = new FORMA.Spring(0, { stiffness: 200, damping: 18 });
const ty = new FORMA.Spring(0, { stiffness: 200, damping: 18 });
const sc = new FORMA.Spring(1, { stiffness: 360, damping: 22 });
let progress = 0.92;

zone.addEventListener('pointermove', (e) => {
  const r = btn.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;
  const dx = e.clientX - cx;
  const dy = e.clientY - cy;
  const pull = Number(FORMA.params.magnet) ?? 16;
  tx.set(FORMA.clamp(dx / 100, -1, 1) * pull);
  ty.set(FORMA.clamp(dy / 80, -1, 1) * (pull * 0.72));
  const ang = Math.atan2(dy, dx);
  progress = ((ang / (Math.PI * 2)) + 1.25) % 1;
  idle.markInput();
});
zone.addEventListener('pointerleave', () => { tx.set(0); ty.set(0); });
btn.addEventListener('pointerdown', () => { sc.set(0.955); idle.markInput(); });
window.addEventListener('pointerup', () => sc.set(1));

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle) {
    progress = (progress + dt * 0.28) % 1;
    tx.set(Math.cos(elapsed * 1.25) * 6);
    ty.set(Math.sin(elapsed * 1.25) * 3.5);
  }
  const x = tx.step(dt);
  const y = ty.step(dt);
  const s = sc.step(dt);
  btn.style.transform = 'translate3d(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px,0) scale(' + s.toFixed(3) + ')';

  const dist = progress * totalLen;
  const pt = streak.getPointAtLength(dist);
  streak.style.strokeDashoffset = (-(dist - streakLen * 0.5)).toFixed(2);
  hot.style.strokeDashoffset = (-(dist - hotLen * 0.5)).toFixed(2);
  halo.setAttribute('cx', pt.x.toFixed(2));
  halo.setAttribute('cy', pt.y.toFixed(2));
  aura.style.transform = 'translate3d(' + pt.x.toFixed(1) + 'px,' + pt.y.toFixed(1) + 'px,0)';
  sheen.style.transform = 'translate3d(' + pt.x.toFixed(1) + 'px,' + pt.y.toFixed(1) + 'px,0)';
});
`,
  },

  // 42. Laser Track Slide Unlock
  {
    slug: 'motion-laser-unlock',
    section: 'motion',
    group: 'instruments',
    titleZh: '滑动解锁激光轨道',
    titleEn: 'Laser Track Slide Unlock',
    summaryZh: '暗夜精密刻蚀激光滑轨，拖拽旋钮拉出白炽冷蓝激光束与垂直光幕并逐格点亮上下微刻度，抵达终点确认 AUTHORIZED。',
    summaryEn: 'Machined obsidian laser unlock rail with etched micro-ticks, blazing white-cyan beam trail + vertical scan curtain, and AUTHORIZED lock.',
    tags: ['暗黑质感', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '激光束色调', labelEn: 'Laser Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'glow', labelZh: '光束辉光', labelEn: 'Beam Glow', type: 'range', defaultValue: 1.0, min: 0.4, max: 1.6, step: 0.1 },
    ],
    designNotes: {
      intentZh: '将滑动授权打造成航天级激光校准轨道：内置上下细密微刻度、左侧发射光点、白炽蓝宝石激光束与垂直光学扫描光幕。',
      intentEn: 'Aerospace-grade laser authorization rail featuring etched track graduations, emitter node, white-hot sapphire beam, and optical scan curtain.',
      useCasesZh: ['设备安全解锁', '密钥授权启动', '物理终端操作确认'],
      useCasesEn: ['Device unlock rails', 'Key authorization', 'Terminal confirmations'],
      engineeringZh: ['以单轴 Spring 同步驱动金属手柄位移、激光束长度、垂直扫描光幕与授权后图标切换。'],
      engineeringEn: ['Drives metallic handle travel, laser core length, vertical light curtain, and checkmark morph from one Spring.'],
    },
    html: `
<div class="lu-wrap" id="luWrap">
  <div class="lu-rail" id="luRail">
    <div class="lu-ticks lu-ticks-t" id="luTicksT"></div>
    <div class="lu-ticks lu-ticks-b" id="luTicksB"></div>
    <div class="lu-beam" id="luBeam">
      <div class="lu-emitter"></div>
      <div class="lu-laser-core"></div>
      <div class="lu-curtain"></div>
    </div>
    <span class="lu-text mono" id="luText">SLIDE TO AUTHORIZE &gt;&gt;&gt;</span>
    <span class="lu-auth mono" id="luAuth">AUTHORIZED &nbsp;·&nbsp; CONFIRMED</span>
    <div class="lu-handle" id="luHandle">
      <svg class="lu-ico-arr" viewBox="0 0 20 20" width="20" height="20" fill="none"><path d="M5 10H15M11 6L15 10L11 14" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <svg class="lu-ico-ok" viewBox="0 0 20 20" width="20" height="20" fill="none"><path d="M5.5 10.5L8.6 13.6L14.8 6.8" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </div>
  </div>
</div>`,
    css: `
[data-theme="dark"] body { background: #050608; }
.lu-wrap {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
}
.lu-rail {
  position: relative;
  width: 428px;
  max-width: 92vw;
  height: 84px;
  padding: 8px;
  border-radius: 999px;
  background: linear-gradient(180deg, #131823 0%, #090b11 100%);
  border: 1.3px solid rgba(255,255,255,0.13);
  box-shadow:
    0 28px 60px rgba(0,0,0,0.78),
    inset 0 2px 12px rgba(0,0,0,0.9),
    inset 0 1.5px 0 rgba(255,255,255,0.12);
  display: flex;
  align-items: center;
  overflow: hidden;
  touch-action: none;
  transition: border-color 220ms ease, box-shadow 220ms ease;
}
.lu-rail.auth {
  border-color: color-mix(in srgb, var(--accent) 62%, rgba(255,255,255,0.28));
  box-shadow:
    0 28px 60px rgba(0,0,0,0.78),
    0 0 42px color-mix(in srgb, var(--accent) 34%, transparent),
    inset 0 2px 12px rgba(0,0,0,0.88);
}
.lu-ticks {
  position: absolute;
  left: 36px;
  right: 36px;
  display: flex;
  justify-content: space-between;
  pointer-events: none;
  z-index: 1;
}
.lu-ticks-t { top: 8px; }
.lu-ticks-b { bottom: 8px; }
.lu-ticks i {
  width: 1.2px;
  height: 5px;
  background: rgba(255,255,255,0.13);
}
.lu-ticks i.m { height: 8px; background: rgba(255,255,255,0.22); }
.lu-beam {
  position: absolute;
  top: 6px;
  bottom: 6px;
  left: 8px;
  width: 44px;
  border-radius: 999px 0 0 999px;
  background: linear-gradient(90deg,
    color-mix(in srgb, var(--accent) 16%, transparent) 0%,
    color-mix(in srgb, var(--accent) 34%, transparent) 68%,
    color-mix(in srgb, var(--accent) 66%, transparent) 100%);
  box-shadow: inset 0 0 24px color-mix(in srgb, var(--accent) 38%, transparent);
  pointer-events: none;
  z-index: 2;
  overflow: visible;
}
.lu-emitter {
  position: absolute;
  left: 20px;
  top: 50%;
  width: 7px;
  height: 7px;
  margin-top: -3.5px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 0 10px 3px var(--accent), 0 0 24px 6px var(--accent);
}
.lu-laser-core {
  position: absolute;
  left: 22px;
  right: 0;
  top: 50%;
  height: 2.8px;
  margin-top: -1.4px;
  background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 68%, #ffffff) 0%, #ffffff 74%, #e0f8ff 100%);
  box-shadow: 0 0 14px 3px var(--accent), 0 0 30px 6px color-mix(in srgb, var(--accent) 75%, transparent);
}
.lu-curtain {
  position: absolute;
  right: -6px;
  top: -8px;
  bottom: -8px;
  width: 24px;
  border-radius: 50%;
  background: radial-gradient(ellipse at center, #ffffff 0%, color-mix(in srgb, var(--accent) 85%, transparent) 40%, transparent 74%);
  filter: blur(5px);
}
.lu-text {
  position: relative;
  z-index: 3;
  width: 100%;
  text-align: center;
  font-size: 11.5px;
  letter-spacing: 0.17em;
  color: rgba(255,255,255,0.36);
  pointer-events: none;
  padding-left: 38px;
  transition: opacity 180ms ease;
}
.lu-auth {
  position: absolute;
  left: 30px;
  right: 88px;
  z-index: 4;
  text-align: center;
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.17em;
  color: #ffffff;
  text-shadow: 0 0 14px var(--accent), 0 1px 4px rgba(0,0,0,0.9);
  opacity: 0;
  pointer-events: none;
  transition: opacity 220ms ease;
}
.lu-rail.auth .lu-auth { opacity: 1; }
.lu-handle {
  position: absolute;
  top: 8px;
  left: 8px;
  z-index: 5;
  width: 66px;
  height: 66px;
  border-radius: 50%;
  background: radial-gradient(circle at 38% 30%, #2d3546 0%, #121722 72%);
  border: 1.6px solid color-mix(in srgb, var(--accent) 72%, rgba(255,255,255,0.5));
  color: #eef9ff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow:
    0 0 26px color-mix(in srgb, var(--accent) 52%, transparent),
    0 6px 18px rgba(0,0,0,0.7),
    inset 0 1.5px 1.5px rgba(255,255,255,0.32);
  cursor: grab;
  will-change: transform;
}
.lu-handle:active { cursor: grabbing; }
.lu-handle svg { position: absolute; transition: opacity 200ms ease, transform 220ms ease; }
.lu-ico-ok { opacity: 0; transform: scale(0.5); }
.lu-rail.auth .lu-ico-arr { opacity: 0; transform: scale(0.5); }
.lu-rail.auth .lu-ico-ok { opacity: 1; transform: scale(1); }
`,
    js: `
const wrap = document.getElementById('luWrap');
const rail = document.getElementById('luRail');
const beam = document.getElementById('luBeam');
const textEl = document.getElementById('luText');
const handle = document.getElementById('luHandle');
const ticksT = document.getElementById('luTicksT');
const ticksB = document.getElementById('luTicksB');
const idle = FORMA.createIdleController(wrap, 2400);

const tickList = [];
for (let i = 0; i <= 36; i++) {
  const isM = i % 4 === 0;
  const t1 = document.createElement('i'); if (isM) t1.className = 'm'; ticksT.appendChild(t1);
  const t2 = document.createElement('i'); if (isM) t2.className = 'm'; ticksB.appendChild(t2);
  tickList.push({ t1, t2, frac: i / 36, isM });
}

function getMaxX() {
  return Math.max(120, (rail.clientWidth || 428) - 82);
}

const xS = new FORMA.Spring(0, { stiffness: 250, damping: 24 });
let dragging = false, sx = 0, ox = 0, unlocked = false, resetTimer = 0;

rail.addEventListener('pointerdown', (e) => {
  dragging = true;
  unlocked = false;
  rail.classList.remove('auth');
  const rect = rail.getBoundingClientRect();
  sx = e.clientX;
  ox = FORMA.clamp(e.clientX - rect.left - 41, 0, getMaxX());
  xS.set(ox);
  rail.setPointerCapture(e.pointerId);
  idle.markInput();
});
rail.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const maxX = getMaxX();
  const nx = FORMA.clamp(ox + (e.clientX - sx), 0, maxX);
  xS.set(nx);
  idle.markInput();
});
rail.addEventListener('pointerup', () => {
  if (!dragging) return;
  dragging = false;
  const maxX = getMaxX();
  if (xS.target > maxX * 0.78) {
    xS.set(maxX);
    unlocked = true;
    rail.classList.add('auth');
    resetTimer = 1.6;
  } else {
    xS.set(0);
  }
});
rail.addEventListener('pointercancel', () => { dragging = false; xS.set(0); });

let demoT = 0;
FORMA.createLoop(({ dt }) => {
  const maxX = getMaxX();
  if (idle.idle) {
    demoT += dt;
    if (demoT < 0.48) {
      xS.set(0);
      unlocked = false;
    } else if (demoT < 2.25) {
      const p = FORMA.smoothstep(0.48, 2.15, demoT);
      xS.set(p * maxX);
      unlocked = p > 0.96;
    } else if (demoT < 3.95) {
      xS.set(maxX);
      unlocked = true;
    } else if (demoT < 4.55) {
      xS.set(0);
      unlocked = false;
    } else {
      demoT = 0;
    }
    rail.classList.toggle('auth', unlocked);
  } else {
    demoT = 0;
    if (unlocked && resetTimer > 0) {
      resetTimer -= dt;
      if (resetTimer <= 0) {
        unlocked = false;
        rail.classList.remove('auth');
        xS.set(0);
      }
    }
  }

  const x = FORMA.clamp(xS.step(dt), 0, maxX);
  const ratio = x / maxX;
  const glow = Number(FORMA.params.glow) || 1;
  handle.style.transform = 'translate3d(' + x.toFixed(2) + 'px,0,0)';
  beam.style.width = (x + 33).toFixed(1) + 'px';
  beam.style.opacity = ratio < 0.02 ? '0' : String(FORMA.clamp(glow * (0.52 + ratio * 0.62), 0, 1.3));
  textEl.style.opacity = unlocked ? '0' : Math.max(0, 1 - ratio * 1.55).toFixed(2);

  const accent = FORMA.params.accent || '#38bdf8';
  for (let i = 0; i < tickList.length; i++) {
    const tk = tickList[i];
    const lit = tk.frac <= ratio && ratio > 0.03;
    const col = lit ? accent : (tk.isM ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.12)');
    tk.t1.style.background = col;
    tk.t2.style.background = col;
  }
});
`,
  },

  // 43. Morphing Download Progress Button
  {
    slug: 'motion-morph-progress',
    section: 'motion',
    group: 'instruments',
    titleZh: '下载进度胶囊形态变形键',
    titleEn: 'Morphing Download Progress Button',
    summaryZh: '黑曜石 Download Kit 按钮点击后弹性变形为陶瓷白环形同步进度表盘，蓄满后展开为 Saved to Local 确认胶囊。',
    summaryEn: 'Obsidian Download Kit pill morphing elastically into a ceramic-white circular sync dial and expanding into a Saved to Local confirmation pill.',
    tags: ['微交互', '加载状态', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '下载主题色', labelEn: 'Accent', type: 'color', defaultValue: '#2563eb' },
      { key: 'speed', labelZh: '同步流速', labelEn: 'Sync Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.2, step: 0.1, unit: 'x' },
    ],
    designNotes: {
      intentZh: '以单一悬浮容器无缝串联黑曜石下载主按钮、陶瓷白环形同步表盘与横向完成确认胶囊，零跳变完成三态跃迁。',
      intentEn: 'Continuously morphs one sculpted container across a dark Download Kit CTA, circular ceramic sync dial, and Saved to Local confirmation pill.',
      useCasesZh: ['本地与云端同步状态', '安装包下载校验', '导出完成确认条'],
      useCasesEn: ['Local/cloud sync indicators', 'Installer downloads', 'Export completion pills'],
      engineeringZh: ['双轴尺寸 Spring 驱动三态形态变换，同时交叉淡入暗色下载按钮、环形蓝光仪表盘与确认徽章层。'],
      engineeringEn: ['Drives 3-state width/height morph with dual Springs while crossfading the dark CTA, radial dial, and completion pill contents.'],
    },
    html: `
<div class="mpb-stage" id="mpbStage">
  <div class="mpb-halo" id="mpbHalo"></div>
  <button class="mpb-shell idle-cta" id="mpbBtn" aria-label="Download and sync progress">
    <div class="mpb-idle-layer" id="mpbIdleLayer">
      <svg viewBox="0 0 20 20" width="18" height="18" fill="none"><path d="M10 3.5V12.5M6.2 9.2L10 13L13.8 9.2M4 15.5H16" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <span>Download Kit</span>
    </div>
    <div class="mpb-ring-layer" id="mpbRingLayer">
      <svg class="mpb-svg" viewBox="0 0 198 198" width="198" height="198">
        <defs>
          <linearGradient id="mpbGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#38bdf8"/>
            <stop offset="100%" stop-color="var(--accent)"/>
          </linearGradient>
          <filter id="mpbGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3.2" result="b"/>
            <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <circle cx="99" cy="99" r="84" fill="none" stroke="rgba(15,23,42,0.05)" stroke-width="1.2"/>
        <circle cx="99" cy="99" r="71" fill="none" stroke="rgba(15,23,42,0.07)" stroke-width="7"/>
        <circle cx="99" cy="99" r="58" fill="none" stroke="rgba(15,23,42,0.06)" stroke-width="1.2" stroke-dasharray="2.5 6"/>
        <circle id="mpbArc" cx="99" cy="99" r="71" fill="none" stroke="url(#mpbGrad)" stroke-width="7" stroke-linecap="round" stroke-dasharray="446.1" stroke-dashoffset="446.1" transform="rotate(-90 99 99)" filter="url(#mpbGlow)"/>
        <circle id="mpbTip" cx="99" cy="28" r="5.2" fill="#ffffff" stroke="#38bdf8" stroke-width="2.4" opacity="0"/>
      </svg>
      <div class="mpb-dial-txt">
        <strong class="mpb-pct mono" id="mpbPct">0%</strong>
        <span class="mpb-sub mono">SYNCING</span>
      </div>
    </div>
    <div class="mpb-done-layer" id="mpbDoneLayer">
      <span class="mpb-ok-badge">
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none"><path d="M5 10.5L8.5 14L15 7" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </span>
      <span class="mpb-done-txt">Saved to Local</span>
      <span class="mpb-mini-ok">✓</span>
    </div>
  </button>
</div>`,
    css: `
:root:not([data-theme="dark"]) body, [data-theme="light"] body { background: #f8f9fb; }
.mpb-stage {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
}
.mpb-halo {
  position: absolute;
  width: 266px;
  height: 76px;
  border-radius: 999px;
  border: 1.5px solid rgba(56,189,248,0.18);
  box-shadow: 0 0 32px rgba(37,99,235,0.08);
  opacity: 0;
  pointer-events: none;
  will-change: width, height, opacity;
  transition: border-color 320ms ease;
}
.mpb-shell {
  position: relative;
  width: 294px;
  height: 84px;
  padding: 0;
  border-radius: 999px;
  border: 1.2px solid rgba(15,23,42,0.07);
  background: linear-gradient(180deg, #ffffff 0%, #f1f5fb 100%);
  box-shadow:
    0 24px 52px rgba(15,23,42,0.11),
    0 6px 18px rgba(15,23,42,0.06),
    inset 0 2px 2px #ffffff,
    inset 0 -3px 8px rgba(15,23,42,0.04);
  cursor: pointer;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  will-change: width, height;
  transition: background 280ms ease, border-color 280ms ease, box-shadow 280ms ease;
}
.mpb-shell.idle-cta {
  background: linear-gradient(180deg, #1b202d 0%, #0d1018 100%);
  border-color: rgba(255,255,255,0.12);
  box-shadow:
    0 20px 44px rgba(15,23,42,0.22),
    0 6px 16px rgba(15,23,42,0.12),
    inset 0 1px 0 rgba(255,255,255,0.16);
}
[data-theme="dark"] .mpb-shell:not(.idle-cta) {
  background: linear-gradient(180deg, #1d222e 0%, #131722 100%);
  border-color: rgba(255,255,255,0.12);
  box-shadow: 0 22px 46px rgba(0,0,0,0.58);
}
.mpb-shell.done {
  box-shadow:
    0 22px 48px color-mix(in srgb, var(--accent) 20%, rgba(15,23,42,0.08)),
    0 6px 16px rgba(15,23,42,0.05),
    inset 0 1px 0 #ffffff;
}
.mpb-idle-layer {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 11px;
  color: #f8fafc;
  font-size: 19px;
  font-weight: 600;
  letter-spacing: -0.015em;
  white-space: nowrap;
  opacity: 0;
  transform: scale(0.9);
  pointer-events: none;
  transition: opacity 200ms ease, transform 240ms ease;
}
.mpb-shell.idle-cta .mpb-idle-layer { opacity: 1; transform: scale(1); }
.mpb-ring-layer {
  position: absolute;
  width: 198px;
  height: 198px;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transform: scale(0.76);
  pointer-events: none;
  transition: opacity 220ms ease, transform 260ms ease;
}
.mpb-shell.loading .mpb-ring-layer { opacity: 1; transform: scale(1); }
.mpb-svg {
  position: absolute;
  inset: 0;
  overflow: visible;
}
.mpb-dial-txt {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}
.mpb-pct {
  font-size: 38px;
  font-weight: 700;
  color: #0f172a;
  letter-spacing: -0.03em;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}
[data-theme="dark"] .mpb-pct { color: #f8fafc; }
.mpb-sub {
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.16em;
  color: var(--accent);
}
.mpb-done-layer {
  position: absolute;
  inset: 0;
  padding: 0 26px 0 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  opacity: 0;
  transform: scale(0.92);
  pointer-events: none;
  white-space: nowrap;
  transition: opacity 240ms ease, transform 260ms ease;
}
.mpb-shell.done .mpb-done-layer {
  opacity: 1;
  transform: scale(1);
}
.mpb-ok-badge {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 65%, #60a5fa), var(--accent));
  box-shadow: 0 5px 14px color-mix(in srgb, var(--accent) 44%, transparent);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.mpb-done-txt {
  font-size: 17px;
  font-weight: 600;
  letter-spacing: -0.015em;
  color: #0f172a;
  flex: 1;
  text-align: left;
}
[data-theme="dark"] .mpb-done-txt { color: #f8fafc; }
.mpb-mini-ok {
  font-size: 14px;
  color: rgba(15,23,42,0.34);
  font-weight: 600;
}
[data-theme="dark"] .mpb-mini-ok { color: rgba(255,255,255,0.42); }
`,
    js: `
const stageEl = document.getElementById('mpbStage');
const halo = document.getElementById('mpbHalo');
const btn = document.getElementById('mpbBtn');
const arc = document.getElementById('mpbArc');
const tip = document.getElementById('mpbTip');
const pctEl = document.getElementById('mpbPct');
const idle = FORMA.createIdleController(stageEl, 2400);

const CIRC = 2 * Math.PI * 71;
let phase = 'idle-cta'; // idle-cta | loading | done
let prog = 0, timer = 0;
const wS = new FORMA.Spring(294, { stiffness: 210, damping: 20 });
const hS = new FORMA.Spring(84, { stiffness: 210, damping: 20 });
const hwS = new FORMA.Spring(316, { stiffness: 170, damping: 18 });
const hhS = new FORMA.Spring(104, { stiffness: 170, damping: 18 });

function setPhase(next) {
  phase = next;
  timer = 0;
  btn.classList.remove('idle-cta', 'loading', 'done');
  btn.classList.add(next);
  if (next === 'idle-cta') {
    prog = 0;
    wS.set(294); hS.set(84);
    hwS.set(316); hhS.set(104);
  } else if (next === 'loading') {
    prog = 0;
    wS.set(198); hS.set(198);
    hwS.set(232); hhS.set(232);
  } else {
    wS.set(310); hS.set(74);
    hwS.set(350); hhS.set(106);
  }
}

btn.addEventListener('click', () => {
  setPhase('loading');
  idle.markInput();
});

FORMA.createLoop(({ dt }) => {
  const spd = Number(FORMA.params.speed) || 1;
  if (phase === 'idle-cta') {
    if (idle.idle) {
      timer += dt;
      if (timer > 1.05) setPhase('loading');
    }
  } else if (phase === 'loading') {
    timer += dt;
    if (timer > 0.14) {
      prog = Math.min(1, prog + dt * 0.56 * spd);
    }
    if (prog >= 1) setPhase('done');
  } else if (phase === 'done') {
    timer += dt;
    if (timer > 1.9 && idle.idle) setPhase('idle-cta');
  }

  arc.style.strokeDashoffset = (CIRC * (1 - prog)).toFixed(2);
  pctEl.textContent = Math.round(prog * 100) + '%';
  if (phase === 'loading' && prog > 0.02 && prog < 0.99) {
    const rad = (prog * 360 - 90) * Math.PI / 180;
    tip.setAttribute('cx', (99 + Math.cos(rad) * 71).toFixed(2));
    tip.setAttribute('cy', (99 + Math.sin(rad) * 71).toFixed(2));
    tip.setAttribute('opacity', '1');
  } else {
    tip.setAttribute('opacity', '0');
  }

  btn.style.width = wS.step(dt).toFixed(1) + 'px';
  btn.style.height = hS.step(dt).toFixed(1) + 'px';
  halo.style.width = hwS.step(dt).toFixed(1) + 'px';
  halo.style.height = hhS.step(dt).toFixed(1) + 'px';
  const haloAlpha = phase === 'idle-cta' ? 0 : (phase === 'done' ? Math.max(0.18, 0.85 - timer * 0.42) : 0.78);
  halo.style.opacity = haloAlpha.toFixed(3);
});
`,
  },

  // 44. Two-Step Safety Flip Switch
  {
    slug: 'motion-safety-flip',
    section: 'motion',
    group: 'instruments',
    titleZh: '危险操作双步保险翻盖键',
    titleEn: 'Two-Step Safety Flip Switch',
    summaryZh: '暗夜航空级半透明聚碳酸酯铰链保护翻盖，先 3D 掀开斜纹护罩，再按下内嵌蓝宝石发光圆形 EXECUTE 确认键。',
    summaryEn: 'Aerospace dark titanium switch with translucent 3D hinged hazard-stripe polycarbonate guard over a glowing sapphire EXECUTE button.',
    tags: ['暗黑质感', '3D 动效', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '武装辉光色', labelEn: 'Armed Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'stiffness', labelZh: '铰链弹性', labelEn: 'Hinge Stiffness', type: 'range', defaultValue: 240, min: 140, max: 420, step: 20 },
    ],
    designNotes: {
      intentZh: '以航空座舱半透明聚碳酸酯保护翻盖与圆形蓝宝石触发钮，将高危双步执行操作塑造成极致的机械仪式感。',
      intentEn: 'Pairs a translucent striped cockpit guard cover with a circular glowing EXECUTE actuator for unmistakable two-step safety.',
      useCasesZh: ['集群销毁/回滚开关', '应急熔断按钮', '高危权限解锁'],
      useCasesEn: ['Cluster teardown triggers', 'Emergency kill switches', 'Elevated permission gates'],
      engineeringZh: ['在 3D perspective 内用阻尼 Spring 驱动半透明翻盖绕顶部金属铰链 rotateX 弹性掀起与闭合。'],
      engineeringEn: ['Animates a translucent top-hinged polycarbonate guard around rotateX in CSS 3D perspective using Spring physics.'],
    },
    html: `
<div class="sf-stage" id="sfUnit">
  <div class="sf-unit">
    <div class="sf-hinge"><i></i><i></i></div>
    <div class="sf-bay">
      <button class="sf-btn" id="sfRed" aria-label="Execute">
        <span class="sf-btn-ring"></span>
        <span class="sf-btn-core">
          <strong class="mono" id="sfRedTxt">EXECUTE</strong>
          <small class="mono" id="sfRedSub">STANDBY</small>
        </span>
      </button>
      <div class="sf-cover" id="sfCover" title="Lift safety guard">
        <span class="sf-cov-top mono">LIFT GUARD · TWO-STEP</span>
        <div class="sf-stripes"></div>
      </div>
    </div>
    <div class="sf-foot mono">
      <i class="sf-led" id="sfLed"></i>
      <span id="sfBadge">SAFETY · ON</span>
    </div>
  </div>
</div>`,
    css: `
[data-theme="dark"] body { background: #050608; }
.sf-stage {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding-top: 26px;
  user-select: none;
}
.sf-unit {
  position: relative;
  width: 202px;
  padding: 16px 16px 13px;
  border-radius: 28px;
  background: linear-gradient(180deg, #181d27 0%, #0b0e15 100%);
  border: 1.2px solid rgba(255,255,255,0.1);
  box-shadow:
    0 32px 68px rgba(0,0,0,0.82),
    inset 0 1.5px 0 rgba(255,255,255,0.13),
    inset 0 -3px 8px rgba(0,0,0,0.72);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 13px;
}
[data-theme="light"] .sf-unit {
  box-shadow: 0 22px 44px rgba(15,23,42,0.22);
}
.sf-hinge {
  position: absolute;
  top: 10px;
  left: 50%;
  width: 86px;
  height: 6px;
  margin-left: -43px;
  border-radius: 99px;
  background: linear-gradient(90deg, #272d3b, #566279, #272d3b);
  display: flex;
  justify-content: space-between;
  padding: 0 8px;
  align-items: center;
  z-index: 6;
}
.sf-hinge i { width: 12px; height: 2.5px; border-radius: 2px; background: rgba(255,255,255,0.38); }
.sf-bay {
  position: relative;
  width: 168px;
  height: 168px;
  border-radius: 18px;
  background: radial-gradient(circle at 50% 48%, #151b27 0%, #07090e 78%);
  border: 1px solid rgba(255,255,255,0.07);
  box-shadow: inset 0 6px 18px rgba(0,0,0,0.9);
  perspective: 320px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.sf-btn {
  position: relative;
  width: 112px;
  height: 112px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: transparent;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 110ms cubic-bezier(0.22,1,0.36,1);
}
.sf-btn:active, .sf-btn.fired { transform: scale(0.93); }
.sf-btn-ring {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 2.5px solid rgba(255,255,255,0.12);
  box-shadow: inset 0 0 16px rgba(0,0,0,0.7);
  transition: border-color 220ms ease, box-shadow 220ms ease;
}
.sf-unit.armed .sf-btn-ring {
  border-color: color-mix(in srgb, var(--accent) 84%, #ffffff);
  box-shadow:
    0 0 28px color-mix(in srgb, var(--accent) 56%, transparent),
    inset 0 0 18px color-mix(in srgb, var(--accent) 38%, transparent);
}
.sf-btn.fired .sf-btn-ring {
  border-color: #ffffff;
  box-shadow:
    0 0 38px 4px var(--accent),
    inset 0 0 28px color-mix(in srgb, var(--accent) 68%, transparent);
}
.sf-btn-core {
  width: 96px;
  height: 96px;
  border-radius: 50%;
  background: radial-gradient(circle at 40% 30%, #262e3e 0%, #10141e 72%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  transition: background 220ms ease;
}
.sf-unit.armed .sf-btn-core {
  background: radial-gradient(circle at 42% 32%, color-mix(in srgb, var(--accent) 34%, #1d293e) 0%, #0d1624 76%);
}
.sf-btn.fired .sf-btn-core {
  background: radial-gradient(circle at 42% 32%, color-mix(in srgb, var(--accent) 58%, #1e3a5f) 0%, #0e1e36 82%);
}
.sf-btn-core strong {
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: 0.11em;
  color: rgba(255,255,255,0.4);
  transition: color 200ms ease, text-shadow 200ms ease;
}
.sf-unit.armed .sf-btn-core strong,
.sf-btn.fired .sf-btn-core strong {
  color: #ffffff;
  text-shadow: 0 0 12px var(--accent);
}
.sf-btn-core small {
  font-size: 8.5px;
  letter-spacing: 0.14em;
  color: rgba(255,255,255,0.24);
  transition: color 200ms ease;
}
.sf-unit.armed .sf-btn-core small { color: color-mix(in srgb, var(--accent) 88%, #ffffff); }
.sf-cover {
  position: absolute;
  inset: -2px;
  border-radius: 20px;
  background: linear-gradient(165deg, rgba(210,234,255,0.24) 0%, rgba(125,164,208,0.12) 48%, rgba(42,60,86,0.24) 100%);
  border: 1.6px solid rgba(196,236,255,0.52);
  backdrop-filter: blur(3.5px);
  -webkit-backdrop-filter: blur(3.5px);
  transform-origin: center top;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 13px 8px 0;
  overflow: hidden;
  cursor: pointer;
  box-shadow:
    inset 0 2px 1.5px rgba(255,255,255,0.58),
    inset 0 -10px 22px rgba(56,189,248,0.14),
    0 14px 28px rgba(0,0,0,0.48);
  will-change: transform;
  z-index: 4;
}
.sf-cov-top {
  font-size: 8.5px;
  letter-spacing: 0.12em;
  color: rgba(232,246,255,0.74);
  font-weight: 600;
}
.sf-stripes {
  width: calc(100% + 16px);
  height: 28px;
  border-top: 1.2px solid rgba(196,236,255,0.4);
  background: repeating-linear-gradient(-55deg, rgba(196,236,255,0.3) 0 5px, transparent 5px 12px);
}
.sf-foot {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 9.5px;
  letter-spacing: 0.15em;
  color: rgba(255,255,255,0.44);
}
.sf-led {
  width: 6.5px;
  height: 6.5px;
  border-radius: 50%;
  background: rgba(255,255,255,0.22);
  transition: background 200ms ease, box-shadow 200ms ease;
}
.sf-unit.armed .sf-led {
  background: var(--accent);
  box-shadow: 0 0 10px 2.5px var(--accent);
}
.sf-unit.armed .sf-foot { color: rgba(255,255,255,0.84); }
`,
    js: `
const root = document.getElementById('sfUnit');
const unit = root.querySelector('.sf-unit');
const cover = document.getElementById('sfCover');
const redBtn = document.getElementById('sfRed');
const redTxt = document.getElementById('sfRedTxt');
const redSub = document.getElementById('sfRedSub');
const badge = document.getElementById('sfBadge');
const idle = FORMA.createIdleController(root, 2600);

let open = false, fired = false;
const angleS = new FORMA.Spring(0, { stiffness: 240, damping: 20 });
function syncParams() { angleS.stiffness = Number(FORMA.params.stiffness) || 240; }
syncParams();
FORMA.onUpdate(syncParams);

function setOpen(v) {
  open = v;
  angleS.set(v ? -118 : 0);
  cover.style.pointerEvents = v ? 'none' : 'auto';
  unit.classList.toggle('armed', v);
  badge.textContent = v ? 'SYS · ARMED' : 'SAFETY · ON';
  if (!v) {
    fired = false;
    redBtn.classList.remove('fired');
    redTxt.textContent = 'EXECUTE';
    redSub.textContent = 'STANDBY';
  } else {
    redSub.textContent = 'ARMED';
  }
}

function fireSwitch() {
  fired = true;
  redBtn.classList.add('fired');
  redTxt.textContent = 'FIRED ✓';
  redSub.textContent = 'CONFIRMED';
  badge.textContent = 'SYS · EXECUTED';
}

unit.addEventListener('pointerenter', () => {
  if (!open) { setOpen(true); idle.markInput(); }
});
cover.addEventListener('click', () => { setOpen(true); idle.markInput(); });
redBtn.addEventListener('click', () => {
  if (!open) { setOpen(true); idle.markInput(); return; }
  fireSwitch();
  setTimeout(() => setOpen(false), 1400);
  idle.markInput();
});
root.addEventListener('pointerdown', (e) => {
  if (e.target === root) {
    if (!open) setOpen(true);
    else fireSwitch();
    idle.markInput();
  }
});

let demoT = 0;
FORMA.createLoop(({ dt }) => {
  if (idle.idle) {
    demoT += dt;
    if (demoT > 2.05 && demoT < 3.45 && !open) {
      setOpen(true);
    } else if (demoT >= 3.45 && demoT < 5.0 && !fired) {
      fireSwitch();
    } else if (demoT >= 5.0) {
      setOpen(false);
      demoT = 0;
    }
  } else {
    demoT = 0;
  }
  const ang = angleS.step(dt);
  cover.style.transform = 'rotateX(' + ang.toFixed(2) + 'deg)';
});
`,
  },

  // 45. Two-Stage Shred Delete Button
  {
    slug: 'motion-delete-shred-button',
    section: 'motion',
    group: 'instruments',
    titleZh: '二段确认碎纸销毁钮',
    titleEn: 'Two-Stage Shred Delete Button',
    summaryZh: '极简陶瓷白双段确认胶囊，点击 Remove 展开 Cancel / Confirm，点击 Confirm 后按钮底部实时吐出冰蓝碎纸条并坍缩为 Removed。',
    summaryEn: 'Minimalist ceramic Remove pill expanding into Cancel / Confirm, shredding icy-blue micro paper strips below before morphing into Removed.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '确认按钮色', labelEn: 'Confirm Color', type: 'color', defaultValue: '#1d4ed8' },
      { key: 'shredSpeed', labelZh: '碎纸速度', labelEn: 'Shred Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 1.8, step: 0.1, unit: 'x' },
    ],
    designNotes: {
      intentZh: '以极度克制的苹果双段确认胶囊取代沉重碎纸机图形，让碎纸条直接从确认钮底部丝滑飘落，再优雅收束为 Removed。',
      intentEn: 'Distills two-stage destructive confirmation into a floating Remove → Cancel/Confirm pill that sheds translucent lined paper strips below.',
      useCasesZh: ['永久删除文件按钮', '清空缓存/销毁密钥', '回收站清空操作'],
      useCasesEn: ['Permanent file delete', 'Key destruction', 'Empty trash actions'],
      engineeringZh: ['点击两段状态机驱动双按钮胶囊切换、7 条冰蓝碎纸条错落重力飘落与完成胶囊弹性形变。'],
      engineeringEn: ['Coordinates split-pill state transitions, 7 staggered falling ice-blue paper strips, and elastic morph to Removed.'],
    },
    html: `
<div class="shred-wrap" id="shredWrap">
  <div class="shred-anchor">
    <div class="shred-strips" id="shredStrips">
      <span><i></i><i></i><i></i></span>
      <span><i></i><i></i><i></i></span>
      <span><i></i><i></i><i></i></span>
      <span><i></i><i></i><i></i></span>
      <span><i></i><i></i><i></i></span>
      <span><i></i><i></i><i></i></span>
      <span><i></i><i></i><i></i></span>
    </div>
    <div class="shred-pill idle" id="shredPill">
      <button class="sh-idle-btn" id="shIdleBtn">
        <svg viewBox="0 0 18 18" width="16" height="16" fill="none"><path d="M3.5 5H14.5M7 5V3.5H11V5M5 5L5.7 14H12.3L13 5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <span>Remove</span>
      </button>
      <div class="sh-armed-row" id="shArmedRow">
        <button class="sh-cancel" id="shCancel">Cancel</button>
        <button class="sh-confirm" id="shConfirm">
          <svg viewBox="0 0 18 18" width="15" height="15" fill="none"><path d="M3.5 5H14.5M7 5V3.5H11V5M5 5L5.7 14H12.3L13 5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <span>Confirm</span>
        </button>
      </div>
      <button class="sh-done-row" id="shDoneRow">
        <span class="sh-ok-dot">✓</span>
        <span>Removed</span>
      </button>
    </div>
  </div>
</div>`,
    css: `
.shred-wrap {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
}
.shred-anchor {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.shred-pill {
  position: relative;
  z-index: 3;
  height: 60px;
  padding: 6px;
  border-radius: 999px;
  background: linear-gradient(180deg, #ffffff 0%, #f3f6fb 100%);
  border: 1.2px solid rgba(15,23,42,0.075);
  box-shadow:
    0 18px 42px rgba(15,23,42,0.095),
    0 5px 14px rgba(15,23,42,0.05),
    inset 0 1.5px 0 #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 260ms ease, border-color 260ms ease, box-shadow 260ms ease;
}
[data-theme="dark"] .shred-pill {
  background: linear-gradient(180deg, #1d222e 0%, #121620 100%);
  border-color: rgba(255,255,255,0.1);
}
.shred-pill.done {
  background: linear-gradient(180deg, #f2f8ff 0%, #e6f2ff 100%);
  border-color: color-mix(in srgb, var(--accent) 22%, rgba(15,23,42,0.06));
  box-shadow: 0 14px 34px color-mix(in srgb, var(--accent) 18%, rgba(15,23,42,0.06)), inset 0 1px 0 #ffffff;
}
.sh-idle-btn, .sh-armed-row, .sh-done-row {
  display: none;
  align-items: center;
}
.shred-pill.idle .sh-idle-btn { display: flex; }
.shred-pill.armed .sh-armed-row,
.shred-pill.shredding .sh-armed-row { display: flex; gap: 6px; }
.shred-pill.done .sh-done-row { display: flex; }

.sh-idle-btn {
  height: 46px;
  padding: 0 24px;
  gap: 9px;
  border: none;
  border-radius: 999px;
  background: transparent;
  color: #1e293b;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
}
[data-theme="dark"] .sh-idle-btn { color: #f8fafc; }
.sh-cancel {
  height: 46px;
  padding: 0 26px;
  border: none;
  border-radius: 999px;
  background: transparent;
  color: #334155;
  font-size: 15.5px;
  font-weight: 600;
  cursor: pointer;
  transition: background 140ms ease;
}
[data-theme="dark"] .sh-cancel { color: rgba(255,255,255,0.72); }
.sh-cancel:hover { background: rgba(15,23,42,0.05); }
.sh-confirm {
  height: 46px;
  padding: 0 26px;
  border: none;
  border-radius: 999px;
  background: linear-gradient(180deg, #1e293b 0%, #0f172a 100%);
  color: #ffffff;
  font-size: 15.5px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  box-shadow: 0 8px 18px rgba(15,23,42,0.25), inset 0 1px 0 rgba(255,255,255,0.22);
  transition: background 200ms ease, box-shadow 200ms ease, transform 100ms ease;
}
.shred-pill.shredding .sh-confirm {
  background: linear-gradient(180deg, #3b82f6 0%, #2563eb 55%, #1d4ed8 100%);
  box-shadow: 0 10px 24px rgba(37,99,235,0.42), inset 0 1px 0 rgba(255,255,255,0.34);
}
.sh-confirm:active { transform: scale(0.95); }
.sh-done-row {
  height: 46px;
  padding: 0 24px 0 16px;
  gap: 10px;
  border: none;
  border-radius: 999px;
  background: transparent;
  color: #1e293b;
  font-size: 15.5px;
  font-weight: 600;
  cursor: pointer;
}
.sh-ok-dot {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--accent) 16%, #dbeafe);
  color: var(--accent);
  font-size: 12px;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
}
.shred-strips {
  position: absolute;
  top: 46px;
  right: 18px;
  width: 118px;
  height: 110px;
  display: flex;
  justify-content: space-between;
  pointer-events: none;
  z-index: 1;
}
.shred-strips span {
  width: 11px;
  height: 44px;
  padding: 5px 2px;
  border-radius: 3px;
  background: linear-gradient(180deg, #f0f7ff 0%, #dbeafe 100%);
  border: 1.2px solid color-mix(in srgb, var(--accent) 32%, #93c5fd);
  display: flex;
  flex-direction: column;
  gap: 4px;
  opacity: 0;
  will-change: transform, opacity;
}
.shred-strips span i {
  display: block;
  height: 1.8px;
  border-radius: 1px;
  background: color-mix(in srgb, var(--accent) 38%, transparent);
}
`,
    js: `
const wrap = document.getElementById('shredWrap');
const pill = document.getElementById('shredPill');
const idleBtn = document.getElementById('shIdleBtn');
const cancelBtn = document.getElementById('shCancel');
const confirmBtn = document.getElementById('shConfirm');
const doneBtn = document.getElementById('shDoneRow');
const strips = Array.from(document.querySelectorAll('#shredStrips span'));
const idle = FORMA.createIdleController(wrap, 2500);

let state = 'idle'; // idle | armed | shredding | done
let shredT = 0;

function setState(next) {
  state = next;
  pill.classList.remove('idle', 'armed', 'shredding', 'done');
  pill.classList.add(next);
  if (next !== 'shredding') {
    strips.forEach((s) => {
      s.style.opacity = '0';
      s.style.transform = 'translate3d(0,-16px,0)';
    });
  }
}
setState('idle');

idleBtn.addEventListener('click', () => { setState('armed'); idle.markInput(); });
cancelBtn.addEventListener('click', () => { setState('idle'); idle.markInput(); });
confirmBtn.addEventListener('click', () => { shredT = 0; setState('shredding'); idle.markInput(); });
doneBtn.addEventListener('click', () => { setState('idle'); idle.markInput(); });

let demoClock = 0;
FORMA.createLoop(({ dt }) => {
  const spd = Number(FORMA.params.shredSpeed) || 1;
  if (idle.idle) {
    demoClock += dt;
    if (state === 'idle' && demoClock > 1.15) {
      setState('armed');
    } else if (state === 'armed' && demoClock > 2.0) {
      shredT = 0;
      setState('shredding');
    } else if (state === 'done' && demoClock > 4.8) {
      setState('idle');
      demoClock = 0;
    }
  } else {
    demoClock = 0;
  }

  if (state === 'shredding') {
    shredT += dt * 0.72 * spd;
    strips.forEach((s, i) => {
      const delay = (i % 3) * 0.07 + i * 0.02;
      const local = FORMA.clamp((shredT - delay) * 1.05, 0, 1.38);
      const y = -8 + local * 56;
      const x = Math.sin(local * 4 + i) * 1.8;
      const rot = (i - 3) * 1.2 * local;
      const alpha = local <= 0.04 ? 0 : (local < 0.25 ? local / 0.25 : FORMA.clamp(1.34 - local, 0, 1));
      s.style.opacity = alpha.toFixed(3);
      s.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) rotate(' + rot.toFixed(1) + 'deg)';
    });
    if (shredT >= 1.42) {
      setState('done');
    }
  }
});
`,
  },

  // 46. Circular Ring Upload Button
  {
    slug: 'motion-upload-ring-button',
    section: 'motion',
    group: 'instruments',
    titleZh: '环形进度上传按钮',
    titleEn: 'Circular Ring Upload Button',
    summaryZh: '暗黑阳极铝上传胶囊，点击变形为精密刻度环形上传表盘，进度满格伴随扩散光学波纹平滑展开为 Done 胶囊。',
    summaryEn: 'Dark anodized Upload capsule morphing into a radial micro-ticked upload ring with glowing cyan comet tip and Done completion ripple.',
    tags: ['暗黑质感', '微交互', '加载状态'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '进度环色调', labelEn: 'Ring Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'uploadSpeed', labelZh: '上传速率', labelEn: 'Upload Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
    ],
    designNotes: {
      intentZh: '以黑曜石 Upload 胶囊到暗黑微刻度圆环仪表盘的无缝变形与蓝宝石彗星进度弧呈现沉浸式异步上传体验。',
      intentEn: 'Transitions seamlessly from a dark Upload capsule to a glowing circular micro-ticked upload ring and Done pill with concentric wave pulse.',
      useCasesZh: ['云端素材上传按钮', '头像/附件提交', '暗夜控制台异步提交'],
      useCasesEn: ['Asset upload buttons', 'Attachment submissions', 'Dark-mode async actions'],
      engineeringZh: ['双轴尺寸 Spring 驱动正圆与胶囊变形，同时驱动 SVG 蓝宝石进度弧、内圈微刻度与末端白炽亮点坐标。'],
      engineeringEn: ['Couples dual width/height morph Springs with an SVG glowing progress arc, inner micro-ticks, comet tip dot, and completion ripple.'],
    },
    html: `
<div class="up-stage" id="upStage">
  <div class="up-anchor">
    <div class="up-wave" id="upWave"></div>
    <button class="up-btn idle" id="upBtn" aria-label="Upload">
      <div class="up-ring-wrap" id="upRingWrap">
        <svg class="up-svg" viewBox="0 0 192 192" width="192" height="192">
          <defs>
            <linearGradient id="upGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#93e2ff"/>
              <stop offset="50%" stop-color="var(--accent)"/>
              <stop offset="100%" stop-color="#2563eb"/>
            </linearGradient>
            <filter id="upGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="4" result="b"/>
              <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          <circle cx="96" cy="96" r="85" fill="none" stroke="rgba(255,255,255,0.085)" stroke-width="4.5"/>
          <circle cx="96" cy="96" r="74" fill="none" stroke="rgba(255,255,255,0.075)" stroke-width="1.5" stroke-dasharray="1.5 6.2"/>
          <circle id="upArc" cx="96" cy="96" r="85" fill="none" stroke="url(#upGrad)" stroke-width="5" stroke-linecap="round" stroke-dasharray="534.07" stroke-dashoffset="534.07" transform="rotate(-90 96 96)" filter="url(#upGlow)"/>
          <circle id="upTip" cx="96" cy="11" r="5.6" fill="#ffffff" filter="url(#upGlow)" opacity="0"/>
        </svg>
        <div class="up-dial">
          <svg class="up-arr" viewBox="0 0 16 16" width="19" height="19" fill="none"><path d="M8 12.5V3.5M4.2 7.3L8 3.5L11.8 7.3" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <span class="up-pct mono" id="upPct">0%</span>
        </div>
      </div>
      <div class="up-pill-row up-done-row" id="upDoneRow">
        <span class="up-ok-ico">
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none"><path d="M3.5 8.5L6.5 11.5L12.5 5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
        <span>Done</span>
      </div>
      <div class="up-pill-row up-idle-row" id="upIdleRow">
        <svg viewBox="0 0 18 18" width="20" height="20" fill="none"><path d="M9 11.5V4M6 7L9 4L12 7M3.5 11.5V13.5C3.5 14.1 4 14.5 4.5 14.5H13.5C14 14.5 14.5 14.1 14.5 13.5V11.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <span>Upload</span>
      </div>
    </button>
  </div>
</div>`,
    css: `
[data-theme="dark"] body { background: #040507; }
.up-stage {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
}
.up-anchor {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}
.up-wave {
  position: absolute;
  width: 264px;
  height: 78px;
  border-radius: 999px;
  border: 1.8px solid var(--accent);
  box-shadow: 0 0 28px color-mix(in srgb, var(--accent) 46%, transparent);
  opacity: 0;
  pointer-events: none;
  will-change: transform, opacity;
}
.up-btn {
  position: relative;
  width: 298px;
  height: 90px;
  padding: 0;
  border-radius: 999px;
  border: 1.3px solid rgba(255,255,255,0.14);
  background: radial-gradient(circle at 50% 24%, #222938 0%, #111520 66%, #0a0d14 100%);
  color: #f8fafc;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow:
    0 28px 64px rgba(0,0,0,0.8),
    0 0 48px color-mix(in srgb, var(--accent) 16%, transparent),
    inset 0 1.5px 0 rgba(255,255,255,0.19),
    inset 0 -4px 10px rgba(0,0,0,0.72);
  overflow: visible;
  will-change: width, height;
}
[data-theme="light"] .up-btn {
  box-shadow: 0 18px 36px rgba(15,23,42,0.22);
}
.up-ring-wrap {
  position: absolute;
  width: 192px;
  height: 192px;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transform: scale(0.84);
  pointer-events: none;
  transition: opacity 180ms ease, transform 220ms ease;
}
.up-btn.uploading .up-ring-wrap { opacity: 1; transform: scale(1); }
.up-svg { position: absolute; inset: 0; overflow: visible; }
.up-dial {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}
.up-arr { color: color-mix(in srgb, var(--accent) 76%, #ffffff); }
.up-pct {
  font-size: 30px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: #f8fafc;
  font-variant-numeric: tabular-nums;
}
.up-pill-row {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.012em;
  color: #f1f5f9;
  white-space: nowrap;
  opacity: 0;
  transform: scale(0.9);
  pointer-events: none;
  transition: opacity 200ms ease, transform 240ms ease;
}
.up-btn.done .up-done-row { opacity: 1; transform: scale(1); }
.up-btn.idle .up-idle-row { opacity: 1; transform: scale(1); }
.up-idle-row svg { color: color-mix(in srgb, var(--accent) 72%, #ffffff); }
.up-ok-ico {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--accent) 24%, rgba(56,189,248,0.16));
  border: 1.5px solid color-mix(in srgb, var(--accent) 80%, #ffffff);
  color: color-mix(in srgb, var(--accent) 80%, #ffffff);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 14px color-mix(in srgb, var(--accent) 52%, transparent);
}
`,
    js: `
const stageEl = document.getElementById('upStage');
const btn = document.getElementById('upBtn');
const arc = document.getElementById('upArc');
const tip = document.getElementById('upTip');
const pctEl = document.getElementById('upPct');
const wave = document.getElementById('upWave');
const idle = FORMA.createIdleController(stageEl, 2400);

const CIRC = 2 * Math.PI * 85;
let phase = 'idle', prog = 0, timer = 0, waveT = 1;
const wS = new FORMA.Spring(298, { stiffness: 230, damping: 21 });
const hS = new FORMA.Spring(90, { stiffness: 230, damping: 21 });

function setPhase(next) {
  phase = next;
  timer = 0;
  btn.classList.remove('idle', 'uploading', 'done');
  btn.classList.add(next);
  if (next === 'uploading') {
    prog = 0;
    wS.set(192);
    hS.set(192);
  } else if (next === 'done') {
    wS.set(298);
    hS.set(90);
    waveT = 0;
  } else {
    wS.set(298);
    hS.set(90);
  }
}

btn.addEventListener('click', () => {
  setPhase('uploading');
  idle.markInput();
});

FORMA.createLoop(({ dt }) => {
  const spd = Number(FORMA.params.uploadSpeed) || 1;
  if (phase === 'idle' && idle.idle) {
    timer += dt;
    if (timer > 1.05) setPhase('uploading');
  } else if (phase === 'uploading') {
    prog = Math.min(1, prog + dt * 0.48 * spd);
    if (prog >= 1) setPhase('done');
  } else if (phase === 'done') {
    timer += dt;
    if (timer > 1.65 && idle.idle) setPhase('idle');
  }

  arc.style.strokeDashoffset = (CIRC * (1 - prog)).toFixed(2);
  pctEl.textContent = Math.round(prog * 100) + '%';
  if (phase === 'uploading' && prog > 0.01 && prog < 0.99) {
    const rad = (prog * 360 - 90) * Math.PI / 180;
    tip.setAttribute('cx', (96 + Math.cos(rad) * 85).toFixed(2));
    tip.setAttribute('cy', (96 + Math.sin(rad) * 85).toFixed(2));
    tip.setAttribute('opacity', '1');
  } else {
    tip.setAttribute('opacity', '0');
  }

  if (waveT < 1) {
    waveT = Math.min(1, waveT + dt * 1.45);
    wave.style.transform = 'scale(' + (1 + waveT * 0.16).toFixed(3) + ',' + (1 + waveT * 0.42).toFixed(3) + ')';
    wave.style.opacity = ((1 - waveT) * 0.56).toFixed(3);
  } else {
    wave.style.opacity = '0';
  }

  btn.style.width = wS.step(dt).toFixed(1) + 'px';
  btn.style.height = hS.step(dt).toFixed(1) + 'px';
});
`,
  },

  // 47. Transient Copy Morph Chip
  {
    slug: 'motion-copy-morph-chip',
    section: 'motion',
    group: 'instruments',
    titleZh: '瞬态复制形变胶囊',
    titleEn: 'Transient Copy Morph Chip',
    summaryZh: '纯白陶瓷代码指令复制胶囊，点击触发冰蓝液态玻璃波纹扫过与磨砂蓝 Copied 徽章对勾绘制。',
    summaryEn: 'Ceramic-white CLI copy pill whose action badge morphs into a frosted ice-blue Copied pill with sweeping sky-blue Liquid Glass sheen.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '成功提示色', labelEn: 'Success Color', type: 'color', defaultValue: '#2563eb' },
      { key: 'resetDelay', labelZh: '停留时长', labelEn: 'Hold Time', type: 'range', defaultValue: 1.8, min: 0.8, max: 3.0, step: 0.1, unit: 's' },
    ],
    designNotes: {
      intentZh: '以极简纯白陶瓷胶囊承载 CLI 命令与内置磨砂复制徽章，复制瞬间释放柔和天蓝外晕与液态玻璃高光扫掠。',
      intentEn: 'Pairs a sculpted ceramic CLI pill with a translucent ice-blue Copied morph and soft sky-blue ambient confirmation aura.',
      useCasesZh: ['CLI 安装命令胶囊', 'API Key 复制条', '分享链接快捷拷贝'],
      useCasesEn: ['CLI install snippets', 'API key chips', 'Share-link copy bars'],
      engineeringZh: ['单轴弹簧交叉驱动复制图标旋转缩放、SVG 对勾 stroke-dashoffset 描边与冰蓝玻璃光泽扫过。'],
      engineeringEn: ['Cross-morphs copy and checkmark icons with a single Spring while sweeping a sky-blue glass sheen and outer halo.'],
    },
    html: `
<div class="cp-wrap" id="cpWrap">
  <div class="cp-halo" id="cpHalo"></div>
  <button class="cp-chip" id="cpChip" aria-label="Copy install command">
    <span class="cp-sweep" id="cpSweep"></span>
    <span class="cp-left">
      <span class="cp-prompt mono">&gt;</span>
      <span class="cp-code mono">npx forma add</span>
    </span>
    <span class="cp-badge" id="cpBadge">
      <span class="cp-ico-stack">
        <svg class="cp-ico" id="icoCopy" viewBox="0 0 20 20" width="16" height="16" fill="none">
          <rect x="7" y="7" width="9" height="9" rx="2" stroke="currentColor" stroke-width="1.6"/>
          <path d="M5 13H4.2A1.7 1.7 0 0 1 2.5 11.3V4.2A1.7 1.7 0 0 1 4.2 2.5H11.3A1.7 1.7 0 0 1 13 4.2V5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
        </svg>
        <svg class="cp-ico" id="icoCheck" viewBox="0 0 20 20" width="16" height="16" fill="none">
          <path id="cpCheckPath" d="M4.5 10.5L8.2 14.2L15.8 6.2" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="20" stroke-dashoffset="20"/>
        </svg>
      </span>
      <span class="cp-txt" id="cpTxt">Copy</span>
    </span>
  </button>
</div>`,
    css: `
.cp-wrap {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
}
.cp-halo {
  position: absolute;
  width: 420px;
  height: 150px;
  border-radius: 50%;
  background: radial-gradient(ellipse at 65% 50%, color-mix(in srgb, var(--accent) 20%, #7dd3fc) 0%, color-mix(in srgb, var(--accent) 7%, transparent) 48%, transparent 74%);
  filter: blur(26px);
  opacity: 0;
  pointer-events: none;
  transition: opacity 320ms ease;
}
.cp-wrap.copied .cp-halo { opacity: 0.56; }
.cp-chip {
  position: relative;
  z-index: 2;
  width: 348px;
  max-width: 90vw;
  height: 66px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 8px 8px 24px;
  border-radius: 999px;
  background: linear-gradient(180deg, #ffffff 0%, #f5f8fd 100%);
  border: 1.4px solid rgba(15,23,42,0.08);
  box-shadow:
    0 20px 44px rgba(15,23,42,0.085),
    0 5px 14px rgba(15,23,42,0.045),
    inset 0 1.5px 0 #ffffff;
  color: #0f172a;
  cursor: pointer;
  overflow: hidden;
  transition: border-color 260ms ease, box-shadow 260ms ease, background 260ms ease;
  will-change: transform;
}
[data-theme="dark"] .cp-chip {
  background: linear-gradient(180deg, #1d222e 0%, #121620 100%);
  border-color: rgba(255,255,255,0.1);
  color: #f8fafc;
  box-shadow: 0 20px 44px rgba(0,0,0,0.58);
}
.cp-chip.copied {
  border-color: color-mix(in srgb, var(--accent) 44%, #93c5fd);
  box-shadow:
    0 20px 48px color-mix(in srgb, var(--accent) 18%, rgba(15,23,42,0.06)),
    0 4px 14px color-mix(in srgb, var(--accent) 10%, transparent),
    inset 0 1.5px 0 #ffffff;
}
.cp-sweep {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent 0%, rgba(147,197,253,0.18) 55%, rgba(56,189,248,0.22) 100%);
  opacity: 0;
  pointer-events: none;
  transition: opacity 260ms ease;
}
.cp-chip.copied .cp-sweep { opacity: 1; }
.cp-left {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 10px;
}
.cp-prompt {
  font-size: 14px;
  font-weight: 700;
  color: rgba(15,23,42,0.38);
}
[data-theme="dark"] .cp-prompt { color: rgba(255,255,255,0.45); }
.cp-code {
  font-size: 15.5px;
  font-weight: 500;
  color: #1e293b;
  letter-spacing: -0.01em;
}
[data-theme="dark"] .cp-code { color: #e2e8f0; }
.cp-badge {
  position: relative;
  z-index: 2;
  height: 48px;
  min-width: 104px;
  padding: 0 18px;
  border-radius: 999px;
  background: rgba(15,23,42,0.04);
  border: 1.2px solid rgba(15,23,42,0.06);
  color: #334155;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  font-size: 14.5px;
  font-weight: 600;
  transition: background 240ms ease, color 240ms ease, border-color 240ms ease, box-shadow 240ms ease;
}
[data-theme="dark"] .cp-badge {
  background: rgba(255,255,255,0.06);
  border-color: rgba(255,255,255,0.08);
  color: #e2e8f0;
}
.cp-chip.copied .cp-badge {
  background: linear-gradient(180deg, #eff8ff 0%, #dbeeff 100%);
  border-color: color-mix(in srgb, var(--accent) 40%, #93c5fd);
  color: var(--accent);
  box-shadow:
    0 6px 16px color-mix(in srgb, var(--accent) 18%, transparent),
    inset 0 1.5px 1px rgba(255,255,255,0.92);
}
.cp-ico-stack { position: relative; width: 16px; height: 16px; flex-shrink: 0; }
.cp-ico { position: absolute; inset: 0; will-change: transform, opacity; }
`,
    js: `
const wrap = document.getElementById('cpWrap');
const chip = document.getElementById('cpChip');
const icoCopy = document.getElementById('icoCopy');
const icoCheck = document.getElementById('icoCheck');
const checkPath = document.getElementById('cpCheckPath');
const txt = document.getElementById('cpTxt');
const idle = FORMA.createIdleController(wrap, 2400);

let copied = false, hold = 0;
const morph = new FORMA.Spring(0, { stiffness: 320, damping: 22 });
const sc = new FORMA.Spring(1, { stiffness: 380, damping: 18 });

function triggerCopy() {
  copied = true;
  hold = Number(FORMA.params.resetDelay) || 1.8;
  wrap.classList.add('copied');
  chip.classList.add('copied');
  txt.textContent = 'Copied';
  morph.set(1);
  sc.impulse(-2.2);
}
function resetCopy() {
  copied = false;
  wrap.classList.remove('copied');
  chip.classList.remove('copied');
  txt.textContent = 'Copy';
  morph.set(0);
}

chip.addEventListener('pointerenter', () => {
  if (!copied) triggerCopy();
  idle.markInput();
});
chip.addEventListener('click', () => {
  if (!copied) triggerCopy();
  else resetCopy();
  idle.markInput();
});

let demoPause = 1.9;
FORMA.createLoop(({ dt }) => {
  if (copied) {
    hold -= dt;
    if (hold <= 0 && idle.idle) resetCopy();
  } else if (idle.idle) {
    demoPause -= dt;
    if (demoPause <= 0) { demoPause = 1.5; triggerCopy(); }
  }

  const m = FORMA.clamp(morph.step(dt), 0, 1);
  const s = FORMA.clamp(sc.step(dt), 0.92, 1.06);
  chip.style.transform = 'scale(' + s.toFixed(3) + ')';
  icoCopy.style.opacity = (1 - m).toFixed(3);
  icoCopy.style.transform = 'scale(' + (1 - m * 0.45).toFixed(3) + ') rotate(' + (-m * 45).toFixed(1) + 'deg)';
  icoCheck.style.opacity = m.toFixed(3);
  icoCheck.style.transform = 'scale(' + (0.65 + m * 0.35).toFixed(3) + ')';
  checkPath.style.strokeDashoffset = (20 * (1 - m)).toFixed(2);
});
`,
  },
  // 48. Damped Slide-to-Act Rail
  {
    slug: 'motion-slide-to-act',
    section: 'motion',
    group: 'instruments',
    titleZh: '阻尼滑轨确认条',
    titleEn: 'Damped Slide-to-Act Rail',
    summaryZh: '暗黑阳极铝水平阻尼确认滑轨，配双箭头金属滑块与液态蓝轨迹填充，抵达 82% 末端触发磁吸锁定与扩散波纹。',
    summaryEn: 'Dark anodized horizontal confirmation rail with metallic double-chevron puck, electric-blue glass trail fill, and magnetic end-lock.',
    tags: ['暗黑质感', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '确认主题色', labelEn: 'Action Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'damping', labelZh: '滑轨阻尼', labelEn: 'Rail Damping', type: 'range', defaultValue: 24, min: 14, max: 38, step: 1 },
    ],
    designNotes: {
      intentZh: '以暗黑精密金属滑轨呈现高确认成本操作：流光文字指引滑动，深金属双箭头滑块拖出电光蓝液态轨，越过 82% 即磁吸锁定。',
      intentEn: 'Dark precision confirmation rail combining sleek dark metallic puck, luminous electric-blue fill beam, and magnetic end-lock.',
      useCasesZh: ['生产部署滑动确认', '订单支付滑轨', '紧急呼叫/报警滑条'],
      useCasesEn: ['Deploy confirmations', 'Payment swipe rails', 'Emergency slide triggers'],
      engineeringZh: ['在滑轨末端 82% 处接入磁性吸附阈值，完成后触发双环扩散波纹与图标平滑切换。'],
      engineeringEn: ['Snaps magnetically past 82% travel and fires an optical radial confirmation ripple upon lock.'],
    },
    html: `
<div class="sa-wrap" id="saWrap">
  <div class="sa-ripple" id="saRipple"></div>
  <div class="sa-rail" id="saRail">
    <div class="sa-fill" id="saFill"><span class="sa-fill-edge"></span></div>
    <span class="sa-label" id="saLabel">Slide to deploy</span>
    <div class="sa-knob" id="saKnob">
      <svg class="sa-ico-chev" viewBox="0 0 24 24" width="22" height="22" fill="none">
        <path d="M7.5 7.5L12 12L7.5 16.5M13 7.5L17.5 12L13 16.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <svg class="sa-ico-ok" viewBox="0 0 24 24" width="22" height="22" fill="none">
        <path d="M6.5 12.5L10.2 16.2L17.8 8.2" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </div>
  </div>
</div>`,
    css: `
[data-theme="dark"] body { background: #050608; }
.sa-wrap {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
}
.sa-rail {
  position: relative;
  width: 420px;
  max-width: 92vw;
  height: 82px;
  padding: 8px;
  border-radius: 999px;
  background: linear-gradient(180deg, #151923 0%, #0a0c12 100%);
  border: 1.3px solid rgba(255,255,255,0.12);
  box-shadow:
    0 28px 60px rgba(0,0,0,0.78),
    inset 0 2px 12px rgba(0,0,0,0.86),
    inset 0 1.5px 0 rgba(255,255,255,0.11);
  display: flex;
  align-items: center;
  overflow: hidden;
  touch-action: none;
  transition: border-color 240ms ease, box-shadow 240ms ease;
}
[data-theme="light"] .sa-rail {
  background: linear-gradient(180deg, #ffffff 0%, #eef2f7 100%);
  border-color: rgba(15,23,42,0.1);
  box-shadow: 0 16px 36px rgba(15,23,42,0.1), inset 0 2px 5px rgba(15,23,42,0.06);
}
.sa-rail.done {
  border-color: color-mix(in srgb, var(--accent) 70%, #ffffff);
  box-shadow:
    0 28px 60px rgba(0,0,0,0.74),
    0 0 42px color-mix(in srgb, var(--accent) 36%, transparent),
    inset 0 1.5px 0 rgba(255,255,255,0.24);
}
.sa-fill {
  position: absolute;
  top: 6px;
  bottom: 6px;
  left: 6px;
  width: 68px;
  border-radius: 999px;
  background: linear-gradient(90deg,
    #0b1a44 0%,
    #1d4ed8 58%,
    color-mix(in srgb, var(--accent) 95%, #7dd3fc) 100%);
  box-shadow: inset 0 1px 2px rgba(255,255,255,0.4), 0 0 24px color-mix(in srgb, var(--accent) 44%, transparent);
  opacity: 0;
  pointer-events: none;
}
.sa-fill-edge {
  position: absolute;
  right: 8px;
  top: 4px;
  bottom: 4px;
  width: 18px;
  border-radius: 50%;
  background: radial-gradient(ellipse at center, rgba(255,255,255,0.85) 0%, transparent 72%);
  filter: blur(4px);
}
.sa-ripple {
  position: absolute;
  width: 420px;
  height: 82px;
  border-radius: 999px;
  border: 2px solid color-mix(in srgb, var(--accent) 76%, #ffffff);
  box-shadow: 0 0 24px color-mix(in srgb, var(--accent) 46%, transparent);
  opacity: 0;
  pointer-events: none;
  will-change: transform, opacity;
}
.sa-label {
  position: relative;
  z-index: 2;
  width: 100%;
  text-align: center;
  padding-left: 44px;
  font-size: 16.5px;
  font-weight: 500;
  letter-spacing: -0.01em;
  color: rgba(255,255,255,0.46);
  pointer-events: none;
  transition: color 200ms ease;
}
[data-theme="light"] .sa-label { color: rgba(15,23,42,0.48); }
.sa-rail.done .sa-label {
  color: #ffffff;
  padding-left: 0;
  padding-right: 44px;
  font-weight: 600;
  text-shadow: 0 0 12px color-mix(in srgb, var(--accent) 72%, transparent);
}
.sa-knob {
  position: absolute;
  top: 8px;
  left: 8px;
  z-index: 4;
  width: 66px;
  height: 66px;
  border-radius: 50%;
  background: radial-gradient(circle at 38% 28%, #2e3648 0%, #141824 68%, #0c0f17 100%);
  border: 1.5px solid color-mix(in srgb, var(--accent) 56%, rgba(255,255,255,0.42));
  color: #f0f9ff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow:
    0 8px 22px rgba(0,0,0,0.68),
    0 0 22px color-mix(in srgb, var(--accent) 44%, transparent),
    inset 0 1.5px 1.5px rgba(255,255,255,0.34);
  cursor: grab;
  will-change: transform;
}
.sa-rail.done .sa-knob {
  border-color: #ffffff;
  color: #ffffff;
  box-shadow: 0 0 28px color-mix(in srgb, var(--accent) 72%, transparent), inset 0 1.5px 2px rgba(255,255,255,0.55);
}
.sa-knob:active { cursor: grabbing; }
.sa-knob svg { position: absolute; transition: opacity 200ms ease, transform 220ms ease; }
.sa-ico-ok { opacity: 0; transform: scale(0.5); }
.sa-rail.done .sa-ico-chev { opacity: 0; transform: scale(0.5); }
.sa-rail.done .sa-ico-ok { opacity: 1; transform: scale(1); }
`,
    js: `
const wrap = document.getElementById('saWrap');
const rail = document.getElementById('saRail');
const fill = document.getElementById('saFill');
const ripple = document.getElementById('saRipple');
const label = document.getElementById('saLabel');
const knob = document.getElementById('saKnob');
const idle = FORMA.createIdleController(wrap, 2400);

function getMaxX() {
  return Math.max(120, (rail.clientWidth || 420) - 82);
}

const xS = new FORMA.Spring(0, { stiffness: 260, damping: 24 });
function syncParams() { xS.damping = Number(FORMA.params.damping) || 24; }
syncParams();
FORMA.onUpdate(syncParams);

let dragging = false, sx = 0, ox = 0, done = false, rip = 0, resetT = 0;

function setDone(v) {
  done = v;
  rail.classList.toggle('done', v);
  label.textContent = v ? 'Deployed' : 'Slide to deploy';
  if (v) { rip = 1; resetT = 1.5; }
}

rail.addEventListener('pointerdown', (e) => {
  dragging = true;
  setDone(false);
  const rect = rail.getBoundingClientRect();
  sx = e.clientX;
  ox = FORMA.clamp(e.clientX - rect.left - 41, 0, getMaxX());
  xS.set(ox);
  rail.setPointerCapture(e.pointerId);
  idle.markInput();
});
rail.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const maxX = getMaxX();
  let nx = FORMA.clamp(ox + (e.clientX - sx), 0, maxX);
  if (nx > maxX * 0.82) nx = FORMA.lerp(nx, maxX, 0.72);
  xS.set(nx);
  idle.markInput();
});
rail.addEventListener('pointerup', () => {
  if (!dragging) return;
  dragging = false;
  const maxX = getMaxX();
  if (xS.target > maxX * 0.78) {
    xS.set(maxX);
    setDone(true);
  } else {
    xS.set(0);
  }
});
rail.addEventListener('pointercancel', () => { dragging = false; xS.set(0); });

let demoT = 0;
FORMA.createLoop(({ dt }) => {
  const maxX = getMaxX();
  if (idle.idle) {
    demoT += dt;
    if (demoT < 0.6) {
      if (done) setDone(false);
      xS.set(0);
    } else if (demoT < 3.1) {
      const p = FORMA.smoothstep(0.6, 3.0, demoT);
      xS.set(p * maxX);
      if (p > 0.96 && !done) setDone(true);
    } else if (demoT < 4.3) {
      xS.set(maxX);
    } else if (demoT < 5.0) {
      if (done) setDone(false);
      xS.set(0);
    } else {
      demoT = 0;
    }
  } else {
    demoT = 0;
    if (done && resetT > 0) {
      resetT -= dt;
      if (resetT <= 0) { setDone(false); xS.set(0); }
    }
  }

  const x = FORMA.clamp(xS.step(dt), 0, maxX);
  const ratio = x / maxX;
  knob.style.transform = 'translate3d(' + x.toFixed(2) + 'px,0,0)';
  fill.style.width = (x + 68).toFixed(1) + 'px';
  fill.style.opacity = ratio < 0.02 ? '0' : Math.min(1, 0.35 + ratio * 0.72).toFixed(3);
  if (rip > 0) {
    rip = Math.max(0, rip - dt * 1.45);
    const p = 1 - rip;
    ripple.style.opacity = (rip * 0.65).toFixed(3);
    ripple.style.transform = 'scale(' + (1 + p * 0.1).toFixed(3) + ',' + (1 + p * 0.38).toFixed(3) + ')';
  } else {
    ripple.style.opacity = '0';
  }
});
`,
  },

  // 49. Split Elastic Action Button
  {
    slug: 'motion-split-action-button',
    section: 'motion',
    group: 'instruments',
    titleZh: '分体弹性双态按钮',
    titleEn: 'Split Elastic Action Button',
    summaryZh: '冷白舞台上的黑曜石分体主行动胶囊，右侧独立箭头键触发陶瓷白悬浮下拉菜单并伴随弹性展开与冰蓝高亮选中项。',
    summaryEn: 'Obsidian split Publish CTA with discrete chevron trigger and spring-expanding ceramic dropdown menu on a cool studio stage.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '菜单高亮色', labelEn: 'Active Accent', type: 'color', defaultValue: '#2563eb' },
      { key: 'stiffness', labelZh: '菜单弹性', labelEn: 'Menu Stiffness', type: 'range', defaultValue: 340, min: 180, max: 500, step: 20 },
    ],
    designNotes: {
      intentZh: '以极具建筑感的黑曜石分体按钮兼顾一键主发布与弹性陶瓷白策略菜单，保持极简留白与高对比视觉层级。',
      intentEn: 'Combines an obsidian split primary pill with a spring-animated ceramic dropdown for secondary publish actions.',
      useCasesZh: ['内容发布/定时发布按钮', 'Git Merge/Squash 菜单', '导出格式分体按钮'],
      useCasesEn: ['Publish / Schedule menus', 'Git merge split buttons', 'Export format selectors'],
      engineeringZh: ['单 Spring 同步驱动陶瓷下拉面板缩放、垂直位移与右侧独立箭头 180° 旋转。'],
      engineeringEn: ['Couples ceramic menu scale, vertical reveal, and chevron rotation to one damped Spring.'],
    },
    html: `
<div class="sp-stage" id="spStage">
  <div class="sp-group" id="spGroup">
    <button class="sp-main" id="spMain">
      <svg viewBox="0 0 18 18" width="16" height="16" fill="none"><path d="M9 13V4.5M5.5 8L9 4.5L12.5 8M4 14.5H14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <span id="spMainTxt">Publish</span>
    </button>
    <button class="sp-drop" id="spDrop" aria-label="More options">
      <svg id="spChev" viewBox="0 0 16 16" width="16" height="16"><path d="M4.5 6.2L8 9.8L11.5 6.2" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </button>
  </div>
  <div class="sp-menu" id="spMenu">
    <button class="sp-item active" data-act="Publish">
      <span class="sp-it-l">
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none"><path d="M8 12V3.8M4.8 7L8 3.8L11.2 7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <strong>Publish Live</strong>
      </span>
      <span class="sp-meta">Now</span>
    </button>
    <button class="sp-item" data-act="Schedule">
      <span class="sp-it-l">
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none"><circle cx="8" cy="8" r="5.5" stroke="currentColor" stroke-width="1.5"/><path d="M8 5.2V8.2L10.2 9.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
        <strong>Schedule Drop</strong>
      </span>
      <span class="sp-meta">Thu</span>
    </button>
    <button class="sp-item" data-act="Export">
      <span class="sp-it-l">
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none"><path d="M8 3.5V10.5M5.2 7.8L8 10.6L10.8 7.8M3.5 12.8H12.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <strong>Export Bundle</strong>
      </span>
      <span class="sp-meta mono">.zip</span>
    </button>
  </div>
</div>`,
    css: `
:root:not([data-theme="dark"]) body, [data-theme="light"] body { background: #f8f9fb; }
.sp-stage {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  padding-top: 106px;
  user-select: none;
}
.sp-group {
  display: flex;
  gap: 4px;
  will-change: transform;
}
.sp-main, .sp-drop {
  height: 48px;
  border: 1px solid rgba(255,255,255,0.1);
  background: linear-gradient(180deg, #1b202d 0%, #0d1018 100%);
  color: #f8fafc;
  cursor: pointer;
  font-size: 14.5px;
  font-weight: 600;
  letter-spacing: -0.012em;
  box-shadow:
    0 16px 34px rgba(15,23,42,0.20),
    0 4px 12px rgba(15,23,42,0.11),
    inset 0 1px 0 rgba(255,255,255,0.16);
  transition: background 150ms ease, transform 120ms ease;
}
.sp-main {
  padding: 0 22px 0 20px;
  min-width: 148px;
  border-radius: 14px 5px 5px 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}
.sp-drop {
  width: 46px;
  border-radius: 5px 14px 14px 5px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.sp-main:hover, .sp-drop:hover {
  background: linear-gradient(180deg, #252c3d 0%, #141925 100%);
}
#spChev { will-change: transform; }
.sp-menu {
  margin-top: 10px;
  width: 214px;
  padding: 7px;
  border-radius: 18px;
  background: linear-gradient(180deg, #ffffff 0%, #f6f9fd 100%);
  border: 1px solid rgba(15,23,42,0.075);
  box-shadow:
    0 22px 46px rgba(15,23,42,0.115),
    0 6px 16px rgba(15,23,42,0.055),
    inset 0 1px 0 #ffffff;
  display: flex;
  flex-direction: column;
  gap: 3px;
  transform-origin: center top;
  will-change: transform, opacity;
}
[data-theme="dark"] .sp-menu {
  background: linear-gradient(180deg, #1d222e 0%, #121620 100%);
  border-color: rgba(255,255,255,0.1);
  box-shadow: 0 24px 48px rgba(0,0,0,0.62);
}
.sp-item {
  border: none;
  background: transparent;
  color: #334155;
  padding: 10px 12px;
  border-radius: 11px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13px;
  cursor: pointer;
  transition: background 140ms ease, color 140ms ease;
}
[data-theme="dark"] .sp-item { color: #e2e8f0; }
.sp-item:hover { background: rgba(15,23,42,0.045); }
[data-theme="dark"] .sp-item:hover { background: rgba(255,255,255,0.06); }
.sp-item.active {
  background: color-mix(in srgb, var(--accent) 10%, #eff6ff);
  color: var(--accent);
}
[data-theme="dark"] .sp-item.active {
  background: color-mix(in srgb, var(--accent) 18%, transparent);
}
.sp-it-l { display: flex; align-items: center; gap: 10px; }
.sp-item strong { font-weight: 600; }
.sp-meta { font-size: 12px; color: rgba(15,23,42,0.42); font-weight: 500; }
.sp-item.active .sp-meta { color: color-mix(in srgb, var(--accent) 78%, transparent); }
[data-theme="dark"] .sp-meta { color: rgba(255,255,255,0.45); }
`,
    js: `
const stageEl = document.getElementById('spStage');
const group = document.getElementById('spGroup');
const mainBtn = document.getElementById('spMain');
const mainTxt = document.getElementById('spMainTxt');
const dropBtn = document.getElementById('spDrop');
const chev = document.getElementById('spChev');
const menu = document.getElementById('spMenu');
const items = Array.from(menu.querySelectorAll('.sp-item'));
const idle = FORMA.createIdleController(stageEl, 2400);

let open = false;
let activeIdx = 0;
const openS = new FORMA.Spring(0, { stiffness: 340, damping: 22 });
const pulseS = new FORMA.Spring(1, { stiffness: 400, damping: 20 });

function syncParams() { openS.stiffness = Number(FORMA.params.stiffness) || 340; }
syncParams();
FORMA.onUpdate(syncParams);

function setOpen(v) {
  open = v;
  openS.set(v ? 1 : 0);
  menu.style.pointerEvents = v ? 'auto' : 'none';
}

function selectItem(idx) {
  activeIdx = idx;
  items.forEach((it, i) => it.classList.toggle('active', i === idx));
  mainTxt.textContent = items[idx].dataset.act;
  pulseS.impulse(-1.8);
}

dropBtn.addEventListener('click', () => { setOpen(!open); idle.markInput(); });
mainBtn.addEventListener('click', () => {
  pulseS.impulse(-2.2);
  setOpen(!open);
  idle.markInput();
});
items.forEach((it, idx) => {
  it.addEventListener('click', () => {
    selectItem(idx);
    setOpen(false);
    idle.markInput();
  });
});

let timer = 0.25;
FORMA.createLoop(({ dt }) => {
  if (idle.idle) {
    timer += dt;
    if (timer > 1.25) {
      timer = 0;
      if (open) {
        selectItem((activeIdx + 1) % items.length);
        setOpen(false);
      } else {
        setOpen(true);
      }
    }
  }
  const o = FORMA.clamp(openS.step(dt), 0, 1.15);
  const p = FORMA.clamp(pulseS.step(dt), 0.93, 1.06);
  group.style.transform = 'scale(' + p.toFixed(3) + ')';
  chev.style.transform = 'rotate(' + (o * 180).toFixed(1) + 'deg)';
  menu.style.opacity = FORMA.clamp(o, 0, 1).toFixed(3);
  menu.style.transform = 'translate3d(0,' + ((1 - o) * -12).toFixed(2) + 'px,0) scale(' + (0.93 + o * 0.07).toFixed(3) + ')';
});
`,
  },

  // 50. Dual Range Slider
  {
    slug: 'motion-dual-range-slider',
    section: 'motion',
    group: 'instruments',
    titleZh: '双滑块区间标尺',
    titleEn: 'Dual Range Slider',
    summaryZh: '无框纯白双拇指区间标尺，内置防穿越保护、动态速度倾角黑曜石浮标与区间同步高亮微刻度。',
    summaryEn: 'Frameless dual-thumb range ruler on pure white with velocity-tilting dark price callouts and active blue tick illumination.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '区间高亮色', labelEn: 'Range Accent', type: 'color', defaultValue: '#2563eb' },
      { key: 'minGap', labelZh: '最小间隔', labelEn: 'Min Gap', type: 'range', defaultValue: 18, min: 8, max: 35, step: 1 },
    ],
    designNotes: {
      intentZh: '去除厚重卡片边框，以悬浮双拇指、黑曜石速度倾角读数浮标与同步点亮微刻度尺打造苹果级区间选择器。',
      intentEn: 'Frameless precision range control featuring ceramic thumbs, velocity-tilted dark badges, and live active tick ticks.',
      useCasesZh: ['电商价格区间筛选', '视频片段起止裁剪', '时间段过滤器'],
      useCasesEn: ['Price range filters', 'Media trim bars', 'Date/time window selectors'],
      engineeringZh: ['双 Spring 平滑控制最小/最大拇指，并将拇指瞬时速度映射为上方价格气泡的物理微倾角。'],
      engineeringEn: ['Maps dual thumb Spring velocities to subtle physical callout badge tilt while enforcing gap constraints.'],
    },
    html: `
<div class="dr-wrap" id="drWrap">
  <div class="dr-stage" id="drCard">
    <div class="dr-rail" id="drRail">
      <div class="dr-track"></div>
      <div class="dr-span" id="drSpan"></div>
      <div class="dr-thumb" id="thMin">
        <i class="dr-dot"></i>
        <span class="dr-badge mono" id="bgMin">$16</span>
      </div>
      <div class="dr-thumb" id="thMax">
        <i class="dr-dot"></i>
        <span class="dr-badge mono" id="bgMax">$58</span>
      </div>
    </div>
    <div class="dr-ruler" id="drRuler"></div>
    <div class="dr-labels mono">
      <span>$0</span><span>$25</span><span>$50</span><span>$75</span><span>$100</span>
    </div>
  </div>
</div>`,
    css: `
.dr-wrap {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
}
.dr-stage {
  width: 472px;
  max-width: 90vw;
  padding-top: 56px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.dr-rail {
  position: relative;
  height: 36px;
  display: flex;
  align-items: center;
  cursor: pointer;
  touch-action: none;
}
.dr-track {
  width: 100%;
  height: 7px;
  border-radius: 99px;
  background: #e2e8f0;
  box-shadow: inset 0 1px 3px rgba(15,23,42,0.09);
}
[data-theme="dark"] .dr-track { background: rgba(255,255,255,0.12); }
.dr-span {
  position: absolute;
  height: 7px;
  border-radius: 99px;
  background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 62%, #38bdf8) 0%, var(--accent) 100%);
  box-shadow: 0 0 16px color-mix(in srgb, var(--accent) 48%, transparent);
  pointer-events: none;
}
.dr-thumb {
  position: absolute;
  top: 50%;
  left: 0;
  width: 30px;
  height: 30px;
  margin: -15px 0 0 -15px;
  border-radius: 50%;
  background: radial-gradient(circle at 38% 30%, #ffffff 0%, #f1f5fa 100%);
  border: 1.2px solid rgba(15,23,42,0.08);
  box-shadow:
    0 7px 18px rgba(15,23,42,0.17),
    0 2px 6px color-mix(in srgb, var(--accent) 28%, transparent),
    inset 0 1.5px 1.5px #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: grab;
  will-change: transform;
}
.dr-thumb:active { cursor: grabbing; }
.dr-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 8px color-mix(in srgb, var(--accent) 60%, transparent);
}
.dr-badge {
  position: absolute;
  bottom: 38px;
  left: 50%;
  padding: 6px 13px;
  border-radius: 11px;
  background: #0f172a;
  color: #ffffff;
  font-size: 13.5px;
  font-weight: 600;
  letter-spacing: -0.01em;
  white-space: nowrap;
  pointer-events: none;
  box-shadow: 0 10px 22px rgba(15,23,42,0.22);
  transform-origin: center bottom;
  will-change: transform;
}
.dr-badge::after {
  content: '';
  position: absolute;
  bottom: -5px;
  left: 50%;
  margin-left: -5px;
  width: 0;
  height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 5px solid #0f172a;
}
[data-theme="dark"] .dr-badge { background: #f8fafc; color: #0f172a; }
[data-theme="dark"] .dr-badge::after { border-top-color: #f8fafc; }
.dr-ruler {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  height: 14px;
  padding: 0 2px;
}
.dr-ruler i {
  width: 1.5px;
  height: 6px;
  border-radius: 1px;
  background: rgba(15,23,42,0.16);
  transition: background 120ms ease;
}
.dr-ruler i.maj { height: 11px; width: 1.8px; background: rgba(15,23,42,0.28); }
[data-theme="dark"] .dr-ruler i { background: rgba(255,255,255,0.16); }
[data-theme="dark"] .dr-ruler i.maj { background: rgba(255,255,255,0.3); }
.dr-labels {
  display: flex;
  justify-content: space-between;
  font-size: 11.5px;
  color: rgba(15,23,42,0.40);
  margin-top: -2px;
}
[data-theme="dark"] .dr-labels { color: rgba(255,255,255,0.42); }
`,
    js: `
const wrap = document.getElementById('drWrap');
const rail = document.getElementById('drRail');
const span = document.getElementById('drSpan');
const thMin = document.getElementById('thMin');
const thMax = document.getElementById('thMax');
const bgMin = document.getElementById('bgMin');
const bgMax = document.getElementById('bgMax');
const ruler = document.getElementById('drRuler');
const idle = FORMA.createIdleController(wrap, 2300);

const ticks = [];
for (let i = 0; i <= 20; i++) {
  const el = document.createElement('i');
  const isMaj = i % 5 === 0;
  if (isMaj) el.className = 'maj';
  ruler.appendChild(el);
  ticks.push({ el, val: i * 5, isMaj });
}

const minS = new FORMA.Spring(16, { stiffness: 220, damping: 22 });
const maxS = new FORMA.Spring(58, { stiffness: 220, damping: 22 });
let activeThumb = null;

function setValFromPointer(clientX) {
  const rect = rail.getBoundingClientRect();
  const val = FORMA.clamp(((clientX - rect.left) / rect.width) * 100, 0, 100);
  const gap = Number(FORMA.params.minGap) || 18;
  if (activeThumb === 'min') {
    minS.set(Math.min(val, maxS.target - gap));
  } else if (activeThumb === 'max') {
    maxS.set(Math.max(val, minS.target + gap));
  }
}

wrap.addEventListener('pointerdown', (e) => {
  const rect = rail.getBoundingClientRect();
  const val = ((e.clientX - rect.left) / rect.width) * 100;
  activeThumb = Math.abs(val - minS.value) <= Math.abs(val - maxS.value) ? 'min' : 'max';
  wrap.setPointerCapture(e.pointerId);
  setValFromPointer(e.clientX);
  idle.markInput();
});
wrap.addEventListener('pointermove', (e) => {
  if (!activeThumb) return;
  setValFromPointer(e.clientX);
  idle.markInput();
});
wrap.addEventListener('pointerup', () => { activeThumb = null; });
wrap.addEventListener('pointercancel', () => { activeThumb = null; });

FORMA.createLoop(({ dt, elapsed }) => {
  const gap = Number(FORMA.params.minGap) || 18;
  if (idle.idle) {
    const lo = 26 + 15 * Math.sin(elapsed * 1.25 - 0.9);
    const hi = 70 + 16 * Math.sin(elapsed * 1.0 - 0.6);
    minS.set(FORMA.clamp(lo, 4, hi - gap));
    maxS.set(FORMA.clamp(hi, lo + gap, 96));
  }
  const a = FORMA.clamp(minS.step(dt), 0, 100);
  const b = FORMA.clamp(maxS.step(dt), 0, 100);
  const w = rail.clientWidth || 472;
  const ax = (a / 100) * w;
  const bx = (b / 100) * w;

  thMin.style.transform = 'translate3d(' + ax.toFixed(1) + 'px,0,0)';
  thMax.style.transform = 'translate3d(' + bx.toFixed(1) + 'px,0,0)';
  span.style.left = ax.toFixed(1) + 'px';
  span.style.width = Math.max(0, bx - ax).toFixed(1) + 'px';

  const tiltA = FORMA.clamp(-minS.velocity * 0.16, -12, 12);
  const tiltB = FORMA.clamp(-maxS.velocity * 0.16, -12, 12);
  bgMin.style.transform = 'translateX(-50%) rotate(' + tiltA.toFixed(2) + 'deg)';
  bgMax.style.transform = 'translateX(-50%) rotate(' + tiltB.toFixed(2) + 'deg)';
  bgMin.textContent = '$' + Math.round(a);
  bgMax.textContent = '$' + Math.round(b);

  const accent = FORMA.params.accent || '#2563eb';
  const isDark = FORMA.theme === 'dark';
  const dimMaj = isDark ? 'rgba(255,255,255,0.3)' : 'rgba(15,23,42,0.28)';
  const dimMin = isDark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.14)';
  for (let i = 0; i < ticks.length; i++) {
    const tk = ticks[i];
    const active = tk.val >= a - 1 && tk.val <= b + 1;
    tk.el.style.background = active ? accent : (tk.isMaj ? dimMaj : dimMin);
  }
});
`,
  },

  // 51. Tactile Volume Rocker Pill
  {
    slug: 'motion-volume-rocker-pill',
    section: 'motion',
    group: 'instruments',
    titleZh: '触感阻尼音量滑柱',
    titleEn: 'Tactile Volume Rocker Pill',
    summaryZh: '纯白立式控制中心液态蓝音量滑柱，上下拖拽触及极限产生对数橡皮筋拉伸并实时切换扬声器声波与静音态。',
    summaryEn: 'Vertical ceramic-white Control Center volume capsule with liquid cyan-to-royal-blue fill, rubber-band over-stretch, and dynamic speaker icon.',
    tags: ['极简硬件', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '声柱高亮色', labelEn: 'Bar Color', type: 'color', defaultValue: '#2563eb' },
      { key: 'elasticity', labelZh: '边界弹性', labelEn: 'Elasticity', type: 'range', defaultValue: 0.55, min: 0.2, max: 0.9, step: 0.05 },
    ],
    designNotes: {
      intentZh: '致敬 iOS / visionOS 立式控制中心音量胶囊：陶瓷白外腔、冰蓝至皇室蓝充盈光晕与智能自适应扬声器图标。',
      intentEn: 'Honors vertical iOS Control Center volume sliders with ceramic housing, cyan-to-royal-blue fill bloom, and mute/wave icon states.',
      useCasesZh: ['媒体播放器音量条', '系统控制中心面板', '智能音箱控制台'],
      useCasesEn: ['Media player volume bars', 'OS control centers', 'Smart speaker UIs'],
      engineeringZh: ['在 0%/100% 上下极限调用 FORMA.rubberBand 拉伸胶囊比例并切换三段声波与静音叉号。'],
      engineeringEn: ['Applies vertical FORMA.rubberBand at 0%/100% bounds while morphing speaker waves and mute glyph.'],
    },
    html: `
<div class="vr-wrap" id="vrWrap">
  <div class="vr-bloom" id="vrBloom"></div>
  <div class="vr-pill" id="vrPill">
    <div class="vr-fill" id="vrFill"></div>
    <div class="vr-ticks" id="vrTicks"></div>
    <div class="vr-ico" id="vrIco">
      <svg viewBox="0 0 24 24" width="28" height="28">
        <path d="M4.5 9.6h3.2L12 5.8v12.4l-4.3-3.8H4.5z" fill="currentColor"/>
        <path id="w1" d="M15.2 9.4a3.6 3.6 0 0 1 0 5.2" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round"/>
        <path id="w2" d="M17.8 7a6.8 6.8 0 0 1 0 10" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round"/>
        <g id="wMute" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" opacity="0">
          <line x1="15.5" y1="9.8" x2="20" y2="14.2"/>
          <line x1="20" y1="9.8" x2="15.5" y2="14.2"/>
        </g>
      </svg>
    </div>
  </div>
</div>`,
    css: `
.vr-wrap {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: ns-resize;
  touch-action: none;
  user-select: none;
}
.vr-bloom {
  position: absolute;
  width: 186px;
  height: 290px;
  border-radius: 50%;
  background: radial-gradient(ellipse at center, color-mix(in srgb, var(--accent) 30%, transparent) 0%, transparent 72%);
  filter: blur(28px);
  pointer-events: none;
  will-change: opacity;
}
.vr-pill {
  position: relative;
  width: 114px;
  height: 292px;
  border-radius: 36px;
  background: linear-gradient(180deg, #fafcff 0%, #edf2f8 100%);
  border: 1.2px solid rgba(15,23,42,0.075);
  box-shadow:
    0 26px 56px rgba(15,23,42,0.1),
    0 6px 18px rgba(15,23,42,0.05),
    inset 0 2px 3px #ffffff,
    inset 0 -3px 8px rgba(15,23,42,0.04);
  overflow: hidden;
  will-change: transform;
}
[data-theme="dark"] .vr-pill {
  background: linear-gradient(180deg, #1d222e 0%, #111520 100%);
  border-color: rgba(255,255,255,0.1);
  box-shadow: 0 24px 48px rgba(0,0,0,0.62);
}
.vr-fill {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 75%;
  background: linear-gradient(180deg,
    color-mix(in srgb, var(--accent) 38%, #7dd3fc) 0%,
    color-mix(in srgb, var(--accent) 82%, #3b82f6) 36%,
    var(--accent) 82%,
    color-mix(in srgb, var(--accent) 86%, #1e3a8a) 100%);
  box-shadow: inset 0 2px 2px rgba(255,255,255,0.55);
  pointer-events: none;
  will-change: height;
}
.vr-ticks {
  position: absolute;
  top: 28px;
  bottom: 68px;
  right: 14px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  pointer-events: none;
  z-index: 2;
}
.vr-ticks i {
  width: 7px;
  height: 1.2px;
  border-radius: 1px;
  background: rgba(15,23,42,0.09);
}
.vr-ico {
  position: absolute;
  bottom: 22px;
  left: 0;
  right: 0;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  pointer-events: none;
  transition: color 180ms ease;
}
.vr-ico.dark { color: #64748b; }
[data-theme="dark"] .vr-ico.dark { color: rgba(255,255,255,0.52); }
`,
    js: `
const wrap = document.getElementById('vrWrap');
const bloom = document.getElementById('vrBloom');
const pill = document.getElementById('vrPill');
const fill = document.getElementById('vrFill');
const ticksEl = document.getElementById('vrTicks');
const ico = document.getElementById('vrIco');
const w1 = document.getElementById('w1');
const w2 = document.getElementById('w2');
const wMute = document.getElementById('wMute');
const idle = FORMA.createIdleController(wrap, 2300);

for (let i = 0; i < 12; i++) {
  const tk = document.createElement('i');
  ticksEl.appendChild(tk);
}

const vol = new FORMA.Spring(0.72, { stiffness: 250, damping: 24 });
const stretchS = new FORMA.Spring(0, { stiffness: 260, damping: 18 });
let dragging = false;
let lastX = 0;
let lastY = 0;

function setRaw(raw) {
  vol.set(FORMA.clamp(raw, 0, 1));
  const k = Number(FORMA.params.elasticity) || 0.55;
  if (raw > 1) stretchS.set(FORMA.rubberBand((raw - 1) * 140, 110, k));
  else if (raw < 0) stretchS.set(FORMA.rubberBand(raw * 140, 110, k));
  else stretchS.set(0);
}

function handleY(cy) {
  const r = pill.getBoundingClientRect();
  const raw = 1 - (cy - r.top) / r.height;
  setRaw(raw);
}

wrap.addEventListener('pointerdown', (e) => {
  dragging = true;
  lastX = e.clientX;
  lastY = e.clientY;
  wrap.setPointerCapture(e.pointerId);
  handleY(e.clientY);
  idle.markInput();
});
wrap.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const dy = lastY - e.clientY;
  const dx = lastX - e.clientX;
  lastX = e.clientX;
  lastY = e.clientY;
  if (Math.abs(dy) >= Math.abs(dx) * 0.6) {
    handleY(e.clientY);
  } else {
    setRaw(vol.target - dx / 220);
  }
  idle.markInput();
});
wrap.addEventListener('pointerup', () => { dragging = false; stretchS.set(0); });
wrap.addEventListener('pointercancel', () => { dragging = false; stretchS.set(0); });
wrap.addEventListener('wheel', (e) => {
  e.preventDefault();
  vol.set(FORMA.clamp(vol.target - e.deltaY * 0.0012, 0, 1));
  idle.markInput();
}, { passive: false });

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle) {
    const wave = 0.68 + 0.20 * Math.sin(elapsed * 1.15 - 0.3);
    setRaw(wave);
  }
  const v = FORMA.clamp(vol.step(dt), 0, 1);
  const ov = stretchS.step(dt);

  fill.style.height = (v * 100).toFixed(2) + '%';
  bloom.style.opacity = (v * 0.96).toFixed(3);

  const muted = v < 0.04;
  ico.classList.toggle('dark', v < 0.16);
  wMute.style.opacity = muted ? '1' : '0';
  w1.style.opacity = muted ? '0' : FORMA.smoothstep(0.05, 0.25, v).toFixed(2);
  w2.style.opacity = muted ? '0' : FORMA.smoothstep(0.42, 0.72, v).toFixed(2);

  const sy = 1 + Math.abs(ov) / 220;
  const sx = 1 / Math.sqrt(sy);
  pill.style.transform = 'translate3d(0,' + (-ov * 0.34).toFixed(2) + 'px,0) scaleX(' + sx.toFixed(3) + ') scaleY(' + sy.toFixed(3) + ')';
});
`,
  },

  // 52. Playback Speed Dial Pill
  {
    slug: 'motion-playback-speed-dial',
    section: 'motion',
    group: 'instruments',
    titleZh: '倍速刻度胶囊切换器',
    titleEn: 'Playback Speed Dial Pill',
    summaryZh: '暗黑阳极铝倍速游标标尺，支持 0.5× 至 2.0× 磁吸微调，中央蓝宝石光学准星伴随实时数值胶囊与高斯刻度辉光。',
    summaryEn: 'Dark machined playback speed vernier console (0.5x to 2.0x) on HiDPI Canvas with floating readout badge, cyan bloom, and magnetic stops.',
    tags: ['暗黑质感', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '准星高亮色', labelEn: 'Reticle Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'stiffness', labelZh: '磁吸弹性', labelEn: 'Snap Stiffness', type: 'range', defaultValue: 300, min: 160, max: 480, step: 20 },
    ],
    designNotes: {
      intentZh: '以专业影音硬件游标控制台呈现倍速调节：顶部数显小胶囊与下方暗夜标尺槽精密对齐。',
      intentEn: 'Emulates pro video hardware tempo scrubbers with an inset HiDPI Canvas scrolling vernier track and glowing cyan center reticle.',
      useCasesZh: ['视频播放器倍速条', '播客音频变速器', '动效播放速率切换'],
      useCasesEn: ['Video player speed dials', 'Podcast tempo pickers', 'Animation speed switchers'],
      engineeringZh: ['在 HiDPI 2D Canvas 中亚像素级滚动标尺并在 0.5x / 1.0x / 1.5x / 2.0x 主刻度处自动触发磁吸顿挫与蓝光点亮。'],
      engineeringEn: ['Scrubs subpixel ticks on HiDPI Canvas via drag or wheel with magnetic snapping and cyan Gaussian glow at 0.5x stops.'],
    },
    html: `
<div class="psd-wrap" id="psCard">
  <div class="psd-console">
    <div class="psd-badge" id="psdBadge">
      <span class="psd-val mono" id="psRead">1.0×</span>
    </div>
    <div class="psd-slot" id="psBar">
      <canvas class="psd-canvas" id="psdCanvas"></canvas>
    </div>
  </div>
</div>`,
    css: `
[data-theme="dark"] body { background: #050608; }
.psd-wrap {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
}
.psd-console {
  position: relative;
  width: 446px;
  max-width: 92vw;
  padding: 15px 18px 18px;
  border-radius: 26px;
  background: linear-gradient(180deg, #1b202c 0%, #0d1017 100%);
  border: 1.2px solid rgba(255,255,255,0.11);
  box-shadow:
    0 28px 62px rgba(0,0,0,0.8),
    inset 0 1.5px 0 rgba(255,255,255,0.14),
    inset 0 -3px 8px rgba(0,0,0,0.68);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
[data-theme="light"] .psd-console {
  box-shadow: 0 18px 38px rgba(15,23,42,0.2);
}
.psd-badge {
  height: 30px;
  min-width: 78px;
  padding: 0 16px;
  border-radius: 999px;
  background: #07090e;
  border: 1.2px solid rgba(255,255,255,0.13);
  box-shadow: inset 0 2px 5px rgba(0,0,0,0.88);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: border-color 180ms ease, box-shadow 180ms ease;
}
.psd-badge.snap {
  border-color: color-mix(in srgb, var(--accent) 72%, #ffffff);
  box-shadow: 0 0 18px color-mix(in srgb, var(--accent) 38%, transparent), inset 0 2px 5px rgba(0,0,0,0.88);
}
.psd-val {
  font-size: 14.5px;
  font-weight: 700;
  color: #f8fafc;
  letter-spacing: -0.01em;
  font-variant-numeric: tabular-nums;
}
.psd-slot {
  position: relative;
  width: 100%;
  height: 68px;
  border-radius: 16px;
  background: #07090e;
  border: 1px solid rgba(255,255,255,0.07);
  box-shadow: inset 0 3px 12px rgba(0,0,0,0.92);
  overflow: hidden;
  cursor: ew-resize;
  touch-action: none;
}
.psd-canvas {
  width: 100%;
  height: 100%;
  display: block;
}
`,
    js: `
const card = document.getElementById('psCard');
const bar = document.getElementById('psBar');
const canvas = document.getElementById('psdCanvas');
const ctx = canvas.getContext('2d');
const read = document.getElementById('psRead');
const badge = document.getElementById('psdBadge');
const idle = FORMA.createIdleController(card, 2300);

const W = 410;
const H = 68;
const DPR = Math.min(window.devicePixelRatio || 1, 2);
canvas.width = W * DPR;
canvas.height = H * DPR;
ctx.scale(DPR, DPR);

function hexToRgb(hex) {
  const h = (hex || '#38bdf8').replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

const MIN_SP = 0.5, MAX_SP = 2.0, INC = 0.05, STEP_PX = 16;
const stops = [0.5, 1.0, 1.5, 2.0];

const posS = new FORMA.Spring(1.0, { stiffness: 260, damping: 24 });
function syncParams() { posS.stiffness = Number(FORMA.params.stiffness) || 260; }
syncParams();
FORMA.onUpdate(syncParams);

let dragging = false, sx = 0, sv = 1.0;
card.addEventListener('pointerdown', (e) => {
  dragging = true;
  sx = e.clientX;
  sv = posS.target;
  card.setPointerCapture(e.pointerId);
  idle.markInput();
});
card.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const raw = FORMA.clamp(sv - ((e.clientX - sx) / STEP_PX) * INC, MIN_SP, MAX_SP);
  posS.set(FORMA.magneticSnap(raw, stops, 0.07, 0.72));
  idle.markInput();
});
card.addEventListener('pointerup', () => { dragging = false; });
card.addEventListener('pointercancel', () => { dragging = false; });
bar.addEventListener('wheel', (e) => {
  e.preventDefault();
  const raw = FORMA.clamp(posS.target + e.deltaY * 0.0012, MIN_SP, MAX_SP);
  posS.set(FORMA.magneticSnap(raw, stops, 0.07, 0.72));
  idle.markInput();
}, { passive: false });

function fmtSpeed(v) {
  const r = Math.round(v * 20) / 20;
  if (Math.abs(r - Math.round(r * 10) / 10) < 0.005) return r.toFixed(1) + '×';
  return r.toFixed(2) + '×';
}

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle) {
    const cyc = (elapsed * 0.85) % 3.8;
    let raw;
    if (cyc < 2.8) {
      raw = 1.0 + (cyc / 2.8) * 1.02;
      if (raw > 2.0) raw = 2.0;
    } else {
      raw = 0.5;
    }
    posS.set(FORMA.magneticSnap(raw, stops, 0.06, 0.72));
  }

  const v = FORMA.clamp(posS.step(dt), MIN_SP, MAX_SP);
  read.textContent = fmtSpeed(v);
  badge.classList.toggle('snap', stops.some((s) => Math.abs(v - s) < 0.03));

  const rgb = hexToRgb(FORMA.params.accent || '#38bdf8');
  const cx = W * 0.5;

  ctx.clearRect(0, 0, W, H);

  // Center cyan ambient bloom
  const bloom = ctx.createRadialGradient(cx, 26, 4, cx, 26, 76);
  bloom.addColorStop(0, 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',0.44)');
  bloom.addColorStop(0.45, 'rgba(30, 100, 240, 0.14)');
  bloom.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = bloom;
  ctx.fillRect(0, 0, W, H);

  // Subpixel ticks & labels
  const halfSpan = W * 0.48;
  for (let i = 0; i <= 30; i++) {
    const sp = Number((MIN_SP + i * INC).toFixed(2));
    const dx = ((sp - v) / INC) * STEP_PX;
    if (Math.abs(dx) > halfSpan) continue;
    const x = cx + dx;
    const edgeFade = Math.max(0, 1 - Math.pow(Math.abs(dx) / halfSpan, 2.2));
    const isMaj = i % 10 === 0;
    const isMid = i % 5 === 0 && !isMaj;
    const dist = Math.abs(sp - v);
    const prox = Math.exp(-(dist * dist) / (2 * 0.13 * 0.13));

    const yTop = 12;
    const len = (isMaj ? 24 : isMid ? 18 : 13) + prox * 6;
    ctx.beginPath();
    ctx.moveTo(x, yTop);
    ctx.lineTo(x, yTop + len);
    ctx.lineCap = 'round';
    ctx.lineWidth = (isMaj ? 2.0 : 1.3) + prox * 0.6;

    if (prox > 0.1) {
      const cr = Math.round(FORMA.lerp(rgb.r, 224, prox * 0.7));
      const cg = Math.round(FORMA.lerp(rgb.g, 246, prox * 0.7));
      ctx.strokeStyle = 'rgba(' + cr + ',' + cg + ',255,' + ((0.35 + prox * 0.65) * edgeFade).toFixed(3) + ')';
    } else {
      ctx.strokeStyle = 'rgba(255,255,255,' + ((isMaj ? 0.46 : 0.18) * edgeFade).toFixed(3) + ')';
    }
    ctx.stroke();

    if (isMaj) {
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.font = '600 10.5px "JetBrains Mono", "SF Mono", monospace';
      ctx.fillStyle = prox > 0.2
        ? 'rgba(' + Math.round(FORMA.lerp(rgb.r, 235, prox * 0.5)) + ',' + Math.round(FORMA.lerp(rgb.g, 248, prox * 0.5)) + ',255,' + edgeFade.toFixed(3) + ')'
        : 'rgba(255,255,255,' + (0.36 * edgeFade).toFixed(3) + ')';
      ctx.fillText(sp.toFixed(1) + '×', x, 56);
    }
  }

  // Center luminous reticle needle
  ctx.save();
  ctx.shadowColor = 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',0.95)';
  ctx.shadowBlur = 12;
  const ng = ctx.createLinearGradient(cx, 7, cx, 44);
  ng.addColorStop(0, '#ffffff');
  ng.addColorStop(0.55, 'rgb(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ')');
  ng.addColorStop(1, 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',0.5)');
  ctx.strokeStyle = ng;
  ctx.lineWidth = 2.8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx, 7);
  ctx.lineTo(cx, 44);
  ctx.stroke();
  ctx.restore();
});
`,
  },

  // 53. Fluid Charging Battery Capsule
  {
    slug: 'motion-battery-charge-capsule',
    section: 'motion',
    group: 'instruments',
    titleZh: '液态充能电量胶囊',
    titleEn: 'Fluid Charging Battery Capsule',
    summaryZh: '暗黑透光硬件充能电池胶囊，内含蓝宝石渐变双层涌动波浪液面、微光充能星泡与居中闪电百分比读数。',
    summaryEn: 'Dark smoked-glass battery capsule on HiDPI Canvas with luminous sapphire-cyan double undulating fluid wave, sparkling bubbles, and bolt readout.',
    tags: ['暗黑质感', '光学材质', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '充能液态色', labelEn: 'Charge Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'chargeRate', labelZh: '充能速率', labelEn: 'Charge Rate', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1, unit: 'x' },
    ],
    designNotes: {
      intentZh: '以极简暗夜玻璃电池胶囊承托高饱和蓝宝石涌动液面与微泡星点，让充能读数充满生命力。',
      intentEn: 'Houses an undulating sapphire-to-cyan fluid wave and drifting sparkle bubbles inside a sleek smoked-glass battery shell.',
      useCasesZh: ['桌面/移动端充电小组件', '电动车/储能电量仪', '外设电量浮窗'],
      useCasesEn: ['Charging widgets', 'EV / power-station gauges', 'Accessory battery popovers'],
      engineeringZh: ['在 HiDPI 2D Canvas 圆角裁剪区实时合成双相波浪弯月面、白炽前缘高光与星泡漂移，支持点击与水平拖拽调电。'],
      engineeringEn: ['Synthesizes double-phase wave menisci, specular glass sheen, and drifting micro-bubbles on HiDPI Canvas with click/drag control.'],
    },
    html: `
<div class="bt-stage" id="btWrap">
  <canvas class="bt-canvas" id="btCanvas"></canvas>
</div>`,
    css: `
[data-theme="dark"] body { background: #040507; }
.bt-stage {
  position: relative;
  width: 440px;
  height: 240px;
  max-width: 96vw;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  touch-action: none;
  user-select: none;
}
.bt-canvas {
  width: 100%;
  height: 100%;
  display: block;
}
`,
    js: `
const wrap = document.getElementById('btWrap');
const canvas = document.getElementById('btCanvas');
const ctx = canvas.getContext('2d');
const idle = FORMA.createIdleController(wrap, 2400);

const W = 440;
const H = 240;
const DPR = Math.min(window.devicePixelRatio || 1, 2);
canvas.width = W * DPR;
canvas.height = H * DPR;
ctx.scale(DPR, DPR);

function hexToRgb(hex) {
  const h = (hex || '#38bdf8').replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

const BW = 304;
const BH = 116;
const BX = (W - BW - 14) * 0.5;
const BY = (H - BH) * 0.5;
const PAD = 6;

const bubbles = Array.from({ length: 16 }, (_, i) => ({
  x: 10 + ((i * 29) % 240),
  y: 14 + ((i * 23) % (BH - 28)),
  r: 1.2 + (i % 3) * 0.85,
  spd: 26 + (i % 4) * 14,
  phase: i * 1.1,
}));

let level = 0.30;
const lvlS = new FORMA.Spring(0.30, { stiffness: 90, damping: 18 });
let dragging = false;

function setFromX(clientX) {
  const rect = canvas.getBoundingClientRect();
  const lx = ((clientX - rect.left) / rect.width) * W;
  const ratio = FORMA.clamp((lx - (BX + PAD)) / (BW - PAD * 2), 0.08, 0.98);
  level = ratio;
  lvlS.set(level);
}

wrap.addEventListener('pointerdown', (e) => {
  dragging = true;
  wrap.setPointerCapture(e.pointerId);
  setFromX(e.clientX);
  idle.markInput();
});
wrap.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  setFromX(e.clientX);
  idle.markInput();
});
wrap.addEventListener('pointerup', () => { dragging = false; });
wrap.addEventListener('pointercancel', () => { dragging = false; });

FORMA.createLoop(({ dt, elapsed }) => {
  const rate = Number(FORMA.params.chargeRate) || 1;
  if (idle.idle) {
    const wave = 0.54 + 0.34 * Math.sin(elapsed * 1.1 * rate - 0.85);
    lvlS.set(FORMA.clamp(wave, 0.16, 0.95));
  }
  const v = FORMA.clamp(lvlS.step(dt), 0.08, 1);
  const rgb = hexToRgb(FORMA.params.accent || '#38bdf8');
  const isLight = FORMA.theme === 'light';

  ctx.clearRect(0, 0, W, H);

  // Ambient sapphire glow behind battery
  const glowCx = BX + BW * (0.25 + v * 0.45);
  const amb = ctx.createRadialGradient(glowCx, H * 0.5, 10, glowCx, H * 0.5, 175);
  amb.addColorStop(0, 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',' + (0.24 + v * 0.24).toFixed(3) + ')');
  amb.addColorStop(0.5, 'rgba(30, 82, 235, 0.12)');
  amb.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = amb;
  ctx.fillRect(0, 0, W, H);

  // Terminal nub on right
  const nubX = BX + BW + 4;
  const nubY = H * 0.5 - 20;
  const nubG = ctx.createLinearGradient(nubX, nubY, nubX, nubY + 40);
  nubG.addColorStop(0, 'rgba(255,255,255,0.28)');
  nubG.addColorStop(1, 'rgba(255,255,255,0.09)');
  ctx.fillStyle = nubG;
  ctx.beginPath();
  ctx.roundRect(nubX, nubY, 10, 40, [0, 7, 7, 0]);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Outer smoked-glass battery shell
  ctx.save();
  ctx.shadowColor = isLight ? 'rgba(15,23,42,0.22)' : 'rgba(0,0,0,0.82)';
  ctx.shadowBlur = 36;
  ctx.shadowOffsetY = 16;
  const shG = ctx.createLinearGradient(BX, BY, BX, BY + BH);
  shG.addColorStop(0, '#1c2230');
  shG.addColorStop(0.5, '#0e121c');
  shG.addColorStop(1, '#090b12');
  ctx.fillStyle = shG;
  ctx.beginPath();
  ctx.roundRect(BX, BY, BW, BH, 26);
  ctx.fill();
  ctx.restore();

  // Clipped interior fluid cavity
  const ix = BX + PAD;
  const iy = BY + PAD;
  const iw = BW - PAD * 2;
  const ih = BH - PAD * 2;
  const edgeX = ix + v * iw;

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(ix, iy, iw, ih, 21);
  ctx.clip();

  // Back translucent wave
  const waveAmp = v < 0.97 ? 6.2 : 0;
  ctx.beginPath();
  ctx.moveTo(ix, iy);
  ctx.lineTo(edgeX + 4, iy);
  for (let y = 0; y <= ih; y += 4) {
    const wx = edgeX + 3 + Math.sin(y * 0.055 - elapsed * 3.8 + 1.6) * waveAmp;
    ctx.lineTo(wx, iy + y);
  }
  ctx.lineTo(ix, iy + ih);
  ctx.closePath();
  ctx.fillStyle = 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',0.32)';
  ctx.fill();

  // Front vivid royal-blue -> electric-blue -> cyan-white wave
  const liqG = ctx.createLinearGradient(ix, iy, Math.max(ix + 30, edgeX + 8), iy);
  liqG.addColorStop(0, '#1d4ed8');
  liqG.addColorStop(0.45, '#2563eb');
  liqG.addColorStop(0.84, 'rgb(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ')');
  liqG.addColorStop(1, '#d2f2ff');

  ctx.beginPath();
  ctx.moveTo(ix, iy);
  ctx.lineTo(edgeX, iy);
  for (let y = 0; y <= ih; y += 4) {
    const wx = edgeX + Math.sin(y * 0.058 - elapsed * 4.2) * (waveAmp * 0.72);
    ctx.lineTo(wx, iy + y);
  }
  ctx.lineTo(ix, iy + ih);
  ctx.closePath();
  ctx.fillStyle = liqG;
  ctx.fill();

  // Bright cyan-white meniscus rim edge
  if (v < 0.97) {
    ctx.beginPath();
    for (let y = 0; y <= ih; y += 4) {
      const wx = edgeX + Math.sin(y * 0.058 - elapsed * 4.2) * (waveAmp * 0.72);
      if (y === 0) ctx.moveTo(wx, iy + y);
      else ctx.lineTo(wx, iy + y);
    }
    ctx.strokeStyle = 'rgba(224, 248, 255, 0.85)';
    ctx.lineWidth = 2.0;
    ctx.stroke();
  }

  // Sparkling micro-bubbles drifting rightward inside fluid
  bubbles.forEach((b) => {
    b.x += b.spd * dt * rate;
    if (b.x > v * iw - 8) b.x = 6;
    const bx = ix + b.x;
    const by = iy + b.y + Math.sin(elapsed * 3.2 + b.phase) * 3.5;
    if (bx < edgeX - 8) {
      ctx.fillStyle = 'rgba(230, 248, 255, 0.65)';
      ctx.beginPath();
      ctx.arc(bx, by, b.r, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  // Top glass specular sheen across battery interior
  const topSheen = ctx.createLinearGradient(ix, iy, ix, iy + ih * 0.42);
  topSheen.addColorStop(0, 'rgba(255,255,255,0.16)');
  topSheen.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = topSheen;
  ctx.fillRect(ix, iy, iw, ih * 0.42);

  ctx.restore();

  // Crisp outer glass bezel border
  ctx.strokeStyle = 'rgba(255,255,255,0.20)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(BX + 0.8, BY + 0.8, BW - 1.6, BH - 1.6, 26);
  ctx.stroke();

  // Centered white lightning bolt + bold tabular percentage
  const centerX = BX + BW * 0.5;
  const centerY = BY + BH * 0.5;
  const pctText = Math.round(v * 100) + '%';
  ctx.save();
  ctx.font = '700 28px "SF Pro Display", -apple-system, Inter, sans-serif';
  const tw = ctx.measureText(pctText).width;
  const boltW = 16;
  const gap = 8;
  const startX = centerX - (boltW + gap + tw) * 0.5;

  // Lightning bolt
  ctx.shadowColor = 'rgba(0,0,0,0.55)';
  ctx.shadowBlur = 10;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(startX + 10.5, centerY - 12);
  ctx.lineTo(startX + 2.2, centerY + 1);
  ctx.lineTo(startX + 8.6, centerY + 1);
  ctx.lineTo(startX + 6.5, centerY + 12);
  ctx.lineTo(startX + 15.2, centerY - 1);
  ctx.lineTo(startX + 8.8, centerY - 1);
  ctx.closePath();
  ctx.fill();

  // Percentage text
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(pctText, startX + boltW + gap, centerY + 1);
  ctx.restore();
});
`,
  },

  // 54. Sun-Moon Eclipse Theme Toggle
  {
    slug: 'motion-theme-sun-moon',
    section: 'motion',
    group: 'instruments',
    titleZh: '日夜主题日月蚀切钮',
    titleEn: 'Sun-Moon Eclipse Theme Toggle',
    summaryZh: '悬浮纯白雕塑双环圆形主题切钮，从深空黑曜石八芒烈日丝滑日蚀形变为蓝宝石双星新月。',
    summaryEn: 'Sculpted circular ceramic medallion smoothly eclipsing from an obsidian radiating sun into a royal-blue crescent moon with diamond stars.',
    tags: ['极简硬件', '微交互', '暗色模式'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '月华蓝主色', labelEn: 'Lunar Accent', type: 'color', defaultValue: '#2563eb' },
      { key: 'stiffness', labelZh: '日月蚀弹性', labelEn: 'Eclipse Spring', type: 'range', defaultValue: 260, min: 140, max: 440, step: 20 },
    ],
    designNotes: {
      intentZh: '将主题切换浓缩为一枚纯白陶瓷双倒角圆形徽章，借助精确 SVG 偏心遮罩在深色烈日与蓝宝石双星新月间无缝过渡。',
      intentEn: 'Distills theme toggling into a single double-bevel ceramic medallion using an SVG eclipse mask between navy sun and sapphire moon.',
      useCasesZh: ['深浅模式主题开关', '阅读器护眼切换', 'OS 偏好设置按钮'],
      useCasesEn: ['Light/Dark theme toggles', 'Reader night mode switch', 'OS preference toggles'],
      engineeringZh: ['单轴阻尼 Spring 同步驱动日蚀遮罩圆心偏移、8 道光芒旋转缩放、四角星点闪烁与陶瓷蓝晕投影。'],
      engineeringEn: ['One damped Spring drives eclipse mask offset, 8-ray solar rotation/scale, diamond star twinkle, and outer sapphire shadow.'],
    },
    html: `
<div class="sm-stage" id="smStage">
  <button class="sm-medallion" id="smToggle" aria-label="Toggle day and night theme">
    <span class="sm-inner">
      <svg class="sm-svg" viewBox="0 0 64 64" width="124" height="124">
        <defs>
          <mask id="eclipseMask">
            <rect width="64" height="64" fill="#ffffff"/>
            <circle id="maskCut" cx="58" cy="9" r="12.5" fill="#000000"/>
          </mask>
        </defs>
        <g id="sunRays" stroke="#0f172a" stroke-width="3.4" stroke-linecap="round">
          <line x1="32" y1="6.5" x2="32" y2="13"/>
          <line x1="32" y1="51" x2="32" y2="57.5"/>
          <line x1="6.5" y1="32" x2="13" y2="32"/>
          <line x1="51" y1="32" x2="57.5" y2="32"/>
          <line x1="14" y1="14" x2="18.6" y2="18.6"/>
          <line x1="45.4" y1="45.4" x2="50" y2="50"/>
          <line x1="50" y1="14" x2="45.4" y2="18.6"/>
          <line x1="18.6" y1="45.4" x2="14" y2="50"/>
        </g>
        <circle id="celestialBody" cx="32" cy="32" r="13.2" fill="#0f172a" mask="url(#eclipseMask)"/>
        <g id="lunarStars" fill="var(--accent)">
          <path id="st1" d="M41.5 19.6 L42.4 22.6 L45.4 23.5 L42.4 24.4 L41.5 27.4 L40.6 24.4 L37.6 23.5 L40.6 22.6 Z" opacity="0"/>
          <path id="st2" d="M47.4 27.2 L48.0 29.0 L49.8 29.6 L48.0 30.2 L47.4 32.0 L46.8 30.2 L45.0 29.6 L46.8 29.0 Z" opacity="0"/>
        </g>
      </svg>
    </span>
  </button>
</div>`,
    css: `
.sm-stage {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
}
.sm-medallion {
  position: relative;
  width: 194px;
  height: 194px;
  padding: 15px;
  border-radius: 50%;
  border: 1.2px solid rgba(15,23,42,0.065);
  background: linear-gradient(180deg, #ffffff 0%, #f1f5fb 100%);
  box-shadow:
    0 26px 58px rgba(15,23,42,0.105),
    0 6px 18px rgba(15,23,42,0.05),
    inset 0 2.5px 3px #ffffff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  will-change: transform, box-shadow;
  transition: box-shadow 300ms ease, border-color 300ms ease;
}
[data-theme="dark"] .sm-medallion {
  background: linear-gradient(180deg, #1d222e 0%, #111520 100%);
  border-color: rgba(255,255,255,0.12);
  box-shadow: 0 22px 48px rgba(0,0,0,0.62);
}
.sm-medallion.night {
  border-color: color-mix(in srgb, var(--accent) 22%, rgba(15,23,42,0.06));
  box-shadow:
    0 26px 56px color-mix(in srgb, var(--accent) 26%, rgba(15,23,42,0.08)),
    0 6px 20px color-mix(in srgb, var(--accent) 16%, rgba(15,23,42,0.04)),
    inset 0 2.5px 3px #ffffff;
}
.sm-inner {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  border: 1.2px solid rgba(15,23,42,0.055);
  background: radial-gradient(circle at 38% 30%, #ffffff 0%, #f5f8fd 72%, #ebf0f8 100%);
  box-shadow:
    inset 0 2.5px 6px rgba(15,23,42,0.045),
    0 1.5px 1.5px #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
}
[data-theme="dark"] .sm-inner {
  background: radial-gradient(circle at 38% 30%, #242a38 0%, #141824 75%);
  border-color: rgba(255,255,255,0.08);
  box-shadow: inset 0 2px 6px rgba(0,0,0,0.5);
}
.sm-svg {
  display: block;
  overflow: visible;
}
`,
    js: `
const stageEl = document.getElementById('smStage');
const toggle = document.getElementById('smToggle');
const maskCut = document.getElementById('maskCut');
const rays = document.getElementById('sunRays');
const body = document.getElementById('celestialBody');
const st1 = document.getElementById('st1');
const st2 = document.getElementById('st2');
const idle = FORMA.createIdleController(stageEl, 2400);

let isNight = false;
const tS = new FORMA.Spring(0, { stiffness: 240, damping: 20 });
const popS = new FORMA.Spring(1, { stiffness: 380, damping: 20 });
function syncParams() { tS.stiffness = Number(FORMA.params.stiffness) || 260; }
syncParams();
FORMA.onUpdate(syncParams);

function setNight(v) {
  isNight = v;
  tS.set(v ? 1 : 0);
  toggle.classList.toggle('night', v);
  popS.impulse(-1.9);
}

toggle.addEventListener('pointerenter', () => {
  popS.set(1.035);
});
toggle.addEventListener('pointerleave', () => {
  popS.set(1);
});
toggle.addEventListener('click', () => { setNight(!isNight); idle.markInput(); });

function hexToRgb(hex) {
  const h = (hex || '#2563eb').replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

let timer = 0;
FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle) {
    timer += dt;
    if (timer > 1.05 && !isNight && timer < 3.4) {
      setNight(true);
    } else if (timer >= 3.6) {
      setNight(false);
      timer = 0;
    }
  } else {
    timer = 0;
  }

  const t = FORMA.clamp(tS.step(dt), 0, 1);
  const sc = FORMA.clamp(popS.step(dt), 0.91, 1.08);
  toggle.style.transform = 'scale(' + sc.toFixed(3) + ')';

  const cx = FORMA.lerp(58, 41.2, t);
  const cy = FORMA.lerp(9, 23.0, t);
  const cutR = FORMA.lerp(12.5, 16.4, t);
  maskCut.setAttribute('cx', cx.toFixed(2));
  maskCut.setAttribute('cy', cy.toFixed(2));
  maskCut.setAttribute('r', cutR.toFixed(2));

  const bodyR = FORMA.lerp(13.2, 19.6, t);
  body.setAttribute('r', bodyR.toFixed(2));

  const isDark = FORMA.theme === 'dark';
  const sunRgb = isDark ? { r: 248, g: 250, b: 252 } : { r: 15, g: 23, b: 42 };
  const moonRgb = hexToRgb(FORMA.params.accent || '#2563eb');
  const cr = Math.round(FORMA.lerp(sunRgb.r, moonRgb.r, t));
  const cg = Math.round(FORMA.lerp(sunRgb.g, moonRgb.g, t));
  const cb = Math.round(FORMA.lerp(sunRgb.b, moonRgb.b, t));
  body.setAttribute('fill', 'rgb(' + cr + ',' + cg + ',' + cb + ')');
  rays.setAttribute('stroke', isDark ? '#f8fafc' : '#0f172a');

  const rayScale = Math.max(0, 1 - t * 1.45);
  const rayRot = elapsed * 14 + t * 55;
  rays.setAttribute('transform', 'translate(32 32) rotate(' + rayRot.toFixed(1) + ') scale(' + rayScale.toFixed(3) + ') translate(-32 -32)');
  rays.setAttribute('opacity', rayScale.toFixed(2));

  const starVis = FORMA.clamp((t - 0.52) / 0.48, 0, 1);
  const tw1 = 0.72 + 0.28 * Math.sin(elapsed * 4.2);
  const tw2 = 0.68 + 0.32 * Math.sin(elapsed * 4.2 + 1.9);
  st1.setAttribute('opacity', (starVis * tw1).toFixed(2));
  st2.setAttribute('opacity', (starVis * tw2).toFixed(2));
});
`,
  },
];
