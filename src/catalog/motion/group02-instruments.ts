import type { ComponentItem } from '../../engine/types';

export const MOTION_GROUP_02: ComponentItem[] = [
  // 26. Precision Damped Dial
  {
    slug: 'motion-damped-dial',
    section: 'motion',
    group: 'instruments',
    titleZh: '精密阻尼旋钮',
    titleEn: 'Precision Damped Dial',
    summaryZh: '暗黑硬件径向刻度阻尼旋钮，配备蓝宝石辉光弧线、拉丝旋帽与弹簧旋转惯性。',
    summaryEn: 'Dark hardware radial tick dial with glowing sapphire arc and damped rotational physics.',
    tags: ['暗黑质感', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '辉光弧色', labelEn: 'Arc Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'damping', labelZh: '旋转阻尼', labelEn: 'Damping', type: 'range', defaultValue: 22, min: 10, max: 38, step: 1 },
      { key: 'sensitivity', labelZh: '拖拽灵敏度', labelEn: 'Sensitivity', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1 },
    ],
    designNotes: {
      intentZh: '模拟专业音频与光学仪器的金属阻尼旋钮，赋予数值调节真实手感。',
      intentEn: 'Emulates machined audio and optical rotary hardware with weighted spring damping.',
      useCasesZh: ['专业音频插件旋钮', '参数微调控制台', '智能硬件面板'],
      useCasesEn: ['Pro audio plugin knobs', 'Parameter control decks', 'Smart hardware panels'],
      engineeringZh: ['以角度 Spring 驱动表盘指针与 SVG stroke-dashoffset 辉光弧同步更新。'],
      engineeringEn: ['Drives knob notch rotation and SVG sapphire arc stroke-dashoffset from one rotational Spring.'],
    },
    html: `
<div class="dial-shell" id="dialShell">
  <svg class="dial-svg" viewBox="0 0 240 240" width="240" height="240">
    <g id="dialTicks"></g>
    <circle class="dial-track" cx="120" cy="120" r="84" />
    <circle class="dial-arc" id="dialArc" cx="120" cy="120" r="84" />
  </svg>
  <div class="dial-cap" id="dialCap">
    <div class="dial-notch"></div>
    <div class="dial-center">
      <span class="dial-val mono" id="dialVal">64</span>
      <span class="dial-unit mono">GAIN %</span>
    </div>
  </div>
</div>`,
    css: `
.dial-shell {
  position: relative;
  width: 240px;
  height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: grab;
  touch-action: none;
}
.dial-shell:active { cursor: grabbing; }
.dial-svg {
  position: absolute;
  inset: 0;
  overflow: visible;
}
.dial-track {
  fill: none;
  stroke: var(--line-strong);
  stroke-width: 5;
  stroke-linecap: round;
  stroke-dasharray: 396 528;
  transform: rotate(135deg);
  transform-origin: 120px 120px;
}
.dial-arc {
  fill: none;
  stroke: var(--accent);
  stroke-width: 5;
  stroke-linecap: round;
  stroke-dasharray: 396 528;
  stroke-dashoffset: 180;
  transform: rotate(135deg);
  transform-origin: 120px 120px;
  filter: drop-shadow(0 0 8px var(--accent));
}
.dial-cap {
  position: relative;
  width: 132px;
  height: 132px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 28%, #343844, #14161c 65%, #0c0d11 100%);
  border: 1.5px solid rgba(255,255,255,0.18);
  box-shadow: 0 18px 34px rgba(0,0,0,0.55), inset 0 1px 1px rgba(255,255,255,0.28);
  display: flex;
  align-items: center;
  justify-content: center;
  will-change: transform;
}
[data-theme="light"] .dial-cap {
  background: radial-gradient(circle at 35% 28%, #ffffff, #e5e7eb 72%, #d1d5db 100%);
  border-color: rgba(0,0,0,0.12);
  box-shadow: 0 14px 28px rgba(15,23,42,0.14), inset 0 1px 1px #fff;
}
.dial-notch {
  position: absolute;
  top: 12px;
  left: 50%;
  width: 4px;
  height: 16px;
  margin-left: -2px;
  border-radius: 99px;
  background: var(--accent);
  box-shadow: 0 0 10px var(--accent);
}
.dial-center {
  text-align: center;
  pointer-events: none;
}
.dial-val {
  display: block;
  font-size: 28px;
  font-weight: 600;
  letter-spacing: -0.03em;
  color: var(--ink);
}
.dial-unit {
  font-size: 9px;
  letter-spacing: 0.12em;
  color: var(--ink-2);
}
`,
    js: `
const shell = document.getElementById('dialShell');
const ticksG = document.getElementById('dialTicks');
const arc = document.getElementById('dialArc');
const cap = document.getElementById('dialCap');
const valEl = document.getElementById('dialVal');
const idle = FORMA.createIdleController(shell, 2200);

const NS = 'http://www.w3.org/2000/svg';
const tickEls = [];
for (let i = 0; i <= 36; i++) {
  const deg = 135 + (i / 36) * 270;
  const rad = (deg * Math.PI) / 180;
  const major = i % 6 === 0;
  const r1 = major ? 97 : 101;
  const r2 = 109;
  const line = document.createElementNS(NS, 'line');
  line.setAttribute('x1', (120 + Math.cos(rad) * r1).toFixed(1));
  line.setAttribute('y1', (120 + Math.sin(rad) * r1).toFixed(1));
  line.setAttribute('x2', (120 + Math.cos(rad) * r2).toFixed(1));
  line.setAttribute('y2', (120 + Math.sin(rad) * r2).toFixed(1));
  line.setAttribute('stroke', major ? 'rgba(255,255,255,0.42)' : 'rgba(255,255,255,0.18)');
  line.setAttribute('stroke-width', major ? '1.6' : '1');
  line.setAttribute('stroke-linecap', 'round');
  ticksG.appendChild(line);
  tickEls.push({ line, frac: i / 36, major });
}

const valSpring = new FORMA.Spring(0.62, { stiffness: 190, damping: 22 });
function syncParams() {
  valSpring.damping = Number(FORMA.params.damping) || 22;
}
syncParams();
FORMA.onUpdate(syncParams);

let dragging = false, startY = 0, startX = 0, startV = 0.62;
shell.addEventListener('pointerdown', (e) => {
  dragging = true;
  startY = e.clientY;
  startX = e.clientX;
  startV = valSpring.target;
  shell.setPointerCapture(e.pointerId);
  idle.markInput();
});
shell.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const sens = Number(FORMA.params.sensitivity) || 1;
  const delta = ((startY - e.clientY) + (e.clientX - startX) * 0.7) / 220 * sens;
  valSpring.set(FORMA.clamp(startV + delta, 0, 1));
  idle.markInput();
});
shell.addEventListener('pointerup', () => { dragging = false; });
shell.addEventListener('wheel', (e) => {
  e.preventDefault();
  valSpring.set(FORMA.clamp(valSpring.target - e.deltaY * 0.001, 0, 1));
  idle.markInput();
}, { passive: false });

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle) {
    valSpring.set(0.5 + 0.38 * Math.sin(elapsed * 1.15));
  }
  const v = FORMA.clamp(valSpring.step(dt), 0, 1);
  const angle = -135 + v * 270;
  cap.style.transform = 'rotate(' + angle.toFixed(2) + 'deg)';
  cap.querySelector('.dial-center').style.transform = 'rotate(' + (-angle).toFixed(2) + 'deg)';
  const arcLen = 396;
  arc.style.strokeDashoffset = (arcLen * (1 - v)).toFixed(2);
  valEl.textContent = String(Math.round(v * 100)).padStart(2, '0');
  const isLight = FORMA.theme === 'light';
  const dimMajor = isLight ? 'rgba(15,23,42,0.35)' : 'rgba(255,255,255,0.4)';
  const dimMinor = isLight ? 'rgba(15,23,42,0.16)' : 'rgba(255,255,255,0.16)';
  for (let i = 0; i < tickEls.length; i++) {
    const t = tickEls[i];
    t.line.setAttribute('stroke', t.frac <= v + 0.01 ? (FORMA.params.accent || '#38bdf8') : (t.major ? dimMajor : dimMinor));
  }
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
    summaryZh: '精密游标卡尺滑动标尺，靠近整刻度自动触发磁吸顿挫并实时输出毫米读数。',
    summaryEn: 'Precision vernier caliper ruler scrubbing with magnetic snap ticks and live mm readout.',
    tags: ['微交互', '设计工具'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '准星强调色', labelEn: 'Reticle Color', type: 'color', defaultValue: '#007aff' },
      { key: 'snapStrength', labelZh: '磁吸强度', labelEn: 'Snap Strength', type: 'range', defaultValue: 0.72, min: 0.1, max: 0.95, step: 0.05 },
    ],
    designNotes: {
      intentZh: '以光学准星固定中心、刻度尺水平惯性滚动的游标交互，适合高精度参数微调。',
      intentEn: 'Fixed optical reticle with horizontal inertial ruler scrubbing for sub-unit precision input.',
      useCasesZh: ['相机曝光/焦距滑尺', '音频时间轴微调', '设计软件字号标尺'],
      useCasesEn: ['Camera focal/EV scrubbers', 'Timeline fine-tuning', 'Typography scale rulers'],
      engineeringZh: ['借助 FORMA.magneticSnap 在每 5mm 主刻度产生轻微吸附感。'],
      engineeringEn: ['Uses FORMA.magneticSnap to create subtle magnetic detents every 5mm major tick.'],
    },
    html: `
<div class="vn-card" id="vnCard">
  <div class="vn-head">
    <span class="vn-lbl mono">FOCAL OFFSET</span>
    <div class="vn-readout mono"><strong id="vnVal">35.0</strong><span>mm</span></div>
  </div>
  <div class="vn-window" id="vnWin">
    <div class="vn-ruler" id="vnRuler"></div>
    <div class="vn-reticle"><i></i></div>
    <div class="vn-fade-l"></div>
    <div class="vn-fade-r"></div>
  </div>
  <div class="vn-foot mono">
    <span>MIN 0.0</span>
    <span id="vnDetent" class="vn-detent">MAGNETIC DETENT</span>
    <span>MAX 80.0</span>
  </div>
</div>`,
    css: `
.vn-card {
  width: 420px;
  padding: 20px 22px;
  border-radius: 20px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 18px 40px rgba(0,0,0,0.08);
  display: flex;
  flex-direction: column;
  gap: 14px;
}
[data-theme="dark"] .vn-card { box-shadow: 0 20px 44px rgba(0,0,0,0.45); }
.vn-head { display: flex; justify-content: space-between; align-items: baseline; }
.vn-lbl { font-size: 10px; letter-spacing: 0.1em; color: var(--ink-2); }
.vn-readout strong { font-size: 30px; font-weight: 600; letter-spacing: -0.03em; color: var(--ink); }
.vn-readout span { font-size: 12px; color: var(--accent); margin-left: 4px; font-weight: 600; }
.vn-window {
  position: relative;
  height: 76px;
  border-radius: 13px;
  background: var(--card-surface);
  border: 1px solid var(--line);
  overflow: hidden;
  cursor: ew-resize;
  touch-action: none;
}
.vn-ruler {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  display: flex;
  align-items: flex-end;
  padding-bottom: 10px;
  will-change: transform;
}
.vn-tick {
  width: 10px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
}
.vn-tick i {
  display: block;
  width: 1.5px;
  height: 16px;
  border-radius: 2px;
  background: var(--ink-3);
  opacity: 0.45;
}
.vn-tick.mid i { height: 24px; opacity: 0.7; }
.vn-tick.maj i { height: 34px; width: 2px; background: var(--ink); opacity: 0.85; }
.vn-tick span { font-size: 9px; color: var(--ink-2); }
.vn-reticle {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: 2px;
  margin-left: -1px;
  background: var(--accent);
  box-shadow: 0 0 10px var(--accent);
  pointer-events: none;
}
.vn-reticle i {
  position: absolute;
  top: 0;
  left: -4px;
  width: 0;
  height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 6px solid var(--accent);
}
.vn-fade-l, .vn-fade-r {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 44px;
  pointer-events: none;
}
.vn-fade-l { left: 0; background: linear-gradient(90deg, var(--card-surface), transparent); }
.vn-fade-r { right: 0; background: linear-gradient(270deg, var(--card-surface), transparent); }
.vn-foot { display: flex; justify-content: space-between; font-size: 9.5px; color: var(--ink-2); }
.vn-detent { color: var(--accent); opacity: 0.65; transition: opacity 150ms ease; }
.vn-detent.snapped { opacity: 1; font-weight: 600; }
`,
    js: `
const card = document.getElementById('vnCard');
const win = document.getElementById('vnWin');
const ruler = document.getElementById('vnRuler');
const valEl = document.getElementById('vnVal');
const detentEl = document.getElementById('vnDetent');
const idle = FORMA.createIdleController(card, 2300);

const stops = [];
for (let i = 0; i <= 80; i++) {
  const el = document.createElement('div');
  const isMaj = i % 10 === 0;
  const isMid = !isMaj && i % 5 === 0;
  el.className = 'vn-tick' + (isMaj ? ' maj' : isMid ? ' mid' : '');
  if (isMaj) {
    const sp = document.createElement('span');
    sp.className = 'mono';
    sp.textContent = String(i);
    el.appendChild(sp);
  }
  const bar = document.createElement('i');
  el.appendChild(bar);
  ruler.appendChild(el);
  if (i % 5 === 0) stops.push(i);
}

const pos = new FORMA.Spring(35, { stiffness: 260, damping: 26 });
let dragging = false, sx = 0, sv = 35;

win.addEventListener('pointerdown', (e) => {
  dragging = true;
  sx = e.clientX;
  sv = pos.target;
  win.setPointerCapture(e.pointerId);
  idle.markInput();
});
win.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const raw = FORMA.clamp(sv - (e.clientX - sx) / 10, 0, 80);
  const strength = Number(FORMA.params.snapStrength) || 0.72;
  const snapped = FORMA.magneticSnap(raw, stops, 0.9, strength);
  pos.set(snapped);
  idle.markInput();
});
win.addEventListener('pointerup', () => { dragging = false; });

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle) {
    const raw = 40 + 24 * Math.sin(elapsed * 0.95);
    const strength = Number(FORMA.params.snapStrength) || 0.72;
    pos.set(FORMA.magneticSnap(raw, stops, 0.85, strength));
  }
  const v = pos.step(dt);
  ruler.style.transform = 'translate3d(' + (-(v * 10 + 5)).toFixed(2) + 'px, 0, 0)';
  valEl.textContent = v.toFixed(1);
  const nearMajor = Math.abs(v - Math.round(v / 5) * 5) < 0.25;
  detentEl.classList.toggle('snapped', nearMajor);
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
    summaryZh: '录音棚调音台通道推子，支持加权惯性滑行与 14 段实时分贝 LED 电平表。',
    summaryEn: 'Studio console channel fader with weighted momentum glide and real-time dB LED meter.',
    tags: ['暗黑质感', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '主电平色', labelEn: 'Meter Accent', type: 'color', defaultValue: '#30d158' },
      { key: 'inertia', labelZh: '惯性质量', labelEn: 'Inertia Mass', type: 'range', defaultValue: 1.4, min: 0.6, max: 2.5, step: 0.1 },
    ],
    designNotes: {
      intentZh: '还原模拟调音台金属推子的阻尼重量感与实时分贝信号反馈。',
      intentEn: 'Captures the weighted glide of motorized console faders with dynamic peak metering.',
      useCasesZh: ['音频混音控制台', '调光与色温通道推子', '多轨道参数控制器'],
      useCasesEn: ['Audio mixing consoles', 'Lighting/color faders', 'Multi-track controllers'],
      engineeringZh: ['推手释放时注入指针速度冲量，通过高 mass Spring 自然刹停。'],
      engineeringEn: ['Injects release velocity into a mass-weighted Spring for authentic fader coasting.'],
    },
    html: `
<div class="fader-deck" id="faderDeck">
  <div class="fd-head mono">
    <span>CH 01 · MASTER</span>
    <span class="fd-db" id="fdDb">-2.4 dB</span>
  </div>
  <div class="fd-body">
    <div class="fd-scale mono">
      <span>+6</span><span>0</span><span>-6</span><span>-18</span><span>-48</span><span>-∞</span>
    </div>
    <div class="fd-slot" id="fdSlot">
      <div class="fd-groove"></div>
      <div class="fd-cap" id="fdCap">
        <div class="fd-line"></div>
      </div>
    </div>
    <div class="fd-meter" id="fdMeter"></div>
  </div>
</div>`,
    css: `
.fader-deck {
  width: 244px;
  padding: 16px 18px 18px;
  border-radius: 20px;
  background: linear-gradient(165deg, #1b1d24, #0e1015);
  border: 1px solid rgba(255,255,255,0.14);
  box-shadow: 0 22px 48px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.16);
  display: flex;
  flex-direction: column;
  gap: 14px;
}
[data-theme="light"] .fader-deck {
  background: linear-gradient(165deg, #ffffff, #eceef2);
  border-color: rgba(15,23,42,0.12);
  box-shadow: 0 16px 36px rgba(15,23,42,0.12);
}
.fd-head { display: flex; justify-content: space-between; font-size: 10px; color: var(--ink-2); letter-spacing: 0.06em; }
.fd-db { color: var(--accent); font-weight: 600; }
.fd-body {
  height: 210px;
  display: flex;
  align-items: stretch;
  justify-content: space-between;
  padding: 0 12px;
}
.fd-scale {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  font-size: 9px;
  color: var(--ink-3);
  text-align: right;
  width: 24px;
}
.fd-slot {
  position: relative;
  width: 56px;
  display: flex;
  justify-content: center;
  cursor: ns-resize;
  touch-action: none;
}
.fd-groove {
  width: 6px;
  height: 100%;
  border-radius: 99px;
  background: #050608;
  box-shadow: inset 0 2px 6px rgba(0,0,0,0.85), 0 1px 0 rgba(255,255,255,0.12);
}
[data-theme="light"] .fd-groove { background: #cbd5e1; box-shadow: inset 0 2px 5px rgba(0,0,0,0.18); }
.fd-cap {
  position: absolute;
  top: 0;
  left: 50%;
  width: 44px;
  height: 26px;
  margin-left: -22px;
  border-radius: 7px;
  background: linear-gradient(180deg, #4b505d 0%, #272a33 48%, #3c404b 100%);
  border: 1px solid rgba(255,255,255,0.28);
  box-shadow: 0 8px 16px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  will-change: transform;
}
[data-theme="light"] .fd-cap {
  background: linear-gradient(180deg, #ffffff 0%, #dde2ea 50%, #f1f5f9 100%);
  border-color: rgba(15,23,42,0.18);
  box-shadow: 0 6px 14px rgba(15,23,42,0.18);
}
.fd-line { width: 26px; height: 2px; border-radius: 2px; background: var(--accent); box-shadow: 0 0 8px var(--accent); }
.fd-meter {
  width: 14px;
  display: flex;
  flex-direction: column-reverse;
  justify-content: space-between;
  gap: 3px;
}
.fd-led {
  height: 11px;
  border-radius: 3px;
  background: rgba(255,255,255,0.08);
  transition: background 80ms linear, box-shadow 80ms linear;
}
[data-theme="light"] .fd-led { background: rgba(15,23,42,0.09); }
`,
    js: `
const deck = document.getElementById('faderDeck');
const slot = document.getElementById('fdSlot');
const cap = document.getElementById('fdCap');
const meter = document.getElementById('fdMeter');
const dbEl = document.getElementById('fdDb');
const idle = FORMA.createIdleController(deck, 2300);

const leds = [];
for (let i = 0; i < 14; i++) {
  const d = document.createElement('div');
  d.className = 'fd-led';
  meter.appendChild(d);
  leds.push(d);
}

const fader = new FORMA.Spring(0.72, { stiffness: 160, damping: 20, mass: 1.4 });
function syncParams() {
  fader.mass = Number(FORMA.params.inertia) || 1.4;
}
syncParams();
FORMA.onUpdate(syncParams);

let dragging = false, lastY = 0, vel = 0;
function setFromClientY(cy) {
  const rect = slot.getBoundingClientRect();
  const ratio = 1 - FORMA.clamp((cy - rect.top - 13) / (rect.height - 26), 0, 1);
  fader.set(ratio);
}
slot.addEventListener('pointerdown', (e) => {
  dragging = true;
  lastY = e.clientY;
  vel = 0;
  slot.setPointerCapture(e.pointerId);
  setFromClientY(e.clientY);
  idle.markInput();
});
slot.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  vel = (lastY - e.clientY) * 0.04;
  lastY = e.clientY;
  setFromClientY(e.clientY);
  idle.markInput();
});
slot.addEventListener('pointerup', () => {
  if (dragging) {
    dragging = false;
    fader.impulse(vel * 4.5);
  }
});

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle) {
    fader.set(0.54 + 0.34 * Math.sin(elapsed * 1.15));
  }
  const v = FORMA.clamp(fader.step(dt), 0, 1);
  const travel = 210 - 26;
  const y = (1 - v) * travel;
  cap.style.transform = 'translate3d(0,' + y.toFixed(2) + 'px,0)';

  const db = v < 0.02 ? '-∞ dB' : ((v * 54 - 48).toFixed(1) + ' dB');
  dbEl.textContent = db;

  const signal = FORMA.clamp(v * (0.86 + 0.14 * Math.sin(elapsed * 11.5) * Math.cos(elapsed * 4.2)), 0, 1);
  const lit = Math.round(signal * leds.length);
  const accent = FORMA.params.accent || '#30d158';
  for (let i = 0; i < leds.length; i++) {
    if (i < lit) {
      const col = i >= 12 ? '#ff453a' : i >= 10 ? '#ff9f0a' : accent;
      leds[i].style.background = col;
      leds[i].style.boxShadow = '0 0 8px ' + col;
    } else {
      leds[i].style.background = '';
      leds[i].style.boxShadow = 'none';
    }
  }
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
    summaryZh: '3×3 机械微动按键矩阵，按压时呈现斜面高光倒置、0.96 物理下沉与独立状态 LED。',
    summaryEn: '3x3 tactile mechanical keypad depressing with bevel shadow inversion and active LED dot.',
    tags: ['暗黑质感', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: 'LED 指示色', labelEn: 'LED Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'depth', labelZh: '按压行程', labelEn: 'Key Travel', type: 'range', defaultValue: 3, min: 1, max: 5, step: 0.5, unit: 'px' },
    ],
    designNotes: {
      intentZh: '以精准的顶部受光倒角和按下时的内阴影倒置模拟工业机械微动开关手感。',
      intentEn: 'Simulates machined mechanical keycaps via top bevel highlights and inverted press shadows.',
      useCasesZh: ['安全密码输入器', '快捷宏键盘控制', 'MIDI 打击垫界面'],
      useCasesEn: ['Security PIN pads', 'Macro shortcut decks', 'MIDI trigger pads'],
      engineeringZh: ['点击与闲置自动演奏共用统一 keyPulse 触发管线，保证视觉反馈完全一致。'],
      engineeringEn: ['Shares a unified keyPulse trigger pipeline between pointer presses and autonomous demo beats.'],
    },
    html: `
<div class="kp-unit" id="kpUnit">
  <div class="kp-screen mono">
    <span class="kp-tag">SEQ</span>
    <span class="kp-code" id="kpCode">04 · 08 · 02</span>
  </div>
  <div class="kp-grid" id="kpGrid">
    <button class="kp-key" data-k="1"><i class="k-led"></i><span class="mono">1</span></button>
    <button class="kp-key" data-k="2"><i class="k-led"></i><span class="mono">2</span></button>
    <button class="kp-key" data-k="3"><i class="k-led"></i><span class="mono">3</span></button>
    <button class="kp-key" data-k="4"><i class="k-led"></i><span class="mono">4</span></button>
    <button class="kp-key" data-k="5"><i class="k-led"></i><span class="mono">5</span></button>
    <button class="kp-key" data-k="6"><i class="k-led"></i><span class="mono">6</span></button>
    <button class="kp-key" data-k="7"><i class="k-led"></i><span class="mono">7</span></button>
    <button class="kp-key" data-k="8"><i class="k-led"></i><span class="mono">8</span></button>
    <button class="kp-key" data-k="9"><i class="k-led"></i><span class="mono">9</span></button>
  </div>
</div>`,
    css: `
.kp-unit {
  width: 248px;
  padding: 16px;
  border-radius: 22px;
  background: linear-gradient(160deg, #1a1c22, #0d0e12);
  border: 1px solid rgba(255,255,255,0.14);
  box-shadow: 0 24px 48px rgba(0,0,0,0.52), inset 0 1px 0 rgba(255,255,255,0.16);
  display: flex;
  flex-direction: column;
  gap: 12px;
  --kp-travel: 3px;
}
[data-theme="light"] .kp-unit {
  background: linear-gradient(160deg, #ffffff, #e8ecf2);
  border-color: rgba(15,23,42,0.12);
  box-shadow: 0 18px 36px rgba(15,23,42,0.12);
}
.kp-screen {
  height: 30px;
  padding: 0 11px;
  border-radius: 9px;
  background: #06070a;
  border: 1px solid rgba(255,255,255,0.08);
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11px;
  color: var(--accent);
}
[data-theme="light"] .kp-screen { background: #111827; }
.kp-tag { font-size: 9px; opacity: 0.65; letter-spacing: 0.1em; }
.kp-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}
.kp-key {
  position: relative;
  height: 58px;
  border-radius: 13px;
  border: 1px solid rgba(255,255,255,0.14);
  background: linear-gradient(180deg, #2b2e38 0%, #191b22 100%);
  color: #f5f5f7;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 6px 12px rgba(0,0,0,0.48), inset 0 1px 0 rgba(255,255,255,0.22), inset 0 -2px 3px rgba(0,0,0,0.55);
  transition: transform 90ms cubic-bezier(0.22,1,0.36,1), box-shadow 90ms ease, border-color 140ms ease;
}
[data-theme="light"] .kp-key {
  background: linear-gradient(180deg, #ffffff 0%, #e5e7eb 100%);
  border-color: rgba(15,23,42,0.14);
  color: #111;
  box-shadow: 0 5px 10px rgba(15,23,42,0.14), inset 0 1px 0 #fff, inset 0 -2px 2px rgba(0,0,0,0.08);
}
.kp-key.down {
  transform: translateY(var(--kp-travel)) scale(0.96);
  border-color: var(--accent);
  box-shadow: 0 1px 2px rgba(0,0,0,0.4), inset 0 3px 8px rgba(0,0,0,0.65), 0 0 14px rgba(56,189,248,0.26);
}
[data-theme="light"] .kp-key.down {
  box-shadow: inset 0 2px 6px rgba(15,23,42,0.22), 0 0 12px rgba(0,122,255,0.22);
}
.k-led {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: rgba(255,255,255,0.16);
  transition: background 120ms ease, box-shadow 120ms ease;
}
[data-theme="light"] .k-led { background: rgba(15,23,42,0.18); }
.kp-key.down .k-led, .kp-key.lit .k-led {
  background: var(--accent);
  box-shadow: 0 0 8px var(--accent);
}
`,
    js: `
const unit = document.getElementById('kpUnit');
const keys = Array.from(document.querySelectorAll('.kp-key'));
const codeEl = document.getElementById('kpCode');
const idle = FORMA.createIdleController(unit, 2400);

function syncParams() {
  unit.style.setProperty('--kp-travel', (FORMA.params.depth || 3) + 'px');
}
syncParams();
FORMA.onUpdate(syncParams);

const hist = ['04', '08', '02'];
const timers = new Map();

function triggerKey(idx) {
  const k = keys[idx];
  if (!k) return;
  k.classList.add('down', 'lit');
  hist.shift();
  hist.push('0' + k.dataset.k);
  codeEl.textContent = hist.join(' · ');
  clearTimeout(timers.get(idx));
  timers.set(idx, setTimeout(() => {
    k.classList.remove('down');
    setTimeout(() => k.classList.remove('lit'), 260);
  }, 180));
}

keys.forEach((k, idx) => {
  k.addEventListener('pointerdown', () => {
    triggerKey(idx);
    idle.markInput();
  });
});

const pattern = [4, 1, 5, 7, 3, 8, 0, 2, 6];
let stepTimer = 0, stepIdx = 0;
FORMA.createLoop(({ dt }) => {
  if (idle.idle) {
    stepTimer += dt;
    if (stepTimer > 0.42) {
      stepTimer = 0;
      triggerKey(pattern[stepIdx % pattern.length]);
      stepIdx++;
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
    summaryZh: '带有弹性反冲位移与垂直滚动等宽数字轮的 +/- 步进胶囊控件。',
    summaryEn: 'Tactile +/- pill stepper with spring overshoot recoil and vertical rolling tabular digits.',
    tags: ['弹簧动画', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '主强调色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'stiffness', labelZh: '回弹刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 380, min: 180, max: 520, step: 20 },
    ],
    designNotes: {
      intentZh: '让最常见的数量加减控件具备棘轮物理反冲与翻页滚轮数字反馈。',
      intentEn: 'Elevates the humble quantity stepper with directional spring recoil and rolling numerals.',
      useCasesZh: ['电商购物车数量选择', '智能家居温度步进', '表单数值调节'],
      useCasesEn: ['Cart quantity selectors', 'Thermostat controls', 'Form numeric steppers'],
      engineeringZh: ['点击 +/- 注入横向冲量并同步更新个位/十位垂直滚动条。'],
      engineeringEn: ['Applies directional impulse to the pill shell while rolling tens/ones digit strips vertically.'],
    },
    html: `
<div class="st-wrap" id="stWrap">
  <div class="st-pill" id="stPill">
    <button class="st-btn" id="stDec" aria-label="Decrease">−</button>
    <div class="st-display mono">
      <div class="st-col"><div class="st-strip" id="stripTen"></div></div>
      <div class="st-col"><div class="st-strip" id="stripOne"></div></div>
    </div>
    <button class="st-btn" id="stInc" aria-label="Increase">+</button>
  </div>
  <span class="st-hint mono">SPRING RATCHET · 00–99</span>
</div>`,
    css: `
.st-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}
.st-pill {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 8px 10px;
  border-radius: 99px;
  background: var(--card-bg);
  border: 1px solid var(--line-strong);
  box-shadow: 0 16px 34px rgba(0,0,0,0.09), inset 0 1px 0 rgba(255,255,255,0.7);
  will-change: transform;
}
[data-theme="dark"] .st-pill {
  box-shadow: 0 18px 40px rgba(0,0,0,0.48), inset 0 1px 0 rgba(255,255,255,0.12);
}
.st-btn {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid var(--line);
  background: var(--card-surface);
  color: var(--ink);
  font-size: 22px;
  font-weight: 400;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 120ms ease, background 150ms ease, color 150ms ease;
}
.st-btn:hover { background: var(--accent); color: #fff; border-color: var(--accent); }
.st-btn:active { transform: scale(0.92); }
.st-display {
  display: flex;
  align-items: center;
  height: 42px;
  overflow: hidden;
  padding: 0 6px;
}
.st-col {
  width: 24px;
  height: 42px;
  overflow: hidden;
}
.st-strip {
  display: flex;
  flex-direction: column;
  will-change: transform;
}
.st-strip span {
  height: 42px;
  line-height: 42px;
  text-align: center;
  font-size: 32px;
  font-weight: 600;
  color: var(--ink);
}
.st-hint { font-size: 10px; letter-spacing: 0.1em; color: var(--ink-2); }
`,
    js: `
const wrap = document.getElementById('stWrap');
const pill = document.getElementById('stPill');
const stripTen = document.getElementById('stripTen');
const stripOne = document.getElementById('stripOne');
const decBtn = document.getElementById('stDec');
const incBtn = document.getElementById('stInc');
const idle = FORMA.createIdleController(wrap, 2300);

for (let i = 0; i < 10; i++) {
  const a = document.createElement('span'); a.textContent = String(i); stripTen.appendChild(a);
  const b = document.createElement('span'); b.textContent = String(i); stripOne.appendChild(b);
}

let count = 24;
const tenS = new FORMA.Spring(2, { stiffness: 380, damping: 26 });
const oneS = new FORMA.Spring(4, { stiffness: 380, damping: 24 });
const kickX = new FORMA.Spring(0, { stiffness: 420, damping: 22 });

function syncParams() {
  const k = Number(FORMA.params.stiffness) || 380;
  tenS.stiffness = oneS.stiffness = k;
}
syncParams();
FORMA.onUpdate(syncParams);

function step(delta) {
  count = FORMA.clamp(count + delta, 0, 99);
  tenS.set(Math.floor(count / 10));
  oneS.set(count % 10);
  kickX.impulse(delta * 150);
}

decBtn.addEventListener('click', () => { step(-1); idle.markInput(); });
incBtn.addEventListener('click', () => { step(1); idle.markInput(); });

let timer = 0.36, dir = 1;
FORMA.createLoop(({ dt }) => {
  if (idle.idle) {
    timer += dt;
    if (timer > 0.72) {
      timer = 0;
      if (count >= 30) dir = -1;
      if (count <= 18) dir = 1;
      step(dir);
    }
  }
  const t = tenS.step(dt);
  const o = oneS.step(dt);
  const kx = kickX.step(dt);
  stripTen.style.transform = 'translate3d(0,' + (-t * 42).toFixed(2) + 'px,0)';
  stripOne.style.transform = 'translate3d(0,' + (-o * 42).toFixed(2) + 'px,0)';
  pill.style.transform = 'translate3d(' + kx.toFixed(2) + 'px, 0, 0)';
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
    summaryZh: '3D 陀螺仪方位角罗盘光环，随指针平滑倾斜并实时反馈 360° 航向读数。',
    summaryEn: '3D gyroscopic azimuth degree ring tilting smoothly with pointer and compass readout.',
    tags: ['3D 动效', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '航向高亮色', labelEn: 'Heading Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'tilt', labelZh: '3D 倾斜幅度', labelEn: 'Tilt Range', type: 'range', defaultValue: 22, min: 8, max: 34, step: 1, unit: '°' },
    ],
    designNotes: {
      intentZh: '以航空级姿态仪表启发，在极简暗黑空间内呈现双轴陀螺仪倾角与方位角刻度。',
      intentEn: 'Avionics-inspired compass ring coupling 3D gimbal tilt with crisp azimuth heading ticks.',
      useCasesZh: ['无人机/导航遥测界面', '空间音频方向控制', 'AR 定位罗盘'],
      useCasesEn: ['Navigation/drone HUDs', 'Spatial audio panning', 'AR compass overlays'],
      engineeringZh: ['分离外环倾角 Spring 与内环航向旋转 Spring，互不干扰。'],
      engineeringEn: ['Decouples outer gimbal tilt Springs from the inner azimuth bearing Spring.'],
    },
    html: `
<div class="az-stage" id="azStage">
  <div class="az-gimbal" id="azGimbal">
    <svg class="az-ring" id="azRing" viewBox="0 0 240 240" width="232" height="232">
      <circle cx="120" cy="120" r="102" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>
      <circle cx="120" cy="120" r="82" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1" stroke-dasharray="3 5"/>
      <g id="azTicks"></g>
      <text x="120" y="34" text-anchor="middle" class="az-cardinal az-n mono">N</text>
      <text x="208" y="124" text-anchor="middle" class="az-cardinal mono">E</text>
      <text x="120" y="213" text-anchor="middle" class="az-cardinal mono">S</text>
      <text x="32" y="124" text-anchor="middle" class="az-cardinal mono">W</text>
    </svg>
    <div class="az-pointer"></div>
    <div class="az-core">
      <span class="az-deg mono" id="azDeg">042°</span>
      <span class="az-dir mono" id="azDir">NE · AZIMUTH</span>
    </div>
  </div>
</div>`,
    css: `
.az-stage {
  width: 340px;
  height: 280px;
  perspective: 820px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: crosshair;
}
.az-gimbal {
  position: relative;
  width: 232px;
  height: 232px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(56,189,248,0.12), rgba(14,16,22,0.92) 66%);
  border: 1px solid rgba(255,255,255,0.15);
  box-shadow: 0 24px 50px rgba(0,0,0,0.52), inset 0 1px 1px rgba(255,255,255,0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  transform-style: preserve-3d;
  will-change: transform;
}
[data-theme="light"] .az-gimbal {
  background: radial-gradient(circle, rgba(0,122,255,0.08), #ffffff 68%);
  border-color: rgba(15,23,42,0.14);
  box-shadow: 0 18px 40px rgba(15,23,42,0.12);
}
.az-ring {
  position: absolute;
  inset: 0;
  will-change: transform;
}
.az-cardinal { font-size: 11px; fill: var(--ink-2); font-weight: 600; }
.az-n { fill: var(--accent); }
.az-pointer {
  position: absolute;
  top: 7px;
  left: 50%;
  width: 2px;
  height: 14px;
  margin-left: -1px;
  background: var(--accent);
  box-shadow: 0 0 10px var(--accent);
}
.az-core {
  position: relative;
  z-index: 2;
  width: 110px;
  height: 110px;
  border-radius: 50%;
  background: var(--card-bg);
  border: 1px solid var(--line-strong);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  transform: translateZ(14px);
}
.az-deg { font-size: 26px; font-weight: 600; color: var(--ink); letter-spacing: -0.02em; }
.az-dir { font-size: 8.5px; letter-spacing: 0.1em; color: var(--accent); }
`,
    js: `
const azStage = document.getElementById('azStage');
const gimbal = document.getElementById('azGimbal');
const ring = document.getElementById('azRing');
const ticksG = document.getElementById('azTicks');
const degEl = document.getElementById('azDeg');
const dirEl = document.getElementById('azDir');
const idle = FORMA.createIdleController(azStage, 2200);

const NS = 'http://www.w3.org/2000/svg';
for (let i = 0; i < 36; i++) {
  if (i % 9 === 0) continue;
  const rad = (i * 10 * Math.PI) / 180;
  const r1 = i % 3 === 0 ? 89 : 94;
  const r2 = 100;
  const l = document.createElementNS(NS, 'line');
  l.setAttribute('x1', (120 + Math.cos(rad) * r1).toFixed(1));
  l.setAttribute('y1', (120 + Math.sin(rad) * r1).toFixed(1));
  l.setAttribute('x2', (120 + Math.cos(rad) * r2).toFixed(1));
  l.setAttribute('y2', (120 + Math.sin(rad) * r2).toFixed(1));
  l.setAttribute('stroke', 'currentColor');
  l.setAttribute('stroke-opacity', i % 3 === 0 ? '0.45' : '0.2');
  l.setAttribute('stroke-width', i % 3 === 0 ? '1.5' : '1');
  ticksG.appendChild(l);
}

const rx = new FORMA.Spring(0, { stiffness: 160, damping: 20 });
const ry = new FORMA.Spring(0, { stiffness: 160, damping: 20 });
const heading = new FORMA.Spring(42, { stiffness: 120, damping: 20 });
const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];

azStage.addEventListener('pointermove', (e) => {
  const rect = azStage.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const nx = FORMA.clamp((e.clientX - cx) / (rect.width * 0.5), -1, 1);
  const ny = FORMA.clamp((e.clientY - cy) / (rect.height * 0.5), -1, 1);
  const maxT = Number(FORMA.params.tilt) || 22;
  rx.set(-ny * maxT);
  ry.set(nx * maxT);
  const ang = (Math.atan2(e.clientY - cy, e.clientX - cx) * 180) / Math.PI + 90;
  heading.set(((ang % 360) + 360) % 360);
  idle.markInput();
});

FORMA.createLoop(({ dt, elapsed }) => {
  const maxT = Number(FORMA.params.tilt) || 22;
  if (idle.idle) {
    rx.set(Math.sin(elapsed * 0.9) * maxT * 0.55);
    ry.set(Math.cos(elapsed * 0.75) * maxT * 0.65);
    heading.set((elapsed * 32) % 360);
  }
  const x = rx.step(dt);
  const y = ry.step(dt);
  const h = heading.step(dt);
  gimbal.style.transform = 'rotateX(' + x.toFixed(2) + 'deg) rotateY(' + y.toFixed(2) + 'deg)';
  ring.style.transform = 'rotate(' + (-h).toFixed(2) + 'deg)';
  const norm = ((Math.round(h) % 360) + 360) % 360;
  degEl.textContent = String(norm).padStart(3, '0') + '°';
  dirEl.textContent = dirs[Math.round(norm / 45) % 8] + ' · AZIMUTH';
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
    summaryZh: '磁吸跟随指针并绘制弹性 SVG 对勾的液态勾选盒，带弹性填充回弹与微光波纹。',
    summaryEn: 'Checkbox drawing a spring SVG checkmark with liquid fill bounce and magnetic pull.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '勾选液态色', labelEn: 'Check Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'magnet', labelZh: '磁吸范围', labelEn: 'Magnetic Pull', type: 'range', defaultValue: 8, min: 0, max: 16, step: 1, unit: 'px' },
    ],
    designNotes: {
      intentZh: '把常规复选框转化为令人愉悦的微交互：液态中心扩散填充 + 一笔呵成的弹性对勾。',
      intentEn: 'Turns routine checkboxes into delightful tactile confirmations with liquid fill and drawn SVG strokes.',
      useCasesZh: ['任务清单完成勾选', '表单协议确认', '多选筛选标签'],
      useCasesEn: ['Todo completion items', 'Form consent boxes', 'Multi-select filters'],
      engineeringZh: ['每项勾选盒拥有独立填充缩放、描边进度与磁吸位移 Spring。'],
      engineeringEn: ['Each checkbox uses dedicated fill scale, stroke progress, and magnetic translation Springs.'],
    },
    html: `
<div class="cb-card" id="cbCard">
  <label class="cb-row" data-idx="0">
    <span class="cb-box"><i class="cb-fill"></i><svg viewBox="0 0 24 24"><path class="cb-path" d="M5.5 12.5L10 17L18.5 7.5"/></svg></span>
    <span class="cb-text">Enable 60fps Spring Physics</span>
  </label>
  <label class="cb-row" data-idx="1">
    <span class="cb-box"><i class="cb-fill"></i><svg viewBox="0 0 24 24"><path class="cb-path" d="M5.5 12.5L10 17L18.5 7.5"/></svg></span>
    <span class="cb-text">Hardware Specular Hairlines</span>
  </label>
  <label class="cb-row" data-idx="2">
    <span class="cb-box"><i class="cb-fill"></i><svg viewBox="0 0 24 24"><path class="cb-path" d="M5.5 12.5L10 17L18.5 7.5"/></svg></span>
    <span class="cb-text">Magnetic Pointer Detents</span>
  </label>
</div>`,
    css: `
.cb-card {
  width: 348px;
  padding: 16px;
  border-radius: 20px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 18px 40px rgba(0,0,0,0.08);
  display: flex;
  flex-direction: column;
  gap: 10px;
}
[data-theme="dark"] .cb-card { box-shadow: 0 20px 44px rgba(0,0,0,0.45); }
.cb-row {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 11px 13px;
  border-radius: 13px;
  background: var(--card-surface);
  border: 1px solid var(--line);
  cursor: pointer;
  transition: border-color 180ms ease;
}
.cb-row.checked { border-color: var(--accent); }
.cb-box {
  position: relative;
  width: 28px;
  height: 28px;
  border-radius: 9px;
  border: 1.5px solid var(--line-strong);
  background: var(--card-bg);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
  will-change: transform;
}
.cb-fill {
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  background: var(--accent);
  transform: scale(0);
  will-change: transform;
}
.cb-box svg {
  position: relative;
  z-index: 2;
  width: 18px;
  height: 18px;
}
.cb-path {
  fill: none;
  stroke: #ffffff;
  stroke-width: 2.6;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 24;
  stroke-dashoffset: 24;
}
.cb-text {
  font-size: 13px;
  font-weight: 500;
  color: var(--ink);
  transition: opacity 180ms ease;
}
.cb-row.checked .cb-text { opacity: 0.72; }
`,
    js: `
const card = document.getElementById('cbCard');
const rows = Array.from(card.querySelectorAll('.cb-row'));
const idle = FORMA.createIdleController(card, 2300);

const states = rows.map((row, i) => ({
  row,
  box: row.querySelector('.cb-box'),
  fill: row.querySelector('.cb-fill'),
  path: row.querySelector('.cb-path'),
  checked: i === 0,
  fillS: new FORMA.Spring(i === 0 ? 1 : 0, { stiffness: 320, damping: 18 }),
  drawS: new FORMA.Spring(i === 0 ? 1 : 0, { stiffness: 260, damping: 22 }),
  mx: new FORMA.Spring(0, { stiffness: 260, damping: 20 }),
  my: new FORMA.Spring(0, { stiffness: 260, damping: 20 }),
  sc: new FORMA.Spring(1, { stiffness: 360, damping: 18 }),
}));

function setChecked(s, val) {
  s.checked = val;
  s.row.classList.toggle('checked', val);
  s.fillS.set(val ? 1.15 : 0);
  s.drawS.set(val ? 1 : 0);
  s.sc.impulse(val ? -3.2 : 2.2);
}
states.forEach((s) => s.row.classList.toggle('checked', s.checked));

states.forEach((s) => {
  s.row.addEventListener('click', () => {
    setChecked(s, !s.checked);
    idle.markInput();
  });
  s.row.addEventListener('pointermove', (e) => {
    const r = s.box.getBoundingClientRect();
    const pull = Number(FORMA.params.magnet) ?? 8;
    const dx = FORMA.clamp((e.clientX - (r.left + r.width / 2)) / 60, -1, 1) * pull;
    const dy = FORMA.clamp((e.clientY - (r.top + r.height / 2)) / 40, -1, 1) * (pull * 0.6);
    s.mx.set(dx);
    s.my.set(dy);
    idle.markInput();
  });
  s.row.addEventListener('pointerleave', () => {
    s.mx.set(0);
    s.my.set(0);
  });
});

let timer = 0.44, cursor = 1;
FORMA.createLoop(({ dt }) => {
  if (idle.idle) {
    timer += dt;
    if (timer > 0.85) {
      timer = 0;
      const target = states[cursor % states.length];
      setChecked(target, !target.checked);
      cursor++;
    }
  }
  states.forEach((s) => {
    const f = Math.max(0, s.fillS.step(dt));
    const d = FORMA.clamp(s.drawS.step(dt), 0, 1);
    const x = s.mx.step(dt);
    const y = s.my.step(dt);
    const sc = s.sc.step(dt);
    s.fill.style.transform = 'scale(' + f.toFixed(3) + ')';
    s.path.style.strokeDashoffset = (24 * (1 - d)).toFixed(2);
    s.box.style.transform = 'translate3d(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px,0) scale(' + sc.toFixed(3) + ')';
  });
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
    summaryZh: '半按锁定绿色对焦框与对焦环，全按触发清脆快门闪光并递增 RAW 帧计数。',
    summaryEn: 'Half-press green focus lock ring plus full-press tactile shutter flash and frame counter.',
    tags: ['暗黑质感', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '对焦锁定色', labelEn: 'Focus Lock Color', type: 'color', defaultValue: '#30d158' },
      { key: 'flash', labelZh: '快门闪光强度', labelEn: 'Flash Intensity', type: 'range', defaultValue: 0.85, min: 0.2, max: 1.0, step: 0.05 },
    ],
    designNotes: {
      intentZh: '复刻单反与专业影像 App 的双段物理快门层次：预对焦确认 + 释放曝光反馈。',
      intentEn: 'Reproduces DSLR two-stage shutter ergonomics: tactile AF lock followed by crisp exposure capture.',
      useCasesZh: ['专业影像拍摄 App', 'AI 拍照/扫描入口', '设备录制按钮'],
      useCasesEn: ['Pro camera apps', 'Visual scan triggers', 'Capture controls'],
      engineeringZh: ['将悬停/按住映射为半按对焦锁定态，完整点击触发闪光层与机械缩进。'],
      engineeringEn: ['Maps hover/hold to AF-S half-press lock and click release to full shutter actuation & flash.'],
    },
    html: `
<div class="cam-deck" id="camDeck">
  <div class="cam-vf" id="camVf">
    <div class="vf-flash" id="vfFlash"></div>
    <div class="vf-top mono">
      <span>ISO 400</span>
      <span>1/250s</span>
      <span>f/1.8</span>
      <span class="vf-raw" id="vfRaw">RAW 0042</span>
    </div>
    <div class="af-box" id="afBox">
      <i></i><i></i><i></i><i></i>
      <span class="af-lbl mono" id="afLbl">AF-C</span>
    </div>
  </div>
  <div class="shutter-row">
    <span class="sh-hint mono" id="shHint">HOVER HALF · CLICK FIRE</span>
    <button class="shutter-btn" id="shutterBtn" aria-label="Shutter">
      <span class="sh-ring" id="shRing"></span>
      <span class="sh-core" id="shCore"></span>
    </button>
  </div>
</div>`,
    css: `
.cam-deck {
  width: 392px;
  padding: 16px;
  border-radius: 22px;
  background: #101218;
  border: 1px solid rgba(255,255,255,0.14);
  box-shadow: 0 24px 52px rgba(0,0,0,0.55);
  display: flex;
  flex-direction: column;
  gap: 14px;
}
[data-theme="light"] .cam-deck {
  background: #181a22;
  box-shadow: 0 18px 40px rgba(15,23,42,0.22);
}
.cam-vf {
  position: relative;
  height: 144px;
  border-radius: 14px;
  background: radial-gradient(circle at 52% 45%, #232b3a, #090b10 72%);
  border: 1px solid rgba(255,255,255,0.1);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}
.vf-flash {
  position: absolute;
  inset: 0;
  background: #ffffff;
  opacity: 0;
  pointer-events: none;
  z-index: 5;
}
.vf-top {
  position: absolute;
  top: 10px;
  left: 12px;
  right: 12px;
  display: flex;
  justify-content: space-between;
  font-size: 9.5px;
  color: rgba(255,255,255,0.72);
}
.vf-raw { color: var(--accent); font-weight: 600; }
.af-box {
  position: relative;
  width: 66px;
  height: 66px;
  display: flex;
  align-items: center;
  justify-content: center;
  will-change: transform;
}
.af-box i {
  position: absolute;
  width: 14px;
  height: 14px;
  border: 2px solid rgba(255,255,255,0.45);
  transition: border-color 150ms ease;
}
.af-box i:nth-child(1) { top: 0; left: 0; border-right: none; border-bottom: none; }
.af-box i:nth-child(2) { top: 0; right: 0; border-left: none; border-bottom: none; }
.af-box i:nth-child(3) { bottom: 0; left: 0; border-right: none; border-top: none; }
.af-box i:nth-child(4) { bottom: 0; right: 0; border-left: none; border-top: none; }
.af-box.locked i { border-color: var(--accent); filter: drop-shadow(0 0 6px var(--accent)); }
.af-lbl { font-size: 9px; color: rgba(255,255,255,0.65); letter-spacing: 0.08em; }
.af-box.locked .af-lbl { color: var(--accent); font-weight: 700; }

.shutter-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 6px;
}
.sh-hint { font-size: 9.5px; letter-spacing: 0.08em; color: rgba(255,255,255,0.52); }
.shutter-btn {
  position: relative;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  border: none;
  background: transparent;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}
.sh-ring {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 3px solid rgba(255,255,255,0.75);
  transition: border-color 160ms ease, box-shadow 160ms ease;
}
.shutter-btn.half .sh-ring {
  border-color: var(--accent);
  box-shadow: 0 0 18px rgba(48,209,88,0.45);
}
.sh-core {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: linear-gradient(180deg, #ffffff, #d1d5db);
  box-shadow: 0 4px 12px rgba(0,0,0,0.45);
  will-change: transform;
}
`,
    js: `
const deck = document.getElementById('camDeck');
const btn = document.getElementById('shutterBtn');
const core = document.getElementById('shCore');
const afBox = document.getElementById('afBox');
const afLbl = document.getElementById('afLbl');
const vfFlash = document.getElementById('vfFlash');
const vfRaw = document.getElementById('vfRaw');
const shHint = document.getElementById('shHint');
const idle = FORMA.createIdleController(deck, 2400);

let frames = 42;
let flashVal = 0;
const coreScale = new FORMA.Spring(1, { stiffness: 420, damping: 24 });
const afScale = new FORMA.Spring(1.12, { stiffness: 300, damping: 20 });

function setHalf(on) {
  btn.classList.toggle('half', on);
  afBox.classList.toggle('locked', on);
  afLbl.textContent = on ? 'AF-S LOCK' : 'AF-C';
  shHint.textContent = on ? 'FOCUS LOCKED · READY' : 'HOVER HALF · CLICK FIRE';
  coreScale.set(on ? 0.92 : 1);
  afScale.set(on ? 0.88 : 1.12);
}

function fire() {
  setHalf(true);
  coreScale.snap(0.76);
  coreScale.set(0.92);
  flashVal = Number(FORMA.params.flash) || 0.85;
  frames++;
  vfRaw.textContent = 'RAW ' + String(frames).padStart(4, '0');
}

btn.addEventListener('pointerenter', () => { setHalf(true); idle.markInput(); });
btn.addEventListener('pointerleave', () => { setHalf(false); });
btn.addEventListener('click', () => { fire(); idle.markInput(); });
deck.addEventListener('click', (e) => {
  if (e.target !== btn && !btn.contains(e.target)) { fire(); idle.markInput(); }
});

let phase = 0;
FORMA.createLoop(({ dt }) => {
  if (idle.idle) {
    phase += dt;
    if (phase > 0.6 && phase < 1.25 && !btn.classList.contains('half')) {
      setHalf(true);
    } else if (phase >= 1.25 && phase < 1.35) {
      fire();
      phase = 1.36;
    } else if (phase > 2.0) {
      setHalf(false);
      phase = 0;
    }
  } else {
    phase = 0;
  }

  flashVal = Math.max(0, flashVal - dt * 3.8);
  vfFlash.style.opacity = flashVal.toFixed(3);
  core.style.transform = 'scale(' + coreScale.step(dt).toFixed(3) + ')';
  afBox.style.transform = 'scale(' + afScale.step(dt).toFixed(3) + ')';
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
    summaryZh: '12 段机械棘轮刻度轮盘，每次跨越档位自动磁吸卡点并点亮高光刻度脉冲。',
    summaryEn: 'Stepped notched wheel clicking across 12 detents with luminous tick flash.',
    tags: ['暗黑质感', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '卡点闪光色', labelEn: 'Detent Flash', type: 'color', defaultValue: '#f59e0b' },
      { key: 'stiffness', labelZh: '棘轮咬合度', labelEn: 'Detent Snappiness', type: 'range', defaultValue: 340, min: 180, max: 520, step: 20 },
    ],
    designNotes: {
      intentZh: '以 12 档离散棘轮咬合与瞬态刻度闪光传达明确的档位切换确认。',
      intentEn: 'Delivers unambiguous discrete step confirmation through 12 notched detents and tick flashes.',
      useCasesZh: ['相机模式拨盘', '定时/档位选择器', '硬件预设轮盘'],
      useCasesEn: ['Camera mode dials', 'Preset/timer wheels', 'Hardware selectors'],
      engineeringZh: ['将连续拖拽角度量化到 30° 档位并触发微秒级刻度辉光脉冲。'],
      engineeringEn: ['Quantizes continuous drag angles to 30-degree steps and triggers luminous tick flashes.'],
    },
    html: `
<div class="dw-wrap" id="dwWrap">
  <div class="dw-ring" id="dwRing">
    <svg class="dw-svg" viewBox="0 0 220 220" width="220" height="220" id="dwSvg"></svg>
    <div class="dw-wheel" id="dwWheel">
      <div class="dw-marker"></div>
      <div class="dw-hub">
        <strong class="mono" id="dwStep">01</strong>
        <span class="mono">/ 12</span>
      </div>
    </div>
  </div>
</div>`,
    css: `
.dw-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: grab;
  touch-action: none;
}
.dw-wrap:active { cursor: grabbing; }
.dw-ring {
  position: relative;
  width: 220px;
  height: 220px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.dw-svg { position: absolute; inset: 0; }
.dw-wheel {
  position: relative;
  width: 140px;
  height: 140px;
  border-radius: 50%;
  background: radial-gradient(circle at 32% 28%, #2e323d, #12141a 72%);
  border: 2px dashed rgba(255,255,255,0.22);
  box-shadow: 0 20px 40px rgba(0,0,0,0.55), inset 0 1px 1px rgba(255,255,255,0.22);
  display: flex;
  align-items: center;
  justify-content: center;
  will-change: transform;
}
[data-theme="light"] .dw-wheel {
  background: radial-gradient(circle at 32% 28%, #ffffff, #dce1e8 76%);
  border-color: rgba(15,23,42,0.22);
  box-shadow: 0 14px 30px rgba(15,23,42,0.14);
}
.dw-marker {
  position: absolute;
  top: 10px;
  left: 50%;
  width: 6px;
  height: 16px;
  margin-left: -3px;
  border-radius: 99px;
  background: var(--accent);
  box-shadow: 0 0 12px var(--accent);
}
.dw-hub {
  width: 78px;
  height: 78px;
  border-radius: 50%;
  background: var(--card-bg);
  border: 1px solid var(--line-strong);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}
.dw-hub strong { font-size: 24px; color: var(--ink); line-height: 1; }
.dw-hub span { font-size: 9.5px; color: var(--ink-2); margin-top: 2px; }
`,
    js: `
const wrap = document.getElementById('dwWrap');
const svg = document.getElementById('dwSvg');
const wheel = document.getElementById('dwWheel');
const hub = wheel.querySelector('.dw-hub');
const stepEl = document.getElementById('dwStep');
const idle = FORMA.createIdleController(wrap, 2200);

const NS = 'http://www.w3.org/2000/svg';
const dots = [];
for (let i = 0; i < 12; i++) {
  const rad = ((i * 30 - 90) * Math.PI) / 180;
  const c = document.createElementNS(NS, 'circle');
  c.setAttribute('cx', (110 + Math.cos(rad) * 95).toFixed(1));
  c.setAttribute('cy', (110 + Math.sin(rad) * 95).toFixed(1));
  c.setAttribute('r', '4');
  c.setAttribute('fill', 'rgba(255,255,255,0.2)');
  svg.appendChild(c);
  dots.push({ el: c, glow: 0 });
}

let currentDetent = 0;
const rot = new FORMA.Spring(0, { stiffness: 340, damping: 24 });
function syncParams() { rot.stiffness = Number(FORMA.params.stiffness) || 340; }
syncParams();
FORMA.onUpdate(syncParams);

function setDetent(idx) {
  currentDetent = idx;
  rot.set(idx * 30);
  const norm = ((idx % 12) + 12) % 12;
  dots[norm].glow = 1;
  stepEl.textContent = String(norm + 1).padStart(2, '0');
}
setDetent(0);

let dragging = false, startX = 0, startIdx = 0;
wrap.addEventListener('pointerdown', (e) => {
  dragging = true;
  startX = e.clientX;
  startIdx = currentDetent;
  wrap.setPointerCapture(e.pointerId);
  idle.markInput();
});
wrap.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const next = startIdx + Math.round((e.clientX - startX) / 26);
  if (next !== currentDetent) setDetent(next);
  idle.markInput();
});
wrap.addEventListener('pointerup', () => { dragging = false; });
wrap.addEventListener('click', () => {
  if (!dragging) { setDetent(currentDetent + 1); idle.markInput(); }
});

let timer = 0.25;
FORMA.createLoop(({ dt }) => {
  if (idle.idle) {
    timer += dt;
    if (timer > 0.62) {
      timer = 0;
      setDetent(currentDetent + 1);
    }
  }
  const ang = rot.step(dt);
  wheel.style.transform = 'rotate(' + ang.toFixed(2) + 'deg)';
  hub.style.transform = 'rotate(' + (-ang).toFixed(2) + 'deg)';
  const accent = FORMA.params.accent || '#f59e0b';
  const norm = ((currentDetent % 12) + 12) % 12;
  const dimCol = FORMA.theme === 'light' ? 'rgba(15,23,42,0.18)' : 'rgba(255,255,255,0.2)';
  dots.forEach((d, i) => {
    d.glow = Math.max(0, d.glow - dt * 2.4);
    const active = i === norm;
    d.el.setAttribute('r', (active ? 5.2 + d.glow * 2.2 : 3.6).toFixed(1));
    d.el.setAttribute('fill', active || d.glow > 0.1 ? accent : dimCol);
  });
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
    summaryZh: '分段胶囊切换条，带磁吸指针牵引效果与弹性拉伸滑动高亮底板。',
    summaryEn: 'Segmented pill bar with magnetic pointer attraction and spring sliding indicator.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '指示胶囊色', labelEn: 'Pill Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'stiffness', labelZh: '滑动弹性', labelEn: 'Slide Stiffness', type: 'range', defaultValue: 320, min: 160, max: 480, step: 20 },
    ],
    designNotes: {
      intentZh: '以弹簧滑块与轻微磁吸偏置赋予经典分段控制器流畅液态感。',
      intentEn: 'Adds fluid spring travel and subtle magnetic cursor pull to segmented navigation bars.',
      useCasesZh: ['顶部导航分段切换', '视图模式过滤器', '工作区标签栏'],
      useCasesEn: ['Top nav switchers', 'View mode filters', 'Workspace tab bars'],
      engineeringZh: ['利用滑块速度动态计算 scaleX 弹性拉伸，模拟液态惯性形变。'],
      engineeringEn: ['Couples indicator horizontal velocity to subtle scaleX stretch for liquid inertia.'],
    },
    html: `
<div class="mp-wrap" id="mpWrap">
  <div class="mp-bar" id="mpBar">
    <div class="mp-thumb" id="mpThumb"></div>
    <button class="mp-tab active" data-i="0">Design</button>
    <button class="mp-tab" data-i="1">Motion</button>
    <button class="mp-tab" data-i="2">Optics</button>
    <button class="mp-tab" data-i="3">Ship</button>
  </div>
  <div class="mp-status mono" id="mpStatus">ACTIVE · DESIGN SYSTEM</div>
</div>`,
    css: `
.mp-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}
.mp-bar {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, 92px);
  padding: 5px;
  border-radius: 99px;
  background: var(--card-surface);
  border: 1px solid var(--line-strong);
  box-shadow: 0 14px 32px rgba(0,0,0,0.08), inset 0 1px 2px rgba(0,0,0,0.04);
}
[data-theme="dark"] .mp-bar { box-shadow: 0 18px 40px rgba(0,0,0,0.45); }
.mp-thumb {
  position: absolute;
  top: 5px;
  left: 5px;
  width: 92px;
  height: 40px;
  border-radius: 99px;
  background: var(--accent);
  box-shadow: 0 6px 16px rgba(0,122,255,0.34), inset 0 1px 0 rgba(255,255,255,0.32);
  pointer-events: none;
  will-change: transform;
}
.mp-tab {
  position: relative;
  z-index: 2;
  height: 40px;
  border: none;
  background: transparent;
  color: var(--ink-2);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: color 180ms ease;
}
.mp-tab.active { color: #ffffff; }
.mp-status { font-size: 10px; letter-spacing: 0.1em; color: var(--ink-2); }
`,
    js: `
const wrap = document.getElementById('mpWrap');
const bar = document.getElementById('mpBar');
const thumb = document.getElementById('mpThumb');
const tabs = Array.from(bar.querySelectorAll('.mp-tab'));
const statusEl = document.getElementById('mpStatus');
const idle = FORMA.createIdleController(wrap, 2300);

const labels = ['DESIGN SYSTEM', '60FPS MOTION', 'LIQUID OPTICS', 'PRODUCTION SHIP'];
let active = 0;
const xS = new FORMA.Spring(0, { stiffness: 320, damping: 24 });
const magX = new FORMA.Spring(0, { stiffness: 260, damping: 22 });

function syncParams() { xS.stiffness = Number(FORMA.params.stiffness) || 320; }
syncParams();
FORMA.onUpdate(syncParams);

function select(idx) {
  active = idx;
  xS.set(idx * 92);
  tabs.forEach((t, i) => t.classList.toggle('active', i === idx));
  statusEl.textContent = 'ACTIVE · ' + labels[idx];
}

tabs.forEach((t, i) => {
  t.addEventListener('click', () => { select(i); idle.markInput(); });
});
bar.addEventListener('pointermove', (e) => {
  const rect = bar.getBoundingClientRect();
  const rel = (e.clientX - rect.left) / rect.width - (active + 0.5) / 4;
  magX.set(FORMA.clamp(rel * 24, -7, 7));
  idle.markInput();
});
bar.addEventListener('pointerleave', () => magX.set(0));

let timer = 0.72;
FORMA.createLoop(({ dt }) => {
  if (idle.idle) {
    timer += dt;
    if (timer > 1.15) {
      timer = 0;
      select((active + 1) % tabs.length);
    }
  }
  const x = xS.step(dt);
  const mx = magX.step(dt);
  const stretch = 1 + Math.min(Math.abs(xS.velocity) / 1400, 0.16);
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
    summaryZh: '精密微滑块，当拖出 0% 或 100% 边界时触发 iOS 对数橡皮筋拉伸与弹性回弹。',
    summaryEn: 'Precision slider with logarithmic rubber-band stretch beyond 0% and 100%.',
    tags: ['弹簧动画', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '进度填充色', labelEn: 'Fill Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'elasticity', labelZh: '橡皮筋弹性', labelEn: 'Rubber Constant', type: 'range', defaultValue: 0.55, min: 0.25, max: 0.9, step: 0.05 },
    ],
    designNotes: {
      intentZh: '用物理橡皮筋过拖反馈替代生硬的边界截断，让用户自然感知数值极限。',
      intentEn: 'Replaces hard boundary stops with organic iOS logarithmic rubber-band over-stretch.',
      useCasesZh: ['亮度与曝光滑块', '音频增益微调', '移动端触控滑条'],
      useCasesEn: ['Brightness/exposure sliders', 'Audio gain controls', 'Touch scrubbers'],
      engineeringZh: ['调用 FORMA.rubberBand 计算超界拉伸量并驱动外框 scaleX 与位移。'],
      engineeringEn: ['Uses FORMA.rubberBand for over-drag resistance, stretching and shifting the track organically.'],
    },
    html: `
<div class="rb-wrap" id="rbWrap">
  <div class="rb-head mono">
    <span>EXPOSURE</span>
    <strong id="rbVal">62%</strong>
  </div>
  <div class="rb-track" id="rbTrack">
    <div class="rb-fill" id="rbFill"></div>
    <div class="rb-thumb" id="rbThumb"></div>
  </div>
  <span class="rb-note mono" id="rbNote">DRAG PAST 0% OR 100%</span>
</div>`,
    css: `
.rb-wrap {
  width: 360px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.rb-head { display: flex; justify-content: space-between; font-size: 11px; color: var(--ink-2); letter-spacing: 0.08em; }
.rb-head strong { color: var(--ink); font-size: 15px; }
.rb-track {
  position: relative;
  height: 44px;
  border-radius: 14px;
  background: var(--card-bg);
  border: 1px solid var(--line-strong);
  box-shadow: 0 12px 28px rgba(0,0,0,0.07);
  overflow: hidden;
  cursor: ew-resize;
  touch-action: none;
  will-change: transform;
}
[data-theme="dark"] .rb-track { box-shadow: 0 16px 36px rgba(0,0,0,0.45); }
.rb-fill {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 62%;
  background: linear-gradient(90deg, var(--accent), rgba(56,189,248,0.75));
  opacity: 0.25;
}
.rb-thumb {
  position: absolute;
  top: 6px;
  bottom: 6px;
  left: 0;
  width: 6px;
  border-radius: 99px;
  background: var(--accent);
  box-shadow: 0 0 12px var(--accent);
  will-change: transform;
}
.rb-note { font-size: 9.5px; letter-spacing: 0.09em; color: var(--ink-2); text-align: center; }
`,
    js: `
const wrap = document.getElementById('rbWrap');
const track = document.getElementById('rbTrack');
const fill = document.getElementById('rbFill');
const thumb = document.getElementById('rbThumb');
const valEl = document.getElementById('rbVal');
const noteEl = document.getElementById('rbNote');
const idle = FORMA.createIdleController(wrap, 2300);

const valS = new FORMA.Spring(0.62, { stiffness: 300, damping: 24 });
const overS = new FORMA.Spring(0, { stiffness: 260, damping: 18 });
let dragging = false;

function handlePointer(clientX) {
  const rect = track.getBoundingClientRect();
  const raw = (clientX - rect.left) / rect.width;
  const clamped = FORMA.clamp(raw, 0, 1);
  valS.set(clamped);
  const k = Number(FORMA.params.elasticity) || 0.55;
  if (raw < 0) overS.set(FORMA.rubberBand(raw * 140, 120, k));
  else if (raw > 1) overS.set(FORMA.rubberBand((raw - 1) * 140, 120, k));
  else overS.set(0);
}

track.addEventListener('pointerdown', (e) => {
  dragging = true;
  track.setPointerCapture(e.pointerId);
  handlePointer(e.clientX);
  idle.markInput();
});
track.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  handlePointer(e.clientX);
  idle.markInput();
});
track.addEventListener('pointerup', () => {
  dragging = false;
  overS.set(0);
});

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle) {
    const wave = Math.sin(elapsed * 1.45) * 0.65 + 0.5;
    valS.set(FORMA.clamp(wave, 0, 1));
    const k = Number(FORMA.params.elasticity) || 0.55;
    if (wave > 1) overS.set(FORMA.rubberBand((wave - 1) * 130, 110, k));
    else if (wave < 0) overS.set(FORMA.rubberBand(wave * 130, 110, k));
    else overS.set(0);
  }
  const v = FORMA.clamp(valS.step(dt), 0, 1);
  const ov = overS.step(dt);
  const pct = (v * 100).toFixed(1);
  fill.style.width = pct + '%';
  thumb.style.transform = 'translate3d(' + (v * 348 + 3).toFixed(1) + 'px, 0, 0)';
  valEl.textContent = Math.round(v * 100) + '%';

  const stretch = 1 + Math.abs(ov) / 260;
  const squash = 1 / Math.sqrt(stretch);
  track.style.transform = 'translate3d(' + (ov * 0.45).toFixed(2) + 'px,0,0) scaleX(' + stretch.toFixed(3) + ') scaleY(' + squash.toFixed(3) + ')';
  noteEl.textContent = Math.abs(ov) > 3 ? (ov > 0 ? 'OVER-STRETCH +MAX' : 'OVER-STRETCH -MIN') : 'DRAG PAST 0% OR 100%';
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
    summaryZh: '5 根发光弹性光学琴弦，光标划过即真实拨动并产生阻尼简谐振动与频闪辉光。',
    summaryEn: '5 luminous elastic strings plucked by cursor crossing with realistic damped harmonic vibration.',
    tags: ['光学材质', '暗黑质感', '弹簧动画'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '光学弦色', labelEn: 'String Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'tension', labelZh: '琴弦张力', labelEn: 'Tension', type: 'range', defaultValue: 520, min: 260, max: 820, step: 20 },
      { key: 'damping', labelZh: '余振衰减', labelEn: 'Decay Damping', type: 'range', defaultValue: 7.5, min: 3, max: 16, step: 0.5 },
    ],
    designNotes: {
      intentZh: '以极简暗夜光学琴弦展现欠阻尼简谐弹簧物理，光标横穿即刻触发灵动共鸣。',
      intentEn: 'Showcases under-damped harmonic spring vibration through 5 luminous strings responsive to cursor sweeps.',
      useCasesZh: ['音频合成器可视化', '创意品牌互动背景', '物理引擎演示'],
      useCasesEn: ['Audio synth visualizers', 'Creative hero interactions', 'Physics showcases'],
      engineeringZh: ['记录上一帧指针 Y 坐标以精确检测穿弦瞬间，为对应琴弦注入垂直速度冲量。'],
      engineeringEn: ['Tracks prior pointer Y to detect exact string crossings and inject harmonic vertical impulses.'],
    },
    html: `
<div class="ps-frame" id="psFrame">
  <div class="ps-head mono">
    <span>HARMONIC OPTICS</span>
    <span class="ps-note" id="psNote">C4 · E4 · G4 · B4 · D5</span>
  </div>
  <svg class="ps-svg" id="psSvg" viewBox="0 0 440 210" width="440" height="210">
    <defs>
      <filter id="strGlow" x="-20%" y="-80%" width="140%" height="260%">
        <feGaussianBlur stdDeviation="3.2" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>
    <g id="psGroup" filter="url(#strGlow)"></g>
  </svg>
</div>`,
    css: `
.ps-frame {
  width: 468px;
  padding: 16px 14px 10px;
  border-radius: 20px;
  background: radial-gradient(circle at 50% 55%, rgba(56,189,248,0.1), #08090d 72%);
  border: 1px solid rgba(255,255,255,0.14);
  box-shadow: 0 24px 52px rgba(0,0,0,0.52);
  cursor: ns-resize;
}
[data-theme="light"] .ps-frame {
  background: radial-gradient(circle at 50% 55%, rgba(0,122,255,0.08), #ffffff 74%);
  border-color: rgba(15,23,42,0.12);
  box-shadow: 0 18px 38px rgba(15,23,42,0.12);
}
.ps-head {
  display: flex;
  justify-content: space-between;
  padding: 0 8px 6px;
  font-size: 9.5px;
  letter-spacing: 0.1em;
  color: var(--ink-2);
}
.ps-note { color: var(--accent); font-weight: 600; }
.ps-svg { width: 100%; height: 210px; display: block; overflow: visible; }
`,
    js: `
const frame = document.getElementById('psFrame');
const svg = document.getElementById('psSvg');
const group = document.getElementById('psGroup');
const noteEl = document.getElementById('psNote');
const idle = FORMA.createIdleController(frame, 2300);

const NS = 'http://www.w3.org/2000/svg';
const notes = ['C4', 'E4', 'G4', 'B4', 'D5'];
const strings = notes.map((n, i) => {
  const y = 30 + i * 38;
  const p = document.createElementNS(NS, 'path');
  p.setAttribute('fill', 'none');
  p.setAttribute('stroke-linecap', 'round');
  group.appendChild(p);
  const c1 = document.createElementNS(NS, 'circle');
  c1.setAttribute('cx', '16'); c1.setAttribute('cy', String(y)); c1.setAttribute('r', '3');
  c1.setAttribute('fill', 'rgba(255,255,255,0.4)');
  const c2 = document.createElementNS(NS, 'circle');
  c2.setAttribute('cx', '424'); c2.setAttribute('cy', String(y)); c2.setAttribute('r', '3');
  c2.setAttribute('fill', 'rgba(255,255,255,0.4)');
  group.appendChild(c1); group.appendChild(c2);
  return {
    note: n,
    baseY: y,
    el: p,
    cx: 220,
    amp: new FORMA.Spring(0, { stiffness: 520 + i * 45, damping: 7.5 }),
    energy: 0,
  };
});

function syncParams() {
  const t = Number(FORMA.params.tension) || 520;
  const d = Number(FORMA.params.damping) || 7.5;
  strings.forEach((s, i) => {
    s.amp.stiffness = t + i * 45;
    s.amp.damping = d;
  });
}
syncParams();
FORMA.onUpdate(syncParams);

function pluck(s, x, dir, force) {
  s.cx = FORMA.clamp(x, 60, 380);
  s.amp.impulse(dir * force);
  s.energy = 1;
  noteEl.textContent = 'RESONANCE · ' + s.note;
}

let lastY = null;
svg.addEventListener('pointermove', (e) => {
  const r = svg.getBoundingClientRect();
  const x = ((e.clientX - r.left) / r.width) * 440;
  const y = ((e.clientY - r.top) / r.height) * 210;
  if (lastY !== null) {
    strings.forEach((s) => {
      if ((lastY < s.baseY && y >= s.baseY) || (lastY > s.baseY && y <= s.baseY)) {
        pluck(s, x, y > lastY ? 1 : -1, 560);
      }
    });
  }
  lastY = y;
  idle.markInput();
});
svg.addEventListener('pointerleave', () => { lastY = null; });
svg.addEventListener('click', (e) => {
  const r = svg.getBoundingClientRect();
  const x = ((e.clientX - r.left) / r.width) * 440;
  strings.forEach((s, i) => setTimeout(() => pluck(s, x, i % 2 ? 1 : -1, 480), i * 55));
  idle.markInput();
});

let strumTimer = 0, strumIdx = 0;
FORMA.createLoop(({ dt }) => {
  if (idle.idle) {
    strumTimer += dt;
    if (strumTimer > 0.34) {
      strumTimer = 0;
      const idx = strumIdx % strings.length;
      pluck(strings[idx], 150 + idx * 36, idx % 2 === 0 ? 1 : -1, 460);
      strumIdx++;
    }
  }
  const accent = FORMA.params.accent || '#38bdf8';
  strings.forEach((s) => {
    const dy = s.amp.step(dt);
    s.energy = Math.max(0, s.energy - dt * 1.4);
    const d = 'M16 ' + s.baseY + ' Q ' + s.cx.toFixed(1) + ' ' + (s.baseY + dy).toFixed(1) + ' 424 ' + s.baseY;
    s.el.setAttribute('d', d);
    s.el.setAttribute('stroke', accent);
    s.el.setAttribute('stroke-width', (1.6 + s.energy * 1.8).toFixed(2));
    s.el.setAttribute('stroke-opacity', (0.45 + s.energy * 0.55).toFixed(2));
  });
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
    summaryZh: '工业级翘板机械开关，带倒角斜面高光、3D 倾角阻尼翻转与状态 LED 灯珠。',
    summaryEn: 'Industrial rocker switch with chamfered bevel highlight, 3D tilt, and status LED.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '通电 LED 色', labelEn: 'LED Color', type: 'color', defaultValue: '#34c759' },
      { key: 'stiffness', labelZh: '翘板弹性', labelEn: 'Rocker Spring', type: 'range', defaultValue: 360, min: 180, max: 520, step: 20 },
    ],
    designNotes: {
      intentZh: '还原 Dieter Rams 风格工业翘板开关的沉稳质感与清脆通断反馈。',
      intentEn: 'Channels Dieter Rams industrial rocker switches with crisp chamfered lighting and LED confirmation.',
      useCasesZh: ['设备电源控制', '硬件仿真界面', '系统模式开关'],
      useCasesEn: ['Power switches', 'Hardware emulators', 'System mode toggles'],
      engineeringZh: ['以单个 Spring 驱动翘板 rotateY 倾斜与高光渐变平衡。'],
      engineeringEn: ['Drives 3D rocker rotateY tilt and bevel light balance from a single Spring.'],
    },
    html: `
<div class="rk-housing" id="rkHousing">
  <div class="rk-top mono">
    <span>MAIN POWER</span>
    <span class="rk-led-row"><i class="rk-led" id="rkLed"></i><span id="rkState">ON</span></span>
  </div>
  <div class="rk-well" id="rkWell">
    <div class="rk-paddle" id="rkPaddle">
      <span class="rk-sym mono">O</span>
      <span class="rk-ridge"></span>
      <span class="rk-sym mono">I</span>
    </div>
  </div>
</div>`,
    css: `
.rk-housing {
  width: 244px;
  padding: 18px 20px 22px;
  border-radius: 22px;
  background: var(--card-bg);
  border: 1px solid var(--line-strong);
  box-shadow: 0 20px 44px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.75);
  display: flex;
  flex-direction: column;
  gap: 16px;
}
[data-theme="dark"] .rk-housing {
  box-shadow: 0 22px 48px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.14);
}
.rk-top { display: flex; justify-content: space-between; align-items: center; font-size: 10px; color: var(--ink-2); letter-spacing: 0.08em; }
.rk-led-row { display: flex; align-items: center; gap: 6px; font-weight: 600; color: var(--ink); }
.rk-led {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--ink-3);
  transition: background 180ms ease, box-shadow 180ms ease;
}
.rk-led.on { background: var(--accent); box-shadow: 0 0 10px var(--accent); }
.rk-well {
  height: 86px;
  padding: 7px;
  border-radius: 15px;
  background: #14161c;
  box-shadow: inset 0 4px 12px rgba(0,0,0,0.65);
  perspective: 520px;
  cursor: pointer;
}
[data-theme="light"] .rk-well { background: #d6dbe3; box-shadow: inset 0 4px 10px rgba(15,23,42,0.22); }
.rk-paddle {
  width: 100%;
  height: 100%;
  border-radius: 10px;
  background: linear-gradient(90deg, #e5e7eb 0%, #ffffff 48%, #d1d5db 100%);
  border: 1px solid rgba(255,255,255,0.7);
  box-shadow: 0 6px 14px rgba(0,0,0,0.28);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 22px;
  color: #1f2937;
  will-change: transform;
}
[data-theme="dark"] .rk-paddle {
  background: linear-gradient(90deg, #2b2f3a 0%, #3d4250 50%, #232630 100%);
  border-color: rgba(255,255,255,0.22);
  color: #f5f5f7;
}
.rk-sym { font-size: 16px; font-weight: 700; opacity: 0.78; }
.rk-ridge { width: 2px; height: 34px; border-radius: 2px; background: rgba(0,0,0,0.16); }
[data-theme="dark"] .rk-ridge { background: rgba(255,255,255,0.18); }
`,
    js: `
const housing = document.getElementById('rkHousing');
const well = document.getElementById('rkWell');
const paddle = document.getElementById('rkPaddle');
const led = document.getElementById('rkLed');
const stateEl = document.getElementById('rkState');
const idle = FORMA.createIdleController(housing, 2300);

let isOn = true;
const tiltS = new FORMA.Spring(11, { stiffness: 360, damping: 20 });
function syncParams() { tiltS.stiffness = Number(FORMA.params.stiffness) || 360; }
syncParams();
FORMA.onUpdate(syncParams);

function setOn(v) {
  isOn = v;
  tiltS.set(v ? 11 : -11);
  led.classList.toggle('on', v);
  stateEl.textContent = v ? 'ON' : 'OFF';
}
setOn(true);

housing.addEventListener('click', () => { setOn(!isOn); idle.markInput(); });

let timer = 0.92;
FORMA.createLoop(({ dt }) => {
  if (idle.idle) {
    timer += dt;
    if (timer > 1.35) {
      timer = 0;
      setOn(!isOn);
    }
  }
  const ang = tiltS.step(dt);
  paddle.style.transform = 'rotateY(' + ang.toFixed(2) + 'deg)';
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
    summaryZh: '带同步微刻度尺与弹性反冲的精密浮点步进器，每次步进精准对齐 0.25 刻度。',
    summaryEn: 'Calibrated numeric stepper with tick ruler and crisp spring recoil.',
    tags: ['微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '刻度高亮色', labelEn: 'Tick Accent', type: 'color', defaultValue: '#0284c7' },
      { key: 'step', labelZh: '单次步长', labelEn: 'Step Size', type: 'range', defaultValue: 0.25, min: 0.1, max: 1.0, step: 0.05 },
    ],
    designNotes: {
      intentZh: '结合按钮点击步进与下方联动刻度标尺，让浮点数值调整清晰可见。',
      intentEn: 'Pairs calibrated step buttons with a synchronized micro tick scale for clear fractional tuning.',
      useCasesZh: ['排版行高/字距调节', '光学焦距微调', '工程参数表单'],
      useCasesEn: ['Typography line-height controls', 'Optical step inputs', 'Engineering forms'],
      engineeringZh: ['以单值 Spring 同时驱动大号等宽读数与微标尺位移。'],
      engineeringEn: ['Drives both the tabular numeric readout and scrolling tick strip from one Spring.'],
    },
    html: `
<div class="ds-box" id="dsBox">
  <div class="ds-row">
    <button class="ds-btn" id="dsDown" aria-label="Step down">‹</button>
    <div class="ds-val-wrap">
      <strong class="ds-val mono" id="dsVal">2.50</strong>
      <span class="ds-u mono">px · TRACKING</span>
    </div>
    <button class="ds-btn" id="dsUp" aria-label="Step up">›</button>
  </div>
  <div class="ds-scale">
    <div class="ds-ticks" id="dsTicks"></div>
    <div class="ds-needle"></div>
  </div>
</div>`,
    css: `
.ds-box {
  width: 344px;
  padding: 18px 20px;
  border-radius: 20px;
  background: var(--card-bg);
  border: 1px solid var(--line-strong);
  box-shadow: 0 16px 36px rgba(0,0,0,0.08);
  display: flex;
  flex-direction: column;
  gap: 14px;
  will-change: transform;
}
[data-theme="dark"] .ds-box { box-shadow: 0 20px 44px rgba(0,0,0,0.48); }
.ds-row { display: flex; align-items: center; justify-content: space-between; }
.ds-btn {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  border: 1px solid var(--line-strong);
  background: var(--card-surface);
  color: var(--ink);
  font-size: 22px;
  cursor: pointer;
  transition: transform 110ms ease, background 150ms ease, color 150ms ease;
}
.ds-btn:hover { background: var(--accent); color: #fff; border-color: var(--accent); }
.ds-btn:active { transform: scale(0.92); }
.ds-val-wrap { text-align: center; }
.ds-val { display: block; font-size: 32px; font-weight: 600; color: var(--ink); letter-spacing: -0.03em; line-height: 1.05; }
.ds-u { font-size: 9px; letter-spacing: 0.12em; color: var(--ink-2); }
.ds-scale {
  position: relative;
  height: 28px;
  border-radius: 8px;
  background: var(--card-surface);
  border: 1px solid var(--line);
  overflow: hidden;
}
.ds-ticks {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  display: flex;
  align-items: center;
  gap: 11px;
  will-change: transform;
}
.ds-ticks i {
  width: 1.5px;
  height: 10px;
  background: var(--ink-3);
  opacity: 0.45;
  flex-shrink: 0;
}
.ds-ticks i.m { height: 18px; background: var(--ink); opacity: 0.78; }
.ds-needle {
  position: absolute;
  top: 3px;
  bottom: 3px;
  left: 50%;
  width: 2px;
  margin-left: -1px;
  border-radius: 2px;
  background: var(--accent);
  box-shadow: 0 0 8px var(--accent);
}
`,
    js: `
const box = document.getElementById('dsBox');
const valEl = document.getElementById('dsVal');
const ticksEl = document.getElementById('dsTicks');
const downBtn = document.getElementById('dsDown');
const upBtn = document.getElementById('dsUp');
const idle = FORMA.createIdleController(box, 2300);

for (let i = 0; i <= 48; i++) {
  const t = document.createElement('i');
  if (i % 4 === 0) t.className = 'm';
  ticksEl.appendChild(t);
}

let targetVal = 2.5;
const valS = new FORMA.Spring(2.5, { stiffness: 320, damping: 24 });
const recoil = new FORMA.Spring(0, { stiffness: 420, damping: 22 });

function nudge(dir) {
  const st = Number(FORMA.params.step) || 0.25;
  targetVal = FORMA.clamp(Math.round((targetVal + dir * st) * 100) / 100, 0, 10);
  valS.set(targetVal);
  recoil.impulse(dir * 95);
}

downBtn.addEventListener('click', () => { nudge(-1); idle.markInput(); });
upBtn.addEventListener('click', () => { nudge(1); idle.markInput(); });

let timer = 0.34, dir = 1;
FORMA.createLoop(({ dt }) => {
  if (idle.idle) {
    timer += dt;
    if (timer > 0.68) {
      timer = 0;
      if (targetVal >= 4.0) dir = -1;
      if (targetVal <= 1.5) dir = 1;
      nudge(dir);
    }
  }
  const v = valS.step(dt);
  const rx = recoil.step(dt);
  valEl.textContent = v.toFixed(2);
  ticksEl.style.transform = 'translate3d(' + (-(v * 50)).toFixed(2) + 'px, 0, 0)';
  box.style.transform = 'translate3d(' + rx.toFixed(2) + 'px, 0, 0)';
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
    summaryZh: '按住填充的液态玻璃确认胶囊，充能满格后触发 Apple 绿完成脉冲与对勾。',
    summaryEn: 'Press-and-hold radial and capsule fill pill with Apple-green completion burst.',
    tags: ['微交互', '液态玻璃'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '充能填充色', labelEn: 'Fill Color', type: 'color', defaultValue: '#34c759' },
      { key: 'duration', labelZh: '长按时长', labelEn: 'Hold Duration', type: 'range', defaultValue: 1.2, min: 0.6, max: 2.2, step: 0.1, unit: 's' },
    ],
    designNotes: {
      intentZh: '利用物理按住蓄力替代繁琐弹窗，防止误触并赋予关键提交仪式感。',
      intentEn: 'Prevents accidental submissions without modal friction via tactile press-and-hold charging.',
      useCasesZh: ['金融转账确认', '发布生产环境', '关键配置锁定'],
      useCasesEn: ['Payment confirmation', 'Production deploys', 'Critical state locks'],
      engineeringZh: ['实时追踪按住进度并在 100% 节点触发弹性脉冲和成功态驻留。'],
      engineeringEn: ['Integrates hold progress continuously and triggers a spring burst upon reaching 100%.'],
    },
    html: `
<div class="hc-stage" id="hcStage">
  <button class="hc-pill" id="hcPill">
    <span class="hc-fill" id="hcFill"></span>
    <span class="hc-burst" id="hcBurst"></span>
    <span class="hc-content">
      <svg class="hc-ring" viewBox="0 0 28 28" width="24" height="24">
        <circle cx="14" cy="14" r="10.5" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="2.2"/>
        <circle id="hcArc" cx="14" cy="14" r="10.5" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="66" stroke-dashoffset="66" transform="rotate(-90 14 14)"/>
      </svg>
      <span class="hc-label" id="hcLabel">Hold to Confirm</span>
    </span>
  </button>
  <span class="hc-sub mono" id="hcSub">PRESS & HOLD · 0%</span>
</div>`,
    css: `
.hc-stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}
.hc-pill {
  position: relative;
  width: 246px;
  height: 58px;
  border-radius: 99px;
  border: 1px solid var(--glass-border);
  background: var(--glass-bg);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  box-shadow: 0 16px 36px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.75);
  color: var(--ink);
  cursor: pointer;
  overflow: hidden;
  will-change: transform;
}
[data-theme="dark"] .hc-pill {
  box-shadow: 0 18px 42px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.18);
}
.hc-fill {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 0%;
  background: var(--accent);
  opacity: 0.22;
  pointer-events: none;
}
.hc-pill.done .hc-fill { opacity: 0.95; }
.hc-burst {
  position: absolute;
  inset: 0;
  border-radius: 99px;
  border: 2px solid var(--accent);
  opacity: 0;
  pointer-events: none;
}
.hc-content {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  font-size: 14px;
  font-weight: 600;
  transition: color 180ms ease;
}
.hc-pill.done .hc-content { color: #ffffff; }
.hc-sub { font-size: 10px; letter-spacing: 0.1em; color: var(--ink-2); }
`,
    js: `
const stageEl = document.getElementById('hcStage');
const pill = document.getElementById('hcPill');
const fill = document.getElementById('hcFill');
const arc = document.getElementById('hcArc');
const label = document.getElementById('hcLabel');
const sub = document.getElementById('hcSub');
const idle = FORMA.createIdleController(stageEl, 2400);

let holding = false, progress = 0, doneTimer = 0, demoClock = 0;
const scaleS = new FORMA.Spring(1, { stiffness: 360, damping: 22 });

pill.addEventListener('pointerdown', (e) => {
  holding = true;
  doneTimer = 0;
  pill.classList.remove('done');
  pill.setPointerCapture(e.pointerId);
  scaleS.set(0.96);
  idle.markInput();
});
const release = () => {
  holding = false;
  scaleS.set(1);
};
pill.addEventListener('pointerup', release);
pill.addEventListener('pointercancel', release);

FORMA.createLoop(({ dt }) => {
  const dur = Number(FORMA.params.duration) || 1.2;
  let activeHold = holding;

  if (idle.idle) {
    demoClock += dt;
    if (demoClock < dur + 0.08) {
      activeHold = true;
      scaleS.set(0.97);
    } else if (demoClock < dur + 1.15) {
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
      doneTimer = 1.2;
      scaleS.impulse(2.8);
    }
  } else {
    progress = Math.max(0, progress - dt * 2.4);
  }

  fill.style.width = (progress * 100).toFixed(1) + '%';
  arc.style.strokeDashoffset = (66 * (1 - progress)).toFixed(2);
  arc.setAttribute('stroke', pill.classList.contains('done') ? '#ffffff' : (FORMA.params.accent || '#34c759'));
  label.textContent = pill.classList.contains('done') ? 'Confirmed ✓' : 'Hold to Confirm';
  sub.textContent = pill.classList.contains('done') ? 'ACTION VERIFIED' : ('PRESS & HOLD · ' + Math.round(progress * 100) + '%');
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
    summaryZh: '暗夜黑曜石胶囊按钮，金属高光边界实时追踪指针方位角并产生轻微磁吸位移。',
    summaryEn: 'Dark obsidian pill CTA whose metallic border sheen tracks cursor angle continuously.',
    tags: ['暗黑质感', '光学材质', '微交互'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '金属高光色', labelEn: 'Sheen Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'magnet', labelZh: '磁吸偏移量', labelEn: 'Magnetic Pull', type: 'range', defaultValue: 12, min: 0, max: 24, step: 1, unit: 'px' },
    ],
    designNotes: {
      intentZh: '以极细 1.5px 金属扫光描边与弹簧磁吸位移打造旗舰官网首屏主按钮。',
      intentEn: 'Flagship hero CTA combining a 1.5px angular metallic border sweep with subtle magnetic attraction.',
      useCasesZh: ['官网首屏行动召唤按钮', '暗夜产品付费转化入口', 'AI 工具启动按钮'],
      useCasesEn: ['Hero landing CTAs', 'Dark-mode upgrade buttons', 'AI launch triggers'],
      engineeringZh: ['使用 conic-gradient 旋转边框层与双轴 Spring 磁吸偏移同步运算。'],
      engineeringEn: ['Rotates a conic-gradient border sheen layer in sync with dual-axis magnetic position Springs.'],
    },
    html: `
<div class="sc-zone" id="scZone">
  <button class="sc-btn" id="scBtn">
    <span class="sc-border" id="scBorder"></span>
    <span class="sc-inner">
      <span class="sc-dot"></span>
      <span class="sc-txt">Launch Forma Studio</span>
      <span class="sc-arrow" id="scArrow">→</span>
    </span>
  </button>
</div>`,
    css: `
.sc-zone {
  width: 380px;
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.sc-btn {
  position: relative;
  border: none;
  padding: 1.5px;
  border-radius: 99px;
  background: rgba(255,255,255,0.12);
  cursor: pointer;
  overflow: hidden;
  box-shadow: 0 22px 46px rgba(0,0,0,0.52), 0 0 32px rgba(56,189,248,0.16);
  will-change: transform;
}
[data-theme="light"] .sc-btn {
  background: rgba(15,23,42,0.16);
  box-shadow: 0 18px 36px rgba(15,23,42,0.16);
}
.sc-border {
  position: absolute;
  inset: -95%;
  background: conic-gradient(from 0deg, transparent 0deg, transparent 280deg, var(--accent) 330deg, #ffffff 352deg, transparent 360deg);
  will-change: transform;
}
.sc-inner {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 16px 28px;
  border-radius: 99px;
  background: linear-gradient(180deg, #1b1e26, #0d0f14);
  color: #f8fafc;
  font-size: 14.5px;
  font-weight: 600;
  letter-spacing: -0.01em;
}
[data-theme="light"] .sc-inner {
  background: linear-gradient(180deg, #1f2430, #0f1219);
}
.sc-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 10px var(--accent);
}
.sc-arrow {
  display: inline-block;
  transition: transform 180ms cubic-bezier(0.22,1,0.36,1);
}
.sc-btn:hover .sc-arrow { transform: translateX(4px); }
`,
    js: `
const zone = document.getElementById('scZone');
const btn = document.getElementById('scBtn');
const border = document.getElementById('scBorder');
const idle = FORMA.createIdleController(zone, 2100);

const tx = new FORMA.Spring(0, { stiffness: 220, damping: 20 });
const ty = new FORMA.Spring(0, { stiffness: 220, damping: 20 });
const sc = new FORMA.Spring(1, { stiffness: 360, damping: 22 });
let ang = 0;

zone.addEventListener('pointermove', (e) => {
  const r = btn.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;
  const dx = e.clientX - cx;
  const dy = e.clientY - cy;
  const pull = Number(FORMA.params.magnet) ?? 12;
  tx.set(FORMA.clamp(dx / 120, -1, 1) * pull);
  ty.set(FORMA.clamp(dy / 90, -1, 1) * (pull * 0.7));
  ang = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
  idle.markInput();
});
zone.addEventListener('pointerleave', () => { tx.set(0); ty.set(0); });
btn.addEventListener('pointerdown', () => { sc.set(0.95); idle.markInput(); });
window.addEventListener('pointerup', () => sc.set(1));

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle) {
    ang += dt * 105;
    tx.set(Math.cos(elapsed * 1.4) * 5);
    ty.set(Math.sin(elapsed * 1.4) * 3);
  }
  const x = tx.step(dt);
  const y = ty.step(dt);
  const s = sc.step(dt);
  btn.style.transform = 'translate3d(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px,0) scale(' + s.toFixed(3) + ')';
  border.style.transform = 'rotate(' + ang.toFixed(2) + 'deg)';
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
    summaryZh: '暗夜激光轨道滑动解锁控件，拖拽滑块在深邃滑轨上划出冷蓝光学扫描束。',
    summaryEn: 'Slide-to-unlock handle sweeping a crisp cold-blue laser beam across a dark track.',
    tags: ['暗黑质感', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '激光束色调', labelEn: 'Laser Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'glow', labelZh: '光束辉光', labelEn: 'Beam Glow', type: 'range', defaultValue: 1.0, min: 0.4, max: 1.6, step: 0.1 },
    ],
    designNotes: {
      intentZh: '将经典滑动解锁重塑为精密光学激光扫轨体验，增强安全验证仪式感。',
      intentEn: 'Reimagines slide-to-unlock as an optical laser scan rail for high-trust authentication.',
      useCasesZh: ['设备安全解锁', '密钥授权启动', '物理终端操作确认'],
      useCasesEn: ['Device unlock rails', 'Key authorization', 'Terminal confirmations'],
      engineeringZh: ['单轴 Spring 控制滑块位置、冷光束长度及解锁后自动复位演示。'],
      engineeringEn: ['Drives handle displacement, beam trail width, and auto-lock recovery via Spring physics.'],
    },
    html: `
<div class="lu-wrap" id="luWrap">
  <div class="lu-rail" id="luRail">
    <div class="lu-beam" id="luBeam"></div>
    <div class="lu-laser-line" id="luLine"></div>
    <span class="lu-text mono" id="luText">SLIDE TO UNLOCK</span>
    <div class="lu-handle" id="luHandle">
      <svg viewBox="0 0 20 20" width="16" height="16"><path d="M7 5l5 5-5 5M12 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </div>
  </div>
</div>`,
    css: `
.lu-wrap { display: flex; align-items: center; justify-content: center; }
.lu-rail {
  position: relative;
  width: 344px;
  height: 60px;
  padding: 5px;
  border-radius: 99px;
  background: #0b0d13;
  border: 1px solid rgba(255,255,255,0.16);
  box-shadow: 0 20px 44px rgba(0,0,0,0.55), inset 0 2px 8px rgba(0,0,0,0.8);
  display: flex;
  align-items: center;
  overflow: hidden;
  touch-action: none;
}
[data-theme="light"] .lu-rail {
  background: #141824;
  box-shadow: 0 16px 34px rgba(15,23,42,0.2);
}
.lu-beam {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 48px;
  background: linear-gradient(90deg, rgba(56,189,248,0.06), rgba(56,189,248,0.34));
  pointer-events: none;
}
.lu-laser-line {
  position: absolute;
  top: 50%;
  left: 16px;
  height: 2px;
  width: 32px;
  margin-top: -1px;
  background: linear-gradient(90deg, transparent, var(--accent), #ffffff);
  box-shadow: 0 0 12px var(--accent);
  pointer-events: none;
}
.lu-text {
  position: relative;
  z-index: 2;
  width: 100%;
  text-align: center;
  font-size: 11px;
  letter-spacing: 0.16em;
  color: rgba(255,255,255,0.68);
  pointer-events: none;
  padding-left: 24px;
}
.lu-handle {
  position: absolute;
  top: 5px;
  left: 5px;
  z-index: 4;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: linear-gradient(155deg, #2d3444, #141821);
  border: 1.5px solid var(--accent);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 18px rgba(56,189,248,0.45), inset 0 1px 0 rgba(255,255,255,0.3);
  cursor: grab;
  will-change: transform;
}
.lu-handle:active { cursor: grabbing; }
`,
    js: `
const wrap = document.getElementById('luWrap');
const rail = document.getElementById('luRail');
const beam = document.getElementById('luBeam');
const line = document.getElementById('luLine');
const textEl = document.getElementById('luText');
const handle = document.getElementById('luHandle');
const idle = FORMA.createIdleController(wrap, 2400);

const maxX = 344 - 60;
const xS = new FORMA.Spring(0, { stiffness: 280, damping: 24 });
let dragging = false, sx = 0, ox = 0, unlocked = false, resetTimer = 0;

handle.addEventListener('pointerdown', (e) => {
  dragging = true;
  unlocked = false;
  sx = e.clientX;
  ox = xS.value;
  handle.setPointerCapture(e.pointerId);
  idle.markInput();
});
handle.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const nx = FORMA.clamp(ox + (e.clientX - sx), 0, maxX);
  xS.set(nx);
  idle.markInput();
});
handle.addEventListener('pointerup', () => {
  if (!dragging) return;
  dragging = false;
  if (xS.target > maxX * 0.8) {
    xS.set(maxX);
    unlocked = true;
    resetTimer = 1.4;
  } else {
    xS.set(0);
  }
});

let demoT = 0;
FORMA.createLoop(({ dt }) => {
  if (idle.idle) {
    demoT += dt;
    if (demoT < 1.35) {
      const p = FORMA.smoothstep(0.15, 1.25, demoT);
      xS.set(p * maxX);
      unlocked = p > 0.92;
    } else if (demoT < 2.2) {
      xS.set(maxX);
      unlocked = true;
    } else if (demoT < 2.9) {
      xS.set(0);
      unlocked = false;
    } else {
      demoT = 0;
    }
  } else {
    demoT = 0;
    if (unlocked && resetTimer > 0) {
      resetTimer -= dt;
      if (resetTimer <= 0) { unlocked = false; xS.set(0); }
    }
  }

  const x = FORMA.clamp(xS.step(dt), 0, maxX);
  const glow = Number(FORMA.params.glow) || 1;
  handle.style.transform = 'translate3d(' + x.toFixed(2) + 'px,0,0)';
  beam.style.width = (x + 34).toFixed(1) + 'px';
  beam.style.opacity = String(FORMA.clamp(glow, 0.3, 1.2));
  line.style.width = Math.max(10, x + 14).toFixed(1) + 'px';
  textEl.textContent = unlocked ? 'ACCESS GRANTED ✓' : 'SLIDE TO UNLOCK';
  textEl.style.color = unlocked ? (FORMA.params.accent || '#38bdf8') : '';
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
    summaryZh: '下载按钮通过弹性变形平滑收缩为纤细进度条，完成后跃迁为绿色 Verified 校验胶囊。',
    summaryEn: 'Button morphing smoothly into a sleek progress bar then a green Verified pill.',
    tags: ['微交互', '加载状态'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '下载主题色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'speed', labelZh: '下载流速', labelEn: 'Download Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.2, step: 0.1, unit: 'x' },
    ],
    designNotes: {
      intentZh: '用同一容器的连续形态变换统一发起、加载、校验成功三种状态，避免界面跳动。',
      intentEn: 'Unifies trigger, active download, and verified states in a single morphing capsule.',
      useCasesZh: ['桌面端安装包下载', '导出报告按钮', '云端同步触发器'],
      useCasesEn: ['Installer downloads', 'Report exports', 'Cloud sync triggers'],
      engineeringZh: ['宽度与高度由双 Spring 同步插值，进度条填充在中间态无缝接管。'],
      engineeringEn: ['Interpolates capsule width and height with dual Springs across idle, bar, and verified phases.'],
    },
    html: `
<div class="mpb-stage" id="mpbStage">
  <button class="mpb-btn" id="mpbBtn">
    <span class="mpb-bar" id="mpbBar"></span>
    <span class="mpb-label" id="mpbLabel">Download 48 MB</span>
  </button>
  <span class="mpb-meta mono" id="mpbMeta">READY · SHA-256</span>
</div>`,
    css: `
.mpb-stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}
.mpb-btn {
  position: relative;
  width: 210px;
  height: 52px;
  border-radius: 99px;
  border: 1px solid rgba(255,255,255,0.22);
  background: var(--accent);
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 14px 30px rgba(0,122,255,0.28);
  transition: background 220ms ease, box-shadow 220ms ease;
  will-change: width, height;
}
.mpb-btn.loading {
  background: var(--card-surface);
  border-color: var(--line-strong);
  box-shadow: inset 0 2px 6px rgba(0,0,0,0.08);
}
.mpb-btn.done {
  background: var(--apple-green);
  box-shadow: 0 14px 30px rgba(52,199,89,0.34);
}
.mpb-bar {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 0%;
  background: var(--accent);
  opacity: 0;
  transition: opacity 150ms ease;
}
.mpb-btn.loading .mpb-bar { opacity: 1; }
.mpb-label {
  position: relative;
  z-index: 2;
  white-space: nowrap;
  transition: opacity 140ms ease;
}
.mpb-btn.loading .mpb-label { opacity: 0; }
.mpb-meta { font-size: 10px; letter-spacing: 0.1em; color: var(--ink-2); }
`,
    js: `
const stageEl = document.getElementById('mpbStage');
const btn = document.getElementById('mpbBtn');
const bar = document.getElementById('mpbBar');
const label = document.getElementById('mpbLabel');
const meta = document.getElementById('mpbMeta');
const idle = FORMA.createIdleController(stageEl, 2400);

let phase = 'idle'; // idle | loading | done
let prog = 0, hold = 0;
const wS = new FORMA.Spring(210, { stiffness: 280, damping: 22 });
const hS = new FORMA.Spring(52, { stiffness: 280, damping: 22 });

function startDownload() {
  phase = 'loading';
  prog = 0;
  btn.classList.remove('done');
  btn.classList.add('loading');
  wS.set(276);
  hS.set(14);
}

function finishDownload() {
  phase = 'done';
  hold = 1.4;
  btn.classList.remove('loading');
  btn.classList.add('done');
  wS.set(184);
  hS.set(52);
  label.textContent = 'Verified ✓';
  meta.textContent = 'CHECKSUM OK · 48.0 MB';
}

function resetIdle() {
  phase = 'idle';
  prog = 0;
  btn.classList.remove('loading', 'done');
  wS.set(210);
  hS.set(52);
  label.textContent = 'Download 48 MB';
  meta.textContent = 'READY · SHA-256';
  bar.style.width = '0%';
}

btn.addEventListener('click', () => {
  if (phase === 'idle') startDownload();
  else if (phase === 'done') resetIdle();
  idle.markInput();
});

let idlePause = 0.5;
FORMA.createLoop(({ dt }) => {
  const spd = Number(FORMA.params.speed) || 1;
  if (phase === 'loading') {
    prog = Math.min(1, prog + dt * 0.68 * spd);
    bar.style.width = (prog * 100).toFixed(1) + '%';
    meta.textContent = 'DOWNLOADING · ' + Math.round(prog * 100) + '%';
    if (prog >= 1) finishDownload();
  } else if (phase === 'done') {
    hold -= dt;
    if (hold <= 0 && idle.idle) resetIdle();
  } else if (idle.idle) {
    idlePause -= dt;
    if (idlePause <= 0) {
      idlePause = 0.7;
      startDownload();
    }
  }

  btn.style.width = wS.step(dt).toFixed(1) + 'px';
  btn.style.height = hS.step(dt).toFixed(1) + 'px';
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
    summaryZh: '航空座舱风格半透明铰链翻盖保护罩，先掀开保护罩再按下内嵌警示红确认键。',
    summaryEn: 'Translucent hinged safety cover flipping open in 3D to guard a destructive red confirm switch.',
    tags: ['暗黑质感', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '警示红主色', labelEn: 'Danger Red', type: 'color', defaultValue: '#ff453a' },
      { key: 'stiffness', labelZh: '铰链弹性', labelEn: 'Hinge Stiffness', type: 'range', defaultValue: 260, min: 140, max: 420, step: 20 },
    ],
    designNotes: {
      intentZh: '以航空级物理翻盖双步解锁机制，把高危破坏性操作的防误触做成极致触感体验。',
      intentEn: 'Applies cockpit-style guarded flip covers to prevent accidental destructive actions.',
      useCasesZh: ['集群销毁/回滚开关', '应急熔断按钮', '高危权限解锁'],
      useCasesEn: ['Cluster teardown triggers', 'Emergency kill switches', 'Elevated permission gates'],
      engineeringZh: ['在 3D perspective 内驱动透明聚碳酸酯翻盖绕顶部铰链 rotateX 弹性翻转。'],
      engineeringEn: ['Animates a polycarbonate top-hinged guard cover around rotateX in CSS 3D perspective.'],
    },
    html: `
<div class="sf-unit" id="sfUnit">
  <div class="sf-head mono">
    <span>SAFETY GUARD</span>
    <span class="sf-badge" id="sfBadge">SAFE</span>
  </div>
  <div class="sf-bay">
    <button class="sf-red" id="sfRed">
      <span class="mono" id="sfRedTxt">PURGE</span>
    </button>
    <div class="sf-cover" id="sfCover" title="Flip safety cover">
      <div class="sf-stripes"></div>
      <span class="sf-cov-lbl mono">FLIP COVER</span>
    </div>
  </div>
</div>`,
    css: `
.sf-unit {
  width: 248px;
  padding: 18px 20px 22px;
  border-radius: 20px;
  background: linear-gradient(165deg, #1b1d24, #0d0f14);
  border: 1px solid rgba(255,255,255,0.14);
  box-shadow: 0 24px 50px rgba(0,0,0,0.55);
  display: flex;
  flex-direction: column;
  gap: 14px;
}
[data-theme="light"] .sf-unit {
  background: linear-gradient(165deg, #ffffff, #e5e7eb);
  border-color: rgba(15,23,42,0.14);
  box-shadow: 0 18px 36px rgba(15,23,42,0.14);
}
.sf-head { display: flex; justify-content: space-between; align-items: center; font-size: 10px; color: var(--ink-2); letter-spacing: 0.08em; }
.sf-badge {
  padding: 2px 7px;
  border-radius: 6px;
  background: rgba(255,255,255,0.08);
  color: var(--ink);
  font-weight: 600;
}
.sf-badge.armed { background: rgba(255,69,58,0.2); color: var(--accent); }
.sf-bay {
  position: relative;
  height: 112px;
  padding: 14px;
  border-radius: 14px;
  background: #08090d;
  border: 1px solid rgba(255,255,255,0.1);
  perspective: 540px;
  display: flex;
  align-items: center;
  justify-content: center;
}
[data-theme="light"] .sf-bay { background: #1c1f28; }
.sf-red {
  width: 100%;
  height: 100%;
  border-radius: 10px;
  border: 1px solid rgba(255,255,255,0.28);
  background: linear-gradient(180deg, var(--accent), #991b1b);
  color: #ffffff;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.14em;
  cursor: pointer;
  box-shadow: 0 8px 20px rgba(255,69,58,0.4), inset 0 1px 0 rgba(255,255,255,0.35);
  transition: transform 90ms ease;
}
.sf-red:active, .sf-red.fired { transform: scale(0.95); filter: brightness(1.18); }
.sf-cover {
  position: absolute;
  inset: 0;
  border-radius: 14px;
  background: linear-gradient(145deg, rgba(255,69,58,0.36), rgba(255,159,10,0.22));
  border: 1.5px solid rgba(255,120,100,0.62);
  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);
  transform-origin: center top;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 10px;
  cursor: pointer;
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.4), 0 8px 20px rgba(0,0,0,0.35);
  will-change: transform;
}
.sf-stripes {
  width: 100%;
  height: 10px;
  border-radius: 4px;
  background: repeating-linear-gradient(-45deg, rgba(255,204,0,0.75) 0 6px, rgba(0,0,0,0.65) 6px 12px);
}
.sf-cov-lbl {
  font-size: 10px;
  letter-spacing: 0.14em;
  color: #ffffff;
  font-weight: 700;
  text-shadow: 0 1px 4px rgba(0,0,0,0.65);
}
`,
    js: `
const unit = document.getElementById('sfUnit');
const cover = document.getElementById('sfCover');
const redBtn = document.getElementById('sfRed');
const redTxt = document.getElementById('sfRedTxt');
const badge = document.getElementById('sfBadge');
const idle = FORMA.createIdleController(unit, 2500);

let open = false, fired = false;
const angleS = new FORMA.Spring(0, { stiffness: 260, damping: 20 });
function syncParams() { angleS.stiffness = Number(FORMA.params.stiffness) || 260; }
syncParams();
FORMA.onUpdate(syncParams);

function setOpen(v) {
  open = v;
  angleS.set(v ? 116 : 0);
  cover.style.pointerEvents = v ? 'none' : 'auto';
  badge.textContent = v ? 'ARMED' : 'SAFE';
  badge.classList.toggle('armed', v);
  if (!v) {
    fired = false;
    redBtn.classList.remove('fired');
    redTxt.textContent = 'PURGE';
  }
}

cover.addEventListener('click', () => { setOpen(true); idle.markInput(); });
redBtn.addEventListener('click', () => {
  if (!open) { setOpen(true); idle.markInput(); return; }
  fired = true;
  redBtn.classList.add('fired');
  redTxt.textContent = 'ENGAGED ✓';
  badge.textContent = 'ENGAGED';
  setTimeout(() => setOpen(false), 1100);
  idle.markInput();
});

let demoT = 0;
FORMA.createLoop(({ dt }) => {
  if (idle.idle) {
    demoT += dt;
    if (demoT > 0.5 && demoT < 1.4 && !open) setOpen(true);
    else if (demoT >= 1.4 && demoT < 2.2 && !fired) {
      fired = true;
      redBtn.classList.add('fired');
      redTxt.textContent = 'ENGAGED ✓';
      badge.textContent = 'ENGAGED';
    } else if (demoT >= 2.2) {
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
    summaryZh: '首次点击进入武装确认态，再次点击将文档图标送入碎纸机裂解为飘落纸条。',
    summaryEn: 'Click to arm, confirm to shred the document icon into animated falling paper strips.',
    tags: ['微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '销毁警示色', labelEn: 'Danger Color', type: 'color', defaultValue: '#ff3b30' },
      { key: 'shredSpeed', labelZh: '碎纸速度', labelEn: 'Shred Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 1.8, step: 0.1, unit: 'x' },
    ],
    designNotes: {
      intentZh: '以具象的物理碎纸隐喻呈现永久删除操作，比单调的文字弹窗更具记忆点。',
      intentEn: 'Turns permanent deletion into a memorable, unmistakable physical paper-shredding sequence.',
      useCasesZh: ['永久删除文件按钮', '清空缓存/销毁密钥', '回收站清空操作'],
      useCasesEn: ['Permanent file delete', 'Key destruction', 'Empty trash actions'],
      engineeringZh: ['点击两段状态机驱动 SVG 文档下降裁剪与 5 条错落碎纸条飘落。'],
      engineeringEn: ['Two-stage state machine animates document feed clipping and 5 staggered falling strips.'],
    },
    html: `
<div class="shred-wrap" id="shredWrap">
  <div class="shred-stage">
    <div class="doc-sheet" id="docSheet">
      <i></i><i></i><i></i>
    </div>
    <div class="shred-slot"></div>
    <div class="shred-strips" id="shredStrips">
      <span></span><span></span><span></span><span></span><span></span>
    </div>
  </div>
  <button class="shred-btn" id="shredBtn">Delete Document</button>
</div>`,
    css: `
.shred-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}
.shred-stage {
  position: relative;
  width: 140px;
  height: 112px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.doc-sheet {
  position: relative;
  z-index: 2;
  width: 54px;
  height: 64px;
  padding: 12px 9px;
  border-radius: 8px;
  background: var(--card-bg);
  border: 1.5px solid var(--line-strong);
  box-shadow: 0 8px 18px rgba(0,0,0,0.08);
  display: flex;
  flex-direction: column;
  gap: 7px;
  will-change: transform, clip-path;
}
.doc-sheet i {
  display: block;
  height: 4px;
  border-radius: 2px;
  background: var(--ink-3);
  opacity: 0.45;
}
.doc-sheet i:last-child { width: 65%; }
.shred-slot {
  position: relative;
  z-index: 4;
  width: 96px;
  height: 8px;
  margin-top: -4px;
  border-radius: 99px;
  background: #1c1e26;
  border: 1px solid rgba(255,255,255,0.18);
  box-shadow: 0 4px 12px rgba(0,0,0,0.22);
}
.shred-strips {
  position: relative;
  z-index: 1;
  width: 54px;
  height: 44px;
  display: flex;
  justify-content: space-between;
  padding: 0 3px;
}
.shred-strips span {
  width: 7px;
  height: 36px;
  border-radius: 0 0 3px 3px;
  background: var(--card-bg);
  border: 1px solid var(--line-strong);
  border-top: none;
  opacity: 0;
  will-change: transform, opacity;
}
.shred-btn {
  min-width: 196px;
  height: 46px;
  padding: 0 22px;
  border-radius: 99px;
  border: 1px solid var(--line-strong);
  background: var(--card-bg);
  color: var(--ink);
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 10px 24px rgba(0,0,0,0.08);
  transition: background 180ms ease, color 180ms ease, border-color 180ms ease, transform 110ms ease;
}
.shred-btn:active { transform: scale(0.96); }
.shred-btn.armed {
  background: var(--accent);
  border-color: var(--accent);
  color: #ffffff;
  box-shadow: 0 12px 26px rgba(255,59,48,0.34);
}
`,
    js: `
const wrap = document.getElementById('shredWrap');
const doc = document.getElementById('docSheet');
const strips = Array.from(document.querySelectorAll('#shredStrips span'));
const btn = document.getElementById('shredBtn');
const idle = FORMA.createIdleController(wrap, 2400);

let state = 'idle'; // idle | armed | shredding | done
let t = 0;

function setIdle() {
  state = 'idle';
  t = 0;
  btn.classList.remove('armed');
  btn.textContent = 'Delete Document';
  doc.style.transform = 'translate3d(0,0,0)';
  doc.style.clipPath = 'inset(0 0 0 0)';
  doc.style.opacity = '1';
  strips.forEach((s) => { s.style.opacity = '0'; s.style.transform = 'translate3d(0,-20px,0)'; });
}
function arm() {
  state = 'armed';
  btn.classList.add('armed');
  btn.textContent = 'Confirm Shred?';
}
function shred() {
  state = 'shredding';
  t = 0;
  btn.textContent = 'Shredding…';
}

btn.addEventListener('click', () => {
  if (state === 'idle') arm();
  else if (state === 'armed') shred();
  else if (state === 'done') setIdle();
  idle.markInput();
});

let demoClock = 0;
FORMA.createLoop(({ dt }) => {
  const spd = Number(FORMA.params.shredSpeed) || 1;
  if (idle.idle) {
    demoClock += dt;
    if (state === 'idle' && demoClock > 0.5) arm();
    else if (state === 'armed' && demoClock > 1.25) shred();
    else if (state === 'done' && demoClock > 3.1) { setIdle(); demoClock = 0; }
  } else {
    demoClock = 0;
  }

  if (state === 'shredding') {
    t += dt * 1.15 * spd;
    const feed = FORMA.clamp(t, 0, 1);
    doc.style.transform = 'translate3d(0,' + (feed * 62).toFixed(1) + 'px,0)';
    doc.style.clipPath = 'inset(0 0 ' + (feed * 100).toFixed(1) + '% 0)';
    strips.forEach((s, i) => {
      const local = FORMA.clamp((t - i * 0.05) * 1.1, 0, 1.4);
      const y = -18 + local * 56;
      const rot = (i - 2) * 5 * local;
      s.style.opacity = local > 0.05 ? String(FORMA.clamp(1.3 - local, 0, 1)) : '0';
      s.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0) rotate(' + rot.toFixed(1) + 'deg)';
    });
    if (t >= 1.35) {
      state = 'done';
      doc.style.opacity = '0';
      btn.textContent = 'Shredded ✓';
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
    summaryZh: '胶囊上传按钮丝滑收缩为正圆环形进度条，上传完成后绽放绿色对勾并复原为完成态。',
    summaryEn: 'Pill CTA collapsing into a sweeping circular upload progress ring then popping a check.',
    tags: ['微交互', '加载状态'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '进度环色调', labelEn: 'Ring Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'uploadSpeed', labelZh: '上传速率', labelEn: 'Upload Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
    ],
    designNotes: {
      intentZh: '以胶囊向正圆的连续几何坍缩，把异步上传过程紧凑收纳在原按钮中心点内。',
      intentEn: 'Collapses a pill button cleanly into a centered circular ring progress indicator during upload.',
      useCasesZh: ['云端素材上传按钮', '头像/附件提交', '表单异步提交态'],
      useCasesEn: ['Asset upload buttons', 'Attachment submissions', 'Async form actions'],
      engineeringZh: ['按钮宽度 Spring 与正圆 SVG stroke-dashoffset 进度环紧密衔接。'],
      engineeringEn: ['Pairs a width-morphing Spring with a sweeping SVG stroke-dashoffset progress ring.'],
    },
    html: `
<div class="up-stage" id="upStage">
  <button class="up-btn" id="upBtn">
    <svg class="up-ring" viewBox="0 0 58 58" width="58" height="58">
      <circle cx="29" cy="29" r="25" fill="none" stroke="var(--line-strong)" stroke-width="3"/>
      <circle id="upArc" cx="29" cy="29" r="25" fill="none" stroke="var(--accent)" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="157" stroke-dashoffset="157" transform="rotate(-90 29 29)"/>
    </svg>
    <span class="up-pct mono" id="upPct">0%</span>
    <span class="up-label" id="upLabel">↑ Upload Asset</span>
  </button>
</div>`,
    css: `
.up-stage { display: flex; align-items: center; justify-content: center; }
.up-btn {
  position: relative;
  width: 192px;
  height: 58px;
  border-radius: 99px;
  border: 1px solid rgba(255,255,255,0.2);
  background: var(--accent);
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 14px 30px rgba(0,122,255,0.28);
  transition: background 220ms ease, box-shadow 220ms ease;
  will-change: width;
}
.up-btn.uploading {
  background: var(--card-bg);
  border-color: transparent;
  box-shadow: 0 12px 28px rgba(0,0,0,0.12);
  color: var(--ink);
}
.up-btn.done {
  background: var(--apple-green);
  box-shadow: 0 14px 30px rgba(52,199,89,0.34);
}
.up-ring {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 160ms ease;
  pointer-events: none;
}
.up-btn.uploading .up-ring { opacity: 1; }
.up-pct {
  position: absolute;
  font-size: 11px;
  font-weight: 600;
  opacity: 0;
  transition: opacity 150ms ease;
}
.up-btn.uploading .up-pct { opacity: 1; }
.up-label {
  white-space: nowrap;
  transition: opacity 140ms ease;
}
.up-btn.uploading .up-label { opacity: 0; }
`,
    js: `
const stageEl = document.getElementById('upStage');
const btn = document.getElementById('upBtn');
const arc = document.getElementById('upArc');
const pctEl = document.getElementById('upPct');
const label = document.getElementById('upLabel');
const idle = FORMA.createIdleController(stageEl, 2400);

let phase = 'idle', prog = 0, hold = 0;
const wS = new FORMA.Spring(192, { stiffness: 300, damping: 24 });

function startUpload() {
  phase = 'uploading';
  prog = 0;
  btn.classList.remove('done');
  btn.classList.add('uploading');
  wS.set(58);
}
function completeUpload() {
  phase = 'done';
  hold = 1.4;
  btn.classList.remove('uploading');
  btn.classList.add('done');
  wS.set(174);
  label.textContent = 'Uploaded ✓';
}
function reset() {
  phase = 'idle';
  prog = 0;
  btn.classList.remove('uploading', 'done');
  wS.set(192);
  label.textContent = '↑ Upload Asset';
  arc.style.strokeDashoffset = '157';
}

btn.addEventListener('click', () => {
  if (phase === 'idle') startUpload();
  else if (phase === 'done') reset();
  idle.markInput();
});

let pause = 0.55;
FORMA.createLoop(({ dt }) => {
  const spd = Number(FORMA.params.uploadSpeed) || 1;
  if (phase === 'uploading') {
    prog = Math.min(1, prog + dt * 0.65 * spd);
    arc.style.strokeDashoffset = (157 * (1 - prog)).toFixed(2);
    pctEl.textContent = Math.round(prog * 100) + '%';
    if (prog >= 1) completeUpload();
  } else if (phase === 'done') {
    hold -= dt;
    if (hold <= 0 && idle.idle) reset();
  } else if (idle.idle) {
    pause -= dt;
    if (pause <= 0) { pause = 0.7; startUpload(); }
  }
  btn.style.width = wS.step(dt).toFixed(1) + 'px';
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
    summaryZh: '代码指令胶囊点击后，复制图标丝滑旋转淡出并绘制出绿色对勾与 Copied 反馈。',
    summaryEn: 'Copy icon smoothly cross-morphing into a crisp checkmark and Copied state.',
    tags: ['微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '成功提示色', labelEn: 'Success Color', type: 'color', defaultValue: '#34c759' },
      { key: 'resetDelay', labelZh: '停留时长', labelEn: 'Hold Time', type: 'range', defaultValue: 1.5, min: 0.8, max: 3.0, step: 0.1, unit: 's' },
    ],
    designNotes: {
      intentZh: '用毫秒级图标旋转交叉变形与弹性微震反馈替代粗糙的浏览器复制弹窗。',
      intentEn: 'Replaces noisy copy toasts with an in-place icon cross-morph and spring confirmation.',
      useCasesZh: ['CLI 安装命令胶囊', 'API Key 复制条', '分享链接快捷拷贝'],
      useCasesEn: ['CLI install snippets', 'API key chips', 'Share-link copy bars'],
      engineeringZh: ['双图标叠层由单一 Spring 交叉驱动缩放、旋转和 SVG 对勾描边。'],
      engineeringEn: ['Cross-fades copy and check icons via a single Spring driving scale, rotation, and stroke-dashoffset.'],
    },
    html: `
<div class="cp-wrap" id="cpWrap">
  <button class="cp-chip" id="cpChip">
    <span class="cp-code mono">pnpm dlx forma-ui@latest</span>
    <span class="cp-divider"></span>
    <span class="cp-action">
      <span class="cp-ico-stack">
        <svg class="cp-ico" id="icoCopy" viewBox="0 0 20 20" width="16" height="16">
          <rect x="7" y="7" width="9" height="9" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/>
          <path d="M5 13H4a1.5 1.5 0 0 1-1.5-1.5v-7A1.5 1.5 0 0 1 4 3h7a1.5 1.5 0 0 1 1.5 1.5V5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
        </svg>
        <svg class="cp-ico" id="icoCheck" viewBox="0 0 20 20" width="16" height="16">
          <path id="cpCheckPath" d="M4.5 10.5L8.2 14.2L15.8 6.2" fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="20" stroke-dashoffset="20"/>
        </svg>
      </span>
      <span class="cp-txt" id="cpTxt">Copy</span>
    </span>
  </button>
</div>`,
    css: `
.cp-wrap { display: flex; align-items: center; justify-content: center; }
.cp-chip {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 13px 18px;
  border-radius: 99px;
  background: var(--card-bg);
  border: 1px solid var(--line-strong);
  box-shadow: 0 16px 34px rgba(0,0,0,0.08);
  color: var(--ink);
  cursor: pointer;
  transition: border-color 180ms ease;
  will-change: transform;
}
[data-theme="dark"] .cp-chip { box-shadow: 0 18px 40px rgba(0,0,0,0.48); }
.cp-chip.copied { border-color: var(--accent); }
.cp-code { font-size: 13px; color: var(--ink); }
.cp-divider { width: 1px; height: 18px; background: var(--line-strong); }
.cp-action { display: flex; align-items: center; gap: 7px; min-width: 68px; font-size: 12.5px; font-weight: 600; color: var(--ink-2); }
.cp-chip.copied .cp-action { color: var(--accent); }
.cp-ico-stack { position: relative; width: 16px; height: 16px; }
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
const sc = new FORMA.Spring(1, { stiffness: 400, damping: 20 });

function triggerCopy() {
  copied = true;
  hold = Number(FORMA.params.resetDelay) || 1.5;
  chip.classList.add('copied');
  txt.textContent = 'Copied';
  morph.set(1);
  sc.impulse(-2.2);
}
function resetCopy() {
  copied = false;
  chip.classList.remove('copied');
  txt.textContent = 'Copy';
  morph.set(0);
}

chip.addEventListener('click', () => {
  if (!copied) triggerCopy();
  else resetCopy();
  idle.markInput();
});

let demoPause = 0.65;
FORMA.createLoop(({ dt }) => {
  if (copied) {
    hold -= dt;
    if (hold <= 0) resetCopy();
  } else if (idle.idle) {
    demoPause -= dt;
    if (demoPause <= 0) { demoPause = 0.85; triggerCopy(); }
  }

  const m = FORMA.clamp(morph.step(dt), 0, 1);
  const s = sc.step(dt);
  chip.style.transform = 'scale(' + s.toFixed(3) + ')';
  icoCopy.style.opacity = (1 - m).toFixed(3);
  icoCopy.style.transform = 'scale(' + (1 - m * 0.45).toFixed(3) + ') rotate(' + (-m * 45).toFixed(1) + 'deg)';
  icoCheck.style.opacity = m.toFixed(3);
  icoCheck.style.transform = 'scale(' + (0.6 + m * 0.4).toFixed(3) + ')';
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
    summaryZh: '水平阻尼确认滑轨，抵达末端自动触发磁吸锁定与扩散确认涟漪。',
    summaryEn: 'Horizontal confirmation rail with magnetic end-lock detent and confirmation ripple.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '确认主题色', labelEn: 'Action Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'damping', labelZh: '滑轨阻尼', labelEn: 'Rail Damping', type: 'range', defaultValue: 24, min: 14, max: 38, step: 1 },
    ],
    designNotes: {
      intentZh: '面向移动端与高确认成本操作的水平滑轨，滑至 82% 即产生明显磁吸锁死手感。',
      intentEn: 'Touch-first horizontal confirmation rail with magnetic end-lock past 82% travel.',
      useCasesZh: ['生产部署滑动确认', '订单支付滑轨', '紧急呼叫/报警滑条'],
      useCasesEn: ['Deploy confirmations', 'Payment swipe rails', 'Emergency slide triggers'],
      engineeringZh: ['在滑轨末端 82% 处接入磁性吸附阈值，完成后触发扩散环与弹性缩放。'],
      engineeringEn: ['Snaps magnetically past 82% travel and fires a radial confirmation ripple on completion.'],
    },
    html: `
<div class="sa-wrap" id="saWrap">
  <div class="sa-rail" id="saRail">
    <div class="sa-fill" id="saFill"></div>
    <div class="sa-ripple" id="saRipple"></div>
    <span class="sa-label" id="saLabel">Slide to Deploy ››</span>
    <div class="sa-knob" id="saKnob">
      <svg viewBox="0 0 20 20" width="17" height="17"><path id="saIcon" d="M7 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </div>
  </div>
</div>`,
    css: `
.sa-wrap { display: flex; align-items: center; justify-content: center; }
.sa-rail {
  position: relative;
  width: 332px;
  height: 60px;
  padding: 5px;
  border-radius: 99px;
  background: var(--card-bg);
  border: 1px solid var(--line-strong);
  box-shadow: 0 16px 36px rgba(0,0,0,0.09), inset 0 2px 6px rgba(0,0,0,0.04);
  display: flex;
  align-items: center;
  overflow: hidden;
  touch-action: none;
}
[data-theme="dark"] .sa-rail { box-shadow: 0 18px 40px rgba(0,0,0,0.48); }
.sa-fill {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 50px;
  background: var(--accent);
  opacity: 0.18;
  pointer-events: none;
  transition: opacity 220ms ease;
}
.sa-rail.done .sa-fill { opacity: 0.94; }
.sa-ripple {
  position: absolute;
  right: 30px;
  top: 50%;
  width: 16px;
  height: 16px;
  margin: -8px 0 0 -8px;
  border-radius: 50%;
  border: 2px solid #ffffff;
  opacity: 0;
  pointer-events: none;
}
.sa-label {
  position: relative;
  z-index: 2;
  width: 100%;
  text-align: center;
  padding-left: 26px;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--ink-2);
  pointer-events: none;
  transition: color 200ms ease;
}
.sa-rail.done .sa-label { color: #ffffff; padding-left: 0; padding-right: 26px; }
.sa-knob {
  position: absolute;
  top: 5px;
  left: 5px;
  z-index: 4;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: var(--accent);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 6px 16px rgba(0,122,255,0.34);
  cursor: grab;
  will-change: transform;
}
.sa-rail.done .sa-knob { background: #ffffff; color: var(--accent); }
.sa-knob:active { cursor: grabbing; }
`,
    js: `
const wrap = document.getElementById('saWrap');
const rail = document.getElementById('saRail');
const fill = document.getElementById('saFill');
const ripple = document.getElementById('saRipple');
const label = document.getElementById('saLabel');
const knob = document.getElementById('saKnob');
const icon = document.getElementById('saIcon');
const idle = FORMA.createIdleController(wrap, 2400);

const maxX = 332 - 60;
const xS = new FORMA.Spring(0, { stiffness: 280, damping: 24 });
function syncParams() { xS.damping = Number(FORMA.params.damping) || 24; }
syncParams();
FORMA.onUpdate(syncParams);

let dragging = false, sx = 0, ox = 0, done = false, rip = 0, resetT = 0;

function setDone(v) {
  done = v;
  rail.classList.toggle('done', v);
  label.textContent = v ? 'Deployed Successfully' : 'Slide to Deploy ››';
  icon.setAttribute('d', v ? 'M5 10.5L8.5 14L15.5 6.5' : 'M7 5l5 5-5 5');
  if (v) { rip = 1; resetT = 1.45; }
}

knob.addEventListener('pointerdown', (e) => {
  dragging = true;
  setDone(false);
  sx = e.clientX;
  ox = xS.value;
  knob.setPointerCapture(e.pointerId);
  idle.markInput();
});
knob.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  let nx = FORMA.clamp(ox + (e.clientX - sx), 0, maxX);
  if (nx > maxX * 0.84) nx = FORMA.lerp(nx, maxX, 0.72);
  xS.set(nx);
  idle.markInput();
});
knob.addEventListener('pointerup', () => {
  if (!dragging) return;
  dragging = false;
  if (xS.target > maxX * 0.8) {
    xS.set(maxX);
    setDone(true);
  } else {
    xS.set(0);
  }
});

let demoT = 0;
FORMA.createLoop(({ dt }) => {
  if (idle.idle) {
    demoT += dt;
    if (demoT < 1.25) {
      const p = FORMA.smoothstep(0.15, 1.15, demoT);
      xS.set(p * maxX);
      if (p > 0.96 && !done) setDone(true);
    } else if (demoT < 2.2) {
      xS.set(maxX);
    } else if (demoT < 2.9) {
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
  knob.style.transform = 'translate3d(' + x.toFixed(2) + 'px,0,0)';
  fill.style.width = (x + 56).toFixed(1) + 'px';
  if (rip > 0) {
    rip = Math.max(0, rip - dt * 1.9);
    const sc = 1 + (1 - rip) * 14;
    ripple.style.opacity = (rip * 0.75).toFixed(3);
    ripple.style.transform = 'scale(' + sc.toFixed(2) + ')';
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
    summaryZh: '主行动按钮与右侧箭头分体触发器组合，点击弹性展开悬浮次级操作菜单。',
    summaryEn: 'Primary CTA paired with a spring-expanding secondary dropdown menu.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '主按钮色调', labelEn: 'Primary Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'stiffness', labelZh: '菜单弹性', labelEn: 'Menu Stiffness', type: 'range', defaultValue: 340, min: 180, max: 500, step: 20 },
    ],
    designNotes: {
      intentZh: '在保持主操作一键直达的同时，用弹性下拉面板收纳低频但重要的备选发布方式。',
      intentEn: 'Keeps the primary action one click away while revealing secondary variants in a spring menu.',
      useCasesZh: ['内容发布/定时发布按钮', 'Git Merge/Squash 菜单', '导出格式分体按钮'],
      useCasesEn: ['Publish / Schedule menus', 'Git merge split buttons', 'Export format selectors'],
      engineeringZh: ['单 Spring 同时驱动下拉菜单缩放、垂直浮起与右侧尖括号 180° 翻转。'],
      engineeringEn: ['Couples dropdown scale, vertical reveal, and chevron rotation to one damped Spring.'],
    },
    html: `
<div class="sp-stage" id="spStage">
  <div class="sp-group" id="spGroup">
    <button class="sp-main" id="spMain">Publish Now</button>
    <button class="sp-drop" id="spDrop" aria-label="More options">
      <svg id="spChev" viewBox="0 0 16 16" width="14" height="14"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </button>
  </div>
  <div class="sp-menu" id="spMenu">
    <button class="sp-item" data-act="Publish Now"><strong>Publish Now</strong><span class="mono">⌘↵</span></button>
    <button class="sp-item" data-act="Schedule Release"><strong>Schedule Release</strong><span class="mono">⌘S</span></button>
    <button class="sp-item" data-act="Export Bundle"><strong>Export Bundle</strong><span class="mono">⌘E</span></button>
  </div>
</div>`,
    css: `
.sp-stage {
  position: relative;
  height: 230px;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 22px;
}
.sp-group {
  display: flex;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 14px 30px rgba(0,122,255,0.28);
  will-change: transform;
}
.sp-main, .sp-drop {
  height: 46px;
  border: none;
  background: var(--accent);
  color: #ffffff;
  cursor: pointer;
  font-size: 13.5px;
  font-weight: 600;
  transition: filter 140ms ease;
}
.sp-main { padding: 0 20px; min-width: 158px; text-align: left; }
.sp-drop {
  width: 44px;
  border-left: 1px solid rgba(255,255,255,0.24);
  display: flex;
  align-items: center;
  justify-content: center;
}
.sp-main:hover, .sp-drop:hover { filter: brightness(1.08); }
#spChev { will-change: transform; }
.sp-menu {
  margin-top: 10px;
  width: 216px;
  padding: 6px;
  border-radius: 15px;
  background: var(--card-bg);
  border: 1px solid var(--line-strong);
  box-shadow: 0 20px 44px rgba(0,0,0,0.14);
  display: flex;
  flex-direction: column;
  gap: 3px;
  transform-origin: center top;
  will-change: transform, opacity;
}
[data-theme="dark"] .sp-menu { box-shadow: 0 22px 48px rgba(0,0,0,0.55); }
.sp-item {
  border: none;
  background: transparent;
  color: var(--ink);
  padding: 9px 11px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12.5px;
  cursor: pointer;
  transition: background 140ms ease;
}
.sp-item:hover { background: var(--card-surface); }
.sp-item span { font-size: 10px; color: var(--ink-2); }
`,
    js: `
const stageEl = document.getElementById('spStage');
const group = document.getElementById('spGroup');
const mainBtn = document.getElementById('spMain');
const dropBtn = document.getElementById('spDrop');
const chev = document.getElementById('spChev');
const menu = document.getElementById('spMenu');
const items = Array.from(menu.querySelectorAll('.sp-item'));
const idle = FORMA.createIdleController(stageEl, 2400);

let open = true;
const openS = new FORMA.Spring(1, { stiffness: 340, damping: 22 });
const pulseS = new FORMA.Spring(1, { stiffness: 400, damping: 20 });

function syncParams() { openS.stiffness = Number(FORMA.params.stiffness) || 340; }
syncParams();
FORMA.onUpdate(syncParams);

function setOpen(v) {
  open = v;
  openS.set(v ? 1 : 0);
  menu.style.pointerEvents = v ? 'auto' : 'none';
}

dropBtn.addEventListener('click', () => { setOpen(!open); idle.markInput(); });
mainBtn.addEventListener('click', () => {
  pulseS.impulse(-2.2);
  idle.markInput();
});
items.forEach((it) => {
  it.addEventListener('click', () => {
    mainBtn.textContent = it.dataset.act;
    pulseS.impulse(-2.0);
    setOpen(false);
    idle.markInput();
  });
});

let timer = 1.02;
FORMA.createLoop(({ dt }) => {
  if (idle.idle) {
    timer += dt;
    if (timer > 1.45) {
      timer = 0;
      setOpen(!open);
    }
  }
  const o = FORMA.clamp(openS.step(dt), 0, 1.15);
  const p = pulseS.step(dt);
  group.style.transform = 'scale(' + p.toFixed(3) + ')';
  chev.style.transform = 'rotate(' + (o * 180).toFixed(1) + 'deg)';
  menu.style.opacity = FORMA.clamp(o, 0, 1).toFixed(3);
  menu.style.transform = 'translate3d(0,' + ((1 - o) * -10).toFixed(2) + 'px,0) scale(' + (0.92 + o * 0.08).toFixed(3) + ')';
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
    summaryZh: '最小/最大双拇指区间滑块，内置碰撞防穿越保护与弹簧悬浮实时数值徽章。',
    summaryEn: 'Dual-thumb min/max slider with collision prevention and floating live value badges.',
    tags: ['微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '区间高亮色', labelEn: 'Range Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'minGap', labelZh: '最小间隔', labelEn: 'Min Gap', type: 'range', defaultValue: 120, min: 40, max: 250, step: 10 },
    ],
    designNotes: {
      intentZh: '清晰展示双向价格/区间过滤控件，防穿越约束与浮标读数确保操作直观无歧义。',
      intentEn: 'Provides intuitive dual-bound filtering with gap enforcement and live floating callout badges.',
      useCasesZh: ['电商价格区间筛选', '视频片段起止裁剪', '时间段过滤器'],
      useCasesEn: ['Price range filters', 'Media trim bars', 'Date/time window selectors'],
      engineeringZh: ['双 Spring 同步平滑两枚拇指位置与激活区段宽度，拖拽自动选择最近拇指。'],
      engineeringEn: ['Uses two Springs for min/max thumbs with nearest-thumb selection and gap clamping.'],
    },
    html: `
<div class="dr-card" id="drCard">
  <div class="dr-head mono">
    <span>PRICE RANGE</span>
    <strong id="drSummary">$240 — $760</strong>
  </div>
  <div class="dr-rail" id="drRail">
    <div class="dr-track"></div>
    <div class="dr-span" id="drSpan"></div>
    <div class="dr-thumb" id="thMin"><span class="dr-badge mono" id="bgMin">$240</span></div>
    <div class="dr-thumb" id="thMax"><span class="dr-badge mono" id="bgMax">$760</span></div>
  </div>
  <div class="dr-ticks mono">
    <span>$0</span><span>$250</span><span>$500</span><span>$750</span><span>$1000</span>
  </div>
</div>`,
    css: `
.dr-card {
  width: 396px;
  padding: 22px 24px 18px;
  border-radius: 20px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 18px 40px rgba(0,0,0,0.08);
  display: flex;
  flex-direction: column;
  gap: 24px;
}
[data-theme="dark"] .dr-card { box-shadow: 0 20px 44px rgba(0,0,0,0.48); }
.dr-head { display: flex; justify-content: space-between; align-items: baseline; font-size: 10px; color: var(--ink-2); letter-spacing: 0.08em; }
.dr-head strong { font-size: 14px; color: var(--ink); }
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
  height: 6px;
  border-radius: 99px;
  background: var(--card-surface);
  border: 1px solid var(--line);
}
.dr-span {
  position: absolute;
  height: 6px;
  border-radius: 99px;
  background: var(--accent);
  box-shadow: 0 0 12px rgba(0,122,255,0.35);
  pointer-events: none;
}
.dr-thumb {
  position: absolute;
  top: 50%;
  left: 0;
  width: 24px;
  height: 24px;
  margin: -12px 0 0 -12px;
  border-radius: 50%;
  background: #ffffff;
  border: 2.5px solid var(--accent);
  box-shadow: 0 4px 12px rgba(0,0,0,0.22);
  cursor: grab;
  will-change: transform;
}
.dr-thumb:active { cursor: grabbing; }
.dr-badge {
  position: absolute;
  bottom: 28px;
  left: 50%;
  transform: translateX(-50%);
  padding: 3px 7px;
  border-radius: 7px;
  background: var(--ink);
  color: var(--card-bg);
  font-size: 10px;
  font-weight: 600;
  white-space: nowrap;
  pointer-events: none;
}
.dr-ticks { display: flex; justify-content: space-between; font-size: 9.5px; color: var(--ink-3); margin-top: -12px; }
`,
    js: `
const card = document.getElementById('drCard');
const rail = document.getElementById('drRail');
const span = document.getElementById('drSpan');
const thMin = document.getElementById('thMin');
const thMax = document.getElementById('thMax');
const bgMin = document.getElementById('bgMin');
const bgMax = document.getElementById('bgMax');
const summary = document.getElementById('drSummary');
const idle = FORMA.createIdleController(card, 2300);

const minS = new FORMA.Spring(240, { stiffness: 300, damping: 24 });
const maxS = new FORMA.Spring(760, { stiffness: 300, damping: 24 });
let activeThumb = null;

function setValFromPointer(clientX) {
  const rect = rail.getBoundingClientRect();
  const val = FORMA.clamp(((clientX - rect.left) / rect.width) * 1000, 0, 1000);
  const gap = Number(FORMA.params.minGap) || 120;
  if (activeThumb === 'min') {
    minS.set(Math.min(val, maxS.target - gap));
  } else if (activeThumb === 'max') {
    maxS.set(Math.max(val, minS.target + gap));
  }
}

rail.addEventListener('pointerdown', (e) => {
  const rect = rail.getBoundingClientRect();
  const val = ((e.clientX - rect.left) / rect.width) * 1000;
  activeThumb = Math.abs(val - minS.value) <= Math.abs(val - maxS.value) ? 'min' : 'max';
  rail.setPointerCapture(e.pointerId);
  setValFromPointer(e.clientX);
  idle.markInput();
});
rail.addEventListener('pointermove', (e) => {
  if (!activeThumb) return;
  setValFromPointer(e.clientX);
  idle.markInput();
});
rail.addEventListener('pointerup', () => { activeThumb = null; });

FORMA.createLoop(({ dt, elapsed }) => {
  const gap = Number(FORMA.params.minGap) || 120;
  if (idle.idle) {
    const lo = 230 + Math.sin(elapsed * 1.1) * 130;
    const hi = 740 + Math.cos(elapsed * 0.9) * 150;
    minS.set(FORMA.clamp(lo, 40, hi - gap));
    maxS.set(FORMA.clamp(hi, lo + gap, 960));
  }
  const a = FORMA.clamp(minS.step(dt), 0, 1000);
  const b = FORMA.clamp(maxS.step(dt), 0, 1000);
  const w = rail.clientWidth || 348;
  const ax = (a / 1000) * w;
  const bx = (b / 1000) * w;
  thMin.style.transform = 'translate3d(' + ax.toFixed(1) + 'px,0,0)';
  thMax.style.transform = 'translate3d(' + bx.toFixed(1) + 'px,0,0)';
  span.style.left = ax.toFixed(1) + 'px';
  span.style.width = Math.max(0, bx - ax).toFixed(1) + 'px';
  const ra = Math.round(a);
  const rb = Math.round(b);
  bgMin.textContent = '$' + ra;
  bgMax.textContent = '$' + rb;
  summary.textContent = '$' + ra + ' — $' + rb;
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
    summaryZh: '控制中心风格触感音量胶囊，超界拖拽呈现弹性拉长并实时驱动扬声器声波弧线。',
    summaryEn: 'Sleek volume slider with elastic end-stretch and dynamically animated speaker wave icon.',
    tags: ['暗黑质感', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '声柱高亮色', labelEn: 'Bar Color', type: 'color', defaultValue: '#ffffff' },
      { key: 'elasticity', labelZh: '边界弹性', labelEn: 'Elasticity', type: 'range', defaultValue: 0.55, min: 0.2, max: 0.9, step: 0.05 },
    ],
    designNotes: {
      intentZh: '致敬 iOS / macOS 控制中心音量滑柱：极简玻璃胶囊、物理边界拉伸与分层声波图标。',
      intentEn: 'Honors iOS Control Center volume sliders with end-stretch physics and 3-tier speaker waves.',
      useCasesZh: ['媒体播放器音量条', '系统控制中心面板', '智能音箱控制台'],
      useCasesEn: ['Media player volume bars', 'OS control centers', 'Smart speaker UIs'],
      engineeringZh: ['在 0%/100% 边界通过 FORMA.rubberBand 拉伸胶囊比例并逐级淡入 3 道 SVG 声波。'],
      engineeringEn: ['Applies FORMA.rubberBand at 0%/100% bounds while progressively revealing 3 SVG sound arcs.'],
    },
    html: `
<div class="vr-wrap" id="vrWrap">
  <div class="vr-pill" id="vrPill">
    <div class="vr-fill" id="vrFill"></div>
    <div class="vr-content">
      <svg class="vr-spk" viewBox="0 0 24 24" width="22" height="22">
        <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/>
        <path id="w1" d="M15.2 9.2a4 4 0 0 1 0 5.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
        <path id="w2" d="M17.8 6.8a7.4 7.4 0 0 1 0 10.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
        <path id="w3" d="M20.3 4.6a10.6 10.6 0 0 1 0 14.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
      </svg>
      <span class="vr-val mono" id="vrVal">68%</span>
    </div>
  </div>
</div>`,
    css: `
.vr-wrap { display: flex; align-items: center; justify-content: center; }
.vr-pill {
  position: relative;
  width: 320px;
  height: 64px;
  border-radius: 20px;
  background: rgba(255,255,255,0.1);
  border: 1px solid rgba(255,255,255,0.18);
  box-shadow: 0 22px 48px rgba(0,0,0,0.48), inset 0 1px 0 rgba(255,255,255,0.18);
  overflow: hidden;
  cursor: ew-resize;
  touch-action: none;
  will-change: transform;
}
[data-theme="light"] .vr-pill {
  background: rgba(15,23,42,0.09);
  border-color: rgba(15,23,42,0.14);
  box-shadow: 0 16px 34px rgba(15,23,42,0.12);
}
.vr-fill {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 68%;
  background: var(--accent);
  opacity: 0.92;
  pointer-events: none;
}
[data-theme="light"] .vr-fill { background: #111827; }
.vr-content {
  position: relative;
  z-index: 2;
  height: 100%;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: #ffffff;
  mix-blend-mode: difference;
  pointer-events: none;
}
.vr-val { font-size: 14px; font-weight: 600; }
`,
    js: `
const wrap = document.getElementById('vrWrap');
const pill = document.getElementById('vrPill');
const fill = document.getElementById('vrFill');
const valEl = document.getElementById('vrVal');
const w1 = document.getElementById('w1');
const w2 = document.getElementById('w2');
const w3 = document.getElementById('w3');
const idle = FORMA.createIdleController(wrap, 2300);

const vol = new FORMA.Spring(0.68, { stiffness: 320, damping: 24 });
const stretchS = new FORMA.Spring(0, { stiffness: 260, damping: 18 });
let dragging = false;

function handleX(cx) {
  const r = pill.getBoundingClientRect();
  const raw = (cx - r.left) / r.width;
  vol.set(FORMA.clamp(raw, 0, 1));
  const k = Number(FORMA.params.elasticity) || 0.55;
  if (raw > 1) stretchS.set(FORMA.rubberBand((raw - 1) * 140, 110, k));
  else if (raw < 0) stretchS.set(FORMA.rubberBand(raw * 140, 110, k));
  else stretchS.set(0);
}

pill.addEventListener('pointerdown', (e) => {
  dragging = true;
  pill.setPointerCapture(e.pointerId);
  handleX(e.clientX);
  idle.markInput();
});
pill.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  handleX(e.clientX);
  idle.markInput();
});
pill.addEventListener('pointerup', () => { dragging = false; stretchS.set(0); });

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle) {
    const wave = 0.52 + 0.58 * Math.sin(elapsed * 1.25);
    vol.set(FORMA.clamp(wave, 0, 1));
    const k = Number(FORMA.params.elasticity) || 0.55;
    if (wave > 1) stretchS.set(FORMA.rubberBand((wave - 1) * 120, 110, k));
    else if (wave < 0) stretchS.set(FORMA.rubberBand(wave * 120, 110, k));
    else stretchS.set(0);
  }
  const v = FORMA.clamp(vol.step(dt), 0, 1);
  const ov = stretchS.step(dt);
  fill.style.width = (v * 100).toFixed(1) + '%';
  valEl.textContent = Math.round(v * 100) + '%';

  w1.style.opacity = FORMA.smoothstep(0.05, 0.25, v).toFixed(2);
  w2.style.opacity = FORMA.smoothstep(0.35, 0.6, v).toFixed(2);
  w3.style.opacity = FORMA.smoothstep(0.68, 0.9, v).toFixed(2);

  const sx = 1 + Math.abs(ov) / 240;
  const sy = 1 / Math.sqrt(sx);
  pill.style.transform = 'translate3d(' + (ov * 0.35).toFixed(2) + 'px,0,0) scaleX(' + sx.toFixed(3) + ') scaleY(' + sy.toFixed(3) + ')';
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
    summaryZh: '支持 0.5× 到 2.0× 的磁吸倍速刻度标尺，在磨砂胶囊视窗下弹性吸附每个播放速率。',
    summaryEn: 'Magnetic playback speed ruler (0.5x to 2.0x) sliding under a smooth frosted pill window.',
    tags: ['微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '窗口高亮色', labelEn: 'Window Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'stiffness', labelZh: '磁吸弹性', labelEn: 'Snap Stiffness', type: 'range', defaultValue: 320, min: 160, max: 480, step: 20 },
    ],
    designNotes: {
      intentZh: '让播客、视频播放器的倍速调节像拨动精密刻度盘一样直观且有节奏感。',
      intentEn: 'Makes media playback speed selection feel like flicking a calibrated hardware ruler.',
      useCasesZh: ['视频播放器倍速条', '播客音频变速器', '动效播放速率切换'],
      useCasesEn: ['Video player speed dials', 'Podcast tempo pickers', 'Animation speed switchers'],
      engineeringZh: ['点击任意倍速或左右拖拽标尺均会吸附至 6 档标准倍速，同时调整节拍指示灯频率。'],
      engineeringEn: ['Snaps clicks or drags cleanly to 6 calibrated speed stops while syncing the live tempo pulse.'],
    },
    html: `
<div class="ps-card" id="psCard">
  <div class="ps-top mono">
    <span class="ps-tempo"><i class="ps-dot" id="psDot"></i>PLAYBACK TEMPO</span>
    <strong id="psRead">1.0×</strong>
  </div>
  <div class="ps-pill-bar" id="psBar">
    <div class="ps-win" id="psWin"></div>
    <button class="ps-stop" data-i="0">0.5×</button>
    <button class="ps-stop" data-i="1">0.75×</button>
    <button class="ps-stop active" data-i="2">1.0×</button>
    <button class="ps-stop" data-i="3">1.25×</button>
    <button class="ps-stop" data-i="4">1.5×</button>
    <button class="ps-stop" data-i="5">2.0×</button>
  </div>
</div>`,
    css: `
.ps-card {
  width: 416px;
  padding: 20px 22px;
  border-radius: 20px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 18px 40px rgba(0,0,0,0.08);
  display: flex;
  flex-direction: column;
  gap: 16px;
}
[data-theme="dark"] .ps-card { box-shadow: 0 20px 44px rgba(0,0,0,0.48); }
.ps-top { display: flex; justify-content: space-between; align-items: center; font-size: 10px; color: var(--ink-2); letter-spacing: 0.08em; }
.ps-top strong { font-size: 18px; color: var(--accent); }
.ps-tempo { display: flex; align-items: center; gap: 7px; }
.ps-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--accent); display: inline-block; }
.ps-pill-bar {
  position: relative;
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  padding: 5px;
  border-radius: 14px;
  background: var(--card-surface);
  border: 1px solid var(--line);
}
.ps-win {
  position: absolute;
  top: 5px;
  left: 5px;
  width: calc((100% - 10px) / 6);
  height: 40px;
  border-radius: 10px;
  background: var(--card-bg);
  border: 1px solid var(--accent);
  box-shadow: 0 4px 12px rgba(0,122,255,0.18);
  pointer-events: none;
  will-change: transform;
}
.ps-stop {
  position: relative;
  z-index: 2;
  height: 40px;
  border: none;
  background: transparent;
  color: var(--ink-2);
  font-size: 12px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  transition: color 160ms ease;
}
.ps-stop.active { color: var(--accent); }
`,
    js: `
const card = document.getElementById('psCard');
const bar = document.getElementById('psBar');
const win = document.getElementById('psWin');
const read = document.getElementById('psRead');
const dot = document.getElementById('psDot');
const stops = Array.from(bar.querySelectorAll('.ps-stop'));
const idle = FORMA.createIdleController(card, 2300);

const speeds = [0.5, 0.75, 1.0, 1.25, 1.5, 2.0];
let idx = 2;
const posS = new FORMA.Spring(2, { stiffness: 320, damping: 24 });
function syncParams() { posS.stiffness = Number(FORMA.params.stiffness) || 320; }
syncParams();
FORMA.onUpdate(syncParams);

function select(i) {
  idx = FORMA.clamp(i, 0, speeds.length - 1);
  posS.set(idx);
  stops.forEach((b, k) => b.classList.toggle('active', k === idx));
  read.textContent = speeds[idx].toFixed(speeds[idx] % 0.5 === 0 ? 1 : 2) + '×';
}
stops.forEach((b, i) => b.addEventListener('click', () => { select(i); idle.markInput(); }));

let timer = 0.64, beat = 0;
FORMA.createLoop(({ dt }) => {
  if (idle.idle) {
    timer += dt;
    if (timer > 1.05) {
      timer = 0;
      select((idx + 1) % speeds.length);
    }
  }
  const p = posS.step(dt);
  const slotW = (bar.clientWidth - 10) / 6;
  win.style.transform = 'translate3d(' + (p * slotW).toFixed(2) + 'px,0,0)';
  beat += dt * speeds[idx] * 4.2;
  const pulse = 0.55 + 0.45 * Math.sin(beat);
  dot.style.opacity = pulse.toFixed(2);
  dot.style.transform = 'scale(' + (0.85 + pulse * 0.35).toFixed(2) + ')';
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
    summaryZh: '半透明硬件电池充能胶囊，内含涌动液面、上升气泡与实时滚动的等宽电量百分比。',
    summaryEn: 'Translucent battery capsule with undulating fluid level, rising charge bubbles, and rolling percentage.',
    tags: ['暗黑质感', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '充能液态色', labelEn: 'Charge Color', type: 'color', defaultValue: '#30d158' },
      { key: 'chargeRate', labelZh: '充能速率', labelEn: 'Charge Rate', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1, unit: 'x' },
    ],
    designNotes: {
      intentZh: '以流动充能液面和微光上升气泡赋予充电状态自然舒缓的生命力。',
      intentEn: 'Gives charging telemetry calm organic life through fluid surface waves and rising micro-bubbles.',
      useCasesZh: ['桌面/移动端充电小组件', '电动车/储能电量仪', '外设电量浮窗'],
      useCasesEn: ['Charging widgets', 'EV / power-station gauges', 'Accessory battery popovers'],
      engineeringZh: ['在 Canvas/SVG 内实时合成波浪液面与循环上升气泡，点击可立即切换充能档位。'],
      engineeringEn: ['Synthesizes an animated SVG wave surface and rising bubbles; click boosts charge level interactively.'],
    },
    html: `
<div class="bt-wrap" id="btWrap">
  <div class="bt-shell" id="btShell">
    <svg class="bt-svg" viewBox="0 0 260 96" width="260" height="96">
      <defs>
        <clipPath id="btClip"><rect x="4" y="4" width="252" height="88" rx="22"/></clipPath>
        <linearGradient id="btLiq" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.72"/>
          <stop offset="100%" stop-color="var(--accent)" stop-opacity="1"/>
        </linearGradient>
      </defs>
      <g clip-path="url(#btClip)">
        <path id="btWave" fill="url(#btLiq)" d=""/>
        <g id="btBubbles"></g>
      </g>
    </svg>
    <div class="bt-overlay">
      <span class="bt-bolt">⚡</span>
      <strong class="bt-pct mono" id="btPct">74%</strong>
      <span class="bt-sub mono" id="btSub">FAST CHARGE · 65W</span>
    </div>
  </div>
  <div class="bt-nub"></div>
</div>`,
    css: `
.bt-wrap {
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
}
.bt-shell {
  position: relative;
  width: 260px;
  height: 96px;
  border-radius: 26px;
  background: rgba(255,255,255,0.06);
  border: 2px solid rgba(255,255,255,0.24);
  box-shadow: 0 24px 52px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.24);
  overflow: hidden;
}
[data-theme="light"] .bt-shell {
  background: rgba(15,23,42,0.07);
  border-color: rgba(15,23,42,0.22);
  box-shadow: 0 18px 36px rgba(15,23,42,0.14);
}
.bt-nub {
  width: 8px;
  height: 34px;
  border-radius: 0 6px 6px 0;
  background: rgba(255,255,255,0.28);
}
[data-theme="light"] .bt-nub { background: rgba(15,23,42,0.25); }
.bt-svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.bt-overlay {
  position: relative;
  z-index: 2;
  height: 100%;
  padding: 0 22px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: #ffffff;
  text-shadow: 0 2px 10px rgba(0,0,0,0.45);
}
.bt-bolt { font-size: 20px; }
.bt-pct { font-size: 30px; font-weight: 700; letter-spacing: -0.03em; }
.bt-sub { font-size: 9px; letter-spacing: 0.08em; opacity: 0.85; text-align: right; max-width: 78px; line-height: 1.3; }
`,
    js: `
const wrap = document.getElementById('btWrap');
const waveEl = document.getElementById('btWave');
const bubG = document.getElementById('btBubbles');
const pctEl = document.getElementById('btPct');
const subEl = document.getElementById('btSub');
const idle = FORMA.createIdleController(wrap, 2400);

const NS = 'http://www.w3.org/2000/svg';
const bubbles = Array.from({ length: 10 }, (_, i) => {
  const c = document.createElementNS(NS, 'circle');
  c.setAttribute('fill', 'rgba(255,255,255,0.38)');
  bubG.appendChild(c);
  return {
    el: c,
    x: 20 + ((i * 29) % 190),
    y: 16 + ((i * 19) % 64),
    r: 2 + (i % 3) * 1.1,
    spd: 28 + (i % 4) * 14,
  };
});

let level = 0.58;
const lvlS = new FORMA.Spring(0.58, { stiffness: 120, damping: 20 });

wrap.addEventListener('click', () => {
  level = level >= 0.96 ? 0.22 : Math.min(1, level + 0.22);
  lvlS.set(level);
  idle.markInput();
});

FORMA.createLoop(({ dt, elapsed }) => {
  const rate = Number(FORMA.params.chargeRate) || 1;
  if (idle.idle) {
    level += dt * 0.14 * rate;
    if (level > 1.04) level = 0.18;
    lvlS.set(FORMA.clamp(level, 0.15, 1));
  }
  const v = FORMA.clamp(lvlS.step(dt), 0.08, 1);
  const edgeX = 4 + v * 252;

  let d = 'M0 0 L' + edgeX.toFixed(1) + ' 0 ';
  for (let y = 0; y <= 96; y += 8) {
    const wx = edgeX + Math.sin(y * 0.11 - elapsed * 5.2) * 5.5 * (v < 0.99 ? 1 : 0);
    d += 'L' + wx.toFixed(1) + ' ' + y + ' ';
  }
  d += 'L0 96 Z';
  waveEl.setAttribute('d', d);

  bubbles.forEach((b) => {
    b.x += b.spd * dt * rate;
    if (b.x > edgeX - 8) b.x = 12;
    b.el.setAttribute('cx', b.x.toFixed(1));
    b.el.setAttribute('cy', (b.y + Math.sin(elapsed * 3 + b.r) * 4).toFixed(1));
    b.el.setAttribute('r', b.r.toFixed(1));
    b.el.setAttribute('opacity', b.x < edgeX - 6 ? '0.45' : '0');
  });

  const pct = Math.round(v * 100);
  pctEl.textContent = pct + '%';
  subEl.textContent = pct >= 99 ? 'FULLY CHARGED' : 'FAST CHARGE · 65W';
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
    summaryZh: '精密 SVG 日月蚀形变切换按钮，在光芒太阳与群星环绕的新月间平滑弹性转换。',
    summaryEn: 'Crisp SVG eclipse morph toggle between a radiating sun and a crescent moon with twinkling stars.',
    tags: ['微交互', '暗色模式'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '日晖金主色', labelEn: 'Sun Accent', type: 'color', defaultValue: '#f59e0b' },
      { key: 'stiffness', labelZh: '日月蚀弹性', labelEn: 'Eclipse Spring', type: 'range', defaultValue: 260, min: 140, max: 440, step: 20 },
    ],
    designNotes: {
      intentZh: '利用 SVG 遮罩圆的偏心位移构成真实日蚀弯月形态，辅以星芒与光线旋转。',
      intentEn: 'Forms a crisp crescent moon via an offset SVG eclipse mask, paired with rotating sunbeams and stars.',
      useCasesZh: ['深浅模式主题开关', '阅读器护眼切换', 'OS 偏好设置按钮'],
      useCasesEn: ['Light/Dark theme toggles', 'Reader night mode switch', 'OS preference toggles'],
      engineeringZh: ['单一进度 Spring 同步控制滑块位移动画、日蚀遮罩位移、光线缩放与繁星闪烁。'],
      engineeringEn: ['One progress Spring drives knob slide, eclipse mask offset, ray scale, and star twinkle.'],
    },
    html: `
<div class="sm-stage" id="smStage">
  <button class="sm-toggle" id="smToggle" aria-label="Toggle theme">
    <span class="sm-sky" id="smSky">
      <i class="star s1"></i><i class="star s2"></i><i class="star s3"></i>
    </span>
    <span class="sm-knob" id="smKnob">
      <svg viewBox="0 0 40 40" width="34" height="34">
        <defs>
          <mask id="eclipseMask">
            <rect width="40" height="40" fill="#ffffff"/>
            <circle id="maskCut" cx="34" cy="12" r="10" fill="#000000"/>
          </mask>
        </defs>
        <g id="sunRays" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round">
          <line x1="20" y1="3" x2="20" y2="7"/>
          <line x1="20" y1="33" x2="20" y2="37"/>
          <line x1="3" y1="20" x2="7" y2="20"/>
          <line x1="33" y1="20" x2="37" y2="20"/>
          <line x1="8" y1="8" x2="10.8" y2="10.8"/>
          <line x1="29.2" y1="29.2" x2="32" y2="32"/>
          <line x1="32" y1="8" x2="29.2" y2="10.8"/>
          <line x1="10.8" y1="29.2" x2="8" y2="32"/>
        </g>
        <circle id="celestialBody" cx="20" cy="20" r="9.5" fill="var(--accent)" mask="url(#eclipseMask)"/>
      </svg>
    </span>
  </button>
  <span class="sm-label mono" id="smLabel">DAYLIGHT · SOLAR</span>
</div>`,
    css: `
.sm-stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}
.sm-toggle {
  position: relative;
  width: 148px;
  height: 74px;
  padding: 7px;
  border-radius: 99px;
  border: 1px solid var(--line-strong);
  background: linear-gradient(135deg, #bae6fd, #e0f2fe);
  box-shadow: 0 18px 40px rgba(0,0,0,0.12), inset 0 2px 6px rgba(255,255,255,0.65);
  cursor: pointer;
  overflow: hidden;
  transition: background 320ms ease, border-color 320ms ease;
}
.sm-toggle.night {
  background: linear-gradient(135deg, #0f172a, #1e1b4b);
  border-color: rgba(255,255,255,0.2);
  box-shadow: 0 20px 44px rgba(0,0,0,0.48), inset 0 2px 8px rgba(0,0,0,0.6);
}
.sm-sky { position: absolute; inset: 0; pointer-events: none; }
.star {
  position: absolute;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 0 8px #ffffff;
  opacity: 0;
  will-change: opacity, transform;
}
.s1 { left: 26px; top: 20px; }
.s2 { left: 48px; top: 44px; width: 3px; height: 3px; }
.s3 { left: 32px; top: 52px; width: 2.5px; height: 2.5px; }
.sm-knob {
  position: relative;
  z-index: 2;
  width: 58px;
  height: 58px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 6px 16px rgba(0,0,0,0.18);
  display: flex;
  align-items: center;
  justify-content: center;
  will-change: transform;
  transition: background 260ms ease;
}
.sm-toggle.night .sm-knob { background: #1e293b; box-shadow: 0 6px 18px rgba(0,0,0,0.55); }
.sm-label { font-size: 10px; letter-spacing: 0.12em; color: var(--ink-2); }
`,
    js: `
const stageEl = document.getElementById('smStage');
const toggle = document.getElementById('smToggle');
const knob = document.getElementById('smKnob');
const maskCut = document.getElementById('maskCut');
const rays = document.getElementById('sunRays');
const body = document.getElementById('celestialBody');
const stars = Array.from(document.querySelectorAll('.star'));
const label = document.getElementById('smLabel');
const idle = FORMA.createIdleController(stageEl, 2400);

let isNight = false;
const tS = new FORMA.Spring(0, { stiffness: 260, damping: 22 });
function syncParams() { tS.stiffness = Number(FORMA.params.stiffness) || 260; }
syncParams();
FORMA.onUpdate(syncParams);

function setNight(v) {
  isNight = v;
  tS.set(v ? 1 : 0);
  toggle.classList.toggle('night', v);
  label.textContent = v ? 'MIDNIGHT · LUNAR' : 'DAYLIGHT · SOLAR';
}

toggle.addEventListener('click', () => { setNight(!isNight); idle.markInput(); });

let timer = 1.1;
FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle) {
    timer += dt;
    if (timer > 1.55) {
      timer = 0;
      setNight(!isNight);
    }
  }
  const t = FORMA.clamp(tS.step(dt), 0, 1);
  knob.style.transform = 'translate3d(' + (t * 74).toFixed(2) + 'px,0,0)';
  // Eclipse mask slides into place to carve crescent moon
  const cx = FORMA.lerp(36, 25.5, t);
  const cy = FORMA.lerp(8, 15.5, t);
  maskCut.setAttribute('cx', cx.toFixed(2));
  maskCut.setAttribute('cy', cy.toFixed(2));
  // Sun rays rotate & shrink away in night mode
  const rayScale = Math.max(0, 1 - t * 1.35);
  const rayRot = elapsed * 18 + t * 65;
  rays.setAttribute('transform', 'translate(20 20) rotate(' + rayRot.toFixed(1) + ') scale(' + rayScale.toFixed(3) + ') translate(-20 -20)');
  rays.setAttribute('opacity', rayScale.toFixed(2));
  body.setAttribute('fill', t > 0.55 ? '#e2e8f0' : (FORMA.params.accent || '#f59e0b'));

  stars.forEach((s, i) => {
    const twinkle = 0.55 + 0.45 * Math.sin(elapsed * 4.5 + i * 2.1);
    s.style.opacity = (t * twinkle).toFixed(2);
    s.style.transform = 'scale(' + (0.6 + t * 0.5 * twinkle).toFixed(2) + ')';
  });
});
`,
  },
];
