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

const WEBGL_BOOT = `
const canvas = document.getElementById('cv');
const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, premultipliedAlpha: false });
let W = 540, H = 338, DPR = 1;
function resizeGL() {
  const rect = stage.getBoundingClientRect();
  W = Math.max(1, rect.width || 540);
  H = Math.max(1, rect.height || 338);
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(W * DPR);
  canvas.height = Math.round(H * DPR);
  if (gl) gl.viewport(0, 0, canvas.width, canvas.height);
}
resizeGL();
if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resizeGL).observe(stage);
window.addEventListener('resize', resizeGL);

function hexRgb01(hex, fallback) {
  const s = typeof hex === 'string' ? hex.replace('#', '').trim() : '';
  if (s.length === 6) {
    const n = parseInt(s, 16);
    if (!Number.isNaN(n)) return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }
  return fallback || [0.22, 0.74, 0.97];
}

function buildQuadProgram(fsSource) {
  if (!gl) return null;
  const vsSource = \`#version 300 es
  in vec2 aPos;
  out vec2 vUv;
  void main() {
    vUv = aPos * 0.5 + 0.5;
    gl_Position = vec4(aPos, 0.0, 1.0);
  }\`;
  function compile(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.error(gl.getShaderInfoLog(sh));
      return null;
    }
    return sh;
  }
  const vs = compile(gl.VERTEX_SHADER, vsSource);
  const fs = compile(gl.FRAGMENT_SHADER, fsSource);
  if (!vs || !fs) return null;
  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.error(gl.getProgramInfoLog(prog));
    return null;
  }
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'aPos');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  return { prog, vao };
}

const idle = FORMA.createIdleController(stage, 2200);
const ptr = { x: 0.5, y: 0.5, px: 270, py: 169, down: false, pulse: 0 };
const sx = new FORMA.Spring(0.5, { stiffness: 140, damping: 18 });
const sy = new FORMA.Spring(0.5, { stiffness: 140, damping: 18 });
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
  const cyan = [148, 224, 255];
  const ringCount = Math.round(Number(params.rings) || 3);
  const res = Number(params.resonance) || 1.0;

  if (idle.idle) {
    sx.set(0.5 + Math.sin(elapsed * 0.62) * 0.18);
    sy.set(0.5 + Math.cos(elapsed * 0.48) * 0.15);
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
  const coreR = minD * 0.072 * (1 + 0.03 * Math.sin(elapsed * 2.4 * res) + ptr.pulse * 0.12);
  const fov = minD * 1.55;
  const t = elapsed * res;

  // Tight, clean radial sapphire atmosphere behind the core
  const aura = ctx.createRadialGradient(cx, cy, coreR * 0.4, cx, cy, minD * 0.34);
  aura.addColorStop(0, rgba(accent, dark ? 0.28 : 0.18));
  aura.addColorStop(0.42, rgba(accent, dark ? 0.08 : 0.05));
  aura.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(cx, cy, minD * 0.34, 0, Math.PI * 2);
  ctx.fill();

  const segs = 112;
  const ringConfigs = [
    { rx: 1.02, ry: 0.48, rz: 0.32, wx: 0.46, wy: 0.64, wz: 0.22, radMul: 0.405, bSpd: 1.55, bOff: 0.4 },
    { rx: 0.54, ry: 1.28, rz: -0.62, wx: -0.54, wy: 0.38, wz: 0.26, radMul: 0.355, bSpd: -1.82, bOff: 2.3 },
    { rx: 1.38, ry: -0.76, rz: 0.88, wx: 0.34, wy: -0.58, wz: -0.24, radMul: 0.305, bSpd: 2.08, bOff: 4.5 },
    { rx: 0.82, ry: 0.94, rz: -1.18, wx: -0.38, wy: -0.42, wz: 0.28, radMul: 0.435, bSpd: -1.32, bOff: 1.1 },
    { rx: 1.62, ry: 0.32, rz: 1.48, wx: 0.30, wy: 0.48, wz: -0.26, radMul: 0.255, bSpd: 2.25, bOff: 3.4 },
    { rx: 0.35, ry: -1.45, rz: 0.52, wx: -0.34, wy: 0.44, wz: 0.20, radMul: 0.455, bSpd: -1.62, bOff: 5.2 },
  ];

  function buildRing(idx) {
    const cfg = ringConfigs[idx % ringConfigs.length];
    const rad = minD * cfg.radMul * (1 + ptr.pulse * 0.06);
    const rx = cfg.rx + t * cfg.wx + ny * 1.85;
    const ry = cfg.ry + t * cfg.wy + nx * 2.05;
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
      const sc = fov / (fov + z3 + minD * 0.32);
      return { x: cx + x3 * sc, y: cy + y2 * sc, z: z3, sc };
    }

    const pts = [];
    for (let i = 0; i <= segs; i++) {
      pts.push(projectAngle((i / segs) * Math.PI * 2));
    }
    const beadAngle = t * cfg.bSpd + cfg.bOff;
    const bead = projectAngle(beadAngle);
    const trail = [];
    const trailSteps = 22;
    const dir = cfg.bSpd >= 0 ? -1 : 1;
    for (let k = 0; k <= trailSteps; k++) {
      trail.push(projectAngle(beadAngle + dir * (k / trailSteps) * 0.92));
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
      const depth = FORMA.clamp(1 - (zMid + ring.rad) / (ring.rad * 2), 0.16, 1);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.strokeStyle = dark
        ? 'rgba(' + Math.round(FORMA.lerp(130, 224, depth * 0.72)) + ',' + Math.round(FORMA.lerp(178, 240, depth * 0.75)) + ',255,' + (0.14 + depth * 0.44).toFixed(3) + ')'
        : rgba(accent, 0.18 + depth * 0.45);
      ctx.lineWidth = 0.75 + depth * 0.65;
      ctx.stroke();
    }

    // Crisp luminous photon trail arc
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
        ? rgba(cyan, f * f * 0.9)
        : rgba(accent, f * f * 0.85);
      ctx.lineWidth = 0.85 + f * 1.45;
      ctx.lineCap = 'round';
      ctx.stroke();
    }

    // Orbiting bright star-like photon bead
    if ((ring.bead.z <= 0) === frontPass) {
      const b = ring.bead;
      const br = (2.0 + b.sc * 1.15) * (minD / 360);
      const glow = ctx.createRadialGradient(b.x, b.y, 0.2, b.x, b.y, br * 4.0);
      glow.addColorStop(0, '#ffffff');
      glow.addColorStop(0.22, rgba(cyan, dark ? 0.95 : 0.8));
      glow.addColorStop(0.55, rgba(accent, dark ? 0.34 : 0.2));
      glow.addColorStop(1, rgba(accent, 0));
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(b.x, b.y, br * 4.0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(b.x, b.y, Math.max(1.3, br * 0.62), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 1. Back halves of rings (behind core)
  for (let r = 0; r < rings.length; r++) drawRingHalf(rings[r], false);

  // 2. Central glossy 3D sapphire glass core marble (crisp silhouette + rich internal refraction)
  const sphereHalo = ctx.createRadialGradient(cx, cy, coreR * 0.5, cx, cy, coreR * 2.55);
  sphereHalo.addColorStop(0, rgba(accent, dark ? 0.68 : 0.4));
  sphereHalo.addColorStop(0.45, rgba(accent, dark ? 0.22 : 0.12));
  sphereHalo.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = sphereHalo;
  ctx.beginPath();
  ctx.arc(cx, cy, coreR * 2.55, 0, Math.PI * 2);
  ctx.fill();

  const lx = cx - coreR * 0.28 + nx * coreR * 0.34;
  const ly = cy - coreR * 0.30 + ny * coreR * 0.34;
  const sphereGrad = ctx.createRadialGradient(lx, ly, coreR * 0.04, cx, cy, coreR * 1.02);
  sphereGrad.addColorStop(0, '#ffffff');
  sphereGrad.addColorStop(0.24, '#bae6fd');
  sphereGrad.addColorStop(0.55, rgba(accent, 0.98));
  sphereGrad.addColorStop(0.86, 'rgba(' + Math.round(accent[0] * 0.42) + ',' + Math.round(accent[1] * 0.52) + ',215,0.98)');
  sphereGrad.addColorStop(1, 'rgba(18, 46, 130, 0.95)');
  ctx.fillStyle = sphereGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
  ctx.fill();

  // Crisp glossy Fresnel rim highlight around sapphire sphere
  ctx.strokeStyle = 'rgba(186, 232, 255, 0.55)';
  ctx.lineWidth = Math.max(0.9, minD * 0.0026);
  ctx.beginPath();
  ctx.arc(cx, cy, coreR - 0.5, 0, Math.PI * 2);
  ctx.stroke();

  // Tight specular glint dot on top-left of core
  const specG = ctx.createRadialGradient(lx, ly, 0, lx, ly, coreR * 0.46);
  specG.addColorStop(0, 'rgba(255,255,255,0.98)');
  specG.addColorStop(0.42, 'rgba(215,244,255,0.45)');
  specG.addColorStop(1, 'rgba(215,244,255,0)');
  ctx.fillStyle = specG;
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
      { key: 'density', labelZh: '点阵密度', labelEn: 'Grid Density', type: 'range', defaultValue: 22, min: 14, max: 28, step: 2 },
      { key: 'amplitude', labelZh: '波峰振幅', labelEn: 'Amplitude', type: 'range', defaultValue: 54, min: 20, max: 76, step: 2 },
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
  const cols = Math.round(Number(params.density) || 22);
  const rows = cols;
  const minD = Math.min(W, H);
  const ampBase = (Number(params.amplitude) || 54) * (minD / 360);

  if (idle.idle) {
    sx.set(0.5 + Math.sin(elapsed * 0.5) * 0.14);
    sy.set(0.5 + Math.cos(elapsed * 0.42) * 0.1);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt);
  const my = sy.step(dt);
  ptr.pulse = Math.max(0, ptr.pulse - dt * 1.5);

  ctx.fillStyle = dark ? '#050608' : '#f4f6f9';
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.62;
  const span = Math.max(W * 1.05, minD * 1.52);
  const fov = minD * 1.16;
  const pitch = 0.46 + (my - 0.5) * 0.22;
  const yaw = (mx - 0.5) * 0.34;
  const cP = Math.cos(pitch), sP = Math.sin(pitch);
  const cY = Math.cos(yaw), sY = Math.sin(yaw);

  const focusX = idle.idle ? 0 : (mx - 0.5) * span * 0.32;
  const focusZ = idle.idle ? 0 : (my - 0.5) * span * 0.32;

  const points = [];
  for (let iz = 0; iz < rows; iz++) {
    const fz = (iz / (rows - 1)) * 2 - 1;
    const z0 = fz * span * 0.5;
    for (let ix = 0; ix < cols; ix++) {
      const fx = (ix / (cols - 1)) * 2 - 1;
      const x0 = fx * span * 0.5;
      const rNorm = Math.hypot(fx, fz);
      if (rNorm > 1.08) continue;

      const edgeMask = Math.pow(FORMA.clamp(1 - rNorm * 0.85, 0, 1), 0.42);
      const dist = Math.hypot(x0 - focusX, z0 - focusZ) / (span * 0.5);
      // Dramatic traveling concentric spherical dome wave matching expansive bowl-to-peak choreography
      const domeArch = (1 - rNorm * rNorm) * minD * 0.14;
      const phase = dist * 5.2 - elapsed * 2.85;
      const radialWave = Math.sin(phase) * ampBase * (0.92 + 0.18 * Math.cos(elapsed * 0.9));
      const clickWave = ptr.pulse > 0.01 ? Math.sin(dist * 9.5 - elapsed * 8.0) * ampBase * 0.45 * ptr.pulse : 0;
      const elevation = domeArch + (radialWave + clickWave) * (0.58 + 0.42 * edgeMask);
      const y0 = -elevation + minD * 0.12;

      const x1 = x0 * cY + z0 * sY;
      const z1 = -x0 * sY + z0 * cY;
      const y2 = y0 * cP - z1 * sP;
      const z2 = y0 * sP + z1 * cP;

      const depth = z2 + minD * 0.88;
      if (depth < 32) continue;
      const sc = fov / depth;
      const px = cx + x1 * sc;
      const py = cy + y2 * sc;
      if (px < -24 || px > W + 24 || py < -24 || py > H + 24) continue;
      const waveNorm = FORMA.clamp((radialWave / Math.max(1, ampBase)) * 0.5 + 0.5, 0, 1);
      const zFade = FORMA.clamp(1 - (depth - minD * 0.36) / (minD * 1.25), 0.16, 1);
      points.push({ px, py, sc, depth, hNorm: waveNorm, alpha: edgeMask * zFade });
    }
  }

  points.sort((a, b) => b.depth - a.depth);

  for (let i = 0; i < points.length; i++) {
    const p = points[i];
    const bright = Math.pow(p.hNorm, 1.25);
    const rad = Math.max(1.0, (1.2 + bright * 2.15) * p.sc * (minD / 420));
    const a = p.alpha * (0.24 + bright * 0.76);
    if (a < 0.03) continue;

    if (dark && bright > 0.24) {
      const glowR = rad * (2.1 + bright * 1.65);
      const g = ctx.createRadialGradient(p.px, p.py, rad * 0.18, p.px, p.py, glowR);
      g.addColorStop(0, rgba(accent, a * 0.62));
      g.addColorStop(0.52, rgba(accent, a * 0.18));
      g.addColorStop(1, rgba(accent, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.px, p.py, glowR, 0, Math.PI * 2);
      ctx.fill();
    }

    if (dark) {
      const cr = Math.round(FORMA.lerp(accent[0] * 0.62, 246, bright * 0.92));
      const cg = Math.round(FORMA.lerp(accent[1] * 0.85, 253, bright * 0.92));
      const cb = Math.round(FORMA.lerp(accent[2] * 0.98, 255, bright * 0.94));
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
      { key: 'columns', labelZh: '阵列列数', labelEn: 'Columns', type: 'range', defaultValue: 10, min: 7, max: 16, step: 1 },
      { key: 'strength', labelZh: '磁感响应', labelEn: 'Response', type: 'range', defaultValue: 1.3, min: 0.4, max: 2.2, step: 0.1 },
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
  const cols = Math.round(Number(params.columns) || 10);
  const rows = Math.max(5, Math.round(cols * 0.6));
  const str = Number(params.strength) || 1.3;

  if (idle.idle) {
    sx.set(0.5 + Math.sin(elapsed * 1.15) * 0.3);
    sy.set(0.5 + Math.sin(elapsed * 2.3 + 0.6) * 0.24);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const tx = sx.step(dt) * W;
  const ty = sy.step(dt) * H;
  const minD = Math.min(W, H);

  ctx.fillStyle = dark ? '#08090c' : '#ffffff';
  ctx.fillRect(0, 0, W, H);

  // Crisp glowing blue magnetic pole aura behind needles
  const poleR = minD * 0.22;
  const rg = ctx.createRadialGradient(tx, ty, 2, tx, ty, poleR);
  rg.addColorStop(0, rgba(accent, dark ? 0.36 : 0.28));
  rg.addColorStop(0.45, rgba(accent, dark ? 0.14 : 0.11));
  rg.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.arc(tx, ty, poleR, 0, Math.PI * 2);
  ctx.fill();

  const gridW = Math.min(W * 0.72, H * 1.2);
  const gridH = gridW * ((rows - 1) / Math.max(1, cols - 1)) * 0.94;
  const startX = (W - gridW) * 0.5;
  const startY = (H - gridH) * 0.5;
  const stepX = gridW / Math.max(1, cols - 1);
  const stepY = gridH / Math.max(1, rows - 1);
  const needleLen = Math.min(stepX, stepY) * 0.46;
  const proxRadius = minD * 0.36;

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
      const rate = FORMA.clamp(dt * (8.5 + 12 * Math.exp(-dist / proxRadius)) * str, 0.05, 0.62);
      angles[idx] += diff * rate;
      const a = angles[idx];
      const prox = Math.exp(-(dist * dist) / (proxRadius * proxRadius * 0.85));

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(a);

      // High-contrast crisp tapered needle gradient (cool slate tail -> vibrant royal-blue tip)
      const g = ctx.createLinearGradient(-needleLen * 0.62, 0, needleLen * 0.88, 0);
      if (dark) {
        g.addColorStop(0, 'rgba(148,163,184,' + (0.24 + prox * 0.24).toFixed(3) + ')');
        g.addColorStop(0.55, rgba(accent, 0.35 + prox * 0.65));
        g.addColorStop(1, 'rgba(' + Math.round(FORMA.lerp(185, 240, prox)) + ',' + Math.round(FORMA.lerp(205, 248, prox)) + ',255,' + (0.48 + prox * 0.52).toFixed(3) + ')');
      } else {
        const tailAlpha = 0.28 + prox * 0.28;
        const tipR = Math.round(FORMA.lerp(96, accent[0], 0.26 + prox * 0.74));
        const tipG = Math.round(FORMA.lerp(116, accent[1], 0.26 + prox * 0.74));
        const tipB = Math.round(FORMA.lerp(144, accent[2], 0.26 + prox * 0.74));
        g.addColorStop(0, 'rgba(128,144,166,' + tailAlpha.toFixed(3) + ')');
        g.addColorStop(1, 'rgba(' + tipR + ',' + tipG + ',' + tipB + ',' + (0.64 + prox * 0.36).toFixed(3) + ')');
      }

      ctx.beginPath();
      ctx.moveTo(-needleLen * 0.62, 0);
      ctx.lineTo(needleLen * 0.88, 0);
      ctx.strokeStyle = g;
      ctx.lineWidth = (1.55 + prox * 1.05) * Math.max(0.85, minD / 420);
      ctx.lineCap = 'round';
      ctx.stroke();

      if (prox > 0.24) {
        ctx.fillStyle = rgba(accent, 0.45 + prox * 0.55);
        ctx.beginPath();
        ctx.arc(needleLen * 0.88, 0, (1.2 + prox * 0.85) * Math.max(0.85, minD / 420), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      idx++;
    }
  }

  // Crisp hollow magnetic pole ring indicator
  const ringR = Math.max(5.2, minD * 0.017);
  ctx.fillStyle = dark ? 'rgba(8,9,12,0.88)' : 'rgba(255,255,255,0.96)';
  ctx.beginPath();
  ctx.arc(tx, ty, ringR, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = rgba(accent, 0.98);
  ctx.lineWidth = Math.max(2.0, minD * 0.0052);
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
      { key: 'size', labelZh: '几何尺度', labelEn: 'Scale', type: 'range', defaultValue: 112, min: 72, max: 136, step: 2 },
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
  const sz = (Number(params.size) || 112) * (minD / 360);
  const twist = Number(params.twist) || 1.0;

  if (idle.idle) {
    sx.set(0.5 + Math.sin(elapsed * 0.48) * 0.15);
    sy.set(0.5 + Math.cos(elapsed * 0.38) * 0.12);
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
  const fov = minD * 1.52;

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

  const rxOut = elapsed * 0.46 * twist + my * 2.4 + 0.42;
  const ryOut = elapsed * 0.62 * twist + mx * 2.8 + 0.55;
  const rzOut = elapsed * 0.2 * twist;

  const rxIn = -elapsed * 0.68 * twist + my * 1.8 + 0.25;
  const ryIn = elapsed * 0.94 * twist + mx * 2.1 + 0.9;
  const rzIn = -elapsed * 0.36 * twist;

  const innerScale = sz * (0.49 + 0.022 * Math.sin(elapsed * 2.2) + ptr.pulse * 0.09);
  const outer = projectCube(sz, rxOut, ryOut, rzOut);
  const inner = projectCube(innerScale, rxIn, ryIn, rzIn);

  // Tight, clean sapphire core ambient glow
  const bg = ctx.createRadialGradient(cx, cy, innerScale * 0.12, cx, cy, sz * 1.55);
  bg.addColorStop(0, rgba(accent, dark ? 0.38 : 0.22));
  bg.addColorStop(0.45, rgba(accent, dark ? 0.1 : 0.06));
  bg.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.arc(cx, cy, sz * 1.55, 0, Math.PI * 2);
  ctx.fill();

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
    ctx.fillStyle = dark ? 'rgba(155,200,255,0.018)' : 'rgba(255,255,255,0.22)';
    ctx.fill();
  }

  // Inner vivid translucent cobalt-sapphire glass cube
  const innerFaces = cubeFaces.map((f) => ({
    pts: f.map((i) => inner[i]),
    z: (inner[f[0]].z + inner[f[1]].z + inner[f[2]].z + inner[f[3]].z) * 0.25,
  })).sort((a, b) => b.z - a.z);

  const deepSapphire = [Math.round(accent[0] * 0.38), Math.round(accent[1] * 0.54), Math.min(255, Math.round(accent[2] * 0.96))];
  const brightSapphire = [Math.min(255, accent[0] + 68), Math.min(255, accent[1] + 68), 255];

  for (const face of innerFaces) {
    const front = FORMA.clamp((-face.z + innerScale) / (innerScale * 2), 0, 1);
    ctx.beginPath();
    ctx.moveTo(face.pts[0].x, face.pts[0].y);
    for (let i = 1; i < 4; i++) ctx.lineTo(face.pts[i].x, face.pts[i].y);
    ctx.closePath();
    const fg = ctx.createLinearGradient(face.pts[0].x, face.pts[0].y, face.pts[2].x, face.pts[2].y);
    fg.addColorStop(0, rgba(brightSapphire, 0.32 + front * 0.4));
    fg.addColorStop(0.5, rgba(accent, 0.28 + front * 0.38));
    fg.addColorStop(1, rgba(deepSapphire, 0.38 + front * 0.4));
    ctx.fillStyle = fg;
    ctx.fill();
  }

  // Razor-crisp bright icy-white edges on inner sapphire cube
  for (const [i, j] of cubeEdges) {
    const a = inner[i], b = inner[j];
    const zMid = (a.z + b.z) * 0.5;
    const front = FORMA.clamp((-zMid + innerScale) / (innerScale * 2), 0.32, 1);
    ctx.strokeStyle = 'rgba(225,242,255,' + (0.48 + front * 0.5).toFixed(3) + ')';
    ctx.lineWidth = 0.95 + front * 0.95;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }

  for (let fi = 3; fi < 6; fi++) {
    const face = outerFaces[fi];
    const front = FORMA.clamp((-face.z + sz) / (sz * 2), 0, 1);
    ctx.beginPath();
    ctx.moveTo(face.pts[0].x, face.pts[0].y);
    for (let i = 1; i < 4; i++) ctx.lineTo(face.pts[i].x, face.pts[i].y);
    ctx.closePath();
    const fg = ctx.createLinearGradient(face.pts[0].x, face.pts[0].y, face.pts[2].x, face.pts[2].y);
    fg.addColorStop(0, dark ? 'rgba(215,236,255,' + (0.015 + front * 0.038).toFixed(3) + ')' : 'rgba(255,255,255,0.28)');
    fg.addColorStop(1, rgba(accent, dark ? 0.012 + front * 0.028 : 0.04));
    ctx.fillStyle = fg;
    ctx.fill();
  }

  // Outer crystal wireframe edges (clean bright white-ice hairlines)
  for (const [i, j] of cubeEdges) {
    const a = outer[i], b = outer[j];
    const zMid = (a.z + b.z) * 0.5;
    const front = FORMA.clamp((-zMid + sz) / (sz * 2), 0.18, 1);
    if (dark) {
      ctx.strokeStyle = rgba(accent, 0.06 + front * 0.14);
      ctx.lineWidth = 2.2 + front * 1.4;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
    ctx.strokeStyle = dark
      ? 'rgba(222,238,255,' + (0.26 + front * 0.72).toFixed(3) + ')'
      : 'rgba(' + Math.round(accent[0] * 0.55) + ',' + Math.round(accent[1] * 0.65) + ',' + Math.round(accent[2] * 0.9) + ',' + (0.28 + front * 0.62).toFixed(3) + ')';
    ctx.lineWidth = 0.85 + front * 1.05;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }

  // Crisp small bright vertex nodes on outer cube
  for (const v of outer) {
    const front = FORMA.clamp((-v.z + sz) / (sz * 2), 0.25, 1);
    const vr = 1.6 + front * 1.35;
    if (dark) {
      const vg = ctx.createRadialGradient(v.x, v.y, 0.2, v.x, v.y, vr * 2.4);
      vg.addColorStop(0, 'rgba(235,247,255,' + (0.5 + front * 0.45).toFixed(3) + ')');
      vg.addColorStop(0.5, rgba(accent, 0.14 + front * 0.14));
      vg.addColorStop(1, rgba(accent, 0));
      ctx.fillStyle = vg;
      ctx.beginPath();
      ctx.arc(v.x, v.y, vr * 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = dark ? 'rgba(244,250,255,' + (0.55 + front * 0.45).toFixed(3) + ')' : rgba(accent, 0.58 + front * 0.42);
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
      { key: 'ribbons', labelZh: '丝带层数', labelEn: 'Strands', type: 'range', defaultValue: 12, min: 5, max: 18, step: 1 },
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
  const count = Math.round(Number(params.ribbons) || 12);
  const flow = Number(params.flow) || 1.0;

  if (idle.idle) {
    sx.set(0.5 + Math.sin(elapsed * 0.65) * 0.24);
    sy.set(0.5 + Math.cos(elapsed * 0.55) * 0.18);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt);
  const my = sy.step(dt);

  ctx.fillStyle = dark ? '#05060a' : '#f8f9fb';
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.52;
  const minD = Math.min(W, H);
  const spanW = Math.min(W * 0.84, H * 1.42);
  const startX = cx - spanW * 0.5;
  const t = elapsed * flow * 1.35;

  const steps = 128;
  const amp = minD * 0.245;

  function evalSilkY(u, f) {
    const env = Math.pow(Math.sin(u * Math.PI), 1.35);
    const pDist = u - mx;
    const ptrLift = Math.exp(-pDist * pDist * 14) * (my - 0.5) * minD * 0.28 * env;
    const phaseShift = f * 0.22;
    const spreadY = f * minD * 0.044;
    const w1 = Math.sin(u * Math.PI * 2.1 - t * 1.25 + phaseShift) * amp * 0.78;
    const w2 = Math.sin(u * Math.PI * 3.2 + t * 0.86 - phaseShift * 1.2) * amp * 0.28;
    const fan = Math.cos(u * Math.PI * 1.9 - t * 0.75 + f * 0.75) * spreadY;
    return cy + (w1 + w2 + fan) * env + ptrLift;
  }

  // Luminous soft sky-blue ambient mist hugging the billowing silk crests
  for (let k = 0; k < 4; k++) {
    const u = 0.22 + k * 0.19;
    const gx = startX + u * spanW;
    const gy = evalSilkY(u, 0) - minD * 0.03;
    const gr = spanW * 0.27;
    const aura = ctx.createRadialGradient(gx, gy, minD * 0.02, gx, gy, gr);
    aura.addColorStop(0, rgba(sky, dark ? 0.18 : 0.135));
    aura.addColorStop(0.52, rgba(accent, dark ? 0.06 : 0.045));
    aura.addColorStop(1, rgba(accent, 0));
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(gx, gy, gr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Layered gossamer translucent silk veils
  for (let layer = 0; layer < 2; layer++) {
    const spanF = layer === 0 ? 1.0 : 0.58;
    const upperPts = [];
    const lowerPts = [];
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const x = startX + u * spanW;
      upperPts.push([x, evalSilkY(u, -spanF)]);
      lowerPts.push([x, evalSilkY(u, spanF)]);
    }
    const veilG = ctx.createLinearGradient(startX, cy, startX + spanW, cy);
    const vA = layer === 0 ? (dark ? 0.18 : 0.16) : (dark ? 0.28 : 0.24);
    veilG.addColorStop(0, rgba(sky, 0));
    veilG.addColorStop(0.2, rgba(sky, vA * 0.72));
    veilG.addColorStop(0.5, rgba(accent, vA));
    veilG.addColorStop(0.8, rgba(sky, vA * 0.72));
    veilG.addColorStop(1, rgba(sky, 0));
    ctx.beginPath();
    ctx.moveTo(upperPts[0][0], upperPts[0][1]);
    for (let i = 1; i <= steps; i++) ctx.lineTo(upperPts[i][0], upperPts[i][1]);
    for (let i = steps; i >= 0; i--) ctx.lineTo(lowerPts[i][0], lowerPts[i][1]);
    ctx.closePath();
    ctx.fillStyle = veilG;
    ctx.fill();
  }

  const strandCount = Math.max(16, count + 6);
  for (let r = 0; r < strandCount; r++) {
    const f = strandCount > 1 ? (r / (strandCount - 1)) * 2 - 1 : 0;
    const coreWeight = Math.exp(-f * f * 2.2);
    const col = [
      Math.round(FORMA.lerp(sky[0], accent[0], coreWeight)),
      Math.round(FORMA.lerp(sky[1], accent[1], coreWeight)),
      Math.round(FORMA.lerp(sky[2], accent[2], coreWeight)),
    ];

    const g = ctx.createLinearGradient(startX, cy, startX + spanW, cy);
    const peakAlpha = dark
      ? 0.08 + coreWeight * 0.48
      : 0.07 + coreWeight * 0.46;
    g.addColorStop(0, rgba(col, 0));
    g.addColorStop(0.16, rgba(col, peakAlpha * 0.58));
    g.addColorStop(0.5, rgba(col, peakAlpha));
    g.addColorStop(0.84, rgba(col, peakAlpha * 0.58));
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
    ctx.lineWidth = (0.85 + coreWeight * 2.4) * Math.max(0.85, minD / 360);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
  }

  // Luminous crisp specular core silk spine
  const spineG = ctx.createLinearGradient(startX, cy, startX + spanW, cy);
  spineG.addColorStop(0, rgba(accent, 0));
  spineG.addColorStop(0.2, rgba(sky, dark ? 0.58 : 0.48));
  spineG.addColorStop(0.5, rgba(accent, dark ? 0.92 : 0.85));
  spineG.addColorStop(0.8, rgba(sky, dark ? 0.58 : 0.48));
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
  ctx.lineWidth = Math.max(2.2, minD * 0.009);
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
      { key: 'mass', labelZh: '引力曲率', labelEn: 'Gravity Well', type: 'range', defaultValue: 1.35, min: 0.4, max: 2.2, step: 0.1 },
      { key: 'orbitRadius', labelZh: '轨道半径', labelEn: 'Orbit Radius', type: 'range', defaultValue: 86, min: 40, max: 118, step: 4 },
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
  const mass = Number(params.mass) || 1.35;
  const minD = Math.min(W, H);
  const oRad = (Number(params.orbitRadius) || 86) * (minD / 360);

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

  ctx.fillStyle = dark ? '#050608' : '#f4f6fa';
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.5;
  const ang = elapsed * 1.62;
  const wellPower = (minD * minD) * 0.019 * mass;
  const soften = (minD * 0.088) * (minD * 0.088);
  const s1 = { x: cx + Math.cos(ang) * oRad, y: cy + Math.sin(ang) * oRad * 0.64, m: wellPower };
  const s2 = { x: cx - Math.cos(ang) * oRad, y: cy - Math.sin(ang) * oRad * 0.64, m: wellPower };
  const wells = pointerActive ? [s1, s2, { x: mx, y: my, m: wellPower * 0.9 }] : [s1, s2];

  function warp(x, y) {
    let ox = x, oy = y, energy = 0;
    for (let i = 0; i < wells.length; i++) {
      const w = wells[i];
      const dx = w.x - ox;
      const dy = w.y - oy;
      const d2 = dx * dx + dy * dy + soften;
      const pull = Math.min(0.68, w.m / d2);
      ox += dx * pull;
      oy += dy * pull;
      energy += pull;
    }
    return [ox, oy, Math.min(1, energy * 1.95)];
  }

  const gridW = Math.min(W * 0.88, minD * 1.32);
  const gridH = Math.min(H * 0.84, minD * 0.94);
  const startX = cx - gridW * 0.5;
  const startY = cy - gridH * 0.5;
  const cols = 17, rows = 13;
  const sub = 4;
  const gx = gridW / (cols - 1);
  const gy = gridH / (rows - 1);

  function edgeFade(x, y) {
    const nx = (x - cx) / (gridW * 0.55);
    const ny = (y - cy) / (gridH * 0.57);
    const r = Math.hypot(nx, ny);
    return Math.pow(FORMA.clamp(1 - r * 0.92, 0, 1), 1.05);
  }

  // Draw crisp warped spacetime coordinate mesh with radial falloff + gravitational glow
  ctx.lineWidth = Math.max(0.9, minD / 420);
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
          ? 'rgba(' + Math.round(FORMA.lerp(138, 232, e)) + ',' + Math.round(FORMA.lerp(182, 246, e)) + ',255,' + (fade * (0.28 + e * 0.66)).toFixed(3) + ')'
          : rgba(accent, fade * (0.2 + e * 0.58));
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
          ? 'rgba(' + Math.round(FORMA.lerp(138, 232, e)) + ',' + Math.round(FORMA.lerp(182, 246, e)) + ',255,' + (fade * (0.28 + e * 0.66)).toFixed(3) + ')'
          : rgba(accent, fade * (0.2 + e * 0.58));
        ctx.beginPath();
        ctx.moveTo(prev[0], prev[1]);
        ctx.lineTo(cur[0], cur[1]);
        ctx.stroke();
      }
      prev = cur;
    }
  }

  // Twin luminous cyan-white binary stars
  const starR = Math.max(7.2, minD * 0.024);
  [s1, s2].forEach((s) => {
    const outerHalo = ctx.createRadialGradient(s.x, s.y, starR * 0.12, s.x, s.y, starR * 4.8);
    outerHalo.addColorStop(0, '#ffffff');
    outerHalo.addColorStop(0.15, 'rgba(205, 242, 255, 0.98)');
    outerHalo.addColorStop(0.36, rgba(accent, dark ? 0.76 : 0.54));
    outerHalo.addColorStop(0.68, rgba(accent, dark ? 0.2 : 0.12));
    outerHalo.addColorStop(1, rgba(accent, 0));
    ctx.fillStyle = outerHalo;
    ctx.beginPath();
    ctx.arc(s.x, s.y, starR * 4.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(s.x, s.y, starR * 0.5, 0, Math.PI * 2);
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
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
canvas.style.cursor = 'pointer';
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

const cols = 4, rows = 2;
const tiles = [];
for (let r = 0; r < rows; r++) {
  for (let c = 0; c < cols; c++) {
    tiles.push({ r, c, diag: c + r, cur: 0, vel: 0, pinned: false, hovered: false });
  }
}

function getLayout() {
  const minD = Math.min(W, H);
  const gap = Math.max(12, minD * 0.042);
  const maxTileW = (W * 0.66 - gap * (cols - 1)) / cols;
  const maxTileH = (H * 0.56 - gap * (rows - 1)) / rows;
  const size = Math.min(maxTileW, maxTileH);
  const gridW = cols * size + (cols - 1) * gap;
  const gridH = rows * size + (rows - 1) * gap;
  const startX = (W - gridW) * 0.5;
  const startY = (H - gridH) * 0.5;
  return { size, gap, startX, startY };
}

stage.addEventListener('pointerdown', (e) => {
  const rect = stage.getBoundingClientRect();
  const px = e.clientX - rect.left;
  const py = e.clientY - rect.top;
  const L = getLayout();
  let hit = false;
  for (let i = 0; i < tiles.length; i++) {
    const t = tiles[i];
    const tx = L.startX + t.c * (L.size + L.gap);
    const ty = L.startY + t.r * (L.size + L.gap);
    if (px >= tx && px <= tx + L.size && py >= ty && py <= ty + L.size) {
      t.pinned = !t.pinned;
      hit = true;
    }
  }
  if (!hit) {
    const allPinned = tiles.every((t) => t.pinned);
    tiles.forEach((t) => { t.pinned = !allPinned; });
  }
});

function smoothstep(e0, e1, x) {
  const u = FORMA.clamp((x - e0) / (e1 - e0), 0, 1);
  return u * u * (3 - 2 * u);
}

// Project a 3D rounded rectangle rotated around Y axis with real perspective & beveled thickness
function buildRoundedPoints(w, h, r, segs) {
  const pts = [];
  const hw = w * 0.5, hh = h * 0.5;
  const rr = Math.min(r, hw, hh);
  const corners = [
    [hw - rr, -hh + rr, -Math.PI * 0.5, 0],
    [hw - rr, hh - rr, 0, Math.PI * 0.5],
    [-hw + rr, hh - rr, Math.PI * 0.5, Math.PI],
    [-hw + rr, -hh + rr, Math.PI, Math.PI * 1.5],
  ];
  for (let ci = 0; ci < 4; ci++) {
    const [cx, cy, a0, a1] = corners[ci];
    for (let s = 0; s <= segs; s++) {
      const a = a0 + (a1 - a0) * (s / segs);
      pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
    }
  }
  return pts;
}

const unitRounded = buildRoundedPoints(1, 1, 0.21, 5);

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [37, 99, 235]);
  const perspFactor = Number(params.foldAngle) || 1.0;
  const speed = Number(params.waveSpeed) || 1.0;

  ctx.fillStyle = dark ? '#06070a' : '#ffffff';
  ctx.fillRect(0, 0, W, H);

  const L = getLayout();
  const fov = Math.max(480, Math.min(W, H) * 2.35 / Math.max(0.45, perspFactor));
  const thickness = L.size * 0.085;

  // Determine hover radius around pointer when interactive
  const period = 6.2;
  const phase = (elapsed * speed) % period;

  for (let i = 0; i < tiles.length; i++) {
    const tile = tiles[i];
    const tcx = L.startX + tile.c * (L.size + L.gap) + L.size * 0.5;
    const tcy = L.startY + tile.r * (L.size + L.gap) + L.size * 0.5;

    let target = 0;
    if (!idle.idle) {
      const dist = Math.hypot(ptr.px - tcx, ptr.py - tcy);
      const nearHover = dist < L.size * 0.92;
      target = (tile.pinned || nearHover) ? 1 : 0;
    } else {
      const delay = tile.diag * 0.3;
      if (phase < 3.4) {
        target = smoothstep(0.85 + delay, 1.48 + delay, phase);
      } else {
        target = 1 - smoothstep(3.65 + delay, 4.25 + delay, phase);
      }
      if (tile.pinned) target = 1 - target;
    }

    // Crisp spring-damped flip physics
    const k = 155, damp = 18;
    const acc = (target - tile.cur) * k - tile.vel * damp;
    tile.vel += acc * Math.min(dt, 0.032);
    tile.cur = FORMA.clamp(tile.cur + tile.vel * Math.min(dt, 0.032), -0.04, 1.04);

    const ang = FORMA.clamp(tile.cur, 0, 1) * Math.PI;
    const cosA = Math.cos(ang);
    const sinA = Math.sin(ang);
    const liftZ = Math.sin(ang) * L.size * 0.24 * perspFactor;
    const isBack = cosA < 0;

    function projPt(lx, ly, lz) {
      // Rotate around Y axis
      const rx = lx * cosA + lz * sinA;
      const rz = -lx * sinA + lz * cosA - liftZ;
      const sc = fov / (fov + rz);
      return [tcx + rx * sc, tcy + ly * sc];
    }

    // 1. Soft realistic ground shadow (narrows & shifts cleanly during flip)
    const shScaleX = Math.max(0.18, Math.abs(cosA) * 0.92 + 0.14);
    const shBlur = L.size * (0.14 + Math.sin(ang) * 0.14);
    const shOffY = L.size * (0.10 + Math.sin(ang) * 0.08);
    ctx.save();
    ctx.translate(tcx, tcy + shOffY);
    ctx.scale(shScaleX, 0.96);
    const shG = ctx.createRadialGradient(0, 0, L.size * 0.12, 0, 0, L.size * 0.72 + shBlur);
    if (isBack) {
      shG.addColorStop(0, rgba(accent, dark ? 0.34 : 0.24));
      shG.addColorStop(0.55, rgba(accent, dark ? 0.12 : 0.08));
      shG.addColorStop(1, rgba(accent, 0));
    } else {
      shG.addColorStop(0, dark ? 'rgba(0,0,0,0.52)' : 'rgba(15, 28, 52, 0.11)');
      shG.addColorStop(0.6, dark ? 'rgba(0,0,0,0.18)' : 'rgba(15, 28, 52, 0.04)');
      shG.addColorStop(1, 'rgba(15, 28, 52, 0)');
    }
    ctx.fillStyle = shG;
    ctx.beginPath();
    ctx.arc(0, 0, L.size * 0.72 + shBlur, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 2. Extruded 3D beveled side edge visible during mid-flip
    const zFront = isBack ? -thickness * 0.5 : thickness * 0.5;
    const zBack = -zFront;
    if (Math.abs(sinA) > 0.04) {
      const fPts = unitRounded.map(([ux, uy]) => projPt(ux * L.size, uy * L.size, zFront));
      const bPts = unitRounded.map(([ux, uy]) => projPt(ux * L.size, uy * L.size, zBack));
      const edgeGrad = ctx.createLinearGradient(tcx - L.size * 0.5, tcy - L.size * 0.5, tcx + L.size * 0.5, tcy + L.size * 0.5);
      if (isBack) {
        edgeGrad.addColorStop(0, rgba([Math.max(0, accent[0] - 20), Math.max(0, accent[1] - 20), Math.min(255, accent[2])], 0.92));
        edgeGrad.addColorStop(1, rgba([Math.round(accent[0] * 0.6), Math.round(accent[1] * 0.65), Math.round(accent[2] * 0.85)], 0.95));
      } else {
        edgeGrad.addColorStop(0, dark ? '#2a3040' : '#e2e8f0');
        edgeGrad.addColorStop(1, dark ? '#181c26' : '#cbd5e1');
      }
      ctx.fillStyle = edgeGrad;
      ctx.beginPath();
      for (let k = 0; k < fPts.length; k++) {
        const nk = (k + 1) % fPts.length;
        ctx.moveTo(fPts[k][0], fPts[k][1]);
        ctx.lineTo(fPts[nk][0], fPts[nk][1]);
        ctx.lineTo(bPts[nk][0], bPts[nk][1]);
        ctx.lineTo(bPts[k][0], bPts[k][1]);
        ctx.closePath();
      }
      ctx.fill();
    }

    // 3. Visible primary tile face (porcelain white front OR royal-blue cobalt back)
    const facePts = unitRounded.map(([ux, uy]) => projPt(ux * L.size, uy * L.size, zFront));
    ctx.beginPath();
    ctx.moveTo(facePts[0][0], facePts[0][1]);
    for (let k = 1; k < facePts.length; k++) ctx.lineTo(facePts[k][0], facePts[k][1]);
    ctx.closePath();

    const shade = 0.86 + 0.14 * Math.abs(cosA);
    if (!isBack) {
      const fg = ctx.createLinearGradient(tcx - L.size * 0.5, tcy - L.size * 0.5, tcx + L.size * 0.5, tcy + L.size * 0.5);
      if (dark) {
        fg.addColorStop(0, '#1e222e');
        fg.addColorStop(1, '#12151e');
      } else {
        const v0 = Math.round(255 * shade);
        const v1 = Math.round(244 * shade);
        fg.addColorStop(0, 'rgb(' + v0 + ',' + v0 + ',' + Math.min(255, v0 + 2) + ')');
        fg.addColorStop(1, 'rgb(' + v1 + ',' + Math.min(255, v1 + 2) + ',' + Math.min(255, v1 + 6) + ')');
      }
      ctx.fillStyle = fg;
      ctx.fill();
      ctx.strokeStyle = dark ? 'rgba(255,255,255,0.09)' : 'rgba(15, 23, 42, 0.065)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Centered porcelain micro-dot
      const dotP = projPt(0, 0, zFront + 0.5);
      ctx.fillStyle = dark ? 'rgba(148,163,184,0.62)' : 'rgba(148, 163, 184, 0.72)';
      ctx.beginPath();
      ctx.ellipse(dotP[0], dotP[1], Math.max(1.2, L.size * 0.032 * Math.abs(cosA)), L.size * 0.032, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      const lightBlue = [Math.min(255, accent[0] + 46), Math.min(255, accent[1] + 54), 255];
      const deepBlue = [Math.round(accent[0] * 0.65), Math.round(accent[1] * 0.68), Math.round(accent[2] * 0.92)];
      const bgG = ctx.createLinearGradient(tcx - L.size * 0.5, tcy - L.size * 0.5, tcx + L.size * 0.5, tcy + L.size * 0.5);
      bgG.addColorStop(0, rgba(lightBlue, 1));
      bgG.addColorStop(0.52, rgba(accent, 1));
      bgG.addColorStop(1, rgba(deepBlue, 1));
      ctx.fillStyle = bgG;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Crisp 3D-projected white rotated diamond outline on cobalt face
      const dR = L.size * 0.215;
      const dPts = [
        projPt(0, -dR, zFront - 0.5),
        projPt(dR, 0, zFront - 0.5),
        projPt(0, dR, zFront - 0.5),
        projPt(-dR, 0, zFront - 0.5),
      ];
      ctx.strokeStyle = 'rgba(255, 255, 255, ' + (0.85 * Math.abs(cosA) + 0.1).toFixed(3) + ')';
      ctx.lineWidth = Math.max(1.4, L.size * 0.022);
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(dPts[0][0], dPts[0][1]);
      ctx.lineTo(dPts[1][0], dPts[1][1]);
      ctx.lineTo(dPts[2][0], dPts[2][1]);
      ctx.lineTo(dPts[3][0], dPts[3][1]);
      ctx.closePath();
      ctx.stroke();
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
    summaryZh: '悬浮于深邃暗夜中的层叠蓝白等高线海浪光纹，波峰泛起冷冽冰蓝高光并向四周渐隐。',
    summaryEn: 'Floating stacked sapphire topographic ocean wave contours with a drifting luminous crest fading into darkness.',
    tags: ['3D 动效', '暗黑质感', '背景材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'elevation', labelZh: '波涛起伏', labelEn: 'Elevation', type: 'range', defaultValue: 44, min: 16, max: 64, step: 2 },
      { key: 'glow', labelZh: '波峰辉光', labelEn: 'Crest Glow', type: 'range', defaultValue: 1.25, min: 0.4, max: 2.0, step: 0.05 },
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
  const elev = (Number(params.elevation) || 44) * (minD / 360);
  const glowStr = Number(params.glow) || 1.25;

  if (idle.idle) {
    sx.set(0.5 + Math.sin(elapsed * 0.68) * 0.2);
    sy.set(0.5 + Math.cos(elapsed * 0.52) * 0.12);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt);
  const my = sy.step(dt);

  ctx.fillStyle = dark ? '#040507' : '#f4f6fa';
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.53;
  const spanW = Math.min(W * 0.94, minD * 1.48);
  const spanH = minD * 0.48;
  const rows = 20;
  const steps = 96;
  const t = elapsed * 1.55;

  const crestX = cx + (mx - 0.5) * spanW * 0.34;
  const crestY = cy + (my - 0.5) * spanH * 0.36;

  // Deep sapphire under-glow beneath undulating ocean crests
  const halo = ctx.createRadialGradient(crestX, crestY - minD * 0.02, minD * 0.01, crestX, crestY, spanW * 0.28);
  halo.addColorStop(0, rgba(accent, Math.min(0.36, (dark ? 0.22 : 0.15) * glowStr)));
  halo.addColorStop(0.55, rgba(accent, (dark ? 0.065 : 0.035) * glowStr));
  halo.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(crestX, crestY, spanW * 0.28, 0, Math.PI * 2);
  ctx.fill();

  for (let r = 0; r < rows; r++) {
    const fz = r / (rows - 1);
    const zCentered = fz * 2 - 1;
    const zMask = Math.exp(-zCentered * zCentered * 1.32);
    const perspScale = 0.76 + fz * 0.38;
    const rowSpan = spanW * perspScale;
    const rowStartX = cx - rowSpan * 0.5;
    const baseY = cy + (fz - 0.5) * spanH;

    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const xCentered = u * 2 - 1;
      const xMask = Math.exp(-xCentered * xCentered * 2.05);
      const mask = xMask * zMask;

      const x = rowStartX + u * rowSpan;
      const w1 = Math.sin(xCentered * 4.8 + t * 1.2 - fz * 1.45) * elev * 0.56;
      const w2 = Math.cos(xCentered * 3.1 - t * 0.96 + fz * 1.85) * elev * 0.36;
      const w3 = Math.sin(xCentered * 7.2 - t * 1.4 + fz * 1.1) * elev * 0.18;
      const focusPull = Math.exp(-Math.pow((x - crestX) / (spanW * 0.28), 2) - Math.pow((baseY - crestY) / (spanH * 0.52), 2));
      const dome = elev * 0.26 + focusPull * elev * 0.28;
      const h = (w1 + w2 + w3 + dome) * mask;
      const y = baseY - h;
      const localPeak = FORMA.clamp((w1 + w2 + w3) / Math.max(1, elev * 0.85) * 0.5 + 0.5, 0, 1);
      const crestBright = FORMA.clamp(0.22 + localPeak * 0.64 + focusPull * 0.26, 0, 1) * mask;
      pts.push({ x, y, mask, bright: crestBright });
    }

    for (let i = 0; i < steps; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const m = (a.mask + b.mask) * 0.5;
      if (m < 0.012) continue;
      const rawBr = (a.bright + b.bright) * 0.5;
      const br = Math.pow(rawBr, 1.25);
      const spec = Math.pow(rawBr, 2.5);
      const alpha = FORMA.clamp(m * (0.22 + br * 0.74 * glowStr), 0, 0.95);

      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      if (dark) {
        const cr = Math.round(FORMA.lerp(accent[0] * 0.36, 224, spec * 0.82 + br * 0.28));
        const cg = Math.round(FORMA.lerp(accent[1] * 0.64, 244, spec * 0.82 + br * 0.34));
        const cb = Math.round(FORMA.lerp(accent[2] * 0.94, 255, spec * 0.86 + br * 0.4));
        ctx.strokeStyle = 'rgba(' + cr + ',' + cg + ',' + cb + ',' + alpha.toFixed(3) + ')';
      } else {
        ctx.strokeStyle = rgba(accent, alpha * 0.85);
      }
      ctx.lineWidth = (0.78 + br * 1.18) * Math.max(0.85, minD / 420);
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
      { key: 'rings', labelZh: '光环数量', labelEn: 'Frame Count', type: 'range', defaultValue: 13, min: 7, max: 18, step: 1 },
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
stage.addEventListener('pointerdown', () => { warpBoost = 1.8; });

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
  const count = Math.round(Number(params.rings) || 13);
  const spd = Number(params.depthSpeed) || 1.0;
  warpBoost = Math.max(0, warpBoost - dt * 2.2);

  if (idle.idle) {
    sx.set(0.5 + Math.cos(elapsed * 0.62) * 0.1);
    sy.set(0.5 + Math.sin(elapsed * 0.52) * 0.09);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt) - 0.5;
  const my = sy.step(dt) - 0.5;

  ctx.fillStyle = dark ? '#050608' : '#f4f6fa';
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.5;
  const minD = Math.min(W, H);
  const maxSize = minD * 0.96;
  const flow = (elapsed * spd * 0.36 + warpBoost * 0.2) % 1;

  // Misty luminous cyan-silver core at vanishing point
  const vx = cx + mx * minD * 0.18;
  const vy = cy + my * minD * 0.18;
  const cg = ctx.createRadialGradient(vx, vy, minD * 0.015, vx, vy, minD * 0.38);
  cg.addColorStop(0, dark ? 'rgba(215, 236, 255, 0.44)' : rgba(accent, 0.26));
  cg.addColorStop(0.28, rgba(accent, dark ? 0.26 : 0.14));
  cg.addColorStop(0.68, rgba(accent, dark ? 0.07 : 0.04));
  cg.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = cg;
  ctx.beginPath();
  ctx.arc(vx, vy, minD * 0.38, 0, Math.PI * 2);
  ctx.fill();

  const frames = [];
  for (let i = 0; i < count; i++) {
    const z = ((i / count) + flow) % 1;
    frames.push(z);
  }
  frames.sort((a, b) => a - b);

  const globalTwist = Math.sin(elapsed * 0.52 * spd) * 0.1;
  for (let i = 0; i < frames.length; i++) {
    const z = frames[i];
    const persp = Math.pow(z, 1.48);
    const size = minD * 0.065 + persp * maxSize;
    const cornerR = size * 0.23;
    const ox = cx + mx * minD * 0.22 * (1 - persp);
    const oy = cy + my * minD * 0.22 * (1 - persp);
    const inward = Math.pow(1 - z, 1.22);
    const rot = inward * (0.28 + globalTwist + mx * 0.26) - 0.06;

    const inFade = FORMA.clamp(z / 0.14, 0, 1);
    const outFade = Math.pow(FORMA.clamp((1 - z) / 0.36, 0, 1), 1.15);
    const midBell = 0.28 + 0.72 * Math.sin(z * Math.PI);
    const alpha = inFade * outFade * midBell * (dark ? 0.78 : 0.74);
    if (alpha < 0.015) continue;

    ctx.save();
    ctx.translate(ox, oy);
    ctx.rotate(rot);

    if (dark && z < 0.52) {
      drawRoundedRect(ctx, -size * 0.5, -size * 0.5, size, size, cornerR);
      ctx.fillStyle = rgba(accent, (1 - z / 0.52) * 0.065);
      ctx.fill();
    }

    drawRoundedRect(ctx, -size * 0.5, -size * 0.5, size, size, cornerR);
    if (dark) {
      const hi = FORMA.clamp(1 - z * 0.88, 0, 1);
      const cr = Math.round(FORMA.lerp(32, 215, hi * 0.65));
      const cgC = Math.round(FORMA.lerp(96, 238, hi * 0.68));
      const cb = Math.round(FORMA.lerp(198, 255, hi * 0.75));
      ctx.strokeStyle = 'rgba(' + cr + ',' + cgC + ',' + cb + ',' + alpha.toFixed(3) + ')';
    } else {
      ctx.strokeStyle = rgba(accent, alpha);
    }
    ctx.lineWidth = (1.05 + (1 - z) * 1.05) * Math.max(0.85, minD / 400);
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
      { key: 'nodes', labelZh: '节点数量', labelEn: 'Node Count', type: 'range', defaultValue: 180, min: 100, max: 320, step: 20 },
      { key: 'radius', labelZh: '球体半径', labelEn: 'Radius', type: 'range', defaultValue: 146, min: 90, max: 168, step: 4 },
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
  const n = Math.round(Number(params.nodes) || 180);
  if (n !== cachedN) buildSphere(n);
  const minD = Math.min(W, H);
  const rad = (Number(params.radius) || 146) * (minD / 360);

  if (idle.idle) {
    sx.set(0.5 + Math.sin(elapsed * 0.45) * 0.14);
    sy.set(0.5 + Math.cos(elapsed * 0.38) * 0.1);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt) - 0.5;
  const my = sy.step(dt) - 0.5;
  ptr.pulse = Math.max(0, ptr.pulse - dt * 1.9);

  ctx.fillStyle = dark ? '#050608' : '#f4f6fa';
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.5;
  const fov = minD * 1.45;
  const rotY = elapsed * 0.55 + mx * 2.8;
  const rotX = 0.24 + my * 1.9;
  const cY = Math.cos(rotY), sY = Math.sin(rotY);
  const cX = Math.cos(rotX), sX = Math.sin(rotX);

  // Subtle deep navy inner atmosphere
  const rim = ctx.createRadialGradient(cx, cy, rad * 0.06, cx, cy, rad * 1.16);
  rim.addColorStop(0, rgba(accent, dark ? 0.18 : 0.1));
  rim.addColorStop(0.65, rgba(accent, dark ? 0.055 : 0.03));
  rim.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = rim;
  ctx.beginPath();
  ctx.arc(cx, cy, rad * 1.16, 0, Math.PI * 2);
  ctx.fill();

  // Broad vibrant traveling latitude illumination wave sweeping across the sphere
  const bandY = Math.sin(elapsed * 2.15 - 0.55) * 0.72;
  const bandWidth = 0.78;

  const projected = [];
  for (let i = 0; i < spherePts.length; i++) {
    const p = spherePts[i];
    const dy = p[1] - bandY;
    const bandEnergy = Math.exp(-(dy * dy) / (bandWidth * bandWidth));
    const expand = 1 + bandEnergy * 0.055 + ptr.pulse * 0.12;

    const x0 = p[0] * rad * expand;
    const y0 = p[1] * rad * expand;
    const z0 = p[2] * rad * expand;

    const x1 = x0 * cY + z0 * sY;
    const z1 = -x0 * sY + z0 * cY;
    const y2 = y0 * cX - z1 * sX;
    const z2 = y0 * sX + z1 * cX;

    const sc = fov / (fov + z2 + rad * 1.25);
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
    const lum = e * (0.34 + 0.66 * front);
    const baseAlpha = 0.1 + front * 0.28;
    const alpha = FORMA.clamp(baseAlpha + lum * 0.96, 0.08, 1);
    const dotR = (0.85 + front * 0.8 + lum * 3.1) * q.sc * (minD / 360);

    if (dark && lum > 0.15) {
      const glowR = dotR * (2.9 + lum * 2.2);
      const g = ctx.createRadialGradient(q.x, q.y, dotR * 0.15, q.x, q.y, glowR);
      g.addColorStop(0, rgba(accent, Math.min(0.95, lum * 0.9)));
      g.addColorStop(0.45, rgba(accent, lum * 0.34));
      g.addColorStop(1, rgba(accent, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(q.x, q.y, glowR, 0, Math.PI * 2);
      ctx.fill();
    }

    if (dark) {
      const coreHot = Math.pow(lum, 1.25);
      const cr = Math.round(FORMA.lerp(accent[0] * 0.75, 250, coreHot * 0.92));
      const cg = Math.round(FORMA.lerp(accent[1] * 0.9, 254, coreHot * 0.92));
      const cb = Math.round(FORMA.lerp(230, 255, coreHot * 0.95));
      ctx.fillStyle = 'rgba(' + cr + ',' + cg + ',' + cb + ',' + alpha.toFixed(3) + ')';
    } else {
      ctx.fillStyle = rgba(accent, alpha * 0.92);
    }
    ctx.beginPath();
    ctx.arc(q.x, q.y, Math.max(0.75, dotR), 0, Math.PI * 2);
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
      { key: 'radius', labelZh: '透镜半径', labelEn: 'Lens Radius', type: 'range', defaultValue: 124, min: 76, max: 184, step: 4 },
      { key: 'force', labelZh: '排斥强度', labelEn: 'Force', type: 'range', defaultValue: 1.35, min: 0.4, max: 2.2, step: 0.05 },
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
  const spacing = Math.max(16, Math.round(Math.min(W, H) / 19.5));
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
  const fieldR = (Number(params.radius) || 124) * (minD / 360);
  const force = Number(params.force) || 1.35;

  if (idle.idle) {
    sx.set(0.5 + Math.cos(elapsed * 1.1) * 0.22);
    sy.set(0.5 + Math.sin(elapsed * 0.85) * 0.16);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt) * W;
  const my = sy.step(dt) * H;
  ptr.pulse = Math.max(0, ptr.pulse - dt * 2.2);

  ctx.fillStyle = dark ? '#040507' : '#f4f6fa';
  ctx.fillRect(0, 0, W, H);

  const effR = fieldR * 0.96 * (1 + ptr.pulse * 0.22);

  // Clean spherical dark-cyan lens ambient glow
  const halo = ctx.createRadialGradient(mx, my, 4, mx, my, effR * 1.08);
  halo.addColorStop(0, rgba(accent, dark ? 0.16 : 0.12));
  halo.addColorStop(0.65, rgba(accent, dark ? 0.05 : 0.035));
  halo.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(mx, my, effR * 1.08, 0, Math.PI * 2);
  ctx.fill();

  // Faint hollow center pole reticle inside lens
  ctx.strokeStyle = rgba(accent, dark ? 0.24 : 0.28);
  ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.arc(mx, my, effR * 0.14, 0, Math.PI * 2);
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
      const u = bDist / effR;
      const pushMag = Math.sin(u * Math.PI) * maxPush * (1 + ptr.pulse * 0.5);
      targetX = d.bx + (bdx / bDist) * pushMag;
      targetY = d.by + (bdy / bDist) * pushMag;
      const edgeFade = Math.pow(FORMA.clamp(1 - Math.pow(u, 3.2), 0, 1), 0.58);
      const centerDip = 0.24 + 0.76 * Math.min(1, u * 2.25);
      inLens = edgeFade * centerDip;
    }

    d.vx += (targetX - d.x) * 480 * h;
    d.vy += (targetY - d.y) * 480 * h;
    const damp = Math.exp(-24 * h);
    d.vx *= damp;
    d.vy *= damp;
    d.x += d.vx * h;
    d.y += d.vy * h;

    if (inLens > 0.035) {
      const r = (1.25 + inLens * 2.35) * Math.max(0.85, minD / 390);
      if (dark && inLens > 0.18) {
        const gR = r * 2.65;
        const g = ctx.createRadialGradient(d.x, d.y, r * 0.25, d.x, d.y, gR);
        g.addColorStop(0, rgba(accent, inLens * 0.62));
        g.addColorStop(1, rgba(accent, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(d.x, d.y, gR, 0, Math.PI * 2);
        ctx.fill();
      }
      if (dark) {
        const cr = Math.round(FORMA.lerp(accent[0] * 0.85, 252, inLens * 0.95));
        const cg = Math.round(FORMA.lerp(accent[1] * 0.92, 254, inLens * 0.95));
        const cb = Math.round(FORMA.lerp(240, 255, inLens * 0.96));
        ctx.fillStyle = 'rgba(' + cr + ',' + cg + ',' + cb + ',' + (0.22 + inLens * 0.78).toFixed(3) + ')';
      } else {
        ctx.fillStyle = rgba(accent, 0.24 + inLens * 0.76);
      }
      ctx.beginPath();
      ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = dark ? 'rgba(148,163,184,0.11)' : 'rgba(15,23,42,0.11)';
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
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
canvas.style.cursor = 'pointer';
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

const rxS = new FORMA.Spring(0, { stiffness: 150, damping: 18 });
const ryS = new FORMA.Spring(0, { stiffness: 150, damping: 18 });
const boostS = new FORMA.Spring(1, { stiffness: 200, damping: 20 });
let expanded = false;
stage.addEventListener('pointerdown', () => {
  expanded = !expanded;
  boostS.set(expanded ? 1.55 : 1);
});

function buildRoundedContour(w, h, r, segs) {
  const pts = [];
  const hw = w * 0.5, hh = h * 0.5;
  const rr = Math.min(r, hw, hh);
  const cs = [
    [hw - rr, -hh + rr, -Math.PI * 0.5, 0],
    [hw - rr, hh - rr, 0, Math.PI * 0.5],
    [-hw + rr, hh - rr, Math.PI * 0.5, Math.PI],
    [-hw + rr, -hh + rr, Math.PI, Math.PI * 1.5],
  ];
  for (let i = 0; i < 4; i++) {
    const [cx, cy, a0, a1] = cs[i];
    for (let s = 0; s <= segs; s++) {
      const a = a0 + (a1 - a0) * (s / segs);
      pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
    }
  }
  return pts;
}

const gemContour = buildRoundedContour(1, 1, 0.28, 5).map(([x, y]) => {
  const c = Math.SQRT1_2;
  return [x * c - y * c, x * c + y * c];
});

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [37, 137, 255]);
  const maxTilt = (Number(params.tilt) || 16) * (Math.PI / 180);
  const baseDepth = Number(params.depth) || 28;

  let nx, ny;
  if (idle.idle) {
    nx = Math.sin(elapsed * 0.72) * 0.45;
    ny = Math.cos(elapsed * 0.55) * 0.36;
  } else {
    nx = (ptr.x - 0.5) * 1.65;
    ny = (ptr.y - 0.5) * 1.65;
  }
  rxS.set(-ny * maxTilt);
  ryS.set(nx * maxTilt);
  const rx = rxS.step(dt);
  const ry = ryS.step(dt);
  const d = baseDepth * boostS.step(dt);

  ctx.fillStyle = dark ? '#050608' : '#f1f4f9';
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.5;
  const minD = Math.min(W, H);

  // Subtle ambient background coordinate grid with radial mask
  const bgStep = Math.max(22, Math.round(minD / 14));
  const bgOffX = (W * 0.5) % bgStep;
  const bgOffY = (H * 0.5) % bgStep;
  ctx.save();
  ctx.strokeStyle = dark ? 'rgba(148, 178, 224, 0.048)' : 'rgba(15, 23, 42, 0.055)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = bgOffX; x <= W; x += bgStep) { ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, H); }
  for (let y = bgOffY; y <= H; y += bgStep) { ctx.moveTo(0, y + 0.5); ctx.lineTo(W, y + 0.5); }
  ctx.stroke();
  const vig = ctx.createRadialGradient(cx, cy, minD * 0.12, cx, cy, Math.max(W, H) * 0.62);
  vig.addColorStop(0, dark ? 'rgba(5,6,8,0)' : 'rgba(241,244,249,0)');
  vig.addColorStop(1, dark ? 'rgba(5,6,8,0.94)' : 'rgba(241,244,249,0.92)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  // 3D rotation helper (X pitch, Y yaw)
  const cX = Math.cos(rx), sX = Math.sin(rx);
  const cY = Math.cos(ry), sY = Math.sin(ry);
  const fov = minD * 2.45;

  function proj(lx, ly, lz) {
    const y1 = ly * cX - lz * sX;
    const z1 = ly * sX + lz * cX;
    const x2 = lx * cY + z1 * sY;
    const z2 = -lx * sY + z1 * cY;
    const sc = fov / (fov - z2);
    return [cx + x2 * sc, cy + y1 * sc, sc];
  }

  const cardW = Math.min(W * 0.44, minD * 0.72);
  const cardH = cardW * 0.77;
  const cardR = Math.max(16, cardW * 0.082);
  const cardContour = buildRoundedContour(cardW, cardH, cardR, 6);
  const slabThick = Math.max(5, minD * 0.015);

  // Soft elevation shadow behind card
  const shP = proj(-ry * 42, rx * 42 + 12, -slabThick * 2);
  const shG = ctx.createRadialGradient(shP[0], shP[1], cardW * 0.12, shP[0], shP[1], cardW * 0.72);
  shG.addColorStop(0, dark ? 'rgba(0,0,0,0.82)' : 'rgba(15,23,42,0.16)');
  shG.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = shG;
  ctx.beginPath();
  ctx.arc(shP[0], shP[1], cardW * 0.72, 0, Math.PI * 2);
  ctx.fill();

  // Subtle extruded smoked-glass edge thickness
  const frontPts = cardContour.map(([x, y]) => proj(x, y, 0));
  const backPts = cardContour.map(([x, y]) => proj(x, y, -slabThick));
  ctx.fillStyle = dark ? 'rgba(20, 28, 44, 0.86)' : 'rgba(190, 204, 224, 0.78)';
  ctx.beginPath();
  for (let i = 0; i < frontPts.length; i++) {
    const ni = (i + 1) % frontPts.length;
    ctx.moveTo(frontPts[i][0], frontPts[i][1]);
    ctx.lineTo(frontPts[ni][0], frontPts[ni][1]);
    ctx.lineTo(backPts[ni][0], backPts[ni][1]);
    ctx.lineTo(backPts[i][0], backPts[i][1]);
    ctx.closePath();
  }
  ctx.fill();

  // Main obsidian smoked-glass spatial card face
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(frontPts[0][0], frontPts[0][1]);
  for (let i = 1; i < frontPts.length; i++) ctx.lineTo(frontPts[i][0], frontPts[i][1]);
  ctx.closePath();

  const cardBg = ctx.createLinearGradient(cx - cardW * 0.5, cy - cardH * 0.5, cx + cardW * 0.5, cy + cardH * 0.5);
  if (dark) {
    cardBg.addColorStop(0, '#0d111b');
    cardBg.addColorStop(0.55, '#080b12');
    cardBg.addColorStop(1, '#05070c');
  } else {
    cardBg.addColorStop(0, '#ffffff');
    cardBg.addColorStop(1, '#e8eef8');
  }
  ctx.fillStyle = cardBg;
  ctx.fill();
  ctx.clip();

  // Interior projected micro-grid on card surface
  const gStep = Math.max(15, cardW / 13);
  ctx.strokeStyle = dark ? 'rgba(155, 192, 255, 0.065)' : 'rgba(15, 23, 42, 0.06)';
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  for (let gx = -cardW * 0.5; gx <= cardW * 0.5; gx += gStep) {
    const a = proj(gx, -cardH * 0.52, 0.2);
    const b = proj(gx, cardH * 0.52, 0.2);
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(b[0], b[1]);
  }
  for (let gy = -cardH * 0.5; gy <= cardH * 0.5; gy += gStep) {
    const a = proj(-cardW * 0.52, gy, 0.2);
    const b = proj(cardW * 0.52, gy, 0.2);
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(b[0], b[1]);
  }
  ctx.stroke();

  // Subtle ambient sapphire center pool on card plane
  const cPool = proj(0, 0, 0.5);
  const poolG = ctx.createRadialGradient(cPool[0], cPool[1], 4, cPool[0], cPool[1], cardW * 0.4);
  poolG.addColorStop(0, rgba(accent, dark ? 0.2 : 0.16));
  poolG.addColorStop(0.55, rgba(accent, dark ? 0.05 : 0.04));
  poolG.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = poolG;
  ctx.fillRect(0, 0, W, H);

  // Dynamic diagonal specular sheen across card face
  const sheenP = proj(-ry * cardW * 1.4, rx * cardH * 1.4, 0.5);
  const shSheen = ctx.createRadialGradient(sheenP[0], sheenP[1], 4, sheenP[0], sheenP[1], cardW * 0.65);
  shSheen.addColorStop(0, dark ? 'rgba(180, 222, 255, 0.1)' : 'rgba(255,255,255,0.55)');
  shSheen.addColorStop(1, 'rgba(180, 222, 255, 0)');
  ctx.fillStyle = shSheen;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  // Crisp luminous glass card border hairline
  ctx.strokeStyle = dark ? 'rgba(186, 214, 255, 0.15)' : 'rgba(15, 23, 42, 0.1)';
  ctx.lineWidth = 1.05;
  ctx.beginPath();
  ctx.moveTo(frontPts[0][0], frontPts[0][1]);
  for (let i = 1; i < frontPts.length; i++) ctx.lineTo(frontPts[i][0], frontPts[i][1]);
  ctx.closePath();
  ctx.stroke();

  // Two floating 3D parallax concentric target rings
  function drawParallaxRing(radius, zOff, alpha) {
    const segs = 64;
    ctx.beginPath();
    for (let s = 0; s <= segs; s++) {
      const a = (s / segs) * Math.PI * 2;
      const p = proj(Math.cos(a) * radius, Math.sin(a) * radius, zOff);
      if (s === 0) ctx.moveTo(p[0], p[1]);
      else ctx.lineTo(p[0], p[1]);
    }
    ctx.closePath();
    ctx.strokeStyle = dark ? 'rgba(156, 206, 255, ' + alpha + ')' : rgba(accent, alpha);
    ctx.lineWidth = 0.95;
    ctx.stroke();
  }
  drawParallaxRing(cardH * 0.27, d * 0.45, 0.15);
  drawParallaxRing(cardH * 0.18, d * 0.88, 0.26);

  // Projected soft sapphire shadow cast onto the card surface beneath the floating gem
  const gsP = proj(-ry * d * 0.45, rx * d * 0.45, 1.0);
  const gsR = cardH * 0.21;
  const gsG = ctx.createRadialGradient(gsP[0], gsP[1], 2, gsP[0], gsP[1], gsR);
  gsG.addColorStop(0, rgba(accent, dark ? 0.52 : 0.32));
  gsG.addColorStop(0.55, rgba(accent, dark ? 0.16 : 0.1));
  gsG.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = gsG;
  ctx.beginPath();
  ctx.arc(gsP[0], gsP[1], gsR, 0, Math.PI * 2);
  ctx.fill();

  // Sculpted 3D floating luminous sapphire rounded-diamond gem
  const gemZ = d * 1.48;
  const gemSize = cardH * 0.21;
  const gemCenter = proj(0, 0, gemZ);
  const gemPts = gemContour.map(([gx, gy]) => proj(gx * gemSize, gy * gemSize, gemZ));
  const gemBack = gemContour.map(([gx, gy]) => proj(gx * gemSize, gy * gemSize, gemZ - 5));

  // Soft outer gem halo
  const gemHalo = ctx.createRadialGradient(gemCenter[0], gemCenter[1], gemSize * 0.12, gemCenter[0], gemCenter[1], gemSize * 1.25);
  gemHalo.addColorStop(0, rgba(accent, 0.55));
  gemHalo.addColorStop(0.5, rgba(accent, 0.16));
  gemHalo.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = gemHalo;
  ctx.beginPath();
  ctx.arc(gemCenter[0], gemCenter[1], gemSize * 1.25, 0, Math.PI * 2);
  ctx.fill();

  // Gem 3D bevel edge
  ctx.fillStyle = rgba([Math.round(accent[0] * 0.5), Math.round(accent[1] * 0.62), 215], 0.92);
  ctx.beginPath();
  for (let i = 0; i < gemPts.length; i++) {
    const ni = (i + 1) % gemPts.length;
    ctx.moveTo(gemPts[i][0], gemPts[i][1]);
    ctx.lineTo(gemPts[ni][0], gemPts[ni][1]);
    ctx.lineTo(gemBack[ni][0], gemBack[ni][1]);
    ctx.lineTo(gemBack[i][0], gemBack[i][1]);
    ctx.closePath();
  }
  ctx.fill();

  // Gem front glossy sapphire face
  ctx.beginPath();
  ctx.moveTo(gemPts[0][0], gemPts[0][1]);
  for (let i = 1; i < gemPts.length; i++) ctx.lineTo(gemPts[i][0], gemPts[i][1]);
  ctx.closePath();

  const gemFill = ctx.createLinearGradient(
    gemCenter[0] - gemSize * 0.5, gemCenter[1] - gemSize * 0.5,
    gemCenter[0] + gemSize * 0.5, gemCenter[1] + gemSize * 0.5
  );
  gemFill.addColorStop(0, '#93d5ff');
  gemFill.addColorStop(0.38, rgba(accent, 1));
  gemFill.addColorStop(1, 'rgba(' + Math.round(accent[0] * 0.45) + ',' + Math.round(accent[1] * 0.55) + ',185,1)');
  ctx.fillStyle = gemFill;
  ctx.fill();

  // Crisp glossy specular hotspot on top-left of gem
  const hlX = gemCenter[0] - gemSize * 0.16 - ry * 12;
  const hlY = gemCenter[1] - gemSize * 0.18 + rx * 12;
  const hlG = ctx.createRadialGradient(hlX, hlY, 0.5, hlX, hlY, gemSize * 0.48);
  hlG.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
  hlG.addColorStop(0.45, 'rgba(186, 232, 255, 0.45)');
  hlG.addColorStop(1, 'rgba(186, 232, 255, 0)');
  ctx.save();
  ctx.clip();
  ctx.fillStyle = hlG;
  ctx.fillRect(gemCenter[0] - gemSize, gemCenter[1] - gemSize, gemSize * 2, gemSize * 2);
  ctx.restore();

  // Crisp bright rim border around sapphire gem
  ctx.strokeStyle = 'rgba(220, 242, 255, 0.78)';
  ctx.lineWidth = 1.15;
  ctx.stroke();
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
    summaryZh: '浅冰蓝丝绸纸面上游移着有机折射焦散光影，斜向柔白日光带轻盈掠过，指针与点击激起清澈水波涟漪。',
    summaryEn: 'Organic refracted silk-water caustics washed by sweeping diagonal white sunbeams with interactive circular water ripples.',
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
${WEBGL_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

// Ring buffer of interactive expanding water-drop ripple waves (x, y, birthTime, strength)
const MAX_RIPPLES = 6;
const ripples = new Float32Array(MAX_RIPPLES * 4);
let rippleIdx = 0;
let lastHoverRipple = -10;
let simTime = 0;

function spawnRipple(nx, ny, strength) {
  const base = rippleIdx * 4;
  ripples[base] = nx;
  ripples[base + 1] = 1.0 - ny;
  ripples[base + 2] = simTime;
  ripples[base + 3] = strength;
  rippleIdx = (rippleIdx + 1) % MAX_RIPPLES;
}

stage.addEventListener('pointerdown', (e) => {
  const r = stage.getBoundingClientRect();
  const nx = FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 1);
  const ny = FORMA.clamp((e.clientY - r.top) / Math.max(1, r.height), 0, 1);
  spawnRipple(nx, ny, 1.35);
});
stage.addEventListener('pointermove', (e) => {
  if (simTime - lastHoverRipple > (ptr.down ? 0.12 : 0.28)) {
    const r = stage.getBoundingClientRect();
    const nx = FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 1);
    const ny = FORMA.clamp((e.clientY - r.top) / Math.max(1, r.height), 0, 1);
    spawnRipple(nx, ny, ptr.down ? 1.15 : 0.72);
    lastHoverRipple = simTime;
  }
});

const fsSrc = \`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;

uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPtr;
uniform float uIntensity;
uniform float uScale;
uniform vec3 uAccent;
uniform float uDark;
uniform vec4 uRipples[6];

vec2 hash22(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return fract(sin(p) * 43758.5453);
}

// Smooth organic Voronoi caustic ridge field (zero square grid artifacts!)
float causticLayer(vec2 p, float t) {
  vec2 n = floor(p);
  vec2 f = fract(p);
  float d1 = 8.0;
  float d2 = 8.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 o = hash22(n + g);
      o = 0.5 + 0.44 * sin(t + 6.2831 * o);
      vec2 r = g + o - f;
      float d = dot(r, r);
      if (d < d1) {
        d2 = d1;
        d1 = d;
      } else if (d < d2) {
        d2 = d;
      }
    }
  }
  float edge = sqrt(d2) - sqrt(d1);
  return smoothstep(0.32, 0.0, edge);
}

float silkNoise(vec2 p, float t) {
  float v = 0.0;
  v += sin(p.x * 1.4 + t * 0.65) * cos(p.y * 1.2 - t * 0.52);
  v += 0.55 * sin((p.x * 2.1 - p.y * 1.8) + t * 0.85);
  v += 0.35 * cos((p.x * 3.0 + p.y * 2.6) - t * 0.72);
  return v * 0.5 + 0.5;
}

void main() {
  vec2 aspect = vec2(uRes.x / max(1.0, uRes.y), 1.0);
  vec2 uv = vUv;
  vec2 p = (uv - 0.5) * aspect;

  // Accumulate expanding circular water-drop ripple rings (refraction + bright crests)
  vec2 rippleDisp = vec2(0.0);
  float rippleHighlight = 0.0;
  for (int i = 0; i < 6; i++) {
    vec4 rp = uRipples[i];
    float str = rp.w;
    if (str <= 0.001) continue;
    float age = uTime - rp.z;
    if (age < 0.0 || age > 2.8) continue;
    vec2 diff = (uv - rp.xy) * aspect;
    float dist = length(diff) + 0.0001;
    float radius = age * 0.34;
    float band = dist - radius;
    float env = exp(-band * band * 120.0) * exp(-age * 1.15) * str;
    float wave = sin(band * 52.0 - age * 4.5);
    float ringCrest = smoothstep(0.35, 1.0, wave) * env;
    rippleDisp += (diff / dist) * wave * env * 0.042;
    rippleHighlight += ringCrest * 1.15;
    // Secondary crisp concentric inner echo ring
    float band2 = dist - radius * 0.66;
    float env2 = exp(-band2 * band2 * 180.0) * exp(-age * 1.35) * str * 0.65;
    float wave2 = sin(band2 * 64.0);
    rippleDisp += (diff / dist) * wave2 * env2 * 0.024;
    rippleHighlight += smoothstep(0.4, 1.0, wave2) * env2 * 0.85;
  }

  // Gentle organic domain warp
  float t = uTime * 0.72;
  vec2 q = (p + rippleDisp) * (3.3 * uScale);
  vec2 warp = vec2(
    sin(q.y * 1.15 + t * 0.9) * 0.38 + cos((q.x + q.y) * 0.8 - t * 0.65) * 0.22,
    cos(q.x * 1.1 - t * 0.82) * 0.38 + sin((q.x - q.y) * 0.85 + t * 0.7) * 0.22
  );
  vec2 qw = q + warp;

  // Dual counter-drifting organic caustic sheets with crisp filament contrast
  float c1 = pow(causticLayer(qw + vec2(t * 0.28, -t * 0.18), t * 1.35), 1.65);
  float c2 = pow(causticLayer(qw * 1.35 - vec2(t * 0.22, t * 0.26) + 3.1, t * 1.1 + 1.4), 1.65);
  float caustics = clamp((c1 * 0.85 + c2 * 0.65) * uIntensity, 0.0, 1.25);

  // Distinct sweeping diagonal pure-white sunlight shafts contrasting against sky-blue silk water
  float diag = (p.x * 0.72 + p.y * 0.69);
  float band1 = exp(-pow(diag - sin(t * 0.62) * 0.36, 2.0) * 18.0);
  float band2 = exp(-pow(diag + 0.50 - cos(t * 0.48 + 1.1) * 0.26, 2.0) * 24.0) * 0.85;
  float band3 = exp(-pow(diag - 0.52 + sin(t * 0.44 + 2.2) * 0.24, 2.0) * 26.0) * 0.72;
  float silkPatch = silkNoise(p * 2.4 + warp * 0.35, t);
  float sunwash = clamp((band1 * 0.92 + band2 + band3) * (0.68 + 0.42 * silkPatch) * uIntensity, 0.0, 1.0);

  // Soft pointer specular focus
  float pDist = length((uv - vec2(uPtr.x, 1.0 - uPtr.y)) * aspect);
  float ptrGlow = exp(-pDist * pDist * 14.0) * 0.24 * uIntensity;

  vec3 col;
  if (uDark > 0.5) {
    vec3 deep = vec3(0.03, 0.055, 0.105);
    vec3 mid = mix(vec3(0.07, 0.14, 0.26), uAccent * 0.55, 0.5);
    col = mix(deep, mid, silkPatch * 0.65 + sunwash * 0.4);
    col += mix(uAccent, vec3(0.88, 0.96, 1.0), 0.55) * (caustics * 0.55 + rippleHighlight * 0.75);
    col += vec3(0.75, 0.9, 1.0) * (sunwash * 0.24 + ptrGlow * 0.35);
  } else {
    // Crisp icy sky-blue silk-water valleys so organic white caustic filaments & circular ripples POP!
    vec3 baseSky = mix(vec3(0.75, 0.855, 0.965), mix(vec3(0.79, 0.885, 0.975), uAccent, 0.35), 0.5);
    vec3 softIce = vec3(0.84, 0.915, 0.985);
    vec3 pureSun = vec3(0.996, 0.998, 1.0);
    col = mix(baseSky, softIce, silkPatch * 0.72);
    // Crisp organic white refracted caustic web
    col = mix(col, pureSun, clamp(caustics * 0.78, 0.0, 0.92));
    // Sweeping diagonal sunlit silk bands
    col = mix(col, pureSun, clamp(sunwash * 0.86 + ptrGlow, 0.0, 0.95));
    // High-contrast concentric water-drop ripple troughs (deeper cyan-blue) & crisp white specular crests
    col -= vec3(0.16, 0.09, 0.02) * clamp(length(rippleDisp) * 20.0, 0.0, 0.42);
    col = mix(col, pureSun, clamp(rippleHighlight * 0.96, 0.0, 0.98));
  }

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
\`;

const gpu = buildQuadProgram(fsSrc);
let uRes, uTime, uPtr, uIntensity, uScale, uAccent, uDark, uRipples;
if (gpu && gl) {
  uRes = gl.getUniformLocation(gpu.prog, 'uRes');
  uTime = gl.getUniformLocation(gpu.prog, 'uTime');
  uPtr = gl.getUniformLocation(gpu.prog, 'uPtr');
  uIntensity = gl.getUniformLocation(gpu.prog, 'uIntensity');
  uScale = gl.getUniformLocation(gpu.prog, 'uScale');
  uAccent = gl.getUniformLocation(gpu.prog, 'uAccent');
  uDark = gl.getUniformLocation(gpu.prog, 'uDark');
  uRipples = gl.getUniformLocation(gpu.prog, 'uRipples[0]');
}

FORMA.createLoop(({ dt, elapsed }) => {
  simTime = elapsed;
  if (!gpu || !gl) return;
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb01(params.accent, [0.58, 0.77, 0.99]);
  const intensity = Number(params.intensity) || 1.0;
  const sc = Number(params.scale) || 1.0;

  if (idle.idle) {
    sx.set(0.5 + Math.sin(elapsed * 0.5) * 0.24);
    sy.set(0.5 + Math.cos(elapsed * 0.4) * 0.2);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt);
  const my = sy.step(dt);

  gl.useProgram(gpu.prog);
  gl.bindVertexArray(gpu.vao);
  gl.uniform2f(uRes, canvas.width, canvas.height);
  gl.uniform1f(uTime, elapsed);
  gl.uniform2f(uPtr, mx, my);
  gl.uniform1f(uIntensity, intensity);
  gl.uniform1f(uScale, sc);
  gl.uniform3f(uAccent, accent[0], accent[1], accent[2]);
  gl.uniform1f(uDark, dark ? 1.0 : 0.0);
  gl.uniform4fv(uRipples, ripples);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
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
      { key: 'einsteinRadius', labelZh: '爱因斯坦环', labelEn: 'Lens Radius', type: 'range', defaultValue: 82, min: 44, max: 110, step: 2 },
      { key: 'stars', labelZh: '恒星密度', labelEn: 'Star Count', type: 'range', defaultValue: 240, min: 100, max: 360, step: 20 },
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
      r: 0.45 + Math.pow(rand(), 2.1) * 1.45,
      tw: rand() * Math.PI * 2,
    });
  }
}
seedStars(240);

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [59, 158, 255]);
  const targetStars = Math.round(Number(params.stars) || 240);
  if (starData.length !== targetStars) seedStars(targetStars);
  const minD = Math.min(W, H);
  const er = (Number(params.einsteinRadius) || 82) * (minD / 360);

  if (idle.idle) {
    sx.set(0.5 + Math.cos(elapsed * 0.85) * 0.19);
    sy.set(0.5 + Math.sin(elapsed * 0.62) * 0.12);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const lx = sx.step(dt) * W;
  const ly = sy.step(dt) * H;
  ptr.pulse = Math.max(0, ptr.pulse - dt * 1.8);
  const R = er * (1 + ptr.pulse * 0.16);

  ctx.fillStyle = dark ? '#050608' : '#eef2f7';
  ctx.fillRect(0, 0, W, H);

  // Smooth C-infinity gravitational radial deflection
  function deflectPt(bx, by) {
    const dx = bx - lx;
    const dy = by - ly;
    const d2 = dx * dx + dy * dy;
    const d = Math.sqrt(d2) || 0.0001;
    const nd = Math.sqrt(d2 + R * R * 1.24);
    const e = FORMA.clamp((nd - d) / (R * 0.9), 0, 1);
    return [lx + (dx / d) * nd, ly + (dy / d) * nd, e];
  }

  // Deep-space lensed coordinate grid
  const step = Math.max(24, Math.round(minD / 12.2));
  const sub = 10;
  const maxSeg = step * 1.5;
  const startX = ((W * 0.5) % step) - step;
  const startY = ((H * 0.5) % step) - step;
  const cols = Math.ceil((W - startX) / step) + 2;
  const rows = Math.ceil((H - startY) / step) + 2;

  ctx.lineWidth = Math.max(0.8, minD / 450);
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
          ? 'rgba(' + Math.round(FORMA.lerp(132, 224, e)) + ',' + Math.round(FORMA.lerp(174, 242, e)) + ',255,' + (0.15 + e * 0.48).toFixed(3) + ')'
          : rgba(accent, 0.14 + e * 0.44);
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
          ? 'rgba(' + Math.round(FORMA.lerp(132, 224, e)) + ',' + Math.round(FORMA.lerp(174, 242, e)) + ',255,' + (0.15 + e * 0.48).toFixed(3) + ')'
          : rgba(accent, 0.14 + e * 0.44);
        ctx.beginPath();
        ctx.moveTo(prev[0], prev[1]);
        ctx.lineTo(cur[0], cur[1]);
        ctx.stroke();
      }
      prev = cur;
    }
  }

  // Deep-space starfield with subtle tangential lensing arcs near Einstein ring
  for (let i = 0; i < starData.length; i++) {
    const st = starData[i];
    const [ix, iy, stretch] = deflectPt(st.u * W, st.v * H);
    const tw = 0.52 + 0.48 * Math.sin(elapsed * 2.4 + st.tw);
    const alpha = (0.3 + stretch * 0.65) * tw;
    if (stretch > 0.32) {
      const ang = Math.atan2(iy - ly, ix - lx) + Math.PI * 0.5;
      const arcL = st.r * (1.8 + stretch * 5.2);
      ctx.strokeStyle = dark
        ? 'rgba(225,244,255,' + alpha.toFixed(3) + ')'
        : 'rgba(15,23,42,' + (alpha * 0.7).toFixed(3) + ')';
      ctx.lineWidth = Math.max(0.85, st.r * 0.9);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(ix - Math.cos(ang) * arcL, iy - Math.sin(ang) * arcL);
      ctx.lineTo(ix + Math.cos(ang) * arcL, iy + Math.sin(ang) * arcL);
      ctx.stroke();
    } else {
      ctx.fillStyle = dark
        ? 'rgba(228,242,255,' + alpha.toFixed(3) + ')'
        : 'rgba(15,23,42,' + (alpha * 0.75).toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(ix, iy, st.r * (1 + stretch * 0.35), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Wide radiant outer sapphire lensing bloom
  const halo = ctx.createRadialGradient(lx, ly, R * 0.56, lx, ly, R * 2.45);
  halo.addColorStop(0, dark ? 'rgba(0,0,0,0.98)' : 'rgba(10,16,28,0.85)');
  halo.addColorStop(0.24, rgba(accent, dark ? 0.62 : 0.48));
  halo.addColorStop(0.48, rgba(accent, dark ? 0.22 : 0.16));
  halo.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(lx, ly, R * 2.45, 0, Math.PI * 2);
  ctx.fill();

  // Pure obsidian event horizon core
  ctx.fillStyle = '#020305';
  ctx.beginPath();
  ctx.arc(lx, ly, R * 0.67, 0, Math.PI * 2);
  ctx.fill();

  // Distinct glowing inner photon echo ring (twin-ring black hole signature)
  const innerR = R * 0.77;
  ctx.strokeStyle = rgba(accent, 0.28);
  ctx.lineWidth = Math.max(3.2, R * 0.075);
  ctx.beginPath();
  ctx.arc(lx, ly, innerR, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(175, 226, 255, 0.72)';
  ctx.lineWidth = Math.max(1.2, R * 0.022);
  ctx.beginPath();
  ctx.arc(lx, ly, innerR, 0, Math.PI * 2);
  ctx.stroke();

  // Blazing electric sapphire-white outer Einstein photon ring
  const ringR = R * 0.99;
  const ringPasses = [
    { w: R * 0.24, col: rgba(accent, 0.26) },
    { w: R * 0.125, col: rgba(accent, 0.64) },
    { w: R * 0.058, col: 'rgba(188, 236, 255, 0.95)' },
    { w: R * 0.026, col: 'rgba(255, 255, 255, 0.99)' },
  ];
  for (let i = 0; i < ringPasses.length; i++) {
    ctx.strokeStyle = ringPasses[i].col;
    ctx.lineWidth = Math.max(1, ringPasses[i].w);
    ctx.beginPath();
    ctx.arc(lx, ly, ringR, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Rotating relativistic Doppler highlight crescent along Einstein ring
  const dopA = elapsed * 0.72;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.lineWidth = Math.max(1.8, R * 0.042);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(lx, ly, ringR, dopA, dopA + 1.55);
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
      { key: 'aperture', labelZh: '透光开合', labelEn: 'Aperture', type: 'range', defaultValue: 0.62, min: 0.25, max: 0.84, step: 0.02 },
      { key: 'warmth', labelZh: '日光暖度', labelEn: 'Sun Warmth', type: 'range', defaultValue: 0.08, min: 0, max: 1, step: 0.05 },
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
  const aperture = Number(params.aperture) || 0.62;
  const warmth = Number(params.warmth ?? 0.08);

  if (idle.idle) {
    sx.set(0.5 + Math.sin(elapsed * 0.52) * 0.22);
    sy.set(0.5 + Math.cos(elapsed * 0.42) * 0.16);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt);
  const my = sy.step(dt);

  // Cool sunlit Scandinavian plaster wall (crisp slate-blue shadow contrast)
  const wallG = ctx.createLinearGradient(W, 0, 0, H);
  if (dark) {
    wallG.addColorStop(0, '#131b2b');
    wallG.addColorStop(0.55, '#0c111c');
    wallG.addColorStop(1, '#070a10');
  } else {
    wallG.addColorStop(0, '#dbe5f3');
    wallG.addColorStop(0.5, '#cbd8e9');
    wallG.addColorStop(1, '#bbc9de');
  }
  ctx.fillStyle = wallG;
  ctx.fillRect(0, 0, W, H);

  const minD = Math.min(W, H);
  const winW = Math.min(W * 0.66, minD * 0.94);
  const winH = Math.min(H * 0.74, minD * 0.78);
  const angle = -0.46 + (mx - 0.5) * 0.22;
  const openRatio = FORMA.clamp((aperture - 0.08) + (my - 0.5) * 0.22 + Math.sin(elapsed * 0.8) * 0.065, 0.22, 0.72);
  const driftX = (mx - 0.5) * minD * 0.14 + Math.sin(elapsed * 0.62) * minD * 0.04;
  const driftY = (my - 0.5) * minD * 0.08 + Math.cos(elapsed * 0.5) * minD * 0.03;

  const sunR = 255;
  const sunG = Math.round(FORMA.lerp(254, 246, warmth));
  const sunB = Math.round(FORMA.lerp(255, 226, warmth));
  const peakA = dark ? 0.3 : 0.96;

  ctx.save();
  ctx.translate(W * 0.5 + driftX, H * 0.52 + driftY);
  ctx.rotate(angle);
  ctx.transform(1, 0, -0.16, 1, 0, 0);

  // Subtle sunlit room-bounce aura (restrained so slate shadows between slats stay crisp!)
  const bounce = ctx.createRadialGradient(0, 0, winW * 0.08, 0, 0, winW * 0.72);
  bounce.addColorStop(0, 'rgba(' + sunR + ',' + sunG + ',' + sunB + ',' + (dark ? 0.1 : 0.2) + ')');
  bounce.addColorStop(0.6, 'rgba(' + sunR + ',' + sunG + ',' + sunB + ',' + (dark ? 0.03 : 0.06) + ')');
  bounce.addColorStop(1, 'rgba(' + sunR + ',' + sunG + ',' + sunB + ',0)');
  ctx.fillStyle = bounce;
  ctx.fillRect(-winW * 0.85, -winH * 0.85, winW * 1.7, winH * 1.7);

  const pitch = winH / slats;
  const slatH = pitch * openRatio;
  const mullionW = Math.max(9, winW * 0.036);
  const paneW = (winW - mullionW) * 0.5;
  const feather = Math.max(4.5, slatH * 0.22);

  function drawSunSlat(x, y, w, h, topFadeMul) {
    // Multi-pass soft optical penumbra + bright crisp sunlit core
    const layers = [
      { padX: feather * 1.45, padY: feather * 0.72, a: peakA * 0.22 * topFadeMul },
      { padX: feather * 0.72, padY: feather * 0.32, a: peakA * 0.52 * topFadeMul },
      { padX: 0, padY: 0, a: peakA * topFadeMul },
    ];
    for (let k = 0; k < layers.length; k++) {
      const L = layers[k];
      const rx = x - L.padX;
      const ry = y - L.padY;
      const rw = w + L.padX * 2;
      const rh = h + L.padY * 2;
      const g = ctx.createLinearGradient(rx, ry, rx + rw, ry);
      g.addColorStop(0, 'rgba(' + sunR + ',' + sunG + ',' + sunB + ',0)');
      g.addColorStop(0.06, 'rgba(' + sunR + ',' + sunG + ',' + sunB + ',' + L.a.toFixed(3) + ')');
      g.addColorStop(0.94, 'rgba(' + sunR + ',' + sunG + ',' + sunB + ',' + L.a.toFixed(3) + ')');
      g.addColorStop(1, 'rgba(' + sunR + ',' + sunG + ',' + sunB + ',0)');
      ctx.fillStyle = g;
      ctx.fillRect(rx, ry, rw, rh);
    }
  }

  for (let i = 0; i < slats; i++) {
    const sy0 = -winH * 0.5 + i * pitch + (pitch - slatH) * 0.5;
    const sway = Math.sin(elapsed * 0.85 + i * 0.38) * 1.8;
    const fadeMul = 0.88 + 0.12 * (1 - i / Math.max(1, slats - 1));
    drawSunSlat(-winW * 0.5, sy0 + sway, paneW, slatH, fadeMul);
    drawSunSlat(mullionW * 0.5, sy0 + sway, paneW, slatH, fadeMul);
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
      { key: 'levels', labelZh: '等高线阶数', labelEn: 'Contour Levels', type: 'range', defaultValue: 20, min: 12, max: 28, step: 1 },
      { key: 'relief', labelZh: '地形起伏', labelEn: 'Relief', type: 'range', defaultValue: 1.0, min: 0.4, max: 1.8, step: 0.1 },
      { key: 'accent', labelZh: '海拔光色', labelEn: 'Contour Glow', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${WEBGL_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

const fsSrc = \`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;

uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPtr;
uniform float uLevels;
uniform float uRelief;
uniform float uPulse;
uniform vec3 uAccent;
uniform float uDark;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.52;
  mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * vnoise(p);
    p = rot * p * 2.02 + vec2(11.3, 7.7);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 aspect = vec2(uRes.x / max(1.0, uRes.y), 1.0);
  vec2 uv = vUv;
  vec2 p = (uv - 0.5) * aspect;
  vec2 center = (vec2(uPtr.x, 1.0 - uPtr.y) - 0.5) * aspect;

  float t = uTime * 0.58;
  float breath = 0.82 + 0.24 * sin(uTime * 1.55) + uPulse * 0.22;

  // Expansive central mountain dome + secondary satellite ridges spanning the entire frame
  vec2 d = p - center * 0.55;
  float r2 = dot(d, d);
  float mainPeak = exp(-r2 * 4.2) * 1.48 * breath;
  vec2 r1Pos = center * 0.5 + vec2(sin(t * 0.9) * 0.26, cos(t * 0.72) * 0.16);
  vec2 r2Pos = center * 0.5 + vec2(-cos(t * 0.68) * 0.28, sin(t * 0.84) * 0.18);
  float sub1 = exp(-dot(p - r1Pos, p - r1Pos) * 9.5) * 0.56;
  float sub2 = exp(-dot(p - r2Pos, p - r2Pos) * 11.0) * 0.48;

  // Organic multi-octave undulating terrain extending edge-to-edge
  vec2 np = p * 2.35 + vec2(t * 0.22, -t * 0.16);
  float warp = fbm(np * 0.85 - vec2(t * 0.18, t * 0.14));
  float terrain = fbm(np + vec2(warp * 0.85, -warp * 0.75)) * 0.92;
  float foothill = fbm(p * 4.1 - vec2(t * 0.12, -t * 0.15)) * 0.26;

  float h = (mainPeak + sub1 + sub2 + terrain + foothill) * uRelief;

  // Razor-sharp fwidth-antialiased topographic isolines
  float scaled = h * (uLevels * 0.46);
  float frac = abs(fract(scaled - 0.5) - 0.5);
  float fw = max(0.0025, fwidth(scaled));
  float lineMask = 1.0 - smoothstep(0.0, fw * 1.55, frac);
  float haloMask = 1.0 - smoothstep(0.0, fw * 5.2, frac);

  // Altitude luminance mapping: rich deep blue outer foothills -> vivid sapphire mid -> blazing ice-white summit rings
  float altNorm = clamp((h - 0.42) / 1.95, 0.0, 1.0);
  float midBlue = smoothstep(0.04, 0.58, altNorm);
  float summitLit = smoothstep(0.32, 0.92, altNorm);
  float peakWhite = pow(summitLit, 1.35);

  vec3 royal = vec3(0.14, 0.46, 0.98);
  vec3 ice = vec3(0.94, 0.985, 1.0);

  vec3 col;
  if (uDark > 0.5) {
    vec3 bg = vec3(0.018, 0.022, 0.032);
    // Volumetric deep sapphire summit aura
    bg += royal * exp(-r2 * 4.6) * (0.22 * breath);
    bg += uAccent * exp(-r2 * 9.0) * (0.08 * breath);

    vec3 lineCol = mix(vec3(0.11, 0.24, 0.48), mix(royal, uAccent, 0.58), midBlue);
    lineCol = mix(lineCol, ice, peakWhite * 0.94);

    float lineAlpha = 0.26 + midBlue * 0.44 + summitLit * 0.36;
    col = bg + lineCol * (lineMask * lineAlpha);
    // Soft luminous sapphire bloom along elevated contour lines
    col += mix(royal, uAccent, 0.65) * (haloMask * summitLit * 0.36);
  } else {
    vec3 bg = vec3(0.965, 0.975, 0.99);
    vec3 lineCol = mix(vec3(0.55, 0.64, 0.76), mix(royal, uAccent, 0.45), summitLit);
    col = mix(bg, lineCol, lineMask * (0.28 + summitLit * 0.65));
  }

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
\`;

const gpu = buildQuadProgram(fsSrc);
let uRes, uTime, uPtr, uLevels, uRelief, uPulse, uAccent, uDark;
if (gpu && gl) {
  uRes = gl.getUniformLocation(gpu.prog, 'uRes');
  uTime = gl.getUniformLocation(gpu.prog, 'uTime');
  uPtr = gl.getUniformLocation(gpu.prog, 'uPtr');
  uLevels = gl.getUniformLocation(gpu.prog, 'uLevels');
  uRelief = gl.getUniformLocation(gpu.prog, 'uRelief');
  uPulse = gl.getUniformLocation(gpu.prog, 'uPulse');
  uAccent = gl.getUniformLocation(gpu.prog, 'uAccent');
  uDark = gl.getUniformLocation(gpu.prog, 'uDark');
}

FORMA.createLoop(({ dt, elapsed }) => {
  if (!gpu || !gl) return;
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb01(params.accent, [0.22, 0.74, 0.97]);
  const levels = Number(params.levels) || 20;
  const relief = Number(params.relief) || 1.0;

  if (idle.idle) {
    sx.set(0.5 + Math.cos(elapsed * 0.48) * 0.08);
    sy.set(0.5 + Math.sin(elapsed * 0.4) * 0.06);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt);
  const my = sy.step(dt);
  ptr.pulse = Math.max(0, ptr.pulse - dt * 1.6);

  gl.useProgram(gpu.prog);
  gl.bindVertexArray(gpu.vao);
  gl.uniform2f(uRes, canvas.width, canvas.height);
  gl.uniform1f(uTime, elapsed);
  gl.uniform2f(uPtr, mx, my);
  gl.uniform1f(uLevels, levels);
  gl.uniform1f(uRelief, relief);
  gl.uniform1f(uPulse, ptr.pulse);
  gl.uniform3f(uAccent, accent[0], accent[1], accent[2]);
  gl.uniform1f(uDark, dark ? 1.0 : 0.0);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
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
    summaryZh: '纯白建筑坐标细网格随冷蓝雷达光晕平滑游移点亮，交点绽放精密十字准星与点击脉冲波环。',
    summaryEn: 'Crisp architectural coordinate grid illuminated by a gliding blue radar halo with luminous plus crosshairs and click ripples.',
    tags: ['背景材质', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'spacing', labelZh: '网格步距', labelEn: 'Grid Spacing', type: 'range', defaultValue: 25, min: 18, max: 42, step: 1, unit: 'px' },
      { key: 'beamRadius', labelZh: '光束半径', labelEn: 'Beam Radius', type: 'range', defaultValue: 158, min: 80, max: 220, step: 5, unit: 'px' },
      { key: 'accent', labelZh: '坐标光色', labelEn: 'Grid Glow', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const clickWaves = [];
let simT = 0;
stage.addEventListener('pointerdown', (e) => {
  const r = stage.getBoundingClientRect();
  clickWaves.push({
    x: e.clientX - r.left,
    y: e.clientY - r.top,
    t0: simT,
  });
  if (clickWaves.length > 4) clickWaves.shift();
});

FORMA.createLoop(({ dt, elapsed }) => {
  simT = elapsed;
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [56, 189, 248]);
  const blue = [32, 130, 255];
  const minD = Math.min(W, H);
  const sp = Math.max(18, Math.round((Number(params.spacing) || 25) * (minD / 360)));
  const beamR = (Number(params.beamRadius) || 158) * (minD / 360);

  if (idle.idle) {
    sx.set(0.5 + Math.sin(elapsed * 0.72 - 0.6) * 0.19);
    sy.set(0.5 + Math.cos(elapsed * 0.56) * 0.14);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt) * W;
  const my = sy.step(dt) * H;

  ctx.fillStyle = dark ? '#05060a' : '#f8f9fb';
  ctx.fillRect(0, 0, W, H);

  // Broad, soft radiant sky-blue spotlight wash
  const sg = ctx.createRadialGradient(mx, my, 2, mx, my, beamR * 1.25);
  sg.addColorStop(0, rgba(accent, dark ? 0.32 : 0.34));
  sg.addColorStop(0.38, rgba(accent, dark ? 0.18 : 0.22));
  sg.addColorStop(0.74, rgba(accent, dark ? 0.05 : 0.065));
  sg.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = sg;
  ctx.beginPath();
  ctx.arc(mx, my, beamR * 1.25, 0, Math.PI * 2);
  ctx.fill();

  const offsetX = ((W * 0.5) % sp);
  const offsetY = ((H * 0.5) % sp);

  // Ultra-clean architectural square grid hairlines across full stage
  ctx.strokeStyle = dark ? 'rgba(255,255,255,0.065)' : 'rgba(148,163,184,0.22)';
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

  // Subtle illuminated blue grid lines inside spotlight
  ctx.save();
  ctx.beginPath();
  ctx.arc(mx, my, beamR * 1.05, 0, Math.PI * 2);
  ctx.clip();
  const lg = ctx.createRadialGradient(mx, my, 2, mx, my, beamR);
  lg.addColorStop(0, rgba(blue, dark ? 0.62 : 0.45));
  lg.addColorStop(0.55, rgba(accent, dark ? 0.32 : 0.24));
  lg.addColorStop(1, rgba(accent, 0));
  ctx.strokeStyle = lg;
  ctx.lineWidth = 1.05;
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

  // Prune finished click ripples
  for (let i = clickWaves.length - 1; i >= 0; i--) {
    if (elapsed - clickWaves[i].t0 > 1.65) clickWaves.splice(i, 1);
  }

  // Crisp precision blue PLUS '+' crosshairs at grid intersections inside spotlight & click waves
  ctx.lineCap = 'round';
  for (let x = offsetX; x <= W; x += sp) {
    for (let y = offsetY; y <= H; y += sp) {
      const d = Math.hypot(x - mx, y - my);
      let lit = Math.pow(FORMA.clamp(1 - d / beamR, 0, 1), 1.35);

      for (let w = 0; w < clickWaves.length; w++) {
        const cw = clickWaves[w];
        const age = elapsed - cw.t0;
        const rad = age * beamR * 0.95;
        const dist = Math.hypot(x - cw.x, y - cw.y);
        const ringHit = Math.exp(-Math.pow((dist - rad) / (sp * 1.05), 2)) * Math.max(0, 1 - age / 1.65);
        lit = Math.min(1, lit + ringHit * 0.72);
      }

      if (lit > 0.06) {
        const arm = (2.3 + lit * 3.1) * Math.max(0.85, minD / 390);
        ctx.strokeStyle = rgba(blue, 0.28 + lit * 0.72);
        ctx.lineWidth = 1.1 + lit * 0.55;
        ctx.beginPath();
        ctx.moveTo(x + 0.5 - arm, y + 0.5);
        ctx.lineTo(x + 0.5 + arm, y + 0.5);
        ctx.moveTo(x + 0.5, y + 0.5 - arm);
        ctx.lineTo(x + 0.5, y + 0.5 + arm);
        ctx.stroke();
      }
    }
  }

  // Delicate ambient concentric radar ring gently breathing inside spotlight
  const ambP = (elapsed * 0.38) % 1;
  const ambR = ambP * beamR * 0.74;
  ctx.strokeStyle = rgba(blue, Math.sin(ambP * Math.PI) * 0.28);
  ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.arc(mx, my, ambR, 0, Math.PI * 2);
  ctx.stroke();

  // Expanding delicate blue circular radar wave ring triggered on click/drag
  for (let w = 0; w < clickWaves.length; w++) {
    const cw = clickWaves[w];
    const age = elapsed - cw.t0;
    const prog = age / 1.65;
    const rr = age * beamR * 0.95;
    const ra = Math.sin(prog * Math.PI) * 0.36 * (1 - prog * 0.45);
    ctx.strokeStyle = rgba(blue, ra);
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(cw.x, cw.y, rr, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Crisp precision square target reticle centered at focal point
  const box = Math.max(8, minD * 0.024);
  ctx.strokeStyle = rgba(blue, 0.88);
  ctx.lineWidth = 1.25;
  ctx.strokeRect(mx - box * 0.5, my - box * 0.5, box, box);
  ctx.fillStyle = rgba(blue, 0.96);
  ctx.beginPath();
  ctx.arc(mx, my, 1.75, 0, Math.PI * 2);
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
      { key: 'columns', labelZh: '棱柱列数', labelEn: 'Prism Columns', type: 'range', defaultValue: 26, min: 14, max: 42, step: 2 },
      { key: 'refraction', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 1.2, min: 0.4, max: 2.0, step: 0.05 },
      { key: 'accent', labelZh: '冷蓝光谱', labelEn: 'Sapphire Hue', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${WEBGL_BOOT}
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

const fsSrc = \`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;

uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPtr;
uniform float uCols;
uniform float uRefr;
uniform vec3 uAccent;
uniform float uDark;

// Evaluate luminous sapphire-white light plumes behind the fluted glass ribs
vec3 sampleLightCurtain(vec2 uv, float t, vec2 ptr) {
  float x = uv.x;
  float y = uv.y;

  // Counter-drifting narrow vertical optical light beams
  float p1 = ptr.x;
  float p2 = 0.50 - sin(t * 0.56 + 0.85) * 0.20;
  float p3 = 0.50 + cos(t * 0.42 + 2.15) * 0.16;

  float b1 = exp(-pow((x - p1) / 0.085, 2.0)) * 0.92;
  float b2 = exp(-pow((x - p2) / 0.11, 2.0)) * 0.68;
  float b3 = exp(-pow((x - p3) / 0.14, 2.0)) * 0.42;
  float edgeEnv = pow(smoothstep(0.08, 0.34, x) * smoothstep(0.92, 0.66, x), 0.82);

  // Organic vertical column light profile with smooth dark top & bottom falloff
  float vertMid = 0.50 + (0.5 - ptr.y) * 0.08 + sin(x * 11.0 + t * 0.65) * 0.03;
  float vertEnv = exp(-pow((y - vertMid) / 0.42, 2.0) * 1.45);
  float topFeather = smoothstep(0.98, 0.78, y);
  float botFeather = smoothstep(0.02, 0.16, y);
  float vMask = (0.32 + 0.68 * vertEnv) * topFeather * botFeather;

  float energy = (b1 + b2 + b3 + 0.14) * edgeEnv * vMask;

  vec3 deepSapphire = vec3(0.07, 0.23, 0.72);
  vec3 midBlue = mix(uAccent, vec3(0.32, 0.74, 0.98), 0.45);
  vec3 pureIce = vec3(0.92, 0.98, 1.0);

  vec3 col = deepSapphire * clamp(energy * 0.92, 0.0, 1.1);
  col += midBlue * pow(clamp(energy, 0.0, 1.4), 1.55) * 0.72;
  col += pureIce * pow(clamp(energy * 0.72, 0.0, 1.4), 3.1) * 0.88;
  return col;
}

void main() {
  vec2 uv = vUv;
  float t = uTime * 0.95;

  // Crisp vertical fluted / reeded prism glass columns with organic varying widths & intensities
  float ribCoord = (uv.x - 0.5) * uCols;
  float ribIdx = floor(ribCoord);
  float ribLocal = fract(ribCoord) * 2.0 - 1.0;

  // Organic architectural per-flute optical modulation (creates authentic varying vertical glass prism strips!)
  float fluteAmp = 0.48 + 0.52 * (0.5 + 0.5 * sin(ribIdx * 3.17 + t * 0.55));
  float fluteHeight = 0.04 * sin(ribIdx * 2.31 - t * 0.35);
  float nx = ribLocal;
  float nz = sqrt(max(0.04, 1.0 - nx * nx * 0.92));

  // Cylindrical prism refraction + subtle chromatic dispersion
  float refrAmt = (0.036 * uRefr) / max(10.0, uCols * 0.35);
  float shiftR = nx * refrAmt * 1.15;
  float shiftG = nx * refrAmt * 1.00;
  float shiftB = nx * refrAmt * 0.85;

  float floorY = 0.075;
  bool isFloor = uv.y < floorY;
  vec2 sampleUv = isFloor ? vec2(uv.x, floorY + (floorY - uv.y) * 2.0) : vec2(uv.x, uv.y + fluteHeight);

  float rCh = sampleLightCurtain(vec2(sampleUv.x - shiftR, sampleUv.y), t, uPtr).r;
  float gCh = sampleLightCurtain(vec2(sampleUv.x - shiftG, sampleUv.y), t, uPtr).g;
  float bCh = sampleLightCurtain(vec2(sampleUv.x - shiftB, sampleUv.y), t, uPtr).b;
  vec3 refracted = vec3(rCh, gCh, bCh);

  // Strong fluted cylindrical glass groove contrast + narrow central caustic rib highlight
  float groove = 0.14 + 0.86 * pow(nz, 1.75);
  float centerCaustic = pow(nz, 5.0) * 0.52;
  float specEdge = pow(1.0 - nz, 3.8) * 0.22;

  // Restrained soft bloom so adjacent ribs stay crisp and distinct
  vec3 bloom = sampleLightCurtain(sampleUv, t, uPtr) * 0.14;

  vec3 glassCol = refracted * groove * (0.68 + 0.52 * fluteAmp) * (0.85 + centerCaustic) + bloom;
  glassCol += vec3(0.58, 0.84, 1.0) * specEdge * (0.25 + length(refracted) * 0.55);

  if (isFloor) {
    float fade = smoothstep(0.0, floorY, uv.y);
    glassCol *= fade * 0.52;
  }

  // Crisp luminous horizontal floor reflection hairline
  float horLine = exp(-pow((uv.y - floorY) / 0.0035, 2.0));
  float horEnv = smoothstep(0.08, 0.32, uv.x) * smoothstep(0.92, 0.68, uv.x);
  glassCol += vec3(0.52, 0.80, 1.0) * horLine * horEnv * 0.45;

  vec3 outCol;
  if (uDark > 0.5) {
    vec3 bg = vec3(0.015, 0.019, 0.028);
    vec3 mapped = glassCol / (vec3(1.0) + glassCol * 0.62);
    outCol = bg + mapped * 1.12;
  } else {
    vec3 bg = vec3(0.93, 0.955, 0.985);
    outCol = mix(bg, mix(uAccent, vec3(0.12, 0.32, 0.78), 0.35), clamp(length(glassCol) * 0.55, 0.0, 0.9));
  }

  fragColor = vec4(clamp(outCol, 0.0, 1.0), 1.0);
}
\`;

const gpu = buildQuadProgram(fsSrc);
let uRes, uTime, uPtr, uCols, uRefr, uAccent, uDark;
if (gpu && gl) {
  uRes = gl.getUniformLocation(gpu.prog, 'uRes');
  uTime = gl.getUniformLocation(gpu.prog, 'uTime');
  uPtr = gl.getUniformLocation(gpu.prog, 'uPtr');
  uCols = gl.getUniformLocation(gpu.prog, 'uCols');
  uRefr = gl.getUniformLocation(gpu.prog, 'uRefr');
  uAccent = gl.getUniformLocation(gpu.prog, 'uAccent');
  uDark = gl.getUniformLocation(gpu.prog, 'uDark');
}

FORMA.createLoop(({ dt, elapsed }) => {
  if (!gpu || !gl) return;
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb01(params.accent, [0.23, 0.51, 0.96]);
  const cols = Number(params.columns) || 26;
  const refr = Number(params.refraction) || 1.2;

  if (idle.idle) {
    sx.set(0.5 + Math.sin(elapsed * 0.65) * 0.24);
    sy.set(0.5 + Math.cos(elapsed * 0.42) * 0.14);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const mx = sx.step(dt);
  const my = sy.step(dt);

  gl.useProgram(gpu.prog);
  gl.bindVertexArray(gpu.vao);
  gl.uniform2f(uRes, canvas.width, canvas.height);
  gl.uniform1f(uTime, elapsed);
  gl.uniform2f(uPtr, mx, my);
  gl.uniform1f(uCols, cols);
  gl.uniform1f(uRefr, refr);
  gl.uniform3f(uAccent, accent[0], accent[1], accent[2]);
  gl.uniform1f(uDark, dark ? 1.0 : 0.0);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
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
      { key: 'dialSize', labelZh: '表盘尺寸', labelEn: 'Dial Radius', type: 'range', defaultValue: 126, min: 88, max: 146, step: 2, unit: 'px' },
      { key: 'sweepSpeed', labelZh: '走时倍率', labelEn: 'Time Rate', type: 'range', defaultValue: 9, min: 1, max: 18, step: 1, unit: 'x' },
      { key: 'accent', labelZh: '秒针蓝釉', labelEn: 'Second Hand', type: 'color', defaultValue: '#2563eb' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
canvas.style.cursor = 'grab';
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
let timeOffset = 0;
let fastBurst = 0;
let dragLastAng = 0;

stage.addEventListener('pointerdown', (e) => {
  fastBurst = 1.8;
  const r = stage.getBoundingClientRect();
  dragLastAng = Math.atan2(e.clientY - r.top - r.height * 0.5, e.clientX - r.left - r.width * 0.5);
});
stage.addEventListener('pointermove', (e) => {
  if (!ptr.down) return;
  const r = stage.getBoundingClientRect();
  const a = Math.atan2(e.clientY - r.top - r.height * 0.5, e.clientX - r.left - r.width * 0.5);
  let d = a - dragLastAng;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  timeOffset += (d / (Math.PI * 2)) * 60;
  dragLastAng = a;
});

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [37, 99, 235]);
  const minD = Math.min(W, H);
  const baseR = (Number(params.dialSize) || 126) * (minD / 360);
  const rate = Number(params.sweepSpeed) || 9;
  fastBurst = Math.max(0, fastBurst - dt * 1.45);
  timeOffset += fastBurst * dt * 14;

  // Clean #f8f9fb gallery studio backdrop matching reference
  const bg = ctx.createRadialGradient(W * 0.5, H * 0.48, baseR * 0.35, W * 0.5, H * 0.5, Math.max(W, H) * 0.72);
  if (dark) {
    bg.addColorStop(0, '#0d1017');
    bg.addColorStop(1, '#050609');
  } else {
    bg.addColorStop(0, '#fafbfd');
    bg.addColorStop(1, '#f4f6f9');
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.5;
  const outerR = baseR * 1.075;

  // Soft studio elevation shadow
  ctx.save();
  ctx.shadowColor = dark ? 'rgba(0,0,0,0.72)' : 'rgba(15, 28, 52, 0.16)';
  ctx.shadowBlur = baseR * 0.38;
  ctx.shadowOffsetY = baseR * 0.12;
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
    bezOut.addColorStop(0.26, '#d2dce8');
    bezOut.addColorStop(0.52, '#f0f4fa');
    bezOut.addColorStop(0.80, '#b6c2d3');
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
    bezIn.addColorStop(1, '#a9b6c7');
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
    dialG.addColorStop(1, '#ecf1f7');
  }
  ctx.fillStyle = dialG;
  ctx.beginPath();
  ctx.arc(cx, cy, baseR * 0.955, 0, Math.PI * 2);
  ctx.fill();

  const ink = dark ? '#f1f5f9' : '#0f172a';
  const muted = dark ? 'rgba(203,213,225,0.45)' : 'rgba(100,116,139,0.58)';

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
      const len = baseR * 0.128;
      const bw = Math.max(1.9, baseR * 0.023);
      const gap = bw * 1.65;
      ctx.fillStyle = ink;
      ctx.fillRect(outer - len, -gap * 0.5 - bw, len, bw);
      ctx.fillRect(outer - len, gap * 0.5, len, bw);
    } else if (isMajor) {
      const len = baseR * 0.124;
      const bw = Math.max(2.1, baseR * 0.029);
      ctx.fillStyle = ink;
      ctx.fillRect(outer - len, -bw * 0.5, len, bw);
    } else if (isHour) {
      const len = baseR * 0.094;
      const bw = Math.max(1.6, baseR * 0.021);
      ctx.fillStyle = ink;
      ctx.fillRect(outer - len, -bw * 0.5, len, bw);
    } else {
      const len = baseR * 0.044;
      const bw = Math.max(0.85, baseR * 0.0095);
      ctx.fillStyle = muted;
      ctx.fillRect(outer - len, -bw * 0.5, len, bw);
    }
    ctx.restore();
  }

  // Micro 60 / 15 / 30 / 45 outer track numerals
  ctx.font = '500 ' + Math.max(7, Math.round(baseR * 0.066)) + 'px -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = muted;
  ctx.fillText('60', cx, cy - baseR * 0.69);
  ctx.fillText('15', cx + baseR * 0.69, cy);
  ctx.fillText('30', cx, cy + baseR * 0.69);
  ctx.fillText('45', cx - baseR * 0.69, cy);

  // Refined Swiss chronometer dial typography (clean-room FORMA mark)
  ctx.font = '700 ' + Math.max(8, Math.round(baseR * 0.072)) + 'px -apple-system, sans-serif';
  ctx.fillStyle = ink;
  ctx.fillText('FORMA', cx, cy - baseR * 0.3);
  ctx.font = '500 ' + Math.max(6, Math.round(baseR * 0.046)) + 'px "SF Mono", Menlo, monospace';
  ctx.fillStyle = muted;
  ctx.fillText('CHRONOMETER · SWISS', cx, cy - baseR * 0.21);

  // Recessed date aperture at 6 o'clock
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

  ctx.font = '500 ' + Math.max(6, Math.round(baseR * 0.045)) + 'px "SF Mono", Menlo, monospace';
  ctx.fillStyle = muted;
  ctx.fillText('AUTOMATIC', cx, cy + baseR * 0.42);

  // Classic balanced 10:10 aesthetic base + live continuous sweeping second hand + interactive drag/click scrub
  const sec = ((elapsed * rate + timeOffset + 3.0) % 60 + 60) % 60;
  const min = ((10 + (elapsed * rate + timeOffset) / 60) % 60 + 60) % 60;
  const hr = (10 + min / 60) % 12;

  function drawTaperHand(angle, len, tail, wBase, wTip, color) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle - Math.PI * 0.5);
    ctx.shadowColor = 'rgba(15, 23, 42, 0.18)';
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

  drawTaperHand((hr / 12) * Math.PI * 2, baseR * 0.5, baseR * 0.15, baseR * 0.048, baseR * 0.024, ink);
  drawTaperHand((min / 60) * Math.PI * 2, baseR * 0.75, baseR * 0.18, baseR * 0.038, baseR * 0.018, ink);

  // Iconic sweeping cobalt-blue lollipop second hand
  const secAngle = (sec / 60) * Math.PI * 2 - Math.PI * 0.5;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(secAngle);
  ctx.shadowColor = rgba(accent, 0.38);
  ctx.shadowBlur = 6;
  ctx.strokeStyle = rgba(accent, 1);
  ctx.lineWidth = Math.max(1.6, baseR * 0.017);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-baseR * 0.22, 0);
  ctx.lineTo(baseR * 0.78, 0);
  ctx.stroke();

  ctx.fillStyle = rgba(accent, 1);
  ctx.beginPath();
  ctx.arc(baseR * 0.62, 0, baseR * 0.046, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 0, baseR * 0.035, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(0, 0, baseR * 0.014, 0, Math.PI * 2);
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
      { key: 'rotationSpeed', labelZh: '自转速度', labelEn: 'Rotation', type: 'range', defaultValue: 0.95, min: 0.2, max: 2.0, step: 0.1 },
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
const N = 600;
const ga = Math.PI * (3 - Math.sqrt(5));
for (let i = 0; i < N; i++) {
  const y = 1 - (i / (N - 1)) * 2;
  const r = Math.sqrt(Math.max(0, 1 - y * y));
  const lon = ga * i;
  const lat = Math.asin(y);
  const land = Math.sin(lon * 2.15 + 0.5) * Math.cos(lat * 2.1) + Math.cos(lon * 3.4 - lat * 1.8) * 0.48 > -0.02;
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
  const rSpd = Number(params.rotationSpeed) || 0.95;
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

  ctx.fillStyle = dark ? '#050608' : '#f1f5fb';
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.53;
  const minD = Math.min(W, H);
  const R = minD * 0.375;
  const rotY = elapsed * 0.45 * rSpd + 1.1 + mx * 3.4;
  const rotX = -0.25 + my * 1.15;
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

  // Luminous atmospheric outer sapphire Fresnel halo
  const atm = ctx.createRadialGradient(cx, cy, R * 0.95, cx, cy, R * 1.24);
  atm.addColorStop(0, rgba(accent, dark ? 0.3 : 0.16));
  atm.addColorStop(0.45, rgba(accent, dark ? 0.1 : 0.045));
  atm.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = atm;
  ctx.beginPath();
  ctx.arc(cx, cy, R * 1.24, 0, Math.PI * 2);
  ctx.fill();

  // Deep obsidian-navy sphere body with crisp Fresnel limb glow
  const sphereG = ctx.createRadialGradient(cx, cy, R * 0.1, cx, cy, R);
  if (dark) {
    sphereG.addColorStop(0, '#060a14');
    sphereG.addColorStop(0.88, '#081224');
    sphereG.addColorStop(0.96, rgba(accent, 0.16));
    sphereG.addColorStop(1, rgba(accent, 0.36));
  } else {
    sphereG.addColorStop(0, '#f8fbff');
    sphereG.addColorStop(0.92, '#e6f0fc');
    sphereG.addColorStop(1, rgba(accent, 0.24));
  }
  ctx.fillStyle = sphereG;
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = dark ? rgba(accent, 0.68) : rgba(accent, 0.45);
  ctx.lineWidth = Math.max(1.15, minD * 0.003);
  ctx.stroke();

  // Crisp luminous dotted continental surface
  for (let i = 0; i < globeDots.length; i++) {
    const d = globeDots[i];
    const p = proj(d, 0);
    if (p.z < -R * 0.15) continue;
    const front = FORMA.clamp(p.z / R, 0, 1);
    const a = d[3] ? 0.28 + front * 0.72 : 0.06 + front * 0.2;
    ctx.fillStyle = dark
      ? (d[3] ? 'rgba(218, 240, 255, ' + a.toFixed(3) + ')' : rgba(accent, a))
      : (d[3] ? rgba(accent, a) : 'rgba(15,23,42,' + (a * 0.45).toFixed(3) + ')');
    ctx.beginPath();
    ctx.arc(p.x, p.y, (d[3] ? 1.48 : 0.8) * Math.max(0.85, minD / 410), 0, Math.PI * 2);
    ctx.fill();
  }

  // Soaring high-altitude great-circle arcs + glowing comet-tail data packets
  const useLinks = links.slice(0, Math.min(arcCount, links.length));
  for (let l = 0; l < useLinks.length; l++) {
    const aVec = cityVecs[useLinks[l][0]].v;
    const bVec = cityVecs[useLinks[l][1]].v;
    const steps = 44;
    const pts = [];
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const vx = aVec[0] * (1 - t) + bVec[0] * t;
      const vy = aVec[1] * (1 - t) + bVec[1] * t;
      const vz = aVec[2] * (1 - t) + bVec[2] * t;
      const len = Math.hypot(vx, vy, vz) || 1;
      const alt = Math.sin(t * Math.PI) * (0.34 + (l % 3) * 0.08);
      pts.push(proj([vx / len, vy / len, vz / len], alt));
    }

    ctx.beginPath();
    let started = false;
    for (let s = 0; s <= steps; s++) {
      if (pts[s].z > -R * 0.42) {
        if (!started) { ctx.moveTo(pts[s].x, pts[s].y); started = true; }
        else ctx.lineTo(pts[s].x, pts[s].y);
      } else {
        started = false;
      }
    }
    ctx.strokeStyle = dark ? 'rgba(145, 208, 255, 0.64)' : rgba(accent, 0.62);
    ctx.lineWidth = Math.max(1.05, minD * 0.0028);
    ctx.stroke();

    // Glowing comet tail + bright traveling photon packet along arc
    const pFrac = (elapsed * 0.62 + l * 0.31) % 1;
    const pIdx = Math.floor(pFrac * steps);
    for (let k = 0; k < 8; k++) {
      const i0 = pIdx - k;
      const i1 = i0 - 1;
      if (i1 < 0 || !pts[i0] || !pts[i1]) break;
      if (pts[i0].z <= -R * 0.25) continue;
      const tf = 1 - k / 8;
      ctx.strokeStyle = 'rgba(220, 245, 255, ' + (tf * tf * 0.92).toFixed(3) + ')';
      ctx.lineWidth = 1.0 + tf * 1.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(pts[i0].x, pts[i0].y);
      ctx.lineTo(pts[i1].x, pts[i1].y);
      ctx.stroke();
    }

    const pkt = pts[pIdx];
    if (pkt && pkt.z > -R * 0.25) {
      const gr = Math.max(6.5, minD * 0.02);
      const pg = ctx.createRadialGradient(pkt.x, pkt.y, 0.4, pkt.x, pkt.y, gr);
      pg.addColorStop(0, '#ffffff');
      pg.addColorStop(0.32, rgba(accent, 0.95));
      pg.addColorStop(1, rgba(accent, 0));
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.arc(pkt.x, pkt.y, gr, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Glowing city hub beacons + pulsing rings + crisp hairline labels
  const fontSize = Math.max(8, Math.round(minD * 0.02));
  ctx.font = '600 ' + fontSize + 'px "SF Mono", Menlo, monospace';
  for (let i = 0; i < cityVecs.length; i++) {
    const p = proj(cityVecs[i].v, 0.005);
    if (p.z < R * 0.05) continue;
    const front = FORMA.clamp(p.z / R, 0, 1);

    // Expanding subtle beacon pulse ring
    const bp = (elapsed * 0.75 + i * 0.29) % 1;
    ctx.strokeStyle = rgba(accent, (1 - bp) * 0.55 * front);
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 2.5 + bp * 9.5, 0, Math.PI * 2);
    ctx.stroke();

    const glowR = Math.max(8.5, minD * 0.025);
    const cg = ctx.createRadialGradient(p.x, p.y, 0.5, p.x, p.y, glowR);
    cg.addColorStop(0, '#ffffff');
    cg.addColorStop(0.35, rgba(accent, 0.9 * front));
    cg.addColorStop(1, rgba(accent, 0));
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(p.x, p.y, glowR, 0, Math.PI * 2);
    ctx.fill();

    const rightSide = p.x >= cx;
    const lx = p.x + (rightSide ? 12 : -12);
    ctx.strokeStyle = dark ? 'rgba(186,222,255,' + (0.4 * front).toFixed(3) + ')' : rgba(accent, 0.42 * front);
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineTo(lx, p.y - 3);
    ctx.stroke();

    ctx.textAlign = rightSide ? 'left' : 'right';
    ctx.fillStyle = dark ? 'rgba(226,242,255,' + (0.78 * front).toFixed(3) + ')' : 'rgba(15,23,42,' + (0.76 * front).toFixed(3) + ')';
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
      { key: 'shadowDepth', labelZh: '阴影长度', labelEn: 'Shadow Length', type: 'range', defaultValue: 1.25, min: 0.5, max: 2.0, step: 0.1 },
      { key: 'autoSpeed', labelZh: '日行速率', labelEn: 'Orbit Speed', type: 'range', defaultValue: 1.0, min: 0.3, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '天轨光色', labelEn: 'Solar Color', type: 'color', defaultValue: '#2589ff' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
canvas.style.cursor = 'ew-resize';
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const sunS = new FORMA.Spring(0.18, { stiffness: 220, damping: 22 });

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [37, 137, 255]);
  const sDepth = Number(params.shadowDepth) || 1.25;
  const spd = Number(params.autoSpeed) || 1.0;

  if (idle.idle) {
    // Calm contemplative solar glide matching reference idle tempo
    sunS.set(0.16 + (0.5 - 0.5 * Math.cos(elapsed * 0.24 * spd)) * 0.68);
  } else {
    sunS.set(FORMA.clamp((ptr.x - 0.14) / 0.72, 0.04, 0.96));
  }
  const t = sunS.step(dt);
  const angle = Math.PI - t * Math.PI;
  const elev = Math.sin(t * Math.PI);

  ctx.fillStyle = dark ? '#06080d' : '#f8f9fb';
  ctx.fillRect(0, 0, W, H);

  const minD = Math.min(W, H);
  const cardW = Math.min(W * 0.84, minD * 1.22);
  const cardH = Math.min(H * 0.78, cardW * 0.66);
  const cardX = (W - cardW) * 0.5;
  const cardY = (H - cardH) * 0.5;
  const cardR = Math.max(16, minD * 0.044);

  // Soft studio elevation shadow for main architectural card
  ctx.save();
  ctx.shadowColor = dark ? 'rgba(0,0,0,0.65)' : 'rgba(15, 28, 52, 0.09)';
  ctx.shadowBlur = minD * 0.085;
  ctx.shadowOffsetY = minD * 0.03;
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

  const horizonY = cardY + cardH * 0.67;
  const cx = cardX + cardW * 0.5;
  const arcR = Math.min(cardW * 0.34, cardH * 0.47);
  const sunX = cx + Math.cos(angle) * arcR;
  const sunY = horizonY - Math.sin(angle) * arcR;

  // Clean sunlit sky wash anchored smoothly around sun orb
  ctx.fillStyle = dark ? '#0d121d' : '#ffffff';
  ctx.fillRect(cardX, cardY, cardW, horizonY - cardY);
  const skyG = ctx.createRadialGradient(sunX, sunY, arcR * 0.04, sunX, sunY, cardW * 0.58);
  skyG.addColorStop(0, rgba(accent, dark ? 0.28 : 0.19));
  skyG.addColorStop(0.45, rgba(accent, dark ? 0.09 : 0.06));
  skyG.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = skyG;
  ctx.fillRect(cardX, cardY, cardW, horizonY - cardY);

  // Crisp light architectural ground plane below horizon
  const gndG = ctx.createLinearGradient(0, horizonY, 0, cardY + cardH);
  if (dark) {
    gndG.addColorStop(0, '#121826');
    gndG.addColorStop(1, '#0a0e17');
  } else {
    gndG.addColorStop(0, '#f3f6fa');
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

  // Concentric perspective sundial ellipses around central obelisk
  const monBaseY = horizonY + cardH * 0.145;
  ctx.strokeStyle = dark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.065)';
  ctx.lineWidth = 1;
  for (let k = 1; k <= 3; k++) {
    ctx.beginPath();
    ctx.ellipse(cx, monBaseY, arcR * 0.19 * k, arcR * 0.058 * k, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Dashed full semicircle solar trajectory
  ctx.save();
  ctx.setLineDash([3, 4]);
  ctx.strokeStyle = dark ? 'rgba(148,184,224,0.28)' : 'rgba(148,163,184,0.44)';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(cx, horizonY, arcR, Math.PI, 0, false);
  ctx.stroke();
  ctx.restore();

  // Solid active blue solar arc traveled so far
  ctx.strokeStyle = rgba(accent, 0.9);
  ctx.lineWidth = 1.9;
  ctx.beginPath();
  ctx.arc(cx, horizonY, arcR, Math.PI, Math.PI + t * Math.PI, false);
  ctx.stroke();

  // Faint vertical solar plumb drop-line to horizon
  ctx.save();
  ctx.setLineDash([2, 3]);
  ctx.strokeStyle = rgba(accent, 0.34);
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
  const sunR = Math.max(15, cardW * 0.052);
  const sg = ctx.createRadialGradient(sunX, sunY, 1, sunX, sunY, sunR);
  sg.addColorStop(0, '#ffffff');
  sg.addColorStop(0.24, 'rgba(186, 232, 255, 0.98)');
  sg.addColorStop(0.46, rgba(accent, 0.76));
  sg.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = sg;
  ctx.beginPath();
  ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(sunX, sunY, sunR * 0.17, 0, Math.PI * 2);
  ctx.fill();

  // Sculpted 3D architectural white obelisk casting crisp live directional shadow
  const monW = Math.max(12, cardW * 0.04);
  const monH = Math.max(26, cardH * 0.195);
  const shDirX = -Math.cos(angle);
  const shLen = (0.38 + (1 - elev) * 1.65) * monH * 1.42 * sDepth;
  const shTipX = cx + shDirX * shLen;
  const shTipY = monBaseY + (0.28 + (1 - elev) * 0.22) * monH * 0.45;

  const shG = ctx.createLinearGradient(cx, monBaseY, shTipX, shTipY);
  shG.addColorStop(0, dark ? 'rgba(0,0,0,0.72)' : 'rgba(15, 28, 52, 0.32)');
  shG.addColorStop(0.55, dark ? 'rgba(0,0,0,0.36)' : 'rgba(15, 28, 52, 0.14)');
  shG.addColorStop(1, 'rgba(15, 28, 52, 0)');
  ctx.fillStyle = shG;
  ctx.beginPath();
  ctx.moveTo(cx - monW * 0.48, monBaseY);
  ctx.lineTo(cx + monW * 0.48, monBaseY);
  ctx.lineTo(shTipX + monW * 0.72, shTipY + monW * 0.18);
  ctx.lineTo(shTipX - monW * 0.72, shTipY - monW * 0.18);
  ctx.closePath();
  ctx.fill();

  const sunOnLeft = Math.cos(angle) < 0;
  const leftLit = sunOnLeft ? (dark ? '#cbd5e1' : '#ffffff') : (dark ? '#475569' : '#c6d1e0');
  const rightLit = sunOnLeft ? (dark ? '#475569' : '#c6d1e0') : (dark ? '#cbd5e1' : '#ffffff');

  ctx.fillStyle = leftLit;
  ctx.beginPath();
  ctx.moveTo(cx - monW * 0.5, monBaseY - monH);
  ctx.lineTo(cx, monBaseY - monH + monW * 0.18);
  ctx.lineTo(cx, monBaseY + monW * 0.14);
  ctx.lineTo(cx - monW * 0.5, monBaseY);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = rightLit;
  ctx.beginPath();
  ctx.moveTo(cx, monBaseY - monH + monW * 0.18);
  ctx.lineTo(cx + monW * 0.5, monBaseY - monH);
  ctx.lineTo(cx + monW * 0.5, monBaseY);
  ctx.lineTo(cx, monBaseY + monW * 0.14);
  ctx.closePath();
  ctx.fill();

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

  ctx.textAlign = 'right';
  ctx.font = '700 ' + Math.max(14, Math.round(cardW * 0.044)) + 'px "SF Mono", Menlo, monospace';
  ctx.fillStyle = dark ? '#f8fafc' : '#0f172a';
  ctx.fillText(hh + ':' + mm, cardX + cardW - padX, cardY + padY + 3);

  ctx.restore();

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
      { key: 'particles', labelZh: '流线粒子', labelEn: 'Particles', type: 'range', defaultValue: 130, min: 70, max: 220, step: 10 },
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
  p.life = 1.1 + Math.random() * 1.6;
  p.age = Math.random() * p.life * 0.45;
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
  const n = Math.round(Number(params.particles) || 130);
  const wSpd = Number(params.windSpeed) || 1.0;

  const cx = W * 0.5;
  const cy = H * 0.5;
  const minD = Math.min(W, H);
  const R = minD * 0.365;
  ensurePts(n, cx, cy, R);

  if (idle.idle) {
    sx.set(0.5 + Math.cos(elapsed * 0.42) * 0.1);
    sy.set(0.5 + Math.sin(elapsed * 0.35) * 0.08);
  } else {
    sx.set(ptr.x);
    sy.set(ptr.y);
  }
  const pxNorm = sx.step(dt) - 0.5;
  const pyNorm = sy.step(dt) - 0.5;

  ctx.fillStyle = dark ? '#050608' : '#eef2f7';
  ctx.fillRect(0, 0, W, H);

  // Twin counter-rotating meteorological dipole vortex eyes inside dial
  const v1x = cx - R * 0.36 + pxNorm * R * 0.48;
  const v1y = cy - R * 0.1 + pyNorm * R * 0.48;
  const v2x = cx + R * 0.36 - pxNorm * R * 0.32;
  const v2y = cy + R * 0.14 - pyNorm * R * 0.32;

  // Subtle dark-blue outer radar ambient rim
  const halo = ctx.createRadialGradient(cx, cy, R * 0.82, cx, cy, R * 1.24);
  halo.addColorStop(0, rgba(accent, dark ? 0.12 : 0.09));
  halo.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(cx, cy, R * 1.24, 0, Math.PI * 2);
  ctx.fill();

  // Deep obsidian-navy radar dial body
  ctx.fillStyle = dark ? '#060a12' : '#f8fbff';
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.fill();

  // Subtle atmospheric blue pressure lows at both vortex eyes
  [[v1x, v1y, 0.2], [v2x, v2y, 0.16]].forEach(([vx, vy, op]) => {
    const vg = ctx.createRadialGradient(vx, vy, 2, vx, vy, R * 0.48);
    vg.addColorStop(0, rgba(accent, dark ? op : op * 0.65));
    vg.addColorStop(1, rgba(accent, 0));
    ctx.fillStyle = vg;
    ctx.beginPath();
    ctx.arc(vx, vy, R * 0.48, 0, Math.PI * 2);
    ctx.fill();
  });

  // Polar range rings & subtle crosshair axes inside clipped dial
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.clip();

  ctx.strokeStyle = dark ? 'rgba(148,184,224,0.09)' : 'rgba(15,23,42,0.08)';
  ctx.lineWidth = 0.8;
  for (let k = 1; k <= 3; k++) {
    ctx.beginPath();
    ctx.arc(cx, cy, (R * k) / 3.2, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(cx - R, cy); ctx.lineTo(cx + R, cy);
  ctx.moveTo(cx, cy - R); ctx.lineTo(cx, cy + R);
  ctx.stroke();

  // Crisp airy fluid wind streamline trails with bright leading pinpoint heads
  const h = Math.min(dt, 0.032);
  const maxTrail = 9;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    p.age += h;

    const dx1 = p.x - v1x, dy1 = p.y - v1y;
    const r1 = Math.hypot(dx1, dy1) + R * 0.14;
    const s1 = (R * 1.35) / (r1 * r1 + R * R * 0.06);

    const dx2 = p.x - v2x, dy2 = p.y - v2y;
    const r2 = Math.hypot(dx2, dy2) + R * 0.14;
    const s2 = (R * 1.25) / (r2 * r2 + R * R * 0.06);

    const fx = (-dy1 * s1 + dy2 * s2) * R * 0.38 + Math.cos((p.y - cy) * 0.022 + elapsed * 0.45) * 0.28;
    const fy = (dx1 * s1 - dx2 * s2) * R * 0.38 + Math.sin((p.x - cx) * 0.022 - elapsed * 0.38) * 0.28;

    const spd = Math.hypot(fx, fy) || 0.001;
    const clampedSpd = Math.min(1.85, Math.max(0.42, spd));
    p.x += (fx / spd) * clampedSpd * (R * 0.48) * wSpd * h;
    p.y += (fy / spd) * clampedSpd * (R * 0.48) * wSpd * h;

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
          const cr = Math.round(FORMA.lerp(accent[0], 235, segF * 0.78));
          const cg = Math.round(FORMA.lerp(accent[1], 246, segF * 0.78));
          const cb = Math.round(FORMA.lerp(accent[2], 255, segF * 0.78));
          ctx.strokeStyle = 'rgba(' + cr + ',' + cg + ',' + cb + ',' + (alpha * segF * segF * 0.85).toFixed(3) + ')';
        } else {
          ctx.strokeStyle = rgba(accent, alpha * segF * segF * 0.82);
        }
        ctx.lineWidth = (0.48 + segF * 0.78) * Math.max(0.85, minD / 420);
        ctx.lineCap = 'round';
        ctx.stroke();
      }
      // Tiny luminous pinpoint head on each streamline
      ctx.fillStyle = dark ? 'rgba(235,248,255,' + (alpha * 0.9).toFixed(3) + ')' : rgba(accent, alpha * 0.9);
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.05, 0, Math.PI * 2);
      ctx.fill();
    }

    if (p.age > p.life || Math.hypot(p.x - cx, p.y - cy) > R * 0.99) {
      spawn(p, cx, cy, R);
    }
  }
  ctx.restore();

  // Outer precision bezel ring + degree ticks + crisp N/E/S/W cardinal labels
  const outerR = R * 1.075;
  ctx.strokeStyle = dark ? 'rgba(148,184,224,0.22)' : 'rgba(15,23,42,0.16)';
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
      ? (i === 0 ? rgba(accent, 0.95) : (dark ? 'rgba(200,220,245,0.52)' : 'rgba(15,23,42,0.45)'))
      : (dark ? 'rgba(148,184,224,0.2)' : 'rgba(15,23,42,0.16)');
    ctx.lineWidth = isCard ? 1.4 : 0.8;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    ctx.stroke();
  }

  // Crisp tiny cardinal labels around radar perimeter
  const cFs = Math.max(7, Math.round(minD * 0.02));
  ctx.font = '600 ' + cFs + 'px "SF Mono", Menlo, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const labelR = outerR + Math.max(10, minD * 0.03);
  ctx.fillStyle = rgba(accent, 0.95);
  ctx.fillText('N', cx, cy - labelR);
  ctx.fillStyle = dark ? 'rgba(180,205,235,0.55)' : 'rgba(15,23,42,0.55)';
  ctx.fillText('E', cx + labelR, cy);
  ctx.fillText('S', cx, cy + labelR);
  ctx.fillText('W', cx - labelR, cy);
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
canvas.style.cursor = 'ew-resize';
let params = Object.assign({}, FORMA.params);
const rollS = new FORMA.Spring(0, { stiffness: 140, damping: 18 });
const hdgS = new FORMA.Spring(338, { stiffness: 95, damping: 17 });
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
    hdgS.set(336 + elapsed * 38 * sens);
    rollS.set(Math.sin(elapsed * 1.1) * 7.5 * sens);
  } else {
    hdgS.set((ptr.x * 360) * sens);
    rollS.set((ptr.x - 0.5) * 24 * sens);
  }
  const roll = rollS.step(dt);
  const hdg = ((hdgS.step(dt) % 360) + 360) % 360;

  // Clean #f8f9fb gallery backdrop matching reference
  const bg = ctx.createRadialGradient(W * 0.5, H * 0.45, 20, W * 0.5, H * 0.5, Math.max(W, H) * 0.72);
  if (dark) {
    bg.addColorStop(0, '#0d1018');
    bg.addColorStop(1, '#05060a');
  } else {
    bg.addColorStop(0, '#fafbfd');
    bg.addColorStop(1, '#f4f6f9');
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.51;
  const minD = Math.min(W, H);
  const tapeW = Math.min(W * 0.82, minD * 1.32);
  const tapeH = Math.max(54, minD * 0.175);
  const tapeX = cx - tapeW * 0.5;
  const tapeY = cy - tapeH * 0.5;
  const tapeR = Math.max(14, tapeH * 0.26);

  // Elevated floating white-glass horizontal compass tape card
  ctx.save();
  ctx.shadowColor = dark ? 'rgba(0,0,0,0.65)' : 'rgba(15, 28, 52, 0.10)';
  ctx.shadowBlur = minD * 0.075;
  ctx.shadowOffsetY = minD * 0.024;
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

  const pxPerDeg = tapeW / 102;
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
    const tickH = isCard ? tapeH * 0.36 : isMajor ? tapeH * 0.27 : tapeH * 0.15;

    ctx.strokeStyle = isCard && norm === 0
      ? rgba(accent, fade * 0.96)
      : (dark ? 'rgba(203,213,225,' + (fade * (isMajor ? 0.58 : 0.24)).toFixed(3) + ')' : 'rgba(100,116,139,' + (fade * (isMajor ? 0.68 : 0.34)).toFixed(3) + ')');
    ctx.lineWidth = isCard ? 1.6 : 1.05;
    ctx.beginPath();
    ctx.moveTo(x, tapeY + 5);
    ctx.lineTo(x, tapeY + 5 + tickH);
    ctx.stroke();

    if (isMajor) {
      const label = cards[norm] || String(norm).padStart(3, '0');
      const fs = isCard ? Math.max(11, Math.round(tapeH * 0.24)) : Math.max(9, Math.round(tapeH * 0.175));
      ctx.font = (isCard ? '700 ' : '500 ') + fs + 'px "SF Mono", Menlo, monospace';
      if (norm === 0) {
        ctx.fillStyle = rgba(accent, fade);
      } else if (isCard) {
        ctx.fillStyle = dark ? 'rgba(241,245,249,' + fade.toFixed(3) + ')' : 'rgba(15,23,42,' + fade.toFixed(3) + ')';
      } else {
        ctx.fillStyle = dark ? 'rgba(148,163,184,' + (fade * 0.72).toFixed(3) + ')' : 'rgba(100,116,139,' + (fade * 0.8).toFixed(3) + ')';
      }
      ctx.fillText(label, x, tapeY + tapeH * 0.7);
    }
  }
  ctx.restore();

  ctx.strokeStyle = dark ? 'rgba(255,255,255,0.1)' : 'rgba(15,23,42,0.08)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(tapeX, tapeY, tapeW, tapeH, tapeR);
  ctx.stroke();

  // Prominent floating white heading readout pill docked above center
  const pillW = Math.max(88, tapeW * 0.23);
  const pillH = Math.max(32, tapeH * 0.58);
  const pillX = cx - pillW * 0.5;
  const pillY = tapeY - pillH - Math.max(10, minD * 0.024);

  ctx.save();
  ctx.shadowColor = dark ? 'rgba(0,0,0,0.55)' : 'rgba(15, 28, 52, 0.10)';
  ctx.shadowBlur = 16;
  ctx.shadowOffsetY = 5;
  ctx.fillStyle = dark ? '#171c28' : '#ffffff';
  ctx.beginPath();
  ctx.roundRect(pillX, pillY, pillW, pillH, pillH * 0.34);
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.085)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(pillX, pillY, pillW, pillH, pillH * 0.34);
  ctx.stroke();

  const degStr = String(Math.round(hdg) % 360).padStart(3, '0') + '°';
  const dirStr = cardinalOf(hdg);
  const degFs = Math.max(14, Math.round(pillH * 0.48));
  const dirFs = Math.max(10, Math.round(pillH * 0.33));
  ctx.textBaseline = 'middle';
  ctx.font = '700 ' + degFs + 'px "SF Mono", Menlo, monospace';
  const wDeg = ctx.measureText(degStr).width;
  ctx.font = '700 ' + dirFs + 'px -apple-system, sans-serif';
  const wDir = ctx.measureText(dirStr).width;
  const totW = wDeg + 6 + wDir;
  const tx0 = cx - totW * 0.5;

  ctx.textAlign = 'left';
  ctx.font = '700 ' + degFs + 'px "SF Mono", Menlo, monospace';
  ctx.fillStyle = dark ? '#f8fafc' : '#0f172a';
  ctx.fillText(degStr, tx0, pillY + pillH * 0.52);

  ctx.font = '700 ' + dirFs + 'px -apple-system, sans-serif';
  ctx.fillStyle = rgba(accent, 1);
  ctx.fillText(dirStr, tx0 + wDeg + 6, pillY + pillH * 0.52);

  // Crisp blue center caret & vertical needle hairline through tape
  ctx.fillStyle = rgba(accent, 1);
  ctx.beginPath();
  ctx.moveTo(cx, tapeY + 8);
  ctx.lineTo(cx - 5, tapeY - 1);
  ctx.lineTo(cx + 5, tapeY - 1);
  ctx.closePath();
  ctx.fill();

  const needleG = ctx.createLinearGradient(0, tapeY, 0, tapeY + tapeH + 20);
  needleG.addColorStop(0, rgba(accent, 0.96));
  needleG.addColorStop(0.76, rgba(accent, 0.74));
  needleG.addColorStop(1, rgba(accent, 0));
  ctx.strokeStyle = needleG;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx, tapeY + 4);
  ctx.lineTo(cx, tapeY + tapeH + 18);
  ctx.stroke();

  ctx.fillStyle = rgba(accent, 1);
  ctx.beginPath();
  ctx.arc(cx, tapeY + tapeH + 13, 2.4, 0, Math.PI * 2);
  ctx.fill();

  // Ultra-minimalist artificial horizon tilt line + aircraft wing reticle beneath bar
  const horY = tapeY + tapeH + Math.max(40, minD * 0.12);
  const horSpan = tapeW * 0.36;
  ctx.save();
  ctx.translate(cx, horY);
  ctx.rotate((roll * Math.PI) / 180);
  const hg = ctx.createLinearGradient(-horSpan, 0, horSpan, 0);
  hg.addColorStop(0, dark ? 'rgba(148,163,184,0)' : 'rgba(100,116,139,0)');
  hg.addColorStop(0.28, dark ? 'rgba(148,163,184,0.4)' : 'rgba(100,116,139,0.44)');
  hg.addColorStop(0.5, dark ? 'rgba(203,213,225,0.58)' : 'rgba(71,85,105,0.56)');
  hg.addColorStop(0.72, dark ? 'rgba(148,163,184,0.4)' : 'rgba(100,116,139,0.44)');
  hg.addColorStop(1, dark ? 'rgba(148,163,184,0)' : 'rgba(100,116,139,0)');
  ctx.strokeStyle = hg;
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.moveTo(-horSpan, 0);
  ctx.lineTo(horSpan, 0);
  ctx.stroke();
  ctx.restore();

  const wing = Math.max(16, minD * 0.044);
  ctx.strokeStyle = dark ? '#e2e8f0' : '#0f172a';
  ctx.lineWidth = 1.9;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - wing, horY);
  ctx.lineTo(cx - wing * 0.35, horY);
  ctx.lineTo(cx - wing * 0.35, horY + 4.8);
  ctx.moveTo(cx + wing, horY);
  ctx.lineTo(cx + wing * 0.35, horY);
  ctx.lineTo(cx + wing * 0.35, horY + 4.8);
  ctx.stroke();

  ctx.fillStyle = rgba(accent, 1);
  ctx.beginPath();
  ctx.arc(cx, horY, 2.2, 0, Math.PI * 2);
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
canvas.style.cursor = 'ew-resize';
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
// Snappy high-response spring for instant hover/drag timezone scrubbing
const utcS = new FORMA.Spring(4.5, { stiffness: 280, damping: 24 });

const tzCities = [
  { name: 'SAN FRANCISCO', offStr: 'UTC-8', tz: -8 },
  { name: 'LONDON', offStr: 'UTC+0', tz: 0 },
  { name: 'TOKYO', offStr: 'UTC+9', tz: 9 },
];

function periodTag(h) {
  if (h >= 8 && h < 17) return { label: 'DAYLIGHT', col: [56, 189, 248] };
  if ((h >= 5.5 && h < 8) || (h >= 17 && h < 19.5)) return { label: 'TWILIGHT', col: [96, 165, 250] };
  return { label: 'NIGHT', col: [132, 152, 186] };
}

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [56, 189, 248]);
  const daySpan = Number(params.declination) || 12;
  const drift = Number(params.autoDrift) || 1.0;

  if (idle.idle) {
    const scan = 0.5 + Math.sin(elapsed * 0.92 * drift - 1.1) * 0.42;
    utcS.set(scan * 24);
  } else {
    utcS.set(FORMA.clamp((ptr.x - 0.08) / 0.84, 0.02, 0.98) * 24);
  }
  const utc = utcS.step(dt);

  ctx.fillStyle = dark ? '#050608' : '#eef2f7';
  ctx.fillRect(0, 0, W, H);

  const minD = Math.min(W, H);
  const stackW = Math.min(W * 0.76, minD * 1.18);
  const rowH = Math.min(H * 0.205, minD * 0.195);
  const gap = Math.max(8, rowH * 0.14);
  const totalH = rowH * 3 + gap * 2;
  const startX = (W - stackW) * 0.5;
  const startY = (H - totalH) * 0.5 + minD * 0.035;

  const trackPadX = stackW * 0.034;
  const trackX = startX + trackPadX;
  const trackW = stackW - trackPadX * 2;
  const scrubX = trackX + (utc / 24) * trackW;

  // Soft vertical cyan ambient glow behind the active UTC scrubber beam
  const beamAura = ctx.createRadialGradient(scrubX, H * 0.52, 6, scrubX, H * 0.52, stackW * 0.34);
  beamAura.addColorStop(0, rgba(accent, dark ? 0.16 : 0.08));
  beamAura.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = beamAura;
  ctx.fillRect(0, 0, W, H);

  // Render 3 stacked dark frosted-glass city timeline cards
  for (let i = 0; i < tzCities.length; i++) {
    const city = tzCities[i];
    const ry = startY + i * (rowH + gap);
    const localH = ((utc + city.tz) % 24 + 24) % 24;
    const hh = String(Math.floor(localH)).padStart(2, '0');
    const mm = String(Math.floor((localH % 1) * 60)).padStart(2, '0');
    const st = periodTag(localH);

    // Sleek dark obsidian frosted-glass card fill
    const cardBg = ctx.createLinearGradient(0, ry, 0, ry + rowH);
    if (dark) {
      cardBg.addColorStop(0, '#0e131e');
      cardBg.addColorStop(1, '#090c14');
    } else {
      cardBg.addColorStop(0, '#ffffff');
      cardBg.addColorStop(1, '#f4f7fb');
    }
    ctx.fillStyle = cardBg;
    ctx.strokeStyle = dark ? 'rgba(165, 200, 245, 0.14)' : 'rgba(15, 23, 42, 0.09)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(startX, ry, stackW, rowH, Math.max(10, rowH * 0.18));
    ctx.fill();
    ctx.stroke();

    // Header row: City + UTC offset on left, status badge pill + tabular local time on right
    const headY = ry + rowH * 0.32;
    const nameFs = Math.max(8.5, Math.round(rowH * 0.15));
    const timeFs = Math.max(11.5, Math.round(rowH * 0.22));
    ctx.textBaseline = 'middle';

    ctx.textAlign = 'left';
    ctx.font = '700 ' + nameFs + 'px -apple-system, sans-serif';
    ctx.fillStyle = dark ? '#e8f0fa' : '#0f172a';
    ctx.fillText(city.name, trackX, headY);
    const nw = ctx.measureText(city.name).width;

    ctx.font = '500 ' + Math.max(7.5, nameFs - 1) + 'px "SF Mono", Menlo, monospace';
    ctx.fillStyle = dark ? 'rgba(148,163,184,0.52)' : 'rgba(100,116,139,0.6)';
    ctx.fillText(city.offStr, trackX + nw + 7, headY);

    ctx.textAlign = 'right';
    ctx.font = '700 ' + timeFs + 'px "SF Mono", Menlo, monospace';
    ctx.fillStyle = dark ? '#f8fafc' : '#0f172a';
    const timeStr = hh + ':' + mm;
    ctx.fillText(timeStr, trackX + trackW, headY);
    const tw = ctx.measureText(timeStr).width;

    // Rounded status badge pill left of local time
    const tagFs = Math.max(7, Math.round(rowH * 0.115));
    ctx.font = '600 ' + tagFs + 'px "SF Mono", Menlo, monospace';
    const tagTxt = '• ' + st.label;
    const tagW = ctx.measureText(tagTxt).width + 10;
    const tagH = Math.max(13, tagFs * 1.75);
    const tagX = trackX + trackW - tw - 10 - tagW;
    ctx.fillStyle = dark ? 'rgba(20, 32, 54, 0.85)' : 'rgba(226, 232, 240, 0.8)';
    ctx.strokeStyle = rgba(st.col, 0.35);
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.roundRect(tagX, headY - tagH * 0.5, tagW, tagH, tagH * 0.5);
    ctx.fill();
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = rgba(st.col, 0.95);
    ctx.fillText(tagTxt, tagX + tagW * 0.5, headY + 0.5);

    // Sleek glowing 24-hour daylight gradient bar
    const barY = ry + rowH * 0.59;
    const barH = Math.max(11, rowH * 0.21);

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(trackX, barY, trackW, barH, barH * 0.45);
    ctx.fillStyle = dark ? '#050912' : '#e2e8f0';
    ctx.fill();
    ctx.clip();

    const noonUtc = ((12 - city.tz) % 24 + 24) % 24;
    const halfSpanPx = (daySpan * 0.56 / 24) * trackW;

    for (let wrap = -1; wrap <= 1; wrap++) {
      const cxDay = trackX + ((noonUtc / 24) + wrap) * trackW;
      const dg = ctx.createLinearGradient(cxDay - halfSpanPx, barY, cxDay + halfSpanPx, barY);
      dg.addColorStop(0, rgba(accent, 0));
      dg.addColorStop(0.18, rgba([28, 92, 235], 0.85));
      dg.addColorStop(0.38, rgba(accent, 0.98));
      dg.addColorStop(0.5, '#f2fbff');
      dg.addColorStop(0.62, rgba(accent, 0.98));
      dg.addColorStop(0.82, rgba([28, 92, 235], 0.85));
      dg.addColorStop(1, rgba(accent, 0));
      ctx.fillStyle = dg;
      ctx.fillRect(cxDay - halfSpanPx, barY, halfSpanPx * 2, barH);
    }

    // Subtle upper specular sheen on the daylight pill bar
    const barSheen = ctx.createLinearGradient(0, barY, 0, barY + barH);
    barSheen.addColorStop(0, 'rgba(255,255,255,0.22)');
    barSheen.addColorStop(0.45, 'rgba(255,255,255,0)');
    barSheen.addColorStop(1, 'rgba(0,0,0,0.22)');
    ctx.fillStyle = barSheen;
    ctx.fillRect(trackX, barY, trackW, barH);

    // Subtle 6-hour tick dividers
    ctx.fillStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.14)';
    for (let hTick = 6; hTick < 24; hTick += 6) {
      const tx = trackX + (hTick / 24) * trackW;
      ctx.fillRect(tx, barY, 1, barH);
    }
    ctx.restore();

    // Subtle hairline outline around daylight bar
    ctx.strokeStyle = dark ? 'rgba(148, 195, 255, 0.14)' : 'rgba(15,23,42,0.08)';
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    ctx.roundRect(trackX, barY, trackW, barH, barH * 0.45);
    ctx.stroke();

    // Glowing cyan-white intersection node on each city's bar
    const dotY = barY + barH * 0.5;
    const dg = ctx.createRadialGradient(scrubX, dotY, 1, scrubX, dotY, 12);
    dg.addColorStop(0, '#ffffff');
    dg.addColorStop(0.35, rgba(accent, 0.92));
    dg.addColorStop(1, rgba(accent, 0));
    ctx.fillStyle = dg;
    ctx.beginPath();
    ctx.arc(scrubX, dotY, 12, 0, Math.PI * 2);
    ctx.fill();
  }

  // Full-height vertical glowing electric-cyan laser scrubber line
  const lineTop = startY - Math.max(10, minD * 0.028);
  const lineBot = startY + totalH + Math.max(10, minD * 0.03);

  const glowLaser = ctx.createLinearGradient(0, lineTop, 0, lineBot);
  glowLaser.addColorStop(0, rgba(accent, 0.15));
  glowLaser.addColorStop(0.12, rgba(accent, 0.55));
  glowLaser.addColorStop(0.88, rgba(accent, 0.55));
  glowLaser.addColorStop(1, rgba(accent, 0));
  ctx.strokeStyle = glowLaser;
  ctx.lineWidth = 6.5;
  ctx.beginPath();
  ctx.moveTo(scrubX, lineTop);
  ctx.lineTo(scrubX, lineBot);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(225, 248, 255, 0.98)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(scrubX, lineTop);
  ctx.lineTo(scrubX, lineBot);
  ctx.stroke();

  // Floating UTC time pill at top of scrubber laser
  const uh = String(Math.floor(utc)).padStart(2, '0');
  const um = String(Math.floor((utc % 1) * 60)).padStart(2, '0');
  const pillText = uh + ':' + um + ' UTC';
  const pillFs = Math.max(8.5, Math.round(minD * 0.022));
  ctx.font = '700 ' + pillFs + 'px "SF Mono", Menlo, monospace';
  const pw = ctx.measureText(pillText).width + 18;
  const ph = Math.max(19, pillFs * 2.15);
  const px = FORMA.clamp(scrubX - pw * 0.5, startX, startX + stackW - pw);
  const py = lineTop - ph + 2;

  ctx.fillStyle = dark ? '#0b1424' : '#ffffff';
  ctx.strokeStyle = rgba(accent, 0.9);
  ctx.lineWidth = 1.25;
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

  // 79. motion-forma-monolith
  {
    slug: 'motion-forma-monolith',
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
      { key: 'facets', labelZh: '晶碑厚度', labelEn: 'Slab Depth', type: 'range', defaultValue: 26, min: 10, max: 40, step: 2, unit: 'px' },
      { key: 'dispersion', labelZh: '光学辉光', labelEn: 'Optical Glow', type: 'range', defaultValue: 1.25, min: 0.4, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '晶碑光色', labelEn: 'Prism Accent', type: 'color', defaultValue: '#3b9eff' },
    ],
    html: FULL_CANVAS_HTML,
    css: FULL_CANVAS_CSS,
    js: `
${CANVAS_BOOT}
canvas.style.cursor = 'grab';
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

const rxS = new FORMA.Spring(4, { stiffness: 130, damping: 18 });
const ryS = new FORMA.Spring(-18, { stiffness: 130, damping: 18 });
let dragYaw = 0, dragPitch = 0;
let lastPX = 0, lastPY = 0;

stage.addEventListener('pointerdown', (e) => {
  lastPX = e.clientX;
  lastPY = e.clientY;
});
stage.addEventListener('pointermove', (e) => {
  if (ptr.down) {
    dragYaw += (e.clientX - lastPX) * 0.42;
    dragPitch = FORMA.clamp(dragPitch - (e.clientY - lastPY) * 0.25, -24, 24);
    lastPX = e.clientX;
    lastPY = e.clientY;
  }
});

// Build rounded rectangular contour in local 3D slab space
function makeRoundedContour(w, h, r, segs) {
  const pts = [];
  const hw = w * 0.5, hh = h * 0.5;
  const rr = Math.min(r, hw, hh);
  const corners = [
    [hw - rr, -hh + rr, -Math.PI * 0.5, 0],
    [hw - rr, hh - rr, 0, Math.PI * 0.5],
    [-hw + rr, hh - rr, Math.PI * 0.5, Math.PI],
    [-hw + rr, -hh + rr, Math.PI, Math.PI * 1.5],
  ];
  for (let c = 0; c < 4; c++) {
    const [cx, cy, a0, a1] = corners[c];
    for (let s = 0; s <= segs; s++) {
      const a = a0 + (a1 - a0) * (s / segs);
      pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
    }
  }
  return pts;
}

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [59, 158, 255]);
  const glow = Number(params.dispersion) || 1.25;
  const minD = Math.min(W, H);
  const depthPx = (Number(params.facets) || 26) * (minD / 360);
  ptr.pulse = Math.max(0, ptr.pulse - dt * 1.8);

  if (idle.idle) {
    dragYaw *= Math.exp(-3.5 * dt);
    dragPitch *= Math.exp(-3.5 * dt);
    ryS.set(Math.sin(elapsed * 0.96 - 0.9) * 24);
    rxS.set(3.5 + Math.cos(elapsed * 0.72) * 5.0);
  } else if (ptr.down) {
    ryS.set(FORMA.clamp((ptr.x - 0.5) * 44 + dragYaw * 0.55, -36, 36));
    rxS.set(FORMA.clamp((0.5 - ptr.y) * 20 + dragPitch * 0.55, -18, 18));
  } else {
    dragYaw *= Math.exp(-4.0 * dt);
    dragPitch *= Math.exp(-4.0 * dt);
    ryS.set((ptr.x - 0.5) * 44 + dragYaw * 0.55);
    rxS.set((0.5 - ptr.y) * 20 + dragPitch * 0.55);
  }

  const rx = (rxS.step(dt) * Math.PI) / 180;
  const ry = (ryS.step(dt) * Math.PI) / 180;
  const bob = Math.sin(elapsed * 1.65) * (minD * 0.012);

  // Deep obsidian stage with subtle sapphire atmospheric vignette
  const bg = ctx.createRadialGradient(W * 0.5, H * 0.44, minD * 0.04, W * 0.5, H * 0.48, Math.max(W, H) * 0.68);
  if (dark) {
    bg.addColorStop(0, '#081326');
    bg.addColorStop(0.45, '#05070d');
    bg.addColorStop(1, '#020306');
  } else {
    bg.addColorStop(0, '#eaf1fc');
    bg.addColorStop(0.6, '#dbe6f5');
    bg.addColorStop(1, '#cddbef');
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const slabH = minD * 0.69;
  const slabW = slabH * 0.76;
  const slabR = slabW * 0.055;
  const cy = H * 0.455 + bob;
  const floorY = H * 0.86;
  const fov = minD * 2.15;

  const cX = Math.cos(rx), sX = Math.sin(rx);
  const cY = Math.cos(ry), sY = Math.sin(ry);

  function projAt(lx, ly, lz, centerY, invertY) {
    const yy = invertY ? -ly : ly;
    const y1 = yy * cX - lz * sX;
    const z1 = yy * sX + lz * cX;
    const x2 = lx * cY + z1 * sY;
    const z2 = -lx * sY + z1 * cY;
    const sc = fov / (fov - z2);
    return [cx + x2 * sc, centerY + y1 * sc, z2, sc];
  }

  // 1. Crisp luminous obsidian pedestal aura & thin elliptical floor ring
  const ringRX = slabW * 0.78;
  const ringRY = slabW * 0.145;
  const floorGlow = ctx.createRadialGradient(cx, floorY, 4, cx, floorY, ringRX * 1.2);
  floorGlow.addColorStop(0, rgba(accent, (dark ? 0.28 : 0.16) * glow));
  floorGlow.addColorStop(0.55, rgba(accent, (dark ? 0.08 : 0.04) * glow));
  floorGlow.addColorStop(1, rgba(accent, 0));
  ctx.save();
  ctx.translate(cx, floorY);
  ctx.scale(1, ringRY / ringRX);
  ctx.fillStyle = floorGlow;
  ctx.beginPath();
  ctx.arc(0, 0, ringRX * 1.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = rgba(accent, dark ? 0.34 : 0.28);
  ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.ellipse(cx, floorY, ringRX, ringRY, 0, 0, Math.PI * 2);
  ctx.stroke();

  const outerContour = makeRoundedContour(slabW, slabH, slabR, 6);
  const innerContour = makeRoundedContour(slabW * 0.86, slabH * 0.89, slabR * 0.75, 5);
  const halfD = depthPx * 0.5;

  // Helper to render the 3D monolith (used for both real slab and true mirrored floor reflection!)
  function renderMonolith(centerY, isReflection) {
    ctx.save();
    if (isReflection) {
      ctx.beginPath();
      ctx.rect(0, floorY - 2, W, H - floorY + 2);
      ctx.clip();
      ctx.globalAlpha = dark ? 0.32 : 0.2;
    }

    const frontPts = outerContour.map(([x, y]) => projAt(x, y, halfD, centerY, isReflection));
    const backPts = outerContour.map(([x, y]) => projAt(x, y, -halfD, centerY, isReflection));
    const midPts = outerContour.map(([x, y]) => projAt(x, y, 0, centerY, isReflection));

    // Ambient sapphire aura behind the slab
    if (!isReflection) {
      const auraG = ctx.createRadialGradient(cx, centerY, slabW * 0.14, cx, centerY, slabH * 0.72);
      auraG.addColorStop(0, rgba(accent, (dark ? 0.34 : 0.18) * glow));
      auraG.addColorStop(0.55, rgba(accent, (dark ? 0.1 : 0.05) * glow));
      auraG.addColorStop(1, rgba(accent, 0));
      ctx.fillStyle = auraG;
      ctx.beginPath();
      ctx.arc(cx, centerY, slabH * 0.72, 0, Math.PI * 2);
      ctx.fill();
    }

    // Back glass face subtle refraction body
    ctx.beginPath();
    ctx.moveTo(backPts[0][0], backPts[0][1]);
    for (let i = 1; i < backPts.length; i++) ctx.lineTo(backPts[i][0], backPts[i][1]);
    ctx.closePath();
    ctx.fillStyle = dark ? 'rgba(10, 26, 56, 0.72)' : 'rgba(195, 220, 248, 0.52)';
    ctx.fill();
    ctx.strokeStyle = rgba(accent, 0.42);
    ctx.lineWidth = 1.1;
    ctx.stroke();

    // Thick extruded beveled 3D optical glass side walls (each quad shaded by real surface normal!)
    for (let i = 0; i < outerContour.length; i++) {
      const ni = (i + 1) % outerContour.length;
      const p0 = frontPts[i], p1 = frontPts[ni];
      const b1 = backPts[ni], b0 = backPts[i];
      // Outward 2D contour normal in local XY
      const dx = outerContour[ni][0] - outerContour[i][0];
      const dy = outerContour[ni][1] - outerContour[i][1];
      const len = Math.hypot(dx, dy) || 1;
      const nx = dy / len;
      const ny = -dx / len;
      // Rotate normal to view space to compute lighting & visibility
      const ny1 = ny * cX;
      const nz1 = ny * sX;
      const nx2 = nx * cY + nz1 * sY;
      const nz2 = -nx * sY + nz1 * cY;
      if (nz2 < -0.18) continue;

      const light = FORMA.clamp(0.32 + Math.max(0, nx2 * -0.55 - ny1 * 0.75 + nz2 * 0.65) * 0.9, 0.18, 1.0);
      const spec = Math.pow(FORMA.clamp(nz2 * 0.7 + Math.max(0, -ny1) * 0.55, 0, 1), 2.4);
      const cr = Math.round(FORMA.lerp(24, 225, light * 0.55 + spec * 0.45));
      const cg = Math.round(FORMA.lerp(72, 244, light * 0.62 + spec * 0.38));
      const cb = Math.round(FORMA.lerp(158, 255, light * 0.72 + spec * 0.28));

      ctx.fillStyle = 'rgba(' + cr + ',' + cg + ',' + cb + ',' + (0.68 + light * 0.28).toFixed(3) + ')';
      ctx.beginPath();
      ctx.moveTo(p0[0], p0[1]);
      ctx.lineTo(p1[0], p1[1]);
      ctx.lineTo(b1[0], b1[1]);
      ctx.lineTo(b0[0], b0[1]);
      ctx.closePath();
      ctx.fill();
    }

    // Crisp middle optical refraction seam inside the thick glass wall
    ctx.strokeStyle = 'rgba(186, 232, 255, 0.28)';
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    ctx.moveTo(midPts[0][0], midPts[0][1]);
    for (let i = 1; i < midPts.length; i++) ctx.lineTo(midPts[i][0], midPts[i][1]);
    ctx.closePath();
    ctx.stroke();

    // Front sapphire glass slab face
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(frontPts[0][0], frontPts[0][1]);
    for (let i = 1; i < frontPts.length; i++) ctx.lineTo(frontPts[i][0], frontPts[i][1]);
    ctx.closePath();

    const fGrad = ctx.createLinearGradient(cx - slabW * 0.55, centerY - slabH * 0.55, cx + slabW * 0.55, centerY + slabH * 0.55);
    if (dark) {
      fGrad.addColorStop(0, 'rgba(115, 180, 248, 0.24)');
      fGrad.addColorStop(0.28, 'rgba(16, 46, 98, 0.68)');
      fGrad.addColorStop(0.68, 'rgba(7, 18, 42, 0.88)');
      fGrad.addColorStop(1, 'rgba(12, 36, 78, 0.78)');
    } else {
      fGrad.addColorStop(0, 'rgba(255, 255, 255, 0.76)');
      fGrad.addColorStop(0.5, 'rgba(190, 222, 255, 0.56)');
      fGrad.addColorStop(1, 'rgba(120, 178, 245, 0.64)');
    }
    ctx.fillStyle = fGrad;
    ctx.fill();
    ctx.clip();

    // Soft internal sapphire energy pool behind the core emblem
    const coreP = projAt(0, 0, halfD * 0.25, centerY, isReflection);
    const coreG = ctx.createRadialGradient(coreP[0], coreP[1], 4, coreP[0], coreP[1], slabW * 0.62);
    coreG.addColorStop(0, rgba(accent, (dark ? 0.36 : 0.24) * glow));
    coreG.addColorStop(0.55, rgba(accent, (dark ? 0.1 : 0.06) * glow));
    coreG.addColorStop(1, rgba(accent, 0));
    ctx.fillStyle = coreG;
    ctx.fillRect(cx - slabW, centerY - slabH, slabW * 2, slabH * 2);

    // Sweeping diagonal optical specular light beam across glass front face
    const specShift = -Math.sin(ry) * slabW * 0.85 + Math.sin(elapsed * 0.85) * slabW * 0.12;
    const specG = ctx.createLinearGradient(
      cx - slabW * 0.6 + specShift, centerY - slabH * 0.55,
      cx + slabW * 0.45 + specShift, centerY + slabH * 0.55
    );
    const specA = Math.min(0.45, (0.24 + ptr.pulse * 0.18) * glow);
    specG.addColorStop(0, 'rgba(220, 244, 255, 0)');
    specG.addColorStop(0.42, 'rgba(220, 244, 255, ' + (specA * 0.45).toFixed(3) + ')');
    specG.addColorStop(0.5, 'rgba(255, 255, 255, ' + specA.toFixed(3) + ')');
    specG.addColorStop(0.58, 'rgba(220, 244, 255, ' + (specA * 0.45).toFixed(3) + ')');
    specG.addColorStop(1, 'rgba(220, 244, 255, 0)');
    ctx.fillStyle = specG;
    ctx.fillRect(cx - slabW, centerY - slabH, slabW * 2, slabH * 2);
    ctx.restore();

    // Inner recessed architectural bevel hairline frame
    const inPts = innerContour.map(([x, y]) => projAt(x, y, halfD * 0.65, centerY, isReflection));
    ctx.strokeStyle = 'rgba(190, 230, 255, 0.28)';
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.moveTo(inPts[0][0], inPts[0][1]);
    for (let i = 1; i < inPts.length; i++) ctx.lineTo(inPts[i][0], inPts[i][1]);
    ctx.closePath();
    ctx.stroke();

    // Razor-crisp gleaming bright cyan-white Fresnel front bevel border
    const rimG = ctx.createLinearGradient(cx - slabW * 0.5, centerY - slabH * 0.5, cx + slabW * 0.5, centerY + slabH * 0.5);
    rimG.addColorStop(0, 'rgba(242, 250, 255, 0.94)');
    rimG.addColorStop(0.35, 'rgba(150, 214, 255, 0.72)');
    rimG.addColorStop(0.7, 'rgba(105, 185, 255, 0.54)');
    rimG.addColorStop(1, 'rgba(215, 240, 255, 0.85)');
    ctx.strokeStyle = rimG;
    ctx.lineWidth = Math.max(1.6, minD * 0.0046);
    ctx.beginPath();
    ctx.moveTo(frontPts[0][0], frontPts[0][1]);
    for (let i = 1; i < frontPts.length; i++) ctx.lineTo(frontPts[i][0], frontPts[i][1]);
    ctx.closePath();
    ctx.stroke();

    // Bold glowing 3D geometric FORMA "F." emblem suspended inside the sapphire glass
    const eZ = halfD * 0.35;
    const eScale = slabW * 0.255;
    const fTopL = projAt(-eScale * 0.72, -eScale * 1.06, eZ, centerY, isReflection);
    const fTopR = projAt(eScale * 0.78, -eScale * 1.06, eZ, centerY, isReflection);
    const fBotL = projAt(-eScale * 0.72, eScale * 1.06, eZ, centerY, isReflection);
    const fMidL = projAt(-eScale * 0.72, -eScale * 0.02, eZ, centerY, isReflection);
    const fMidR = projAt(eScale * 0.44, -eScale * 0.02, eZ, centerY, isReflection);

    const dotS = eScale * 0.26;
    const dotX = eScale * 0.64;
    const dotY = eScale * 0.92;
    const d0 = projAt(dotX - dotS, dotY - dotS, eZ, centerY, isReflection);
    const d1 = projAt(dotX + dotS, dotY - dotS, eZ, centerY, isReflection);
    const d2 = projAt(dotX + dotS, dotY + dotS, eZ, centerY, isReflection);
    const d3 = projAt(dotX - dotS, dotY + dotS, eZ, centerY, isReflection);

    const baseStroke = Math.max(4.2, slabW * 0.036);
    const neonPasses = [
      { w: baseStroke * 3.4, col: rgba(accent, 0.26 * glow) },
      { w: baseStroke * 2.0, col: rgba(accent, 0.56 * glow) },
      { w: baseStroke * 1.22, col: 'rgba(195, 236, 255, 0.92)' },
      { w: baseStroke * 0.78, col: '#ffffff' },
    ];
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (let p = 0; p < neonPasses.length; p++) {
      ctx.strokeStyle = neonPasses[p].col;
      ctx.lineWidth = neonPasses[p].w;
      ctx.beginPath();
      ctx.moveTo(fBotL[0], fBotL[1]);
      ctx.lineTo(fTopL[0], fTopL[1]);
      ctx.lineTo(fTopR[0], fTopR[1]);
      ctx.moveTo(fMidL[0], fMidL[1]);
      ctx.lineTo(fMidR[0], fMidR[1]);
      ctx.stroke();
    }

    // Glowing square period dot of "F."
    const dotC = projAt(dotX, dotY, eZ, centerY, isReflection);
    const dotGlow = ctx.createRadialGradient(dotC[0], dotC[1], 1, dotC[0], dotC[1], baseStroke * 2.8);
    dotGlow.addColorStop(0, '#ffffff');
    dotGlow.addColorStop(0.35, rgba(accent, 0.75 * glow));
    dotGlow.addColorStop(1, rgba(accent, 0));
    ctx.fillStyle = dotGlow;
    ctx.beginPath();
    ctx.arc(dotC[0], dotC[1], baseStroke * 2.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(d0[0], d0[1]);
    ctx.lineTo(d1[0], d1[1]);
    ctx.lineTo(d2[0], d2[1]);
    ctx.lineTo(d3[0], d3[1]);
    ctx.closePath();
    ctx.fill();

    if (isReflection) {
      // Smooth obsidian fade-out mask over floor reflection
      const maskG = ctx.createLinearGradient(0, floorY, 0, H);
      maskG.addColorStop(0, dark ? 'rgba(3,5,9,0.22)' : 'rgba(215,228,244,0.25)');
      maskG.addColorStop(0.65, dark ? 'rgba(2,3,6,0.92)' : 'rgba(205,219,239,0.92)');
      maskG.addColorStop(1, dark ? '#020306' : '#cddbef');
      ctx.globalAlpha = 1;
      ctx.fillStyle = maskG;
      ctx.fillRect(0, floorY - 2, W, H - floorY + 2);
    }

    ctx.restore();
  }

  // Render true mirrored 3D floor reflection first, then primary floating 3D sapphire monolith
  const reflCenterY = floorY + (floorY - cy);
  renderMonolith(reflCenterY, true);
  renderMonolith(cy, false);
});
`,
  },
];
