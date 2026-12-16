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
<div class="ff-wrap">
  <div class="ff-aura" id="ffAura"></div>
  <div class="ff-card" id="ffCard">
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
        <span class="sl-pill mono" id="pctPill">27% Rollout</span>
      </div>
      <div class="sl-track" id="slTrack">
        <div class="sl-fill" id="slFill"></div>
        <div class="sl-thumb" id="slThumb"></div>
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
.ff-wrap {
  position: relative;
  width: min(442px, calc(100% - 36px));
}
.ff-aura {
  position: absolute;
  inset: -28px -22px;
  border-radius: 36px;
  background: radial-gradient(ellipse 64% 56% at 50% 56%, color-mix(in srgb, var(--accent) 38%, transparent), transparent 72%);
  filter: blur(24px);
  pointer-events: none;
  will-change: opacity, transform;
}
.ff-card {
  position: relative;
  background: linear-gradient(180deg, rgba(16, 21, 33, 0.94), rgba(10, 13, 21, 0.98));
  border: 1px solid rgba(148, 188, 255, 0.14);
  border-radius: 20px;
  padding: 18px 20px 15px;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.06);
  display: flex; flex-direction: column; gap: 18px;
  color: #f1f5f9;
}
[data-theme="light"] .ff-card {
  background: linear-gradient(180deg, #ffffff, #f8fafc);
  border-color: rgba(15, 23, 42, 0.1);
  box-shadow: 0 18px 44px rgba(15, 23, 42, 0.1);
  color: #0f172a;
}
.ff-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; }
.ff-meta { display: flex; flex-direction: column; gap: 5px; }
.ff-name-row { display: flex; align-items: center; gap: 8px; }
.ff-dot {
  width: 7px; height: 7px; border-radius: 50%;
  background: #38bdf8;
  box-shadow: 0 0 10px #38bdf8;
  transition: background-color 220ms ease, box-shadow 220ms ease;
}
.ff-card.paused .ff-dot { background: #64748b; box-shadow: none; }
.ff-key { font-size: 14px; font-weight: 700; letter-spacing: -0.01em; color: inherit; }
.ff-env { font-size: 9.5px; font-weight: 600; letter-spacing: 0.08em; color: #64748b; padding-left: 15px; }
.sw {
  position: relative; width: 46px; height: 26px; border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(148, 163, 184, 0.22);
  cursor: pointer; flex-shrink: 0;
  transition: background-color 220ms ease, box-shadow 220ms ease, border-color 220ms ease;
}
.sw.on {
  background: linear-gradient(135deg, var(--accent), #38bdf8);
  border-color: rgba(147, 197, 253, 0.55);
  box-shadow: 0 0 18px color-mix(in srgb, var(--accent) 55%, transparent);
}
.sw i {
  position: absolute; top: 2.5px; left: 3px;
  width: 19px; height: 19px; border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.32);
  will-change: transform;
}
.slider-box { display: flex; flex-direction: column; gap: 10px; transition: opacity 240ms ease; }
.slider-box.disabled { opacity: 0.35; }
.sl-head { display: flex; justify-content: space-between; align-items: center; }
.sl-lbl { font-size: 12px; font-weight: 500; color: #94a3b8; }
[data-theme="light"] .sl-lbl { color: #64748b; }
.sl-pill {
  font-size: 11px; font-weight: 700;
  padding: 4px 10px; border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 22%, rgba(15, 23, 42, 0.55));
  border: 1px solid color-mix(in srgb, var(--accent) 52%, rgba(186, 230, 253, 0.25));
  color: #e0f2fe;
  box-shadow: 0 0 16px color-mix(in srgb, var(--accent) 32%, transparent);
}
[data-theme="light"] .sl-pill {
  background: color-mix(in srgb, var(--accent) 12%, #ffffff);
  color: var(--accent);
  box-shadow: none;
}
.sl-track {
  position: relative; height: 8px; border-radius: 999px;
  background: rgba(148, 163, 184, 0.14);
  border: 1px solid rgba(148, 188, 255, 0.1);
  cursor: ew-resize;
}
.sl-fill {
  position: absolute; left: 0; top: -1px; bottom: -1px; width: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 78%, #1e3a8a), var(--accent), #93c5fd);
  box-shadow: 0 0 18px color-mix(in srgb, var(--accent) 72%, transparent), 0 0 32px color-mix(in srgb, var(--accent) 36%, transparent);
  transform-origin: left center;
  will-change: transform;
}
.sl-thumb {
  position: absolute; top: 50%; left: 0;
  width: 17px; height: 17px; margin-top: -8.5px; margin-left: -8.5px;
  border-radius: 50%;
  background: radial-gradient(circle at 38% 35%, #ffffff 0%, #dbeafe 42%, #3b82f6 100%);
  border: 2px solid #f0f9ff;
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 34%, transparent), 0 0 22px 4px color-mix(in srgb, var(--accent) 82%, transparent);
  will-change: transform;
}
.sl-ticks {
  display: flex; justify-content: space-between;
  font-size: 9.5px; color: #475569; padding: 0 1px;
}
.sl-ticks span { transition: color 180ms ease; }
.sl-ticks span.lit { color: #93c5fd; font-weight: 700; }
.ff-foot {
  display: flex; justify-content: space-between; align-items: center;
  padding-top: 11px;
  border-top: 1px solid rgba(148, 188, 255, 0.1);
  font-size: 10px; color: #475569;
}
[data-theme="light"] .ff-foot { border-top-color: rgba(15, 23, 42, 0.08); }
.ff-sync {
  font-size: 9.5px; font-weight: 700; letter-spacing: 0.08em;
  color: #60a5fa;
  padding: 2px 7px; border-radius: 6px;
  background: rgba(59, 130, 246, 0.12);
}
`,
    js: `
const ffCard = document.getElementById('ffCard');
const ffAura = document.getElementById('ffAura');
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
const pctS = new FORMA.Spring(pct, { stiffness: 150, damping: 22 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  pct = Number(params.rollout);
  if (Number.isFinite(pct)) pctS.set(pct);
});

const idle = FORMA.createIdleController(stage, 2600);
let dragging = false;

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

swBtn.addEventListener('click', () => { idle.markInput(); setEnabled(!enabled); });
slTrack.addEventListener('pointerdown', (e) => { idle.markInput(); dragging = true; scrub(e.clientX); });
window.addEventListener('pointermove', (e) => { if (dragging) scrub(e.clientX); });
window.addEventListener('pointerup', () => { dragging = false; });

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle && !dragging) {
    // Smooth canary rollout ramp: ~28% -> ~62% -> ~78% -> ~92% -> 100%
    const cyc = t % 5.6;
    let target;
    if (cyc < 4.35) {
      const u = cyc / 4.35;
      const base = FORMA.clamp(Number(params.rollout) || 25, 0, 60);
      target = base + (100 - base) * Math.pow(u, 0.92);
    } else if (cyc < 5.05) {
      target = 100;
    } else {
      target = Number(params.rollout) || 25;
    }
    if (!enabled) setEnabled(true);
    pct = target;
    pctS.set(pct);
  }
  const kv = knobS.step(dt);
  swKnob.style.transform = 'translateX(' + (kv * 20).toFixed(2) + 'px)';
  const p = FORMA.clamp(pctS.step(dt), 0, 100);
  const shown = enabled ? Math.round(p) : 0;
  const frac = shown / 100;
  const w = slTrack.clientWidth || 380;
  slFill.style.transform = 'scaleX(' + (enabled ? p / 100 : 0).toFixed(4) + ')';
  slThumb.style.transform = 'translateX(' + ((enabled ? p / 100 : 0) * w).toFixed(1) + 'px)';
  pctPill.textContent = shown + '% Rollout';
  ffAura.style.opacity = enabled ? (0.52 + frac * 0.48).toFixed(3) : '0.08';
  ffAura.style.transform = 'translateX(' + ((frac - 0.5) * 34).toFixed(1) + 'px)';
  tickEls.forEach((el) => {
    const tv = Number(el.dataset.t);
    el.classList.toggle('lit', enabled && Math.abs(shown - tv) <= 13);
  });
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
<div class="dns-wrap">
  <div class="dns-aura" id="dnsAura"></div>
  <div class="dns-card" id="dnsCard">
    <div class="dns-top">
      <div class="dom-left">
        <div class="dom-orb" id="domOrb">
          <span class="orb-spin" id="orbSpin"></span>
          <svg class="orb-chk" id="orbChk" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="5 12.5 10 17.5 19 7.5"/></svg>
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
.dns-wrap {
  position: relative;
  width: min(452px, calc(100% - 36px));
}
.dns-aura {
  position: absolute; inset: -30px -24px; border-radius: 36px;
  background: radial-gradient(ellipse 66% 58% at 68% 36%, color-mix(in srgb, var(--accent) 42%, transparent), transparent 72%);
  filter: blur(26px); pointer-events: none;
  transition: opacity 360ms ease;
}
.dns-card {
  position: relative;
  background: linear-gradient(180deg, rgba(14, 19, 31, 0.96), rgba(9, 12, 20, 0.98));
  border: 1px solid rgba(148, 188, 255, 0.14);
  border-radius: 20px;
  padding: 18px 18px 14px;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.66), inset 0 1px 0 rgba(255, 255, 255, 0.06);
  display: flex; flex-direction: column; gap: 14px;
  color: #f1f5f9;
  transition: border-color 320ms ease;
}
.dns-card.verified { border-color: color-mix(in srgb, var(--accent) 42%, rgba(148, 188, 255, 0.14)); }
[data-theme="light"] .dns-card {
  background: linear-gradient(180deg, #ffffff, #f8fafc);
  border-color: rgba(15, 23, 42, 0.1);
  box-shadow: 0 18px 44px rgba(15, 23, 42, 0.1);
  color: #0f172a;
}
.dns-top { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
.dom-left { display: flex; align-items: center; gap: 11px; }
.dom-orb {
  position: relative; width: 34px; height: 34px; border-radius: 50%;
  background: rgba(59, 130, 246, 0.12);
  border: 1px solid rgba(96, 165, 250, 0.3);
  display: grid; place-items: center; flex-shrink: 0;
  transition: background-color 260ms ease, box-shadow 260ms ease, border-color 260ms ease;
}
.dns-card.verified .dom-orb {
  background: color-mix(in srgb, var(--accent) 26%, rgba(15, 23, 42, 0.6));
  border-color: color-mix(in srgb, var(--accent) 75%, #fff);
  box-shadow: 0 0 18px color-mix(in srgb, var(--accent) 55%, transparent);
}
.orb-spin {
  width: 14px; height: 14px; border-radius: 50%;
  border: 2px solid rgba(147, 197, 253, 0.25);
  border-top-color: #60a5fa;
  display: block;
}
.dns-card.verified .orb-spin { display: none; }
.orb-chk {
  display: none; color: #e0f2fe;
}
.dns-card.verified .orb-chk { display: block; }
.dom-meta { display: flex; flex-direction: column; gap: 2px; }
.dom-name { font-size: 14px; font-weight: 700; letter-spacing: -0.01em; color: inherit; }
.dom-sub { font-size: 9.5px; font-weight: 600; letter-spacing: 0.08em; color: #64748b; }
.dns-card.verified .dom-sub { color: #93c5fd; }
.ssl-pill {
  height: 30px; padding: 0 13px; border-radius: 999px;
  border: 1px solid rgba(148, 188, 255, 0.2);
  background: rgba(30, 41, 59, 0.55);
  color: #94a3b8; font-size: 11.5px; font-weight: 700;
  cursor: pointer; white-space: nowrap;
  transition: background 280ms ease, color 280ms ease, border-color 280ms ease, box-shadow 280ms ease;
}
.dns-card.verified .ssl-pill {
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 44%, rgba(30, 58, 138, 0.55)), color-mix(in srgb, var(--accent) 26%, rgba(15, 23, 42, 0.72)));
  border-color: color-mix(in srgb, var(--accent) 72%, #bae6fd);
  color: #e0f2fe;
  box-shadow: 0 0 22px color-mix(in srgb, var(--accent) 46%, transparent), inset 0 1px 0 rgba(224, 242, 254, 0.24);
}
.rec-box {
  position: relative;
  border-radius: 13px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(148, 188, 255, 0.12);
  padding: 12px 13px 11px;
  display: flex; flex-direction: column; gap: 9px;
  overflow: hidden;
}
[data-theme="light"] .rec-box {
  background: #f1f5f9; border-color: rgba(15, 23, 42, 0.08);
}
.rec-line { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
.rec-left { display: flex; align-items: center; gap: 8px; min-width: 0; }
.rtype {
  font-size: 10px; font-weight: 700; padding: 3px 7px; border-radius: 6px;
  background: color-mix(in srgb, var(--accent) 22%, transparent);
  color: #93c5fd;
  border: 1px solid color-mix(in srgb, var(--accent) 40%, transparent);
}
.rhost { font-size: 11.5px; color: #e2e8f0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
[data-theme="light"] .rhost { color: #1e293b; }
.cname-st {
  display: inline-flex; align-items: center; gap: 6px;
  font-size: 10px; font-weight: 700; padding: 3px 9px; border-radius: 999px;
  background: rgba(148, 163, 184, 0.12);
  border: 1px solid rgba(148, 163, 184, 0.22);
  color: #94a3b8; white-space: nowrap;
  transition: background-color 240ms ease, color 240ms ease, border-color 240ms ease;
}
.dns-card.verified .cname-st {
  background: color-mix(in srgb, var(--accent) 20%, transparent);
  border-color: color-mix(in srgb, var(--accent) 50%, transparent);
  color: #bfdbfe;
}
.st-dot {
  width: 5.5px; height: 5.5px; border-radius: 50%;
  background: currentColor;
}
.rec-line.sub { font-size: 10px; color: #64748b; }
.prop-txt { color: #60a5fa; font-weight: 700; letter-spacing: 0.04em; }
.rec-prog {
  position: absolute; left: 0; right: 0; bottom: 0; height: 2px;
  background: rgba(148, 188, 255, 0.08);
}
.rec-prog i {
  display: block; height: 100%; width: 100%;
  background: linear-gradient(90deg, var(--accent), #7dd3fc);
  box-shadow: 0 0 10px #38bdf8;
  transform-origin: left center;
  will-change: transform;
}
.dns-foot {
  display: flex; justify-content: space-between; align-items: center;
  font-size: 9.5px; color: #475569;
}
.recheck-btn {
  width: 26px; height: 26px; border-radius: 50%;
  border: 1px solid rgba(148, 188, 255, 0.16);
  background: rgba(255, 255, 255, 0.04);
  color: #94a3b8; display: grid; place-items: center;
  cursor: pointer; transition: color 180ms ease, border-color 180ms ease;
}
.recheck-btn:hover { color: #e0f2fe; border-color: rgba(96, 165, 250, 0.5); }
`,
    js: `
const dnsCard = document.getElementById('dnsCard');
const dnsAura = document.getElementById('dnsAura');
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

let cycleClock = 0;
let manualMode = false;
let manualVerified = false;
let spinDeg = 0;

function applyState(verified, prog) {
  dnsCard.classList.toggle('verified', verified);
  dnsAura.style.opacity = verified ? '0.95' : '0.35';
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
}

sslPill.addEventListener('click', () => {
  idle.markInput();
  manualMode = true;
  manualVerified = !dnsCard.classList.contains('verified');
  applyState(manualVerified, manualVerified ? 1 : 0.48);
});
recheckBtn.addEventListener('click', triggerRecheck);

applyState(false, 0.25);

FORMA.createLoop(({ dt }) => {
  const spd = Number(params.cycleSpeed) || 1.0;
  if (idle.idle) manualMode = false;

  if (!manualMode) {
    // 5.6s loop: 0..1.38s Checking (covers t=0.45s), 1.38..5.1s SSL Active (covers t=1.30, 2.15, 3.00s)
    cycleClock = (cycleClock + dt * spd) % 5.6;
    const verified = cycleClock >= 1.38 && cycleClock < 5.1;
    const prog = verified ? 1 : FORMA.clamp((cycleClock % 1.38) / 1.38, 0.1, 0.96);
    applyState(verified, prog);
  } else if (!manualVerified) {
    cycleClock += dt * spd;
    if (cycleClock >= 0.95) {
      manualVerified = true;
      applyState(true, 1);
    } else {
      applyState(false, cycleClock / 0.95);
    }
  }

  if (!dnsCard.classList.contains('verified')) {
    spinDeg = (spinDeg + dt * 420) % 360;
    orbSpin.style.transform = 'rotate(' + spinDeg.toFixed(1) + 'deg)';
    recheckIc.style.transform = 'rotate(' + spinDeg.toFixed(1) + 'deg)';
  } else {
    recheckIc.style.transform = 'rotate(0deg)';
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
<div class="env-pill" id="envPill">
  <span class="env-badge mono"><i class="b-dot"></i>API_KEY</span>
  <div class="val-slot mono" id="valSlot">
    <div class="masked">••••••••••••••••••</div>
    <div class="revealed" id="revLayer">sk_live_94xK2mP8qV</div>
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
`,
    css: `
.env-pill {
  width: min(414px, calc(100% - 36px));
  height: 54px;
  padding: 0 9px 0 10px;
  border-radius: 16px;
  background: var(--card-bg);
  border: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow: 0 12px 34px rgba(15, 23, 42, 0.07), 0 2px 6px rgba(15, 23, 42, 0.03);
  display: flex; align-items: center; gap: 12px;
  transition: box-shadow 260ms ease, border-color 260ms ease;
}
.env-pill.open {
  border-color: color-mix(in srgb, var(--accent) 34%, rgba(15, 23, 42, 0.08));
  box-shadow: 0 14px 36px color-mix(in srgb, var(--accent) 12%, rgba(15, 23, 42, 0.07));
}
[data-theme="dark"] .env-pill {
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.52);
}
.env-badge {
  display: inline-flex; align-items: center; gap: 6px;
  height: 32px; padding: 0 11px; border-radius: 10px;
  background: #f1f5f9;
  color: #334155; font-size: 11px; font-weight: 700; letter-spacing: 0.03em;
  flex-shrink: 0;
}
[data-theme="dark"] .env-badge { background: rgba(255, 255, 255, 0.07); color: #cbd5e1; }
.b-dot {
  width: 5.5px; height: 5.5px; border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 8px color-mix(in srgb, var(--accent) 65%, transparent);
}
.val-slot {
  position: relative; flex: 1; height: 34px;
  overflow: hidden;
  display: flex; align-items: center;
  font-size: 13px; letter-spacing: 0.02em;
}
.masked { color: #64748b; letter-spacing: 0.11em; font-size: 12.5px; white-space: nowrap; }
.revealed {
  position: absolute; inset: 0;
  display: flex; align-items: center;
  background: var(--card-bg);
  color: #334155; font-weight: 500;
  white-space: nowrap;
  clip-path: inset(0 100% 0 0);
  will-change: clip-path;
}
[data-theme="dark"] .revealed { color: #e2e8f0; }
.beam {
  position: absolute; top: 1px; bottom: 1px; left: 0; width: 26px; margin-left: -13px;
  border-radius: 99px;
  background: linear-gradient(90deg, transparent 0%, color-mix(in srgb, var(--accent) 55%, transparent) 38%, color-mix(in srgb, var(--accent) 95%, #fff) 50%, color-mix(in srgb, var(--accent) 55%, transparent) 62%, transparent 100%);
  box-shadow: 0 0 22px 6px color-mix(in srgb, var(--accent) 42%, transparent);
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
  width: 30px; height: 30px; border-radius: 8px; border: 0;
  background: transparent; color: #64748b;
  display: grid; place-items: center; cursor: pointer;
  transition: background-color 180ms ease, color 180ms ease;
}
.ic-btn:hover { color: var(--ink); }
.ic-btn.active {
  background: color-mix(in srgb, var(--accent) 18%, #ffffff);
  color: #0284c7;
}
[data-theme="dark"] .ic-btn.active {
  background: color-mix(in srgb, var(--accent) 24%, transparent);
  color: #7dd3fc;
}
.ic-btn.copied {
  background: color-mix(in srgb, var(--accent) 20%, #ffffff);
  color: #0284c7;
}
[data-theme="dark"] .ic-btn.copied {
  background: color-mix(in srgb, var(--accent) 24%, transparent);
  color: #7dd3fc;
}
`,
    js: `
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
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  wipeS.stiffness = Number(params.wipeSpeed) || 135;
});

const idle = FORMA.createIdleController(stage, 2800);
let revealed = false;
let cpTimer = 0;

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

envPill.addEventListener('click', (e) => {
  if (e.target && e.target.closest && e.target.closest('#cpBtn')) return;
  idle.markInput();
  setCopied(false);
  cpTimer = 0;
  setReveal(!revealed);
});
cpBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  idle.markInput();
  cpTimer = 1.4;
  setCopied(true);
});

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  let v;
  if (idle.idle) {
    // 5.2s cycle: 0..1.42s masked (t=0.45), 1.42..2.18s optical reveal sweep (t=1.30 mid-beam), 2.18..3.15s revealed (t=2.15), 3.15..4.15s revealed + copied checkmark (t=3.00), 4.15..4.75s re-mask
    const cyc = t % 5.2;
    if (cyc < 1.42) {
      v = 0;
      if (revealed) setReveal(false);
      setCopied(false);
    } else if (cyc < 2.18) {
      v = (cyc - 1.42) / 0.76;
      if (!revealed) setReveal(true);
      setCopied(false);
    } else if (cyc < 3.15) {
      v = 1;
      if (!revealed) setReveal(true);
      setCopied(false);
    } else if (cyc < 4.15) {
      v = 1;
      if (!revealed) setReveal(true);
      setCopied(true);
    } else if (cyc < 4.75) {
      v = 1 - (cyc - 4.15) / 0.6;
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

  const rightInset = ((1 - v) * 100).toFixed(2);
  revLayer.style.clipPath = 'inset(0 ' + rightInset + '% 0 0)';
  const w = valSlot.clientWidth || 180;
  beam.style.transform = 'translateX(' + (v * w).toFixed(1) + 'px)';
  const activeSweep = v > 0.03 && v < 0.97;
  beam.style.opacity = activeSweep ? '0.95' : '0';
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
<div class="pr-wrap">
  <div class="pr-aura" id="prAura"></div>
  <button class="pr-pill" id="prPill" type="button">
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
      <span id="cntTxt">1/3</span>
    </span>
  </button>
</div>
`,
    css: `
.pr-wrap {
  position: relative;
  width: min(414px, calc(100% - 36px));
}
.pr-aura {
  position: absolute; inset: -18px -12px; border-radius: 999px;
  background: radial-gradient(ellipse 68% 60% at 50% 50%, color-mix(in srgb, var(--accent) 34%, transparent), transparent 72%);
  filter: blur(22px); pointer-events: none;
  transition: opacity 320ms ease;
}
.pr-pill {
  position: relative; width: 100%;
  height: 66px; padding: 0 14px 0 15px;
  border-radius: 999px;
  background: linear-gradient(180deg, rgba(16, 21, 33, 0.96), rgba(10, 13, 21, 0.98));
  border: 1px solid rgba(148, 188, 255, 0.15);
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.06);
  display: flex; align-items: center; gap: 13px;
  cursor: pointer; text-align: left; color: #f1f5f9;
  transition: border-color 280ms ease, transform 140ms ease;
}
.pr-pill:active { transform: scale(0.98); }
.pr-pill.approved {
  border-color: color-mix(in srgb, var(--accent) 55%, rgba(186, 230, 253, 0.25));
}
[data-theme="light"] .pr-pill {
  background: #ffffff;
  border-color: rgba(15, 23, 42, 0.1);
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.09);
  color: #0f172a;
}
.reviewers { display: flex; align-items: center; gap: 6px; flex-shrink: 0; }
.rev { position: relative; width: 32px; height: 32px; }
.rav {
  width: 32px; height: 32px; border-radius: 50%;
  display: grid; place-items: center;
  font-size: 10px; font-weight: 700;
  background: rgba(30, 41, 59, 0.8);
  color: #64748b;
  border: 1.5px solid rgba(148, 163, 184, 0.2);
  transition: border-color 240ms ease, color 240ms ease, box-shadow 240ms ease, background-color 240ms ease;
}
[data-theme="light"] .rav { background: #f1f5f9; color: #64748b; border-color: rgba(15, 23, 42, 0.12); }
.rev.ok .rav {
  color: #e0f2fe;
  background: color-mix(in srgb, var(--accent) 22%, rgba(15, 23, 42, 0.85));
  border-color: color-mix(in srgb, var(--accent) 85%, #bae6fd);
  box-shadow: 0 0 14px color-mix(in srgb, var(--accent) 55%, transparent);
}
.rchk {
  position: absolute; right: -2px; bottom: -2px;
  width: 13px; height: 13px; border-radius: 50%;
  background: var(--accent); color: #ffffff;
  font-size: 8px; font-weight: 800;
  display: grid; place-items: center;
  border: 1.5px solid #0b0f19;
  transform: scale(0);
  transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
}
.rev.ok .rchk { transform: scale(1); }
.pr-div {
  width: 1px; height: 28px;
  background: rgba(148, 188, 255, 0.14);
  flex-shrink: 0;
}
.pr-center { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.pr-meta { font-size: 9.5px; font-weight: 600; color: #64748b; letter-spacing: 0.03em; }
.status-slot { height: 20px; overflow: hidden; position: relative; }
.slot-track { will-change: transform; }
.slot-line {
  height: 20px; line-height: 20px;
  font-size: 13.5px; font-weight: 600; color: inherit;
  white-space: nowrap;
}
.ok-cnt { font-size: 12px; font-weight: 700; color: #60a5fa; }
.cnt-pill {
  display: inline-flex; align-items: center; gap: 6px;
  height: 30px; padding: 0 12px; border-radius: 999px;
  background: rgba(30, 41, 59, 0.65);
  border: 1px solid rgba(148, 188, 255, 0.16);
  color: #94a3b8; font-size: 11px; font-weight: 700;
  flex-shrink: 0;
  transition: background 260ms ease, color 260ms ease, border-color 260ms ease, box-shadow 260ms ease;
}
.pr-pill.approved .cnt-pill {
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 40%, rgba(30, 58, 138, 0.5)), color-mix(in srgb, var(--accent) 24%, rgba(15, 23, 42, 0.74)));
  border-color: color-mix(in srgb, var(--accent) 70%, #bae6fd);
  color: #dbeafe;
  box-shadow: 0 0 18px color-mix(in srgb, var(--accent) 42%, transparent), inset 0 1px 0 rgba(224, 242, 254, 0.22);
}
.cnt-ic { font-size: 8px; color: #60a5fa; }
.pr-pill.approved .cnt-ic { font-size: 10.5px; color: #93c5fd; }
`,
    js: `
const prPill = document.getElementById('prPill');
const prAura = document.getElementById('prAura');
const revs = [0, 1, 2].map((i) => document.getElementById('rev' + i));
const slotTrack = document.getElementById('slotTrack');
const cntIc = document.getElementById('cntIc');
const cntTxt = document.getElementById('cntTxt');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 3000);

const slotS = new FORMA.Spring(0, { stiffness: 190, damping: 22 });
let count = 1;
let lastAuto = -1;

function setCount(n) {
  count = ((n % 4) + 4) % 4;
  if (count === 0) count = 1;
  const approved = count >= 3;
  revs.forEach((r, i) => r.classList.toggle('ok', i < count));
  prPill.classList.toggle('approved', approved);
  prAura.style.opacity = approved ? '0.95' : (0.2 + count * 0.16).toFixed(2);
  cntIc.textContent = approved ? '✓' : '●';
  cntTxt.textContent = count + '/3';
  slotS.set(approved ? 1 : 0);
}

prPill.addEventListener('click', () => {
  idle.markInput();
  setCount(count === 3 ? 2 : count + 1);
});

setCount(1);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.cycleSpeed) || 1.0;
  if (idle.idle) {
    // 5.4s loop: 0..1.42s -> 1/3 (t=0.45), 1.42..2.22s -> 2/3 (t=1.30), 2.22..4.95s -> 3/3 Approved (t=2.15, 3.00)
    const cyc = (t * spd) % 5.4;
    const step = cyc < 1.42 ? 1 : (cyc < 2.22 ? 2 : (cyc < 4.95 ? 3 : 1));
    if (step !== lastAuto) { lastAuto = step; setCount(step); }
  }
  const sv = FORMA.clamp(slotS.step(dt), -0.05, 1.05);
  slotTrack.style.transform = 'translateY(' + (-sv * 20).toFixed(2) + 'px)';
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
<div class="k8s-card">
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
`,
    css: `
.k8s-card {
  width: min(392px, calc(100% - 36px));
  background: radial-gradient(ellipse 62% 48% at 84% 6%, color-mix(in srgb, var(--accent) 14%, transparent), transparent 62%), var(--card-bg);
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 20px;
  padding: 16px 18px 14px;
  box-shadow: 0 16px 42px rgba(15, 23, 42, 0.08), 0 2px 6px rgba(15, 23, 42, 0.03);
  display: flex; flex-direction: column; gap: 14px;
}
[data-theme="dark"] .k8s-card {
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.54);
}
.k8s-head { display: flex; justify-content: space-between; align-items: center; }
.k8s-brand { display: flex; align-items: center; gap: 8px; }
.k8s-dot {
  width: 8px; height: 8px; border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 10px color-mix(in srgb, var(--accent) 55%, transparent);
}
.k8s-title { font-size: 13.5px; font-weight: 700; color: var(--ink); letter-spacing: -0.01em; }
.ready-pill {
  font-size: 10.5px; font-weight: 700;
  padding: 4px 10px; border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 12%, transparent);
  color: var(--accent);
  border: 1px solid color-mix(in srgb, var(--accent) 24%, transparent);
}
.pod-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 9px;
}
.pod {
  position: relative;
  height: 36px; border-radius: 10px;
  border: 1px solid color-mix(in srgb, var(--accent) 18%, transparent);
  background: color-mix(in srgb, var(--accent) 8%, var(--card-bg));
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px;
  cursor: pointer; padding: 0;
  will-change: transform, opacity;
  transition: background-color 240ms ease, border-color 240ms ease, box-shadow 260ms ease;
}
.pod i {
  display: block; width: 12px; height: 2.5px; border-radius: 99px;
  background: color-mix(in srgb, var(--accent) 70%, transparent);
  transition: background-color 220ms ease, width 220ms ease;
}
.pod i:last-child { width: 8px; opacity: 0.55; }
.pod.booting {
  background: var(--card-surface);
  border-color: rgba(148, 163, 184, 0.25);
  border-style: dashed;
}
.pod.booting i { background: #94a3b8; opacity: 0.45; }
.pod.fresh {
  background: color-mix(in srgb, var(--accent) 18%, var(--card-bg));
  border-color: var(--accent);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--accent) 26%, transparent), 0 6px 16px color-mix(in srgb, var(--accent) 24%, transparent);
}
.pod.fresh i { background: var(--accent); opacity: 1; }
.k8s-foot {
  display: flex; justify-content: space-between; align-items: center;
  padding-top: 10px;
  border-top: 1px solid var(--line);
  font-size: 10px; color: var(--ink-3);
}
`,
    js: `
const grid = document.getElementById('podGrid');
const readyPill = document.getElementById('readyPill');
const k8sStatus = document.getElementById('k8sStatus');
const k8sCap = document.getElementById('k8sCap');

const TOTAL = 18;
const pods = [];
const scaleS = [];
let bootingIdx = 10; // row 2, col 5 (pod-11)
let isBooting = true;
let freshIdx = -1;

for (let i = 0; i < TOTAL; i++) {
  const el = document.createElement('button');
  el.type = 'button';
  el.className = 'pod';
  el.innerHTML = '<i></i><i></i>';
  el.addEventListener('click', () => {
    idle.markInput();
    bootingIdx = i;
    isBooting = true;
    freshIdx = -1;
    manualClock = 0;
    syncVisuals();
  });
  grid.appendChild(el);
  pods.push(el);
  scaleS.push(new FORMA.Spring(1, { stiffness: 320, damping: 18 }));
}

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 3000);

let manualClock = 0;
let lastPhase = -1;

function syncVisuals() {
  const ready = isBooting ? TOTAL - 1 : TOTAL;
  readyPill.textContent = ready + '/' + TOTAL + ' Ready';
  k8sCap.textContent = Math.round((ready / TOTAL) * 100) + '% capacity';
  k8sStatus.textContent = isBooting
    ? ('eu-west-1 · booting pod-' + String(bootingIdx + 1).padStart(2, '0'))
    : 'eu-west-1 · replica scaled';
  pods.forEach((el, i) => {
    el.classList.toggle('booting', isBooting && i === bootingIdx);
    el.classList.toggle('fresh', !isBooting && i === freshIdx);
  });
}

syncVisuals();

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const rate = Number(params.pulseRate) || 1.0;

  if (idle.idle) {
    // 5.6s cycle: 0..1.45s booting pod-11 (t=0.45), 1.45..5.1s 18/18 Ready with fresh highlight ring (t=1.30, 2.15, 3.00)
    const cyc = (t * rate) % 5.6;
    const phase = cyc < 1.45 ? 0 : 1;
    if (phase !== lastPhase) {
      lastPhase = phase;
      if (phase === 0) {
        bootingIdx = 10;
        isBooting = true;
        freshIdx = -1;
      } else {
        isBooting = false;
        freshIdx = bootingIdx;
        scaleS[bootingIdx].impulse(3.2);
      }
      syncVisuals();
    }
  } else if (isBooting) {
    manualClock += dt * rate;
    if (manualClock > 1.25) {
      isBooting = false;
      freshIdx = bootingIdx;
      scaleS[bootingIdx].impulse(3.2);
      syncVisuals();
    }
  }

  pods.forEach((el, i) => {
    const sc = scaleS[i].step(dt);
    if (isBooting && i === bootingIdx) {
      el.style.opacity = (0.45 + 0.35 * Math.sin(t * 7)).toFixed(3);
      el.style.transform = 'scale(0.95)';
    } else {
      const wave = 0.86 + 0.14 * Math.sin(t * 2.2 * rate + i * 0.38);
      el.style.opacity = (i === freshIdx ? 1 : wave).toFixed(3);
      el.style.transform = 'scale(' + sc.toFixed(3) + ')';
    }
  });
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
<div class="log-stack">
  <div class="log-bar-wrap">
    <div class="bar-glow" id="barGlow"></div>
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
.log-stack {
  width: min(444px, calc(100% - 36px));
  display: flex; flex-direction: column; gap: 11px;
}
.log-bar-wrap { position: relative; }
.bar-glow {
  position: absolute; top: -14px; left: 0; width: 25%; height: 68px;
  border-radius: 999px;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 48%, transparent), transparent 70%);
  filter: blur(16px); pointer-events: none;
  will-change: transform;
}
.log-bar {
  position: relative;
  display: grid; grid-template-columns: repeat(4, 1fr);
  padding: 5px; border-radius: 15px;
  background: linear-gradient(180deg, rgba(16, 21, 33, 0.96), rgba(10, 13, 21, 0.98));
  border: 1px solid rgba(148, 188, 255, 0.13);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.55);
}
[data-theme="light"] .log-bar {
  background: #ffffff; border-color: rgba(15, 23, 42, 0.09);
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.08);
}
.lv-slider {
  position: absolute; top: 5px; left: 5px;
  width: calc((100% - 10px) / 4); height: calc(100% - 10px);
  border-radius: 10px;
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 48%, rgba(30, 58, 138, 0.5)), color-mix(in srgb, var(--accent) 26%, rgba(15, 23, 42, 0.7)));
  border: 1px solid color-mix(in srgb, var(--accent) 72%, #bae6fd);
  box-shadow: 0 0 18px color-mix(in srgb, var(--accent) 45%, transparent);
  will-change: transform;
}
[data-theme="light"] .lv-slider {
  background: color-mix(in srgb, var(--accent) 14%, #ffffff);
  box-shadow: 0 2px 10px color-mix(in srgb, var(--accent) 20%, transparent);
}
.lv-btn {
  position: relative; z-index: 1;
  height: 32px; border: 0; background: transparent;
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  font-size: 11.5px; font-weight: 600; color: #64748b;
  cursor: pointer; transition: color 200ms ease;
}
.lv-btn.active { color: #f8fafc; }
[data-theme="light"] .lv-btn.active { color: #0f172a; }
.lv-btn .d { width: 5px; height: 5px; border-radius: 50%; background: currentColor; opacity: 0.55; }
.lv-btn.active .d { opacity: 1; background: #93c5fd; box-shadow: 0 0 8px #60a5fa; }
.lv-btn .cnt {
  font-style: normal; font-size: 9.5px; font-weight: 700;
  padding: 1px 5px; border-radius: 5px;
  background: rgba(148, 163, 184, 0.14); color: #94a3b8;
}
.lv-btn.active .cnt { background: rgba(255, 255, 255, 0.18); color: #e0f2fe; }
[data-theme="light"] .lv-btn.active .cnt { background: color-mix(in srgb, var(--accent) 18%, transparent); color: var(--accent); }
.log-box {
  background: linear-gradient(180deg, rgba(14, 19, 30, 0.96), rgba(9, 12, 20, 0.98));
  border: 1px solid rgba(148, 188, 255, 0.12);
  border-radius: 15px;
  padding: 9px 10px;
  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.58);
  display: flex; flex-direction: column; gap: 7px;
  color: #e2e8f0;
}
[data-theme="light"] .log-box {
  background: #ffffff; border-color: rgba(15, 23, 42, 0.09);
  box-shadow: 0 14px 36px rgba(15, 23, 42, 0.07); color: #0f172a;
}
.l-row {
  display: flex; align-items: center; gap: 8px;
  padding: 8px 10px; border-radius: 10px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(148, 188, 255, 0.08);
  font-size: 11px;
  will-change: transform, opacity;
}
[data-theme="light"] .l-row { background: #f8fafc; border-color: rgba(15, 23, 42, 0.06); }
.l-rail { width: 2.5px; height: 18px; border-radius: 99px; flex-shrink: 0; }
.l-rail.info { background: #38bdf8; box-shadow: 0 0 8px #38bdf8; }
.l-rail.warn { background: #93c5fd; box-shadow: 0 0 8px #60a5fa; }
.l-rail.err { background: #f87171; box-shadow: 0 0 8px #f87171; }
.ts { color: #64748b; font-size: 10px; flex-shrink: 0; }
.b { font-size: 9px; font-weight: 800; padding: 2px 6px; border-radius: 5px; flex-shrink: 0; letter-spacing: 0.04em; }
.b.info { background: rgba(56, 189, 248, 0.16); color: #7dd3fc; }
.b.warn { background: rgba(147, 197, 253, 0.16); color: #bfdbfe; }
.b.err { background: rgba(248, 113, 113, 0.18); color: #fca5a5; }
.lm { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 500; }
.lat {
  font-size: 9.5px; font-weight: 700; color: #60a5fa;
  padding: 2px 6px; border-radius: 6px;
  background: rgba(59, 130, 246, 0.12);
  border: 1px solid rgba(96, 165, 250, 0.2);
  flex-shrink: 0;
}
`,
    js: `
const logData = {
  ALL: [
    { ts: '14:02:18.94', lv: 'info', tag: 'INFO', msg: 'Worker pool hydrated · 128 tasks', ms: '12ms' },
    { ts: '14:02:19.11', lv: 'warn', tag: 'WRN', msg: 'Cache near cap · 84% allocated', ms: '28ms' },
  ],
  INFO: [
    { ts: '14:02:19.52', lv: 'info', tag: 'INFO', msg: 'Stream synced · shard-04 ready', ms: '9ms' },
    { ts: '14:02:19.85', lv: 'info', tag: 'INFO', msg: 'Checkpoint verified · 42 events', ms: '3ms' },
  ],
  WARN: [
    { ts: '14:02:20.40', lv: 'warn', tag: 'WRN', msg: 'Retry backoff · socket pool 3/4', ms: '140ms' },
    { ts: '14:02:20.53', lv: 'warn', tag: 'WRN', msg: 'Queue depth high · 19 pending', ms: '62ms' },
  ],
  ERROR: [
    { ts: '14:02:21.02', lv: 'err', tag: 'ERR', msg: 'Handshake timeout · edge-us-2', ms: '504ms' },
    { ts: '14:02:21.44', lv: 'err', tag: 'ERR', msg: 'Checksum mismatch · block #7', ms: '18ms' },
  ],
};
const levels = ['ALL', 'INFO', 'WARN', 'ERROR'];
const btns = Array.from(document.querySelectorAll('.lv-btn'));
const lvSlider = document.getElementById('lvSlider');
const barGlow = document.getElementById('barGlow');
const rowEls = [document.getElementById('row0'), document.getElementById('row1')];

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 3000);

const xS = new FORMA.Spring(1, { stiffness: 260, damping: 24 });
const fadeS = new FORMA.Spring(1, { stiffness: 240, damping: 24 });
let sel = 1;
let lastAuto = -1;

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
  sel = ((idx % 4) + 4) % 4;
  btns.forEach((b, i) => b.classList.toggle('active', i === sel));
  xS.set(sel);
  fadeS.snap(0.25);
  fadeS.set(1);
  renderRows(levels[sel]);
}

btns.forEach((b) => b.addEventListener('click', (e) => {
  e.stopPropagation();
  idle.markInput();
  const target = Number(b.dataset.i);
  setLevel(target === sel ? sel + 1 : target);
}));
document.getElementById('logBox').addEventListener('click', () => {
  idle.markInput();
  setLevel(sel + 1);
});
setLevel(1);
xS.snap(1);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.cycleSpeed) || 1.0;
  if (idle.idle) {
    // 5.8s cycle: 0..2.25s INFO (t=0.45, 1.30), 2.25..4.45s WARN (t=2.15, 3.00), 4.45..5.45s ERROR, 5.45..5.8s ALL
    const cyc = (t * spd) % 5.8;
    const step = cyc < 2.25 ? 1 : (cyc < 4.45 ? 2 : (cyc < 5.45 ? 3 : 0));
    if (step !== lastAuto) { lastAuto = step; setLevel(step); }
  }
  const pos = xS.step(dt);
  lvSlider.style.transform = 'translateX(' + (pos * 100).toFixed(2) + '%)';
  barGlow.style.transform = 'translateX(' + (pos * 100).toFixed(2) + '%)';
  const fv = FORMA.clamp(fadeS.step(dt), 0, 1);
  rowEls.forEach((r, i) => {
    r.style.opacity = fv.toFixed(3);
    r.style.transform = 'translateY(' + ((1 - fv) * (6 + i * 3)).toFixed(2) + 'px)';
  });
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
      { key: 'stiffness', labelZh: '数字弹力', labelEn: 'Digit Spring', type: 'range', defaultValue: 320, min: 160, max: 500, step: 20 },
      { key: 'accent', labelZh: '步进高亮色', labelEn: 'Bump Accent', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<div class="sv-pill" id="svPill">
  <span class="sv-v mono">v</span>
  <button class="dig-tile" id="tMaj" data-k="maj" type="button" aria-label="Bump major">
    <i class="chev"></i>
    <span class="dig-win mono"><span class="dig" id="dMaj">2</span></span>
  </button>
  <span class="dot mono">.</span>
  <button class="dig-tile" id="tMin" data-k="min" type="button" aria-label="Bump minor">
    <i class="chev"></i>
    <span class="dig-win mono"><span class="dig" id="dMin">4</span></span>
  </button>
  <span class="dot mono">.</span>
  <button class="dig-tile" id="tPat" data-k="pat" type="button" aria-label="Bump patch">
    <i class="chev"></i>
    <span class="dig-win mono"><span class="dig" id="dPat">8</span></span>
  </button>
</div>
`,
    css: `
.sv-pill {
  display: inline-flex; align-items: center; gap: 9px;
  padding: 11px 16px 11px 22px;
  border-radius: 999px;
  background: var(--card-bg);
  border: 1px solid rgba(15, 23, 42, 0.09);
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.08), 0 2px 6px rgba(15, 23, 42, 0.03);
  transition: border-color 240ms ease, box-shadow 260ms ease;
}
.sv-pill.bumping {
  border-color: color-mix(in srgb, var(--accent) 55%, transparent);
  box-shadow: 0 0 0 3.5px color-mix(in srgb, var(--accent) 14%, transparent), 0 16px 40px color-mix(in srgb, var(--accent) 18%, rgba(15, 23, 42, 0.08));
}
[data-theme="dark"] .sv-pill {
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55);
}
.sv-v {
  font-size: 16px; font-weight: 700; color: #64748b;
  margin-right: 4px;
}
.dot {
  font-size: 18px; font-weight: 700; color: #94a3b8;
  margin: 0 1px; transform: translateY(4px);
}
.dig-tile {
  position: relative;
  width: 52px; height: 50px;
  border-radius: 14px;
  border: 1px solid rgba(15, 23, 42, 0.09);
  background: #f8fafc;
  color: var(--ink);
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; padding: 0;
  transition: border-color 240ms ease, background-color 240ms ease, color 240ms ease, box-shadow 260ms ease, transform 120ms ease;
}
[data-theme="dark"] .dig-tile {
  background: rgba(255, 255, 255, 0.05);
  border-color: rgba(255, 255, 255, 0.12);
}
.dig-tile:active { transform: scale(0.94); }
.dig-tile.lit {
  background: color-mix(in srgb, var(--accent) 11%, var(--card-bg));
  border-color: color-mix(in srgb, var(--accent) 72%, transparent);
  color: var(--accent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 16%, transparent), 0 4px 14px color-mix(in srgb, var(--accent) 18%, transparent);
}
.chev {
  position: absolute; top: 5px; left: 50%;
  width: 5.5px; height: 5.5px; margin-left: -2.75px;
  border-left: 1.5px solid currentColor;
  border-top: 1.5px solid currentColor;
  transform: rotate(45deg);
  opacity: 0;
  transition: opacity 200ms ease;
}
.dig-tile:hover .chev { opacity: 0.45; }
.dig-tile.lit .chev { opacity: 0.78; }
.dig-win {
  height: 28px; overflow: hidden;
  display: flex; align-items: center; justify-content: center;
  font-size: 21px; font-weight: 700; letter-spacing: -0.02em;
}
.dig { display: inline-block; line-height: 28px; will-change: transform; }
`,
    js: `
const svPill = document.getElementById('svPill');
const tMaj = document.getElementById('tMaj');
const tMin = document.getElementById('tMin');
const tPat = document.getElementById('tPat');
const dMaj = document.getElementById('dMaj');
const dMin = document.getElementById('dMin');
const dPat = document.getElementById('dPat');
const tiles = [tMaj, tMin, tPat];

let params = Object.assign({}, FORMA.params);
const sMaj = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 320, damping: 21 });
const sMin = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 320, damping: 21 });
const sPat = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 320, damping: 21 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  const k = Number(params.stiffness) || 320;
  sMaj.stiffness = k; sMin.stiffness = k; sPat.stiffness = k;
});

const idle = FORMA.createIdleController(stage, 3000);
let maj = 2, min = 4, pat = 8;
const litTimers = [0, 0, 0];

function applyDigits() {
  dMaj.textContent = String(maj);
  dMin.textContent = String(min);
  dPat.textContent = String(pat);
}

function bump(kind) {
  if (kind === 'maj') {
    maj = maj >= 9 ? 1 : maj + 1;
    min = 0; pat = 0;
    sMaj.snap(24); sMaj.set(0);
    sMin.snap(20); sMin.set(0);
    sPat.snap(20); sPat.set(0);
    litTimers[0] = 0.78; litTimers[1] = 0.78; litTimers[2] = 0.78;
  } else if (kind === 'min') {
    min = min >= 9 ? 0 : min + 1;
    pat = 0;
    sMin.snap(24); sMin.set(0);
    sPat.snap(20); sPat.set(0);
    litTimers[1] = 0.78; litTimers[2] = 0.78;
  } else {
    if (pat >= 9) {
      pat = 0;
      min = min >= 9 ? 0 : min + 1;
      sMin.snap(24); sMin.set(0);
      sPat.snap(24); sPat.set(0);
      litTimers[1] = 0.82; litTimers[2] = 0.82;
    } else {
      pat += 1;
      sPat.snap(24); sPat.set(0);
      litTimers[2] = 0.72;
    }
  }
  applyDigits();
}

tiles.forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); bump(b.dataset.k); }));
svPill.addEventListener('click', () => { idle.markInput(); bump('pat'); });
applyDigits();

let lastPhase = -1;
FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    // 5.6s cycle: 0..2.4s -> v2.4.8 (t=0.45, 1.30 clean resting), 2.4..3.85s -> v2.4.9 (t=2.15 bumping blue ring!, t=3.00 settled), 3.85..5.6s -> v2.5.0
    const cyc = t % 5.6;
    const phase = cyc < 2.4 ? 0 : (cyc < 3.85 ? 1 : 2);
    if (phase !== lastPhase) {
      lastPhase = phase;
      if (phase === 0) {
        maj = 2; min = 4; pat = 8;
        litTimers[0] = 0; litTimers[1] = 0; litTimers[2] = 0;
        applyDigits();
      } else if (phase === 1) {
        maj = 2; min = 4; pat = 9;
        sPat.snap(24); sPat.set(0);
        litTimers[0] = 0; litTimers[1] = 0; litTimers[2] = 0.72;
        applyDigits();
      } else {
        maj = 2; min = 5; pat = 0;
        sMin.snap(24); sMin.set(0);
        sPat.snap(24); sPat.set(0);
        litTimers[0] = 0; litTimers[1] = 0.78; litTimers[2] = 0.78;
        applyDigits();
      }
    }
  }

  let anyLit = false;
  for (let i = 0; i < 3; i++) {
    if (litTimers[i] > 0) { litTimers[i] = Math.max(0, litTimers[i] - dt); anyLit = true; }
    tiles[i].classList.toggle('lit', litTimers[i] > 0);
  }
  svPill.classList.toggle('bumping', anyLit);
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
<div class="edge-wrap">
  <div class="edge-glow" id="edgeGlow"></div>
  <div class="edge-pills" id="edgePills">
    <div class="edge-bg" id="edgeBg"></div>
    <button class="e-btn" data-i="0" type="button"><span class="e-code mono">SFO</span><span class="e-ms mono"><i class="ed"></i><em id="ms0">25ms</em></span></button>
    <button class="e-btn active" data-i="1" type="button"><span class="e-code mono">FRA</span><span class="e-ms mono"><i class="ed"></i><em id="ms1">32ms</em></span></button>
    <button class="e-btn" data-i="2" type="button"><span class="e-code mono">NRT</span><span class="e-ms mono"><i class="ed"></i><em id="ms2">14ms</em></span></button>
    <button class="e-btn" data-i="3" type="button"><span class="e-code mono">SIN</span><span class="e-ms mono"><i class="ed"></i><em id="ms3">19ms</em></span></button>
  </div>
</div>
`,
    css: `
.edge-wrap {
  position: relative;
  width: min(376px, calc(100% - 36px));
}
.edge-glow {
  position: absolute; top: -24px; left: 0;
  width: 25%; height: 104px; border-radius: 999px;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 64%, transparent), transparent 68%);
  filter: blur(22px); pointer-events: none;
  will-change: transform;
}
.edge-pills {
  position: relative;
  display: grid; grid-template-columns: repeat(4, 1fr);
  padding: 5px; border-radius: 17px;
  background: linear-gradient(180deg, rgba(16, 21, 33, 0.96), rgba(10, 13, 21, 0.98));
  border: 1px solid rgba(148, 188, 255, 0.13);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.62), inset 0 1px 0 rgba(255, 255, 255, 0.05);
}
[data-theme="light"] .edge-pills {
  background: #ffffff; border-color: rgba(15, 23, 42, 0.09);
  box-shadow: 0 14px 36px rgba(15, 23, 42, 0.09);
}
.edge-bg {
  position: absolute; top: 5px; left: 5px;
  width: calc((100% - 10px) / 4); height: calc(100% - 10px);
  border-radius: 12px;
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 95%, #60a5fa), color-mix(in srgb, var(--accent) 78%, #1d4ed8));
  border: 1px solid rgba(191, 219, 254, 0.45);
  box-shadow: 0 6px 22px color-mix(in srgb, var(--accent) 52%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.3);
  will-change: transform;
}
.e-btn {
  position: relative; z-index: 1;
  height: 48px; border: 0; background: transparent; cursor: pointer;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px;
}
.e-code {
  font-size: 11.5px; font-weight: 700; letter-spacing: 0.05em;
  color: #64748b; transition: color 200ms ease;
}
.e-ms {
  display: inline-flex; align-items: center; gap: 4px;
  font-size: 9.5px; font-weight: 600; color: #475569;
  transition: color 200ms ease;
}
.e-ms em { font-style: normal; }
.ed {
  width: 4.5px; height: 4.5px; border-radius: 50%;
  background: #475569; transition: background-color 200ms ease, box-shadow 200ms ease;
}
.e-btn.active .e-code { color: #ffffff; }
.e-btn.active .e-ms { color: #e0f2fe; }
.e-btn.active .ed { background: #ffffff; box-shadow: 0 0 8px #ffffff; }
`,
    js: `
const baseMs = [25, 32, 14, 19];
const btns = Array.from(document.querySelectorAll('.e-btn'));
const msEls = [0, 1, 2, 3].map((i) => document.getElementById('ms' + i));
const edgeBg = document.getElementById('edgeBg');
const edgeGlow = document.getElementById('edgeGlow');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 3000);

const xS = new FORMA.Spring(0, { stiffness: 280, damping: 24 });
let sel = 0;
let lastAuto = -1;

function pick(i) {
  sel = ((i % 4) + 4) % 4;
  btns.forEach((b, idx) => b.classList.toggle('active', idx === sel));
  xS.set(sel);
}

btns.forEach((b) => b.addEventListener('click', () => { idle.markInput(); pick(Number(b.dataset.i)); }));
pick(0);
xS.snap(0);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const jit = Number(params.jitter) || 0;
  if (idle.idle) {
    // 5.6s cycle: 0..2.25s SFO (t=0.45, 1.30), 2.25..3.25s FRA (t=2.15), 3.25..4.65s NRT (t=3.00), 4.65..5.6s SIN
    const cyc = t % 5.6;
    const step = cyc < 2.25 ? 0 : (cyc < 3.25 ? 1 : (cyc < 4.65 ? 2 : 3));
    if (step !== lastAuto) { lastAuto = step; pick(step); }
  }
  const pos = xS.step(dt);
  edgeBg.style.transform = 'translateX(' + (pos * 100).toFixed(2) + '%)';
  edgeGlow.style.transform = 'translateX(' + (pos * 100).toFixed(2) + '%)';
  for (let i = 0; i < 4; i++) {
    const val = Math.max(4, Math.round(baseMs[i] + Math.sin(t * 2.4 + i * 1.7) * jit));
    msEls[i].textContent = val + 'ms';
  }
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
<div class="git-card" id="gitCard">
  <div class="git-head">
    <div class="git-br mono">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>
      <span class="br-feat">feat/ui-motion</span>
      <span class="br-arr">→</span>
      <span class="br-main">main</span>
    </div>
    <span class="git-st mono" id="gitSt">● Merging</span>
  </div>
  <div class="git-body">
    <svg class="rail-svg" width="52" height="124" viewBox="0 0 52 124">
      <line x1="16" y1="16" x2="16" y2="108" stroke="rgba(148,163,184,0.35)" stroke-width="2" stroke-linecap="round"/>
      <path d="M 16 108 C 16 92, 38 92, 38 78 L 38 46 C 38 30, 16 30, 16 16" fill="none" stroke="rgba(148,163,184,0.22)" stroke-width="2" stroke-linecap="round"/>
      <path id="featPath" d="M 16 108 C 16 92, 38 92, 38 78 L 38 46 C 38 30, 16 30, 16 16" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="16" cy="108" r="3.5" fill="#94a3b8"/>
      <circle id="nF1" cx="38" cy="78" r="3.8" fill="var(--accent)"/>
      <circle id="nF2" cx="38" cy="46" r="3.8" fill="var(--accent)"/>
      <circle id="pulseRing" cx="16" cy="16" r="6" fill="none" stroke="var(--accent)" stroke-width="1.6" opacity="0"/>
      <circle id="nMerge" cx="16" cy="16" r="4.6" fill="#ffffff" stroke="var(--accent)" stroke-width="2.4"/>
    </svg>
    <div class="commits">
      <div class="c-row merge" id="cMerge"><span class="c-msg">Merge feat/ui-motion</span><span class="c-sha mono" id="mSha">f84a92</span></div>
      <div class="c-row"><span class="c-msg">feat: spring merge curve</span><span class="c-sha mono">871c44</span></div>
      <div class="c-row"><span class="c-msg">feat: commit pulse nodes</span><span class="c-sha mono">a2f89b</span></div>
      <div class="c-row dim"><span class="c-msg">chore: init main rail</span><span class="c-sha mono">9c4e1a</span></div>
    </div>
  </div>
</div>
`,
    css: `
.git-card {
  width: min(378px, calc(100% - 36px));
  background: var(--card-bg);
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 18px;
  padding: 14px 16px 13px;
  box-shadow: 0 14px 38px rgba(15, 23, 42, 0.08), 0 2px 6px rgba(15, 23, 42, 0.03);
  display: flex; flex-direction: column; gap: 11px;
  cursor: pointer;
}
[data-theme="dark"] .git-card {
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.54);
}
.git-head {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--line);
}
.git-br { display: flex; align-items: center; gap: 6px; font-size: 11.5px; color: var(--ink-2); }
.br-feat { font-weight: 700; color: var(--ink); }
.br-arr { color: var(--ink-3); }
.br-main { color: var(--ink-3); font-weight: 600; }
.git-st {
  font-size: 10px; font-weight: 700;
  padding: 3px 9px; border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 10%, transparent);
  color: var(--accent);
  border: 1px solid color-mix(in srgb, var(--accent) 22%, transparent);
  transition: background-color 220ms ease, border-color 220ms ease;
}
.git-card.merged .git-st {
  background: color-mix(in srgb, var(--accent) 15%, transparent);
  border-color: color-mix(in srgb, var(--accent) 36%, transparent);
}
.git-body { display: flex; align-items: center; gap: 8px; }
.rail-svg { flex-shrink: 0; display: block; overflow: visible; }
.commits {
  flex: 1; min-width: 0;
  display: flex; flex-direction: column; justify-content: space-between;
  height: 124px; padding: 6px 0;
}
.c-row {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  font-size: 11.5px; color: var(--ink);
  transition: opacity 260ms ease, transform 260ms ease;
}
.c-row.dim { color: var(--ink-3); }
.c-row.merge { font-weight: 700; opacity: 0.42; }
.git-card.merged .c-row.merge { opacity: 1; }
.c-msg { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.c-sha {
  font-size: 10px; color: var(--ink-3); flex-shrink: 0;
  padding: 2px 6px; border-radius: 5px;
  transition: background-color 240ms ease, color 240ms ease;
}
.git-card.merged #mSha {
  background: color-mix(in srgb, var(--accent) 14%, transparent);
  color: var(--accent); font-weight: 700;
}
`,
    js: `
const gitCard = document.getElementById('gitCard');
const featPath = document.getElementById('featPath');
const nF1 = document.getElementById('nF1');
const nF2 = document.getElementById('nF2');
const nMerge = document.getElementById('nMerge');
const pulseRing = document.getElementById('pulseRing');
const gitSt = document.getElementById('gitSt');

const featLen = featPath.getTotalLength();
featPath.style.strokeDasharray = featLen.toFixed(1);

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

let clock = 0;
gitCard.addEventListener('click', () => { clock = 0; });

FORMA.createLoop(({ dt }) => {
  const spd = Number(params.speed) || 1.0;
  // 5.8s cycle: 0..1.45s drawing up (t=0.45 is cleanly Merging mid-curve), 1.45..5.2s merged settled (t=1.30, 2.15, 3.00)
  clock = (clock + dt * spd) % 5.8;
  const p = FORMA.clamp(clock / 1.45, 0, 1);
  const merged = p >= 0.96;

  featPath.style.strokeDashoffset = (featLen * (1 - p)).toFixed(1);
  nF1.style.opacity = p > 0.22 ? '1' : '0.25';
  nF2.style.opacity = p > 0.56 ? '1' : '0.25';
  nMerge.style.opacity = merged ? '1' : '0.35';
  gitCard.classList.toggle('merged', merged);
  gitSt.textContent = merged ? '✓ Merged' : '● Merging';

  if (merged && clock < 2.4) {
    const u = (clock - 1.39) / 1.01;
    pulseRing.setAttribute('r', (5 + u * 9).toFixed(1));
    pulseRing.style.opacity = ((1 - u) * 0.78).toFixed(2);
  } else {
    pulseRing.style.opacity = '0';
  }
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
<div class="ci-wrap">
  <div class="ci-aura" id="ciAura"></div>
  <div class="ci-card" id="ciCard">
    <div class="stages">
      <div class="st-node" id="st0"><span class="ic"><span class="sp"></span><span class="dot"></span><svg class="ck" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="5 12.5 10 17.5 19 7.5"/></svg></span><span class="nm">Build</span></div>
      <div class="wire"><i id="w0"></i></div>
      <div class="st-node" id="st1"><span class="ic"><span class="sp"></span><span class="dot"></span><svg class="ck" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="5 12.5 10 17.5 19 7.5"/></svg></span><span class="nm">Test</span></div>
      <div class="wire"><i id="w1"></i></div>
      <div class="st-node" id="st2"><span class="ic"><span class="sp"></span><span class="dot"></span><svg class="ck" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="5 12.5 10 17.5 19 7.5"/></svg></span><span class="nm">Edge</span></div>
      <div class="wire"><i id="w2"></i></div>
      <div class="st-node" id="st3"><span class="ic"><span class="sp"></span><span class="dot"></span><svg class="ck" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="5 12.5 10 17.5 19 7.5"/></svg></span><span class="nm">Live</span></div>
    </div>
    <div class="ci-foot-bar"><i id="footProg"></i></div>
  </div>
</div>
`,
    css: `
.ci-wrap {
  position: relative;
  width: min(414px, calc(100% - 36px));
}
.ci-aura {
  position: absolute; top: -28px; left: 0;
  width: 170px; height: 155px; margin-left: -85px;
  border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 56%, transparent), transparent 68%);
  filter: blur(24px); pointer-events: none;
  will-change: transform;
}
.ci-card {
  position: relative;
  background: linear-gradient(180deg, rgba(16, 21, 33, 0.96), rgba(9, 12, 20, 0.98));
  border: 1px solid rgba(148, 188, 255, 0.14);
  border-radius: 18px;
  padding: 20px 24px 18px;
  box-shadow: 0 22px 56px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.06);
  cursor: pointer; overflow: hidden;
  color: #f1f5f9;
}
[data-theme="light"] .ci-card {
  background: #ffffff; border-color: rgba(15, 23, 42, 0.09);
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.09); color: #0f172a;
}
.stages { display: flex; align-items: center; justify-content: space-between; }
.st-node { display: flex; flex-direction: column; align-items: center; gap: 8px; width: 48px; }
.st-node .ic {
  position: relative;
  width: 34px; height: 34px; border-radius: 50%;
  border: 1.5px solid rgba(148, 163, 184, 0.18);
  background: rgba(15, 23, 42, 0.65);
  display: grid; place-items: center;
  transition: background-color 240ms ease, border-color 240ms ease, box-shadow 260ms ease;
}
[data-theme="light"] .st-node .ic { background: #f1f5f9; border-color: rgba(15, 23, 42, 0.12); }
.st-node .dot {
  width: 4px; height: 4px; border-radius: 50%;
  background: #475569;
}
.st-node .sp {
  position: absolute; inset: -2px; border-radius: 50%;
  border: 2px solid transparent;
  border-top-color: #93c5fd;
  border-right-color: var(--accent);
  display: none;
}
.st-node .ck { display: none; color: #e0f2fe; }
.st-node.run .ic {
  border-color: rgba(96, 165, 250, 0.25);
  box-shadow: 0 0 22px color-mix(in srgb, var(--accent) 55%, transparent);
}
.st-node.run .sp { display: block; }
.st-node.run .dot { background: #93c5fd; box-shadow: 0 0 6px #93c5fd; }
.st-node.done .ic {
  background: color-mix(in srgb, var(--accent) 26%, rgba(15, 23, 42, 0.8));
  border-color: color-mix(in srgb, var(--accent) 82%, #bae6fd);
  box-shadow: 0 0 16px color-mix(in srgb, var(--accent) 42%, transparent);
}
.st-node.done .dot { display: none; }
.st-node.done .ck { display: block; }
.st-node .nm {
  font-size: 10.5px; font-weight: 600; color: #475569;
  transition: color 220ms ease;
}
.st-node.run .nm, .st-node.done .nm { color: #e2e8f0; }
[data-theme="light"] .st-node.run .nm, [data-theme="light"] .st-node.done .nm { color: #0f172a; }
.wire {
  position: relative;
  flex: 1; height: 2.5px; border-radius: 99px;
  background: rgba(148, 163, 184, 0.16);
  margin: 0 -4px 22px;
}
.wire i {
  display: block; height: 100%; width: 100%; border-radius: 99px;
  background: linear-gradient(90deg, var(--accent), #60a5fa, #bae6fd);
  box-shadow: 0 0 10px 1px #38bdf8, 0 0 20px color-mix(in srgb, var(--accent) 75%, transparent);
  transform-origin: left center;
  will-change: transform, opacity;
}
.ci-foot-bar {
  position: absolute; left: 0; right: 0; bottom: 0; height: 2px;
  background: rgba(148, 188, 255, 0.08);
}
.ci-foot-bar i {
  display: block; height: 100%; width: 100%;
  background: linear-gradient(90deg, var(--accent), #93c5fd);
  box-shadow: 0 0 12px var(--accent);
  transform-origin: left center;
  will-change: transform;
}
`,
    js: `
const ciCard = document.getElementById('ciCard');
const ciAura = document.getElementById('ciAura');
const nodes = [0, 1, 2, 3].map((i) => document.getElementById('st' + i));
const spinners = nodes.map((n) => n.querySelector('.sp'));
const wires = [0, 1, 2].map((i) => document.getElementById('w' + i));
const footProg = document.getElementById('footProg');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 3200);

let clock = 0.72;
let spinDeg = 0;

ciCard.addEventListener('click', () => {
  idle.markInput();
  if (clock >= 3.85) clock = 0;
  else clock = Math.min(4.2, Math.floor(clock) + 1.15);
});

FORMA.createLoop(({ dt }) => {
  const spd = Number(params.deploySpeed) || 1.0;
  if (idle.idle) {
    // 5.2s cycle: t=0.45 -> ~1.1 (Build done, Test running), t=1.30 -> ~2.05 (Edge running), t=2.15 -> ~2.8 (Edge running), t=3.00 -> ~3.6 (Live running), >3.9 -> all 4 done!
    clock = (clock + dt * 0.92 * spd) % 5.0;
  } else {
    clock = Math.min(4.4, clock + dt * 0.95 * spd);
  }

  spinDeg = (spinDeg + dt * 380) % 360;
  nodes.forEach((n, i) => {
    const done = clock >= i + 1;
    const run = !done && clock >= i;
    n.classList.toggle('done', done);
    n.classList.toggle('run', run);
    if (run) spinners[i].style.transform = 'rotate(' + spinDeg.toFixed(1) + 'deg)';
  });

  wires.forEach((w, i) => {
    const p = FORMA.clamp((clock - (i + 0.65)) / 0.55, 0, 1);
    w.style.transform = 'scaleX(' + p.toFixed(3) + ')';
    w.style.opacity = p > 0.02 ? '1' : '0';
  });

  const overall = FORMA.clamp(clock / 4.0, 0.05, 1);
  footProg.style.transform = 'scaleX(' + overall.toFixed(4) + ')';
  const cw = ciCard.clientWidth || 400;
  const activeFrac = FORMA.clamp(clock / 3.5, 0.1, 0.9);
  ciAura.style.transform = 'translateX(' + (activeFrac * cw).toFixed(1) + 'px)';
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
      { key: 'stiffness', labelZh: '形变弹力', labelEn: 'Morph Spring', type: 'range', defaultValue: 340, min: 180, max: 520, step: 20 },
      { key: 'cycleSpeed', labelZh: '演示速率', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.0, step: 0.1 },
    ],
    html: `
<div class="api-pill" id="apiPill">
  <button class="m-badge mono" id="mBadge" type="button">
    <span class="m-dot" id="mDot"></span>
    <span class="m-txt" id="mTxt">GET</span>
    <span class="m-chev">▾</span>
  </button>
  <span class="ep-url mono" id="epUrl"><i>/v1</i>/designs</span>
  <button class="send-btn" id="sendBtn" type="button">
    <span id="sendTxt">Send →</span>
  </button>
</div>
`,
    css: `
.api-pill {
  width: min(396px, calc(100% - 36px));
  height: 54px;
  padding: 0 9px;
  border-radius: 16px;
  background: var(--card-bg);
  border: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow: 0 12px 34px rgba(15, 23, 42, 0.08), 0 2px 6px rgba(15, 23, 42, 0.03);
  display: flex; align-items: center; gap: 12px;
}
[data-theme="dark"] .api-pill {
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55);
}
.m-badge {
  height: 36px; min-width: 84px; padding: 0 11px;
  border-radius: 10px;
  border: 1px solid rgba(15, 23, 42, 0.1);
  background: #f1f5f9;
  color: #334155;
  display: inline-flex; align-items: center; justify-content: space-between; gap: 6px;
  font-size: 11px; font-weight: 800; letter-spacing: 0.04em;
  cursor: pointer; flex-shrink: 0;
  will-change: transform;
  transition: background-color 220ms ease, color 220ms ease, border-color 220ms ease;
}
.m-dot {
  width: 5.5px; height: 5.5px; border-radius: 50%;
  background: #64748b;
  transition: background-color 220ms ease;
}
.m-chev { font-size: 9px; opacity: 0.65; }
.ep-url {
  flex: 1; font-size: 13px; font-weight: 600; color: var(--ink);
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.ep-url i { font-style: normal; color: #94a3b8; font-weight: 500; }
.send-btn {
  height: 36px; padding: 0 16px; border-radius: 10px; border: 0;
  background-color: #2563eb;
  color: #ffffff;
  font-size: 12px; font-weight: 600; cursor: pointer;
  flex-shrink: 0; will-change: transform;
  box-shadow: 0 6px 18px rgba(37, 99, 235, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.24);
  transition: background-color 240ms ease, box-shadow 240ms ease;
}
.send-btn.dark {
  background-color: #0f172a;
  box-shadow: 0 6px 16px rgba(15, 23, 42, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.1);
}
[data-theme="dark"] .send-btn.dark { background-color: #1e293b; }
`,
    js: `
const methods = [
  { name: 'GET', bg: '#f1f5f9', bd: '#e2e8f0', fg: '#334155', dot: '#64748b', darkSend: true },
  { name: 'POST', bg: '#eff6ff', bd: '#93c5fd', fg: '#2563eb', dot: '#2563eb', darkSend: false },
  { name: 'PUT', bg: '#f0f9ff', bd: '#7dd3fc', fg: '#0284c7', dot: '#0ea5e9', darkSend: true },
  { name: 'DEL', bg: '#0f172a', bd: '#0f172a', fg: '#ffffff', dot: '#38bdf8', darkSend: true },
];
const mBadge = document.getElementById('mBadge');
const mDot = document.getElementById('mDot');
const mTxt = document.getElementById('mTxt');
const sendBtn = document.getElementById('sendBtn');
const sendTxt = document.getElementById('sendTxt');

let params = Object.assign({}, FORMA.params);
const badgeS = new FORMA.Spring(1, { stiffness: Number(params.stiffness) || 340, damping: 18 });
const sendS = new FORMA.Spring(1, { stiffness: Number(params.stiffness) || 340, damping: 18 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  const k = Number(params.stiffness) || 340;
  badgeS.stiffness = k; sendS.stiffness = k;
});

const idle = FORMA.createIdleController(stage, 3000);
let sel = 0;
let lastAuto = -1;
let sentTimer = 0;

function pick(i) {
  sel = ((i % 4) + 4) % 4;
  const m = methods[sel];
  mTxt.textContent = m.name;
  mBadge.style.backgroundColor = m.bg;
  mBadge.style.borderColor = m.bd;
  mBadge.style.color = m.fg;
  mDot.style.backgroundColor = m.dot;
  sendBtn.classList.toggle('dark', m.darkSend);
  badgeS.impulse(2.2);
}

mBadge.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); pick(sel + 1); });
document.getElementById('apiPill').addEventListener('click', () => { idle.markInput(); pick(sel + 1); });
sendBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  idle.markInput();
  sendS.impulse(2.8);
  sentTimer = 0.85;
  sendTxt.textContent = '200 OK';
});
pick(0);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.cycleSpeed) || 1.0;
  if (idle.idle) {
    // 5.6s cycle: 0..1.45s GET (t=0.45), 1.45..2.45s POST (t=1.30), 2.45..4.15s PUT (t=2.15, 3.00), 4.15..5.6s DEL
    const cyc = (t * spd) % 5.6;
    const step = cyc < 1.45 ? 0 : (cyc < 2.45 ? 1 : (cyc < 4.15 ? 2 : 3));
    if (step !== lastAuto) { lastAuto = step; pick(step); }
  }
  if (sentTimer > 0) {
    sentTimer -= dt;
    if (sentTimer <= 0) sendTxt.textContent = 'Send →';
  }
  mBadge.style.transform = 'scale(' + badgeS.step(dt).toFixed(3) + ')';
  sendBtn.style.transform = 'scale(' + sendS.step(dt).toFixed(3) + ')';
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
<div class="wh-wrap">
  <div class="wh-aura" id="whAura"></div>
  <div class="wh-card" id="whCard">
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
      <svg class="arc-svg" viewBox="0 0 380 104">
        <defs>
          <radialGradient id="cometGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="42%" stop-color="#60a5fa"/>
            <stop offset="100%" stop-color="rgba(59,130,246,0)"/>
          </radialGradient>
        </defs>
        <path d="M 60 72 Q 190 14 320 72" fill="none" stroke="rgba(148,188,255,0.16)" stroke-width="1.6" stroke-dasharray="3 3"/>
        <path id="arcTrail" d="M 60 72 Q 190 14 320 72" fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round"/>

        <circle id="srcHalo" cx="60" cy="72" r="20" fill="url(#cometGlow)" opacity="0"/>
        <circle id="srcRing" cx="60" cy="72" r="14" fill="rgba(15,23,42,0.75)" stroke="rgba(148,188,255,0.22)" stroke-width="1.3"/>
        <circle id="srcCore" cx="60" cy="72" r="3.6" fill="#94a3b8"/>

        <circle id="rip0" cx="320" cy="72" r="14" fill="none" stroke="#60a5fa" stroke-width="1.8" opacity="0"/>
        <circle id="rip1" cx="320" cy="72" r="14" fill="none" stroke="#3b82f6" stroke-width="1.3" opacity="0"/>
        <circle id="dstHalo" cx="320" cy="72" r="22" fill="url(#cometGlow)" opacity="0"/>
        <circle id="dstRing" cx="320" cy="72" r="14" fill="rgba(15,23,42,0.8)" stroke="rgba(148,188,255,0.22)" stroke-width="1.4"/>
        <circle id="dstCore" cx="320" cy="72" r="4" fill="#64748b"/>

        <circle id="cometAura" cx="60" cy="72" r="18" fill="url(#cometGlow)" opacity="0"/>
        <circle id="cometDot" cx="60" cy="72" r="4" fill="#ffffff" opacity="0"/>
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
.wh-wrap {
  position: relative;
  width: min(426px, calc(100% - 36px));
}
.wh-aura {
  position: absolute; inset: -20px -14px; border-radius: 34px;
  background: radial-gradient(circle at 78% 58%, color-mix(in srgb, var(--accent) 34%, transparent), transparent 60%);
  filter: blur(22px); pointer-events: none;
  transition: opacity 320ms ease;
}
.wh-card {
  position: relative;
  background: linear-gradient(180deg, rgba(14, 19, 31, 0.96), rgba(9, 12, 20, 0.98));
  border: 1px solid rgba(148, 188, 255, 0.14);
  border-radius: 20px;
  padding: 15px 18px 13px;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.06);
  display: flex; flex-direction: column; gap: 8px;
  cursor: pointer; color: #f1f5f9;
}
[data-theme="light"] .wh-card {
  background: #ffffff; border-color: rgba(15, 23, 42, 0.09);
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.09); color: #0f172a;
}
.wh-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
.wh-title { display: flex; align-items: center; gap: 7px; font-size: 11.5px; }
.wh-dot { width: 6px; height: 6px; border-radius: 50%; background: #60a5fa; box-shadow: 0 0 8px #60a5fa; }
.wh-ev { font-weight: 700; color: inherit; }
.wh-path { font-size: 10.5px; color: #64748b; }
.wh-chip {
  font-size: 9px; font-weight: 700; letter-spacing: 0.08em;
  padding: 3px 8px; border-radius: 6px;
  background: rgba(148, 163, 184, 0.1);
  border: 1px solid rgba(148, 188, 255, 0.14);
  color: #94a3b8;
}
.wh-stage { position: relative; padding-top: 4px; }
.rcpt-pill {
  position: absolute; top: 8px; right: 4px; z-index: 2;
  display: inline-flex; align-items: center; gap: 6px;
  font-size: 10px; font-weight: 700;
  padding: 4px 10px; border-radius: 999px;
  background: rgba(30, 41, 59, 0.6);
  border: 1px solid rgba(148, 188, 255, 0.16);
  color: #64748b;
  transition: background-color 260ms ease, color 260ms ease, border-color 260ms ease, box-shadow 260ms ease;
}
.rcpt-pill i { width: 5.5px; height: 5.5px; border-radius: 50%; background: currentColor; }
.wh-card.ok .rcpt-pill {
  background: color-mix(in srgb, var(--accent) 26%, rgba(15, 23, 42, 0.8));
  border-color: color-mix(in srgb, var(--accent) 72%, #bae6fd);
  color: #e0f2fe;
  box-shadow: 0 0 18px color-mix(in srgb, var(--accent) 45%, transparent);
}
.arc-svg { width: 100%; height: 104px; display: block; overflow: visible; }
.node-lbls {
  display: flex; justify-content: space-between;
  padding: 0 10px 4px;
  font-size: 10px; color: #475569;
}
.node-lbls .dst { transition: color 240ms ease; }
.wh-card.ok .node-lbls .dst { color: #cbd5e1; }
[data-theme="light"] .wh-card.ok .node-lbls .dst { color: #0f172a; }
.wh-foot {
  display: flex; justify-content: space-between; align-items: center;
  padding-top: 9px;
  border-top: 1px solid rgba(148, 188, 255, 0.1);
  font-size: 9.5px; color: #475569;
}
`,
    js: `
const whCard = document.getElementById('whCard');
const whAura = document.getElementById('whAura');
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
arcTrail.style.strokeDasharray = '64 ' + (totalLen + 80).toFixed(1);

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

let clock = 0;
whCard.addEventListener('click', () => {
  clock = 1.15;
  const ms = 14 + Math.floor(Math.random() * 12);
  rcptTxt.textContent = '200 OK · ' + ms + 'ms';
});

function quadPoint(u) {
  const x = (1 - u) * (1 - u) * 60 + 2 * (1 - u) * u * 190 + u * u * 320;
  const y = (1 - u) * (1 - u) * 72 + 2 * (1 - u) * u * 14 + u * u * 72;
  return { x, y };
}

FORMA.createLoop(({ dt }) => {
  const spd = Number(params.pulseSpeed) || 1.0;
  // 5.4s cycle: 0..1.18s source charge (t=0.45), 1.18..2.28s comet arc flight (t=1.30 mid/late arc), 2.28..3.45s impact ripples (t=2.15), 3.45..5.4s settled glow (t=3.00)
  clock = (clock + dt * spd) % 5.4;

  if (clock < 1.18) {
    const ch = 0.45 + 0.55 * Math.sin((clock / 1.18) * Math.PI);
    srcHalo.style.opacity = (ch * 0.72).toFixed(2);
    srcRing.setAttribute('stroke', '#60a5fa');
    srcCore.setAttribute('fill', '#e0f2fe');
    cometAura.style.opacity = '0';
    cometDot.style.opacity = '0';
    arcTrail.style.opacity = '0';
    whCard.classList.remove('ok');
    whAura.style.opacity = '0.24';
    dstHalo.style.opacity = '0';
    dstRing.setAttribute('stroke', 'rgba(148,188,255,0.22)');
    dstCore.setAttribute('fill', '#64748b');
    rip0.style.opacity = '0';
    rip1.style.opacity = '0';
  } else if (clock < 2.28) {
    const u = (clock - 1.18) / 1.10;
    const pt = quadPoint(u);
    srcHalo.style.opacity = ((1 - u) * 0.4).toFixed(2);
    srcRing.setAttribute('stroke', 'rgba(148,188,255,0.22)');
    srcCore.setAttribute('fill', '#94a3b8');
    cometAura.setAttribute('cx', pt.x.toFixed(1));
    cometAura.setAttribute('cy', pt.y.toFixed(1));
    cometDot.setAttribute('cx', pt.x.toFixed(1));
    cometDot.setAttribute('cy', pt.y.toFixed(1));
    cometAura.style.opacity = '1';
    cometDot.style.opacity = '1';
    arcTrail.style.opacity = '0.95';
    arcTrail.style.strokeDashoffset = (64 - u * totalLen).toFixed(1);

    whCard.classList.remove('ok');
    whAura.style.opacity = '0.36';
    dstHalo.style.opacity = '0';
    dstRing.setAttribute('stroke', 'rgba(148,188,255,0.22)');
    dstCore.setAttribute('fill', '#64748b');
    rip0.style.opacity = '0';
    rip1.style.opacity = '0';
  } else {
    srcHalo.style.opacity = '0';
    srcRing.setAttribute('stroke', 'rgba(148,188,255,0.18)');
    srcCore.setAttribute('fill', '#94a3b8');
    cometAura.style.opacity = '0';
    cometDot.style.opacity = '0';
    arcTrail.style.opacity = '0';

    whCard.classList.add('ok');
    whAura.style.opacity = '0.95';
    dstHalo.style.opacity = '0.88';
    dstRing.setAttribute('stroke', '#60a5fa');
    dstCore.setAttribute('fill', '#ffffff');

    const post = clock - 2.28;
    [rip0, rip1].forEach((r, i) => {
      const rp = (post * 0.92 - i * 0.24);
      if (rp > 0 && rp < 1.15) {
        const k = FORMA.clamp(rp / 1.15, 0, 1);
        r.setAttribute('r', (14 + k * 26).toFixed(1));
        r.style.opacity = ((1 - k) * 0.92).toFixed(2);
      } else {
        r.style.opacity = '0';
      }
    });
  }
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
<div class="code-wrap">
  <div class="code-aura" id="codeAura"></div>
  <div class="code-bar" id="codeBar">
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
.code-wrap {
  position: relative;
  width: min(414px, calc(100% - 36px));
}
.code-aura {
  position: absolute; top: -18px; right: 6px;
  width: 170px; height: 96px; border-radius: 999px;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 48%, transparent), transparent 70%);
  filter: blur(22px); pointer-events: none;
  transition: opacity 280ms ease;
}
.code-bar {
  position: relative;
  height: 62px; padding: 0 12px 0 18px;
  border-radius: 17px;
  background: linear-gradient(180deg, rgba(16, 21, 33, 0.96), rgba(9, 12, 20, 0.98));
  border: 1px solid rgba(148, 188, 255, 0.14);
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.06);
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  color: #f1f5f9;
}
[data-theme="light"] .code-bar {
  background: #ffffff; border-color: rgba(15, 23, 42, 0.09);
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.09); color: #0f172a;
}
.t-left { display: flex; flex-direction: column; gap: 8px; }
.t-head { display: flex; align-items: center; gap: 6px; font-size: 11.5px; font-weight: 600; color: inherit; }
.t-dot {
  width: 6px; height: 6px; border-radius: 50%;
  background: #38bdf8; box-shadow: 0 0 8px #38bdf8;
}
.t-sep { color: #64748b; }
.t-cnt { color: #e2e8f0; font-weight: 700; }
[data-theme="light"] .t-cnt { color: #0f172a; }
.t-dots { display: flex; align-items: center; gap: 4.5px; }
.t-dots i {
  display: block; width: 4.5px; height: 3px; border-radius: 99px;
  background: rgba(148, 163, 184, 0.22);
  transition: background-color 140ms ease, box-shadow 140ms ease;
}
.t-dots i.on {
  background: #60a5fa;
  box-shadow: 0 0 6px rgba(96, 165, 250, 0.65);
}
.run-pill {
  position: relative;
  height: 36px; border-radius: 999px;
  border: 1px solid rgba(191, 219, 254, 0.45);
  background: linear-gradient(135deg, var(--accent), #38bdf8);
  color: #ffffff; cursor: pointer;
  overflow: hidden; flex-shrink: 0;
  display: grid; place-items: center;
  box-shadow: 0 6px 24px color-mix(in srgb, var(--accent) 55%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.35);
  will-change: width;
}
.rp-run, .rp-spin, .rp-pass {
  position: absolute; inset: 0;
  display: flex; align-items: center; justify-content: center; gap: 5px;
  font-size: 11.5px; font-weight: 700; white-space: nowrap;
  transition: opacity 180ms ease;
}
.rp-spin i {
  width: 15px; height: 15px; border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.28);
  border-top-color: #ffffff;
  display: block;
}
`,
    js: `
const codeAura = document.getElementById('codeAura');
const codeBar = document.getElementById('codeBar');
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
const wS = new FORMA.Spring(84, { stiffness: Number(params.stiffness) || 280, damping: 23 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  wS.stiffness = Number(params.stiffness) || 280;
});

const idle = FORMA.createIdleController(stage, 3200);
// state: 0 = Run, 1 = Running, 2 = Passed
let state = 0;
let runProg = 12;
let clock = 0;
let spinDeg = 0;

function setState(st) {
  state = st;
  if (state === 0) {
    wS.set(84);
    rpRun.style.opacity = '1';
    rpSpin.style.opacity = '0';
    rpPass.style.opacity = '0';
    codeAura.style.opacity = '0.45';
  } else if (state === 1) {
    wS.set(36);
    rpRun.style.opacity = '0';
    rpSpin.style.opacity = '1';
    rpPass.style.opacity = '0';
    codeAura.style.opacity = '0.72';
  } else {
    wS.set(144);
    rpRun.style.opacity = '0';
    rpSpin.style.opacity = '0';
    rpPass.style.opacity = '1';
    codeAura.style.opacity = '0.98';
  }
}

function startRun() {
  idle.markInput();
  clock = 0.85;
  setState(1);
}

runPill.addEventListener('click', (e) => { e.stopPropagation(); startRun(); });
codeBar.addEventListener('click', startRun);
setState(0);

FORMA.createLoop(({ dt }) => {
  if (idle.idle) {
    // 5.2s cycle: 0..0.85s Run (t=0.45), 0.85..1.80s Running (t=1.30 = ~04/12!), 1.80..4.55s Passed (t=2.15, 3.00!)
    clock = (clock + dt) % 5.2;
    if (clock < 0.85) {
      if (state !== 0) setState(0);
      runProg = 12;
    } else if (clock < 1.80) {
      if (state !== 1) setState(1);
      runProg = Math.min(12, Math.max(1, Math.floor(((clock - 0.85) / 0.95) * 12)));
    } else if (clock < 4.65) {
      if (state !== 2) setState(2);
      runProg = 12;
    } else {
      if (state !== 0) setState(0);
      runProg = 12;
    }
  } else if (state === 1) {
    clock += dt;
    const u = FORMA.clamp((clock - 0.85) / 0.95, 0, 1);
    runProg = Math.min(12, Math.max(1, Math.floor(u * 12)));
    if (u >= 1) setState(2);
  }

  tCnt.textContent = String(runProg).padStart(2, '0') + '/12';
  dotEls.forEach((d, i) => d.classList.toggle('on', i < runProg));
  runPill.style.width = Math.max(36, wS.step(dt)).toFixed(1) + 'px';

  if (state === 1) {
    spinDeg = (spinDeg + dt * 440) % 360;
    spinEl.style.transform = 'rotate(' + spinDeg.toFixed(1) + 'deg)';
  }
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
<button class="bt-pill" id="btPill" type="button">
  <span class="bt-radar">
    <span class="bt-halo" id="btHalo"></span>
    <span class="bt-arc" id="btArc"></span>
    <span class="bt-core">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6.5 6.5 17.5 17.5 12 23 12 1 17.5 6.5 6.5 17.5"/></svg>
    </span>
  </span>
  <span class="bt-info">
    <span class="bt-name">Studio Pods</span>
    <span class="bt-sub" id="btSub">Pairing…</span>
  </span>
  <span class="bat-pill mono" id="batPill">
    <span class="bat-ic"><i id="batFill"></i></span>
    <span id="batTxt">94%</span>
  </span>
</button>
`,
    css: `
.bt-pill {
  display: flex; align-items: center; gap: 14px;
  width: min(358px, calc(100% - 36px));
  height: 64px;
  padding: 0 14px 0 12px;
  border-radius: 999px;
  background: var(--card-bg);
  border: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow: 0 14px 36px rgba(15, 23, 42, 0.08), 0 2px 6px rgba(15, 23, 42, 0.03);
  cursor: pointer; text-align: left;
  transition: transform 140ms ease, box-shadow 260ms ease;
}
.bt-pill:active { transform: scale(0.98); }
[data-theme="dark"] .bt-pill {
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55);
}
.bt-radar { position: relative; width: 46px; height: 46px; display: grid; place-items: center; flex-shrink: 0; }
.bt-halo {
  position: absolute; inset: -18px; border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 48%, transparent) 12%, color-mix(in srgb, var(--accent) 18%, transparent) 48%, transparent 72%);
  filter: blur(10px);
  pointer-events: none; transition: opacity 320ms ease;
}
.bt-arc {
  position: absolute; inset: -2px; border-radius: 50%;
  border: 2px solid color-mix(in srgb, var(--accent) 20%, transparent);
  border-top-color: var(--accent);
  box-shadow: 0 0 0 5px color-mix(in srgb, var(--accent) 9%, transparent);
  pointer-events: none; will-change: transform, opacity;
}
.bt-core {
  position: relative; z-index: 1;
  width: 36px; height: 36px; border-radius: 50%;
  background: linear-gradient(135deg, var(--accent), #3b82f6);
  color: #ffffff;
  display: grid; place-items: center;
  box-shadow: 0 4px 14px color-mix(in srgb, var(--accent) 38%, transparent);
}
.bt-info { display: flex; flex-direction: column; gap: 2px; flex: 1; min-width: 0; }
.bt-name { font-size: 13.5px; font-weight: 700; color: var(--ink); letter-spacing: -0.01em; }
.bt-sub { font-size: 11px; font-weight: 500; color: #94a3b8; transition: color 220ms ease; }
.bt-pill.connected .bt-sub { color: var(--accent); font-weight: 600; }
.bat-pill {
  display: inline-flex; align-items: center; gap: 7px;
  height: 30px; padding: 0 11px; border-radius: 999px;
  background: #f1f5f9;
  border: 1px solid rgba(15, 23, 42, 0.07);
  font-size: 11px; font-weight: 700; color: var(--ink);
  flex-shrink: 0;
  will-change: transform, opacity;
}
[data-theme="dark"] .bat-pill { background: rgba(255, 255, 255, 0.08); border-color: rgba(255, 255, 255, 0.12); }
.bat-ic {
  position: relative; width: 18px; height: 10px;
  border-radius: 3px;
  border: 1.4px solid color-mix(in srgb, var(--accent) 55%, #94a3b8);
  padding: 1.5px;
  display: flex; align-items: center;
}
.bat-ic::after {
  content: ''; position: absolute; right: -3px; top: 2.5px;
  width: 2px; height: 4px; border-radius: 0 1px 1px 0;
  background: color-mix(in srgb, var(--accent) 55%, #94a3b8);
}
.bat-ic i {
  display: block; height: 100%; width: 100%;
  border-radius: 1.2px;
  background: var(--accent);
  transform-origin: left center;
  will-change: transform;
}
`,
    js: `
const btPill = document.getElementById('btPill');
const btHalo = document.getElementById('btHalo');
const btArc = document.getElementById('btArc');
const btSub = document.getElementById('btSub');
const batPill = document.getElementById('batPill');
const batFill = document.getElementById('batFill');
const batTxt = document.getElementById('batTxt');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 3000);

const batVisS = new FORMA.Spring(0, { stiffness: 260, damping: 24 });
const batPctS = new FORMA.Spring(0, { stiffness: 120, damping: 20 });
let connected = false;
let lastAuto = -1;
let spinDeg = 0;

function setConnected(v) {
  connected = v;
  btPill.classList.toggle('connected', connected);
  btSub.textContent = connected ? '● Connected' : 'Pairing…';
  btHalo.style.opacity = connected ? '1' : '0.35';
  batVisS.set(connected ? 1 : 0);
  if (connected) {
    batPctS.snap(35);
    batPctS.set(94);
  } else {
    batPctS.set(0);
  }
}

btPill.addEventListener('click', () => { idle.markInput(); setConnected(!connected); });
setConnected(false);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.radarSpeed) || 1.0;
  if (idle.idle) {
    // 5.6s cycle: 0..2.22s Pairing (t=0.45, 1.30), 2.22..5.25s Connected (t=2.15 ramping ~85%, t=3.00 = 94%)
    const cyc = (t * spd) % 5.6;
    const phase = (cyc >= 2.22 && cyc < 5.25) ? 1 : 0;
    if (phase !== lastAuto) { lastAuto = phase; setConnected(phase === 1); }
  }

  if (connected) {
    btArc.style.opacity = '0';
  } else {
    spinDeg = (spinDeg + dt * 360 * spd) % 360;
    btArc.style.opacity = '1';
    btArc.style.transform = 'rotate(' + spinDeg.toFixed(1) + 'deg)';
  }

  const vis = FORMA.clamp(batVisS.step(dt), 0, 1);
  batPill.style.opacity = vis.toFixed(3);
  batPill.style.transform = 'translateX(' + ((1 - vis) * 14).toFixed(1) + 'px) scale(' + (0.9 + vis * 0.1).toFixed(3) + ')';

  const pct = FORMA.clamp(batPctS.step(dt), 0, 100);
  batFill.style.transform = 'scaleX(' + (pct / 100).toFixed(3) + ')';
  batTxt.textContent = Math.round(pct) + '%';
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
<div class="dnd-wrap">
  <div class="dnd-aura" id="dndAura"></div>
  <button class="dnd-pill on" id="dndPill" type="button" aria-label="Toggle Focus Mode">
    <span class="moon-orb" id="moonOrb">
      <svg id="moonSvg" width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M19.5 14.2A7.8 7.8 0 1 1 10.8 4.5a6.2 6.2 0 0 0 8.7 9.7z" fill="currentColor"/>
        <circle class="star" id="stA" cx="17.6" cy="6.2" r="1.2" fill="#ffffff"/>
        <circle class="star" id="stB" cx="20.4" cy="9.2" r="0.85" fill="#bae6fd"/>
      </svg>
    </span>
    <span class="dnd-copy">
      <span class="dnd-title">Focus</span>
      <span class="dnd-sub" id="dndSub">On</span>
    </span>
    <span class="dnd-led" id="dndLed"></span>
  </button>
</div>
`,
    css: `
.dnd-wrap {
  position: relative;
  width: min(286px, calc(100% - 36px));
}
.dnd-aura {
  position: absolute; top: -32px; left: -28px;
  width: 158px; height: 132px; border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 64%, transparent), transparent 68%);
  filter: blur(26px); pointer-events: none;
  will-change: opacity, transform;
}
.dnd-pill {
  position: relative; width: 100%;
  height: 66px; padding: 0 20px 0 11px;
  border-radius: 999px;
  background: linear-gradient(180deg, rgba(19, 24, 38, 0.96), rgba(11, 14, 23, 0.98));
  border: 1px solid rgba(148, 188, 255, 0.14);
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.06);
  display: flex; align-items: center; gap: 14px;
  cursor: pointer; text-align: left; color: #f8fafc;
  transition: border-color 280ms ease, transform 140ms ease, background 280ms ease;
}
.dnd-pill:active { transform: scale(0.97); }
.dnd-pill.on {
  background: radial-gradient(ellipse 68% 120% at 16% 50%, color-mix(in srgb, var(--accent) 22%, transparent), transparent 65%), linear-gradient(180deg, rgba(19, 24, 38, 0.96), rgba(11, 14, 23, 0.98));
  border-color: color-mix(in srgb, var(--accent) 48%, rgba(148, 188, 255, 0.18));
}
[data-theme="light"] .dnd-pill {
  background: #ffffff; border-color: rgba(15, 23, 42, 0.09);
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.09); color: #0f172a;
}
.moon-orb {
  width: 44px; height: 44px; border-radius: 50%;
  background: rgba(148, 163, 184, 0.1);
  border: 1px solid rgba(148, 163, 184, 0.16);
  color: #64748b;
  display: grid; place-items: center; flex-shrink: 0;
  will-change: transform;
  transition: background 280ms ease, color 260ms ease, box-shadow 280ms ease, border-color 280ms ease;
}
.dnd-pill.on .moon-orb {
  background: linear-gradient(135deg, #60a5fa, var(--accent), #1d4ed8);
  border-color: rgba(191, 219, 254, 0.55);
  color: #ffffff;
  box-shadow: 0 0 24px color-mix(in srgb, var(--accent) 68%, transparent), inset 0 1px 1px rgba(255, 255, 255, 0.45);
}
.dnd-copy { flex: 1; display: flex; flex-direction: column; gap: 2px; }
.dnd-title { font-size: 14px; font-weight: 700; color: inherit; letter-spacing: -0.01em; }
.dnd-sub { font-size: 11px; font-weight: 600; color: #64748b; transition: color 240ms ease; }
.dnd-pill.on .dnd-sub { color: #60a5fa; }
.dnd-led {
  width: 6px; height: 6px; border-radius: 50%;
  background: rgba(148, 163, 184, 0.28);
  transition: background-color 260ms ease, box-shadow 260ms ease;
}
.dnd-pill.on .dnd-led {
  background: #38bdf8;
  box-shadow: 0 0 10px #38bdf8;
}
`,
    js: `
const dndPill = document.getElementById('dndPill');
const dndAura = document.getElementById('dndAura');
const moonOrb = document.getElementById('moonOrb');
const stA = document.getElementById('stA');
const stB = document.getElementById('stB');
const dndSub = document.getElementById('dndSub');

let params = Object.assign({}, FORMA.params);
const swS = new FORMA.Spring(1, { stiffness: Number(params.stiffness) || 300, damping: 22 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  swS.stiffness = Number(params.stiffness) || 300;
});

const idle = FORMA.createIdleController(stage, 3000);
let active = true;
let lastAuto = -1;

function setDnd(v) {
  active = v;
  dndPill.classList.toggle('on', active);
  dndSub.textContent = active ? 'On' : 'Off';
  swS.set(active ? 1 : 0);
}

dndPill.addEventListener('click', () => { idle.markInput(); setDnd(!active); });
setDnd(true);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    // 5.8s cycle: 0..4.35s ON (t=0.45, 1.30, 2.15, 3.00), 4.35..5.8s OFF
    const phase = (t % 5.8) < 4.35 ? 1 : 0;
    if (phase !== lastAuto) { lastAuto = phase; setDnd(phase === 1); }
  }
  const v = FORMA.clamp(swS.step(dt), 0, 1.05);
  const breath = 0.65 + 0.35 * Math.sin(t * 3.4);
  dndAura.style.opacity = (v * breath).toFixed(3);
  dndAura.style.transform = 'scale(' + (0.92 + breath * 0.16).toFixed(3) + ')';
  moonOrb.style.transform = 'rotate(' + ((1 - v) * -28 + v * Math.sin(t * 2.6) * 4).toFixed(1) + 'deg) scale(' + (0.94 + v * (0.05 + 0.025 * Math.sin(t * 3.4))).toFixed(3) + ')';
  const tw = 0.55 + 0.45 * Math.sin(t * 5.2);
  stA.style.opacity = (v * tw).toFixed(2);
  stB.style.opacity = (v * (1.2 - tw)).toFixed(2);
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
<div class="br-wrap">
  <div class="br-glow" id="brGlow"></div>
  <div class="br-track" id="brTrack">
    <div class="br-dots" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
    <div class="br-fill" id="brFill">
      <div class="sun-ic" id="sunIc">
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round">
          <circle cx="12" cy="12" r="4" fill="currentColor" stroke="none"/>
          <line x1="12" y1="2.4" x2="12" y2="5.1"/><line x1="12" y1="18.9" x2="12" y2="21.6"/>
          <line x1="2.4" y1="12" x2="5.1" y2="12"/><line x1="18.9" y1="12" x2="21.6" y2="12"/>
          <line x1="5.2" y1="5.2" x2="7.1" y2="7.1"/><line x1="16.9" y1="16.9" x2="18.8" y2="18.8"/>
          <line x1="18.8" y1="5.2" x2="16.9" y2="7.1"/><line x1="7.1" y1="16.9" x2="5.2" y2="18.8"/>
        </svg>
      </div>
      <span class="br-grip"></span>
    </div>
    <span class="br-val mono" id="brVal">18%</span>
  </div>
</div>
`,
    css: `
.br-wrap {
  position: relative;
  width: min(366px, calc(100% - 36px));
}
.br-glow {
  position: absolute; inset: 4px 10px -18px; border-radius: 999px;
  background: radial-gradient(ellipse 72% 85% at 44% 55%, color-mix(in srgb, var(--accent) 34%, transparent), transparent 72%);
  filter: blur(20px); pointer-events: none;
  will-change: opacity;
}
.br-track {
  position: relative;
  width: 100%; height: 58px;
  padding: 4px;
  border-radius: 999px;
  background: #f1f5f9;
  border: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.08), inset 0 1px 2px rgba(15, 23, 42, 0.04);
  cursor: ew-resize;
  display: flex; align-items: center;
  overflow: hidden;
}
[data-theme="dark"] .br-track {
  background: #141824;
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55);
}
.br-dots {
  position: absolute; left: 74px; right: 64px; top: 50%;
  transform: translateY(-50%);
  display: flex; justify-content: space-between;
  pointer-events: none;
}
.br-dots i {
  width: 3px; height: 3px; border-radius: 50%;
  background: rgba(100, 116, 139, 0.28);
}
.br-fill {
  position: relative; z-index: 1;
  height: 48px; min-width: 62px;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--accent), #38bdf8 66%, #67e8f9);
  box-shadow: 0 4px 18px color-mix(in srgb, var(--accent) 38%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.35);
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 13px 0 14px;
  will-change: width;
}
.sun-ic {
  width: 24px; height: 24px;
  display: grid; place-items: center;
  color: #ffffff; flex-shrink: 0;
  will-change: transform;
}
.br-grip {
  width: 3px; height: 17px; border-radius: 99px;
  background: rgba(255, 255, 255, 0.72);
  flex-shrink: 0;
  transition: opacity 180ms ease;
}
.br-val {
  position: absolute; right: 17px; top: 50%; transform: translateY(-50%);
  z-index: 2; pointer-events: none;
  font-size: 11.5px; font-weight: 700; color: #475569;
  transition: color 200ms ease, text-shadow 200ms ease;
}
[data-theme="dark"] .br-val { color: #cbd5e1; }
.br-val.over { color: #ffffff; text-shadow: 0 1px 6px rgba(15, 23, 42, 0.42); }
`,
    js: `
const track = document.getElementById('brTrack');
const fill = document.getElementById('brFill');
const brGlow = document.getElementById('brGlow');
const sunIc = document.getElementById('sunIc');
const brVal = document.getElementById('brVal');

let params = Object.assign({}, FORMA.params);
const valS = new FORMA.Spring(0.18, { stiffness: 170, damping: Number(params.damping) || 22 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  valS.damping = Number(params.damping) || 22;
});

const idle = FORMA.createIdleController(stage, 3000);
let dragging = false;

function scrub(clientX) {
  const r = track.getBoundingClientRect();
  valS.set(FORMA.clamp((clientX - r.left) / r.width, 0.1, 1));
}

track.addEventListener('pointerdown', (e) => { idle.markInput(); dragging = true; scrub(e.clientX); });
window.addEventListener('pointermove', (e) => { if (dragging) scrub(e.clientX); });
window.addEventListener('pointerup', () => { dragging = false; });

const brGrip = fill.querySelector('.br-grip');
FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle && !dragging) {
    // 5.6s cycle: t=0.45 -> ~19%, t=1.30 -> ~62%, t=2.15 & 3.00 -> ~95%, then back down
    const cyc = t % 5.6;
    let target;
    if (cyc < 1.15) target = 0.19;
    else if (cyc < 2.55) target = 0.19 + ((cyc - 1.15) / 1.4) * 0.76;
    else if (cyc < 4.45) target = 0.95;
    else target = 0.95 - ((cyc - 4.45) / 1.15) * 0.76;
    valS.set(target);
  }
  const v = FORMA.clamp(valS.step(dt), 0.1, 1);
  const innerW = Math.max(200, (track.clientWidth || 356) - 8);
  const fillW = Math.max(62, v * innerW);
  fill.style.width = fillW.toFixed(1) + 'px';
  brGlow.style.opacity = (0.38 + v * 0.62).toFixed(3);

  const deg = v * 150;
  const sc = 0.84 + v * 0.24;
  sunIc.style.transform = 'rotate(' + deg.toFixed(1) + 'deg) scale(' + sc.toFixed(3) + ')';
  brVal.textContent = Math.round(v * 100) + '%';
  brVal.classList.toggle('over', v > 0.82);
  if (brGrip) brGrip.style.opacity = v > 0.78 ? '0' : '1';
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
<div class="air-wrap">
  <div class="air-aura" id="airAura"></div>
  <button class="air-track" id="airTrack" type="button" aria-label="Toggle Airplane Mode">
    <span class="air-fill" id="airFill"></span>
    <span class="air-dashes" id="airDashes"><i></i><i></i><i></i></span>
    <span class="slipstream" id="slipstream"><i></i><i></i><i></i></span>
    <span class="plane-knob" id="planeKnob">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/></svg>
    </span>
  </button>
</div>
`,
    css: `
.air-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.air-aura {
  position: absolute; inset: -26px; border-radius: 999px;
  background: radial-gradient(ellipse 70% 66% at 62% 50%, color-mix(in srgb, var(--accent) 56%, transparent), transparent 72%);
  filter: blur(26px); pointer-events: none;
  will-change: opacity;
}
.air-track {
  position: relative;
  width: 196px; height: 86px; border-radius: 999px;
  border: 1px solid rgba(148, 188, 255, 0.16);
  background: linear-gradient(180deg, #131826, #0b0e17);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.68), inset 0 2px 6px rgba(0, 0, 0, 0.55);
  cursor: pointer; overflow: hidden; padding: 0;
  transition: border-color 280ms ease;
}
.air-track.on { border-color: rgba(147, 197, 253, 0.45); }
[data-theme="light"] .air-track {
  background: linear-gradient(180deg, #e2e8f0, #cbd5e1);
  border-color: rgba(15, 23, 42, 0.12);
  box-shadow: 0 16px 38px rgba(15, 23, 42, 0.14);
}
.air-fill {
  position: absolute; inset: 0; border-radius: 999px;
  background: linear-gradient(90deg, #172554, var(--accent) 58%, #3b82f6);
  opacity: 0; will-change: opacity;
}
.air-dashes {
  position: absolute; left: 48px; top: 50%; transform: translateY(-50%);
  display: flex; gap: 10px; pointer-events: none;
  will-change: opacity;
}
.air-dashes i {
  display: block; width: 7px; height: 2px; border-radius: 99px;
  background: rgba(191, 219, 254, 0.45);
}
.slipstream {
  position: absolute; top: 50%; left: 0;
  width: 54px; height: 28px; margin-top: -14px;
  display: flex; flex-direction: column; justify-content: space-between; align-items: flex-end;
  pointer-events: none; will-change: transform, opacity;
}
.slipstream i {
  display: block; height: 2.5px; border-radius: 99px;
  background: linear-gradient(90deg, transparent, rgba(224, 242, 254, 0.96));
  box-shadow: 0 0 8px rgba(147, 197, 253, 0.85);
}
.slipstream i:nth-child(1) { width: 34px; }
.slipstream i:nth-child(2) { width: 52px; }
.slipstream i:nth-child(3) { width: 28px; }
.plane-knob {
  position: absolute; top: 8px; left: 8px;
  width: 68px; height: 68px; border-radius: 50%;
  background: linear-gradient(145deg, #2d3748, #181f2e);
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: #cbd5e1;
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.48), inset 0 1px 1px rgba(255, 255, 255, 0.16);
  display: grid; place-items: center;
  will-change: transform;
  transition: background 260ms ease, color 240ms ease, box-shadow 260ms ease, border-color 260ms ease;
}
.air-track.on .plane-knob {
  background: #ffffff;
  border-color: rgba(255, 255, 255, 0.9);
  color: var(--accent);
  box-shadow: 0 0 28px rgba(147, 197, 253, 0.6), 0 6px 18px rgba(0, 0, 0, 0.35);
}
`,
    js: `
const track = document.getElementById('airTrack');
const airAura = document.getElementById('airAura');
const airFill = document.getElementById('airFill');
const airDashes = document.getElementById('airDashes');
const slipstream = document.getElementById('slipstream');
const knob = document.getElementById('planeKnob');

let params = Object.assign({}, FORMA.params);
const airS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 210, damping: 21 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  airS.stiffness = Number(params.stiffness) || 210;
});

const idle = FORMA.createIdleController(stage, 3000);
let on = false;
let lastAuto = -1;

function setAir(v) {
  on = v;
  track.classList.toggle('on', on);
  airS.set(on ? 1 : 0);
}

track.addEventListener('click', () => { idle.markInput(); setAir(!on); });

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    // 5.2s cycle: 0..1.05s OFF (t=0.45 OFF), 1.05..4.25s takeoff & ON (t=1.30 contrails, t=2.15 & 3.00 ON)
    const cyc = t % 5.2;
    const phase = (cyc >= 1.05 && cyc < 4.25) ? 1 : 0;
    if (phase !== lastAuto) { lastAuto = phase; setAir(phase === 1); }
  }
  const v = airS.step(dt);
  const clamped = FORMA.clamp(v, 0, 1);
  const x = v * 110;
  const rot = 90 - Math.sin(clamped * Math.PI) * 14;
  knob.style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,0) rotate(' + rot.toFixed(1) + 'deg)';
  airFill.style.opacity = clamped.toFixed(3);
  airAura.style.opacity = (clamped * (0.86 + 0.14 * Math.sin(t * 3.6))).toFixed(3);
  airDashes.style.opacity = (clamped * 0.75).toFixed(3);

  const speed = Math.min(1, Math.abs(airS.velocity) * 0.42);
  slipstream.style.opacity = (speed * 0.92).toFixed(3);
  slipstream.style.transform = 'translateX(' + (x - 42).toFixed(1) + 'px)';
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
<div class="rec-wrap">
  <div class="rec-aura" id="recAura"></div>
  <div class="rec-pill" id="recPill">
    <span class="rec-orb" id="recOrb">
      <span class="rec-halo" id="recHalo"></span>
      <span class="rec-core" id="recCore"></span>
    </span>
    <span class="eq-bars" id="eqBars"><i></i><i></i><i></i></span>
    <span class="rec-time mono" id="recTime">00:12</span>
    <span class="rec-ctrls">
      <button class="ctrl-btn" id="pauseBtn" type="button" aria-label="Pause or resume">
        <svg id="icPause" width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="4" width="5" height="16" rx="1.5"/><rect x="14" y="4" width="5" height="16" rx="1.5"/></svg>
        <svg id="icPlay" width="10" height="10" viewBox="0 0 24 24" fill="currentColor" style="display:none"><polygon points="6,4 20,12 6,20"/></svg>
      </button>
      <button class="ctrl-btn stop" id="stopBtn" type="button" aria-label="Stop or restart"><i class="sq"></i></button>
    </span>
  </div>
</div>
`,
    css: `
.rec-wrap {
  position: relative;
  display: inline-flex; align-items: center; justify-content: center;
}
.rec-aura {
  position: absolute; top: -18px; left: -16px;
  width: 112px; height: 92px; border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 44%, transparent), transparent 68%);
  filter: blur(20px); pointer-events: none;
  transition: opacity 260ms ease;
}
.rec-pill {
  position: relative;
  display: inline-flex; align-items: center; gap: 12px;
  height: 54px; padding: 0 10px 0 11px;
  border-radius: 999px;
  background: linear-gradient(180deg, rgba(19, 24, 38, 0.96), rgba(10, 13, 21, 0.98));
  border: 1px solid rgba(148, 188, 255, 0.15);
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.06);
  color: #f8fafc; cursor: pointer;
}
[data-theme="light"] .rec-pill {
  background: #ffffff; border-color: rgba(15, 23, 42, 0.09);
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.1); color: #0f172a;
}
.rec-orb {
  position: relative; width: 32px; height: 32px; border-radius: 50%;
  background: color-mix(in srgb, var(--accent) 18%, rgba(15, 23, 42, 0.7));
  border: 1px solid color-mix(in srgb, var(--accent) 42%, transparent);
  display: grid; place-items: center; flex-shrink: 0;
  transition: background-color 240ms ease, border-color 240ms ease;
}
.rec-pill.paused .rec-orb {
  background: rgba(148, 163, 184, 0.1);
  border-color: rgba(148, 163, 184, 0.18);
}
.rec-halo {
  position: absolute; inset: 4px; border-radius: 50%;
  background: var(--accent); will-change: transform, opacity;
}
.rec-core {
  position: relative; z-index: 1;
  width: 9px; height: 9px; border-radius: 50%;
  background: #e0f2fe;
  box-shadow: 0 0 12px var(--accent);
  transition: background-color 220ms ease, box-shadow 220ms ease;
}
.rec-pill.paused .rec-core { background: #64748b; box-shadow: none; }
.eq-bars {
  display: inline-flex; align-items: center; gap: 2.5px;
  height: 16px; width: 14px; justify-content: center;
}
.eq-bars i {
  display: block; width: 2.5px; height: 14px; border-radius: 99px;
  background: var(--accent); opacity: 0.85;
  transform-origin: center center; will-change: transform;
  transition: background-color 200ms ease;
}
.rec-pill.paused .eq-bars i { background: #475569; opacity: 0.45; }
.rec-time {
  font-size: 14.5px; font-weight: 700; letter-spacing: 0.02em;
  min-width: 50px; color: inherit;
}
.rec-pill.paused .rec-time { color: #94a3b8; }
.rec-ctrls { display: inline-flex; align-items: center; gap: 6px; margin-left: 6px; }
.ctrl-btn {
  width: 32px; height: 32px; border-radius: 50%;
  border: 1px solid rgba(148, 188, 255, 0.14);
  background: rgba(255, 255, 255, 0.06);
  color: #cbd5e1; display: grid; place-items: center;
  cursor: pointer; padding: 0;
  transition: background-color 200ms ease, border-color 200ms ease, color 200ms ease, transform 120ms ease;
}
.ctrl-btn:active { transform: scale(0.92); }
.ctrl-btn.active {
  background: color-mix(in srgb, var(--accent) 22%, rgba(15, 23, 42, 0.7));
  border-color: color-mix(in srgb, var(--accent) 60%, transparent);
  color: #e0f2fe;
}
.ctrl-btn.stop {
  background: color-mix(in srgb, var(--accent) 16%, rgba(15, 23, 42, 0.8));
  border-color: color-mix(in srgb, var(--accent) 36%, transparent);
}
.ctrl-btn.stop .sq {
  display: block; width: 9px; height: 9px; border-radius: 2.5px;
  background: var(--accent);
  box-shadow: 0 0 10px color-mix(in srgb, var(--accent) 70%, transparent);
}
`,
    js: `
const recPill = document.getElementById('recPill');
const recAura = document.getElementById('recAura');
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

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  sec = Number(params.startSec) || 12;
});

function syncPaused() {
  recPill.classList.toggle('paused', paused);
  recAura.style.opacity = paused ? '0.08' : '0.92';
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

syncPaused();

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (!paused) sec += dt;
  const s = Math.floor(sec);
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  recTime.textContent = mm + ':' + ss;

  const p = (t * 1.15) % 1;
  recHalo.style.transform = 'scale(' + (0.85 + p * 1.1).toFixed(2) + ')';
  recHalo.style.opacity = paused ? '0' : ((1 - p) * 0.55).toFixed(3);

  eqBars.forEach((b, i) => {
    const sy = paused ? 0.14 : (0.28 + 0.72 * Math.abs(Math.sin(t * (5.4 + i * 1.9) + i * 1.3)));
    b.style.transform = 'scaleY(' + sy.toFixed(3) + ')';
  });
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
`,
    css: `
.meet-card {
  width: min(378px, calc(100% - 36px));
  height: 70px;
  background: var(--card-bg);
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 18px;
  padding: 0 14px 0 15px;
  box-shadow: 0 14px 36px rgba(15, 23, 42, 0.08), 0 2px 6px rgba(15, 23, 42, 0.03);
  display: flex; align-items: center; gap: 13px;
  cursor: pointer;
}
[data-theme="dark"] .meet-card {
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.54);
}
.cal-stripe {
  width: 3.5px; height: 36px; border-radius: 99px;
  background: linear-gradient(180deg, #60a5fa, var(--accent));
  flex-shrink: 0;
}
.m-body { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.m-title { font-size: 13.5px; font-weight: 700; color: var(--ink); letter-spacing: -0.01em; }
.m-meta { display: flex; align-items: center; gap: 8px; }
.m-time { font-size: 11px; color: #64748b; font-weight: 600; }
.m-pill {
  display: inline-flex; align-items: center; gap: 5px;
  padding: 2px 8px; border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 11%, transparent);
  color: var(--accent);
  font-size: 10px; font-weight: 700;
}
.m-pill i {
  width: 5px; height: 5px; border-radius: 50%;
  background: currentColor;
}
.join-btn {
  height: 36px; min-width: 86px; padding: 0 18px;
  border-radius: 999px;
  border: 1px solid transparent;
  background-color: var(--accent);
  color: #ffffff;
  font-size: 12px; font-weight: 700; cursor: pointer;
  white-space: nowrap; flex-shrink: 0;
  box-shadow: 0 6px 18px color-mix(in srgb, var(--accent) 36%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.24);
  will-change: transform;
  transition: background-color 240ms ease, color 220ms ease, border-color 220ms ease, box-shadow 240ms ease;
}
.join-btn.joined {
  background-color: color-mix(in srgb, var(--accent) 12%, var(--card-bg));
  border-color: color-mix(in srgb, var(--accent) 36%, transparent);
  color: var(--accent);
  box-shadow: none;
}
`,
    js: `
const meetCard = document.getElementById('meetCard');
const mPillTxt = document.getElementById('mPillTxt');
const mDot = document.querySelector('#mPill i');
const joinBtn = document.getElementById('joinBtn');
const joinLbl = document.getElementById('joinLbl');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 3200);

const btnS = new FORMA.Spring(1, { stiffness: 320, damping: 18 });
let joined = false;
let lastAuto = -1;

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

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.speed) || 1.0;
  if (idle.idle) {
    // 5.4s cycle: 0..2.55s In 2m + breathing Join (t=0.45, 1.30), 2.55..5.4s Live + crisp Joined ✓ (t=2.15, 3.00)
    const phase = ((t * spd) % 5.4) >= 2.55 ? 1 : 0;
    if (phase !== lastAuto) { lastAuto = phase; setJoined(phase === 1); }
  }
  const pulse = 0.5 + 0.5 * Math.sin(t * 3.6);
  mDot.style.opacity = joined ? (0.45 + 0.55 * Math.abs(Math.sin(t * 6))).toFixed(2) : (0.55 + 0.45 * pulse).toFixed(2);
  joinBtn.style.transform = 'scale(' + btnS.step(dt).toFixed(3) + ')';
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
<div class="exp-wrap">
  <div class="exp-aura" id="expAura"></div>
  <div class="exp-bar" id="expBar">
    <div class="fmt-seg" id="fmtSeg">
      <div class="fmt-bg" id="fmtBg"><i></i></div>
      <button class="f-btn mono" data-i="0" type="button">SVG</button>
      <button class="f-btn mono active" data-i="1" type="button">PNG</button>
      <button class="f-btn mono" data-i="2" type="button">MP4</button>
      <button class="f-btn mono" data-i="3" type="button">HTML</button>
    </div>
    <button class="exp-btn" id="expBtn" type="button">
      <span class="sheen" id="sheen"></span>
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><polyline points="7 11 12 16 17 11"/><path d="M5 20h14"/></svg>
      <span id="expLbl">Export</span>
    </button>
  </div>
</div>
`,
    css: `
.exp-wrap {
  position: relative;
  display: inline-flex; align-items: center; justify-content: center;
}
.exp-aura {
  position: absolute; top: -18px; right: -8px;
  width: 140px; height: 92px; border-radius: 999px;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 52%, transparent), transparent 68%);
  filter: blur(22px); pointer-events: none;
}
.exp-bar {
  position: relative;
  display: flex; align-items: center; gap: 10px;
  padding: 7px 8px 7px 7px;
  border-radius: 17px;
  background: linear-gradient(180deg, rgba(16, 21, 33, 0.96), rgba(9, 12, 20, 0.98));
  border: 1px solid rgba(148, 188, 255, 0.14);
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.06);
}
[data-theme="light"] .exp-bar {
  background: #ffffff; border-color: rgba(15, 23, 42, 0.09);
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.09);
}
.fmt-seg {
  position: relative;
  display: grid; grid-template-columns: repeat(4, 56px);
  padding: 2px;
}
.fmt-bg {
  position: absolute; top: 2px; left: 2px;
  width: 56px; height: calc(100% - 4px);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(148, 188, 255, 0.16);
  display: flex; align-items: flex-end; justify-content: center;
  padding-bottom: 4px;
  will-change: transform;
}
[data-theme="light"] .fmt-bg { background: #f1f5f9; border-color: rgba(15, 23, 42, 0.08); }
.fmt-bg i {
  display: block; width: 16px; height: 2px; border-radius: 99px;
  background: #38bdf8; box-shadow: 0 0 8px #38bdf8;
}
.f-btn {
  position: relative; z-index: 1;
  height: 38px; border: 0; background: transparent; cursor: pointer;
  font-size: 10.5px; font-weight: 700; letter-spacing: 0.04em;
  color: #64748b; transition: color 180ms ease;
}
.f-btn.active { color: #ffffff; }
[data-theme="light"] .f-btn.active { color: #0f172a; }
.exp-btn {
  position: relative; overflow: hidden;
  height: 38px; padding: 0 17px;
  border-radius: 11px;
  border: 1px solid rgba(191, 219, 254, 0.45);
  background: linear-gradient(135deg, var(--accent), #38bdf8);
  color: #ffffff;
  display: inline-flex; align-items: center; gap: 6px;
  font-size: 12px; font-weight: 700; cursor: pointer;
  box-shadow: 0 6px 22px color-mix(in srgb, var(--accent) 52%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.35);
  will-change: transform;
}
.sheen {
  position: absolute; top: -10px; bottom: -10px; left: -36px; width: 32px;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.65), transparent);
  transform: skewX(-22deg);
  pointer-events: none; opacity: 0;
  will-change: transform, opacity;
}
`,
    js: `
const btns = Array.from(document.querySelectorAll('.f-btn'));
const fmtBg = document.getElementById('fmtBg');
const expBtn = document.getElementById('expBtn');
const expLbl = document.getElementById('expLbl');
const sheen = document.getElementById('sheen');

let params = Object.assign({}, FORMA.params);
const xS = new FORMA.Spring(1, { stiffness: Number(params.stiffness) || 300, damping: 24 });
const btnS = new FORMA.Spring(1, { stiffness: 360, damping: 18 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  xS.stiffness = Number(params.stiffness) || 300;
});

const idle = FORMA.createIdleController(stage, 3000);
let sel = 1;
let lastAuto = -1;
let sheenP = 1;
let doneTimer = 0;

function pick(i) {
  sel = ((i % 4) + 4) % 4;
  btns.forEach((b, idx) => b.classList.toggle('active', idx === sel));
  xS.set(sel);
  sheenP = 0;
}

btns.forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); pick(Number(b.dataset.i)); }));
expBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  idle.markInput();
  btnS.impulse(2.8);
  sheenP = 0;
  doneTimer = 1.0;
  expLbl.textContent = 'Saved ✓';
});
document.getElementById('expBar').addEventListener('click', () => { idle.markInput(); pick(sel + 1); });
pick(1);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    // 4.8s cycle: 0..1.05s PNG (t=0.45), 1.05..2.65s MP4 (t=1.30 sheen!, 2.15), 2.65..3.85s HTML (t=3.00 sheen!), 3.85..4.8s SVG
    const cyc = t % 4.8;
    const step = cyc < 1.05 ? 1 : (cyc < 2.65 ? 2 : (cyc < 3.85 ? 3 : 0));
    if (step !== lastAuto) { lastAuto = step; pick(step); }
  }
  if (doneTimer > 0) {
    doneTimer -= dt;
    if (doneTimer <= 0) expLbl.textContent = 'Export';
  }
  if (sheenP < 1) {
    sheenP = Math.min(1, sheenP + dt * 1.9);
    sheen.style.opacity = Math.sin(sheenP * Math.PI).toFixed(3);
    sheen.style.transform = 'translateX(' + (sheenP * 150).toFixed(1) + 'px) skewX(-22deg)';
  } else {
    sheen.style.opacity = '0';
  }
  fmtBg.style.transform = 'translateX(' + (xS.step(dt) * 56).toFixed(2) + 'px)';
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
<div class="wifi-wrap">
  <div class="wifi-aura" id="wifiAura"></div>
  <button class="wifi-pill on" id="wifiPill" type="button" aria-label="Toggle Wi-Fi">
    <span class="wifi-orb">
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke-linecap="round">
        <path id="arc3" d="M2.6 8.8a13.6 13.6 0 0 1 18.8 0" stroke="currentColor" stroke-width="2.2"/>
        <path id="arc2" d="M6 12.2a9.1 9.1 0 0 1 12 0" stroke="currentColor" stroke-width="2.2"/>
        <path id="arc1" d="M9.3 15.6a4.5 4.5 0 0 1 5.4 0" stroke="currentColor" stroke-width="2.2"/>
        <circle id="arc0" cx="12" cy="19" r="1.65" fill="currentColor"/>
      </svg>
    </span>
    <span class="wifi-meta">
      <span class="w-title">Wi-Fi</span>
      <span class="w-sub" id="wSub">Connecting…</span>
    </span>
  </button>
</div>
`,
    css: `
.wifi-wrap {
  position: relative;
  width: min(276px, calc(100% - 36px));
}
.wifi-aura {
  position: absolute; top: -30px; left: -26px;
  width: 152px; height: 126px; border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 62%, transparent), transparent 68%);
  filter: blur(26px); pointer-events: none;
  transition: opacity 280ms ease;
}
.wifi-pill {
  position: relative; width: 100%;
  height: 64px; padding: 0 20px 0 11px;
  border-radius: 999px;
  background: linear-gradient(180deg, rgba(19, 24, 38, 0.96), rgba(10, 13, 21, 0.98));
  border: 1px solid rgba(148, 188, 255, 0.14);
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.06);
  display: flex; align-items: center; gap: 14px;
  cursor: pointer; text-align: left; color: #f8fafc;
  transition: border-color 260ms ease, transform 140ms ease, background 260ms ease;
}
.wifi-pill:active { transform: scale(0.97); }
.wifi-pill.on {
  background: radial-gradient(ellipse 68% 120% at 16% 50%, color-mix(in srgb, var(--accent) 22%, transparent), transparent 65%), linear-gradient(180deg, rgba(19, 24, 38, 0.96), rgba(10, 13, 21, 0.98));
  border-color: color-mix(in srgb, var(--accent) 48%, rgba(148, 188, 255, 0.18));
}
[data-theme="light"] .wifi-pill {
  background: #ffffff; border-color: rgba(15, 23, 42, 0.09);
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.09); color: #0f172a;
}
.wifi-orb {
  width: 44px; height: 44px; border-radius: 50%;
  background: rgba(148, 163, 184, 0.1);
  border: 1px solid rgba(148, 163, 184, 0.16);
  color: #64748b;
  display: grid; place-items: center; flex-shrink: 0;
  transition: background 280ms ease, color 260ms ease, box-shadow 280ms ease, border-color 280ms ease;
}
.wifi-pill.on .wifi-orb {
  background: linear-gradient(135deg, #60a5fa, var(--accent), #1d4ed8);
  border-color: rgba(191, 219, 254, 0.55);
  color: #ffffff;
  box-shadow: 0 0 24px color-mix(in srgb, var(--accent) 66%, transparent), inset 0 1px 1px rgba(255, 255, 255, 0.4);
}
.wifi-orb path, .wifi-orb circle { transition: opacity 160ms ease; }
.wifi-meta { flex: 1; display: flex; flex-direction: column; gap: 2px; }
.w-title { font-size: 14px; font-weight: 700; color: inherit; letter-spacing: -0.01em; }
.w-sub { font-size: 11px; font-weight: 600; color: #64748b; transition: color 240ms ease; }
.wifi-pill.on .w-sub { color: #60a5fa; }
`,
    js: `
const pill = document.getElementById('wifiPill');
const wifiAura = document.getElementById('wifiAura');
const arcs = [0, 1, 2, 3].map((i) => document.getElementById('arc' + i));
const wSub = document.getElementById('wSub');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 3000);

// mode: 0 = Connecting, 1 = Connected (Studio 5G), 2 = Off
let mode = 0;
let lastAuto = -1;

function setMode(m) {
  mode = ((m % 3) + 3) % 3;
  const active = mode !== 2;
  pill.classList.toggle('on', active);
  wifiAura.style.opacity = mode === 1 ? '0.95' : (mode === 0 ? '0.68' : '0.06');
  wSub.textContent = mode === 0 ? 'Connecting…' : (mode === 1 ? 'Studio 5G' : 'Off');
}

pill.addEventListener('click', () => { idle.markInput(); setMode(mode === 2 ? 0 : 2); });
setMode(0);

FORMA.createLoop(({ elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.scanSpeed) || 1.0;
  if (idle.idle) {
    // 5.8s cycle: 0..1.45s Connecting (t=0.45), 1.45..4.65s Studio 5G (t=1.30, 2.15, 3.00), 4.65..5.8s Off
    const cyc = (t * spd) % 5.8;
    const step = cyc < 1.45 ? 0 : (cyc < 4.65 ? 1 : 2);
    if (step !== lastAuto) { lastAuto = step; setMode(step); }
  }
  if (mode === 1) {
    arcs.forEach((a) => { a.style.opacity = '1'; });
  } else if (mode === 0) {
    const step = Math.floor((t * 4.5 * spd) % 4);
    arcs.forEach((a, i) => { a.style.opacity = i <= step ? '1' : '0.26'; });
  } else {
    arcs.forEach((a) => { a.style.opacity = '0.35'; });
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
<div class="pomo-pill running" id="pomoPill">
  <svg class="pomo-ring" viewBox="0 0 296 68" preserveAspectRatio="none">
    <defs>
      <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#60a5fa"/>
        <stop offset="100%" stop-color="#2563eb"/>
      </linearGradient>
    </defs>
    <path d="M 148 2 L 262 2 A 32 32 0 0 1 262 66 L 34 66 A 32 32 0 0 1 34 2 Z" fill="none" stroke="rgba(15,23,42,0.08)" stroke-width="2"/>
    <path id="ringProg" d="M 148 2 L 262 2 A 32 32 0 0 1 262 66 L 34 66 A 32 32 0 0 1 34 2 Z" fill="none" stroke="url(#ringGrad)" stroke-width="2.2" stroke-linecap="round"/>
    <circle id="ringBead" cx="148" cy="2" r="3.4" fill="#2563eb"/>
  </svg>
  <button class="pp-btn" id="ppBtn" type="button" aria-label="Play or pause">
    <svg id="ppPause" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4.2" height="16" rx="1.6"/><rect x="13.8" y="4" width="4.2" height="16" rx="1.6"/></svg>
    <svg id="ppPlay" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style="display:none"><polygon points="7,4 20,12 7,20"/></svg>
  </button>
  <div class="pomo-meta">
    <span class="pomo-lbl" id="pomoLbl"><i></i><span id="pomoLblTxt">Focus</span></span>
    <span class="pomo-clk mono" id="pomoClk">24:49</span>
  </div>
  <div class="sess-dots" aria-hidden="true">
    <i class="on"></i><i class="on"></i><i></i>
  </div>
</div>
`,
    css: `
.pomo-pill {
  position: relative;
  display: flex; align-items: center; gap: 14px;
  width: min(296px, calc(100% - 36px));
  height: 68px;
  padding: 0 20px 0 13px;
  border-radius: 999px;
  background: var(--card-bg);
  box-shadow: 0 14px 38px rgba(15, 23, 42, 0.08), 0 2px 6px rgba(15, 23, 42, 0.03);
  cursor: pointer;
}
[data-theme="dark"] .pomo-pill { box-shadow: 0 22px 54px rgba(0, 0, 0, 0.56); }
.pomo-ring {
  position: absolute; inset: 0;
  width: 100%; height: 100%;
  pointer-events: none; overflow: visible;
}
.pp-btn {
  position: relative; z-index: 1;
  width: 42px; height: 42px; border-radius: 50%;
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
  box-shadow: 0 6px 18px color-mix(in srgb, var(--accent) 36%, transparent);
}
.pomo-meta { position: relative; z-index: 1; flex: 1; display: flex; flex-direction: column; gap: 1px; }
.pomo-lbl {
  display: inline-flex; align-items: center; gap: 5px;
  font-size: 10.5px; font-weight: 600; color: #64748b;
}
.pomo-lbl i {
  width: 5px; height: 5px; border-radius: 50%;
  background: #94a3b8; transition: background-color 220ms ease;
}
.pomo-pill.running .pomo-lbl i { background: var(--accent); }
.pomo-clk {
  font-size: 21px; font-weight: 700; color: var(--ink);
  letter-spacing: -0.02em; line-height: 1.15;
}
.sess-dots {
  position: relative; z-index: 1;
  display: flex; flex-direction: column; gap: 4.5px;
}
.sess-dots i {
  display: block; width: 4px; height: 4px; border-radius: 50%;
  background: rgba(148, 163, 184, 0.35);
}
.sess-dots i.on { background: var(--accent); }
`,
    js: `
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
let rem = total - 9.0; // counts 24:50 -> 24:49 -> 24:48 -> 24:47
let running = true;
let perimeterProg = 0.22;

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  total = (Number(params.minutes) || 25) * 60;
  rem = total - 9.0;
});

function setRunning(v) {
  running = v;
  pomoPill.classList.toggle('running', running);
  ppPause.style.display = running ? 'block' : 'none';
  ppPlay.style.display = running ? 'none' : 'block';
  pomoLblTxt.textContent = running ? 'Focus' : 'Paused';
}

function toggleRun() {
  setRunning(!running);
}

ppBtn.addEventListener('click', (e) => { e.stopPropagation(); toggleRun(); });
pomoPill.addEventListener('click', toggleRun);
setRunning(true);

FORMA.createLoop(({ dt }) => {
  if (running) {
    rem -= dt;
    if (rem <= 0) rem = total;
    perimeterProg = (perimeterProg + dt * 0.14) % 1;
  }
  const s = Math.max(0, Math.floor(rem));
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  pomoClk.textContent = mm + ':' + ss;

  const drawLen = Math.max(0.08, perimeterProg) * ringLen;
  ringProg.style.strokeDashoffset = (ringLen - drawLen).toFixed(1);
  const pt = ringProg.getPointAtLength(drawLen);
  ringBead.setAttribute('cx', pt.x.toFixed(1));
  ringBead.setAttribute('cy', pt.y.toFixed(1));
  ringBead.style.opacity = running ? '1' : '0.45';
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
      { key: 'stiffness', labelZh: '跃迁弹力', labelEn: 'Morph Spring', type: 'range', defaultValue: 320, min: 160, max: 500, step: 20 },
      { key: 'cycleSpeed', labelZh: '演示速率', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.0, step: 0.1 },
    ],
    html: `
<div class="pri-wrap">
  <div class="pri-aura" id="priAura"></div>
  <button class="pri-pill" id="priPill" type="button" aria-label="Cycle priority">
    <span class="pri-orb" id="priOrb">
      <span class="sig-bars" id="sigBars"><i id="b0"></i><i id="b1"></i><i id="b2"></i></span>
      <svg class="urg-ic" id="urgIc" width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M12 2.5L20.5 7.5v9L12 21.5 3.5 16.5v-9L12 2.5z" fill="#60a5fa"/>
        <rect x="11" y="7.5" width="2" height="5.8" rx="1" fill="#090d16"/>
        <circle cx="12" cy="15.8" r="1.2" fill="#090d16"/>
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
.pri-wrap {
  position: relative;
  width: min(244px, calc(100% - 36px));
}
.pri-aura {
  position: absolute; top: -28px; left: -24px;
  width: 146px; height: 120px; border-radius: 50%;
  background: radial-gradient(circle, rgba(59, 130, 246, 0.62), transparent 68%);
  filter: blur(26px); pointer-events: none;
  transition: opacity 280ms ease;
}
.pri-pill {
  position: relative; width: 100%;
  height: 62px; padding: 0 20px 0 11px;
  border-radius: 999px;
  background: linear-gradient(180deg, rgba(19, 24, 38, 0.96), rgba(10, 13, 21, 0.98));
  border: 1px solid rgba(148, 188, 255, 0.14);
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.06);
  display: flex; align-items: center; gap: 14px;
  cursor: pointer; text-align: left; color: #f8fafc;
  transition: border-color 260ms ease, transform 130ms ease, background 260ms ease;
}
.pri-pill:active { transform: scale(0.97); }
.pri-pill.hi {
  background: radial-gradient(ellipse 66% 120% at 16% 50%, rgba(59, 130, 246, 0.2), transparent 65%), linear-gradient(180deg, rgba(19, 24, 38, 0.96), rgba(10, 13, 21, 0.98));
  border-color: rgba(96, 165, 250, 0.42);
}
[data-theme="light"] .pri-pill {
  background: #ffffff; border-color: rgba(15, 23, 42, 0.09);
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.09); color: #0f172a;
}
.pri-orb {
  position: relative;
  width: 40px; height: 40px; border-radius: 50%;
  background: rgba(59, 130, 246, 0.14);
  border: 1px solid rgba(96, 165, 250, 0.28);
  display: grid; place-items: center; flex-shrink: 0;
  transition: background 260ms ease, box-shadow 260ms ease, border-color 260ms ease;
}
.pri-pill.hi .pri-orb {
  background: rgba(59, 130, 246, 0.28);
  border-color: rgba(147, 197, 253, 0.62);
  box-shadow: 0 0 22px rgba(59, 130, 246, 0.62);
}
.sig-bars {
  display: inline-flex; align-items: flex-end; gap: 3px; height: 14px;
}
.sig-bars i {
  display: block; width: 3.2px; border-radius: 2px;
  background: rgba(148, 163, 184, 0.28);
  transform-origin: bottom center;
  will-change: transform;
  transition: background-color 200ms ease, box-shadow 200ms ease;
}
#b0 { height: 5px; }
#b1 { height: 9.5px; }
#b2 { height: 14px; }
.sig-bars i.on {
  background: #7dd3fc;
  box-shadow: 0 0 8px rgba(56, 189, 248, 0.7);
}
.urg-ic { display: none; }
.pri-pill.urg .sig-bars { display: none; }
.pri-pill.urg .urg-ic { display: block; }
.pri-slot {
  flex: 1; height: 24px; overflow: hidden;
  display: block;
}
.pri-track {
  display: flex; flex-direction: column;
  will-change: transform;
}
.pri-track span {
  height: 24px; line-height: 24px;
  font-size: 15px; font-weight: 600; color: inherit; letter-spacing: -0.01em;
}
.pri-dots {
  display: flex; flex-direction: column; gap: 3.5px;
}
.pri-dots i {
  display: block; width: 3.5px; height: 3.5px; border-radius: 50%;
  background: rgba(148, 163, 184, 0.25);
  transition: background-color 200ms ease, box-shadow 200ms ease;
}
.pri-dots i.on {
  background: #60a5fa;
  box-shadow: 0 0 6px rgba(96, 165, 250, 0.7);
}
`,
    js: `
const priPill = document.getElementById('priPill');
const priAura = document.getElementById('priAura');
const priTrack = document.getElementById('priTrack');
const bars = [0, 1, 2].map((i) => document.getElementById('b' + i));
const dots = Array.from(document.querySelectorAll('#priDots i'));

let params = Object.assign({}, FORMA.params);
const slotS = new FORMA.Spring(2, { stiffness: Number(params.stiffness) || 320, damping: 24 });
const barS = bars.map(() => new FORMA.Spring(1, { stiffness: 380, damping: 18 }));

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  slotS.stiffness = Number(params.stiffness) || 320;
});

const idle = FORMA.createIdleController(stage, 3000);
let sel = 2; // 0=Low, 1=Medium, 2=High, 3=Urgent
let lastAuto = -1;

function pick(i) {
  sel = ((i % 4) + 4) % 4;
  slotS.set(sel);
  priPill.classList.toggle('hi', sel >= 2);
  priPill.classList.toggle('urg', sel === 3);
  priAura.style.opacity = [0.24, 0.48, 0.90, 1.0][sel].toFixed(2);
  bars.forEach((b, idx) => {
    const lit = idx <= sel;
    b.classList.toggle('on', lit);
    if (lit) barS[idx].impulse(2.8 + idx * 0.5);
  });
  dots.forEach((d, idx) => {
    d.classList.toggle('on', idx >= 3 - sel);
  });
}

priPill.addEventListener('click', () => { idle.markInput(); pick(sel + 1); });
pick(2);
slotS.snap(2);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.cycleSpeed) || 1.0;
  if (idle.idle) {
    // 5.8s cycle: 0..2.55s High (t=0.45, 1.30), 2.55..4.55s Urgent (rolling at t=2.15, settled at t=3.00), 4.55..5.25s Low, 5.25..5.8s Medium
    const cyc = (t * spd) % 5.8;
    const step = cyc < 2.55 ? 2 : (cyc < 4.55 ? 3 : (cyc < 5.25 ? 0 : 1));
    if (step !== lastAuto) { lastAuto = step; pick(step); }
  }
  const sv = slotS.step(dt);
  priTrack.style.transform = 'translateY(' + (-sv * 24).toFixed(2) + 'px)';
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
<button class="kb-pill" id="kbPill" type="button" aria-label="Cycle task status">
  <span class="kb-ic">
    <svg width="24" height="24" viewBox="0 0 24 24">
      <circle id="kbDash" cx="12" cy="12" r="8.8" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="3.2 2.6"/>
      <circle id="kbRing" cx="12" cy="12" r="8.8" fill="none" stroke="var(--accent)" stroke-width="2" opacity="0"/>
      <g id="kbPie" opacity="0">
        <path d="M12 5.4 A6.6 6.6 0 0 1 12 18.6 Z" fill="var(--accent)"/>
      </g>
      <circle id="kbSolid" cx="12" cy="12" r="9.2" fill="var(--accent)" opacity="0"/>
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
`,
    css: `
.kb-pill {
  display: inline-flex; align-items: center; gap: 11px;
  width: min(264px, calc(100% - 36px));
  height: 54px; padding: 0 18px 0 15px;
  border-radius: 999px;
  background: var(--card-bg);
  border: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow: 0 14px 36px rgba(15, 23, 42, 0.08), 0 2px 6px rgba(15, 23, 42, 0.03);
  cursor: pointer; text-align: left;
  will-change: transform;
  transition: border-color 240ms ease, box-shadow 260ms ease;
}
.kb-pill.active {
  border-color: color-mix(in srgb, var(--accent) 28%, rgba(15, 23, 42, 0.08));
  box-shadow: 0 14px 36px color-mix(in srgb, var(--accent) 13%, rgba(15, 23, 42, 0.08)), 0 2px 6px rgba(15, 23, 42, 0.03);
}
[data-theme="dark"] .kb-pill {
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55);
}
.kb-ic { width: 26px; height: 26px; display: grid; place-items: center; flex-shrink: 0; }
.kb-ic svg { overflow: visible; }
#kbPie { transform-origin: 12px 12px; }
.kb-slot { flex: 1; height: 22px; overflow: hidden; display: block; }
.kb-track { display: flex; flex-direction: column; will-change: transform; }
.kb-track span {
  height: 22px; line-height: 22px;
  font-size: 13.5px; font-weight: 600; color: var(--ink);
  white-space: nowrap;
}
.kb-track span.dim { color: #64748b; }
.kb-dots { display: inline-flex; align-items: center; gap: 4px; flex-shrink: 0; }
.kb-dots i {
  display: block; width: 4px; height: 4px; border-radius: 50%;
  background: rgba(148, 163, 184, 0.35);
  transition: background-color 200ms ease;
}
.kb-dots i.on { background: var(--accent); }
`,
    js: `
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

const slotS = new FORMA.Spring(1, { stiffness: 280, damping: 24 });
const pillS = new FORMA.Spring(1, { stiffness: 360, damping: 18 });
let sel = 1; // 0=Backlog, 1=In Progress, 2=Done
let lastAuto = -1;
let pieDeg = 20;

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
pick(1);
slotS.snap(1);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.cycleSpeed) || 1.0;
  if (idle.idle) {
    // 5.6s cycle: 0..2.95s In Progress (t=0.45, 1.30, 2.15 rotating pie!), 2.95..4.75s Done (t=3.00 settled Done!), 4.75..5.6s Backlog
    const cyc = (t * spd) % 5.6;
    const step = cyc < 2.95 ? 1 : (cyc < 4.75 ? 2 : 0);
    if (step !== lastAuto) { lastAuto = step; pick(step); }
  }
  if (sel === 1) {
    pieDeg = (pieDeg + dt * 95 * spd) % 360;
    kbPie.style.transform = 'rotate(' + pieDeg.toFixed(1) + 'deg)';
  }
  kbTrack.style.transform = 'translateY(' + (-slotS.step(dt) * 22).toFixed(2) + 'px)';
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
<div class="snz-wrap">
  <div class="snz-aura" id="snzAura"></div>
  <div class="snz-card" id="snzCard">
    <div class="snz-head">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>
      <span>Snooze until</span>
    </div>
    <div class="snz-list" id="snzList">
      <div class="snz-hi" id="snzHi"><i></i></div>
      <button class="s-row active" data-i="0" type="button">
        <span class="sr-l">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M17 18a5 5 0 0 0-10 0"/><line x1="12" y1="9" x2="12" y2="2"/><line x1="4.22" y1="10.22" x2="5.64" y2="11.64"/><line x1="1" y1="18" x2="23" y2="18"/></svg>
          <span>Later today</span>
        </span>
        <span class="sr-r mono"><i class="sd"></i>18:00</span>
      </button>
      <button class="s-row" data-i="1" type="button">
        <span class="sr-l">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.05" y2="7.05"/><line x1="16.95" y1="16.95" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/></svg>
          <span>Tomorrow</span>
        </span>
        <span class="sr-r mono"><i class="sd"></i>09:00</span>
      </button>
      <button class="s-row" data-i="2" type="button">
        <span class="sr-l">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          <span>Next week</span>
        </span>
        <span class="sr-r mono"><i class="sd"></i>Mon</span>
      </button>
    </div>
  </div>
</div>
`,
    css: `
.snz-wrap {
  position: relative;
  width: min(296px, calc(100% - 36px));
}
.snz-aura {
  position: absolute; top: 36px; left: -12px; right: -12px; height: 64px;
  border-radius: 999px;
  background: radial-gradient(ellipse 68% 64% at 50% 50%, color-mix(in srgb, var(--accent) 42%, transparent), transparent 70%);
  filter: blur(22px); pointer-events: none;
  will-change: transform;
}
.snz-card {
  position: relative;
  background: linear-gradient(180deg, rgba(16, 21, 33, 0.96), rgba(9, 12, 20, 0.98));
  border: 1px solid rgba(148, 188, 255, 0.14);
  border-radius: 18px;
  padding: 12px 10px 10px;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.66), inset 0 1px 0 rgba(255, 255, 255, 0.06);
  display: flex; flex-direction: column; gap: 8px;
  color: #f1f5f9;
}
[data-theme="light"] .snz-card {
  background: #ffffff; border-color: rgba(15, 23, 42, 0.09);
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.09); color: #0f172a;
}
.snz-head {
  display: flex; align-items: center; gap: 7px;
  padding: 0 8px 9px;
  border-bottom: 1px solid rgba(148, 188, 255, 0.1);
  font-size: 11px; font-weight: 600; color: #94a3b8;
}
.snz-head svg { color: #60a5fa; }
.snz-list {
  position: relative;
  display: flex; flex-direction: column;
}
.snz-hi {
  position: absolute; top: 0; left: 0; right: 0; height: 38px;
  border-radius: 11px;
  background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 34%, rgba(15, 23, 42, 0.7)), color-mix(in srgb, var(--accent) 18%, rgba(15, 23, 42, 0.7)));
  border: 1px solid color-mix(in srgb, var(--accent) 55%, rgba(186, 230, 253, 0.25));
  box-shadow: 0 0 18px color-mix(in srgb, var(--accent) 30%, transparent);
  display: flex; align-items: center; padding-left: 5px;
  pointer-events: none; will-change: transform;
}
[data-theme="light"] .snz-hi {
  background: color-mix(in srgb, var(--accent) 12%, #ffffff);
  box-shadow: none;
}
.snz-hi i {
  display: block; width: 2.8px; height: 16px; border-radius: 99px;
  background: #7dd3fc; box-shadow: 0 0 8px #38bdf8;
}
.s-row {
  position: relative; z-index: 1;
  height: 38px; padding: 0 12px 0 14px;
  border: 0; background: transparent; cursor: pointer;
  display: flex; align-items: center; justify-content: space-between;
  font-size: 12px; font-weight: 500; color: #64748b;
  transition: color 180ms ease;
}
.s-row.active { color: #f8fafc; font-weight: 600; }
[data-theme="light"] .s-row.active { color: #0f172a; }
.sr-l { display: inline-flex; align-items: center; gap: 9px; }
.s-row.active .sr-l svg { color: #93c5fd; }
.sr-r {
  display: inline-flex; align-items: center; gap: 5px;
  font-size: 11px; color: #475569;
  transition: color 180ms ease;
}
.s-row.active .sr-r { color: #93c5fd; font-weight: 700; }
.sd {
  width: 4px; height: 4px; border-radius: 50%;
  background: #60a5fa; opacity: 0;
  transition: opacity 180ms ease;
}
.s-row.active .sd { opacity: 1; }
`,
    js: `
const rows = Array.from(document.querySelectorAll('.s-row'));
const snzHi = document.getElementById('snzHi');
const snzAura = document.getElementById('snzAura');

let params = Object.assign({}, FORMA.params);
const yS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 300, damping: 24 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  yS.stiffness = Number(params.stiffness) || 300;
});

const idle = FORMA.createIdleController(stage, 3000);
let sel = 0;
let lastAuto = -1;

function pick(i) {
  sel = ((i % 3) + 3) % 3;
  yS.set(sel);
  rows.forEach((r, idx) => r.classList.toggle('active', idx === sel));
}

rows.forEach((r) => r.addEventListener('click', () => { idle.markInput(); pick(Number(r.dataset.i)); }));
pick(0);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    // 4.6s cycle: 0..0.95s Later today (t=0.45), 0.95..2.65s Tomorrow (t=1.30, 2.15), 2.65..4.6s Next week (t=3.00)
    const cyc = t % 4.6;
    const step = cyc < 0.95 ? 0 : (cyc < 2.65 ? 1 : 2);
    if (step !== lastAuto) { lastAuto = step; pick(step); }
  }
  const py = yS.step(dt) * 38;
  snzHi.style.transform = 'translateY(' + py.toFixed(2) + 'px)';
  snzAura.style.transform = 'translateY(' + py.toFixed(2) + 'px)';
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
<div class="hab-card" id="habCard">
  <div class="hab-head">
    <span class="hab-title">Daily Craft</span>
    <span class="streak-pill mono" id="streakPill">✦ <span id="streakNum">6</span> days</span>
  </div>
  <div class="day-track">
    <div class="hab-wave" id="habWave"></div>
    <div class="conn-line"><i id="connFill"></i></div>
    <div class="day-row" id="dayRow"></div>
  </div>
</div>
`,
    css: `
.hab-card {
  width: min(392px, calc(100% - 36px));
  background: var(--card-bg);
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 18px;
  padding: 15px 18px 14px;
  box-shadow: 0 14px 36px rgba(15, 23, 42, 0.08), 0 2px 6px rgba(15, 23, 42, 0.03);
  display: flex; flex-direction: column; gap: 14px;
}
[data-theme="dark"] .hab-card {
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.54);
}
.hab-head { display: flex; justify-content: space-between; align-items: center; }
.hab-title { font-size: 13px; font-weight: 700; color: var(--ink); letter-spacing: -0.01em; }
.streak-pill {
  font-size: 10.5px; font-weight: 700;
  padding: 4px 10px; border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 12%, transparent);
  color: var(--accent);
  border: 1px solid color-mix(in srgb, var(--accent) 24%, transparent);
  transition: box-shadow 260ms ease, background-color 260ms ease;
}
.hab-card.full .streak-pill {
  background: color-mix(in srgb, var(--accent) 16%, transparent);
  box-shadow: 0 0 14px color-mix(in srgb, var(--accent) 26%, transparent);
}
.day-track { position: relative; }
.hab-wave {
  position: absolute; top: -22px; left: 0;
  width: 92px; height: 76px; margin-left: -46px;
  border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 44%, transparent) 12%, color-mix(in srgb, var(--accent) 16%, transparent) 48%, transparent 72%);
  filter: blur(14px);
  pointer-events: none; opacity: 0;
  will-change: transform, opacity;
}
.conn-line {
  position: absolute; left: 22px; right: 22px; top: 15px;
  height: 2px; border-radius: 99px;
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
  display: flex; flex-direction: column; align-items: center; gap: 6px;
  border: 0; background: transparent; cursor: pointer; padding: 0;
}
.d-circ {
  position: relative;
  width: 30px; height: 30px; border-radius: 50%;
  border: 1.8px solid color-mix(in srgb, var(--accent) 30%, transparent);
  background: var(--card-bg);
  display: grid; place-items: center;
  will-change: transform;
  transition: background-color 220ms ease, border-color 220ms ease, box-shadow 220ms ease;
}
.d-dot {
  width: 7px; height: 7px; border-radius: 50%;
  background: color-mix(in srgb, var(--accent) 50%, transparent);
}
.d-chk { display: none; color: #ffffff; }
.day-btn.done .d-circ {
  background: linear-gradient(135deg, #3b82f6, var(--accent));
  border-color: var(--accent);
}
.day-btn.done .d-dot { display: none; }
.day-btn.done .d-chk { display: block; }
.d-lbl { font-size: 9.5px; font-weight: 600; color: #94a3b8; }
.day-btn.today.done .d-lbl { color: var(--accent); font-weight: 700; }
`,
    js: `
const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const habCard = document.getElementById('habCard');
const habWave = document.getElementById('habWave');
const dayRow = document.getElementById('dayRow');
const connFill = document.getElementById('connFill');
const streakNum = document.getElementById('streakNum');
const btns = [];
const circs = [];
const done = [true, true, true, true, true, true, false];

let params = Object.assign({}, FORMA.params);
const springs = days.map(() => new FORMA.Spring(1, { stiffness: Number(params.stiffness) || 340, damping: 17 }));
const lineS = new FORMA.Spring(5 / 6, { stiffness: 180, damping: 22 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  const k = Number(params.stiffness) || 340;
  springs.forEach((s) => (s.stiffness = k));
});

const idle = FORMA.createIdleController(stage, 3200);
let waveClock = -1;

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
    '<span class="d-circ"><span class="d-dot"></span><svg class="d-chk" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="5 12.5 10 17.5 19 7.5"/></svg></span>' +
    '<span class="d-lbl mono">' + d + '</span>';
  b.addEventListener('click', () => {
    idle.markInput();
    done[i] = !done[i];
    springs[i].impulse(3.4);
    if (done.every(Boolean)) waveClock = 0;
    sync();
  });
  dayRow.appendChild(b);
  btns.push(b);
  circs.push(b.querySelector('.d-circ'));
});

sync();
let lastPhase = -1;

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    // 5.8s cycle: 0..1.42s 6 days (t=0.45), 1.42..5.25s 7 days (t=1.30 Sunday blooms!, t=2.15 wave sweeps across W/T/F!, t=3.00 settled!)
    const cyc = t % 5.8;
    const phase = (cyc >= 1.42 && cyc < 5.25) ? 1 : 0;
    if (phase !== lastPhase) {
      lastPhase = phase;
      done[6] = phase === 1;
      if (phase === 1) {
        springs[6].impulse(3.8);
        waveClock = 0;
      } else {
        waveClock = -1;
      }
      sync();
    }
  }

  if (waveClock >= 0) {
    waveClock += dt;
    if (waveClock > 2.2) waveClock = -1;
  }

  connFill.style.transform = 'scaleX(' + FORMA.clamp(lineS.step(dt), 0, 1).toFixed(4) + ')';
  const rowW = dayRow.clientWidth || 340;
  let waveCenter = -9;
  let waveAlpha = 0;
  if (waveClock >= 0) {
    if (waveClock < 0.65) {
      // Initial Sunday bloom right at t=1.30
      waveCenter = 6;
      waveAlpha = Math.sin((waveClock / 0.65) * Math.PI);
    } else if (waveClock < 2.05) {
      // Radiant celebration sweep M -> S crossing W/T right around t=2.15
      const u = (waveClock - 0.65) / 1.40;
      waveCenter = u * 6.5;
      waveAlpha = Math.sin(u * Math.PI);
    }
  }
  if (waveAlpha > 0.02 && done.every(Boolean)) {
    const px = ((waveCenter + 0.5) / 7) * rowW;
    habWave.style.transform = 'translateX(' + px.toFixed(1) + 'px)';
    habWave.style.opacity = (waveAlpha * 0.95).toFixed(3);
  } else {
    habWave.style.opacity = '0';
  }

  circs.forEach((c, i) => {
    let sc = springs[i].step(dt);
    let glow = 0;
    if (waveAlpha > 0.02 && done[i]) {
      const dist = Math.abs(i - waveCenter);
      if (dist < 1.9) {
        glow = (1 - dist / 1.9) * waveAlpha;
        sc += glow * 0.14;
      }
    }
    c.style.transform = 'scale(' + sc.toFixed(3) + ')';
    if (glow > 0.04) {
      c.style.boxShadow = '0 0 ' + (14 + glow * 20).toFixed(0) + 'px ' + (glow * 7).toFixed(1) + 'px rgba(59, 130, 246, ' + (glow * 0.62).toFixed(2) + ')';
    } else {
      c.style.boxShadow = '';
    }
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
<div class="bm-wrap">
  <div class="bm-aura" id="bmAura"></div>
  <div class="bm-shell open" id="bmShell">
    <button class="bm-main saved" id="bmMain" type="button" aria-label="Toggle bookmark folders">
      <svg id="bmSvg" width="15" height="15" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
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
.bm-wrap {
  position: relative;
  display: inline-flex; align-items: center; justify-content: center;
}
.bm-aura {
  position: absolute; inset: -38px -22px; border-radius: 999px;
  background: radial-gradient(ellipse 64% 82% at 58% 50%, rgba(56, 189, 248, 0.44), color-mix(in srgb, var(--accent) 36%, transparent) 44%, transparent 72%);
  filter: blur(28px); pointer-events: none;
  transition: opacity 300ms ease;
}
.bm-shell {
  position: relative;
  display: inline-flex; align-items: center;
  padding: 6px; border-radius: 999px;
  background: linear-gradient(180deg, rgba(19, 24, 38, 0.96), rgba(10, 13, 21, 0.98));
  border: 1px solid rgba(148, 188, 255, 0.15);
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.06);
}
[data-theme="light"] .bm-shell {
  background: #ffffff; border-color: rgba(15, 23, 42, 0.09);
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.09);
}
.bm-main {
  width: 38px; height: 38px; border-radius: 50%;
  border: 1px solid rgba(148, 188, 255, 0.16);
  background: rgba(148, 163, 184, 0.1);
  color: #64748b;
  display: grid; place-items: center; cursor: pointer; flex-shrink: 0;
  transition: background 240ms ease, color 220ms ease, box-shadow 240ms ease, border-color 240ms ease;
}
.bm-main.saved {
  background: linear-gradient(135deg, #60a5fa, var(--accent), #1d4ed8);
  border-color: rgba(191, 219, 254, 0.55);
  color: #ffffff;
  box-shadow: 0 0 22px color-mix(in srgb, var(--accent) 62%, transparent), inset 0 1px 1px rgba(255, 255, 255, 0.4);
}
.folders {
  display: flex; align-items: center; gap: 6px;
  overflow: hidden;
  will-change: width, opacity;
}
.f-chip {
  height: 32px; padding: 0 13px; border-radius: 999px;
  border: 1px solid rgba(148, 188, 255, 0.14);
  background: rgba(255, 255, 255, 0.04);
  color: #94a3b8; font-size: 11.5px; font-weight: 600;
  display: inline-flex; align-items: center; gap: 5px;
  cursor: pointer; white-space: nowrap; flex-shrink: 0;
  transition: border-color 180ms ease, color 180ms ease, background-color 180ms ease, box-shadow 200ms ease;
}
[data-theme="light"] .f-chip { background: #f1f5f9; border-color: rgba(15, 23, 42, 0.08); color: #64748b; }
.f-chip .fc { font-style: normal; font-size: 10px; display: none; }
.f-chip.picked {
  border-color: color-mix(in srgb, var(--accent) 75%, #bae6fd);
  color: #ffffff;
  background: color-mix(in srgb, var(--accent) 32%, rgba(15, 23, 42, 0.7));
  box-shadow: 0 0 16px color-mix(in srgb, var(--accent) 42%, transparent);
}
.f-chip.picked .fc { display: inline; }
`,
    js: `
const bmAura = document.getElementById('bmAura');
const bmMain = document.getElementById('bmMain');
const bmSvg = document.getElementById('bmSvg');
const folders = document.getElementById('folders');
const chips = Array.from(document.querySelectorAll('.f-chip'));

let params = Object.assign({}, FORMA.params);
const fanS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 260, damping: 24 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  fanS.stiffness = Number(params.stiffness) || 260;
});

const idle = FORMA.createIdleController(stage, 3000);
let open = false;
let picked = 'Optics';
let lastPhase = -1;

function setState(isOpen, folderName) {
  open = isOpen;
  picked = folderName;
  bmMain.classList.toggle('saved', true);
  bmSvg.setAttribute('fill', 'currentColor');
  bmAura.style.opacity = isOpen ? (picked ? '1' : '0.68') : '0.42';
  chips.forEach((c) => c.classList.toggle('picked', c.dataset.f === picked));
  fanS.set(isOpen ? 1 : 0);
}

bmMain.addEventListener('click', (e) => {
  e.stopPropagation();
  idle.markInput();
  setState(!open, open ? '' : 'Optics');
});

document.getElementById('bmShell').addEventListener('click', () => {
  idle.markInput();
  setState(!open, open ? '' : 'Optics');
});

chips.forEach((c) => {
  c.addEventListener('click', (e) => {
    e.stopPropagation();
    idle.markInput();
    if (c.dataset.f === picked && open) {
      setState(false, picked);
    } else {
      setState(true, c.dataset.f);
    }
  });
});

setState(false, 'Optics');
fanS.snap(0);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    // 5.8s cycle: 0..1.35s collapsed glowing blue orb (t=0.45), 1.35..4.85s expanded with Optics picked & lush aura (t=1.30, 2.15, 3.00), 4.85..5.8s collapsed
    const cyc = t % 5.8;
    const phase = (cyc >= 1.35 && cyc < 4.85) ? 1 : 0;
    if (phase !== lastPhase) {
      lastPhase = phase;
      if (phase === 0) setState(false, 'Optics');
      else setState(true, 'Optics');
    }
  }
  const v = FORMA.clamp(fanS.step(dt), 0, 1.04);
  folders.style.width = (v * 196).toFixed(1) + 'px';
  folders.style.marginLeft = (v * 8).toFixed(1) + 'px';
  folders.style.opacity = FORMA.clamp(v * 1.25, 0, 1).toFixed(3);
});
`,
  },
];

