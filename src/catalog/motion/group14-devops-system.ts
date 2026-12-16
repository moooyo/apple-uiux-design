import type { ComponentItem } from '../../engine/types';

export const MOTION_GROUP_14: ComponentItem[] = [
  // 346. motion-feature-flag-row
  {
    slug: 'motion-feature-flag-row',
    section: 'motion',
    group: 'devops-system',
    titleZh: '灰度发布流量开关行',
    titleEn: 'Feature Flag Rollout Row',
    summaryZh: '暗黑玻璃灰度开关联动 0%–100% 金丝雀流量光带滑条，实时同步放量徽章与哈希路由规则。',
    summaryEn: 'Dark glass flag toggle paired with luminous 0%-100% canary rollout slider and sticky hash rule.',
    tags: ['暗黑质感', '暗色模式', '微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'rollout', labelZh: '基准放量 %', labelEn: 'Base Rollout %', type: 'range', defaultValue: 25, min: 0, max: 100, step: 5, unit: '%' },
      { key: 'accent', labelZh: '光带主色', labelEn: 'Glow Accent', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<canvas class="ff-bg" id="ffCanvas"></canvas>
<div class="ff-wrap" id="ffWrap">
  <div class="ff-card" id="ffCard">
    <div class="ff-glare" id="ffGlare"></div>
    <div class="ff-top">
      <div class="ff-meta">
        <div class="ff-name-row">
          <span class="ff-dot" id="ffDot"></span>
          <span class="ff-key mono">webgl_optics_v2</span>
        </div>
        <span class="ff-env mono" id="envBadge">PROD · EDGE-CANARY · US-EAST</span>
      </div>
      <button class="sw on" id="swBtn" type="button" aria-label="Toggle flag"><i id="swKnob"></i></button>
    </div>

    <div class="slider-box" id="sliderBox">
      <div class="sl-head">
        <span class="sl-lbl">Traffic Rollout</span>
        <span class="sl-pill mono" id="pctPill">25% Rollout</span>
      </div>
      <div class="sl-hit" id="slHit">
        <div class="sl-track" id="slTrack">
          <div class="sl-fill" id="slFill"></div>
          <div class="sl-thumb" id="slThumb"></div>
        </div>
      </div>
      <div class="sl-ticks mono" id="slTicks">
        <span data-t="0">0%</span>
        <span data-t="25">25%</span>
        <span data-t="50">50%</span>
        <span data-t="75">75%</span>
        <span data-t="100">100%</span>
      </div>
    </div>

    <div class="ff-foot mono">
      <span class="ff-rule">rule: sticky_hash(user_id)</span>
      <span class="ff-sync" id="ffSync">SYNCED</span>
    </div>
  </div>
</div>
`,
    css: `
body { background: #050608; }
[data-theme="light"] body, body[data-theme="light"] { background: #f8f9fb; }
.ff-bg {
  position: fixed; inset: 0; width: 100%; height: 100%;
  pointer-events: none; z-index: 0;
}
.ff-wrap {
  position: relative; z-index: 2;
  width: min(472px, calc(100% - 32px));
  perspective: 900px;
}
.ff-card {
  position: relative; overflow: hidden;
  background: linear-gradient(180deg, rgba(16, 22, 35, 0.94), rgba(9, 13, 22, 0.98));
  border: 1px solid rgba(148, 188, 255, 0.16);
  border-radius: 22px;
  padding: 21px 23px 17px;
  box-shadow: 0 26px 64px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.08);
  display: flex; flex-direction: column; gap: 20px;
  color: #f1f5f9;
  transform-style: preserve-3d;
  will-change: transform;
  cursor: ew-resize;
  user-select: none;
}
.ff-glare {
  position: absolute; inset: 0; pointer-events: none; opacity: 0;
  background: radial-gradient(280px circle at 50% 50%, rgba(147, 197, 253, 0.14), transparent 70%);
  transition: opacity 220ms ease;
}
[data-theme="light"] .ff-card {
  background: linear-gradient(180deg, #ffffff, #f8fafc);
  border-color: rgba(15, 23, 42, 0.1);
  box-shadow: 0 18px 44px rgba(15, 23, 42, 0.1);
  color: #0f172a;
}
.ff-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; }
.ff-meta { display: flex; flex-direction: column; gap: 5px; }
.ff-name-row { display: flex; align-items: center; gap: 9px; }
.ff-dot {
  width: 7.5px; height: 7.5px; border-radius: 50%;
  background: #38bdf8;
  box-shadow: 0 0 12px #38bdf8;
  transition: background-color 220ms ease, box-shadow 220ms ease;
}
.ff-card.paused .ff-dot { background: #64748b; box-shadow: none; }
.ff-key { font-size: 15px; font-weight: 700; letter-spacing: -0.015em; color: inherit; }
.ff-env { font-size: 9.5px; font-weight: 600; letter-spacing: 0.09em; color: #64748b; padding-left: 16px; }
.sw {
  position: relative; width: 48px; height: 27px; border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(148, 163, 184, 0.22);
  cursor: pointer; flex-shrink: 0;
  transition: background-color 220ms ease, box-shadow 220ms ease, border-color 220ms ease;
}
.sw.on {
  background: linear-gradient(135deg, var(--accent), #38bdf8);
  border-color: rgba(147, 197, 253, 0.65);
  box-shadow: 0 0 22px color-mix(in srgb, var(--accent) 62%, transparent);
}
.sw i {
  position: absolute; top: 3px; left: 3px;
  width: 19px; height: 19px; border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35);
  will-change: transform;
}
.slider-box { display: flex; flex-direction: column; gap: 8px; transition: opacity 240ms ease; }
.slider-box.disabled { opacity: 0.35; }
.sl-head { display: flex; justify-content: space-between; align-items: center; }
.sl-lbl { font-size: 12.5px; font-weight: 500; color: #94a3b8; }
[data-theme="light"] .sl-lbl { color: #64748b; }
.sl-pill {
  font-size: 11.5px; font-weight: 700;
  padding: 4.5px 11px; border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 26%, rgba(15, 23, 42, 0.58));
  border: 1px solid color-mix(in srgb, var(--accent) 60%, rgba(186, 230, 253, 0.32));
  color: #e0f2fe;
  box-shadow: 0 0 20px color-mix(in srgb, var(--accent) 38%, transparent);
}
[data-theme="light"] .sl-pill {
  background: color-mix(in srgb, var(--accent) 12%, #ffffff);
  color: var(--accent);
  box-shadow: none;
}
.sl-hit {
  padding: 10px 0; cursor: ew-resize;
}
.sl-track {
  position: relative; height: 8px; border-radius: 999px;
  background: rgba(148, 163, 184, 0.14);
  border: 1px solid rgba(148, 188, 255, 0.12);
}
.sl-fill {
  position: absolute; left: 0; top: -1px; bottom: -1px; width: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 78%, #1e3a8a), var(--accent), #93c5fd);
  box-shadow: 0 0 20px color-mix(in srgb, var(--accent) 78%, transparent), 0 0 38px color-mix(in srgb, var(--accent) 44%, transparent);
  transform-origin: left center;
  will-change: transform;
}
.sl-thumb {
  position: absolute; top: 50%; left: 0;
  width: 18px; height: 18px; margin-top: -9px; margin-left: -9px;
  border-radius: 50%;
  background: radial-gradient(circle at 38% 35%, #ffffff 0%, #e0f2fe 42%, #3b82f6 100%);
  border: 2px solid #f0f9ff;
  box-shadow: 0 0 0 4.5px color-mix(in srgb, var(--accent) 36%, transparent), 0 0 26px 5px color-mix(in srgb, var(--accent) 88%, transparent);
  will-change: transform;
}
.sl-ticks {
  display: flex; justify-content: space-between;
  font-size: 9.5px; color: #475569; padding: 0 1px;
}
.sl-ticks span { transition: color 180ms ease; cursor: pointer; }
.sl-ticks span.lit { color: #93c5fd; font-weight: 700; }
.ff-foot {
  display: flex; justify-content: space-between; align-items: center;
  padding-top: 12px;
  border-top: 1px solid rgba(148, 188, 255, 0.1);
  font-size: 10px; color: #475569;
}
[data-theme="light"] .ff-foot { border-top-color: rgba(15, 23, 42, 0.08); }
.ff-sync {
  font-size: 9.5px; font-weight: 700; letter-spacing: 0.09em;
  color: #60a5fa;
  padding: 2.5px 8px; border-radius: 6px;
  background: rgba(59, 130, 246, 0.14);
  border: 1px solid rgba(96, 165, 250, 0.22);
}
`,
    js: `
const canvas = document.getElementById('ffCanvas');
const ctx = canvas.getContext('2d');
const ffCard = document.getElementById('ffCard');
const ffGlare = document.getElementById('ffGlare');
const swBtn = document.getElementById('swBtn');
const swKnob = document.getElementById('swKnob');
const envBadge = document.getElementById('envBadge');
const sliderBox = document.getElementById('sliderBox');
const slTrack = document.getElementById('slTrack');
const slFill = document.getElementById('slFill');
const slThumb = document.getElementById('slThumb');
const pctPill = document.getElementById('pctPill');
const ffSync = document.getElementById('ffSync');
const tickEls = Array.from(document.querySelectorAll('#slTicks span'));

let params = Object.assign({}, FORMA.params);
let enabled = true;
let pct = Number(params.rollout) || 25;

const knobS = new FORMA.Spring(1, { stiffness: 360, damping: 24 });
const pctS = new FORMA.Spring(pct, { stiffness: 165, damping: 22 });
const tiltX = new FORMA.Spring(0, { stiffness: 200, damping: 24 });
const tiltY = new FORMA.Spring(0, { stiffness: 200, damping: 24 });
const hoverS = new FORMA.Spring(0, { stiffness: 180, damping: 22 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  const next = Number(params.rollout);
  if (Number.isFinite(next)) { pct = next; pctS.set(pct); }
});

const idle = FORMA.createIdleController(stage, 2600);
let dragging = false;
let ptrX = 0.5, ptrY = 0.5;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
  canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function setEnabled(v) {
  enabled = v;
  swBtn.classList.toggle('on', enabled);
  ffCard.classList.toggle('paused', !enabled);
  envBadge.textContent = enabled ? 'PROD · EDGE-CANARY · US-EAST' : 'PAUSED · EDGE-CANARY · US-EAST';
  ffSync.textContent = enabled ? 'SYNCED' : 'PAUSED';
  sliderBox.classList.toggle('disabled', !enabled);
  knobS.set(enabled ? 1 : 0);
}

function scrub(clientX) {
  const r = slTrack.getBoundingClientRect();
  pct = Math.round(FORMA.clamp((clientX - r.left) / r.width, 0, 1) * 100);
  if (!enabled && pct > 0) setEnabled(true);
  pctS.set(pct);
}

swBtn.addEventListener('pointerdown', (e) => e.stopPropagation());
swBtn.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); setEnabled(!enabled); });

tickEls.forEach((el) => {
  el.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    idle.markInput();
    pct = Number(el.dataset.t) || 0;
    if (!enabled) setEnabled(true);
    pctS.set(pct);
  });
});

ffCard.addEventListener('pointerdown', (e) => {
  idle.markInput();
  dragging = true;
  scrub(e.clientX);
});

window.addEventListener('pointermove', (e) => {
  const W = window.innerWidth || 640;
  const H = window.innerHeight || 400;
  ptrX = FORMA.clamp(e.clientX / W, 0, 1);
  ptrY = FORMA.clamp(e.clientY / H, 0, 1);
  const cr = ffCard.getBoundingClientRect();
  const inside = e.clientX >= cr.left - 36 && e.clientX <= cr.right + 36 && e.clientY >= cr.top - 36 && e.clientY <= cr.bottom + 36;
  hoverS.set(inside ? 1 : 0);
  if (inside) {
    const nx = FORMA.clamp((e.clientX - cr.left) / cr.width, 0, 1);
    const ny = FORMA.clamp((e.clientY - cr.top) / cr.height, 0, 1);
    tiltY.set((nx - 0.5) * 9);
    tiltX.set((0.5 - ny) * 7);
    ffGlare.style.background = 'radial-gradient(280px circle at ' + (nx * 100).toFixed(1) + '% ' + (ny * 100).toFixed(1) + '%, rgba(147, 197, 253, 0.2), transparent 68%)';
    ffGlare.style.opacity = '1';
  } else {
    tiltX.set(0); tiltY.set(0);
    ffGlare.style.opacity = '0';
  }
  if (dragging) { idle.markInput(); scrub(e.clientX); }
});
window.addEventListener('pointerup', () => { dragging = false; });

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle && !dragging) {
    const cyc = t % 5.4;
    const base = FORMA.clamp(Number(params.rollout) || 25, 0, 50);
    let target;
    if (cyc < 1.1) target = base;
    else if (cyc < 3.4) target = base + (75 - base) * Math.pow((cyc - 1.1) / 2.3, 0.85);
    else if (cyc < 4.5) target = 75 + 25 * ((cyc - 3.4) / 1.1);
    else target = base;
    if (!enabled) setEnabled(true);
    pct = target;
    pctS.set(pct);
  }
  const kv = knobS.step(dt);
  swKnob.style.transform = 'translateX(' + (kv * 21).toFixed(2) + 'px)';
  const p = FORMA.clamp(pctS.step(dt), 0, 100);
  const shown = enabled ? Math.round(p) : 0;
  const frac = shown / 100;
  const w = slTrack.clientWidth || 420;
  slFill.style.transform = 'scaleX(' + (enabled ? p / 100 : 0).toFixed(4) + ')';
  slThumb.style.transform = 'translateX(' + ((enabled ? p / 100 : 0) * w).toFixed(1) + 'px)';
  pctPill.textContent = shown + '% Rollout';

  const rx = tiltX.step(dt);
  const ry = tiltY.step(dt);
  const hv = hoverS.step(dt);
  ffCard.style.transform = 'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateY(' + (-hv * 2).toFixed(2) + 'px)';

  tickEls.forEach((el) => {
    const tv = Number(el.dataset.t);
    el.classList.toggle('lit', enabled && Math.abs(shown - tv) <= 13);
  });

  // Volumetric ambient glow canvas
  const W = window.innerWidth || 640;
  const H = window.innerHeight || 400;
  ctx.clearRect(0, 0, W, H);
  const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
  const gx = W * (0.3 + frac * 0.4) + (ptrX - 0.5) * 28 * hv;
  const gy = H * 0.53 + (ptrY - 0.5) * 18 * hv;
  const rad = 115 + frac * 35 + hv * 18;
  const alpha = enabled ? (isDark ? 0.16 + frac * 0.1 + hv * 0.05 : 0.05 + frac * 0.03) : 0.02;
  const grad = ctx.createRadialGradient(gx, gy, 0, gx, gy, rad);
  grad.addColorStop(0, 'rgba(59, 130, 246, ' + alpha.toFixed(3) + ')');
  grad.addColorStop(0.52, 'rgba(56, 189, 248, ' + (alpha * 0.36).toFixed(3) + ')');
  grad.addColorStop(1, 'rgba(59, 130, 246, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);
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
    summaryZh: '暗黑玻璃自定义域名校验卡，动态演绎 DNS/TLS 扫描进度条与 SSL Active ✓ 证书签发状态。',
    summaryEn: 'Dark obsidian DNS & TLS verification card sweeping CNAME propagation into SSL Active ✓.',
    tags: ['暗黑质感', '暗色模式', '微交互', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'cycleSpeed', labelZh: '校验速度', labelEn: 'Verify Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '签发光色', labelEn: 'SSL Accent', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<canvas class="dns-bg" id="dnsCanvas"></canvas>
<div class="dns-wrap" id="dnsWrap">
  <div class="dns-card" id="dnsCard">
    <div class="dns-glare" id="dnsGlare"></div>
    <div class="dns-top">
      <div class="dom-left">
        <div class="dom-orb" id="domOrb">
          <span class="orb-spin" id="orbSpin"></span>
          <svg class="orb-chk" id="orbChk" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="5 12.5 10 17.5 19 7.5"/></svg>
        </div>
        <div class="dom-meta">
          <span class="dom-name mono">studio.forma.dev</span>
          <span class="dom-sub mono" id="domSub">VERIFYING DNS · TLS</span>
        </div>
      </div>
      <button class="ssl-pill" id="sslPill" type="button">Checking…</button>
    </div>

    <div class="rec-box">
      <div class="rec-line top">
        <div class="rec-left">
          <span class="rtype mono">CNAME</span>
          <span class="rhost mono">@ → edge.forma.dev</span>
        </div>
        <span class="cname-st mono" id="cnameSt"><i class="st-dot"></i><span id="cnameTxt">CNAME · Checking</span></span>
      </div>
      <div class="rec-line sub mono">
        <span>TTL Auto &nbsp;·&nbsp; DNSSEC Signed</span>
        <span class="prop-txt" id="propTxt">RESOLVING EDGE…</span>
      </div>
      <div class="rec-prog"><i id="recProg"></i></div>
    </div>

    <div class="dns-foot mono">
      <span class="sha-txt">SHA-256 &nbsp; 9F:3C ···· 4A:1B &nbsp; ECDSA P-256</span>
      <button class="recheck-btn" id="recheckBtn" type="button" aria-label="Re-verify DNS">
        <svg id="recheckIc" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>
      </button>
    </div>
  </div>
</div>
`,
    css: `
body { background: #050608; }
[data-theme="light"] body, body[data-theme="light"] { background: #f8f9fb; }
.dns-bg {
  position: fixed; inset: 0; width: 100%; height: 100%;
  pointer-events: none; z-index: 0;
}
.dns-wrap {
  position: relative; z-index: 2;
  width: min(476px, calc(100% - 32px));
  perspective: 920px;
}
.dns-card {
  position: relative; overflow: hidden;
  background: linear-gradient(180deg, rgba(14, 20, 33, 0.96), rgba(9, 13, 21, 0.98));
  border: 1px solid rgba(148, 188, 255, 0.16);
  border-radius: 22px;
  padding: 20px 21px 16px;
  box-shadow: 0 26px 64px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.08);
  display: flex; flex-direction: column; gap: 16px;
  color: #f1f5f9;
  cursor: pointer; user-select: none;
  will-change: transform;
  transition: border-color 320ms ease;
}
.dns-glare {
  position: absolute; inset: 0; pointer-events: none; opacity: 0;
  transition: opacity 220ms ease;
}
.dns-card.verified { border-color: color-mix(in srgb, var(--accent) 48%, rgba(148, 188, 255, 0.18)); }
[data-theme="light"] .dns-card {
  background: linear-gradient(180deg, #ffffff, #f8fafc);
  border-color: rgba(15, 23, 42, 0.1);
  box-shadow: 0 18px 44px rgba(15, 23, 42, 0.1);
  color: #0f172a;
}
.dns-top { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
.dom-left { display: flex; align-items: center; gap: 12px; }
.dom-orb {
  position: relative; width: 36px; height: 36px; border-radius: 50%;
  background: rgba(59, 130, 246, 0.14);
  border: 1px solid rgba(96, 165, 250, 0.34);
  display: grid; place-items: center; flex-shrink: 0;
  transition: background-color 260ms ease, box-shadow 260ms ease, border-color 260ms ease;
}
.dns-card.verified .dom-orb {
  background: color-mix(in srgb, var(--accent) 28%, rgba(15, 23, 42, 0.6));
  border-color: color-mix(in srgb, var(--accent) 78%, #fff);
  box-shadow: 0 0 22px color-mix(in srgb, var(--accent) 62%, transparent);
}
.orb-spin {
  width: 15px; height: 15px; border-radius: 50%;
  border: 2px solid rgba(147, 197, 253, 0.25);
  border-top-color: #60a5fa;
  display: block;
}
.dns-card.verified .orb-spin { display: none; }
.orb-chk { display: none; color: #e0f2fe; }
.dns-card.verified .orb-chk { display: block; }
.dom-meta { display: flex; flex-direction: column; gap: 3px; }
.dom-name { font-size: 15px; font-weight: 700; letter-spacing: -0.015em; color: inherit; }
.dom-sub { font-size: 9.5px; font-weight: 600; letter-spacing: 0.08em; color: #64748b; }
.dns-card.verified .dom-sub { color: #93c5fd; }
.ssl-pill {
  height: 32px; padding: 0 14px; border-radius: 999px;
  border: 1px solid rgba(148, 188, 255, 0.22);
  background: rgba(30, 41, 59, 0.58);
  color: #94a3b8; font-size: 11.5px; font-weight: 700;
  cursor: pointer; white-space: nowrap;
  transition: background 280ms ease, color 280ms ease, border-color 280ms ease, box-shadow 280ms ease;
}
.dns-card.verified .ssl-pill {
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 48%, rgba(30, 58, 138, 0.55)), color-mix(in srgb, var(--accent) 28%, rgba(15, 23, 42, 0.72)));
  border-color: color-mix(in srgb, var(--accent) 75%, #bae6fd);
  color: #e0f2fe;
  box-shadow: 0 0 24px color-mix(in srgb, var(--accent) 52%, transparent), inset 0 1px 0 rgba(224, 242, 254, 0.26);
}
.rec-box {
  position: relative;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.035);
  border: 1px solid rgba(148, 188, 255, 0.13);
  padding: 13px 14px 12px;
  display: flex; flex-direction: column; gap: 10px;
  overflow: hidden;
}
[data-theme="light"] .rec-box {
  background: #f1f5f9; border-color: rgba(15, 23, 42, 0.08);
}
.rec-line { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
.rec-left { display: flex; align-items: center; gap: 8px; min-width: 0; }
.rtype {
  font-size: 10px; font-weight: 700; padding: 3px 7.5px; border-radius: 6px;
  background: color-mix(in srgb, var(--accent) 24%, transparent);
  color: #93c5fd;
  border: 1px solid color-mix(in srgb, var(--accent) 44%, transparent);
}
.rhost { font-size: 12px; color: #e2e8f0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
[data-theme="light"] .rhost { color: #1e293b; }
.cname-st {
  display: inline-flex; align-items: center; gap: 6px;
  font-size: 10px; font-weight: 700; padding: 3.5px 9.5px; border-radius: 999px;
  background: rgba(148, 163, 184, 0.12);
  border: 1px solid rgba(148, 163, 184, 0.24);
  color: #94a3b8; white-space: nowrap;
  transition: background-color 240ms ease, color 240ms ease, border-color 240ms ease;
}
.dns-card.verified .cname-st {
  background: color-mix(in srgb, var(--accent) 22%, transparent);
  border-color: color-mix(in srgb, var(--accent) 55%, transparent);
  color: #bfdbfe;
}
.st-dot { width: 5.5px; height: 5.5px; border-radius: 50%; background: currentColor; }
.rec-line.sub { font-size: 10px; color: #64748b; }
.prop-txt { color: #60a5fa; font-weight: 700; letter-spacing: 0.04em; }
.rec-prog {
  position: absolute; left: 0; right: 0; bottom: 0; height: 2.5px;
  background: rgba(148, 188, 255, 0.09);
}
.rec-prog i {
  display: block; height: 100%; width: 100%;
  background: linear-gradient(90deg, var(--accent), #7dd3fc);
  box-shadow: 0 0 12px #38bdf8;
  transform-origin: left center;
  will-change: transform;
}
.dns-foot {
  display: flex; justify-content: space-between; align-items: center;
  font-size: 9.5px; color: #475569;
}
.recheck-btn {
  width: 28px; height: 28px; border-radius: 50%;
  border: 1px solid rgba(148, 188, 255, 0.18);
  background: rgba(255, 255, 255, 0.04);
  color: #94a3b8; display: grid; place-items: center;
  cursor: pointer; transition: color 180ms ease, border-color 180ms ease;
}
.recheck-btn:hover { color: #e0f2fe; border-color: rgba(96, 165, 250, 0.55); }
`,
    js: `
const canvas = document.getElementById('dnsCanvas');
const ctx = canvas.getContext('2d');
const dnsCard = document.getElementById('dnsCard');
const dnsGlare = document.getElementById('dnsGlare');
const orbSpin = document.getElementById('orbSpin');
const domSub = document.getElementById('domSub');
const sslPill = document.getElementById('sslPill');
const cnameTxt = document.getElementById('cnameTxt');
const propTxt = document.getElementById('propTxt');
const recProg = document.getElementById('recProg');
const recheckBtn = document.getElementById('recheckBtn');
const recheckIc = document.getElementById('recheckIc');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 3200);

const tiltX = new FORMA.Spring(0, { stiffness: 190, damping: 24 });
const tiltY = new FORMA.Spring(0, { stiffness: 190, damping: 24 });
const hoverS = new FORMA.Spring(0, { stiffness: 180, damping: 22 });
const auraS = new FORMA.Spring(0.35, { stiffness: 120, damping: 20 });

let cycleClock = 0;
let manualMode = false;
let manualVerified = false;
let manualProg = 0.25;
let spinDeg = 0;
let dragging = false;
let ptrX = 0.5, ptrY = 0.5;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
  canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function applyState(verified, prog) {
  dnsCard.classList.toggle('verified', verified);
  auraS.set(verified ? 1 : 0.35);
  domSub.textContent = verified ? 'TLS 1.3 · EDGE ACTIVE' : 'VERIFYING DNS · TLS';
  sslPill.textContent = verified ? 'SSL Active ✓' : 'Checking…';
  cnameTxt.textContent = verified ? 'CNAME · Verified' : 'CNAME · Checking';
  propTxt.textContent = verified ? 'PROPAGATED  42ms' : 'RESOLVING EDGE…';
  recProg.style.transform = 'scaleX(' + FORMA.clamp(prog, 0.06, 1).toFixed(4) + ')';
}

function triggerRecheck() {
  idle.markInput();
  manualMode = true;
  manualVerified = false;
  cycleClock = 0;
  manualProg = 0.1;
  applyState(false, 0.1);
}

recheckBtn.addEventListener('click', (e) => { e.stopPropagation(); triggerRecheck(); });
dnsCard.addEventListener('pointerdown', (e) => {
  idle.markInput();
  dragging = true;
  manualMode = true;
  manualVerified = !dnsCard.classList.contains('verified');
  manualProg = manualVerified ? 1 : 0.42;
  applyState(manualVerified, manualProg);
});

window.addEventListener('pointermove', (e) => {
  const W = window.innerWidth || 640, H = window.innerHeight || 400;
  ptrX = FORMA.clamp(e.clientX / W, 0, 1);
  ptrY = FORMA.clamp(e.clientY / H, 0, 1);
  const cr = dnsCard.getBoundingClientRect();
  const inside = e.clientX >= cr.left - 36 && e.clientX <= cr.right + 36 && e.clientY >= cr.top - 36 && e.clientY <= cr.bottom + 36;
  hoverS.set(inside ? 1 : 0);
  if (inside) {
    const nx = FORMA.clamp((e.clientX - cr.left) / cr.width, 0, 1);
    const ny = FORMA.clamp((e.clientY - cr.top) / cr.height, 0, 1);
    tiltY.set((nx - 0.5) * 9);
    tiltX.set((0.5 - ny) * 7);
    dnsGlare.style.background = 'radial-gradient(290px circle at ' + (nx * 100).toFixed(1) + '% ' + (ny * 100).toFixed(1) + '%, rgba(147, 197, 253, 0.2), transparent 68%)';
    dnsGlare.style.opacity = '1';
  } else {
    tiltX.set(0); tiltY.set(0);
    dnsGlare.style.opacity = '0';
  }
  if (dragging) {
    idle.markInput();
    const prog = FORMA.clamp((e.clientX - cr.left) / cr.width, 0.08, 1);
    manualProg = prog;
    manualVerified = prog > 0.72;
    applyState(manualVerified, prog);
  }
});
window.addEventListener('pointerup', () => { dragging = false; });

applyState(false, 0.25);

FORMA.createLoop(({ dt }) => {
  const spd = Number(params.cycleSpeed) || 1.0;
  if (idle.idle && !dragging) manualMode = false;

  if (!manualMode) {
    cycleClock = (cycleClock + dt * spd) % 5.6;
    const verified = cycleClock >= 2.2 && cycleClock < 5.1;
    const prog = verified ? 1 : FORMA.clamp((cycleClock % 2.2) / 2.2, 0.12, 0.96);
    applyState(verified, prog);
  } else if (!manualVerified && !dragging) {
    cycleClock += dt * spd;
    if (cycleClock >= 1.15) {
      manualVerified = true;
      applyState(true, 1);
    } else {
      applyState(false, Math.max(manualProg, cycleClock / 1.15));
    }
  }

  if (!dnsCard.classList.contains('verified')) {
    spinDeg = (spinDeg + dt * 420) % 360;
    orbSpin.style.transform = 'rotate(' + spinDeg.toFixed(1) + 'deg)';
    recheckIc.style.transform = 'rotate(' + spinDeg.toFixed(1) + 'deg)';
  } else {
    recheckIc.style.transform = 'rotate(0deg)';
  }

  const rx = tiltX.step(dt);
  const ry = tiltY.step(dt);
  const hv = hoverS.step(dt);
  const av = auraS.step(dt);
  dnsCard.style.transform = 'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateY(' + (-hv * 2).toFixed(2) + 'px)';

  const W = window.innerWidth || 640, H = window.innerHeight || 400;
  ctx.clearRect(0, 0, W, H);
  const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
  const gx = W * (0.46 + av * 0.14) + (ptrX - 0.5) * 32 * hv;
  const gy = H * 0.44 + (ptrY - 0.5) * 20 * hv;
  const grad = ctx.createRadialGradient(gx, gy, 0, gx, gy, 135 + hv * 20);
  const a = isDark ? (0.09 + av * 0.14 + hv * 0.05) : 0.04;
  grad.addColorStop(0, 'rgba(59, 130, 246, ' + a.toFixed(3) + ')');
  grad.addColorStop(0.55, 'rgba(56, 189, 248, ' + (a * 0.34).toFixed(3) + ')');
  grad.addColorStop(1, 'rgba(59, 130, 246, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);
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
    summaryZh: '极简纯白环境变量胶囊条，通过冰蓝光学扫描光束左至右逐字符揭秘 API_KEY 密钥。',
    summaryEn: 'Crisp light API_KEY pill sweeping an optical sky-blue scan beam across masked bullets.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'wipeSpeed', labelZh: '扫描刚度', labelEn: 'Beam Spring', type: 'range', defaultValue: 135, min: 70, max: 320, step: 15 },
      { key: 'accent', labelZh: '扫描光束色', labelEn: 'Beam Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
<canvas class="env-bg" id="envCanvas"></canvas>
<div class="env-wrap" id="envWrap">
  <div class="env-pill" id="envPill">
    <span class="env-badge mono"><i class="b-dot"></i>API_KEY</span>
    <div class="val-slot mono" id="valSlot">
      <div class="masked">•••••••••••••••••••••</div>
      <div class="revealed" id="revLayer">sk_live_94xK2mP8qV7nR</div>
      <div class="beam" id="beam"></div>
    </div>
    <div class="act-grp">
      <button class="ic-btn" id="eyeBtn" type="button" aria-label="Toggle reveal">
        <svg id="eyeOff" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-6.5 0-10-7-10-7a18.5 18.5 0 0 1 5.06-5.94"/><path d="M9.9 4.24A10.94 10.94 0 0 1 12 4c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
        <svg id="eyeOn" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:none"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>
      </button>
      <button class="ic-btn" id="cpBtn" type="button" aria-label="Copy secret">
        <svg id="cpIc" width="13.5" height="13.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
        <svg id="chkIc" width="13.5" height="13.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="display:none"><polyline points="5 12.5 10 17.5 19 7.5"/></svg>
      </button>
    </div>
  </div>
</div>
`,
    css: `
body { background: #ffffff; }
[data-theme="dark"] body, body[data-theme="dark"] { background: #050608; }
.env-bg {
  position: fixed; inset: 0; width: 100%; height: 100%;
  pointer-events: none; z-index: 0;
}
.env-wrap {
  position: relative; z-index: 2;
  width: min(444px, calc(100% - 32px));
  perspective: 800px;
}
.env-pill {
  width: 100%;
  height: 58px;
  padding: 0 10px 0 11px;
  border-radius: 17px;
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.085);
  box-shadow: 0 14px 38px rgba(15, 23, 42, 0.075), 0 2px 8px rgba(15, 23, 42, 0.035);
  display: flex; align-items: center; gap: 13px;
  cursor: pointer; user-select: none;
  will-change: transform;
  transition: box-shadow 260ms ease, border-color 260ms ease;
}
.env-pill.open {
  border-color: color-mix(in srgb, var(--accent) 40%, rgba(15, 23, 42, 0.08));
  box-shadow: 0 16px 42px color-mix(in srgb, var(--accent) 16%, rgba(15, 23, 42, 0.08));
}
[data-theme="dark"] .env-pill {
  background: #0f1420;
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55);
}
.env-badge {
  display: inline-flex; align-items: center; gap: 6.5px;
  height: 34px; padding: 0 12px; border-radius: 10px;
  background: #f1f5f9;
  color: #334155; font-size: 11px; font-weight: 700; letter-spacing: 0.03em;
  flex-shrink: 0;
}
[data-theme="dark"] .env-badge { background: rgba(255, 255, 255, 0.07); color: #cbd5e1; }
.b-dot {
  width: 6px; height: 6px; border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 8px color-mix(in srgb, var(--accent) 65%, transparent);
}
.val-slot {
  position: relative; flex: 1; height: 36px;
  overflow: hidden;
  display: flex; align-items: center;
  font-size: 13px; letter-spacing: 0.02em;
}
.masked { color: #64748b; letter-spacing: 0.11em; font-size: 12.5px; white-space: nowrap; }
.revealed {
  position: absolute; inset: 0;
  display: flex; align-items: center;
  background: #ffffff;
  color: #1e293b; font-weight: 600;
  white-space: nowrap;
  clip-path: inset(0 100% 0 0);
  will-change: clip-path;
}
[data-theme="dark"] .revealed { background: #0f1420; color: #e2e8f0; }
.beam {
  position: absolute; top: 2px; bottom: 2px; left: 0; width: 22px; margin-left: -11px;
  border-radius: 99px;
  background: linear-gradient(90deg, transparent 0%, color-mix(in srgb, var(--accent) 55%, transparent) 38%, color-mix(in srgb, var(--accent) 95%, #fff) 50%, color-mix(in srgb, var(--accent) 55%, transparent) 62%, transparent 100%);
  box-shadow: 0 0 18px 4px color-mix(in srgb, var(--accent) 40%, transparent);
  opacity: 0; pointer-events: none;
  will-change: transform, opacity;
}
.act-grp {
  display: flex; align-items: center; gap: 4px;
  padding: 3px; border-radius: 11px;
  background: #f1f5f9;
  flex-shrink: 0;
}
[data-theme="dark"] .act-grp { background: rgba(255, 255, 255, 0.06); }
.ic-btn {
  width: 31px; height: 31px; border-radius: 8px; border: 0;
  background: transparent; color: #64748b;
  display: grid; place-items: center; cursor: pointer;
  transition: background-color 180ms ease, color 180ms ease;
}
.ic-btn:hover { color: #0f172a; }
[data-theme="dark"] .ic-btn:hover { color: #f8fafc; }
.ic-btn.active, .ic-btn.copied {
  background: color-mix(in srgb, var(--accent) 18%, #ffffff);
  color: #0284c7;
}
[data-theme="dark"] .ic-btn.active, [data-theme="dark"] .ic-btn.copied {
  background: color-mix(in srgb, var(--accent) 24%, transparent);
  color: #7dd3fc;
}
`,
    js: `
const canvas = document.getElementById('envCanvas');
const ctx = canvas.getContext('2d');
const envPill = document.getElementById('envPill');
const revLayer = document.getElementById('revLayer');
const valSlot = document.getElementById('valSlot');
const beam = document.getElementById('beam');
const eyeBtn = document.getElementById('eyeBtn');
const eyeOff = document.getElementById('eyeOff');
const eyeOn = document.getElementById('eyeOn');
const cpBtn = document.getElementById('cpBtn');
const cpIc = document.getElementById('cpIc');
const chkIc = document.getElementById('chkIc');

let params = Object.assign({}, FORMA.params);
const wipeS = new FORMA.Spring(0, { stiffness: Number(params.wipeSpeed) || 135, damping: 22 });
const hoverS = new FORMA.Spring(0, { stiffness: 190, damping: 24 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  wipeS.stiffness = Number(params.wipeSpeed) || 135;
});

const idle = FORMA.createIdleController(stage, 3000);
let revealed = false;
let dragging = false;
let cpTimer = 0;
let ptrX = 0.5, ptrY = 0.5;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
  canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function setReveal(v) {
  revealed = v;
  envPill.classList.toggle('open', revealed);
  eyeBtn.classList.toggle('active', revealed);
  eyeOff.style.display = revealed ? 'none' : 'block';
  eyeOn.style.display = revealed ? 'block' : 'none';
  wipeS.set(revealed ? 1 : 0);
}

function setCopied(v) {
  cpBtn.classList.toggle('copied', v);
  cpIc.style.display = v ? 'none' : 'block';
  chkIc.style.display = v ? 'block' : 'none';
}

envPill.addEventListener('pointerdown', (e) => {
  if (e.target && e.target.closest && e.target.closest('#cpBtn')) return;
  idle.markInput();
  dragging = true;
  setCopied(false);
  cpTimer = 0;
  setReveal(!revealed);
});

cpBtn.addEventListener('pointerdown', (e) => e.stopPropagation());
cpBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  idle.markInput();
  cpTimer = 1.4;
  setCopied(true);
});

window.addEventListener('pointermove', (e) => {
  const W = window.innerWidth || 640, H = window.innerHeight || 400;
  ptrX = FORMA.clamp(e.clientX / W, 0, 1);
  ptrY = FORMA.clamp(e.clientY / H, 0, 1);
  const cr = envPill.getBoundingClientRect();
  const inside = e.clientX >= cr.left - 32 && e.clientX <= cr.right + 32 && e.clientY >= cr.top - 32 && e.clientY <= cr.bottom + 32;
  hoverS.set(inside ? 1 : 0);
  if (dragging) {
    idle.markInput();
    const sr = valSlot.getBoundingClientRect();
    const u = FORMA.clamp((e.clientX - sr.left) / sr.width, 0, 1);
    revealed = u > 0.15;
    envPill.classList.toggle('open', revealed);
    eyeBtn.classList.toggle('active', revealed);
    eyeOff.style.display = revealed ? 'none' : 'block';
    eyeOn.style.display = revealed ? 'block' : 'none';
    wipeS.set(u);
  }
});
window.addEventListener('pointerup', () => { dragging = false; });

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  let v;
  if (idle.idle && !dragging) {
    const cyc = t % 6.4;
    if (cyc < 2.2) {
      v = 0;
      if (revealed) setReveal(false);
      setCopied(false);
    } else if (cyc < 3.0) {
      v = (cyc - 2.2) / 0.8;
      if (!revealed) setReveal(true);
      setCopied(false);
    } else if (cyc < 4.5) {
      v = 1;
      if (!revealed) setReveal(true);
      setCopied(false);
    } else if (cyc < 5.3) {
      v = 1;
      if (!revealed) setReveal(true);
      setCopied(true);
    } else if (cyc < 5.95) {
      v = 1 - (cyc - 5.3) / 0.65;
      if (revealed) setReveal(false);
      setCopied(false);
    } else {
      v = 0;
      setCopied(false);
    }
    wipeS.snap(v);
  } else {
    v = FORMA.clamp(wipeS.step(dt), 0, 1);
    if (cpTimer > 0) {
      cpTimer -= dt;
      if (cpTimer <= 0) setCopied(false);
    }
  }

  const hv = hoverS.step(dt);
  envPill.style.transform = 'translateY(' + (-hv * 1.5).toFixed(2) + 'px)';

  const rightInset = ((1 - v) * 100).toFixed(2);
  revLayer.style.clipPath = 'inset(0 ' + rightInset + '% 0 0)';
  const w = valSlot.clientWidth || 195;
  beam.style.transform = 'translateX(' + (v * w).toFixed(1) + 'px)';
  const activeSweep = v > 0.03 && v < 0.97;
  beam.style.opacity = activeSweep ? '0.92' : '0';

  const W = window.innerWidth || 640, H = window.innerHeight || 400;
  ctx.clearRect(0, 0, W, H);
  const glowA = (activeSweep ? 0.14 : 0.045 * v) + hv * 0.06;
  if (glowA > 0.005) {
    const gx = W * (0.34 + v * 0.34) + (ptrX - 0.5) * 30 * hv;
    const gy = H * 0.5;
    const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, 210);
    g.addColorStop(0, 'rgba(56, 189, 248, ' + glowA.toFixed(3) + ')');
    g.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }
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
    summaryZh: '暗黑悬浮评审胶囊依次点亮三位审阅者电光蓝勾环，并以纵向卷轴槽无缝翻转为 Approved · 3/3。',
    summaryEn: 'Dark obsidian PR capsule lighting reviewer rings sequentially with vertical slot flip to Approved · 3/3.',
    tags: ['暗黑质感', '暗色模式', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'cycleSpeed', labelZh: '评审节奏', labelEn: 'Review Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '通过光色', labelEn: 'Approval Blue', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<canvas class="pr-bg" id="prCanvas"></canvas>
<div class="pr-wrap" id="prWrap">
  <button class="pr-pill" id="prPill" type="button">
    <div class="pr-glare" id="prGlare"></div>
    <div class="reviewers">
      <div class="rev" id="rev0"><span class="rav mono">AK</span><span class="rchk">✓</span></div>
      <div class="rev" id="rev1"><span class="rav mono">JL</span><span class="rchk">✓</span></div>
      <div class="rev" id="rev2"><span class="rav mono">SR</span><span class="rchk">✓</span></div>
    </div>
    <span class="pr-div"></span>
    <div class="pr-center">
      <span class="pr-meta mono">⑂ PR #418 · main</span>
      <div class="status-slot">
        <div class="slot-track" id="slotTrack">
          <div class="slot-line">Pending</div>
          <div class="slot-line ok">Approved <span class="mono ok-cnt">· 3/3</span></div>
        </div>
      </div>
    </div>
    <span class="cnt-pill mono" id="cntPill">
      <span class="cnt-ic" id="cntIc">●</span>
      <span id="cntTxt">0/3</span>
    </span>
  </button>
</div>
`,
    css: `
body { background: #050608; }
[data-theme="light"] body, body[data-theme="light"] { background: #f8f9fb; }
.pr-bg {
  position: fixed; inset: 0; width: 100%; height: 100%;
  pointer-events: none; z-index: 0;
}
.pr-wrap {
  position: relative; z-index: 2;
  width: min(456px, calc(100% - 32px));
  perspective: 860px;
}
.pr-pill {
  position: relative; overflow: hidden; width: 100%;
  height: 70px; padding: 0 15px 0 16px;
  border-radius: 999px;
  background: linear-gradient(180deg, rgba(16, 22, 35, 0.96), rgba(9, 13, 21, 0.98));
  border: 1px solid rgba(148, 188, 255, 0.16);
  box-shadow: 0 24px 58px rgba(0, 0, 0, 0.68), inset 0 1px 0 rgba(255, 255, 255, 0.08);
  display: flex; align-items: center; gap: 14px;
  cursor: pointer; text-align: left; color: #f1f5f9;
  user-select: none; will-change: transform;
  transition: border-color 280ms ease;
}
.pr-glare {
  position: absolute; inset: 0; pointer-events: none; opacity: 0;
  transition: opacity 220ms ease;
}
.pr-pill.approved {
  border-color: color-mix(in srgb, var(--accent) 58%, rgba(186, 230, 253, 0.28));
}
[data-theme="light"] .pr-pill {
  background: #ffffff;
  border-color: rgba(15, 23, 42, 0.1);
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.09);
  color: #0f172a;
}
.reviewers { display: flex; align-items: center; gap: 7px; flex-shrink: 0; }
.rev { position: relative; width: 34px; height: 34px; }
.rav {
  width: 34px; height: 34px; border-radius: 50%;
  display: grid; place-items: center;
  font-size: 10.5px; font-weight: 700;
  background: rgba(30, 41, 59, 0.8);
  color: #64748b;
  border: 1.5px solid rgba(148, 163, 184, 0.22);
  transition: border-color 240ms ease, color 240ms ease, box-shadow 240ms ease, background-color 240ms ease;
}
[data-theme="light"] .rav { background: #f1f5f9; color: #64748b; border-color: rgba(15, 23, 42, 0.12); }
.rev.ok .rav {
  color: #e0f2fe;
  background: color-mix(in srgb, var(--accent) 24%, rgba(15, 23, 42, 0.86));
  border-color: color-mix(in srgb, var(--accent) 88%, #bae6fd);
  box-shadow: 0 0 16px color-mix(in srgb, var(--accent) 60%, transparent);
}
.rchk {
  position: absolute; right: -2px; bottom: -2px;
  width: 14px; height: 14px; border-radius: 50%;
  background: var(--accent); color: #ffffff;
  font-size: 8.5px; font-weight: 800;
  display: grid; place-items: center;
  border: 1.5px solid #0b0f19;
  transform: scale(0);
  transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
}
.rev.ok .rchk { transform: scale(1); }
.pr-div {
  width: 1px; height: 30px;
  background: rgba(148, 188, 255, 0.15);
  flex-shrink: 0;
}
.pr-center { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.pr-meta { font-size: 9.5px; font-weight: 600; color: #64748b; letter-spacing: 0.03em; }
.status-slot { height: 21px; overflow: hidden; position: relative; }
.slot-track { will-change: transform; }
.slot-line {
  height: 21px; line-height: 21px;
  font-size: 14px; font-weight: 600; color: inherit;
  white-space: nowrap;
}
.ok-cnt { font-size: 12.5px; font-weight: 700; color: #60a5fa; }
.cnt-pill {
  display: inline-flex; align-items: center; gap: 6px;
  height: 32px; padding: 0 13px; border-radius: 999px;
  background: rgba(30, 41, 59, 0.65);
  border: 1px solid rgba(148, 188, 255, 0.18);
  color: #94a3b8; font-size: 11.5px; font-weight: 700;
  flex-shrink: 0;
  transition: background 260ms ease, color 260ms ease, border-color 260ms ease, box-shadow 260ms ease;
}
.pr-pill.approved .cnt-pill {
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 44%, rgba(30, 58, 138, 0.5)), color-mix(in srgb, var(--accent) 26%, rgba(15, 23, 42, 0.74)));
  border-color: color-mix(in srgb, var(--accent) 74%, #bae6fd);
  color: #dbeafe;
  box-shadow: 0 0 20px color-mix(in srgb, var(--accent) 48%, transparent), inset 0 1px 0 rgba(224, 242, 254, 0.24);
}
.cnt-ic { font-size: 8px; color: #60a5fa; }
.pr-pill.approved .cnt-ic { font-size: 11px; color: #93c5fd; }
`,
    js: `
const canvas = document.getElementById('prCanvas');
const ctx = canvas.getContext('2d');
const prPill = document.getElementById('prPill');
const prGlare = document.getElementById('prGlare');
const revs = [0, 1, 2].map((i) => document.getElementById('rev' + i));
const slotTrack = document.getElementById('slotTrack');
const cntIc = document.getElementById('cntIc');
const cntTxt = document.getElementById('cntTxt');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 3000);

const slotS = new FORMA.Spring(0, { stiffness: 190, damping: 22 });
const tiltX = new FORMA.Spring(0, { stiffness: 200, damping: 24 });
const tiltY = new FORMA.Spring(0, { stiffness: 200, damping: 24 });
const hoverS = new FORMA.Spring(0, { stiffness: 180, damping: 22 });
const auraS = new FORMA.Spring(0.2, { stiffness: 140, damping: 22 });

let count = 0;
let lastAuto = -1;
let dragging = false;
let ptrX = 0.5, ptrY = 0.5;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
  canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function setCount(n) {
  count = FORMA.clamp(Math.round(n), 0, 3);
  const approved = count >= 3;
  revs.forEach((r, i) => r.classList.toggle('ok', i < count));
  prPill.classList.toggle('approved', approved);
  auraS.set(approved ? 1 : 0.16 + count * 0.22);
  cntIc.textContent = approved ? '✓' : '●';
  cntTxt.textContent = count + '/3';
  slotS.set(approved ? 1 : 0);
}

prPill.addEventListener('pointerdown', () => {
  idle.markInput();
  dragging = true;
  setCount((count + 1) % 4);
});

window.addEventListener('pointermove', (e) => {
  const W = window.innerWidth || 640, H = window.innerHeight || 400;
  ptrX = FORMA.clamp(e.clientX / W, 0, 1);
  ptrY = FORMA.clamp(e.clientY / H, 0, 1);
  const cr = prPill.getBoundingClientRect();
  const inside = e.clientX >= cr.left - 34 && e.clientX <= cr.right + 34 && e.clientY >= cr.top - 34 && e.clientY <= cr.bottom + 34;
  hoverS.set(inside ? 1 : 0);
  if (inside) {
    const nx = FORMA.clamp((e.clientX - cr.left) / cr.width, 0, 1);
    const ny = FORMA.clamp((e.clientY - cr.top) / cr.height, 0, 1);
    tiltY.set((nx - 0.5) * 9);
    tiltX.set((0.5 - ny) * 7);
    prGlare.style.background = 'radial-gradient(240px circle at ' + (nx * 100).toFixed(1) + '% ' + (ny * 100).toFixed(1) + '%, rgba(147, 197, 253, 0.22), transparent 68%)';
    prGlare.style.opacity = '1';
  } else {
    tiltX.set(0); tiltY.set(0);
    prGlare.style.opacity = '0';
  }
  if (dragging) {
    idle.markInput();
    const u = FORMA.clamp((e.clientX - cr.left) / cr.width, 0, 1);
    setCount(Math.round(u * 3));
  }
});
window.addEventListener('pointerup', () => { dragging = false; });

setCount(0);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.cycleSpeed) || 1.0;
  if (idle.idle && !dragging) {
    const cyc = (t * spd) % 5.6;
    const step = cyc < 1.1 ? 0 : (cyc < 2.2 ? 1 : (cyc < 3.3 ? 2 : (cyc < 5.0 ? 3 : 0)));
    if (step !== lastAuto) { lastAuto = step; setCount(step); }
  }
  const sv = FORMA.clamp(slotS.step(dt), -0.05, 1.05);
  slotTrack.style.transform = 'translateY(' + (-sv * 21).toFixed(2) + 'px)';

  const rx = tiltX.step(dt), ry = tiltY.step(dt);
  const hv = hoverS.step(dt), av = auraS.step(dt);
  prPill.style.transform = 'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateY(' + (-hv * 2).toFixed(2) + 'px)';

  const W = window.innerWidth || 640, H = window.innerHeight || 400;
  ctx.clearRect(0, 0, W, H);
  const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
  const gx = W * (0.4 + av * 0.18) + (ptrX - 0.5) * 32 * hv;
  const gy = H * 0.5 + (ptrY - 0.5) * 16 * hv;
  const a = isDark ? (0.07 + av * 0.16 + hv * 0.05) : 0.04;
  const grad = ctx.createRadialGradient(gx, gy, 0, gx, gy, 128 + hv * 18);
  grad.addColorStop(0, 'rgba(59, 130, 246, ' + a.toFixed(3) + ')');
  grad.addColorStop(0.55, 'rgba(56, 189, 248, ' + (a * 0.34).toFixed(3) + ')');
  grad.addColorStop(1, 'rgba(59, 130, 246, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);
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
    summaryZh: '浅色极简 6×3 集群节点网格，实时演绎副本 Pod 启动上线、电光蓝高亮波纹与容量满载状态。',
    summaryEn: 'Crisp light 6x3 cluster node grid animating replica pod boot-up, ring highlight and 100% capacity.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'pulseRate', labelZh: '巡检速率', labelEn: 'Pulse Rate', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1 },
      { key: 'accent', labelZh: '节点高亮色', labelEn: 'Node Blue', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<canvas class="k8s-bg" id="k8sCanvas"></canvas>
<div class="k8s-wrap" id="k8sWrap">
  <div class="k8s-card" id="k8sCard">
    <div class="k8s-head">
      <div class="k8s-brand">
        <span class="k8s-dot"></span>
        <span class="k8s-title">Cluster Nodes</span>
      </div>
      <span class="ready-pill mono" id="readyPill">17/18 Ready</span>
    </div>
    <div class="pod-grid" id="podGrid"></div>
    <div class="k8s-foot mono">
      <span id="k8sStatus">eu-west-1 · booting pod-11</span>
      <span id="k8sCap">94% capacity</span>
    </div>
  </div>
</div>
`,
    css: `
body { background: #f8f9fb; }
[data-theme="dark"] body, body[data-theme="dark"] { background: #050608; }
.k8s-bg {
  position: fixed; inset: 0; width: 100%; height: 100%;
  pointer-events: none; z-index: 0;
}
.k8s-wrap {
  position: relative; z-index: 2;
  width: min(414px, calc(100% - 32px));
  perspective: 900px;
}
.k8s-card {
  width: 100%;
  background: radial-gradient(ellipse 68% 52% at 86% 6%, color-mix(in srgb, var(--accent) 16%, transparent), transparent 64%), #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.09);
  border-radius: 22px;
  padding: 18px 20px 15px;
  box-shadow: 0 18px 46px rgba(15, 23, 42, 0.08), 0 2px 8px rgba(15, 23, 42, 0.035);
  display: flex; flex-direction: column; gap: 15px;
  will-change: transform;
  user-select: none;
}
[data-theme="dark"] .k8s-card {
  background: #0d121d;
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.56);
}
.k8s-head { display: flex; justify-content: space-between; align-items: center; }
.k8s-brand { display: flex; align-items: center; gap: 8px; }
.k8s-dot {
  width: 8px; height: 8px; border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 10px color-mix(in srgb, var(--accent) 60%, transparent);
}
.k8s-title { font-size: 14px; font-weight: 700; color: #0f172a; letter-spacing: -0.015em; }
[data-theme="dark"] .k8s-title { color: #f1f5f9; }
.ready-pill {
  font-size: 10.5px; font-weight: 700;
  padding: 4.5px 11px; border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 12%, #ffffff);
  color: #2563eb;
  border: 1px solid color-mix(in srgb, var(--accent) 28%, transparent);
}
[data-theme="dark"] .ready-pill {
  background: color-mix(in srgb, var(--accent) 20%, transparent);
  color: #93c5fd;
}
.pod-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 10px;
}
.pod {
  position: relative;
  height: 39px; border-radius: 10px;
  border: 1.25px solid color-mix(in srgb, var(--accent) 26%, rgba(148, 163, 184, 0.2));
  background: color-mix(in srgb, var(--accent) 11%, #ffffff);
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3.5px;
  cursor: pointer; padding: 0;
  will-change: transform, opacity;
  transition: background-color 220ms ease, border-color 220ms ease, box-shadow 240ms ease;
}
[data-theme="dark"] .pod { background: rgba(59, 130, 246, 0.12); }
.pod i {
  display: block; width: 13px; height: 2.6px; border-radius: 99px;
  background: color-mix(in srgb, var(--accent) 82%, #1d4ed8);
  transition: background-color 200ms ease, width 200ms ease;
}
.pod i:last-child { width: 9px; opacity: 0.65; }
.pod.booting {
  background: #f1f5f9;
  border-color: rgba(148, 163, 184, 0.34);
  border-style: dashed;
}
[data-theme="dark"] .pod.booting { background: rgba(148, 163, 184, 0.08); }
.pod.booting i { background: #94a3b8; opacity: 0.45; }
.pod.fresh, .pod.hovered {
  background: color-mix(in srgb, var(--accent) 20%, #ffffff);
  border-color: #2563eb;
  box-shadow: 0 0 0 2.5px color-mix(in srgb, var(--accent) 28%, transparent), 0 6px 16px color-mix(in srgb, var(--accent) 26%, transparent);
}
[data-theme="dark"] .pod.fresh, [data-theme="dark"] .pod.hovered {
  background: rgba(59, 130, 246, 0.28);
}
.pod.fresh i, .pod.hovered i { background: #1d4ed8; opacity: 1; }
[data-theme="dark"] .pod.fresh i, [data-theme="dark"] .pod.hovered i { background: #93c5fd; }
.k8s-foot {
  display: flex; justify-content: space-between; align-items: center;
  padding-top: 11px;
  border-top: 1px solid rgba(15, 23, 42, 0.07);
  font-size: 10px; color: #64748b;
}
[data-theme="dark"] .k8s-foot { border-top-color: rgba(255, 255, 255, 0.08); color: #94a3b8; }
`,
    js: `
const canvas = document.getElementById('k8sCanvas');
const ctx = canvas.getContext('2d');
const k8sCard = document.getElementById('k8sCard');
const grid = document.getElementById('podGrid');
const readyPill = document.getElementById('readyPill');
const k8sStatus = document.getElementById('k8sStatus');
const k8sCap = document.getElementById('k8sCap');

const TOTAL = 18;
const pods = [];
const scaleS = [];
let bootingIdx = 10;
let isBooting = true;
let freshIdx = -1;
let hoveredIdx = -1;
let ripple = { active: false, x: 0.5, y: 0.5, r: 0, a: 0 };

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
  canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function fireRipple(el) {
  const r = el.getBoundingClientRect();
  ripple = { active: true, x: r.left + r.width * 0.5, y: r.top + r.height * 0.5, r: 12, a: 0.36 };
}

for (let i = 0; i < TOTAL; i++) {
  const el = document.createElement('button');
  el.type = 'button';
  el.className = 'pod';
  el.innerHTML = '<i></i><i></i>';
  el.addEventListener('pointerenter', () => {
    hoveredIdx = i;
    scaleS[i].impulse(1.8);
    syncVisuals();
  });
  el.addEventListener('pointerleave', () => {
    if (hoveredIdx === i) { hoveredIdx = -1; syncVisuals(); }
  });
  el.addEventListener('pointerdown', () => {
    idle.markInput();
    bootingIdx = i;
    isBooting = false;
    freshIdx = i;
    hoveredIdx = i;
    scaleS[i].impulse(3.6);
    fireRipple(el);
    syncVisuals();
  });
  grid.appendChild(el);
  pods.push(el);
  scaleS.push(new FORMA.Spring(1, { stiffness: 320, damping: 18 }));
}

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 3000);

const tiltX = new FORMA.Spring(0, { stiffness: 190, damping: 24 });
const tiltY = new FORMA.Spring(0, { stiffness: 190, damping: 24 });
const hoverS = new FORMA.Spring(0, { stiffness: 180, damping: 22 });

let lastPhase = -1;
let dragging = false;
let ptrX = 0.5, ptrY = 0.5;

function syncVisuals() {
  const ready = isBooting ? TOTAL - 1 : TOTAL;
  readyPill.textContent = ready + '/' + TOTAL + ' Ready';
  k8sCap.textContent = Math.round((ready / TOTAL) * 100) + '% capacity';
  if (hoveredIdx >= 0) {
    const ms = 12 + ((hoveredIdx * 7) % 14);
    k8sStatus.textContent = 'pod-' + String(hoveredIdx + 1).padStart(2, '0') + ' · healthy · ' + ms + 'ms';
  } else {
    k8sStatus.textContent = isBooting
      ? ('eu-west-1 · booting pod-' + String(bootingIdx + 1).padStart(2, '0'))
      : 'eu-west-1 · replica scaled';
  }
  pods.forEach((el, i) => {
    el.classList.toggle('booting', isBooting && i === bootingIdx);
    el.classList.toggle('fresh', !isBooting && i === freshIdx);
    el.classList.toggle('hovered', i === hoveredIdx);
  });
}

k8sCard.addEventListener('pointerdown', () => { dragging = true; });
window.addEventListener('pointerup', () => { dragging = false; });
window.addEventListener('pointermove', (e) => {
  const W = window.innerWidth || 640, H = window.innerHeight || 400;
  ptrX = FORMA.clamp(e.clientX / W, 0, 1);
  ptrY = FORMA.clamp(e.clientY / H, 0, 1);
  const cr = k8sCard.getBoundingClientRect();
  const inside = e.clientX >= cr.left - 28 && e.clientX <= cr.right + 28 && e.clientY >= cr.top - 28 && e.clientY <= cr.bottom + 28;
  hoverS.set(inside ? 1 : 0);
  if (inside) {
    const nx = FORMA.clamp((e.clientX - cr.left) / cr.width, 0, 1);
    const ny = FORMA.clamp((e.clientY - cr.top) / cr.height, 0, 1);
    tiltY.set((nx - 0.5) * 7);
    tiltX.set((0.5 - ny) * 5.5);
    // Find nearest pod tile when dragging or hovering inside grid
    const gr = grid.getBoundingClientRect();
    if (e.clientX >= gr.left && e.clientX <= gr.right && e.clientY >= gr.top && e.clientY <= gr.bottom) {
      const col = FORMA.clamp(Math.floor(((e.clientX - gr.left) / gr.width) * 6), 0, 5);
      const row = FORMA.clamp(Math.floor(((e.clientY - gr.top) / gr.height) * 3), 0, 2);
      const idx = row * 6 + col;
      if (idx !== hoveredIdx) {
        hoveredIdx = idx;
        if (dragging) { freshIdx = idx; isBooting = false; fireRipple(pods[idx]); }
        scaleS[idx].impulse(2.2);
        syncVisuals();
      }
    }
  } else {
    tiltX.set(0); tiltY.set(0);
    if (hoveredIdx >= 0) { hoveredIdx = -1; syncVisuals(); }
  }
});

syncVisuals();

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const rate = Number(params.pulseRate) || 1.0;

  if (idle.idle && !dragging) {
    const cyc = (t * rate) % 4.6;
    const phase = cyc < 1.1 ? 0 : 1;
    if (phase !== lastPhase) {
      lastPhase = phase;
      if (phase === 0) {
        bootingIdx = 10;
        isBooting = true;
        freshIdx = -1;
      } else {
        isBooting = false;
        freshIdx = bootingIdx;
        scaleS[bootingIdx].impulse(3.4);
        fireRipple(pods[bootingIdx]);
      }
      syncVisuals();
    }
  }

  pods.forEach((el, i) => {
    const sc = scaleS[i].step(dt);
    if (isBooting && i === bootingIdx) {
      el.style.opacity = (0.42 + 0.35 * Math.sin(t * 7.5)).toFixed(3);
      el.style.transform = 'scale(0.94)';
    } else {
      const wave = 0.88 + 0.12 * Math.sin(t * 2.4 * rate + i * 0.42);
      el.style.opacity = (i === freshIdx || i === hoveredIdx ? 1 : wave).toFixed(3);
      el.style.transform = 'scale(' + sc.toFixed(3) + ')';
    }
  });

  const rx = tiltX.step(dt), ry = tiltY.step(dt), hv = hoverS.step(dt);
  k8sCard.style.transform = 'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateY(' + (-hv * 2).toFixed(2) + 'px)';

  const W = window.innerWidth || 640, H = window.innerHeight || 400;
  ctx.clearRect(0, 0, W, H);
  const gx = W * 0.56 + (ptrX - 0.5) * 34 * hv;
  const gy = H * 0.46 + (ptrY - 0.5) * 24 * hv;
  const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, 145);
  g.addColorStop(0, 'rgba(59, 130, 246, ' + (0.032 + hv * 0.025).toFixed(3) + ')');
  g.addColorStop(1, 'rgba(59, 130, 246, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  if (ripple.active) {
    ripple.r += dt * 190;
    ripple.a = Math.max(0, ripple.a - dt * 0.55);
    if (ripple.a <= 0.005) ripple.active = false;
    else {
      ctx.beginPath();
      ctx.arc(ripple.x, ripple.y, ripple.r, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(59, 130, 246, ' + ripple.a.toFixed(3) + ')';
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }
  }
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
    summaryZh: '暗黑悬浮日志级别分段栏（All / Info / Warn / Error）伴随电光蓝滑动胶囊与双行实时日志流平滑切换。',
    summaryEn: 'Dark floating All / Info / Warn / Error filter pill with glowing sliding indicator and crisp log stream.',
    tags: ['暗黑质感', '暗色模式', '微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'cycleSpeed', labelZh: '筛选轮播', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '激活光色', labelEn: 'Active Blue', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<canvas class="log-bg" id="logCanvas"></canvas>
<div class="log-stack" id="logStack">
  <div class="log-bar-wrap">
    <div class="log-bar" id="logBar">
      <div class="lv-slider" id="lvSlider"></div>
      <button class="lv-btn active" data-i="0" data-lv="ALL" type="button"><i class="d all"></i><span>All</span><em class="cnt mono">128</em></button>
      <button class="lv-btn" data-i="1" data-lv="INFO" type="button"><i class="d info"></i><span>Info</span><em class="cnt mono">42</em></button>
      <button class="lv-btn" data-i="2" data-lv="WARN" type="button"><i class="d warn"></i><span>Warn</span><em class="cnt mono">19</em></button>
      <button class="lv-btn" data-i="3" data-lv="ERROR" type="button"><i class="d err"></i><span>Error</span><em class="cnt mono">7</em></button>
    </div>
  </div>
  <div class="log-box mono" id="logBox">
    <div class="l-row" id="row0"></div>
    <div class="l-row" id="row1"></div>
  </div>
</div>
`,
    css: `
body { background: #040507; }
[data-theme="light"] body, body[data-theme="light"] { background: #f8f9fb; }
.log-bg {
  position: fixed; inset: 0; width: 100%; height: 100%;
  pointer-events: none; z-index: 0;
}
.log-stack {
  position: relative; z-index: 2;
  width: min(468px, calc(100% - 32px));
  display: flex; flex-direction: column; gap: 12px;
  perspective: 900px;
  user-select: none;
}
.log-bar-wrap { position: relative; }
.log-bar {
  position: relative;
  display: grid; grid-template-columns: repeat(4, 1fr);
  padding: 5.5px; border-radius: 17px;
  background: linear-gradient(180deg, rgba(16, 22, 35, 0.96), rgba(9, 13, 21, 0.98));
  border: 1px solid rgba(148, 188, 255, 0.15);
  box-shadow: 0 18px 46px rgba(0, 0, 0, 0.62), inset 0 1px 0 rgba(255, 255, 255, 0.06);
  cursor: pointer;
}
[data-theme="light"] .log-bar {
  background: #ffffff; border-color: rgba(15, 23, 42, 0.09);
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.08);
}
.lv-slider {
  position: absolute; top: 5.5px; left: 5.5px;
  width: calc((100% - 11px) / 4); height: calc(100% - 11px);
  border-radius: 11px;
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 56%, rgba(30, 58, 138, 0.55)), color-mix(in srgb, var(--accent) 30%, rgba(15, 23, 42, 0.72)));
  border: 1px solid color-mix(in srgb, var(--accent) 78%, #bae6fd);
  box-shadow: 0 0 24px color-mix(in srgb, var(--accent) 54%, transparent), inset 0 1px 0 rgba(224, 242, 254, 0.25);
  will-change: transform;
}
[data-theme="light"] .lv-slider {
  background: color-mix(in srgb, var(--accent) 14%, #ffffff);
  box-shadow: 0 2px 10px color-mix(in srgb, var(--accent) 20%, transparent);
}
.lv-btn {
  position: relative; z-index: 1;
  height: 36px; border: 0; background: transparent;
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  font-size: 12px; font-weight: 600; color: #64748b;
  cursor: pointer; transition: color 200ms ease;
}
.lv-btn.active { color: #f8fafc; }
[data-theme="light"] .lv-btn.active { color: #0f172a; }
.lv-btn .d { width: 5.5px; height: 5.5px; border-radius: 50%; background: currentColor; opacity: 0.55; }
.lv-btn.active .d { opacity: 1; background: #93c5fd; box-shadow: 0 0 10px #60a5fa; }
.lv-btn .cnt {
  font-style: normal; font-size: 10px; font-weight: 700;
  padding: 1.5px 6px; border-radius: 6px;
  background: rgba(148, 163, 184, 0.14); color: #94a3b8;
}
.lv-btn.active .cnt { background: rgba(255, 255, 255, 0.2); color: #e0f2fe; }
[data-theme="light"] .lv-btn.active .cnt { background: color-mix(in srgb, var(--accent) 18%, transparent); color: var(--accent); }
.log-box {
  background: linear-gradient(180deg, rgba(14, 20, 32, 0.96), rgba(9, 13, 21, 0.98));
  border: 1px solid rgba(148, 188, 255, 0.14);
  border-radius: 17px;
  padding: 10px 11px;
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.64), inset 0 1px 0 rgba(255, 255, 255, 0.05);
  display: flex; flex-direction: column; gap: 8px;
  color: #e2e8f0;
  cursor: pointer;
}
[data-theme="light"] .log-box {
  background: #ffffff; border-color: rgba(15, 23, 42, 0.09);
  box-shadow: 0 14px 36px rgba(15, 23, 42, 0.07); color: #0f172a;
}
.l-row {
  display: flex; align-items: center; gap: 9px;
  padding: 10px 11px; border-radius: 11px;
  background: rgba(255, 255, 255, 0.032);
  border: 1px solid rgba(148, 188, 255, 0.09);
  font-size: 11.5px;
  will-change: transform, opacity;
}
[data-theme="light"] .l-row { background: #f8fafc; border-color: rgba(15, 23, 42, 0.06); }
.l-rail { width: 2.5px; height: 20px; border-radius: 99px; flex-shrink: 0; }
.l-rail.info { background: #38bdf8; box-shadow: 0 0 9px #38bdf8; }
.l-rail.warn { background: #93c5fd; box-shadow: 0 0 9px #60a5fa; }
.l-rail.err { background: #f87171; box-shadow: 0 0 9px #f87171; }
.ts { color: #64748b; font-size: 10.5px; flex-shrink: 0; }
.b { font-size: 9.5px; font-weight: 800; padding: 2.5px 6.5px; border-radius: 5.5px; flex-shrink: 0; letter-spacing: 0.04em; }
.b.info { background: rgba(56, 189, 248, 0.18); color: #7dd3fc; }
.b.warn { background: rgba(147, 197, 253, 0.18); color: #bfdbfe; }
.b.err { background: rgba(248, 113, 113, 0.2); color: #fca5a5; }
.lm { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 500; }
.lat {
  font-size: 10px; font-weight: 700; color: #60a5fa;
  padding: 2.5px 7px; border-radius: 6px;
  background: rgba(59, 130, 246, 0.14);
  border: 1px solid rgba(96, 165, 250, 0.24);
  flex-shrink: 0;
}
`,
    js: `
const canvas = document.getElementById('logCanvas');
const ctx = canvas.getContext('2d');
const logStack = document.getElementById('logStack');
const logBar = document.getElementById('logBar');
const logData = {
  ALL: [
    { ts: '14:02:18.94', lv: 'info', tag: 'INFO', msg: 'Worker pool hydrated · 128 tasks', ms: '12ms' },
    { ts: '14:02:19.11', lv: 'warn', tag: 'WARN', msg: 'Cache near cap · 84% allocated', ms: '4ms' },
  ],
  INFO: [
    { ts: '14:02:19.52', lv: 'info', tag: 'INFO', msg: 'Stream synced · shard-04 ready', ms: '8ms' },
    { ts: '14:02:19.85', lv: 'info', tag: 'INFO', msg: 'Checkpoint verified · 42 events', ms: '3ms' },
  ],
  WARN: [
    { ts: '14:02:20.40', lv: 'warn', tag: 'WARN', msg: 'Retry backoff · socket pool 3/4', ms: '140ms' },
    { ts: '14:02:20.53', lv: 'warn', tag: 'WARN', msg: 'Queue depth high · 19 pending', ms: '62ms' },
  ],
  ERROR: [
    { ts: '14:02:21.02', lv: 'err', tag: 'ERR', msg: 'Handshake timeout · edge-us-2', ms: '504ms' },
    { ts: '14:02:21.44', lv: 'err', tag: 'ERR', msg: 'Checksum mismatch · block #7', ms: '18ms' },
  ],
};
const levels = ['ALL', 'INFO', 'WARN', 'ERROR'];
const btns = Array.from(document.querySelectorAll('.lv-btn'));
const lvSlider = document.getElementById('lvSlider');
const rowEls = [document.getElementById('row0'), document.getElementById('row1')];

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 3000);

const xS = new FORMA.Spring(0, { stiffness: 250, damping: 23 });
const fadeS = new FORMA.Spring(1, { stiffness: 240, damping: 24 });
const hoverS = new FORMA.Spring(0, { stiffness: 180, damping: 22 });

let sel = 0;
let lastAuto = -1;
let dragging = false;
let ptrX = 0.5, ptrY = 0.5;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
  canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function renderRows(lv) {
  const items = logData[lv] || logData.ALL;
  items.forEach((it, idx) => {
    rowEls[idx].innerHTML =
      '<span class="l-rail ' + it.lv + '"></span>' +
      '<span class="ts">' + it.ts + '</span>' +
      '<span class="b ' + it.lv + '">' + it.tag + '</span>' +
      '<span class="lm">' + it.msg + '</span>' +
      '<span class="lat">' + it.ms + '</span>';
  });
}

function setLevel(idx) {
  const next = ((idx % 4) + 4) % 4;
  if (next === sel && rowEls[0].innerHTML) return;
  sel = next;
  btns.forEach((b, i) => b.classList.toggle('active', i === sel));
  xS.set(sel);
  fadeS.snap(0.28);
  fadeS.set(1);
  renderRows(levels[sel]);
}

btns.forEach((b) => b.addEventListener('pointerdown', (e) => {
  e.stopPropagation();
  idle.markInput();
  dragging = true;
  setLevel(Number(b.dataset.i));
}));
document.getElementById('logBox').addEventListener('pointerdown', () => {
  idle.markInput();
  dragging = true;
  setLevel(sel + 1);
});

window.addEventListener('pointermove', (e) => {
  const W = window.innerWidth || 640, H = window.innerHeight || 400;
  ptrX = FORMA.clamp(e.clientX / W, 0, 1);
  ptrY = FORMA.clamp(e.clientY / H, 0, 1);
  const cr = logStack.getBoundingClientRect();
  const inside = e.clientX >= cr.left - 30 && e.clientX <= cr.right + 30 && e.clientY >= cr.top - 30 && e.clientY <= cr.bottom + 30;
  hoverS.set(inside ? 1 : 0);
  if (dragging) {
    idle.markInput();
    const br = logBar.getBoundingClientRect();
    const idx = FORMA.clamp(Math.floor(((e.clientX - br.left) / br.width) * 4), 0, 3);
    setLevel(idx);
  }
});
window.addEventListener('pointerup', () => { dragging = false; });

setLevel(0);
xS.snap(0);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.cycleSpeed) || 1.0;
  if (idle.idle && !dragging) {
    const cyc = (t * spd) % 4.8;
    const step = cyc < 1.15 ? 0 : (cyc < 2.35 ? 1 : (cyc < 3.55 ? 2 : 3));
    if (step !== lastAuto) { lastAuto = step; setLevel(step); }
  }
  const pos = xS.step(dt);
  lvSlider.style.transform = 'translateX(' + (pos * 100).toFixed(2) + '%)';
  const fv = FORMA.clamp(fadeS.step(dt), 0, 1);
  rowEls.forEach((r, i) => {
    r.style.opacity = fv.toFixed(3);
    r.style.transform = 'translateY(' + ((1 - fv) * (6 + i * 3)).toFixed(2) + 'px)';
  });

  const hv = hoverS.step(dt);
  const W = window.innerWidth || 640, H = window.innerHeight || 400;
  ctx.clearRect(0, 0, W, H);
  const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
  const br = logBar.getBoundingClientRect();
  const gx = br.left + ((pos + 0.5) / 4) * br.width;
  const gy = br.top + br.height * 0.5;
  const a = isDark ? (0.24 + hv * 0.05) : 0.05;
  const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, 118 + hv * 16);
  g.addColorStop(0, 'rgba(59, 130, 246, ' + a.toFixed(3) + ')');
  g.addColorStop(0.55, 'rgba(56, 189, 248, ' + (a * 0.34).toFixed(3) + ')');
  g.addColorStop(1, 'rgba(59, 130, 246, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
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
    summaryZh: '纯白极简版本号胶囊内嵌三枚可点选滚轮数字块，步进或进位时触发纵轴弹簧滚动与冰蓝高亮环。',
    summaryEn: 'Minimalist white semver capsule with three tappable rolling digit tiles and crisp blue bump highlight.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '数字弹力', labelEn: 'Digit Spring', type: 'range', defaultValue: 260, min: 140, max: 460, step: 20 },
      { key: 'accent', labelZh: '步进高亮色', labelEn: 'Bump Accent', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<canvas class="sv-bg" id="svCanvas"></canvas>
<div class="sv-wrap" id="svWrap">
  <div class="sv-pill" id="svPill">
    <span class="sv-v mono">v</span>
    <button class="dig-tile" id="tMaj" data-k="maj" type="button" aria-label="Bump major">
      <span class="dig-win mono"><span class="dig-reel" id="rMaj"></span></span>
    </button>
    <span class="dot mono">.</span>
    <button class="dig-tile" id="tMin" data-k="min" type="button" aria-label="Bump minor">
      <span class="dig-win mono"><span class="dig-reel" id="rMin"></span></span>
    </button>
    <span class="dot mono">.</span>
    <button class="dig-tile" id="tPat" data-k="pat" type="button" aria-label="Bump patch">
      <span class="dig-win mono"><span class="dig-reel" id="rPat"></span></span>
    </button>
  </div>
</div>
`,
    css: `
body { background: #ffffff; }
[data-theme="dark"] body, body[data-theme="dark"] { background: #050608; }
.sv-bg {
  position: fixed; inset: 0; width: 100%; height: 100%;
  pointer-events: none; z-index: 0;
}
.sv-wrap {
  position: relative; z-index: 2;
  perspective: 800px;
  user-select: none;
}
.sv-pill {
  display: inline-flex; align-items: center; gap: 10px;
  padding: 13px 22px 13px 28px;
  border-radius: 999px;
  background: #ffffff;
  border: 1.5px solid rgba(15, 23, 42, 0.09);
  box-shadow: 0 18px 46px rgba(15, 23, 42, 0.085), 0 3px 8px rgba(15, 23, 42, 0.035);
  cursor: pointer;
  will-change: transform;
  transition: border-color 240ms ease, box-shadow 260ms ease;
}
.sv-pill.bumping {
  border-color: color-mix(in srgb, var(--accent) 62%, #38bdf8);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 14%, transparent), 0 18px 44px color-mix(in srgb, var(--accent) 22%, rgba(15, 23, 42, 0.08));
}
[data-theme="dark"] .sv-pill {
  background: #0f1420;
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55);
}
.sv-v {
  font-size: 18px; font-weight: 700; color: #64748b;
  margin-right: 4px;
}
.dot {
  font-size: 20px; font-weight: 700; color: #94a3b8;
  margin: 0 1px; transform: translateY(5px);
}
.dig-tile {
  position: relative;
  width: 64px; height: 60px;
  border-radius: 16px;
  border: 1.25px solid rgba(15, 23, 42, 0.09);
  background: #f8fafc;
  color: #0f172a;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; padding: 0;
  transition: border-color 220ms ease, background-color 220ms ease, color 220ms ease, box-shadow 240ms ease, transform 120ms ease;
}
[data-theme="dark"] .dig-tile {
  background: rgba(255, 255, 255, 0.05);
  border-color: rgba(255, 255, 255, 0.12);
  color: #f8fafc;
}
.dig-tile:active { transform: scale(0.94); }
.dig-tile.lit {
  background: color-mix(in srgb, var(--accent) 11%, #ffffff);
  border-color: color-mix(in srgb, var(--accent) 78%, #38bdf8);
  color: #2563eb;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 18%, transparent), 0 6px 16px color-mix(in srgb, var(--accent) 22%, transparent);
}
[data-theme="dark"] .dig-tile.lit {
  background: rgba(59, 130, 246, 0.2);
  color: #93c5fd;
}
.dig-win {
  position: relative;
  height: 36px; width: 100%; overflow: hidden;
  display: block;
  font-size: 25px; font-weight: 700; letter-spacing: -0.02em;
  -webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 18%, #000 82%, transparent 100%);
  mask-image: linear-gradient(180deg, transparent 0%, #000 18%, #000 82%, transparent 100%);
}
.dig-reel {
  display: flex; flex-direction: column; align-items: center;
  will-change: transform;
}
.dig-reel span {
  height: 36px; line-height: 36px;
  display: block;
}
`,
    js: `
const canvas = document.getElementById('svCanvas');
const ctx = canvas.getContext('2d');
const svPill = document.getElementById('svPill');
const tMaj = document.getElementById('tMaj');
const tMin = document.getElementById('tMin');
const tPat = document.getElementById('tPat');
const reels = [document.getElementById('rMaj'), document.getElementById('rMin'), document.getElementById('rPat')];
const tiles = [tMaj, tMin, tPat];

reels.forEach((r) => {
  let html = '';
  for (let i = 0; i < 10; i++) html += '<span>' + i + '</span>';
  r.innerHTML = html;
});

let params = Object.assign({}, FORMA.params);
const sp = [
  new FORMA.Spring(2, { stiffness: Number(params.stiffness) || 260, damping: 22 }),
  new FORMA.Spring(4, { stiffness: Number(params.stiffness) || 260, damping: 22 }),
  new FORMA.Spring(8, { stiffness: Number(params.stiffness) || 260, damping: 22 }),
];
const hoverS = new FORMA.Spring(0, { stiffness: 180, damping: 22 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  const k = Number(params.stiffness) || 260;
  sp.forEach((s) => { s.stiffness = k; });
});

const idle = FORMA.createIdleController(stage, 3000);
let vals = [2, 4, 8];
const litTimers = [0, 0, 0];
let dragging = false;
let ptrX = 0.5, ptrY = 0.5;
let lastDragStep = -1;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
  canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function setVersion(a, b, c, litMask) {
  vals = [a, b, c];
  sp[0].set(a); sp[1].set(b); sp[2].set(c);
  for (let i = 0; i < 3; i++) {
    if (litMask[i]) litTimers[i] = 1.05;
  }
}

function bump(kind) {
  let [a, b, c] = vals;
  if (kind === 'maj') {
    a = a >= 9 ? 1 : a + 1; b = 0; c = 0;
    setVersion(a, b, c, [1, 1, 1]);
  } else if (kind === 'min') {
    b = b >= 9 ? 0 : b + 1; c = 0;
    setVersion(a, b, c, [0, 1, 1]);
  } else {
    if (c >= 9) { c = 0; b = b >= 9 ? 0 : b + 1; setVersion(a, b, c, [0, 1, 1]); }
    else { c += 1; setVersion(a, b, c, [0, 0, 1]); }
  }
}

tiles.forEach((b) => b.addEventListener('pointerdown', (e) => {
  e.stopPropagation();
  idle.markInput();
  dragging = true;
  bump(b.dataset.k);
}));
svPill.addEventListener('pointerdown', () => {
  idle.markInput();
  dragging = true;
  bump('pat');
});

window.addEventListener('pointermove', (e) => {
  const W = window.innerWidth || 640, H = window.innerHeight || 400;
  ptrX = FORMA.clamp(e.clientX / W, 0, 1);
  ptrY = FORMA.clamp(e.clientY / H, 0, 1);
  const cr = svPill.getBoundingClientRect();
  const inside = e.clientX >= cr.left - 34 && e.clientX <= cr.right + 34 && e.clientY >= cr.top - 34 && e.clientY <= cr.bottom + 34;
  hoverS.set(inside ? 1 : 0);
  if (dragging) {
    idle.markInput();
    const u = FORMA.clamp((e.clientX - cr.left) / cr.width, 0, 1);
    const step = Math.round(u * 6);
    if (step !== lastDragStep) {
      lastDragStep = step;
      setVersion(2, 4 + Math.floor(step / 3), (8 + step) % 10, [0, 1, 1]);
    }
  }
});
window.addEventListener('pointerup', () => { dragging = false; lastDragStep = -1; });

let lastPhase = -1;
FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle && !dragging) {
    const cyc = t % 4.8;
    const phase = cyc < 1.05 ? 0 : (cyc < 2.25 ? 1 : (cyc < 3.5 ? 2 : 3));
    if (phase !== lastPhase) {
      lastPhase = phase;
      if (phase === 0) { vals = [2, 4, 8]; sp[0].set(2); sp[1].set(4); sp[2].set(8); }
      else if (phase === 1) setVersion(2, 5, 0, [0, 1, 1]);
      else if (phase === 2) setVersion(2, 6, 0, [0, 1, 1]);
      else setVersion(3, 0, 0, [1, 1, 1]);
    }
  }

  let anyLit = false;
  for (let i = 0; i < 3; i++) {
    if (litTimers[i] > 0) { litTimers[i] = Math.max(0, litTimers[i] - dt); anyLit = true; }
    tiles[i].classList.toggle('lit', litTimers[i] > 0);
    const v = sp[i].step(dt);
    reels[i].style.transform = 'translateY(' + (-v * 36).toFixed(2) + 'px)';
  }
  const hv = hoverS.step(dt);
  svPill.classList.toggle('bumping', anyLit || hv > 0.3);
  svPill.style.transform = 'translateY(' + (-hv * 2.5).toFixed(2) + 'px) scale(' + (1 + hv * 0.015).toFixed(4) + ')';

  const W = window.innerWidth || 640, H = window.innerHeight || 400;
  ctx.clearRect(0, 0, W, H);
  const glowA = (anyLit ? 0.07 : 0.01) + hv * 0.04;
  if (glowA > 0.005) {
    const gx = W * 0.5 + (ptrX - 0.5) * 28 * hv;
    const gy = H * 0.5;
    const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, 130);
    g.addColorStop(0, 'rgba(56, 189, 248, ' + glowA.toFixed(3) + ')');
    g.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }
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
    summaryZh: '暗黑悬浮四节点切换胶囊（SFO / FRA / NRT / SIN），电光蓝滑块无缝穿梭并实时跳动 ms 延迟。',
    summaryEn: 'Sleek dark SFO / FRA / NRT / SIN segmented bar with glowing cobalt sliding pill and live ping ms.',
    tags: ['暗黑质感', '暗色模式', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'jitter', labelZh: '延迟抖动', labelEn: 'Ping Jitter', type: 'range', defaultValue: 2, min: 0, max: 8, step: 1 },
      { key: 'accent', labelZh: '节点光色', labelEn: 'Node Blue', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<canvas class="edge-canvas" id="edgeCanvas"></canvas>
<div class="edge-wrap" id="edgeWrap">
  <div class="edge-pills" id="edgePills">
    <div class="edge-bg" id="edgeBg"></div>
    <button class="e-btn active" data-i="0" type="button"><span class="e-code mono">SFO</span><span class="e-ms mono"><i class="ed"></i><em id="ms0">24ms</em></span></button>
    <button class="e-btn" data-i="1" type="button"><span class="e-code mono">FRA</span><span class="e-ms mono"><i class="ed"></i><em id="ms1">34ms</em></span></button>
    <button class="e-btn" data-i="2" type="button"><span class="e-code mono">NRT</span><span class="e-ms mono"><i class="ed"></i><em id="ms2">13ms</em></span></button>
    <button class="e-btn" data-i="3" type="button"><span class="e-code mono">SIN</span><span class="e-ms mono"><i class="ed"></i><em id="ms3">18ms</em></span></button>
  </div>
</div>
`,
    css: `
body { background: #050608; }
[data-theme="light"] body, body[data-theme="light"] { background: #f8f9fb; }
.edge-canvas {
  position: fixed; inset: 0; width: 100%; height: 100%;
  pointer-events: none; z-index: 0;
}
.edge-wrap {
  position: relative; z-index: 2;
  width: min(444px, calc(100% - 32px));
  perspective: 840px;
  user-select: none;
}
.edge-pills {
  position: relative;
  display: grid; grid-template-columns: repeat(4, 1fr);
  padding: 6px; border-radius: 20px;
  background: linear-gradient(180deg, rgba(16, 22, 35, 0.96), rgba(9, 13, 21, 0.98));
  border: 1px solid rgba(148, 188, 255, 0.16);
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.68), inset 0 1px 0 rgba(255, 255, 255, 0.07);
  will-change: transform;
}
[data-theme="light"] .edge-pills {
  background: #ffffff; border-color: rgba(15, 23, 42, 0.09);
  box-shadow: 0 14px 36px rgba(15, 23, 42, 0.09);
}
.edge-bg {
  position: absolute; top: 6px; left: 6px;
  width: calc((100% - 12px) / 4); height: calc(100% - 12px);
  border-radius: 14px;
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 95%, #60a5fa), color-mix(in srgb, var(--accent) 82%, #1d4ed8));
  border: 1px solid rgba(191, 219, 254, 0.52);
  box-shadow: 0 8px 28px color-mix(in srgb, var(--accent) 65%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.36);
  will-change: transform;
}
.e-btn {
  position: relative; z-index: 1;
  height: 58px; border: 0; background: transparent; cursor: pointer;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 5px;
}
.e-code {
  font-size: 13px; font-weight: 700; letter-spacing: 0.06em;
  color: #64748b; transition: color 200ms ease;
}
.e-ms {
  display: inline-flex; align-items: center; gap: 4.5px;
  font-size: 10px; font-weight: 600; color: #475569;
  transition: color 200ms ease;
}
.e-ms em { font-style: normal; }
.ed {
  width: 5px; height: 5px; border-radius: 50%;
  background: #475569; transition: background-color 200ms ease, box-shadow 200ms ease;
}
.e-btn.active .e-code { color: #ffffff; }
.e-btn.active .e-ms { color: #e0f2fe; }
.e-btn.active .ed { background: #ffffff; box-shadow: 0 0 9px #ffffff; }
`,
    js: `
const canvas = document.getElementById('edgeCanvas');
const ctx = canvas.getContext('2d');
const edgePills = document.getElementById('edgePills');
const baseMs = [24, 34, 13, 18];
const btns = Array.from(document.querySelectorAll('.e-btn'));
const msEls = [0, 1, 2, 3].map((i) => document.getElementById('ms' + i));
const edgeBg = document.getElementById('edgeBg');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 3000);

const xS = new FORMA.Spring(0, { stiffness: 260, damping: 22 });
const hoverS = new FORMA.Spring(0, { stiffness: 180, damping: 22 });
const tiltY = new FORMA.Spring(0, { stiffness: 190, damping: 24 });

let sel = 0;
let lastAuto = -1;
let dragging = false;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
  canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function pick(i) {
  sel = ((i % 4) + 4) % 4;
  btns.forEach((b, idx) => b.classList.toggle('active', idx === sel));
  xS.set(sel);
}

btns.forEach((b) => b.addEventListener('pointerdown', (e) => {
  e.stopPropagation();
  idle.markInput();
  dragging = true;
  pick(Number(b.dataset.i));
}));

window.addEventListener('pointermove', (e) => {
  const cr = edgePills.getBoundingClientRect();
  const inside = e.clientX >= cr.left - 34 && e.clientX <= cr.right + 34 && e.clientY >= cr.top - 34 && e.clientY <= cr.bottom + 34;
  hoverS.set(inside ? 1 : 0);
  if (inside) {
    const nx = FORMA.clamp((e.clientX - cr.left) / cr.width, 0, 1);
    tiltY.set((nx - 0.5) * 8);
  } else {
    tiltY.set(0);
  }
  if (dragging) {
    idle.markInput();
    const idx = FORMA.clamp(Math.floor(((e.clientX - cr.left) / cr.width) * 4), 0, 3);
    pick(idx);
  }
});
window.addEventListener('pointerup', () => { dragging = false; });

pick(0);
xS.snap(0);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const jit = Number(params.jitter) || 0;
  if (idle.idle && !dragging) {
    const cyc = t % 4.6;
    const step = cyc < 1.1 ? 0 : (cyc < 2.25 ? 1 : (cyc < 3.45 ? 2 : 3));
    if (step !== lastAuto) { lastAuto = step; pick(step); }
  }
  const pos = xS.step(dt);
  const stretch = Math.min(0.14, Math.abs(xS.velocity) * 0.012);
  edgeBg.style.transform = 'translateX(' + (pos * 100).toFixed(2) + '%) scaleX(' + (1 + stretch).toFixed(3) + ') scaleY(' + (1 - stretch * 0.45).toFixed(3) + ')';

  const hv = hoverS.step(dt), ry = tiltY.step(dt);
  edgePills.style.transform = 'rotateY(' + ry.toFixed(2) + 'deg) translateY(' + (-hv * 2).toFixed(2) + 'px)';

  for (let i = 0; i < 4; i++) {
    const val = Math.max(4, Math.round(baseMs[i] + Math.sin(t * 2.4 + i * 1.7) * jit));
    msEls[i].textContent = val + 'ms';
  }

  const W = window.innerWidth || 640, H = window.innerHeight || 400;
  ctx.clearRect(0, 0, W, H);
  const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
  const cr = edgePills.getBoundingClientRect();
  const gx = cr.left + ((pos + 0.5) / 4) * cr.width;
  const gy = cr.top + cr.height * 0.5;
  const a = isDark ? (0.28 + hv * 0.05) : 0.06;
  const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, 114 + hv * 14);
  g.addColorStop(0, 'rgba(59, 130, 246, ' + a.toFixed(3) + ')');
  g.addColorStop(0.5, 'rgba(56, 189, 248, ' + (a * 0.36).toFixed(3) + ')');
  g.addColorStop(1, 'rgba(59, 130, 246, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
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
    summaryZh: '极简纯白 Git 提交历史卡，左侧精炼纵向 SVG 贝塞尔分支轨道动态合入 main 主干并点亮 Merged 徽章。',
    summaryEn: 'Crisp white Git commit graph card animating a vertical Bezier feature rail merging cleanly into main.',
    tags: ['微交互', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'speed', labelZh: '合并速率', labelEn: 'Merge Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '分支主色', labelEn: 'Branch Blue', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<canvas class="git-bg" id="gitCanvas"></canvas>
<div class="git-wrap" id="gitWrap">
  <div class="git-card" id="gitCard">
    <div class="git-head">
      <div class="git-br mono">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>
        <span class="br-feat">feat/ui-motion</span>
        <span class="br-arr">→</span>
        <span class="br-main">main</span>
      </div>
      <span class="git-st mono" id="gitSt">● Open</span>
    </div>
    <div class="git-body">
      <svg class="rail-svg" width="56" height="142" viewBox="0 0 56 142">
        <line x1="18" y1="18" x2="18" y2="124" stroke="rgba(148,163,184,0.34)" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M 18 124 C 18 106, 42 106, 42 89 L 42 53 C 42 35, 18 35, 18 18" fill="none" stroke="rgba(148,163,184,0.2)" stroke-width="2.2" stroke-linecap="round"/>
        <path id="featPath" d="M 18 124 C 18 106, 42 106, 42 89 L 42 53 C 42 35, 18 35, 18 18" fill="none" stroke="var(--accent)" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="18" cy="124" r="3.8" fill="#94a3b8"/>
        <circle id="nF1" cx="42" cy="89" r="4.2" fill="var(--accent)"/>
        <circle id="nF2" cx="42" cy="53" r="4.2" fill="var(--accent)"/>
        <circle id="headGlow" cx="18" cy="124" r="8" fill="rgba(59,130,246,0.28)" opacity="0"/>
        <circle id="headDot" cx="18" cy="124" r="3.5" fill="#ffffff" stroke="var(--accent)" stroke-width="2" opacity="0"/>
        <circle id="pulseRing" cx="18" cy="18" r="6" fill="none" stroke="var(--accent)" stroke-width="1.8" opacity="0"/>
        <circle id="nMerge" cx="18" cy="18" r="5" fill="#ffffff" stroke="var(--accent)" stroke-width="2.5"/>
      </svg>
      <div class="commits" id="commitsList">
        <div class="c-row merge" data-r="0" id="cMerge"><span class="c-msg">Merge feat/ui-motion</span><span class="c-sha mono" id="mSha">f84a92</span></div>
        <div class="c-row" data-r="1"><span class="c-msg">feat: spring merge curve</span><span class="c-sha mono">871c44</span></div>
        <div class="c-row" data-r="2"><span class="c-msg">feat: commit pulse nodes</span><span class="c-sha mono">a2f89b</span></div>
        <div class="c-row dim" data-r="3"><span class="c-msg">chore: init main rail</span><span class="c-sha mono">9c4e1a</span></div>
      </div>
    </div>
  </div>
</div>
`,
    css: `
body { background: #ffffff; }
[data-theme="dark"] body, body[data-theme="dark"] { background: #050608; }
.git-bg {
  position: fixed; inset: 0; width: 100%; height: 100%;
  pointer-events: none; z-index: 0;
}
.git-wrap {
  position: relative; z-index: 2;
  width: min(426px, calc(100% - 32px));
  perspective: 880px;
  user-select: none;
}
.git-card {
  width: 100%;
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.09);
  border-radius: 20px;
  padding: 16px 18px 15px;
  box-shadow: 0 16px 44px rgba(15, 23, 42, 0.08), 0 2px 8px rgba(15, 23, 42, 0.035);
  display: flex; flex-direction: column; gap: 12px;
  cursor: pointer;
  will-change: transform;
}
[data-theme="dark"] .git-card {
  background: #0d121d;
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.56);
}
.git-head {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  padding-bottom: 11px;
  border-bottom: 1px solid rgba(15, 23, 42, 0.07);
}
[data-theme="dark"] .git-head { border-bottom-color: rgba(255, 255, 255, 0.08); }
.git-br { display: flex; align-items: center; gap: 7px; font-size: 12px; color: #475569; }
.br-feat { font-weight: 700; color: #0f172a; }
[data-theme="dark"] .br-feat { color: #f8fafc; }
.br-arr { color: #94a3b8; }
.br-main { color: #64748b; font-weight: 600; }
.git-st {
  font-size: 10.5px; font-weight: 700;
  padding: 3.5px 10px; border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 11%, #ffffff);
  color: #2563eb;
  border: 1px solid color-mix(in srgb, var(--accent) 26%, transparent);
  transition: background-color 220ms ease, border-color 220ms ease, box-shadow 220ms ease;
}
.git-card.merged .git-st {
  background: color-mix(in srgb, var(--accent) 16%, #ffffff);
  border-color: color-mix(in srgb, var(--accent) 46%, transparent);
  box-shadow: 0 0 12px color-mix(in srgb, var(--accent) 18%, transparent);
}
.git-body { display: flex; align-items: center; gap: 8px; }
.rail-svg { flex-shrink: 0; display: block; overflow: visible; }
.commits {
  flex: 1; min-width: 0;
  display: flex; flex-direction: column; justify-content: space-between;
  height: 142px; padding: 4px 0;
}
.c-row {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  padding: 5px 8px; border-radius: 9px;
  font-size: 12px; color: #0f172a;
  transition: opacity 240ms ease, background-color 180ms ease;
}
[data-theme="dark"] .c-row { color: #e2e8f0; }
.c-row.hov { background: color-mix(in srgb, var(--accent) 10%, #ffffff); }
[data-theme="dark"] .c-row.hov { background: rgba(59, 130, 246, 0.16); }
.c-row.dim { color: #94a3b8; }
.c-row.merge { font-weight: 700; opacity: 0.44; }
.git-card.merged .c-row.merge { opacity: 1; }
.c-msg { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.c-sha {
  font-size: 10.5px; color: #64748b; flex-shrink: 0;
  padding: 2px 6.5px; border-radius: 5.5px;
  transition: background-color 220ms ease, color 220ms ease;
}
.git-card.merged #mSha, .c-row.hov .c-sha {
  background: color-mix(in srgb, var(--accent) 15%, transparent);
  color: #2563eb; font-weight: 700;
}
`,
    js: `
const canvas = document.getElementById('gitCanvas');
const ctx = canvas.getContext('2d');
const gitCard = document.getElementById('gitCard');
const featPath = document.getElementById('featPath');
const nF1 = document.getElementById('nF1');
const nF2 = document.getElementById('nF2');
const nMerge = document.getElementById('nMerge');
const headGlow = document.getElementById('headGlow');
const headDot = document.getElementById('headDot');
const pulseRing = document.getElementById('pulseRing');
const gitSt = document.getElementById('gitSt');
const rows = Array.from(document.querySelectorAll('#commitsList .c-row'));

const featLen = featPath.getTotalLength();
featPath.style.strokeDasharray = featLen.toFixed(1);

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 3000);

const tiltX = new FORMA.Spring(0, { stiffness: 190, damping: 24 });
const tiltY = new FORMA.Spring(0, { stiffness: 190, damping: 24 });
const hoverS = new FORMA.Spring(0, { stiffness: 180, damping: 22 });
const progS = new FORMA.Spring(0.15, { stiffness: 140, damping: 20 });

let clock = 0.25;
let dragging = false;
let manualProg = 0;
let hovRow = -1;
let ptrX = 0.5, ptrY = 0.5;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
  canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

gitCard.addEventListener('pointerdown', (e) => {
  idle.markInput();
  dragging = true;
  const cr = gitCard.getBoundingClientRect();
  manualProg = FORMA.clamp((e.clientX - cr.left) / cr.width, 0.08, 1);
  progS.set(manualProg);
});

window.addEventListener('pointermove', (e) => {
  const W = window.innerWidth || 640, H = window.innerHeight || 400;
  ptrX = FORMA.clamp(e.clientX / W, 0, 1);
  ptrY = FORMA.clamp(e.clientY / H, 0, 1);
  const cr = gitCard.getBoundingClientRect();
  const inside = e.clientX >= cr.left - 30 && e.clientX <= cr.right + 30 && e.clientY >= cr.top - 30 && e.clientY <= cr.bottom + 30;
  hoverS.set(inside ? 1 : 0);
  if (inside) {
    const nx = FORMA.clamp((e.clientX - cr.left) / cr.width, 0, 1);
    const ny = FORMA.clamp((e.clientY - cr.top) / cr.height, 0, 1);
    tiltY.set((nx - 0.5) * 7.5);
    tiltX.set((0.5 - ny) * 6);
    const lr = document.getElementById('commitsList').getBoundingClientRect();
    if (e.clientY >= lr.top && e.clientY <= lr.bottom) {
      hovRow = FORMA.clamp(Math.floor(((e.clientY - lr.top) / lr.height) * 4), 0, 3);
    } else hovRow = -1;
    rows.forEach((r, i) => r.classList.toggle('hov', i === hovRow));
  } else {
    tiltX.set(0); tiltY.set(0);
    hovRow = -1;
    rows.forEach((r) => r.classList.remove('hov'));
  }
  if (dragging) {
    idle.markInput();
    manualProg = FORMA.clamp((e.clientX - cr.left) / cr.width, 0.04, 1);
    progS.set(manualProg);
  }
});
window.addEventListener('pointerup', () => { dragging = false; });

FORMA.createLoop(({ dt }) => {
  const spd = Number(params.speed) || 1.0;
  let p;
  if (idle.idle && !dragging) {
    clock = (clock + dt * spd) % 5.4;
    const raw = clock < 0.7 ? 0.05 : FORMA.clamp((clock - 0.7) / 1.65, 0.05, 1);
    progS.set(raw);
    p = FORMA.clamp(progS.step(dt), 0, 1);
  } else {
    p = FORMA.clamp(progS.step(dt), 0, 1);
  }

  const merged = p >= 0.95;
  const openState = p < 0.14;
  featPath.style.strokeDashoffset = (featLen * (1 - p)).toFixed(1);
  nF1.style.opacity = p > 0.2 ? '1' : '0.25';
  nF2.style.opacity = p > 0.56 ? '1' : '0.25';
  nMerge.style.opacity = merged ? '1' : '0.32';
  gitCard.classList.toggle('merged', merged);
  gitSt.textContent = merged ? '✓ Merged' : (openState ? '● Open' : '● Merging');

  if (p > 0.06 && p < 0.96) {
    const pt = featPath.getPointAtLength(featLen * p);
    headGlow.setAttribute('cx', pt.x.toFixed(1)); headGlow.setAttribute('cy', pt.y.toFixed(1));
    headDot.setAttribute('cx', pt.x.toFixed(1)); headDot.setAttribute('cy', pt.y.toFixed(1));
    headGlow.style.opacity = '1'; headDot.style.opacity = '1';
  } else {
    headGlow.style.opacity = '0'; headDot.style.opacity = '0';
  }

  if (merged) {
    const u = (clock % 1.4) / 1.4;
    pulseRing.setAttribute('r', (5 + u * 10).toFixed(1));
    pulseRing.style.opacity = ((1 - u) * 0.75).toFixed(2);
  } else {
    pulseRing.style.opacity = '0';
  }

  const rx = tiltX.step(dt), ry = tiltY.step(dt), hv = hoverS.step(dt);
  gitCard.style.transform = 'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateY(' + (-hv * 2).toFixed(2) + 'px)';

  const W = window.innerWidth || 640, H = window.innerHeight || 400;
  ctx.clearRect(0, 0, W, H);
  const a = (merged ? 0.045 : 0.02) + hv * 0.03;
  const gx = W * 0.42 + (ptrX - 0.5) * 28 * hv;
  const gy = H * (0.62 - p * 0.28);
  const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, 130);
  g.addColorStop(0, 'rgba(59, 130, 246, ' + a.toFixed(3) + ')');
  g.addColorStop(1, 'rgba(59, 130, 246, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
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
    summaryZh: '暗黑玻璃四阶段部署条（Build -> Test -> Edge -> Live），实时追踪活跃节点蓝光旋转环与连线流光。',
    summaryEn: 'Dark obsidian Build -> Test -> Edge -> Live pipeline bar with luminous spinner ring and progress glow.',
    tags: ['暗黑质感', '暗色模式', '微交互', '卡片'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'deploySpeed', labelZh: '流水线速率', labelEn: 'Pipeline Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1 },
      { key: 'accent', labelZh: '部署光色', labelEn: 'Deploy Blue', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<canvas class="ci-bg" id="ciCanvas"></canvas>
<div class="ci-wrap" id="ciWrap">
  <div class="ci-card" id="ciCard">
    <div class="ci-glare" id="ciGlare"></div>
    <div class="stages">
      <div class="st-node" id="st0"><span class="ic"><span class="sp"></span><span class="dot"></span><svg class="ck" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="5 12.5 10 17.5 19 7.5"/></svg></span><span class="nm">Build</span></div>
      <div class="wire"><i id="w0"></i></div>
      <div class="st-node" id="st1"><span class="ic"><span class="sp"></span><span class="dot"></span><svg class="ck" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="5 12.5 10 17.5 19 7.5"/></svg></span><span class="nm">Test</span></div>
      <div class="wire"><i id="w1"></i></div>
      <div class="st-node" id="st2"><span class="ic"><span class="sp"></span><span class="dot"></span><svg class="ck" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="5 12.5 10 17.5 19 7.5"/></svg></span><span class="nm">Edge</span></div>
      <div class="wire"><i id="w2"></i></div>
      <div class="st-node" id="st3"><span class="ic"><span class="sp"></span><span class="dot"></span><svg class="ck" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="5 12.5 10 17.5 19 7.5"/></svg></span><span class="nm">Live</span></div>
    </div>
    <div class="ci-foot-bar"><i id="footProg"></i></div>
  </div>
</div>
`,
    css: `
body { background: #050608; }
[data-theme="light"] body, body[data-theme="light"] { background: #f8f9fb; }
.ci-bg {
  position: fixed; inset: 0; width: 100%; height: 100%;
  pointer-events: none; z-index: 0;
}
.ci-wrap {
  position: relative; z-index: 2;
  width: min(464px, calc(100% - 32px));
  perspective: 880px;
  user-select: none;
}
.ci-card {
  position: relative;
  background: linear-gradient(180deg, rgba(16, 22, 35, 0.96), rgba(9, 13, 21, 0.98));
  border: 1px solid rgba(148, 188, 255, 0.16);
  border-radius: 22px;
  padding: 31px 30px 27px;
  box-shadow: 0 24px 62px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.08);
  cursor: pointer; overflow: hidden;
  color: #f1f5f9;
  will-change: transform;
}
.ci-glare {
  position: absolute; inset: 0; pointer-events: none; opacity: 0;
  transition: opacity 220ms ease;
}
[data-theme="light"] .ci-card {
  background: #ffffff; border-color: rgba(15, 23, 42, 0.09);
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.09); color: #0f172a;
}
.stages { display: flex; align-items: center; justify-content: space-between; }
.st-node { display: flex; flex-direction: column; align-items: center; gap: 10px; width: 54px; }
.st-node .ic {
  position: relative;
  width: 40px; height: 40px; border-radius: 50%;
  border: 1.5px solid rgba(148, 163, 184, 0.2);
  background: rgba(15, 23, 42, 0.7);
  display: grid; place-items: center;
  transition: background-color 240ms ease, border-color 240ms ease, box-shadow 260ms ease;
}
[data-theme="light"] .st-node .ic { background: #f1f5f9; border-color: rgba(15, 23, 42, 0.12); }
.st-node .dot { width: 5px; height: 5px; border-radius: 50%; background: #475569; }
.st-node .sp {
  position: absolute; inset: -2.5px; border-radius: 50%;
  border: 2.2px solid transparent;
  border-top-color: #bae6fd;
  border-right-color: var(--accent);
  display: none;
}
.st-node .ck { display: none; color: #e0f2fe; }
.st-node.run .ic {
  border-color: rgba(96, 165, 250, 0.34);
  box-shadow: 0 0 28px color-mix(in srgb, var(--accent) 68%, transparent);
}
.st-node.run .sp { display: block; }
.st-node.run .dot { background: #bae6fd; box-shadow: 0 0 8px #bae6fd; }
.st-node.done .ic {
  background: color-mix(in srgb, var(--accent) 28%, rgba(15, 23, 42, 0.82));
  border-color: color-mix(in srgb, var(--accent) 85%, #bae6fd);
  box-shadow: 0 0 18px color-mix(in srgb, var(--accent) 48%, transparent);
}
.st-node.done .dot { display: none; }
.st-node.done .ck { display: block; }
.st-node .nm {
  font-size: 11.5px; font-weight: 600; color: #475569;
  transition: color 220ms ease;
}
.st-node.run .nm, .st-node.done .nm { color: #e2e8f0; }
[data-theme="light"] .st-node.run .nm, [data-theme="light"] .st-node.done .nm { color: #0f172a; }
.wire {
  position: relative;
  flex: 1; height: 2.5px; border-radius: 99px;
  background: rgba(148, 163, 184, 0.16);
  margin: 0 -4px 25px;
}
.wire i {
  display: block; height: 100%; width: 100%; border-radius: 99px;
  background: linear-gradient(90deg, var(--accent), #60a5fa, #bae6fd);
  box-shadow: 0 0 12px 1.5px #38bdf8, 0 0 24px color-mix(in srgb, var(--accent) 80%, transparent);
  transform-origin: left center;
  will-change: transform, opacity;
}
.ci-foot-bar {
  position: absolute; left: 0; right: 0; bottom: 0; height: 2.5px;
  background: rgba(148, 188, 255, 0.08);
}
.ci-foot-bar i {
  display: block; height: 100%; width: 100%;
  background: linear-gradient(90deg, var(--accent), #93c5fd);
  box-shadow: 0 0 14px var(--accent);
  transform-origin: left center;
  will-change: transform;
}
`,
    js: `
const canvas = document.getElementById('ciCanvas');
const ctx = canvas.getContext('2d');
const ciCard = document.getElementById('ciCard');
const ciGlare = document.getElementById('ciGlare');
const nodes = [0, 1, 2, 3].map((i) => document.getElementById('st' + i));
const spinners = nodes.map((n) => n.querySelector('.sp'));
const wires = [0, 1, 2].map((i) => document.getElementById('w' + i));
const footProg = document.getElementById('footProg');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 3200);

const tiltX = new FORMA.Spring(0, { stiffness: 190, damping: 24 });
const tiltY = new FORMA.Spring(0, { stiffness: 190, damping: 24 });
const hoverS = new FORMA.Spring(0, { stiffness: 180, damping: 22 });

let clock = 0.28;
let spinDeg = 0;
let dragging = false;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
  canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

ciCard.addEventListener('pointerdown', (e) => {
  idle.markInput();
  dragging = true;
  const cr = ciCard.getBoundingClientRect();
  clock = FORMA.clamp((e.clientX - cr.left) / cr.width, 0.05, 1) * 4.1;
});

window.addEventListener('pointermove', (e) => {
  const cr = ciCard.getBoundingClientRect();
  const inside = e.clientX >= cr.left - 34 && e.clientX <= cr.right + 34 && e.clientY >= cr.top - 34 && e.clientY <= cr.bottom + 34;
  hoverS.set(inside ? 1 : 0);
  if (inside) {
    const nx = FORMA.clamp((e.clientX - cr.left) / cr.width, 0, 1);
    const ny = FORMA.clamp((e.clientY - cr.top) / cr.height, 0, 1);
    tiltY.set((nx - 0.5) * 8);
    tiltX.set((0.5 - ny) * 6);
    ciGlare.style.background = 'radial-gradient(260px circle at ' + (nx * 100).toFixed(1) + '% ' + (ny * 100).toFixed(1) + '%, rgba(147, 197, 253, 0.18), transparent 68%)';
    ciGlare.style.opacity = '1';
  } else {
    tiltX.set(0); tiltY.set(0);
    ciGlare.style.opacity = '0';
  }
  if (dragging) {
    idle.markInput();
    clock = FORMA.clamp((e.clientX - cr.left) / cr.width, 0.05, 1) * 4.1;
  }
});
window.addEventListener('pointerup', () => { dragging = false; });

FORMA.createLoop(({ dt }) => {
  const spd = Number(params.deploySpeed) || 1.0;
  if (idle.idle && !dragging) {
    clock = (clock + dt * 0.92 * spd) % 4.9;
  } else if (!dragging) {
    clock = Math.min(4.3, clock + dt * 0.75 * spd);
  }

  spinDeg = (spinDeg + dt * 400) % 360;
  nodes.forEach((n, i) => {
    const done = clock >= i + 1;
    const run = !done && clock >= i;
    n.classList.toggle('done', done);
    n.classList.toggle('run', run);
    if (run) spinners[i].style.transform = 'rotate(' + spinDeg.toFixed(1) + 'deg)';
  });

  wires.forEach((w, i) => {
    const p = FORMA.clamp((clock - (i + 0.55)) / 0.55, 0, 1);
    w.style.transform = 'scaleX(' + p.toFixed(3) + ')';
    w.style.opacity = p > 0.02 ? '1' : '0';
  });

  const overall = FORMA.clamp(clock / 4.0, 0.05, 1);
  footProg.style.transform = 'scaleX(' + overall.toFixed(4) + ')';

  const rx = tiltX.step(dt), ry = tiltY.step(dt), hv = hoverS.step(dt);
  ciCard.style.transform = 'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateY(' + (-hv * 2).toFixed(2) + 'px)';

  const W = window.innerWidth || 640, H = window.innerHeight || 400;
  ctx.clearRect(0, 0, W, H);
  const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
  const cr = ciCard.getBoundingClientRect();
  const activeFrac = FORMA.clamp(clock / 3.4, 0.1, 0.9);
  const gx = cr.left + activeFrac * cr.width;
  const gy = cr.top + cr.height * 0.48;
  const a = isDark ? (0.26 + hv * 0.05) : 0.05;
  const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, 118 + hv * 14);
  g.addColorStop(0, 'rgba(59, 130, 246, ' + a.toFixed(3) + ')');
  g.addColorStop(0.52, 'rgba(56, 189, 248, ' + (a * 0.34).toFixed(3) + ')');
  g.addColorStop(1, 'rgba(59, 130, 246, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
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
    summaryZh: '极简纯白单行 REST 端点请求条，GET / POST / PUT / DEL 徽章与 Send 按钮随语义色阶丝滑联动。',
    summaryEn: 'Ultra-clean light single-line REST endpoint bar morphing GET / POST / PUT / DEL badge & Send CTA.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '形变弹力', labelEn: 'Morph Spring', type: 'range', defaultValue: 300, min: 160, max: 500, step: 20 },
      { key: 'cycleSpeed', labelZh: '演示速率', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.0, step: 0.1 },
    ],
    html: `
<canvas class="api-bg" id="apiCanvas"></canvas>
<div class="api-wrap" id="apiWrap">
  <div class="api-pill" id="apiPill">
    <button class="m-badge mono" id="mBadge" type="button">
      <span class="m-dot" id="mDot"></span>
      <span class="m-win"><span class="m-reel" id="mReel"><span>GET</span><span>POST</span><span>PUT</span><span>DEL</span></span></span>
      <span class="m-chev">▾</span>
    </button>
    <span class="ep-url mono" id="epUrl"><i>/v1</i>/designs</span>
    <button class="send-btn dark" id="sendBtn" type="button">
      <span id="sendTxt">Send →</span>
    </button>
  </div>
</div>
`,
    css: `
body { background: #f8f9fb; }
[data-theme="dark"] body, body[data-theme="dark"] { background: #050608; }
.api-bg {
  position: fixed; inset: 0; width: 100%; height: 100%;
  pointer-events: none; z-index: 0;
}
.api-wrap {
  position: relative; z-index: 2;
  width: min(464px, calc(100% - 32px));
  perspective: 840px;
  user-select: none;
}
.api-pill {
  width: 100%;
  height: 70px;
  padding: 0 11px;
  border-radius: 20px;
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.085);
  box-shadow: 0 16px 42px rgba(15, 23, 42, 0.08), 0 3px 8px rgba(15, 23, 42, 0.035);
  display: flex; align-items: center; gap: 15px;
  cursor: pointer;
  will-change: transform;
}
[data-theme="dark"] .api-pill {
  background: #0f1420;
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.56);
}
.m-badge {
  height: 46px; min-width: 104px; padding: 0 13px;
  border-radius: 13px;
  border: 1.25px solid rgba(15, 23, 42, 0.1);
  background: #f1f5f9;
  color: #334155;
  display: inline-flex; align-items: center; justify-content: space-between; gap: 7px;
  font-size: 13px; font-weight: 800; letter-spacing: 0.04em;
  cursor: pointer; flex-shrink: 0;
  will-change: transform;
  transition: background-color 240ms ease, color 240ms ease, border-color 240ms ease;
}
.m-dot {
  width: 6.5px; height: 6.5px; border-radius: 50%;
  background: #64748b; flex-shrink: 0;
  transition: background-color 220ms ease;
}
.m-win {
  height: 20px; overflow: hidden; display: block; flex: 1; text-align: center;
}
.m-reel {
  display: flex; flex-direction: column; will-change: transform;
}
.m-reel span { height: 20px; line-height: 20px; display: block; }
.m-chev { font-size: 10px; opacity: 0.65; flex-shrink: 0; }
.ep-url {
  flex: 1; font-size: 15px; font-weight: 600; color: #0f172a;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
[data-theme="dark"] .ep-url { color: #f8fafc; }
.ep-url i { font-style: normal; color: #94a3b8; font-weight: 500; }
.send-btn {
  height: 46px; padding: 0 21px; border-radius: 13px; border: 0;
  background-color: #2563eb;
  color: #ffffff;
  font-size: 14px; font-weight: 600; cursor: pointer;
  flex-shrink: 0; will-change: transform;
  box-shadow: 0 8px 22px rgba(37, 99, 235, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.24);
  transition: background-color 240ms ease, box-shadow 240ms ease;
}
.send-btn.dark {
  background-color: #0f172a;
  box-shadow: 0 8px 18px rgba(15, 23, 42, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.1);
}
[data-theme="dark"] .send-btn.dark { background-color: #1e293b; }
`,
    js: `
const canvas = document.getElementById('apiCanvas');
const ctx = canvas.getContext('2d');
const apiPill = document.getElementById('apiPill');
const methods = [
  { name: 'GET', bg: '#f1f5f9', bd: '#e2e8f0', fg: '#334155', dot: '#64748b', darkSend: true, glow: 'rgba(100,116,139,' },
  { name: 'POST', bg: '#eff6ff', bd: '#93c5fd', fg: '#2563eb', dot: '#2563eb', darkSend: false, glow: 'rgba(37,99,235,' },
  { name: 'PUT', bg: '#f0f9ff', bd: '#7dd3fc', fg: '#0284c7', dot: '#0ea5e9', darkSend: true, glow: 'rgba(14,165,233,' },
  { name: 'DEL', bg: '#0f172a', bd: '#0f172a', fg: '#ffffff', dot: '#38bdf8', darkSend: true, glow: 'rgba(15,23,42,' },
];
const mBadge = document.getElementById('mBadge');
const mDot = document.getElementById('mDot');
const mReel = document.getElementById('mReel');
const sendBtn = document.getElementById('sendBtn');
const sendTxt = document.getElementById('sendTxt');

let params = Object.assign({}, FORMA.params);
const reelS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 300, damping: 24 });
const badgeS = new FORMA.Spring(1, { stiffness: 320, damping: 18 });
const sendS = new FORMA.Spring(1, { stiffness: 320, damping: 18 });
const hoverS = new FORMA.Spring(0, { stiffness: 180, damping: 22 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  reelS.stiffness = Number(params.stiffness) || 300;
});

const idle = FORMA.createIdleController(stage, 3000);
let sel = 0;
let lastAuto = -1;
let sentTimer = 0;
let dragging = false;
let ptrX = 0.5;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
  canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function pick(i) {
  sel = ((i % 4) + 4) % 4;
  const m = methods[sel];
  mBadge.style.backgroundColor = m.bg;
  mBadge.style.borderColor = m.bd;
  mBadge.style.color = m.fg;
  mDot.style.backgroundColor = m.dot;
  sendBtn.classList.toggle('dark', m.darkSend);
  reelS.set(sel);
  badgeS.impulse(2.0);
}

mBadge.addEventListener('pointerdown', (e) => { e.stopPropagation(); idle.markInput(); dragging = true; pick(sel + 1); });
apiPill.addEventListener('pointerdown', () => { idle.markInput(); dragging = true; pick(sel + 1); });
sendBtn.addEventListener('pointerdown', (e) => {
  e.stopPropagation();
  idle.markInput();
  sendS.impulse(2.8);
  sentTimer = 0.9;
  sendTxt.textContent = '200 OK';
});

window.addEventListener('pointermove', (e) => {
  const W = window.innerWidth || 640;
  ptrX = FORMA.clamp(e.clientX / W, 0, 1);
  const cr = apiPill.getBoundingClientRect();
  const inside = e.clientX >= cr.left - 34 && e.clientX <= cr.right + 34 && e.clientY >= cr.top - 34 && e.clientY <= cr.bottom + 34;
  hoverS.set(inside ? 1 : 0);
  if (dragging) {
    idle.markInput();
    const idx = FORMA.clamp(Math.floor(((e.clientX - cr.left) / cr.width) * 4), 0, 3);
    if (idx !== sel) pick(idx);
  }
});
window.addEventListener('pointerup', () => { dragging = false; });

pick(0);
reelS.snap(0);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.cycleSpeed) || 1.0;
  if (idle.idle && !dragging) {
    const cyc = (t * spd) % 4.8;
    const step = cyc < 1.15 ? 0 : (cyc < 2.35 ? 1 : (cyc < 3.55 ? 2 : 3));
    if (step !== lastAuto) { lastAuto = step; pick(step); }
  }
  if (sentTimer > 0) {
    sentTimer -= dt;
    if (sentTimer <= 0) sendTxt.textContent = 'Send →';
  }
  mReel.style.transform = 'translateY(' + (-reelS.step(dt) * 20).toFixed(2) + 'px)';
  mBadge.style.transform = 'scale(' + badgeS.step(dt).toFixed(3) + ')';
  sendBtn.style.transform = 'scale(' + sendS.step(dt).toFixed(3) + ')';

  const hv = hoverS.step(dt);
  apiPill.style.transform = 'translateY(' + (-hv * 2.5).toFixed(2) + 'px)';

  const W = window.innerWidth || 640, H = window.innerHeight || 400;
  ctx.clearRect(0, 0, W, H);
  const m = methods[sel];
  const a = (sel === 1 ? 0.045 : 0.018) + hv * 0.03;
  const gx = W * (0.35 + ptrX * 0.3);
  const g = ctx.createRadialGradient(gx, H * 0.5, 0, gx, H * 0.5, 135);
  g.addColorStop(0, m.glow + a.toFixed(3) + ')');
  g.addColorStop(1, m.glow + '0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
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
    summaryZh: '暗黑事件遥测卡片沿抛物线弧轨发射电光蓝彗星脉冲，抵达目标节点时绽放同心涟漪并点亮 200 OK 回执。',
    summaryEn: 'Dark telemetry card firing a luminous comet along a parabolic arc into rippling 200 OK · 18ms receipt.',
    tags: ['暗黑质感', '暗色模式', '微交互', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'pulseSpeed', labelZh: '脉冲速率', labelEn: 'Pulse Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '彗星光色', labelEn: 'Comet Blue', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<canvas class="wh-bg" id="whCanvas"></canvas>
<div class="wh-wrap" id="whWrap">
  <div class="wh-card" id="whCard">
    <div class="wh-glare" id="whGlare"></div>
    <div class="wh-top">
      <div class="wh-title mono">
        <span class="wh-dot"></span>
        <span class="wh-ev">invoice.paid</span>
        <span class="wh-path">POST /v1/hooks</span>
      </div>
      <span class="wh-chip mono">WEBHOOK</span>
    </div>

    <div class="wh-stage">
      <span class="rcpt-pill mono" id="rcptPill"><i></i><span id="rcptTxt">200 OK · 18ms</span></span>
      <svg class="arc-svg" viewBox="0 0 380 108">
        <defs>
          <radialGradient id="cometGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="40%" stop-color="#60a5fa"/>
            <stop offset="100%" stop-color="rgba(59,130,246,0)"/>
          </radialGradient>
        </defs>
        <path d="M 56 76 Q 190 12 324 76" fill="none" stroke="rgba(148,188,255,0.16)" stroke-width="1.6" stroke-dasharray="3 3"/>
        <path id="arcTrail" d="M 56 76 Q 190 12 324 76" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round"/>

        <circle id="srcHalo" cx="56" cy="76" r="22" fill="url(#cometGlow)" opacity="0"/>
        <circle id="srcRing" cx="56" cy="76" r="15" fill="rgba(15,23,42,0.78)" stroke="rgba(148,188,255,0.24)" stroke-width="1.4"/>
        <circle id="srcCore" cx="56" cy="76" r="3.8" fill="#94a3b8"/>

        <circle id="rip0" cx="324" cy="76" r="15" fill="none" stroke="#60a5fa" stroke-width="2" opacity="0"/>
        <circle id="rip1" cx="324" cy="76" r="15" fill="none" stroke="#3b82f6" stroke-width="1.4" opacity="0"/>
        <circle id="dstHalo" cx="324" cy="76" r="26" fill="url(#cometGlow)" opacity="0"/>
        <circle id="dstRing" cx="324" cy="76" r="15" fill="rgba(15,23,42,0.82)" stroke="rgba(148,188,255,0.24)" stroke-width="1.5"/>
        <circle id="dstCore" cx="324" cy="76" r="4.2" fill="#64748b"/>

        <circle id="cometAura" cx="56" cy="76" r="22" fill="url(#cometGlow)" opacity="0"/>
        <circle id="cometDot" cx="56" cy="76" r="4.4" fill="#ffffff" opacity="0"/>
      </svg>
      <div class="node-lbls mono">
        <span class="nl">src · edge-us</span>
        <span class="nl dst" id="dstLbl">dst · api.acme.io</span>
      </div>
    </div>

    <div class="wh-foot mono">
      <span>whsec_9f2a····4c18</span>
      <span>TLS 1.3 · attempt 1/3</span>
    </div>
  </div>
</div>
`,
    css: `
body { background: #040507; }
[data-theme="light"] body, body[data-theme="light"] { background: #f8f9fb; }
.wh-bg {
  position: fixed; inset: 0; width: 100%; height: 100%;
  pointer-events: none; z-index: 0;
}
.wh-wrap {
  position: relative; z-index: 2;
  width: min(464px, calc(100% - 32px));
  perspective: 920px;
  user-select: none;
}
.wh-card {
  position: relative; overflow: hidden;
  background: linear-gradient(180deg, rgba(14, 20, 33, 0.96), rgba(9, 13, 21, 0.98));
  border: 1px solid rgba(148, 188, 255, 0.16);
  border-radius: 22px;
  padding: 17px 20px 14px;
  box-shadow: 0 26px 64px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.08);
  display: flex; flex-direction: column; gap: 9px;
  cursor: pointer; color: #f1f5f9;
  will-change: transform;
}
.wh-glare {
  position: absolute; inset: 0; pointer-events: none; opacity: 0;
  transition: opacity 220ms ease;
}
[data-theme="light"] .wh-card {
  background: #ffffff; border-color: rgba(15, 23, 42, 0.09);
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.09); color: #0f172a;
}
.wh-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
.wh-title { display: flex; align-items: center; gap: 8px; font-size: 12.5px; }
.wh-dot { width: 6.5px; height: 6.5px; border-radius: 50%; background: #60a5fa; box-shadow: 0 0 10px #60a5fa; }
.wh-ev { font-weight: 700; color: inherit; }
.wh-path { font-size: 11px; color: #64748b; }
.wh-chip {
  font-size: 9.5px; font-weight: 700; letter-spacing: 0.08em;
  padding: 3.5px 9px; border-radius: 7px;
  background: rgba(148, 163, 184, 0.1);
  border: 1px solid rgba(148, 188, 255, 0.16);
  color: #94a3b8;
}
.wh-stage { position: relative; padding-top: 4px; }
.rcpt-pill {
  position: absolute; top: 8px; right: 4px; z-index: 2;
  display: inline-flex; align-items: center; gap: 6px;
  font-size: 10.5px; font-weight: 700;
  padding: 4.5px 11px; border-radius: 999px;
  background: rgba(30, 41, 59, 0.62);
  border: 1px solid rgba(148, 188, 255, 0.18);
  color: #64748b;
  transition: background-color 260ms ease, color 260ms ease, border-color 260ms ease, box-shadow 260ms ease;
}
.rcpt-pill i { width: 5.5px; height: 5.5px; border-radius: 50%; background: currentColor; }
.wh-card.ok .rcpt-pill {
  background: color-mix(in srgb, var(--accent) 28%, rgba(15, 23, 42, 0.82));
  border-color: color-mix(in srgb, var(--accent) 76%, #bae6fd);
  color: #e0f2fe;
  box-shadow: 0 0 22px color-mix(in srgb, var(--accent) 52%, transparent);
}
.arc-svg { width: 100%; height: 110px; display: block; overflow: visible; }
.node-lbls {
  display: flex; justify-content: space-between;
  padding: 0 12px 4px;
  font-size: 10.5px; color: #475569;
}
.node-lbls .dst { transition: color 240ms ease; }
.wh-card.ok .node-lbls .dst { color: #cbd5e1; }
[data-theme="light"] .wh-card.ok .node-lbls .dst { color: #0f172a; }
.wh-foot {
  display: flex; justify-content: space-between; align-items: center;
  padding-top: 10px;
  border-top: 1px solid rgba(148, 188, 255, 0.1);
  font-size: 9.5px; color: #475569;
}
`,
    js: `
const canvas = document.getElementById('whCanvas');
const ctx = canvas.getContext('2d');
const whCard = document.getElementById('whCard');
const whGlare = document.getElementById('whGlare');
const arcTrail = document.getElementById('arcTrail');
const cometAura = document.getElementById('cometAura');
const cometDot = document.getElementById('cometDot');
const srcHalo = document.getElementById('srcHalo');
const srcRing = document.getElementById('srcRing');
const srcCore = document.getElementById('srcCore');
const rip0 = document.getElementById('rip0');
const rip1 = document.getElementById('rip1');
const dstHalo = document.getElementById('dstHalo');
const dstRing = document.getElementById('dstRing');
const dstCore = document.getElementById('dstCore');
const rcptTxt = document.getElementById('rcptTxt');

const totalLen = arcTrail.getTotalLength();
arcTrail.style.strokeDasharray = '68 ' + (totalLen + 90).toFixed(1);

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 3000);

const tiltX = new FORMA.Spring(0, { stiffness: 190, damping: 24 });
const tiltY = new FORMA.Spring(0, { stiffness: 190, damping: 24 });
const hoverS = new FORMA.Spring(0, { stiffness: 180, damping: 22 });

let clock = 0.4;
let dragging = false;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
  canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

whCard.addEventListener('pointerdown', (e) => {
  idle.markInput();
  dragging = true;
  const cr = whCard.getBoundingClientRect();
  const u = FORMA.clamp((e.clientX - cr.left) / cr.width, 0, 1);
  clock = 1.15 + u * 1.45;
  const ms = 14 + Math.floor(u * 12);
  rcptTxt.textContent = '200 OK · ' + ms + 'ms';
});

window.addEventListener('pointermove', (e) => {
  const cr = whCard.getBoundingClientRect();
  const inside = e.clientX >= cr.left - 34 && e.clientX <= cr.right + 34 && e.clientY >= cr.top - 34 && e.clientY <= cr.bottom + 34;
  hoverS.set(inside ? 1 : 0);
  if (inside) {
    const nx = FORMA.clamp((e.clientX - cr.left) / cr.width, 0, 1);
    const ny = FORMA.clamp((e.clientY - cr.top) / cr.height, 0, 1);
    tiltY.set((nx - 0.5) * 9);
    tiltX.set((0.5 - ny) * 7);
    whGlare.style.background = 'radial-gradient(280px circle at ' + (nx * 100).toFixed(1) + '% ' + (ny * 100).toFixed(1) + '%, rgba(147, 197, 253, 0.2), transparent 68%)';
    whGlare.style.opacity = '1';
  } else {
    tiltX.set(0); tiltY.set(0);
    whGlare.style.opacity = '0';
  }
  if (dragging) {
    idle.markInput();
    const u = FORMA.clamp((e.clientX - cr.left) / cr.width, 0, 1);
    clock = 1.15 + u * 1.55;
  }
});
window.addEventListener('pointerup', () => { dragging = false; });

function quadPoint(u) {
  const x = (1 - u) * (1 - u) * 56 + 2 * (1 - u) * u * 190 + u * u * 324;
  const y = (1 - u) * (1 - u) * 76 + 2 * (1 - u) * u * 12 + u * u * 76;
  return { x, y };
}

FORMA.createLoop(({ dt }) => {
  const spd = Number(params.pulseSpeed) || 1.0;
  if (!dragging) {
    clock = (clock + dt * spd) % 5.0;
  }

  let glowFracX = 0.22, glowFracY = 0.58, glowStrength = 0.25;

  if (clock < 1.1) {
    const ch = 0.45 + 0.55 * Math.sin((clock / 1.1) * Math.PI);
    srcHalo.style.opacity = (ch * 0.78).toFixed(2);
    srcRing.setAttribute('stroke', '#60a5fa');
    srcCore.setAttribute('fill', '#e0f2fe');
    cometAura.style.opacity = '0'; cometDot.style.opacity = '0'; arcTrail.style.opacity = '0';
    whCard.classList.remove('ok');
    dstHalo.style.opacity = '0'; dstRing.setAttribute('stroke', 'rgba(148,188,255,0.22)'); dstCore.setAttribute('fill', '#64748b');
    rip0.style.opacity = '0'; rip1.style.opacity = '0';
    glowFracX = 0.24; glowFracY = 0.56; glowStrength = 0.22 + ch * 0.14;
  } else if (clock < 2.25) {
    const u = (clock - 1.1) / 1.15;
    const pt = quadPoint(u);
    srcHalo.style.opacity = ((1 - u) * 0.4).toFixed(2);
    srcRing.setAttribute('stroke', 'rgba(148,188,255,0.22)');
    srcCore.setAttribute('fill', '#94a3b8');
    cometAura.setAttribute('cx', pt.x.toFixed(1)); cometAura.setAttribute('cy', pt.y.toFixed(1));
    cometDot.setAttribute('cx', pt.x.toFixed(1)); cometDot.setAttribute('cy', pt.y.toFixed(1));
    cometAura.style.opacity = '1'; cometDot.style.opacity = '1';
    arcTrail.style.opacity = '0.96';
    arcTrail.style.strokeDashoffset = (68 - u * totalLen).toFixed(1);
    whCard.classList.remove('ok');
    dstHalo.style.opacity = '0'; dstRing.setAttribute('stroke', 'rgba(148,188,255,0.22)'); dstCore.setAttribute('fill', '#64748b');
    rip0.style.opacity = '0'; rip1.style.opacity = '0';
    glowFracX = 0.24 + u * 0.54; glowFracY = 0.56 - Math.sin(u * Math.PI) * 0.18; glowStrength = 0.38;
  } else {
    srcHalo.style.opacity = '0'; srcRing.setAttribute('stroke', 'rgba(148,188,255,0.18)'); srcCore.setAttribute('fill', '#94a3b8');
    cometAura.style.opacity = '0'; cometDot.style.opacity = '0'; arcTrail.style.opacity = '0';
    whCard.classList.add('ok');
    dstHalo.style.opacity = '0.92'; dstRing.setAttribute('stroke', '#60a5fa'); dstCore.setAttribute('fill', '#ffffff');
    const post = clock - 2.25;
    [rip0, rip1].forEach((r, i) => {
      const rp = (post * 0.96 - i * 0.24);
      if (rp > 0 && rp < 1.2) {
        const k = FORMA.clamp(rp / 1.2, 0, 1);
        r.setAttribute('r', (15 + k * 28).toFixed(1));
        r.style.opacity = ((1 - k) * 0.94).toFixed(2);
      } else {
        r.style.opacity = '0';
      }
    });
    glowFracX = 0.76; glowFracY = 0.54; glowStrength = 0.42;
  }

  const rx = tiltX.step(dt), ry = tiltY.step(dt), hv = hoverS.step(dt);
  whCard.style.transform = 'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateY(' + (-hv * 2).toFixed(2) + 'px)';

  const W = window.innerWidth || 640, H = window.innerHeight || 400;
  ctx.clearRect(0, 0, W, H);
  const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
  const gx = W * glowFracX, gy = H * glowFracY;
  const a = isDark ? (glowStrength * 0.62 + hv * 0.05) : 0.04;
  const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, 118 + hv * 16);
  g.addColorStop(0, 'rgba(59, 130, 246, ' + a.toFixed(3) + ')');
  g.addColorStop(0.55, 'rgba(56, 189, 248, ' + (a * 0.34).toFixed(3) + ')');
  g.addColorStop(1, 'rgba(59, 130, 246, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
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
    summaryZh: '暗黑悬浮测试执行条，右侧按钮在 Run ▶、蓝光旋转环与 Passed · 42ms ✓ 间弹性形变并联动 12 枚断言点阵。',
    summaryEn: 'Dark floating test-runner bar morphing Run ▶ into a spinner orb and Passed · 42ms ✓ pill with 12 live test dots.',
    tags: ['暗黑质感', '暗色模式', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'stiffness', labelZh: '形变弹力', labelEn: 'Morph Spring', type: 'range', defaultValue: 280, min: 160, max: 460, step: 20 },
      { key: 'accent', labelZh: '电光蓝主色', labelEn: 'Run Accent', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<canvas class="code-bg" id="codeCanvas"></canvas>
<div class="code-wrap" id="codeWrap">
  <div class="code-bar" id="codeBar">
    <div class="code-glare" id="codeGlare"></div>
    <div class="t-left">
      <div class="t-head mono">
        <span class="t-dot" id="tDot"></span>
        <span>Tests</span>
        <span class="t-sep">·</span>
        <span class="t-cnt" id="tCnt">12/12</span>
      </div>
      <div class="t-dots" id="tDots"></div>
    </div>
    <button class="run-pill" id="runPill" type="button" aria-label="Run tests">
      <span class="rp-run" id="rpRun">Run <svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg></span>
      <span class="rp-spin" id="rpSpin"><i></i></span>
      <span class="rp-pass mono" id="rpPass">Passed · 42ms ✓</span>
    </button>
  </div>
</div>
`,
    css: `
body { background: #040507; }
[data-theme="light"] body, body[data-theme="light"] { background: #f8f9fb; }
.code-bg {
  position: fixed; inset: 0; width: 100%; height: 100%;
  pointer-events: none; z-index: 0;
}
.code-wrap {
  position: relative; z-index: 2;
  width: min(464px, calc(100% - 32px));
  perspective: 860px;
  user-select: none;
}
.code-bar {
  position: relative; overflow: hidden;
  height: 70px; padding: 0 14px 0 20px;
  border-radius: 20px;
  background: linear-gradient(180deg, rgba(16, 22, 35, 0.96), rgba(9, 13, 21, 0.98));
  border: 1px solid rgba(148, 188, 255, 0.16);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.08);
  display: flex; align-items: center; justify-content: space-between; gap: 14px;
  color: #f1f5f9;
  cursor: pointer;
  will-change: transform;
}
.code-glare {
  position: absolute; inset: 0; pointer-events: none; opacity: 0;
  transition: opacity 220ms ease;
}
[data-theme="light"] .code-bar {
  background: #ffffff; border-color: rgba(15, 23, 42, 0.09);
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.09); color: #0f172a;
}
.t-left { display: flex; flex-direction: column; gap: 9px; }
.t-head { display: flex; align-items: center; gap: 6.5px; font-size: 12.5px; font-weight: 600; color: inherit; }
.t-dot {
  width: 6.5px; height: 6.5px; border-radius: 50%;
  background: #38bdf8; box-shadow: 0 0 10px #38bdf8;
}
.t-sep { color: #64748b; }
.t-cnt { color: #e2e8f0; font-weight: 700; }
[data-theme="light"] .t-cnt { color: #0f172a; }
.t-dots { display: flex; align-items: center; gap: 5px; }
.t-dots i {
  display: block; width: 5.5px; height: 3.5px; border-radius: 99px;
  background: rgba(148, 163, 184, 0.22);
  transition: background-color 140ms ease, box-shadow 140ms ease;
}
.t-dots i.on {
  background: #60a5fa;
  box-shadow: 0 0 8px rgba(96, 165, 250, 0.72);
}
.run-pill {
  position: relative;
  height: 40px; border-radius: 999px;
  border: 1px solid rgba(191, 219, 254, 0.48);
  background: linear-gradient(135deg, var(--accent), #38bdf8);
  color: #ffffff; cursor: pointer;
  overflow: hidden; flex-shrink: 0;
  display: grid; place-items: center;
  box-shadow: 0 8px 26px color-mix(in srgb, var(--accent) 58%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.36);
  will-change: width;
}
.rp-run, .rp-spin, .rp-pass {
  position: absolute; inset: 0;
  display: flex; align-items: center; justify-content: center; gap: 5.5px;
  font-size: 12px; font-weight: 700; white-space: nowrap;
  transition: opacity 180ms ease;
}
.rp-spin i {
  width: 17px; height: 17px; border-radius: 50%;
  border: 2.2px solid rgba(255, 255, 255, 0.28);
  border-top-color: #ffffff;
  display: block;
}
`,
    js: `
const canvas = document.getElementById('codeCanvas');
const ctx = canvas.getContext('2d');
const codeBar = document.getElementById('codeBar');
const codeGlare = document.getElementById('codeGlare');
const tCnt = document.getElementById('tCnt');
const tDots = document.getElementById('tDots');
const runPill = document.getElementById('runPill');
const rpRun = document.getElementById('rpRun');
const rpSpin = document.getElementById('rpSpin');
const rpPass = document.getElementById('rpPass');
const spinEl = rpSpin.querySelector('i');

const dotEls = [];
for (let i = 0; i < 12; i++) {
  const el = document.createElement('i');
  tDots.appendChild(el);
  dotEls.push(el);
}

let params = Object.assign({}, FORMA.params);
const wS = new FORMA.Spring(90, { stiffness: Number(params.stiffness) || 280, damping: 23 });
const tiltX = new FORMA.Spring(0, { stiffness: 190, damping: 24 });
const tiltY = new FORMA.Spring(0, { stiffness: 190, damping: 24 });
const hoverS = new FORMA.Spring(0, { stiffness: 180, damping: 22 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  wS.stiffness = Number(params.stiffness) || 280;
});

const idle = FORMA.createIdleController(stage, 3200);
let state = 0;
let runProg = 12;
let clock = 0;
let spinDeg = 0;
let dragging = false;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
  canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function setState(st) {
  state = st;
  if (state === 0) {
    wS.set(90);
    rpRun.style.opacity = '1'; rpSpin.style.opacity = '0'; rpPass.style.opacity = '0';
  } else if (state === 1) {
    wS.set(40);
    rpRun.style.opacity = '0'; rpSpin.style.opacity = '1'; rpPass.style.opacity = '0';
  } else {
    wS.set(154);
    rpRun.style.opacity = '0'; rpSpin.style.opacity = '0'; rpPass.style.opacity = '1';
  }
}

function startRun() {
  idle.markInput();
  clock = 0.85;
  runProg = 1;
  setState(1);
}

runPill.addEventListener('pointerdown', (e) => { e.stopPropagation(); dragging = true; startRun(); });
codeBar.addEventListener('pointerdown', () => { dragging = true; startRun(); });

window.addEventListener('pointermove', (e) => {
  const cr = codeBar.getBoundingClientRect();
  const inside = e.clientX >= cr.left - 34 && e.clientX <= cr.right + 34 && e.clientY >= cr.top - 34 && e.clientY <= cr.bottom + 34;
  hoverS.set(inside ? 1 : 0);
  if (inside) {
    const nx = FORMA.clamp((e.clientX - cr.left) / cr.width, 0, 1);
    const ny = FORMA.clamp((e.clientY - cr.top) / cr.height, 0, 1);
    tiltY.set((nx - 0.5) * 8.5);
    tiltX.set((0.5 - ny) * 6.5);
    codeGlare.style.background = 'radial-gradient(240px circle at ' + (nx * 100).toFixed(1) + '% ' + (ny * 100).toFixed(1) + '%, rgba(147, 197, 253, 0.2), transparent 68%)';
    codeGlare.style.opacity = '1';
  } else {
    tiltX.set(0); tiltY.set(0);
    codeGlare.style.opacity = '0';
  }
  if (dragging) {
    idle.markInput();
    const u = FORMA.clamp((e.clientX - cr.left) / cr.width, 0.05, 1);
    runProg = FORMA.clamp(Math.round(u * 12), 1, 12);
    setState(runProg >= 12 ? 2 : 1);
  }
});
window.addEventListener('pointerup', () => { dragging = false; });

setState(0);

FORMA.createLoop(({ dt }) => {
  if (idle.idle && !dragging) {
    clock = (clock + dt) % 5.0;
    if (clock < 0.85) {
      if (state !== 0) setState(0);
      runProg = 12;
    } else if (clock < 2.15) {
      if (state !== 1) setState(1);
      runProg = Math.min(12, Math.max(1, Math.floor(((clock - 0.85) / 1.3) * 12)));
    } else if (clock < 4.55) {
      if (state !== 2) setState(2);
      runProg = 12;
    } else {
      if (state !== 0) setState(0);
      runProg = 12;
    }
  } else if (state === 1 && !dragging) {
    clock += dt;
    const u = FORMA.clamp((clock - 0.85) / 1.15, 0, 1);
    runProg = Math.min(12, Math.max(1, Math.floor(u * 12)));
    if (u >= 1) setState(2);
  }

  tCnt.textContent = String(runProg).padStart(2, '0') + '/12';
  dotEls.forEach((d, i) => d.classList.toggle('on', i < runProg));
  runPill.style.width = Math.max(40, wS.step(dt)).toFixed(1) + 'px';

  if (state === 1) {
    spinDeg = (spinDeg + dt * 440) % 360;
    spinEl.style.transform = 'rotate(' + spinDeg.toFixed(1) + 'deg)';
  }

  const rx = tiltX.step(dt), ry = tiltY.step(dt), hv = hoverS.step(dt);
  codeBar.style.transform = 'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateY(' + (-hv * 2).toFixed(2) + 'px)';

  const W = window.innerWidth || 640, H = window.innerHeight || 400;
  ctx.clearRect(0, 0, W, H);
  const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
  const br = runPill.getBoundingClientRect();
  const gx = br.left + br.width * 0.5;
  const gy = br.top + br.height * 0.5;
  const a = isDark ? ((state === 2 ? 0.26 : (state === 1 ? 0.22 : 0.16)) + hv * 0.05) : 0.05;
  const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, 108 + hv * 16);
  g.addColorStop(0, 'rgba(59, 130, 246, ' + a.toFixed(3) + ')');
  g.addColorStop(0.55, 'rgba(56, 189, 248, ' + (a * 0.34).toFixed(3) + ')');
  g.addColorStop(1, 'rgba(59, 130, 246, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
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
    summaryZh: '纯白极简蓝牙配对胶囊，电光蓝徽章以旋转雷达环搜寻后无缝锁定 Studio Pods 连接状态并展开电量条。',
    summaryEn: 'Crisp white Bluetooth capsule sweeping a blue radar arc before locking Studio Pods with animated battery pill.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'radarSpeed', labelZh: '扫描速率', labelEn: 'Radar Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '蓝牙主色', labelEn: 'Bluetooth Blue', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<canvas class="bt-bg" id="btCanvas"></canvas>
<div class="bt-wrap" id="btWrap">
  <button class="bt-pill" id="btPill" type="button">
    <span class="bt-radar" id="btRadar">
      <span class="bt-arc" id="btArc"></span>
      <span class="bt-core">
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="6.5 6.5 17.5 17.5 12 23 12 1 17.5 6.5 6.5 17.5"/></svg>
      </span>
    </span>
    <span class="bt-info">
      <span class="bt-name">Studio Pods</span>
      <span class="bt-sub-win"><span class="bt-sub-reel" id="btSubReel"><span class="bt-s-dim">Pairing …</span><span class="bt-s-on">● Connected</span></span></span>
    </span>
    <span class="bat-pill mono" id="batPill">
      <span class="bat-ic"><i id="batFill"></i></span>
      <span id="batTxt">94%</span>
    </span>
  </button>
</div>
`,
    css: `
body { background: #f8f9fb; }
[data-theme="dark"] body, body[data-theme="dark"] { background: #050608; }
.bt-bg {
  position: fixed; inset: 0; width: 100%; height: 100%;
  pointer-events: none; z-index: 0;
}
.bt-wrap {
  position: relative; z-index: 2;
  width: min(432px, calc(100% - 32px));
  perspective: 840px;
  user-select: none;
}
.bt-pill {
  display: flex; align-items: center; gap: 16px;
  width: 100%;
  height: 82px;
  padding: 0 18px 0 14px;
  border-radius: 999px;
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.085);
  box-shadow: 0 18px 46px rgba(15, 23, 42, 0.085), 0 3px 8px rgba(15, 23, 42, 0.035);
  cursor: pointer; text-align: left;
  will-change: transform;
  transition: box-shadow 260ms ease, border-color 260ms ease;
}
.bt-pill.connected {
  border-color: color-mix(in srgb, var(--accent) 26%, rgba(15, 23, 42, 0.08));
}
[data-theme="dark"] .bt-pill {
  background: #0f1420;
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.56);
}
.bt-radar { position: relative; width: 56px; height: 56px; display: grid; place-items: center; flex-shrink: 0; }
.bt-arc {
  position: absolute; inset: -3px; border-radius: 50%;
  border: 2.2px solid color-mix(in srgb, var(--accent) 20%, transparent);
  border-top-color: var(--accent);
  box-shadow: 0 0 0 6px color-mix(in srgb, var(--accent) 9%, transparent);
  pointer-events: none; will-change: transform, opacity;
}
.bt-core {
  position: relative; z-index: 1;
  width: 48px; height: 48px; border-radius: 50%;
  background: linear-gradient(135deg, var(--accent), #3b82f6);
  color: #ffffff;
  display: grid; place-items: center;
  box-shadow: 0 6px 20px color-mix(in srgb, var(--accent) 44%, transparent), inset 0 1px 1px rgba(255, 255, 255, 0.35);
}
.bt-info { display: flex; flex-direction: column; gap: 3px; flex: 1; min-width: 0; }
.bt-name { font-size: 16px; font-weight: 700; color: #0f172a; letter-spacing: -0.015em; }
[data-theme="dark"] .bt-name { color: #f8fafc; }
.bt-sub-win { height: 18px; overflow: hidden; display: block; }
.bt-sub-reel { display: flex; flex-direction: column; will-change: transform; }
.bt-sub-reel span { height: 18px; line-height: 18px; font-size: 12.5px; display: block; }
.bt-s-dim { color: #94a3b8; font-weight: 500; }
.bt-s-on { color: #2563eb; font-weight: 600; }
.bat-pill {
  display: inline-flex; align-items: center; gap: 8px;
  height: 36px; padding: 0 13px; border-radius: 999px;
  background: #f1f5f9;
  border: 1px solid rgba(15, 23, 42, 0.075);
  font-size: 12.5px; font-weight: 700; color: #0f172a;
  flex-shrink: 0;
  will-change: transform, opacity;
}
[data-theme="dark"] .bat-pill { background: rgba(255, 255, 255, 0.08); border-color: rgba(255, 255, 255, 0.12); color: #f8fafc; }
.bat-ic {
  position: relative; width: 21px; height: 12px;
  border-radius: 3.5px;
  border: 1.5px solid color-mix(in srgb, var(--accent) 55%, #94a3b8);
  padding: 1.5px;
  display: flex; align-items: center;
}
.bat-ic::after {
  content: ''; position: absolute; right: -3.5px; top: 3px;
  width: 2.2px; height: 4.5px; border-radius: 0 1.5px 1.5px 0;
  background: color-mix(in srgb, var(--accent) 55%, #94a3b8);
}
.bat-ic i {
  display: block; height: 100%; width: 100%;
  border-radius: 1.5px;
  background: var(--accent);
  transform-origin: left center;
  will-change: transform;
}
`,
    js: `
const canvas = document.getElementById('btCanvas');
const ctx = canvas.getContext('2d');
const btPill = document.getElementById('btPill');
const btRadar = document.getElementById('btRadar');
const btArc = document.getElementById('btArc');
const btSubReel = document.getElementById('btSubReel');
const batPill = document.getElementById('batPill');
const batFill = document.getElementById('batFill');
const batTxt = document.getElementById('batTxt');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 3000);

const batVisS = new FORMA.Spring(0, { stiffness: 240, damping: 22 });
const batPctS = new FORMA.Spring(0, { stiffness: 125, damping: 20 });
const hoverS = new FORMA.Spring(0, { stiffness: 180, damping: 22 });
const tiltY = new FORMA.Spring(0, { stiffness: 190, damping: 24 });

let connected = false;
let lastAuto = -1;
let spinDeg = 0;
let dragging = false;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
  canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function setConnected(v, targetPct) {
  connected = v;
  btPill.classList.toggle('connected', connected);
  batVisS.set(connected ? 1 : 0);
  if (connected) {
    batPctS.set(targetPct != null ? targetPct : 94);
  } else {
    batPctS.set(0);
  }
}

btPill.addEventListener('pointerdown', () => {
  idle.markInput();
  dragging = true;
  setConnected(!connected, 94);
});

window.addEventListener('pointermove', (e) => {
  const cr = btPill.getBoundingClientRect();
  const inside = e.clientX >= cr.left - 34 && e.clientX <= cr.right + 34 && e.clientY >= cr.top - 34 && e.clientY <= cr.bottom + 34;
  hoverS.set(inside ? 1 : 0);
  if (inside) {
    const nx = FORMA.clamp((e.clientX - cr.left) / cr.width, 0, 1);
    tiltY.set((nx - 0.5) * 7.5);
  } else {
    tiltY.set(0);
  }
  if (dragging) {
    idle.markInput();
    const u = FORMA.clamp((e.clientX - cr.left) / cr.width, 0, 1);
    setConnected(u > 0.25, Math.round(25 + u * 75));
  }
});
window.addEventListener('pointerup', () => { dragging = false; });

setConnected(false);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.radarSpeed) || 1.0;
  if (idle.idle && !dragging) {
    const cyc = (t * spd) % 4.8;
    const phase = cyc < 1.1 ? 0 : (cyc < 2.2 ? 1 : (cyc < 4.3 ? 2 : 0));
    if (phase !== lastAuto) {
      lastAuto = phase;
      if (phase === 0) setConnected(false);
      else if (phase === 1) { batPctS.snap(52); setConnected(true, 72); }
      else setConnected(true, 94);
    }
  }

  if (connected) {
    btArc.style.opacity = '0';
  } else {
    spinDeg = (spinDeg + dt * 360 * spd) % 360;
    btArc.style.opacity = '1';
    btArc.style.transform = 'rotate(' + spinDeg.toFixed(1) + 'deg)';
  }

  const vis = FORMA.clamp(batVisS.step(dt), 0, 1);
  btSubReel.style.transform = 'translateY(' + (-vis * 18).toFixed(2) + 'px)';
  batPill.style.opacity = vis.toFixed(3);
  batPill.style.transform = 'translateX(' + ((1 - vis) * 16).toFixed(1) + 'px) scale(' + (0.9 + vis * 0.1).toFixed(3) + ')';

  const pct = FORMA.clamp(batPctS.step(dt), 0, 100);
  batFill.style.transform = 'scaleX(' + (pct / 100).toFixed(3) + ')';
  batTxt.textContent = Math.round(pct) + '%';

  const hv = hoverS.step(dt), ry = tiltY.step(dt);
  btPill.style.transform = 'rotateY(' + ry.toFixed(2) + 'deg) translateY(' + (-hv * 2.5).toFixed(2) + 'px)';

  const W = window.innerWidth || 640, H = window.innerHeight || 400;
  ctx.clearRect(0, 0, W, H);
  const rr = btRadar.getBoundingClientRect();
  const gx = rr.left + rr.width * 0.5;
  const gy = rr.top + rr.height * 0.5;
  const a = (connected ? 0.12 : 0.08) + hv * 0.055;
  const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, 94 + hv * 14);
  g.addColorStop(0, 'rgba(37, 99, 235, ' + a.toFixed(3) + ')');
  g.addColorStop(0.55, 'rgba(56, 189, 248, ' + (a * 0.38).toFixed(3) + ')');
  g.addColorStop(1, 'rgba(37, 99, 235, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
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
    summaryZh: '暗黑悬浮专注模式胶囊，点亮时电光蓝星月徽章绽放环境光晕并柔滑旋转切换 On / Off。',
    summaryEn: 'Dark floating Focus capsule lighting a radiant cobalt crescent-and-stars orb with smooth On / Off state.',
    tags: ['暗黑质感', '暗色模式', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'stiffness', labelZh: '开关刚度', labelEn: 'Toggle Spring', type: 'range', defaultValue: 300, min: 160, max: 480, step: 20 },
      { key: 'accent', labelZh: '专注蓝光', labelEn: 'Focus Blue', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<canvas class="dnd-bg" id="dndCanvas"></canvas>
<div class="dnd-wrap" id="dndWrap">
  <button class="dnd-pill" id="dndPill" type="button" aria-label="Toggle Focus Mode">
    <div class="dnd-glare" id="dndGlare"></div>
    <span class="moon-orb" id="moonOrb">
      <svg id="moonSvg" width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M19.5 14.2A7.8 7.8 0 1 1 10.8 4.5a6.2 6.2 0 0 0 8.7 9.7z" fill="currentColor"/>
        <circle class="star" id="stA" cx="17.6" cy="6.2" r="1.25" fill="#ffffff"/>
        <circle class="star" id="stB" cx="20.4" cy="9.2" r="0.9" fill="#bae6fd"/>
      </svg>
    </span>
    <span class="dnd-copy">
      <span class="dnd-title">Focus</span>
      <span class="dnd-sub" id="dndSub">Off</span>
    </span>
    <span class="dnd-led" id="dndLed"></span>
  </button>
</div>
`,
    css: `
body { background: #040507; }
[data-theme="light"] body, body[data-theme="light"] { background: #f8f9fb; }
.dnd-bg {
  position: fixed; inset: 0; width: 100%; height: 100%;
  pointer-events: none; z-index: 0;
}
.dnd-wrap {
  position: relative; z-index: 2;
  width: min(334px, calc(100% - 32px));
  perspective: 840px;
  user-select: none;
}
.dnd-pill {
  position: relative; overflow: hidden; width: 100%;
  height: 94px; padding: 0 26px 0 15px;
  border-radius: 999px;
  background: linear-gradient(180deg, rgba(19, 24, 38, 0.96), rgba(10, 14, 23, 0.98));
  border: 1px solid rgba(148, 188, 255, 0.16);
  box-shadow: 0 26px 64px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.08);
  display: flex; align-items: center; gap: 18px;
  cursor: pointer; text-align: left; color: #f8fafc;
  will-change: transform;
  transition: border-color 280ms ease, background 280ms ease;
}
.dnd-glare {
  position: absolute; inset: 0; pointer-events: none; opacity: 0;
  transition: opacity 220ms ease;
}
.dnd-pill.on {
  background: radial-gradient(ellipse 68% 120% at 18% 50%, color-mix(in srgb, var(--accent) 26%, transparent), transparent 65%), linear-gradient(180deg, rgba(19, 24, 38, 0.96), rgba(10, 14, 23, 0.98));
  border-color: color-mix(in srgb, var(--accent) 52%, rgba(148, 188, 255, 0.2));
}
[data-theme="light"] .dnd-pill {
  background: #ffffff; border-color: rgba(15, 23, 42, 0.09);
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.09); color: #0f172a;
}
.moon-orb {
  width: 64px; height: 64px; border-radius: 50%;
  background: rgba(148, 163, 184, 0.1);
  border: 1px solid rgba(148, 163, 184, 0.18);
  color: #64748b;
  display: grid; place-items: center; flex-shrink: 0;
  will-change: transform;
  transition: background 280ms ease, color 260ms ease, box-shadow 280ms ease, border-color 280ms ease;
}
.dnd-pill.on .moon-orb {
  background: linear-gradient(135deg, #60a5fa, var(--accent), #1d4ed8);
  border-color: rgba(191, 219, 254, 0.62);
  color: #ffffff;
  box-shadow: 0 0 32px color-mix(in srgb, var(--accent) 75%, transparent), inset 0 1px 1.5px rgba(255, 255, 255, 0.5);
}
.dnd-copy { flex: 1; display: flex; flex-direction: column; gap: 3px; }
.dnd-title { font-size: 19px; font-weight: 700; color: inherit; letter-spacing: -0.015em; }
.dnd-sub { font-size: 13px; font-weight: 600; color: #64748b; transition: color 240ms ease; }
.dnd-pill.on .dnd-sub { color: #60a5fa; }
.dnd-led {
  width: 8px; height: 8px; border-radius: 50%;
  background: rgba(148, 163, 184, 0.28);
  transition: background-color 260ms ease, box-shadow 260ms ease;
}
.dnd-pill.on .dnd-led {
  background: #38bdf8;
  box-shadow: 0 0 12px #38bdf8;
}
`,
    js: `
const canvas = document.getElementById('dndCanvas');
const ctx = canvas.getContext('2d');
const dndPill = document.getElementById('dndPill');
const dndGlare = document.getElementById('dndGlare');
const moonOrb = document.getElementById('moonOrb');
const stA = document.getElementById('stA');
const stB = document.getElementById('stB');
const dndSub = document.getElementById('dndSub');

let params = Object.assign({}, FORMA.params);
const swS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 300, damping: 22 });
const tiltX = new FORMA.Spring(0, { stiffness: 190, damping: 24 });
const tiltY = new FORMA.Spring(0, { stiffness: 190, damping: 24 });
const hoverS = new FORMA.Spring(0, { stiffness: 180, damping: 22 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  swS.stiffness = Number(params.stiffness) || 300;
});

const idle = FORMA.createIdleController(stage, 3000);
let active = false;
let lastAuto = -1;
let dragging = false;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
  canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function setDnd(v) {
  active = v;
  dndPill.classList.toggle('on', active);
  dndSub.textContent = active ? 'On' : 'Off';
  swS.set(active ? 1 : 0);
}

dndPill.addEventListener('pointerdown', () => { idle.markInput(); dragging = true; setDnd(!active); });

window.addEventListener('pointermove', (e) => {
  const cr = dndPill.getBoundingClientRect();
  const inside = e.clientX >= cr.left - 34 && e.clientX <= cr.right + 34 && e.clientY >= cr.top - 34 && e.clientY <= cr.bottom + 34;
  hoverS.set(inside ? 1 : 0);
  if (inside) {
    const nx = FORMA.clamp((e.clientX - cr.left) / cr.width, 0, 1);
    const ny = FORMA.clamp((e.clientY - cr.top) / cr.height, 0, 1);
    tiltY.set((nx - 0.5) * 9);
    tiltX.set((0.5 - ny) * 7);
    dndGlare.style.background = 'radial-gradient(240px circle at ' + (nx * 100).toFixed(1) + '% ' + (ny * 100).toFixed(1) + '%, rgba(147, 197, 253, 0.2), transparent 68%)';
    dndGlare.style.opacity = '1';
  } else {
    tiltX.set(0); tiltY.set(0);
    dndGlare.style.opacity = '0';
  }
  if (dragging) {
    idle.markInput();
    const u = FORMA.clamp((e.clientX - cr.left) / cr.width, 0, 1);
    setDnd(u > 0.45);
  }
});
window.addEventListener('pointerup', () => { dragging = false; });

setDnd(false);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle && !dragging) {
    const phase = (t % 4.6) < 1.1 ? 0 : 1;
    if (phase !== lastAuto) { lastAuto = phase; setDnd(phase === 1); }
  }
  const v = FORMA.clamp(swS.step(dt), 0, 1.05);
  const breath = 0.72 + 0.28 * Math.sin(t * 3.4);
  moonOrb.style.transform = 'rotate(' + ((1 - v) * -32 + v * Math.sin(t * 2.6) * 4).toFixed(1) + 'deg) scale(' + (0.94 + v * (0.06 + 0.02 * Math.sin(t * 3.4))).toFixed(3) + ')';
  const tw = 0.55 + 0.45 * Math.sin(t * 5.2);
  stA.style.opacity = (v * tw).toFixed(2);
  stB.style.opacity = (v * (1.2 - tw)).toFixed(2);

  const rx = tiltX.step(dt), ry = tiltY.step(dt), hv = hoverS.step(dt);
  dndPill.style.transform = 'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateY(' + (-hv * 2.5).toFixed(2) + 'px)';

  const W = window.innerWidth || 640, H = window.innerHeight || 400;
  ctx.clearRect(0, 0, W, H);
  const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
  const or = moonOrb.getBoundingClientRect();
  const gx = or.left + or.width * 0.5;
  const gy = or.top + or.height * 0.5;
  const a = isDark ? (v * 0.28 * breath + hv * 0.05) : 0.05 * v;
  if (a > 0.005) {
    const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, 114 + hv * 14);
    g.addColorStop(0, 'rgba(59, 130, 246, ' + a.toFixed(3) + ')');
    g.addColorStop(0.52, 'rgba(56, 189, 248, ' + (a * 0.34).toFixed(3) + ')');
    g.addColorStop(1, 'rgba(59, 130, 246, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }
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
    summaryZh: '纯白极简横向亮度阻尼胶囊，电光蓝渐层光柱内嵌旋转舒展太阳矢量与实时亮度百分比。',
    summaryEn: 'Crisp Apple-style pill brightness slider with cobalt-cyan luminous fill, rotating sun rays and live percentage.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'damping', labelZh: '滑条阻尼', labelEn: 'Slider Damping', type: 'range', defaultValue: 22, min: 14, max: 36, step: 2 },
      { key: 'accent', labelZh: '光柱主色', labelEn: 'Beam Blue', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<canvas class="br-bg" id="brCanvas"></canvas>
<div class="br-wrap" id="brWrap">
  <div class="br-track" id="brTrack">
    <div class="br-dots" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
    <div class="br-fill" id="brFill">
      <div class="sun-ic" id="sunIc">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round">
          <circle cx="12" cy="12" r="4" fill="currentColor" stroke="none"/>
          <line x1="12" y1="2.4" x2="12" y2="5.1"/><line x1="12" y1="18.9" x2="12" y2="21.6"/>
          <line x1="2.4" y1="12" x2="5.1" y2="12"/><line x1="18.9" y1="12" x2="21.6" y2="12"/>
          <line x1="5.2" y1="5.2" x2="7.1" y2="7.1"/><line x1="16.9" y1="16.9" x2="18.8" y2="18.8"/>
          <line x1="18.8" y1="5.2" x2="16.9" y2="7.1"/><line x1="7.1" y1="16.9" x2="5.2" y2="18.8"/>
        </svg>
      </div>
      <span class="br-grip"></span>
    </div>
    <span class="br-val mono" id="brVal">22%</span>
  </div>
</div>
`,
    css: `
body { background: #ffffff; }
[data-theme="dark"] body, body[data-theme="dark"] { background: #050608; }
.br-bg {
  position: fixed; inset: 0; width: 100%; height: 100%;
  pointer-events: none; z-index: 0;
}
.br-wrap {
  position: relative; z-index: 2;
  width: min(432px, calc(100% - 32px));
  perspective: 840px;
  user-select: none;
}
.br-track {
  position: relative;
  width: 100%; height: 74px;
  padding: 5px;
  border-radius: 999px;
  background: #f1f5f9;
  border: 1px solid rgba(15, 23, 42, 0.085);
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.085), inset 0 1px 2px rgba(15, 23, 42, 0.04);
  cursor: ew-resize;
  display: flex; align-items: center;
  overflow: hidden;
  will-change: transform;
}
[data-theme="dark"] .br-track {
  background: #141824;
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.56);
}
.br-dots {
  position: absolute; left: 92px; right: 78px; top: 50%;
  transform: translateY(-50%);
  display: flex; justify-content: space-between;
  pointer-events: none;
}
.br-dots i {
  width: 3.5px; height: 3.5px; border-radius: 50%;
  background: rgba(100, 116, 139, 0.28);
}
.br-fill {
  position: relative; z-index: 1;
  height: 62px; min-width: 78px;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--accent), #38bdf8 66%, #67e8f9);
  box-shadow: 0 6px 22px color-mix(in srgb, var(--accent) 42%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.38);
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 15px 0 18px;
  will-change: width;
}
.sun-ic {
  width: 28px; height: 28px;
  display: grid; place-items: center;
  color: #ffffff; flex-shrink: 0;
  will-change: transform;
}
.br-grip {
  width: 3.5px; height: 22px; border-radius: 99px;
  background: rgba(255, 255, 255, 0.78);
  flex-shrink: 0;
  transition: opacity 180ms ease;
}
.br-val {
  position: absolute; right: 22px; top: 50%; transform: translateY(-50%);
  z-index: 2; pointer-events: none;
  font-size: 13.5px; font-weight: 700; color: #475569;
  transition: color 200ms ease, text-shadow 200ms ease;
}
[data-theme="dark"] .br-val { color: #cbd5e1; }
.br-val.over { color: #ffffff; text-shadow: 0 1px 6px rgba(15, 23, 42, 0.42); }
`,
    js: `
const canvas = document.getElementById('brCanvas');
const ctx = canvas.getContext('2d');
const track = document.getElementById('brTrack');
const fill = document.getElementById('brFill');
const sunIc = document.getElementById('sunIc');
const brVal = document.getElementById('brVal');

let params = Object.assign({}, FORMA.params);
const valS = new FORMA.Spring(0.22, { stiffness: 170, damping: Number(params.damping) || 22 });
const hoverS = new FORMA.Spring(0, { stiffness: 180, damping: 22 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  valS.damping = Number(params.damping) || 22;
});

const idle = FORMA.createIdleController(stage, 3000);
let dragging = false;
let ptrX = 0.5;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
  canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function scrub(clientX) {
  const r = track.getBoundingClientRect();
  valS.set(FORMA.clamp((clientX - r.left) / r.width, 0.14, 1));
}

track.addEventListener('pointerdown', (e) => { idle.markInput(); dragging = true; scrub(e.clientX); });
window.addEventListener('pointermove', (e) => {
  const W = window.innerWidth || 640;
  ptrX = FORMA.clamp(e.clientX / W, 0, 1);
  const cr = track.getBoundingClientRect();
  const inside = e.clientX >= cr.left - 34 && e.clientX <= cr.right + 34 && e.clientY >= cr.top - 34 && e.clientY <= cr.bottom + 34;
  hoverS.set(inside ? 1 : 0);
  if (dragging) { idle.markInput(); scrub(e.clientX); }
});
window.addEventListener('pointerup', () => { dragging = false; });

const brGrip = fill.querySelector('.br-grip');
FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle && !dragging) {
    const cyc = t % 5.2;
    let target;
    if (cyc < 1.0) target = 0.22;
    else if (cyc < 2.8) target = 0.22 + ((cyc - 1.0) / 1.8) * 0.62;
    else if (cyc < 4.1) target = 0.84;
    else target = 0.84 - ((cyc - 4.1) / 1.1) * 0.62;
    valS.set(target);
  }
  const v = FORMA.clamp(valS.step(dt), 0.14, 1);
  const innerW = Math.max(200, (track.clientWidth || 422) - 10);
  const fillW = Math.max(78, v * innerW);
  fill.style.width = fillW.toFixed(1) + 'px';

  const deg = v * 150;
  const sc = 0.86 + v * 0.24;
  sunIc.style.transform = 'rotate(' + deg.toFixed(1) + 'deg) scale(' + sc.toFixed(3) + ')';
  brVal.textContent = Math.round(v * 100) + '%';
  brVal.classList.toggle('over', v > 0.84);
  if (brGrip) brGrip.style.opacity = v > 0.78 ? '0' : '1';

  const hv = hoverS.step(dt);
  track.style.transform = 'translateY(' + (-hv * 2.5).toFixed(2) + 'px)';

  const W = window.innerWidth || 640, H = window.innerHeight || 400;
  ctx.clearRect(0, 0, W, H);
  const gx = W * (0.28 + v * 0.36) + (ptrX - 0.5) * 28 * hv;
  const gy = H * 0.5;
  const a = 0.045 + v * 0.09 + hv * 0.045;
  const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, 128 + v * 36 + hv * 14);
  g.addColorStop(0, 'rgba(56, 189, 248, ' + a.toFixed(3) + ')');
  g.addColorStop(0.55, 'rgba(59, 130, 246, ' + (a * 0.35).toFixed(3) + ')');
  g.addColorStop(1, 'rgba(56, 189, 248, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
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
    summaryZh: '雕塑级暗黑飞行模式超大胶囊开关，起飞滑行时拉出流光尾流并将机身点亮为纯白电光蓝航标。',
    summaryEn: 'Sculpted dark obsidian airplane toggle launching with luminous slipstream trails into vibrant cobalt flight mode.',
    tags: ['暗黑质感', '暗色模式', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'stiffness', labelZh: '起飞弹力', labelEn: 'Takeoff Spring', type: 'range', defaultValue: 210, min: 120, max: 400, step: 20 },
      { key: 'accent', labelZh: '航迹蓝光', labelEn: 'Flight Blue', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<canvas class="air-bg" id="airCanvas"></canvas>
<div class="air-wrap" id="airWrap">
  <button class="air-track" id="airTrack" type="button" aria-label="Toggle Airplane Mode">
    <span class="air-fill" id="airFill"></span>
    <span class="air-dashes" id="airDashes"><i></i><i></i><i></i></span>
    <span class="slipstream" id="slipstream"><i></i><i></i><i></i></span>
    <span class="plane-knob" id="planeKnob">
      <svg width="42" height="42" viewBox="0 0 24 24" fill="currentColor"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/></svg>
    </span>
  </button>
</div>
`,
    css: `
body { background: #050608; }
[data-theme="light"] body, body[data-theme="light"] { background: #f8f9fb; }
.air-bg {
  position: fixed; inset: 0; width: 100%; height: 100%;
  pointer-events: none; z-index: 0;
}
.air-wrap {
  position: relative; z-index: 2;
  display: inline-flex; align-items: center; justify-content: center;
  perspective: 900px;
  user-select: none;
}
.air-track {
  position: relative;
  width: 288px; height: 124px; border-radius: 999px;
  border: 1.5px solid rgba(148, 188, 255, 0.18);
  background: linear-gradient(180deg, #141a29, #0b0f19);
  box-shadow: 0 28px 70px rgba(0, 0, 0, 0.72), inset 0 2px 8px rgba(0, 0, 0, 0.6);
  cursor: pointer; overflow: hidden; padding: 0;
  will-change: transform;
  transition: border-color 280ms ease;
}
.air-track.on { border-color: rgba(147, 197, 253, 0.52); }
[data-theme="light"] .air-track {
  background: linear-gradient(180deg, #e2e8f0, #cbd5e1);
  border-color: rgba(15, 23, 42, 0.12);
  box-shadow: 0 16px 38px rgba(15, 23, 42, 0.14);
}
.air-fill {
  position: absolute; inset: 0; border-radius: 999px;
  background: linear-gradient(90deg, #172554, var(--accent) 56%, #3b82f6);
  opacity: 0; will-change: opacity;
}
.air-dashes {
  position: absolute; left: 66px; top: 50%; transform: translateY(-50%);
  display: flex; gap: 14px; pointer-events: none;
  will-change: opacity;
}
.air-dashes i {
  display: block; width: 10px; height: 2.5px; border-radius: 99px;
  background: rgba(191, 219, 254, 0.48);
}
.slipstream {
  position: absolute; top: 50%; left: 0;
  width: 82px; height: 42px; margin-top: -21px;
  display: flex; flex-direction: column; justify-content: space-between; align-items: flex-end;
  pointer-events: none; will-change: transform, opacity;
}
.slipstream i {
  display: block; height: 3px; border-radius: 99px;
  background: linear-gradient(90deg, transparent, rgba(224, 242, 254, 0.96));
  box-shadow: 0 0 10px rgba(147, 197, 253, 0.9);
}
.slipstream i:nth-child(1) { width: 52px; }
.slipstream i:nth-child(2) { width: 80px; }
.slipstream i:nth-child(3) { width: 42px; }
.plane-knob {
  position: absolute; top: 10px; left: 10px;
  width: 102px; height: 102px; border-radius: 50%;
  background: linear-gradient(145deg, #2d3748, #181f2e);
  border: 1.5px solid rgba(255, 255, 255, 0.16);
  color: #cbd5e1;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.54), inset 0 1.5px 2px rgba(255, 255, 255, 0.18);
  display: grid; place-items: center;
  will-change: transform;
  transition: background 260ms ease, color 240ms ease, box-shadow 260ms ease, border-color 260ms ease;
}
.air-track.on .plane-knob {
  background: #ffffff;
  border-color: rgba(255, 255, 255, 0.95);
  color: var(--accent);
  box-shadow: 0 0 38px rgba(147, 197, 253, 0.7), 0 8px 22px rgba(0, 0, 0, 0.36);
}
`,
    js: `
const canvas = document.getElementById('airCanvas');
const ctx = canvas.getContext('2d');
const track = document.getElementById('airTrack');
const airFill = document.getElementById('airFill');
const airDashes = document.getElementById('airDashes');
const slipstream = document.getElementById('slipstream');
const knob = document.getElementById('planeKnob');

let params = Object.assign({}, FORMA.params);
const airS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 210, damping: 21 });
const tiltX = new FORMA.Spring(0, { stiffness: 190, damping: 24 });
const tiltY = new FORMA.Spring(0, { stiffness: 190, damping: 24 });
const hoverS = new FORMA.Spring(0, { stiffness: 180, damping: 22 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  airS.stiffness = Number(params.stiffness) || 210;
});

const idle = FORMA.createIdleController(stage, 3000);
let on = false;
let lastAuto = -1;
let dragging = false;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
  canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function setAir(v) {
  on = v;
  track.classList.toggle('on', on);
  airS.set(on ? 1 : 0);
}

track.addEventListener('pointerdown', () => { idle.markInput(); dragging = true; setAir(!on); });
window.addEventListener('pointermove', (e) => {
  const cr = track.getBoundingClientRect();
  const inside = e.clientX >= cr.left - 34 && e.clientX <= cr.right + 34 && e.clientY >= cr.top - 34 && e.clientY <= cr.bottom + 34;
  hoverS.set(inside ? 1 : 0);
  if (inside) {
    const nx = FORMA.clamp((e.clientX - cr.left) / cr.width, 0, 1);
    const ny = FORMA.clamp((e.clientY - cr.top) / cr.height, 0, 1);
    tiltY.set((nx - 0.5) * 10);
    tiltX.set((0.5 - ny) * 8);
  } else {
    tiltX.set(0); tiltY.set(0);
  }
  if (dragging) {
    idle.markInput();
    const u = FORMA.clamp((e.clientX - cr.left) / cr.width, 0, 1);
    setAir(u > 0.5);
  }
});
window.addEventListener('pointerup', () => { dragging = false; });

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle && !dragging) {
    const cyc = t % 5.0;
    const phase = (cyc >= 1.0 && cyc < 4.0) ? 1 : 0;
    if (phase !== lastAuto) { lastAuto = phase; setAir(phase === 1); }
  }
  const v = airS.step(dt);
  const clamped = FORMA.clamp(v, 0, 1);
  const x = v * 164;
  const rot = 90 - Math.sin(clamped * Math.PI) * 14;
  knob.style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,0) rotate(' + rot.toFixed(1) + 'deg)';
  airFill.style.opacity = clamped.toFixed(3);
  airDashes.style.opacity = (clamped * 0.78).toFixed(3);

  const speed = Math.min(1, Math.abs(airS.velocity) * 0.44 + (clamped > 0.15 && clamped < 0.92 ? 0.55 : 0));
  slipstream.style.opacity = (speed * 0.95).toFixed(3);
  slipstream.style.transform = 'translateX(' + (x - 58).toFixed(1) + 'px)';

  const rx = tiltX.step(dt), ry = tiltY.step(dt), hv = hoverS.step(dt);
  track.style.transform = 'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateY(' + (-hv * 2.5).toFixed(2) + 'px)';

  const W = window.innerWidth || 640, H = window.innerHeight || 400;
  ctx.clearRect(0, 0, W, H);
  const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
  const gx = W * (0.43 + clamped * 0.14);
  const gy = H * 0.5;
  const a = isDark ? (clamped * 0.28 + hv * 0.05) : 0.06 * clamped;
  if (a > 0.005) {
    const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, 135 + hv * 18);
    g.addColorStop(0, 'rgba(37, 99, 235, ' + a.toFixed(3) + ')');
    g.addColorStop(0.52, 'rgba(56, 189, 248, ' + (a * 0.34).toFixed(3) + ')');
    g.addColorStop(1, 'rgba(37, 99, 235, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }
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
    summaryZh: '暗黑悬浮极简录屏胶囊，内嵌电光蓝脉冲灯、三轨微型声波与等宽秒表，支持暂停与停止切换。',
    summaryEn: 'Compact dark floating recording capsule with glowing blue REC beacon, 3-bar live audio wave and pause/stop.',
    tags: ['暗黑质感', '暗色模式', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'startSec', labelZh: '起始秒数', labelEn: 'Start Seconds', type: 'range', defaultValue: 12, min: 0, max: 55, step: 1, unit: 's' },
      { key: 'accent', labelZh: '录制光色', labelEn: 'REC Blue', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
<canvas class="rec-bg" id="recCanvas"></canvas>
<div class="rec-wrap" id="recWrap">
  <div class="rec-pill" id="recPill">
    <span class="rec-orb" id="recOrb">
      <span class="rec-halo" id="recHalo"></span>
      <span class="rec-core" id="recCore"></span>
    </span>
    <span class="eq-bars" id="eqBars"><i></i><i></i><i></i></span>
    <span class="rec-time mono" id="recTime">00:12</span>
    <span class="rec-ctrls">
      <button class="ctrl-btn" id="pauseBtn" type="button" aria-label="Pause or resume">
        <svg id="icPause" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="4" width="5" height="16" rx="1.5"/><rect x="14" y="4" width="5" height="16" rx="1.5"/></svg>
        <svg id="icPlay" width="13" height="13" viewBox="0 0 24 24" fill="currentColor" style="display:none"><polygon points="6,4 20,12 6,20"/></svg>
      </button>
      <button class="ctrl-btn stop" id="stopBtn" type="button" aria-label="Stop or restart"><i class="sq"></i></button>
    </span>
  </div>
</div>
`,
    css: `
body { background: #040507; }
[data-theme="light"] body, body[data-theme="light"] { background: #f8f9fb; }
.rec-bg {
  position: fixed; inset: 0; width: 100%; height: 100%;
  pointer-events: none; z-index: 0;
}
.rec-wrap {
  position: relative; z-index: 2;
  display: inline-flex; align-items: center; justify-content: center;
  perspective: 840px;
  user-select: none;
}
.rec-pill {
  position: relative;
  display: inline-flex; align-items: center; gap: 16px;
  height: 76px; padding: 0 14px 0 15px;
  border-radius: 999px;
  background: linear-gradient(180deg, rgba(19, 25, 39, 0.96), rgba(10, 13, 21, 0.98));
  border: 1px solid rgba(148, 188, 255, 0.16);
  box-shadow: 0 26px 62px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.08);
  color: #f8fafc; cursor: pointer;
  will-change: transform;
}
[data-theme="light"] .rec-pill {
  background: #ffffff; border-color: rgba(15, 23, 42, 0.09);
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.1); color: #0f172a;
}
.rec-orb {
  position: relative; width: 46px; height: 46px; border-radius: 50%;
  background: color-mix(in srgb, var(--accent) 20%, rgba(15, 23, 42, 0.72));
  border: 1px solid color-mix(in srgb, var(--accent) 46%, transparent);
  display: grid; place-items: center; flex-shrink: 0;
  transition: background-color 240ms ease, border-color 240ms ease;
}
.rec-pill.paused .rec-orb {
  background: rgba(148, 163, 184, 0.1);
  border-color: rgba(148, 163, 184, 0.2);
}
.rec-halo {
  position: absolute; inset: 6px; border-radius: 50%;
  background: var(--accent); will-change: transform, opacity;
}
.rec-core {
  position: relative; z-index: 1;
  width: 12px; height: 12px; border-radius: 50%;
  background: #e0f2fe;
  box-shadow: 0 0 16px var(--accent);
  transition: background-color 220ms ease, box-shadow 220ms ease;
}
.rec-pill.paused .rec-core { background: #64748b; box-shadow: none; }
.eq-bars {
  display: inline-flex; align-items: center; gap: 3px;
  height: 22px; width: 18px; justify-content: center;
}
.eq-bars i {
  display: block; width: 3px; height: 18px; border-radius: 99px;
  background: var(--accent); opacity: 0.9;
  transform-origin: center center; will-change: transform;
  transition: background-color 200ms ease;
}
.rec-pill.paused .eq-bars i { background: #475569; opacity: 0.45; }
.rec-time {
  font-size: 20px; font-weight: 700; letter-spacing: 0.03em;
  min-width: 72px; color: inherit;
}
.rec-pill.paused .rec-time { color: #94a3b8; }
.rec-ctrls { display: inline-flex; align-items: center; gap: 8px; margin-left: 10px; }
.ctrl-btn {
  width: 44px; height: 44px; border-radius: 50%;
  border: 1px solid rgba(148, 188, 255, 0.16);
  background: rgba(255, 255, 255, 0.06);
  color: #cbd5e1; display: grid; place-items: center;
  cursor: pointer; padding: 0;
  transition: background-color 200ms ease, border-color 200ms ease, color 200ms ease, transform 120ms ease;
}
.ctrl-btn:active { transform: scale(0.92); }
.ctrl-btn.active {
  background: color-mix(in srgb, var(--accent) 24%, rgba(15, 23, 42, 0.72));
  border-color: color-mix(in srgb, var(--accent) 62%, transparent);
  color: #e0f2fe;
}
.ctrl-btn.stop {
  background: color-mix(in srgb, var(--accent) 18%, rgba(15, 23, 42, 0.8));
  border-color: color-mix(in srgb, var(--accent) 42%, transparent);
}
.ctrl-btn.stop .sq {
  display: block; width: 12px; height: 12px; border-radius: 3px;
  background: var(--accent);
  box-shadow: 0 0 12px color-mix(in srgb, var(--accent) 76%, transparent);
}
`,
    js: `
const canvas = document.getElementById('recCanvas');
const ctx = canvas.getContext('2d');
const recPill = document.getElementById('recPill');
const recOrb = document.getElementById('recOrb');
const recHalo = document.getElementById('recHalo');
const eqBars = Array.from(document.querySelectorAll('#eqBars i'));
const recTime = document.getElementById('recTime');
const pauseBtn = document.getElementById('pauseBtn');
const icPause = document.getElementById('icPause');
const icPlay = document.getElementById('icPlay');
const stopBtn = document.getElementById('stopBtn');

let params = Object.assign({}, FORMA.params);
let sec = Number(params.startSec) || 12;
let paused = false;

const tiltY = new FORMA.Spring(0, { stiffness: 190, damping: 24 });
const hoverS = new FORMA.Spring(0, { stiffness: 180, damping: 22 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  sec = Number(params.startSec) || 12;
});

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
  canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function syncPaused() {
  recPill.classList.toggle('paused', paused);
  pauseBtn.classList.toggle('active', paused);
  icPause.style.display = paused ? 'none' : 'block';
  icPlay.style.display = paused ? 'block' : 'none';
}

function togglePause() {
  paused = !paused;
  syncPaused();
}

pauseBtn.addEventListener('click', (e) => { e.stopPropagation(); togglePause(); });
recPill.addEventListener('click', togglePause);
stopBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  sec = 0;
  paused = false;
  syncPaused();
});

window.addEventListener('pointermove', (e) => {
  const cr = recPill.getBoundingClientRect();
  const inside = e.clientX >= cr.left - 34 && e.clientX <= cr.right + 34 && e.clientY >= cr.top - 34 && e.clientY <= cr.bottom + 34;
  hoverS.set(inside ? 1 : 0);
  if (inside) {
    const nx = FORMA.clamp((e.clientX - cr.left) / cr.width, 0, 1);
    tiltY.set((nx - 0.5) * 8);
  } else {
    tiltY.set(0);
  }
});

syncPaused();

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (!paused) sec += dt;
  const s = Math.floor(sec);
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  recTime.textContent = mm + ':' + ss;

  const p = (t * 1.15) % 1;
  recHalo.style.transform = 'scale(' + (0.85 + p * 1.15).toFixed(2) + ')';
  recHalo.style.opacity = paused ? '0' : ((1 - p) * 0.58).toFixed(3);

  eqBars.forEach((b, i) => {
    const sy = paused ? 0.14 : (0.28 + 0.72 * Math.abs(Math.sin(t * (5.4 + i * 1.9) + i * 1.3)));
    b.style.transform = 'scaleY(' + sy.toFixed(3) + ')';
  });

  const hv = hoverS.step(dt), ry = tiltY.step(dt);
  recPill.style.transform = 'rotateY(' + ry.toFixed(2) + 'deg) translateY(' + (-hv * 2).toFixed(2) + 'px)';

  const W = window.innerWidth || 640, H = window.innerHeight || 400;
  ctx.clearRect(0, 0, W, H);
  const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
  const or = recOrb.getBoundingClientRect();
  const gx = or.left + or.width * 0.5, gy = or.top + or.height * 0.5;
  const a = isDark ? ((paused ? 0.03 : 0.22) + hv * 0.04) : 0.04;
  const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, 92 + hv * 12);
  g.addColorStop(0, 'rgba(56, 189, 248, ' + a.toFixed(3) + ')');
  g.addColorStop(0.55, 'rgba(59, 130, 246, ' + (a * 0.34).toFixed(3) + ')');
  g.addColorStop(1, 'rgba(56, 189, 248, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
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
    summaryZh: '纯白极简日程会议提醒卡，展示 Design Critique 与倒数状态徽章，入会后按钮丝滑形变为冰蓝 Joined ✓。',
    summaryEn: 'Crisp white calendar reminder card transitioning In 2m -> Live with morphing Join -> Joined ✓ pill.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '入会蓝主色', labelEn: 'Join Blue', type: 'color', defaultValue: '#2563eb' },
      { key: 'speed', labelZh: '演示速率', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1 },
    ],
    html: `
<canvas class="meet-bg" id="meetCanvas"></canvas>
<div class="meet-wrap" id="meetWrap">
  <div class="meet-card" id="meetCard">
    <div class="cal-stripe"></div>
    <div class="m-body">
      <div class="m-title">Design Critique</div>
      <div class="m-meta">
        <span class="m-time mono">14:00</span>
        <span class="m-pill mono" id="mPill"><i></i><span id="mPillTxt">In 2m</span></span>
      </div>
    </div>
    <button class="join-btn" id="joinBtn" type="button">
      <span id="joinLbl">Join</span>
    </button>
  </div>
</div>
`,
    css: `
body { background: #f8f9fb; }
[data-theme="dark"] body, body[data-theme="dark"] { background: #050608; }
.meet-bg {
  position: fixed; inset: 0; width: 100%; height: 100%;
  pointer-events: none; z-index: 0;
}
.meet-wrap {
  position: relative; z-index: 2;
  width: min(464px, calc(100% - 32px));
  perspective: 860px;
  user-select: none;
}
.meet-card {
  width: 100%;
  height: 98px;
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.085);
  border-radius: 24px;
  padding: 0 20px 0 22px;
  box-shadow: 0 18px 46px rgba(15, 23, 42, 0.085), 0 3px 8px rgba(15, 23, 42, 0.035);
  display: flex; align-items: center; gap: 16px;
  cursor: pointer;
  will-change: transform;
}
[data-theme="dark"] .meet-card {
  background: #0f1420;
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.56);
}
.cal-stripe {
  width: 4.5px; height: 48px; border-radius: 99px;
  background: linear-gradient(180deg, #60a5fa, var(--accent));
  flex-shrink: 0;
}
.m-body { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 6px; }
.m-title { font-size: 17px; font-weight: 700; color: #0f172a; letter-spacing: -0.015em; }
[data-theme="dark"] .m-title { color: #f8fafc; }
.m-meta { display: flex; align-items: center; gap: 10px; }
.m-time { font-size: 13px; color: #64748b; font-weight: 600; }
.m-pill {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 3.5px 10px; border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 12%, #ffffff);
  color: #2563eb;
  font-size: 11.5px; font-weight: 700;
}
.m-pill i { width: 5.5px; height: 5.5px; border-radius: 50%; background: currentColor; }
.join-btn {
  height: 48px; min-width: 106px; padding: 0 24px;
  border-radius: 999px;
  border: 1px solid transparent;
  background: linear-gradient(135deg, #3b82f6, var(--accent));
  color: #ffffff;
  font-size: 15px; font-weight: 700; cursor: pointer;
  white-space: nowrap; flex-shrink: 0;
  box-shadow: 0 10px 28px color-mix(in srgb, var(--accent) 42%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.3);
  will-change: transform;
  transition: background 240ms ease, color 220ms ease, border-color 220ms ease, box-shadow 240ms ease;
}
.join-btn.joined {
  background: color-mix(in srgb, var(--accent) 12%, #ffffff);
  border-color: color-mix(in srgb, var(--accent) 38%, transparent);
  color: #2563eb;
  box-shadow: none;
}
[data-theme="dark"] .join-btn.joined { background: rgba(59, 130, 246, 0.18); color: #93c5fd; }
`,
    js: `
const canvas = document.getElementById('meetCanvas');
const ctx = canvas.getContext('2d');
const meetCard = document.getElementById('meetCard');
const mPillTxt = document.getElementById('mPillTxt');
const mDot = document.querySelector('#mPill i');
const joinBtn = document.getElementById('joinBtn');
const joinLbl = document.getElementById('joinLbl');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 3200);

const btnS = new FORMA.Spring(1, { stiffness: 320, damping: 18 });
const hoverS = new FORMA.Spring(0, { stiffness: 180, damping: 22 });
const tiltY = new FORMA.Spring(0, { stiffness: 190, damping: 24 });

let joined = false;
let lastAuto = -1;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
  canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function setJoined(v) {
  joined = v;
  joinBtn.classList.toggle('joined', joined);
  joinLbl.textContent = joined ? 'Joined ✓' : 'Join';
  mPillTxt.textContent = joined ? 'Live' : 'In 2m';
  btnS.impulse(2.4);
}

function toggleJoin() {
  idle.markInput();
  setJoined(!joined);
}

joinBtn.addEventListener('click', (e) => { e.stopPropagation(); toggleJoin(); });
meetCard.addEventListener('click', toggleJoin);

window.addEventListener('pointermove', (e) => {
  const cr = meetCard.getBoundingClientRect();
  const inside = e.clientX >= cr.left - 34 && e.clientX <= cr.right + 34 && e.clientY >= cr.top - 34 && e.clientY <= cr.bottom + 34;
  hoverS.set(inside ? 1 : 0);
  if (inside) {
    const nx = FORMA.clamp((e.clientX - cr.left) / cr.width, 0, 1);
    tiltY.set((nx - 0.5) * 6.5);
  } else {
    tiltY.set(0);
  }
});

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.speed) || 1.0;
  if (idle.idle) {
    const phase = ((t * spd) % 5.6) >= 3.2 ? 1 : 0;
    if (phase !== lastAuto) { lastAuto = phase; setJoined(phase === 1); }
  }
  const pulse = 0.5 + 0.5 * Math.sin(t * 3.8);
  mDot.style.opacity = joined ? (0.45 + 0.55 * Math.abs(Math.sin(t * 6))).toFixed(2) : (0.55 + 0.45 * pulse).toFixed(2);
  joinBtn.style.transform = 'scale(' + btnS.step(dt).toFixed(3) + ')';

  const hv = hoverS.step(dt), ry = tiltY.step(dt);
  meetCard.style.transform = 'rotateY(' + ry.toFixed(2) + 'deg) translateY(' + (-hv * 2.5).toFixed(2) + 'px)';

  const W = window.innerWidth || 640, H = window.innerHeight || 400;
  ctx.clearRect(0, 0, W, H);
  const br = joinBtn.getBoundingClientRect();
  const gx = br.left + br.width * 0.5, gy = br.top + br.height * 0.5;
  const a = (joined ? 0.03 : 0.08 + pulse * 0.035) + hv * 0.04;
  const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, 92 + hv * 12);
  g.addColorStop(0, 'rgba(37, 99, 235, ' + a.toFixed(3) + ')');
  g.addColorStop(1, 'rgba(37, 99, 235, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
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
    summaryZh: '暗黑悬浮导出工具条（SVG / PNG / MP4 / HTML），蓝光底线滑块无缝切换格式并激发 Export 按钮镜面扫光。',
    summaryEn: 'Dark floating SVG / PNG / MP4 / HTML segmented toolbar with cyan underline slider and shimmering Export CTA.',
    tags: ['暗黑质感', '暗色模式', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'stiffness', labelZh: '滑块刚度', labelEn: 'Pill Spring', type: 'range', defaultValue: 300, min: 160, max: 480, step: 20 },
      { key: 'accent', labelZh: '导出光色', labelEn: 'Export Blue', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<canvas class="exp-bg" id="expCanvas"></canvas>
<div class="exp-wrap" id="expWrap">
  <div class="exp-bar" id="expBar">
    <div class="fmt-seg" id="fmtSeg">
      <div class="fmt-bg" id="fmtBg"><i></i></div>
      <button class="f-btn mono active" data-i="0" type="button">SVG</button>
      <button class="f-btn mono" data-i="1" type="button">PNG</button>
      <button class="f-btn mono" data-i="2" type="button">MP4</button>
      <button class="f-btn mono" data-i="3" type="button">HTML</button>
    </div>
    <button class="exp-btn" id="expBtn" type="button">
      <span class="sheen" id="sheen"></span>
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><polyline points="7 11 12 16 17 11"/><path d="M5 20h14"/></svg>
      <span id="expLbl">Export</span>
    </button>
  </div>
</div>
`,
    css: `
body { background: #050608; }
[data-theme="light"] body, body[data-theme="light"] { background: #f8f9fb; }
.exp-bg {
  position: fixed; inset: 0; width: 100%; height: 100%;
  pointer-events: none; z-index: 0;
}
.exp-wrap {
  position: relative; z-index: 2;
  display: inline-flex; align-items: center; justify-content: center;
  perspective: 860px;
  user-select: none;
}
.exp-bar {
  position: relative;
  display: flex; align-items: center; gap: 14px;
  padding: 9px 10px 9px 10px;
  border-radius: 22px;
  background: linear-gradient(180deg, rgba(16, 22, 35, 0.96), rgba(9, 13, 21, 0.98));
  border: 1px solid rgba(148, 188, 255, 0.16);
  box-shadow: 0 26px 62px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.08);
  will-change: transform;
}
[data-theme="light"] .exp-bar {
  background: #ffffff; border-color: rgba(15, 23, 42, 0.09);
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.09);
}
.fmt-seg {
  position: relative;
  display: grid; grid-template-columns: repeat(4, 72px);
  padding: 2px;
}
.fmt-bg {
  position: absolute; top: 2px; left: 2px;
  width: 72px; height: calc(100% - 4px);
  border-radius: 13px;
  background: rgba(255, 255, 255, 0.09);
  border: 1px solid rgba(148, 188, 255, 0.18);
  display: flex; align-items: flex-end; justify-content: center;
  padding-bottom: 5px;
  will-change: transform;
}
[data-theme="light"] .fmt-bg { background: #f1f5f9; border-color: rgba(15, 23, 42, 0.08); }
.fmt-bg i {
  display: block; width: 22px; height: 2.5px; border-radius: 99px;
  background: #38bdf8; box-shadow: 0 0 10px #38bdf8;
}
.f-btn {
  position: relative; z-index: 1;
  height: 52px; border: 0; background: transparent; cursor: pointer;
  font-size: 13px; font-weight: 700; letter-spacing: 0.04em;
  color: #64748b; transition: color 180ms ease;
}
.f-btn.active { color: #ffffff; }
[data-theme="light"] .f-btn.active { color: #0f172a; }
.exp-btn {
  position: relative; overflow: hidden;
  height: 52px; padding: 0 24px;
  border-radius: 14px;
  border: 1px solid rgba(191, 219, 254, 0.5);
  background: linear-gradient(135deg, var(--accent), #38bdf8);
  color: #ffffff;
  display: inline-flex; align-items: center; gap: 8px;
  font-size: 15px; font-weight: 700; cursor: pointer;
  box-shadow: 0 8px 28px color-mix(in srgb, var(--accent) 58%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.36);
  will-change: transform;
}
.sheen {
  position: absolute; top: -10px; bottom: -10px; left: -44px; width: 38px;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.68), transparent);
  transform: skewX(-22deg);
  pointer-events: none; opacity: 0;
  will-change: transform, opacity;
}
`,
    js: `
const canvas = document.getElementById('expCanvas');
const ctx = canvas.getContext('2d');
const expBar = document.getElementById('expBar');
const fmtSeg = document.getElementById('fmtSeg');
const btns = Array.from(document.querySelectorAll('.f-btn'));
const fmtBg = document.getElementById('fmtBg');
const expBtn = document.getElementById('expBtn');
const expLbl = document.getElementById('expLbl');
const sheen = document.getElementById('sheen');

let params = Object.assign({}, FORMA.params);
const xS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 300, damping: 24 });
const btnS = new FORMA.Spring(1, { stiffness: 360, damping: 18 });
const tiltY = new FORMA.Spring(0, { stiffness: 190, damping: 24 });
const hoverS = new FORMA.Spring(0, { stiffness: 180, damping: 22 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  xS.stiffness = Number(params.stiffness) || 300;
});

const idle = FORMA.createIdleController(stage, 3000);
let sel = 0;
let lastAuto = -1;
let sheenP = 1;
let doneTimer = 0;
let dragging = false;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
  canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function pick(i) {
  sel = ((i % 4) + 4) % 4;
  btns.forEach((b, idx) => b.classList.toggle('active', idx === sel));
  xS.set(sel);
  sheenP = 0;
}

btns.forEach((b) => b.addEventListener('pointerdown', (e) => {
  e.stopPropagation();
  idle.markInput();
  dragging = true;
  pick(Number(b.dataset.i));
}));
expBtn.addEventListener('pointerdown', (e) => {
  e.stopPropagation();
  idle.markInput();
  btnS.impulse(2.8);
  sheenP = 0;
  doneTimer = 1.0;
  expLbl.textContent = 'Saved ✓';
});
expBar.addEventListener('pointerdown', () => { idle.markInput(); dragging = true; pick(sel + 1); });

window.addEventListener('pointermove', (e) => {
  const cr = expBar.getBoundingClientRect();
  const inside = e.clientX >= cr.left - 34 && e.clientX <= cr.right + 34 && e.clientY >= cr.top - 34 && e.clientY <= cr.bottom + 34;
  hoverS.set(inside ? 1 : 0);
  if (inside) {
    const nx = FORMA.clamp((e.clientX - cr.left) / cr.width, 0, 1);
    tiltY.set((nx - 0.5) * 8);
  } else {
    tiltY.set(0);
  }
  if (dragging) {
    idle.markInput();
    const sr = fmtSeg.getBoundingClientRect();
    const idx = FORMA.clamp(Math.floor(((e.clientX - sr.left) / sr.width) * 4), 0, 3);
    if (idx !== sel) pick(idx);
  }
});
window.addEventListener('pointerup', () => { dragging = false; });

pick(0);
xS.snap(0);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle && !dragging) {
    const cyc = t % 4.8;
    const step = cyc < 1.1 ? 0 : (cyc < 2.25 ? 2 : (cyc < 3.45 ? 3 : 1));
    if (step !== lastAuto) { lastAuto = step; pick(step); }
  }
  if (doneTimer > 0) {
    doneTimer -= dt;
    if (doneTimer <= 0) expLbl.textContent = 'Export';
  }
  if (sheenP < 1) {
    sheenP = Math.min(1, sheenP + dt * 1.9);
    sheen.style.opacity = Math.sin(sheenP * Math.PI).toFixed(3);
    sheen.style.transform = 'translateX(' + (sheenP * 180).toFixed(1) + 'px) skewX(-22deg)';
  } else {
    sheen.style.opacity = '0';
  }
  fmtBg.style.transform = 'translateX(' + (xS.step(dt) * 72).toFixed(2) + 'px)';
  expBtn.style.transform = 'scale(' + btnS.step(dt).toFixed(3) + ')';

  const hv = hoverS.step(dt), ry = tiltY.step(dt);
  expBar.style.transform = 'rotateY(' + ry.toFixed(2) + 'deg) translateY(' + (-hv * 2).toFixed(2) + 'px)';

  const W = window.innerWidth || 640, H = window.innerHeight || 400;
  ctx.clearRect(0, 0, W, H);
  const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
  const br = expBtn.getBoundingClientRect();
  const gx = br.left + br.width * 0.5, gy = br.top + br.height * 0.5;
  const a = isDark ? (0.25 + hv * 0.05) : 0.05;
  const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, 108 + hv * 14);
  g.addColorStop(0, 'rgba(37, 99, 235, ' + a.toFixed(3) + ')');
  g.addColorStop(0.55, 'rgba(56, 189, 248, ' + (a * 0.34).toFixed(3) + ')');
  g.addColorStop(1, 'rgba(37, 99, 235, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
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
    summaryZh: '暗黑悬浮无线连接胶囊，电光蓝徽章递进扫描信号弧后锁定 Studio 5G，并支持点击开关断开。',
    summaryEn: 'Dark floating Wi-Fi capsule sweeping concentric signal arcs into Studio 5G locked state and Off toggle.',
    tags: ['暗黑质感', '暗色模式', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'scanSpeed', labelZh: '扫描频率', labelEn: 'Scan Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '信号蓝光', labelEn: 'Signal Blue', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<canvas class="wifi-bg" id="wifiCanvas"></canvas>
<div class="wifi-wrap" id="wifiWrap">
  <button class="wifi-pill" id="wifiPill" type="button" aria-label="Toggle Wi-Fi">
    <span class="wifi-orb" id="wifiOrb">
      <svg width="31" height="31" viewBox="0 0 24 24" fill="none" stroke-linecap="round">
        <path id="arc3" d="M2.6 8.8a13.6 13.6 0 0 1 18.8 0" stroke="currentColor" stroke-width="2.2"/>
        <path id="arc2" d="M6 12.2a9.1 9.1 0 0 1 12 0" stroke="currentColor" stroke-width="2.2"/>
        <path id="arc1" d="M9.3 15.6a4.5 4.5 0 0 1 5.4 0" stroke="currentColor" stroke-width="2.2"/>
        <circle id="arc0" cx="12" cy="19" r="1.75" fill="currentColor"/>
      </svg>
    </span>
    <span class="wifi-meta">
      <span class="w-title">Wi-Fi</span>
      <span class="w-sub" id="wSub">Off</span>
    </span>
  </button>
</div>
`,
    css: `
body { background: #050608; }
[data-theme="light"] body, body[data-theme="light"] { background: #f8f9fb; }
.wifi-bg {
  position: fixed; inset: 0; width: 100%; height: 100%;
  pointer-events: none; z-index: 0;
}
.wifi-wrap {
  position: relative; z-index: 2;
  width: min(326px, calc(100% - 32px));
  perspective: 840px;
  user-select: none;
}
.wifi-pill {
  position: relative; width: 100%;
  height: 98px; padding: 0 26px 0 15px;
  border-radius: 999px;
  background: linear-gradient(180deg, rgba(19, 25, 39, 0.96), rgba(10, 14, 23, 0.98));
  border: 1px solid rgba(148, 188, 255, 0.16);
  box-shadow: 0 26px 64px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.08);
  display: flex; align-items: center; gap: 18px;
  cursor: pointer; text-align: left; color: #f8fafc;
  will-change: transform;
  transition: border-color 260ms ease, background 260ms ease;
}
.wifi-pill.on {
  background: radial-gradient(ellipse 68% 120% at 18% 50%, color-mix(in srgb, var(--accent) 26%, transparent), transparent 65%), linear-gradient(180deg, rgba(19, 25, 39, 0.96), rgba(10, 14, 23, 0.98));
  border-color: color-mix(in srgb, var(--accent) 52%, rgba(148, 188, 255, 0.2));
}
[data-theme="light"] .wifi-pill {
  background: #ffffff; border-color: rgba(15, 23, 42, 0.09);
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.09); color: #0f172a;
}
.wifi-orb {
  width: 66px; height: 66px; border-radius: 50%;
  background: rgba(148, 163, 184, 0.1);
  border: 1px solid rgba(148, 163, 184, 0.18);
  color: #64748b;
  display: grid; place-items: center; flex-shrink: 0;
  transition: background 280ms ease, color 260ms ease, box-shadow 280ms ease, border-color 280ms ease;
}
.wifi-pill.on .wifi-orb {
  background: linear-gradient(135deg, #60a5fa, var(--accent), #1d4ed8);
  border-color: rgba(191, 219, 254, 0.62);
  color: #ffffff;
  box-shadow: 0 0 32px color-mix(in srgb, var(--accent) 72%, transparent), inset 0 1px 1.5px rgba(255, 255, 255, 0.45);
}
.wifi-orb path, .wifi-orb circle { transition: opacity 150ms ease; }
.wifi-meta { flex: 1; display: flex; flex-direction: column; gap: 3px; }
.w-title { font-size: 19px; font-weight: 700; color: inherit; letter-spacing: -0.015em; }
.w-sub { font-size: 13px; font-weight: 600; color: #64748b; transition: color 240ms ease; }
.wifi-pill.on .w-sub { color: #60a5fa; }
`,
    js: `
const canvas = document.getElementById('wifiCanvas');
const ctx = canvas.getContext('2d');
const pill = document.getElementById('wifiPill');
const wifiOrb = document.getElementById('wifiOrb');
const arcs = [0, 1, 2, 3].map((i) => document.getElementById('arc' + i));
const wSub = document.getElementById('wSub');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 3000);

const auraS = new FORMA.Spring(0, { stiffness: 150, damping: 22 });
const tiltY = new FORMA.Spring(0, { stiffness: 190, damping: 24 });
const hoverS = new FORMA.Spring(0, { stiffness: 180, damping: 22 });

// mode: 0 = Off, 1 = Connecting, 2 = Connected (Studio 5G)
let mode = 0;
let lastAuto = -1;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
  canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function setMode(m) {
  mode = ((m % 3) + 3) % 3;
  const active = mode !== 0;
  pill.classList.toggle('on', active);
  auraS.set(mode === 2 ? 1 : (mode === 1 ? 0.78 : 0.05));
  wSub.textContent = mode === 0 ? 'Off' : (mode === 1 ? 'Connecting…' : 'Studio 5G');
}

pill.addEventListener('click', () => { idle.markInput(); setMode(mode + 1); });

window.addEventListener('pointermove', (e) => {
  const cr = pill.getBoundingClientRect();
  const inside = e.clientX >= cr.left - 34 && e.clientX <= cr.right + 34 && e.clientY >= cr.top - 34 && e.clientY <= cr.bottom + 34;
  hoverS.set(inside ? 1 : 0);
  if (inside) {
    const nx = FORMA.clamp((e.clientX - cr.left) / cr.width, 0, 1);
    tiltY.set((nx - 0.5) * 9);
  } else {
    tiltY.set(0);
  }
});

setMode(0);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.scanSpeed) || 1.0;
  if (idle.idle) {
    const cyc = (t * spd) % 5.0;
    const step = cyc < 1.05 ? 0 : (cyc < 2.25 ? 1 : 2);
    if (step !== lastAuto) { lastAuto = step; setMode(step); }
  }
  if (mode === 2) {
    arcs.forEach((a) => { a.style.opacity = '1'; });
  } else if (mode === 1) {
    const step = Math.floor((t * 4.8 * spd) % 4);
    arcs.forEach((a, i) => { a.style.opacity = i <= step ? '1' : '0.26'; });
  } else {
    arcs.forEach((a) => { a.style.opacity = '0.35'; });
  }

  const hv = hoverS.step(dt), ry = tiltY.step(dt), av = auraS.step(dt);
  pill.style.transform = 'rotateY(' + ry.toFixed(2) + 'deg) translateY(' + (-hv * 2.5).toFixed(2) + 'px)';

  const W = window.innerWidth || 640, H = window.innerHeight || 400;
  ctx.clearRect(0, 0, W, H);
  const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
  const or = wifiOrb.getBoundingClientRect();
  const gx = or.left + or.width * 0.5, gy = or.top + or.height * 0.5;
  const a = isDark ? (av * 0.28 + hv * 0.05) : 0.05 * av;
  if (a > 0.005) {
    const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, 112 + hv * 14);
    g.addColorStop(0, 'rgba(37, 99, 235, ' + a.toFixed(3) + ')');
    g.addColorStop(0.55, 'rgba(56, 189, 248, ' + (a * 0.34).toFixed(3) + ')');
    g.addColorStop(1, 'rgba(37, 99, 235, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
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
    summaryZh: '纯白极简番茄专注胶囊，胶囊外沿内嵌 SVG 周界进度光轨与游动蓝点，支持一键播放与暂停。',
    summaryEn: 'Crisp white Pomodoro capsule ringed by a live SVG perimeter progress trace, gliding bead and 24:49 clock.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'minutes', labelZh: '专注时长(分)', labelEn: 'Focus Minutes', type: 'range', defaultValue: 25, min: 5, max: 50, step: 5 },
      { key: 'accent', labelZh: '光轨主色', labelEn: 'Focus Blue', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<canvas class="pomo-bg" id="pomoCanvas"></canvas>
<div class="pomo-wrap" id="pomoWrap">
  <div class="pomo-pill running" id="pomoPill">
    <svg class="pomo-ring" viewBox="0 0 368 96" preserveAspectRatio="none">
      <defs>
        <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#38bdf8"/>
          <stop offset="100%" stop-color="#2563eb"/>
        </linearGradient>
      </defs>
      <path d="M 184 2.5 L 320 2.5 A 45.5 45.5 0 0 1 320 93.5 L 48 93.5 A 45.5 45.5 0 0 1 48 2.5 Z" fill="none" stroke="rgba(15,23,42,0.08)" stroke-width="2.5"/>
      <path id="ringProg" d="M 184 2.5 L 320 2.5 A 45.5 45.5 0 0 1 320 93.5 L 48 93.5 A 45.5 45.5 0 0 1 48 2.5 Z" fill="none" stroke="url(#ringGrad)" stroke-width="3.2" stroke-linecap="round"/>
      <circle id="ringBead" cx="184" cy="2.5" r="4.5" fill="#2563eb"/>
    </svg>
    <button class="pp-btn" id="ppBtn" type="button" aria-label="Play or pause">
      <svg id="ppPause" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4.4" height="16" rx="1.6"/><rect x="13.6" y="4" width="4.4" height="16" rx="1.6"/></svg>
      <svg id="ppPlay" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style="display:none"><polygon points="7,4 20,12 7,20"/></svg>
    </button>
    <div class="pomo-meta">
      <span class="pomo-lbl" id="pomoLbl"><i></i><span id="pomoLblTxt">Focus</span></span>
      <span class="pomo-clk mono" id="pomoClk">24:50</span>
    </div>
    <div class="sess-dots" aria-hidden="true">
      <i class="on"></i><i class="on"></i><i></i>
    </div>
  </div>
</div>
`,
    css: `
body { background: #ffffff; }
[data-theme="dark"] body, body[data-theme="dark"] { background: #050608; }
.pomo-bg {
  position: fixed; inset: 0; width: 100%; height: 100%;
  pointer-events: none; z-index: 0;
}
.pomo-wrap {
  position: relative; z-index: 2;
  width: min(368px, calc(100% - 32px));
  perspective: 840px;
  user-select: none;
}
.pomo-pill {
  position: relative;
  display: flex; align-items: center; gap: 18px;
  width: 100%;
  height: 96px;
  padding: 0 26px 0 18px;
  border-radius: 999px;
  background: #ffffff;
  box-shadow: 0 18px 48px rgba(15, 23, 42, 0.085), 0 3px 8px rgba(15, 23, 42, 0.035);
  cursor: pointer;
  will-change: transform;
}
[data-theme="dark"] .pomo-pill { background: #0f1420; box-shadow: 0 22px 54px rgba(0, 0, 0, 0.56); }
.pomo-ring {
  position: absolute; inset: 0;
  width: 100%; height: 100%;
  pointer-events: none; overflow: visible;
}
.pp-btn {
  position: relative; z-index: 1;
  width: 56px; height: 56px; border-radius: 50%;
  border: 1px solid rgba(15, 23, 42, 0.08);
  background: #f1f5f9; color: #334155;
  display: grid; place-items: center; cursor: pointer; flex-shrink: 0;
  transition: background 240ms ease, color 220ms ease, box-shadow 240ms ease, border-color 220ms ease, transform 120ms ease;
}
.pp-btn:active { transform: scale(0.93); }
.pomo-pill.running .pp-btn {
  background: linear-gradient(135deg, #3b82f6, var(--accent));
  border-color: transparent;
  color: #ffffff;
  box-shadow: 0 8px 24px color-mix(in srgb, var(--accent) 42%, transparent);
}
.pomo-meta { position: relative; z-index: 1; flex: 1; display: flex; flex-direction: column; gap: 2px; }
.pomo-lbl {
  display: inline-flex; align-items: center; gap: 6px;
  font-size: 13px; font-weight: 600; color: #64748b;
}
.pomo-lbl i {
  width: 6px; height: 6px; border-radius: 50%;
  background: #94a3b8; transition: background-color 220ms ease;
}
.pomo-pill.running .pomo-lbl i { background: var(--accent); }
.pomo-clk {
  font-size: 28px; font-weight: 700; color: #0f172a;
  letter-spacing: -0.025em; line-height: 1.15;
}
[data-theme="dark"] .pomo-clk { color: #f8fafc; }
.sess-dots {
  position: relative; z-index: 1;
  display: flex; flex-direction: column; gap: 6px;
}
.sess-dots i {
  display: block; width: 4.5px; height: 4.5px; border-radius: 50%;
  background: rgba(148, 163, 184, 0.35);
}
.sess-dots i.on { background: var(--accent); }
`,
    js: `
const canvas = document.getElementById('pomoCanvas');
const ctx = canvas.getContext('2d');
const pomoPill = document.getElementById('pomoPill');
const ringProg = document.getElementById('ringProg');
const ringBead = document.getElementById('ringBead');
const ppBtn = document.getElementById('ppBtn');
const ppPause = document.getElementById('ppPause');
const ppPlay = document.getElementById('ppPlay');
const pomoLblTxt = document.getElementById('pomoLblTxt');
const pomoClk = document.getElementById('pomoClk');

const ringLen = ringProg.getTotalLength();
ringProg.style.strokeDasharray = ringLen.toFixed(1);

let params = Object.assign({}, FORMA.params);
let total = (Number(params.minutes) || 25) * 60;
let rem = total - 9.2;
let running = true;
let perimeterProg = 0.25;

const hoverS = new FORMA.Spring(0, { stiffness: 180, damping: 22 });
const tiltY = new FORMA.Spring(0, { stiffness: 190, damping: 24 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  total = (Number(params.minutes) || 25) * 60;
  rem = total - 9.2;
});

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
  canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function setRunning(v) {
  running = v;
  pomoPill.classList.toggle('running', running);
  ppPause.style.display = running ? 'block' : 'none';
  ppPlay.style.display = running ? 'none' : 'block';
  pomoLblTxt.textContent = running ? 'Focus' : 'Paused';
}

function toggleRun() { setRunning(!running); }
ppBtn.addEventListener('click', (e) => { e.stopPropagation(); toggleRun(); });
pomoPill.addEventListener('click', toggleRun);

window.addEventListener('pointermove', (e) => {
  const cr = pomoPill.getBoundingClientRect();
  const inside = e.clientX >= cr.left - 34 && e.clientX <= cr.right + 34 && e.clientY >= cr.top - 34 && e.clientY <= cr.bottom + 34;
  hoverS.set(inside ? 1 : 0);
  if (inside) {
    const nx = FORMA.clamp((e.clientX - cr.left) / cr.width, 0, 1);
    tiltY.set((nx - 0.5) * 7.5);
  } else {
    tiltY.set(0);
  }
});

setRunning(true);

FORMA.createLoop(({ dt }) => {
  if (running) {
    rem -= dt;
    if (rem <= 0) rem = total;
    perimeterProg = (perimeterProg + dt * 0.16) % 1;
  }
  const s = Math.max(0, Math.floor(rem));
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  pomoClk.textContent = mm + ':' + ss;

  const drawLen = Math.max(0.1, perimeterProg) * ringLen;
  ringProg.style.strokeDashoffset = (ringLen - drawLen).toFixed(1);
  const pt = ringProg.getPointAtLength(drawLen);
  ringBead.setAttribute('cx', pt.x.toFixed(1));
  ringBead.setAttribute('cy', pt.y.toFixed(1));
  ringBead.style.opacity = running ? '1' : '0.45';

  const hv = hoverS.step(dt), ry = tiltY.step(dt);
  pomoPill.style.transform = 'rotateY(' + ry.toFixed(2) + 'deg) translateY(' + (-hv * 2.5).toFixed(2) + 'px)';

  const W = window.innerWidth || 640, H = window.innerHeight || 400;
  ctx.clearRect(0, 0, W, H);
  const a = (running ? 0.045 : 0.015) + hv * 0.045;
  const g = ctx.createRadialGradient(W * 0.5, H * 0.5, 0, W * 0.5, H * 0.5, 140);
  g.addColorStop(0, 'rgba(56, 189, 248, ' + a.toFixed(3) + ')');
  g.addColorStop(1, 'rgba(56, 189, 248, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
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
    summaryZh: '暗黑极简 Linear 风格单胶囊优先级切钮，依次跃升 Medium / High / Urgent 蓝光信号柱与警示徽章。',
    summaryEn: 'Dark Linear-style single capsule cycling Low / Medium / High signal bars into a glowing Urgent ! badge.',
    tags: ['暗黑质感', '暗色模式', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'stiffness', labelZh: '跃迁弹力', labelEn: 'Morph Spring', type: 'range', defaultValue: 260, min: 140, max: 460, step: 20 },
      { key: 'cycleSpeed', labelZh: '演示速率', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.0, step: 0.1 },
    ],
    html: `
<canvas class="pri-bg" id="priCanvas"></canvas>
<div class="pri-wrap" id="priWrap">
  <button class="pri-pill" id="priPill" type="button" aria-label="Cycle priority">
    <div class="pri-glare" id="priGlare"></div>
    <span class="pri-orb" id="priOrb">
      <span class="sig-bars" id="sigBars"><i id="b0"></i><i id="b1"></i><i id="b2"></i></span>
      <svg class="urg-ic" id="urgIc" width="26" height="26" viewBox="0 0 24 24" fill="none">
        <path d="M12 2.5L20.5 7.5v9L12 21.5 3.5 16.5v-9L12 2.5z" fill="#60a5fa"/>
        <rect x="11" y="7.5" width="2" height="5.8" rx="1" fill="#090d16"/>
        <circle cx="12" cy="15.8" r="1.25" fill="#090d16"/>
      </svg>
    </span>
    <span class="pri-slot">
      <span class="pri-track" id="priTrack">
        <span>Low</span>
        <span>Medium</span>
        <span>High</span>
        <span>Urgent</span>
      </span>
    </span>
    <span class="pri-dots" id="priDots"><i></i><i></i><i></i><i></i></span>
  </button>
</div>
`,
    css: `
body { background: #050608; }
[data-theme="light"] body, body[data-theme="light"] { background: #f8f9fb; }
.pri-bg {
  position: fixed; inset: 0; width: 100%; height: 100%;
  pointer-events: none; z-index: 0;
}
.pri-wrap {
  position: relative; z-index: 2;
  width: min(326px, calc(100% - 32px));
  perspective: 840px;
  user-select: none;
}
.pri-pill {
  position: relative; overflow: hidden; width: 100%;
  height: 94px; padding: 0 26px 0 16px;
  border-radius: 999px;
  background: linear-gradient(180deg, rgba(19, 25, 39, 0.96), rgba(10, 14, 23, 0.98));
  border: 1px solid rgba(148, 188, 255, 0.16);
  box-shadow: 0 26px 64px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.08);
  display: flex; align-items: center; gap: 18px;
  cursor: pointer; text-align: left; color: #f8fafc;
  will-change: transform;
  transition: border-color 260ms ease, background 260ms ease;
}
.pri-glare {
  position: absolute; inset: 0; pointer-events: none; opacity: 0;
  transition: opacity 220ms ease;
}
.pri-pill.hi {
  background: radial-gradient(ellipse 68% 120% at 18% 50%, rgba(59, 130, 246, 0.24), transparent 65%), linear-gradient(180deg, rgba(19, 25, 39, 0.96), rgba(10, 14, 23, 0.98));
  border-color: rgba(96, 165, 250, 0.46);
}
[data-theme="light"] .pri-pill {
  background: #ffffff; border-color: rgba(15, 23, 42, 0.09);
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.09); color: #0f172a;
}
.pri-orb {
  position: relative;
  width: 58px; height: 58px; border-radius: 50%;
  background: rgba(59, 130, 246, 0.14);
  border: 1px solid rgba(96, 165, 250, 0.3);
  display: grid; place-items: center; flex-shrink: 0;
  transition: background 260ms ease, box-shadow 260ms ease, border-color 260ms ease;
}
.pri-pill.hi .pri-orb {
  background: rgba(59, 130, 246, 0.3);
  border-color: rgba(147, 197, 253, 0.65);
  box-shadow: 0 0 28px rgba(59, 130, 246, 0.68);
}
.sig-bars { display: inline-flex; align-items: flex-end; gap: 4.5px; height: 22px; }
.sig-bars i {
  display: block; width: 4.5px; border-radius: 2.5px;
  background: rgba(148, 163, 184, 0.28);
  transform-origin: bottom center;
  will-change: transform;
  transition: background-color 200ms ease, box-shadow 200ms ease;
}
#b0 { height: 8px; }
#b1 { height: 15px; }
#b2 { height: 22px; }
.sig-bars i.on {
  background: #7dd3fc;
  box-shadow: 0 0 10px rgba(56, 189, 248, 0.78);
}
.urg-ic { display: none; }
.pri-pill.urg .sig-bars { display: none; }
.pri-pill.urg .urg-ic { display: block; }
.pri-slot {
  flex: 1; height: 32px; overflow: hidden; display: block;
}
.pri-track {
  display: flex; flex-direction: column;
  will-change: transform;
}
.pri-track span {
  height: 32px; line-height: 32px;
  font-size: 21px; font-weight: 600; color: inherit; letter-spacing: -0.015em;
}
.pri-dots { display: flex; flex-direction: column; gap: 5px; }
.pri-dots i {
  display: block; width: 4.5px; height: 4.5px; border-radius: 50%;
  background: rgba(148, 163, 184, 0.25);
  transition: background-color 200ms ease, box-shadow 200ms ease;
}
.pri-dots i.on {
  background: #60a5fa;
  box-shadow: 0 0 8px rgba(96, 165, 250, 0.78);
}
`,
    js: `
const canvas = document.getElementById('priCanvas');
const ctx = canvas.getContext('2d');
const priPill = document.getElementById('priPill');
const priGlare = document.getElementById('priGlare');
const priOrb = document.getElementById('priOrb');
const priTrack = document.getElementById('priTrack');
const bars = [0, 1, 2].map((i) => document.getElementById('b' + i));
const dots = Array.from(document.querySelectorAll('#priDots i'));

let params = Object.assign({}, FORMA.params);
const slotS = new FORMA.Spring(1, { stiffness: Number(params.stiffness) || 260, damping: 24 });
const barS = bars.map(() => new FORMA.Spring(1, { stiffness: 360, damping: 18 }));
const auraS = new FORMA.Spring(0.45, { stiffness: 150, damping: 22 });
const tiltX = new FORMA.Spring(0, { stiffness: 190, damping: 24 });
const tiltY = new FORMA.Spring(0, { stiffness: 190, damping: 24 });
const hoverS = new FORMA.Spring(0, { stiffness: 180, damping: 22 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  slotS.stiffness = Number(params.stiffness) || 260;
});

const idle = FORMA.createIdleController(stage, 3000);
let sel = 1;
let lastAuto = -1;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
  canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function pick(i) {
  sel = ((i % 4) + 4) % 4;
  slotS.set(sel);
  priPill.classList.toggle('hi', sel >= 2);
  priPill.classList.toggle('urg', sel === 3);
  auraS.set([0.22, 0.44, 0.85, 1.0][sel]);
  bars.forEach((b, idx) => {
    const lit = idx <= sel;
    b.classList.toggle('on', lit);
    if (lit) barS[idx].impulse(2.8 + idx * 0.5);
  });
  dots.forEach((d, idx) => { d.classList.toggle('on', idx >= 3 - sel); });
}

priPill.addEventListener('click', () => { idle.markInput(); pick(sel + 1); });

window.addEventListener('pointermove', (e) => {
  const cr = priPill.getBoundingClientRect();
  const inside = e.clientX >= cr.left - 34 && e.clientX <= cr.right + 34 && e.clientY >= cr.top - 34 && e.clientY <= cr.bottom + 34;
  hoverS.set(inside ? 1 : 0);
  if (inside) {
    const nx = FORMA.clamp((e.clientX - cr.left) / cr.width, 0, 1);
    const ny = FORMA.clamp((e.clientY - cr.top) / cr.height, 0, 1);
    tiltY.set((nx - 0.5) * 9);
    tiltX.set((0.5 - ny) * 7);
    priGlare.style.background = 'radial-gradient(220px circle at ' + (nx * 100).toFixed(1) + '% ' + (ny * 100).toFixed(1) + '%, rgba(147, 197, 253, 0.2), transparent 68%)';
    priGlare.style.opacity = '1';
  } else {
    tiltX.set(0); tiltY.set(0);
    priGlare.style.opacity = '0';
  }
});

pick(1);
slotS.snap(1);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.cycleSpeed) || 1.0;
  if (idle.idle) {
    const cyc = (t * spd) % 5.0;
    const step = cyc < 1.05 ? 1 : (cyc < 2.45 ? 2 : (cyc < 3.9 ? 3 : 0));
    if (step !== lastAuto) { lastAuto = step; pick(step); }
  }
  const sv = slotS.step(dt);
  priTrack.style.transform = 'translateY(' + (-sv * 32).toFixed(2) + 'px)';
  bars.forEach((b, i) => { b.style.transform = 'scaleY(' + barS[i].step(dt).toFixed(3) + ')'; });

  const rx = tiltX.step(dt), ry = tiltY.step(dt), hv = hoverS.step(dt), av = auraS.step(dt);
  priPill.style.transform = 'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateY(' + (-hv * 2.5).toFixed(2) + 'px)';

  const W = window.innerWidth || 640, H = window.innerHeight || 400;
  ctx.clearRect(0, 0, W, H);
  const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
  const or = priOrb.getBoundingClientRect();
  const gx = or.left + or.width * 0.5, gy = or.top + or.height * 0.5;
  const a = isDark ? (av * 0.26 + hv * 0.05) : 0.05 * av;
  const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, 108 + hv * 14);
  g.addColorStop(0, 'rgba(59, 130, 246, ' + a.toFixed(3) + ')');
  g.addColorStop(0.55, 'rgba(56, 189, 248, ' + (a * 0.34).toFixed(3) + ')');
  g.addColorStop(1, 'rgba(59, 130, 246, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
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
    summaryZh: '纯白极简单胶囊任务流转钮，圆形图标在虚线 Backlog、旋转半月 In Progress 与蓝底勾选 Done 间形变。',
    summaryEn: 'Ultra-clean white Linear status capsule morphing dashed Backlog -> rotating pie In Progress -> solid Done ✓.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'cycleSpeed', labelZh: '流转节奏', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '状态蓝主色', labelEn: 'Status Blue', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<canvas class="kb-bg" id="kbCanvas"></canvas>
<div class="kb-wrap" id="kbWrap">
  <button class="kb-pill" id="kbPill" type="button" aria-label="Cycle task status">
    <span class="kb-ic">
      <svg width="36" height="36" viewBox="0 0 24 24">
        <circle id="kbDash" cx="12" cy="12" r="8.8" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="3.2 2.6"/>
        <circle id="kbRing" cx="12" cy="12" r="8.8" fill="none" stroke="var(--accent)" stroke-width="2" opacity="0"/>
        <g id="kbPie" opacity="0">
          <path d="M12 5.4 A6.6 6.6 0 0 1 12 18.6 Z" fill="var(--accent)"/>
        </g>
        <circle id="kbSolid" cx="12" cy="12" r="9.4" fill="var(--accent)" opacity="0"/>
        <path id="kbChk" d="M8.2 12.2l2.6 2.6 5.2-5.4" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>
      </svg>
    </span>
    <span class="kb-slot">
      <span class="kb-track" id="kbTrack">
        <span class="dim">Backlog</span>
        <span>In Progress</span>
        <span>Done</span>
      </span>
    </span>
    <span class="kb-dots" id="kbDots"><i></i><i></i><i></i></span>
  </button>
</div>
`,
    css: `
body { background: #f8f9fb; }
[data-theme="dark"] body, body[data-theme="dark"] { background: #050608; }
.kb-bg {
  position: fixed; inset: 0; width: 100%; height: 100%;
  pointer-events: none; z-index: 0;
}
.kb-wrap {
  position: relative; z-index: 2;
  width: min(334px, calc(100% - 32px));
  perspective: 840px;
  user-select: none;
}
.kb-pill {
  display: inline-flex; align-items: center; gap: 15px;
  width: 100%;
  height: 86px; padding: 0 26px 0 20px;
  border-radius: 999px;
  background: #ffffff;
  border: 1.25px solid rgba(15, 23, 42, 0.085);
  box-shadow: 0 18px 46px rgba(15, 23, 42, 0.085), 0 3px 8px rgba(15, 23, 42, 0.035);
  cursor: pointer; text-align: left;
  will-change: transform;
  transition: border-color 240ms ease, box-shadow 260ms ease;
}
.kb-pill.active {
  border-color: color-mix(in srgb, var(--accent) 32%, rgba(15, 23, 42, 0.08));
  box-shadow: 0 18px 46px color-mix(in srgb, var(--accent) 15%, rgba(15, 23, 42, 0.08)), 0 3px 8px rgba(15, 23, 42, 0.03);
}
[data-theme="dark"] .kb-pill {
  background: #0f1420;
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.56);
}
.kb-ic { width: 38px; height: 38px; display: grid; place-items: center; flex-shrink: 0; }
.kb-ic svg { overflow: visible; }
#kbPie { transform-origin: 12px 12px; }
.kb-slot { flex: 1; height: 30px; overflow: hidden; display: block; }
.kb-track { display: flex; flex-direction: column; will-change: transform; }
.kb-track span {
  height: 30px; line-height: 30px;
  font-size: 20px; font-weight: 600; color: #0f172a;
  white-space: nowrap; letter-spacing: -0.015em;
}
[data-theme="dark"] .kb-track span { color: #f8fafc; }
.kb-track span.dim { color: #64748b; }
.kb-dots { display: inline-flex; align-items: center; gap: 5px; flex-shrink: 0; }
.kb-dots i {
  display: block; width: 5px; height: 5px; border-radius: 50%;
  background: rgba(148, 163, 184, 0.35);
  transition: background-color 200ms ease;
}
.kb-dots i.on { background: var(--accent); }
`,
    js: `
const canvas = document.getElementById('kbCanvas');
const ctx = canvas.getContext('2d');
const kbPill = document.getElementById('kbPill');
const kbDash = document.getElementById('kbDash');
const kbRing = document.getElementById('kbRing');
const kbPie = document.getElementById('kbPie');
const kbSolid = document.getElementById('kbSolid');
const kbChk = document.getElementById('kbChk');
const kbTrack = document.getElementById('kbTrack');
const kbDots = Array.from(document.querySelectorAll('#kbDots i'));

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 3000);

const slotS = new FORMA.Spring(0, { stiffness: 280, damping: 24 });
const pillS = new FORMA.Spring(1, { stiffness: 360, damping: 18 });
const hoverS = new FORMA.Spring(0, { stiffness: 180, damping: 22 });
const tiltY = new FORMA.Spring(0, { stiffness: 190, damping: 24 });

let sel = 0; // 0=Backlog, 1=In Progress, 2=Done
let lastAuto = -1;
let pieDeg = 20;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
  canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function pick(i) {
  sel = ((i % 3) + 3) % 3;
  slotS.set(sel);
  kbPill.classList.toggle('active', sel >= 1);
  kbDash.style.opacity = sel === 0 ? '1' : '0';
  kbRing.style.opacity = sel === 1 ? '1' : '0';
  kbPie.style.opacity = sel === 1 ? '1' : '0';
  kbSolid.style.opacity = sel === 2 ? '1' : '0';
  kbChk.style.opacity = sel === 2 ? '1' : '0';
  kbDots.forEach((d, idx) => d.classList.toggle('on', idx <= sel));
  pillS.impulse(1.6);
}

kbPill.addEventListener('click', () => { idle.markInput(); pick(sel + 1); });

window.addEventListener('pointermove', (e) => {
  const cr = kbPill.getBoundingClientRect();
  const inside = e.clientX >= cr.left - 34 && e.clientX <= cr.right + 34 && e.clientY >= cr.top - 34 && e.clientY <= cr.bottom + 34;
  hoverS.set(inside ? 1 : 0);
  if (inside) {
    const nx = FORMA.clamp((e.clientX - cr.left) / cr.width, 0, 1);
    tiltY.set((nx - 0.5) * 8);
  } else {
    tiltY.set(0);
  }
});

pick(0);
slotS.snap(0);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.cycleSpeed) || 1.0;
  if (idle.idle) {
    const cyc = (t * spd) % 4.6;
    const step = cyc < 1.05 ? 0 : (cyc < 3.0 ? 1 : 2);
    if (step !== lastAuto) { lastAuto = step; pick(step); }
  }
  if (sel === 1) {
    pieDeg = (pieDeg + dt * 95 * spd) % 360;
    kbPie.style.transform = 'rotate(' + pieDeg.toFixed(1) + 'deg)';
  }
  kbTrack.style.transform = 'translateY(' + (-slotS.step(dt) * 30).toFixed(2) + 'px)';

  const hv = hoverS.step(dt), ry = tiltY.step(dt), sc = pillS.step(dt);
  kbPill.style.transform = 'rotateY(' + ry.toFixed(2) + 'deg) translateY(' + (-hv * 2.5).toFixed(2) + 'px) scale(' + sc.toFixed(3) + ')';

  const W = window.innerWidth || 640, H = window.innerHeight || 400;
  ctx.clearRect(0, 0, W, H);
  const a = (sel >= 1 ? 0.045 : 0.015) + hv * 0.035;
  const g = ctx.createRadialGradient(W * 0.45, H * 0.5, 0, W * 0.45, H * 0.5, 130);
  g.addColorStop(0, 'rgba(37, 99, 235, ' + a.toFixed(3) + ')');
  g.addColorStop(1, 'rgba(37, 99, 235, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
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
    summaryZh: '暗黑悬浮延后提醒菜单（Later today / Tomorrow / Next week），电光蓝高亮行伴随左侧竖条纵轴丝滑穿梭。',
    summaryEn: 'Dark floating snooze menu sliding a luminous cobalt highlight row & left rail across Later today / Tomorrow / Next week.',
    tags: ['暗黑质感', '暗色模式', '微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'stiffness', labelZh: '滑行弹力', labelEn: 'Glide Spring', type: 'range', defaultValue: 300, min: 160, max: 480, step: 20 },
      { key: 'accent', labelZh: '高亮蓝主色', labelEn: 'Snooze Blue', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<canvas class="snz-bg" id="snzCanvas"></canvas>
<div class="snz-wrap" id="snzWrap">
  <div class="snz-card" id="snzCard">
    <div class="snz-glare" id="snzGlare"></div>
    <div class="snz-head">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>
      <span>Snooze until</span>
    </div>
    <div class="snz-list" id="snzList">
      <div class="snz-hi" id="snzHi"><i></i></div>
      <button class="s-row active" data-i="0" type="button">
        <span class="sr-l">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M17 18a5 5 0 0 0-10 0"/><line x1="12" y1="9" x2="12" y2="2"/><line x1="4.22" y1="10.22" x2="5.64" y2="11.64"/><line x1="1" y1="18" x2="23" y2="18"/></svg>
          <span>Later today</span>
        </span>
        <span class="sr-r mono"><i class="sd"></i>18:00</span>
      </button>
      <button class="s-row" data-i="1" type="button">
        <span class="sr-l">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.05" y2="7.05"/><line x1="16.95" y1="16.95" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/></svg>
          <span>Tomorrow</span>
        </span>
        <span class="sr-r mono"><i class="sd"></i>09:00</span>
      </button>
      <button class="s-row" data-i="2" type="button">
        <span class="sr-l">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          <span>Next week</span>
        </span>
        <span class="sr-r mono"><i class="sd"></i>Mon</span>
      </button>
    </div>
  </div>
</div>
`,
    css: `
body { background: #040507; }
[data-theme="light"] body, body[data-theme="light"] { background: #f8f9fb; }
.snz-bg {
  position: fixed; inset: 0; width: 100%; height: 100%;
  pointer-events: none; z-index: 0;
}
.snz-wrap {
  position: relative; z-index: 2;
  width: min(352px, calc(100% - 32px));
  perspective: 900px;
  user-select: none;
}
.snz-card {
  position: relative; overflow: hidden;
  background: linear-gradient(180deg, rgba(16, 22, 35, 0.96), rgba(9, 13, 21, 0.98));
  border: 1px solid rgba(148, 188, 255, 0.16);
  border-radius: 24px;
  padding: 16px 14px 14px;
  box-shadow: 0 26px 64px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.08);
  display: flex; flex-direction: column; gap: 11px;
  color: #f1f5f9;
  will-change: transform;
}
.snz-glare {
  position: absolute; inset: 0; pointer-events: none; opacity: 0;
  transition: opacity 220ms ease;
}
[data-theme="light"] .snz-card {
  background: #ffffff; border-color: rgba(15, 23, 42, 0.09);
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.09); color: #0f172a;
}
.snz-head {
  display: flex; align-items: center; gap: 9px;
  padding: 0 10px 12px;
  border-bottom: 1px solid rgba(148, 188, 255, 0.1);
  font-size: 13.5px; font-weight: 600; color: #94a3b8;
}
.snz-head svg { color: #60a5fa; }
.snz-list {
  position: relative;
  display: flex; flex-direction: column;
}
.snz-hi {
  position: absolute; top: 0; left: 0; right: 0; height: 52px;
  border-radius: 14px;
  background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 36%, rgba(15, 23, 42, 0.72)), color-mix(in srgb, var(--accent) 20%, rgba(15, 23, 42, 0.72)));
  border: 1px solid color-mix(in srgb, var(--accent) 60%, rgba(186, 230, 253, 0.28));
  box-shadow: 0 0 24px color-mix(in srgb, var(--accent) 36%, transparent);
  display: flex; align-items: center; padding-left: 6px;
  pointer-events: none; will-change: transform;
}
[data-theme="light"] .snz-hi {
  background: color-mix(in srgb, var(--accent) 12%, #ffffff);
  box-shadow: none;
}
.snz-hi i {
  display: block; width: 3.5px; height: 22px; border-radius: 99px;
  background: #7dd3fc; box-shadow: 0 0 10px #38bdf8;
}
.s-row {
  position: relative; z-index: 1;
  height: 52px; padding: 0 16px 0 18px;
  border: 0; background: transparent; cursor: pointer;
  display: flex; align-items: center; justify-content: space-between;
  font-size: 15px; font-weight: 500; color: #64748b;
  transition: color 180ms ease;
}
.s-row.active { color: #f8fafc; font-weight: 600; }
[data-theme="light"] .s-row.active { color: #0f172a; }
.sr-l { display: inline-flex; align-items: center; gap: 11px; }
.s-row.active .sr-l svg { color: #93c5fd; }
.sr-r {
  display: inline-flex; align-items: center; gap: 6px;
  font-size: 13.5px; color: #475569;
  transition: color 180ms ease;
}
.s-row.active .sr-r { color: #93c5fd; font-weight: 700; }
.sd {
  width: 5px; height: 5px; border-radius: 50%;
  background: #60a5fa; opacity: 0;
  transition: opacity 180ms ease;
}
.s-row.active .sd { opacity: 1; }
`,
    js: `
const canvas = document.getElementById('snzCanvas');
const ctx = canvas.getContext('2d');
const snzCard = document.getElementById('snzCard');
const snzGlare = document.getElementById('snzGlare');
const snzList = document.getElementById('snzList');
const rows = Array.from(document.querySelectorAll('.s-row'));
const snzHi = document.getElementById('snzHi');

let params = Object.assign({}, FORMA.params);
const yS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 300, damping: 24 });
const tiltX = new FORMA.Spring(0, { stiffness: 190, damping: 24 });
const tiltY = new FORMA.Spring(0, { stiffness: 190, damping: 24 });
const hoverS = new FORMA.Spring(0, { stiffness: 180, damping: 22 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  yS.stiffness = Number(params.stiffness) || 300;
});

const idle = FORMA.createIdleController(stage, 3000);
let sel = 0;
let lastAuto = -1;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
  canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function pick(i) {
  sel = ((i % 3) + 3) % 3;
  yS.set(sel);
  rows.forEach((r, idx) => r.classList.toggle('active', idx === sel));
}

rows.forEach((r) => {
  r.addEventListener('pointerenter', () => { idle.markInput(); pick(Number(r.dataset.i)); });
  r.addEventListener('click', () => { idle.markInput(); pick(Number(r.dataset.i)); });
});

window.addEventListener('pointermove', (e) => {
  const cr = snzCard.getBoundingClientRect();
  const inside = e.clientX >= cr.left - 34 && e.clientX <= cr.right + 34 && e.clientY >= cr.top - 34 && e.clientY <= cr.bottom + 34;
  hoverS.set(inside ? 1 : 0);
  if (inside) {
    const nx = FORMA.clamp((e.clientX - cr.left) / cr.width, 0, 1);
    const ny = FORMA.clamp((e.clientY - cr.top) / cr.height, 0, 1);
    tiltY.set((nx - 0.5) * 8);
    tiltX.set((0.5 - ny) * 6.5);
    snzGlare.style.background = 'radial-gradient(240px circle at ' + (nx * 100).toFixed(1) + '% ' + (ny * 100).toFixed(1) + '%, rgba(147, 197, 253, 0.2), transparent 68%)';
    snzGlare.style.opacity = '1';
    const lr = snzList.getBoundingClientRect();
    if (e.clientY >= lr.top && e.clientY <= lr.bottom) {
      const idx = FORMA.clamp(Math.floor(((e.clientY - lr.top) / lr.height) * 3), 0, 2);
      if (idx !== sel) { idle.markInput(); pick(idx); }
    }
  } else {
    tiltX.set(0); tiltY.set(0);
    snzGlare.style.opacity = '0';
  }
});

pick(0);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const cyc = t % 4.6;
    const step = cyc < 1.1 ? 0 : (cyc < 2.6 ? 1 : 2);
    if (step !== lastAuto) { lastAuto = step; pick(step); }
  }
  const py = yS.step(dt) * 52;
  snzHi.style.transform = 'translateY(' + py.toFixed(2) + 'px)';

  const rx = tiltX.step(dt), ry = tiltY.step(dt), hv = hoverS.step(dt);
  snzCard.style.transform = 'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateY(' + (-hv * 2).toFixed(2) + 'px)';

  const W = window.innerWidth || 640, H = window.innerHeight || 400;
  ctx.clearRect(0, 0, W, H);
  const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
  const lr = snzList.getBoundingClientRect();
  const gx = lr.left + lr.width * 0.5;
  const gy = lr.top + py + 26;
  const a = isDark ? (0.22 + hv * 0.05) : 0.05;
  const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, 122 + hv * 14);
  g.addColorStop(0, 'rgba(59, 130, 246, ' + a.toFixed(3) + ')');
  g.addColorStop(0.55, 'rgba(56, 189, 248, ' + (a * 0.34).toFixed(3) + ')');
  g.addColorStop(1, 'rgba(59, 130, 246, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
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
    summaryZh: '纯白极简七日连胜轨道卡，周日打卡满贯时触发电光蓝涟漪扫光掠过七枚徽章并跃升 ✦ 7 days。',
    summaryEn: 'Crisp white 7-day connected habit track firing a celebratory cobalt bloom wave into ✦ 7 days streak.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '打卡弹力', labelEn: 'Check Spring', type: 'range', defaultValue: 340, min: 180, max: 520, step: 20 },
      { key: 'accent', labelZh: '连胜蓝主色', labelEn: 'Streak Blue', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<canvas class="hab-bg" id="habCanvas"></canvas>
<div class="hab-wrap" id="habWrap">
  <div class="hab-card" id="habCard">
    <div class="hab-head">
      <span class="hab-title">Daily Craft</span>
      <span class="streak-pill mono" id="streakPill">✦ <span id="streakNum">6</span> days</span>
    </div>
    <div class="day-track">
      <div class="conn-line"><i id="connFill"></i></div>
      <div class="day-row" id="dayRow"></div>
    </div>
  </div>
</div>
`,
    css: `
body { background: #ffffff; }
[data-theme="dark"] body, body[data-theme="dark"] { background: #050608; }
.hab-bg {
  position: fixed; inset: 0; width: 100%; height: 100%;
  pointer-events: none; z-index: 0;
}
.hab-wrap {
  position: relative; z-index: 2;
  width: min(444px, calc(100% - 32px));
  perspective: 860px;
  user-select: none;
}
.hab-card {
  width: 100%;
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.085);
  border-radius: 24px;
  padding: 20px 22px 18px;
  box-shadow: 0 18px 46px rgba(15, 23, 42, 0.085), 0 3px 8px rgba(15, 23, 42, 0.035);
  display: flex; flex-direction: column; gap: 18px;
  will-change: transform;
}
[data-theme="dark"] .hab-card {
  background: #0f1420;
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.56);
}
.hab-head { display: flex; justify-content: space-between; align-items: center; }
.hab-title { font-size: 16px; font-weight: 700; color: #0f172a; letter-spacing: -0.015em; }
[data-theme="dark"] .hab-title { color: #f8fafc; }
.streak-pill {
  font-size: 12px; font-weight: 700;
  padding: 5px 12px; border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 12%, #ffffff);
  color: #2563eb;
  border: 1px solid color-mix(in srgb, var(--accent) 26%, transparent);
  transition: box-shadow 260ms ease, background-color 260ms ease;
}
.hab-card.full .streak-pill {
  background: color-mix(in srgb, var(--accent) 16%, #ffffff);
  box-shadow: 0 0 18px color-mix(in srgb, var(--accent) 30%, transparent);
}
.day-track { position: relative; }
.conn-line {
  position: absolute; left: 26px; right: 26px; top: 18px;
  height: 2.5px; border-radius: 99px;
  background: rgba(148, 163, 184, 0.25);
  overflow: hidden; pointer-events: none;
}
.conn-line i {
  display: block; height: 100%; width: 100%;
  background: var(--accent);
  transform-origin: left center;
  will-change: transform;
}
.day-row {
  position: relative; z-index: 1;
  display: grid; grid-template-columns: repeat(7, 1fr);
}
.day-btn {
  display: flex; flex-direction: column; align-items: center; gap: 8px;
  border: 0; background: transparent; cursor: pointer; padding: 0;
}
.d-circ {
  position: relative;
  width: 38px; height: 38px; border-radius: 50%;
  border: 2px solid color-mix(in srgb, var(--accent) 32%, transparent);
  background: #ffffff;
  display: grid; place-items: center;
  will-change: transform;
  transition: background-color 220ms ease, border-color 220ms ease, box-shadow 220ms ease;
}
[data-theme="dark"] .d-circ { background: #141a29; }
.d-dot {
  width: 8px; height: 8px; border-radius: 50%;
  background: color-mix(in srgb, var(--accent) 52%, transparent);
}
.d-chk { display: none; color: #ffffff; }
.day-btn.done .d-circ {
  background: linear-gradient(135deg, #3b82f6, var(--accent));
  border-color: var(--accent);
}
.day-btn.done .d-dot { display: none; }
.day-btn.done .d-chk { display: block; }
.d-lbl { font-size: 11px; font-weight: 600; color: #94a3b8; }
.day-btn.today.done .d-lbl { color: var(--accent); font-weight: 700; }
`,
    js: `
const canvas = document.getElementById('habCanvas');
const ctx = canvas.getContext('2d');
const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const habCard = document.getElementById('habCard');
const dayRow = document.getElementById('dayRow');
const connFill = document.getElementById('connFill');
const streakNum = document.getElementById('streakNum');
const btns = [];
const circs = [];
const done = [true, true, true, true, true, true, false];

let params = Object.assign({}, FORMA.params);
const springs = days.map(() => new FORMA.Spring(1, { stiffness: Number(params.stiffness) || 340, damping: 17 }));
const lineS = new FORMA.Spring(5 / 6, { stiffness: 180, damping: 22 });
const hoverS = new FORMA.Spring(0, { stiffness: 180, damping: 22 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  const k = Number(params.stiffness) || 340;
  springs.forEach((s) => (s.stiffness = k));
});

const idle = FORMA.createIdleController(stage, 3200);
let waveClock = -1;
let hovIdx = -1;
let dragging = false;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
  canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function sync() {
  let count = 0;
  let maxDone = 0;
  btns.forEach((b, i) => {
    b.classList.toggle('done', done[i]);
    if (done[i]) { count++; maxDone = i; }
  });
  streakNum.textContent = String(count);
  habCard.classList.toggle('full', count === 7);
  lineS.set(count <= 1 ? 0 : maxDone / 6);
}

days.forEach((d, i) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'day-btn' + (i === 6 ? ' today' : '');
  b.innerHTML =
    '<span class="d-circ"><span class="d-dot"></span><svg class="d-chk" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="5 12.5 10 17.5 19 7.5"/></svg></span>' +
    '<span class="d-lbl mono">' + d + '</span>';
  b.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    idle.markInput();
    dragging = true;
    done[i] = !done[i];
    springs[i].impulse(3.6);
    if (done.every(Boolean)) waveClock = 0;
    sync();
  });
  dayRow.appendChild(b);
  btns.push(b);
  circs.push(b.querySelector('.d-circ'));
});

window.addEventListener('pointermove', (e) => {
  const cr = habCard.getBoundingClientRect();
  const inside = e.clientX >= cr.left - 34 && e.clientX <= cr.right + 34 && e.clientY >= cr.top - 34 && e.clientY <= cr.bottom + 34;
  hoverS.set(inside ? 1 : 0);
  if (inside) {
    const rr = dayRow.getBoundingClientRect();
    const idx = FORMA.clamp(Math.floor(((e.clientX - rr.left) / rr.width) * 7), 0, 6);
    if (idx !== hovIdx) {
      hovIdx = idx;
      springs[idx].impulse(2.4);
      if (!done[6] && idx >= 4) { done[6] = true; waveClock = 0; sync(); }
      if (dragging) { idle.markInput(); done[idx] = true; waveClock = 0; sync(); }
    }
  } else {
    hovIdx = -1;
  }
});
window.addEventListener('pointerup', () => { dragging = false; });

sync();
let lastPhase = -1;

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle && !dragging) {
    const cyc = t % 5.6;
    const phase = (cyc >= 1.15 && cyc < 5.0) ? 1 : 0;
    if (phase !== lastPhase) {
      lastPhase = phase;
      done[6] = phase === 1;
      if (phase === 1) { springs[6].impulse(3.8); waveClock = 0; }
      else waveClock = -1;
      sync();
    }
  }

  if (waveClock >= 0) {
    waveClock += dt;
    if (waveClock > 2.2) waveClock = -1;
  }

  connFill.style.transform = 'scaleX(' + FORMA.clamp(lineS.step(dt), 0, 1).toFixed(4) + ')';
  const hv = hoverS.step(dt);
  habCard.style.transform = 'translateY(' + (-hv * 2).toFixed(2) + 'px)';

  let waveCenter = hovIdx >= 0 ? hovIdx : -9;
  let waveAlpha = hovIdx >= 0 ? 0.85 : 0;
  if (waveClock >= 0) {
    if (waveClock < 0.65) {
      waveCenter = 6;
      waveAlpha = Math.max(waveAlpha, Math.sin((waveClock / 0.65) * Math.PI));
    } else if (waveClock < 2.05) {
      const u = (waveClock - 0.65) / 1.4;
      waveCenter = u * 6.5;
      waveAlpha = Math.max(waveAlpha, Math.sin(u * Math.PI));
    }
  }

  circs.forEach((c, i) => {
    let sc = springs[i].step(dt);
    let glow = 0;
    if (waveAlpha > 0.02 && done[i]) {
      const dist = Math.abs(i - waveCenter);
      if (dist < 2.1) {
        glow = (1 - dist / 2.1) * waveAlpha;
        sc += glow * 0.14;
      }
    }
    c.style.transform = 'scale(' + sc.toFixed(3) + ')';
    if (glow > 0.04) {
      c.style.boxShadow = '0 0 ' + (16 + glow * 22).toFixed(0) + 'px ' + (glow * 8).toFixed(1) + 'px rgba(59, 130, 246, ' + (glow * 0.68).toFixed(2) + ')';
    } else {
      c.style.boxShadow = '';
    }
  });

  const W = window.innerWidth || 640, H = window.innerHeight || 400;
  ctx.clearRect(0, 0, W, H);
  if (waveAlpha > 0.02 || hv > 0.05) {
    const rr = dayRow.getBoundingClientRect();
    const cx = rr.left + ((FORMA.clamp(waveCenter, 0, 6) + 0.5) / 7) * rr.width;
    const cy = rr.top + 19;
    const a = 0.03 + waveAlpha * 0.08 + hv * 0.035;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 92);
    g.addColorStop(0, 'rgba(56, 189, 248, ' + a.toFixed(3) + ')');
    g.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }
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
    summaryZh: '暗黑悬浮书签归档胶囊，点击收藏蓝光徽章横向展开 UI / Optics / Later 分类芯片，归档后丝滑收拢为圆形图标。',
    summaryEn: 'Dark floating bookmark orb fanning inline UI / Optics / Later folder chips and collapsing cleanly once filed.',
    tags: ['暗黑质感', '暗色模式', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'stiffness', labelZh: '展开刚度', labelEn: 'Fan Spring', type: 'range', defaultValue: 260, min: 140, max: 440, step: 20 },
      { key: 'accent', labelZh: '收藏光色', labelEn: 'Save Blue', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<canvas class="bm-bg" id="bmCanvas"></canvas>
<div class="bm-wrap" id="bmWrap">
  <div class="bm-shell" id="bmShell">
    <button class="bm-main" id="bmMain" type="button" aria-label="Toggle bookmark folders">
      <svg id="bmSvg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
    </button>
    <div class="folders" id="folders">
      <button class="f-chip" data-f="UI" type="button">UI</button>
      <button class="f-chip" data-f="Optics" type="button"><i class="fc">✓</i>Optics</button>
      <button class="f-chip" data-f="Later" type="button">Later</button>
    </div>
  </div>
</div>
`,
    css: `
body { background: #050608; }
[data-theme="light"] body, body[data-theme="light"] { background: #f8f9fb; }
.bm-bg {
  position: fixed; inset: 0; width: 100%; height: 100%;
  pointer-events: none; z-index: 0;
}
.bm-wrap {
  position: relative; z-index: 2;
  display: inline-flex; align-items: center; justify-content: center;
  perspective: 840px;
  user-select: none;
}
.bm-shell {
  position: relative;
  display: inline-flex; align-items: center;
  padding: 9px; border-radius: 999px;
  background: linear-gradient(180deg, rgba(19, 25, 39, 0.96), rgba(10, 14, 23, 0.98));
  border: 1px solid rgba(148, 188, 255, 0.16);
  box-shadow: 0 26px 64px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.08);
  will-change: transform;
}
[data-theme="light"] .bm-shell {
  background: #ffffff; border-color: rgba(15, 23, 42, 0.09);
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.09);
}
.bm-main {
  width: 56px; height: 56px; border-radius: 50%;
  border: 1px solid rgba(148, 188, 255, 0.18);
  background: rgba(148, 163, 184, 0.1);
  color: #64748b;
  display: grid; place-items: center; cursor: pointer; flex-shrink: 0;
  transition: background 240ms ease, color 220ms ease, box-shadow 240ms ease, border-color 240ms ease;
}
.bm-main.saved {
  background: linear-gradient(135deg, #60a5fa, var(--accent), #1d4ed8);
  border-color: rgba(191, 219, 254, 0.62);
  color: #ffffff;
  box-shadow: 0 0 30px color-mix(in srgb, var(--accent) 72%, transparent), inset 0 1px 1.5px rgba(255, 255, 255, 0.45);
}
.folders {
  display: flex; align-items: center; gap: 9px;
  overflow: hidden;
  will-change: width, opacity;
}
.f-chip {
  height: 46px; padding: 0 20px; border-radius: 999px;
  border: 1px solid rgba(148, 188, 255, 0.16);
  background: rgba(255, 255, 255, 0.045);
  color: #94a3b8; font-size: 15px; font-weight: 600;
  display: inline-flex; align-items: center; gap: 7px;
  cursor: pointer; white-space: nowrap; flex-shrink: 0;
  transition: border-color 180ms ease, color 180ms ease, background-color 180ms ease, box-shadow 200ms ease;
}
[data-theme="light"] .f-chip { background: #f1f5f9; border-color: rgba(15, 23, 42, 0.08); color: #64748b; }
.f-chip .fc { font-style: normal; font-size: 13px; display: none; }
.f-chip.picked {
  border-color: color-mix(in srgb, var(--accent) 78%, #bae6fd);
  color: #ffffff;
  background: color-mix(in srgb, var(--accent) 36%, rgba(15, 23, 42, 0.72));
  box-shadow: 0 0 22px color-mix(in srgb, var(--accent) 48%, transparent);
}
.f-chip.picked .fc { display: inline; }
`,
    js: `
const canvas = document.getElementById('bmCanvas');
const ctx = canvas.getContext('2d');
const bmShell = document.getElementById('bmShell');
const bmMain = document.getElementById('bmMain');
const bmSvg = document.getElementById('bmSvg');
const folders = document.getElementById('folders');
const chips = Array.from(document.querySelectorAll('.f-chip'));

let params = Object.assign({}, FORMA.params);
const fanS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 260, damping: 24 });
const hoverS = new FORMA.Spring(0, { stiffness: 180, damping: 22 });
const tiltY = new FORMA.Spring(0, { stiffness: 190, damping: 24 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  fanS.stiffness = Number(params.stiffness) || 260;
});

const idle = FORMA.createIdleController(stage, 3000);
let open = false;
let picked = 'Optics';
let lastPhase = -1;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
  canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function setState(isOpen, folderName) {
  open = isOpen;
  picked = folderName;
  bmMain.classList.toggle('saved', isOpen);
  bmSvg.setAttribute('fill', isOpen ? 'currentColor' : 'none');
  chips.forEach((c) => c.classList.toggle('picked', c.dataset.f === picked));
  fanS.set(isOpen ? 1 : 0);
}

bmMain.addEventListener('click', (e) => {
  e.stopPropagation();
  idle.markInput();
  setState(!open, open ? '' : 'Optics');
});
bmShell.addEventListener('click', () => {
  idle.markInput();
  setState(!open, open ? '' : 'Optics');
});
chips.forEach((c) => {
  c.addEventListener('click', (e) => {
    e.stopPropagation();
    idle.markInput();
    if (c.dataset.f === picked && open) setState(false, picked);
    else setState(true, c.dataset.f);
  });
});

window.addEventListener('pointermove', (e) => {
  const cr = bmShell.getBoundingClientRect();
  const inside = e.clientX >= cr.left - 34 && e.clientX <= cr.right + 34 && e.clientY >= cr.top - 34 && e.clientY <= cr.bottom + 34;
  hoverS.set(inside ? 1 : 0);
  if (inside) {
    const nx = FORMA.clamp((e.clientX - cr.left) / cr.width, 0, 1);
    tiltY.set((nx - 0.5) * 8);
  } else {
    tiltY.set(0);
  }
});

setState(false, 'Optics');
fanS.snap(0);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const cyc = t % 5.4;
    const phase = (cyc >= 1.1 && cyc < 4.5) ? 1 : 0;
    if (phase !== lastPhase) {
      lastPhase = phase;
      setState(phase === 1, 'Optics');
    }
  }
  const v = FORMA.clamp(fanS.step(dt), 0, 1.04);
  folders.style.width = (v * 282).toFixed(1) + 'px';
  folders.style.marginLeft = (v * 12).toFixed(1) + 'px';
  folders.style.opacity = FORMA.clamp(v * 1.25, 0, 1).toFixed(3);

  const hv = hoverS.step(dt), ry = tiltY.step(dt);
  bmShell.style.transform = 'rotateY(' + ry.toFixed(2) + 'deg) translateY(' + (-hv * 2.5).toFixed(2) + 'px)';

  const W = window.innerWidth || 640, H = window.innerHeight || 400;
  ctx.clearRect(0, 0, W, H);
  const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
  const a = isDark ? (v * 0.25 + hv * 0.05) : 0.05 * v;
  if (a > 0.005) {
    const g = ctx.createRadialGradient(W * 0.5, H * 0.5, 0, W * 0.5, H * 0.5, 135 + v * 20 + hv * 14);
    g.addColorStop(0, 'rgba(56, 189, 248, ' + (a * 0.9).toFixed(3) + ')');
    g.addColorStop(0.5, 'rgba(37, 99, 235, ' + (a * 0.38).toFixed(3) + ')');
    g.addColorStop(1, 'rgba(37, 99, 235, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }
});
`,
  },
];

