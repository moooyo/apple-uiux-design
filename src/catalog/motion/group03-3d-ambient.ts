import type { ComponentItem } from '../../engine/types';

const FULL_CANVAS_HTML = `<canvas id="cv"></canvas>`;

const FULL_CANVAS_CSS = `
#cv {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  touch-action: none;
  cursor: crosshair;
}
`;

const CANVAS_BOOT = `
const canvas = document.getElementById('cv');
const ctx = canvas.getContext('2d');
let W = 540, H = 338, DPR = 1;
function resize() {
  const rect = stage.getBoundingClientRect();
  W = Math.max(1, rect.width || 540);
  H = Math.max(1, rect.height || 338);
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(W * DPR);
  canvas.height = Math.round(H * DPR);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
resize();
if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize).observe(stage);
window.addEventListener('resize', resize);

function hexRgb(hex, fallback) {
  const s = typeof hex === 'string' ? hex.replace('#', '').trim() : '';
  if (s.length === 6) {
    const n = parseInt(s, 16);
    if (!Number.isNaN(n)) return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  return fallback || [56, 189, 248];
}
function rgba(rgb, a) {
  return 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + a + ')';
}
const idle = FORMA.createIdleController(stage, 2200);
const ptr = { x: 0.5, y: 0.5, px: 270, py: 169, down: false, pulse: 0 };
const sx = new FORMA.Spring(0.5, { stiffness: 120, damping: 18 });
const sy = new FORMA.Spring(0.5, { stiffness: 120, damping: 18 });
stage.addEventListener('pointermove', (e) => {
  const r = stage.getBoundingClientRect();
  ptr.px = e.clientX - r.left;
  ptr.py = e.clientY - r.top;
  ptr.x = FORMA.clamp(ptr.px / Math.max(1, r.width), 0, 1);
  ptr.y = FORMA.clamp(ptr.py / Math.max(1, r.height), 0, 1);
});
stage.addEventListener('pointerdown', (e) => {
  ptr.down = true;
  ptr.pulse = 1;
  const r = stage.getBoundingClientRect();
  ptr.px = e.clientX - r.left;
  ptr.py = e.clientY - r.top;
  ptr.x = FORMA.clamp(ptr.px / Math.max(1, r.width), 0, 1);
  ptr.y = FORMA.clamp(ptr.py / Math.max(1, r.height), 0, 1);
});
window.addEventListener('pointerup', () => { ptr.down = false; });
`;

export const MOTION_GROUP_03: ComponentItem[] = [
  // 55. motion-gyro-resonator
  {
    slug: 'motion-gyro-resonator',
    section: 'motion',
    group: '3d-ambient',
    titleZh: '3D 陀螺仪光学谐振器',
    titleEn: '3D Gyroscope Optical Resonator',
    summaryZh: '嵌套的精密 3D 光学轨道环绕发光蓝宝石核心平滑进动，携带光子卫星与流光尾迹。',
    summaryEn: 'Precision 3D orbital rings precessing around a luminous sapphire glass core with glowing photon beads.',
    tags: ['3D 动效', '暗黑质感', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'rings', labelZh: '光学环数', labelEn: 'Ring Count', type: 'range', defaultValue: 3, min: 2, max: 6, step: 1 },
      { key: 'resonance', labelZh: '进动速率', labelEn: 'Resonance', type: 'range', defaultValue: 1.0, min: 0.2, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '光学主色', labelEn: 'Accent', type: 'color', defaultValue: '#2589ff' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [37, 137, 255]);
  const cyan = [125, 211, 252];
  const ringCount = Math.round(Number(params.rings) || 3);
  const res = Number(params.resonance) || 1.0;

  if (idle.idle) {
    sx.set(0.5 + Math.sin(elapsed * 0.52) * 0.14);
    sy.set(0.5 + Math.cos(elapsed * 0.41) * 0.12);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const nx = sx.step(dt) - 0.5;
  const ny = sy.step(dt) - 0.5;
  ptr.pulse = Math.max(0, ptr.pulse - dt * 1.9);

  ctx.fillStyle = dark ? '#040507' : '#f5f6f9';
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.5;
  const minD = Math.min(W, H);
  const coreR = minD * 0.062 * (1 + 0.04 * Math.sin(elapsed * 2.4 * res) + ptr.pulse * 0.12);
  const fov = minD * 1.5;
  const t = elapsed * res;

  // Soft ambient blue aura behind entire gyroscope
  const aura = ctx.createRadialGradient(cx, cy, coreR * 0.3, cx, cy, minD * 0.36);
  aura.addColorStop(0, rgba(accent, dark ? 0.32 : 0.2));
  aura.addColorStop(0.45, rgba(accent, dark ? 0.09 : 0.06));
  aura.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(cx, cy, minD * 0.36, 0, Math.PI * 2);
  ctx.fill();

  const segs = 96;
  const ringConfigs = [
    { rx: 1.08, ry: 0.45, rz: 0.25, wx: 0.38, wy: 0.52, wz: 0.16, radMul: 0.33, bSpd: 1.35, bOff: 0.4 },
    { rx: 0.52, ry: 1.24, rz: -0.68, wx: -0.44, wy: 0.31, wz: 0.22, radMul: 0.29, bSpd: -1.62, bOff: 2.3 },
    { rx: 1.36, ry: -0.78, rz: 0.94, wx: 0.29, wy: -0.48, wz: -0.19, radMul: 0.25, bSpd: 1.88, bOff: 4.5 },
    { rx: 0.85, ry: 0.92, rz: -1.2, wx: -0.32, wy: -0.36, wz: 0.25, radMul: 0.36, bSpd: -1.18, bOff: 1.1 },
    { rx: 1.62, ry: 0.3, rz: 1.5, wx: 0.26, wy: 0.42, wz: -0.22, radMul: 0.215, bSpd: 2.05, bOff: 3.4 },
    { rx: 0.35, ry: -1.45, rz: 0.5, wx: -0.28, wy: 0.39, wz: 0.18, radMul: 0.385, bSpd: -1.45, bOff: 5.2 },
  ];

  function buildRing(idx) {
    const cfg = ringConfigs[idx % ringConfigs.length];
    const rad = minD * cfg.radMul * (1 + ptr.pulse * 0.06);
    const rx = cfg.rx + t * cfg.wx + ny * 1.45;
    const ry = cfg.ry + t * cfg.wy + nx * 1.65;
    const rz = cfg.rz + t * cfg.wz;
    const cX = Math.cos(rx), sX = Math.sin(rx);
    const cY = Math.cos(ry), sY = Math.sin(ry);
    const cZ = Math.cos(rz), sZ = Math.sin(rz);

    function projectAngle(a) {
      const x0 = Math.cos(a) * rad;
      const y0 = Math.sin(a) * rad;
      const x1 = x0 * cZ - y0 * sZ;
      const y1 = x0 * sZ + y0 * cZ;
      const y2 = y1 * cX;
      const z2 = y1 * sX;
      const x3 = x1 * cY + z2 * sY;
      const z3 = -x1 * sY + z2 * cY;
      const sc = fov / (fov + z3 + minD * 0.35);
      return { x: cx + x3 * sc, y: cy + y2 * sc, z: z3, sc };
    }

    const pts = [];
    for (let i = 0; i <= segs; i++) {
      pts.push(projectAngle((i / segs) * Math.PI * 2));
    }
    const beadAngle = t * cfg.bSpd + cfg.bOff;
    const bead = projectAngle(beadAngle);
    const trail = [];
    const trailSteps = 18;
    const dir = cfg.bSpd >= 0 ? -1 : 1;
    for (let k = 0; k <= trailSteps; k++) {
      trail.push(projectAngle(beadAngle + dir * (k / trailSteps) * 0.85));
    }
    return { pts, bead, trail, rad };
  }

  const rings = [];
  for (let r = 0; r < ringCount; r++) rings.push(buildRing(r));

  function drawRingHalf(ring, frontPass) {
    for (let i = 0; i < segs; i++) {
      const a = ring.pts[i];
      const b = ring.pts[i + 1];
      const zMid = (a.z + b.z) * 0.5;
      const isFront = zMid <= 0;
      if (isFront !== frontPass) continue;
      const depth = FORMA.clamp(1 - (zMid + ring.rad) / (ring.rad * 2), 0.14, 1);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.strokeStyle = dark
        ? 'rgba(' + Math.round(FORMA.lerp(accent[0], 210, depth * 0.6)) + ',' + Math.round(FORMA.lerp(accent[1], 232, depth * 0.6)) + ',255,' + (0.12 + depth * 0.38).toFixed(3) + ')'
        : rgba(accent, 0.16 + depth * 0.42);
      ctx.lineWidth = 0.72 + depth * 0.72;
      ctx.stroke();
    }

    // Photon trail arc
    for (let k = 0; k < ring.trail.length - 1; k++) {
      const a = ring.trail[k];
      const b = ring.trail[k + 1];
      const zMid = (a.z + b.z) * 0.5;
      if ((zMid <= 0) !== frontPass) continue;
      const f = 1 - k / (ring.trail.length - 1);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.strokeStyle = dark
        ? rgba(cyan, f * f * 0.85)
        : rgba(accent, f * f * 0.85);
      ctx.lineWidth = 0.9 + f * 1.6;
      ctx.lineCap = 'round';
      ctx.stroke();
    }

    // Orbiting glowing photon bead
    if ((ring.bead.z <= 0) === frontPass) {
      const b = ring.bead;
      const br = (1.6 + b.sc * 1.05) * (minD / 360);
      const glow = ctx.createRadialGradient(b.x, b.y, 0.25, b.x, b.y, br * 3.6);
      glow.addColorStop(0, '#ffffff');
      glow.addColorStop(0.24, rgba(cyan, dark ? 0.92 : 0.78));
      glow.addColorStop(0.58, rgba(accent, dark ? 0.28 : 0.18));
      glow.addColorStop(1, rgba(accent, 0));
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(b.x, b.y, br * 3.6, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(b.x, b.y, Math.max(1.15, br * 0.55), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 1. Back halves of rings (behind core)
  for (let r = 0; r < rings.length; r++) drawRingHalf(rings[r], false);

  // 2. Central luminous 3D sapphire glass core sphere (soft radiant orb)
  const sphereHalo = ctx.createRadialGradient(cx, cy, coreR * 0.35, cx, cy, coreR * 3.1);
  sphereHalo.addColorStop(0, rgba(accent, dark ? 0.78 : 0.48));
  sphereHalo.addColorStop(0.38, rgba(accent, dark ? 0.32 : 0.18));
  sphereHalo.addColorStop(0.72, rgba(accent, dark ? 0.08 : 0.04));
  sphereHalo.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = sphereHalo;
  ctx.beginPath();
  ctx.arc(cx, cy, coreR * 3.1, 0, Math.PI * 2);
  ctx.fill();

  const lx = cx - coreR * 0.22 + nx * coreR * 0.28;
  const ly = cy - coreR * 0.22 + ny * coreR * 0.28;
  const sphereGrad = ctx.createRadialGradient(lx, ly, coreR * 0.04, cx, cy, coreR * 1.05);
  sphereGrad.addColorStop(0, '#ffffff');
  sphereGrad.addColorStop(0.28, rgba(cyan, 0.98));
  sphereGrad.addColorStop(0.62, rgba(accent, 0.95));
  sphereGrad.addColorStop(0.9, 'rgba(' + Math.round(accent[0] * 0.65) + ',' + Math.round(accent[1] * 0.72) + ',255,0.82)');
  sphereGrad.addColorStop(1, rgba(accent, 0.18));
  ctx.fillStyle = sphereGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
  ctx.fill();

  // Soft luminous inner core specular bloom
  const innerBloom = ctx.createRadialGradient(lx, ly, 0, lx, ly, coreR * 0.62);
  innerBloom.addColorStop(0, 'rgba(255,255,255,0.92)');
  innerBloom.addColorStop(0.45, rgba(cyan, 0.35));
  innerBloom.addColorStop(1, rgba(cyan, 0));
  ctx.fillStyle = innerBloom;
  ctx.beginPath();
  ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
  ctx.fill();

  // 3. Front halves of rings (in front of core)
  for (let r = 0; r < rings.length; r++) drawRingHalf(rings[r], true);
});
`,
  },

  // 56. motion-harmonic-wave
  {
    slug: 'motion-harmonic-wave',
    section: 'motion',
    group: '3d-ambient',
    titleZh: '3D 谐振微点波场',
    titleEn: '3D Harmonic Dot Wave Field',
    summaryZh: '透视 3D 微点矩阵以同心球面谐波向外脉冲起伏，波峰泛起冷冽蓝白光晕并随指针倾斜。',
    summaryEn: 'Perspective 3D dot-matrix dome pulsing with radial concentric harmonic waves and luminous crest halos.',
    tags: ['3D 动效', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'density', labelZh: '点阵密度', labelEn: 'Grid Density', type: 'range', defaultValue: 20, min: 14, max: 28, step: 2 },
      { key: 'amplitude', labelZh: '波峰振幅', labelEn: 'Amplitude', type: 'range', defaultValue: 34, min: 14, max: 52, step: 2 },
      { key: 'accent', labelZh: '波峰光色', labelEn: 'Accent', type: 'color', defaultValue: '#60c8ff' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [96, 200, 255]);
  const cols = Math.round(Number(params.density) || 20);
  const rows = cols;
  const ampBase = (Number(params.amplitude) || 34) * (Math.min(W, H) / 360);

  if (idle.idle) {
    sx.set(0.5 + Math.sin(elapsed * 0.42) * 0.12);
    sy.set(0.5 + Math.cos(elapsed * 0.35) * 0.08);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt);
  const my = sy.step(dt);
  ptr.pulse = Math.max(0, ptr.pulse - dt * 1.5);

  ctx.fillStyle = dark ? '#040507' : '#f4f6f9';
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.56;
  const minD = Math.min(W, H);
  const span = minD * 0.96;
  const fov = minD * 1.28;
  const pitch = 0.50 + (my - 0.5) * 0.2;
  const yaw = (mx - 0.5) * 0.3;
  const cP = Math.cos(pitch), sP = Math.sin(pitch);
  const cY = Math.cos(yaw), sY = Math.sin(yaw);

  const focusX = idle.idle ? 0 : (mx - 0.5) * span * 0.38;
  const focusZ = idle.idle ? 0 : (my - 0.5) * span * 0.38;

  const points = [];
  for (let iz = 0; iz < rows; iz++) {
    const fz = (iz / (rows - 1)) * 2 - 1;
    const z0 = fz * span * 0.5;
    for (let ix = 0; ix < cols; ix++) {
      const fx = (ix / (cols - 1)) * 2 - 1;
      const x0 = fx * span * 0.5;
      const rNorm = Math.hypot(fx, fz);
      if (rNorm > 1.02) continue;

      const edgeMask = Math.pow(FORMA.clamp(1 - rNorm * 0.9, 0, 1), 0.52);
      const dist = Math.hypot(x0 - focusX, z0 - focusZ) / (span * 0.5);
      // Concentric traveling harmonic dome wave with gentle spherical dome arch
      const domeArch = (1 - rNorm * rNorm) * minD * 0.085;
      const phase = dist * 6.0 - elapsed * 2.45;
      const radialWave = Math.sin(phase) * ampBase * (0.78 + 0.24 * Math.cos(elapsed * 0.8));
      const clickWave = ptr.pulse > 0.01 ? Math.sin(dist * 10 - elapsed * 7.5) * ampBase * 0.42 * ptr.pulse : 0;
      const elevation = domeArch + (radialWave + clickWave) * (0.5 + 0.5 * edgeMask);
      const y0 = -elevation + minD * 0.08;

      const x1 = x0 * cY + z0 * sY;
      const z1 = -x0 * sY + z0 * cY;
      const y2 = y0 * cP - z1 * sP;
      const z2 = y0 * sP + z1 * cP;

      const depth = z2 + minD * 0.94;
      if (depth < 40) continue;
      const sc = fov / depth;
      const px = cx + x1 * sc;
      const py = cy + y2 * sc;
      const waveNorm = FORMA.clamp((radialWave / Math.max(1, ampBase)) * 0.5 + 0.5, 0, 1);
      const zFade = FORMA.clamp(1 - (depth - minD * 0.42) / (minD * 1.18), 0.2, 1);
      points.push({ px, py, sc, depth, hNorm: waveNorm, alpha: edgeMask * zFade });
    }
  }

  points.sort((a, b) => b.depth - a.depth);

  for (let i = 0; i < points.length; i++) {
    const p = points[i];
    const bright = Math.pow(p.hNorm, 1.35);
    const rad = Math.max(0.85, (0.95 + bright * 1.35) * p.sc * (minD / 440));
    const a = p.alpha * (0.22 + bright * 0.78);
    if (a < 0.03) continue;

    if (dark && bright > 0.3) {
      const glowR = rad * (1.75 + bright * 1.35);
      const g = ctx.createRadialGradient(p.px, p.py, rad * 0.2, p.px, p.py, glowR);
      g.addColorStop(0, rgba(accent, a * 0.52));
      g.addColorStop(0.55, rgba(accent, a * 0.14));
      g.addColorStop(1, rgba(accent, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.px, p.py, glowR, 0, Math.PI * 2);
      ctx.fill();
    }

    if (dark) {
      const cr = Math.round(FORMA.lerp(accent[0] * 0.65, 245, bright * 0.9));
      const cg = Math.round(FORMA.lerp(accent[1] * 0.85, 253, bright * 0.9));
      const cb = Math.round(FORMA.lerp(accent[2] * 0.96, 255, bright * 0.9));
      ctx.fillStyle = 'rgba(' + cr + ',' + cg + ',' + cb + ',' + a.toFixed(3) + ')';
    } else {
      const cr = Math.round(FORMA.lerp(130, Math.round(accent[0] * 0.35), bright));
      const cg = Math.round(FORMA.lerp(145, Math.round(accent[1] * 0.55), bright));
      const cb = Math.round(FORMA.lerp(165, Math.round(accent[2] * 0.95), bright));
      ctx.fillStyle = 'rgba(' + cr + ',' + cg + ',' + cb + ',' + (a * 0.92).toFixed(3) + ')';
    }
    ctx.beginPath();
    ctx.arc(p.px, p.py, rad, 0, Math.PI * 2);
    ctx.fill();
  }
});
`,
  },

  // 57. motion-magnetic-needles
  {
    slug: 'motion-magnetic-needles',
    section: 'motion',
    group: '3d-ambient',
    titleZh: '磁感指针阵列',
    titleEn: 'Magnetic Compass Needle Field',
    summaryZh: '极简银灰微指针阵列随发光蓝磁极平滑旋转对准，近场点亮通透系统蓝，点击翻转磁极。',
    summaryEn: 'Minimalist silver micro-needle grid rotating smoothly toward a glowing blue magnetic pole with click polarity flip.',
    tags: ['微交互', '背景材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'columns', labelZh: '阵列列数', labelEn: 'Columns', type: 'range', defaultValue: 11, min: 7, max: 16, step: 1 },
      { key: 'strength', labelZh: '磁感响应', labelEn: 'Response', type: 'range', defaultValue: 1.2, min: 0.4, max: 2.2, step: 0.1 },
      { key: 'accent', labelZh: '磁极光色', labelEn: 'Pole Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
let angles = [];
let polarity = 1;
stage.addEventListener('pointerdown', () => { polarity = -polarity; });

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [0, 122, 255]);
  const cols = Math.round(Number(params.columns) || 11);
  const rows = Math.max(5, Math.round(cols * 0.62));
  const str = Number(params.strength) || 1.2;

  if (idle.idle) {
    sx.set(0.5 + Math.sin(elapsed * 1.15) * 0.32);
    sy.set(0.5 + Math.sin(elapsed * 2.3 + 0.6) * 0.26);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const tx = sx.step(dt) * W;
  const ty = sy.step(dt) * H;
  const minD = Math.min(W, H);

  ctx.fillStyle = dark ? '#08090c' : '#ffffff';
  ctx.fillRect(0, 0, W, H);

  // Soft glowing blue magnetic pole aura behind needles
  const poleR = minD * 0.24;
  const rg = ctx.createRadialGradient(tx, ty, 2, tx, ty, poleR);
  rg.addColorStop(0, rgba(accent, dark ? 0.34 : 0.24));
  rg.addColorStop(0.45, rgba(accent, dark ? 0.12 : 0.09));
  rg.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.arc(tx, ty, poleR, 0, Math.PI * 2);
  ctx.fill();

  const gridW = Math.min(W * 0.78, H * 1.32);
  const gridH = gridW * ((rows - 1) / Math.max(1, cols - 1)) * 0.94;
  const startX = (W - gridW) * 0.5;
  const startY = (H - gridH) * 0.5;
  const stepX = gridW / Math.max(1, cols - 1);
  const stepY = gridH / Math.max(1, rows - 1);
  const needleLen = Math.min(stepX, stepY) * 0.44;
  const proxRadius = minD * 0.34;

  const total = cols * rows;
  if (angles.length !== total) {
    angles = new Array(total).fill(0);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        angles[r * cols + c] = Math.atan2(ty - (startY + r * stepY), tx - (startX + c * stepX));
      }
    }
  }

  let idx = 0;
  for (let r = 0; r < rows; r++) {
    const y = startY + r * stepY;
    for (let c = 0; c < cols; c++) {
      const x = startX + c * stepX;
      const dx = tx - x;
      const dy = ty - y;
      const dist = Math.hypot(dx, dy);
      const target = Math.atan2(dy, dx) + (polarity < 0 ? Math.PI : 0);

      let diff = target - angles[idx];
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      const rate = FORMA.clamp(dt * (7.0 + 10 * Math.exp(-dist / proxRadius)) * str, 0.04, 0.55);
      angles[idx] += diff * rate;
      const a = angles[idx];
      const prox = Math.exp(-(dist * dist) / (proxRadius * proxRadius * 0.85));

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(a);

      // Sleek tapered needle gradient (subtle tail -> illuminated blue tip)
      const g = ctx.createLinearGradient(-needleLen * 0.6, 0, needleLen * 0.9, 0);
      if (dark) {
        g.addColorStop(0, 'rgba(148,163,184,' + (0.14 + prox * 0.22).toFixed(3) + ')');
        g.addColorStop(0.55, rgba(accent, 0.25 + prox * 0.65));
        g.addColorStop(1, 'rgba(' + Math.round(FORMA.lerp(180, 235, prox)) + ',' + Math.round(FORMA.lerp(200, 248, prox)) + ',255,' + (0.35 + prox * 0.65).toFixed(3) + ')');
      } else {
        const tailAlpha = 0.22 + prox * 0.28;
        const tipR = Math.round(FORMA.lerp(140, accent[0], 0.22 + prox * 0.78));
        const tipG = Math.round(FORMA.lerp(154, accent[1], 0.22 + prox * 0.78));
        const tipB = Math.round(FORMA.lerp(174, accent[2], 0.22 + prox * 0.78));
        g.addColorStop(0, 'rgba(148,163,184,' + tailAlpha.toFixed(3) + ')');
        g.addColorStop(1, 'rgba(' + tipR + ',' + tipG + ',' + tipB + ',' + (0.42 + prox * 0.58).toFixed(3) + ')');
      }

      ctx.beginPath();
      ctx.moveTo(-needleLen * 0.62, 0);
      ctx.lineTo(needleLen * 0.88, 0);
      ctx.strokeStyle = g;
      ctx.lineWidth = (1.35 + prox * 0.95) * Math.max(0.85, minD / 420);
      ctx.lineCap = 'round';
      ctx.stroke();

      // Tiny dot accent at pointing tip near pole
      if (prox > 0.28) {
        ctx.fillStyle = rgba(accent, prox * 0.85);
        ctx.beginPath();
        ctx.arc(needleLen * 0.88, 0, (1.1 + prox * 0.85) * Math.max(0.85, minD / 420), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      idx++;
    }
  }

  // Crisp hollow magnetic pole ring indicator
  const ringR = Math.max(4.5, minD * 0.015);
  ctx.fillStyle = dark ? 'rgba(8,9,12,0.85)' : 'rgba(255,255,255,0.92)';
  ctx.beginPath();
  ctx.arc(tx, ty, ringR, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = rgba(accent, 0.95);
  ctx.lineWidth = Math.max(1.8, minD * 0.0045);
  ctx.beginPath();
  ctx.arc(tx, ty, ringR, 0, Math.PI * 2);
  ctx.stroke();
});
`,
  },

  // 58. motion-gyro-cube
  {
    slug: 'motion-gyro-cube',
    section: 'motion',
    group: '3d-ambient',
    titleZh: '玻璃线框陀螺体',
    titleEn: 'Glass Wireframe Gyro Cube',
    summaryZh: '清透白晶外框立方体内嵌深邃蓝宝石玻璃核心，双体反向进动并折射微妙角隅光丝。',
    summaryEn: 'Crystal wireframe outer cube housing a vivid luminous sapphire glass inner cube with counter-rotation.',
    tags: ['3D 动效', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'size', labelZh: '几何尺度', labelEn: 'Scale', type: 'range', defaultValue: 96, min: 64, max: 124, step: 2 },
      { key: 'twist', labelZh: '陀螺转速', labelEn: 'Gyro Speed', type: 'range', defaultValue: 1.0, min: 0.2, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '内核光色', labelEn: 'Core Tint', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

const baseVerts = [];
for (let x = -1; x <= 1; x += 2)
  for (let y = -1; y <= 1; y += 2)
    for (let z = -1; z <= 1; z += 2)
      baseVerts.push([x, y, z]);

const cubeEdges = [
  [0,1],[2,3],[4,5],[6,7],
  [0,2],[1,3],[4,6],[5,7],
  [0,4],[1,5],[2,6],[3,7]
];
const cubeFaces = [
  [0,1,3,2],[4,5,7,6],[0,1,5,4],
  [2,3,7,6],[0,2,6,4],[1,3,7,5]
];

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [59, 130, 246]);
  const minD = Math.min(W, H);
  const sz = (Number(params.size) || 96) * (minD / 360);
  const twist = Number(params.twist) || 1.0;

  if (idle.idle) {
    sx.set(0.5 + Math.sin(elapsed * 0.45) * 0.14);
    sy.set(0.5 + Math.cos(elapsed * 0.36) * 0.12);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt) - 0.5;
  const my = sy.step(dt) - 0.5;
  ptr.pulse = Math.max(0, ptr.pulse - dt * 1.9);

  ctx.fillStyle = dark ? '#040507' : '#f4f6fa';
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.5;
  const fov = minD * 1.45;

  function projectCube(scale, rx, ry, rz) {
    const cX = Math.cos(rx), sX = Math.sin(rx);
    const cY = Math.cos(ry), sY = Math.sin(ry);
    const cZ = Math.cos(rz), sZ = Math.sin(rz);
    return baseVerts.map(([vx, vy, vz]) => {
      const x = vx * scale, y = vy * scale, z = vz * scale;
      const x1 = x * cZ - y * sZ, y1 = x * sZ + y * cZ;
      const y2 = y1 * cX - z * sX, z2 = y1 * sX + z * cX;
      const x3 = x1 * cY + z2 * sY, z3 = -x1 * sY + z2 * cY;
      const p = fov / (fov + z3 + minD * 0.55);
      return { x: cx + x3 * p, y: cy + y2 * p, z: z3, p };
    });
  }

  const rxOut = elapsed * 0.44 * twist + my * 2.2 + 0.42;
  const ryOut = elapsed * 0.58 * twist + mx * 2.6 + 0.55;
  const rzOut = elapsed * 0.18 * twist;

  const rxIn = -elapsed * 0.62 * twist + my * 1.6 + 0.25;
  const ryIn = elapsed * 0.88 * twist + mx * 1.9 + 0.9;
  const rzIn = -elapsed * 0.34 * twist;

  const innerScale = sz * (0.50 + 0.025 * Math.sin(elapsed * 2.2) + ptr.pulse * 0.09);
  const outer = projectCube(sz, rxOut, ryOut, rzOut);
  const inner = projectCube(innerScale, rxIn, ryIn, rzIn);

  // Soft sapphire core ambient glow
  const bg = ctx.createRadialGradient(cx, cy, innerScale * 0.12, cx, cy, sz * 1.9);
  bg.addColorStop(0, rgba(accent, dark ? 0.42 : 0.24));
  bg.addColorStop(0.45, rgba(accent, dark ? 0.12 : 0.07));
  bg.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.arc(cx, cy, sz * 1.9, 0, Math.PI * 2);
  ctx.fill();

  // Subtle translucent outer back faces
  const outerFaces = cubeFaces.map((f) => ({
    pts: f.map((i) => outer[i]),
    z: (outer[f[0]].z + outer[f[1]].z + outer[f[2]].z + outer[f[3]].z) * 0.25,
  })).sort((a, b) => b.z - a.z);

  for (let fi = 0; fi < 3; fi++) {
    const face = outerFaces[fi];
    ctx.beginPath();
    ctx.moveTo(face.pts[0].x, face.pts[0].y);
    for (let i = 1; i < 4; i++) ctx.lineTo(face.pts[i].x, face.pts[i].y);
    ctx.closePath();
    ctx.fillStyle = dark ? 'rgba(155,200,255,0.022)' : 'rgba(255,255,255,0.22)';
    ctx.fill();
  }

  // Inner vivid translucent sapphire glass cube (depth-sorted faces)
  const innerFaces = cubeFaces.map((f) => ({
    pts: f.map((i) => inner[i]),
    z: (inner[f[0]].z + inner[f[1]].z + inner[f[2]].z + inner[f[3]].z) * 0.25,
  })).sort((a, b) => b.z - a.z);

  const deepSapphire = [Math.round(accent[0] * 0.45), Math.round(accent[1] * 0.58), Math.min(255, Math.round(accent[2] * 0.92))];
  const brightSapphire = [Math.min(255, accent[0] + 55), Math.min(255, accent[1] + 58), 255];

  for (const face of innerFaces) {
    const front = FORMA.clamp((-face.z + innerScale) / (innerScale * 2), 0, 1);
    ctx.beginPath();
    ctx.moveTo(face.pts[0].x, face.pts[0].y);
    for (let i = 1; i < 4; i++) ctx.lineTo(face.pts[i].x, face.pts[i].y);
    ctx.closePath();
    const fg = ctx.createLinearGradient(face.pts[0].x, face.pts[0].y, face.pts[2].x, face.pts[2].y);
    fg.addColorStop(0, rgba(brightSapphire, 0.26 + front * 0.36));
    fg.addColorStop(0.55, rgba(accent, 0.24 + front * 0.36));
    fg.addColorStop(1, rgba(deepSapphire, 0.34 + front * 0.38));
    ctx.fillStyle = fg;
    ctx.fill();
  }

  // Crisp luminous edges on inner sapphire cube
  for (const [i, j] of cubeEdges) {
    const a = inner[i], b = inner[j];
    const zMid = (a.z + b.z) * 0.5;
    const front = FORMA.clamp((-zMid + innerScale) / (innerScale * 2), 0.28, 1);
    ctx.strokeStyle = 'rgba(215,236,255,' + (0.42 + front * 0.54).toFixed(3) + ')';
    ctx.lineWidth = 0.95 + front * 0.9;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }

  // Very subtle outer front faces for glass sheen
  for (let fi = 3; fi < 6; fi++) {
    const face = outerFaces[fi];
    const front = FORMA.clamp((-face.z + sz) / (sz * 2), 0, 1);
    ctx.beginPath();
    ctx.moveTo(face.pts[0].x, face.pts[0].y);
    for (let i = 1; i < 4; i++) ctx.lineTo(face.pts[i].x, face.pts[i].y);
    ctx.closePath();
    const fg = ctx.createLinearGradient(face.pts[0].x, face.pts[0].y, face.pts[2].x, face.pts[2].y);
    fg.addColorStop(0, dark ? 'rgba(210,234,255,' + (0.018 + front * 0.042).toFixed(3) + ')' : 'rgba(255,255,255,0.28)');
    fg.addColorStop(1, rgba(accent, dark ? 0.015 + front * 0.03 : 0.04));
    ctx.fillStyle = fg;
    ctx.fill();
  }

  // Outer crystal wireframe edges (icy blue-white with soft luminous sheen)
  for (const [i, j] of cubeEdges) {
    const a = outer[i], b = outer[j];
    const zMid = (a.z + b.z) * 0.5;
    const front = FORMA.clamp((-zMid + sz) / (sz * 2), 0.16, 1);
    if (dark) {
      ctx.strokeStyle = rgba(accent, 0.08 + front * 0.18);
      ctx.lineWidth = 2.6 + front * 1.8;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
    ctx.strokeStyle = dark
      ? 'rgba(205,230,255,' + (0.22 + front * 0.72).toFixed(3) + ')'
      : 'rgba(' + Math.round(accent[0] * 0.55) + ',' + Math.round(accent[1] * 0.65) + ',' + Math.round(accent[2] * 0.9) + ',' + (0.28 + front * 0.62).toFixed(3) + ')';
    ctx.lineWidth = 0.9 + front * 1.15;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }

  // Crisp luminous vertex nodes on outer cube
  for (const v of outer) {
    const front = FORMA.clamp((-v.z + sz) / (sz * 2), 0.22, 1);
    const vr = 1.9 + front * 1.6;
    if (dark) {
      const vg = ctx.createRadialGradient(v.x, v.y, 0.2, v.x, v.y, vr * 2.8);
      vg.addColorStop(0, 'rgba(220,240,255,' + (0.45 + front * 0.45).toFixed(3) + ')');
      vg.addColorStop(0.5, rgba(accent, 0.16 + front * 0.16));
      vg.addColorStop(1, rgba(accent, 0));
      ctx.fillStyle = vg;
      ctx.beginPath();
      ctx.arc(v.x, v.y, vr * 2.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = dark ? 'rgba(235,247,255,' + (0.48 + front * 0.52).toFixed(3) + ')' : rgba(accent, 0.58 + front * 0.42);
    ctx.beginPath();
    ctx.arc(v.x, v.y, vr, 0, Math.PI * 2);
    ctx.fill();
  }
});
`,
  },

  // 59. motion-silk-ribbon
  {
    slug: 'motion-silk-ribbon',
    section: 'motion',
    group: '3d-ambient',
    titleZh: '极简波浪丝带群',
    titleEn: 'Minimalist Flowing Silk Ribbons',
    summaryZh: '轻盈层叠的蔚蓝半透明薄纱丝带束在纯白画布中央舒展游移，两端渐隐如呼吸般优雅。',
    summaryEn: 'Sculptural bundle of gossamer blue translucent silk strands floating gracefully across a pure white canvas.',
    tags: ['背景材质', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'ribbons', labelZh: '丝带层数', labelEn: 'Strands', type: 'range', defaultValue: 11, min: 5, max: 18, step: 1 },
      { key: 'flow', labelZh: '流动速率', labelEn: 'Flow Speed', type: 'range', defaultValue: 1.0, min: 0.3, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '丝绸主色', labelEn: 'Silk Tint', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [59, 130, 246]);
  const sky = [56, 189, 248];
  const count = Math.round(Number(params.ribbons) || 11);
  const flow = Number(params.flow) || 1.0;

  if (idle.idle) {
    sx.set(0.5 + Math.sin(elapsed * 0.55) * 0.2);
    sy.set(0.5 + Math.cos(elapsed * 0.48) * 0.14);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt);
  const my = sy.step(dt);

  ctx.fillStyle = dark ? '#05060a' : '#ffffff';
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.5;
  const minD = Math.min(W, H);
  const spanW = Math.min(W * 0.80, H * 1.36);
  const startX = cx - spanW * 0.5;
  const t = elapsed * flow;

  const steps = 110;
  const amp = minD * 0.135;

  function evalSilkY(u, f) {
    const env = Math.pow(Math.sin(u * Math.PI), 1.6);
    const pDist = u - mx;
    const ptrLift = Math.exp(-pDist * pDist * 16) * (my - 0.5) * minD * 0.22 * env;
    const phaseShift = f * 0.16;
    const spreadY = f * minD * 0.026;
    const w1 = Math.sin(u * Math.PI * 2.2 - t * 1.25 + phaseShift) * amp * 0.78;
    const w2 = Math.sin(u * Math.PI * 3.4 + t * 0.82 - phaseShift * 1.15) * amp * 0.24;
    const fan = Math.sin(u * Math.PI * 1.8 - t * 0.7 + f * 0.65) * spreadY;
    return cy + (w1 + w2 + fan) * env + ptrLift;
  }

  // Soft hugging pale-blue ambient mist anchored along the silk curve
  for (let k = 0; k < 3; k++) {
    const u = 0.28 + k * 0.22;
    const gx = startX + u * spanW;
    const gy = evalSilkY(u, 0);
    const gr = spanW * 0.22;
    const aura = ctx.createRadialGradient(gx, gy, minD * 0.015, gx, gy, gr);
    aura.addColorStop(0, rgba(sky, dark ? 0.15 : 0.11));
    aura.addColorStop(0.55, rgba(accent, dark ? 0.05 : 0.035));
    aura.addColorStop(1, rgba(accent, 0));
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(gx, gy, gr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Continuous gossamer translucent silk veil between outer strand bounds
  const upperPts = [];
  const lowerPts = [];
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const x = startX + u * spanW;
    upperPts.push([x, evalSilkY(u, -1)]);
    lowerPts.push([x, evalSilkY(u, 1)]);
  }
  const veilG = ctx.createLinearGradient(startX, cy, startX + spanW, cy);
  veilG.addColorStop(0, rgba(sky, 0));
  veilG.addColorStop(0.22, rgba(sky, dark ? 0.14 : 0.12));
  veilG.addColorStop(0.5, rgba(accent, dark ? 0.22 : 0.18));
  veilG.addColorStop(0.78, rgba(sky, dark ? 0.14 : 0.12));
  veilG.addColorStop(1, rgba(sky, 0));
  ctx.beginPath();
  ctx.moveTo(upperPts[0][0], upperPts[0][1]);
  for (let i = 1; i <= steps; i++) ctx.lineTo(upperPts[i][0], upperPts[i][1]);
  for (let i = steps; i >= 0; i--) ctx.lineTo(lowerPts[i][0], lowerPts[i][1]);
  ctx.closePath();
  ctx.fillStyle = veilG;
  ctx.fill();

  const strandCount = Math.max(14, count + 6);
  for (let r = 0; r < strandCount; r++) {
    const f = strandCount > 1 ? (r / (strandCount - 1)) * 2 - 1 : 0; // -1..1
    const coreWeight = Math.exp(-f * f * 2.6);
    const col = [
      Math.round(FORMA.lerp(sky[0], accent[0], coreWeight)),
      Math.round(FORMA.lerp(sky[1], accent[1], coreWeight)),
      Math.round(FORMA.lerp(sky[2], accent[2], coreWeight)),
    ];

    const g = ctx.createLinearGradient(startX, cy, startX + spanW, cy);
    const peakAlpha = dark
      ? 0.06 + coreWeight * 0.44
      : 0.05 + coreWeight * 0.42;
    g.addColorStop(0, rgba(col, 0));
    g.addColorStop(0.18, rgba(col, peakAlpha * 0.55));
    g.addColorStop(0.5, rgba(col, peakAlpha));
    g.addColorStop(0.82, rgba(col, peakAlpha * 0.55));
    g.addColorStop(1, rgba(col, 0));

    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const x = startX + u * spanW;
      const y = evalSilkY(u, f);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = g;
    ctx.lineWidth = (0.75 + coreWeight * 1.9) * Math.max(0.85, minD / 380);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
  }

  // Luminous crisp specular core silk spine
  const spineG = ctx.createLinearGradient(startX, cy, startX + spanW, cy);
  spineG.addColorStop(0, rgba(accent, 0));
  spineG.addColorStop(0.22, rgba(sky, dark ? 0.52 : 0.42));
  spineG.addColorStop(0.5, rgba(accent, dark ? 0.88 : 0.8));
  spineG.addColorStop(0.78, rgba(sky, dark ? 0.52 : 0.42));
  spineG.addColorStop(1, rgba(accent, 0));
  ctx.beginPath();
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const x = startX + u * spanW;
    const y = evalSilkY(u, 0);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = spineG;
  ctx.lineWidth = Math.max(1.8, minD * 0.0072);
  ctx.stroke();
});
`,
  },

  // 60. motion-gravity-orbit
  {
    slug: 'motion-gravity-orbit',
    section: 'motion',
    group: '3d-ambient',
    titleZh: '双星引力透镜球',
    titleEn: 'Binary Gravity Lensing Orbs',
    summaryZh: '双生发光蓝白星体绕中心平稳公转，实时牵引弯曲时空坐标网格并在星周泛起透镜微光。',
    summaryEn: 'Twin luminous sapphire-white orbs orbiting and warping a radially faded spacetime mesh with local lensing glow.',
    tags: ['3D 动效', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'mass', labelZh: '引力曲率', labelEn: 'Gravity Well', type: 'range', defaultValue: 1.2, min: 0.4, max: 2.2, step: 0.1 },
      { key: 'orbitRadius', labelZh: '轨道半径', labelEn: 'Orbit Radius', type: 'range', defaultValue: 74, min: 40, max: 112, step: 4 },
      { key: 'accent', labelZh: '双星光色', labelEn: 'Star Tint', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [56, 189, 248]);
  const mass = Number(params.mass) || 1.2;
  const minD = Math.min(W, H);
  const oRad = (Number(params.orbitRadius) || 74) * (minD / 360);

  if (idle.idle) {
    sx.set(0.5);
    sy.set(0.5);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt) * W;
  const my = sy.step(dt) * H;
  const pointerActive = !idle.idle;

  ctx.fillStyle = dark ? '#040507' : '#f4f6fa';
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.5;
  const ang = elapsed * 1.18;
  const wellPower = (minD * minD) * 0.015 * mass;
  const soften = (minD * 0.095) * (minD * 0.095);
  const s1 = { x: cx + Math.cos(ang) * oRad, y: cy + Math.sin(ang) * oRad * 0.66, m: wellPower };
  const s2 = { x: cx - Math.cos(ang) * oRad, y: cy - Math.sin(ang) * oRad * 0.66, m: wellPower };
  const wells = pointerActive ? [s1, s2, { x: mx, y: my, m: wellPower * 0.85 }] : [s1, s2];

  function warp(x, y) {
    let ox = x, oy = y, energy = 0;
    for (let i = 0; i < wells.length; i++) {
      const w = wells[i];
      const dx = w.x - ox;
      const dy = w.y - oy;
      const d2 = dx * dx + dy * dy + soften;
      const pull = Math.min(0.62, w.m / d2);
      ox += dx * pull;
      oy += dy * pull;
      energy += pull;
    }
    return [ox, oy, Math.min(1, energy * 1.85)];
  }

  const gridW = Math.min(W * 0.78, minD * 1.16);
  const gridH = Math.min(H * 0.74, minD * 0.84);
  const startX = cx - gridW * 0.5;
  const startY = cy - gridH * 0.5;
  const cols = 15, rows = 11;
  const sub = 3;
  const gx = gridW / (cols - 1);
  const gy = gridH / (rows - 1);

  function edgeFade(x, y) {
    const nx = (x - cx) / (gridW * 0.54);
    const ny = (y - cy) / (gridH * 0.56);
    const r = Math.hypot(nx, ny);
    return Math.pow(FORMA.clamp(1 - r * 0.94, 0, 1), 1.25);
  }

  // Draw warped spacetime grid with per-segment radial edge fade + gravitational brightening
  ctx.lineWidth = Math.max(0.85, minD / 440);
  for (let r = 0; r < rows; r++) {
    const baseY = startY + r * gy;
    const totalSegs = (cols - 1) * sub;
    let prev = warp(startX, baseY);
    for (let c = 1; c <= totalSegs; c++) {
      const bx = startX + (c / totalSegs) * gridW;
      const cur = warp(bx, baseY);
      const fade = edgeFade((bx + (startX + ((c - 1) / totalSegs) * gridW)) * 0.5, baseY);
      if (fade > 0.01) {
        const e = (prev[2] + cur[2]) * 0.5;
        ctx.strokeStyle = dark
          ? 'rgba(' + Math.round(FORMA.lerp(148, 225, e)) + ',' + Math.round(FORMA.lerp(185, 245, e)) + ',255,' + (fade * (0.22 + e * 0.58)).toFixed(3) + ')'
          : rgba(accent, fade * (0.16 + e * 0.52));
        ctx.beginPath();
        ctx.moveTo(prev[0], prev[1]);
        ctx.lineTo(cur[0], cur[1]);
        ctx.stroke();
      }
      prev = cur;
    }
  }
  for (let c = 0; c < cols; c++) {
    const baseX = startX + c * gx;
    const totalSegs = (rows - 1) * sub;
    let prev = warp(baseX, startY);
    for (let r = 1; r <= totalSegs; r++) {
      const by = startY + (r / totalSegs) * gridH;
      const cur = warp(baseX, by);
      const fade = edgeFade(baseX, (by + (startY + ((r - 1) / totalSegs) * gridH)) * 0.5);
      if (fade > 0.01) {
        const e = (prev[2] + cur[2]) * 0.5;
        ctx.strokeStyle = dark
          ? 'rgba(' + Math.round(FORMA.lerp(148, 225, e)) + ',' + Math.round(FORMA.lerp(185, 245, e)) + ',255,' + (fade * (0.22 + e * 0.58)).toFixed(3) + ')'
          : rgba(accent, fade * (0.16 + e * 0.52));
        ctx.beginPath();
        ctx.moveTo(prev[0], prev[1]);
        ctx.lineTo(cur[0], cur[1]);
        ctx.stroke();
      }
      prev = cur;
    }
  }

  // Twin luminous cyan-white binary stars
  const starR = Math.max(6.5, minD * 0.021);
  [s1, s2].forEach((s) => {
    const outerHalo = ctx.createRadialGradient(s.x, s.y, starR * 0.12, s.x, s.y, starR * 4.4);
    outerHalo.addColorStop(0, '#ffffff');
    outerHalo.addColorStop(0.16, 'rgba(195, 240, 255, 0.95)');
    outerHalo.addColorStop(0.36, rgba(accent, dark ? 0.68 : 0.48));
    outerHalo.addColorStop(0.68, rgba(accent, dark ? 0.16 : 0.1));
    outerHalo.addColorStop(1, rgba(accent, 0));
    ctx.fillStyle = outerHalo;
    ctx.beginPath();
    ctx.arc(s.x, s.y, starR * 4.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(s.x, s.y, starR * 0.48, 0, Math.PI * 2);
    ctx.fill();
  });
});
`,
  },

  // 61. motion-origami-flip
  {
    slug: 'motion-origami-flip',
    section: 'motion',
    group: '3d-ambient',
    titleZh: '几何折纸翻转片',
    titleEn: 'Geometric Origami 3D Flip',
    summaryZh: '极简 4×2 圆角瓷白方砖阵列沿对角波浪依次 3D 翻转，展露深邃钴蓝釉面与白色菱形徽标。',
    summaryEn: 'Minimalist 4×2 porcelain tile grid cascading diagonally in crisp 3D flip to reveal cobalt blue diamond faces.',
    tags: ['3D 动效'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'foldAngle', labelZh: '透视景深', labelEn: 'Perspective', type: 'range', defaultValue: 1.0, min: 0.4, max: 1.6, step: 0.1 },
      { key: 'waveSpeed', labelZh: '翻转速率', labelEn: 'Wave Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1 },
      { key: 'accent', labelZh: '背面彩釉', labelEn: 'Reverse Tint', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `<div class="ori-stage" id="ori-stage"><div class="ori-grid" id="ori-grid"></div></div>`,
    css: `
.ori-stage {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #ffffff;
  user-select: none;
  cursor: pointer;
}
[data-theme="dark"] .ori-stage {
  background: #06070a;
}
.ori-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: repeat(2, 1fr);
  gap: clamp(10px, 2.2vmin, 18px);
  perspective: 900px;
}
.ori-tile {
  width: clamp(58px, 14vmin, 102px);
  height: clamp(58px, 14vmin, 102px);
  position: relative;
  transform-style: preserve-3d;
  will-change: transform;
}
.ori-face {
  position: absolute;
  inset: 0;
  border-radius: clamp(12px, 2.6vmin, 20px);
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}
.ori-front {
  background: linear-gradient(160deg, #ffffff 0%, #f3f5f9 100%);
  border: 1px solid rgba(15, 23, 42, 0.06);
  box-shadow:
    0 10px 24px rgba(15, 23, 42, 0.07),
    0 2px 5px rgba(15, 23, 42, 0.04),
    inset 0 1px 0 rgba(255, 255, 255, 0.95);
}
[data-theme="dark"] .ori-front {
  background: linear-gradient(160deg, #1b1e28 0%, #11131a 100%);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.08);
}
.ori-dot {
  width: clamp(4px, 0.9vmin, 6px);
  height: clamp(4px, 0.9vmin, 6px);
  border-radius: 50%;
  background: rgba(148, 163, 184, 0.65);
}
.ori-back {
  transform: rotateY(180deg);
  background: linear-gradient(155deg, color-mix(in srgb, var(--tile-accent, #2563eb) 78%, #60a5fa) 0%, var(--tile-accent, #2563eb) 52%, color-mix(in srgb, var(--tile-accent, #2563eb) 76%, #1e3a8a) 100%);
  border: 1px solid rgba(255, 255, 255, 0.24);
  box-shadow:
    0 14px 30px color-mix(in srgb, var(--tile-accent, #2563eb) 36%, transparent),
    0 3px 8px color-mix(in srgb, var(--tile-accent, #2563eb) 22%, transparent),
    inset 0 1px 1px rgba(255, 255, 255, 0.4);
}
.ori-diamond {
  width: clamp(16px, 3.6vmin, 26px);
  height: clamp(16px, 3.6vmin, 26px);
  border: 1.8px solid rgba(255, 255, 255, 0.92);
  border-radius: 2px;
  transform: rotate(45deg);
  box-shadow: 0 0 10px rgba(255, 255, 255, 0.25);
}
`,
    js: `
const gridEl = document.getElementById('ori-grid');
const tiles = [];
const cols = 4, rows = 2;
for (let r = 0; r < rows; r++) {
  for (let c = 0; c < cols; c++) {
    const el = document.createElement('div');
    el.className = 'ori-tile';
    el.innerHTML = '<div class="ori-face ori-front"><span class="ori-dot"></span></div><div class="ori-face ori-back"><span class="ori-diamond"></span></div>';
    gridEl.appendChild(el);
    tiles.push({ el, r, c, diag: c + r, manualOffset: 0, cur: 0 });
  }
}

let params = Object.assign({}, FORMA.params);
function applyOriAccent() {
  stage.style.setProperty('--tile-accent', params.accent || '#2563eb');
}
applyOriAccent();
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); applyOriAccent(); });
let cycleShift = 0;
stage.addEventListener('pointerdown', (e) => {
  const rect = gridEl.getBoundingClientRect();
  const relX = (e.clientX - rect.left) / Math.max(1, rect.width);
  const relY = (e.clientY - rect.top) / Math.max(1, rect.height);
  if (relX >= 0 && relX <= 1 && relY >= 0 && relY <= 1) {
    cycleShift += 1.6;
  } else {
    cycleShift += 2.2;
  }
});

function smoothstep(edge0, edge1, x) {
  const t = FORMA.clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

FORMA.createLoop(({ dt, elapsed }) => {
  const perspFactor = Number(params.foldAngle) || 1.0;
  const speed = Number(params.waveSpeed) || 1.0;
  gridEl.style.perspective = Math.round(920 / Math.max(0.4, perspFactor)) + 'px';

  // 5.6s cascade cycle matching reference beats: white -> diagonal wave -> hold blue -> wave back
  const period = 5.6;
  const phase = ((elapsed * speed + cycleShift) % period + period) % period;

  for (let i = 0; i < tiles.length; i++) {
    const tile = tiles[i];
    const delay = tile.diag * 0.27;
    let target = 0;
    if (phase < 3.15) {
      target = smoothstep(1.05 + delay, 1.56 + delay, phase);
    } else {
      target = 1 - smoothstep(3.45 + delay, 3.96 + delay, phase);
    }
    tile.cur += (target - tile.cur) * Math.min(1, dt * 16);
    const deg = tile.cur * 180;
    const lift = Math.sin(tile.cur * Math.PI) * 18 * perspFactor;
    tile.el.style.transform = 'translateZ(' + lift.toFixed(1) + 'px) rotateY(' + deg.toFixed(2) + 'deg)';
  }
});
`,
  },

  // 62. motion-horizon-wave
  {
    slug: 'motion-horizon-wave',
    section: 'motion',
    group: '3d-ambient',
    titleZh: '深海地平线光波',
    titleEn: 'Deep Horizon Perspective Wave',
    summaryZh: '悬浮于深邃暗夜中的层叠蓝白等高线海浪光纹，波峰泛起冷冽冰蓝高光并向四周渐隐。',
    summaryEn: 'Floating stacked sapphire topographic ocean wave contours with a drifting luminous crest fading into darkness.',
    tags: ['3D 动效', '暗黑质感', '背景材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'elevation', labelZh: '波涛起伏', labelEn: 'Elevation', type: 'range', defaultValue: 30, min: 12, max: 50, step: 2 },
      { key: 'glow', labelZh: '波峰辉光', labelEn: 'Crest Glow', type: 'range', defaultValue: 1.15, min: 0.4, max: 2.0, step: 0.05 },
      { key: 'accent', labelZh: '冷蓝光色', labelEn: 'Sapphire Tint', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [56, 189, 248]);
  const minD = Math.min(W, H);
  const elev = (Number(params.elevation) || 30) * (minD / 360);
  const glowStr = Number(params.glow) || 1.15;

  if (idle.idle) {
    sx.set(0.5 + Math.sin(elapsed * 0.55) * 0.14);
    sy.set(0.5 + Math.cos(elapsed * 0.42) * 0.08);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt);
  const my = sy.step(dt);

  ctx.fillStyle = dark ? '#040507' : '#f4f6fa';
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.52;
  const spanW = Math.min(W * 0.82, minD * 1.26);
  const spanH = minD * 0.31;
  const rows = 15;
  const steps = 84;
  const t = elapsed * 1.15;

  // Peak spotlight drifts gently with wave or pointer
  const crestX = cx + (mx - 0.5) * spanW * 0.28;
  const crestY = cy + (my - 0.5) * spanH * 0.32;

  // Tight subtle deep sapphire halo right under wave crest
  const halo = ctx.createRadialGradient(crestX, crestY - minD * 0.02, minD * 0.01, crestX, crestY, spanW * 0.24);
  halo.addColorStop(0, rgba(accent, Math.min(0.32, (dark ? 0.19 : 0.14) * glowStr)));
  halo.addColorStop(0.55, rgba(accent, (dark ? 0.05 : 0.03) * glowStr));
  halo.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(crestX, crestY, spanW * 0.24, 0, Math.PI * 2);
  ctx.fill();

  for (let r = 0; r < rows; r++) {
    const fz = r / (rows - 1); // 0 = back, 1 = front
    const zCentered = fz * 2 - 1;
    const zMask = Math.exp(-zCentered * zCentered * 1.45);
    const perspScale = 0.78 + fz * 0.36;
    const rowSpan = spanW * perspScale;
    const rowStartX = cx - rowSpan * 0.5;
    const baseY = cy + (fz - 0.5) * spanH;

    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const xCentered = u * 2 - 1;
      const xMask = Math.exp(-xCentered * xCentered * 2.35);
      const mask = xMask * zMask;

      const x = rowStartX + u * rowSpan;
      const w1 = Math.sin(xCentered * 4.4 + t * 1.15 - fz * 1.15) * elev * 0.56;
      const w2 = Math.cos(xCentered * 2.7 - t * 0.88 + fz * 1.45) * elev * 0.34;
      const w3 = Math.sin(xCentered * 6.4 - t * 1.35 + fz * 0.9) * elev * 0.14;
      const focusPull = Math.exp(-Math.pow((x - crestX) / (spanW * 0.26), 2) - Math.pow((baseY - crestY) / (spanH * 0.5), 2));
      const dome = elev * 0.38 + focusPull * elev * 0.24;
      const h = (w1 + w2 + w3 + dome) * mask;
      const y = baseY - h;
      const localPeak = FORMA.clamp((w1 + w2 + w3) / Math.max(1, elev * 0.85) * 0.5 + 0.5, 0, 1);
      const crestBright = FORMA.clamp(0.24 + localPeak * 0.58 + focusPull * 0.24, 0, 1) * mask;
      pts.push({ x, y, mask, bright: crestBright });
    }

    for (let i = 0; i < steps; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const m = (a.mask + b.mask) * 0.5;
      if (m < 0.015) continue;
      const rawBr = (a.bright + b.bright) * 0.5;
      const br = Math.pow(rawBr, 1.3);
      const spec = Math.pow(rawBr, 2.8);
      const alpha = FORMA.clamp(m * (0.22 + br * 0.68 * glowStr), 0, 0.9);

      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      if (dark) {
        const cr = Math.round(FORMA.lerp(accent[0] * 0.36, 198, spec * 0.78 + br * 0.26));
        const cg = Math.round(FORMA.lerp(accent[1] * 0.62, 236, spec * 0.78 + br * 0.32));
        const cb = Math.round(FORMA.lerp(accent[2] * 0.92, 255, spec * 0.82 + br * 0.38));
        ctx.strokeStyle = 'rgba(' + cr + ',' + cg + ',' + cb + ',' + alpha.toFixed(3) + ')';
      } else {
        ctx.strokeStyle = rgba(accent, alpha * 0.85);
      }
      ctx.lineWidth = (0.72 + br * 1.1) * Math.max(0.85, minD / 420);
      ctx.lineCap = 'round';
      ctx.stroke();
    }
  }
});
`,
  },

  // 63. motion-warp-tunnel
  {
    slug: 'motion-warp-tunnel',
    section: 'motion',
    group: '3d-ambient',
    titleZh: '景深同心光环阵',
    titleEn: 'Depth-of-Field Concentric Squircle Tunnel',
    summaryZh: '同心圆角方框在暗黑纵深中螺旋渐进穿梭，中心氤氲冷蓝光学雾晕并随光标偏转灭点。',
    summaryEn: 'Concentric twisting rounded-square glass frames receding endlessly into a misty luminous vanishing core.',
    tags: ['3D 动效', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'rings', labelZh: '光环数量', labelEn: 'Frame Count', type: 'range', defaultValue: 11, min: 7, max: 18, step: 1 },
      { key: 'depthSpeed', labelZh: '穿梭速率', labelEn: 'Warp Speed', type: 'range', defaultValue: 1.0, min: 0.3, max: 2.2, step: 0.1 },
      { key: 'accent', labelZh: '光环主色', labelEn: 'Frame Tint', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
let warpBoost = 0;
stage.addEventListener('pointerdown', () => { warpBoost = 1.6; });

function drawRoundedRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  ctx.lineTo(x + rr, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
  ctx.lineTo(x, y + rr);
  ctx.quadraticCurveTo(x, y, x + rr, y);
  ctx.closePath();
}

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [56, 189, 248]);
  const count = Math.round(Number(params.rings) || 11);
  const spd = Number(params.depthSpeed) || 1.0;
  warpBoost = Math.max(0, warpBoost - dt * 2.2);

  if (idle.idle) {
    sx.set(0.5 + Math.cos(elapsed * 0.52) * 0.08);
    sy.set(0.5 + Math.sin(elapsed * 0.44) * 0.08);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt) - 0.5;
  const my = sy.step(dt) - 0.5;

  ctx.fillStyle = dark ? '#040507' : '#f4f6fa';
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.5;
  const minD = Math.min(W, H);
  const maxSize = minD * 0.72;
  const flow = (elapsed * spd * 0.24 + warpBoost * 0.16) % 1;

  // Misty luminous cyan-silver core at vanishing point
  const vx = cx + mx * minD * 0.16;
  const vy = cy + my * minD * 0.16;
  const cg = ctx.createRadialGradient(vx, vy, minD * 0.01, vx, vy, minD * 0.32);
  cg.addColorStop(0, dark ? 'rgba(215, 236, 255, 0.46)' : rgba(accent, 0.26));
  cg.addColorStop(0.28, rgba(accent, dark ? 0.26 : 0.14));
  cg.addColorStop(0.68, rgba(accent, dark ? 0.06 : 0.04));
  cg.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = cg;
  ctx.beginPath();
  ctx.arc(vx, vy, minD * 0.32, 0, Math.PI * 2);
  ctx.fill();

  const frames = [];
  for (let i = 0; i < count; i++) {
    const z = ((i / count) + flow) % 1; // 0 = deep center, 1 = outer edge
    frames.push(z);
  }
  frames.sort((a, b) => a - b);

  const globalTwist = Math.sin(elapsed * 0.42 * spd) * 0.08;
  for (let i = 0; i < frames.length; i++) {
    const z = frames[i];
    const persp = Math.pow(z, 1.52);
    const size = minD * 0.055 + persp * maxSize;
    const cornerR = size * 0.22;
    const ox = cx + mx * minD * 0.18 * (1 - persp);
    const oy = cy + my * minD * 0.18 * (1 - persp);
    // Keep outer architectural frame poised upright; spiral gently inward with depth
    const inward = Math.pow(1 - z, 1.25);
    const rot = inward * (0.24 + globalTwist + mx * 0.22);

    // Smooth fade-in from center and graceful fade-out at outer perimeter
    const inFade = FORMA.clamp(z / 0.16, 0, 1);
    const outFade = Math.pow(FORMA.clamp((1 - z) / 0.42, 0, 1), 1.3);
    const midBell = 0.26 + 0.74 * Math.sin(z * Math.PI);
    const alpha = inFade * outFade * midBell * (dark ? 0.72 : 0.72);
    if (alpha < 0.015) continue;

    ctx.save();
    ctx.translate(ox, oy);
    ctx.rotate(rot);

    // Subtle glassy inner tint on deep frames
    if (dark && z < 0.55) {
      drawRoundedRect(ctx, -size * 0.5, -size * 0.5, size, size, cornerR);
      ctx.fillStyle = rgba(accent, (1 - z / 0.55) * 0.06);
      ctx.fill();
    }

    drawRoundedRect(ctx, -size * 0.5, -size * 0.5, size, size, cornerR);
    if (dark) {
      const hi = FORMA.clamp(1 - z * 0.92, 0, 1);
      const cr = Math.round(FORMA.lerp(28, 210, hi * 0.62));
      const cgC = Math.round(FORMA.lerp(88, 234, hi * 0.65));
      const cb = Math.round(FORMA.lerp(188, 255, hi * 0.72));
      ctx.strokeStyle = 'rgba(' + cr + ',' + cgC + ',' + cb + ',' + alpha.toFixed(3) + ')';
    } else {
      ctx.strokeStyle = rgba(accent, alpha);
    }
    ctx.lineWidth = (0.95 + (1 - z) * 0.95) * Math.max(0.85, minD / 420);
    ctx.stroke();
    ctx.restore();
  }
});
`,
  },

  // 64. motion-fibonacci-sphere
  {
    slug: 'motion-fibonacci-sphere',
    section: 'motion',
    group: '3d-ambient',
    titleZh: '3D 斐波那契光学球阵',
    titleEn: '3D Fibonacci Optical Sphere',
    summaryZh: '黄金角分布的 3D 斐波那契微光球体随能量光带自极点向赤道往复扫掠，激发冷白蓝光学粒子。',
    summaryEn: 'Golden-angle 3D Fibonacci sphere illuminated by a traveling latitude energy band lighting up sapphire-white nodes.',
    tags: ['3D 动效', '暗黑质感', '光学材质'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'nodes', labelZh: '节点数量', labelEn: 'Node Count', type: 'range', defaultValue: 260, min: 140, max: 400, step: 20 },
      { key: 'radius', labelZh: '球体半径', labelEn: 'Radius', type: 'range', defaultValue: 112, min: 72, max: 136, step: 4 },
      { key: 'accent', labelZh: '光学节点色', labelEn: 'Node Glow', type: 'color', defaultValue: '#56c2ff' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
let cachedN = 0;
let spherePts = [];
const goldenAngle = Math.PI * (3 - Math.sqrt(5));

function buildSphere(n) {
  spherePts = [];
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    spherePts.push([Math.cos(theta) * r, y, Math.sin(theta) * r]);
  }
  cachedN = n;
}

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [86, 194, 255]);
  const n = Math.round(Number(params.nodes) || 260);
  if (n !== cachedN) buildSphere(n);
  const minD = Math.min(W, H);
  const rad = (Number(params.radius) || 112) * (minD / 360);

  if (idle.idle) {
    sx.set(0.5 + Math.sin(elapsed * 0.38) * 0.1);
    sy.set(0.5 + Math.cos(elapsed * 0.32) * 0.08);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt) - 0.5;
  const my = sy.step(dt) - 0.5;
  ptr.pulse = Math.max(0, ptr.pulse - dt * 1.9);

  ctx.fillStyle = dark ? '#040507' : '#f4f6fa';
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.5;
  const fov = minD * 1.38;
  const rotY = elapsed * 0.42 + mx * 2.6;
  const rotX = 0.24 + my * 1.8;
  const cY = Math.cos(rotY), sY = Math.sin(rotY);
  const cX = Math.cos(rotX), sX = Math.sin(rotX);

  // Subtle deep navy inner atmosphere
  const rim = ctx.createRadialGradient(cx, cy, rad * 0.05, cx, cy, rad * 1.18);
  rim.addColorStop(0, rgba(accent, dark ? 0.16 : 0.1));
  rim.addColorStop(0.65, rgba(accent, dark ? 0.05 : 0.03));
  rim.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = rim;
  ctx.beginPath();
  ctx.arc(cx, cy, rad * 1.18, 0, Math.PI * 2);
  ctx.fill();

  // Traveling latitude illumination band sweeping smoothly pole-to-pole
  const bandY = Math.sin(elapsed * 1.85);
  const bandWidth = 0.42;

  const projected = [];
  for (let i = 0; i < spherePts.length; i++) {
    const p = spherePts[i];
    const dy = p[1] - bandY;
    const bandEnergy = Math.exp(-(dy * dy) / (bandWidth * bandWidth));
    const expand = 1 + bandEnergy * 0.045 + ptr.pulse * 0.12;

    const x0 = p[0] * rad * expand;
    const y0 = p[1] * rad * expand;
    const z0 = p[2] * rad * expand;

    const x1 = x0 * cY + z0 * sY;
    const z1 = -x0 * sY + z0 * cY;
    const y2 = y0 * cX - z1 * sX;
    const z2 = y0 * sX + z1 * cX;

    const sc = fov / (fov + z2 + rad * 1.45);
    projected.push({
      x: cx + x1 * sc,
      y: cy + y2 * sc,
      z: z2,
      sc,
      energy: bandEnergy,
    });
  }

  projected.sort((a, b) => b.z - a.z);

  for (let i = 0; i < projected.length; i++) {
    const q = projected[i];
    const front = FORMA.clamp((-q.z + rad) / (rad * 2), 0, 1);
    const e = q.energy;
    const lum = e * (0.25 + 0.75 * front);
    const baseAlpha = 0.09 + front * 0.22;
    const alpha = FORMA.clamp(baseAlpha + lum * 0.9, 0.06, 1);
    const dotR = (0.55 + front * 0.48 + lum * 1.65) * q.sc * (minD / 380);

    if (dark && lum > 0.2) {
      const glowR = dotR * (2.8 + lum * 2.2);
      const g = ctx.createRadialGradient(q.x, q.y, dotR * 0.15, q.x, q.y, glowR);
      g.addColorStop(0, rgba(accent, lum * 0.78));
      g.addColorStop(0.48, rgba(accent, lum * 0.24));
      g.addColorStop(1, rgba(accent, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(q.x, q.y, glowR, 0, Math.PI * 2);
      ctx.fill();
    }

    if (dark) {
      const coreHot = Math.pow(lum, 1.45);
      const cr = Math.round(FORMA.lerp(accent[0] * 0.8, 245, coreHot * 0.88));
      const cg = Math.round(FORMA.lerp(accent[1] * 0.92, 253, coreHot * 0.88));
      const cb = Math.round(FORMA.lerp(225, 255, coreHot * 0.9));
      ctx.fillStyle = 'rgba(' + cr + ',' + cg + ',' + cb + ',' + alpha.toFixed(3) + ')';
    } else {
      ctx.fillStyle = rgba(accent, alpha * 0.92);
    }
    ctx.beginPath();
    ctx.arc(q.x, q.y, Math.max(0.65, dotR), 0, Math.PI * 2);
    ctx.fill();
  }
});
`,
  },

  // 65. motion-magnetic-field
  {
    slug: 'motion-magnetic-field',
    section: 'motion',
    group: '3d-ambient',
    titleZh: '磁力微点向量排斥场',
    titleEn: 'Magnetic Dot Repulsion Field',
    summaryZh: '暗黑微点阵在移动圆形磁场透镜下产生 3D 球面排斥与冷白点亮效果，边界利落通透。',
    summaryEn: 'Dark micro-dot matrix illuminated and radially repelled inside a gliding circular magnetic lens.',
    tags: ['暗黑质感', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'radius', labelZh: '透镜半径', labelEn: 'Lens Radius', type: 'range', defaultValue: 112, min: 64, max: 164, step: 4 },
      { key: 'force', labelZh: '排斥强度', labelEn: 'Force', type: 'range', defaultValue: 1.25, min: 0.4, max: 2.2, step: 0.05 },
      { key: 'accent', labelZh: '激发光色', labelEn: 'Active Glow', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
let dots = [];
let lastW = 0, lastH = 0;

function initDots() {
  dots = [];
  const spacing = Math.max(14, Math.round(Math.min(W, H) / 24));
  const cols = Math.floor((W - spacing) / spacing);
  const rows = Math.floor((H - spacing) / spacing);
  const startX = (W - (cols - 1) * spacing) * 0.5;
  const startY = (H - (rows - 1) * spacing) * 0.5;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const bx = startX + c * spacing;
      const by = startY + r * spacing;
      dots.push({ bx, by, x: bx, y: by, vx: 0, vy: 0 });
    }
  }
  lastW = W; lastH = H;
}
initDots();

FORMA.createLoop(({ dt, elapsed }) => {
  if (Math.abs(W - lastW) > 2 || Math.abs(H - lastH) > 2) initDots();
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [56, 189, 248]);
  const minD = Math.min(W, H);
  const fieldR = (Number(params.radius) || 112) * (minD / 360);
  const force = Number(params.force) || 1.25;

  if (idle.idle) {
    sx.set(0.5 + Math.cos(elapsed * 0.95) * 0.25);
    sy.set(0.5 + Math.sin(elapsed * 0.72) * 0.2);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt) * W;
  const my = sy.step(dt) * H;
  ptr.pulse = Math.max(0, ptr.pulse - dt * 2.2);

  ctx.fillStyle = dark ? '#040507' : '#f4f6fa';
  ctx.fillRect(0, 0, W, H);

  const effR = fieldR * 0.88 * (1 + ptr.pulse * 0.32);

  // Subtle dark-cyan spherical lens ambient glow
  const halo = ctx.createRadialGradient(mx, my, 4, mx, my, effR * 1.05);
  halo.addColorStop(0, rgba(accent, dark ? 0.14 : 0.12));
  halo.addColorStop(0.65, rgba(accent, dark ? 0.045 : 0.035));
  halo.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(mx, my, effR * 1.05, 0, Math.PI * 2);
  ctx.fill();

  // Faint hollow center pole reticle inside lens
  ctx.strokeStyle = rgba(accent, dark ? 0.22 : 0.28);
  ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.arc(mx, my, effR * 0.16, 0, Math.PI * 2);
  ctx.stroke();

  const h = Math.min(dt, 0.032);
  const maxPush = effR * 0.26 * force;

  for (let i = 0; i < dots.length; i++) {
    const d = dots[i];
    const bdx = d.bx - mx;
    const bdy = d.by - my;
    const bDist = Math.hypot(bdx, bdy) || 0.001;

    let targetX = d.bx;
    let targetY = d.by;
    let inLens = 0;
    if (bDist < effR) {
      const u = bDist / effR; // 0 at center, 1 at rim
      // Spherical dome repulsion displacement (peaks smoothly around u = 0.45)
      const pushMag = Math.sin(u * Math.PI) * maxPush * (1 + ptr.pulse * 0.6);
      targetX = d.bx + (bdx / bDist) * pushMag;
      targetY = d.by + (bdy / bDist) * pushMag;
      // Crisp circular lens brightness mask (bright ring + soft center dim)
      const edgeFade = Math.pow(FORMA.clamp(1 - Math.pow(u, 2.9), 0, 1), 0.72);
      const centerDip = 0.2 + 0.8 * Math.min(1, u * 2.15);
      inLens = edgeFade * centerDip;
    }

    // Damped spring toward target position
    d.vx += (targetX - d.x) * 210 * h;
    d.vy += (targetY - d.y) * 210 * h;
    const damp = Math.exp(-15 * h);
    d.vx *= damp;
    d.vy *= damp;
    d.x += d.vx * h;
    d.y += d.vy * h;

    if (inLens > 0.04) {
      const r = (0.85 + inLens * 1.45) * Math.max(0.85, minD / 420);
      if (dark && inLens > 0.22) {
        const gR = r * 2.6;
        const g = ctx.createRadialGradient(d.x, d.y, r * 0.2, d.x, d.y, gR);
        g.addColorStop(0, rgba(accent, inLens * 0.48));
        g.addColorStop(1, rgba(accent, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(d.x, d.y, gR, 0, Math.PI * 2);
        ctx.fill();
      }
      if (dark) {
        const cr = Math.round(FORMA.lerp(accent[0] * 0.85, 246, inLens * 0.92));
        const cg = Math.round(FORMA.lerp(accent[1] * 0.92, 251, inLens * 0.92));
        const cb = Math.round(FORMA.lerp(235, 255, inLens * 0.94));
        ctx.fillStyle = 'rgba(' + cr + ',' + cg + ',' + cb + ',' + (0.16 + inLens * 0.84).toFixed(3) + ')';
      } else {
        ctx.fillStyle = rgba(accent, 0.2 + inLens * 0.8);
      }
      ctx.beginPath();
      ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Subtle ambient background dot matrix
      ctx.fillStyle = dark ? 'rgba(148,163,184,0.12)' : 'rgba(15,23,42,0.12)';
      ctx.beginPath();
      ctx.arc(d.x, d.y, 1.0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
});
`,
  },

  // 66. motion-spatial-depth
  {
    slug: 'motion-spatial-depth',
    section: 'motion',
    group: '3d-ambient',
    titleZh: '3D 空间透视景深卡片',
    titleEn: '3D Spatial Depth Parallax Card',
    summaryZh: '深空熏黑网格玻璃面板悬浮于暗场坐标之上，中心蓝宝石圆角菱晶随倾角呈现真实空间视差。',
    summaryEn: 'Dark smoked-glass spatial card with micro-grid and floating luminous sapphire diamond exhibiting true 3D depth parallax.',
    tags: ['3D 动效', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'depth', labelZh: '图层景深', labelEn: 'Layer Depth', type: 'range', defaultValue: 28, min: 10, max: 48, step: 2, unit: 'px' },
      { key: 'tilt', labelZh: '倾角幅度', labelEn: 'Tilt Range', type: 'range', defaultValue: 16, min: 6, max: 24, step: 1, unit: '°' },
      { key: 'accent', labelZh: '晶核主色', labelEn: 'Gem Accent', type: 'color', defaultValue: '#2589ff' },
    ],
    html: `
<div class="sp-scene" id="scene">
  <div class="sp-bg-grid"></div>
  <div class="sp-card" id="card">
    <div class="sp-card-surface"></div>
    <div class="sp-card-grid"></div>
    <div class="sp-ring sp-ring-outer" id="ring-outer"></div>
    <div class="sp-ring sp-ring-inner" id="ring-inner"></div>
    <div class="sp-gem-shadow" id="gem-shadow"></div>
    <div class="sp-gem-wrap" id="gem-wrap">
      <div class="sp-gem"></div>
    </div>
    <div class="sp-sheen" id="sheen"></div>
  </div>
</div>
`,
    css: `
.sp-scene {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #040507;
  perspective: 960px;
  overflow: hidden;
  cursor: pointer;
}
[data-theme="light"] .sp-scene {
  background: #f1f4f9;
}
.sp-bg-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, rgba(148, 178, 220, 0.055) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(148, 178, 220, 0.055) 1px, transparent 1px);
  background-size: 28px 28px;
  mask-image: radial-gradient(circle at 50% 50%, rgba(0,0,0,0.85) 20%, transparent 74%);
  -webkit-mask-image: radial-gradient(circle at 50% 50%, rgba(0,0,0,0.85) 20%, transparent 74%);
  pointer-events: none;
}
[data-theme="light"] .sp-bg-grid {
  background-image:
    linear-gradient(to right, rgba(15, 23, 42, 0.06) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(15, 23, 42, 0.06) 1px, transparent 1px);
}
.sp-card {
  position: relative;
  width: clamp(230px, 50vmin, 370px);
  height: clamp(164px, 35.5vmin, 262px);
  border-radius: clamp(18px, 3.2vmin, 26px);
  transform-style: preserve-3d;
  will-change: transform;
}
.sp-card-surface {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background:
    radial-gradient(circle at 50% 50%, color-mix(in srgb, var(--accent) 16%, transparent) 0%, transparent 56%),
    linear-gradient(155deg, #131823 0%, #0a0d14 55%, #07090f 100%);
  border: 1px solid rgba(186, 212, 255, 0.14);
  box-shadow:
    0 34px 70px rgba(0, 0, 0, 0.72),
    0 8px 24px rgba(0, 0, 0, 0.45),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
}
[data-theme="light"] .sp-card-surface {
  background:
    radial-gradient(circle at 50% 50%, color-mix(in srgb, var(--accent) 14%, transparent) 0%, transparent 56%),
    linear-gradient(155deg, rgba(255,255,255,0.94) 0%, rgba(238,243,251,0.9) 100%);
  border: 1px solid rgba(15, 23, 42, 0.09);
  box-shadow:
    0 28px 60px rgba(15, 23, 42, 0.14),
    inset 0 1px 0 rgba(255, 255, 255, 0.95);
}
.sp-card-grid {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background-image:
    linear-gradient(to right, rgba(160, 195, 255, 0.07) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(160, 195, 255, 0.07) 1px, transparent 1px);
  background-size: 20px 20px;
  mask-image: radial-gradient(circle at 50% 50%, rgba(0,0,0,0.9) 30%, rgba(0,0,0,0.35) 100%);
  -webkit-mask-image: radial-gradient(circle at 50% 50%, rgba(0,0,0,0.9) 30%, rgba(0,0,0,0.35) 100%);
  pointer-events: none;
}
[data-theme="light"] .sp-card-grid {
  background-image:
    linear-gradient(to right, rgba(15, 23, 42, 0.06) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(15, 23, 42, 0.06) 1px, transparent 1px);
}
.sp-ring {
  position: absolute;
  left: 50%;
  top: 50%;
  border-radius: 50%;
  border: 1px solid rgba(145, 200, 255, 0.18);
  pointer-events: none;
  will-change: transform;
}
.sp-ring-outer {
  width: clamp(86px, 18.5vmin, 136px);
  height: clamp(86px, 18.5vmin, 136px);
  margin-left: calc(clamp(86px, 18.5vmin, 136px) * -0.5);
  margin-top: calc(clamp(86px, 18.5vmin, 136px) * -0.5);
  border-color: rgba(145, 200, 255, 0.13);
}
.sp-ring-inner {
  width: clamp(58px, 12.5vmin, 92px);
  height: clamp(58px, 12.5vmin, 92px);
  margin-left: calc(clamp(58px, 12.5vmin, 92px) * -0.5);
  margin-top: calc(clamp(58px, 12.5vmin, 92px) * -0.5);
  border-color: rgba(145, 200, 255, 0.24);
}
.sp-gem-shadow {
  position: absolute;
  left: 50%;
  top: 50%;
  width: clamp(56px, 12vmin, 90px);
  height: clamp(56px, 12vmin, 90px);
  margin-left: calc(clamp(56px, 12vmin, 90px) * -0.5);
  margin-top: calc(clamp(56px, 12vmin, 90px) * -0.5);
  border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 52%, transparent) 0%, transparent 70%);
  filter: blur(8px);
  pointer-events: none;
}
.sp-gem-wrap {
  position: absolute;
  left: 50%;
  top: 50%;
  width: clamp(42px, 9.2vmin, 66px);
  height: clamp(42px, 9.2vmin, 66px);
  margin-left: calc(clamp(42px, 9.2vmin, 66px) * -0.5);
  margin-top: calc(clamp(42px, 9.2vmin, 66px) * -0.5);
  pointer-events: none;
  will-change: transform;
}
.sp-gem {
  width: 100%;
  height: 100%;
  border-radius: clamp(11px, 2.3vmin, 18px);
  transform: rotate(45deg);
  background:
    radial-gradient(circle at 30% 28%, rgba(255,255,255,0.92) 0%, rgba(165,225,255,0.75) 22%, transparent 52%),
    linear-gradient(140deg, color-mix(in srgb, var(--sp-accent, #2563eb) 65%, #60a5fa) 0%, var(--sp-accent, #2563eb) 50%, color-mix(in srgb, var(--sp-accent, #2563eb) 62%, #1e3a8a) 100%);
  border: 1px solid rgba(220, 242, 255, 0.65);
  box-shadow:
    0 12px 32px color-mix(in srgb, var(--sp-accent, #2563eb) 65%, transparent),
    0 0 22px color-mix(in srgb, var(--sp-accent, #2563eb) 55%, transparent),
    inset 0 2px 4px rgba(255, 255, 255, 0.65);
}
.sp-sheen {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  mix-blend-mode: screen;
}
`,
    js: `
const card = document.getElementById('card');
const ringOuter = document.getElementById('ring-outer');
const ringInner = document.getElementById('ring-inner');
const gemShadow = document.getElementById('gem-shadow');
const gemWrap = document.getElementById('gem-wrap');
const sheen = document.getElementById('sheen');

const idle = FORMA.createIdleController(stage, 2200);
const rxS = new FORMA.Spring(0, { stiffness: 150, damping: 18 });
const ryS = new FORMA.Spring(0, { stiffness: 150, damping: 18 });
const boostS = new FORMA.Spring(1, { stiffness: 200, damping: 20 });
let tx = 0.5, ty = 0.5, expanded = false;
let params = Object.assign({}, FORMA.params);
function applySpAccent() {
  stage.style.setProperty('--sp-accent', params.accent || '#2563eb');
}
applySpAccent();
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); applySpAccent(); });

stage.addEventListener('pointermove', (e) => {
  const r = stage.getBoundingClientRect();
  tx = FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 1);
  ty = FORMA.clamp((e.clientY - r.top) / Math.max(1, r.height), 0, 1);
});
stage.addEventListener('pointerdown', () => {
  expanded = !expanded;
  boostS.set(expanded ? 1.55 : 1);
});

FORMA.createLoop(({ dt, elapsed }) => {
  const maxTilt = Number(params.tilt) || 16;
  const baseDepth = Number(params.depth) || 28;

  let nx, ny;
  if (idle.idle) {
    nx = Math.sin(elapsed * 0.92) * 0.72;
    ny = Math.cos(elapsed * 0.68) * 0.58;
  } else {
    nx = (tx - 0.5) * 2;
    ny = (ty - 0.5) * 2;
  }
  rxS.set(-ny * maxTilt);
  ryS.set(nx * maxTilt);
  const rx = rxS.step(dt);
  const ry = ryS.step(dt);
  const b = boostS.step(dt);
  const d = baseDepth * b;

  card.style.transform = 'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
  ringOuter.style.transform = 'translateZ(' + (d * 0.45).toFixed(1) + 'px)';
  ringInner.style.transform = 'translateZ(' + (d * 0.85).toFixed(1) + 'px)';
  gemWrap.style.transform = 'translateZ(' + (d * 1.45).toFixed(1) + 'px)';
  gemShadow.style.transform = 'translate3d(' + (-ry * 0.7).toFixed(1) + 'px,' + (rx * 0.7).toFixed(1) + 'px, 2px)';

  const sx = 50 - ry * 2.1;
  const sy = 50 + rx * 2.1;
  sheen.style.background = 'radial-gradient(circle at ' + sx.toFixed(1) + '% ' + sy.toFixed(1) + '%, rgba(165,215,255,0.18), transparent 56%)';
});
`,
  },

  // 67. motion-silk-caustics
  {
    slug: 'motion-silk-caustics',
    section: 'motion',
    group: '3d-ambient',
    titleZh: '丝绸白纸焦散光影波纹',
    titleEn: 'Silk Paper Caustics',
    summaryZh: '浅冰蓝丝绸纸面上游移着折射焦散光网与星芒节点，斜向柔白日光带轻盈掠过。',
    summaryEn: 'Refracted silk caustic light mesh with four-point star nodes washed by drifting diagonal white sunbeams.',
    tags: ['背景材质', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'intensity', labelZh: '焦散明度', labelEn: 'Intensity', type: 'range', defaultValue: 1.0, min: 0.4, max: 1.8, step: 0.1 },
      { key: 'scale', labelZh: '波纹尺度', labelEn: 'Ripple Scale', type: 'range', defaultValue: 1.0, min: 0.6, max: 1.6, step: 0.1 },
      { key: 'accent', labelZh: '折射冰蓝', labelEn: 'Caustic Tint', type: 'color', defaultValue: '#93c5fd' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [147, 197, 253]);
  const intensity = Number(params.intensity) || 1.0;
  const sc = Number(params.scale) || 1.0;

  if (idle.idle) {
    sx.set(0.5 + Math.sin(elapsed * 0.46) * 0.24);
    sy.set(0.5 + Math.cos(elapsed * 0.38) * 0.2);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt) * W;
  const my = sy.step(dt) * H;
  const t = elapsed * 0.72;

  // Soft icy porcelain-blue water/silk base
  const baseGrad = ctx.createLinearGradient(0, 0, W, H);
  if (dark) {
    baseGrad.addColorStop(0, '#070b14');
    baseGrad.addColorStop(0.5, '#0c1526');
    baseGrad.addColorStop(1, '#080e1a');
  } else {
    baseGrad.addColorStop(0, '#d8e7f6');
    baseGrad.addColorStop(0.48, '#cce0f3');
    baseGrad.addColorStop(1, '#deebf8');
  }
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, W, H);

  // Compute diagonal warped caustic lattice nodes (organic refracted water-surface web)
  const cell = Math.max(48, Math.round(Math.min(W, H) / (5.6 * sc)));
  const diagSpan = Math.hypot(W, H) * 1.1;
  const cols = Math.ceil(diagSpan / cell) + 3;
  const rows = Math.ceil(diagSpan / cell) + 3;
  const halfC = (cols - 1) * 0.5;
  const halfR = (rows - 1) * 0.5;
  const rotA = -0.46;
  const cR = Math.cos(rotA), sR = Math.sin(rotA);

  function warpNode(gx, gy) {
    const lx = (gx - halfC) * cell;
    const ly = (gy - halfR) * cell;
    const bx = W * 0.5 + lx * cR - ly * sR;
    const by = H * 0.5 + lx * sR + ly * cR;
    const u = bx / W;
    const v = by / H;
    const dx1 = Math.sin(v * 5.8 + t * 1.15 + gx * 0.72) * cell * 0.34 + Math.cos((u + v) * 7.2 - t * 0.85) * cell * 0.18;
    const dy1 = Math.cos(u * 5.4 - t * 0.98 + gy * 0.78) * cell * 0.34 + Math.sin((u - v) * 6.4 + t * 0.82) * cell * 0.18;
    const pd = Math.hypot(bx - mx, by - my);
    const pull = Math.exp(-pd / (Math.min(W, H) * 0.35)) * cell * 0.24;
    const ang = Math.atan2(by - my, bx - mx);
    return {
      x: bx + dx1 + Math.cos(ang) * pull,
      y: by + dy1 + Math.sin(ang) * pull,
    };
  }

  const grid = [];
  for (let r = 0; r < rows; r++) {
    const row = [];
    for (let c = 0; c < cols; c++) row.push(warpNode(c, r));
    grid.push(row);
  }

  // Draw smooth organic spline caustic web filaments (fluid water-caustic ripples, no boxy corners)
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const lineAlpha = Math.min(0.98, (dark ? 0.42 : 0.78) * intensity);

  for (let pass = 0; pass < 2; pass++) {
    ctx.strokeStyle = pass === 0
      ? (dark ? rgba(accent, lineAlpha * 0.45) : 'rgba(255,255,255,' + (lineAlpha * 0.48).toFixed(3) + ')')
      : (dark ? 'rgba(230,246,255,' + (lineAlpha * 0.85).toFixed(3) + ')' : 'rgba(255,255,255,' + lineAlpha.toFixed(3) + ')');
    ctx.lineWidth = pass === 0 ? 7.2 : 1.85;

    ctx.beginPath();
    // Smooth continuous quadratic splines along each row
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols - 1; c++) {
        const a = grid[r][c];
        const b = grid[r][c + 1];
        const nx = -(b.y - a.y);
        const ny = b.x - a.x;
        const len = Math.hypot(nx, ny) || 1;
        const bow = Math.sin(t * 1.35 + r * 1.7 + c * 1.1) * cell * 0.26;
        const midX = (a.x + b.x) * 0.5 + (nx / len) * bow;
        const midY = (a.y + b.y) * 0.5 + (ny / len) * bow;
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(midX, midY, b.x, b.y);
      }
    }
    // Smooth continuous quadratic splines along each column
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows - 1; r++) {
        const a = grid[r][c];
        const b = grid[r + 1][c];
        const nx = -(b.y - a.y);
        const ny = b.x - a.x;
        const len = Math.hypot(nx, ny) || 1;
        const bow = Math.cos(t * 1.2 + r * 1.3 - c * 1.6) * cell * 0.26;
        const midX = (a.x + b.x) * 0.5 + (nx / len) * bow;
        const midY = (a.y + b.y) * 0.5 + (ny / len) * bow;
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(midX, midY, b.x, b.y);
      }
    }
    ctx.stroke();
  }

  // Crisp sparkling caustic star flares at lattice intersections
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const p = grid[r][c];
      if (p.x < -40 || p.x > W + 40 || p.y < -40 || p.y > H + 40) continue;
      const pulse = 0.52 + 0.48 * Math.sin(t * 1.75 + r * 1.5 + c * 1.1);
      const sr = (7.5 + pulse * 9.5) * intensity;
      const g = ctx.createRadialGradient(p.x, p.y, 0.5, p.x, p.y, sr * 2.1);
      g.addColorStop(0, dark ? 'rgba(240,249,255,' + (0.85 * pulse).toFixed(3) + ')' : 'rgba(255,255,255,' + Math.min(1, 0.98 * pulse).toFixed(3) + ')');
      g.addColorStop(0.42, dark ? rgba(accent, 0.28 * pulse) : 'rgba(255,255,255,' + (0.46 * pulse).toFixed(3) + ')');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.x, p.y, sr * 2.1, 0, Math.PI * 2);
      ctx.fill();

      // 4-point caustic star glint
      ctx.fillStyle = dark ? 'rgba(240,249,255,' + (0.72 * pulse).toFixed(3) + ')' : 'rgba(255,255,255,' + (0.9 * pulse).toFixed(3) + ')';
      ctx.beginPath();
      ctx.moveTo(p.x, p.y - sr * 1.25);
      ctx.quadraticCurveTo(p.x + sr * 0.18, p.y - sr * 0.18, p.x + sr * 1.25, p.y);
      ctx.quadraticCurveTo(p.x + sr * 0.18, p.y + sr * 0.18, p.x, p.y + sr * 1.25);
      ctx.quadraticCurveTo(p.x - sr * 0.18, p.y + sr * 0.18, p.x - sr * 1.25, p.y);
      ctx.quadraticCurveTo(p.x - sr * 0.18, p.y - sr * 0.18, p.x, p.y - sr * 1.25);
      ctx.fill();
    }
  }

  // Organic sunlit caustic bloom clouds drifting fluidly across the water surface
  const minD = Math.min(W, H);
  const clouds = [
    { x: W * (0.48 + Math.sin(t * 0.65) * 0.22), y: H * (0.45 + Math.cos(t * 0.52) * 0.18), rx: minD * 0.52, ry: minD * 0.24, rot: -0.72 + Math.sin(t * 0.3) * 0.2, a: 0.94 },
    { x: W * (0.30 + Math.cos(t * 0.48 + 1.1) * 0.24), y: H * (0.35 + Math.sin(t * 0.62) * 0.2), rx: minD * 0.42, ry: minD * 0.18, rot: -0.45 + Math.cos(t * 0.35) * 0.22, a: 0.82 },
    { x: W * (0.68 + Math.sin(t * 0.55 + 2.3) * 0.2), y: H * (0.62 + Math.cos(t * 0.46 + 0.8) * 0.18), rx: minD * 0.38, ry: minD * 0.16, rot: -0.88 + Math.sin(t * 0.4) * 0.2, a: 0.76 },
    { x: mx, y: my, rx: minD * 0.32, ry: minD * 0.16, rot: -0.58, a: 0.68 },
  ];
  for (let i = 0; i < clouds.length; i++) {
    const c = clouds[i];
    const peak = Math.min(0.98, c.a * intensity * (dark ? 0.24 : 1));
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.rotate(c.rot);
    ctx.scale(1, c.ry / c.rx);
    const cg = ctx.createRadialGradient(0, 0, c.rx * 0.08, 0, 0, c.rx);
    cg.addColorStop(0, dark ? 'rgba(235,248,255,' + peak.toFixed(3) + ')' : 'rgba(255,255,255,' + peak.toFixed(3) + ')');
    cg.addColorStop(0.45, dark ? rgba(accent, peak * 0.58) : 'rgba(255,255,255,' + (peak * 0.68).toFixed(3) + ')');
    cg.addColorStop(1, dark ? rgba(accent, 0) : 'rgba(255,255,255,0)');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(0, 0, c.rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
});
`,
  },

  // 68. motion-gravity-lensing
  {
    slug: 'motion-gravity-lensing',
    section: 'motion',
    group: '3d-ambient',
    titleZh: '引力透镜暗物质星场背景',
    titleEn: 'Dark Matter Starfield Lensing',
    summaryZh: '深空时空坐标网格与微星场在游移黑洞事件视界周围发生引力透镜弯曲，绽放炽烈冷蓝爱因斯坦光子环。',
    summaryEn: 'Deep-space spacetime grid and stars deflecting around a drifting black hole ringed by a luminous sapphire Einstein photon halo.',
    tags: ['背景材质', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'einsteinRadius', labelZh: '爱因斯坦环', labelEn: 'Lens Radius', type: 'range', defaultValue: 64, min: 36, max: 98, step: 2 },
      { key: 'stars', labelZh: '恒星密度', labelEn: 'Star Count', type: 'range', defaultValue: 180, min: 80, max: 300, step: 20 },
      { key: 'accent', labelZh: '光子环色', labelEn: 'Photon Ring', type: 'color', defaultValue: '#3b9eff' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

let starData = [];
function seedStars(count) {
  starData = [];
  let s = 2027;
  const rand = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  for (let i = 0; i < count; i++) {
    starData.push({
      u: rand(),
      v: rand(),
      r: 0.45 + Math.pow(rand(), 2.2) * 1.35,
      tw: rand() * Math.PI * 2,
    });
  }
}
seedStars(180);

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [59, 158, 255]);
  const targetStars = Math.round(Number(params.stars) || 180);
  if (starData.length !== targetStars) seedStars(targetStars);
  const minD = Math.min(W, H);
  const er = (Number(params.einsteinRadius) || 64) * (minD / 360);

  if (idle.idle) {
    sx.set(0.5 + Math.cos(elapsed * 0.65) * 0.16);
    sy.set(0.5 + Math.sin(elapsed * 0.48) * 0.1);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const lx = sx.step(dt) * W;
  const ly = sy.step(dt) * H;
  ptr.pulse = Math.max(0, ptr.pulse - dt * 1.8);
  const R = er * (1 + ptr.pulse * 0.18);

  ctx.fillStyle = dark ? '#040507' : '#eef2f7';
  ctx.fillRect(0, 0, W, H);

  // Smooth monotonic C-infinity gravitational radial deflection (zero jagged folding!)
  function deflectPt(bx, by) {
    const dx = bx - lx;
    const dy = by - ly;
    const d2 = dx * dx + dy * dy;
    const d = Math.sqrt(d2) || 0.0001;
    const nd = Math.sqrt(d2 + R * R * 1.12);
    const e = FORMA.clamp((nd - d) / (R * 0.85), 0, 1);
    return [lx + (dx / d) * nd, ly + (dy / d) * nd, e];
  }

  // Deep-space lensed coordinate grid (fine sampling for silky curves around photon ring)
  const step = Math.max(28, Math.round(minD / 10.5));
  const sub = 10;
  const maxSeg = step * 1.45;
  const startX = ((W * 0.5) % step) - step;
  const startY = ((H * 0.5) % step) - step;
  const cols = Math.ceil((W - startX) / step) + 2;
  const rows = Math.ceil((H - startY) / step) + 2;

  ctx.lineWidth = Math.max(0.8, minD / 460);
  for (let r = 0; r < rows; r++) {
    const by = startY + r * step;
    const total = (cols - 1) * sub;
    let prev = deflectPt(startX, by);
    for (let c = 1; c <= total; c++) {
      const bx = startX + (c / sub) * step;
      const cur = deflectPt(bx, by);
      if (Math.hypot(cur[0] - prev[0], cur[1] - prev[1]) < maxSeg) {
        const e = (prev[2] + cur[2]) * 0.5;
        ctx.strokeStyle = dark
          ? 'rgba(' + Math.round(FORMA.lerp(130, 215, e)) + ',' + Math.round(FORMA.lerp(168, 238, e)) + ',255,' + (0.14 + e * 0.42).toFixed(3) + ')'
          : rgba(accent, 0.14 + e * 0.4);
        ctx.beginPath();
        ctx.moveTo(prev[0], prev[1]);
        ctx.lineTo(cur[0], cur[1]);
        ctx.stroke();
      }
      prev = cur;
    }
  }
  for (let c = 0; c < cols; c++) {
    const bx = startX + c * step;
    const total = (rows - 1) * sub;
    let prev = deflectPt(bx, startY);
    for (let r = 1; r <= total; r++) {
      const by = startY + (r / sub) * step;
      const cur = deflectPt(bx, by);
      if (Math.hypot(cur[0] - prev[0], cur[1] - prev[1]) < maxSeg) {
        const e = (prev[2] + cur[2]) * 0.5;
        ctx.strokeStyle = dark
          ? 'rgba(' + Math.round(FORMA.lerp(130, 215, e)) + ',' + Math.round(FORMA.lerp(168, 238, e)) + ',255,' + (0.14 + e * 0.42).toFixed(3) + ')'
          : rgba(accent, 0.14 + e * 0.4);
        ctx.beginPath();
        ctx.moveTo(prev[0], prev[1]);
        ctx.lineTo(cur[0], cur[1]);
        ctx.stroke();
      }
      prev = cur;
    }
  }

  // Subtle background starfield deflected around lens
  for (let i = 0; i < starData.length; i++) {
    const st = starData[i];
    const [ix, iy, stretch] = deflectPt(st.u * W, st.v * H);
    const tw = 0.55 + 0.45 * Math.sin(elapsed * 2.2 + st.tw);
    ctx.fillStyle = dark
      ? 'rgba(225,240,255,' + ((0.28 + stretch * 0.6) * tw).toFixed(3) + ')'
      : 'rgba(15,23,42,' + ((0.22 + stretch * 0.5) * tw).toFixed(3) + ')';
    ctx.beginPath();
    ctx.arc(ix, iy, st.r * (1 + stretch * 0.35), 0, Math.PI * 2);
    ctx.fill();
  }

  // Soft outer sapphire lensing halo
  const halo = ctx.createRadialGradient(lx, ly, R * 0.62, lx, ly, R * 2.35);
  halo.addColorStop(0, dark ? 'rgba(0,0,0,0.98)' : 'rgba(10,16,28,0.85)');
  halo.addColorStop(0.22, rgba(accent, dark ? 0.52 : 0.42));
  halo.addColorStop(0.45, rgba(accent, dark ? 0.18 : 0.14));
  halo.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(lx, ly, R * 2.35, 0, Math.PI * 2);
  ctx.fill();

  // Pure black circular event horizon core
  ctx.fillStyle = '#020306';
  ctx.beginPath();
  ctx.arc(lx, ly, R * 0.72, 0, Math.PI * 2);
  ctx.fill();

  // Subtle inner photon echo ring
  ctx.strokeStyle = rgba(accent, 0.34);
  ctx.lineWidth = Math.max(1.0, minD * 0.0028);
  ctx.beginPath();
  ctx.arc(lx, ly, R * 0.79, 0, Math.PI * 2);
  ctx.stroke();

  // Blazing electric sapphire-white Einstein photon ring (layered bloom + razor-sharp white core)
  const ringR = R * 0.96;
  const ringPasses = [
    { w: R * 0.22, col: rgba(accent, 0.22) },
    { w: R * 0.11, col: rgba(accent, 0.56) },
    { w: R * 0.052, col: 'rgba(186, 232, 255, 0.92)' },
    { w: R * 0.022, col: 'rgba(255, 255, 255, 0.98)' },
  ];
  for (let i = 0; i < ringPasses.length; i++) {
    ctx.strokeStyle = ringPasses[i].col;
    ctx.lineWidth = Math.max(1, ringPasses[i].w);
    ctx.beginPath();
    ctx.arc(lx, ly, ringR, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Subtle rotating relativistic Doppler highlight arc along photon ring
  const dopA = elapsed * 0.55;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
  ctx.lineWidth = Math.max(1.6, R * 0.036);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(lx, ly, ringR, dopA, dopA + 1.35);
  ctx.stroke();
});
`,
  },

  // 69. motion-louver-light
  {
    slug: 'motion-louver-light',
    section: 'motion',
    group: '3d-ambient',
    titleZh: '建筑百叶窗光影缓动墙',
    titleEn: 'Architectural Louver Sunlight Wall',
    summaryZh: '冷调建筑灰蓝粉刷墙面上斜映双格百叶窗日光投影，叶片随时间与指针静谧微调角度与开合。',
    summaryEn: 'Crisp sunlit Venetian-blind window projection cast diagonally onto a cool Scandinavian plaster wall.',
    tags: ['背景材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'slats', labelZh: '百叶叶片', labelEn: 'Slats', type: 'range', defaultValue: 7, min: 4, max: 10, step: 1 },
      { key: 'aperture', labelZh: '透光开合', labelEn: 'Aperture', type: 'range', defaultValue: 0.58, min: 0.25, max: 0.82, step: 0.02 },
      { key: 'warmth', labelZh: '日光暖度', labelEn: 'Sun Warmth', type: 'range', defaultValue: 0.15, min: 0, max: 1, step: 0.05 },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const slats = Math.round(Number(params.slats) || 7);
  const aperture = Number(params.aperture) || 0.58;
  const warmth = Number(params.warmth ?? 0.15);

  if (idle.idle) {
    sx.set(0.5 + Math.sin(elapsed * 0.42) * 0.16);
    sy.set(0.5 + Math.cos(elapsed * 0.34) * 0.12);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt);
  const my = sy.step(dt);

  // Cool architectural Scandinavian plaster wall base
  const wallG = ctx.createLinearGradient(0, 0, W, H);
  if (dark) {
    wallG.addColorStop(0, '#0a0e16');
    wallG.addColorStop(1, '#121927');
  } else {
    wallG.addColorStop(0, '#dae3f0');
    wallG.addColorStop(0.52, '#cad6e6');
    wallG.addColorStop(1, '#bccadd');
  }
  ctx.fillStyle = wallG;
  ctx.fillRect(0, 0, W, H);

  const minD = Math.min(W, H);
  const winW = Math.min(W * 0.74, minD * 1.02);
  const winH = Math.min(H * 0.68, minD * 0.72);
  const angle = -0.45 + (mx - 0.5) * 0.16;
  const openRatio = FORMA.clamp(aperture + (my - 0.5) * 0.22 + Math.sin(elapsed * 0.65) * 0.045, 0.2, 0.84);
  const driftX = (mx - 0.5) * minD * 0.07 + Math.sin(elapsed * 0.45) * minD * 0.022;
  const driftY = (my - 0.5) * minD * 0.05 + Math.cos(elapsed * 0.38) * minD * 0.018;

  const sunR = 255;
  const sunG = Math.round(FORMA.lerp(253, 246, warmth));
  const sunB = Math.round(FORMA.lerp(255, 226, warmth));
  const peakA = dark ? 0.28 : 0.96;

  ctx.save();
  ctx.translate(W * 0.5 + driftX, H * 0.5 + driftY);
  ctx.rotate(angle);
  ctx.transform(1, 0, -0.14, 1, 0, 0);

  // Soft diffused sunlit bounce glow around entire window projection
  const bounce = ctx.createRadialGradient(0, 0, winW * 0.08, 0, 0, winW * 0.7);
  bounce.addColorStop(0, 'rgba(' + sunR + ',' + sunG + ',' + sunB + ',' + (dark ? 0.12 : 0.34) + ')');
  bounce.addColorStop(1, 'rgba(' + sunR + ',' + sunG + ',' + sunB + ',0)');
  ctx.fillStyle = bounce;
  ctx.fillRect(-winW * 0.8, -winH * 0.8, winW * 1.6, winH * 1.6);

  const pitch = winH / slats;
  const slatH = pitch * openRatio;
  const mullionW = Math.max(6, winW * 0.024);
  const paneW = (winW - mullionW) * 0.5;
  const feather = Math.max(5, slatH * 0.26);

  function drawSunSlat(x, y, w, h) {
    // Soft horizontal penumbra blur layers + bright crisp center
    const layers = [
      { padX: feather * 1.3, padY: feather * 0.55, a: peakA * 0.24 },
      { padX: feather * 0.65, padY: feather * 0.24, a: peakA * 0.55 },
      { padX: 0, padY: 0, a: peakA },
    ];
    for (let k = 0; k < layers.length; k++) {
      const L = layers[k];
      const rx = x - L.padX;
      const ry = y - L.padY;
      const rw = w + L.padX * 2;
      const rh = h + L.padY * 2;
      const g = ctx.createLinearGradient(rx, ry, rx + rw, ry);
      g.addColorStop(0, 'rgba(' + sunR + ',' + sunG + ',' + sunB + ',0)');
      g.addColorStop(0.08, 'rgba(' + sunR + ',' + sunG + ',' + sunB + ',' + L.a.toFixed(3) + ')');
      g.addColorStop(0.92, 'rgba(' + sunR + ',' + sunG + ',' + sunB + ',' + L.a.toFixed(3) + ')');
      g.addColorStop(1, 'rgba(' + sunR + ',' + sunG + ',' + sunB + ',0)');
      ctx.fillStyle = g;
      ctx.fillRect(rx, ry, rw, rh);
    }
  }

  for (let i = 0; i < slats; i++) {
    const sy0 = -winH * 0.5 + i * pitch + (pitch - slatH) * 0.5;
    const sway = Math.sin(elapsed * 0.8 + i * 0.35) * 1.5;
    // Left pane slat
    drawSunSlat(-winW * 0.5, sy0 + sway, paneW, slatH);
    // Right pane slat (separated by vertical window mullion shadow)
    drawSunSlat(mullionW * 0.5, sy0 + sway, paneW, slatH);
  }

  ctx.restore();
});
`,
  },

  // 70. motion-contour-wave
  {
    slug: 'motion-contour-wave',
    section: 'motion',
    group: '3d-ambient',
    titleZh: '等高线地形海拔呼吸波',
    titleEn: 'Topographic Contour Breathing Wave',
    summaryZh: '暗夜精密地形等高线如生命山脉般有机起伏呼吸，发光蓝白海拔光带随波峰流转扩散。',
    summaryEn: 'Dark glowing topographic elevation contours breathing organically with a luminous sapphire-white altitude wave.',
    tags: ['背景材质', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'levels', labelZh: '等高线阶数', labelEn: 'Contour Levels', type: 'range', defaultValue: 20, min: 12, max: 26, step: 1 },
      { key: 'relief', labelZh: '地形起伏', labelEn: 'Relief', type: 'range', defaultValue: 1.0, min: 0.4, max: 1.8, step: 0.1 },
      { key: 'accent', labelZh: '海拔光色', labelEn: 'Contour Glow', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [56, 189, 248]);
  const levels = Math.round(Number(params.levels) || 16);
  const relief = Number(params.relief) || 1.0;

  if (idle.idle) {
    sx.set(0.5 + Math.cos(elapsed * 0.42) * 0.08);
    sy.set(0.49 + Math.sin(elapsed * 0.35) * 0.06);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt);
  const my = sy.step(dt);

  ctx.fillStyle = dark ? '#040507' : '#f4f6fa';
  ctx.fillRect(0, 0, W, H);

  const cols = 68, rows = 50;
  const field = new Float32Array((cols + 1) * (rows + 1));
  const t = elapsed * 0.75;
  const breath = 0.68 + 0.38 * Math.sin(elapsed * 1.45 + 0.6);
  const royal = [37, 118, 255];

  // Rich deep sapphire ambient glow behind central topographic summit
  const domeG = ctx.createRadialGradient(mx * W, my * H, 8, mx * W, my * H, Math.min(W, H) * 0.48);
  domeG.addColorStop(0, rgba(royal, dark ? 0.28 * breath : 0.14));
  domeG.addColorStop(0.5, rgba(accent, dark ? 0.11 * breath : 0.06));
  domeG.addColorStop(1, rgba(royal, 0));
  ctx.fillStyle = domeG;
  ctx.fillRect(0, 0, W, H);

  const aspect = H / W;
  for (let r = 0; r <= rows; r++) {
    const v = r / rows;
    for (let c = 0; c <= cols; c++) {
      const u = c / cols;
      const du = u - mx;
      const dv = (v - my) * aspect;
      const dist2 = du * du + dv * dv;
      const mainDome = Math.exp(-dist2 * 6.4) * 1.42 * breath;
      const ridge1 = Math.exp(-(Math.pow(u - (mx + 0.14 * Math.sin(t)), 2) + Math.pow((v - (my - 0.08 * Math.cos(t * 0.9))) * aspect, 2)) * 20) * 0.48;
      const ridge2 = Math.exp(-(Math.pow(u - (mx - 0.15 * Math.cos(t * 0.7)), 2) + Math.pow((v - (my + 0.1 * Math.sin(t * 0.8))) * aspect, 2)) * 24) * 0.38;
      // Rich organic multi-octave topographic crinkles
      const organic =
        Math.sin(u * 9.5 + t * 0.85) * Math.cos(v * 8.2 - t * 0.62) * 0.22 +
        Math.sin((u * 16.5 - v * 13.8) + t * 0.65) * 0.11 +
        Math.cos((u * 23.0 + v * 19.5) - t * 0.5) * 0.055 +
        Math.sin((u * 5.8 + v * 6.5) - t * 0.4) * 0.14;
      field[r * (cols + 1) + c] = (mainDome + ridge1 + ridge2 + organic) * relief;
    }
  }

  const cw = W / cols;
  const ch = H / rows;
  let fieldMin = 99, fieldMax = -99;
  for (let i = 0; i < field.length; i++) {
    if (field[i] < fieldMin) fieldMin = field[i];
    if (field[i] > fieldMax) fieldMax = field[i];
  }
  const spanF = Math.max(0.4, fieldMax - fieldMin);

  for (let l = 0; l < levels; l++) {
    const frac = (l + 0.5) / levels;
    const iso = fieldMin + frac * spanF * 0.96;
    // Upper-mid & summit elevation rings illuminate vibrantly in cyan & ice-white
    const summitLit = Math.pow(FORMA.clamp((frac - 0.38) / 0.62, 0, 1), 1.1);

    ctx.beginPath();
    for (let r = 0; r < rows; r++) {
      const y0 = r * ch;
      for (let c = 0; c < cols; c++) {
        const x0 = c * cw;
        const i00 = r * (cols + 1) + c;
        const v00 = field[i00];
        const v10 = field[i00 + 1];
        const v11 = field[i00 + cols + 2];
        const v01 = field[i00 + cols + 1];

        const pts = [];
        if ((v00 < iso) !== (v10 < iso)) pts.push([x0 + ((iso - v00) / (v10 - v00)) * cw, y0]);
        if ((v10 < iso) !== (v11 < iso)) pts.push([x0 + cw, y0 + ((iso - v10) / (v11 - v10)) * ch]);
        if ((v01 < iso) !== (v11 < iso)) pts.push([x0 + ((iso - v01) / (v11 - v01)) * cw, y0 + ch]);
        if ((v00 < iso) !== (v01 < iso)) pts.push([x0, y0 + ((iso - v00) / (v01 - v00)) * ch]);

        if (pts.length >= 2) {
          ctx.moveTo(pts[0][0], pts[0][1]);
          ctx.lineTo(pts[1][0], pts[1][1]);
        }
      }
    }

    if (dark) {
      const midBlue = Math.pow(FORMA.clamp((frac - 0.18) / 0.82, 0, 1), 1.05);
      if (summitLit > 0.2) {
        ctx.strokeStyle = rgba(royal, summitLit * 0.46);
        ctx.lineWidth = 3.6;
        ctx.stroke();
      }
      const peakHot = Math.pow(summitLit, 1.55);
      const baseR = FORMA.lerp(36, accent[0], midBlue);
      const baseG = FORMA.lerp(72, accent[1], midBlue);
      const baseB = FORMA.lerp(132, 255, midBlue);
      const cr = Math.round(FORMA.lerp(baseR, 240, peakHot * 0.92));
      const cg = Math.round(FORMA.lerp(baseG, 249, peakHot * 0.92));
      const cb = Math.round(FORMA.lerp(baseB, 255, peakHot * 0.95));
      const alpha = FORMA.clamp(0.2 + frac * 0.48 + summitLit * 0.52, 0.18, 0.98);
      ctx.strokeStyle = 'rgba(' + cr + ',' + cg + ',' + cb + ',' + alpha.toFixed(3) + ')';
      ctx.lineWidth = 0.9 + midBlue * 0.55 + peakHot * 0.95;
      ctx.stroke();
    } else {
      ctx.strokeStyle = summitLit > 0.35
        ? rgba(accent, 0.45 + summitLit * 0.5)
        : 'rgba(15,23,42,' + (0.14 + frac * 0.28).toFixed(3) + ')';
      ctx.lineWidth = 0.85 + summitLit * 1.0;
      ctx.stroke();
    }
  }
});
`,
  },

  // 71. motion-luminous-grid
  {
    slug: 'motion-luminous-grid',
    section: 'motion',
    group: '3d-ambient',
    titleZh: '微颗粒发光坐标网格幕',
    titleEn: 'Luminous Micro Coordinate Grid',
    summaryZh: '纯白建筑坐标细网格随冷蓝雷达光晕平滑游移点亮，向外扩散精密同心波环与十字微点。',
    summaryEn: 'Crisp white architectural coordinate grid illuminated by a gliding blue radar halo with concentric pulse rings.',
    tags: ['背景材质', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'spacing', labelZh: '网格步距', labelEn: 'Grid Spacing', type: 'range', defaultValue: 28, min: 18, max: 42, step: 2, unit: 'px' },
      { key: 'beamRadius', labelZh: '光束半径', labelEn: 'Beam Radius', type: 'range', defaultValue: 135, min: 70, max: 210, step: 5, unit: 'px' },
      { key: 'accent', labelZh: '坐标光色', labelEn: 'Grid Glow', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
let clickPulse = 0;
stage.addEventListener('pointerdown', () => { clickPulse = 1; });

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [56, 189, 248]);
  const blue = [28, 126, 255];
  const minD = Math.min(W, H);
  const sp = Math.max(16, Math.round((Number(params.spacing) || 28) * (minD / 360)));
  const beamR = (Number(params.beamRadius) || 135) * (minD / 360);
  clickPulse = Math.max(0, clickPulse - dt * 1.4);

  if (idle.idle) {
    sx.set(0.5 + Math.sin(elapsed * 0.75 - 0.8) * 0.16);
    sy.set(0.5 + Math.cos(elapsed * 0.58) * 0.12);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt) * W;
  const my = sy.step(dt) * H;

  ctx.fillStyle = dark ? '#05060a' : '#fafcfe';
  ctx.fillRect(0, 0, W, H);

  // Vivid Apple-blue luminous radar spotlight halo
  const sg = ctx.createRadialGradient(mx, my, 2, mx, my, beamR * 1.18);
  sg.addColorStop(0, rgba(blue, dark ? 0.34 : 0.36));
  sg.addColorStop(0.42, rgba(accent, dark ? 0.18 : 0.24));
  sg.addColorStop(0.78, rgba(accent, dark ? 0.05 : 0.07));
  sg.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = sg;
  ctx.beginPath();
  ctx.arc(mx, my, beamR * 1.18, 0, Math.PI * 2);
  ctx.fill();

  const offsetX = ((W * 0.5) % sp);
  const offsetY = ((H * 0.5) % sp);

  // Crisp architectural square grid lines clearly visible across full canvas
  ctx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(100,116,139,0.22)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = offsetX; x <= W; x += sp) {
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, H);
  }
  for (let y = offsetY; y <= H; y += sp) {
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(W, y + 0.5);
  }
  ctx.stroke();

  // Illuminated blue grid lines inside spotlight via radial clipping gradient
  ctx.save();
  ctx.beginPath();
  ctx.arc(mx, my, beamR * 1.05, 0, Math.PI * 2);
  ctx.clip();
  const lg = ctx.createRadialGradient(mx, my, 2, mx, my, beamR);
  lg.addColorStop(0, rgba(blue, dark ? 0.82 : 0.78));
  lg.addColorStop(0.55, rgba(blue, dark ? 0.48 : 0.46));
  lg.addColorStop(1, rgba(accent, 0));
  ctx.strokeStyle = lg;
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  for (let x = offsetX; x <= W; x += sp) {
    if (Math.abs(x - mx) > beamR) continue;
    ctx.moveTo(x + 0.5, my - beamR);
    ctx.lineTo(x + 0.5, my + beamR);
  }
  for (let y = offsetY; y <= H; y += sp) {
    if (Math.abs(y - my) > beamR) continue;
    ctx.moveTo(mx - beamR, y + 0.5);
    ctx.lineTo(mx + beamR, y + 0.5);
  }
  ctx.stroke();
  ctx.restore();

  // Grid intersection dots (subtle gray outside, vivid crisp blue inside spotlight)
  for (let x = offsetX; x <= W; x += sp) {
    for (let y = offsetY; y <= H; y += sp) {
      const d = Math.hypot(x - mx, y - my);
      const lit = Math.pow(FORMA.clamp(1 - d / beamR, 0, 1), 1.25);
      if (lit > 0.04) {
        ctx.fillStyle = rgba(blue, 0.3 + lit * 0.7);
        ctx.beginPath();
        ctx.arc(x + 0.5, y + 0.5, 1.5 + lit * 1.65, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(100,116,139,0.34)';
        ctx.beginPath();
        ctx.arc(x + 0.5, y + 0.5, 1.05, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Two crisp expanding concentric blue radar pulse rings
  for (let k = 0; k < 2; k++) {
    const p = ((elapsed * 0.48 + k * 0.5) % 1);
    const rr = p * beamR * (0.9 + clickPulse * 0.25);
    const ra = Math.sin(p * Math.PI) * (dark ? 0.62 : 0.62);
    ctx.strokeStyle = rgba(blue, ra);
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.arc(mx, my, rr, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Crisp precision square target reticle at focal point
  const box = Math.max(7, minD * 0.022);
  ctx.strokeStyle = rgba(blue, 0.92);
  ctx.lineWidth = 1.3;
  ctx.strokeRect(mx - box * 0.5, my - box * 0.5, box, box);
  ctx.fillStyle = rgba(blue, 1);
  ctx.beginPath();
  ctx.arc(mx, my, 1.8, 0, Math.PI * 2);
  ctx.fill();
});
`,
  },

  // 72. motion-sapphire-prism
  {
    slug: 'motion-sapphire-prism',
    section: 'motion',
    group: '3d-ambient',
    titleZh: '极冷蓝光棱柱慢速折射幕',
    titleEn: 'Cold Sapphire Prism Columns',
    summaryZh: '悬浮于深黑镜面之上的竖向长虹玻璃棱柱光幕，冷冽蓝白光线在棱肋间慢速折射流淌并映出地面倒影。',
    summaryEn: 'Floating vertical fluted-glass sapphire light columns refracting slow ice-white waves above a subtle floor reflection line.',
    tags: ['背景材质', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'columns', labelZh: '棱柱列数', labelEn: 'Prism Columns', type: 'range', defaultValue: 32, min: 14, max: 42, step: 2 },
      { key: 'refraction', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 1.15, min: 0.4, max: 2.0, step: 0.05 },
      { key: 'accent', labelZh: '冷蓝光谱', labelEn: 'Sapphire Hue', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [59, 130, 246]);
  const deepBlue = [22, 68, 210];
  const iceCyan = [175, 226, 255];
  const cols = Math.round(Number(params.columns) || 32);
  const refr = Number(params.refraction) || 1.15;

  if (idle.idle) {
    sx.set(0.5 + Math.sin(elapsed * 0.58) * 0.24);
    sy.set(0.5 + Math.cos(elapsed * 0.36) * 0.14);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt);
  const my = sy.step(dt);

  ctx.fillStyle = dark ? '#030407' : '#edf2f8';
  ctx.fillRect(0, 0, W, H);

  const minD = Math.min(W, H);
  const curtainW = Math.min(W * 0.86, minD * 1.24);
  const curtainH = minD * 0.7;
  const startX = (W - curtainW) * 0.5;
  const floorY = H * 0.5 + curtainH * 0.42;
  const topY = floorY - curtainH;
  const cw = curtainW / cols;

  // Dual counter-drifting optical refraction peaks creating multi-band fluted caustic light
  const p1 = mx;
  const p2 = 0.5 - Math.sin(elapsed * 0.52 + 0.85) * 0.28;
  const p3 = 0.5 + Math.cos(elapsed * 0.38 + 2.4) * 0.19;

  // Ambient sapphire glow behind the refracting peaks
  for (const pk of [p1, p2]) {
    const gx = startX + pk * curtainW;
    const backGlow = ctx.createRadialGradient(gx, (topY + floorY) * 0.5, minD * 0.02, gx, (topY + floorY) * 0.5, curtainW * 0.42);
    backGlow.addColorStop(0, rgba(iceCyan, dark ? 0.36 : 0.22));
    backGlow.addColorStop(0.38, rgba(accent, dark ? 0.28 : 0.16));
    backGlow.addColorStop(0.7, rgba(deepBlue, dark ? 0.12 : 0.06));
    backGlow.addColorStop(1, rgba(deepBlue, 0));
    ctx.fillStyle = backGlow;
    ctx.fillRect(0, 0, W, H);
  }

  for (let i = 0; i < cols; i++) {
    const u = (i + 0.5) / cols;
    const x = startX + i * cw;
    const edgeEnv = Math.pow(Math.sin(u * Math.PI), 0.58);
    const w1 = Math.exp(-Math.pow((u - p1) / 0.14, 2));
    const w2 = Math.exp(-Math.pow((u - p2) / 0.16, 2)) * 0.85;
    const w3 = Math.exp(-Math.pow((u - p3) / 0.2, 2)) * 0.42;
    const ribVar = 0.78 + 0.22 * Math.sin(i * 1.9 - elapsed * 1.1 + my * 1.5);
    const lum = FORMA.clamp((w1 * 1.05 + w2 * 0.84 + w3 * 0.46 + 0.18) * edgeEnv * ribVar * refr, 0, 1.32);
    if (lum < 0.03) continue;

    // Architectural uneven fluted glass column heights
    const colTop = topY + (1 - edgeEnv) * curtainH * 0.09 + Math.sin(i * 2.1 + elapsed * 0.45) * curtainH * 0.035;
    const colH = floorY - colTop;

    // Broad luminous fluted glass ribs separated by crisp narrow dark glass grooves
    const ribW = cw * 0.86;
    const ribX = x + (cw - ribW) * 0.5;
    const coreA = Math.min(0.98, lum * (dark ? 0.96 : 0.8));
    const whiteMix = Math.min(0.88, Math.pow(lum, 1.45) * 0.84);

    // Cylindrical fluted glass horizontal shading (sapphire edge -> lush luminous cyan-white body -> sapphire edge)
    const hg = ctx.createLinearGradient(ribX, 0, ribX + ribW, 0);
    const spineCol = 'rgba(' + Math.round(FORMA.lerp(iceCyan[0], 248, whiteMix)) + ',' + Math.round(FORMA.lerp(iceCyan[1], 253, whiteMix)) + ',255,' + coreA.toFixed(3) + ')';
    const bodyCol = 'rgba(' + Math.round(FORMA.lerp(accent[0], 195, whiteMix * 0.72)) + ',' + Math.round(FORMA.lerp(accent[1], 235, whiteMix * 0.72)) + ',255,' + (coreA * 0.88).toFixed(3) + ')';
    hg.addColorStop(0, rgba(deepBlue, coreA * 0.42));
    hg.addColorStop(0.18, bodyCol);
    hg.addColorStop(0.46, dark ? spineCol : rgba(accent, coreA));
    hg.addColorStop(0.76, bodyCol);
    hg.addColorStop(1, rgba(deepBlue, coreA * 0.36));

    ctx.save();
    ctx.fillStyle = hg;
    ctx.fillRect(ribX, colTop, ribW, colH);
    if (dark) {
      // Smooth top & bottom dark glass feathering
      const topFade = ctx.createLinearGradient(0, colTop, 0, colTop + colH * 0.24);
      topFade.addColorStop(0, '#030407');
      topFade.addColorStop(1, 'rgba(3,4,7,0)');
      ctx.fillStyle = topFade;
      ctx.fillRect(ribX - 0.5, colTop - 1, ribW + 1, colH * 0.24);

      const botFade = ctx.createLinearGradient(0, floorY - colH * 0.14, 0, floorY);
      botFade.addColorStop(0, 'rgba(3,4,7,0)');
      botFade.addColorStop(1, 'rgba(3,4,7,0.48)');
      ctx.fillStyle = botFade;
      ctx.fillRect(ribX - 0.5, floorY - colH * 0.14, ribW + 1, colH * 0.14 + 1);
    }

    // Subtle specular glass bevel hairline
    const hlG = ctx.createLinearGradient(0, colTop, 0, floorY);
    hlG.addColorStop(0, 'rgba(255,255,255,0)');
    hlG.addColorStop(0.22, 'rgba(235,248,255,' + Math.min(0.85, lum * 0.62).toFixed(3) + ')');
    hlG.addColorStop(0.82, 'rgba(195,232,255,' + Math.min(0.72, lum * 0.45).toFixed(3) + ')');
    hlG.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = hlG;
    ctx.fillRect(ribX + ribW * 0.12, colTop, Math.max(1, cw * 0.08), colH);

    // Subtle mirror reflection beneath floor horizon line
    const refH = curtainH * 0.14;
    const refG = ctx.createLinearGradient(0, floorY, 0, floorY + refH);
    refG.addColorStop(0, rgba(accent, coreA * 0.45));
    refG.addColorStop(1, rgba(deepBlue, 0));
    ctx.fillStyle = refG;
    ctx.fillRect(ribX, floorY, ribW, refH);
    ctx.restore();
  }

  // Crisp luminous horizontal gallery floor reflection hairline + subtle bloom
  const floorBloom = ctx.createLinearGradient(startX, floorY, startX + curtainW, floorY);
  floorBloom.addColorStop(0, rgba(accent, 0));
  floorBloom.addColorStop(0.2, rgba(accent, dark ? 0.32 : 0.2));
  floorBloom.addColorStop(0.5, rgba(iceCyan, dark ? 0.65 : 0.4));
  floorBloom.addColorStop(0.8, rgba(accent, dark ? 0.32 : 0.2));
  floorBloom.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = floorBloom;
  ctx.fillRect(startX, floorY - 2, curtainW, 4);

  const floorG = ctx.createLinearGradient(startX, floorY, startX + curtainW, floorY);
  floorG.addColorStop(0, rgba(accent, 0));
  floorG.addColorStop(0.14, rgba(accent, dark ? 0.52 : 0.35));
  floorG.addColorStop(0.5, dark ? 'rgba(225, 244, 255, 0.92)' : rgba(accent, 0.65));
  floorG.addColorStop(0.86, rgba(accent, dark ? 0.52 : 0.35));
  floorG.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = floorG;
  ctx.fillRect(startX, floorY - 0.6, curtainW, 1.4);
});
`,
  },

  // 73. motion-swiss-clock
  {
    slug: 'motion-swiss-clock',
    section: 'motion',
    group: '3d-ambient',
    titleZh: '瑞士机械扫秒桌面钟',
    titleEn: 'Swiss Railway Sweeping Clock',
    summaryZh: '精工拉丝银铝表圈配纯白瓷感瑞士表盘，标志性钴蓝圆柄扫秒指针 60fps 丝滑行进。',
    summaryEn: 'Brushed silver-aluminum bezel Swiss chronometer dial with iconic 60fps sweeping cobalt-blue lollipop second hand.',
    tags: ['空间时钟'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'dialSize', labelZh: '表盘尺寸', labelEn: 'Dial Radius', type: 'range', defaultValue: 118, min: 84, max: 138, step: 2, unit: 'px' },
      { key: 'sweepSpeed', labelZh: '走时倍率', labelEn: 'Time Rate', type: 'range', defaultValue: 8, min: 1, max: 16, step: 1, unit: 'x' },
      { key: 'accent', labelZh: '秒针蓝釉', labelEn: 'Second Hand', type: 'color', defaultValue: '#2563eb' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
let fastBurst = 0;
stage.addEventListener('pointerdown', () => { fastBurst = 1.6; });

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [37, 99, 235]);
  const minD = Math.min(W, H);
  const baseR = (Number(params.dialSize) || 118) * (minD / 360);
  const rate = Number(params.sweepSpeed) || 8;
  fastBurst = Math.max(0, fastBurst - dt * 1.4);

  // Pure studio white backdrop with ultra-subtle radial depth
  const bg = ctx.createRadialGradient(W * 0.5, H * 0.48, baseR * 0.4, W * 0.5, H * 0.5, Math.max(W, H) * 0.72);
  if (dark) {
    bg.addColorStop(0, '#0d1017');
    bg.addColorStop(1, '#050609');
  } else {
    bg.addColorStop(0, '#ffffff');
    bg.addColorStop(1, '#f4f7fb');
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.5;
  const outerR = baseR * 1.07;

  // Soft studio elevation shadow
  ctx.save();
  ctx.shadowColor = dark ? 'rgba(0,0,0,0.72)' : 'rgba(15, 28, 52, 0.14)';
  ctx.shadowBlur = baseR * 0.34;
  ctx.shadowOffsetY = baseR * 0.11;
  ctx.fillStyle = dark ? '#1c202a' : '#dbe3ee';
  ctx.beginPath();
  ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Machined multi-step brushed silver-aluminum bezel
  const bezOut = ctx.createLinearGradient(cx - outerR, cy - outerR, cx + outerR, cy + outerR);
  if (dark) {
    bezOut.addColorStop(0, '#464d5e');
    bezOut.addColorStop(0.32, '#282d38');
    bezOut.addColorStop(0.68, '#171a22');
    bezOut.addColorStop(1, '#323846');
  } else {
    bezOut.addColorStop(0, '#f8fafc');
    bezOut.addColorStop(0.28, '#d4dde8');
    bezOut.addColorStop(0.55, '#eef3f9');
    bezOut.addColorStop(0.82, '#bcc7d6');
    bezOut.addColorStop(1, '#dce4ef');
  }
  ctx.fillStyle = bezOut;
  ctx.beginPath();
  ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
  ctx.fill();

  // Inner chamfer ring
  const bezIn = ctx.createLinearGradient(cx + baseR, cy + baseR, cx - baseR, cy - baseR);
  if (dark) {
    bezIn.addColorStop(0, '#3a4152');
    bezIn.addColorStop(1, '#0e1015');
  } else {
    bezIn.addColorStop(0, '#ffffff');
    bezIn.addColorStop(0.5, '#cbd5e1');
    bezIn.addColorStop(1, '#aebac9');
  }
  ctx.fillStyle = bezIn;
  ctx.beginPath();
  ctx.arc(cx, cy, baseR * 1.01, 0, Math.PI * 2);
  ctx.fill();

  // Porcelain-white watch face
  const dialG = ctx.createRadialGradient(cx - baseR * 0.2, cy - baseR * 0.25, baseR * 0.1, cx, cy, baseR * 0.96);
  if (dark) {
    dialG.addColorStop(0, '#161922');
    dialG.addColorStop(1, '#0d0f15');
  } else {
    dialG.addColorStop(0, '#ffffff');
    dialG.addColorStop(0.84, '#fbfcfe');
    dialG.addColorStop(1, '#edf2f8');
  }
  ctx.fillStyle = dialG;
  ctx.beginPath();
  ctx.arc(cx, cy, baseR * 0.955, 0, Math.PI * 2);
  ctx.fill();

  const ink = dark ? '#f1f5f9' : '#0f172a';
  const muted = dark ? 'rgba(203,213,225,0.45)' : 'rgba(100,116,139,0.55)';

  // 60 Swiss indices with classic double baton at 12 o'clock
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
    const isMajor = i % 15 === 0;
    const isHour = i % 5 === 0;
    const outer = baseR * 0.885;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(a);
    if (i === 0) {
      // Iconic double baton at 12
      const len = baseR * 0.125;
      const bw = Math.max(1.8, baseR * 0.022);
      const gap = bw * 1.65;
      ctx.fillStyle = ink;
      ctx.fillRect(outer - len, -gap * 0.5 - bw, len, bw);
      ctx.fillRect(outer - len, gap * 0.5, len, bw);
    } else if (isMajor) {
      const len = baseR * 0.12;
      const bw = Math.max(2.0, baseR * 0.028);
      ctx.fillStyle = ink;
      ctx.fillRect(outer - len, -bw * 0.5, len, bw);
    } else if (isHour) {
      const len = baseR * 0.092;
      const bw = Math.max(1.5, baseR * 0.02);
      ctx.fillStyle = ink;
      ctx.fillRect(outer - len, -bw * 0.5, len, bw);
    } else {
      const len = baseR * 0.044;
      const bw = Math.max(0.8, baseR * 0.009);
      ctx.fillStyle = muted;
      ctx.fillRect(outer - len, -bw * 0.5, len, bw);
    }
    ctx.restore();
  }

  // Micro 60 / 15 / 30 / 45 outer track numerals
  ctx.font = '500 ' + Math.max(7, Math.round(baseR * 0.068)) + 'px -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = muted;
  ctx.fillText('60', cx, cy - baseR * 0.69);
  ctx.fillText('15', cx + baseR * 0.69, cy);
  ctx.fillText('30', cx, cy + baseR * 0.69);
  ctx.fillText('45', cx - baseR * 0.69, cy);

  // Refined Swiss chronometer dial typography
  ctx.font = '700 ' + Math.max(8, Math.round(baseR * 0.072)) + 'px -apple-system, sans-serif';
  ctx.fillStyle = ink;
  ctx.fillText('FORMA', cx, cy - baseR * 0.3);
  ctx.font = '500 ' + Math.max(6, Math.round(baseR * 0.048)) + 'px "SF Mono", Menlo, monospace';
  ctx.fillStyle = muted;
  ctx.fillText('CHRONOMETER · SWISS', cx, cy - baseR * 0.21);

  // Small recessed date aperture at 6 o'clock
  const dw = baseR * 0.145, dh = baseR * 0.11;
  const dy = cy + baseR * 0.27;
  ctx.fillStyle = dark ? '#0a0c12' : '#f1f5f9';
  ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.12)';
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.roundRect(cx - dw * 0.5, dy - dh * 0.5, dw, dh, 2.5);
  ctx.fill();
  ctx.stroke();
  ctx.font = '600 ' + Math.max(7, Math.round(baseR * 0.066)) + 'px "SF Mono", Menlo, monospace';
  ctx.fillStyle = ink;
  ctx.fillText('16', cx, dy + 0.5);

  ctx.font = '500 ' + Math.max(6, Math.round(baseR * 0.046)) + 'px "SF Mono", Menlo, monospace';
  ctx.fillStyle = muted;
  ctx.fillText('AUTOMATIC', cx, cy + baseR * 0.42);

  // Classic balanced 10:10 aesthetic base + live continuous sweeping second hand
  const sec = (elapsed * (rate + fastBurst * 16) + 1.5) % 60;
  const min = (10 + (elapsed * rate) / 60) % 60;
  const hr = (10 + min / 60) % 12;

  function drawTaperHand(angle, len, tail, wBase, wTip, color) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle - Math.PI * 0.5);
    ctx.shadowColor = 'rgba(15, 23, 42, 0.16)';
    ctx.shadowBlur = 4;
    ctx.shadowOffsetY = 2;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(-tail, -wBase * 0.5);
    ctx.lineTo(len, -wTip * 0.5);
    ctx.lineTo(len, wTip * 0.5);
    ctx.lineTo(-tail, wBase * 0.5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  drawTaperHand((hr / 12) * Math.PI * 2, baseR * 0.5, baseR * 0.15, baseR * 0.046, baseR * 0.024, ink);
  drawTaperHand((min / 60) * Math.PI * 2, baseR * 0.74, baseR * 0.18, baseR * 0.036, baseR * 0.018, ink);

  // Iconic sweeping cobalt-blue lollipop second hand
  const secAngle = (sec / 60) * Math.PI * 2 - Math.PI * 0.5;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(secAngle);
  ctx.shadowColor = rgba(accent, 0.35);
  ctx.shadowBlur = 6;
  ctx.strokeStyle = rgba(accent, 1);
  ctx.lineWidth = Math.max(1.5, baseR * 0.016);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-baseR * 0.22, 0);
  ctx.lineTo(baseR * 0.78, 0);
  ctx.stroke();

  ctx.fillStyle = rgba(accent, 1);
  ctx.beginPath();
  ctx.arc(baseR * 0.62, 0, baseR * 0.044, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 0, baseR * 0.034, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(0, 0, baseR * 0.013, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
});
`,
  },

  // 74. motion-node-globe
  {
    slug: 'motion-node-globe',
    section: 'motion',
    group: '3d-ambient',
    titleZh: '全球节点光弧脉冲地球仪',
    titleEn: 'Global Node Pulse Globe',
    summaryZh: '深邃午夜蓝大气边缘光地球仪，高空大圆通信光弧携带微光数据包跨越全球枢纽城市。',
    summaryEn: 'Midnight-sapphire Fresnel-rimmed 3D dotted globe with soaring luminous great-circle network arcs and city nodes.',
    tags: ['空间时钟', '3D 动效', '暗黑质感'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'rotationSpeed', labelZh: '自转速度', labelEn: 'Rotation', type: 'range', defaultValue: 0.9, min: 0.2, max: 2.0, step: 0.1 },
      { key: 'arcs', labelZh: '光弧链路', labelEn: 'Arc Links', type: 'range', defaultValue: 6, min: 2, max: 8, step: 1 },
      { key: 'accent', labelZh: '光弧主色', labelEn: 'Arc Glow', type: 'color', defaultValue: '#3b9eff' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

const globeDots = [];
const N = 520;
const ga = Math.PI * (3 - Math.sqrt(5));
for (let i = 0; i < N; i++) {
  const y = 1 - (i / (N - 1)) * 2;
  const r = Math.sqrt(Math.max(0, 1 - y * y));
  const lon = ga * i;
  const lat = Math.asin(y);
  const land = Math.sin(lon * 2.1 + 0.6) * Math.cos(lat * 2.2) + Math.cos(lon * 3.3 - lat * 1.9) * 0.45 > -0.05;
  globeDots.push([Math.cos(lon) * r, y, Math.sin(lon) * r, land]);
}

const cities = [
  { name: 'SAN FRANCISCO', lat: 37.7, lon: -122.4 },
  { name: 'NEW YORK', lat: 40.7, lon: -74.0 },
  { name: 'LONDON', lat: 51.5, lon: -0.1 },
  { name: 'FRANKFURT', lat: 50.1, lon: 14.5 },
  { name: 'TOKYO', lat: 35.7, lon: 139.7 },
  { name: 'SINGAPORE', lat: 1.3, lon: 103.8 },
];
const links = [[0,1],[1,2],[2,3],[3,5],[5,4],[4,0],[2,4],[1,5]];

function latLonVec(lat, lon) {
  const la = (lat * Math.PI) / 180;
  const lo = (lon * Math.PI) / 180;
  return [Math.cos(la) * Math.cos(lo), -Math.sin(la), Math.cos(la) * Math.sin(lo)];
}
const cityVecs = cities.map((c) => ({ name: c.name, v: latLonVec(c.lat, c.lon) }));

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [59, 158, 255]);
  const rSpd = Number(params.rotationSpeed) || 0.9;
  const arcCount = Math.round(Number(params.arcs) || 6);

  if (idle.idle) {
    sx.set(0.5);
    sy.set(0.46);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt) - 0.5;
  const my = sy.step(dt) - 0.5;

  ctx.fillStyle = dark ? '#040507' : '#f1f5fb';
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.52;
  const minD = Math.min(W, H);
  const R = minD * 0.34;
  const rotY = elapsed * 0.42 * rSpd + 1.2 + mx * 3.2;
  const rotX = -0.24 + my * 1.15;
  const cY = Math.cos(rotY), sY = Math.sin(rotY);
  const cX = Math.cos(rotX), sX = Math.sin(rotX);

  function proj(v, alt) {
    const rad = R * (1 + (alt || 0));
    const x0 = v[0] * rad, y0 = v[1] * rad, z0 = v[2] * rad;
    const x1 = x0 * cY + z0 * sY;
    const z1 = -x0 * sY + z0 * cY;
    const y2 = y0 * cX - z1 * sX;
    const z2 = y0 * sX + z1 * cX;
    return { x: cx + x1, y: cy + y2, z: z2 };
  }

  // Delicate ethereal outer atmospheric blue halo
  const atm = ctx.createRadialGradient(cx, cy, R * 0.98, cx, cy, R * 1.18);
  atm.addColorStop(0, rgba(accent, dark ? 0.2 : 0.12));
  atm.addColorStop(0.45, rgba(accent, dark ? 0.06 : 0.03));
  atm.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = atm;
  ctx.beginPath();
  ctx.arc(cx, cy, R * 1.18, 0, Math.PI * 2);
  ctx.fill();

  // Deep obsidian-navy sphere body with ultra-thin Fresnel limb glow
  const sphereG = ctx.createRadialGradient(cx, cy, R * 0.1, cx, cy, R);
  if (dark) {
    sphereG.addColorStop(0, '#050912');
    sphereG.addColorStop(0.92, '#070f1f');
    sphereG.addColorStop(0.975, rgba(accent, 0.1));
    sphereG.addColorStop(1, rgba(accent, 0.24));
  } else {
    sphereG.addColorStop(0, '#f8fbff');
    sphereG.addColorStop(0.92, '#e6f0fc');
    sphereG.addColorStop(1, rgba(accent, 0.22));
  }
  ctx.fillStyle = sphereG;
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.fill();

  // Razor-thin luminous atmosphere rim hairline
  ctx.strokeStyle = dark ? rgba(accent, 0.58) : rgba(accent, 0.42);
  ctx.lineWidth = Math.max(1.0, minD * 0.0026);
  ctx.stroke();

  // Crisp dotted continental surface
  for (let i = 0; i < globeDots.length; i++) {
    const d = globeDots[i];
    const p = proj(d, 0);
    if (p.z < -R * 0.15) continue;
    const front = FORMA.clamp(p.z / R, 0, 1);
    const a = d[3] ? 0.22 + front * 0.72 : 0.06 + front * 0.2;
    ctx.fillStyle = dark
      ? (d[3] ? 'rgba(205, 232, 255, ' + a.toFixed(3) + ')' : rgba(accent, a))
      : (d[3] ? rgba(accent, a) : 'rgba(15,23,42,' + (a * 0.45).toFixed(3) + ')');
    ctx.beginPath();
    ctx.arc(p.x, p.y, (d[3] ? 1.35 : 0.8) * Math.max(0.85, minD / 420), 0, Math.PI * 2);
    ctx.fill();
  }

  // Soaring high-altitude great-circle arcs + glowing data packets
  const useLinks = links.slice(0, Math.min(arcCount, links.length));
  for (let l = 0; l < useLinks.length; l++) {
    const aVec = cityVecs[useLinks[l][0]].v;
    const bVec = cityVecs[useLinks[l][1]].v;
    const steps = 40;
    const pts = [];
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const vx = aVec[0] * (1 - t) + bVec[0] * t;
      const vy = aVec[1] * (1 - t) + bVec[1] * t;
      const vz = aVec[2] * (1 - t) + bVec[2] * t;
      const len = Math.hypot(vx, vy, vz) || 1;
      const alt = Math.sin(t * Math.PI) * (0.26 + (l % 3) * 0.065);
      pts.push(proj([vx / len, vy / len, vz / len], alt));
    }

    ctx.beginPath();
    let started = false;
    for (let s = 0; s <= steps; s++) {
      if (pts[s].z > -R * 0.35) {
        if (!started) { ctx.moveTo(pts[s].x, pts[s].y); started = true; }
        else ctx.lineTo(pts[s].x, pts[s].y);
      } else {
        started = false;
      }
    }
    ctx.strokeStyle = dark ? 'rgba(130, 198, 255, 0.56)' : rgba(accent, 0.58);
    ctx.lineWidth = Math.max(1.0, minD * 0.0026);
    ctx.stroke();

    // Glowing traveling photon packet along arc
    const pFrac = (elapsed * 0.55 + l * 0.31) % 1;
    const pIdx = Math.floor(pFrac * steps);
    const pkt = pts[pIdx];
    if (pkt && pkt.z > -R * 0.2) {
      const gr = Math.max(5.5, minD * 0.017);
      const pg = ctx.createRadialGradient(pkt.x, pkt.y, 0.4, pkt.x, pkt.y, gr);
      pg.addColorStop(0, '#ffffff');
      pg.addColorStop(0.35, rgba(accent, 0.9));
      pg.addColorStop(1, rgba(accent, 0));
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.arc(pkt.x, pkt.y, gr, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Glowing city hub beacons + delicate hairline labels
  const fontSize = Math.max(8, Math.round(minD * 0.02));
  ctx.font = '600 ' + fontSize + 'px "SF Mono", Menlo, monospace';
  for (let i = 0; i < cityVecs.length; i++) {
    const p = proj(cityVecs[i].v, 0.005);
    if (p.z < R * 0.06) continue;
    const front = FORMA.clamp(p.z / R, 0, 1);

    const glowR = Math.max(8, minD * 0.024);
    const cg = ctx.createRadialGradient(p.x, p.y, 0.5, p.x, p.y, glowR);
    cg.addColorStop(0, '#ffffff');
    cg.addColorStop(0.35, rgba(accent, 0.85 * front));
    cg.addColorStop(1, rgba(accent, 0));
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(p.x, p.y, glowR, 0, Math.PI * 2);
    ctx.fill();

    // Delicate leader tick & city name
    const rightSide = p.x >= cx;
    const lx = p.x + (rightSide ? 12 : -12);
    ctx.strokeStyle = dark ? 'rgba(180,215,255,' + (0.35 * front).toFixed(3) + ')' : rgba(accent, 0.4 * front);
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineTo(lx, p.y - 3);
    ctx.stroke();

    ctx.textAlign = rightSide ? 'left' : 'right';
    ctx.fillStyle = dark ? 'rgba(220,238,255,' + (0.72 * front).toFixed(3) + ')' : 'rgba(15,23,42,' + (0.72 * front).toFixed(3) + ')';
    ctx.fillText(cityVecs[i].name, lx + (rightSide ? 4 : -4), p.y - 1);
  }
});
`,
  },

  // 75. motion-solar-arc
  {
    slug: 'motion-solar-arc',
    section: 'motion',
    group: '3d-ambient',
    titleZh: '日照角度实时阴影太阳轨',
    titleEn: 'Solar Arc Real-Time Shadow',
    summaryZh: '纯白建筑日晷卡片内，发光湛蓝太阳沿半圆天轨运行，实时投射中央立体白碑的动态长影。',
    summaryEn: 'Elevated white architectural sundial card where a glowing blue sun glides along a solar arc casting live monolith shadows.',
    tags: ['空间时钟', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'shadowDepth', labelZh: '阴影长度', labelEn: 'Shadow Length', type: 'range', defaultValue: 1.2, min: 0.5, max: 2.0, step: 0.1 },
      { key: 'autoSpeed', labelZh: '日行速率', labelEn: 'Orbit Speed', type: 'range', defaultValue: 1.0, min: 0.3, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '天轨光色', labelEn: 'Solar Color', type: 'color', defaultValue: '#2589ff' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const sunS = new FORMA.Spring(0.32, { stiffness: 110, damping: 18 });

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [37, 137, 255]);
  const sDepth = Number(params.shadowDepth) || 1.2;
  const spd = Number(params.autoSpeed) || 1.0;

  if (idle.idle) {
    sunS.set(0.5 + Math.sin(elapsed * 0.92 * spd - 0.7) * 0.42);
  } else {
    sunS.set(FORMA.clamp((ptr.x - 0.14) / 0.72, 0.05, 0.95));
  }
  const t = sunS.step(dt);
  const angle = Math.PI - t * Math.PI;
  const elev = Math.sin(t * Math.PI);

  ctx.fillStyle = dark ? '#06080d' : '#ffffff';
  ctx.fillRect(0, 0, W, H);

  const minD = Math.min(W, H);
  const cardW = Math.min(W * 0.82, minD * 1.18);
  const cardH = Math.min(H * 0.74, cardW * 0.64);
  const cardX = (W - cardW) * 0.5;
  const cardY = (H - cardH) * 0.5;
  const cardR = Math.max(16, minD * 0.042);

  // Soft studio elevation shadow for main architectural card
  ctx.save();
  ctx.shadowColor = dark ? 'rgba(0,0,0,0.65)' : 'rgba(15, 28, 52, 0.1)';
  ctx.shadowBlur = minD * 0.08;
  ctx.shadowOffsetY = minD * 0.028;
  ctx.fillStyle = dark ? '#0e131e' : '#ffffff';
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, cardH, cardR);
  ctx.fill();
  ctx.restore();

  // Clip everything inside the rounded card
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, cardH, cardR);
  ctx.clip();

  const horizonY = cardY + cardH * 0.68;
  const cx = cardX + cardW * 0.5;
  const arcR = Math.min(cardW * 0.34, cardH * 0.48);
  const sunX = cx + Math.cos(angle) * arcR;
  const sunY = horizonY - Math.sin(angle) * arcR;

  // Sky wash illuminated cleanly by sun position (transparent falloff avoids Mach ring)
  ctx.fillStyle = dark ? '#0d121d' : '#ffffff';
  ctx.fillRect(cardX, cardY, cardW, horizonY - cardY);
  const skyG = ctx.createRadialGradient(sunX, sunY, arcR * 0.04, sunX, sunY, cardW * 0.55);
  skyG.addColorStop(0, rgba(accent, dark ? 0.26 : 0.18));
  skyG.addColorStop(0.45, rgba(accent, dark ? 0.08 : 0.055));
  skyG.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = skyG;
  ctx.fillRect(cardX, cardY, cardW, horizonY - cardY);

  // Crisp light architectural ground tabletop plane below horizon
  const gndG = ctx.createLinearGradient(0, horizonY, 0, cardY + cardH);
  if (dark) {
    gndG.addColorStop(0, '#121826');
    gndG.addColorStop(1, '#0a0e17');
  } else {
    gndG.addColorStop(0, '#f4f7fb');
    gndG.addColorStop(1, '#ffffff');
  }
  ctx.fillStyle = gndG;
  ctx.fillRect(cardX, horizonY, cardW, cardY + cardH - horizonY);

  // Horizon hairline
  ctx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(cardX, horizonY);
  ctx.lineTo(cardX + cardW, horizonY);
  ctx.stroke();

  // Concentric perspective sundial ellipses on ground plane around monolith
  const monBaseY = horizonY + cardH * 0.14;
  ctx.strokeStyle = dark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.06)';
  ctx.lineWidth = 1;
  for (let k = 1; k <= 3; k++) {
    ctx.beginPath();
    ctx.ellipse(cx, monBaseY, arcR * 0.18 * k, arcR * 0.055 * k, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Dashed full semicircle solar trajectory
  ctx.save();
  ctx.setLineDash([3, 4]);
  ctx.strokeStyle = dark ? 'rgba(148,184,224,0.28)' : 'rgba(148,163,184,0.45)';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(cx, horizonY, arcR, Math.PI, 0, false);
  ctx.stroke();
  ctx.restore();

  // Solid active blue solar arc traveled so far
  ctx.strokeStyle = rgba(accent, 0.88);
  ctx.lineWidth = 1.9;
  ctx.beginPath();
  ctx.arc(cx, horizonY, arcR, Math.PI, Math.PI + t * Math.PI, false);
  ctx.stroke();

  // Faint vertical solar plumb drop-line to horizon
  ctx.save();
  ctx.setLineDash([2, 3]);
  ctx.strokeStyle = rgba(accent, 0.32);
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(sunX, sunY);
  ctx.lineTo(sunX, horizonY);
  ctx.stroke();
  ctx.restore();

  // Horizon sunrise/sunset timestamps
  const microF = Math.max(8, Math.round(cardW * 0.02));
  ctx.font = '600 ' + microF + 'px "SF Mono", Menlo, monospace';
  ctx.fillStyle = dark ? 'rgba(203,213,225,0.52)' : 'rgba(100,116,139,0.72)';
  ctx.textAlign = 'center';
  ctx.fillText('06:10', cx - arcR, horizonY + microF * 1.45);
  ctx.fillText('18:42', cx + arcR, horizonY + microF * 1.45);

  // Glowing electric-blue sun orb
  const sunR = Math.max(16, cardW * 0.055);
  const sg = ctx.createRadialGradient(sunX, sunY, 1, sunX, sunY, sunR);
  sg.addColorStop(0, '#ffffff');
  sg.addColorStop(0.22, 'rgba(180, 228, 255, 0.96)');
  sg.addColorStop(0.45, rgba(accent, 0.72));
  sg.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = sg;
  ctx.beginPath();
  ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(sunX, sunY, sunR * 0.16, 0, Math.PI * 2);
  ctx.fill();

  // Tall 3D architectural white monolith casting long real-time directional shadow
  const monW = Math.max(12, cardW * 0.042);
  const monH = Math.max(28, cardH * 0.21);
  const shDirX = -Math.cos(angle); // opposite sun horizontally
  const shLen = (0.35 + (1 - elev) * 1.55) * monH * 1.35 * sDepth;
  const shTipX = cx + shDirX * shLen;
  const shTipY = monBaseY + (0.28 + (1 - elev) * 0.22) * monH * 0.45;

  // Soft directional cast shadow polygon
  const shG = ctx.createLinearGradient(cx, monBaseY, shTipX, shTipY);
  shG.addColorStop(0, dark ? 'rgba(0,0,0,0.68)' : 'rgba(15, 28, 52, 0.28)');
  shG.addColorStop(0.55, dark ? 'rgba(0,0,0,0.34)' : 'rgba(15, 28, 52, 0.12)');
  shG.addColorStop(1, 'rgba(15, 28, 52, 0)');
  ctx.fillStyle = shG;
  ctx.beginPath();
  ctx.moveTo(cx - monW * 0.5, monBaseY);
  ctx.lineTo(cx + monW * 0.5, monBaseY);
  ctx.lineTo(shTipX + monW * 0.75, shTipY + monW * 0.18);
  ctx.lineTo(shTipX - monW * 0.75, shTipY - monW * 0.18);
  ctx.closePath();
  ctx.fill();

  // Sculpted 3D white architectural pillar (lit side vs shaded side dynamically flipping with sun!)
  const sunOnLeft = Math.cos(angle) < 0;
  const sideSplit = monW * 0.52;
  const leftLit = sunOnLeft ? (dark ? '#cbd5e1' : '#ffffff') : (dark ? '#475569' : '#cbd5e1');
  const rightLit = sunOnLeft ? (dark ? '#475569' : '#cbd5e1') : (dark ? '#cbd5e1' : '#ffffff');

  // Left vertical face
  ctx.fillStyle = leftLit;
  ctx.beginPath();
  ctx.moveTo(cx - monW * 0.5, monBaseY - monH);
  ctx.lineTo(cx, monBaseY - monH + monW * 0.18);
  ctx.lineTo(cx, monBaseY + monW * 0.14);
  ctx.lineTo(cx - monW * 0.5, monBaseY);
  ctx.closePath();
  ctx.fill();

  // Right vertical face
  ctx.fillStyle = rightLit;
  ctx.beginPath();
  ctx.moveTo(cx, monBaseY - monH + monW * 0.18);
  ctx.lineTo(cx + monW * 0.5, monBaseY - monH);
  ctx.lineTo(cx + monW * 0.5, monBaseY);
  ctx.lineTo(cx, monBaseY + monW * 0.14);
  ctx.closePath();
  ctx.fill();

  // Top bevel cap
  ctx.fillStyle = dark ? '#e2e8f0' : '#f8fafc';
  ctx.beginPath();
  ctx.moveTo(cx, monBaseY - monH - monW * 0.16);
  ctx.lineTo(cx + monW * 0.5, monBaseY - monH);
  ctx.lineTo(cx, monBaseY - monH + monW * 0.18);
  ctx.lineTo(cx - monW * 0.5, monBaseY - monH);
  ctx.closePath();
  ctx.fill();

  // Top header telemetry inside card
  const padX = cardW * 0.055;
  const padY = cardH * 0.1;
  const hourVal = 6.16 + t * 12.5;
  const hh = String(Math.floor(hourVal)).padStart(2, '0');
  const mm = String(Math.floor((hourVal % 1) * 60)).padStart(2, '0');
  const altDeg = Math.round(elev * 72);
  const azDeg = Math.round(78 + t * 204);
  const phaseLabel = t < 0.22 ? 'MORNING' : t < 0.42 ? 'MID-MORNING' : t < 0.6 ? 'SOLAR NOON' : t < 0.8 ? 'AFTERNOON' : 'GOLDEN HOUR';

  ctx.fillStyle = rgba(accent, 1);
  ctx.beginPath();
  ctx.arc(cardX + padX, cardY + padY - 3, 2.8, 0, Math.PI * 2);
  ctx.fill();

  ctx.textAlign = 'left';
  ctx.font = '700 ' + Math.max(8, Math.round(cardW * 0.02)) + 'px -apple-system, sans-serif';
  ctx.fillStyle = dark ? '#e2e8f0' : '#0f172a';
  ctx.fillText('SOLAR ARC · DAYLIGHT', cardX + padX + 8, cardY + padY);
  ctx.font = '500 ' + Math.max(7, Math.round(cardW * 0.017)) + 'px "SF Mono", Menlo, monospace';
  ctx.fillStyle = dark ? 'rgba(148,163,184,0.75)' : 'rgba(100,116,139,0.75)';
  ctx.fillText('ALT ' + altDeg + '°   AZ ' + azDeg + '°   ' + phaseLabel, cardX + padX, cardY + padY + Math.max(12, cardH * 0.06));

  // Crisp tabular digital clock at top-right
  ctx.textAlign = 'right';
  ctx.font = '700 ' + Math.max(14, Math.round(cardW * 0.044)) + 'px "SF Mono", Menlo, monospace';
  ctx.fillStyle = dark ? '#f8fafc' : '#0f172a';
  ctx.fillText(hh + ':' + mm, cardX + cardW - padX, cardY + padY + 3);

  ctx.restore();

  // Hairline glass border around card
  ctx.strokeStyle = dark ? 'rgba(255,255,255,0.1)' : 'rgba(15, 23, 42, 0.07)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, cardH, cardR);
  ctx.stroke();
});
`,
  },

  // 76. motion-wind-radar
  {
    slug: 'motion-wind-radar',
    section: 'motion',
    group: '3d-ambient',
    titleZh: '气象风场流体粒子雷达',
    titleEn: 'Meteorological Wind Particle Radar',
    summaryZh: '暗夜圆形气象玻璃雷达盘内，双旋涡流场驱动丝滑发光气流粒子轨迹盘旋演进。',
    summaryEn: 'Dark circular meteorological glass radar displaying luminous streamlines spiraling around twin dipole wind vortices.',
    tags: ['空间时钟', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'particles', labelZh: '流线粒子', labelEn: 'Particles', type: 'range', defaultValue: 180, min: 80, max: 260, step: 10 },
      { key: 'windSpeed', labelZh: '风速倍率', labelEn: 'Wind Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1 },
      { key: 'accent', labelZh: '流线光色', labelEn: 'Stream Color', type: 'color', defaultValue: '#3b9eff' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
let pts = [];
let lastCX = 0, lastCY = 0, lastR = 0;

function spawn(p, cx, cy, R) {
  const a = Math.random() * Math.PI * 2;
  const r = Math.sqrt(Math.random()) * R * 0.96;
  p.x = cx + Math.cos(a) * r;
  p.y = cy + Math.sin(a) * r;
  p.trail = [[p.x, p.y]];
  p.life = 0.9 + Math.random() * 1.4;
  p.age = Math.random() * p.life * 0.4;
  p.bright = 0.45 + Math.random() * 0.55;
}

function ensurePts(n, cx, cy, R) {
  if (Math.abs(cx - lastCX) > 2 || Math.abs(cy - lastCY) > 2 || Math.abs(R - lastR) > 2) {
    pts = [];
    lastCX = cx; lastCY = cy; lastR = R;
  }
  while (pts.length < n) { const p = {}; spawn(p, cx, cy, R); pts.push(p); }
  if (pts.length > n) pts.length = n;
}

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [59, 158, 255]);
  const n = Math.round(Number(params.particles) || 180);
  const wSpd = Number(params.windSpeed) || 1.0;

  const cx = W * 0.5;
  const cy = H * 0.5;
  const minD = Math.min(W, H);
  const R = minD * 0.36;
  ensurePts(n, cx, cy, R);

  if (idle.idle) {
    sx.set(0.5 + Math.cos(elapsed * 0.45) * 0.08);
    sy.set(0.5 + Math.sin(elapsed * 0.38) * 0.06);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const pxNorm = sx.step(dt) - 0.5;
  const pyNorm = sy.step(dt) - 0.5;

  ctx.fillStyle = dark ? '#040507' : '#eef2f7';
  ctx.fillRect(0, 0, W, H);

  // Twin counter-rotating meteorological dipole vortex eyes inside dial
  const v1x = cx - R * 0.34 + pxNorm * R * 0.45;
  const v1y = cy - R * 0.08 + pyNorm * R * 0.45;
  const v2x = cx + R * 0.34 - pxNorm * R * 0.3;
  const v2y = cy + R * 0.14 - pyNorm * R * 0.3;

  // Outer ambient radar halo
  const halo = ctx.createRadialGradient(cx, cy, R * 0.75, cx, cy, R * 1.28);
  halo.addColorStop(0, rgba(accent, dark ? 0.14 : 0.1));
  halo.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(cx, cy, R * 1.28, 0, Math.PI * 2);
  ctx.fill();

  // Radar dial body
  ctx.fillStyle = dark ? '#070b13' : '#f8fbff';
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.fill();

  // Subtle glowing atmospheric blue pressure lows at both vortex centers
  [[v1x, v1y, 0.28], [v2x, v2y, 0.22]].forEach(([vx, vy, op]) => {
    const vg = ctx.createRadialGradient(vx, vy, 2, vx, vy, R * 0.56);
    vg.addColorStop(0, rgba(accent, dark ? op : op * 0.7));
    vg.addColorStop(1, rgba(accent, 0));
    ctx.fillStyle = vg;
    ctx.beginPath();
    ctx.arc(vx, vy, R * 0.56, 0, Math.PI * 2);
    ctx.fill();
  });

  // Fine polar rings & crosshair hairlines inside dial
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.clip();

  ctx.strokeStyle = dark ? 'rgba(148,184,224,0.08)' : 'rgba(15,23,42,0.08)';
  ctx.lineWidth = 0.85;
  for (let k = 1; k <= 3; k++) {
    ctx.beginPath();
    ctx.arc(cx, cy, (R * k) / 3.2, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Advance & draw smooth multi-segment fluid streamline trails
  const h = Math.min(dt, 0.032);
  const maxTrail = 10;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    p.age += h;

    // Dipole vortex velocity field (counter-clockwise v1 + clockwise v2)
    const dx1 = p.x - v1x, dy1 = p.y - v1y;
    const r1 = Math.hypot(dx1, dy1) + R * 0.08;
    const s1 = (R * 1.45) / (r1 * r1 + R * R * 0.04);

    const dx2 = p.x - v2x, dy2 = p.y - v2y;
    const r2 = Math.hypot(dx2, dy2) + R * 0.08;
    const s2 = (R * 1.35) / (r2 * r2 + R * R * 0.04);

    const fx = (-dy1 * s1 + dy2 * s2) * R * 0.42 + Math.cos((p.y - cy) * 0.02 + elapsed * 0.5) * 0.18;
    const fy = (dx1 * s1 - dx2 * s2) * R * 0.42 + Math.sin((p.x - cx) * 0.02 - elapsed * 0.4) * 0.18;

    const spd = Math.hypot(fx, fy) || 0.001;
    const clampedSpd = Math.min(2.2, Math.max(0.45, spd));
    p.x += (fx / spd) * clampedSpd * (R * 0.52) * wSpd * h;
    p.y += (fy / spd) * clampedSpd * (R * 0.52) * wSpd * h;

    p.trail.push([p.x, p.y]);
    if (p.trail.length > maxTrail) p.trail.shift();

    const lifeFade = Math.sin(FORMA.clamp(p.age / p.life, 0, 1) * Math.PI);
    const radialFade = FORMA.clamp(1 - Math.hypot(p.x - cx, p.y - cy) / (R * 1.02), 0, 1);
    const alpha = lifeFade * Math.pow(radialFade, 0.45) * p.bright;

    if (p.trail.length > 2 && alpha > 0.03) {
      for (let tIdx = 1; tIdx < p.trail.length; tIdx++) {
        const segF = tIdx / (p.trail.length - 1);
        ctx.beginPath();
        ctx.moveTo(p.trail[tIdx - 1][0], p.trail[tIdx - 1][1]);
        ctx.lineTo(p.trail[tIdx][0], p.trail[tIdx][1]);
        if (dark) {
          const cr = Math.round(FORMA.lerp(accent[0], 235, segF * 0.72));
          const cg = Math.round(FORMA.lerp(accent[1], 246, segF * 0.72));
          const cb = Math.round(FORMA.lerp(accent[2], 255, segF * 0.72));
          ctx.strokeStyle = 'rgba(' + cr + ',' + cg + ',' + cb + ',' + (alpha * segF * 0.85).toFixed(3) + ')';
        } else {
          ctx.strokeStyle = rgba(accent, alpha * segF * 0.8);
        }
        ctx.lineWidth = (0.65 + segF * 1.1) * Math.max(0.85, minD / 420);
        ctx.lineCap = 'round';
        ctx.stroke();
      }
    }

    if (p.age > p.life || Math.hypot(p.x - cx, p.y - cy) > R * 0.99) {
      spawn(p, cx, cy, R);
    }
  }
  ctx.restore();

  // Outer precision bezel ring + degree ticks + cardinal micro-dots
  const outerR = R * 1.075;
  ctx.strokeStyle = dark ? 'rgba(148,184,224,0.2)' : 'rgba(15,23,42,0.16)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = dark ? 'rgba(148,184,224,0.12)' : 'rgba(15,23,42,0.1)';
  ctx.beginPath();
  ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
  ctx.stroke();

  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2 - Math.PI * 0.5;
    const isCard = i % 9 === 0;
    const r0 = isCard ? R * 0.96 : R * 1.01;
    const r1 = isCard ? outerR + 3 : outerR;
    ctx.strokeStyle = isCard
      ? (i === 0 ? rgba(accent, 0.95) : (dark ? 'rgba(200,220,245,0.5)' : 'rgba(15,23,42,0.45)'))
      : (dark ? 'rgba(148,184,224,0.18)' : 'rgba(15,23,42,0.16)');
    ctx.lineWidth = isCard ? 1.4 : 0.8;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    ctx.stroke();
  }

  // Tiny cyan north indicator dot above 12 o'clock
  ctx.fillStyle = rgba(accent, 1);
  ctx.beginPath();
  ctx.arc(cx, cy - outerR - 8, 2.2, 0, Math.PI * 2);
  ctx.fill();
});
`,
  },

  // 77. motion-gyro-compass
  {
    slug: 'motion-gyro-compass',
    section: 'motion',
    group: '3d-ambient',
    titleZh: '陀螺地平线精密指南针条',
    titleEn: 'Gyro Horizon Precision Compass',
    summaryZh: '悬浮纯白玻璃航向刻度条与顶部度数胶囊随陀螺仪阻尼滚动，下方联动极简航空地平线准星。',
    summaryEn: 'Floating white-glass precision heading compass bar with degree pill and minimalist artificial horizon reticle.',
    tags: ['空间时钟', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'sensitivity', labelZh: '姿态灵敏度', labelEn: 'Sensitivity', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.0, step: 0.1 },
      { key: 'damping', labelZh: '陀螺阻尼', labelEn: 'Damping', type: 'range', defaultValue: 18, min: 10, max: 36, step: 2 },
      { key: 'accent', labelZh: '仪表面色', labelEn: 'HUD Color', type: 'color', defaultValue: '#2563eb' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
const rollS = new FORMA.Spring(0, { stiffness: 130, damping: 18 });
const hdgS = new FORMA.Spring(335, { stiffness: 75, damping: 16 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  const d = Number(params.damping) || 18;
  rollS.damping = d;
});

function cardinalOf(deg) {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return dirs[Math.round((((deg % 360) + 360) % 360) / 45) % 8];
}

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [37, 99, 235]);
  const sens = Number(params.sensitivity) || 1.0;

  if (idle.idle) {
    // Smooth continuous sweep matching reference beats (~341° -> 023° -> 084° -> 104°)
    hdgS.set(325 + elapsed * 46 * sens);
    rollS.set(Math.sin(elapsed * 1.1) * 7.5 * sens);
  } else {
    hdgS.set((ptr.x * 360) * sens);
    rollS.set((ptr.x - 0.5) * 24 * sens);
  }
  const roll = rollS.step(dt);
  const hdg = ((hdgS.step(dt) % 360) + 360) % 360;

  // Clean pure-white porcelain studio stage
  const bg = ctx.createRadialGradient(W * 0.5, H * 0.45, 20, W * 0.5, H * 0.5, Math.max(W, H) * 0.72);
  if (dark) {
    bg.addColorStop(0, '#0d1018');
    bg.addColorStop(1, '#05060a');
  } else {
    bg.addColorStop(0, '#ffffff');
    bg.addColorStop(1, '#f4f7fb');
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.5;
  const minD = Math.min(W, H);
  const tapeW = Math.min(W * 0.78, minD * 1.24);
  const tapeH = Math.max(44, minD * 0.145);
  const tapeX = cx - tapeW * 0.5;
  const tapeY = cy - tapeH * 0.5;
  const tapeR = Math.max(12, tapeH * 0.28);

  // Elevated floating white-glass horizontal compass tape card
  ctx.save();
  ctx.shadowColor = dark ? 'rgba(0,0,0,0.65)' : 'rgba(15, 28, 52, 0.09)';
  ctx.shadowBlur = minD * 0.07;
  ctx.shadowOffsetY = minD * 0.022;
  ctx.fillStyle = dark ? '#131722' : '#ffffff';
  ctx.beginPath();
  ctx.roundRect(tapeX, tapeY, tapeW, tapeH, tapeR);
  ctx.fill();
  ctx.restore();

  // Clip scrolling ticks inside tape bar
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(tapeX, tapeY, tapeW, tapeH, tapeR);
  ctx.clip();

  const pxPerDeg = tapeW / 108;
  const cards = { 0: 'N', 45: 'NE', 90: 'E', 135: 'SE', 180: 'S', 225: 'SW', 270: 'W', 315: 'NW' };
  const startDeg = Math.floor((hdg - 60) / 3) * 3;
  const endDeg = Math.ceil((hdg + 60) / 3) * 3;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  for (let d = startDeg; d <= endDeg; d += 3) {
    const x = cx + (d - hdg) * pxPerDeg;
    const edgeDist = Math.abs(x - cx) / (tapeW * 0.5);
    const fade = FORMA.clamp(1 - Math.pow(edgeDist, 2.2), 0, 1);
    if (fade <= 0.02) continue;

    const norm = ((d % 360) + 360) % 360;
    const isCard = cards[norm] !== undefined;
    const isMajor = norm % 15 === 0;
    const tickH = isCard ? tapeH * 0.34 : isMajor ? tapeH * 0.25 : tapeH * 0.14;

    ctx.strokeStyle = isCard && norm === 0
      ? rgba(accent, fade * 0.95)
      : (dark ? 'rgba(203,213,225,' + (fade * (isMajor ? 0.55 : 0.22)).toFixed(3) + ')' : 'rgba(100,116,139,' + (fade * (isMajor ? 0.65 : 0.3)).toFixed(3) + ')');
    ctx.lineWidth = isCard ? 1.5 : 1;
    ctx.beginPath();
    ctx.moveTo(x, tapeY + 4);
    ctx.lineTo(x, tapeY + 4 + tickH);
    ctx.stroke();

    if (isMajor) {
      const label = cards[norm] || String(norm).padStart(3, '0');
      const fs = isCard ? Math.max(10, Math.round(tapeH * 0.23)) : Math.max(8, Math.round(tapeH * 0.175));
      ctx.font = (isCard ? '700 ' : '500 ') + fs + 'px "SF Mono", Menlo, monospace';
      if (norm === 0) {
        ctx.fillStyle = rgba(accent, fade);
      } else if (isCard) {
        ctx.fillStyle = dark ? 'rgba(241,245,249,' + fade.toFixed(3) + ')' : 'rgba(15,23,42,' + fade.toFixed(3) + ')';
      } else {
        ctx.fillStyle = dark ? 'rgba(148,163,184,' + (fade * 0.72).toFixed(3) + ')' : 'rgba(100,116,139,' + (fade * 0.78).toFixed(3) + ')';
      }
      ctx.fillText(label, x, tapeY + tapeH * 0.68);
    }
  }
  ctx.restore();

  // Subtle glass border on tape bar
  ctx.strokeStyle = dark ? 'rgba(255,255,255,0.1)' : 'rgba(15,23,42,0.08)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(tapeX, tapeY, tapeW, tapeH, tapeR);
  ctx.stroke();

  // Floating white heading readout pill docked above center
  const pillW = Math.max(76, tapeW * 0.21);
  const pillH = Math.max(26, tapeH * 0.56);
  const pillX = cx - pillW * 0.5;
  const pillY = tapeY - pillH - Math.max(8, minD * 0.02);

  ctx.save();
  ctx.shadowColor = dark ? 'rgba(0,0,0,0.55)' : 'rgba(15, 28, 52, 0.09)';
  ctx.shadowBlur = 14;
  ctx.shadowOffsetY = 4;
  ctx.fillStyle = dark ? '#171c28' : '#ffffff';
  ctx.beginPath();
  ctx.roundRect(pillX, pillY, pillW, pillH, pillH * 0.34);
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.08)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(pillX, pillY, pillW, pillH, pillH * 0.34);
  ctx.stroke();

  const degStr = String(Math.round(hdg) % 360).padStart(3, '0') + '°';
  const dirStr = cardinalOf(hdg);
  const degFs = Math.max(12, Math.round(pillH * 0.46));
  const dirFs = Math.max(9, Math.round(pillH * 0.32));
  ctx.textBaseline = 'middle';
  ctx.font = '700 ' + degFs + 'px "SF Mono", Menlo, monospace';
  const wDeg = ctx.measureText(degStr).width;
  ctx.font = '700 ' + dirFs + 'px -apple-system, sans-serif';
  const wDir = ctx.measureText(dirStr).width;
  const totW = wDeg + 5 + wDir;
  const tx0 = cx - totW * 0.5;

  ctx.textAlign = 'left';
  ctx.font = '700 ' + degFs + 'px "SF Mono", Menlo, monospace';
  ctx.fillStyle = dark ? '#f8fafc' : '#0f172a';
  ctx.fillText(degStr, tx0, pillY + pillH * 0.52);

  ctx.font = '700 ' + dirFs + 'px -apple-system, sans-serif';
  ctx.fillStyle = rgba(accent, 1);
  ctx.fillText(dirStr, tx0 + wDeg + 5, pillY + pillH * 0.52);

  // Crisp blue center caret & vertical needle hairline through tape
  ctx.fillStyle = rgba(accent, 1);
  ctx.beginPath();
  ctx.moveTo(cx, tapeY + 7);
  ctx.lineTo(cx - 4.5, tapeY - 1);
  ctx.lineTo(cx + 4.5, tapeY - 1);
  ctx.closePath();
  ctx.fill();

  const needleG = ctx.createLinearGradient(0, tapeY, 0, tapeY + tapeH + 18);
  needleG.addColorStop(0, rgba(accent, 0.95));
  needleG.addColorStop(0.75, rgba(accent, 0.72));
  needleG.addColorStop(1, rgba(accent, 0));
  ctx.strokeStyle = needleG;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(cx, tapeY + 4);
  ctx.lineTo(cx, tapeY + tapeH + 16);
  ctx.stroke();

  ctx.fillStyle = rgba(accent, 1);
  ctx.beginPath();
  ctx.arc(cx, tapeY + tapeH + 12, 2.2, 0, Math.PI * 2);
  ctx.fill();

  // Ultra-minimalist artificial horizon tilt line + aircraft wing reticle beneath bar
  const horY = tapeY + tapeH + Math.max(36, minD * 0.11);
  const horSpan = tapeW * 0.34;
  ctx.save();
  ctx.translate(cx, horY);
  ctx.rotate((roll * Math.PI) / 180);
  const hg = ctx.createLinearGradient(-horSpan, 0, horSpan, 0);
  hg.addColorStop(0, dark ? 'rgba(148,163,184,0)' : 'rgba(100,116,139,0)');
  hg.addColorStop(0.3, dark ? 'rgba(148,163,184,0.38)' : 'rgba(100,116,139,0.42)');
  hg.addColorStop(0.5, dark ? 'rgba(203,213,225,0.55)' : 'rgba(71,85,105,0.52)');
  hg.addColorStop(0.7, dark ? 'rgba(148,163,184,0.38)' : 'rgba(100,116,139,0.42)');
  hg.addColorStop(1, dark ? 'rgba(148,163,184,0)' : 'rgba(100,116,139,0)');
  ctx.strokeStyle = hg;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-horSpan, 0);
  ctx.lineTo(horSpan, 0);
  ctx.stroke();
  ctx.restore();

  // Fixed dark minimalist center wing reticle
  const wing = Math.max(15, minD * 0.042);
  ctx.strokeStyle = dark ? '#e2e8f0' : '#0f172a';
  ctx.lineWidth = 1.8;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - wing, horY);
  ctx.lineTo(cx - wing * 0.35, horY);
  ctx.lineTo(cx - wing * 0.35, horY + 4.5);
  ctx.moveTo(cx + wing, horY);
  ctx.lineTo(cx + wing * 0.35, horY);
  ctx.lineTo(cx + wing * 0.35, horY + 4.5);
  ctx.stroke();

  ctx.fillStyle = rgba(accent, 1);
  ctx.beginPath();
  ctx.arc(cx, horY, 2.0, 0, Math.PI * 2);
  ctx.fill();
});
`,
  },

  // 78. motion-timezone-slider
  {
    slug: 'motion-timezone-slider',
    section: 'motion',
    group: '3d-ambient',
    titleZh: '跨时区昼夜晨昏线滑块',
    titleEn: 'Cross-Timezone Day-Night Scrubber',
    summaryZh: '三层暗黑磨砂玻璃国际城市时间轨与发光蓝白昼夜光带，垂直激光 UTC 滑块同步联动实时当地时间。',
    summaryEn: 'Three stacked dark-glass world city cards with glowing daylight bars scrubbed simultaneously by a cyan UTC laser.',
    tags: ['空间时钟', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'declination', labelZh: '昼长占比', labelEn: 'Day Span', type: 'range', defaultValue: 12, min: 8, max: 16, step: 1, unit: 'h' },
      { key: 'autoDrift', labelZh: '滑动速率', labelEn: 'Drift Speed', type: 'range', defaultValue: 1.0, min: 0.2, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '日光光带', labelEn: 'Daylight Tint', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const utcS = new FORMA.Spring(6.6, { stiffness: 120, damping: 20 });

const tzCities = [
  { name: 'SAN FRANCISCO', offStr: 'UTC-8', tz: -8 },
  { name: 'LONDON', offStr: 'UTC+0', tz: 0 },
  { name: 'TOKYO', offStr: 'UTC+9', tz: 9 },
];

function periodTag(h) {
  if (h >= 8 && h < 17) return { label: 'DAYLIGHT', col: [56, 189, 248] };
  if ((h >= 5.5 && h < 8) || (h >= 17 && h < 19.5)) return { label: 'TWILIGHT', col: [96, 165, 250] };
  return { label: 'NIGHT', col: [120, 140, 175] };
}

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [56, 189, 248]);
  const daySpan = Number(params.declination) || 12;
  const drift = Number(params.autoDrift) || 1.0;

  if (idle.idle) {
    // Smooth sweeping scan back-and-forth across 24h UTC
    const scan = 0.5 + Math.sin(elapsed * 0.95 * drift - 1.1) * 0.42;
    utcS.set(scan * 24);
  } else {
    utcS.set(FORMA.clamp((ptr.x - 0.1) / 0.8, 0.02, 0.98) * 24);
  }
  const utc = utcS.step(dt);

  ctx.fillStyle = dark ? '#040507' : '#eef2f7';
  ctx.fillRect(0, 0, W, H);

  const minD = Math.min(W, H);
  const stackW = Math.min(W * 0.84, minD * 1.24);
  const rowH = Math.min(H * 0.21, minD * 0.19);
  const gap = Math.max(8, rowH * 0.16);
  const totalH = rowH * 3 + gap * 2;
  const startX = (W - stackW) * 0.5;
  const startY = (H - totalH) * 0.5 + minD * 0.03;

  const trackPadX = stackW * 0.036;
  const trackX = startX + trackPadX;
  const trackW = stackW - trackPadX * 2;
  const scrubX = trackX + (utc / 24) * trackW;

  // Render 3 stacked dark frosted-glass city timeline cards
  for (let i = 0; i < tzCities.length; i++) {
    const city = tzCities[i];
    const ry = startY + i * (rowH + gap);
    const localH = ((utc + city.tz) % 24 + 24) % 24;
    const hh = String(Math.floor(localH)).padStart(2, '0');
    const mm = String(Math.floor((localH % 1) * 60)).padStart(2, '0');
    const st = periodTag(localH);

    // Card background
    ctx.fillStyle = dark ? '#0b0f17' : '#ffffff';
    ctx.strokeStyle = dark ? 'rgba(148, 184, 224, 0.14)' : 'rgba(15, 23, 42, 0.09)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(startX, ry, stackW, rowH, Math.max(10, rowH * 0.18));
    ctx.fill();
    ctx.stroke();

    // Top row: City name + UTC offset on left, status pill + bold local time on right
    const headY = ry + rowH * 0.34;
    const nameFs = Math.max(9, Math.round(rowH * 0.165));
    const timeFs = Math.max(12, Math.round(rowH * 0.24));
    ctx.textBaseline = 'middle';

    ctx.textAlign = 'left';
    ctx.font = '700 ' + nameFs + 'px -apple-system, sans-serif';
    ctx.fillStyle = dark ? '#e2e8f0' : '#0f172a';
    ctx.fillText(city.name, trackX, headY);
    const nw = ctx.measureText(city.name).width;

    ctx.font = '500 ' + Math.max(8, nameFs - 1) + 'px "SF Mono", Menlo, monospace';
    ctx.fillStyle = dark ? 'rgba(148,163,184,0.5)' : 'rgba(100,116,139,0.6)';
    ctx.fillText(city.offStr, trackX + nw + 8, headY);

    ctx.textAlign = 'right';
    ctx.font = '700 ' + timeFs + 'px "SF Mono", Menlo, monospace';
    ctx.fillStyle = dark ? '#f8fafc' : '#0f172a';
    const timeStr = hh + ':' + mm;
    ctx.fillText(timeStr, trackX + trackW, headY);
    const tw = ctx.measureText(timeStr).width;

    // Status pill left of local time
    const tagFs = Math.max(7, Math.round(rowH * 0.125));
    ctx.font = '600 ' + tagFs + 'px "SF Mono", Menlo, monospace';
    ctx.fillStyle = rgba(st.col, 0.92);
    ctx.fillText('• ' + st.label, trackX + trackW - tw - 12, headY);

    // Lower 24-hour glowing daylight gradient bar
    const barY = ry + rowH * 0.6;
    const barH = Math.max(10, rowH * 0.22);

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(trackX, barY, trackW, barH, barH * 0.5);
    ctx.fillStyle = dark ? '#060a12' : '#e2e8f0';
    ctx.fill();
    ctx.clip();

    // Daylight peaks when local time = 12:00 => utc = (12 - tz) mod 24
    const noonUtc = ((12 - city.tz) % 24 + 24) % 24;
    const halfSpanPx = (daySpan * 0.52 / 24) * trackW;

    // Draw wrapped daylight glow (so wrap-around past 00/24h renders seamlessly)
    for (let wrap = -1; wrap <= 1; wrap++) {
      const cxDay = trackX + ((noonUtc / 24) + wrap) * trackW;
      const dg = ctx.createLinearGradient(cxDay - halfSpanPx, barY, cxDay + halfSpanPx, barY);
      dg.addColorStop(0, rgba(accent, 0));
      dg.addColorStop(0.22, rgba([37, 99, 235], 0.72));
      dg.addColorStop(0.42, rgba(accent, 0.95));
      dg.addColorStop(0.5, '#e8f8ff');
      dg.addColorStop(0.58, rgba(accent, 0.95));
      dg.addColorStop(0.78, rgba([37, 99, 235], 0.72));
      dg.addColorStop(1, rgba(accent, 0));
      ctx.fillStyle = dg;
      ctx.fillRect(cxDay - halfSpanPx, barY, halfSpanPx * 2, barH);
    }

    // Subtle 6-hour tick dividers
    ctx.fillStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.12)';
    for (let hTick = 6; hTick < 24; hTick += 6) {
      const tx = trackX + (hTick / 24) * trackW;
      ctx.fillRect(tx, barY, 1, barH);
    }
    ctx.restore();

    // Glowing cyan dot where scrubber intersects this city's bar
    const dotY = barY + barH * 0.5;
    const dg = ctx.createRadialGradient(scrubX, dotY, 1, scrubX, dotY, 10);
    dg.addColorStop(0, '#ffffff');
    dg.addColorStop(0.4, rgba(accent, 0.85));
    dg.addColorStop(1, rgba(accent, 0));
    ctx.fillStyle = dg;
    ctx.beginPath();
    ctx.arc(scrubX, dotY, 10, 0, Math.PI * 2);
    ctx.fill();
  }

  // Full-height vertical glowing electric-cyan laser scrubber line
  const lineTop = startY - Math.max(10, minD * 0.03);
  const lineBot = startY + totalH + Math.max(12, minD * 0.035);

  const glowLaser = ctx.createLinearGradient(0, lineTop, 0, lineBot);
  glowLaser.addColorStop(0, rgba(accent, 0.1));
  glowLaser.addColorStop(0.12, rgba(accent, 0.45));
  glowLaser.addColorStop(0.88, rgba(accent, 0.45));
  glowLaser.addColorStop(1, rgba(accent, 0));
  ctx.strokeStyle = glowLaser;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(scrubX, lineTop);
  ctx.lineTo(scrubX, lineBot);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(215, 244, 255, 0.95)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(scrubX, lineTop);
  ctx.lineTo(scrubX, lineBot);
  ctx.stroke();

  // Floating UTC time pill at top of scrubber laser
  const uh = String(Math.floor(utc)).padStart(2, '0');
  const um = String(Math.floor((utc % 1) * 60)).padStart(2, '0');
  const pillText = uh + ':' + um + ' UTC';
  const pillFs = Math.max(8, Math.round(minD * 0.022));
  ctx.font = '700 ' + pillFs + 'px "SF Mono", Menlo, monospace';
  const pw = ctx.measureText(pillText).width + 18;
  const ph = Math.max(18, pillFs * 2.1);
  const px = FORMA.clamp(scrubX - pw * 0.5, startX, startX + stackW - pw);
  const py = lineTop - ph + 2;

  ctx.fillStyle = dark ? '#0b1424' : '#ffffff';
  ctx.strokeStyle = rgba(accent, 0.85);
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(px, py, pw, ph, ph * 0.5);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = dark ? '#e8f6ff' : '#0f172a';
  ctx.fillText(pillText, px + pw * 0.5, py + ph * 0.52);
});
`,
  },

  // 79. motion-dinggao-monolith
  {
    slug: 'motion-dinggao-monolith',
    section: 'motion',
    group: '3d-ambient',
    titleZh: 'Forma 3D 光学晶碑纪念徽章',
    titleEn: 'Forma 3D Optical Monolith Badge',
    summaryZh: '悬浮于深黑镜面基座之上的厚切蓝宝石玻璃 3D 光学晶碑，内置霓虹冰白几何徽标并呈现真实侧棱厚度与底座倒影。',
    summaryEn: 'Thick beveled 3D sapphire glass monolith plaque hovering over a reflective obsidian pedestal with a luminous geometric core emblem.',
    tags: ['3D 动效', '光学材质', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'facets', labelZh: '晶碑厚度', labelEn: 'Slab Depth', type: 'range', defaultValue: 18, min: 8, max: 30, step: 2, unit: 'px' },
      { key: 'dispersion', labelZh: '光学辉光', labelEn: 'Optical Glow', type: 'range', defaultValue: 1.2, min: 0.4, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '晶碑光色', labelEn: 'Prism Accent', type: 'color', defaultValue: '#3b9eff' },
    ],
    html: `
<div class="mono-stage" id="mono-stage">
  <div class="mono-floor-glow"></div>
  <div class="mono-floor-ring"></div>
  <div class="mono-stack" id="mono-stack">
    <div class="mono-slab" id="mono-slab">
      <div class="mono-slice" data-d="-6"></div>
      <div class="mono-slice" data-d="-5"></div>
      <div class="mono-slice" data-d="-4"></div>
      <div class="mono-slice" data-d="-3"></div>
      <div class="mono-slice" data-d="-2"></div>
      <div class="mono-slice" data-d="-1"></div>
      <div class="mono-front">
        <div class="mono-inner-frame"></div>
        <svg class="mono-logo" viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <defs>
            <filter id="monoGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="2.4" result="b1" />
              <feGaussianBlur stdDeviation="6.5" result="b2" />
              <feColorMatrix in="b2" type="matrix" values="0.3 0 0 0 0.22  0 0.65 0 0 0.52  0 0 1 0 0.95  0 0 0 0.65 0" result="b2Blue" />
              <feMerge>
                <feMergeNode in="b2Blue" />
                <feMergeNode in="b1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path d="M32 24 H60 C83 24 94 39 94 60 C94 81 83 96 60 96 H32 Z" stroke="#f0f9ff" stroke-width="5.8" stroke-linejoin="miter" filter="url(#monoGlow)" />
          <rect x="54" y="55" width="10" height="10" rx="1.2" fill="#ffffff" filter="url(#monoGlow)" />
        </svg>
        <div class="mono-spec" id="mono-spec"></div>
      </div>
    </div>
    <div class="mono-reflect" id="mono-reflect"></div>
  </div>
</div>
`,
    css: `
.mono-stage {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at 50% 44%, #091325 0%, #04060b 55%, #020306 100%);
  perspective: 960px;
  overflow: hidden;
  cursor: pointer;
}
[data-theme="light"] .mono-stage {
  background: radial-gradient(circle at 50% 44%, #e9f1fc 0%, #dce6f5 60%, #d1ddef 100%);
}
.mono-floor-glow {
  position: absolute;
  left: 50%;
  top: 78%;
  width: clamp(210px, 46vmin, 340px);
  height: clamp(54px, 12vmin, 88px);
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: radial-gradient(ellipse at center, color-mix(in srgb, var(--mono-accent, #3b9eff) 34%, transparent) 0%, transparent 72%);
  pointer-events: none;
}
.mono-floor-ring {
  position: absolute;
  left: 50%;
  top: 78%;
  width: clamp(190px, 42vmin, 304px);
  height: clamp(38px, 8.2vmin, 62px);
  transform: translate(-50%, -50%);
  border-radius: 50%;
  border: 1px solid color-mix(in srgb, var(--mono-accent, #3b9eff) 28%, transparent);
  box-shadow: 0 0 22px color-mix(in srgb, var(--mono-accent, #3b9eff) 18%, transparent);
  pointer-events: none;
}
.mono-stack {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  transform-style: preserve-3d;
  margin-top: clamp(16px, 4.2vmin, 30px);
}
.mono-slab {
  position: relative;
  width: clamp(154px, 35vmin, 240px);
  height: clamp(196px, 44.5vmin, 304px);
  transform-style: preserve-3d;
  will-change: transform;
}
.mono-slice {
  position: absolute;
  inset: 0;
  border-radius: clamp(6px, 1.4vmin, 10px);
  background: linear-gradient(155deg, color-mix(in srgb, var(--mono-accent, #3b9eff) 46%, #183a6b), rgba(14, 34, 66, 0.78));
  border: 1px solid color-mix(in srgb, var(--mono-accent, #3b9eff) 54%, rgba(210, 238, 255, 0.56));
  pointer-events: none;
}
.mono-front {
  position: absolute;
  inset: 0;
  border-radius: clamp(6px, 1.4vmin, 10px);
  background:
    radial-gradient(circle at 50% 48%, color-mix(in srgb, var(--mono-accent, #3b9eff) 36%, transparent) 0%, transparent 64%),
    linear-gradient(155deg, rgba(165, 212, 255, 0.28) 0%, rgba(22, 56, 108, 0.64) 48%, rgba(9, 22, 46, 0.88) 100%);
  border: 1.5px solid rgba(196, 230, 255, 0.58);
  box-shadow:
    inset 0 1px 2px rgba(255, 255, 255, 0.62),
    inset 0 -10px 24px color-mix(in srgb, var(--mono-accent, #3b9eff) 30%, transparent),
    0 20px 54px rgba(0, 0, 0, 0.62),
    0 0 38px color-mix(in srgb, var(--mono-accent, #3b9eff) 30%, transparent);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  transform: translateZ(1px);
}
.mono-inner-frame {
  position: absolute;
  inset: clamp(7px, 1.6vmin, 11px);
  border-radius: clamp(4px, 1vmin, 7px);
  border: 1px solid rgba(188, 226, 255, 0.28);
  pointer-events: none;
}
.mono-logo {
  width: 64%;
  height: 64%;
  position: relative;
  z-index: 2;
}
.mono-spec {
  position: absolute;
  inset: 0;
  pointer-events: none;
  mix-blend-mode: screen;
}
.mono-reflect {
  width: clamp(154px, 35vmin, 240px);
  height: clamp(54px, 12vmin, 84px);
  margin-top: clamp(10px, 2vmin, 15px);
  border-radius: clamp(6px, 1.4vmin, 10px);
  background: linear-gradient(180deg, color-mix(in srgb, var(--mono-accent, #3b9eff) 36%, rgba(160, 215, 255, 0.24)) 0%, rgba(18, 46, 92, 0.14) 55%, transparent 100%);
  border-top: 1.2px solid rgba(196, 232, 255, 0.42);
  mask-image: linear-gradient(180deg, rgba(0,0,0,0.78) 0%, transparent 100%);
  -webkit-mask-image: linear-gradient(180deg, rgba(0,0,0,0.78) 0%, transparent 100%);
  filter: blur(0.9px);
  pointer-events: none;
  will-change: transform;
}
`,
    js: `
const slab = document.getElementById('mono-slab');
const spec = document.getElementById('mono-spec');
const reflect = document.getElementById('mono-reflect');
const slices = Array.from(slab.querySelectorAll('.mono-slice'));

const idle = FORMA.createIdleController(stage, 2200);
const rxS = new FORMA.Spring(4, { stiffness: 120, damping: 18 });
const ryS = new FORMA.Spring(-20, { stiffness: 120, damping: 18 });
let tx = 0.5, ty = 0.5, pulse = 0;
let params = Object.assign({}, FORMA.params);

function applyMonoParams() {
  stage.style.setProperty('--mono-accent', params.accent || '#3b9eff');
  const depth = Number(params.facets) || 18;
  slices.forEach((el) => {
    const idx = Number(el.dataset.d);
    const z = (idx / 6) * depth;
    el.style.transform = 'translateZ(' + z.toFixed(1) + 'px)';
  });
}
applyMonoParams();
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); applyMonoParams(); });

stage.addEventListener('pointermove', (e) => {
  const r = stage.getBoundingClientRect();
  tx = FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 1);
  ty = FORMA.clamp((e.clientY - r.top) / Math.max(1, r.height), 0, 1);
});
stage.addEventListener('pointerdown', () => { pulse = 1; });

FORMA.createLoop(({ dt, elapsed }) => {
  const glow = Number(params.dispersion) || 1.2;
  pulse = Math.max(0, pulse - dt * 1.8);

  if (idle.idle) {
    ryS.set(Math.sin(elapsed * 0.92 - 1.1) * 24);
    rxS.set(4 + Math.cos(elapsed * 0.72) * 5);
  } else {
    ryS.set((tx - 0.5) * 56);
    rxS.set((0.5 - ty) * 26);
  }
  const rx = rxS.step(dt);
  const ry = ryS.step(dt);
  const bob = Math.sin(elapsed * 1.7) * 4;

  slab.style.transform = 'translateY(' + bob.toFixed(1) + 'px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
  reflect.style.transform = 'rotateY(' + ry.toFixed(2) + 'deg) scaleY(0.85)';

  const sx = 50 - ry * 1.65;
  const sy = 36 + rx * 1.6;
  const alpha = Math.min(0.65, (0.28 + pulse * 0.25) * glow);
  spec.style.background =
    'linear-gradient(' + (125 + ry * 0.8).toFixed(1) + 'deg, transparent 22%, rgba(210, 240, 255, ' + alpha.toFixed(3) + ') ' + sx.toFixed(1) + '%, transparent 78%),' +
    'radial-gradient(circle at ' + sx.toFixed(1) + '% ' + sy.toFixed(1) + '%, rgba(255,255,255,' + (alpha * 0.75).toFixed(3) + '), transparent 52%)';
});
`,
  },
];
