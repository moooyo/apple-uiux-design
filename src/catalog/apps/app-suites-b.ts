import type { AppSuiteItem } from '../../engine/types';

const COMMON_IOS_BASE = `
.ios-screen {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 38px 16px 12px;
  overflow: hidden;
  background: var(--app-bg);
  color: var(--app-ink);
}
.ios-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
  flex-shrink: 0;
}
.ios-eyebrow {
  font-size: 9.5px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--app-muted);
}
.ios-title {
  font-size: 17px;
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.15;
  margin-top: 2px;
}
.ios-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 9px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 600;
  background: var(--app-surface);
  border: 1px solid var(--app-line);
  color: var(--app-ink);
}
.ios-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 8px var(--accent);
}
.ios-body {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.ios-tabbar {
  margin-top: 10px;
  padding-top: 8px;
  border-top: 1px solid var(--app-line);
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 4px;
  flex-shrink: 0;
}
.ios-tab {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  font-size: 9px;
  font-weight: 500;
  color: var(--app-muted);
  opacity: 0.72;
}
.ios-tab svg {
  width: 16px;
  height: 16px;
  stroke: currentColor;
  fill: none;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.ios-tab.active {
  color: var(--accent);
  opacity: 1;
  font-weight: 600;
}
.ios-home-pill {
  width: 96px;
  height: 3.5px;
  border-radius: 999px;
  background: var(--app-ink);
  opacity: 0.18;
  margin: 8px auto 0;
  flex-shrink: 0;
}
.tactile {
  cursor: pointer;
  transition: transform 140ms cubic-bezier(0.2, 0.8, 0.2, 1), background-color 180ms ease, border-color 180ms ease;
}
.tactile:active {
  transform: scale(0.97);
}
`;

function buildTabbar(activeIndex: number, labels: [string, string, string, string], icons: [string, string, string, string]): string {
  return `<nav class="ios-tabbar" aria-label="Navigation">${labels
    .map(
      (label, i) =>
        `<div class="ios-tab${i === activeIndex ? ' active' : ''}">${icons[i]}<span>${label}</span></div>`
    )
    .join('')}</nav><div class="ios-home-pill"></div>`;
}

const STILL_THEME_CSS = `
${COMMON_IOS_BASE}
:root, [data-theme="light"] {
  --app-bg: #f5f7f6;
  --app-surface: #ffffff;
  --app-surface-2: #e9efec;
  --app-ink: #121c1a;
  --app-muted: #687874;
  --app-line: rgba(18, 28, 26, 0.08);
}
[data-theme="dark"] {
  --app-bg: #080d0c;
  --app-surface: #111918;
  --app-surface-2: #1a2624;
  --app-ink: #eef5f3;
  --app-muted: #829691;
  --app-line: rgba(238, 245, 243, 0.1);
}
`;

const STILL_ICONS: [string, string, string, string] = [
  '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M5 18V8M12 18V5M19 18v-7"/><circle cx="5" cy="11" r="2"/><circle cx="12" cy="9" r="2"/><circle cx="19" cy="13" r="2"/></svg>',
  '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M8 10v4M13 9v6M17 11v2"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z"/></svg>',
];

const VELA_THEME_CSS = `
${COMMON_IOS_BASE}
:root, [data-theme="dark"] {
  --app-bg: #050609;
  --app-surface: #101218;
  --app-surface-2: #181c26;
  --app-ink: #f4f7fb;
  --app-muted: #818ba0;
  --app-line: rgba(255, 255, 255, 0.1);
}
[data-theme="light"] {
  --app-bg: #f4f6fa;
  --app-surface: #ffffff;
  --app-surface-2: #e8ecf4;
  --app-ink: #0f131c;
  --app-muted: #626d82;
  --app-line: rgba(15, 19, 28, 0.09);
}
`;

const VELA_ICONS: [string, string, string, string] = [
  '<svg viewBox="0 0 24 24"><path d="M4 6h16v10H8l-4 3V6z"/></svg>',
  '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><path d="M4 12h1.5M18.5 12H20M12 4v1.5M12 18.5V20"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M5 7l2 2 4-4M14 7h6M5 17l2 2 4-4M14 17h6"/></svg>',
  '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/></svg>',
];

const AURUM_THEME_CSS = `
${COMMON_IOS_BASE}
:root, [data-theme="light"] {
  --app-bg: #f9f7f2;
  --app-surface: #ffffff;
  --app-surface-2: #efeae0;
  --app-ink: #171512;
  --app-muted: #7b7367;
  --app-line: rgba(23, 21, 18, 0.09);
}
[data-theme="dark"] {
  --app-bg: #0c0b09;
  --app-surface: #171512;
  --app-surface-2: #221f1a;
  --app-ink: #f7f3ea;
  --app-muted: #9a9183;
  --app-line: rgba(247, 243, 234, 0.11);
}
`;

const AURUM_ICONS: [string, string, string, string] = [
  '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 8v8M9.5 10.5c0-1 1-1.5 2.5-1.5s2.5.6 2.5 1.5-1 1.5-2.5 1.5-2.5.6-2.5 1.5 1 1.5 2.5 1.5 2.5-.6 2.5-1.5"/></svg>',
  '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="2.5"/><path d="M3 10.5h18"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M4 17l5-5 4 3 7-8"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M5 7h14M5 12h14M5 17h9"/></svg>',
];

const KLANG_THEME_CSS = `
${COMMON_IOS_BASE}
:root, [data-theme="dark"] {
  --app-bg: #09090b;
  --app-surface: #141418;
  --app-surface-2: #1e1e24;
  --app-ink: #f5f3ef;
  --app-muted: #8a8780;
  --app-line: rgba(255, 255, 255, 0.1);
}
[data-theme="light"] {
  --app-bg: #f4f3ef;
  --app-surface: #ffffff;
  --app-surface-2: #e9e6df;
  --app-ink: #161513;
  --app-muted: #706d66;
  --app-line: rgba(22, 21, 19, 0.09);
}
`;

const KLANG_ICONS: [string, string, string, string] = [
  '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/></svg>',
  '<svg viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="16" rx="2"/><path d="M9 4v16"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M4 14h4M10 9h4M16 16h4M6 5v14M12 5v14M18 5v14"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h11M4 18h14"/></svg>',
];

export const APP_SUITES_B: AppSuiteItem[] = [
  // =========================================================================
  // 5. STILL — DEEP FOCUS & FLOW APP
  // =========================================================================
  {
    slug: 'app-still-focus',
    section: 'app',
    titleZh: '静流 · 深度专注与心流 App',
    titleEn: 'Still · Deep Focus & Flow App',
    summaryZh: '以呼吸同心莲波与青瓷极简留白为核心的四屏心流专注系统，包含心流计时器、三轨声景混音、每日专注节律与禅意干扰屏蔽。',
    summaryEn: 'A serene 4-screen deep-focus suite featuring a breathing lotus timer, 3-track acoustic soundscape mixer, daily flow rhythm blocks, and tactile distraction shield.',
    tags: ['4 屏套系', '专注冥想', '极简画廊'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    accentColor: '#0f766e',
    params: [
      { key: 'accent', labelZh: '静谧青瓷色', labelEn: 'Celadon Accent', type: 'color', defaultValue: '#0f766e' },
      { key: 'breath', labelZh: '呼吸节律速率', labelEn: 'Breathing Cadence', type: 'range', defaultValue: 1, min: 0.5, max: 1.6, step: 0.1 },
    ],
    designNotes: {
      intentZh: '降低视觉噪声，用柔和的同心呼吸波纹与垂直声学推子帮助用户自然进入并维持深度工作状态。',
      intentEn: 'Minimizes cognitive noise through gentle breathing geometry and tactile vertical soundscape faders.',
      useCasesZh: ['深度专注与番茄钟 iOS App', '冥想与白噪音混音器', '数字排毒与免打扰工具'],
      useCasesEn: ['Deep work & Pomodoro iOS apps', 'Ambient soundscape mixers', 'Digital wellbeing focus tools'],
      engineeringZh: ['正弦呼吸包络驱动同心花瓣 Canvas 几何', '三轨垂直推子实时调制多频声波条'],
      engineeringEn: ['Sinusoidal breathing envelope driving concentric lotus canvas', '3 vertical pointer faders modulating live acoustic wave bars'],
    },
    screens: [
      // 01 Ambient Focus Timer
      {
        index: '01',
        titleZh: '心流计时',
        titleEn: 'Ambient Focus Timer',
        subtitleZh: '呼吸同心莲波与 25:00 等宽倒计时',
        subtitleEn: 'Breathing concentric ripples with start/pause morph & 25:00 clock',
        html: `
<div class="ios-screen">
  <header class="ios-header">
    <div>
      <div class="ios-eyebrow">STILL · DEEP WORK</div>
      <div class="ios-title">Flow Session</div>
    </div>
    <div class="ios-badge"><span class="ios-dot"></span><span id="breathLbl">Inhale</span></div>
  </header>
  <div class="ios-body">
    <div class="lotus-card">
      <canvas id="lotusCanvas"></canvas>
      <div class="clock-over">
        <div class="clock-val tabular" id="clockVal">25:00</div>
        <div class="clock-sub mono" id="clockSub">QUIET ARCHITECTURE</div>
      </div>
    </div>
    <div class="dur-pills">
      <button class="d-pill tactile active" data-min="25">25m</button>
      <button class="d-pill tactile" data-min="45">45m</button>
      <button class="d-pill tactile" data-min="60">60m</button>
    </div>
    <button id="flowBtn" class="flow-btn tactile">Pause Flow</button>
  </div>
  ${buildTabbar(0, ['Timer', 'Mixer', 'Rhythm', 'Shield'], STILL_ICONS)}
</div>`,
        css: `
${STILL_THEME_CSS}
.lotus-card {
  position: relative; flex: 1; min-height: 225px;
  border-radius: 24px; background: var(--app-surface);
  border: 1px solid var(--app-line); overflow: hidden;
  display: flex; align-items: center; justify-content: center;
}
#lotusCanvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.clock-over { position: relative; z-index: 2; text-align: center; pointer-events: none; }
.clock-val { font-size: 38px; font-weight: 600; letter-spacing: -0.04em; line-height: 1; }
.clock-sub { font-size: 8.5px; letter-spacing: 0.14em; color: var(--app-muted); margin-top: 6px; }
.dur-pills { display: grid; grid-template-columns: repeat(3, 1fr); gap: 7px; flex-shrink: 0; }
.d-pill {
  padding: 9px; border-radius: 12px;
  border: 1.5px solid var(--app-line); background: var(--app-surface);
  color: var(--app-muted); font-size: 11px; font-weight: 600;
}
.d-pill.active { border-color: var(--accent); color: var(--accent); }
.flow-btn {
  padding: 12px; border-radius: 15px; border: none;
  background: var(--accent); color: #ffffff;
  font-size: 12.5px; font-weight: 600; flex-shrink: 0;
}
.flow-btn.paused { background: var(--app-ink); color: var(--app-bg); }
`,
        js: `
const canvas = document.getElementById('lotusCanvas');
const ctx = canvas.getContext('2d');
const clockVal = document.getElementById('clockVal');
const breathLbl = document.getElementById('breathLbl');
const flowBtn = document.getElementById('flowBtn');
const pills = Array.from(document.querySelectorAll('.d-pill'));

let running = true;
let remaining = 25 * 60;
const scaleS = new FORMA.Spring(1, { stiffness: 120, damping: 18 });

pills.forEach((p) => {
  p.addEventListener('click', () => {
    pills.forEach((el) => el.classList.toggle('active', el === p));
    remaining = Number(p.dataset.min) * 60;
    running = true;
    flowBtn.classList.remove('paused');
    flowBtn.textContent = 'Pause Flow';
  });
});

flowBtn.addEventListener('click', () => {
  running = !running;
  flowBtn.classList.toggle('paused', !running);
  flowBtn.textContent = running ? 'Pause Flow' : 'Resume Flow';
  scaleS.set(running ? 1 : 0.86);
});

FORMA.createLoop(({ dt, elapsed }) => {
  const cadence = Number(FORMA.params.breath || 1);
  if (running) {
    remaining = Math.max(0, remaining - dt);
  }
  const mm = String(Math.floor(remaining / 60)).padStart(2, '0');
  const ss = String(Math.floor(remaining % 60)).padStart(2, '0');
  clockVal.textContent = mm + ':' + ss;

  const wave = Math.sin(elapsed * 0.9 * cadence);
  breathLbl.textContent = running ? (wave >= 0 ? 'Inhale' : 'Exhale') : 'Paused';
  const sc = scaleS.step(dt);

  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(rect.width, 200), h = Math.max(rect.height, 200);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const cx = w / 2, cy = h / 2;
  const accent = FORMA.params.accent || '#0f766e';
  const baseR = Math.min(w, h) * 0.34 * sc;

  // Breathing concentric lotus petals
  for (let ring = 0; ring < 4; ring++) {
    const r = baseR * (0.68 + ring * 0.16) + wave * (5 + ring * 3);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(elapsed * 0.08 * (ring % 2 === 0 ? 1 : -1) + ring * 0.5);
    ctx.strokeStyle = accent;
    ctx.globalAlpha = 0.28 - ring * 0.05;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    const petals = 8;
    for (let i = 0; i <= 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      const mod = 1 + Math.sin(a * petals) * 0.045;
      const x = Math.cos(a) * r * mod;
      const y = Math.sin(a) * r * mod;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.stroke();
    ctx.restore();
  }

  // Soft core halo
  const halo = ctx.createRadialGradient(cx, cy, 12, cx, cy, baseR * 1.15);
  halo.addColorStop(0, accent + '24');
  halo.addColorStop(1, accent + '00');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(cx, cy, baseR * 1.15, 0, Math.PI * 2);
  ctx.fill();
});
`,
      },
      // 02 Soundscape Mixer
      {
        index: '02',
        titleZh: '声景混音',
        titleEn: 'Soundscape Mixer',
        subtitleZh: '三轨垂直声学推子与实时谐波波形',
        subtitleEn: '3 vertical acoustic faders (Rain, Cedar, Vinyl) & live waves',
        html: `
<div class="ios-screen">
  <header class="ios-header">
    <div>
      <div class="ios-eyebrow">STILL · ACOUSTICS</div>
      <div class="ios-title">Soundscape</div>
    </div>
    <div class="ios-badge mono" id="mixPreset">SANCTUARY</div>
  </header>
  <div class="ios-body">
    <div class="wave-card">
      <canvas id="waveCanvas"></canvas>
    </div>
    <div class="faders-grid">
      <div class="fader-col" data-f="0">
        <div class="fader-track tactile"><div class="fader-fill" id="ff0"></div><div class="fader-knob" id="fk0"></div></div>
        <b class="f-lbl">Rain</b>
        <span class="mono f-pct" id="fp0">72%</span>
      </div>
      <div class="fader-col" data-f="1">
        <div class="fader-track tactile"><div class="fader-fill" id="ff1"></div><div class="fader-knob" id="fk1"></div></div>
        <b class="f-lbl">Cedar</b>
        <span class="mono f-pct" id="fp1">54%</span>
      </div>
      <div class="fader-col" data-f="2">
        <div class="fader-track tactile"><div class="fader-fill" id="ff2"></div><div class="fader-knob" id="fk2"></div></div>
        <b class="f-lbl">Vinyl</b>
        <span class="mono f-pct" id="fp2">38%</span>
      </div>
    </div>
  </div>
  ${buildTabbar(1, ['Timer', 'Mixer', 'Rhythm', 'Shield'], STILL_ICONS)}
</div>`,
        css: `
${STILL_THEME_CSS}
.wave-card {
  height: 108px; border-radius: 20px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  padding: 10px 12px; flex-shrink: 0;
}
#waveCanvas { width: 100%; height: 100%; }
.faders-grid {
  flex: 1; display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;
  padding: 14px 12px; border-radius: 22px;
  background: var(--app-surface); border: 1px solid var(--app-line);
}
.fader-col { display: flex; flex-direction: column; align-items: center; gap: 6px; }
.fader-track {
  position: relative; flex: 1; width: 34px; border-radius: 999px;
  background: var(--app-surface-2); overflow: hidden; touch-action: none;
}
.fader-fill {
  position: absolute; left: 0; right: 0; bottom: 0;
  background: var(--accent); opacity: 0.85; border-radius: 999px;
}
.fader-knob {
  position: absolute; left: 50%; width: 24px; height: 6px; border-radius: 999px;
  background: #ffffff; transform: translate(-50%, 50%);
  box-shadow: 0 1px 4px rgba(0,0,0,0.25); pointer-events: none;
}
.f-lbl { font-size: 11px; font-weight: 600; }
.f-pct { font-size: 9.5px; color: var(--app-muted); }
`,
        js: `
const canvas = document.getElementById('waveCanvas');
const ctx = canvas.getContext('2d');
const springs = [
  new FORMA.Spring(0.72, { stiffness: 220, damping: 24 }),
  new FORMA.Spring(0.54, { stiffness: 220, damping: 24 }),
  new FORMA.Spring(0.38, { stiffness: 220, damping: 24 })
];
const idle = FORMA.createIdleController(stage, 3600);

document.querySelectorAll('.fader-col').forEach((col) => {
  const idx = Number(col.dataset.f);
  const track = col.querySelector('.fader-track');
  let down = false;
  const setFrom = (e) => {
    const r = track.getBoundingClientRect();
    const v = FORMA.clamp(1 - (e.clientY - r.top) / Math.max(r.height, 1), 0.05, 1);
    springs[idx].set(v);
  };
  track.addEventListener('pointerdown', (e) => { down = true; track.setPointerCapture(e.pointerId); idle.markInput(); setFrom(e); });
  track.addEventListener('pointermove', (e) => { if (down) setFrom(e); });
  track.addEventListener('pointerup', () => { down = false; });
});

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle) {
    springs[0].set(0.70 + Math.sin(elapsed * 0.7) * 0.12);
    springs[1].set(0.52 + Math.sin(elapsed * 0.6 + 1.4) * 0.14);
    springs[2].set(0.38 + Math.sin(elapsed * 0.8 + 2.6) * 0.12);
  }
  const vals = springs.map((s) => FORMA.clamp(s.step(dt), 0.05, 1));
  vals.forEach((v, i) => {
    const pct = Math.round(v * 100);
    document.getElementById('ff' + i).style.height = pct + '%';
    document.getElementById('fk' + i).style.bottom = FORMA.clamp(pct, 8, 92) + '%';
    document.getElementById('fp' + i).textContent = pct + '%';
  });

  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(rect.width, 180), h = Math.max(rect.height, 70);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const accent = FORMA.params.accent || '#0f766e';
  const bars = 28;
  const bw = (w - (bars - 1) * 3) / bars;
  for (let i = 0; i < bars; i++) {
    const t = i / bars;
    const mix =
      vals[0] * (0.5 + 0.5 * Math.sin(elapsed * 3.1 + i * 0.45)) +
      vals[1] * (0.5 + 0.5 * Math.cos(elapsed * 1.9 + i * 0.28)) +
      vals[2] * (0.5 + 0.5 * Math.sin(elapsed * 5.2 + i * 0.85));
    const env = Math.sin(t * Math.PI);
    const bh = Math.max(5, (mix / 3) * h * 0.92 * (0.35 + 0.65 * env));
    ctx.fillStyle = accent;
    ctx.globalAlpha = 0.35 + (bh / h) * 0.65;
    ctx.beginPath();
    ctx.roundRect(i * (bw + 3), (h - bh) / 2, bw, bh, 3);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
});
`,
      },
      // 03 Flow Rhythm
      {
        index: '03',
        titleZh: '专注节律',
        titleEn: 'Flow Rhythm',
        subtitleZh: '每日深度工作时间块与连续心流记录',
        subtitleEn: 'Daily focus blocks timeline with interactive streak metric',
        html: `
<div class="ios-screen">
  <header class="ios-header">
    <div>
      <div class="ios-eyebrow">STILL · CADENCE</div>
      <div class="ios-title">Flow Rhythm</div>
    </div>
    <div class="ios-badge mono">12D STREAK</div>
  </header>
  <div class="ios-body">
    <div class="rhythm-hero">
      <div class="r-head">
        <div>
          <div class="r-total tabular">4h 35m</div>
          <div class="r-sub mono" id="blockDetail">09:30–11:15 · System Architecture</div>
        </div>
        <div class="r-tag mono">91% DEEP</div>
      </div>
      <canvas id="rhythmCanvas"></canvas>
    </div>
    <div class="streak-card">
      <div class="sk-row">
        <span>Weekly Consistency</span>
        <b class="mono" style="color:var(--accent)">6 / 7 Days</b>
      </div>
      <div class="sk-days">
        <i class="on">M</i><i class="on">T</i><i class="on">W</i><i class="on">T</i><i class="on">F</i><i class="on">S</i><i>S</i>
      </div>
    </div>
  </div>
  ${buildTabbar(2, ['Timer', 'Mixer', 'Rhythm', 'Shield'], STILL_ICONS)}
</div>`,
        css: `
${STILL_THEME_CSS}
.rhythm-hero {
  flex: 1; padding: 14px; border-radius: 22px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  display: flex; flex-direction: column;
}
.r-head { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 10px; }
.r-total { font-size: 30px; font-weight: 600; letter-spacing: -0.04em; line-height: 1; }
.r-sub { font-size: 9.5px; color: var(--app-muted); margin-top: 4px; }
.r-tag {
  font-size: 9px; font-weight: 700; padding: 4px 8px; border-radius: 999px;
  background: var(--app-surface-2); color: var(--accent);
}
#rhythmCanvas { flex: 1; width: 100%; cursor: pointer; }
.streak-card {
  padding: 13px 14px; border-radius: 18px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  flex-shrink: 0;
}
.sk-row { display: flex; justify-content: space-between; font-size: 11px; font-weight: 600; margin-bottom: 10px; }
.sk-days { display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; }
.sk-days i {
  font-style: normal; height: 28px; border-radius: 9px;
  display: flex; align-items: center; justify-content: center;
  font-size: 10px; font-weight: 700;
  background: var(--app-surface-2); color: var(--app-muted);
}
.sk-days i.on { background: var(--accent); color: #ffffff; }
`,
        js: `
const canvas = document.getElementById('rhythmCanvas');
const ctx = canvas.getContext('2d');
const blockDetail = document.getElementById('blockDetail');

const BLOCKS = [
  { row: 0, s: 0.08, e: 0.56, label: '09:30–11:15 · System Architecture' },
  { row: 0, s: 0.64, e: 0.90, label: '11:30–12:15 · Visual Critique' },
  { row: 1, s: 0.14, e: 0.52, label: '14:00–15:20 · Motion Prototyping' },
  { row: 1, s: 0.60, e: 0.88, label: '15:40–16:30 · Deep Reading' },
  { row: 2, s: 0.24, e: 0.72, label: '20:15–21:10 · Evening Writing' }
];
const ROW_LBLS = ['AM', 'PM', 'EVE'];
let selected = 0;

canvas.addEventListener('pointerdown', (e) => {
  const r = canvas.getBoundingClientRect();
  const nx = (e.clientX - r.left) / Math.max(r.width, 1);
  const ny = (e.clientY - r.top) / Math.max(r.height, 1);
  const row = Math.min(2, Math.floor(ny * 3));
  const hit = BLOCKS.findIndex((b) => b.row === row && nx >= b.s - 0.05 && nx <= b.e + 0.05);
  selected = hit >= 0 ? hit : (selected + 1) % BLOCKS.length;
  blockDetail.textContent = BLOCKS[selected].label;
});

FORMA.createLoop(({ elapsed }) => {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(rect.width, 180), h = Math.max(rect.height, 120);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const accent = FORMA.params.accent || '#0f766e';
  const dark = FORMA.theme === 'dark';
  const laneH = h / 3;

  ROW_LBLS.forEach((lbl, r) => {
    const cy = r * laneH + laneH / 2;
    ctx.fillStyle = dark ? '#7e938e' : '#687874';
    ctx.font = '700 8.5px ui-monospace, SFMono-Regular, monospace';
    ctx.fillText(lbl, 0, cy + 3);
    ctx.fillStyle = dark ? 'rgba(255,255,255,0.06)' : 'rgba(18,28,26,0.06)';
    ctx.beginPath();
    ctx.roundRect(26, cy - 11, w - 26, 22, 8);
    ctx.fill();
  });

  BLOCKS.forEach((b, i) => {
    const cy = b.row * laneH + laneH / 2;
    const bx = 26 + b.s * (w - 26);
    const bw = (b.e - b.s) * (w - 26);
    const isSel = i === selected;
    ctx.save();
    ctx.fillStyle = accent;
    ctx.globalAlpha = isSel ? 0.96 : 0.42 + Math.sin(elapsed * 1.4 + i) * 0.08;
    if (isSel) {
      ctx.shadowColor = accent;
      ctx.shadowBlur = 10;
    }
    ctx.beginPath();
    ctx.roundRect(bx, cy - 11, bw, 22, 8);
    ctx.fill();
    ctx.restore();
  });
});
`,
      },
      // 04 Distraction Shield
      {
        index: '04',
        titleZh: '禅意屏蔽',
        titleEn: 'Distraction Shield',
        subtitleZh: '触感应用屏蔽开关与静音时段计划',
        subtitleEn: 'Tactile app-blocking switches & quiet-mode schedule',
        html: `
<div class="ios-screen">
  <header class="ios-header">
    <div>
      <div class="ios-eyebrow">STILL · SANCTUARY</div>
      <div class="ios-title">Zen Shield</div>
    </div>
    <div class="ios-badge"><span class="ios-dot"></span><span id="shieldCount" class="mono">3 ACTIVE</span></div>
  </header>
  <div class="ios-body">
    <div class="shield-banner">
      <div class="aura-ring" id="auraRing"></div>
      <div>
        <div class="sb-title">Quiet Schedule</div>
        <div class="sb-sub mono">09:00 – 12:30 · Mon–Fri</div>
      </div>
    </div>
    <div class="sw-list" id="swList">
      <button class="sw-row tactile on" data-s="0"><span>Social Feeds</span><i class="sw-pill"><b></b></i></button>
      <button class="sw-row tactile on" data-s="1"><span>Breaking News</span><i class="sw-pill"><b></b></i></button>
      <button class="sw-row tactile on" data-s="2"><span>Work Mail</span><i class="sw-pill"><b></b></i></button>
      <button class="sw-row tactile" data-s="3"><span>Unknown Calls</span><i class="sw-pill"><b></b></i></button>
    </div>
  </div>
  ${buildTabbar(3, ['Timer', 'Mixer', 'Rhythm', 'Shield'], STILL_ICONS)}
</div>`,
        css: `
${STILL_THEME_CSS}
.shield-banner {
  padding: 15px 14px; border-radius: 20px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  display: flex; align-items: center; gap: 13px; flex-shrink: 0;
}
.aura-ring {
  width: 36px; height: 36px; border-radius: 50%;
  border: 2.5px solid var(--accent); position: relative;
  box-shadow: 0 0 14px var(--accent); flex-shrink: 0;
}
.sb-title { font-size: 13px; font-weight: 600; }
.sb-sub { font-size: 10px; color: var(--app-muted); margin-top: 2px; }
.sw-list { flex: 1; display: flex; flex-direction: column; gap: 8px; }
.sw-row {
  flex: 1; display: flex; align-items: center; justify-content: space-between;
  padding: 0 14px; border-radius: 16px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  color: var(--app-ink); font-size: 12px; font-weight: 600;
}
.sw-pill {
  width: 40px; height: 22px; border-radius: 999px; padding: 2px;
  background: var(--app-surface-2); display: flex; align-items: center;
  transition: background-color 200ms ease;
}
.sw-pill b {
  width: 18px; height: 18px; border-radius: 50%; background: #ffffff;
  box-shadow: 0 1px 4px rgba(0,0,0,0.22);
  transition: transform 220ms cubic-bezier(0.2, 0.9, 0.3, 1.2);
}
.sw-row.on .sw-pill { background: var(--accent); }
.sw-row.on .sw-pill b { transform: translateX(18px); }
`,
        js: `
const rows = Array.from(document.querySelectorAll('.sw-row'));
const shieldCount = document.getElementById('shieldCount');
const auraRing = document.getElementById('auraRing');

function updateCount() {
  const n = rows.filter((r) => r.classList.contains('on')).length;
  shieldCount.textContent = n + ' ACTIVE';
}
rows.forEach((r) => {
  r.addEventListener('click', () => {
    r.classList.toggle('on');
    updateCount();
  });
});

FORMA.createLoop(({ elapsed }) => {
  const s = 1 + Math.sin(elapsed * 2.2) * 0.08;
  auraRing.style.transform = 'scale(' + s.toFixed(3) + ')';
});
`,
      },
    ],
  },

  // =========================================================================
  // 6. VELA — MINIMALIST DARK AI COMPANION
  // =========================================================================
  {
    slug: 'app-vela-ai',
    section: 'app',
    titleZh: 'Vela · 极简暗黑随身助手',
    titleEn: 'Vela · Minimalist Dark AI Companion',
    summaryZh: '面向下一代原生 AI 随身助手的暗黑地平线四屏设计系统，包含流式推理对话、无边框流体声波球、对话提取行动清单与硬件音色偏好。',
    summaryEn: 'A dark horizon 4-screen AI companion system featuring streaming reasoning chat, frameless fluid voice orb, elastic thread checklist, and monochrome model settings.',
    tags: ['4 屏套系', 'AI 交互', '暗黑质感'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    accentColor: '#38bdf8',
    params: [
      { key: 'accent', labelZh: '地平线光色', labelEn: 'Horizon Glow', type: 'color', defaultValue: '#38bdf8' },
      { key: 'energy', labelZh: '流体活跃度', labelEn: 'Orb Energy', type: 'range', defaultValue: 1, min: 0.5, max: 1.8, step: 0.1 },
    ],
    designNotes: {
      intentZh: '去除冗余聊天气泡边框，用底部微弱地平线光晕与无边框声波流体球营造安静而敏锐的随身智能存在感。',
      intentEn: 'Eliminates heavy chat chrome in favor of an atmospheric horizon glow and frameless kinetic voice orb.',
      useCasesZh: ['AI 语音对话助手 App', '多模态推理随身客户端', '智能硬件伴侣应用'],
      useCasesEn: ['Native AI voice companion apps', 'Reasoning chat clients', 'AI wearable companion UIs'],
      engineeringZh: ['多谐波叠加 Canvas 流体声波球与实时包络调制', '弹性删除线勾选动画与流式快捷提示芯片'],
      engineeringEn: ['Multi-harmonic fluid plasma voice orb canvas', 'Elastic strikethrough task animation & streaming prompt chips'],
    },
    screens: [
      // 01 Horizon Chat
      {
        index: '01',
        titleZh: '地平线对话',
        titleEn: 'Horizon Chat',
        subtitleZh: '暗黑流式推理胶囊与快捷提示芯片',
        subtitleEn: 'Editorial dark AI thread with streaming reasoning pill & chips',
        html: `
<div class="ios-screen">
  <div class="horizon-glow"></div>
  <header class="ios-header">
    <div>
      <div class="ios-eyebrow">VELA · PRO REASONING</div>
      <div class="ios-title">Horizon</div>
    </div>
    <div class="ios-badge"><span class="ios-dot"></span><span class="mono">LIVE</span></div>
  </header>
  <div class="ios-body">
    <div class="chat-feed" id="chatFeed">
      <div class="msg-user">Distill my Kyoto studio notes into a 3-point itinerary.</div>
      <div class="reason-pill mono" id="reasonPill"><i class="r-pulse"></i><span>Reasoned · 1.2s · 3 sources</span></div>
      <div class="msg-ai" id="aiReply">01. Morning light walk at Nanzen-ji brick aqueduct.<br/>02. Pour-over tasting & ceramic study in Higashiyama.<br/>03. Sunset timber courtyard sketch before 17:40.</div>
    </div>
    <div class="chip-row">
      <button class="q-chip tactile" data-q="Add dining spots">Add dining</button>
      <button class="q-chip tactile" data-q="Check rain forecast">Weather</button>
      <button class="q-chip tactile" data-q="Export checklist">To tasks</button>
    </div>
    <div class="composer">
      <span class="comp-placeholder">Ask Vela anything…</span>
      <span class="comp-orb"></span>
    </div>
  </div>
  ${buildTabbar(0, ['Chat', 'Voice', 'Tasks', 'Prefs'], VELA_ICONS)}
</div>`,
        css: `
${VELA_THEME_CSS}
.horizon-glow {
  position: absolute; left: -20%; right: -20%; bottom: 42px; height: 150px;
  background: radial-gradient(ellipse at 50% 100%, var(--accent), transparent 72%);
  opacity: 0.22; pointer-events: none;
}
.chat-feed {
  flex: 1; display: flex; flex-direction: column; gap: 9px;
  overflow: hidden; position: relative; z-index: 2;
}
.msg-user {
  align-self: flex-end; max-width: 86%; padding: 9px 12px;
  border-radius: 15px 15px 4px 15px;
  background: var(--app-surface-2); border: 1px solid var(--app-line);
  font-size: 11.5px; line-height: 1.4;
}
.reason-pill {
  align-self: flex-start; display: inline-flex; align-items: center; gap: 6px;
  padding: 4px 9px; border-radius: 999px; font-size: 9.5px;
  background: var(--app-surface); border: 1px solid var(--app-line); color: var(--accent);
}
.r-pulse { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); }
.msg-ai {
  font-size: 12px; line-height: 1.55; color: var(--app-ink);
  padding: 2px 2px; letter-spacing: -0.005em;
}
.chip-row { display: flex; gap: 6px; position: relative; z-index: 2; flex-shrink: 0; }
.q-chip {
  flex: 1; padding: 7px 6px; border-radius: 999px;
  border: 1px solid var(--app-line); background: var(--app-surface);
  color: var(--app-muted); font-size: 10px; font-weight: 600;
}
.q-chip:hover { color: var(--app-ink); border-color: var(--accent); }
.composer {
  position: relative; z-index: 2; height: 38px; padding: 0 8px 0 13px;
  border-radius: 999px; background: var(--app-surface); border: 1px solid var(--app-line);
  display: flex; align-items: center; justify-content: space-between; flex-shrink: 0;
}
.comp-placeholder { font-size: 11px; color: var(--app-muted); }
.comp-orb { width: 22px; height: 22px; border-radius: 50%; background: var(--accent); opacity: 0.9; }
`,
        js: `
const aiReply = document.getElementById('aiReply');
const reasonPill = document.getElementById('reasonPill');
const RESPONSES = {
  'Add dining spots': 'Added two quiet counters near Okazaki: Monk (wood-fired seasonal menu, 18:30) and Kōhī Atelier for morning espresso.',
  'Check rain forecast': 'Kyoto tomorrow: 14°C · Clear dawn mist clearing by 08:30. Soft diffused sunlight ideal for courtyard photography.',
  'Export checklist': 'Extracted 4 actionable reminders into your Vela Checklist with local walking times pinned.'
};

let streamTarget = aiReply.textContent;
let streamIdx = streamTarget.length;
let streamAcc = 0;

document.querySelectorAll('.q-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    const q = chip.dataset.q;
    streamTarget = RESPONSES[q] || streamTarget;
    streamIdx = 0;
    aiReply.textContent = '';
    reasonPill.querySelector('span').textContent = 'Streaming · 0.6s · ' + q;
  });
});

FORMA.createLoop(({ dt, elapsed }) => {
  const pulse = reasonPill.querySelector('.r-pulse');
  if (pulse) pulse.style.opacity = (0.4 + 0.6 * Math.abs(Math.sin(elapsed * 3))).toFixed(2);
  if (streamIdx < streamTarget.length) {
    streamAcc += dt * 52;
    const step = Math.floor(streamAcc);
    if (step > 0) {
      streamAcc -= step;
      streamIdx = Math.min(streamTarget.length, streamIdx + step);
      aiReply.textContent = streamTarget.slice(0, streamIdx);
    }
  }
});
`,
      },
      // 02 Lyric Voice Mode
      {
        index: '02',
        titleZh: '声波语音',
        titleEn: 'Lyric Voice Mode',
        subtitleZh: '无边框流体声波球与动态字幕流',
        subtitleEn: 'Frameless luminous voice orb with kinetic waveform captions',
        html: `
<div class="ios-screen">
  <header class="ios-header">
    <div>
      <div class="ios-eyebrow">VELA · LIVE VOICE</div>
      <div class="ios-title">Listening</div>
    </div>
    <div class="ios-badge mono" id="voiceState">24kHz</div>
  </header>
  <div class="ios-body">
    <div class="orb-stage">
      <canvas id="orbCanvas"></canvas>
    </div>
    <div class="lyric-box">
      <div class="lyric-txt" id="lyricTxt">“Summarizing your three Kyoto architectural notes…”</div>
    </div>
    <div class="voice-ctrls">
      <button id="muteBtn" class="v-btn tactile">Mute</button>
      <button id="talkBtn" class="v-btn tactile active">Active</button>
    </div>
  </div>
  ${buildTabbar(1, ['Chat', 'Voice', 'Tasks', 'Prefs'], VELA_ICONS)}
</div>`,
        css: `
${VELA_THEME_CSS}
.orb-stage {
  position: relative; flex: 1; min-height: 220px;
  display: flex; align-items: center; justify-content: center;
}
#orbCanvas { width: 100%; height: 100%; cursor: pointer; }
.lyric-box {
  padding: 12px 14px; border-radius: 16px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  min-height: 58px; display: flex; align-items: center; justify-content: center;
  text-align: center; flex-shrink: 0;
}
.lyric-txt { font-size: 12px; font-weight: 500; line-height: 1.45; color: var(--app-ink); }
.voice-ctrls { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; flex-shrink: 0; }
.v-btn {
  padding: 11px; border-radius: 999px;
  border: 1px solid var(--app-line); background: var(--app-surface);
  color: var(--app-muted); font-size: 11.5px; font-weight: 600;
}
.v-btn.active { background: var(--accent); color: #041019; border-color: transparent; }
`,
        js: `
const canvas = document.getElementById('orbCanvas');
const ctx = canvas.getContext('2d');
const lyricTxt = document.getElementById('lyricTxt');
const muteBtn = document.getElementById('muteBtn');
const talkBtn = document.getElementById('talkBtn');

const LINES = [
  '“Summarizing your three Kyoto architectural notes…”',
  '“Nanzen-ji light peaks around 07:45 with gentle mist.”',
  '“Shall I pin the ceramic gallery to your morning route?”'
];
let active = true;
let lineIdx = 0;
let lastLine = 0;
const ampS = new FORMA.Spring(1, { stiffness: 140, damping: 16 });

function setActive(v) {
  active = v;
  talkBtn.classList.toggle('active', active);
  muteBtn.classList.toggle('active', !active);
  ampS.set(active ? 1 : 0.18);
  if (!active) lyricTxt.textContent = '“Microphone muted · Tap Active to resume”';
  else lyricTxt.textContent = LINES[lineIdx];
}
talkBtn.addEventListener('click', () => setActive(true));
muteBtn.addEventListener('click', () => setActive(false));
canvas.addEventListener('click', () => {
  if (!active) { setActive(true); return; }
  ampS.impulse(2.4);
  lineIdx = (lineIdx + 1) % LINES.length;
  lyricTxt.textContent = LINES[lineIdx];
});

FORMA.createLoop(({ dt, elapsed }) => {
  if (active && elapsed - lastLine > 4.2) {
    lastLine = elapsed;
    lineIdx = (lineIdx + 1) % LINES.length;
    lyricTxt.textContent = LINES[lineIdx];
  }
  const amp = ampS.step(dt) * Number(FORMA.params.energy || 1);
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(rect.width, 200), h = Math.max(rect.height, 200);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const cx = w / 2, cy = h / 2;
  const accent = FORMA.params.accent || '#38bdf8';
  const baseR = Math.min(w, h) * 0.27;

  // Atmospheric outer halo
  const bg = ctx.createRadialGradient(cx, cy, 8, cx, cy, baseR * 1.9);
  bg.addColorStop(0, accent + '55');
  bg.addColorStop(0.5, '#6366f128');
  bg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.arc(cx, cy, baseR * 1.9, 0, Math.PI * 2);
  ctx.fill();

  // Layered kinetic voice ribbons
  const palette = [accent, '#818cf8', '#e0f2fe'];
  for (let layer = 0; layer < 3; layer++) {
    ctx.save();
    ctx.strokeStyle = palette[layer];
    ctx.lineWidth = 2.2 - layer * 0.4;
    ctx.globalAlpha = 0.85 - layer * 0.2;
    ctx.shadowColor = palette[layer];
    ctx.shadowBlur = 14;
    ctx.beginPath();
    const voiceEnv = 0.55 + 0.45 * Math.sin(elapsed * 4.2 + layer * 1.3);
    for (let i = 0; i <= 96; i++) {
      const a = (i / 96) * Math.PI * 2;
      const d =
        Math.sin(a * 3 + elapsed * (2.2 + layer * 0.6)) * 7 * amp * voiceEnv +
        Math.cos(a * 5 - elapsed * 1.7 + layer) * 4 * amp;
      const r = baseR + d + layer * 5;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.stroke();
    ctx.restore();
  }
});
`,
      },
      // 03 Thread Checklist
      {
        index: '03',
        titleZh: '行动清单',
        titleEn: 'Thread Checklist',
        subtitleZh: 'AI 提取任务与弹性删除线完成动效',
        subtitleEn: 'AI-extracted tasks with elastic strikethrough completion',
        html: `
<div class="ios-screen">
  <header class="ios-header">
    <div>
      <div class="ios-eyebrow">VELA · EXTRACTED</div>
      <div class="ios-title">Action List</div>
    </div>
    <div class="ios-badge mono" id="progBadge">2 / 4 DONE</div>
  </header>
  <div class="ios-body">
    <div class="prog-bar"><i id="progFill" style="width:50%"></i></div>
    <div class="task-list" id="taskList">
      <button class="t-row tactile done"><span class="t-chk">✓</span><span class="t-txt">Book Nanzen-ji morning entry</span></button>
      <button class="t-row tactile done"><span class="t-chk">✓</span><span class="t-txt">Reserve ceramic studio slot</span></button>
      <button class="t-row tactile"><span class="t-chk">✓</span><span class="t-txt">Download offline Kyoto transit map</span></button>
      <button class="t-row tactile"><span class="t-chk">✓</span><span class="t-txt">Share sketch deck with team</span></button>
    </div>
    <button id="addTask" class="ext-btn tactile">+ Re-Extract from Thread</button>
  </div>
  ${buildTabbar(2, ['Chat', 'Voice', 'Tasks', 'Prefs'], VELA_ICONS)}
</div>`,
        css: `
${VELA_THEME_CSS}
.prog-bar {
  height: 5px; border-radius: 999px; background: var(--app-surface-2);
  overflow: hidden; flex-shrink: 0;
}
.prog-bar i {
  display: block; height: 100%; border-radius: 999px;
  background: var(--accent); transition: width 320ms cubic-bezier(0.2, 0.9, 0.2, 1);
}
.task-list { flex: 1; display: flex; flex-direction: column; gap: 8px; }
.t-row {
  display: flex; align-items: center; gap: 10px; padding: 12px;
  border-radius: 15px; background: var(--app-surface); border: 1px solid var(--app-line);
  color: var(--app-ink); text-align: left;
}
.t-chk {
  width: 20px; height: 20px; border-radius: 50%; flex-shrink: 0;
  border: 1.5px solid var(--app-muted); color: transparent;
  display: flex; align-items: center; justify-content: center;
  font-size: 11px; font-weight: 800;
  transition: all 220ms cubic-bezier(0.2, 1.3, 0.3, 1);
}
.t-txt { position: relative; font-size: 11.5px; font-weight: 500; transition: color 200ms ease; }
.t-txt::after {
  content: ""; position: absolute; left: 0; top: 52%; height: 1.4px; width: 0%;
  background: var(--app-muted); transition: width 260ms cubic-bezier(0.2, 0.9, 0.2, 1);
}
.t-row.done .t-chk { background: var(--accent); border-color: var(--accent); color: #041019; transform: scale(1.06); }
.t-row.done .t-txt { color: var(--app-muted); }
.t-row.done .t-txt::after { width: 100%; }
.ext-btn {
  padding: 11px; border-radius: 14px; border: 1px dashed var(--app-line);
  background: var(--app-surface); color: var(--accent);
  font-size: 11px; font-weight: 600; flex-shrink: 0;
}
`,
        js: `
const list = document.getElementById('taskList');
const progBadge = document.getElementById('progBadge');
const progFill = document.getElementById('progFill');
const addTask = document.getElementById('addTask');

function syncProgress() {
  const rows = Array.from(list.querySelectorAll('.t-row'));
  const done = rows.filter((r) => r.classList.contains('done')).length;
  progBadge.textContent = done + ' / ' + rows.length + ' DONE';
  progFill.style.width = ((done / Math.max(1, rows.length)) * 100).toFixed(1) + '%';
}

list.addEventListener('click', (e) => {
  const row = e.target.closest('.t-row');
  if (!row) return;
  row.classList.toggle('done');
  syncProgress();
});

addTask.addEventListener('click', () => {
  const rows = Array.from(list.querySelectorAll('.t-row'));
  rows.forEach((r, i) => r.classList.toggle('done', i === 0));
  syncProgress();
  addTask.textContent = 'Synced with Horizon Thread ✓';
  setTimeout(() => { addTask.textContent = '+ Re-Extract from Thread'; }, 1500);
});

FORMA.createLoop(({ elapsed }) => {
  progFill.style.boxShadow = '0 0 ' + (6 + Math.sin(elapsed * 2.4) * 4).toFixed(1) + 'px var(--accent)';
});
`,
      },
      // 04 Monochrome Settings
      {
        index: '04',
        titleZh: '硬件偏好',
        titleEn: 'Monochrome Settings',
        subtitleZh: 'Fast/Pro 模型切换、音色滑块与隐私开关',
        subtitleEn: 'Model selector (Fast/Pro), voice timbre slider & privacy switches',
        html: `
<div class="ios-screen">
  <header class="ios-header">
    <div>
      <div class="ios-eyebrow">VELA · PREFERENCES</div>
      <div class="ios-title">Engine & Voice</div>
    </div>
    <div class="ios-badge mono" id="modTag">PRO</div>
  </header>
  <div class="ios-body">
    <div class="seg-card">
      <div class="seg-lbl">INTELLIGENCE ENGINE</div>
      <div class="seg-ctrl">
        <button class="seg-b tactile" data-m="FAST">Vela Fast</button>
        <button class="seg-b tactile active" data-m="PRO">Vela Pro</button>
      </div>
    </div>
    <div class="timbre-card">
      <div class="t-head"><span>Voice Timbre</span><b class="mono" id="timbreVal">Warm · 0.62</b></div>
      <div id="timTrack" class="tim-track tactile"><div id="timFill" class="tim-fill"></div><div id="timThumb" class="tim-thumb"></div></div>
      <div class="tim-axis mono"><span>Velvet</span><span>Neutral</span><span>Crisp</span></div>
    </div>
    <div class="priv-card">
      <button class="p-row tactile on"><span>Local-First Memory</span><i class="p-sw"><b></b></i></button>
      <button class="p-row tactile on"><span>Zero Data Retention</span><i class="p-sw"><b></b></i></button>
      <button class="p-row tactile"><span>Haptic Voice Pulse</span><i class="p-sw"><b></b></i></button>
    </div>
  </div>
  ${buildTabbar(3, ['Chat', 'Voice', 'Tasks', 'Prefs'], VELA_ICONS)}
</div>`,
        css: `
${VELA_THEME_CSS}
.seg-card, .timbre-card, .priv-card {
  padding: 12px 13px; border-radius: 18px;
  background: var(--app-surface); border: 1px solid var(--app-line);
}
.seg-lbl { font-size: 8.5px; font-weight: 700; letter-spacing: 0.12em; color: var(--app-muted); margin-bottom: 8px; }
.seg-ctrl { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; padding: 3px; border-radius: 12px; background: var(--app-surface-2); }
.seg-b { padding: 8px; border-radius: 9px; border: none; background: transparent; color: var(--app-muted); font-size: 11px; font-weight: 600; }
.seg-b.active { background: var(--accent); color: #041019; }
.t-head { display: flex; justify-content: space-between; font-size: 11px; font-weight: 600; margin-bottom: 9px; }
.t-head b { color: var(--accent); }
.tim-track { position: relative; height: 18px; border-radius: 999px; background: var(--app-surface-2); touch-action: none; }
.tim-fill { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 999px; background: var(--accent); opacity: 0.85; }
.tim-thumb { position: absolute; top: 50%; width: 16px; height: 16px; border-radius: 50%; background: #ffffff; transform: translate(-50%, -50%); }
.tim-axis { display: flex; justify-content: space-between; font-size: 8.5px; color: var(--app-muted); margin-top: 6px; }
.priv-card { flex: 1; display: flex; flex-direction: column; justify-content: space-around; gap: 6px; }
.p-row {
  display: flex; align-items: center; justify-content: space-between;
  border: none; background: transparent; color: var(--app-ink);
  font-size: 11.5px; font-weight: 500; padding: 4px 0;
}
.p-sw { width: 36px; height: 20px; border-radius: 999px; padding: 2px; background: var(--app-surface-2); display: flex; align-items: center; }
.p-sw b { width: 16px; height: 16px; border-radius: 50%; background: #ffffff; transition: transform 200ms ease; }
.p-row.on .p-sw { background: var(--accent); }
.p-row.on .p-sw b { transform: translateX(16px); }
`,
        js: `
const modTag = document.getElementById('modTag');
const timTrack = document.getElementById('timTrack');
const timFill = document.getElementById('timFill');
const timThumb = document.getElementById('timThumb');
const timbreVal = document.getElementById('timbreVal');

document.querySelectorAll('.seg-b').forEach((b) => {
  b.addEventListener('click', () => {
    document.querySelectorAll('.seg-b').forEach((el) => el.classList.toggle('active', el === b));
    modTag.textContent = b.dataset.m;
  });
});
document.querySelectorAll('.p-row').forEach((r) => r.addEventListener('click', () => r.classList.toggle('on')));

const timS = new FORMA.Spring(0.62, { stiffness: 240, damping: 24 });
const idle = FORMA.createIdleController(stage, 3600);
let down = false;
function setTim(e) {
  const r = timTrack.getBoundingClientRect();
  timS.set(FORMA.clamp((e.clientX - r.left) / Math.max(r.width, 1), 0.06, 0.96));
}
timTrack.addEventListener('pointerdown', (e) => { down = true; timTrack.setPointerCapture(e.pointerId); idle.markInput(); setTim(e); });
timTrack.addEventListener('pointermove', (e) => { if (down) setTim(e); });
timTrack.addEventListener('pointerup', () => { down = false; });

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle) timS.set(0.56 + Math.sin(elapsed * 0.7) * 0.22);
  const v = FORMA.clamp(timS.step(dt), 0.05, 0.98);
  timFill.style.width = (v * 100).toFixed(1) + '%';
  timThumb.style.left = FORMA.clamp(v * 100, 7, 93).toFixed(1) + '%';
  const lbl = v < 0.36 ? 'Velvet' : v < 0.68 ? 'Warm' : 'Crisp';
  timbreVal.textContent = lbl + ' · ' + v.toFixed(2);
});
`,
      },
    ],
  },

  // =========================================================================
  // 7. AURUM — MINIMALIST PHYSICAL GOLD COIN BANK
  // =========================================================================
  {
    slug: 'app-nord-bank',
    section: 'app',
    titleZh: 'Aurum · 极简实体金币银行',
    titleEn: 'Aurum · Minimalist Physical Gold Coin Bank',
    summaryZh: '融合实体贵金属雕塑感与极简画廊排版的四屏私人银行套件，包含 3D 旋转金币滑动支付、可翻转拉丝金卡、可擦洗金库资产走势与实时账本。',
    summaryEn: 'A gallery-minimalist 4-screen private banking suite featuring a rotating 3D titanium-gold coin with slide-to-pay, flippable metallic card, scrubbable vault sparkline, and live ledger.',
    tags: ['4 屏套系', '金融科技', '极简画廊'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    accentColor: '#b45309',
    params: [
      { key: 'accent', labelZh: '精锻赤金色', labelEn: 'Burnished Gold', type: 'color', defaultValue: '#b45309' },
      { key: 'luster', labelZh: '金属光泽度', labelEn: 'Metallic Luster', type: 'range', defaultValue: 1, min: 0.5, max: 1.6, step: 0.1 },
    ],
    designNotes: {
      intentZh: '用实体锻造金币的旋转惯性与拉丝金属卡面传递私人银行的信任厚重感，同时保持金融数字的极致清晰。',
      intentEn: 'Translates physical bullion trust into digital finance through inertial coin rotation, brushed metal cards, and crisp tabular balances.',
      useCasesZh: ['高端数字银行与理财 App', '贵金属与跨境资产钱包', '私人财富管理移动端'],
      useCasesEn: ['Premium digital banking apps', 'Private wealth & bullion wallets', 'Fintech payment flows'],
      engineeringZh: ['Canvas 伪 3D 椭圆硬币厚边铣齿与定向镜面高光', '真实指针拖拽滑动确认条与可擦洗历史资产折线'],
      engineeringEn: ['Canvas 3D coin perspective with milled edge & directional sheen', 'Draggable slide-to-transfer track & scrubbable balance sparkline'],
    },
    screens: [
      // 01 Swipe-to-Pay
      {
        index: '01',
        titleZh: '滑动支付',
        titleEn: 'Swipe-to-Pay',
        subtitleZh: '3D 旋转钛金硬币与实体滑动转账确认条',
        subtitleEn: 'Rotating 3D titanium-gold coin & tactile slide-to-transfer bar',
        html: `
<div class="ios-screen">
  <header class="ios-header">
    <div>
      <div class="ios-eyebrow">AURUM · INSTANT WIRE</div>
      <div class="ios-title">Transfer</div>
    </div>
    <div class="ios-badge mono">0% FEE</div>
  </header>
  <div class="ios-body">
    <div class="coin-stage">
      <canvas id="coinCanvas"></canvas>
      <div class="pay-meta">
        <div class="pay-amt tabular">$1,250.00</div>
        <div class="pay-to mono">TO STUDIO NORD · SEPA</div>
      </div>
    </div>
    <div id="slideTrack" class="slide-track">
      <div id="slideFill" class="slide-fill"></div>
      <span id="slideLbl" class="slide-lbl">Slide to Transfer →</span>
      <div id="slideKnob" class="slide-knob tactile">→</div>
    </div>
  </div>
  ${buildTabbar(0, ['Pay', 'Card', 'Vault', 'Ledger'], AURUM_ICONS)}
</div>`,
        css: `
${AURUM_THEME_CSS}
.coin-stage {
  position: relative; flex: 1; min-height: 255px;
  border-radius: 24px; background: var(--app-surface);
  border: 1px solid var(--app-line); overflow: hidden;
  display: flex; flex-direction: column; justify-content: flex-end;
}
#coinCanvas { position: absolute; inset: 0; width: 100%; height: 100%; cursor: grab; touch-action: none; }
.pay-meta { position: relative; z-index: 2; padding: 14px; text-align: center; pointer-events: none; }
.pay-amt { font-size: 30px; font-weight: 600; letter-spacing: -0.04em; line-height: 1; }
.pay-to { font-size: 9px; color: var(--app-muted); letter-spacing: 0.12em; margin-top: 4px; }
.slide-track {
  position: relative; height: 48px; border-radius: 999px;
  background: var(--app-surface); border: 1.5px solid var(--app-line);
  display: flex; align-items: center; justify-content: center;
  overflow: hidden; flex-shrink: 0; touch-action: none;
}
.slide-fill { position: absolute; left: 0; top: 0; bottom: 0; background: var(--accent); opacity: 0.18; width: 0; }
.slide-lbl { font-size: 11.5px; font-weight: 600; color: var(--app-muted); letter-spacing: 0.02em; pointer-events: none; }
.slide-knob {
  position: absolute; left: 4px; top: 4px; width: 38px; height: 38px;
  border-radius: 50%; background: var(--accent); color: #ffffff;
  display: flex; align-items: center; justify-content: center;
  font-size: 15px; font-weight: 700; box-shadow: 0 3px 10px rgba(0,0,0,0.2);
}
.slide-track.settled { border-color: var(--accent); background: var(--accent); }
.slide-track.settled .slide-lbl { color: #ffffff; }
`,
        js: `
const canvas = document.getElementById('coinCanvas');
const ctx = canvas.getContext('2d');
const track = document.getElementById('slideTrack');
const fill = document.getElementById('slideFill');
const knob = document.getElementById('slideKnob');
const lbl = document.getElementById('slideLbl');

let angle = 0.4;
let vel = 1.1;
let spinning = false;
let lastX = 0;

canvas.addEventListener('pointerdown', (e) => { spinning = true; lastX = e.clientX; canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener('pointermove', (e) => {
  if (!spinning) return;
  const dx = e.clientX - lastX; lastX = e.clientX;
  angle += dx * 0.028; vel = dx * 0.16;
});
canvas.addEventListener('pointerup', () => { spinning = false; });

const knobS = new FORMA.Spring(0, { stiffness: 260, damping: 24 });
let sliding = false;
let settled = false;

function resetSlide() {
  settled = false;
  track.classList.remove('settled');
  lbl.textContent = 'Slide to Transfer →';
  knob.textContent = '→';
  knobS.set(0);
}

knob.addEventListener('pointerdown', (e) => {
  if (settled) { resetSlide(); return; }
  sliding = true; knob.setPointerCapture(e.pointerId);
});
knob.addEventListener('pointermove', (e) => {
  if (!sliding) return;
  const r = track.getBoundingClientRect();
  const maxTravel = Math.max(1, r.width - 48);
  const ratio = FORMA.clamp((e.clientX - r.left - 24) / maxTravel, 0, 1);
  knobS.snap(ratio);
  if (ratio > 0.88) {
    sliding = false;
    settled = true;
    knobS.set(1);
    vel = 9;
    track.classList.add('settled');
    lbl.textContent = 'Transferred · Settled ✓';
    knob.textContent = '✓';
    setTimeout(resetSlide, 2200);
  }
});
knob.addEventListener('pointerup', () => {
  if (sliding) { sliding = false; if (!settled) knobS.set(0); }
});

FORMA.createLoop(({ dt }) => {
  if (!spinning) {
    vel = FORMA.lerp(vel, 0.95, 1 - Math.exp(-dt * 2.2));
    angle += vel * dt;
  }
  const kr = FORMA.clamp(knobS.step(dt), 0, 1);
  const maxT = Math.max(1, track.getBoundingClientRect().width - 48);
  knob.style.transform = 'translateX(' + (kr * maxT).toFixed(1) + 'px)';
  fill.style.width = (kr * 100).toFixed(1) + '%';

  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(rect.width, 200), h = Math.max(rect.height, 220);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const cx = w / 2, cy = h * 0.41;
  const R = Math.min(w, h) * 0.30;
  const cosA = Math.cos(angle);
  const rx = Math.max(5, Math.abs(cosA) * R);
  const edgeW = Math.sin(angle) * 11;
  const luster = Number(FORMA.params.luster || 1);

  // Soft studio shadow
  ctx.fillStyle = FORMA.theme === 'dark' ? 'rgba(0,0,0,0.45)' : 'rgba(23,21,18,0.12)';
  ctx.beginPath();
  ctx.ellipse(cx, cy + R + 18, rx * 0.85 + 10, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Coin rim thickness
  const rimGrad = ctx.createLinearGradient(cx, cy - R, cx, cy + R);
  rimGrad.addColorStop(0, '#78350f');
  rimGrad.addColorStop(0.5, '#f59e0b');
  rimGrad.addColorStop(1, '#451a03');
  ctx.fillStyle = rimGrad;
  ctx.beginPath();
  ctx.ellipse(cx - edgeW, cy, rx, R, 0, 0, Math.PI * 2);
  ctx.fill();

  // Coin front face
  const face = ctx.createLinearGradient(cx - rx, cy - R, cx + rx, cy + R);
  face.addColorStop(0, '#fef3c7');
  face.addColorStop(0.32, '#d97706');
  face.addColorStop(0.58, '#fde68a');
  face.addColorStop(0.85, '#92400e');
  face.addColorStop(1, '#451a03');
  ctx.fillStyle = face;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, R, 0, 0, Math.PI * 2);
  ctx.fill();

  // Inner engraved ring & Au emblem
  if (rx > 14) {
    ctx.strokeStyle = 'rgba(255,251,235,' + (0.55 * luster).toFixed(2) + ')';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx * 0.78, R * 0.78, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(Math.abs(cosA), 1);
    ctx.fillStyle = '#451a03';
    ctx.font = '700 22px -apple-system, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Au', 0, 1);
    ctx.restore();
  }
});
`,
      },
      // 02 3D Metallic Card
      {
        index: '02',
        titleZh: '金属卡片',
        titleEn: '3D Metallic Card',
        subtitleZh: '可翻转拉丝金卡、冻结开关与卡号显隐',
        subtitleEn: 'Flippable brushed-gold card with freeze & number reveal',
        html: `
<div class="ios-screen">
  <header class="ios-header">
    <div>
      <div class="ios-eyebrow">AURUM · BULLION METAL</div>
      <div class="ios-title">Gold Card</div>
    </div>
    <div class="ios-badge mono" id="cardStat">ACTIVE</div>
  </header>
  <div class="ios-body">
    <div class="card-stage" id="cardStage">
      <div class="card-3d" id="card3d">
        <div class="c-face c-front">
          <div class="c-top"><span class="c-brand">AURUM</span><span class="c-chip"></span></div>
          <div class="c-num mono" id="cardNum">•••• •••• •••• 8842</div>
          <div class="c-bot mono"><span>H. LINDBERG</span><span>09/29</span></div>
        </div>
        <div class="c-face c-back">
          <div class="c-mag"></div>
          <div class="c-cvv mono"><span>24K TITANIUM COMPOSITE</span><b>CVV 419</b></div>
        </div>
      </div>
      <div class="flip-hint mono">TAP CARD TO FLIP</div>
    </div>
    <div class="card-ctrls">
      <button id="revealBtn" class="cc-btn tactile">Reveal Number</button>
      <button id="freezeBtn" class="cc-btn tactile">Freeze Card</button>
    </div>
  </div>
  ${buildTabbar(1, ['Pay', 'Card', 'Vault', 'Ledger'], AURUM_ICONS)}
</div>`,
        css: `
${AURUM_THEME_CSS}
.card-stage {
  position: relative; flex: 1; min-height: 225px;
  border-radius: 22px; background: var(--app-surface);
  border: 1px solid var(--app-line);
  display: flex; align-items: center; justify-content: center;
  perspective: 800px;
}
.card-3d {
  position: relative; width: 214px; height: 132px;
  transform-style: preserve-3d;
  transition: transform 520ms cubic-bezier(0.2, 0.9, 0.25, 1), filter 260ms ease;
  cursor: pointer;
}
.card-3d.flipped { transform: rotateY(180deg); }
.card-3d.frozen { filter: saturate(0.15) brightness(1.08); }
.c-face {
  position: absolute; inset: 0; border-radius: 16px; padding: 14px 15px;
  backface-visibility: hidden; -webkit-backface-visibility: hidden;
  background: linear-gradient(135deg, #f3d082 0%, #b47b27 48%, #f8dfa3 100%);
  color: #271a07; border: 1px solid rgba(255,255,255,0.45);
  box-shadow: 0 16px 30px rgba(120, 72, 12, 0.24);
  display: flex; flex-direction: column; justify-content: space-between;
}
.c-back { transform: rotateY(180deg); padding: 16px 0; }
.c-top { display: flex; justify-content: space-between; align-items: center; }
.c-brand { font-size: 11px; font-weight: 800; letter-spacing: 0.22em; }
.c-chip { width: 24px; height: 18px; border-radius: 4px; background: rgba(39,26,7,0.22); border: 1px solid rgba(39,26,7,0.3); }
.c-num { font-size: 12px; font-weight: 700; letter-spacing: 0.08em; }
.c-bot { display: flex; justify-content: space-between; font-size: 9px; font-weight: 600; opacity: 0.8; }
.c-mag { height: 26px; background: #1e1914; width: 100%; }
.c-cvv { padding: 0 15px; display: flex; justify-content: space-between; font-size: 9.5px; }
.flip-hint { position: absolute; bottom: 10px; font-size: 8.5px; color: var(--app-muted); letter-spacing: 0.12em; }
.card-ctrls { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; flex-shrink: 0; }
.cc-btn {
  padding: 12px 8px; border-radius: 14px;
  border: 1.5px solid var(--app-line); background: var(--app-surface);
  color: var(--app-ink); font-size: 11px; font-weight: 600;
}
.cc-btn.on { border-color: var(--accent); color: var(--accent); }
`,
        js: `
const card3d = document.getElementById('card3d');
const cardNum = document.getElementById('cardNum');
const cardStat = document.getElementById('cardStat');
const revealBtn = document.getElementById('revealBtn');
const freezeBtn = document.getElementById('freezeBtn');

let flipped = false, revealed = false, frozen = false;

card3d.addEventListener('click', () => {
  flipped = !flipped;
  card3d.classList.toggle('flipped', flipped);
});
revealBtn.addEventListener('click', () => {
  revealed = !revealed;
  revealBtn.classList.toggle('on', revealed);
  revealBtn.textContent = revealed ? 'Hide Number' : 'Reveal Number';
  cardNum.textContent = revealed ? '4921 8840 1209 8842' : '•••• •••• •••• 8842';
});
freezeBtn.addEventListener('click', () => {
  frozen = !frozen;
  freezeBtn.classList.toggle('on', frozen);
  card3d.classList.toggle('frozen', frozen);
  freezeBtn.textContent = frozen ? 'Unfreeze Card' : 'Freeze Card';
  cardStat.textContent = frozen ? 'FROZEN' : 'ACTIVE';
});

FORMA.createLoop(({ elapsed }) => {
  if (!flipped) {
    const ry = Math.sin(elapsed * 0.9) * 8;
    const rx = Math.cos(elapsed * 0.7) * 4;
    card3d.style.transform = 'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
  } else {
    card3d.style.transform = 'rotateY(180deg)';
  }
});
`,
      },
      // 03 Vault Balance
      {
        index: '03',
        titleZh: '金库资产',
        titleEn: 'Vault Balance',
        subtitleZh: '净值总览与可擦洗历史资产走势图',
        subtitleEn: 'Tabular $148,920.40 asset total with interactive sparkline scrub',
        html: `
<div class="ios-screen">
  <header class="ios-header">
    <div>
      <div class="ios-eyebrow">AURUM · PRIVATE VAULT</div>
      <div class="ios-title">Portfolio</div>
    </div>
    <div class="ios-badge mono" style="color:var(--accent)">+2.34%</div>
  </header>
  <div class="ios-body">
    <div class="vault-hero">
      <div class="v-amt tabular" id="vAmt">$148,920.40</div>
      <div class="v-delta mono" id="vDelta">+$3,412.80 · Today</div>
      <canvas id="sparkCanvas"></canvas>
      <div class="tf-row">
        <button class="tf-b tactile" data-tf="0">1W</button>
        <button class="tf-b tactile active" data-tf="1">1M</button>
        <button class="tf-b tactile" data-tf="2">1Y</button>
        <button class="tf-b tactile" data-tf="3">ALL</button>
      </div>
    </div>
    <div class="alloc-row">
      <div class="al-box"><span>Physical Gold</span><b class="mono">62%</b></div>
      <div class="al-box"><span>Cash Reserve</span><b class="mono">38%</b></div>
    </div>
  </div>
  ${buildTabbar(2, ['Pay', 'Card', 'Vault', 'Ledger'], AURUM_ICONS)}
</div>`,
        css: `
${AURUM_THEME_CSS}
.vault-hero {
  flex: 1; padding: 14px; border-radius: 22px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  display: flex; flex-direction: column;
}
.v-amt { font-size: 27px; font-weight: 700; letter-spacing: -0.04em; line-height: 1.05; }
.v-delta { font-size: 10px; color: var(--accent); margin-top: 4px; font-weight: 600; }
#sparkCanvas { flex: 1; width: 100%; min-height: 120px; margin: 10px 0; cursor: ew-resize; touch-action: none; }
.tf-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
.tf-b {
  padding: 6px; border-radius: 9px; border: 1px solid var(--app-line);
  background: var(--app-surface-2); color: var(--app-muted); font-size: 10px; font-weight: 700;
}
.tf-b.active { background: var(--accent); color: #ffffff; border-color: transparent; }
.alloc-row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; flex-shrink: 0; }
.al-box {
  padding: 11px 12px; border-radius: 15px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  display: flex; justify-content: space-between; align-items: center; font-size: 11px;
}
.al-box span { color: var(--app-muted); }
`,
        js: `
const canvas = document.getElementById('sparkCanvas');
const ctx = canvas.getContext('2d');
const vAmt = document.getElementById('vAmt');
const vDelta = document.getElementById('vDelta');
const tfs = Array.from(document.querySelectorAll('.tf-b'));

const SERIES = [
  [146200, 146850, 146400, 147300, 147900, 148420, 148920.4],
  [141800, 142500, 144100, 143600, 145500, 146900, 147800, 148920.4],
  [124500, 128900, 131400, 136200, 139800, 144100, 146200, 148920.4],
  [92000, 104200, 118500, 126400, 134900, 141200, 148920.4]
];
let tfIdx = 1;
let scrub = 1;
const idle = FORMA.createIdleController(stage, 3600);

tfs.forEach((b) => {
  b.addEventListener('click', () => {
    idle.markInput();
    tfIdx = Number(b.dataset.tf);
    tfs.forEach((el) => el.classList.toggle('active', el === b));
    scrub = 1;
  });
});

function setScrub(e) {
  const r = canvas.getBoundingClientRect();
  scrub = FORMA.clamp((e.clientX - r.left) / Math.max(r.width, 1), 0, 1);
}
canvas.addEventListener('pointerdown', (e) => { idle.markInput(); setScrub(e); });
canvas.addEventListener('pointermove', (e) => { if (e.buttons > 0) setScrub(e); });

FORMA.createLoop(({ elapsed }) => {
  if (idle.idle) scrub = 0.55 + Math.sin(elapsed * 0.55) * 0.42;
  const pts = SERIES[tfIdx];
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(rect.width, 180), h = Math.max(rect.height, 110);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const minV = Math.min(...pts) * 0.992;
  const maxV = Math.max(...pts) * 1.005;
  const accent = FORMA.params.accent || '#b45309';

  const coords = pts.map((v, i) => ({
    x: (i / (pts.length - 1)) * (w - 8) + 4,
    y: h - 10 - ((v - minV) / Math.max(1, maxV - minV)) * (h - 22)
  }));

  // Gradient area
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, accent + '38');
  grad.addColorStop(1, accent + '00');
  ctx.fillStyle = grad;
  ctx.beginPath();
  coords.forEach((c, i) => i === 0 ? ctx.moveTo(c.x, c.y) : ctx.lineTo(c.x, c.y));
  ctx.lineTo(coords[coords.length - 1].x, h);
  ctx.lineTo(coords[0].x, h);
  ctx.closePath();
  ctx.fill();

  // Line
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2.2;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  coords.forEach((c, i) => i === 0 ? ctx.moveTo(c.x, c.y) : ctx.lineTo(c.x, c.y));
  ctx.stroke();

  // Scrubbed point interpolation
  const fIdx = scrub * (pts.length - 1);
  const i0 = Math.floor(fIdx), i1 = Math.min(pts.length - 1, i0 + 1);
  const frac = fIdx - i0;
  const val = FORMA.lerp(pts[i0], pts[i1], frac);
  const sx = FORMA.lerp(coords[i0].x, coords[i1].x, frac);
  const sy = FORMA.lerp(coords[i0].y, coords[i1].y, frac);

  ctx.strokeStyle = accent + '66';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(sx, 6); ctx.lineTo(sx, h - 4);
  ctx.stroke();

  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(sx, sy, 4.5, 0, Math.PI * 2);
  ctx.fill();

  vAmt.textContent = '$' + val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const diff = val - pts[0];
  vDelta.textContent = (diff >= 0 ? '+$' : '-$') + Math.abs(diff).toFixed(2) + ' · Period Change';
});
`,
      },
      // 04 Live Ledger
      {
        index: '04',
        titleZh: '实时账本',
        titleEn: 'Live Ledger',
        subtitleZh: '分类交易流、即时筛选胶囊与入账徽章',
        subtitleEn: 'Categorized transaction rows with filter pills & settled badges',
        html: `
<div class="ios-screen">
  <header class="ios-header">
    <div>
      <div class="ios-eyebrow">AURUM · REAL-TIME</div>
      <div class="ios-title">Live Ledger</div>
    </div>
    <div class="ios-badge mono" id="sumBadge">−$1,794</div>
  </header>
  <div class="ios-body">
    <div class="flt-row">
      <button class="flt-p tactile active" data-cat="all">All</button>
      <button class="flt-p tactile" data-cat="card">Card</button>
      <button class="flt-p tactile" data-cat="wire">Transfer</button>
    </div>
    <div class="tx-list" id="txList">
      <div class="tx-row" data-cat="wire" data-amt="-1250">
        <div class="tx-ico">SN</div>
        <div class="tx-info"><b>Studio Nord</b><small class="mono">SEPA · Settled ✓</small></div>
        <span class="tx-amt mono">−$1,250.00</span>
      </div>
      <div class="tx-row" data-cat="card" data-amt="-420">
        <div class="tx-ico">AP</div>
        <div class="tx-info"><b>Apple Flagship</b><small class="mono">Gold Card · Settled ✓</small></div>
        <span class="tx-amt mono">−$420.00</span>
      </div>
      <div class="tx-row" data-cat="card" data-amt="-24">
        <div class="tx-ico">KH</div>
        <div class="tx-info"><b>Kōhī Roasters</b><small class="mono">Gold Card · Settled ✓</small></div>
        <span class="tx-amt mono">−$24.00</span>
      </div>
      <div class="tx-row" data-cat="wire" data-amt="-100">
        <div class="tx-ico">AU</div>
        <div class="tx-info"><b>Bullion Vault Fee</b><small class="mono">Auto · Settled ✓</small></div>
        <span class="tx-amt mono">−$100.00</span>
      </div>
    </div>
  </div>
  ${buildTabbar(3, ['Pay', 'Card', 'Vault', 'Ledger'], AURUM_ICONS)}
</div>`,
        css: `
${AURUM_THEME_CSS}
.flt-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 7px; flex-shrink: 0; }
.flt-p {
  padding: 8px; border-radius: 999px; border: 1px solid var(--app-line);
  background: var(--app-surface); color: var(--app-muted); font-size: 10.5px; font-weight: 600;
}
.flt-p.active { background: var(--accent); color: #ffffff; border-color: transparent; }
.tx-list { flex: 1; display: flex; flex-direction: column; gap: 8px; }
.tx-row {
  display: flex; align-items: center; gap: 10px; padding: 11px 12px;
  border-radius: 16px; background: var(--app-surface); border: 1px solid var(--app-line);
}
.tx-row.hidden { display: none; }
.tx-ico {
  width: 32px; height: 32px; border-radius: 10px; flex-shrink: 0;
  background: var(--app-surface-2); color: var(--accent);
  display: flex; align-items: center; justify-content: center;
  font-size: 10.5px; font-weight: 800;
}
.tx-info { flex: 1; min-width: 0; }
.tx-info b { display: block; font-size: 12px; font-weight: 600; }
.tx-info small { font-size: 9px; color: var(--app-muted); }
.tx-amt { font-size: 11.5px; font-weight: 700; }
`,
        js: `
const pills = Array.from(document.querySelectorAll('.flt-p'));
const rows = Array.from(document.querySelectorAll('.tx-row'));
const sumBadge = document.getElementById('sumBadge');

pills.forEach((p) => {
  p.addEventListener('click', () => {
    const cat = p.dataset.cat;
    pills.forEach((el) => el.classList.toggle('active', el === p));
    let total = 0;
    rows.forEach((r) => {
      const show = cat === 'all' || r.dataset.cat === cat;
      r.classList.toggle('hidden', !show);
      if (show) total += Number(r.dataset.amt);
    });
    sumBadge.textContent = '−$' + Math.abs(total).toLocaleString('en-US');
  });
});

FORMA.createLoop(({ elapsed }) => {
  const first = rows[0];
  if (first) first.style.borderColor = Math.sin(elapsed * 2) > 0.6 ? 'var(--accent)' : 'var(--app-line)';
});
`,
      },
    ],
  },

  // =========================================================================
  // 8. KLANG — TACTILE VINYL TURNTABLE
  // =========================================================================
  {
    slug: 'app-klang-vinyl',
    section: 'app',
    titleZh: 'Klang · 触感黑胶唱机',
    titleEn: 'Klang · Tactile Vinyl Turntable',
    summaryZh: '致敬 Dieter Rams 与模拟 Hi-Fi 音频器物的暗黑四屏黑胶播放器，包含微纹唱盘与可动唱臂、透视唱片箱架、胆机前级五段 EQ 与聆听档案。',
    summaryEn: 'A tactile dark Hi-Fi 4-screen vinyl turntable suite featuring a spinning micro-groove platter with articulated tonearm, stacked album crate, rotary analog preamp EQ, and listening history.',
    tags: ['4 屏套系', '音频器物', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    accentColor: '#f59e0b',
    params: [
      { key: 'accent', labelZh: '胆机暖琥珀', labelEn: 'Tube Amber', type: 'color', defaultValue: '#f59e0b' },
      { key: 'warmth', labelZh: '模拟暖光', labelEn: 'Analog Glow', type: 'range', defaultValue: 1, min: 0.4, max: 1.6, step: 0.1 },
    ],
    designNotes: {
      intentZh: '以哑光枪灰铝板与真空管暖琥珀光晕重现模拟唱机的机械仪式感，每次点按、旋转和推拉均有物理惯性反馈。',
      intentEn: 'Recreates analog Hi-Fi ritual with matte anodized gunmetal, warm tube amber glow, and inertial mechanical controls.',
      useCasesZh: ['发烧级无损音乐与黑胶 App', '播客与数字音频播放器', '桌面 Hi-Fi 解码耳放伴侣客户端'],
      useCasesEn: ['Audiophile & lossless music players', 'Vinyl collection & playback apps', 'Hi-Fi DAC hardware companion UIs'],
      engineeringZh: ['Canvas 黑胶微纹各向异性反光与 S 型唱臂关节插值', '五段 EQ 实时贝塞尔频响曲线与旋转增益电位器'],
      engineeringEn: ['Canvas micro-groove anisotropic vinyl sheen & articulated tonearm', '5-band EQ Bezier frequency curve & rotary preamp gain knob'],
    },
    screens: [
      // 01 Vinyl Turntable
      {
        index: '01',
        titleZh: '黑胶唱盘',
        titleEn: 'Vinyl Turntable',
        subtitleZh: '旋转微纹黑胶、可动唱臂与 33/45 RPM 切换',
        subtitleEn: 'Spinning micro-groove vinyl with movable tonearm & 33/45 RPM',
        html: `
<div class="ios-screen">
  <header class="ios-header">
    <div>
      <div class="ios-eyebrow">KLANG · DIRECT DRIVE</div>
      <div class="ios-title">Nocturne IV</div>
    </div>
    <button id="rpmBtn" class="ios-badge mono tactile">33⅓ RPM</button>
  </header>
  <div class="ios-body">
    <div class="platter-card">
      <canvas id="vinylCanvas"></canvas>
    </div>
    <div class="track-bar">
      <div>
        <div class="tr-name">Side A · Track 02 — Amber Mist</div>
        <div class="tr-art mono">Klang Quartet · 180g Pressing</div>
      </div>
      <button id="playBtn" class="play-btn tactile">❚❚</button>
    </div>
  </div>
  ${buildTabbar(0, ['Deck', 'Crate', 'Preamp', 'Archive'], KLANG_ICONS)}
</div>`,
        css: `
${KLANG_THEME_CSS}
.platter-card {
  position: relative; flex: 1; min-height: 255px;
  border-radius: 24px; background: var(--app-surface);
  border: 1px solid var(--app-line); overflow: hidden;
}
#vinylCanvas { position: absolute; inset: 0; width: 100%; height: 100%; cursor: grab; touch-action: none; }
.track-bar {
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  padding: 12px 14px; border-radius: 18px;
  background: var(--app-surface); border: 1px solid var(--app-line); flex-shrink: 0;
}
.tr-name { font-size: 12px; font-weight: 600; }
.tr-art { font-size: 9.5px; color: var(--app-muted); margin-top: 2px; }
.play-btn {
  width: 38px; height: 38px; border-radius: 50%; border: none;
  background: var(--accent); color: #140d03; font-size: 12px; font-weight: 800; flex-shrink: 0;
}
`,
        js: `
const canvas = document.getElementById('vinylCanvas');
const ctx = canvas.getContext('2d');
const rpmBtn = document.getElementById('rpmBtn');
const playBtn = document.getElementById('playBtn');

let playing = true;
let rpm = 33.3;
let angle = 0;
let scratchVel = 0;
let dragging = false;
let lastX = 0;
const armS = new FORMA.Spring(1, { stiffness: 130, damping: 18 }); // 1 = on groove, 0 = parked

rpmBtn.addEventListener('click', () => {
  rpm = rpm < 40 ? 45 : 33.3;
  rpmBtn.textContent = rpm < 40 ? '33⅓ RPM' : '45 RPM';
});
playBtn.addEventListener('click', () => {
  playing = !playing;
  playBtn.textContent = playing ? '❚❚' : '▶';
  armS.set(playing ? 1 : 0);
});

canvas.addEventListener('pointerdown', (e) => { dragging = true; lastX = e.clientX; canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const dx = e.clientX - lastX; lastX = e.clientX;
  angle += dx * 0.02; scratchVel = dx * 0.08;
});
canvas.addEventListener('pointerup', () => { dragging = false; });

FORMA.createLoop(({ dt }) => {
  const targetOmega = playing ? (rpm / 60) * Math.PI * 1.15 : 0;
  if (!dragging) {
    scratchVel = FORMA.lerp(scratchVel, targetOmega, 1 - Math.exp(-dt * 4));
    angle += scratchVel * dt;
  }
  const armPos = armS.step(dt);

  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(rect.width, 200), h = Math.max(rect.height, 220);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const cx = w * 0.45, cy = h * 0.52;
  const R = Math.min(w, h) * 0.40;
  const accent = FORMA.params.accent || '#f59e0b';

  // Aluminum platter edge
  ctx.fillStyle = '#24242a';
  ctx.beginPath();
  ctx.arc(cx, cy, R + 5, 0, Math.PI * 2);
  ctx.fill();

  // Black vinyl disc
  ctx.fillStyle = '#0d0d10';
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.fill();

  // Micro-grooves
  for (let r = R * 0.4; r < R - 4; r += 3.5) {
    ctx.strokeStyle = 'rgba(255,255,255,0.055)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Anisotropic vinyl sheen wedges
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(0.55);
  const sheen = ctx.createLinearGradient(-R, 0, R, 0);
  sheen.addColorStop(0, 'rgba(255,255,255,0)');
  sheen.addColorStop(0.45, 'rgba(255,255,255,0.09)');
  sheen.addColorStop(0.5, 'rgba(255,255,255,0.16)');
  sheen.addColorStop(0.55, 'rgba(255,255,255,0.09)');
  sheen.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = sheen;
  ctx.beginPath();
  ctx.arc(0, 0, R - 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Rotating center amber label
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(0, 0, R * 0.34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#140d03';
  ctx.font = '800 7.5px ui-monospace, monospace';
  ctx.textAlign = 'center';
  ctx.fillText('KLANG', 0, -R * 0.14);
  ctx.fillText('SIDE A', 0, R * 0.21);
  // Spindle hole
  ctx.fillStyle = '#d4d4d8';
  ctx.beginPath();
  ctx.arc(0, 0, 3.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Articulated S-curve tonearm (top-right pivot)
  const px = w - 26, py = 34;
  ctx.fillStyle = '#3f3f46';
  ctx.beginPath();
  ctx.arc(px, py, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  const armAngle = FORMA.lerp(0.14, 0.56, armPos);
  ctx.save();
  ctx.translate(px, py);
  ctx.rotate(armAngle);
  ctx.strokeStyle = '#d4d4d8';
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(-8, R * 0.72, 2, R * 1.18);
  ctx.stroke();
  // Cartridge headshell
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.roundRect(-3, R * 1.14, 10, 16, 2);
  ctx.fill();
  ctx.restore();
});
`,
      },
      // 02 Crate Album Shelf
      {
        index: '02',
        titleZh: '唱片箱架',
        titleEn: 'Crate Album Shelf',
        subtitleZh: '透视堆叠极简唱片封套与点击抽拉',
        subtitleEn: 'Perspective stacked minimalist sleeves sliding forward on tap',
        html: `
<div class="ios-screen">
  <header class="ios-header">
    <div>
      <div class="ios-eyebrow">KLANG · COLLECTION</div>
      <div class="ios-title">Vinyl Crate</div>
    </div>
    <div class="ios-badge mono">4 PRESSINGS</div>
  </header>
  <div class="ios-body">
    <div class="crate-stack" id="crateStack">
      <button class="sleeve active" data-i="0" style="--s-bg:linear-gradient(135deg,#2a2117,#0f0c09);--s-dot:#f59e0b">
        <span class="sl-art"><i></i></span>
        <div class="sl-meta"><b>Nocturne IV</b><small class="mono">Klang Quartet · 1978 · 180g</small></div>
      </button>
      <button class="sleeve" data-i="1" style="--s-bg:linear-gradient(135deg,#182430,#0a1017);--s-dot:#38bdf8">
        <span class="sl-art"><i></i></span>
        <div class="sl-meta"><b>Tokyo Rain</b><small class="mono">S. Takahashi · 1984 · Japan</small></div>
      </button>
      <button class="sleeve" data-i="2" style="--s-bg:linear-gradient(135deg,#291c24,#110a0e);--s-dot:#fb7185">
        <span class="sl-art"><i></i></span>
        <div class="sl-meta"><b>Glass Etudes</b><small class="mono">M. Lind · 2021 · Half-Speed</small></div>
      </button>
      <button class="sleeve" data-i="3" style="--s-bg:linear-gradient(135deg,#1d261f,#0c110d);--s-dot:#34d399">
        <span class="sl-art"><i></i></span>
        <div class="sl-meta"><b>Cedar Dub</b><small class="mono">Nordic Echo · 2024 · Mono</small></div>
      </button>
    </div>
    <button id="loadBtn" class="load-btn tactile">Load “Nocturne IV” to Platter</button>
  </div>
  ${buildTabbar(1, ['Deck', 'Crate', 'Preamp', 'Archive'], KLANG_ICONS)}
</div>`,
        css: `
${KLANG_THEME_CSS}
.crate-stack {
  position: relative; flex: 1; min-height: 265px;
  display: flex; flex-direction: column; justify-content: flex-end;
  perspective: 700px;
}
.sleeve {
  position: absolute; left: 6px; right: 6px; height: 146px;
  border-radius: 18px; padding: 14px;
  background: var(--s-bg); border: 1px solid rgba(255,255,255,0.14);
  color: #f5f3ef; text-align: left; cursor: pointer;
  display: flex; flex-direction: column; justify-content: space-between;
  box-shadow: 0 -10px 26px rgba(0,0,0,0.45);
  transition: transform 340ms cubic-bezier(0.2, 0.9, 0.25, 1), border-color 220ms ease;
}
.sleeve.active { border-color: var(--accent); }
.sl-art {
  width: 44px; height: 44px; border-radius: 10px;
  background: rgba(255,255,255,0.06); display: flex; align-items: center; justify-content: center;
}
.sl-art i { width: 22px; height: 22px; border-radius: 50%; background: var(--s-dot); box-shadow: 0 0 14px var(--s-dot); }
.sl-meta b { display: block; font-size: 15px; font-weight: 600; letter-spacing: -0.02em; }
.sl-meta small { font-size: 9.5px; opacity: 0.72; }
.load-btn {
  padding: 12px; border-radius: 14px; border: none;
  background: var(--accent); color: #140d03;
  font-size: 11.5px; font-weight: 700; flex-shrink: 0;
}
`,
        js: `
const sleeves = Array.from(document.querySelectorAll('.sleeve'));
const loadBtn = document.getElementById('loadBtn');
const TITLES = ['Nocturne IV', 'Tokyo Rain', 'Glass Etudes', 'Cedar Dub'];
let active = 0;
const idle = FORMA.createIdleController(stage, 4400);
let lastCycle = 0;

function layout(idx) {
  active = idx;
  sleeves.forEach((el, i) => {
    const order = (i - active + sleeves.length) % sleeves.length;
    el.classList.toggle('active', order === 0);
    el.style.zIndex = String(10 - order);
    const y = -order * 38;
    const sc = 1 - order * 0.055;
    el.style.bottom = '8px';
    el.style.transform = 'translateY(' + y + 'px) scale(' + sc.toFixed(3) + ')';
  });
  loadBtn.textContent = 'Load “' + TITLES[active] + '” to Platter';
}

sleeves.forEach((el) => {
  el.addEventListener('click', () => {
    idle.markInput();
    layout(Number(el.dataset.i));
  });
});

loadBtn.addEventListener('click', () => {
  idle.markInput();
  loadBtn.textContent = 'Loaded on Direct-Drive Deck ✓';
  setTimeout(() => layout(active), 1400);
});

layout(0);
FORMA.createLoop(({ elapsed }) => {
  if (idle.idle && elapsed - lastCycle > 3.6) {
    lastCycle = elapsed;
    layout((active + 1) % sleeves.length);
  }
});
`,
      },
      // 03 Analog Preamp & EQ
      {
        index: '03',
        titleZh: '模拟前级',
        titleEn: 'Analog Preamp & EQ',
        subtitleZh: '胆机暖光增益旋钮与五段 EQ 频响曲线',
        subtitleEn: 'Rotary tube gain knob & 5-band tactile EQ frequency curve',
        html: `
<div class="ios-screen">
  <header class="ios-header">
    <div>
      <div class="ios-eyebrow">KLANG · TUBE PREAMP</div>
      <div class="ios-title">Analog EQ</div>
    </div>
    <div class="ios-badge mono" id="gainTag">+3.5 dB</div>
  </header>
  <div class="ios-body">
    <div class="eq-top">
      <canvas id="curveCanvas"></canvas>
      <div class="knob-wrap">
        <canvas id="knobCanvas"></canvas>
        <span class="mono k-cap">TUBE GAIN</span>
      </div>
    </div>
    <div class="eq-bands" id="eqBands">
      <div class="eq-col" data-b="0"><div class="eq-tr tactile"><div class="eq-fl" id="ef0"></div></div><span class="mono">60</span></div>
      <div class="eq-col" data-b="1"><div class="eq-tr tactile"><div class="eq-fl" id="ef1"></div></div><span class="mono">250</span></div>
      <div class="eq-col" data-b="2"><div class="eq-tr tactile"><div class="eq-fl" id="ef2"></div></div><span class="mono">1k</span></div>
      <div class="eq-col" data-b="3"><div class="eq-tr tactile"><div class="eq-fl" id="ef3"></div></div><span class="mono">4k</span></div>
      <div class="eq-col" data-b="4"><div class="eq-tr tactile"><div class="eq-fl" id="ef4"></div></div><span class="mono">12k</span></div>
    </div>
  </div>
  ${buildTabbar(2, ['Deck', 'Crate', 'Preamp', 'Archive'], KLANG_ICONS)}
</div>`,
        css: `
${KLANG_THEME_CSS}
.eq-top {
  height: 146px; display: grid; grid-template-columns: 1fr 94px; gap: 8px; flex-shrink: 0;
}
#curveCanvas {
  width: 100%; height: 100%; border-radius: 18px;
  background: var(--app-surface); border: 1px solid var(--app-line);
}
.knob-wrap {
  border-radius: 18px; background: var(--app-surface); border: 1px solid var(--app-line);
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  padding: 6px; position: relative;
}
#knobCanvas { width: 76px; height: 76px; cursor: ns-resize; touch-action: none; }
.k-cap { font-size: 8px; color: var(--app-muted); letter-spacing: 0.1em; margin-top: 4px; }
.eq-bands {
  flex: 1; display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px;
  padding: 12px 10px; border-radius: 20px;
  background: var(--app-surface); border: 1px solid var(--app-line);
}
.eq-col { display: flex; flex-direction: column; align-items: center; gap: 6px; }
.eq-tr {
  position: relative; flex: 1; width: 22px; border-radius: 999px;
  background: var(--app-surface-2); overflow: hidden; touch-action: none;
}
.eq-fl { position: absolute; left: 0; right: 0; bottom: 0; background: var(--accent); border-radius: 999px; opacity: 0.88; }
.eq-col span { font-size: 8.5px; color: var(--app-muted); }
`,
        js: `
const curveC = document.getElementById('curveCanvas');
const cctx = curveC.getContext('2d');
const knobC = document.getElementById('knobCanvas');
const kctx = knobC.getContext('2d');
const gainTag = document.getElementById('gainTag');

const bands = [0.68, 0.56, 0.48, 0.64, 0.74].map((v) => new FORMA.Spring(v, { stiffness: 220, damping: 24 }));
const gainS = new FORMA.Spring(0.64, { stiffness: 220, damping: 24 });
const idle = FORMA.createIdleController(stage, 3600);

document.querySelectorAll('.eq-col').forEach((col) => {
  const i = Number(col.dataset.b);
  const tr = col.querySelector('.eq-tr');
  let down = false;
  const setFrom = (e) => {
    const r = tr.getBoundingClientRect();
    bands[i].set(FORMA.clamp(1 - (e.clientY - r.top) / Math.max(r.height, 1), 0.1, 0.96));
  };
  tr.addEventListener('pointerdown', (e) => { down = true; tr.setPointerCapture(e.pointerId); idle.markInput(); setFrom(e); });
  tr.addEventListener('pointermove', (e) => { if (down) setFrom(e); });
  tr.addEventListener('pointerup', () => { down = false; });
});

let kDown = false, kLastY = 0;
knobC.addEventListener('pointerdown', (e) => { kDown = true; kLastY = e.clientY; knobC.setPointerCapture(e.pointerId); idle.markInput(); });
knobC.addEventListener('pointermove', (e) => {
  if (!kDown) return;
  const dy = kLastY - e.clientY; kLastY = e.clientY;
  gainS.set(FORMA.clamp(gainS.target + dy * 0.008, 0, 1));
});
knobC.addEventListener('pointerup', () => { kDown = false; });

FORMA.createLoop(({ dt, elapsed }) => {
  if (idle.idle) {
    gainS.set(0.62 + Math.sin(elapsed * 0.6) * 0.15);
    bands[0].set(0.66 + Math.sin(elapsed * 0.8) * 0.09);
    bands[3].set(0.62 + Math.cos(elapsed * 0.7) * 0.1);
  }
  const vals = bands.map((b) => FORMA.clamp(b.step(dt), 0.08, 0.98));
  vals.forEach((v, i) => { document.getElementById('ef' + i).style.height = (v * 100).toFixed(1) + '%'; });
  const gv = FORMA.clamp(gainS.step(dt), 0, 1);
  const db = (gv - 0.5) * 24;
  gainTag.textContent = (db >= 0 ? '+' : '') + db.toFixed(1) + ' dB';

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const accent = FORMA.params.accent || '#f59e0b';
  const warm = Number(FORMA.params.warmth || 1);

  // Curve canvas
  const cr = curveC.getBoundingClientRect();
  const cw = Math.max(cr.width, 130), ch = Math.max(cr.height, 120);
  if (curveC.width !== Math.round(cw * dpr) || curveC.height !== Math.round(ch * dpr)) {
    curveC.width = Math.round(cw * dpr); curveC.height = Math.round(ch * dpr);
  }
  cctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  cctx.clearRect(0, 0, cw, ch);

  cctx.strokeStyle = 'rgba(255,255,255,0.08)';
  cctx.beginPath(); cctx.moveTo(10, ch / 2); cctx.lineTo(cw - 10, ch / 2); cctx.stroke();

  const pts = vals.map((v, i) => ({ x: 12 + (i / 4) * (cw - 24), y: ch - 14 - v * (ch - 28) }));
  cctx.save();
  cctx.strokeStyle = accent;
  cctx.lineWidth = 2.2;
  cctx.shadowColor = accent;
  cctx.shadowBlur = 10 * warm;
  cctx.beginPath();
  cctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 0; i < pts.length - 1; i++) {
    const mx = (pts[i].x + pts[i + 1].x) / 2;
    const my = (pts[i].y + pts[i + 1].y) / 2;
    cctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
  }
  cctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y);
  cctx.stroke();
  cctx.restore();

  // Rotary tube gain knob
  const kw = 76, kh = 76;
  if (knobC.width !== Math.round(kw * dpr) || knobC.height !== Math.round(kh * dpr)) {
    knobC.width = Math.round(kw * dpr); knobC.height = Math.round(kh * dpr);
  }
  kctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  kctx.clearRect(0, 0, kw, kh);
  const kcx = kw / 2, kcy = kh / 2;
  const start = Math.PI * 0.75, span = Math.PI * 1.5;

  kctx.strokeStyle = 'rgba(255,255,255,0.12)';
  kctx.lineWidth = 4;
  kctx.beginPath(); kctx.arc(kcx, kcy, 30, start, start + span); kctx.stroke();

  kctx.strokeStyle = accent;
  kctx.lineCap = 'round';
  kctx.beginPath(); kctx.arc(kcx, kcy, 30, start, start + gv * span); kctx.stroke();

  const knG = kctx.createRadialGradient(kcx - 6, kcy - 6, 2, kcx, kcy, 22);
  knG.addColorStop(0, '#3f3f46'); knG.addColorStop(1, '#18181b');
  kctx.fillStyle = knG;
  kctx.beginPath(); kctx.arc(kcx, kcy, 22, 0, Math.PI * 2); kctx.fill();

  const a = start + gv * span;
  kctx.strokeStyle = accent;
  kctx.lineWidth = 2.4;
  kctx.beginPath();
  kctx.moveTo(kcx + Math.cos(a) * 6, kcy + Math.sin(a) * 6);
  kctx.lineTo(kcx + Math.cos(a) * 18, kcy + Math.sin(a) * 18);
  kctx.stroke();
});
`,
      },
      // 04 Listening History
      {
        index: '04',
        titleZh: '聆听档案',
        titleEn: 'Listening History',
        subtitleZh: '实时播放均衡器柱条与触感红心收藏',
        subtitleEn: 'Track history rows with live playing EQ bars & favorite toggle',
        html: `
<div class="ios-screen">
  <header class="ios-header">
    <div>
      <div class="ios-eyebrow">KLANG · ARCHIVE</div>
      <div class="ios-title">Listening Log</div>
    </div>
    <div class="ios-badge mono">24-BIT / 96K</div>
  </header>
  <div class="ios-body">
    <div class="hist-list" id="histList">
      <div class="h-row tactile playing" data-t="0">
        <div class="eq-mini"><i></i><i></i><i></i></div>
        <div class="h-info"><b>Amber Mist (Side A)</b><small class="mono">Klang Quartet · 04:18</small></div>
        <button class="heart on tactile" aria-label="Favorite">♥</button>
      </div>
      <div class="h-row tactile" data-t="1">
        <div class="eq-mini"><i></i><i></i><i></i></div>
        <div class="h-info"><b>Midnight Shinkansen</b><small class="mono">S. Takahashi · 05:04</small></div>
        <button class="heart tactile" aria-label="Favorite">♥</button>
      </div>
      <div class="h-row tactile" data-t="2">
        <div class="eq-mini"><i></i><i></i><i></i></div>
        <div class="h-info"><b>Etude No. 6 in D</b><small class="mono">M. Lind · 03:42</small></div>
        <button class="heart on tactile" aria-label="Favorite">♥</button>
      </div>
      <div class="h-row tactile" data-t="3">
        <div class="eq-mini"><i></i><i></i><i></i></div>
        <div class="h-info"><b>Cedar Echoes</b><small class="mono">Nordic Echo · 06:11</small></div>
        <button class="heart tactile" aria-label="Favorite">♥</button>
      </div>
    </div>
    <div class="stat-foot mono"><span>THIS WEEK · 14.2 HRS</span><span style="color:var(--accent)">ANALOG DIRECT</span></div>
  </div>
  ${buildTabbar(3, ['Deck', 'Crate', 'Preamp', 'Archive'], KLANG_ICONS)}
</div>`,
        css: `
${KLANG_THEME_CSS}
.hist-list { flex: 1; display: flex; flex-direction: column; gap: 8px; }
.h-row {
  display: flex; align-items: center; gap: 11px; padding: 12px;
  border-radius: 16px; background: var(--app-surface); border: 1.5px solid var(--app-line);
}
.h-row.playing { border-color: var(--accent); }
.eq-mini {
  width: 24px; height: 20px; display: flex; align-items: flex-end; justify-content: center; gap: 2.5px;
  flex-shrink: 0;
}
.eq-mini i {
  width: 3.5px; height: 4px; border-radius: 2px;
  background: var(--app-muted); opacity: 0.4;
}
.h-row.playing .eq-mini i { background: var(--accent); opacity: 1; }
.h-info { flex: 1; min-width: 0; }
.h-info b { display: block; font-size: 12px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.h-info small { font-size: 9.5px; color: var(--app-muted); }
.heart {
  width: 28px; height: 28px; border-radius: 50%; border: none;
  background: transparent; color: var(--app-muted); font-size: 14px;
  transition: transform 200ms cubic-bezier(0.2, 1.4, 0.3, 1), color 180ms ease;
}
.heart.on { color: var(--accent); transform: scale(1.15); }
.stat-foot {
  padding: 10px 12px; border-radius: 12px;
  background: var(--app-surface); border: 1px solid var(--app-line);
  display: flex; justify-content: space-between; font-size: 9px; color: var(--app-muted); flex-shrink: 0;
}
`,
        js: `
const list = document.getElementById('histList');
const rows = Array.from(list.querySelectorAll('.h-row'));

list.addEventListener('click', (e) => {
  const heart = e.target.closest('.heart');
  if (heart) {
    e.stopPropagation();
    heart.classList.toggle('on');
    return;
  }
  const row = e.target.closest('.h-row');
  if (!row) return;
  rows.forEach((r) => r.classList.toggle('playing', r === row));
});

FORMA.createLoop(({ elapsed }) => {
  rows.forEach((row) => {
    const bars = row.querySelectorAll('.eq-mini i');
    const active = row.classList.contains('playing');
    bars.forEach((bar, idx) => {
      const h = active ? (5 + Math.abs(Math.sin(elapsed * (5.2 + idx * 1.4) + idx * 1.1)) * 14) : 4;
      bar.style.height = h.toFixed(1) + 'px';
    });
  });
});
`,
      },
    ],
  },
];
