import type { ComponentItem } from '../../engine/types';

export const MOTION_GROUP_04: ComponentItem[] = [
  {
    slug: 'motion-mini-desktop',
    section: 'motion',
    group: 'flagship',
    titleZh: '液态玻璃迷你桌面 OS 预览',
    titleEn: 'Liquid Glass Mini Desktop OS',
    summaryZh: '浅色精密光学桌面 OS 沙盒，内含可拖拽 WebGL 焦散透镜视口、毛玻璃参数检视器与磁吸放大 Dock 栏。',
    summaryEn: 'Crisp light-mode desktop OS sandbox with a draggable caustic shader viewport, frosted glass inspector, and magnifying dock.',
    tags: ['旗舰压轴', '液态玻璃', '设计工具'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '主强调色', labelEn: 'Accent', type: 'color', defaultValue: '#0ea5e9' },
      { key: 'blur', labelZh: '玻璃模糊度', labelEn: 'Glass Blur', type: 'range', defaultValue: 20, min: 6, max: 32, step: 1, unit: 'px' },
      { key: 'dockScale', labelZh: 'Dock 放大倍率', labelEn: 'Dock Scale', type: 'range', defaultValue: 1.44, min: 1.15, max: 1.7, step: 0.05, unit: 'x' },
    ],
    designNotes: {
      intentZh: '浓缩苹果工业美学的多窗口深度层级、实时液态玻璃模糊与 Dock 弹簧邻近放大算法。',
      intentEn: 'Distills multi-window desktop depth, live frosted glass refraction, and proximity-driven dock magnification.',
      useCasesZh: ['产品官网英雄区演示', '桌面软件交互预演', '空间计算 UI 原型'],
      useCasesEn: ['Product landing hero demos', 'Desktop workflow previews', 'Spatial UI prototypes'],
      engineeringZh: ['使用独立 Spring 实例驱动每个 Dock 图标的缩放与浮动提示气泡。', '两个窗口均支持拖拽并在画布边界内丝滑回弹，实时同步焦散高光与贝塞尔曲线。'],
      engineeringEn: ['Drives each dock icon scale and tooltip with dedicated Spring instances.', 'Both windows support clamped dragging while syncing live caustic optics and bezier curve output.'],
    },
    html: `
<div class="os-frame" id="osFrame">
  <div class="os-grid-bg"></div>
  <div class="os-menubar">
    <div class="mb-left">
      <span class="mb-brand">forma.</span>
      <span class="mb-item">File</span>
      <span class="mb-item">View</span>
      <span class="mb-item">Studio</span>
    </div>
    <div class="mb-right mono">
      <span class="mb-fps"><i class="mb-dot"></i>60FPS</span>
      <span class="mb-clock">09:41</span>
    </div>
  </div>

  <!-- Back Window: Optical Lens Shader (High-DPI Canvas Caustic Field) -->
  <div class="os-window win-lens" id="winLens">
    <div class="win-bar" data-drag="winLens">
      <div class="lights"><i class="l-dim"></i><i class="l-dim"></i><i class="l-act"></i></div>
      <span class="win-title">Optical Lens — Shader.glsl</span>
      <span class="win-spacer"></span>
    </div>
    <div class="lens-viewport" id="lensViewport">
      <canvas class="lens-canvas" id="lensCanvas"></canvas>
      <div class="lens-tag mono">WEBGL2 · CAUSTIC FIELD</div>
    </div>
    <div class="win-foot mono">
      <span>1280 × 800</span>
      <span class="foot-sep">··</span>
      <span id="footIor">IOR 1.48</span>
    </div>
  </div>

  <!-- Front Floating Frosted Glass Window: Spec Inspector -->
  <div class="os-window win-spec" id="winSpec">
    <div class="spec-head" data-drag="winSpec">
      <span class="spec-title mono">SPEC INSPECTOR</span>
      <i class="spec-dot"></i>
    </div>
    <div class="spec-sliders">
      <div class="sl-row">
        <div class="sl-meta mono"><span>REFRACT IOR</span><strong id="valIor">1.48</strong></div>
        <div class="sl-track" data-slider="ior"><div class="sl-fill" id="fillIor"></div><i class="sl-thumb" id="thumbIor"></i></div>
      </div>
      <div class="sl-row">
        <div class="sl-meta mono"><span>PARALLAX X</span><strong id="valPar">-3.7°</strong></div>
        <div class="sl-track" data-slider="par"><div class="sl-fill" id="fillPar"></div><i class="sl-thumb" id="thumbPar"></i></div>
      </div>
      <div class="sl-row">
        <div class="sl-meta mono"><span>GLASS BLUR</span><strong id="valBlur">20px</strong></div>
        <div class="sl-track" data-slider="blur"><div class="sl-fill" id="fillBlur"></div><i class="sl-thumb" id="thumbBlur"></i></div>
      </div>
    </div>
    <div class="spec-curve-box">
      <svg class="spec-svg" viewBox="0 0 156 54" width="156" height="54">
        <defs>
          <linearGradient id="specCurveArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <path class="curve-grid" d="M0 27H156 M78 0V54"/>
        <path id="specArea" fill="url(#specCurveArea)" d=""/>
        <path id="specCurve" class="curve-path" d="M 8 44 C 46 20, 96 34, 148 12"/>
        <circle id="specDot" cx="78" cy="27" r="3.4" fill="var(--accent)" stroke="#fff" stroke-width="1.5"/>
      </svg>
    </div>
  </div>

  <!-- Floating Glass Dock -->
  <div class="os-dock" id="osDock">
    <div class="dock-tip mono" id="dockTip">Optics</div>
    <button class="dock-btn" data-idx="0" data-label="Optics" aria-label="Optics">
      <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7.5" fill="none" stroke="#334155" stroke-width="1.7"/><circle cx="12" cy="12" r="3.5" fill="none" stroke="var(--accent)" stroke-width="1.8"/><path d="M12 4.5v2M19.5 12h-2" stroke="#64748b" stroke-width="1.4" stroke-linecap="round"/></svg>
    </button>
    <button class="dock-btn" data-idx="1" data-label="Layers" aria-label="Layers">
      <svg viewBox="0 0 24 24"><path d="M12 5L4.5 9.2L12 13.4L19.5 9.2Z" fill="#64748b" opacity="0.85"/><path d="M4.5 13L12 17.2L19.5 13" fill="none" stroke="#334155" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M4.5 16.4L12 20.4L19.5 16.4" fill="none" stroke="var(--accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </button>
    <button class="dock-btn is-active" data-idx="2" data-label="Shader" aria-label="Shader">
      <svg viewBox="0 0 24 24"><defs><radialGradient id="dkOrb" cx="35%" cy="32%" r="65%"><stop offset="0%" stop-color="#e0f2fe"/><stop offset="45%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#1d4ed8"/></radialGradient></defs><circle cx="12" cy="12" r="7.5" fill="url(#dkOrb)"/></svg>
    </button>
    <button class="dock-btn" data-idx="3" data-label="Nodes" aria-label="Nodes">
      <svg viewBox="0 0 24 24"><circle cx="7.5" cy="8.5" r="2.2" fill="#334155"/><circle cx="16.5" cy="8.5" r="2.2" fill="var(--accent)"/><circle cx="12" cy="16.5" r="2.2" fill="#6366f1"/><path d="M9.5 9.5L14.5 9.5M8.8 10.5L11 14.5M15.2 10.5L13 14.5" stroke="#94a3b8" stroke-width="1.3"/></svg>
    </button>
    <button class="dock-btn" data-idx="4" data-label="Forma" aria-label="Forma">
      <svg viewBox="0 0 24 24"><path d="M8.2 6.5h7.8v2.2h-5.2v2.9h4.4v2.1h-4.4V18H8.2V6.5z" fill="#1e293b"/></svg>
    </button>
  </div>
  <div class="v-cursor" id="vCursor">
    <svg viewBox="0 0 16 18" width="12" height="14">
      <path d="M1.5 1.5L1.5 14.5L5.2 11.2L8.2 16.5L10.4 15.3L7.4 10.1L12.5 9.8Z" fill="#0f172a" stroke="#ffffff" stroke-width="1.3" stroke-linejoin="round"/>
    </svg>
  </div>
</div>`,
    css: `
.os-frame {
  position: relative;
  width: 496px;
  height: 312px;
  border-radius: 18px;
  overflow: hidden;
  border: 1px solid rgba(15, 23, 42, 0.08);
  background: radial-gradient(circle at 78% 82%, rgba(56, 189, 248, 0.14), transparent 56%),
              radial-gradient(circle at 18% 22%, rgba(186, 230, 253, 0.22), transparent 52%),
              linear-gradient(160deg, #ffffff 0%, #f6faff 62%, #edf5ff 100%);
  box-shadow: 0 22px 52px rgba(15, 23, 42, 0.10), inset 0 1px 0 rgba(255,255,255,0.96);
  color: #0f172a;
  --os-blur: 20px;
}
[data-theme="dark"] .os-frame {
  background: radial-gradient(circle at 80% 85%, rgba(56, 189, 248, 0.16), transparent 58%),
              linear-gradient(160deg, #0b101b 0%, #0d1320 65%, #070a11 100%);
  border-color: rgba(255,255,255,0.12);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255,255,255,0.12);
  color: #f1f5f9;
}
.os-grid-bg {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, rgba(59, 130, 246, 0.042) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(59, 130, 246, 0.042) 1px, transparent 1px);
  background-size: 20px 20px;
  pointer-events: none;
}
[data-theme="dark"] .os-grid-bg {
  background-image:
    linear-gradient(to right, rgba(148, 163, 184, 0.06) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(148, 163, 184, 0.06) 1px, transparent 1px);
}
.os-menubar {
  position: relative;
  z-index: 30;
  height: 26px;
  padding: 0 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 9.5px;
  background: rgba(255, 255, 255, 0.76);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(15, 23, 42, 0.06);
}
[data-theme="dark"] .os-menubar {
  background: rgba(12, 16, 26, 0.76);
  border-bottom-color: rgba(255,255,255,0.08);
}
.mb-left, .mb-right { display: flex; align-items: center; gap: 11px; }
.mb-brand { font-weight: 800; letter-spacing: -0.025em; font-size: 10.5px; }
.mb-item { opacity: 0.58; font-weight: 500; }
.mb-fps {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 8px;
  font-weight: 700;
  color: #0284c7;
  background: rgba(14, 165, 233, 0.12);
  padding: 2px 7px;
  border-radius: 99px;
}
[data-theme="dark"] .mb-fps { color: #38bdf8; background: rgba(56, 189, 248, 0.16); }
.mb-dot { width: 4.5px; height: 4.5px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 6px var(--accent); }
.mb-clock { font-weight: 600; font-size: 9px; opacity: 0.85; }

.os-window {
  position: absolute;
  border-radius: 13px;
  will-change: transform;
}
.win-lens {
  width: 296px;
  left: 28px;
  top: 42px;
  z-index: 6;
  background: rgba(255, 255, 255, 0.95);
  border: 1px solid rgba(15, 23, 42, 0.085);
  box-shadow: 0 18px 42px rgba(15, 23, 42, 0.12), inset 0 1px 0 #fff;
  overflow: hidden;
}
[data-theme="dark"] .win-lens {
  background: rgba(18, 22, 34, 0.94);
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 20px 46px rgba(0, 0, 0, 0.55);
}
.win-bar {
  height: 24px;
  padding: 0 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: grab;
  border-bottom: 1px solid rgba(15, 23, 42, 0.06);
}
[data-theme="dark"] .win-bar { border-bottom-color: rgba(255,255,255,0.07); }
.win-bar:active { cursor: grabbing; }
.lights { display: flex; gap: 4.5px; width: 32px; }
.lights i { width: 6.5px; height: 6.5px; border-radius: 50%; display: block; }
.l-dim { background: rgba(148, 163, 184, 0.42); }
.l-act { background: var(--accent); box-shadow: 0 0 6px rgba(14,165,233,0.45); }
.win-title { font-size: 8.8px; font-weight: 600; opacity: 0.78; letter-spacing: 0.01em; }
.win-spacer { width: 32px; }

.lens-viewport {
  position: relative;
  margin: 6px 8px 0;
  height: 152px;
  border-radius: 9px;
  background: #040812;
  overflow: hidden;
  border: 1px solid rgba(15, 23, 42, 0.22);
  cursor: crosshair;
}
.lens-canvas {
  width: 100%;
  height: 100%;
  display: block;
}
.lens-tag {
  position: absolute;
  left: 9px;
  top: 7px;
  font-size: 7.2px;
  letter-spacing: 0.09em;
  color: rgba(186, 230, 253, 0.72);
  pointer-events: none;
  z-index: 3;
}
.v-cursor {
  position: absolute;
  left: 0;
  top: 0;
  z-index: 36;
  pointer-events: none;
  filter: drop-shadow(0 2px 4px rgba(0,0,0,0.38));
  will-change: transform;
}
.win-foot {
  height: 20px;
  padding: 0 10px;
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 7.5px;
  color: rgba(100, 116, 139, 0.85);
}
.foot-sep { opacity: 0.45; }

.win-spec {
  width: 184px;
  left: 282px;
  top: 64px;
  z-index: 12;
  padding: 10px 12px 11px;
  background: rgba(255, 255, 255, 0.80);
  backdrop-filter: blur(var(--os-blur));
  -webkit-backdrop-filter: blur(var(--os-blur));
  border: 1px solid rgba(255, 255, 255, 0.94);
  box-shadow: 0 18px 44px rgba(15, 23, 42, 0.14), inset 0 1px 0 #ffffff;
}
[data-theme="dark"] .win-spec {
  background: rgba(20, 26, 40, 0.74);
  border-color: rgba(255, 255, 255, 0.18);
  box-shadow: 0 20px 46px rgba(0, 0, 0, 0.52), inset 0 1px 0 rgba(255,255,255,0.16);
}
.spec-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 9px;
  cursor: grab;
}
.spec-head:active { cursor: grabbing; }
.spec-title { font-size: 7.8px; font-weight: 700; letter-spacing: 0.08em; opacity: 0.78; }
.spec-dot { width: 5.5px; height: 5.5px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 6px var(--accent); }
.spec-sliders { display: flex; flex-direction: column; gap: 8px; margin-bottom: 10px; }
.sl-meta { display: flex; justify-content: space-between; font-size: 7.4px; margin-bottom: 3.5px; opacity: 0.82; }
.sl-meta strong { font-weight: 700; color: inherit; }
.sl-track {
  position: relative;
  height: 4px;
  border-radius: 99px;
  background: rgba(148, 163, 184, 0.24);
  cursor: pointer;
}
.sl-fill {
  height: 100%;
  border-radius: 99px;
  background: linear-gradient(90deg, #3b82f6, var(--accent));
  width: 60%;
}
.sl-thumb {
  position: absolute;
  top: 50%;
  left: 60%;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #ffffff;
  border: 1.8px solid #3b82f6;
  transform: translate(-50%, -50%);
  box-shadow: 0 1px 4px rgba(15, 23, 42, 0.25);
}
.spec-curve-box {
  height: 58px;
  border-radius: 9px;
  background: rgba(241, 245, 249, 0.74);
  border: 1px solid rgba(15, 23, 42, 0.06);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
[data-theme="dark"] .spec-curve-box {
  background: rgba(8, 12, 22, 0.56);
  border-color: rgba(255, 255, 255, 0.08);
}
.spec-svg { width: 100%; height: 100%; display: block; }
.curve-grid { stroke: rgba(148, 163, 184, 0.18); stroke-width: 0.8; stroke-dasharray: 2 2; }
.curve-path { fill: none; stroke: #2563eb; stroke-width: 1.7; stroke-linecap: round; }
[data-theme="dark"] .curve-path { stroke: #38bdf8; }

.os-dock {
  position: absolute;
  left: 50%;
  bottom: 10px;
  transform: translateX(-50%);
  z-index: 28;
  display: flex;
  align-items: flex-end;
  gap: 7px;
  padding: 5px 9px;
  border-radius: 15px;
  background: rgba(255, 255, 255, 0.84);
  backdrop-filter: blur(var(--os-blur));
  -webkit-backdrop-filter: blur(var(--os-blur));
  border: 1px solid rgba(255, 255, 255, 0.96);
  box-shadow: 0 10px 26px rgba(15, 23, 42, 0.12), inset 0 1px 0 #ffffff;
}
[data-theme="dark"] .os-dock {
  background: rgba(20, 24, 36, 0.74);
  border-color: rgba(255, 255, 255, 0.16);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45);
}
.dock-tip {
  position: absolute;
  top: -24px;
  left: 0;
  padding: 2.5px 7px;
  border-radius: 6px;
  background: #0f172a;
  color: #f8fafc;
  font-size: 8px;
  letter-spacing: 0.04em;
  pointer-events: none;
  opacity: 0;
  transform: translateX(-50%);
  transition: opacity 160ms ease;
  white-space: nowrap;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.25);
}
[data-theme="dark"] .dock-tip { background: #f8fafc; color: #0f172a; }
.dock-btn {
  position: relative;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  border: 1px solid rgba(15, 23, 42, 0.08);
  background: linear-gradient(155deg, #ffffff, #f1f5f9);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  transform-origin: center bottom;
  box-shadow: 0 2px 6px rgba(15, 23, 42, 0.07);
  will-change: transform;
}
[data-theme="dark"] .dock-btn {
  background: linear-gradient(155deg, rgba(255,255,255,0.14), rgba(255,255,255,0.04));
  border-color: rgba(255,255,255,0.14);
}
.dock-btn.is-active::after {
  content: "";
  position: absolute;
  bottom: -4.5px;
  left: 50%;
  width: 3.5px;
  height: 3.5px;
  border-radius: 50%;
  background: var(--accent);
  transform: translateX(-50%);
}
.dock-btn svg { width: 17px; height: 17px; }
`,
    js: `
const frame = document.getElementById('osFrame');
const dock = document.getElementById('osDock');
const dockTip = document.getElementById('dockTip');
const dockBtns = Array.from(dock.querySelectorAll('.dock-btn'));
const lensViewport = document.getElementById('lensViewport');
const lensCanvas = document.getElementById('lensCanvas');
const lensCtx = lensCanvas.getContext('2d');
const vCursor = document.getElementById('vCursor');
const valIor = document.getElementById('valIor');
const valPar = document.getElementById('valPar');
const valBlur = document.getElementById('valBlur');
const footIor = document.getElementById('footIor');
const fillIor = document.getElementById('fillIor');
const thumbIor = document.getElementById('thumbIor');
const fillPar = document.getElementById('fillPar');
const thumbPar = document.getElementById('thumbPar');
const fillBlur = document.getElementById('fillBlur');
const thumbBlur = document.getElementById('thumbBlur');
const specCurve = document.getElementById('specCurve');
const specArea = document.getElementById('specArea');
const specDot = document.getElementById('specDot');
const idle = FORMA.createIdleController(frame, 2400);

const DPR = Math.min(window.devicePixelRatio || 1, 2);
function resizeLensCanvas() {
  const r = lensViewport.getBoundingClientRect();
  const w = Math.max(200, Math.round(r.width));
  const h = Math.max(120, Math.round(r.height));
  if (lensCanvas.width !== w * DPR || lensCanvas.height !== h * DPR) {
    lensCanvas.width = w * DPR;
    lensCanvas.height = h * DPR;
  }
}
resizeLensCanvas();

const dockSprings = dockBtns.map(() => new FORMA.Spring(1, { stiffness: 380, damping: 23 }));
const bounceSprings = dockBtns.map(() => new FORMA.Spring(0, { stiffness: 320, damping: 16 }));
const pxSpring = new FORMA.Spring(0, { stiffness: 160, damping: 22 });
const pySpring = new FORMA.Spring(0, { stiffness: 160, damping: 22 });
const iorSpring = new FORMA.Spring(1.48, { stiffness: 140, damping: 20 });

let pointerDockX = null;
let zTop = 14;
let userBlur = null;
let userIor = null;
let pointerFrame = { x: 0, y: 0, active: false, down: false };
let presetIdx = 2;
const presetIors = [1.36, 1.54, 1.48, 1.64, 1.42];

function applyParams() {
  const b = userBlur !== null ? userBlur : (Number(FORMA.params.blur) || 20);
  frame.style.setProperty('--os-blur', b + 'px');
}
applyParams();
FORMA.onUpdate(() => { userBlur = null; applyParams(); });

// Whole-frame pointer tracking drives spatial window parallax + caustic optics + dock proximity
frame.addEventListener('pointermove', (e) => {
  const r = frame.getBoundingClientRect();
  const nx = FORMA.clamp((e.clientX - r.left) / r.width - 0.5, -0.5, 0.5);
  const ny = FORMA.clamp((e.clientY - r.top) / r.height - 0.5, -0.5, 0.5);
  pointerFrame.x = nx;
  pointerFrame.y = ny;
  pointerFrame.active = true;
  pxSpring.set(nx * 1.15);
  pySpring.set(ny * 1.15);
  if (pointerFrame.down) {
    userIor = FORMA.clamp(1.24 + (nx + 0.5) * 0.56, 1.22, 1.80);
  }
  const dr = dock.getBoundingClientRect();
  if (e.clientY >= dr.top - 26 && e.clientX >= dr.left - 24 && e.clientX <= dr.right + 24) {
    pointerDockX = e.clientX - dr.left;
  } else {
    pointerDockX = null;
  }
  idle.markInput();
});
frame.addEventListener('pointerdown', (e) => {
  if (e.target.closest('[data-drag]') || e.target.closest('.sl-track') || e.target.closest('.dock-btn')) return;
  pointerFrame.down = true;
  const r = frame.getBoundingClientRect();
  const nx = FORMA.clamp((e.clientX - r.left) / r.width - 0.5, -0.5, 0.5);
  userIor = FORMA.clamp(1.24 + (nx + 0.5) * 0.56, 1.22, 1.80);
  // Shift inspector slightly when dragging canvas for crisp spatial response
  const specEntry = winStates.get('winSpec');
  if (specEntry) {
    specEntry.state.x.set(FORMA.clamp(nx * 44, -60, 60));
    specEntry.state.y.set(FORMA.clamp(pointerFrame.y * 28, -22, 34));
  }
  idle.markInput();
});
window.addEventListener('pointerup', () => { pointerFrame.down = false; });
frame.addEventListener('pointerleave', () => {
  pointerFrame.active = false;
  pointerFrame.down = false;
  pointerDockX = null;
});

dockBtns.forEach((btn, idx) => {
  btn.addEventListener('click', () => {
    presetIdx = idx;
    userIor = presetIors[idx];
    dockBtns.forEach((b, i) => b.classList.toggle('is-active', i === idx));
    bounceSprings[idx].impulse(-115);
    idle.markInput();
  });
});

frame.querySelectorAll('.sl-track').forEach((track) => {
  const setFromEvent = (e) => {
    const r = track.getBoundingClientRect();
    const t = FORMA.clamp((e.clientX - r.left) / r.width, 0.05, 0.98);
    if (track.dataset.slider === 'ior') userIor = 1.2 + t * 0.6;
    if (track.dataset.slider === 'par') {
      pointerFrame.x = t - 0.5;
      pxSpring.set((t - 0.5) * 1.2);
    }
    if (track.dataset.slider === 'blur') {
      userBlur = Math.round(6 + t * 26);
      applyParams();
    }
    idle.markInput();
  };
  let down = false;
  track.addEventListener('pointerdown', (e) => { e.stopPropagation(); down = true; track.setPointerCapture(e.pointerId); setFromEvent(e); });
  track.addEventListener('pointermove', (e) => { if (down) setFromEvent(e); });
  track.addEventListener('pointerup', () => { down = false; });
});

const winStates = new Map();
frame.querySelectorAll('.os-window').forEach((win) => {
  const state = {
    x: new FORMA.Spring(0, { stiffness: 220, damping: 23 }),
    y: new FORMA.Spring(0, { stiffness: 220, damping: 23 }),
    dragging: false, startX: 0, startY: 0, origX: 0, origY: 0,
  };
  winStates.set(win.id, { win, state });
  const bar = win.querySelector('[data-drag]');
  win.addEventListener('pointerdown', () => {
    if (win.id === 'winSpec') { zTop += 1; win.style.zIndex = String(Math.max(20, zTop)); }
  });
  bar.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    state.dragging = true;
    state.startX = e.clientX; state.startY = e.clientY;
    state.origX = state.x.target; state.origY = state.y.target;
    bar.setPointerCapture(e.pointerId);
    idle.markInput();
  });
  bar.addEventListener('pointermove', (e) => {
    if (!state.dragging) return;
    state.x.set(FORMA.clamp(state.origX + (e.clientX - state.startX), -110, 110));
    state.y.set(FORMA.clamp(state.origY + (e.clientY - state.startY), -24, 62));
    idle.markInput();
  });
  bar.addEventListener('pointerup', () => { state.dragging = false; });
});

function drawCausticLens(elapsed, px, py, ior) {
  resizeLensCanvas();
  const ctx = lensCtx;
  const w = lensCanvas.width / DPR;
  const h = lensCanvas.height / DPR;
  ctx.save();
  ctx.scale(DPR, DPR);

  // Deep obsidian-sapphire optical chamber
  const bg = ctx.createRadialGradient(w * 0.5 + px * 16, h * 0.5 + py * 12, 4, w * 0.5, h * 0.5, w * 0.65);
  bg.addColorStop(0, '#0f2447');
  bg.addColorStop(0.58, '#060c19');
  bg.addColorStop(1, '#03060c');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle optical crosshair & micro reticle ticks
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.11)';
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(w * 0.5, 0); ctx.lineTo(w * 0.5, h);
  ctx.moveTo(0, h * 0.5); ctx.lineTo(w, h * 0.5);
  ctx.stroke();

  const cx = w * 0.5 + px * 22;
  const cy = h * 0.5 + py * 16;
  const baseR = 39 * (0.92 + (ior - 1.3) * 0.25);

  // Outer caustic halo bloom
  const halo = ctx.createRadialGradient(cx, cy, baseR * 0.65, cx, cy, baseR * 2.1);
  halo.addColorStop(0, 'rgba(56, 189, 248, 0.34)');
  halo.addColorStop(0.45, 'rgba(37, 99, 235, 0.14)');
  halo.addColorStop(1, 'rgba(14, 165, 233, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(cx, cy, baseR * 2.1, 0, Math.PI * 2);
  ctx.fill();

  // Precision concentric Fresnel optical rings
  [1.56, 1.24].forEach((m, idx) => {
    ctx.strokeStyle = idx === 0 ? 'rgba(56, 189, 248, 0.20)' : 'rgba(125, 211, 252, 0.34)';
    ctx.lineWidth = idx === 0 ? 0.9 : 1.1;
    ctx.beginPath();
    ctx.arc(cx - px * idx * 4, cy - py * idx * 3, baseR * m, 0, Math.PI * 2);
    ctx.stroke();
  });

  // Main refractive sapphire sphere
  const sx = cx - baseR * 0.24 - px * 16;
  const sy = cy - baseR * 0.26 - py * 14;
  const sph = ctx.createRadialGradient(sx, sy, 2, cx, cy, baseR);
  sph.addColorStop(0, 'rgba(240, 249, 255, 0.98)');
  sph.addColorStop(0.26, 'rgba(125, 211, 252, 0.92)');
  sph.addColorStop(0.58, 'rgba(37, 99, 235, 0.72)');
  sph.addColorStop(0.86, 'rgba(15, 23, 42, 0.45)');
  sph.addColorStop(1, 'rgba(56, 189, 248, 0.32)');
  ctx.fillStyle = sph;
  ctx.beginPath();
  ctx.arc(cx, cy, baseR, 0, Math.PI * 2);
  ctx.fill();

  // Chromatic caustic rim arcs
  const arcAng = elapsed * 0.45 + px * 1.4;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(arcAng);
  ctx.strokeStyle = 'rgba(224, 242, 254, 0.88)';
  ctx.lineWidth = 2.0;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(0, 0, baseR * 1.24, -0.75, 0.78);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(0, 0, baseR * 1.02, 2.1, 3.4);
  ctx.stroke();
  ctx.restore();

  // Crisp inner specular catchlight
  const spec = ctx.createRadialGradient(sx, sy, 0.5, sx, sy, baseR * 0.44);
  spec.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
  spec.addColorStop(0.45, 'rgba(224, 242, 254, 0.45)');
  spec.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = spec;
  ctx.beginPath();
  ctx.arc(sx, sy, baseR * 0.44, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

FORMA.createLoop(({ dt, elapsed }) => {
  const cycle = elapsed % 5.8;
  let curX = 172;
  let curY = 148;
  let idleDockX = null;

  const dockRect = dock.getBoundingClientRect();
  const frameRect = frame.getBoundingClientRect();
  const dockLeft = dockRect.left - frameRect.left;
  const dockTop = dockRect.top - frameRect.top;

  if (idle.idle && !pointerFrame.active) {
    if (cycle < 1.1) {
      const lx = Math.sin(cycle * 2.1) * 0.28;
      const ly = Math.cos(cycle * 1.7) * 0.20;
      pxSpring.set(lx);
      pySpring.set(ly);
      curX = 172 + lx * 110;
      curY = 144 + ly * 70;
    } else if (cycle < 1.55) {
      const u = (cycle - 1.1) / 0.45;
      const e = u * u * (3 - 2 * u);
      const sx = 172 + Math.sin(1.1 * 2.1) * 0.28 * 110;
      const sy = 144 + Math.cos(1.1 * 1.7) * 0.20 * 70;
      const tx = dockLeft + dockRect.width * 0.22;
      const ty = dockTop + 17;
      curX = sx + (tx - sx) * e;
      curY = sy + (ty - sy) * e;
      pxSpring.set(Math.sin(1.1 * 2.1) * 0.28 * (1 - e));
      pySpring.set(Math.cos(1.1 * 1.7) * 0.20 * (1 - e));
      if (u > 0.6) idleDockX = curX - dockLeft;
    } else if (cycle < 2.95) {
      const u = (cycle - 1.55) / 1.4;
      const e = u * u * (3 - 2 * u);
      const localX = dockRect.width * (0.22 + e * 0.62);
      curX = dockLeft + localX;
      curY = dockTop + 17;
      idleDockX = localX;
    } else if (cycle < 3.45) {
      const u = (cycle - 2.95) / 0.5;
      const e = u * u * (3 - 2 * u);
      const sx = dockLeft + dockRect.width * 0.84;
      const sy = dockTop + 17;
      curX = sx + (342 - sx) * e;
      curY = sy + (178 - sy) * e;
      if (u < 0.2) idleDockX = sx - dockLeft;
    } else {
      const u = (cycle - 3.45) / 2.35;
      const lx = Math.sin(u * Math.PI * 2) * 0.30;
      const ly = Math.cos(u * Math.PI * 2) * 0.20;
      pxSpring.set(lx);
      pySpring.set(ly);
      curX = 252 + Math.cos(u * Math.PI * 2) * 96;
      curY = 166 + Math.sin(u * Math.PI * 2) * 30;
    }
  } else {
    curX = 248 + pointerFrame.x * 380;
    curY = 156 + pointerFrame.y * 240;
  }

  const px = pxSpring.step(dt);
  const py = pySpring.step(dt);
  const targetIor = userIor !== null ? userIor : (1.46 + Math.sin(elapsed * 1.05) * 0.12);
  iorSpring.set(targetIor);
  const ior = iorSpring.step(dt);
  const blurVal = userBlur !== null ? userBlur : (Number(FORMA.params.blur) || 20);
  const parDeg = px * 24;

  drawCausticLens(elapsed, px, py, ior);

  vCursor.style.opacity = pointerFrame.active ? '0' : '0.94';
  vCursor.style.transform = 'translate3d(' + curX.toFixed(1) + 'px,' + curY.toFixed(1) + 'px,0)';

  const iorPct = FORMA.clamp((ior - 1.2) / 0.6, 0.08, 0.95) * 100;
  const parPct = FORMA.clamp((parDeg + 12) / 24, 0.08, 0.95) * 100;
  const blurPct = FORMA.clamp((blurVal - 6) / 26, 0.08, 0.95) * 100;

  valIor.textContent = ior.toFixed(2);
  footIor.textContent = 'IOR ' + ior.toFixed(2);
  valPar.textContent = (parDeg >= 0 ? '+' : '') + parDeg.toFixed(1) + '°';
  valBlur.textContent = blurVal + 'px';

  fillIor.style.width = iorPct.toFixed(1) + '%';
  thumbIor.style.left = iorPct.toFixed(1) + '%';
  fillPar.style.width = parPct.toFixed(1) + '%';
  thumbPar.style.left = parPct.toFixed(1) + '%';
  fillBlur.style.width = blurPct.toFixed(1) + '%';
  thumbBlur.style.left = blurPct.toFixed(1) + '%';

  // Live cubic bezier curve coupled to IOR & Parallax
  const c1y = FORMA.clamp(16 + Math.sin(elapsed * 1.15) * 10 - (ior - 1.48) * 32, 6, 46);
  const c2y = FORMA.clamp(36 + Math.cos(elapsed * 1.15) * 10 + px * 22, 8, 48);
  const dStr = 'M 8 44 C 52 ' + c1y.toFixed(1) + ', 102 ' + c2y.toFixed(1) + ', 148 12';
  specCurve.setAttribute('d', dStr);
  specArea.setAttribute('d', dStr + ' L 148 54 L 8 54 Z');
  const t = FORMA.clamp(0.5 + px * 0.65 + 0.22 * Math.sin(elapsed * 1.3), 0.14, 0.86);
  const inv = 1 - t;
  const dx = inv*inv*inv*8 + 3*inv*inv*t*52 + 3*inv*t*t*102 + t*t*t*148;
  const dy = inv*inv*inv*44 + 3*inv*inv*t*c1y + 3*inv*t*t*c2y + t*t*t*12;
  specDot.setAttribute('cx', dx.toFixed(1));
  specDot.setAttribute('cy', dy.toFixed(1));

  // Dock magnetic magnification + floating tooltip
  const maxScale = Number(FORMA.params.dockScale) || 1.44;
  const virtualX = pointerDockX !== null ? pointerDockX : idleDockX;
  let bestIdx = -1;
  let bestScale = 1.08;

  dockBtns.forEach((btn, i) => {
    const btnCenter = (i + 0.5) * (dockRect.width / dockBtns.length);
    let targetScale = 1;
    if (virtualX !== null) {
      const dist = Math.abs(virtualX - btnCenter);
      const inf = Math.max(0, 1 - dist / 62);
      targetScale = 1 + (maxScale - 1) * (inf * inf);
    }
    dockSprings[i].set(targetScale);
    const sc = dockSprings[i].step(dt);
    const bounce = bounceSprings[i].step(dt);
    const lift = -(sc - 1) * 16 + bounce;
    btn.style.transform = 'translate3d(0,' + lift.toFixed(2) + 'px,0) scale(' + sc.toFixed(3) + ')';
    if (sc > bestScale) { bestScale = sc; bestIdx = i; }
  });

  if (bestIdx >= 0 && virtualX !== null) {
    const btnCenter = (bestIdx + 0.5) * (dockRect.width / dockBtns.length);
    dockTip.textContent = dockBtns[bestIdx].dataset.label;
    dockTip.style.left = btnCenter.toFixed(1) + 'px';
    dockTip.style.opacity = '1';
  } else {
    dockTip.style.opacity = '0';
  }

  // Depth-coupled window motion (idle float + hover spatial parallax)
  winStates.forEach(({ win, state }, id) => {
    if (!state.dragging) {
      if (idle.idle && !pointerFrame.active) {
        const ph = id === 'winSpec' ? 0.9 : 0;
        state.x.set(Math.sin(elapsed * 0.72 + ph) * 4.5);
        state.y.set(Math.cos(elapsed * 0.85 + ph) * 3.0);
      } else if (!pointerFrame.down) {
        const depth = id === 'winSpec' ? 18 : -8;
        state.x.set(pointerFrame.x * depth);
        state.y.set(pointerFrame.y * depth * 0.65);
      }
    }
    win.style.transform = 'translate3d(' + state.x.step(dt).toFixed(2) + 'px,' + state.y.step(dt).toFixed(2) + 'px,0)';
  });
});
`,
  },
  {
    slug: 'motion-ai-node-flow',
    section: 'motion',
    group: 'flagship',
    titleZh: 'AI 工作流节点激光连线画布',
    titleEn: 'AI Workflow Node Laser Canvas',
    summaryZh: 'OLED 暗黑三节点 WebGL/AI 推理管线，高能等离子激光脉冲沿 S 形贝塞尔连线实时流动并触发节点响应。',
    summaryEn: 'OLED dark 3-node WebGL & AI compute pipeline with plasma laser pulses streaming along draggable S-curve wires.',
    tags: ['旗舰压轴', 'AI 交互', '暗黑质感'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '激光色调', labelEn: 'Laser Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'pulseSpeed', labelZh: '脉冲流速', labelEn: 'Pulse Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1, unit: 'x' },
      { key: 'glow', labelZh: '辉光强度', labelEn: 'Glow', type: 'range', defaultValue: 1.1, min: 0.4, max: 1.8, step: 0.1 },
    ],
    designNotes: {
      intentZh: '以极简高对比 OLED 黑曜石节点呈现 Prompt 输入、WebGL2 实时着色计算与 Retina MP4 输出的完整管线。',
      intentEn: 'Visualizes Prompt input, WebGL2 real-time compute waveform, and Retina MP4 output across obsidian nodes.',
      useCasesZh: ['AI Agent 编排器', '实时渲染管线监控', '低代码自动化画布'],
      useCasesEn: ['AI Agent orchestrators', 'Render pipeline monitors', 'Automation canvases'],
      engineeringZh: ['高 DPI Canvas 实时绘制等离子光束、拖尾光粒与双通道示波器，节点拖拽实时重算三次贝塞尔 S 曲线。'],
      engineeringEn: ['High-DPI Canvas streams plasma laser trails, spark particles, and ambient blooms along draggable cubic S-wires.'],
    },
    html: `
<div class="flow-board" id="flowBoard">
  <canvas class="flow-canvas" id="flowCanvas"></canvas>

  <!-- Node 01: Prompt -->
  <div class="ai-node node-sm" id="n0">
    <div class="n-head">
      <div>
        <span class="n-tag mono">01 · INPUT</span>
        <strong>Prompt</strong>
      </div>
      <i class="n-dot"></i>
    </div>
    <div class="n-pills mono">
      <div class="n-pill is-hi">sapphire_lens</div>
      <div class="n-pill">ior: 1.48</div>
      <div class="n-pill">60fps</div>
    </div>
    <i class="port port-r" id="p0r"></i>
  </div>

  <!-- Node 02: WebGL2 Engine -->
  <div class="ai-node node-mid" id="n1">
    <i class="port port-l" id="p1l"></i>
    <div class="n-head">
      <div>
        <span class="n-tag mono">02 · COMPUTE</span>
        <strong>WebGL2 Engine</strong>
      </div>
      <span class="n-grid-ic"><i></i><i></i><i></i><i></i><i></i><i></i></span>
    </div>
    <div class="n-scope">
      <svg viewBox="0 0 144 36" width="144" height="36">
        <defs>
          <linearGradient id="scopeAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.32"/>
            <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <path id="scopeFill" fill="url(#scopeAreaGrad)" d=""/>
        <path id="scopeEcho" class="scope-echo" d=""/>
        <path id="scopeWave" class="scope-line" d=""/>
      </svg>
    </div>
    <div class="n-stat mono">
      <span>SHADER PASS</span>
      <strong id="passMs">0.42ms · 60FPS</strong>
    </div>
    <div class="n-prog"><div class="n-prog-fill" id="passFill"></div></div>
    <i class="port port-r" id="p1r"></i>
  </div>

  <!-- Node 03: Retina MP4 -->
  <div class="ai-node node-sm" id="n2">
    <i class="port port-l" id="p2l"></i>
    <div class="n-head">
      <div>
        <span class="n-tag mono">03 · RENDER</span>
        <strong>Retina MP4</strong>
      </div>
      <i class="n-dot"></i>
    </div>
    <div class="n-preview mono" id="nPreview">
      <span class="play-tri">▶</span>
      <span>1280×800</span>
    </div>
    <div class="n-meta mono">
      <span class="meta-dim">H.264 · 60 FPS</span>
      <span class="meta-ok"><i class="ok-dot"></i>STREAM READY</span>
    </div>
  </div>
</div>`,
    css: `
.flow-board {
  position: relative;
  width: 500px;
  height: 300px;
  border-radius: 18px;
  overflow: hidden;
  background-color: transparent;
  border: 1px solid transparent;
}
[data-theme="light"] .flow-board {
  background-color: #f4f7fb;
  border-color: rgba(15, 23, 42, 0.1);
  box-shadow: 0 18px 42px rgba(15, 23, 42, 0.1);
}
.flow-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 3;
}
.ai-node {
  position: absolute;
  z-index: 6;
  padding: 9px 10.5px;
  border-radius: 12px;
  background: linear-gradient(180deg, rgba(16, 22, 34, 0.94), rgba(8, 12, 20, 0.97));
  border: 1px solid rgba(148, 163, 184, 0.16);
  box-shadow: 0 14px 34px rgba(0, 0, 0, 0.58), inset 0 1px 0 rgba(255, 255, 255, 0.11);
  color: #f8fafc;
  display: flex;
  flex-direction: column;
  gap: 5.5px;
  cursor: grab;
  transition: border-color 180ms ease, box-shadow 180ms ease;
}
[data-theme="light"] .ai-node {
  background: linear-gradient(180deg, rgba(255,255,255,0.96), rgba(244,248,255,0.94));
  border-color: rgba(15, 23, 42, 0.12);
  box-shadow: 0 12px 28px rgba(15, 23, 42, 0.1), inset 0 1px 0 #fff;
  color: #0f172a;
}
.ai-node:active { cursor: grabbing; }
.ai-node.is-lit {
  border-color: rgba(56, 189, 248, 0.72);
  box-shadow: 0 0 0 1px rgba(56, 189, 248, 0.30), 0 0 28px rgba(14, 165, 233, 0.30), 0 14px 34px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(224,242,254,0.28);
}
.node-sm { width: 124px; }
.node-mid { width: 162px; padding: 10px 12px; gap: 6.5px; }
.n-head { display: flex; justify-content: space-between; align-items: flex-start; }
.n-tag { display: block; font-size: 7.2px; letter-spacing: 0.09em; color: var(--accent); margin-bottom: 1.5px; }
.n-head strong { font-size: 11px; font-weight: 600; letter-spacing: -0.01em; }
.n-dot { width: 5px; height: 5px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 8px var(--accent); margin-top: 2px; }
.n-grid-ic { display: grid; grid-template-columns: repeat(3, 3px); gap: 2px; opacity: 0.42; margin-top: 2px; }
.n-grid-ic i { width: 3px; height: 3px; border-radius: 1px; background: currentColor; display: block; }

.n-pills { display: flex; flex-direction: column; gap: 4px; }
.n-pill {
  font-size: 7.8px;
  padding: 3.5px 7px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.06);
  color: rgba(203, 213, 225, 0.78);
}
[data-theme="light"] .n-pill { background: rgba(15, 23, 42, 0.04); border-color: rgba(15,23,42,0.06); color: #475569; }
.n-pill.is-hi {
  border-color: rgba(56, 189, 248, 0.46);
  background: rgba(14, 165, 233, 0.13);
  color: #e0f2fe;
}
[data-theme="light"] .n-pill.is-hi { color: #0369a1; }

.n-scope {
  height: 36px;
  border-radius: 7px;
  background: rgba(4, 7, 14, 0.92);
  border: 1px solid rgba(56, 189, 248, 0.18);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
[data-theme="light"] .n-scope { background: #09111f; }
.n-scope svg { width: 100%; height: 100%; }
.scope-echo {
  fill: none;
  stroke: rgba(56, 189, 248, 0.34);
  stroke-width: 1.25;
  stroke-linecap: round;
}
.scope-line {
  fill: none;
  stroke: #e0f2fe;
  stroke-width: 1.65;
  stroke-linecap: round;
  filter: drop-shadow(0 0 5px rgba(56, 189, 248, 0.85));
}
.n-stat {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 7px;
  color: rgba(148, 163, 184, 0.8);
}
.n-stat strong { color: #e2e8f0; font-weight: 600; }
[data-theme="light"] .n-stat strong { color: #0f172a; }
.n-prog { height: 2.5px; border-radius: 99px; background: rgba(255, 255, 255, 0.08); overflow: hidden; }
[data-theme="light"] .n-prog { background: rgba(15, 23, 42, 0.09); }
.n-prog-fill {
  height: 100%;
  width: 68%;
  border-radius: 99px;
  background: linear-gradient(90deg, #2563eb, var(--accent));
  box-shadow: 0 0 8px var(--accent);
}

.n-preview {
  height: 25px;
  border-radius: 6px;
  background: rgba(14, 165, 233, 0.09);
  border: 1px solid rgba(56, 189, 248, 0.26);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 8.2px;
  color: #e0f2fe;
  transition: background 180ms ease, border-color 180ms ease, box-shadow 180ms ease;
}
.ai-node.is-lit .n-preview {
  background: rgba(14, 165, 233, 0.22);
  border-color: rgba(125, 211, 252, 0.6);
  box-shadow: 0 0 12px rgba(56, 189, 248, 0.28);
}
[data-theme="light"] .n-preview { color: #0369a1; }
.play-tri { font-size: 8px; color: #ffffff; }
[data-theme="light"] .play-tri { color: var(--accent); }
.n-meta { display: flex; flex-direction: column; gap: 2.5px; font-size: 7px; }
.meta-dim { color: rgba(148, 163, 184, 0.72); }
.meta-ok { display: inline-flex; align-items: center; gap: 4px; color: var(--accent); font-weight: 600; }
.ok-dot { width: 4px; height: 4px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 6px var(--accent); }

.port {
  position: absolute;
  top: 52%;
  width: 6.5px;
  height: 6.5px;
  border-radius: 50%;
  background: #070c14;
  border: 1.5px solid rgba(56, 189, 248, 0.8);
  box-shadow: 0 0 8px rgba(56, 189, 248, 0.58);
  transform: translateY(-50%);
}
[data-theme="light"] .port { background: #ffffff; }
.port-l { left: -3.5px; }
.port-r { right: -3.5px; }
`,
    js: `
const board = document.getElementById('flowBoard');
const canvas = document.getElementById('flowCanvas');
const ctx = canvas.getContext('2d');
const scopeEcho = document.getElementById('scopeEcho');
const scopeWave = document.getElementById('scopeWave');
const scopeFill = document.getElementById('scopeFill');
const passMs = document.getElementById('passMs');
const passFill = document.getElementById('passFill');
const idle = FORMA.createIdleController(board, 2400);

const W = 500, H = 300;
const DPR = Math.min(window.devicePixelRatio || 1, 2);
canvas.width = W * DPR;
canvas.height = H * DPR;

const nodes = [
  { el: document.getElementById('n0'), x: 14, y: 78, w: 124, h: 102, minX: 6, maxX: 46, sx: new FORMA.Spring(14, { stiffness: 220, damping: 22 }), sy: new FORMA.Spring(78, { stiffness: 220, damping: 22 }) },
  { el: document.getElementById('n1'), x: 169, y: 106, w: 162, h: 118, minX: 144, maxX: 194, sx: new FORMA.Spring(169, { stiffness: 220, damping: 22 }), sy: new FORMA.Spring(106, { stiffness: 220, damping: 22 }) },
  { el: document.getElementById('n2'), x: 362, y: 78, w: 124, h: 102, minX: 330, maxX: 370, sx: new FORMA.Spring(362, { stiffness: 220, damping: 22 }), sy: new FORMA.Spring(78, { stiffness: 220, damping: 22 }) },
];
const edges = [[0, 1], [1, 2]];

let burst = 0;
let ptr = { x: W * 0.5, y: H * 0.5, active: false };
let hoverNodeIdx = -1;

board.addEventListener('pointermove', (e) => {
  const r = board.getBoundingClientRect();
  ptr.x = ((e.clientX - r.left) / r.width) * W;
  ptr.y = ((e.clientY - r.top) / r.height) * H;
  ptr.active = true;
  idle.markInput();
});
board.addEventListener('pointerleave', () => { ptr.active = false; hoverNodeIdx = -1; });
board.addEventListener('pointerdown', (e) => {
  if (!e.target.closest('.ai-node')) {
    burst = 1.6;
    idle.markInput();
  }
});

nodes.forEach((n, idx) => {
  let drag = false, sx = 0, sy = 0, ox = 0, oy = 0;
  n.el.addEventListener('pointerenter', () => { hoverNodeIdx = idx; burst = Math.max(burst, 0.7); idle.markInput(); });
  n.el.addEventListener('pointerleave', () => { if (hoverNodeIdx === idx) hoverNodeIdx = -1; });
  n.el.addEventListener('pointerdown', (e) => {
    drag = true; sx = e.clientX; sy = e.clientY; ox = n.sx.target; oy = n.sy.target;
    burst = 1.8;
    n.el.setPointerCapture(e.pointerId);
    idle.markInput();
  });
  n.el.addEventListener('pointermove', (e) => {
    if (!drag) return;
    n.sx.set(FORMA.clamp(ox + (e.clientX - sx), n.minX, n.maxX));
    n.sy.set(FORMA.clamp(oy + (e.clientY - sy), 18, H - n.h - 18));
    idle.markInput();
  });
  n.el.addEventListener('pointerup', () => { drag = false; });
});

function cubicPt(p0x, p0y, c1x, c1y, c2x, c2y, p3x, p3y, t) {
  const mt = 1 - t;
  const mt2 = mt * mt, t2 = t * t;
  return {
    x: mt2 * mt * p0x + 3 * mt2 * t * c1x + 3 * mt * t2 * c2x + t2 * t * p3x,
    y: mt2 * mt * p0y + 3 * mt2 * t * c1y + 3 * mt * t2 * c2y + t2 * t * p3y,
  };
}

FORMA.createLoop(({ dt, elapsed }) => {
  burst = Math.max(0, burst - dt * 1.25);
  const spd = (Number(FORMA.params.pulseSpeed) || 1) + burst;
  const glow = Number(FORMA.params.glow) || 1.1;
  const acc = FORMA.params.accent || '#38bdf8';
  const isLight = FORMA.theme === 'light';

  nodes.forEach((n, idx) => {
    const floatY = idle.idle ? Math.sin(elapsed * 1.1 + idx * 1.4) * 2.5 : 0;
    n.x = n.sx.step(dt);
    n.y = n.sy.step(dt) + floatY;
    n.el.style.transform = 'translate3d(' + n.x.toFixed(1) + 'px,' + n.y.toFixed(1) + 'px,0)';
  });

  // Dual-trace glowing oscilloscope waveform
  let wd = '', ed = '';
  for (let x = 4; x <= 140; x += 4) {
    const t = (x - 4) / 136;
    const env = 0.52 + 0.48 * Math.sin(t * Math.PI);
    const y1 = 18 + Math.sin(t * Math.PI * 4.4 - elapsed * 5.2 * spd) * 8.2 * env;
    const y2 = 18 + Math.sin(t * Math.PI * 4.4 - elapsed * 3.4 * spd + 1.15) * 5.8 * env;
    wd += (x === 4 ? 'M' : 'L') + x + ' ' + y1.toFixed(1) + ' ';
    ed += (x === 4 ? 'M' : 'L') + x + ' ' + y2.toFixed(1) + ' ';
  }
  scopeWave.setAttribute('d', wd);
  scopeEcho.setAttribute('d', ed);
  scopeFill.setAttribute('d', wd + 'L 140 36 L 4 36 Z');

  const ms = (0.38 + Math.sin(elapsed * 2.4) * 0.05).toFixed(2);
  passMs.textContent = ms + 'ms · 60FPS';

  const u = (elapsed * 0.62 * spd) % 1;
  const u2 = (u + 0.5) % 1;
  passFill.style.width = (20 + FORMA.clamp((u - 0.18) / 0.62, 0, 1) * 74).toFixed(1) + '%';

  const lit = [
    u < 0.22 || hoverNodeIdx === 0,
    (u >= 0.26 && u <= 0.74) || hoverNodeIdx === 1,
    u >= 0.76 || hoverNodeIdx === 2,
  ];
  nodes.forEach((n, idx) => n.el.classList.toggle('is-lit', lit[idx]));

  // Draw crisp dot-matrix background + ambient blooms + glowing plasma laser S-curves
  ctx.save();
  ctx.scale(DPR, DPR);
  ctx.clearRect(0, 0, W, H);

  // Dot matrix with subtle hover illumination
  const dotBase = isLight ? 'rgba(15, 23, 42, 0.11)' : 'rgba(148, 163, 184, 0.12)';
  for (let gx = 10; gx < W; gx += 16) {
    for (let gy = 10; gy < H; gy += 16) {
      let r = 0.85;
      ctx.fillStyle = dotBase;
      if (ptr.active) {
        const d = Math.hypot(gx - ptr.x, gy - ptr.y);
        if (d < 95) {
          const inf = 1 - d / 95;
          r = 0.85 + inf * 0.9;
          ctx.fillStyle = 'rgba(56, 189, 248,' + (0.14 + inf * 0.45).toFixed(2) + ')';
        }
      }
      ctx.beginPath();
      ctx.arc(gx, gy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Ambient bloom behind active node
  const activeCenter = lit[1] ? { x: nodes[1].x + nodes[1].w * 0.5, y: nodes[1].y + nodes[1].h * 0.5 }
    : lit[2] ? { x: nodes[2].x + nodes[2].w * 0.5, y: nodes[2].y + nodes[2].h * 0.5 }
    : { x: nodes[0].x + nodes[0].w * 0.5, y: nodes[0].y + nodes[0].h * 0.5 };
  const amb = ctx.createRadialGradient(activeCenter.x, activeCenter.y, 10, activeCenter.x, activeCenter.y, 165);
  amb.addColorStop(0, 'rgba(56, 189, 248,' + (0.20 * glow).toFixed(2) + ')');
  amb.addColorStop(0.5, 'rgba(37, 99, 235,' + (0.08 * glow).toFixed(2) + ')');
  amb.addColorStop(1, 'rgba(14, 165, 233, 0)');
  ctx.fillStyle = amb;
  ctx.fillRect(0, 0, W, H);

  // Draw S-curve wires + multi-packet plasma laser beams
  const segRanges = [[0.02, 0.48], [0.46, 0.94]];
  edges.forEach(([aIdx, bIdx], i) => {
    const a = nodes[aIdx], b = nodes[bIdx];
    const x1 = a.x + a.w;
    const y1 = a.y + a.h * 0.52;
    const x2 = b.x;
    const y2 = b.y + b.h * 0.52;
    const dx = Math.max(26, Math.abs(x2 - x1) * 0.62);
    const pullY = ptr.active ? FORMA.clamp((ptr.y - (y1 + y2) * 0.5) * 0.08, -10, 10) : 0;
    const c1x = x1 + dx, c1y = y1 + pullY;
    const c2x = x2 - dx, c2y = y2 + pullY;

    // Base translucent wire
    ctx.strokeStyle = isLight ? 'rgba(14, 165, 233, 0.34)' : 'rgba(56, 189, 248, 0.28)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.bezierCurveTo(c1x, c1y, c2x, c2y, x2, y2);
    ctx.stroke();

    // Render primary + echo plasma streams along curve
    [u, u2].forEach((phase, pIdx) => {
      const [s0, s1] = segRanges[i];
      if (phase < s0 || phase > s1) return;
      const p = (phase - s0) / (s1 - s0);
      const env = Math.sin(p * Math.PI);
      const alphaScale = (pIdx === 0 ? 1 : 0.42) * glow;
      const trailLen = 0.28;
      const steps = 16;

      ctx.save();
      ctx.lineCap = 'round';
      for (let s = 0; s < steps; s++) {
        const t0 = FORMA.clamp(p - trailLen * (1 - s / steps), 0, 1);
        const t1 = FORMA.clamp(p - trailLen * (1 - (s + 1) / steps), 0, 1);
        const pt0 = cubicPt(x1, y1, c1x, c1y, c2x, c2y, x2, y2, t0);
        const pt1 = cubicPt(x1, y1, c1x, c1y, c2x, c2y, x2, y2, t1);
        const frac = (s + 1) / steps;
        ctx.strokeStyle = 'rgba(56, 189, 248,' + FORMA.clamp(frac * frac * env * 0.9 * alphaScale, 0, 1).toFixed(2) + ')';
        ctx.lineWidth = 1.5 + frac * 2.2;
        ctx.beginPath();
        ctx.moveTo(pt0.x, pt0.y);
        ctx.lineTo(pt1.x, pt1.y);
        ctx.stroke();
      }

      // Luminous plasma head
      const head = cubicPt(x1, y1, c1x, c1y, c2x, c2y, x2, y2, p);
      const hGlow = ctx.createRadialGradient(head.x, head.y, 0.5, head.x, head.y, 13 * glow);
      hGlow.addColorStop(0, 'rgba(255, 255, 255,' + FORMA.clamp(env * alphaScale, 0, 1).toFixed(2) + ')');
      hGlow.addColorStop(0.32, 'rgba(56, 189, 248,' + FORMA.clamp(env * 0.78 * alphaScale, 0, 1).toFixed(2) + ')');
      hGlow.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = hGlow;
      ctx.beginPath();
      ctx.arc(head.x, head.y, 13 * glow, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(head.x, head.y, pIdx === 0 ? 2.4 : 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  });

  ctx.restore();
});
`,
  },
  {
    slug: 'motion-optical-curtain',
    section: 'motion',
    group: 'flagship',
    titleZh: '前后对比光学卷帘检视器',
    titleEn: 'Optical Curtain Before/After Viewer',
    summaryZh: '浅色精密工业光学卷帘，拖动冰蓝发光玻璃分割线，实时对照 CAD 工程图纸与高精渲染光学模组。',
    summaryEn: 'Precision optical glass curtain smoothly comparing technical CAD blueprint drafting against a sculpted studio module.',
    tags: ['旗舰压轴', '光学材质', '设计工具'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '光学高亮色', labelEn: 'Optical Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'damping', labelZh: '卷帘阻尼', labelEn: 'Curtain Damping', type: 'range', defaultValue: 26, min: 14, max: 40, step: 1 },
      { key: 'autoSweep', labelZh: '自动巡检', labelEn: 'Auto Sweep', type: 'toggle', defaultValue: true },
    ],
    designNotes: {
      intentZh: '在纯净浅色工作室画布上，以发光光学分割线零延迟对照精密工程尺寸线框与成品实体材质。',
      intentEn: 'Pairs architectural CAD dimensioning with a sculpted studio hardware module behind a glowing optical divider.',
      useCasesZh: ['工业设计前后对照', '3D 渲染引擎展示', '硬件研发评审'],
      useCasesEn: ['Industrial design reviews', '3D renderer showcases', 'Hardware engineering comparisons'],
      engineeringZh: ['单弹簧同步驱动 CAD 蓝图层的 clip-path 与冰蓝发光胶囊手柄坐标。'],
      engineeringEn: ['A single Spring synchronizes the CAD layer clip-path and luminous frosted pill handle.'],
    },
    html: `
<div class="curtain-box" id="curtainBox">
  <!-- Right / Base Layer: Sculpted Studio Render -->
  <div class="scene scene-render">
    <div class="studio-card" id="studioCard">
      <div class="sc-head mono"><i class="sc-dot"></i>OPTICAL MODULE · 04</div>
      <div class="sc-body">
        <div class="sc-lens-col">
          <div class="sc-lens-outer">
            <div class="sc-lens-inner">
              <canvas class="sc-lens-cv" id="scLensCv"></canvas>
              <div class="sc-lens-readout mono">
                <strong id="scIorVal">1.48</strong>
                <span>SAPPHIRE IOR</span>
              </div>
            </div>
          </div>
        </div>
        <div class="sc-right-col">
          <div class="sc-oled">
            <div class="oled-head mono">
              <span>CAUSTIC RESPONSE</span>
              <strong id="oledPct">96.4%</strong>
            </div>
            <svg viewBox="0 0 176 68" width="176" height="68" class="oled-svg">
              <defs>
                <linearGradient id="oledArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.38"/>
                  <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
                </linearGradient>
              </defs>
              <path d="M4 18H172 M4 36H172 M4 54H172" stroke="rgba(148,163,184,0.12)" stroke-width="0.7" stroke-dasharray="2 3"/>
              <path id="oledFill" fill="url(#oledArea)" d=""/>
              <path id="oledLine" fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round" d=""/>
              <circle id="oledHead" cx="168" cy="34" r="3" fill="#e0f2fe"/>
            </svg>
          </div>
          <div class="sc-btns">
            <div class="sc-btn-dark" id="engageBtn"><i class="sc-dot"></i>Engage Lens</div>
            <div class="sc-btn-lite mono">60FPS</div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Left / Clipped Layer: Precision CAD Wireframe Blueprint (exact 1:1 pixel match) -->
  <div class="scene scene-wire" id="wireLayer">
    <svg viewBox="0 0 500 308" width="500" height="308" class="cad-svg">
      <defs>
        <pattern id="cadFine" width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M12 0H0V12" fill="none" stroke="rgba(59,130,246,0.085)" stroke-width="0.65"/>
        </pattern>
        <pattern id="cadMajor" width="48" height="48" patternUnits="userSpaceOnUse">
          <path d="M48 0H0V48" fill="none" stroke="rgba(59,130,246,0.15)" stroke-width="0.8"/>
        </pattern>
      </defs>
      <rect width="500" height="308" fill="#fcfdff"/>
      <rect width="500" height="308" fill="url(#cadFine)"/>
      <rect width="500" height="308" fill="url(#cadMajor)"/>

      <!-- Dashed engineering datum axes -->
      <path d="M0 164H500 M142 0V308 M62 0V308 M438 0V308" stroke="rgba(59,130,246,0.20)" stroke-width="0.7" stroke-dasharray="3 3"/>

      <!-- Exterior Dimension Callouts -->
      <g stroke="#60a5fa" stroke-width="0.9" fill="#3b82f6" class="mono" font-size="8.5">
        <path d="M62 28H438 M62 24V32 M438 24V32"/>
        <text x="250" y="23" text-anchor="middle" stroke="none">328.0 mm</text>
        <path d="M40 43V265 M36 43H44 M36 265H44"/>
        <text x="33" y="157" text-anchor="end" stroke="none">196.0</text>
      </g>

      <!-- Card Wireframe Double Bezel (x=62, y=43, w=376, h=222, rx=24) -->
      <rect x="62" y="43" width="376" height="222" rx="24" fill="none" stroke="#334155" stroke-width="1.3"/>
      <rect x="68" y="49" width="364" height="210" rx="19" fill="none" stroke="rgba(71,85,105,0.32)" stroke-width="0.8"/>

      <!-- Top Tag Wireframe -->
      <rect x="82" y="57" width="138" height="17" rx="8.5" fill="none" stroke="rgba(71,85,105,0.48)" stroke-width="0.85"/>
      <text x="91" y="68.5" class="mono" font-size="7.5" fill="#334155">CAD // OPTICAL_MOD_04</text>

      <!-- Left Circular Lens Wireframe (center 142, 164, outer r=56) -->
      <g transform="translate(142 164)">
        <circle r="56" fill="none" stroke="#334155" stroke-width="1.25"/>
        <circle r="50" fill="none" stroke="rgba(71,85,105,0.36)" stroke-width="0.75"/>
        <circle r="38" fill="none" stroke="#3b82f6" stroke-width="1.05"/>
        <circle r="21" fill="none" stroke="rgba(100,116,139,0.52)" stroke-width="0.85"/>
        <g stroke="#475569" stroke-width="0.95">
          <line y1="-56" y2="-49"/><line y1="49" y2="56"/>
          <line x1="-56" x2="-49"/><line x1="49" x2="56"/>
          <line x1="-39.6" y1="-39.6" x2="-34.6" y2="-34.6"/>
          <line x1="39.6" y1="-39.6" x2="34.6" y2="-34.6"/>
          <line x1="-39.6" y1="39.6" x2="-34.6" y2="34.6"/>
          <line x1="39.6" y1="39.6" x2="34.6" y2="34.6"/>
        </g>
        <line id="cadVec" x1="0" y1="0" x2="38" y2="0" stroke="#3b82f6" stroke-width="1.15"/>
        <circle id="cadVecDot" cx="38" cy="0" r="2.6" fill="#ffffff" stroke="#3b82f6" stroke-width="1.15"/>
        <text y="72" text-anchor="middle" class="mono" font-size="8" fill="#3b82f6">Ø 104.0</text>
      </g>

      <!-- Right Screen & Buttons Wireframe (exact match: 220,89,198,102 & buttons 220,203) -->
      <rect x="220" y="89" width="198" height="102" rx="12" fill="none" stroke="#334155" stroke-width="1.1"/>
      <path d="M228 122H410 M228 144H410 M228 166H410" stroke="rgba(59,130,246,0.16)" stroke-width="0.7" stroke-dasharray="2 2"/>
      <path id="cadLine" fill="none" stroke="#3b82f6" stroke-width="1.4" d=""/>
      <text id="cadPct" x="409" y="102" text-anchor="end" class="mono" font-size="7.5" fill="#3b82f6">96.4%</text>

      <rect x="220" y="203" width="128" height="36" rx="10" fill="none" stroke="#334155" stroke-width="1.05"/>
      <text x="284" y="224" text-anchor="middle" class="mono" font-size="7.8" fill="#334155">BTN_PRIMARY</text>
      <rect x="358" y="203" width="60" height="36" rx="10" fill="none" stroke="#3b82f6" stroke-width="1.05"/>
      <text x="388" y="224" text-anchor="middle" class="mono" font-size="7.8" fill="#3b82f6">60FPS</text>
    </svg>
  </div>

  <!-- Luminous Ice-Blue Optical Divider -->
  <div class="curtain-rail" id="curtainRail">
    <div class="rail-glow"></div>
    <div class="rail-line"></div>
    <div class="rail-handle" id="railHandle">
      <svg viewBox="0 0 18 18" width="12" height="12">
        <path d="M6.5 5.5L3 9l3.5 3.5M11.5 5.5L15 9l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </div>
  </div>
</div>`,
    css: `
.curtain-box {
  position: relative;
  width: 500px;
  height: 308px;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid transparent;
  cursor: ew-resize;
  touch-action: none;
  background: transparent;
}
[data-theme="dark"] .curtain-box {
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
}
.scene { position: absolute; inset: 0; }
.scene-render {
  background: radial-gradient(circle at 68% 48%, rgba(186, 230, 253, 0.28), transparent 55%),
              linear-gradient(155deg, #fbfdff 0%, #f4f8ff 64%, #ebf3ff 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}
[data-theme="dark"] .scene-render {
  background: radial-gradient(circle at 50% 45%, #121c30, #070b14);
}
.studio-card {
  position: absolute;
  left: 62px;
  top: 43px;
  width: 376px;
  height: 222px;
  border-radius: 24px;
  padding: 15px 20px 18px;
  background: linear-gradient(165deg, #ffffff 0%, #f6f9fe 100%);
  border: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow: 0 24px 48px rgba(15, 23, 42, 0.12), 0 2px 6px rgba(15, 23, 42, 0.05), inset 0 1px 0 #fff;
  display: flex;
  flex-direction: column;
}
[data-theme="dark"] .studio-card {
  background: linear-gradient(165deg, #161c2c, #0e1320);
  border-color: rgba(255,255,255,0.14);
  box-shadow: 0 24px 50px rgba(0,0,0,0.55);
}
.sc-head {
  height: 16px;
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.09em;
  color: #334155;
}
[data-theme="dark"] .sc-head { color: #cbd5e1; }
.sc-dot {
  width: 5.5px;
  height: 5.5px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 7px var(--accent);
  display: inline-block;
}
.sc-body {
  display: flex;
  align-items: center;
  gap: 18px;
  flex: 1;
  margin-top: 8px;
}
.sc-lens-col {
  width: 120px;
  height: 164px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.sc-lens-outer {
  width: 112px;
  height: 112px;
  border-radius: 50%;
  padding: 8px;
  background: linear-gradient(145deg, #f3f7fc, #d5e0ee);
  border: 1px solid rgba(255,255,255,0.9);
  box-shadow: 0 12px 26px rgba(15, 23, 42, 0.16), inset 0 1px 2px #fff;
}
[data-theme="dark"] .sc-lens-outer {
  background: linear-gradient(145deg, #273043, #111622);
  border-color: rgba(255,255,255,0.16);
  box-shadow: 0 12px 24px rgba(0,0,0,0.6), inset 0 1px 1px rgba(255,255,255,0.18);
}
.sc-lens-inner {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: #030711;
  border: 2px solid #09101d;
  box-shadow: inset 0 0 18px rgba(56, 189, 248, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.sc-lens-cv {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
}
.sc-lens-readout {
  position: relative;
  z-index: 2;
  text-align: center;
  color: #f8fafc;
  display: flex;
  flex-direction: column;
  line-height: 1.1;
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.75);
}
.sc-lens-readout strong { font-size: 14px; font-weight: 700; letter-spacing: -0.02em; }
.sc-lens-readout span { font-size: 6px; letter-spacing: 0.08em; opacity: 0.78; margin-top: 2px; }

.sc-right-col {
  width: 198px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex-shrink: 0;
}
.sc-oled {
  height: 102px;
  border-radius: 12px;
  padding: 8px 10px 5px;
  background: linear-gradient(170deg, #0d172b 0%, #060c18 100%);
  border: 1px solid rgba(56, 189, 248, 0.24);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.09), 0 8px 18px rgba(15,23,42,0.16);
  display: flex;
  flex-direction: column;
}
.oled-head {
  display: flex;
  justify-content: space-between;
  font-size: 7px;
  letter-spacing: 0.07em;
  color: rgba(148, 163, 184, 0.82);
}
.oled-head strong { color: var(--accent); font-weight: 700; }
.oled-svg { width: 100%; flex: 1; display: block; }
.sc-btns { display: flex; gap: 10px; }
.sc-btn-dark {
  width: 128px;
  height: 36px;
  border-radius: 10px;
  background: linear-gradient(180deg, #162135, #0a101d);
  color: #f8fafc;
  font-size: 9.8px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  box-shadow: 0 6px 14px rgba(15, 23, 42, 0.22), inset 0 1px 0 rgba(255,255,255,0.12);
}
.sc-btn-lite {
  width: 60px;
  height: 36px;
  border-radius: 10px;
  background: #ffffff;
  border: 1px solid rgba(56, 189, 248, 0.38);
  color: #0284c7;
  font-size: 9.2px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 10px rgba(14, 165, 233, 0.12);
}
[data-theme="dark"] .sc-btn-lite { background: rgba(56,189,248,0.12); color: #38bdf8; }

.scene-wire { clip-path: inset(0 64% 0 0); will-change: clip-path; }
.cad-svg { width: 100%; height: 100%; display: block; }

.curtain-rail {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 34px;
  margin-left: -17px;
  z-index: 14;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  will-change: transform;
}
.rail-glow {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 24px;
  background: linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.34), transparent);
}
.rail-line {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 2.2px;
  background: linear-gradient(180deg, rgba(56,189,248,0.18), #38bdf8 18%, #e0f2fe 50%, #38bdf8 82%, rgba(56,189,248,0.18));
  box-shadow: 0 0 14px rgba(56, 189, 248, 0.92);
}
.rail-handle {
  position: relative;
  width: 24px;
  height: 40px;
  border-radius: 99px;
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(10px);
  border: 1.6px solid #38bdf8;
  color: #0284c7;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 5px 18px rgba(14, 165, 233, 0.38), 0 0 0 3.5px rgba(56, 189, 248, 0.18);
  transition: transform 160ms ease;
}
`,
    js: `
const box = document.getElementById('curtainBox');
const wireLayer = document.getElementById('wireLayer');
const rail = document.getElementById('curtainRail');
const railHandle = document.getElementById('railHandle');
const scLensCv = document.getElementById('scLensCv');
const scLensCtx = scLensCv.getContext('2d');
const scIorVal = document.getElementById('scIorVal');
const oledLine = document.getElementById('oledLine');
const oledFill = document.getElementById('oledFill');
const oledHead = document.getElementById('oledHead');
const cadLine = document.getElementById('cadLine');
const cadPct = document.getElementById('cadPct');
const cadVec = document.getElementById('cadVec');
const cadVecDot = document.getElementById('cadVecDot');
const oledPct = document.getElementById('oledPct');
const idle = FORMA.createIdleController(box, 2200);
const pos = new FORMA.Spring(0.32, { stiffness: 360, damping: 26 });

const DPR = Math.min(window.devicePixelRatio || 1, 2);
scLensCv.width = 96 * DPR;
scLensCv.height = 96 * DPR;

function syncParams() {
  pos.damping = Number(FORMA.params.damping) || 24;
}
syncParams();
FORMA.onUpdate(syncParams);

let dragging = false;
let lensPulse = 0;
function updateFromClientX(clientX) {
  const rect = box.getBoundingClientRect();
  pos.set(FORMA.clamp((clientX - rect.left) / rect.width, 0.08, 0.92));
  idle.markInput();
}

box.addEventListener('pointerdown', (e) => {
  dragging = true;
  lensPulse = 1.0;
  railHandle.style.transform = 'scale(1.12)';
  box.setPointerCapture(e.pointerId);
  updateFromClientX(e.clientX);
});
box.addEventListener('pointermove', (e) => {
  if (dragging || e.pointerType === 'mouse') updateFromClientX(e.clientX);
});
box.addEventListener('pointerup', () => {
  dragging = false;
  railHandle.style.transform = 'scale(1)';
});

function drawStudioLens(elapsed, v, pulse) {
  const ctx = scLensCtx;
  const S = 96;
  ctx.save();
  ctx.scale(DPR, DPR);
  ctx.clearRect(0, 0, S, S);

  const cx = S * 0.5, cy = S * 0.5;
  const lx = cx - 10 + (v - 0.5) * 16;
  const ly = cy - 12 + Math.sin(elapsed * 1.4) * 5;

  const base = ctx.createRadialGradient(lx, ly, 3, cx, cy, 46);
  base.addColorStop(0, 'rgba(125, 211, 252,' + (0.78 + pulse * 0.18).toFixed(2) + ')');
  base.addColorStop(0.32, '#0c3068');
  base.addColorStop(0.68, '#050c1b');
  base.addColorStop(1, '#02040a');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, S, S);

  // Concentric internal refraction rings
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(cx, cy, 34, 0, Math.PI * 2);
  ctx.stroke();

  // Rotating specular caustic arc
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(elapsed * 0.65 + (v - 0.5) * 1.8);
  ctx.strokeStyle = 'rgba(224, 242, 254, 0.9)';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(0, 0, 39, -1.25, -0.15);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(0, 0, 31, 1.5, 2.7);
  ctx.stroke();
  ctx.restore();

  // Specular highlight orb
  const sp = ctx.createRadialGradient(lx - 4, ly - 4, 1, lx, ly, 18);
  sp.addColorStop(0, 'rgba(255,255,255,0.72)');
  sp.addColorStop(0.5, 'rgba(186,230,253,0.18)');
  sp.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = sp;
  ctx.beginPath();
  ctx.arc(lx, ly, 18, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

FORMA.createLoop(({ dt, elapsed }) => {
  lensPulse = Math.max(0, lensPulse - dt * 1.8);
  if (idle.idle && FORMA.params.autoSweep !== false) {
    // Sweeping inspection motion smoothly slicing across CAD <-> Studio Render
    pos.set(0.5 + 0.34 * Math.sin(elapsed * 1.25 - 0.55));
  }
  const v = pos.step(dt);
  wireLayer.style.clipPath = 'inset(0 ' + ((1 - v) * 100).toFixed(2) + '% 0 0)';
  rail.style.transform = 'translate3d(' + (v * 500).toFixed(2) + 'px, 0, 0)';

  drawStudioLens(elapsed, v, lensPulse);

  // Sync CAD radius vector angle with Studio lens caustic rotation
  const vecAng = elapsed * 0.65 + (v - 0.5) * 1.8;
  const vx = Math.cos(vecAng) * 38;
  const vy = Math.sin(vecAng) * 38;
  cadVec.setAttribute('x2', vx.toFixed(1));
  cadVec.setAttribute('y2', vy.toFixed(1));
  cadVecDot.setAttribute('cx', vx.toFixed(1));
  cadVecDot.setAttribute('cy', vy.toFixed(1));
  scIorVal.textContent = (1.48 + (v - 0.5) * 0.14).toFixed(2);

  // Synchronized caustic response curve on both Studio OLED and CAD Wireframe
  let od = '', cd = '';
  let lastOx = 4, lastOy = 36;
  for (let i = 0; i <= 32; i++) {
    const t = i / 32;
    const wave = Math.sin(t * Math.PI * 2.2 - elapsed * 2.6) * (14 + lensPulse * 5) + Math.cos(t * Math.PI * 3.4 + elapsed * 1.6) * 5;
    const oy = 36 - wave * 0.92;
    const ox = 4 + t * 168;
    lastOx = ox; lastOy = oy;
    od += (i === 0 ? 'M' : 'L') + ox.toFixed(1) + ' ' + oy.toFixed(1) + ' ';
    const cx = 228 + t * 182;
    const cy = 144 - wave * 1.05;
    cd += (i === 0 ? 'M' : 'L') + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' ';
  }
  oledLine.setAttribute('d', od);
  oledFill.setAttribute('d', od + 'L 172 68 L 4 68 Z');
  oledHead.setAttribute('cx', lastOx.toFixed(1));
  oledHead.setAttribute('cy', lastOy.toFixed(1));
  cadLine.setAttribute('d', cd);
  const pctStr = (96.0 + Math.sin(elapsed * 1.8) * 1.2 + lensPulse * 1.4).toFixed(1) + '%';
  oledPct.textContent = pctStr;
  cadPct.textContent = pctStr;
});
`,
  },
  {
    slug: 'motion-hardware-teardown',
    section: 'motion',
    group: 'flagship',
    titleZh: '精密硬件拆解悬停标注台',
    titleEn: 'Precision Hardware Teardown Stage',
    summaryZh: 'OLED 暗黑同轴精密光学镜头模组拆解台，四向工业引线标注卡片随悬停与巡检动态点亮对应环形结构。',
    summaryEn: 'Coaxial OLED precision camera optics teardown with 4 symmetric callout cards and animated laser leader lines.',
    tags: ['旗舰压轴', '光学材质', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '标注高亮色', labelEn: 'Callout Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'spread', labelZh: '结构聚焦增益', labelEn: 'Focus Gain', type: 'range', defaultValue: 1.0, min: 0.4, max: 1.6, step: 0.1 },
      { key: 'tilt', labelZh: '微倾视角', labelEn: 'Subtle Tilt', type: 'range', defaultValue: 14, min: 0, max: 24, step: 1, unit: '°' },
    ],
    designNotes: {
      intentZh: '致敬苹果硬件发布会的精密光学镜头同轴剖面，清晰呈现蓝宝石镜片、钛金属壳体、堆叠 CMOS 传感器与钻石切角。',
      intentEn: 'Honors flagship optical engineering teardowns by illuminating coaxial sapphire, titanium, sensor, and chamfer rings.',
      useCasesZh: ['旗舰硬件官网详情页', '光学模组与芯片科普', '工业产品交互手册'],
      useCasesEn: ['Flagship hardware landing pages', 'Optical module explainers', 'Interactive spec sheets'],
      engineeringZh: ['高 DPI Canvas 实时绘制各向异性拉丝钛金属、蓝宝石镀膜、CMOS 像素阵与 3D 视差折线引线。'],
      engineeringEn: ['High-DPI Canvas renders brushed titanium, multi-coat AR sapphire, CMOS Bayer grid, and parallax-coupled laser leaders.'],
    },
    html: `
<div class="td-stage" id="tdStage">
  <canvas class="td-canvas" id="tdCanvas"></canvas>

  <!-- 4 Corner Callout Cards -->
  <button class="td-card card-tl" data-idx="0">
    <strong class="mono">SAPPHIRE LENS · 1.4mm</strong>
    <span class="mono">AR MULTI-COAT · IOR 1.77</span>
  </button>
  <button class="td-card card-tr" data-idx="1">
    <strong class="mono">TITANIUM HOUSING</strong>
    <span class="mono">GRADE 5 · CNC ±0.01mm</span>
  </button>
  <button class="td-card card-bl" data-idx="2">
    <strong class="mono">OPTICAL SENSOR</strong>
    <span class="mono">48MP STACKED · 1.22μm</span>
  </button>
  <button class="td-card card-br" data-idx="3">
    <strong class="mono">METAL BEVEL</strong>
    <span class="mono">45° DIAMOND CHAMFER</span>
  </button>
</div>`,
    css: `
.td-stage {
  position: relative;
  width: 500px;
  height: 300px;
  border-radius: 18px;
  overflow: hidden;
  background: radial-gradient(circle at 50% 50%, rgba(14, 34, 64, 0.36) 0%, transparent 64%);
  border: 1px solid transparent;
  cursor: crosshair;
}
[data-theme="light"] .td-stage {
  background: radial-gradient(circle at 50% 50%, #eef5ff 0%, #f8fafc 60%, #edf2f8 100%);
  border-color: rgba(15, 23, 42, 0.1);
  box-shadow: 0 18px 42px rgba(15, 23, 42, 0.1);
}
.td-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  z-index: 2;
}
.td-card {
  position: absolute;
  z-index: 8;
  width: 128px;
  padding: 7.5px 9.5px;
  border-radius: 9px;
  background: rgba(10, 14, 24, 0.86);
  border: 1px solid rgba(148, 163, 184, 0.16);
  color: rgba(226, 232, 240, 0.62);
  text-align: left;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 2.5px;
  transition: border-color 180ms ease, background 180ms ease, box-shadow 180ms ease, color 180ms ease, transform 180ms ease;
}
[data-theme="light"] .td-card {
  background: rgba(255, 255, 255, 0.90);
  border-color: rgba(15, 23, 42, 0.12);
  color: #475569;
}
.td-card strong { font-size: 7.3px; letter-spacing: 0.05em; font-weight: 700; white-space: nowrap; }
.td-card span { font-size: 6.3px; letter-spacing: 0.04em; opacity: 0.66; white-space: nowrap; }
.td-card.active {
  background: rgba(13, 25, 46, 0.95);
  border-color: var(--accent);
  color: #f8fafc;
  box-shadow: 0 0 0 1px rgba(56, 189, 248, 0.34), 0 0 24px rgba(14, 165, 233, 0.30);
  transform: translateY(-1px);
}
[data-theme="light"] .td-card.active {
  background: #ffffff;
  color: #0f172a;
}
.td-card.active span { color: var(--accent); opacity: 1; }
.card-tl { left: 14px; top: 56px; }
.card-tr { right: 14px; top: 56px; }
.card-bl { left: 14px; bottom: 56px; }
.card-br { right: 14px; bottom: 56px; }
`,
    js: `
const tdStage = document.getElementById('tdStage');
const canvas = document.getElementById('tdCanvas');
const ctx = canvas.getContext('2d');
const cards = Array.from(tdStage.querySelectorAll('.td-card'));
const idle = FORMA.createIdleController(tdStage, 2400);

const W = 500, H = 300, CX = 250, CY = 150;
const DPR = Math.min(window.devicePixelRatio || 1, 2);
canvas.width = W * DPR;
canvas.height = H * DPR;

let activeIdx = 1;
const order = [1, 0, 2, 3];
const txSpring = new FORMA.Spring(0, { stiffness: 150, damping: 19 });
const tySpring = new FORMA.Spring(0, { stiffness: 150, damping: 19 });
const explodeSpring = new FORMA.Spring(0, { stiffness: 180, damping: 20 });
const actSprings = [0, 1, 2, 3].map((i) => new FORMA.Spring(i === 1 ? 1 : 0, { stiffness: 220, damping: 22 }));
let isDown = false;

function setActive(idx) {
  activeIdx = idx;
  cards.forEach((c) => c.classList.toggle('active', Number(c.dataset.idx) === idx));
  actSprings.forEach((s, i) => s.set(i === idx ? 1 : 0));
}
setActive(1);

cards.forEach((c) => {
  c.addEventListener('pointerenter', () => { setActive(Number(c.dataset.idx)); idle.markInput(); });
  c.addEventListener('click', (e) => { e.stopPropagation(); setActive(Number(c.dataset.idx)); explodeSpring.impulse(0.9); idle.markInput(); });
});

tdStage.addEventListener('pointermove', (e) => {
  const r = tdStage.getBoundingClientRect();
  const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
  const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
  const maxTilt = Number(FORMA.params.tilt) ?? 14;
  txSpring.set(nx * maxTilt);
  tySpring.set(ny * maxTilt);

  // Detect coaxial ring under pointer
  const px = ((e.clientX - r.left) / r.width) * W - CX;
  const py = ((e.clientY - r.top) / r.height) * H - CY;
  const dist = Math.hypot(px, py);
  if (dist < 104) {
    if (dist < 30) setActive(2);
    else if (dist < 62) setActive(0);
    else if (dist < 82) setActive(3);
    else setActive(1);
  }
  idle.markInput();
});
tdStage.addEventListener('pointerdown', (e) => {
  if (e.target.closest('.td-card')) return;
  isDown = true;
  explodeSpring.set(1.0);
  setActive(order[(order.indexOf(activeIdx) + 1) % order.length]);
  idle.markInput();
});
window.addEventListener('pointerup', () => {
  if (isDown) { isDown = false; explodeSpring.set(0); }
});

// Leader endpoints (card anchor -> elbow -> ring offset)
const leaderDefs = [
  { idx: 0, sx: 142, sy: 74, ex: 168, ey: 74, rx: -38, ry: -38, depth: 0.65 }, // Sapphire
  { idx: 1, sx: 358, sy: 74, ex: 332, ey: 74, rx: 64, ry: -66, depth: 0.2 },   // Titanium
  { idx: 2, sx: 142, sy: 226, ex: 168, ey: 226, rx: -16, ry: 16, depth: 1.0 }, // CMOS Sensor
  { idx: 3, sx: 358, sy: 226, ex: 332, ey: 226, rx: 52, ry: 52, depth: 0.45 }, // Metal Bevel
];

FORMA.createLoop(({ dt, elapsed }) => {
  const maxTilt = Number(FORMA.params.tilt) ?? 14;
  const gain = Number(FORMA.params.spread) || 1.0;

  if (idle.idle) {
    const autoIdx = order[Math.floor((elapsed * 1.1) % 4)];
    if (autoIdx !== activeIdx) setActive(autoIdx);
    txSpring.set(Math.cos(elapsed * 0.95) * (maxTilt * 0.65));
    tySpring.set(Math.sin(elapsed * 0.85) * (maxTilt * 0.52));
  }

  const tx = txSpring.step(dt);
  const ty = tySpring.step(dt);
  const ex = explodeSpring.step(dt);
  const act = actSprings.map((s) => s.step(dt));
  const parallaxScale = (1 + ex * 1.35) * gain;

  ctx.save();
  ctx.scale(DPR, DPR);
  ctx.clearRect(0, 0, W, H);

  // Outer precision radial degree ticks
  for (let a = 0; a < 360; a += 6) {
    const rad = (a * Math.PI) / 180;
    const major = a % 30 === 0;
    const r1 = 108;
    const r2 = major ? 117 : 112;
    ctx.strokeStyle = major ? 'rgba(148, 163, 184, 0.28)' : 'rgba(148, 163, 184, 0.13)';
    ctx.lineWidth = major ? 1.05 : 0.75;
    ctx.beginPath();
    ctx.moveTo(CX + Math.cos(rad) * r1, CY + Math.sin(rad) * r1);
    ctx.lineTo(CX + Math.cos(rad) * r2, CY + Math.sin(rad) * r2);
    ctx.stroke();
  }

  const layerPos = (depth) => ({
    x: CX + tx * depth * 0.85 * parallaxScale,
    y: CY + ty * depth * 0.85 * parallaxScale,
  });

  // 1: Titanium Housing (outer r=96)
  {
    const p = layerPos(0.18);
    const r = 96 + act[1] * 3.5 * gain;
    const a1 = act[1];

    // Deep studio drop shadow + active glow
    ctx.save();
    if (a1 > 0.04) {
      ctx.shadowColor = 'rgba(56, 189, 248,' + (0.55 * a1).toFixed(2) + ')';
      ctx.shadowBlur = 28 * a1;
    } else {
      ctx.shadowColor = 'rgba(0, 0, 0, 0.75)';
      ctx.shadowBlur = 30;
    }
    const g = ctx.createRadialGradient(p.x - 32, p.y - 34, 8, p.x, p.y, r);
    g.addColorStop(0, '#2e374a');
    g.addColorStop(0.55, '#161b27');
    g.addColorStop(1, '#090c14');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Brushed concentric machining grooves on titanium housing
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.05)';
    ctx.lineWidth = 0.7;
    for (let gr = 80; gr < r - 2; gr += 3.5) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, gr, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 4 CNC micro-screws
    [0.78, 2.35, 3.92, 5.5].forEach((ang) => {
      const sx = p.x + Math.cos(ang) * (r - 11);
      const sy = p.y + Math.sin(ang) * (r - 11);
      ctx.fillStyle = '#05070c';
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.25)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.arc(sx, sy, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });

    // Rim stroke
    ctx.strokeStyle = a1 > 0.1
      ? 'rgba(125, 211, 252,' + (0.35 + a1 * 0.65).toFixed(2) + ')'
      : 'rgba(148, 163, 184, 0.30)';
    ctx.lineWidth = 1.4 + a1 * 1.1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // 3: 45° Diamond Chamfer Metal Bevel (r=75)
  {
    const p = layerPos(0.45);
    const r = 75 + act[3] * 3 * gain;
    const a3 = act[3];

    const bg = ctx.createRadialGradient(p.x - 20, p.y - 20, 6, p.x, p.y, r);
    bg.addColorStop(0, '#1e283c');
    bg.addColorStop(0.75, '#0b101d');
    bg.addColorStop(1, '#141c2e');
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
    ctx.fill();

    // Specular rotating chamfer sheen
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(elapsed * 0.55 + tx * 0.05);
    ctx.strokeStyle = a3 > 0.1 ? 'rgba(186, 230, 253, 0.92)' : 'rgba(226, 232, 240, 0.52)';
    ctx.lineWidth = 2.4 + a3 * 1.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, r - 3, -0.5, 1.05);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(56, 189, 248,' + (0.28 + a3 * 0.62).toFixed(2) + ')';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, 0, r - 3, 2.3, 3.8);
    ctx.stroke();
    ctx.restore();

    ctx.strokeStyle = a3 > 0.1 ? 'rgba(56, 189, 248,' + (0.4 + a3 * 0.6).toFixed(2) + ')' : 'rgba(148, 163, 184, 0.34)';
    ctx.lineWidth = 1.8 + a3 * 0.9;
    ctx.beginPath();
    ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // 0: Multi-Coat AR Sapphire Lens (r=58)
  {
    const p = layerPos(0.68);
    const r = 58 + act[0] * 3 * gain;
    const a0 = act[0];

    const gx = p.x - 16 - tx * 0.9;
    const gy = p.y - 16 - ty * 0.9;
    const sg = ctx.createRadialGradient(gx, gy, 3, p.x, p.y, r);
    sg.addColorStop(0, 'rgba(125, 211, 252,' + (0.34 + a0 * 0.44).toFixed(2) + ')');
    sg.addColorStop(0.38, 'rgba(37, 99, 235,' + (0.30 + a0 * 0.35).toFixed(2) + ')');
    sg.addColorStop(0.76, 'rgba(8, 18, 42, 0.92)');
    sg.addColorStop(1, 'rgba(5, 10, 24, 0.98)');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
    ctx.fill();

    // Curved specular gloss crescent
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(-0.55 + elapsed * 0.32);
    ctx.strokeStyle = 'rgba(224, 242, 254,' + (0.45 + a0 * 0.50).toFixed(2) + ')';
    ctx.lineWidth = 2.0;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, r - 8, -0.85, 0.35);
    ctx.stroke();
    ctx.restore();

    // Soft glass highlight
    const hl = ctx.createRadialGradient(gx, gy, 1, gx, gy, 24);
    hl.addColorStop(0, 'rgba(240, 249, 255,' + (0.38 + a0 * 0.48).toFixed(2) + ')');
    hl.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = hl;
    ctx.beginPath();
    ctx.arc(gx, gy, 24, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = a0 > 0.1 ? 'rgba(125, 211, 252,' + (0.35 + a0 * 0.65).toFixed(2) + ')' : 'rgba(56, 189, 248, 0.28)';
    ctx.lineWidth = 1.4 + a0 * 1.1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // 2: 48MP Stacked Optical CMOS Sensor (46x46 rounded square)
  {
    const p = layerPos(1.0);
    const sz = 44 + act[2] * 4 * gain;
    const half = sz * 0.5;
    const a2 = act[2];

    ctx.save();
    if (a2 > 0.05) {
      ctx.shadowColor = 'rgba(56, 189, 248,' + (0.75 * a2).toFixed(2) + ')';
      ctx.shadowBlur = 22 * a2;
    }
    const cg = ctx.createLinearGradient(p.x - half, p.y - half, p.x + half, p.y + half);
    cg.addColorStop(0, a2 > 0.1 ? '#26549a' : '#101d36');
    cg.addColorStop(1, a2 > 0.1 ? '#0e234a' : '#060a14');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.roundRect(p.x - half, p.y - half, sz, sz, 7);
    ctx.fill();
    ctx.restore();

    // Bayer CMOS pixel grid + live scan shimmer
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(p.x - half, p.y - half, sz, sz, 7);
    ctx.clip();
    const step = 5.5;
    ctx.strokeStyle = 'rgba(186, 230, 253,' + (0.16 + a2 * 0.45).toFixed(2) + ')';
    ctx.lineWidth = 0.7;
    for (let x = p.x - half; x <= p.x + half; x += step) {
      ctx.beginPath(); ctx.moveTo(x, p.y - half); ctx.lineTo(x, p.y + half); ctx.stroke();
    }
    for (let y = p.y - half; y <= p.y + half; y += step) {
      ctx.beginPath(); ctx.moveTo(p.x - half, y); ctx.lineTo(p.x + half, y); ctx.stroke();
    }
    // Scanning optical shimmer bar
    const scanY = p.y - half + ((elapsed * 32) % (sz + 14)) - 7;
    const scG = ctx.createLinearGradient(0, scanY - 7, 0, scanY + 7);
    scG.addColorStop(0, 'rgba(56, 189, 248, 0)');
    scG.addColorStop(0.5, 'rgba(186, 230, 253,' + (0.22 + a2 * 0.42).toFixed(2) + ')');
    scG.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = scG;
    ctx.fillRect(p.x - half, scanY - 7, sz, 14);
    ctx.restore();

    ctx.strokeStyle = a2 > 0.1 ? 'rgba(186, 230, 253,' + (0.35 + a2 * 0.65).toFixed(2) + ')' : 'rgba(125, 211, 252, 0.28)';
    ctx.lineWidth = 1.2 + a2 * 0.8;
    ctx.beginPath();
    ctx.roundRect(p.x - half, p.y - half, sz, sz, 7);
    ctx.stroke();
  }

  // Draw 4 elbow laser leader lines + traveling plasma pulse on active leader
  leaderDefs.forEach((ld) => {
    const p = layerPos(ld.depth);
    const ax = p.x + ld.rx;
    const ay = p.y + ld.ry;
    const isAct = ld.idx === activeIdx;

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (isAct) {
      ctx.shadowColor = 'rgba(56, 189, 248, 0.85)';
      ctx.shadowBlur = 8;
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.5;
    } else {
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.24)';
      ctx.lineWidth = 1.0;
    }
    ctx.beginPath();
    ctx.moveTo(ld.sx, ld.sy);
    ctx.lineTo(ld.ex, ld.ey);
    ctx.lineTo(ax, ay);
    ctx.stroke();

    // Anchor target dot
    ctx.fillStyle = isAct ? '#e0f2fe' : 'rgba(148, 163, 184, 0.48)';
    ctx.beginPath();
    ctx.arc(ax, ay, isAct ? 3.2 : 2.3, 0, Math.PI * 2);
    ctx.fill();

    // Traveling glowing pulse dot along active elbow line
    if (isAct) {
      const seg1 = Math.hypot(ld.ex - ld.sx, ld.ey - ld.sy);
      const seg2 = Math.hypot(ax - ld.ex, ay - ld.ey);
      const total = seg1 + seg2;
      const dist = ((elapsed * 1.05) % 1) * total;
      let px, py;
      if (dist <= seg1) {
        const t = dist / Math.max(1, seg1);
        px = ld.sx + (ld.ex - ld.sx) * t;
        py = ld.sy + (ld.ey - ld.sy) * t;
      } else {
        const t = (dist - seg1) / Math.max(1, seg2);
        px = ld.ex + (ax - ld.ex) * t;
        py = ld.ey + (ay - ld.ey) * t;
      }
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(px, py, 2.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  });

  ctx.restore();
});
`,
  },
  {
    slug: 'motion-responsive-morph',
    section: 'motion',
    group: 'flagship',
    titleZh: '多端响应式连续变形视口',
    titleEn: 'Responsive Multi-Device Morph Viewport',
    summaryZh: '精密硬件边框在 Desktop / Tablet / Mobile 三端间连续弹性变形，内部 Bento 仪表盘、动态岛与底部尺寸标尺实时重排。',
    summaryEn: 'Precision device viewport smoothly morphing across Desktop, Tablet, and Mobile with live Fluid Grid reflow and dimension ruler.',
    tags: ['旗舰压轴', '设计工具'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '主强调色', labelEn: 'Accent', type: 'color', defaultValue: '#2563eb' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 230, min: 120, max: 400, step: 20 },
      { key: 'autoCycle', labelZh: '自动轮播端', labelEn: 'Auto Cycle', type: 'toggle', defaultValue: true },
    ],
    designNotes: {
      intentZh: '以苹果工业质感展示 Fluid Grid 设计系统在桌面 3 列、平板 2 列与手机 1 列动态岛形态间的无缝自适应。',
      intentEn: 'Showcases a unified Fluid Grid design system reflowing cleanly across 3-col desktop, 2-col tablet, and Dynamic Island mobile.',
      useCasesZh: ['设计工具视口预览', '响应式组件库展示', '跨端框架官网演示'],
      useCasesEn: ['Design tool viewport switchers', 'Responsive UI kit demos', 'Cross-platform framework sites'],
      engineeringZh: ['单组弹簧插值设备宽高、圆角与底部尺寸标尺，并按实时宽度平滑切换网格拓扑。'],
      engineeringEn: ['Coupled Springs animate viewport size, corner radius, Dynamic Island pill, and live width ruler ticks.'],
    },
    html: `
<div class="rm-wrap" id="rmWrap">
  <!-- Floating Segmented Pill Bar -->
  <div class="rm-seg mono" id="rmSeg">
    <button class="seg-btn active" data-mode="desktop">DESKTOP · 1440px</button>
    <button class="seg-btn" data-mode="tablet">TABLET · 834px</button>
    <button class="seg-btn" data-mode="mobile">MOBILE · 390px</button>
  </div>

  <!-- Morphing Device Frame -->
  <div class="rm-stage" id="rmStage">
    <div class="rm-device" id="rmDevice" data-layout="desktop">
      <div class="rm-island" id="rmIsland"></div>
      <div class="rm-screen">
        <div class="rm-nav">
          <div class="rm-nav-l">
            <strong class="rm-brand">forma.</strong>
            <span class="rm-links"><span>Grid</span><span>Tokens</span><span>Motion</span></span>
          </div>
          <span class="rm-live mono">LIVE</span>
        </div>

        <div class="rm-bento" id="rmBento">
          <!-- Dark Hero Card with High-DPI Canvas Optical Radar -->
          <div class="rb-card rb-hero">
            <div class="rb-hero-txt">
              <span class="rb-tag mono">SYSTEM · 01</span>
              <strong>Fluid Grid</strong>
              <span class="rb-sub">Zero-jank layout</span>
            </div>
            <canvas class="rb-orbit-cv" id="rmOrbitCv"></canvas>
          </div>

          <!-- Frame Rate Card -->
          <div class="rb-card rb-fps">
            <span class="rb-k mono">FRAME RATE</span>
            <div class="rb-fps-row">
              <div class="rb-fps-val"><strong>60</strong><span class="mono">FPS</span></div>
              <div class="rb-bars" id="rbBars">
                <i></i><i></i><i></i><i></i><i></i>
              </div>
            </div>
          </div>

          <!-- Spring Curve Card -->
          <div class="rb-card rb-curve">
            <span class="rb-k mono">SPRING CURVE</span>
            <svg viewBox="0 0 112 46" width="112" height="46" class="rb-curve-svg">
              <defs>
                <linearGradient id="rmCurveArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.28"/>
                  <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
                </linearGradient>
              </defs>
              <path id="rmCurveFill" fill="url(#rmCurveArea)" d=""/>
              <path id="rmCurvePath" d="M 4 40 C 18 8, 36 6, 52 12 C 70 16, 88 12, 108 13" fill="none" stroke="#38bdf8" stroke-width="1.9" stroke-linecap="round"/>
              <circle id="rmCurveDot" cx="48" cy="11" r="3.1" fill="var(--accent)" stroke="#fff" stroke-width="1.3"/>
            </svg>
          </div>

          <!-- Adaptive Tokens Card -->
          <div class="rb-card rb-tokens">
            <span class="rb-k mono" id="tokHead">ADAPTIVE TOKENS · 3-COL</span>
            <div class="rb-chips mono">
              <span class="chip is-blue">GAP 16px</span>
              <span class="chip">FLUID TYPE</span>
              <span class="chip">IOR 1.48</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Live Synchronized Width Dimension Ruler -->
  <div class="rm-ruler" id="rmRuler">
    <i class="r-tick"></i>
    <i class="r-line"></i>
    <span class="r-lbl mono" id="rmDim">1440 × 900 · 3-COL</span>
    <i class="r-line"></i>
    <i class="r-tick"></i>
  </div>
</div>`,
    css: `
.rm-wrap {
  width: 500px;
  height: 312px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 4px 0 3px;
}
.rm-seg {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 3.5px;
  border-radius: 99px;
  background: rgba(255, 255, 255, 0.94);
  border: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.07);
}
[data-theme="dark"] .rm-seg {
  background: rgba(20, 24, 34, 0.9);
  border-color: rgba(255, 255, 255, 0.12);
}
.seg-btn {
  border: none;
  background: transparent;
  color: #64748b;
  font-size: 7.4px;
  font-weight: 600;
  letter-spacing: 0.05em;
  padding: 4.5px 10.5px;
  border-radius: 99px;
  cursor: pointer;
  transition: background 180ms ease, color 180ms ease;
}
.seg-btn.active {
  background: #0f172a;
  color: #ffffff;
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.25);
}
[data-theme="dark"] .seg-btn.active { background: var(--accent); color: #ffffff; }

.rm-stage {
  flex: 1;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 5px 0;
  cursor: ew-resize;
}
.rm-device {
  position: relative;
  width: 432px;
  height: 238px;
  border-radius: 18px;
  padding: 5.5px;
  background: linear-gradient(155deg, #f9fbff 0%, #e4edf8 100%);
  border: 1px solid rgba(148, 163, 184, 0.36);
  box-shadow: 0 18px 40px rgba(15, 23, 42, 0.10), inset 0 1px 0 #ffffff;
  display: flex;
  flex-direction: column;
  cursor: pointer;
  will-change: width, height, border-radius;
}
[data-theme="dark"] .rm-device {
  background: linear-gradient(155deg, #22293a, #121722);
  border-color: rgba(255, 255, 255, 0.16);
  box-shadow: 0 22px 46px rgba(0, 0, 0, 0.55);
}
.rm-island {
  position: absolute;
  top: 9.5px;
  left: 50%;
  width: 44px;
  height: 9px;
  border-radius: 99px;
  background: #090d16;
  transform: translateX(-50%) scale(0);
  opacity: 0;
  z-index: 6;
  transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1), opacity 200ms ease;
}
.rm-device[data-layout="mobile"] .rm-island {
  transform: translateX(-50%) scale(1);
  opacity: 1;
}
.rm-screen {
  flex: 1;
  border-radius: inherit;
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.06);
  padding: 9px 11px 10px;
  display: flex;
  flex-direction: column;
  gap: 7.5px;
  overflow: hidden;
  color: #0f172a;
}
[data-theme="dark"] .rm-screen {
  background: #0b101b;
  border-color: rgba(255, 255, 255, 0.06);
  color: #f1f5f9;
}
.rm-device[data-layout="mobile"] .rm-screen { padding-top: 19px; gap: 5.5px; }

.rm-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
}
.rm-nav-l { display: flex; align-items: center; gap: 10px; }
.rm-brand { font-size: 9.8px; font-weight: 800; letter-spacing: -0.02em; }
.rm-links { display: flex; gap: 8px; font-size: 7.5px; color: #64748b; }
.rm-device[data-layout="mobile"] .rm-links { display: none; }
.rm-live {
  font-size: 7px;
  font-weight: 700;
  letter-spacing: 0.06em;
  padding: 2.5px 8px;
  border-radius: 99px;
  background: var(--accent);
  color: #ffffff;
}

.rm-bento {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: 1.32fr 1fr;
  gap: 7.5px;
  min-height: 0;
}
.rm-device[data-layout="desktop"] .rb-hero { grid-column: span 2; }
.rm-device[data-layout="desktop"] .rb-tokens { grid-column: span 2; }

.rm-device[data-layout="tablet"] .rm-bento {
  grid-template-columns: repeat(2, 1fr);
  grid-template-rows: 1.15fr 0.95fr 0.72fr;
}
.rm-device[data-layout="tablet"] .rb-hero { grid-column: span 2; }
.rm-device[data-layout="tablet"] .rb-tokens { grid-column: span 2; }

.rm-device[data-layout="mobile"] .rm-bento {
  grid-template-columns: 1fr;
  grid-template-rows: 1.08fr 0.88fr 0.78fr 0.72fr;
  gap: 4.5px;
}
.rm-device[data-layout="mobile"] .rb-card { padding: 5px 8px; }
.rm-device[data-layout="mobile"] .rb-hero,
.rm-device[data-layout="mobile"] .rb-tokens { grid-column: span 1; }

.rb-card {
  border-radius: 10.5px;
  padding: 9px 11px;
  border: 1px solid rgba(15, 23, 42, 0.08);
  background: #ffffff;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 0;
  overflow: hidden;
}
[data-theme="dark"] .rb-card { background: rgba(20, 27, 42, 0.85); border-color: rgba(255,255,255,0.08); }
.rb-hero {
  flex-direction: row;
  align-items: center;
  background: radial-gradient(circle at 74% 50%, #0e2850 0%, #071124 64%, #040812 100%);
  border-color: rgba(56, 189, 248, 0.24);
  color: #f8fafc;
}
.rb-hero-txt { display: flex; flex-direction: column; justify-content: space-between; height: 100%; }
.rb-tag { font-size: 6.5px; letter-spacing: 0.08em; color: #38bdf8; }
.rb-hero-txt strong { font-size: 13.5px; font-weight: 700; letter-spacing: -0.02em; }
.rm-device[data-layout="mobile"] .rb-hero-txt strong { font-size: 10.5px; }
.rb-sub { font-size: 7px; color: rgba(148, 163, 184, 0.78); }
.rb-orbit-cv { width: 64px; height: 64px; flex-shrink: 0; display: block; }
.rm-device[data-layout="mobile"] .rb-orbit-cv { width: 38px; height: 38px; }

.rb-k { font-size: 6.5px; font-weight: 700; letter-spacing: 0.07em; color: #64748b; }
.rb-fps-row { display: flex; align-items: flex-end; justify-content: space-between; }
.rb-fps-val { display: flex; align-items: baseline; gap: 3px; }
.rb-fps-val strong { font-size: 17px; font-weight: 800; line-height: 1; letter-spacing: -0.03em; }
.rm-device[data-layout="mobile"] .rb-fps-val strong { font-size: 13px; }
.rb-fps-val span { font-size: 7px; font-weight: 700; color: #38bdf8; }
.rb-bars { display: flex; align-items: flex-end; gap: 2.5px; height: 24px; }
.rb-bars i { width: 3.5px; border-radius: 2px; background: rgba(56, 189, 248, 0.35); display: block; height: 50%; }
.rb-bars i:nth-child(4) { background: var(--accent); }

.rb-curve-svg { width: 100%; flex: 1; min-height: 0; display: block; }
.rb-tokens {
  background: linear-gradient(155deg, #f8fbff 0%, #eff6ff 100%);
  border-color: rgba(56, 189, 248, 0.22);
}
[data-theme="dark"] .rb-tokens { background: rgba(14, 24, 44, 0.72); }
.rb-chips { display: flex; flex-wrap: wrap; gap: 4.5px; }
.chip {
  font-size: 6.5px;
  font-weight: 600;
  padding: 2.5px 6.5px;
  border-radius: 5px;
  background: rgba(15, 23, 42, 0.05);
  color: #475569;
}
[data-theme="dark"] .chip { background: rgba(255,255,255,0.08); color: #cbd5e1; }
.chip.is-blue { background: rgba(37, 99, 235, 0.12); color: var(--accent); }

.rm-ruler {
  width: 432px;
  display: flex;
  align-items: center;
  gap: 6px;
  color: #3b82f6;
  will-change: width;
}
.r-tick { width: 1px; height: 7px; background: rgba(59, 130, 246, 0.58); display: block; }
.r-line { flex: 1; height: 1px; background: rgba(59, 130, 246, 0.38); display: block; }
.r-lbl { font-size: 7.5px; font-weight: 700; letter-spacing: 0.06em; white-space: nowrap; }
`,
    js: `
const wrap = document.getElementById('rmWrap');
const rmStage = document.getElementById('rmStage');
const device = document.getElementById('rmDevice');
const ruler = document.getElementById('rmRuler');
const rmDim = document.getElementById('rmDim');
const tokHead = document.getElementById('tokHead');
const orbitCv = document.getElementById('rmOrbitCv');
const orbitCtx = orbitCv.getContext('2d');
const bars = Array.from(document.getElementById('rbBars').children);
const curvePath = document.getElementById('rmCurvePath');
const curveFill = document.getElementById('rmCurveFill');
const curveDot = document.getElementById('rmCurveDot');
const btns = Array.from(document.querySelectorAll('.seg-btn'));
const idle = FORMA.createIdleController(wrap, 2300);

const DPR = Math.min(window.devicePixelRatio || 1, 2);
orbitCv.width = 64 * DPR;
orbitCv.height = 64 * DPR;

const presets = {
  desktop: { w: 432, h: 238, r: 18, label: '1440 × 900 · 3-COL', tok: 'ADAPTIVE TOKENS · 3-COL' },
  tablet:  { w: 296, h: 244, r: 22, label: '834 × 1194 · 2-COL', tok: 'ADAPTIVE TOKENS · 2-COL' },
  mobile:  { w: 164, h: 248, r: 28, label: '390 × 844 · 1-COL', tok: 'ADAPTIVE TOKENS · 1-COL' },
};
const order = ['desktop', 'tablet', 'mobile'];
let mode = 'desktop';

const wSpring = new FORMA.Spring(432, { stiffness: 230, damping: 23 });
const hSpring = new FORMA.Spring(238, { stiffness: 230, damping: 23 });
const rSpring = new FORMA.Spring(18, { stiffness: 230, damping: 23 });

function syncStiffness() {
  const k = Number(FORMA.params.stiffness) || 230;
  wSpring.stiffness = hSpring.stiffness = rSpring.stiffness = k;
}
syncStiffness();
FORMA.onUpdate(syncStiffness);

function selectMode(m) {
  if (mode === m && Math.abs(wSpring.target - presets[m].w) < 1) return;
  mode = m;
  const p = presets[m];
  wSpring.set(p.w);
  hSpring.set(p.h);
  rSpring.set(p.r);
  rmDim.textContent = p.label;
  tokHead.textContent = p.tok;
  btns.forEach((b) => b.classList.toggle('active', b.dataset.mode === m));
}

btns.forEach((b) => {
  b.addEventListener('pointerenter', () => { selectMode(b.dataset.mode); idle.markInput(); });
  b.addEventListener('click', () => { selectMode(b.dataset.mode); idle.markInput(); });
});

// Hovering horizontally across the stage smoothly previews Desktop / Tablet / Mobile breakpoints
let dragResize = false;
rmStage.addEventListener('pointermove', (e) => {
  const r = rmStage.getBoundingClientRect();
  const u = FORMA.clamp((e.clientX - r.left) / r.width, 0, 1);
  if (dragResize) {
    const customW = FORMA.clamp(164 + (1 - Math.abs(u - 0.5) * 1.8) * 268, 164, 432);
    wSpring.set(customW);
    const m = customW < 215 ? 'mobile' : customW < 350 ? 'tablet' : 'desktop';
    mode = m;
    hSpring.set(presets[m].h);
    rSpring.set(presets[m].r);
    rmDim.textContent = presets[m].label;
    tokHead.textContent = presets[m].tok;
    btns.forEach((b) => b.classList.toggle('active', b.dataset.mode === m));
  } else {
    // Crisp horizontal breakpoint mapping: left = Desktop, center = Tablet, right = Mobile
    const m = u < 0.36 ? 'desktop' : u < 0.60 ? 'tablet' : 'mobile';
    selectMode(m);
  }
  idle.markInput();
});
rmStage.addEventListener('pointerdown', () => {
  dragResize = true;
  selectMode(order[(order.indexOf(mode) + 1) % order.length]);
  idle.markInput();
});
window.addEventListener('pointerup', () => { dragResize = false; });

function drawOrbitRadar(elapsed) {
  const ctx = orbitCtx;
  const S = 64, cx = 32, cy = 32;
  ctx.save();
  ctx.scale(DPR, DPR);
  ctx.clearRect(0, 0, S, S);

  // Soft sapphire core bloom
  const glow = ctx.createRadialGradient(cx, cy, 2, cx, cy, 28);
  glow.addColorStop(0, 'rgba(125, 211, 252, 0.42)');
  glow.addColorStop(0.5, 'rgba(37, 99, 235, 0.16)');
  glow.addColorStop(1, 'rgba(14, 165, 233, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, cy, 28, 0, Math.PI * 2);
  ctx.fill();

  // Concentric precision rings
  [25, 17, 10].forEach((r, idx) => {
    ctx.strokeStyle = idx === 0 ? 'rgba(56, 189, 248, 0.22)' : 'rgba(125, 211, 252, 0.26)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  });

  // Rotating specular arcs
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(elapsed * 0.85);
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 1.9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(0, 0, 25, -1.2, 1.3);
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-elapsed * 1.15);
  ctx.strokeStyle = 'rgba(224, 242, 254, 0.88)';
  ctx.lineWidth = 1.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(0, 0, 17, 0.4, 2.3);
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = 'rgba(186, 230, 253, 0.85)';
  ctx.beginPath();
  ctx.arc(cx, cy, 3.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

let cycleTimer = 0.68;
FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle && FORMA.params.autoCycle !== false) {
    cycleTimer += dt;
    if (cycleTimer > 1.35) {
      cycleTimer = 0;
      selectMode(order[(order.indexOf(mode) + 1) % order.length]);
    }
  } else {
    cycleTimer = 0;
  }

  const w = wSpring.step(dt);
  const h = hSpring.step(dt);
  const r = rSpring.step(dt);
  device.style.width = w.toFixed(1) + 'px';
  device.style.height = h.toFixed(1) + 'px';
  device.style.borderRadius = r.toFixed(1) + 'px';
  ruler.style.width = w.toFixed(1) + 'px';

  const layout = w < 215 ? 'mobile' : w < 350 ? 'tablet' : 'desktop';
  if (device.dataset.layout !== layout) device.dataset.layout = layout;

  drawOrbitRadar(elapsed);

  bars.forEach((b, i) => {
    const pct = 34 + Math.sin(elapsed * 3.4 + i * 0.9) * 28 + (i === 3 ? 26 : 12);
    b.style.height = FORMA.clamp(pct, 18, 96).toFixed(0) + '%';
  });

  const ov = 7 + Math.sin(elapsed * 1.4) * 3.5;
  const cd = 'M 4 40 C 18 ' + ov.toFixed(1) + ', 36 6, 54 13 C 72 18, 90 12, 108 13';
  curvePath.setAttribute('d', cd);
  curveFill.setAttribute('d', cd + ' L 108 46 L 4 46 Z');
  const ct = 0.36 + 0.28 * Math.sin(elapsed * 1.7);
  curveDot.setAttribute('cx', (14 + ct * 82).toFixed(1));
  curveDot.setAttribute('cy', (12 + Math.sin(elapsed * 1.7) * 2.5).toFixed(1));
});
`,
  },
  {
    slug: 'motion-exploded-layers',
    section: 'motion',
    group: 'flagship',
    titleZh: '图层堆栈 3D 爆炸拆解图',
    titleEn: '3D Exploded Layer Stack',
    summaryZh: 'OLED 暗黑等轴测 UI 四层堆栈，支持悬停与点击在垂直轴平滑爆炸展开，同步牵引角点对齐虚线与右侧工程标注。',
    summaryEn: 'Isometric 4-layer OLED UI stack smoothly exploding along vertical alignment rails with synchronized callout leader lines.',
    tags: ['旗舰压轴', '3D 动效', '设计工具'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '图层高亮色', labelEn: 'Layer Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'separation', labelZh: '展开高度', labelEn: 'Z Separation', type: 'range', defaultValue: 36, min: 16, max: 48, step: 2, unit: 'px' },
      { key: 'angle', labelZh: '旋转视角', labelEn: 'View Angle', type: 'range', defaultValue: 26, min: 10, max: 44, step: 1, unit: '°' },
    ],
    designNotes: {
      intentZh: '以等轴测建筑剖面直观拆解现代高光玻璃 UI 的四层光学结构：阴影基座、烟熏毛玻璃、矢量蓝图网格与顶层高光交互层。',
      intentEn: 'Dissects modern specular glass UI into Shadow Base, Frosted Surface, Vector Grid, and Specular UI layers.',
      useCasesZh: ['设计系统文档', '图形编辑器图层视图', '动效分层教学'],
      useCasesEn: ['Design system docs', 'Graphics editor layer inspector', 'Motion layering tutorials'],
      engineeringZh: ['高 DPI Canvas 精确投影四层带立体厚度的等轴测玻璃板、角点垂直虚线轨与右侧工程标注引线。'],
      engineeringEn: ['High-DPI Canvas renders extruded isometric glass slabs, vertical corner rails, and synchronized engineering leaders.'],
    },
    html: `
<div class="ex-stage" id="exStage">
  <canvas class="ex-canvas" id="exCanvas"></canvas>

  <!-- Right Side Engineering Callouts -->
  <div class="ex-labels" id="exLabels">
    <button class="ex-lbl-row" data-idx="3">
      <span class="el-num mono">04</span>
      <span class="el-text"><strong class="mono">SPECULAR UI</strong><em>Interactive Accent</em></span>
    </button>
    <button class="ex-lbl-row" data-idx="2">
      <span class="el-num mono">03</span>
      <span class="el-text"><strong class="mono">VECTOR GRID</strong><em>Blueprint Geometry</em></span>
    </button>
    <button class="ex-lbl-row" data-idx="1">
      <span class="el-num mono">02</span>
      <span class="el-text"><strong class="mono">FROSTED SURFACE</strong><em>Smoked Glass Slab</em></span>
    </button>
    <button class="ex-lbl-row" data-idx="0">
      <span class="el-num mono">01</span>
      <span class="el-text"><strong class="mono">SHADOW BASE</strong><em>Ambient Occlusion</em></span>
    </button>
  </div>
</div>`,
    css: `
.ex-stage {
  position: relative;
  width: 500px;
  height: 300px;
  border-radius: 18px;
  background: transparent;
  overflow: hidden;
  cursor: pointer;
}
[data-theme="light"] .ex-stage {
  background: radial-gradient(circle at 36% 50%, #eef5ff 0%, #f8fafc 65%);
  border: 1px solid rgba(15, 23, 42, 0.08);
}
.ex-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  z-index: 2;
}
.ex-labels {
  position: absolute;
  right: 18px;
  top: 72px;
  bottom: 72px;
  width: 156px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  z-index: 8;
}
.ex-lbl-row {
  border: none;
  background: transparent;
  padding: 2px 4px;
  display: flex;
  align-items: flex-start;
  gap: 7px;
  text-align: left;
  cursor: pointer;
  color: rgba(226, 232, 240, 0.68);
  transition: color 180ms ease, transform 180ms ease;
}
[data-theme="light"] .ex-lbl-row { color: #475569; }
.ex-lbl-row.active { color: #ffffff; transform: translateX(3px); }
[data-theme="light"] .ex-lbl-row.active { color: #0f172a; }
.el-num { font-size: 7.5px; color: var(--accent); font-weight: 700; margin-top: 1.5px; opacity: 0.9; }
.el-text { display: flex; flex-direction: column; gap: 1.5px; }
.el-text strong { font-size: 8.5px; font-weight: 700; letter-spacing: 0.06em; line-height: 1.1; }
.el-text em { font-style: normal; font-size: 7.2px; opacity: 0.56; line-height: 1.1; }
`,
    js: `
const exStage = document.getElementById('exStage');
const canvas = document.getElementById('exCanvas');
const ctx = canvas.getContext('2d');
const labelRows = Array.from(exStage.querySelectorAll('.ex-lbl-row'));
const idle = FORMA.createIdleController(exStage, 2300);

const W = 500, H = 300;
const DPR = Math.min(window.devicePixelRatio || 1, 2);
canvas.width = W * DPR;
canvas.height = H * DPR;

const CX = 172, CY = 152, HW = 86, HH = 56, SY = 0.54;
const labelYs = [214, 171, 128, 85]; // idx 0..3 -> bottom..top

let expanded = false;
let focusIdx = 3;
let hoverActive = false;
const factor = new FORMA.Spring(0.24, { stiffness: 170, damping: 20 });
const angSpring = new FORMA.Spring(26, { stiffness: 140, damping: 20 });

function setFocus(idx) {
  focusIdx = idx;
  labelRows.forEach((r) => r.classList.toggle('active', Number(r.dataset.idx) === idx));
}
setFocus(3);

exStage.addEventListener('pointerenter', () => {
  hoverActive = true;
  expanded = true;
  factor.set(1.0);
  idle.markInput();
});
exStage.addEventListener('pointerleave', () => {
  hoverActive = false;
});
exStage.addEventListener('pointermove', (e) => {
  const rect = exStage.getBoundingClientRect();
  const nx = (e.clientX - rect.left) / rect.width - 0.5;
  const ny = (e.clientY - rect.top) / rect.height;
  const baseAng = Number(FORMA.params.angle) || 26;
  angSpring.set(baseAng + nx * 14);
  if (!expanded) { expanded = true; factor.set(1.0); }
  const idx = FORMA.clamp(3 - Math.floor(ny * 4), 0, 3);
  setFocus(idx);
  idle.markInput();
});
exStage.addEventListener('click', () => {
  expanded = !expanded;
  factor.set(expanded ? 1.0 : 0.14);
  idle.markInput();
});
labelRows.forEach((r) => {
  r.addEventListener('pointerenter', () => { setFocus(Number(r.dataset.idx)); expanded = true; factor.set(1.0); idle.markInput(); });
  r.addEventListener('click', (e) => { e.stopPropagation(); setFocus(Number(r.dataset.idx)); expanded = true; factor.set(1.0); idle.markInput(); });
});

function project(lx, ly, dy, rad) {
  const cos = Math.cos(rad), sin = Math.sin(rad);
  return {
    x: CX + (lx * cos - ly * sin),
    y: CY + dy + (lx * sin + ly * cos) * SY,
  };
}

function drawRoundedIsoPlane(dy, rad, thickness, fillStyle, strokeStyle, lineWidth, isDashed, cbInside) {
  // Draw extruded thickness edge underneath the isometric plane
  if (thickness > 0) {
    ctx.save();
    ctx.translate(CX, CY + dy + thickness);
    ctx.scale(1, SY);
    ctx.rotate(rad);
    ctx.fillStyle = 'rgba(6, 12, 24, 0.82)';
    ctx.beginPath();
    ctx.roundRect(-HW, -HH, HW * 2, HH * 2, 15);
    ctx.fill();
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }

  ctx.save();
  ctx.translate(CX, CY + dy);
  ctx.scale(1, SY);
  ctx.rotate(rad);

  ctx.beginPath();
  ctx.roundRect(-HW, -HH, HW * 2, HH * 2, 15);
  ctx.fillStyle = fillStyle;
  ctx.fill();

  if (cbInside) {
    ctx.save();
    ctx.clip();
    cbInside();
    ctx.restore();
  }

  if (isDashed) ctx.setLineDash([4, 3]);
  ctx.strokeStyle = strokeStyle;
  ctx.lineWidth = lineWidth;
  ctx.beginPath();
  ctx.roundRect(-HW, -HH, HW * 2, HH * 2, 15);
  ctx.stroke();
  ctx.restore();
}

FORMA.createLoop(({ dt, elapsed }) => {
  const baseAng = Number(FORMA.params.angle) || 26;
  const sep = Number(FORMA.params.separation) || 36;
  const acc = FORMA.params.accent || '#38bdf8';

  if (idle.idle && !hoverActive) {
    // Smoothly breathe between compact stacked monolith and exploded isometric layers
    const wave = 0.54 + 0.44 * Math.sin(elapsed * 1.12 - 0.9);
    factor.set(wave);
    angSpring.set(baseAng + Math.sin(elapsed * 0.65) * 4.5);
    const autoFocus = 3 - Math.floor((elapsed * 0.65) % 4);
    if (autoFocus !== focusIdx) setFocus(autoFocus);
  }

  const f = FORMA.clamp(factor.step(dt), 0.06, 1.15);
  const deg = angSpring.step(dt);
  const rad = (deg * Math.PI) / 180;
  const dys = [0, 1, 2, 3].map((idx) => (1.5 - idx) * sep * f);

  ctx.save();
  ctx.scale(DPR, DPR);
  ctx.clearRect(0, 0, W, H);

  // Subtle radial ambient glow behind stack
  const amb = ctx.createRadialGradient(CX, CY + 6, 12, CX, CY + 6, 155);
  amb.addColorStop(0, 'rgba(14, 165, 233, 0.22)');
  amb.addColorStop(0.52, 'rgba(29, 78, 216, 0.07)');
  amb.addColorStop(1, 'rgba(14, 165, 233, 0)');
  ctx.fillStyle = amb;
  ctx.fillRect(0, 0, W, H);

  // Draw 4 vertical dashed alignment rails connecting corners of layer 0 and layer 3
  const railAlpha = FORMA.clamp((f - 0.12) * 1.35, 0, 0.72);
  if (railAlpha > 0.02) {
    const corners = [[-HW + 10, -HH + 10], [HW - 10, -HH + 10], [HW - 10, HH - 10], [-HW + 10, HH - 10]];
    ctx.save();
    ctx.strokeStyle = 'rgba(56, 189, 248,' + (0.36 * railAlpha).toFixed(2) + ')';
    ctx.lineWidth = 0.9;
    ctx.setLineDash([2.5, 2.5]);
    corners.forEach(([lx, ly]) => {
      const p0 = project(lx, ly, dys[0], rad);
      const p3 = project(lx, ly, dys[3], rad);
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p3.x, p3.y);
      ctx.stroke();
    });
    ctx.restore();
  }

  // Layer 01: SHADOW BASE
  {
    const hi = focusIdx === 0;
    const g = ctx.createRadialGradient(0, 0, 10, 0, 0, 96);
    g.addColorStop(0, 'rgba(14, 26, 48, 0.88)');
    g.addColorStop(1, 'rgba(5, 9, 18, 0.94)');
    drawRoundedIsoPlane(
      dys[0], rad, 3, g,
      hi ? '#7dd3fc' : 'rgba(100, 116, 139, 0.45)',
      hi ? 1.8 : 1.2, true, null
    );
  }

  // Layer 02: FROSTED SURFACE
  {
    const hi = focusIdx === 1;
    const g = ctx.createLinearGradient(-HW, -HH, HW, HH);
    g.addColorStop(0, 'rgba(26, 36, 56, 0.88)');
    g.addColorStop(1, 'rgba(11, 16, 28, 0.92)');
    drawRoundedIsoPlane(
      dys[1], rad, 5, g,
      hi ? '#7dd3fc' : 'rgba(148, 163, 184, 0.36)',
      hi ? 1.9 : 1.3, false,
      () => {
        // Diagonal smoked glass sheen
        const sh = ctx.createLinearGradient(-HW, -HH, HW * 0.6, HH * 0.6);
        sh.addColorStop(0, 'rgba(255, 255, 255, 0.14)');
        sh.addColorStop(0.5, 'rgba(56, 189, 248, 0.05)');
        sh.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = sh;
        ctx.fillRect(-HW, -HH, HW * 2, HH * 2);
      }
    );
  }

  // Layer 03: VECTOR GRID
  {
    const hi = focusIdx === 2;
    drawRoundedIsoPlane(
      dys[2], rad, 3,
      'rgba(14, 165, 233, 0.10)',
      hi ? '#bae6fd' : 'rgba(56, 189, 248, 0.56)',
      hi ? 1.9 : 1.35, false,
      () => {
        ctx.strokeStyle = hi ? 'rgba(125, 211, 252, 0.45)' : 'rgba(56, 189, 248, 0.28)';
        ctx.lineWidth = 1;
        for (let gx = -HW + 24; gx < HW; gx += 28) {
          ctx.beginPath(); ctx.moveTo(gx, -HH); ctx.lineTo(gx, HH); ctx.stroke();
        }
        for (let gy = -HH + 22; gy < HH; gy += 28) {
          ctx.beginPath(); ctx.moveTo(-HW, gy); ctx.lineTo(HW, gy); ctx.stroke();
        }
        // Subtle vector crosshairs
        ctx.strokeStyle = 'rgba(186, 230, 253, 0.48)';
        ctx.beginPath();
        ctx.moveTo(-8, 0); ctx.lineTo(8, 0);
        ctx.moveTo(0, -8); ctx.lineTo(0, 8);
        ctx.stroke();
      }
    );
  }

  // Layer 04: SPECULAR UI (Top interactive glass layer)
  {
    const hi = focusIdx === 3;
    const g = ctx.createLinearGradient(-HW, -HH, HW, HH);
    g.addColorStop(0, 'rgba(34, 52, 86, 0.88)');
    g.addColorStop(0.58, 'rgba(15, 25, 46, 0.92)');
    g.addColorStop(1, 'rgba(14, 165, 233, 0.26)');
    drawRoundedIsoPlane(
      dys[3], rad, 5.5, g,
      hi ? '#bae6fd' : 'rgba(147, 197, 253, 0.68)',
      hi ? 2.1 : 1.6, false,
      () => {
        // Specular sweeping catchlight band
        const sweep = Math.sin(elapsed * 1.1) * 60;
        const sg = ctx.createLinearGradient(-HW + sweep, -HH, -HW + 75 + sweep, HH);
        sg.addColorStop(0, 'rgba(255,255,255,0)');
        sg.addColorStop(0.5, 'rgba(224,242,254,0.18)');
        sg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = sg;
        ctx.fillRect(-HW, -HH, HW * 2, HH * 2);

        // Top UI header bar
        ctx.fillStyle = acc;
        ctx.beginPath(); ctx.arc(-HW + 18, -HH + 16, 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(241, 245, 249, 0.88)';
        ctx.beginPath(); ctx.roundRect(-HW + 28, -HH + 13.5, 58, 5, 3); ctx.fill();
        ctx.fillStyle = 'rgba(148, 163, 184, 0.35)';
        ctx.beginPath(); ctx.roundRect(HW - 38, -HH + 13.5, 24, 5, 3); ctx.fill();

        // Left chart panel + live glowing sparkline
        ctx.fillStyle = 'rgba(6, 12, 24, 0.62)';
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.roundRect(-HW + 13, -HH + 28, 86, 70, 8); ctx.fill(); ctx.stroke();

        const sy1 = 6 + Math.sin(elapsed * 2.4) * 5;
        const sy2 = 16 + Math.cos(elapsed * 2.4) * 5;
        const sy3 = 2 + Math.sin(elapsed * 2.8 + 1) * 5;
        const sy4 = 5 + Math.cos(elapsed * 2.2) * 4;
        ctx.strokeStyle = acc;
        ctx.lineWidth = 2.6;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(-HW + 22, 8);
        ctx.lineTo(-HW + 40, sy1);
        ctx.lineTo(-HW + 58, sy2);
        ctx.lineTo(-HW + 76, sy3);
        ctx.lineTo(-HW + 90, sy4);
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(-HW + 90, sy4, 3.2, 0, Math.PI * 2); ctx.fill();

        // Right mini tile + glowing cyan CTA button
        ctx.fillStyle = 'rgba(148, 163, 184, 0.16)';
        ctx.beginPath(); ctx.roundRect(22, -HH + 28, 52, 36, 7); ctx.fill();
        const ctaG = ctx.createLinearGradient(22, 16, 74, 42);
        ctaG.addColorStop(0, '#38bdf8');
        ctaG.addColorStop(1, '#2563eb');
        ctx.fillStyle = ctaG;
        ctx.beginPath(); ctx.roundRect(22, 14, 52, 28, 7); ctx.fill();
      }
    );
  }

  // Draw crisp horizontal callout leaders from each layer's right-most edge to right labels
  [0, 1, 2, 3].forEach((idx) => {
    const anchor = project(HW, 0, dys[idx], rad);
    const ly = labelYs[idx];
    const elbowX = 296;
    const endX = 320;
    const isAct = idx === focusIdx;

    ctx.save();
    if (isAct) {
      ctx.shadowColor = 'rgba(56, 189, 248, 0.85)';
      ctx.shadowBlur = 7;
    }
    ctx.strokeStyle = isAct ? acc : 'rgba(148, 163, 184, 0.28)';
    ctx.lineWidth = isAct ? 1.45 : 0.95;
    ctx.beginPath();
    ctx.moveTo(anchor.x, anchor.y);
    ctx.lineTo(elbowX, ly);
    ctx.lineTo(endX, ly);
    ctx.stroke();

    ctx.fillStyle = isAct ? '#ffffff' : acc;
    ctx.globalAlpha = isAct ? 1 : 0.62;
    ctx.beginPath();
    ctx.arc(anchor.x, anchor.y, isAct ? 3.0 : 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  ctx.restore();
});
`,
  },
  {
    slug: 'motion-specular-command',
    section: 'motion',
    group: 'flagship',
    titleZh: '光学高光指令栏',
    titleEn: 'Specular Light Command Bar',
    summaryZh: '极简 OLED 黑曜石 ⌘K 悬浮指令胶囊，冰蓝高光点光源环绕 1px 金属描边匀速扫光，联动底部实时管线状态条。',
    summaryEn: 'Minimal OLED obsidian Cmd+K pill with an orbiting ice-blue specular perimeter beam and live synced pipeline status bar.',
    tags: ['旗舰压轴', '暗黑质感', 'AI 交互'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '光束强调色', labelEn: 'Beam Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'beamIntensity', labelZh: '高光强度', labelEn: 'Beam Intensity', type: 'range', defaultValue: 0.95, min: 0.3, max: 1.4, step: 0.05 },
      { key: 'autoSelect', labelZh: '自动巡航', labelEn: 'Auto Patrol', type: 'toggle', defaultValue: true },
    ],
    designNotes: {
      intentZh: '以极度克制的单胶囊搜索指令栏与悬浮微状态条，凸显点光源沿圆角边框滑行时产生的锋利金属高光。',
      intentEn: 'Distills command launch UX to a single obsidian pill and status strip so the orbiting 1px specular rim catchlight shines.',
      useCasesZh: ['AI 快捷指令入口', '产品官网英雄区搜索栏', '开发者工具命令中心'],
      useCasesEn: ['AI command launchers', 'Hero search pills', 'Developer command palettes'],
      engineeringZh: ['高 DPI Canvas 绘制点阵微光、定向体积光晕与精确贴合圆角路径的 1px 锋利镜面高光扫边。'],
      engineeringEn: ['High-DPI Canvas couples directional ambient bloom and a razor-sharp perimeter catchlight synced to the obsidian Cmd+K pill.'],
    },
    html: `
<div class="cmd-stage" id="cmdStage">
  <canvas class="cmd-canvas" id="cmdCanvas"></canvas>
  <div class="cmd-stack">
    <button class="cmd-pill" id="cmdPill" type="button">
      <div class="cmd-rim" id="cmdRim"></div>
      <div class="cmd-inner">
        <svg class="cmd-search" viewBox="0 0 20 20" width="16" height="16">
          <circle cx="9" cy="9" r="5.5" fill="none" stroke="currentColor" stroke-width="1.75"/>
          <path d="M13.2 13.2L17 17" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>
        </svg>
        <div class="cmd-text-wrap">
          <span class="cmd-query" id="cmdQuery">Deploy Shaders</span>
          <span class="cmd-caret"></span>
        </div>
        <kbd class="cmd-kbd mono">⌘ K</kbd>
      </div>
    </button>

    <button class="cmd-status" id="cmdStatus" type="button">
      <i class="st-orb"></i>
      <span class="st-txt mono" id="stTxt">GPU Pipeline · Ready</span>
    </button>
  </div>
</div>`,
    css: `
.cmd-stage {
  position: relative;
  width: 500px;
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 18px;
  overflow: hidden;
}
[data-theme="light"] .cmd-stage {
  background-color: #f8fafc;
}
.cmd-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 2;
}
.cmd-stack {
  position: relative;
  z-index: 4;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 11px;
}
.cmd-pill {
  position: relative;
  width: 368px;
  height: 56px;
  padding: 1.4px;
  border: none;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.08);
  box-shadow: 0 24px 54px rgba(0, 0, 0, 0.76);
  cursor: pointer;
  overflow: hidden;
  will-change: transform;
}
[data-theme="light"] .cmd-pill {
  background: rgba(15, 23, 42, 0.12);
  box-shadow: 0 18px 40px rgba(15, 23, 42, 0.14);
}
.cmd-rim {
  position: absolute;
  inset: 0;
  border-radius: 16px;
  background: radial-gradient(128px circle at var(--lx, 75%) var(--ly, 0%), #ffffff 0%, var(--accent) 28%, transparent 72%);
  pointer-events: none;
}
.cmd-inner {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 100%;
  border-radius: 14.6px;
  padding: 0 15px 0 17px;
  background: linear-gradient(180deg, #10141e 0%, #090b11 100%);
  display: flex;
  align-items: center;
  gap: 12px;
  color: #f1f5f9;
}
[data-theme="light"] .cmd-inner {
  background: linear-gradient(180deg, #ffffff, #f8fafc);
  color: #0f172a;
}
.cmd-inner::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: radial-gradient(165px circle at var(--lx, 75%) var(--ly, 0%), rgba(56, 189, 248, 0.16), transparent 66%);
  pointer-events: none;
}
.cmd-search { flex-shrink: 0; position: relative; z-index: 2; color: rgba(203, 213, 225, 0.72); }
[data-theme="light"] .cmd-search { color: #64748b; }
.cmd-text-wrap {
  position: relative;
  z-index: 2;
  flex: 1;
  display: flex;
  align-items: center;
  gap: 3px;
  text-align: left;
}
.cmd-query {
  font-size: 14.5px;
  font-weight: 600;
  letter-spacing: -0.015em;
}
.cmd-caret {
  width: 1.6px;
  height: 15px;
  background: var(--accent);
  border-radius: 1px;
  animation: cmdBlink 1.05s steps(2) infinite;
}
@keyframes cmdBlink { 0%, 100% { opacity: 0.92; } 50% { opacity: 0; } }
.cmd-kbd {
  position: relative;
  z-index: 2;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.08em;
  padding: 4px 9px;
  border-radius: 7px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: rgba(226, 232, 240, 0.72);
}
[data-theme="light"] .cmd-kbd {
  background: rgba(15, 23, 42, 0.05);
  border-color: rgba(15, 23, 42, 0.1);
  color: #475569;
}
.cmd-status {
  position: relative;
  width: 312px;
  height: 35px;
  padding: 0 14px;
  border-radius: 10px;
  background: rgba(11, 14, 21, 0.90);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.52);
  display: flex;
  align-items: center;
  gap: 9px;
  cursor: pointer;
  color: rgba(148, 163, 184, 0.88);
  overflow: hidden;
}
.cmd-status::before {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(140px circle at var(--slx, 50%) var(--sly, 0%), rgba(56, 189, 248, 0.14), transparent 68%);
  pointer-events: none;
}
[data-theme="light"] .cmd-status {
  background: rgba(255, 255, 255, 0.90);
  border-color: rgba(15, 23, 42, 0.09);
  color: #475569;
  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.08);
}
.st-orb {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #e0f2fe;
  box-shadow: 0 0 9px 2px var(--accent);
  display: block;
  flex-shrink: 0;
  position: relative;
  z-index: 2;
}
.st-txt {
  font-size: 10px;
  letter-spacing: 0.03em;
  position: relative;
  z-index: 2;
}
`,
    js: `
const cmdStage = document.getElementById('cmdStage');
const canvas = document.getElementById('cmdCanvas');
const ctx = canvas.getContext('2d');
const pill = document.getElementById('cmdPill');
const rim = document.getElementById('cmdRim');
const statusBtn = document.getElementById('cmdStatus');
const queryEl = document.getElementById('cmdQuery');
const stTxt = document.getElementById('stTxt');
const idle = FORMA.createIdleController(cmdStage, 2400);

const W = 500, H = 300;
const DPR = Math.min(window.devicePixelRatio || 1, 2);
canvas.width = W * DPR;
canvas.height = H * DPR;

const commands = [
  { q: 'Deploy Shaders', st: 'GPU Pipeline · Ready' },
  { q: 'Sync Optics', st: 'Optical SDF · 1.52 IOR' },
  { q: 'Compile Spring', st: 'Physics Kernel · 60fps' },
  { q: 'Export Retina', st: 'Metal 2.0 · Zero Jank' },
];
let activeIdx = 0;
let flashPulse = 0;
const lxSpring = new FORMA.Spring(310, { stiffness: 150, damping: 20 });
const lySpring = new FORMA.Spring(116, { stiffness: 150, damping: 20 });
const pressScale = new FORMA.Spring(1, { stiffness: 360, damping: 21 });

function setCommand(idx) {
  activeIdx = idx % commands.length;
  queryEl.textContent = commands[activeIdx].q;
  stTxt.textContent = commands[activeIdx].st;
}
setCommand(0);

function triggerNext() {
  setCommand(activeIdx + 1);
  pressScale.impulse(-0.65);
  flashPulse = 1.0;
  idle.markInput();
}
pill.addEventListener('click', triggerNext);
statusBtn.addEventListener('click', triggerNext);
cmdStage.addEventListener('pointerdown', (e) => {
  if (!e.target.closest('button')) triggerNext();
});

cmdStage.addEventListener('pointermove', (e) => {
  const r = cmdStage.getBoundingClientRect();
  lxSpring.set(((e.clientX - r.left) / r.width) * W);
  lySpring.set(((e.clientY - r.top) / r.height) * H);
  idle.markInput();
});

let switchTimer = 0;
FORMA.createLoop(({ dt, elapsed }) => {
  flashPulse = Math.max(0, flashPulse - dt * 2.2);
  const intensity = Number(FORMA.params.beamIntensity) ?? 0.95;
  const isLight = FORMA.theme === 'light';
  rim.style.opacity = String(FORMA.clamp(intensity + flashPulse * 0.25, 0.25, 1));

  const sr = cmdStage.getBoundingClientRect();
  const pr = pill.getBoundingClientRect();
  const stR = statusBtn.getBoundingClientRect();
  const px0 = ((pr.left - sr.left) / sr.width) * W;
  const py0 = ((pr.top - sr.top) / sr.height) * H;
  const pw = (pr.width / sr.width) * W;
  const ph = (pr.height / sr.height) * H;
  const pcx = px0 + pw * 0.5;
  const pcy = py0 + ph * 0.5;

  if (idle.idle) {
    const theta = elapsed * 1.25 - 0.85;
    lxSpring.set(pcx + Math.cos(theta) * (pw * 0.52));
    lySpring.set(pcy + Math.sin(theta) * (ph * 0.64));
    if (FORMA.params.autoSelect !== false) {
      switchTimer += dt;
      if (switchTimer > 1.75) {
        switchTimer = 0;
        setCommand(activeIdx + 1);
      }
    }
  } else {
    switchTimer = 0;
  }

  const gx = lxSpring.step(dt);
  const gy = lySpring.step(dt);
  const sc = pressScale.step(dt);

  pill.style.transform = 'scale(' + sc.toFixed(3) + ')';
  pill.style.setProperty('--lx', ((gx - px0) * (pr.width / pw)).toFixed(1) + 'px');
  pill.style.setProperty('--ly', ((gy - py0) * (pr.height / ph)).toFixed(1) + 'px');
  statusBtn.style.setProperty('--slx', (gx - ((stR.left - sr.left) / sr.width) * W).toFixed(1) + 'px');
  statusBtn.style.setProperty('--sly', (gy - ((stR.top - sr.top) / sr.height) * H).toFixed(1) + 'px');

  // Render dot matrix + volumetric specular spotlight + click shockwave halo on Canvas
  ctx.save();
  ctx.scale(DPR, DPR);
  ctx.clearRect(0, 0, W, H);

  for (let dx = 12; dx < W; dx += 18) {
    for (let dy = 12; dy < H; dy += 18) {
      const dist = Math.hypot(dx - gx, dy - gy);
      let r = 0.85;
      if (dist < 135) {
        const inf = 1 - dist / 135;
        r = 0.85 + inf * 0.85;
        ctx.fillStyle = 'rgba(56, 189, 248,' + FORMA.clamp((0.12 + inf * 0.42) * intensity, 0, 0.85).toFixed(2) + ')';
      } else {
        ctx.fillStyle = isLight ? 'rgba(15, 23, 42, 0.10)' : 'rgba(148, 163, 184, 0.11)';
      }
      ctx.beginPath();
      ctx.arc(dx, dy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Volumetric specular bloom centered at orbiting point light
  const bloomR = 118 + flashPulse * 45;
  const bloom = ctx.createRadialGradient(gx, gy, 2, gx, gy, bloomR);
  bloom.addColorStop(0, 'rgba(186, 230, 253,' + FORMA.clamp((0.30 + flashPulse * 0.25) * intensity, 0, 0.72).toFixed(2) + ')');
  bloom.addColorStop(0.38, 'rgba(56, 189, 248,' + FORMA.clamp((0.16 + flashPulse * 0.16) * intensity, 0, 0.48).toFixed(2) + ')');
  bloom.addColorStop(1, 'rgba(14, 165, 233, 0)');
  ctx.fillStyle = bloom;
  ctx.beginPath();
  ctx.arc(gx, gy, bloomR, 0, Math.PI * 2);
  ctx.fill();

  // Subtle horizontal specular flare line when beam kisses top/bottom edge
  if (Math.abs(gy - py0) < 28 || Math.abs(gy - (py0 + ph)) < 28) {
    const edgeY = Math.abs(gy - py0) < Math.abs(gy - (py0 + ph)) ? py0 : py0 + ph;
    const flare = ctx.createLinearGradient(gx - 70, edgeY, gx + 70, edgeY);
    flare.addColorStop(0, 'rgba(56, 189, 248, 0)');
    flare.addColorStop(0.5, 'rgba(224, 242, 254,' + (0.68 * intensity).toFixed(2) + ')');
    flare.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.strokeStyle = flare;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(FORMA.clamp(gx - 70, px0 + 14, px0 + pw - 14), edgeY);
    ctx.lineTo(FORMA.clamp(gx + 70, px0 + 14, px0 + pw - 14), edgeY);
    ctx.stroke();
  }

  ctx.restore();
});
`,
  },
  {
    slug: 'motion-specular-bento',
    section: 'motion',
    group: 'flagship',
    titleZh: '暗夜聚光网格 Bento 卡片组',
    titleEn: 'Obsidian Spotlight Bento Grid',
    summaryZh: 'OLED 纯黑非对称 2×2 精密仪表 Bento 网格，顺时针冰蓝点光源实时擦亮 1px 金属描边并驱动四组微可视化仪表。',
    summaryEn: 'Asymmetric 2x2 OLED instrument bento with a clockwise ice-blue specular light illuminating 1px metallic borders and live micro-visualizations.',
    tags: ['旗舰压轴', '暗黑质感', '卡片'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '聚光色调', labelEn: 'Spotlight Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'spotRadius', labelZh: '聚光半径', labelEn: 'Spot Radius', type: 'range', defaultValue: 165, min: 90, max: 260, step: 10, unit: 'px' },
      { key: 'spotIntensity', labelZh: '光照强度', labelEn: 'Intensity', type: 'range', defaultValue: 0.92, min: 0.3, max: 1.2, step: 0.05 },
    ],
    designNotes: {
      intentZh: '在纯黑 OLED 舞台上构建非对称 2×2 硬件仪表矩阵：稳定性折线、六边形着色器核心、10 格 Metal 2.0 LED 阵与双通道谐波示波器。',
      intentEn: 'Combines stability sparkline, hexagonal Shader Core, 10-cell Metal 2.0 LED meter, and dual-trace harmonic oscilloscope under one specular light.',
      useCasesZh: ['旗舰硬件规格仪表板', '暗夜特性矩阵 Bento', '实时渲染管线监控'],
      useCasesEn: ['Flagship hardware spec boards', 'Dark feature Bento grids', 'Real-time render pipeline telemetry'],
      engineeringZh: ['四张非对称卡片共享统一光源坐标，实时同步 1px 边缘镜面反光、垂直拉丝微纹理与 60fps 示波器波形。'],
      engineeringEn: ['Shares one specular coordinate across 4 asymmetric tiles for synchronized 1px metallic rim catchlights and 60fps scopes.'],
    },
    html: `
<div class="bento-stage" id="bentoStage">
  <canvas class="bento-bg-cv" id="bentoBgCv"></canvas>
  <div class="bento-grid" id="bentoGrid">
    <!-- Row 1: Wide Left (58%) + Narrow Right (42%) -->
    <div class="b-card b-tl">
      <div class="b-in">
        <div class="b-head mono">
          <span class="b-title"><i class="b-dot"></i>RENDER STABILITY</span>
          <span class="b-tag-cyan">SLA · LIVE</span>
        </div>
        <div class="b-mid-tl">
          <strong class="b-pct mono" id="bPct">99.98%</strong>
          <svg class="b-spark" viewBox="0 0 92 28" width="92" height="28">
            <path id="bSparkPath" d="M 2 14 Q 20 8, 38 14 T 90 13" fill="none" stroke="var(--accent)" stroke-width="1.7" stroke-linecap="round"/>
          </svg>
        </div>
        <span class="b-foot">Deterministic 60fps pipeline</span>
      </div>
    </div>

    <div class="b-card b-tr">
      <div class="b-in b-in-center">
        <div class="b-hex-ring">
          <svg class="b-hex-svg" id="bHexSvg" viewBox="0 0 40 40" width="34" height="34">
            <polygon points="20,4 33,11.5 33,28.5 20,36 7,28.5 7,11.5" fill="rgba(56,189,248,0.14)" stroke="#bae6fd" stroke-width="1.65" stroke-linejoin="round"/>
            <path d="M20 4V20M20 20L33 11.5M20 20L7 11.5M20 20V36" stroke="var(--accent)" stroke-width="1.2" opacity="0.88"/>
            <circle cx="20" cy="20" r="2.7" fill="#ffffff"/>
          </svg>
        </div>
        <strong class="b-core-name">Shader Core</strong>
        <span class="b-core-sub mono">GLSL · 120 HZ</span>
      </div>
    </div>

    <!-- Row 2: Narrow Left (42%) + Wide Right (58%) -->
    <div class="b-card b-bl">
      <div class="b-in">
        <div class="b-head mono">
          <span class="b-pill">GPU ACCEL</span>
          <span class="b-ms" id="bMs">0.42ms</span>
        </div>
        <strong class="b-metal">METAL 2.0</strong>
        <div class="b-leds" id="bLeds">
          <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
        </div>
      </div>
    </div>

    <div class="b-card b-br">
      <div class="b-in">
        <div class="b-head mono">
          <span class="b-title">HARMONIC FIELD</span>
          <span class="b-hz" id="bHz">60.0 HZ</span>
        </div>
        <svg class="b-osc" viewBox="0 0 236 58" width="236" height="58">
          <defs>
            <linearGradient id="oscArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.34"/>
              <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <path id="oscFill" fill="url(#oscArea)" d=""/>
          <path id="oscWaveB" fill="none" stroke="rgba(59,130,246,0.55)" stroke-width="1.35" stroke-linecap="round" d=""/>
          <path id="oscWaveA" fill="none" stroke="#e0f2fe" stroke-width="1.9" stroke-linecap="round" d=""/>
        </svg>
        <span class="b-foot mono">PHASE LOCKED · LOW JITTER</span>
      </div>
    </div>
  </div>
</div>`,
    css: `
.bento-stage {
  position: relative;
  width: 500px;
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 18px;
  overflow: hidden;
}
[data-theme="light"] .bento-stage {
  background-color: #f4f7fb;
}
.bento-bg-cv {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}
.bento-grid {
  position: relative;
  z-index: 3;
  width: 454px;
  height: 264px;
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  grid-template-rows: 1fr 1fr;
  gap: 9px;
  --spot-r: 175px;
  --spot-a: 0.94;
}
.b-tl { grid-column: span 7; }
.b-tr { grid-column: span 5; }
.b-bl { grid-column: span 5; }
.b-br { grid-column: span 7; }

.b-card {
  position: relative;
  border-radius: 15px;
  padding: 1.15px;
  background: radial-gradient(var(--spot-r) circle at var(--mx, 50%) var(--my, 50%), #ffffff 0%, #7dd3fc 16%, var(--accent) 30%, rgba(148, 163, 184, 0.16) 58%, rgba(148, 163, 184, 0.08) 100%);
  cursor: pointer;
  transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
}
[data-theme="light"] .b-card {
  background: radial-gradient(var(--spot-r) circle at var(--mx, 50%) var(--my, 50%), var(--accent) 0%, rgba(15, 23, 42, 0.14) 55%, rgba(15, 23, 42, 0.08) 100%);
}
.b-card:active { transform: scale(0.985); }
.b-in {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 13.8px;
  background:
    repeating-linear-gradient(90deg, rgba(255,255,255,0.014) 0 1px, transparent 1px 4px),
    linear-gradient(165deg, #0b0f18 0%, #05070c 100%);
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  color: #f1f5f9;
}
[data-theme="light"] .b-in {
  background: linear-gradient(165deg, #ffffff 0%, #f5f9ff 100%);
  color: #0f172a;
}
.b-in::before {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(var(--spot-r) circle at var(--mx, 50%) var(--my, 50%), rgba(56, 189, 248, 0.25), rgba(56, 189, 248, 0.06) 46%, transparent 72%);
  opacity: var(--spot-a);
  pointer-events: none;
}
.b-in > * { position: relative; z-index: 2; }
.b-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 7.4px;
  letter-spacing: 0.08em;
  color: rgba(148, 163, 184, 0.8);
}
.b-title { display: inline-flex; align-items: center; gap: 5px; }
.b-dot { width: 5px; height: 5px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 7px var(--accent); display: inline-block; }
.b-tag-cyan { color: var(--accent); font-weight: 700; }
.b-mid-tl { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.b-pct { font-size: 28px; font-weight: 700; letter-spacing: -0.035em; line-height: 1; }
.b-spark { width: 84px; height: 26px; flex-shrink: 0; opacity: 0.94; }
.b-foot { font-size: 7.6px; color: rgba(148, 163, 184, 0.64); letter-spacing: 0.03em; }

.b-in-center { align-items: center; justify-content: center; gap: 4.5px; text-align: center; }
.b-hex-ring {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(56, 189, 248, 0.24), rgba(15, 23, 42, 0.42) 70%);
  border: 1px solid rgba(56, 189, 248, 0.38);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 22px rgba(56, 189, 248, 0.26);
  margin-bottom: 2px;
}
.b-hex-svg { filter: drop-shadow(0 0 7px rgba(56, 189, 248, 0.72)); will-change: transform; }
.b-core-name { font-size: 11.5px; font-weight: 700; letter-spacing: -0.01em; }
.b-core-sub { font-size: 7.2px; letter-spacing: 0.08em; color: rgba(148, 163, 184, 0.7); }

.b-pill {
  padding: 2px 7.5px;
  border-radius: 99px;
  background: rgba(56, 189, 248, 0.14);
  border: 1px solid rgba(56, 189, 248, 0.3);
  color: var(--accent);
  font-weight: 700;
  font-size: 6.9px;
}
.b-ms { color: rgba(148, 163, 184, 0.74); }
.b-metal { font-size: 19px; font-weight: 700; letter-spacing: 0.02em; }
.b-leds { display: grid; grid-template-columns: repeat(10, 1fr); gap: 3.5px; }
.b-leds i {
  height: 8px;
  border-radius: 2px;
  background: rgba(148, 163, 184, 0.16);
  display: block;
  transition: background 120ms ease, box-shadow 120ms ease;
}
.b-leds i.on {
  background: var(--accent);
  box-shadow: 0 0 8px rgba(56, 189, 248, 0.72);
}

.b-hz { color: rgba(226, 232, 240, 0.88); font-weight: 600; }
[data-theme="light"] .b-hz { color: #0f172a; }
.b-osc { width: 100%; height: 56px; display: block; }
`,
    js: `
const bentoStage = document.getElementById('bentoStage');
const bgCv = document.getElementById('bentoBgCv');
const bgCtx = bgCv.getContext('2d');
const grid = document.getElementById('bentoGrid');
const cards = Array.from(grid.querySelectorAll('.b-card'));
const bPct = document.getElementById('bPct');
const bMs = document.getElementById('bMs');
const bHz = document.getElementById('bHz');
const bSparkPath = document.getElementById('bSparkPath');
const bHexSvg = document.getElementById('bHexSvg');
const leds = Array.from(document.getElementById('bLeds').children);
const oscWaveA = document.getElementById('oscWaveA');
const oscWaveB = document.getElementById('oscWaveB');
const oscFill = document.getElementById('oscFill');
const idle = FORMA.createIdleController(bentoStage, 2200);

const W = 500, H = 300;
const DPR = Math.min(window.devicePixelRatio || 1, 2);
bgCv.width = W * DPR;
bgCv.height = H * DPR;

const lx = new FORMA.Spring(227, { stiffness: 170, damping: 21 });
const ly = new FORMA.Spring(132, { stiffness: 170, damping: 21 });
const surge = new FORMA.Spring(0, { stiffness: 180, damping: 16 });
let hexRot = 0;

function syncParams() {
  grid.style.setProperty('--spot-r', (FORMA.params.spotRadius || 175) + 'px');
  grid.style.setProperty('--spot-a', String(FORMA.params.spotIntensity ?? 0.94));
}
syncParams();
FORMA.onUpdate(syncParams);

bentoStage.addEventListener('pointermove', (e) => {
  const rect = grid.getBoundingClientRect();
  lx.set(e.clientX - rect.left);
  ly.set(e.clientY - rect.top);
  idle.markInput();
});
bentoStage.addEventListener('pointerdown', (e) => {
  const rect = grid.getBoundingClientRect();
  lx.set(e.clientX - rect.left);
  ly.set(e.clientY - rect.top);
  surge.set(1.0);
  surge.impulse(2.4);
  idle.markInput();
});
window.addEventListener('pointerup', () => surge.set(0));

FORMA.createLoop(({ dt, elapsed }) => {
  const rect = grid.getBoundingClientRect();
  const stRect = bentoStage.getBoundingClientRect();
  if (idle.idle) {
    const ang = elapsed * 1.05 - 0.45;
    lx.set(rect.width * (0.5 + 0.36 * Math.cos(ang)));
    ly.set(rect.height * (0.5 + 0.34 * Math.sin(ang)));
  }
  const gx = lx.step(dt);
  const gy = ly.step(dt);
  const sg = FORMA.clamp(surge.step(dt), 0, 1.4);

  const baseR = Number(FORMA.params.spotRadius) || 175;
  grid.style.setProperty('--spot-r', (baseR + sg * 85).toFixed(0) + 'px');
  grid.style.setProperty('--spot-a', String(FORMA.clamp((FORMA.params.spotIntensity ?? 0.94) + sg * 0.25, 0.2, 1)));

  cards.forEach((c) => {
    const cr = c.getBoundingClientRect();
    c.style.setProperty('--mx', (gx - (cr.left - rect.left)).toFixed(1) + 'px');
    c.style.setProperty('--my', (gy - (cr.top - rect.top)).toFixed(1) + 'px');
  });

  // Render subtle ambient dot grid + spotlight back-bloom on Canvas
  const sx = ((gx + (rect.left - stRect.left)) / stRect.width) * W;
  const sy = ((gy + (rect.top - stRect.top)) / stRect.height) * H;
  bgCtx.save();
  bgCtx.scale(DPR, DPR);
  bgCtx.clearRect(0, 0, W, H);
  const isLight = FORMA.theme === 'light';
  for (let dx = 10; dx < W; dx += 18) {
    for (let dy = 10; dy < H; dy += 18) {
      const dist = Math.hypot(dx - sx, dy - sy);
      bgCtx.fillStyle = dist < 140
        ? 'rgba(56, 189, 248,' + (0.08 + (1 - dist / 140) * 0.24).toFixed(2) + ')'
        : (isLight ? 'rgba(15, 23, 42, 0.08)' : 'rgba(148, 163, 184, 0.08)');
      bgCtx.beginPath();
      bgCtx.arc(dx, dy, 0.85, 0, Math.PI * 2);
      bgCtx.fill();
    }
  }
  const amb = bgCtx.createRadialGradient(sx, sy, 8, sx, sy, 155 + sg * 50);
  amb.addColorStop(0, 'rgba(56, 189, 248,' + (0.18 + sg * 0.22).toFixed(2) + ')');
  amb.addColorStop(1, 'rgba(56, 189, 248, 0)');
  bgCtx.fillStyle = amb;
  bgCtx.fillRect(0, 0, W, H);
  bgCtx.restore();

  // Top-left sparkline & SLA readout
  bPct.textContent = (99.97 + Math.sin(elapsed * 0.9) * 0.01 + sg * 0.01).toFixed(2) + '%';
  let sp = '';
  for (let i = 0; i <= 16; i++) {
    const t = i / 16;
    const y = 14 + Math.sin(t * Math.PI * 2.4 - elapsed * 2.4) * (3.6 + sg * 3.5);
    sp += (i === 0 ? 'M' : 'L') + (2 + t * 88).toFixed(1) + ' ' + y.toFixed(1) + ' ';
  }
  bSparkPath.setAttribute('d', sp);

  // Top-right hexagonal Shader Core rotation & pulse
  hexRot += dt * (18 + sg * 140);
  bHexSvg.style.transform = 'scale(' + (1 + Math.sin(elapsed * 2.4) * 0.05 + sg * 0.14).toFixed(3) + ') rotate(' + (Math.sin(elapsed * 0.9) * 10 + hexRot * 0.25).toFixed(1) + 'deg)';

  // Bottom-left 10-cell ice-blue LED bar
  const litCount = Math.min(10, Math.round(7.8 + Math.sin(elapsed * 2.6) * 1.2 + sg * 2.6));
  leds.forEach((led, idx) => led.classList.toggle('on', idx < litCount));
  bMs.textContent = (0.41 + Math.cos(elapsed * 2.0) * 0.03 - sg * 0.08).toFixed(2) + 'ms';
  bHz.textContent = (60.0 + sg * 60.0).toFixed(1) + ' HZ';

  // Bottom-right dual-trace harmonic sine oscilloscope
  let da = '', db = '';
  for (let i = 0; i <= 48; i++) {
    const t = i / 48;
    const x = 4 + t * 228;
    const env = Math.exp(-Math.pow((t - 0.54) / 0.25, 2));
    const amp = 1 + sg * 0.42;
    const ya = 34 - (Math.sin(t * Math.PI * 5.2 - elapsed * (4.1 + sg * 3)) * 17 * amp * (0.35 + 0.65 * env) + env * 7);
    const yb = 34 - Math.sin(t * Math.PI * 4.2 - elapsed * 3.0 + 1.1) * 11.5 * amp * (0.4 + 0.6 * Math.sin(t * Math.PI));
    da += (i === 0 ? 'M' : 'L') + x.toFixed(1) + ' ' + ya.toFixed(1) + ' ';
    db += (i === 0 ? 'M' : 'L') + x.toFixed(1) + ' ' + yb.toFixed(1) + ' ';
  }
  oscWaveA.setAttribute('d', da);
  oscWaveB.setAttribute('d', db);
  oscFill.setAttribute('d', da + 'L 232 58 L 4 58 Z');
});
`,
  },
  {
    slug: 'motion-titanium-card',
    section: 'motion',
    group: 'flagship',
    titleZh: '拉丝钛金属 3D 通行卡',
    titleEn: 'Brushed Titanium 3D Card',
    summaryZh: '浅色纯净工作台上的银白拉丝钛金属 3D 通行卡，随视角倾转呈现丝滑各向异性斜向金属扫光与激光蚀刻芯片。',
    summaryEn: 'Silver-alabaster horizontally brushed titanium 3D studio pass with anisotropic specular sweep and etched EMV chip.',
    tags: ['旗舰压轴', '3D 动效', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '钛金辉光色', labelEn: 'Titanium Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'tiltMax', labelZh: '最大倾角', labelEn: 'Max Tilt', type: 'range', defaultValue: 18, min: 8, max: 26, step: 1, unit: '°' },
      { key: 'sheen', labelZh: '扫光强度', labelEn: 'Sheen', type: 'range', defaultValue: 0.9, min: 0.2, max: 1.3, step: 0.05 },
    ],
    designNotes: {
      intentZh: '以极简银白水平拉丝钛金属、精细蚀刻排版与柔和漫反射阴影还原 Apple Card 级工业金属质感。',
      intentEn: 'Reproduces Apple-Card grade silver brushed titanium with horizontal micro-grain, laser-etched typography, and tilt-coupled sheen.',
      useCasesZh: ['工业设计数字通行证', '硬件序列号保修卡', '数字藏品 3D 展台'],
      useCasesEn: ['Digital studio passes', 'Hardware serial badges', '3D collectible showcases'],
      engineeringZh: ['高 DPI Canvas 程序化生成细腻银白拉丝钛金微纹与宽域丝绸高光，双轴 Spring 同步驱动 3D 倾角与柔影偏移。'],
      engineeringEn: ['High-DPI Canvas synthesizes satin silver-alabaster brushed titanium micro-grain and wide silk sheen synced to dual-axis 3D Springs.'],
    },
    html: `
<div class="ti-stage" id="tiStage">
  <div class="ti-shadow" id="tiShadow"></div>
  <div class="ti-card" id="tiCard">
    <canvas class="ti-cv" id="tiCv"></canvas>
    <div class="ti-top">
      <div class="ti-brand">
        <span class="ti-mark">
          <svg viewBox="0 0 20 20" width="15" height="15">
            <rect x="2" y="2" width="16" height="16" rx="4.5" fill="none" stroke="#1e293b" stroke-width="2.1"/>
            <path d="M7.5 6.8h5.2v1.8H9.4v2h2.8v1.7H9.4v2.9H7.5V6.8z" fill="#1e293b"/>
          </svg>
        </span>
        <span class="ti-word">forma.</span>
      </div>
      <span class="ti-grade mono">TITANIUM · GRADE 5</span>
    </div>

    <div class="ti-mid">
      <svg class="ti-chip" viewBox="0 0 42 32" width="40" height="30">
        <defs>
          <linearGradient id="tiChipGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="50%" stop-color="#e5ebf2"/>
            <stop offset="100%" stop-color="#f5f8fb"/>
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="40" height="30" rx="6" fill="url(#tiChipGrad)" stroke="rgba(100,116,139,0.36)" stroke-width="1"/>
        <path d="M1 11.5H14.5M27.5 11.5H41M1 20.5H14.5M27.5 20.5H41M14.5 1V31M27.5 1V31" stroke="rgba(100,116,139,0.28)" stroke-width="0.9"/>
        <rect x="14.5" y="9" width="13" height="14" rx="2.5" fill="rgba(255,255,255,0.52)" stroke="rgba(100,116,139,0.28)" stroke-width="0.9"/>
      </svg>
    </div>

    <div class="ti-foot">
      <div>
        <strong class="ti-member mono">TITANIUM EDITION</strong>
        <span class="ti-serial mono">NO. 042 / 100 · STUDIO SERIES</span>
      </div>
      <span class="ti-year mono">2026</span>
    </div>
  </div>
</div>`,
    css: `
.ti-stage {
  position: relative;
  width: 486px;
  height: 296px;
  perspective: 960px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.ti-shadow {
  position: absolute;
  width: 332px;
  height: 196px;
  border-radius: 22px;
  background: radial-gradient(ellipse, rgba(15, 23, 42, 0.14) 0%, rgba(15, 23, 42, 0.05) 54%, transparent 76%);
  filter: blur(18px);
  transform: translateY(18px);
  pointer-events: none;
  will-change: transform;
}
[data-theme="dark"] .ti-shadow {
  background: radial-gradient(ellipse, rgba(0, 0, 0, 0.72), transparent 74%);
}
.ti-card {
  position: relative;
  width: 348px;
  height: 216px;
  border-radius: 17px;
  padding: 21px 23px 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  color: #1e293b;
  background: #edf1f6;
  border: 1px solid rgba(148, 163, 184, 0.36);
  box-shadow:
    0 20px 44px rgba(15, 23, 42, 0.10),
    0 5px 12px rgba(15, 23, 42, 0.05),
    inset 0 1px 1px rgba(255, 255, 255, 0.98),
    inset 0 -1.2px 1px rgba(148, 163, 184, 0.38);
  overflow: hidden;
  transform-style: preserve-3d;
  cursor: pointer;
  will-change: transform;
}
.ti-cv {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}
.ti-top, .ti-mid, .ti-foot { position: relative; z-index: 2; }
.ti-top { display: flex; justify-content: space-between; align-items: center; }
.ti-brand { display: flex; align-items: center; gap: 6.5px; }
.ti-mark { display: inline-flex; align-items: center; justify-content: center; }
.ti-word { font-size: 16.5px; font-weight: 800; letter-spacing: -0.03em; color: #0f172a; }
.ti-grade { font-size: 8.2px; font-weight: 600; letter-spacing: 0.12em; color: #64748b; }
.ti-mid { display: flex; align-items: center; margin-top: 2px; }
.ti-chip { filter: drop-shadow(0 1px 2px rgba(15, 23, 42, 0.09)); }
.ti-foot { display: flex; justify-content: space-between; align-items: flex-end; }
.ti-member {
  display: block;
  font-size: 8.8px;
  font-weight: 800;
  letter-spacing: 0.12em;
  color: #1e293b;
  margin-bottom: 3px;
}
.ti-serial {
  display: block;
  font-size: 7.6px;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: #64748b;
}
.ti-year { font-size: 8.2px; font-weight: 600; letter-spacing: 0.08em; color: #64748b; }
`,
    js: `
const tiStage = document.getElementById('tiStage');
const tiCard = document.getElementById('tiCard');
const tiCv = document.getElementById('tiCv');
const tiCtx = tiCv.getContext('2d');
const tiShadow = document.getElementById('tiShadow');
const idle = FORMA.createIdleController(tiStage, 2200);

const W = 348, H = 216;
const DPR = Math.min(window.devicePixelRatio || 1, 2);
tiCv.width = W * DPR;
tiCv.height = H * DPR;

// Pre-bake authentic ultra-fine horizontal satin titanium brush grain onto offscreen canvas
const grainCv = document.createElement('canvas');
grainCv.width = W * DPR;
grainCv.height = H * DPR;
const gCtx = grainCv.getContext('2d');
gCtx.scale(DPR, DPR);
let seed = 1337;
const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
for (let y = 0; y < H; y += 0.65) {
  const v = rand();
  gCtx.fillStyle = v > 0.5
    ? 'rgba(255, 255, 255,' + ((v - 0.5) * 0.24).toFixed(3) + ')'
    : 'rgba(100, 116, 139,' + ((0.5 - v) * 0.10).toFixed(3) + ')';
  gCtx.fillRect(0, y, W, 0.7);
  // Subtle micro horizontal filament streaks
  if (rand() > 0.65) {
    const sx = rand() * W * 0.6;
    const sw = 40 + rand() * 140;
    gCtx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.16)' : 'rgba(71,85,105,0.05)';
    gCtx.fillRect(sx, y, sw, 0.65);
  }
}

const rx = new FORMA.Spring(0, { stiffness: 170, damping: 20 });
const ry = new FORMA.Spring(0, { stiffness: 170, damping: 20 });
const sc = new FORMA.Spring(1, { stiffness: 300, damping: 22 });

tiStage.addEventListener('pointermove', (e) => {
  const rect = tiStage.getBoundingClientRect();
  const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
  const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  const maxT = Number(FORMA.params.tiltMax) || 18;
  rx.set(FORMA.clamp(-ny * maxT * 1.45, -24, 24));
  ry.set(FORMA.clamp(nx * maxT * 1.45, -24, 24));
  idle.markInput();
});
tiStage.addEventListener('pointerdown', (e) => {
  const rect = tiStage.getBoundingClientRect();
  const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
  const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  const maxT = Number(FORMA.params.tiltMax) || 18;
  rx.set(FORMA.clamp(-ny * maxT * 1.55, -26, 26));
  ry.set(FORMA.clamp(nx * maxT * 1.55, -26, 26));
  sc.set(0.96);
  idle.markInput();
});
window.addEventListener('pointerup', () => sc.set(1));

FORMA.createLoop(({ dt, elapsed }) => {
  const maxT = Number(FORMA.params.tiltMax) || 18;
  const sheenOp = Number(FORMA.params.sheen) ?? 0.9;

  if (idle.idle) {
    // Smooth studio breathing with lively satin sheen roll
    rx.set(Math.sin(elapsed * 1.05) * (maxT * 0.52));
    ry.set(Math.cos(elapsed * 0.92) * (maxT * 0.68));
  }
  const x = rx.step(dt);
  const y = ry.step(dt);
  const s = sc.step(dt);

  tiCard.style.transform = 'rotateX(' + x.toFixed(2) + 'deg) rotateY(' + y.toFixed(2) + 'deg) scale(' + s.toFixed(3) + ')';
  tiShadow.style.transform = 'translate3d(' + (-y * 1.05).toFixed(1) + 'px,' + (18 + x * 0.8).toFixed(1) + 'px,0)';

  // Render bright satin silver-alabaster titanium + wide silky anisotropic sheen
  tiCtx.save();
  tiCtx.scale(DPR, DPR);
  const shift = (y / Math.max(1, maxT)) * 175 - (x / Math.max(1, maxT)) * 55;
  const base = tiCtx.createLinearGradient(0, 0, W, H);
  base.addColorStop(0, '#f4f7fb');
  base.addColorStop(0.28, '#e4eaf2');
  base.addColorStop(0.55, '#f2f5f9');
  base.addColorStop(0.82, '#dbe2ec');
  base.addColorStop(1, '#eef2f7');
  tiCtx.fillStyle = base;
  tiCtx.fillRect(0, 0, W, H);

  // Silk diagonal anisotropic sheen band
  const sh = tiCtx.createLinearGradient(-60 + shift, 0, W * 0.85 + shift, H);
  sh.addColorStop(0, 'rgba(255, 255, 255, 0)');
  sh.addColorStop(0.30, 'rgba(255, 255, 255,' + (0.28 * sheenOp).toFixed(2) + ')');
  sh.addColorStop(0.48, 'rgba(255, 255, 255,' + (0.88 * sheenOp).toFixed(2) + ')');
  sh.addColorStop(0.56, 'rgba(232, 244, 255,' + (0.50 * sheenOp).toFixed(2) + ')');
  sh.addColorStop(0.74, 'rgba(255, 255, 255, 0)');
  tiCtx.fillStyle = sh;
  tiCtx.fillRect(0, 0, W, H);

  // Overlay authentic micro-brushed horizontal titanium grain
  tiCtx.drawImage(grainCv, 0, 0, W, H);

  // Crisp milled chamfer top highlight
  const edge = tiCtx.createLinearGradient(0, 0, W, 0);
  edge.addColorStop(0, 'rgba(255,255,255,0.45)');
  edge.addColorStop(FORMA.clamp(0.5 + y / (maxT * 2.2), 0.12, 0.88), 'rgba(255,255,255,0.98)');
  edge.addColorStop(1, 'rgba(255,255,255,0.35)');
  tiCtx.strokeStyle = edge;
  tiCtx.lineWidth = 1.6;
  tiCtx.beginPath();
  tiCtx.roundRect(0.8, 0.8, W - 1.6, H - 1.6, 16.5);
  tiCtx.stroke();

  tiCtx.restore();
});
`,
  },
  {
    slug: 'motion-obsidian-card',
    section: 'motion',
    group: 'flagship',
    titleZh: '黑曜石金属信用卡 3D 展台',
    titleEn: 'Obsidian Metallic 3D Payment Card',
    summaryZh: 'OLED 暗黑舞台上的水平拉丝枪灰黑曜石 3D 金属卡，带冰蓝边缘棱光、铂银精雕 EMV 芯片与水平镜面地台倒影。',
    summaryEn: 'Horizontally brushed gunmetal obsidian 3D metal card with ice-blue luminous edge rim, platinum EMV chip, and subtle floor gleam.',
    tags: ['旗舰压轴', '3D 动效', '卡片'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '棱边高光色', labelEn: 'Edge Glint', type: 'color', defaultValue: '#38bdf8' },
      { key: 'tiltMax', labelZh: '倾斜幅度', labelEn: 'Tilt Range', type: 'range', defaultValue: 20, min: 8, max: 28, step: 1, unit: '°' },
      { key: 'chipGold', labelZh: '芯片光泽', labelEn: 'Chip Sheen', type: 'range', defaultValue: 1.05, min: 0.5, max: 1.5, step: 0.05 },
    ],
    designNotes: {
      intentZh: '高质感水平拉丝黑曜石钛合金表面与冰蓝棱边发光描边结合，打造极具未来工业感的暗夜金属金融卡。',
      intentEn: 'Pairs horizontally brushed dark titanium metal with an ice-blue rim glow and platinum EMV chip for restrained fintech luxury.',
      useCasesZh: ['高端数字钱包卡片', '金融 App 开卡引导页', '支付确认微交互'],
      useCasesEn: ['Digital wallet cards', 'Fintech onboarding', 'Payment confirmation stages'],
      engineeringZh: ['双高 DPI Canvas 实时合成程序化拉丝黑曜石钛金纹理、各向异性斜向金属波纹、冰蓝棱光与镜像地台倒影。'],
      engineeringEn: ['Dual High-DPI Canvases synthesize procedural brushed gunmetal titanium, anisotropic diagonal sheen, ice-blue rim, and synced floor reflection.'],
    },
    html: `
<div class="ob-stage" id="obStage">
  <canvas class="ob-bg-cv" id="obBgCv"></canvas>
  <div class="ob-card" id="obCard">
    <canvas class="ob-card-cv" id="obCardCv"></canvas>

    <div class="ob-row ob-top">
      <div class="ob-brand-wrap">
        <span class="ob-brand">FORMA</span>
        <i class="ob-brand-dot"></i>
        <span class="ob-brand-sub">BLACK</span>
      </div>
      <svg class="ob-rings" viewBox="0 0 34 22" width="30" height="20">
        <circle cx="13" cy="11" r="7.5" fill="none" stroke="rgba(226,232,240,0.48)" stroke-width="1.35"/>
        <circle cx="21" cy="11" r="7.5" fill="none" stroke="var(--accent)" stroke-width="1.45"/>
      </svg>
    </div>

    <div class="ob-row ob-chip-row">
      <div class="ob-chip-left">
        <svg class="emv-chip" id="emvChip" viewBox="0 0 46 34" width="46" height="34">
          <defs>
            <linearGradient id="platGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#f8fafc"/>
              <stop offset="35%" stop-color="#94a3b8"/>
              <stop offset="68%" stop-color="#e2e8f0"/>
              <stop offset="100%" stop-color="#64748b"/>
            </linearGradient>
          </defs>
          <rect x="1" y="1" width="44" height="32" rx="6" fill="url(#platGrad)" stroke="rgba(255,255,255,0.62)" stroke-width="1"/>
          <path d="M1 12H16M30 12H45M1 22H16M30 22H45M16 1V33M30 1V33" stroke="rgba(15,23,42,0.58)" stroke-width="1.05"/>
          <rect x="16" y="10" width="14" height="14" rx="2.5" fill="rgba(255,255,255,0.24)" stroke="rgba(15,23,42,0.55)" stroke-width="1.05"/>
        </svg>
        <svg class="ob-nfc" viewBox="0 0 24 24" width="18" height="18">
          <path d="M8 9a4 4 0 0 1 0 6M11.5 6.5a7.5 7.5 0 0 1 0 11M15 4a11 11 0 0 1 0 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
        </svg>
      </div>
      <span class="ob-spec mono">TITANIUM · G5</span>
    </div>

    <div class="ob-num mono" id="obNum">4242 &nbsp;•••• &nbsp;•••• &nbsp;8840</div>

    <div class="ob-row ob-bot">
      <div>
        <span class="ob-cap mono">MEMBER</span>
        <strong class="ob-val mono">FORMA RESERVE</strong>
      </div>
      <div>
        <span class="ob-cap mono">VALID THRU</span>
        <strong class="ob-val mono">09 / 28</strong>
      </div>
      <div class="ob-tier mono" id="obStatus">WORLD ELITE</div>
    </div>
  </div>
</div>`,
    css: `
.ob-stage {
  position: relative;
  width: 500px;
  height: 300px;
  perspective: 960px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 18px;
  overflow: hidden;
}
.ob-bg-cv {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}
.ob-card {
  position: relative;
  z-index: 3;
  width: 368px;
  height: 228px;
  border-radius: 17px;
  padding: 21px 23px 19px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  color: #e2e8f0;
  background: #1b222e;
  border: 1px solid rgba(125, 211, 252, 0.56);
  box-shadow:
    0 28px 60px rgba(0, 0, 0, 0.84),
    0 0 26px rgba(56, 189, 248, 0.30),
    0 0 4px rgba(186, 230, 253, 0.45);
  overflow: hidden;
  cursor: pointer;
  transform-style: preserve-3d;
  will-change: transform;
}
.ob-card-cv {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}
.ob-row, .ob-num { position: relative; z-index: 2; }
.ob-row { display: flex; justify-content: space-between; align-items: center; }
.ob-brand-wrap { display: flex; align-items: center; gap: 6px; }
.ob-brand { font-size: 11.5px; font-weight: 800; letter-spacing: 0.16em; color: rgba(241, 245, 249, 0.86); text-shadow: 0 1px 2px rgba(0,0,0,0.68); }
.ob-brand-dot { width: 4.5px; height: 4.5px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 7px var(--accent); display: inline-block; }
.ob-brand-sub { font-size: 8.5px; font-weight: 600; letter-spacing: 0.14em; color: rgba(203, 213, 225, 0.62); }
.ob-rings { filter: drop-shadow(0 0 6px rgba(56, 189, 248, 0.5)); }

.ob-chip-row { margin-top: 4px; }
.ob-chip-left { display: flex; align-items: center; gap: 11px; }
.emv-chip { filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.68)); }
.ob-nfc { color: rgba(226, 232, 240, 0.55); }
.ob-spec { font-size: 7.5px; letter-spacing: 0.12em; color: rgba(203, 213, 225, 0.45); }

.ob-num {
  font-size: 14.5px;
  font-weight: 600;
  letter-spacing: 0.16em;
  color: rgba(241, 245, 249, 0.84);
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.72);
  margin-top: 6px;
}
.ob-bot { align-items: flex-end; }
.ob-cap { display: block; font-size: 6.5px; letter-spacing: 0.12em; color: rgba(203, 213, 225, 0.52); margin-bottom: 2px; }
.ob-val { font-size: 9.5px; font-weight: 700; letter-spacing: 0.11em; color: rgba(241, 245, 249, 0.86); text-shadow: 0 1px 2px rgba(0,0,0,0.68); }
.ob-tier { font-size: 8px; font-weight: 700; letter-spacing: 0.12em; color: rgba(224, 242, 254, 0.8); }
`,
    js: `
const obStage = document.getElementById('obStage');
const obBgCv = document.getElementById('obBgCv');
const bgCtx = obBgCv.getContext('2d');
const obCard = document.getElementById('obCard');
const obCardCv = document.getElementById('obCardCv');
const cardCtx = obCardCv.getContext('2d');
const emvChip = document.getElementById('emvChip');
const obNum = document.getElementById('obNum');
const obStatus = document.getElementById('obStatus');
const idle = FORMA.createIdleController(obStage, 2200);

const SW = 500, SH = 300;
const CW = 368, CH = 228;
const DPR = Math.min(window.devicePixelRatio || 1, 2);
obBgCv.width = SW * DPR;
obBgCv.height = SH * DPR;
obCardCv.width = CW * DPR;
obCardCv.height = CH * DPR;

// Pre-bake rich procedural horizontally brushed dark-titanium gunmetal texture
const brushCv = document.createElement('canvas');
brushCv.width = CW * DPR;
brushCv.height = CH * DPR;
const bCtx = brushCv.getContext('2d');
bCtx.scale(DPR, DPR);
let seed = 4242;
const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

// Layered organic horizontal micro-scratches & gunmetal striations
for (let y = 0; y < CH; y += 0.6) {
  const v = rand();
  const lum = 54 + Math.floor(v * 68);
  bCtx.fillStyle = 'rgba(' + lum + ',' + (lum + 6) + ',' + (lum + 14) + ',' + (0.24 + v * 0.22).toFixed(3) + ')';
  bCtx.fillRect(0, y, CW, 0.75);
  // Multiple broken brushed titanium streaks per scanline for realistic metal grain
  const streakCount = 2 + Math.floor(rand() * 3);
  for (let k = 0; k < streakCount; k++) {
    const sx = rand() * CW - 30;
    const sw = 28 + rand() * 145;
    const bright = rand() > 0.48;
    bCtx.fillStyle = bright
      ? 'rgba(218, 234, 250,' + (0.06 + rand() * 0.14).toFixed(3) + ')'
      : 'rgba(6, 10, 18,' + (0.14 + rand() * 0.22).toFixed(3) + ')';
    bCtx.fillRect(sx, y, sw, 0.65 + rand() * 0.5);
  }
}

const rx = new FORMA.Spring(0, { stiffness: 165, damping: 19 });
const ry = new FORMA.Spring(0, { stiffness: 165, damping: 19 });
const sc = new FORMA.Spring(1, { stiffness: 300, damping: 22 });
let revealed = false;

obStage.addEventListener('pointermove', (e) => {
  const rect = obStage.getBoundingClientRect();
  const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
  const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  const maxT = Number(FORMA.params.tiltMax) || 20;
  rx.set(-ny * maxT);
  ry.set(nx * maxT);
  idle.markInput();
});
obCard.addEventListener('pointerdown', () => { sc.set(0.965); idle.markInput(); });
window.addEventListener('pointerup', () => sc.set(1));
obCard.addEventListener('click', () => {
  revealed = !revealed;
  obNum.textContent = revealed ? '4242  6380  1149  8840' : '4242  ••••  ••••  8840';
  obStatus.textContent = revealed ? 'UNLOCKED' : 'WORLD ELITE';
  idle.markInput();
});

FORMA.createLoop(({ dt, elapsed }) => {
  const maxT = Number(FORMA.params.tiltMax) || 20;
  const chipShine = Number(FORMA.params.chipGold) || 1.05;
  emvChip.style.filter = 'brightness(' + chipShine.toFixed(2) + ') drop-shadow(0 2px 6px rgba(0,0,0,0.68))';

  if (idle.idle) {
    rx.set(Math.sin(elapsed * 0.95) * (maxT * 0.58));
    ry.set(Math.cos(elapsed * 1.12) * (maxT * 0.72));
  }
  const x = rx.step(dt);
  const y = ry.step(dt);
  const s = sc.step(dt);

  obCard.style.transform = 'rotateX(' + x.toFixed(2) + 'deg) rotateY(' + y.toFixed(2) + 'deg) scale(' + s.toFixed(3) + ')';

  // Canvas 1: Ambient OLED blue halo + synced mirrored floor gleam
  bgCtx.save();
  bgCtx.scale(DPR, DPR);
  bgCtx.clearRect(0, 0, SW, SH);

  const haloX = SW * 0.5 + y * 2.2;
  const haloY = SH * 0.5 - x * 1.4;
  const halo = bgCtx.createRadialGradient(haloX, haloY, 30, haloX, haloY, 230);
  halo.addColorStop(0, 'rgba(56, 189, 248, 0.24)');
  halo.addColorStop(0.55, 'rgba(14, 165, 233, 0.08)');
  halo.addColorStop(1, 'rgba(14, 165, 233, 0)');
  bgCtx.fillStyle = halo;
  bgCtx.fillRect(0, 0, SW, SH);

  // Subtle floor horizon reflection synced with 3D yaw
  const flX = SW * 0.5 - y * 2.1;
  const flY = SH - 18;
  const flG = bgCtx.createRadialGradient(flX, flY, 6, flX, flY, 195);
  flG.addColorStop(0, 'rgba(125, 211, 252, 0.30)');
  flG.addColorStop(0.42, 'rgba(28, 78, 138, 0.16)');
  flG.addColorStop(1, 'rgba(12, 32, 58, 0)');
  bgCtx.save();
  bgCtx.scale(1, 0.26);
  bgCtx.fillStyle = flG;
  bgCtx.beginPath();
  bgCtx.arc(flX, flY / 0.26, 195, 0, Math.PI * 2);
  bgCtx.fill();
  bgCtx.restore();
  bgCtx.restore();

  // Canvas 2: Procedural brushed obsidian titanium + anisotropic diagonal light waves + ice-blue Fresnel rim
  cardCtx.save();
  cardCtx.scale(DPR, DPR);
  const shiftX = (y / Math.max(1, maxT)) * 150 - (x / Math.max(1, maxT)) * 45;
  const shiftY = -(x / Math.max(1, maxT)) * 32;

  // Base metallic gunmetal tone gradient
  const baseG = cardCtx.createLinearGradient(shiftX * 0.35, shiftY * 0.35, CW + shiftX * 0.35, CH + shiftY * 0.35);
  baseG.addColorStop(0, '#5a6679');
  baseG.addColorStop(0.22, '#242b38');
  baseG.addColorStop(0.48, '#4e5a6d');
  baseG.addColorStop(0.74, '#181e29');
  baseG.addColorStop(1, '#414c5f');
  cardCtx.fillStyle = baseG;
  cardCtx.fillRect(0, 0, CW, CH);

  // Composite procedural horizontal brushed titanium micro-grain
  cardCtx.drawImage(brushCv, 0, 0, CW, CH);

  // Broad organic anisotropic specular wave catching horizontal brush striations
  cardCtx.save();
  cardCtx.globalCompositeOperation = 'screen';
  const wave1 = cardCtx.createLinearGradient(-80 + shiftX, shiftY, CW * 0.78 + shiftX, CH + shiftY);
  wave1.addColorStop(0, 'rgba(148, 163, 184, 0)');
  wave1.addColorStop(0.32, 'rgba(148, 163, 184, 0.16)');
  wave1.addColorStop(0.48, 'rgba(224, 242, 254, 0.42)');
  wave1.addColorStop(0.54, 'rgba(186, 230, 253, 0.28)');
  wave1.addColorStop(0.70, 'rgba(56, 189, 248, 0.06)');
  wave1.addColorStop(1, 'rgba(15, 23, 42, 0)');
  cardCtx.fillStyle = wave1;
  cardCtx.fillRect(0, 0, CW, CH);

  // Secondary cross-glint for authentic brushed titanium anisotropy
  const wave2 = cardCtx.createRadialGradient(CW * 0.52 + shiftX * 0.65, CH * 0.42 + shiftY, 8, CW * 0.52 + shiftX * 0.65, CH * 0.42 + shiftY, 190);
  wave2.addColorStop(0, 'rgba(224, 242, 254, 0.24)');
  wave2.addColorStop(0.5, 'rgba(56, 189, 248, 0.08)');
  wave2.addColorStop(1, 'rgba(0, 0, 0, 0)');
  cardCtx.fillStyle = wave2;
  cardCtx.fillRect(0, 0, CW, CH);
  cardCtx.restore();

  // Sharp luminous ice-blue metallic chamfer border synced with 3D tilt angle
  const rimAng = ((128 + y * 2.4 - x * 1.2) * Math.PI) / 180;
  const rx0 = CW * 0.5 - Math.cos(rimAng) * CW * 0.6;
  const ry0 = CH * 0.5 - Math.sin(rimAng) * CH * 0.6;
  const rx1 = CW * 0.5 + Math.cos(rimAng) * CW * 0.6;
  const ry1 = CH * 0.5 + Math.sin(rimAng) * CH * 0.6;
  const rimG = cardCtx.createLinearGradient(rx0, ry0, rx1, ry1);
  rimG.addColorStop(0, 'rgba(224, 242, 254, 0.95)');
  rimG.addColorStop(0.24, 'rgba(56, 189, 248, 0.85)');
  rimG.addColorStop(0.52, 'rgba(148, 163, 184, 0.22)');
  rimG.addColorStop(0.80, 'rgba(56, 189, 248, 0.80)');
  rimG.addColorStop(1, 'rgba(186, 230, 253, 0.72)');
  cardCtx.strokeStyle = rimG;
  cardCtx.lineWidth = 2.0;
  cardCtx.beginPath();
  cardCtx.roundRect(1, 1, CW - 2, CH - 2, 16);
  cardCtx.stroke();

  cardCtx.restore();
});
`,
  },
];
