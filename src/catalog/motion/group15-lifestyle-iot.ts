import type { ComponentItem } from '../../engine/types';

export const MOTION_GROUP_15: ComponentItem[] = [
  // 373. Streak Freeze Shield Badge
  {
    slug: 'motion-streak-freeze-shield',
    section: 'motion',
    group: 'lifestyle-iot',
    titleZh: '连胜保护护盾激活章',
    titleEn: 'Streak Freeze Shield Badge',
    summaryZh: '刻面冰晶连胜护盾徽章，激活时折射结晶流光与柔和环状护盾光晕，守护学习连胜记录。',
    summaryEn: 'Faceted crystalline streak shield emblem shimmering with protective ice glow and spring activation burst.',
    tags: ['微交互', '暗黑质感', '暗色模式', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '冰晶主色', labelEn: 'Ice Glow', type: 'color', defaultValue: '#60a5fa' },
      { key: 'streak', labelZh: '连胜天数', labelEn: 'Streak Days', type: 'range', defaultValue: 14, min: 3, max: 99, step: 1 },
      { key: 'shimmer', labelZh: '结晶光强', labelEn: 'Shimmer Intensity', type: 'range', defaultValue: 1.0, min: 0.3, max: 1.5, step: 0.05 },
    ],
    designNotes: {
      intentZh: '以暗黑金属刻面六边护盾与环绕结晶星芒隐喻连胜保护状态，用冷色调边缘流光传递安全与守护感。',
      intentEn: 'Uses a dark metallic hexagonal shield with orbiting frost glints and snowflake crest to convey active streak protection.',
      useCasesZh: ['语言学习连胜保护', '打卡习惯守护章', '会员权益激活徽章'],
      useCasesEn: ['Language streak freeze', 'Habit protection badge', 'Membership shield activation'],
      engineeringZh: ['沿护盾六边轮廓插值驱动双冰晶光点环绕，并叠加弹簧点击脉冲与护盾冲击波环。'],
      engineeringEn: ['Interpolates twin specular glints around the hexagonal perimeter with spring pulse and frost shockwave ring.'],
    },
    html: `
<canvas class="sfs-bg-canvas" id="sfsCanvas"></canvas>
<div class="sfs-root" id="sfsCard">
  <div class="sfs-ambient" id="sfsHalo"></div>
  <div class="sfs-shock" id="sfsRing"></div>
  <div class="sfs-emblem" id="sfsEmblem">
    <svg class="sfs-svg" viewBox="0 0 260 260" width="332" height="332">
      <defs>
        <linearGradient id="sfsBodyGrad" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stop-color="#22344e" />
          <stop offset="46%" stop-color="#111d30" />
          <stop offset="100%" stop-color="#070c15" />
        </linearGradient>
        <linearGradient id="sfsEdgeGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="rgba(224,242,254,0.9)" />
          <stop offset="48%" stop-color="var(--accent)" stop-opacity="0.78" />
          <stop offset="100%" stop-color="rgba(147,197,253,0.36)" />
        </linearGradient>
        <linearGradient id="sfsSweep" x1="0" y1="0" x2="1" y2="0.35">
          <stop offset="0%" stop-color="rgba(255,255,255,0)" />
          <stop offset="50%" stop-color="rgba(224,242,254,0.3)" />
          <stop offset="100%" stop-color="rgba(255,255,255,0)" />
        </linearGradient>
        <linearGradient id="sfsHexGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#bae6fd" />
          <stop offset="100%" stop-color="#3b82f6" />
        </linearGradient>
        <radialGradient id="sfsSparkGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffffff" />
          <stop offset="28%" stop-color="#bae6fd" stop-opacity="0.95" />
          <stop offset="62%" stop-color="#38bdf8" stop-opacity="0.4" />
          <stop offset="100%" stop-color="#3b82f6" stop-opacity="0" />
        </radialGradient>
        <clipPath id="sfsShieldClip">
          <path d="M130 34 C134 34 138 35 142 38 L202 72 C208 75 211 81 211 88 L211 154 C211 163 207 171 200 177 L141 221 C134 226 126 226 119 221 L60 177 C53 171 49 163 49 154 L49 88 C49 81 52 75 58 72 L118 38 C122 35 126 34 130 34 Z" />
        </clipPath>
      </defs>

      <!-- Outer concentric orbit rings -->
      <circle cx="130" cy="130" r="122" fill="none" stroke="rgba(148,197,255,0.22)" stroke-width="0.9" stroke-dasharray="2 5" />
      <circle id="sfsOrbitRing" cx="130" cy="130" r="108" fill="none" stroke="rgba(125,211,252,0.34)" stroke-width="1.1" />
      <circle cx="130" cy="130" r="95" fill="none" stroke="rgba(125,211,252,0.14)" stroke-width="0.9" />

      <!-- Shield main body -->
      <path d="M130 34 C134 34 138 35 142 38 L202 72 C208 75 211 81 211 88 L211 154 C211 163 207 171 200 177 L141 221 C134 226 126 226 119 221 L60 177 C53 171 49 163 49 154 L49 88 C49 81 52 75 58 72 L118 38 C122 35 126 34 130 34 Z" fill="url(#sfsBodyGrad)" />

      <!-- Subtle facets + animated shimmer -->
      <g clip-path="url(#sfsShieldClip)">
        <polygon points="130,34 211,84 130,126" fill="rgba(186,230,253,0.1)" />
        <polygon points="130,34 49,84 130,126" fill="rgba(224,242,254,0.05)" />
        <polygon points="130,126 211,158 130,226" fill="rgba(0,0,0,0.28)" />
        <rect id="sfsShimmer" x="-90" y="20" width="90" height="220" fill="url(#sfsSweep)" transform="skewX(-24)" />
      </g>

      <!-- Inner bevel border & outer rim stroke -->
      <path d="M130 43 C133 43 136 44 139 46 L194 77 C199 80 202 85 202 91 L202 151 C202 159 198 166 192 171 L139 211 C134 215 126 215 121 211 L68 171 C62 166 58 159 58 151 L58 91 C58 85 61 80 66 77 L121 46 C124 44 127 43 130 43 Z" fill="none" stroke="rgba(186,230,253,0.22)" stroke-width="1" />
      <path id="sfsPerimeter" d="M130 34 C134 34 138 35 142 38 L202 72 C208 75 211 81 211 88 L211 154 C211 163 207 171 200 177 L141 221 C134 226 126 226 119 221 L60 177 C53 171 49 163 49 154 L49 88 C49 81 52 75 58 72 L118 38 C122 35 126 34 130 34 Z" fill="none" stroke="url(#sfsEdgeGrad)" stroke-width="1.65" />

      <!-- Center hexagon snowflake crest -->
      <g id="sfsCrest" transform="translate(130, 99)">
        <polygon points="0,-22 19,-11 19,11 0,22 -19,11 -19,-11" fill="url(#sfsHexGrad)" fill-opacity="0.34" stroke="rgba(224,242,254,0.88)" stroke-width="1.35" />
        <g stroke="#e0f2fe" stroke-width="1.5" stroke-linecap="round">
          <line x1="0" y1="-10.5" x2="0" y2="10.5" />
          <line x1="-9.1" y1="-5.25" x2="9.1" y2="5.25" />
          <line x1="9.1" y1="-5.25" x2="-9.1" y2="5.25" />
          <path d="M-2.4,-7.8 L0,-5.6 L2.4,-7.8 M-2.4,7.8 L0,5.6 L2.4,7.8" fill="none" stroke-width="1.15" />
        </g>
        <circle cx="0" cy="0" r="2.2" fill="#ffffff" />
      </g>

      <!-- 3 bottom status micro dots -->
      <circle cx="122" cy="189" r="1.4" fill="rgba(148,163,184,0.45)" />
      <circle cx="130" cy="189" r="1.8" fill="rgba(186,230,253,0.92)" />
      <circle cx="138" cy="189" r="1.4" fill="rgba(148,163,184,0.45)" />

      <!-- Twin orbiting crystalline glints along shield edge -->
      <g id="sfsGlintA">
        <circle cx="0" cy="0" r="19" fill="url(#sfsSparkGrad)" />
        <circle cx="0" cy="0" r="2.8" fill="#ffffff" />
      </g>
      <g id="sfsGlintB">
        <circle cx="0" cy="0" r="16" fill="url(#sfsSparkGrad)" />
        <circle cx="0" cy="0" r="2.2" fill="#e0f2fe" />
      </g>
    </svg>

    <div class="sfs-pill" id="sfsPill">
      <span class="sfs-dot"></span>
      <span class="sfs-pill-txt" id="sfsLabel">14-Day Protected</span>
    </div>
  </div>
</div>`,
    css: `
body {
  background: #050608;
}
[data-theme="light"] body, body[data-theme="light"] {
  background: #f8f9fb;
}
.sfs-bg-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.sfs-root {
  position: relative;
  z-index: 2;
  width: 356px;
  height: 356px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  user-select: none;
}
.sfs-ambient {
  position: absolute;
  width: 320px;
  height: 320px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(125,211,252,0.52) 0%, color-mix(in srgb, var(--accent) 32%, transparent) 44%, transparent 74%);
  opacity: 0.36;
  filter: blur(36px);
  pointer-events: none;
}
.sfs-shock {
  position: absolute;
  width: 264px;
  height: 264px;
  border-radius: 50%;
  border: 1.5px solid var(--accent);
  opacity: 0;
  pointer-events: none;
}
.sfs-emblem {
  position: relative;
  width: 332px;
  height: 332px;
  display: flex;
  align-items: center;
  justify-content: center;
  will-change: transform;
  filter: drop-shadow(0 24px 44px rgba(0,0,0,0.72));
}
.sfs-svg {
  display: block;
  overflow: visible;
}
.sfs-pill {
  position: absolute;
  top: 56.5%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 16px;
  border-radius: 99px;
  background: rgba(10,16,28,0.9);
  border: 1px solid rgba(147,197,253,0.36);
  box-shadow: 0 6px 18px rgba(0,0,0,0.52), inset 0 1px 0 rgba(255,255,255,0.14);
  white-space: nowrap;
  pointer-events: none;
}
.sfs-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #7dd3fc;
  box-shadow: 0 0 10px var(--accent);
}
.sfs-pill-txt {
  font-size: 13px;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: #e2e8f0;
  font-variant-numeric: tabular-nums;
}
[data-theme="light"] .sfs-emblem {
  filter: drop-shadow(0 20px 32px rgba(15,23,42,0.22));
}
`,
    js: `
const canvas = document.getElementById('sfsCanvas');
const ctx = canvas.getContext('2d');
const card = document.getElementById('sfsCard');
const emblem = document.getElementById('sfsEmblem');
const halo = document.getElementById('sfsHalo');
const ring = document.getElementById('sfsRing');
const shimmer = document.getElementById('sfsShimmer');
const perimeter = document.getElementById('sfsPerimeter');
const glintA = document.getElementById('sfsGlintA');
const glintB = document.getElementById('sfsGlintB');
const labelEl = document.getElementById('sfsLabel');
const crest = document.getElementById('sfsCrest');
const idle = FORMA.createIdleController(card, 2400);

const totalLen = perimeter.getTotalLength();
const scaleSp = new FORMA.Spring(1, { stiffness: 280, damping: 20 });
const tiltSp = new FORMA.Spring(0, { stiffness: 200, damping: 22 });
const ringSp = new FORMA.Spring(0, { stiffness: 110, damping: 18 });
let armed = true;
let burstAge = 0.5;
let lastCycle = -1;

const motes = Array.from({ length: 18 }, (_, i) => ({
  angle: (i / 18) * Math.PI * 2,
  dist: 120 + (i % 5) * 28,
  speed: 0.14 + (i % 4) * 0.05,
  size: 1 + (i % 3) * 0.55,
  phase: i * 1.13,
}));

function syncLabel() {
  const days = Math.round(Number(FORMA.params.streak) || 14);
  labelEl.textContent = armed ? days + '-Day Protected' : 'Freeze Standby';
}

function triggerPulse(toggle) {
  if (toggle) armed = !armed;
  scaleSp.value = 0.94;
  scaleSp.target = 1;
  scaleSp.impulse(1.9);
  ringSp.snap(0);
  ringSp.set(1);
  burstAge = 0;
  syncLabel();
}

syncLabel();
FORMA.onUpdate(syncLabel);

card.addEventListener('pointerdown', () => {
  idle.markInput();
  scaleSp.set(0.95);
});
card.addEventListener('pointerup', () => {
  idle.markInput();
  triggerPulse(false);
});
card.addEventListener('pointermove', (e) => {
  const r = card.getBoundingClientRect();
  const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
  tiltSp.set(nx * 4.2);
});
card.addEventListener('pointerleave', () => tiltSp.set(0));

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const power = Number(FORMA.params.shimmer) || 1.0;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (idle.idle) {
    const cycle = Math.floor(t / 3.4);
    if (cycle !== lastCycle) {
      lastCycle = cycle;
      armed = true;
      syncLabel();
      ringSp.snap(0);
      ringSp.set(1);
      burstAge = 0;
    }
    tiltSp.set(Math.sin(t * 1.1) * 1.8);
  }
  burstAge += dt;

  const sc = scaleSp.step(dt);
  const tilt = tiltSp.step(dt);
  const rp = ringSp.step(dt);
  const floatY = Math.sin(t * 1.8) * 2.2;

  const cx = w * 0.5;
  const cy = h * 0.5;
  const isLight = FORMA.theme === 'light';
  const glowR = 230 + Math.sin(t * 2.1) * 14;
  const grad = ctx.createRadialGradient(cx, cy, 12, cx, cy, glowR);
  grad.addColorStop(0, isLight ? 'rgba(56,189,248,0.14)' : 'rgba(56,189,248,0.18)');
  grad.addColorStop(0.55, isLight ? 'rgba(37,99,235,0.05)' : 'rgba(37,99,235,0.07)');
  grad.addColorStop(1, 'rgba(37,99,235,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  for (let i = 0; i < motes.length; i++) {
    const m = motes[i];
    const a = m.angle + t * m.speed;
    const mx = cx + Math.cos(a) * m.dist;
    const my = cy + Math.sin(a) * m.dist + Math.sin(t * 1.4 + m.phase) * 6;
    const alpha = (0.12 + 0.16 * (0.5 + 0.5 * Math.sin(t * 2.2 + m.phase))) * power;
    ctx.beginPath();
    ctx.arc(mx, my, m.size, 0, Math.PI * 2);
    ctx.fillStyle = isLight ? 'rgba(37,99,235,' + (alpha * 0.6).toFixed(3) + ')' : 'rgba(186,230,253,' + alpha.toFixed(3) + ')';
    ctx.fill();
  }

  emblem.style.transform = 'translateY(' + floatY.toFixed(2) + 'px) rotate(' + (tilt * 0.4).toFixed(2) + 'deg) scale(' + sc.toFixed(3) + ')';

  const pA = ((t * 0.22 + 0.14) % 1) * totalLen;
  const pB = ((t * 0.22 + 0.64) % 1) * totalLen;
  const ptA = perimeter.getPointAtLength(pA);
  const ptB = perimeter.getPointAtLength(pB);
  const pulseA = 0.88 + Math.sin(t * 4.8) * 0.18;
  const pulseB = 0.84 + Math.cos(t * 4.4) * 0.18;

  glintA.setAttribute('transform', 'translate(' + ptA.x.toFixed(1) + ',' + ptA.y.toFixed(1) + ') scale(' + (pulseA * power).toFixed(2) + ')');
  glintB.setAttribute('transform', 'translate(' + ptB.x.toFixed(1) + ',' + ptB.y.toFixed(1) + ') scale(' + (pulseB * power).toFixed(2) + ')');
  glintA.setAttribute('opacity', armed ? '1' : '0.28');
  glintB.setAttribute('opacity', armed ? '0.92' : '0.22');

  const sweep = (t * 0.38) % 1;
  shimmer.setAttribute('x', (-110 + sweep * 420).toFixed(1));
  shimmer.setAttribute('opacity', (armed ? 0.86 * power : 0.2).toFixed(2));

  const crestScale = 1 + Math.sin(t * 2.6) * 0.03;
  crest.setAttribute('transform', 'translate(130, 99) scale(' + crestScale.toFixed(3) + ')');

  halo.style.opacity = FORMA.clamp((armed ? 0.26 + Math.sin(t * 2.4) * 0.08 : 0.08) * power, 0.06, 0.52).toFixed(3);
  ring.style.transform = 'scale(' + (0.96 + rp * 0.44).toFixed(3) + ')';
  ring.style.opacity = ((1 - rp) * (armed ? 0.44 : 0.12)).toFixed(3);
});
`,
  },

  // 374. Course Chapter Progress Pill
  {
    slug: 'motion-course-progress-pill',
    section: 'motion',
    group: 'lifestyle-iot',
    titleZh: '课程章节完成度胶囊',
    titleEn: 'Course Chapter Progress Pill',
    summaryZh: '极简苹果风课程章节进度卡，六段胶囊逐节填充并实时同步当前课节名称与完成百分比。',
    summaryEn: 'Clean Apple-style module progress card filling six segmented lesson pills with live lesson captions and completion badge.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '进度条色', labelEn: 'Progress Color', type: 'color', defaultValue: '#2563eb' },
      { key: 'lessons', labelZh: '章节课节数', labelEn: 'Total Lessons', type: 'range', defaultValue: 6, min: 4, max: 8, step: 1 },
      { key: 'bounce', labelZh: '完成回弹', labelEn: 'Complete Bounce', type: 'range', defaultValue: 1.1, min: 0.7, max: 1.6, step: 0.05 },
    ],
    designNotes: {
      intentZh: '用清晰的分段胶囊把课程进度具象为逐节推进的视觉节奏，让每完成一小节都有即时的微反馈。',
      intentEn: 'Breaks module completion into tactile lesson segments with glowing active leading edge and live status footer.',
      useCasesZh: ['在线课程大纲节点', 'Onboarding 清单胶囊', '技能树阶段完成提示'],
      useCasesEn: ['Course syllabus items', 'Onboarding checklist pills', 'Skill tree milestones'],
      engineeringZh: ['连续进度弹簧映射到 N 枚独立胶囊槽填充比例，支持点击任意小节跳转并在满额时触发徽章回弹。'],
      engineeringEn: ['Maps a continuous Spring progress value across N segment fills with click-to-jump and completion badge bounce.'],
    },
    html: `
<canvas class="cpp-bg-canvas" id="cppCanvas"></canvas>
<div class="cpp-wrap" id="cppWrap">
  <div class="cpp-card" id="cppPill">
    <div class="cpp-top">
      <div class="cpp-title-row">
        <span class="cpp-dot"></span>
        <span class="cpp-title">Module 04 · Micro-Physics</span>
      </div>
      <div class="cpp-ratio mono" id="cppRatio">1 / 6</div>
    </div>
    <div class="cpp-segs" id="cppSegs"></div>
    <div class="cpp-foot">
      <span class="cpp-caption" id="cppCount">Lesson 02 · Easing &amp; Arcs</span>
      <span class="cpp-pct mono" id="cppPct">17%</span>
    </div>
  </div>
</div>`,
    css: `
body {
  background: #f8f9fb;
}
[data-theme="dark"] body, body[data-theme="dark"] {
  background: #050608;
}
.cpp-bg-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.cpp-wrap {
  position: relative;
  z-index: 2;
  width: 492px;
  max-width: 92vw;
  padding: 8px;
}
.cpp-card {
  position: relative;
  border-radius: 26px;
  padding: 26px 30px 24px;
  background: #ffffff;
  border: 1px solid rgba(15,23,42,0.065);
  box-shadow: 0 20px 50px rgba(15,23,42,0.07), 0 3px 10px rgba(15,23,42,0.03);
  cursor: pointer;
  user-select: none;
  will-change: transform;
}
[data-theme="dark"] .cpp-card {
  background: #14171f;
  border-color: rgba(255,255,255,0.1);
  box-shadow: 0 24px 52px rgba(0,0,0,0.58);
}
.cpp-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}
.cpp-title-row {
  display: flex;
  align-items: center;
  gap: 10px;
}
.cpp-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 8px color-mix(in srgb, var(--accent) 45%, transparent);
}
.cpp-title {
  font-size: 16.5px;
  font-weight: 650;
  letter-spacing: -0.02em;
  color: #0f172a;
}
[data-theme="dark"] .cpp-title {
  color: #f8fafc;
}
.cpp-ratio {
  padding: 5px 16px;
  border-radius: 99px;
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 92%, #60a5fa), var(--accent));
  color: #ffffff;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.02em;
  box-shadow: 0 6px 16px color-mix(in srgb, var(--accent) 34%, transparent);
  will-change: transform;
}
.cpp-segs {
  display: grid;
  gap: 10px;
  margin-bottom: 22px;
}
.cpp-seg-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}
.cpp-seg-track {
  position: relative;
  width: 100%;
  height: 15px;
  border-radius: 99px;
  background: #edf1f7;
  overflow: hidden;
  box-shadow: inset 0 1px 2px rgba(15,23,42,0.06);
}
[data-theme="dark"] .cpp-seg-track {
  background: rgba(255,255,255,0.09);
}
.cpp-seg-fill {
  position: relative;
  height: 100%;
  width: 0%;
  border-radius: 99px;
  background: linear-gradient(90deg, var(--accent), #38bdf8);
  box-shadow: 0 0 12px color-mix(in srgb, var(--accent) 36%, transparent);
}
.cpp-seg-fill::after {
  content: '';
  position: absolute;
  right: 2px;
  top: 50%;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  transform: translateY(-50%);
  background: rgba(255,255,255,0.88);
  opacity: 0;
  transition: opacity 150ms ease;
}
.cpp-seg-col.is-leading .cpp-seg-fill::after {
  opacity: 1;
}
.cpp-seg-num {
  font-size: 11px;
  font-weight: 600;
  color: #94a3b8;
  font-variant-numeric: tabular-nums;
  transition: color 180ms ease;
}
.cpp-seg-col.is-active .cpp-seg-num {
  color: var(--accent);
}
.cpp-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13.5px;
  color: #64748b;
}
[data-theme="dark"] .cpp-foot {
  color: #94a3b8;
}
.cpp-caption {
  font-weight: 500;
}
.cpp-pct {
  font-size: 13.5px;
  font-weight: 700;
  color: #0f172a;
  transition: color 200ms ease;
}
[data-theme="dark"] .cpp-pct {
  color: #f8fafc;
}
.cpp-pct.is-done {
  color: var(--accent);
}
`,
    js: `
const canvas = document.getElementById('cppCanvas');
const ctx = canvas.getContext('2d');
const card = document.getElementById('cppPill');
const segsWrap = document.getElementById('cppSegs');
const ratioEl = document.getElementById('cppRatio');
const countEl = document.getElementById('cppCount');
const pctEl = document.getElementById('cppPct');
const idle = FORMA.createIdleController(card, 2600);

const lessonNames = [
  'Timing & Velocity',
  'Easing & Arcs',
  'Mass & Inertia',
  'Friction & Glide',
  'Spring Damping',
  'Spatial Continuity',
  'Gesture Momentum',
  'Haptic Polish'
];

let totalLessons = 6;
let segFills = [];
let segCols = [];
let dragging = false;

const progSp = new FORMA.Spring(0.08, { stiffness: 120, damping: 20 });
const badgeSp = new FORMA.Spring(1, { stiffness: 320, damping: 15 });
const cardScaleSp = new FORMA.Spring(1, { stiffness: 280, damping: 22 });
let wasDone = false;

function scrubFromEvent(e) {
  const r = segsWrap.getBoundingClientRect();
  const ratio = FORMA.clamp((e.clientX - r.left) / r.width, 0.03, 1);
  progSp.set(ratio);
}

function buildSegments(count) {
  totalLessons = count;
  segsWrap.style.gridTemplateColumns = 'repeat(' + count + ', 1fr)';
  segsWrap.innerHTML = '';
  segFills = [];
  segCols = [];
  for (let i = 0; i < count; i++) {
    const col = document.createElement('div');
    col.className = 'cpp-seg-col';
    col.innerHTML = '<div class="cpp-seg-track"><div class="cpp-seg-fill"></div></div><span class="cpp-seg-num">0' + (i + 1) + '</span>';
    col.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      idle.markInput();
      dragging = true;
      const nextP = (i + 1) / totalLessons;
      progSp.set(nextP);
      badgeSp.value = 0.86;
      badgeSp.target = 1;
      badgeSp.impulse(3.0);
    });
    segsWrap.appendChild(col);
    segCols.push(col);
    segFills.push(col.querySelector('.cpp-seg-fill'));
  }
}

function syncParams() {
  const n = Math.max(4, Math.min(8, Math.round(Number(FORMA.params.lessons) || 6)));
  if (n !== totalLessons || segFills.length !== n) buildSegments(n);
}
syncParams();
FORMA.onUpdate(syncParams);

card.addEventListener('pointerdown', (e) => {
  idle.markInput();
  dragging = true;
  cardScaleSp.set(0.992);
  const r = segsWrap.getBoundingClientRect();
  if (e.clientY >= r.top - 12 && e.clientY <= r.bottom + 16) {
    scrubFromEvent(e);
  } else {
    const next = progSp.target >= 0.99 ? 1 / totalLessons : Math.min(1, progSp.target + 1 / totalLessons);
    progSp.set(next);
  }
  badgeSp.value = 0.88;
  badgeSp.target = 1;
  badgeSp.impulse(2.8);
});
window.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  idle.markInput();
  scrubFromEvent(e);
});
window.addEventListener('pointerup', () => {
  dragging = false;
  cardScaleSp.set(1);
});

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const bounce = Number(FORMA.params.bounce) || 1.1;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (idle.idle) {
    const cycle = t % 4.8;
    let targetP;
    if (cycle < 3.4) {
      targetP = FORMA.clamp(0.05 + (cycle / 3.4) * 0.95, 0, 1);
    } else if (cycle < 4.35) {
      targetP = 1;
    } else {
      targetP = 0.05;
    }
    progSp.set(targetP);
  }

  const p = FORMA.clamp(progSp.step(dt), 0, 1);
  const done = p >= 0.985;
  if (done && !wasDone) {
    badgeSp.value = 0.84;
    badgeSp.target = 1;
    badgeSp.impulse(3.6 * bounce);
  }
  wasDone = done;

  const bs = badgeSp.step(dt);
  const cs = cardScaleSp.step(dt);
  ratioEl.style.transform = 'scale(' + bs.toFixed(3) + ')';
  card.style.transform = 'scale(' + cs.toFixed(4) + ')';

  const glowX = w * 0.5 + (p - 0.5) * 260;
  const glowY = h * 0.5;
  const g = ctx.createRadialGradient(glowX, glowY, 10, glowX, glowY, 280);
  const isDark = FORMA.theme === 'dark';
  g.addColorStop(0, isDark ? 'rgba(56,189,248,0.14)' : 'rgba(37,99,235,0.065)');
  g.addColorStop(1, 'rgba(37,99,235,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  const scaled = p * totalLessons;
  const completedCount = done ? totalLessons : Math.floor(scaled + 0.02);
  const currentIdx = Math.min(totalLessons - 1, completedCount);

  for (let i = 0; i < totalLessons; i++) {
    const segP = FORMA.clamp(scaled - i, 0, 1);
    segFills[i].style.width = (segP * 100).toFixed(1) + '%';
    segCols[i].classList.toggle('is-active', segP > 0.04);
    segCols[i].classList.toggle('is-leading', segP > 0.08 && segP < 0.98);
  }

  ratioEl.textContent = completedCount + ' / ' + totalLessons;
  pctEl.textContent = Math.round(p * 100) + '%';
  pctEl.classList.toggle('is-done', done);
  if (done) {
    countEl.textContent = 'All ' + totalLessons + ' Lessons · Complete';
  } else {
    const num = String(currentIdx + 1).padStart(2, '0');
    countEl.textContent = 'Lesson ' + num + ' · ' + lessonNames[currentIdx % lessonNames.length];
  }
});
`,
  },

  // 375. Spaced Repetition Recall Bar
  {
    slug: 'motion-spaced-recall-pills',
    section: 'motion',
    group: 'lifestyle-iot',
    titleZh: '间隔重复难度反馈条',
    titleEn: 'Spaced Repetition Recall Bar',
    summaryZh: '暗黑玻璃质感四档间隔重复反馈条，发光钴蓝滑块在 Again / Hard / Good / Easy 间弹性滑移。',
    summaryEn: 'Dark obsidian four-grade spaced repetition pill dock with luminous spring-gliding blue glass selector.',
    tags: ['微交互', '暗黑质感', '暗色模式', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '滑块高亮色', labelEn: 'Selector Glow', type: 'color', defaultValue: '#2563eb' },
      { key: 'ease', labelZh: '记忆倍率', labelEn: 'Ease Factor', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1 },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Spring Stiffness', type: 'range', defaultValue: 220, min: 120, max: 420, step: 20 },
    ],
    designNotes: {
      intentZh: '以极简暗黑四格胶囊托盘聚焦记忆反馈决策，用高光玻璃滑块的物理位移建立明确的手感反馈。',
      intentEn: 'Focuses recall grading into a sleek dark four-slot dock with a glowing blue glass selector gliding smoothly between grades.',
      useCasesZh: ['闪卡背词与题库复习', '知识卡片记忆评估', '学习效率工具栏'],
      useCasesEn: ['Flashcard recall grading', 'Language SRS apps', 'Knowledge review decks'],
      engineeringZh: ['单弹簧水平位置驱动发光滑块与背光晕移动，点击任意档位立即回弹并按记忆倍率重算周期。'],
      engineeringEn: ['A single horizontal Spring drives both the glass pill and ambient glow while Ease live-scales review intervals.'],
    },
    html: `
<canvas class="srs-bg-canvas" id="srsCanvas"></canvas>
<div class="srs-dock" id="srsCard">
  <div class="srs-bar" id="srsBar">
    <div class="srs-glow" id="srsGlow"></div>
    <div class="srs-slider" id="srsSlider"><span class="srs-slider-cap"></span></div>
    <button class="srs-btn is-active" data-idx="0"><span class="srs-dash"></span><span class="srs-lbl">Again</span><span class="srs-sub"><span class="srs-dot"></span><span class="srs-int mono">1m</span></span></button>
    <button class="srs-btn" data-idx="1"><span class="srs-dash"></span><span class="srs-lbl">Hard</span><span class="srs-sub"><span class="srs-dot"></span><span class="srs-int mono">12h</span></span></button>
    <button class="srs-btn" data-idx="2"><span class="srs-dash"></span><span class="srs-lbl">Good</span><span class="srs-sub"><span class="srs-dot"></span><span class="srs-int mono">3d</span></span></button>
    <button class="srs-btn" data-idx="3"><span class="srs-dash"></span><span class="srs-lbl">Easy</span><span class="srs-sub"><span class="srs-dot"></span><span class="srs-int mono">7d</span></span></button>
  </div>
</div>`,
    css: `
body {
  background: #050608;
}
[data-theme="light"] body, body[data-theme="light"] {
  background: #f8f9fb;
}
.srs-bg-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.srs-dock {
  position: relative;
  z-index: 2;
  width: 484px;
  max-width: 92vw;
  padding: 16px 8px;
  user-select: none;
}
.srs-bar {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  padding: 10px;
  border-radius: 24px;
  background: linear-gradient(180deg, #121620, #090c12);
  border: 1px solid rgba(255,255,255,0.09);
  box-shadow: 0 28px 60px rgba(0,0,0,0.72), inset 0 1px 0 rgba(255,255,255,0.08);
}
[data-theme="light"] .srs-bar {
  background: linear-gradient(180deg, #f1f5f9, #e2e8f0);
  border-color: rgba(15,23,42,0.1);
  box-shadow: 0 18px 40px rgba(15,23,42,0.12);
}
.srs-glow {
  position: absolute;
  top: -22px;
  left: 10px;
  height: calc(100% + 44px);
  border-radius: 28px;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 88%, #38bdf8 12%) 0%, transparent 72%);
  opacity: 0.42;
  filter: blur(28px);
  pointer-events: none;
  will-change: transform;
}
.srs-slider {
  position: absolute;
  top: -7px;
  left: 10px;
  height: calc(100% + 14px);
  border-radius: 18px;
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 82%, #60a5fa 18%) 0%, color-mix(in srgb, var(--accent) 52%, #0e1f45 48%) 55%, rgba(10,20,44,0.92) 100%);
  border: 1.2px solid rgba(147,197,253,0.72);
  box-shadow: 0 16px 36px color-mix(in srgb, var(--accent) 44%, transparent), inset 0 1.5px 0 rgba(224,242,254,0.68), inset 0 -10px 22px rgba(2,6,23,0.45);
  pointer-events: none;
  will-change: transform;
}
.srs-slider-cap {
  position: absolute;
  top: 9px;
  left: 50%;
  width: 24px;
  height: 3px;
  border-radius: 99px;
  transform: translateX(-50%);
  background: rgba(255,255,255,0.88);
  box-shadow: 0 0 10px rgba(255,255,255,0.65);
}
.srs-btn {
  position: relative;
  z-index: 2;
  appearance: none;
  border: 1px solid rgba(255,255,255,0.045);
  background: rgba(255,255,255,0.02);
  padding: 20px 8px 18px;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 7px;
  cursor: pointer;
  color: #8b95a8;
  transition: color 180ms ease, border-color 180ms ease;
  will-change: transform;
}
[data-theme="light"] .srs-btn {
  color: #475569;
  border-color: rgba(15,23,42,0.06);
}
.srs-btn.is-active {
  color: #ffffff;
  border-color: transparent;
  background: transparent;
}
.srs-dash {
  width: 16px;
  height: 2px;
  border-radius: 99px;
  background: rgba(148,163,184,0.24);
  opacity: 0.7;
  transition: opacity 180ms ease;
}
.srs-btn.is-active .srs-dash {
  opacity: 0;
}
.srs-lbl {
  font-size: 16px;
  font-weight: 650;
  letter-spacing: -0.015em;
}
.srs-sub {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  opacity: 0.68;
}
.srs-btn.is-active .srs-sub {
  opacity: 0.96;
}
.srs-dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: currentColor;
  opacity: 0.75;
}
`,
    js: `
const canvas = document.getElementById('srsCanvas');
const ctx = canvas.getContext('2d');
const card = document.getElementById('srsCard');
const bar = document.getElementById('srsBar');
const slider = document.getElementById('srsSlider');
const glow = document.getElementById('srsGlow');
const btns = Array.from(bar.querySelectorAll('.srs-btn'));
const idle = FORMA.createIdleController(card, 2400);

let active = 0;
let dragging = false;
const posSp = new FORMA.Spring(0, { stiffness: 210, damping: 21 });
const btnSprings = btns.map(() => new FORMA.Spring(1, { stiffness: 360, damping: 18 }));

function formatInterval(idx) {
  const ease = Number(FORMA.params.ease) || 1;
  const bases = [1, 12, 3, 7];
  const units = ['m', 'h', 'd', 'd'];
  const val = Math.max(1, Math.round(bases[idx] * (idx === 0 ? 1 : ease)));
  return val + units[idx];
}

function updateLabels() {
  btns.forEach((b, i) => {
    b.querySelector('.srs-int').textContent = formatInterval(i);
  });
}

function select(idx) {
  const clamped = Math.max(0, Math.min(3, idx));
  active = clamped;
  posSp.set(clamped);
  btns.forEach((b, i) => b.classList.toggle('is-active', i === clamped));
  btnSprings[clamped].value = 0.92;
  btnSprings[clamped].target = 1;
  btnSprings[clamped].impulse(2.6);
}

function idxFromClientX(clientX) {
  const r = bar.getBoundingClientRect();
  const rel = FORMA.clamp((clientX - r.left) / r.width, 0, 0.999);
  return Math.floor(rel * 4);
}

btns.forEach((b, i) => {
  b.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    idle.markInput();
    dragging = true;
    select(i);
  });
  b.addEventListener('pointerenter', () => {
    idle.markInput();
    if (!dragging && i !== active) select(i);
  });
});

bar.addEventListener('pointerdown', (e) => {
  idle.markInput();
  dragging = true;
  select(idxFromClientX(e.clientX));
});
bar.addEventListener('pointermove', (e) => {
  if (dragging) return;
  idle.markInput();
  const next = idxFromClientX(e.clientX);
  if (next !== active) select(next);
});
window.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  idle.markInput();
  const next = idxFromClientX(e.clientX);
  if (next !== active) select(next);
});
window.addEventListener('pointerup', () => {
  dragging = false;
});

FORMA.onUpdate(() => {
  posSp.stiffness = Number(FORMA.params.stiffness) || 220;
  updateLabels();
});
updateLabels();

let lastStep = -1;
FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (idle.idle) {
    const step = Math.floor(t / 1.15);
    if (step !== lastStep) {
      lastStep = step;
      select(step % 4);
    }
  }
  const x = posSp.step(dt);
  const stretch = 1 + Math.min(0.16, Math.abs(posSp.velocity) * 0.028);
  const bw = (bar.clientWidth - 20 - 30) / 4;
  slider.style.width = bw.toFixed(1) + 'px';
  glow.style.width = bw.toFixed(1) + 'px';
  const tx = x * (bw + 10);
  slider.style.transform = 'translateX(' + tx.toFixed(2) + 'px) scaleX(' + stretch.toFixed(3) + ')';
  glow.style.transform = 'translateX(' + tx.toFixed(2) + 'px)';

  const barRect = bar.getBoundingClientRect();
  const gx = barRect.left + 10 + tx + bw * 0.5;
  const gy = barRect.top + barRect.height * 0.5;
  const isLight = FORMA.theme === 'light';
  const rad = ctx.createRadialGradient(gx, gy, 10, gx, gy, 240);
  rad.addColorStop(0, isLight ? 'rgba(37,99,235,0.16)' : 'rgba(37,99,235,0.28)');
  rad.addColorStop(0.5, isLight ? 'rgba(56,189,248,0.06)' : 'rgba(56,189,248,0.09)');
  rad.addColorStop(1, 'rgba(37,99,235,0)');
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, w, h);

  for (let i = 0; i < btns.length; i++) {
    const s = btnSprings[i].step(dt);
    btns[i].style.transform = 'scale(' + s.toFixed(3) + ')';
  }
});
`,
  },

  // 376. XP Level-Up Burst Bar
  {
    slug: 'motion-xp-level-up-bar',
    section: 'motion',
    group: 'lifestyle-iot',
    titleZh: '经验值满槽跃升胶囊',
    titleEn: 'XP Level-Up Burst Bar',
    summaryZh: '暗黑流光经验胶囊条，经验槽冲破 100% 瞬间触发圆形光环等级徽章脉冲与数字垂直滚轮跃升。',
    summaryEn: 'Dark luminous XP capsule surging to 100% with glowing comet tip, circular level crest burst, and vertical level digit roll.',
    tags: ['微交互', '暗黑质感', '暗色模式', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '能量条色', labelEn: 'XP Glow', type: 'color', defaultValue: '#3b82f6' },
      { key: 'startLevel', labelZh: '起始等级', labelEn: 'Base Level', type: 'range', defaultValue: 8, min: 1, max: 50, step: 1 },
      { key: 'xpGain', labelZh: '单次经验', labelEn: 'XP Gain', type: 'range', defaultValue: 1250, min: 400, max: 2500, step: 50 },
    ],
    designNotes: {
      intentZh: '以左侧双环发光等级徽章衔接极简光束经验槽，用垂直数字滚轮和流光彗头呈现克制而高爽感的升阶时刻。',
      intentEn: 'Pairs a concentric-ring level emblem with a sleek comet-tipped XP beam and vertical rolling digit odometer on level-up.',
      useCasesZh: ['游戏化学习等级跃升', '积分任务结算反馈', '社区成长体系勋章'],
      useCasesEn: ['Gamified learning level-up', 'Quest XP settlement', 'Loyalty tier progression'],
      engineeringZh: ['进度在 100% 保持短暂能量峰值并驱动垂直双数字滚轮平滑翻转至下一等级，再结转余量。'],
      engineeringEn: ['Holds peak surge at 100% while vertically rolling the dual-digit odometer before wrapping remainder XP.'],
    },
    html: `
<canvas class="xp-bg-canvas" id="xpCanvas"></canvas>
<div class="xp-wrap" id="xpCard">
  <div class="xp-ambient" id="xpAmbient"></div>
  <div class="xp-capsule">
    <div class="xp-emblem" id="xpBadge">
      <div class="xp-ring-outer"></div>
      <div class="xp-ring-inner" id="xpDiamond"></div>
      <div class="xp-lv-inner">
        <span class="xp-lv-lbl">LVL</span>
        <div class="xp-reel-mask">
          <div class="xp-reel" id="xpReel">
            <span class="xp-digit mono" id="xpCur">08</span>
            <span class="xp-digit mono" id="xpNext">09</span>
          </div>
        </div>
      </div>
    </div>
    <div class="xp-body">
      <div class="xp-meta">
        <div class="xp-meta-left">
          <span class="xp-surge">XP SURGE</span>
          <span class="xp-next-lvl mono" id="xpNextLbl">NEXT LVL 09</span>
        </div>
        <div class="xp-meta-right">
          <span class="xp-frac mono" id="xpSub">2750 / 5000 XP</span>
          <span class="xp-pct mono" id="xpPct">55%</span>
        </div>
      </div>
      <div class="xp-track" id="xpTrack">
        <div class="xp-fill" id="xpFill"><div class="xp-comet"></div></div>
        <div class="xp-flash" id="xpFlash"></div>
      </div>
    </div>
  </div>
</div>`,
    css: `
body {
  background: #040507;
}
[data-theme="light"] body, body[data-theme="light"] {
  background: #f8f9fb;
}
.xp-bg-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.xp-wrap {
  position: relative;
  z-index: 2;
  width: 540px;
  max-width: 92vw;
  padding: 20px 8px;
  cursor: pointer;
  user-select: none;
}
.xp-ambient {
  position: absolute;
  left: 20px;
  top: 50%;
  width: 480px;
  height: 190px;
  transform: translateY(-50%);
  background: radial-gradient(ellipse at 36% 52%, color-mix(in srgb, var(--accent) 82%, #38bdf8 18%) 0%, color-mix(in srgb, var(--accent) 30%, transparent) 44%, transparent 74%);
  opacity: 0.36;
  filter: blur(40px);
  pointer-events: none;
}
.xp-capsule {
  position: relative;
  display: flex;
  align-items: center;
  gap: 22px;
  height: 98px;
  padding: 0 32px 0 12px;
  border-radius: 99px;
  background: linear-gradient(180deg, #121722, #080b11);
  border: 1px solid rgba(255,255,255,0.1);
  box-shadow: 0 26px 58px rgba(0,0,0,0.72), inset 0 1px 0 rgba(255,255,255,0.08);
}
[data-theme="light"] .xp-capsule {
  background: linear-gradient(180deg, #182030, #0d121c);
}
.xp-emblem {
  position: relative;
  width: 82px;
  height: 82px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  will-change: transform;
}
.xp-ring-outer {
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  border: 1.5px solid color-mix(in srgb, var(--accent) 70%, #93c5fd 30%);
  box-shadow: 0 0 28px color-mix(in srgb, var(--accent) 55%, transparent), inset 0 0 14px color-mix(in srgb, var(--accent) 26%, transparent);
}
.xp-ring-inner {
  position: absolute;
  inset: 6px;
  border-radius: 50%;
  background: radial-gradient(circle at 50% 25%, #1c2c4a, #0a101d 75%);
  border: 1px solid rgba(186,230,253,0.34);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.24);
  will-change: transform;
}
.xp-lv-inner {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.xp-lv-lbl {
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: rgba(147,197,253,0.72);
  line-height: 1;
  margin-bottom: 3px;
}
.xp-reel-mask {
  height: 26px;
  width: 40px;
  overflow: hidden;
  position: relative;
}
.xp-reel {
  display: flex;
  flex-direction: column;
  will-change: transform;
}
.xp-digit {
  flex: 0 0 26px;
  height: 26px;
  line-height: 26px;
  font-size: 23px;
  font-weight: 800;
  color: #f8fafc;
  display: flex;
  align-items: center;
  justify-content: center;
}
.xp-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.xp-meta {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
}
.xp-meta-left, .xp-meta-right {
  display: flex;
  align-items: baseline;
  gap: 10px;
}
.xp-surge {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.11em;
  color: rgba(148,163,184,0.82);
}
.xp-next-lvl {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: #60a5fa;
}
.xp-frac {
  font-size: 11.5px;
  color: rgba(148,163,184,0.72);
}
.xp-pct {
  font-size: 16.5px;
  font-weight: 750;
  color: #f8fafc;
}
.xp-track {
  position: relative;
  height: 8px;
  border-radius: 99px;
  background: rgba(255,255,255,0.08);
  box-shadow: inset 0 1px 2px rgba(0,0,0,0.65);
}
.xp-fill {
  position: relative;
  height: 100%;
  width: 55%;
  border-radius: 99px;
  background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 78%, #1d4ed8), #38bdf8, #bae6fd);
  box-shadow: 0 0 22px var(--accent), 0 0 10px rgba(125,211,252,0.62);
}
.xp-comet {
  position: absolute;
  right: -7px;
  top: 50%;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  transform: translateY(-50%);
  background: radial-gradient(circle, #ffffff 0%, #bae6fd 38%, transparent 72%);
  box-shadow: 0 0 22px var(--accent), 0 0 12px rgba(186,230,253,0.8);
}
.xp-flash {
  position: absolute;
  inset: -2px;
  border-radius: 99px;
  background: #bfdbfe;
  opacity: 0;
  pointer-events: none;
}
`,
    js: `
const canvas = document.getElementById('xpCanvas');
const ctx = canvas.getContext('2d');
const card = document.getElementById('xpCard');
const badge = document.getElementById('xpBadge');
const diamond = document.getElementById('xpDiamond');
const reel = document.getElementById('xpReel');
const curEl = document.getElementById('xpCur');
const nextEl = document.getElementById('xpNext');
const nextLbl = document.getElementById('xpNextLbl');
const subEl = document.getElementById('xpSub');
const pctEl = document.getElementById('xpPct');
const track = document.getElementById('xpTrack');
const fill = document.getElementById('xpFill');
const flash = document.getElementById('xpFlash');
const ambient = document.getElementById('xpAmbient');
const idle = FORMA.createIdleController(card, 2600);

const MAX_XP = 5000;
const pad2 = (n) => String(n).padStart(2, '0');

let baseLevel = Math.round(Number(FORMA.params.startLevel) || 8);
let level = baseLevel;
let manualXp = 2100;
let rollProgress = 0;
let flashVal = 0;
let dragging = false;

const sparks = [];
function spawnSparks(x, y, count) {
  for (let i = 0; i < count; i++) {
    const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const sp = 50 + Math.random() * 110;
    sparks.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, r: 1.5 + Math.random() * 2 });
  }
}

const fillSp = new FORMA.Spring(0.36, { stiffness: 150, damping: 21 });
const badgeSp = new FORMA.Spring(1, { stiffness: 320, damping: 16 });
const rollSp = new FORMA.Spring(0, { stiffness: 200, damping: 22 });
let wrapTimer = 0;
let pendingXp = 0;

function syncLevelText(lv) {
  curEl.textContent = pad2(lv);
  nextEl.textContent = pad2(lv + 1);
  nextLbl.textContent = 'NEXT LVL ' + pad2(lv + 1);
}
syncLevelText(level);

FORMA.onUpdate(() => {
  baseLevel = Math.round(Number(FORMA.params.startLevel) || 8);
  level = baseLevel;
  syncLevelText(level);
});

card.addEventListener('pointerdown', (e) => {
  idle.markInput();
  dragging = true;
  if (rollSp.target > 0.5 && wrapTimer <= 0) {
    level += 1;
    syncLevelText(level);
    rollSp.snap(0);
  } else if (wrapTimer <= 0) {
    rollSp.snap(0);
  }
  const r = track.getBoundingClientRect();
  if (e.clientX >= r.left - 10) {
    const frac = FORMA.clamp((e.clientX - r.left) / r.width, 0.05, 1);
    manualXp = Math.round(frac * MAX_XP);
  } else {
    manualXp += Math.round(Number(FORMA.params.xpGain) || 1250);
  }
  if (manualXp >= MAX_XP * 0.98) {
    fillSp.set(1);
    pendingXp = Math.max(400, manualXp - MAX_XP);
    wrapTimer = 0.52;
    rollSp.snap(0);
    rollSp.set(1);
    badgeSp.value = 0.86;
    badgeSp.target = 1;
    badgeSp.impulse(4.4);
    flashVal = 1;
    const br = badge.getBoundingClientRect();
    spawnSparks(br.left + br.width * 0.5, br.top + br.height * 0.5, 14);
  } else {
    fillSp.set(manualXp / MAX_XP);
    badgeSp.value = 0.93;
    badgeSp.target = 1;
    badgeSp.impulse(2.2);
  }
});
window.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  idle.markInput();
  const r = track.getBoundingClientRect();
  const frac = FORMA.clamp((e.clientX - r.left) / r.width, 0.04, 1);
  manualXp = Math.round(frac * MAX_XP);
  fillSp.set(frac);
});
window.addEventListener('pointerup', () => {
  dragging = false;
});

let lastIdleCycle = -1;
let idleLeveled = false;

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (idle.idle) {
    const cycleLen = 4.0;
    const cyc = Math.floor(t / cycleLen);
    const ph = t % cycleLen;
    if (cyc !== lastIdleCycle) {
      lastIdleCycle = cyc;
      idleLeveled = false;
      level = baseLevel + (cyc % 2);
      syncLevelText(level);
      rollSp.snap(0);
      fillSp.snap(0.32);
    }
    if (ph < 1.65) {
      const pTarget = 0.34 + (ph / 1.65) * 0.66;
      fillSp.set(pTarget);
      rollSp.set(0);
    } else if (ph < 2.35) {
      fillSp.set(1.0);
      if (ph >= 1.72) {
        rollSp.set(1);
      }
      if (!idleLeveled && ph > 1.75) {
        idleLeveled = true;
        badgeSp.value = 0.86;
        badgeSp.target = 1;
        badgeSp.impulse(4.2);
        flashVal = 0.95;
        const br = badge.getBoundingClientRect();
        spawnSparks(br.left + br.width * 0.5, br.top + br.height * 0.5, 14);
      }
    } else {
      if (rollSp.target > 0.5) {
        level += 1;
        syncLevelText(level);
        rollSp.snap(0);
        fillSp.snap(0.04);
      }
      const pAfter = FORMA.clamp(((ph - 2.35) / 1.65) * 0.42, 0.04, 0.45);
      fillSp.set(pAfter);
    }
  } else if (wrapTimer > 0) {
    wrapTimer -= dt;
    if (wrapTimer <= 0) {
      level += 1;
      syncLevelText(level);
      rollSp.snap(0);
      manualXp = pendingXp;
      fillSp.snap(0.04);
      fillSp.set(manualXp / MAX_XP);
    }
  } else if (rollSp.target > 0 || Math.abs(rollSp.value) > 0.01) {
    if (rollSp.target >= 0.5 || rollSp.value >= 0.5) {
      level += 1;
      syncLevelText(level);
      rollSp.snap(0);
    } else {
      rollSp.set(0);
    }
  }

  const p = FORMA.clamp(fillSp.step(dt), 0, 1);
  const bs = badgeSp.step(dt);
  rollProgress = FORMA.clamp(rollSp.step(dt), 0, 1);
  flashVal = Math.max(0, flashVal - dt * 2.2);

  fill.style.width = (Math.max(2, p * 100)).toFixed(2) + '%';
  subEl.textContent = Math.round(p * MAX_XP) + ' / ' + MAX_XP + ' XP';
  pctEl.textContent = Math.round(p * 100) + '%';

  badge.style.transform = 'scale(' + bs.toFixed(3) + ')';
  diamond.style.transform = 'scale(' + (1 + flashVal * 0.06).toFixed(3) + ')';
  reel.style.transform = 'translateY(' + (-rollProgress * 26).toFixed(2) + 'px)';
  flash.style.opacity = (flashVal * 0.55).toFixed(3);
  ambient.style.opacity = (0.34 + flashVal * 0.34 + p * 0.16).toFixed(3);

  const tr = track.getBoundingClientRect();
  const cometX = tr.left + tr.width * p;
  const cometY = tr.top + tr.height * 0.5;
  const g = ctx.createRadialGradient(cometX, cometY, 8, cometX, cometY, 220);
  g.addColorStop(0, 'rgba(56,189,248,' + (0.2 + flashVal * 0.18).toFixed(3) + ')');
  g.addColorStop(0.5, 'rgba(37,99,235,0.08)');
  g.addColorStop(1, 'rgba(37,99,235,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  for (let i = sparks.length - 1; i >= 0; i--) {
    const s = sparks[i];
    s.x += s.vx * dt;
    s.y += s.vy * dt;
    s.vx *= 0.94;
    s.vy *= 0.94;
    s.life -= dt * 1.7;
    if (s.life <= 0) {
      sparks.splice(i, 1);
      continue;
    }
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r * s.life, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(186,230,253,' + (s.life * 0.85).toFixed(3) + ')';
    ctx.fill();
  }
});
`,
  },

  // 377. 3D Flashcard Flip Deck
  {
    slug: 'motion-flashcard-flip-deck',
    section: 'motion',
    group: 'lifestyle-iot',
    titleZh: '记忆闪卡立体翻面卡',
    titleEn: '3D Flashcard Flip Deck',
    summaryZh: '纯净白底 3D 透视物理闪卡，在「Spring Damping」概念题面与「e^(-k·dt) C2 smooth」公式解析面间立体翻转。',
    summaryEn: 'Crisp layered 3D study flashcard flipping smoothly between Spring Damping concept front and exponential decay formula back.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '题面标识色', labelEn: 'Deck Accent', type: 'color', defaultValue: '#2563eb' },
      { key: 'perspective', labelZh: '透视景深', labelEn: 'Perspective', type: 'range', defaultValue: 960, min: 560, max: 1400, step: 40 },
      { key: 'damping', labelZh: '翻转阻尼', labelEn: 'Flip Damping', type: 'range', defaultValue: 18, min: 10, max: 32, step: 1 },
    ],
    designNotes: {
      intentZh: '以真实纸卡的立体透视翻转和背叠卡片层次，让概念标题与数学曲线解析构成清晰的正反对照。',
      intentEn: 'Pairs a clean Concept front and Formula back with SVG physics curves, stacked deck silhouette, and 3D spring flip.',
      useCasesZh: ['语言单词与概念闪卡', '面试题自测卡组', '产品规格正反对比卡'],
      useCasesEn: ['Vocabulary flashcards', 'Interview prep decks', 'Front/back spec cards'],
      engineeringZh: ['单轴 rotateY Spring 驱动 3D 翻转与 Z 轴微浮，拖拽越过 90° 自动吸附至目标面。'],
      engineeringEn: ['A single rotateY Spring drives 3D perspective rotation and mid-flip Z-lift with 90° drag snap.'],
    },
    html: `
<canvas class="fc-bg-canvas" id="fcCanvas"></canvas>
<div class="fc-scene" id="fcScene">
  <div class="fc-back-ghost"></div>
  <div class="fc-card" id="fcCard">
    <div class="fc-face fc-front">
      <div class="fc-top">
        <span class="fc-pill"><span class="fc-pill-dot"></span>CONCEPT 04</span>
        <span class="fc-side">FRONT <span class="fc-dots">• • •</span></span>
      </div>
      <div class="fc-center">
        <div class="fc-title">Spring Damping</div>
        <div class="fc-sub">Frame-rate independent exponential decay</div>
        <svg class="fc-curve" viewBox="0 0 280 54" width="280" height="54">
          <defs>
            <linearGradient id="fcFrontArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.16" />
              <stop offset="100%" stop-color="var(--accent)" stop-opacity="0" />
            </linearGradient>
          </defs>
          <path d="M12 42 C42 8, 68 48, 102 26 C136 10, 166 34, 206 27 C234 23, 250 26, 266 26 L266 50 L12 50 Z" fill="url(#fcFrontArea)" />
          <path d="M12 42 C42 8, 68 48, 102 26 C136 10, 166 34, 206 27 C234 23, 250 26, 266 26" fill="none" stroke="var(--accent)" stroke-width="2.1" stroke-linecap="round" />
          <circle cx="266" cy="26" r="3.6" fill="var(--accent)" />
        </svg>
      </div>
      <div class="fc-foot">
        <span class="fc-tag">MOTION PHYSICS</span>
        <span class="fc-flip-ico">↻</span>
      </div>
    </div>
    <div class="fc-face fc-back">
      <div class="fc-top">
        <span class="fc-pill fc-pill-formula">FORMULA</span>
        <span class="fc-side">BACK <span class="fc-dots">• •</span></span>
      </div>
      <div class="fc-center">
        <div class="fc-formula-box">
          <span class="fc-eq mono">e^(-k·dt)</span>
          <span class="fc-eq-sep">·</span>
          <span class="fc-eq-note">C2 smooth</span>
        </div>
        <svg class="fc-curve" viewBox="0 0 320 68" width="320" height="68">
          <defs>
            <linearGradient id="fcBackArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.18" />
              <stop offset="100%" stop-color="var(--accent)" stop-opacity="0" />
            </linearGradient>
          </defs>
          <line x1="8" y1="58" x2="312" y2="58" stroke="rgba(148,163,184,0.28)" stroke-width="1" />
          <path d="M10 56 C58 22, 118 14, 308 13 L308 58 L10 58 Z" fill="url(#fcBackArea)" />
          <path d="M10 56 C58 22, 118 14, 308 13" fill="none" stroke="var(--accent)" stroke-width="2.3" stroke-linecap="round" />
          <circle cx="132" cy="17" r="4" fill="var(--accent)" />
          <circle cx="132" cy="17" r="9" fill="var(--accent)" opacity="0.2" />
        </svg>
      </div>
      <div class="fc-foot">
        <span class="fc-tag"><span class="fc-tag-dash"></span>DECAY KERNEL</span>
        <span class="fc-flip-ico">↻</span>
      </div>
    </div>
  </div>
</div>`,
    css: `
body {
  background: #ffffff;
}
[data-theme="dark"] body, body[data-theme="dark"] {
  background: #050608;
}
.fc-bg-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.fc-scene {
  position: relative;
  z-index: 2;
  width: 420px;
  max-width: 90vw;
  height: 264px;
  perspective: 1050px;
  cursor: grab;
  touch-action: none;
  user-select: none;
}
.fc-scene:active { cursor: grabbing; }
.fc-back-ghost {
  position: absolute;
  inset: 0;
  border-radius: 26px;
  background: rgba(255,255,255,0.9);
  border: 1px solid rgba(15,23,42,0.06);
  box-shadow: 0 18px 36px rgba(15,23,42,0.055);
  transform: translateY(10px) scale(0.955);
  pointer-events: none;
}
[data-theme="dark"] .fc-back-ghost {
  background: rgba(20,24,33,0.68);
  border-color: rgba(255,255,255,0.08);
}
.fc-card {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  will-change: transform;
}
.fc-face {
  position: absolute;
  inset: 0;
  border-radius: 26px;
  padding: 22px 26px 20px;
  background: #ffffff;
  border: 1px solid rgba(15,23,42,0.075);
  box-shadow: 0 24px 48px rgba(15,23,42,0.085), 0 3px 10px rgba(15,23,42,0.04);
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
[data-theme="dark"] .fc-face {
  background: #141822;
  border-color: rgba(255,255,255,0.1);
  box-shadow: 0 28px 54px rgba(0,0,0,0.58);
}
.fc-back {
  transform: rotateY(180deg);
  border: 1px solid rgba(15,23,42,0.075);
  border-top: 3px solid color-mix(in srgb, var(--accent) 82%, #60a5fa);
  background: #ffffff;
  box-shadow: 0 24px 48px rgba(15,23,42,0.085), 0 3px 10px rgba(15,23,42,0.04);
}
[data-theme="dark"] .fc-back {
  background: linear-gradient(180deg, #161d2e, #101520);
}
.fc-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.fc-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
  padding: 5px 12px;
  border-radius: 99px;
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 10%, transparent);
}
.fc-pill-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--accent);
}
.fc-side {
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: #94a3b8;
}
.fc-dots {
  color: var(--accent);
  margin-left: 4px;
}
.fc-center {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
}
.fc-title {
  font-size: 25px;
  font-weight: 750;
  letter-spacing: -0.028em;
  color: #0f172a;
}
[data-theme="dark"] .fc-title { color: #f8fafc; }
.fc-sub {
  font-size: 13px;
  color: #64748b;
}
.fc-formula-box {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 14px 20px;
  border-radius: 15px;
  background: color-mix(in srgb, var(--accent) 6.5%, #f8fafc);
  border: 1px solid color-mix(in srgb, var(--accent) 16%, transparent);
}
[data-theme="dark"] .fc-formula-box {
  background: rgba(59,130,246,0.12);
}
.fc-eq {
  font-size: 18px;
  font-weight: 750;
  color: var(--accent);
}
.fc-eq-sep {
  color: #94a3b8;
  font-weight: 700;
}
.fc-eq-note {
  font-size: 15px;
  font-weight: 650;
  color: #0f172a;
}
[data-theme="dark"] .fc-eq-note { color: #f8fafc; }
.fc-curve {
  display: block;
  max-width: 100%;
}
.fc-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.fc-tag {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 10.5px;
  font-weight: 650;
  letter-spacing: 0.09em;
  color: #94a3b8;
}
.fc-tag-dash {
  width: 14px;
  height: 3.5px;
  border-radius: 99px;
  background: var(--accent);
}
.fc-flip-ico {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 1px solid color-mix(in srgb, var(--accent) 28%, transparent);
  color: var(--accent);
  font-size: 13px;
  display: flex;
  align-items: center;
  justify-content: center;
}
`,
    js: `
const canvas = document.getElementById('fcCanvas');
const ctx = canvas.getContext('2d');
const scene = document.getElementById('fcScene');
const card = document.getElementById('fcCard');
const idle = FORMA.createIdleController(scene, 2600);

const rotY = new FORMA.Spring(0, { stiffness: 240, damping: 21 });
const rotX = new FORMA.Spring(0, { stiffness: 200, damping: 20 });
const hoverYaw = new FORMA.Spring(0, { stiffness: 180, damping: 20 });
let flipped = false;
let dragging = false;
let startX = 0;
let baseDeg = 0;
let moved = false;
let dragFlipped = false;

function syncParams() {
  scene.style.perspective = (Number(FORMA.params.perspective) || 1050) + 'px';
  rotY.damping = Math.max(18, Number(FORMA.params.damping) || 21);
}
syncParams();
FORMA.onUpdate(syncParams);

scene.addEventListener('pointerdown', (e) => {
  idle.markInput();
  dragging = true;
  moved = false;
  dragFlipped = false;
  startX = e.clientX;
  baseDeg = flipped ? 180 : 0;
});
window.addEventListener('pointermove', (e) => {
  const r = scene.getBoundingClientRect();
  if (dragging) {
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 6) moved = true;
    if (!dragFlipped && Math.abs(dx) > 48) {
      dragFlipped = true;
      flipped = !flipped;
      rotY.set(flipped ? 180 : 0);
      hoverYaw.set(FORMA.clamp(dx * 0.08, -14, 14));
    } else if (!dragFlipped) {
      rotY.set(baseDeg + FORMA.clamp(dx * 0.42, -26, 26));
    } else {
      hoverYaw.set(FORMA.clamp((dx - (dx > 0 ? 48 : -48)) * 0.09, -12, 12));
    }
  } else if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
    const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const ny = ((e.clientY - r.top) / r.height - 0.5) * -10;
    rotX.set(ny);
    hoverYaw.set(nx * 10);
  }
});
window.addEventListener('pointerup', () => {
  if (!dragging) return;
  dragging = false;
  if (!moved && !dragFlipped) {
    flipped = !flipped;
  }
  rotY.set(flipped ? 180 : 0);
  hoverYaw.set(0);
});
scene.addEventListener('pointerleave', () => {
  rotX.set(0);
  hoverYaw.set(0);
});

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (idle.idle) {
    const ph = t % 4.6;
    flipped = ph >= 1.2 && ph < 3.45;
    rotY.set(flipped ? 180 : 0);
    rotX.set(Math.sin(t * 1.4) * 2.5);
    hoverYaw.set(0);
  }
  const ry = rotY.step(dt) + hoverYaw.step(dt);
  const rx = rotX.step(dt);
  const midFlip = Math.sin(FORMA.clamp(Math.abs(((ry % 180) + 180) % 180) / 180, 0, 1) * Math.PI);
  const lift = midFlip * 20;
  card.style.transform = 'translateZ(' + lift.toFixed(1) + 'px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';

  const cx = w * 0.5;
  const cy = h * 0.5;
  const isDark = FORMA.theme === 'dark';
  const rad = ctx.createRadialGradient(cx, cy + 20, 20, cx, cy + 20, 280);
  rad.addColorStop(0, isDark ? 'rgba(59,130,246,' + (0.14 + midFlip * 0.1).toFixed(3) + ')' : 'rgba(37,99,235,' + (0.045 + midFlip * 0.05).toFixed(3) + ')');
  rad.addColorStop(1, 'rgba(37,99,235,0)');
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, w, h);
});
`,
  },

  // 378. Quiz Option Check Feedback
  {
    slug: 'motion-quiz-option-check',
    section: 'motion',
    group: 'lifestyle-iot',
    titleZh: '单选题选项校验反馈卡',
    titleEn: 'Quiz Option Check Feedback',
    summaryZh: '暗黑三行缓动曲线单选校验卡，选中正确项平滑点亮钴蓝玻璃边框与勾号，选错触发柔和弹簧轻抖。',
    summaryEn: 'Dark three-option easing quiz card lighting up a luminous blue verified state with checkmark or damped error shake.',
    tags: ['微交互', '暗黑质感', '暗色模式', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '正确高亮色', labelEn: 'Verified Accent', type: 'color', defaultValue: '#3b82f6' },
      { key: 'shakeAmp', labelZh: '错误抖幅', labelEn: 'Shake Amplitude', type: 'range', defaultValue: 9, min: 4, max: 16, step: 1 },
      { key: 'correctIndex', labelZh: '正确选项', labelEn: 'Correct Option', type: 'select', defaultValue: '1', options: [{ value: '0', labelZh: '选项 A', labelEn: 'Option A' }, { value: '1', labelZh: '选项 B', labelEn: 'Option B' }, { value: '2', labelZh: '选项 C', labelEn: 'Option C' }] },
    ],
    designNotes: {
      intentZh: '以暗黑石板材质与缓动曲线图示区分三枚选项，正确时点亮发光蓝框与 VERIFIED 状态，错误时施加瞬时阻尼抖动。',
      intentEn: 'Pairs dark slate option rows with mini curve glyphs, lighting up a glowing verified blue highlight or damped error shake.',
      useCasesZh: ['互动测验题目行', '安全验证问答', '课堂实时投票校验'],
      useCasesEn: ['Interactive quiz rows', 'Knowledge check widgets', 'Onboarding comprehension checks'],
      engineeringZh: ['每行维护独立的 X 轴摇晃 Spring 与校验圆徽缩放 Spring，勾号采用 SVG 描边动画平滑绘出。'],
      engineeringEn: ['Per-row shake and badge Springs combine with SVG checkmark draw on selection.'],
    },
    html: `
<canvas class="qz-bg-canvas" id="qzCanvas"></canvas>
<div class="qz-wrap" id="qzCard">
  <div class="qz-ambient" id="qzAmbient"></div>
  <div class="qz-card">
    <div class="qz-head">
      <span class="qz-kicker"><span class="qz-kdot"></span>EASING CHECK</span>
      <span class="qz-status" id="qzStatus">SELECT ONE</span>
    </div>
    <div class="qz-q">Which curve keeps C2 continuity?</div>
    <div class="qz-list" id="qzList">
      <button class="qz-row" data-idx="0">
        <span class="qz-glyph"><svg viewBox="0 0 18 18" width="16" height="16"><line x1="3" y1="14" x2="15" y2="4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></span>
        <span class="qz-txt">A · Linear</span>
        <span class="qz-ico"><svg class="qz-check-svg" viewBox="0 0 16 16" width="12" height="12"><path d="M3.2 8.4 L6.6 11.6 L12.8 4.8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
      </button>
      <button class="qz-row" data-idx="1">
        <span class="qz-glyph"><svg viewBox="0 0 18 18" width="16" height="16"><path d="M3 14 C7 14, 11 4, 15 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></span>
        <span class="qz-txt">B · Quintic C2</span>
        <span class="qz-ico"><svg class="qz-check-svg" viewBox="0 0 16 16" width="12" height="12"><path d="M3.2 8.4 L6.6 11.6 L12.8 4.8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
      </button>
      <button class="qz-row" data-idx="2">
        <span class="qz-glyph"><svg viewBox="0 0 18 18" width="16" height="16"><path d="M3 14 H9 V4 H15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        <span class="qz-txt">C · Step</span>
        <span class="qz-ico"><svg class="qz-check-svg" viewBox="0 0 16 16" width="12" height="12"><path d="M3.2 8.4 L6.6 11.6 L12.8 4.8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
      </button>
    </div>
  </div>
</div>`,
    css: `
body {
  background: #050608;
}
[data-theme="light"] body, body[data-theme="light"] {
  background: #f8f9fb;
}
.qz-bg-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.qz-wrap {
  position: relative;
  z-index: 2;
  width: 452px;
  max-width: 92vw;
  padding: 12px;
  user-select: none;
}
.qz-ambient {
  position: absolute;
  left: 50%;
  bottom: 0;
  width: 290px;
  height: 110px;
  transform: translateX(-50%);
  background: radial-gradient(ellipse, var(--accent) 0%, transparent 72%);
  opacity: 0;
  filter: blur(32px);
  pointer-events: none;
  transition: opacity 280ms ease;
}
.qz-card {
  position: relative;
  border-radius: 24px;
  padding: 24px 24px 22px;
  background: linear-gradient(180deg, #131823, #0a0d14);
  border: 1px solid rgba(255,255,255,0.09);
  box-shadow: 0 28px 60px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.07);
}
[data-theme="light"] .qz-card {
  background: #ffffff;
  border-color: rgba(15,23,42,0.09);
  box-shadow: 0 20px 44px rgba(15,23,42,0.1);
}
.qz-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}
.qz-kicker {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.11em;
  color: #7c899e;
}
.qz-kdot {
  width: 5.5px;
  height: 5.5px;
  border-radius: 50%;
  background: var(--accent);
}
.qz-status {
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.09em;
  color: #64748b;
  transition: color 200ms ease;
}
.qz-status.is-verified {
  color: #60a5fa;
}
.qz-q {
  font-size: 17px;
  font-weight: 650;
  color: #f1f5f9;
  letter-spacing: -0.018em;
  margin-bottom: 18px;
}
[data-theme="light"] .qz-q {
  color: #0f172a;
}
.qz-list {
  display: flex;
  flex-direction: column;
  gap: 11px;
}
.qz-row {
  appearance: none;
  width: 100%;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 13.5px 16px;
  border-radius: 15px;
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.068);
  color: #94a3b8;
  cursor: pointer;
  text-align: left;
  will-change: transform;
  transition: background-color 200ms ease, border-color 200ms ease, color 200ms ease, box-shadow 200ms ease, opacity 200ms ease;
}
.qz-row:hover {
  background: rgba(255,255,255,0.06);
  border-color: rgba(147,197,253,0.32);
  color: #e2e8f0;
}
[data-theme="light"] .qz-row {
  background: #f8fafc;
  border-color: rgba(15,23,42,0.08);
  color: #475569;
}
.qz-row.is-dimmed {
  opacity: 0.54;
}
.qz-row.is-right {
  opacity: 1;
  color: #ffffff;
  background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 20%, rgba(15,23,42,0.94)), color-mix(in srgb, var(--accent) 11%, rgba(13,18,30,0.92)));
  border-color: color-mix(in srgb, var(--accent) 72%, #93c5fd 28%);
  box-shadow: 0 8px 24px color-mix(in srgb, var(--accent) 28%, transparent), inset 0 1px 0 rgba(191,219,254,0.24);
}
[data-theme="light"] .qz-row.is-right {
  color: #0f172a;
  background: color-mix(in srgb, var(--accent) 12%, #ffffff);
}
.qz-row.is-wrong {
  opacity: 1;
  color: #fecaca;
  background: rgba(239,68,68,0.16);
  border-color: rgba(248,113,113,0.72);
}
.qz-glyph {
  width: 30px;
  height: 30px;
  border-radius: 9px;
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.085);
  color: #94a3b8;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 200ms ease, border-color 200ms ease, background-color 200ms ease;
}
.qz-row.is-right .qz-glyph {
  color: #93c5fd;
  background: color-mix(in srgb, var(--accent) 26%, transparent);
  border-color: color-mix(in srgb, var(--accent) 58%, transparent);
}
.qz-txt {
  flex: 1;
  font-size: 14.5px;
  font-weight: 550;
}
.qz-ico {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 1.5px solid rgba(148,163,184,0.34);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  will-change: transform;
  transition: background-color 200ms ease, border-color 200ms ease, box-shadow 200ms ease;
}
.qz-check-svg {
  opacity: 0;
  transform: scale(0.5);
  transition: opacity 180ms ease, transform 240ms cubic-bezier(0.34, 1.56, 0.64, 1);
}
.qz-row.is-right .qz-ico {
  background: var(--accent);
  border-color: #93c5fd;
  box-shadow: 0 0 14px color-mix(in srgb, var(--accent) 72%, transparent);
}
.qz-row.is-right .qz-check-svg {
  opacity: 1;
  transform: scale(1);
}
.qz-row.is-wrong .qz-ico {
  background: #ef4444;
  border-color: #fca5a5;
}
`,
    js: `
const canvas = document.getElementById('qzCanvas');
const ctx = canvas.getContext('2d');
const card = document.getElementById('qzCard');
const ambient = document.getElementById('qzAmbient');
const statusEl = document.getElementById('qzStatus');
const rows = Array.from(document.querySelectorAll('.qz-row'));
const idle = FORMA.createIdleController(card, 2600);

const shakeSp = rows.map(() => new FORMA.Spring(0, { stiffness: 700, damping: 16 }));
const icoSp = rows.map(() => new FORMA.Spring(1, { stiffness: 360, damping: 16 }));
let glowMode = 0; // 0 none, 1 verified, -1 error
const glowSp = new FORMA.Spring(0, { stiffness: 120, damping: 18 });
let hoverY = 0;
let hoverActive = 0;

function clearStates() {
  rows.forEach((r) => r.classList.remove('is-right', 'is-wrong', 'is-dimmed'));
  statusEl.textContent = 'SELECT ONE';
  statusEl.classList.remove('is-verified');
  statusEl.style.color = '';
  ambient.style.opacity = '0';
  glowMode = 0;
  glowSp.set(0);
}

function pick(idx) {
  clearStates();
  const correct = Number(FORMA.params.correctIndex ?? 1);
  const amp = Number(FORMA.params.shakeAmp) || 9;
  const row = rows[idx];
  if (idx === correct) {
    rows.forEach((r, i) => {
      if (i === idx) r.classList.add('is-right');
      else r.classList.add('is-dimmed');
    });
    icoSp[idx].value = 0.55;
    icoSp[idx].target = 1;
    icoSp[idx].impulse(4.4);
    statusEl.textContent = 'VERIFIED';
    statusEl.classList.add('is-verified');
    ambient.style.opacity = '0.42';
    glowMode = 1;
    glowSp.set(1);
  } else {
    row.classList.add('is-wrong');
    shakeSp[idx].snap(0);
    shakeSp[idx].impulse(amp * 28);
    icoSp[idx].value = 0.72;
    icoSp[idx].target = 1;
    statusEl.textContent = 'TRY AGAIN';
    statusEl.style.color = '#f87171';
    ambient.style.opacity = '0';
    glowMode = -1;
    glowSp.set(0.8);
  }
}

rows.forEach((r, i) => {
  r.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    idle.markInput();
    pick(i);
  });
  r.addEventListener('pointerenter', () => {
    hoverActive = 1;
    const br = r.getBoundingClientRect();
    hoverY = br.top + br.height * 0.5;
  });
});
card.addEventListener('pointerleave', () => {
  hoverActive = 0;
});

let lastPicked = 0;
card.addEventListener('pointerdown', () => {
  idle.markInput();
  lastPicked = (lastPicked + 1) % 3;
  pick(lastPicked);
});

let lastPhase = -1;
FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (idle.idle) {
    const cyc = t % 4.8;
    const phase = cyc < 1.2 ? 0 : 1;
    if (phase !== lastPhase) {
      lastPhase = phase;
      const correct = Number(FORMA.params.correctIndex ?? 1);
      if (phase === 0) clearStates();
      else pick(correct);
    }
  }
  const gVal = FORMA.clamp(glowSp.step(dt), 0, 1);
  const cx = w * 0.5;
  const cy = hoverActive ? hoverY : h * 0.5 + 16;
  const rad = ctx.createRadialGradient(cx, cy, 12, cx, cy, 260);
  if (glowMode === -1) {
    rad.addColorStop(0, 'rgba(239,68,68,' + (0.14 * gVal).toFixed(3) + ')');
    rad.addColorStop(1, 'rgba(239,68,68,0)');
  } else {
    rad.addColorStop(0, 'rgba(59,130,246,' + (0.06 + 0.14 * gVal + 0.05 * hoverActive).toFixed(3) + ')');
    rad.addColorStop(1, 'rgba(59,130,246,0)');
  }
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, w, h);

  for (let i = 0; i < rows.length; i++) {
    const x = shakeSp[i].step(dt);
    const sc = icoSp[i].step(dt);
    rows[i].style.transform = 'translateX(' + x.toFixed(2) + 'px)';
    rows[i].querySelector('.qz-ico').style.transform = 'scale(' + sc.toFixed(3) + ')';
  }
});
`,
  },

  // 379. Top Navigation Heading Tape
  {
    slug: 'motion-compass-heading-bar',
    section: 'motion',
    group: 'lifestyle-iot',
    titleZh: '导航顶部方位角刻度带',
    titleEn: 'Top Navigation Heading Tape',
    summaryZh: '极简白底苹果风顶部方位角刻度带，悬浮航向胶囊与柔蓝中心光晕随 360° 刻度平滑滑移。',
    summaryEn: 'Clean Apple-style light heading ruler with floating degree pill, soft blue center reticle bloom, and inertial pan.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '航向指针色', labelEn: 'Reticle Color', type: 'color', defaultValue: '#2563eb' },
      { key: 'pxPerDeg', labelZh: '刻度密度', labelEn: 'Tick Spacing', type: 'range', defaultValue: 3.8, min: 2.6, max: 5.2, step: 0.2 },
      { key: 'damping', labelZh: '惯性阻尼', labelEn: 'Heading Damping', type: 'range', defaultValue: 20, min: 10, max: 34, step: 2 },
    ],
    designNotes: {
      intentZh: '以纯净白底悬浮胶囊配柔蓝中心准星，让 360° 循环航向刻度在极低视觉噪音中清晰可读。',
      intentEn: 'Pairs a floating degree badge and soft blue center bloom over a crisp 360° looping light ruler.',
      useCasesZh: ['户外徒步地图顶栏', 'AR 实景导航指针', '车载与步行导航顶栏'],
      useCasesEn: ['Trail map headers', 'AR wayfinding bars', 'Walking navigation HUDs'],
      engineeringZh: ['在 HiDPI Canvas 2D 上绘制 5° 循环刻度与蓝底北向徽标，叠加双端渐变淡出与弹簧惯性拖拽。'],
      engineeringEn: ['Draws looping 5° ticks and highlighted North badge on HiDPI Canvas with spring heading inertia.'],
    },
    html: `
<div class="chb-root" id="chbWrap">
  <div class="chb-pill" id="chbPill">
    <span class="chb-deg mono" id="chbDeg">304°</span>
    <span class="chb-cardinal" id="chbCard">NW</span>
  </div>
  <div class="chb-caret"></div>
  <div class="chb-tape-shell">
    <div class="chb-bloom"></div>
    <div class="chb-tape-box">
      <canvas id="chbCanvas" width="472" height="76"></canvas>
      <div class="chb-needle"></div>
    </div>
  </div>
</div>`,
    css: `
body {
  background: #f8f9fb;
}
[data-theme="dark"] body, body[data-theme="dark"] {
  background: #050608;
}
.chb-root {
  position: relative;
  width: 472px;
  max-width: 92vw;
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: grab;
  touch-action: none;
  user-select: none;
}
.chb-root:active { cursor: grabbing; }
.chb-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 14px 7px 16px;
  border-radius: 99px;
  background: #ffffff;
  border: 1px solid rgba(15,23,42,0.068);
  box-shadow: 0 10px 26px rgba(37,99,235,0.1), 0 2px 8px rgba(15,23,42,0.05);
  margin-bottom: 5px;
  will-change: transform;
}
[data-theme="dark"] .chb-pill {
  background: #161b26;
  border-color: rgba(255,255,255,0.1);
  box-shadow: 0 12px 28px rgba(0,0,0,0.48);
}
.chb-deg {
  font-size: 16px;
  font-weight: 750;
  letter-spacing: -0.02em;
  color: #0f172a;
}
[data-theme="dark"] .chb-deg { color: #f8fafc; }
.chb-cardinal {
  font-size: 11.5px;
  font-weight: 750;
  letter-spacing: 0.05em;
  padding: 2.5px 8px;
  border-radius: 7px;
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 12%, transparent);
}
.chb-caret {
  width: 0;
  height: 0;
  border-left: 5.5px solid transparent;
  border-right: 5.5px solid transparent;
  border-top: 6.5px solid var(--accent);
  margin-bottom: -2px;
  position: relative;
  z-index: 3;
}
.chb-tape-shell {
  position: relative;
  width: 100%;
  height: 76px;
  border-radius: 22px;
  background: #ffffff;
  border: 1px solid rgba(15,23,42,0.068);
  box-shadow: 0 20px 44px rgba(15,23,42,0.075), 0 3px 8px rgba(15,23,42,0.035);
  overflow: hidden;
}
[data-theme="dark"] .chb-tape-shell {
  background: #131722;
  border-color: rgba(255,255,255,0.1);
  box-shadow: 0 22px 46px rgba(0,0,0,0.52);
}
.chb-bloom {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 136px;
  height: 96px;
  transform: translate(-50%, -50%);
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 26%, transparent) 0%, transparent 72%);
  pointer-events: none;
}
.chb-tape-box {
  position: relative;
  width: 100%;
  height: 100%;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
}
#chbCanvas {
  width: 100%;
  height: 100%;
  display: block;
}
.chb-needle {
  position: absolute;
  top: 8px;
  bottom: 32px;
  left: 50%;
  width: 2px;
  margin-left: -1px;
  background: var(--accent);
  border-radius: 99px;
  box-shadow: 0 0 8px color-mix(in srgb, var(--accent) 55%, transparent);
}
`,
    js: `
const wrap = document.getElementById('chbWrap');
const pill = document.getElementById('chbPill');
const canvas = document.getElementById('chbCanvas');
const ctx = canvas.getContext('2d');
const degEl = document.getElementById('chbDeg');
const cardEl = document.getElementById('chbCard');
const idle = FORMA.createIdleController(wrap, 2400);

const dpr = Math.min(window.devicePixelRatio || 1, 2);
const W = 472;
const H = 76;
canvas.width = W * dpr;
canvas.height = H * dpr;
ctx.scale(dpr, dpr);

const hdgSp = new FORMA.Spring(304, { stiffness: 115, damping: 20 });
const pillSp = new FORMA.Spring(0, { stiffness: 260, damping: 22 });
let dragging = false;
let lastX = 0;

const labels = { 0: 'N', 90: 'E', 180: 'S', 270: 'W' };
const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];

FORMA.onUpdate(() => {
  hdgSp.damping = Number(FORMA.params.damping) || 20;
});

wrap.addEventListener('pointerdown', (e) => {
  idle.markInput();
  dragging = true;
  lastX = e.clientX;
  pillSp.set(-2);
});
wrap.addEventListener('pointerenter', () => pillSp.set(-1.5));
wrap.addEventListener('pointerleave', () => {
  if (!dragging) pillSp.set(0);
});
window.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  idle.markInput();
  const dx = e.clientX - lastX;
  lastX = e.clientX;
  const pxPerDeg = Number(FORMA.params.pxPerDeg) || 3.8;
  hdgSp.set(hdgSp.target - dx / pxPerDeg);
});
window.addEventListener('pointerup', () => {
  dragging = false;
  pillSp.set(0);
});

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const cyc = (t % 5.6) / 5.6;
    const sweep = 300 + Math.sin(cyc * Math.PI * 2) * 58;
    hdgSp.set(sweep);
  }
  const hdg = hdgSp.step(dt);
  const py = pillSp.step(dt);
  pill.style.transform = 'translateY(' + py.toFixed(2) + 'px)';

  const norm = ((hdg % 360) + 360) % 360;
  degEl.textContent = String(Math.round(norm) % 360).padStart(3, '0') + '°';
  cardEl.textContent = dirs[Math.round(norm / 45) % 8];

  const pxPerDeg = Number(FORMA.params.pxPerDeg) || 3.8;
  const isDark = FORMA.theme === 'dark';
  const accent = FORMA.params.accent || '#2563eb';

  ctx.clearRect(0, 0, W, H);
  const center = W / 2;
  const halfSpan = Math.ceil(W / 2 / pxPerDeg) + 10;
  const startDeg = Math.floor((hdg - halfSpan) / 5) * 5;
  const endDeg = Math.ceil((hdg + halfSpan) / 5) * 5;

  ctx.textAlign = 'center';
  for (let d = startDeg; d <= endDeg; d += 5) {
    const x = center + (d - hdg) * pxPerDeg;
    const dist = Math.abs(x - center);
    const nearCenter = dist < 18;
    const mod = ((d % 360) + 360) % 360;
    const isCardinal = mod % 90 === 0;
    const isMajor = mod % 30 === 0;
    const isMid = mod % 15 === 0;

    ctx.beginPath();
    ctx.strokeStyle = nearCenter
      ? accent
      : (mod === 0 ? accent : isMajor
          ? (isDark ? 'rgba(226,232,240,0.72)' : 'rgba(51,65,85,0.68)')
          : (isDark ? 'rgba(148,163,184,0.3)' : 'rgba(148,163,184,0.48)'));
    ctx.lineWidth = isCardinal || isMajor ? 1.7 : 1.1;
    const topY = isCardinal || isMajor ? 14 : isMid ? 19 : 23;
    ctx.moveTo(x, topY);
    ctx.lineTo(x, 34);
    ctx.stroke();

    if (isCardinal) {
      if (mod === 0) {
        ctx.fillStyle = isDark ? 'rgba(59,130,246,0.24)' : 'rgba(37,99,235,0.12)';
        ctx.beginPath();
        ctx.roundRect(x - 13, 41, 26, 22, 7);
        ctx.fill();
        ctx.fillStyle = accent;
      } else {
        ctx.fillStyle = nearCenter ? accent : (isDark ? '#f1f5f9' : '#0f172a');
      }
      ctx.font = '700 13px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillText(labels[mod], x, 56.5);
    } else if (isMajor) {
      ctx.fillStyle = nearCenter ? accent : (isDark ? 'rgba(148,163,184,0.74)' : 'rgba(100,116,139,0.78)');
      ctx.font = (nearCenter ? '700' : '600') + ' 11.5px ui-monospace, SFMono-Regular, monospace';
      ctx.fillText(String(mod).padStart(3, '0'), x, 56);
    }
  }
});
`,
  },

  // 380. Trail Elevation Profile
  {
    slug: 'motion-elevation-profile',
    section: 'motion',
    group: 'lifestyle-iot',
    titleZh: '徒步海拔爬升剖面卡',
    titleEn: 'Trail Elevation Profile',
    summaryZh: '暗夜户外海拔爬升剖面卡，随徒步光点划过山脊实时点亮已行蓝弧并悬浮读出海拔与坡度。',
    summaryEn: 'Dark ridge telemetry card illuminating the completed elevation spline with floating altitude + grade callout.',
    tags: ['微交互', '暗黑质感', '暗色模式', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '山脊主色', labelEn: 'Ridge Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'peak', labelZh: '最高海拔', labelEn: 'Peak Altitude', type: 'range', defaultValue: 1460, min: 1000, max: 3200, step: 40, unit: 'm' },
      { key: 'distance', labelZh: '路线总长', labelEn: 'Trail Length', type: 'range', defaultValue: 16.4, min: 6, max: 30, step: 0.4, unit: 'km' },
    ],
    designNotes: {
      intentZh: '以暗黑地形仪表质感区分未行山脊与发光已行轨迹，用悬浮海拔坡度胶囊与底部滑轨构建直观的地形预判。',
      intentEn: 'Separates remaining trail from the luminous completed blue spline with a tracking elevation/grade callout and bottom scrub rail.',
      useCasesZh: ['徒步与越野跑路线卡', '骑行爬坡分段器', '国家公园步道导览'],
      useCasesEn: ['Hiking & trail running cards', 'Cycling climb profiles', 'Outdoor route planners'],
      engineeringZh: ['通过 SVG 裁切区域动态揭示已完成蓝弧，同步计算瞬时坡度导数并平滑移动悬浮读数胶囊。'],
      engineeringEn: ['Dynamically clips the active spline fill while computing local grade derivatives for the floating callout.'],
    },
    html: `
<canvas class="ep-bg-canvas" id="epCanvas"></canvas>
<div class="ep-card" id="epCard">
  <div class="ep-head">
    <div class="ep-title-col">
      <div class="ep-kicker"><span class="ep-kdot"></span>NORTH RIDGE</div>
      <div class="ep-sub mono" id="epSub">16.4 km · 680 m gain</div>
    </div>
    <div class="ep-dist-pill mono" id="epDist">2.8 km</div>
  </div>
  <div class="ep-chart" id="epChart">
    <div class="ep-callout" id="epCallout">
      <span class="ep-alt mono" id="epAlt">1,025m</span>
      <span class="ep-grade mono" id="epGrade">+7%</span>
    </div>
    <svg viewBox="0 0 420 162" width="100%" height="162">
      <defs>
        <linearGradient id="epAreaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.38" />
          <stop offset="100%" stop-color="var(--accent)" stop-opacity="0.01" />
        </linearGradient>
        <clipPath id="epActiveClip">
          <rect id="epClipRect" x="0" y="0" width="90" height="162" />
        </clipPath>
      </defs>
      <!-- Grid lines -->
      <line x1="8" y1="30" x2="366" y2="30" stroke="rgba(148,163,184,0.1)" stroke-width="1" />
      <line x1="8" y1="76" x2="366" y2="76" stroke="rgba(148,163,184,0.1)" stroke-width="1" />
      <line x1="8" y1="122" x2="366" y2="122" stroke="rgba(148,163,184,0.1)" stroke-width="1" />
      <text id="epYMax" x="414" y="34" text-anchor="end" fill="rgba(148,163,184,0.48)" font-size="10" font-family="ui-monospace,monospace">1,460m</text>
      <text id="epYMid" x="414" y="80" text-anchor="end" fill="rgba(148,163,184,0.48)" font-size="10" font-family="ui-monospace,monospace">1,120m</text>
      <text id="epYMin" x="414" y="126" text-anchor="end" fill="rgba(148,163,184,0.48)" font-size="10" font-family="ui-monospace,monospace">780m</text>

      <!-- Full ghost ridge -->
      <path id="epGhost" fill="none" stroke="rgba(148,163,184,0.28)" stroke-width="1.8" stroke-linecap="round" />
      <circle id="epPeakDot" cx="250" cy="34" r="2.6" fill="rgba(226,232,240,0.82)" />

      <!-- Active illuminated ridge -->
      <g clip-path="url(#epActiveClip)">
        <path id="epArea" fill="url(#epAreaGrad)" />
        <path id="epLine" fill="none" stroke="var(--accent)" stroke-width="2.8" stroke-linecap="round" />
      </g>

      <!-- Drop guide & scrub marker -->
      <line id="epGuide" x1="90" y1="88" x2="90" y2="142" stroke="var(--accent)" stroke-opacity="0.6" stroke-width="1.4" />
      <circle id="epHalo" cx="90" cy="88" r="14" fill="var(--accent)" opacity="0.3" />
      <circle id="epDot" cx="90" cy="88" r="4.5" fill="#ffffff" stroke="var(--accent)" stroke-width="2.5" />

      <!-- Bottom scrubber rail -->
      <line x1="8" y1="142" x2="366" y2="142" stroke="rgba(148,163,184,0.18)" stroke-width="2.4" stroke-linecap="round" />
      <line id="epRailFill" x1="8" y1="142" x2="90" y2="142" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round" />
      <circle id="epRailDot" cx="90" cy="142" r="3.8" fill="#e0f2fe" />
    </svg>
    <div class="ep-axis mono" id="epAxis">
      <span>0 km</span><span>6 km</span><span>12 km</span><span id="epAxisEnd">16.4 km</span>
    </div>
  </div>
</div>`,
    css: `
body {
  background: #040507;
}
[data-theme="light"] body, body[data-theme="light"] {
  background: #f8f9fb;
}
.ep-bg-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.ep-card {
  position: relative;
  z-index: 2;
  width: 492px;
  max-width: 92vw;
  border-radius: 24px;
  padding: 22px 24px 20px;
  background: linear-gradient(180deg, #111622, #090c13);
  border: 1px solid rgba(255,255,255,0.09);
  box-shadow: 0 28px 60px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.07);
  cursor: ew-resize;
  touch-action: none;
  user-select: none;
}
[data-theme="light"] .ep-card {
  background: #ffffff;
  border-color: rgba(15,23,42,0.09);
  box-shadow: 0 20px 44px rgba(15,23,42,0.1);
}
.ep-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 14px;
}
.ep-title-col {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.ep-kicker {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #f1f5f9;
}
[data-theme="light"] .ep-kicker { color: #0f172a; }
.ep-kdot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 10px var(--accent);
}
.ep-sub {
  font-size: 11px;
  color: rgba(148,163,184,0.7);
  padding-left: 13px;
}
.ep-dist-pill {
  padding: 5px 13px;
  border-radius: 99px;
  background: rgba(255,255,255,0.055);
  border: 1px solid rgba(255,255,255,0.11);
  font-size: 12px;
  font-weight: 650;
  color: #e2e8f0;
}
[data-theme="light"] .ep-dist-pill {
  background: #f1f5f9;
  border-color: rgba(15,23,42,0.08);
  color: #0f172a;
}
.ep-chart {
  position: relative;
  padding-top: 10px;
}
.ep-callout {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 3;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5px 10px 5px 13px;
  border-radius: 99px;
  background: rgba(14,21,36,0.94);
  border: 1px solid color-mix(in srgb, var(--accent) 46%, rgba(255,255,255,0.14));
  box-shadow: 0 10px 24px rgba(0,0,0,0.5);
  pointer-events: none;
  will-change: transform;
  white-space: nowrap;
}
[data-theme="light"] .ep-callout {
  background: #0f172a;
}
.ep-alt {
  font-size: 13px;
  font-weight: 750;
  color: #f8fafc;
}
.ep-grade {
  font-size: 11px;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 99px;
  color: #7dd3fc;
  background: rgba(56,189,248,0.18);
}
.ep-axis {
  display: flex;
  justify-content: space-between;
  padding: 4px 54px 0 8px;
  font-size: 10px;
  color: rgba(148,163,184,0.55);
}
`,
    js: `
const canvas = document.getElementById('epCanvas');
const ctx = canvas.getContext('2d');
const card = document.getElementById('epCard');
const chart = document.getElementById('epChart');
const ghost = document.getElementById('epGhost');
const area = document.getElementById('epArea');
const line = document.getElementById('epLine');
const clipRect = document.getElementById('epClipRect');
const peakDot = document.getElementById('epPeakDot');
const guide = document.getElementById('epGuide');
const halo = document.getElementById('epHalo');
const dot = document.getElementById('epDot');
const railFill = document.getElementById('epRailFill');
const railDot = document.getElementById('epRailDot');
const callout = document.getElementById('epCallout');
const altEl = document.getElementById('epAlt');
const gradeEl = document.getElementById('epGrade');
const distEl = document.getElementById('epDist');
const subEl = document.getElementById('epSub');
const yMaxEl = document.getElementById('epYMax');
const yMidEl = document.getElementById('epYMid');
const yMinEl = document.getElementById('epYMin');
const axisEnd = document.getElementById('epAxisEnd');
const idle = FORMA.createIdleController(card, 2400);

function sampleProfile(u) {
  return (
    0.1 +
    0.34 * Math.exp(-Math.pow((u - 0.22) / 0.13, 2)) +
    0.82 * Math.exp(-Math.pow((u - 0.67) / 0.2, 2)) +
    0.04 * Math.sin(u * 10)
  );
}

const X0 = 8;
const X1 = 366;
const SPAN = X1 - X0;
const BASE_Y = 132;
const TOP_H = 102;

let dLine = '';
let maxV = 0;
let maxU = 0.67;
for (let i = 0; i <= 80; i++) {
  const u = i / 80;
  const v = sampleProfile(u);
  if (v > maxV) { maxV = v; maxU = u; }
  const x = X0 + u * SPAN;
  const y = BASE_Y - v * TOP_H;
  dLine += (i === 0 ? 'M' : 'L') + x.toFixed(1) + ',' + y.toFixed(1) + ' ';
}
ghost.setAttribute('d', dLine.trim());
line.setAttribute('d', dLine.trim());
area.setAttribute('d', dLine.trim() + ' L' + X1 + ',142 L' + X0 + ',142 Z');
peakDot.setAttribute('cx', (X0 + maxU * SPAN).toFixed(1));
peakDot.setAttribute('cy', (BASE_Y - maxV * TOP_H).toFixed(1));

const posSp = new FORMA.Spring(0.18, { stiffness: 145, damping: 22 });

function syncMeta() {
  const peak = Number(FORMA.params.peak) || 1460;
  const baseAlt = Math.round(peak - 680);
  const midAlt = Math.round((peak + baseAlt) / 2);
  const totalDist = Number(FORMA.params.distance) || 16.4;
  yMaxEl.textContent = peak.toLocaleString('en-US') + 'm';
  yMidEl.textContent = midAlt.toLocaleString('en-US') + 'm';
  yMinEl.textContent = baseAlt.toLocaleString('en-US') + 'm';
  subEl.textContent = totalDist.toFixed(1) + ' km · 680 m gain';
  axisEnd.textContent = totalDist.toFixed(1) + ' km';
}
syncMeta();
FORMA.onUpdate(syncMeta);

function scrub(clientX) {
  const r = chart.getBoundingClientRect();
  const rel = (clientX - r.left) / (r.width * 0.87);
  posSp.set(FORMA.clamp(rel, 0.04, 0.96));
}

card.addEventListener('pointerdown', (e) => {
  idle.markInput();
  scrub(e.clientX);
});
card.addEventListener('pointermove', (e) => {
  idle.markInput();
  scrub(e.clientX);
});

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (idle.idle) {
    const ph = (t % 4.2) / 4.2;
    posSp.set(0.1 + ph * 0.82);
  }
  const u = FORMA.clamp(posSp.step(dt), 0.02, 0.98);
  const v = sampleProfile(u);
  const vNext = sampleProfile(Math.min(0.99, u + 0.015));
  const peak = Number(FORMA.params.peak) || 1460;
  const baseAlt = peak - 680;
  const totalDist = Number(FORMA.params.distance) || 16.4;
  const alt = Math.round(baseAlt + (v / maxV) * 680);
  const grade = Math.round(((vNext - v) / 0.015) * 6.4);

  const x = X0 + u * SPAN;
  const y = BASE_Y - v * TOP_H;

  clipRect.setAttribute('width', x.toFixed(1));
  guide.setAttribute('x1', x.toFixed(1));
  guide.setAttribute('x2', x.toFixed(1));
  guide.setAttribute('y1', y.toFixed(1));
  dot.setAttribute('cx', x.toFixed(1));
  dot.setAttribute('cy', y.toFixed(1));
  halo.setAttribute('cx', x.toFixed(1));
  halo.setAttribute('cy', y.toFixed(1));
  halo.setAttribute('r', (13 + Math.sin(t * 4.5) * 2.4).toFixed(1));
  railFill.setAttribute('x2', x.toFixed(1));
  railDot.setAttribute('cx', x.toFixed(1));

  altEl.textContent = alt.toLocaleString('en-US') + 'm';
  gradeEl.textContent = (grade >= 0 ? '+' : '') + grade + '%';
  distEl.textContent = (u * totalDist).toFixed(1) + ' km';

  const cw = chart.clientWidth || 444;
  const callX = FORMA.clamp((x / 420) * cw - 54, 6, cw - 134);
  const callY = Math.max(0, y - 40);
  callout.style.transform = 'translate(' + callX.toFixed(1) + 'px,' + callY.toFixed(1) + 'px)';

  const cr = chart.getBoundingClientRect();
  const gx = cr.left + (x / 420) * cr.width;
  const gy = cr.top + y;
  const rad = ctx.createRadialGradient(gx, gy, 10, gx, gy, 240);
  rad.addColorStop(0, 'rgba(56,189,248,0.2)');
  rad.addColorStop(0.5, 'rgba(37,99,235,0.06)');
  rad.addColorStop(1, 'rgba(37,99,235,0)');
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, w, h);
});
`,
  },

  // 381. UV Index Safety Spectrum
  {
    slug: 'motion-weather-uv-index',
    section: 'motion',
    group: 'lifestyle-iot',
    titleZh: '紫外线指数安全刻度条',
    titleEn: 'UV Index Safety Spectrum',
    summaryZh: '极简浅蓝渐变紫外线安全指数卡片，环状光点沿 0–11 刻度丝滑滑移并实时切换防护建议。',
    summaryEn: 'Clean Apple-style UV index card with icy-to-cobalt gradient spectrum, gliding ring pip, and live protection guidance.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'uvTarget', labelZh: '当前紫外线', labelEn: 'UV Index', type: 'range', defaultValue: 6.4, min: 0, max: 11, step: 0.5 },
      { key: 'damping', labelZh: '滑点阻尼', labelEn: 'Dot Damping', type: 'range', defaultValue: 20, min: 10, max: 34, step: 2 },
    ],
    designNotes: {
      intentZh: '以清透冰蓝至深钴蓝光谱梯度搭配双层读数与 0–11 完整刻度，清晰传达紫外线防护级别。',
      intentEn: 'Uses a refined ice-to-cobalt gradient bar and full 0–11 integer scale to express solar risk cleanly.',
      useCasesZh: ['天气详情子卡片', '户外防晒提醒微件', '智能手表表盘组件'],
      useCasesEn: ['Weather detail tiles', 'Sun protection widgets', 'Watch complications'],
      engineeringZh: ['滑动光环与小数徽章共用单弹簧位置，实时高亮最接近的整数刻度并更新防护提示。'],
      engineeringEn: ['Drives the ring indicator, decimal badge, active integer tick, and protection advice from one Spring.'],
    },
    html: `
<canvas class="uv-bg-canvas" id="uvCanvas"></canvas>
<div class="uv-card" id="uvCard">
  <div class="uv-head">
    <div class="uv-head-left">
      <svg class="uv-sun" viewBox="0 0 18 18" width="17" height="17">
        <circle cx="9" cy="9" r="3.4" fill="#3b82f6" />
        <g stroke="#3b82f6" stroke-width="1.5" stroke-linecap="round">
          <line x1="9" y1="1.8" x2="9" y2="3.5" /><line x1="9" y1="14.5" x2="9" y2="16.2" />
          <line x1="1.8" y1="9" x2="3.5" y2="9" /><line x1="14.5" y1="9" x2="16.2" y2="9" />
          <line x1="3.9" y1="3.9" x2="5.1" y2="5.1" /><line x1="12.9" y1="12.9" x2="14.1" y2="14.1" />
          <line x1="14.1" y1="3.9" x2="12.9" y2="5.1" /><line x1="5.1" y1="12.9" x2="3.9" y2="14.1" />
        </g>
      </svg>
      <span class="uv-kicker">UV Index</span>
      <span class="uv-sep">·</span>
      <span class="uv-head-val" id="uvHeadVal">3 Moderate</span>
    </div>
    <div class="uv-badge mono" id="uvBadge"><span class="uv-bdot"></span><span id="uvDec">2.7</span></div>
  </div>
  <div class="uv-mid">
    <span class="uv-num tabular" id="uvNum">3</span>
    <div class="uv-desc">
      <div class="uv-tier" id="uvTier">Moderate</div>
      <div class="uv-tip" id="uvTip">Sunscreen SPF 30+ advised</div>
    </div>
  </div>
  <div class="uv-bar-wrap" id="uvBar">
    <div class="uv-spectrum"></div>
    <div class="uv-dot" id="uvDot"><span class="uv-dot-core"></span></div>
  </div>
  <div class="uv-ticks mono" id="uvTicks"></div>
</div>`,
    css: `
body {
  background: #ffffff;
}
[data-theme="dark"] body, body[data-theme="dark"] {
  background: #050608;
}
.uv-bg-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.uv-card {
  position: relative;
  z-index: 2;
  width: 478px;
  max-width: 92vw;
  border-radius: 26px;
  padding: 24px 28px 22px;
  background: #ffffff;
  border: 1px solid rgba(15,23,42,0.068);
  box-shadow: 0 22px 52px rgba(15,23,42,0.075), 0 3px 10px rgba(15,23,42,0.035);
  cursor: ew-resize;
  touch-action: none;
  user-select: none;
}
[data-theme="dark"] .uv-card {
  background: #141822;
  border-color: rgba(255,255,255,0.1);
  box-shadow: 0 24px 52px rgba(0,0,0,0.58);
}
.uv-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}
.uv-head-left {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 14px;
}
.uv-kicker {
  color: #64748b;
  font-weight: 500;
}
.uv-sep {
  color: #94a3b8;
}
.uv-head-val {
  color: #0f172a;
  font-weight: 700;
}
[data-theme="dark"] .uv-head-val { color: #f8fafc; }
.uv-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  border-radius: 99px;
  background: rgba(37,99,235,0.08);
  border: 1px solid rgba(37,99,235,0.16);
  font-size: 13px;
  font-weight: 700;
  color: #2563eb;
}
.uv-bdot {
  width: 5.5px;
  height: 5.5px;
  border-radius: 50%;
  background: #3b82f6;
}
.uv-mid {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 20px;
}
.uv-num {
  font-size: 38px;
  font-weight: 750;
  line-height: 1;
  letter-spacing: -0.03em;
  color: #0f172a;
  min-width: 30px;
}
[data-theme="dark"] .uv-num { color: #f8fafc; }
.uv-desc {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.uv-tier {
  font-size: 14.5px;
  font-weight: 700;
  color: #2563eb;
}
.uv-tip {
  font-size: 13px;
  color: #64748b;
}
.uv-bar-wrap {
  position: relative;
  height: 24px;
  display: flex;
  align-items: center;
}
.uv-spectrum {
  width: 100%;
  height: 11px;
  border-radius: 99px;
  background: linear-gradient(90deg, #e0f2fe 0%, #bae6fd 22%, #60a5fa 50%, #2563eb 78%, #1d4ed8 100%);
  box-shadow: inset 0 1px 2px rgba(15,23,42,0.08);
}
.uv-dot {
  position: absolute;
  top: 50%;
  left: 0;
  width: 22px;
  height: 22px;
  margin-top: -11px;
  margin-left: -11px;
  border-radius: 50%;
  background: #ffffff;
  border: 3px solid #2563eb;
  box-shadow: 0 0 0 5px rgba(59,130,246,0.16), 0 4px 12px rgba(37,99,235,0.34);
  display: flex;
  align-items: center;
  justify-content: center;
  will-change: transform;
}
.uv-dot-core {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #2563eb;
}
.uv-ticks {
  margin-top: 10px;
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  color: #94a3b8;
}
.uv-ticks span.is-cur {
  color: #2563eb;
  font-weight: 750;
}
`,
    js: `
const canvas = document.getElementById('uvCanvas');
const ctx = canvas.getContext('2d');
const card = document.getElementById('uvCard');
const bar = document.getElementById('uvBar');
const dot = document.getElementById('uvDot');
const numEl = document.getElementById('uvNum');
const headVal = document.getElementById('uvHeadVal');
const decEl = document.getElementById('uvDec');
const tierEl = document.getElementById('uvTier');
const tipEl = document.getElementById('uvTip');
const ticksWrap = document.getElementById('uvTicks');
const idle = FORMA.createIdleController(card, 2500);

const tickEls = [];
for (let i = 0; i <= 11; i++) {
  const s = document.createElement('span');
  s.textContent = String(i);
  ticksWrap.appendChild(s);
  tickEls.push(s);
}

const uvSp = new FORMA.Spring(2.7, { stiffness: 140, damping: 20 });
let dragging = false;

FORMA.onUpdate(() => {
  uvSp.damping = Number(FORMA.params.damping) || 20;
  uvSp.set(Number(FORMA.params.uvTarget) || 6.4);
});

function setUvFromX(clientX) {
  const r = bar.getBoundingClientRect();
  const ratio = FORMA.clamp((clientX - r.left) / r.width, 0, 1);
  uvSp.set(ratio * 11);
}

card.addEventListener('pointerdown', (e) => {
  idle.markInput();
  dragging = true;
  setUvFromX(e.clientX);
});
window.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  idle.markInput();
  setUvFromX(e.clientX);
});
window.addEventListener('pointerup', () => { dragging = false; });

function classify(uv) {
  if (uv < 3) return { label: 'Low', tip: 'Minimal protection needed' };
  if (uv < 6) return { label: 'Moderate', tip: 'Sunscreen SPF 30+ advised' };
  if (uv < 8) return { label: 'High', tip: 'Seek shade during midday' };
  if (uv < 10.5) return { label: 'Very High', tip: 'Extra sun protection essential' };
  return { label: 'Extreme', tip: 'Avoid direct sun exposure' };
}

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (idle.idle) {
    const cyc = (t % 5.0) / 5.0;
    const sweep = 1.6 + Math.sin(cyc * Math.PI) * 8.4;
    uvSp.set(FORMA.clamp(sweep, 0.8, 10.5));
  }
  const uv = FORMA.clamp(uvSp.step(dt), 0, 11);
  const ratio = uv / 11;
  const info = classify(uv);
  const rounded = Math.round(uv);

  const bw = bar.clientWidth;
  dot.style.transform = 'translateX(' + (ratio * bw).toFixed(2) + 'px)';
  numEl.textContent = String(rounded);
  headVal.textContent = rounded + ' ' + info.label;
  decEl.textContent = uv.toFixed(1);
  tierEl.textContent = info.label;
  tipEl.textContent = info.tip;

  for (let i = 0; i < tickEls.length; i++) {
    tickEls[i].classList.toggle('is-cur', i === rounded);
  }

  const br = bar.getBoundingClientRect();
  const gx = br.left + ratio * br.width;
  const gy = br.top + br.height * 0.5;
  const isDark = FORMA.theme === 'dark';
  const g = ctx.createRadialGradient(gx, gy, 10, gx, gy, 240);
  g.addColorStop(0, isDark ? 'rgba(59,130,246,0.16)' : 'rgba(59,130,246,0.055)');
  g.addColorStop(1, 'rgba(59,130,246,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
});
`,
  },

  // 382. Rotary Parking Meter Dial
  {
    slug: 'motion-parking-meter-dial',
    section: 'motion',
    group: 'lifestyle-iot',
    titleZh: '停车时长倒计时圆盘卡',
    titleEn: 'Rotary Parking Meter Dial',
    summaryZh: '暗黑精密表盘停车计时旋钮，可沿 60 分钟刻度圆周旋转调节停放分钟数并实时点亮流光蓝弧。',
    summaryEn: 'Dark obsidian rotary parking dial with 60-minute bezel ticks, glowing cobalt arc, and orbiting metallic thumb knob.',
    tags: ['微交互', '暗黑质感', '暗色模式', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '计时弧色', labelEn: 'Dial Accent', type: 'color', defaultValue: '#3b82f6' },
      { key: 'rate', labelZh: '每小时费率', labelEn: 'Hourly Rate', type: 'range', defaultValue: 4.5, min: 1, max: 12, step: 0.5 },
      { key: 'minutes', labelZh: '默认分钟', labelEn: 'Preset Minutes', type: 'range', defaultValue: 45, min: 5, max: 60, step: 1, unit: 'm' },
    ],
    designNotes: {
      intentZh: '以精密机械表圈与中心数字读数呈现独立圆形停车计时器，拖拽外圈旋钮即可精准设定停放分钟数。',
      intentEn: 'Standalone precision circular bezel dial pairing a 60-minute tick ring, luminous blue arc, and orbiting thumb knob.',
      useCasesZh: ['智慧停车缴费计时器', '共享车位预约控件', '短时租借倒计时盘'],
      useCasesEn: ['Smart parking meter apps', 'EV bay timer controls', 'Short-term rental timers'],
      engineeringZh: ['通过 atan2 将指针坐标映射至 0–60 分钟表圈，弹簧同步驱动内弧描边与外圈旋钮位置。'],
      engineeringEn: ['Maps pointer angle via atan2 onto a 60-minute bezel, driving inner arc stroke and outer orbiting knob via Spring.'],
    },
    html: `
<canvas class="pm-bg-canvas" id="pmCanvas"></canvas>
<div class="pm-root" id="pmCard">
  <div class="pm-ambient"></div>
  <div class="pm-dial" id="pmDial">
    <svg viewBox="0 0 240 240" width="322" height="322">
      <defs>
        <radialGradient id="pmBezelGrad" cx="50%" cy="32%" r="68%">
          <stop offset="0%" stop-color="#171e2b" />
          <stop offset="100%" stop-color="#070a10" />
        </radialGradient>
        <linearGradient id="pmArcGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#bae6fd" />
          <stop offset="45%" stop-color="#60a5fa" />
          <stop offset="100%" stop-color="var(--accent)" />
        </linearGradient>
      </defs>
      <!-- Outer bezel body -->
      <circle cx="120" cy="120" r="108" fill="url(#pmBezelGrad)" stroke="rgba(147,197,253,0.18)" stroke-width="1.2" />
      <circle cx="120" cy="120" r="95" fill="none" stroke="rgba(148,163,184,0.14)" stroke-width="1" />
      <!-- 60 bezel ticks -->
      <g id="pmTicks"></g>
      <!-- Bezel quarter labels -->
      <text x="120" y="42" text-anchor="middle" fill="rgba(186,230,253,0.78)" font-size="8.5" font-weight="650" font-family="ui-monospace,monospace">60</text>
      <text x="200" y="123" text-anchor="middle" fill="rgba(186,230,253,0.78)" font-size="8.5" font-weight="650" font-family="ui-monospace,monospace">15</text>
      <text x="120" y="204" text-anchor="middle" fill="rgba(186,230,253,0.78)" font-size="8.5" font-weight="650" font-family="ui-monospace,monospace">30</text>
      <text x="40" y="123" text-anchor="middle" fill="rgba(186,230,253,0.78)" font-size="8.5" font-weight="650" font-family="ui-monospace,monospace">45</text>

      <!-- Recessed inner face & track -->
      <circle cx="120" cy="120" r="69" fill="#090d15" stroke="rgba(255,255,255,0.08)" stroke-width="1" />
      <circle cx="120" cy="120" r="58" fill="none" stroke="rgba(255,255,255,0.075)" stroke-width="6.5" />
      <circle id="pmArc" cx="120" cy="120" r="58" fill="none" stroke="url(#pmArcGrad)" stroke-width="6.5" stroke-linecap="round" stroke-dasharray="364.4" stroke-dashoffset="91" transform="rotate(-90 120 120)" style="filter:drop-shadow(0 0 12px rgba(96,165,250,0.88));" />

      <!-- Orbiting thumb knob on outer ring -->
      <g id="pmThumb" transform="translate(25 120)">
        <circle r="13" fill="rgba(59,130,246,0.26)" />
        <circle r="8.5" fill="#131c2e" stroke="#7dd3fc" stroke-width="1.7" />
        <circle r="2.6" fill="#ffffff" />
      </g>
    </svg>
    <div class="pm-center">
      <span class="pm-kicker"><span class="pm-kdot"></span>METER</span>
      <div class="pm-val-row"><span class="pm-time mono" id="pmTime">45</span><span class="pm-unit">min</span></div>
      <span class="pm-fee mono" id="pmFee">$3.38 · PAID</span>
    </div>
  </div>
</div>`,
    css: `
body {
  background: #050608;
}
[data-theme="light"] body, body[data-theme="light"] {
  background: #f8f9fb;
}
.pm-bg-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.pm-root {
  position: relative;
  z-index: 2;
  width: 344px;
  height: 344px;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
}
.pm-ambient {
  position: absolute;
  width: 332px;
  height: 332px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(96,165,250,0.48) 0%, color-mix(in srgb, var(--accent) 28%, transparent) 48%, transparent 74%);
  opacity: 0.34;
  filter: blur(36px);
  pointer-events: none;
}
.pm-dial {
  position: relative;
  width: 322px;
  height: 322px;
  cursor: grab;
  touch-action: none;
  filter: drop-shadow(0 28px 54px rgba(0,0,0,0.74));
  will-change: transform;
}
.pm-dial:active { cursor: grabbing; }
.pm-center {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  pointer-events: none;
}
.pm-kicker {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: rgba(148,163,184,0.76);
}
.pm-kdot {
  width: 4.5px;
  height: 4.5px;
  border-radius: 50%;
  background: var(--accent);
}
.pm-val-row {
  display: flex;
  align-items: baseline;
  gap: 4px;
}
.pm-time {
  font-size: 38px;
  font-weight: 750;
  letter-spacing: -0.03em;
  line-height: 1;
  color: #f8fafc;
}
.pm-unit {
  font-size: 13px;
  font-weight: 600;
  color: #60a5fa;
}
.pm-fee {
  font-size: 9.5px;
  letter-spacing: 0.08em;
  color: rgba(148,163,184,0.58);
  margin-top: 2px;
}
`,
    js: `
const canvas = document.getElementById('pmCanvas');
const ctx = canvas.getContext('2d');
const dial = document.getElementById('pmDial');
const ticksG = document.getElementById('pmTicks');
const arc = document.getElementById('pmArc');
const thumb = document.getElementById('pmThumb');
const timeEl = document.getElementById('pmTime');
const feeEl = document.getElementById('pmFee');
const idle = FORMA.createIdleController(document.getElementById('pmCard'), 2500);

const NS = 'http://www.w3.org/2000/svg';
for (let i = 0; i < 60; i++) {
  const ang = (i / 60) * Math.PI * 2 - Math.PI / 2;
  const quarter = i % 15 === 0;
  const five = i % 5 === 0;
  const r1 = quarter ? 92 : five ? 95 : 97;
  const r2 = 103;
  const l = document.createElementNS(NS, 'line');
  l.setAttribute('x1', (120 + Math.cos(ang) * r1).toFixed(1));
  l.setAttribute('y1', (120 + Math.sin(ang) * r1).toFixed(1));
  l.setAttribute('x2', (120 + Math.cos(ang) * r2).toFixed(1));
  l.setAttribute('y2', (120 + Math.sin(ang) * r2).toFixed(1));
  l.setAttribute('stroke', quarter ? 'rgba(125,211,252,0.95)' : five ? 'rgba(148,163,184,0.55)' : 'rgba(148,163,184,0.24)');
  l.setAttribute('stroke-width', quarter ? '1.8' : five ? '1.2' : '0.9');
  l.setAttribute('stroke-linecap', 'round');
  ticksG.appendChild(l);
}

const CIRC = 2 * Math.PI * 58;
const minSp = new FORMA.Spring(Number(FORMA.params.minutes) || 45, { stiffness: 170, damping: 22 });
const scaleSp = new FORMA.Spring(1, { stiffness: 280, damping: 22 });
let dragging = false;

FORMA.onUpdate(() => {
  minSp.set(Number(FORMA.params.minutes) || 45);
});

function updateFromPointer(e) {
  const r = dial.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;
  let ang = Math.atan2(e.clientY - cy, e.clientX - cx) + Math.PI / 2;
  if (ang < 0) ang += Math.PI * 2;
  const mins = FORMA.clamp((ang / (Math.PI * 2)) * 60, 2, 59);
  minSp.set(mins);
}

dial.addEventListener('pointerdown', (e) => {
  idle.markInput();
  dragging = true;
  scaleSp.set(0.985);
  updateFromPointer(e);
});
dial.addEventListener('pointerenter', () => scaleSp.set(1.015));
dial.addEventListener('pointerleave', () => { if (!dragging) scaleSp.set(1); });
window.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  idle.markInput();
  updateFromPointer(e);
});
window.addEventListener('pointerup', () => {
  dragging = false;
  scaleSp.set(1);
});

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (idle.idle) {
    const target = 38 + Math.sin(t * 1.15) * 11;
    minSp.set(FORMA.clamp(target, 15, 55));
  }

  const mins = FORMA.clamp(minSp.step(dt), 1, 60);
  const sc = scaleSp.step(dt);
  dial.style.transform = 'scale(' + sc.toFixed(4) + ')';

  const ratio = mins / 60;
  arc.setAttribute('stroke-dashoffset', (CIRC * (1 - ratio)).toFixed(2));
  const ang = ratio * Math.PI * 2 - Math.PI / 2;
  thumb.setAttribute('transform', 'translate(' + (120 + Math.cos(ang) * 95).toFixed(1) + ' ' + (120 + Math.sin(ang) * 95).toFixed(1) + ')');

  timeEl.textContent = String(Math.round(mins));
  const rate = Number(FORMA.params.rate) || 4.5;
  feeEl.textContent = '$' + ((mins / 60) * rate).toFixed(2) + ' · PAID';

  const dr = dial.getBoundingClientRect();
  const gx = dr.left + dr.width * 0.5 + Math.cos(ang) * 126;
  const gy = dr.top + dr.height * 0.5 + Math.sin(ang) * 126;
  const g = ctx.createRadialGradient(gx, gy, 8, gx, gy, 180);
  g.addColorStop(0, 'rgba(59,130,246,0.22)');
  g.addColorStop(1, 'rgba(59,130,246,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
});
`,
  },

  // 383. Minimalist Boarding Pass
  {
    slug: 'motion-boarding-pass-tear',
    section: 'motion',
    group: 'lifestyle-iot',
    titleZh: '极简电子登机牌航线卡',
    titleEn: 'Minimalist Boarding Pass',
    summaryZh: 'SFO -> NRT 上下两段式极简航空电子登机牌，客机沿蓝弧滑行，扫码蓝线掠过条码并可轻撕副票根。',
    summaryEn: 'Crisp two-part SFO -> NRT Apple Wallet boarding pass with gliding flight arc, laser barcode scan, and tactile tear-stub.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '航司主色', labelEn: 'Airline Accent', type: 'color', defaultValue: '#2563eb' },
      { key: 'flight', labelZh: '航班编号', labelEn: 'Flight Code', type: 'text', defaultValue: 'JL 005' },
      { key: 'tearTilt', labelZh: '撕离倾角', labelEn: 'Tear Angle', type: 'range', defaultValue: 4.5, min: 1, max: 10, step: 0.5 },
    ],
    designNotes: {
      intentZh: '致敬 Apple Wallet 电子登机牌留白美学，以上下双联齿孔票根结合实时航线弧与动态扫码条码。',
      intentEn: 'Pairs a minimalist top flight card and perforated bottom boarding stub with a gliding arc plane and barcode scan sweep.',
      useCasesZh: ['航旅电子登机牌', '演出门票核销卡', 'Apple Wallet 票券交互'],
      useCasesEn: ['Digital airline passes', 'Event ticket check-in', 'Wallet pass interactions'],
      engineeringZh: ['解析二次贝塞尔曲线驱动机头切线朝向，点击票卡时弹簧驱动下联票根沿齿孔微离与轻倾。'],
      engineeringEn: ['Animates plane tangent along a quadratic Bezier arc while a Spring detaches the perforated bottom stub on tap.'],
    },
    html: `
<canvas class="bp-bg-canvas" id="bpCanvas"></canvas>
<div class="bp-wrap" id="bpWrap">
  <div class="bp-main">
    <div class="bp-top">
      <span class="bp-route-pill"><span class="bp-pdot"></span>SFO → NRT · Gate B12</span>
      <span class="bp-flight mono" id="bpFlight">JL 005</span>
    </div>
    <div class="bp-route">
      <div class="bp-port">
        <div class="bp-code">SFO</div>
        <div class="bp-city">SAN FRANCISCO</div>
      </div>
      <div class="bp-arc-wrap">
        <svg viewBox="0 0 204 54" width="204" height="54">
          <defs>
            <linearGradient id="bpArcGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#93c5fd" stop-opacity="0.45" />
              <stop offset="100%" stop-color="var(--accent)" />
            </linearGradient>
            <radialGradient id="bpPlaneHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#60a5fa" stop-opacity="0.46" />
              <stop offset="100%" stop-color="#60a5fa" stop-opacity="0" />
            </radialGradient>
          </defs>
          <path d="M14 36 Q102 4 190 36" fill="none" stroke="rgba(148,163,184,0.28)" stroke-width="1.6" stroke-dasharray="3.5 3.5" />
          <path id="bpArcProg" d="M14 36 Q102 4 190 36" fill="none" stroke="url(#bpArcGrad)" stroke-width="2.4" stroke-linecap="round" />
          <circle cx="14" cy="36" r="3.2" fill="var(--accent)" />
          <circle cx="190" cy="36" r="3.2" fill="#cbd5e1" id="bpDestDot" />
          <g id="bpPlane" transform="translate(102 20)">
            <circle r="14" fill="url(#bpPlaneHalo)" />
            <path d="M10 0 L1.5 -2.4 L-3.4 -8.6 L-5.8 -8.6 L-2.9 -2 L-7.6 -1.5 L-9.6 -4 L-11 -4 L-9.8 0 L-11 4 L-9.6 4 L-7.6 1.5 L-2.9 2 L-5.8 8.6 L-3.4 8.6 L1.5 2.4 Z" fill="var(--accent)" />
          </g>
        </svg>
      </div>
      <div class="bp-port bp-right">
        <div class="bp-code">NRT</div>
        <div class="bp-city">TOKYO NARITA</div>
      </div>
    </div>
  </div>
  <div class="bp-perf">
    <span class="bp-notch-l"></span>
    <span class="bp-dashed"></span>
    <span class="bp-notch-r"></span>
  </div>
  <div class="bp-stub" id="bpStub">
    <div class="bp-grid mono">
      <div><span>BOARDING</span><strong>13:20</strong></div>
      <div><span>GATE</span><strong>B12</strong></div>
      <div><span>SEAT</span><strong>14A</strong></div>
    </div>
    <div class="bp-barcode-wrap">
      <div class="bp-barcode"></div>
      <div class="bp-scan" id="bpScan"></div>
    </div>
  </div>
</div>`,
    css: `
body {
  background: #ffffff;
}
[data-theme="dark"] body, body[data-theme="dark"] {
  background: #050608;
}
.bp-bg-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.bp-wrap {
  position: relative;
  z-index: 2;
  width: 468px;
  max-width: 92vw;
  cursor: pointer;
  user-select: none;
  filter: drop-shadow(0 22px 44px rgba(15,23,42,0.085)) drop-shadow(0 3px 8px rgba(15,23,42,0.035));
}
[data-theme="dark"] .bp-wrap {
  filter: drop-shadow(0 26px 48px rgba(0,0,0,0.62));
}
.bp-main {
  padding: 22px 26px 18px;
  background: #ffffff;
  border: 1px solid rgba(15,23,42,0.07);
  border-bottom: none;
  border-radius: 24px 24px 12px 12px;
}
[data-theme="dark"] .bp-main {
  background: #141822;
  border-color: rgba(255,255,255,0.09);
}
.bp-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
}
.bp-route-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 13px;
  border-radius: 99px;
  background: color-mix(in srgb, var(--accent) 10%, transparent);
  color: var(--accent);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.02em;
}
.bp-pdot {
  width: 5.5px;
  height: 5.5px;
  border-radius: 50%;
  background: var(--accent);
}
.bp-flight {
  padding: 4px 12px;
  border-radius: 99px;
  border: 1px solid rgba(15,23,42,0.09);
  background: #f8fafc;
  font-size: 12px;
  font-weight: 700;
  color: #475569;
}
[data-theme="dark"] .bp-flight {
  background: rgba(255,255,255,0.06);
  border-color: rgba(255,255,255,0.1);
  color: #cbd5e1;
}
.bp-route {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.bp-code {
  font-size: 26px;
  font-weight: 800;
  letter-spacing: -0.025em;
  line-height: 1.05;
  color: #0f172a;
}
[data-theme="dark"] .bp-code { color: #f8fafc; }
.bp-city {
  font-size: 9.5px;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: #94a3b8;
  margin-top: 3px;
}
.bp-right { text-align: right; }
.bp-arc-wrap {
  flex: 1;
  display: flex;
  justify-content: center;
}
.bp-perf {
  position: relative;
  height: 14px;
  background: #ffffff;
  border-left: 1px solid rgba(15,23,42,0.07);
  border-right: 1px solid rgba(15,23,42,0.07);
  display: flex;
  align-items: center;
  padding: 0 16px;
}
[data-theme="dark"] .bp-perf {
  background: #141822;
  border-color: rgba(255,255,255,0.09);
}
.bp-dashed {
  width: 100%;
  border-top: 1.2px dashed rgba(148,163,184,0.36);
}
.bp-notch-l, .bp-notch-r {
  position: absolute;
  top: 50%;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  margin-top: -7px;
  background: var(--stage-bg, #ffffff);
}
.bp-notch-l { left: -7px; }
.bp-notch-r { right: -7px; }
.bp-stub {
  padding: 16px 26px 20px;
  background: #ffffff;
  border: 1px solid rgba(15,23,42,0.07);
  border-top: none;
  border-radius: 12px 12px 24px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  transform-origin: left top;
  will-change: transform;
}
[data-theme="dark"] .bp-stub {
  background: #141822;
  border-color: rgba(255,255,255,0.09);
}
.bp-grid {
  display: flex;
  gap: 26px;
}
.bp-grid span {
  display: block;
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #94a3b8;
  margin-bottom: 3px;
}
.bp-grid strong {
  font-size: 15.5px;
  font-weight: 750;
  color: #0f172a;
}
[data-theme="dark"] .bp-grid strong { color: #f8fafc; }
.bp-barcode-wrap {
  position: relative;
  width: 94px;
  height: 34px;
  overflow: hidden;
  border-radius: 3px;
}
.bp-barcode {
  width: 100%;
  height: 100%;
  background: repeating-linear-gradient(
    90deg,
    #334155 0 2.5px,
    transparent 2.5px 5px,
    #1e293b 5px 7px,
    transparent 7px 10px,
    #475569 10px 13px,
    transparent 13px 16px
  );
  opacity: 0.85;
}
[data-theme="dark"] .bp-barcode {
  background: repeating-linear-gradient(
    90deg,
    #e2e8f0 0 2.5px,
    transparent 2.5px 5px,
    #e2e8f0 5px 6.5px,
    transparent 6.5px 10px,
    #e2e8f0 10px 13px,
    transparent 13px 16px
  );
}
.bp-scan {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 22px;
  background: linear-gradient(90deg, transparent, rgba(37,99,235,0.62), transparent);
  pointer-events: none;
  will-change: transform;
}
`,
    js: `
const canvas = document.getElementById('bpCanvas');
const ctx = canvas.getContext('2d');
const wrap = document.getElementById('bpWrap');
const stub = document.getElementById('bpStub');
const flightEl = document.getElementById('bpFlight');
const arcProg = document.getElementById('bpArcProg');
const plane = document.getElementById('bpPlane');
const destDot = document.getElementById('bpDestDot');
const scan = document.getElementById('bpScan');
const idle = FORMA.createIdleController(wrap, 2500);

const tearSp = new FORMA.Spring(0, { stiffness: 190, damping: 17 });
const flightSp = new FORMA.Spring(0.24, { stiffness: 130, damping: 20 });
let torn = false;
let dragging = false;
let startX = 0;
let startY = 0;

function syncParams() {
  flightEl.textContent = String(FORMA.params.flight || 'JL 005');
}
syncParams();
FORMA.onUpdate(syncParams);

wrap.addEventListener('pointerdown', (e) => {
  idle.markInput();
  dragging = true;
  startX = e.clientX;
  startY = e.clientY;
  torn = !torn;
  tearSp.set(torn ? 1.2 : 0.35);
  flightSp.set(torn ? 0.92 : 0.25);
});
window.addEventListener('pointermove', (e) => {
  const r = wrap.getBoundingClientRect();
  if (dragging) {
    idle.markInput();
    const dx = Math.abs(e.clientX - startX);
    const dy = Math.max(0, e.clientY - startY);
    const pull = FORMA.clamp(Math.hypot(dx * 0.85, dy) / 56, 0.35, 1.75);
    tearSp.set(pull);
    const relX = FORMA.clamp((e.clientX - r.left) / r.width, 0.08, 0.98);
    flightSp.set(relX);
  } else if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
    idle.markInput();
    const relX = FORMA.clamp((e.clientX - r.left) / r.width, 0.1, 0.95);
    flightSp.set(relX);
  }
});
window.addEventListener('pointerup', () => {
  if (!dragging) return;
  dragging = false;
  tearSp.set(torn ? 1.15 : 0);
});

function qPt(u) {
  const x0 = 14, y0 = 36, x1 = 102, y1 = 4, x2 = 190, y2 = 36;
  const mt = 1 - u;
  const x = mt * mt * x0 + 2 * mt * u * x1 + u * u * x2;
  const y = mt * mt * y0 + 2 * mt * u * y1 + u * u * y2;
  const dx = 2 * mt * (x1 - x0) + 2 * u * (x2 - x1);
  const dy = 2 * mt * (y1 - y0) + 2 * u * (y2 - y1);
  return { x, y, ang: (Math.atan2(dy, dx) * 180) / Math.PI };
}

function partialArc(u) {
  let d = '';
  for (let i = 0; i <= 28; i++) {
    const p = qPt((i / 28) * u);
    d += (i === 0 ? 'M' : 'L') + p.x.toFixed(1) + ',' + p.y.toFixed(1) + ' ';
  }
  return d.trim();
}

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (idle.idle) {
    const flightCycle = (t % 3.8) / 3.8;
    const uTarget = flightCycle < 0.78 ? FORMA.clamp(flightCycle / 0.78, 0.1, 1) : 1;
    flightSp.set(uTarget);
    tearSp.set(flightCycle > 0.85 ? 0.55 : 0);
  }

  const u = FORMA.clamp(flightSp.step(dt), 0.06, 1);
  arcProg.setAttribute('d', partialArc(u));
  const pt = qPt(u);
  plane.setAttribute('transform', 'translate(' + pt.x.toFixed(1) + ' ' + pt.y.toFixed(1) + ') rotate(' + pt.ang.toFixed(1) + ')');
  destDot.setAttribute('fill', u > 0.96 ? (FORMA.params.accent || '#2563eb') : '#cbd5e1');

  const scanP = (t * 0.65) % 1;
  scan.style.transform = 'translateX(' + (-22 + scanP * 116).toFixed(1) + 'px)';

  const p = tearSp.step(dt);
  const tilt = (Number(FORMA.params.tearTilt) || 4.5) * p;
  stub.style.transform = 'translateY(' + (p * 18).toFixed(2) + 'px) rotate(' + tilt.toFixed(2) + 'deg)';

  const isDark = FORMA.theme === 'dark';
  const rad = ctx.createRadialGradient(w * 0.5, h * 0.5, 16, w * 0.5, h * 0.5, 290);
  rad.addColorStop(0, isDark ? 'rgba(59,130,246,0.12)' : 'rgba(37,99,235,0.035)');
  rad.addColorStop(1, 'rgba(37,99,235,0)');
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, w, h);
});
`,
  },

  // 384. City-to-City Flight Route Arc
  {
    slug: 'motion-flight-route-arc',
    section: 'motion',
    group: 'lifestyle-iot',
    titleZh: '跨城航班飞行弧线卡',
    titleEn: 'City-to-City Flight Route Arc',
    summaryZh: '暗夜跨大西洋 LON -> NYC 雷达大圆弧航迹卡，客机沿发光曲率滑翔并悬停追踪剩余 ETA 与底部滑轨。',
    summaryEn: 'Dark radar globe card tracking LON -> NYC along a glowing great-circle arc with floating ETA pill and synced progress rail.',
    tags: ['微交互', '暗黑质感', '暗色模式', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '航迹辉光色', labelEn: 'Route Glow', type: 'color', defaultValue: '#38bdf8' },
      { key: 'totalMins', labelZh: '总航程(分)', labelEn: 'Flight Mins', type: 'range', defaultValue: 450, min: 120, max: 720, step: 15 },
      { key: 'arcLift', labelZh: '弧线曲率', labelEn: 'Arc Curvature', type: 'range', defaultValue: 80, min: 48, max: 104, step: 4 },
    ],
    designNotes: {
      intentZh: '致敬 Flighty 暗夜球面经纬网格与发光航迹美学，将跨洋航程、剩余 ETA 与底部进轨融为一体。',
      intentEn: 'Combines subtle spherical graticule lines, glowing Bezier trail, tracking ETA pill, and synced bottom scrubber.',
      useCasesZh: ['航班实时追踪卡片', '锁屏实时活动组件', '跨国物流航运状态'],
      useCasesEn: ['Live flight tracker cards', 'Lock screen Live Activities', 'Air freight tracking'],
      engineeringZh: ['解析二次贝塞尔曲线位置与切线角驱动客机朝向，悬浮 ETA 胶囊与底部滑点共享单弹簧进度。'],
      engineeringEn: ['Drives tangent-aligned aircraft, floating ETA badge, and bottom scrubber rail from one Spring progress value.'],
    },
    html: `
<canvas class="fra-bg-canvas" id="fraCanvas"></canvas>
<div class="fra-card" id="fraCard">
  <div class="fra-map" id="fraMap">
    <div class="fra-eta-pill mono" id="fraEta"><span class="fra-edot"></span><span id="fraEtaTxt">5h 51m</span></div>
    <svg viewBox="0 0 436 184" width="100%" height="184">
      <defs>
        <linearGradient id="fraGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.32" />
          <stop offset="72%" stop-color="var(--accent)" stop-opacity="0.96" />
          <stop offset="100%" stop-color="#e0f2fe" stop-opacity="1" />
        </linearGradient>
        <radialGradient id="fraHaloGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#bae6fd" stop-opacity="0.82" />
          <stop offset="45%" stop-color="#38bdf8" stop-opacity="0.32" />
          <stop offset="100%" stop-color="#38bdf8" stop-opacity="0" />
        </radialGradient>
      </defs>
      <!-- Subtle perspective globe graticule -->
      <g stroke="rgba(148,163,184,0.085)" stroke-width="1" fill="none">
        <path d="M28 42 Q218 18 408 42" />
        <path d="M18 84 Q218 60 418 84" />
        <path d="M14 128 Q218 106 422 128" />
        <path d="M86 20 Q68 94 52 166" />
        <path d="M152 14 Q142 94 134 168" />
        <path d="M218 12 L218 172" />
        <path d="M284 14 Q294 94 302 168" />
        <path d="M350 20 Q368 94 384 166" />
      </g>

      <!-- Route track & illuminated trail -->
      <path id="fraTrack" fill="none" stroke="rgba(148,163,184,0.24)" stroke-width="1.6" stroke-dasharray="3.5 4.5" />
      <path id="fraProg" fill="none" stroke="url(#fraGrad)" stroke-width="3" stroke-linecap="round" style="filter:drop-shadow(0 0 10px rgba(56,189,248,0.75));" />

      <!-- Origin LON & Destination NYC nodes -->
      <g transform="translate(54 142)">
        <circle r="14" fill="url(#fraHaloGrad)" opacity="0.65" />
        <circle r="4" fill="#e0f2fe" stroke="var(--accent)" stroke-width="2" />
        <text y="22" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-weight="700" font-family="ui-monospace,monospace">LON</text>
      </g>
      <g transform="translate(382 142)">
        <circle r="14" fill="url(#fraHaloGrad)" opacity="0.52" id="fraDestGlow" />
        <circle r="4" fill="#94a3b8" stroke="var(--accent)" stroke-width="1.8" id="fraDestDot" />
        <text y="22" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-weight="700" font-family="ui-monospace,monospace">NYC</text>
      </g>

      <!-- Gliding aircraft -->
      <g id="fraPlane" transform="translate(218 58)">
        <circle r="24" fill="url(#fraHaloGrad)" />
        <path d="M10.5 0 L1.2 -2.6 L-3.6 -9 L-6.2 -9 L-3.1 -2.1 L-8.2 -1.7 L-10.2 -4.2 L-11.6 -4.2 L-10.2 0 L-11.6 4.2 L-10.2 4.2 L-8.2 1.7 L-3.1 2.1 L-6.2 9 L-3.6 9 L1.2 2.6 Z" fill="#ffffff" />
      </g>
    </svg>
  </div>
  <div class="fra-foot">
    <div class="fra-port"><div class="fra-code">LON</div><div class="fra-sub mono">LHR</div></div>
    <div class="fra-rail">
      <div class="fra-rail-fill" id="fraRailFill"></div>
      <div class="fra-rail-dot" id="fraRailDot"></div>
    </div>
    <div class="fra-port fra-right"><div class="fra-code">NYC</div><div class="fra-sub mono">JFK</div></div>
  </div>
</div>`,
    css: `
body {
  background: #050608;
}
[data-theme="light"] body, body[data-theme="light"] {
  background: #f8f9fb;
}
.fra-bg-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.fra-card {
  position: relative;
  z-index: 2;
  width: 500px;
  max-width: 92vw;
  border-radius: 26px;
  padding: 18px 22px 20px;
  background: radial-gradient(circle at 50% 30%, rgba(56,189,248,0.12), transparent 62%), linear-gradient(180deg, #101522, #070a11);
  border: 1px solid rgba(255,255,255,0.09);
  box-shadow: 0 28px 60px rgba(0,0,0,0.74), inset 0 1px 0 rgba(255,255,255,0.07);
  cursor: ew-resize;
  touch-action: none;
  user-select: none;
}
[data-theme="light"] .fra-card {
  background: radial-gradient(circle at 50% 30%, rgba(37,99,235,0.09), transparent 62%), #0f172a;
}
.fra-map {
  position: relative;
}
.fra-eta-pill {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 3;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4.5px 12px;
  border-radius: 99px;
  background: rgba(12,18,30,0.94);
  border: 1px solid rgba(125,211,252,0.32);
  box-shadow: 0 8px 20px rgba(0,0,0,0.52);
  font-size: 12px;
  font-weight: 700;
  color: #e2e8f0;
  pointer-events: none;
  will-change: transform;
  white-space: nowrap;
}
.fra-edot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 8px var(--accent);
}
.fra-foot {
  margin-top: 8px;
  padding-top: 14px;
  border-top: 1px solid rgba(255,255,255,0.065);
  display: flex;
  align-items: center;
  gap: 18px;
}
.fra-port {
  min-width: 42px;
}
.fra-right { text-align: right; }
.fra-code {
  font-size: 14px;
  font-weight: 750;
  letter-spacing: 0.04em;
  color: #f1f5f9;
  line-height: 1.1;
}
.fra-sub {
  font-size: 10px;
  color: rgba(148,163,184,0.6);
  margin-top: 2px;
}
.fra-rail {
  position: relative;
  flex: 1;
  height: 4.5px;
  border-radius: 99px;
  background: rgba(255,255,255,0.1);
}
.fra-rail-fill {
  height: 100%;
  width: 30%;
  border-radius: 99px;
  background: linear-gradient(90deg, var(--accent), #bae6fd);
  box-shadow: 0 0 12px var(--accent);
}
.fra-rail-dot {
  position: absolute;
  top: 50%;
  left: 0;
  width: 11px;
  height: 11px;
  margin-top: -5.5px;
  margin-left: -5.5px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 0 14px var(--accent);
  will-change: transform;
}
`,
    js: `
const canvas = document.getElementById('fraCanvas');
const ctx = canvas.getContext('2d');
const card = document.getElementById('fraCard');
const map = document.getElementById('fraMap');
const track = document.getElementById('fraTrack');
const prog = document.getElementById('fraProg');
const plane = document.getElementById('fraPlane');
const etaPill = document.getElementById('fraEta');
const etaTxt = document.getElementById('fraEtaTxt');
const railFill = document.getElementById('fraRailFill');
const railDot = document.getElementById('fraRailDot');
const destGlow = document.getElementById('fraDestGlow');
const destDot = document.getElementById('fraDestDot');
const idle = FORMA.createIdleController(card, 2400);

const pSp = new FORMA.Spring(0.22, { stiffness: 150, damping: 21 });

function qPoint(t, lift) {
  const x0 = 54, y0 = 142, x1 = 218, y1 = 142 - lift * 1.55, x2 = 382, y2 = 142;
  const mt = 1 - t;
  const x = mt * mt * x0 + 2 * mt * t * x1 + t * t * x2;
  const y = mt * mt * y0 + 2 * mt * t * y1 + t * t * y2;
  const dx = 2 * mt * (x1 - x0) + 2 * t * (x2 - x1);
  const dy = 2 * mt * (y1 - y0) + 2 * t * (y2 - y1);
  return { x, y, ang: (Math.atan2(dy, dx) * 180) / Math.PI };
}

function buildPartial(u, lift) {
  const steps = 38;
  let d = '';
  for (let i = 0; i <= steps; i++) {
    const pt = qPoint((i / steps) * u, lift);
    d += (i === 0 ? 'M' : 'L') + pt.x.toFixed(1) + ',' + pt.y.toFixed(1) + ' ';
  }
  return d.trim();
}

function scrub(clientX) {
  const r = map.getBoundingClientRect();
  pSp.set(FORMA.clamp((clientX - r.left) / r.width, 0.05, 0.96));
}

card.addEventListener('pointerdown', (e) => {
  idle.markInput();
  scrub(e.clientX);
});
card.addEventListener('pointermove', (e) => {
  idle.markInput();
  scrub(e.clientX);
});

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const lift = Number(FORMA.params.arcLift) || 80;
  const total = Number(FORMA.params.totalMins) || 450;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (idle.idle) {
    const ph = (t % 3.6) / 3.6;
    pSp.set(0.1 + ph * 0.86);
  }
  const u = FORMA.clamp(pSp.step(dt), 0.03, 0.98);
  const cy = (142 - lift * 1.55).toFixed(1);
  track.setAttribute('d', 'M54,142 Q218,' + cy + ' 382,142');
  prog.setAttribute('d', buildPartial(u, lift));

  const pt = qPoint(u, lift);
  plane.setAttribute('transform', 'translate(' + pt.x.toFixed(1) + ' ' + pt.y.toFixed(1) + ') rotate(' + pt.ang.toFixed(1) + ')');

  const rem = Math.max(0, Math.round((1 - u) * total));
  const hrs = Math.floor(rem / 60);
  const mins = rem % 60;
  etaTxt.textContent = hrs + 'h ' + String(mins).padStart(2, '0') + 'm';

  const mw = map.clientWidth || 456;
  const ex = FORMA.clamp((pt.x / 436) * mw - 42, 6, mw - 94);
  const ey = Math.max(2, pt.y - 42);
  etaPill.style.transform = 'translate(' + ex.toFixed(1) + 'px,' + ey.toFixed(1) + 'px)';

  railFill.style.width = (u * 100).toFixed(1) + '%';
  const rw = railFill.parentElement.clientWidth || 320;
  railDot.style.transform = 'translateX(' + (u * rw).toFixed(1) + 'px)';
  destGlow.setAttribute('opacity', (0.35 + (u > 0.85 ? (u - 0.85) * 4 : 0)).toFixed(2));
  destDot.setAttribute('fill', u > 0.92 ? '#e0f2fe' : '#94a3b8');

  const mr = map.getBoundingClientRect();
  const px = mr.left + (pt.x / 436) * mr.width;
  const py = mr.top + pt.y;
  const rad = ctx.createRadialGradient(px, py, 8, px, py, 240);
  rad.addColorStop(0, 'rgba(56,189,248,0.22)');
  rad.addColorStop(0.5, 'rgba(37,99,235,0.07)');
  rad.addColorStop(1, 'rgba(37,99,235,0)');
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, w, h);
});
`,
  },

  // 385. Cabin Seat Map Matrix
  {
    slug: 'motion-seat-map-selector',
    section: 'motion',
    group: 'lifestyle-iot',
    titleZh: '机舱选座微型矩阵控件',
    titleEn: 'Cabin Seat Map Matrix',
    summaryZh: '极简白底 4×4 航空客舱选座矩阵，点选可用座位触发钴蓝高亮、弹簧回弹与悬浮暗黑座号气泡。',
    summaryEn: 'Clean Apple-style 4×4 cabin seat matrix with cobalt selected state, spring pop, and floating dark seat callout pill.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '已选座色', labelEn: 'Selected Seat', type: 'color', defaultValue: '#2563eb' },
      { key: 'legroomFee', labelZh: '宽距加价', labelEn: 'Legroom Fee', type: 'range', defaultValue: 45, min: 15, max: 120, step: 5 },
      { key: 'windowFee', labelZh: '靠窗加价', labelEn: 'Window Fee', type: 'range', defaultValue: 18, min: 0, max: 45, step: 3 },
    ],
    designNotes: {
      intentZh: '以极简留白客舱平面矩阵聚焦选座操作，选中座上方弹出深色座号气泡并联动高亮对应行列坐标。',
      intentEn: 'Distills cabin seat picking into a pure 4×4 seat card with active row/column highlight and floating dark pill badge.',
      useCasesZh: ['航旅在线值机选座', '高铁商务座选座器', '影院 VIP 选座微件'],
      useCasesEn: ['Airline check-in seat maps', 'Rail seat pickers', 'Cinema VIP pickers'],
      engineeringZh: ['每枚座位独立挂载缩放 Spring，悬浮暗黑座号气泡按选中座坐标平滑定位并带入弹出动效。'],
      engineeringEn: ['Per-seat scale Springs coordinate with an animated floating dark tooltip anchored above the active seat.'],
    },
    html: `
<canvas class="sm-bg-canvas" id="smCanvas"></canvas>
<div class="sm-card" id="smCard">
  <div class="sm-cols mono" id="smCols">
    <span data-col="A">A</span>
    <span data-col="B">B</span>
    <span class="sm-aisle">—</span>
    <span data-col="C">C</span>
    <span data-col="D">D</span>
  </div>
  <div class="sm-grid-wrap" id="smWrap">
    <div class="sm-tip mono" id="smTip"><span class="sm-tip-dot"></span><span id="smTipTxt">11D</span></div>
    <div class="sm-grid" id="smGrid"></div>
  </div>
</div>`,
    css: `
body {
  background: #f8f9fb;
}
[data-theme="dark"] body, body[data-theme="dark"] {
  background: #050608;
}
.sm-bg-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.sm-card {
  position: relative;
  z-index: 2;
  width: 374px;
  max-width: 90vw;
  border-radius: 26px;
  padding: 22px 26px 26px;
  background: #ffffff;
  border: 1px solid rgba(15,23,42,0.06);
  box-shadow: 0 24px 52px rgba(15,23,42,0.075), 0 3px 10px rgba(15,23,42,0.035);
  user-select: none;
}
[data-theme="dark"] .sm-card {
  background: #141822;
  border-color: rgba(255,255,255,0.09);
  box-shadow: 0 26px 52px rgba(0,0,0,0.6);
}
.sm-cols {
  display: grid;
  grid-template-columns: 1fr 1fr 28px 1fr 1fr;
  gap: 10px;
  text-align: center;
  font-size: 12px;
  font-weight: 700;
  color: #94a3b8;
  margin-bottom: 16px;
}
.sm-cols span.is-col-active {
  color: var(--accent);
}
.sm-aisle {
  opacity: 0.45;
}
.sm-grid-wrap {
  position: relative;
}
.sm-tip {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 6;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: 99px;
  background: #0f172a;
  color: #f8fafc;
  font-size: 11px;
  font-weight: 750;
  box-shadow: 0 8px 18px rgba(15,23,42,0.3);
  pointer-events: none;
  will-change: transform;
  white-space: nowrap;
}
.sm-tip::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: -4px;
  margin-left: -4px;
  border-left: 4px solid transparent;
  border-right: 4px solid transparent;
  border-top: 4.5px solid #0f172a;
}
.sm-tip-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #60a5fa;
}
.sm-grid {
  display: grid;
  grid-template-columns: 1fr 1fr 28px 1fr 1fr;
  gap: 13px 10px;
  align-items: center;
}
.sm-row-num {
  text-align: center;
  font-size: 11.5px;
  font-weight: 700;
  color: #94a3b8;
  transition: color 180ms ease;
}
.sm-row-num.is-row-active {
  color: var(--accent);
}
.sm-seat {
  appearance: none;
  height: 56px;
  border-radius: 13px;
  border: 1px solid rgba(148,163,184,0.34);
  background: #ffffff;
  color: #64748b;
  font-size: 12px;
  font-weight: 650;
  cursor: pointer;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding-top: 7px;
  will-change: transform;
  transition: background-color 180ms ease, border-color 180ms ease, color 180ms ease, box-shadow 180ms ease;
}
.sm-seat:not(.is-taken):not(.is-selected):hover {
  border-color: color-mix(in srgb, var(--accent) 55%, transparent);
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 5%, #ffffff);
}
[data-theme="dark"] .sm-seat {
  background: #1b2130;
  border-color: rgba(255,255,255,0.12);
  color: #94a3b8;
}
.sm-seat::before {
  content: '';
  position: absolute;
  top: 7px;
  left: 50%;
  width: 18px;
  height: 3px;
  margin-left: -9px;
  border-radius: 99px;
  background: rgba(148,163,184,0.35);
  transition: background-color 180ms ease;
}
.sm-seat.is-taken {
  background: #edf1f7;
  border-color: rgba(148,163,184,0.16);
  color: #b0bccb;
  cursor: not-allowed;
}
[data-theme="dark"] .sm-seat.is-taken {
  background: rgba(255,255,255,0.04);
  color: rgba(148,163,184,0.35);
}
.sm-seat.is-taken::before {
  background: rgba(148,163,184,0.2);
}
.sm-seat.is-selected {
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 92%, #60a5fa), var(--accent));
  border-color: var(--accent);
  color: #ffffff;
  box-shadow: 0 10px 24px color-mix(in srgb, var(--accent) 44%, transparent);
}
.sm-seat.is-selected::before {
  background: rgba(255,255,255,0.75);
}
`,
    js: `
const canvas = document.getElementById('smCanvas');
const ctx = canvas.getContext('2d');
const card = document.getElementById('smCard');
const wrap = document.getElementById('smWrap');
const grid = document.getElementById('smGrid');
const colsWrap = document.getElementById('smCols');
const tip = document.getElementById('smTip');
const tipTxt = document.getElementById('smTipTxt');
const idle = FORMA.createIdleController(card, 2500);

const rows = [11, 12, 13, 14];
const cols = ['A', 'B', 'C', 'D'];
const taken = new Set(['11B', '12C', '13A', '13D', '14C']);
const seatMap = new Map();
const rowNumMap = new Map();
const seatSprings = new Map();

rows.forEach((row) => {
  cols.forEach((col, ci) => {
    if (ci === 2) {
      const rn = document.createElement('div');
      rn.className = 'sm-row-num mono';
      rn.textContent = String(row);
      grid.appendChild(rn);
      rowNumMap.set(row, rn);
    }
    const id = row + col;
    const isTaken = taken.has(id);
    const btn = document.createElement('button');
    btn.className = 'sm-seat mono' + (isTaken ? ' is-taken' : '');
    btn.textContent = isTaken ? '×' : id;
    btn.dataset.id = id;
    grid.appendChild(btn);
    seatMap.set(id, btn);
    seatSprings.set(id, new FORMA.Spring(1, { stiffness: 360, damping: 16 }));
    if (!isTaken) {
      btn.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        idle.markInput();
        selectSeat(id);
      });
    }
  });
});

let selected = '11D';
const tipX = new FORMA.Spring(220, { stiffness: 260, damping: 24 });
const tipY = new FORMA.Spring(-16, { stiffness: 260, damping: 24 });
const tipSc = new FORMA.Spring(1, { stiffness: 360, damping: 16 });

function positionTip(id, snap) {
  const btn = seatMap.get(id);
  if (!btn) return;
  const x = btn.offsetLeft + btn.offsetWidth / 2 - 24;
  const y = btn.offsetTop - 16;
  if (snap) {
    tipX.snap(x);
    tipY.snap(y);
  } else {
    tipX.set(x);
    tipY.set(y);
  }
}

function selectSeat(id, snap) {
  if (taken.has(id)) return;
  selected = id;
  const row = parseInt(id, 10);
  const col = id.slice(-1);
  seatMap.forEach((btn, key) => btn.classList.toggle('is-selected', key === id));
  rowNumMap.forEach((el, r) => el.classList.toggle('is-row-active', r === row));
  colsWrap.querySelectorAll('[data-col]').forEach((el) => {
    el.classList.toggle('is-col-active', el.dataset.col === col);
  });
  const sp = seatSprings.get(id);
  sp.value = 0.86;
  sp.target = 1;
  sp.impulse(4.0);
  tipTxt.textContent = id;
  tipSc.value = 0.78;
  tipSc.target = 1;
  tipSc.impulse(3.4);
  positionTip(id, snap);
}

card.addEventListener('pointerdown', () => {
  idle.markInput();
  const avail = ['11D', '12A', '13C', '14B'];
  const next = avail[(avail.indexOf(selected) + 1) % avail.length];
  selectSeat(next, false);
});

FORMA.onUpdate(() => selectSeat(selected, false));
requestAnimationFrame(() => selectSeat('11D', true));

let lastPhase = -1;
FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (idle.idle) {
    const cyc = t % 4.5;
    const phase = cyc < 1.0 ? 0 : cyc < 3.1 ? 1 : 2;
    if (phase !== lastPhase) {
      lastPhase = phase;
      const seq = ['11D', '12A', '13C'];
      selectSeat(seq[phase], false);
    }
  }
  seatSprings.forEach((sp, id) => {
    const sc = sp.step(dt);
    seatMap.get(id).style.transform = 'scale(' + sc.toFixed(3) + ')';
  });
  const tx = tipX.step(dt);
  const ty = tipY.step(dt);
  const ts = tipSc.step(dt);
  tip.style.transform = 'translate(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px) scale(' + ts.toFixed(3) + ')';

  const activeBtn = seatMap.get(selected);
  if (activeBtn) {
    const br = activeBtn.getBoundingClientRect();
    const gx = br.left + br.width * 0.5;
    const gy = br.top + br.height * 0.5;
    const isDark = FORMA.theme === 'dark';
    const g = ctx.createRadialGradient(gx, gy, 10, gx, gy, 240);
    g.addColorStop(0, isDark ? 'rgba(59,130,246,0.16)' : 'rgba(37,99,235,0.06)');
    g.addColorStop(1, 'rgba(37,99,235,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }
});
`,
  },

  // 386. Ride-Hailing ETA Beacon
  {
    slug: 'motion-ride-eta-beacon',
    section: 'motion',
    group: 'lifestyle-iot',
    titleZh: '网约车抵达倒计时条',
    titleEn: 'Ride-Hailing ETA Beacon',
    summaryZh: '暗黑流光网约车实时活动条，发光车辆信标沿柔美弧线滑向接驾地标并实时倒数剩余分钟。',
    summaryEn: 'Dark Live Activity ride ETA card with glowing vehicle orb advancing along a curved route toward a pulsing pickup pin.',
    tags: ['微交互', '暗黑质感', '暗色模式', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '信标主色', labelEn: 'Beacon Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'maxEta', labelZh: '初始分钟', labelEn: 'Start ETA', type: 'range', defaultValue: 10, min: 4, max: 16, step: 1, unit: 'm' },
      { key: 'pulseRate', labelZh: '脉冲频率', labelEn: 'Pulse Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1 },
    ],
    designNotes: {
      intentZh: '以极简暗夜 Live Activity 形态呈现接驾进度，发光信标与弯曲路径自然传达实时接近感。',
      intentEn: 'Distills ride pickup tracking into a sleek dark capsule with curved glowing route, moving orb, and pulsing map pin.',
      useCasesZh: ['网约车实时活动条', '外卖骑手抵达提示', '接驳班车进站进度'],
      useCasesEn: ['Ride-hailing Live Activities', 'Courier arrival bars', 'Shuttle pickup trackers'],
      engineeringZh: ['沿三次贝塞尔路径精确采样信标位置与已完成发光轨迹，接近终点自动切换 Arriving now 与 ARRIVED。'],
      engineeringEn: ['Samples cubic Bezier coordinates for both glowing trail and orb while transitioning cleanly to ARRIVED.'],
    },
    html: `
<canvas class="reb-bg-canvas" id="rebCanvas"></canvas>
<div class="reb-card" id="rebCard">
  <div class="reb-top">
    <div class="reb-left">
      <div class="reb-title-row">
        <span class="reb-dot"></span>
        <span class="reb-eta-title" id="rebEta">9 min away</span>
      </div>
      <div class="reb-sub mono" id="rebSub">1.8 mi · Curbside pickup</div>
    </div>
    <div class="reb-badge mono" id="rebState">EN ROUTE</div>
  </div>
  <div class="reb-track-wrap" id="rebTrack">
    <svg viewBox="0 0 436 66" width="100%" height="66">
      <defs>
        <linearGradient id="rebLineGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.35" />
          <stop offset="78%" stop-color="var(--accent)" stop-opacity="0.96" />
          <stop offset="100%" stop-color="#e0f2fe" stop-opacity="1" />
        </linearGradient>
        <radialGradient id="rebOrbGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.98" />
          <stop offset="32%" stop-color="#60a5fa" stop-opacity="0.72" />
          <stop offset="100%" stop-color="#3b82f6" stop-opacity="0" />
        </radialGradient>
      </defs>
      <!-- Full dashed curved path -->
      <path d="M20 46 C128 24, 260 54, 404 34" fill="none" stroke="rgba(148,163,184,0.24)" stroke-width="2" stroke-dasharray="3 5" />
      <!-- Active illuminated trail -->
      <path id="rebProg" fill="none" stroke="url(#rebLineGrad)" stroke-width="3.2" stroke-linecap="round" style="filter:drop-shadow(0 0 8px rgba(56,189,248,0.75));" />
      <!-- Start dot -->
      <circle cx="20" cy="46" r="3.8" fill="rgba(148,163,184,0.3)" stroke="rgba(148,163,184,0.52)" stroke-width="1.2" />
      <!-- Destination pin & pulse -->
      <g transform="translate(406 32)">
        <circle id="rebPinPulse" r="14" fill="none" stroke="var(--accent)" stroke-width="1.4" opacity="0.55" />
        <path d="M0 -11.5 C5.4 -11.5 9.2 -7.4 9.2 -2.6 C9.2 3.1 0 11 0 11 C0 11 -9.2 3.1 -9.2 -2.6 C-9.2 -7.4 -5.4 -11.5 0 -11.5 Z" fill="rgba(56,189,248,0.22)" stroke="#7dd3fc" stroke-width="1.5" />
        <circle cy="-2.6" r="2.6" fill="#e0f2fe" />
      </g>
      <!-- Moving glowing vehicle beacon -->
      <g id="rebOrb" transform="translate(106 38)">
        <circle r="21" fill="url(#rebOrbGlow)" />
        <circle r="5.2" fill="#e0f2fe" stroke="var(--accent)" stroke-width="2.2" />
      </g>
    </svg>
  </div>
</div>`,
    css: `
body {
  background: #040507;
}
[data-theme="light"] body, body[data-theme="light"] {
  background: #f8f9fb;
}
.reb-bg-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.reb-card {
  position: relative;
  z-index: 2;
  width: 488px;
  max-width: 92vw;
  border-radius: 26px;
  padding: 22px 26px 18px;
  background: radial-gradient(circle at 25% 85%, rgba(56,189,248,0.14), transparent 55%), linear-gradient(180deg, #111622, #080b12);
  border: 1px solid rgba(255,255,255,0.09);
  box-shadow: 0 28px 60px rgba(0,0,0,0.74), inset 0 1px 0 rgba(255,255,255,0.07);
  cursor: ew-resize;
  touch-action: none;
  user-select: none;
}
[data-theme="light"] .reb-card {
  background: linear-gradient(180deg, #161d2c, #0c101a);
}
.reb-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 14px;
}
.reb-title-row {
  display: flex;
  align-items: center;
  gap: 9px;
}
.reb-dot {
  width: 6.5px;
  height: 6.5px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 10px var(--accent);
}
.reb-eta-title {
  font-size: 21px;
  font-weight: 700;
  letter-spacing: -0.024em;
  color: #f8fafc;
}
.reb-sub {
  margin-top: 4px;
  padding-left: 16px;
  font-size: 11.5px;
  color: rgba(148,163,184,0.68);
}
.reb-badge {
  padding: 5px 13px;
  border-radius: 99px;
  font-size: 10.5px;
  font-weight: 750;
  letter-spacing: 0.09em;
  color: #93c5fd;
  background: rgba(59,130,246,0.12);
  border: 1px solid rgba(96,165,250,0.3);
}
.reb-badge.is-arrived {
  color: #e0f2fe;
  background: rgba(56,189,248,0.24);
  border-color: rgba(125,211,252,0.58);
}
.reb-track-wrap {
  position: relative;
}
`,
    js: `
const canvas = document.getElementById('rebCanvas');
const ctx = canvas.getContext('2d');
const card = document.getElementById('rebCard');
const track = document.getElementById('rebTrack');
const prog = document.getElementById('rebProg');
const orb = document.getElementById('rebOrb');
const pinPulse = document.getElementById('rebPinPulse');
const etaEl = document.getElementById('rebEta');
const subEl = document.getElementById('rebSub');
const stateEl = document.getElementById('rebState');
const idle = FORMA.createIdleController(card, 2500);

const posSp = new FORMA.Spring(0.14, { stiffness: 135, damping: 21 });

function cubicPt(t) {
  const x0 = 20, y0 = 46, x1 = 128, y1 = 24, x2 = 260, y2 = 54, x3 = 404, y3 = 34;
  const mt = 1 - t;
  const x = mt*mt*mt*x0 + 3*mt*mt*t*x1 + 3*mt*t*t*x2 + t*t*t*x3;
  const y = mt*mt*mt*y0 + 3*mt*mt*t*y1 + 3*mt*t*t*y2 + t*t*t*y3;
  return { x, y };
}

function buildPartial(u) {
  let d = '';
  for (let i = 0; i <= 36; i++) {
    const p = cubicPt((i / 36) * u);
    d += (i === 0 ? 'M' : 'L') + p.x.toFixed(1) + ',' + p.y.toFixed(1) + ' ';
  }
  return d.trim();
}

function setPos(clientX) {
  const r = track.getBoundingClientRect();
  posSp.set(FORMA.clamp((clientX - r.left) / r.width, 0.05, 1));
}

card.addEventListener('pointerdown', (e) => {
  idle.markInput();
  setPos(e.clientX);
});
card.addEventListener('pointermove', (e) => {
  idle.markInput();
  setPos(e.clientX);
});

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const maxEta = Number(FORMA.params.maxEta) || 10;
  const rate = Number(FORMA.params.pulseRate) || 1;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (idle.idle) {
    const ph = (t % 4.0) / 4.0;
    posSp.set(ph < 0.84 ? 0.08 + (ph / 0.84) * 0.92 : 1.0);
  }
  const u = FORMA.clamp(posSp.step(dt), 0.03, 1);

  prog.setAttribute('d', buildPartial(u));
  const pt = cubicPt(u);
  orb.setAttribute('transform', 'translate(' + pt.x.toFixed(1) + ' ' + pt.y.toFixed(1) + ')');

  const remMin = Math.max(0, Math.round((1 - u) * maxEta));
  const remMi = Math.max(0, (1 - u) * maxEta * 0.2);
  if (u > 0.96 || remMin === 0) {
    etaEl.textContent = 'Arriving now';
    subEl.textContent = 'At pickup pin';
    stateEl.textContent = 'ARRIVED';
    stateEl.classList.add('is-arrived');
  } else {
    etaEl.textContent = remMin + ' min away';
    subEl.textContent = remMi.toFixed(1) + ' mi · Curbside pickup';
    stateEl.textContent = 'EN ROUTE';
    stateEl.classList.remove('is-arrived');
  }

  const pp = (t * 0.8 * rate) % 1;
  pinPulse.setAttribute('r', (9 + pp * 12).toFixed(1));
  pinPulse.setAttribute('opacity', ((1 - pp) * 0.65).toFixed(2));

  const tr = track.getBoundingClientRect();
  const ox = tr.left + (pt.x / 436) * tr.width;
  const oy = tr.top + pt.y;
  const g = ctx.createRadialGradient(ox, oy, 8, ox, oy, 220);
  g.addColorStop(0, 'rgba(56,189,248,0.2)');
  g.addColorStop(0.5, 'rgba(37,99,235,0.06)');
  g.addColorStop(1, 'rgba(37,99,235,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
});
`,
  },

  // 387. Hotel Guest & Room Stepper
  {
    slug: 'motion-hotel-guest-stepper',
    section: 'motion',
    group: 'lifestyle-iot',
    titleZh: '酒店房客人数选择卡',
    titleEn: 'Hotel Guest & Room Stepper',
    summaryZh: '纯净白底双行酒店房间与房客步进卡，点击加减瞬间点亮钴蓝圆钮并垂直滚动切换数字。',
    summaryEn: 'Clean Apple-style Rooms & Guests stepper card with tactile cobalt press flash and vertical rolling counter digits.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '按钮强调色', labelEn: 'Stepper Accent', type: 'color', defaultValue: '#3b82f6' },
      { key: 'maxRooms', labelZh: '房间上限', labelEn: 'Max Rooms', type: 'range', defaultValue: 6, min: 2, max: 9, step: 1 },
    ],
    designNotes: {
      intentZh: '以极简留白与发丝分割线承载 Rooms 与 Guests 步进控制，通过蓝色按键闪亮与数字垂直翻转建立爽脆机械阻尼。',
      intentEn: 'Uses crisp hairline dividers, momentary blue button press highlights, and rolling vertical digit transitions.',
      useCasesZh: ['酒店与民宿预订弹层', '餐厅桌位人数选择', '家庭出行票务配置'],
      useCasesEn: ['Hotel booking sheets', 'Restaurant party selectors', 'Family ticket steppers'],
      engineeringZh: ['为每枚加减钮维护瞬态激活光晕计时器，并利用弹簧位移驱动双层数字垂直滚转。'],
      engineeringEn: ['Combines momentary button active glow timers with spring-driven vertical digit roll animations.'],
    },
    html: `
<canvas class="hgs-bg-canvas" id="hgsCanvas"></canvas>
<div class="hgs-card" id="hgsCard">
  <div class="hgs-head">
    <div class="hgs-sum-wrap">
      <span class="hgs-dot"></span>
      <span class="hgs-summary" id="hgsSummary">1 Room · 1 Guest</span>
    </div>
    <span class="hgs-stay-pill">STAY</span>
  </div>
  <div class="hgs-rows">
    <div class="hgs-row" data-key="rooms">
      <div>
        <div class="hgs-lbl">Rooms</div>
        <div class="hgs-sub">Private suites &amp; doubles</div>
      </div>
      <div class="hgs-ctrl">
        <button class="hgs-btn" data-delta="-1" id="hgsRoomsMinus">−</button>
        <div class="hgs-val-mask">
          <div class="hgs-val-reel" id="hgsReelRooms">
            <span class="hgs-val mono" id="hgsRoomsPrev">1</span>
            <span class="hgs-val mono" id="hgsRoomsCur">1</span>
          </div>
        </div>
        <button class="hgs-btn" data-delta="1" id="hgsRoomsPlus">+</button>
      </div>
    </div>
    <div class="hgs-row" data-key="guests">
      <div>
        <div class="hgs-lbl">Guests</div>
        <div class="hgs-sub">Adults &amp; children</div>
      </div>
      <div class="hgs-ctrl">
        <button class="hgs-btn" data-delta="-1" id="hgsGuestsMinus">−</button>
        <div class="hgs-val-mask">
          <div class="hgs-val-reel" id="hgsReelGuests">
            <span class="hgs-val mono" id="hgsGuestsPrev">1</span>
            <span class="hgs-val mono" id="hgsGuestsCur">1</span>
          </div>
        </div>
        <button class="hgs-btn" data-delta="1" id="hgsGuestsPlus">+</button>
      </div>
    </div>
  </div>
</div>`,
    css: `
body {
  background: #ffffff;
}
[data-theme="dark"] body, body[data-theme="dark"] {
  background: #050608;
}
.hgs-bg-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.hgs-card {
  position: relative;
  z-index: 2;
  width: 444px;
  max-width: 92vw;
  border-radius: 26px;
  padding: 22px 26px 18px;
  background: #ffffff;
  border: 1px solid rgba(15,23,42,0.065);
  box-shadow: 0 24px 52px rgba(15,23,42,0.075), 0 3px 10px rgba(15,23,42,0.035);
  user-select: none;
}
[data-theme="dark"] .hgs-card {
  background: #141822;
  border-color: rgba(255,255,255,0.09);
  box-shadow: 0 26px 52px rgba(0,0,0,0.6);
}
.hgs-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(15,23,42,0.06);
}
[data-theme="dark"] .hgs-head {
  border-bottom-color: rgba(255,255,255,0.07);
}
.hgs-sum-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
}
.hgs-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
}
.hgs-summary {
  font-size: 15px;
  font-weight: 700;
  color: #0f172a;
  letter-spacing: -0.015em;
}
[data-theme="dark"] .hgs-summary { color: #f8fafc; }
.hgs-stay-pill {
  font-size: 10.5px;
  font-weight: 750;
  letter-spacing: 0.08em;
  padding: 4px 12px;
  border-radius: 99px;
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 10%, transparent);
}
.hgs-rows {
  display: flex;
  flex-direction: column;
}
.hgs-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 19px 0;
}
.hgs-row + .hgs-row {
  border-top: 1px solid rgba(15,23,42,0.055);
}
[data-theme="dark"] .hgs-row + .hgs-row {
  border-top-color: rgba(255,255,255,0.06);
}
.hgs-lbl {
  font-size: 16.5px;
  font-weight: 650;
  color: #0f172a;
}
[data-theme="dark"] .hgs-lbl { color: #f8fafc; }
.hgs-sub {
  margin-top: 3px;
  font-size: 12.5px;
  color: #94a3b8;
}
.hgs-ctrl {
  display: flex;
  align-items: center;
  gap: 14px;
}
.hgs-btn {
  appearance: none;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid rgba(148,163,184,0.28);
  background: #f8fafc;
  color: #334155;
  font-size: 18px;
  line-height: 1;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 180ms ease, border-color 180ms ease, color 180ms ease, box-shadow 180ms ease, transform 140ms ease;
}
.hgs-btn:not(.is-disabled):hover {
  border-color: color-mix(in srgb, var(--accent) 52%, transparent);
  color: var(--accent);
}
[data-theme="dark"] .hgs-btn {
  background: rgba(255,255,255,0.06);
  border-color: rgba(255,255,255,0.12);
  color: #e2e8f0;
}
.hgs-btn.is-disabled {
  opacity: 0.35;
}
.hgs-btn.is-flash {
  background: var(--accent);
  border-color: var(--accent);
  color: #ffffff;
  box-shadow: 0 8px 20px color-mix(in srgb, var(--accent) 48%, transparent);
  transform: scale(0.93);
}
.hgs-val-mask {
  width: 28px;
  height: 28px;
  overflow: hidden;
  position: relative;
}
.hgs-val-reel {
  display: flex;
  flex-direction: column;
  will-change: transform;
}
.hgs-val {
  height: 28px;
  line-height: 28px;
  text-align: center;
  font-size: 18px;
  font-weight: 750;
  color: #0f172a;
  transition: color 180ms ease;
}
[data-theme="dark"] .hgs-val { color: #f8fafc; }
.hgs-val.is-accent {
  color: var(--accent);
}
`,
    js: `
const canvas = document.getElementById('hgsCanvas');
const ctx = canvas.getContext('2d');
const card = document.getElementById('hgsCard');
const summary = document.getElementById('hgsSummary');
const idle = FORMA.createIdleController(card, 2500);

const state = { rooms: 1, guests: 1 };
const reels = {
  rooms: {
    wrap: document.getElementById('hgsReelRooms'),
    prev: document.getElementById('hgsRoomsPrev'),
    cur: document.getElementById('hgsRoomsCur'),
    sp: new FORMA.Spring(1, { stiffness: 240, damping: 22 }),
    dir: 1,
    flash: 0
  },
  guests: {
    wrap: document.getElementById('hgsReelGuests'),
    prev: document.getElementById('hgsGuestsPrev'),
    cur: document.getElementById('hgsGuestsCur'),
    sp: new FORMA.Spring(1, { stiffness: 240, damping: 22 }),
    dir: 1,
    flash: 0
  }
};
const btnFlash = new Map();

function syncHeader() {
  const maxRooms = Math.round(Number(FORMA.params.maxRooms) || 6);
  state.rooms = FORMA.clamp(state.rooms, 1, maxRooms);
  summary.textContent =
    state.rooms + (state.rooms === 1 ? ' Room · ' : ' Rooms · ') +
    state.guests + (state.guests === 1 ? ' Guest' : ' Guests');
  card.querySelectorAll('.hgs-row').forEach((row) => {
    const k = row.dataset.key;
    const max = k === 'rooms' ? maxRooms : 8;
    row.querySelector('[data-delta="-1"]').classList.toggle('is-disabled', state[k] <= 1);
    row.querySelector('[data-delta="1"]').classList.toggle('is-disabled', state[k] >= max);
  });
}

function stepKey(key, delta) {
  const maxRooms = Math.round(Number(FORMA.params.maxRooms) || 6);
  const max = key === 'rooms' ? maxRooms : 8;
  const next = FORMA.clamp(state[key] + delta, 1, max);
  if (next === state[key]) return;
  const old = state[key];
  state[key] = next;
  const r = reels[key];
  r.dir = delta > 0 ? 1 : -1;
  r.prev.textContent = String(old);
  r.cur.textContent = String(next);
  r.sp.snap(0);
  r.sp.set(1);
  r.flash = 0.55;

  const btnId = 'hgs' + (key === 'rooms' ? 'Rooms' : 'Guests') + (delta > 0 ? 'Plus' : 'Minus');
  const btn = document.getElementById(btnId);
  if (btn) btnFlash.set(btn, 0.72);
  syncHeader();
}

card.querySelectorAll('.hgs-row').forEach((row) => {
  const k = row.dataset.key;
  row.querySelectorAll('.hgs-btn').forEach((btn) => {
    btn.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      idle.markInput();
      stepKey(k, Number(btn.dataset.delta));
    });
  });
});

card.addEventListener('pointerdown', () => {
  idle.markInput();
  stepKey('guests', state.guests < 4 ? 1 : -1);
});

FORMA.onUpdate(syncHeader);
syncHeader();

const demoMoves = [
  ['guests', 1],
  ['rooms', 1],
  ['rooms', -1],
  ['guests', -1],
];
let lastStep = -1;
FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (idle.idle) {
    const step = Math.floor((t + 0.15) / 0.95);
    if (step !== lastStep && step > 0) {
      lastStep = step;
      const mv = demoMoves[(step - 1) % demoMoves.length];
      stepKey(mv[0], mv[1]);
    }
  }
  let maxFlash = 0;
  ['rooms', 'guests'].forEach((k) => {
    const r = reels[k];
    const p = FORMA.clamp(r.sp.step(dt), 0, 1);
    const y = -p * 28;
    r.wrap.style.transform = 'translateY(' + y.toFixed(2) + 'px)';
    r.flash = Math.max(0, r.flash - dt);
    if (r.flash > maxFlash) maxFlash = r.flash;
    r.cur.classList.toggle('is-accent', r.flash > 0.08);
  });
  btnFlash.forEach((rem, btn) => {
    const next = rem - dt;
    if (next <= 0) {
      btn.classList.remove('is-flash');
      btnFlash.delete(btn);
    } else {
      btn.classList.add('is-flash');
      btnFlash.set(btn, next);
    }
  });

  const isDark = FORMA.theme === 'dark';
  const g = ctx.createRadialGradient(w * 0.5, h * 0.5, 20, w * 0.5, h * 0.5, 280);
  g.addColorStop(0, isDark ? 'rgba(59,130,246,' + (0.08 + maxFlash * 0.12).toFixed(3) + ')' : 'rgba(59,130,246,' + (0.025 + maxFlash * 0.045).toFixed(3) + ')');
  g.addColorStop(1, 'rgba(59,130,246,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
});
`,
  },

  // 388. Transit Mode ETA Switcher
  {
    slug: 'motion-route-mode-switch',
    section: 'motion',
    group: 'lifestyle-iot',
    titleZh: '出行方式耗时对比切钮',
    titleEn: 'Transit Mode ETA Switcher',
    summaryZh: '暗黑悬浮三段出行切钮（Walk / Bike / Car），流光蓝胶囊弹性滑移并联动下方发光里程细轨。',
    summaryEn: 'Floating dark obsidian Walk / Bike / Car pill dock with glowing cobalt glass selector and synced distance beam below.',
    tags: ['微交互', '暗黑质感', '暗色模式', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '激活高亮色', labelEn: 'Active Accent', type: 'color', defaultValue: '#2563eb' },
      { key: 'distanceKm', labelZh: '基准距离', labelEn: 'Distance Scale', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1 },
    ],
    designNotes: {
      intentZh: '剥离外层卡片冗余边框，仅以悬浮暗黑三段胶囊与下方细光束里程条完成高效率交通方式对比。',
      intentEn: 'Strips away heavy card chrome in favor of a floating dark three-mode capsule paired with a luminous distance rail.',
      useCasesZh: ['地图路线规划顶栏', '通勤时间对比微件', '差旅交通推荐卡'],
      useCasesEn: ['Maps route sheets', 'Commute comparison widgets', 'Mobility planners'],
      engineeringZh: ['单弹簧同时驱动发光蓝色玻璃胶囊与顶部柔和背光晕，下方里程光束长度与读数同步平滑过渡。'],
      engineeringEn: ['Coordinated Springs drive the cobalt glass pill, ambient halo, and bottom route distance beam.'],
    },
    html: `
<canvas class="rms-bg-canvas" id="rmsCanvas"></canvas>
<div class="rms-root" id="rmsCard">
  <div class="rms-tabs" id="rmsTabs">
    <div class="rms-glow" id="rmsGlow"></div>
    <div class="rms-pill" id="rmsPill"><span class="rms-pill-shine"></span></div>
    <button class="rms-tab is-active" data-i="0">
      <svg viewBox="0 0 16 16" width="16" height="16"><circle cx="8.5" cy="3" r="1.4" fill="currentColor"/><path d="M8.2 5.4 L6.4 9 L5 13.5 M8.5 5.6 L10.2 8.4 L11.5 13.5 M6.4 7.2 L10.4 6.8" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <span class="rms-name">Walk</span><span class="rms-eta mono" id="rmsEta0">24m</span>
    </button>
    <button class="rms-tab" data-i="1">
      <svg viewBox="0 0 16 16" width="17" height="17"><circle cx="4" cy="11" r="2.2" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="12" cy="11" r="2.2" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M4 11 L7.2 6.5 L10.8 6.5 L12 11 M7.2 6.5 L8.6 11 M10.2 5 L11.8 5" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <span class="rms-name">Bike</span><span class="rms-eta mono" id="rmsEta1">9m</span>
    </button>
    <button class="rms-tab" data-i="2">
      <svg viewBox="0 0 16 16" width="17" height="17"><path d="M2.5 9.5 L3.8 6.2 C4.1 5.5 4.7 5 5.5 5 H10.5 C11.3 5 11.9 5.5 12.2 6.2 L13.5 9.5 V12 H12.2 V11 H3.8 V12 H2.5 Z" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"/><circle cx="4.8" cy="9.2" r="0.8" fill="currentColor"/><circle cx="11.2" cy="9.2" r="0.8" fill="currentColor"/></svg>
      <span class="rms-name">Car</span><span class="rms-eta mono" id="rmsEta2">6m</span>
    </button>
  </div>
  <div class="rms-rail-row">
    <span class="rms-start-dot"></span>
    <div class="rms-bar">
      <div class="rms-bar-fill" id="rmsBarFill"></div>
      <div class="rms-bar-tip" id="rmsBarTip"></div>
    </div>
    <span class="rms-dist mono" id="rmsDist">1.8 km</span>
  </div>
</div>`,
    css: `
body {
  background: #050608;
}
[data-theme="light"] body, body[data-theme="light"] {
  background: #f8f9fb;
}
.rms-bg-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.rms-root {
  position: relative;
  z-index: 2;
  width: 496px;
  max-width: 92vw;
  display: flex;
  flex-direction: column;
  gap: 18px;
  user-select: none;
}
.rms-tabs {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
  padding: 6px;
  border-radius: 99px;
  background: linear-gradient(180deg, #121722, #080b11);
  border: 1px solid rgba(255,255,255,0.1);
  box-shadow: 0 24px 54px rgba(0,0,0,0.72), inset 0 1px 0 rgba(255,255,255,0.08);
}
[data-theme="light"] .rms-tabs {
  background: #141925;
}
.rms-glow {
  position: absolute;
  top: -22px;
  left: 6px;
  height: calc(100% + 44px);
  border-radius: 99px;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 85%, #38bdf8 15%) 0%, transparent 72%);
  opacity: 0.48;
  filter: blur(28px);
  pointer-events: none;
  will-change: transform;
}
.rms-pill {
  position: absolute;
  top: -6px;
  left: 6px;
  height: calc(100% + 12px);
  border-radius: 99px;
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 84%, #60a5fa 16%) 0%, color-mix(in srgb, var(--accent) 56%, #0c1f4a 44%) 60%, rgba(10,20,44,0.94) 100%);
  border: 1.2px solid rgba(147,197,253,0.72);
  box-shadow: 0 14px 36px color-mix(in srgb, var(--accent) 48%, transparent), inset 0 1.5px 0 rgba(224,242,254,0.68);
  pointer-events: none;
  will-change: transform;
}
.rms-pill-shine {
  position: absolute;
  top: 6px;
  left: 50%;
  width: 36%;
  height: 2.5px;
  border-radius: 99px;
  transform: translateX(-50%);
  background: rgba(255,255,255,0.72);
  filter: blur(0.4px);
}
.rms-tab {
  position: relative;
  z-index: 2;
  appearance: none;
  border: none;
  background: transparent;
  padding: 15px 14px;
  border-radius: 99px;
  font-size: 14.5px;
  font-weight: 600;
  color: rgba(148,163,184,0.74);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  cursor: pointer;
  transition: color 200ms ease;
}
.rms-tab.is-active {
  color: #ffffff;
}
.rms-eta {
  font-size: 12.5px;
  opacity: 0.72;
}
.rms-tab.is-active .rms-eta {
  opacity: 0.94;
}
.rms-rail-row {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 0 34px;
}
.rms-start-dot {
  width: 6.5px;
  height: 6.5px;
  border-radius: 50%;
  border: 1.6px solid var(--accent);
  flex-shrink: 0;
}
.rms-bar {
  position: relative;
  flex: 1;
  height: 3px;
  border-radius: 99px;
  background: rgba(148,163,184,0.22);
}
.rms-bar-fill {
  height: 100%;
  width: 38%;
  border-radius: 99px;
  background: linear-gradient(90deg, var(--accent), #93c5fd);
  box-shadow: 0 0 12px var(--accent);
}
.rms-bar-tip {
  position: absolute;
  top: 50%;
  left: 0;
  width: 10px;
  height: 10px;
  margin-top: -5px;
  margin-left: -5px;
  border-radius: 50%;
  background: #e0f2fe;
  box-shadow: 0 0 16px var(--accent), 0 0 6px #ffffff;
  will-change: transform;
}
.rms-dist {
  font-size: 12px;
  font-weight: 600;
  color: rgba(148,163,184,0.78);
  min-width: 46px;
  text-align: right;
}
`,
    js: `
const canvas = document.getElementById('rmsCanvas');
const ctx = canvas.getContext('2d');
const card = document.getElementById('rmsCard');
const tabsWrap = document.getElementById('rmsTabs');
const pill = document.getElementById('rmsPill');
const glow = document.getElementById('rmsGlow');
const tabs = Array.from(tabsWrap.querySelectorAll('.rms-tab'));
const fillEl = document.getElementById('rmsBarFill');
const tipEl = document.getElementById('rmsBarTip');
const distEl = document.getElementById('rmsDist');
const idle = FORMA.createIdleController(card, 2500);

const modes = [
  { mins: 24, km: 1.8, ratio: 0.34 },
  { mins: 9, km: 2.6, ratio: 0.62 },
  { mins: 6, km: 4.1, ratio: 0.90 },
];

let active = 0;
let dragging = false;
const tabSp = new FORMA.Spring(0, { stiffness: 220, damping: 22 });
const barSp = new FORMA.Spring(0.34, { stiffness: 200, damping: 23 });

function selectMode(i) {
  const clamped = Math.max(0, Math.min(2, i));
  active = clamped;
  tabSp.set(clamped);
  tabs.forEach((b, idx) => b.classList.toggle('is-active', idx === clamped));
  const scale = Number(FORMA.params.distanceKm) || 1.0;
  barSp.set(modes[clamped].ratio);
  distEl.textContent = (modes[clamped].km * scale).toFixed(1) + ' km';
  for (let k = 0; k < 3; k++) {
    const el = document.getElementById('rmsEta' + k);
    if (el) el.textContent = Math.max(2, Math.round(modes[k].mins * scale)) + 'm';
  }
}

function idxFromClientX(clientX) {
  const r = tabsWrap.getBoundingClientRect();
  return Math.floor(FORMA.clamp((clientX - r.left) / r.width, 0, 0.999) * 3);
}

tabs.forEach((b, i) => {
  b.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    idle.markInput();
    dragging = true;
    selectMode(i === active ? (i + 1) % 3 : i);
  });
});

card.addEventListener('pointerdown', (e) => {
  idle.markInput();
  dragging = true;
  selectMode(idxFromClientX(e.clientX));
});
window.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  idle.markInput();
  const next = idxFromClientX(e.clientX);
  if (next !== active) selectMode(next);
});
window.addEventListener('pointerup', () => { dragging = false; });

FORMA.onUpdate(() => selectMode(active));
selectMode(0);

let lastPhase = -1;
FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (idle.idle) {
    const cyc = t % 4.0;
    const phase = cyc < 1.0 ? 0 : cyc < 2.6 ? 1 : 2;
    if (phase !== lastPhase) {
      lastPhase = phase;
      selectMode(phase);
    }
  }
  const x = tabSp.step(dt);
  const stretch = 1 + Math.min(0.14, Math.abs(tabSp.velocity) * 0.024);
  const ratio = FORMA.clamp(barSp.step(dt), 0.1, 0.98);
  const bw = (tabsWrap.clientWidth - 12 - 12) / 3;
  pill.style.width = bw.toFixed(1) + 'px';
  glow.style.width = bw.toFixed(1) + 'px';
  const tx = x * (bw + 6);
  pill.style.transform = 'translateX(' + tx.toFixed(2) + 'px) scaleX(' + stretch.toFixed(3) + ')';
  glow.style.transform = 'translateX(' + tx.toFixed(2) + 'px)';

  fillEl.style.width = (ratio * 100).toFixed(1) + '%';
  const rw = fillEl.parentElement.clientWidth || 340;
  tipEl.style.transform = 'translateX(' + (ratio * rw).toFixed(1) + 'px)';

  const tr = tabsWrap.getBoundingClientRect();
  const gx = tr.left + 6 + tx + bw * 0.5;
  const gy = tr.top + tr.height * 0.5;
  const rad = ctx.createRadialGradient(gx, gy, 10, gx, gy, 240);
  rad.addColorStop(0, 'rgba(37,99,235,0.28)');
  rad.addColorStop(0.5, 'rgba(56,189,248,0.08)');
  rad.addColorStop(1, 'rgba(37,99,235,0)');
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, w, h);
});
`,
  },

  // 389. Daily Step Goal Pill
  {
    slug: 'motion-step-goal-pill',
    section: 'motion',
    group: 'lifestyle-iot',
    titleZh: '每日步数冲刺进度胶囊',
    titleEn: 'Daily Step Goal Pill',
    summaryZh: '纯净白底全圆角胶囊步数条，冰蓝至钴蓝梯度进度条与环形滑点丝滑推进并实时同步步数百分比。',
    summaryEn: 'Pure white full-stadium step goal capsule with ice-to-cobalt fill, gliding ring pip, and live 0–10k scale.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '能量进度色', labelEn: 'Step Accent', type: 'color', defaultValue: '#2563eb' },
      { key: 'goal', labelZh: '每日步数目标', labelEn: 'Daily Goal', type: 'range', defaultValue: 10000, min: 4000, max: 16000, step: 1000 },
    ],
    designNotes: {
      intentZh: '以全圆角纯白胶囊与清爽蓝阶进度条呈现每日步数冲刺进度，保留极简的苹果健康视觉留白。',
      intentEn: 'Frames daily step progress inside a crisp full-pill white capsule with cobalt fill and clean 2.5k milestone ticks.',
      useCasesZh: ['健康仪表盘步数胶囊', '运动锁屏小组件', '企业健走打卡进度'],
      useCasesEn: ['Health dashboard step pills', 'Fitness lock-screen widgets', 'Daily walk challenges'],
      engineeringZh: ['单一步数 Spring 驱动数字滚变、胶囊填充宽度与环形指示点，支持点击与横向拖拽实时预览。'],
      engineeringEn: ['A single Spring synchronizes formatted step count, percentage badge, bar fill, and gliding ring thumb.'],
    },
    html: `
<canvas class="sgp-bg-canvas" id="sgpCanvas"></canvas>
<div class="sgp-card" id="sgpCard">
  <div class="sgp-top">
    <div class="sgp-left">
      <div class="sgp-kicker"><span class="sgp-kdot"></span>DAILY STEP GOAL</div>
      <div class="sgp-val"><span class="mono" id="sgpVal">8,122</span><span class="sgp-goal mono" id="sgpGoal">/ 10k</span></div>
    </div>
    <div class="sgp-pct mono" id="sgpPct">81%</div>
  </div>
  <div class="sgp-track-wrap" id="sgpTrack">
    <div class="sgp-track">
      <div class="sgp-fill" id="sgpFill"></div>
    </div>
    <div class="sgp-thumb" id="sgpThumb"><span class="sgp-thumb-core"></span></div>
  </div>
  <div class="sgp-ticks mono" id="sgpTicks">
    <span>0</span><span>2.5k</span><span>5k</span><span>7.5k</span><span id="sgpTickEnd">10k</span>
  </div>
</div>`,
    css: `
body {
  background: #ffffff;
}
[data-theme="dark"] body, body[data-theme="dark"] {
  background: #050608;
}
.sgp-bg-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.sgp-card {
  position: relative;
  z-index: 2;
  width: 492px;
  max-width: 92vw;
  border-radius: 999px;
  padding: 28px 46px 24px;
  background: #ffffff;
  border: 1px solid rgba(15,23,42,0.065);
  box-shadow: 0 24px 54px rgba(37,99,235,0.085), 0 4px 16px rgba(15,23,42,0.045);
  cursor: ew-resize;
  touch-action: none;
  user-select: none;
}
[data-theme="dark"] .sgp-card {
  background: #141822;
  border-color: rgba(255,255,255,0.09);
  box-shadow: 0 26px 52px rgba(0,0,0,0.6);
}
.sgp-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
}
.sgp-kicker {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 10px;
  font-weight: 750;
  letter-spacing: 0.11em;
  color: #94a3b8;
  margin-bottom: 5px;
}
.sgp-kdot {
  width: 5.5px;
  height: 5.5px;
  border-radius: 50%;
  background: var(--accent);
}
.sgp-val {
  display: flex;
  align-items: baseline;
  gap: 6px;
  font-size: 32px;
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1;
  color: #0f172a;
}
[data-theme="dark"] .sgp-val { color: #f8fafc; }
.sgp-goal {
  font-size: 14px;
  font-weight: 600;
  color: #94a3b8;
}
.sgp-pct {
  padding: 6.5px 15px;
  border-radius: 99px;
  font-size: 13px;
  font-weight: 750;
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 10%, transparent);
  border: 1px solid color-mix(in srgb, var(--accent) 18%, transparent);
}
.sgp-track-wrap {
  position: relative;
  height: 22px;
  display: flex;
  align-items: center;
}
.sgp-track {
  width: 100%;
  height: 10px;
  border-radius: 99px;
  background: #edf1f7;
  overflow: hidden;
}
[data-theme="dark"] .sgp-track {
  background: rgba(255,255,255,0.09);
}
.sgp-fill {
  height: 100%;
  width: 81%;
  border-radius: 99px;
  background: linear-gradient(90deg, #93c5fd, var(--accent));
}
.sgp-thumb {
  position: absolute;
  top: 50%;
  left: 0;
  width: 21px;
  height: 21px;
  margin-top: -10.5px;
  margin-left: -10.5px;
  border-radius: 50%;
  background: #ffffff;
  border: 2.8px solid var(--accent);
  box-shadow: 0 0 0 5px color-mix(in srgb, var(--accent) 16%, transparent), 0 4px 12px rgba(37,99,235,0.32);
  display: flex;
  align-items: center;
  justify-content: center;
  will-change: transform;
}
.sgp-thumb-core {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--accent);
}
.sgp-ticks {
  margin-top: 8px;
  display: flex;
  justify-content: space-between;
  font-size: 10.5px;
  color: #94a3b8;
}
`,
    js: `
const canvas = document.getElementById('sgpCanvas');
const ctx = canvas.getContext('2d');
const card = document.getElementById('sgpCard');
const track = document.getElementById('sgpTrack');
const valEl = document.getElementById('sgpVal');
const goalEl = document.getElementById('sgpGoal');
const tickEnd = document.getElementById('sgpTickEnd');
const pctEl = document.getElementById('sgpPct');
const fillEl = document.getElementById('sgpFill');
const thumbEl = document.getElementById('sgpThumb');
const idle = FORMA.createIdleController(card, 2500);

const stepSp = new FORMA.Spring(6012, { stiffness: 120, damping: 20 });

function scrub(clientX) {
  const goal = Number(FORMA.params.goal) || 10000;
  const r = track.getBoundingClientRect();
  const ratio = FORMA.clamp((clientX - r.left) / r.width, 0.05, 1);
  stepSp.set(ratio * goal);
}

card.addEventListener('pointerdown', (e) => {
  idle.markInput();
  scrub(e.clientX);
});
card.addEventListener('pointermove', (e) => {
  idle.markInput();
  scrub(e.clientX);
});

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const goal = Number(FORMA.params.goal) || 10000;
  const gk = Math.round(goal / 1000) + 'k';
  goalEl.textContent = '/ ' + gk;
  tickEnd.textContent = gk;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (idle.idle) {
    const wave = 0.64 + Math.sin(t * 1.05 - 0.4) * 0.24;
    stepSp.set(FORMA.clamp(wave, 0.28, 0.94) * goal);
  }

  const steps = Math.max(0, stepSp.step(dt));
  const ratio = FORMA.clamp(steps / goal, 0, 1);

  valEl.textContent = Math.round(steps).toLocaleString('en-US');
  pctEl.textContent = Math.round(ratio * 100) + '%';
  fillEl.style.width = (ratio * 100).toFixed(2) + '%';
  const tw = track.clientWidth || 390;
  thumbEl.style.transform = 'translateX(' + (ratio * tw).toFixed(2) + 'px)';

  const tr = track.getBoundingClientRect();
  const gx = tr.left + ratio * tr.width;
  const gy = tr.top + tr.height * 0.5;
  const isDark = FORMA.theme === 'dark';
  const g = ctx.createRadialGradient(gx, gy, 10, gx, gy, 240);
  g.addColorStop(0, isDark ? 'rgba(59,130,246,0.16)' : 'rgba(37,99,235,0.06)');
  g.addColorStop(1, 'rgba(37,99,235,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
});
`,
  },

  // 390. HIIT Workout Interval Bar
  {
    slug: 'motion-workout-interval-bar',
    section: 'motion',
    group: 'lifestyle-iot',
    titleZh: 'HIIT 间歇训练倒计时条',
    titleEn: 'HIIT Workout Interval Bar',
    summaryZh: '暗黑五段式 HIIT 间歇训练时间轴条，发光冰蓝进度实时推进当前训练块并同步大号等宽倒计时。',
    summaryEn: 'Dark five-segment HIIT interval timeline card with luminous cyan active block fill, live countdown, and pause toggle.',
    tags: ['微交互', '暗黑质感', '暗色模式', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'workSec', labelZh: '训练时长(秒)', labelEn: 'Work Sec', type: 'range', defaultValue: 45, min: 15, max: 60, step: 5 },
      { key: 'restSec', labelZh: '休息时长(秒)', labelEn: 'Rest Sec', type: 'range', defaultValue: 15, min: 5, max: 30, step: 5 },
      { key: 'rounds', labelZh: '总回合数', labelEn: 'Total Rounds', type: 'range', defaultValue: 5, min: 3, max: 7, step: 1 },
    ],
    designNotes: {
      intentZh: '用五个分块直观呈现整组间歇训练结构，已完成块沉静收敛，当前块以明亮流光蓝渐进填充。',
      intentEn: 'Displays the full interval session as five sleek blocks with a luminous cyan-blue fill sweeping through the active round.',
      useCasesZh: ['HIIT / Tabata 训练计时器', '健身房电视看板条', 'Apple Watch 训练副屏'],
      useCasesEn: ['HIIT / Tabata timers', 'Gym display headers', 'Fitness companion overlays'],
      engineeringZh: ['在连续倒计时循环中推进当前训练段百分比，点击暂停钮可切换计时状态并保留精确剩余秒数。'],
      engineeringEn: ['Advances the active block fill continuously in sync with countdown seconds and supports click-to-pause.'],
    },
    html: `
<canvas class="hiit-bg-canvas" id="hiitCanvas"></canvas>
<div class="hiit-card" id="hiitCard">
  <div class="hiit-glow" id="hiitGlow"></div>
  <div class="hiit-top">
    <div class="hiit-phase-pill" id="hiitPill"><span class="hiit-dot"></span><span id="hiitPhase">Work · 3/5</span></div>
    <div class="hiit-right">
      <div class="hiit-time mono" id="hiitTime">00:25</div>
      <button class="hiit-pause" id="hiitPause" aria-label="Toggle pause">
        <svg id="hiitPauseIco" viewBox="0 0 12 12" width="12" height="12"><rect x="2.2" y="2" width="2.5" height="8" rx="0.8" fill="currentColor"/><rect x="7.3" y="2" width="2.5" height="8" rx="0.8" fill="currentColor"/></svg>
      </button>
    </div>
  </div>
  <div class="hiit-blocks" id="hiitBlocks"></div>
  <div class="hiit-foot mono">
    <span id="hiitNext">NEXT · REST 00:15</span>
    <span id="hiitSpec">45S WORK / 15S REST</span>
  </div>
</div>`,
    css: `
body {
  background: #050608;
}
[data-theme="light"] body, body[data-theme="light"] {
  background: #f8f9fb;
}
.hiit-bg-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.hiit-card {
  position: relative;
  z-index: 2;
  width: 494px;
  max-width: 92vw;
  border-radius: 24px;
  padding: 22px 26px 20px;
  background: linear-gradient(180deg, #111622, #080b11);
  border: 1px solid rgba(255,255,255,0.09);
  box-shadow: 0 28px 60px rgba(0,0,0,0.74), inset 0 1px 0 rgba(255,255,255,0.07);
  cursor: pointer;
  user-select: none;
  overflow: hidden;
}
[data-theme="light"] .hiit-card {
  background: linear-gradient(180deg, #161d2c, #0c101a);
}
.hiit-glow {
  position: absolute;
  left: 50%;
  top: 56%;
  width: 210px;
  height: 110px;
  transform: translate(-50%, -50%);
  background: radial-gradient(ellipse, rgba(56,189,248,0.36), transparent 72%);
  filter: blur(24px);
  pointer-events: none;
}
.hiit-top {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}
.hiit-phase-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5.5px 14px;
  border-radius: 99px;
  font-size: 12.5px;
  font-weight: 700;
  color: #93c5fd;
  background: rgba(59,130,246,0.14);
  border: 1px solid rgba(96,165,250,0.32);
}
.hiit-dot {
  width: 5.5px;
  height: 5.5px;
  border-radius: 50%;
  background: #60a5fa;
  box-shadow: 0 0 10px #38bdf8;
}
.hiit-right {
  display: flex;
  align-items: center;
  gap: 12px;
}
.hiit-time {
  font-size: 25px;
  font-weight: 750;
  letter-spacing: -0.025em;
  color: #f8fafc;
}
.hiit-pause {
  appearance: none;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid rgba(255,255,255,0.14);
  background: rgba(255,255,255,0.06);
  color: #cbd5e1;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 180ms ease, border-color 180ms ease;
}
.hiit-pause:hover {
  background: rgba(59,130,246,0.22);
  border-color: rgba(125,211,252,0.45);
}
.hiit-blocks {
  position: relative;
  z-index: 2;
  display: flex;
  gap: 9px;
  margin-bottom: 18px;
}
.hiit-blk {
  position: relative;
  height: 44px;
  border-radius: 12px;
  background: rgba(255,255,255,0.045);
  border: 1px solid rgba(255,255,255,0.07);
  overflow: hidden;
  transition: border-color 180ms ease, background-color 180ms ease;
}
.hiit-blk:hover {
  border-color: rgba(125,211,252,0.45);
}
.hiit-blk.is-work { flex: 1.55; }
.hiit-blk.is-rest { flex: 0.72; }
.hiit-blk.is-done {
  background: rgba(37,99,235,0.36);
  border-color: rgba(59,130,246,0.34);
}
.hiit-blk.is-active {
  border-color: rgba(125,211,252,0.52);
  background: rgba(15,23,42,0.88);
  box-shadow: 0 0 22px rgba(56,189,248,0.24);
}
.hiit-blk-fill {
  position: relative;
  height: 100%;
  width: 0%;
  border-radius: 10px;
  background: linear-gradient(90deg, #1d4ed8, #38bdf8 74%, #e0f2fe 100%);
  box-shadow: 0 0 20px rgba(56,189,248,0.82);
}
.hiit-foot {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: space-between;
  font-size: 10px;
  letter-spacing: 0.08em;
  color: rgba(148,163,184,0.58);
}
`,
    js: `
const canvas = document.getElementById('hiitCanvas');
const ctx = canvas.getContext('2d');
const card = document.getElementById('hiitCard');
const glowEl = document.getElementById('hiitGlow');
const phaseEl = document.getElementById('hiitPhase');
const timeEl = document.getElementById('hiitTime');
const pauseBtn = document.getElementById('hiitPause');
const blocksWrap = document.getElementById('hiitBlocks');
const nextEl = document.getElementById('hiitNext');
const specEl = document.getElementById('hiitSpec');
const idle = FORMA.createIdleController(card, 2600);

let activeIdx = 2;
let paused = false;
let rem = 26;
let activeFill = null;
let activeBlkEl = null;

function selectBlock(idx) {
  const total = Math.max(3, Math.round(Number(FORMA.params.rounds) || 5));
  activeIdx = Math.max(0, Math.min(total - 1, idx));
  const workSec = Number(FORMA.params.workSec) || 45;
  const restSec = Number(FORMA.params.restSec) || 15;
  rem = (activeIdx % 2 === 0 ? workSec : restSec) * 0.58;
  buildBlocks();
}

function buildBlocks() {
  const total = Math.max(3, Math.round(Number(FORMA.params.rounds) || 5));
  const workSec = Number(FORMA.params.workSec) || 45;
  const restSec = Number(FORMA.params.restSec) || 15;
  blocksWrap.innerHTML = '';
  activeFill = null;
  activeBlkEl = null;
  for (let i = 0; i < total; i++) {
    const blk = document.createElement('div');
    const isRestBlk = i % 2 === 1;
    blk.className = 'hiit-blk ' + (isRestBlk ? 'is-rest' : 'is-work') + (i < activeIdx ? ' is-done' : i === activeIdx ? ' is-active' : '');
    if (i === activeIdx) {
      const fill = document.createElement('div');
      fill.className = 'hiit-blk-fill';
      blk.appendChild(fill);
      activeFill = fill;
      activeBlkEl = blk;
    }
    blk.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      idle.markInput();
      selectBlock(i === activeIdx ? (i + 1) % total : i);
    });
    blk.addEventListener('pointerenter', () => {
      idle.markInput();
      if (i !== activeIdx) selectBlock(i);
    });
    blocksWrap.appendChild(blk);
  }
  const isWork = activeIdx % 2 === 0;
  phaseEl.textContent = (isWork ? 'Work · ' : 'Rest · ') + (activeIdx + 1) + '/' + total;
  nextEl.textContent = isWork ? ('NEXT · REST 00:' + String(restSec).padStart(2, '0')) : ('NEXT · WORK 00:' + String(workSec).padStart(2, '0'));
  specEl.textContent = workSec + 'S WORK / ' + restSec + 'S REST';
}

pauseBtn.addEventListener('pointerdown', (e) => {
  e.stopPropagation();
  idle.markInput();
  paused = !paused;
});

card.addEventListener('pointerdown', () => {
  idle.markInput();
  const total = Math.max(3, Math.round(Number(FORMA.params.rounds) || 5));
  selectBlock((activeIdx + 1) % total);
});

FORMA.onUpdate(buildBlocks);
buildBlocks();

FORMA.createLoop(({ dt }) => {
  const workSec = Number(FORMA.params.workSec) || 45;
  const restSec = Number(FORMA.params.restSec) || 15;
  const isWork = activeIdx % 2 === 0;
  const dur = isWork ? workSec : restSec;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (!paused) {
    rem -= dt * 2.4;
    if (rem <= 2) {
      rem = dur * 0.62;
    }
  }
  const progress = FORMA.clamp(1 - rem / dur, 0.14, 0.96);
  if (activeFill) {
    activeFill.style.width = (progress * 100).toFixed(1) + '%';
  }
  timeEl.textContent = '00:' + String(Math.max(0, Math.ceil(rem))).padStart(2, '0');

  if (activeBlkEl) {
    const br = activeBlkEl.getBoundingClientRect();
    const gx = br.left + br.width * progress;
    const gy = br.top + br.height * 0.5;
    const cr = card.getBoundingClientRect();
    glowEl.style.left = (gx - cr.left).toFixed(1) + 'px';
    const g = ctx.createRadialGradient(gx, gy, 10, gx, gy, 240);
    g.addColorStop(0, 'rgba(56,189,248,0.22)');
    g.addColorStop(0.5, 'rgba(37,99,235,0.07)');
    g.addColorStop(1, 'rgba(37,99,235,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }
});
`,
  },

  // 391. Dual-Axis Balance Reticle
  {
    slug: 'motion-posture-balance-dot',
    section: 'motion',
    group: 'lifestyle-iot',
    titleZh: '平衡水平气泡仪控件',
    titleEn: 'Dual-Axis Balance Reticle',
    summaryZh: '纯净白底全圆角精密双轴水平仪，蓝晶液泡在同心光学靶环中随倾角滑动，归零 0.0° 时绽放同心蓝环锁定光晕。',
    summaryEn: 'Sculpted white stadium-pill spirit level with liquid cobalt orb locking dead-center at 0.0° with concentric blue halo ripples.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '归零锁定色', labelEn: 'Level Lock Color', type: 'color', defaultValue: '#2563eb' },
      { key: 'tolerance', labelZh: '锁定容差(°)', labelEn: 'Snap Tolerance', type: 'range', defaultValue: 0.7, min: 0.3, max: 2.5, step: 0.1 },
      { key: 'damping', labelZh: '气泡阻尼', labelEn: 'Bubble Damping', type: 'range', defaultValue: 16, min: 8, max: 28, step: 2 },
    ],
    designNotes: {
      intentZh: '以珠光白精密胶囊与同心玻璃准星重塑双轴水平仪，左右分置俯仰细槽与倾角读数，归零瞬间点亮蓝色锁定波纹。',
      intentEn: 'Sculpts a pearl-white pill housing with pitch groove, concentric optical reticle, glossy sapphire orb, and 0.0° halo lock.',
      useCasesZh: ['相机水平姿态校准', '坐姿与脊柱平衡监测', '摄影云台调平控件'],
      useCasesEn: ['Camera level reticles', 'Posture balance monitors', 'Gimbal calibration UI'],
      engineeringZh: ['双轴 X/Y Spring 同步驱动主靶环液泡、左侧俯仰滑点及右侧横滚细标，落入容差区触发磁吸归零。'],
      engineeringEn: ['Dual X/Y Springs drive the optical orb, pitch rail dot, and roll bar with magnetic dead-center snap.'],
    },
    html: `
<canvas class="pbd-bg-canvas" id="pbdCanvas"></canvas>
<div class="pbd-pill" id="pbdWrap">
  <div class="pbd-pitch">
    <div class="pbd-pitch-track">
      <div class="pbd-pitch-mid"></div>
      <div class="pbd-pitch-dot" id="pbdPitchDot"></div>
    </div>
  </div>
  <div class="pbd-scope" id="pbdScope">
    <div class="pbd-ring r1"></div>
    <div class="pbd-ring r2"></div>
    <div class="pbd-ring r3"></div>
    <div class="pbd-cross-h"></div>
    <div class="pbd-cross-v"></div>
    <div class="pbd-lock-halo h1" id="pbdHalo1"></div>
    <div class="pbd-lock-halo h2" id="pbdHalo2"></div>
    <div class="pbd-bubble" id="pbdBubble"><span class="pbd-spec"></span></div>
  </div>
  <div class="pbd-read">
    <span class="pbd-status-dot" id="pbdStatusDot"></span>
    <span class="pbd-deg mono" id="pbdDeg">4.4°</span>
    <div class="pbd-roll-track">
      <div class="pbd-roll-dot" id="pbdRollDot"></div>
    </div>
  </div>
</div>`,
    css: `
body {
  background: #f8f9fb;
}
[data-theme="dark"] body, body[data-theme="dark"] {
  background: #050608;
}
.pbd-bg-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.pbd-pill {
  position: relative;
  z-index: 2;
  width: 454px;
  max-width: 92vw;
  height: 224px;
  border-radius: 999px;
  padding: 0 38px;
  background: linear-gradient(180deg, #ffffff 0%, #f3f6fb 100%);
  border: 1px solid rgba(15,23,42,0.068);
  box-shadow: 0 26px 56px rgba(15,23,42,0.085), 0 4px 14px rgba(37,99,235,0.055), inset 0 1px 0 #ffffff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: crosshair;
  touch-action: none;
  user-select: none;
}
[data-theme="dark"] .pbd-pill {
  background: linear-gradient(180deg, #161c28, #0d111a);
  border-color: rgba(255,255,255,0.1);
  box-shadow: 0 28px 54px rgba(0,0,0,0.64);
}
.pbd-pitch {
  width: 60px;
  display: flex;
  justify-content: center;
}
.pbd-pitch-track {
  position: relative;
  width: 5px;
  height: 70px;
  border-radius: 99px;
  background: rgba(148,163,184,0.22);
}
.pbd-pitch-mid {
  position: absolute;
  left: -4px;
  right: -4px;
  top: 50%;
  height: 1.2px;
  background: rgba(148,163,184,0.45);
}
.pbd-pitch-dot {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 8px;
  height: 8px;
  margin: -4px 0 0 -4px;
  border-radius: 50%;
  background: #64748b;
  transition: background-color 200ms ease, box-shadow 200ms ease;
  will-change: transform;
}
.pbd-pitch-dot.is-level {
  background: var(--accent);
  box-shadow: 0 0 10px var(--accent);
}
.pbd-scope {
  position: relative;
  width: 180px;
  height: 180px;
  flex-shrink: 0;
  border-radius: 50%;
  background: radial-gradient(circle at 50% 42%, #ffffff 0%, #eef3f9 68%, #e2eaf4 100%);
  border: 1px solid rgba(148,163,184,0.34);
  box-shadow: inset 0 6px 16px rgba(15,23,42,0.08), 0 1px 0 #ffffff;
  overflow: hidden;
}
[data-theme="dark"] .pbd-scope {
  background: radial-gradient(circle at 50% 42%, #1a2234, #0d121c);
  border-color: rgba(255,255,255,0.12);
}
.pbd-ring {
  position: absolute;
  left: 50%;
  top: 50%;
  border-radius: 50%;
  border: 1px solid rgba(148,163,184,0.24);
  transform: translate(-50%, -50%);
  pointer-events: none;
}
.pbd-ring.r1 { width: 136px; height: 136px; }
.pbd-ring.r2 { width: 88px; height: 88px; }
.pbd-ring.r3 { width: 42px; height: 42px; border-color: rgba(59,130,246,0.3); }
.pbd-cross-h, .pbd-cross-v {
  position: absolute;
  background: rgba(148,163,184,0.2);
  pointer-events: none;
}
.pbd-cross-h { left: 14px; right: 14px; top: 50%; height: 1px; }
.pbd-cross-v { top: 14px; bottom: 14px; left: 50%; width: 1px; }
.pbd-lock-halo {
  position: absolute;
  left: 50%;
  top: 50%;
  border-radius: 50%;
  transform: translate(-50%, -50%) scale(0.7);
  opacity: 0;
  pointer-events: none;
  transition: opacity 240ms ease, transform 300ms ease;
}
.pbd-lock-halo.h1 {
  width: 56px;
  height: 56px;
  border: 2.2px solid color-mix(in srgb, var(--accent) 55%, #7dd3fc);
  background: color-mix(in srgb, var(--accent) 14%, transparent);
}
.pbd-lock-halo.h2 {
  width: 90px;
  height: 90px;
  border: 1.4px solid color-mix(in srgb, var(--accent) 28%, transparent);
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 16%, transparent), transparent 72%);
}
.pbd-lock-halo.is-level {
  opacity: 1;
  transform: translate(-50%, -50%) scale(1);
}
.pbd-bubble {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 32px;
  height: 32px;
  margin: -16px 0 0 -16px;
  border-radius: 50%;
  background: radial-gradient(circle at 36% 32%, #93c5fd 0%, #3b82f6 48%, #1d4ed8 100%);
  box-shadow: 0 6px 16px rgba(37,99,235,0.48), inset 0 1.5px 3px rgba(255,255,255,0.75);
  will-change: transform;
}
.pbd-spec {
  position: absolute;
  top: 5.5px;
  left: 7px;
  width: 9px;
  height: 6px;
  border-radius: 50%;
  background: rgba(255,255,255,0.88);
  transform: rotate(-25deg);
}
.pbd-read {
  width: 66px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}
.pbd-status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #cbd5e1;
  transition: background-color 200ms ease, box-shadow 200ms ease;
}
.pbd-status-dot.is-level {
  background: var(--accent);
  box-shadow: 0 0 10px var(--accent);
}
.pbd-deg {
  font-size: 14.5px;
  font-weight: 750;
  color: #0f172a;
  transition: color 200ms ease;
}
[data-theme="dark"] .pbd-deg { color: #f8fafc; }
.pbd-deg.is-level {
  color: var(--accent);
}
.pbd-roll-track {
  position: relative;
  width: 44px;
  height: 4.5px;
  border-radius: 99px;
  background: rgba(148,163,184,0.22);
}
.pbd-roll-dot {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 7.5px;
  height: 7.5px;
  margin: -3.75px 0 0 -3.75px;
  border-radius: 50%;
  background: #64748b;
  transition: background-color 200ms ease;
  will-change: transform;
}
.pbd-roll-dot.is-level {
  background: var(--accent);
}
`,
    js: `
const canvas = document.getElementById('pbdCanvas');
const ctx = canvas.getContext('2d');
const wrap = document.getElementById('pbdWrap');
const scope = document.getElementById('pbdScope');
const bubble = document.getElementById('pbdBubble');
const halo1 = document.getElementById('pbdHalo1');
const halo2 = document.getElementById('pbdHalo2');
const pitchDot = document.getElementById('pbdPitchDot');
const rollDot = document.getElementById('pbdRollDot');
const statusDot = document.getElementById('pbdStatusDot');
const degEl = document.getElementById('pbdDeg');
const idle = FORMA.createIdleController(wrap, 2400);

const xSp = new FORMA.Spring(4.4, { stiffness: 125, damping: 16 });
const ySp = new FORMA.Spring(-2.2, { stiffness: 125, damping: 16 });

FORMA.onUpdate(() => {
  const d = Number(FORMA.params.damping) || 16;
  xSp.damping = d;
  ySp.damping = d;
});

function aim(e) {
  const r = scope.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;
  let dx = (e.clientX - cx) / (r.width * 0.36);
  let dy = (e.clientY - cy) / (r.height * 0.36);
  const mag = Math.hypot(dx, dy);
  if (mag > 1) { dx /= mag; dy /= mag; }
  xSp.set(dx * 8.0);
  ySp.set(dy * 8.0);
}

wrap.addEventListener('pointerdown', (e) => { idle.markInput(); aim(e); });
wrap.addEventListener('pointermove', (e) => {
  idle.markInput();
  aim(e);
});

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const tol = Number(FORMA.params.tolerance) || 0.7;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (idle.idle) {
    const ph = t % 4.4;
    if (ph < 1.1) {
      const k = 1 - ph / 1.1;
      xSp.set(4.5 * k + 0.6);
      ySp.set(-2.2 * k - 0.3);
    } else if (ph < 3.4) {
      xSp.set(0);
      ySp.set(0);
    } else {
      const k = (ph - 3.4) / 1.0;
      xSp.set(Math.cos(k * Math.PI * 0.5) * -4.2 + 4.2 * k);
      ySp.set(Math.sin(k * Math.PI) * 3.0);
    }
  }

  let dx = xSp.step(dt);
  let dy = ySp.step(dt);
  const dist = Math.hypot(dx, dy);
  const level = dist <= tol;
  if (level) {
    dx *= 0.12;
    dy *= 0.12;
  }

  const px = FORMA.clamp((dx / 8) * 54, -56, 56);
  const py = FORMA.clamp((dy / 8) * 54, -56, 56);
  const pulse = level ? 1 + Math.sin(t * 4.5) * 0.045 : 1;
  bubble.style.transform = 'translate(' + px.toFixed(2) + 'px,' + py.toFixed(2) + 'px) scale(' + pulse.toFixed(3) + ')';

  halo1.classList.toggle('is-level', level);
  halo2.classList.toggle('is-level', level);
  pitchDot.classList.toggle('is-level', level);
  rollDot.classList.toggle('is-level', level);
  statusDot.classList.toggle('is-level', level);
  degEl.classList.toggle('is-level', level);

  pitchDot.style.transform = 'translateY(' + FORMA.clamp((dy / 8) * 28, -28, 28).toFixed(1) + 'px)';
  rollDot.style.transform = 'translateX(' + FORMA.clamp((dx / 8) * 18, -18, 18).toFixed(1) + 'px)';
  degEl.textContent = (level ? '0.0' : dist.toFixed(1)) + '°';

  const sr = scope.getBoundingClientRect();
  const gx = sr.left + sr.width * 0.5 + px;
  const gy = sr.top + sr.height * 0.5 + py;
  const isDark = FORMA.theme === 'dark';
  const rad = ctx.createRadialGradient(gx, gy, 10, gx, gy, 240);
  rad.addColorStop(0, isDark ? 'rgba(59,130,246,' + (level ? '0.2' : '0.12') + ')' : 'rgba(37,99,235,' + (level ? '0.08' : '0.045') + ')');
  rad.addColorStop(1, 'rgba(37,99,235,0)');
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, w, h);
});
`,
  },

  // 392. Readiness Score Semi-Arc
  {
    slug: 'motion-vo2-readiness-arc',
    section: 'motion',
    group: 'lifestyle-iot',
    titleZh: '身体恢复就绪度半环卡',
    titleEn: 'Readiness Score Semi-Arc',
    summaryZh: '暗夜方形体能恢复就绪环，270° 流光蓝白渐变弧线扫动至 89 并联动底部 Ready 状态徽标。',
    summaryEn: 'Dark obsidian square readiness tile with 270° luminous blue-to-ice horseshoe arc, radial ticks, and Ready status pill.',
    tags: ['微交互', '暗黑质感', '暗色模式', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '主弧光色', labelEn: 'Arc Accent', type: 'color', defaultValue: '#3b82f6' },
      { key: 'score', labelZh: '就绪分数', labelEn: 'Readiness Score', type: 'range', defaultValue: 86, min: 30, max: 100, step: 1 },
    ],
    designNotes: {
      intentZh: '致敬 Apple Watch 方形表盘复杂度美学，以 270° 开口光弧、外圈微刻度与中央超大分数呈现晨间体能就绪态。',
      intentEn: 'Distills recovery readiness into a compact dark square tile with 270° glowing cobalt-white arc and radial bezel ticks.',
      useCasesZh: ['穿戴设备体能恢复卡', 'VO2 Max 与 HRV 汇总', '运动负荷建议面板'],
      useCasesEn: ['Wearable readiness cards', 'VO2 Max & HRV dashboards', 'Training load advisories'],
      engineeringZh: ['单分数 Spring 驱动 270° 弧长、明亮前端白蓝辉光端点及 Ready / Good / Recover 徽章。'],
      engineeringEn: ['One score Spring synchronizes the 270° arc stroke, luminous leading bloom, and readiness tier badge.'],
    },
    html: `
<canvas class="vra-bg-canvas" id="vraCanvas"></canvas>
<div class="vra-tile" id="vraCard">
  <div class="vra-ambient"></div>
  <div class="vra-gauge" id="vraGauge">
    <svg viewBox="0 0 216 216" width="292" height="292">
      <defs>
        <linearGradient id="vraGrad" gradientUnits="userSpaceOnUse" x1="56" y1="168" x2="176" y2="52">
          <stop offset="0%" stop-color="#1d4ed8" />
          <stop offset="38%" stop-color="var(--accent)" />
          <stop offset="76%" stop-color="#7dd3fc" />
          <stop offset="100%" stop-color="#f8fafc" />
        </linearGradient>
        <radialGradient id="vraTipGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.95" />
          <stop offset="42%" stop-color="#7dd3fc" stop-opacity="0.58" />
          <stop offset="100%" stop-color="#3b82f6" stop-opacity="0" />
        </radialGradient>
      </defs>
      <g id="vraTicks"></g>
      <circle cx="108" cy="108" r="68" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="10.5" stroke-linecap="round" stroke-dasharray="320.4 427.3" transform="rotate(135 108 108)" />
      <circle id="vraArc" cx="108" cy="108" r="68" fill="none" stroke="url(#vraGrad)" stroke-width="10.5" stroke-linecap="round" stroke-dasharray="320.4 427.3" stroke-dashoffset="48" transform="rotate(135 108 108)" style="filter:drop-shadow(0 0 12px rgba(96,165,250,0.78));" />
      <circle id="vraGlow" cx="164" cy="144" r="12" fill="url(#vraTipGlow)" />
    </svg>
    <div class="vra-center">
      <span class="vra-kicker">READINESS</span>
      <span class="vra-num mono" id="vraNum">86</span>
    </div>
    <div class="vra-pill" id="vraPill">
      <span class="vra-pdot"></span>
      <span id="vraTier">Ready</span>
    </div>
  </div>
</div>`,
    css: `
body {
  background: #040507;
}
[data-theme="light"] body, body[data-theme="light"] {
  background: #f8f9fb;
}
.vra-bg-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.vra-tile {
  position: relative;
  z-index: 2;
  width: 304px;
  height: 304px;
  border-radius: 34px;
  background: radial-gradient(circle at 50% 42%, rgba(59,130,246,0.14), transparent 64%), linear-gradient(180deg, #101520, #070a10);
  border: 1px solid rgba(255,255,255,0.065);
  box-shadow: 0 30px 64px rgba(0,0,0,0.76), inset 0 1px 0 rgba(255,255,255,0.06);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: ew-resize;
  touch-action: none;
  user-select: none;
}
[data-theme="light"] .vra-tile {
  background: linear-gradient(180deg, #151c2c, #0a0e18);
}
.vra-ambient {
  position: absolute;
  width: 230px;
  height: 230px;
  border-radius: 50%;
  background: radial-gradient(circle, var(--accent) 0%, transparent 72%);
  opacity: 0.2;
  filter: blur(34px);
  pointer-events: none;
}
.vra-gauge {
  position: relative;
  width: 292px;
  height: 292px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.vra-center {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding-bottom: 8px;
  pointer-events: none;
}
.vra-kicker {
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: rgba(148,163,184,0.7);
  margin-bottom: 4px;
}
.vra-num {
  font-size: 54px;
  font-weight: 750;
  line-height: 1;
  letter-spacing: -0.04em;
  color: #f8fafc;
}
.vra-pill {
  position: absolute;
  bottom: 32px;
  left: 50%;
  transform: translateX(-50%);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 15px;
  border-radius: 99px;
  background: rgba(37,99,235,0.18);
  border: 1px solid rgba(96,165,250,0.34);
  font-size: 11.5px;
  font-weight: 700;
  color: #93c5fd;
  pointer-events: none;
}
.vra-pdot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #60a5fa;
  box-shadow: 0 0 8px #38bdf8;
}
`,
    js: `
const canvas = document.getElementById('vraCanvas');
const ctx = canvas.getContext('2d');
const card = document.getElementById('vraCard');
const gauge = document.getElementById('vraGauge');
const ticksG = document.getElementById('vraTicks');
const arc = document.getElementById('vraArc');
const glow = document.getElementById('vraGlow');
const numEl = document.getElementById('vraNum');
const tierEl = document.getElementById('vraTier');
const idle = FORMA.createIdleController(card, 2500);

const NS = 'http://www.w3.org/2000/svg';
for (let i = 0; i <= 36; i++) {
  const deg = 135 + (i / 36) * 270;
  const rad = (deg * Math.PI) / 180;
  const major = i % 9 === 0;
  const r1 = major ? 79 : 81;
  const r2 = 85;
  const l = document.createElementNS(NS, 'line');
  l.setAttribute('x1', (108 + Math.cos(rad) * r1).toFixed(1));
  l.setAttribute('y1', (108 + Math.sin(rad) * r1).toFixed(1));
  l.setAttribute('x2', (108 + Math.cos(rad) * r2).toFixed(1));
  l.setAttribute('y2', (108 + Math.sin(rad) * r2).toFixed(1));
  l.setAttribute('stroke', major ? 'rgba(147,197,253,0.44)' : 'rgba(148,163,184,0.18)');
  l.setAttribute('stroke-width', major ? '1.3' : '0.9');
  l.setAttribute('stroke-linecap', 'round');
  ticksG.appendChild(l);
}

const CIRC = 2 * Math.PI * 68;
const ARC_MAX = CIRC * 0.75;
const scoreSp = new FORMA.Spring(66, { stiffness: 115, damping: 18 });

FORMA.onUpdate(() => {
  scoreSp.set(Number(FORMA.params.score) || 86);
});

function scrub(clientX) {
  const r = gauge.getBoundingClientRect();
  const u = FORMA.clamp((clientX - r.left) / r.width, 0.14, 1);
  scoreSp.set(Math.round(u * 100));
}

card.addEventListener('pointerdown', (e) => { idle.markInput(); scrub(e.clientX); });
card.addEventListener('pointermove', (e) => { idle.markInput(); scrub(e.clientX); });

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const target = Number(FORMA.params.score) || 86;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (idle.idle) {
    const ph = t % 4.6;
    if (ph < 0.8) scoreSp.set(66);
    else if (ph < 2.8) scoreSp.set(target);
    else scoreSp.set(Math.max(60, target - 8));
  }
  const sc = FORMA.clamp(scoreSp.step(dt), 10, 100);
  const u = sc / 100;

  const filled = ARC_MAX * u;
  arc.setAttribute('stroke-dasharray', filled.toFixed(2) + ' ' + CIRC.toFixed(2));
  arc.setAttribute('stroke-dashoffset', '0');

  const deg = 135 + u * 270;
  const rad = (deg * Math.PI) / 180;
  const tx = 108 + Math.cos(rad) * 68;
  const ty = 108 + Math.sin(rad) * 68;
  glow.setAttribute('cx', tx.toFixed(1));
  glow.setAttribute('cy', ty.toFixed(1));
  glow.setAttribute('r', (14 + Math.sin(t * 3.8) * 2).toFixed(1));

  numEl.textContent = String(Math.round(sc));
  tierEl.textContent = sc >= 70 ? 'Ready' : (sc >= 50 ? 'Steady' : 'Recover');

  const gr = gauge.getBoundingClientRect();
  const gx = gr.left + (tx / 216) * gr.width;
  const gy = gr.top + (ty / 216) * gr.height;
  const g = ctx.createRadialGradient(gx, gy, 10, gx, gy, 210);
  g.addColorStop(0, 'rgba(59,130,246,0.22)');
  g.addColorStop(1, 'rgba(59,130,246,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
});
`,
  },

  // 393. 16:8 Fasting Window Ring
  {
    slug: 'motion-fasting-window-ring',
    section: 'motion',
    group: 'lifestyle-iot',
    titleZh: '轻断食 16:8 窗口计时环',
    titleEn: '16:8 Fasting Window Ring',
    summaryZh: '纯净白底极简圆形 16:8 轻断食计时环，钴蓝至天蓝进度环配白色环形滑点实时显示已断食与距目标剩余时长。',
    summaryEn: 'Pure white sculpted circular 16:8 fasting ring with cobalt-to-sky gradient progress arc, ring thumb, and goal countdown.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '断食弧色', labelEn: 'Fasting Glow', type: 'color', defaultValue: '#2563eb' },
      { key: 'fastHours', labelZh: '断食目标(h)', labelEn: 'Fasting Goal', type: 'range', defaultValue: 16, min: 12, max: 20, step: 1 },
    ],
    designNotes: {
      intentZh: '以苹果健康风格的纯白雕琢圆盘承载 16:8 轻断食计时，蓝色渐变弧与中心清晰时长构成克制而优雅的视觉锚点。',
      intentEn: 'Frames 16:8 fasting progress in a standalone white circular dial with cobalt-sky sweep and crisp center time readout.',
      useCasesZh: ['轻断食 App 主仪表环', '代谢健康监测小组件', '营养计划时间窗控件'],
      useCasesEn: ['Intermittent fasting trackers', 'Metabolic health widgets', 'Nutrition window rings'],
      engineeringZh: ['圆环支持圆周拖拽预览任意断食小时数，单一时长 Spring 同步更新弧长、滑点与剩余目标时长。'],
      engineeringEn: ['Rotary atan2 scrub updates elapsed fasting time, arc stroke, thumb angle, and goal countdown via one Spring.'],
    },
    html: `
<canvas class="fwr-bg-canvas" id="fwrCanvas"></canvas>
<div class="fwr-root" id="fwrCard">
  <div class="fwr-ring" id="fwrRing">
    <svg viewBox="0 0 216 216" width="304" height="304">
      <defs>
        <linearGradient id="fwrGrad" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stop-color="var(--accent)" />
          <stop offset="55%" stop-color="#3b82f6" />
          <stop offset="100%" stop-color="#38bdf8" />
        </linearGradient>
      </defs>
      <circle cx="108" cy="108" r="98" fill="#ffffff" stroke="rgba(15,23,42,0.055)" stroke-width="1" id="fwrDisc" />
      <circle cx="108" cy="108" r="87" fill="none" stroke="rgba(148,163,184,0.14)" stroke-width="1" />
      <g id="fwrTicks"></g>
      <circle cx="108" cy="108" r="76" fill="none" stroke="#e9eff7" stroke-width="9.5" id="fwrBg" />
      <circle id="fwrProg" cx="108" cy="108" r="76" fill="none" stroke="url(#fwrGrad)" stroke-width="9.5" stroke-linecap="round" stroke-dasharray="477.52" stroke-dashoffset="180" transform="rotate(-90 108 108)" />
      <g id="fwrKnob" transform="translate(108 32)">
        <circle r="11" fill="rgba(56,189,248,0.22)" />
        <circle r="6.8" fill="#ffffff" stroke="#38bdf8" stroke-width="2.5" />
        <circle r="2.2" fill="#2563eb" />
      </g>
    </svg>
    <div class="fwr-center">
      <span class="fwr-pill" id="fwrPlan">FAST · 16:8</span>
      <span class="fwr-clock mono" id="fwrClock">14h 17m</span>
      <span class="fwr-sub mono" id="fwrLeft">1H 43M TO GOAL</span>
    </div>
  </div>
</div>`,
    css: `
body {
  background: #ffffff;
}
[data-theme="dark"] body, body[data-theme="dark"] {
  background: #050608;
}
.fwr-bg-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.fwr-root {
  position: relative;
  z-index: 2;
  width: 320px;
  height: 320px;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
}
.fwr-ring {
  position: relative;
  width: 304px;
  height: 304px;
  cursor: grab;
  touch-action: none;
  filter: drop-shadow(0 24px 46px rgba(37,99,235,0.09)) drop-shadow(0 5px 14px rgba(15,23,42,0.06));
}
.fwr-ring:active { cursor: grabbing; }
.fwr-center {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  pointer-events: none;
}
.fwr-pill {
  padding: 4px 12px;
  border-radius: 99px;
  background: color-mix(in srgb, var(--accent) 10%, transparent);
  color: var(--accent);
  font-size: 10.5px;
  font-weight: 750;
  letter-spacing: 0.08em;
}
.fwr-clock {
  font-size: 28px;
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.05;
  color: #0f172a;
}
[data-theme="dark"] .fwr-clock { color: #f8fafc; }
.fwr-sub {
  font-size: 9.5px;
  font-weight: 650;
  letter-spacing: 0.08em;
  color: #94a3b8;
}
`,
    js: `
const canvas = document.getElementById('fwrCanvas');
const ctx = canvas.getContext('2d');
const card = document.getElementById('fwrCard');
const ring = document.getElementById('fwrRing');
const disc = document.getElementById('fwrDisc');
const bgC = document.getElementById('fwrBg');
const ticksG = document.getElementById('fwrTicks');
const prog = document.getElementById('fwrProg');
const knob = document.getElementById('fwrKnob');
const planEl = document.getElementById('fwrPlan');
const clockEl = document.getElementById('fwrClock');
const leftEl = document.getElementById('fwrLeft');
const idle = FORMA.createIdleController(card, 2500);

const NS = 'http://www.w3.org/2000/svg';
for (let i = 0; i < 24; i++) {
  const ang = (i / 24) * Math.PI * 2 - Math.PI / 2;
  const major = i % 6 === 0;
  const r1 = major ? 85 : 86.5;
  const r2 = 89.5;
  const l = document.createElementNS(NS, 'line');
  l.setAttribute('x1', (108 + Math.cos(ang) * r1).toFixed(1));
  l.setAttribute('y1', (108 + Math.sin(ang) * r1).toFixed(1));
  l.setAttribute('x2', (108 + Math.cos(ang) * r2).toFixed(1));
  l.setAttribute('y2', (108 + Math.sin(ang) * r2).toFixed(1));
  l.setAttribute('stroke', major ? 'rgba(37,99,235,0.38)' : 'rgba(148,163,184,0.24)');
  l.setAttribute('stroke-width', major ? '1.35' : '0.95');
  l.setAttribute('stroke-linecap', 'round');
  ticksG.appendChild(l);
}

const CIRC = 2 * Math.PI * 76;
const hrSp = new FORMA.Spring(14.0, { stiffness: 130, damping: 20 });
let dragging = false;

function scrub(e) {
  const r = ring.getBoundingClientRect();
  let ang = Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) + Math.PI / 2;
  if (ang < 0) ang += Math.PI * 2;
  hrSp.set(FORMA.clamp((ang / (Math.PI * 2)) * 24, 1, 22));
}

ring.addEventListener('pointerdown', (e) => { idle.markInput(); dragging = true; scrub(e); });
ring.addEventListener('pointermove', (e) => { idle.markInput(); scrub(e); });
window.addEventListener('pointermove', (e) => { if (!dragging) return; idle.markInput(); scrub(e); });
window.addEventListener('pointerup', () => { dragging = false; });

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const fastGoal = Number(FORMA.params.fastHours) || 16;
  const eatGoal = 24 - fastGoal;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  disc.setAttribute('fill', FORMA.theme === 'dark' ? '#141822' : '#ffffff');
  bgC.setAttribute('stroke', FORMA.theme === 'dark' ? 'rgba(255,255,255,0.09)' : '#e9eff7');

  if (idle.idle) {
    const wave = 13.8 + Math.sin(t * 1.1) * 1.4;
    hrSp.set(FORMA.clamp(wave, 8, fastGoal - 0.2));
  }

  const hrs = FORMA.clamp(hrSp.step(dt), 0.5, 23.5);
  const ratio = hrs / 24;
  prog.setAttribute('stroke-dashoffset', (CIRC * (1 - ratio)).toFixed(2));

  const ang = ratio * Math.PI * 2 - Math.PI / 2;
  const kx = 108 + Math.cos(ang) * 76;
  const ky = 108 + Math.sin(ang) * 76;
  knob.setAttribute('transform', 'translate(' + kx.toFixed(1) + ' ' + ky.toFixed(1) + ')');

  const totalMin = Math.round(hrs * 60);
  const hh = Math.floor(totalMin / 60);
  const mm = totalMin % 60;
  clockEl.textContent = hh + 'h ' + String(mm).padStart(2, '0') + 'm';

  const remMin = Math.round(fastGoal * 60 - totalMin);
  if (remMin <= 0) {
    planEl.textContent = 'EAT · ' + eatGoal + 'H';
    const eatRem = Math.max(0, Math.round(24 * 60 - totalMin));
    leftEl.textContent = Math.floor(eatRem / 60) + 'H ' + String(eatRem % 60).padStart(2, '0') + 'M WINDOW';
  } else {
    planEl.textContent = 'FAST · ' + fastGoal + ':' + eatGoal;
    leftEl.textContent = Math.floor(remMin / 60) + 'H ' + String(remMin % 60).padStart(2, '0') + 'M TO GOAL';
  }

  const rr = ring.getBoundingClientRect();
  const gx = rr.left + (kx / 216) * rr.width;
  const gy = rr.top + (ky / 216) * rr.height;
  const isDark = FORMA.theme === 'dark';
  const rad = ctx.createRadialGradient(gx, gy, 10, gx, gy, 220);
  rad.addColorStop(0, isDark ? 'rgba(56,189,248,0.16)' : 'rgba(56,189,248,0.065)');
  rad.addColorStop(1, 'rgba(56,189,248,0)');
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, w, h);
});
`,
  },

  // 394. 3-Track Ambient Noise Mixer
  {
    slug: 'motion-focus-noise-mixer',
    section: 'motion',
    group: 'lifestyle-iot',
    titleZh: '白噪音三轨混音胶囊',
    titleEn: '3-Track Ambient Noise Mixer',
    summaryZh: '暗黑三轨环境声景纵滑混音盘，Rain / Wind / Wave 三枚流光蓝柱与顶部 3CH 混合比例同步起伏。',
    summaryEn: 'Dark three-channel Rain / Wind / Wave luminous blue vertical fader deck with top indicator LEDs and live 3CH mix readout.',
    tags: ['微交互', '暗黑质感', '暗色模式', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '声波主色', labelEn: 'Wave Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'master', labelZh: '总输出增益', labelEn: 'Master Gain', type: 'range', defaultValue: 1.0, min: 0.4, max: 1.3, step: 0.05 },
    ],
    designNotes: {
      intentZh: '以极简暗黑内凹胶囊滑槽搭配冰蓝发光柱体，打造冷静沉浸的专注声景三轨调音体验。',
      intentEn: 'Pairs recessed obsidian pill fader wells with glowing cobalt-ice vertical bars and live 3-channel average readout.',
      useCasesZh: ['专注番茄钟环境音', '助眠白噪音混音器', '冥想声景调节胶囊'],
      useCasesEn: ['Focus soundscape mixers', 'Sleep noise blends', 'Meditation audio capsules'],
      engineeringZh: ['三条通道独立维护弹簧推子值，支持上下拖拽调节并实时汇总至顶栏 3CH 胶囊。'],
      engineeringEn: ['Three independent channel Springs support vertical drag scrubbing while updating the top 3CH mix badge.'],
    },
    html: `
<canvas class="fnm-bg-canvas" id="fnmCanvas"></canvas>
<div class="fnm-card" id="fnmCard">
  <div class="fnm-head">
    <div class="fnm-kicker"><span class="fnm-kdot"></span>AMBIENT MIX</div>
    <div class="fnm-avg mono" id="fnmAvg">3CH · 65%</div>
  </div>
  <div class="fnm-faders" id="fnmFaders">
    <div class="fnm-col" data-ch="0">
      <div class="fnm-led"><span></span></div>
      <div class="fnm-track"><div class="fnm-fill"></div></div>
      <span class="fnm-lbl">Rain</span>
      <span class="fnm-pct mono">74%</span>
    </div>
    <div class="fnm-col" data-ch="1">
      <div class="fnm-led"><span></span></div>
      <div class="fnm-track"><div class="fnm-fill"></div></div>
      <span class="fnm-lbl">Wind</span>
      <span class="fnm-pct mono">54%</span>
    </div>
    <div class="fnm-col" data-ch="2">
      <div class="fnm-led"><span></span></div>
      <div class="fnm-track"><div class="fnm-fill"></div></div>
      <span class="fnm-lbl">Wave</span>
      <span class="fnm-pct mono">72%</span>
    </div>
  </div>
</div>`,
    css: `
body {
  background: #050608;
}
[data-theme="light"] body, body[data-theme="light"] {
  background: #f8f9fb;
}
.fnm-bg-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.fnm-card {
  position: relative;
  z-index: 2;
  width: 376px;
  max-width: 92vw;
  border-radius: 26px;
  padding: 18px 24px 20px;
  background: radial-gradient(circle at 50% 60%, rgba(56,189,248,0.12), transparent 65%), linear-gradient(180deg, #101520, #070a10);
  border: 1px solid rgba(255,255,255,0.085);
  box-shadow: 0 28px 60px rgba(0,0,0,0.74), inset 0 1px 0 rgba(255,255,255,0.07);
  user-select: none;
}
[data-theme="light"] .fnm-card {
  background: linear-gradient(180deg, #151c2c, #0a0e18);
}
.fnm-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
}
.fnm-kicker {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 11px;
  font-weight: 750;
  letter-spacing: 0.12em;
  color: rgba(226,232,240,0.88);
}
.fnm-kdot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 10px var(--accent);
}
.fnm-avg {
  padding: 4.5px 13px;
  border-radius: 99px;
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.09);
  font-size: 11px;
  font-weight: 700;
  color: rgba(148,163,184,0.88);
}
.fnm-faders {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}
.fnm-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: ns-resize;
  touch-action: none;
}
.fnm-led {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: rgba(56,189,248,0.09);
  border: 1px solid rgba(125,211,252,0.16);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 14px;
}
.fnm-led span {
  width: 5.5px;
  height: 5.5px;
  border-radius: 50%;
  background: #7dd3fc;
  box-shadow: 0 0 10px var(--accent);
}
.fnm-track {
  position: relative;
  width: 34px;
  height: 118px;
  border-radius: 99px;
  background: linear-gradient(180deg, #06080e, #0c111b);
  border: 1px solid rgba(255,255,255,0.085);
  box-shadow: inset 0 6px 14px rgba(0,0,0,0.78);
  padding: 3px;
  display: flex;
  align-items: flex-end;
  margin-bottom: 11px;
}
.fnm-fill {
  width: 100%;
  height: 60%;
  border-radius: 10px 10px 99px 99px;
  background: linear-gradient(0deg, #1d4ed8 0%, var(--accent) 72%, #bae6fd 100%);
  box-shadow: 0 0 22px color-mix(in srgb, var(--accent) 56%, transparent);
  position: relative;
}
.fnm-fill::after {
  content: '';
  position: absolute;
  top: 2px;
  left: 50%;
  width: 18px;
  height: 3.5px;
  margin-left: -9px;
  border-radius: 99px;
  background: #ffffff;
  box-shadow: 0 0 10px rgba(224,242,254,0.95);
}
.fnm-lbl {
  font-size: 13px;
  font-weight: 600;
  color: rgba(226,232,240,0.88);
  line-height: 1.25;
}
.fnm-pct {
  font-size: 11px;
  color: rgba(148,163,184,0.62);
  margin-top: 2px;
}
`,
    js: `
const canvas = document.getElementById('fnmCanvas');
const ctx = canvas.getContext('2d');
const card = document.getElementById('fnmCard');
const avgEl = document.getElementById('fnmAvg');
const cols = Array.from(card.querySelectorAll('.fnm-col'));
const idle = FORMA.createIdleController(card, 2400);

const chSp = [
  new FORMA.Spring(0.74, { stiffness: 150, damping: 20 }),
  new FORMA.Spring(0.54, { stiffness: 150, damping: 20 }),
  new FORMA.Spring(0.72, { stiffness: 150, damping: 20 }),
];

let activeCh = -1;
function setChannel(ch, clientY) {
  const track = cols[ch].querySelector('.fnm-track');
  const r = track.getBoundingClientRect();
  const v = FORMA.clamp(1 - (clientY - r.top) / r.height, 0.14, 1);
  chSp[ch].set(v);
}

cols.forEach((col, i) => {
  col.addEventListener('pointerdown', (e) => {
    idle.markInput();
    activeCh = i;
    setChannel(i, e.clientY);
  });
  col.addEventListener('pointermove', (e) => {
    if (activeCh >= 0) return;
    idle.markInput();
    setChannel(i, e.clientY);
  });
});
window.addEventListener('pointermove', (e) => {
  if (activeCh < 0) return;
  idle.markInput();
  setChannel(activeCh, e.clientY);
});
window.addEventListener('pointerup', () => { activeCh = -1; });

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const master = Number(FORMA.params.master) || 1.0;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (idle.idle) {
    chSp[0].set(FORMA.clamp((0.68 + Math.cos(t * 0.95) * 0.14) * master, 0.18, 0.95));
    chSp[1].set(FORMA.clamp((0.56 + Math.sin(t * 1.1 - 0.8) * 0.16) * master, 0.18, 0.95));
    chSp[2].set(FORMA.clamp((0.64 + Math.cos(t * 1.2 + 0.3) * 0.15) * master, 0.18, 0.95));
  }
  const vals = chSp.map((sp) => FORMA.clamp(sp.step(dt), 0.1, 1));
  cols.forEach((col, i) => {
    col.querySelector('.fnm-fill').style.height = (vals[i] * 100).toFixed(1) + '%';
    col.querySelector('.fnm-pct').textContent = Math.round(vals[i] * 100) + '%';
    col.querySelector('.fnm-led span').style.opacity = (0.35 + vals[i] * 0.65).toFixed(2);
  });
  const avg = Math.round(((vals[0] + vals[1] + vals[2]) / 3) * 100);
  avgEl.textContent = '3CH · ' + avg + '%';

  const rad = ctx.createRadialGradient(w * 0.5, h * 0.52, 20, w * 0.5, h * 0.52, 290);
  rad.addColorStop(0, 'rgba(56,189,248,' + (0.1 + (avg / 100) * 0.12).toFixed(3) + ')');
  rad.addColorStop(1, 'rgba(37,99,235,0)');
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, w, h);
});
`,
  },

  // 395. Smart Home 2x2 Scene Tiles
  {
    slug: 'motion-scene-mode-tiles',
    section: 'motion',
    group: 'lifestyle-iot',
    titleZh: '全屋场景模式四宫格',
    titleEn: 'Smart Home 2×2 Scene Tiles',
    summaryZh: '纯净白底 2×2 苹果 HomeKit 场景磁贴，切换 Morning / Focus / Cinema / Night 时点亮钴蓝描边与柔和冰蓝扩散光晕。',
    summaryEn: 'Clean floating 2×2 white HomeKit scene tiles (Morning / Focus / Cinema / Night) illuminating a crisp cobalt border and ambient sky bloom.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'glowStrength', labelZh: '环境辉光强度', labelEn: 'Ambient Glow', type: 'range', defaultValue: 1.0, min: 0.4, max: 1.5, step: 0.1 },
      { key: 'stiffness', labelZh: '按压弹性', labelEn: 'Press Spring', type: 'range', defaultValue: 340, min: 180, max: 480, step: 20 },
    ],
    designNotes: {
      intentZh: '去除厚重外框，让四枚纯白家居场景卡片直接悬浮在画布上，激活项以清晰钴蓝描边与柔和蓝晕脱颖而出。',
      intentEn: 'Floats four minimal white HomeKit tiles directly on the canvas with a luminous cobalt outline and soft blue ambient shadow on the active scene.',
      useCasesZh: ['HomeKit 全屋中控面板', '酒店客房智能开关', '桌面氛围模式切换'],
      useCasesEn: ['HomeKit scene controls', 'Smart hotel room panels', 'Ambient lighting switchers'],
      engineeringZh: ['每块磁贴维护独立按压回弹 Spring，支持点选任意场景并平滑交接蓝色描边与状态光点。'],
      engineeringEn: ['Per-tile scale Springs deliver tactile click detents while smoothly handing off the active cobalt highlight.'],
    },
    html: `
<canvas class="smt-bg-canvas" id="smtCanvas"></canvas>
<div class="smt-grid" id="smtShell">
  <button class="smt-tile is-on" data-i="0">
    <div class="smt-top">
      <span class="smt-ico"><svg viewBox="0 0 18 18" width="18" height="18"><path d="M3 12.5 H15 M5.2 12.5 A3.8 3.8 0 0 1 12.8 12.5 M9 4.5 V6.2 M4.6 7.4 L5.8 8.6 M13.4 7.4 L12.2 8.6" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg></span>
      <span class="smt-dot"></span>
    </div>
    <div class="smt-name">Morning</div>
    <div class="smt-sub">Daylight 85%</div>
  </button>
  <button class="smt-tile" data-i="1">
    <div class="smt-top">
      <span class="smt-ico"><svg viewBox="0 0 18 18" width="18" height="18"><circle cx="9" cy="9" r="5.2" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="9" cy="9" r="1.8" fill="currentColor"/></svg></span>
      <span class="smt-dot"></span>
    </div>
    <div class="smt-name">Focus</div>
    <div class="smt-sub">Crisp 5200K</div>
  </button>
  <button class="smt-tile" data-i="2">
    <div class="smt-top">
      <span class="smt-ico"><svg viewBox="0 0 18 18" width="18" height="18"><rect x="3" y="4.2" width="12" height="9.6" rx="2.4" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M7.6 6.8 L11.4 9 L7.6 11.2 Z" fill="currentColor"/></svg></span>
      <span class="smt-dot"></span>
    </div>
    <div class="smt-name">Cinema</div>
    <div class="smt-sub">Ambient 20%</div>
  </button>
  <button class="smt-tile" data-i="3">
    <div class="smt-top">
      <span class="smt-ico"><svg viewBox="0 0 18 18" width="18" height="18"><path d="M11.8 11.8 A4.8 4.8 0 0 1 6.2 6.2 A5.2 5.2 0 1 0 11.8 11.8 Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><circle cx="12.6" cy="5.4" r="1" fill="currentColor"/></svg></span>
      <span class="smt-dot"></span>
    </div>
    <div class="smt-name">Night</div>
    <div class="smt-sub">Standby 0%</div>
  </button>
</div>`,
    css: `
body {
  background: #ffffff;
}
[data-theme="dark"] body, body[data-theme="dark"] {
  background: #050608;
}
.smt-bg-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.smt-grid {
  position: relative;
  z-index: 2;
  width: 424px;
  max-width: 92vw;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
  user-select: none;
}
.smt-tile {
  position: relative;
  appearance: none;
  text-align: left;
  padding: 20px 22px 22px;
  border-radius: 22px;
  background: #ffffff;
  border: 1.4px solid rgba(15,23,42,0.068);
  box-shadow: 0 8px 24px rgba(15,23,42,0.045);
  cursor: pointer;
  will-change: transform;
  transition: background 240ms ease, border-color 240ms ease, box-shadow 240ms ease;
}
.smt-tile:not(.is-on):hover {
  border-color: rgba(59,130,246,0.34);
}
[data-theme="dark"] .smt-tile {
  background: #141822;
  border-color: rgba(255,255,255,0.08);
}
.smt-tile.is-on {
  background: linear-gradient(145deg, rgba(59,130,246,0.14) 0%, rgba(239,246,255,0.78) 50%, #ffffff 100%);
  border-color: rgba(59,130,246,0.85);
  box-shadow: 0 14px 36px rgba(59,130,246,0.3), 0 0 22px rgba(59,130,246,0.16), 0 0 0 1px rgba(59,130,246,0.16);
}
[data-theme="dark"] .smt-tile.is-on {
  background: linear-gradient(155deg, rgba(59,130,246,0.22), #141822);
}
.smt-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 22px;
}
.smt-ico {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: #f1f5f9;
  color: #64748b;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 220ms ease, color 220ms ease;
}
[data-theme="dark"] .smt-ico {
  background: rgba(255,255,255,0.07);
  color: #94a3b8;
}
.smt-tile.is-on .smt-ico {
  background: rgba(37,99,235,0.14);
  color: #2563eb;
}
.smt-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: rgba(148,163,184,0.26);
  transition: background-color 220ms ease, box-shadow 220ms ease;
}
.smt-tile.is-on .smt-dot {
  background: #2563eb;
  box-shadow: 0 0 10px rgba(37,99,235,0.68);
}
.smt-name {
  font-size: 16.5px;
  font-weight: 700;
  color: #0f172a;
  line-height: 1.2;
}
[data-theme="dark"] .smt-name { color: #f8fafc; }
.smt-sub {
  margin-top: 3px;
  font-size: 12.5px;
  font-weight: 550;
  color: #94a3b8;
  transition: color 220ms ease;
}
.smt-tile.is-on .smt-sub {
  color: #2563eb;
}
`,
    js: `
const canvas = document.getElementById('smtCanvas');
const ctx = canvas.getContext('2d');
const shell = document.getElementById('smtShell');
const tiles = Array.from(shell.querySelectorAll('.smt-tile'));
const idle = FORMA.createIdleController(shell, 2500);

let current = 0;
const scaleSp = tiles.map(() => new FORMA.Spring(1, { stiffness: 340, damping: 18 }));

function activate(idx) {
  current = idx;
  tiles.forEach((t, i) => t.classList.toggle('is-on', i === idx));
  scaleSp[idx].value = 0.94;
  scaleSp[idx].target = 1;
  scaleSp[idx].impulse(2.6);
}

tiles.forEach((tile, i) => {
  tile.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    idle.markInput();
    activate(i === current ? (i + 1) % tiles.length : i);
  });
});

shell.addEventListener('pointerdown', () => {
  idle.markInput();
  activate((current + 1) % tiles.length);
});

FORMA.onUpdate(() => {
  const st = Number(FORMA.params.stiffness) || 340;
  scaleSp.forEach((s) => { s.stiffness = st; });
});
activate(0);

let lastStep = -1;
FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const strength = Number(FORMA.params.glowStrength) || 1.0;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (idle.idle) {
    const step = Math.floor(t / 1.1);
    if (step !== lastStep) {
      lastStep = step;
      activate(step % tiles.length);
    }
  }
  for (let i = 0; i < tiles.length; i++) {
    const sc = scaleSp[i].step(dt);
    tiles[i].style.transform = 'scale(' + sc.toFixed(3) + ')';
    if (i === current) {
      const alpha = FORMA.clamp(0.24 * strength, 0.08, 0.4);
      tiles[i].style.boxShadow = '0 14px 36px rgba(59,130,246,' + alpha.toFixed(2) + '), 0 0 0 1px rgba(59,130,246,0.16)';
    } else {
      tiles[i].style.boxShadow = '';
    }
  }

  const activeTile = tiles[current];
  if (activeTile) {
    const r = activeTile.getBoundingClientRect();
    const gx = r.left + r.width * 0.5;
    const gy = r.top + r.height * 0.5;
    const isDark = FORMA.theme === 'dark';
    const g = ctx.createRadialGradient(gx, gy, 14, gx, gy, 240);
    g.addColorStop(0, isDark ? 'rgba(59,130,246,0.18)' : 'rgba(59,130,246,0.065)');
    g.addColorStop(1, 'rgba(59,130,246,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }
});
`,
  },

  // 396. Multi-Room Speaker Volume
  {
    slug: 'motion-speaker-zone-mix',
    section: 'motion',
    group: 'lifestyle-iot',
    titleZh: '多房间音响分区音量条',
    titleEn: 'Multi-Room Speaker Volume',
    summaryZh: '暗夜多房间音响分区混控卡，Studio / Living / Desk 三条流光蓝音轨支持拖拽调节与聚焦高亮。',
    summaryEn: 'Dark obsidian multi-room speaker mix card with luminous blue Studio / Living / Desk sliders and active zone focus.',
    tags: ['微交互', '暗黑质感', '暗色模式', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '音量条色', labelEn: 'Volume Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'linked', labelZh: '多区联动', labelEn: 'Link Zones', type: 'toggle', defaultValue: true },
    ],
    designNotes: {
      intentZh: '以暗黑石板面板呈现三房间音轨，当前调节分区点亮冰蓝描边与明亮光束，顶栏实时汇总 3 ZONES 平均电平。',
      intentEn: 'Highlights the focused audio zone with a glowing blue frame and beam while keeping secondary rooms calm and legible.',
      useCasesZh: ['全屋 AirPlay 音响控制', '家庭影院分轨音量', '智能中控台音频卡'],
      useCasesEn: ['AirPlay multi-room panels', 'Smart speaker groups', 'Home audio dashboards'],
      engineeringZh: ['每房间独立弹簧滑条，开启联动时按比例微调其它分区并实时计算三区平均音量。'],
      engineeringEn: ['Per-zone Springs support proportional linked dragging while updating the live 3-zone average header.'],
    },
    html: `
<canvas class="szm-bg-canvas" id="szmCanvas"></canvas>
<div class="szm-card" id="szmCard">
  <div class="szm-head">
    <span class="szm-kicker"><span class="szm-kdot"></span>MULTI-ROOM MIX</span>
    <span class="szm-meta mono" id="szmMeta">3 ZONES · 62%</span>
  </div>
  <div class="szm-list">
    <div class="szm-row is-active" data-z="0">
      <div class="szm-row-top">
        <span class="szm-name"><span class="szm-dot"></span>Studio</span>
        <span class="szm-val mono">78%</span>
      </div>
      <div class="szm-track">
        <div class="szm-fill"></div>
        <div class="szm-tip"></div>
      </div>
    </div>
    <div class="szm-row" data-z="1">
      <div class="szm-row-top">
        <span class="szm-name"><span class="szm-dot"></span>Living</span>
        <span class="szm-val mono">48%</span>
      </div>
      <div class="szm-track">
        <div class="szm-fill"></div>
        <div class="szm-tip"></div>
      </div>
    </div>
    <div class="szm-row" data-z="2">
      <div class="szm-row-top">
        <span class="szm-name"><span class="szm-dot"></span>Desk</span>
        <span class="szm-val mono">62%</span>
      </div>
      <div class="szm-track">
        <div class="szm-fill"></div>
        <div class="szm-tip"></div>
      </div>
    </div>
  </div>
</div>`,
    css: `
body {
  background: #050608;
}
[data-theme="light"] body, body[data-theme="light"] {
  background: #f8f9fb;
}
.szm-bg-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.szm-card {
  position: relative;
  z-index: 2;
  width: 396px;
  max-width: 92vw;
  border-radius: 24px;
  padding: 18px 20px 18px;
  background: linear-gradient(180deg, #101520, #070a10);
  border: 1px solid rgba(255,255,255,0.085);
  box-shadow: 0 28px 60px rgba(0,0,0,0.74), inset 0 1px 0 rgba(255,255,255,0.07);
  user-select: none;
}
[data-theme="light"] .szm-card {
  background: linear-gradient(180deg, #151c2c, #0a0e18);
}
.szm-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 13px;
  padding: 0 3px;
}
.szm-kicker {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 10.5px;
  font-weight: 750;
  letter-spacing: 0.12em;
  color: rgba(226,232,240,0.88);
}
.szm-kdot {
  width: 5.5px;
  height: 5.5px;
  border-radius: 50%;
  background: var(--accent);
}
.szm-meta {
  font-size: 10.5px;
  font-weight: 650;
  letter-spacing: 0.08em;
  color: rgba(148,163,184,0.68);
}
.szm-list {
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.szm-row {
  padding: 12px 15px 14px;
  border-radius: 15px;
  background: rgba(255,255,255,0.025);
  border: 1px solid rgba(255,255,255,0.06);
  cursor: ew-resize;
  touch-action: none;
  transition: background 220ms ease, border-color 220ms ease, box-shadow 220ms ease;
}
.szm-row.is-active {
  background: linear-gradient(90deg, rgba(37,99,235,0.18), rgba(15,23,42,0.58));
  border-color: rgba(96,165,250,0.52);
  box-shadow: 0 8px 26px rgba(37,99,235,0.2), inset 0 1px 0 rgba(191,219,254,0.2);
}
.szm-row-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}
.szm-name {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
  color: rgba(148,163,184,0.82);
  transition: color 200ms ease;
}
.szm-row.is-active .szm-name {
  color: #f8fafc;
}
.szm-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(148,163,184,0.38);
  transition: background-color 200ms ease, box-shadow 200ms ease;
}
.szm-row.is-active .szm-dot {
  background: #60a5fa;
  box-shadow: 0 0 10px var(--accent);
}
.szm-val {
  font-size: 13px;
  font-weight: 650;
  color: rgba(148,163,184,0.7);
  transition: color 200ms ease;
}
.szm-row.is-active .szm-val {
  color: #e0f2fe;
}
.szm-track {
  position: relative;
  height: 5px;
  border-radius: 99px;
  background: rgba(255,255,255,0.085);
}
.szm-fill {
  height: 100%;
  width: 65%;
  border-radius: 99px;
  background: linear-gradient(90deg, rgba(37,99,235,0.65), rgba(96,165,250,0.82));
}
.szm-row.is-active .szm-fill {
  background: linear-gradient(90deg, #2563eb, var(--accent) 72%, #e0f2fe 100%);
  box-shadow: 0 0 14px var(--accent);
}
.szm-tip {
  position: absolute;
  top: 50%;
  left: 0;
  width: 9px;
  height: 9px;
  margin: -4.5px 0 0 -4.5px;
  border-radius: 50%;
  background: #cbd5e1;
  opacity: 0.72;
  will-change: transform;
}
.szm-row.is-active .szm-tip {
  width: 12px;
  height: 12px;
  margin: -6px 0 0 -6px;
  background: #ffffff;
  opacity: 1;
  box-shadow: 0 0 14px var(--accent);
}
`,
    js: `
const canvas = document.getElementById('szmCanvas');
const ctx = canvas.getContext('2d');
const card = document.getElementById('szmCard');
const metaEl = document.getElementById('szmMeta');
const rows = Array.from(card.querySelectorAll('.szm-row'));
const idle = FORMA.createIdleController(card, 2500);

let activeZone = 0;
const volSp = [
  new FORMA.Spring(0.78, { stiffness: 165, damping: 22 }),
  new FORMA.Spring(0.48, { stiffness: 165, damping: 22 }),
  new FORMA.Spring(0.62, { stiffness: 165, damping: 22 }),
];

function setFocus(idx) {
  activeZone = idx;
  rows.forEach((r, i) => r.classList.toggle('is-active', i === idx));
}

let dragIdx = -1;
function dragVolume(idx, clientX) {
  const track = rows[idx].querySelector('.szm-track');
  const r = track.getBoundingClientRect();
  const next = FORMA.clamp((clientX - r.left) / r.width, 0.08, 0.98);
  const delta = next - volSp[idx].target;
  setFocus(idx);
  volSp[idx].set(next);
  if (FORMA.params.linked !== false) {
    for (let j = 0; j < 3; j++) {
      if (j !== idx) {
        volSp[j].set(FORMA.clamp(volSp[j].target + delta * 0.35, 0.14, 0.95));
      }
    }
  }
}

function closestRow(clientY) {
  let best = 1;
  let bestDist = Infinity;
  rows.forEach((row, i) => {
    const r = row.getBoundingClientRect();
    const d = Math.abs(clientY - (r.top + r.height * 0.5));
    if (d < bestDist) {
      bestDist = d;
      best = i;
    }
  });
  return best;
}

rows.forEach((row, i) => {
  row.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    idle.markInput();
    dragIdx = i;
    dragVolume(i, e.clientX);
  });
  row.addEventListener('pointerenter', () => {
    idle.markInput();
    setFocus(i);
  });
});
card.addEventListener('pointerdown', (e) => {
  idle.markInput();
  const idx = closestRow(e.clientY);
  dragIdx = idx;
  dragVolume(idx, e.clientX);
});
window.addEventListener('pointermove', (e) => {
  if (dragIdx < 0) return;
  idle.markInput();
  dragVolume(dragIdx, e.clientX);
});
window.addEventListener('pointerup', () => { dragIdx = -1; });

const presets = [
  { focus: 0, vols: [0.78, 0.48, 0.62] },
  { focus: 2, vols: [0.46, 0.36, 0.74] },
  { focus: 1, vols: [0.54, 0.68, 0.44] },
];
let lastPhase = -1;

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (idle.idle) {
    const cyc = t % 4.6;
    const phase = cyc < 1.65 ? 0 : cyc < 3.4 ? 1 : 2;
    if (phase !== lastPhase) {
      lastPhase = phase;
      const p = presets[phase];
      setFocus(p.focus);
      volSp[0].set(p.vols[0]);
      volSp[1].set(p.vols[1]);
      volSp[2].set(p.vols[2]);
    }
  }
  let sum = 0;
  for (let i = 0; i < 3; i++) {
    const v = FORMA.clamp(volSp[i].step(dt), 0.05, 1);
    sum += v;
    const track = rows[i].querySelector('.szm-track');
    const tw = track.clientWidth || 360;
    rows[i].querySelector('.szm-fill').style.width = (v * 100).toFixed(1) + '%';
    rows[i].querySelector('.szm-tip').style.transform = 'translateX(' + (v * tw).toFixed(1) + 'px)';
    rows[i].querySelector('.szm-val').textContent = Math.round(v * 100) + '%';
  }
  metaEl.textContent = '3 ZONES · ' + Math.round((sum / 3) * 100) + '%';

  const activeRow = rows[activeZone];
  if (activeRow) {
    const rr = activeRow.getBoundingClientRect();
    const gx = rr.left + rr.width * 0.5;
    const gy = rr.top + rr.height * 0.5;
    const rad = ctx.createRadialGradient(gx, gy, 12, gx, gy, 240);
    rad.addColorStop(0, 'rgba(56,189,248,0.2)');
    rad.addColorStop(1, 'rgba(37,99,235,0)');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, w, h);
  }
});
`,
  },

  // 397. Live Heart BPM ECG Card
  {
    slug: 'motion-heart-bpm-card',
    section: 'motion',
    group: 'lifestyle-iot',
    titleZh: '心率实时搏动波形卡',
    titleEn: 'Live Heart BPM ECG Card',
    summaryZh: '纯净白底苹果健康风格心率实时 ECG 波形卡，冰蓝心电曲线与搏动爱心图标毫秒同步并配渐变填充。',
    summaryEn: 'Clean Apple Health light ECG card with live scrolling ice-blue P-QRS-T waveform, glowing lead dot, and beat-locked heart icon.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '心电波形色', labelEn: 'ECG Blue', type: 'color', defaultValue: '#3b82f6' },
      { key: 'bpm', labelZh: '心率 (BPM)', labelEn: 'Heart Rate', type: 'range', defaultValue: 68, min: 48, max: 148, step: 2 },
      { key: 'gain', labelZh: '波幅增益', labelEn: 'Wave Gain', type: 'range', defaultValue: 1.0, min: 0.6, max: 1.4, step: 0.1 },
    ],
    designNotes: {
      intentZh: '以极简白卡与冰蓝渐变填充重塑实时窦性心律心电图，R 波到达瞬间触发左上角蓝心轻搏与 LIVE 状态呼应。',
      intentEn: 'Frames a real-time Sinus Rhythm ECG trace in a clean white Apple Health card with soft sky-blue area fill and beat-locked heart icon.',
      useCasesZh: ['穿戴健康心率卡片', '跑步实时心率监测', '医疗远程体征面板'],
      useCasesEn: ['Wearable heart rate cards', 'Live workout BPM tiles', 'Telehealth vitals monitors'],
      engineeringZh: ['在 HiDPI Canvas 持续滚动 P-QRS-T 波形并叠加渐变面积填充与发光前导点，点击卡片可切换静息/活动心率。'],
      engineeringEn: ['Draws scrolling HiDPI P-QRS-T trace with vertical blue gradient fill, glowing lead dot, and click-to-spike BPM.'],
    },
    html: `
<div class="ecg-card" id="ecgCard">
  <div class="ecg-head">
    <div class="ecg-left">
      <div class="ecg-heart" id="ecgHeart">
        <svg viewBox="0 0 18 18" width="17" height="17"><path d="M9 15.2 C9 15.2 2.4 11 2.4 6.4 C2.4 4.3 4 2.8 6 2.8 C7.3 2.8 8.4 3.5 9 4.5 C9.6 3.5 10.7 2.8 12 2.8 C14 2.8 15.6 4.3 15.6 6.4 C15.6 11 9 15.2 9 15.2 Z" fill="currentColor"/></svg>
      </div>
      <div>
        <div class="ecg-kicker">HEART RATE</div>
        <div class="ecg-title">Sinus Rhythm</div>
      </div>
    </div>
    <span class="ecg-live mono"><span class="ecg-ldot"></span>LIVE</span>
  </div>
  <div class="ecg-kpi">
    <div class="ecg-bpm"><span class="mono" id="ecgBpm">68</span><span class="ecg-u" id="ecgU">BPM</span></div>
    <div class="ecg-zone-box">
      <span class="ecg-zone mono" id="ecgZone">RESTING</span>
      <div class="ecg-ztrack"><span class="ecg-zfill" id="ecgZfill"></span></div>
    </div>
  </div>
  <div class="ecg-scope">
    <canvas id="ecgCanvas" width="396" height="118"></canvas>
  </div>
</div>`,
    css: `
body {
  background: #ffffff;
}
[data-theme="dark"] body, body[data-theme="dark"] {
  background: #050608;
}
.ecg-card {
  width: 444px;
  max-width: 92vw;
  border-radius: 26px;
  padding: 22px 24px 20px;
  background: #ffffff;
  border: 1px solid rgba(15,23,42,0.065);
  box-shadow: 0 24px 54px rgba(15,23,42,0.075), 0 3px 10px rgba(15,23,42,0.035);
  cursor: pointer;
  user-select: none;
}
[data-theme="dark"] .ecg-card {
  background: #141822;
  border-color: rgba(255,255,255,0.09);
  box-shadow: 0 26px 54px rgba(0,0,0,0.62);
}
.ecg-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}
.ecg-left {
  display: flex;
  align-items: center;
  gap: 12px;
}
.ecg-heart {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--accent) 11%, transparent);
  color: var(--accent);
  display: flex;
  align-items: center;
  justify-content: center;
  will-change: transform;
}
.ecg-kicker {
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: #94a3b8;
  line-height: 1.25;
}
.ecg-title {
  font-size: 14px;
  font-weight: 700;
  color: #0f172a;
  line-height: 1.25;
}
[data-theme="dark"] .ecg-title { color: #f8fafc; }
.ecg-live {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4.5px 11px;
  border-radius: 99px;
  background: color-mix(in srgb, var(--accent) 8%, transparent);
  border: 1px solid color-mix(in srgb, var(--accent) 16%, transparent);
  font-size: 10px;
  font-weight: 750;
  letter-spacing: 0.08em;
  color: var(--accent);
}
.ecg-ldot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--accent);
}
.ecg-kpi {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 16px;
}
.ecg-bpm {
  display: flex;
  align-items: baseline;
  gap: 6px;
  font-size: 38px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.03em;
  color: #0f172a;
}
[data-theme="dark"] .ecg-bpm { color: #f8fafc; }
.ecg-u {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: #94a3b8;
  transition: color 140ms ease;
}
.ecg-u.is-beat {
  color: var(--accent);
}
.ecg-zone-box {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
  padding-bottom: 3px;
}
.ecg-zone {
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: #94a3b8;
  transition: color 180ms ease;
}
.ecg-zone.is-elevated {
  color: var(--accent);
}
.ecg-ztrack {
  width: 68px;
  height: 4.5px;
  border-radius: 99px;
  background: #e2e8f0;
  overflow: hidden;
}
[data-theme="dark"] .ecg-ztrack {
  background: rgba(255,255,255,0.1);
}
.ecg-zfill {
  display: block;
  height: 100%;
  width: 48%;
  border-radius: 99px;
  background: var(--accent);
  transition: width 240ms ease;
}
.ecg-scope {
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid rgba(59,130,246,0.11);
  background: #f6faff;
}
[data-theme="dark"] .ecg-scope {
  background: rgba(56,189,248,0.04);
  border-color: rgba(255,255,255,0.07);
}
#ecgCanvas {
  width: 100%;
  height: 118px;
  display: block;
}
`,
    js: `
const card = document.getElementById('ecgCard');
const heart = document.getElementById('ecgHeart');
const bpmEl = document.getElementById('ecgBpm');
const uEl = document.getElementById('ecgU');
const zoneEl = document.getElementById('ecgZone');
const zfillEl = document.getElementById('ecgZfill');
const canvas = document.getElementById('ecgCanvas');
const ctx = canvas.getContext('2d');
const idle = FORMA.createIdleController(card, 3200);

const dpr = Math.min(window.devicePixelRatio || 1, 2);
const W = 396;
const H = 118;
canvas.width = W * dpr;
canvas.height = H * dpr;
ctx.scale(dpr, dpr);

const bpmSp = new FORMA.Spring(Number(FORMA.params.bpm) || 68, { stiffness: 120, damping: 18 });
const heartSp = new FORMA.Spring(1, { stiffness: 420, damping: 14 });
let boosted = false;
let beatFlash = 0;
let ecgDragging = false;
let ecgStartX = 0;
let ecgMoved = false;

FORMA.onUpdate(() => {
  boosted = false;
  bpmSp.set(Number(FORMA.params.bpm) || 68);
});

card.addEventListener('pointerdown', (e) => {
  idle.markInput();
  ecgDragging = true;
  ecgStartX = e.clientX;
  ecgMoved = false;
  const base = Number(FORMA.params.bpm) || 68;
  bpmSp.set(Math.min(138, base + 14));
  boosted = true;
  heartSp.value = 1.24;
  heartSp.target = 1;
  heartSp.impulse(-1.2);
});
window.addEventListener('pointermove', (e) => {
  if (!ecgDragging) return;
  const dx = e.clientX - ecgStartX;
  if (Math.abs(dx) > 6) ecgMoved = true;
  if (ecgMoved) {
    idle.markInput();
    const base = Number(FORMA.params.bpm) || 68;
    const nextBpm = FORMA.clamp(base + 12 + Math.abs(dx) * 0.14, 54, 138);
    bpmSp.set(nextBpm);
    boosted = nextBpm > 76;
  }
});
window.addEventListener('pointerup', () => {
  if (!ecgDragging) return;
  ecgDragging = false;
});

function ecgWave(phase) {
  const g = (c, s, a) => a * Math.exp(-Math.pow((phase - c) / s, 2));
  return (
    g(0.14, 0.028, 0.14) +
    g(0.24, 0.011, -0.18) +
    g(0.275, 0.012, 1.0) +
    g(0.31, 0.013, -0.34) +
    g(0.47, 0.048, 0.24)
  );
}

const N = 210;
const samples = new Float32Array(N);
for (let i = 0; i < N; i++) {
  const ph = (i * 0.0145) % 1;
  samples[i] = ecgWave(ph);
}
let beatPhase = (N * 0.0145) % 1;
let cursor = N - 1;
let accum = 0;

FORMA.createLoop(({ dt }) => {
  const bpm = FORMA.clamp(bpmSp.step(dt), 44, 165);
  const gain = Number(FORMA.params.gain) || 1.0;

  const prevPhase = beatPhase;
  beatPhase = (beatPhase + (bpm / 60) * dt) % 1;
  if (prevPhase < 0.27 && beatPhase >= 0.27) {
    heartSp.value = 1.24;
    heartSp.target = 1;
    heartSp.impulse(-1.2);
    beatFlash = 0.28;
  }
  beatFlash = Math.max(0, beatFlash - dt);

  accum += dt * 84;
  const steps = Math.min(8, Math.floor(accum));
  accum -= steps;
  for (let s = 0; s < steps; s++) {
    cursor = (cursor + 1) % N;
    samples[cursor] = ecgWave(beatPhase) * gain;
  }

  const hs = heartSp.step(dt);
  heart.style.transform = 'scale(' + hs.toFixed(3) + ')';
  bpmEl.textContent = String(Math.round(bpm));
  uEl.classList.toggle('is-beat', beatFlash > 0 || boosted);
  const isElev = bpm > 76;
  zoneEl.textContent = bpm > 105 ? 'CARDIO' : (isElev ? 'ELEVATED' : 'RESTING');
  zoneEl.classList.toggle('is-elevated', isElev);
  zfillEl.style.width = FORMA.clamp(((bpm - 40) / 110) * 100, 18, 100).toFixed(0) + '%';

  const isDark = FORMA.theme === 'dark';
  const accent = FORMA.params.accent || '#3b82f6';
  ctx.clearRect(0, 0, W, H);

  ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(59,130,246,0.07)';
  ctx.lineWidth = 1;
  for (let x = 28; x < W; x += 28) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
  }
  for (let y = 24; y < H; y += 24) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }

  const dx = (W - 18) / (N - 1);
  const baseY = H * 0.68;
  const ampY = H * 0.5;

  ctx.beginPath();
  for (let i = 0; i < N; i++) {
    const idx = (cursor + 1 + i) % N;
    const x = 8 + i * dx;
    const y = baseY - samples[idx] * ampY;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.lineTo(8 + (N - 1) * dx, H);
  ctx.lineTo(8, H);
  ctx.closePath();
  const areaGrad = ctx.createLinearGradient(0, 10, 0, H);
  areaGrad.addColorStop(0, isDark ? 'rgba(56,189,248,0.3)' : 'rgba(56,189,248,0.24)');
  areaGrad.addColorStop(1, 'rgba(56,189,248,0.0)');
  ctx.fillStyle = areaGrad;
  ctx.fill();

  ctx.beginPath();
  for (let i = 0; i < N; i++) {
    const idx = (cursor + 1 + i) % N;
    const x = 8 + i * dx;
    const y = baseY - samples[idx] * ampY;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  const strokeGrad = ctx.createLinearGradient(0, 0, W, 0);
  strokeGrad.addColorStop(0, 'rgba(56,189,248,0.36)');
  strokeGrad.addColorStop(0.75, '#38bdf8');
  strokeGrad.addColorStop(1, accent);
  ctx.strokeStyle = strokeGrad;
  ctx.lineWidth = 2.1;
  ctx.lineJoin = 'round';
  ctx.stroke();

  const headX = 8 + (N - 1) * dx;
  const headY = baseY - samples[cursor] * ampY;
  ctx.beginPath();
  ctx.fillStyle = 'rgba(59,130,246,0.24)';
  ctx.arc(headX, headY, 9.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.fillStyle = accent;
  ctx.arc(headX, headY, 3.5, 0, Math.PI * 2);
  ctx.fill();
});
`,
  },

  // 398. 4-4-4 Breathing Pacer Rings
  {
    slug: 'motion-breath-pacer-ring',
    section: 'motion',
    group: 'lifestyle-iot',
    titleZh: '呼吸引导同心花环',
    titleEn: '4-4-4 Breathing Pacer Rings',
    summaryZh: '暗夜 Apple Mindfulness 风格发光同心花环，外环蓝弧彗点环绕计时，六瓣冰蓝半透花瓣随吸气屏息呼气缓缓盛放收敛。',
    summaryEn: 'Standalone dark Apple Mindfulness lotus blooming on Inhale, holding luminous peak, and contracting on Exhale with orbiting phase comet.',
    tags: ['微交互', '暗黑质感', '暗色模式', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '花环光色', labelEn: 'Lotus Glow', type: 'color', defaultValue: '#38bdf8' },
      { key: 'cycleSec', labelZh: '单相时长(s)', labelEn: 'Phase Sec', type: 'range', defaultValue: 1.8, min: 1.0, max: 4.5, step: 0.1 },
      { key: 'petals', labelZh: '花瓣层数', labelEn: 'Petal Count', type: 'range', defaultValue: 6, min: 4, max: 8, step: 1 },
    ],
    designNotes: {
      intentZh: '致敬 Apple Watch 正念呼吸花环，外围纤细刻度环与发光相位彗点环绕六瓣叠透冰蓝花朵，中央显示简洁阶段提示。',
      intentEn: 'Emulates Apple Watch Mindfulness lotus with overlapping frosted cyan petals, dark core label, and orbiting outer phase ring.',
      useCasesZh: ['正念冥想呼吸引导', '减压放松微件', '睡前助眠呼吸环'],
      useCasesEn: ['Mindfulness breathing guides', 'Stress-relief widgets', 'Sleep wind-down timers'],
      engineeringZh: ['单相位函数同步驱动花瓣外扩缩放、花朵微旋与外环 SVG 发光弧彗点角度，点击可切换呼吸阶段。'],
      engineeringEn: ['Synchronizes petal bloom radius, gentle rotation, and outer SVG comet arc from one smoothstep breathing phase.'],
    },
    html: `
<canvas class="bpr-bg-canvas" id="bprCanvas"></canvas>
<div class="bpr-root" id="bprCard">
  <div class="bpr-ambient" id="bprHalo"></div>
  <svg class="bpr-dial" viewBox="0 0 232 232" width="268" height="268">
    <defs>
      <radialGradient id="bprCometGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#ffffff" />
        <stop offset="42%" stop-color="#7dd3fc" stop-opacity="0.78" />
        <stop offset="100%" stop-color="#3b82f6" stop-opacity="0" />
      </radialGradient>
    </defs>
    <circle cx="116" cy="116" r="98" fill="none" stroke="rgba(148,163,184,0.13)" stroke-width="1" />
    <circle cx="116" cy="116" r="88" fill="none" stroke="rgba(148,163,184,0.085)" stroke-width="1" />
    <g id="bprTicks"></g>
    <path id="bprArc" fill="none" stroke="var(--accent)" stroke-width="1.8" stroke-linecap="round" opacity="0.86" />
    <g id="bprComet" transform="translate(116 28)">
      <circle r="11" fill="url(#bprCometGlow)" />
      <circle r="2.5" fill="#ffffff" />
    </g>
  </svg>
  <div class="bpr-flower" id="bprFlower"></div>
  <div class="bpr-core">
    <span class="bpr-phase" id="bprPhase">INHALE</span>
    <span class="bpr-cdot"></span>
  </div>
</div>`,
    css: `
body {
  background: #050608;
}
[data-theme="light"] body, body[data-theme="light"] {
  background: #f8f9fb;
}
.bpr-bg-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.bpr-root {
  position: relative;
  z-index: 2;
  width: 276px;
  height: 276px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  user-select: none;
}
.bpr-ambient {
  position: absolute;
  width: 196px;
  height: 196px;
  border-radius: 50%;
  background: radial-gradient(circle, var(--accent) 0%, transparent 72%);
  filter: blur(34px);
  opacity: 0.2;
  pointer-events: none;
}
.bpr-dial {
  position: absolute;
  inset: 0;
  margin: auto;
  pointer-events: none;
}
.bpr-flower {
  position: relative;
  width: 164px;
  height: 164px;
  will-change: transform;
}
.bpr-petal {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 74px;
  height: 74px;
  margin: -37px 0 0 -37px;
  border-radius: 50%;
  background: radial-gradient(circle at 38% 35%, rgba(224,242,254,0.24), color-mix(in srgb, var(--accent) 32%, #1d4ed8) 68%, rgba(30,64,175,0.12) 100%);
  border: 1.3px solid rgba(186,230,253,0.72);
  box-shadow: inset 0 0 12px rgba(224,242,254,0.34), 0 0 10px rgba(56,189,248,0.18);
  opacity: 0.72;
  mix-blend-mode: screen;
  will-change: transform;
}
[data-theme="light"] .bpr-petal {
  mix-blend-mode: multiply;
  opacity: 0.34;
}
.bpr-core {
  position: absolute;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: radial-gradient(circle at 50% 35%, #162033, #070b13);
  border: 1.2px solid rgba(147,197,253,0.44);
  box-shadow: 0 6px 18px rgba(0,0,0,0.72);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  pointer-events: none;
}
.bpr-phase {
  font-size: 7.5px;
  font-weight: 750;
  letter-spacing: 0.1em;
  color: #e2e8f0;
}
.bpr-cdot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 8px var(--accent);
}
`,
    js: `
const canvas = document.getElementById('bprCanvas');
const ctx = canvas.getContext('2d');
const card = document.getElementById('bprCard');
const flower = document.getElementById('bprFlower');
const halo = document.getElementById('bprHalo');
const phaseEl = document.getElementById('bprPhase');
const ticksG = document.getElementById('bprTicks');
const arcPath = document.getElementById('bprArc');
const comet = document.getElementById('bprComet');

const NS = 'http://www.w3.org/2000/svg';
for (let i = 0; i < 48; i++) {
  const ang = (i / 48) * Math.PI * 2 - Math.PI / 2;
  const cardinal = i % 12 === 0;
  const r1 = cardinal ? 97 : 96;
  const r2 = cardinal ? 105 : 99.5;
  const l = document.createElementNS(NS, 'line');
  l.setAttribute('x1', (116 + Math.cos(ang) * r1).toFixed(1));
  l.setAttribute('y1', (116 + Math.sin(ang) * r1).toFixed(1));
  l.setAttribute('x2', (116 + Math.cos(ang) * r2).toFixed(1));
  l.setAttribute('y2', (116 + Math.sin(ang) * r2).toFixed(1));
  l.setAttribute('stroke', cardinal ? 'rgba(147,197,253,0.52)' : 'rgba(148,163,184,0.18)');
  l.setAttribute('stroke-width', cardinal ? '1.35' : '0.85');
  l.setAttribute('stroke-linecap', 'round');
  ticksG.appendChild(l);
}

let petals = [];
function buildPetals() {
  const count = Math.round(Number(FORMA.params.petals) || 6);
  flower.innerHTML = '';
  petals = [];
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'bpr-petal';
    flower.appendChild(el);
    petals.push({ el, angle: (i / count) * Math.PI * 2 });
  }
}
buildPetals();
FORMA.onUpdate(buildPetals);

let phaseOffset = 0;
const hoverBoost = new FORMA.Spring(0, { stiffness: 120, damping: 18 });
card.addEventListener('pointerdown', () => {
  const dur = Number(FORMA.params.cycleSec) || 1.8;
  phaseOffset += dur * 1.05;
});
card.addEventListener('pointerenter', () => hoverBoost.set(0.18));
card.addEventListener('pointerleave', () => hoverBoost.set(0));

function buildArcSegment(endRad, spanRad) {
  const r = 88;
  const startRad = endRad - spanRad;
  const x1 = 116 + Math.cos(startRad) * r;
  const y1 = 116 + Math.sin(startRad) * r;
  const x2 = 116 + Math.cos(endRad) * r;
  const y2 = 116 + Math.sin(endRad) * r;
  return 'M' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' A' + r + ',' + r + ' 0 0 1 ' + x2.toFixed(1) + ',' + y2.toFixed(1);
}

const labels = ['INHALE', 'HOLD', 'EXHALE'];
FORMA.createLoop(({ dt, elapsed }) => {
  const dur = Number(FORMA.params.cycleSec) || 1.8;
  const total = dur * 3;
  const t = (Math.max(0, elapsed) + phaseOffset) % total;
  const idx = Math.floor(t / dur);
  const local = (t - idx * dur) / dur;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  let openness = 0;
  if (idx === 0) openness = FORMA.smoothstep(0, 1, local);
  else if (idx === 1) openness = 1 + Math.sin(local * Math.PI * 2) * 0.025;
  else openness = 1 - FORMA.smoothstep(0, 1, local);

  const hb = hoverBoost.step(dt);
  const openTotal = FORMA.clamp(openness + hb, 0, 1.15);

  phaseEl.textContent = labels[idx];

  const rot = openTotal * 52 + elapsed * 5.5;
  flower.style.transform = 'rotate(' + rot.toFixed(2) + 'deg)';
  halo.style.transform = 'scale(' + (0.62 + openTotal * 0.52).toFixed(3) + ')';
  halo.style.opacity = (0.14 + openTotal * 0.28).toFixed(3);

  const spread = 11 + openTotal * 25;
  const sc = 0.52 + openTotal * 0.42;
  for (let i = 0; i < petals.length; i++) {
    const p = petals[i];
    const x = Math.cos(p.angle) * spread;
    const y = Math.sin(p.angle) * spread;
    p.el.style.transform = 'translate(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px) scale(' + sc.toFixed(3) + ')';
  }

  const orbitRad = (t / total) * Math.PI * 2 - Math.PI / 2;
  const cx = 116 + Math.cos(orbitRad) * 88;
  const cy = 116 + Math.sin(orbitRad) * 88;
  comet.setAttribute('transform', 'translate(' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ')');
  arcPath.setAttribute('d', buildArcSegment(orbitRad, 0.78));

  const g = ctx.createRadialGradient(w * 0.5, h * 0.5, 10, w * 0.5, h * 0.5, 220 + openTotal * 60);
  g.addColorStop(0, 'rgba(56,189,248,' + (0.12 + openTotal * 0.14).toFixed(3) + ')');
  g.addColorStop(1, 'rgba(37,99,235,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
});
`,
  },

  // 399. Sleep Stage Distribution Bar
  {
    slug: 'motion-sleep-stage-bar',
    section: 'motion',
    group: 'lifestyle-iot',
    titleZh: '睡眠周期阶段分布条',
    titleEn: 'Sleep Stage Distribution Bar',
    summaryZh: '纯净白底 Apple Health 三轨睡眠阶段周期图，垂直时刻游标滑过 REM / Core / Deep 色块并实时刷新顶部阶段胶囊。',
    summaryEn: 'Clean Apple Health light 3-lane sleep hypnogram (REM / Core / Deep) with gliding time cursor and live block readout pill.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'totalMins', labelZh: '总睡眠(分)', labelEn: 'Sleep Minutes', type: 'range', defaultValue: 462, min: 300, max: 580, step: 12 },
      { key: 'deepShare', labelZh: '深睡占比(%)', labelEn: 'Deep Share %', type: 'range', defaultValue: 27, min: 14, max: 38, step: 1 },
    ],
    designNotes: {
      intentZh: '以苹果健康三行睡眠周期图替代简单单行堆叠条，用浅蓝、中蓝与深蓝三阶色块配悬浮暗黑时刻游标精准审阅夜间睡眠。',
      intentEn: 'Models a three-lane Apple Health sleep hypnogram with scrubbing dark timestamp badge and active stage focus pill.',
      useCasesZh: ['穿戴睡眠晨报卡', '健康周报阶段统计', '智能床垫睡眠评分'],
      useCasesEn: ['Morning sleep recaps', 'Health stage breakdowns', 'Smart mattress analytics'],
      engineeringZh: ['单弹簧水平游标位置自动匹配所落入的睡眠阶段块，实时更新顶部区间胶囊、轨道高亮与底部图例。'],
      engineeringEn: ['A single horizontal scrub Spring maps cursor position to the active hypnogram block, pill text, and dot Y-lane.'],
    },
    html: `
<canvas class="ssb-bg-canvas" id="ssbCanvas"></canvas>
<div class="ssb-card" id="ssbCard">
  <div class="ssb-head">
    <div>
      <div class="ssb-kicker">TIME ASLEEP</div>
      <div class="ssb-total mono" id="ssbTotal">7h 42m</div>
    </div>
    <div class="ssb-pill mono" id="ssbPill">
      <span class="ssb-pdot" id="ssbPdot"></span>
      <span id="ssbPillTxt">Core · 01:51–03:09 (1h 18m)</span>
    </div>
  </div>
  <div class="ssb-chart" id="ssbChart">
    <div class="ssb-rows">
      <div class="ssb-lane" data-lane="0"><span class="ssb-lbl">REM</span><div class="ssb-track"></div></div>
      <div class="ssb-lane" data-lane="1"><span class="ssb-lbl">Core</span><div class="ssb-track"></div></div>
      <div class="ssb-lane" data-lane="2"><span class="ssb-lbl">Deep</span><div class="ssb-track"></div></div>
    </div>
    <div class="ssb-blocks" id="ssbBlocks"></div>
    <div class="ssb-cursor" id="ssbCursor">
      <span class="ssb-time-tag mono" id="ssbTimeTag">02:06</span>
      <span class="ssb-line"></span>
      <span class="ssb-cdot" id="ssbCdot"></span>
    </div>
  </div>
  <div class="ssb-axis mono">
    <span>23:00</span><span>00:56</span><span>02:51</span><span>04:47</span><span>06:42</span>
  </div>
  <div class="ssb-legend mono" id="ssbLegend">
    <span class="ssb-leg" data-lane="0"><i style="background:#7dd3fc"></i>REM <strong id="ssbRem">2h 11m</strong></span>
    <span class="ssb-leg is-on" data-lane="1"><i style="background:#38bdf8"></i>Core <strong id="ssbCore">3h 27m</strong></span>
    <span class="ssb-leg" data-lane="2"><i style="background:#2563eb"></i>Deep <strong id="ssbDeep">2h 04m</strong></span>
  </div>
</div>`,
    css: `
body {
  background: #f8f9fb;
}
[data-theme="dark"] body, body[data-theme="dark"] {
  background: #050608;
}
.ssb-bg-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.ssb-card {
  position: relative;
  z-index: 2;
  width: 488px;
  max-width: 92vw;
  border-radius: 26px;
  padding: 24px 26px 22px;
  background: #ffffff;
  border: 1px solid rgba(15,23,42,0.065);
  box-shadow: 0 24px 54px rgba(15,23,42,0.075), 0 3px 10px rgba(15,23,42,0.035);
  cursor: ew-resize;
  touch-action: none;
  user-select: none;
}
[data-theme="dark"] .ssb-card {
  background: #141822;
  border-color: rgba(255,255,255,0.09);
  box-shadow: 0 26px 54px rgba(0,0,0,0.62);
}
.ssb-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 22px;
}
.ssb-kicker {
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: #94a3b8;
}
.ssb-total {
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: #0f172a;
  line-height: 1.15;
}
[data-theme="dark"] .ssb-total { color: #f8fafc; }
.ssb-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 14px;
  border-radius: 99px;
  background: rgba(59,130,246,0.06);
  border: 1px solid rgba(59,130,246,0.28);
  font-size: 11.5px;
  font-weight: 700;
  color: #1e293b;
}
[data-theme="dark"] .ssb-pill {
  color: #e2e8f0;
  background: rgba(59,130,246,0.14);
}
.ssb-pdot {
  width: 6.5px;
  height: 6.5px;
  border-radius: 50%;
  background: #38bdf8;
}
.ssb-chart {
  position: relative;
  height: 122px;
  padding-top: 22px;
}
.ssb-rows {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.ssb-lane {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 24px;
}
.ssb-lbl {
  width: 36px;
  font-size: 11.5px;
  font-weight: 600;
  color: #94a3b8;
  transition: color 180ms ease;
}
.ssb-lane.is-on .ssb-lbl {
  color: #0f172a;
  font-weight: 750;
}
[data-theme="dark"] .ssb-lane.is-on .ssb-lbl { color: #f8fafc; }
.ssb-track {
  flex: 1;
  height: 24px;
  border-radius: 8px;
  background: #f6f8fc;
}
[data-theme="dark"] .ssb-track {
  background: rgba(255,255,255,0.04);
}
.ssb-blocks {
  position: absolute;
  left: 46px;
  right: 0;
  top: 22px;
  bottom: 0;
  pointer-events: none;
}
.ssb-blk {
  position: absolute;
  height: 24px;
  border-radius: 8px;
  opacity: 0.74;
  transition: opacity 180ms ease, box-shadow 180ms ease;
}
.ssb-blk.is-on {
  opacity: 1;
  box-shadow: 0 6px 18px rgba(37,99,235,0.32);
}
.ssb-cursor {
  position: absolute;
  left: 46px;
  top: 0;
  bottom: -2px;
  width: 0;
  pointer-events: none;
  will-change: transform;
}
.ssb-time-tag {
  position: absolute;
  top: -2px;
  left: 50%;
  transform: translateX(-50%);
  padding: 3px 8px;
  border-radius: 6px;
  background: #0f172a;
  color: #f8fafc;
  font-size: 10px;
  font-weight: 750;
  white-space: nowrap;
}
.ssb-line {
  position: absolute;
  top: 18px;
  bottom: 0;
  left: -0.75px;
  width: 1.5px;
  background: rgba(15,23,42,0.58);
}
[data-theme="dark"] .ssb-line {
  background: rgba(226,232,240,0.62);
}
.ssb-cdot {
  position: absolute;
  left: -6px;
  top: 44px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #2563eb;
  border: 2.5px solid #ffffff;
  box-shadow: 0 3px 10px rgba(37,99,235,0.48);
  will-change: transform;
}
.ssb-axis {
  margin-top: 8px;
  padding-left: 46px;
  display: flex;
  justify-content: space-between;
  font-size: 10px;
  color: #94a3b8;
}
.ssb-legend {
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid rgba(15,23,42,0.06);
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  color: #94a3b8;
}
[data-theme="dark"] .ssb-legend {
  border-top-color: rgba(255,255,255,0.07);
}
.ssb-leg {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.ssb-leg.is-on {
  color: #0f172a;
  font-weight: 700;
}
[data-theme="dark"] .ssb-leg.is-on { color: #f8fafc; }
.ssb-leg i {
  width: 6.5px;
  height: 6.5px;
  border-radius: 50%;
  display: inline-block;
}
`,
    js: `
const canvas = document.getElementById('ssbCanvas');
const ctx = canvas.getContext('2d');
const card = document.getElementById('ssbCard');
const blocksWrap = document.getElementById('ssbBlocks');
const cursorEl = document.getElementById('ssbCursor');
const timeTag = document.getElementById('ssbTimeTag');
const cdot = document.getElementById('ssbCdot');
const totalEl = document.getElementById('ssbTotal');
const pillTxt = document.getElementById('ssbPillTxt');
const pdot = document.getElementById('ssbPdot');
const lanes = Array.from(card.querySelectorAll('.ssb-lane'));
const legs = Array.from(card.querySelectorAll('.ssb-leg'));
const remEl = document.getElementById('ssbRem');
const coreEl = document.getElementById('ssbCore');
const deepEl = document.getElementById('ssbDeep');
const idle = FORMA.createIdleController(card, 2500);

const laneColors = ['#7dd3fc', '#38bdf8', '#2563eb'];
const laneNames = ['REM', 'Core', 'Deep'];
const laneY = [0, 36, 72];

const hypno = [
  { lane: 1, s: 0.00, e: 0.13 },
  { lane: 2, s: 0.13, e: 0.28 },
  { lane: 0, s: 0.28, e: 0.37 },
  { lane: 1, s: 0.37, e: 0.54 },
  { lane: 2, s: 0.54, e: 0.66 },
  { lane: 0, s: 0.66, e: 0.80 },
  { lane: 1, s: 0.80, e: 0.95 },
  { lane: 0, s: 0.95, e: 1.00 },
];

const blkEls = hypno.map((b) => {
  const el = document.createElement('div');
  el.className = 'ssb-blk';
  el.style.left = (b.s * 100).toFixed(2) + '%';
  el.style.width = ((b.e - b.s) * 100 - 0.6).toFixed(2) + '%';
  el.style.top = laneY[b.lane] + 'px';
  el.style.background = laneColors[b.lane];
  blocksWrap.appendChild(el);
  return el;
});

function fmtDur(mins) {
  const h = Math.floor(mins / 60);
  const m = Math.round(mins % 60);
  return (h > 0 ? h + 'h ' : '') + String(m).padStart(h > 0 ? 2 : 1, '0') + 'm';
}

function fmtClock(offsetMin) {
  const abs = (23 * 60 + Math.round(offsetMin)) % 1440;
  const hh = Math.floor(abs / 60);
  const mm = abs % 60;
  return String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0');
}

function syncTotals() {
  const total = Number(FORMA.params.totalMins) || 462;
  const deepPct = Number(FORMA.params.deepShare) || 27;
  const remPct = 28;
  const corePct = Math.max(25, 100 - deepPct - remPct);
  totalEl.textContent = fmtDur(total);
  remEl.textContent = fmtDur((total * remPct) / 100);
  coreEl.textContent = fmtDur((total * corePct) / 100);
  deepEl.textContent = fmtDur((total * deepPct) / 100);
}
syncTotals();
FORMA.onUpdate(syncTotals);

const posSp = new FORMA.Spring(0.56, { stiffness: 130, damping: 21 });
const dotYSp = new FORMA.Spring(94, { stiffness: 260, damping: 24 });

function scrub(clientX) {
  const r = blocksWrap.getBoundingClientRect();
  posSp.set(FORMA.clamp((clientX - r.left) / r.width, 0.03, 0.97));
}

card.addEventListener('pointerdown', (e) => { idle.markInput(); scrub(e.clientX); });
card.addEventListener('pointermove', (e) => { idle.markInput(); scrub(e.clientX); });

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const total = Number(FORMA.params.totalMins) || 462;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (idle.idle) {
    const ph = t % 4.6;
    if (ph < 1.1) posSp.set(0.11);
    else if (ph < 2.2) posSp.set(0.56);
    else if (ph < 3.4) posSp.set(0.62);
    else posSp.set(0.22);
  }

  const u = FORMA.clamp(posSp.step(dt), 0.02, 0.98);
  let activeIdx = 0;
  for (let i = 0; i < hypno.length; i++) {
    if (u >= hypno[i].s && u <= hypno[i].e) {
      activeIdx = i;
      break;
    }
  }
  const blk = hypno[activeIdx];
  dotYSp.set(laneY[blk.lane] + 28);
  const dy = dotYSp.step(dt);

  const bw = blocksWrap.clientWidth || 390;
  cursorEl.style.transform = 'translateX(' + (u * bw).toFixed(1) + 'px)';
  cdot.style.top = dy.toFixed(1) + 'px';
  cdot.style.background = laneColors[blk.lane];
  pdot.style.background = laneColors[blk.lane];

  timeTag.textContent = fmtClock(u * total);
  const sStr = fmtClock(blk.s * total);
  const eStr = fmtClock(blk.e * total);
  const durStr = fmtDur((blk.e - blk.s) * total);
  pillTxt.textContent = laneNames[blk.lane] + ' · ' + sStr + '–' + eStr + ' (' + durStr + ')';

  blkEls.forEach((el, i) => el.classList.toggle('is-on', i === activeIdx));
  lanes.forEach((l, i) => l.classList.toggle('is-on', i === blk.lane));
  legs.forEach((l, i) => l.classList.toggle('is-on', i === blk.lane));

  const br = blocksWrap.getBoundingClientRect();
  const gx = br.left + u * br.width;
  const gy = br.top + dy;
  const isDark = FORMA.theme === 'dark';
  const g = ctx.createRadialGradient(gx, gy, 10, gx, gy, 240);
  g.addColorStop(0, isDark ? 'rgba(56,189,248,0.16)' : 'rgba(37,99,235,0.055)');
  g.addColorStop(1, 'rgba(37,99,235,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
});
`,
  },

  // 400. Liquid Hydration Glass Add
  {
    slug: 'motion-hydration-glass-add',
    section: 'motion',
    group: 'lifestyle-iot',
    titleZh: '饮水打卡液态加杯微件',
    titleEn: 'Liquid Hydration Glass Add',
    summaryZh: '暗黑全圆角饮水胶囊微件，内置迷你液态波浪玻璃杯、八格进度条与发光加杯按钮，每添一杯升腾涟漪。',
    summaryEn: 'Sleek dark stadium hydration pill with miniature sloshing glass tumbler, 8-cup dash meter, and tactile glowing + button.',
    tags: ['微交互', '暗黑质感', '暗色模式', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '水波主色', labelEn: 'Water Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'cupMl', labelZh: '单杯容量', labelEn: 'Cup Size (ml)', type: 'range', defaultValue: 250, min: 150, max: 400, step: 50, unit: 'ml' },
      { key: 'goalMl', labelZh: '每日目标', labelEn: 'Daily Goal', type: 'range', defaultValue: 2000, min: 1200, max: 3000, step: 200, unit: 'ml' },
    ],
    designNotes: {
      intentZh: '以极简暗黑胶囊承载日常喝水记录，左侧小玻璃杯真实晃动液面，中部点亮 8 段杯数刻度，右侧一键轻按补水。',
      intentEn: 'Condenses hydration tracking into a dark stadium capsule combining a miniature sloshing tumbler, 8-cup pips, and glowing + trigger.',
      useCasesZh: ['健康饮水打卡小组件', 'Apple Watch 喝水提醒', '运动补水记录卡片'],
      useCasesEn: ['Daily hydration trackers', 'Watch water-log widgets', 'Workout fluid intake'],
      engineeringZh: ['液面高度 Spring 与波幅冲量 Spring 叠加正弦液面路径，与 8 段杯数进度格同步更新。'],
      engineeringEn: ['Combines level and slosh Springs inside a clipped SVG tumbler synced with the 8-pip cup counter.'],
    },
    html: `
<canvas class="hga-bg-canvas" id="hgaCanvas"></canvas>
<div class="hga-pill" id="hgaCard">
  <div class="hga-ambient"></div>
  <div class="hga-vessel">
    <svg viewBox="0 0 40 50" width="60" height="75">
      <defs>
        <clipPath id="hgaClip">
          <path d="M5 4 L35 4 L31.5 43 C31.2 45.2 29.4 47 27 47 L13 47 C10.6 47 8.8 45.2 8.5 43 Z" />
        </clipPath>
        <linearGradient id="hgaLiqGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#7dd3fc" />
          <stop offset="45%" stop-color="var(--accent)" />
          <stop offset="100%" stop-color="#1d4ed8" />
        </linearGradient>
      </defs>
      <path d="M5 4 L35 4 L31.5 43 C31.2 45.2 29.4 47 27 47 L13 47 C10.6 47 8.8 45.2 8.5 43 Z" fill="rgba(255,255,255,0.03)" />
      <g clip-path="url(#hgaClip)">
        <path id="hgaWaveBack" fill="#60a5fa" opacity="0.4" />
        <path id="hgaWaveFront" fill="url(#hgaLiqGrad)" opacity="0.96" />
      </g>
      <path d="M5 4 L35 4 L31.5 43 C31.2 45.2 29.4 47 27 47 L13 47 C10.6 47 8.8 45.2 8.5 43 Z" fill="none" stroke="rgba(148,163,184,0.44)" stroke-width="1.35" stroke-linejoin="round" />
      <path d="M9.5 10 L11.5 41" stroke="rgba(255,255,255,0.3)" stroke-width="1.2" stroke-linecap="round" />
    </svg>
  </div>
  <div class="hga-mid">
    <div class="hga-cups mono" id="hgaCups">4 / 8 CUPS</div>
    <div class="hga-val"><span class="mono" id="hgaLiters">1.0</span><span class="hga-goal mono" id="hgaGoal"> / 2.0 L</span></div>
    <div class="hga-pips" id="hgaPips"></div>
  </div>
  <button class="hga-btn" id="hgaAdd" aria-label="Add cup">+</button>
</div>`,
    css: `
body {
  background: #040507;
}
[data-theme="light"] body, body[data-theme="light"] {
  background: #f8f9fb;
}
.hga-bg-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.hga-pill {
  position: relative;
  z-index: 2;
  width: 458px;
  max-width: 92vw;
  height: 144px;
  border-radius: 999px;
  padding: 0 32px 0 36px;
  background: linear-gradient(180deg, #111622, #080b12);
  border: 1px solid rgba(255,255,255,0.1);
  box-shadow: 0 30px 64px rgba(0,0,0,0.76), inset 0 1px 0 rgba(255,255,255,0.08);
  display: flex;
  align-items: center;
  gap: 24px;
  cursor: pointer;
  user-select: none;
}
[data-theme="light"] .hga-pill {
  background: linear-gradient(180deg, #151c2c, #0a0e18);
}
.hga-ambient {
  position: absolute;
  left: 48px;
  top: 50%;
  width: 190px;
  height: 120px;
  transform: translateY(-50%);
  background: radial-gradient(ellipse, var(--accent) 0%, transparent 72%);
  opacity: 0.24;
  filter: blur(28px);
  pointer-events: none;
}
.hga-vessel {
  position: relative;
  z-index: 2;
  width: 60px;
  height: 75px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}
.hga-mid {
  position: relative;
  z-index: 2;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.hga-cups {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.11em;
  color: rgba(148,163,184,0.72);
}
.hga-val {
  display: flex;
  align-items: baseline;
  font-size: 28px;
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.025em;
  color: #f8fafc;
}
.hga-goal {
  font-size: 15px;
  font-weight: 600;
  color: rgba(148,163,184,0.64);
}
.hga-pips {
  margin-top: 5px;
  display: flex;
  gap: 6px;
}
.hga-pip {
  width: 18px;
  height: 5px;
  border-radius: 99px;
  background: rgba(255,255,255,0.1);
  transition: background-color 200ms ease, box-shadow 200ms ease;
}
.hga-pip.is-on {
  background: linear-gradient(90deg, #3b82f6, #7dd3fc);
  box-shadow: 0 0 10px rgba(56,189,248,0.68);
}
.hga-btn {
  position: relative;
  z-index: 2;
  appearance: none;
  width: 56px;
  height: 56px;
  flex-shrink: 0;
  border-radius: 50%;
  border: 1.3px solid rgba(96,165,250,0.48);
  background: radial-gradient(circle at 50% 30%, rgba(59,130,246,0.32), rgba(15,23,42,0.88));
  color: #e0f2fe;
  font-size: 26px;
  font-weight: 450;
  line-height: 1;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 24px rgba(59,130,246,0.32);
  will-change: transform;
  transition: border-color 180ms ease, box-shadow 180ms ease;
}
.hga-btn:hover {
  border-color: rgba(125,211,252,0.75);
  box-shadow: 0 0 32px rgba(56,189,248,0.48);
}
`,
    js: `
const canvas = document.getElementById('hgaCanvas');
const ctx = canvas.getContext('2d');
const card = document.getElementById('hgaCard');
const addBtn = document.getElementById('hgaAdd');
const waveFront = document.getElementById('hgaWaveFront');
const waveBack = document.getElementById('hgaWaveBack');
const cupsEl = document.getElementById('hgaCups');
const litersEl = document.getElementById('hgaLiters');
const goalEl = document.getElementById('hgaGoal');
const pipsWrap = document.getElementById('hgaPips');
const idle = FORMA.createIdleController(card, 2500);

const pipEls = [];
for (let i = 0; i < 8; i++) {
  const p = document.createElement('span');
  p.className = 'hga-pip';
  pipsWrap.appendChild(p);
  pipEls.push(p);
}

let cupCount = 4;
const levelSp = new FORMA.Spring(0.5, { stiffness: 120, damping: 16 });
const sloshSp = new FORMA.Spring(0, { stiffness: 180, damping: 8 });
const btnSp = new FORMA.Spring(1, { stiffness: 360, damping: 15 });
const drops = [];

function spawnDrops() {
  const vr = card.getBoundingClientRect();
  const sx = vr.left + 66;
  const sy = vr.top + vr.height * 0.45;
  for (let i = 0; i < 8; i++) {
    const a = -Math.PI * 0.8 + Math.random() * Math.PI * 0.6;
    const sp = 35 + Math.random() * 65;
    drops.push({ x: sx, y: sy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, r: 1.5 + Math.random() * 1.8 });
  }
}

function setCups(n) {
  const cup = Number(FORMA.params.cupMl) || 250;
  const goal = Number(FORMA.params.goalMl) || 2000;
  const totalCups = Math.max(4, Math.round(goal / cup));
  cupCount = FORMA.clamp(n, 1, totalCups);
  levelSp.set(cupCount / totalCups);
  sloshSp.impulse(9);
  btnSp.value = 0.86;
  btnSp.target = 1;
  btnSp.impulse(3.4);
  spawnDrops();
}

function addCup() {
  const cup = Number(FORMA.params.cupMl) || 250;
  const goal = Number(FORMA.params.goalMl) || 2000;
  const totalCups = Math.max(4, Math.round(goal / cup));
  setCups(cupCount >= totalCups ? 3 : cupCount + 1);
}

card.addEventListener('pointerdown', () => {
  idle.markInput();
  addCup();
});
card.addEventListener('pointerenter', () => sloshSp.impulse(4));

function buildWavePath(yBase, amp, phase) {
  let d = 'M 2 ' + yBase.toFixed(1);
  for (let x = 2; x <= 38; x += 3) {
    const y = yBase + Math.sin(x * 0.24 + phase) * amp;
    d += ' L ' + x + ' ' + y.toFixed(1);
  }
  return d + ' L 38 50 L 2 50 Z';
}

let lastStep = -1;
FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const cup = Number(FORMA.params.cupMl) || 250;
  const goal = Number(FORMA.params.goalMl) || 2000;
  const totalCups = Math.max(4, Math.round(goal / cup));

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (idle.idle) {
    const step = Math.floor(t / 1.05);
    if (step !== lastStep) {
      lastStep = step;
      const target = 4 + (step % 4);
      setCups(Math.min(totalCups, target));
    }
  }

  const lvl = FORMA.clamp(levelSp.step(dt), 0.08, 1);
  const slosh = Math.abs(sloshSp.step(dt));
  const bs = btnSp.step(dt);

  const yBase = 45 - lvl * 35;
  const amp = 1.2 + Math.min(3.8, slosh * 0.45);
  waveFront.setAttribute('d', buildWavePath(yBase, amp, t * 4.2));
  waveBack.setAttribute('d', buildWavePath(yBase - 1.2, amp * 0.8, -t * 3.1 + 1.2));

  const liters = (cupCount * cup) / 1000;
  const litStr = Number.isInteger(liters * 10) ? liters.toFixed(1) : liters.toFixed(2);
  cupsEl.textContent = cupCount + ' / ' + totalCups + ' CUPS';
  litersEl.textContent = litStr;
  goalEl.textContent = ' / ' + (goal / 1000).toFixed(1) + ' L';
  addBtn.style.transform = 'scale(' + bs.toFixed(3) + ')';

  const filledPips = Math.round((cupCount / totalCups) * 8);
  for (let i = 0; i < 8; i++) {
    pipEls[i].classList.toggle('is-on', i < filledPips);
  }

  const cr = card.getBoundingClientRect();
  const gx = cr.left + 84;
  const gy = cr.top + cr.height * 0.5;
  const g = ctx.createRadialGradient(gx, gy, 10, gx, gy, 240);
  g.addColorStop(0, 'rgba(56,189,248,' + (0.14 + lvl * 0.12).toFixed(3) + ')');
  g.addColorStop(1, 'rgba(37,99,235,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  for (let i = drops.length - 1; i >= 0; i--) {
    const d = drops[i];
    d.x += d.vx * dt;
    d.y += d.vy * dt;
    d.vy += 120 * dt;
    d.life -= dt * 1.8;
    if (d.life <= 0) {
      drops.splice(i, 1);
      continue;
    }
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r * d.life, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(125,211,252,' + (d.life * 0.85).toFixed(3) + ')';
    ctx.fill();
  }
});
`,
  },

  // 401. Motorized Blinds Slat Slider
  {
    slug: 'motion-curtain-blind-slider',
    section: 'motion',
    group: 'lifestyle-iot',
    titleZh: '电动百叶窗开合调节盒',
    titleEn: 'Motorized Blinds Slat Slider',
    summaryZh: '纯净白底建筑感电动百叶窗微件，拖拽右侧钴蓝竖向滑块同步收起多层金属叶片并透出柔蓝晴空日光。',
    summaryEn: 'Clean white HomeKit blind card pairing an architectural sunlit pane with retracting slats and vertical cobalt handle rail.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '滑块主色', labelEn: 'Slider Accent', type: 'color', defaultValue: '#2563eb' },
      { key: 'slatCount', labelZh: '叶片片数', labelEn: 'Slat Count', type: 'range', defaultValue: 9, min: 6, max: 12, step: 1 },
    ],
    designNotes: {
      intentZh: '去除文字冗余，直接以窗框叶片结构与右侧带微刻度的钴蓝竖向滑块呈现最直观的 HomeKit 百叶窗交互。',
      intentEn: 'Eliminates text clutter in favor of direct architectural window-pane slats linked to a vertical ticked cobalt slider.',
      useCasesZh: ['HomeKit 电动窗帘控制', '会议室遮阳帘面板', '酒店智能遮光调节'],
      useCasesEn: ['HomeKit motorized blinds', 'Smart shade panels', 'Architectural daylight controls'],
      engineeringZh: ['单值开合 Spring 同步驱动叶片向上收拢高度、窗面日光倾斜折射层与右侧竖向滑块胶囊位移。'],
      engineeringEn: ['One openness Spring synchronizes slat retraction height, diagonal window sheen, and vertical cobalt thumb position.'],
    },
    html: `
<canvas class="cbs-bg-canvas" id="cbsCanvas"></canvas>
<div class="cbs-card" id="cbsCard">
  <div class="cbs-window" id="cbsWin">
    <div class="cbs-sky" id="cbsSky">
      <div class="cbs-beam"></div>
    </div>
    <div class="cbs-headrail">
      <span class="cbs-hr-dot"></span>
    </div>
    <div class="cbs-slats" id="cbsSlats"></div>
    <div class="cbs-hem" id="cbsBar"><span class="cbs-hem-pill"></span></div>
  </div>
  <div class="cbs-rail-col" id="cbsRailCol">
    <div class="cbs-ticks">
      <span></span><span></span><span></span><span></span><span></span><span></span><span></span>
    </div>
    <div class="cbs-rail">
      <div class="cbs-rail-fill" id="cbsRailFill"></div>
      <div class="cbs-thumb" id="cbsThumb"><span></span></div>
    </div>
  </div>
</div>`,
    css: `
body {
  background: #f8f9fb;
}
[data-theme="dark"] body, body[data-theme="dark"] {
  background: #050608;
}
.cbs-bg-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.cbs-card {
  position: relative;
  z-index: 2;
  width: 378px;
  max-width: 92vw;
  height: 306px;
  border-radius: 28px;
  padding: 24px 26px 24px 24px;
  background: #ffffff;
  border: 1px solid rgba(15,23,42,0.065);
  box-shadow: 0 24px 54px rgba(15,23,42,0.075), 0 3px 10px rgba(15,23,42,0.035);
  display: flex;
  align-items: stretch;
  gap: 20px;
  user-select: none;
}
[data-theme="dark"] .cbs-card {
  background: #141822;
  border-color: rgba(255,255,255,0.09);
  box-shadow: 0 26px 54px rgba(0,0,0,0.62);
}
.cbs-window {
  position: relative;
  flex: 1;
  border-radius: 18px;
  overflow: hidden;
  border: 1.6px solid rgba(148,163,184,0.28);
  background: #f1f7fe;
  cursor: ns-resize;
  touch-action: none;
}
.cbs-sky {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, #dbeeff 0%, #eef6ff 60%, #f8fbff 100%);
  overflow: hidden;
}
.cbs-beam {
  position: absolute;
  inset: -24px;
  background: linear-gradient(122deg, transparent 22%, rgba(255,255,255,0.78) 36%, transparent 48%, rgba(255,255,255,0.52) 62%, transparent 72%);
}
.cbs-headrail {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 16px;
  background: linear-gradient(180deg, #ffffff, #e8eef6);
  border-bottom: 1px solid rgba(148,163,184,0.26);
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding-right: 10px;
  z-index: 3;
}
.cbs-hr-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--accent);
}
.cbs-slats {
  position: absolute;
  top: 16px;
  left: 0;
  right: 0;
  padding: 3px 5px 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background: rgba(241,245,249,0.55);
  overflow: hidden;
  pointer-events: none;
  z-index: 2;
}
.cbs-slat {
  width: 100%;
  height: 14px;
  border-radius: 3px;
  background: linear-gradient(180deg, #ffffff 0%, #edf2f8 78%, #d6e0ec 100%);
  box-shadow: 0 1.5px 3px rgba(15,23,42,0.08);
  flex-shrink: 0;
}
.cbs-hem {
  position: absolute;
  left: 0;
  right: 0;
  height: 12px;
  background: linear-gradient(180deg, #f8fafc, #dfe7f2);
  border-bottom: 1px solid rgba(148,163,184,0.34);
  box-shadow: 0 4px 10px rgba(15,23,42,0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  z-index: 3;
}
.cbs-hem-pill {
  width: 26px;
  height: 3.5px;
  border-radius: 99px;
  background: var(--accent);
  opacity: 0.85;
}
.cbs-rail-col {
  width: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: ns-resize;
  touch-action: none;
}
.cbs-ticks {
  height: 196px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-end;
}
.cbs-ticks span {
  width: 6px;
  height: 1.2px;
  background: rgba(148,163,184,0.48);
}
.cbs-ticks span:nth-child(odd) {
  width: 9px;
}
.cbs-rail {
  position: relative;
  width: 6px;
  height: 210px;
  border-radius: 99px;
  background: #e6ecf5;
}
[data-theme="dark"] .cbs-rail {
  background: rgba(255,255,255,0.12);
}
.cbs-rail-fill {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 30%;
  border-radius: 99px;
  background: linear-gradient(0deg, var(--accent), #60a5fa);
}
.cbs-thumb {
  position: absolute;
  left: 50%;
  bottom: 30%;
  width: 20px;
  height: 42px;
  margin-left: -10px;
  margin-bottom: -21px;
  border-radius: 99px;
  background: linear-gradient(180deg, #60a5fa, var(--accent));
  box-shadow: 0 8px 20px color-mix(in srgb, var(--accent) 48%, transparent), inset 0 1.5px 0 rgba(255,255,255,0.62);
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}
.cbs-thumb span {
  width: 8px;
  height: 2px;
  border-radius: 99px;
  background: rgba(255,255,255,0.88);
}
`,
    js: `
const canvas = document.getElementById('cbsCanvas');
const ctx = canvas.getContext('2d');
const card = document.getElementById('cbsCard');
const win = document.getElementById('cbsWin');
const railCol = document.getElementById('cbsRailCol');
const sky = document.getElementById('cbsSky');
const slatsWrap = document.getElementById('cbsSlats');
const bar = document.getElementById('cbsBar');
const railFill = document.getElementById('cbsRailFill');
const thumb = document.getElementById('cbsThumb');
const idle = FORMA.createIdleController(card, 2500);

let slatEls = [];
function buildSlats() {
  const n = Math.round(Number(FORMA.params.slatCount) || 9);
  slatsWrap.innerHTML = '';
  slatEls = [];
  for (let i = 0; i < n; i++) {
    const el = document.createElement('div');
    el.className = 'cbs-slat';
    slatsWrap.appendChild(el);
    slatEls.push(el);
  }
}
buildSlats();
FORMA.onUpdate(buildSlats);

const openSp = new FORMA.Spring(0.24, { stiffness: 120, damping: 20 });
let dragging = false;

function scrub(clientY) {
  const r = win.getBoundingClientRect();
  const ratio = FORMA.clamp(1 - (clientY - r.top) / r.height, 0.08, 0.92);
  openSp.set(ratio);
}

win.addEventListener('pointerdown', (e) => { idle.markInput(); dragging = true; scrub(e.clientY); });
railCol.addEventListener('pointerdown', (e) => { idle.markInput(); dragging = true; scrub(e.clientY); });
card.addEventListener('pointermove', (e) => { idle.markInput(); scrub(e.clientY); });
window.addEventListener('pointermove', (e) => { if (!dragging) return; idle.markInput(); scrub(e.clientY); });
window.addEventListener('pointerup', () => { dragging = false; });

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (idle.idle) {
    const ph = (t % 4.2) / 4.2;
    const wave = ph < 0.8 ? 0.14 + (ph / 0.8) * 0.74 : 0.88 - ((ph - 0.8) / 0.2) * 0.74;
    openSp.set(FORMA.clamp(wave, 0.12, 0.9));
  }
  const open = FORMA.clamp(openSp.step(dt), 0.06, 0.94);
  const closed = 1 - open;

  const winH = win.clientHeight || 256;
  const coverH = 26 + closed * (winH - 58);
  slatsWrap.style.height = Math.max(12, coverH - 16).toFixed(1) + 'px';
  bar.style.top = coverH.toFixed(1) + 'px';

  const tiltScale = 0.45 + closed * 0.55;
  for (let i = 0; i < slatEls.length; i++) {
    slatEls[i].style.transform = 'scaleY(' + tiltScale.toFixed(3) + ')';
  }
  sky.style.opacity = (0.5 + open * 0.5).toFixed(3);
  railFill.style.height = (open * 100).toFixed(1) + '%';
  thumb.style.bottom = (open * 100).toFixed(1) + '%';

  const isDark = FORMA.theme === 'dark';
  const g = ctx.createRadialGradient(w * 0.5, h * 0.5, 20, w * 0.5, h * 0.5, 290);
  g.addColorStop(0, isDark ? 'rgba(56,189,248,' + (0.08 + open * 0.1).toFixed(3) + ')' : 'rgba(56,189,248,' + (0.03 + open * 0.055).toFixed(3) + ')');
  g.addColorStop(1, 'rgba(56,189,248,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
});
`,
  },

  // 402. Multi-Speed Fan Blade Control
  {
    slug: 'motion-fan-speed-blades',
    section: 'motion',
    group: 'lifestyle-iot',
    titleZh: '新风风速多档叶片控钮',
    titleEn: 'Multi-Speed Fan Blade Control',
    summaryZh: '暗黑精密三叶涡轮新风风扇，外围双段冰蓝气流弧随 0 / 1 / 2 / 3 档位平滑提速并联动底部发光切钮。',
    summaryEn: 'Dark metallic 3-blade turbine rotor with luminous outer airflow arcs and compact 4-speed pill selector (0 / 1 / 2 / 3).',
    tags: ['微交互', '暗黑质感', '暗色模式', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '风速强调色', labelEn: 'Airflow Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'turboRpm', labelZh: '强劲转速倍率', labelEn: 'Turbo Speed', type: 'range', defaultValue: 1.0, min: 0.6, max: 1.6, step: 0.1 },
    ],
    designNotes: {
      intentZh: '以暗黑金属三叶涡轮配双段发光气流弧展现精密电机质感，底部紧凑四档胶囊滑块轻盈切换停机至三档。',
      intentEn: 'Pairs a dark sculpted 3-blade turbine housing and glowing dual airflow arcs with a sleek 0–3 speed pill dock below.',
      useCasesZh: ['智能新风与空气净化器', '车载空调风量控件', '桌面智能风扇控制器'],
      useCasesEn: ['Air purifier fan controls', 'Smart HVAC speed pills', 'Automotive climate UI'],
      engineeringZh: ['角速度 Spring 积分驱动叶片旋转角度，并按实时转速线性增强外圈冰蓝气流弧亮度与转速。'],
      engineeringEn: ['Integrates a spring-smoothed angular velocity to rotate the 3 blades and intensify outer cyan airflow arcs.'],
    },
    html: `
<canvas class="fsb-bg-canvas" id="fsbCanvas"></canvas>
<div class="fsb-root" id="fsbCard">
  <div class="fsb-housing">
    <div class="fsb-ambient" id="fsbAmbient"></div>
    <svg class="fsb-svg" viewBox="0 0 180 180" width="254" height="254">
      <defs>
        <radialGradient id="fsbFaceGrad" cx="50%" cy="38%" r="62%">
          <stop offset="0%" stop-color="#171f2e" />
          <stop offset="100%" stop-color="#070a10" />
        </radialGradient>
        <linearGradient id="fsbBladeGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#475569" />
          <stop offset="45%" stop-color="#1e293b" />
          <stop offset="100%" stop-color="#0b1019" />
        </linearGradient>
      </defs>
      <!-- Outer airflow arcs -->
      <g id="fsbWind">
        <circle cx="90" cy="90" r="80" fill="none" stroke="rgba(148,163,184,0.12)" stroke-width="1" />
        <circle cx="90" cy="90" r="76" fill="none" stroke="var(--accent)" stroke-width="1.9" stroke-linecap="round" stroke-dasharray="68 91" opacity="0.68" style="filter:drop-shadow(0 0 6px rgba(56,189,248,0.68));" />
        <circle cx="90" cy="90" r="69" fill="none" stroke="#93c5fd" stroke-width="1.15" stroke-linecap="round" stroke-dasharray="36 108" stroke-dashoffset="40" opacity="0.48" />
      </g>
      <!-- Shroud body -->
      <circle cx="90" cy="90" r="61" fill="url(#fsbFaceGrad)" stroke="rgba(255,255,255,0.09)" stroke-width="1.2" />
      <circle cx="90" cy="90" r="53" fill="#070a10" stroke="rgba(148,163,184,0.12)" stroke-width="1" />
      <!-- 3 Sculpted aerodynamic turbine blades -->
      <g id="fsbRotor" transform="translate(90 90)">
        <g>
          <path d="M0 0 C-14 -14 -20 -36 -4 -46 C10 -50 18 -30 8 -8 Z" fill="url(#fsbBladeGrad)" stroke="rgba(148,163,184,0.34)" stroke-width="1" transform="rotate(0)" />
          <path d="M0 0 C-14 -14 -20 -36 -4 -46 C10 -50 18 -30 8 -8 Z" fill="url(#fsbBladeGrad)" stroke="rgba(148,163,184,0.34)" stroke-width="1" transform="rotate(120)" />
          <path d="M0 0 C-14 -14 -20 -36 -4 -46 C10 -50 18 -30 8 -8 Z" fill="url(#fsbBladeGrad)" stroke="rgba(148,163,184,0.34)" stroke-width="1" transform="rotate(240)" />
        </g>
        <circle r="13" fill="#101622" stroke="rgba(147,197,253,0.34)" stroke-width="1.3" />
        <circle r="3.5" fill="var(--accent)" id="fsbHubDot" />
      </g>
    </svg>
  </div>
  <div class="fsb-pills" id="fsbPills">
    <div class="fsb-slider" id="fsbSlider"></div>
    <button class="fsb-pill" data-lvl="0"><span class="fsb-pdot"></span><span class="mono">0</span></button>
    <button class="fsb-pill" data-lvl="1"><span class="fsb-pdot"></span><span class="mono">1</span></button>
    <button class="fsb-pill is-active" data-lvl="2"><span class="fsb-pdot"></span><span class="mono">2</span></button>
    <button class="fsb-pill" data-lvl="3"><span class="fsb-pdot"></span><span class="mono">3</span></button>
  </div>
</div>`,
    css: `
body {
  background: #040507;
}
[data-theme="light"] body, body[data-theme="light"] {
  background: #f8f9fb;
}
.fsb-bg-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.fsb-root {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  user-select: none;
}
.fsb-housing {
  position: relative;
  width: 254px;
  height: 254px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.fsb-ambient {
  position: absolute;
  width: 224px;
  height: 224px;
  border-radius: 50%;
  background: radial-gradient(circle, var(--accent) 0%, transparent 72%);
  opacity: 0.18;
  filter: blur(34px);
  pointer-events: none;
}
.fsb-svg {
  position: relative;
  z-index: 2;
  filter: drop-shadow(0 24px 44px rgba(0,0,0,0.76));
}
.fsb-pills {
  position: relative;
  width: 242px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 4px;
  padding: 5px;
  border-radius: 99px;
  background: linear-gradient(180deg, #121722, #090c12);
  border: 1px solid rgba(255,255,255,0.1);
  box-shadow: 0 16px 34px rgba(0,0,0,0.65), inset 0 1px 0 rgba(255,255,255,0.06);
}
.fsb-slider {
  position: absolute;
  top: 5px;
  left: 5px;
  height: calc(100% - 10px);
  border-radius: 99px;
  background: linear-gradient(180deg, rgba(59,130,246,0.46), rgba(29,78,216,0.58));
  border: 1px solid rgba(147,197,253,0.62);
  box-shadow: 0 0 18px rgba(59,130,246,0.48);
  pointer-events: none;
  will-change: transform;
}
.fsb-pill {
  position: relative;
  z-index: 2;
  appearance: none;
  border: none;
  background: transparent;
  padding: 9px 6px;
  border-radius: 99px;
  font-size: 13px;
  font-weight: 700;
  color: rgba(148,163,184,0.68);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  cursor: pointer;
  transition: color 180ms ease;
}
.fsb-pill.is-active {
  color: #ffffff;
}
.fsb-pdot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: rgba(148,163,184,0.35);
}
.fsb-pill.is-active .fsb-pdot {
  background: #7dd3fc;
  box-shadow: 0 0 8px var(--accent);
}
`,
    js: `
const canvas = document.getElementById('fsbCanvas');
const ctx = canvas.getContext('2d');
const card = document.getElementById('fsbCard');
const rotor = document.getElementById('fsbRotor');
const wind = document.getElementById('fsbWind');
const ambient = document.getElementById('fsbAmbient');
const hubDot = document.getElementById('fsbHubDot');
const pillsWrap = document.getElementById('fsbPills');
const slider = document.getElementById('fsbSlider');
const pills = Array.from(pillsWrap.querySelectorAll('.fsb-pill'));
const idle = FORMA.createIdleController(card, 2500);

const rpms = [0, 150, 320, 620];
let level = 2;
const velSp = new FORMA.Spring(320, { stiffness: 70, damping: 14 });
const posSp = new FORMA.Spring(2, { stiffness: 280, damping: 24 });
let angle = 24;
let windAng = 0;

function setLevel(lvl) {
  level = lvl;
  posSp.set(lvl);
  pills.forEach((p, i) => p.classList.toggle('is-active', i === lvl));
}

pills.forEach((p, i) => {
  p.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    idle.markInput();
    setLevel(i);
  });
});
card.addEventListener('pointerdown', () => {
  idle.markInput();
  setLevel((level + 1) % 4);
});
setLevel(2);

let lastPhase = -1;
FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const mult = Number(FORMA.params.turboRpm) || 1.0;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (idle.idle) {
    const cyc = t % 4.6;
    const phase = cyc < 1.8 ? 2 : cyc < 3.6 ? 3 : 0;
    if (phase !== lastPhase) {
      lastPhase = phase;
      setLevel(phase);
    }
  }
  velSp.set(rpms[level] * mult);
  const vel = Math.max(0, velSp.step(dt));
  const x = posSp.step(dt);

  angle = (angle + vel * dt) % 360;
  windAng = (windAng - vel * 0.25 * dt) % 360;
  rotor.setAttribute('transform', 'translate(90 90) rotate(' + angle.toFixed(1) + ')');
  wind.setAttribute('transform', 'rotate(' + windAng.toFixed(1) + ' 90 90)');

  const intensity = FORMA.clamp(vel / 540, 0.08, 1);
  wind.setAttribute('opacity', (0.2 + intensity * 0.8).toFixed(2));
  ambient.style.opacity = (0.06 + intensity * 0.24).toFixed(2);
  hubDot.setAttribute('opacity', (0.25 + intensity * 0.75).toFixed(2));

  const bw = (pillsWrap.clientWidth - 10 - 12) / 4;
  slider.style.width = bw.toFixed(1) + 'px';
  slider.style.transform = 'translateX(' + (x * (bw + 4)).toFixed(2) + 'px)';

  const rad = ctx.createRadialGradient(w * 0.5, h * 0.45, 16, w * 0.5, h * 0.45, 220);
  rad.addColorStop(0, 'rgba(56,189,248,' + (0.06 + intensity * 0.14).toFixed(3) + ')');
  rad.addColorStop(1, 'rgba(37,99,235,0)');
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, w, h);
});
`,
  },

  // 403. Ambient Lamp Dimmer Column
  {
    slug: 'motion-ambient-lamp-dimmer',
    section: 'motion',
    group: 'lifestyle-iot',
    titleZh: '氛围台灯无级调光柱',
    titleEn: 'Ambient Lamp Dimmer Column',
    summaryZh: '纯净白底建筑吊灯调光微件，拖动底部冰蓝胶囊滑条实时调节圆顶吊灯的锥形体积光束与地面光斑。',
    summaryEn: 'Clean white HomeKit pendant dome lamp card with volumetric conical light beam and horizontal cobalt pill dimmer.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '光束主色', labelEn: 'Lamp Hue', type: 'color', defaultValue: '#2563eb' },
      { key: 'kelvin', labelZh: '色温 (K)', labelEn: 'Color Temp', type: 'range', defaultValue: 4800, min: 2700, max: 6500, step: 100, unit: 'K' },
    ],
    designNotes: {
      intentZh: '以极简建筑穹顶吊灯剪影和实时锥形体积光束可视化室内照度，底部圆润滑条提供细腻无级调光反馈。',
      intentEn: 'Visualizes room brightness directly via a suspended dome lamp casting a dynamic conical light pool above a pill dimmer.',
      useCasesZh: ['HomeKit 卧室台灯调光', '壁灯与灯带无级控制', '酒店床头氛围控制'],
      useCasesEn: ['HomeKit dimmer controls', 'Smart lamp overlays', 'Bedside ambient panels'],
      engineeringZh: ['单亮度 Spring 同步驱动吊灯体积光束透明度、地面柔光椭圆强度与底部蓝条滑块位移。'],
      engineeringEn: ['One brightness Spring synchronizes conical beam intensity, floor reflection pool, and horizontal slider fill.'],
    },
    html: `
<canvas class="ald-bg-canvas" id="aldCanvas"></canvas>
<div class="ald-card" id="aldCard">
  <div class="ald-head">
    <span class="ald-kicker"><span class="ald-kdot"></span>AMBIENT DOME</span>
    <span class="ald-pct mono" id="aldPct">63%</span>
  </div>
  <div class="ald-stage">
    <svg viewBox="0 0 244 108" width="100%" height="164">
      <defs>
        <linearGradient id="aldBeamGrad" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.7" />
          <stop offset="52%" stop-color="#7dd3fc" stop-opacity="0.34" />
          <stop offset="100%" stop-color="#bae6fd" stop-opacity="0.06" />
        </linearGradient>
        <radialGradient id="aldRoomGrad" cx="50%" cy="42%" r="64%">
          <stop offset="0%" stop-color="#7dd3fc" stop-opacity="0.48" />
          <stop offset="58%" stop-color="#bae6fd" stop-opacity="0.2" />
          <stop offset="100%" stop-color="#e0f2fe" stop-opacity="0.02" />
        </radialGradient>
        <radialGradient id="aldFloorGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.6" />
          <stop offset="55%" stop-color="#7dd3fc" stop-opacity="0.26" />
          <stop offset="100%" stop-color="#93c5fd" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="aldDomeGrad" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stop-color="#334155" />
          <stop offset="100%" stop-color="#0f172a" />
        </linearGradient>
      </defs>
      <!-- Ambient sky room wash -->
      <rect id="aldWash" x="0" y="0" width="244" height="108" fill="url(#aldRoomGrad)" />
      <!-- Subtle perspective floor horizon -->
      <line x1="8" y1="88" x2="236" y2="88" stroke="rgba(148,163,184,0.22)" stroke-width="1" />
      <!-- Volumetric conical light beam -->
      <polygon id="aldBeam" points="88,35 156,35 232,106 12,106" fill="url(#aldBeamGrad)" />
      <!-- Soft floor pool -->
      <ellipse id="aldPool" cx="122" cy="91" rx="76" ry="14" fill="url(#aldFloorGrad)" />
      <!-- Hanging cord & dome shade -->
      <line x1="122" y1="0" x2="122" y2="14" stroke="#334155" stroke-width="1.8" />
      <path d="M90 35 C90 19, 105 13, 122 13 C139 13, 154 19, 154 35 Z" fill="url(#aldDomeGrad)" />
      <ellipse id="aldBulb" cx="122" cy="35" rx="28" ry="3.5" fill="#e0f2fe" />
    </svg>
  </div>
  <div class="ald-slider" id="aldCol">
    <div class="ald-dots">
      <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
    </div>
    <div class="ald-fill" id="aldFill"></div>
    <div class="ald-thumb" id="aldThumb"><span></span></div>
  </div>
</div>`,
    css: `
body {
  background: #ffffff;
}
[data-theme="dark"] body, body[data-theme="dark"] {
  background: #050608;
}
.ald-bg-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.ald-card {
  position: relative;
  z-index: 2;
  width: 414px;
  max-width: 92vw;
  border-radius: 26px;
  padding: 20px 24px 22px;
  background: #ffffff;
  border: 1px solid rgba(15,23,42,0.065);
  box-shadow: 0 24px 54px rgba(15,23,42,0.075), 0 3px 10px rgba(15,23,42,0.035);
  user-select: none;
}
[data-theme="dark"] .ald-card {
  background: #141822;
  border-color: rgba(255,255,255,0.09);
  box-shadow: 0 26px 54px rgba(0,0,0,0.62);
}
.ald-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}
.ald-kicker {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 10.5px;
  font-weight: 750;
  letter-spacing: 0.1em;
  color: #64748b;
}
.ald-kdot {
  width: 5.5px;
  height: 5.5px;
  border-radius: 50%;
  background: var(--accent);
}
.ald-pct {
  font-size: 12.5px;
  font-weight: 750;
  color: var(--accent);
}
.ald-stage {
  border-radius: 16px;
  overflow: hidden;
  background: linear-gradient(180deg, #f3f7fc 0%, #f8fbff 100%);
  border: 1px solid rgba(148,163,184,0.16);
  margin-bottom: 18px;
}
[data-theme="dark"] .ald-stage {
  background: linear-gradient(180deg, #0d121d, #0a0e17);
  border-color: rgba(255,255,255,0.07);
}
.ald-slider {
  position: relative;
  height: 40px;
  border-radius: 99px;
  background: #f1f5f9;
  border: 1px solid rgba(15,23,42,0.065);
  cursor: ew-resize;
  touch-action: none;
  display: flex;
  align-items: center;
}
[data-theme="dark"] .ald-slider {
  background: rgba(255,255,255,0.07);
  border-color: rgba(255,255,255,0.09);
}
.ald-dots {
  position: absolute;
  inset: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  pointer-events: none;
}
.ald-dots i {
  width: 3px;
  height: 10px;
  border-radius: 99px;
  background: rgba(148,163,184,0.28);
}
.ald-fill {
  position: relative;
  height: 100%;
  width: 63%;
  border-radius: 99px;
  background: linear-gradient(90deg, #bae6fd 0%, #38bdf8 48%, var(--accent) 100%);
  pointer-events: none;
}
.ald-thumb {
  position: absolute;
  top: 50%;
  left: 63%;
  width: 32px;
  height: 32px;
  margin-top: -16px;
  margin-left: -16px;
  border-radius: 50%;
  background: #ffffff;
  border: 2.5px solid var(--accent);
  box-shadow: 0 4px 14px rgba(37,99,235,0.42);
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  will-change: transform;
}
.ald-thumb span {
  width: 2.4px;
  height: 10px;
  border-radius: 99px;
  background: var(--accent);
  opacity: 0.72;
}
`,
    js: `
const canvas = document.getElementById('aldCanvas');
const ctx = canvas.getContext('2d');
const card = document.getElementById('aldCard');
const col = document.getElementById('aldCol');
const fill = document.getElementById('aldFill');
const thumb = document.getElementById('aldThumb');
const pctEl = document.getElementById('aldPct');
const beam = document.getElementById('aldBeam');
const wash = document.getElementById('aldWash');
const pool = document.getElementById('aldPool');
const bulb = document.getElementById('aldBulb');
const idle = FORMA.createIdleController(card, 2500);

const briSp = new FORMA.Spring(0.32, { stiffness: 130, damping: 21 });
let dragging = false;

function scrub(clientX) {
  const r = col.getBoundingClientRect();
  briSp.set(FORMA.clamp((clientX - r.left) / r.width, 0.08, 0.96));
}

col.addEventListener('pointerdown', (e) => { idle.markInput(); dragging = true; scrub(e.clientX); });
col.addEventListener('pointermove', (e) => { if (!dragging) { idle.markInput(); scrub(e.clientX); } });
card.addEventListener('pointerdown', (e) => {
  if (e.target.closest('#aldCol')) return;
  idle.markInput();
  briSp.set(briSp.target > 0.65 ? 0.36 : 0.82);
});
window.addEventListener('pointermove', (e) => { if (!dragging) return; idle.markInput(); scrub(e.clientX); });
window.addEventListener('pointerup', () => { dragging = false; });

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (idle.idle) {
    const wave = 0.56 + Math.sin(t * 1.1 - 1.1) * 0.34;
    briSp.set(FORMA.clamp(wave, 0.22, 0.88));
  }
  const b = FORMA.clamp(briSp.step(dt), 0.06, 0.98);
  const pct = Math.round(b * 100);
  pctEl.textContent = pct + '%';

  fill.style.width = (b * 100).toFixed(1) + '%';
  const cw = col.clientWidth || 366;
  const tx = FORMA.clamp(b * cw, 16, cw - 16);
  thumb.style.left = tx.toFixed(1) + 'px';

  beam.setAttribute('opacity', (0.28 + b * 0.85).toFixed(2));
  wash.setAttribute('opacity', (0.12 + b * 0.92).toFixed(2));
  pool.setAttribute('opacity', (0.2 + b * 0.92).toFixed(2));
  pool.setAttribute('rx', (54 + b * 40).toFixed(1));
  bulb.setAttribute('opacity', (0.45 + b * 0.55).toFixed(2));

  const isDark = FORMA.theme === 'dark';
  const g = ctx.createRadialGradient(w * 0.5, h * 0.46, 16, w * 0.5, h * 0.46, 280);
  g.addColorStop(0, isDark ? 'rgba(56,189,248,' + (0.08 + b * 0.14).toFixed(3) + ')' : 'rgba(56,189,248,' + (0.025 + b * 0.055).toFixed(3) + ')');
  g.addColorStop(1, 'rgba(56,189,248,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
});
`,
  },

  // 404. Breathing AQI Air Quality Card
  {
    slug: 'motion-air-quality-aqi',
    section: 'motion',
    group: 'lifestyle-iot',
    titleZh: '空气质量 AQI 呼吸指标卡',
    titleEn: 'Breathing AQI Air Quality Card',
    summaryZh: '暗夜方形空气质量 AQI 净化光环卡，双层发光蓝环柔和呼吸并伴随微尘光点环绕，直观呈现 AQI 18 · Pure。',
    summaryEn: 'Dark obsidian square AQI tile with breathing concentric cyan-blue halo rings, orbiting pure-air motes, and AQI 18 · Pure badge.',
    tags: ['微交互', '暗黑质感', '暗色模式', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'aqi', labelZh: '基准 AQI', labelEn: 'Target AQI', type: 'range', defaultValue: 18, min: 5, max: 200, step: 1 },
      { key: 'humidity', labelZh: '光环呼吸速度', labelEn: 'Breathe Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1 },
    ],
    designNotes: {
      intentZh: '以极简暗黑方形表盘配纯净冰蓝呼吸环和微粒光点隐喻洁净空气循环，让室内环境状态宁静可感。',
      intentEn: 'Conveys purified indoor air via serene breathing cyan rings and drifting micro-particles inside a dark square tile.',
      useCasesZh: ['室内环境监测面板', '天气 App 空气质量卡', '新风系统滤芯仪表'],
      useCasesEn: ['Indoor air monitors', 'Weather AQI detail cards', 'Smart purifier dashboards'],
      engineeringZh: ['在 SVG 中驱动双层呼吸同心光环与 20 枚不同相位的环绕微粒，支持点击触发脉冲扫描。'],
      engineeringEn: ['Animates concentric SVG halo rings and 20 phase-offset orbiting air motes with click-to-pulse feedback.'],
    },
    html: `
<canvas class="aqi-bg-canvas" id="aqiCanvas"></canvas>
<div class="aqi-tile" id="aqiCard">
  <div class="aqi-ambient" id="aqiHalo"></div>
  <svg class="aqi-svg" viewBox="0 0 216 216" width="296" height="296">
    <defs>
      <radialGradient id="aqiRingMist" cx="50%" cy="50%" r="50%">
        <stop offset="56%" stop-color="#38bdf8" stop-opacity="0" />
        <stop offset="76%" stop-color="#38bdf8" stop-opacity="0.26" />
        <stop offset="100%" stop-color="#1d4ed8" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="aqiStroke" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#bae6fd" />
        <stop offset="50%" stop-color="#38bdf8" />
        <stop offset="100%" stop-color="#2563eb" />
      </linearGradient>
    </defs>
    <circle id="aqiMist" cx="108" cy="108" r="88" fill="url(#aqiRingMist)" />
    <circle cx="108" cy="108" r="76" fill="none" stroke="rgba(125,211,252,0.18)" stroke-width="1" stroke-dasharray="2 5" />
    <circle id="aqiMainRing" cx="108" cy="108" r="62" fill="none" stroke="url(#aqiStroke)" stroke-width="2.6" style="filter:drop-shadow(0 0 11px rgba(56,189,248,0.85));" />
    <circle cx="108" cy="108" r="52" fill="rgba(8,12,20,0.78)" stroke="rgba(147,197,253,0.2)" stroke-width="1" />
    <g id="aqiMotes"></g>
  </svg>
  <div class="aqi-center">
    <div class="aqi-row">
      <span class="aqi-lbl">AQI</span>
      <span class="aqi-num mono" id="aqiVal">18</span>
    </div>
    <div class="aqi-pill">
      <span class="aqi-pdot" id="aqiCore"></span>
      <span id="aqiTier">Pure</span>
    </div>
  </div>
</div>`,
    css: `
body {
  background: #050608;
}
[data-theme="light"] body, body[data-theme="light"] {
  background: #f8f9fb;
}
.aqi-bg-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.aqi-tile {
  position: relative;
  z-index: 2;
  width: 306px;
  height: 306px;
  border-radius: 34px;
  background: radial-gradient(circle at 50% 45%, rgba(56,189,248,0.14), transparent 65%), linear-gradient(180deg, #111622, #080b12);
  border: 1px solid rgba(255,255,255,0.085);
  box-shadow: 0 30px 64px rgba(0,0,0,0.76), inset 0 1px 0 rgba(255,255,255,0.07);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  user-select: none;
}
[data-theme="light"] .aqi-tile {
  background: linear-gradient(180deg, #151c2c, #0a0e18);
}
.aqi-ambient {
  position: absolute;
  width: 234px;
  height: 234px;
  border-radius: 50%;
  background: radial-gradient(circle, #38bdf8 0%, transparent 72%);
  opacity: 0.22;
  filter: blur(34px);
  pointer-events: none;
}
.aqi-svg {
  position: relative;
  z-index: 2;
}
.aqi-center {
  position: absolute;
  inset: 0;
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  pointer-events: none;
}
.aqi-row {
  display: flex;
  align-items: baseline;
  gap: 7px;
}
.aqi-lbl {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.11em;
  color: rgba(148,163,184,0.72);
}
.aqi-num {
  font-size: 36px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.025em;
  color: #f8fafc;
}
.aqi-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4.5px 14px;
  border-radius: 99px;
  background: rgba(56,189,248,0.16);
  border: 1px solid rgba(125,211,252,0.34);
  font-size: 11px;
  font-weight: 700;
  color: #93c5fd;
}
.aqi-pdot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #7dd3fc;
  box-shadow: 0 0 8px #38bdf8;
}
`,
    js: `
const canvas = document.getElementById('aqiCanvas');
const ctx = canvas.getContext('2d');
const card = document.getElementById('aqiCard');
const halo = document.getElementById('aqiHalo');
const mist = document.getElementById('aqiMist');
const mainRing = document.getElementById('aqiMainRing');
const motesG = document.getElementById('aqiMotes');
const valEl = document.getElementById('aqiVal');
const tierEl = document.getElementById('aqiTier');

const NS = 'http://www.w3.org/2000/svg';
const motes = [];
for (let i = 0; i < 20; i++) {
  const c = document.createElementNS(NS, 'circle');
  c.setAttribute('r', (1.2 + (i % 3) * 0.65).toFixed(2));
  c.setAttribute('fill', i % 2 === 0 ? '#e0f2fe' : '#7dd3fc');
  motesG.appendChild(c);
  motes.push({
    el: c,
    baseAng: (i / 20) * Math.PI * 2,
    rad: 64 + (i % 4) * 5.2 - 3,
    speed: (i % 2 === 0 ? 0.3 : -0.24) * (0.8 + (i % 3) * 0.25),
    phase: i * 0.9
  });
}

const pulseSp = new FORMA.Spring(1, { stiffness: 260, damping: 16 });
const hoverSp = new FORMA.Spring(0, { stiffness: 160, damping: 18 });
let aqiDelta = 0;
card.addEventListener('pointerdown', () => {
  aqiDelta = aqiDelta === 0 ? 2 : 0;
  pulseSp.value = 0.92;
  pulseSp.target = 1;
  pulseSp.impulse(3.0);
});
card.addEventListener('pointerenter', () => hoverSp.set(1));
card.addEventListener('pointerleave', () => hoverSp.set(0));

function getTier(v) {
  if (v <= 25) return 'Pure';
  if (v <= 50) return 'Good';
  if (v <= 100) return 'Moderate';
  return 'Elevated';
}

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const aqi = Math.round(Number(FORMA.params.aqi) || 18) + aqiDelta;
  const spd = Number(FORMA.params.humidity) || 1.0;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  valEl.textContent = String(aqi);
  tierEl.textContent = getTier(aqi);

  const ps = pulseSp.step(dt);
  const hv = hoverSp.step(dt);
  const breathe = 1 + Math.sin(t * 2.1 * spd) * (0.038 + hv * 0.025);
  mainRing.setAttribute('r', (62 * breathe * ps).toFixed(2));
  mist.setAttribute('r', (86 + Math.sin(t * 2.1 * spd) * 7 + hv * 6).toFixed(1));
  halo.style.opacity = (0.2 + Math.sin(t * 2.1 * spd) * 0.08 + hv * 0.12).toFixed(3);

  for (let i = 0; i < motes.length; i++) {
    const m = motes[i];
    const ang = m.baseAng + t * m.speed * spd * (1 + hv * 0.6);
    const rr = m.rad + Math.sin(t * 1.8 + m.phase) * (3.8 + hv * 3);
    m.el.setAttribute('cx', (108 + Math.cos(ang) * rr).toFixed(1));
    m.el.setAttribute('cy', (108 + Math.sin(ang) * rr).toFixed(1));
    m.el.setAttribute('opacity', (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 3.2 + m.phase))).toFixed(2));
  }

  const rad = ctx.createRadialGradient(w * 0.5, h * 0.5, 16, w * 0.5, h * 0.5, 220 + hv * 40);
  rad.addColorStop(0, 'rgba(56,189,248,' + (0.14 + hv * 0.12).toFixed(3) + ')');
  rad.addColorStop(1, 'rgba(37,99,235,0)');
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, w, h);
});
`,
  },

  // 405. EV Battery Charge Limit Bar
  {
    slug: 'motion-ev-charge-limit',
    section: 'motion',
    group: 'lifestyle-iot',
    titleZh: '电车充电上限滑轨卡',
    titleEn: 'EV Battery Charge Limit Bar',
    summaryZh: '纯净白底 20 格电池电芯充电上限卡，钴蓝磁吸 Limit 标尺支持拖拽设定 72% / 80% / 92% 并同步估算续航与剩余时间。',
    summaryEn: 'Clean white 20-cell EV battery gauge with draggable cobalt magnetic Limit badge, range forecast, and live time remaining.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '电量主色', labelEn: 'Battery Blue', type: 'color', defaultValue: '#2563eb' },
      { key: 'currentSoc', labelZh: '当前电量(%)', labelEn: 'Current SoC %', type: 'range', defaultValue: 68, min: 20, max: 90, step: 2 },
      { key: 'maxRangeKm', labelZh: '满电续航(km)', labelEn: 'Full Range km', type: 'range', defaultValue: 503, min: 360, max: 760, step: 10 },
    ],
    designNotes: {
      intentZh: '以 20 枚圆角电芯单元结合悬浮钴蓝 Limit 胶囊与环形拖针，在极简白底卡片上直观设定日常/长途充电上限。',
      intentEn: 'Pairs a 20-cell vertical battery bar with a floating cobalt Limit pill and magnetic 80% detent on a crisp white card.',
      useCasesZh: ['新能源车机充电设置', '车联网手机遥控 App', '家充桩功率调度面板'],
      useCasesEn: ['EV infotainment charge bars', 'Companion mobile EV apps', 'Wallbox charger dashboards'],
      engineeringZh: ['单上限 Spring 与 FORMA.magneticSnap 联动 80% 日常推荐刻度，实时计算目标续航公里数与剩余充电分钟数。'],
      engineeringEn: ['Combines a damped cap Spring with 80% magnetic snap to recalculate target range and minutes remaining live.'],
    },
    html: `
<canvas class="ev-bg-canvas" id="evCanvas"></canvas>
<div class="ev-card" id="evCard">
  <div class="ev-head">
    <div>
      <div class="ev-kicker"><span class="ev-kdot"></span>CHARGING</div>
      <div class="ev-soc"><span class="mono" id="evSoc">68%</span><span class="ev-kw mono">11.5 kW</span></div>
    </div>
    <div class="ev-right">
      <div class="ev-rkicker">EST. RANGE</div>
      <div class="ev-range mono" id="evRange">342 km</div>
    </div>
  </div>
  <div class="ev-gauge" id="evGauge">
    <div class="ev-cells" id="evCells"></div>
    <div class="ev-handle" id="evHandle">
      <div class="ev-cap-pill mono" id="evCapPill">Limit 80%</div>
      <div class="ev-line"></div>
      <div class="ev-knob"></div>
    </div>
    <div class="ev-ticks mono">
      <span style="left:50%">50%</span>
      <span style="left:80%" class="is-detent">80%</span>
      <span style="left:98%">100%</span>
    </div>
  </div>
  <div class="ev-foot mono">
    <span id="evTarget">Daily Target · 402 km</span>
    <span id="evLeft">~24 min left</span>
  </div>
</div>`,
    css: `
body {
  background: #f8f9fb;
}
[data-theme="dark"] body, body[data-theme="dark"] {
  background: #050608;
}
.ev-bg-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.ev-card {
  position: relative;
  z-index: 2;
  width: 478px;
  max-width: 92vw;
  border-radius: 26px;
  padding: 24px 28px 22px;
  background: #ffffff;
  border: 1px solid rgba(15,23,42,0.065);
  box-shadow: 0 24px 54px rgba(15,23,42,0.075), 0 3px 10px rgba(15,23,42,0.035);
  user-select: none;
}
[data-theme="dark"] .ev-card {
  background: #141822;
  border-color: rgba(255,255,255,0.09);
  box-shadow: 0 26px 54px rgba(0,0,0,0.62);
}
.ev-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 26px;
}
.ev-kicker {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 9.5px;
  font-weight: 750;
  letter-spacing: 0.11em;
  color: var(--accent);
}
.ev-kdot {
  width: 5.5px;
  height: 5.5px;
  border-radius: 50%;
  background: var(--accent);
}
.ev-soc {
  display: flex;
  align-items: baseline;
  gap: 11px;
  margin-top: 5px;
  font-size: 30px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.025em;
  color: #0f172a;
}
[data-theme="dark"] .ev-soc { color: #f8fafc; }
.ev-kw {
  font-size: 12px;
  font-weight: 600;
  color: #94a3b8;
}
.ev-right { text-align: right; }
.ev-rkicker {
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: #94a3b8;
}
.ev-range {
  margin-top: 6px;
  font-size: 20px;
  font-weight: 800;
  color: #0f172a;
}
[data-theme="dark"] .ev-range { color: #f8fafc; }
.ev-gauge {
  position: relative;
  padding-top: 18px;
  cursor: ew-resize;
  touch-action: none;
}
.ev-cells {
  display: grid;
  grid-template-columns: repeat(20, 1fr);
  gap: 4.5px;
  height: 44px;
}
.ev-cell {
  border-radius: 6px;
  background: #edf1f7;
  transition: background 180ms ease;
}
[data-theme="dark"] .ev-cell {
  background: rgba(255,255,255,0.08);
}
.ev-cell.is-on {
  background: linear-gradient(180deg, #3b82f6, var(--accent));
}
.ev-handle {
  position: absolute;
  top: 10px;
  left: 0;
  width: 0;
  height: 60px;
  pointer-events: none;
  will-change: transform;
}
.ev-cap-pill {
  position: absolute;
  top: -22px;
  left: 50%;
  transform: translateX(-50%);
  padding: 4px 12px;
  border-radius: 99px;
  background: var(--accent);
  color: #ffffff;
  font-size: 10.5px;
  font-weight: 750;
  white-space: nowrap;
  box-shadow: 0 6px 14px color-mix(in srgb, var(--accent) 44%, transparent);
}
.ev-line {
  position: absolute;
  top: 4px;
  left: -1.2px;
  width: 2.4px;
  height: 54px;
  background: var(--accent);
  border-radius: 99px;
}
.ev-knob {
  position: absolute;
  top: 22px;
  left: -8px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #ffffff;
  border: 2.8px solid var(--accent);
  box-shadow: 0 3px 10px rgba(37,99,235,0.42);
}
.ev-ticks {
  position: relative;
  height: 18px;
  margin-top: 10px;
  font-size: 10.5px;
  color: #94a3b8;
}
.ev-ticks span {
  position: absolute;
  transform: translateX(-50%);
}
.ev-ticks .is-detent {
  font-weight: 750;
  color: var(--accent);
}
.ev-foot {
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid rgba(15,23,42,0.06);
  display: flex;
  justify-content: space-between;
  font-size: 11.5px;
  color: #64748b;
}
[data-theme="dark"] .ev-foot {
  border-top-color: rgba(255,255,255,0.07);
}
`,
    js: `
const canvas = document.getElementById('evCanvas');
const ctx = canvas.getContext('2d');
const card = document.getElementById('evCard');
const gauge = document.getElementById('evGauge');
const cellsWrap = document.getElementById('evCells');
const handle = document.getElementById('evHandle');
const socEl = document.getElementById('evSoc');
const rangeEl = document.getElementById('evRange');
const capPill = document.getElementById('evCapPill');
const targetEl = document.getElementById('evTarget');
const leftEl = document.getElementById('evLeft');
const idle = FORMA.createIdleController(card, 2500);

const cellEls = [];
for (let i = 0; i < 20; i++) {
  const c = document.createElement('div');
  c.className = 'ev-cell';
  cellsWrap.appendChild(c);
  cellEls.push(c);
}

const capSp = new FORMA.Spring(0.76, { stiffness: 180, damping: 22 });
const stops = [0.5, 0.7, 0.8, 0.9, 1.0];
let dragging = false;

function scrub(clientX) {
  const r = gauge.getBoundingClientRect();
  const raw = FORMA.clamp((clientX - r.left) / r.width, 0.5, 0.98);
  capSp.set(FORMA.magneticSnap(raw, stops, 0.04, 0.85));
}

gauge.addEventListener('pointerdown', (e) => { idle.markInput(); dragging = true; scrub(e.clientX); });
card.addEventListener('pointerdown', (e) => {
  if (e.target.closest('#evGauge')) return;
  idle.markInput();
  scrub(e.clientX);
});
window.addEventListener('pointermove', (e) => { if (!dragging) return; idle.markInput(); scrub(e.clientX); });
window.addEventListener('pointerup', () => { dragging = false; });

let lastPhase = -1;
FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const soc = (Number(FORMA.params.currentSoc) || 68) / 100;
  const maxKm = Number(FORMA.params.maxRangeKm) || 503;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (idle.idle) {
    const cyc = t % 4.4;
    const phase = cyc < 1.0 ? 0 : cyc < 2.8 ? 1 : 2;
    if (phase !== lastPhase) {
      lastPhase = phase;
      const targets = [0.76, 0.80, 0.90];
      capSp.set(targets[phase]);
    }
  }

  const cap = FORMA.clamp(capSp.step(dt), 0.5, 0.98);
  const gw = gauge.clientWidth || 420;
  handle.style.transform = 'translateX(' + (cap * gw).toFixed(1) + 'px)';

  const filledCells = Math.round(soc * 20);
  for (let i = 0; i < 20; i++) {
    cellEls[i].classList.toggle('is-on', i < filledCells);
  }

  const capPct = Math.round(cap * 100);
  socEl.textContent = Math.round(soc * 100) + '%';
  rangeEl.textContent = Math.round(soc * maxKm) + ' km';
  capPill.textContent = 'Limit ' + capPct + '%';
  targetEl.textContent = (capPct <= 82 ? 'Daily Target · ' : 'Trip Target · ') + Math.round(cap * maxKm) + ' km';
  const deltaPct = Math.max(0, capPct - Math.round(soc * 100));
  leftEl.textContent = deltaPct === 0 ? 'Limit reached' : '~' + Math.round(deltaPct * 2) + ' min left';

  const gr = gauge.getBoundingClientRect();
  const gx = gr.left + cap * gr.width;
  const gy = gr.top + gr.height * 0.5;
  const isDark = FORMA.theme === 'dark';
  const g = ctx.createRadialGradient(gx, gy, 10, gx, gy, 240);
  g.addColorStop(0, isDark ? 'rgba(59,130,246,0.16)' : 'rgba(37,99,235,0.055)');
  g.addColorStop(1, 'rgba(37,99,235,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
});
`,
  },

  // 406. Security Sentry Panning Pill
  {
    slug: 'motion-camera-sentry-pill',
    section: 'motion',
    group: 'lifestyle-iot',
    titleZh: '安防哨兵镜头巡检胶囊',
    titleEn: 'Security Sentry Panning Pill',
    summaryZh: '极简暗黑硬件哨兵状态胶囊，多层蓝宝石镀膜光学镜头平滑巡检摆动，配呼吸蓝点与 Armed 状态字标。',
    summaryEn: 'Ultra-compact dark obsidian sentry capsule with multi-coated sapphire panning lens and breathing blue Armed indicator.',
    tags: ['微交互', '暗黑质感', '暗色模式', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '镀膜反光色', labelEn: 'Lens Coating', type: 'color', defaultValue: '#38bdf8' },
      { key: 'panRange', labelZh: '巡检视场幅度', labelEn: 'Pan Range', type: 'range', defaultValue: 10, min: 4, max: 16, step: 1 },
    ],
    designNotes: {
      intentZh: '以极度克制的紧凑黑曜石胶囊仅呈现蓝宝石光学镜头与 Armed 状态，凭借真实多层镜片视差建立高端硬件安全感。',
      intentEn: 'Distills security sentry hardware into a minimal dark pill featuring a multi-coated sapphire optical lens and Armed status.',
      useCasesZh: ['智能门铃实时状态胶囊', '车载哨兵模式状态条', 'HomeKit 安防预览微件'],
      useCasesEn: ['Smart doorbell status pills', 'Vehicle sentry mode badges', 'HomeKit camera overlays'],
      engineeringZh: ['双轴弹簧驱动内镜虹膜、瞳孔与反光斑视差平移，点击触发光学对焦环轻脉冲。'],
      engineeringEn: ['Dual-axis Springs drive iris, pupil, and specular reflection parallax with tap-to-focus pulse.'],
    },
    html: `
<canvas class="csp-bg-canvas" id="cspCanvas"></canvas>
<div class="csp-pill" id="cspPill">
  <div class="csp-ambient"></div>
  <div class="csp-lens" id="cspLens">
    <div class="csp-barrel">
      <div class="csp-iris" id="cspIris">
        <div class="csp-pupil"></div>
        <div class="csp-glint" id="cspGlint"></div>
      </div>
    </div>
  </div>
  <div class="csp-status">
    <span class="csp-dot" id="cspDot"></span>
    <span class="csp-txt" id="cspTxt">Armed</span>
  </div>
</div>`,
    css: `
body {
  background: #040507;
}
[data-theme="light"] body, body[data-theme="light"] {
  background: #f8f9fb;
}
.csp-bg-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.csp-pill {
  position: relative;
  z-index: 2;
  width: 382px;
  max-width: 92vw;
  height: 136px;
  border-radius: 999px;
  padding: 0 54px 0 22px;
  background: linear-gradient(180deg, #131823, #080b12);
  border: 1px solid rgba(255,255,255,0.11);
  box-shadow: 0 30px 64px rgba(0,0,0,0.78), inset 0 1px 0 rgba(255,255,255,0.1);
  display: flex;
  align-items: center;
  gap: 38px;
  cursor: crosshair;
  touch-action: none;
  user-select: none;
}
[data-theme="light"] .csp-pill {
  background: linear-gradient(180deg, #171e2d, #0b0f19);
}
.csp-ambient {
  position: absolute;
  left: 6px;
  top: 50%;
  width: 184px;
  height: 184px;
  transform: translateY(-50%);
  border-radius: 50%;
  background: radial-gradient(circle, rgba(56,189,248,0.58) 0%, color-mix(in srgb, var(--accent) 30%, transparent) 46%, transparent 72%);
  opacity: 0.36;
  filter: blur(34px);
  pointer-events: none;
}
.csp-lens {
  position: relative;
  z-index: 2;
  width: 94px;
  height: 94px;
  flex-shrink: 0;
  border-radius: 50%;
  padding: 7.5px;
  background: radial-gradient(circle at 32% 28%, #2d3a52, #090d16 74%);
  border: 1.2px solid rgba(148,163,184,0.28);
  box-shadow: inset 0 4px 12px rgba(0,0,0,0.88), 0 0 30px rgba(56,189,248,0.3);
  will-change: transform;
}
.csp-barrel {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: radial-gradient(circle at 50% 50%, #0b162c, #03060c 82%);
  border: 1.2px solid rgba(96,165,250,0.36);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}
.csp-iris {
  position: relative;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: radial-gradient(circle at 38% 35%, #bae6fd 0%, #3b82f6 48%, #0b1428 84%);
  border: 2px solid rgba(186,230,253,0.86);
  box-shadow: 0 0 22px var(--accent);
  display: flex;
  align-items: center;
  justify-content: center;
  will-change: transform;
}
.csp-pupil {
  width: 19px;
  height: 19px;
  border-radius: 50%;
  background: #030712;
  border: 1.3px solid rgba(56,189,248,0.68);
}
.csp-glint {
  position: absolute;
  top: 7.5px;
  left: 9.5px;
  width: 10px;
  height: 6px;
  border-radius: 50%;
  background: rgba(255,255,255,0.96);
  transform: rotate(-28deg);
}
.csp-status {
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 13px;
}
.csp-dot {
  width: 8.5px;
  height: 8.5px;
  border-radius: 50%;
  background: #7dd3fc;
  box-shadow: 0 0 16px var(--accent);
}
.csp-txt {
  font-size: 24px;
  font-weight: 600;
  letter-spacing: -0.018em;
  color: #f8fafc;
}
`,
    js: `
const canvas = document.getElementById('cspCanvas');
const ctx = canvas.getContext('2d');
const pill = document.getElementById('cspPill');
const lens = document.getElementById('cspLens');
const iris = document.getElementById('cspIris');
const glint = document.getElementById('cspGlint');
const dot = document.getElementById('cspDot');
const idle = FORMA.createIdleController(pill, 2400);

const pxSp = new FORMA.Spring(0, { stiffness: 120, damping: 18 });
const pySp = new FORMA.Spring(0, { stiffness: 120, damping: 18 });
const focusSp = new FORMA.Spring(1, { stiffness: 320, damping: 16 });

function track(e) {
  const r = pill.getBoundingClientRect();
  const nx = FORMA.clamp(((e.clientX - r.left) / r.width - 0.5) * 2, -1, 1);
  const ny = FORMA.clamp(((e.clientY - r.top) / r.height - 0.5) * 2, -1, 1);
  pxSp.set(nx);
  pySp.set(ny);
}

pill.addEventListener('pointerdown', (e) => {
  idle.markInput();
  track(e);
  focusSp.value = 0.92;
  focusSp.target = 1;
  focusSp.impulse(2.8);
});
pill.addEventListener('pointermove', (e) => {
  if (e.buttons > 0 || e.pointerType === 'mouse') {
    idle.markInput();
    track(e);
  }
});
pill.addEventListener('pointerleave', () => { pxSp.set(0); pySp.set(0); });

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const range = Number(FORMA.params.panRange) || 10;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (idle.idle) {
    pxSp.set(Math.sin(t * 1.15) * 0.85);
    pySp.set(Math.sin(t * 2.1) * 0.35);
  }
  const nx = pxSp.step(dt);
  const ny = pySp.step(dt);
  const fs = focusSp.step(dt);

  lens.style.transform = 'scale(' + fs.toFixed(3) + ')';
  iris.style.transform = 'translate(' + (nx * range).toFixed(2) + 'px,' + (ny * range * 0.65).toFixed(2) + 'px)';
  glint.style.transform = 'translate(' + (-nx * 3.4).toFixed(1) + 'px,' + (-ny * 2.2).toFixed(1) + 'px) rotate(-28deg)';
  dot.style.opacity = (0.55 + 0.45 * Math.sin(t * 3.4)).toFixed(2);

  const lr = lens.getBoundingClientRect();
  const gx = lr.left + lr.width * 0.5 + nx * 16;
  const gy = lr.top + lr.height * 0.5 + ny * 10;
  const g = ctx.createRadialGradient(gx, gy, 10, gx, gy, 210);
  g.addColorStop(0, 'rgba(56,189,248,0.2)');
  g.addColorStop(1, 'rgba(37,99,235,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
});
`,
  },

  // 407. Thermostat Arc Rotary Dial
  {
    slug: 'motion-thermostat-arc-dial',
    section: 'motion',
    group: 'lifestyle-iot',
    titleZh: '恒温器弧形旋控盘',
    titleEn: 'Thermostat Arc Rotary Dial',
    summaryZh: '纯净白底雕琢圆形智能恒温旋控盘，40 道径向刻度与钴蓝温度弧随旋转逐格点亮并实时刷新中央目标温度。',
    summaryEn: 'Sculpted pearl-white circular HomeKit thermostat dial illuminating 40 radial bezel ticks and cobalt arc smoothly with target °C.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'targetTemp', labelZh: '目标温度(°C)', labelEn: 'Target °C', type: 'range', defaultValue: 20.5, min: 16, max: 28, step: 0.5, unit: '°C' },
      { key: 'ambientTemp', labelZh: '室内当前(°C)', labelEn: 'Room °C', type: 'range', defaultValue: 22.0, min: 15, max: 28, step: 0.5, unit: '°C' },
    ],
    designNotes: {
      intentZh: '以珠光白双层同心圆硬件表盘与精细径向蓝灰刻度呈现精密恒温器手感，旋转拖拽平滑更新目标温度。',
      intentEn: 'Emulates a precision pearl-white rotary thermostat with 40 illuminated radial ticks, cobalt arc, and crisp center readout.',
      useCasesZh: ['全屋智能恒温器', '空调与地暖面板', '车载双区温控旋钮'],
      useCasesEn: ['Smart home thermostats', 'HVAC & radiant heating controls', 'Automotive climate dials'],
      engineeringZh: ['通过圆周 atan2 拖拽驱动温度 Spring，实时点亮 270° 径向刻度、内圈蓝弧与白色旋钮点位。'],
      engineeringEn: ['Drives 40 radial tick colors, 270° cobalt arc stroke, and orbiting white knob from one damped temperature Spring.'],
    },
    html: `
<canvas class="tad-bg-canvas" id="tadCanvas"></canvas>
<div class="tad-root" id="tadCard">
  <div class="tad-dial" id="tadDial">
    <svg viewBox="0 0 216 216" width="302" height="302">
      <defs>
        <linearGradient id="tadArcGrad" gradientUnits="userSpaceOnUse" x1="48" y1="168" x2="168" y2="56">
          <stop offset="0%" stop-color="#bae6fd" />
          <stop offset="48%" stop-color="#38bdf8" />
          <stop offset="100%" stop-color="#2563eb" />
        </linearGradient>
      </defs>
      <!-- Outer white sculpted bezel -->
      <circle cx="108" cy="108" r="98" fill="#ffffff" stroke="rgba(15,23,42,0.06)" stroke-width="1" id="tadOuter" />
      <circle cx="108" cy="108" r="90" fill="#f8fafd" stroke="rgba(148,163,184,0.14)" stroke-width="1" id="tadWell" />
      <!-- 40 radial ticks -->
      <g id="tadTicks"></g>
      <!-- 270° arc track & active cobalt arc -->
      <circle cx="108" cy="108" r="68" fill="none" stroke="#e4ecf6" stroke-width="6.8" stroke-linecap="round" stroke-dasharray="320.4 427.3" transform="rotate(135 108 108)" id="tadTrack" />
      <circle id="tadArc" cx="108" cy="108" r="68" fill="none" stroke="url(#tadArcGrad)" stroke-width="6.8" stroke-linecap="round" stroke-dasharray="180 427.3" transform="rotate(135 108 108)" style="filter:drop-shadow(0 0 7px rgba(56,189,248,0.52));" />
      <!-- Raised center dial face -->
      <circle cx="108" cy="108" r="54" fill="#ffffff" stroke="rgba(15,23,42,0.05)" stroke-width="1" id="tadFace" style="filter:drop-shadow(0 8px 18px rgba(15,23,42,0.08));" />
      <!-- Min / Max gap labels -->
      <text x="64" y="176" text-anchor="middle" fill="#94a3b8" font-size="7.5" font-weight="600" font-family="ui-monospace,monospace">16°</text>
      <text x="152" y="176" text-anchor="middle" fill="#94a3b8" font-size="7.5" font-weight="600" font-family="ui-monospace,monospace">28°</text>
      <!-- Orbiting thumb knob -->
      <g id="tadKnob" transform="translate(108 40)">
        <circle r="10.5" fill="rgba(56,189,248,0.24)" />
        <circle r="6.8" fill="#ffffff" stroke="#2563eb" stroke-width="2.2" />
        <circle r="2.1" fill="#2563eb" />
      </g>
    </svg>
    <div class="tad-center">
      <span class="tad-mode"><span class="tad-mdot"></span><span id="tadMode">COOLING</span></span>
      <span class="tad-temp mono" id="tadTemp">20.5°</span>
      <span class="tad-dash"></span>
    </div>
  </div>
</div>`,
    css: `
body {
  background: #ffffff;
}
[data-theme="dark"] body, body[data-theme="dark"] {
  background: #050608;
}
.tad-bg-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.tad-root {
  position: relative;
  z-index: 2;
  width: 316px;
  height: 316px;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
}
.tad-dial {
  position: relative;
  width: 302px;
  height: 302px;
  cursor: grab;
  touch-action: none;
  filter: drop-shadow(0 24px 46px rgba(37,99,235,0.09)) drop-shadow(0 5px 14px rgba(15,23,42,0.06));
}
.tad-dial:active { cursor: grabbing; }
.tad-center {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  pointer-events: none;
}
.tad-mode {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 9.5px;
  font-weight: 750;
  letter-spacing: 0.12em;
  color: #2563eb;
}
.tad-mdot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #2563eb;
}
.tad-temp {
  font-size: 33px;
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.03em;
  color: #0f172a;
}
[data-theme="dark"] .tad-temp { color: #f8fafc; }
.tad-dash {
  width: 18px;
  height: 2.8px;
  border-radius: 99px;
  background: rgba(37,99,235,0.4);
  margin-top: 3px;
}
`,
    js: `
const canvas = document.getElementById('tadCanvas');
const ctx = canvas.getContext('2d');
const card = document.getElementById('tadCard');
const outerC = document.getElementById('tadOuter');
const wellC = document.getElementById('tadWell');
const faceC = document.getElementById('tadFace');
const ticksG = document.getElementById('tadTicks');
const track = document.getElementById('tadTrack');
const arc = document.getElementById('tadArc');
const knob = document.getElementById('tadKnob');
const modeEl = document.getElementById('tadMode');
const tempEl = document.getElementById('tadTemp');
const idle = FORMA.createIdleController(card, 2500);

const NS = 'http://www.w3.org/2000/svg';
const tickEls = [];
const TICK_N = 40;
for (let i = 0; i <= TICK_N; i++) {
  const deg = 135 + (i / TICK_N) * 270;
  const rad = (deg * Math.PI) / 180;
  const major = i % 5 === 0;
  const r1 = major ? 75 : 76.5;
  const r2 = major ? 84.5 : 83;
  const l = document.createElementNS(NS, 'line');
  l.setAttribute('x1', (108 + Math.cos(rad) * r1).toFixed(1));
  l.setAttribute('y1', (108 + Math.sin(rad) * r1).toFixed(1));
  l.setAttribute('x2', (108 + Math.cos(rad) * r2).toFixed(1));
  l.setAttribute('y2', (108 + Math.sin(rad) * r2).toFixed(1));
  l.setAttribute('stroke', '#d7e0ec');
  l.setAttribute('stroke-width', major ? '1.65' : '1.15');
  l.setAttribute('stroke-linecap', 'round');
  ticksG.appendChild(l);
  tickEls.push(l);
}

const CIRC = 2 * Math.PI * 68;
const ARC_MAX = CIRC * 0.75;
const tempSp = new FORMA.Spring(17.9, { stiffness: 120, damping: 20 });
let dragging = false;

FORMA.onUpdate(() => {
  tempSp.set(Number(FORMA.params.targetTemp) || 20.5);
});

function setFromPointer(e) {
  const r = card.getBoundingClientRect();
  let deg = (Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180) / Math.PI;
  if (deg < 0) deg += 360;
  let rel = deg - 135;
  if (rel < 0) rel += 360;
  if (rel > 315) rel = 0;
  const u = FORMA.clamp(rel / 270, 0, 1);
  tempSp.set(16 + u * 12);
}

card.addEventListener('pointerdown', (e) => { idle.markInput(); dragging = true; setFromPointer(e); });
card.addEventListener('pointermove', (e) => { if (!dragging) { idle.markInput(); setFromPointer(e); } });
window.addEventListener('pointermove', (e) => { if (!dragging) return; idle.markInput(); setFromPointer(e); });
window.addEventListener('pointerup', () => { dragging = false; });

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const ambient = Number(FORMA.params.ambientTemp) || 22.0;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (idle.idle) {
    const wave = 20.4 + Math.sin(t * 1.15 - 1.1) * 2.5;
    tempSp.set(FORMA.clamp(wave, 16.5, 27.2));
  }
  const temp = FORMA.clamp(tempSp.step(dt), 16, 28);
  const u = (temp - 16) / 12;

  const isDark = FORMA.theme === 'dark';
  outerC.setAttribute('fill', isDark ? '#141822' : '#ffffff');
  wellC.setAttribute('fill', isDark ? '#0e131e' : '#f8fafd');
  faceC.setAttribute('fill', isDark ? '#181e2c' : '#ffffff');
  track.setAttribute('stroke', isDark ? 'rgba(255,255,255,0.09)' : '#e4ecf6');

  const filled = ARC_MAX * u;
  arc.setAttribute('stroke-dasharray', filled.toFixed(2) + ' ' + CIRC.toFixed(2));

  const activeTicks = Math.round(u * TICK_N);
  for (let i = 0; i <= TICK_N; i++) {
    tickEls[i].setAttribute('stroke', i <= activeTicks ? '#3b82f6' : (isDark ? 'rgba(148,163,184,0.22)' : '#d7e0ec'));
  }

  const rad = ((135 + u * 270) * Math.PI) / 180;
  const kx = 108 + Math.cos(rad) * 68;
  const ky = 108 + Math.sin(rad) * 68;
  knob.setAttribute('transform', 'translate(' + kx.toFixed(1) + ' ' + ky.toFixed(1) + ')');

  tempEl.textContent = temp.toFixed(1) + '°';
  modeEl.textContent = temp > ambient + 0.5 ? 'HEATING' : 'COOLING';

  const cr = card.getBoundingClientRect();
  const gx = cr.left + (kx / 216) * cr.width;
  const gy = cr.top + (ky / 216) * cr.height;
  const g = ctx.createRadialGradient(gx, gy, 10, gx, gy, 220);
  g.addColorStop(0, isDark ? 'rgba(56,189,248,0.16)' : 'rgba(56,189,248,0.06)');
  g.addColorStop(1, 'rgba(56,189,248,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
});
`,
  },

  // 408. Smart Lock Mechanical Deadbolt
  {
    slug: 'motion-smart-lock-bolt',
    section: 'motion',
    group: 'lifestyle-iot',
    titleZh: '智能门锁插销启闭轨',
    titleEn: 'Smart Lock Mechanical Deadbolt',
    summaryZh: '极简暗黑拉丝金属智能门锁插销胶囊，抛光银铬圆柱锁舌在阻尼弹簧下干脆插入发光蓝环锁孔并切换 Locked 状态。',
    summaryEn: 'Compact obsidian deadbolt pill with machined chrome bolt sliding crisply into a luminous blue magnetic strike ring.',
    tags: ['微交互', '暗黑质感', '暗色模式', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'stiffness', labelZh: '锁舌弹力', labelEn: 'Bolt Stiffness', type: 'range', defaultValue: 260, min: 140, max: 420, step: 20 },
      { key: 'damping', labelZh: '落锁阻尼', labelEn: 'Bolt Damping', type: 'range', defaultValue: 20, min: 12, max: 34, step: 1 },
    ],
    designNotes: {
      intentZh: '以一体成型暗黑胶囊容纳抛光金属锁舌与蓝光锁孔，用清脆的水平机械落位与蓝晕点亮传递真实门锁安全感。',
      intentEn: 'Houses a machined chrome bolt and glowing blue strike socket inside a sleek obsidian capsule for unmistakable tactile locking.',
      useCasesZh: ['HomeKit 智能门锁开关', '车门落锁控制条', '私密保险箱解锁滑块'],
      useCasesEn: ['HomeKit smart deadbolts', 'Car door lock controls', 'Encrypted vault latches'],
      engineeringZh: ['支持点击与横向拖拽金属锁舌，越过 50% 自动落位并同步点亮右侧发光蓝环锁孔与左侧状态 LED。'],
      engineeringEn: ['Supports click and horizontal drag with 50% snap detent, illuminating the blue strike halo and status LED on engagement.'],
    },
    html: `
<canvas class="slb-bg-canvas" id="slbCanvas"></canvas>
<div class="slb-pill" id="slbCard">
  <div class="slb-glow" id="slbGlow"></div>
  <div class="slb-status">
    <span class="slb-led" id="slbLed"></span>
    <span class="slb-state" id="slbState">Unlocked</span>
  </div>
  <div class="slb-mech" id="slbMech">
    <div class="slb-socket" id="slbStrike"></div>
    <div class="slb-bolt" id="slbBolt">
      <div class="slb-grip"><i></i><i></i><i></i></div>
      <div class="slb-tip-glow" id="slbTipGlow"></div>
    </div>
  </div>
</div>`,
    css: `
body {
  background: #050608;
}
[data-theme="light"] body, body[data-theme="light"] {
  background: #f8f9fb;
}
.slb-bg-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.slb-pill {
  position: relative;
  z-index: 2;
  width: 454px;
  max-width: 92vw;
  height: 140px;
  border-radius: 999px;
  padding: 0 32px 0 40px;
  background: linear-gradient(180deg, #131823, #080b12);
  border: 1px solid rgba(255,255,255,0.11);
  box-shadow: 0 30px 64px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.1);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  cursor: pointer;
  touch-action: none;
  user-select: none;
}
[data-theme="light"] .slb-pill {
  background: linear-gradient(180deg, #171e2d, #0b0f19);
}
.slb-glow {
  position: absolute;
  right: 8px;
  top: 50%;
  width: 210px;
  height: 180px;
  transform: translateY(-50%);
  border-radius: 50%;
  background: radial-gradient(circle, rgba(56,189,248,0.68) 0%, rgba(37,99,235,0.3) 46%, transparent 72%);
  opacity: 0;
  filter: blur(34px);
  pointer-events: none;
  transition: opacity 280ms ease;
}
.slb-status {
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  min-width: 118px;
}
.slb-led {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: rgba(148,163,184,0.38);
  transition: background-color 220ms ease, box-shadow 220ms ease;
}
.slb-led.is-locked {
  background: #7dd3fc;
  box-shadow: 0 0 16px #38bdf8;
}
.slb-state {
  font-size: 19px;
  font-weight: 600;
  color: rgba(148,163,184,0.64);
  transition: color 220ms ease;
}
.slb-state.is-locked {
  color: #f8fafc;
}
.slb-mech {
  position: relative;
  z-index: 2;
  width: 206px;
  height: 62px;
  border-radius: 99px;
  background: linear-gradient(180deg, #05070c, #0c111b);
  border: 1px solid rgba(255,255,255,0.09);
  box-shadow: inset 0 6px 14px rgba(0,0,0,0.88);
  display: flex;
  align-items: center;
  padding: 0 9px;
  cursor: grab;
}
.slb-mech:active { cursor: grabbing; }
.slb-socket {
  position: absolute;
  right: 9px;
  top: 50%;
  width: 40px;
  height: 40px;
  margin-top: -20px;
  border-radius: 50%;
  background: rgba(15,23,42,0.85);
  border: 1.8px solid rgba(148,163,184,0.2);
  box-shadow: inset 0 3px 8px rgba(0,0,0,0.92);
  transition: border-color 240ms ease, box-shadow 240ms ease, background-color 240ms ease;
}
.slb-socket.is-locked {
  background: rgba(37,99,235,0.38);
  border-color: #bae6fd;
  box-shadow: 0 0 30px rgba(56,189,248,0.96), inset 0 0 14px rgba(186,230,253,0.75);
}
.slb-bolt {
  position: relative;
  z-index: 3;
  width: 120px;
  height: 38px;
  border-radius: 99px;
  background: linear-gradient(180deg, #f8fafc 0%, #cbd5e1 44%, #64748b 56%, #dbe4f0 100%);
  border: 1.2px solid rgba(255,255,255,0.82);
  box-shadow: 0 7px 18px rgba(0,0,0,0.62), inset 0 1.5px 1.5px #ffffff;
  display: flex;
  align-items: center;
  padding-left: 18px;
  overflow: hidden;
  will-change: transform;
}
.slb-grip {
  display: flex;
  gap: 5px;
}
.slb-grip i {
  width: 2.5px;
  height: 16px;
  border-radius: 99px;
  background: rgba(15,23,42,0.36);
  box-shadow: 1px 0 0 rgba(255,255,255,0.58);
  display: block;
}
.slb-tip-glow {
  position: absolute;
  right: 0;
  top: 0;
  bottom: 0;
  width: 36px;
  background: linear-gradient(90deg, transparent, rgba(56,189,248,0.7));
  opacity: 0;
  transition: opacity 220ms ease;
}
.slb-tip-glow.is-locked {
  opacity: 1;
}
`,
    js: `
const canvas = document.getElementById('slbCanvas');
const ctx = canvas.getContext('2d');
const card = document.getElementById('slbCard');
const mech = document.getElementById('slbMech');
const bolt = document.getElementById('slbBolt');
const strike = document.getElementById('slbStrike');
const tipGlow = document.getElementById('slbTipGlow');
const glow = document.getElementById('slbGlow');
const led = document.getElementById('slbLed');
const stateEl = document.getElementById('slbState');
const idle = FORMA.createIdleController(card, 2500);

const boltSp = new FORMA.Spring(0, { stiffness: 260, damping: 20 });
const hoverSp = new FORMA.Spring(0, { stiffness: 160, damping: 18 });
let locked = false;
let dragging = false;
let startX = 0;
let startVal = 0;
let moved = false;

FORMA.onUpdate(() => {
  boltSp.stiffness = Number(FORMA.params.stiffness) || 260;
  boltSp.damping = Number(FORMA.params.damping) || 20;
});

function setLocked(next) {
  locked = next;
  boltSp.set(locked ? 1 : 0);
}

card.addEventListener('pointerdown', (e) => {
  idle.markInput();
  dragging = true;
  moved = false;
  startX = e.clientX;
  startVal = boltSp.value;
});
card.addEventListener('pointerenter', () => hoverSp.set(1));
card.addEventListener('pointerleave', () => hoverSp.set(0));
window.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  idle.markInput();
  const dx = e.clientX - startX;
  if (Math.abs(dx) > 14) moved = true;
  boltSp.set(FORMA.clamp(startVal + dx / 64, 0, 1));
});
window.addEventListener('pointerup', () => {
  if (!dragging) return;
  dragging = false;
  if (!moved) {
    setLocked(!locked);
  } else {
    const crossed = locked ? boltSp.target < 0.72 : boltSp.target > 0.28;
    setLocked(locked ? !crossed : crossed);
  }
});

let lastPhase = -1;
FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (idle.idle) {
    const cyc = t % 4.8;
    const phase = cyc < 1.15 ? 0 : 1;
    if (phase !== lastPhase) {
      lastPhase = phase;
      setLocked(phase === 1);
    }
  }

  const p = FORMA.clamp(boltSp.step(dt), -0.05, 1.05);
  const hv = hoverSp.step(dt);
  const travel = 64;
  bolt.style.transform = 'translateX(' + (p * travel).toFixed(2) + 'px)';

  const isEngaged = p > 0.55;
  led.classList.toggle('is-locked', isEngaged);
  stateEl.classList.toggle('is-locked', isEngaged);
  stateEl.textContent = isEngaged ? 'Locked' : 'Unlocked';
  strike.classList.toggle('is-locked', isEngaged);
  tipGlow.classList.toggle('is-locked', isEngaged);
  glow.style.opacity = isEngaged ? '0.92' : (hv * 0.28).toFixed(2);

  const sr = strike.getBoundingClientRect();
  const gx = sr.left + sr.width * 0.5;
  const gy = sr.top + sr.height * 0.5;
  const rad = ctx.createRadialGradient(gx, gy, 10, gx, gy, 240);
  const alpha = isEngaged ? 0.28 + hv * 0.08 : hv * 0.1;
  rad.addColorStop(0, 'rgba(56,189,248,' + alpha.toFixed(3) + ')');
  rad.addColorStop(0.5, 'rgba(37,99,235,' + (alpha * 0.35).toFixed(3) + ')');
  rad.addColorStop(1, 'rgba(37,99,235,0)');
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, w, h);
});
`,
  },
];
