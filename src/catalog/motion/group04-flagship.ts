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

  <!-- Back Window: Optical Lens Shader -->
  <div class="os-window win-lens" id="winLens">
    <div class="win-bar" data-drag="winLens">
      <div class="lights"><i class="l-dim"></i><i class="l-dim"></i><i class="l-act"></i></div>
      <span class="win-title">Optical Lens — Shader.glsl</span>
      <span class="win-spacer"></span>
    </div>
    <div class="lens-viewport" id="lensViewport">
      <div class="lens-tag mono">WEBGL2 · CAUSTIC FIELD</div>
      <div class="lens-crosshair"></div>
      <div class="lens-orb-wrap" id="lensOrbWrap">
        <div class="lens-ring r-outer"></div>
        <div class="lens-ring r-mid"></div>
        <svg class="lens-arc-svg" viewBox="0 0 120 120" width="120" height="120">
          <path id="lensArc" d="M 88 26 A 46 46 0 0 1 88 94" fill="none" stroke="rgba(224,242,254,0.88)" stroke-width="2.2" stroke-linecap="round"/>
        </svg>
        <div class="lens-sphere" id="lensSphere">
          <div class="lens-spec" id="lensSpec"></div>
        </div>
      </div>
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
        <path class="curve-grid" d="M0 27H156 M78 0V54"/>
        <path id="specCurve" class="curve-path" d="M 8 44 C 46 20, 96 34, 148 12"/>
        <circle id="specDot" cx="78" cy="27" r="3.4" fill="var(--accent)" stroke="#fff" stroke-width="1.4"/>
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
  width: 486px;
  height: 306px;
  border-radius: 18px;
  overflow: hidden;
  border: 1px solid rgba(15, 23, 42, 0.09);
  background: radial-gradient(circle at 80% 85%, rgba(56, 189, 248, 0.12), transparent 55%),
              linear-gradient(160deg, #ffffff 0%, #f5f9ff 62%, #edf5ff 100%);
  box-shadow: 0 22px 54px rgba(15, 23, 42, 0.11), inset 0 1px 0 rgba(255,255,255,0.95);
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
    linear-gradient(to right, rgba(59, 130, 246, 0.038) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(59, 130, 246, 0.038) 1px, transparent 1px);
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
  padding: 0 13px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 9.5px;
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(15, 23, 42, 0.06);
}
[data-theme="dark"] .os-menubar {
  background: rgba(12, 16, 26, 0.72);
  border-bottom-color: rgba(255,255,255,0.08);
}
.mb-left, .mb-right { display: flex; align-items: center; gap: 11px; }
.mb-brand { font-weight: 700; letter-spacing: -0.02em; font-size: 10.5px; }
.mb-item { opacity: 0.6; font-weight: 500; }
.mb-fps {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 8.5px;
  font-weight: 600;
  color: #0284c7;
  background: rgba(14, 165, 233, 0.12);
  padding: 2px 7px;
  border-radius: 99px;
}
[data-theme="dark"] .mb-fps { color: #38bdf8; background: rgba(56, 189, 248, 0.16); }
.mb-dot { width: 5px; height: 5px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 6px var(--accent); }
.mb-clock { font-weight: 600; font-size: 9px; opacity: 0.85; }

.os-window {
  position: absolute;
  border-radius: 13px;
  will-change: transform;
}
.win-lens {
  width: 278px;
  left: 34px;
  top: 44px;
  z-index: 6;
  background: rgba(255, 255, 255, 0.94);
  border: 1px solid rgba(15, 23, 42, 0.09);
  box-shadow: 0 18px 40px rgba(15, 23, 42, 0.12), inset 0 1px 0 #fff;
  overflow: hidden;
}
[data-theme="dark"] .win-lens {
  background: rgba(18, 22, 34, 0.92);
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
.l-dim { background: rgba(148, 163, 184, 0.45); }
.l-act { background: var(--accent); box-shadow: 0 0 6px rgba(14,165,233,0.45); }
.win-title { font-size: 9px; font-weight: 600; opacity: 0.78; letter-spacing: 0.01em; }
.win-spacer { width: 32px; }

.lens-viewport {
  position: relative;
  margin: 6px 8px 0;
  height: 146px;
  border-radius: 9px;
  background: radial-gradient(circle at 50% 50%, #0d1d38 0%, #060b16 68%, #04070e 100%);
  overflow: hidden;
  border: 1px solid rgba(15, 23, 42, 0.18);
}
.lens-tag {
  position: absolute;
  left: 9px;
  top: 7px;
  font-size: 7.5px;
  letter-spacing: 0.08em;
  color: rgba(148, 163, 184, 0.72);
  z-index: 3;
}
.lens-crosshair {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(to right, transparent calc(50% - 0.5px), rgba(56, 189, 248, 0.1) 50%, transparent calc(50% + 0.5px)),
    linear-gradient(to bottom, transparent calc(50% - 0.5px), rgba(56, 189, 248, 0.1) 50%, transparent calc(50% + 0.5px));
}
.lens-orb-wrap {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 120px;
  height: 120px;
  margin: -60px 0 0 -60px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.lens-ring {
  position: absolute;
  border-radius: 50%;
  border: 1px solid rgba(56, 189, 248, 0.24);
}
.r-outer { width: 112px; height: 112px; }
.r-mid { width: 88px; height: 88px; border-color: rgba(56, 189, 248, 0.32); }
.lens-arc-svg {
  position: absolute;
  inset: 0;
  will-change: transform;
}
.lens-sphere {
  position: relative;
  width: 74px;
  height: 74px;
  border-radius: 50%;
  background: radial-gradient(circle at 42% 38%, rgba(186, 230, 253, 0.95) 0%, rgba(56, 189, 248, 0.85) 28%, rgba(29, 78, 216, 0.62) 66%, rgba(15, 23, 42, 0.1) 100%);
  box-shadow: 0 0 34px rgba(56, 189, 248, 0.55), inset 0 0 18px rgba(255, 255, 255, 0.35);
  overflow: hidden;
  will-change: transform;
}
.lens-spec {
  position: absolute;
  width: 34px;
  height: 34px;
  left: 10px;
  top: 9px;
  border-radius: 50%;
  background: radial-gradient(circle, #ffffff 0%, rgba(224,242,254,0.6) 45%, transparent 72%);
  filter: blur(2px);
  will-change: transform;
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
  width: 178px;
  left: 274px;
  top: 66px;
  z-index: 12;
  padding: 10px 11px 11px;
  background: rgba(255, 255, 255, 0.78);
  backdrop-filter: blur(var(--os-blur));
  -webkit-backdrop-filter: blur(var(--os-blur));
  border: 1px solid rgba(255, 255, 255, 0.92);
  box-shadow: 0 18px 42px rgba(15, 23, 42, 0.14), inset 0 1px 0 #ffffff;
}
[data-theme="dark"] .win-spec {
  background: rgba(20, 26, 40, 0.72);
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
.spec-title { font-size: 8px; font-weight: 700; letter-spacing: 0.08em; opacity: 0.78; }
.spec-dot { width: 5.5px; height: 5.5px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 6px var(--accent); }
.spec-sliders { display: flex; flex-direction: column; gap: 8px; margin-bottom: 10px; }
.sl-meta { display: flex; justify-content: space-between; font-size: 7.5px; margin-bottom: 3.5px; opacity: 0.82; }
.sl-meta strong { font-weight: 700; color: inherit; }
.sl-track {
  position: relative;
  height: 4px;
  border-radius: 99px;
  background: rgba(148, 163, 184, 0.25);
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
  background: rgba(241, 245, 249, 0.72);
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
.curve-grid { stroke: rgba(148, 163, 184, 0.16); stroke-width: 0.8; stroke-dasharray: 2 2; }
.curve-path { fill: none; stroke: #3b82f6; stroke-width: 1.7; stroke-linecap: round; }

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
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(var(--os-blur));
  -webkit-backdrop-filter: blur(var(--os-blur));
  border: 1px solid rgba(255, 255, 255, 0.94);
  box-shadow: 0 10px 26px rgba(15, 23, 42, 0.12), inset 0 1px 0 #ffffff;
}
[data-theme="dark"] .os-dock {
  background: rgba(20, 24, 36, 0.72);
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
const lensSphere = document.getElementById('lensSphere');
const lensSpec = document.getElementById('lensSpec');
const lensArc = document.getElementById('lensArc').parentElement;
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
const specDot = document.getElementById('specDot');
const idle = FORMA.createIdleController(frame, 2400);

const dockSprings = dockBtns.map(() => new FORMA.Spring(1, { stiffness: 380, damping: 23 }));
const bounceSprings = dockBtns.map(() => new FORMA.Spring(0, { stiffness: 320, damping: 16 }));
let pointerDockX = null;
let zTop = 14;
let userBlur = null;
let userIor = null;
let pointerLens = { x: 0, y: 0, active: false };

function applyParams() {
  const b = userBlur !== null ? userBlur : (Number(FORMA.params.blur) || 20);
  frame.style.setProperty('--os-blur', b + 'px');
}
applyParams();
FORMA.onUpdate(() => { userBlur = null; applyParams(); });

dock.addEventListener('pointermove', (e) => {
  const rect = dock.getBoundingClientRect();
  pointerDockX = e.clientX - rect.left;
  idle.markInput();
});
dock.addEventListener('pointerleave', () => { pointerDockX = null; });
dockBtns.forEach((btn, idx) => {
  btn.addEventListener('click', () => {
    dockBtns.forEach((b, i) => b.classList.toggle('is-active', i === idx));
    bounceSprings[idx].impulse(-110);
    idle.markInput();
  });
});

lensViewport.addEventListener('pointermove', (e) => {
  const r = lensViewport.getBoundingClientRect();
  pointerLens.x = FORMA.clamp((e.clientX - r.left) / r.width - 0.5, -0.5, 0.5);
  pointerLens.y = FORMA.clamp((e.clientY - r.top) / r.height - 0.5, -0.5, 0.5);
  pointerLens.active = true;
  idle.markInput();
});
lensViewport.addEventListener('pointerleave', () => { pointerLens.active = false; });

frame.querySelectorAll('.sl-track').forEach((track) => {
  const setFromEvent = (e) => {
    const r = track.getBoundingClientRect();
    const t = FORMA.clamp((e.clientX - r.left) / r.width, 0.05, 0.98);
    if (track.dataset.slider === 'ior') userIor = 1.2 + t * 0.6;
    if (track.dataset.slider === 'blur') {
      userBlur = Math.round(6 + t * 26);
      applyParams();
    }
    idle.markInput();
  };
  let down = false;
  track.addEventListener('pointerdown', (e) => { down = true; track.setPointerCapture(e.pointerId); setFromEvent(e); });
  track.addEventListener('pointermove', (e) => { if (down) setFromEvent(e); });
  track.addEventListener('pointerup', () => { down = false; });
});

const winStates = new Map();
frame.querySelectorAll('.os-window').forEach((win) => {
  const state = {
    x: new FORMA.Spring(0, { stiffness: 250, damping: 24 }),
    y: new FORMA.Spring(0, { stiffness: 250, damping: 24 }),
    dragging: false, startX: 0, startY: 0, origX: 0, origY: 0,
  };
  winStates.set(win.id, { win, state });
  const bar = win.querySelector('[data-drag]');
  win.addEventListener('pointerdown', () => {
    if (win.id === 'winSpec') { zTop += 1; win.style.zIndex = String(Math.max(20, zTop)); }
  });
  bar.addEventListener('pointerdown', (e) => {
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

FORMA.createLoop(({ dt, elapsed }) => {
  // Choreographed desktop cursor: explores lens viewport, then visits dock smoothly
  const cycle = elapsed % 6.2;
  let curX = 172;
  let curY = 148;
  let idleDockX = null;
  let px = pointerLens.active ? pointerLens.x : 0;
  let py = pointerLens.active ? pointerLens.y : 0;

  const dockRect = dock.getBoundingClientRect();
  const frameRect = frame.getBoundingClientRect();
  const dockLeft = dockRect.left - frameRect.left;
  const dockTop = dockRect.top - frameRect.top;

  if (idle.idle && !pointerLens.active) {
    if (cycle < 0.85) {
      // Explore lens viewport, then descend toward dock
      px = Math.sin(cycle * 1.6) * 0.22;
      py = Math.cos(cycle * 1.4) * 0.16;
      curX = 166 + px * 105;
      curY = 148 + py * 70;
    } else if (cycle < 1.25) {
      // Smooth glide down from lens viewport to dock
      const u = (cycle - 0.85) / 0.4;
      const e = u * u * (3 - 2 * u);
      const sx = 166 + Math.sin(0.85 * 1.6) * 0.22 * 105;
      const sy = 148 + Math.cos(0.85 * 1.4) * 0.16 * 70;
      const tx = dockLeft + dockRect.width * 0.26;
      const ty = dockTop + 17;
      curX = sx + (tx - sx) * e;
      curY = sy + (ty - sy) * e;
      px = Math.sin(0.85 * 1.6) * 0.22 * (1 - e);
      py = Math.cos(0.85 * 1.4) * 0.16 * (1 - e);
      if (u > 0.65) idleDockX = curX - dockLeft;
    } else if (cycle < 2.65) {
      // Sweep across dock icons triggering proximity magnification + tooltip
      const u = (cycle - 1.25) / 1.4;
      const e = u * u * (3 - 2 * u);
      const localX = dockRect.width * (0.26 + e * 0.6);
      curX = dockLeft + localX;
      curY = dockTop + 17;
      idleDockX = localX;
    } else if (cycle < 3.15) {
      // Glide smoothly up toward Spec Inspector / lens
      const u = (cycle - 2.65) / 0.5;
      const e = u * u * (3 - 2 * u);
      const sx = dockLeft + dockRect.width * 0.86;
      const sy = dockTop + 17;
      curX = sx + (342 - sx) * e;
      curY = sy + (182 - sy) * e;
      if (u < 0.2) idleDockX = sx - dockLeft;
    } else {
      // Calm exploration across lens & inspector while dock rests flat
      const u = (cycle - 3.15) / 3.05;
      px = Math.sin(u * Math.PI * 2) * 0.24;
      py = Math.cos(u * Math.PI * 2) * 0.18;
      curX = 248 + Math.cos(u * Math.PI * 2) * 94;
      curY = 168 + Math.sin(u * Math.PI * 2) * 28;
    }
  } else {
    curX = 166 + px * 105;
    curY = 148 + py * 70;
  }

  const ior = userIor !== null ? userIor : (1.46 + Math.sin(elapsed * 0.95) * 0.1);
  const blurVal = userBlur !== null ? userBlur : (Number(FORMA.params.blur) || 20);
  const parDeg = px * 22;

  lensSphere.style.transform = 'translate3d(' + (px * 12).toFixed(2) + 'px,' + (py * 10).toFixed(2) + 'px,0) scale(' + (0.96 + (ior - 1.35) * 0.28).toFixed(3) + ')';
  lensSpec.style.transform = 'translate3d(' + (-px * 14).toFixed(2) + 'px,' + (-py * 12).toFixed(2) + 'px,0)';
  lensArc.style.transform = 'rotate(' + (elapsed * 22 + px * 45).toFixed(1) + 'deg)';

  vCursor.style.opacity = (pointerLens.active || pointerDockX !== null) ? '0' : '0.94';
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

  // Smooth cubic bezier curve in inspector
  const c1y = 14 + Math.sin(elapsed * 1.1) * 12;
  const c2y = 38 + Math.cos(elapsed * 1.1) * 11;
  specCurve.setAttribute('d', 'M 8 44 C 52 ' + c1y.toFixed(1) + ', 102 ' + c2y.toFixed(1) + ', 148 12');
  const t = 0.5 + 0.34 * Math.sin(elapsed * 1.3);
  const inv = 1 - t;
  const dx = inv*inv*inv*8 + 3*inv*inv*t*52 + 3*inv*t*t*102 + t*t*t*148;
  const dy = inv*inv*inv*44 + 3*inv*inv*t*c1y + 3*inv*t*t*c2y + t*t*t*12;
  specDot.setAttribute('cx', dx.toFixed(1));
  specDot.setAttribute('cy', dy.toFixed(1));

  // Dock magnetic magnification + floating tooltip (only when cursor is over dock)
  const maxScale = Number(FORMA.params.dockScale) || 1.44;
  const virtualX = pointerDockX !== null ? pointerDockX : idleDockX;
  let bestIdx = -1;
  let bestScale = 1.1;

  dockBtns.forEach((btn, i) => {
    const btnCenter = (i + 0.5) * (dockRect.width / dockBtns.length);
    let targetScale = 1;
    if (virtualX !== null) {
      const dist = Math.abs(virtualX - btnCenter);
      const inf = Math.max(0, 1 - dist / 60);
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

  winStates.forEach(({ win, state }, id) => {
    if (idle.idle && !state.dragging) {
      const ph = id === 'winSpec' ? 0.9 : 0;
      state.x.set(Math.sin(elapsed * 0.65 + ph) * 3.5);
      state.y.set(Math.cos(elapsed * 0.8 + ph) * 2.5);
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
      engineeringZh: ['使用 SVG getPointAtLength 在任意拖拽形变的 S 曲线上精确插值等离子核心与拖尾光束。'],
      engineeringEn: ['Uses SVG getPointAtLength to stream plasma cores and glowing laser trails across dynamically dragged S-wires.'],
    },
    html: `
<div class="flow-board" id="flowBoard">
  <div class="flow-ambient"></div>
  <svg class="flow-svg" id="flowSvg" viewBox="0 0 492 296" width="492" height="296">
    <defs>
      <filter id="laserBloom" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="2.8" result="b1"/>
        <feMerge><feMergeNode in="b1"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>
    <g id="wireBase"></g>
    <g id="wireLaser" filter="url(#laserBloom)"></g>
    <g id="wireDots" filter="url(#laserBloom)"></g>
  </svg>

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
      <svg viewBox="0 0 132 34" width="132" height="34">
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
    <div class="n-preview mono">
      <span class="play-tri">▶</span>
      <span>1280×800</span>
    </div>
    <div class="n-meta mono">
      <span class="meta-dim">H.264 · 24 BPS</span>
      <span class="meta-ok"><i class="ok-dot"></i>STREAM READY</span>
    </div>
  </div>
</div>`,
    css: `
.flow-board {
  position: relative;
  width: 492px;
  height: 296px;
  border-radius: 18px;
  overflow: hidden;
  background-color: transparent;
  background-image: radial-gradient(rgba(148, 163, 184, 0.11) 0.9px, transparent 0.9px);
  background-size: 16px 16px;
  border: 1px solid transparent;
}
[data-theme="light"] .flow-board {
  background-color: #f4f7fb;
  background-image: radial-gradient(rgba(15, 23, 42, 0.12) 0.9px, transparent 0.9px);
  border-color: rgba(15, 23, 42, 0.1);
  box-shadow: 0 18px 42px rgba(15, 23, 42, 0.1);
}
.flow-ambient {
  position: absolute;
  left: 50%;
  top: 52%;
  width: 340px;
  height: 180px;
  transform: translate(-50%, -50%);
  background: radial-gradient(ellipse, rgba(14, 165, 233, 0.15) 0%, rgba(29, 78, 216, 0.06) 45%, transparent 72%);
  pointer-events: none;
}
.flow-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 4;
}
.w-base {
  fill: none;
  stroke: rgba(56, 189, 248, 0.24);
  stroke-width: 1.35;
}
[data-theme="light"] .w-base { stroke: rgba(14, 165, 233, 0.34); }
.w-laser {
  fill: none;
  stroke: var(--accent);
  stroke-width: 2;
  stroke-linecap: round;
}
.ai-node {
  position: absolute;
  z-index: 6;
  padding: 8px 10px;
  border-radius: 12px;
  background: linear-gradient(180deg, rgba(17, 23, 35, 0.94), rgba(9, 13, 21, 0.96));
  border: 1px solid rgba(148, 163, 184, 0.15);
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.56), inset 0 1px 0 rgba(255, 255, 255, 0.1);
  color: #f8fafc;
  display: flex;
  flex-direction: column;
  gap: 5.5px;
  cursor: grab;
  transition: border-color 220ms ease, box-shadow 220ms ease;
}
[data-theme="light"] .ai-node {
  background: linear-gradient(180deg, rgba(255,255,255,0.96), rgba(244,248,255,0.94));
  border-color: rgba(15, 23, 42, 0.12);
  box-shadow: 0 12px 28px rgba(15, 23, 42, 0.1), inset 0 1px 0 #fff;
  color: #0f172a;
}
.ai-node:active { cursor: grabbing; }
.ai-node.is-lit {
  border-color: rgba(56, 189, 248, 0.58);
  box-shadow: 0 0 0 1px rgba(56, 189, 248, 0.22), 0 12px 30px rgba(14, 165, 233, 0.24), inset 0 1px 0 rgba(255,255,255,0.2);
}
.node-sm { width: 122px; }
.node-mid { width: 150px; padding: 9px 11px; gap: 6px; }
.n-head { display: flex; justify-content: space-between; align-items: flex-start; }
.n-tag { display: block; font-size: 7.5px; letter-spacing: 0.08em; color: var(--accent); margin-bottom: 1.5px; }
.n-head strong { font-size: 11px; font-weight: 600; letter-spacing: -0.01em; }
.n-dot { width: 5px; height: 5px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 8px var(--accent); margin-top: 2px; }
.n-grid-ic { display: grid; grid-template-columns: repeat(3, 3px); gap: 2px; opacity: 0.38; margin-top: 2px; }
.n-grid-ic i { width: 3px; height: 3px; border-radius: 1px; background: currentColor; display: block; }

.n-pills { display: flex; flex-direction: column; gap: 4px; }
.n-pill {
  font-size: 8px;
  padding: 3.5px 7px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.06);
  color: rgba(203, 213, 225, 0.78);
}
[data-theme="light"] .n-pill { background: rgba(15, 23, 42, 0.04); border-color: rgba(15,23,42,0.06); color: #475569; }
.n-pill.is-hi {
  border-color: rgba(56, 189, 248, 0.42);
  background: rgba(14, 165, 233, 0.11);
  color: #e0f2fe;
}
[data-theme="light"] .n-pill.is-hi { color: #0369a1; }

.n-scope {
  height: 32px;
  border-radius: 7px;
  background: rgba(4, 7, 14, 0.88);
  border: 1px solid rgba(56, 189, 248, 0.14);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
[data-theme="light"] .n-scope { background: #09111f; }
.n-scope svg { width: 100%; height: 100%; }
.scope-echo {
  fill: none;
  stroke: rgba(56, 189, 248, 0.28);
  stroke-width: 1.2;
  stroke-linecap: round;
}
.scope-line {
  fill: none;
  stroke: #e0f2fe;
  stroke-width: 1.55;
  stroke-linecap: round;
  filter: drop-shadow(0 0 4px rgba(56, 189, 248, 0.75));
}
.n-stat {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 7px;
  color: rgba(148, 163, 184, 0.78);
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
  box-shadow: 0 0 7px var(--accent);
}

.n-preview {
  height: 24px;
  border-radius: 6px;
  background: rgba(14, 165, 233, 0.07);
  border: 1px solid rgba(56, 189, 248, 0.22);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 8.2px;
  color: #e0f2fe;
}
[data-theme="light"] .n-preview { color: #0369a1; }
.play-tri { font-size: 8px; color: #ffffff; }
[data-theme="light"] .play-tri { color: var(--accent); }
.n-meta { display: flex; flex-direction: column; gap: 2.5px; font-size: 7.2px; }
.meta-dim { color: rgba(148, 163, 184, 0.7); }
.meta-ok { display: inline-flex; align-items: center; gap: 4px; color: var(--accent); font-weight: 600; }
.ok-dot { width: 4px; height: 4px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 5px var(--accent); }

.port {
  position: absolute;
  top: 52%;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #070c14;
  border: 1.5px solid rgba(56, 189, 248, 0.72);
  box-shadow: 0 0 6px rgba(56, 189, 248, 0.48);
  transform: translateY(-50%);
}
[data-theme="light"] .port { background: #ffffff; }
.port-l { left: -3.5px; }
.port-r { right: -3.5px; }
`,
    js: `
const board = document.getElementById('flowBoard');
const wireBase = document.getElementById('wireBase');
const wireLaser = document.getElementById('wireLaser');
const wireDots = document.getElementById('wireDots');
const scopeEcho = document.getElementById('scopeEcho');
const scopeWave = document.getElementById('scopeWave');
const passMs = document.getElementById('passMs');
const passFill = document.getElementById('passFill');
const idle = FORMA.createIdleController(board, 2500);

const nodes = [
  { el: document.getElementById('n0'), x: 16, y: 74, hx: 16, hy: 74, w: 122, h: 98, minX: 8, maxX: 50 },
  { el: document.getElementById('n1'), x: 171, y: 114, hx: 171, hy: 114, w: 150, h: 108, minX: 150, maxX: 192 },
  { el: document.getElementById('n2'), x: 354, y: 74, hx: 354, hy: 74, w: 122, h: 98, minX: 324, maxX: 364 },
];
const edges = [[0, 1], [1, 2]];

const NS = 'http://www.w3.org/2000/svg';
const edgeEls = edges.map(() => {
  const base = document.createElementNS(NS, 'path');
  base.setAttribute('class', 'w-base');
  const laser = document.createElementNS(NS, 'path');
  laser.setAttribute('class', 'w-laser');
  const halo = document.createElementNS(NS, 'circle');
  halo.setAttribute('r', '4.8');
  halo.setAttribute('opacity', '0.52');
  const dot = document.createElementNS(NS, 'circle');
  dot.setAttribute('r', '2.1');
  dot.setAttribute('fill', '#ffffff');
  wireBase.appendChild(base);
  wireLaser.appendChild(laser);
  wireDots.appendChild(halo);
  wireDots.appendChild(dot);
  return { base, laser, halo, dot };
});

function layoutNodes() {
  nodes.forEach((n) => {
    n.el.style.transform = 'translate3d(' + n.x.toFixed(1) + 'px,' + n.y.toFixed(1) + 'px,0)';
  });
  edges.forEach(([aIdx, bIdx], i) => {
    const a = nodes[aIdx];
    const b = nodes[bIdx];
    const x1 = a.x + a.w;
    const y1 = a.y + a.h * 0.52;
    const x2 = b.x;
    const y2 = b.y + b.h * 0.52;
    const dx = Math.max(24, Math.abs(x2 - x1) * 0.64);
    const d = 'M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' C ' + (x1 + dx).toFixed(1) + ' ' + y1.toFixed(1) + ', ' + (x2 - dx).toFixed(1) + ' ' + y2.toFixed(1) + ', ' + x2.toFixed(1) + ' ' + y2.toFixed(1);
    edgeEls[i].base.setAttribute('d', d);
    edgeEls[i].laser.setAttribute('d', d);
  });
}
layoutNodes();

let burst = 0;
nodes.forEach((n) => {
  let drag = false, sx = 0, sy = 0, ox = 0, oy = 0;
  n.el.addEventListener('pointerdown', (e) => {
    drag = true; sx = e.clientX; sy = e.clientY; ox = n.x; oy = n.y;
    burst = 1.4;
    n.el.setPointerCapture(e.pointerId);
    idle.markInput();
  });
  n.el.addEventListener('pointermove', (e) => {
    if (!drag) return;
    n.x = FORMA.clamp(ox + (e.clientX - sx), n.minX, n.maxX);
    n.y = FORMA.clamp(oy + (e.clientY - sy), 18, 296 - n.h - 18);
    layoutNodes();
    idle.markInput();
  });
  n.el.addEventListener('pointerup', () => { drag = false; });
});

FORMA.createLoop(({ dt, elapsed }) => {
  burst = Math.max(0, burst - dt * 1.4);
  const spd = (Number(FORMA.params.pulseSpeed) || 1) + burst;
  const glow = Number(FORMA.params.glow) || 1.1;
  const acc = FORMA.params.accent || '#38bdf8';

  wireLaser.style.opacity = String(FORMA.clamp(0.42 + glow * 0.42, 0.3, 1));
  wireDots.style.opacity = String(FORMA.clamp(0.5 + glow * 0.4, 0.4, 1));

  // Dual-trace oscilloscope waveform in WebGL2 Engine node
  let wd = '';
  let ed = '';
  for (let x = 4; x <= 128; x += 4) {
    const t = (x - 4) / 124;
    const env = 0.55 + 0.45 * Math.sin(t * Math.PI);
    const y1 = 17 + Math.sin(t * Math.PI * 4.2 - elapsed * 4.5 * spd) * 7.2 * env;
    const y2 = 17 + Math.sin(t * Math.PI * 4.2 - elapsed * 3.1 * spd + 1.1) * 5.2 * env;
    wd += (x === 4 ? 'M' : 'L') + x + ' ' + y1.toFixed(1) + ' ';
    ed += (x === 4 ? 'M' : 'L') + x + ' ' + y2.toFixed(1) + ' ';
  }
  scopeWave.setAttribute('d', wd);
  scopeEcho.setAttribute('d', ed);

  const ms = (0.39 + Math.sin(elapsed * 2.1) * 0.05).toFixed(2);
  passMs.textContent = ms + 'ms · 60FPS';

  // Sequential pipeline stream: 0..0.44 Edge 0, 0.38..0.72 Node 1 compute, 0.52..0.96 Edge 1 -> Node 2
  const u = (elapsed * 0.42 * spd) % 1;
  passFill.style.width = (22 + FORMA.clamp((u - 0.25) / 0.55, 0, 1) * 68).toFixed(1) + '%';

  const lit = [u < 0.16, u >= 0.32 && u <= 0.72, u >= 0.84];
  const segRanges = [[0.04, 0.44], [0.52, 0.92]];

  edgeEls.forEach((e, i) => {
    const len = e.base.getTotalLength() || 80;
    const [s0, s1] = segRanges[i];
    const active = u >= s0 && u <= s1;
    if (active) {
      const p = (u - s0) / (s1 - s0);
      const dashLen = 22;
      e.laser.style.opacity = String(Math.sin(p * Math.PI) * 0.92 + 0.08);
      e.laser.setAttribute('stroke-dasharray', dashLen + ' ' + (len + 40));
      e.laser.setAttribute('stroke-dashoffset', String(dashLen - p * (len + dashLen)));
      const pt = e.base.getPointAtLength(p * len);
      e.halo.setAttribute('cx', pt.x.toFixed(1));
      e.halo.setAttribute('cy', pt.y.toFixed(1));
      e.halo.setAttribute('fill', acc);
      e.halo.setAttribute('opacity', (0.55 * Math.sin(p * Math.PI)).toFixed(2));
      e.dot.setAttribute('cx', pt.x.toFixed(1));
      e.dot.setAttribute('cy', pt.y.toFixed(1));
      e.dot.setAttribute('opacity', (0.95 * Math.sin(p * Math.PI) + 0.05).toFixed(2));
    } else {
      e.laser.style.opacity = '0';
      e.halo.setAttribute('opacity', '0');
      e.dot.setAttribute('opacity', '0');
    }
  });
  nodes.forEach((n, idx) => n.el.classList.toggle('is-lit', lit[idx]));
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
    <div class="studio-card">
      <div class="sc-head mono"><i class="sc-dot"></i>OPTICAL MODULE · 04</div>
      <div class="sc-body">
        <div class="sc-lens-col">
          <div class="sc-lens-outer">
            <div class="sc-lens-inner">
              <div class="sc-lens-arc"></div>
              <div class="sc-lens-readout mono">
                <strong>1.48</strong>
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
            <svg viewBox="0 0 156 54" width="156" height="54" class="oled-svg">
              <defs>
                <linearGradient id="oledArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.35"/>
                  <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
                </linearGradient>
              </defs>
              <path id="oledFill" fill="url(#oledArea)" d=""/>
              <path id="oledLine" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" d=""/>
            </svg>
          </div>
          <div class="sc-btns">
            <div class="sc-btn-dark"><i class="sc-dot"></i>Engage Lens</div>
            <div class="sc-btn-lite mono">60FPS</div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Left / Clipped Layer: CAD Wireframe Blueprint -->
  <div class="scene scene-wire" id="wireLayer">
    <svg viewBox="0 0 480 296" width="480" height="296" class="cad-svg">
      <defs>
        <pattern id="cadFine" width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M12 0H0V12" fill="none" stroke="rgba(59,130,246,0.085)" stroke-width="0.7"/>
        </pattern>
      </defs>
      <rect width="480" height="296" fill="#fcfdff"/>
      <rect width="480" height="296" fill="url(#cadFine)"/>

      <!-- Dashed guide axes -->
      <path d="M0 148H480 M155 0V296 M76 0V296" stroke="rgba(59,130,246,0.18)" stroke-width="0.7" stroke-dasharray="3 3"/>

      <!-- Exterior Dimension Callouts -->
      <g stroke="#60a5fa" stroke-width="0.85" fill="#3b82f6" class="mono" font-size="8.5">
        <path d="M76 34H404 M76 30V38 M404 30V38"/>
        <text x="240" y="30" text-anchor="middle" stroke="none">328.0 mm</text>
        <path d="M52 50V246 M48 50H56 M48 246H56"/>
        <text x="45" y="151" text-anchor="end" stroke="none">196.0</text>
      </g>

      <!-- Card Wireframe Double Bezel -->
      <rect x="76" y="50" width="328" height="196" rx="22" fill="none" stroke="#475569" stroke-width="1.25"/>
      <rect x="82" y="56" width="316" height="184" rx="17" fill="none" stroke="rgba(71,85,105,0.3)" stroke-width="0.75"/>

      <!-- Top Tag Wireframe -->
      <rect x="96" y="68" width="128" height="16" rx="8" fill="none" stroke="rgba(71,85,105,0.45)" stroke-width="0.85"/>
      <text x="104" y="79" class="mono" font-size="7.5" fill="#334155">CAD // OPTICAL_MOD_04</text>

      <!-- Left Circular Lens Wireframe -->
      <g transform="translate(155 154)">
        <circle r="52" fill="none" stroke="#334155" stroke-width="1.2"/>
        <circle r="48" fill="none" stroke="rgba(71,85,105,0.35)" stroke-width="0.7"/>
        <circle r="34" fill="none" stroke="#3b82f6" stroke-width="1"/>
        <circle r="19" fill="none" stroke="rgba(100,116,139,0.5)" stroke-width="0.8"/>
        <!-- Radial ticks -->
        <g stroke="#475569" stroke-width="0.9">
          <line y1="-52" y2="-46"/><line y1="46" y2="52"/>
          <line x1="-52" x2="-46"/><line x1="46" x2="52"/>
          <line x1="-36.8" y1="-36.8" x2="-32.5" y2="-32.5"/>
          <line x1="36.8" y1="-36.8" x2="32.5" y2="-32.5"/>
          <line x1="-36.8" y1="36.8" x2="-32.5" y2="32.5"/>
          <line x1="36.8" y1="36.8" x2="32.5" y2="32.5"/>
        </g>
        <!-- Radius vector -->
        <line x1="0" y1="0" x2="34" y2="0" stroke="#3b82f6" stroke-width="1.1"/>
        <circle cx="34" cy="0" r="2.5" fill="#ffffff" stroke="#3b82f6" stroke-width="1.1"/>
        <text y="67" text-anchor="middle" class="mono" font-size="8" fill="#3b82f6">Ø 104.0</text>
      </g>

      <!-- Right Screen & Buttons Wireframe -->
      <rect x="234" y="92" width="150" height="84" rx="11" fill="none" stroke="#475569" stroke-width="1"/>
      <path d="M242 134H376 M242 114H376 M242 154H376" stroke="rgba(59,130,246,0.14)" stroke-width="0.7" stroke-dasharray="2 2"/>
      <path id="cadLine" fill="none" stroke="#3b82f6" stroke-width="1.25" d=""/>
      <text x="374" y="104" text-anchor="end" class="mono" font-size="7.5" fill="#3b82f6">96.4%</text>

      <rect x="234" y="188" width="90" height="32" rx="9" fill="none" stroke="#475569" stroke-width="1"/>
      <text x="279" y="207" text-anchor="middle" class="mono" font-size="7.5" fill="#334155">BTN_PRIMARY</text>
      <rect x="332" y="188" width="52" height="32" rx="9" fill="none" stroke="#3b82f6" stroke-width="1"/>
      <text x="358" y="207" text-anchor="middle" class="mono" font-size="7.5" fill="#3b82f6">60FPS</text>
    </svg>
  </div>

  <!-- Luminous Ice-Blue Optical Divider -->
  <div class="curtain-rail" id="curtainRail">
    <div class="rail-glow"></div>
    <div class="rail-line"></div>
    <div class="rail-handle">
      <svg viewBox="0 0 18 18" width="12" height="12">
        <path d="M6.5 5.5L3 9l3.5 3.5M11.5 5.5L15 9l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </div>
  </div>
</div>`,
    css: `
.curtain-box {
  position: relative;
  width: 480px;
  height: 296px;
  border-radius: 12px;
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
  background: linear-gradient(145deg, #fbfdff 0%, #f3f8ff 62%, #eaf3ff 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}
[data-theme="dark"] .scene-render {
  background: radial-gradient(circle at 50% 45%, #121c30, #070b14);
}
.studio-card {
  width: 328px;
  height: 196px;
  border-radius: 22px;
  padding: 15px 18px 16px;
  background: linear-gradient(165deg, #ffffff 0%, #f6f9fe 100%);
  border: 1px solid rgba(255, 255, 255, 0.96);
  box-shadow: 0 22px 44px rgba(15, 23, 42, 0.12), 0 2px 6px rgba(15, 23, 42, 0.05), inset 0 1px 0 #fff;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
[data-theme="dark"] .studio-card {
  background: linear-gradient(165deg, #161c2c, #0e1320);
  border-color: rgba(255,255,255,0.14);
  box-shadow: 0 24px 50px rgba(0,0,0,0.55);
}
.sc-head {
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
  justify-content: space-between;
  gap: 16px;
  flex: 1;
  margin-top: 8px;
}
.sc-lens-col {
  width: 112px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.sc-lens-outer {
  width: 102px;
  height: 102px;
  border-radius: 50%;
  padding: 8px;
  background: linear-gradient(145deg, #eef3f9, #d7e2f0);
  box-shadow: 0 10px 22px rgba(15, 23, 42, 0.16), inset 0 1px 2px #fff;
}
[data-theme="dark"] .sc-lens-outer {
  background: linear-gradient(145deg, #273043, #111622);
  box-shadow: 0 12px 24px rgba(0,0,0,0.6), inset 0 1px 1px rgba(255,255,255,0.18);
}
.sc-lens-inner {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: radial-gradient(circle at 38% 34%, rgba(56, 189, 248, 0.65) 0%, #0b2a5b 32%, #050b18 68%, #02040a 100%);
  border: 2px solid #09101d;
  box-shadow: inset 0 0 16px rgba(56, 189, 248, 0.42);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.sc-lens-arc {
  position: absolute;
  inset: 5px;
  border-radius: 50%;
  border: 1.5px solid transparent;
  border-top-color: rgba(224, 242, 254, 0.85);
  border-right-color: rgba(56, 189, 248, 0.45);
  transform: rotate(-28deg);
}
.sc-lens-readout {
  position: relative;
  z-index: 2;
  text-align: center;
  color: #f8fafc;
  display: flex;
  flex-direction: column;
  line-height: 1.1;
}
.sc-lens-readout strong { font-size: 13px; font-weight: 700; letter-spacing: -0.02em; }
.sc-lens-readout span { font-size: 6px; letter-spacing: 0.08em; opacity: 0.72; margin-top: 2px; }

.sc-right-col {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.sc-oled {
  height: 84px;
  border-radius: 11px;
  padding: 7px 9px 4px;
  background: linear-gradient(170deg, #0d1629 0%, #070d19 100%);
  border: 1px solid rgba(56, 189, 248, 0.22);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.08), 0 6px 14px rgba(15,23,42,0.16);
  display: flex;
  flex-direction: column;
}
.oled-head {
  display: flex;
  justify-content: space-between;
  font-size: 6.8px;
  letter-spacing: 0.07em;
  color: rgba(148, 163, 184, 0.8);
}
.oled-head strong { color: var(--accent); font-weight: 700; }
.oled-svg { width: 100%; flex: 1; display: block; }
.sc-btns { display: flex; gap: 8px; }
.sc-btn-dark {
  flex: 1;
  height: 32px;
  border-radius: 9px;
  background: linear-gradient(180deg, #162033, #0b111e);
  color: #f8fafc;
  font-size: 9.5px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  box-shadow: 0 5px 12px rgba(15, 23, 42, 0.2);
}
.sc-btn-lite {
  width: 52px;
  height: 32px;
  border-radius: 9px;
  background: #ffffff;
  border: 1px solid rgba(56, 189, 248, 0.36);
  color: #0284c7;
  font-size: 9px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 3px 8px rgba(14, 165, 233, 0.1);
}
[data-theme="dark"] .sc-btn-lite { background: rgba(56,189,248,0.12); color: #38bdf8; }

.scene-wire { clip-path: inset(0 50% 0 0); will-change: clip-path; }
.cad-svg { width: 100%; height: 100%; display: block; }

.curtain-rail {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 30px;
  margin-left: -15px;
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
  width: 18px;
  background: linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.28), transparent);
}
.rail-line {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 2px;
  background: linear-gradient(180deg, rgba(56,189,248,0.2), #38bdf8 20%, #e0f2fe 50%, #38bdf8 80%, rgba(56,189,248,0.2));
  box-shadow: 0 0 12px rgba(56, 189, 248, 0.85);
}
.rail-handle {
  position: relative;
  width: 22px;
  height: 38px;
  border-radius: 99px;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(10px);
  border: 1.5px solid #38bdf8;
  color: #0284c7;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 16px rgba(14, 165, 233, 0.35), 0 0 0 3px rgba(56, 189, 248, 0.16);
}
`,
    js: `
const box = document.getElementById('curtainBox');
const wireLayer = document.getElementById('wireLayer');
const rail = document.getElementById('curtainRail');
const oledLine = document.getElementById('oledLine');
const oledFill = document.getElementById('oledFill');
const cadLine = document.getElementById('cadLine');
const oledPct = document.getElementById('oledPct');
const idle = FORMA.createIdleController(box, 2200);
const pos = new FORMA.Spring(0.24, { stiffness: 240, damping: 26 });

function syncParams() {
  pos.damping = Number(FORMA.params.damping) || 26;
}
syncParams();
FORMA.onUpdate(syncParams);

let dragging = false;
function updateFromClientX(clientX) {
  const rect = box.getBoundingClientRect();
  pos.set(FORMA.clamp((clientX - rect.left) / rect.width, 0.08, 0.92));
  idle.markInput();
}

box.addEventListener('pointerdown', (e) => {
  dragging = true;
  box.setPointerCapture(e.pointerId);
  updateFromClientX(e.clientX);
});
box.addEventListener('pointermove', (e) => {
  if (dragging || e.pointerType === 'mouse') updateFromClientX(e.clientX);
});
box.addEventListener('pointerup', () => { dragging = false; });

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle && FORMA.params.autoSweep !== false) {
    pos.set(0.5 + 0.34 * Math.sin(elapsed * 0.85 - 1.35));
  }
  const v = pos.step(dt);
  wireLayer.style.clipPath = 'inset(0 ' + ((1 - v) * 100).toFixed(2) + '% 0 0)';
  rail.style.transform = 'translate3d(' + (v * 480).toFixed(2) + 'px, 0, 0)';

  // Synchronized caustic response curve on both Studio OLED and CAD Wireframe
  let od = '';
  let cd = '';
  for (let i = 0; i <= 30; i++) {
    const t = i / 30;
    const wave = Math.sin(t * Math.PI * 2.1 - elapsed * 2.2) * 12 + Math.cos(t * Math.PI * 3.4 + elapsed * 1.4) * 5;
    const oy = 30 - wave * 0.9;
    const ox = 4 + t * 148;
    od += (i === 0 ? 'M' : 'L') + ox.toFixed(1) + ' ' + oy.toFixed(1) + ' ';
    const cx = 242 + t * 134;
    const cy = 136 - wave * 1.05;
    cd += (i === 0 ? 'M' : 'L') + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' ';
  }
  oledLine.setAttribute('d', od);
  oledFill.setAttribute('d', od + 'L 152 54 L 4 54 Z');
  cadLine.setAttribute('d', cd);
  oledPct.textContent = (95.8 + Math.sin(elapsed * 1.7) * 1.1).toFixed(1) + '%';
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
      { key: 'tilt', labelZh: '微倾视角', labelEn: 'Subtle Tilt', type: 'range', defaultValue: 12, min: 0, max: 24, step: 1, unit: '°' },
    ],
    designNotes: {
      intentZh: '致敬苹果硬件发布会的精密光学镜头同轴剖面，清晰呈现蓝宝石镜片、钛金属壳体、堆叠 CMOS 传感器与钻石切角。',
      intentEn: 'Honors flagship optical engineering teardowns by illuminating coaxial sapphire, titanium, sensor, and chamfer rings.',
      useCasesZh: ['旗舰硬件官网详情页', '光学模组与芯片科普', '工业产品交互手册'],
      useCasesEn: ['Flagship hardware landing pages', 'Optical module explainers', 'Interactive spec sheets'],
      engineeringZh: ['SVG 精密折线引线与滑行光点同步绑定同轴 4 层结构，悬停任一卡片或镜环即瞬时切换高亮。'],
      engineeringEn: ['Synchronizes elbow SVG leader lines and glowing pulse dots with 4 coaxial hardware rings on hover or auto-patrol.'],
    },
    html: `
<div class="td-stage" id="tdStage">
  <!-- Background radial degree dial + elbow leader lines -->
  <svg class="td-svg" viewBox="0 0 492 296" width="492" height="296">
    <defs>
      <filter id="tdGlow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="2.6" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>
    <g id="tdTicks" stroke="rgba(148,163,184,0.16)" stroke-width="0.9"></g>
    <!-- 4 Elbow Leader Lines: 0=Sapphire(TL), 1=Titanium(TR), 2=Sensor(BL), 3=Bevel(BR) -->
    <g id="tdLines">
      <path class="td-leader" data-idx="0" d="M 140 76 L 164 76 L 214 114"/>
      <path class="td-leader" data-idx="1" d="M 352 76 L 328 76 L 298 106"/>
      <path class="td-leader" data-idx="2" d="M 140 220 L 166 220 L 234 156"/>
      <path class="td-leader" data-idx="3" d="M 352 220 L 326 220 L 284 180"/>
    </g>
    <g id="tdPulses" filter="url(#tdGlow)">
      <circle class="td-anchor" data-idx="0" cx="214" cy="114" r="2.6"/>
      <circle class="td-anchor" data-idx="1" cx="298" cy="106" r="2.6"/>
      <circle class="td-anchor" data-idx="2" cx="234" cy="156" r="2.6"/>
      <circle class="td-anchor" data-idx="3" cx="284" cy="180" r="2.6"/>
      <circle id="tdTravel" cx="214" cy="114" r="2.4" fill="#ffffff"/>
    </g>
  </svg>

  <!-- Coaxial Precision Optical Assembly -->
  <div class="td-core-wrap" id="tdCoreWrap">
    <div class="td-assembly" id="tdAssembly">
      <!-- 1: Titanium Housing -->
      <div class="ring-housing" data-idx="1">
        <i class="screw s-tl"></i><i class="screw s-tr"></i><i class="screw s-bl"></i><i class="screw s-br"></i>
      </div>
      <!-- 3: Metal Bevel -->
      <div class="ring-bevel" data-idx="3">
        <div class="bevel-arc"></div>
      </div>
      <!-- 0: Sapphire Lens -->
      <div class="ring-sapphire" data-idx="0">
        <div class="saph-gloss"></div>
        <div class="saph-rim"></div>
      </div>
      <!-- 2: Optical CMOS Sensor -->
      <div class="ring-sensor" data-idx="2">
        <div class="sensor-grid"></div>
      </div>
    </div>
  </div>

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
  width: 492px;
  height: 296px;
  border-radius: 18px;
  overflow: hidden;
  background: radial-gradient(circle at 50% 50%, rgba(14, 30, 56, 0.36) 0%, transparent 62%);
  border: 1px solid transparent;
}
[data-theme="light"] .td-stage {
  background: radial-gradient(circle at 50% 50%, #eef5ff 0%, #f8fafc 60%, #edf2f8 100%);
  border-color: rgba(15, 23, 42, 0.1);
  box-shadow: 0 18px 42px rgba(15, 23, 42, 0.1);
}
.td-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 6;
}
.td-leader {
  fill: none;
  stroke: rgba(148, 163, 184, 0.24);
  stroke-width: 1.1;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: stroke 200ms ease, stroke-width 200ms ease;
}
.td-leader.active {
  stroke: var(--accent);
  stroke-width: 1.45;
  filter: drop-shadow(0 0 5px var(--accent));
}
.td-anchor {
  fill: rgba(148, 163, 184, 0.45);
  transition: fill 200ms ease, r 200ms ease;
}
.td-anchor.active { fill: #e0f2fe; }

.td-core-wrap {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 186px;
  height: 186px;
  margin: -93px 0 0 -93px;
  perspective: 720px;
  z-index: 3;
}
.td-assembly {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  will-change: transform;
}
.ring-housing, .ring-bevel, .ring-sapphire, .ring-sensor {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  cursor: pointer;
  transition: box-shadow 220ms ease, border-color 220ms ease, filter 220ms ease;
}
.ring-housing {
  width: 174px;
  height: 174px;
  border-radius: 50%;
  background: radial-gradient(circle at 32% 28%, #272e3e 0%, #151923 52%, #0b0e15 100%);
  border: 1.5px solid rgba(148, 163, 184, 0.26);
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.72), inset 0 1px 1px rgba(255, 255, 255, 0.16);
}
.ring-housing.active {
  border-color: var(--accent);
  box-shadow: 0 0 0 1.5px var(--accent), 0 0 28px rgba(56, 189, 248, 0.42), inset 0 0 18px rgba(56, 189, 248, 0.24);
}
.screw {
  position: absolute;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #06080d;
  border: 0.7px solid rgba(255, 255, 255, 0.2);
}
.s-tl { left: 26px; top: 26px; }
.s-tr { right: 26px; top: 26px; }
.s-bl { left: 26px; bottom: 26px; }
.s-br { right: 26px; bottom: 26px; }

.ring-bevel {
  width: 138px;
  height: 138px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 35%, #1c2436, #0a0f1a 72%);
  border: 2px solid rgba(148, 163, 184, 0.28);
  box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.85), inset 0 -1px 2px rgba(255, 255, 255, 0.12);
}
.bevel-arc {
  position: absolute;
  inset: 5px;
  border-radius: 50%;
  border: 2px solid transparent;
  border-right-color: rgba(226, 232, 240, 0.55);
  border-bottom-color: rgba(56, 189, 248, 0.35);
  transform: rotate(15deg);
}
.ring-bevel.active {
  border-color: var(--accent);
  box-shadow: 0 0 22px rgba(56, 189, 248, 0.5), inset 0 0 16px rgba(56, 189, 248, 0.38);
}

.ring-sapphire {
  width: 108px;
  height: 108px;
  border-radius: 50%;
  background: radial-gradient(circle at 36% 32%, rgba(30, 88, 168, 0.28) 0%, rgba(15, 38, 92, 0.36) 44%, rgba(5, 11, 24, 0.96) 84%);
  border: 1.5px solid rgba(56, 189, 248, 0.24);
  box-shadow: inset 0 0 14px rgba(56, 189, 248, 0.14);
  overflow: hidden;
}
.saph-gloss {
  position: absolute;
  left: 12px;
  top: 10px;
  width: 44px;
  height: 28px;
  border-radius: 50%;
  background: radial-gradient(ellipse, rgba(224, 242, 254, 0.38), transparent 72%);
  transform: rotate(-30deg);
  transition: opacity 220ms ease;
}
.saph-rim {
  position: absolute;
  inset: 7px;
  border-radius: 50%;
  border: 1.5px solid transparent;
  border-right-color: rgba(224, 242, 254, 0.48);
  transform: rotate(22deg);
}
.ring-sapphire.active {
  border-color: #7dd3fc;
  background: radial-gradient(circle at 36% 32%, rgba(125, 211, 252, 0.62) 0%, rgba(37, 99, 235, 0.54) 40%, rgba(7, 22, 54, 0.92) 82%);
  box-shadow: 0 0 28px rgba(56, 189, 248, 0.58), inset 0 0 26px rgba(125, 211, 252, 0.52);
}
.ring-sapphire.active .saph-gloss {
  background: radial-gradient(ellipse, rgba(224, 242, 254, 0.85), transparent 72%);
}
.ring-sapphire.active .saph-rim {
  border-right-color: rgba(224, 242, 254, 0.94);
}

.ring-sensor {
  width: 44px;
  height: 44px;
  border-radius: 7px;
  background: linear-gradient(135deg, #0d182d 0%, #060a14 100%);
  border: 1.2px solid rgba(125, 211, 252, 0.2);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.72), inset 0 0 6px rgba(56, 189, 248, 0.12);
  overflow: hidden;
}
.sensor-grid {
  width: 100%;
  height: 100%;
  background-image:
    linear-gradient(to right, rgba(125, 211, 252, 0.15) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(125, 211, 252, 0.15) 1px, transparent 1px);
  background-size: 5.5px 5.5px;
}
.ring-sensor.active {
  border-color: #bae6fd;
  background: linear-gradient(135deg, #21457d 0%, #0d2044 100%);
  box-shadow: 0 0 24px rgba(56, 189, 248, 0.74), inset 0 0 14px rgba(186, 230, 253, 0.52);
}
.ring-sensor.active .sensor-grid {
  background-image:
    linear-gradient(to right, rgba(224, 242, 254, 0.68) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(224, 242, 254, 0.68) 1px, transparent 1px);
}

.td-card {
  position: absolute;
  z-index: 8;
  width: 124px;
  padding: 7px 9px;
  border-radius: 9px;
  background: rgba(11, 15, 24, 0.84);
  border: 1px solid rgba(148, 163, 184, 0.16);
  color: rgba(226, 232, 240, 0.65);
  text-align: left;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 2.5px;
  transition: border-color 200ms ease, background 200ms ease, box-shadow 200ms ease, color 200ms ease;
}
[data-theme="light"] .td-card {
  background: rgba(255, 255, 255, 0.88);
  border-color: rgba(15, 23, 42, 0.12);
  color: #475569;
}
.td-card strong { font-size: 7.4px; letter-spacing: 0.05em; font-weight: 700; white-space: nowrap; }
.td-card span { font-size: 6.4px; letter-spacing: 0.04em; opacity: 0.68; white-space: nowrap; }
.td-card.active {
  background: rgba(14, 24, 42, 0.94);
  border-color: var(--accent);
  color: #f8fafc;
  box-shadow: 0 0 0 1px rgba(56, 189, 248, 0.3), 0 8px 24px rgba(14, 165, 233, 0.25);
}
[data-theme="light"] .td-card.active {
  background: #ffffff;
  color: #0f172a;
}
.td-card.active span { color: var(--accent); opacity: 1; }
.card-tl { left: 16px; top: 58px; }
.card-tr { right: 16px; top: 58px; }
.card-bl { left: 16px; bottom: 58px; }
.card-br { right: 16px; bottom: 58px; }
`,
    js: `
const tdStage = document.getElementById('tdStage');
const tdTicks = document.getElementById('tdTicks');
const tdAssembly = document.getElementById('tdAssembly');
const tdTravel = document.getElementById('tdTravel');
const cards = Array.from(tdStage.querySelectorAll('.td-card'));
const leaders = Array.from(tdStage.querySelectorAll('.td-leader'));
const anchors = Array.from(tdStage.querySelectorAll('.td-anchor'));
const rings = Array.from(tdAssembly.querySelectorAll('[data-idx]'));
const idle = FORMA.createIdleController(tdStage, 2400);

// Populate subtle radial degree ticks around the coaxial assembly
const NS = 'http://www.w3.org/2000/svg';
for (let a = 0; a < 360; a += 10) {
  const rad = (a * Math.PI) / 180;
  const r1 = 98;
  const r2 = a % 30 === 0 ? 106 : 102;
  const ln = document.createElementNS(NS, 'line');
  ln.setAttribute('x1', (246 + Math.cos(rad) * r1).toFixed(1));
  ln.setAttribute('y1', (148 + Math.sin(rad) * r1).toFixed(1));
  ln.setAttribute('x2', (246 + Math.cos(rad) * r2).toFixed(1));
  ln.setAttribute('y2', (148 + Math.sin(rad) * r2).toFixed(1));
  tdTicks.appendChild(ln);
}

let activeIdx = 0;
const order = [1, 0, 2, 3];
const rx = new FORMA.Spring(0, { stiffness: 160, damping: 20 });
const ry = new FORMA.Spring(0, { stiffness: 160, damping: 20 });
const scaleSprings = [0, 1, 2, 3].map(() => new FORMA.Spring(1, { stiffness: 260, damping: 22 }));

function setActive(idx) {
  activeIdx = idx;
  cards.forEach((c) => c.classList.toggle('active', Number(c.dataset.idx) === idx));
  leaders.forEach((l) => l.classList.toggle('active', Number(l.dataset.idx) === idx));
  anchors.forEach((a) => a.classList.toggle('active', Number(a.dataset.idx) === idx));
  rings.forEach((r) => r.classList.toggle('active', Number(r.dataset.idx) === idx));
}
setActive(0);

cards.forEach((c) => {
  c.addEventListener('pointerenter', () => { setActive(Number(c.dataset.idx)); idle.markInput(); });
  c.addEventListener('click', () => { setActive(Number(c.dataset.idx)); idle.markInput(); });
});
rings.forEach((r) => {
  r.addEventListener('pointerenter', (e) => { e.stopPropagation(); setActive(Number(r.dataset.idx)); idle.markInput(); });
  r.addEventListener('click', (e) => { e.stopPropagation(); setActive(Number(r.dataset.idx)); idle.markInput(); });
});

tdStage.addEventListener('pointermove', (e) => {
  const rect = tdStage.getBoundingClientRect();
  const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
  const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  const maxTilt = Number(FORMA.params.tilt) ?? 12;
  rx.set(-ny * maxTilt);
  ry.set(nx * maxTilt);
  idle.markInput();
});

FORMA.createLoop(({ dt, elapsed }) => {
  const maxTilt = Number(FORMA.params.tilt) ?? 12;
  const gain = Number(FORMA.params.spread) || 1.0;

  if (idle.idle) {
    const autoIdx = order[Math.floor((elapsed * 0.95) % 4)];
    if (autoIdx !== activeIdx) setActive(autoIdx);
    rx.set(Math.sin(elapsed * 0.85) * (maxTilt * 0.45));
    ry.set(Math.cos(elapsed * 0.72) * (maxTilt * 0.55));
  }

  const tx = rx.step(dt);
  const ty = ry.step(dt);
  tdAssembly.style.transform = 'rotateX(' + tx.toFixed(2) + 'deg) rotateY(' + ty.toFixed(2) + 'deg)';

  const baseZMap = { 1: 0, 3: 6, 0: 12, 2: 18 };
  rings.forEach((r) => {
    const idx = Number(r.dataset.idx);
    scaleSprings[idx].set(idx === activeIdx ? 1 + 0.032 * gain : 1);
    const s = scaleSprings[idx].step(dt);
    const tz = (baseZMap[idx] || 0) + (idx === activeIdx ? 1.8 * gain : 0);
    r.style.transform = 'translate(-50%, -50%) translateZ(' + tz.toFixed(1) + 'px) scale(' + s.toFixed(3) + ')';
  });

  // Animate glowing pulse traveling along active leader line
  const activeLeader = leaders.find((l) => Number(l.dataset.idx) === activeIdx);
  if (activeLeader) {
    const len = activeLeader.getTotalLength() || 80;
    const p = (elapsed * 0.85) % 1;
    const pt = activeLeader.getPointAtLength(p * len);
    tdTravel.setAttribute('cx', pt.x.toFixed(1));
    tdTravel.setAttribute('cy', pt.y.toFixed(1));
    tdTravel.setAttribute('fill', FORMA.params.accent || '#38bdf8');
  }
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
  <div class="rm-stage">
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
          <!-- Dark Hero Card -->
          <div class="rb-card rb-hero">
            <div class="rb-hero-txt">
              <span class="rb-tag mono">SYSTEM · 01</span>
              <strong>Fluid Grid</strong>
              <span class="rb-sub">Zero-jank layout</span>
            </div>
            <svg class="rb-orbit" viewBox="0 0 64 64" width="54" height="54">
              <circle cx="32" cy="32" r="24" fill="none" stroke="rgba(56,189,248,0.18)" stroke-width="1.5"/>
              <path id="orbArc1" d="M 32 8 A 24 24 0 1 1 10 42" fill="none" stroke="#38bdf8" stroke-width="1.8" stroke-linecap="round"/>
              <path id="orbArc2" d="M 46 24 A 15 15 0 0 1 20 40" fill="none" stroke="rgba(224,242,254,0.8)" stroke-width="1.5" stroke-linecap="round"/>
              <circle cx="32" cy="32" r="10" fill="rgba(56,189,248,0.22)"/>
            </svg>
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
            <svg viewBox="0 0 100 44" width="100" height="44" class="rb-curve-svg">
              <path id="rmCurvePath" d="M 4 38 C 18 8, 34 6, 48 11 C 64 15, 80 12, 96 13" fill="none" stroke="#38bdf8" stroke-width="1.8" stroke-linecap="round"/>
              <circle id="rmCurveDot" cx="44" cy="10" r="2.8" fill="var(--accent)" stroke="#fff" stroke-width="1.2"/>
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
  width: 486px;
  height: 306px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 6px 0 4px;
}
.rm-seg {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 3.5px;
  border-radius: 99px;
  background: rgba(255, 255, 255, 0.92);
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
  font-size: 7.5px;
  font-weight: 600;
  letter-spacing: 0.05em;
  padding: 4.5px 10px;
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
  padding: 6px 0;
}
.rm-device {
  position: relative;
  width: 422px;
  height: 222px;
  border-radius: 16px;
  padding: 5px;
  background: linear-gradient(155deg, #f8fbff 0%, #e6eef8 100%);
  border: 1px solid rgba(148, 163, 184, 0.34);
  box-shadow: 0 16px 36px rgba(15, 23, 42, 0.09), inset 0 1px 0 #ffffff;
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
  top: 9px;
  left: 50%;
  width: 42px;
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
  padding: 8px 10px 9px;
  display: flex;
  flex-direction: column;
  gap: 7px;
  overflow: hidden;
  color: #0f172a;
}
[data-theme="dark"] .rm-screen {
  background: #0b101b;
  border-color: rgba(255, 255, 255, 0.06);
  color: #f1f5f9;
}
.rm-device[data-layout="mobile"] .rm-screen { padding-top: 18px; gap: 6px; }

.rm-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
}
.rm-nav-l { display: flex; align-items: center; gap: 10px; }
.rm-brand { font-size: 9.5px; font-weight: 800; letter-spacing: -0.02em; }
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
  grid-template-rows: 1.25fr 1fr;
  gap: 7px;
  min-height: 0;
}
.rm-device[data-layout="desktop"] .rb-hero { grid-column: span 2; }
.rm-device[data-layout="desktop"] .rb-tokens { grid-column: span 2; }

.rm-device[data-layout="tablet"] .rm-bento {
  grid-template-columns: repeat(2, 1fr);
  grid-template-rows: 1.1fr 0.95fr 0.72fr;
}
.rm-device[data-layout="tablet"] .rb-hero { grid-column: span 2; }
.rm-device[data-layout="tablet"] .rb-tokens { grid-column: span 2; }

.rm-device[data-layout="mobile"] .rm-bento {
  grid-template-columns: 1fr;
  grid-template-rows: 1.05fr 0.9fr 0.78fr 0.75fr;
  gap: 4.5px;
}
.rm-device[data-layout="mobile"] .rb-card { padding: 5px 8px; }
.rm-device[data-layout="mobile"] .rb-hero,
.rm-device[data-layout="mobile"] .rb-tokens { grid-column: span 1; }

.rb-card {
  border-radius: 10px;
  padding: 8px 10px;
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
  background: radial-gradient(circle at 75% 50%, #0e2445 0%, #071020 65%, #040812 100%);
  border-color: rgba(56, 189, 248, 0.22);
  color: #f8fafc;
}
.rb-hero-txt { display: flex; flex-direction: column; justify-content: space-between; height: 100%; }
.rb-tag { font-size: 6.5px; letter-spacing: 0.08em; color: #38bdf8; }
.rb-hero-txt strong { font-size: 13px; font-weight: 700; letter-spacing: -0.02em; }
.rm-device[data-layout="mobile"] .rb-hero-txt strong { font-size: 10.5px; }
.rb-sub { font-size: 7px; color: rgba(148, 163, 184, 0.78); }
.rb-orbit { flex-shrink: 0; will-change: transform; }
.rm-device[data-layout="mobile"] .rb-orbit { width: 36px; height: 36px; }

.rb-k { font-size: 6.5px; font-weight: 700; letter-spacing: 0.07em; color: #64748b; }
.rb-fps-row { display: flex; align-items: flex-end; justify-content: space-between; }
.rb-fps-val { display: flex; align-items: baseline; gap: 3px; }
.rb-fps-val strong { font-size: 16px; font-weight: 800; line-height: 1; letter-spacing: -0.03em; }
.rm-device[data-layout="mobile"] .rb-fps-val strong { font-size: 13px; }
.rb-fps-val span { font-size: 7px; font-weight: 700; color: #38bdf8; }
.rb-bars { display: flex; align-items: flex-end; gap: 2.5px; height: 22px; }
.rb-bars i { width: 3.5px; border-radius: 2px; background: rgba(56, 189, 248, 0.35); display: block; height: 50%; }
.rb-bars i:nth-child(4) { background: var(--accent); }

.rb-curve-svg { width: 100%; flex: 1; min-height: 0; display: block; }
.rb-tokens {
  background: linear-gradient(155deg, #f8fbff 0%, #eff6ff 100%);
  border-color: rgba(56, 189, 248, 0.22);
}
[data-theme="dark"] .rb-tokens { background: rgba(14, 24, 44, 0.72); }
.rb-chips { display: flex; flex-wrap: wrap; gap: 4px; }
.chip {
  font-size: 6.5px;
  font-weight: 600;
  padding: 2.5px 6px;
  border-radius: 5px;
  background: rgba(15, 23, 42, 0.05);
  color: #475569;
}
[data-theme="dark"] .chip { background: rgba(255,255,255,0.08); color: #cbd5e1; }
.chip.is-blue { background: rgba(37, 99, 235, 0.12); color: var(--accent); }

.rm-ruler {
  width: 422px;
  display: flex;
  align-items: center;
  gap: 6px;
  color: #3b82f6;
  will-change: width;
}
.r-tick { width: 1px; height: 7px; background: rgba(59, 130, 246, 0.55); display: block; }
.r-line { flex: 1; height: 1px; background: rgba(59, 130, 246, 0.35); display: block; }
.r-lbl { font-size: 7.5px; font-weight: 700; letter-spacing: 0.06em; white-space: nowrap; }
`,
    js: `
const wrap = document.getElementById('rmWrap');
const device = document.getElementById('rmDevice');
const ruler = document.getElementById('rmRuler');
const rmDim = document.getElementById('rmDim');
const tokHead = document.getElementById('tokHead');
const orbArc1 = document.getElementById('orbArc1');
const orbArc2 = document.getElementById('orbArc2');
const bars = Array.from(document.getElementById('rbBars').children);
const curveDot = document.getElementById('rmCurveDot');
const btns = Array.from(document.querySelectorAll('.seg-btn'));
const idle = FORMA.createIdleController(wrap, 2400);

const presets = {
  desktop: { w: 422, h: 222, r: 16, label: '1440 × 900 · 3-COL', tok: 'ADAPTIVE TOKENS · 3-COL' },
  tablet:  { w: 306, h: 228, r: 20, label: '834 × 1194 · 2-COL', tok: 'ADAPTIVE TOKENS · 2-COL' },
  mobile:  { w: 162, h: 238, r: 26, label: '390 × 844 · 1-COL', tok: 'ADAPTIVE TOKENS · 1-COL' },
};
const order = ['desktop', 'tablet', 'mobile'];
let mode = 'desktop';

const wSpring = new FORMA.Spring(422, { stiffness: 230, damping: 24 });
const hSpring = new FORMA.Spring(222, { stiffness: 230, damping: 24 });
const rSpring = new FORMA.Spring(16, { stiffness: 230, damping: 24 });

function syncStiffness() {
  const k = Number(FORMA.params.stiffness) || 230;
  wSpring.stiffness = hSpring.stiffness = rSpring.stiffness = k;
}
syncStiffness();
FORMA.onUpdate(syncStiffness);

function selectMode(m) {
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
  b.addEventListener('click', () => { selectMode(b.dataset.mode); idle.markInput(); });
});
device.addEventListener('click', () => {
  selectMode(order[(order.indexOf(mode) + 1) % order.length]);
  idle.markInput();
});

let cycleTimer = 0.25;
FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle && FORMA.params.autoCycle !== false) {
    cycleTimer += dt;
    if (cycleTimer > 1.75) {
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

  // Live micro-visualizations inside Fluid Grid dashboard
  orbArc1.setAttribute('transform', 'rotate(' + ((elapsed * 32) % 360).toFixed(1) + ' 32 32)');
  orbArc2.setAttribute('transform', 'rotate(' + ((-elapsed * 48) % 360).toFixed(1) + ' 32 32)');
  bars.forEach((b, i) => {
    const pct = 34 + Math.sin(elapsed * 3.1 + i * 0.9) * 28 + (i === 3 ? 26 : 12);
    b.style.height = FORMA.clamp(pct, 18, 96).toFixed(0) + '%';
  });
  const ct = 0.35 + 0.25 * Math.sin(elapsed * 1.5);
  curveDot.setAttribute('cx', (12 + ct * 78).toFixed(1));
  curveDot.setAttribute('cy', (11 + Math.sin(elapsed * 1.5) * 2.2).toFixed(1));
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
      { key: 'separation', labelZh: '展开高度', labelEn: 'Z Separation', type: 'range', defaultValue: 34, min: 16, max: 46, step: 2, unit: 'px' },
      { key: 'angle', labelZh: '旋转视角', labelEn: 'View Angle', type: 'range', defaultValue: 26, min: 10, max: 44, step: 1, unit: '°' },
    ],
    designNotes: {
      intentZh: '以等轴测建筑剖面直观拆解现代高光玻璃 UI 的四层光学结构：阴影基座、烟熏毛玻璃、矢量蓝图网格与顶层高光交互层。',
      intentEn: 'Dissects modern specular glass UI into Shadow Base, Frosted Surface, Vector Grid, and Specular UI layers.',
      useCasesZh: ['设计系统文档', '图形编辑器图层视图', '动效分层教学'],
      useCasesEn: ['Design system docs', 'Graphics editor layer inspector', 'Motion layering tutorials'],
      engineeringZh: ['通过精确等轴测矩阵投影计算每层角点坐标，实时驱动 SVG 垂直虚线对齐轨与右侧标注引线。'],
      engineeringEn: ['Computes exact isometric corner projections per frame to anchor vertical corner rails and callout leader lines with zero drift.'],
    },
    html: `
<div class="ex-stage" id="exStage">
  <div class="ex-ambient"></div>
  <!-- Isometric Planes Container (centered at x=166, y=148) -->
  <div class="ex-planes" id="exPlanes">
    <!-- 01 Shadow Base -->
    <div class="ex-plane p0" data-idx="0"></div>
    <!-- 02 Frosted Surface -->
    <div class="ex-plane p1" data-idx="1"></div>
    <!-- 03 Vector Grid -->
    <div class="ex-plane p2" data-idx="2">
      <div class="p2-grid"></div>
    </div>
    <!-- 04 Specular UI -->
    <div class="ex-plane p3" data-idx="3">
      <div class="p3-top">
        <i class="p3-dot"></i>
        <span class="p3-bar"></span>
        <span class="p3-pill-r"></span>
      </div>
      <div class="p3-body">
        <div class="p3-chart">
          <svg viewBox="0 0 92 42" width="92" height="42">
            <path id="exSpark" d="M 4 24 L 24 22 L 42 29 L 64 21 L 82 22" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
            <circle id="exSparkDot" cx="82" cy="22" r="3" fill="#ffffff"/>
          </svg>
        </div>
        <div class="p3-side">
          <div class="p3-tile"></div>
          <div class="p3-cta"></div>
        </div>
      </div>
    </div>
  </div>

  <!-- Exact Isometric Alignment Rails + Horizontal Callout Leaders -->
  <svg class="ex-svg" viewBox="0 0 492 296" width="492" height="296">
    <g id="exRails" stroke="rgba(56,189,248,0.28)" stroke-width="0.9" stroke-dasharray="2.5 2.5"></g>
    <g id="exLeaders"></g>
    <g id="exNodes"></g>
  </svg>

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
  width: 492px;
  height: 296px;
  border-radius: 18px;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  cursor: pointer;
}
[data-theme="light"] .ex-stage {
  background: radial-gradient(circle at 36% 50%, #eef5ff 0%, #f8fafc 65%);
  border: 1px solid rgba(15, 23, 42, 0.08);
}
.ex-ambient {
  position: absolute;
  left: 166px;
  top: 148px;
  width: 260px;
  height: 210px;
  transform: translate(-50%, -50%);
  background: radial-gradient(ellipse, rgba(14, 165, 233, 0.14) 0%, rgba(29, 78, 216, 0.05) 48%, transparent 72%);
  pointer-events: none;
}
.ex-planes {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 3;
}
.ex-plane {
  position: absolute;
  left: 166px;
  top: 148px;
  width: 170px;
  height: 112px;
  margin: -56px 0 0 -85px;
  border-radius: 14px;
  pointer-events: auto;
  transform-origin: center center;
  will-change: transform;
  transition: box-shadow 200ms ease, border-color 200ms ease;
}
.p0 {
  background: radial-gradient(circle at 50% 50%, rgba(16, 26, 46, 0.85), rgba(6, 10, 18, 0.94));
  border: 1.3px dashed rgba(100, 116, 139, 0.42);
  box-shadow: 0 18px 36px rgba(0, 0, 0, 0.72);
}
[data-theme="light"] .p0 { background: rgba(203, 213, 225, 0.72); border-color: rgba(15,23,42,0.28); }
.p1 {
  background: linear-gradient(145deg, rgba(24, 30, 44, 0.88), rgba(13, 17, 26, 0.92));
  border: 1.3px solid rgba(148, 163, 184, 0.34);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.14);
}
[data-theme="light"] .p1 { background: rgba(255,255,255,0.85); border-color: rgba(15,23,42,0.18); }
.p2 {
  background: rgba(14, 165, 233, 0.08);
  border: 1.3px solid rgba(56, 189, 248, 0.52);
  box-shadow: inset 0 0 16px rgba(56, 189, 248, 0.14);
  overflow: hidden;
}
.p2-grid {
  width: 100%;
  height: 100%;
  background-image:
    linear-gradient(to right, rgba(56, 189, 248, 0.28) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(56, 189, 248, 0.28) 1px, transparent 1px);
  background-size: 28px 28px;
}
.p3 {
  padding: 11px 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  background: linear-gradient(145deg, rgba(30, 44, 72, 0.84) 0%, rgba(15, 24, 42, 0.9) 62%, rgba(14, 165, 233, 0.22) 100%);
  border: 1.5px solid rgba(147, 197, 253, 0.56);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.5), inset 0 1px 1px rgba(255, 255, 255, 0.35);
}
[data-theme="light"] .p3 {
  background: linear-gradient(145deg, rgba(255,255,255,0.92), rgba(224,242,254,0.82));
  border-color: rgba(14, 165, 233, 0.6);
}
.ex-plane.is-hi {
  border-color: #7dd3fc;
  box-shadow: 0 0 0 1px rgba(56,189,248,0.4), 0 0 24px rgba(56,189,248,0.38);
}
.p3-top { display: flex; align-items: center; gap: 6px; }
.p3-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 8px var(--accent); display: block; }
.p3-bar { width: 58px; height: 5px; border-radius: 99px; background: rgba(241, 245, 249, 0.85); display: block; }
[data-theme="light"] .p3-bar { background: #1e293b; }
.p3-pill-r { margin-left: auto; width: 24px; height: 5px; border-radius: 99px; background: rgba(148, 163, 184, 0.35); display: block; }
.p3-body { flex: 1; display: grid; grid-template-columns: 1.38fr 1fr; gap: 7px; }
.p3-chart {
  border-radius: 8px;
  background: rgba(8, 14, 28, 0.52);
  border: 1px solid rgba(148, 163, 184, 0.16);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2px;
}
.p3-chart svg { width: 100%; height: 100%; }
.p3-side { display: flex; flex-direction: column; gap: 6px; }
.p3-tile {
  flex: 1;
  border-radius: 7px;
  background: rgba(148, 163, 184, 0.16);
  border: 1px solid rgba(255, 255, 255, 0.08);
}
.p3-cta {
  height: 22px;
  border-radius: 7px;
  background: linear-gradient(135deg, #38bdf8, #2563eb);
  box-shadow: 0 4px 14px rgba(56, 189, 248, 0.45);
}

.ex-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 5;
}
.ex-labels {
  position: absolute;
  right: 22px;
  top: 72px;
  bottom: 72px;
  width: 150px;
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
  color: rgba(226, 232, 240, 0.72);
  transition: color 180ms ease, transform 180ms ease;
}
[data-theme="light"] .ex-lbl-row { color: #475569; }
.ex-lbl-row.active { color: #ffffff; transform: translateX(2px); }
[data-theme="light"] .ex-lbl-row.active { color: #0f172a; }
.el-num { font-size: 7.5px; color: var(--accent); font-weight: 700; margin-top: 1.5px; opacity: 0.85; }
.el-text { display: flex; flex-direction: column; gap: 1.5px; }
.el-text strong { font-size: 8.5px; font-weight: 700; letter-spacing: 0.06em; line-height: 1.1; }
.el-text em { font-style: normal; font-size: 7.2px; opacity: 0.55; line-height: 1.1; }
`,
    js: `
const exStage = document.getElementById('exStage');
const planes = Array.from(exStage.querySelectorAll('.ex-plane'));
const labelRows = Array.from(exStage.querySelectorAll('.ex-lbl-row'));
const exRails = document.getElementById('exRails');
const exLeaders = document.getElementById('exLeaders');
const exNodes = document.getElementById('exNodes');
const exSpark = document.getElementById('exSpark');
const exSparkDot = document.getElementById('exSparkDot');
const idle = FORMA.createIdleController(exStage, 2400);

const NS = 'http://www.w3.org/2000/svg';
const railEls = [0, 1, 2, 3].map(() => {
  const ln = document.createElementNS(NS, 'line');
  exRails.appendChild(ln);
  return ln;
});
const leaderEls = [0, 1, 2, 3].map(() => {
  const p = document.createElementNS(NS, 'path');
  p.setAttribute('fill', 'none');
  p.setAttribute('stroke-width', '1');
  exLeaders.appendChild(p);
  return p;
});
const nodeEls = [0, 1, 2, 3].map(() => {
  const c = document.createElementNS(NS, 'circle');
  c.setAttribute('r', '2.4');
  exNodes.appendChild(c);
  return c;
});

let expanded = true;
let focusIdx = 3;
const factor = new FORMA.Spring(0.85, { stiffness: 170, damping: 20 });
const angSpring = new FORMA.Spring(26, { stiffness: 140, damping: 20 });

function setFocus(idx) {
  focusIdx = idx;
  planes.forEach((p) => p.classList.toggle('is-hi', Number(p.dataset.idx) === idx));
  labelRows.forEach((r) => r.classList.toggle('active', Number(r.dataset.idx) === idx));
}
setFocus(3);

exStage.addEventListener('click', () => {
  expanded = !expanded;
  factor.set(expanded ? 1 : 0.06);
  idle.markInput();
});
labelRows.forEach((r) => {
  r.addEventListener('pointerenter', () => { setFocus(Number(r.dataset.idx)); expanded = true; factor.set(1); idle.markInput(); });
  r.addEventListener('click', (e) => { e.stopPropagation(); setFocus(Number(r.dataset.idx)); expanded = true; factor.set(1); idle.markInput(); });
});
planes.forEach((p) => {
  p.addEventListener('pointerenter', () => { setFocus(Number(p.dataset.idx)); idle.markInput(); });
});
exStage.addEventListener('pointermove', (e) => {
  const rect = exStage.getBoundingClientRect();
  const nx = (e.clientX - rect.left) / rect.width - 0.5;
  const baseAng = Number(FORMA.params.angle) || 26;
  angSpring.set(baseAng + nx * 12);
  idle.markInput();
});

const CX = 166, CY = 148, HW = 85, HH = 56, SY = 0.54;
const labelYs = [212, 169, 126, 83]; // idx 0..3 -> bottom..top

function project(lx, ly, dy, rad) {
  const cos = Math.cos(rad), sin = Math.sin(rad);
  return {
    x: CX + (lx * cos - ly * sin),
    y: CY + dy + (lx * sin + ly * cos) * SY,
  };
}

FORMA.createLoop(({ dt, elapsed }) => {
  const baseAng = Number(FORMA.params.angle) || 26;
  const sep = Number(FORMA.params.separation) || 34;
  const acc = FORMA.params.accent || '#38bdf8';

  if (idle.idle) {
    // Smoothly breathe between compact stacked card and full exploded teardown
    const wave = 0.52 + 0.48 * Math.sin(elapsed * 1.08 - 0.8);
    factor.set(wave);
    angSpring.set(baseAng + Math.sin(elapsed * 0.6) * 4);
    const autoFocus = 3 - Math.floor((elapsed * 0.55) % 4);
    if (autoFocus !== focusIdx) setFocus(autoFocus);
  }

  const f = FORMA.clamp(factor.step(dt), 0.04, 1.15);
  const deg = angSpring.step(dt);
  const rad = (deg * Math.PI) / 180;

  // Position all 4 planes with exact isometric matrix
  const dys = [0, 1, 2, 3].map((idx) => (1.5 - idx) * sep * f);
  planes.forEach((p) => {
    const idx = Number(p.dataset.idx);
    const dy = dys[idx];
    p.style.transform = 'translate3d(0,' + dy.toFixed(2) + 'px,0) scaleY(' + SY + ') rotate(' + deg.toFixed(2) + 'deg)';
  });

  // Update 4 vertical corner alignment rails from bottom plane (0) to top plane (3)
  const corners = [[-HW, -HH], [HW, -HH], [HW, HH], [-HW, HH]];
  corners.forEach(([lx, ly], i) => {
    const pBot = project(lx, ly, dys[0], rad);
    const pTop = project(lx, ly, dys[3], rad);
    railEls[i].setAttribute('x1', pBot.x.toFixed(1));
    railEls[i].setAttribute('y1', pBot.y.toFixed(1));
    railEls[i].setAttribute('x2', pTop.x.toFixed(1));
    railEls[i].setAttribute('y2', pTop.y.toFixed(1));
    railEls[i].setAttribute('opacity', String(FORMA.clamp((f - 0.15) * 1.4, 0, 0.85)));
  });

  // Connect each plane's right-most corner (HW, HH*0.15) cleanly to its right-side callout label
  [0, 1, 2, 3].forEach((idx) => {
    const anchor = project(HW, 0, dys[idx], rad);
    const ly = labelYs[idx];
    const elbowX = 292;
    const endX = 314;
    const isAct = idx === focusIdx;
    leaderEls[idx].setAttribute('d', 'M ' + anchor.x.toFixed(1) + ' ' + anchor.y.toFixed(1) + ' L ' + elbowX + ' ' + ly + ' L ' + endX + ' ' + ly);
    leaderEls[idx].setAttribute('stroke', isAct ? acc : 'rgba(148,163,184,0.28)');
    leaderEls[idx].setAttribute('stroke-width', isAct ? '1.35' : '0.9');
    nodeEls[idx].setAttribute('cx', anchor.x.toFixed(1));
    nodeEls[idx].setAttribute('cy', anchor.y.toFixed(1));
    nodeEls[idx].setAttribute('fill', isAct ? '#ffffff' : acc);
    nodeEls[idx].setAttribute('opacity', isAct ? '1' : '0.65');
  });

  // Gentle live sparkline pulse on Layer 04 Specular UI
  const y1 = 22 + Math.sin(elapsed * 2.2) * 3;
  const y2 = 29 + Math.cos(elapsed * 2.2) * 3;
  const y3 = 20 + Math.sin(elapsed * 2.6 + 1) * 3;
  const y4 = 21 + Math.cos(elapsed * 2.0) * 2.5;
  exSpark.setAttribute('d', 'M 4 24 L 24 ' + y1.toFixed(1) + ' L 42 ' + y2.toFixed(1) + ' L 64 ' + y3.toFixed(1) + ' L 82 ' + y4.toFixed(1));
  exSparkDot.setAttribute('cy', y4.toFixed(1));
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
      engineeringZh: ['使用独立径向环境光斑与双层边框遮罩同步追踪椭圆轨道光源坐标，零重排 60fps 运行。'],
      engineeringEn: ['Couples an ambient radial bloom with a masked perimeter spotlight in rAF for razor-sharp 60fps catchlights.'],
    },
    html: `
<div class="cmd-stage" id="cmdStage">
  <div class="cmd-ambient" id="cmdAmbient"></div>
  <div class="cmd-stack">
    <button class="cmd-pill" id="cmdPill" type="button">
      <div class="cmd-rim" id="cmdRim"></div>
      <div class="cmd-inner">
        <svg class="cmd-search" viewBox="0 0 20 20" width="16" height="16">
          <circle cx="9" cy="9" r="5.5" fill="none" stroke="var(--accent)" stroke-width="1.8"/>
          <path d="M13.2 13.2L17 17" stroke="var(--accent)" stroke-width="1.8" stroke-linecap="round"/>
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
  width: 486px;
  height: 296px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-image: radial-gradient(rgba(148, 163, 184, 0.11) 0.9px, transparent 0.9px);
  background-size: 18px 18px;
  border-radius: 18px;
  overflow: hidden;
}
[data-theme="light"] .cmd-stage {
  background-color: #f8fafc;
  background-image: radial-gradient(rgba(15, 23, 42, 0.1) 0.9px, transparent 0.9px);
}
.cmd-ambient {
  position: absolute;
  left: 0;
  top: 0;
  width: 190px;
  height: 190px;
  margin: -95px 0 0 -95px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(56, 189, 248, 0.34) 0%, rgba(14, 165, 233, 0.12) 38%, transparent 70%);
  filter: blur(8px);
  pointer-events: none;
  will-change: transform;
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
  width: 344px;
  height: 54px;
  padding: 1.5px;
  border: none;
  border-radius: 15px;
  background: rgba(255, 255, 255, 0.08);
  box-shadow: 0 22px 52px rgba(0, 0, 0, 0.72);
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
  border-radius: 15px;
  background: radial-gradient(120px circle at var(--lx, 75%) var(--ly, 0%), #ffffff 0%, var(--accent) 32%, transparent 74%);
  pointer-events: none;
}
.cmd-inner {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 100%;
  border-radius: 13.5px;
  padding: 0 14px 0 16px;
  background: linear-gradient(180deg, #10131c 0%, #0a0c12 100%);
  display: flex;
  align-items: center;
  gap: 11px;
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
  background: radial-gradient(150px circle at var(--lx, 75%) var(--ly, 0%), rgba(56, 189, 248, 0.14), transparent 68%);
  pointer-events: none;
}
.cmd-search { flex-shrink: 0; position: relative; z-index: 2; opacity: 0.92; }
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
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.015em;
  transition: opacity 140ms ease;
}
.cmd-caret {
  width: 1.6px;
  height: 15px;
  background: var(--accent);
  border-radius: 1px;
  animation: cmdBlink 1.05s steps(2) infinite;
}
@keyframes cmdBlink { 0%, 100% { opacity: 0.9; } 50% { opacity: 0; } }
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
  width: 288px;
  height: 34px;
  padding: 0 13px;
  border-radius: 10px;
  background: rgba(12, 15, 22, 0.88);
  border: 1px solid rgba(255, 255, 255, 0.07);
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  gap: 9px;
  cursor: pointer;
  color: rgba(148, 163, 184, 0.85);
}
[data-theme="light"] .cmd-status {
  background: rgba(255, 255, 255, 0.88);
  border-color: rgba(15, 23, 42, 0.09);
  color: #475569;
  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.08);
}
.st-orb {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #e0f2fe;
  box-shadow: 0 0 8px 2px var(--accent);
  display: block;
  flex-shrink: 0;
}
.st-txt {
  font-size: 10px;
  letter-spacing: 0.03em;
  transition: opacity 140ms ease;
}
`,
    js: `
const cmdStage = document.getElementById('cmdStage');
const ambient = document.getElementById('cmdAmbient');
const pill = document.getElementById('cmdPill');
const rim = document.getElementById('cmdRim');
const statusBtn = document.getElementById('cmdStatus');
const queryEl = document.getElementById('cmdQuery');
const stTxt = document.getElementById('stTxt');
const idle = FORMA.createIdleController(cmdStage, 2400);

const commands = [
  { q: 'Deploy Shaders', st: 'GPU Pipeline · Ready' },
  { q: 'Sync Optics', st: 'Optical SDF · 1.52 IOR' },
  { q: 'Compile Spring', st: 'Physics Kernel · 60fps' },
  { q: 'Export Retina', st: 'Metal 2.0 · Zero Jank' },
];
let activeIdx = 0;
const lxSpring = new FORMA.Spring(280, { stiffness: 140, damping: 20 });
const lySpring = new FORMA.Spring(118, { stiffness: 140, damping: 20 });
const pressScale = new FORMA.Spring(1, { stiffness: 360, damping: 22 });

function setCommand(idx) {
  activeIdx = idx % commands.length;
  queryEl.textContent = commands[activeIdx].q;
  stTxt.textContent = commands[activeIdx].st;
}
setCommand(0);

function triggerNext() {
  setCommand(activeIdx + 1);
  pressScale.impulse(-0.6);
  idle.markInput();
}
pill.addEventListener('click', triggerNext);
statusBtn.addEventListener('click', triggerNext);

cmdStage.addEventListener('pointermove', (e) => {
  const r = cmdStage.getBoundingClientRect();
  lxSpring.set(e.clientX - r.left);
  lySpring.set(e.clientY - r.top);
  idle.markInput();
});

let switchTimer = 0;
FORMA.createLoop(({ dt, elapsed }) => {
  const intensity = Number(FORMA.params.beamIntensity) ?? 0.95;
  ambient.style.opacity = String(FORMA.clamp(intensity * 0.9, 0.2, 1));
  rim.style.opacity = String(FORMA.clamp(intensity, 0.25, 1));

  const sr = cmdStage.getBoundingClientRect();
  const pr = pill.getBoundingClientRect();
  const pcx = pr.left - sr.left + pr.width * 0.5;
  const pcy = pr.top - sr.top + pr.height * 0.5;

  if (idle.idle) {
    // Orbit specular point light smoothly along the perimeter of the command pill
    const theta = elapsed * 1.15 - 0.9;
    lxSpring.set(pcx + Math.cos(theta) * (pr.width * 0.52));
    lySpring.set(pcy + Math.sin(theta) * (pr.height * 0.62));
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

  ambient.style.transform = 'translate3d(' + gx.toFixed(1) + 'px,' + gy.toFixed(1) + 'px,0)';
  pill.style.transform = 'scale(' + sc.toFixed(3) + ')';
  pill.style.setProperty('--lx', (gx - (pr.left - sr.left)).toFixed(1) + 'px');
  pill.style.setProperty('--ly', (gy - (pr.top - sr.top)).toFixed(1) + 'px');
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
          <svg class="b-spark" viewBox="0 0 88 26" width="88" height="26">
            <path id="bSparkPath" d="M 2 14 Q 20 8, 38 14 T 86 13" fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-linecap="round"/>
          </svg>
        </div>
        <span class="b-foot">Deterministic 60fps pipeline</span>
      </div>
    </div>

    <div class="b-card b-tr">
      <div class="b-in b-in-center">
        <div class="b-hex-ring">
          <svg class="b-hex-svg" id="bHexSvg" viewBox="0 0 40 40" width="32" height="32">
            <polygon points="20,4 33,11.5 33,28.5 20,36 7,28.5 7,11.5" fill="rgba(56,189,248,0.12)" stroke="#bae6fd" stroke-width="1.6" stroke-linejoin="round"/>
            <path d="M20 4V20M20 20L33 11.5M20 20L7 11.5M20 20V36" stroke="var(--accent)" stroke-width="1.15" opacity="0.85"/>
            <circle cx="20" cy="20" r="2.6" fill="#ffffff"/>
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
          <span class="b-hz">60.0 HZ</span>
        </div>
        <svg class="b-osc" viewBox="0 0 216 54" width="216" height="54">
          <defs>
            <linearGradient id="oscArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.28"/>
              <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <path id="oscFill" fill="url(#oscArea)" d=""/>
          <path id="oscWaveB" fill="none" stroke="rgba(59,130,246,0.5)" stroke-width="1.3" stroke-linecap="round" d=""/>
          <path id="oscWaveA" fill="none" stroke="#e0f2fe" stroke-width="1.8" stroke-linecap="round" d=""/>
        </svg>
        <span class="b-foot mono">PHASE LOCKED · LOW JITTER</span>
      </div>
    </div>
  </div>
</div>`,
    css: `
.bento-stage {
  position: relative;
  width: 486px;
  height: 296px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-image: radial-gradient(rgba(148, 163, 184, 0.08) 0.85px, transparent 0.85px);
  background-size: 18px 18px;
  border-radius: 18px;
}
[data-theme="light"] .bento-stage {
  background-color: #f4f7fb;
  background-image: radial-gradient(rgba(15, 23, 42, 0.09) 0.85px, transparent 0.85px);
}
.bento-grid {
  width: 416px;
  height: 244px;
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  grid-template-rows: 1fr 1fr;
  gap: 10px;
  --spot-r: 165px;
  --spot-a: 0.92;
}
.b-tl { grid-column: span 7; }
.b-tr { grid-column: span 5; }
.b-bl { grid-column: span 5; }
.b-br { grid-column: span 7; }

.b-card {
  position: relative;
  border-radius: 14px;
  padding: 1px;
  background: radial-gradient(var(--spot-r) circle at var(--mx, 50%) var(--my, 50%), #e0f2fe 0%, var(--accent) 26%, rgba(148, 163, 184, 0.16) 56%, rgba(148, 163, 184, 0.08) 100%);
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
  border-radius: 13px;
  background:
    repeating-linear-gradient(90deg, rgba(255,255,255,0.015) 0 1px, transparent 1px 4px),
    linear-gradient(165deg, #0b0e16 0%, #05070c 100%);
  padding: 11px 13px;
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
  background: radial-gradient(var(--spot-r) circle at var(--mx, 50%) var(--my, 50%), rgba(56, 189, 248, 0.22), rgba(56, 189, 248, 0.05) 45%, transparent 72%);
  opacity: var(--spot-a);
  pointer-events: none;
}
.b-in > * { position: relative; z-index: 2; }
.b-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 7.2px;
  letter-spacing: 0.08em;
  color: rgba(148, 163, 184, 0.78);
}
.b-title { display: inline-flex; align-items: center; gap: 5px; }
.b-dot { width: 5px; height: 5px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 7px var(--accent); display: inline-block; }
.b-tag-cyan { color: var(--accent); font-weight: 700; }
.b-mid-tl { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.b-pct { font-size: 25px; font-weight: 700; letter-spacing: -0.03em; line-height: 1; }
.b-spark { width: 78px; height: 24px; flex-shrink: 0; opacity: 0.9; }
.b-foot { font-size: 7.5px; color: rgba(148, 163, 184, 0.62); letter-spacing: 0.03em; }

.b-in-center { align-items: center; justify-content: center; gap: 4px; text-align: center; }
.b-hex-ring {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(56, 189, 248, 0.2), rgba(15, 23, 42, 0.4) 70%);
  border: 1px solid rgba(56, 189, 248, 0.34);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 18px rgba(56, 189, 248, 0.22);
  margin-bottom: 2px;
}
.b-hex-svg { filter: drop-shadow(0 0 6px rgba(56, 189, 248, 0.65)); will-change: transform; }
.b-core-name { font-size: 11px; font-weight: 700; letter-spacing: -0.01em; }
.b-core-sub { font-size: 7px; letter-spacing: 0.08em; color: rgba(148, 163, 184, 0.68); }

.b-pill {
  padding: 2px 7px;
  border-radius: 99px;
  background: rgba(56, 189, 248, 0.14);
  border: 1px solid rgba(56, 189, 248, 0.28);
  color: var(--accent);
  font-weight: 700;
  font-size: 6.8px;
}
.b-ms { color: rgba(148, 163, 184, 0.72); }
.b-metal { font-size: 17px; font-weight: 700; letter-spacing: 0.02em; }
.b-leds { display: grid; grid-template-columns: repeat(10, 1fr); gap: 3.5px; }
.b-leds i {
  height: 7.5px;
  border-radius: 2px;
  background: rgba(148, 163, 184, 0.16);
  display: block;
  transition: background 140ms ease, box-shadow 140ms ease;
}
.b-leds i.on {
  background: var(--accent);
  box-shadow: 0 0 7px rgba(56, 189, 248, 0.65);
}

.b-hz { color: rgba(226, 232, 240, 0.85); font-weight: 600; }
[data-theme="light"] .b-hz { color: #0f172a; }
.b-osc { width: 100%; height: 52px; display: block; }
`,
    js: `
const bentoStage = document.getElementById('bentoStage');
const grid = document.getElementById('bentoGrid');
const cards = Array.from(grid.querySelectorAll('.b-card'));
const bPct = document.getElementById('bPct');
const bMs = document.getElementById('bMs');
const bSparkPath = document.getElementById('bSparkPath');
const bHexSvg = document.getElementById('bHexSvg');
const leds = Array.from(document.getElementById('bLeds').children);
const oscWaveA = document.getElementById('oscWaveA');
const oscWaveB = document.getElementById('oscWaveB');
const oscFill = document.getElementById('oscFill');
const idle = FORMA.createIdleController(bentoStage, 2200);

const lx = new FORMA.Spring(208, { stiffness: 170, damping: 22 });
const ly = new FORMA.Spring(122, { stiffness: 170, damping: 22 });

function syncParams() {
  grid.style.setProperty('--spot-r', (FORMA.params.spotRadius || 165) + 'px');
  grid.style.setProperty('--spot-a', String(FORMA.params.spotIntensity ?? 0.92));
}
syncParams();
FORMA.onUpdate(syncParams);

bentoStage.addEventListener('pointermove', (e) => {
  const rect = grid.getBoundingClientRect();
  lx.set(e.clientX - rect.left);
  ly.set(e.clientY - rect.top);
  idle.markInput();
});

FORMA.createLoop(({ dt, elapsed }) => {
  const rect = grid.getBoundingClientRect();
  if (idle.idle) {
    // Clockwise specular point light gliding smoothly across interior 1px borders
    const ang = elapsed * 0.92 - 0.5;
    lx.set(rect.width * (0.5 + 0.34 * Math.cos(ang)));
    ly.set(rect.height * (0.5 + 0.32 * Math.sin(ang)));
  }
  const gx = lx.step(dt);
  const gy = ly.step(dt);

  cards.forEach((c) => {
    const cr = c.getBoundingClientRect();
    c.style.setProperty('--mx', (gx - (cr.left - rect.left)).toFixed(1) + 'px');
    c.style.setProperty('--my', (gy - (cr.top - rect.top)).toFixed(1) + 'px');
  });

  // Top-left sparkline & SLA readout
  bPct.textContent = (99.97 + Math.sin(elapsed * 0.8) * 0.01).toFixed(2) + '%';
  let sp = '';
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const y = 13 + Math.sin(t * Math.PI * 2.4 - elapsed * 2.1) * 3.2;
    sp += (i === 0 ? 'M' : 'L') + (2 + t * 84).toFixed(1) + ' ' + y.toFixed(1) + ' ';
  }
  bSparkPath.setAttribute('d', sp);

  // Top-right hexagonal Shader Core subtle pulse
  bHexSvg.style.transform = 'scale(' + (1 + Math.sin(elapsed * 2.2) * 0.045).toFixed(3) + ') rotate(' + (Math.sin(elapsed * 0.9) * 8).toFixed(1) + 'deg)';

  // Bottom-left 10-cell ice-blue LED bar
  const litCount = Math.round(7.8 + Math.sin(elapsed * 2.4) * 1.1);
  leds.forEach((led, idx) => led.classList.toggle('on', idx < litCount));
  bMs.textContent = (0.41 + Math.cos(elapsed * 1.9) * 0.03).toFixed(2) + 'ms';

  // Bottom-right dual-trace harmonic sine oscilloscope
  let da = '', db = '';
  for (let i = 0; i <= 44; i++) {
    const t = i / 44;
    const x = 4 + t * 208;
    const env = Math.exp(-Math.pow((t - 0.54) / 0.24, 2));
    const ya = 32 - (Math.sin(t * Math.PI * 5.2 - elapsed * 3.8) * 16 * (0.35 + 0.65 * env) + env * 7);
    const yb = 32 - Math.sin(t * Math.PI * 4.2 - elapsed * 2.8 + 1.1) * 11 * (0.4 + 0.6 * Math.sin(t * Math.PI));
    da += (i === 0 ? 'M' : 'L') + x.toFixed(1) + ' ' + ya.toFixed(1) + ' ';
    db += (i === 0 ? 'M' : 'L') + x.toFixed(1) + ' ' + yb.toFixed(1) + ' ';
  }
  oscWaveA.setAttribute('d', da);
  oscWaveB.setAttribute('d', db);
  oscFill.setAttribute('d', da + 'L 212 54 L 4 54 Z');
});
`,
  },
  {
    slug: 'motion-titanium-card',
    section: 'motion',
    group: 'flagship',
    titleZh: '拉丝钛金属 3D 会员卡',
    titleEn: 'Brushed Titanium 3D Card',
    summaryZh: '浅色纯净工作台上的银白拉丝钛金属 Founding Member 3D 会员卡，随视角倾转呈现丝滑各向异性斜向金属扫光与激光蚀刻芯片。',
    summaryEn: 'Silver-alabaster horizontally brushed titanium 3D Founding Member card with anisotropic specular sweep and etched EMV chip.',
    tags: ['旗舰压轴', '3D 动效', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '钛金辉光色', labelEn: 'Titanium Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'tiltMax', labelZh: '最大倾角', labelEn: 'Max Tilt', type: 'range', defaultValue: 16, min: 8, max: 26, step: 1, unit: '°' },
      { key: 'sheen', labelZh: '扫光强度', labelEn: 'Sheen', type: 'range', defaultValue: 0.9, min: 0.2, max: 1.3, step: 0.05 },
    ],
    designNotes: {
      intentZh: '以极简银白水平拉丝钛金属、精细蚀刻排版与柔和漫反射阴影还原 Apple Card 级工业金属质感。',
      intentEn: 'Reproduces Apple-Card grade silver brushed titanium with horizontal micro-grain, laser-etched typography, and tilt-coupled sheen.',
      useCasesZh: ['高端创始会员通行证', '硬件序列号保修卡', '数字藏品 3D 展台'],
      useCasesEn: ['Founding membership passes', 'Hardware serial badges', '3D collectible showcases'],
      engineeringZh: ['双轴 Spring 同步驱动卡片 3D 倾角、各向异性斜向高光带与地面柔影偏移。'],
      engineeringEn: ['Dual-axis Springs couple 3D rotation, anisotropic diagonal sheen band, and soft ground shadow parallax.'],
    },
    html: `
<div class="ti-stage" id="tiStage">
  <div class="ti-shadow" id="tiShadow"></div>
  <div class="ti-card" id="tiCard">
    <div class="ti-grain"></div>
    <div class="ti-sheen" id="tiSheen"></div>
    <div class="ti-top">
      <div class="ti-brand">
        <span class="ti-mark">
          <svg viewBox="0 0 20 20" width="14" height="14">
            <rect x="2" y="2" width="16" height="16" rx="4.5" fill="none" stroke="#1e293b" stroke-width="2.1"/>
            <path d="M7.5 6.8h5.2v1.8H9.4v2h2.8v1.7H9.4v2.9H7.5V6.8z" fill="#1e293b"/>
          </svg>
        </span>
        <span class="ti-word">forma.</span>
      </div>
      <span class="ti-grade mono">TITANIUM · PRO</span>
    </div>

    <div class="ti-mid">
      <svg class="ti-chip" viewBox="0 0 42 32" width="40" height="30">
        <defs>
          <linearGradient id="tiChipGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="48%" stop-color="#dce3ec"/>
            <stop offset="100%" stop-color="#f1f5f9"/>
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="40" height="30" rx="6" fill="url(#tiChipGrad)" stroke="rgba(100,116,139,0.42)" stroke-width="1"/>
        <path d="M1 11.5H14.5M27.5 11.5H41M1 20.5H14.5M27.5 20.5H41M14.5 1V31M27.5 1V31" stroke="rgba(100,116,139,0.34)" stroke-width="0.9"/>
        <rect x="14.5" y="9" width="13" height="14" rx="2.5" fill="rgba(255,255,255,0.45)" stroke="rgba(100,116,139,0.32)" stroke-width="0.9"/>
      </svg>
    </div>

    <div class="ti-foot">
      <div>
        <strong class="ti-member mono">FOUNDING MEMBER</strong>
        <span class="ti-serial mono">NO. 042 / 100 · LIFETIME LOCK</span>
      </div>
      <span class="ti-year mono">2026</span>
    </div>
  </div>
</div>`,
    css: `
.ti-stage {
  position: relative;
  width: 468px;
  height: 292px;
  perspective: 960px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.ti-shadow {
  position: absolute;
  width: 318px;
  height: 186px;
  border-radius: 22px;
  background: radial-gradient(ellipse, rgba(15, 23, 42, 0.17) 0%, rgba(15, 23, 42, 0.06) 52%, transparent 76%);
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
  width: 336px;
  height: 210px;
  border-radius: 17px;
  padding: 20px 22px 19px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  color: #1e293b;
  background:
    linear-gradient(128deg, #edf1f6 0%, #d4dce6 26%, #e4e9f0 48%, #c7d1de 76%, #dfe5ee 100%);
  border: 1px solid rgba(148, 163, 184, 0.52);
  box-shadow:
    0 24px 48px rgba(15, 23, 42, 0.14),
    0 6px 14px rgba(15, 23, 42, 0.06),
    inset 0 1px 1px rgba(255, 255, 255, 0.96),
    inset 0 -1.5px 1px rgba(100, 116, 139, 0.42);
  overflow: hidden;
  transform-style: preserve-3d;
  cursor: pointer;
  will-change: transform;
}
.ti-grain {
  position: absolute;
  inset: 0;
  background:
    repeating-linear-gradient(0deg, rgba(15, 23, 42, 0.036) 0 1px, rgba(255, 255, 255, 0.28) 1px 2px, transparent 2px 3.4px),
    repeating-linear-gradient(0deg, rgba(71, 85, 105, 0.045) 0 2px, transparent 2px 8px);
  pointer-events: none;
}
.ti-sheen {
  position: absolute;
  inset: -65%;
  background: linear-gradient(
    114deg,
    transparent 28%,
    rgba(148, 163, 184, 0.14) 37%,
    rgba(255, 255, 255, 0.92) 47%,
    rgba(224, 242, 254, 0.48) 53%,
    rgba(148, 163, 184, 0.1) 60%,
    transparent 70%
  );
  pointer-events: none;
  will-change: transform;
}
.ti-top, .ti-mid, .ti-foot { position: relative; z-index: 2; }
.ti-top { display: flex; justify-content: space-between; align-items: center; }
.ti-brand { display: flex; align-items: center; gap: 6px; }
.ti-mark { display: inline-flex; align-items: center; justify-content: center; }
.ti-word { font-size: 16px; font-weight: 800; letter-spacing: -0.03em; color: #0f172a; }
.ti-grade { font-size: 8.5px; font-weight: 600; letter-spacing: 0.12em; color: #64748b; }
.ti-mid { display: flex; align-items: center; margin-top: 2px; }
.ti-chip { filter: drop-shadow(0 1px 2px rgba(15, 23, 42, 0.12)); }
.ti-foot { display: flex; justify-content: space-between; align-items: flex-end; }
.ti-member {
  display: block;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.12em;
  color: #1e293b;
  margin-bottom: 3px;
}
.ti-serial {
  display: block;
  font-size: 7.8px;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: #64748b;
}
.ti-year { font-size: 8.5px; font-weight: 600; letter-spacing: 0.08em; color: #64748b; }
`,
    js: `
const tiStage = document.getElementById('tiStage');
const tiCard = document.getElementById('tiCard');
const tiSheen = document.getElementById('tiSheen');
const tiShadow = document.getElementById('tiShadow');
const idle = FORMA.createIdleController(tiStage, 2200);

const rx = new FORMA.Spring(0, { stiffness: 175, damping: 20 });
const ry = new FORMA.Spring(0, { stiffness: 175, damping: 20 });
const sc = new FORMA.Spring(1, { stiffness: 320, damping: 24 });

tiStage.addEventListener('pointermove', (e) => {
  const rect = tiStage.getBoundingClientRect();
  const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
  const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  const maxT = Number(FORMA.params.tiltMax) || 16;
  rx.set(-ny * maxT);
  ry.set(nx * maxT);
  idle.markInput();
});
tiCard.addEventListener('pointerdown', () => { sc.set(0.97); idle.markInput(); });
window.addEventListener('pointerup', () => sc.set(1));

FORMA.createLoop(({ dt, elapsed }) => {
  const maxT = Number(FORMA.params.tiltMax) || 16;
  const sheenOp = Number(FORMA.params.sheen) ?? 0.9;
  tiSheen.style.opacity = String(sheenOp);

  if (idle.idle) {
    rx.set(Math.sin(elapsed * 1.15) * (maxT * 0.65));
    ry.set(Math.cos(elapsed * 0.92) * (maxT * 0.78));
  }
  const x = rx.step(dt);
  const y = ry.step(dt);
  const s = sc.step(dt);
  tiCard.style.transform = 'rotateX(' + x.toFixed(2) + 'deg) rotateY(' + y.toFixed(2) + 'deg) scale(' + s.toFixed(3) + ')';
  tiShadow.style.transform = 'translate3d(' + (-y * 1.05).toFixed(1) + 'px,' + (19 + x * 0.8).toFixed(1) + 'px,0)';
  const shift = (y / Math.max(1, maxT)) * 135 - (x / Math.max(1, maxT)) * 45;
  tiSheen.style.transform = 'translate3d(' + shift.toFixed(1) + 'px, 0, 0)';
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
      { key: 'tiltMax', labelZh: '倾斜幅度', labelEn: 'Tilt Range', type: 'range', defaultValue: 18, min: 8, max: 28, step: 1, unit: '°' },
      { key: 'chipGold', labelZh: '芯片光泽', labelEn: 'Chip Sheen', type: 'range', defaultValue: 1.05, min: 0.5, max: 1.5, step: 0.05 },
    ],
    designNotes: {
      intentZh: '高质感水平拉丝黑曜石钛合金表面与冰蓝棱边发光描边结合，打造极具未来工业感的暗夜金属金融卡。',
      intentEn: 'Pairs horizontally brushed dark titanium metal with an ice-blue rim glow and platinum EMV chip for restrained fintech luxury.',
      useCasesZh: ['高端数字钱包卡片', '金融 App 开卡引导页', '支付确认微交互'],
      useCasesEn: ['Digital wallet cards', 'Fintech onboarding', 'Payment confirmation stages'],
      engineeringZh: ['基于倾斜角实时偏移各向异性金属扫光与冰蓝棱边高光，点击卡片可切换完整卡号显隐。'],
      engineeringEn: ['Couples brushed metallic glare and luminous ice-blue rim glint to 3D tilt, with tactile press & card number reveal on click.'],
    },
    html: `
<div class="ob-stage" id="obStage">
  <div class="ob-floor-gleam" id="obFloor"></div>
  <div class="ob-card" id="obCard">
    <div class="ob-brush"></div>
    <div class="ob-glint" id="obGlint"></div>
    <div class="ob-rim" id="obRim"></div>

    <div class="ob-row ob-top">
      <div class="ob-brand-wrap">
        <span class="ob-brand">FORMA</span>
        <i class="ob-brand-dot"></i>
        <span class="ob-brand-sub">BLACK</span>
      </div>
      <svg class="ob-rings" viewBox="0 0 34 22" width="30" height="20">
        <circle cx="13" cy="11" r="8" fill="none" stroke="rgba(226,232,240,0.45)" stroke-width="1.3"/>
        <circle cx="21" cy="11" r="8" fill="none" stroke="var(--accent)" stroke-width="1.4"/>
      </svg>
    </div>

    <div class="ob-row ob-chip-row">
      <div class="ob-chip-left">
        <svg class="emv-chip" id="emvChip" viewBox="0 0 46 34" width="44" height="32">
          <defs>
            <linearGradient id="platGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#f8fafc"/>
              <stop offset="35%" stop-color="#94a3b8"/>
              <stop offset="68%" stop-color="#e2e8f0"/>
              <stop offset="100%" stop-color="#64748b"/>
            </linearGradient>
          </defs>
          <rect x="1" y="1" width="44" height="32" rx="6" fill="url(#platGrad)" stroke="rgba(255,255,255,0.55)" stroke-width="1"/>
          <path d="M1 12H16M30 12H45M1 22H16M30 22H45M16 1V33M30 1V33" stroke="rgba(15,23,42,0.58)" stroke-width="1.05"/>
          <rect x="16" y="10" width="14" height="14" rx="2.5" fill="rgba(255,255,255,0.22)" stroke="rgba(15,23,42,0.55)" stroke-width="1.05"/>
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
  width: 472px;
  height: 296px;
  perspective: 960px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(ellipse 74% 38% at 50% 88%, rgba(28, 78, 128, 0.28) 0%, rgba(12, 32, 58, 0.14) 50%, transparent 78%);
  border-radius: 18px;
}
.ob-floor-gleam {
  position: absolute;
  bottom: 16px;
  left: 50%;
  width: 400px;
  height: 36px;
  transform: translateX(-50%);
  background:
    linear-gradient(90deg, transparent 5%, rgba(125, 211, 252, 0.24) 36%, rgba(186, 230, 253, 0.42) 50%, rgba(125, 211, 252, 0.24) 64%, transparent 95%) 0 54% / 100% 1.5px no-repeat,
    radial-gradient(ellipse at 50% 50%, rgba(56, 189, 248, 0.34) 0%, rgba(14, 165, 233, 0.14) 45%, transparent 74%);
  filter: blur(5px);
  pointer-events: none;
  will-change: transform;
}
.ob-card {
  position: relative;
  width: 344px;
  height: 214px;
  border-radius: 17px;
  padding: 20px 22px 18px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  color: #e2e8f0;
  background:
    linear-gradient(128deg, #647185 0%, #2c3442 22%, #596578 46%, #1b202b 72%, #444e60 100%);
  border: 1px solid rgba(125, 211, 252, 0.42);
  box-shadow:
    0 26px 56px rgba(0, 0, 0, 0.78),
    0 0 32px rgba(56, 189, 248, 0.22),
    inset 0 1px 1px rgba(224, 242, 254, 0.62),
    inset 0 -1px 1px rgba(0, 0, 0, 0.76);
  overflow: hidden;
  cursor: pointer;
  will-change: transform;
}
.ob-brush {
  position: absolute;
  inset: 0;
  background:
    repeating-linear-gradient(0deg, rgba(255, 255, 255, 0.11) 0 1px, rgba(0, 0, 0, 0.24) 1px 2px, transparent 2px 3.2px),
    repeating-linear-gradient(0deg, rgba(224, 242, 254, 0.055) 0 2.5px, rgba(0, 0, 0, 0.12) 2.5px 6px);
  pointer-events: none;
  z-index: 1;
}
.ob-glint {
  position: absolute;
  inset: -60%;
  background:
    linear-gradient(
      118deg,
      transparent 22%,
      rgba(148, 163, 184, 0.16) 35%,
      rgba(226, 240, 255, 0.48) 47%,
      rgba(255, 255, 255, 0.62) 50%,
      rgba(125, 211, 252, 0.28) 54%,
      rgba(15, 23, 42, 0.22) 64%,
      transparent 76%
    );
  mix-blend-mode: screen;
  pointer-events: none;
  will-change: transform;
  z-index: 1;
}
.ob-rim {
  position: absolute;
  inset: 0;
  border-radius: 17px;
  padding: 1.5px;
  background: linear-gradient(128deg, rgba(186, 230, 253, 0.85) 0%, var(--accent) 26%, rgba(255, 255, 255, 0.12) 52%, var(--accent) 84%, rgba(186, 230, 253, 0.6) 100%);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
}
.ob-row, .ob-num { position: relative; z-index: 2; }
.ob-row { display: flex; justify-content: space-between; align-items: center; }
.ob-brand-wrap { display: flex; align-items: center; gap: 6px; }
.ob-brand { font-size: 11.5px; font-weight: 800; letter-spacing: 0.16em; color: rgba(241, 245, 249, 0.92); text-shadow: 0 1px 2px rgba(0,0,0,0.6); }
.ob-brand-dot { width: 4.5px; height: 4.5px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 7px var(--accent); display: inline-block; }
.ob-brand-sub { font-size: 8.5px; font-weight: 600; letter-spacing: 0.14em; color: rgba(203, 213, 225, 0.65); }
.ob-rings { filter: drop-shadow(0 0 6px rgba(56, 189, 248, 0.45)); }

.ob-chip-row { margin-top: 4px; }
.ob-chip-left { display: flex; align-items: center; gap: 10px; }
.emv-chip { filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.6)); }
.ob-nfc { color: rgba(226, 232, 240, 0.56); }
.ob-spec { font-size: 7.5px; letter-spacing: 0.12em; color: rgba(203, 213, 225, 0.45); }

.ob-num {
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.15em;
  color: rgba(241, 245, 249, 0.88);
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.65);
  margin-top: 6px;
}
.ob-bot { align-items: flex-end; }
.ob-cap { display: block; font-size: 6.5px; letter-spacing: 0.12em; color: rgba(203, 213, 225, 0.5); margin-bottom: 2px; }
.ob-val { font-size: 9.5px; font-weight: 700; letter-spacing: 0.1em; color: rgba(241, 245, 249, 0.88); text-shadow: 0 1px 2px rgba(0,0,0,0.6); }
.ob-tier { font-size: 8px; font-weight: 700; letter-spacing: 0.12em; color: rgba(224, 242, 254, 0.78); }
`,
    js: `
const obStage = document.getElementById('obStage');
const obCard = document.getElementById('obCard');
const obFloor = document.getElementById('obFloor');
const obGlint = document.getElementById('obGlint');
const obRim = document.getElementById('obRim');
const emvChip = document.getElementById('emvChip');
const obNum = document.getElementById('obNum');
const obStatus = document.getElementById('obStatus');
const idle = FORMA.createIdleController(obStage, 2200);

const rx = new FORMA.Spring(0, { stiffness: 170, damping: 20 });
const ry = new FORMA.Spring(0, { stiffness: 170, damping: 20 });
const sc = new FORMA.Spring(1, { stiffness: 320, damping: 24 });
let revealed = false;

obStage.addEventListener('pointermove', (e) => {
  const rect = obStage.getBoundingClientRect();
  const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
  const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  const maxT = Number(FORMA.params.tiltMax) || 18;
  rx.set(-ny * maxT);
  ry.set(nx * maxT);
  idle.markInput();
});
obCard.addEventListener('pointerdown', () => { sc.set(0.97); idle.markInput(); });
window.addEventListener('pointerup', () => sc.set(1));
obCard.addEventListener('click', () => {
  revealed = !revealed;
  obNum.textContent = revealed ? '4242  6380  1149  8840' : '4242  ••••  ••••  8840';
  obStatus.textContent = revealed ? 'UNLOCKED' : 'WORLD ELITE';
  idle.markInput();
});

FORMA.createLoop(({ dt, elapsed }) => {
  const maxT = Number(FORMA.params.tiltMax) || 18;
  const chipShine = Number(FORMA.params.chipGold) || 1.05;
  emvChip.style.filter = 'brightness(' + chipShine.toFixed(2) + ') drop-shadow(0 2px 6px rgba(0,0,0,0.6))';

  if (idle.idle) {
    rx.set(Math.sin(elapsed * 0.95) * (maxT * 0.52));
    ry.set(Math.cos(elapsed * 1.12) * (maxT * 0.65));
  }
  const x = rx.step(dt);
  const y = ry.step(dt);
  const s = sc.step(dt);

  obCard.style.transform = 'rotateX(' + x.toFixed(2) + 'deg) rotateY(' + y.toFixed(2) + 'deg) scale(' + s.toFixed(3) + ')';
  obFloor.style.transform = 'translate3d(calc(-50% + ' + (-y * 1.2).toFixed(1) + 'px), 0, 0)';
  const shiftX = (y / Math.max(1, maxT)) * 135 - (x / Math.max(1, maxT)) * 42;
  const shiftY = -(x / Math.max(1, maxT)) * 28;
  obGlint.style.transform = 'translate3d(' + shiftX.toFixed(1) + 'px,' + shiftY.toFixed(1) + 'px,0)';
  const rimAng = (128 + y * 2.2 - x * 1.1).toFixed(1);
  obRim.style.background = 'linear-gradient(' + rimAng + 'deg, rgba(186,230,253,0.9) 0%, var(--accent) 26%, rgba(255,255,255,0.14) 52%, var(--accent) 84%, rgba(186,230,253,0.65) 100%)';
});
`,
  },
];
