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
    summaryZh: '嵌套的发光 3D 光学环以 AI 声学节律平滑振荡，支持悬停倾角与点击谐振脉冲。',
    summaryEn: 'Nested glowing 3D rings oscillating smoothly in AI voice cadence with pointer tilt and click pulse.',
    tags: ['3D 动效', '暗黑质感', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'rings', labelZh: '光学环数', labelEn: 'Ring Count', type: 'range', defaultValue: 6, min: 3, max: 9, step: 1 },
      { key: 'resonance', labelZh: '声学谐振', labelEn: 'Resonance', type: 'range', defaultValue: 1.0, min: 0.2, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '光学主色', labelEn: 'Accent', type: 'color', defaultValue: '#38bdf8' },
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
  const sec = dark ? [168, 85, 247] : [2, 132, 199];
  const ringCount = Math.round(Number(params.rings) || 6);
  const res = Number(params.resonance) || 1.0;

  if (idle.idle) {
    sx.set(0.5 + Math.sin(elapsed * 0.7) * 0.26);
    sy.set(0.5 + Math.cos(elapsed * 0.53) * 0.22);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const nx = sx.step(dt) - 0.5;
  const ny = sy.step(dt) - 0.5;
  ptr.pulse = Math.max(0, ptr.pulse - dt * 1.8);

  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = dark ? '#050507' : '#f5f5f7';
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.5;
  const baseR = Math.min(W, H) * 0.34;

  // Ambient core glow
  const voiceAmp = (0.55 + 0.45 * Math.sin(elapsed * 3.1) * Math.cos(elapsed * 1.7)) * res + ptr.pulse * 0.65;
  const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, baseR * 1.35);
  glow.addColorStop(0, rgba(accent, dark ? 0.32 + voiceAmp * 0.14 : 0.22));
  glow.addColorStop(0.5, rgba(sec, dark ? 0.12 : 0.08));
  glow.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, cy, baseR * 1.35, 0, Math.PI * 2);
  ctx.fill();

  const segs = 96;
  const fov = 420;
  ctx.save();
  if (dark) ctx.globalCompositeOperation = 'lighter';

  for (let r = 0; r < ringCount; r++) {
    const f = (r + 1) / ringCount;
    const rad = baseR * (0.38 + f * 0.72) * (1 + ptr.pulse * 0.08 * f);
    const rx = elapsed * (0.45 + r * 0.13) + ny * 1.9 + r * 0.62;
    const ry = elapsed * (0.34 - r * 0.09) + nx * 2.2 + r * 0.41;
    const rz = elapsed * 0.2 * (r % 2 === 0 ? 1 : -1);

    const cxR = Math.cos(rx), sxR = Math.sin(rx);
    const cyR = Math.cos(ry), syR = Math.sin(ry);
    const czR = Math.cos(rz), szR = Math.sin(rz);

    const blend = [
      Math.round(FORMA.lerp(accent[0], sec[0], f * 0.65)),
      Math.round(FORMA.lerp(accent[1], sec[1], f * 0.65)),
      Math.round(FORMA.lerp(accent[2], sec[2], f * 0.65)),
    ];

    ctx.beginPath();
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const harmonic = 1 + 0.065 * voiceAmp * Math.sin(a * (3 + (r % 3)) + elapsed * (3.2 + r * 0.4));
      let x = Math.cos(a) * rad * harmonic;
      let y = Math.sin(a) * rad * harmonic;
      let z = Math.sin(a * 2 + elapsed * 2.1 + r) * 8 * voiceAmp;

      // Rotate Z -> X -> Y
      let x1 = x * czR - y * szR;
      let y1 = x * szR + y * czR;
      let y2 = y1 * cxR - z * sxR;
      let z2 = y1 * sxR + z * cxR;
      let x3 = x1 * cyR + z2 * syR;
      let z3 = -x1 * syR + z2 * cyR;

      const scale = fov / (fov + z3 + 120);
      const px = cx + x3 * scale;
      const py = cy + y2 * scale;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = rgba(blend, dark ? 0.42 + (1 - f) * 0.42 : 0.48 + (1 - f) * 0.35);
    ctx.lineWidth = 1.15 + (1 - f) * 1.4;
    ctx.stroke();
  }

  // Luminous central voice nucleus
  const coreR = 11 + voiceAmp * 7;
  const cg = ctx.createRadialGradient(cx, cy, 1, cx, cy, coreR * 2.2);
  cg.addColorStop(0, dark ? 'rgba(255,255,255,0.95)' : rgba(accent, 0.95));
  cg.addColorStop(0.35, rgba(accent, 0.72));
  cg.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = cg;
  ctx.beginPath();
  ctx.arc(cx, cy, coreR * 2.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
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
    summaryZh: '透视 3D 微点矩阵平面沿双轴谐波自然起伏，深度衰减并响应指针涟漪。',
    summaryEn: 'Perspective 3D dot-matrix surface undulating with dual-axis harmonic waves and cursor ripples.',
    tags: ['3D 动效', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'density', labelZh: '点阵密度', labelEn: 'Grid Density', type: 'range', defaultValue: 24, min: 14, max: 32, step: 2 },
      { key: 'amplitude', labelZh: '波峰振幅', labelEn: 'Amplitude', type: 'range', defaultValue: 24, min: 8, max: 42, step: 2 },
      { key: 'accent', labelZh: '波峰光色', labelEn: 'Accent', type: 'color', defaultValue: '#38bdf8' },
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
  const cols = Math.round(Number(params.density) || 24);
  const rows = Math.max(10, Math.round(cols * 0.72));
  const amp = Number(params.amplitude) || 24;

  if (idle.idle) {
    sx.set(0.5 + Math.sin(elapsed * 0.55) * 0.3);
    sy.set(0.5 + Math.cos(elapsed * 0.42) * 0.2);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt);
  const my = sy.step(dt);
  ptr.pulse = Math.max(0, ptr.pulse - dt * 1.4);

  ctx.fillStyle = dark ? '#050507' : '#f5f5f7';
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.54;
  const fov = 390;
  const spanX = Math.min(W * 0.96, 520);
  const spanZ = 340;
  const pitch = 0.52 + (my - 0.5) * 0.28;
  const yaw = (mx - 0.5) * 0.45;
  const cP = Math.cos(pitch), sP = Math.sin(pitch);
  const cY = Math.cos(yaw), sY = Math.sin(yaw);

  const focusX = (mx - 0.5) * spanX * 0.7;
  const focusZ = (my - 0.5) * spanZ * 0.7;

  for (let iz = 0; iz < rows; iz++) {
    const fz = iz / (rows - 1) - 0.5;
    const z0 = fz * spanZ;
    for (let ix = 0; ix < cols; ix++) {
      const fx = ix / (cols - 1) - 0.5;
      const x0 = fx * spanX;

      const dist = Math.hypot(x0 - focusX, z0 - focusZ);
      const ripple = Math.sin(dist * 0.045 - elapsed * 4.2) * Math.exp(-dist * 0.0085) * (14 + ptr.pulse * 22);
      const wave =
        Math.sin(fx * 6.5 + elapsed * 1.65) * Math.cos(fz * 5.2 - elapsed * 1.2) * amp +
        Math.sin((fx + fz) * 5.0 - elapsed * 2.1) * amp * 0.35 +
        ripple;

      const y0 = wave + 26;
      const x1 = x0 * cY + z0 * sY;
      const z1 = -x0 * sY + z0 * cY;
      const y2 = y0 * cP - z1 * sP;
      const z2 = y0 * sP + z1 * cP;

      const depth = z2 + 270;
      if (depth < 40) continue;
      const sc = fov / depth;
      const px = cx + x1 * sc;
      const py = cy + y2 * sc;

      const hNorm = FORMA.clamp((amp - wave) / (amp * 2.2), 0, 1);
      const zFade = FORMA.clamp(1 - (depth - 120) / 360, 0.12, 1);
      const r = Math.max(0.8, (1.1 + hNorm * 1.9) * sc * 0.95);

      const alpha = zFade * (0.28 + hNorm * 0.72);
      if (dark) {
        const cr = Math.round(FORMA.lerp(accent[0], 235, hNorm * 0.55));
        const cg = Math.round(FORMA.lerp(accent[1], 246, hNorm * 0.55));
        const cb = Math.round(FORMA.lerp(accent[2], 255, hNorm * 0.55));
        ctx.fillStyle = 'rgba(' + cr + ',' + cg + ',' + cb + ',' + alpha.toFixed(3) + ')';
      } else {
        const cr = Math.round(FORMA.lerp(30, accent[0], hNorm));
        const cg = Math.round(FORMA.lerp(36, accent[1], hNorm));
        const cb = Math.round(FORMA.lerp(48, accent[2], hNorm));
        ctx.fillStyle = 'rgba(' + cr + ',' + cg + ',' + cb + ',' + (alpha * 0.88).toFixed(3) + ')';
      }
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    }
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
    summaryZh: '精密微指针矩阵随指针向量流体旋转对准，点击触发极性翻转阻尼回弹。',
    summaryEn: 'Array of precision compass needles rotating fluidly to track the pointer vector with click polarity flip.',
    tags: ['微交互', '背景材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'columns', labelZh: '阵列列数', labelEn: 'Columns', type: 'range', defaultValue: 14, min: 8, max: 18, step: 1 },
      { key: 'strength', labelZh: '磁感响应', labelEn: 'Response', type: 'range', defaultValue: 1.2, min: 0.4, max: 2.2, step: 0.1 },
      { key: 'accent', labelZh: '磁北针尖', labelEn: 'North Tip', type: 'color', defaultValue: '#ff3b30' },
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
  const accent = hexRgb(params.accent, [255, 59, 48]);
  const cols = Math.round(Number(params.columns) || 14);
  const rows = Math.max(5, Math.round(cols * (H / W)));
  const str = Number(params.strength) || 1.2;

  if (idle.idle) {
    sx.set(0.5 + Math.cos(elapsed * 0.9) * 0.34);
    sy.set(0.5 + Math.sin(elapsed * 1.35) * 0.28);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const tx = sx.step(dt) * W;
  const ty = sy.step(dt) * H;

  ctx.fillStyle = dark ? '#08090c' : '#f5f5f7';
  ctx.fillRect(0, 0, W, H);

  const padX = W * 0.08;
  const padY = H * 0.11;
  const stepX = (W - padX * 2) / Math.max(1, cols - 1);
  const stepY = (H - padY * 2) / Math.max(1, rows - 1);
  const needleLen = Math.min(stepX, stepY) * 0.42;

  const total = cols * rows;
  if (angles.length !== total) {
    angles = new Array(total).fill(0);
  }

  let idx = 0;
  for (let r = 0; r < rows; r++) {
    const y = padY + r * stepY;
    for (let c = 0; c < cols; c++) {
      const x = padX + c * stepX;
      const dx = tx - x;
      const dy = ty - y;
      const dist = Math.hypot(dx, dy);
      const target = Math.atan2(dy, dx) + (polarity < 0 ? Math.PI : 0);

      let diff = target - angles[idx];
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      const rate = FORMA.clamp(dt * (5.5 + 8 * Math.exp(-dist / 160)) * str, 0.02, 0.45);
      angles[idx] += diff * rate;
      const a = angles[idx];
      const prox = Math.exp(-dist / 150);

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(a);

      // South tail
      ctx.beginPath();
      ctx.moveTo(-needleLen * 0.78, 0);
      ctx.lineTo(0, 0);
      ctx.strokeStyle = dark
        ? 'rgba(255,255,255,' + (0.22 + prox * 0.35).toFixed(3) + ')'
        : 'rgba(17,17,17,' + (0.22 + prox * 0.35).toFixed(3) + ')';
      ctx.lineWidth = 1.4;
      ctx.lineCap = 'round';
      ctx.stroke();

      // North tip
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(needleLen, 0);
      ctx.strokeStyle = rgba(accent, 0.45 + prox * 0.55);
      ctx.lineWidth = 1.7 + prox * 0.7;
      ctx.stroke();

      // Center jewel pin
      ctx.fillStyle = dark ? 'rgba(255,255,255,0.65)' : 'rgba(17,17,17,0.65)';
      ctx.beginPath();
      ctx.arc(0, 0, 1.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      idx++;
    }
  }

  // Subtle magnetic pole ring
  const rg = ctx.createRadialGradient(tx, ty, 2, tx, ty, 52);
  rg.addColorStop(0, rgba(accent, dark ? 0.2 : 0.14));
  rg.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.arc(tx, ty, 52, 0, Math.PI * 2);
  ctx.fill();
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
    summaryZh: '旋转半透明 3D 嵌套超立方体，具备深度排序镜面棱边与光学顶点高光。',
    summaryEn: 'Rotating translucent 3D hypercube prism with depth-sorted specular glass faces and glowing edges.',
    tags: ['3D 动效', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'size', labelZh: '几何尺度', labelEn: 'Scale', type: 'range', defaultValue: 86, min: 55, max: 118, step: 2 },
      { key: 'twist', labelZh: '四维扭转', labelEn: '4D Twist', type: 'range', defaultValue: 1.0, min: 0.2, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '棱边光色', labelEn: 'Edge Tint', type: 'color', defaultValue: '#60a5fa' },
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
  const accent = hexRgb(params.accent, [96, 165, 250]);
  const sz = (Number(params.size) || 86) * Math.min(W, H) / 338;
  const twist = Number(params.twist) || 1.0;

  if (idle.idle) {
    sx.set(0.5 + Math.sin(elapsed * 0.6) * 0.25);
    sy.set(0.5 + Math.cos(elapsed * 0.48) * 0.2);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt) - 0.5;
  const my = sy.step(dt) - 0.5;
  ptr.pulse = Math.max(0, ptr.pulse - dt * 2.0);

  ctx.fillStyle = dark ? '#050507' : '#f5f5f7';
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.5;
  const fov = 440;

  const rx = elapsed * 0.55 * twist + my * 2.4;
  const ry = elapsed * 0.72 * twist + mx * 2.8;
  const rz = elapsed * 0.25;

  function projectCube(scale, phase) {
    const cX = Math.cos(rx + phase), sX = Math.sin(rx + phase);
    const cY = Math.cos(ry + phase * 0.7), sY = Math.sin(ry + phase * 0.7);
    const cZ = Math.cos(rz), sZ = Math.sin(rz);
    return baseVerts.map(([vx, vy, vz]) => {
      let x = vx * scale, y = vy * scale, z = vz * scale;
      let x1 = x * cZ - y * sZ, y1 = x * sZ + y * cZ;
      let y2 = y1 * cX - z * sX, z2 = y1 * sX + z * cX;
      let x3 = x1 * cY + z2 * sY, z3 = -x1 * sY + z2 * cY;
      const p = fov / (fov + z3 + 180);
      return { x: cx + x3 * p, y: cy + y2 * p, z: z3, p };
    });
  }

  const innerScale = sz * (0.48 + 0.08 * Math.sin(elapsed * 2.1) + ptr.pulse * 0.14);
  const outer = projectCube(sz, 0);
  const inner = projectCube(innerScale, 0.35 * twist);

  // Soft studio glow behind cube
  const bg = ctx.createRadialGradient(cx, cy, 8, cx, cy, sz * 1.9);
  bg.addColorStop(0, rgba(accent, dark ? 0.24 : 0.14));
  bg.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.arc(cx, cy, sz * 1.9, 0, Math.PI * 2);
  ctx.fill();

  // Sort translucent outer faces back-to-front
  const sortedFaces = cubeFaces
    .map((f) => ({
      pts: f.map((i) => outer[i]),
      z: (outer[f[0]].z + outer[f[1]].z + outer[f[2]].z + outer[f[3]].z) * 0.25,
    }))
    .sort((a, b) => b.z - a.z);

  for (const face of sortedFaces) {
    const front = FORMA.clamp((-face.z + sz) / (sz * 2), 0, 1);
    ctx.beginPath();
    ctx.moveTo(face.pts[0].x, face.pts[0].y);
    for (let i = 1; i < 4; i++) ctx.lineTo(face.pts[i].x, face.pts[i].y);
    ctx.closePath();
    const fg = ctx.createLinearGradient(face.pts[0].x, face.pts[0].y, face.pts[2].x, face.pts[2].y);
    fg.addColorStop(0, dark ? rgba([255, 255, 255], 0.03 + front * 0.08) : rgba([255, 255, 255], 0.25 + front * 0.28));
    fg.addColorStop(1, rgba(accent, dark ? 0.04 + front * 0.1 : 0.06 + front * 0.12));
    ctx.fillStyle = fg;
    ctx.fill();
  }

  // Connecting hypercube struts
  ctx.lineWidth = 1;
  for (let i = 0; i < 8; i++) {
    const a = outer[i], b = inner[i];
    const zf = FORMA.clamp(1 - (a.z + sz) / (sz * 2.6), 0.2, 0.9);
    ctx.strokeStyle = rgba(accent, dark ? zf * 0.48 : zf * 0.42);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }

  // Inner prism edges
  for (const [i, j] of cubeEdges) {
    const a = inner[i], b = inner[j];
    ctx.strokeStyle = dark ? 'rgba(255,255,255,0.72)' : rgba(accent, 0.85);
    ctx.lineWidth = 1.35;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }

  // Outer specular wireframe edges
  for (const [i, j] of cubeEdges) {
    const a = outer[i], b = outer[j];
    const zMid = (a.z + b.z) * 0.5;
    const front = FORMA.clamp((-zMid + sz) / (sz * 2), 0.15, 1);
    ctx.strokeStyle = dark
      ? 'rgba(' + Math.round(FORMA.lerp(accent[0], 255, front * 0.7)) + ',' + Math.round(FORMA.lerp(accent[1], 255, front * 0.7)) + ',' + Math.round(FORMA.lerp(accent[2], 255, front * 0.7)) + ',' + (0.28 + front * 0.68).toFixed(3) + ')'
      : rgba(accent, 0.28 + front * 0.65);
    ctx.lineWidth = 1.0 + front * 1.5;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }

  // Vertex specular nodes
  for (const v of outer) {
    const front = FORMA.clamp((-v.z + sz) / (sz * 2), 0.2, 1);
    ctx.fillStyle = dark ? 'rgba(255,255,255,' + (0.4 + front * 0.6).toFixed(3) + ')' : rgba(accent, 0.5 + front * 0.5);
    ctx.beginPath();
    ctx.arc(v.x, v.y, 1.8 + front * 1.8, 0, Math.PI * 2);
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
    summaryZh: '层叠轻盈的半透明丝带光幕在编辑风画布上优雅游移，响应指针轻抚起伏。',
    summaryEn: 'Layered gossamer light ribbons drifting smoothly across an editorial canvas with pointer lift.',
    tags: ['背景材质', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'ribbons', labelZh: '丝带层数', labelEn: 'Ribbons', type: 'range', defaultValue: 5, min: 3, max: 8, step: 1 },
      { key: 'flow', labelZh: '流动速率', labelEn: 'Flow Speed', type: 'range', defaultValue: 1.0, min: 0.3, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '丝绸主色', labelEn: 'Silk Tint', type: 'color', defaultValue: '#0284c7' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [2, 132, 199]);
  const count = Math.round(Number(params.ribbons) || 5);
  const flow = Number(params.flow) || 1.0;

  if (idle.idle) {
    sx.set(0.5 + Math.sin(elapsed * 0.45) * 0.3);
    sy.set(0.5 + Math.cos(elapsed * 0.62) * 0.18);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt);
  const my = sy.step(dt);

  const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
  if (dark) {
    bgGrad.addColorStop(0, '#05060a');
    bgGrad.addColorStop(1, '#0d1018');
  } else {
    bgGrad.addColorStop(0, '#fafafa');
    bgGrad.addColorStop(1, '#eef1f6');
  }
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  const steps = 72;
  const t = elapsed * flow;
  const palette = [
    accent,
    [99, 102, 241],
    [14, 165, 233],
    [168, 85, 247],
    [56, 189, 248],
  ];

  for (let r = 0; r < count; r++) {
    const f = r / Math.max(1, count - 1);
    const col = palette[r % palette.length];
    const baseY = H * (0.34 + f * 0.34);
    const thickness = H * (0.12 + 0.05 * Math.sin(r * 1.4));
    const topPts = [];
    const botPts = [];

    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const x = u * W;
      const pDist = Math.abs(u - mx);
      const lift = Math.exp(-pDist * pDist * 14) * (my - 0.5) * 85;
      const w1 = Math.sin(u * 4.6 + t * (0.8 + r * 0.14) + r * 1.1) * (24 + r * 4);
      const w2 = Math.cos(u * 8.2 - t * 0.55 + r * 0.7) * 10;
      const twist = Math.sin(u * 3.2 + t * 0.7 + r * 1.6) * thickness * 0.45;
      const yc = baseY + w1 + w2 + lift;
      topPts.push([x, yc - thickness * 0.55 - twist]);
      botPts.push([x, yc + thickness * 0.55 - twist * 0.4]);
    }

    ctx.beginPath();
    ctx.moveTo(topPts[0][0], topPts[0][1]);
    for (let i = 1; i <= steps; i++) ctx.lineTo(topPts[i][0], topPts[i][1]);
    for (let i = steps; i >= 0; i--) ctx.lineTo(botPts[i][0], botPts[i][1]);
    ctx.closePath();

    const g = ctx.createLinearGradient(0, baseY - thickness, W, baseY + thickness);
    g.addColorStop(0, rgba(col, dark ? 0.04 : 0.05));
    g.addColorStop(0.35, rgba(col, dark ? 0.24 : 0.18));
    g.addColorStop(0.65, rgba([255, 255, 255], dark ? 0.12 : 0.52));
    g.addColorStop(1, rgba(col, dark ? 0.05 : 0.06));
    ctx.fillStyle = g;
    ctx.fill();

    // Crisp silk top edge specular hairline
    ctx.beginPath();
    ctx.moveTo(topPts[0][0], topPts[0][1]);
    for (let i = 1; i <= steps; i++) ctx.lineTo(topPts[i][0], topPts[i][1]);
    ctx.strokeStyle = dark ? rgba(col, 0.45) : rgba(col, 0.36);
    ctx.lineWidth = 1.15;
    ctx.stroke();
  }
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
    summaryZh: '双发光引力星体绕轨运行，实时弯曲精密时空坐标网格，指针可化身第三引力源。',
    summaryEn: 'Twin luminous orbs orbiting and warping a crisp spacetime coordinate grid with interactive cursor mass.',
    tags: ['3D 动效', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'mass', labelZh: '引力曲率', labelEn: 'Gravity Well', type: 'range', defaultValue: 1.2, min: 0.4, max: 2.2, step: 0.1 },
      { key: 'orbitRadius', labelZh: '轨道半径', labelEn: 'Orbit Radius', type: 'range', defaultValue: 76, min: 40, max: 112, step: 4 },
      { key: 'accent', labelZh: '主星光色', labelEn: 'Primary Star', type: 'color', defaultValue: '#38bdf8' },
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
  const twin = [251, 146, 60];
  const mass = Number(params.mass) || 1.2;
  const oRad = (Number(params.orbitRadius) || 76) * Math.min(W, H) / 338;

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

  ctx.fillStyle = dark ? '#050507' : '#f5f5f7';
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.5;
  const ang = elapsed * 1.15;
  const s1 = { x: cx + Math.cos(ang) * oRad, y: cy + Math.sin(ang) * oRad * 0.58, m: 2400 * mass, col: accent };
  const s2 = { x: cx - Math.cos(ang) * oRad, y: cy - Math.sin(ang) * oRad * 0.58, m: 2000 * mass, col: twin };
  const wells = pointerActive ? [s1, s2, { x: mx, y: my, m: 1900 * mass, col: accent }] : [s1, s2];

  function warp(x, y) {
    let ox = x, oy = y;
    for (let i = 0; i < wells.length; i++) {
      const w = wells[i];
      const dx = w.x - ox;
      const dy = w.y - oy;
      const d2 = dx * dx + dy * dy + 900;
      const pull = Math.min(0.68, w.m / d2);
      ox += dx * pull;
      oy += dy * pull;
    }
    return [ox, oy];
  }

  const cols = 22, rows = 14;
  const gx = W / (cols - 1);
  const gy = H / (rows - 1);

  ctx.lineWidth = 1;
  ctx.strokeStyle = dark ? 'rgba(148, 184, 224, 0.22)' : 'rgba(17, 24, 39, 0.14)';

  for (let r = 0; r < rows; r++) {
    ctx.beginPath();
    for (let c = 0; c <= cols * 2; c++) {
      const u = c / (cols * 2);
      const [wx, wy] = warp(u * W, r * gy);
      if (c === 0) ctx.moveTo(wx, wy);
      else ctx.lineTo(wx, wy);
    }
    ctx.stroke();
  }
  for (let c = 0; c < cols; c++) {
    ctx.beginPath();
    for (let r = 0; r <= rows * 2; r++) {
      const v = r / (rows * 2);
      const [wx, wy] = warp(c * gx, v * H);
      if (r === 0) ctx.moveTo(wx, wy);
      else ctx.lineTo(wx, wy);
    }
    ctx.stroke();
  }

  // Orbit trace ellipse
  ctx.save();
  ctx.strokeStyle = dark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)';
  ctx.setLineDash([4, 5]);
  ctx.beginPath();
  ctx.ellipse(cx, cy, oRad, oRad * 0.58, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Draw glowing orbs
  [s1, s2].forEach((s, idx) => {
    const r = idx === 0 ? 15 : 12;
    const halo = ctx.createRadialGradient(s.x, s.y, 2, s.x, s.y, r * 4.5);
    halo.addColorStop(0, dark ? 'rgba(255,255,255,0.95)' : rgba(s.col, 0.95));
    halo.addColorStop(0.28, rgba(s.col, dark ? 0.65 : 0.48));
    halo.addColorStop(1, rgba(s.col, 0));
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(s.x, s.y, r * 4.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(s.x, s.y, r * 0.52, 0, Math.PI * 2);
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
    summaryZh: '建筑感斜切几何折纸方阵在 3D 透视下如波浪折叠，明暗面随角度实时光影变化。',
    summaryEn: 'Faceted architectural geometric tiles folding smoothly in 3D perspective with directional lighting.',
    tags: ['3D 动效'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'foldAngle', labelZh: '折叠幅度', labelEn: 'Fold Depth', type: 'range', defaultValue: 1.0, min: 0.3, max: 1.6, step: 0.1 },
      { key: 'waveSpeed', labelZh: '波浪速率', labelEn: 'Wave Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1 },
      { key: 'accent', labelZh: '背面彩釉', labelEn: 'Reverse Tint', type: 'color', defaultValue: '#0284c7' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
let rippleT = -10;
let rippleX = 0.5, rippleY = 0.5;
stage.addEventListener('pointerdown', () => {
  rippleT = 0;
  rippleX = ptr.x;
  rippleY = ptr.y;
});

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [2, 132, 199]);
  const foldAmp = Number(params.foldAngle) || 1.0;
  const speed = Number(params.waveSpeed) || 1.0;
  rippleT += dt;

  if (idle.idle) {
    sx.set(0.5 + Math.cos(elapsed * 0.7) * 0.35);
    sy.set(0.5 + Math.sin(elapsed * 0.5) * 0.28);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt);
  const my = sy.step(dt);

  ctx.fillStyle = dark ? '#08090c' : '#f2f3f6';
  ctx.fillRect(0, 0, W, H);

  const cols = 7, rows = 4;
  const marginX = W * 0.1;
  const marginY = H * 0.13;
  const gap = 8;
  const cellW = (W - marginX * 2 - gap * (cols - 1)) / cols;
  const cellH = (H - marginY * 2 - gap * (rows - 1)) / rows;
  const s = Math.min(cellW, cellH);
  const startX = (W - (cols * s + (cols - 1) * gap)) * 0.5;
  const startY = (H - (rows * s + (rows - 1) * gap)) * 0.5;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = startX + c * (s + gap);
      const y = startY + r * (s + gap);
      const cx = x + s * 0.5;
      const cy = y + s * 0.5;
      const nx = cx / W, ny = cy / H;

      const dPtr = Math.hypot(nx - mx, ny - my);
      const ptrLift = Math.exp(-dPtr * dPtr * 10) * 1.35;
      const dRip = Math.hypot(nx - rippleX, ny - rippleY);
      const rip = rippleT < 2.2 ? Math.exp(-Math.pow((dRip - rippleT * 0.75) * 6, 2)) * 1.4 : 0;

      const wave = 0.5 + 0.5 * Math.sin(c * 0.55 + r * 0.45 - elapsed * 1.85 * speed);
      const angle = FORMA.clamp((wave * 0.85 + ptrLift + rip) * foldAmp * 1.35, 0, Math.PI * 0.96);

      // Fixed lower-right triangle base
      ctx.save();
      ctx.fillStyle = dark ? '#16181f' : '#e6e8ee';
      ctx.beginPath();
      ctx.moveTo(x + s, y);
      ctx.lineTo(x + s, y + s);
      ctx.lineTo(x, y + s);
      ctx.closePath();
      ctx.fill();

      // Shadow under folded flap
      const shadowAlpha = Math.sin(angle) * (dark ? 0.48 : 0.2);
      ctx.fillStyle = 'rgba(0,0,0,' + shadowAlpha.toFixed(3) + ')';
      ctx.fill();

      // Folding upper-left flap around diagonal (x, y+s) -> (x+s, y)
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);
      const fx = x + s * 0.5 * (1 - cosA) + sinA * s * 0.08;
      const fy = y + s * 0.5 * (1 - cosA) - sinA * s * 0.08;
      const isBack = cosA < 0;

      ctx.beginPath();
      ctx.moveTo(x, y + s);
      ctx.lineTo(x + s, y);
      ctx.lineTo(fx, fy);
      ctx.closePath();

      if (isBack) {
        const shade = 0.7 + 0.3 * (-cosA);
        ctx.fillStyle = rgba(accent, shade);
      } else {
        const l = dark ? Math.round(28 + cosA * 22) : Math.round(226 + cosA * 29);
        ctx.fillStyle = 'rgb(' + l + ',' + l + ',' + (l + (dark ? 6 : 0)) + ')';
      }
      ctx.fill();
      ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)';
      ctx.lineWidth = 0.9;
      ctx.stroke();

      // Crisp diagonal crease highlight
      ctx.beginPath();
      ctx.moveTo(x, y + s);
      ctx.lineTo(x + s, y);
      ctx.strokeStyle = dark ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.85)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    }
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
    summaryZh: '深邃透视线框地形在暗黑地平线泛起冷蓝宝光晕，随指针平滑调节俯仰与航向。',
    summaryEn: 'Perspective wireframe terrain mesh glowing cold sapphire along a deep dark horizon.',
    tags: ['3D 动效', '暗黑质感', '背景材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'elevation', labelZh: '波涛起伏', labelEn: 'Elevation', type: 'range', defaultValue: 28, min: 10, max: 48, step: 2 },
      { key: 'glow', labelZh: '地平辉光', labelEn: 'Horizon Glow', type: 'range', defaultValue: 1.1, min: 0.4, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '冷蓝光色', labelEn: 'Sapphire Tint', type: 'color', defaultValue: '#0ea5e9' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [14, 165, 233]);
  const elev = Number(params.elevation) || 28;
  const glowStr = Number(params.glow) || 1.1;

  if (idle.idle) {
    sx.set(0.5 + Math.sin(elapsed * 0.45) * 0.22);
    sy.set(0.46 + Math.cos(elapsed * 0.35) * 0.08);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt);
  const my = sy.step(dt);

  const horizonY = H * (0.34 + (my - 0.5) * 0.16);
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  if (dark) {
    sky.addColorStop(0, '#020409');
    sky.addColorStop(FORMA.clamp(horizonY / H, 0.1, 0.9), '#061528');
    sky.addColorStop(1, '#04060c');
  } else {
    sky.addColorStop(0, '#e8eff7');
    sky.addColorStop(FORMA.clamp(horizonY / H, 0.1, 0.9), '#f6f9fc');
    sky.addColorStop(1, '#dde7f2');
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Horizon bloom
  const hg = ctx.createRadialGradient(W * 0.5, horizonY, 4, W * 0.5, horizonY, W * 0.55);
  hg.addColorStop(0, rgba(accent, Math.min(0.85, (dark ? 0.52 : 0.32) * glowStr)));
  hg.addColorStop(0.45, rgba(accent, (dark ? 0.16 : 0.1) * glowStr));
  hg.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = hg;
  ctx.fillRect(0, 0, W, H);

  // Crisp horizon line
  ctx.strokeStyle = rgba(accent, dark ? 0.7 : 0.45);
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(0, horizonY);
  ctx.lineTo(W, horizonY);
  ctx.stroke();

  const rows = 24, cols = 30;
  const fov = 260;
  const bankX = (mx - 0.5) * 90;

  function samplePoint(ix, iz) {
    const u = ix / (cols - 1) - 0.5;
    const zNorm = iz / (rows - 1);
    const z = 45 + Math.pow(zNorm, 1.55) * 520;
    const x = u * 780 + bankX * (1 - zNorm);
    const travel = elapsed * 1.45;
    const h =
      Math.sin(u * 9.5 + travel) * Math.cos(z * 0.022 - travel * 1.4) * elev +
      Math.sin(u * 17 - z * 0.015 + travel * 0.8) * elev * 0.35;
    const yWorld = 62 - h;
    const sc = fov / z;
    return {
      x: W * 0.5 + x * sc,
      y: horizonY + yWorld * sc,
      zNorm,
    };
  }

  const grid = [];
  for (let iz = 0; iz < rows; iz++) {
    const row = [];
    for (let ix = 0; ix < cols; ix++) row.push(samplePoint(ix, iz));
    grid.push(row);
  }

  // Horizontal wave contour lines
  for (let iz = rows - 1; iz >= 0; iz--) {
    const zf = 1 - iz / (rows - 1);
    ctx.beginPath();
    for (let ix = 0; ix < cols; ix++) {
      const p = grid[iz][ix];
      if (ix === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    const alpha = (0.1 + Math.pow(zf, 1.2) * 0.72) * (dark ? 1 : 0.78);
    ctx.strokeStyle = rgba(accent, alpha);
    ctx.lineWidth = 0.7 + zf * 1.1;
    ctx.stroke();
  }

  // Perspective longitudinal lines
  for (let ix = 0; ix < cols; ix += 2) {
    ctx.beginPath();
    for (let iz = rows - 1; iz >= 0; iz--) {
      const p = grid[iz][ix];
      if (iz === rows - 1) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.strokeStyle = rgba(accent, dark ? 0.2 : 0.16);
    ctx.lineWidth = 0.85;
    ctx.stroke();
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
    titleEn: 'Depth-of-Field Concentric Rings',
    summaryZh: '同心发光精密圆环沿 Z 轴无限纵深穿梭，随光标视差平滑偏转灭点。',
    summaryEn: 'Concentric luminous rings receding endlessly along the Z-axis with cursor vanishing-point parallax.',
    tags: ['3D 动效', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'rings', labelZh: '光环数量', labelEn: 'Ring Count', type: 'range', defaultValue: 18, min: 10, max: 26, step: 1 },
      { key: 'depthSpeed', labelZh: '穿梭速率', labelEn: 'Warp Speed', type: 'range', defaultValue: 1.1, min: 0.3, max: 2.4, step: 0.1 },
      { key: 'accent', labelZh: '光环主色', labelEn: 'Ring Color', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
let warpBoost = 0;
stage.addEventListener('pointerdown', () => { warpBoost = 2.2; });

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [56, 189, 248]);
  const count = Math.round(Number(params.rings) || 18);
  const spd = Number(params.depthSpeed) || 1.1;
  warpBoost = Math.max(0, warpBoost - dt * 2.4);

  if (idle.idle) {
    sx.set(0.5 + Math.cos(elapsed * 0.72) * 0.22);
    sy.set(0.5 + Math.sin(elapsed * 0.56) * 0.18);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt) - 0.5;
  const my = sy.step(dt) - 0.5;

  ctx.fillStyle = dark ? '#050507' : '#f5f5f7';
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.5;
  const maxR = Math.hypot(W, H) * 0.55;
  const flow = (elapsed * spd * 0.38 + warpBoost * 0.18) % 1;

  // Center vanishing glow
  const vx = cx + mx * W * 0.35;
  const vy = cy + my * H * 0.35;
  const cg = ctx.createRadialGradient(vx, vy, 2, vx, vy, Math.min(W, H) * 0.45);
  cg.addColorStop(0, rgba(accent, dark ? 0.3 : 0.18));
  cg.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = cg;
  ctx.beginPath();
  ctx.arc(vx, vy, Math.min(W, H) * 0.45, 0, Math.PI * 2);
  ctx.fill();

  for (let i = 0; i < count; i++) {
    const z = ((i / count) + flow) % 1; // 0 = far, 1 = near
    const persp = Math.pow(z, 2.35);
    const r = 10 + persp * maxR;
    const ox = cx + mx * W * 0.38 * (1 - persp);
    const oy = cy + my * H * 0.38 * (1 - persp);

    // Depth-of-field focus peaks around z=0.68
    const focus = 1 - Math.min(1, Math.abs(z - 0.68) * 1.8);
    const alpha = Math.sin(z * Math.PI) * (0.28 + focus * 0.68);
    const lw = 0.8 + persp * 2.4 + (1 - focus) * 1.2;

    ctx.beginPath();
    ctx.arc(ox, oy, r, 0, Math.PI * 2);
    ctx.strokeStyle = rgba(accent, dark ? alpha : alpha * 0.85);
    ctx.lineWidth = lw;
    ctx.stroke();

    // Precision tick marks on focus rings
    if (z > 0.25 && z < 0.92) {
      const rot = elapsed * 0.25 * (i % 2 === 0 ? 1 : -1) + i;
      ctx.strokeStyle = dark ? 'rgba(255,255,255,' + (alpha * 0.55).toFixed(3) + ')' : rgba(accent, alpha * 0.6);
      ctx.lineWidth = 1;
      for (let k = 0; k < 4; k++) {
        const a = rot + k * Math.PI * 0.5;
        ctx.beginPath();
        ctx.moveTo(ox + Math.cos(a) * (r - 4), oy + Math.sin(a) * (r - 4));
        ctx.lineTo(ox + Math.cos(a) * (r + 4), oy + Math.sin(a) * (r + 4));
        ctx.stroke();
      }
    }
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
    summaryZh: '黄金角分布的 3D 斐波那契微光节点球体平稳旋转，按景深衰减并支持点击脉冲扩散。',
    summaryEn: 'Golden-angle 3D sphere of depth-faded luminous micro-nodes rotating smoothly with interactive orbit.',
    tags: ['3D 动效', '暗黑质感', '光学材质'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'nodes', labelZh: '节点数量', labelEn: 'Node Count', type: 'range', defaultValue: 280, min: 140, max: 420, step: 20 },
      { key: 'radius', labelZh: '球体半径', labelEn: 'Radius', type: 'range', defaultValue: 108, min: 70, max: 132, step: 4 },
      { key: 'accent', labelZh: '光学节点色', labelEn: 'Node Glow', type: 'color', defaultValue: '#38bdf8' },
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
    spherePts.push([Math.cos(theta) * r, y, Math.sin(theta) * r, i / n]);
  }
  cachedN = n;
}

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [56, 189, 248]);
  const n = Math.round(Number(params.nodes) || 280);
  if (n !== cachedN) buildSphere(n);
  const rad = (Number(params.radius) || 108) * Math.min(W, H) / 338;

  if (idle.idle) {
    sx.set(0.5 + Math.sin(elapsed * 0.4) * 0.16);
    sy.set(0.5 + Math.cos(elapsed * 0.35) * 0.14);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt) - 0.5;
  const my = sy.step(dt) - 0.5;
  ptr.pulse = Math.max(0, ptr.pulse - dt * 1.9);

  ctx.fillStyle = dark ? '#050507' : '#f5f5f7';
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.5;
  const fov = 420;
  const rotY = elapsed * 0.52 + mx * 3.1;
  const rotX = 0.25 + my * 2.2;
  const cY = Math.cos(rotY), sY = Math.sin(rotY);
  const cX = Math.cos(rotX), sX = Math.sin(rotX);

  // Subtle sphere rim atmosphere
  const rim = ctx.createRadialGradient(cx, cy, rad * 0.3, cx, cy, rad * 1.28);
  rim.addColorStop(0, rgba(accent, dark ? 0.14 : 0.08));
  rim.addColorStop(0.75, rgba(accent, dark ? 0.06 : 0.04));
  rim.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = rim;
  ctx.beginPath();
  ctx.arc(cx, cy, rad * 1.28, 0, Math.PI * 2);
  ctx.fill();

  const projected = [];
  for (let i = 0; i < spherePts.length; i++) {
    const p = spherePts[i];
    const breath = 1 + 0.045 * Math.sin(elapsed * 2.2 + p[3] * 12) + ptr.pulse * 0.14;
    const x0 = p[0] * rad * breath;
    const y0 = p[1] * rad * breath;
    const z0 = p[2] * rad * breath;

    const x1 = x0 * cY + z0 * sY;
    const z1 = -x0 * sY + z0 * cY;
    const y2 = y0 * cX - z1 * sX;
    const z2 = y0 * sX + z1 * cX;

    const sc = fov / (fov + z2 + rad * 1.4);
    projected.push({
      x: cx + x1 * sc,
      y: cy + y2 * sc,
      z: z2,
      sc,
      u: p[3],
    });
  }

  projected.sort((a, b) => b.z - a.z);

  for (let i = 0; i < projected.length; i++) {
    const q = projected[i];
    const front = FORMA.clamp((-q.z + rad) / (rad * 2), 0, 1);
    const alpha = 0.12 + Math.pow(front, 1.45) * 0.88;
    const dotR = (0.9 + Math.pow(front, 1.6) * 2.4) * q.sc;

    if (front > 0.72) {
      ctx.fillStyle = rgba(accent, alpha * 0.25);
      ctx.beginPath();
      ctx.arc(q.x, q.y, dotR * 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    if (dark) {
      const cr = Math.round(FORMA.lerp(accent[0], 255, front * 0.65));
      const cg = Math.round(FORMA.lerp(accent[1], 255, front * 0.65));
      const cb = Math.round(FORMA.lerp(accent[2], 255, front * 0.65));
      ctx.fillStyle = 'rgba(' + cr + ',' + cg + ',' + cb + ',' + alpha.toFixed(3) + ')';
    } else {
      ctx.fillStyle = rgba(accent, alpha * 0.92);
    }
    ctx.beginPath();
    ctx.arc(q.x, q.y, dotR, 0, Math.PI * 2);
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
    summaryZh: '高密度微点阵遇光标产生弹性径向排斥与弹簧回位，点击发射环形冲击波。',
    summaryEn: 'Grid of micro-dots elastically repelling radially from cursor and springing home with click shockwave.',
    tags: ['暗黑质感', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'radius', labelZh: '排斥半径', labelEn: 'Field Radius', type: 'range', defaultValue: 96, min: 50, max: 150, step: 4 },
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
  const cols = 22, rows = 13;
  const px = W * 0.07, py = H * 0.09;
  const gx = (W - px * 2) / (cols - 1);
  const gy = (H - py * 2) / (rows - 1);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const bx = px + c * gx;
      const by = py + r * gy;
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
  const fieldR = Number(params.radius) || 96;
  const force = Number(params.force) || 1.25;

  if (idle.idle) {
    sx.set(0.5 + Math.sin(elapsed * 0.95) * 0.34);
    sy.set(0.5 + Math.sin(elapsed * 1.9) * 0.24);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt) * W;
  const my = sy.step(dt) * H;
  ptr.pulse = Math.max(0, ptr.pulse - dt * 2.2);

  ctx.fillStyle = dark ? '#050507' : '#f5f5f7';
  ctx.fillRect(0, 0, W, H);

  const effR = fieldR * (1 + ptr.pulse * 0.65);

  // Subtle magnetic core halo
  const halo = ctx.createRadialGradient(mx, my, 2, mx, my, effR * 0.9);
  halo.addColorStop(0, rgba(accent, dark ? 0.16 : 0.11));
  halo.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(mx, my, effR * 0.9, 0, Math.PI * 2);
  ctx.fill();

  const h = Math.min(dt, 0.032);
  for (let i = 0; i < dots.length; i++) {
    const d = dots[i];
    const dx = d.x - mx;
    const dy = d.y - my;
    const dist = Math.hypot(dx, dy) || 0.001;

    if (dist < effR) {
      const push = Math.pow(1 - dist / effR, 1.5) * 2800 * force * (1 + ptr.pulse * 1.4);
      d.vx += (dx / dist) * push * h;
      d.vy += (dy / dist) * push * h;
    }

    // Spring back to home
    d.vx += (d.bx - d.x) * 180 * h;
    d.vy += (d.by - d.y) * 180 * h;
    const damp = Math.exp(-11 * h);
    d.vx *= damp;
    d.vy *= damp;
    d.x += d.vx * h;
    d.y += d.vy * h;

    const disp = Math.hypot(d.x - d.bx, d.y - d.by);
    const act = FORMA.clamp(disp / 24, 0, 1);

    if (act > 0.05) {
      ctx.strokeStyle = rgba(accent, act * (dark ? 0.32 : 0.25));
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(d.bx, d.by);
      ctx.lineTo(d.x, d.y);
      ctx.stroke();
    }

    const r = 1.65 + act * 1.85;
    if (dark) {
      const cr = Math.round(FORMA.lerp(130, accent[0], act));
      const cg = Math.round(FORMA.lerp(140, accent[1], act));
      const cb = Math.round(FORMA.lerp(158, accent[2], act));
      ctx.fillStyle = 'rgba(' + cr + ',' + cg + ',' + cb + ',' + (0.35 + act * 0.65).toFixed(3) + ')';
    } else {
      const cr = Math.round(FORMA.lerp(50, accent[0], act));
      const cg = Math.round(FORMA.lerp(55, accent[1], act));
      const cb = Math.round(FORMA.lerp(66, accent[2], act));
      ctx.fillStyle = 'rgba(' + cr + ',' + cg + ',' + cb + ',' + (0.34 + act * 0.66).toFixed(3) + ')';
    }
    ctx.beginPath();
    ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
    ctx.fill();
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
    summaryZh: '多平面悬浮玻璃图层随倾角产生真实空间视差与镜面反光扫过效果。',
    summaryEn: 'Multi-plane floating spatial layers shifting with realistic parallax depth and specular sheen on tilt.',
    tags: ['3D 动效', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'depth', labelZh: '图层景深', labelEn: 'Layer Depth', type: 'range', defaultValue: 22, min: 8, max: 36, step: 2, unit: 'px' },
      { key: 'tilt', labelZh: '倾角幅度', labelEn: 'Tilt Range', type: 'range', defaultValue: 15, min: 6, max: 24, step: 1, unit: '°' },
      { key: 'accent', labelZh: '空间主色', labelEn: 'Spatial Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
<div class="scene" id="scene">
  <div class="card" id="card">
    <div class="layer bg-aurora"></div>
    <div class="layer grid-plane"></div>
    <div class="layer glass-body">
      <div class="top-row">
        <span class="chip mono">SPATIAL · OS</span>
        <span class="dot"></span>
      </div>
      <div class="hero-block">
        <div class="orb-wrap">
          <div class="orb-ring"></div>
          <div class="orb-core"></div>
        </div>
        <div class="meta">
          <div class="title">Optical Depth</div>
          <div class="sub">4-Plane Parallax Engine</div>
        </div>
      </div>
      <div class="metrics mono">
        <div><span>Z-DEPTH</span><strong id="m-z">+22px</strong></div>
        <div><span>PITCH</span><strong id="m-p">0.0°</strong></div>
        <div><span>YAW</span><strong id="m-y">0.0°</strong></div>
      </div>
    </div>
    <div class="layer float-badge mono" id="badge">60 FPS · GPU</div>
    <div class="sheen" id="sheen"></div>
  </div>
</div>
`,
    css: `
.scene {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  perspective: 900px;
  cursor: pointer;
}
.card {
  position: relative;
  width: 316px;
  height: 196px;
  border-radius: 22px;
  transform-style: preserve-3d;
  will-change: transform;
  box-shadow: 0 28px 60px rgba(0, 0, 0, 0.45), 0 0 0 1px var(--line-strong);
}
[data-theme="light"] .card {
  box-shadow: 0 24px 52px rgba(15, 23, 42, 0.16), 0 0 0 1px rgba(0, 0, 0, 0.08);
}
.layer {
  position: absolute;
  inset: 0;
  border-radius: 22px;
  pointer-events: none;
}
.bg-aurora {
  background:
    radial-gradient(circle at 22% 24%, color-mix(in srgb, var(--accent) 42%, transparent), transparent 58%),
    radial-gradient(circle at 82% 76%, rgba(168, 85, 247, 0.34), transparent 55%),
    var(--card-bg);
  transform: translateZ(-12px);
}
.grid-plane {
  background-image:
    linear-gradient(to right, var(--line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--line) 1px, transparent 1px);
  background-size: 22px 22px;
  opacity: 0.65;
  transform: translateZ(0px);
}
.glass-body {
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background: linear-gradient(155deg, rgba(255,255,255,0.12), rgba(255,255,255,0.02));
  border: 1px solid rgba(255,255,255,0.18);
  transform-style: preserve-3d;
}
[data-theme="light"] .glass-body {
  background: linear-gradient(155deg, rgba(255,255,255,0.82), rgba(255,255,255,0.42));
  border: 1px solid rgba(255,255,255,0.9);
}
.top-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.chip {
  font-size: 10px;
  letter-spacing: 0.12em;
  padding: 4px 9px;
  border-radius: 999px;
  background: rgba(128, 128, 140, 0.16);
  color: var(--ink);
  border: 1px solid var(--line);
}
.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 12px var(--accent);
}
.hero-block {
  display: flex;
  align-items: center;
  gap: 14px;
  transform-style: preserve-3d;
}
.orb-wrap {
  position: relative;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.orb-ring {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 1.5px solid color-mix(in srgb, var(--accent) 70%, white);
  opacity: 0.7;
}
.orb-core {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #ffffff, var(--accent) 65%, #1e3a8a 100%);
  box-shadow: 0 8px 20px color-mix(in srgb, var(--accent) 55%, transparent);
}
.title {
  font-size: 17px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--ink);
}
.sub {
  font-size: 12px;
  color: var(--ink-2);
  margin-top: 2px;
}
.metrics {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  padding-top: 10px;
  border-top: 1px solid var(--line);
}
.metrics span {
  display: block;
  font-size: 9px;
  letter-spacing: 0.08em;
  color: var(--ink-3);
}
.metrics strong {
  font-size: 12px;
  font-weight: 600;
  color: var(--ink);
}
.float-badge {
  inset: auto;
  top: -11px;
  right: 18px;
  width: auto;
  height: auto;
  padding: 5px 10px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.06em;
  background: var(--accent);
  color: #ffffff;
  box-shadow: 0 10px 24px color-mix(in srgb, var(--accent) 45%, transparent);
}
.sheen {
  position: absolute;
  inset: 0;
  border-radius: 22px;
  pointer-events: none;
  mix-blend-mode: overlay;
}
`,
    js: `
const card = document.getElementById('card');
const glass = card.querySelector('.glass-body');
const hero = card.querySelector('.hero-block');
const badge = document.getElementById('badge');
const sheen = document.getElementById('sheen');
const mZ = document.getElementById('m-z');
const mP = document.getElementById('m-p');
const mY = document.getElementById('m-y');

const idle = FORMA.createIdleController(stage, 2200);
const rxS = new FORMA.Spring(0, { stiffness: 160, damping: 18 });
const ryS = new FORMA.Spring(0, { stiffness: 160, damping: 18 });
const boostS = new FORMA.Spring(1, { stiffness: 220, damping: 20 });
let tx = 0.5, ty = 0.5, expanded = false;
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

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
  const maxTilt = Number(params.tilt) || 15;
  const baseDepth = Number(params.depth) || 22;

  let nx, ny;
  if (idle.idle) {
    nx = Math.sin(elapsed * 0.95) * 0.72;
    ny = Math.cos(elapsed * 0.7) * 0.65;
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
  glass.style.transform = 'translateZ(' + (d * 0.55).toFixed(1) + 'px)';
  hero.style.transform = 'translateZ(' + (d * 0.9).toFixed(1) + 'px)';
  badge.style.transform = 'translateZ(' + (d * 1.45).toFixed(1) + 'px)';

  const sx = 50 - ry * 2.2;
  const sy = 50 + rx * 2.2;
  sheen.style.background = 'radial-gradient(circle at ' + sx.toFixed(1) + '% ' + sy.toFixed(1) + '%, rgba(255,255,255,0.45), transparent 58%)';

  mZ.textContent = '+' + Math.round(d) + 'px';
  mP.textContent = (rx >= 0 ? '+' : '') + rx.toFixed(1) + '°';
  mY.textContent = (ry >= 0 ? '+' : '') + ry.toFixed(1) + '°';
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
    summaryZh: '柔和的有机白纸焦散光影波纹平静漂移，呈现画廊级折射丝绸光学材质。',
    summaryEn: 'Soft organic luminous white-paper caustic ripples drifting calmly with pointer refraction.',
    tags: ['背景材质', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'intensity', labelZh: '焦散明度', labelEn: 'Intensity', type: 'range', defaultValue: 1.0, min: 0.4, max: 1.8, step: 0.1 },
      { key: 'scale', labelZh: '波纹尺度', labelEn: 'Ripple Scale', type: 'range', defaultValue: 1.0, min: 0.5, max: 1.8, step: 0.1 },
      { key: 'accent', labelZh: '折射光晕', labelEn: 'Caustic Tint', type: 'color', defaultValue: '#0284c7' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [2, 132, 199]);
  const intensity = Number(params.intensity) || 1.0;
  const sc = Number(params.scale) || 1.0;

  if (idle.idle) {
    sx.set(0.5 + Math.sin(elapsed * 0.42) * 0.28);
    sy.set(0.5 + Math.cos(elapsed * 0.36) * 0.24);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt) * W;
  const my = sy.step(dt) * H;

  const baseGrad = ctx.createLinearGradient(0, 0, W, H);
  if (dark) {
    baseGrad.addColorStop(0, '#07090f');
    baseGrad.addColorStop(1, '#101521');
  } else {
    baseGrad.addColorStop(0, '#f8f9fb');
    baseGrad.addColorStop(0.5, '#f2f5fa');
    baseGrad.addColorStop(1, '#eef2f8');
  }
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, W, H);

  // Soft moving caustic pools
  for (let i = 0; i < 6; i++) {
    const a = elapsed * (0.28 + i * 0.06) + i * 1.1;
    const px = W * (0.5 + Math.cos(a) * 0.34) + (mx - W * 0.5) * 0.16;
    const py = H * (0.5 + Math.sin(a * 1.25) * 0.3) + (my - H * 0.5) * 0.16;
    const rad = Math.min(W, H) * (0.45 + 0.12 * Math.sin(elapsed + i)) * sc;
    const g = ctx.createRadialGradient(px, py, 0, px, py, rad);
    if (dark) {
      g.addColorStop(0, rgba(accent, 0.16 * intensity));
      g.addColorStop(0.5, rgba([220, 238, 255], 0.06 * intensity));
      g.addColorStop(1, rgba(accent, 0));
    } else {
      g.addColorStop(0, 'rgba(255,255,255,' + Math.min(0.95, 0.72 * intensity).toFixed(3) + ')');
      g.addColorStop(0.45, rgba(accent, 0.09 * intensity));
      g.addColorStop(1, rgba(accent, 0));
    }
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(px, py, rad, 0, Math.PI * 2);
    ctx.fill();
  }

  // Organic caustic interference filaments
  const lines = 18;
  for (let l = 0; l < lines; l++) {
    const v = l / (lines - 1);
    const yBase = H * (0.06 + v * 0.88);
    ctx.beginPath();
    for (let x = 0; x <= W; x += 8) {
      const u = x / W;
      const d = Math.hypot(x - mx, yBase - my);
      const stir = Math.exp(-d / 120) * Math.sin(d * 0.06 - elapsed * 3.0) * 14;
      const y =
        yBase +
        Math.sin(u * 5.5 * sc + elapsed * 0.85 + l * 0.52) * 16 +
        Math.cos(u * 9.2 * sc - elapsed * 0.62 + l * 0.9) * 8 +
        stir;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    const peak = 0.5 + 0.5 * Math.sin(l * 0.8 + elapsed * 1.1);
    ctx.strokeStyle = dark
      ? rgba(accent, (0.1 + peak * 0.24) * intensity)
      : rgba(accent, (0.08 + peak * 0.16) * intensity);
    ctx.lineWidth = 1.2 + peak * 2.2;
    ctx.stroke();

    // Inner bright paper highlight crest
    ctx.strokeStyle = dark
      ? 'rgba(255,255,255,' + (0.06 + peak * 0.16).toFixed(3) + ')'
      : 'rgba(255,255,255,' + Math.min(0.95, 0.55 + peak * 0.35).toFixed(3) + ')';
    ctx.lineWidth = 0.9;
    ctx.stroke();
  }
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
    summaryZh: '高锐度深空星场在游移或指针控制的暗物质引力透镜周围发生爱因斯坦环折射弯曲。',
    summaryEn: 'Crisp deep-space starfield bending radially around a drifting or pointer-driven gravitational lens.',
    tags: ['背景材质', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'einsteinRadius', labelZh: '爱因斯坦环', labelEn: 'Lens Radius', type: 'range', defaultValue: 58, min: 30, max: 96, step: 2 },
      { key: 'stars', labelZh: '恒星密度', labelEn: 'Star Count', type: 'range', defaultValue: 220, min: 120, max: 340, step: 20 },
      { key: 'accent', labelZh: '吸积光环', labelEn: 'Halo Tint', type: 'color', defaultValue: '#38bdf8' },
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
  let s = 1337;
  const rand = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  for (let i = 0; i < count; i++) {
    starData.push({
      u: rand(),
      v: rand(),
      r: 0.55 + Math.pow(rand(), 2) * 1.85,
      tw: rand() * Math.PI * 2,
      spd: 0.008 + rand() * 0.018,
    });
  }
}
seedStars(220);

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [56, 189, 248]);
  const targetStars = Math.round(Number(params.stars) || 220);
  if (starData.length !== targetStars) seedStars(targetStars);
  const er = Number(params.einsteinRadius) || 58;

  if (idle.idle) {
    sx.set(0.5 + Math.cos(elapsed * 0.52) * 0.28);
    sy.set(0.5 + Math.sin(elapsed * 0.41) * 0.22);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const lx = sx.step(dt) * W;
  const ly = sy.step(dt) * H;
  ptr.pulse = Math.max(0, ptr.pulse - dt * 1.8);
  const R = er * (1 + ptr.pulse * 0.25);

  ctx.fillStyle = dark ? '#040509' : '#edf1f7';
  ctx.fillRect(0, 0, W, H);

  // Subtle Einstein accretion ring
  const ringG = ctx.createRadialGradient(lx, ly, R * 0.45, lx, ly, R * 1.45);
  ringG.addColorStop(0, dark ? 'rgba(0,0,0,0.92)' : 'rgba(15,23,42,0.14)');
  ringG.addColorStop(0.58, rgba(accent, dark ? 0.26 : 0.22));
  ringG.addColorStop(0.75, rgba(accent, dark ? 0.08 : 0.07));
  ringG.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = ringG;
  ctx.beginPath();
  ctx.arc(lx, ly, R * 1.45, 0, Math.PI * 2);
  ctx.fill();

  // Crisp Einstein ring stroke
  ctx.strokeStyle = rgba(accent, dark ? 0.32 : 0.28);
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(lx, ly, R * 0.92, 0, Math.PI * 2);
  ctx.stroke();

  // Lensed starfield
  for (let i = 0; i < starData.length; i++) {
    const st = starData[i];
    const bx = ((st.u + elapsed * st.spd * 0.25) % 1) * W;
    const by = st.v * H;
    const dx = bx - lx;
    const dy = by - ly;
    const d = Math.hypot(dx, dy) || 0.001;

    // Gravitational deflection: theta_image = theta + R^2 / theta
    const deflect = (R * R) / (d + 16);
    const ix = lx + (dx / d) * (d + deflect * 0.58);
    const iy = ly + (dy / d) * (d + deflect * 0.58);
    const stretch = FORMA.clamp(deflect / 22, 0, 1);

    const twinkle = 0.65 + 0.35 * Math.sin(elapsed * 2.6 + st.tw);
    const alpha = FORMA.clamp((0.35 + stretch * 0.65) * twinkle, 0.15, 1);

    if (stretch > 0.22) {
      // Tangential Einstein arc streak
      const tang = Math.atan2(dy, dx) + Math.PI * 0.5;
      const arcLen = 2 + stretch * 10;
      ctx.strokeStyle = dark
        ? 'rgba(' + Math.round(FORMA.lerp(220, accent[0], stretch)) + ',' + Math.round(FORMA.lerp(235, accent[1], stretch)) + ',255,' + alpha.toFixed(3) + ')'
        : rgba(accent, alpha * 0.85);
      ctx.lineWidth = st.r * 1.1;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(ix - Math.cos(tang) * arcLen, iy - Math.sin(tang) * arcLen);
      ctx.lineTo(ix + Math.cos(tang) * arcLen, iy + Math.sin(tang) * arcLen);
      ctx.stroke();
    } else {
      ctx.fillStyle = dark
        ? 'rgba(235,244,255,' + alpha.toFixed(3) + ')'
        : 'rgba(15,23,42,' + (alpha * 0.65).toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(ix, iy, st.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Dark matter event horizon core
  ctx.fillStyle = dark ? '#020205' : 'rgba(15,23,42,0.82)';
  ctx.beginPath();
  ctx.arc(lx, ly, R * 0.42, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = rgba(accent, 0.55);
  ctx.lineWidth = 1.2;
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
    summaryZh: '柔和的斜向百叶窗日光带静谧滑过浅暖纸面墙体，拖动指针实时调节日照角度与叶片开合。',
    summaryEn: 'Soft diagonal Venetian-blind sunlight stripes drifting serenely over an architectural paper wall.',
    tags: ['背景材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'slats', labelZh: '百叶叶片', labelEn: 'Slats', type: 'range', defaultValue: 10, min: 6, max: 16, step: 1 },
      { key: 'aperture', labelZh: '透光开合', labelEn: 'Aperture', type: 'range', defaultValue: 0.52, min: 0.2, max: 0.82, step: 0.02 },
      { key: 'warmth', labelZh: '日光暖度', labelEn: 'Sun Warmth', type: 'range', defaultValue: 0.65, min: 0, max: 1, step: 0.05 },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const slats = Math.round(Number(params.slats) || 10);
  const aperture = Number(params.aperture) || 0.52;
  const warmth = Number(params.warmth ?? 0.65);

  if (idle.idle) {
    sx.set(0.5 + Math.sin(elapsed * 0.35) * 0.26);
    sy.set(0.5 + Math.cos(elapsed * 0.28) * 0.16);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt);
  const my = sy.step(dt);

  // Wall base tone
  const wallG = ctx.createLinearGradient(0, 0, W, H);
  if (dark) {
    wallG.addColorStop(0, '#0b0c10');
    wallG.addColorStop(1, '#14161d');
  } else {
    wallG.addColorStop(0, '#ebe7df');
    wallG.addColorStop(1, '#ded8cd');
  }
  ctx.fillStyle = wallG;
  ctx.fillRect(0, 0, W, H);

  const angle = -0.34 + (mx - 0.5) * 0.32;
  const openRatio = FORMA.clamp(aperture + (my - 0.5) * 0.25 + Math.sin(elapsed * 0.6) * 0.04, 0.15, 0.85);
  const drift = Math.sin(elapsed * 0.42) * 18;

  const sunR = Math.round(FORMA.lerp(235, 255, warmth));
  const sunG = Math.round(FORMA.lerp(244, 245, warmth));
  const sunB = Math.round(FORMA.lerp(255, 222, warmth));

  ctx.save();
  ctx.translate(W * 0.5, H * 0.5);
  ctx.rotate(angle);

  const diag = Math.hypot(W, H) * 1.15;
  const pitch = diag / slats;
  const bandH = pitch * openRatio;

  for (let i = -slats; i <= slats; i++) {
    const y0 = i * pitch + drift;
    const sway = Math.sin(elapsed * 0.9 + i * 0.5) * 2.5;
    const g = ctx.createLinearGradient(0, y0 - bandH * 0.65, 0, y0 + bandH * 0.65);
    const peakAlpha = dark ? 0.22 : 0.82;
    g.addColorStop(0, 'rgba(' + sunR + ',' + sunG + ',' + sunB + ',0)');
    g.addColorStop(0.24, 'rgba(' + sunR + ',' + sunG + ',' + sunB + ',' + (peakAlpha * 0.85).toFixed(3) + ')');
    g.addColorStop(0.5, 'rgba(' + sunR + ',' + sunG + ',' + sunB + ',' + peakAlpha.toFixed(3) + ')');
    g.addColorStop(0.76, 'rgba(' + sunR + ',' + sunG + ',' + sunB + ',' + (peakAlpha * 0.85).toFixed(3) + ')');
    g.addColorStop(1, 'rgba(' + sunR + ',' + sunG + ',' + sunB + ',0)');

    ctx.fillStyle = g;
    ctx.fillRect(-diag * 0.6, y0 - bandH * 0.65 + sway, diag * 1.2, bandH * 1.3);
  }
  ctx.restore();

  // Subtle architectural window mullion shadow
  const vig = ctx.createLinearGradient(0, 0, W, 0);
  vig.addColorStop(0, dark ? 'rgba(0,0,0,0.45)' : 'rgba(40,34,26,0.12)');
  vig.addColorStop(0.18, 'rgba(0,0,0,0)');
  vig.addColorStop(0.82, 'rgba(0,0,0,0)');
  vig.addColorStop(1, dark ? 'rgba(0,0,0,0.55)' : 'rgba(40,34,26,0.18)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);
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
    summaryZh: '精密瑞士等高线海拔图如生命地形般有机呼吸起伏，指针可实时抬升局部山峰。',
    summaryEn: 'Crisp Swiss elevation contour lines organically undulating like living terrain with interactive peak lift.',
    tags: ['背景材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'levels', labelZh: '等高线阶数', labelEn: 'Contour Levels', type: 'range', defaultValue: 12, min: 7, max: 18, step: 1 },
      { key: 'relief', labelZh: '地形起伏', labelEn: 'Relief', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '主等高线色', labelEn: 'Index Line', type: 'color', defaultValue: '#0284c7' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [2, 132, 199]);
  const levels = Math.round(Number(params.levels) || 12);
  const relief = Number(params.relief) || 1.0;

  if (idle.idle) {
    sx.set(0.5 + Math.cos(elapsed * 0.45) * 0.28);
    sy.set(0.5 + Math.sin(elapsed * 0.38) * 0.22);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt);
  const my = sy.step(dt);

  ctx.fillStyle = dark ? '#080a0e' : '#f7f7f5';
  ctx.fillRect(0, 0, W, H);

  // Compute low-res scalar field & draw marching-squares contour segments
  const cols = 48, rows = 30;
  const field = new Float32Array((cols + 1) * (rows + 1));
  const t = elapsed * 0.55;

  for (let r = 0; r <= rows; r++) {
    const v = r / rows;
    for (let c = 0; c <= cols; c++) {
      const u = c / cols;
      const d = Math.hypot(u - mx, (v - my) * (H / W));
      const peak = Math.exp(-d * d * 14) * 0.72 * relief;
      const h =
        Math.sin(u * 5.2 + t) * Math.cos(v * 4.4 - t * 0.7) * 0.45 +
        Math.sin((u * 3.1 - v * 3.6) + t * 0.85) * 0.32 +
        Math.cos(Math.hypot(u - 0.32, v - 0.55) * 7.5 - t) * 0.24 +
        peak;
      field[r * (cols + 1) + c] = h * relief;
    }
  }

  const cw = W / cols;
  const ch = H / rows;

  for (let l = 0; l < levels; l++) {
    const iso = -0.85 + (l / Math.max(1, levels - 1)) * 1.95;
    const isIndex = l % 3 === 0;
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
    ctx.strokeStyle = isIndex
      ? rgba(accent, dark ? 0.65 : 0.58)
      : (dark ? 'rgba(255,255,255,0.16)' : 'rgba(17,24,39,0.16)');
    ctx.lineWidth = isIndex ? 1.35 : 0.85;
    ctx.stroke();
  }

  // Elevation telemetry tag
  const elevM = Math.round(1180 + Math.sin(elapsed * 0.8) * 35 + relief * 120);
  ctx.font = '500 10px "SF Mono", Menlo, monospace';
  ctx.fillStyle = dark ? 'rgba(255,255,255,0.55)' : 'rgba(17,24,39,0.55)';
  ctx.fillText('ELEV ' + elevM + 'M · TOPO 1:25000', 16, H - 14);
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
    summaryZh: '精密建筑微点与十字准星坐标网格，围绕光标径向点亮并支持点击坐标雷达脉冲。',
    summaryEn: 'Architectural micro dot-and-crosshair coordinate grid illuminating radially around the cursor.',
    tags: ['背景材质', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'spacing', labelZh: '网格步距', labelEn: 'Grid Spacing', type: 'range', defaultValue: 26, min: 18, max: 38, step: 2, unit: 'px' },
      { key: 'beamRadius', labelZh: '光束半径', labelEn: 'Beam Radius', type: 'range', defaultValue: 130, min: 70, max: 190, step: 5, unit: 'px' },
      { key: 'accent', labelZh: '坐标光色', labelEn: 'Grid Glow', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
let radarT = 2, radarX = 270, radarY = 169;
stage.addEventListener('pointerdown', () => { radarT = 0; radarX = ptr.px; radarY = ptr.py; });

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [56, 189, 248]);
  const sp = Number(params.spacing) || 26;
  const beamR = Number(params.beamRadius) || 130;
  radarT += dt;

  if (idle.idle) {
    sx.set(0.5 + Math.cos(elapsed * 0.72) * 0.34);
    sy.set(0.5 + Math.sin(elapsed * 0.54) * 0.28);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt) * W;
  const my = sy.step(dt) * H;

  ctx.fillStyle = dark ? '#050507' : '#f5f5f7';
  ctx.fillRect(0, 0, W, H);

  // Radial spotlight glow
  const sg = ctx.createRadialGradient(mx, my, 4, mx, my, beamR * 1.15);
  sg.addColorStop(0, rgba(accent, dark ? 0.16 : 0.12));
  sg.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = sg;
  ctx.fillRect(0, 0, W, H);

  const offsetX = (W % sp) * 0.5;
  const offsetY = (H % sp) * 0.5;
  const radarR = radarT * 260;

  let colIdx = 0;
  for (let x = offsetX; x <= W; x += sp, colIdx++) {
    let rowIdx = 0;
    for (let y = offsetY; y <= H; y += sp, rowIdx++) {
      const d = Math.hypot(x - mx, y - my);
      const beam = Math.pow(FORMA.clamp(1 - d / beamR, 0, 1), 1.6);
      const rRing = radarT < 1.4 ? Math.exp(-Math.pow((Math.hypot(x - radarX, y - radarY) - radarR) / 22, 2)) * (1 - radarT / 1.4) : 0;
      const lit = Math.min(1, beam + rRing * 0.9);
      const major = colIdx % 4 === 0 && rowIdx % 4 === 0;

      if (major) {
        const len = 3.5 + lit * 2.5;
        ctx.strokeStyle = lit > 0.05
          ? rgba(accent, 0.25 + lit * 0.75)
          : (dark ? 'rgba(255,255,255,0.16)' : 'rgba(17,24,39,0.16)');
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x - len, y); ctx.lineTo(x + len, y);
        ctx.moveTo(x, y - len); ctx.lineTo(x, y + len);
        ctx.stroke();
      } else {
        ctx.fillStyle = lit > 0.04
          ? rgba(accent, 0.22 + lit * 0.78)
          : (dark ? 'rgba(255,255,255,0.14)' : 'rgba(17,24,39,0.14)');
        ctx.beginPath();
        ctx.arc(x, y, 1.0 + lit * 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Live cursor coordinate HUD
  ctx.font = '500 10px "SF Mono", Menlo, monospace';
  ctx.fillStyle = rgba(accent, dark ? 0.85 : 0.9);
  ctx.fillText('X:' + Math.round(mx).toString().padStart(3, '0') + '  Y:' + Math.round(my).toString().padStart(3, '0'), 16, 22);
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
    summaryZh: '竖向建筑长虹玻璃棱柱慢速折射冷蓝光幕，随指针偏转入射光角度与高光边缘。',
    summaryEn: 'Slow-drifting vertical cold-sapphire fluted glass prism columns refracting light bands.',
    tags: ['背景材质', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'columns', labelZh: '棱柱列数', labelEn: 'Prism Columns', type: 'range', defaultValue: 18, min: 10, max: 30, step: 1 },
      { key: 'refraction', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 1.15, min: 0.4, max: 2.0, step: 0.05 },
      { key: 'accent', labelZh: '冷蓝光谱', labelEn: 'Sapphire Hue', type: 'color', defaultValue: '#0ea5e9' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [14, 165, 233]);
  const cols = Math.round(Number(params.columns) || 18);
  const refr = Number(params.refraction) || 1.15;

  if (idle.idle) {
    sx.set(0.5 + Math.sin(elapsed * 0.42) * 0.35);
    sy.set(0.5 + Math.cos(elapsed * 0.3) * 0.2);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt);
  const my = sy.step(dt);

  ctx.fillStyle = dark ? '#04060c' : '#edf2f8';
  ctx.fillRect(0, 0, W, H);

  const cw = W / cols;
  const lightX = mx;

  for (let i = 0; i < cols; i++) {
    const x = i * cw;
    const u = (i + 0.5) / cols;
    const dist = Math.abs(u - lightX);
    const wave1 = Math.exp(-dist * dist * 10);
    const wave2 = 0.5 + 0.5 * Math.sin(u * 7.5 - elapsed * 0.9 + my * 2.5);
    const wave3 = 0.5 + 0.5 * Math.cos(u * 12 + elapsed * 0.65);
    const lum = FORMA.clamp((wave1 * 0.85 + wave2 * 0.42 + wave3 * 0.22) * refr, 0, 1.35);

    // Fluted glass horizontal refraction gradient inside each vertical column
    const cg = ctx.createLinearGradient(x, 0, x + cw, 0);
    const peakA = dark ? Math.min(0.75, 0.08 + lum * 0.44) : Math.min(0.65, 0.06 + lum * 0.36);
    cg.addColorStop(0, dark ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.45)');
    cg.addColorStop(0.22, rgba(accent, peakA));
    cg.addColorStop(0.52, dark ? 'rgba(210,242,255,' + (lum * 0.28).toFixed(3) + ')' : 'rgba(255,255,255,' + Math.min(0.9, 0.4 + lum * 0.4).toFixed(3) + ')');
    cg.addColorStop(0.82, rgba([59, 130, 246], peakA * 0.72));
    cg.addColorStop(1, dark ? 'rgba(0,0,0,0.55)' : 'rgba(15,23,42,0.08)');
    ctx.fillStyle = cg;
    ctx.fillRect(x, 0, cw, H);

    // Vertical light caustic swell inside column
    const cy = H * (0.25 + 0.5 * (0.5 + 0.5 * Math.sin(elapsed * 0.7 + i * 0.45 + my * 2)));
    const vg = ctx.createLinearGradient(0, cy - H * 0.45, 0, cy + H * 0.45);
    vg.addColorStop(0, rgba(accent, 0));
    vg.addColorStop(0.5, rgba(accent, dark ? Math.min(0.55, lum * 0.36) : Math.min(0.35, lum * 0.24)));
    vg.addColorStop(1, rgba(accent, 0));
    ctx.fillStyle = vg;
    ctx.fillRect(x + 1, 0, cw - 2, H);

    // Crisp prism glass rib hairline
    ctx.fillStyle = dark ? 'rgba(255,255,255,' + (0.06 + lum * 0.14).toFixed(3) + ')' : 'rgba(255,255,255,0.75)';
    ctx.fillRect(x, 0, 1, H);
  }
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
    summaryZh: '经典极简瑞士铁路表盘配红色圆柄扫秒指针，60fps 丝滑行进，点击可切换倍速校准。',
    summaryEn: 'Iconic minimalist Swiss Railway dial with smooth 60fps sweeping red lollipop second hand.',
    tags: ['空间时钟'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'dialSize', labelZh: '表盘尺寸', labelEn: 'Dial Radius', type: 'range', defaultValue: 112, min: 82, max: 134, step: 2, unit: 'px' },
      { key: 'sweepSpeed', labelZh: '走时倍率', labelEn: 'Time Rate', type: 'range', defaultValue: 1, min: 1, max: 12, step: 1, unit: 'x' },
      { key: 'accent', labelZh: '秒针红釉', labelEn: 'Second Hand', type: 'color', defaultValue: '#e11d48' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
let timeOffset = 0;
let fastBurst = 0;
stage.addEventListener('pointerdown', () => { fastBurst = 1.6; });

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [225, 29, 72]);
  const baseR = (Number(params.dialSize) || 112) * Math.min(W, H) / 338;
  const rate = Number(params.sweepSpeed) || 1;
  fastBurst = Math.max(0, fastBurst - dt * 1.4);
  timeOffset += dt * (rate - 1 + fastBurst * 10);

  ctx.fillStyle = dark ? '#08090c' : '#f2f2f5';
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.5;

  // Soft elevation shadow
  ctx.save();
  ctx.shadowColor = dark ? 'rgba(0,0,0,0.65)' : 'rgba(15,23,42,0.14)';
  ctx.shadowBlur = 28;
  ctx.shadowOffsetY = 10;
  ctx.fillStyle = dark ? '#15161a' : '#ffffff';
  ctx.beginPath();
  ctx.arc(cx, cy, baseR, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Machined metallic bezel ring
  const bez = ctx.createLinearGradient(cx - baseR, cy - baseR, cx + baseR, cy + baseR);
  if (dark) {
    bez.addColorStop(0, '#3a3c45');
    bez.addColorStop(0.5, '#1b1d22');
    bez.addColorStop(1, '#2c2e36');
  } else {
    bez.addColorStop(0, '#e5e7eb');
    bez.addColorStop(0.5, '#ffffff');
    bez.addColorStop(1, '#d1d5db');
  }
  ctx.strokeStyle = bez;
  ctx.lineWidth = Math.max(4, baseR * 0.055);
  ctx.beginPath();
  ctx.arc(cx, cy, baseR, 0, Math.PI * 2);
  ctx.stroke();

  // 60 Swiss baton indices
  const ink = dark ? '#f5f5f7' : '#111111';
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
    const isHour = i % 5 === 0;
    const len = isHour ? baseR * 0.19 : baseR * 0.065;
    const w = isHour ? baseR * 0.052 : baseR * 0.017;
    const outer = baseR * 0.89;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(a);
    ctx.fillStyle = ink;
    ctx.fillRect(outer - len, -w * 0.5, len, w);
    ctx.restore();
  }

  // Swiss brand micro-mark
  ctx.font = '600 ' + Math.round(baseR * 0.085) + 'px -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = dark ? 'rgba(255,255,255,0.42)' : 'rgba(17,17,17,0.42)';
  ctx.fillText('FORMA · SWISS', cx, cy - baseR * 0.34);

  const now = new Date(Date.now() + timeOffset * 1000);
  const ms = now.getMilliseconds();
  const sec = now.getSeconds() + ms / 1000;
  const min = now.getMinutes() + sec / 60;
  const hr = (now.getHours() % 12) + min / 60;

  // Hour hand
  function drawTaperHand(angle, len, tail, wBase, wTip, color) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle - Math.PI * 0.5);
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

  drawTaperHand((hr / 12) * Math.PI * 2, baseR * 0.54, baseR * 0.16, baseR * 0.072, baseR * 0.048, ink);
  drawTaperHand((min / 60) * Math.PI * 2, baseR * 0.78, baseR * 0.18, baseR * 0.056, baseR * 0.034, ink);

  // Iconic red lollipop sweeping second hand
  const secAngle = (sec / 60) * Math.PI * 2 - Math.PI * 0.5;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(secAngle);
  ctx.strokeStyle = rgba(accent, 1);
  ctx.lineWidth = Math.max(1.8, baseR * 0.024);
  ctx.beginPath();
  ctx.moveTo(-baseR * 0.24, 0);
  ctx.lineTo(baseR * 0.64, 0);
  ctx.stroke();

  ctx.fillStyle = rgba(accent, 1);
  ctx.beginPath();
  ctx.arc(baseR * 0.64, 0, baseR * 0.072, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 0, baseR * 0.042, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Subtle digital tabular readout
  const pad2 = (n) => String(Math.floor(n)).padStart(2, '0');
  ctx.font = '500 10px "SF Mono", Menlo, monospace';
  ctx.textAlign = 'center';
  ctx.fillStyle = dark ? 'rgba(255,255,255,0.45)' : 'rgba(17,17,17,0.45)';
  ctx.fillText(pad2(now.getHours()) + ':' + pad2(now.getMinutes()) + ':' + pad2(sec), cx, cy + baseR * 0.42);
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
    summaryZh: '3D 点阵旋转地球仪与发光大圆光弧脉冲网络，实时连接全球关键节点，支持拖拽自转。',
    summaryEn: '3D dotted rotating globe with luminous pulsing great-circle network arcs and interactive orbit.',
    tags: ['空间时钟', '3D 动效', '暗黑质感'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'rotationSpeed', labelZh: '自转速度', labelEn: 'Rotation', type: 'range', defaultValue: 0.8, min: 0.2, max: 2.0, step: 0.1 },
      { key: 'arcs', labelZh: '光弧链路', labelEn: 'Arc Links', type: 'range', defaultValue: 6, min: 2, max: 8, step: 1 },
      { key: 'accent', labelZh: '光弧主色', labelEn: 'Arc Glow', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

// Generate dotted globe nodes with continental clustering heuristic
const globeDots = [];
const N = 340;
const ga = Math.PI * (3 - Math.sqrt(5));
for (let i = 0; i < N; i++) {
  const y = 1 - (i / (N - 1)) * 2;
  const r = Math.sqrt(Math.max(0, 1 - y * y));
  const lon = ga * i;
  const lat = Math.asin(y);
  const land = Math.sin(lon * 2.2) * Math.cos(lat * 2.4) + Math.cos(lon * 3.5 + lat * 1.8) * 0.5 > -0.15;
  globeDots.push([Math.cos(lon) * r, y, Math.sin(lon) * r, land]);
}

const cities = [
  { name: 'SFO', lat: 37.7, lon: -122.4 },
  { name: 'NYC', lat: 40.7, lon: -74.0 },
  { name: 'LON', lat: 51.5, lon: -0.1 },
  { name: 'TYO', lat: 35.7, lon: 139.7 },
  { name: 'SIN', lat: 1.3, lon: 103.8 },
  { name: 'SYD', lat: -33.8, lon: 151.2 },
  { name: 'FRA', lat: 50.1, lon: 8.7 },
];
const links = [[0,1],[1,2],[2,6],[6,4],[4,3],[3,0],[4,5],[2,3]];

function latLonVec(lat, lon) {
  const la = (lat * Math.PI) / 180;
  const lo = (lon * Math.PI) / 180;
  return [Math.cos(la) * Math.cos(lo), -Math.sin(la), Math.cos(la) * Math.sin(lo)];
}
const cityVecs = cities.map((c) => ({ name: c.name, v: latLonVec(c.lat, c.lon) }));

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [56, 189, 248]);
  const rSpd = Number(params.rotationSpeed) || 0.8;
  const arcCount = Math.round(Number(params.arcs) || 6);

  if (idle.idle) {
    sx.set(0.5);
    sy.set(0.45);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt) - 0.5;
  const my = sy.step(dt) - 0.5;

  ctx.fillStyle = dark ? '#05060a' : '#f2f5f9';
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.5;
  const R = Math.min(W, H) * 0.37;
  const rotY = elapsed * 0.38 * rSpd + mx * 3.4;
  const rotX = 0.24 + my * 1.4;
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

  // Atmospheric limb glow
  const atm = ctx.createRadialGradient(cx, cy, R * 0.72, cx, cy, R * 1.24);
  atm.addColorStop(0, rgba(accent, dark ? 0.14 : 0.1));
  atm.addColorStop(0.7, rgba(accent, dark ? 0.08 : 0.05));
  atm.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = atm;
  ctx.beginPath();
  ctx.arc(cx, cy, R * 1.24, 0, Math.PI * 2);
  ctx.fill();

  // Base globe disc
  ctx.fillStyle = dark ? '#090d16' : '#e6eef8';
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = rgba(accent, dark ? 0.28 : 0.35);
  ctx.lineWidth = 1;
  ctx.stroke();

  // Dotted globe surface
  for (let i = 0; i < globeDots.length; i++) {
    const d = globeDots[i];
    const p = proj(d, 0);
    const front = FORMA.clamp((p.z + R) / (R * 2), 0, 1);
    if (p.z < -R * 0.25) continue;
    const a = (d[3] ? 0.22 + front * 0.65 : 0.08 + front * 0.18);
    ctx.fillStyle = dark
      ? (d[3] ? rgba(accent, a) : 'rgba(255,255,255,' + a.toFixed(3) + ')')
      : (d[3] ? rgba(accent, a * 0.9) : 'rgba(15,23,42,' + (a * 0.5).toFixed(3) + ')');
    ctx.beginPath();
    ctx.arc(p.x, p.y, d[3] ? 1.55 : 0.95, 0, Math.PI * 2);
    ctx.fill();
  }

  // Great-circle network arcs & traveling pulses
  const useLinks = links.slice(0, Math.min(arcCount, links.length));
  for (let l = 0; l < useLinks.length; l++) {
    const aVec = cityVecs[useLinks[l][0]].v;
    const bVec = cityVecs[useLinks[l][1]].v;
    const steps = 28;
    const pts = [];
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      let vx = aVec[0] * (1 - t) + bVec[0] * t;
      let vy = aVec[1] * (1 - t) + bVec[1] * t;
      let vz = aVec[2] * (1 - t) + bVec[2] * t;
      const len = Math.hypot(vx, vy, vz) || 1;
      const alt = Math.sin(t * Math.PI) * 0.22;
      pts.push(proj([vx / len, vy / len, vz / len], alt));
    }

    ctx.beginPath();
    let started = false;
    for (let s = 0; s <= steps; s++) {
      if (pts[s].z > -R * 0.15) {
        if (!started) { ctx.moveTo(pts[s].x, pts[s].y); started = true; }
        else ctx.lineTo(pts[s].x, pts[s].y);
      } else {
        started = false;
      }
    }
    ctx.strokeStyle = rgba(accent, dark ? 0.55 : 0.65);
    ctx.lineWidth = 1.25;
    ctx.stroke();

    // Traveling data pulse packet
    const pIdx = Math.floor(((elapsed * 0.65 + l * 0.27) % 1) * steps);
    const pkt = pts[pIdx];
    if (pkt && pkt.z > -R * 0.05) {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(pkt.x, pkt.y, 2.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = rgba(accent, 0.45);
      ctx.beginPath();
      ctx.arc(pkt.x, pkt.y, 6, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // City pins
  ctx.font = '600 9px "SF Mono", Menlo, monospace';
  for (let i = 0; i < cityVecs.length; i++) {
    const p = proj(cityVecs[i].v, 0.01);
    if (p.z < 0) continue;
    const pulse = (elapsed * 1.4 + i * 0.4) % 1;
    ctx.strokeStyle = rgba(accent, (1 - pulse) * 0.75);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 2 + pulse * 8, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = dark ? '#ffffff' : rgba(accent, 1);
    ctx.beginPath();
    ctx.arc(p.x, p.y, 2.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = dark ? 'rgba(255,255,255,0.75)' : 'rgba(15,23,42,0.75)';
    ctx.fillText(cityVecs[i].name, p.x + 6, p.y + 3);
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
    summaryZh: '可滑动的半圆日照轨迹实时驱动中央建筑卡片的多层柔和阴影旋转与拉伸。',
    summaryEn: 'Scrubbable sun path arc dynamically rotating realistic soft shadows on a sculpted monolith card.',
    tags: ['空间时钟', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'shadowDepth', labelZh: '阴影长度', labelEn: 'Shadow Length', type: 'range', defaultValue: 1.2, min: 0.5, max: 2.0, step: 0.1 },
      { key: 'autoSpeed', labelZh: '日行速率', labelEn: 'Orbit Speed', type: 'range', defaultValue: 0.9, min: 0.3, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '日光主色', labelEn: 'Solar Color', type: 'color', defaultValue: '#f59e0b' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const sunS = new FORMA.Spring(0.35, { stiffness: 110, damping: 18 });

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [245, 158, 11]);
  const sDepth = Number(params.shadowDepth) || 1.2;
  const spd = Number(params.autoSpeed) || 0.9;

  if (idle.idle) {
    sunS.set(0.5 + Math.sin(elapsed * 0.55 * spd) * 0.42);
  } else {
    sunS.set(FORMA.clamp((ptr.x - 0.12) / 0.76, 0.04, 0.96));
  }
  const t = sunS.step(dt); // 0 = sunrise, 0.5 = noon, 1 = sunset
  const angle = Math.PI - t * Math.PI; // PI -> 0
  const elev = Math.sin(t * Math.PI); // 0..1

  // Sky / tabletop ambient gradient
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  if (dark) {
    bg.addColorStop(0, '#090b12');
    bg.addColorStop(1, '#11141e');
  } else {
    const warm = 1 - elev;
    bg.addColorStop(0, 'rgb(' + Math.round(244 + warm * 8) + ',' + Math.round(244 - warm * 6) + ',' + Math.round(246 - warm * 14) + ')');
    bg.addColorStop(1, '#eceef2');
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const arcCy = H * 0.68;
  const arcR = Math.min(W * 0.37, H * 0.5);
  const sunX = cx + Math.cos(angle) * arcR;
  const sunY = arcCy - Math.sin(angle) * arcR;

  // Dashed solar trajectory arc
  ctx.save();
  ctx.setLineDash([4, 5]);
  ctx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(17,24,39,0.14)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(cx, arcCy, arcR, Math.PI, 0, false);
  ctx.stroke();
  ctx.restore();

  // Active traveled arc
  ctx.strokeStyle = rgba(accent, 0.75);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, arcCy, arcR, Math.PI, Math.PI + t * Math.PI, false);
  ctx.stroke();

  // Horizon ticks
  ctx.font = '500 10px "SF Mono", Menlo, monospace';
  ctx.fillStyle = dark ? 'rgba(255,255,255,0.42)' : 'rgba(17,24,39,0.42)';
  ctx.textAlign = 'center';
  ctx.fillText('06:00', cx - arcR, arcCy + 16);
  ctx.fillText('18:00', cx + arcR, arcCy + 16);

  // Glowing sun orb
  const sg = ctx.createRadialGradient(sunX, sunY, 2, sunX, sunY, 34);
  sg.addColorStop(0, '#ffffff');
  sg.addColorStop(0.28, rgba(accent, 0.92));
  sg.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = sg;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 34, 0, Math.PI * 2);
  ctx.fill();

  // Monolith card casting real-time dynamic shadow opposite sun
  const cardW = 148, cardH = 88;
  const cardX = cx - cardW * 0.5;
  const cardY = arcCy - cardH * 0.52;
  const dx = cx - sunX;
  const dy = (arcCy - 10) - sunY;
  const shX = (dx / arcR) * 34 * sDepth * (1.25 - elev * 0.55);
  const shY = Math.max(8, (dy / arcR) * 28 * sDepth + 10);

  // Multi-layered soft cast shadow
  ctx.save();
  ctx.shadowColor = dark ? 'rgba(0,0,0,0.75)' : 'rgba(15,23,42,' + (0.14 + (1 - elev) * 0.1).toFixed(3) + ')';
  ctx.shadowBlur = 18 + (1 - elev) * 18;
  ctx.shadowOffsetX = shX;
  ctx.shadowOffsetY = shY;
  ctx.fillStyle = dark ? '#181a21' : '#ffffff';
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, cardH, 16);
  ctx.fill();
  ctx.restore();

  // Directional solar rim highlight on sun-facing side
  const rimG = ctx.createLinearGradient(sunX, sunY, cx + shX * 2, arcCy + shY * 2);
  rimG.addColorStop(0, rgba(accent, dark ? 0.55 : 0.45));
  rimG.addColorStop(0.5, dark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)');
  rimG.addColorStop(1, dark ? 'rgba(0,0,0,0.4)' : 'rgba(0,0,0,0.12)');
  ctx.strokeStyle = rimG;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, cardH, 16);
  ctx.stroke();

  // Telemetry inside monolith
  const hourVal = 6 + t * 12;
  const hh = String(Math.floor(hourVal)).padStart(2, '0');
  const mm = String(Math.floor((hourVal % 1) * 60)).padStart(2, '0');
  const deg = Math.round(elev * 72);
  ctx.fillStyle = dark ? '#f5f5f7' : '#111111';
  ctx.font = '600 22px -apple-system, sans-serif';
  ctx.fillText(hh + ':' + mm, cx, cardY + 42);
  ctx.fillStyle = dark ? 'rgba(255,255,255,0.52)' : 'rgba(17,24,39,0.52)';
  ctx.font = '500 10px "SF Mono", Menlo, monospace';
  ctx.fillText('SOLAR ALT · ' + deg + '°', cx, cardY + 64);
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
    summaryZh: '旋度噪声流体风场粒子流线优雅掠过极坐标气象雷达盘，悬停注入局部气旋。',
    summaryEn: 'Curl-noise wind streamlines sweeping gracefully across a polar radar dial with cursor vortex.',
    tags: ['空间时钟', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'particles', labelZh: '流线粒子', labelEn: 'Particles', type: 'range', defaultValue: 150, min: 70, max: 230, step: 10 },
      { key: 'windSpeed', labelZh: '风速倍率', labelEn: 'Wind Speed', type: 'range', defaultValue: 1.1, min: 0.4, max: 2.2, step: 0.1 },
      { key: 'accent', labelZh: '流线光色', labelEn: 'Stream Color', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
let pts = [];

function spawn(p, cx, cy, R) {
  const a = Math.random() * Math.PI * 2;
  const r = Math.sqrt(Math.random()) * R * 0.96;
  p.x = cx + Math.cos(a) * r;
  p.y = cy + Math.sin(a) * r;
  p.px = p.x;
  p.py = p.y;
  p.life = 0.6 + Math.random() * 1.4;
  p.age = 0;
}

function ensurePts(n, cx, cy, R) {
  while (pts.length < n) { const p = {}; spawn(p, cx, cy, R); pts.push(p); }
  if (pts.length > n) pts.length = n;
}

let firstFrame = true;
FORMA.onUpdate((u) => { if (u.reason === 'theme') firstFrame = true; });

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [56, 189, 248]);
  const n = Math.round(Number(params.particles) || 150);
  const wSpd = Number(params.windSpeed) || 1.1;

  const cx = W * 0.5;
  const cy = H * 0.5;
  const R = Math.min(W, H) * 0.41;
  ensurePts(n, cx, cy, R);

  if (idle.idle) {
    sx.set(0.5 + Math.cos(elapsed * 0.65) * 0.2);
    sy.set(0.5 + Math.sin(elapsed * 0.52) * 0.2);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const vx = sx.step(dt) * W;
  const vy = sy.step(dt) * H;

  // Motion trail fade
  if (firstFrame) {
    ctx.fillStyle = dark ? '#05060a' : '#f3f6fa';
    ctx.fillRect(0, 0, W, H);
    firstFrame = false;
  } else {
    ctx.fillStyle = dark ? 'rgba(5, 6, 10, 0.16)' : 'rgba(243, 246, 250, 0.2)';
    ctx.fillRect(0, 0, W, H);
  }

  // Polar radar rings & crosshairs
  ctx.save();
  ctx.strokeStyle = dark ? 'rgba(255,255,255,0.09)' : 'rgba(15,23,42,0.09)';
  ctx.lineWidth = 1;
  for (let k = 1; k <= 3; k++) {
    ctx.beginPath();
    ctx.arc(cx, cy, (R * k) / 3, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(cx - R, cy); ctx.lineTo(cx + R, cy);
  ctx.moveTo(cx, cy - R); ctx.lineTo(cx, cy + R);
  ctx.stroke();

  // Radar sweep arm
  const sweep = (elapsed * 0.85) % (Math.PI * 2);
  ctx.strokeStyle = rgba(accent, 0.35);
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(sweep) * R, cy + Math.sin(sweep) * R);
  ctx.stroke();

  // Cardinal labels
  ctx.font = '600 9px "SF Mono", Menlo, monospace';
  ctx.fillStyle = dark ? 'rgba(255,255,255,0.45)' : 'rgba(15,23,42,0.48)';
  ctx.textAlign = 'center';
  ctx.fillText('N', cx, cy - R - 6);
  ctx.fillText('S', cx, cy + R + 13);
  ctx.fillText('W', cx - R - 11, cy + 3);
  ctx.fillText('E', cx + R + 11, cy + 3);

  // Clip particles inside radar circle
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.clip();

  const h = Math.min(dt, 0.032);
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    p.px = p.x;
    p.py = p.y;
    p.age += h;

    // Smooth curl-like wind vector field
    const nx = (p.x - cx) * 0.014;
    const ny = (p.y - cy) * 0.014;
    let fx = Math.cos(ny * 2.2 + elapsed * 0.6) + 0.65;
    let fy = Math.sin(nx * 2.2 - elapsed * 0.5) - 0.25;

    // Pointer cyclone injection
    const dx = p.x - vx;
    const dy = p.y - vy;
    const dist = Math.hypot(dx, dy) || 1;
    if (dist < 90) {
      const swirl = (1 - dist / 90) * 2.2;
      fx += (-dy / dist) * swirl;
      fy += (dx / dist) * swirl;
    }

    p.x += fx * 64 * wSpd * h;
    p.y += fy * 64 * wSpd * h;

    const fade = Math.sin(FORMA.clamp(p.age / p.life, 0, 1) * Math.PI);
    ctx.strokeStyle = rgba(accent, fade * (dark ? 0.85 : 0.78));
    ctx.lineWidth = 1.45;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(p.px, p.py);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();

    if (p.age > p.life || Math.hypot(p.x - cx, p.y - cy) > R * 1.02) {
      spawn(p, cx, cy, R);
    }
  }
  ctx.restore();

  // Live telemetry readout
  const kt = Math.round((16 + Math.sin(elapsed * 0.8) * 3) * wSpd);
  ctx.font = '500 10px "SF Mono", Menlo, monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = rgba(accent, 0.85);
  ctx.fillText('WIND ' + kt + ' KT · 312° NW', 16, 22);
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
    summaryZh: '航空级人工地平线俯仰横滚仪搭配顶部滚动航向刻度条，弹簧阻尼响应指针姿态。',
    summaryEn: 'Artificial-horizon pitch and roll instrument paired with a scrolling degree heading compass tape.',
    tags: ['空间时钟', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'sensitivity', labelZh: '姿态灵敏度', labelEn: 'Sensitivity', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.0, step: 0.1 },
      { key: 'damping', labelZh: '陀螺阻尼', labelEn: 'Damping', type: 'range', defaultValue: 20, min: 10, max: 36, step: 2 },
      { key: 'accent', labelZh: '仪表面色', labelEn: 'HUD Color', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
const rollS = new FORMA.Spring(0, { stiffness: 140, damping: 20 });
const pitchS = new FORMA.Spring(0, { stiffness: 140, damping: 20 });
const hdgS = new FORMA.Spring(42, { stiffness: 90, damping: 18 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  const d = Number(params.damping) || 20;
  rollS.damping = d;
  pitchS.damping = d;
});

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [56, 189, 248]);
  const sens = Number(params.sensitivity) || 1.0;

  if (idle.idle) {
    rollS.set(Math.sin(elapsed * 0.72) * 16 * sens);
    pitchS.set(Math.cos(elapsed * 0.56) * 10 * sens);
    hdgS.set((elapsed * 18) % 360);
  } else {
    rollS.set((ptr.x - 0.5) * 44 * sens);
    pitchS.set((0.5 - ptr.y) * 28 * sens);
    hdgS.set(((ptr.x * 240) + elapsed * 6) % 360);
  }
  const roll = rollS.step(dt);
  const pitch = pitchS.step(dt);
  const hdg = ((hdgS.step(dt) % 360) + 360) % 360;

  ctx.fillStyle = dark ? '#050609' : '#eef2f6';
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.56;
  const R = Math.min(W, H) * 0.34;

  // Top scrolling compass heading tape
  const tapeW = Math.min(W * 0.78, 380);
  const tapeY = 34;
  const tapeX = cx - tapeW * 0.5;
  ctx.save();
  ctx.fillStyle = dark ? 'rgba(20,22,28,0.88)' : 'rgba(255,255,255,0.88)';
  ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(tapeX, tapeY - 16, tapeW, 32, 10);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.roundRect(tapeX + 2, tapeY - 15, tapeW - 4, 30, 9);
  ctx.clip();

  const pxPerDeg = 3.2;
  const cards = { 0: 'N', 45: 'NE', 90: 'E', 135: 'SE', 180: 'S', 225: 'SW', 270: 'W', 315: 'NW' };
  const startDeg = Math.floor(hdg - tapeW / (2 * pxPerDeg) - 5);
  const endDeg = Math.ceil(hdg + tapeW / (2 * pxPerDeg) + 5);
  ctx.textAlign = 'center';

  for (let d = startDeg; d <= endDeg; d += 5) {
    const x = cx + (d - hdg) * pxPerDeg;
    const norm = ((d % 360) + 360) % 360;
    const major = norm % 15 === 0;
    ctx.strokeStyle = major ? (dark ? 'rgba(255,255,255,0.55)' : 'rgba(17,24,39,0.55)') : (dark ? 'rgba(255,255,255,0.2)' : 'rgba(17,24,39,0.2)');
    ctx.beginPath();
    ctx.moveTo(x, tapeY + 14);
    ctx.lineTo(x, tapeY + (major ? 4 : 9));
    ctx.stroke();

    if (major) {
      const label = cards[norm] || String(norm).padStart(3, '0');
      ctx.font = cards[norm] ? '700 10px "SF Mono", Menlo, monospace' : '500 9px "SF Mono", Menlo, monospace';
      ctx.fillStyle = cards[norm] ? rgba(accent, 1) : (dark ? 'rgba(255,255,255,0.68)' : 'rgba(17,24,39,0.68)');
      ctx.fillText(label, x, tapeY - 1);
    }
  }
  ctx.restore();

  // Center heading caret
  ctx.fillStyle = rgba(accent, 1);
  ctx.beginPath();
  ctx.moveTo(cx, tapeY + 16);
  ctx.lineTo(cx - 5, tapeY + 23);
  ctx.lineTo(cx + 5, tapeY + 23);
  ctx.closePath();
  ctx.fill();

  // Artificial Horizon Dial
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.clip();

  ctx.translate(cx, cy);
  ctx.rotate((-roll * Math.PI) / 180);
  const pitchPx = pitch * 3.2;

  // Sky / Ground split
  const skyG = ctx.createLinearGradient(0, -R * 1.4, 0, pitchPx);
  skyG.addColorStop(0, dark ? '#0a2540' : '#bae6fd');
  skyG.addColorStop(1, dark ? '#123a5e' : '#e0f2fe');
  ctx.fillStyle = skyG;
  ctx.fillRect(-R * 1.6, -R * 1.6, R * 3.2, R * 1.6 + pitchPx);

  const gndG = ctx.createLinearGradient(0, pitchPx, 0, R * 1.4);
  gndG.addColorStop(0, dark ? '#1d1916' : '#d6cfc7');
  gndG.addColorStop(1, dark ? '#0e0c0a' : '#b8b0a6');
  ctx.fillStyle = gndG;
  ctx.fillRect(-R * 1.6, pitchPx, R * 3.2, R * 1.6 - pitchPx);

  // Horizon line
  ctx.strokeStyle = dark ? 'rgba(255,255,255,0.88)' : 'rgba(15,23,42,0.82)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-R * 1.4, pitchPx);
  ctx.lineTo(R * 1.4, pitchPx);
  ctx.stroke();

  // Pitch ladder ticks (-20..+20)
  ctx.font = '500 9px "SF Mono", Menlo, monospace';
  ctx.fillStyle = dark ? 'rgba(255,255,255,0.72)' : 'rgba(15,23,42,0.72)';
  for (let p = -20; p <= 20; p += 10) {
    if (p === 0) continue;
    const py = pitchPx - p * 3.2;
    const half = 24;
    ctx.strokeStyle = dark ? 'rgba(255,255,255,0.55)' : 'rgba(15,23,42,0.55)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(-half, py); ctx.lineTo(-8, py);
    ctx.moveTo(8, py); ctx.lineTo(half, py);
    ctx.stroke();
    ctx.textAlign = 'right';
    ctx.fillText(String(Math.abs(p)), -half - 5, py + 3);
  }
  ctx.restore();

  // Dial bezel ring
  ctx.strokeStyle = dark ? 'rgba(255,255,255,0.2)' : 'rgba(15,23,42,0.18)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.stroke();

  // Fixed aircraft center reticle
  ctx.strokeStyle = rgba(accent, 1);
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - 28, cy); ctx.lineTo(cx - 9, cy); ctx.lineTo(cx - 9, cy + 6);
  ctx.moveTo(cx + 28, cy); ctx.lineTo(cx + 9, cy); ctx.lineTo(cx + 9, cy + 6);
  ctx.stroke();
  ctx.fillStyle = rgba(accent, 1);
  ctx.beginPath();
  ctx.arc(cx, cy, 2.5, 0, Math.PI * 2);
  ctx.fill();

  // Bottom HUD readout
  ctx.font = '500 10px "SF Mono", Menlo, monospace';
  ctx.textAlign = 'center';
  ctx.fillStyle = dark ? 'rgba(255,255,255,0.68)' : 'rgba(15,23,42,0.72)';
  ctx.fillText(
    'HDG ' + String(Math.round(hdg)).padStart(3, '0') + '° · PITCH ' + (pitch >= 0 ? '+' : '') + pitch.toFixed(1) + '° · ROLL ' + (roll >= 0 ? '+' : '') + roll.toFixed(1) + '°',
    cx,
    H - 12
  );
});
`,
  },

  // 78. motion-timezone-slider
  {
    slug: 'motion-timezone-slider',
    section: 'motion',
    group: '3d-ambient',
    titleZh: '跨时区昼夜晨昏线滑块',
    titleEn: 'Cross-Timezone Day-Night Terminator',
    summaryZh: '拖动 UTC 偏移量实时平移正弦晨昏线曲线，同步更新全球 5 大城市昼夜状态与当地时间。',
    summaryEn: 'Scrubbing UTC offset shifts a sinusoidal day-night terminator curve across world city markers.',
    tags: ['空间时钟', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'declination', labelZh: '太阳赤纬角', labelEn: 'Declination', type: 'range', defaultValue: 15, min: -23, max: 23, step: 1, unit: '°' },
      { key: 'autoDrift', labelZh: '时间漂移', labelEn: 'Drift Speed', type: 'range', defaultValue: 0.8, min: 0.2, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '晨昏光带', labelEn: 'Twilight Tint', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const utcS = new FORMA.Spring(14, { stiffness: 120, damping: 20 });

const cities = [
  { code: 'SFO', lon: -122, lat: 37, tz: -8, labelDy: -9 },
  { code: 'NYC', lon: -74, lat: 40, tz: -5, labelDy: -9 },
  { code: 'LON', lon: 0, lat: 51, tz: 0, labelDy: -9 },
  { code: 'SHA', lon: 121, lat: 31, tz: 8, labelDy: 15 },
  { code: 'TYO', lon: 139, lat: 35, tz: 9, labelDy: -9 },
];

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [56, 189, 248]);
  const decl = Number(params.declination ?? 15);
  const drift = Number(params.autoDrift) || 0.8;

  if (idle.idle) {
    utcS.set((elapsed * 1.6 * drift + 8) % 24);
  } else {
    utcS.set(FORMA.clamp((ptr.x - 0.08) / 0.84, 0, 1) * 24);
  }
  const utc = utcS.step(dt);

  ctx.fillStyle = dark ? '#06080f' : '#eef2f7';
  ctx.fillRect(0, 0, W, H);

  const mapX = W * 0.06, mapY = H * 0.12;
  const mapW = W * 0.88, mapH = H * 0.62;

  // Map card frame
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(mapX, mapY, mapW, mapH, 16);
  ctx.fillStyle = dark ? '#0c1220' : '#ffffff';
  ctx.fill();
  ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.1)';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.clip();

  // Subtle world dot-matrix grid
  const cols = 36, rows = 16;
  for (let r = 0; r < rows; r++) {
    const lat = 75 - (r / (rows - 1)) * 150;
    const py = mapY + ((90 - lat) / 180) * mapH;
    for (let c = 0; c < cols; c++) {
      const lon = -180 + (c / (cols - 1)) * 360;
      const px = mapX + ((lon + 180) / 360) * mapW;
      const land = Math.sin((lon + 30) * 0.035) * Math.cos((lat - 15) * 0.045) + Math.cos(lon * 0.06 - lat * 0.03) * 0.4 > 0.05;
      if (!land) continue;
      ctx.fillStyle = dark ? 'rgba(180,205,235,0.22)' : 'rgba(15,23,42,0.16)';
      ctx.beginPath();
      ctx.arc(px, py, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Solar terminator curve
  const subSolarLon = (12 - utc) * 15; // degrees
  const declRad = (decl * Math.PI) / 180;
  const termPts = [];
  const steps = 96;
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const lon = -180 + u * 360;
    const dLon = ((lon - subSolarLon) * Math.PI) / 180;
    const tanDec = Math.tan(declRad);
    const latRad = Math.atan(-Math.cos(dLon) / (Math.abs(tanDec) < 0.03 ? 0.03 : tanDec));
    const lat = (latRad * 180) / Math.PI;
    termPts.push([mapX + u * mapW, mapY + ((90 - lat) / 180) * mapH]);
  }

  // Night side shaded region
  ctx.beginPath();
  ctx.moveTo(termPts[0][0], termPts[0][1]);
  for (let i = 1; i <= steps; i++) ctx.lineTo(termPts[i][0], termPts[i][1]);
  const nightBottom = decl >= 0 ? mapY + mapH : mapY;
  ctx.lineTo(mapX + mapW, nightBottom);
  ctx.lineTo(mapX, nightBottom);
  ctx.closePath();
  ctx.fillStyle = dark ? 'rgba(2, 4, 12, 0.56)' : 'rgba(15, 23, 42, 0.16)';
  ctx.fill();

  // Golden-sapphire terminator twilight stroke
  ctx.beginPath();
  ctx.moveTo(termPts[0][0], termPts[0][1]);
  for (let i = 1; i <= steps; i++) ctx.lineTo(termPts[i][0], termPts[i][1]);
  ctx.strokeStyle = rgba(accent, 0.85);
  ctx.lineWidth = 2;
  ctx.stroke();

  // Sub-solar noon sun dot
  const sunLonNorm = (((subSolarLon + 180) % 360) + 360) % 360;
  const sunPx = mapX + (sunLonNorm / 360) * mapW;
  const sunPy = mapY + ((90 - decl) / 180) * mapH;
  const sg = ctx.createRadialGradient(sunPx, sunPy, 1, sunPx, sunPy, 22);
  sg.addColorStop(0, 'rgba(255,245,200,0.95)');
  sg.addColorStop(0.4, 'rgba(251,191,36,0.55)');
  sg.addColorStop(1, 'rgba(251,191,36,0)');
  ctx.fillStyle = sg;
  ctx.beginPath();
  ctx.arc(sunPx, sunPy, 22, 0, Math.PI * 2);
  ctx.fill();

  // World city markers with live local clock
  ctx.font = '600 9px "SF Mono", Menlo, monospace';
  for (const c of cities) {
    const px = mapX + ((c.lon + 180) / 360) * mapW;
    const py = mapY + ((90 - c.lat) / 180) * mapH;
    const localH = ((utc + c.tz) % 24 + 24) % 24;
    const isDay = localH >= 6 && localH < 18;
    const hh = String(Math.floor(localH)).padStart(2, '0');
    const mm = String(Math.floor((localH % 1) * 60)).padStart(2, '0');

    ctx.fillStyle = isDay ? '#fbbf24' : rgba(accent, 1);
    ctx.beginPath();
    ctx.arc(px, py, 3.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = dark ? 'rgba(245,245,247,0.88)' : 'rgba(15,23,42,0.86)';
    ctx.textAlign = 'center';
    ctx.fillText(c.code + ' ' + hh + ':' + mm, px, py + c.labelDy);
  }
  ctx.restore();

  // Interactive UTC Scrub Bar
  const barX = mapX + 12, barW = mapW - 24, barY = H * 0.85;
  ctx.fillStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.12)';
  ctx.beginPath();
  ctx.roundRect(barX, barY - 3, barW, 6, 3);
  ctx.fill();

  const thumbX = barX + (utc / 24) * barW;
  ctx.fillStyle = rgba(accent, 0.9);
  ctx.beginPath();
  ctx.roundRect(barX, barY - 3, thumbX - barX, 6, 3);
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = rgba(accent, 1);
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(thumbX, barY, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  const uh = String(Math.floor(utc)).padStart(2, '0');
  const um = String(Math.floor((utc % 1) * 60)).padStart(2, '0');
  ctx.font = '600 10px "SF Mono", Menlo, monospace';
  ctx.textAlign = 'center';
  ctx.fillStyle = dark ? 'rgba(255,255,255,0.75)' : 'rgba(15,23,42,0.78)';
  ctx.fillText('UTC ' + uh + ':' + um + ' · DRAG TO SCRUB SOLAR TERMINATOR', W * 0.5, barY + 22);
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
    summaryZh: '雕刻感旋转 3D 光学玻璃晶碑纪念徽章，带色散棱边折射与内部焦散光核。',
    summaryEn: 'Sculpted rotating 3D optical glass monolith showcase badge with crisp chromatic edge refraction.',
    tags: ['3D 动效', '光学材质', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'facets', labelZh: '晶面棱数', labelEn: 'Facets', type: 'range', defaultValue: 6, min: 4, max: 8, step: 1 },
      { key: 'dispersion', labelZh: '色散折射', labelEn: 'Dispersion', type: 'range', defaultValue: 1.2, min: 0.4, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '晶碑光色', labelEn: 'Prism Accent', type: 'color', defaultValue: '#38bdf8' },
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
  const facets = Math.round(Number(params.facets) || 6);
  const disp = Number(params.dispersion) || 1.2;

  if (idle.idle) {
    sx.set(0.5 + Math.sin(elapsed * 0.55) * 0.2);
    sy.set(0.5 + Math.cos(elapsed * 0.44) * 0.14);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt) - 0.5;
  const my = sy.step(dt) - 0.5;
  ptr.pulse = Math.max(0, ptr.pulse - dt * 1.8);

  ctx.fillStyle = dark ? '#050507' : '#f3f5f9';
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.47;
  const scale = Math.min(W, H) / 338;
  const rx = 0.22 + my * 1.1;
  const ry = elapsed * 0.65 + mx * 3.0;
  const fov = 460;

  // Pedestal floor glow ring
  const floorY = cy + 114 * scale;
  const pg = ctx.createRadialGradient(cx, floorY, 4, cx, floorY, 96 * scale);
  pg.addColorStop(0, rgba(accent, dark ? 0.34 : 0.22));
  pg.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = pg;
  ctx.save();
  ctx.translate(cx, floorY);
  ctx.scale(1, 0.26);
  ctx.beginPath();
  ctx.arc(0, 0, 96 * scale, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Build beveled 3D crystal monolith vertices: top apex, upper ring, lower ring, bottom apex
  const rMid = 56 * scale;
  const hBody = 68 * scale;
  const hTip = 104 * scale;
  const bob = Math.sin(elapsed * 1.8) * 5 * scale;

  const cX = Math.cos(rx), sX = Math.sin(rx);
  const cY = Math.cos(ry), sY = Math.sin(ry);
  function proj(x, y, z) {
    const x1 = x * cY + z * sY;
    const z1 = -x * sY + z * cY;
    const y2 = y * cX - z1 * sX;
    const z2 = y * sX + z1 * cX;
    const p = fov / (fov + z2 + 180);
    return { x: cx + x1 * p, y: cy + bob + y2 * p, z: z2 };
  }

  const topApex = proj(0, -hTip, 0);
  const botApex = proj(0, hTip, 0);
  const upRing = [];
  const loRing = [];
  for (let i = 0; i < facets; i++) {
    const a = (i / facets) * Math.PI * 2;
    const x = Math.cos(a) * rMid;
    const z = Math.sin(a) * rMid * 0.72;
    upRing.push(proj(x, -hBody, z));
    loRing.push(proj(x, hBody, z));
  }

  // Internal caustic core
  const cg = ctx.createRadialGradient(cx, cy + bob, 2, cx, cy + bob, 64 * scale);
  cg.addColorStop(0, dark ? 'rgba(255,255,255,0.42)' : rgba(accent, 0.35));
  cg.addColorStop(0.5, rgba(accent, dark ? 0.25 : 0.16));
  cg.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = cg;
  ctx.beginPath();
  ctx.arc(cx, cy + bob, 64 * scale, 0, Math.PI * 2);
  ctx.fill();

  const faces = [];
  for (let i = 0; i < facets; i++) {
    const j = (i + 1) % facets;
    // Upper crown facet
    faces.push({ pts: [topApex, upRing[i], upRing[j]], kind: 'cap', idx: i });
    // Main monolith body facet
    faces.push({ pts: [upRing[i], upRing[j], loRing[j], loRing[i]], kind: 'body', idx: i });
    // Lower pavilion facet
    faces.push({ pts: [botApex, loRing[j], loRing[i]], kind: 'cap', idx: i });
  }

  for (const f of faces) {
    let zSum = 0;
    for (const p of f.pts) zSum += p.z;
    f.z = zSum / f.pts.length;
  }
  faces.sort((a, b) => b.z - a.z);

  for (const f of faces) {
    const front = FORMA.clamp((-f.z + rMid) / (rMid * 2), 0, 1);
    const spec = Math.pow(front, 2.2) * disp + ptr.pulse * 0.45;
    ctx.beginPath();
    ctx.moveTo(f.pts[0].x, f.pts[0].y);
    for (let k = 1; k < f.pts.length; k++) ctx.lineTo(f.pts[k].x, f.pts[k].y);
    ctx.closePath();

    const p0 = f.pts[0], p2 = f.pts[Math.min(2, f.pts.length - 1)];
    const fg = ctx.createLinearGradient(p0.x, p0.y, p2.x, p2.y);
    const sec = f.idx % 2 === 0 ? [129, 140, 248] : accent;
    if (dark) {
      fg.addColorStop(0, 'rgba(255,255,255,' + Math.min(0.45, 0.05 + spec * 0.24).toFixed(3) + ')');
      fg.addColorStop(0.5, rgba(sec, 0.07 + front * 0.22));
      fg.addColorStop(1, rgba(accent, 0.04 + front * 0.14));
    } else {
      fg.addColorStop(0, 'rgba(255,255,255,' + Math.min(0.88, 0.35 + spec * 0.4).toFixed(3) + ')');
      fg.addColorStop(0.55, rgba(sec, 0.12 + front * 0.22));
      fg.addColorStop(1, rgba(accent, 0.06 + front * 0.16));
    }
    ctx.fillStyle = fg;
    ctx.fill();

    // Chromatic dispersion edge refraction
    ctx.strokeStyle = dark
      ? 'rgba(' + Math.round(FORMA.lerp(accent[0], 255, front * 0.72)) + ',' + Math.round(FORMA.lerp(accent[1], 255, front * 0.72)) + ',255,' + (0.24 + front * 0.72).toFixed(3) + ')'
      : rgba(accent, 0.28 + front * 0.65);
    ctx.lineWidth = 0.9 + front * 1.1;
    ctx.stroke();
  }

  // Micro-engraving badge caption
  ctx.font = '600 10px "SF Mono", Menlo, monospace';
  ctx.textAlign = 'center';
  ctx.fillStyle = dark ? 'rgba(255,255,255,0.62)' : 'rgba(15,23,42,0.62)';
  ctx.fillText('FORMA · EDITION 01 · OPTICAL MONOLITH', cx, H - 14);
});
`,
  },
];
