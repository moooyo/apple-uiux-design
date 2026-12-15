import type { ComponentItem } from '../../engine/types';

export const MOTION_GROUP_14: ComponentItem[] = [
  // 346. motion-feature-flag-row
  {
    slug: 'motion-feature-flag-row',
    section: 'motion',
    group: 'devops-system',
    titleZh: '灰度发布流量开关行',
    titleEn: 'Feature Flag Rollout Row',
    summaryZh: '灰度开关与 0%–100% 金丝雀流量阻尼滑条联动，实时更新环境徽章与命中节点配额。',
    summaryEn: 'Flag toggle paired with live 0%-100% canary traffic slider and environment badge.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'rollout', labelZh: '初始放量 %', labelEn: 'Initial Rollout %', type: 'range', defaultValue: 35, min: 0, max: 100, step: 5, unit: '%' },
      { key: 'accent', labelZh: '流量高亮色', labelEn: 'Traffic Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="ff-card">
  <div class="ff-top">
    <div class="ff-meta">
      <div class="ff-name-row">
        <span class="ff-key mono">webgl_liquid_glass_v2</span>
        <span class="env-badge mono" id="envBadge">PROD</span>
      </div>
      <span class="ff-desc">Canary rollout across edge clusters</span>
    </div>
    <button class="sw on" id="swBtn" type="button" aria-label="Toggle flag"><i id="swKnob"></i></button>
  </div>
  <div class="slider-box" id="sliderBox">
    <div class="sl-head">
      <span>Canary Traffic</span>
      <span class="mono" id="pctTxt">35%</span>
    </div>
    <div class="sl-track" id="slTrack">
      <div class="sl-fill" id="slFill"></div>
      <div class="sl-thumb" id="slThumb"></div>
    </div>
    <div class="sl-ticks mono"><span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span></div>
  </div>
</div>
`,
    css: `
.ff-card {
  width: 446px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 16px 18px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
  display: flex; flex-direction: column; gap: 15px;
}
[data-theme="dark"] .ff-card { box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55); }
.ff-top { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
.ff-meta { display: flex; flex-direction: column; gap: 3px; }
.ff-name-row { display: flex; align-items: center; gap: 8px; }
.ff-key { font-size: 13px; font-weight: 700; color: var(--ink); }
.env-badge {
  font-size: 9.5px; font-weight: 700; padding: 2px 7px; border-radius: 999px;
  background: rgba(16, 185, 129, 0.14); color: #10b981;
}
.env-badge.off { background: var(--card-surface); color: var(--ink-3); }
.ff-desc { font-size: 11.5px; color: var(--ink-3); }
.sw {
  position: relative; width: 44px; height: 25px; border-radius: 999px;
  border: 0; background: var(--line-strong); cursor: pointer; flex-shrink: 0;
  transition: background-color 200ms ease;
}
.sw.on { background: var(--accent); }
.sw i {
  position: absolute; top: 3px; left: 3px;
  width: 19px; height: 19px; border-radius: 50%;
  background: #fff; box-shadow: 0 2px 6px rgba(0,0,0,0.22);
  will-change: transform;
}
.slider-box { display: flex; flex-direction: column; gap: 8px; transition: opacity 220ms ease; }
.slider-box.disabled { opacity: 0.42; }
.sl-head { display: flex; justify-content: space-between; font-size: 12px; font-weight: 600; color: var(--ink-2); }
.sl-head .mono { color: var(--accent); font-weight: 700; }
.sl-track {
  position: relative; height: 10px; border-radius: 999px;
  background: var(--card-surface); border: 1px solid var(--line);
  cursor: ew-resize;
}
.sl-fill {
  position: absolute; left: 0; top: 0; bottom: 0; width: 100%;
  border-radius: 999px; background: var(--accent);
  transform-origin: left center; will-change: transform;
}
.sl-thumb {
  position: absolute; top: 50%; left: 0;
  width: 20px; height: 20px; margin-top: -10px; margin-left: -10px;
  border-radius: 50%; background: #fff;
  border: 2px solid var(--accent);
  box-shadow: 0 3px 10px rgba(0,0,0,0.2);
  will-change: transform;
}
.sl-ticks { display: flex; justify-content: space-between; font-size: 10px; color: var(--ink-3); }
`,
    js: `
const swBtn = document.getElementById('swBtn');
const swKnob = document.getElementById('swKnob');
const envBadge = document.getElementById('envBadge');
const sliderBox = document.getElementById('sliderBox');
const slTrack = document.getElementById('slTrack');
const slFill = document.getElementById('slFill');
const slThumb = document.getElementById('slThumb');
const pctTxt = document.getElementById('pctTxt');

let params = Object.assign({}, FORMA.params);
let enabled = true;
let pct = Number(params.rollout) || 35;

const knobS = new FORMA.Spring(1, { stiffness: 360, damping: 24 });
const pctS = new FORMA.Spring(pct, { stiffness: 220, damping: 24 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  pct = Number(params.rollout) || 35;
  pctS.set(pct);
});

const idle = FORMA.createIdleController(stage, 2600);
let dragging = false;

function setEnabled(v) {
  enabled = v;
  swBtn.classList.toggle('on', enabled);
  envBadge.classList.toggle('off', !enabled);
  envBadge.textContent = enabled ? 'PROD' : 'PAUSED';
  sliderBox.classList.toggle('disabled', !enabled);
  knobS.set(enabled ? 1 : 0);
}

function scrub(clientX) {
  const r = slTrack.getBoundingClientRect();
  pct = Math.round(FORMA.clamp((clientX - r.left) / r.width, 0, 1) * 100);
  if (!enabled && pct > 0) setEnabled(true);
  pctS.set(pct);
}

swBtn.addEventListener('click', () => { idle.markInput(); setEnabled(!enabled); });
slTrack.addEventListener('pointerdown', (e) => { idle.markInput(); dragging = true; scrub(e.clientX); });
window.addEventListener('pointermove', (e) => { if (dragging) scrub(e.clientX); });
window.addEventListener('pointerup', () => { dragging = false; });

const stops = [15, 50, 85, 100, 25];
let lastAuto = -1;

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle && !dragging) {
    const step = Math.floor((t * 0.62) % stops.length);
    if (step !== lastAuto) {
      lastAuto = step;
      if (!enabled) setEnabled(true);
      pct = stops[step];
      pctS.set(pct);
    }
  }
  const kv = knobS.step(dt);
  swKnob.style.transform = 'translateX(' + (kv * 19).toFixed(2) + 'px)';
  const p = FORMA.clamp(pctS.step(dt), 0, 100);
  const w = slTrack.clientWidth || 400;
  slFill.style.transform = 'scaleX(' + (p / 100).toFixed(4) + ')';
  slThumb.style.transform = 'translateX(' + ((p / 100) * w).toFixed(1) + 'px)';
  pctTxt.textContent = (enabled ? Math.round(p) : 0) + '%';
});
`,
  },

  // 347. motion-domain-verify-dns
  {
    slug: 'motion-domain-verify-dns',
    section: 'motion',
    group: 'devops-system',
    titleZh: '自定义域名 DNS 校验卡',
    titleEn: 'Custom Domain DNS Verify',
    summaryZh: '等宽 DNS 记录行顺滑循环 Pending -> Checking 雷达扫描 -> Verified SSL 证书签发状态。',
    summaryEn: 'Monospace DNS record row cycling Pending -> Checking -> Verified SSL ✓.',
    tags: ['微交互', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'cycleSpeed', labelZh: '校验速度', labelEn: 'Verify Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '扫描主色', labelEn: 'Scan Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="dns-card">
  <div class="dns-top">
    <div class="dom-wrap">
      <span class="lock" id="lockIc">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>
      </span>
      <span class="dom-name mono">studio.forma.dev</span>
    </div>
    <button class="status-pill" id="stPill" type="button">
      <span class="spin" id="spin"></span>
      <span class="mono" id="stTxt">PENDING</span>
    </button>
  </div>
  <div class="rec-table mono">
    <div class="rec-row head"><span>TYPE</span><span>NAME</span><span>VALUE</span></div>
    <div class="rec-row">
      <span class="rtype">CNAME</span>
      <span>studio</span>
      <span class="rval">cname.edge-forma.net</span>
    </div>
  </div>
  <div class="dns-foot">
    <span class="mono" id="sslMeta">Awaiting DNS propagation…</span>
    <button class="recheck" id="recheckBtn" type="button">Verify</button>
  </div>
</div>
`,
    css: `
.dns-card {
  width: 454px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 16px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
  display: flex; flex-direction: column; gap: 13px;
}
[data-theme="dark"] .dns-card { box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55); }
.dns-top { display: flex; justify-content: space-between; align-items: center; }
.dom-wrap { display: flex; align-items: center; gap: 8px; }
.lock {
  width: 28px; height: 28px; border-radius: 8px;
  background: var(--card-surface); border: 1px solid var(--line);
  color: var(--ink-3); display: grid; place-items: center;
  transition: color 220ms ease, background-color 220ms ease, border-color 220ms ease;
}
.lock.ok { color: #10b981; background: rgba(16, 185, 129, 0.14); border-color: rgba(16, 185, 129, 0.35); }
.dom-name { font-size: 13.5px; font-weight: 700; color: var(--ink); }
.status-pill {
  display: inline-flex; align-items: center; gap: 7px;
  height: 28px; padding: 0 11px; border-radius: 999px;
  border: 1px solid var(--line); background: var(--card-surface);
  color: var(--ink-2); font-size: 10.5px; font-weight: 700; cursor: pointer;
  transition: background-color 220ms ease, color 220ms ease, border-color 220ms ease;
}
.status-pill.checking { background: color-mix(in srgb, var(--accent) 14%, transparent); color: var(--accent); border-color: color-mix(in srgb, var(--accent) 40%, transparent); }
.status-pill.ok { background: rgba(16, 185, 129, 0.14); color: #10b981; border-color: rgba(16, 185, 129, 0.4); }
.spin {
  width: 10px; height: 10px; border-radius: 50%;
  border: 2px solid currentColor; border-top-color: transparent;
  display: none;
}
.status-pill.checking .spin { display: inline-block; }
.rec-table {
  border-radius: 11px; border: 1px solid var(--line);
  background: var(--card-surface); padding: 9px 12px;
  display: flex; flex-direction: column; gap: 6px;
}
.rec-row { display: grid; grid-template-columns: 64px 74px 1fr; font-size: 11.5px; color: var(--ink); }
.rec-row.head { font-size: 9.5px; font-weight: 700; color: var(--ink-3); }
.rtype { color: var(--accent); font-weight: 700; }
.rval { color: var(--ink-2); }
.dns-foot { display: flex; justify-content: space-between; align-items: center; font-size: 11px; color: var(--ink-3); }
.recheck {
  height: 28px; padding: 0 12px; border-radius: 8px;
  border: 1px solid var(--line-strong); background: var(--card-bg);
  color: var(--ink); font-size: 11.5px; font-weight: 600; cursor: pointer;
}
`,
    js: `
const stPill = document.getElementById('stPill');
const stTxt = document.getElementById('stTxt');
const spin = document.getElementById('spin');
const lockIc = document.getElementById('lockIc');
const sslMeta = document.getElementById('sslMeta');
const recheckBtn = document.getElementById('recheckBtn');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 2600);

let phase = 0;
let lastAuto = -1;

function setPhase(p) {
  phase = ((p % 3) + 3) % 3;
  stPill.classList.toggle('checking', phase === 1);
  stPill.classList.toggle('ok', phase === 2);
  lockIc.classList.toggle('ok', phase === 2);
  if (phase === 0) {
    stTxt.textContent = 'PENDING';
    sslMeta.textContent = 'Awaiting CNAME propagation…';
  } else if (phase === 1) {
    stTxt.textContent = 'CHECKING DNS';
    sslMeta.textContent = 'Querying 1.1.1.1 & 8.8.8.8 resolvers…';
  } else {
    stTxt.textContent = 'VERIFIED SSL ✓';
    sslMeta.textContent = 'TLS 1.3 cert issued · Let’s Encrypt';
  }
}

stPill.addEventListener('click', () => { idle.markInput(); setPhase(phase + 1); });
recheckBtn.addEventListener('click', () => { idle.markInput(); setPhase(phase === 1 ? 2 : 1); });
setPhase(0);

FORMA.createLoop(({ elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.cycleSpeed) || 1.0;
  if (idle.idle) {
    const step = Math.floor(((t + 0.85) * 0.78 * spd) % 3);
    if (step !== lastAuto) { lastAuto = step; setPhase(step); }
  }
  if (phase === 1) {
    spin.style.transform = 'rotate(' + ((t * 420) % 360).toFixed(1) + 'deg)';
  }
});
`,
  },

  // 348. motion-env-secret-mask
  {
    slug: 'motion-env-secret-mask',
    section: 'motion',
    group: 'devops-system',
    titleZh: '环境变量密钥揭秘条',
    titleEn: 'Env Secret Optical Reveal',
    summaryZh: '暗黑密钥行以光学扫描遮罩平滑揭秘等宽 API_SECRET，并支持一键复制与重锁。',
    summaryEn: 'Masked API_SECRET row wiping smoothly to reveal monospace key with one-click copy.',
    tags: ['暗黑质感', '暗色模式', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'wipeSpeed', labelZh: '光学揭秘刚度', labelEn: 'Wipe Spring', type: 'range', defaultValue: 220, min: 100, max: 420, step: 20 },
      { key: 'accent', labelZh: '扫描光束色', labelEn: 'Beam Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
<div class="env-card">
  <div class="env-head">
    <span class="env-key mono">STRIPE_API_SECRET</span>
    <span class="env-scope mono">PRODUCTION</span>
  </div>
  <div class="sec-row">
    <div class="val-slot mono" id="valSlot">
      <div class="masked">••••••••••••••••••••••••••••••</div>
      <div class="revealed" id="revLayer">sk_live_51Nx9K2pQ8vR4mZ0aT7yE</div>
      <div class="beam" id="beam"></div>
    </div>
    <button class="ic-btn" id="eyeBtn" type="button" title="Reveal">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>
    </button>
    <button class="ic-btn copy" id="cpBtn" type="button">Copy</button>
  </div>
</div>
`,
    css: `
.env-card {
  width: 454px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 16px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.48);
  display: flex; flex-direction: column; gap: 12px;
}
[data-theme="light"] .env-card { box-shadow: 0 16px 38px rgba(0, 0, 0, 0.09); }
.env-head { display: flex; justify-content: space-between; align-items: center; }
.env-key { font-size: 12px; font-weight: 700; color: var(--ink); letter-spacing: 0.02em; }
.env-scope {
  font-size: 9.5px; font-weight: 700; padding: 2px 8px; border-radius: 999px;
  background: rgba(245, 158, 11, 0.16); color: #f59e0b;
}
.sec-row { display: flex; align-items: center; gap: 8px; }
.val-slot {
  position: relative; flex: 1; height: 40px;
  border-radius: 11px;
  background: var(--card-surface);
  border: 1px solid var(--line);
  overflow: hidden;
  display: flex; align-items: center; padding: 0 12px;
  font-size: 12px;
}
.masked { color: var(--ink-3); letter-spacing: 0.1em; }
.revealed {
  position: absolute; inset: 0;
  display: flex; align-items: center; padding: 0 12px;
  background: var(--card-surface);
  color: var(--accent); font-weight: 600;
  clip-path: inset(0 100% 0 0);
  will-change: clip-path;
}
.beam {
  position: absolute; top: 0; bottom: 0; left: 0; width: 3px;
  background: var(--accent);
  box-shadow: 0 0 14px 3px var(--accent);
  opacity: 0; pointer-events: none;
  will-change: transform, opacity;
}
.ic-btn {
  height: 40px; min-width: 40px; padding: 0 10px;
  border-radius: 11px; border: 1px solid var(--line);
  background: var(--card-surface); color: var(--ink);
  display: grid; place-items: center; cursor: pointer;
  font-size: 11.5px; font-weight: 600;
  transition: border-color 180ms ease, background-color 180ms ease, color 180ms ease;
}
.ic-btn:hover { border-color: var(--accent); }
.ic-btn.copied { background: #10b981; border-color: #10b981; color: #fff; }
`,
    js: `
const revLayer = document.getElementById('revLayer');
const valSlot = document.getElementById('valSlot');
const beam = document.getElementById('beam');
const eyeBtn = document.getElementById('eyeBtn');
const cpBtn = document.getElementById('cpBtn');

let params = Object.assign({}, FORMA.params);
const wipeS = new FORMA.Spring(0, { stiffness: Number(params.wipeSpeed) || 220, damping: 24 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  wipeS.stiffness = Number(params.wipeSpeed) || 220;
});

const idle = FORMA.createIdleController(stage, 2600);
let revealed = false;
let cpTimer = 0;
let lastAuto = -1;

function setReveal(v) {
  revealed = v;
  wipeS.set(revealed ? 1 : 0);
}

eyeBtn.addEventListener('click', () => { idle.markInput(); setReveal(!revealed); });
cpBtn.addEventListener('click', () => {
  idle.markInput();
  cpTimer = 1.3;
  cpBtn.classList.add('copied');
  cpBtn.textContent = 'Copied ✓';
});

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const phase = (t % 4.4) > 0.6 && (t % 4.4) < 3.0 ? 1 : 0;
    if (phase !== lastAuto) { lastAuto = phase; setReveal(phase === 1); }
  }
  if (cpTimer > 0) {
    cpTimer -= dt;
    if (cpTimer <= 0) { cpBtn.classList.remove('copied'); cpBtn.textContent = 'Copy'; }
  }
  const v = FORMA.clamp(wipeS.step(dt), 0, 1);
  const rightInset = ((1 - v) * 100).toFixed(2);
  revLayer.style.clipPath = 'inset(0 ' + rightInset + '% 0 0)';
  const w = valSlot.clientWidth || 300;
  beam.style.transform = 'translateX(' + (v * w).toFixed(1) + 'px)';
  const moving = Math.abs(wipeS.velocity) > 0.08;
  beam.style.opacity = moving ? '0.95' : '0';
});
`,
  },

  // 349. motion-pr-review-pill
  {
    slug: 'motion-pr-review-pill',
    section: 'motion',
    group: 'devops-system',
    titleZh: 'PR 代码评审通过胶囊',
    titleEn: 'PR Review Approval Pill',
    summaryZh: '代码评审状态条逐一亮起审阅者通过勾标，并在全票批准后跃迁为紫色 Merged 合并胶囊。',
    summaryEn: 'Pull request status bar animating reviewer approvals into purple/green Merged pill.',
    tags: ['暗黑质感', '暗色模式', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'cycleSpeed', labelZh: '演进速度', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '合并紫色', labelEn: 'Merge Color', type: 'color', defaultValue: '#a855f7' },
    ],
    html: `
<div class="pr-card">
  <div class="pr-top">
    <span class="pr-badge mono" id="prBadge">OPEN</span>
    <span class="pr-title">feat(runtime): zero-alloc spring substepper</span>
    <span class="pr-num mono">#1048</span>
  </div>
  <div class="pr-mid">
    <div class="reviewers">
      <div class="rev" id="rev0"><span class="rav r0">AL</span><span class="rchk">✓</span></div>
      <div class="rev" id="rev1"><span class="rav r1">MK</span><span class="rchk">✓</span></div>
      <div class="rev" id="rev2"><span class="rav r2">SR</span><span class="rchk">✓</span></div>
    </div>
    <span class="rev-txt mono" id="revTxt">1 / 3 approved</span>
    <button class="merge-btn" id="mergeBtn" type="button">Approve →</button>
  </div>
</div>
`,
    css: `
.pr-card {
  width: 454px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 16px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
  display: flex; flex-direction: column; gap: 14px;
}
[data-theme="light"] .pr-card { box-shadow: 0 16px 38px rgba(0, 0, 0, 0.08); }
.pr-top { display: flex; align-items: center; gap: 9px; }
.pr-badge {
  font-size: 10px; font-weight: 700; padding: 3px 9px; border-radius: 999px;
  background: rgba(16, 185, 129, 0.16); color: #34d399;
  border: 1px solid rgba(16, 185, 129, 0.35);
  transition: background-color 240ms ease, color 240ms ease, border-color 240ms ease;
}
.pr-badge.merged {
  background: color-mix(in srgb, var(--accent) 22%, transparent);
  color: var(--accent);
  border-color: color-mix(in srgb, var(--accent) 50%, transparent);
}
.pr-title { flex: 1; font-size: 12.5px; font-weight: 600; color: var(--ink); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.pr-num { font-size: 11px; color: var(--ink-3); }
.pr-mid { display: flex; align-items: center; gap: 12px; }
.reviewers { display: flex; align-items: center; gap: 8px; }
.rev { position: relative; width: 32px; height: 32px; }
.rav {
  width: 32px; height: 32px; border-radius: 50%;
  display: grid; place-items: center;
  font-size: 10.5px; font-weight: 700; color: #fff;
  border: 1.5px solid var(--line-strong);
  opacity: 0.45; transition: opacity 220ms ease, border-color 220ms ease;
}
.rev.ok .rav { opacity: 1; border-color: #34d399; }
.r0 { background: #2563eb; }
.r1 { background: #0891b2; }
.r2 { background: #7c3aed; }
.rchk {
  position: absolute; right: -2px; bottom: -2px;
  width: 14px; height: 14px; border-radius: 50%;
  background: #10b981; color: #fff;
  font-size: 9px; font-weight: 800;
  display: grid; place-items: center;
  transform: scale(0);
  transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
}
.rev.ok .rchk { transform: scale(1); }
.rev-txt { font-size: 11.5px; color: var(--ink-2); flex: 1; }
.merge-btn {
  height: 32px; padding: 0 13px; border-radius: 999px; border: 0;
  background: #10b981; color: #fff;
  font-size: 11.5px; font-weight: 600; cursor: pointer;
  transition: background-color 240ms ease, transform 140ms ease;
}
.merge-btn:active { transform: scale(0.95); }
.merge-btn.merged { background: var(--accent); }
`,
    js: `
const revs = [0, 1, 2].map((i) => document.getElementById('rev' + i));
const prBadge = document.getElementById('prBadge');
const revTxt = document.getElementById('revTxt');
const mergeBtn = document.getElementById('mergeBtn');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 2600);

let step = 1;
let lastAuto = -1;

function setStep(s) {
  step = ((s % 5) + 5) % 5; // 0..3 approvals, 4 = merged
  const merged = step === 4;
  const approved = merged ? 3 : step;
  revs.forEach((r, i) => r.classList.toggle('ok', i < approved));
  prBadge.classList.toggle('merged', merged);
  prBadge.textContent = merged ? 'MERGED' : (approved === 3 ? 'READY' : 'OPEN');
  revTxt.textContent = merged ? 'Merged into main · 14s ago' : (approved + ' / 3 approved');
  mergeBtn.classList.toggle('merged', merged);
  mergeBtn.textContent = merged ? 'Merged ✓' : (approved === 3 ? 'Squash & Merge' : 'Approve →');
}

mergeBtn.addEventListener('click', () => { idle.markInput(); setStep(step + 1); });
setStep(1);

FORMA.createLoop(({ elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.cycleSpeed) || 1.0;
  if (idle.idle) {
    const s = Math.floor(((t + 1.75) * 0.92 * spd) % 5);
    if (s !== lastAuto) { lastAuto = s; setStep(s); }
  }
});
`,
  },

  // 350. motion-container-pod-grid
  {
    slug: 'motion-container-pod-grid',
    section: 'motion',
    group: 'devops-system',
    titleZh: '容器集群健康网格微件',
    titleEn: 'Container Pod Health Grid',
    summaryZh: '6×4 Kubernetes Pod 健康网格实时脉冲呼吸健康绿并可视化滚动重启琥珀节点。',
    summaryEn: '6x4 Kubernetes pod tile grid pulsing healthy green and rolling-restart amber pods.',
    tags: ['暗黑质感', '暗色模式', '微交互', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'pulseRate', labelZh: '巡检速率', labelEn: 'Pulse Rate', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1 },
      { key: 'accent', labelZh: '健康绿主色', labelEn: 'Healthy Color', type: 'color', defaultValue: '#34d399' },
    ],
    html: `
<div class="k8s-card">
  <div class="k8s-head">
    <div>
      <div class="k8s-title mono">cluster/edge-prod-us1</div>
      <div class="k8s-sub mono" id="k8sSub">22 healthy · 2 rolling restart</div>
    </div>
    <button class="roll-btn mono" id="rollBtn" type="button">Rollout</button>
  </div>
  <div class="pod-grid" id="podGrid"></div>
</div>
`,
    css: `
.k8s-card {
  width: 424px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 16px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.52);
  display: flex; flex-direction: column; gap: 14px;
}
[data-theme="light"] .k8s-card { box-shadow: 0 16px 38px rgba(0, 0, 0, 0.08); }
.k8s-head { display: flex; justify-content: space-between; align-items: center; }
.k8s-title { font-size: 12.5px; font-weight: 700; color: var(--ink); }
.k8s-sub { font-size: 10.5px; color: var(--ink-3); margin-top: 2px; }
.roll-btn {
  height: 28px; padding: 0 11px; border-radius: 8px;
  border: 1px solid var(--line-strong);
  background: var(--card-surface); color: var(--ink);
  font-size: 11px; font-weight: 600; cursor: pointer;
}
.pod-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 8px;
}
.pod {
  height: 36px; border-radius: 9px;
  border: 1px solid rgba(52, 211, 153, 0.3);
  background: rgba(52, 211, 153, 0.14);
  display: flex; align-items: center; justify-content: center;
  font-size: 9.5px; font-weight: 700; color: var(--accent);
  cursor: pointer; will-change: transform, opacity;
  transition: background-color 240ms ease, border-color 240ms ease, color 240ms ease;
}
.pod.warn {
  background: rgba(245, 158, 11, 0.18);
  border-color: rgba(245, 158, 11, 0.55);
  color: #fbbf24;
}
`,
    js: `
const grid = document.getElementById('podGrid');
const sub = document.getElementById('k8sSub');
const rollBtn = document.getElementById('rollBtn');
const pods = [];
const restartTimers = new Array(24).fill(0);

for (let i = 0; i < 24; i++) {
  const el = document.createElement('button');
  el.type = 'button';
  el.className = 'pod mono';
  el.textContent = 'p' + String(i + 1).padStart(2, '0');
  el.addEventListener('click', () => {
    idle.markInput();
    restartTimers[i] = 1.8;
  });
  grid.appendChild(el);
  pods.push(el);
}

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 2400);

let waveIdx = 0;
let waveClock = 0;

rollBtn.addEventListener('click', () => {
  idle.markInput();
  for (let i = 0; i < 6; i++) restartTimers[(waveIdx + i) % 24] = 1.4 + i * 0.2;
  waveIdx = (waveIdx + 6) % 24;
});

restartTimers[3] = 1.5;
restartTimers[14] = 1.9;

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const rate = Number(params.pulseRate) || 1.0;

  waveClock += dt * rate;
  if (waveClock > 0.72) {
    waveClock = 0;
    restartTimers[waveIdx] = 1.35;
    waveIdx = (waveIdx + 1) % 24;
  }

  let rolling = 0;
  pods.forEach((el, i) => {
    if (restartTimers[i] > 0) {
      restartTimers[i] = Math.max(0, restartTimers[i] - dt * rate);
      rolling++;
      el.classList.add('warn');
      const s = 0.94 + 0.08 * Math.sin(t * 10 + i);
      el.style.transform = 'scale(' + s.toFixed(3) + ')';
      el.style.opacity = '1';
    } else {
      el.classList.remove('warn');
      const breath = 0.72 + 0.28 * Math.sin(t * 2.6 * rate + i * 0.45);
      el.style.transform = 'scale(1)';
      el.style.opacity = breath.toFixed(3);
    }
  });
  sub.textContent = (24 - rolling) + ' healthy · ' + rolling + ' rolling restart';
});
`,
  },

  // 351. motion-log-level-filter
  {
    slug: 'motion-log-level-filter',
    section: 'motion',
    group: 'devops-system',
    titleZh: '控制台日志级别筛选条',
    titleEn: 'Console Log Level Filter',
    summaryZh: 'ALL / INFO / WARN / ERROR 筛选胶囊联动等宽实时日志流，高亮并过滤对应日志条目。',
    summaryEn: 'ALL / INFO / WARN / ERROR filter pills dynamically filtering live monospace log lines.',
    tags: ['暗黑质感', '暗色模式', '微交互', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'cycleSpeed', labelZh: '筛选轮播', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '激活高亮', labelEn: 'Active Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
<div class="log-card">
  <div class="log-bar" id="logBar">
    <button class="lv-btn active" data-lv="ALL" type="button">ALL</button>
    <button class="lv-btn" data-lv="INFO" type="button">INFO</button>
    <button class="lv-btn" data-lv="WARN" type="button">WARN</button>
    <button class="lv-btn" data-lv="ERROR" type="button">ERROR</button>
    <span class="live-tag mono">LIVE ●</span>
  </div>
  <div class="log-list mono" id="logList">
    <div class="l-row" data-lv="INFO"><span class="ts">14:02:11</span><span class="b info">INFO</span><span class="lm">Edge worker warm boot in 11ms</span></div>
    <div class="l-row" data-lv="WARN"><span class="ts">14:02:12</span><span class="b warn">WARN</span><span class="lm">Cache miss ratio 14.2% on ap-east</span></div>
    <div class="l-row" data-lv="ERROR"><span class="ts">14:02:14</span><span class="b err">ERR </span><span class="lm">Upstream 502 retry #1 -> recovered</span></div>
    <div class="l-row" data-lv="INFO"><span class="ts">14:02:15</span><span class="b info">INFO</span><span class="lm">TLS handshake completed · 200 OK</span></div>
    <div class="l-row" data-lv="WARN"><span class="ts">14:02:17</span><span class="b warn">WARN</span><span class="lm">Rate limiter burst at 82% quota</span></div>
  </div>
</div>
`,
    css: `
.log-card {
  width: 458px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 13px 14px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.52);
  display: flex; flex-direction: column; gap: 11px;
}
[data-theme="light"] .log-card { box-shadow: 0 16px 38px rgba(0, 0, 0, 0.08); }
.log-bar { display: flex; align-items: center; gap: 6px; }
.lv-btn {
  height: 26px; padding: 0 10px; border-radius: 999px;
  border: 1px solid var(--line); background: var(--card-surface);
  color: var(--ink-2); font-size: 10.5px; font-weight: 700; cursor: pointer;
  transition: background-color 180ms ease, color 180ms ease, border-color 180ms ease;
}
.lv-btn.active {
  background: color-mix(in srgb, var(--accent) 18%, transparent);
  color: var(--accent);
  border-color: color-mix(in srgb, var(--accent) 45%, transparent);
}
.live-tag { margin-left: auto; font-size: 10px; font-weight: 700; color: #34d399; }
.log-list {
  display: flex; flex-direction: column; gap: 5px;
  min-height: 146px;
}
.l-row {
  display: flex; align-items: center; gap: 8px;
  padding: 5px 8px; border-radius: 8px;
  background: var(--card-surface);
  border: 1px solid var(--line);
  font-size: 11px;
  transition: opacity 200ms ease, transform 220ms cubic-bezier(0.22,1,0.36,1), max-height 240ms ease, padding 220ms ease, margin 220ms ease;
  max-height: 36px; overflow: hidden;
}
.l-row.hidden { max-height: 0; opacity: 0; padding-top: 0; padding-bottom: 0; border-width: 0; margin: -2.5px 0; transform: translateX(-8px); }
.ts { color: var(--ink-3); font-size: 10px; }
.b { font-size: 9.5px; font-weight: 700; padding: 1px 5px; border-radius: 4px; }
.b.info { background: rgba(56, 189, 248, 0.16); color: #38bdf8; }
.b.warn { background: rgba(251, 191, 36, 0.16); color: #fbbf24; }
.b.err { background: rgba(248, 113, 113, 0.18); color: #f87171; }
.lm { color: var(--ink); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
`,
    js: `
const btns = Array.from(document.querySelectorAll('.lv-btn'));
const rows = Array.from(document.querySelectorAll('.l-row'));
const liveTag = document.querySelector('.live-tag');
const levels = ['ALL', 'INFO', 'WARN', 'ERROR'];

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 2600);

let current = 'ALL';
let lastAuto = -1;

function setLevel(lv) {
  current = lv;
  btns.forEach((b) => b.classList.toggle('active', b.dataset.lv === current));
  rows.forEach((r) => {
    const show = current === 'ALL' || r.dataset.lv === current;
    r.classList.toggle('hidden', !show);
  });
}

btns.forEach((b) => b.addEventListener('click', () => { idle.markInput(); setLevel(b.dataset.lv); }));

FORMA.createLoop(({ elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.cycleSpeed) || 1.0;
  if (idle.idle) {
    const step = Math.floor((t * 0.65 * spd) % levels.length);
    if (step !== lastAuto) { lastAuto = step; setLevel(levels[step]); }
  }
  liveTag.style.opacity = (0.45 + 0.55 * Math.abs(Math.sin(t * 3.5))).toFixed(2);
});
`,
  },

  // 352. motion-semver-bump-pill
  {
    slug: 'motion-semver-bump-pill',
    section: 'motion',
    group: 'devops-system',
    titleZh: '语义化版本号步进器',
    titleEn: 'Semver Version Bumper',
    summaryZh: 'Major / Minor / Patch 步进按钮驱动等宽版本号 v2.4.1 以纵向滚轮弹簧丝滑跳变。',
    summaryEn: 'Major / Minor / Patch pills rolling v2.4.1 cleanly with vertical digit motion.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '数字弹力', labelEn: 'Digit Spring', type: 'range', defaultValue: 320, min: 160, max: 500, step: 20 },
      { key: 'accent', labelZh: '发布高亮色', labelEn: 'Release Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="sv-card">
  <div class="sv-display mono">
    <span class="sv-v">v</span>
    <span class="dig" id="dMaj">2</span>
    <span class="dot">.</span>
    <span class="dig" id="dMin">4</span>
    <span class="dot">.</span>
    <span class="dig" id="dPat">1</span>
  </div>
  <div class="sv-btns">
    <button class="sv-btn" data-t="maj" type="button">+ Major</button>
    <button class="sv-btn" data-t="min" type="button">+ Minor</button>
    <button class="sv-btn active" data-t="pat" type="button">+ Patch</button>
  </div>
  <div class="sv-tag mono" id="svTag">git tag v2.4.1 · ready to publish</div>
</div>
`,
    css: `
.sv-card {
  width: 398px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-radius: 20px;
  padding: 20px 22px 16px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
  display: flex; flex-direction: column; align-items: center; gap: 15px;
}
[data-theme="dark"] .sv-card { box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55); }
.sv-display {
  display: flex; align-items: baseline; justify-content: center;
  font-size: 40px; font-weight: 700; letter-spacing: -0.03em; color: var(--ink);
  height: 48px; overflow: hidden;
}
.sv-v { color: var(--accent); margin-right: 2px; }
.dot { color: var(--ink-3); margin: 0 2px; }
.dig { display: inline-block; min-width: 24px; text-align: center; will-change: transform, opacity; }
.sv-btns {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; width: 100%;
}
.sv-btn {
  height: 36px; border-radius: 10px;
  border: 1px solid var(--line); background: var(--card-surface);
  color: var(--ink); font-size: 12px; font-weight: 600; cursor: pointer;
  transition: border-color 180ms ease, background-color 180ms ease, color 180ms ease, transform 120ms ease;
}
.sv-btn:active { transform: scale(0.95); }
.sv-btn.active {
  background: color-mix(in srgb, var(--accent) 14%, var(--card-bg));
  border-color: var(--accent); color: var(--accent);
}
.sv-tag { font-size: 11px; color: var(--ink-3); }
`,
    js: `
const dMaj = document.getElementById('dMaj');
const dMin = document.getElementById('dMin');
const dPat = document.getElementById('dPat');
const svTag = document.getElementById('svTag');
const btns = Array.from(document.querySelectorAll('.sv-btn'));

let params = Object.assign({}, FORMA.params);
const sMaj = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 320, damping: 20 });
const sMin = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 320, damping: 20 });
const sPat = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 320, damping: 20 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  const k = Number(params.stiffness) || 320;
  sMaj.stiffness = k; sMin.stiffness = k; sPat.stiffness = k;
});

const idle = FORMA.createIdleController(stage, 2500);
let maj = 2, min = 4, pat = 1;
let lastAuto = -1;

function bump(kind) {
  btns.forEach((b) => b.classList.toggle('active', b.dataset.t === kind));
  if (kind === 'maj') {
    maj = maj >= 9 ? 1 : maj + 1; min = 0; pat = 0;
    sMaj.snap(24); sMaj.set(0); sMin.snap(18); sMin.set(0); sPat.snap(18); sPat.set(0);
  } else if (kind === 'min') {
    min = min >= 9 ? 0 : min + 1; pat = 0;
    sMin.snap(24); sMin.set(0); sPat.snap(18); sPat.set(0);
  } else {
    pat = pat >= 9 ? 0 : pat + 1;
    sPat.snap(24); sPat.set(0);
  }
  dMaj.textContent = String(maj);
  dMin.textContent = String(min);
  dPat.textContent = String(pat);
  svTag.textContent = 'git tag v' + maj + '.' + min + '.' + pat + ' · ready to publish';
}

btns.forEach((b) => b.addEventListener('click', () => { idle.markInput(); bump(b.dataset.t); }));

const seq = ['pat', 'pat', 'min', 'maj'];
FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const step = Math.floor((t + 0.7) * 0.95);
    if (step !== lastAuto && step > 0) { lastAuto = step; bump(seq[step % seq.length]); }
  }
  dMaj.style.transform = 'translateY(' + sMaj.step(dt).toFixed(2) + 'px)';
  dMin.style.transform = 'translateY(' + sMin.step(dt).toFixed(2) + 'px)';
  dPat.style.transform = 'translateY(' + sPat.step(dt).toFixed(2) + 'px)';
});
`,
  },

  // 353. motion-edge-region-pills
  {
    slug: 'motion-edge-region-pills',
    section: 'motion',
    group: 'devops-system',
    titleZh: '边缘节点区域切换器',
    titleEn: 'Edge Region Latency Switcher',
    summaryZh: 'US-East / EU-West / AP-Tokyo 边缘节点切换条伴随动态延迟 ms 滚动与信号灯脉冲。',
    summaryEn: 'US-East / EU-West / AP-Tokyo selector displaying live animated ping ms indicator.',
    tags: ['暗黑质感', '暗色模式', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'jitter', labelZh: '网络抖动', labelEn: 'Ping Jitter', type: 'range', defaultValue: 3, min: 1, max: 10, step: 1 },
      { key: 'accent', labelZh: '节点高亮', labelEn: 'Node Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
<div class="edge-card">
  <div class="edge-pills" id="edgePills">
    <div class="edge-bg" id="edgeBg"></div>
    <button class="e-btn active" data-i="0" type="button"><span class="e-code mono">IAD1</span><span class="e-name">US-East</span></button>
    <button class="e-btn" data-i="1" type="button"><span class="e-code mono">FRA1</span><span class="e-name">EU-West</span></button>
    <button class="e-btn" data-i="2" type="button"><span class="e-code mono">HND1</span><span class="e-name">AP-Tokyo</span></button>
  </div>
  <div class="telemetry">
    <div class="t-left">
      <span class="ping-led" id="pingLed"></span>
      <span class="t-loc" id="tLoc">Ashburn, Virginia · Anycast Edge</span>
    </div>
    <span class="ping-val mono" id="pingVal">14 ms</span>
  </div>
</div>
`,
    css: `
.edge-card {
  width: 446px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 15px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.52);
  display: flex; flex-direction: column; gap: 13px;
}
[data-theme="light"] .edge-card { box-shadow: 0 16px 38px rgba(0, 0, 0, 0.08); }
.edge-pills {
  position: relative;
  display: grid; grid-template-columns: repeat(3, 1fr);
  padding: 4px; border-radius: 13px;
  background: var(--card-surface); border: 1px solid var(--line);
}
.edge-bg {
  position: absolute; top: 4px; left: 4px;
  width: calc((100% - 8px) / 3); height: calc(100% - 8px);
  border-radius: 9px;
  background: var(--card-bg);
  border: 1px solid color-mix(in srgb, var(--accent) 42%, var(--line));
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
  will-change: transform;
}
.e-btn {
  position: relative; z-index: 1;
  border: 0; background: transparent; cursor: pointer;
  height: 46px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px;
}
.e-code { font-size: 10px; font-weight: 700; color: var(--ink-3); }
.e-name { font-size: 12px; font-weight: 600; color: var(--ink-2); }
.e-btn.active .e-code { color: var(--accent); }
.e-btn.active .e-name { color: var(--ink); }
.telemetry {
  display: flex; align-items: center; justify-content: space-between;
  padding: 10px 13px; border-radius: 11px;
  background: var(--card-surface); border: 1px solid var(--line);
}
.t-left { display: flex; align-items: center; gap: 9px; }
.ping-led {
  width: 8px; height: 8px; border-radius: 50%;
  background: #34d399; box-shadow: 0 0 10px #34d399;
}
.t-loc { font-size: 12px; color: var(--ink-2); }
.ping-val { font-size: 13px; font-weight: 700; color: #34d399; }
`,
    js: `
const regions = [
  { loc: 'Ashburn, Virginia · Anycast Edge', base: 14, col: '#34d399' },
  { loc: 'Frankfurt, Germany · EU Core', base: 36, col: '#38bdf8' },
  { loc: 'Tokyo, Japan · AP-Northeast', base: 68, col: '#fbbf24' },
];
const btns = Array.from(document.querySelectorAll('.e-btn'));
const edgeBg = document.getElementById('edgeBg');
const tLoc = document.getElementById('tLoc');
const pingVal = document.getElementById('pingVal');
const pingLed = document.getElementById('pingLed');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 2500);

const xS = new FORMA.Spring(0, { stiffness: 320, damping: 25 });
const msS = new FORMA.Spring(14, { stiffness: 180, damping: 22 });
let sel = 0;
let lastAuto = -1;

function pick(i) {
  sel = ((i % 3) + 3) % 3;
  btns.forEach((b, idx) => b.classList.toggle('active', idx === sel));
  xS.set(sel);
  const r = regions[sel];
  msS.set(r.base);
  tLoc.textContent = r.loc;
  pingVal.style.color = r.col;
  pingLed.style.background = r.col;
  pingLed.style.boxShadow = '0 0 10px ' + r.col;
}

btns.forEach((b) => b.addEventListener('click', () => { idle.markInput(); pick(Number(b.dataset.i)); }));
pick(0);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const jit = Number(params.jitter) || 3;
  if (idle.idle) {
    const step = Math.floor((t * 0.65) % 3);
    if (step !== lastAuto) { lastAuto = step; pick(step); }
  }
  const pos = xS.step(dt);
  edgeBg.style.transform = 'translateX(' + (pos * 100).toFixed(2) + '%)';
  const liveMs = Math.max(4, Math.round(msS.step(dt) + Math.sin(t * 4.5) * jit));
  pingVal.textContent = liveMs + ' ms';
  pingLed.style.opacity = (0.55 + 0.45 * Math.sin(t * 6)).toFixed(2);
});
`,
  },

  // 354. motion-git-branch-merge
  {
    slug: 'motion-git-branch-merge',
    section: 'motion',
    group: 'devops-system',
    titleZh: 'Git 分支合并轨道卡',
    titleEn: 'Git Branch Merge Graph',
    summaryZh: '精炼 SVG 提交轨道动态演绎 feature 分支从检出、提交到平滑并回 main 主干的全过程。',
    summaryEn: 'Crisp SVG commit rail animating a feature branch merging cleanly back into main.',
    tags: ['暗黑质感', '暗色模式', '微交互', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'speed', labelZh: '合并速率', labelEn: 'Merge Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '分支轨道色', labelEn: 'Branch Color', type: 'color', defaultValue: '#a855f7' },
    ],
    html: `
<div class="git-card" id="gitCard">
  <div class="git-head">
    <span class="br-pill mono">main</span>
    <span class="arr">←</span>
    <span class="br-pill feat mono">feat/spring-v2</span>
    <span class="git-st mono" id="gitSt">MERGING…</span>
  </div>
  <svg class="graph" viewBox="0 0 416 112">
    <line x1="28" y1="32" x2="388" y2="32" stroke="var(--line-strong)" stroke-width="3" stroke-linecap="round"/>
    <line id="mainProg" x1="28" y1="32" x2="388" y2="32" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
    <path d="M 96 32 C 128 32, 134 80, 168 80 L 268 80 C 302 80, 308 32, 340 32" fill="none" stroke="var(--line-strong)" stroke-width="3" stroke-linecap="round"/>
    <path id="featPath" d="M 96 32 C 128 32, 134 80, 168 80 L 268 80 C 302 80, 308 32, 340 32" fill="none" stroke="var(--accent)" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="42" cy="32" r="6" fill="#38bdf8"/>
    <circle cx="96" cy="32" r="6" fill="#38bdf8"/>
    <circle id="nF1" cx="182" cy="80" r="6" fill="var(--accent)"/>
    <circle id="nF2" cx="256" cy="80" r="6" fill="var(--accent)"/>
    <circle id="nMerge" cx="340" cy="32" r="8" fill="#10b981"/>
    <circle id="pulseRing" cx="340" cy="32" r="10" fill="none" stroke="#10b981" stroke-width="2"/>
  </svg>
  <div class="git-foot mono">
    <span>3 commits · +218 -42</span>
    <span id="shaTxt">sha 9f3c2a1</span>
  </div>
</div>
`,
    css: `
.git-card {
  width: 454px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 15px 18px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.52);
  display: flex; flex-direction: column; gap: 10px;
  cursor: pointer;
}
[data-theme="light"] .git-card { box-shadow: 0 16px 38px rgba(0, 0, 0, 0.08); }
.git-head { display: flex; align-items: center; gap: 7px; }
.br-pill {
  font-size: 11px; font-weight: 700; padding: 3px 9px; border-radius: 7px;
  background: rgba(56, 189, 248, 0.14); color: #38bdf8;
}
.br-pill.feat { background: color-mix(in srgb, var(--accent) 18%, transparent); color: var(--accent); }
.arr { color: var(--ink-3); font-size: 12px; }
.git-st { margin-left: auto; font-size: 10px; font-weight: 700; color: #34d399; }
.graph { width: 100%; height: 112px; display: block; }
.git-foot { display: flex; justify-content: space-between; font-size: 10.5px; color: var(--ink-3); }
`,
    js: `
const gitCard = document.getElementById('gitCard');
const featPath = document.getElementById('featPath');
const mainProg = document.getElementById('mainProg');
const nF1 = document.getElementById('nF1');
const nF2 = document.getElementById('nF2');
const nMerge = document.getElementById('nMerge');
const pulseRing = document.getElementById('pulseRing');
const gitSt = document.getElementById('gitSt');

const featLen = featPath.getTotalLength();
featPath.style.strokeDasharray = featLen.toFixed(1);
mainProg.style.strokeDasharray = '360';

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

let prog = 0.15;
gitCard.addEventListener('click', () => { prog = 0; });

FORMA.createLoop(({ dt }) => {
  const spd = Number(params.speed) || 1.0;
  prog = (prog + dt * 0.32 * spd) % 1.35;
  const p = FORMA.clamp(prog, 0, 1);

  featPath.style.strokeDashoffset = (featLen * (1 - p)).toFixed(1);
  mainProg.style.strokeDashoffset = (360 * (1 - FORMA.clamp(p * 1.15, 0.25, 1))).toFixed(1);

  nF1.style.opacity = p > 0.32 ? '1' : '0.2';
  nF2.style.opacity = p > 0.62 ? '1' : '0.2';
  const merged = p > 0.94;
  nMerge.style.opacity = merged ? '1' : '0.22';
  const pr = merged ? ((prog - 0.94) / 0.41) : 0;
  pulseRing.setAttribute('r', (8 + pr * 14).toFixed(1));
  pulseRing.style.opacity = merged ? (1 - pr).toFixed(2) : '0';
  gitSt.textContent = merged ? 'MERGED ✓' : (p > 0.6 ? 'REBASING…' : 'BRANCHING…');
});
`,
  },

  // 355. motion-deploy-pipeline-bar
  {
    slug: 'motion-deploy-pipeline-bar',
    section: 'motion',
    group: 'devops-system',
    titleZh: 'CI/CD 四阶段发布流水线',
    titleEn: 'CI/CD 4-Stage Pipeline',
    summaryZh: 'Build -> Test -> Stage -> Prod 四阶段横向流水线顺序点亮进度连线并实时计秒。',
    summaryEn: 'Build -> Test -> Stage -> Prod horizontal pipeline progressing with live stage timers.',
    tags: ['暗黑质感', '暗色模式', '微交互', '卡片'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'deploySpeed', labelZh: '流水线速率', labelEn: 'Pipeline Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1 },
      { key: 'accent', labelZh: '运行脉冲色', labelEn: 'Active Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
<div class="ci-card" id="ciCard">
  <div class="ci-head">
    <span class="ci-repo mono">forma-studio / main</span>
    <span class="ci-state mono" id="ciState">DEPLOYING</span>
  </div>
  <div class="stages">
    <div class="st-node" id="st0"><span class="ic">1</span><span class="nm">Build</span><span class="tm mono" id="tm0">0.0s</span></div>
    <div class="wire"><i id="w0"></i></div>
    <div class="st-node" id="st1"><span class="ic">2</span><span class="nm">Test</span><span class="tm mono" id="tm1">0.0s</span></div>
    <div class="wire"><i id="w1"></i></div>
    <div class="st-node" id="st2"><span class="ic">3</span><span class="nm">Stage</span><span class="tm mono" id="tm2">0.0s</span></div>
    <div class="wire"><i id="w2"></i></div>
    <div class="st-node" id="st3"><span class="ic">4</span><span class="nm">Prod</span><span class="tm mono" id="tm3">0.0s</span></div>
  </div>
</div>
`,
    css: `
.ci-card {
  width: 460px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 16px 18px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.54);
  display: flex; flex-direction: column; gap: 16px;
  cursor: pointer;
}
[data-theme="light"] .ci-card { box-shadow: 0 16px 38px rgba(0, 0, 0, 0.08); }
.ci-head { display: flex; justify-content: space-between; align-items: center; }
.ci-repo { font-size: 12px; font-weight: 700; color: var(--ink); }
.ci-state {
  font-size: 10px; font-weight: 700; padding: 3px 9px; border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 16%, transparent); color: var(--accent);
}
.ci-state.live { background: rgba(16, 185, 129, 0.18); color: #34d399; }
.stages { display: flex; align-items: center; justify-content: space-between; }
.st-node { display: flex; flex-direction: column; align-items: center; gap: 5px; width: 64px; }
.st-node .ic {
  width: 32px; height: 32px; border-radius: 50%;
  border: 1.5px solid var(--line-strong);
  background: var(--card-surface);
  color: var(--ink-3); font-size: 12px; font-weight: 700;
  display: grid; place-items: center;
  transition: background-color 220ms ease, border-color 220ms ease, color 220ms ease, box-shadow 220ms ease;
}
.st-node.run .ic {
  border-color: var(--accent); color: var(--accent);
  box-shadow: 0 0 14px color-mix(in srgb, var(--accent) 45%, transparent);
}
.st-node.done .ic { background: #10b981; border-color: #10b981; color: #fff; }
.st-node .nm { font-size: 11.5px; font-weight: 600; color: var(--ink); }
.st-node .tm { font-size: 10px; color: var(--ink-3); }
.wire { flex: 1; height: 3px; border-radius: 99px; background: var(--line); margin-bottom: 30px; overflow: hidden; }
.wire i {
  display: block; height: 100%; width: 100%;
  background: #10b981; transform-origin: left center;
  transform: scaleX(0); will-change: transform;
}
`,
    js: `
const ciCard = document.getElementById('ciCard');
const ciState = document.getElementById('ciState');
const nodes = [0, 1, 2, 3].map((i) => document.getElementById('st' + i));
const tms = [0, 1, 2, 3].map((i) => document.getElementById('tm' + i));
const wires = [0, 1, 2].map((i) => document.getElementById('w' + i));
const durs = [14.2, 22.8, 9.4, 6.1];

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

let clock = 0.6;
ciCard.addEventListener('click', () => { clock = 0; });

FORMA.createLoop(({ dt }) => {
  const spd = Number(params.deploySpeed) || 1.0;
  clock = (clock + dt * 0.9 * spd) % 5.2;

  const allDone = clock >= 4.0;
  ciState.classList.toggle('live', allDone);
  ciState.textContent = allDone ? 'LIVE ON PROD ✓' : 'RUNNING STAGE ' + (Math.min(4, Math.floor(clock) + 1)) + '/4';

  nodes.forEach((n, i) => {
    const ic = n.querySelector('.ic');
    if (clock >= i + 1) {
      n.classList.remove('run');
      n.classList.add('done');
      ic.textContent = '✓';
      tms[i].textContent = durs[i].toFixed(1) + 's';
    } else if (clock >= i) {
      n.classList.add('run');
      n.classList.remove('done');
      ic.textContent = String(i + 1);
      tms[i].textContent = ((clock - i) * durs[i]).toFixed(1) + 's';
    } else {
      n.classList.remove('run', 'done');
      ic.textContent = String(i + 1);
      tms[i].textContent = '—';
    }
  });

  wires.forEach((w, i) => {
    const p = FORMA.clamp(clock - i, 0, 1);
    w.style.transform = 'scaleX(' + p.toFixed(3) + ')';
  });
});
`,
  },

  // 356. motion-api-method-badge
  {
    slug: 'motion-api-method-badge',
    section: 'motion',
    group: 'devops-system',
    titleZh: 'REST API 方法切换条',
    titleEn: 'REST API Method Switcher',
    summaryZh: 'GET / POST / PUT / DELETE 方法分段条伴随语义色阶形变与端点路径、状态码实时联动。',
    summaryEn: 'GET / POST / PUT / DELETE segmented endpoint bar with semantic color morph.',
    tags: ['暗黑质感', '暗色模式', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'stiffness', labelZh: '切换弹力', labelEn: 'Switch Spring', type: 'range', defaultValue: 340, min: 180, max: 520, step: 20 },
      { key: 'cycleSpeed', labelZh: '演示速率', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.0, step: 0.1 },
    ],
    html: `
<div class="api-card">
  <div class="m-seg" id="mSeg">
    <div class="m-bg" id="mBg"></div>
    <button class="m-btn mono active" data-i="0" type="button">GET</button>
    <button class="m-btn mono" data-i="1" type="button">POST</button>
    <button class="m-btn mono" data-i="2" type="button">PUT</button>
    <button class="m-btn mono" data-i="3" type="button">DELETE</button>
  </div>
  <div class="ep-row mono">
    <span class="ep-badge" id="epBadge">GET</span>
    <span class="ep-url" id="epUrl">/v2/workspaces/acme/deployments</span>
    <span class="ep-code" id="epCode">200</span>
  </div>
</div>
`,
    css: `
.api-card {
  width: 458px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 15px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.52);
  display: flex; flex-direction: column; gap: 13px;
}
[data-theme="light"] .api-card { box-shadow: 0 16px 38px rgba(0, 0, 0, 0.08); }
.m-seg {
  position: relative;
  display: grid; grid-template-columns: repeat(4, 1fr);
  padding: 4px; border-radius: 12px;
  background: var(--card-surface); border: 1px solid var(--line);
}
.m-bg {
  position: absolute; top: 4px; left: 4px;
  width: calc((100% - 8px) / 4); height: calc(100% - 8px);
  border-radius: 8px;
  background: rgba(56, 189, 248, 0.18);
  border: 1px solid rgba(56, 189, 248, 0.45);
  will-change: transform;
  transition: background-color 220ms ease, border-color 220ms ease;
}
.m-btn {
  position: relative; z-index: 1;
  height: 34px; border: 0; background: transparent; cursor: pointer;
  font-size: 11.5px; font-weight: 700; color: var(--ink-3);
  transition: color 180ms ease;
}
.ep-row {
  display: flex; align-items: center; gap: 9px;
  padding: 10px 12px; border-radius: 11px;
  background: var(--card-surface); border: 1px solid var(--line);
  font-size: 12px;
}
.ep-badge {
  font-size: 10px; font-weight: 800; padding: 3px 7px; border-radius: 6px;
}
.ep-url { flex: 1; color: var(--ink); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ep-code { font-size: 11px; font-weight: 700; color: #34d399; }
`,
    js: `
const methods = [
  { name: 'GET', col: '#38bdf8', url: '/v2/workspaces/acme/deployments', code: '200' },
  { name: 'POST', col: '#34d399', url: '/v2/workspaces/acme/deployments', code: '201' },
  { name: 'PUT', col: '#fbbf24', url: '/v2/deployments/dpl_94a/alias', code: '200' },
  { name: 'DELETE', col: '#f87171', url: '/v2/deployments/dpl_94a', code: '204' },
];
const btns = Array.from(document.querySelectorAll('.m-btn'));
const mBg = document.getElementById('mBg');
const epBadge = document.getElementById('epBadge');
const epUrl = document.getElementById('epUrl');
const epCode = document.getElementById('epCode');

let params = Object.assign({}, FORMA.params);
const xS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 340, damping: 25 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  xS.stiffness = Number(params.stiffness) || 340;
});

const idle = FORMA.createIdleController(stage, 2500);
let sel = 0;
let lastAuto = -1;

function pick(i) {
  sel = ((i % 4) + 4) % 4;
  const m = methods[sel];
  xS.set(sel);
  mBg.style.background = m.col + '26';
  mBg.style.borderColor = m.col + '77';
  btns.forEach((b, idx) => { b.style.color = idx === sel ? m.col : ''; });
  epBadge.textContent = m.name;
  epBadge.style.color = m.col;
  epBadge.style.background = m.col + '22';
  epUrl.textContent = m.url;
  epCode.textContent = m.code;
}

btns.forEach((b) => b.addEventListener('click', () => { idle.markInput(); pick(Number(b.dataset.i)); }));
pick(0);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.cycleSpeed) || 1.0;
  if (idle.idle) {
    const step = Math.floor(((t + 0.8) * 0.82 * spd) % 4);
    if (step !== lastAuto) { lastAuto = step; pick(step); }
  }
  const pos = xS.step(dt);
  mBg.style.transform = 'translateX(' + (pos * 100).toFixed(2) + '%)';
});
`,
  },

  // 357. motion-webhook-ping-card
  {
    slug: 'motion-webhook-ping-card',
    section: 'motion',
    group: 'devops-system',
    titleZh: 'Webhook 实时触发脉冲卡',
    titleEn: 'Webhook Live Ping Card',
    summaryZh: '点击事件触发按钮向终点发射流光信号脉冲，抵达后即时点亮 200 OK · 28ms 回执。',
    summaryEn: 'Event trigger button firing a luminous pulse wave into 200 OK · 28ms receipt.',
    tags: ['暗黑质感', '暗色模式', '微交互', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'pulseSpeed', labelZh: '脉冲速率', labelEn: 'Pulse Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '脉冲光色', labelEn: 'Pulse Color', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
<div class="wh-card">
  <div class="wh-top">
    <span class="wh-ev mono">invoice.paid</span>
    <span class="wh-url mono">https://api.acme.dev/hooks</span>
  </div>
  <div class="wh-lane">
    <button class="fire-btn" id="fireBtn" type="button">Ping →</button>
    <div class="wire-track" id="wireTrack">
      <div class="pulse-pkt" id="pkt"></div>
    </div>
    <div class="rcpt mono" id="rcpt">200 OK · 28ms</div>
  </div>
</div>
`,
    css: `
.wh-card {
  width: 454px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 16px 18px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.52);
  display: flex; flex-direction: column; gap: 15px;
}
[data-theme="light"] .wh-card { box-shadow: 0 16px 38px rgba(0, 0, 0, 0.08); }
.wh-top { display: flex; justify-content: space-between; align-items: center; }
.wh-ev {
  font-size: 11px; font-weight: 700; padding: 3px 8px; border-radius: 6px;
  background: color-mix(in srgb, var(--accent) 16%, transparent); color: var(--accent);
}
.wh-url { font-size: 11px; color: var(--ink-3); }
.wh-lane { display: flex; align-items: center; gap: 12px; }
.fire-btn {
  height: 36px; padding: 0 14px; border-radius: 10px; border: 0;
  background: var(--accent); color: #050507;
  font-size: 12px; font-weight: 700; cursor: pointer; flex-shrink: 0;
  box-shadow: 0 0 18px color-mix(in srgb, var(--accent) 38%, transparent);
  transition: transform 130ms ease;
}
.fire-btn:active { transform: scale(0.94); }
.wire-track {
  position: relative; flex: 1; height: 4px; border-radius: 99px;
  background: var(--line-strong); overflow: hidden;
}
.pulse-pkt {
  position: absolute; top: -2px; left: 0; width: 42px; height: 8px;
  border-radius: 99px;
  background: linear-gradient(90deg, transparent, var(--accent), #fff);
  box-shadow: 0 0 14px var(--accent);
  will-change: transform, opacity;
}
.rcpt {
  height: 34px; padding: 0 11px; border-radius: 10px;
  border: 1px solid rgba(52, 211, 153, 0.35);
  background: rgba(16, 185, 129, 0.14);
  color: #34d399; font-size: 11px; font-weight: 700;
  display: grid; place-items: center; white-space: nowrap;
  will-change: transform;
}
`,
    js: `
const fireBtn = document.getElementById('fireBtn');
const wireTrack = document.getElementById('wireTrack');
const pkt = document.getElementById('pkt');
const rcpt = document.getElementById('rcpt');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 2400);

const rcptS = new FORMA.Spring(1, { stiffness: 360, damping: 18 });
let travel = 0.05;
let active = true;
let delivered = false;
let autoClock = 0;

function fire() {
  travel = 0;
  active = true;
  delivered = false;
}

fireBtn.addEventListener('click', () => { idle.markInput(); fire(); });

FORMA.createLoop(({ dt }) => {
  const spd = Number(params.pulseSpeed) || 1.0;
  if (idle.idle && !active) {
    autoClock += dt * spd;
    if (autoClock > 0.9) { autoClock = 0; fire(); }
  }
  const w = wireTrack.clientWidth || 160;
  if (active) {
    travel += dt * 1.45 * spd;
    if (travel >= 1) {
      active = false;
      if (!delivered) {
        delivered = true;
        const ms = 22 + Math.floor(Math.random() * 14);
        rcpt.textContent = '200 OK · ' + ms + 'ms';
        rcptS.impulse(2.8);
      }
    }
    pkt.style.opacity = '1';
    pkt.style.transform = 'translateX(' + (travel * (w + 42) - 42).toFixed(1) + 'px)';
  } else {
    pkt.style.opacity = '0';
  }
  const sc = rcptS.step(dt);
  rcpt.style.transform = 'scale(' + sc.toFixed(3) + ')';
});
`,
  },

  // 358. motion-code-run-output
  {
    slug: 'motion-code-run-output',
    section: 'motion',
    group: 'devops-system',
    titleZh: '交互代码运行通过面板',
    titleEn: 'Interactive Code Run Panel',
    summaryZh: '精简代码编辑器点击 Run 按钮执行断言，丝滑展开绿色 4/4 tests passed 控制台输出。',
    summaryEn: 'Mini code snippet with Run pill revealing animated green 4/4 tests passed console.',
    tags: ['暗黑质感', '暗色模式', '微交互', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'stiffness', labelZh: '控制台弹力', labelEn: 'Console Spring', type: 'range', defaultValue: 260, min: 150, max: 440, step: 20 },
      { key: 'accent', labelZh: '运行按钮色', labelEn: 'Run Accent', type: 'color', defaultValue: '#34d399' },
    ],
    html: `
<div class="code-card">
  <div class="code-top">
    <span class="file mono">spring.spec.ts</span>
    <button class="run-btn" id="runBtn" type="button">
      <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>
      <span id="runLbl">Run</span>
    </button>
  </div>
  <pre class="snippet mono"><span class="kw">const</span> s = <span class="kw">new</span> Spring(<span class="num">0</span>, { stiffness: <span class="num">320</span> });
s.set(<span class="num">1</span>); s.step(<span class="num">0.016</span>);
expect(s.value).toBeGreaterThan(<span class="num">0</span>);</pre>
  <div class="out-wrap" id="outWrap">
    <div class="out-box mono" id="outInner">
      <div class="out-pass">✓ 4 / 4 tests passed <span class="out-ms">in 18ms</span></div>
      <div class="out-line">  ✓ settles within precision · ✓ zero overshoot</div>
    </div>
  </div>
</div>
`,
    css: `
.code-card {
  width: 454px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 13px 15px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.54);
}
[data-theme="light"] .code-card { box-shadow: 0 16px 38px rgba(0, 0, 0, 0.08); }
.code-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
.file { font-size: 11.5px; font-weight: 600; color: var(--ink-2); }
.run-btn {
  display: inline-flex; align-items: center; gap: 6px;
  height: 28px; padding: 0 12px; border-radius: 999px; border: 0;
  background: var(--accent); color: #050507;
  font-size: 11.5px; font-weight: 700; cursor: pointer;
  transition: transform 130ms ease;
}
.run-btn:active { transform: scale(0.95); }
.snippet {
  margin: 0; padding: 11px 12px; border-radius: 11px;
  background: var(--card-surface); border: 1px solid var(--line);
  font-size: 11.5px; line-height: 1.55; color: var(--ink);
  overflow: hidden;
}
.kw { color: #c084fc; }
.num { color: #38bdf8; }
.out-wrap { overflow: hidden; height: 0; opacity: 0; will-change: height, opacity; }
.out-box {
  margin-top: 10px; padding: 9px 11px; border-radius: 10px;
  background: rgba(16, 185, 129, 0.12);
  border: 1px solid rgba(52, 211, 153, 0.35);
  font-size: 11px;
}
.out-pass { color: #34d399; font-weight: 700; }
.out-ms { color: var(--ink-3); font-weight: 500; }
.out-line { color: var(--ink-2); margin-top: 3px; font-size: 10.5px; }
`,
    js: `
const runBtn = document.getElementById('runBtn');
const runLbl = document.getElementById('runLbl');
const outWrap = document.getElementById('outWrap');
const outInner = document.getElementById('outInner');

let params = Object.assign({}, FORMA.params);
const openS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 260, damping: 24 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  openS.stiffness = Number(params.stiffness) || 260;
});

const idle = FORMA.createIdleController(stage, 2600);
let shown = false;
let lastAuto = -1;

function triggerRun(show) {
  shown = show;
  openS.set(shown ? 1 : 0);
  runLbl.textContent = shown ? 'Re-run' : 'Run';
}

runBtn.addEventListener('click', () => { idle.markInput(); triggerRun(!shown); });

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const phase = (t % 4.4) > 0.34 && (t % 4.4) < 3.6 ? 1 : 0;
    if (phase !== lastAuto) { lastAuto = phase; triggerRun(phase === 1); }
  }
  const v = FORMA.clamp(openS.step(dt), 0, 1.04);
  const fullH = (outInner.offsetHeight || 56) + 12;
  outWrap.style.height = Math.max(0, v * fullH).toFixed(1) + 'px';
  outWrap.style.opacity = FORMA.clamp(v * 1.25, 0, 1).toFixed(3);
});
`,
  },

  // 359. motion-bluetooth-pair-bar
  {
    slug: 'motion-bluetooth-pair-bar',
    section: 'motion',
    group: 'devops-system',
    titleZh: '蓝牙外设配对连接卡',
    titleEn: 'Bluetooth Pair Radar Card',
    summaryZh: '蓝牙配对胶囊先以同心雷达波扫描附近外设，随后丝滑锁定为 AirPods Max · 94% 电量徽章。',
    summaryEn: 'Device pairing pill sweeping radar waves into connected AirPods Max · 94% badge.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'radarSpeed', labelZh: '扫描速率', labelEn: 'Radar Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '蓝牙主色', labelEn: 'Bluetooth Blue', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
<button class="bt-pill" id="btPill" type="button">
  <span class="bt-radar">
    <span class="r-wave" id="rw0"></span>
    <span class="r-wave" id="rw1"></span>
    <span class="bt-core" id="btCore">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6.5 6.5 17.5 17.5 12 23 12 1 17.5 6.5 6.5 17.5"/></svg>
    </span>
  </span>
  <span class="bt-info">
    <span class="bt-name" id="btName">Searching Bluetooth…</span>
    <span class="bt-sub" id="btSub">Hold pairing button near Mac</span>
  </span>
  <span class="bat-pill mono" id="batPill">SCAN</span>
</button>
`,
    css: `
.bt-pill {
  display: flex; align-items: center; gap: 14px;
  min-width: 376px; padding: 12px 16px 12px 14px;
  border-radius: 999px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
  cursor: pointer; text-align: left;
  transition: transform 140ms ease, border-color 240ms ease;
}
.bt-pill:active { transform: scale(0.97); }
.bt-pill.connected { border-color: color-mix(in srgb, var(--accent) 45%, var(--line)); }
[data-theme="dark"] .bt-pill { box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55); }
.bt-radar { position: relative; width: 42px; height: 42px; display: grid; place-items: center; flex-shrink: 0; }
.r-wave {
  position: absolute; inset: 0; border-radius: 50%;
  border: 1.5px solid var(--accent); pointer-events: none;
  will-change: transform, opacity;
}
.bt-core {
  position: relative; z-index: 1;
  width: 36px; height: 36px; border-radius: 50%;
  background: color-mix(in srgb, var(--accent) 14%, var(--card-surface));
  color: var(--accent); display: grid; place-items: center;
  transition: background-color 240ms ease, color 240ms ease;
}
.bt-pill.connected .bt-core { background: var(--accent); color: #fff; }
.bt-info { display: flex; flex-direction: column; gap: 2px; flex: 1; }
.bt-name { font-size: 13.5px; font-weight: 600; color: var(--ink); }
.bt-sub { font-size: 11px; color: var(--ink-3); }
.bat-pill {
  padding: 5px 10px; border-radius: 999px;
  background: var(--card-surface); border: 1px solid var(--line);
  font-size: 11px; font-weight: 700; color: var(--ink-2);
  transition: background-color 240ms ease, color 240ms ease, border-color 240ms ease;
}
.bt-pill.connected .bat-pill {
  background: rgba(16, 185, 129, 0.14); color: #10b981; border-color: rgba(16, 185, 129, 0.35);
}
`,
    js: `
const btPill = document.getElementById('btPill');
const rw0 = document.getElementById('rw0');
const rw1 = document.getElementById('rw1');
const btName = document.getElementById('btName');
const btSub = document.getElementById('btSub');
const batPill = document.getElementById('batPill');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 2600);

let connected = false;
let lastAuto = -1;

function setConnected(v) {
  connected = v;
  btPill.classList.toggle('connected', connected);
  btName.textContent = connected ? 'AirPods Max' : 'Searching Bluetooth…';
  btSub.textContent = connected ? 'Spatial Audio · Connected' : 'Scanning nearby peripherals';
  batPill.textContent = connected ? '94% ●' : 'SCAN';
}

btPill.addEventListener('click', () => { idle.markInput(); setConnected(!connected); });
setConnected(false);

FORMA.createLoop(({ elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.radarSpeed) || 1.0;
  if (idle.idle) {
    const phase = (t % 4.6) > 2.1 ? 1 : 0;
    if (phase !== lastAuto) { lastAuto = phase; setConnected(phase === 1); }
  }
  [rw0, rw1].forEach((rw, i) => {
    if (connected) {
      rw.style.opacity = '0';
      rw.style.transform = 'scale(0.9)';
    } else {
      const p = (t * 0.9 * spd + i * 0.5) % 1;
      rw.style.transform = 'scale(' + (0.85 + p * 0.85).toFixed(3) + ')';
      rw.style.opacity = ((1 - p) * 0.7).toFixed(3);
    }
  });
});
`,
  },

  // 360. motion-dnd-focus-switch
  {
    slug: 'motion-dnd-focus-switch',
    section: 'motion',
    group: 'devops-system',
    titleZh: '勿扰专注模式切换条',
    titleEn: 'Do Not Disturb Crescent Switch',
    summaryZh: '新月形勿扰开关拨动时柔和降低卡片环境亮度，并以星月矢量过渡静谧专注氛围。',
    summaryEn: 'Tactile crescent toggle softly dimming ambient card luminance on activation.',
    tags: ['暗黑质感', '暗色模式', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'stiffness', labelZh: '开关刚度', labelEn: 'Toggle Spring', type: 'range', defaultValue: 300, min: 160, max: 480, step: 20 },
      { key: 'accent', labelZh: '月光靛蓝', labelEn: 'Moon Indigo', type: 'color', defaultValue: '#818cf8' },
    ],
    html: `
<div class="dnd-card" id="dndCard">
  <div class="ambient-veil" id="veil"></div>
  <div class="dnd-left">
    <div class="moon-box" id="moonBox">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
    </div>
    <div>
      <div class="dnd-title">Do Not Disturb</div>
      <div class="dnd-sub" id="dndSub">Notifications allowed</div>
    </div>
  </div>
  <button class="dnd-sw" id="dndSw" type="button" aria-label="Toggle DND">
    <span class="dnd-knob" id="dndKnob"></span>
  </button>
</div>
`,
    css: `
.dnd-card {
  position: relative;
  width: 406px; padding: 18px 20px;
  border-radius: 22px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.54);
  display: flex; align-items: center; justify-content: space-between;
  overflow: hidden;
  transition: border-color 320ms ease;
}
[data-theme="light"] .dnd-card { box-shadow: 0 16px 38px rgba(0, 0, 0, 0.08); }
.dnd-card.on { border-color: color-mix(in srgb, var(--accent) 45%, var(--line)); }
.ambient-veil {
  position: absolute; inset: 0; pointer-events: none;
  background: radial-gradient(circle at 20% 50%, color-mix(in srgb, var(--accent) 20%, transparent), rgba(5, 5, 12, 0.36) 70%);
  opacity: 0; will-change: opacity;
}
.dnd-left { position: relative; z-index: 1; display: flex; align-items: center; gap: 13px; }
.moon-box {
  width: 42px; height: 42px; border-radius: 14px;
  background: var(--card-surface); border: 1px solid var(--line);
  color: var(--ink-3); display: grid; place-items: center;
  will-change: transform;
  transition: background-color 280ms ease, color 280ms ease, box-shadow 280ms ease;
}
.dnd-card.on .moon-box {
  background: color-mix(in srgb, var(--accent) 22%, var(--card-surface));
  color: var(--accent);
  box-shadow: 0 0 20px color-mix(in srgb, var(--accent) 36%, transparent);
}
.dnd-title { font-size: 14px; font-weight: 600; color: var(--ink); }
.dnd-sub { font-size: 11.5px; color: var(--ink-3); margin-top: 2px; }
.dnd-sw {
  position: relative; z-index: 1;
  width: 56px; height: 32px; border-radius: 999px;
  border: 1px solid var(--line-strong);
  background: var(--card-surface); cursor: pointer;
  transition: background-color 260ms ease, border-color 260ms ease;
}
.dnd-card.on .dnd-sw { background: var(--accent); border-color: var(--accent); }
.dnd-knob {
  position: absolute; top: 3px; left: 3px;
  width: 24px; height: 24px; border-radius: 50%;
  background: #fff; box-shadow: 0 3px 8px rgba(0, 0, 0, 0.28);
  will-change: transform;
}
`,
    js: `
const card = document.getElementById('dndCard');
const veil = document.getElementById('veil');
const moonBox = document.getElementById('moonBox');
const dndSub = document.getElementById('dndSub');
const dndSw = document.getElementById('dndSw');
const dndKnob = document.getElementById('dndKnob');

let params = Object.assign({}, FORMA.params);
const swS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 300, damping: 23 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  swS.stiffness = Number(params.stiffness) || 300;
});

const idle = FORMA.createIdleController(stage, 2600);
let active = false;
let lastAuto = -1;

function setDnd(v) {
  active = v;
  card.classList.toggle('on', active);
  dndSub.textContent = active ? 'Silenced until 09:00 AM' : 'Notifications allowed';
  swS.set(active ? 1 : 0);
}

dndSw.addEventListener('click', () => { idle.markInput(); setDnd(!active); });

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const phase = (t % 4.2) > 0.65 && (t % 4.2) < 2.9 ? 1 : 0;
    if (phase !== lastAuto) { lastAuto = phase; setDnd(phase === 1); }
  }
  const v = FORMA.clamp(swS.step(dt), -0.05, 1.08);
  dndKnob.style.transform = 'translateX(' + (v * 24).toFixed(2) + 'px)';
  veil.style.opacity = FORMA.clamp(v, 0, 1).toFixed(3);
  moonBox.style.transform = 'rotate(' + (-22 * v).toFixed(1) + 'deg) scale(' + (1 + 0.06 * v).toFixed(3) + ')';
});
`,
  },

  // 361. motion-brightness-bar
  {
    slug: 'motion-brightness-bar',
    section: 'motion',
    group: 'devops-system',
    titleZh: '环境光亮度阻尼滑条',
    titleEn: 'Ambient Brightness Slider',
    summaryZh: '横向亮度阻尼滑条拖拽或巡演时，太阳光线随亮度比例平滑旋转舒展并映射百分比。',
    summaryEn: 'Horizontal luminance slider rotating and expanding sun rays proportionally.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'damping', labelZh: '滑条阻尼', labelEn: 'Slider Damping', type: 'range', defaultValue: 24, min: 14, max: 36, step: 2 },
      { key: 'accent', labelZh: '光亮色', labelEn: 'Sun Accent', type: 'color', defaultValue: '#f59e0b' },
    ],
    html: `
<div class="br-wrap">
  <div class="br-track" id="brTrack">
    <div class="br-fill" id="brFill"></div>
    <div class="sun-ic" id="sunIc">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
        <circle cx="12" cy="12" r="4.2" fill="currentColor" stroke="none"/>
        <g id="sunRays">
          <line x1="12" y1="2.2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="21.8"/>
          <line x1="2.2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="21.8" y2="12"/>
          <line x1="5.1" y1="5.1" x2="7.1" y2="7.1"/><line x1="16.9" y1="16.9" x2="18.9" y2="18.9"/>
          <line x1="18.9" y1="5.1" x2="16.9" y2="7.1"/><line x1="7.1" y1="16.9" x2="5.1" y2="18.9"/>
        </g>
      </svg>
    </div>
    <span class="br-val mono" id="brVal">72%</span>
  </div>
</div>
`,
    css: `
.br-wrap { display: flex; flex-direction: column; align-items: center; gap: 10px; }
.br-track {
  position: relative;
  width: 386px; height: 58px;
  border-radius: 18px;
  background: var(--card-surface);
  border: 1px solid var(--line-strong);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.09);
  overflow: hidden;
  cursor: ew-resize;
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 18px;
}
[data-theme="dark"] .br-track { box-shadow: 0 20px 50px rgba(0, 0, 0, 0.54); }
.br-fill {
  position: absolute; inset: 0;
  background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 82%, #fde68a), var(--accent));
  transform-origin: left center;
  will-change: transform;
}
.sun-ic {
  position: relative; z-index: 1;
  width: 28px; height: 28px; display: grid; place-items: center;
  color: #111;
  will-change: transform;
}
.br-val {
  position: relative; z-index: 1;
  font-size: 13px; font-weight: 700; color: var(--ink);
  padding: 3px 9px; border-radius: 999px;
  background: color-mix(in srgb, var(--card-bg) 78%, transparent);
}
`,
    js: `
const track = document.getElementById('brTrack');
const fill = document.getElementById('brFill');
const sunIc = document.getElementById('sunIc');
const brVal = document.getElementById('brVal');

let params = Object.assign({}, FORMA.params);
const valS = new FORMA.Spring(0.72, { stiffness: 220, damping: Number(params.damping) || 24 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  valS.damping = Number(params.damping) || 24;
});

const idle = FORMA.createIdleController(stage, 2400);
let dragging = false;

function scrub(clientX) {
  const r = track.getBoundingClientRect();
  valS.set(FORMA.clamp((clientX - r.left) / r.width, 0.08, 1));
}

track.addEventListener('pointerdown', (e) => { idle.markInput(); dragging = true; scrub(e.clientX); });
window.addEventListener('pointermove', (e) => { if (dragging) scrub(e.clientX); });
window.addEventListener('pointerup', () => { dragging = false; });

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle && !dragging) {
    valS.set(0.55 + 0.38 * Math.sin(t * 1.15));
  }
  const v = FORMA.clamp(valS.step(dt), 0.06, 1);
  fill.style.transform = 'scaleX(' + v.toFixed(4) + ')';
  const deg = v * 135;
  const sc = 0.78 + v * 0.36;
  sunIc.style.transform = 'rotate(' + deg.toFixed(1) + 'deg) scale(' + sc.toFixed(3) + ')';
  brVal.textContent = Math.round(v * 100) + '%';
});
`,
  },

  // 362. motion-airplane-mode-pill
  {
    slug: 'motion-airplane-mode-pill',
    section: 'motion',
    group: 'devops-system',
    titleZh: '飞行模式起飞切换钮',
    titleEn: 'Airplane Mode Takeoff Pill',
    summaryZh: '切换开关沿弧形起飞航迹平滑发射飞机矢量图标，同时染上温暖航空琥珀色。',
    summaryEn: 'Toggle launching a crisp airplane vector smoothly along a curved track with amber tint.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '起飞弹力', labelEn: 'Takeoff Spring', type: 'range', defaultValue: 240, min: 130, max: 420, step: 20 },
      { key: 'accent', labelZh: '航空琥珀色', labelEn: 'Amber Tint', type: 'color', defaultValue: '#f59e0b' },
    ],
    html: `
<div class="air-card" id="airCard">
  <div class="air-meta">
    <span class="air-title">Airplane Mode</span>
    <span class="air-sub" id="airSub">Wi-Fi & Cellular active</span>
  </div>
  <button class="air-track" id="airTrack" type="button" aria-label="Toggle Airplane Mode">
    <span class="trail" id="trail"></span>
    <span class="plane-knob" id="planeKnob">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/></svg>
    </span>
  </button>
</div>
`,
    css: `
.air-card {
  width: 392px; padding: 18px 20px;
  border-radius: 22px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
  display: flex; align-items: center; justify-content: space-between;
}
[data-theme="dark"] .air-card { box-shadow: 0 20px 50px rgba(0, 0, 0, 0.54); }
.air-meta { display: flex; flex-direction: column; gap: 3px; }
.air-title { font-size: 14px; font-weight: 600; color: var(--ink); }
.air-sub { font-size: 11.5px; color: var(--ink-3); }
.air-track {
  position: relative;
  width: 86px; height: 42px; border-radius: 999px;
  border: 1px solid var(--line-strong);
  background: var(--card-surface);
  cursor: pointer; overflow: hidden;
  transition: background-color 280ms ease, border-color 280ms ease;
}
.air-track.on { background: var(--accent); border-color: var(--accent); }
.trail {
  position: absolute; left: 10px; top: 50%; height: 2px; width: 44px;
  margin-top: -1px; border-radius: 2px;
  background: rgba(255, 255, 255, 0.65);
  transform-origin: left center;
  will-change: transform, opacity;
}
.plane-knob {
  position: absolute; top: 4px; left: 4px;
  width: 32px; height: 32px; border-radius: 50%;
  background: #fff; color: #64748b;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.2);
  display: grid; place-items: center;
  will-change: transform;
  transition: color 240ms ease;
}
.air-track.on .plane-knob { color: var(--accent); }
`,
    js: `
const track = document.getElementById('airTrack');
const knob = document.getElementById('planeKnob');
const trail = document.getElementById('trail');
const airSub = document.getElementById('airSub');

let params = Object.assign({}, FORMA.params);
const airS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 240, damping: 20 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  airS.stiffness = Number(params.stiffness) || 240;
});

const idle = FORMA.createIdleController(stage, 2600);
let on = false;
let lastAuto = -1;

function setAir(v) {
  on = v;
  track.classList.toggle('on', on);
  airSub.textContent = on ? 'Radios disabled · In flight' : 'Wi-Fi & Cellular active';
  airS.set(on ? 1 : 0);
}

track.addEventListener('click', () => { idle.markInput(); setAir(!on); });

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const phase = (t % 4.2) > 0.7 && (t % 4.2) < 2.9 ? 1 : 0;
    if (phase !== lastAuto) { lastAuto = phase; setAir(phase === 1); }
  }
  const v = airS.step(dt);
  const clamped = FORMA.clamp(v, 0, 1);
  const x = v * 44;
  const arcY = -Math.sin(clamped * Math.PI) * 5.5;
  const rot = 90 - Math.sin(clamped * Math.PI) * 26;
  knob.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + arcY.toFixed(1) + 'px,0) rotate(' + rot.toFixed(1) + 'deg)';
  trail.style.transform = 'scaleX(' + clamped.toFixed(3) + ')';
  trail.style.opacity = (clamped * 0.8).toFixed(2);
});
`,
  },

  // 363. motion-screen-record-pill
  {
    slug: 'motion-screen-record-pill',
    section: 'motion',
    group: 'devops-system',
    titleZh: '录屏控制悬浮胶囊条',
    titleEn: 'Screen Recording REC Pill',
    summaryZh: '悬浮暗黑录屏控制条搭载呼吸绯红 REC 圆点、精准毫秒计时与方形停止按钮。',
    summaryEn: 'Floating dark REC bar with pulsing crimson dot, live 00:14.2 timer and stop square.',
    tags: ['暗黑质感', '暗色模式', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'fps', labelZh: '帧率标注', labelEn: 'Frame Rate', type: 'select', defaultValue: '60fps', options: [{ value: '60fps', labelZh: '60 fps', labelEn: '60 fps' }, { value: '120fps', labelZh: '120 fps', labelEn: '120 fps' }] },
      { key: 'accent', labelZh: '录制绯红色', labelEn: 'REC Crimson', type: 'color', defaultValue: '#ef4444' },
    ],
    html: `
<div class="rec-pill" id="recPill">
  <span class="rec-dot-wrap">
    <span class="rec-halo" id="recHalo"></span>
    <span class="rec-dot" id="recDot"></span>
  </span>
  <span class="rec-lbl mono" id="recLbl">REC</span>
  <span class="rec-time mono" id="recTime">00:14.2</span>
  <span class="rec-fps mono" id="recFps">60fps</span>
  <span class="sep"></span>
  <button class="pause-btn" id="pauseBtn" type="button" title="Pause">❚❚</button>
  <button class="stop-btn" id="stopBtn" type="button" title="Stop / Restart"><i id="stopGlyph"></i></button>
</div>
`,
    css: `
.rec-pill {
  display: flex; align-items: center; gap: 11px;
  padding: 10px 12px 10px 16px;
  border-radius: 999px;
  background: #141519; color: #f5f5f7;
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.56), inset 0 1px 0 rgba(255, 255, 255, 0.08);
}
[data-theme="light"] .rec-pill { box-shadow: 0 18px 42px rgba(15, 23, 42, 0.22); }
.rec-dot-wrap { position: relative; width: 12px; height: 12px; display: grid; place-items: center; }
.rec-halo { position: absolute; inset: -4px; border-radius: 50%; background: var(--accent); will-change: transform, opacity; }
.rec-dot { position: relative; z-index: 1; width: 9px; height: 9px; border-radius: 50%; background: var(--accent); }
.rec-lbl { font-size: 11px; font-weight: 800; letter-spacing: 0.08em; color: var(--accent); }
.rec-time { font-size: 14px; font-weight: 700; min-width: 68px; color: #fff; }
.rec-fps {
  font-size: 10px; font-weight: 600; color: #a1a1aa;
  padding: 3px 7px; border-radius: 999px; background: rgba(255,255,255,0.07);
}
.sep { width: 1px; height: 18px; background: rgba(255,255,255,0.14); }
.pause-btn {
  width: 32px; height: 32px; border-radius: 50%;
  border: 1px solid rgba(255,255,255,0.14);
  background: rgba(255,255,255,0.08); color: #f5f5f7;
  font-size: 10px; cursor: pointer;
}
.stop-btn {
  width: 34px; height: 34px; border-radius: 50%;
  border: 0; background: var(--accent); cursor: pointer;
  display: grid; place-items: center;
  transition: transform 130ms ease;
}
.stop-btn:active { transform: scale(0.92); }
.stop-btn i {
  display: block; width: 11px; height: 11px;
  border-radius: 2.5px; background: #fff;
  transition: border-radius 200ms ease;
}
.stop-btn.stopped i { border-radius: 50%; }
`,
    js: `
const recHalo = document.getElementById('recHalo');
const recLbl = document.getElementById('recLbl');
const recTime = document.getElementById('recTime');
const recFps = document.getElementById('recFps');
const pauseBtn = document.getElementById('pauseBtn');
const stopBtn = document.getElementById('stopBtn');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  recFps.textContent = String(params.fps || '60fps');
});

let recording = true;
let paused = false;
let sec = 14.2;

pauseBtn.addEventListener('click', () => {
  if (!recording) return;
  paused = !paused;
  pauseBtn.textContent = paused ? '▶' : '❚❚';
  recLbl.textContent = paused ? 'PAUSED' : 'REC';
});

stopBtn.addEventListener('click', () => {
  recording = !recording;
  paused = false;
  pauseBtn.textContent = '❚❚';
  stopBtn.classList.toggle('stopped', !recording);
  recLbl.textContent = recording ? 'REC' : 'SAVED';
  if (recording) sec = 0;
});

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (recording && !paused) sec += dt;
  const mm = String(Math.floor(sec / 60)).padStart(2, '0');
  const ss = String(Math.floor(sec % 60)).padStart(2, '0');
  const ds = String(Math.floor((sec * 10) % 10));
  recTime.textContent = mm + ':' + ss + '.' + ds;

  const p = (t * 1.1) % 1;
  recHalo.style.transform = 'scale(' + (1 + p * 1.2).toFixed(2) + ')';
  recHalo.style.opacity = (recording && !paused) ? ((1 - p) * 0.55).toFixed(3) : '0';
});
`,
  },

  // 364. motion-meeting-join-card
  {
    slug: 'motion-meeting-join-card',
    section: 'motion',
    group: 'devops-system',
    titleZh: '即将开始会议提醒卡',
    titleEn: 'Upcoming Meeting Join Card',
    summaryZh: '日程提醒卡片实时倒数距开会秒数，临近瞬间平滑展开蓝宝石 Join Now 一键入会按钮。',
    summaryEn: 'Clean calendar reminder pill counting down into a prominent sapphire Join Now button.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '入会按钮色', labelEn: 'Join Accent', type: 'color', defaultValue: '#0284c7' },
      { key: 'speed', labelZh: '倒计时倍速', labelEn: 'Countdown Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1 },
    ],
    html: `
<div class="meet-card" id="meetCard">
  <div class="cal-stripe"></div>
  <div class="m-body">
    <div class="m-title">Design Critique · Motion v3</div>
    <div class="m-sub mono" id="mSub">Starts in 00:08 · 5 attendees</div>
  </div>
  <button class="join-btn" id="joinBtn" type="button">
    <span class="j-dot" id="jDot"></span>
    <span id="joinLbl">In 8s</span>
  </button>
</div>
`,
    css: `
.meet-card {
  width: 444px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 13px 15px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
  display: flex; align-items: center; gap: 13px;
}
[data-theme="dark"] .meet-card { box-shadow: 0 20px 50px rgba(0, 0, 0, 0.54); }
.cal-stripe {
  width: 4px; height: 38px; border-radius: 99px;
  background: var(--accent); flex-shrink: 0;
}
.m-body { flex: 1; display: flex; flex-direction: column; gap: 3px; }
.m-title { font-size: 13.5px; font-weight: 600; color: var(--ink); }
.m-sub { font-size: 11px; color: var(--ink-3); }
.join-btn {
  display: inline-flex; align-items: center; gap: 7px;
  height: 36px; padding: 0 15px; border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--card-surface); color: var(--ink-2);
  font-size: 12px; font-weight: 600; cursor: pointer;
  white-space: nowrap; will-change: transform;
  transition: background-color 240ms ease, color 240ms ease, border-color 240ms ease, box-shadow 240ms ease;
}
.join-btn.live {
  background: var(--accent); color: #fff; border-color: var(--accent);
  box-shadow: 0 8px 22px color-mix(in srgb, var(--accent) 42%, transparent);
}
.join-btn.joined { background: var(--apple-green); color: #fff; border-color: var(--apple-green); }
.j-dot { width: 7px; height: 7px; border-radius: 50%; background: currentColor; }
`,
    js: `
const mSub = document.getElementById('mSub');
const joinBtn = document.getElementById('joinBtn');
const joinLbl = document.getElementById('joinLbl');
const jDot = document.getElementById('jDot');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 2800);

const btnS = new FORMA.Spring(1, { stiffness: 320, damping: 18 });
let remain = 5.0;
let joined = false;

joinBtn.addEventListener('click', () => {
  idle.markInput();
  joined = !joined;
  joinBtn.classList.toggle('joined', joined);
  if (joined) {
    joinLbl.textContent = 'Connected ✓';
    mSub.textContent = 'Live in room · Mic & Cam ready';
    btnS.impulse(2.6);
  } else {
    remain = 5.0;
  }
});

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.speed) || 1.0;
  if (!joined) {
    remain -= dt * 1.15 * spd;
    if (remain < -3.2) remain = 5.0;
    const isLive = remain <= 0.5;
    joinBtn.classList.toggle('live', isLive);
    if (isLive) {
      joinLbl.textContent = 'Join Now';
      mSub.textContent = 'Happening now · 5 attendees waiting';
      jDot.style.opacity = (0.45 + 0.55 * Math.abs(Math.sin(t * 7))).toFixed(2);
    } else {
      const s = Math.ceil(remain);
      joinLbl.textContent = 'In ' + s + 's';
      mSub.textContent = 'Starts in 00:0' + s + ' · 5 attendees';
      jDot.style.opacity = '0.6';
    }
  }
  const sc = btnS.step(dt);
  joinBtn.style.transform = 'scale(' + sc.toFixed(3) + ')';
});
`,
  },

  // 365. motion-export-format-pill
  {
    slug: 'motion-export-format-pill',
    section: 'motion',
    group: 'devops-system',
    titleZh: '多格式导出选择胶囊',
    titleEn: 'Multi-Format Export Pill',
    summaryZh: 'PNG / SVG / PDF / JSON 分段选择器搭配形变 Export 导出按钮与完成进度反馈。',
    summaryEn: 'Segmented PNG / SVG / PDF / JSON picker with morphing Export confirmation.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '滑块刚度', labelEn: 'Pill Spring', type: 'range', defaultValue: 340, min: 180, max: 520, step: 20 },
      { key: 'accent', labelZh: '导出按钮色', labelEn: 'Export Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="exp-bar">
  <div class="fmt-seg" id="fmtSeg">
    <div class="fmt-bg" id="fmtBg"></div>
    <button class="f-btn mono active" data-i="0" type="button">PNG</button>
    <button class="f-btn mono" data-i="1" type="button">SVG</button>
    <button class="f-btn mono" data-i="2" type="button">PDF</button>
    <button class="f-btn mono" data-i="3" type="button">JSON</button>
  </div>
  <button class="exp-btn" id="expBtn" type="button">
    <span class="exp-lbl" id="expLbl">Export PNG</span>
  </button>
</div>
`,
    css: `
.exp-bar {
  display: flex; align-items: center; gap: 10px;
  padding: 8px;
  border-radius: 18px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
}
[data-theme="dark"] .exp-bar { box-shadow: 0 20px 50px rgba(0, 0, 0, 0.54); }
.fmt-seg {
  position: relative;
  display: grid; grid-template-columns: repeat(4, 60px);
  padding: 3px; border-radius: 12px;
  background: var(--card-surface); border: 1px solid var(--line);
}
.fmt-bg {
  position: absolute; top: 3px; left: 3px;
  width: 60px; height: calc(100% - 6px);
  border-radius: 9px;
  background: var(--card-bg);
  box-shadow: 0 2px 8px rgba(0,0,0,0.1), 0 0 0 1px var(--line);
  will-change: transform;
}
[data-theme="dark"] .fmt-bg { background: #26262c; }
.f-btn {
  position: relative; z-index: 1;
  height: 34px; border: 0; background: transparent; cursor: pointer;
  font-size: 11.5px; font-weight: 700; color: var(--ink-3);
  transition: color 180ms ease;
}
.f-btn.active { color: var(--ink); }
.exp-btn {
  height: 40px; min-width: 118px; padding: 0 16px;
  border-radius: 12px; border: 0;
  background: var(--accent); color: #fff;
  font-size: 12px; font-weight: 600; cursor: pointer;
  box-shadow: 0 6px 18px color-mix(in srgb, var(--accent) 34%, transparent);
  will-change: transform;
  transition: background-color 220ms ease;
}
.exp-btn.done { background: var(--apple-green); box-shadow: 0 6px 18px rgba(52,199,89,0.34); }
`,
    js: `
const fmts = ['PNG', 'SVG', 'PDF', 'JSON'];
const btns = Array.from(document.querySelectorAll('.f-btn'));
const fmtBg = document.getElementById('fmtBg');
const expBtn = document.getElementById('expBtn');
const expLbl = document.getElementById('expLbl');

let params = Object.assign({}, FORMA.params);
const xS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 340, damping: 25 });
const btnS = new FORMA.Spring(1, { stiffness: 360, damping: 18 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  xS.stiffness = Number(params.stiffness) || 340;
});

const idle = FORMA.createIdleController(stage, 2500);
let sel = 0;
let doneTimer = 0;
let lastAuto = -1;

function pick(i) {
  sel = ((i % 4) + 4) % 4;
  btns.forEach((b, idx) => b.classList.toggle('active', idx === sel));
  xS.set(sel);
  if (doneTimer <= 0) expLbl.textContent = 'Export ' + fmts[sel];
}

function triggerExport() {
  doneTimer = 1.25;
  expBtn.classList.add('done');
  expLbl.textContent = 'Saved .' + fmts[sel].toLowerCase() + ' ✓';
  btnS.impulse(2.8);
}

btns.forEach((b) => b.addEventListener('click', () => { idle.markInput(); pick(Number(b.dataset.i)); }));
expBtn.addEventListener('click', () => { idle.markInput(); triggerExport(); });
pick(0);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const step = Math.floor((t * 0.78) % 5);
    if (step !== lastAuto) {
      lastAuto = step;
      if (step < 4) pick(step);
      else triggerExport();
    }
  }
  if (doneTimer > 0) {
    doneTimer -= dt;
    if (doneTimer <= 0) {
      expBtn.classList.remove('done');
      expLbl.textContent = 'Export ' + fmts[sel];
    }
  }
  fmtBg.style.transform = 'translateX(' + (xS.step(dt) * 60).toFixed(2) + 'px)';
  expBtn.style.transform = 'scale(' + btnS.step(dt).toFixed(3) + ')';
});
`,
  },

  // 366. motion-wifi-signal-pill
  {
    slug: 'motion-wifi-signal-pill',
    section: 'motion',
    group: 'devops-system',
    titleZh: '无线信号连接状态胶囊',
    titleEn: 'Wi-Fi Signal Arcs Pill',
    summaryZh: '同心 Wi-Fi 信号弧由搜网递进扫描平滑锁定满格高速连接状态，支持点击切换信号强弱。',
    summaryEn: 'Concentric Wi-Fi arcs stepping smoothly from searching scan to locked strong signal.',
    tags: ['微交互', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'scanSpeed', labelZh: '扫描频率', labelEn: 'Scan Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '信号高亮色', labelEn: 'Signal Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
<button class="wifi-pill" id="wifiPill" type="button">
  <span class="wifi-ic">
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke-linecap="round">
      <path id="arc3" d="M2.5 8.5a14 14 0 0 1 19 0" stroke="currentColor" stroke-width="2.2"/>
      <path id="arc2" d="M5.8 12a9.5 9.5 0 0 1 12.4 0" stroke="currentColor" stroke-width="2.2"/>
      <path id="arc1" d="M9.1 15.5a4.8 4.8 0 0 1 5.8 0" stroke="currentColor" stroke-width="2.2"/>
      <circle id="arc0" cx="12" cy="19" r="1.6" fill="currentColor"/>
    </svg>
  </span>
  <span class="wifi-meta">
    <span class="w-ssid" id="wSsid">Studio_6E_Fiber</span>
    <span class="w-sub mono" id="wSub">Scanning 6GHz…</span>
  </span>
  <span class="w-badge mono" id="wBadge">SYNC</span>
</button>
`,
    css: `
.wifi-pill {
  display: flex; align-items: center; gap: 13px;
  min-width: 348px; padding: 12px 16px;
  border-radius: 999px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
  cursor: pointer; text-align: left;
  transition: transform 140ms ease, border-color 220ms ease;
}
.wifi-pill:active { transform: scale(0.97); }
.wifi-pill.locked { border-color: color-mix(in srgb, var(--accent) 45%, var(--line)); }
[data-theme="dark"] .wifi-pill { box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55); }
.wifi-ic {
  width: 40px; height: 40px; border-radius: 50%;
  background: color-mix(in srgb, var(--accent) 12%, var(--card-surface));
  color: var(--accent); display: grid; place-items: center;
}
.wifi-ic path, .wifi-ic circle { transition: opacity 180ms ease; }
.wifi-meta { flex: 1; display: flex; flex-direction: column; gap: 2px; }
.w-ssid { font-size: 13.5px; font-weight: 600; color: var(--ink); }
.w-sub { font-size: 11px; color: var(--ink-3); }
.w-badge {
  font-size: 10.5px; font-weight: 700; padding: 4px 9px; border-radius: 999px;
  background: var(--card-surface); border: 1px solid var(--line); color: var(--ink-2);
}
.wifi-pill.locked .w-badge { background: rgba(16, 185, 129, 0.14); color: #10b981; border-color: rgba(16, 185, 129, 0.35); }
`,
    js: `
const pill = document.getElementById('wifiPill');
const arcs = [0, 1, 2, 3].map((i) => document.getElementById('arc' + i));
const wSub = document.getElementById('wSub');
const wBadge = document.getElementById('wBadge');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 2600);

let locked = false;
let lastAuto = -1;

function setLocked(v) {
  locked = v;
  pill.classList.toggle('locked', locked);
  wSub.textContent = locked ? '1.8 Gbps · -41 dBm' : 'Scanning 6GHz channels…';
  wBadge.textContent = locked ? '6E · OK' : 'SCAN';
}

pill.addEventListener('click', () => { idle.markInput(); setLocked(!locked); });
setLocked(false);

FORMA.createLoop(({ elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.scanSpeed) || 1.0;
  if (idle.idle) {
    const phase = (t % 4.6) > 2.2 ? 1 : 0;
    if (phase !== lastAuto) { lastAuto = phase; setLocked(phase === 1); }
  }
  if (locked) {
    arcs.forEach((a) => { a.style.opacity = '1'; });
  } else {
    const step = Math.floor((t * 4.2 * spd) % 4);
    arcs.forEach((a, i) => { a.style.opacity = i <= step ? '1' : '0.2'; });
  }
});
`,
  },

  // 367. motion-pomodoro-pill
  {
    slug: 'motion-pomodoro-pill',
    section: 'motion',
    group: 'devops-system',
    titleZh: '番茄专注计时胶囊',
    titleEn: 'Minimalist Pomodoro Pill',
    summaryZh: '极简专注胶囊内置细腻推进背景进度填充、播放/暂停矢量形变与 24:59 等宽计时。',
    summaryEn: 'Sleek focus pill with play/pause morph, subtle background fill and 24:59 clock.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'minutes', labelZh: '专注时长(分)', labelEn: 'Focus Minutes', type: 'range', defaultValue: 25, min: 5, max: 50, step: 5 },
      { key: 'accent', labelZh: '番茄主色', labelEn: 'Focus Accent', type: 'color', defaultValue: '#ef4444' },
    ],
    html: `
<div class="pomo-pill" id="pomoPill">
  <div class="pomo-fill" id="pomoFill"></div>
  <button class="pp-btn" id="ppBtn" type="button" aria-label="Play Pause">
    <svg id="ppSvg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1.5"/><rect x="14" y="4" width="4" height="16" rx="1.5"/></svg>
  </button>
  <div class="pomo-meta">
    <span class="pomo-lbl">DEEP WORK</span>
    <span class="pomo-clk mono" id="pomoClk">24:59</span>
  </div>
  <button class="rst-btn mono" id="rstBtn" type="button">Reset</button>
</div>
`,
    css: `
.pomo-pill {
  position: relative;
  display: flex; align-items: center; gap: 14px;
  min-width: 316px; padding: 10px 14px 10px 12px;
  border-radius: 999px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}
[data-theme="dark"] .pomo-pill { box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55); }
.pomo-fill {
  position: absolute; inset: 0;
  background: color-mix(in srgb, var(--accent) 14%, transparent);
  transform-origin: left center;
  will-change: transform;
  pointer-events: none;
}
.pp-btn {
  position: relative; z-index: 1;
  width: 38px; height: 38px; border-radius: 50%; border: 0;
  background: var(--accent); color: #fff;
  display: grid; place-items: center; cursor: pointer;
  box-shadow: 0 6px 16px color-mix(in srgb, var(--accent) 36%, transparent);
  transition: transform 130ms ease;
}
.pp-btn:active { transform: scale(0.93); }
.pomo-meta { position: relative; z-index: 1; flex: 1; display: flex; flex-direction: column; gap: 1px; }
.pomo-lbl { font-size: 9.5px; font-weight: 700; letter-spacing: 0.08em; color: var(--accent); }
.pomo-clk { font-size: 20px; font-weight: 700; color: var(--ink); letter-spacing: -0.02em; }
.rst-btn {
  position: relative; z-index: 1;
  height: 28px; padding: 0 11px; border-radius: 999px;
  border: 1px solid var(--line); background: var(--card-surface);
  color: var(--ink-2); font-size: 11px; font-weight: 600; cursor: pointer;
}
`,
    js: `
const pomoFill = document.getElementById('pomoFill');
const ppBtn = document.getElementById('ppBtn');
const ppSvg = document.getElementById('ppSvg');
const pomoClk = document.getElementById('pomoClk');
const rstBtn = document.getElementById('rstBtn');

const pauseIcon = '<rect x="6" y="4" width="4" height="16" rx="1.5"/><rect x="14" y="4" width="4" height="16" rx="1.5"/>';
const playIcon = '<polygon points="7,4 20,12 7,20"/>';

let params = Object.assign({}, FORMA.params);
let total = (Number(params.minutes) || 25) * 60;
let rem = total - 1;
let running = true;

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  total = (Number(params.minutes) || 25) * 60;
  rem = total - 1;
});

ppBtn.addEventListener('click', () => {
  running = !running;
  ppSvg.innerHTML = running ? pauseIcon : playIcon;
});

rstBtn.addEventListener('click', () => { rem = total; });

FORMA.createLoop(({ dt }) => {
  if (running) {
    rem -= dt * 18; // brisk showcase pace so fill + seconds visibly flow
    if (rem <= 0) rem = total;
  }
  const s = Math.max(0, Math.floor(rem));
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  pomoClk.textContent = mm + ':' + ss;
  const elapsedRatio = FORMA.clamp(1 - rem / total, 0, 1);
  pomoFill.style.transform = 'scaleX(' + (0.12 + elapsedRatio * 0.88).toFixed(4) + ')';
});
`,
  },

  // 368. motion-priority-flag-pill
  {
    slug: 'motion-priority-flag-pill',
    section: 'motion',
    group: 'devops-system',
    titleZh: '任务优先级信号切钮',
    titleEn: 'Task Priority Signal Bars',
    summaryZh: 'Linear 风格四格信号优先级选择器（Low / Med / High / Urgent），按级动态点亮柱条与警示色。',
    summaryEn: 'Linear-inspired 4-bar signal priority selector (Low / Med / High / Urgent).',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '柱条弹力', labelEn: 'Bar Spring', type: 'range', defaultValue: 340, min: 180, max: 520, step: 20 },
      { key: 'cycleSpeed', labelZh: '轮播速度', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.0, step: 0.1 },
    ],
    html: `
<div class="pri-card">
  <div class="pri-head">
    <div class="sig-badge" id="sigBadge">
      <div class="bars"><i id="b0"></i><i id="b1"></i><i id="b2"></i><i id="b3"></i></div>
      <span id="priLbl">High Priority</span>
    </div>
    <span class="mono pri-code" id="priCode">P1</span>
  </div>
  <div class="pri-seg" id="priSeg">
    <div class="pri-bg" id="priBg"></div>
    <button class="p-btn" data-i="0" type="button">Low</button>
    <button class="p-btn" data-i="1" type="button">Med</button>
    <button class="p-btn active" data-i="2" type="button">High</button>
    <button class="p-btn" data-i="3" type="button">Urgent</button>
  </div>
</div>
`,
    css: `
.pri-card {
  width: 416px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 16px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
  display: flex; flex-direction: column; gap: 14px;
}
[data-theme="dark"] .pri-card { box-shadow: 0 20px 50px rgba(0, 0, 0, 0.54); }
.pri-head { display: flex; justify-content: space-between; align-items: center; }
.sig-badge { display: flex; align-items: center; gap: 10px; font-size: 14px; font-weight: 600; color: var(--ink); }
.bars { display: flex; align-items: flex-end; gap: 3px; height: 18px; }
.bars i {
  display: block; width: 4px; border-radius: 2px;
  background: var(--line-strong);
  transform-origin: bottom center;
  will-change: transform;
  transition: background-color 200ms ease;
}
#b0 { height: 6px; }
#b1 { height: 10px; }
#b2 { height: 14px; }
#b3 { height: 18px; }
.pri-code {
  font-size: 11px; font-weight: 700; padding: 3px 9px; border-radius: 999px;
  background: var(--card-surface); border: 1px solid var(--line); color: var(--ink-2);
}
.pri-seg {
  position: relative;
  display: grid; grid-template-columns: repeat(4, 1fr);
  padding: 4px; border-radius: 12px;
  background: var(--card-surface); border: 1px solid var(--line);
}
.pri-bg {
  position: absolute; top: 4px; left: 4px;
  width: calc((100% - 8px) / 4); height: calc(100% - 8px);
  border-radius: 8px; background: var(--card-bg);
  box-shadow: 0 2px 8px rgba(0,0,0,0.1), 0 0 0 1px var(--line);
  will-change: transform;
}
[data-theme="dark"] .pri-bg { background: #26262c; }
.p-btn {
  position: relative; z-index: 1; height: 32px;
  border: 0; background: transparent; cursor: pointer;
  font-size: 12px; font-weight: 500; color: var(--ink-2);
}
.p-btn.active { color: var(--ink); font-weight: 600; }
`,
    js: `
const levels = [
  { label: 'Low Priority', code: 'P3', col: '#64748b' },
  { label: 'Medium Priority', code: 'P2', col: '#0ea5e9' },
  { label: 'High Priority', code: 'P1', col: '#f59e0b' },
  { label: 'Urgent · Blocker', code: 'P0', col: '#ef4444' },
];
const btns = Array.from(document.querySelectorAll('.p-btn'));
const priBg = document.getElementById('priBg');
const priLbl = document.getElementById('priLbl');
const priCode = document.getElementById('priCode');
const bars = [0, 1, 2, 3].map((i) => document.getElementById('b' + i));

let params = Object.assign({}, FORMA.params);
const xS = new FORMA.Spring(2, { stiffness: Number(params.stiffness) || 340, damping: 25 });
const barS = bars.map(() => new FORMA.Spring(1, { stiffness: 400, damping: 18 }));

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  xS.stiffness = Number(params.stiffness) || 340;
});

const idle = FORMA.createIdleController(stage, 2500);
let sel = 2;
let lastAuto = -1;

function pick(i) {
  sel = ((i % 4) + 4) % 4;
  xS.set(sel);
  const lv = levels[sel];
  priLbl.textContent = lv.label;
  priCode.textContent = lv.code;
  priCode.style.color = lv.col;
  btns.forEach((b, idx) => b.classList.toggle('active', idx === sel));
  bars.forEach((bar, idx) => {
    const lit = idx <= sel;
    bar.style.background = lit ? lv.col : '';
    if (lit) barS[idx].impulse(3.2 + idx * 0.6);
  });
}

btns.forEach((b) => b.addEventListener('click', () => { idle.markInput(); pick(Number(b.dataset.i)); }));
pick(2);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.cycleSpeed) || 1.0;
  if (idle.idle) {
    const step = Math.floor((t * 0.78 * spd) % 4);
    if (step !== lastAuto) { lastAuto = step; pick(step); }
  }
  priBg.style.transform = 'translateX(' + (xS.step(dt) * 100).toFixed(2) + '%)';
  bars.forEach((b, i) => { b.style.transform = 'scaleY(' + barS[i].step(dt).toFixed(3) + ')'; });
});
`,
  },

  // 369. motion-kanban-status-pill
  {
    slug: 'motion-kanban-status-pill',
    section: 'motion',
    group: 'devops-system',
    titleZh: '任务流转进度图标钮',
    titleEn: 'Task Status Icon Morph',
    summaryZh: '圆形进度图标在 Backlog -> Progress -> Review -> Done 间平滑形变描边并绽放完成勾选。',
    summaryEn: 'Circular progress glyph morphing cleanly across Backlog -> Progress -> Review -> Done.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'cycleSpeed', labelZh: '流转节奏', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '进行中色调', labelEn: 'Active Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="kb-wrap">
  <button class="kb-pill" id="kbPill" type="button">
    <svg class="kb-svg" width="24" height="24" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="9" fill="none" stroke="var(--line-strong)" stroke-width="2.2" stroke-dasharray="3 2.5"/>
      <circle id="kbArc" cx="12" cy="12" r="9" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round" transform="rotate(-90 12 12)"/>
      <circle id="kbFill" cx="12" cy="12" r="9" fill="#10b981" opacity="0"/>
      <path id="kbChk" d="M8 12.2l2.7 2.8 5.5-5.6" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
    <span class="kb-lbl" id="kbLbl">In Progress</span>
    <span class="kb-pct mono" id="kbPct">45%</span>
  </button>
  <div class="kb-dots">
    <button class="kd" data-i="0" type="button">Backlog</button>
    <button class="kd active" data-i="1" type="button">Progress</button>
    <button class="kd" data-i="2" type="button">Review</button>
    <button class="kd" data-i="3" type="button">Done</button>
  </div>
</div>
`,
    css: `
.kb-wrap { display: flex; flex-direction: column; align-items: center; gap: 15px; }
.kb-pill {
  display: inline-flex; align-items: center; gap: 11px;
  height: 52px; padding: 0 18px 0 14px;
  border-radius: 999px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
  cursor: pointer; will-change: transform;
}
[data-theme="dark"] .kb-pill { box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55); }
.kb-lbl { font-size: 14px; font-weight: 600; color: var(--ink); min-width: 96px; text-align: left; }
.kb-pct {
  font-size: 11px; font-weight: 700; padding: 3px 9px; border-radius: 999px;
  background: var(--card-surface); border: 1px solid var(--line); color: var(--ink-2);
}
.kb-dots {
  display: flex; gap: 6px; padding: 4px; border-radius: 999px;
  background: var(--card-surface); border: 1px solid var(--line);
}
.kd {
  border: 0; background: transparent; cursor: pointer;
  padding: 5px 11px; border-radius: 999px;
  font-size: 11px; font-weight: 600; color: var(--ink-3);
  transition: background-color 180ms ease, color 180ms ease;
}
.kd.active { background: var(--card-bg); color: var(--ink); box-shadow: 0 2px 6px rgba(0,0,0,0.08); }
`,
    js: `
const stages = [
  { label: 'Backlog', pct: 0, col: '#64748b' },
  { label: 'In Progress', pct: 0.45, col: '#0284c7' },
  { label: 'In Review', pct: 0.78, col: '#f59e0b' },
  { label: 'Done', pct: 1.0, col: '#10b981' },
];
const kbPill = document.getElementById('kbPill');
const kbArc = document.getElementById('kbArc');
const kbFill = document.getElementById('kbFill');
const kbChk = document.getElementById('kbChk');
const kbLbl = document.getElementById('kbLbl');
const kbPct = document.getElementById('kbPct');
const kds = Array.from(document.querySelectorAll('.kd'));

const C = 2 * Math.PI * 9;
kbArc.style.strokeDasharray = C.toFixed(2);
kbChk.style.strokeDasharray = '18';

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 2500);

const arcS = new FORMA.Spring(0.45, { stiffness: 220, damping: 22 });
const doneS = new FORMA.Spring(0, { stiffness: 280, damping: 22 });
const pillS = new FORMA.Spring(1, { stiffness: 360, damping: 18 });
let sel = 1;
let lastAuto = -1;

function pick(i) {
  sel = ((i % 4) + 4) % 4;
  const st = stages[sel];
  arcS.set(st.pct);
  doneS.set(sel === 3 ? 1 : 0);
  kbLbl.textContent = st.label;
  kbPct.textContent = Math.round(st.pct * 100) + '%';
  const col = sel === 1 ? (params.accent || st.col) : st.col;
  kbArc.style.stroke = col;
  kbPct.style.color = col;
  kds.forEach((b, idx) => b.classList.toggle('active', idx === sel));
  pillS.impulse(1.8);
}

kbPill.addEventListener('click', () => { idle.markInput(); pick(sel + 1); });
kds.forEach((b) => b.addEventListener('click', () => { idle.markInput(); pick(Number(b.dataset.i)); }));
pick(1);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.cycleSpeed) || 1.0;
  if (idle.idle) {
    const step = Math.floor((t * 0.78 * spd) % 4);
    if (step !== lastAuto) { lastAuto = step; pick(step); }
  }
  const p = FORMA.clamp(arcS.step(dt), 0, 1);
  kbArc.style.strokeDashoffset = (C * (1 - p)).toFixed(2);
  const d = FORMA.clamp(doneS.step(dt), 0, 1);
  kbFill.style.opacity = d.toFixed(3);
  kbChk.style.strokeDashoffset = (18 * (1 - d)).toFixed(2);
  kbPill.style.transform = 'scale(' + pillS.step(dt).toFixed(3) + ')';
});
`,
  },

  // 370. motion-snooze-time-picker
  {
    slug: 'motion-snooze-time-picker',
    section: 'motion',
    group: 'devops-system',
    titleZh: '邮件延后提醒胶囊卡',
    titleEn: 'Quick Snooze Time Picker',
    summaryZh: '紧凑延后提醒条（Later / Tomorrow / Next Week）点选后弹射弹簧确认徽章并显示精确唤醒时间。',
    summaryEn: 'Compact bar (Later / Tomorrow / Next Week) with spring-confirmed snooze badge.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '确认弹力', labelEn: 'Confirm Spring', type: 'range', defaultValue: 320, min: 160, max: 500, step: 20 },
      { key: 'accent', labelZh: '提醒高亮色', labelEn: 'Snooze Accent', type: 'color', defaultValue: '#f59e0b' },
    ],
    html: `
<div class="snz-card">
  <div class="snz-top">
    <div class="snz-ic">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>
    </div>
    <div class="snz-meta">
      <span class="snz-subj">Re: Q4 Security Audit Sign-off</span>
      <span class="snz-wake mono" id="snzWake">Snoozed · Tomorrow 09:00 AM</span>
    </div>
  </div>
  <div class="snz-bar">
    <div class="snz-bg" id="snzBg"></div>
    <button class="s-btn" data-i="0" type="button">Later Today</button>
    <button class="s-btn active" data-i="1" type="button">Tomorrow</button>
    <button class="s-btn" data-i="2" type="button">Next Week</button>
  </div>
</div>
`,
    css: `
.snz-card {
  width: 434px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 15px 16px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
  display: flex; flex-direction: column; gap: 13px;
}
[data-theme="dark"] .snz-card { box-shadow: 0 20px 50px rgba(0, 0, 0, 0.54); }
.snz-top { display: flex; align-items: center; gap: 11px; }
.snz-ic {
  width: 34px; height: 34px; border-radius: 10px;
  background: color-mix(in srgb, var(--accent) 16%, transparent);
  color: var(--accent); display: grid; place-items: center; flex-shrink: 0;
}
.snz-meta { display: flex; flex-direction: column; gap: 2px; }
.snz-subj { font-size: 13px; font-weight: 600; color: var(--ink); }
.snz-wake { font-size: 11px; font-weight: 600; color: var(--accent); will-change: transform; }
.snz-bar {
  position: relative;
  display: grid; grid-template-columns: repeat(3, 1fr);
  padding: 4px; border-radius: 12px;
  background: var(--card-surface); border: 1px solid var(--line);
}
.snz-bg {
  position: absolute; top: 4px; left: 4px;
  width: calc((100% - 8px) / 3); height: calc(100% - 8px);
  border-radius: 8px; background: var(--card-bg);
  box-shadow: 0 2px 8px rgba(0,0,0,0.1), 0 0 0 1px var(--line);
  will-change: transform;
}
[data-theme="dark"] .snz-bg { background: #26262c; }
.s-btn {
  position: relative; z-index: 1; height: 32px;
  border: 0; background: transparent; cursor: pointer;
  font-size: 12px; font-weight: 500; color: var(--ink-2);
}
.s-btn.active { color: var(--ink); font-weight: 600; }
`,
    js: `
const wakes = [
  'Snoozed · Today 06:00 PM',
  'Snoozed · Tomorrow 09:00 AM',
  'Snoozed · Mon 09:00 AM',
];
const btns = Array.from(document.querySelectorAll('.s-btn'));
const snzBg = document.getElementById('snzBg');
const snzWake = document.getElementById('snzWake');

let params = Object.assign({}, FORMA.params);
const xS = new FORMA.Spring(1, { stiffness: Number(params.stiffness) || 320, damping: 24 });
const popS = new FORMA.Spring(1, { stiffness: 380, damping: 18 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  xS.stiffness = Number(params.stiffness) || 320;
});

const idle = FORMA.createIdleController(stage, 2500);
let sel = 1;
let lastAuto = -1;

function pick(i) {
  sel = ((i % 3) + 3) % 3;
  xS.set(sel);
  snzWake.textContent = wakes[sel];
  btns.forEach((b, idx) => b.classList.toggle('active', idx === sel));
  popS.impulse(2.4);
}

btns.forEach((b) => b.addEventListener('click', () => { idle.markInput(); pick(Number(b.dataset.i)); }));
pick(1);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const step = Math.floor((t * 0.72) % 3);
    if (step !== lastAuto) { lastAuto = step; pick(step); }
  }
  snzBg.style.transform = 'translateX(' + (xS.step(dt) * 100).toFixed(2) + '%)';
  const sc = popS.step(dt);
  snzWake.style.transform = 'scale(' + sc.toFixed(3) + ')';
});
`,
  },

  // 371. motion-habit-streak-row
  {
    slug: 'motion-habit-streak-row',
    section: 'motion',
    group: 'devops-system',
    titleZh: '七日习惯打卡连胜条',
    titleEn: '7-Day Habit Streak Row',
    summaryZh: '七枚圆形星期打卡徽章依次泛起涟漪点亮勾标，并联动顶部连胜天数实时滚动跃升。',
    summaryEn: '7 circular day pills filling with sequential ripple checks and rolling streak counter.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '打卡弹力', labelEn: 'Check Spring', type: 'range', defaultValue: 340, min: 180, max: 520, step: 20 },
      { key: 'accent', labelZh: '连胜主色', labelEn: 'Streak Accent', type: 'color', defaultValue: '#10b981' },
    ],
    html: `
<div class="hab-card">
  <div class="hab-head">
    <span class="hab-title">Daily Motion Sketch</span>
    <span class="streak-pill mono" id="streakPill">6 day streak</span>
  </div>
  <div class="day-row" id="dayRow"></div>
</div>
`,
    css: `
.hab-card {
  width: 432px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-radius: 20px;
  padding: 18px 18px 16px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
  display: flex; flex-direction: column; gap: 15px;
}
[data-theme="dark"] .hab-card { box-shadow: 0 20px 50px rgba(0, 0, 0, 0.54); }
.hab-head { display: flex; justify-content: space-between; align-items: center; }
.hab-title { font-size: 14px; font-weight: 600; color: var(--ink); }
.streak-pill {
  font-size: 11.5px; font-weight: 700; padding: 4px 10px; border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 14%, transparent); color: var(--accent);
}
.day-row { display: grid; grid-template-columns: repeat(7, 1fr); gap: 8px; }
.day-btn {
  display: flex; flex-direction: column; align-items: center; gap: 6px;
  border: 0; background: transparent; cursor: pointer; padding: 0;
}
.d-circ {
  width: 40px; height: 40px; border-radius: 50%;
  border: 1.5px solid var(--line-strong);
  background: var(--card-surface);
  color: transparent; font-size: 14px; font-weight: 800;
  display: grid; place-items: center;
  will-change: transform;
  transition: background-color 200ms ease, border-color 200ms ease, color 180ms ease;
}
.day-btn.done .d-circ {
  background: var(--accent); border-color: var(--accent); color: #fff;
  box-shadow: 0 6px 16px color-mix(in srgb, var(--accent) 34%, transparent);
}
.d-lbl { font-size: 10.5px; font-weight: 600; color: var(--ink-3); }
`,
    js: `
const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const dayRow = document.getElementById('dayRow');
const streakPill = document.getElementById('streakPill');
const btns = [];
const circs = [];
const done = [true, true, true, true, true, false, false];

let params = Object.assign({}, FORMA.params);
const springs = days.map(() => new FORMA.Spring(1, { stiffness: Number(params.stiffness) || 340, damping: 17 }));

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  const k = Number(params.stiffness) || 340;
  springs.forEach((s) => (s.stiffness = k));
});

const idle = FORMA.createIdleController(stage, 2500);

function sync() {
  let count = 0;
  btns.forEach((b, i) => {
    b.classList.toggle('done', done[i]);
    if (done[i]) count++;
  });
  streakPill.textContent = count + ' day streak';
}

days.forEach((d, i) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'day-btn';
  b.innerHTML = '<span class="d-circ">✓</span><span class="d-lbl">' + d + '</span>';
  b.addEventListener('click', () => {
    idle.markInput();
    done[i] = !done[i];
    springs[i].impulse(3.6);
    sync();
  });
  dayRow.appendChild(b);
  btns.push(b);
  circs.push(b.querySelector('.d-circ'));
});

sync();
let lastStep = -1;

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const step = Math.floor((t * 1.45) % 9);
    if (step !== lastStep) {
      lastStep = step;
      if (step === 0) {
        for (let i = 0; i < 7; i++) done[i] = false;
      } else if (step <= 7) {
        const idx = step - 1;
        done[idx] = true;
        springs[idx].impulse(3.6);
      }
      sync();
    }
  }
  circs.forEach((c, i) => {
    c.style.transform = 'scale(' + springs[i].step(dt).toFixed(3) + ')';
  });
});
`,
  },

  // 372. motion-bookmark-folder-tag
  {
    slug: 'motion-bookmark-folder-tag',
    section: 'motion',
    group: 'devops-system',
    titleZh: '书签分类一键归档条',
    titleEn: 'Bookmark Folder Quick File',
    summaryZh: '收藏胶囊点击后水平展开内联分类标签（Design / Motion / Inspo），一键完成丝滑归档。',
    summaryEn: 'Save pill fanning inline folder chips (Design / Motion / Inspo) for one-tap filing.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '展开刚度', labelEn: 'Fan Spring', type: 'range', defaultValue: 300, min: 160, max: 480, step: 20 },
      { key: 'accent', labelZh: '收藏高亮色', labelEn: 'Save Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="bm-shell" id="bmShell">
  <button class="bm-main" id="bmMain" type="button">
    <svg id="bmSvg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
    <span id="bmLbl">Save</span>
  </button>
  <div class="folders" id="folders">
    <button class="f-chip" data-f="Design" type="button">Design</button>
    <button class="f-chip" data-f="Motion" type="button">Motion</button>
    <button class="f-chip" data-f="Inspo" type="button">Inspo</button>
  </div>
</div>
`,
    css: `
.bm-shell {
  display: inline-flex; align-items: center;
  padding: 6px; border-radius: 999px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.09);
}
[data-theme="dark"] .bm-shell { box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55); }
.bm-main {
  height: 38px; padding: 0 15px; border-radius: 999px; border: 0;
  background: var(--card-surface); color: var(--ink);
  display: inline-flex; align-items: center; gap: 7px;
  font-size: 13px; font-weight: 600; cursor: pointer;
  transition: background-color 200ms ease, color 200ms ease;
}
.bm-main.saved { background: var(--accent); color: #fff; }
.folders {
  display: flex; align-items: center; gap: 6px;
  overflow: hidden;
  will-change: width, opacity;
}
.f-chip {
  height: 32px; padding: 0 12px; border-radius: 999px;
  border: 1px solid var(--line); background: var(--card-surface);
  color: var(--ink-2); font-size: 12px; font-weight: 600;
  cursor: pointer; white-space: nowrap;
  transition: border-color 160ms ease, color 160ms ease, background-color 160ms ease;
}
.f-chip:hover, .f-chip.picked {
  border-color: var(--accent);
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 12%, var(--card-bg));
}
`,
    js: `
const bmMain = document.getElementById('bmMain');
const bmSvg = document.getElementById('bmSvg');
const bmLbl = document.getElementById('bmLbl');
const folders = document.getElementById('folders');
const chips = Array.from(document.querySelectorAll('.f-chip'));

let params = Object.assign({}, FORMA.params);
const fanS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 300, damping: 24 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  fanS.stiffness = Number(params.stiffness) || 300;
});

const idle = FORMA.createIdleController(stage, 2500);
let open = false;
let filed = '';
let lastAuto = -1;

function setOpen(v) {
  open = v;
  fanS.set(open ? 1 : 0);
}

function fileInto(name) {
  filed = name;
  bmMain.classList.add('saved');
  bmSvg.setAttribute('fill', 'currentColor');
  bmLbl.textContent = 'Filed · ' + name;
  chips.forEach((c) => c.classList.toggle('picked', c.dataset.f === name));
  setOpen(false);
}

bmMain.addEventListener('click', () => {
  idle.markInput();
  setOpen(!open);
});

chips.forEach((c) => {
  c.addEventListener('click', () => {
    idle.markInput();
    fileInto(c.dataset.f);
  });
});

const folderNames = ['Design', 'Motion', 'Inspo'];

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const step = Math.floor((t * 0.78) % 6);
    if (step !== lastAuto) {
      lastAuto = step;
      if (step % 2 === 0) setOpen(true);
      else fileInto(folderNames[Math.floor(step / 2) % 3]);
    }
  }
  const v = FORMA.clamp(fanS.step(dt), 0, 1.04);
  folders.style.width = (v * 234).toFixed(1) + 'px';
  folders.style.marginLeft = (v * 8).toFixed(1) + 'px';
  folders.style.opacity = FORMA.clamp(v * 1.3, 0, 1).toFixed(3);
});
`,
  },
];

