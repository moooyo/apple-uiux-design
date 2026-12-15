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
      { key: 'accent', labelZh: '思维主色', labelEn: 'Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="wrap">
  <button class="pill" id="pill" type="button">
    <span class="border-sweep" id="borderSweep"></span>
    <span class="pill-inner">
      <span class="orb-icon">
        <svg viewBox="0 0 24 24" width="18" height="18" id="sparkSvg">
          <path d="M12 2.5L14.4 9.6L21.5 12L14.4 14.4L12 21.5L9.6 14.4L2.5 12L9.6 9.6Z" fill="currentColor"/>
        </svg>
      </span>
      <span class="label-box">
        <span class="shimmer-text" id="phaseText">Analyzing context architecture…</span>
      </span>
      <span class="timer mono" id="timer">0.0s</span>
    </span>
  </button>
  <div class="dots" id="dots">
    <span class="d active"></span><span class="d"></span><span class="d"></span><span class="d"></span>
  </div>
</div>
`,
    css: `
.wrap { display: flex; flex-direction: column; align-items: center; gap: 14px; }
.pill {
  position: relative;
  border: 0;
  padding: 1.5px;
  border-radius: 999px;
  background: var(--line-strong);
  cursor: pointer;
  overflow: hidden;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.08);
  transition: transform 160ms ease;
}
.pill:active { transform: scale(0.97); }
[data-theme="dark"] .pill { box-shadow: 0 16px 38px rgba(0, 0, 0, 0.52); }
.border-sweep {
  position: absolute;
  inset: -40px;
  background: conic-gradient(from 0deg, transparent 0deg, var(--accent) 55deg, #a855f7 105deg, transparent 160deg);
  pointer-events: none;
}
.pill-inner {
  position: relative;
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 11px 18px 11px 14px;
  border-radius: 999px;
  background: var(--card-bg);
  color: var(--ink);
}
.orb-icon {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 12%, transparent);
}
.label-box {
  min-width: 224px;
  text-align: left;
  overflow: hidden;
}
.shimmer-text {
  display: inline-block;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: -0.01em;
  background: linear-gradient(90deg, var(--ink-2) 0%, var(--ink-2) 34%, var(--accent) 50%, var(--ink-2) 66%, var(--ink-2) 100%);
  background-size: 240% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.timer {
  font-size: 11px;
  color: var(--ink-3);
  padding: 3px 8px;
  border-radius: 999px;
  background: var(--card-surface);
}
.dots { display: flex; gap: 6px; }
.d {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--line-strong);
  transition: width 260ms cubic-bezier(0.22, 1, 0.36, 1), background-color 260ms ease;
}
.d.active { width: 20px; background: var(--accent); }
`,
    js: `
const phases = [
  'Analyzing context architecture…',
  'Mapping semantic dependencies…',
  'Verifying optical edge cases…',
  'Synthesizing concise response…',
];
const pill = document.getElementById('pill');
const borderSweep = document.getElementById('borderSweep');
const sparkSvg = document.getElementById('sparkSvg');
const phaseText = document.getElementById('phaseText');
const timerEl = document.getElementById('timer');
const dotEls = Array.from(document.querySelectorAll('#dots .d'));

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

const idle = FORMA.createIdleController(stage, 2400);
const slideS = new FORMA.Spring(0, { stiffness: 260, damping: 22 });
let idx = 0;
let phaseClock = 0;

function setPhase(next) {
  idx = ((next % phases.length) + phases.length) % phases.length;
  phaseText.textContent = phases[idx];
  slideS.snap(10);
  slideS.set(0);
  dotEls.forEach((d, i) => d.classList.toggle('active', i === idx));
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
  if (idle.idle && phaseClock > 2.4) {
    phaseClock = 0;
    setPhase(idx + 1);
  }

  const deg = (elapsed * 145 * spd) % 360;
  borderSweep.style.transform = 'rotate(' + deg.toFixed(1) + 'deg)';
  borderSweep.style.opacity = String(FORMA.clamp(0.45 * glow, 0.2, 1));
  sparkSvg.style.transform = 'rotate(' + (elapsed * 70 * spd).toFixed(1) + 'deg) scale(' + (0.92 + 0.12 * Math.sin(elapsed * 4)).toFixed(3) + ')';

  const pos = ((elapsed * 115 * spd) % 240) - 20;
  phaseText.style.backgroundPosition = (200 - pos).toFixed(1) + '% 0%';
  const y = slideS.step(dt);
  phaseText.style.transform = 'translateY(' + y.toFixed(2) + 'px)';
  phaseText.style.opacity = String(FORMA.clamp(1 - Math.abs(y) / 14, 0.2, 1));
  timerEl.textContent = (elapsed % 9.9).toFixed(1) + 's';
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
    html: `
<canvas id="orbCv"></canvas>
<div class="hud mono" id="hud"><span class="live-dot"></span><span id="hudText">Listening · -14 dB</span></div>
`,
    css: `
#orbCv { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; }
.hud {
  position: absolute;
  bottom: 18px;
  left: 50%;
  transform: translateX(-50%);
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 11px;
  background: var(--glass-bg);
  border: 1px solid var(--line-strong);
  color: var(--ink);
  backdrop-filter: blur(12px);
  pointer-events: none;
}
.live-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 10px var(--accent);
}
`,
    js: `
const canvas = document.getElementById('orbCv');
const ctx = canvas.getContext('2d');
const hudText = document.getElementById('hudText');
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
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 2200);
const boostS = new FORMA.Spring(0, { stiffness: 180, damping: 16 });
const oxS = new FORMA.Spring(0, { stiffness: 120, damping: 18 });
const oyS = new FORMA.Spring(0, { stiffness: 120, damping: 18 });
let px = 0.5, py = 0.5, pressed = false;

stage.addEventListener('pointermove', (e) => {
  const r = stage.getBoundingClientRect();
  px = FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 1);
  py = FORMA.clamp((e.clientY - r.top) / Math.max(1, r.height), 0, 1);
});
stage.addEventListener('pointerdown', () => { pressed = true; boostS.set(1.2); });
window.addEventListener('pointerup', () => { pressed = false; boostS.set(0); });

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const accent = hexRgb(params.accent, [56, 189, 248]);
  const sec = [139, 92, 246];
  const amp = Number(params.amplitude) || 1.1;
  const turb = Number(params.turbulence) || 1.0;

  if (idle.idle) {
    oxS.set(Math.sin(elapsed * 0.8) * 6);
    oyS.set(Math.cos(elapsed * 0.65) * 5);
  } else {
    oxS.set((px - 0.5) * 26);
    oyS.set((py - 0.5) * 20);
  }
  const boost = boostS.step(dt);
  const cx = W * 0.5 + oxS.step(dt);
  const cy = H * 0.46 + oyS.step(dt);
  const baseR = Math.min(W, H) * 0.25;

  // Simulated natural speech cadence envelope
  const speech =
    0.42 +
    0.32 * Math.sin(elapsed * 3.8) * Math.sin(elapsed * 1.45) +
    0.26 * Math.abs(Math.sin(elapsed * 6.2)) +
    boost * 0.65;
  const energy = speech * amp;

  ctx.fillStyle = dark ? '#050507' : '#f4f6fa';
  ctx.fillRect(0, 0, W, H);

  // Outer acoustic ripple halo
  for (let r = 0; r < 2; r++) {
    const p = (elapsed * 0.55 + r * 0.5) % 1;
    const rad = baseR * (1.05 + p * 0.85);
    ctx.strokeStyle = rgba(accent, (1 - p) * (dark ? 0.34 : 0.26));
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Soft ambient bloom
  const bg = ctx.createRadialGradient(cx, cy, baseR * 0.2, cx, cy, baseR * 1.8);
  bg.addColorStop(0, rgba(accent, dark ? 0.34 : 0.22));
  bg.addColorStop(0.55, rgba(sec, dark ? 0.14 : 0.08));
  bg.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.arc(cx, cy, baseR * 1.8, 0, Math.PI * 2);
  ctx.fill();

  // 4 layered fluid Fourier plasma shells
  ctx.save();
  if (dark) ctx.globalCompositeOperation = 'lighter';
  const segs = 120;
  for (let layer = 0; layer < 4; layer++) {
    const f = layer / 3;
    const col = layer % 2 === 0 ? accent : sec;
    const rad = baseR * (0.84 + f * 0.16);
    ctx.beginPath();
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const d1 = Math.sin(a * 3 + elapsed * (2.6 + layer * 0.5) * turb + layer) * 9 * energy;
      const d2 = Math.cos(a * 5 - elapsed * (1.9 + layer * 0.3) * turb) * 5 * energy;
      const d3 = Math.sin(a * 2 + elapsed * 1.1) * 4;
      const rr = rad + d1 + d2 + d3;
      const x = cx + Math.cos(a) * rr;
      const y = cy + Math.sin(a) * rr;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    const lg = ctx.createRadialGradient(cx - rad * 0.25, cy - rad * 0.25, 4, cx, cy, rad * 1.2);
    lg.addColorStop(0, rgba([255, 255, 255], dark ? 0.28 : 0.55));
    lg.addColorStop(0.5, rgba(col, dark ? 0.32 : 0.24));
    lg.addColorStop(1, rgba(col, dark ? 0.08 : 0.06));
    ctx.fillStyle = lg;
    ctx.fill();
    ctx.strokeStyle = rgba(col, dark ? 0.58 : 0.52);
    ctx.lineWidth = 1.4;
    ctx.stroke();
  }
  ctx.restore();

  // Glass dome specular highlight
  const spec = ctx.createRadialGradient(cx - baseR * 0.32, cy - baseR * 0.34, 2, cx - baseR * 0.2, cy - baseR * 0.2, baseR * 0.7);
  spec.addColorStop(0, 'rgba(255,255,255,0.68)');
  spec.addColorStop(0.45, 'rgba(255,255,255,0.12)');
  spec.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = spec;
  ctx.beginPath();
  ctx.arc(cx, cy, baseR * 0.85, 0, Math.PI * 2);
  ctx.fill();

  const db = Math.round(-28 + energy * 18);
  hudText.textContent = (pressed ? 'Capturing · ' : 'Listening · ') + db + ' dB';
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
      { key: 'magnetism', labelZh: '磁吸偏移', labelEn: 'Magnet Pull', type: 'range', defaultValue: 10, min: 4, max: 18, step: 1, unit: 'px' },
      { key: 'glowStrength', labelZh: '聚焦辉光', labelEn: 'Focus Glow', type: 'range', defaultValue: 1.0, min: 0.3, max: 1.8, step: 0.1 },
      { key: 'accent', labelZh: '光环主色', labelEn: 'Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="mp-shell">
  <div class="mp-bar" id="mpBar">
    <div class="mp-glow" id="mpGlow"></div>
    <div class="mp-input-row">
      <span class="mp-spark">✦</span>
      <span class="mp-query" id="mpQuery">Summarize Q4 design review notes</span>
      <span class="mp-caret" id="mpCaret"></span>
      <button class="mp-send" id="mpSend" type="button">↑</button>
    </div>
  </div>
  <div class="mp-chips" id="mpChips">
    <button class="mp-chip active" data-prompt="Summarize Q4 design review notes">Summarize</button>
    <button class="mp-chip" data-prompt="Refactor spring hook for 120Hz displays">Refactor</button>
    <button class="mp-chip" data-prompt="Explain SDF glass refraction shaders">Explain</button>
    <button class="mp-chip" data-prompt="Design an OLED spatial audio widget">Design</button>
  </div>
</div>
`,
    css: `
.mp-shell { width: 420px; max-width: 90%; display: flex; flex-direction: column; gap: 12px; align-items: center; }
.mp-bar {
  position: relative;
  width: 100%;
  border-radius: 20px;
  padding: 1.5px;
  background: var(--line-strong);
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}
[data-theme="dark"] .mp-bar { box-shadow: 0 18px 44px rgba(0, 0, 0, 0.52); }
.mp-glow {
  position: absolute;
  inset: -2px;
  background: radial-gradient(circle at 50% 50%, var(--accent), transparent 65%);
  opacity: 0.55;
  pointer-events: none;
}
.mp-input-row {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 11px 12px 11px 16px;
  border-radius: 18.5px;
  background: var(--card-bg);
}
.mp-spark { color: var(--accent); font-size: 14px; }
.mp-query {
  flex: 1;
  font-size: 13.5px;
  color: var(--ink);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.mp-caret {
  width: 2px;
  height: 16px;
  border-radius: 2px;
  background: var(--accent);
}
.mp-send {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 0;
  background: var(--accent);
  color: #fff;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  display: grid;
  place-items: center;
}
.mp-chips { display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; }
.mp-chip {
  padding: 7px 14px;
  border-radius: 999px;
  border: 1px solid var(--line-strong);
  background: var(--card-bg);
  color: var(--ink-2);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  will-change: transform;
  transition: color 180ms ease, border-color 180ms ease, background-color 180ms ease;
}
.mp-chip.active {
  color: var(--accent);
  border-color: color-mix(in srgb, var(--accent) 55%, transparent);
  background: color-mix(in srgb, var(--accent) 10%, var(--card-bg));
}
`,
    js: `
const bar = document.getElementById('mpBar');
const glow = document.getElementById('mpGlow');
const queryEl = document.getElementById('mpQuery');
const caret = document.getElementById('mpCaret');
const sendBtn = document.getElementById('mpSend');
const chips = Array.from(document.querySelectorAll('.mp-chip'));

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

const idle = FORMA.createIdleController(stage, 2400);
const springs = chips.map(() => ({
  x: new FORMA.Spring(0, { stiffness: 260, damping: 18 }),
  y: new FORMA.Spring(0, { stiffness: 260, damping: 18 }),
}));
let activeIdx = 0;
let ptrX = 0, ptrY = 0;
let cycleClock = 0;
let targetText = chips[0].dataset.prompt;
let typedLen = targetText.length;

function selectChip(i) {
  activeIdx = ((i % chips.length) + chips.length) % chips.length;
  chips.forEach((c, idx) => c.classList.toggle('active', idx === activeIdx));
  targetText = chips[activeIdx].dataset.prompt;
  typedLen = 0;
}

chips.forEach((c, i) => {
  c.addEventListener('click', () => { idle.markInput(); cycleClock = 0; selectChip(i); });
});
sendBtn.addEventListener('click', () => { idle.markInput(); cycleClock = 0; selectChip(activeIdx + 1); });

stage.addEventListener('pointermove', (e) => {
  ptrX = e.clientX;
  ptrY = e.clientY;
});

FORMA.createLoop(({ dt, elapsed }) => {
  const pull = Number(params.magnetism) || 10;
  const glowStr = Number(params.glowStrength) || 1.0;

  cycleClock += dt;
  if (idle.idle && cycleClock > 2.2) {
    cycleClock = 0;
    selectChip(activeIdx + 1);
  }

  if (typedLen < targetText.length) {
    typedLen = Math.min(targetText.length, typedLen + dt * 48);
    queryEl.textContent = targetText.slice(0, Math.ceil(typedLen));
  }
  caret.style.opacity = String((0.35 + 0.65 * Math.abs(Math.sin(elapsed * 4.2))).toFixed(2));

  // Focus glow position
  const br = bar.getBoundingClientRect();
  const gx = idle.idle ? 50 + Math.sin(elapsed * 1.4) * 38 : FORMA.clamp(((ptrX - br.left) / Math.max(1, br.width)) * 100, 0, 100);
  glow.style.background = 'radial-gradient(circle at ' + gx.toFixed(1) + '% 50%, var(--accent), transparent 62%)';
  glow.style.opacity = String(FORMA.clamp(0.45 * glowStr, 0.15, 0.95));

  // Magnetic pull on each chip
  chips.forEach((chip, i) => {
    const r = chip.getBoundingClientRect();
    const cx = r.left + r.width * 0.5;
    const cy = r.top + r.height * 0.5;
    if (idle.idle) {
      const lift = i === activeIdx ? -3.5 - Math.sin(elapsed * 3.5) * 2 : 0;
      springs[i].x.set(0);
      springs[i].y.set(lift);
    } else {
      const dx = ptrX - cx;
      const dy = ptrY - cy;
      const d = Math.hypot(dx, dy);
      if (d < 85) {
        const f = (1 - d / 85) * pull;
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
      { key: 'tokensPerSec', labelZh: '输出速率', labelEn: 'Token Rate', type: 'range', defaultValue: 92, min: 30, max: 180, step: 4, unit: 't/s' },
      { key: 'caretGlow', labelZh: '光标辉光', labelEn: 'Caret Glow', type: 'range', defaultValue: 1.2, min: 0.4, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '高光主色', labelEn: 'Caret Color', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
<div class="term" id="term">
  <div class="term-head">
    <div class="lights"><span></span><span></span><span></span></div>
    <div class="term-title mono">forma-agent · stream</div>
    <div class="tok-badge mono" id="tokBadge">92 tok/s</div>
  </div>
  <pre class="term-body mono"><code id="codeOut"></code><span class="caret" id="caret"></span></pre>
</div>
`,
    css: `
.term {
  width: 444px;
  max-width: 92%;
  border-radius: 16px;
  background: var(--card-bg);
  border: 1px solid var(--line-strong);
  box-shadow: 0 24px 54px rgba(0, 0, 0, 0.42);
  overflow: hidden;
  cursor: pointer;
}
[data-theme="light"] .term { box-shadow: 0 18px 42px rgba(15, 23, 42, 0.12); }
.term-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px;
  border-bottom: 1px solid var(--line);
  background: var(--card-surface);
}
.lights { display: flex; gap: 6px; }
.lights span { width: 9px; height: 9px; border-radius: 50%; background: var(--line-strong); }
.lights span:nth-child(1) { background: #ff5f56; }
.lights span:nth-child(2) { background: #ffbd2e; }
.lights span:nth-child(3) { background: #27c93f; }
.term-title { font-size: 11px; color: var(--ink-2); }
.tok-badge {
  font-size: 10px;
  font-weight: 600;
  color: var(--accent);
  padding: 3px 8px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 14%, transparent);
}
.term-body {
  margin: 0;
  padding: 16px 18px;
  height: 174px;
  font-size: 12px;
  line-height: 1.68;
  color: var(--ink);
  white-space: pre-wrap;
  overflow: hidden;
}
.caret {
  display: inline-block;
  width: 7px;
  height: 14px;
  margin-left: 2px;
  vertical-align: -2px;
  border-radius: 2px;
  background: var(--accent);
}
`,
    js: `
const snippet = [
  'const spring = new Spring(0, { stiffness: 280, damping: 24 });',
  '',
  'export function solveFrame(dt, target) {',
  '  spring.set(target);',
  '  const pos = spring.step(dt);',
  '  return { transform: "translate3d(" + pos + "px, 0, 0)" };',
  '}',
  '// ✓ Verified 60fps GPU-composited motion pipeline',
].join('\\n');

const term = document.getElementById('term');
const codeOut = document.getElementById('codeOut');
const caret = document.getElementById('caret');
const tokBadge = document.getElementById('tokBadge');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

let cursor = 36;
let hold = 0;

term.addEventListener('click', () => {
  cursor = 0;
  hold = 0;
});

FORMA.createLoop(({ dt, elapsed }) => {
  const tps = Number(params.tokensPerSec) || 92;
  const glow = Number(params.caretGlow) || 1.2;

  if (cursor < snippet.length) {
    cursor = Math.min(snippet.length, cursor + dt * (tps * 0.55));
  } else {
    hold += dt;
    if (hold > 1.6) { cursor = 0; hold = 0; }
  }

  codeOut.textContent = snippet.slice(0, Math.floor(cursor));
  const jitter = Math.round(tps + Math.sin(elapsed * 5.2) * 7);
  tokBadge.textContent = (cursor < snippet.length ? jitter : 0) + ' tok/s';

  const pulse = 0.55 + 0.45 * Math.sin(elapsed * 7.5);
  caret.style.opacity = String(pulse.toFixed(2));
  caret.style.boxShadow = '0 0 ' + Math.round(14 * glow) + 'px var(--accent), -12px 0 ' + Math.round(16 * glow) + 'px color-mix(in srgb, var(--accent) 55%, transparent)';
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
    tags: ['AI 交互', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 290, min: 160, max: 440, step: 10 },
      { key: 'sheen', labelZh: '棱镜折射', labelEn: 'Prism Sheen', type: 'range', defaultValue: 1.1, min: 0.4, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '光谱主色', labelEn: 'Prism Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
<div class="mp-wrap">
  <div class="prism-track" id="track">
    <div class="prism-lens" id="lens"><div class="prism-shine" id="shine"></div></div>
    <button class="seg active" data-i="0" type="button">Fast</button>
    <button class="seg" data-i="1" type="button">Pro</button>
    <button class="seg" data-i="2" type="button">Ultra</button>
  </div>
  <div class="spec-card" id="specCard">
    <div class="spec-row"><span class="spec-name" id="specName">Forma Fast 4.1</span><span class="spec-pill mono" id="specLat">140 ms</span></div>
    <div class="spec-sub mono" id="specSub">128K CONTEXT · REAL-TIME DRAFTING</div>
  </div>
</div>
`,
    css: `
.mp-wrap { display: flex; flex-direction: column; align-items: center; gap: 16px; width: 348px; max-width: 90%; }
.prism-track {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  width: 100%;
  padding: 5px;
  border-radius: 999px;
  background: var(--card-surface);
  border: 1px solid var(--line-strong);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.06);
}
.prism-lens {
  position: absolute;
  top: 5px;
  left: 5px;
  height: calc(100% - 10px);
  width: calc((100% - 10px) / 3);
  border-radius: 999px;
  background: linear-gradient(135deg, color-mix(in srgb, var(--accent) 32%, var(--card-bg)), color-mix(in srgb, #a855f7 26%, var(--card-bg)));
  border: 1px solid color-mix(in srgb, var(--accent) 65%, white);
  box-shadow: 0 8px 24px color-mix(in srgb, var(--accent) 32%, transparent);
  overflow: hidden;
  pointer-events: none;
  will-change: transform;
}
.prism-shine {
  position: absolute;
  inset: -12px;
  background: linear-gradient(110deg, transparent 25%, rgba(255,255,255,0.5) 48%, transparent 72%);
}
.seg {
  position: relative;
  z-index: 2;
  border: 0;
  background: transparent;
  padding: 10px 0;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--ink-2);
  cursor: pointer;
  transition: color 200ms ease;
}
.seg.active { color: var(--ink); }
.spec-card {
  width: 100%;
  padding: 14px 18px;
  border-radius: 16px;
  background: var(--card-bg);
  border: 1px solid var(--line);
}
.spec-row { display: flex; align-items: center; justify-content: space-between; margin-bottom: 5px; }
.spec-name { font-size: 14px; font-weight: 600; color: var(--ink); }
.spec-pill {
  font-size: 11px;
  font-weight: 600;
  color: var(--accent);
  padding: 3px 9px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 14%, transparent);
}
.spec-sub { font-size: 10.5px; color: var(--ink-3); letter-spacing: 0.04em; }
`,
    js: `
const specs = [
  { name: 'Forma Fast 4.1', lat: '140 ms', sub: '128K CONTEXT · REAL-TIME DRAFTING' },
  { name: 'Forma Pro 4.5', lat: '380 ms', sub: '200K CONTEXT · BALANCED REASONING' },
  { name: 'Forma Ultra 5', lat: '920 ms', sub: '1M CONTEXT · DEEP MULTI-STEP AGENT' },
];
const lens = document.getElementById('lens');
const shine = document.getElementById('shine');
const segs = Array.from(document.querySelectorAll('.seg'));
const specName = document.getElementById('specName');
const specLat = document.getElementById('specLat');
const specSub = document.getElementById('specSub');

let params = Object.assign({}, FORMA.params);
const posS = new FORMA.Spring(0, { stiffness: 290, damping: 24 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  posS.stiffness = Number(params.stiffness) || 290;
});

const idle = FORMA.createIdleController(stage, 2400);
let idx = 0;
let clock = 0;

function pick(i) {
  idx = ((i % 3) + 3) % 3;
  posS.set(idx);
  segs.forEach((s, k) => s.classList.toggle('active', k === idx));
  specName.textContent = specs[idx].name;
  specLat.textContent = specs[idx].lat;
  specSub.textContent = specs[idx].sub;
}

segs.forEach((s, i) => s.addEventListener('click', () => { idle.markInput(); clock = 0; pick(i); }));

FORMA.createLoop(({ dt, elapsed }) => {
  clock += dt;
  if (idle.idle && clock > 2.1) {
    clock = 0;
    pick(idx + 1);
  }
  const p = posS.step(dt);
  const velStretch = 1 + Math.min(0.12, Math.abs(posS.velocity) * 0.015);
  lens.style.transform = 'translateX(' + (p * 100).toFixed(2) + '%) scaleX(' + velStretch.toFixed(3) + ')';

  const sheen = Number(params.sheen) || 1.1;
  const shift = ((elapsed * 75) % 200) - 100;
  shine.style.transform = 'translateX(' + shift.toFixed(1) + '%)';
  shine.style.opacity = String(FORMA.clamp(0.45 * sheen, 0.15, 0.95));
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
    tags: ['AI 交互', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'usage', labelZh: '当前占用', labelEn: 'Usage %', type: 'range', defaultValue: 62, min: 10, max: 98, step: 2, unit: '%' },
      { key: 'waveSpeed', labelZh: '液面波动', labelEn: 'Wave Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1 },
      { key: 'accent', labelZh: '常规液色', labelEn: 'Normal Color', type: 'color', defaultValue: '#0284c7' },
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
  return fb || [2, 132, 199];
}
const rgba = (c, a) => 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')';

let params = Object.assign({}, FORMA.params);
const idle = FORMA.createIdleController(stage, 2600);
const levelS = new FORMA.Spring(0.62, { stiffness: 120, damping: 16 });
let customTarget = null;
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  if (u.reason === 'params') customTarget = (Number(params.usage) || 62) / 100;
});

stage.addEventListener('pointerdown', (e) => {
  const r = stage.getBoundingClientRect();
  const norm = FORMA.clamp(1 - (e.clientY - r.top) / Math.max(1, r.height), 0.12, 0.96);
  customTarget = norm;
  levelS.set(norm);
});

FORMA.createLoop(({ dt, elapsed }) => {
  const dark = FORMA.theme === 'dark';
  const baseCol = hexRgb(params.accent, [2, 132, 199]);
  const warnCol = [245, 158, 11];
  const alertCol = [239, 68, 68];
  const wSpd = Number(params.waveSpeed) || 1.0;

  if (idle.idle) {
    const baseU = (Number(params.usage) || 62) / 100;
    levelS.set(FORMA.clamp(baseU + Math.sin(elapsed * 0.72) * 0.24, 0.18, 0.94));
  } else if (customTarget !== null) {
    levelS.set(customTarget);
  }
  const lv = levelS.step(dt);

  // Smooth threshold color interpolation
  let col = baseCol;
  if (lv > 0.72) {
    const t = FORMA.clamp((lv - 0.72) / 0.14, 0, 1);
    col = [
      Math.round(FORMA.lerp(baseCol[0], warnCol[0], t)),
      Math.round(FORMA.lerp(baseCol[1], warnCol[1], t)),
      Math.round(FORMA.lerp(baseCol[2], warnCol[2], t)),
    ];
  }
  if (lv > 0.86) {
    const t = FORMA.clamp((lv - 0.86) / 0.1, 0, 1);
    col = [
      Math.round(FORMA.lerp(col[0], alertCol[0], t)),
      Math.round(FORMA.lerp(col[1], alertCol[1], t)),
      Math.round(FORMA.lerp(col[2], alertCol[2], t)),
    ];
  }

  ctx.fillStyle = dark ? '#050507' : '#f5f5f7';
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.5;
  const R = Math.min(W, H) * 0.36;

  // Outer card disc
  ctx.save();
  ctx.shadowColor = dark ? 'rgba(0,0,0,0.55)' : 'rgba(15,23,42,0.12)';
  ctx.shadowBlur = 28;
  ctx.shadowOffsetY = 8;
  ctx.fillStyle = dark ? '#14151a' : '#ffffff';
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Clip inner liquid basin
  const innerR = R - 10;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
  ctx.clip();

  const surfaceY = cy + innerR - lv * innerR * 2;
  // Back wave
  ctx.beginPath();
  ctx.moveTo(cx - innerR - 4, cy + innerR + 4);
  for (let x = -innerR; x <= innerR; x += 4) {
    const wy = surfaceY + Math.sin(x * 0.045 - elapsed * 2.4 * wSpd) * 5.5;
    ctx.lineTo(cx + x, wy);
  }
  ctx.lineTo(cx + innerR + 4, cy + innerR + 4);
  ctx.closePath();
  ctx.fillStyle = rgba(col, dark ? 0.28 : 0.22);
  ctx.fill();

  // Front wave
  ctx.beginPath();
  ctx.moveTo(cx - innerR - 4, cy + innerR + 4);
  for (let x = -innerR; x <= innerR; x += 4) {
    const wy = surfaceY + Math.sin(x * 0.038 + elapsed * 3.1 * wSpd + 1.1) * 6.5;
    ctx.lineTo(cx + x, wy);
  }
  ctx.lineTo(cx + innerR + 4, cy + innerR + 4);
  ctx.closePath();
  const fg = ctx.createLinearGradient(0, surfaceY - 10, 0, cy + innerR);
  fg.addColorStop(0, rgba(col, dark ? 0.62 : 0.52));
  fg.addColorStop(1, rgba(col, dark ? 0.88 : 0.78));
  ctx.fillStyle = fg;
  ctx.fill();
  ctx.restore();

  // Outer progress arc track + active stroke
  ctx.strokeStyle = dark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, R - 3, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = rgba(col, 0.95);
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(cx, cy, R - 3, -Math.PI * 0.5, -Math.PI * 0.5 + lv * Math.PI * 2);
  ctx.stroke();

  // Crisp tabular readout
  const kTokens = (lv * 128).toFixed(1);
  ctx.textAlign = 'center';
  ctx.fillStyle = dark ? '#ffffff' : (lv > 0.54 ? '#ffffff' : '#111111');
  ctx.font = '700 26px -apple-system, sans-serif';
  ctx.fillText(Math.round(lv * 100) + '%', cx, cy + 4);
  ctx.font = '600 10.5px "SF Mono", Menlo, monospace';
  ctx.fillStyle = dark ? 'rgba(255,255,255,0.78)' : (lv > 0.44 ? 'rgba(255,255,255,0.9)' : 'rgba(17,24,39,0.58)');
  ctx.fillText(kTokens + 'k / 128k TOK', cx, cy + 24);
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
    summaryZh: '从 0.0 Precise 到 1.2 Creative 的精密阻尼温度滑块，伴随冷蓝至暖琥珀热感色移。',
    summaryEn: '0.0 Precise to 1.2 Creative slider smoothly shifting from cool sapphire to warm amber thermal tint.',
    tags: ['AI 交互', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'temperature', labelZh: '默认温度', labelEn: 'Temperature', type: 'range', defaultValue: 0.65, min: 0, max: 1.2, step: 0.05 },
      { key: 'snapStrength', labelZh: '刻度磁吸', labelEn: 'Detent Snap', type: 'range', defaultValue: 0.6, min: 0, max: 1, step: 0.1 },
      { key: 'accent', labelZh: '精准冷色', labelEn: 'Precise Hue', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="ts-card" id="tsCard">
  <div class="ts-head">
    <div>
      <div class="ts-title">Sampling Temperature</div>
      <div class="ts-mode" id="tsMode">Balanced Synthesis</div>
    </div>
    <div class="ts-val mono" id="tsVal">0.65</div>
  </div>
  <div class="ts-track-wrap" id="tsTrackWrap">
    <div class="ts-track"><div class="ts-fill" id="tsFill"></div></div>
    <div class="ts-ticks"><span></span><span></span><span></span><span></span><span></span></div>
    <div class="ts-thumb" id="tsThumb"></div>
  </div>
  <div class="ts-labels mono">
    <span>0.0 PRECISE</span>
    <span>0.6 BALANCED</span>
    <span>1.2 CREATIVE</span>
  </div>
  <div class="ts-preview" id="tsPreview">Clear, structured reasoning with tasteful phrasing.</div>
</div>
`,
    css: `
.ts-card {
  width: 400px;
  max-width: 90%;
  padding: 20px 22px;
  border-radius: 20px;
  background: var(--card-bg);
  border: 1px solid var(--line-strong);
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.08);
  touch-action: none;
  cursor: ew-resize;
}
[data-theme="dark"] .ts-card { box-shadow: 0 20px 48px rgba(0, 0, 0, 0.48); }
.ts-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px; }
.ts-title { font-size: 14px; font-weight: 600; color: var(--ink); }
.ts-mode { font-size: 11.5px; color: var(--ink-2); margin-top: 2px; }
.ts-val {
  font-size: 18px;
  font-weight: 700;
  padding: 5px 12px;
  border-radius: 10px;
  background: var(--card-surface);
  color: var(--ink);
}
.ts-track-wrap { position: relative; height: 28px; display: flex; align-items: center; }
.ts-track {
  position: relative;
  width: 100%;
  height: 8px;
  border-radius: 999px;
  background: var(--card-surface);
  overflow: hidden;
}
.ts-fill {
  height: 100%;
  width: 54%;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--accent), #8b5cf6, #f59e0b);
}
.ts-ticks {
  position: absolute;
  inset: 0 6px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  pointer-events: none;
}
.ts-ticks span { width: 2px; height: 14px; border-radius: 2px; background: var(--line); }
.ts-thumb {
  position: absolute;
  top: 50%;
  left: 0;
  width: 22px;
  height: 22px;
  margin-left: -11px;
  margin-top: -11px;
  border-radius: 50%;
  background: #ffffff;
  border: 2.5px solid var(--accent);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.22);
  will-change: transform;
}
.ts-labels {
  display: flex;
  justify-content: space-between;
  font-size: 9.5px;
  color: var(--ink-3);
  margin-top: 6px;
  letter-spacing: 0.04em;
}
.ts-preview {
  margin-top: 14px;
  padding: 9px 12px;
  border-radius: 10px;
  background: var(--card-surface);
  font-size: 12px;
  color: var(--ink-2);
}
`,
    js: `
const card = document.getElementById('tsCard');
const wrap = document.getElementById('tsTrackWrap');
const fill = document.getElementById('tsFill');
const thumb = document.getElementById('tsThumb');
const valEl = document.getElementById('tsVal');
const modeEl = document.getElementById('tsMode');
const prevEl = document.getElementById('tsPreview');

let params = Object.assign({}, FORMA.params);
const idle = FORMA.createIdleController(stage, 2400);
const tS = new FORMA.Spring(Number(params.temperature) || 0.65, { stiffness: 220, damping: 22 });
let dragging = false;

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  if (u.reason === 'params') tS.set(Number(params.temperature) || 0.65);
});

function updateFromPointer(clientX) {
  const r = wrap.getBoundingClientRect();
  let norm = FORMA.clamp((clientX - r.left) / Math.max(1, r.width), 0, 1);
  const snap = Number(params.snapStrength ?? 0.6);
  if (snap > 0) norm = FORMA.magneticSnap(norm, [0, 0.25, 0.5, 0.75, 1], 0.06, snap * 0.8);
  tS.set(norm * 1.2);
}

card.addEventListener('pointerdown', (e) => { dragging = true; updateFromPointer(e.clientX); });
stage.addEventListener('pointermove', (e) => { if (dragging) updateFromPointer(e.clientX); });
window.addEventListener('pointerup', () => { dragging = false; });

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle && !dragging) {
    tS.set(0.6 + Math.sin(elapsed * 0.85) * 0.52);
  }
  const v = FORMA.clamp(tS.step(dt), 0, 1.2);
  const pct = (v / 1.2) * 100;
  const w = wrap.getBoundingClientRect().width || 356;

  fill.style.width = pct.toFixed(2) + '%';
  thumb.style.transform = 'translateX(' + ((pct / 100) * w).toFixed(2) + 'px)';
  valEl.textContent = v.toFixed(2);

  // Thermal color shift sapphire -> violet -> amber
  const norm = v / 1.2;
  const hue = Math.round(FORMA.lerp(202, 34, norm));
  const tint = 'hsl(' + hue + ', 88%, 50%)';
  thumb.style.borderColor = tint;
  valEl.style.color = tint;
  card.style.boxShadow = '0 18px 42px hsla(' + hue + ', 85%, 45%, 0.14)';

  if (v < 0.35) {
    modeEl.textContent = 'Deterministic · Code & Extraction';
    prevEl.textContent = 'Strict factual precision with minimal token variance.';
  } else if (v < 0.82) {
    modeEl.textContent = 'Balanced · Analytical Synthesis';
    prevEl.textContent = 'Clear, structured reasoning with tasteful phrasing.';
  } else {
    modeEl.textContent = 'Exploratory · Divergent Ideation';
    prevEl.textContent = 'Inventive metaphors and unexpected conceptual leaps.';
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
    summaryZh: '行内编号 [1] [2] [3] 引用芯片，悬停或轮播弹出弹簧景深溯源预览卡片。',
    summaryEn: 'Inline numbered citation chips popping crisp source preview cards on hover or autonomous cycle.',
    tags: ['AI 交互', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'elevation', labelZh: '浮卡高度', labelEn: 'Card Lift', type: 'range', defaultValue: 14, min: 6, max: 24, step: 2, unit: 'px' },
      { key: 'cycleSpeed', labelZh: '轮播节奏', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '芯片主色', labelEn: 'Chip Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="cit-stage">
  <div class="pop" id="pop">
    <div class="pop-top">
      <span class="pop-domain mono" id="popDom">apple.com/design</span>
      <span class="pop-score mono" id="popScore">98% match</span>
    </div>
    <div class="pop-title" id="popTitle">Human Interface Guidelines — Motion</div>
    <div class="pop-excerpt" id="popEx">Continuous spring animations preserve physical velocity across gesture handoffs.</div>
    <div class="pop-bar"><span id="popFill"></span></div>
  </div>
  <div class="prose-card">
    <p>
      Modern spatial interfaces replace fixed-duration easing with damped springs
      <button class="cite active" data-i="0" type="button">1</button>
      so interrupted gestures keep continuous momentum
      <button class="cite" data-i="1" type="button">2</button>
      while maintaining 60fps composited frame budgets
      <button class="cite" data-i="2" type="button">3</button>.
    </p>
  </div>
</div>
`,
    css: `
.cit-stage { width: 420px; max-width: 92%; display: flex; flex-direction: column; gap: 14px; align-items: center; }
.pop {
  width: 100%;
  padding: 13px 16px;
  border-radius: 16px;
  background: var(--card-bg);
  border: 1px solid color-mix(in srgb, var(--accent) 42%, var(--line));
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.1);
  will-change: transform, opacity;
}
[data-theme="dark"] .pop { box-shadow: 0 18px 42px rgba(0, 0, 0, 0.55); }
.pop-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 5px; }
.pop-domain { font-size: 10.5px; color: var(--accent); font-weight: 600; }
.pop-score { font-size: 10px; color: var(--ink-3); }
.pop-title { font-size: 13px; font-weight: 600; color: var(--ink); margin-bottom: 3px; }
.pop-excerpt { font-size: 11.5px; line-height: 1.45; color: var(--ink-2); }
.pop-bar { margin-top: 8px; height: 3px; border-radius: 99px; background: var(--card-surface); overflow: hidden; }
.pop-bar span { display: block; height: 100%; width: 96%; background: var(--accent); transition: width 260ms ease; }
.prose-card {
  width: 100%;
  padding: 16px 18px;
  border-radius: 16px;
  background: var(--card-bg);
  border: 1px solid var(--line);
}
.prose-card p { margin: 0; font-size: 13.5px; line-height: 1.7; color: var(--ink); }
.cite {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  margin: 0 2px;
  border-radius: 6px;
  border: 1px solid var(--line-strong);
  background: var(--card-surface);
  color: var(--ink-2);
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  vertical-align: 1px;
  transition: transform 180ms ease, background-color 180ms ease, color 180ms ease;
}
.cite.active {
  background: var(--accent);
  border-color: var(--accent);
  color: #fff;
  transform: scale(1.12);
}
`,
    js: `
const sources = [
  { dom: 'developer.apple.com/hig', score: '98% match', pct: 98, title: 'HIG — Fluid Spring Choreography', ex: 'Damped spring models preserve natural velocity across interrupted user gestures.' },
  { dom: 'forma.design/physics', score: '94% match', pct: 94, title: 'Sub-Step RK Integration at 120Hz', ex: 'Two-pass spring integration keeps overshoot crisp and jitter-free on ProMotion panels.' },
  { dom: 'w3c.org/compositor-spec', score: '91% match', pct: 91, title: 'GPU Transform & Opacity Layering', ex: 'Restricting frame updates to composited properties maintains deterministic 16.6ms budgets.' },
];
const pop = document.getElementById('pop');
const popDom = document.getElementById('popDom');
const popScore = document.getElementById('popScore');
const popTitle = document.getElementById('popTitle');
const popEx = document.getElementById('popEx');
const popFill = document.getElementById('popFill');
const cites = Array.from(document.querySelectorAll('.cite'));

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 2400);
const yS = new FORMA.Spring(0, { stiffness: 320, damping: 22 });
const scS = new FORMA.Spring(1, { stiffness: 320, damping: 22 });
let idx = 0, clock = 0;

function show(i) {
  idx = ((i % sources.length) + sources.length) % sources.length;
  const s = sources[idx];
  cites.forEach((c, k) => c.classList.toggle('active', k === idx));
  popDom.textContent = s.dom;
  popScore.textContent = s.score;
  popTitle.textContent = s.title;
  popEx.textContent = s.ex;
  popFill.style.width = s.pct + '%';
  const lift = Number(params.elevation) || 14;
  yS.snap(lift);
  yS.set(0);
  scS.snap(0.95);
  scS.set(1);
}

cites.forEach((c, i) => {
  c.addEventListener('pointerenter', () => { idle.markInput(); clock = 0; show(i); });
  c.addEventListener('click', () => { idle.markInput(); clock = 0; show(i); });
});

FORMA.createLoop(({ dt, elapsed }) => {
  const spd = Number(params.cycleSpeed) || 1.0;
  clock += dt * spd;
  if (idle.idle && clock > 2.0) {
    clock = 0;
    show(idx + 1);
  }
  const y = yS.step(dt) + Math.sin(elapsed * 2.4) * 2.2;
  const sc = scS.step(dt);
  pop.style.transform = 'translate3d(0,' + y.toFixed(2) + 'px,0) scale(' + sc.toFixed(3) + ')';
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
    summaryZh: '行内智能改写对比卡片，平滑划除冗余旧词并扫过翡翠高亮呈现精炼文案。',
    summaryEn: 'Inline prose diff smoothly striking old words and sweeping luminous highlight over polished copy.',
    tags: ['AI 交互', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'sweepSpeed', labelZh: '扫描速率', labelEn: 'Sweep Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.0, step: 0.1 },
      { key: 'highlightAlpha', labelZh: '高亮浓度', labelEn: 'Highlight', type: 'range', defaultValue: 0.22, min: 0.1, max: 0.4, step: 0.02 },
      { key: 'accent', labelZh: '润色高亮色', labelEn: 'Polish Tint', type: 'color', defaultValue: '#10b981' },
    ],
    html: `
<div class="rw-card" id="rwCard">
  <div class="rw-top">
    <span class="rw-badge mono">✦ AI POLISH · +42% CLEARER</span>
    <button class="rw-btn" id="rwBtn" type="button">Replay</button>
  </div>
  <div class="rw-prose">
    Our motion engine
    <span class="old" id="old1">basically tries to make animations feel smooth<span class="strike" id="st1"></span></span>
    <span class="new" id="new1">delivers 60fps damped-spring continuity</span>
    across every touch gesture,
    <span class="old" id="old2">so users never really notice jank<span class="strike" id="st2"></span></span>
    <span class="new" id="new2">eliminating frame drops on handoff</span>.
  </div>
  <div class="rw-prog"><div class="rw-prog-fill" id="rwProg"></div></div>
</div>
`,
    css: `
.rw-card {
  width: 432px;
  max-width: 92%;
  padding: 18px 20px;
  border-radius: 18px;
  background: var(--card-bg);
  border: 1px solid var(--line-strong);
  box-shadow: 0 16px 38px rgba(0, 0, 0, 0.08);
  cursor: pointer;
}
[data-theme="dark"] .rw-card { box-shadow: 0 18px 44px rgba(0, 0, 0, 0.48); }
.rw-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
.rw-badge {
  font-size: 10px;
  font-weight: 600;
  color: var(--accent);
  padding: 4px 9px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 14%, transparent);
}
.rw-btn {
  border: 1px solid var(--line-strong);
  background: var(--card-surface);
  color: var(--ink-2);
  font-size: 11px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 999px;
  cursor: pointer;
}
.rw-prose { font-size: 13.5px; line-height: 1.75; color: var(--ink); }
.old {
  position: relative;
  color: var(--ink-3);
  margin: 0 3px;
}
.strike {
  position: absolute;
  left: 0;
  top: 52%;
  height: 1.5px;
  width: 0%;
  background: #ef4444;
}
.new {
  display: inline;
  padding: 1px 5px;
  border-radius: 6px;
  font-weight: 500;
  color: var(--ink);
  background-repeat: no-repeat;
}
.rw-prog { margin-top: 14px; height: 3px; border-radius: 99px; background: var(--card-surface); overflow: hidden; }
.rw-prog-fill { height: 100%; width: 0%; background: var(--accent); }
`,
    js: `
const st1 = document.getElementById('st1');
const st2 = document.getElementById('st2');
const new1 = document.getElementById('new1');
const new2 = document.getElementById('new2');
const prog = document.getElementById('rwProg');
const btn = document.getElementById('rwBtn');
const card = document.getElementById('rwCard');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
let phase = 0;

function replay() { phase = 0; }
btn.addEventListener('click', (e) => { e.stopPropagation(); replay(); });
card.addEventListener('click', replay);

FORMA.createLoop(({ dt }) => {
  const spd = Number(params.sweepSpeed) || 1.0;
  const alpha = Number(params.highlightAlpha) || 0.22;
  phase = (phase + dt * 0.42 * spd) % 1.35;
  const p = FORMA.clamp(phase, 0, 1);

  const s1 = FORMA.smoothstep(0.05, 0.35, p);
  const h1 = FORMA.smoothstep(0.25, 0.58, p);
  const s2 = FORMA.smoothstep(0.45, 0.72, p);
  const h2 = FORMA.smoothstep(0.62, 0.94, p);

  st1.style.width = (s1 * 100).toFixed(1) + '%';
  st2.style.width = (s2 * 100).toFixed(1) + '%';

  const bgColor = 'color-mix(in srgb, var(--accent) ' + Math.round(alpha * 100) + '%, transparent)';
  new1.style.backgroundImage = 'linear-gradient(' + bgColor + ', ' + bgColor + ')';
  new1.style.backgroundSize = (h1 * 100).toFixed(1) + '% 100%';
  new1.style.opacity = String((0.35 + h1 * 0.65).toFixed(2));

  new2.style.backgroundImage = 'linear-gradient(' + bgColor + ', ' + bgColor + ')';
  new2.style.backgroundSize = (h2 * 100).toFixed(1) + '% 100%';
  new2.style.opacity = String((0.35 + h2 * 0.65).toFixed(2));

  prog.style.width = (p * 100).toFixed(1) + '%';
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
    summaryZh: '点击 + 号以交错弹簧物理扇形展开 Image、File、Audio、Code 多模态附件芯片。',
    summaryEn: 'Tactile + button fanning out Image, File, Audio, and Code pills with staggered spring physics.',
    tags: ['AI 交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 300, min: 160, max: 440, step: 10 },
      { key: 'spread', labelZh: '展开间距', labelEn: 'Fan Spread', type: 'range', defaultValue: 56, min: 40, max: 72, step: 2, unit: 'px' },
      { key: 'accent', labelZh: '激活主色', labelEn: 'Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="mm-stage">
  <div class="mm-toast mono" id="mmToast">Ready to attach</div>
  <div class="mm-dock">
    <button class="mm-plus" id="mmPlus" type="button">+</button>
    <div class="mm-items" id="mmItems">
      <button class="mm-pill" data-k="Image" type="button"><span>◫</span>Image</button>
      <button class="mm-pill" data-k="File" type="button"><span>▤</span>File</button>
      <button class="mm-pill" data-k="Audio" type="button"><span>♪</span>Audio</button>
      <button class="mm-pill" data-k="Code" type="button"><span>⌘</span>Code</button>
    </div>
  </div>
</div>
`,
    css: `
.mm-stage { display: flex; flex-direction: column; align-items: center; gap: 22px; }
.mm-toast {
  font-size: 11px;
  color: var(--ink-2);
  padding: 5px 12px;
  border-radius: 999px;
  background: var(--card-bg);
  border: 1px solid var(--line);
}
.mm-dock {
  position: relative;
  display: flex;
  align-items: center;
  height: 52px;
  width: 390px;
  max-width: 92vw;
  padding: 0 8px;
  border-radius: 999px;
  background: var(--card-bg);
  border: 1px solid var(--line-strong);
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.08);
}
[data-theme="dark"] .mm-dock { box-shadow: 0 16px 40px rgba(0, 0, 0, 0.5); }
.mm-plus {
  position: relative;
  z-index: 4;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 0;
  background: var(--accent);
  color: #fff;
  font-size: 22px;
  line-height: 1;
  cursor: pointer;
  flex-shrink: 0;
  will-change: transform;
}
.mm-items { position: relative; flex: 1; height: 100%; display: flex; align-items: center; }
.mm-pill {
  position: absolute;
  left: 6px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 7px 12px;
  border-radius: 999px;
  border: 1px solid var(--line-strong);
  background: var(--card-surface);
  color: var(--ink);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  will-change: transform, opacity;
}
.mm-pill span { color: var(--accent); font-size: 12px; }
`,
    js: `
const plus = document.getElementById('mmPlus');
const pills = Array.from(document.querySelectorAll('.mm-pill'));
const toast = document.getElementById('mmToast');

let params = Object.assign({}, FORMA.params);
const idle = FORMA.createIdleController(stage, 2400);
const rotS = new FORMA.Spring(45, { stiffness: 300, damping: 20 });
const itemS = pills.map(() => new FORMA.Spring(1, { stiffness: 300, damping: 20 }));

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  const k = Number(params.stiffness) || 300;
  rotS.stiffness = k;
  itemS.forEach((s) => { s.stiffness = k; });
});

let open = true;
let clock = 0;

function setOpen(next) {
  open = next;
  rotS.set(open ? 45 : 0);
}

plus.addEventListener('click', () => { idle.markInput(); clock = 0; setOpen(!open); });
pills.forEach((p) => {
  p.addEventListener('click', () => {
    idle.markInput();
    clock = 0;
    toast.textContent = 'Attached · ' + p.dataset.k + ' context';
    setOpen(false);
  });
});

FORMA.createLoop(({ dt, elapsed }) => {
  clock += dt;
  if (idle.idle && clock > 1.85) {
    clock = 0;
    setOpen(!open);
  }
  const spread = Number(params.spread) || 56;
  const r = rotS.step(dt);
  plus.style.transform = 'rotate(' + r.toFixed(1) + 'deg)';

  pills.forEach((p, i) => {
    const delayGate = open ? clock > i * 0.055 : clock > (pills.length - 1 - i) * 0.035;
    if (delayGate) itemS[i].set(open ? 1 : 0);
    const v = itemS[i].step(dt);
    const tx = v * (i * (spread + 26) + 6);
    const bob = open ? Math.sin(elapsed * 3.0 + i * 0.8) * 1.8 : 0;
    const sc = 0.65 + v * 0.35;
    p.style.transform = 'translate3d(' + tx.toFixed(1) + 'px,' + bob.toFixed(2) + 'px,0) scale(' + sc.toFixed(3) + ')';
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
    summaryZh: '可折叠的多步 AI 思考链胶囊，实时跳动耗时计时并依次点亮校验对勾。',
    summaryEn: 'Collapsible step-by-step AI reasoning capsule with live elapsed timer and sequential checkmarks.',
    tags: ['AI 交互', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stepPace', labelZh: '推理步速', labelEn: 'Step Pace', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1 },
      { key: 'stiffness', labelZh: '展开弹力', labelEn: 'Spring', type: 'range', defaultValue: 240, min: 140, max: 380, step: 10 },
      { key: 'accent', labelZh: '状态主色', labelEn: 'Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="ra-box">
  <button class="ra-head" id="raHead" type="button">
    <span class="ra-pulse" id="raPulse"></span>
    <span class="ra-title" id="raTitle">Thought for 1.8s</span>
    <span class="ra-chev" id="raChev">▾</span>
  </button>
  <div class="ra-body" id="raBody">
    <div class="ra-list">
      <div class="ra-step" data-i="0"><span class="st-ico"></span><span>Parse user intent & constraints</span><span class="st-ms mono">140ms</span></div>
      <div class="ra-step" data-i="1"><span class="st-ico"></span><span>Retrieve design tokens & physics specs</span><span class="st-ms mono">310ms</span></div>
      <div class="ra-step" data-i="2"><span class="st-ico"></span><span>Verify light/dark contrast ratios</span><span class="st-ms mono">220ms</span></div>
      <div class="ra-step" data-i="3"><span class="st-ico"></span><span>Synthesize clean-room solution</span><span class="st-ms mono">490ms</span></div>
    </div>
  </div>
</div>
`,
    css: `
.ra-box {
  width: 396px;
  max-width: 92%;
  border-radius: 18px;
  background: var(--card-bg);
  border: 1px solid var(--line-strong);
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}
[data-theme="dark"] .ra-box { box-shadow: 0 18px 44px rgba(0, 0, 0, 0.5); }
.ra-head {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 13px 16px;
  border: 0;
  background: transparent;
  color: var(--ink);
  cursor: pointer;
  text-align: left;
}
.ra-pulse {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 10px var(--accent);
}
.ra-title { flex: 1; font-size: 13.5px; font-weight: 600; font-variant-numeric: tabular-nums; }
.ra-chev { color: var(--ink-3); font-size: 13px; will-change: transform; }
.ra-body { overflow: hidden; will-change: height; }
.ra-list { padding: 4px 16px 14px; display: flex; flex-direction: column; gap: 9px; border-top: 1px solid var(--line); }
.ra-step { display: flex; align-items: center; gap: 10px; font-size: 12.5px; color: var(--ink-2); transition: color 200ms ease; }
.ra-step.done { color: var(--ink); }
.ra-step.active { color: var(--accent); font-weight: 500; }
.st-ico {
  width: 15px;
  height: 15px;
  border-radius: 50%;
  border: 1.5px solid var(--line-strong);
  display: grid;
  place-items: center;
  font-size: 9px;
  flex-shrink: 0;
}
.ra-step.done .st-ico { background: #22c55e; border-color: #22c55e; color: #fff; }
.ra-step.active .st-ico { border-color: var(--accent); border-top-color: transparent; }
.st-ms { margin-left: auto; font-size: 10.5px; color: var(--ink-3); }
`,
    js: `
const head = document.getElementById('raHead');
const body = document.getElementById('raBody');
const title = document.getElementById('raTitle');
const chev = document.getElementById('raChev');
const steps = Array.from(document.querySelectorAll('.ra-step'));

let params = Object.assign({}, FORMA.params);
const openS = new FORMA.Spring(1, { stiffness: 240, damping: 24 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  openS.stiffness = Number(params.stiffness) || 240;
});

const idle = FORMA.createIdleController(stage, 2800);
let isOpen = true;
let traceClock = 0;

head.addEventListener('click', () => {
  idle.markInput();
  isOpen = !isOpen;
  openS.set(isOpen ? 1 : 0);
});

FORMA.createLoop(({ dt, elapsed }) => {
  const pace = Number(params.stepPace) || 1.0;
  traceClock = (traceClock + dt * pace) % 5.4;

  const activeStep = Math.floor(traceClock / 0.95);
  steps.forEach((el, i) => {
    const ico = el.querySelector('.st-ico');
    const done = i < activeStep;
    const act = i === activeStep && activeStep < steps.length;
    el.classList.toggle('done', done);
    el.classList.toggle('active', act);
    ico.textContent = done ? '✓' : '';
    ico.style.transform = act ? 'rotate(' + ((elapsed * 320) % 360).toFixed(0) + 'deg)' : 'none';
  });

  if (idle.idle) {
    isOpen = traceClock < 4.55;
    openS.set(isOpen ? 1 : 0);
  }

  const v = FORMA.clamp(openS.step(dt), 0, 1);
  body.style.height = (v * 126).toFixed(1) + 'px';
  body.style.opacity = String(v.toFixed(2));
  chev.style.transform = 'rotate(' + ((1 - v) * -90).toFixed(1) + 'deg)';
  title.textContent = activeStep >= steps.length
    ? 'Thought for 3.8s · Verified'
    : 'Thinking… ' + Math.min(3.8, traceClock).toFixed(1) + 's';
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
    summaryZh: '旋转发光边框光束按钮，点击扫过高光将简短提示词一键升级为结构化专业指令。',
    summaryEn: 'Button sweeping a rotating luminous border beam while upgrading terse prompt copy into a rich spec.',
    tags: ['AI 交互', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'beamSpeed', labelZh: '光束转速', labelEn: 'Beam Speed', type: 'range', defaultValue: 1.2, min: 0.4, max: 2.5, step: 0.1 },
      { key: 'glowIntensity', labelZh: '光晕强度', labelEn: 'Glow', type: 'range', defaultValue: 1.1, min: 0.4, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '光束主色', labelEn: 'Beam Color', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
<div class="pe-wrap">
  <div class="pe-box" id="peBox">
    <div class="pe-sweep" id="peSweep"></div>
    <div class="pe-tag mono" id="peTag">RAW PROMPT</div>
    <div class="pe-text" id="peText">make a sleek dark pricing card</div>
  </div>
  <button class="pe-btn" id="peBtn" type="button">
    <span class="pe-beam" id="peBeam"></span>
    <span class="pe-btn-in"><span class="star">✦</span><span id="peBtnLabel">Enhance Prompt</span></span>
  </button>
</div>
`,
    css: `
.pe-wrap { width: 410px; max-width: 92%; display: flex; flex-direction: column; align-items: center; gap: 16px; }
.pe-box {
  position: relative;
  width: 100%;
  min-height: 98px;
  padding: 15px 18px;
  border-radius: 16px;
  background: var(--card-bg);
  border: 1px solid var(--line-strong);
  overflow: hidden;
}
.pe-sweep {
  position: absolute;
  inset: 0;
  background: linear-gradient(105deg, transparent 30%, color-mix(in srgb, var(--accent) 34%, transparent) 50%, transparent 70%);
  transform: translateX(-120%);
  pointer-events: none;
}
.pe-tag { font-size: 9.5px; letter-spacing: 0.1em; color: var(--accent); margin-bottom: 6px; font-weight: 600; }
.pe-text { font-size: 13px; line-height: 1.55; color: var(--ink); }
.pe-btn {
  position: relative;
  padding: 1.5px;
  border-radius: 999px;
  border: 0;
  background: var(--line-strong);
  overflow: hidden;
  cursor: pointer;
  transition: transform 160ms ease;
}
.pe-btn:active { transform: scale(0.96); }
.pe-beam {
  position: absolute;
  inset: -45px;
  background: conic-gradient(from 0deg, transparent 0deg, var(--accent) 45deg, #ffffff 70deg, #a855f7 105deg, transparent 150deg);
}
.pe-btn-in {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 22px;
  border-radius: 999px;
  background: var(--card-bg);
  color: var(--ink);
  font-size: 13.5px;
  font-weight: 600;
}
.star { color: var(--accent); }
`,
    js: `
const rawPrompt = 'make a sleek dark pricing card';
const enhancedPrompt = 'Design an OLED obsidian pricing card with 1px top-lit hairlines, tabular monthly/annual spring toggle, and subtle sapphire rim refraction.';
const peTag = document.getElementById('peTag');
const peText = document.getElementById('peText');
const peSweep = document.getElementById('peSweep');
const peBeam = document.getElementById('peBeam');
const peBtn = document.getElementById('peBtn');
const peBtnLabel = document.getElementById('peBtnLabel');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 2400);

let enhanced = false;
let sweepT = 1.5;
let autoClock = 0;

function toggleEnhance() {
  enhanced = !enhanced;
  sweepT = 0;
  peTag.textContent = enhanced ? '✦ ENHANCED SPEC' : 'RAW PROMPT';
  peText.textContent = enhanced ? enhancedPrompt : rawPrompt;
  peBtnLabel.textContent = enhanced ? 'Revert Prompt' : 'Enhance Prompt';
}

peBtn.addEventListener('click', () => { idle.markInput(); autoClock = 0; toggleEnhance(); });

FORMA.createLoop(({ dt, elapsed }) => {
  const spd = Number(params.beamSpeed) || 1.2;
  const glow = Number(params.glowIntensity) || 1.1;

  autoClock += dt;
  if (idle.idle && autoClock > 2.2) {
    autoClock = 0;
    toggleEnhance();
  }

  const deg = (elapsed * 180 * spd) % 360;
  peBeam.style.transform = 'rotate(' + deg.toFixed(1) + 'deg)';
  peBtn.style.boxShadow = '0 0 ' + Math.round(24 * glow) + 'px color-mix(in srgb, var(--accent) 34%, transparent)';

  if (sweepT < 1) {
    sweepT = Math.min(1, sweepT + dt * 1.9);
    const x = -120 + sweepT * 240;
    peSweep.style.transform = 'translateX(' + x.toFixed(1) + '%)';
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
    summaryZh: '横向预设快捷芯片点击后以弹簧轨迹吸附落入激活输入框，呈现丝滑预设填充反馈。',
    summaryEn: 'Horizontal preset chips snapping smoothly into an active prompt input field with spring momentum.',
    tags: ['AI 交互', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'springTension', labelZh: '吸附张力', labelEn: 'Spring Tension', type: 'range', defaultValue: 280, min: 160, max: 420, step: 10 },
      { key: 'chipGap', labelZh: '芯片间距', labelEn: 'Chip Gap', type: 'range', defaultValue: 9, min: 4, max: 16, step: 1, unit: 'px' },
      { key: 'accent', labelZh: '焦点主色', labelEn: 'Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="pc-wrap">
  <div class="pc-input" id="pcInput">
    <span class="pc-tag mono" id="pcTag">Audit UX</span>
    <span class="pc-val" id="pcVal">Inspect touch targets & 60fps transitions…</span>
    <span class="pc-cursor" id="pcCur"></span>
  </div>
  <div class="pc-bar" id="pcBar">
    <button class="pc-chip active" data-t="Audit UX" data-v="Inspect touch targets & 60fps transitions…" type="button">Audit UX</button>
    <button class="pc-chip" data-t="Write SQL" data-v="Aggregate 30-day cohort retention by plan…" type="button">Write SQL</button>
    <button class="pc-chip" data-t="Draft PRD" data-v="Outline VisionOS spatial toolbar milestones…" type="button">Draft PRD</button>
    <button class="pc-chip" data-t="Explain Diff" data-v="Summarize shader refactor & memory impact…" type="button">Explain Diff</button>
  </div>
</div>
`,
    css: `
.pc-wrap { width: 432px; max-width: 92%; display: flex; flex-direction: column; gap: 14px; }
.pc-input {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 16px;
  background: var(--card-bg);
  border: 1.5px solid color-mix(in srgb, var(--accent) 48%, var(--line));
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.06);
  overflow: hidden;
}
[data-theme="dark"] .pc-input { box-shadow: 0 16px 38px rgba(0, 0, 0, 0.45); }
.pc-tag {
  flex-shrink: 0;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  background: var(--accent);
  color: #fff;
  will-change: transform;
}
.pc-val {
  flex: 1;
  font-size: 13px;
  color: var(--ink);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.pc-cursor { width: 2px; height: 15px; background: var(--accent); border-radius: 2px; }
.pc-bar { display: flex; justify-content: center; flex-wrap: wrap; gap: 9px; }
.pc-chip {
  padding: 7px 13px;
  border-radius: 999px;
  border: 1px solid var(--line-strong);
  background: var(--card-bg);
  color: var(--ink-2);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: transform 180ms ease, border-color 180ms ease, color 180ms ease;
}
.pc-chip.active {
  border-color: var(--accent);
  color: var(--accent);
  transform: translateY(-2px);
}
`,
    js: `
const inputEl = document.getElementById('pcInput');
const tagEl = document.getElementById('pcTag');
const valEl = document.getElementById('pcVal');
const curEl = document.getElementById('pcCur');
const barEl = document.getElementById('pcBar');
const chips = Array.from(document.querySelectorAll('.pc-chip'));

let params = Object.assign({}, FORMA.params);
const snapX = new FORMA.Spring(0, { stiffness: 280, damping: 20 });
const snapY = new FORMA.Spring(0, { stiffness: 280, damping: 20 });
const snapSc = new FORMA.Spring(1, { stiffness: 280, damping: 18 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  const k = Number(params.springTension) || 280;
  snapX.stiffness = k; snapY.stiffness = k; snapSc.stiffness = k;
  barEl.style.gap = (Number(params.chipGap) || 9) + 'px';
});

const idle = FORMA.createIdleController(stage, 2400);
let idx = 0, clock = 1.35;
let fullText = chips[0].dataset.v;
let typed = 6;

function activate(i) {
  idx = ((i % chips.length) + chips.length) % chips.length;
  chips.forEach((c, k) => c.classList.toggle('active', k === idx));
  const c = chips[idx];
  tagEl.textContent = c.dataset.t;
  fullText = c.dataset.v;
  typed = 0;

  const tr = tagEl.getBoundingClientRect();
  const cr = c.getBoundingClientRect();
  snapX.snap(cr.left - tr.left);
  snapY.snap(cr.top - tr.top);
  snapSc.snap(0.84);
  snapX.set(0);
  snapY.set(0);
  snapSc.set(1);
}

chips.forEach((c, i) => c.addEventListener('click', () => { idle.markInput(); clock = 0; activate(i); }));
inputEl.addEventListener('click', () => { idle.markInput(); clock = 0; activate(idx + 1); });

FORMA.createLoop(({ dt, elapsed }) => {
  clock += dt;
  if (idle.idle && clock > 1.8) {
    clock = 0;
    activate(idx + 1);
  }
  if (typed < fullText.length) {
    typed = Math.min(fullText.length, typed + dt * 36);
    valEl.textContent = fullText.slice(0, Math.ceil(typed));
  }
  const tx = snapX.step(dt);
  const ty = snapY.step(dt);
  const sc = snapSc.step(dt);
  tagEl.style.transform = 'translate3d(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px,0) scale(' + sc.toFixed(3) + ')';
  curEl.style.opacity = String((0.3 + 0.7 * Math.abs(Math.sin(elapsed * 4.5))).toFixed(2));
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
    summaryZh: '暗黑多步骤智能体工具调用追踪列表，实时从发光加载环平滑过渡至绿色验证对勾。',
    summaryEn: 'Live multi-step agent tool execution rows transitioning smoothly from glowing spinner to verified check.',
    tags: ['AI 交互', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'pace', labelZh: '执行节奏', labelEn: 'Execution Pace', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1 },
      { key: 'glow', labelZh: '状态光晕', labelEn: 'Status Glow', type: 'range', defaultValue: 1.0, min: 0.3, max: 1.8, step: 0.1 },
      { key: 'accent', labelZh: '验证绿釉', labelEn: 'Verified Color', type: 'color', defaultValue: '#30d158' },
    ],
    html: `
<div class="at-card" id="atCard">
  <div class="at-head">
    <span class="at-title">Agent Execution Trace</span>
    <span class="at-stat mono" id="atStat">2 / 4 CALLS</span>
  </div>
  <div class="at-rows" id="atRows">
    <div class="at-row"><span class="at-ic"></span><span class="at-fn mono">search_docs("spring-physics")</span><span class="at-ms mono">42ms</span></div>
    <div class="at-row"><span class="at-ic"></span><span class="at-fn mono">read_schema("component.ts")</span><span class="at-ms mono">68ms</span></div>
    <div class="at-row"><span class="at-ic"></span><span class="at-fn mono">run_audit("--viewport=540")</span><span class="at-ms mono">184ms</span></div>
    <div class="at-row"><span class="at-ic"></span><span class="at-fn mono">verify_fps(target=60)</span><span class="at-ms mono">29ms</span></div>
  </div>
</div>
`,
    css: `
.at-card {
  width: 424px;
  max-width: 92%;
  padding: 16px 18px;
  border-radius: 18px;
  background: var(--card-bg);
  border: 1px solid var(--line-strong);
  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.45);
  cursor: pointer;
}
[data-theme="light"] .at-card { box-shadow: 0 16px 38px rgba(15, 23, 42, 0.1); }
.at-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
.at-title { font-size: 13.5px; font-weight: 600; color: var(--ink); }
.at-stat { font-size: 10.5px; color: var(--accent); padding: 3px 8px; border-radius: 999px; background: color-mix(in srgb, var(--accent) 14%, transparent); }
.at-rows { display: flex; flex-direction: column; gap: 8px; }
.at-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 11px;
  border-radius: 11px;
  background: var(--card-surface);
  border: 1px solid transparent;
  transition: border-color 220ms ease, opacity 220ms ease;
}
.at-row.pending { opacity: 0.45; }
.at-row.running { border-color: rgba(56, 189, 248, 0.45); opacity: 1; }
.at-row.done { border-color: color-mix(in srgb, var(--accent) 32%, transparent); opacity: 1; }
.at-ic {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 10px;
  font-weight: 700;
  border: 1.5px solid var(--line-strong);
  flex-shrink: 0;
}
.at-row.running .at-ic { border-color: #38bdf8; border-top-color: transparent; }
.at-row.done .at-ic { background: var(--accent); border-color: var(--accent); color: #050507; }
.at-fn { font-size: 11.5px; color: var(--ink); flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.at-ms { font-size: 10.5px; color: var(--ink-3); }
`,
    js: `
const card = document.getElementById('atCard');
const stat = document.getElementById('atStat');
const rows = Array.from(document.querySelectorAll('.at-row'));
let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

let clock = 1.4;
card.addEventListener('click', () => { clock = 0; });

FORMA.createLoop(({ dt, elapsed }) => {
  const pace = Number(params.pace) || 1.0;
  const glow = Number(params.glow) || 1.0;
  clock = (clock + dt * pace) % 4.6;
  const active = Math.floor(clock / 0.85);
  const doneCount = Math.min(rows.length, active);
  stat.textContent = doneCount + ' / ' + rows.length + (doneCount === rows.length ? ' VERIFIED' : ' RUNNING');

  rows.forEach((row, i) => {
    const ic = row.querySelector('.at-ic');
    const isDone = i < active;
    const isRun = i === active && active < rows.length;
    row.classList.toggle('done', isDone);
    row.classList.toggle('running', isRun);
    row.classList.toggle('pending', !isDone && !isRun);
    ic.textContent = isDone ? '✓' : '';
    ic.style.transform = isRun ? 'rotate(' + ((elapsed * 360) % 360).toFixed(0) + 'deg)' : 'none';
    ic.style.boxShadow = isDone ? '0 0 ' + Math.round(10 * glow) + 'px color-mix(in srgb, var(--accent) 55%, transparent)' : 'none';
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
    summaryZh: '动态分段上下文窗口进度条，清晰拆解 System、History、Tools 与 Output 占比并支持悬停细览。',
    summaryEn: 'Animated segmented bar breaking down System, History, Tools, and Output tokens with interactive details.',
    tags: ['AI 交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'outputLoad', labelZh: '输出负载', labelEn: 'Output Load %', type: 'range', defaultValue: 22, min: 6, max: 44, step: 2, unit: '%' },
      { key: 'barHeight', labelZh: '进度条高', labelEn: 'Bar Height', type: 'range', defaultValue: 14, min: 8, max: 22, step: 2, unit: 'px' },
      { key: 'accent', labelZh: '系统段色', labelEn: 'System Color', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="cw-card">
  <div class="cw-head">
    <span class="cw-title">Context Window</span>
    <span class="cw-total mono" id="cwTotal">94.2k / 128k</span>
  </div>
  <div class="cw-bar" id="cwBar">
    <div class="cw-seg s0" data-i="0"></div>
    <div class="cw-seg s1" data-i="1"></div>
    <div class="cw-seg s2" data-i="2"></div>
    <div class="cw-seg s3" data-i="3"></div>
  </div>
  <div class="cw-legend" id="cwLegend">
    <button class="cw-item active" data-i="0" type="button"><i class="dot d0"></i>System</button>
    <button class="cw-item" data-i="1" type="button"><i class="dot d1"></i>History</button>
    <button class="cw-item" data-i="2" type="button"><i class="dot d2"></i>Tools</button>
    <button class="cw-item" data-i="3" type="button"><i class="dot d3"></i>Output</button>
  </div>
  <div class="cw-detail mono" id="cwDetail">SYSTEM PROMPT · 18.4k TOKENS (14.4%)</div>
</div>
`,
    css: `
.cw-card {
  width: 424px;
  max-width: 92%;
  padding: 20px 22px;
  border-radius: 18px;
  background: var(--card-bg);
  border: 1px solid var(--line-strong);
  box-shadow: 0 16px 38px rgba(0, 0, 0, 0.08);
}
[data-theme="dark"] .cw-card { box-shadow: 0 18px 44px rgba(0, 0, 0, 0.48); }
.cw-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
.cw-title { font-size: 14px; font-weight: 600; color: var(--ink); }
.cw-total { font-size: 12px; color: var(--ink-2); }
.cw-bar {
  display: flex;
  gap: 3px;
  width: 100%;
  height: 14px;
  padding: 2px;
  border-radius: 999px;
  background: var(--card-surface);
  overflow: hidden;
}
.cw-seg {
  height: 100%;
  border-radius: 999px;
  cursor: pointer;
  transition: opacity 200ms ease, filter 200ms ease;
}
.s0, .d0 { background: var(--accent); }
.s1, .d1 { background: #6366f1; }
.s2, .d2 { background: #f59e0b; }
.s3, .d3 { background: #10b981; }
.cw-legend { display: flex; gap: 8px; margin-top: 14px; flex-wrap: wrap; }
.cw-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: transparent;
  color: var(--ink-2);
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
}
.cw-item.active { border-color: var(--line-strong); background: var(--card-surface); color: var(--ink); }
.dot { width: 7px; height: 7px; border-radius: 50%; display: inline-block; }
.cw-detail {
  margin-top: 12px;
  padding: 9px 12px;
  border-radius: 10px;
  background: var(--card-surface);
  font-size: 11px;
  color: var(--ink);
}
`,
    js: `
const names = ['SYSTEM PROMPT', 'CHAT HISTORY', 'TOOL SCHEMAS', 'LIVE OUTPUT'];
const barEl = document.getElementById('cwBar');
const totalEl = document.getElementById('cwTotal');
const detailEl = document.getElementById('cwDetail');
const segEls = Array.from(document.querySelectorAll('.cw-seg'));
const legEls = Array.from(document.querySelectorAll('.cw-item'));

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 2400);
const outS = new FORMA.Spring(22, { stiffness: 140, damping: 18 });
let active = 0, clock = 0;

function focus(i) {
  active = ((i % 4) + 4) % 4;
  legEls.forEach((el, k) => el.classList.toggle('active', k === active));
  segEls.forEach((el, k) => { el.style.opacity = k === active ? '1' : '0.48'; });
}
segEls.forEach((el, i) => {
  el.addEventListener('pointerenter', () => { idle.markInput(); focus(i); });
  el.addEventListener('click', () => { idle.markInput(); focus(i); });
});
legEls.forEach((el, i) => el.addEventListener('click', () => { idle.markInput(); focus(i); }));
focus(0);

FORMA.createLoop(({ dt, elapsed }) => {
  const baseOut = Number(params.outputLoad) || 22;
  barEl.style.height = (Number(params.barHeight) || 14) + 'px';

  clock += dt;
  if (idle.idle && clock > 1.8) {
    clock = 0;
    focus(active + 1);
  }

  outS.set(FORMA.clamp(baseOut + Math.sin(elapsed * 1.4) * 7, 5, 42));
  const vals = [14, 34, 15, outS.step(dt)];
  const sum = vals[0] + vals[1] + vals[2] + vals[3];
  vals.forEach((v, i) => { segEls[i].style.width = v.toFixed(2) + '%'; });

  const totalK = ((sum / 100) * 128).toFixed(1);
  totalEl.textContent = totalK + 'k / 128k (' + Math.round(sum) + '%)';

  const curV = vals[active];
  const curK = ((curV / 100) * 128).toFixed(1);
  detailEl.textContent = names[active] + ' · ' + curK + 'k TOKENS (' + curV.toFixed(1) + '%)';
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
    summaryZh: '暗黑紧凑听写悬浮胶囊，内置多条实时声学频谱波形、毫秒计时器与暂停触发钮。',
    summaryEn: 'Compact dictation pill with reactive multi-bar acoustic waveform, live timer, and stop trigger.',
    tags: ['AI 交互', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'bars', labelZh: '频谱条数', labelEn: 'Wave Bars', type: 'range', defaultValue: 16, min: 10, max: 22, step: 2 },
      { key: 'sensitivity', labelZh: '拾音灵敏度', labelEn: 'Mic Gain', type: 'range', defaultValue: 1.15, min: 0.4, max: 2.0, step: 0.05 },
      { key: 'accent', labelZh: '录制指示色', labelEn: 'Record Color', type: 'color', defaultValue: '#ff453a' },
    ],
    html: `
<div class="vd-wrap">
  <div class="vd-pill">
    <span class="vd-rec" id="vdRec"></span>
    <div class="vd-wave" id="vdWave"></div>
    <span class="vd-time mono" id="vdTime">00:00.0</span>
    <button class="vd-stop" id="vdStop" type="button" aria-label="Toggle recording"><span class="sq" id="vdIcon"></span></button>
  </div>
  <div class="vd-sub" id="vdSub">“Set spring stiffness to 280 and enable dark OLED stage…”</div>
</div>
`,
    css: `
.vd-wrap { display: flex; flex-direction: column; align-items: center; gap: 14px; max-width: 92%; }
.vd-pill {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  padding: 10px 12px 10px 16px;
  border-radius: 999px;
  background: var(--card-bg);
  border: 1px solid var(--line-strong);
  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.46);
}
[data-theme="light"] .vd-pill { box-shadow: 0 14px 34px rgba(15, 23, 42, 0.12); }
.vd-rec {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 12px var(--accent);
}
.vd-wave {
  display: flex;
  align-items: center;
  gap: 3px;
  height: 28px;
}
.vd-bar {
  width: 3px;
  height: 24px;
  border-radius: 999px;
  background: var(--ink);
  transform-origin: center;
  will-change: transform;
}
.vd-time { font-size: 12px; color: var(--ink-2); min-width: 56px; text-align: right; }
.vd-stop {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 0;
  background: color-mix(in srgb, var(--accent) 18%, var(--card-surface));
  display: grid;
  place-items: center;
  cursor: pointer;
}
.sq {
  width: 10px;
  height: 10px;
  border-radius: 3px;
  background: var(--accent);
  transition: border-radius 180ms ease;
}
.vd-sub { font-size: 12px; color: var(--ink-2); text-align: center; }
`,
    js: `
const waveEl = document.getElementById('vdWave');
const recEl = document.getElementById('vdRec');
const timeEl = document.getElementById('vdTime');
const stopBtn = document.getElementById('vdStop');
const iconEl = document.getElementById('vdIcon');
const subEl = document.getElementById('vdSub');

const lines = [
  '“Set spring stiffness to 280 and enable dark OLED stage…”',
  '“Export standalone zero-dependency HTML bundle for review…”',
  '“Add subtle radial highlight around cursor coordinates…”',
];

let params = Object.assign({}, FORMA.params);
let barEls = [];
let barSprings = [];
let recording = true;
let recTime = 0;

function rebuildBars(count) {
  waveEl.innerHTML = '';
  barEls = [];
  barSprings = [];
  for (let i = 0; i < count; i++) {
    const d = document.createElement('span');
    d.className = 'vd-bar';
    waveEl.appendChild(d);
    barEls.push(d);
    barSprings.push(new FORMA.Spring(0.2, { stiffness: 320, damping: 18 }));
  }
}
rebuildBars(Number(params.bars) || 16);

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  const n = Math.round(Number(params.bars) || 16);
  if (n !== barEls.length) rebuildBars(n);
});

stopBtn.addEventListener('click', () => {
  recording = !recording;
  iconEl.style.borderRadius = recording ? '3px' : '50%';
});

FORMA.createLoop(({ dt, elapsed }) => {
  const gain = Number(params.sensitivity) || 1.15;
  if (recording) recTime += dt;

  const mins = String(Math.floor(recTime / 60)).padStart(2, '0');
  const secs = String(Math.floor(recTime % 60)).padStart(2, '0');
  const tenth = Math.floor((recTime % 1) * 10);
  timeEl.textContent = mins + ':' + secs + '.' + tenth;

  recEl.style.opacity = recording ? String((0.45 + 0.55 * Math.sin(elapsed * 5.2)).toFixed(2)) : '0.25';
  subEl.textContent = lines[Math.floor(elapsed / 3.2) % lines.length];

  const mid = (barEls.length - 1) * 0.5;
  for (let i = 0; i < barEls.length; i++) {
    const env = 1 - Math.abs(i - mid) / Math.max(1, mid + 1);
    const wave = recording
      ? FORMA.clamp((0.18 + Math.abs(Math.sin(elapsed * (5.2 + i * 0.35) + i * 0.7)) * 0.82 * env) * gain, 0.14, 1.15)
      : 0.14;
    barSprings[i].set(wave);
    const h = barSprings[i].step(dt);
    barEls[i].style.transform = 'scaleY(' + h.toFixed(3) + ')';
    barEls[i].style.opacity = String((0.35 + h * 0.65).toFixed(2));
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
    summaryZh: '圆形搜索按钮以阻尼弹簧液态展开为完整搜索栏，并交错浮现实时联想候选行。',
    summaryEn: 'Compact search icon smoothly morphing via spring physics into a full query pill with live suggestions.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '展开弹力', labelEn: 'Stiffness', type: 'range', defaultValue: 260, min: 150, max: 400, step: 10 },
      { key: 'expandedWidth', labelZh: '展开宽度', labelEn: 'Expanded Width', type: 'range', defaultValue: 368, min: 290, max: 420, step: 6, unit: 'px' },
      { key: 'accent', labelZh: '搜索主色', labelEn: 'Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="sm-wrap">
  <div class="sm-bar" id="smBar">
    <button class="sm-icon" id="smToggle" type="button" aria-label="Search">⌕</button>
    <div class="sm-q" id="smQ">liquid glass</div>
    <span class="sm-kbd mono" id="smKbd">⌘K</span>
  </div>
  <div class="sm-drop" id="smDrop">
    <div class="sm-row active"><span>Liquid Glass Dock</span><span class="mono">Apple UI</span></div>
    <div class="sm-row"><span>Fibonacci Optical Sphere</span><span class="mono">3D Motion</span></div>
    <div class="sm-row"><span>Voice Dictation Pill</span><span class="mono">AI Agent</span></div>
  </div>
</div>
`,
    css: `
.sm-wrap { display: flex; flex-direction: column; align-items: center; gap: 10px; }
.sm-bar {
  display: flex;
  align-items: center;
  height: 46px;
  padding: 0 7px;
  border-radius: 999px;
  background: var(--card-bg);
  border: 1px solid var(--line-strong);
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.09);
  overflow: hidden;
  cursor: pointer;
}
[data-theme="dark"] .sm-bar { box-shadow: 0 18px 44px rgba(0, 0, 0, 0.5); }
.sm-icon {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 0;
  background: color-mix(in srgb, var(--accent) 14%, transparent);
  color: var(--accent);
  font-size: 18px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  cursor: pointer;
}
.sm-q {
  flex: 1;
  margin-left: 10px;
  font-size: 13.5px;
  color: var(--ink);
  white-space: nowrap;
  overflow: hidden;
}
.sm-kbd {
  font-size: 10.5px;
  padding: 3px 7px;
  border-radius: 6px;
  background: var(--card-surface);
  color: var(--ink-3);
  margin-right: 4px;
}
.sm-drop {
  width: 368px;
  max-width: 90vw;
  border-radius: 16px;
  padding: 6px;
  background: var(--card-bg);
  border: 1px solid var(--line-strong);
  box-shadow: 0 16px 38px rgba(0, 0, 0, 0.1);
  transform-origin: top center;
  will-change: transform, opacity;
}
.sm-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 9px 12px;
  border-radius: 10px;
  font-size: 12.5px;
  color: var(--ink);
  cursor: pointer;
}
.sm-row .mono { font-size: 10.5px; color: var(--ink-3); }
.sm-row.active { background: color-mix(in srgb, var(--accent) 12%, transparent); color: var(--accent); }
`,
    js: `
const bar = document.getElementById('smBar');
const qEl = document.getElementById('smQ');
const kbdEl = document.getElementById('smKbd');
const drop = document.getElementById('smDrop');
const rows = Array.from(document.querySelectorAll('.sm-row'));

let params = Object.assign({}, FORMA.params);
const openS = new FORMA.Spring(1, { stiffness: 260, damping: 22 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  openS.stiffness = Number(params.stiffness) || 260;
});

const idle = FORMA.createIdleController(stage, 2500);
const queries = ['liquid glass', 'fibonacci sphere', 'voice dictation'];
let expanded = true, qIdx = 0, clock = 0;

function setExpanded(next) {
  expanded = next;
  openS.set(expanded ? 1 : 0);
}

bar.addEventListener('click', () => { idle.markInput(); clock = 0; setExpanded(!expanded); });
rows.forEach((r, i) => r.addEventListener('click', () => {
  idle.markInput();
  qIdx = i;
  rows.forEach((el, k) => el.classList.toggle('active', k === i));
  qEl.textContent = queries[i];
}));

FORMA.createLoop(({ dt }) => {
  const maxW = Number(params.expandedWidth) || 368;
  clock += dt;
  if (idle.idle && clock > 2.2) {
    clock = 0;
    if (expanded) {
      qIdx = (qIdx + 1) % queries.length;
      if (qIdx === 0) setExpanded(false);
    } else {
      setExpanded(true);
    }
    rows.forEach((el, k) => el.classList.toggle('active', k === qIdx));
  }

  const v = FORMA.clamp(openS.step(dt), 0, 1.05);
  const w = 46 + FORMA.clamp(v, 0, 1) * (maxW - 46);
  bar.style.width = w.toFixed(1) + 'px';
  drop.style.width = maxW + 'px';

  const txt = queries[qIdx];
  const chars = Math.floor(FORMA.clamp((clock / 0.85), 0, 1) * txt.length);
  qEl.textContent = expanded ? txt.slice(0, Math.max(1, chars)) : '';
  qEl.style.opacity = String(FORMA.clamp((v - 0.3) * 1.6, 0, 1).toFixed(2));
  kbdEl.style.opacity = qEl.style.opacity;

  drop.style.opacity = String(FORMA.clamp((v - 0.25) * 1.4, 0, 1).toFixed(2));
  drop.style.transform = 'translateY(' + ((1 - v) * -12).toFixed(1) + 'px) scale(' + (0.94 + v * 0.06).toFixed(3) + ')';
  drop.style.pointerEvents = v > 0.5 ? 'auto' : 'none';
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
    summaryZh: '暗黑命令面板列表，弹簧滑行磨砂高亮胶囊背景无缝追踪悬停、点击与方向键焦点。',
    summaryEn: 'Keyboard and hover navigable command list with a spring-gliding highlight pill backdrop.',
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
  <div class="cp-head mono"><span>⌘K COMMAND PALETTE</span><span id="cpHint">↵ RUN</span></div>
  <div class="cp-list" id="cpList">
    <div class="cp-bg" id="cpBg"></div>
    <button class="cp-item active" type="button"><span>✦ New Spatial Component</span><kbd class="mono">⌘N</kbd></button>
    <button class="cp-item" type="button"><span>◐ Toggle Stage Theme</span><kbd class="mono">⌘T</kbd></button>
    <button class="cp-item" type="button"><span>⤓ Export Standalone HTML</span><kbd class="mono">⌘E</kbd></button>
    <button class="cp-item" type="button"><span>∿ Inspect Spring Curve</span><kbd class="mono">⌘I</kbd></button>
    <button class="cp-item" type="button"><span>⧉ Copy AI Integration Prompt</span><kbd class="mono">⌘C</kbd></button>
  </div>
</div>
`,
    css: `
.cp-card {
  width: 384px;
  max-width: 92%;
  padding: 10px;
  border-radius: 18px;
  background: var(--card-bg);
  border: 1px solid var(--line-strong);
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.5);
}
[data-theme="light"] .cp-card { box-shadow: 0 18px 42px rgba(15, 23, 42, 0.12); }
.cp-head {
  display: flex;
  justify-content: space-between;
  padding: 4px 10px 10px;
  font-size: 10px;
  letter-spacing: 0.08em;
  color: var(--ink-3);
  border-bottom: 1px solid var(--line);
  margin-bottom: 6px;
}
.cp-list { position: relative; display: flex; flex-direction: column; }
.cp-bg {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 38px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--accent) 18%, var(--card-surface));
  border: 1px solid color-mix(in srgb, var(--accent) 44%, transparent);
  pointer-events: none;
  will-change: transform;
}
.cp-item {
  position: relative;
  z-index: 2;
  height: 38px;
  padding: 0 12px;
  border: 0;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13px;
  color: var(--ink-2);
  cursor: pointer;
  transition: color 160ms ease;
}
.cp-item.active { color: var(--ink); font-weight: 500; }
.cp-item kbd {
  font-size: 10px;
  padding: 2px 6px;
  border-radius: 5px;
  background: var(--card-surface);
  color: var(--ink-3);
}
`,
    js: `
const bg = document.getElementById('cpBg');
const items = Array.from(document.querySelectorAll('.cp-item'));
const hint = document.getElementById('cpHint');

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
  yS.set(idx * 38);
}

items.forEach((el, i) => {
  el.addEventListener('pointerenter', () => { idle.markInput(); clock = 0; focus(i); });
  el.addEventListener('click', () => {
    idle.markInput();
    clock = 0;
    focus(i);
    scS.snap(0.96);
    scS.set(1);
    hint.textContent = '✓ EXECUTED';
    setTimeout(() => { hint.textContent = '↵ RUN'; }, 700);
  });
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown') { idle.markInput(); focus(idx + 1); }
  if (e.key === 'ArrowUp') { idle.markInput(); focus(idx - 1); }
});

FORMA.createLoop(({ dt }) => {
  clock += dt;
  if (idle.idle && clock > 0.95) {
    clock = 0;
    focus(idx + 1);
  }
  const y = yS.step(dt);
  const sc = scS.step(dt);
  bg.style.transform = 'translate3d(0,' + y.toFixed(2) + 'px,0) scale(' + sc.toFixed(3) + ')';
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
    summaryZh: '行内弹性标签输入栏与实时下拉候选补全，点击或轮播以弹簧缩放动态插入新标签。',
    summaryEn: 'Inline tag input with elastic spring chip insertion and live dropdown suggestion picking.',
    tags: ['微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'bounce', labelZh: '弹性阻尼', labelEn: 'Damping', type: 'range', defaultValue: 18, min: 12, max: 30, step: 1 },
      { key: 'maxTags', labelZh: '上限数量', labelEn: 'Max Tags', type: 'range', defaultValue: 5, min: 3, max: 6, step: 1 },
      { key: 'accent', labelZh: '标签主色', labelEn: 'Tag Color', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="ta-wrap">
  <div class="ta-field" id="taField">
    <div class="ta-tags" id="taTags"></div>
    <span class="ta-typing" id="taTyping"></span><span class="ta-cur" id="taCur"></span>
  </div>
  <div class="ta-drop" id="taDrop"></div>
</div>
`,
    css: `
.ta-wrap { width: 416px; max-width: 92%; display: flex; flex-direction: column; gap: 10px; }
.ta-field {
  min-height: 50px;
  padding: 8px 12px;
  border-radius: 16px;
  background: var(--card-bg);
  border: 1.5px solid color-mix(in srgb, var(--accent) 46%, var(--line));
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.06);
}
.ta-tags { display: contents; }
.ta-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 14%, var(--card-surface));
  color: var(--accent);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  will-change: transform;
}
.ta-chip i { font-style: normal; opacity: 0.65; }
.ta-typing { font-size: 13px; color: var(--ink); }
.ta-cur { width: 2px; height: 15px; background: var(--accent); border-radius: 2px; }
.ta-drop {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  padding: 10px 12px;
  border-radius: 14px;
  background: var(--card-bg);
  border: 1px solid var(--line);
}
.ta-sug {
  padding: 6px 11px;
  border-radius: 999px;
  border: 1px solid var(--line-strong);
  background: var(--card-surface);
  color: var(--ink-2);
  font-size: 12px;
  cursor: pointer;
  transition: border-color 160ms ease, color 160ms ease;
}
.ta-sug.hi { border-color: var(--accent); color: var(--accent); }
`,
    js: `
const pool = ['Liquid Glass', 'Spatial UI', '60fps', 'Optical', 'Spring', 'OLED'];
const tagsEl = document.getElementById('taTags');
const dropEl = document.getElementById('taDrop');
const typingEl = document.getElementById('taTyping');
const curEl = document.getElementById('taCur');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 2400);

let selected = ['60fps', 'Spring'];
const chipSprings = new Map();
let clock = 0;

function render() {
  tagsEl.innerHTML = '';
  selected.forEach((t) => {
    const el = document.createElement('span');
    el.className = 'ta-chip';
    el.innerHTML = t + ' <i>×</i>';
    el.addEventListener('click', () => {
      idle.markInput();
      selected = selected.filter((x) => x !== t);
      chipSprings.delete(t);
      render();
    });
    tagsEl.appendChild(el);
    if (!chipSprings.has(t)) {
      const s = new FORMA.Spring(0.4, { stiffness: 360, damping: Number(params.bounce) || 18 });
      s.set(1);
      chipSprings.set(t, { s, el });
    } else {
      chipSprings.get(t).el = el;
    }
  });

  const avail = pool.filter((x) => !selected.includes(x));
  dropEl.innerHTML = '';
  avail.forEach((t, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'ta-sug' + (i === 0 ? ' hi' : '');
    b.textContent = '+ ' + t;
    b.addEventListener('click', () => {
      idle.markInput();
      clock = 0;
      addTag(t);
    });
    dropEl.appendChild(b);
  });
}

function addTag(t) {
  const max = Math.round(Number(params.maxTags) || 5);
  if (selected.length >= max) {
    const drop = selected.shift();
    chipSprings.delete(drop);
  }
  if (!selected.includes(t)) selected.push(t);
  render();
}
render();

FORMA.createLoop(({ dt, elapsed }) => {
  clock += dt;
  const avail = pool.filter((x) => !selected.includes(x));
  const nextWord = avail[0] || 'Spring';

  if (idle.idle) {
    const p = FORMA.clamp(clock / 1.45, 0, 1);
    typingEl.textContent = nextWord.slice(0, Math.floor(p * nextWord.length));
    if (clock > 1.75) {
      clock = 0;
      typingEl.textContent = '';
      if (avail.length) addTag(nextWord);
      else { selected = ['60fps']; chipSprings.clear(); render(); }
    }
  } else {
    typingEl.textContent = '';
  }

  curEl.style.opacity = String((0.3 + 0.7 * Math.abs(Math.sin(elapsed * 4.5))).toFixed(2));
  chipSprings.forEach(({ s, el }) => {
    s.damping = Number(params.bounce) || 18;
    const sc = s.step(dt);
    el.style.transform = 'scale(' + sc.toFixed(3) + ')';
  });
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
    summaryZh: '紧凑随手记胶囊经弹簧形变展开为结构化迷你清单卡片，支持勾选与自动保存脉动。',
    summaryEn: 'Compact note pill unfolding smoothly via spring morphing into a structured mini notepad card.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '展开弹力', labelEn: 'Stiffness', type: 'range', defaultValue: 250, min: 150, max: 380, step: 10 },
      { key: 'radius', labelZh: '卡片圆角', labelEn: 'Corner Radius', type: 'range', defaultValue: 20, min: 12, max: 28, step: 2, unit: 'px' },
      { key: 'accent', labelZh: '便签主色', labelEn: 'Note Accent', type: 'color', defaultValue: '#ff9500' },
    ],
    html: `
<div class="qn-card" id="qnCard">
  <div class="qn-head" id="qnHead">
    <span class="qn-ico">✎</span>
    <span class="qn-title">Quick Note</span>
    <span class="qn-saved mono" id="qnSaved">● Saved</span>
  </div>
  <div class="qn-body" id="qnBody">
    <label class="qn-item done"><span class="chk">✓</span><span>Tune WebGL2 glass dispersion</span></label>
    <label class="qn-item" id="qnMid"><span class="chk"></span><span>Audit 60fps idle motion deltas</span></label>
    <label class="qn-item"><span class="chk"></span><span>Ship Forma Studio v1.0 release</span></label>
  </div>
</div>
`,
    css: `
.qn-card {
  background: var(--card-bg);
  border: 1px solid var(--line-strong);
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  will-change: width, height, border-radius;
}
[data-theme="dark"] .qn-card { box-shadow: 0 22px 50px rgba(0, 0, 0, 0.52); }
.qn-head {
  height: 46px;
  padding: 0 16px;
  display: flex;
  align-items: center;
  gap: 9px;
  cursor: pointer;
}
.qn-ico {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--accent) 16%, transparent);
  color: var(--accent);
  display: grid;
  place-items: center;
  font-size: 13px;
  flex-shrink: 0;
}
.qn-title { font-size: 13.5px; font-weight: 600; color: var(--ink); white-space: nowrap; }
.qn-saved { margin-left: auto; font-size: 10px; color: var(--accent); white-space: nowrap; }
.qn-body {
  padding: 6px 16px 14px;
  border-top: 1px solid var(--line);
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.qn-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 12.5px;
  color: var(--ink);
  cursor: pointer;
  white-space: nowrap;
}
.qn-item.done { color: var(--ink-3); text-decoration: line-through; }
.chk {
  width: 16px;
  height: 16px;
  border-radius: 5px;
  border: 1.5px solid var(--line-strong);
  display: grid;
  place-items: center;
  font-size: 10px;
  color: #fff;
  flex-shrink: 0;
}
.qn-item.done .chk { background: var(--accent); border-color: var(--accent); }
`,
    js: `
const card = document.getElementById('qnCard');
const head = document.getElementById('qnHead');
const body = document.getElementById('qnBody');
const saved = document.getElementById('qnSaved');
const items = Array.from(document.querySelectorAll('.qn-item'));

let params = Object.assign({}, FORMA.params);
const openS = new FORMA.Spring(1, { stiffness: 250, damping: 22 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  openS.stiffness = Number(params.stiffness) || 250;
});

const idle = FORMA.createIdleController(stage, 2500);
let isOpen = true, clock = 0;

head.addEventListener('click', () => {
  idle.markInput();
  clock = 0;
  isOpen = !isOpen;
  openS.set(isOpen ? 1 : 0);
});

items.forEach((it) => {
  it.addEventListener('click', () => {
    idle.markInput();
    it.classList.toggle('done');
    it.querySelector('.chk').textContent = it.classList.contains('done') ? '✓' : '';
  });
});

FORMA.createLoop(({ dt, elapsed }) => {
  clock += dt;
  if (idle.idle && clock > 2.3) {
    clock = 0;
    isOpen = !isOpen;
    openS.set(isOpen ? 1 : 0);
    if (isOpen) {
      const mid = document.getElementById('qnMid');
      mid.classList.toggle('done');
      mid.querySelector('.chk').textContent = mid.classList.contains('done') ? '✓' : '';
    }
  }

  const v = FORMA.clamp(openS.step(dt), 0, 1.04);
  const maxR = Number(params.radius) || 20;
  const w = 178 + v * (320 - 178);
  const h = 46 + v * (152 - 46);
  const rad = 23 + v * (maxR - 23);

  card.style.width = w.toFixed(1) + 'px';
  card.style.height = h.toFixed(1) + 'px';
  card.style.borderRadius = rad.toFixed(1) + 'px';
  body.style.opacity = String(FORMA.clamp((v - 0.35) * 1.6, 0, 1).toFixed(2));
  saved.style.opacity = String((0.5 + 0.5 * Math.sin(elapsed * 3.4)).toFixed(2));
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
    summaryZh: '三行剪贴板历史卡片栈，点击任意条目以弹簧插值滑升至顶部并闪现 Pasted 徽章。',
    summaryEn: '3-row clipboard stack smoothly sliding the clicked snippet to top with an instant Pasted badge.',
    tags: ['微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '重排刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 290, min: 160, max: 440, step: 10 },
      { key: 'rowGap', labelZh: '行间留白', labelEn: 'Row Gap', type: 'range', defaultValue: 8, min: 4, max: 14, step: 1, unit: 'px' },
      { key: 'accent', labelZh: '粘贴绿釉', labelEn: 'Pasted Color', type: 'color', defaultValue: '#34c759' },
    ],
    html: `
<div class="ch-wrap">
  <div class="ch-label mono">CLIPBOARD HISTORY · CLICK TO PROMOTE</div>
  <div class="ch-stack" id="chStack">
    <button class="ch-row" data-id="0" type="button">
      <span class="ch-kind mono">COLOR</span>
      <span class="ch-code mono">rgba(56, 189, 248, 0.85)</span>
      <span class="ch-badge mono">Pasted</span>
    </button>
    <button class="ch-row" data-id="1" type="button">
      <span class="ch-kind mono">SPRING</span>
      <span class="ch-code mono">stiffness: 280, damping: 24</span>
      <span class="ch-badge mono">Pasted</span>
    </button>
    <button class="ch-row" data-id="2" type="button">
      <span class="ch-kind mono">URL</span>
      <span class="ch-code mono">https://forma.design/studio</span>
      <span class="ch-badge mono">Pasted</span>
    </button>
  </div>
</div>
`,
    css: `
.ch-wrap { width: 404px; max-width: 92%; display: flex; flex-direction: column; gap: 10px; }
.ch-label { font-size: 10px; letter-spacing: 0.08em; color: var(--ink-3); text-align: center; }
.ch-stack { position: relative; height: 176px; }
.ch-row {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 50px;
  padding: 0 14px;
  border-radius: 14px;
  border: 1px solid var(--line-strong);
  background: var(--card-bg);
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.06);
  will-change: transform;
}
[data-theme="dark"] .ch-row { box-shadow: 0 12px 28px rgba(0, 0, 0, 0.42); }
.ch-row.top { border-color: color-mix(in srgb, var(--accent) 55%, var(--line)); }
.ch-kind {
  font-size: 9.5px;
  font-weight: 700;
  padding: 3px 7px;
  border-radius: 6px;
  background: var(--card-surface);
  color: var(--ink-2);
}
.ch-code { flex: 1; text-align: left; font-size: 12px; color: var(--ink); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ch-badge {
  font-size: 10px;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 18%, transparent);
  color: var(--accent);
  opacity: 0;
  transition: opacity 220ms ease;
}
.ch-row.pasted .ch-badge { opacity: 1; }
`,
    js: `
const rows = Array.from(document.querySelectorAll('.ch-row'));
let params = Object.assign({}, FORMA.params);
const ySprings = rows.map((_, i) => new FORMA.Spring(i * 58, { stiffness: 290, damping: 24 }));
const scSprings = rows.map(() => new FORMA.Spring(1, { stiffness: 320, damping: 20 }));

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  const k = Number(params.stiffness) || 290;
  ySprings.forEach((s) => { s.stiffness = k; });
});

const idle = FORMA.createIdleController(stage, 2400);
let order = [0, 1, 2];
let pastedId = 0;
let pastedTimer = 1.1;
let clock = 0;

function promote(id) {
  order = [id, ...order.filter((x) => x !== id)];
  pastedId = id;
  pastedTimer = 1.15;
  scSprings[id].snap(1.04);
  scSprings[id].set(1);
}

rows.forEach((r, id) => {
  r.addEventListener('click', () => { idle.markInput(); clock = 0; promote(id); });
});

FORMA.createLoop(({ dt }) => {
  const gap = Number(params.rowGap) || 8;
  clock += dt;
  pastedTimer = Math.max(0, pastedTimer - dt);

  if (idle.idle && clock > 1.75) {
    clock = 0;
    promote(order[2]);
  }

  order.forEach((id, slot) => {
    ySprings[id].set(slot * (50 + gap));
    const y = ySprings[id].step(dt);
    const sc = scSprings[id].step(dt) * (1 - slot * 0.02);
    const el = rows[id];
    el.style.transform = 'translate3d(0,' + y.toFixed(2) + 'px,0) scale(' + sc.toFixed(3) + ')';
    el.style.zIndex = String(10 - slot);
    el.classList.toggle('top', slot === 0);
    el.classList.toggle('pasted', id === pastedId && pastedTimer > 0);
  });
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
    summaryZh: '复制卡片沿曲线弹簧轨迹缩小飞入底部收纳胶囊，触发弹性吞咽回弹与涟漪计数。',
    summaryEn: 'Pasted snippet card flying and shrinking cleanly into a swallowing status capsule with bounce ripple.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'flightSpeed', labelZh: '飞入速率', labelEn: 'Flight Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1 },
      { key: 'absorbBounce', labelZh: '吞咽弹力', labelEn: 'Absorb Bounce', type: 'range', defaultValue: 1.1, min: 0.5, max: 1.8, step: 0.1 },
      { key: 'accent', labelZh: '胶囊主色', labelEn: 'Capsule Tint', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="ca-stage" id="caStage">
  <div class="ca-snippet" id="caSnip">
    <span class="ca-swatch" id="caSwatch"></span>
    <div>
      <div class="ca-name" id="caName">Apple Blue Token</div>
      <div class="ca-code mono" id="caCode">#0A84FF · ⌘V Captured</div>
    </div>
  </div>
  <div class="ca-dock-wrap">
    <div class="ca-ripple" id="caRipple"></div>
    <button class="ca-capsule" id="caCap" type="button">
      <span class="ca-ic">⧉</span>
      <span class="ca-cap-text" id="caCapText">3 snippets stored</span>
      <span class="ca-plus mono">+1</span>
    </button>
  </div>
</div>
`,
    css: `
.ca-stage {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 52px 20px 44px;
  cursor: pointer;
}
.ca-snippet {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 16px;
  background: var(--card-bg);
  border: 1px solid var(--line-strong);
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.1);
  will-change: transform, opacity;
}
[data-theme="dark"] .ca-snippet { box-shadow: 0 20px 48px rgba(0, 0, 0, 0.5); }
.ca-swatch {
  width: 30px;
  height: 30px;
  border-radius: 9px;
  background: var(--accent);
  box-shadow: 0 6px 14px color-mix(in srgb, var(--accent) 45%, transparent);
}
.ca-name { font-size: 13.5px; font-weight: 600; color: var(--ink); }
.ca-code { font-size: 11px; color: var(--ink-2); margin-top: 2px; }
.ca-dock-wrap { position: relative; display: grid; place-items: center; }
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
  gap: 9px;
  padding: 10px 18px;
  border-radius: 999px;
  border: 1px solid var(--line-strong);
  background: var(--card-bg);
  color: var(--ink);
  font-size: 13px;
  font-weight: 600;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  will-change: transform;
}
.ca-ic { color: var(--accent); }
.ca-plus {
  font-size: 10.5px;
  padding: 2px 7px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 16%, transparent);
  color: var(--accent);
}
`,
    js: `
const items = [
  { name: 'Apple Blue Token', code: '#0A84FF · ⌘V Captured', col: '#0a84ff' },
  { name: 'Spring Damping Preset', code: 'k=280, c=24 · ⌘V Captured', col: '#8b5cf6' },
  { name: 'Liquid Glass Blur', code: 'ior=1.45 · ⌘V Captured', col: '#10b981' },
];
const caStage = document.getElementById('caStage');
const snip = document.getElementById('caSnip');
const swatch = document.getElementById('caSwatch');
const nameEl = document.getElementById('caName');
const codeEl = document.getElementById('caCode');
const cap = document.getElementById('caCap');
const capText = document.getElementById('caCapText');
const ripple = document.getElementById('caRipple');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

const capScaleS = new FORMA.Spring(1, { stiffness: 320, damping: 14 });
let stored = 3;
let itemIdx = 0;
let flight = 0; // 0..1.5 cycle
let absorbed = false;
let ripT = 1;

function nextSnippet() {
  itemIdx = (itemIdx + 1) % items.length;
  const it = items[itemIdx];
  nameEl.textContent = it.name;
  codeEl.textContent = it.code;
  swatch.style.background = it.col;
  flight = 0;
  absorbed = false;
}

caStage.addEventListener('click', () => {
  if (flight < 0.25) flight = 0.28;
  else nextSnippet();
});

FORMA.createLoop(({ dt }) => {
  const spd = Number(params.flightSpeed) || 1.0;
  const bounce = Number(params.absorbBounce) || 1.1;

  flight += dt * 0.62 * spd;
  if (flight > 1.55) nextSnippet();

  // Hold briefly (0..0.28), then fly down into capsule (0.28..0.82), then rest absorbed
  const f = FORMA.clamp((flight - 0.28) / 0.52, 0, 1);
  const ease = f * f * (3 - 2 * f);
  const arcX = Math.sin(f * Math.PI) * 24;
  const dropY = ease * 144;
  const sc = 1 - ease * 0.78;
  const rot = Math.sin(f * Math.PI) * -6;
  const op = f < 0.88 ? 1 : FORMA.clamp(1 - (f - 0.88) / 0.12, 0, 1);

  snip.style.transform = 'translate3d(' + arcX.toFixed(1) + 'px,' + dropY.toFixed(1) + 'px,0) scale(' + sc.toFixed(3) + ') rotate(' + rot.toFixed(1) + 'deg)';
  snip.style.opacity = String(op.toFixed(2));

  if (f >= 0.92 && !absorbed) {
    absorbed = true;
    stored = stored >= 12 ? 1 : stored + 1;
    capText.textContent = stored + (stored === 1 ? ' snippet stored' : ' snippets stored');
    capScaleS.impulse(2.6 * bounce);
    ripT = 0;
  }

  const cs = capScaleS.step(dt);
  cap.style.transform = 'scaleX(' + (1 + (cs - 1) * 1.15).toFixed(3) + ') scaleY(' + (1 - (cs - 1) * 0.65).toFixed(3) + ')';

  if (ripT < 1) {
    ripT = Math.min(1, ripT + dt * 2.2);
    ripple.style.transform = 'scale(' + (1 + ripT * 0.42).toFixed(3) + ')';
    ripple.style.opacity = String(((1 - ripT) * 0.7).toFixed(2));
  } else {
    ripple.style.opacity = '0';
  }
});
`,
  },
];
