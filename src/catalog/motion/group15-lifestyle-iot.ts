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
      { key: 'accent', labelZh: '冰晶主色', labelEn: 'Ice Glow', type: 'color', defaultValue: '#38bdf8' },
      { key: 'streak', labelZh: '连胜天数', labelEn: 'Streak Days', type: 'range', defaultValue: 14, min: 3, max: 99, step: 1 },
      { key: 'shimmer', labelZh: '结晶光强', labelEn: 'Shimmer Intensity', type: 'range', defaultValue: 0.85, min: 0.3, max: 1.4, step: 0.05 },
    ],
    designNotes: {
      intentZh: '以多面晶体盾牌隐喻连胜保护状态，用冷色调高光扫射传递安全与奖励感。',
      intentEn: 'Uses a faceted ice shield with specular sweep to communicate active streak protection.',
      useCasesZh: ['语言学习连胜保护', '打卡习惯守护章', '会员权益激活徽章'],
      useCasesEn: ['Language streak freeze', 'Habit protection badge', 'Membership shield activation'],
      engineeringZh: ['通过 Spring 驱动护盾缩放回弹与脉冲波纹，并以 SVG 线性渐变位移实现冰晶扫光。'],
      engineeringEn: ['Combines Spring scale pop, expanding frost ring, and animated SVG gradient shimmer.'],
    },
    html: `
<div class="sfs-card" id="sfsCard">
  <div class="sfs-halo" id="sfsHalo"></div>
  <div class="sfs-ring" id="sfsRing"></div>
  <div class="sfs-emblem" id="sfsEmblem">
    <svg viewBox="0 0 120 132" width="108" height="118">
      <defs>
        <linearGradient id="sfsGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#e0f2fe" />
          <stop offset="45%" stop-color="var(--accent)" />
          <stop offset="100%" stop-color="#0369a1" />
        </linearGradient>
        <linearGradient id="sfsSweep" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stop-color="rgba(255,255,255,0)" />
          <stop offset="50%" stop-color="rgba(255,255,255,0.85)" />
          <stop offset="100%" stop-color="rgba(255,255,255,0)" />
        </linearGradient>
        <clipPath id="sfsClip">
          <path d="M60 8 L108 26 L102 74 C98 98 80 115 60 124 C40 115 22 98 18 74 L12 26 Z" />
        </clipPath>
      </defs>
      <path class="sfs-base" d="M60 8 L108 26 L102 74 C98 98 80 115 60 124 C40 115 22 98 18 74 L12 26 Z" fill="url(#sfsGrad)" />
      <g clip-path="url(#sfsClip)">
        <polygon points="60,8 108,26 60,64" fill="rgba(255,255,255,0.22)" />
        <polygon points="60,8 12,26 60,64" fill="rgba(255,255,255,0.08)" />
        <polygon points="60,64 102,74 60,124" fill="rgba(0,0,0,0.16)" />
        <polygon points="60,64 18,74 60,124" fill="rgba(255,255,255,0.12)" />
        <rect id="sfsShimmer" x="-80" y="0" width="70" height="140" fill="url(#sfsSweep)" transform="skewX(-22)" />
      </g>
      <path d="M60 8 L108 26 L102 74 C98 98 80 115 60 124 C40 115 22 98 18 74 L12 26 Z" fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="1.8" />
      <path d="M60 36 L60 82 M42 48 L78 70 M78 48 L42 70" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" opacity="0.95" />
      <circle cx="60" cy="59" r="5" fill="#ffffff" />
    </svg>
    <div class="sfs-shards" id="sfsShards"></div>
  </div>
  <div class="sfs-info">
    <div class="sfs-pill" id="sfsPill"><span class="sfs-dot"></span><span id="sfsState">FREEZE ARMED</span></div>
    <div class="sfs-title"><span class="tabular" id="sfsDays">14</span> Day Streak</div>
    <div class="sfs-sub">Tap shield to pulse crystalline barrier</div>
  </div>
</div>`,
    css: `
.sfs-card {
  position: relative;
  width: 368px;
  height: 186px;
  border-radius: 26px;
  padding: 20px 24px;
  background: linear-gradient(150deg, rgba(24,28,38,0.92), rgba(11,13,18,0.96));
  border: 1px solid rgba(255,255,255,0.12);
  box-shadow: 0 24px 48px rgba(0,0,0,0.48), inset 0 1px 0 rgba(255,255,255,0.14);
  display: flex;
  align-items: center;
  gap: 22px;
  cursor: pointer;
  overflow: hidden;
}
[data-theme="light"] .sfs-card {
  background: linear-gradient(150deg, #ffffff, #eef6fc);
  border-color: rgba(2,132,199,0.18);
  box-shadow: 0 18px 38px rgba(2,132,199,0.12), inset 0 1px 0 #ffffff;
}
.sfs-halo {
  position: absolute;
  left: 16px;
  top: 50%;
  width: 150px;
  height: 150px;
  border-radius: 50%;
  transform: translateY(-50%);
  background: radial-gradient(circle, var(--accent) 0%, transparent 70%);
  opacity: 0.28;
  filter: blur(18px);
  pointer-events: none;
}
.sfs-ring {
  position: absolute;
  left: 26px;
  top: 50%;
  width: 108px;
  height: 108px;
  margin-top: -54px;
  border-radius: 50%;
  border: 1.5px solid var(--accent);
  opacity: 0;
  pointer-events: none;
}
.sfs-emblem {
  position: relative;
  width: 108px;
  height: 118px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  will-change: transform;
  filter: drop-shadow(0 10px 22px rgba(56,189,248,0.38));
}
.sfs-shards {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.sfs-shard {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 7px;
  height: 7px;
  background: #e0f2fe;
  clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
  box-shadow: 0 0 8px var(--accent);
}
.sfs-info {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.sfs-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  width: fit-content;
  padding: 4px 10px;
  border-radius: 99px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--accent);
  background: rgba(56,189,248,0.14);
  border: 1px solid rgba(56,189,248,0.32);
}
.sfs-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 8px var(--accent);
}
.sfs-title {
  font-size: 23px;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: var(--ink);
}
.sfs-sub {
  font-size: 12px;
  color: var(--ink-2);
  line-height: 1.35;
}
`,
    js: `
const card = document.getElementById('sfsCard');
const emblem = document.getElementById('sfsEmblem');
const halo = document.getElementById('sfsHalo');
const ring = document.getElementById('sfsRing');
const shimmer = document.getElementById('sfsShimmer');
const shardsWrap = document.getElementById('sfsShards');
const daysEl = document.getElementById('sfsDays');
const stateEl = document.getElementById('sfsState');
const idle = FORMA.createIdleController(card, 2400);

const shardCount = 6;
const shards = [];
for (let i = 0; i < shardCount; i++) {
  const el = document.createElement('div');
  el.className = 'sfs-shard';
  shardsWrap.appendChild(el);
  shards.push({ el, angle: (i / shardCount) * Math.PI * 2 });
}

const scaleSp = new FORMA.Spring(1, { stiffness: 300, damping: 18 });
const tiltSp = new FORMA.Spring(0, { stiffness: 220, damping: 20 });
const ringSp = new FORMA.Spring(0, { stiffness: 120, damping: 18 });
let armed = true;
let burstAge = 0.2;
let lastCycle = -1;

function triggerShield(toggle) {
  if (toggle) armed = !armed;
  scaleSp.value = 0.88;
  scaleSp.target = armed ? 1.04 : 0.96;
  scaleSp.impulse(2.8);
  ringSp.snap(0);
  ringSp.set(1);
  burstAge = 0;
  stateEl.textContent = armed ? 'FREEZE ARMED' : 'STANDBY MODE';
}

function syncParams() {
  daysEl.textContent = String(Math.round(Number(FORMA.params.streak) || 14));
}
syncParams();
FORMA.onUpdate(syncParams);

card.addEventListener('pointerdown', () => {
  idle.markInput();
  scaleSp.set(0.92);
});
card.addEventListener('pointerup', () => {
  idle.markInput();
  triggerShield(true);
});
card.addEventListener('pointermove', (e) => {
  const r = card.getBoundingClientRect();
  const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
  tiltSp.set(nx * 10);
});
card.addEventListener('pointerleave', () => {
  tiltSp.set(0);
});

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const shimmerPower = Number(FORMA.params.shimmer) || 0.85;
  if (idle.idle) {
    const cycle = Math.floor(t / 3.2);
    if (cycle !== lastCycle) {
      lastCycle = cycle;
      armed = true;
      triggerShield(false);
    }
    tiltSp.set(Math.sin(t * 1.4) * 5);
  }
  burstAge += dt;
  if (burstAge > 0.45 && armed) scaleSp.set(1);

  const sc = scaleSp.step(dt);
  const tilt = tiltSp.step(dt);
  const rp = ringSp.step(dt);
  const floatY = Math.sin(t * 2.4) * 3.5;

  emblem.style.transform = 'translateY(' + floatY.toFixed(2) + 'px) rotate(' + (tilt * 0.5).toFixed(2) + 'deg) scale(' + sc.toFixed(3) + ')';

  const sweepPhase = ((t * 0.55) % 1);
  const sx = -90 + sweepPhase * 280;
  shimmer.setAttribute('x', sx.toFixed(1));
  shimmer.setAttribute('opacity', (armed ? 0.9 * shimmerPower : 0.25).toFixed(2));

  const glowOp = (armed ? 0.26 + Math.sin(t * 3.1) * 0.09 : 0.08) * shimmerPower;
  halo.style.opacity = FORMA.clamp(glowOp, 0.05, 0.65).toFixed(3);

  ring.style.transform = 'scale(' + (0.85 + rp * 0.85).toFixed(3) + ')';
  ring.style.opacity = ((1 - rp) * (armed ? 0.75 : 0.2)).toFixed(3);

  for (let i = 0; i < shards.length; i++) {
    const s = shards[i];
    const ang = s.angle + t * 0.65;
    const rad = 48 + Math.sin(t * 2.8 + i) * 5 + (1 - Math.min(1, burstAge * 1.6)) * 12;
    const x = Math.cos(ang) * rad;
    const y = Math.sin(ang) * rad * 0.92;
    s.el.style.transform = 'translate(' + (x - 3.5).toFixed(1) + 'px,' + (y - 3.5).toFixed(1) + 'px) scale(' + (armed ? (0.75 + 0.35 * Math.sin(t * 4 + i)) : 0.3).toFixed(2) + ')';
    s.el.style.opacity = (armed ? 0.85 : 0.2).toFixed(2);
  }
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
    summaryZh: '圆润课程进度胶囊条，平滑推进完成度并在达成 100% 时弹出金色奖杯勾号与庆祝微光。',
    summaryEn: 'Module progress pill animating smooth completion fill and popping a golden trophy checkmark at 100%.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '进度条色', labelEn: 'Progress Color', type: 'color', defaultValue: '#34c759' },
      { key: 'lessons', labelZh: '章节课节数', labelEn: 'Total Lessons', type: 'range', defaultValue: 8, min: 4, max: 12, step: 1 },
      { key: 'bounce', labelZh: '奖杯回弹', labelEn: 'Trophy Bounce', type: 'range', defaultValue: 1.15, min: 0.7, max: 1.6, step: 0.05 },
    ],
    designNotes: {
      intentZh: '让单章课程收尾具备明确的视觉回报，用弹簧奖杯弹出替代生硬的静态对勾。',
      intentEn: 'Rewards module completion with a crisp progress fill and spring-popping golden trophy badge.',
      useCasesZh: ['在线课程大纲节点', 'Onboarding 清单胶囊', '技能树阶段完成提示'],
      useCasesEn: ['Course syllabus items', 'Onboarding checklist pills', 'Skill tree milestones'],
      engineeringZh: ['进度条与奖杯图标采用独立 Spring 参数，满槽瞬间触发 6 道放射微光粒子。'],
      engineeringEn: ['Separate fill and trophy springs trigger a 6-ray sparkle burst upon crossing 99.5%.'],
    },
    html: `
<div class="cpp-wrap" id="cppWrap">
  <div class="cpp-pill" id="cppPill">
    <div class="cpp-top">
      <div class="cpp-meta">
        <span class="cpp-tag">MODULE 04</span>
        <span class="cpp-title">Spatial Motion Craft</span>
      </div>
      <div class="cpp-badge-wrap">
        <div class="cpp-rays" id="cppRays"></div>
        <div class="cpp-trophy" id="cppTrophy">
          <svg viewBox="0 0 28 28" width="24" height="24">
            <path d="M9 6h10v6a5 5 0 0 1-10 0V6Z" fill="currentColor"/>
            <path d="M9 8H6a2.5 2.5 0 0 0 2.5 3.5H9M19 8h3a2.5 2.5 0 0 1-2.5 3.5H19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            <path d="M14 17v4M10.5 21h7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
          </svg>
          <span class="cpp-check" id="cppCheck">✓</span>
        </div>
      </div>
    </div>
    <div class="cpp-track" id="cppTrack">
      <div class="cpp-fill" id="cppFill"><div class="cpp-sheen"></div></div>
    </div>
    <div class="cpp-foot">
      <span class="cpp-count tabular" id="cppCount">6 / 8 lessons</span>
      <span class="cpp-pct mono" id="cppPct">75%</span>
    </div>
  </div>
</div>`,
    css: `
.cpp-wrap {
  width: 396px;
  padding: 8px;
}
.cpp-pill {
  position: relative;
  border-radius: 26px;
  padding: 18px 22px 16px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 16px 36px rgba(15,23,42,0.08), inset 0 1px 0 rgba(255,255,255,0.7);
  cursor: pointer;
  touch-action: none;
  will-change: transform;
}
[data-theme="dark"] .cpp-pill {
  box-shadow: 0 20px 44px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.09);
}
.cpp-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}
.cpp-meta {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.cpp-tag {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--ink-3);
}
.cpp-title {
  font-size: 17px;
  font-weight: 650;
  letter-spacing: -0.02em;
  color: var(--ink);
}
.cpp-badge-wrap {
  position: relative;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.cpp-rays {
  position: absolute;
  inset: -6px;
  pointer-events: none;
}
.cpp-ray {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 3px;
  height: 9px;
  border-radius: 99px;
  background: #f59e0b;
  transform-origin: center;
}
.cpp-trophy {
  position: relative;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: var(--card-surface);
  color: var(--ink-3);
  border: 1px solid var(--line);
  display: flex;
  align-items: center;
  justify-content: center;
  will-change: transform;
  transition: background-color 240ms ease, color 240ms ease, box-shadow 240ms ease;
}
.cpp-trophy.is-done {
  background: linear-gradient(145deg, #fde047, #f59e0b);
  color: #451a03;
  border-color: rgba(251,191,36,0.8);
  box-shadow: 0 8px 20px rgba(245,158,11,0.42);
}
.cpp-check {
  position: absolute;
  right: -3px;
  bottom: -2px;
  width: 17px;
  height: 17px;
  border-radius: 50%;
  background: var(--apple-green);
  color: #fff;
  font-size: 10px;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid var(--card-bg);
  transform: scale(0);
  transition: transform 280ms cubic-bezier(0.34, 1.56, 0.64, 1);
}
.cpp-trophy.is-done .cpp-check {
  transform: scale(1);
}
.cpp-track {
  position: relative;
  height: 12px;
  border-radius: 99px;
  background: var(--card-surface);
  overflow: hidden;
  border: 1px solid var(--line);
}
.cpp-fill {
  position: relative;
  height: 100%;
  width: 75%;
  border-radius: 99px;
  background: linear-gradient(90deg, var(--accent), #22c55e);
  overflow: hidden;
}
.cpp-sheen {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.45), transparent);
  transform: translateX(-100%);
  animation: cppSheen 2.4s ease-in-out infinite;
}
@keyframes cppSheen {
  0% { transform: translateX(-120%); }
  65%, 100% { transform: translateX(140%); }
}
.cpp-foot {
  margin-top: 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  color: var(--ink-2);
}
.cpp-pct {
  font-weight: 700;
  color: var(--ink);
}
`,
    js: `
const pill = document.getElementById('cppPill');
const track = document.getElementById('cppTrack');
const fill = document.getElementById('cppFill');
const countEl = document.getElementById('cppCount');
const pctEl = document.getElementById('cppPct');
const trophy = document.getElementById('cppTrophy');
const raysWrap = document.getElementById('cppRays');
const idle = FORMA.createIdleController(pill, 2400);

const rays = [];
for (let i = 0; i < 8; i++) {
  const r = document.createElement('div');
  r.className = 'cpp-ray';
  raysWrap.appendChild(r);
  rays.push({ el: r, angle: (i / 8) * Math.PI * 2 });
}

const progSp = new FORMA.Spring(0.62, { stiffness: 160, damping: 20 });
const trophySp = new FORMA.Spring(1, { stiffness: 320, damping: 14 });
const raySp = new FORMA.Spring(0, { stiffness: 140, damping: 18 });
let wasDone = false;
let dragging = false;

function setFromPointer(clientX) {
  const rect = track.getBoundingClientRect();
  const p = FORMA.clamp((clientX - rect.left) / rect.width, 0.08, 1);
  progSp.set(p > 0.94 ? 1 : p);
}

pill.addEventListener('pointerdown', (e) => {
  idle.markInput();
  dragging = true;
  if (e.target.closest('#cppTrack')) {
    setFromPointer(e.clientX);
  } else {
    progSp.set(progSp.target >= 0.99 ? 0.35 : 1);
  }
});
window.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  idle.markInput();
  setFromPointer(e.clientX);
});
window.addEventListener('pointerup', () => { dragging = false; });

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const total = Math.max(4, Math.round(Number(FORMA.params.lessons) || 8));
  const bounce = Number(FORMA.params.bounce) || 1.15;

  if (idle.idle) {
    const ph = (t % 4.6) / 4.6;
    if (ph < 0.25) progSp.set(0.45);
    else if (ph < 0.5) progSp.set(0.78);
    else if (ph < 0.85) progSp.set(1.0);
    else progSp.set(0.35);
  }

  const p = FORMA.clamp(progSp.step(dt), 0, 1);
  const done = p >= 0.985;
  if (done && !wasDone) {
    trophy.classList.add('is-done');
    trophySp.value = 0.78;
    trophySp.target = 1;
    trophySp.impulse(4.2 * bounce);
    raySp.snap(0);
    raySp.set(1);
  } else if (!done && wasDone) {
    trophy.classList.remove('is-done');
    trophySp.set(0.95);
  }
  wasDone = done;

  const ts = trophySp.step(dt);
  const rp = raySp.step(dt);

  fill.style.width = (p * 100).toFixed(2) + '%';
  const completed = Math.round(p * total);
  countEl.textContent = done ? 'Chapter Complete · ' + total + '/' + total : completed + ' / ' + total + ' lessons';
  pctEl.textContent = Math.round(p * 100) + '%';
  trophy.style.transform = 'scale(' + ts.toFixed(3) + ') rotate(' + (done ? Math.sin(t * 4) * 3 : 0).toFixed(1) + 'deg)';

  for (let i = 0; i < rays.length; i++) {
    const ry = rays[i];
    const dist = 18 + rp * 18;
    const x = Math.cos(ry.angle) * dist;
    const y = Math.sin(ry.angle) * dist;
    const deg = (ry.angle * 180) / Math.PI + 90;
    ry.el.style.transform = 'translate(' + (x - 1.5).toFixed(1) + 'px,' + (y - 4.5).toFixed(1) + 'px) rotate(' + deg.toFixed(0) + 'deg) scaleY(' + (1 - rp * 0.6).toFixed(2) + ')';
    ry.el.style.opacity = done ? ((1 - rp) * 0.95).toFixed(3) : '0';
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
    summaryZh: 'Anki 风格间隔记忆四档反馈胶囊，点击后弹簧跃动并实时刷新下次复习周期徽标。',
    summaryEn: 'Again / Hard / Good / Easy flashcard interval pills with spring bounce and next-review badge.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '主选强调色', labelEn: 'Primary Accent', type: 'color', defaultValue: '#34c759' },
      { key: 'ease', labelZh: '记忆倍率', labelEn: 'Ease Factor', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1 },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Spring Stiffness', type: 'range', defaultValue: 320, min: 160, max: 480, step: 20 },
    ],
    designNotes: {
      intentZh: '将间隔重复算法抽象为四枚语义色彩清晰的胶囊，用回弹和复习间隔徽标强化反馈闭环。',
      intentEn: 'Distills spaced-repetition grading into four tactile pills with spring highlights and scheduled interval feedback.',
      useCasesZh: ['闪卡背词与题库复习', '知识卡片记忆评估', '学习效率工具栏'],
      useCasesEn: ['Flashcard recall grading', 'Language SRS apps', 'Knowledge review decks'],
      engineeringZh: ['滑动高亮背景与选中徽章分别由独立弹簧驱动，支持一键切换与倍率实时重算。'],
      engineeringEn: ['Separate indicator and badge springs recalculate review intervals live when Ease changes.'],
    },
    html: `
<div class="srs-card" id="srsCard">
  <div class="srs-head">
    <div>
      <div class="srs-kicker">SPACED REPETITION · DECK 02</div>
      <div class="srs-prompt">How well did you recall?</div>
    </div>
    <div class="srs-next" id="srsNext">
      <span class="srs-next-lbl">NEXT</span>
      <span class="srs-next-val mono" id="srsNextVal">3d</span>
    </div>
  </div>
  <div class="srs-bar" id="srsBar">
    <div class="srs-slider" id="srsSlider"></div>
    <button class="srs-btn" data-idx="0"><span class="srs-dot" style="background:#ff3b30"></span><span class="srs-lbl">Again</span><span class="srs-int mono" data-base="1" data-unit="m">1m</span></button>
    <button class="srs-btn" data-idx="1"><span class="srs-dot" style="background:#ff9500"></span><span class="srs-lbl">Hard</span><span class="srs-int mono" data-base="12" data-unit="m">12m</span></button>
    <button class="srs-btn is-active" data-idx="2"><span class="srs-dot" style="background:#34c759"></span><span class="srs-lbl">Good</span><span class="srs-int mono" data-base="3" data-unit="d">3d</span></button>
    <button class="srs-btn" data-idx="3"><span class="srs-dot" style="background:#007aff"></span><span class="srs-lbl">Easy</span><span class="srs-int mono" data-base="7" data-unit="d">7d</span></button>
  </div>
</div>`,
    css: `
.srs-card {
  width: 424px;
  border-radius: 26px;
  padding: 20px 20px 18px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 18px 38px rgba(15,23,42,0.08);
}
[data-theme="dark"] .srs-card {
  box-shadow: 0 22px 46px rgba(0,0,0,0.52);
}
.srs-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}
.srs-kicker {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.09em;
  color: var(--ink-3);
  margin-bottom: 3px;
}
.srs-prompt {
  font-size: 16px;
  font-weight: 650;
  letter-spacing: -0.02em;
  color: var(--ink);
}
.srs-next {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 99px;
  background: var(--card-surface);
  border: 1px solid var(--line);
  will-change: transform;
}
.srs-next-lbl {
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.09em;
  color: var(--ink-3);
}
.srs-next-val {
  font-size: 13px;
  font-weight: 700;
  color: var(--apple-green);
}
.srs-bar {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
  padding: 5px;
  border-radius: 18px;
  background: var(--card-surface);
  border: 1px solid var(--line);
}
.srs-slider {
  position: absolute;
  top: 5px;
  left: 5px;
  width: calc(25% - 7px);
  height: calc(100% - 10px);
  border-radius: 13px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 6px 16px rgba(15,23,42,0.1);
  pointer-events: none;
  will-change: transform;
}
[data-theme="dark"] .srs-slider {
  background: #27272c;
  border-color: rgba(255,255,255,0.14);
  box-shadow: 0 8px 18px rgba(0,0,0,0.45);
}
.srs-btn {
  position: relative;
  z-index: 2;
  appearance: none;
  border: none;
  background: transparent;
  padding: 10px 6px;
  border-radius: 13px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  cursor: pointer;
  color: var(--ink-2);
  will-change: transform;
}
.srs-btn.is-active {
  color: var(--ink);
}
.srs-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  margin-bottom: 1px;
}
.srs-lbl {
  font-size: 13px;
  font-weight: 650;
}
.srs-int {
  font-size: 10px;
  color: var(--ink-3);
}
`,
    js: `
const card = document.getElementById('srsCard');
const bar = document.getElementById('srsBar');
const slider = document.getElementById('srsSlider');
const nextPill = document.getElementById('srsNext');
const nextVal = document.getElementById('srsNextVal');
const btns = Array.from(bar.querySelectorAll('.srs-btn'));
const idle = FORMA.createIdleController(card, 2300);

const colors = ['#ff3b30', '#ff9500', '#34c759', '#007aff'];
let active = 2;
const posSp = new FORMA.Spring(2, { stiffness: 320, damping: 24 });
const badgeSp = new FORMA.Spring(1, { stiffness: 360, damping: 16 });
const btnSprings = btns.map(() => new FORMA.Spring(1, { stiffness: 380, damping: 18 }));

function formatInterval(idx) {
  const ease = Number(FORMA.params.ease) || 1;
  const bases = [1, 12, 3, 7];
  const units = ['m', 'm', 'd', 'd'];
  const val = Math.max(1, Math.round(bases[idx] * (idx === 0 ? 1 : ease)));
  return val + units[idx];
}

function updateLabels() {
  btns.forEach((b, i) => {
    b.querySelector('.srs-int').textContent = formatInterval(i);
  });
  nextVal.textContent = formatInterval(active);
  nextVal.style.color = active === 2 ? (FORMA.params.accent || colors[2]) : colors[active];
}

function select(idx) {
  active = idx;
  posSp.set(idx);
  btns.forEach((b, i) => b.classList.toggle('is-active', i === idx));
  btnSprings[idx].value = 0.88;
  btnSprings[idx].target = 1;
  btnSprings[idx].impulse(3.2);
  badgeSp.value = 0.85;
  badgeSp.target = 1;
  badgeSp.impulse(3.6);
  updateLabels();
}

btns.forEach((b, i) => {
  b.addEventListener('pointerdown', () => {
    idle.markInput();
    select(i);
  });
});

FORMA.onUpdate(() => {
  const st = Number(FORMA.params.stiffness) || 320;
  posSp.stiffness = st;
  updateLabels();
});
updateLabels();

let lastStep = -1;
const demoSeq = [2, 3, 1, 0, 2];

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const step = Math.floor(t / 1.7);
    if (step !== lastStep) {
      lastStep = step;
      select(demoSeq[step % demoSeq.length]);
    }
  }
  const x = posSp.step(dt);
  const bs = badgeSp.step(dt);
  const bw = (bar.clientWidth - 10 - 18) / 4;
  slider.style.width = bw.toFixed(1) + 'px';
  slider.style.transform = 'translateX(' + (x * (bw + 6)).toFixed(2) + 'px)';
  nextPill.style.transform = 'scale(' + bs.toFixed(3) + ')';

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
    summaryZh: '暗黑游戏化经验胶囊条，经验槽突破 100% 瞬间触发流光粒子爆发与等级数字滚动跃升。',
    summaryEn: 'XP bar smoothly overflowing 100% into a luminous level-up burst and rolling LV 12 -> 13 badge.',
    tags: ['微交互', '暗黑质感', '暗色模式', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '能量条色', labelEn: 'XP Glow', type: 'color', defaultValue: '#f59e0b' },
      { key: 'startLevel', labelZh: '起始等级', labelEn: 'Base Level', type: 'range', defaultValue: 12, min: 1, max: 50, step: 1 },
      { key: 'xpGain', labelZh: '单次经验', labelEn: 'XP Gain', type: 'range', defaultValue: 180, min: 80, max: 320, step: 20 },
    ],
    designNotes: {
      intentZh: '用满槽溢出、粒子绽放与滚轮升阶把成长节点打造成高爽感的微时刻。',
      intentEn: 'Turns XP overflow into a celebratory micro-moment with particle burst and rolling level badge.',
      useCasesZh: ['游戏化学习等级跃升', '积分任务结算反馈', '社区成长体系勋章'],
      useCasesEn: ['Gamified learning level-up', 'Quest XP settlement', 'Loyalty tier progression'],
      engineeringZh: ['经验值超出 1.0 时保持满槽脉冲 0.35s 再结转余量，同时滚动双层数字槽。'],
      engineeringEn: ['Holds peak glow briefly on overflow before wrapping remainder XP and rolling the level badge.'],
    },
    html: `
<div class="xp-card" id="xpCard">
  <div class="xp-burst" id="xpBurst"></div>
  <div class="xp-top">
    <div class="xp-lv-badge" id="xpBadge">
      <span class="xp-lv-tag">LV</span>
      <span class="xp-lv-num mono" id="xpLvNum">12</span>
    </div>
    <div class="xp-meta">
      <div class="xp-title" id="xpTitle">Daily Craft Streak</div>
      <div class="xp-sub mono" id="xpSub">820 / 1000 XP</div>
    </div>
    <div class="xp-gain mono" id="xpGain">+180 XP</div>
  </div>
  <div class="xp-track">
    <div class="xp-fill" id="xpFill"></div>
    <div class="xp-flash" id="xpFlash"></div>
  </div>
</div>`,
    css: `
.xp-card {
  position: relative;
  width: 416px;
  border-radius: 26px;
  padding: 20px 22px;
  background: linear-gradient(160deg, #171821, #0c0d12);
  border: 1px solid rgba(255,255,255,0.12);
  box-shadow: 0 24px 48px rgba(0,0,0,0.52), inset 0 1px 0 rgba(255,255,255,0.12);
  cursor: pointer;
  overflow: visible;
}
[data-theme="light"] .xp-card {
  background: linear-gradient(160deg, #ffffff, #f8fafc);
  border-color: rgba(0,0,0,0.09);
  box-shadow: 0 18px 36px rgba(15,23,42,0.1);
}
.xp-burst {
  position: absolute;
  left: 44px;
  top: 44px;
  pointer-events: none;
}
.xp-spark {
  position: absolute;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 10px var(--accent);
}
.xp-top {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 16px;
}
.xp-lv-badge {
  position: relative;
  width: 52px;
  height: 52px;
  border-radius: 16px;
  background: linear-gradient(145deg, var(--accent), #fb923c);
  color: #111;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-shadow: 0 10px 24px rgba(245,158,11,0.38);
  will-change: transform;
}
.xp-lv-tag {
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.1em;
  opacity: 0.78;
}
.xp-lv-num {
  font-size: 20px;
  font-weight: 800;
  line-height: 1;
}
.xp-meta {
  flex: 1;
}
.xp-title {
  font-size: 15px;
  font-weight: 650;
  color: var(--ink);
  letter-spacing: -0.015em;
}
.xp-sub {
  margin-top: 3px;
  font-size: 12px;
  color: var(--ink-2);
}
.xp-gain {
  padding: 5px 11px;
  border-radius: 99px;
  font-size: 12px;
  font-weight: 700;
  color: var(--accent);
  background: rgba(245,158,11,0.14);
  border: 1px solid rgba(245,158,11,0.34);
  will-change: transform, opacity;
}
.xp-track {
  position: relative;
  height: 13px;
  border-radius: 99px;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.09);
  overflow: hidden;
}
[data-theme="light"] .xp-track {
  background: #e5e7eb;
  border-color: rgba(0,0,0,0.06);
}
.xp-fill {
  height: 100%;
  width: 72%;
  border-radius: 99px;
  background: linear-gradient(90deg, var(--accent), #fde047);
  box-shadow: 0 0 18px var(--accent);
}
.xp-flash {
  position: absolute;
  inset: 0;
  background: #ffffff;
  opacity: 0;
  pointer-events: none;
}
`,
    js: `
const card = document.getElementById('xpCard');
const badge = document.getElementById('xpBadge');
const lvNum = document.getElementById('xpLvNum');
const titleEl = document.getElementById('xpTitle');
const subEl = document.getElementById('xpSub');
const gainEl = document.getElementById('xpGain');
const fill = document.getElementById('xpFill');
const flash = document.getElementById('xpFlash');
const burst = document.getElementById('xpBurst');
const idle = FORMA.createIdleController(card, 2400);

const sparks = [];
for (let i = 0; i < 12; i++) {
  const el = document.createElement('div');
  el.className = 'xp-spark';
  burst.appendChild(el);
  sparks.push({ el, angle: (i / 12) * Math.PI * 2, speed: 34 + (i % 3) * 14 });
}

let level = Math.round(Number(FORMA.params.startLevel) || 12);
let xp = 740;
const fillSp = new FORMA.Spring(0.74, { stiffness: 170, damping: 20 });
const badgeSp = new FORMA.Spring(1, { stiffness: 320, damping: 14 });
const gainSp = new FORMA.Spring(1, { stiffness: 280, damping: 18 });
let burstP = 1;
let pendingWrap = 0;
let wrapTimer = 0;

function addXp(amount) {
  gainEl.textContent = '+' + amount + ' XP';
  gainSp.value = 0.78;
  gainSp.target = 1;
  gainSp.impulse(3.5);
  xp += amount;
  if (xp >= 1000) {
    fillSp.set(1.0);
    pendingWrap = xp - 1000;
    wrapTimer = 0.42;
    level += 1;
    lvNum.textContent = String(level);
    titleEl.textContent = 'Level Up! Rank ' + level;
    badgeSp.value = 0.76;
    badgeSp.target = 1;
    badgeSp.impulse(5.0);
    burstP = 0;
  } else {
    fillSp.set(xp / 1000);
    titleEl.textContent = 'Daily Craft Streak';
  }
}

FORMA.onUpdate(() => {
  level = Math.round(Number(FORMA.params.startLevel) || 12);
  lvNum.textContent = String(level);
  gainEl.textContent = '+' + Math.round(Number(FORMA.params.xpGain) || 180) + ' XP';
});

card.addEventListener('pointerdown', () => {
  idle.markInput();
  addXp(Math.round(Number(FORMA.params.xpGain) || 180));
});

let lastTick = -1;
FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const step = Math.floor(t / 1.9);
    if (step !== lastTick) {
      lastTick = step;
      addXp(Math.round(Number(FORMA.params.xpGain) || 180));
    }
  }

  if (wrapTimer > 0) {
    wrapTimer -= dt;
    if (wrapTimer <= 0) {
      xp = pendingWrap;
      fillSp.snap(0.02);
      fillSp.set(xp / 1000);
    }
  }

  const p = FORMA.clamp(fillSp.step(dt), 0, 1);
  const bs = badgeSp.step(dt);
  const gs = gainSp.step(dt);
  burstP = Math.min(1, burstP + dt * 1.65);

  fill.style.width = (p * 100).toFixed(2) + '%';
  subEl.textContent = Math.round(p * 1000) + ' / 1000 XP';
  badge.style.transform = 'scale(' + bs.toFixed(3) + ')';
  gainEl.style.transform = 'scale(' + gs.toFixed(3) + ')';
  flash.style.opacity = (burstP < 0.35 ? (1 - burstP / 0.35) * 0.65 : 0).toFixed(3);

  for (let i = 0; i < sparks.length; i++) {
    const s = sparks[i];
    const dist = burstP * s.speed;
    const x = Math.cos(s.angle) * dist;
    const y = Math.sin(s.angle) * dist;
    s.el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) scale(' + (1 - burstP * 0.75).toFixed(2) + ')';
    s.el.style.opacity = (burstP < 1 ? (1 - burstP) : 0).toFixed(3);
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
    summaryZh: '带叠层景深的 3D 透视记忆闪卡，支持点击与水平拖拽在题面与答案面间弹簧翻转 180°。',
    summaryEn: 'Crisp stacked study flashcard flipping 180° in 3D perspective between Prompt and Answer sides.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '题面标识色', labelEn: 'Deck Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'perspective', labelZh: '透视景深', labelEn: 'Perspective', type: 'range', defaultValue: 920, min: 500, max: 1400, step: 40 },
      { key: 'damping', labelZh: '翻转阻尼', labelEn: 'Flip Damping', type: 'range', defaultValue: 18, min: 10, max: 32, step: 1 },
    ],
    designNotes: {
      intentZh: '以真实纸卡的立体透视翻转和背叠卡片层次，让知识问答具备实体卡片的翻阅质感。',
      intentEn: 'Simulates physical card flip physics with 3D perspective, backface culling, and layered deck depth.',
      useCasesZh: ['语言单词与概念闪卡', '面试题自测卡组', '产品规格正反对比卡'],
      useCasesEn: ['Vocabulary flashcards', 'Interview prep decks', 'Front/back spec cards'],
      engineeringZh: ['单轴旋转角度 Spring 同时驱动 rotateY 与正反面高光折射层，拖拽越过 90° 自动吸附。'],
      engineeringEn: ['A single rotational Spring drives rotateY and dynamic specular sheen with 90° drag snap.'],
    },
    html: `
<div class="fc-scene" id="fcScene">
  <div class="fc-back-2"></div>
  <div class="fc-back-1"></div>
  <div class="fc-card" id="fcCard">
    <div class="fc-face fc-front">
      <div class="fc-top">
        <span class="fc-badge">PROMPT · 04 / 20</span>
        <span class="fc-hint">Tap or drag ↻</span>
      </div>
      <div class="fc-q">What defines critical damping in UI springs?</div>
      <div class="fc-foot">Physics &amp; Interaction</div>
    </div>
    <div class="fc-face fc-back">
      <div class="fc-top">
        <span class="fc-badge fc-badge-ans">ANSWER</span>
        <span class="fc-hint">Tap to return ↺</span>
      </div>
      <div class="fc-a">The fastest return to equilibrium with zero overshoot: ζ = 1.</div>
      <div class="fc-foot">c = 2 · √(k · m)</div>
    </div>
  </div>
</div>`,
    css: `
.fc-scene {
  position: relative;
  width: 344px;
  height: 204px;
  perspective: 920px;
  cursor: grab;
  touch-action: none;
}
.fc-scene:active { cursor: grabbing; }
.fc-back-2, .fc-back-1 {
  position: absolute;
  inset: 0;
  border-radius: 24px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  pointer-events: none;
}
.fc-back-2 {
  transform: translateY(14px) scale(0.91);
  opacity: 0.45;
}
.fc-back-1 {
  transform: translateY(7px) scale(0.955);
  opacity: 0.72;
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
  border-radius: 24px;
  padding: 20px 22px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 20px 42px rgba(15,23,42,0.12);
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
[data-theme="dark"] .fc-face {
  box-shadow: 0 24px 48px rgba(0,0,0,0.55);
}
.fc-back {
  transform: rotateY(180deg);
  background: linear-gradient(145deg, var(--card-bg), rgba(0,122,255,0.08));
}
[data-theme="dark"] .fc-back {
  background: linear-gradient(145deg, #171923, #111827);
}
.fc-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.fc-badge {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.09em;
  padding: 4px 9px;
  border-radius: 99px;
  color: var(--accent);
  background: rgba(0,122,255,0.12);
}
.fc-badge-ans {
  color: var(--apple-green);
  background: rgba(52,199,89,0.15);
}
.fc-hint {
  font-size: 11px;
  color: var(--ink-3);
}
.fc-q, .fc-a {
  font-size: 19px;
  font-weight: 650;
  letter-spacing: -0.02em;
  line-height: 1.32;
  color: var(--ink);
}
.fc-foot {
  font-size: 11px;
  font-weight: 600;
  color: var(--ink-2);
}
`,
    js: `
const scene = document.getElementById('fcScene');
const card = document.getElementById('fcCard');
const idle = FORMA.createIdleController(scene, 2400);

const rotY = new FORMA.Spring(0, { stiffness: 190, damping: 18 });
const rotX = new FORMA.Spring(0, { stiffness: 220, damping: 20 });
let flipped = false;
let dragging = false;
let startX = 0;
let baseDeg = 0;
let moved = false;

function syncParams() {
  scene.style.perspective = (Number(FORMA.params.perspective) || 920) + 'px';
  rotY.damping = Number(FORMA.params.damping) || 18;
}
syncParams();
FORMA.onUpdate(syncParams);

scene.addEventListener('pointerdown', (e) => {
  idle.markInput();
  dragging = true;
  moved = false;
  startX = e.clientX;
  baseDeg = flipped ? 180 : 0;
});
window.addEventListener('pointermove', (e) => {
  const r = scene.getBoundingClientRect();
  if (dragging) {
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 6) moved = true;
    rotY.set(baseDeg + dx * 0.72);
  } else if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
    const ny = ((e.clientY - r.top) / r.height - 0.5) * -10;
    rotX.set(ny);
  }
});
window.addEventListener('pointerup', () => {
  if (!dragging) return;
  dragging = false;
  if (!moved) {
    flipped = !flipped;
  } else {
    const norm = ((rotY.target % 360) + 360) % 360;
    flipped = norm > 90 && norm < 270;
  }
  rotY.set(flipped ? 180 : 0);
});
scene.addEventListener('pointerleave', () => rotX.set(0));

let lastStep = -1;
FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const step = Math.floor(t / 2.6);
    if (step !== lastStep) {
      lastStep = step;
      flipped = step % 2 === 1;
      rotY.set(flipped ? 180 : 0);
    }
    rotX.set(Math.sin(t * 1.6) * 4);
  }
  const ry = rotY.step(dt);
  const rx = rotX.step(dt);
  const lift = Math.sin((FORMA.clamp(Math.abs((ry % 180) / 180), 0, 1)) * Math.PI) * 10;
  card.style.transform = 'translateZ(' + lift.toFixed(1) + 'px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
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
    summaryZh: '三行单选测验反馈卡，选中正确答案平滑变形为苹果绿勾号，选错触发柔和水平弹簧轻抖。',
    summaryEn: 'Three quiz option rows morphing cleanly into an Apple-green check or gentle red spring error shake.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '正确高亮色', labelEn: 'Correct Color', type: 'color', defaultValue: '#34c759' },
      { key: 'shakeAmp', labelZh: '错误抖幅', labelEn: 'Shake Amplitude', type: 'range', defaultValue: 9, min: 4, max: 16, step: 1 },
      { key: 'correctIndex', labelZh: '正确选项', labelEn: 'Correct Option', type: 'select', defaultValue: '1', options: [{ value: '0', labelZh: '选项 A', labelEn: 'Option A' }, { value: '1', labelZh: '选项 B', labelEn: 'Option B' }, { value: '2', labelZh: '选项 C', labelEn: 'Option C' }] },
    ],
    designNotes: {
      intentZh: '用即时的色彩语义与物理摇晃反馈区分对错，减少弹窗干扰，保持答题心流。',
      intentEn: 'Distinguishes right and wrong answers inline via green checkmark morph and damped horizontal shake.',
      useCasesZh: ['互动测验题目行', '安全验证问答', '课堂实时投票校验'],
      useCasesEn: ['Interactive quiz rows', 'Knowledge check widgets', 'Onboarding comprehension checks'],
      engineeringZh: ['每行维护独立的 X 轴摇晃 Spring 与图标缩放 Spring，错误时施加瞬时速度冲量。'],
      engineeringEn: ['Per-row horizontal shake and badge scale Springs respond to velocity impulses on error.'],
    },
    html: `
<div class="qz-card" id="qzCard">
  <div class="qz-head">
    <span class="qz-kicker">QUIZ · 03 / 05</span>
    <span class="qz-status" id="qzStatus">Select an answer</span>
  </div>
  <div class="qz-q">Which property stays on the GPU compositor?</div>
  <div class="qz-list" id="qzList">
    <button class="qz-row" data-idx="0"><span class="qz-key">A</span><span class="qz-txt">box-shadow &amp; width</span><span class="qz-ico"></span></button>
    <button class="qz-row" data-idx="1"><span class="qz-key">B</span><span class="qz-txt">transform &amp; opacity</span><span class="qz-ico"></span></button>
    <button class="qz-row" data-idx="2"><span class="qz-key">C</span><span class="qz-txt">margin-top &amp; height</span><span class="qz-ico"></span></button>
  </div>
</div>`,
    css: `
.qz-card {
  width: 392px;
  border-radius: 24px;
  padding: 18px 20px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 18px 36px rgba(15,23,42,0.08);
}
[data-theme="dark"] .qz-card {
  box-shadow: 0 22px 46px rgba(0,0,0,0.52);
}
.qz-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
}
.qz-kicker {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.09em;
  color: var(--ink-3);
}
.qz-status {
  font-size: 11px;
  font-weight: 600;
  color: var(--ink-2);
}
.qz-q {
  font-size: 15px;
  font-weight: 650;
  color: var(--ink);
  letter-spacing: -0.015em;
  margin-bottom: 12px;
}
.qz-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.qz-row {
  appearance: none;
  width: 100%;
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 10px 12px;
  border-radius: 14px;
  background: var(--card-surface);
  border: 1.5px solid transparent;
  color: var(--ink);
  cursor: pointer;
  text-align: left;
  will-change: transform;
  transition: background-color 200ms ease, border-color 200ms ease;
}
.qz-row.is-right {
  background: rgba(52,199,89,0.13);
  border-color: var(--accent);
}
.qz-row.is-wrong {
  background: rgba(255,59,48,0.12);
  border-color: var(--apple-red);
}
.qz-key {
  width: 24px;
  height: 24px;
  border-radius: 8px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  font-size: 11px;
  font-weight: 700;
  color: var(--ink-2);
  display: flex;
  align-items: center;
  justify-content: center;
}
.qz-txt {
  flex: 1;
  font-size: 13.5px;
  font-weight: 550;
}
.qz-ico {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  border: 1.5px solid var(--line-strong);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 800;
  color: #fff;
  will-change: transform;
  transition: background-color 180ms ease, border-color 180ms ease;
}
.qz-row.is-right .qz-ico {
  background: var(--accent);
  border-color: var(--accent);
}
.qz-row.is-wrong .qz-ico {
  background: var(--apple-red);
  border-color: var(--apple-red);
}
`,
    js: `
const card = document.getElementById('qzCard');
const statusEl = document.getElementById('qzStatus');
const rows = Array.from(document.querySelectorAll('.qz-row'));
const idle = FORMA.createIdleController(card, 2300);

const shakeSp = rows.map(() => new FORMA.Spring(0, { stiffness: 720, damping: 16 }));
const icoSp = rows.map(() => new FORMA.Spring(1, { stiffness: 360, damping: 15 }));

function clearStates() {
  rows.forEach((r) => {
    r.classList.remove('is-right', 'is-wrong');
    r.querySelector('.qz-ico').textContent = '';
  });
}

function pick(idx) {
  clearStates();
  const correct = Number(FORMA.params.correctIndex ?? 1);
  const amp = Number(FORMA.params.shakeAmp) || 9;
  const row = rows[idx];
  const ico = row.querySelector('.qz-ico');
  if (idx === correct) {
    row.classList.add('is-right');
    ico.textContent = '✓';
    icoSp[idx].value = 0.4;
    icoSp[idx].target = 1;
    icoSp[idx].impulse(4.8);
    statusEl.textContent = 'Correct · +25 XP';
    statusEl.style.color = FORMA.params.accent || '#34c759';
  } else {
    row.classList.add('is-wrong');
    ico.textContent = '×';
    shakeSp[idx].snap(0);
    shakeSp[idx].impulse(amp * 28);
    icoSp[idx].value = 0.6;
    icoSp[idx].target = 1;
    statusEl.textContent = 'Try again';
    statusEl.style.color = 'var(--apple-red)';
  }
}

rows.forEach((r, i) => {
  r.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    idle.markInput();
    pick(i);
  });
});

let lastPicked = -1;
card.addEventListener('pointerdown', () => {
  idle.markInput();
  lastPicked = (lastPicked + 1) % 3;
  pick(lastPicked);
});

let lastStep = -1;
FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const step = Math.floor((t + 0.95) / 1.35);
    if (step !== lastStep) {
      lastStep = step;
      const correct = Number(FORMA.params.correctIndex ?? 1);
      const wrong = (correct + 1) % 3;
      const mod = step % 3;
      if (mod === 0) {
        clearStates();
        statusEl.textContent = 'Select an answer';
        statusEl.style.color = 'var(--ink-2)';
      } else if (mod === 1) {
        pick(wrong);
      } else {
        pick(correct);
      }
    }
  }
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
    summaryZh: '航空与户外导航顶部方位角刻度带，平滑滚动主次方向刻度并实时锁定中心航向指针。',
    summaryEn: 'Smooth scrolling degree ruler (NW · N · NE) with centered precision heading reticle and inertial drag.',
    tags: ['微交互', '暗黑质感', '暗色模式', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '航向指针色', labelEn: 'Reticle Color', type: 'color', defaultValue: '#ff9f0a' },
      { key: 'pxPerDeg', labelZh: '刻度密度', labelEn: 'Tick Spacing', type: 'range', defaultValue: 3.6, min: 2.4, max: 5.0, step: 0.2 },
      { key: 'damping', labelZh: '惯性阻尼', labelEn: 'Heading Damping', type: 'range', defaultValue: 20, min: 10, max: 34, step: 2 },
    ],
    designNotes: {
      intentZh: '借鉴航空平视显示器与 Apple Watch 指南针刻度，将 360° 循环方位压缩为轻盈清晰的顶部条带。',
      intentEn: 'Translates aviation HUD heading tapes into a tactile 360° looping ruler with edge fade.',
      useCasesZh: ['户外徒步地图顶栏', 'AR 实景导航指针', '无人机与车载 HUD'],
      useCasesEn: ['Trail map headers', 'AR wayfinding bars', 'Drone & automotive HUDs'],
      engineeringZh: ['在 Canvas 2D 上以 5° 步进绘制循环刻度，用双端 alpha 遮罩自然隐去边界。'],
      engineeringEn: ['Draws wrap-around 5° ruler ticks on HiDPI Canvas with spring heading interpolation.'],
    },
    html: `
<div class="chb-wrap" id="chbWrap">
  <div class="chb-readout">
    <span class="chb-deg mono" id="chbDeg">012°</span>
    <span class="chb-cardinal" id="chbCard">NNE</span>
  </div>
  <div class="chb-tape-box">
    <canvas id="chbCanvas" width="420" height="76"></canvas>
    <div class="chb-marker"></div>
    <div class="chb-needle"></div>
  </div>
  <div class="chb-foot mono"><span>LAT 37.7749° N</span><span>MAG HDG · DRAG TO PAN</span></div>
</div>`,
    css: `
.chb-wrap {
  width: 432px;
  border-radius: 24px;
  padding: 16px 18px 14px;
  background: linear-gradient(170deg, #16171d, #0b0c10);
  border: 1px solid rgba(255,255,255,0.12);
  box-shadow: 0 22px 44px rgba(0,0,0,0.52);
  cursor: grab;
  touch-action: none;
}
.chb-wrap:active { cursor: grabbing; }
[data-theme="light"] .chb-wrap {
  background: linear-gradient(170deg, #ffffff, #f2f4f8);
  border-color: rgba(0,0,0,0.1);
  box-shadow: 0 18px 36px rgba(15,23,42,0.1);
}
.chb-readout {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 8px;
  margin-bottom: 8px;
}
.chb-deg {
  font-size: 28px;
  font-weight: 700;
  letter-spacing: -0.03em;
  color: var(--ink);
}
.chb-cardinal {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--accent);
}
.chb-tape-box {
  position: relative;
  height: 74px;
  border-radius: 16px;
  background: rgba(255,255,255,0.03);
  border: 1px solid var(--line);
  overflow: hidden;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent);
}
[data-theme="light"] .chb-tape-box {
  background: rgba(15,23,42,0.03);
}
#chbCanvas {
  width: 100%;
  height: 100%;
  display: block;
}
.chb-marker {
  position: absolute;
  top: 4px;
  left: 50%;
  width: 0;
  height: 0;
  margin-left: -6px;
  border-left: 6px solid transparent;
  border-right: 6px solid transparent;
  border-top: 8px solid var(--accent);
  filter: drop-shadow(0 0 6px var(--accent));
}
.chb-needle {
  position: absolute;
  top: 12px;
  bottom: 8px;
  left: 50%;
  width: 2px;
  margin-left: -1px;
  background: var(--accent);
  opacity: 0.85;
  border-radius: 99px;
}
.chb-foot {
  margin-top: 10px;
  display: flex;
  justify-content: space-between;
  font-size: 10px;
  letter-spacing: 0.07em;
  color: var(--ink-3);
}
`,
    js: `
const wrap = document.getElementById('chbWrap');
const canvas = document.getElementById('chbCanvas');
const ctx = canvas.getContext('2d');
const degEl = document.getElementById('chbDeg');
const cardEl = document.getElementById('chbCard');
const idle = FORMA.createIdleController(wrap, 2200);

const dpr = Math.min(window.devicePixelRatio || 1, 2);
const W = 396;
const H = 74;
canvas.width = W * dpr;
canvas.height = H * dpr;
ctx.scale(dpr, dpr);

const hdgSp = new FORMA.Spring(352, { stiffness: 120, damping: 20 });
let dragging = false;
let lastX = 0;

const labels = { 0: 'N', 45: 'NE', 90: 'E', 135: 'SE', 180: 'S', 225: 'SW', 270: 'W', 315: 'NW' };
const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];

FORMA.onUpdate(() => {
  hdgSp.damping = Number(FORMA.params.damping) || 20;
});

wrap.addEventListener('pointerdown', (e) => {
  idle.markInput();
  dragging = true;
  lastX = e.clientX;
});
window.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  idle.markInput();
  const dx = e.clientX - lastX;
  lastX = e.clientX;
  const pxPerDeg = Number(FORMA.params.pxPerDeg) || 3.6;
  hdgSp.set(hdgSp.target - dx / pxPerDeg);
});
window.addEventListener('pointerup', () => { dragging = false; });

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    hdgSp.set(360 + Math.sin(t * 0.55) * 62 + Math.sin(t * 1.15) * 18);
  }
  const hdg = hdgSp.step(dt);
  const norm = ((hdg % 360) + 360) % 360;
  degEl.textContent = String(Math.round(norm) % 360).padStart(3, '0') + '°';
  cardEl.textContent = dirs[Math.round(norm / 22.5) % 16];

  const pxPerDeg = Number(FORMA.params.pxPerDeg) || 3.6;
  const isDark = FORMA.theme === 'dark';
  const accent = FORMA.params.accent || '#ff9f0a';

  ctx.clearRect(0, 0, W, H);
  const center = W / 2;
  const halfSpan = Math.ceil(W / 2 / pxPerDeg) + 10;
  const startDeg = Math.floor((hdg - halfSpan) / 5) * 5;
  const endDeg = Math.ceil((hdg + halfSpan) / 5) * 5;

  ctx.textAlign = 'center';
  for (let d = startDeg; d <= endDeg; d += 5) {
    const x = center + (d - hdg) * pxPerDeg;
    const mod = ((d % 360) + 360) % 360;
    const isCardinal = mod % 45 === 0;
    const isMajor = mod % 15 === 0;

    ctx.beginPath();
    ctx.strokeStyle = isCardinal
      ? (mod === 0 ? accent : (isDark ? 'rgba(255,255,255,0.85)' : 'rgba(15,23,42,0.85)'))
      : isMajor
        ? (isDark ? 'rgba(255,255,255,0.42)' : 'rgba(15,23,42,0.42)')
        : (isDark ? 'rgba(255,255,255,0.18)' : 'rgba(15,23,42,0.18)');
    ctx.lineWidth = isCardinal ? 2 : isMajor ? 1.4 : 1;
    const topY = isCardinal ? 16 : isMajor ? 22 : 27;
    ctx.moveTo(x, topY);
    ctx.lineTo(x, 40);
    ctx.stroke();

    if (isCardinal) {
      ctx.fillStyle = mod === 0 ? accent : (isDark ? '#f5f5f7' : '#111111');
      ctx.font = '700 13px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillText(labels[mod], x, 60);
    } else if (mod % 30 === 0) {
      ctx.fillStyle = isDark ? 'rgba(255,255,255,0.46)' : 'rgba(15,23,42,0.46)';
      ctx.font = '600 10px ui-monospace, SFMono-Regular, monospace';
      ctx.fillText(String(mod).padStart(3, '0'), x, 59);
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
    summaryZh: '山脊曲线海拔剖面图卡片，支持悬停与拖拽沿路线移动徒步者光点并实时读出海拔与坡度。',
    summaryEn: 'Mountain spline elevation chart with scrubbable hiker position dot, altitude readout, and grade pill.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '山脊主色', labelEn: 'Ridge Accent', type: 'color', defaultValue: '#10b981' },
      { key: 'peak', labelZh: '最高海拔', labelEn: 'Peak Altitude', type: 'range', defaultValue: 2240, min: 1200, max: 3600, step: 80, unit: 'm' },
      { key: 'distance', labelZh: '路线总长', labelEn: 'Trail Length', type: 'range', defaultValue: 12.4, min: 5, max: 25, step: 0.4, unit: 'km' },
    ],
    designNotes: {
      intentZh: '让户外路线海拔变化一眼可读，通过顺滑跟随的纵线与徒步点位提供精确爬升预判。',
      intentEn: 'Makes trail climbing effort immediately legible with a scrubbable spline marker and live grade.',
      useCasesZh: ['徒步与越野跑路线卡', '骑行爬坡分段器', '国家公园步道导览'],
      useCasesEn: ['Hiking & trail running cards', 'Cycling climb profiles', 'Outdoor route planners'],
      engineeringZh: ['通过分段采样函数同时计算海拔高度与瞬时坡度导数，并用弹簧平滑点位滑动。'],
      engineeringEn: ['Evaluates analytic spline height and local slope derivative driven by a damped scrub Spring.'],
    },
    html: `
<div class="ep-card" id="epCard">
  <div class="ep-head">
    <div>
      <div class="ep-kicker">ALPINE RIDGE LOOP</div>
      <div class="ep-alt"><span class="mono" id="epAlt">1,742</span><span class="ep-unit">m</span></div>
    </div>
    <div class="ep-pills">
      <span class="ep-grade mono" id="epGrade">+6.8%</span>
      <span class="ep-dist mono" id="epDist">5.4 / 12.4 km</span>
    </div>
  </div>
  <div class="ep-chart" id="epChart">
    <svg viewBox="0 0 380 122" width="100%" height="122" preserveAspectRatio="none">
      <defs>
        <linearGradient id="epAreaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.34" />
          <stop offset="100%" stop-color="var(--accent)" stop-opacity="0.02" />
        </linearGradient>
      </defs>
      <path id="epArea" fill="url(#epAreaGrad)" />
      <path id="epLine" fill="none" stroke="var(--accent)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
      <line id="epGuide" x1="160" y1="8" x2="160" y2="114" stroke="var(--line-strong)" stroke-dasharray="3 3" stroke-width="1.2" />
      <circle id="epHalo" cx="160" cy="52" r="10" fill="var(--accent)" opacity="0.22" />
      <circle id="epDot" cx="160" cy="52" r="5" fill="var(--card-bg)" stroke="var(--accent)" stroke-width="3" />
    </svg>
  </div>
</div>`,
    css: `
.ep-card {
  width: 420px;
  border-radius: 26px;
  padding: 18px 20px 14px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 18px 36px rgba(15,23,42,0.08);
  cursor: ew-resize;
  touch-action: none;
}
[data-theme="dark"] .ep-card {
  box-shadow: 0 22px 44px rgba(0,0,0,0.52);
}
.ep-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 10px;
}
.ep-kicker {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.09em;
  color: var(--ink-3);
}
.ep-alt {
  display: flex;
  align-items: baseline;
  gap: 3px;
  font-size: 28px;
  font-weight: 700;
  letter-spacing: -0.03em;
  color: var(--ink);
}
.ep-unit {
  font-size: 13px;
  font-weight: 600;
  color: var(--ink-2);
}
.ep-pills {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
}
.ep-grade {
  font-size: 11px;
  font-weight: 700;
  padding: 3px 9px;
  border-radius: 99px;
  color: var(--accent);
  background: rgba(16,185,129,0.13);
}
.ep-dist {
  font-size: 11px;
  color: var(--ink-2);
}
.ep-chart {
  position: relative;
  border-radius: 14px;
  overflow: hidden;
}
`,
    js: `
const card = document.getElementById('epCard');
const chart = document.getElementById('epChart');
const area = document.getElementById('epArea');
const line = document.getElementById('epLine');
const guide = document.getElementById('epGuide');
const halo = document.getElementById('epHalo');
const dot = document.getElementById('epDot');
const altEl = document.getElementById('epAlt');
const gradeEl = document.getElementById('epGrade');
const distEl = document.getElementById('epDist');
const idle = FORMA.createIdleController(card, 2200);

function sampleProfile(u) {
  return (
    0.16 +
    0.58 * Math.exp(-Math.pow((u - 0.62) / 0.24, 2)) +
    0.26 * Math.exp(-Math.pow((u - 0.27) / 0.14, 2)) +
    0.14 * Math.exp(-Math.pow((u - 0.86) / 0.11, 2)) +
    0.05 * Math.sin(u * 14)
  );
}

const W = 380;
const H = 122;
let dLine = '';
for (let i = 0; i <= 76; i++) {
  const u = i / 76;
  const x = u * W;
  const y = H - 12 - sampleProfile(u) * 92;
  dLine += (i === 0 ? 'M' : 'L') + x.toFixed(1) + ',' + y.toFixed(1) + ' ';
}
line.setAttribute('d', dLine.trim());
area.setAttribute('d', dLine.trim() + ' L380,122 L0,122 Z');

const posSp = new FORMA.Spring(0.42, { stiffness: 180, damping: 22 });

function scrub(clientX) {
  const r = chart.getBoundingClientRect();
  posSp.set(FORMA.clamp((clientX - r.left) / r.width, 0.03, 0.97));
}

card.addEventListener('pointerdown', (e) => {
  idle.markInput();
  scrub(e.clientX);
});
card.addEventListener('pointermove', (e) => {
  if (e.buttons > 0 || e.pointerType === 'mouse') {
    idle.markInput();
    scrub(e.clientX);
  }
});

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    posSp.set(0.5 + Math.sin(t * 0.7) * 0.42);
  }
  const u = FORMA.clamp(posSp.step(dt), 0.02, 0.98);
  const v = sampleProfile(u);
  const vNext = sampleProfile(Math.min(0.99, u + 0.015));
  const peak = Number(FORMA.params.peak) || 2240;
  const totalDist = Number(FORMA.params.distance) || 12.4;
  const baseAlt = Math.round(peak * 0.42);
  const alt = Math.round(baseAlt + v * (peak - baseAlt));
  const grade = ((vNext - v) / 0.015) * 8.5;

  const x = u * W;
  const y = H - 12 - v * 92;

  guide.setAttribute('x1', x.toFixed(1));
  guide.setAttribute('x2', x.toFixed(1));
  dot.setAttribute('cx', x.toFixed(1));
  dot.setAttribute('cy', y.toFixed(1));
  halo.setAttribute('cx', x.toFixed(1));
  halo.setAttribute('cy', y.toFixed(1));
  halo.setAttribute('r', (9 + Math.sin(t * 4) * 2.2).toFixed(1));

  altEl.textContent = alt.toLocaleString('en-US');
  gradeEl.textContent = (grade >= 0 ? '+' : '') + grade.toFixed(1) + '%';
  gradeEl.style.color = grade > 6 ? '#f59e0b' : (grade < -4 ? '#38bdf8' : 'var(--accent)');
  distEl.textContent = (u * totalDist).toFixed(1) + ' / ' + totalDist.toFixed(1) + ' km';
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
    summaryZh: 'Apple 天气风格紫外线光谱安全刻度条，光点丝滑滑动并动态切换防护等级与防晒建议。',
    summaryEn: 'Crisp spectral UV gauge (0–11+) with gliding indicator dot and dynamic safety tier label.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'uvTarget', labelZh: '当前紫外线', labelEn: 'UV Index', type: 'range', defaultValue: 6.4, min: 0, max: 11.5, step: 0.5 },
      { key: 'damping', labelZh: '滑点阻尼', labelEn: 'Dot Damping', type: 'range', defaultValue: 20, min: 10, max: 34, step: 2 },
    ],
    designNotes: {
      intentZh: '以连续五段光谱与清晰白色描边指示点，在极小空间内直观表达紫外线风险梯度。',
      intentEn: 'Communicates solar exposure risk at a glance via a continuous 5-stop spectrum and gliding pip.',
      useCasesZh: ['天气详情子卡片', '户外防晒提醒微件', '智能手表表盘组件'],
      useCasesEn: ['Weather detail tiles', 'Sun protection widgets', 'Watch complications'],
      engineeringZh: ['滑动光点与数值采用同一弹簧位置，按 WHO UV 分级实时切换标签与建议文案。'],
      engineeringEn: ['Maps spring-smoothed UV position to WHO risk tiers and dynamic sun-protection advice.'],
    },
    html: `
<div class="uv-card" id="uvCard">
  <div class="uv-head">
    <div class="uv-kicker">☀ UV INDEX</div>
    <div class="uv-tier" id="uvTier">High</div>
  </div>
  <div class="uv-val-row">
    <span class="uv-num tabular" id="uvNum">6</span>
    <span class="uv-scale mono">/ 11+</span>
  </div>
  <div class="uv-bar-wrap" id="uvBar">
    <div class="uv-spectrum"></div>
    <div class="uv-dot" id="uvDot"></div>
  </div>
  <div class="uv-ticks mono"><span>0</span><span>3</span><span>6</span><span>8</span><span>11+</span></div>
  <div class="uv-tip" id="uvTip">Use SPF 30+ sun protection until 16:00.</div>
</div>`,
    css: `
.uv-card {
  width: 376px;
  border-radius: 26px;
  padding: 20px 22px 18px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 18px 36px rgba(15,23,42,0.08);
  cursor: ew-resize;
  touch-action: none;
}
[data-theme="dark"] .uv-card {
  box-shadow: 0 22px 44px rgba(0,0,0,0.52);
}
.uv-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.uv-kicker {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--ink-3);
}
.uv-tier {
  font-size: 12px;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 99px;
  background: rgba(255,149,0,0.14);
  color: #ff9500;
}
.uv-val-row {
  display: flex;
  align-items: baseline;
  gap: 5px;
  margin: 6px 0 14px;
}
.uv-num {
  font-size: 38px;
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.04em;
  color: var(--ink);
}
.uv-scale {
  font-size: 13px;
  color: var(--ink-3);
}
.uv-bar-wrap {
  position: relative;
  height: 18px;
  display: flex;
  align-items: center;
}
.uv-spectrum {
  width: 100%;
  height: 8px;
  border-radius: 99px;
  background: linear-gradient(90deg, #34c759 0%, #facc15 28%, #ff9500 54%, #ff3b30 78%, #af52de 100%);
  box-shadow: inset 0 1px 2px rgba(0,0,0,0.14);
}
.uv-dot {
  position: absolute;
  top: 50%;
  left: 0;
  width: 18px;
  height: 18px;
  margin-top: -9px;
  margin-left: -9px;
  border-radius: 50%;
  background: #ffffff;
  border: 3px solid #ff9500;
  box-shadow: 0 3px 10px rgba(0,0,0,0.28);
  will-change: transform;
}
.uv-ticks {
  margin-top: 6px;
  display: flex;
  justify-content: space-between;
  font-size: 10px;
  color: var(--ink-3);
}
.uv-tip {
  margin-top: 10px;
  font-size: 12px;
  color: var(--ink-2);
}
`,
    js: `
const card = document.getElementById('uvCard');
const bar = document.getElementById('uvBar');
const dot = document.getElementById('uvDot');
const numEl = document.getElementById('uvNum');
const tierEl = document.getElementById('uvTier');
const tipEl = document.getElementById('uvTip');
const idle = FORMA.createIdleController(card, 2300);

const uvSp = new FORMA.Spring(Number(FORMA.params.uvTarget) || 6.4, { stiffness: 180, damping: 20 });

FORMA.onUpdate(() => {
  uvSp.damping = Number(FORMA.params.damping) || 20;
  uvSp.set(Number(FORMA.params.uvTarget) || 6.4);
});

function setUvFromX(clientX) {
  const r = bar.getBoundingClientRect();
  const ratio = FORMA.clamp((clientX - r.left) / r.width, 0, 1);
  uvSp.set(ratio * 11.5);
}

card.addEventListener('pointerdown', (e) => {
  idle.markInput();
  setUvFromX(e.clientX);
});
card.addEventListener('pointermove', (e) => {
  if (e.buttons > 0) {
    idle.markInput();
    setUvFromX(e.clientX);
  }
});

function classify(uv) {
  if (uv < 3) return { label: 'Low', color: '#34c759', bg: 'rgba(52,199,89,0.14)', tip: 'Low UV risk. No sun protection required.' };
  if (uv < 6) return { label: 'Moderate', color: '#eab308', bg: 'rgba(234,179,8,0.16)', tip: 'Seek shade near midday and wear sunglasses.' };
  if (uv < 8) return { label: 'High', color: '#ff9500', bg: 'rgba(255,149,0,0.15)', tip: 'Use SPF 30+ sun protection until 16:00.' };
  if (uv < 11) return { label: 'Very High', color: '#ff3b30', bg: 'rgba(255,59,48,0.14)', tip: 'Extra protection needed. Avoid direct sun.' };
  return { label: 'Extreme', color: '#af52de', bg: 'rgba(175,82,222,0.16)', tip: 'Extreme exposure. Stay indoors at peak hours.' };
}

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const base = Number(FORMA.params.uvTarget) || 6.4;
    const sweep = 5.8 + Math.sin(t * 0.72) * 4.8;
    uvSp.set(FORMA.clamp(FORMA.lerp(sweep, base, 0.15), 0.5, 11.4));
  }
  const uv = FORMA.clamp(uvSp.step(dt), 0, 11.5);
  const ratio = uv / 11.5;
  const info = classify(uv);

  const w = bar.clientWidth;
  dot.style.transform = 'translateX(' + (ratio * w).toFixed(2) + 'px)';
  dot.style.borderColor = info.color;
  numEl.textContent = uv >= 11 ? '11+' : String(Math.round(uv));
  tierEl.textContent = info.label;
  tierEl.style.color = info.color;
  tierEl.style.background = info.bg;
  tipEl.textContent = info.tip;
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
    summaryZh: '交互式环形停车计时圆盘，可沿圆周拖拽设定停放分钟数并伴随弧线扫动与实时费用换算。',
    summaryEn: 'Interactive circular parking duration dial counting down remaining minutes with arc sweep and +15m boost.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '计时弧色', labelEn: 'Dial Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'rate', labelZh: '每小时费率', labelEn: 'Hourly Rate', type: 'range', defaultValue: 4.5, min: 1, max: 12, step: 0.5 },
      { key: 'minutes', labelZh: '默认分钟', labelEn: 'Preset Minutes', type: 'range', defaultValue: 45, min: 10, max: 120, step: 5, unit: 'm' },
    ],
    designNotes: {
      intentZh: '用实体表盘旋控取代传统下拉时长选择器，在一次顺时针拖拽中同时完成时长与费用确认。',
      intentEn: 'Replaces dropdown parking selectors with a rotary arc dial linking remaining minutes and fee live.',
      useCasesZh: ['智慧停车缴费计时器', '共享车位预约控件', '短时租借倒计时盘'],
      useCasesEn: ['Smart parking meter apps', 'EV bay timer controls', 'Short-term rental timers'],
      engineeringZh: ['通过 atan2 将指针坐标映射至 0–120 分钟圆环，并叠加实时倒计时秒数递减。'],
      engineeringEn: ['Maps pointer angle via atan2 to a 120-minute circular arc with live second countdown.'],
    },
    html: `
<div class="pm-card" id="pmCard">
  <div class="pm-dial" id="pmDial">
    <svg viewBox="0 0 210 210" width="210" height="210">
      <g id="pmTicks"></g>
      <circle cx="105" cy="105" r="78" fill="none" stroke="var(--line)" stroke-width="10" />
      <circle id="pmArc" cx="105" cy="105" r="78" fill="none" stroke="var(--accent)" stroke-width="10" stroke-linecap="round" stroke-dasharray="490.1" stroke-dashoffset="245" transform="rotate(-90 105 105)" />
      <circle id="pmThumb" cx="105" cy="27" r="9.5" fill="#ffffff" stroke="var(--accent)" stroke-width="3.5" />
    </svg>
    <div class="pm-center">
      <span class="pm-zone">ZONE P4</span>
      <span class="pm-time mono" id="pmTime">45:00</span>
      <span class="pm-fee mono" id="pmFee">$3.38</span>
    </div>
  </div>
  <div class="pm-side">
    <div class="pm-status"><span class="pm-live"></span>ACTIVE SESSION</div>
    <div class="pm-title">Meter #408B</div>
    <div class="pm-sub">Drag ring or add 15 min</div>
    <button class="pm-add" id="pmAdd">+15 min</button>
  </div>
</div>`,
    css: `
.pm-card {
  width: 404px;
  border-radius: 28px;
  padding: 16px 22px 16px 14px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 20px 42px rgba(15,23,42,0.09);
  display: flex;
  align-items: center;
  gap: 14px;
}
[data-theme="dark"] .pm-card {
  box-shadow: 0 24px 48px rgba(0,0,0,0.54);
}
.pm-dial {
  position: relative;
  width: 210px;
  height: 210px;
  flex-shrink: 0;
  cursor: grab;
  touch-action: none;
}
.pm-dial:active { cursor: grabbing; }
.pm-center {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}
.pm-zone {
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--ink-3);
}
.pm-time {
  font-size: 27px;
  font-weight: 700;
  letter-spacing: -0.03em;
  color: var(--ink);
  margin: 2px 0;
}
.pm-fee {
  font-size: 12px;
  font-weight: 700;
  color: var(--accent);
}
.pm-side {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.pm-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--apple-green);
}
.pm-live {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--apple-green);
  box-shadow: 0 0 8px var(--apple-green);
}
.pm-title {
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--ink);
}
.pm-sub {
  font-size: 12px;
  color: var(--ink-2);
  margin-bottom: 6px;
}
.pm-add {
  appearance: none;
  border: none;
  padding: 9px 14px;
  border-radius: 12px;
  background: var(--accent);
  color: #ffffff;
  font-size: 13px;
  font-weight: 650;
  cursor: pointer;
  width: fit-content;
  box-shadow: 0 8px 18px rgba(0,122,255,0.28);
  transition: transform 140ms ease;
}
.pm-add:active { transform: scale(0.95); }
`,
    js: `
const dial = document.getElementById('pmDial');
const ticksG = document.getElementById('pmTicks');
const arc = document.getElementById('pmArc');
const thumb = document.getElementById('pmThumb');
const timeEl = document.getElementById('pmTime');
const feeEl = document.getElementById('pmFee');
const addBtn = document.getElementById('pmAdd');
const idle = FORMA.createIdleController(document.getElementById('pmCard'), 2500);

const NS = 'http://www.w3.org/2000/svg';
for (let i = 0; i < 24; i++) {
  const ang = (i / 24) * Math.PI * 2 - Math.PI / 2;
  const major = i % 6 === 0;
  const r1 = major ? 91 : 94;
  const r2 = 99;
  const l = document.createElementNS(NS, 'line');
  l.setAttribute('x1', (105 + Math.cos(ang) * r1).toFixed(1));
  l.setAttribute('y1', (105 + Math.sin(ang) * r1).toFixed(1));
  l.setAttribute('x2', (105 + Math.cos(ang) * r2).toFixed(1));
  l.setAttribute('y2', (105 + Math.sin(ang) * r2).toFixed(1));
  l.setAttribute('stroke', 'var(--line-strong)');
  l.setAttribute('stroke-width', major ? '2' : '1.1');
  l.setAttribute('stroke-linecap', 'round');
  ticksG.appendChild(l);
}

const CIRC = 2 * Math.PI * 78;
const minSp = new FORMA.Spring(Number(FORMA.params.minutes) || 45, { stiffness: 200, damping: 22 });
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
  const mins = FORMA.clamp((ang / (Math.PI * 2)) * 120, 5, 118);
  minSp.set(mins);
}

dial.addEventListener('pointerdown', (e) => {
  idle.markInput();
  dragging = true;
  updateFromPointer(e);
});
window.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  idle.markInput();
  updateFromPointer(e);
});
window.addEventListener('pointerup', () => { dragging = false; });

addBtn.addEventListener('pointerdown', () => {
  idle.markInput();
  const next = minSp.target + 15;
  minSp.set(next > 120 ? 30 : next);
});

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const cycle = (t % 7) / 7;
    if (cycle < 0.72) {
      minSp.set(78 - cycle * 68);
    } else {
      minSp.set(95);
    }
  } else if (!dragging) {
    minSp.set(Math.max(1, minSp.target - dt * 0.4));
  }

  const mins = FORMA.clamp(minSp.step(dt), 1, 120);
  const ratio = mins / 120;
  arc.setAttribute('stroke-dashoffset', (CIRC * (1 - ratio)).toFixed(2));
  const ang = ratio * Math.PI * 2 - Math.PI / 2;
  thumb.setAttribute('cx', (105 + Math.cos(ang) * 78).toFixed(1));
  thumb.setAttribute('cy', (105 + Math.sin(ang) * 78).toFixed(1));

  const totalSec = Math.round(mins * 60);
  const mm = Math.floor(totalSec / 60);
  const ss = totalSec % 60;
  timeEl.textContent = String(mm).padStart(2, '0') + ':' + String(ss).padStart(2, '0');
  const rate = Number(FORMA.params.rate) || 4.5;
  feeEl.textContent = '$' + ((mins / 60) * rate).toFixed(2);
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
    summaryZh: 'SFO -> NRT 极简航空电子登机牌，点击或拖拽沿虚线齿孔微撕离票根并盖落值机核验印章。',
    summaryEn: 'Crisp SFO -> NRT boarding pass animating perforated tear-stub separation and check-in stamp.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '航司主色', labelEn: 'Airline Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'flight', labelZh: '航班编号', labelEn: 'Flight Code', type: 'text', defaultValue: 'JL 001' },
      { key: 'tearTilt', labelZh: '撕离倾角', labelEn: 'Tear Angle', type: 'range', defaultValue: 6, min: 2, max: 12, step: 1 },
    ],
    designNotes: {
      intentZh: '保留实体登机牌撕票根的仪式感，用弹簧位移与核验印章赋予数字值机温度。',
      intentEn: 'Preserves the physical tear-stub ritual of paper boarding passes with damped spring separation.',
      useCasesZh: ['航旅电子登机牌', '演出门票核销卡', 'Apple Wallet 票券交互'],
      useCasesEn: ['Digital airline passes', 'Event ticket check-in', 'Wallet pass interactions'],
      engineeringZh: ['主票面与副票根共享齿孔圆弧缺口，通过单一状态 Spring 同步控制错位、旋转与印章落印。'],
      engineeringEn: ['Coordinated Spring drives stub translation, tilt angle, and stamped BOARDED badge pop.'],
    },
    html: `
<div class="bp-wrap" id="bpWrap">
  <div class="bp-main">
    <div class="bp-top">
      <span class="bp-flight mono" id="bpFlight">JL 001</span>
      <span class="bp-class">BUSINESS · 4A</span>
    </div>
    <div class="bp-route">
      <div class="bp-port"><div class="bp-code">SFO</div><div class="bp-city">San Francisco</div></div>
      <div class="bp-mid"><span class="bp-dash"></span><span class="bp-plane">✈</span><span class="bp-dash"></span></div>
      <div class="bp-port bp-right"><div class="bp-code">NRT</div><div class="bp-city">Tokyo Narita</div></div>
    </div>
    <div class="bp-grid mono">
      <div><span>GATE</span><strong>G92</strong></div>
      <div><span>BOARD</span><strong>12:40</strong></div>
      <div><span>GROUP</span><strong>01</strong></div>
    </div>
    <div class="bp-stamp" id="bpStamp">BOARDED ✓</div>
  </div>
  <div class="bp-stub" id="bpStub">
    <div class="bp-stub-top mono">4A</div>
    <div class="bp-barcode"></div>
    <div class="bp-stub-foot mono">SFO→NRT</div>
  </div>
</div>`,
    css: `
.bp-wrap {
  display: flex;
  align-items: stretch;
  width: 416px;
  height: 176px;
  cursor: pointer;
  touch-action: none;
  filter: drop-shadow(0 18px 30px rgba(15,23,42,0.12));
}
[data-theme="dark"] .bp-wrap {
  filter: drop-shadow(0 20px 34px rgba(0,0,0,0.55));
}
.bp-main {
  position: relative;
  flex: 1;
  padding: 18px 20px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-right: 1.5px dashed var(--line-strong);
  border-radius: 22px 10px 10px 22px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
}
.bp-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.bp-flight {
  font-size: 12px;
  font-weight: 700;
  color: var(--accent);
}
.bp-class {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--ink-3);
}
.bp-route {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.bp-code {
  font-size: 28px;
  font-weight: 750;
  letter-spacing: -0.03em;
  line-height: 1;
  color: var(--ink);
}
.bp-city {
  font-size: 10.5px;
  color: var(--ink-2);
  margin-top: 3px;
}
.bp-right { text-align: right; }
.bp-mid {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--accent);
}
.bp-dash {
  flex: 1;
  height: 1.5px;
  background: var(--line-strong);
}
.bp-plane { font-size: 14px; }
.bp-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}
.bp-grid span {
  display: block;
  font-size: 9px;
  color: var(--ink-3);
  letter-spacing: 0.08em;
}
.bp-grid strong {
  font-size: 13px;
  color: var(--ink);
}
.bp-stamp {
  position: absolute;
  right: 16px;
  top: 50%;
  margin-top: -16px;
  padding: 4px 10px;
  border-radius: 8px;
  border: 2px solid var(--apple-green);
  color: var(--apple-green);
  background: rgba(52,199,89,0.1);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.1em;
  opacity: 0;
  pointer-events: none;
  will-change: transform, opacity;
}
.bp-stub {
  width: 96px;
  padding: 16px 12px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-left: none;
  border-radius: 10px 22px 22px 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  transform-origin: left top;
  will-change: transform;
}
.bp-stub-top {
  font-size: 15px;
  font-weight: 700;
  color: var(--ink);
}
.bp-barcode {
  width: 58px;
  height: 82px;
  border-radius: 4px;
  background: repeating-linear-gradient(
    0deg,
    var(--ink) 0 3px,
    transparent 3px 6px,
    var(--ink) 6px 7.5px,
    transparent 7.5px 11px,
    var(--ink) 11px 15px,
    transparent 15px 17px
  );
  opacity: 0.78;
}
.bp-stub-foot {
  font-size: 9px;
  font-weight: 700;
  color: var(--ink-3);
}
`,
    js: `
const wrap = document.getElementById('bpWrap');
const stub = document.getElementById('bpStub');
const stamp = document.getElementById('bpStamp');
const flightEl = document.getElementById('bpFlight');
const idle = FORMA.createIdleController(wrap, 2400);

const tearSp = new FORMA.Spring(0, { stiffness: 210, damping: 18 });
const stampSp = new FORMA.Spring(0, { stiffness: 360, damping: 16 });
let torn = false;

function syncParams() {
  flightEl.textContent = String(FORMA.params.flight || 'JL 001');
}
syncParams();
FORMA.onUpdate(syncParams);

function setTorn(state) {
  torn = state;
  tearSp.set(torn ? 1 : 0);
  stampSp.set(torn ? 1 : 0);
}

wrap.addEventListener('pointerdown', () => {
  idle.markInput();
  setTorn(!torn);
});

let lastStep = -1;
FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const step = Math.floor(t / 2.6);
    if (step !== lastStep) {
      lastStep = step;
      setTorn(step % 2 === 1);
    }
  }
  const p = tearSp.step(dt);
  const st = stampSp.step(dt);
  const angle = (Number(FORMA.params.tearTilt) || 6) * p;
  stub.style.transform = 'translate(' + (p * 18).toFixed(2) + 'px,' + (p * 9).toFixed(2) + 'px) rotate(' + angle.toFixed(2) + 'deg)';
  stamp.style.opacity = FORMA.clamp(st, 0, 1).toFixed(3);
  stamp.style.transform = 'rotate(-11deg) scale(' + (1.45 - st * 0.45).toFixed(3) + ')';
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
    summaryZh: '暗夜跨城航线大圆弧轨迹卡片，客机沿切线角度优雅滑翔并实时更新剩余航程与抵达 ETA。',
    summaryEn: 'Graceful curved flight path between airport codes with tangent-gliding aircraft and live ETA.',
    tags: ['微交互', '暗黑质感', '暗色模式', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '航迹辉光色', labelEn: 'Route Glow', type: 'color', defaultValue: '#38bdf8' },
      { key: 'totalMins', labelZh: '总航程(分)', labelEn: 'Flight Mins', type: 'range', defaultValue: 325, min: 90, max: 720, step: 15 },
      { key: 'arcLift', labelZh: '弧线曲率', labelEn: 'Arc Curvature', type: 'range', defaultValue: 82, min: 45, max: 105, step: 5 },
    ],
    designNotes: {
      intentZh: '致敬 Flighty 暗黑雷达质感，让跨越大陆的飞行进度化作一条可拖拽预览的发光曲线。',
      intentEn: 'Captures Flighty dark radar clarity with a scrubbable luminous Bezier route and live ETA.',
      useCasesZh: ['航班实时追踪卡片', '锁屏实时活动组件', '跨国物流航运状态'],
      useCasesEn: ['Live flight tracker cards', 'Lock screen Live Activities', 'Air freight tracking'],
      engineeringZh: ['解析二次贝塞尔曲线位置与导数切线角，驱动飞机图标精确朝向与进度描边。'],
      engineeringEn: ['Computes quadratic Bezier position and tangent angle each frame to orient the aircraft cleanly.'],
    },
    html: `
<div class="fra-card" id="fraCard">
  <div class="fra-head">
    <span class="fra-badge"><span class="fra-live"></span>IN FLIGHT · UA 862</span>
    <span class="fra-eta mono" id="fraEta">2h 14m left</span>
  </div>
  <div class="fra-map" id="fraMap">
    <svg viewBox="0 0 380 124" width="100%" height="124">
      <defs>
        <linearGradient id="fraGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.25" />
          <stop offset="100%" stop-color="var(--accent)" stop-opacity="1" />
        </linearGradient>
      </defs>
      <path id="fraTrack" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="2" stroke-dasharray="4 5" />
      <path id="fraProg" fill="none" stroke="url(#fraGrad)" stroke-width="3" stroke-linecap="round" />
      <circle cx="32" cy="96" r="4.5" fill="var(--accent)" />
      <circle cx="348" cy="96" r="4.5" fill="rgba(255,255,255,0.4)" />
      <g id="fraPlane" transform="translate(190 40)">
        <circle r="11" fill="var(--accent)" opacity="0.2" />
        <path d="M9 0 L-4 -6.5 L-1.5 0 L-4 6.5 Z" fill="#ffffff" />
      </g>
    </svg>
  </div>
  <div class="fra-foot">
    <div><div class="fra-code">SFO</div><div class="fra-time mono">08:20 PDT</div></div>
    <div class="fra-mid mono" id="fraTelemetry">37,000 FT · 548 KTS</div>
    <div class="fra-right"><div class="fra-code">JFK</div><div class="fra-time mono">16:45 EDT</div></div>
  </div>
</div>`,
    css: `
.fra-card {
  width: 424px;
  border-radius: 26px;
  padding: 18px 20px 16px;
  background: radial-gradient(circle at 50% 0%, rgba(56,189,248,0.12), transparent 58%), linear-gradient(165deg, #13161f, #090b10);
  border: 1px solid rgba(255,255,255,0.12);
  box-shadow: 0 24px 48px rgba(0,0,0,0.55);
  cursor: ew-resize;
  touch-action: none;
}
[data-theme="light"] .fra-card {
  background: radial-gradient(circle at 50% 0%, rgba(2,132,199,0.08), transparent 60%), #ffffff;
  border-color: rgba(0,0,0,0.09);
  box-shadow: 0 18px 36px rgba(15,23,42,0.1);
}
.fra-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.fra-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.09em;
  color: var(--accent);
}
.fra-live {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--apple-green);
  box-shadow: 0 0 8px var(--apple-green);
}
.fra-eta {
  font-size: 12px;
  font-weight: 700;
  color: var(--ink);
}
.fra-map {
  margin: 4px 0;
  background-image: radial-gradient(rgba(255,255,255,0.09) 1px, transparent 1px);
  background-size: 16px 16px;
  border-radius: 14px;
}
[data-theme="light"] .fra-map {
  background-image: radial-gradient(rgba(15,23,42,0.1) 1px, transparent 1px);
}
.fra-foot {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
}
.fra-code {
  font-size: 22px;
  font-weight: 750;
  letter-spacing: -0.02em;
  line-height: 1;
  color: var(--ink);
}
.fra-time {
  font-size: 10.5px;
  color: var(--ink-3);
  margin-top: 3px;
}
.fra-mid {
  font-size: 10px;
  letter-spacing: 0.07em;
  color: var(--ink-2);
  padding-bottom: 4px;
}
.fra-right { text-align: right; }
`,
    js: `
const card = document.getElementById('fraCard');
const map = document.getElementById('fraMap');
const track = document.getElementById('fraTrack');
const prog = document.getElementById('fraProg');
const plane = document.getElementById('fraPlane');
const etaEl = document.getElementById('fraEta');
const telEl = document.getElementById('fraTelemetry');
const idle = FORMA.createIdleController(card, 2300);

const pSp = new FORMA.Spring(0.56, { stiffness: 150, damping: 20 });

function qPoint(t, lift) {
  const x0 = 32, y0 = 96, x1 = 190, y1 = 96 - lift * 1.45, x2 = 348, y2 = 96;
  const mt = 1 - t;
  const x = mt * mt * x0 + 2 * mt * t * x1 + t * t * x2;
  const y = mt * mt * y0 + 2 * mt * t * y1 + t * t * y2;
  const dx = 2 * mt * (x1 - x0) + 2 * t * (x2 - x1);
  const dy = 2 * mt * (y1 - y0) + 2 * t * (y2 - y1);
  return { x, y, ang: (Math.atan2(dy, dx) * 180) / Math.PI };
}

function buildPartial(u, lift) {
  const steps = 36;
  let d = '';
  for (let i = 0; i <= steps; i++) {
    const pt = qPoint((i / steps) * u, lift);
    d += (i === 0 ? 'M' : 'L') + pt.x.toFixed(1) + ',' + pt.y.toFixed(1) + ' ';
  }
  return d.trim();
}

function scrub(clientX) {
  const r = map.getBoundingClientRect();
  pSp.set(FORMA.clamp((clientX - r.left) / r.width, 0.04, 0.96));
}

card.addEventListener('pointerdown', (e) => {
  idle.markInput();
  scrub(e.clientX);
});
card.addEventListener('pointermove', (e) => {
  if (e.buttons > 0) {
    idle.markInput();
    scrub(e.clientX);
  }
});

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const lift = Number(FORMA.params.arcLift) || 82;
  const total = Number(FORMA.params.totalMins) || 325;

  if (idle.idle) {
    pSp.set(0.08 + ((t * 0.14) % 0.86));
  }
  const u = FORMA.clamp(pSp.step(dt), 0.02, 0.98);
  const cy = (96 - lift * 1.45).toFixed(1);
  track.setAttribute('d', 'M32,96 Q190,' + cy + ' 348,96');
  track.setAttribute('stroke', FORMA.theme === 'dark' ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.16)');
  prog.setAttribute('d', buildPartial(u, lift));

  const pt = qPoint(u, lift);
  plane.setAttribute('transform', 'translate(' + pt.x.toFixed(1) + ' ' + pt.y.toFixed(1) + ') rotate(' + pt.ang.toFixed(1) + ')');
  const planePath = plane.querySelector('path');
  planePath.setAttribute('fill', FORMA.theme === 'dark' ? '#ffffff' : '#0f172a');

  const rem = Math.max(1, Math.round((1 - u) * total));
  const h = Math.floor(rem / 60);
  const m = rem % 60;
  etaEl.textContent = (h > 0 ? h + 'h ' : '') + m + 'm left';
  const alt = Math.round(Math.sin(u * Math.PI) * 38000);
  telEl.textContent = alt.toLocaleString('en-US') + ' FT · ' + Math.round(480 + Math.sin(u * Math.PI) * 76) + ' KTS';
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
    summaryZh: '4×4 航空客舱选座矩阵，点选可用座位触发弹簧选中跃动，并实时刷新腿部空间标签与加价金额。',
    summaryEn: 'Mini 4×4 aircraft cabin seat grid with tactile seat pick, extra-legroom badge, and live price update.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '已选座色', labelEn: 'Selected Seat', type: 'color', defaultValue: '#007aff' },
      { key: 'legroomFee', labelZh: '宽距加价', labelEn: 'Legroom Fee', type: 'range', defaultValue: 45, min: 15, max: 120, step: 5 },
      { key: 'windowFee', labelZh: '靠窗加价', labelEn: 'Window Fee', type: 'range', defaultValue: 18, min: 0, max: 45, step: 3 },
    ],
    designNotes: {
      intentZh: '以极简机舱平面图承载选座决策，通过色阶区分已占/宽距/标准座，降低多列选座认知负担。',
      intentEn: 'Simplifies cabin seat selection into a crisp 4×4 matrix with clear extra-legroom and fare cues.',
      useCasesZh: ['航旅在线值机选座', '高铁商务座选座器', '影院 VIP 选座微件'],
      useCasesEn: ['Airline check-in seat maps', 'Rail seat pickers', 'Cinema VIP pickers'],
      engineeringZh: ['座位点击触发独立缩放 Spring，并根据行号与靠窗列位动态计算附加费用与徽章颜色。'],
      engineeringEn: ['Drives seat pop and summary pill bounce via Springs while recalculating row/window upgrades live.'],
    },
    html: `
<div class="sm-card" id="smCard">
  <div class="sm-grid-wrap">
    <div class="sm-cols mono"><span>A</span><span>B</span><span class="sm-aisle"></span><span>C</span><span>D</span></div>
    <div class="sm-grid" id="smGrid"></div>
  </div>
  <div class="sm-panel">
    <div class="sm-kicker">CABIN · A350</div>
    <div class="sm-seat-id mono" id="smSeatId">12A</div>
    <div class="sm-tag" id="smTag">Extra Legroom · Window</div>
    <div class="sm-price-row">
      <span class="sm-price-lbl">Seat Upgrade</span>
      <span class="sm-price mono" id="smPrice">+$45</span>
    </div>
    <div class="sm-legend">
      <span><i style="background:var(--accent)"></i>Selected</span>
      <span><i style="background:#f59e0b"></i>Legroom</span>
      <span><i style="background:var(--line-strong)"></i>Taken</span>
    </div>
  </div>
</div>`,
    css: `
.sm-card {
  width: 416px;
  border-radius: 26px;
  padding: 18px 20px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 18px 38px rgba(15,23,42,0.09);
  display: flex;
  align-items: center;
  gap: 20px;
}
[data-theme="dark"] .sm-card {
  box-shadow: 0 22px 46px rgba(0,0,0,0.52);
}
.sm-grid-wrap {
  width: 182px;
  flex-shrink: 0;
  padding: 10px 12px 12px;
  border-radius: 18px;
  background: var(--card-surface);
  border: 1px solid var(--line);
}
.sm-cols {
  display: grid;
  grid-template-columns: 1fr 1fr 14px 1fr 1fr;
  gap: 6px;
  text-align: center;
  font-size: 10px;
  font-weight: 700;
  color: var(--ink-3);
  margin-bottom: 6px;
}
.sm-grid {
  display: grid;
  grid-template-columns: 1fr 1fr 14px 1fr 1fr;
  gap: 6px;
  align-items: center;
}
.sm-row-num {
  text-align: center;
  font-size: 9.5px;
  font-weight: 700;
  color: var(--ink-3);
}
.sm-seat {
  appearance: none;
  height: 30px;
  border-radius: 8px 8px 6px 6px;
  border: 1.5px solid var(--line-strong);
  background: var(--card-bg);
  cursor: pointer;
  position: relative;
  will-change: transform;
  transition: background-color 180ms ease, border-color 180ms ease;
}
.sm-seat::after {
  content: '';
  position: absolute;
  left: 5px;
  right: 5px;
  bottom: 3px;
  height: 3px;
  border-radius: 99px;
  background: var(--line-strong);
}
.sm-seat.is-legroom {
  border-color: rgba(245,158,11,0.65);
  background: rgba(245,158,11,0.1);
}
.sm-seat.is-taken {
  background: var(--line);
  border-color: transparent;
  cursor: not-allowed;
  opacity: 0.45;
}
.sm-seat.is-selected {
  background: var(--accent);
  border-color: var(--accent);
  box-shadow: 0 6px 14px rgba(0,122,255,0.34);
}
.sm-seat.is-selected::after {
  background: rgba(255,255,255,0.65);
}
.sm-panel {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.sm-kicker {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.09em;
  color: var(--ink-3);
}
.sm-seat-id {
  font-size: 30px;
  font-weight: 750;
  letter-spacing: -0.03em;
  line-height: 1;
  color: var(--ink);
  will-change: transform;
}
.sm-tag {
  display: inline-flex;
  width: fit-content;
  padding: 4px 9px;
  border-radius: 99px;
  font-size: 11px;
  font-weight: 650;
  background: rgba(245,158,11,0.15);
  color: #d97706;
}
[data-theme="dark"] .sm-tag {
  color: #fbbf24;
}
.sm-price-row {
  margin-top: 6px;
  padding-top: 8px;
  border-top: 1px solid var(--line);
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}
.sm-price-lbl {
  font-size: 11.5px;
  color: var(--ink-2);
}
.sm-price {
  font-size: 16px;
  font-weight: 750;
  color: var(--ink);
}
.sm-legend {
  margin-top: 4px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 10px;
  color: var(--ink-3);
}
.sm-legend span {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.sm-legend i {
  width: 7px;
  height: 7px;
  border-radius: 2px;
  display: inline-block;
}
`,
    js: `
const card = document.getElementById('smCard');
const grid = document.getElementById('smGrid');
const seatIdEl = document.getElementById('smSeatId');
const tagEl = document.getElementById('smTag');
const priceEl = document.getElementById('smPrice');
const idle = FORMA.createIdleController(card, 2300);

const rows = [12, 13, 14, 15];
const cols = ['A', 'B', 'C', 'D'];
const taken = new Set(['12C', '13B', '14A', '15D']);
const seatMap = new Map();
const seatSprings = new Map();
const availableIds = [];

rows.forEach((row) => {
  cols.forEach((col, ci) => {
    if (ci === 2) {
      const rn = document.createElement('div');
      rn.className = 'sm-row-num mono';
      rn.textContent = String(row);
      grid.appendChild(rn);
    }
    const id = row + col;
    const btn = document.createElement('button');
    btn.className = 'sm-seat' + (row === 12 ? ' is-legroom' : '') + (taken.has(id) ? ' is-taken' : '');
    btn.dataset.id = id;
    grid.appendChild(btn);
    seatMap.set(id, btn);
    seatSprings.set(id, new FORMA.Spring(1, { stiffness: 380, damping: 16 }));
    if (!taken.has(id)) {
      availableIds.push(id);
      btn.addEventListener('pointerdown', () => {
        idle.markInput();
        selectSeat(id);
      });
    }
  });
});

let selected = '12A';
const idSp = new FORMA.Spring(1, { stiffness: 340, damping: 18 });
const priceSp = new FORMA.Spring(45, { stiffness: 200, damping: 22 });

function computeSeatMeta(id) {
  const row = parseInt(id, 10);
  const col = id.slice(-1);
  const isLegroom = row === 12;
  const isWindow = col === 'A' || col === 'D';
  const legFee = Number(FORMA.params.legroomFee) || 45;
  const winFee = Number(FORMA.params.windowFee) || 18;
  const fee = (isLegroom ? legFee : 0) + (isWindow && !isLegroom ? winFee : 0);
  const label = isLegroom ? ('Extra Legroom · ' + (isWindow ? 'Window' : 'Aisle')) : (isWindow ? 'Standard · Window' : 'Standard · Aisle');
  return { fee, label, isLegroom };
}

function selectSeat(id) {
  if (taken.has(id)) return;
  selected = id;
  seatMap.forEach((btn, key) => btn.classList.toggle('is-selected', key === id));
  const sp = seatSprings.get(id);
  sp.value = 0.8;
  sp.target = 1;
  sp.impulse(4.4);
  idSp.value = 0.86;
  idSp.target = 1;
  idSp.impulse(3.2);
  const meta = computeSeatMeta(id);
  seatIdEl.textContent = id;
  tagEl.textContent = meta.label;
  tagEl.style.background = meta.isLegroom ? 'rgba(245,158,11,0.15)' : 'rgba(0,122,255,0.13)';
  tagEl.style.color = meta.isLegroom ? '#f59e0b' : 'var(--accent)';
  priceSp.set(meta.fee);
}

FORMA.onUpdate(() => selectSeat(selected));
selectSeat('12A');

let lastStep = -1;
const demoOrder = ['12A', '13D', '14B', '12B', '15C'];
FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const step = Math.floor(t / 1.85);
    if (step !== lastStep) {
      lastStep = step;
      selectSeat(demoOrder[step % demoOrder.length]);
    }
  }
  seatSprings.forEach((sp, id) => {
    const sc = sp.step(dt);
    seatMap.get(id).style.transform = 'scale(' + sc.toFixed(3) + ')';
  });
  const isc = idSp.step(dt);
  seatIdEl.style.transform = 'scale(' + isc.toFixed(3) + ')';
  const pr = Math.round(priceSp.step(dt));
  priceEl.textContent = pr > 0 ? '+$' + pr : 'Included';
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
    summaryZh: '网约车抵达进度条，实时车辆图标沿路线顺滑前行并配合脉冲抵达光环与分钟倒计时。',
    summaryEn: 'Live car icon advancing smoothly along route line with pulsing arrival beacon and ETA readout.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '信标主色', labelEn: 'Beacon Color', type: 'color', defaultValue: '#34c759' },
      { key: 'maxEta', labelZh: '初始分钟', labelEn: 'Start ETA', type: 'range', defaultValue: 6, min: 3, max: 12, step: 1, unit: 'm' },
      { key: 'pulseRate', labelZh: '脉冲频率', labelEn: 'Pulse Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1 },
    ],
    designNotes: {
      intentZh: '以一线式路程条与目的点脉冲波纹替代繁杂地图，让等车倒计时在锁屏与通知栏清晰直给。',
      intentEn: 'Replaces cluttered map thumbnails with a clean progress track, gliding car marker, and arrival beacon.',
      useCasesZh: ['网约车实时活动条', '外卖骑手抵达提示', '接驳班车进站进度'],
      useCasesEn: ['Ride-hailing Live Activities', 'Courier arrival bars', 'Shuttle pickup trackers'],
      engineeringZh: ['车辆位置采用弹簧推进并计算剩余距离，终点双层脉冲环以相位偏移持续呼吸。'],
      engineeringEn: ['Spring-smoothed car position synchronizes ETA countdown and dual-ring radar pulse at pickup.'],
    },
    html: `
<div class="reb-card" id="rebCard">
  <div class="reb-top">
    <div class="reb-driver">
      <div class="reb-eta-title" id="rebEta">3 min away</div>
      <div class="reb-car-meta">Silver Model 3 · <span class="reb-plate mono">7XKA92</span></div>
    </div>
    <div class="reb-dist mono" id="rebDist">0.9 km</div>
  </div>
  <div class="reb-track-wrap" id="rebTrack">
    <div class="reb-line-bg"></div>
    <div class="reb-line-done" id="rebDone"></div>
    <div class="reb-car" id="rebCar">
      <svg viewBox="0 0 32 18" width="30" height="17">
        <rect x="1" y="4" width="30" height="11" rx="5" fill="var(--ink)" />
        <rect x="7" y="6" width="12" height="7" rx="2.5" fill="var(--card-bg)" opacity="0.72" />
        <circle cx="28" cy="6.5" r="1.4" fill="#fde047" />
        <circle cx="28" cy="12.5" r="1.4" fill="#fde047" />
      </svg>
    </div>
    <div class="reb-beacon">
      <span class="reb-pulse" id="rebPulse1"></span>
      <span class="reb-pulse" id="rebPulse2"></span>
      <span class="reb-pin"></span>
    </div>
  </div>
  <div class="reb-foot">
    <span>Pickup · Howard St Entrance</span>
    <span class="reb-state" id="rebState">En route</span>
  </div>
</div>`,
    css: `
.reb-card {
  width: 416px;
  border-radius: 26px;
  padding: 20px 22px 16px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 18px 36px rgba(15,23,42,0.09);
  cursor: ew-resize;
  touch-action: none;
}
[data-theme="dark"] .reb-card {
  box-shadow: 0 22px 46px rgba(0,0,0,0.52);
}
.reb-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 20px;
}
.reb-eta-title {
  font-size: 22px;
  font-weight: 750;
  letter-spacing: -0.025em;
  color: var(--ink);
}
.reb-car-meta {
  margin-top: 4px;
  font-size: 12px;
  color: var(--ink-2);
  display: flex;
  align-items: center;
  gap: 6px;
}
.reb-plate {
  font-size: 11px;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 6px;
  background: var(--card-surface);
  border: 1px solid var(--line-strong);
  color: var(--ink);
}
.reb-dist {
  font-size: 12px;
  font-weight: 700;
  padding: 5px 10px;
  border-radius: 99px;
  color: var(--accent);
  background: rgba(52,199,89,0.13);
}
.reb-track-wrap {
  position: relative;
  height: 36px;
  display: flex;
  align-items: center;
}
.reb-line-bg {
  position: absolute;
  left: 6px;
  right: 14px;
  height: 4px;
  border-radius: 99px;
  background: var(--line);
}
.reb-line-done {
  position: absolute;
  left: 6px;
  height: 4px;
  width: 50%;
  border-radius: 99px;
  background: linear-gradient(90deg, rgba(52,199,89,0.35), var(--accent));
}
.reb-car {
  position: absolute;
  left: 0;
  top: 50%;
  margin-top: -11px;
  width: 34px;
  height: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  filter: drop-shadow(0 5px 10px rgba(0,0,0,0.22));
  will-change: transform;
}
.reb-beacon {
  position: absolute;
  right: 4px;
  top: 50%;
  width: 22px;
  height: 22px;
  margin-top: -11px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.reb-pulse {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 2px solid var(--accent);
  pointer-events: none;
}
.reb-pin {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: var(--accent);
  border: 2.5px solid var(--card-bg);
  box-shadow: 0 0 10px var(--accent);
}
.reb-foot {
  margin-top: 12px;
  display: flex;
  justify-content: space-between;
  font-size: 11.5px;
  color: var(--ink-2);
}
.reb-state {
  font-weight: 700;
  color: var(--accent);
}
`,
    js: `
const card = document.getElementById('rebCard');
const track = document.getElementById('rebTrack');
const done = document.getElementById('rebDone');
const car = document.getElementById('rebCar');
const p1 = document.getElementById('rebPulse1');
const p2 = document.getElementById('rebPulse2');
const etaEl = document.getElementById('rebEta');
const distEl = document.getElementById('rebDist');
const stateEl = document.getElementById('rebState');
const idle = FORMA.createIdleController(card, 2300);

const posSp = new FORMA.Spring(0.55, { stiffness: 140, damping: 20 });

function setPos(clientX) {
  const r = track.getBoundingClientRect();
  posSp.set(FORMA.clamp((clientX - r.left) / (r.width - 28), 0.04, 0.98));
}

card.addEventListener('pointerdown', (e) => {
  idle.markInput();
  setPos(e.clientX);
});
card.addEventListener('pointermove', (e) => {
  if (e.buttons > 0) {
    idle.markInput();
    setPos(e.clientX);
  }
});

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const maxEta = Number(FORMA.params.maxEta) || 6;
  const rate = Number(FORMA.params.pulseRate) || 1;

  if (idle.idle) {
    const cycle = (t * 0.16) % 1;
    posSp.set(cycle < 0.86 ? 0.06 + (cycle / 0.86) * 0.92 : 0.98);
  }
  const u = FORMA.clamp(posSp.step(dt), 0.02, 0.99);
  const usableW = Math.max(100, track.clientWidth - 46);
  const x = u * usableW;

  car.style.transform = 'translateX(' + x.toFixed(1) + 'px)';
  done.style.width = (x + 14).toFixed(1) + 'px';

  const remMin = Math.max(0, Math.ceil((1 - u) * maxEta));
  const remKm = Math.max(0, (1 - u) * maxEta * 0.42);
  if (u > 0.95) {
    etaEl.textContent = 'Driver arrived';
    distEl.textContent = '0.0 km';
    stateEl.textContent = 'At pickup';
  } else {
    etaEl.textContent = remMin + ' min away';
    distEl.textContent = remKm.toFixed(1) + ' km';
    stateEl.textContent = remMin <= 1 ? 'Arriving now' : 'En route';
  }

  const ph1 = (t * 0.85 * rate) % 1;
  const ph2 = (t * 0.85 * rate + 0.5) % 1;
  p1.style.transform = 'scale(' + (0.65 + ph1 * 1.45).toFixed(3) + ')';
  p1.style.opacity = ((1 - ph1) * 0.78).toFixed(3);
  p2.style.transform = 'scale(' + (0.65 + ph2 * 1.45).toFixed(3) + ')';
  p2.style.opacity = ((1 - ph2) * 0.78).toFixed(3);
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
    summaryZh: '成人、儿童与房间三行步进选择卡，配备触觉按压按钮、数字滚动跃动与顶部总人数胶囊。',
    summaryEn: 'Clean Adults / Children / Rooms stepper card with spring press detents and rolling total guests badge.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '按钮强调色', labelEn: 'Stepper Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'maxRooms', labelZh: '房间上限', labelEn: 'Max Rooms', type: 'range', defaultValue: 6, min: 2, max: 9, step: 1 },
    ],
    designNotes: {
      intentZh: '让多人订房人数配置具备清脆的物理计数感，每次加减都联动顶部汇总胶囊轻微弹跳。',
      intentEn: 'Gives multi-guest booking steppers crisp mechanical detents and instant summary badge feedback.',
      useCasesZh: ['酒店与民宿预订弹层', '餐厅桌位人数选择', '家庭出行票务配置'],
      useCasesEn: ['Hotel booking sheets', 'Restaurant party selectors', 'Family ticket steppers'],
      engineeringZh: ['每项数值和汇总徽章独立挂载回弹 Spring，自动维护房间数与最低成人数约束。'],
      engineeringEn: ['Per-row value springs and summary badge spring maintain valid adult/room constraints seamlessly.'],
    },
    html: `
<div class="hgs-card" id="hgsCard">
  <div class="hgs-head">
    <span class="hgs-title">Guests &amp; Rooms</span>
    <span class="hgs-summary mono" id="hgsSummary">3 Guests · 1 Room</span>
  </div>
  <div class="hgs-rows">
    <div class="hgs-row" data-key="adults">
      <div><div class="hgs-lbl">Adults</div><div class="hgs-sub">Ages 13+</div></div>
      <div class="hgs-ctrl">
        <button class="hgs-btn" data-delta="-1">−</button>
        <span class="hgs-val mono" id="hgsValAdults">2</span>
        <button class="hgs-btn hgs-plus" data-delta="1">+</button>
      </div>
    </div>
    <div class="hgs-row" data-key="children">
      <div><div class="hgs-lbl">Children</div><div class="hgs-sub">Ages 2–12</div></div>
      <div class="hgs-ctrl">
        <button class="hgs-btn" data-delta="-1">−</button>
        <span class="hgs-val mono" id="hgsValChildren">1</span>
        <button class="hgs-btn hgs-plus" data-delta="1">+</button>
      </div>
    </div>
    <div class="hgs-row" data-key="rooms">
      <div><div class="hgs-lbl">Rooms</div><div class="hgs-sub">Suites available</div></div>
      <div class="hgs-ctrl">
        <button class="hgs-btn" data-delta="-1">−</button>
        <span class="hgs-val mono" id="hgsValRooms">1</span>
        <button class="hgs-btn hgs-plus" data-delta="1">+</button>
      </div>
    </div>
  </div>
</div>`,
    css: `
.hgs-card {
  width: 384px;
  border-radius: 26px;
  padding: 18px 20px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 18px 36px rgba(15,23,42,0.08);
}
[data-theme="dark"] .hgs-card {
  box-shadow: 0 22px 44px rgba(0,0,0,0.52);
}
.hgs-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}
.hgs-title {
  font-size: 16px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--ink);
}
.hgs-summary {
  font-size: 11.5px;
  font-weight: 700;
  padding: 5px 10px;
  border-radius: 99px;
  color: var(--accent);
  background: rgba(0,122,255,0.12);
  will-change: transform;
}
.hgs-rows {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.hgs-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 9px 12px;
  border-radius: 15px;
  background: var(--card-surface);
  border: 1px solid var(--line);
}
.hgs-lbl {
  font-size: 14px;
  font-weight: 650;
  color: var(--ink);
}
.hgs-sub {
  font-size: 11px;
  color: var(--ink-3);
}
.hgs-ctrl {
  display: flex;
  align-items: center;
  gap: 10px;
}
.hgs-btn {
  appearance: none;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 1px solid var(--line-strong);
  background: var(--card-bg);
  color: var(--ink);
  font-size: 17px;
  line-height: 1;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 130ms ease, opacity 160ms ease;
}
.hgs-btn:active { transform: scale(0.88); }
.hgs-btn.is-disabled { opacity: 0.34; pointer-events: none; }
.hgs-plus {
  border-color: var(--accent);
  color: var(--accent);
}
.hgs-val {
  min-width: 22px;
  text-align: center;
  font-size: 16px;
  font-weight: 700;
  color: var(--ink);
  display: inline-block;
  will-change: transform;
}
`,
    js: `
const card = document.getElementById('hgsCard');
const summary = document.getElementById('hgsSummary');
const idle = FORMA.createIdleController(card, 2300);

const state = { adults: 2, children: 1, rooms: 1 };
const els = {
  adults: document.getElementById('hgsValAdults'),
  children: document.getElementById('hgsValChildren'),
  rooms: document.getElementById('hgsValRooms'),
};
const springs = {
  adults: new FORMA.Spring(1, { stiffness: 360, damping: 16 }),
  children: new FORMA.Spring(1, { stiffness: 360, damping: 16 }),
  rooms: new FORMA.Spring(1, { stiffness: 360, damping: 16 }),
  sum: new FORMA.Spring(1, { stiffness: 340, damping: 16 }),
};

function render() {
  const maxRooms = Math.round(Number(FORMA.params.maxRooms) || 6);
  state.rooms = FORMA.clamp(state.rooms, 1, maxRooms);
  els.adults.textContent = String(state.adults);
  els.children.textContent = String(state.children);
  els.rooms.textContent = String(state.rooms);
  const guests = state.adults + state.children;
  summary.textContent = guests + (guests === 1 ? ' Guest · ' : ' Guests · ') + state.rooms + (state.rooms === 1 ? ' Room' : ' Rooms');

  card.querySelectorAll('.hgs-row').forEach((row) => {
    const k = row.dataset.key;
    const min = k === 'children' ? 0 : 1;
    const max = k === 'rooms' ? maxRooms : 8;
    row.querySelector('[data-delta="-1"]').classList.toggle('is-disabled', state[k] <= min);
    row.querySelector('[data-delta="1"]').classList.toggle('is-disabled', state[k] >= max);
  });
}

function stepKey(key, delta) {
  const maxRooms = Math.round(Number(FORMA.params.maxRooms) || 6);
  const min = key === 'children' ? 0 : 1;
  const max = key === 'rooms' ? maxRooms : 8;
  const next = FORMA.clamp(state[key] + delta, min, max);
  if (next === state[key]) return;
  state[key] = next;
  if (key === 'rooms' && state.adults < state.rooms) state.adults = state.rooms;
  springs[key].value = delta > 0 ? 1.32 : 0.76;
  springs[key].target = 1;
  springs.sum.value = 0.9;
  springs.sum.target = 1;
  springs.sum.impulse(3.0);
  render();
}

card.querySelectorAll('.hgs-row').forEach((row) => {
  const k = row.dataset.key;
  row.querySelectorAll('.hgs-btn').forEach((btn) => {
    btn.addEventListener('pointerdown', () => {
      idle.markInput();
      stepKey(k, Number(btn.dataset.delta));
    });
  });
});

FORMA.onUpdate(render);
render();

const demoMoves = [
  ['adults', 1], ['children', 1], ['rooms', 1],
  ['children', -1], ['adults', -1], ['rooms', -1],
];
let lastStep = -1;
FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const step = Math.floor(t / 1.45);
    if (step !== lastStep) {
      lastStep = step;
      const mv = demoMoves[step % demoMoves.length];
      stepKey(mv[0], mv[1]);
    }
  }
  els.adults.style.transform = 'scale(' + springs.adults.step(dt).toFixed(3) + ')';
  els.children.style.transform = 'scale(' + springs.children.step(dt).toFixed(3) + ')';
  els.rooms.style.transform = 'scale(' + springs.rooms.step(dt).toFixed(3) + ')';
  summary.style.transform = 'scale(' + springs.sum.step(dt).toFixed(3) + ')';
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
    summaryZh: '驾车、公交、步行与骑行四段式切钮，弹簧滑块切换并动态滚动路线耗时、里程与预计抵达时刻。',
    summaryEn: 'Drive / Transit / Walk / Bike pill switcher dynamically updating route ETA, distance, and traffic bar.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '激活高亮色', labelEn: 'Active Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'distanceKm', labelZh: '路线距离', labelEn: 'Distance (km)', type: 'range', defaultValue: 6.4, min: 2, max: 18, step: 0.4, unit: 'km' },
    ],
    designNotes: {
      intentZh: '在地图规划底部卡片中，让出行方式切换与时间成本评估在一秒内完成直觉对比。',
      intentEn: 'Pairs a spring-gliding mode selector with live ETA, distance, and eco-impact comparison.',
      useCasesZh: ['地图路线规划顶栏', '通勤时间对比微件', '差旅交通推荐卡'],
      useCasesEn: ['Maps route sheets', 'Commute comparison widgets', 'Mobility planners'],
      engineeringZh: ['同一 Spring 控制滑块水平位移，独立数值 Spring 平滑过渡 ETA 分钟与进度比例条。'],
      engineeringEn: ['Dual Springs coordinate active pill glide and smooth numeric ETA transitions across modes.'],
    },
    html: `
<div class="rms-card" id="rmsCard">
  <div class="rms-tabs" id="rmsTabs">
    <div class="rms-pill" id="rmsPill"></div>
    <button class="rms-tab is-active" data-i="0"><span>🚗</span>Drive</button>
    <button class="rms-tab" data-i="1"><span>🚇</span>Transit</button>
    <button class="rms-tab" data-i="2"><span>🚶</span>Walk</button>
    <button class="rms-tab" data-i="3"><span>🚲</span>Bike</button>
  </div>
  <div class="rms-body">
    <div class="rms-left">
      <div class="rms-eta"><span class="mono" id="rmsMin">14</span><span class="rms-u">min</span></div>
      <div class="rms-sub" id="rmsMeta">6.4 km · Light traffic via Market St</div>
    </div>
    <div class="rms-badge mono" id="rmsArrive">ARR 09:42</div>
  </div>
  <div class="rms-bar"><div class="rms-bar-fill" id="rmsBarFill"></div></div>
</div>`,
    css: `
.rms-card {
  width: 422px;
  border-radius: 26px;
  padding: 16px 18px 18px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 18px 36px rgba(15,23,42,0.09);
}
[data-theme="dark"] .rms-card {
  box-shadow: 0 22px 46px rgba(0,0,0,0.52);
}
.rms-tabs {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 4px;
  padding: 4px;
  border-radius: 16px;
  background: var(--card-surface);
  border: 1px solid var(--line);
  margin-bottom: 16px;
}
.rms-pill {
  position: absolute;
  top: 4px;
  left: 4px;
  height: calc(100% - 8px);
  border-radius: 12px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 6px 14px rgba(15,23,42,0.1);
  pointer-events: none;
  will-change: transform;
}
[data-theme="dark"] .rms-pill {
  background: #27272d;
  border-color: rgba(255,255,255,0.14);
}
.rms-tab {
  position: relative;
  z-index: 2;
  appearance: none;
  border: none;
  background: transparent;
  padding: 9px 6px;
  border-radius: 12px;
  font-size: 12.5px;
  font-weight: 650;
  color: var(--ink-2);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  cursor: pointer;
}
.rms-tab.is-active { color: var(--ink); }
.rms-body {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 12px;
}
.rms-eta {
  display: flex;
  align-items: baseline;
  gap: 4px;
  font-size: 34px;
  font-weight: 750;
  line-height: 1;
  letter-spacing: -0.03em;
  color: var(--ink);
}
.rms-u {
  font-size: 14px;
  font-weight: 600;
  color: var(--ink-2);
}
.rms-sub {
  margin-top: 5px;
  font-size: 12px;
  color: var(--ink-2);
}
.rms-badge {
  font-size: 11px;
  font-weight: 700;
  padding: 5px 10px;
  border-radius: 99px;
  color: var(--accent);
  background: rgba(0,122,255,0.12);
}
.rms-bar {
  height: 7px;
  border-radius: 99px;
  background: var(--card-surface);
  overflow: hidden;
}
.rms-bar-fill {
  height: 100%;
  width: 28%;
  border-radius: 99px;
  background: var(--accent);
}
`,
    js: `
const card = document.getElementById('rmsCard');
const tabsWrap = document.getElementById('rmsTabs');
const pill = document.getElementById('rmsPill');
const tabs = Array.from(tabsWrap.querySelectorAll('.rms-tab'));
const minEl = document.getElementById('rmsMin');
const metaEl = document.getElementById('rmsMeta');
const arrEl = document.getElementById('rmsArrive');
const fillEl = document.getElementById('rmsBarFill');
const idle = FORMA.createIdleController(card, 2300);

const modes = [
  { speedKmh: 28, note: 'Light traffic via Market St', color: '#007aff' },
  { speedKmh: 16, note: 'Muni Metro · 1 transfer', color: '#af52de' },
  { speedKmh: 5.0, note: 'Flat waterfront promenade', color: '#34c759' },
  { speedKmh: 19, note: 'Protected bike lane · +24m', color: '#ff9500' },
];

let active = 0;
const tabSp = new FORMA.Spring(0, { stiffness: 310, damping: 24 });
const minSp = new FORMA.Spring(14, { stiffness: 200, damping: 22 });

function selectMode(i) {
  active = i;
  tabSp.set(i);
  tabs.forEach((b, idx) => b.classList.toggle('is-active', idx === i));
  const km = Number(FORMA.params.distanceKm) || 6.4;
  const mins = Math.max(2, Math.round((km / modes[i].speedKmh) * 60));
  minSp.set(mins);
  metaEl.textContent = km.toFixed(1) + ' km · ' + modes[i].note;
  const totalM = 9 * 60 + 28 + mins;
  const hh = Math.floor(totalM / 60) % 24;
  const mm = totalM % 60;
  arrEl.textContent = 'ARR ' + String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0');
  const col = i === 0 ? (FORMA.params.accent || modes[0].color) : modes[i].color;
  fillEl.style.background = col;
  arrEl.style.color = col;
}

tabs.forEach((b, i) => {
  b.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    idle.markInput();
    selectMode(i);
  });
});

card.addEventListener('pointerdown', () => {
  idle.markInput();
  selectMode((active + 1) % 4);
});

FORMA.onUpdate(() => selectMode(active));
selectMode(0);

let lastStep = -1;
FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const step = Math.floor((t + 0.95) / 1.4);
    if (step !== lastStep) {
      lastStep = step;
      selectMode(step % 4);
    }
  }
  const x = tabSp.step(dt);
  const mins = minSp.step(dt);
  const bw = (tabsWrap.clientWidth - 8 - 12) / 4;
  pill.style.width = bw.toFixed(1) + 'px';
  pill.style.transform = 'translateX(' + (x * (bw + 4)).toFixed(2) + 'px)';
  minEl.textContent = String(Math.max(1, Math.round(mins)));
  const km = Number(FORMA.params.distanceKm) || 6.4;
  const walkMax = (km / 5) * 60;
  fillEl.style.width = FORMA.clamp((mins / walkMax) * 100, 12, 100).toFixed(1) + '%';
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
    summaryZh: '每日万步冲刺胶囊条，步数数字流畅滚动推进，突破目标瞬间触发星芒里程碑爆发。',
    summaryEn: 'Step counter pill filling smoothly toward 10,000 with radial milestone sparkle burst.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '能量进度色', labelEn: 'Step Accent', type: 'color', defaultValue: '#ff2d55' },
      { key: 'goal', labelZh: '每日步数目标', labelEn: 'Daily Goal', type: 'range', defaultValue: 10000, min: 4000, max: 16000, step: 1000 },
    ],
    designNotes: {
      intentZh: '延续 Apple Fitness 活力运动基因，用冲刺填充与达标星花把日常健走转化为即时成就感。',
      intentEn: 'Channels Apple Fitness energy with spring step progression and celebratory 10k sparkles.',
      useCasesZh: ['健康仪表盘步数胶囊', '运动锁屏小组件', '企业健走打卡进度'],
      useCasesEn: ['Health dashboard step pills', 'Fitness lock-screen widgets', 'Daily walk challenges'],
      engineeringZh: ['步数弹簧与粒子扩散弹簧分离控制，点击胶囊可模拟 +1,800 步冲刺演示。'],
      engineeringEn: ['Decoupled step and sparkle springs allow click-to-sprint bursts across the goal threshold.'],
    },
    html: `
<div class="sgp-card" id="sgpCard">
  <div class="sgp-burst" id="sgpBurst"></div>
  <div class="sgp-top">
    <div class="sgp-ico" id="sgpIco">👟</div>
    <div class="sgp-mid">
      <div class="sgp-kicker">DAILY STEPS</div>
      <div class="sgp-val"><span class="mono" id="sgpVal">7,840</span><span class="sgp-goal mono" id="sgpGoal">/ 10,000</span></div>
    </div>
    <div class="sgp-pct mono" id="sgpPct">78%</div>
  </div>
  <div class="sgp-track">
    <div class="sgp-fill" id="sgpFill"></div>
  </div>
  <div class="sgp-foot">
    <span id="sgpMsg">Tap to sprint +1,800 steps</span>
    <span class="mono" id="sgpKcal">342 kcal</span>
  </div>
</div>`,
    css: `
.sgp-card {
  position: relative;
  width: 404px;
  border-radius: 28px;
  padding: 18px 22px 16px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 18px 36px rgba(15,23,42,0.09);
  cursor: pointer;
}
[data-theme="dark"] .sgp-card {
  box-shadow: 0 22px 46px rgba(0,0,0,0.52);
}
.sgp-burst {
  position: absolute;
  right: 44px;
  top: 38px;
  pointer-events: none;
}
.sgp-star {
  position: absolute;
  width: 7px;
  height: 7px;
  background: var(--accent);
  clip-path: polygon(50% 0%, 64% 36%, 100% 50%, 64% 64%, 50% 100%, 36% 64%, 0% 50%, 36% 36%);
}
.sgp-top {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
}
.sgp-ico {
  width: 44px;
  height: 44px;
  border-radius: 15px;
  background: rgba(255,45,85,0.12);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  will-change: transform;
}
.sgp-mid { flex: 1; }
.sgp-kicker {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.09em;
  color: var(--ink-3);
}
.sgp-val {
  display: flex;
  align-items: baseline;
  gap: 5px;
  font-size: 24px;
  font-weight: 750;
  letter-spacing: -0.03em;
  color: var(--ink);
}
.sgp-goal {
  font-size: 12px;
  font-weight: 600;
  color: var(--ink-3);
}
.sgp-pct {
  padding: 5px 10px;
  border-radius: 99px;
  font-size: 12px;
  font-weight: 750;
  color: var(--accent);
  background: rgba(255,45,85,0.12);
  will-change: transform;
}
.sgp-track {
  height: 12px;
  border-radius: 99px;
  background: var(--card-surface);
  overflow: hidden;
  border: 1px solid var(--line);
}
.sgp-fill {
  height: 100%;
  width: 78%;
  border-radius: 99px;
  background: linear-gradient(90deg, var(--accent), #ff9500);
}
.sgp-foot {
  margin-top: 10px;
  display: flex;
  justify-content: space-between;
  font-size: 11.5px;
  color: var(--ink-2);
}
`,
    js: `
const card = document.getElementById('sgpCard');
const ico = document.getElementById('sgpIco');
const valEl = document.getElementById('sgpVal');
const goalEl = document.getElementById('sgpGoal');
const pctEl = document.getElementById('sgpPct');
const fillEl = document.getElementById('sgpFill');
const msgEl = document.getElementById('sgpMsg');
const kcalEl = document.getElementById('sgpKcal');
const burstWrap = document.getElementById('sgpBurst');
const idle = FORMA.createIdleController(card, 2300);

const stars = [];
for (let i = 0; i < 10; i++) {
  const el = document.createElement('div');
  el.className = 'sgp-star';
  burstWrap.appendChild(el);
  stars.push({ el, angle: (i / 10) * Math.PI * 2, dist: 24 + (i % 3) * 11 });
}

const stepSp = new FORMA.Spring(6400, { stiffness: 150, damping: 20 });
const pctSp = new FORMA.Spring(1, { stiffness: 340, damping: 14 });
let sparkleP = 1;
let hitGoal = false;

card.addEventListener('pointerdown', () => {
  idle.markInput();
  const goal = Number(FORMA.params.goal) || 10000;
  const next = stepSp.target >= goal ? Math.round(goal * 0.42) : Math.min(goal + 240, stepSp.target + 1800);
  stepSp.set(next);
});

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const goal = Number(FORMA.params.goal) || 10000;
  goalEl.textContent = '/ ' + goal.toLocaleString('en-US');

  if (idle.idle) {
    const ph = (t % 5.0) / 5.0;
    if (ph < 0.25) stepSp.set(goal * 0.56);
    else if (ph < 0.52) stepSp.set(goal * 0.84);
    else if (ph < 0.84) stepSp.set(goal * 1.02);
    else stepSp.set(goal * 0.44);
  }

  const steps = Math.max(0, stepSp.step(dt));
  const ratio = FORMA.clamp(steps / goal, 0, 1);
  const reached = steps >= goal * 0.995;

  if (reached && !hitGoal) {
    sparkleP = 0;
    pctSp.value = 0.78;
    pctSp.target = 1;
    pctSp.impulse(4.8);
  }
  hitGoal = reached;

  sparkleP = Math.min(1, sparkleP + dt * 1.6);
  const ps = pctSp.step(dt);

  valEl.textContent = Math.round(steps).toLocaleString('en-US');
  pctEl.textContent = Math.round((steps / goal) * 100) + '%';
  pctEl.style.transform = 'scale(' + ps.toFixed(3) + ')';
  fillEl.style.width = (ratio * 100).toFixed(2) + '%';
  kcalEl.textContent = Math.round(steps * 0.043) + ' kcal';
  msgEl.textContent = reached ? 'Goal reached! Keep the streak alive' : (Math.max(0, Math.round(goal - steps)).toLocaleString('en-US') + ' steps to daily goal');
  ico.style.transform = 'translateY(' + (Math.sin(t * 5) * (reached ? 2.5 : 1.2)).toFixed(1) + 'px)';

  for (let i = 0; i < stars.length; i++) {
    const s = stars[i];
    const r = sparkleP * s.dist;
    s.el.style.transform = 'translate(' + (Math.cos(s.angle) * r).toFixed(1) + 'px,' + (Math.sin(s.angle) * r).toFixed(1) + 'px) scale(' + (1 - sparkleP * 0.7).toFixed(2) + ') rotate(' + (sparkleP * 90).toFixed(0) + 'deg)';
    s.el.style.opacity = sparkleP < 1 ? (1 - sparkleP).toFixed(3) : '0';
  }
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
    summaryZh: '高对比度暗黑 HIIT 间歇训练计时条，在 WORK 30s 与 REST 15s 之间色彩切换并伴随回合脉冲。',
    summaryEn: 'High-contrast WORK 30s / REST 15s HIIT timer bar with round pips, pulse beacon, and phase toggle.',
    tags: ['微交互', '暗黑质感', '暗色模式', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'workSec', labelZh: '训练时长(秒)', labelEn: 'Work Sec', type: 'range', defaultValue: 30, min: 15, max: 60, step: 5 },
      { key: 'restSec', labelZh: '休息时长(秒)', labelEn: 'Rest Sec', type: 'range', defaultValue: 15, min: 5, max: 30, step: 5 },
      { key: 'rounds', labelZh: '总回合数', labelEn: 'Total Rounds', type: 'range', defaultValue: 6, min: 3, max: 10, step: 1 },
    ],
    designNotes: {
      intentZh: '高强度训练时用户余光扫屏，需要大号等宽倒计时与强烈暖橙/冷青阶段区分。',
      intentEn: 'Designed for peripheral legibility during intense intervals with vivid coral-vs-emerald phase contrast.',
      useCasesZh: ['HIIT / Tabata 训练计时器', '健身房电视看板条', 'Apple Watch 训练副屏'],
      useCasesEn: ['HIIT / Tabata timers', 'Gym display headers', 'Fitness companion overlays'],
      engineeringZh: ['在平滑倒计时主循环中切换训练/休息态并施加回合圆点弹簧脉冲。'],
      engineeringEn: ['Runs continuous phase countdown with instant click-to-skip and spring badge pulse on transitions.'],
    },
    html: `
<div class="hiit-card" id="hiitCard">
  <div class="hiit-top">
    <div class="hiit-phase-pill" id="hiitPill"><span class="hiit-dot" id="hiitDot"></span><span id="hiitPhase">WORK</span></div>
    <div class="hiit-rounds" id="hiitRounds"></div>
    <div class="hiit-round-txt mono" id="hiitRoundTxt">R3 / 6</div>
  </div>
  <div class="hiit-main">
    <div class="hiit-time mono" id="hiitTime">00:24</div>
    <div class="hiit-next">
      <span class="hiit-next-lbl">UP NEXT</span>
      <span class="hiit-next-val" id="hiitNext">REST · 15s</span>
    </div>
  </div>
  <div class="hiit-track">
    <div class="hiit-fill" id="hiitFill"></div>
  </div>
</div>`,
    css: `
.hiit-card {
  width: 422px;
  border-radius: 26px;
  padding: 18px 22px 20px;
  background: linear-gradient(160deg, #17171c, #0a0a0d);
  border: 1px solid rgba(255,255,255,0.12);
  box-shadow: 0 24px 48px rgba(0,0,0,0.55);
  cursor: pointer;
}
[data-theme="light"] .hiit-card {
  background: #ffffff;
  border-color: rgba(0,0,0,0.09);
  box-shadow: 0 18px 36px rgba(15,23,42,0.1);
}
.hiit-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}
.hiit-phase-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5px 12px;
  border-radius: 99px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.1em;
  background: rgba(255,95,46,0.18);
  color: #ff6b3d;
  will-change: transform;
}
.hiit-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: currentColor;
  box-shadow: 0 0 10px currentColor;
}
.hiit-rounds {
  display: flex;
  gap: 5px;
}
.hiit-pip {
  width: 14px;
  height: 5px;
  border-radius: 99px;
  background: rgba(255,255,255,0.15);
  transition: background-color 200ms ease, transform 200ms ease;
}
[data-theme="light"] .hiit-pip {
  background: rgba(15,23,42,0.12);
}
.hiit-pip.is-done { background: #30d158; }
.hiit-pip.is-now { background: #ff6b3d; transform: scaleY(1.3); }
.hiit-round-txt {
  font-size: 11px;
  font-weight: 700;
  color: var(--ink-2);
}
.hiit-main {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 14px;
}
.hiit-time {
  font-size: 46px;
  font-weight: 750;
  line-height: 1;
  letter-spacing: -0.04em;
  color: var(--ink);
}
.hiit-next {
  text-align: right;
}
.hiit-next-lbl {
  display: block;
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.09em;
  color: var(--ink-3);
}
.hiit-next-val {
  font-size: 13px;
  font-weight: 650;
  color: var(--ink-2);
}
.hiit-track {
  height: 12px;
  border-radius: 99px;
  background: rgba(255,255,255,0.09);
  overflow: hidden;
}
[data-theme="light"] .hiit-track {
  background: #e5e7eb;
}
.hiit-fill {
  height: 100%;
  width: 78%;
  border-radius: 99px;
  background: linear-gradient(90deg, #ff453a, #ff9f0a);
}
`,
    js: `
const card = document.getElementById('hiitCard');
const pill = document.getElementById('hiitPill');
const phaseEl = document.getElementById('hiitPhase');
const roundsWrap = document.getElementById('hiitRounds');
const roundTxt = document.getElementById('hiitRoundTxt');
const timeEl = document.getElementById('hiitTime');
const nextEl = document.getElementById('hiitNext');
const fillEl = document.getElementById('hiitFill');
const idle = FORMA.createIdleController(card, 2200);

let isWork = true;
let round = 3;
let rem = 24;
const pillSp = new FORMA.Spring(1, { stiffness: 320, damping: 16 });
const fillSp = new FORMA.Spring(0.8, { stiffness: 160, damping: 22 });

function buildPips() {
  const total = Math.round(Number(FORMA.params.rounds) || 6);
  roundsWrap.innerHTML = '';
  for (let i = 1; i <= total; i++) {
    const p = document.createElement('span');
    p.className = 'hiit-pip' + (i < round ? ' is-done' : i === round ? ' is-now' : '');
    roundsWrap.appendChild(p);
  }
  roundTxt.textContent = 'R' + round + ' / ' + total;
}

function switchPhase() {
  const total = Math.round(Number(FORMA.params.rounds) || 6);
  const workSec = Number(FORMA.params.workSec) || 30;
  const restSec = Number(FORMA.params.restSec) || 15;
  isWork = !isWork;
  if (isWork) round = (round % total) + 1;
  rem = isWork ? workSec : restSec;
  pillSp.value = 0.82;
  pillSp.target = 1;
  pillSp.impulse(4.2);
  buildPips();
}

card.addEventListener('pointerdown', () => {
  idle.markInput();
  switchPhase();
});

FORMA.onUpdate(buildPips);
buildPips();

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const workSec = Number(FORMA.params.workSec) || 30;
  const restSec = Number(FORMA.params.restSec) || 15;
  const dur = isWork ? workSec : restSec;

  const rate = idle.idle ? 6.5 : 3.2;
  rem -= dt * rate;
  if (rem <= 0) switchPhase();

  const ratio = FORMA.clamp(rem / dur, 0, 1);
  fillSp.set(ratio);
  const fp = FORMA.clamp(fillSp.step(dt), 0, 1);
  const ps = pillSp.step(dt);

  const secs = Math.max(0, Math.ceil(rem));
  timeEl.textContent = '00:' + String(secs).padStart(2, '0');
  phaseEl.textContent = isWork ? 'WORK ' + workSec + 'S' : 'REST ' + restSec + 'S';
  nextEl.textContent = isWork ? ('REST · ' + restSec + 's') : ('WORK · ' + workSec + 's');

  const workCol = '#ff6b3d';
  const restCol = '#30d158';
  pill.style.color = isWork ? workCol : restCol;
  pill.style.background = isWork ? 'rgba(255,107,61,0.18)' : 'rgba(48,209,88,0.18)';
  const pulse = 1 + Math.sin(t * (isWork ? 8 : 3.5)) * 0.03;
  pill.style.transform = 'scale(' + (ps * pulse).toFixed(3) + ')';

  fillEl.style.width = (fp * 100).toFixed(2) + '%';
  fillEl.style.background = isWork
    ? 'linear-gradient(90deg, #ff453a, #ff9f0a)'
    : 'linear-gradient(90deg, #0ea5e9, #30d158)';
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
    summaryZh: '圆形双轴水平姿态仪，液态光球在 2D 弹簧下随倾角浮动，归零 0°, 0° 时触发苹果绿锁定光环。',
    summaryEn: 'Circular dual-axis balance instrument snapping Apple-green with halo lock when centered at 0°, 0°.',
    tags: ['微交互', '暗黑质感', '暗色模式', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '归零锁定色', labelEn: 'Level Lock Color', type: 'color', defaultValue: '#30d158' },
      { key: 'tolerance', labelZh: '锁定容差(°)', labelEn: 'Snap Tolerance', type: 'range', defaultValue: 1.8, min: 0.8, max: 4.0, step: 0.2 },
      { key: 'damping', labelZh: '气泡阻尼', labelEn: 'Bubble Damping', type: 'range', defaultValue: 16, min: 8, max: 28, step: 2 },
    ],
    designNotes: {
      intentZh: '借鉴 Apple Measure 水平仪与精密陀螺准星，在接近零点时提供磁吸锁定与色彩回馈。',
      intentEn: 'Emulates Apple Measure spirit-level optics with magnetic dead-center snap and dual-axis readout.',
      useCasesZh: ['相机水平姿态校准', '坐姿与脊柱平衡监测', '摄影云台调平控件'],
      useCasesEn: ['Camera level reticles', 'Posture balance monitors', 'Gimbal calibration UI'],
      engineeringZh: ['双轴 X/Y Spring 计算相对圆心极径，进入容差区触发磁吸归零与中心外环扩散。'],
      engineeringEn: ['Dual X/Y Springs apply magnetic zero attraction and expand a green confirmation halo inside tolerance.'],
    },
    html: `
<div class="pbd-wrap" id="pbdWrap">
  <div class="pbd-scope" id="pbdScope">
    <div class="pbd-ring r1"></div>
    <div class="pbd-ring r2"></div>
    <div class="pbd-cross-h"></div>
    <div class="pbd-cross-v"></div>
    <div class="pbd-target" id="pbdTarget"></div>
    <div class="pbd-bubble" id="pbdBubble"></div>
  </div>
  <div class="pbd-side">
    <div class="pbd-badge" id="pbdBadge">LEVEL LOCKED</div>
    <div class="pbd-deg mono" id="pbdDeg">0.0°, 0.0°</div>
    <div class="pbd-sub">Move pointer across reticle to tilt dual-axis horizon.</div>
  </div>
</div>`,
    css: `
.pbd-wrap {
  width: 396px;
  border-radius: 28px;
  padding: 18px 22px;
  background: linear-gradient(155deg, #15161c, #090a0e);
  border: 1px solid rgba(255,255,255,0.12);
  box-shadow: 0 24px 48px rgba(0,0,0,0.56);
  display: flex;
  align-items: center;
  gap: 22px;
  cursor: crosshair;
  touch-action: none;
}
[data-theme="light"] .pbd-wrap {
  background: #ffffff;
  border-color: rgba(0,0,0,0.09);
  box-shadow: 0 18px 36px rgba(15,23,42,0.1);
}
.pbd-scope {
  position: relative;
  width: 174px;
  height: 174px;
  flex-shrink: 0;
  border-radius: 50%;
  background: radial-gradient(circle at 50% 45%, rgba(255,255,255,0.06), rgba(0,0,0,0.35));
  border: 1.5px solid rgba(255,255,255,0.16);
  box-shadow: inset 0 6px 20px rgba(0,0,0,0.5);
  overflow: hidden;
}
[data-theme="light"] .pbd-scope {
  background: radial-gradient(circle at 50% 45%, #ffffff, #e8ecf2);
  border-color: rgba(15,23,42,0.15);
  box-shadow: inset 0 4px 14px rgba(15,23,42,0.09);
}
.pbd-ring {
  position: absolute;
  left: 50%;
  top: 50%;
  border-radius: 50%;
  border: 1px solid var(--line-strong);
  transform: translate(-50%, -50%);
}
.pbd-ring.r1 { width: 112px; height: 112px; }
.pbd-ring.r2 { width: 52px; height: 52px; }
.pbd-cross-h, .pbd-cross-v {
  position: absolute;
  background: var(--line);
}
.pbd-cross-h { left: 12px; right: 12px; top: 50%; height: 1px; }
.pbd-cross-v { top: 12px; bottom: 12px; left: 50%; width: 1px; }
.pbd-target {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 34px;
  height: 34px;
  margin: -17px 0 0 -17px;
  border-radius: 50%;
  border: 2px solid var(--line-strong);
  transition: border-color 180ms ease, box-shadow 180ms ease;
}
.pbd-target.is-level {
  border-color: var(--accent);
  box-shadow: 0 0 18px var(--accent);
}
.pbd-bubble {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 24px;
  height: 24px;
  margin: -12px 0 0 -12px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #ffffff, #38bdf8 60%, #0284c7 100%);
  box-shadow: 0 0 16px rgba(56,189,248,0.55);
  will-change: transform;
  transition: background 180ms ease, box-shadow 180ms ease;
}
.pbd-bubble.is-level {
  background: radial-gradient(circle at 35% 30%, #dcfce7, var(--accent) 60%, #15803d 100%);
  box-shadow: 0 0 22px var(--accent);
}
.pbd-side {
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.pbd-badge {
  width: fit-content;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.09em;
  padding: 4px 10px;
  border-radius: 99px;
  background: rgba(48,209,88,0.16);
  color: var(--accent);
}
.pbd-deg {
  font-size: 22px;
  font-weight: 750;
  letter-spacing: -0.02em;
  color: var(--ink);
}
.pbd-sub {
  font-size: 11.5px;
  line-height: 1.4;
  color: var(--ink-2);
}
`,
    js: `
const wrap = document.getElementById('pbdWrap');
const scope = document.getElementById('pbdScope');
const bubble = document.getElementById('pbdBubble');
const target = document.getElementById('pbdTarget');
const badge = document.getElementById('pbdBadge');
const degEl = document.getElementById('pbdDeg');
const idle = FORMA.createIdleController(wrap, 2200);

const xSp = new FORMA.Spring(0, { stiffness: 150, damping: 16 });
const ySp = new FORMA.Spring(0, { stiffness: 150, damping: 16 });

FORMA.onUpdate(() => {
  const d = Number(FORMA.params.damping) || 16;
  xSp.damping = d;
  ySp.damping = d;
});

function aim(e) {
  const r = scope.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;
  let dx = (e.clientX - cx) / (r.width * 0.42);
  let dy = (e.clientY - cy) / (r.height * 0.42);
  const mag = Math.hypot(dx, dy);
  if (mag > 1) { dx /= mag; dy /= mag; }
  xSp.set(dx * 15);
  ySp.set(dy * 15);
}

wrap.addEventListener('pointerdown', (e) => { idle.markInput(); aim(e); });
wrap.addEventListener('pointermove', (e) => {
  if (e.buttons > 0 || e.pointerType === 'mouse') {
    idle.markInput();
    aim(e);
  }
});
wrap.addEventListener('pointerleave', () => {
  xSp.set(0);
  ySp.set(0);
});

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const tol = Number(FORMA.params.tolerance) || 1.8;

  if (idle.idle) {
    const ph = (t % 4.8) / 4.8;
    if (ph < 0.62) {
      const env = Math.sin((ph / 0.62) * Math.PI);
      xSp.set(Math.cos(t * 2.1) * 10 * env);
      ySp.set(Math.sin(t * 1.6) * 8 * env);
    } else {
      xSp.set(0);
      ySp.set(0);
    }
  }

  let dx = xSp.step(dt);
  let dy = ySp.step(dt);
  const dist = Math.hypot(dx, dy);
  const level = dist <= tol;
  if (level) {
    dx *= 0.25;
    dy *= 0.25;
  }

  const px = (dx / 15) * 58;
  const py = (dy / 15) * 58;
  bubble.style.transform = 'translate(' + px.toFixed(2) + 'px,' + py.toFixed(2) + 'px) scale(' + (level ? 1.12 : 1).toFixed(3) + ')';
  bubble.classList.toggle('is-level', level);
  target.classList.toggle('is-level', level);

  degEl.textContent = (level ? '0.0°, 0.0°' : (dx.toFixed(1) + '°, ' + dy.toFixed(1) + '°'));
  badge.textContent = level ? 'LEVEL LOCKED' : 'ADJUST TILT';
  badge.style.color = level ? (FORMA.params.accent || '#30d158') : '#38bdf8';
  badge.style.background = level ? 'rgba(48,209,88,0.16)' : 'rgba(56,189,248,0.16)';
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
    summaryZh: '暗夜半圆形恢复就绪度仪表盘，光谱弧线平滑扫动至 88 / Optimal 并联动 HRV 与静息心率。',
    summaryEn: 'Semi-circular recovery readiness gauge sweeping smoothly to 88 / Optimal with live HRV metrics.',
    tags: ['微交互', '暗黑质感', '暗色模式', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '主弧光色', labelEn: 'Arc Accent', type: 'color', defaultValue: '#30d158' },
      { key: 'score', labelZh: '就绪分数', labelEn: 'Readiness Score', type: 'range', defaultValue: 88, min: 25, max: 100, step: 1 },
    ],
    designNotes: {
      intentZh: '以极简半圆仪表盘呈现晨间体能就绪分，通过渐变弧与发光端点传达身体恢复状态。',
      intentEn: 'Presents morning physical readiness in a dark semi-arc gauge with glowing tip and HRV context.',
      useCasesZh: ['穿戴设备体能恢复卡', 'VO2 Max 与 HRV 汇总', '运动负荷建议面板'],
      useCasesEn: ['Wearable readiness cards', 'VO2 Max & HRV dashboards', 'Training load advisories'],
      engineeringZh: ['半圆路径 stroke-dashoffset 与端点三角函数坐标由单一分数 Spring 精确同步。'],
      engineeringEn: ['One score Spring synchronizes semi-arc dashoffset, glowing tip coordinates, and tier badge.'],
    },
    html: `
<div class="vra-card" id="vraCard">
  <div class="vra-top">
    <span class="vra-kicker">RECOVERY READINESS</span>
    <span class="vra-tier" id="vraTier">Optimal</span>
  </div>
  <div class="vra-gauge" id="vraGauge">
    <svg viewBox="0 0 280 154" width="280" height="154">
      <defs>
        <linearGradient id="vraGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#ff9f0a" />
          <stop offset="52%" stop-color="#38bdf8" />
          <stop offset="100%" stop-color="var(--accent)" />
        </linearGradient>
      </defs>
      <path d="M 30 136 A 110 110 0 0 1 250 136" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="14" stroke-linecap="round" id="vraTrack" />
      <path id="vraArc" d="M 30 136 A 110 110 0 0 1 250 136" fill="none" stroke="url(#vraGrad)" stroke-width="14" stroke-linecap="round" stroke-dasharray="345.6" stroke-dashoffset="42" />
      <circle id="vraGlow" cx="235" cy="86" r="11" fill="var(--accent)" opacity="0.28" />
      <circle id="vraDot" cx="235" cy="86" r="6" fill="#ffffff" />
    </svg>
    <div class="vra-center">
      <span class="vra-num mono" id="vraNum">88</span>
      <span class="vra-sub">OUT OF 100</span>
    </div>
  </div>
  <div class="vra-stats mono">
    <div><span>HRV</span><strong id="vraHrv">74 ms</strong></div>
    <div><span>RHR</span><strong id="vraRhr">51 bpm</strong></div>
    <div><span>VO2 MAX</span><strong>52.4</strong></div>
  </div>
</div>`,
    css: `
.vra-card {
  width: 368px;
  border-radius: 28px;
  padding: 16px 22px 16px;
  background: linear-gradient(165deg, #16181f, #0a0b0f);
  border: 1px solid rgba(255,255,255,0.12);
  box-shadow: 0 24px 48px rgba(0,0,0,0.55);
  cursor: ew-resize;
  touch-action: none;
}
[data-theme="light"] .vra-card {
  background: #ffffff;
  border-color: rgba(0,0,0,0.09);
  box-shadow: 0 18px 36px rgba(15,23,42,0.1);
}
.vra-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.vra-kicker {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--ink-3);
}
.vra-tier {
  font-size: 11px;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 99px;
  background: rgba(48,209,88,0.16);
  color: var(--accent);
}
.vra-gauge {
  position: relative;
  display: flex;
  justify-content: center;
  margin-top: 2px;
}
.vra-center {
  position: absolute;
  bottom: 16px;
  left: 0;
  right: 0;
  text-align: center;
  pointer-events: none;
}
.vra-num {
  display: block;
  font-size: 46px;
  font-weight: 750;
  line-height: 1;
  letter-spacing: -0.04em;
  color: var(--ink);
}
.vra-sub {
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.11em;
  color: var(--ink-3);
}
.vra-stats {
  margin-top: 4px;
  padding-top: 10px;
  border-top: 1px solid var(--line);
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  text-align: center;
}
.vra-stats span {
  display: block;
  font-size: 9px;
  color: var(--ink-3);
  letter-spacing: 0.08em;
}
.vra-stats strong {
  font-size: 13px;
  color: var(--ink);
}
`,
    js: `
const card = document.getElementById('vraCard');
const gauge = document.getElementById('vraGauge');
const track = document.getElementById('vraTrack');
const arc = document.getElementById('vraArc');
const glow = document.getElementById('vraGlow');
const dot = document.getElementById('vraDot');
const numEl = document.getElementById('vraNum');
const tierEl = document.getElementById('vraTier');
const hrvEl = document.getElementById('vraHrv');
const rhrEl = document.getElementById('vraRhr');
const idle = FORMA.createIdleController(card, 2300);

const ARC_LEN = Math.PI * 110;
const scoreSp = new FORMA.Spring(58, { stiffness: 120, damping: 18 });

FORMA.onUpdate(() => {
  scoreSp.set(Number(FORMA.params.score) || 88);
});

function scrub(clientX) {
  const r = gauge.getBoundingClientRect();
  const u = FORMA.clamp((clientX - r.left) / r.width, 0.1, 1);
  scoreSp.set(Math.round(u * 100));
}

card.addEventListener('pointerdown', (e) => { idle.markInput(); scrub(e.clientX); });
card.addEventListener('pointermove', (e) => { if (e.buttons > 0) { idle.markInput(); scrub(e.clientX); } });

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const target = Number(FORMA.params.score) || 88;
  if (idle.idle) {
    const ph = (t % 5.2) / 5.2;
    if (ph < 0.25) scoreSp.set(54);
    else if (ph < 0.78) scoreSp.set(target);
    else scoreSp.set(71);
  }
  const sc = FORMA.clamp(scoreSp.step(dt), 10, 100);
  const u = sc / 100;

  track.setAttribute('stroke', FORMA.theme === 'dark' ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.1)');
  arc.setAttribute('stroke-dashoffset', (ARC_LEN * (1 - u)).toFixed(2));
  const ang = Math.PI + u * Math.PI;
  const x = 140 + Math.cos(ang) * 110;
  const y = 136 + Math.sin(ang) * 110;
  dot.setAttribute('cx', x.toFixed(1));
  dot.setAttribute('cy', y.toFixed(1));
  glow.setAttribute('cx', x.toFixed(1));
  glow.setAttribute('cy', y.toFixed(1));
  glow.setAttribute('r', (10 + Math.sin(t * 3.4) * 2).toFixed(1));

  numEl.textContent = String(Math.round(sc));
  hrvEl.textContent = Math.round(38 + u * 44) + ' ms';
  rhrEl.textContent = Math.round(64 - u * 15) + ' bpm';
  if (sc >= 82) {
    tierEl.textContent = 'Optimal';
    tierEl.style.color = FORMA.params.accent || '#30d158';
    tierEl.style.background = 'rgba(48,209,88,0.16)';
  } else if (sc >= 62) {
    tierEl.textContent = 'Good';
    tierEl.style.color = '#38bdf8';
    tierEl.style.background = 'rgba(56,189,248,0.16)';
  } else {
    tierEl.textContent = 'Recover';
    tierEl.style.color = '#ff9f0a';
    tierEl.style.background = 'rgba(255,159,10,0.16)';
  }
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
    summaryZh: '暗黑 16:8 轻断食双阶段圆形计时环，动态推进已断食时钟并点亮燃脂代谢阶段胶囊。',
    summaryEn: 'Circular 16:8 fasting and eating window ring with live elapsed clock and fat-burn phase indicator.',
    tags: ['微交互', '暗黑质感', '暗色模式', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '断食弧色', labelEn: 'Fasting Glow', type: 'color', defaultValue: '#ff9f0a' },
      { key: 'fastHours', labelZh: '断食目标(h)', labelEn: 'Fasting Goal', type: 'range', defaultValue: 16, min: 12, max: 20, step: 1 },
    ],
    designNotes: {
      intentZh: '用双色分段圆环清晰区分 16 小时断食与 8 小时进食窗，并实时标识代谢阶段节点。',
      intentEn: 'Separates fasting and eating windows on one 24h ring with metabolic phase callouts.',
      useCasesZh: ['轻断食 App 主仪表环', '代谢健康监测小组件', '营养计划时间窗控件'],
      useCasesEn: ['Intermittent fasting trackers', 'Metabolic health widgets', 'Nutrition window rings'],
      engineeringZh: ['圆环支持圆周拖拽预览任意断食小时数，并自动切换燃脂/酮体/进食窗状态徽章。'],
      engineeringEn: ['Rotary pointer scrub lets users preview any hour on the 24h circle with live metabolic stage transitions.'],
    },
    html: `
<div class="fwr-card" id="fwrCard">
  <div class="fwr-ring" id="fwrRing">
    <svg viewBox="0 0 210 210" width="210" height="210">
      <circle cx="105" cy="105" r="80" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="12" id="fwrBg" />
      <circle id="fwrEatArc" cx="105" cy="105" r="80" fill="none" stroke="rgba(48,209,88,0.28)" stroke-width="12" stroke-dasharray="167.5 335.1" transform="rotate(150 105 105)" />
      <circle id="fwrProg" cx="105" cy="105" r="80" fill="none" stroke="var(--accent)" stroke-width="12" stroke-linecap="round" stroke-dasharray="502.65" stroke-dashoffset="220" transform="rotate(-90 105 105)" />
      <circle id="fwrKnob" cx="105" cy="25" r="7.5" fill="#ffffff" stroke="var(--accent)" stroke-width="3" />
    </svg>
    <div class="fwr-center">
      <span class="fwr-lbl" id="fwrPlan">16:8 FAST</span>
      <span class="fwr-clock mono" id="fwrClock">13:42:10</span>
      <span class="fwr-sub mono" id="fwrLeft">2h 18m left</span>
    </div>
  </div>
  <div class="fwr-side">
    <div class="fwr-pill" id="fwrPill">🔥 FAT BURN ZONE</div>
    <div class="fwr-title" id="fwrTitle">Metabolic Switch</div>
    <div class="fwr-desc" id="fwrDesc">Glycogen depleted; fat oxidation active.</div>
    <div class="fwr-windows mono">
      <span>FAST · 20:00</span>
      <span>EAT · 12:00</span>
    </div>
  </div>
</div>`,
    css: `
.fwr-card {
  width: 422px;
  border-radius: 28px;
  padding: 16px 22px 16px 14px;
  background: linear-gradient(160deg, #16171d, #090a0e);
  border: 1px solid rgba(255,255,255,0.12);
  box-shadow: 0 24px 48px rgba(0,0,0,0.55);
  display: flex;
  align-items: center;
  gap: 14px;
}
[data-theme="light"] .fwr-card {
  background: #ffffff;
  border-color: rgba(0,0,0,0.09);
  box-shadow: 0 18px 36px rgba(15,23,42,0.1);
}
.fwr-ring {
  position: relative;
  width: 210px;
  height: 210px;
  flex-shrink: 0;
  cursor: grab;
  touch-action: none;
}
.fwr-ring:active { cursor: grabbing; }
.fwr-center {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}
.fwr-lbl {
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--ink-3);
}
.fwr-clock {
  font-size: 24px;
  font-weight: 750;
  letter-spacing: -0.03em;
  color: var(--ink);
  margin: 2px 0;
}
.fwr-sub {
  font-size: 11px;
  color: var(--accent);
  font-weight: 650;
}
.fwr-side {
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.fwr-pill {
  width: fit-content;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.08em;
  padding: 4px 10px;
  border-radius: 99px;
  background: rgba(255,159,10,0.16);
  color: var(--accent);
}
.fwr-title {
  font-size: 17px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--ink);
}
.fwr-desc {
  font-size: 12px;
  line-height: 1.4;
  color: var(--ink-2);
}
.fwr-windows {
  margin-top: 4px;
  padding-top: 8px;
  border-top: 1px solid var(--line);
  display: flex;
  justify-content: space-between;
  font-size: 10px;
  color: var(--ink-3);
}
`,
    js: `
const card = document.getElementById('fwrCard');
const ring = document.getElementById('fwrRing');
const bgC = document.getElementById('fwrBg');
const eatArc = document.getElementById('fwrEatArc');
const prog = document.getElementById('fwrProg');
const knob = document.getElementById('fwrKnob');
const planEl = document.getElementById('fwrPlan');
const clockEl = document.getElementById('fwrClock');
const leftEl = document.getElementById('fwrLeft');
const pillEl = document.getElementById('fwrPill');
const titleEl = document.getElementById('fwrTitle');
const descEl = document.getElementById('fwrDesc');
const idle = FORMA.createIdleController(card, 2300);

const CIRC = 2 * Math.PI * 80;
const hrSp = new FORMA.Spring(13.6, { stiffness: 160, damping: 20 });
let dragging = false;

function scrub(e) {
  const r = ring.getBoundingClientRect();
  let ang = Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) + Math.PI / 2;
  if (ang < 0) ang += Math.PI * 2;
  hrSp.set(FORMA.clamp((ang / (Math.PI * 2)) * 24, 0.5, 23.5));
}

ring.addEventListener('pointerdown', (e) => { idle.markInput(); dragging = true; scrub(e); });
window.addEventListener('pointermove', (e) => { if (!dragging) return; idle.markInput(); scrub(e); });
window.addEventListener('pointerup', () => { dragging = false; });

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const fastGoal = Number(FORMA.params.fastHours) || 16;
  const eatGoal = 24 - fastGoal;
  planEl.textContent = fastGoal + ':' + eatGoal + ' FAST';

  if (idle.idle) {
    hrSp.set(11.5 + ((t * 1.4) % 10.5));
  }

  const h = FORMA.clamp(hrSp.step(dt), 0.2, 23.8);
  const ratio = h / 24;
  const fastDeg = (fastGoal / 24) * 360;
  eatArc.setAttribute('stroke-dasharray', ((eatGoal / 24) * CIRC).toFixed(1) + ' ' + CIRC.toFixed(1));
  eatArc.setAttribute('transform', 'rotate(' + (-90 + fastDeg).toFixed(1) + ' 105 105)');
  bgC.setAttribute('stroke', FORMA.theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(15,23,42,0.09)');

  const inEat = h >= fastGoal;
  const strokeCol = inEat ? '#30d158' : (FORMA.params.accent || '#ff9f0a');
  prog.setAttribute('stroke', strokeCol);
  prog.setAttribute('stroke-dashoffset', (CIRC * (1 - ratio)).toFixed(2));

  const ang = ratio * Math.PI * 2 - Math.PI / 2;
  knob.setAttribute('cx', (105 + Math.cos(ang) * 80).toFixed(1));
  knob.setAttribute('cy', (105 + Math.sin(ang) * 80).toFixed(1));
  knob.setAttribute('stroke', strokeCol);

  const totalSec = Math.floor(h * 3600 + t * 12) % 86400;
  const hh = Math.floor(totalSec / 3600);
  const mm = Math.floor((totalSec % 3600) / 60);
  const ss = totalSec % 60;
  clockEl.textContent = String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0') + ':' + String(ss).padStart(2, '0');

  if (inEat) {
    const remE = Math.max(0, 24 - h);
    leftEl.textContent = Math.floor(remE) + 'h ' + Math.round((remE % 1) * 60) + 'm eating';
    leftEl.style.color = '#30d158';
    pillEl.textContent = '🥗 EATING WINDOW';
    pillEl.style.color = '#30d158';
    pillEl.style.background = 'rgba(48,209,88,0.16)';
    titleEl.textContent = 'Nourish Window';
    descEl.textContent = 'Balanced protein & fiber window open.';
  } else {
    const remF = Math.max(0, fastGoal - h);
    leftEl.textContent = Math.floor(remF) + 'h ' + Math.round((remF % 1) * 60) + 'm left';
    leftEl.style.color = strokeCol;
    pillEl.textContent = h >= 12 ? '🔥 FAT BURN ZONE' : '⚡ DIGESTIVE REST';
    pillEl.style.color = strokeCol;
    pillEl.style.background = 'rgba(255,159,10,0.16)';
    titleEl.textContent = h >= 12 ? 'Metabolic Switch' : 'Insulin Dropping';
    descEl.textContent = h >= 12 ? 'Glycogen depleted; fat oxidation active.' : 'Blood glucose stabilizing smoothly.';
  }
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
    summaryZh: '暗黑三轨环境白噪音混音胶囊，雨声、微风与咖啡馆纵滑推子与实时声波柱同步律动。',
    summaryEn: 'Rain / Wind / Cafe vertical faders paired with synchronized live acoustic wave spectrum bars.',
    tags: ['微交互', '暗黑质感', '暗色模式', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '声波主色', labelEn: 'Wave Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'master', labelZh: '总输出增益', labelEn: 'Master Gain', type: 'range', defaultValue: 0.9, min: 0.3, max: 1.3, step: 0.05 },
    ],
    designNotes: {
      intentZh: '以专业调音台手感打造专注白噪音面板，每个轨道推子即时改变声波能量形态。',
      intentEn: 'Brings studio fader tactility to ambient focus audio with live per-channel acoustic meters.',
      useCasesZh: ['专注番茄钟环境音', '助眠白噪音混音器', '冥想声景调节胶囊'],
      useCasesEn: ['Focus soundscape mixers', 'Sleep noise blends', 'Meditation audio capsules'],
      engineeringZh: ['三条通道独立维护弹簧推子值，驱动对应频率段的实时波形柱振幅。'],
      engineeringEn: ['Three channel Springs drive both vertical fader fill height and live multi-band wave bars.'],
    },
    html: `
<div class="fnm-card" id="fnmCard">
  <div class="fnm-head">
    <div>
      <div class="fnm-kicker">AMBIENT SOUNDSCAPE</div>
      <div class="fnm-title">Deep Focus Mix</div>
    </div>
    <div class="fnm-waves" id="fnmWaves"></div>
  </div>
  <div class="fnm-faders" id="fnmFaders">
    <div class="fnm-col" data-ch="0">
      <div class="fnm-track"><div class="fnm-fill" style="background:linear-gradient(0deg,#0284c7,var(--accent))"></div></div>
      <span class="fnm-pct mono">72%</span>
      <span class="fnm-lbl">🌧 Rain</span>
    </div>
    <div class="fnm-col" data-ch="1">
      <div class="fnm-track"><div class="fnm-fill" style="background:linear-gradient(0deg,#059669,#34d399)"></div></div>
      <span class="fnm-pct mono">46%</span>
      <span class="fnm-lbl">🍃 Wind</span>
    </div>
    <div class="fnm-col" data-ch="2">
      <div class="fnm-track"><div class="fnm-fill" style="background:linear-gradient(0deg,#d97706,#fbbf24)"></div></div>
      <span class="fnm-pct mono">58%</span>
      <span class="fnm-lbl">☕ Cafe</span>
    </div>
  </div>
</div>`,
    css: `
.fnm-card {
  width: 392px;
  border-radius: 28px;
  padding: 18px 22px 18px;
  background: linear-gradient(160deg, #161820, #0a0b0f);
  border: 1px solid rgba(255,255,255,0.12);
  box-shadow: 0 24px 48px rgba(0,0,0,0.55);
}
[data-theme="light"] .fnm-card {
  background: #ffffff;
  border-color: rgba(0,0,0,0.09);
  box-shadow: 0 18px 36px rgba(15,23,42,0.1);
}
.fnm-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}
.fnm-kicker {
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--ink-3);
}
.fnm-title {
  font-size: 16px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--ink);
}
.fnm-waves {
  display: flex;
  align-items: flex-end;
  gap: 3px;
  height: 28px;
  padding: 4px 10px;
  border-radius: 12px;
  background: rgba(255,255,255,0.05);
  border: 1px solid var(--line);
}
.fnm-bar {
  width: 3px;
  height: 18px;
  border-radius: 99px;
  background: var(--accent);
  transform-origin: bottom;
  will-change: transform;
}
.fnm-faders {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.fnm-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  cursor: ns-resize;
  touch-action: none;
}
.fnm-track {
  position: relative;
  width: 56px;
  height: 112px;
  border-radius: 18px;
  background: rgba(255,255,255,0.07);
  border: 1px solid var(--line);
  overflow: hidden;
  display: flex;
  align-items: flex-end;
}
[data-theme="light"] .fnm-track {
  background: #edf0f5;
}
.fnm-fill {
  width: 100%;
  height: 60%;
  border-radius: 14px;
  position: relative;
}
.fnm-fill::after {
  content: '';
  position: absolute;
  top: 6px;
  left: 50%;
  width: 22px;
  height: 3px;
  margin-left: -11px;
  border-radius: 99px;
  background: rgba(255,255,255,0.85);
}
.fnm-pct {
  font-size: 11px;
  font-weight: 700;
  color: var(--ink);
}
.fnm-lbl {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--ink-2);
}
`,
    js: `
const card = document.getElementById('fnmCard');
const wavesWrap = document.getElementById('fnmWaves');
const cols = Array.from(card.querySelectorAll('.fnm-col'));
const idle = FORMA.createIdleController(card, 2300);

const barColors = ['var(--accent)', '#34d399', '#fbbf24'];
const bars = [];
for (let i = 0; i < 12; i++) {
  const b = document.createElement('div');
  b.className = 'fnm-bar';
  b.style.background = barColors[Math.floor(i / 4)];
  wavesWrap.appendChild(b);
  bars.push({ el: b, ch: Math.floor(i / 4), seed: i * 1.37 });
}

const chSp = [
  new FORMA.Spring(0.74, { stiffness: 180, damping: 20 }),
  new FORMA.Spring(0.42, { stiffness: 180, damping: 20 }),
  new FORMA.Spring(0.58, { stiffness: 180, damping: 20 }),
];

let activeCh = -1;
function setChannel(ch, clientY) {
  const track = cols[ch].querySelector('.fnm-track');
  const r = track.getBoundingClientRect();
  const v = FORMA.clamp(1 - (clientY - r.top) / r.height, 0.06, 1);
  chSp[ch].set(v);
}

cols.forEach((col, i) => {
  col.addEventListener('pointerdown', (e) => {
    idle.markInput();
    activeCh = i;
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
  const master = Number(FORMA.params.master) || 0.9;
  if (idle.idle) {
    chSp[0].set(0.62 + Math.sin(t * 0.9) * 0.28);
    chSp[1].set(0.45 + Math.sin(t * 1.15 + 1.8) * 0.3);
    chSp[2].set(0.54 + Math.cos(t * 0.8 + 0.7) * 0.26);
  }
  const vals = chSp.map((sp) => FORMA.clamp(sp.step(dt), 0.04, 1));
  cols.forEach((col, i) => {
    col.querySelector('.fnm-fill').style.height = (vals[i] * 100).toFixed(1) + '%';
    col.querySelector('.fnm-pct').textContent = Math.round(vals[i] * 100) + '%';
  });

  for (let i = 0; i < bars.length; i++) {
    const b = bars[i];
    const amp = vals[b.ch] * master;
    const wave = 0.22 + amp * (0.45 + 0.55 * Math.abs(Math.sin(t * (4.2 + b.ch * 1.3) + b.seed)));
    b.el.style.transform = 'scaleY(' + FORMA.clamp(wave, 0.14, 1.1).toFixed(3) + ')';
  }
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
    summaryZh: 'HomeKit 风格 2×2 全屋场景磁贴，切换晨起、影院、离家与夜间时逐格点亮专属环境径向辉光。',
    summaryEn: 'Morning / Cinema / Away / Night tactile smart-home tiles illuminating custom ambient radial glow.',
    tags: ['微交互', '暗黑质感', '暗色模式', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'glowStrength', labelZh: '环境辉光强度', labelEn: 'Ambient Glow', type: 'range', defaultValue: 0.9, min: 0.4, max: 1.4, step: 0.1 },
      { key: 'stiffness', labelZh: '按压弹性', labelEn: 'Press Spring', type: 'range', defaultValue: 340, min: 180, max: 480, step: 20 },
    ],
    designNotes: {
      intentZh: '四组家居场景各有独特的色温与灯光情绪，点击瞬间以环境光晕与图标微动强化空间代入感。',
      intentEn: 'Assigns each HomeKit scene a signature lighting hue and radial surface illumination on activation.',
      useCasesZh: ['HomeKit 全屋中控面板', '酒店客房智能开关', '桌面氛围模式切换'],
      useCasesEn: ['HomeKit scene controls', 'Smart hotel room panels', 'Ambient lighting switchers'],
      engineeringZh: ['每块磁贴维护独立缩放与辉光透明度 Spring，确保快速连点时状态平滑交接。'],
      engineeringEn: ['Per-tile scale and luminance Springs blend smoothly even under rapid scene switching.'],
    },
    html: `
<div class="smt-shell" id="smtShell">
  <div class="smt-head">
    <span class="smt-kicker">HOME SCENES</span>
    <span class="smt-active mono" id="smtActive">MORNING · 6 LIGHTS</span>
  </div>
  <div class="smt-grid" id="smtGrid">
    <button class="smt-tile is-on" data-i="0" data-color="#fbbf24" data-meta="MORNING · 6 LIGHTS">
      <div class="smt-glow"></div>
      <div class="smt-ico">☀</div>
      <div class="smt-name">Morning</div>
      <div class="smt-sub">Warm 85% · Blinds Open</div>
    </button>
    <button class="smt-tile" data-i="1" data-color="#a855f7" data-meta="CINEMA · TV + BIAS">
      <div class="smt-glow"></div>
      <div class="smt-ico">🎬</div>
      <div class="smt-name">Cinema</div>
      <div class="smt-sub">Dim 12% · Bias Glow</div>
    </button>
    <button class="smt-tile" data-i="2" data-color="#38bdf8" data-meta="AWAY · SENTRY ARMED">
      <div class="smt-glow"></div>
      <div class="smt-ico">🛡</div>
      <div class="smt-name">Away</div>
      <div class="smt-sub">Locks On · Eco 19°C</div>
    </button>
    <button class="smt-tile" data-i="3" data-color="#34d399" data-meta="NIGHT · SLEEP MODE">
      <div class="smt-glow"></div>
      <div class="smt-ico">☾</div>
      <div class="smt-name">Night</div>
      <div class="smt-sub">All Off · Purifier Low</div>
    </button>
  </div>
</div>`,
    css: `
.smt-shell {
  width: 396px;
  border-radius: 28px;
  padding: 16px 18px 18px;
  background: linear-gradient(160deg, #15161c, #0a0b0f);
  border: 1px solid rgba(255,255,255,0.11);
  box-shadow: 0 24px 48px rgba(0,0,0,0.55);
}
[data-theme="light"] .smt-shell {
  background: #ffffff;
  border-color: rgba(0,0,0,0.09);
  box-shadow: 0 18px 36px rgba(15,23,42,0.1);
}
.smt-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  padding: 0 2px;
}
.smt-kicker {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--ink-3);
}
.smt-active {
  font-size: 10.5px;
  font-weight: 700;
  color: var(--ink-2);
}
.smt-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}
.smt-tile {
  position: relative;
  appearance: none;
  text-align: left;
  padding: 14px 14px 13px;
  border-radius: 20px;
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.09);
  cursor: pointer;
  overflow: hidden;
  will-change: transform;
  transition: border-color 200ms ease;
}
[data-theme="light"] .smt-tile {
  background: #f4f5f8;
  border-color: rgba(15,23,42,0.07);
}
.smt-glow {
  position: absolute;
  inset: -24px;
  opacity: 0;
  pointer-events: none;
  filter: blur(18px);
}
.smt-ico {
  position: relative;
  z-index: 2;
  width: 34px;
  height: 34px;
  border-radius: 11px;
  background: rgba(255,255,255,0.08);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  margin-bottom: 10px;
  transition: background-color 200ms ease, color 200ms ease;
}
[data-theme="light"] .smt-ico {
  background: rgba(15,23,42,0.06);
}
.smt-name {
  position: relative;
  z-index: 2;
  font-size: 14.5px;
  font-weight: 700;
  color: var(--ink);
}
.smt-sub {
  position: relative;
  z-index: 2;
  margin-top: 2px;
  font-size: 11px;
  color: var(--ink-2);
}
`,
    js: `
const shell = document.getElementById('smtShell');
const activeEl = document.getElementById('smtActive');
const tiles = Array.from(shell.querySelectorAll('.smt-tile'));
const idle = FORMA.createIdleController(shell, 2300);

let current = 0;
const scaleSp = tiles.map(() => new FORMA.Spring(1, { stiffness: 340, damping: 18 }));
const glowSp = tiles.map((_, i) => new FORMA.Spring(i === 0 ? 1 : 0, { stiffness: 180, damping: 20 }));

function activate(idx) {
  current = idx;
  const col = tiles[idx].dataset.color;
  activeEl.textContent = tiles[idx].dataset.meta;
  activeEl.style.color = col;
  tiles.forEach((t, i) => {
    const on = i === idx;
    t.classList.toggle('is-on', on);
    glowSp[i].set(on ? 1 : 0);
    t.style.borderColor = on ? col : '';
    t.querySelector('.smt-ico').style.background = on ? col : '';
    t.querySelector('.smt-ico').style.color = on ? '#111' : '';
  });
  scaleSp[idx].value = 0.92;
  scaleSp[idx].target = 1;
  scaleSp[idx].impulse(2.6);
}

tiles.forEach((tile, i) => {
  const c = tile.dataset.color;
  tile.querySelector('.smt-glow').style.background = 'radial-gradient(circle at 24% 24%, ' + c + ' 0%, transparent 72%)';
  tile.addEventListener('pointerdown', () => {
    idle.markInput();
    activate(i);
  });
});

FORMA.onUpdate(() => {
  const st = Number(FORMA.params.stiffness) || 340;
  scaleSp.forEach((s) => { s.stiffness = st; });
});
activate(0);

let lastStep = -1;
FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const strength = Number(FORMA.params.glowStrength) || 0.9;
  if (idle.idle) {
    const step = Math.floor(t / 1.9);
    if (step !== lastStep) {
      lastStep = step;
      activate(step % tiles.length);
    }
  }
  for (let i = 0; i < tiles.length; i++) {
    const sc = scaleSp[i].step(dt);
    const gl = glowSp[i].step(dt);
    tiles[i].style.transform = 'scale(' + sc.toFixed(3) + ')';
    const breathe = i === current ? (0.85 + Math.sin(t * 3.2) * 0.15) : 1;
    tiles[i].querySelector('.smt-glow').style.opacity = FORMA.clamp(gl * 0.28 * strength * breathe, 0, 0.52).toFixed(3);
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
    summaryZh: 'AirPlay 多房间音响音量混控条，支持客厅、工作室与卧室独立拖动、联动微调与一键静音图标。',
    summaryEn: 'Living / Studio / Bedroom linked multi-room volume sliders with instant tactile mute icons.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '音量条色', labelEn: 'Volume Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'linked', labelZh: '多区联动', labelEn: 'Link Zones', type: 'toggle', defaultValue: true },
    ],
    designNotes: {
      intentZh: '还原 HomePod AirPlay 分区控音的顺滑阻尼，一键静音后轨道柔和灰化并保持原音量记忆。',
      intentEn: 'Recreates AirPlay multi-room sliders with linked adjustment and memory-preserving instant mute.',
      useCasesZh: ['全屋 AirPlay 音响控制', '家庭影院分轨音量', '智能中控台音频卡'],
      useCasesEn: ['AirPlay multi-room panels', 'Smart speaker groups', 'Home audio dashboards'],
      engineeringZh: ['每房间独立弹簧滑条，开启联动时按比例同步平移其它未静音房间音量。'],
      engineeringEn: ['Per-zone Springs support proportional cross-zone linking while respecting muted rooms.'],
    },
    html: `
<div class="szm-card" id="szmCard">
  <div class="szm-head">
    <span class="szm-title">AirPlay Zones</span>
    <button class="szm-link is-on" id="szmLink">🔗 Linked</button>
  </div>
  <div class="szm-list">
    <div class="szm-row" data-z="0">
      <button class="szm-mute" aria-label="Mute">🔊</button>
      <div class="szm-mid">
        <div class="szm-row-top"><span>Living Room</span><span class="szm-val mono">68%</span></div>
        <div class="szm-track"><div class="szm-fill"></div></div>
      </div>
    </div>
    <div class="szm-row" data-z="1">
      <button class="szm-mute" aria-label="Mute">🔊</button>
      <div class="szm-mid">
        <div class="szm-row-top"><span>Studio</span><span class="szm-val mono">82%</span></div>
        <div class="szm-track"><div class="szm-fill"></div></div>
      </div>
    </div>
    <div class="szm-row" data-z="2">
      <button class="szm-mute" aria-label="Mute">🔊</button>
      <div class="szm-mid">
        <div class="szm-row-top"><span>Bedroom</span><span class="szm-val mono">40%</span></div>
        <div class="szm-track"><div class="szm-fill"></div></div>
      </div>
    </div>
  </div>
</div>`,
    css: `
.szm-card {
  width: 404px;
  border-radius: 26px;
  padding: 18px 20px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 18px 36px rgba(15,23,42,0.09);
}
[data-theme="dark"] .szm-card {
  box-shadow: 0 22px 46px rgba(0,0,0,0.52);
}
.szm-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}
.szm-title {
  font-size: 16px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--ink);
}
.szm-link {
  appearance: none;
  border: 1px solid var(--line);
  background: var(--card-surface);
  color: var(--ink-2);
  padding: 5px 10px;
  border-radius: 99px;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 180ms ease, color 180ms ease;
}
.szm-link.is-on {
  background: rgba(0,122,255,0.13);
  border-color: rgba(0,122,255,0.3);
  color: var(--accent);
}
.szm-list {
  display: flex;
  flex-direction: column;
  gap: 11px;
}
.szm-row {
  display: flex;
  align-items: center;
  gap: 11px;
}
.szm-row.is-muted .szm-fill {
  background: var(--line-strong);
}
.szm-mute {
  appearance: none;
  width: 34px;
  height: 34px;
  flex-shrink: 0;
  border-radius: 11px;
  border: 1px solid var(--line);
  background: var(--card-surface);
  font-size: 15px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 130ms ease;
}
.szm-mute:active { transform: scale(0.88); }
.szm-mid {
  flex: 1;
  cursor: ew-resize;
  touch-action: none;
}
.szm-row-top {
  display: flex;
  justify-content: space-between;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ink);
  margin-bottom: 5px;
}
.szm-val {
  font-size: 11.5px;
  color: var(--ink-2);
}
.szm-track {
  height: 11px;
  border-radius: 99px;
  background: var(--card-surface);
  border: 1px solid var(--line);
  overflow: hidden;
}
.szm-fill {
  height: 100%;
  width: 65%;
  border-radius: 99px;
  background: var(--accent);
  transition: background-color 180ms ease;
}
`,
    js: `
const card = document.getElementById('szmCard');
const linkBtn = document.getElementById('szmLink');
const rows = Array.from(card.querySelectorAll('.szm-row'));
const idle = FORMA.createIdleController(card, 2300);

let linked = FORMA.params.linked !== false;
const muted = [false, false, false];
const volSp = [
  new FORMA.Spring(0.68, { stiffness: 200, damping: 22 }),
  new FORMA.Spring(0.82, { stiffness: 200, damping: 22 }),
  new FORMA.Spring(0.42, { stiffness: 200, damping: 22 }),
];

function syncLinkUI() {
  linkBtn.classList.toggle('is-on', linked);
  linkBtn.textContent = linked ? '🔗 Linked' : '⛓ Independent';
}
syncLinkUI();

FORMA.onUpdate(() => {
  linked = FORMA.params.linked !== false;
  syncLinkUI();
});

linkBtn.addEventListener('pointerdown', () => {
  idle.markInput();
  linked = !linked;
  syncLinkUI();
});

let dragIdx = -1;
function dragVolume(idx, clientX) {
  const track = rows[idx].querySelector('.szm-track');
  const r = track.getBoundingClientRect();
  const next = FORMA.clamp((clientX - r.left) / r.width, 0, 1);
  const delta = next - volSp[idx].target;
  muted[idx] = false;
  volSp[idx].set(next);
  if (linked) {
    for (let j = 0; j < 3; j++) {
      if (j !== idx && !muted[j]) {
        volSp[j].set(FORMA.clamp(volSp[j].target + delta * 0.7, 0.05, 1));
      }
    }
  }
}

rows.forEach((row, i) => {
  row.querySelector('.szm-mute').addEventListener('pointerdown', () => {
    idle.markInput();
    muted[i] = !muted[i];
  });
  row.querySelector('.szm-mid').addEventListener('pointerdown', (e) => {
    idle.markInput();
    dragIdx = i;
    dragVolume(i, e.clientX);
  });
});
window.addEventListener('pointermove', (e) => {
  if (dragIdx < 0) return;
  idle.markInput();
  dragVolume(dragIdx, e.clientX);
});
window.addEventListener('pointerup', () => { dragIdx = -1; });

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const ph = (t % 5.4) / 5.4;
    muted[2] = ph > 0.56 && ph < 0.82;
    volSp[0].set(0.62 + Math.sin(t * 1.1) * 0.24);
    volSp[1].set(0.74 + Math.sin(t * 1.1 + 0.4) * 0.2);
    volSp[2].set(0.42 + Math.cos(t * 0.9) * 0.22);
  }
  for (let i = 0; i < 3; i++) {
    const v = FORMA.clamp(volSp[i].step(dt), 0, 1);
    const displayV = muted[i] ? 0 : v;
    rows[i].classList.toggle('is-muted', muted[i]);
    rows[i].querySelector('.szm-mute').textContent = muted[i] ? '🔇' : (displayV > 0.5 ? '🔊' : '🔉');
    rows[i].querySelector('.szm-fill').style.width = (displayV * 100).toFixed(1) + '%';
    rows[i].querySelector('.szm-val').textContent = muted[i] ? 'Muted' : Math.round(v * 100) + '%';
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
    summaryZh: '暗夜精准绯红心电图 ECG 实时波形卡，与弹簧搏动红心及 72 BPM 读数毫秒级同步。',
    summaryEn: 'Scrolling precision crimson ECG waveform synchronized with pulsing heart icon and 72 BPM readout.',
    tags: ['微交互', '暗黑质感', '暗色模式', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '心电波形色', labelEn: 'ECG Crimson', type: 'color', defaultValue: '#ff375f' },
      { key: 'bpm', labelZh: '心率 (BPM)', labelEn: 'Heart Rate', type: 'range', defaultValue: 72, min: 48, max: 148, step: 2 },
      { key: 'gain', labelZh: '波幅增益', labelEn: 'Wave Gain', type: 'range', defaultValue: 1.0, min: 0.6, max: 1.4, step: 0.1 },
    ],
    designNotes: {
      intentZh: '以 Apple Watch 心电图仪为标杆，精确还原 P-QRS-T 波形脉冲并在 R 波峰值同步触发红心收缩。',
      intentEn: 'Models an authentic P-QRS-T cardiac trace on HiDPI Canvas with beat-locked heart spring impulse.',
      useCasesZh: ['穿戴健康心率卡片', '跑步实时心率监测', '医疗远程体征面板'],
      useCasesEn: ['Wearable heart rate cards', 'Live workout BPM tiles', 'Telehealth vitals monitors'],
      engineeringZh: ['在 2D Canvas 滚动绘制带尾部衰减与荧光前导点的心电轨迹，支持点击切换静息/运动心率。'],
      engineeringEn: ['Renders a sweeping phosphor-trail ECG trace with glowing lead cursor and click-to-toggle resting/cardio BPM.'],
    },
    html: `
<div class="ecg-card" id="ecgCard">
  <div class="ecg-head">
    <div class="ecg-left">
      <div class="ecg-heart" id="ecgHeart">♥</div>
      <div>
        <div class="ecg-kicker">LIVE ECG · SINUS</div>
        <div class="ecg-bpm"><span class="mono" id="ecgBpm">72</span><span class="ecg-u">BPM</span></div>
      </div>
    </div>
    <span class="ecg-zone" id="ecgZone">Resting</span>
  </div>
  <div class="ecg-scope">
    <canvas id="ecgCanvas" width="380" height="96"></canvas>
  </div>
  <div class="ecg-foot mono">
    <span>25 mm/s · 10 mm/mV</span>
    <span id="ecgHint">Tap card to spike BPM</span>
  </div>
</div>`,
    css: `
.ecg-card {
  width: 420px;
  border-radius: 26px;
  padding: 18px 20px 14px;
  background: radial-gradient(circle at 18% 12%, rgba(255,55,95,0.14), transparent 52%), linear-gradient(165deg, #161419, #09080b);
  border: 1px solid rgba(255,255,255,0.12);
  box-shadow: 0 24px 48px rgba(0,0,0,0.56);
  cursor: pointer;
}
[data-theme="light"] .ecg-card {
  background: radial-gradient(circle at 18% 12%, rgba(255,55,95,0.08), transparent 52%), #ffffff;
  border-color: rgba(0,0,0,0.09);
  box-shadow: 0 18px 36px rgba(15,23,42,0.1);
}
.ecg-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}
.ecg-left {
  display: flex;
  align-items: center;
  gap: 12px;
}
.ecg-heart {
  width: 42px;
  height: 42px;
  border-radius: 14px;
  background: rgba(255,55,95,0.16);
  color: var(--accent);
  font-size: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 18px rgba(255,55,95,0.28);
  will-change: transform;
}
.ecg-kicker {
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--ink-3);
}
.ecg-bpm {
  display: flex;
  align-items: baseline;
  gap: 4px;
  font-size: 28px;
  font-weight: 750;
  line-height: 1;
  letter-spacing: -0.03em;
  color: var(--ink);
}
.ecg-u {
  font-size: 11px;
  font-weight: 700;
  color: var(--accent);
}
.ecg-zone {
  font-size: 11px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 99px;
  color: var(--accent);
  background: rgba(255,55,95,0.14);
}
.ecg-scope {
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid var(--line);
  background: rgba(255,55,95,0.03);
}
#ecgCanvas {
  width: 100%;
  height: 96px;
  display: block;
}
.ecg-foot {
  margin-top: 8px;
  display: flex;
  justify-content: space-between;
  font-size: 10px;
  color: var(--ink-3);
}
`,
    js: `
const card = document.getElementById('ecgCard');
const heart = document.getElementById('ecgHeart');
const bpmEl = document.getElementById('ecgBpm');
const zoneEl = document.getElementById('ecgZone');
const canvas = document.getElementById('ecgCanvas');
const ctx = canvas.getContext('2d');
const idle = FORMA.createIdleController(card, 3200);

const dpr = Math.min(window.devicePixelRatio || 1, 2);
const W = 380;
const H = 96;
canvas.width = W * dpr;
canvas.height = H * dpr;
ctx.scale(dpr, dpr);

const bpmSp = new FORMA.Spring(Number(FORMA.params.bpm) || 72, { stiffness: 120, damping: 18 });
const heartSp = new FORMA.Spring(1, { stiffness: 420, damping: 14 });
let boosted = false;

FORMA.onUpdate(() => {
  boosted = false;
  bpmSp.set(Number(FORMA.params.bpm) || 72);
});

card.addEventListener('pointerdown', () => {
  idle.markInput();
  boosted = !boosted;
  const base = Number(FORMA.params.bpm) || 72;
  bpmSp.set(boosted ? Math.min(156, base + 42) : base);
});

function ecgWave(phase) {
  const g = (c, s, a) => a * Math.exp(-Math.pow((phase - c) / s, 2));
  return (
    g(0.14, 0.028, 0.14) +
    g(0.24, 0.011, -0.18) +
    g(0.275, 0.012, 1.0) +
    g(0.31, 0.013, -0.34) +
    g(0.47, 0.048, 0.28)
  );
}

const samples = new Float32Array(190);
let beatPhase = 0;
let cursor = 0;
let accum = 0;

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const base = Number(FORMA.params.bpm) || 72;
  if (idle.idle && !boosted) {
    bpmSp.set(base + Math.sin(t * 0.7) * 4);
  }
  const bpm = FORMA.clamp(bpmSp.step(dt), 44, 165);
  const gain = Number(FORMA.params.gain) || 1.0;

  const prevPhase = beatPhase;
  beatPhase = (beatPhase + (bpm / 60) * dt) % 1;
  if (prevPhase < 0.27 && beatPhase >= 0.27) {
    heartSp.value = 1.28;
    heartSp.target = 1;
    heartSp.impulse(-1.4);
  }

  accum += dt * 78;
  const steps = Math.min(8, Math.floor(accum));
  accum -= steps;
  for (let s = 0; s < steps; s++) {
    cursor = (cursor + 1) % samples.length;
    samples[cursor] = ecgWave(beatPhase) * gain;
  }

  const hs = heartSp.step(dt);
  heart.style.transform = 'scale(' + hs.toFixed(3) + ')';
  bpmEl.textContent = String(Math.round(bpm));
  zoneEl.textContent = bpm > 110 ? 'Cardio Peak' : (bpm > 85 ? 'Active' : 'Resting');

  const isDark = FORMA.theme === 'dark';
  const accent = FORMA.params.accent || '#ff375f';
  ctx.clearRect(0, 0, W, H);

  ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.06)';
  ctx.lineWidth = 1;
  for (let x = 20; x < W; x += 20) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
  }
  for (let y = 24; y < H; y += 24) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }

  const dx = W / (samples.length - 1);
  const baseY = H * 0.62;
  const ampY = H * 0.44;
  for (let i = 1; i < samples.length; i++) {
    const idxPrev = (cursor - samples.length + i + samples.length) % samples.length;
    const idxCurr = (idxPrev + 1) % samples.length;
    const age = i / samples.length;
    if (age < 0.06) continue;
    ctx.beginPath();
    ctx.strokeStyle = accent;
    ctx.globalAlpha = Math.pow(age, 1.35);
    ctx.lineWidth = 2.1;
    ctx.moveTo((i - 1) * dx, baseY - samples[idxPrev] * ampY);
    ctx.lineTo(i * dx, baseY - samples[idxCurr] * ampY);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  const headX = (samples.length - 1) * dx;
  const headY = baseY - samples[cursor] * ampY;
  ctx.beginPath();
  ctx.fillStyle = accent;
  ctx.shadowColor = accent;
  ctx.shadowBlur = 12;
  ctx.arc(headX - 3, headY, 3.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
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
    summaryZh: 'Apple Mindfulness 风格柔和发光同心花环，随吸气、屏息与呼气节奏优雅绽放与舒缓收敛。',
    summaryEn: 'Soft concentric luminous rings expanding on Inhale, holding steady, and contracting on Exhale.',
    tags: ['微交互', '暗黑质感', '暗色模式', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '花环光色', labelEn: 'Lotus Glow', type: 'color', defaultValue: '#2dd4bf' },
      { key: 'cycleSec', labelZh: '单相时长(s)', labelEn: 'Phase Sec', type: 'range', defaultValue: 3.2, min: 1.8, max: 5.0, step: 0.2 },
      { key: 'petals', labelZh: '花瓣层数', labelEn: 'Petal Count', type: 'range', defaultValue: 6, min: 4, max: 8, step: 1 },
    ],
    designNotes: {
      intentZh: '通过半透明叠加花瓣与缓慢旋展曲线，让用户无需盯读秒数即可自然跟随呼吸律动。',
      intentEn: 'Guides calm rhythmic breathing using overlapping translucent luminous petals and gentle rotation.',
      useCasesZh: ['正念冥想呼吸引导', '减压放松微件', '睡前助眠呼吸环'],
      useCasesEn: ['Mindfulness breathing guides', 'Stress-relief widgets', 'Sleep wind-down timers'],
      engineeringZh: ['以平滑三角缓动映射吸气/屏息/呼气三段相位，点击圆环可即时切换下一呼吸阶段。'],
      engineeringEn: ['Maps Inhale / Hold / Exhale phases via smoothstep easing with tap-to-advance phase control.'],
    },
    html: `
<div class="bpr-card" id="bprCard">
  <div class="bpr-stage" id="bprStage">
    <div class="bpr-halo" id="bprHalo"></div>
    <div class="bpr-flower" id="bprFlower"></div>
    <div class="bpr-core"></div>
  </div>
  <div class="bpr-info">
    <div class="bpr-kicker">4 · 4 · 4 BOX BREATH</div>
    <div class="bpr-phase" id="bprPhase">Inhale</div>
    <div class="bpr-timer mono" id="bprTimer">03.2s</div>
    <div class="bpr-dots">
      <span class="bpr-dot is-now" id="bprD0"></span>
      <span class="bpr-dot" id="bprD1"></span>
      <span class="bpr-dot" id="bprD2"></span>
    </div>
  </div>
</div>`,
    css: `
.bpr-card {
  width: 396px;
  height: 214px;
  border-radius: 28px;
  padding: 18px 24px;
  background: radial-gradient(circle at 30% 50%, rgba(45,212,191,0.14), transparent 58%), linear-gradient(160deg, #11161a, #070a0d);
  border: 1px solid rgba(255,255,255,0.11);
  box-shadow: 0 24px 48px rgba(0,0,0,0.56);
  display: flex;
  align-items: center;
  gap: 24px;
  cursor: pointer;
}
[data-theme="light"] .bpr-card {
  background: radial-gradient(circle at 30% 50%, rgba(20,184,166,0.1), transparent 58%), #ffffff;
  border-color: rgba(0,0,0,0.09);
  box-shadow: 0 18px 36px rgba(15,23,42,0.1);
}
.bpr-stage {
  position: relative;
  width: 170px;
  height: 170px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}
.bpr-halo {
  position: absolute;
  width: 132px;
  height: 132px;
  border-radius: 50%;
  background: radial-gradient(circle, var(--accent), transparent 72%);
  filter: blur(20px);
  opacity: 0.3;
  pointer-events: none;
}
.bpr-flower {
  position: relative;
  width: 140px;
  height: 140px;
  will-change: transform;
}
.bpr-petal {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 64px;
  height: 64px;
  margin: -32px 0 0 -32px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 35%, rgba(255,255,255,0.5), var(--accent) 70%);
  opacity: 0.36;
  mix-blend-mode: screen;
  will-change: transform;
}
[data-theme="light"] .bpr-petal {
  mix-blend-mode: multiply;
  opacity: 0.28;
}
.bpr-core {
  position: absolute;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 0 18px var(--accent);
}
.bpr-info {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.bpr-kicker {
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--ink-3);
}
.bpr-phase {
  font-size: 28px;
  font-weight: 700;
  letter-spacing: -0.03em;
  color: var(--ink);
}
.bpr-timer {
  font-size: 13px;
  font-weight: 650;
  color: var(--accent);
}
.bpr-dots {
  margin-top: 8px;
  display: flex;
  gap: 7px;
}
.bpr-dot {
  width: 22px;
  height: 4px;
  border-radius: 99px;
  background: var(--line-strong);
  transition: background-color 220ms ease;
}
.bpr-dot.is-now {
  background: var(--accent);
  box-shadow: 0 0 10px var(--accent);
}
`,
    js: `
const card = document.getElementById('bprCard');
const flower = document.getElementById('bprFlower');
const halo = document.getElementById('bprHalo');
const phaseEl = document.getElementById('bprPhase');
const timerEl = document.getElementById('bprTimer');
const dots = [document.getElementById('bprD0'), document.getElementById('bprD1'), document.getElementById('bprD2')];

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
card.addEventListener('pointerdown', () => {
  const dur = Number(FORMA.params.cycleSec) || 3.2;
  phaseOffset += dur;
});

const labels = ['Inhale', 'Hold', 'Exhale'];
FORMA.createLoop(({ elapsed }) => {
  const dur = Number(FORMA.params.cycleSec) || 3.2;
  const total = dur * 3;
  const t = (Math.max(0, elapsed) + phaseOffset) % total;
  const idx = Math.floor(t / dur);
  const local = (t - idx * dur) / dur;

  let openness = 0;
  if (idx === 0) openness = FORMA.smoothstep(0, 1, local);
  else if (idx === 1) openness = 1 + Math.sin(local * Math.PI * 2) * 0.03;
  else openness = 1 - FORMA.smoothstep(0, 1, local);

  phaseEl.textContent = labels[idx];
  timerEl.textContent = Math.max(0.1, dur - (t - idx * dur)).toFixed(1) + 's';
  dots.forEach((d, i) => d.classList.toggle('is-now', i === idx));

  const rot = openness * 60 + elapsed * 7;
  flower.style.transform = 'rotate(' + rot.toFixed(2) + 'deg)';
  halo.style.transform = 'scale(' + (0.68 + openness * 0.45).toFixed(3) + ')';
  halo.style.opacity = (0.16 + openness * 0.28).toFixed(3);

  const spread = 6 + openness * 26;
  const sc = 0.62 + openness * 0.46;
  for (let i = 0; i < petals.length; i++) {
    const p = petals[i];
    const x = Math.cos(p.angle) * spread;
    const y = Math.sin(p.angle) * spread;
    p.el.style.transform = 'translate(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px) scale(' + sc.toFixed(3) + ')';
  }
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
    summaryZh: '暗夜睡眠周期四阶段分布条，交互式悬停或点击深睡、核心、REM 与清醒段即刻聚焦时长与占比。',
    summaryEn: 'Segmented Deep / Core / REM / Awake sleep bar with interactive stage spotlight and duration readout.',
    tags: ['微交互', '暗黑质感', '暗色模式', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'totalMins', labelZh: '总睡眠(分)', labelEn: 'Sleep Minutes', type: 'range', defaultValue: 462, min: 300, max: 580, step: 12 },
      { key: 'deepShare', labelZh: '深睡占比(%)', labelEn: 'Deep Share %', type: 'range', defaultValue: 22, min: 10, max: 35, step: 1 },
    ],
    designNotes: {
      intentZh: '延续 Apple Health 睡眠蓝紫光谱，将整夜睡眠结构提炼为一条可触控聚焦的占比分布条。',
      intentEn: 'Distills overnight sleep architecture into an Apple Health-inspired interactive segmented bar.',
      useCasesZh: ['穿戴睡眠晨报卡', '健康周报阶段统计', '智能床垫睡眠评分'],
      useCasesEn: ['Morning sleep recaps', 'Health stage breakdowns', 'Smart mattress analytics'],
      engineeringZh: ['点击或悬停任一阶段平滑放大当前段高度并降低非选段透明度，同时滚动时长读数。'],
      engineeringEn: ['Highlights the inspected stage via vertical scale Spring while dimming peers and updating hours/percentage.'],
    },
    html: `
<div class="ssb-card" id="ssbCard">
  <div class="ssb-head">
    <div>
      <div class="ssb-kicker">SLEEP ARCHITECTURE</div>
      <div class="ssb-total mono" id="ssbTotal">7h 42m</div>
    </div>
    <div class="ssb-focus" id="ssbFocus">
      <span class="ssb-focus-name" id="ssbFocusName">Deep Sleep</span>
      <span class="ssb-focus-val mono" id="ssbFocusVal">1h 42m · 22%</span>
    </div>
  </div>
  <div class="ssb-bar" id="ssbBar">
    <button class="ssb-seg is-active" data-i="0" style="--seg:#4f46e5"></button>
    <button class="ssb-seg" data-i="1" style="--seg:#0ea5e9"></button>
    <button class="ssb-seg" data-i="2" style="--seg:#38bdf8"></button>
    <button class="ssb-seg" data-i="3" style="--seg:#fb923c"></button>
  </div>
  <div class="ssb-legend" id="ssbLegend">
    <button class="ssb-leg is-active" data-i="0"><i style="background:#4f46e5"></i><span>Deep</span><strong class="mono">22%</strong></button>
    <button class="ssb-leg" data-i="1"><i style="background:#0ea5e9"></i><span>Core</span><strong class="mono">50%</strong></button>
    <button class="ssb-leg" data-i="2"><i style="background:#38bdf8"></i><span>REM</span><strong class="mono">22%</strong></button>
    <button class="ssb-leg" data-i="3"><i style="background:#fb923c"></i><span>Awake</span><strong class="mono">6%</strong></button>
  </div>
</div>`,
    css: `
.ssb-card {
  width: 424px;
  border-radius: 26px;
  padding: 20px 22px 18px;
  background: linear-gradient(160deg, #131622, #090b12);
  border: 1px solid rgba(255,255,255,0.12);
  box-shadow: 0 24px 48px rgba(0,0,0,0.56);
}
[data-theme="light"] .ssb-card {
  background: #ffffff;
  border-color: rgba(0,0,0,0.09);
  box-shadow: 0 18px 36px rgba(15,23,42,0.1);
}
.ssb-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 18px;
}
.ssb-kicker {
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--ink-3);
}
.ssb-total {
  font-size: 30px;
  font-weight: 750;
  line-height: 1.05;
  letter-spacing: -0.03em;
  color: var(--ink);
}
.ssb-focus {
  text-align: right;
  padding: 6px 12px;
  border-radius: 13px;
  background: rgba(255,255,255,0.06);
  border: 1px solid var(--line);
  will-change: transform;
}
[data-theme="light"] .ssb-focus {
  background: #f4f6fa;
}
.ssb-focus-name {
  display: block;
  font-size: 10.5px;
  font-weight: 700;
  color: #818cf8;
}
.ssb-focus-val {
  font-size: 12.5px;
  font-weight: 700;
  color: var(--ink);
}
.ssb-bar {
  display: flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  margin-bottom: 14px;
}
.ssb-seg {
  appearance: none;
  border: none;
  height: 18px;
  border-radius: 9px;
  background: var(--seg);
  cursor: pointer;
  opacity: 0.42;
  will-change: transform;
  transition: opacity 200ms ease, box-shadow 200ms ease;
}
.ssb-seg.is-active {
  opacity: 1;
  box-shadow: 0 0 18px var(--seg);
}
.ssb-legend {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
}
.ssb-leg {
  appearance: none;
  border: 1px solid transparent;
  background: transparent;
  padding: 6px 6px;
  border-radius: 11px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  cursor: pointer;
  color: var(--ink-2);
  font-size: 11px;
  transition: background-color 180ms ease, border-color 180ms ease;
}
.ssb-leg.is-active {
  background: rgba(255,255,255,0.06);
  border-color: var(--line);
  color: var(--ink);
}
[data-theme="light"] .ssb-leg.is-active {
  background: #f3f4f6;
}
.ssb-leg i {
  width: 14px;
  height: 4px;
  border-radius: 99px;
  display: block;
  margin-bottom: 2px;
}
.ssb-leg strong {
  font-size: 12px;
  color: var(--ink);
}
`,
    js: `
const card = document.getElementById('ssbCard');
const totalEl = document.getElementById('ssbTotal');
const focusBox = document.getElementById('ssbFocus');
const focusName = document.getElementById('ssbFocusName');
const focusVal = document.getElementById('ssbFocusVal');
const segs = Array.from(card.querySelectorAll('.ssb-seg'));
const legs = Array.from(card.querySelectorAll('.ssb-leg'));
const idle = FORMA.createIdleController(card, 2300);

const stages = [
  { name: 'Deep Sleep', color: '#818cf8' },
  { name: 'Core Sleep', color: '#0ea5e9' },
  { name: 'REM Stage', color: '#38bdf8' },
  { name: 'Awake', color: '#fb923c' },
];

let active = 0;
const segSp = segs.map((_, i) => new FORMA.Spring(i === 0 ? 1.38 : 1, { stiffness: 280, damping: 18 }));
const boxSp = new FORMA.Spring(1, { stiffness: 320, damping: 16 });

function getShares() {
  const deep = FORMA.clamp(Math.round(Number(FORMA.params.deepShare) || 22), 10, 35);
  const awake = 6;
  const rem = 22;
  const core = Math.max(20, 100 - deep - rem - awake);
  return [deep, core, rem, awake];
}

function fmtMins(m) {
  const h = Math.floor(m / 60);
  const r = Math.round(m % 60);
  return (h > 0 ? h + 'h ' : '') + r + 'm';
}

function selectStage(idx) {
  active = idx;
  const total = Number(FORMA.params.totalMins) || 462;
  const shares = getShares();
  totalEl.textContent = fmtMins(total);

  segs.forEach((s, i) => {
    s.style.flex = String(shares[i]);
    s.classList.toggle('is-active', i === idx);
    segSp[i].set(i === idx ? 1.42 : 0.94);
  });
  legs.forEach((l, i) => {
    l.classList.toggle('is-active', i === idx);
    l.querySelector('strong').textContent = shares[i] + '%';
  });

  const stageMins = (total * shares[idx]) / 100;
  focusName.textContent = stages[idx].name;
  focusName.style.color = stages[idx].color;
  focusVal.textContent = fmtMins(stageMins) + ' · ' + shares[idx] + '%';
  boxSp.value = 0.92;
  boxSp.target = 1;
  boxSp.impulse(2.4);
}

segs.forEach((s, i) => {
  s.addEventListener('pointerenter', () => { idle.markInput(); selectStage(i); });
  s.addEventListener('pointerdown', () => { idle.markInput(); selectStage(i); });
});
legs.forEach((l, i) => {
  l.addEventListener('pointerdown', () => { idle.markInput(); selectStage(i); });
});

FORMA.onUpdate(() => selectStage(active));
selectStage(0);

let lastStep = -1;
FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const step = Math.floor(t / 1.8);
    if (step !== lastStep) {
      lastStep = step;
      selectStage(step % 4);
    }
  }
  for (let i = 0; i < segs.length; i++) {
    const sy = segSp[i].step(dt);
    segs[i].style.transform = 'scaleY(' + sy.toFixed(3) + ')';
  }
  focusBox.style.transform = 'scale(' + boxSp.step(dt).toFixed(3) + ')';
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
    summaryZh: '透亮玻璃水杯液态饮水微件，点击 +250ml 触发双层波浪晃动冲量与升腾气泡，满杯自动庆贺重置。',
    summaryEn: 'Interactive glass vessel filling with sloshing dual-layer liquid waves and micro-bubbles on +250ml tap.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '水波主色', labelEn: 'Water Color', type: 'color', defaultValue: '#0ea5e9' },
      { key: 'cupMl', labelZh: '单杯容量', labelEn: 'Cup Size (ml)', type: 'range', defaultValue: 250, min: 150, max: 400, step: 50, unit: 'ml' },
      { key: 'goalMl', labelZh: '每日目标', labelEn: 'Daily Goal', type: 'range', defaultValue: 2000, min: 1200, max: 3000, step: 200, unit: 'ml' },
    ],
    designNotes: {
      intentZh: '让枯燥的每日饮水记录拥有真实倾倒晃动的水体动感，激发持续打卡意愿。',
      intentEn: 'Turns hydration logging into a tactile glass-filling ritual with spring wave slosh and rising bubbles.',
      useCasesZh: ['健康饮水打卡小组件', 'Apple Watch 喝水提醒', '运动补水记录卡片'],
      useCasesEn: ['Daily hydration trackers', 'Watch water-log widgets', 'Workout fluid intake'],
      engineeringZh: ['液面高度 Spring 与波幅冲量 Spring 叠加双频正弦路径，在 SVG clipPath 玻璃杯内实时渲染。'],
      engineeringEn: ['Combines level Spring and slosh-amplitude Spring to synthesize dual sine waves clipped inside the glass silhouette.'],
    },
    html: `
<div class="hga-card" id="hgaCard">
  <div class="hga-vessel">
    <svg viewBox="0 0 116 146" width="112" height="142">
      <defs>
        <clipPath id="hgaClip">
          <path d="M16 12 L100 12 L90 130 C89 136 84 140 78 140 L38 140 C32 140 27 136 26 130 Z" />
        </clipPath>
      </defs>
      <path d="M16 12 L100 12 L90 130 C89 136 84 140 78 140 L38 140 C32 140 27 136 26 130 Z" fill="rgba(14,165,233,0.08)" />
      <g clip-path="url(#hgaClip)">
        <path id="hgaWaveBack" fill="var(--accent)" opacity="0.38" />
        <path id="hgaWaveFront" fill="var(--accent)" opacity="0.88" />
        <circle id="hgaB1" cx="44" cy="110" r="3" fill="rgba(255,255,255,0.65)" />
        <circle id="hgaB2" cx="68" cy="122" r="2.2" fill="rgba(255,255,255,0.6)" />
        <circle id="hgaB3" cx="56" cy="96" r="2.5" fill="rgba(255,255,255,0.55)" />
      </g>
      <path d="M16 12 L100 12 L90 130 C89 136 84 140 78 140 L38 140 C32 140 27 136 26 130 Z" fill="none" stroke="var(--line-strong)" stroke-width="2.4" stroke-linejoin="round" />
      <path d="M26 24 L32 122" stroke="rgba(255,255,255,0.55)" stroke-width="3" stroke-linecap="round" />
    </svg>
  </div>
  <div class="hga-side">
    <div class="hga-kicker">HYDRATION</div>
    <div class="hga-val"><span class="mono" id="hgaMl">1,250</span><span class="hga-unit">ml</span></div>
    <div class="hga-sub mono" id="hgaGoal">of 2,000 ml · 63%</div>
    <button class="hga-btn" id="hgaAdd">+ 250 ml</button>
  </div>
</div>`,
    css: `
.hga-card {
  width: 374px;
  border-radius: 28px;
  padding: 18px 24px 18px 20px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 18px 38px rgba(15,23,42,0.09);
  display: flex;
  align-items: center;
  gap: 22px;
  cursor: pointer;
}
[data-theme="dark"] .hga-card {
  box-shadow: 0 22px 46px rgba(0,0,0,0.52);
}
.hga-vessel {
  width: 112px;
  height: 142px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}
.hga-side {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.hga-kicker {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--ink-3);
}
.hga-val {
  display: flex;
  align-items: baseline;
  gap: 4px;
  font-size: 32px;
  font-weight: 750;
  line-height: 1;
  letter-spacing: -0.03em;
  color: var(--ink);
}
.hga-unit {
  font-size: 13px;
  font-weight: 600;
  color: var(--ink-2);
}
.hga-sub {
  font-size: 11.5px;
  color: var(--ink-2);
  margin-bottom: 6px;
}
.hga-btn {
  appearance: none;
  border: none;
  padding: 10px 16px;
  border-radius: 14px;
  background: var(--accent);
  color: #ffffff;
  font-size: 13.5px;
  font-weight: 700;
  cursor: pointer;
  width: fit-content;
  box-shadow: 0 10px 22px rgba(14,165,233,0.34);
  will-change: transform;
}
`,
    js: `
const card = document.getElementById('hgaCard');
const addBtn = document.getElementById('hgaAdd');
const waveFront = document.getElementById('hgaWaveFront');
const waveBack = document.getElementById('hgaWaveBack');
const mlEl = document.getElementById('hgaMl');
const goalEl = document.getElementById('hgaGoal');
const bubbles = [document.getElementById('hgaB1'), document.getElementById('hgaB2'), document.getElementById('hgaB3')];
const idle = FORMA.createIdleController(card, 2400);

let ml = 1000;
const levelSp = new FORMA.Spring(0.5, { stiffness: 120, damping: 16 });
const sloshSp = new FORMA.Spring(0, { stiffness: 180, damping: 7 });
const btnSp = new FORMA.Spring(1, { stiffness: 360, damping: 15 });

function addCup() {
  const cup = Number(FORMA.params.cupMl) || 250;
  const goal = Number(FORMA.params.goalMl) || 2000;
  ml = ml >= goal ? cup : Math.min(goal, ml + cup);
  levelSp.set(ml / goal);
  sloshSp.impulse(12);
  btnSp.value = 0.88;
  btnSp.target = 1;
  btnSp.impulse(3.2);
}

function syncBtn() {
  const cup = Number(FORMA.params.cupMl) || 250;
  addBtn.textContent = '+ ' + cup + ' ml';
}
syncBtn();
FORMA.onUpdate(syncBtn);

card.addEventListener('pointerdown', () => {
  idle.markInput();
  addCup();
});

function buildWavePath(yBase, amp, phase) {
  let d = 'M 10 ' + yBase.toFixed(1);
  for (let x = 10; x <= 106; x += 6) {
    const y = yBase + Math.sin(x * 0.085 + phase) * amp;
    d += ' L ' + x + ' ' + y.toFixed(1);
  }
  return d + ' L 106 146 L 10 146 Z';
}

let lastStep = -1;
FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const goal = Number(FORMA.params.goalMl) || 2000;

  if (idle.idle) {
    const step = Math.floor(t / 1.9);
    if (step !== lastStep) {
      lastStep = step;
      addCup();
    }
  }

  const lvl = FORMA.clamp(levelSp.step(dt), 0.04, 1);
  const slosh = Math.abs(sloshSp.step(dt));
  const bs = btnSp.step(dt);

  const yBase = 136 - lvl * 114;
  const amp = 2.6 + Math.min(9.5, slosh * 1.4);
  waveFront.setAttribute('d', buildWavePath(yBase, amp, t * 3.8));
  waveBack.setAttribute('d', buildWavePath(yBase - 2, amp * 0.85, -t * 2.9 + 1.4));

  for (let i = 0; i < bubbles.length; i++) {
    const prog = (t * (0.45 + i * 0.14) + i * 0.37) % 1;
    const by = 138 - prog * (132 - yBase);
    const bx = 40 + i * 16 + Math.sin(t * 3 + i * 2) * 3;
    bubbles[i].setAttribute('cx', bx.toFixed(1));
    bubbles[i].setAttribute('cy', by.toFixed(1));
    bubbles[i].setAttribute('opacity', (by > yBase + 6 ? (1 - prog) * 0.75 : 0).toFixed(2));
  }

  const shownMl = Math.round(lvl * goal);
  mlEl.textContent = shownMl.toLocaleString('en-US');
  goalEl.textContent = 'of ' + goal.toLocaleString('en-US') + ' ml · ' + Math.round(lvl * 100) + '%';
  addBtn.style.transform = 'scale(' + bs.toFixed(3) + ')';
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
    summaryZh: '建筑感电动百叶窗开合控制盒，拖拽底杆时 8 片金属叶片在弹簧驱动下顺滑翻转并透出晴空日光。',
    summaryEn: 'Architectural window blind slats opening and tilting smoothly via spring physics as handle drags.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '日光色温', labelEn: 'Daylight Hue', type: 'color', defaultValue: '#38bdf8' },
      { key: 'slatCount', labelZh: '叶片片数', labelEn: 'Slat Count', type: 'range', defaultValue: 8, min: 5, max: 11, step: 1 },
    ],
    designNotes: {
      intentZh: '直接操控窗扇本身来调节开合与透光率，将物理百叶结构映射为直观可拖拉的智能家居卡片。',
      intentEn: 'Turns the window blind itself into a direct-manipulation HomeKit control with live daylight luminance.',
      useCasesZh: ['HomeKit 电动窗帘控制', '会议室遮阳帘面板', '酒店智能遮光调节'],
      useCasesEn: ['HomeKit motorized blinds', 'Smart shade panels', 'Architectural daylight controls'],
      engineeringZh: ['单值开合 Spring 同时驱动叶片旋转厚度、收拢高度与背景天空日光透明度。'],
      engineeringEn: ['A single openness Spring drives slat compression, tilt thickness, and sunlit sky backdrop intensity.'],
    },
    html: `
<div class="cbs-card" id="cbsCard">
  <div class="cbs-window" id="cbsWin">
    <div class="cbs-sky" id="cbsSky"><div class="cbs-sun"></div></div>
    <div class="cbs-slats" id="cbsSlats"></div>
    <div class="cbs-bar" id="cbsBar"><span class="cbs-grip"></span></div>
  </div>
  <div class="cbs-side">
    <div class="cbs-kicker">LIVING WINDOW</div>
    <div class="cbs-pct mono" id="cbsPct">58%</div>
    <div class="cbs-state" id="cbsState">Partially Open</div>
    <div class="cbs-sub">Drag blind bar up or down to tilt &amp; raise slats.</div>
  </div>
</div>`,
    css: `
.cbs-card {
  width: 396px;
  border-radius: 28px;
  padding: 18px 22px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 18px 38px rgba(15,23,42,0.09);
  display: flex;
  align-items: center;
  gap: 22px;
}
[data-theme="dark"] .cbs-card {
  box-shadow: 0 22px 46px rgba(0,0,0,0.52);
}
.cbs-window {
  position: relative;
  width: 158px;
  height: 174px;
  flex-shrink: 0;
  border-radius: 18px;
  overflow: hidden;
  border: 2px solid var(--line-strong);
  background: #0f172a;
  cursor: ns-resize;
  touch-action: none;
}
.cbs-sky {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, var(--accent) 0%, #bae6fd 58%, #fef3c7 100%);
}
.cbs-sun {
  position: absolute;
  right: 22px;
  top: 20px;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: #fffbeb;
  box-shadow: 0 0 28px #fde047;
}
.cbs-slats {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding: 6px 6px 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  pointer-events: none;
}
.cbs-slat {
  width: 100%;
  height: 14px;
  border-radius: 4px;
  background: linear-gradient(180deg, #f8fafc, #cbd5e1);
  box-shadow: 0 2px 4px rgba(15,23,42,0.22);
  transform-origin: center;
}
[data-theme="dark"] .cbs-slat {
  background: linear-gradient(180deg, #3f4350, #232630);
}
.cbs-bar {
  position: absolute;
  left: 6px;
  right: 6px;
  height: 12px;
  border-radius: 6px;
  background: var(--card-bg);
  border: 1px solid var(--line-strong);
  box-shadow: 0 4px 10px rgba(0,0,0,0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}
.cbs-grip {
  width: 28px;
  height: 3px;
  border-radius: 99px;
  background: var(--ink-3);
}
.cbs-side {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.cbs-kicker {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--ink-3);
}
.cbs-pct {
  font-size: 38px;
  font-weight: 750;
  line-height: 1;
  letter-spacing: -0.04em;
  color: var(--ink);
}
.cbs-state {
  font-size: 13px;
  font-weight: 700;
  color: var(--accent);
}
.cbs-sub {
  font-size: 11.5px;
  line-height: 1.4;
  color: var(--ink-2);
}
`,
    js: `
const win = document.getElementById('cbsWin');
const sky = document.getElementById('cbsSky');
const slatsWrap = document.getElementById('cbsSlats');
const bar = document.getElementById('cbsBar');
const pctEl = document.getElementById('cbsPct');
const stateEl = document.getElementById('cbsState');
const idle = FORMA.createIdleController(document.getElementById('cbsCard'), 2300);

let slatEls = [];
function buildSlats() {
  const n = Math.round(Number(FORMA.params.slatCount) || 8);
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

const openSp = new FORMA.Spring(0.56, { stiffness: 150, damping: 20 });
let dragging = false;

function scrub(clientY) {
  const r = win.getBoundingClientRect();
  const closedRatio = FORMA.clamp((clientY - r.top) / r.height, 0.12, 0.96);
  openSp.set(1 - (closedRatio - 0.12) / 0.84);
}

win.addEventListener('pointerdown', (e) => { idle.markInput(); dragging = true; scrub(e.clientY); });
window.addEventListener('pointermove', (e) => { if (!dragging) return; idle.markInput(); scrub(e.clientY); });
window.addEventListener('pointerup', () => { dragging = false; });

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    openSp.set(0.5 + Math.sin(t * 0.85) * 0.46);
  }
  const open = FORMA.clamp(openSp.step(dt), 0, 1);
  const closed = 1 - open;
  const H = 170;
  const coverH = 26 + closed * (H - 36);
  slatsWrap.style.height = (coverH - 8).toFixed(1) + 'px';
  bar.style.top = (coverH - 6).toFixed(1) + 'px';

  const tiltScale = 0.28 + closed * 0.72;
  for (let i = 0; i < slatEls.length; i++) {
    slatEls[i].style.transform = 'scaleY(' + tiltScale.toFixed(3) + ')';
  }
  sky.style.opacity = (0.35 + open * 0.65).toFixed(3);
  pctEl.textContent = Math.round(open * 100) + '%';
  stateEl.textContent = open > 0.86 ? 'Full Daylight' : (open < 0.15 ? 'Privacy Closed' : 'Partially Open');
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
    summaryZh: '精密五叶新风风扇控钮，在关闭、1、2、3 与强劲档位间平滑加减速旋转并伴随气流光环。',
    summaryEn: 'Precision 5-blade fan rotor smoothly accelerating across Off / 1 / 2 / 3 / Turbo speed levels.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '风速强调色', labelEn: 'Airflow Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'turboRpm', labelZh: '强劲转速倍率', labelEn: 'Turbo Speed', type: 'range', defaultValue: 1.0, min: 0.6, max: 1.6, step: 0.1 },
    ],
    designNotes: {
      intentZh: '用真实角速度惯性代替生硬的 CSS 匀速旋转，让每一档风速切换都具备电机加减速质感。',
      intentEn: 'Models true angular velocity inertia across five fan speeds rather than abrupt CSS animation swaps.',
      useCasesZh: ['智能新风与空气净化器', '车载空调风量控件', '桌面智能风扇控制器'],
      useCasesEn: ['Air purifier fan controls', 'Smart HVAC speed pills', 'Automotive climate UI'],
      engineeringZh: ['用角速度 Spring 积分累加旋转角度，并根据当前转速动态调制风流光环透明度与 CFM 读数。'],
      engineeringEn: ['Integrates a spring-damped angular velocity to accumulate rotor angle and scale airflow ring opacity.'],
    },
    html: `
<div class="fsb-card" id="fsbCard">
  <div class="fsb-top">
    <div class="fsb-rotor-box">
      <div class="fsb-wind" id="fsbWind"></div>
      <svg class="fsb-svg" id="fsbRotor" viewBox="0 0 120 120" width="106" height="106">
        <g fill="var(--ink)" opacity="0.88">
          <path d="M60 60 C52 38 42 18 60 12 C76 16 74 40 60 60 Z" transform="rotate(0 60 60)" />
          <path d="M60 60 C52 38 42 18 60 12 C76 16 74 40 60 60 Z" transform="rotate(72 60 60)" />
          <path d="M60 60 C52 38 42 18 60 12 C76 16 74 40 60 60 Z" transform="rotate(144 60 60)" />
          <path d="M60 60 C52 38 42 18 60 12 C76 16 74 40 60 60 Z" transform="rotate(216 60 60)" />
          <path d="M60 60 C52 38 42 18 60 12 C76 16 74 40 60 60 Z" transform="rotate(288 60 60)" />
        </g>
        <circle cx="60" cy="60" r="14" fill="var(--card-bg)" stroke="var(--accent)" stroke-width="3.5" />
        <circle cx="60" cy="60" r="4.5" fill="var(--accent)" />
      </svg>
    </div>
    <div class="fsb-meta">
      <div class="fsb-kicker">FRESH AIR PURIFIER</div>
      <div class="fsb-mode" id="fsbMode">Speed 2</div>
      <div class="fsb-cfm mono" id="fsbCfm">240 m³/h · 31 dB</div>
    </div>
  </div>
  <div class="fsb-pills" id="fsbPills">
    <button class="fsb-pill" data-lvl="0">Off</button>
    <button class="fsb-pill" data-lvl="1">1</button>
    <button class="fsb-pill is-active" data-lvl="2">2</button>
    <button class="fsb-pill" data-lvl="3">3</button>
    <button class="fsb-pill" data-lvl="4">Turbo</button>
  </div>
</div>`,
    css: `
.fsb-card {
  width: 394px;
  border-radius: 28px;
  padding: 18px 20px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 18px 38px rgba(15,23,42,0.09);
}
[data-theme="dark"] .fsb-card {
  box-shadow: 0 22px 46px rgba(0,0,0,0.52);
}
.fsb-top {
  display: flex;
  align-items: center;
  gap: 18px;
  margin-bottom: 16px;
}
.fsb-rotor-box {
  position: relative;
  width: 112px;
  height: 112px;
  border-radius: 50%;
  background: var(--card-surface);
  border: 1px solid var(--line);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.fsb-wind {
  position: absolute;
  inset: -6px;
  border-radius: 50%;
  border: 2px dashed var(--accent);
  opacity: 0.35;
  pointer-events: none;
  will-change: transform, opacity;
}
.fsb-svg {
  will-change: transform;
}
.fsb-kicker {
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--ink-3);
}
.fsb-mode {
  font-size: 24px;
  font-weight: 750;
  letter-spacing: -0.025em;
  color: var(--ink);
  margin: 2px 0;
}
.fsb-cfm {
  font-size: 12px;
  color: var(--ink-2);
}
.fsb-pills {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;
  padding: 4px;
  border-radius: 15px;
  background: var(--card-surface);
  border: 1px solid var(--line);
}
.fsb-pill {
  appearance: none;
  border: none;
  background: transparent;
  padding: 9px 4px;
  border-radius: 11px;
  font-size: 12px;
  font-weight: 700;
  color: var(--ink-2);
  cursor: pointer;
  transition: background-color 180ms ease, color 180ms ease, transform 130ms ease;
}
.fsb-pill:active { transform: scale(0.92); }
.fsb-pill.is-active {
  background: var(--accent);
  color: #ffffff;
  box-shadow: 0 6px 14px rgba(0,122,255,0.28);
}
`,
    js: `
const card = document.getElementById('fsbCard');
const rotor = document.getElementById('fsbRotor');
const wind = document.getElementById('fsbWind');
const modeEl = document.getElementById('fsbMode');
const cfmEl = document.getElementById('fsbCfm');
const pills = Array.from(card.querySelectorAll('.fsb-pill'));
const idle = FORMA.createIdleController(card, 2300);

const specs = [
  { name: 'Standby', rpm: 0, cfm: 0, db: 18 },
  { name: 'Speed 1 · Quiet', rpm: 140, cfm: 120, db: 23 },
  { name: 'Speed 2 · Auto', rpm: 280, cfm: 240, db: 31 },
  { name: 'Speed 3 · High', rpm: 460, cfm: 390, db: 41 },
  { name: 'Turbo Boost', rpm: 740, cfm: 560, db: 52 },
];

let level = 2;
const velSp = new FORMA.Spring(280, { stiffness: 65, damping: 14 });
let angle = 0;

function setLevel(lvl) {
  level = lvl;
  pills.forEach((p, i) => p.classList.toggle('is-active', i === lvl));
  modeEl.textContent = specs[lvl].name;
  cfmEl.textContent = specs[lvl].cfm + ' m³/h · ' + specs[lvl].db + ' dB';
}

pills.forEach((p, i) => {
  p.addEventListener('pointerdown', () => {
    idle.markInput();
    setLevel(i);
  });
});
setLevel(2);

let lastStep = -1;
const demoSeq = [1, 2, 4, 3, 0, 2];
FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const mult = Number(FORMA.params.turboRpm) || 1.0;
  if (idle.idle) {
    const step = Math.floor(t / 1.9);
    if (step !== lastStep) {
      lastStep = step;
      setLevel(demoSeq[step % demoSeq.length]);
    }
  }
  velSp.set(specs[level].rpm * mult);
  const vel = Math.max(0, velSp.step(dt));
  angle = (angle + vel * dt) % 360;
  rotor.style.transform = 'rotate(' + angle.toFixed(1) + 'deg)';
  wind.style.transform = 'rotate(' + (-angle * 0.45).toFixed(1) + 'deg)';
  wind.style.opacity = FORMA.clamp(vel / 620, 0, 0.72).toFixed(3);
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
    summaryZh: 'HomeKit 风格竖向建筑氛围调光柱，随拖拉亮度百分比等比辐射温暖琥珀环境光晕。',
    summaryEn: 'Vertical dimmer column radiating warm amber architectural glow proportionally to brightness.',
    tags: ['微交互', '暗黑质感', '暗色模式', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '暖光色泽', labelEn: 'Lamp Hue', type: 'color', defaultValue: '#f59e0b' },
      { key: 'kelvin', labelZh: '色温 (K)', labelEn: 'Color Temp', type: 'range', defaultValue: 2700, min: 2000, max: 5000, step: 100, unit: 'K' },
    ],
    designNotes: {
      intentZh: '以极具实体触感的竖直光柱取代细窄滑条，在拖动同时以卡片周身琥珀光晕预览室内亮度。',
      intentEn: 'Replaces thin sliders with a sculpted HomeKit vertical dimmer column casting live ambient warmth.',
      useCasesZh: ['HomeKit 卧室台灯调光', '壁灯与灯带无级控制', '酒店床头氛围控制'],
      useCasesEn: ['HomeKit dimmer controls', 'Smart lamp overlays', 'Bedside ambient panels'],
      engineeringZh: ['亮度 Spring 同步映射光柱填充高度、外围径向环境光晕与瓦特功耗估算。'],
      engineeringEn: ['One brightness Spring synchronizes column fill height, ambient radial glow, and wattage estimate.'],
    },
    html: `
<div class="ald-card" id="aldCard">
  <div class="ald-aura" id="aldAura"></div>
  <div class="ald-col" id="aldCol">
    <div class="ald-fill" id="aldFill"></div>
    <div class="ald-bulb" id="aldBulb">☀</div>
  </div>
  <div class="ald-info">
    <div class="ald-kicker">DESK AMBIENT LAMP</div>
    <div class="ald-pct mono" id="aldPct">74%</div>
    <div class="ald-temp mono" id="aldTemp">2700K · Warm Amber</div>
    <div class="ald-sub" id="aldPower">6.8 W · Drag column vertically</div>
  </div>
</div>`,
    css: `
.ald-card {
  position: relative;
  width: 374px;
  height: 214px;
  border-radius: 28px;
  padding: 20px 26px;
  background: linear-gradient(155deg, #171512, #090807);
  border: 1px solid rgba(255,255,255,0.12);
  box-shadow: 0 24px 48px rgba(0,0,0,0.58);
  display: flex;
  align-items: center;
  gap: 26px;
  overflow: hidden;
}
[data-theme="light"] .ald-card {
  background: #ffffff;
  border-color: rgba(0,0,0,0.09);
  box-shadow: 0 18px 36px rgba(15,23,42,0.1);
}
.ald-aura {
  position: absolute;
  left: -30px;
  top: 50%;
  width: 240px;
  height: 240px;
  margin-top: -120px;
  border-radius: 50%;
  background: radial-gradient(circle, var(--accent) 0%, transparent 70%);
  filter: blur(26px);
  opacity: 0.35;
  pointer-events: none;
}
.ald-col {
  position: relative;
  z-index: 2;
  width: 78px;
  height: 170px;
  flex-shrink: 0;
  border-radius: 24px;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.15);
  overflow: hidden;
  display: flex;
  align-items: flex-end;
  cursor: ns-resize;
  touch-action: none;
}
[data-theme="light"] .ald-col {
  background: #eceef2;
  border-color: rgba(15,23,42,0.1);
}
.ald-fill {
  width: 100%;
  height: 74%;
  background: linear-gradient(0deg, var(--accent), #fde68a);
  box-shadow: 0 0 24px var(--accent);
}
.ald-bulb {
  position: absolute;
  bottom: 14px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 20px;
  color: #1c1917;
  pointer-events: none;
}
.ald-info {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.ald-kicker {
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--ink-3);
}
.ald-pct {
  font-size: 42px;
  font-weight: 750;
  line-height: 1;
  letter-spacing: -0.04em;
  color: var(--ink);
}
.ald-temp {
  font-size: 12px;
  font-weight: 700;
  color: var(--accent);
}
.ald-sub {
  font-size: 11.5px;
  color: var(--ink-2);
}
`,
    js: `
const card = document.getElementById('aldCard');
const col = document.getElementById('aldCol');
const fill = document.getElementById('aldFill');
const aura = document.getElementById('aldAura');
const pctEl = document.getElementById('aldPct');
const tempEl = document.getElementById('aldTemp');
const powerEl = document.getElementById('aldPower');
const idle = FORMA.createIdleController(card, 2300);

const briSp = new FORMA.Spring(0.72, { stiffness: 180, damping: 22 });
let dragging = false;

function scrub(clientY) {
  const r = col.getBoundingClientRect();
  briSp.set(FORMA.clamp(1 - (clientY - r.top) / r.height, 0, 1));
}

col.addEventListener('pointerdown', (e) => { idle.markInput(); dragging = true; scrub(e.clientY); });
window.addEventListener('pointermove', (e) => { if (!dragging) return; idle.markInput(); scrub(e.clientY); });
window.addEventListener('pointerup', () => { dragging = false; });

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const k = Math.round(Number(FORMA.params.kelvin) || 2700);
  if (idle.idle) {
    briSp.set(0.54 + Math.sin(t * 0.9) * 0.42);
  }
  const b = FORMA.clamp(briSp.step(dt), 0, 1);
  fill.style.height = (b * 100).toFixed(1) + '%';
  aura.style.opacity = (b * 0.48).toFixed(3);
  aura.style.transform = 'scale(' + (0.7 + b * 0.45).toFixed(3) + ')';
  pctEl.textContent = b < 0.02 ? 'Off' : Math.round(b * 100) + '%';
  const tone = k < 3000 ? 'Warm Amber' : (k < 4000 ? 'Neutral Soft' : 'Crisp Daylight');
  tempEl.textContent = k + 'K · ' + tone;
  powerEl.textContent = (b * 9.2).toFixed(1) + ' W · Drag column vertically';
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
    summaryZh: '清新环境空气质量卡片，翡翠呼吸指示光环配合连续光谱刻度条与 PM2.5 / 湿度读数。',
    summaryEn: 'Clean AQI spectrum meter with softly breathing emerald AQI 24 · Good indicator and PM2.5 readout.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'aqi', labelZh: '基准 AQI', labelEn: 'Target AQI', type: 'range', defaultValue: 24, min: 5, max: 240, step: 5 },
      { key: 'humidity', labelZh: '相对湿度(%)', labelEn: 'Humidity %', type: 'range', defaultValue: 48, min: 20, max: 85, step: 1 },
    ],
    designNotes: {
      intentZh: '用缓慢舒展的翡翠呼吸灯传递室内空气洁净度，拖拽光谱即可直观感受各档 AQI 风险警示。',
      intentEn: 'Pairs a gently breathing status halo with a scrubbable EPA AQI spectrum bar.',
      useCasesZh: ['室内环境监测面板', '天气 App 空气质量卡', '新风系统滤芯仪表'],
      useCasesEn: ['Indoor air monitors', 'Weather AQI detail cards', 'Smart purifier dashboards'],
      engineeringZh: ['弹簧平滑 AQI 数值并映射至 EPA 五段色标，呼吸光环频率随空气恶化程度轻微提速。'],
      engineeringEn: ['Maps spring-smoothed AQI across EPA tiers while modulating halo breathe cadence smoothly.'],
    },
    html: `
<div class="aqi-card" id="aqiCard">
  <div class="aqi-top">
    <div class="aqi-left">
      <div class="aqi-orb">
        <span class="aqi-halo" id="aqiHalo"></span>
        <span class="aqi-core" id="aqiCore"></span>
      </div>
      <div>
        <div class="aqi-kicker">AIR QUALITY · STUDIO</div>
        <div class="aqi-title"><span class="mono" id="aqiVal">24</span> · <span id="aqiTier">Good</span></div>
      </div>
    </div>
    <span class="aqi-pm mono" id="aqiPm">PM2.5 5.8</span>
  </div>
  <div class="aqi-bar-wrap" id="aqiBar">
    <div class="aqi-spectrum"></div>
    <div class="aqi-needle" id="aqiNeedle"></div>
  </div>
  <div class="aqi-foot mono">
    <span id="aqiHum">RH 48% · CO₂ 440 ppm</span>
    <span>EPA SCALE 0–300</span>
  </div>
</div>`,
    css: `
.aqi-card {
  width: 404px;
  border-radius: 26px;
  padding: 20px 22px 16px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 18px 36px rgba(15,23,42,0.08);
  cursor: ew-resize;
  touch-action: none;
}
[data-theme="dark"] .aqi-card {
  box-shadow: 0 22px 44px rgba(0,0,0,0.52);
}
.aqi-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
}
.aqi-left {
  display: flex;
  align-items: center;
  gap: 14px;
}
.aqi-orb {
  position: relative;
  width: 34px;
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.aqi-halo {
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  background: #10b981;
  opacity: 0.25;
  will-change: transform, opacity;
}
.aqi-core {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 12px #10b981;
}
.aqi-kicker {
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--ink-3);
}
.aqi-title {
  font-size: 23px;
  font-weight: 750;
  letter-spacing: -0.025em;
  color: var(--ink);
}
.aqi-pm {
  font-size: 11px;
  font-weight: 700;
  padding: 5px 10px;
  border-radius: 99px;
  background: var(--card-surface);
  border: 1px solid var(--line);
  color: var(--ink-2);
}
.aqi-bar-wrap {
  position: relative;
  height: 18px;
  display: flex;
  align-items: center;
}
.aqi-spectrum {
  width: 100%;
  height: 8px;
  border-radius: 99px;
  background: linear-gradient(90deg, #10b981 0%, #eab308 32%, #f97316 58%, #ef4444 78%, #9333ea 100%);
}
.aqi-needle {
  position: absolute;
  left: 0;
  top: 50%;
  width: 16px;
  height: 16px;
  margin: -8px 0 0 -8px;
  border-radius: 50%;
  background: #ffffff;
  border: 3px solid #10b981;
  box-shadow: 0 3px 10px rgba(0,0,0,0.26);
  will-change: transform;
}
.aqi-foot {
  margin-top: 12px;
  display: flex;
  justify-content: space-between;
  font-size: 10.5px;
  color: var(--ink-3);
}
`,
    js: `
const card = document.getElementById('aqiCard');
const bar = document.getElementById('aqiBar');
const halo = document.getElementById('aqiHalo');
const core = document.getElementById('aqiCore');
const valEl = document.getElementById('aqiVal');
const tierEl = document.getElementById('aqiTier');
const pmEl = document.getElementById('aqiPm');
const needle = document.getElementById('aqiNeedle');
const humEl = document.getElementById('aqiHum');
const idle = FORMA.createIdleController(card, 2300);

const aqiSp = new FORMA.Spring(Number(FORMA.params.aqi) || 24, { stiffness: 160, damping: 20 });

FORMA.onUpdate(() => {
  aqiSp.set(Number(FORMA.params.aqi) || 24);
});

function scrub(clientX) {
  const r = bar.getBoundingClientRect();
  aqiSp.set(FORMA.clamp((clientX - r.left) / r.width, 0.02, 0.98) * 280);
}

card.addEventListener('pointerdown', (e) => { idle.markInput(); scrub(e.clientX); });
card.addEventListener('pointermove', (e) => { if (e.buttons > 0) { idle.markInput(); scrub(e.clientX); } });

function getTier(v) {
  if (v <= 50) return { label: 'Good', color: '#10b981' };
  if (v <= 100) return { label: 'Moderate', color: '#eab308' };
  if (v <= 150) return { label: 'Sensitive', color: '#f97316' };
  if (v <= 200) return { label: 'Unhealthy', color: '#ef4444' };
  return { label: 'Hazardous', color: '#9333ea' };
}

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const base = Number(FORMA.params.aqi) || 24;
  if (idle.idle) {
    const ph = (t % 6.2) / 6.2;
    if (ph < 0.52) aqiSp.set(base + Math.sin(t * 2) * 3);
    else if (ph < 0.78) aqiSp.set(84);
    else aqiSp.set(base);
  }
  const v = FORMA.clamp(aqiSp.step(dt), 4, 280);
  const info = getTier(v);
  const ratio = v / 280;

  valEl.textContent = String(Math.round(v));
  tierEl.textContent = info.label;
  tierEl.style.color = info.color;
  core.style.background = info.color;
  core.style.boxShadow = '0 0 12px ' + info.color;
  halo.style.background = info.color;
  needle.style.borderColor = info.color;
  needle.style.transform = 'translateX(' + (ratio * bar.clientWidth).toFixed(2) + 'px)';

  const breathe = 0.5 + 0.5 * Math.sin(t * 2.6);
  halo.style.transform = 'scale(' + (0.8 + breathe * 0.62).toFixed(3) + ')';
  halo.style.opacity = (0.14 + (1 - breathe) * 0.26).toFixed(3);

  pmEl.textContent = 'PM2.5 ' + (v * 0.24).toFixed(1);
  const hum = Math.round(Number(FORMA.params.humidity) || 48);
  humEl.textContent = 'RH ' + hum + '% · CO₂ ' + Math.round(400 + v * 2.4) + ' ppm';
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
    summaryZh: '暗黑新能源电车电池充电上限滑轨，支持拖拽上限标尺并在 80% / 90% / 100% 档位磁吸落位。',
    summaryEn: 'Sleek EV battery gauge with draggable 80% / 90% / 100% magnetic charge cap detent.',
    tags: ['微交互', '暗黑质感', '暗色模式', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '电量能量色', labelEn: 'Battery Glow', type: 'color', defaultValue: '#30d158' },
      { key: 'currentSoc', labelZh: '当前电量(%)', labelEn: 'Current SoC %', type: 'range', defaultValue: 64, min: 18, max: 95, step: 2 },
      { key: 'maxRangeKm', labelZh: '满电续航(km)', labelEn: 'Full Range km', type: 'range', defaultValue: 560, min: 360, max: 760, step: 20 },
    ],
    designNotes: {
      intentZh: '借鉴车载中控充电设定，通过 80% 日常保护与 100% 长途满充磁吸刻度减少电池损耗焦虑。',
      intentEn: 'Emulates EV cabin charging caps with magnetic 80% Daily / 90% / 100% Trip detents.',
      useCasesZh: ['新能源车机充电设置', '车联网手机遥控 App', '家充桩功率调度面板'],
      useCasesEn: ['EV infotainment charge bars', 'Companion mobile EV apps', 'Wallbox charger dashboards'],
      engineeringZh: ['使用 FORMA.magneticSnap 在 0.8 / 0.9 / 1.0 档位提供吸附阻力，同步刷新预估里程。'],
      engineeringEn: ['Uses FORMA.magneticSnap at 0.80 / 0.90 / 1.00 detents while updating projected km range live.'],
    },
    html: `
<div class="ev-card" id="evCard">
  <div class="ev-head">
    <div>
      <div class="ev-kicker">⚡ CHARGING · 11.2 kW AC</div>
      <div class="ev-soc"><span class="mono" id="evSoc">64%</span><span class="ev-range mono" id="evRange">358 km</span></div>
    </div>
    <div class="ev-cap-pill mono" id="evCapPill">LIMIT 80%</div>
  </div>
  <div class="ev-gauge" id="evGauge">
    <div class="ev-track">
      <div class="ev-current" id="evCurrent"></div>
      <div class="ev-target-band" id="evBand"></div>
    </div>
    <div class="ev-ticks mono">
      <span style="left:50%">50%</span>
      <span style="left:80%" class="is-detent">80%</span>
      <span style="left:90%" class="is-detent">90%</span>
      <span style="left:100%" class="is-detent">100%</span>
    </div>
    <div class="ev-handle" id="evHandle">
      <div class="ev-line"></div>
      <div class="ev-knob"></div>
    </div>
  </div>
  <div class="ev-foot">
    <span id="evAdvice">Daily recommended · Preserves cell health</span>
    <span class="mono" id="evCapKm">448 km</span>
  </div>
</div>`,
    css: `
.ev-card {
  width: 424px;
  border-radius: 26px;
  padding: 18px 22px 16px;
  background: linear-gradient(160deg, #14171c, #090b0e);
  border: 1px solid rgba(255,255,255,0.12);
  box-shadow: 0 24px 48px rgba(0,0,0,0.56);
}
[data-theme="light"] .ev-card {
  background: #ffffff;
  border-color: rgba(0,0,0,0.09);
  box-shadow: 0 18px 36px rgba(15,23,42,0.1);
}
.ev-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 18px;
}
.ev-kicker {
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--accent);
}
.ev-soc {
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin-top: 3px;
  font-size: 32px;
  font-weight: 750;
  line-height: 1;
  letter-spacing: -0.03em;
  color: var(--ink);
}
.ev-range {
  font-size: 13px;
  font-weight: 600;
  color: var(--ink-2);
}
.ev-cap-pill {
  padding: 5px 11px;
  border-radius: 99px;
  font-size: 11px;
  font-weight: 800;
  color: var(--ink);
  background: rgba(255,255,255,0.09);
  border: 1px solid var(--line-strong);
}
[data-theme="light"] .ev-cap-pill {
  background: #f3f4f6;
}
.ev-gauge {
  position: relative;
  padding: 12px 0 22px;
  cursor: ew-resize;
  touch-action: none;
}
.ev-track {
  position: relative;
  height: 26px;
  border-radius: 10px;
  background: rgba(255,255,255,0.07);
  border: 1px solid var(--line-strong);
  overflow: hidden;
}
[data-theme="light"] .ev-track {
  background: #eaedf2;
}
.ev-current {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 64%;
  background: linear-gradient(90deg, #16a34a, var(--accent));
  box-shadow: 0 0 18px rgba(48,209,88,0.45);
}
.ev-target-band {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 64%;
  width: 16%;
  background: repeating-linear-gradient(
    -45deg,
    rgba(48,209,88,0.28) 0 5px,
    rgba(48,209,88,0.08) 5px 10px
  );
}
.ev-ticks {
  position: relative;
  height: 14px;
  margin-top: 6px;
  font-size: 9.5px;
  color: var(--ink-3);
}
.ev-ticks span {
  position: absolute;
  transform: translateX(-50%);
}
.ev-ticks .is-detent {
  font-weight: 700;
  color: var(--ink-2);
}
.ev-handle {
  position: absolute;
  top: 4px;
  left: 0;
  width: 2px;
  height: 40px;
  pointer-events: none;
  will-change: transform;
}
.ev-line {
  width: 2px;
  height: 36px;
  background: #ffffff;
  box-shadow: 0 0 8px rgba(255,255,255,0.7);
}
[data-theme="light"] .ev-line {
  background: #111111;
}
.ev-knob {
  position: absolute;
  top: -3px;
  left: -6px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #ffffff;
  border: 2.5px solid var(--accent);
  box-shadow: 0 3px 10px rgba(0,0,0,0.4);
}
.ev-foot {
  margin-top: 4px;
  display: flex;
  justify-content: space-between;
  font-size: 11.5px;
  color: var(--ink-2);
}
`,
    js: `
const card = document.getElementById('evCard');
const gauge = document.getElementById('evGauge');
const currEl = document.getElementById('evCurrent');
const bandEl = document.getElementById('evBand');
const handle = document.getElementById('evHandle');
const socEl = document.getElementById('evSoc');
const rangeEl = document.getElementById('evRange');
const capPill = document.getElementById('evCapPill');
const adviceEl = document.getElementById('evAdvice');
const capKmEl = document.getElementById('evCapKm');
const idle = FORMA.createIdleController(card, 2300);

const capSp = new FORMA.Spring(0.8, { stiffness: 220, damping: 22 });
const stops = [0.8, 0.9, 1.0];
let dragging = false;

function scrub(clientX) {
  const r = gauge.getBoundingClientRect();
  const raw = FORMA.clamp((clientX - r.left) / r.width, 0.5, 1);
  capSp.set(FORMA.magneticSnap(raw, stops, 0.045, 0.9));
}

gauge.addEventListener('pointerdown', (e) => { idle.markInput(); dragging = true; scrub(e.clientX); });
window.addEventListener('pointermove', (e) => { if (!dragging) return; idle.markInput(); scrub(e.clientX); });
window.addEventListener('pointerup', () => {
  if (!dragging) return;
  dragging = false;
  capSp.set(FORMA.magneticSnap(capSp.target, stops, 0.055, 1));
});

const demoStops = [0.8, 0.9, 1.0, 0.8];
let lastStep = -1;
FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const baseSoc = (Number(FORMA.params.currentSoc) || 64) / 100;
  const maxKm = Number(FORMA.params.maxRangeKm) || 560;

  if (idle.idle) {
    const step = Math.floor(t / 2.0);
    if (step !== lastStep) {
      lastStep = step;
      capSp.set(demoStops[step % demoStops.length]);
    }
  }

  const cap = FORMA.clamp(capSp.step(dt), 0.5, 1);
  const soc = Math.min(cap, baseSoc + Math.sin(t * 1.4) * 0.008);
  const w = gauge.clientWidth;

  currEl.style.width = (soc * 100).toFixed(2) + '%';
  bandEl.style.left = (soc * 100).toFixed(2) + '%';
  bandEl.style.width = Math.max(0, (cap - soc) * 100).toFixed(2) + '%';
  handle.style.transform = 'translateX(' + (cap * w - 1).toFixed(1) + 'px)';

  const capPct = Math.round(cap * 100);
  socEl.textContent = Math.round(soc * 100) + '%';
  rangeEl.textContent = Math.round(soc * maxKm) + ' km';
  capPill.textContent = 'LIMIT ' + capPct + '%';
  capKmEl.textContent = 'Target ' + Math.round(cap * maxKm) + ' km';
  adviceEl.textContent = capPct <= 82
    ? 'Daily recommended · Preserves cell health'
    : (capPct >= 98 ? 'Long-trip mode · Full range ready' : 'Extended commute cap');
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
    summaryZh: '暗黑安防哨兵状态胶囊，内凹多层镀膜光学镜头随巡检或指针平滑追踪并配脉冲 LIVE 红点。',
    summaryEn: 'Dark obsidian camera pill with smoothly panning multi-coated lens reticle and pulsing live status dot.',
    tags: ['微交互', '暗黑质感', '暗色模式', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '镀膜反光色', labelEn: 'Lens Coating', type: 'color', defaultValue: '#38bdf8' },
      { key: 'panRange', labelZh: '巡检视场幅度', labelEn: 'Pan Range', type: 'range', defaultValue: 13, min: 6, max: 18, step: 1 },
    ],
    designNotes: {
      intentZh: '用真实光学镀膜镜头景深与平稳云台摆动，将居家安防哨兵状态浓缩为灵动胶囊。',
      intentEn: 'Distills home security camera telemetry into an obsidian capsule with an articulated multi-coated lens.',
      useCasesZh: ['智能门铃实时状态胶囊', '车载哨兵模式状态条', 'HomeKit 安防预览微件'],
      useCasesEn: ['Smart doorbell status pills', 'Vehicle sentry mode badges', 'HomeKit camera overlays'],
      engineeringZh: ['双轴弹簧驱动内镜瞳孔、反光斑与十字对焦框视差位移，实现立体光学球面感。'],
      engineeringEn: ['Dual-axis Springs drive parallax offsets across iris, coating glint, and reticle crosshair.'],
    },
    html: `
<div class="csp-pill" id="cspPill">
  <div class="csp-lens" id="cspLens">
    <div class="csp-barrel">
      <div class="csp-iris" id="cspIris">
        <div class="csp-pupil"></div>
        <div class="csp-glint" id="cspGlint"></div>
      </div>
      <div class="csp-reticle" id="cspReticle"></div>
    </div>
  </div>
  <div class="csp-mid">
    <div class="csp-top">
      <span class="csp-live"><i id="cspDot"></i>LIVE</span>
      <span class="csp-res mono">2K HDR</span>
    </div>
    <div class="csp-name">Front Gate Sentry</div>
    <div class="csp-angle mono" id="cspAngle">PAN +00° · PATROL</div>
  </div>
</div>`,
    css: `
.csp-pill {
  width: 386px;
  height: 112px;
  border-radius: 999px;
  padding: 14px 26px 14px 16px;
  background: linear-gradient(155deg, #191b22, #090a0e);
  border: 1px solid rgba(255,255,255,0.14);
  box-shadow: 0 24px 48px rgba(0,0,0,0.58), inset 0 1px 0 rgba(255,255,255,0.16);
  display: flex;
  align-items: center;
  gap: 20px;
  cursor: crosshair;
  touch-action: none;
}
[data-theme="light"] .csp-pill {
  background: linear-gradient(155deg, #ffffff, #f1f5f9);
  border-color: rgba(15,23,42,0.12);
  box-shadow: 0 18px 36px rgba(15,23,42,0.14);
}
.csp-lens {
  width: 82px;
  height: 82px;
  flex-shrink: 0;
  border-radius: 50%;
  padding: 6px;
  background: radial-gradient(circle at 30% 25%, #373c4a, #101218 70%);
  box-shadow: inset 0 4px 12px rgba(0,0,0,0.75), 0 0 0 1px rgba(255,255,255,0.14);
}
.csp-barrel {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: radial-gradient(circle at 50% 50%, #0b1220, #030407 80%);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}
.csp-iris {
  position: relative;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: radial-gradient(circle at 36% 32%, rgba(56,189,248,0.5), #0f172a 58%, #020617 100%);
  border: 1.5px solid rgba(56,189,248,0.42);
  display: flex;
  align-items: center;
  justify-content: center;
  will-change: transform;
}
.csp-pupil {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #02040a;
  box-shadow: 0 0 10px var(--accent);
}
.csp-glint {
  position: absolute;
  top: 7px;
  left: 9px;
  width: 10px;
  height: 6px;
  border-radius: 50%;
  background: rgba(255,255,255,0.8);
  transform: rotate(-28deg);
}
.csp-reticle {
  position: absolute;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  border: 1px dashed rgba(56,189,248,0.45);
  pointer-events: none;
  will-change: transform;
}
.csp-mid {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.csp-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.csp-live {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.1em;
  color: #ff453a;
}
.csp-live i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #ff453a;
  box-shadow: 0 0 10px #ff453a;
  display: inline-block;
}
.csp-res {
  font-size: 10px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 99px;
  background: var(--line);
  color: var(--ink-2);
}
.csp-name {
  font-size: 17px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--ink);
}
.csp-angle {
  font-size: 11px;
  color: var(--ink-2);
}
`,
    js: `
const pill = document.getElementById('cspPill');
const iris = document.getElementById('cspIris');
const glint = document.getElementById('cspGlint');
const reticle = document.getElementById('cspReticle');
const dot = document.getElementById('cspDot');
const angleEl = document.getElementById('cspAngle');
const idle = FORMA.createIdleController(pill, 2200);

const pxSp = new FORMA.Spring(0, { stiffness: 120, damping: 18 });
const pySp = new FORMA.Spring(0, { stiffness: 120, damping: 18 });

function track(e) {
  const r = pill.getBoundingClientRect();
  const nx = FORMA.clamp(((e.clientX - r.left) / r.width - 0.5) * 2, -1, 1);
  const ny = FORMA.clamp(((e.clientY - r.top) / r.height - 0.5) * 2, -1, 1);
  pxSp.set(nx);
  pySp.set(ny);
}

pill.addEventListener('pointerdown', (e) => { idle.markInput(); track(e); });
pill.addEventListener('pointermove', (e) => {
  if (e.buttons > 0 || e.pointerType === 'mouse') {
    idle.markInput();
    track(e);
  }
});
pill.addEventListener('pointerleave', () => { pxSp.set(0); pySp.set(0); });

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const range = Number(FORMA.params.panRange) || 13;
  if (idle.idle) {
    pxSp.set(Math.sin(t * 0.95) * 0.88);
    pySp.set(Math.sin(t * 1.9) * 0.28);
  }
  const nx = pxSp.step(dt);
  const ny = pySp.step(dt);

  iris.style.transform = 'translate(' + (nx * range).toFixed(2) + 'px,' + (ny * range * 0.65).toFixed(2) + 'px)';
  glint.style.transform = 'translate(' + (-nx * 3.5).toFixed(1) + 'px,' + (-ny * 2.5).toFixed(1) + 'px) rotate(-28deg)';
  reticle.style.transform = 'translate(' + (nx * range * 0.55).toFixed(2) + 'px,' + (ny * range * 0.38).toFixed(2) + 'px) rotate(' + (t * 22).toFixed(1) + 'deg)';

  const pulse = 0.45 + 0.55 * Math.sin(t * 4.4);
  dot.style.opacity = pulse.toFixed(2);
  const deg = Math.round(nx * 45);
  angleEl.textContent = 'PAN ' + (deg >= 0 ? '+' : '') + String(deg).padStart(2, '0') + '° · ' + (idle.idle ? 'AUTO PATROL' : 'LOCKED TRACK');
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
    summaryZh: '暗黑弧形智能恒温器旋控盘，随目标温度在冷调蓝宝石与暖调琥珀光晕间丝滑渐变。',
    summaryEn: 'Arc rotary temperature dial smoothly blending cool sapphire to warm amber halo and target °C.',
    tags: ['微交互', '暗黑质感', '暗色模式', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'targetTemp', labelZh: '目标温度(°C)', labelEn: 'Target °C', type: 'range', defaultValue: 22.5, min: 16, max: 28, step: 0.5, unit: '°C' },
      { key: 'ambientTemp', labelZh: '室内当前(°C)', labelEn: 'Room °C', type: 'range', defaultValue: 20.5, min: 15, max: 28, step: 0.5, unit: '°C' },
    ],
    designNotes: {
      intentZh: '以 270° 硬件表盘与连续冷暖背景光晕表达室内温控意图，让制冷、恒温与制热一目了然。',
      intentEn: 'Blends a 270° tactile hardware arc with continuous sapphire-to-amber thermal aura.',
      useCasesZh: ['全屋智能恒温器', '空调与地暖面板', '车载双区温控旋钮'],
      useCasesEn: ['Smart home thermostats', 'HVAC & radiant heating controls', 'Automotive climate dials'],
      engineeringZh: ['通过圆周拖拽与 +/- 微调同步驱动温度弹簧，并在 RGB 空间平滑插值蓝宝石至琥珀辉光。'],
      engineeringEn: ['Interpolates sapphire-pearl-amber halo colors smoothly from one damped temperature Spring.'],
    },
    html: `
<div class="tad-card" id="tadCard">
  <div class="tad-halo" id="tadHalo"></div>
  <div class="tad-dial" id="tadDial">
    <svg viewBox="0 0 240 240" width="236" height="236">
      <g id="tadTicks"></g>
      <circle cx="120" cy="120" r="88" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="11" stroke-linecap="round" stroke-dasharray="414.7 553" transform="rotate(135 120 120)" id="tadTrack" />
      <circle id="tadArc" cx="120" cy="120" r="88" fill="none" stroke="#ff9f0a" stroke-width="11" stroke-linecap="round" stroke-dasharray="414.7 553" stroke-dashoffset="190" transform="rotate(135 120 120)" />
      <circle id="tadKnob" cx="120" cy="32" r="9.5" fill="#ffffff" stroke="#ff9f0a" stroke-width="3.5" />
    </svg>
    <div class="tad-center">
      <span class="tad-mode" id="tadMode">HEATING</span>
      <span class="tad-temp mono" id="tadTemp">22.5°</span>
      <span class="tad-room mono" id="tadRoom">ROOM 20.5°C</span>
    </div>
  </div>
</div>`,
    css: `
.tad-card {
  position: relative;
  width: 274px;
  height: 274px;
  border-radius: 50%;
  background: radial-gradient(circle at 50% 35%, #1d2029, #0b0c10 76%);
  border: 1.5px solid rgba(255,255,255,0.14);
  box-shadow: 0 26px 54px rgba(0,0,0,0.6), inset 0 1px 2px rgba(255,255,255,0.18);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  cursor: grab;
  touch-action: none;
}
.tad-card:active { cursor: grabbing; }
[data-theme="light"] .tad-card {
  background: radial-gradient(circle at 50% 35%, #ffffff, #e8ecf2 80%);
  border-color: rgba(15,23,42,0.12);
  box-shadow: 0 20px 42px rgba(15,23,42,0.14);
}
.tad-halo {
  position: absolute;
  inset: 14px;
  border-radius: 50%;
  filter: blur(26px);
  opacity: 0.28;
  pointer-events: none;
}
.tad-dial {
  position: relative;
  z-index: 2;
  width: 236px;
  height: 236px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.tad-center {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}
.tad-mode {
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.12em;
  color: #ff9f0a;
}
.tad-temp {
  font-size: 46px;
  font-weight: 750;
  line-height: 1.05;
  letter-spacing: -0.04em;
  color: var(--ink);
  margin: 2px 0;
}
.tad-room {
  font-size: 10.5px;
  color: var(--ink-2);
}
`,
    js: `
const card = document.getElementById('tadCard');
const halo = document.getElementById('tadHalo');
const ticksG = document.getElementById('tadTicks');
const track = document.getElementById('tadTrack');
const arc = document.getElementById('tadArc');
const knob = document.getElementById('tadKnob');
const modeEl = document.getElementById('tadMode');
const tempEl = document.getElementById('tadTemp');
const roomEl = document.getElementById('tadRoom');
const idle = FORMA.createIdleController(card, 2300);

const NS = 'http://www.w3.org/2000/svg';
for (let i = 0; i <= 24; i++) {
  const deg = 135 + (i / 24) * 270;
  const rad = (deg * Math.PI) / 180;
  const major = i % 6 === 0;
  const r1 = major ? 102 : 105;
  const r2 = 112;
  const l = document.createElementNS(NS, 'line');
  l.setAttribute('x1', (120 + Math.cos(rad) * r1).toFixed(1));
  l.setAttribute('y1', (120 + Math.sin(rad) * r1).toFixed(1));
  l.setAttribute('x2', (120 + Math.cos(rad) * r2).toFixed(1));
  l.setAttribute('y2', (120 + Math.sin(rad) * r2).toFixed(1));
  l.setAttribute('stroke', 'var(--line-strong)');
  l.setAttribute('stroke-width', major ? '2' : '1.1');
  l.setAttribute('stroke-linecap', 'round');
  ticksG.appendChild(l);
}

const ARC_LEN = 2 * Math.PI * 88 * 0.75;
const tempSp = new FORMA.Spring(Number(FORMA.params.targetTemp) || 22.5, { stiffness: 170, damping: 20 });
let dragging = false;

FORMA.onUpdate(() => {
  tempSp.set(Number(FORMA.params.targetTemp) || 22.5);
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
window.addEventListener('pointermove', (e) => { if (!dragging) return; idle.markInput(); setFromPointer(e); });
window.addEventListener('pointerup', () => { dragging = false; });

function thermalColor(u) {
  const r = Math.round(FORMA.lerp(56, 255, u));
  const g = Math.round(u < 0.5 ? FORMA.lerp(189, 200, u * 2) : FORMA.lerp(200, 145, (u - 0.5) * 2));
  const b = Math.round(FORMA.lerp(248, 26, u));
  return 'rgb(' + r + ',' + g + ',' + b + ')';
}

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const ambient = Number(FORMA.params.ambientTemp) || 20.5;
  if (idle.idle) {
    tempSp.set(22 + Math.sin(t * 0.72) * 4.8);
  }
  const temp = FORMA.clamp(tempSp.step(dt), 16, 28);
  const u = (temp - 16) / 12;
  const col = thermalColor(u);

  track.setAttribute('stroke', FORMA.theme === 'dark' ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.1)');
  arc.setAttribute('stroke', col);
  arc.setAttribute('stroke-dashoffset', (ARC_LEN * (1 - u)).toFixed(2));
  knob.setAttribute('stroke', col);

  const rad = ((135 + u * 270) * Math.PI) / 180;
  knob.setAttribute('cx', (120 + Math.cos(rad) * 88).toFixed(1));
  knob.setAttribute('cy', (120 + Math.sin(rad) * 88).toFixed(1));

  halo.style.background = 'radial-gradient(circle, ' + col + ' 0%, transparent 72%)';
  tempEl.textContent = temp.toFixed(1) + '°';
  roomEl.textContent = 'ROOM ' + ambient.toFixed(1) + '°C';
  modeEl.style.color = col;
  modeEl.textContent = temp > ambient + 0.6 ? 'HEATING' : (temp < ambient - 0.6 ? 'COOLING' : 'ECO HOLD');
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
    summaryZh: '精密拉丝金属智能门锁插销轨，阻尼弹簧驱动圆柱锁舌在锁定（琥珀）与解锁（苹果绿）间利落启闭。',
    summaryEn: 'Precision brushed-metal deadbolt sliding cleanly between Locked (amber) and Unlocked (Apple-green).',
    tags: ['微交互', '暗黑质感', '暗色模式', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'stiffness', labelZh: '锁舌弹力', labelEn: 'Bolt Stiffness', type: 'range', defaultValue: 260, min: 140, max: 420, step: 20 },
      { key: 'damping', labelZh: '落锁阻尼', labelEn: 'Bolt Damping', type: 'range', defaultValue: 21, min: 12, max: 34, step: 1 },
    ],
    designNotes: {
      intentZh: '以机械锁舌插合金属锁孔板的物理隐喻强化门锁安全感，避免轻飘的开关误触错觉。',
      intentEn: 'Conveys real physical door security through a machined deadbolt engaging a strike plate.',
      useCasesZh: ['HomeKit 智能门锁开关', '车门落锁控制条', '私密保险箱解锁滑块'],
      useCasesEn: ['HomeKit smart deadbolts', 'Car door lock controls', 'Encrypted vault latches'],
      engineeringZh: ['支持点击与横向拖拽锁芯手柄，越过 50% 行程触发硬朗弹簧落位与状态 LED 切换。'],
      engineeringEn: ['Supports both click and horizontal drag with a 50% snap detent and status LED color shift.'],
    },
    html: `
<div class="slb-card" id="slbCard">
  <div class="slb-top">
    <div class="slb-status"><span class="slb-led" id="slbLed"></span><span id="slbState">LOCKED · SECURE</span></div>
    <span class="slb-door mono">FRONT ENTRY</span>
  </div>
  <div class="slb-mech" id="slbMech">
    <div class="slb-housing">
      <div class="slb-slot">
        <div class="slb-bolt" id="slbBolt">
          <div class="slb-grip"><i></i><i></i><i></i></div>
        </div>
      </div>
    </div>
    <div class="slb-strike" id="slbStrike">
      <div class="slb-cavity"></div>
    </div>
  </div>
  <div class="slb-foot">
    <span id="slbHint">Drag or tap deadbolt to unlock</span>
    <span class="mono" id="slbLog">Auto-lock · 30s</span>
  </div>
</div>`,
    css: `
.slb-card {
  width: 414px;
  border-radius: 28px;
  padding: 20px 22px 16px;
  background: linear-gradient(160deg, #17181e, #0a0b0e);
  border: 1px solid rgba(255,255,255,0.12);
  box-shadow: 0 24px 48px rgba(0,0,0,0.58), inset 0 1px 0 rgba(255,255,255,0.14);
}
[data-theme="light"] .slb-card {
  background: #ffffff;
  border-color: rgba(0,0,0,0.1);
  box-shadow: 0 18px 36px rgba(15,23,42,0.1);
}
.slb-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
}
.slb-status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.09em;
  color: #ff9f0a;
}
.slb-led {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #ff9f0a;
  box-shadow: 0 0 12px #ff9f0a;
  transition: background-color 200ms ease, box-shadow 200ms ease;
}
.slb-door {
  font-size: 10px;
  color: var(--ink-3);
  letter-spacing: 0.08em;
}
.slb-mech {
  position: relative;
  height: 76px;
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: grab;
  touch-action: none;
}
.slb-mech:active { cursor: grabbing; }
.slb-housing {
  flex: 1;
  height: 68px;
  border-radius: 20px;
  padding: 9px;
  background: linear-gradient(180deg, #0b0c10, #161820);
  border: 1px solid rgba(255,255,255,0.1);
  box-shadow: inset 0 6px 14px rgba(0,0,0,0.7);
  display: flex;
  align-items: center;
}
[data-theme="light"] .slb-housing {
  background: linear-gradient(180deg, #dde2ea, #eceff5);
  border-color: rgba(15,23,42,0.12);
  box-shadow: inset 0 4px 10px rgba(15,23,42,0.14);
}
.slb-slot {
  position: relative;
  width: 100%;
  height: 46px;
}
.slb-bolt {
  position: absolute;
  left: 0;
  top: 0;
  width: 176px;
  height: 46px;
  border-radius: 14px;
  background: linear-gradient(180deg, #e5e7eb 0%, #9ca3af 48%, #6b7280 54%, #d1d5db 100%);
  border: 1px solid rgba(255,255,255,0.65);
  box-shadow: 0 8px 18px rgba(0,0,0,0.42), inset 0 1px 1px #ffffff;
  display: flex;
  align-items: center;
  padding-left: 18px;
  will-change: transform;
  z-index: 3;
}
.slb-grip {
  display: flex;
  gap: 5px;
}
.slb-grip i {
  width: 3px;
  height: 20px;
  border-radius: 99px;
  background: rgba(15,23,42,0.34);
  box-shadow: 1px 0 0 rgba(255,255,255,0.5);
  display: block;
}
.slb-strike {
  width: 78px;
  height: 74px;
  border-radius: 18px;
  background: linear-gradient(180deg, #272a34, #14161c);
  border: 1.5px solid rgba(255,159,10,0.42);
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding-left: 8px;
  transition: border-color 220ms ease, box-shadow 220ms ease;
}
[data-theme="light"] .slb-strike {
  background: linear-gradient(180deg, #eef1f6, #d9dfe9);
}
.slb-strike.is-locked {
  border-color: rgba(255,159,10,0.6);
  box-shadow: 0 0 22px rgba(255,159,10,0.22);
}
.slb-strike.is-unlocked {
  border-color: rgba(48,209,88,0.55);
  box-shadow: 0 0 22px rgba(48,209,88,0.22);
}
.slb-cavity {
  width: 52px;
  height: 48px;
  border-radius: 11px;
  background: #060709;
  box-shadow: inset 0 4px 10px rgba(0,0,0,0.85);
}
[data-theme="light"] .slb-cavity {
  background: #94a3b8;
}
.slb-foot {
  margin-top: 14px;
  display: flex;
  justify-content: space-between;
  font-size: 11.5px;
  color: var(--ink-2);
}
`,
    js: `
const card = document.getElementById('slbCard');
const mech = document.getElementById('slbMech');
const bolt = document.getElementById('slbBolt');
const strike = document.getElementById('slbStrike');
const led = document.getElementById('slbLed');
const stateEl = document.getElementById('slbState');
const hintEl = document.getElementById('slbHint');
const logEl = document.getElementById('slbLog');
const idle = FORMA.createIdleController(card, 2300);

const boltSp = new FORMA.Spring(1, { stiffness: 260, damping: 21 });
let locked = true;
let dragging = false;
let startX = 0;
let startVal = 1;
let moved = false;

FORMA.onUpdate(() => {
  boltSp.stiffness = Number(FORMA.params.stiffness) || 260;
  boltSp.damping = Number(FORMA.params.damping) || 21;
});

function setLocked(next) {
  locked = next;
  boltSp.set(locked ? 1 : 0);
}

mech.addEventListener('pointerdown', (e) => {
  idle.markInput();
  dragging = true;
  moved = false;
  startX = e.clientX;
  startVal = boltSp.value;
});
window.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  idle.markInput();
  const dx = e.clientX - startX;
  if (Math.abs(dx) > 6) moved = true;
  boltSp.set(FORMA.clamp(startVal + dx / 118, 0, 1));
});
window.addEventListener('pointerup', () => {
  if (!dragging) return;
  dragging = false;
  if (!moved) {
    setLocked(!locked);
  } else {
    setLocked(boltSp.target >= 0.5);
  }
});

let lastStep = -1;
FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const step = Math.floor(t / 2.4);
    if (step !== lastStep) {
      lastStep = step;
      setLocked(step % 2 === 0);
    }
  }

  const p = FORMA.clamp(boltSp.step(dt), -0.06, 1.06);
  const travel = 122;
  bolt.style.transform = 'translateX(' + (p * travel).toFixed(2) + 'px)';

  const isEngaged = p > 0.55;
  const col = isEngaged ? '#ff9f0a' : '#30d158';
  led.style.background = col;
  led.style.boxShadow = '0 0 12px ' + col;
  stateEl.parentElement.style.color = col;
  stateEl.textContent = isEngaged ? 'LOCKED · DEADBOLT ENGAGED' : 'UNLOCKED · BOLT RETRACTED';
  hintEl.textContent = isEngaged ? 'Drag left or tap to unlock' : 'Drag right or tap to engage lock';
  logEl.textContent = isEngaged ? 'Secured · HomeKit' : 'Auto-lock · 30s';
  strike.classList.toggle('is-locked', isEngaged);
  strike.classList.toggle('is-unlocked', !isEngaged);
});
`,
  },
];
