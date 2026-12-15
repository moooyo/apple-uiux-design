import type { ComponentItem } from '../../engine/types';

export const MOTION_GROUP_04: ComponentItem[] = [
  {
    slug: 'motion-mini-desktop',
    section: 'motion',
    group: 'flagship',
    titleZh: '液态玻璃迷你桌面 OS 预览',
    titleEn: 'Liquid Glass Mini Desktop OS',
    summaryZh: '带有可拖拽毛玻璃窗口与物理磁吸放大 Dock 栏的迷你 macOS 桌面交互沙盒。',
    summaryEn: 'Mini macOS desktop with draggable frosted glass windows and a reactive magnifying dock.',
    tags: ['旗舰压轴', '液态玻璃', '暗黑质感'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '主强调色', labelEn: 'Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'blur', labelZh: '玻璃模糊度', labelEn: 'Glass Blur', type: 'range', defaultValue: 18, min: 6, max: 30, step: 1, unit: 'px' },
      { key: 'dockScale', labelZh: 'Dock 放大倍率', labelEn: 'Dock Scale', type: 'range', defaultValue: 1.48, min: 1.15, max: 1.75, step: 0.05, unit: 'x' },
    ],
    designNotes: {
      intentZh: '浓缩桌面级多窗口深度层级、实时玻璃模糊与 Dock 弹簧邻近放大算法。',
      intentEn: 'Distills multi-window desktop depth, live frosted glass, and proximity-driven dock magnification.',
      useCasesZh: ['产品官网英雄区演示', '桌面软件交互预演', '空间计算 UI 原型'],
      useCasesEn: ['Product landing hero demos', 'Desktop workflow previews', 'Spatial UI prototypes'],
      engineeringZh: ['使用独立 Spring 实例驱动每个 Dock 图标的缩放与抬升。', '拖拽窗口时自动切换聚焦层级并约束在画布安全边距内。'],
      engineeringEn: ['Drives each dock icon scale and lift with dedicated Spring instances.', 'Raises window z-index on drag while clamping inside safe stage bounds.'],
    },
    html: `
<div class="os-frame" id="osFrame">
  <div class="os-wallpaper">
    <div class="orb orb-a"></div>
    <div class="orb orb-b"></div>
    <div class="orb orb-c"></div>
  </div>
  <div class="os-menubar">
    <div class="mb-left">
      <span class="mb-apple"></span>
      <span class="mb-app">FormaOS</span>
      <span class="mb-item">File</span>
      <span class="mb-item">View</span>
    </div>
    <div class="mb-right mono">
      <span class="mb-dot"></span>
      <span id="osClock">09:41</span>
    </div>
  </div>

  <div class="os-window win-back" id="winMetrics" data-win="metrics">
    <div class="win-bar" data-drag="winMetrics">
      <div class="lights"><i class="l-r"></i><i class="l-y"></i><i class="l-g"></i></div>
      <span class="win-title">Telemetry</span>
    </div>
    <div class="win-body metrics-body">
      <div class="m-row">
        <span>GPU</span>
        <div class="m-bar"><div class="m-fill" id="barGpu"></div></div>
        <span class="mono" id="valGpu">64%</span>
      </div>
      <div class="m-row">
        <span>FPS</span>
        <div class="m-bar"><div class="m-fill" id="barFps"></div></div>
        <span class="mono">60</span>
      </div>
      <div class="m-row">
        <span>MEM</span>
        <div class="m-bar"><div class="m-fill" id="barMem"></div></div>
        <span class="mono" id="valMem">42%</span>
      </div>
    </div>
  </div>

  <div class="os-window win-front" id="winStudio" data-win="studio">
    <div class="win-bar" data-drag="winStudio">
      <div class="lights"><i class="l-r"></i><i class="l-y"></i><i class="l-g"></i></div>
      <span class="win-title">Spring Inspector</span>
    </div>
    <div class="win-body studio-body">
      <svg class="wave-svg" viewBox="0 0 180 64" width="180" height="64">
        <defs>
          <linearGradient id="waveGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.25"/>
            <stop offset="50%" stop-color="var(--accent)" stop-opacity="1"/>
            <stop offset="100%" stop-color="#a78bfa" stop-opacity="0.8"/>
          </linearGradient>
        </defs>
        <path class="wave-grid" d="M0 32 H180 M0 16 H180 M0 48 H180" />
        <path id="wavePath" class="wave-line" d="" />
        <circle id="waveDot" cx="90" cy="32" r="3.5" fill="var(--accent)" />
      </svg>
      <div class="studio-meta mono">
        <span>k=320</span>
        <span>c=26</span>
        <span class="accent-txt">60fps</span>
      </div>
    </div>
  </div>

  <div class="os-dock" id="osDock">
    <button class="dock-btn" data-idx="0" aria-label="Finder" style="--ic:#38bdf8"><svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4" fill="currentColor" opacity="0.25"/><path d="M9 10v2m6-2v2M8.5 15c1.5 1.4 5.5 1.4 7 0" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg></button>
    <button class="dock-btn" data-idx="1" aria-label="Canvas" style="--ic:#a78bfa"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/></svg></button>
    <button class="dock-btn" data-idx="2" aria-label="Code" style="--ic:#34d399"><svg viewBox="0 0 24 24"><path d="M9 8l-4 4 4 4M15 8l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    <button class="dock-btn" data-idx="3" aria-label="Sound" style="--ic:#fb923c"><svg viewBox="0 0 24 24"><path d="M6 14v-4m4 7V7m4 9V8m4 6v-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>
    <button class="dock-btn" data-idx="4" aria-label="Mail" style="--ic:#60a5fa"><svg viewBox="0 0 24 24"><rect x="4" y="6" width="16" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M5 7.5l7 5 7-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>
    <button class="dock-btn" data-idx="5" aria-label="Settings" style="--ic:#f472b6"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 4v2m0 12v2M4 12h2m12 0h2M6.3 6.3l1.4 1.4m8.6 8.6l1.4 1.4M17.7 6.3l-1.4 1.4M7.7 16.3l-1.4 1.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>
  </div>
</div>`,
    css: `
.os-frame {
  position: relative;
  width: 484px;
  height: 294px;
  border-radius: 18px;
  overflow: hidden;
  border: 1px solid var(--line-strong);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255,255,255,0.16);
  background: #090b12;
  --os-blur: 18px;
}
[data-theme="light"] .os-frame {
  background: #dfe7f2;
  box-shadow: 0 20px 50px rgba(15, 23, 42, 0.16), inset 0 1px 0 rgba(255,255,255,0.9);
}
.os-wallpaper {
  position: absolute;
  inset: 0;
  overflow: hidden;
}
.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(42px);
  opacity: 0.72;
  will-change: transform;
}
.orb-a { width: 240px; height: 240px; left: -40px; top: -50px; background: radial-gradient(circle, var(--accent), transparent 70%); }
.orb-b { width: 260px; height: 260px; right: -40px; top: 10px; background: radial-gradient(circle, #6366f1, transparent 70%); }
.orb-c { width: 220px; height: 220px; left: 130px; bottom: -80px; background: radial-gradient(circle, #0ea5e9, transparent 70%); }
[data-theme="light"] .orb { opacity: 0.42; }

.os-menubar {
  position: relative;
  z-index: 20;
  height: 24px;
  padding: 0 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 10px;
  color: rgba(255,255,255,0.88);
  background: rgba(12, 14, 20, 0.45);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid rgba(255,255,255,0.08);
}
[data-theme="light"] .os-menubar {
  color: rgba(17,17,17,0.85);
  background: rgba(255,255,255,0.55);
  border-bottom-color: rgba(0,0,0,0.06);
}
.mb-left, .mb-right { display: flex; align-items: center; gap: 10px; }
.mb-apple { width: 8px; height: 8px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 8px var(--accent); }
.mb-app { font-weight: 600; }
.mb-item { opacity: 0.65; }
.mb-dot { width: 6px; height: 6px; border-radius: 50%; background: #30d158; }

.os-window {
  position: absolute;
  border-radius: 12px;
  background: rgba(20, 22, 30, 0.62);
  backdrop-filter: blur(var(--os-blur));
  -webkit-backdrop-filter: blur(var(--os-blur));
  border: 1px solid rgba(255,255,255,0.16);
  box-shadow: 0 16px 36px rgba(0,0,0,0.38), inset 0 1px 0 rgba(255,255,255,0.2);
  color: #f5f5f7;
  will-change: transform;
}
[data-theme="light"] .os-window {
  background: rgba(255,255,255,0.72);
  border-color: rgba(255,255,255,0.88);
  box-shadow: 0 16px 32px rgba(15,23,42,0.14), inset 0 1px 0 #fff;
  color: #111;
}
.win-back { width: 196px; left: 26px; top: 44px; z-index: 4; }
.win-front { width: 212px; left: 238px; top: 56px; z-index: 8; }
.win-bar {
  height: 24px;
  padding: 0 9px;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: grab;
  border-bottom: 1px solid rgba(255,255,255,0.08);
}
[data-theme="light"] .win-bar { border-bottom-color: rgba(0,0,0,0.06); }
.win-bar:active { cursor: grabbing; }
.lights { display: flex; gap: 5px; }
.lights i { width: 7px; height: 7px; border-radius: 50%; display: block; }
.l-r { background: #ff5f57; }
.l-y { background: #febc2e; }
.l-g { background: #28c840; }
.win-title { font-size: 10px; font-weight: 600; opacity: 0.8; letter-spacing: 0.01em; }
.win-body { padding: 10px 12px 12px; }

.metrics-body { display: flex; flex-direction: column; gap: 9px; font-size: 10px; }
.m-row { display: grid; grid-template-columns: 28px 1fr 28px; align-items: center; gap: 7px; }
.m-bar { height: 6px; border-radius: 99px; background: rgba(255,255,255,0.1); overflow: hidden; }
[data-theme="light"] .m-bar { background: rgba(0,0,0,0.08); }
.m-fill { height: 100%; border-radius: 99px; background: linear-gradient(90deg, var(--accent), #818cf8); width: 60%; }

.studio-body { display: flex; flex-direction: column; gap: 6px; }
.wave-svg { width: 100%; height: 62px; display: block; }
.wave-grid { stroke: rgba(255,255,255,0.08); stroke-width: 1; }
[data-theme="light"] .wave-grid { stroke: rgba(0,0,0,0.08); }
.wave-line { fill: none; stroke: url(#waveGrad); stroke-width: 2.2; stroke-linecap: round; }
.studio-meta { display: flex; justify-content: space-between; font-size: 9.5px; opacity: 0.8; }
.accent-txt { color: var(--accent); font-weight: 600; }

.os-dock {
  position: absolute;
  left: 50%;
  bottom: 10px;
  transform: translateX(-50%);
  z-index: 25;
  display: flex;
  align-items: flex-end;
  gap: 7px;
  padding: 6px 10px;
  border-radius: 15px;
  background: rgba(24, 26, 34, 0.58);
  backdrop-filter: blur(var(--os-blur));
  -webkit-backdrop-filter: blur(var(--os-blur));
  border: 1px solid rgba(255,255,255,0.18);
  box-shadow: 0 10px 28px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.22);
}
[data-theme="light"] .os-dock {
  background: rgba(255,255,255,0.65);
  border-color: rgba(255,255,255,0.9);
  box-shadow: 0 10px 24px rgba(15,23,42,0.14);
}
.dock-btn {
  width: 32px;
  height: 32px;
  border: 1px solid rgba(255,255,255,0.18);
  border-radius: 9px;
  background: linear-gradient(155deg, rgba(255,255,255,0.16), rgba(255,255,255,0.04));
  color: var(--ic);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  transform-origin: center bottom;
  will-change: transform;
}
[data-theme="light"] .dock-btn {
  background: linear-gradient(155deg, #fff, rgba(240,244,250,0.85));
  border-color: rgba(0,0,0,0.08);
}
.dock-btn svg { width: 18px; height: 18px; }
`,
    js: `
const frame = document.getElementById('osFrame');
const dock = document.getElementById('osDock');
const dockBtns = Array.from(dock.querySelectorAll('.dock-btn'));
const wavePath = document.getElementById('wavePath');
const waveDot = document.getElementById('waveDot');
const barGpu = document.getElementById('barGpu');
const barFps = document.getElementById('barFps');
const barMem = document.getElementById('barMem');
const valGpu = document.getElementById('valGpu');
const valMem = document.getElementById('valMem');
const orbs = Array.from(frame.querySelectorAll('.orb'));
const idle = FORMA.createIdleController(frame, 2400);

const dockSprings = dockBtns.map(() => new FORMA.Spring(1, { stiffness: 360, damping: 22 }));
const bounceSprings = dockBtns.map(() => new FORMA.Spring(0, { stiffness: 320, damping: 16 }));
let pointerDockX = null;
let zTop = 10;

function applyParams() {
  frame.style.setProperty('--os-blur', (FORMA.params.blur || 18) + 'px');
}
applyParams();
FORMA.onUpdate(applyParams);

dock.addEventListener('pointermove', (e) => {
  const rect = dock.getBoundingClientRect();
  pointerDockX = e.clientX - rect.left;
  idle.markInput();
});
dock.addEventListener('pointerleave', () => {
  pointerDockX = null;
});
dockBtns.forEach((btn, idx) => {
  btn.addEventListener('click', () => {
    bounceSprings[idx].impulse(-130);
    idle.markInput();
  });
});

// Draggable windows
const winStates = new Map();
frame.querySelectorAll('.os-window').forEach((win) => {
  const state = {
    x: new FORMA.Spring(0, { stiffness: 260, damping: 24 }),
    y: new FORMA.Spring(0, { stiffness: 260, damping: 24 }),
    dragging: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
  };
  winStates.set(win.id, { win, state });
  const bar = win.querySelector('.win-bar');
  win.addEventListener('pointerdown', () => {
    zTop += 1;
    win.style.zIndex = String(zTop);
  });
  bar.addEventListener('pointerdown', (e) => {
    state.dragging = true;
    state.startX = e.clientX;
    state.startY = e.clientY;
    state.origX = state.x.target;
    state.origY = state.y.target;
    bar.setPointerCapture(e.pointerId);
    idle.markInput();
  });
  bar.addEventListener('pointermove', (e) => {
    if (!state.dragging) return;
    const dx = FORMA.clamp(state.origX + (e.clientX - state.startX), -160, 160);
    const dy = FORMA.clamp(state.origY + (e.clientY - state.startY), -36, 90);
    state.x.set(dx);
    state.y.set(dy);
    idle.markInput();
  });
  bar.addEventListener('pointerup', () => {
    state.dragging = false;
  });
});

FORMA.createLoop(({ dt, elapsed }) => {
  // Wallpaper subtle drift
  orbs[0].style.transform = 'translate3d(' + (Math.sin(elapsed * 0.6) * 18) + 'px,' + (Math.cos(elapsed * 0.5) * 12) + 'px,0)';
  orbs[1].style.transform = 'translate3d(' + (Math.cos(elapsed * 0.45) * 16) + 'px,' + (Math.sin(elapsed * 0.55) * 14) + 'px,0)';
  orbs[2].style.transform = 'translate3d(' + (Math.sin(elapsed * 0.4 + 1) * 20) + 'px,' + (Math.cos(elapsed * 0.6) * 10) + 'px,0)';

  // Live telemetry + wave
  let d = '';
  for (let x = 0; x <= 180; x += 6) {
    const t = x / 180;
    const env = Math.sin(t * Math.PI);
    const y = 32 - Math.sin(t * 9.5 - elapsed * 3.4) * 19 * env;
    d += (x === 0 ? 'M' : 'L') + x + ' ' + y.toFixed(1) + ' ';
  }
  wavePath.setAttribute('d', d);
  const dotX = ((elapsed * 42) % 164) + 8;
  const dotT = dotX / 180;
  const dotY = 32 - Math.sin(dotT * 9.5 - elapsed * 3.4) * 19 * Math.sin(dotT * Math.PI);
  waveDot.setAttribute('cx', dotX.toFixed(1));
  waveDot.setAttribute('cy', dotY.toFixed(1));

  const gpu = Math.round(58 + Math.sin(elapsed * 1.4) * 16);
  const mem = Math.round(44 + Math.cos(elapsed * 0.9) * 8);
  barGpu.style.width = gpu + '%';
  barFps.style.width = '96%';
  barMem.style.width = mem + '%';
  valGpu.textContent = gpu + '%';
  valMem.textContent = mem + '%';

  // Idle dock & gentle window float
  const dockRect = dock.getBoundingClientRect();
  const maxScale = Number(FORMA.params.dockScale) || 1.48;
  const virtualX = idle.idle ? (0.5 + 0.42 * Math.sin(elapsed * 1.35)) * dockRect.width : pointerDockX;

  dockBtns.forEach((btn, i) => {
    const btnCenter = (i + 0.5) * (dockRect.width / dockBtns.length);
    let targetScale = 1;
    if (virtualX !== null) {
      const dist = Math.abs(virtualX - btnCenter);
      const influence = Math.max(0, 1 - dist / 74);
      targetScale = 1 + (maxScale - 1) * (influence * influence);
    }
    dockSprings[i].set(targetScale);
    const sc = dockSprings[i].step(dt);
    const bounce = bounceSprings[i].step(dt);
    const lift = -(sc - 1) * 18 + bounce;
    btn.style.transform = 'translate3d(0,' + lift.toFixed(2) + 'px,0) scale(' + sc.toFixed(3) + ')';
  });

  winStates.forEach(({ win, state }, id) => {
    if (idle.idle && !state.dragging) {
      const phase = id === 'winStudio' ? 0 : 1.7;
      state.x.set(Math.sin(elapsed * 0.7 + phase) * 6);
      state.y.set(Math.cos(elapsed * 0.9 + phase) * 4);
    }
    const wx = state.x.step(dt);
    const wy = state.y.step(dt);
    win.style.transform = 'translate3d(' + wx.toFixed(2) + 'px,' + wy.toFixed(2) + 'px,0)';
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
    summaryZh: '四节点 AI 流水线画布，数据激光脉冲沿平滑贝塞尔曲线实时流动，支持节点拖拽与点击触发脉冲。',
    summaryEn: '4-node AI pipeline canvas with glowing laser data pulses streaming along live draggable bezier wires.',
    tags: ['旗舰压轴', 'AI 交互', '暗黑质感'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '激光色调', labelEn: 'Laser Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'pulseSpeed', labelZh: '脉冲流速', labelEn: 'Pulse Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1, unit: 'x' },
      { key: 'glow', labelZh: '辉光强度', labelEn: 'Glow', type: 'range', defaultValue: 1.0, min: 0.3, max: 1.8, step: 0.1 },
    ],
    designNotes: {
      intentZh: '可视化 AI 代理编排中的实时 token 路由与多阶段推理管线。',
      intentEn: 'Visualizes real-time token routing and multi-stage agent inference pipelines.',
      useCasesZh: ['AI Agent 编排器', '数据管线监控面板', '低代码自动化画布'],
      useCasesEn: ['AI Agent orchestrators', 'Data pipeline monitors', 'Automation canvases'],
      engineeringZh: ['利用 SVG path.getPointAtLength 在任意拖拽形变的贝塞尔曲线上精确插值激光粒子。'],
      engineeringEn: ['Uses SVG getPointAtLength to interpolate laser particles accurately across dynamically dragged bezier paths.'],
    },
    html: `
<div class="flow-board" id="flowBoard">
  <svg class="flow-svg" id="flowSvg" viewBox="0 0 490 296" width="490" height="296">
    <defs>
      <filter id="laserGlow" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="3.5" result="blur" />
        <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
    </defs>
    <g id="wireBase"></g>
    <g id="wireLaser" filter="url(#laserGlow)"></g>
    <g id="wireDots" filter="url(#laserGlow)"></g>
  </svg>
  <div class="ai-node" id="n0" data-id="0">
    <span class="n-tag mono">01 INPUT</span>
    <strong>Prompt</strong>
    <span class="n-sub mono">256 tok</span>
    <i class="port port-r"></i>
  </div>
  <div class="ai-node" id="n1" data-id="1">
    <i class="port port-l"></i>
    <span class="n-tag mono">02 RAG</span>
    <strong>Vector DB</strong>
    <span class="n-sub mono">k=8 · 4ms</span>
    <i class="port port-r"></i>
  </div>
  <div class="ai-node" id="n2" data-id="2">
    <i class="port port-l"></i>
    <span class="n-tag mono">03 MODEL</span>
    <strong>Reasoner</strong>
    <span class="n-sub mono" id="tpsVal">148 t/s</span>
    <i class="port port-r"></i>
  </div>
  <div class="ai-node" id="n3" data-id="3">
    <i class="port port-l"></i>
    <span class="n-tag mono">04 OUT</span>
    <strong>Synthesize</strong>
    <span class="n-sub mono">JSON · OK</span>
  </div>
</div>`,
    css: `
.flow-board {
  position: relative;
  width: 490px;
  height: 296px;
  border-radius: 18px;
  overflow: hidden;
  background-color: #090a0f;
  background-image: radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px);
  background-size: 18px 18px;
  border: 1px solid var(--line-strong);
  box-shadow: 0 22px 54px rgba(0,0,0,0.45);
}
[data-theme="light"] .flow-board {
  background-color: #f8fafc;
  background-image: radial-gradient(rgba(15,23,42,0.14) 1px, transparent 1px);
  box-shadow: 0 18px 42px rgba(15,23,42,0.1);
}
.flow-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
.w-base {
  fill: none;
  stroke: rgba(255,255,255,0.14);
  stroke-width: 1.6;
}
[data-theme="light"] .w-base { stroke: rgba(15,23,42,0.16); }
.w-laser {
  fill: none;
  stroke: var(--accent);
  stroke-width: 2.2;
  stroke-linecap: round;
  opacity: 0.92;
}
.ai-node {
  position: absolute;
  width: 108px;
  padding: 9px 11px;
  border-radius: 12px;
  background: rgba(20, 22, 30, 0.86);
  border: 1px solid rgba(255,255,255,0.14);
  box-shadow: 0 10px 24px rgba(0,0,0,0.36), inset 0 1px 0 rgba(255,255,255,0.14);
  color: #f5f5f7;
  display: flex;
  flex-direction: column;
  gap: 2px;
  cursor: grab;
  transition: border-color 180ms ease, box-shadow 180ms ease;
}
[data-theme="light"] .ai-node {
  background: rgba(255,255,255,0.92);
  border-color: rgba(15,23,42,0.12);
  box-shadow: 0 8px 20px rgba(15,23,42,0.08);
  color: #111;
}
.ai-node.active {
  border-color: var(--accent);
  box-shadow: 0 0 0 1px var(--accent), 0 10px 28px rgba(56,189,248,0.22);
}
.ai-node:active { cursor: grabbing; }
.n-tag { font-size: 8.5px; color: var(--accent); letter-spacing: 0.08em; }
.ai-node strong { font-size: 12px; font-weight: 600; }
.n-sub { font-size: 9.5px; color: var(--ink-2); }
.port {
  position: absolute;
  top: 50%;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent);
  border: 1.5px solid #090a0f;
  transform: translateY(-50%);
}
[data-theme="light"] .port { border-color: #fff; }
.port-l { left: -4px; }
.port-r { right: -4px; }
`,
    js: `
const board = document.getElementById('flowBoard');
const wireBase = document.getElementById('wireBase');
const wireLaser = document.getElementById('wireLaser');
const wireDots = document.getElementById('wireDots');
const tpsVal = document.getElementById('tpsVal');
const idle = FORMA.createIdleController(board, 2500);

const nodes = [
  { el: document.getElementById('n0'), x: 22, y: 114, w: 108, h: 64 },
  { el: document.getElementById('n1'), x: 186, y: 42, w: 108, h: 64 },
  { el: document.getElementById('n2'), x: 186, y: 182, w: 108, h: 64 },
  { el: document.getElementById('n3'), x: 358, y: 114, w: 108, h: 64 },
];
const edges = [[0, 1], [0, 2], [1, 3], [2, 3]];

const NS = 'http://www.w3.org/2000/svg';
const edgeEls = edges.map(() => {
  const base = document.createElementNS(NS, 'path');
  base.setAttribute('class', 'w-base');
  const laser = document.createElementNS(NS, 'path');
  laser.setAttribute('class', 'w-laser');
  const dot = document.createElementNS(NS, 'circle');
  dot.setAttribute('r', '3.6');
  dot.setAttribute('fill', '#ffffff');
  wireBase.appendChild(base);
  wireLaser.appendChild(laser);
  wireDots.appendChild(dot);
  return { base, laser, dot };
});

function layoutNodes() {
  nodes.forEach((n) => {
    n.el.style.transform = 'translate3d(' + n.x.toFixed(1) + 'px,' + n.y.toFixed(1) + 'px,0)';
  });
  edges.forEach(([aIdx, bIdx], i) => {
    const a = nodes[aIdx];
    const b = nodes[bIdx];
    const x1 = a.x + a.w;
    const y1 = a.y + a.h * 0.5;
    const x2 = b.x;
    const y2 = b.y + b.h * 0.5;
    const cx = Math.max(36, Math.abs(x2 - x1) * 0.52);
    const d = 'M' + x1 + ' ' + y1 + ' C ' + (x1 + cx) + ' ' + y1 + ', ' + (x2 - cx) + ' ' + y2 + ', ' + x2 + ' ' + y2;
    edgeEls[i].base.setAttribute('d', d);
    edgeEls[i].laser.setAttribute('d', d);
  });
}
layoutNodes();

let burstBoost = 0;
nodes.forEach((n) => {
  let drag = false, sx = 0, sy = 0, ox = 0, oy = 0;
  n.el.addEventListener('pointerdown', (e) => {
    drag = true;
    sx = e.clientX;
    sy = e.clientY;
    ox = n.x;
    oy = n.y;
    burstBoost = 1.6;
    n.el.setPointerCapture(e.pointerId);
    idle.markInput();
  });
  n.el.addEventListener('pointermove', (e) => {
    if (!drag) return;
    n.x = FORMA.clamp(ox + (e.clientX - sx), 10, 490 - n.w - 10);
    n.y = FORMA.clamp(oy + (e.clientY - sy), 12, 296 - n.h - 12);
    layoutNodes();
    idle.markInput();
  });
  n.el.addEventListener('pointerup', () => { drag = false; });
});

FORMA.createLoop(({ dt, elapsed }) => {
  burstBoost = Math.max(0, burstBoost - dt * 1.4);
  const spd = (Number(FORMA.params.pulseSpeed) || 1) + burstBoost;
  const glow = Number(FORMA.params.glow) || 1;
  wireLaser.style.opacity = String(FORMA.clamp(0.45 + glow * 0.45, 0.3, 1));

  const activeStage = Math.floor((elapsed * spd * 1.1) % 4);
  nodes.forEach((n, idx) => n.el.classList.toggle('active', idx === activeStage));
  tpsVal.textContent = Math.round(142 + Math.sin(elapsed * 2.4) * 14 + burstBoost * 40) + ' t/s';

  edgeEls.forEach((e, i) => {
    const len = e.base.getTotalLength() || 120;
    const phase = (elapsed * 0.58 * spd + i * 0.23) % 1;
    const dashLen = 36;
    e.laser.setAttribute('stroke-dasharray', dashLen + ' ' + (len + 40));
    e.laser.setAttribute('stroke-dashoffset', String(dashLen - phase * (len + dashLen)));
    const pt = e.base.getPointAtLength(phase * len);
    e.dot.setAttribute('cx', pt.x.toFixed(1));
    e.dot.setAttribute('cy', pt.y.toFixed(1));
    e.dot.setAttribute('fill', FORMA.params.accent || '#38bdf8');
  });
});
`,
  },
  {
    slug: 'motion-optical-curtain',
    section: 'motion',
    group: 'flagship',
    titleZh: '前后对比光学卷帘检视器',
    titleEn: 'Optical Curtain Before/After Viewer',
    summaryZh: '可拖拽光学玻璃卷帘，丝滑对比 CAD 线框工程图与高精度渲染工作室材质。',
    summaryEn: 'Draggable optical glass curtain smoothly comparing CAD Wireframe vs Rendered Studio scene.',
    tags: ['旗舰压轴', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '光学高亮色', labelEn: 'Optical Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'damping', labelZh: '卷帘阻尼', labelEn: 'Curtain Damping', type: 'range', defaultValue: 26, min: 14, max: 40, step: 1 },
      { key: 'autoSweep', labelZh: '自动巡检', labelEn: 'Auto Sweep', type: 'toggle', defaultValue: true },
    ],
    designNotes: {
      intentZh: '以极低延迟的 clip-path 光学分割线呈现工程线框与成品材质的无缝对照。',
      intentEn: 'Compares wireframe topology against finished studio shading via a zero-jitter clip-path divider.',
      useCasesZh: ['3D 渲染引擎展示', '影像修图前后对比', '工业设计评审'],
      useCasesEn: ['3D renderer showcases', 'Photo grading before/after', 'Industrial design reviews'],
      engineeringZh: ['基于单弹簧位置驱动双层场景的 clip-path 与光学高光分割柱。'],
      engineeringEn: ['Drives synchronized clip-path and frosted glass divider bar from a single Spring instance.'],
    },
    html: `
<div class="curtain-box" id="curtainBox">
  <!-- Rendered Studio Layer -->
  <div class="scene scene-render">
    <div class="scene-badge mono badge-r">STUDIO RENDER</div>
    <svg viewBox="0 0 460 278" width="460" height="278" class="scene-svg">
      <defs>
        <radialGradient id="studioGlow" cx="50%" cy="46%" r="55%">
          <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.34"/>
          <stop offset="60%" stop-color="#1e293b" stop-opacity="0.35"/>
          <stop offset="100%" stop-color="#06070a" stop-opacity="1"/>
        </radialGradient>
        <linearGradient id="metalBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#3a3f4b"/>
          <stop offset="45%" stop-color="#191b22"/>
          <stop offset="100%" stop-color="#2c303a"/>
        </linearGradient>
        <radialGradient id="lensGlass" cx="38%" cy="35%" r="60%">
          <stop offset="0%" stop-color="#7dd3fc" stop-opacity="0.9"/>
          <stop offset="30%" stop-color="#0284c7" stop-opacity="0.55"/>
          <stop offset="70%" stop-color="#0b1120" stop-opacity="0.95"/>
          <stop offset="100%" stop-color="#020617" stop-opacity="1"/>
        </radialGradient>
      </defs>
      <rect width="460" height="278" fill="url(#studioGlow)"/>
      <rect x="112" y="54" width="236" height="170" rx="28" fill="url(#metalBody)" stroke="rgba(255,255,255,0.22)" stroke-width="1.5"/>
      <rect x="122" y="64" width="216" height="150" rx="21" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
      <circle cx="230" cy="139" r="62" fill="#0d0f15" stroke="rgba(255,255,255,0.28)" stroke-width="2"/>
      <circle cx="230" cy="139" r="50" fill="#141824" stroke="rgba(255,255,255,0.14)" stroke-width="1.5"/>
      <circle cx="230" cy="139" r="38" fill="url(#lensGlass)" stroke="var(--accent)" stroke-width="1.5"/>
      <ellipse cx="215" cy="124" rx="12" ry="7" transform="rotate(-32 215 124)" fill="rgba(255,255,255,0.45)"/>
      <circle cx="318" cy="84" r="6" fill="var(--accent)"/>
      <rect x="136" y="78" width="38" height="10" rx="5" fill="rgba(255,255,255,0.16)"/>
    </svg>
  </div>

  <!-- Wireframe CAD Layer -->
  <div class="scene scene-wire" id="wireLayer">
    <div class="scene-badge mono badge-l">CAD WIREFRAME</div>
    <svg viewBox="0 0 460 278" width="460" height="278" class="scene-svg">
      <defs>
        <pattern id="cadGrid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="rgba(148,163,184,0.12)" stroke-width="0.8"/>
        </pattern>
      </defs>
      <rect width="460" height="278" fill="#0b0e14"/>
      <rect width="460" height="278" fill="url(#cadGrid)"/>
      <g stroke="var(--accent)" fill="none" stroke-opacity="0.82">
        <rect x="112" y="54" width="236" height="170" rx="28" stroke-width="1.4"/>
        <rect x="122" y="64" width="216" height="150" rx="21" stroke-width="0.9" stroke-dasharray="4 3"/>
        <circle cx="230" cy="139" r="62" stroke-width="1.4"/>
        <circle cx="230" cy="139" r="50" stroke-width="1" stroke-dasharray="3 3"/>
        <circle cx="230" cy="139" r="38" stroke-width="1.2"/>
        <circle cx="230" cy="139" r="18" stroke-width="0.8" stroke-dasharray="2 3"/>
        <path d="M84 139 H376 M230 28 V250" stroke-width="0.8" stroke-opacity="0.45"/>
        <circle cx="318" cy="84" r="6" stroke-width="1.2"/>
        <rect x="136" y="78" width="38" height="10" rx="5" stroke-width="1"/>
      </g>
      <g class="mono" fill="rgba(148,163,184,0.85)" font-size="9">
        <text x="114" y="46">W 236.0 mm</text>
        <text x="242" y="135">Ø 124.0</text>
      </g>
    </svg>
  </div>

  <!-- Optical Glass Divider -->
  <div class="curtain-rail" id="curtainRail">
    <div class="rail-glass"></div>
    <div class="rail-line"></div>
    <div class="rail-handle">
      <svg viewBox="0 0 20 20" width="14" height="14">
        <path d="M7 6L3 10l4 4M13 6l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </div>
  </div>
</div>`,
    css: `
.curtain-box {
  position: relative;
  width: 460px;
  height: 278px;
  border-radius: 18px;
  overflow: hidden;
  border: 1px solid var(--line-strong);
  box-shadow: 0 22px 54px rgba(0,0,0,0.42);
  cursor: ew-resize;
  touch-action: none;
}
[data-theme="light"] .curtain-box {
  box-shadow: 0 18px 42px rgba(15,23,42,0.16);
}
.scene {
  position: absolute;
  inset: 0;
}
.scene-svg { width: 100%; height: 100%; display: block; }
.scene-wire { clip-path: inset(0 50% 0 0); will-change: clip-path; }
.scene-badge {
  position: absolute;
  top: 12px;
  z-index: 5;
  font-size: 9.5px;
  letter-spacing: 0.08em;
  padding: 4px 8px;
  border-radius: 99px;
  color: rgba(255,255,255,0.88);
  background: rgba(10,12,18,0.62);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255,255,255,0.16);
}
.badge-l { left: 12px; }
.badge-r { right: 12px; }
.curtain-rail {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 28px;
  margin-left: -14px;
  z-index: 12;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  will-change: transform;
}
.rail-glass {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 14px;
  background: linear-gradient(90deg, rgba(255,255,255,0.02), rgba(255,255,255,0.16), rgba(255,255,255,0.02));
  backdrop-filter: blur(4px);
}
.rail-line {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1.5px;
  background: linear-gradient(180deg, transparent, #ffffff, var(--accent), #ffffff, transparent);
  box-shadow: 0 0 12px var(--accent);
}
.rail-handle {
  position: relative;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: rgba(18, 22, 32, 0.78);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255,255,255,0.45);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 6px 20px rgba(0,0,0,0.45), 0 0 0 3px rgba(56,189,248,0.18);
}
`,
    js: `
const box = document.getElementById('curtainBox');
const wireLayer = document.getElementById('wireLayer');
const rail = document.getElementById('curtainRail');
const idle = FORMA.createIdleController(box, 2200);
const pos = new FORMA.Spring(0.5, { stiffness: 260, damping: 26 });

function syncParams() {
  pos.damping = Number(FORMA.params.damping) || 26;
}
syncParams();
FORMA.onUpdate(syncParams);

let dragging = false;
function updateFromClientX(clientX) {
  const rect = box.getBoundingClientRect();
  const ratio = FORMA.clamp((clientX - rect.left) / rect.width, 0.08, 0.92);
  pos.set(ratio);
  idle.markInput();
}

box.addEventListener('pointerdown', (e) => {
  dragging = true;
  box.setPointerCapture(e.pointerId);
  updateFromClientX(e.clientX);
});
box.addEventListener('pointermove', (e) => {
  if (dragging || e.pointerType === 'mouse') {
    updateFromClientX(e.clientX);
  }
});
box.addEventListener('pointerup', () => { dragging = false; });

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle && FORMA.params.autoSweep !== false) {
    pos.set(0.5 + 0.34 * Math.sin(elapsed * 1.15));
  }
  const v = pos.step(dt);
  const rightInset = ((1 - v) * 100).toFixed(2);
  wireLayer.style.clipPath = 'inset(0 ' + rightInset + '% 0 0)';
  rail.style.transform = 'translate3d(' + (v * 460).toFixed(2) + 'px, 0, 0)';
});
`,
  },
  {
    slug: 'motion-hardware-teardown',
    section: 'motion',
    group: 'flagship',
    titleZh: '精密硬件拆解悬停标注台',
    titleEn: 'Precision Hardware Teardown Stage',
    summaryZh: '3D 轴测工业硬件分层拆解台，悬停高亮单层并动态展开精密引线标注。',
    summaryEn: 'Exploded 3D industrial chip, lens, and chassis layers with animated callout leader lines on hover.',
    tags: ['旗舰压轴', '3D 动效', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '标注高亮色', labelEn: 'Callout Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'spread', labelZh: '爆炸间距', labelEn: 'Explode Spread', type: 'range', defaultValue: 34, min: 14, max: 46, step: 2, unit: 'px' },
      { key: 'tilt', labelZh: '倾角强度', labelEn: 'Tilt Angle', type: 'range', defaultValue: 56, min: 42, max: 66, step: 1, unit: '°' },
    ],
    designNotes: {
      intentZh: '致敬苹果硬件发布会的精密分层透视，将内部核心架构清晰呈现。',
      intentEn: 'Honors Apple hardware keynote teardowns by presenting layered internal engineering cleanly.',
      useCasesZh: ['旗舰硬件官网详情页', '芯片与模组结构科普', '工业产品交互手册'],
      useCasesEn: ['Flagship hardware landing pages', 'Silicon architecture explainers', 'Interactive spec sheets'],
      engineeringZh: ['独立 Spring 控制各层 Z 轴高度偏移与聚焦微抬，SVG 实时绘制引线坐标。'],
      engineeringEn: ['Per-layer Spring Z-offsets with dynamic SVG callout connectors tracking active layers.'],
    },
    html: `
<div class="td-stage" id="tdStage">
  <div class="td-scene">
    <div class="td-stack" id="tdStack">
      <div class="td-layer l-chassis" data-idx="3">
        <div class="chip-grid"></div>
        <span class="l-mark mono">TI-6AL</span>
      </div>
      <div class="td-layer l-thermal" data-idx="2">
        <div class="copper-pipes"></div>
      </div>
      <div class="td-layer l-silicon" data-idx="1">
        <div class="die-core">
          <span class="mono">NPU·3NM</span>
        </div>
      </div>
      <div class="td-layer l-lens" data-idx="0">
        <div class="lens-ring"></div>
      </div>
    </div>
  </div>
  <div class="td-callouts" id="tdCallouts">
    <button class="callout" data-idx="0"><span class="c-line"></span><span class="c-num mono">01</span><span class="c-txt">Sapphire Glass</span></button>
    <button class="callout" data-idx="1"><span class="c-line"></span><span class="c-num mono">02</span><span class="c-txt">3nm Neural Die</span></button>
    <button class="callout" data-idx="2"><span class="c-line"></span><span class="c-num mono">03</span><span class="c-txt">Vapor Chamber</span></button>
    <button class="callout" data-idx="3"><span class="c-line"></span><span class="c-num mono">04</span><span class="c-txt">Titanium Unibody</span></button>
  </div>
</div>`,
    css: `
.td-stage {
  position: relative;
  width: 486px;
  height: 296px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 22px 0 36px;
  border-radius: 18px;
  background: radial-gradient(circle at 36% 52%, rgba(56,189,248,0.12), transparent 56%), var(--card-bg);
  border: 1px solid var(--line);
}
.td-scene {
  width: 240px;
  height: 250px;
  perspective: 820px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.td-stack {
  position: relative;
  width: 148px;
  height: 148px;
  transform-style: preserve-3d;
  will-change: transform;
}
.td-layer {
  position: absolute;
  inset: 0;
  border-radius: 24px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: border-color 200ms ease, box-shadow 200ms ease;
  will-change: transform;
}
.l-chassis {
  background: linear-gradient(145deg, #2b2e38, #14161c);
  border: 1.5px solid rgba(255,255,255,0.22);
  box-shadow: 0 18px 34px rgba(0,0,0,0.45);
}
.l-mark { position: absolute; bottom: 12px; right: 14px; font-size: 9px; color: rgba(255,255,255,0.45); }
.l-thermal {
  background: linear-gradient(135deg, rgba(217,119,6,0.34), rgba(30,27,24,0.85));
  border: 1.5px solid rgba(251,191,36,0.4);
}
.copper-pipes {
  width: 94px; height: 94px; border-radius: 16px;
  border: 2px solid rgba(251,191,36,0.5);
  background: repeating-linear-gradient(45deg, rgba(251,191,36,0.16) 0 6px, transparent 6px 12px);
}
.l-silicon {
  background: linear-gradient(145deg, rgba(16,24,38,0.92), rgba(8,12,20,0.94));
  border: 1.5px solid rgba(56,189,248,0.45);
}
.die-core {
  width: 72px; height: 72px; border-radius: 12px;
  background: linear-gradient(135deg, var(--accent), #4f46e5);
  display: flex; align-items: center; justify-content: center;
  font-size: 9px; font-weight: 700; color: #fff;
  box-shadow: 0 0 22px rgba(56,189,248,0.45);
}
.l-lens {
  background: linear-gradient(145deg, rgba(255,255,255,0.22), rgba(56,189,248,0.08));
  border: 1.5px solid rgba(255,255,255,0.42);
  backdrop-filter: blur(4px);
}
.lens-ring {
  width: 84px; height: 84px; border-radius: 50%;
  border: 3px solid rgba(255,255,255,0.55);
  box-shadow: inset 0 0 20px rgba(56,189,248,0.4);
}
.td-layer.active {
  border-color: var(--accent);
  box-shadow: 0 0 0 2px var(--accent), 0 14px 36px rgba(56,189,248,0.32);
}

.td-callouts {
  display: flex;
  flex-direction: column;
  gap: 11px;
  width: 178px;
}
.callout {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 11px;
  border-radius: 10px;
  background: var(--card-surface);
  border: 1px solid var(--line);
  color: var(--ink);
  cursor: pointer;
  text-align: left;
  transition: transform 180ms ease, border-color 180ms ease, background 180ms ease;
}
.callout .c-line {
  position: absolute;
  left: -24px;
  top: 50%;
  width: 24px;
  height: 1.5px;
  background: var(--line-strong);
  transform-origin: right center;
  transform: scaleX(0.45);
  transition: transform 220ms ease, background 220ms ease;
}
.callout.active {
  border-color: var(--accent);
  transform: translateX(-4px);
}
.callout.active .c-line {
  background: var(--accent);
  transform: scaleX(1.15);
  box-shadow: 0 0 8px var(--accent);
}
.c-num { font-size: 10px; color: var(--accent); font-weight: 600; }
.c-txt { font-size: 11.5px; font-weight: 500; }
`,
    js: `
const tdStage = document.getElementById('tdStage');
const tdStack = document.getElementById('tdStack');
const layers = Array.from(tdStack.querySelectorAll('.td-layer'));
const callouts = Array.from(document.querySelectorAll('.callout'));
const idle = FORMA.createIdleController(tdStage, 2400);

let activeIdx = 1;
const zSprings = [0, 1, 2, 3].map(() => new FORMA.Spring(0, { stiffness: 220, damping: 22 }));
const rotZ = new FORMA.Spring(-38, { stiffness: 140, damping: 20 });

function setActive(idx) {
  activeIdx = idx;
  layers.forEach((l) => l.classList.toggle('active', Number(l.dataset.idx) === idx));
  callouts.forEach((c) => c.classList.toggle('active', Number(c.dataset.idx) === idx));
}
setActive(1);

layers.forEach((l) => {
  l.addEventListener('pointerenter', () => { setActive(Number(l.dataset.idx)); idle.markInput(); });
  l.addEventListener('click', () => { setActive(Number(l.dataset.idx)); idle.markInput(); });
});
callouts.forEach((c) => {
  c.addEventListener('pointerenter', () => { setActive(Number(c.dataset.idx)); idle.markInput(); });
  c.addEventListener('click', () => { setActive(Number(c.dataset.idx)); idle.markInput(); });
});
tdStage.addEventListener('pointermove', (e) => {
  const rect = tdStage.getBoundingClientRect();
  const nx = (e.clientX - rect.left) / rect.width - 0.5;
  rotZ.set(-38 + nx * 24);
  idle.markInput();
});

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle) {
    const autoIdx = Math.floor((elapsed * 0.65) % 4);
    if (autoIdx !== activeIdx) setActive(autoIdx);
    rotZ.set(-38 + Math.sin(elapsed * 0.75) * 10);
  }
  const spread = Number(FORMA.params.spread) || 34;
  const tilt = Number(FORMA.params.tilt) || 56;
  const breath = idle.idle ? (0.85 + 0.15 * Math.sin(elapsed * 1.6)) : 1;
  const rz = rotZ.step(dt);
  tdStack.style.transform = 'rotateX(' + tilt + 'deg) rotateZ(' + rz.toFixed(2) + 'deg)';

  layers.forEach((l) => {
    const idx = Number(l.dataset.idx); // 0 top .. 3 bottom
    const baseZ = (1.5 - idx) * spread * breath;
    const focusBoost = idx === activeIdx ? 12 : 0;
    zSprings[idx].set(baseZ + focusBoost);
    const z = zSprings[idx].step(dt);
    l.style.transform = 'translateZ(' + z.toFixed(2) + 'px)';
  });
});
`,
  },
  {
    slug: 'motion-responsive-morph',
    section: 'motion',
    group: 'flagship',
    titleZh: '多端响应式连续变形视口',
    titleEn: 'Responsive Multi-Device Morph Viewport',
    summaryZh: '浏览器硬件视口在 Desktop / Tablet / Mobile 三端尺寸间弹簧变形，内部排版实时重排。',
    summaryEn: 'Browser frame smoothly morphing between Desktop, Tablet, and Mobile layouts with live reflowing UI blocks.',
    tags: ['旗舰压轴', '设计工具'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '主强调色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 240, min: 120, max: 420, step: 20 },
      { key: 'autoCycle', labelZh: '自动轮播端', labelEn: 'Auto Cycle', type: 'toggle', defaultValue: true },
    ],
    designNotes: {
      intentZh: '以弹簧插值展示单一设计系统在桌面、平板与移动端之间的流畅自适应能力。',
      intentEn: 'Demonstrates responsive design system continuity across desktop, tablet, and mobile breakpoints.',
      useCasesZh: ['设计工具视口预览', '响应式组件库展示', '跨端框架官网演示'],
      useCasesEn: ['Design tool viewport switchers', 'Responsive UI kit demos', 'Cross-platform framework sites'],
      engineeringZh: ['使用 Spring 插值容器宽高并按实时宽度动态切换栅格列数。'],
      engineeringEn: ['Interpolates frame dimensions via Springs and toggles grid templates dynamically by current width.'],
    },
    html: `
<div class="rm-wrap" id="rmWrap">
  <div class="rm-bar">
    <div class="rm-seg" id="rmSeg">
      <button class="seg-btn active" data-mode="desktop">Desktop</button>
      <button class="seg-btn" data-mode="tablet">Tablet</button>
      <button class="seg-btn" data-mode="mobile">Mobile</button>
    </div>
    <span class="rm-dim mono" id="rmDim">1440 × 900</span>
  </div>
  <div class="rm-stage">
    <div class="rm-device" id="rmDevice">
      <div class="dev-chrome">
        <div class="dev-dots"><i></i><i></i><i></i></div>
        <div class="dev-url mono">forma.studio</div>
      </div>
      <div class="dev-content" id="devContent">
        <div class="ui-hero">
          <span class="ui-pill"></span>
          <div class="ui-title"></div>
          <div class="ui-sub"></div>
        </div>
        <div class="ui-grid" id="uiGrid">
          <div class="ui-card c-accent"><i></i><span></span></div>
          <div class="ui-card"><i></i><span></span></div>
          <div class="ui-card"><i></i><span></span></div>
        </div>
      </div>
    </div>
  </div>
</div>`,
    css: `
.rm-wrap {
  width: 486px;
  height: 300px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 6px 0 4px;
}
.rm-bar {
  width: 100%;
  padding: 0 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.rm-seg {
  display: flex;
  gap: 4px;
  padding: 3px;
  border-radius: 10px;
  background: var(--card-surface);
  border: 1px solid var(--line);
}
.seg-btn {
  border: none;
  background: transparent;
  color: var(--ink-2);
  font-size: 11px;
  font-weight: 500;
  padding: 4px 10px;
  border-radius: 7px;
  cursor: pointer;
  transition: background 180ms ease, color 180ms ease;
}
.seg-btn.active {
  background: var(--card-bg);
  color: var(--ink);
  box-shadow: 0 2px 6px rgba(0,0,0,0.08);
}
.rm-dim {
  font-size: 11px;
  color: var(--ink-2);
  padding: 4px 9px;
  border-radius: 8px;
  background: var(--card-bg);
  border: 1px solid var(--line);
}
.rm-stage {
  flex: 1;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}
.rm-device {
  width: 432px;
  height: 226px;
  border-radius: 16px;
  background: var(--card-bg);
  border: 1px solid var(--line-strong);
  box-shadow: 0 18px 40px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.6);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  will-change: width, height, border-radius;
}
[data-theme="dark"] .rm-device {
  box-shadow: 0 20px 44px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.12);
}
.dev-chrome {
  height: 26px;
  padding: 0 10px;
  display: flex;
  align-items: center;
  gap: 8px;
  border-bottom: 1px solid var(--line);
  background: var(--card-surface);
}
.dev-dots { display: flex; gap: 4px; }
.dev-dots i { width: 6px; height: 6px; border-radius: 50%; background: var(--line-strong); display: block; }
.dev-url {
  flex: 1;
  text-align: center;
  font-size: 9.5px;
  color: var(--ink-2);
  padding: 2px 8px;
  border-radius: 5px;
  background: var(--card-bg);
  border: 1px solid var(--line);
}
.dev-content {
  flex: 1;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  overflow: hidden;
}
.ui-hero {
  padding: 12px;
  border-radius: 10px;
  background: linear-gradient(135deg, rgba(0,122,255,0.12), rgba(129,140,248,0.08));
  border: 1px solid var(--line);
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.ui-pill { width: 42px; height: 6px; border-radius: 99px; background: var(--accent); }
.ui-title { width: 68%; height: 10px; border-radius: 5px; background: var(--ink); opacity: 0.82; }
.ui-sub { width: 44%; height: 6px; border-radius: 4px; background: var(--ink-2); opacity: 0.45; }
.ui-grid {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}
.ui-card {
  border-radius: 9px;
  background: var(--card-surface);
  border: 1px solid var(--line);
  padding: 9px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.ui-card.c-accent {
  border-color: var(--accent);
  background: linear-gradient(160deg, rgba(0,122,255,0.14), var(--card-surface));
}
.ui-card i {
  width: 18px;
  height: 18px;
  border-radius: 6px;
  background: var(--accent);
  opacity: 0.85;
  display: block;
}
.ui-card span {
  width: 72%;
  height: 6px;
  border-radius: 4px;
  background: var(--ink-2);
  opacity: 0.45;
  display: block;
}
`,
    js: `
const wrap = document.getElementById('rmWrap');
const device = document.getElementById('rmDevice');
const uiGrid = document.getElementById('uiGrid');
const rmDim = document.getElementById('rmDim');
const btns = Array.from(document.querySelectorAll('.seg-btn'));
const idle = FORMA.createIdleController(wrap, 2400);

const presets = {
  desktop: { w: 432, h: 226, r: 14, label: '1440 × 900' },
  tablet:  { w: 292, h: 234, r: 18, label: '834 × 1194' },
  mobile:  { w: 158, h: 242, r: 24, label: '393 × 852' },
};
const order = ['desktop', 'tablet', 'mobile'];
let mode = 'desktop';

const wSpring = new FORMA.Spring(432, { stiffness: 240, damping: 24 });
const hSpring = new FORMA.Spring(226, { stiffness: 240, damping: 24 });
const rSpring = new FORMA.Spring(14, { stiffness: 240, damping: 24 });

function syncStiffness() {
  const k = Number(FORMA.params.stiffness) || 240;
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
  btns.forEach((b) => b.classList.toggle('active', b.dataset.mode === m));
}

btns.forEach((b) => {
  b.addEventListener('click', () => {
    selectMode(b.dataset.mode);
    idle.markInput();
  });
});
device.addEventListener('click', () => {
  const next = order[(order.indexOf(mode) + 1) % order.length];
  selectMode(next);
  idle.markInput();
});

let cycleTimer = 1.32;
FORMA.createLoop(({ dt }) => {
  if (idle.idle && FORMA.params.autoCycle !== false) {
    cycleTimer += dt;
    if (cycleTimer > 1.75) {
      cycleTimer = 0;
      const next = order[(order.indexOf(mode) + 1) % order.length];
      selectMode(next);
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

  if (w < 210) {
    uiGrid.style.gridTemplateColumns = '1fr';
  } else if (w < 340) {
    uiGrid.style.gridTemplateColumns = 'repeat(2, 1fr)';
  } else {
    uiGrid.style.gridTemplateColumns = 'repeat(3, 1fr)';
  }
});
`,
  },
  {
    slug: 'motion-exploded-layers',
    section: 'motion',
    group: 'flagship',
    titleZh: '图层堆栈 3D 爆炸拆解图',
    titleEn: '3D Exploded Layer Stack',
    summaryZh: '等轴测 3D UI 图层堆栈，悬停或点击切换按钮在 Z 轴平滑展开每一层光学与交互结构。',
    summaryEn: 'Isometric stacked UI layers smoothly expanding vertically in 3D perspective on hover or toggle.',
    tags: ['旗舰压轴', '3D 动效', '设计工具'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '图层高亮色', labelEn: 'Layer Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'separation', labelZh: '展开高度', labelEn: 'Z Separation', type: 'range', defaultValue: 34, min: 16, max: 46, step: 2, unit: 'px' },
      { key: 'angle', labelZh: '旋转视角', labelEn: 'View Angle', type: 'range', defaultValue: -34, min: -55, max: -15, step: 1, unit: '°' },
    ],
    designNotes: {
      intentZh: '直观拆解现代玻璃态界面由底层背景、内容卡片、交互控件到顶层高光的四层堆栈。',
      intentEn: 'Reveals the four-layer architecture of glassmorphic interfaces from base surface to specular topcoat.',
      useCasesZh: ['设计系统文档', '图形编辑器图层视图', '动效分层教学'],
      useCasesEn: ['Design system docs', 'Graphics editor layer inspector', 'Motion layering tutorials'],
      engineeringZh: ['在 3D perspective 中对 4 个平面做统一弹性 Z 位移，同时更新右侧深度刻度标尺。'],
      engineeringEn: ['Animates 4 planar layers along translateZ with synchronized depth gauge ticks.'],
    },
    html: `
<div class="ex-stage" id="exStage">
  <button class="ex-toggle mono" id="exToggle">EXPANDED</button>
  <div class="ex-viewport">
    <div class="ex-stack" id="exStack">
      <div class="ex-plane p0"><span class="p-lbl mono">01 BASE</span></div>
      <div class="ex-plane p1">
        <div class="p1-cards"><i></i><i></i></div>
        <span class="p-lbl mono">02 CARDS</span>
      </div>
      <div class="ex-plane p2">
        <div class="p2-pill"></div>
        <div class="p2-dots"><i></i><i></i><i></i></div>
        <span class="p-lbl mono">03 CONTROLS</span>
      </div>
      <div class="ex-plane p3">
        <div class="p3-sheen"></div>
        <span class="p-lbl mono">04 SPECULAR</span>
      </div>
    </div>
  </div>
  <div class="ex-meter mono">
    <span>Z-DEPTH</span>
    <div class="ex-track"><div class="ex-bar" id="exBar"></div></div>
    <span id="exVal">100%</span>
  </div>
</div>`,
    css: `
.ex-stage {
  position: relative;
  width: 486px;
  height: 296px;
  border-radius: 18px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  cursor: pointer;
}
.ex-toggle {
  position: absolute;
  top: 14px;
  left: 16px;
  z-index: 10;
  font-size: 9.5px;
  letter-spacing: 0.08em;
  padding: 5px 10px;
  border-radius: 99px;
  border: 1px solid var(--line-strong);
  background: var(--card-surface);
  color: var(--accent);
  cursor: pointer;
}
.ex-viewport {
  width: 260px;
  height: 240px;
  perspective: 900px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.ex-stack {
  position: relative;
  width: 176px;
  height: 122px;
  transform-style: preserve-3d;
  will-change: transform;
}
.ex-plane {
  position: absolute;
  inset: 0;
  border-radius: 16px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  will-change: transform;
}
.p-lbl {
  position: absolute;
  right: 10px;
  bottom: 8px;
  font-size: 8.5px;
  letter-spacing: 0.06em;
  opacity: 0.75;
}
.p0 {
  background: #141722;
  border: 1.5px solid rgba(255,255,255,0.16);
  box-shadow: 0 22px 44px rgba(0,0,0,0.55);
  color: #cbd5e1;
}
[data-theme="light"] .p0 { background: #e2e8f0; border-color: rgba(15,23,42,0.16); color: #334155; }
.p1 {
  background: rgba(30, 36, 52, 0.78);
  border: 1.5px solid rgba(255,255,255,0.22);
  color: #e2e8f0;
}
[data-theme="light"] .p1 { background: rgba(255,255,255,0.82); border-color: rgba(15,23,42,0.14); color: #1e293b; }
.p1-cards { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.p1-cards i { height: 50px; border-radius: 9px; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.12); display: block; }
[data-theme="light"] .p1-cards i { background: rgba(15,23,42,0.06); border-color: rgba(15,23,42,0.08); }
.p2 {
  background: rgba(56, 189, 248, 0.14);
  border: 1.5px solid var(--accent);
  color: #fff;
}
[data-theme="light"] .p2 { color: #0f172a; }
.p2-pill { width: 76px; height: 18px; border-radius: 99px; background: var(--accent); }
.p2-dots { display: flex; gap: 6px; }
.p2-dots i { width: 12px; height: 12px; border-radius: 50%; background: rgba(255,255,255,0.45); display: block; }
.p3 {
  background: linear-gradient(135deg, rgba(255,255,255,0.24), rgba(255,255,255,0.03) 55%, rgba(56,189,248,0.18));
  border: 1.5px solid rgba(255,255,255,0.46);
  color: #fff;
  overflow: hidden;
}
[data-theme="light"] .p3 { color: #0f172a; border-color: rgba(0,0,0,0.25); }
.p3-sheen {
  position: absolute;
  inset: -40%;
  background: linear-gradient(115deg, transparent 42%, rgba(255,255,255,0.34) 50%, transparent 58%);
}
.ex-meter {
  position: absolute;
  right: 18px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  font-size: 9px;
  color: var(--ink-2);
}
.ex-track {
  width: 6px;
  height: 112px;
  border-radius: 99px;
  background: var(--card-surface);
  border: 1px solid var(--line);
  overflow: hidden;
  display: flex;
  align-items: flex-end;
}
.ex-bar {
  width: 100%;
  height: 60%;
  border-radius: 99px;
  background: var(--accent);
}
`,
    js: `
const exStage = document.getElementById('exStage');
const exStack = document.getElementById('exStack');
const exToggle = document.getElementById('exToggle');
const exBar = document.getElementById('exBar');
const exVal = document.getElementById('exVal');
const planes = Array.from(exStack.querySelectorAll('.ex-plane'));
const idle = FORMA.createIdleController(exStage, 2400);

let expanded = true;
const factor = new FORMA.Spring(1, { stiffness: 190, damping: 20 });
const yaw = new FORMA.Spring(-34, { stiffness: 150, damping: 20 });

function updateLabel() {
  exToggle.textContent = expanded ? 'EXPANDED' : 'STACKED';
}
exToggle.addEventListener('click', (e) => {
  e.stopPropagation();
  expanded = !expanded;
  factor.set(expanded ? 1 : 0.08);
  updateLabel();
  idle.markInput();
});
exStage.addEventListener('click', () => {
  expanded = !expanded;
  factor.set(expanded ? 1 : 0.08);
  updateLabel();
  idle.markInput();
});
exStage.addEventListener('pointermove', (e) => {
  const rect = exStage.getBoundingClientRect();
  const nx = (e.clientX - rect.left) / rect.width - 0.5;
  const ny = (e.clientY - rect.top) / rect.height;
  const baseAngle = Number(FORMA.params.angle) || -34;
  yaw.set(baseAngle + nx * 24);
  if (expanded) factor.set(FORMA.clamp(1.15 - ny * 0.65, 0.25, 1.15));
  idle.markInput();
});

FORMA.createLoop(({ dt, elapsed }) => {
  const baseAngle = Number(FORMA.params.angle) || -34;
  const sep = Number(FORMA.params.separation) || 34;
  if (idle.idle) {
    const wave = 0.52 + 0.48 * Math.sin(elapsed * 1.15);
    factor.set(wave);
    yaw.set(baseAngle + Math.cos(elapsed * 0.7) * 10);
    exToggle.textContent = wave > 0.5 ? 'EXPANDED' : 'STACKED';
  }
  const f = factor.step(dt);
  const y = yaw.step(dt);
  exStack.style.transform = 'rotateX(56deg) rotateZ(' + y.toFixed(2) + 'deg)';
  planes.forEach((p, idx) => {
    const z = (idx - 1.5) * sep * f;
    p.style.transform = 'translateZ(' + z.toFixed(2) + 'px)';
  });
  const pct = Math.round(FORMA.clamp(f, 0, 1) * 100);
  exBar.style.height = Math.max(6, pct) + '%';
  exVal.textContent = pct + '%';
});
`,
  },
  {
    slug: 'motion-specular-command',
    section: 'motion',
    group: 'flagship',
    titleZh: '光学高光指令栏',
    titleEn: 'Specular Light Command Bar',
    summaryZh: '黑曜石玻璃 ⌘K 指令栏，边框环绕实时扫光高光束，支持分类筛选与弹簧光标高亮。',
    summaryEn: 'Dark glass Cmd+K command bar with sweeping specular light beam and interactive filtered results.',
    tags: ['旗舰压轴', '暗黑质感', 'AI 交互'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '光束强调色', labelEn: 'Beam Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'beamIntensity', labelZh: '高光强度', labelEn: 'Beam Intensity', type: 'range', defaultValue: 0.9, min: 0.3, max: 1.4, step: 0.1 },
      { key: 'autoSelect', labelZh: '自动巡航', labelEn: 'Auto Patrol', type: 'toggle', defaultValue: true },
    ],
    designNotes: {
      intentZh: '融合 Raycast / Linear 风格的高速键盘指令流与物理边框扫光质感。',
      intentEn: 'Combines high-speed keyboard command UX with a continuous specular perimeter light sweep.',
      useCasesZh: ['AI 快捷指令入口', 'SaaS 全局搜索面板', 'IDE 命令中心'],
      useCasesEn: ['AI command launchers', 'SaaS global search', 'IDE command palettes'],
      engineeringZh: ['通过 conic-gradient 边框遮罩与独立 Spring 选区条实现 60fps 无抖动切换。'],
      engineeringEn: ['Uses a masked conic-gradient border beam paired with a Spring-gliding row highlight.'],
    },
    html: `
<div class="cmd-shell" id="cmdShell">
  <div class="cmd-beam" id="cmdBeam"></div>
  <div class="cmd-inner">
    <div class="cmd-head">
      <span class="cmd-icon">⌘</span>
      <span class="cmd-query" id="cmdQuery">Ask AI or jump to command…</span>
      <span class="cmd-caret"></span>
      <div class="cmd-tabs" id="cmdTabs">
        <button class="c-tab active" data-cat="all">All</button>
        <button class="c-tab" data-cat="ai">AI</button>
      </div>
    </div>
    <div class="cmd-list" id="cmdList">
      <div class="cmd-hi" id="cmdHi"></div>
      <button class="cmd-row" data-idx="0" data-cat="ai">
        <span class="r-dot"></span>
        <span class="r-name">Generate Spring Curve</span>
        <kbd class="mono">⌘G</kbd>
      </button>
      <button class="cmd-row" data-idx="1" data-cat="all">
        <span class="r-dot"></span>
        <span class="r-name">Inspect Optical Refraction</span>
        <kbd class="mono">⌘I</kbd>
      </button>
      <button class="cmd-row" data-idx="2" data-cat="ai">
        <span class="r-dot"></span>
        <span class="r-name">Refactor Motion Tokens</span>
        <kbd class="mono">⌘R</kbd>
      </button>
      <button class="cmd-row" data-idx="3" data-cat="all">
        <span class="r-dot"></span>
        <span class="r-name">Export Standalone HTML</span>
        <kbd class="mono">⌘E</kbd>
      </button>
    </div>
  </div>
</div>`,
    css: `
.cmd-shell {
  position: relative;
  width: 428px;
  border-radius: 18px;
  padding: 1.5px;
  background: rgba(255,255,255,0.1);
  box-shadow: 0 26px 60px rgba(0,0,0,0.52);
  overflow: hidden;
}
[data-theme="light"] .cmd-shell {
  background: rgba(15,23,42,0.12);
  box-shadow: 0 20px 44px rgba(15,23,42,0.14);
}
.cmd-beam {
  position: absolute;
  inset: -60%;
  background: conic-gradient(from 0deg, transparent 0deg, transparent 295deg, var(--accent) 335deg, #ffffff 352deg, transparent 360deg);
  will-change: transform;
}
.cmd-inner {
  position: relative;
  z-index: 2;
  border-radius: 16.5px;
  background: rgba(14, 15, 20, 0.94);
  backdrop-filter: blur(18px);
  color: #f5f5f7;
  overflow: hidden;
}
[data-theme="light"] .cmd-inner {
  background: rgba(255, 255, 255, 0.94);
  color: #111;
}
.cmd-head {
  height: 48px;
  padding: 0 14px;
  display: flex;
  align-items: center;
  gap: 8px;
  border-bottom: 1px solid var(--line);
}
.cmd-icon {
  width: 22px;
  height: 22px;
  border-radius: 6px;
  background: rgba(56,189,248,0.16);
  color: var(--accent);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 600;
}
.cmd-query { font-size: 12.5px; color: var(--ink-2); flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.cmd-caret {
  width: 1.5px;
  height: 15px;
  background: var(--accent);
  animation: cmdBlink 1s steps(2) infinite;
}
@keyframes cmdBlink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
.cmd-tabs { display: flex; gap: 4px; }
.c-tab {
  border: 1px solid var(--line);
  background: transparent;
  color: var(--ink-2);
  font-size: 10px;
  padding: 3px 8px;
  border-radius: 7px;
  cursor: pointer;
}
.c-tab.active {
  background: var(--accent);
  border-color: var(--accent);
  color: #fff;
}
.cmd-list {
  position: relative;
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.cmd-hi {
  position: absolute;
  left: 8px;
  right: 8px;
  top: 8px;
  height: 40px;
  border-radius: 10px;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.12);
  pointer-events: none;
  will-change: transform;
}
[data-theme="light"] .cmd-hi {
  background: rgba(0, 122, 255, 0.09);
  border-color: rgba(0, 122, 255, 0.2);
}
.cmd-row {
  position: relative;
  z-index: 2;
  height: 40px;
  padding: 0 11px;
  border: none;
  background: transparent;
  color: inherit;
  display: flex;
  align-items: center;
  gap: 10px;
  border-radius: 10px;
  cursor: pointer;
  text-align: left;
}
.cmd-row.dim { opacity: 0.32; }
.r-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--line-strong);
  transition: background 160ms ease, box-shadow 160ms ease;
}
.cmd-row.active .r-dot {
  background: var(--accent);
  box-shadow: 0 0 8px var(--accent);
}
.r-name { flex: 1; font-size: 12.5px; font-weight: 500; }
.cmd-row kbd {
  font-size: 10px;
  padding: 2px 6px;
  border-radius: 6px;
  border: 1px solid var(--line-strong);
  color: var(--ink-2);
}
`,
    js: `
const shell = document.getElementById('cmdShell');
const beam = document.getElementById('cmdBeam');
const hi = document.getElementById('cmdHi');
const queryEl = document.getElementById('cmdQuery');
const rows = Array.from(document.querySelectorAll('.cmd-row'));
const tabs = Array.from(document.querySelectorAll('.c-tab'));
const idle = FORMA.createIdleController(shell, 2400);

const queries = [
  'Generate Spring Curve',
  'Inspect Optical Refraction',
  'Refactor Motion Tokens',
  'Export Standalone HTML',
];
let activeIdx = 0;
let filterCat = 'all';
const hiY = new FORMA.Spring(0, { stiffness: 360, damping: 28 });
const beamAngle = new FORMA.Spring(0, { stiffness: 120, damping: 22 });

function setActiveRow(idx) {
  activeIdx = idx;
  hiY.set(idx * 42);
  rows.forEach((r, i) => r.classList.toggle('active', i === idx));
  queryEl.textContent = queries[idx];
}
setActiveRow(0);

rows.forEach((r, i) => {
  r.addEventListener('pointerenter', () => { setActiveRow(i); idle.markInput(); });
  r.addEventListener('click', () => { setActiveRow(i); idle.markInput(); });
});
tabs.forEach((t) => {
  t.addEventListener('click', () => {
    filterCat = t.dataset.cat;
    tabs.forEach((x) => x.classList.toggle('active', x === t));
    rows.forEach((r) => r.classList.toggle('dim', filterCat === 'ai' && r.dataset.cat !== 'ai'));
    if (filterCat === 'ai' && rows[activeIdx].dataset.cat !== 'ai') setActiveRow(0);
    idle.markInput();
  });
});

shell.addEventListener('pointermove', (e) => {
  const rect = shell.getBoundingClientRect();
  const deg = (Math.atan2(e.clientY - (rect.top + rect.height / 2), e.clientX - (rect.left + rect.width / 2)) * 180) / Math.PI + 90;
  beamAngle.set(deg);
  idle.markInput();
});

let autoAngle = 0;
FORMA.createLoop(({ dt, elapsed }) => {
  const intensity = Number(FORMA.params.beamIntensity) || 0.9;
  beam.style.opacity = String(FORMA.clamp(intensity, 0.25, 1));

  if (idle.idle) {
    autoAngle += dt * 78;
    beamAngle.snap(autoAngle);
    if (FORMA.params.autoSelect !== false) {
      const next = Math.floor((elapsed * 0.72) % 4);
      if (next !== activeIdx) setActiveRow(next);
    }
  }
  const ang = beamAngle.step(dt);
  beam.style.transform = 'rotate(' + ang.toFixed(2) + 'deg)';
  const y = hiY.step(dt);
  hi.style.transform = 'translate3d(0,' + y.toFixed(2) + 'px,0)';
});
`,
  },
  {
    slug: 'motion-specular-bento',
    section: 'motion',
    group: 'flagship',
    titleZh: '暗夜聚光网格 Bento 卡片组',
    titleEn: 'Obsidian Spotlight Bento Grid',
    summaryZh: '2×3 黑曜石 Bento 卡片组，指针在统一坐标系内向所有边框与表面投射连续径向聚光。',
    summaryEn: '2x3 dark bento cards where pointer casts a unified radial spotlight across borders and surfaces.',
    tags: ['旗舰压轴', '暗黑质感', '卡片'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '聚光色调', labelEn: 'Spotlight Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'spotRadius', labelZh: '聚光半径', labelEn: 'Spot Radius', type: 'range', defaultValue: 185, min: 100, max: 280, step: 10, unit: 'px' },
      { key: 'spotIntensity', labelZh: '光照强度', labelEn: 'Intensity', type: 'range', defaultValue: 0.85, min: 0.3, max: 1.2, step: 0.05 },
    ],
    designNotes: {
      intentZh: '跨卡片共享单一真实光源坐标，让相邻 1px 描边在指针掠过时同时泛起金属边缘光。',
      intentEn: 'Shares a single light coordinate across all cards so neighboring 1px borders ignite simultaneously.',
      useCasesZh: ['特性矩阵 Bento 展示', '暗夜硬件规格概览', 'SaaS 核心指标卡片'],
      useCasesEn: ['Feature Bento grids', 'Dark hardware spec boards', 'SaaS telemetry overview'],
      engineeringZh: ['用每张卡片局部 CSS 变量 --mx/--my 同步光源坐标，零重排更新 radial-gradient。'],
      engineeringEn: ['Updates per-card --mx/--my CSS vars in rAF to illuminate borders and surfaces without layout thrash.'],
    },
    html: `
<div class="bento-grid" id="bentoGrid">
  <div class="b-card">
    <div class="b-in">
      <span class="b-lbl mono">FRAME RATE</span>
      <strong class="b-val mono" id="bFps">60.0</strong>
      <span class="b-sub">Locked VSync</span>
    </div>
  </div>
  <div class="b-card">
    <div class="b-in">
      <span class="b-lbl mono">LATENCY</span>
      <strong class="b-val mono">0.4<small>ms</small></strong>
      <span class="b-sub">Pointer to GPU</span>
    </div>
  </div>
  <div class="b-card">
    <div class="b-in">
      <span class="b-lbl mono">SPRING</span>
      <strong class="b-val mono">ζ 0.82</strong>
      <span class="b-sub">Under-damped</span>
    </div>
  </div>
  <div class="b-card">
    <div class="b-in">
      <span class="b-lbl mono">OPTICS</span>
      <strong class="b-val mono">1.52</strong>
      <span class="b-sub">IOR Glass</span>
    </div>
  </div>
  <div class="b-card">
    <div class="b-in">
      <span class="b-lbl mono">THERMAL</span>
      <strong class="b-val mono" id="bTemp">34°C</strong>
      <span class="b-sub">Nominal Core</span>
    </div>
  </div>
  <div class="b-card">
    <div class="b-in">
      <span class="b-lbl mono">NEURAL</span>
      <strong class="b-val mono">38<small>T</small></strong>
      <span class="b-sub">TOPS Active</span>
    </div>
  </div>
</div>`,
    css: `
.bento-grid {
  width: 468px;
  height: 278px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(2, 1fr);
  gap: 10px;
  --spot-r: 185px;
  --spot-a: 0.85;
}
.b-card {
  position: relative;
  border-radius: 15px;
  padding: 1px;
  background: radial-gradient(var(--spot-r) circle at var(--mx, 50%) var(--my, 50%), var(--accent), rgba(255,255,255,0.12) 48%, rgba(255,255,255,0.06) 100%);
  cursor: pointer;
  transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
}
[data-theme="light"] .b-card {
  background: radial-gradient(var(--spot-r) circle at var(--mx, 50%) var(--my, 50%), var(--accent), rgba(15,23,42,0.12) 55%, rgba(15,23,42,0.07) 100%);
}
.b-card:active { transform: scale(0.97); }
.b-in {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 14px;
  background: #0e1015;
  padding: 14px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
}
[data-theme="light"] .b-in { background: #ffffff; }
.b-in::before {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(var(--spot-r) circle at var(--mx, 50%) var(--my, 50%), rgba(56,189,248,0.18), transparent 62%);
  opacity: var(--spot-a);
  pointer-events: none;
}
.b-lbl { font-size: 9px; letter-spacing: 0.08em; color: var(--ink-2); position: relative; z-index: 1; }
.b-val { font-size: 26px; font-weight: 600; letter-spacing: -0.03em; color: var(--ink); position: relative; z-index: 1; }
.b-val small { font-size: 13px; color: var(--accent); margin-left: 2px; }
.b-sub { font-size: 10.5px; color: var(--ink-2); position: relative; z-index: 1; }
`,
    js: `
const grid = document.getElementById('bentoGrid');
const cards = Array.from(grid.querySelectorAll('.b-card'));
const bFps = document.getElementById('bFps');
const bTemp = document.getElementById('bTemp');
const idle = FORMA.createIdleController(grid, 2200);

const lx = new FORMA.Spring(234, { stiffness: 180, damping: 22 });
const ly = new FORMA.Spring(139, { stiffness: 180, damping: 22 });

function syncParams() {
  grid.style.setProperty('--spot-r', (FORMA.params.spotRadius || 185) + 'px');
  grid.style.setProperty('--spot-a', String(FORMA.params.spotIntensity ?? 0.85));
}
syncParams();
FORMA.onUpdate(syncParams);

grid.addEventListener('pointermove', (e) => {
  const rect = grid.getBoundingClientRect();
  lx.set(e.clientX - rect.left);
  ly.set(e.clientY - rect.top);
  idle.markInput();
});

FORMA.createLoop(({ dt, elapsed }) => {
  const rect = grid.getBoundingClientRect();
  if (idle.idle) {
    lx.set(rect.width * (0.5 + 0.42 * Math.cos(elapsed * 0.95)));
    ly.set(rect.height * (0.5 + 0.38 * Math.sin(elapsed * 1.35)));
  }
  const gx = lx.step(dt);
  const gy = ly.step(dt);

  cards.forEach((c) => {
    const cr = c.getBoundingClientRect();
    const mx = gx - (cr.left - rect.left);
    const my = gy - (cr.top - rect.top);
    c.style.setProperty('--mx', mx.toFixed(1) + 'px');
    c.style.setProperty('--my', my.toFixed(1) + 'px');
  });

  bFps.textContent = (59.8 + Math.sin(elapsed * 2.1) * 0.2).toFixed(1);
  bTemp.textContent = Math.round(34 + Math.cos(elapsed * 0.8) * 2) + '°C';
});
`,
  },
  {
    slug: 'motion-titanium-card',
    section: 'motion',
    group: 'flagship',
    titleZh: '拉丝钛金属 3D 会员卡',
    titleEn: 'Brushed Titanium 3D Card',
    summaryZh: '3D 倾斜拉丝钛金属硬件通行证，带各向异性斜向金属扫光与精密浮雕工艺细节。',
    summaryEn: '3D tilting brushed titanium hardware pass with anisotropic diagonal specular sweep and embossed details.',
    tags: ['旗舰压轴', '3D 动效', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '钛金辉光色', labelEn: 'Titanium Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'tiltMax', labelZh: '最大倾角', labelEn: 'Max Tilt', type: 'range', defaultValue: 18, min: 8, max: 28, step: 1, unit: '°' },
      { key: 'sheen', labelZh: '扫光强度', labelEn: 'Sheen', type: 'range', defaultValue: 0.85, min: 0.2, max: 1.2, step: 0.05 },
    ],
    designNotes: {
      intentZh: '以纯 CSS 微拉丝纹路与弹簧 3D 倾角耦合的斜向高光，还原 Grade-5 钛金属冷冽质感。',
      intentEn: 'Reproduces Grade-5 brushed titanium using micro-grain lines and tilt-coupled specular sweeps.',
      useCasesZh: ['高端会员通行证', '硬件序列号保修卡', '数字藏品 3D 展台'],
      useCasesEn: ['Premium membership passes', 'Hardware serial badges', '3D collectible showcases'],
      engineeringZh: ['双轴 Spring 同步驱动卡片 3D 旋转、斜向扫光偏移与微距阴影位移。'],
      engineeringEn: ['Dual-axis Springs couple 3D rotation, diagonal sheen shift, and parallax shadow depth.'],
    },
    html: `
<div class="ti-stage" id="tiStage">
  <div class="ti-card" id="tiCard">
    <div class="ti-grain"></div>
    <div class="ti-sheen" id="tiSheen"></div>
    <div class="ti-top">
      <div class="ti-brand">
        <span class="ti-logo"></span>
        <span>FORMA TITANIUM</span>
      </div>
      <span class="ti-grade mono">GRADE 5 · TI</span>
    </div>
    <div class="ti-mid">
      <svg viewBox="0 0 64 40" width="46" height="28" class="ti-emblem">
        <rect x="2" y="2" width="60" height="36" rx="8" fill="none" stroke="rgba(255,255,255,0.42)" stroke-width="1.5"/>
        <circle cx="24" cy="20" r="10" fill="none" stroke="rgba(255,255,255,0.65)" stroke-width="1.5"/>
        <circle cx="40" cy="20" r="10" fill="none" stroke="var(--accent)" stroke-width="1.5"/>
      </svg>
    </div>
    <div class="ti-foot">
      <div>
        <span class="ti-label mono">MEMBER ID</span>
        <strong class="ti-id mono">TI-0042-8891</strong>
      </div>
      <div class="ti-right">
        <span class="ti-label mono">EDITION</span>
        <strong class="ti-id mono">2026 PRO</strong>
      </div>
    </div>
  </div>
</div>`,
    css: `
.ti-stage {
  width: 460px;
  height: 290px;
  perspective: 920px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.ti-card {
  position: relative;
  width: 344px;
  height: 214px;
  border-radius: 18px;
  padding: 20px 22px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  color: #f1f5f9;
  background: linear-gradient(135deg, #6b7280 0%, #374151 32%, #4b5563 54%, #1f2937 100%);
  border: 1px solid rgba(255,255,255,0.38);
  box-shadow: 0 28px 54px rgba(0,0,0,0.5), inset 0 1px 1px rgba(255,255,255,0.55), inset 0 -1px 1px rgba(0,0,0,0.45);
  overflow: hidden;
  transform-style: preserve-3d;
  cursor: pointer;
  will-change: transform;
}
.ti-grain {
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(0deg, rgba(255,255,255,0.035) 0 1px, transparent 1px 3px);
  pointer-events: none;
}
.ti-sheen {
  position: absolute;
  inset: -60%;
  background: linear-gradient(118deg, transparent 36%, rgba(255,255,255,0.42) 48%, rgba(56,189,248,0.22) 52%, transparent 64%);
  mix-blend-mode: screen;
  pointer-events: none;
  will-change: transform;
}
.ti-top, .ti-mid, .ti-foot { position: relative; z-index: 2; }
.ti-top { display: flex; justify-content: space-between; align-items: center; }
.ti-brand { display: flex; align-items: center; gap: 8px; font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-shadow: 0 1px 1px rgba(0,0,0,0.45); }
.ti-logo { width: 10px; height: 10px; border-radius: 3px; background: var(--accent); box-shadow: 0 0 10px var(--accent); }
.ti-grade { font-size: 9.5px; letter-spacing: 0.08em; opacity: 0.78; padding: 3px 7px; border-radius: 6px; border: 1px solid rgba(255,255,255,0.25); }
.ti-mid { display: flex; align-items: center; }
.ti-foot { display: flex; justify-content: space-between; align-items: flex-end; }
.ti-label { display: block; font-size: 8.5px; letter-spacing: 0.1em; opacity: 0.65; margin-bottom: 2px; }
.ti-id { font-size: 13px; letter-spacing: 0.08em; text-shadow: 0 1px 2px rgba(0,0,0,0.5); }
.ti-right { text-align: right; }
`,
    js: `
const tiStage = document.getElementById('tiStage');
const tiCard = document.getElementById('tiCard');
const tiSheen = document.getElementById('tiSheen');
const idle = FORMA.createIdleController(tiStage, 2200);

const rx = new FORMA.Spring(0, { stiffness: 180, damping: 20 });
const ry = new FORMA.Spring(0, { stiffness: 180, damping: 20 });
const sc = new FORMA.Spring(1, { stiffness: 320, damping: 24 });

tiStage.addEventListener('pointermove', (e) => {
  const rect = tiStage.getBoundingClientRect();
  const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
  const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  const maxT = Number(FORMA.params.tiltMax) || 18;
  rx.set(-ny * maxT);
  ry.set(nx * maxT);
  idle.markInput();
});
tiCard.addEventListener('pointerdown', () => { sc.set(0.97); idle.markInput(); });
window.addEventListener('pointerup', () => sc.set(1));

FORMA.createLoop(({ dt, elapsed }) => {
  const maxT = Number(FORMA.params.tiltMax) || 18;
  const sheenOp = Number(FORMA.params.sheen) ?? 0.85;
  tiSheen.style.opacity = String(sheenOp);

  if (idle.idle) {
    rx.set(Math.sin(elapsed * 1.1) * (maxT * 0.58));
    ry.set(Math.cos(elapsed * 0.85) * (maxT * 0.72));
  }
  const x = rx.step(dt);
  const y = ry.step(dt);
  const s = sc.step(dt);
  tiCard.style.transform = 'rotateX(' + x.toFixed(2) + 'deg) rotateY(' + y.toFixed(2) + 'deg) scale(' + s.toFixed(3) + ')';
  const shift = (y / Math.max(1, maxT)) * 95 - (x / Math.max(1, maxT)) * 35;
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
    summaryZh: '哑光黑曜石 3D 金属支付卡，配备激光雕刻金色 EMV 芯片、金属棱边反光与平滑阻尼倾斜。',
    summaryEn: 'Matte obsidian 3D metal card with metallic edge glint, golden EMV chip, and smooth cursor tilt.',
    tags: ['旗舰压轴', '3D 动效', '卡片'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '棱边高光色', labelEn: 'Edge Glint', type: 'color', defaultValue: '#f59e0b' },
      { key: 'tiltMax', labelZh: '倾斜幅度', labelEn: 'Tilt Range', type: 'range', defaultValue: 19, min: 8, max: 28, step: 1, unit: '°' },
      { key: 'chipGold', labelZh: '芯片光泽', labelEn: 'Chip Sheen', type: 'range', defaultValue: 1.0, min: 0.4, max: 1.5, step: 0.1 },
    ],
    designNotes: {
      intentZh: '高对比哑光黑曜石表面与精雕 18K 金 EMV 芯片形成克制的金融级奢侈工业审美。',
      intentEn: 'Pairs matte obsidian metal with a finely etched golden EMV chip for restrained fintech luxury.',
      useCasesZh: ['高端数字钱包卡片', '金融 App 开卡引导页', '支付确认微交互'],
      useCasesEn: ['Digital wallet cards', 'Fintech onboarding', 'Payment confirmation stages'],
      engineeringZh: ['基于倾斜角实时移动径向高光与边缘金属反光，点击卡片触发微按压与安全码微闪。'],
      engineeringEn: ['Couples radial surface glare and rim glint to 3D tilt, with tactile 0.97 press & shimmer on click.'],
    },
    html: `
<div class="ob-stage" id="obStage">
  <div class="ob-shadow" id="obShadow"></div>
  <div class="ob-card" id="obCard">
    <div class="ob-glint" id="obGlint"></div>
    <div class="ob-rim" id="obRim"></div>
    <div class="ob-row ob-top">
      <span class="ob-brand">OBSIDIAN BLACK</span>
      <svg class="ob-nfc" viewBox="0 0 24 24" width="18" height="18">
        <path d="M8 9a4 4 0 0 1 0 6M11.5 6.5a7.5 7.5 0 0 1 0 11M15 4a11 11 0 0 1 0 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
      </svg>
    </div>
    <div class="ob-row ob-chip-row">
      <svg class="emv-chip" id="emvChip" viewBox="0 0 46 34" width="44" height="32">
        <defs>
          <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fef08a"/>
            <stop offset="45%" stop-color="#d97706"/>
            <stop offset="100%" stop-color="#fde047"/>
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="44" height="32" rx="6" fill="url(#goldGrad)" stroke="rgba(255,255,255,0.45)" stroke-width="1"/>
        <path d="M1 12H16M30 12H45M1 22H16M30 22H45M16 1V33M30 1V33" stroke="rgba(70,38,4,0.55)" stroke-width="1.1"/>
        <rect x="16" y="10" width="14" height="14" rx="2" fill="none" stroke="rgba(70,38,4,0.55)" stroke-width="1.1"/>
      </svg>
      <span class="ob-status mono" id="obStatus">ACTIVE</span>
    </div>
    <div class="ob-num mono" id="obNum">4921 •••• •••• 8042</div>
    <div class="ob-row ob-bot">
      <div>
        <span class="ob-cap mono">HOLDER</span>
        <strong class="ob-val">A. LAURENT</strong>
      </div>
      <div class="ob-exp">
        <span class="ob-cap mono">VALID THRU</span>
        <strong class="ob-val mono">09/29</strong>
      </div>
    </div>
  </div>
</div>`,
    css: `
.ob-stage {
  position: relative;
  width: 460px;
  height: 290px;
  perspective: 960px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.ob-shadow {
  position: absolute;
  width: 310px;
  height: 180px;
  border-radius: 22px;
  background: radial-gradient(circle, rgba(0,0,0,0.68), transparent 72%);
  filter: blur(22px);
  transform: translateY(28px);
  pointer-events: none;
}
.ob-card {
  position: relative;
  width: 344px;
  height: 214px;
  border-radius: 18px;
  padding: 20px 22px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  color: #f4f4f6;
  background: radial-gradient(circle at 20% 15%, #23252d, #0a0b0e 65%, #050507 100%);
  border: 1px solid rgba(255,255,255,0.16);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.24), inset 0 -1px 0 rgba(0,0,0,0.8);
  overflow: hidden;
  cursor: pointer;
  will-change: transform;
}
.ob-glint {
  position: absolute;
  inset: 0;
  background: radial-gradient(210px circle at 50% 50%, rgba(255,255,255,0.16), transparent 60%);
  pointer-events: none;
}
.ob-rim {
  position: absolute;
  inset: 0;
  border-radius: 18px;
  padding: 1.5px;
  background: linear-gradient(125deg, rgba(255,255,255,0.45), transparent 34%, transparent 66%, var(--accent));
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
}
.ob-row, .ob-num { position: relative; z-index: 2; }
.ob-row { display: flex; justify-content: space-between; align-items: center; }
.ob-brand { font-size: 11px; font-weight: 700; letter-spacing: 0.18em; color: rgba(255,255,255,0.86); }
.ob-nfc { color: rgba(255,255,255,0.52); }
.ob-chip-row { margin-top: 2px; }
.emv-chip { filter: drop-shadow(0 2px 5px rgba(0,0,0,0.55)); }
.ob-status {
  font-size: 9px;
  letter-spacing: 0.1em;
  padding: 3px 8px;
  border-radius: 99px;
  border: 1px solid rgba(255,255,255,0.14);
  color: var(--accent);
  background: rgba(255,255,255,0.04);
}
.ob-num {
  font-size: 15px;
  letter-spacing: 0.14em;
  color: rgba(255,255,255,0.9);
  margin-top: 4px;
}
.ob-cap { display: block; font-size: 8px; letter-spacing: 0.12em; color: rgba(255,255,255,0.45); margin-bottom: 2px; }
.ob-val { font-size: 11.5px; letter-spacing: 0.08em; }
.ob-exp { text-align: right; }
`,
    js: `
const obStage = document.getElementById('obStage');
const obCard = document.getElementById('obCard');
const obShadow = document.getElementById('obShadow');
const obGlint = document.getElementById('obGlint');
const emvChip = document.getElementById('emvChip');
const obNum = document.getElementById('obNum');
const obStatus = document.getElementById('obStatus');
const idle = FORMA.createIdleController(obStage, 2200);

const rx = new FORMA.Spring(0, { stiffness: 175, damping: 20 });
const ry = new FORMA.Spring(0, { stiffness: 175, damping: 20 });
const sc = new FORMA.Spring(1, { stiffness: 320, damping: 24 });
let revealed = false;

obStage.addEventListener('pointermove', (e) => {
  const rect = obStage.getBoundingClientRect();
  const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
  const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  const maxT = Number(FORMA.params.tiltMax) || 19;
  rx.set(-ny * maxT);
  ry.set(nx * maxT);
  idle.markInput();
});
obCard.addEventListener('pointerdown', () => { sc.set(0.97); idle.markInput(); });
window.addEventListener('pointerup', () => sc.set(1));
obCard.addEventListener('click', () => {
  revealed = !revealed;
  obNum.textContent = revealed ? '4921 6380 1149 8042' : '4921 •••• •••• 8042';
  obStatus.textContent = revealed ? 'UNLOCKED' : 'ACTIVE';
  idle.markInput();
});

FORMA.createLoop(({ dt, elapsed }) => {
  const maxT = Number(FORMA.params.tiltMax) || 19;
  const chipShine = Number(FORMA.params.chipGold) || 1;
  emvChip.style.filter = 'brightness(' + chipShine.toFixed(2) + ') drop-shadow(0 2px 5px rgba(0,0,0,0.55))';

  if (idle.idle) {
    rx.set(Math.cos(elapsed * 0.95) * (maxT * 0.55));
    ry.set(Math.sin(elapsed * 1.15) * (maxT * 0.68));
  }
  const x = rx.step(dt);
  const y = ry.step(dt);
  const s = sc.step(dt);

  obCard.style.transform = 'rotateX(' + x.toFixed(2) + 'deg) rotateY(' + y.toFixed(2) + 'deg) scale(' + s.toFixed(3) + ')';
  obShadow.style.transform = 'translate3d(' + (-y * 1.1).toFixed(1) + 'px,' + (26 + x * 0.9).toFixed(1) + 'px,0)';
  const gx = 50 + (y / Math.max(1, maxT)) * 42;
  const gy = 50 - (x / Math.max(1, maxT)) * 42;
  obGlint.style.background = 'radial-gradient(220px circle at ' + gx.toFixed(1) + '% ' + gy.toFixed(1) + '%, rgba(255,255,255,0.2), transparent 62%)';
});
`,
  },
];
