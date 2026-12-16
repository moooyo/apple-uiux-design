import type { ComponentItem } from '../../engine/types';

export const MOTION_GROUP_13: ComponentItem[] = [
  // 317. motion-share-access-pill
  {
    slug: 'motion-share-access-pill',
    section: 'motion',
    group: 'collab-saas',
    titleZh: '权限链接公开切换条',
    titleEn: 'Share Access Permission Pill',
    summaryZh: 'Restricted 与 Anyone with link 权限平滑切换，联动发光地球图标、弹簧开关与一键复制链接反馈。',
    summaryEn: 'Clean permission pill morphing between Restricted and Anyone with link with glowing globe badge, spring toggle and Copy confirmation.',
    tags: ['微交互', '弹簧动画', '胶囊'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 300, min: 160, max: 520, step: 20 },
      { key: 'accent', labelZh: '主题高亮色', labelEn: 'Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<canvas class="sap-fx" id="sapFx"></canvas>
<div class="sap-pill" id="sapPill">
  <div class="sap-sheen" id="sapSheen"></div>
  <button class="sap-main" id="sapMain" type="button" aria-label="Toggle link access">
    <div class="sap-badge" id="sapBadge">
      <span class="sap-halo-outer" id="sapHaloOuter"></span>
      <span class="sap-halo" id="sapHalo"></span>
      <span class="sap-ic sap-lock" id="sapLock">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2.5" fill="currentColor"/><path d="M8.5 11V7.5a3.5 3.5 0 0 1 7 0V11" fill="none"/><circle cx="12" cy="15.8" r="1.2" fill="#ffffff" stroke="none"/></svg>
      </span>
      <span class="sap-ic sap-globe" id="sapGlobe">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.2"/><path d="M2.8 12h18.4"/><path d="M12 2.8a14 14 0 0 1 3.7 9.2 14 14 0 0 1-3.7 9.2 14 14 0 0 1-3.7-9.2 14 14 0 0 1 3.7-9.2z"/></svg>
      </span>
    </div>
    <div class="sap-copy">
      <div class="sap-title-wrap">
        <span class="sap-title" id="titlePriv">Restricted</span>
        <span class="sap-title" id="titlePub">Anyone with link</span>
      </div>
      <div class="sap-sub-wrap">
        <span class="sap-sub" id="subPriv">Only invited</span>
        <span class="sap-sub sap-sub-pub" id="subPub">Can view</span>
      </div>
    </div>
    <div class="sap-switch" id="sapSwitch">
      <span class="sap-thumb" id="sapThumb"></span>
    </div>
  </button>
  <button class="sap-btn" id="sapCopyBtn" type="button">
    <span class="sap-btn-txt" id="sapCopyLbl">Copy</span>
  </button>
</div>
`,
    css: `
body { background: #f8f9fb; }
[data-theme="dark"] body, body[data-theme="dark"] { background: #050608; }
.sap-fx {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.sap-pill {
  position: relative;
  z-index: 1;
  width: min(468px, 90vw);
  height: 82px;
  padding: 0 16px;
  border-radius: 999px;
  background: linear-gradient(180deg, #ffffff 0%, #fcfdff 100%);
  border: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow: 0 14px 36px rgba(15, 23, 42, 0.07), 0 3px 10px rgba(15, 23, 42, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.9);
  display: flex;
  align-items: center;
  gap: 12px;
  overflow: hidden;
  transition: box-shadow 260ms ease, border-color 260ms ease, transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
}
.sap-pill.is-hover {
  transform: translateY(-2px);
  box-shadow: 0 20px 44px rgba(37, 99, 235, 0.12), 0 4px 12px rgba(15, 23, 42, 0.05);
}
.sap-pill.is-pub {
  border-color: color-mix(in srgb, var(--accent) 26%, rgba(15, 23, 42, 0.06));
  box-shadow: 0 16px 40px color-mix(in srgb, var(--accent) 14%, rgba(15, 23, 42, 0.05)), 0 2px 8px rgba(15, 23, 42, 0.04);
}
[data-theme="dark"] .sap-pill {
  background: linear-gradient(180deg, #161b26 0%, #10141d 100%);
  border-color: rgba(255, 255, 255, 0.11);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6);
}
.sap-sheen {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0;
  background: radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--accent) 11%, transparent), transparent 68%);
  transition: opacity 220ms ease;
}
.sap-pill.is-hover .sap-sheen { opacity: 1; }
.sap-main {
  position: relative;
  z-index: 1;
  flex: 1;
  min-width: 0;
  height: 100%;
  border: 0;
  background: transparent;
  padding: 0;
  display: flex;
  align-items: center;
  gap: 15px;
  cursor: pointer;
  text-align: left;
}
.sap-badge {
  position: relative;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  flex-shrink: 0;
  background: #f1f5f9;
  border: 1px solid rgba(15, 23, 42, 0.06);
  display: grid;
  place-items: center;
  transition: background-color 260ms ease, border-color 260ms ease;
}
.sap-pill.is-pub .sap-badge {
  background: color-mix(in srgb, var(--accent) 12%, #ffffff);
  border-color: color-mix(in srgb, var(--accent) 32%, transparent);
}
[data-theme="dark"] .sap-badge { background: rgba(255, 255, 255, 0.07); border-color: rgba(255, 255, 255, 0.11); }
.sap-halo-outer {
  position: absolute;
  inset: -11px;
  border-radius: 50%;
  border: 1px solid color-mix(in srgb, var(--accent) 20%, transparent);
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 12%, transparent) 0%, transparent 72%);
  pointer-events: none;
  opacity: 0;
  will-change: transform, opacity;
}
.sap-halo {
  position: absolute;
  inset: -5px;
  border-radius: 50%;
  border: 1.5px solid color-mix(in srgb, var(--accent) 36%, transparent);
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 18%, transparent) 0%, transparent 72%);
  pointer-events: none;
  opacity: 0;
  will-change: transform, opacity;
}
.sap-ic {
  position: absolute;
  display: grid;
  place-items: center;
  will-change: transform, opacity;
}
.sap-lock { color: #0f172a; }
[data-theme="dark"] .sap-lock { color: #e2e8f0; }
.sap-globe { color: var(--accent); opacity: 0; }
.sap-copy {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.sap-title-wrap {
  position: relative;
  height: 22px;
  overflow: hidden;
}
.sap-title {
  position: absolute;
  left: 0;
  top: 0;
  font-size: 15.5px;
  font-weight: 680;
  letter-spacing: -0.02em;
  color: #0f172a;
  white-space: nowrap;
  will-change: transform, opacity;
}
[data-theme="dark"] .sap-title { color: #f8fafc; }
.sap-sub-wrap {
  position: relative;
  height: 17px;
  overflow: hidden;
}
.sap-sub {
  position: absolute;
  left: 0;
  top: 0;
  font-size: 12.5px;
  font-weight: 520;
  color: #94a3b8;
  white-space: nowrap;
  will-change: transform, opacity;
}
.sap-sub-pub { color: var(--accent); font-weight: 600; }
.sap-switch {
  position: relative;
  width: 52px;
  height: 30px;
  border-radius: 999px;
  background: #cbd5e1;
  flex-shrink: 0;
  padding: 3px;
  box-shadow: inset 0 1px 3px rgba(15, 23, 42, 0.14);
  transition: background-color 240ms ease, box-shadow 240ms ease, transform 200ms ease;
}
.sap-pill.is-hover .sap-switch { transform: scale(1.04); }
.sap-pill.is-pub .sap-switch {
  background: linear-gradient(180deg, #3b82f6 0%, var(--accent) 100%);
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.12), 0 4px 16px color-mix(in srgb, var(--accent) 36%, transparent);
}
[data-theme="dark"] .sap-switch { background: rgba(255, 255, 255, 0.18); }
.sap-thumb {
  display: block;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 2px 7px rgba(15, 23, 42, 0.24);
  will-change: transform;
}
.sap-btn {
  position: relative;
  z-index: 1;
  height: 42px;
  min-width: 78px;
  padding: 0 18px;
  border-radius: 999px;
  border: 1px solid rgba(15, 23, 42, 0.09);
  background: #f8fafc;
  color: #64748b;
  font-size: 13.5px;
  font-weight: 620;
  cursor: pointer;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  will-change: transform;
  transition: background-color 220ms ease, color 220ms ease, border-color 220ms ease, box-shadow 220ms ease;
}
.sap-pill.is-pub .sap-btn {
  background: color-mix(in srgb, var(--accent) 9%, #ffffff);
  border-color: color-mix(in srgb, var(--accent) 32%, transparent);
  color: var(--accent);
  box-shadow: 0 4px 12px color-mix(in srgb, var(--accent) 12%, transparent);
}
.sap-btn:hover {
  border-color: color-mix(in srgb, var(--accent) 44%, transparent);
  color: var(--accent);
}
.sap-btn.is-copied {
  background: var(--accent) !important;
  border-color: var(--accent) !important;
  color: #ffffff !important;
  box-shadow: 0 8px 20px color-mix(in srgb, var(--accent) 38%, transparent);
}
[data-theme="dark"] .sap-btn { background: rgba(255, 255, 255, 0.08); color: #cbd5e1; border-color: rgba(255, 255, 255, 0.12); }
`,
    js: `
const fxCanvas = document.getElementById('sapFx');
const fxCtx = fxCanvas.getContext('2d');
const pill = document.getElementById('sapPill');
const sheen = document.getElementById('sapSheen');
const mainBtn = document.getElementById('sapMain');
const badgeEl = document.getElementById('sapBadge');
const haloOuter = document.getElementById('sapHaloOuter');
const halo = document.getElementById('sapHalo');
const lockIc = document.getElementById('sapLock');
const globeIc = document.getElementById('sapGlobe');
const titlePriv = document.getElementById('titlePriv');
const titlePub = document.getElementById('titlePub');
const subPriv = document.getElementById('subPriv');
const subPub = document.getElementById('subPub');
const thumb = document.getElementById('sapThumb');
const copyBtn = document.getElementById('sapCopyBtn');
const copyLbl = document.getElementById('sapCopyLbl');

let params = Object.assign({}, FORMA.params);
const pubS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 300, damping: 24 });
const copyS = new FORMA.Spring(1, { stiffness: 380, damping: 18 });
const hoverS = new FORMA.Spring(0, { stiffness: 240, damping: 22 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  pubS.stiffness = Number(params.stiffness) || 300;
});

const idle = FORMA.createIdleController(stage, 2800);
let isPublic = false;
let copiedTimer = 0;
let lastPhase = -1;
const ripples = [];
const sparks = [];

function spawnRipple(x, y, maxR) {
  ripples.push({ x, y, r: 16, maxR, a: 0.5 });
}
function spawnSparks(x, y, count) {
  for (let i = 0; i < count; i++) {
    const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const spd = 45 + Math.random() * 75;
    sparks.push({ x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 12, life: 1, r: 1.8 + Math.random() * 1.8 });
  }
}

function setPublic(val) {
  isPublic = val;
  pubS.set(isPublic ? 1 : 0);
  pill.classList.toggle('is-pub', isPublic);
  if (isPublic) {
    const br = badgeEl.getBoundingClientRect();
    spawnRipple(br.left + br.width * 0.5, br.top + br.height * 0.5, 86);
  }
}

function triggerCopy() {
  copiedTimer = 1.15;
  copyBtn.classList.add('is-copied');
  copyLbl.textContent = 'Copied ✓';
  copyS.impulse(2.8);
  const cr = copyBtn.getBoundingClientRect();
  spawnRipple(cr.left + cr.width * 0.5, cr.top + cr.height * 0.5, 72);
  spawnSparks(cr.left + cr.width * 0.5, cr.top + cr.height * 0.5, 10);
}

pill.addEventListener('pointerenter', () => {
  pill.classList.add('is-hover');
  hoverS.set(1);
});
pill.addEventListener('pointermove', (e) => {
  const r = pill.getBoundingClientRect();
  sheen.style.setProperty('--mx', (e.clientX - r.left).toFixed(1) + 'px');
  sheen.style.setProperty('--my', (e.clientY - r.top).toFixed(1) + 'px');
});
pill.addEventListener('pointerleave', () => {
  pill.classList.remove('is-hover');
  hoverS.set(0);
});

let sapDownX = 0;
let sapDownY = 0;
mainBtn.addEventListener('pointerdown', (e) => { sapDownX = e.clientX; sapDownY = e.clientY; });
mainBtn.addEventListener('click', (e) => {
  if (Math.hypot(e.clientX - sapDownX, e.clientY - sapDownY) > 14) return;
  idle.markInput();
  setPublic(!isPublic);
});

copyBtn.addEventListener('click', () => {
  idle.markInput();
  if (!isPublic) setPublic(true);
  triggerCopy();
});

setPublic(false);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cw = Math.max(1, Math.round(fxCanvas.clientWidth * dpr));
  const ch = Math.max(1, Math.round(fxCanvas.clientHeight * dpr));
  if (fxCanvas.width !== cw || fxCanvas.height !== ch) { fxCanvas.width = cw; fxCanvas.height = ch; }
  fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  fxCtx.clearRect(0, 0, fxCanvas.clientWidth, fxCanvas.clientHeight);

  if (idle.idle) {
    const cyc = t % 5.0;
    const phase = cyc < 1.15 ? 0 : cyc < 3.85 ? 1 : 2;
    if (phase !== lastPhase) {
      lastPhase = phase;
      if (phase === 0) setPublic(false);
      else if (phase === 1) setPublic(true);
      else triggerCopy();
    }
  }
  if (copiedTimer > 0) {
    copiedTimer -= dt;
    if (copiedTimer <= 0) {
      copyBtn.classList.remove('is-copied');
      copyLbl.textContent = 'Copy';
    }
  }

  const p = FORMA.clamp(pubS.step(dt), 0, 1.08);
  const pc = FORMA.clamp(p, 0, 1);
  const hv = FORMA.clamp(hoverS.step(dt), 0, 1);

  const pr = pill.getBoundingClientRect();
  const accentHex = params.accent || '#2563eb';
  const auraAlpha = pc * 0.055 + hv * 0.035;
  if (auraAlpha > 0.003 && pr.width > 0) {
    const cx = pr.left + pr.width * 0.5;
    const cy = pr.top + pr.height * 0.5;
    const rx = pr.width * 0.65;
    const ry = pr.height * 1.45;
    fxCtx.save();
    fxCtx.translate(cx, cy);
    fxCtx.scale(rx / ry, 1);
    const g = fxCtx.createRadialGradient(0, 0, 8, 0, 0, ry);
    g.addColorStop(0, 'rgba(37, 99, 235, ' + auraAlpha.toFixed(3) + ')');
    g.addColorStop(0.55, 'rgba(37, 99, 235, ' + (auraAlpha * 0.35).toFixed(3) + ')');
    g.addColorStop(1, 'rgba(37, 99, 235, 0)');
    fxCtx.fillStyle = g;
    fxCtx.beginPath();
    fxCtx.arc(0, 0, ry, 0, Math.PI * 2);
    fxCtx.fill();
    fxCtx.restore();
  }

  for (let i = ripples.length - 1; i >= 0; i--) {
    const rp = ripples[i];
    rp.r += (rp.maxR - rp.r) * Math.min(1, dt * 6.5);
    rp.a -= dt * 0.9;
    if (rp.a <= 0.01) { ripples.splice(i, 1); continue; }
    fxCtx.save();
    fxCtx.strokeStyle = accentHex;
    fxCtx.globalAlpha = rp.a * 0.45;
    fxCtx.lineWidth = 1.6;
    fxCtx.beginPath();
    fxCtx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
    fxCtx.stroke();
    fxCtx.restore();
  }
  for (let i = sparks.length - 1; i >= 0; i--) {
    const sp = sparks[i];
    sp.x += sp.vx * dt;
    sp.y += sp.vy * dt;
    sp.vx *= 0.95;
    sp.vy *= 0.95;
    sp.life -= dt * 1.9;
    if (sp.life <= 0) { sparks.splice(i, 1); continue; }
    fxCtx.save();
    fxCtx.fillStyle = accentHex;
    fxCtx.globalAlpha = sp.life * 0.85;
    fxCtx.beginPath();
    fxCtx.arc(sp.x, sp.y, sp.r * sp.life, 0, Math.PI * 2);
    fxCtx.fill();
    fxCtx.restore();
  }

  thumb.style.transform = 'translateX(' + (p * 22).toFixed(2) + 'px)';

  const outOp = FORMA.clamp(1 - pc * 1.9, 0, 1);
  const inOp = FORMA.clamp((pc - 0.25) * 1.7, 0, 1);

  lockIc.style.opacity = outOp.toFixed(3);
  lockIc.style.transform = 'scale(' + (1 - pc * 0.35).toFixed(3) + ') rotate(' + (-pc * 22).toFixed(1) + 'deg)';
  globeIc.style.opacity = inOp.toFixed(3);
  globeIc.style.transform = 'scale(' + (0.65 + pc * 0.35 + hv * 0.06).toFixed(3) + ') rotate(' + ((1 - pc) * 28 + Math.sin(t * 2.2) * 5 * pc).toFixed(1) + 'deg)';

  const haloBreath = 1 + 0.09 * Math.sin(t * 3.6);
  halo.style.opacity = (pc * (0.58 + 0.24 * Math.sin(t * 3.6) + hv * 0.16)).toFixed(3);
  halo.style.transform = 'scale(' + (0.88 + 0.12 * pc * haloBreath).toFixed(3) + ')';
  haloOuter.style.opacity = (pc * (0.34 + 0.2 * Math.sin(t * 3.6 - 0.8) + hv * 0.15)).toFixed(3);
  haloOuter.style.transform = 'scale(' + (0.86 + 0.16 * pc * haloBreath).toFixed(3) + ')';

  titlePriv.style.opacity = outOp.toFixed(3);
  titlePriv.style.transform = 'translateY(' + (-pc * 22).toFixed(2) + 'px)';
  titlePub.style.opacity = inOp.toFixed(3);
  titlePub.style.transform = 'translateY(' + ((1 - pc) * 22).toFixed(2) + 'px)';

  subPriv.style.opacity = outOp.toFixed(3);
  subPriv.style.transform = 'translateY(' + (-pc * 18).toFixed(2) + 'px)';
  subPub.style.opacity = inOp.toFixed(3);
  subPub.style.transform = 'translateY(' + ((1 - pc) * 18).toFixed(2) + 'px)';

  const cs = copyS.step(dt);
  copyBtn.style.transform = 'scale(' + cs.toFixed(4) + ')';
});
`,
  },

  // 318. motion-live-huddle-bar
  {
    slug: 'motion-live-huddle-bar',
    section: 'motion',
    group: 'collab-saas',
    titleZh: '实时语音会议控制条',
    titleEn: 'Live Voice Huddle Bar',
    summaryZh: '深邃暗黑音频胶囊呈现发言人蓝宝石光环波纹、实时计时器、静音切换与挂断控制。',
    summaryEn: 'Sleek dark obsidian huddle capsule with glowing sapphire speaker halo rings, live timer, mute slash toggle and leave control.',
    tags: ['暗黑质感', '暗色模式', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'voiceEnergy', labelZh: '光环脉冲强度', labelEn: 'Halo Energy', type: 'range', defaultValue: 1.0, min: 0.4, max: 1.8, step: 0.1 },
      { key: 'accent', labelZh: '发言光环色', labelEn: 'Halo Color', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<canvas class="hud-canvas" id="hudCanvas"></canvas>
<div class="hud-wrap" id="hudWrap">
  <div class="hud-bar" id="hudBar">
    <div class="hud-sheen" id="hudSheen"></div>
    <div class="hud-avatars">
      <button class="hud-av-btn" data-i="0" type="button" aria-label="Speaker VN">
        <span class="hud-ring hud-ring-outer" id="ringOut0"></span>
        <span class="hud-ring hud-ring-inner" id="ringIn0"></span>
        <span class="hud-av" id="av0">VN</span>
      </button>
      <button class="hud-av-btn" data-i="1" type="button" aria-label="Speaker AK">
        <span class="hud-ring hud-ring-outer" id="ringOut1"></span>
        <span class="hud-ring hud-ring-inner" id="ringIn1"></span>
        <span class="hud-av" id="av1">AK</span>
      </button>
    </div>
    <span class="hud-sep"></span>
    <div class="hud-time">
      <span class="hud-dot" id="hudDot"></span>
      <span class="hud-clock mono" id="hudClock">04:18</span>
    </div>
    <span class="hud-sep"></span>
    <div class="hud-actions">
      <button class="hud-ctrl" id="muteBtn" type="button" aria-label="Toggle Mute">
        <svg id="micSvg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 2.5a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0v-6a3 3 0 0 0-3-3Z"/>
          <path d="M18.5 10.5v1a6.5 6.5 0 0 1-13 0v-1"/>
          <line x1="12" y1="18" x2="12" y2="21.5"/>
        </svg>
        <span class="hud-slash" id="micSlash"></span>
      </button>
      <button class="hud-ctrl hud-leave" id="leaveBtn" type="button" aria-label="Leave Huddle">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M4.2 14.5c4.6-3.9 11-3.9 15.6 0"/>
          <path d="M4.2 14.5l1.7 2.2a1.5 1.5 0 0 0 2.1.3l1.3-.9"/>
          <path d="M19.8 14.5l-1.7 2.2a1.5 1.5 0 0 1-2.1.3l-1.3-.9"/>
        </svg>
      </button>
    </div>
  </div>
</div>
`,
    css: `
body { background: #040507; }
.hud-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.hud-wrap {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
}
.hud-bar {
  position: relative;
  display: flex;
  align-items: center;
  gap: 18px;
  height: 76px;
  padding: 0 18px;
  border-radius: 999px;
  background: linear-gradient(180deg, #171d2a 0%, #0c1018 100%);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 26px 68px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.14);
  overflow: visible;
  transition: border-color 220ms ease, transform 220ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms ease;
}
.hud-bar.is-hover {
  transform: translateY(-2px);
  border-color: rgba(96, 165, 250, 0.34);
  box-shadow: 0 30px 76px rgba(0, 0, 0, 0.78), 0 0 36px rgba(59, 130, 246, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.22);
}
.hud-sheen {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  opacity: 0;
  background: radial-gradient(220px circle at var(--mx, 50%) var(--my, 50%), rgba(147, 197, 253, 0.16), transparent 68%);
  transition: opacity 220ms ease;
}
.hud-bar.is-hover .hud-sheen { opacity: 1; }
.hud-sep {
  width: 1px;
  height: 28px;
  background: linear-gradient(180deg, transparent, rgba(255, 255, 255, 0.12), transparent);
}
.hud-avatars {
  display: flex;
  align-items: center;
  gap: 12px;
}
.hud-av-btn {
  position: relative;
  width: 48px;
  height: 48px;
  border: 0;
  padding: 0;
  background: transparent;
  cursor: pointer;
  display: grid;
  place-items: center;
}
.hud-ring {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  opacity: 0;
  will-change: transform, opacity;
}
.hud-ring-outer {
  inset: -9px;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 48%, transparent) 38%, transparent 74%);
  filter: blur(6px);
}
.hud-ring-inner {
  inset: -2px;
  border: 1.8px solid color-mix(in srgb, var(--accent) 88%, #93c5fd);
  box-shadow: 0 0 16px color-mix(in srgb, var(--accent) 56%, transparent), inset 0 0 10px color-mix(in srgb, var(--accent) 28%, transparent);
}
.hud-av {
  position: relative;
  z-index: 1;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: linear-gradient(180deg, #252e40 0%, #151b27 100%);
  border: 1px solid rgba(255, 255, 255, 0.16);
  color: #cbd5e1;
  font-size: 13px;
  font-weight: 680;
  letter-spacing: 0.03em;
  display: grid;
  place-items: center;
  transition: border-color 220ms ease, background 220ms ease, color 220ms ease, transform 200ms ease;
}
.hud-av-btn:hover .hud-av { transform: scale(1.06); }
.hud-av.speaking {
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 36%, #1e293b) 0%, #121a2a 100%);
  border-color: color-mix(in srgb, var(--accent) 85%, #ffffff);
  color: #ffffff;
}
.hud-time {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 6px;
}
.hud-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #60a5fa;
  box-shadow: 0 0 12px #60a5fa;
  will-change: opacity, transform;
}
.hud-clock {
  font-size: 15.5px;
  font-weight: 620;
  letter-spacing: 0.06em;
  color: #f1f5f9;
  font-variant-numeric: tabular-nums;
}
.hud-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}
.hud-ctrl {
  position: relative;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.11);
  background: rgba(255, 255, 255, 0.07);
  color: #e2e8f0;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: background-color 200ms ease, border-color 200ms ease, color 200ms ease, transform 160ms ease, box-shadow 200ms ease;
}
.hud-ctrl:hover { background: rgba(255, 255, 255, 0.15); color: #ffffff; border-color: rgba(255, 255, 255, 0.24); transform: scale(1.06); }
.hud-ctrl:active { transform: scale(0.93); }
.hud-ctrl.muted {
  background: color-mix(in srgb, var(--accent) 22%, rgba(15, 23, 42, 0.78));
  border-color: color-mix(in srgb, var(--accent) 60%, transparent);
  color: #93c5fd;
  box-shadow: 0 0 18px color-mix(in srgb, var(--accent) 26%, transparent);
}
.hud-slash {
  position: absolute;
  width: 24px;
  height: 2px;
  border-radius: 99px;
  background: #60a5fa;
  box-shadow: 0 0 10px rgba(96, 165, 250, 0.9);
  transform: rotate(-45deg) scaleX(0);
  opacity: 0;
  transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease;
}
.hud-ctrl.muted .hud-slash {
  transform: rotate(-45deg) scaleX(1);
  opacity: 1;
}
.hud-leave.is-left {
  background: rgba(239, 68, 68, 0.24);
  border-color: rgba(239, 68, 68, 0.56);
  color: #fca5a5;
}
`,
    js: `
const canvas = document.getElementById('hudCanvas');
const ctx = canvas.getContext('2d');
const hudBar = document.getElementById('hudBar');
const hudSheen = document.getElementById('hudSheen');
const ringOut = [document.getElementById('ringOut0'), document.getElementById('ringOut1')];
const ringIn = [document.getElementById('ringIn0'), document.getElementById('ringIn1')];
const avs = [document.getElementById('av0'), document.getElementById('av1')];
const avBtns = Array.from(document.querySelectorAll('.hud-av-btn'));
const hudDot = document.getElementById('hudDot');
const hudClock = document.getElementById('hudClock');
const muteBtn = document.getElementById('muteBtn');
const leaveBtn = document.getElementById('leaveBtn');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

const idle = FORMA.createIdleController(stage, 2800);
const speakS = [new FORMA.Spring(1, { stiffness: 220, damping: 22 }), new FORMA.Spring(0, { stiffness: 220, damping: 22 })];
const glowX = new FORMA.Spring(0, { stiffness: 160, damping: 22 });
const hoverS = new FORMA.Spring(0, { stiffness: 220, damping: 22 });
let activeIdx = 0;
let muted = false;
let left = false;

function setMuted(m) {
  muted = m;
  muteBtn.classList.toggle('muted', muted);
}

hudBar.addEventListener('pointerenter', () => {
  hudBar.classList.add('is-hover');
  hoverS.set(1);
});
hudBar.addEventListener('pointermove', (e) => {
  const r = hudBar.getBoundingClientRect();
  hudSheen.style.setProperty('--mx', (e.clientX - r.left).toFixed(1) + 'px');
  hudSheen.style.setProperty('--my', (e.clientY - r.top).toFixed(1) + 'px');
});
hudBar.addEventListener('pointerleave', () => {
  hudBar.classList.remove('is-hover');
  hoverS.set(0);
});

avBtns.forEach((b) => {
  b.addEventListener('click', (e) => {
    e.stopPropagation();
    idle.markInput();
    activeIdx = Number(b.dataset.i);
  });
});

muteBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  idle.markInput();
  setMuted(!muted);
});

leaveBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  idle.markInput();
  left = !left;
  leaveBtn.classList.toggle('is-left', left);
});

hudBar.addEventListener('click', () => {
  idle.markInput();
  activeIdx = 1 - activeIdx;
});

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const energy = Number(params.voiceEnergy) || 1.0;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cw = Math.max(1, Math.round(canvas.clientWidth * dpr));
  const ch = Math.max(1, Math.round(canvas.clientHeight * dpr));
  if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);

  if (idle.idle) {
    const cyc = t % 4.4;
    activeIdx = cyc < 2.1 ? 0 : 1;
    const autoMute = cyc >= 2.8;
    if (autoMute !== muted) setMuted(autoMute);
  }

  const totalSec = 258 + Math.floor(t);
  const mm = String(Math.floor(totalSec / 60)).padStart(2, '0');
  const ss = String(totalSec % 60).padStart(2, '0');
  hudClock.textContent = mm + ':' + ss;

  const hv = FORMA.clamp(hoverS.step(dt), 0, 1);
  const dotPulse = left ? 0.25 : 0.55 + 0.45 * Math.sin(t * 4.5);
  hudDot.style.opacity = dotPulse.toFixed(3);
  hudDot.style.transform = 'scale(' + (0.88 + 0.24 * dotPulse).toFixed(3) + ')';

  const activeAvRect = avBtns[activeIdx].getBoundingClientRect();
  if (activeAvRect.width > 0) {
    const targetX = activeAvRect.left + activeAvRect.width * 0.5;
    if (glowX.value === 0) glowX.value = targetX;
    glowX.set(targetX);
    const gx = glowX.step(dt);
    const gy = activeAvRect.top + activeAvRect.height * 0.5;

    if (!left) {
      const voiceWave = 0.5 + 0.5 * Math.sin(t * 5.8) * Math.cos(t * 2.3);
      const rad = (76 + voiceWave * 28 * energy + hv * 16);
      const g = ctx.createRadialGradient(gx, gy, 8, gx, gy, rad);
      g.addColorStop(0, 'rgba(59, 130, 246, ' + (0.34 + 0.14 * voiceWave + hv * 0.1).toFixed(3) + ')');
      g.addColorStop(0.55, 'rgba(37, 99, 235, ' + (0.12 + 0.06 * voiceWave).toFixed(3) + ')');
      g.addColorStop(1, 'rgba(37, 99, 235, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(gx, gy, rad, 0, Math.PI * 2);
      ctx.fill();

      for (let k = 0; k < 2; k++) {
        const phase = (t * 0.85 + k * 0.5) % 1;
        const rr = 22 + phase * (38 * energy + hv * 10);
        const aa = (1 - phase) * (0.48 + hv * 0.18);
        ctx.strokeStyle = 'rgba(96, 165, 250, ' + aa.toFixed(3) + ')';
        ctx.lineWidth = 1.6 * (1 - phase * 0.5);
        ctx.beginPath();
        ctx.arc(gx, gy, rr, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  }

  [0, 1].forEach((i) => {
    const isSpeaking = !left && i === activeIdx;
    speakS[i].set(isSpeaking ? 1 : 0);
    const lv = FORMA.clamp(speakS[i].step(dt), 0, 1);
    avs[i].classList.toggle('speaking', lv > 0.45);

    const wave = 0.5 + 0.5 * Math.sin(t * 6.0 + i * 1.4);
    const outerScale = 1 + (0.12 + 0.18 * wave * energy + hv * 0.06) * lv;
    const innerScale = 1 + (0.04 + 0.07 * wave * energy) * lv;

    ringOut[i].style.opacity = (lv * (0.38 + 0.56 * wave)).toFixed(3);
    ringOut[i].style.transform = 'scale(' + outerScale.toFixed(3) + ')';
    ringIn[i].style.opacity = (lv * 0.96).toFixed(3);
    ringIn[i].style.transform = 'scale(' + innerScale.toFixed(3) + ')';
  });
});
`,
  },

  // 319. motion-thread-reply-pill
  {
    slug: 'motion-thread-reply-pill',
    section: 'motion',
    group: 'collab-saas',
    titleZh: '话题回复折叠聚合条',
    titleEn: 'Collapsed Thread Reply Pill',
    summaryZh: '精炼白色回复聚合胶囊点击平滑展开带圆角分支连接线的内联话题预览卡片。',
    summaryEn: 'Crisp white 6 replies pill smoothly unfolding an inline threaded preview with curved tree connector lines.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '展开弹力', labelEn: 'Expand Spring', type: 'range', defaultValue: 260, min: 150, max: 440, step: 20 },
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<canvas class="trp-fx" id="trpFx"></canvas>
<div class="trp-card" id="trpCard">
  <button class="trp-head" id="trpHead" type="button">
    <span class="trp-stack">
      <i class="trp-av trp-av1">K</i>
      <i class="trp-av trp-av2">A</i>
      <i class="trp-av trp-av3">5</i>
    </span>
    <span class="trp-count">6 replies</span>
    <span class="trp-dot">·</span>
    <span class="trp-ago">2m ago</span>
    <span class="trp-chev-wrap">
      <svg class="trp-chev" id="trpChev" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
    </span>
  </button>
  <div class="trp-body" id="trpBody">
    <div class="trp-inner" id="trpInner">
      <svg class="trp-tree" width="28" height="118" viewBox="0 0 28 118" fill="none">
        <path id="treeStem1" d="M12 0 V28 Q12 36 20 36 H26" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
        <circle id="treeDot1" cx="25.5" cy="36" r="2.2" fill="currentColor"/>
        <path id="treeStem2" d="M12 24 V82 Q12 90 20 90 H26" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
        <circle id="treeDot2" cx="25.5" cy="90" r="2.2" fill="currentColor"/>
      </svg>
      <div class="trp-rows">
        <div class="trp-row" id="trpRow0">
          <span class="trp-mini trp-m1">K</span>
          <div class="trp-txt">
            <div class="trp-meta"><b>Kai</b><span>4m</span></div>
            <p>Updated the spring curve to 60fps.</p>
          </div>
        </div>
        <div class="trp-row" id="trpRow1">
          <span class="trp-mini trp-m2">A</span>
          <div class="trp-txt">
            <div class="trp-meta"><b>Alex</b><span>2m</span></div>
            <p>Shipping the final tokens now.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
`,
    css: `
body { background: #ffffff; }
[data-theme="dark"] body, body[data-theme="dark"] { background: #050608; }
.trp-fx {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.trp-card {
  position: relative;
  z-index: 1;
  width: min(426px, 90vw);
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 22px;
  padding: 6px;
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.06), 0 2px 8px rgba(15, 23, 42, 0.03);
  transition: border-color 240ms ease, box-shadow 240ms ease, transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
}
.trp-card.is-open {
  border-color: color-mix(in srgb, var(--accent) 24%, rgba(15, 23, 42, 0.07));
  box-shadow: 0 18px 42px color-mix(in srgb, var(--accent) 12%, rgba(15, 23, 42, 0.06)), 0 2px 8px rgba(15, 23, 42, 0.04);
}
[data-theme="dark"] .trp-card {
  background: #141821;
  border-color: rgba(255, 255, 255, 0.1);
  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.55);
}
.trp-head {
  width: 100%;
  height: 48px;
  padding: 0 12px;
  border: 0;
  border-radius: 16px;
  background: transparent;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  text-align: left;
  transition: background-color 180ms ease;
}
.trp-head:hover { background: rgba(37, 99, 235, 0.045); }
.trp-stack { display: flex; align-items: center; margin-right: 3px; }
.trp-av {
  width: 25px;
  height: 25px;
  border-radius: 50%;
  font-style: normal;
  font-size: 10px;
  font-weight: 700;
  color: #ffffff;
  display: grid;
  place-items: center;
  border: 2px solid #ffffff;
  margin-left: -7px;
  transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
}
.trp-card.is-open .trp-av2 { transform: translateX(2px); }
.trp-card.is-open .trp-av3 { transform: translateX(4px); }
[data-theme="dark"] .trp-av { border-color: #141821; }
.trp-av:first-child { margin-left: 0; }
.trp-av1 { background: #0f172a; }
.trp-av2 { background: #2563eb; }
.trp-av3 { background: #e2e8f0; color: #334155; }
.trp-count { font-size: 14px; font-weight: 680; color: var(--accent); letter-spacing: -0.015em; }
.trp-dot { color: #cbd5e1; font-weight: 700; }
.trp-ago { font-size: 12.5px; color: #94a3b8; margin-right: auto; }
.trp-chev-wrap {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: var(--accent);
}
.trp-chev { will-change: transform; }
.trp-body {
  overflow: hidden;
  height: 0;
  opacity: 0;
  will-change: height, opacity;
}
.trp-inner {
  position: relative;
  display: flex;
  padding: 4px 10px 10px 10px;
}
.trp-tree {
  flex-shrink: 0;
  color: color-mix(in srgb, var(--accent) 52%, #93c5fd);
  margin-top: -2px;
}
.trp-rows {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.trp-row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 9px 11px;
  border-radius: 13px;
  border: 1px solid transparent;
  transition: background-color 220ms ease, border-color 220ms ease;
  will-change: transform, opacity;
}
.trp-row:hover, .trp-row.is-hi {
  background: color-mix(in srgb, var(--accent) 8%, #f8fafc);
  border-color: color-mix(in srgb, var(--accent) 18%, transparent);
}
[data-theme="dark"] .trp-row:hover, [data-theme="dark"] .trp-row.is-hi { background: color-mix(in srgb, var(--accent) 16%, rgba(255,255,255,0.02)); }
.trp-mini {
  width: 25px;
  height: 25px;
  border-radius: 50%;
  flex-shrink: 0;
  margin-top: 1px;
  font-size: 10.5px;
  font-weight: 700;
  color: #ffffff;
  display: grid;
  place-items: center;
}
.trp-m1 { background: #0f172a; }
.trp-m2 { background: var(--accent); }
.trp-txt { min-width: 0; }
.trp-meta { display: flex; align-items: baseline; gap: 6px; }
.trp-meta b { font-size: 13px; font-weight: 660; color: #0f172a; }
[data-theme="dark"] .trp-meta b { color: #f8fafc; }
.trp-meta span { font-size: 11px; color: #94a3b8; }
.trp-txt p {
  margin: 2px 0 0;
  font-size: 12.5px;
  line-height: 1.42;
  color: #475569;
}
[data-theme="dark"] .trp-txt p { color: #94a3b8; }
`,
    js: `
const fxCanvas = document.getElementById('trpFx');
const fxCtx = fxCanvas.getContext('2d');
const card = document.getElementById('trpCard');
const head = document.getElementById('trpHead');
const body = document.getElementById('trpBody');
const inner = document.getElementById('trpInner');
const chev = document.getElementById('trpChev');
const row0 = document.getElementById('trpRow0');
const row1 = document.getElementById('trpRow1');
const stem1 = document.getElementById('treeStem1');
const stem2 = document.getElementById('treeStem2');
const dot1 = document.getElementById('treeDot1');
const dot2 = document.getElementById('treeDot2');

stem1.style.strokeDasharray = '62';
stem2.style.strokeDasharray = '96';

let params = Object.assign({}, FORMA.params);
const openS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 260, damping: 24 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  openS.stiffness = Number(params.stiffness) || 260;
});

const idle = FORMA.createIdleController(stage, 2800);
let expanded = false;
let pinnedOpen = false;
let lastCycle = -1;

function setExpanded(val) {
  expanded = val;
  openS.set(expanded ? 1 : 0);
  card.classList.toggle('is-open', expanded);
}

card.addEventListener('pointerenter', () => {
  idle.markInput();
  setExpanded(true);
});
card.addEventListener('pointerleave', () => {
  if (!pinnedOpen) setExpanded(false);
});
head.addEventListener('click', (e) => {
  e.stopPropagation();
  idle.markInput();
  pinnedOpen = !expanded;
  setExpanded(!expanded);
});
card.addEventListener('click', () => {
  idle.markInput();
  pinnedOpen = !expanded;
  setExpanded(!expanded);
});

setExpanded(false);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cw = Math.max(1, Math.round(fxCanvas.clientWidth * dpr));
  const ch = Math.max(1, Math.round(fxCanvas.clientHeight * dpr));
  if (fxCanvas.width !== cw || fxCanvas.height !== ch) { fxCanvas.width = cw; fxCanvas.height = ch; }
  fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  fxCtx.clearRect(0, 0, fxCanvas.clientWidth, fxCanvas.clientHeight);

  if (idle.idle) {
    const cyc = t % 4.8;
    const phase = cyc >= 0.9 && cyc < 4.05 ? 1 : 0;
    if (phase !== lastCycle) {
      lastCycle = phase;
      pinnedOpen = false;
      setExpanded(phase === 1);
    }
    row0.classList.toggle('is-hi', cyc >= 1.85 && cyc < 2.9);
    row1.classList.toggle('is-hi', cyc >= 2.9 && cyc < 3.9);
  } else {
    row0.classList.remove('is-hi');
    row1.classList.remove('is-hi');
  }

  const v = FORMA.clamp(openS.step(dt), 0, 1.04);
  const vc = FORMA.clamp(v, 0, 1);

  if (vc > 0.02) {
    const cr = card.getBoundingClientRect();
    const cx = cr.left + cr.width * 0.5;
    const cy = cr.top + cr.height * 0.52;
    const rx = cr.width * 0.64;
    const ry = cr.height * 0.85;
    fxCtx.save();
    fxCtx.translate(cx, cy);
    fxCtx.scale(rx / Math.max(1, ry), 1);
    const g = fxCtx.createRadialGradient(0, 0, 10, 0, 0, ry);
    g.addColorStop(0, 'rgba(37, 99, 235, ' + (vc * 0.045).toFixed(3) + ')');
    g.addColorStop(1, 'rgba(37, 99, 235, 0)');
    fxCtx.fillStyle = g;
    fxCtx.beginPath();
    fxCtx.arc(0, 0, ry, 0, Math.PI * 2);
    fxCtx.fill();
    fxCtx.restore();
  }

  const fullH = inner.offsetHeight || 132;
  body.style.height = Math.max(0, v * fullH).toFixed(1) + 'px';
  body.style.opacity = FORMA.clamp(v * 1.35, 0, 1).toFixed(3);
  chev.style.transform = 'rotate(' + (vc * 180).toFixed(1) + 'deg)';

  const p0 = FORMA.clamp(vc * 1.35, 0, 1);
  const p1 = FORMA.clamp((vc - 0.24) * 1.4, 0, 1);
  row0.style.opacity = p0.toFixed(3);
  row0.style.transform = 'translateY(' + ((1 - p0) * -8).toFixed(1) + 'px)';
  row1.style.opacity = p1.toFixed(3);
  row1.style.transform = 'translateY(' + ((1 - p1) * -10).toFixed(1) + 'px)';

  stem1.style.strokeDashoffset = (62 * (1 - p0)).toFixed(1);
  stem2.style.strokeDashoffset = (96 * (1 - p1)).toFixed(1);
  dot1.style.opacity = p0.toFixed(3);
  dot2.style.opacity = p1.toFixed(3);
});
`,
  },

  // 320. motion-emoji-quick-bar
  {
    slug: 'motion-emoji-quick-bar',
    section: 'motion',
    group: 'collab-saas',
    titleZh: '消息快捷操作悬浮栏',
    titleEn: 'Message Quick Action Bar',
    summaryZh: '暗黑悬浮快捷栏配备蓝宝石滑动高亮胶囊，联动消息卡片回复、置顶与转发状态反馈。',
    summaryEn: 'Dark floating quick-action bar with luminous sapphire sliding highlight pill above a crisp message card.',
    tags: ['暗黑质感', '暗色模式', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'stiffness', labelZh: '滑块刚度', labelEn: 'Glide Spring', type: 'range', defaultValue: 320, min: 160, max: 520, step: 20 },
      { key: 'accent', labelZh: '高亮胶囊色', labelEn: 'Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<canvas class="eqb-canvas" id="eqbCanvas"></canvas>
<div class="eqb-stage" id="eqbStage">
  <div class="eqb-bar" id="eqbBar">
    <div class="eqb-pill" id="eqbPill"></div>
    <button class="eqb-btn active" data-i="0" type="button" title="Reply">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/></svg>
    </button>
    <button class="eqb-btn" data-i="1" type="button" title="Pin">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4.5l4.5 4.5-3.2 3.2-.5 3.3-7.3-7.3 3.3-.5z"/><path d="M9.5 14.5L4.5 19.5"/></svg>
    </button>
    <button class="eqb-btn" data-i="2" type="button" title="Forward">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 14 20 9 15 4"/><path d="M4 20v-7a4 4 0 0 1 4-4h12"/></svg>
    </button>
    <button class="eqb-btn" data-i="3" type="button" title="More">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>
    </button>
  </div>
  <div class="eqb-card" id="eqbCard">
    <span class="eqb-pin-dot" id="eqbPinDot"></span>
    <div class="eqb-av">E</div>
    <div class="eqb-content">
      <div class="eqb-head">
        <span class="eqb-name">Elena</span>
        <span class="eqb-time mono">10:42</span>
      </div>
      <p class="eqb-msg">Final motion spec is ready for review.</p>
    </div>
  </div>
</div>
`,
    css: `
body { background: #050608; }
.eqb-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.eqb-stage {
  position: relative;
  z-index: 1;
  width: min(464px, 90vw);
  padding-top: 66px;
}
.eqb-bar {
  position: absolute;
  top: 0;
  right: 12px;
  z-index: 3;
  display: grid;
  grid-template-columns: repeat(4, 54px);
  padding: 5px;
  border-radius: 17px;
  background: linear-gradient(180deg, #1a2130 0%, #101521 100%);
  border: 1px solid rgba(255, 255, 255, 0.13);
  box-shadow: 0 18px 44px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.14);
  will-change: transform, opacity;
}
.eqb-pill {
  position: absolute;
  top: 5px;
  left: 5px;
  width: 54px;
  height: 40px;
  border-radius: 12px;
  background: linear-gradient(180deg, #3b82f6 0%, var(--accent) 100%);
  box-shadow: 0 8px 24px color-mix(in srgb, var(--accent) 60%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.3);
  pointer-events: none;
  will-change: transform;
}
.eqb-btn {
  position: relative;
  z-index: 1;
  width: 54px;
  height: 40px;
  border: 0;
  background: transparent;
  color: #94a3b8;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: color 180ms ease;
}
.eqb-btn svg {
  transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
}
.eqb-btn:hover:not(.active) { color: #e2e8f0; }
.eqb-btn:hover:not(.active) svg { transform: scale(1.14); }
.eqb-btn.active { color: #ffffff; }
.eqb-card {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 22px 24px;
  border-radius: 20px;
  background: linear-gradient(180deg, #141925 0%, #0d111a 100%);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.08);
  transition: border-color 220ms ease, box-shadow 220ms ease;
}
.eqb-card.is-pinned {
  border-color: color-mix(in srgb, var(--accent) 34%, rgba(255, 255, 255, 0.1));
}
.eqb-pin-dot {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #60a5fa;
  box-shadow: 0 0 12px #60a5fa;
  opacity: 0;
  transform: scale(0.4);
  transition: opacity 240ms ease, transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
}
.eqb-card.is-pinned .eqb-pin-dot {
  opacity: 1;
  transform: scale(1);
}
.eqb-av {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  flex-shrink: 0;
  background: linear-gradient(180deg, #273247 0%, #171e2c 100%);
  border: 1px solid rgba(255, 255, 255, 0.15);
  color: #e2e8f0;
  font-size: 14px;
  font-weight: 660;
  display: grid;
  place-items: center;
}
.eqb-content { min-width: 0; }
.eqb-head { display: flex; align-items: baseline; gap: 9px; }
.eqb-name { font-size: 15px; font-weight: 660; color: #f8fafc; }
.eqb-time { font-size: 12px; color: #64748b; }
.eqb-msg {
  margin: 5px 0 0;
  font-size: 14px;
  color: #94a3b8;
  line-height: 1.42;
}
`,
    js: `
const canvas = document.getElementById('eqbCanvas');
const ctx = canvas.getContext('2d');
const eqbStage = document.getElementById('eqbStage');
const bar = document.getElementById('eqbBar');
const btns = Array.from(document.querySelectorAll('.eqb-btn'));
const pill = document.getElementById('eqbPill');
const card = document.getElementById('eqbCard');

let params = Object.assign({}, FORMA.params);
const slideS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 320, damping: 24 });
const showS = new FORMA.Spring(0, { stiffness: 280, damping: 24 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  slideS.stiffness = Number(params.stiffness) || 320;
});

const idle = FORMA.createIdleController(stage, 2600);
let activeIdx = 0;
let pinned = false;
let lastStep = -1;
const sparks = [];

function spawnSparks(idx) {
  const br = btns[idx].getBoundingClientRect();
  if (!br.width) return;
  const cx = br.left + br.width * 0.5;
  const cy = br.top + br.height * 0.5;
  for (let i = 0; i < 8; i++) {
    const ang = -Math.PI * 0.5 + (Math.random() - 0.5) * 1.9;
    const spd = 35 + Math.random() * 65;
    sparks.push({ x: cx, y: cy, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, life: 1, r: 1.5 + Math.random() * 1.8 });
  }
}

function selectIdx(idx, autoPin) {
  const next = ((idx % 4) + 4) % 4;
  if (next !== activeIdx) spawnSparks(next);
  activeIdx = next;
  slideS.set(activeIdx);
  btns.forEach((b, i) => b.classList.toggle('active', i === activeIdx));
  if (autoPin) {
    if (activeIdx === 1) pinned = true;
    if (activeIdx === 0) pinned = false;
    card.classList.toggle('is-pinned', pinned);
  }
}

eqbStage.addEventListener('pointerenter', () => {
  idle.markInput();
  showS.set(1);
  selectIdx((activeIdx + 1) % 4, true);
});
btns.forEach((b, idx) => {
  b.addEventListener('pointerenter', () => {
    idle.markInput();
    showS.set(1);
    selectIdx(idx, false);
  });
  b.addEventListener('click', (e) => {
    e.stopPropagation();
    idle.markInput();
    showS.set(1);
    if (idx === 1) {
      pinned = !pinned;
      card.classList.toggle('is-pinned', pinned);
    }
    selectIdx(idx, false);
    spawnSparks(idx);
  });
});

card.addEventListener('click', () => {
  idle.markInput();
  showS.set(1);
  selectIdx(activeIdx + 1, true);
});

selectIdx(0, true);
showS.value = 0;
showS.target = 0;

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cw = Math.max(1, Math.round(canvas.clientWidth * dpr));
  const ch = Math.max(1, Math.round(canvas.clientHeight * dpr));
  if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);

  if (idle.idle) {
    const cyc = t % 4.6;
    const barOpen = cyc >= 0.45 && cyc < 4.15;
    showS.set(barOpen ? 1 : 0);
    const step = cyc < 1.3 ? 0 : cyc < 2.35 ? 1 : cyc < 3.3 ? 2 : 3;
    if (step !== lastStep) {
      lastStep = step;
      selectIdx(step, true);
    }
  }

  const sv = FORMA.clamp(showS.step(dt), 0, 1.06);
  const pos = slideS.step(dt);

  bar.style.opacity = FORMA.clamp(sv * 1.25, 0, 1).toFixed(3);
  bar.style.transform = 'translateY(' + ((1 - sv) * 14).toFixed(2) + 'px) scale(' + (0.92 + 0.08 * sv).toFixed(4) + ')';
  pill.style.transform = 'translateX(' + (pos * 54).toFixed(2) + 'px)';

  const pr = pill.getBoundingClientRect();
  if (pr.width > 0 && sv > 0.05) {
    const gx = pr.left + pr.width * 0.5;
    const gy = pr.top + pr.height * 0.5;
    const g = ctx.createRadialGradient(gx, gy, 6, gx, gy, 108);
    g.addColorStop(0, 'rgba(59, 130, 246, ' + (0.34 * sv).toFixed(3) + ')');
    g.addColorStop(0.5, 'rgba(37, 99, 235, ' + (0.12 * sv).toFixed(3) + ')');
    g.addColorStop(1, 'rgba(37, 99, 235, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(gx, gy, 108, 0, Math.PI * 2);
    ctx.fill();
  }

  for (let i = sparks.length - 1; i >= 0; i--) {
    const sp = sparks[i];
    sp.x += sp.vx * dt;
    sp.y += sp.vy * dt;
    sp.life -= dt * 2.1;
    if (sp.life <= 0) { sparks.splice(i, 1); continue; }
    ctx.fillStyle = 'rgba(147, 197, 253, ' + (sp.life * 0.85).toFixed(3) + ')';
    ctx.beginPath();
    ctx.arc(sp.x, sp.y, sp.r * sp.life, 0, Math.PI * 2);
    ctx.fill();
  }
});
`,
  },

  // 321. motion-reaction-burst-dock
  {
    slug: 'motion-reaction-burst-dock',
    section: 'motion',
    group: 'collab-saas',
    titleZh: '微交互情绪反馈胶囊',
    titleEn: 'Reaction Burst Pill Dock',
    summaryZh: '深邃暗黑玻璃胶囊点击喷涌发光矢量微粒符号，驱动计数器流畅递增与弹性光晕反馈。',
    summaryEn: 'Dark glass reaction pill dock emitting luminous rising vector micro-glyph bursts with crisp counter pops.',
    tags: ['暗黑质感', '暗色模式', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'burstCount', labelZh: '喷涌微粒数', labelEn: 'Burst Count', type: 'range', defaultValue: 8, min: 3, max: 14, step: 1 },
      { key: 'accent', labelZh: '激活高亮', labelEn: 'Accent', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<canvas class="rbd-canvas" id="rbdCanvas"></canvas>
<div class="rbd-box" id="rbdBox">
  <div class="rbd-dock" id="rbdDock">
    <div class="rbd-active-ring" id="rbdRing"></div>
    <button class="rbd-icon-btn" data-k="0" type="button" aria-label="Heart">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.4S4.5 15.6 2.8 10.6A5.2 5.2 0 0 1 12 6.5a5.2 5.2 0 0 1 9.2 4.1C19.5 15.6 12 20.4 12 20.4z"/></svg>
    </button>
    <button class="rbd-icon-btn active" data-k="1" type="button" aria-label="Zap">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2.5 4 14 11.5 14 10.5 21.5 20 10 12.5 10 13 2.5"/></svg>
    </button>
    <button class="rbd-icon-btn" data-k="2" type="button" aria-label="Sparkle">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3z"/></svg>
    </button>
    <button class="rbd-icon-btn" data-k="3" type="button" aria-label="Bookmark">
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 4.5h11a1 1 0 0 1 1 1v14.8l-6.5-4.3-6.5 4.3V5.5a1 1 0 0 1 1-1z"/></svg>
    </button>
    <button class="rbd-icon-btn" data-k="4" type="button" aria-label="Approve">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.8"/><polyline points="8.5 12.3 11 14.8 15.8 9.8"/></svg>
    </button>
  </div>
  <button class="rbd-counter" id="rbdCounter" type="button" aria-label="Total reactions">
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.3 7.2L21.5 12l-7.2 2.3L12 21.5l-2.3-7.2L2.5 12l7.2-2.3z"/></svg>
    <span class="rbd-cnt mono" id="rbdCnt">24</span>
  </button>
</div>
`,
    css: `
body { background: #040507; }
.rbd-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.rbd-box {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
}
.rbd-dock {
  position: relative;
  display: grid;
  grid-template-columns: repeat(5, 58px);
  padding: 9px 12px;
  border-radius: 999px;
  background: linear-gradient(180deg, #161c29 0%, #0c1018 100%);
  border: 1px solid rgba(255, 255, 255, 0.13);
  box-shadow: 0 26px 64px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.14);
}
.rbd-active-ring {
  position: absolute;
  top: 9px;
  left: 12px;
  width: 58px;
  height: 52px;
  display: grid;
  place-items: center;
  pointer-events: none;
  will-change: transform;
}
.rbd-active-ring::before {
  content: '';
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 34%, #101c33) 0%, rgba(37, 99, 235, 0.14) 72%);
  border: 1.5px solid color-mix(in srgb, var(--accent) 82%, #93c5fd);
  box-shadow: 0 0 24px color-mix(in srgb, var(--accent) 55%, transparent), inset 0 0 12px color-mix(in srgb, var(--accent) 32%, transparent);
}
.rbd-icon-btn {
  position: relative;
  z-index: 1;
  width: 58px;
  height: 52px;
  border: 0;
  background: transparent;
  color: #94a3b8;
  display: grid;
  place-items: center;
  cursor: pointer;
  will-change: transform;
  transition: color 180ms ease;
}
.rbd-icon-btn:hover { color: #e2e8f0; }
.rbd-icon-btn.active { color: #ffffff; }
.rbd-counter {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 18px;
  border-radius: 999px;
  background: linear-gradient(180deg, #161b26 0%, #0d111a 100%);
  border: 1px solid rgba(255, 255, 255, 0.11);
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.58), inset 0 1px 0 rgba(255, 255, 255, 0.1);
  color: #cbd5e1;
  font-size: 13.5px;
  font-weight: 650;
  cursor: pointer;
  will-change: transform;
  transition: border-color 200ms ease, color 200ms ease, box-shadow 200ms ease;
}
.rbd-counter svg { color: #93c5fd; }
.rbd-counter.is-pop {
  border-color: color-mix(in srgb, var(--accent) 55%, transparent);
  color: #ffffff;
  box-shadow: 0 12px 30px color-mix(in srgb, var(--accent) 26%, rgba(0, 0, 0, 0.6));
}
.rbd-cnt { font-variant-numeric: tabular-nums; }
`,
    js: `
const canvas = document.getElementById('rbdCanvas');
const ctx = canvas.getContext('2d');
const ring = document.getElementById('rbdRing');
const btns = Array.from(document.querySelectorAll('.rbd-icon-btn'));
const counterBtn = document.getElementById('rbdCounter');
const cntEl = document.getElementById('rbdCnt');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

const idle = FORMA.createIdleController(stage, 2500);
const ringS = new FORMA.Spring(1, { stiffness: 320, damping: 24 });
const cntS = new FORMA.Spring(1, { stiffness: 420, damping: 18 });
const btnSprings = btns.map(() => new FORMA.Spring(1, { stiffness: 420, damping: 18 }));

let activeIdx = 1;
let totalCount = 24;
let popTimer = 0;
const particles = [];
const ripples = [];

function spawnBurst(idx, countMul) {
  const br = btns[idx].getBoundingClientRect();
  if (!br.width) return;
  const cx = br.left + br.width * 0.5;
  const cy = br.top + br.height * 0.5;
  ripples.push({ x: cx, y: cy, r: 18, maxR: 72, a: 0.72 });
  const n = Math.round((Number(params.burstCount) || 8) * (countMul || 1));
  for (let i = 0; i < n; i++) {
    const ang = -Math.PI * 0.5 + (i / Math.max(1, n - 1) - 0.5) * 1.9 + (Math.random() - 0.5) * 0.25;
    const spd = 65 + Math.random() * 110;
    particles.push({
      x: cx + (Math.random() - 0.5) * 14,
      y: cy - 6,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 24,
      r: 2.2 + Math.random() * 2.8,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 6,
      life: 0,
      maxLife: 0.75 + Math.random() * 0.4,
      star: i % 2 === 0,
    });
  }
}

function focusIcon(idx, triggerIncrement) {
  activeIdx = ((idx % btns.length) + btns.length) % btns.length;
  ringS.set(activeIdx);
  btns.forEach((b, i) => b.classList.toggle('active', i === activeIdx));
  btnSprings[activeIdx].impulse(triggerIncrement ? 4.4 : 2.2);
  if (triggerIncrement) {
    totalCount += 1;
    cntEl.textContent = String(totalCount);
    cntS.impulse(3.2);
    popTimer = 0.65;
    counterBtn.classList.add('is-pop');
    spawnBurst(activeIdx, 1.2);
  } else {
    spawnBurst(activeIdx, 0.5);
  }
}

btns.forEach((b, idx) => {
  b.addEventListener('pointerenter', () => {
    idle.markInput();
    focusIcon(idx, false);
  });
  b.addEventListener('click', (e) => {
    e.stopPropagation();
    idle.markInput();
    focusIcon(idx, true);
  });
});

counterBtn.addEventListener('click', () => {
  idle.markInput();
  focusIcon((activeIdx + 1) % btns.length, true);
});

let lastStep = -1;
FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cw = Math.max(1, Math.round(canvas.clientWidth * dpr));
  const ch = Math.max(1, Math.round(canvas.clientHeight * dpr));
  if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);

  if (idle.idle) {
    const step = Math.floor(t * 0.85);
    if (step !== lastStep) {
      lastStep = step;
      const order = [1, 3, 2, 0, 4];
      focusIcon(order[step % order.length], step > 0);
    }
  }

  if (popTimer > 0) {
    popTimer -= dt;
    if (popTimer <= 0) counterBtn.classList.remove('is-pop');
  }

  const rp = ringS.step(dt);
  ring.style.transform = 'translateX(' + (rp * 58).toFixed(2) + 'px)';

  btns.forEach((b, i) => {
    const s = btnSprings[i].step(dt);
    b.style.transform = 'scale(' + s.toFixed(4) + ')';
  });
  const cs = cntS.step(dt);
  counterBtn.style.transform = 'scale(' + cs.toFixed(4) + ')';

  const rr = ring.getBoundingClientRect();
  if (rr.width > 0) {
    const gx = rr.left + rr.width * 0.5;
    const gy = rr.top + rr.height * 0.5;
    const pulse = 1 + 0.08 * Math.sin(t * 4.2);
    const g = ctx.createRadialGradient(gx, gy, 6, gx, gy, 110 * pulse);
    g.addColorStop(0, 'rgba(59, 130, 246, 0.36)');
    g.addColorStop(0.5, 'rgba(37, 99, 235, 0.14)');
    g.addColorStop(1, 'rgba(37, 99, 235, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(gx, gy, 110 * pulse, 0, Math.PI * 2);
    ctx.fill();
  }

  for (let i = ripples.length - 1; i >= 0; i--) {
    const rip = ripples[i];
    rip.r += (rip.maxR - rip.r) * Math.min(1, dt * 7);
    rip.a -= dt * 1.3;
    if (rip.a <= 0.01) { ripples.splice(i, 1); continue; }
    ctx.strokeStyle = 'rgba(96, 165, 250, ' + rip.a.toFixed(3) + ')';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(rip.x, rip.y, rip.r, 0, Math.PI * 2);
    ctx.stroke();
  }

  for (let i = particles.length - 1; i >= 0; i--) {
    const pt = particles[i];
    pt.life += dt;
    if (pt.life >= pt.maxLife) { particles.splice(i, 1); continue; }
    pt.vy += 95 * dt;
    pt.x += pt.vx * dt;
    pt.y += pt.vy * dt;
    pt.rot += pt.vrot * dt;
    const alpha = 1 - FORMA.smoothstep(0.45, 1, pt.life / pt.maxLife);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(pt.x, pt.y);
    ctx.rotate(pt.rot);
    ctx.fillStyle = pt.star ? '#93c5fd' : '#60a5fa';
    ctx.shadowColor = '#3b82f6';
    ctx.shadowBlur = 10;
    if (pt.star) {
      ctx.beginPath();
      for (let k = 0; k < 4; k++) {
        const a = (k * Math.PI) / 2;
        ctx.lineTo(Math.cos(a) * pt.r * 1.6, Math.sin(a) * pt.r * 1.6);
        ctx.lineTo(Math.cos(a + Math.PI / 4) * pt.r * 0.55, Math.sin(a + Math.PI / 4) * pt.r * 0.55);
      }
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, pt.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
});
`,
  },

  // 322. motion-typing-wave-bubble
  {
    slug: 'motion-typing-wave-bubble',
    section: 'motion',
    group: 'collab-saas',
    titleZh: '弹性呼吸输入中气泡',
    titleEn: 'Elastic Breathing Typing Bubble',
    summaryZh: '纯净陶瓷白对话气泡内三枚立体蓝宝石光点波浪跃动，悬停与点击触发弹性波峰与冰蓝光晕涟漪。',
    summaryEn: 'Sculptural porcelain chat bubble with 3 glossy 3D sapphire wave spheres, ambient floor reflections and interactive elastic wave impulses.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'waveSpeed', labelZh: '波浪频率', labelEn: 'Wave Speed', type: 'range', defaultValue: 1.15, min: 0.5, max: 2.2, step: 0.05 },
      { key: 'bounce', labelZh: '弹跳高度', labelEn: 'Bounce Height', type: 'range', defaultValue: 12, min: 4, max: 20, step: 1 },
      { key: 'accent', labelZh: '光点主色', labelEn: 'Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<canvas class="twb-canvas" id="twbCanvas"></canvas>
`,
    css: `
body { background: #ffffff; }
[data-theme="dark"] body, body[data-theme="dark"] { background: #050608; }
.twb-canvas {
  width: 100%;
  height: 100%;
  display: block;
  cursor: pointer;
}
`,
    js: `
const canvas = document.getElementById('twbCanvas');
const ctx = canvas.getContext('2d');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

const hoverS = new FORMA.Spring(0, { stiffness: 220, damping: 20 });
const popS = new FORMA.Spring(1, { stiffness: 320, damping: 16 });
let pointerX = 0.5;
let hovered = false;
let burstTime = -10;
const ripples = [];

canvas.addEventListener('pointerenter', () => {
  hovered = true;
  hoverS.set(1);
});
canvas.addEventListener('pointermove', (e) => {
  const r = canvas.getBoundingClientRect();
  pointerX = FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 1);
});
canvas.addEventListener('pointerleave', () => {
  hovered = false;
  hoverS.set(0);
});
canvas.addEventListener('click', (e) => {
  const r = canvas.getBoundingClientRect();
  popS.impulse(2.4);
  burstTime = performance.now() * 0.001;
  ripples.push({ x: e.clientX - r.left, y: e.clientY - r.top, r: 16, maxR: 170, a: 0.48 });
});

function traceBubble(c, x, y, w, h) {
  const tx = 18;
  const r = Math.min(h * 0.48, 66);
  const right = x + w;
  const bot = y + h;
  const bx = x + tx;
  c.beginPath();
  c.moveTo(bx + r, y);
  c.lineTo(right - r, y);
  c.arcTo(right, y, right, y + r, r);
  c.lineTo(right, bot - r);
  c.arcTo(right, bot, right - r, bot, r);
  c.lineTo(bx + 16, bot);
  c.bezierCurveTo(bx + 4, bot, bx - 6, bot - 1, x + 2, bot - 2);
  c.bezierCurveTo(x + 13, bot - 12, bx, bot - 24, bx, bot - 42);
  c.lineTo(bx, y + r);
  c.arcTo(bx, y, bx + r, y, r);
  c.closePath();
}

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = Math.max(1, canvas.clientWidth);
  const H = Math.max(1, canvas.clientHeight);
  const cw = Math.round(W * dpr);
  const ch = Math.round(H * dpr);
  if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);

  const isDark = document.documentElement.getAttribute('data-theme') === 'dark' || FORMA.theme === 'dark';
  const spd = Number(params.waveSpeed) || 1.15;
  const amp = Number(params.bounce) || 12;
  const hv = FORMA.clamp(hoverS.step(dt), 0, 1);
  const ps = FORMA.clamp(popS.step(dt), 0.88, 1.18);

  const breath = 1 + 0.016 * Math.sin(t * 2.6 * spd) + hv * 0.05;
  const bw = Math.min(316, W * 0.64) * breath * ps;
  const bh = bw * 0.53;
  const bx = (W - bw) * 0.5;
  const by = (H - bh) * 0.5;

  const haloRx = bw * 0.66;
  const haloRy = bh * 0.45;
  ctx.save();
  ctx.translate(W * 0.5, by + bh * 0.88);
  ctx.scale(haloRx / Math.max(1, haloRy), 1);
  const halo = ctx.createRadialGradient(0, 0, 8, 0, 0, haloRy);
  halo.addColorStop(0, isDark ? 'rgba(59, 130, 246, ' + (0.22 + hv * 0.12).toFixed(3) + ')' : 'rgba(37, 99, 235, ' + (0.11 + hv * 0.07).toFixed(3) + ')');
  halo.addColorStop(1, 'rgba(37, 99, 235, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, 0, haloRy, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  for (let i = ripples.length - 1; i >= 0; i--) {
    const rp = ripples[i];
    rp.r += (rp.maxR - rp.r) * Math.min(1, dt * 6);
    rp.a -= dt * 0.85;
    if (rp.a <= 0.01) { ripples.splice(i, 1); continue; }
    ctx.strokeStyle = 'rgba(37, 99, 235, ' + rp.a.toFixed(3) + ')';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(W * 0.5, H * 0.5, rp.r, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.save();
  ctx.shadowColor = isDark ? 'rgba(0, 0, 0, 0.55)' : 'rgba(37, 99, 235, 0.15)';
  ctx.shadowBlur = 38;
  ctx.shadowOffsetY = 18;
  traceBubble(ctx, bx, by, bw, bh);
  const bg = ctx.createLinearGradient(bx, by, bx, by + bh);
  if (isDark) {
    bg.addColorStop(0, '#1e273a');
    bg.addColorStop(1, '#121826');
  } else {
    bg.addColorStop(0, '#ffffff');
    bg.addColorStop(1, '#f3f8ff');
  }
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.restore();

  traceBubble(ctx, bx, by, bw, bh);
  ctx.strokeStyle = isDark ? 'rgba(96, 165, 250, ' + (0.28 + hv * 0.2).toFixed(3) + ')' : 'rgba(59, 130, 246, ' + (0.22 + hv * 0.2).toFixed(3) + ')';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  const orbCenterX = bx + bw * 0.525;
  const orbCenterY = by + bh * 0.52;
  const spacing = bw * 0.21;
  const baseR = bw * 0.068;
  const sinceBurst = Math.max(0, performance.now() * 0.001 - burstTime);
  const burstBoost = Math.exp(-sinceBurst * 2.5) * 9;

  for (let i = 0; i < 3; i++) {
    const ox = orbCenterX + (i - 1) * spacing;
    const ptrBias = hovered ? (1 - Math.min(1, Math.abs(pointerX - (0.35 + i * 0.15)) * 3.2)) * 5.5 : 0;
    const ph = t * 4.6 * spd - i * 0.92;
    const raw = Math.sin(ph);
    const lift = Math.max(0, raw);
    const liftPow = Math.pow(lift, 1.15);
    const oy = orbCenterY - liftPow * (amp + hv * 5 + burstBoost + ptrBias) + 4;
    const r = baseR * (0.82 + liftPow * 0.34 + hv * 0.06);

    const floorY = orbCenterY + baseR * 1.45;
    const shW = r * (1.15 - liftPow * 0.32);
    const shA = (0.14 + (1 - liftPow) * 0.18);
    ctx.fillStyle = 'rgba(37, 99, 235, ' + shA.toFixed(3) + ')';
    ctx.beginPath();
    ctx.ellipse(ox, floorY, shW, shW * 0.28, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.shadowColor = 'rgba(37, 99, 235, ' + (0.32 + liftPow * 0.28).toFixed(3) + ')';
    ctx.shadowBlur = 16 + liftPow * 10;
    ctx.shadowOffsetY = 6;
    const og = ctx.createRadialGradient(ox - r * 0.34, oy - r * 0.36, r * 0.08, ox, oy, r);
    og.addColorStop(0, '#eef6ff');
    og.addColorStop(0.28, '#93c5fd');
    og.addColorStop(0.68, params.accent || '#2563eb');
    og.addColorStop(1, '#1d4ed8');
    ctx.fillStyle = og;
    ctx.globalAlpha = 0.56 + liftPow * 0.44;
    ctx.beginPath();
    ctx.arc(ox, oy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = 'rgba(255, 255, 255, ' + (0.55 + liftPow * 0.35).toFixed(3) + ')';
    ctx.beginPath();
    ctx.ellipse(ox - r * 0.3, oy - r * 0.32, r * 0.28, r * 0.18, -0.5, 0, Math.PI * 2);
    ctx.fill();
  }
});
`,
  },

  // 323. motion-mention-popup-card
  {
    slug: 'motion-mention-popup-card',
    section: 'motion',
    group: 'collab-saas',
    titleZh: '@提及成员联想浮层',
    titleEn: '@Mention Teammate Popup',
    summaryZh: '暗黑输入栏触发 @ 成员联想浮层，蓝宝石高亮条丝滑追踪选中协作者并同步补全输入光标。',
    summaryEn: 'Dark @ composer bar popping a crisp selectable teammate list with gliding sapphire highlight row and live caret.',
    tags: ['暗黑质感', '暗色模式', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'stiffness', labelZh: '高亮弹力', labelEn: 'Highlight Spring', type: 'range', defaultValue: 320, min: 180, max: 520, step: 20 },
      { key: 'accent', labelZh: '提及高亮色', labelEn: 'Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<canvas class="mp-canvas" id="mpCanvas"></canvas>
<div class="mp-wrap" id="mpWrap">
  <div class="mp-popup" id="mpPopup">
    <div class="mp-list" id="mpList">
      <div class="mp-hi" id="mpHi"><span class="mp-hi-bar"></span></div>
      <button class="mp-row active" data-i="0" type="button">
        <span class="mp-av">VN</span>
        <span class="mp-name">Vane</span>
        <span class="mp-handle mono">@vane</span>
        <span class="mp-dot"></span>
      </button>
      <button class="mp-row" data-i="1" type="button">
        <span class="mp-av">AK</span>
        <span class="mp-name">Alex</span>
        <span class="mp-handle mono">@alex</span>
        <span class="mp-dot"></span>
      </button>
      <button class="mp-row" data-i="2" type="button">
        <span class="mp-av">ML</span>
        <span class="mp-name">Maya</span>
        <span class="mp-handle mono">@maya</span>
        <span class="mp-dot"></span>
      </button>
    </div>
  </div>
  <div class="mp-composer" id="mpComposer">
    <div class="mp-input">
      <span class="mp-prefix">Assign to</span>
      <span class="mp-query" id="mpQuery">@v</span>
      <span class="mp-caret" id="mpCaret"></span>
    </div>
    <button class="mp-send" id="mpSend" type="button" aria-label="Send">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="6 11 12 5 18 11"/></svg>
    </button>
  </div>
</div>
`,
    css: `
body { background: #050608; }
.mp-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.mp-wrap {
  position: relative;
  z-index: 1;
  width: min(414px, 90vw);
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.mp-popup {
  position: relative;
  z-index: 2;
  background: linear-gradient(180deg, #141a27 0%, #0c1019 100%);
  border: 1px solid rgba(255, 255, 255, 0.11);
  border-radius: 18px;
  padding: 8px;
  box-shadow: 0 26px 64px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.09);
  transform-origin: bottom center;
  will-change: transform, opacity;
}
.mp-list {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.mp-hi {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 52px;
  border-radius: 13px;
  background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 32%, #16243f) 0%, color-mix(in srgb, var(--accent) 18%, #111827) 100%);
  border: 1px solid color-mix(in srgb, var(--accent) 48%, transparent);
  box-shadow: 0 6px 22px color-mix(in srgb, var(--accent) 28%, transparent);
  pointer-events: none;
  will-change: transform;
}
.mp-hi-bar {
  position: absolute;
  left: 6px;
  top: 12px;
  bottom: 12px;
  width: 3px;
  border-radius: 99px;
  background: #60a5fa;
  box-shadow: 0 0 10px #60a5fa;
}
.mp-row {
  position: relative;
  z-index: 1;
  height: 52px;
  padding: 0 14px 0 16px;
  border-radius: 13px;
  border: 0;
  background: transparent;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 13px;
  text-align: left;
}
.mp-av {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  flex-shrink: 0;
  background: #1b2231;
  border: 1px solid rgba(255, 255, 255, 0.11);
  color: #94a3b8;
  font-size: 11px;
  font-weight: 700;
  display: grid;
  place-items: center;
  transition: background-color 200ms ease, color 200ms ease, border-color 200ms ease, box-shadow 200ms ease;
}
.mp-row.active .mp-av {
  background: var(--accent);
  border-color: #93c5fd;
  color: #ffffff;
  box-shadow: 0 0 16px color-mix(in srgb, var(--accent) 70%, transparent);
}
.mp-name {
  font-size: 15px;
  font-weight: 560;
  color: #94a3b8;
  margin-right: auto;
  transition: color 180ms ease;
}
.mp-row.active .mp-name { color: #f8fafc; font-weight: 640; }
.mp-handle {
  font-size: 13px;
  color: #475569;
  transition: color 180ms ease;
}
.mp-row.active .mp-handle { color: #cbd5e1; }
.mp-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #60a5fa;
  box-shadow: 0 0 10px #60a5fa;
  opacity: 0;
  transform: scale(0.4);
  transition: opacity 200ms ease, transform 200ms ease;
}
.mp-row.active .mp-dot { opacity: 1; transform: scale(1); }
.mp-composer {
  position: relative;
  z-index: 2;
  height: 54px;
  padding: 0 10px 0 18px;
  border-radius: 16px;
  background: linear-gradient(180deg, #151b28 0%, #0e131e 100%);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.62), inset 0 1px 0 rgba(255, 255, 255, 0.09);
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.mp-input {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 15px;
}
.mp-prefix { color: #94a3b8; }
.mp-query {
  display: inline-block;
  color: #60a5fa;
  font-weight: 640;
  border-radius: 7px;
  will-change: transform;
  transition: background-color 180ms ease, color 180ms ease, padding 180ms ease;
}
.mp-query.committed {
  padding: 3px 8px;
  background: color-mix(in srgb, var(--accent) 26%, transparent);
  color: #93c5fd;
}
.mp-caret {
  width: 2px;
  height: 18px;
  border-radius: 2px;
  background: #60a5fa;
  box-shadow: 0 0 10px #60a5fa;
}
.mp-send {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.11);
  background: rgba(255, 255, 255, 0.07);
  color: #cbd5e1;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: background-color 180ms ease, color 180ms ease, box-shadow 180ms ease;
}
.mp-send:hover, .mp-send.is-flash {
  background: var(--accent);
  color: #ffffff;
  border-color: transparent;
  box-shadow: 0 0 18px color-mix(in srgb, var(--accent) 60%, transparent);
}
`,
    js: `
const canvas = document.getElementById('mpCanvas');
const ctx = canvas.getContext('2d');
const wrap = document.getElementById('mpWrap');
const popup = document.getElementById('mpPopup');
const hi = document.getElementById('mpHi');
const rows = Array.from(document.querySelectorAll('.mp-row'));
const queryEl = document.getElementById('mpQuery');
const caret = document.getElementById('mpCaret');
const sendBtn = document.getElementById('mpSend');
const queries = ['@va', '@al', '@ma'];
const handles = ['@vane', '@alex', '@maya'];

let params = Object.assign({}, FORMA.params);
const hiS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 320, damping: 25 });
const popS = new FORMA.Spring(0.35, { stiffness: 250, damping: 24 });
const queryPopS = new FORMA.Spring(1, { stiffness: 420, damping: 18 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  hiS.stiffness = Number(params.stiffness) || 320;
});

const idle = FORMA.createIdleController(stage, 2800);
let sel = 0;
let lastPhase = -1;
let commitTimer = 0;
const sparks = [];

function spawnSparks(el) {
  const r = el.getBoundingClientRect();
  if (!r.width) return;
  const cx = r.left + r.width * 0.5;
  const cy = r.top + r.height * 0.5;
  for (let i = 0; i < 8; i++) {
    const a = (Math.PI * 2 * i) / 8 + Math.random() * 0.4;
    const s = 35 + Math.random() * 65;
    sparks.push({ x: cx, y: cy, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1, r: 1.6 + Math.random() * 1.6 });
  }
}

function selectRow(idx) {
  sel = ((idx % 3) + 3) % 3;
  hiS.set(sel * 56);
  rows.forEach((r, i) => r.classList.toggle('active', i === sel));
  queryEl.classList.remove('committed');
  queryEl.textContent = queries[sel];
}

function commitRow(idx) {
  selectRow(idx);
  queryEl.textContent = handles[sel];
  queryEl.classList.add('committed');
  sendBtn.classList.add('is-flash');
  queryPopS.impulse(2.4);
  spawnSparks(sendBtn);
  clearTimeout(commitTimer);
  commitTimer = setTimeout(() => {
    queryEl.classList.remove('committed');
    sendBtn.classList.remove('is-flash');
  }, 1100);
}

rows.forEach((r, idx) => {
  r.addEventListener('pointerenter', () => {
    idle.markInput();
    popS.set(1);
    selectRow(idx);
  });
  r.addEventListener('click', (e) => {
    e.stopPropagation();
    idle.markInput();
    popS.set(1);
    commitRow(idx);
  });
});

wrap.addEventListener('click', () => {
  idle.markInput();
  popS.set(1);
  commitRow((sel + 1) % 3);
});

sendBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  idle.markInput();
  popS.set(1);
  commitRow((sel + 1) % 3);
});

selectRow(0);
queryEl.textContent = '@v';

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cw = Math.max(1, Math.round(canvas.clientWidth * dpr));
  const ch = Math.max(1, Math.round(canvas.clientHeight * dpr));
  if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);

  if (idle.idle) {
    const cyc = t % 5.0;
    const isOpen = cyc >= 0.45 && cyc < 4.55;
    popS.set(isOpen ? 1 : 0.32);
    const step = cyc < 2.2 ? 0 : cyc < 3.4 ? 1 : 2;
    const typed = cyc < 0.7 ? '@v' : queries[step];
    const phase = step * 10 + (cyc < 0.7 ? 0 : 1);
    if (phase !== lastPhase) {
      lastPhase = phase;
      selectRow(step);
      queryEl.textContent = typed;
    }
  }

  const pv = FORMA.clamp(popS.step(dt), 0.25, 1.04);
  const pc = FORMA.clamp(pv, 0, 1);
  popup.style.opacity = pc.toFixed(3);
  popup.style.transform = 'translateY(' + ((1 - pc) * 18).toFixed(1) + 'px) scale(' + (0.94 + 0.06 * pc).toFixed(3) + ')';

  const y = hiS.step(dt);
  hi.style.transform = 'translateY(' + y.toFixed(2) + 'px)';
  const qs = FORMA.clamp(queryPopS.step(dt), 0.9, 1.18);
  queryEl.style.transform = 'scale(' + qs.toFixed(3) + ')';
  caret.style.opacity = Math.sin(t * 6.5) > -0.15 ? '1' : '0.15';

  const hr = hi.getBoundingClientRect();
  if (hr.width > 0) {
    const gx = hr.left + hr.width * 0.5;
    const gy = hr.top + hr.height * 0.5;
    ctx.save();
    ctx.translate(gx, gy);
    ctx.scale(200 / 105, 1);
    const g = ctx.createRadialGradient(0, 0, 8, 0, 0, 105);
    g.addColorStop(0, 'rgba(37, 99, 235, ' + (0.24 * pc).toFixed(3) + ')');
    g.addColorStop(0.55, 'rgba(37, 99, 235, ' + (0.08 * pc).toFixed(3) + ')');
    g.addColorStop(1, 'rgba(37, 99, 235, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 105, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  for (let i = sparks.length - 1; i >= 0; i--) {
    const sp = sparks[i];
    sp.x += sp.vx * dt;
    sp.y += sp.vy * dt;
    sp.life -= dt * 2.1;
    if (sp.life <= 0) { sparks.splice(i, 1); continue; }
    ctx.fillStyle = 'rgba(147, 197, 253, ' + (sp.life * 0.85).toFixed(3) + ')';
    ctx.beginPath();
    ctx.arc(sp.x, sp.y, sp.r * sp.life, 0, Math.PI * 2);
    ctx.fill();
  }
});
`,
  },

  // 324. motion-presence-cursor-tag
  {
    slug: 'motion-presence-cursor-tag',
    section: 'motion',
    group: 'collab-saas',
    titleZh: '多人实时协同光标标签',
    titleEn: 'Multiplayer Presence Cursors',
    summaryZh: '纯净白色双栏协同画板内，Vane 与 Maya 双光标丝滑巡游并实时切换蓝色四角锚点选中框。',
    summaryEn: 'Crisp white dual-card canvas with smoothly gliding Vane & Maya cursors, motion trails and animated blue corner-handle selection frame.',
    tags: ['微交互', '弹簧动画', '卡片'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'glide', labelZh: '平滑刚度', labelEn: 'Glide Spring', type: 'range', defaultValue: 180, min: 80, max: 360, step: 20 },
      { key: 'accent', labelZh: '选中框高亮', labelEn: 'Selection Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<div class="pct-board" id="pctBoard">
  <canvas class="pct-canvas" id="pctCanvas"></canvas>
  <div class="pct-grid">
    <div class="pct-tile" id="pctTile0">
      <div class="pct-hero-box">
        <span class="pct-hero-dot"></span>
      </div>
      <div class="pct-line pct-l1"></div>
      <div class="pct-line pct-l2"></div>
    </div>
    <div class="pct-tile" id="pctTile1">
      <div class="pct-chart-top">
        <span class="pct-line-sm"></span>
        <span class="pct-tiny-dot"></span>
      </div>
      <div class="pct-bars">
        <i class="pct-b1"></i>
        <i class="pct-b2"></i>
        <i class="pct-b3"></i>
      </div>
      <div class="pct-foot-bar"></div>
    </div>
    <div class="pct-sel" id="pctSel">
      <span class="pct-h tl"></span>
      <span class="pct-h tr"></span>
      <span class="pct-h bl"></span>
      <span class="pct-h br"></span>
    </div>
  </div>

  <div class="pct-cur" id="curVane">
    <svg width="19" height="22" viewBox="0 0 18 21"><path d="M1.5 1.5l5.4 16.8 2.6-6.2 6.5-2.1z" fill="var(--accent)" stroke="#ffffff" stroke-width="1.6" stroke-linejoin="round"/></svg>
    <span class="pct-tag pct-tag-blue">Vane</span>
  </div>
  <div class="pct-cur" id="curMaya">
    <svg width="19" height="22" viewBox="0 0 18 21"><path d="M1.5 1.5l5.4 16.8 2.6-6.2 6.5-2.1z" fill="#0f172a" stroke="#ffffff" stroke-width="1.6" stroke-linejoin="round"/></svg>
    <span class="pct-tag pct-tag-dark">Maya</span>
  </div>
</div>
`,
    css: `
body { background: #f8f9fb; }
[data-theme="dark"] body, body[data-theme="dark"] { background: #050608; }
.pct-board {
  position: relative;
  width: min(478px, 90vw);
  height: 288px;
  padding: 26px;
  border-radius: 26px;
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow: 0 24px 56px rgba(37, 99, 235, 0.09), 0 4px 14px rgba(15, 23, 42, 0.04);
  overflow: hidden;
  cursor: pointer;
}
[data-theme="dark"] .pct-board {
  background: #141821;
  border-color: rgba(255, 255, 255, 0.1);
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.56);
}
.pct-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 3;
}
.pct-grid {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}
.pct-tile {
  position: relative;
  border-radius: 16px;
  background: #f8fafc;
  border: 1px solid rgba(15, 23, 42, 0.06);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 11px;
  transition: background-color 260ms ease;
}
[data-theme="dark"] .pct-tile {
  background: rgba(255, 255, 255, 0.04);
  border-color: rgba(255, 255, 255, 0.08);
}
.pct-hero-box {
  position: relative;
  height: 116px;
  border-radius: 12px;
  background: #e2e8f0;
  transition: background-color 260ms ease;
}
.pct-tile.is-active .pct-hero-box {
  background: color-mix(in srgb, var(--accent) 16%, #e0f2fe);
}
.pct-hero-dot {
  position: absolute;
  top: 14px;
  left: 14px;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #cbd5e1;
  transition: background-color 260ms ease;
}
.pct-tile.is-active .pct-hero-dot {
  background: color-mix(in srgb, var(--accent) 38%, #bae6fd);
}
.pct-line {
  height: 9px;
  border-radius: 99px;
  background: #e2e8f0;
  transition: background-color 260ms ease;
}
.pct-l1 { width: 82%; }
.pct-l2 { width: 48%; }
.pct-tile.is-active .pct-l1 { background: color-mix(in srgb, var(--accent) 34%, #dbeafe); }
.pct-tile.is-active .pct-l2 { background: color-mix(in srgb, var(--accent) 26%, #dbeafe); }
.pct-chart-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.pct-line-sm {
  width: 62px;
  height: 8px;
  border-radius: 99px;
  background: #e2e8f0;
}
.pct-tiny-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #cbd5e1;
  transition: background-color 260ms ease;
}
.pct-tile.is-active .pct-tiny-dot { background: var(--accent); }
.pct-bars {
  flex: 1;
  display: flex;
  align-items: flex-end;
  gap: 11px;
  padding: 8px 4px 2px;
}
.pct-bars i {
  display: block;
  flex: 1;
  border-radius: 7px;
  background: #e2e8f0;
  transition: background-color 260ms ease, transform 260ms cubic-bezier(0.22, 1, 0.36, 1);
  transform-origin: bottom center;
}
.pct-b1 { height: 42%; }
.pct-b2 { height: 68%; }
.pct-b3 { height: 90%; }
.pct-tile.is-active .pct-b1 { background: color-mix(in srgb, var(--accent) 44%, #bfdbfe); transform: scaleY(1.06); }
.pct-tile.is-active .pct-b2 { background: color-mix(in srgb, var(--accent) 72%, #93c5fd); transform: scaleY(1.05); }
.pct-tile.is-active .pct-b3 { background: var(--accent); transform: scaleY(1.04); }
.pct-foot-bar {
  height: 24px;
  border-radius: 8px;
  background: #f1f5f9;
}
[data-theme="dark"] .pct-foot-bar { background: rgba(255, 255, 255, 0.05); }
.pct-sel {
  position: absolute;
  top: -4px;
  left: -4px;
  width: calc(50% - 2px);
  height: calc(100% + 8px);
  border: 1.8px solid var(--accent);
  border-radius: 6px;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 9%, transparent);
  pointer-events: none;
  will-change: transform;
}
.pct-h {
  position: absolute;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #ffffff;
  border: 1.8px solid var(--accent);
}
.pct-h.tl { top: -4.5px; left: -4.5px; }
.pct-h.tr { top: -4.5px; right: -4.5px; }
.pct-h.bl { bottom: -4.5px; left: -4.5px; }
.pct-h.br { bottom: -4.5px; right: -4.5px; }
.pct-cur {
  position: absolute;
  left: 0;
  top: 0;
  display: flex;
  align-items: flex-start;
  pointer-events: none;
  z-index: 5;
  will-change: transform;
}
.pct-tag {
  margin-left: 2px;
  margin-top: 15px;
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 660;
  color: #ffffff;
  box-shadow: 0 8px 18px rgba(15, 23, 42, 0.18);
}
.pct-tag-blue { background: var(--accent); }
.pct-tag-dark { background: #0f172a; }
`,
    js: `
const board = document.getElementById('pctBoard');
const canvas = document.getElementById('pctCanvas');
const ctx = canvas.getContext('2d');
const tile0 = document.getElementById('pctTile0');
const tile1 = document.getElementById('pctTile1');
const selBox = document.getElementById('pctSel');
const curVane = document.getElementById('curVane');
const curMaya = document.getElementById('curMaya');

let params = Object.assign({}, FORMA.params);
const k0 = Number(params.glide) || 180;
const vx = new FORMA.Spring(148, { stiffness: k0, damping: 21 });
const vy = new FORMA.Spring(168, { stiffness: k0, damping: 21 });
const mx = new FORMA.Spring(308, { stiffness: k0 * 0.88, damping: 21 });
const my = new FORMA.Spring(124, { stiffness: k0 * 0.88, damping: 21 });
const selS = new FORMA.Spring(0, { stiffness: 260, damping: 25 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  const k = Number(params.glide) || 180;
  vx.stiffness = k;
  vy.stiffness = k;
  mx.stiffness = k * 0.88;
  my.stiffness = k * 0.88;
});

const idle = FORMA.createIdleController(stage, 2600);
let activeCard = 0;
let ptrX = 148;
let ptrY = 160;
const trailV = [];
const ripples = [];

function spawnRipple(x, y) {
  ripples.push({ x, y, r: 6, maxR: 46, a: 0.72 });
}

function setActiveCard(idx) {
  if (idx !== activeCard) spawnRipple(vx.value, vy.value);
  activeCard = idx;
  selS.set(idx);
  tile0.classList.toggle('is-active', idx === 0);
  tile1.classList.toggle('is-active', idx === 1);
}

board.addEventListener('pointermove', (e) => {
  const r = board.getBoundingClientRect();
  ptrX = FORMA.clamp(e.clientX - r.left, 24, r.width - 74);
  ptrY = FORMA.clamp(e.clientY - r.top, 24, r.height - 44);
  idle.markInput();
  setActiveCard(ptrX < r.width * 0.5 ? 0 : 1);
});

board.addEventListener('click', (e) => {
  const r = board.getBoundingClientRect();
  idle.markInput();
  const next = activeCard === 0 ? 1 : 0;
  setActiveCard(next);
  ptrX = next === 0 ? r.width * 0.3 : r.width * 0.68;
  ptrY = r.height * 0.55;
  spawnRipple(e.clientX - r.left, e.clientY - r.top);
});

setActiveCard(0);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cw = Math.max(1, Math.round(board.clientWidth * dpr));
  const ch = Math.max(1, Math.round(board.clientHeight * dpr));
  if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, board.clientWidth, board.clientHeight);

  const gridW = board.clientWidth - 52;
  const colStep = (gridW + 20) * 0.5;

  if (idle.idle) {
    const cyc = t % 5.0;
    const cardTarget = cyc < 2.4 ? 0 : 1;
    if (cardTarget !== activeCard) setActiveCard(cardTarget);

    if (cardTarget === 0) {
      vx.set(board.clientWidth * 0.33 + Math.sin(t * 1.4) * 32);
      vy.set(board.clientHeight * 0.58 + Math.cos(t * 1.2) * 22);
      mx.set(board.clientWidth * 0.66 + Math.cos(t * 1.1) * 28);
      my.set(board.clientHeight * 0.44 + Math.sin(t * 1.35) * 18);
    } else {
      vx.set(board.clientWidth * 0.66 + Math.sin(t * 1.35) * 28);
      vy.set(board.clientHeight * 0.54 + Math.cos(t * 1.25) * 20);
      mx.set(board.clientWidth * 0.32 + Math.cos(t * 1.15) * 26);
      my.set(board.clientHeight * 0.46 + Math.sin(t * 1.2) * 18);
    }
  } else {
    vx.set(ptrX);
    vy.set(ptrY);
    mx.set(activeCard === 0 ? board.clientWidth * 0.66 + Math.cos(t * 1.1) * 18 : board.clientWidth * 0.3 + Math.cos(t * 1.1) * 18);
    my.set(board.clientHeight * 0.46 + Math.sin(t * 1.2) * 14);
  }

  const x0 = vx.step(dt);
  const y0 = vy.step(dt);
  const x1 = mx.step(dt);
  const y1 = my.step(dt);
  const sp = selS.step(dt);

  trailV.push({ x: x0 + 3, y: y0 + 3, a: 0.42 });
  if (trailV.length > 18) trailV.shift();
  for (let i = 1; i < trailV.length; i++) {
    const p0 = trailV[i - 1];
    const p1 = trailV[i];
    const frac = i / trailV.length;
    ctx.strokeStyle = 'rgba(37, 99, 235, ' + (frac * 0.28).toFixed(3) + ')';
    ctx.lineWidth = frac * 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(p0.x, p0.y);
    ctx.lineTo(p1.x, p1.y);
    ctx.stroke();
  }

  for (let i = ripples.length - 1; i >= 0; i--) {
    const rp = ripples[i];
    rp.r += (rp.maxR - rp.r) * Math.min(1, dt * 7);
    rp.a -= dt * 1.4;
    if (rp.a <= 0.01) { ripples.splice(i, 1); continue; }
    ctx.strokeStyle = 'rgba(37, 99, 235, ' + rp.a.toFixed(3) + ')';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
    ctx.stroke();
  }

  curVane.style.transform = 'translate3d(' + x0.toFixed(1) + 'px,' + y0.toFixed(1) + 'px,0)';
  curMaya.style.transform = 'translate3d(' + x1.toFixed(1) + 'px,' + y1.toFixed(1) + 'px,0)';
  selBox.style.transform = 'translateX(' + (sp * colStep).toFixed(2) + 'px)';
});
`,
  },

  // 325. motion-voice-note-bubble
  {
    slug: 'motion-voice-note-bubble',
    section: 'motion',
    group: 'collab-saas',
    titleZh: '语音消息播放波形条',
    titleEn: 'Voice Message Waveform Bubble',
    summaryZh: '暗黑玻璃语音胶囊实时播放并支持拖拽定位，呈现细腻对称蓝光波形与实时读秒。',
    summaryEn: 'Dark obsidian voice note capsule with glowing royal-blue Play/Pause button, luminous symmetrical waveform scrubbing and live timer.',
    tags: ['暗黑质感', '暗色模式', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'rate', labelZh: '播放倍速', labelEn: 'Playback Rate', type: 'select', defaultValue: '1', options: [{ value: '1', labelZh: '1.0×', labelEn: '1.0x' }, { value: '1.5', labelZh: '1.5×', labelEn: '1.5x' }, { value: '2', labelZh: '2.0×', labelEn: '2.0x' }] },
      { key: 'accent', labelZh: '波形光效色', labelEn: 'Accent', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<canvas class="vnb-bg" id="vnbBg"></canvas>
<div class="vnb-wrap" id="vnbWrap">
  <div class="vnb-pill" id="vnbPill">
    <button class="vnb-play" id="vnbPlay" type="button" aria-label="Play or Pause">
      <svg id="vnbIc" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <rect x="6.5" y="4.5" width="3.8" height="15" rx="1.6"/>
        <rect x="13.7" y="4.5" width="3.8" height="15" rx="1.6"/>
      </svg>
    </button>
    <div class="vnb-wave-box" id="vnbWaveBox">
      <canvas class="vnb-wave-canvas" id="vnbWaveCanvas"></canvas>
    </div>
    <span class="vnb-time mono" id="vnbTime">0:00</span>
  </div>
</div>
`,
    css: `
body { background: #040507; }
.vnb-bg {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.vnb-wrap {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
}
.vnb-pill {
  position: relative;
  width: min(492px, 90vw);
  height: 86px;
  padding: 0 24px 0 14px;
  border-radius: 999px;
  background: linear-gradient(180deg, #161d2b 0%, #0b0f18 100%);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 28px 70px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.13);
  display: flex;
  align-items: center;
  gap: 18px;
  transition: border-color 220ms ease, transform 220ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms ease;
}
.vnb-pill.is-hover {
  transform: translateY(-2px);
  border-color: rgba(96, 165, 250, 0.34);
  box-shadow: 0 32px 78px rgba(0, 0, 0, 0.78), 0 0 42px rgba(59, 130, 246, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.2);
}
.vnb-play {
  position: relative;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  flex-shrink: 0;
  border: 1.5px solid rgba(147, 197, 253, 0.45);
  background: radial-gradient(circle at 35% 28%, #60a5fa 0%, #2563eb 65%, #1d4ed8 100%);
  color: #ffffff;
  display: grid;
  place-items: center;
  cursor: pointer;
  box-shadow: 0 0 0 5px rgba(37, 99, 235, 0.16), 0 10px 28px color-mix(in srgb, var(--accent) 62%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.38);
  transition: transform 160ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms ease;
}
.vnb-play:hover { transform: scale(1.06); }
.vnb-play:active { transform: scale(0.94); }
.vnb-wave-box {
  flex: 1;
  height: 52px;
  position: relative;
  cursor: ew-resize;
}
.vnb-wave-canvas {
  width: 100%;
  height: 100%;
  display: block;
}
.vnb-time {
  font-size: 14px;
  font-weight: 600;
  color: #cbd5e1;
  font-variant-numeric: tabular-nums;
  min-width: 38px;
  text-align: right;
}
`,
    js: `
const baseHeights = [
  0.22, 0.38, 0.56, 0.78, 0.94, 0.72, 0.48, 0.62, 0.86, 0.68, 0.44, 0.58,
  0.84, 1.0, 0.92, 0.76, 0.54, 0.42, 0.66, 0.88, 0.96, 0.82, 0.6, 0.48,
  0.72, 0.9, 0.78, 0.56, 0.42, 0.64, 0.8, 0.62, 0.46, 0.34, 0.26, 0.18
];
const bgCanvas = document.getElementById('vnbBg');
const bgCtx = bgCanvas.getContext('2d');
const waveCanvas = document.getElementById('vnbWaveCanvas');
const wCtx = waveCanvas.getContext('2d');
const pill = document.getElementById('vnbPill');
const waveBox = document.getElementById('vnbWaveBox');
const playBtn = document.getElementById('vnbPlay');
const playIc = document.getElementById('vnbIc');
const timeEl = document.getElementById('vnbTime');

const pauseSvg = '<rect x="6.5" y="4.5" width="3.8" height="15" rx="1.6"/><rect x="13.7" y="4.5" width="3.8" height="15" rx="1.6"/>';
const playSvg = '<polygon points="8.5,4.5 20,12 8.5,19.5"/>';

let params = Object.assign({}, FORMA.params);
let rate = Number(params.rate) || 1;
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  rate = Number(params.rate) || 1;
});

const duration = 18;
let playing = true;
let progress = 0.0;
let dragging = false;
let hovered = false;
let hoverPos = -1;
const hoverS = new FORMA.Spring(0, { stiffness: 220, damping: 22 });

function togglePlay() {
  playing = !playing;
  playIc.innerHTML = playing ? pauseSvg : playSvg;
}

function scrub(clientX) {
  const r = waveBox.getBoundingClientRect();
  progress = FORMA.clamp((clientX - r.left) / Math.max(1, r.width), 0, 1);
}

pill.addEventListener('pointerenter', () => {
  hovered = true;
  pill.classList.add('is-hover');
  hoverS.set(1);
});
pill.addEventListener('pointerleave', () => {
  hovered = false;
  hoverPos = -1;
  pill.classList.remove('is-hover');
  hoverS.set(0);
});
waveBox.addEventListener('pointermove', (e) => {
  const r = waveBox.getBoundingClientRect();
  hoverPos = FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 1);
});
waveBox.addEventListener('pointerdown', (e) => { e.stopPropagation(); dragging = true; scrub(e.clientX); });
window.addEventListener('pointermove', (e) => { if (dragging) scrub(e.clientX); });
window.addEventListener('pointerup', () => { dragging = false; });

playBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  togglePlay();
});
pill.addEventListener('click', () => {
  if (!dragging) togglePlay();
});

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (playing && !dragging) {
    progress = (progress + (dt * rate) / 3.2) % 1;
  }
  const hv = FORMA.clamp(hoverS.step(dt), 0, 1);

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const bw = Math.max(1, Math.round(bgCanvas.clientWidth * dpr));
  const bh = Math.max(1, Math.round(bgCanvas.clientHeight * dpr));
  if (bgCanvas.width !== bw || bgCanvas.height !== bh) { bgCanvas.width = bw; bgCanvas.height = bh; }
  bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  bgCtx.clearRect(0, 0, bgCanvas.clientWidth, bgCanvas.clientHeight);

  const wr = waveBox.getBoundingClientRect();
  const pr = playBtn.getBoundingClientRect();
  if (wr.width > 0 && pr.width > 0) {
    const px = wr.left + wr.width * progress;
    const py = wr.top + wr.height * 0.5;
    const g1 = bgCtx.createRadialGradient(px, py, 8, px, py, 128 + hv * 24);
    g1.addColorStop(0, 'rgba(59, 130, 246, ' + (0.3 + hv * 0.14).toFixed(3) + ')');
    g1.addColorStop(0.55, 'rgba(37, 99, 235, ' + (0.12 + hv * 0.06).toFixed(3) + ')');
    g1.addColorStop(1, 'rgba(37, 99, 235, 0)');
    bgCtx.fillStyle = g1;
    bgCtx.beginPath();
    bgCtx.arc(px, py, 128 + hv * 24, 0, Math.PI * 2);
    bgCtx.fill();

    const bx = pr.left + pr.width * 0.5;
    const by = pr.top + pr.height * 0.5;
    const g2 = bgCtx.createRadialGradient(bx, by, 10, bx, by, 76);
    g2.addColorStop(0, 'rgba(59, 130, 246, 0.28)');
    g2.addColorStop(1, 'rgba(37, 99, 235, 0)');
    bgCtx.fillStyle = g2;
    bgCtx.beginPath();
    bgCtx.arc(bx, by, 76, 0, Math.PI * 2);
    bgCtx.fill();
  }

  const W = Math.max(1, waveBox.clientWidth);
  const H = Math.max(1, waveBox.clientHeight);
  const wcw = Math.round(W * dpr);
  const wch = Math.round(H * dpr);
  if (waveCanvas.width !== wcw || waveCanvas.height !== wch) { waveCanvas.width = wcw; waveCanvas.height = wch; }
  wCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  wCtx.clearRect(0, 0, W, H);

  const count = baseHeights.length;
  const step = W / count;
  const barW = Math.max(2.6, step * 0.44);
  const headX = progress * W;
  const midY = H * 0.5;

  for (let i = 0; i < count; i++) {
    const cx = (i + 0.5) * step;
    const norm = i / (count - 1);
    const played = norm <= progress + 0.005;
    const headDist = Math.abs(cx - headX);
    const nearHead = Math.max(0, 1 - headDist / 38);
    const nearHover = hoverPos >= 0 ? Math.max(0, 1 - Math.abs(norm - hoverPos) * 7) : 0;
    const liveWave = playing ? 1 + (0.14 + nearHead * 0.28) * Math.sin(t * 11 + i * 0.65) : 1;
    const h = Math.max(5, baseHeights[i] * (H * 0.78) * liveWave * (1 + nearHover * 0.22));

    wCtx.save();
    if (played) {
      const grad = wCtx.createLinearGradient(0, midY - h * 0.5, 0, midY + h * 0.5);
      grad.addColorStop(0, nearHead > 0.35 ? '#e0f2fe' : '#93c5fd');
      grad.addColorStop(0.5, params.accent || '#3b82f6');
      grad.addColorStop(1, '#1d4ed8');
      wCtx.fillStyle = grad;
      wCtx.shadowColor = 'rgba(96, 165, 250, ' + (0.45 + nearHead * 0.45).toFixed(3) + ')';
      wCtx.shadowBlur = 8 + nearHead * 10;
    } else {
      const alpha = 0.22 + nearHover * 0.32;
      wCtx.fillStyle = nearHover > 0.2 ? 'rgba(147, 197, 253, ' + alpha.toFixed(3) + ')' : 'rgba(148, 163, 184, ' + alpha.toFixed(3) + ')';
    }
    const rx = barW * 0.5;
    wCtx.beginPath();
    wCtx.roundRect(cx - rx, midY - h * 0.5, barW, h, rx);
    wCtx.fill();
    wCtx.restore();
  }

  const sec = Math.min(duration, Math.floor(progress * duration));
  timeEl.textContent = '0:' + String(sec).padStart(2, '0');
});
`,
  },

  // 326. motion-read-receipt-ticks
  {
    slug: 'motion-read-receipt-ticks',
    section: 'motion',
    group: 'collab-saas',
    titleZh: '消息双勾已读状态演化',
    titleEn: 'Read Receipt Tick Morph',
    summaryZh: '极简纯净消息气泡平滑演绎发送中、单勾已发送、双勾已送达到蓝宝石辉光已读状态。',
    summaryEn: 'Minimalist porcelain message bubble animating Sending clock -> single tick Sent -> double tick Delivered -> luminous sapphire Read.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'cycleSpeed', labelZh: '演示节奏', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '已读蓝宝石色', labelEn: 'Read Glow', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<canvas class="rr-fx" id="rrFx"></canvas>
<button class="rr-bubble" id="rrBubble" type="button" aria-label="Cycle receipt status">
  <div class="rr-msg">Build deployed.</div>
  <div class="rr-foot">
    <span class="rr-time mono">14:22</span>
    <span class="rr-ticks" id="rrTicks">
      <svg class="rr-clock" id="rrClock" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round">
        <circle cx="12" cy="12" r="9"/>
        <path d="M12 7.5V12l3 2"/>
      </svg>
      <svg class="rr-svg" id="rrSvg" width="22" height="14" viewBox="0 0 22 14" fill="none">
        <path id="rrT1" d="M2 7.5L5.8 11.3L13.2 3.2" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
        <path id="rrT2" d="M8.4 7.5L12.2 11.3L19.6 3.2" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </span>
  </div>
</button>
`,
    css: `
body { background: #ffffff; }
[data-theme="dark"] body, body[data-theme="dark"] { background: #050608; }
.rr-fx {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.rr-bubble {
  position: relative;
  z-index: 1;
  width: min(378px, 88vw);
  padding: 24px 26px 20px;
  border-radius: 24px 24px 8px 24px;
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow: 0 16px 38px rgba(15, 23, 42, 0.07), 0 3px 10px rgba(15, 23, 42, 0.04);
  cursor: pointer;
  text-align: left;
  transition: transform 160ms ease, border-color 260ms ease, box-shadow 260ms ease;
}
.rr-bubble:hover {
  border-color: color-mix(in srgb, var(--accent) 26%, rgba(15, 23, 42, 0.08));
  box-shadow: 0 20px 44px color-mix(in srgb, var(--accent) 12%, rgba(15, 23, 42, 0.06)), 0 3px 10px rgba(15, 23, 42, 0.04);
}
.rr-bubble:active { transform: scale(0.985); }
.rr-bubble.is-read {
  border-color: color-mix(in srgb, var(--accent) 24%, rgba(15, 23, 42, 0.07));
  box-shadow: 0 18px 42px color-mix(in srgb, var(--accent) 13%, rgba(15, 23, 42, 0.05)), 0 3px 10px rgba(15, 23, 42, 0.03);
}
[data-theme="dark"] .rr-bubble {
  background: #141821;
  border-color: rgba(255, 255, 255, 0.1);
  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.56);
}
.rr-msg {
  font-size: 18px;
  font-weight: 620;
  letter-spacing: -0.02em;
  color: #0f172a;
  line-height: 1.35;
}
[data-theme="dark"] .rr-msg { color: #f8fafc; }
.rr-foot {
  margin-top: 12px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 7px;
}
.rr-time {
  font-size: 12.5px;
  font-weight: 520;
  color: #94a3b8;
}
.rr-ticks {
  position: relative;
  width: 22px;
  height: 14px;
  display: grid;
  place-items: center;
  color: #94a3b8;
  transition: color 240ms ease, filter 240ms ease;
}
.rr-clock, .rr-svg {
  position: absolute;
  will-change: transform, opacity;
}
.rr-ticks.is-read {
  color: var(--accent);
  filter: drop-shadow(0 0 8px color-mix(in srgb, var(--accent) 65%, transparent));
}
`,
    js: `
const fxCanvas = document.getElementById('rrFx');
const fxCtx = fxCanvas.getContext('2d');
const bubble = document.getElementById('rrBubble');
const ticks = document.getElementById('rrTicks');
const clockIc = document.getElementById('rrClock');
const svgIc = document.getElementById('rrSvg');
const t1 = document.getElementById('rrT1');
const t2 = document.getElementById('rrT2');

t1.style.strokeDasharray = '22';
t2.style.strokeDasharray = '22';

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

const idle = FORMA.createIdleController(stage, 2600);
const s1 = new FORMA.Spring(0, { stiffness: 260, damping: 22 });
const s2 = new FORMA.Spring(0, { stiffness: 260, damping: 22 });
const clkS = new FORMA.Spring(1, { stiffness: 280, damping: 22 });
const popS = new FORMA.Spring(1, { stiffness: 360, damping: 18 });
const hoverS = new FORMA.Spring(0, { stiffness: 220, damping: 20 });
let state = 0; // 0=sending, 1=sent, 2=delivered, 3=read
let lastAuto = -1;
const ripples = [];

function spawnReadHalo() {
  const r = ticks.getBoundingClientRect();
  if (!r.width) return;
  ripples.push({ x: r.left + r.width * 0.5, y: r.top + r.height * 0.5, r: 4, maxR: 34, a: 0.72 });
}

function setState(next) {
  state = ((next % 4) + 4) % 4;
  ticks.classList.toggle('is-read', state === 3);
  bubble.classList.toggle('is-read', state === 3);
  clkS.set(state === 0 ? 1 : 0);
  if (state === 0) {
    s1.set(0);
    s2.set(0);
  } else if (state === 1) {
    s1.snap(0);
    s1.set(1);
    s2.set(0);
  } else if (state === 2) {
    s1.set(1);
    s2.set(1);
  } else {
    s1.set(1);
    s2.set(1);
    popS.impulse(2.6);
    spawnReadHalo();
  }
}

bubble.addEventListener('pointerenter', () => {
  hoverS.set(1);
  if (state < 3) setState(3);
});
bubble.addEventListener('pointerleave', () => {
  hoverS.set(0);
});
bubble.addEventListener('click', () => {
  idle.markInput();
  setState(state + 1);
});

setState(0);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cw = Math.max(1, Math.round(fxCanvas.clientWidth * dpr));
  const ch = Math.max(1, Math.round(fxCanvas.clientHeight * dpr));
  if (fxCanvas.width !== cw || fxCanvas.height !== ch) { fxCanvas.width = cw; fxCanvas.height = ch; }
  fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  fxCtx.clearRect(0, 0, fxCanvas.clientWidth, fxCanvas.clientHeight);

  const spd = Number(params.cycleSpeed) || 1.0;
  if (idle.idle) {
    const cyc = (t * spd) % 4.6;
    const step = cyc < 0.85 ? 0 : cyc < 1.8 ? 1 : cyc < 2.8 ? 2 : 3;
    if (step !== lastAuto) {
      lastAuto = step;
      setState(step);
    }
  }

  const cOp = FORMA.clamp(clkS.step(dt), 0, 1);
  const d1 = FORMA.clamp(s1.step(dt), 0, 1);
  const d2 = FORMA.clamp(s2.step(dt), 0, 1);
  const sc = popS.step(dt);
  const hv = FORMA.clamp(hoverS.step(dt), 0, 1);

  if (state === 3 || hv > 0.05) {
    const br = bubble.getBoundingClientRect();
    const cx = br.left + br.width * 0.5;
    const cy = br.top + br.height * 0.55;
    const rx = br.width * 0.62;
    const ry = br.height * 0.95;
    fxCtx.save();
    fxCtx.translate(cx, cy);
    fxCtx.scale(rx / Math.max(1, ry), 1);
    const g = fxCtx.createRadialGradient(0, 0, 8, 0, 0, ry);
    g.addColorStop(0, 'rgba(37, 99, 235, ' + ((state === 3 ? 0.045 : 0) + hv * 0.035).toFixed(3) + ')');
    g.addColorStop(1, 'rgba(37, 99, 235, 0)');
    fxCtx.fillStyle = g;
    fxCtx.beginPath();
    fxCtx.arc(0, 0, ry, 0, Math.PI * 2);
    fxCtx.fill();
    fxCtx.restore();
  }

  for (let i = ripples.length - 1; i >= 0; i--) {
    const rp = ripples[i];
    rp.r += (rp.maxR - rp.r) * Math.min(1, dt * 7);
    rp.a -= dt * 1.4;
    if (rp.a <= 0.01) { ripples.splice(i, 1); continue; }
    fxCtx.strokeStyle = 'rgba(37, 99, 235, ' + rp.a.toFixed(3) + ')';
    fxCtx.lineWidth = 1.5;
    fxCtx.beginPath();
    fxCtx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
    fxCtx.stroke();
  }

  clockIc.style.opacity = cOp.toFixed(3);
  clockIc.style.transform = 'scale(' + (0.65 + 0.35 * cOp).toFixed(3) + ')';
  svgIc.style.opacity = (1 - cOp).toFixed(3);
  t1.style.strokeDashoffset = (22 * (1 - d1)).toFixed(2);
  t2.style.strokeDashoffset = (22 * (1 - d2)).toFixed(2);
  t2.style.opacity = d2 > 0.05 ? '1' : '0';
  ticks.style.transform = 'scale(' + sc.toFixed(3) + ')';
  const lift = -hv * 3.5 - 1.2 * Math.sin(t * 2.8);
  bubble.style.transform = 'translateY(' + lift.toFixed(2) + 'px)';
});
`,
  },

  // 327. motion-comment-pin-badge
  {
    slug: 'motion-comment-pin-badge',
    section: 'motion',
    group: 'collab-saas',
    titleZh: '画布评论锚点展开卡',
    titleEn: 'Canvas Comment Pin Popover',
    summaryZh: '暗黑编号水滴评论锚点在点击或悬停时弹性展开与收起，呈现精炼的协同审阅批注浮层。',
    summaryEn: 'Dark teardrop numbered comment pin smoothly morphing into a crisp review comment popover card.',
    tags: ['暗黑质感', '暗色模式', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'stiffness', labelZh: '展开刚度', labelEn: 'Pop Spring', type: 'range', defaultValue: 280, min: 160, max: 480, step: 20 },
      { key: 'accent', labelZh: '锚点高亮色', labelEn: 'Pin Accent', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<canvas class="cpb-canvas" id="cpbCanvas"></canvas>
<div class="cpb-stage" id="cpbStage">
  <button class="cpb-pin" id="cpbPin" type="button" aria-label="Open comment 03">
    <span class="cpb-num mono">03</span>
  </button>
  <div class="cpb-card" id="cpbCard">
    <div class="cpb-top">
      <span class="cpb-badge mono">03</span>
      <span class="cpb-author">Vane</span>
      <span class="cpb-ago">2m</span>
      <span class="cpb-dot"></span>
    </div>
    <p class="cpb-msg">Tighten spring damping to 16.</p>
    <div class="cpb-foot">
      <button class="cpb-reply" id="cpbReply" type="button">↵ Reply</button>
      <button class="cpb-resolve" id="cpbResolve" type="button" aria-label="Resolve comment">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
      </button>
    </div>
  </div>
</div>
`,
    css: `
body { background: #050608; }
.cpb-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.cpb-stage {
  position: relative;
  z-index: 1;
  width: min(392px, 88vw);
  height: 176px;
  display: grid;
  place-items: center;
  cursor: pointer;
}
.cpb-pin {
  position: absolute;
  width: 58px;
  height: 58px;
  border-radius: 50% 50% 50% 10px;
  border: 1.6px solid color-mix(in srgb, var(--accent) 78%, #93c5fd);
  background: linear-gradient(180deg, #171f30 0%, #0d121d 100%);
  color: #f8fafc;
  cursor: pointer;
  display: grid;
  place-items: center;
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.65), 0 0 28px color-mix(in srgb, var(--accent) 42%, transparent);
  will-change: transform, opacity;
}
.cpb-num { font-size: 15px; font-weight: 700; letter-spacing: 0.03em; }
.cpb-card {
  position: relative;
  z-index: 2;
  width: 100%;
  padding: 20px 22px 18px;
  border-radius: 20px;
  background: linear-gradient(180deg, #161d2b 0%, #0d111b 100%);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 28px 66px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.1);
  transform-origin: center center;
  will-change: transform, opacity;
  transition: border-color 220ms ease;
}
.cpb-card:hover { border-color: rgba(96, 165, 250, 0.32); }
.cpb-top {
  display: flex;
  align-items: center;
  gap: 10px;
}
.cpb-badge {
  width: 30px;
  height: 30px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--accent) 26%, #172136);
  border: 1px solid color-mix(in srgb, var(--accent) 54%, transparent);
  color: #93c5fd;
  font-size: 12px;
  font-weight: 700;
  display: grid;
  place-items: center;
}
.cpb-author { font-size: 15px; font-weight: 660; color: #f8fafc; }
.cpb-ago { font-size: 12.5px; color: #64748b; }
.cpb-dot {
  margin-left: auto;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #60a5fa;
  box-shadow: 0 0 12px #60a5fa;
}
.cpb-msg {
  margin: 14px 0 18px;
  font-size: 15px;
  color: #cbd5e1;
  line-height: 1.48;
}
.cpb-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.cpb-reply {
  height: 32px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.11);
  background: rgba(255, 255, 255, 0.06);
  color: #cbd5e1;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 180ms ease, color 180ms ease;
}
.cpb-reply:hover { background: rgba(255, 255, 255, 0.13); color: #ffffff; }
.cpb-resolve {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.11);
  background: rgba(255, 255, 255, 0.06);
  color: #cbd5e1;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: background-color 180ms ease, color 180ms ease, border-color 180ms ease;
}
.cpb-resolve:hover { background: color-mix(in srgb, var(--accent) 26%, transparent); border-color: var(--accent); color: #93c5fd; }
`,
    js: `
const canvas = document.getElementById('cpbCanvas');
const ctx = canvas.getContext('2d');
const wrap = document.getElementById('cpbStage');
const pin = document.getElementById('cpbPin');
const card = document.getElementById('cpbCard');
const replyBtn = document.getElementById('cpbReply');
const resolveBtn = document.getElementById('cpbResolve');

let params = Object.assign({}, FORMA.params);
const openS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 280, damping: 24 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  openS.stiffness = Number(params.stiffness) || 280;
});

const idle = FORMA.createIdleController(stage, 2800);
let open = false;
let lastAuto = -1;
let downX = 0;
let downY = 0;

function setOpen(v) {
  open = v;
  openS.set(open ? 1 : 0);
}

wrap.addEventListener('pointerenter', () => {
  if (!open) setOpen(true);
});
wrap.addEventListener('pointerdown', (e) => { downX = e.clientX; downY = e.clientY; });
wrap.addEventListener('click', (e) => {
  if (Math.hypot(e.clientX - downX, e.clientY - downY) > 14) return;
  idle.markInput();
  setOpen(!open);
});
pin.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); setOpen(true); });
resolveBtn.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); setOpen(false); });
replyBtn.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); setOpen(!open); });

setOpen(false);
openS.value = 0;
openS.target = 0;

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cw = Math.max(1, Math.round(canvas.clientWidth * dpr));
  const ch = Math.max(1, Math.round(canvas.clientHeight * dpr));
  if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);

  if (idle.idle) {
    const cyc = t % 5.2;
    const step = cyc >= 0.75 && cyc < 4.15 ? 1 : 0;
    if (step !== lastAuto) {
      lastAuto = step;
      setOpen(step === 1);
    }
  }
  const v = FORMA.clamp(openS.step(dt), 0, 1.04);
  const vc = FORMA.clamp(v, 0, 1);
  const floatY = Math.sin(t * 2.5) * 2.2;

  const wr = wrap.getBoundingClientRect();
  const cx = wr.left + wr.width * 0.5;
  const cy = wr.top + wr.height * 0.5;

  const g = ctx.createRadialGradient(cx, cy, 12, cx, cy, 145);
  g.addColorStop(0, 'rgba(59, 130, 246, ' + (0.22 + (1 - vc) * 0.14).toFixed(3) + ')');
  g.addColorStop(1, 'rgba(37, 99, 235, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, 145, 0, Math.PI * 2);
  ctx.fill();

  if (vc < 0.7) {
    const pinOp = 1 - vc;
    for (let k = 0; k < 2; k++) {
      const pulse = (t * 0.75 + k * 0.5) % 1;
      const rr = 28 + pulse * 36;
      ctx.strokeStyle = 'rgba(96, 165, 250, ' + ((1 - pulse) * 0.55 * pinOp).toFixed(3) + ')';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, rr, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  card.style.opacity = vc.toFixed(3);
  card.style.transform = 'scale(' + (0.58 + 0.42 * v).toFixed(3) + ') translateY(' + (((1 - vc) * 14) + floatY).toFixed(2) + 'px)';
  card.style.pointerEvents = vc > 0.4 ? 'auto' : 'none';

  const pinOp = FORMA.clamp((1 - vc) * 1.45, 0, 1);
  pin.style.opacity = pinOp.toFixed(3);
  pin.style.transform = 'scale(' + (0.72 + 0.28 * pinOp).toFixed(3) + ') translateY(' + (floatY * 0.8).toFixed(2) + 'px)';
  pin.style.pointerEvents = pinOp > 0.4 ? 'auto' : 'none';
});
`,
  },

  // 328. motion-avatar-stack-fan
  {
    slug: 'motion-avatar-stack-fan',
    section: 'motion',
    group: 'collab-saas',
    titleZh: '协同头像扇形展开组',
    titleEn: 'Collaborator Avatar Fan Stack',
    summaryZh: '暗黑舞台上的重叠成员头像栈在激活时平滑扇形展开并点亮蓝宝石光环，同步浮现成员实时状态标签。',
    summaryEn: 'Dark overlapping team avatar stack fanning into an arc with luminous sapphire focus halo and floating live status pill.',
    tags: ['暗黑质感', '暗色模式', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'spread', labelZh: '头像间距', labelEn: 'Avatar Spacing', type: 'range', defaultValue: 68, min: 52, max: 86, step: 2 },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 260, min: 140, max: 440, step: 20 },
      { key: 'accent', labelZh: '聚焦光环色', labelEn: 'Halo Accent', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<canvas class="asf-canvas" id="asfCanvas"></canvas>
<div class="asf-stage" id="asfStage">
  <div class="asf-tip" id="asfTip">
    <span class="asf-tip-dot"></span>
    <b id="asfName">Akira</b>
    <span id="asfRole">Reviewing</span>
  </div>
  <div class="asf-row" id="asfRow">
    <button class="asf-av" data-i="0" type="button"><span class="asf-txt">VN</span><i class="asf-online"></i></button>
    <button class="asf-av" data-i="1" type="button"><span class="asf-txt">AK</span><i class="asf-online"></i></button>
    <button class="asf-av" data-i="2" type="button"><span class="asf-txt">ML</span><i class="asf-online"></i></button>
    <button class="asf-av" data-i="3" type="button"><span class="asf-txt">SR</span><i class="asf-online"></i></button>
    <button class="asf-av asf-more" data-i="4" type="button"><span class="asf-txt">+4</span></button>
  </div>
</div>
`,
    css: `
body { background: #050608; }
.asf-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.asf-stage {
  position: relative;
  z-index: 1;
  width: min(440px, 92vw);
  height: 176px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.asf-tip {
  position: absolute;
  top: 10px;
  left: 50%;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 30px;
  padding: 0 14px;
  border-radius: 999px;
  background: linear-gradient(180deg, #1b2232 0%, #111622 100%);
  border: 1px solid rgba(255, 255, 255, 0.13);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.6);
  font-size: 12px;
  white-space: nowrap;
  pointer-events: none;
  will-change: transform, opacity;
}
.asf-tip-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #60a5fa;
  box-shadow: 0 0 8px #60a5fa;
}
.asf-tip b { color: #f8fafc; font-weight: 660; }
.asf-tip span { color: #64748b; font-weight: 500; }
.asf-row {
  position: relative;
  width: 360px;
  height: 76px;
  margin-top: 26px;
}
.asf-av {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 58px;
  height: 58px;
  margin-left: -29px;
  margin-top: -29px;
  border-radius: 50%;
  border: 2px solid #090c12;
  background: linear-gradient(180deg, #1e2638 0%, #111622 100%);
  color: #cbd5e1;
  font-size: 14px;
  font-weight: 660;
  display: grid;
  place-items: center;
  cursor: pointer;
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.12);
  will-change: transform;
  transition: border-color 220ms ease, color 220ms ease, box-shadow 220ms ease, background 220ms ease;
}
.asf-av.is-focus {
  border-color: color-mix(in srgb, var(--accent) 92%, #93c5fd);
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 34%, #1d2842) 0%, #11192a 100%);
  color: #ffffff;
  box-shadow: 0 16px 38px rgba(0, 0, 0, 0.7), 0 0 26px color-mix(in srgb, var(--accent) 56%, transparent);
}
.asf-more {
  color: #94a3b8;
  font-size: 13px;
}
.asf-online {
  position: absolute;
  right: 3px;
  bottom: 3px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #38bdf8;
  border: 1.8px solid #0b0e15;
  box-shadow: 0 0 8px #38bdf8;
}
`,
    js: `
const canvas = document.getElementById('asfCanvas');
const ctx = canvas.getContext('2d');
const wrap = document.getElementById('asfStage');
const tip = document.getElementById('asfTip');
const nameEl = document.getElementById('asfName');
const roleEl = document.getElementById('asfRole');
const avs = Array.from(document.querySelectorAll('.asf-av'));
const meta = [
  { name: 'Vane', role: 'Editing' },
  { name: 'Akira', role: 'Reviewing' },
  { name: 'Maya', role: 'Active' },
  { name: 'Soren', role: 'Syncing' },
  { name: 'Team', role: '4 online' },
];

let params = Object.assign({}, FORMA.params);
const k0 = Number(params.stiffness) || 260;
const fanS = new FORMA.Spring(0, { stiffness: k0 * 0.85, damping: 23 });
const xS = avs.map((_, i) => new FORMA.Spring((i - 2) * 26, { stiffness: k0, damping: 23 }));
const yS = avs.map(() => new FORMA.Spring(0, { stiffness: k0, damping: 23 }));
const scS = avs.map(() => new FORMA.Spring(1, { stiffness: k0, damping: 21 }));
const tipX = new FORMA.Spring(0, { stiffness: k0, damping: 24 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  const k = Number(params.stiffness) || 260;
  fanS.stiffness = k * 0.85;
  xS.forEach((s) => (s.stiffness = k));
  yS.forEach((s) => (s.stiffness = k));
  scS.forEach((s) => (s.stiffness = k));
  tipX.stiffness = k;
});

const idle = FORMA.createIdleController(stage, 2600);
let fanned = false;
let focusIdx = 1;
let lastAuto = -1;

function setFocus(idx, openFan) {
  focusIdx = ((idx % 4) + 4) % 4;
  fanned = openFan;
  fanS.set(fanned ? 1 : 0);
  avs.forEach((el, i) => el.classList.toggle('is-focus', fanned && i === focusIdx));
  nameEl.textContent = meta[focusIdx].name;
  roleEl.textContent = meta[focusIdx].role;
}

wrap.addEventListener('pointerenter', () => {
  idle.markInput();
  setFocus(focusIdx, true);
});
avs.forEach((el, idx) => {
  el.addEventListener('pointerenter', () => {
    idle.markInput();
    setFocus(idx < 4 ? idx : 3, true);
  });
  el.addEventListener('click', (e) => {
    e.stopPropagation();
    idle.markInput();
    setFocus(idx < 4 ? (focusIdx + 1) % 4 : 0, true);
  });
});
wrap.addEventListener('click', () => {
  idle.markInput();
  setFocus((focusIdx + 1) % 4, true);
});

setFocus(1, false);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cw = Math.max(1, Math.round(canvas.clientWidth * dpr));
  const ch = Math.max(1, Math.round(canvas.clientHeight * dpr));
  if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);

  if (idle.idle) {
    const cyc = t % 5.0;
    const step = cyc < 0.75 ? -1 : cyc < 2.2 ? 1 : cyc < 3.6 ? 3 : 2;
    if (step !== lastAuto) {
      lastAuto = step;
      if (step < 0) setFocus(1, false);
      else setFocus(step, true);
    }
  }

  const fv = FORMA.clamp(fanS.step(dt), 0, 1.05);
  const fvc = FORMA.clamp(fv, 0, 1);
  const sp = Number(params.spread) || 68;
  const curSp = FORMA.lerp(24, sp, fv);

  avs.forEach((el, i) => {
    const base = (i - 2) * curSp;
    const push = fvc * (i === focusIdx ? 0 : (i < focusIdx ? -6 : 6));
    const arcY = fvc * (i === focusIdx ? -12 : Math.abs(i - 2) * 5.5);
    xS[i].set(base + push);
    yS[i].set(arcY);
    scS[i].set(1 + fvc * (i === focusIdx ? 0.18 : -0.04));

    const x = xS[i].step(dt);
    const y = yS[i].step(dt);
    const s = scS[i].step(dt);
    el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) scale(' + s.toFixed(3) + ')';
    el.style.zIndex = (fvc > 0.3 && i === focusIdx) ? '12' : String(5 + i);
  });

  const targetTipX = (focusIdx - 2) * curSp;
  tipX.set(targetTipX);
  const tx = tipX.step(dt);
  tip.style.opacity = FORMA.clamp(fvc * 1.3, 0, 1).toFixed(3);
  tip.style.transform = 'translate3d(calc(-50% + ' + tx.toFixed(1) + 'px), ' + ((1 - fvc) * 10).toFixed(1) + 'px, 0)';

  if (fvc > 0.05) {
    const ar = avs[focusIdx].getBoundingClientRect();
    if (ar.width > 0) {
      const gx = ar.left + ar.width * 0.5;
      const gy = ar.top + ar.height * 0.5;
      const pulse = 1 + 0.08 * Math.sin(t * 4);
      const g = ctx.createRadialGradient(gx, gy, 10, gx, gy, 92 * pulse);
      g.addColorStop(0, 'rgba(59, 130, 246, ' + (0.34 * fvc).toFixed(3) + ')');
      g.addColorStop(0.55, 'rgba(37, 99, 235, ' + (0.12 * fvc).toFixed(3) + ')');
      g.addColorStop(1, 'rgba(37, 99, 235, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(gx, gy, 92 * pulse, 0, Math.PI * 2);
      ctx.fill();
    }
  }
});
`,
  },

  // 329. motion-deal-stage-chevron
  {
    slug: 'motion-deal-stage-chevron',
    section: 'motion',
    group: 'collab-saas',
    titleZh: 'CRM 商机阶段箭头管道',
    titleEn: 'CRM Deal Stage Chevron Pipe',
    summaryZh: '纯净陶瓷白外框内四枚咬合箭头管道（Lead -> Demo -> Proposal -> Won）依序注蓝推进并亮起完成勾标。',
    summaryEn: 'Crisp porcelain frame housing four interlocking chevron pipeline stages (Lead -> Demo -> Proposal -> Won) filling sequentially in layered sapphire tones.',
    tags: ['微交互', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'cycleSpeed', labelZh: '推进节奏', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '阶段主色', labelEn: 'Stage Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<canvas class="dsc-fx" id="dscFx"></canvas>
<div class="dsc-frame" id="dscFrame">
  <div class="dsc-pipe" id="dscPipe">
    <button class="dsc-seg" data-i="0" type="button">
      <span class="dsc-fill" id="dscF0"></span>
      <span class="dsc-inner">
        <span class="dsc-ic" id="dscI0"></span>
        <span class="dsc-lbl">Lead</span>
      </span>
    </button>
    <button class="dsc-seg" data-i="1" type="button">
      <span class="dsc-fill" id="dscF1"></span>
      <span class="dsc-inner">
        <span class="dsc-ic" id="dscI1"></span>
        <span class="dsc-lbl">Demo</span>
      </span>
    </button>
    <button class="dsc-seg" data-i="2" type="button">
      <span class="dsc-fill" id="dscF2"></span>
      <span class="dsc-inner">
        <span class="dsc-ic" id="dscI2"></span>
        <span class="dsc-lbl">Proposal</span>
      </span>
    </button>
    <button class="dsc-seg" data-i="3" type="button">
      <span class="dsc-fill" id="dscF3"></span>
      <span class="dsc-inner">
        <span class="dsc-ic" id="dscI3"></span>
        <span class="dsc-lbl">Won</span>
      </span>
    </button>
  </div>
  <div class="dsc-track"><span class="dsc-prog" id="dscProg"></span></div>
</div>
`,
    css: `
body { background: #ffffff; }
[data-theme="dark"] body, body[data-theme="dark"] { background: #050608; }
.dsc-fx {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.dsc-frame {
  position: relative;
  z-index: 1;
  width: min(500px, 92vw);
  padding: 10px 10px 9px;
  border-radius: 22px;
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow: 0 16px 38px rgba(15, 23, 42, 0.07), 0 3px 10px rgba(15, 23, 42, 0.04);
  transition: border-color 220ms ease, box-shadow 220ms ease;
}
.dsc-frame:hover {
  border-color: color-mix(in srgb, var(--accent) 26%, rgba(15, 23, 42, 0.08));
  box-shadow: 0 20px 46px color-mix(in srgb, var(--accent) 12%, rgba(15, 23, 42, 0.06));
}
[data-theme="dark"] .dsc-frame {
  background: #141821;
  border-color: rgba(255, 255, 255, 0.1);
  box-shadow: 0 22px 50px rgba(0, 0, 0, 0.58);
}
.dsc-pipe {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 5px;
}
.dsc-seg {
  position: relative;
  height: 64px;
  border: 0;
  padding: 0 12px;
  background: #f8fafc;
  color: #64748b;
  cursor: pointer;
  overflow: hidden;
  clip-path: polygon(0 0, calc(100% - 13px) 0, 100% 50%, calc(100% - 13px) 100%, 0 100%, 13px 50%);
  transition: color 220ms ease, background-color 180ms ease;
}
.dsc-seg:hover:not(.is-current) { background: #eff6ff; color: #1d4ed8; }
[data-theme="dark"] .dsc-seg { background: rgba(255, 255, 255, 0.05); color: #94a3b8; }
.dsc-seg:first-child {
  clip-path: polygon(0 0, calc(100% - 13px) 0, 100% 50%, calc(100% - 13px) 100%, 0 100%);
  border-radius: 13px 0 0 13px;
}
.dsc-seg:last-child {
  clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%, 13px 50%);
  border-radius: 0 13px 13px 0;
}
.dsc-fill {
  position: absolute;
  inset: 0;
  transform-origin: left center;
  transform: scaleX(0);
  will-change: transform;
  background: linear-gradient(135deg, #3b82f6 0%, var(--accent) 100%);
  transition: background 260ms ease;
}
.dsc-seg.is-past-0 .dsc-fill { background: linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%); }
.dsc-seg.is-past-1 .dsc-fill { background: linear-gradient(135deg, #bae6fd 0%, #7dd3fc 100%); }
.dsc-seg.is-past-2 .dsc-fill { background: linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%); }
.dsc-seg.is-current .dsc-fill { background: linear-gradient(135deg, #38bdf8 0%, var(--accent) 100%); }
.dsc-inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
}
.dsc-ic {
  width: 15px;
  height: 15px;
  display: grid;
  place-items: center;
}
.dsc-lbl {
  font-size: 12.5px;
  font-weight: 640;
  letter-spacing: -0.015em;
}
.dsc-seg.is-past-0 { color: #0369a1; }
.dsc-seg.is-past-1 { color: #075985; }
.dsc-seg.is-past-2 { color: #ffffff; }
.dsc-seg.is-current { color: #ffffff; }
.dsc-track {
  margin-top: 7px;
  height: 3px;
  border-radius: 99px;
  background: rgba(15, 23, 42, 0.05);
  overflow: hidden;
}
[data-theme="dark"] .dsc-track { background: rgba(255, 255, 255, 0.08); }
.dsc-prog {
  display: block;
  height: 100%;
  width: 100%;
  border-radius: 99px;
  background: linear-gradient(90deg, #7dd3fc 0%, var(--accent) 100%);
  transform-origin: left center;
  transform: scaleX(0.25);
  will-change: transform;
}
`,
    js: `
const fxCanvas = document.getElementById('dscFx');
const fxCtx = fxCanvas.getContext('2d');
const frame = document.getElementById('dscFrame');
const segs = Array.from(document.querySelectorAll('.dsc-seg'));
const fills = [0, 1, 2, 3].map((i) => document.getElementById('dscF' + i));
const ics = [0, 1, 2, 3].map((i) => document.getElementById('dscI' + i));
const progBar = document.getElementById('dscProg');

const hollowSvg = '<svg width="12" height="12" viewBox="0 0 12 12" fill="none"><circle cx="6" cy="6" r="4" stroke="currentColor" stroke-width="1.4" opacity="0.45"/></svg>';
const activeDotSvg = '<svg width="12" height="12" viewBox="0 0 12 12" fill="none"><circle cx="6" cy="6" r="3.2" fill="#ffffff"/></svg>';
const checkSvg = '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="3.5 8.5 6.5 11.5 12.5 4.5"/></svg>';

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 2800);

const progS = new FORMA.Spring(1, { stiffness: 130, damping: 20 });
let manualTarget = -1;
let lastAuto = -1;

segs.forEach((b) => {
  b.addEventListener('pointerenter', () => {
    idle.markInput();
    const idx = Number(b.dataset.i);
    manualTarget = idx + 1;
    progS.set(manualTarget);
  });
  b.addEventListener('click', (e) => {
    e.stopPropagation();
    idle.markInput();
    const idx = Number(b.dataset.i);
    const cur = Math.round(progS.target);
    manualTarget = (idx + 1 === cur) ? ((cur % 4) + 1) : (idx + 1);
    progS.set(manualTarget);
  });
});

frame.addEventListener('click', () => {
  idle.markInput();
  manualTarget = ((Math.round(progS.target) % 4) + 1);
  progS.set(manualTarget);
});

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.cycleSpeed) || 1.0;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cw = Math.max(1, Math.round(fxCanvas.clientWidth * dpr));
  const ch = Math.max(1, Math.round(fxCanvas.clientHeight * dpr));
  if (fxCanvas.width !== cw || fxCanvas.height !== ch) { fxCanvas.width = cw; fxCanvas.height = ch; }
  fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  fxCtx.clearRect(0, 0, fxCanvas.clientWidth, fxCanvas.clientHeight);

  if (idle.idle) {
    manualTarget = -1;
    const cyc = (t * spd) % 4.6;
    const step = cyc < 1.0 ? 1 : cyc < 2.0 ? 2 : cyc < 3.1 ? 3 : 4;
    if (step !== lastAuto) {
      lastAuto = step;
      if (step === 1 && progS.value > 3.5) progS.snap(0.2);
      progS.set(step);
    }
  }

  const progress = FORMA.clamp(progS.step(dt), 0, 4);
  const activeIdx = Math.min(3, Math.floor(Math.max(0, progress - 0.001)));
  progBar.style.transform = 'scaleX(' + (progress / 4).toFixed(4) + ')';

  const sr = segs[activeIdx].getBoundingClientRect();
  if (sr.width > 0) {
    const gx = sr.left + sr.width * 0.5;
    const gy = sr.top + sr.height * 0.55;
    fxCtx.save();
    fxCtx.translate(gx, gy);
    fxCtx.scale(130 / 72, 1);
    const g = fxCtx.createRadialGradient(0, 0, 8, 0, 0, 72);
    g.addColorStop(0, 'rgba(37, 99, 235, 0.055)');
    g.addColorStop(1, 'rgba(37, 99, 235, 0)');
    fxCtx.fillStyle = g;
    fxCtx.beginPath();
    fxCtx.arc(0, 0, 72, 0, Math.PI * 2);
    fxCtx.fill();
    fxCtx.restore();
  }

  segs.forEach((seg, i) => {
    const f = FORMA.clamp(progress - i, 0, 1);
    fills[i].style.transform = 'scaleX(' + f.toFixed(4) + ')';

    const isPast = i < activeIdx && f >= 0.98;
    const isCur = i === activeIdx && f > 0.25;

    seg.classList.toggle('is-current', isCur);
    seg.classList.toggle('is-past-0', isPast && i === 0);
    seg.classList.toggle('is-past-1', isPast && i === 1);
    seg.classList.toggle('is-past-2', isPast && i === 2);

    const iconMode = isPast ? 'chk' : isCur ? 'dot' : 'hol';
    if (seg.dataset.ic !== iconMode) {
      seg.dataset.ic = iconMode;
      ics[i].innerHTML = iconMode === 'chk' ? checkSvg : iconMode === 'dot' ? activeDotSvg : hollowSvg;
    }
  });
});
`,
  },

  // 330. motion-csv-import-mapper
  {
    slug: 'motion-csv-import-mapper',
    section: 'motion',
    group: 'collab-saas',
    titleZh: 'CSV 字段映射连线微件',
    titleEn: 'CSV Column Mapper Wires',
    summaryZh: '暗黑玻璃数据映射面板以交叉流光贝塞尔连线与脉冲光点连接源列与目标 Schema 字段。',
    summaryEn: 'Dark obsidian CSV source-to-schema mapper with glowing crossed bezier wires and luminous traveling light packets.',
    tags: ['暗黑质感', '暗色模式', '微交互', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'flowSpeed', labelZh: '光流速率', labelEn: 'Wire Flow Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1 },
      { key: 'accent', labelZh: '连线光效色', labelEn: 'Wire Accent', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<div class="cim-card" id="cimCard">
  <div class="cim-head">
    <span class="cim-col-lbl mono">CSV SOURCE</span>
    <span class="cim-badge mono"><i class="cim-b-dot"></i>3 / 3 MAPPED</span>
    <span class="cim-col-lbl mono">SCHEMA TARGET</span>
  </div>
  <div class="cim-body" id="cimBody">
    <div class="cim-list">
      <button class="cim-node src active" data-s="0" type="button">
        <span class="cim-field mono">email_addr</span>
        <span class="cim-type mono">str</span>
        <span class="cim-port"></span>
      </button>
      <button class="cim-node src" data-s="1" type="button">
        <span class="cim-field mono">full_name</span>
        <span class="cim-type mono">str</span>
        <span class="cim-port"></span>
      </button>
      <button class="cim-node src" data-s="2" type="button">
        <span class="cim-field mono">created_at</span>
        <span class="cim-type mono">iso</span>
        <span class="cim-port"></span>
      </button>
    </div>
    <canvas class="cim-canvas" id="cimCanvas"></canvas>
    <div class="cim-list">
      <button class="cim-node dst" data-d="0" type="button">
        <span class="cim-port"></span>
        <span class="cim-field mono">user.name</span>
        <span class="cim-type mono">txt</span>
      </button>
      <button class="cim-node dst active" data-d="1" type="button">
        <span class="cim-port"></span>
        <span class="cim-field mono">user.email</span>
        <span class="cim-type mono">eml</span>
      </button>
      <button class="cim-node dst" data-d="2" type="button">
        <span class="cim-port"></span>
        <span class="cim-field mono">joined_at</span>
        <span class="cim-type mono">utc</span>
      </button>
    </div>
  </div>
</div>
`,
    css: `
body { background: #050608; }
.cim-card {
  position: relative;
  width: min(512px, 92vw);
  padding: 20px 22px 22px;
  border-radius: 22px;
  background: linear-gradient(180deg, #121826 0%, #0a0e17 100%);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 28px 72px rgba(0, 0, 0, 0.74), inset 0 1px 0 rgba(255, 255, 255, 0.09);
  overflow: hidden;
  cursor: pointer;
}
.cim-head {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
}
.cim-col-lbl {
  font-size: 10px;
  font-weight: 650;
  letter-spacing: 0.09em;
  color: #64748b;
}
.cim-badge {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(59, 130, 246, 0.14);
  border: 1px solid rgba(96, 165, 250, 0.34);
  color: #93c5fd;
  font-size: 10px;
  font-weight: 660;
  letter-spacing: 0.06em;
}
.cim-b-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #60a5fa;
  box-shadow: 0 0 10px #60a5fa;
}
.cim-body {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 1fr 128px 1fr;
  align-items: center;
}
.cim-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.cim-node {
  position: relative;
  height: 46px;
  padding: 0 13px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.04);
  color: #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 7px;
  cursor: pointer;
  transition: border-color 180ms ease, background-color 180ms ease, box-shadow 180ms ease;
}
.cim-node:hover,
.cim-node.active {
  border-color: color-mix(in srgb, var(--accent) 68%, transparent);
  background: color-mix(in srgb, var(--accent) 16%, rgba(255, 255, 255, 0.03));
  box-shadow: 0 0 22px color-mix(in srgb, var(--accent) 22%, transparent);
}
.cim-field { font-size: 12.5px; font-weight: 560; color: #f1f5f9; }
.cim-type {
  font-size: 10px;
  color: #93c5fd;
  background: rgba(59, 130, 246, 0.16);
  border: 1px solid rgba(96, 165, 250, 0.28);
  padding: 2px 7px;
  border-radius: 6px;
}
.cim-port {
  position: absolute;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #93c5fd;
  border: 1.8px solid #0b0f18;
  box-shadow: 0 0 12px var(--accent);
}
.cim-node.src .cim-port { right: -4.5px; }
.cim-node.dst .cim-port { left: -4.5px; }
.cim-canvas {
  width: 128px;
  height: 166px;
  display: block;
  overflow: visible;
}
`,
    js: `
const canvas = document.getElementById('cimCanvas');
const ctx = canvas.getContext('2d');
const srcBtns = Array.from(document.querySelectorAll('.cim-node.src'));
const dstBtns = Array.from(document.querySelectorAll('.cim-node.dst'));
const ys = [23, 83, 143];

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 2800);

let mapping = [1, 0, 2];
let activeSrc = 0;
let lastAuto = -1;
const ySprings = mapping.map((dstIdx) => new FORMA.Spring(ys[dstIdx], { stiffness: 250, damping: 23 }));

function syncActiveClasses() {
  srcBtns.forEach((s, idx) => s.classList.toggle('active', idx === activeSrc));
  dstBtns.forEach((d, idx) => d.classList.toggle('active', idx === mapping[activeSrc]));
}

function applyMapping(next) {
  mapping = next.slice();
  mapping.forEach((dstIdx, srcIdx) => ySprings[srcIdx].set(ys[dstIdx]));
  syncActiveClasses();
}

srcBtns.forEach((b, i) => {
  b.addEventListener('pointerenter', () => {
    idle.markInput();
    activeSrc = i;
    syncActiveClasses();
  });
  b.addEventListener('click', (e) => {
    e.stopPropagation();
    idle.markInput();
    activeSrc = i;
    syncActiveClasses();
  });
});

dstBtns.forEach((b, dIdx) => {
  b.addEventListener('pointerenter', () => {
    idle.markInput();
    const sIdx = mapping.indexOf(dIdx);
    if (sIdx !== -1) { activeSrc = sIdx; syncActiveClasses(); }
  });
  b.addEventListener('click', (e) => {
    e.stopPropagation();
    idle.markInput();
    const other = mapping.indexOf(dIdx);
    const prev = mapping[activeSrc];
    const next = mapping.slice();
    next[activeSrc] = dIdx;
    if (other !== -1) next[other] = prev;
    applyMapping(next);
  });
});

document.getElementById('cimCard').addEventListener('pointermove', (e) => {
  const r = document.getElementById('cimBody').getBoundingClientRect();
  const relY = FORMA.clamp((e.clientY - r.top) / Math.max(1, r.height), 0, 0.99);
  const idx = Math.floor(relY * 3);
  if (idx !== activeSrc) {
    idle.markInput();
    activeSrc = idx;
    syncActiveClasses();
  }
});

document.getElementById('cimCard').addEventListener('click', () => {
  idle.markInput();
  applyMapping(mapping[0] === 1 ? [0, 1, 2] : [1, 0, 2]);
});

function evalCubic(u, p0, p1, p2, p3) {
  const m = 1 - u;
  return m * m * m * p0 + 3 * m * m * u * p1 + 3 * m * u * u * p2 + u * u * u * p3;
}

syncActiveClasses();

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.flowSpeed) || 1.0;

  if (idle.idle) {
    const step = Math.floor(t * 0.72) % 3;
    if (step !== lastAuto) {
      lastAuto = step;
      activeSrc = step;
      syncActiveClasses();
    }
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = 128;
  const H = 166;
  const cw = Math.round(W * dpr);
  const ch = Math.round(H * dpr);
  if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);

  const glow = ctx.createRadialGradient(W * 0.5, H * 0.5, 6, W * 0.5, H * 0.5, 76);
  glow.addColorStop(0, 'rgba(59, 130, 246, 0.24)');
  glow.addColorStop(1, 'rgba(37, 99, 235, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  for (let i = 0; i < 3; i++) {
    const y0 = ys[i];
    const y1 = ySprings[i].step(dt);
    const isAct = i === activeSrc;

    ctx.save();
    ctx.strokeStyle = isAct ? 'rgba(96, 165, 250, 0.85)' : 'rgba(96, 165, 250, 0.34)';
    ctx.lineWidth = isAct ? 2.4 : 1.7;
    if (isAct) {
      ctx.shadowColor = '#3b82f6';
      ctx.shadowBlur = 12;
    }
    ctx.beginPath();
    ctx.moveTo(0, y0);
    ctx.bezierCurveTo(58, y0, 70, y1, W, y1);
    ctx.stroke();
    ctx.restore();

    const u = (t * 0.62 * spd + i * 0.33) % 1;
    for (let k = 6; k >= 0; k--) {
      const uk = Math.max(0, u - k * 0.025);
      const ox = evalCubic(uk, 0, 58, 70, W);
      const oy = evalCubic(uk, y0, y0, y1, y1);
      const a = (1 - k / 7) * (isAct ? 0.95 : 0.65);
      const r = (1 - k / 8) * (isAct ? 4.4 : 3.2);
      ctx.save();
      ctx.fillStyle = k === 0 ? '#f0f9ff' : 'rgba(96, 165, 250, ' + a.toFixed(3) + ')';
      if (k === 0) {
        ctx.shadowColor = '#60a5fa';
        ctx.shadowBlur = 14;
      }
      ctx.beginPath();
      ctx.arc(ox, oy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
});
`,
  },

  // 331. motion-row-density-toggle
  {
    slug: 'motion-row-density-toggle',
    section: 'motion',
    group: 'collab-saas',
    titleZh: '表格紧凑舒适行高切钮',
    titleEn: 'Table Row Density Toggle',
    summaryZh: '三行精炼 SaaS 数据表配合底部 Compact / Default / Cozy 弹簧分段切钮平滑过渡行高与信息密度。',
    summaryEn: 'Crisp white 3-row SaaS table paired with a bottom Compact / Default / Cozy density switcher smoothly animating row height.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '行高弹力', labelEn: 'Row Spring', type: 'range', defaultValue: 260, min: 150, max: 460, step: 20 },
      { key: 'accent', labelZh: '高亮色', labelEn: 'Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<canvas class="rdt-fx" id="rdtFx"></canvas>
<div class="rdt-wrap" id="rdtWrap">
  <div class="rdt-card" id="rdtCard">
    <div class="rdt-row is-hi" data-r="0">
      <span class="rdt-av is-blue">DT</span>
      <div class="rdt-meta">
        <div class="rdt-title">Design Tokens</div>
        <div class="rdt-sub">24 variables · Synced</div>
      </div>
      <span class="rdt-metric mono">12 ms</span>
      <span class="rdt-badge is-live"><i></i>Live</span>
    </div>
    <div class="rdt-row" data-r="1">
      <span class="rdt-av">MC</span>
      <div class="rdt-meta">
        <div class="rdt-title">Motion Curves</div>
        <div class="rdt-sub">Spring 60fps · Active</div>
      </div>
      <span class="rdt-metric mono">99.8%</span>
      <span class="rdt-badge"><i></i>Ready</span>
    </div>
    <div class="rdt-row" data-r="2">
      <span class="rdt-av">LG</span>
      <div class="rdt-meta">
        <div class="rdt-title">Layout Grid</div>
        <div class="rdt-sub">12 columns · Adaptive</div>
      </div>
      <span class="rdt-metric mono">4.2 kb</span>
      <span class="rdt-badge"><i></i>Synced</span>
    </div>
  </div>

  <div class="rdt-seg" id="rdtSeg">
    <div class="rdt-thumb" id="rdtThumb"></div>
    <button class="rdt-btn active" data-i="0" type="button">
      <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="1.5" y1="3.5" x2="10.5" y2="3.5"/><line x1="1.5" y1="6" x2="10.5" y2="6"/><line x1="1.5" y1="8.5" x2="10.5" y2="8.5"/></svg>
      <span>Compact</span>
    </button>
    <button class="rdt-btn" data-i="1" type="button">
      <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="1.5" y1="2.5" x2="10.5" y2="2.5"/><line x1="1.5" y1="6" x2="10.5" y2="6"/><line x1="1.5" y1="9.5" x2="10.5" y2="9.5"/></svg>
      <span>Default</span>
    </button>
    <button class="rdt-btn" data-i="2" type="button">
      <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="1.5" y="2" width="9" height="3" rx="1"/><rect x="1.5" y="7" width="9" height="3" rx="1"/></svg>
      <span>Cozy</span>
    </button>
  </div>
</div>
`,
    css: `
body { background: #f8f9fb; }
[data-theme="dark"] body, body[data-theme="dark"] { background: #050608; }
.rdt-fx {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.rdt-wrap {
  position: relative;
  z-index: 1;
  width: min(464px, 92vw);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
}
.rdt-card {
  width: 100%;
  border-radius: 20px;
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow: 0 18px 44px rgba(37, 99, 235, 0.08), 0 3px 10px rgba(15, 23, 42, 0.04);
  overflow: hidden;
}
[data-theme="dark"] .rdt-card {
  background: #141821;
  border-color: rgba(255, 255, 255, 0.1);
  box-shadow: 0 22px 52px rgba(0, 0, 0, 0.56);
}
.rdt-row {
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 0 18px;
  height: 44px;
  border-bottom: 1px solid rgba(15, 23, 42, 0.06);
  cursor: pointer;
  transition: background-color 180ms ease;
}
[data-theme="dark"] .rdt-row { border-bottom-color: rgba(255, 255, 255, 0.07); }
.rdt-row:last-child { border-bottom: 0; }
.rdt-row:hover, .rdt-row.is-hi { background: color-mix(in srgb, var(--accent) 7%, #f5f9ff); }
[data-theme="dark"] .rdt-row:hover, [data-theme="dark"] .rdt-row.is-hi { background: color-mix(in srgb, var(--accent) 14%, transparent); }
.rdt-av {
  width: 30px;
  height: 30px;
  border-radius: 9px;
  flex-shrink: 0;
  background: #f1f5f9;
  color: #64748b;
  font-size: 10.5px;
  font-weight: 700;
  display: grid;
  place-items: center;
  transition: background-color 200ms ease, color 200ms ease;
}
.rdt-row.is-hi .rdt-av, .rdt-av.is-blue {
  background: color-mix(in srgb, var(--accent) 13%, #eff6ff);
  color: var(--accent);
}
[data-theme="dark"] .rdt-av { background: rgba(255, 255, 255, 0.08); color: #cbd5e1; }
.rdt-meta {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.rdt-title {
  font-size: 13.5px;
  font-weight: 620;
  color: #0f172a;
  line-height: 1.25;
}
[data-theme="dark"] .rdt-title { color: #f8fafc; }
.rdt-sub {
  font-size: 11.5px;
  color: #94a3b8;
  line-height: 1.3;
  overflow: hidden;
  will-change: height, opacity;
}
.rdt-metric {
  font-size: 12px;
  color: #64748b;
  font-variant-numeric: tabular-nums;
}
.rdt-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 24px;
  padding: 0 10px;
  border-radius: 999px;
  background: #f1f5f9;
  color: #475569;
  font-size: 11px;
  font-weight: 600;
}
.rdt-badge i {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #64748b;
}
.rdt-badge.is-live {
  background: color-mix(in srgb, var(--accent) 12%, #eff6ff);
  color: var(--accent);
}
.rdt-badge.is-live i { background: var(--accent); }
[data-theme="dark"] .rdt-badge { background: rgba(255, 255, 255, 0.08); color: #cbd5e1; }
.rdt-seg {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, 88px);
  padding: 4px;
  border-radius: 14px;
  background: #f1f5f9;
  border: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.05);
}
[data-theme="dark"] .rdt-seg { background: #141821; border-color: rgba(255, 255, 255, 0.1); }
.rdt-thumb {
  position: absolute;
  top: 4px;
  left: 4px;
  width: 88px;
  height: calc(100% - 8px);
  border-radius: 10px;
  background: #ffffff;
  border: 1px solid color-mix(in srgb, var(--accent) 22%, rgba(15, 23, 42, 0.06));
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.14);
  pointer-events: none;
  will-change: transform;
}
[data-theme="dark"] .rdt-thumb { background: #22293a; border-color: rgba(255, 255, 255, 0.12); }
.rdt-btn {
  position: relative;
  z-index: 1;
  height: 32px;
  border: 0;
  background: transparent;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  font-size: 12px;
  font-weight: 560;
  color: #64748b;
  transition: color 180ms ease;
}
.rdt-btn.active { color: #0f172a; font-weight: 660; }
.rdt-btn.active svg { color: var(--accent); }
[data-theme="dark"] .rdt-btn.active { color: #f8fafc; }
`,
    js: `
const fxCanvas = document.getElementById('rdtFx');
const fxCtx = fxCanvas.getContext('2d');
const wrap = document.getElementById('rdtWrap');
const card = document.getElementById('rdtCard');
const btns = Array.from(document.querySelectorAll('.rdt-btn'));
const thumb = document.getElementById('rdtThumb');
const rows = Array.from(document.querySelectorAll('.rdt-row'));
const subs = Array.from(document.querySelectorAll('.rdt-sub'));
const heights = [42, 58, 72];

let params = Object.assign({}, FORMA.params);
const thumbS = new FORMA.Spring(0, { stiffness: 320, damping: 25 });
const rowHS = new FORMA.Spring(42, { stiffness: Number(params.stiffness) || 260, damping: 24 });
const subS = new FORMA.Spring(0, { stiffness: 260, damping: 24 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  rowHS.stiffness = Number(params.stiffness) || 260;
});

const idle = FORMA.createIdleController(stage, 2800);
let mode = 0;
let hiRow = 0;
let lastAuto = -1;

function setMode(i) {
  mode = ((i % 3) + 3) % 3;
  btns.forEach((b, idx) => b.classList.toggle('active', idx === mode));
  thumbS.set(mode);
  rowHS.set(heights[mode]);
  subS.set(mode === 0 ? 0 : 1);
}

function setHiRow(r) {
  hiRow = r;
  rows.forEach((el, idx) => el.classList.toggle('is-hi', idx === hiRow));
}

rows.forEach((r, idx) => {
  r.addEventListener('pointerenter', () => {
    idle.markInput();
    setHiRow(idx);
  });
});

btns.forEach((b) => {
  b.addEventListener('pointerenter', () => {
    idle.markInput();
    setMode(Number(b.dataset.i));
  });
  b.addEventListener('click', (e) => {
    e.stopPropagation();
    idle.markInput();
    setMode(Number(b.dataset.i));
  });
});

card.addEventListener('pointermove', (e) => {
  const r = card.getBoundingClientRect();
  const idx = Math.min(2, Math.max(0, Math.floor(((e.clientY - r.top) / Math.max(1, r.height)) * 3)));
  if (idx !== hiRow) {
    idle.markInput();
    setHiRow(idx);
  }
});

wrap.addEventListener('click', () => {
  idle.markInput();
  setMode((mode + 1) % 3);
});

setMode(0);
thumbS.snap(0);
rowHS.snap(heights[0]);
subS.snap(0);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cw = Math.max(1, Math.round(fxCanvas.clientWidth * dpr));
  const ch = Math.max(1, Math.round(fxCanvas.clientHeight * dpr));
  if (fxCanvas.width !== cw || fxCanvas.height !== ch) { fxCanvas.width = cw; fxCanvas.height = ch; }
  fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  fxCtx.clearRect(0, 0, fxCanvas.clientWidth, fxCanvas.clientHeight);

  if (idle.idle) {
    const cyc = t % 5.0;
    const step = cyc < 1.1 ? 0 : cyc < 3.0 ? 1 : 2;
    if (step !== lastAuto) {
      lastAuto = step;
      setMode(step);
      setHiRow(step % 3);
    }
  }
  const tx = thumbS.step(dt);
  thumb.style.transform = 'translateX(' + (tx * 88).toFixed(2) + 'px)';
  const h = rowHS.step(dt);
  const sv = FORMA.clamp(subS.step(dt), 0, 1);
  const subOp = FORMA.clamp((sv - 0.35) * 1.65, 0, 1);
  rows.forEach((r) => { r.style.height = h.toFixed(1) + 'px'; });
  subs.forEach((s) => {
    s.style.height = (sv * 15).toFixed(1) + 'px';
    s.style.opacity = subOp.toFixed(3);
  });

  const cr = card.getBoundingClientRect();
  if (cr.width > 0) {
    const cx = cr.left + cr.width * 0.5;
    const cy = cr.top + cr.height * 0.55;
    const rx = cr.width * 0.65;
    const ry = cr.height * 0.72;
    fxCtx.save();
    fxCtx.translate(cx, cy);
    fxCtx.scale(rx / Math.max(1, ry), 1);
    const g = fxCtx.createRadialGradient(0, 0, 12, 0, 0, ry);
    g.addColorStop(0, 'rgba(37, 99, 235, 0.04)');
    g.addColorStop(1, 'rgba(37, 99, 235, 0)');
    fxCtx.fillStyle = g;
    fxCtx.beginPath();
    fxCtx.arc(0, 0, ry, 0, Math.PI * 2);
    fxCtx.fill();
    fxCtx.restore();
  }
});
`,
  },

  // 332. motion-saved-view-tabs
  {
    slug: 'motion-saved-view-tabs',
    section: 'motion',
    group: 'collab-saas',
    titleZh: '视图预设筛选标签栏',
    titleEn: 'Saved Filter View Tabs',
    summaryZh: '暗黑玻璃胶囊筛选栏配备蓝宝石发光滑动背板，平滑切换 All Items、Active 与 Mine 视图。',
    summaryEn: 'Dark obsidian filter tab capsule (All Items / Active 12 / Mine 4) with luminous sapphire sliding glass pill.',
    tags: ['暗黑质感', '暗色模式', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'stiffness', labelZh: '滑移刚度', labelEn: 'Glide Spring', type: 'range', defaultValue: 300, min: 160, max: 520, step: 20 },
      { key: 'accent', labelZh: '激活高亮', labelEn: 'Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<canvas class="svt-canvas" id="svtCanvas"></canvas>
<div class="svt-wrap">
  <div class="svt-bar" id="svtBar">
    <div class="svt-pill" id="svtPill"></div>
    <button class="svt-tab active" data-i="0" type="button">
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="2" width="4.8" height="4.8" rx="1"/><rect x="9.2" y="2" width="4.8" height="4.8" rx="1"/><rect x="2" y="9.2" width="4.8" height="4.8" rx="1"/><rect x="9.2" y="9.2" width="4.8" height="4.8" rx="1"/></svg>
      <span>All Items</span>
    </button>
    <button class="svt-tab" data-i="1" type="button">
      <i class="svt-dot"></i>
      <span>Active</span>
      <b class="svt-cnt mono">12</b>
    </button>
    <button class="svt-tab" data-i="2" type="button">
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="8" cy="5.2" r="2.6"/><path d="M3.2 13.4c.7-2.4 2.6-3.6 4.8-3.6s4.1 1.2 4.8 3.6"/></svg>
      <span>Mine</span>
      <b class="svt-cnt mono">4</b>
    </button>
  </div>
</div>
`,
    css: `
body { background: #040507; }
.svt-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.svt-wrap {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
}
.svt-bar {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
  border-radius: 22px;
  background: linear-gradient(180deg, #161c2a 0%, #0b0f18 100%);
  border: 1px solid rgba(255, 255, 255, 0.11);
  box-shadow: 0 28px 68px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.11);
}
.svt-pill {
  position: absolute;
  top: 8px;
  left: 8px;
  height: calc(100% - 16px);
  width: 132px;
  border-radius: 14px;
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 30%, #152544) 0%, color-mix(in srgb, var(--accent) 18%, #0b152a) 100%);
  border: 1.5px solid color-mix(in srgb, var(--accent) 68%, rgba(147, 197, 253, 0.4));
  box-shadow: 0 6px 26px color-mix(in srgb, var(--accent) 36%, transparent), inset 0 1px 0 rgba(147, 197, 253, 0.36);
  pointer-events: none;
  will-change: transform, width;
}
.svt-tab {
  position: relative;
  z-index: 1;
  height: 46px;
  padding: 0 22px;
  border: 0;
  border-radius: 14px;
  background: transparent;
  color: #94a3b8;
  font-size: 14px;
  font-weight: 560;
  display: inline-flex;
  align-items: center;
  gap: 9px;
  cursor: pointer;
  white-space: nowrap;
  transition: color 200ms ease;
}
.svt-tab:hover { color: #e2e8f0; }
.svt-tab.active { color: #ffffff; font-weight: 640; }
.svt-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #64748b;
  transition: background-color 200ms ease, box-shadow 200ms ease;
}
.svt-tab.active .svt-dot {
  background: #93c5fd;
  box-shadow: 0 0 10px #93c5fd;
}
.svt-cnt {
  min-width: 24px;
  height: 24px;
  padding: 0 7px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  color: #94a3b8;
  font-size: 11.5px;
  font-weight: 660;
  display: grid;
  place-items: center;
  transition: background-color 200ms ease, color 200ms ease, box-shadow 200ms ease;
}
.svt-tab.active .svt-cnt {
  background: linear-gradient(180deg, #3b82f6 0%, var(--accent) 100%);
  color: #ffffff;
  box-shadow: 0 0 14px color-mix(in srgb, var(--accent) 60%, transparent);
}
`,
    js: `
const canvas = document.getElementById('svtCanvas');
const ctx = canvas.getContext('2d');
const bar = document.getElementById('svtBar');
const pill = document.getElementById('svtPill');
const tabs = Array.from(document.querySelectorAll('.svt-tab'));

let params = Object.assign({}, FORMA.params);
const xS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 300, damping: 25 });
const wS = new FORMA.Spring(132, { stiffness: Number(params.stiffness) || 300, damping: 25 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  const k = Number(params.stiffness) || 300;
  xS.stiffness = k;
  wS.stiffness = k;
});

const idle = FORMA.createIdleController(stage, 2600);
let active = 0;
let lastAuto = -1;
let didInit = false;

function pick(i, snap) {
  active = ((i % 3) + 3) % 3;
  tabs.forEach((t, idx) => t.classList.toggle('active', idx === active));
  const br = bar.getBoundingClientRect();
  const tr = tabs[active].getBoundingClientRect();
  if (!tr.width) return;
  const tx = tr.left - br.left - 8;
  const tw = tr.width;
  if (snap) { xS.snap(tx); wS.snap(tw); }
  else { xS.set(tx); wS.set(tw); }
}

tabs.forEach((t) => {
  t.addEventListener('pointerenter', () => {
    idle.markInput();
    pick(Number(t.dataset.i), false);
  });
  t.addEventListener('click', (e) => {
    e.stopPropagation();
    idle.markInput();
    const idx = Number(t.dataset.i);
    pick(idx === active ? (active + 1) % 3 : idx, false);
  });
});

bar.addEventListener('click', () => {
  idle.markInput();
  pick((active + 1) % 3, false);
});

pick(0, true);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (!didInit && tabs[0].getBoundingClientRect().width > 0) {
    didInit = true;
    pick(0, true);
  }
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cw = Math.max(1, Math.round(canvas.clientWidth * dpr));
  const ch = Math.max(1, Math.round(canvas.clientHeight * dpr));
  if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);

  if (idle.idle) {
    const cyc = t % 4.6;
    const step = cyc < 0.85 ? 0 : cyc < 2.9 ? 1 : 2;
    if (step !== lastAuto) {
      lastAuto = step;
      pick(step, false);
    }
  }
  const x = xS.step(dt);
  const w = wS.step(dt);
  pill.style.transform = 'translateX(' + x.toFixed(2) + 'px)';
  pill.style.width = Math.max(70, w).toFixed(1) + 'px';

  const pr = pill.getBoundingClientRect();
  if (pr.width > 0) {
    const gx = pr.left + pr.width * 0.5;
    const gy = pr.top + pr.height * 0.5;
    const breath = 1 + 0.08 * Math.sin(t * 3.4);
    const rx = 135 * breath;
    const ry = 88 * breath;
    ctx.save();
    ctx.translate(gx, gy);
    ctx.scale(rx / ry, 1);
    const g = ctx.createRadialGradient(0, 0, 8, 0, 0, ry);
    g.addColorStop(0, 'rgba(59, 130, 246, 0.36)');
    g.addColorStop(0.55, 'rgba(37, 99, 235, 0.13)');
    g.addColorStop(1, 'rgba(37, 99, 235, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, ry, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
});
`,
  },

  // 333. motion-audit-timeline-row
  {
    slug: 'motion-audit-timeline-row',
    section: 'motion',
    group: 'collab-saas',
    titleZh: '审计日志时间轴展开卡',
    titleEn: 'Audit Log Timeline Row',
    summaryZh: '纵向审计事件时间轴依序激活并展开冰蓝色高亮面板，呈现精确 UTC 时间戳与提交摘要。',
    summaryEn: 'Clean white vertical audit timeline cycling smoothly through events with ice-blue highlight card and monospace metadata chips.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '展开弹力', labelEn: 'Expand Spring', type: 'range', defaultValue: 260, min: 150, max: 440, step: 20 },
      { key: 'accent', labelZh: '节点高亮', labelEn: 'Node Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<canvas class="atr-fx" id="atrFx"></canvas>
<div class="atr-card" id="atrCard">
  <div class="atr-rail"></div>
  <div class="atr-list">
    <button class="atr-item" data-i="0" type="button">
      <span class="atr-node"><i class="atr-ring"></i><i class="atr-dot"></i></span>
      <div class="atr-main">
        <div class="atr-top">
          <span class="atr-title">Published v2.4</span>
          <span class="atr-tag mono">LIVE</span>
          <span class="atr-ago">2m ago</span>
        </div>
        <div class="atr-detail">
          <div class="atr-detail-in">
            <span class="atr-utc mono">• 14:22:08 UTC</span>
            <span class="atr-chip mono">sha 8f3a1c</span>
          </div>
        </div>
      </div>
    </button>
    <button class="atr-item" data-i="1" type="button">
      <span class="atr-node"><i class="atr-ring"></i><i class="atr-dot"></i></span>
      <div class="atr-main">
        <div class="atr-top">
          <span class="atr-title">Updated Tokens</span>
          <span class="atr-tag mono">SYNC</span>
          <span class="atr-ago">6m ago</span>
        </div>
        <div class="atr-detail">
          <div class="atr-detail-in">
            <span class="atr-utc mono">• 14:18:41 UTC</span>
            <span class="atr-chip mono">18 vars</span>
          </div>
        </div>
      </div>
    </button>
    <button class="atr-item" data-i="2" type="button">
      <span class="atr-node"><i class="atr-ring"></i><i class="atr-dot"></i></span>
      <div class="atr-main">
        <div class="atr-top">
          <span class="atr-title">Verified Build</span>
          <span class="atr-tag mono">PASS</span>
          <span class="atr-ago">9m ago</span>
        </div>
        <div class="atr-detail">
          <div class="atr-detail-in">
            <span class="atr-utc mono">• 14:15:12 UTC</span>
            <span class="atr-chip mono">0 errors</span>
          </div>
        </div>
      </div>
    </button>
  </div>
</div>
`,
    css: `
body { background: #ffffff; }
[data-theme="dark"] body, body[data-theme="dark"] { background: #050608; }
.atr-fx {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.atr-card {
  position: relative;
  z-index: 1;
  width: min(448px, 90vw);
  padding: 16px;
  border-radius: 22px;
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow: 0 20px 50px rgba(37, 99, 235, 0.08), 0 4px 12px rgba(15, 23, 42, 0.04);
}
[data-theme="dark"] .atr-card {
  background: #141821;
  border-color: rgba(255, 255, 255, 0.1);
  box-shadow: 0 22px 52px rgba(0, 0, 0, 0.56);
}
.atr-rail {
  position: absolute;
  left: 39px;
  top: 38px;
  bottom: 38px;
  width: 1.6px;
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 44%, #e2e8f0), rgba(148, 163, 184, 0.25));
}
.atr-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.atr-item {
  position: relative;
  z-index: 1;
  width: 100%;
  padding: 13px 14px;
  border-radius: 15px;
  border: 1px solid transparent;
  background: transparent;
  display: flex;
  align-items: flex-start;
  gap: 14px;
  cursor: pointer;
  text-align: left;
  transition: background-color 220ms ease, border-color 220ms ease, box-shadow 220ms ease;
}
.atr-item.active {
  background: color-mix(in srgb, var(--accent) 6.5%, #f7fbff);
  border-color: color-mix(in srgb, var(--accent) 22%, transparent);
  box-shadow: 0 6px 18px color-mix(in srgb, var(--accent) 8%, transparent);
}
[data-theme="dark"] .atr-item.active {
  background: color-mix(in srgb, var(--accent) 15%, rgba(255, 255, 255, 0.02));
}
.atr-node {
  position: relative;
  width: 20px;
  height: 20px;
  margin-top: 1px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
}
.atr-ring {
  position: absolute;
  inset: -3px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--accent) 20%, transparent);
  transform: scale(0.4);
  opacity: 0;
  transition: transform 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease;
}
.atr-item.active .atr-ring { transform: scale(1); opacity: 1; }
.atr-dot {
  position: relative;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #cbd5e1;
  transition: background-color 220ms ease, transform 220ms ease;
}
.atr-item.active .atr-dot {
  background: var(--accent);
  transform: scale(1.18);
  box-shadow: 0 0 10px color-mix(in srgb, var(--accent) 60%, transparent);
}
.atr-main { flex: 1; min-width: 0; }
.atr-top {
  display: flex;
  align-items: center;
  gap: 9px;
}
.atr-title {
  font-size: 14.5px;
  font-weight: 560;
  color: #475569;
  margin-right: auto;
  transition: color 200ms ease;
}
.atr-item.active .atr-title { color: #0f172a; font-weight: 660; }
[data-theme="dark"] .atr-title { color: #94a3b8; }
[data-theme="dark"] .atr-item.active .atr-title { color: #f8fafc; }
.atr-tag {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.04em;
  padding: 2.5px 8px;
  border-radius: 7px;
  background: #f1f5f9;
  color: #64748b;
  transition: background-color 220ms ease, color 220ms ease;
}
.atr-item.active .atr-tag {
  background: color-mix(in srgb, var(--accent) 15%, #eff6ff);
  color: var(--accent);
}
[data-theme="dark"] .atr-tag { background: rgba(255, 255, 255, 0.08); color: #94a3b8; }
.atr-ago { font-size: 11.5px; color: #94a3b8; min-width: 44px; text-align: right; }
.atr-detail {
  overflow: hidden;
  height: 0;
  opacity: 0;
  will-change: height, opacity;
}
.atr-detail-in {
  padding-top: 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.atr-utc { font-size: 11.5px; color: #64748b; }
.atr-chip {
  font-size: 11px;
  font-weight: 620;
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 10%, #ffffff);
  border: 1px solid color-mix(in srgb, var(--accent) 26%, transparent);
  padding: 3px 9px;
  border-radius: 8px;
}
[data-theme="dark"] .atr-chip { background: color-mix(in srgb, var(--accent) 20%, #0f172a); color: #93c5fd; }
`,
    js: `
const fxCanvas = document.getElementById('atrFx');
const fxCtx = fxCanvas.getContext('2d');
const items = Array.from(document.querySelectorAll('.atr-item'));
const details = items.map((el) => el.querySelector('.atr-detail'));

let params = Object.assign({}, FORMA.params);
const k0 = Number(params.stiffness) || 260;
const springs = items.map((_, i) => new FORMA.Spring(i === 2 ? 1 : 0, { stiffness: k0, damping: 24 }));

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  const k = Number(params.stiffness) || 260;
  springs.forEach((s) => (s.stiffness = k));
});

const idle = FORMA.createIdleController(stage, 2800);
let activeIdx = 2;
let lastAuto = -1;

function setActive(idx) {
  activeIdx = ((idx % 3) + 3) % 3;
  items.forEach((el, i) => {
    el.classList.toggle('active', i === activeIdx);
    springs[i].set(i === activeIdx ? 1 : 0);
  });
}

items.forEach((el, idx) => {
  el.addEventListener('pointerenter', () => {
    idle.markInput();
    setActive(idx);
  });
  el.addEventListener('click', (e) => {
    e.stopPropagation();
    idle.markInput();
    setActive(idx === activeIdx ? (activeIdx + 1) % 3 : idx);
  });
});

setActive(2);
springs[2].snap(1);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cw = Math.max(1, Math.round(fxCanvas.clientWidth * dpr));
  const ch = Math.max(1, Math.round(fxCanvas.clientHeight * dpr));
  if (fxCanvas.width !== cw || fxCanvas.height !== ch) { fxCanvas.width = cw; fxCanvas.height = ch; }
  fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  fxCtx.clearRect(0, 0, fxCanvas.clientWidth, fxCanvas.clientHeight);

  if (idle.idle) {
    const cyc = t % 4.5;
    const step = cyc < 0.8 ? 2 : cyc < 2.6 ? 0 : 1;
    if (step !== lastAuto) {
      lastAuto = step;
      setActive(step);
    }
  }
  springs.forEach((s, i) => {
    const v = FORMA.clamp(s.step(dt), 0, 1.03);
    details[i].style.height = (Math.max(0, v) * 34).toFixed(1) + 'px';
    details[i].style.opacity = FORMA.clamp(v * 1.25, 0, 1).toFixed(3);
  });

  const ar = items[activeIdx].getBoundingClientRect();
  if (ar.width > 0) {
    const gx = ar.left + ar.width * 0.5;
    const gy = ar.top + ar.height * 0.5;
    const rx = ar.width * 0.62;
    const ry = ar.height * 1.15;
    fxCtx.save();
    fxCtx.translate(gx, gy);
    fxCtx.scale(rx / Math.max(1, ry), 1);
    const g = fxCtx.createRadialGradient(0, 0, 8, 0, 0, ry);
    g.addColorStop(0, 'rgba(37, 99, 235, 0.045)');
    g.addColorStop(1, 'rgba(37, 99, 235, 0)');
    fxCtx.fillStyle = g;
    fxCtx.beginPath();
    fxCtx.arc(0, 0, ry, 0, Math.PI * 2);
    fxCtx.fill();
    fxCtx.restore();
  }
});
`,
  },

  // 334. motion-sla-breach-timer
  {
    slug: 'motion-sla-breach-timer',
    section: 'motion',
    group: 'collab-saas',
    titleZh: '工单 SLA 响应倒计时条',
    titleEn: 'Ticket SLA Countdown Bar',
    summaryZh: '暗黑玻璃 SLA 倒计时微件实时读秒，搭配蓝宝石发光进度条与高亮前导光珠脉冲，支持悬停预览与点击拖拽模拟。',
    summaryEn: 'Dark obsidian SLA First Response countdown widget with ticking HH:MM:SS clock, interactive scrubbing and luminous sapphire-cyan progress comet.',
    tags: ['暗黑质感', '暗色模式', '微交互', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'drainSpeed', labelZh: '倒计时倍率', labelEn: 'Drain Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1 },
      { key: 'accent', labelZh: '进度光效色', labelEn: 'Bar Accent', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<canvas class="sla-canvas" id="slaCanvas"></canvas>
<div class="sla-wrap">
  <div class="sla-card" id="slaCard" role="button" tabindex="0" aria-label="Scrub or cycle SLA countdown">
    <div class="sla-top">
      <div class="sla-left">
        <div class="sla-head">
          <span class="sla-dot" id="slaDot"></span>
          <span class="sla-title">First Response</span>
        </div>
        <div class="sla-sub" id="slaSub">SLA Target · 72% remaining</div>
      </div>
      <div class="sla-clock mono" id="slaClock">00:18:44</div>
    </div>
    <div class="sla-track" id="slaTrack">
      <div class="sla-fill" id="slaFill">
        <span class="sla-spark" id="slaSpark"></span>
      </div>
    </div>
  </div>
</div>
`,
    css: `
body { background: #050608; }
.sla-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.sla-wrap {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
}
.sla-card {
  position: relative;
  width: min(462px, 90vw);
  padding: 22px 26px 24px;
  border-radius: 22px;
  background: linear-gradient(180deg, #161d2c 0%, #0c1019 100%);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 28px 70px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.11);
  display: flex;
  flex-direction: column;
  gap: 18px;
  cursor: pointer;
  text-align: left;
  transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1), border-color 220ms ease, box-shadow 220ms ease;
}
.sla-card.is-hover {
  transform: translateY(-2px);
  border-color: rgba(96, 165, 250, 0.34);
  box-shadow: 0 32px 76px rgba(0, 0, 0, 0.78), 0 0 40px rgba(59, 130, 246, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.18);
}
.sla-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}
.sla-left { display: flex; flex-direction: column; gap: 4px; }
.sla-head { display: flex; align-items: center; gap: 9px; }
.sla-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #60a5fa;
  box-shadow: 0 0 12px #60a5fa;
  will-change: opacity, transform;
}
.sla-title {
  font-size: 15.5px;
  font-weight: 660;
  color: #f8fafc;
  letter-spacing: -0.015em;
}
.sla-sub {
  font-size: 12px;
  color: #64748b;
  padding-left: 17px;
}
.sla-clock {
  font-size: 24px;
  font-weight: 660;
  letter-spacing: 0.04em;
  color: #f8fafc;
  font-variant-numeric: tabular-nums;
}
.sla-track {
  position: relative;
  height: 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.09);
  overflow: visible;
}
.sla-fill {
  position: relative;
  height: 100%;
  width: 72%;
  border-radius: 999px;
  background: linear-gradient(90deg, #1d4ed8 0%, var(--accent) 55%, #7dd3fc 100%);
  box-shadow: 0 0 18px color-mix(in srgb, var(--accent) 62%, transparent);
  will-change: width;
}
.sla-spark {
  position: absolute;
  right: -4px;
  top: 50%;
  width: 11px;
  height: 11px;
  margin-top: -5.5px;
  border-radius: 50%;
  background: #f0f9ff;
  box-shadow: 0 0 14px #7dd3fc, 0 0 28px var(--accent);
}
`,
    js: `
const canvas = document.getElementById('slaCanvas');
const ctx = canvas.getContext('2d');
const card = document.getElementById('slaCard');
const track = document.getElementById('slaTrack');
const dot = document.getElementById('slaDot');
const sub = document.getElementById('slaSub');
const clock = document.getElementById('slaClock');
const fill = document.getElementById('slaFill');
const spark = document.getElementById('slaSpark');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

const pctS = new FORMA.Spring(0.73, { stiffness: 180, damping: 22 });
const hoverS = new FORMA.Spring(0, { stiffness: 220, damping: 22 });
const totalTargetSec = 25 * 60 + 40;
let pct = 0.73;
let hovered = false;
let dragging = false;

function scrubClientX(cx) {
  const r = track.getBoundingClientRect();
  pct = FORMA.clamp((cx - r.left) / Math.max(1, r.width), 0.12, 0.94);
  pctS.set(pct);
}

card.addEventListener('pointerenter', () => {
  hovered = true;
  card.classList.add('is-hover');
  hoverS.set(1);
});
card.addEventListener('pointermove', (e) => {
  if (dragging) scrubClientX(e.clientX);
});
card.addEventListener('pointerleave', () => {
  hovered = false;
  dragging = false;
  card.classList.remove('is-hover');
  hoverS.set(0);
});
card.addEventListener('pointerdown', (e) => {
  dragging = true;
  scrubClientX(e.clientX);
});
window.addEventListener('pointerup', () => { dragging = false; });
card.addEventListener('click', () => {
  pct = pct > 0.45 ? 0.34 : 0.74;
  pctS.set(pct);
});

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.drainSpeed) || 1.0;

  if (!dragging) {
    pct -= dt * 0.024 * spd;
    if (pct < 0.15) pct = 0.74;
    pctS.set(pct);
  }
  const curPct = FORMA.clamp(pctS.step(dt), 0.1, 0.98);
  const hv = FORMA.clamp(hoverS.step(dt), 0, 1);

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cw = Math.max(1, Math.round(canvas.clientWidth * dpr));
  const ch = Math.max(1, Math.round(canvas.clientHeight * dpr));
  if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);

  const curSec = Math.max(0, Math.round(curPct * totalTargetSec));
  const hh = String(Math.floor(curSec / 3600)).padStart(2, '0');
  const mm = String(Math.floor((curSec % 3600) / 60)).padStart(2, '0');
  const ss = String(curSec % 60).padStart(2, '0');
  clock.textContent = hh + ':' + mm + ':' + ss;

  const pctInt = Math.round(curPct * 100);
  sub.textContent = 'SLA Target · ' + pctInt + '% remaining';
  fill.style.width = (curPct * 100).toFixed(2) + '%';

  const pulse = 0.65 + 0.35 * Math.sin(t * 4.5);
  dot.style.opacity = pulse.toFixed(3);
  dot.style.transform = 'scale(' + (0.9 + 0.2 * pulse).toFixed(3) + ')';

  const sr = spark.getBoundingClientRect();
  if (sr.width > 0) {
    const gx = sr.left + sr.width * 0.5;
    const gy = sr.top + sr.height * 0.5;
    const rad = 110 + hv * 32 + pulse * 12;
    const rx = rad * 1.25;
    const ry = rad * 0.72;
    ctx.save();
    ctx.translate(gx, gy);
    ctx.scale(rx / ry, 1);
    const g = ctx.createRadialGradient(0, 0, 4, 0, 0, ry);
    g.addColorStop(0, 'rgba(125, 211, 252, ' + (0.34 + hv * 0.16).toFixed(3) + ')');
    g.addColorStop(0.45, 'rgba(59, 130, 246, ' + (0.16 + hv * 0.08).toFixed(3) + ')');
    g.addColorStop(1, 'rgba(37, 99, 235, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, ry, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
});
`,
  },

  // 335. motion-sort-column-header
  {
    slug: 'motion-sort-column-header',
    section: 'motion',
    group: 'collab-saas',
    titleZh: '表头升降序翻转列头',
    titleEn: 'Sortable Column Header',
    summaryZh: '纯净白色微型表格支持点击列头 180° 翻转排序箭头，以弹簧物理丝滑重排数据行与迷你进度条。',
    summaryEn: 'Clean white mini table with ice-blue active column header, 180-degree flipping sort chevron and spring-reordering score rows.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '重排弹力', labelEn: 'Reorder Spring', type: 'range', defaultValue: 260, min: 140, max: 440, step: 20 },
      { key: 'accent', labelZh: '排序列高亮', labelEn: 'Sort Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<canvas class="sch-fx" id="schFx"></canvas>
<div class="sch-card" id="schCard">
  <div class="sch-head" id="schHead">
    <div class="sch-hi" id="schHi"></div>
    <button class="sch-col" data-col="name" type="button">
      <span>Name</span>
      <svg class="sch-ch" width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 6 8 10 12 6"/></svg>
    </button>
    <button class="sch-col" data-col="updated" type="button">
      <span>Updated</span>
      <svg class="sch-ch" width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 6 8 10 12 6"/></svg>
    </button>
    <button class="sch-col sch-right active asc" data-col="score" type="button">
      <span>Score</span>
      <svg class="sch-ch" width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 6 8 10 12 6"/></svg>
    </button>
  </div>
  <div class="sch-body">
    <div class="sch-row" data-id="0">
      <span class="sch-name"><i class="sch-dot d0"></i>Lattice</span>
      <span class="sch-upd mono">18m</span>
      <span class="sch-score"><span class="sch-bar"><i style="width:62%;background:#93c5fd"></i></span><b class="mono">62</b></span>
    </div>
    <div class="sch-row" data-id="1">
      <span class="sch-name"><i class="sch-dot d1"></i>Beacon</span>
      <span class="sch-upd mono">2h</span>
      <span class="sch-score"><span class="sch-bar"><i style="width:79%;background:#60a5fa"></i></span><b class="mono">79</b></span>
    </div>
    <div class="sch-row" data-id="2">
      <span class="sch-name"><i class="sch-dot d2"></i>Pulse</span>
      <span class="sch-upd mono">4m</span>
      <span class="sch-score"><span class="sch-bar"><i style="width:96%;background:var(--accent)"></i></span><b class="mono is-top">96</b></span>
    </div>
  </div>
</div>
`,
    css: `
body { background: #ffffff; }
[data-theme="dark"] body, body[data-theme="dark"] { background: #050608; }
.sch-fx {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.sch-card {
  position: relative;
  z-index: 1;
  width: min(466px, 90vw);
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 22px;
  padding: 14px 16px 16px;
  box-shadow: 0 20px 50px rgba(37, 99, 235, 0.08), 0 4px 12px rgba(15, 23, 42, 0.04);
  cursor: pointer;
}
[data-theme="dark"] .sch-card {
  background: #141821;
  border-color: rgba(255, 255, 255, 0.1);
  box-shadow: 0 22px 52px rgba(0, 0, 0, 0.56);
}
.sch-head {
  position: relative;
  display: grid;
  grid-template-columns: 1.25fr 0.85fr 1.15fr;
  gap: 6px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(15, 23, 42, 0.07);
}
[data-theme="dark"] .sch-head { border-bottom-color: rgba(255, 255, 255, 0.08); }
.sch-hi {
  position: absolute;
  top: 0;
  left: 0;
  height: 36px;
  width: 118px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--accent) 10%, #eff6ff);
  pointer-events: none;
  will-change: transform, width;
}
.sch-hi::after {
  content: '';
  position: absolute;
  left: 10px;
  right: 10px;
  bottom: 0;
  height: 2.2px;
  border-radius: 99px;
  background: var(--accent);
}
[data-theme="dark"] .sch-hi { background: color-mix(in srgb, var(--accent) 18%, transparent); }
.sch-col {
  position: relative;
  z-index: 1;
  height: 36px;
  padding: 0 12px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  font-weight: 620;
  color: #64748b;
  transition: color 200ms ease, background-color 180ms ease;
}
.sch-col:hover:not(.active) { background: rgba(15, 23, 42, 0.035); color: #334155; }
.sch-col.sch-right { justify-content: flex-end; }
.sch-col.active { color: var(--accent); }
[data-theme="dark"] .sch-col.active { color: #93c5fd; }
.sch-ch {
  opacity: 0;
  transform: rotate(0deg);
  transition: transform 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease;
}
.sch-col.active .sch-ch { opacity: 1; }
.sch-col.active.asc .sch-ch { transform: rotate(180deg); }
.sch-body {
  position: relative;
  height: 150px;
  margin-top: 6px;
}
.sch-row {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 50px;
  display: grid;
  grid-template-columns: 1.25fr 0.85fr 1.15fr;
  align-items: center;
  padding: 0 12px;
  border-radius: 11px;
  border-bottom: 1px solid rgba(15, 23, 42, 0.05);
  will-change: transform;
  transition: background-color 180ms ease;
}
.sch-row:hover { background: rgba(37, 99, 235, 0.04); }
[data-theme="dark"] .sch-row { border-bottom-color: rgba(255, 255, 255, 0.06); }
.sch-name {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-size: 14px;
  font-weight: 620;
  color: #0f172a;
}
[data-theme="dark"] .sch-name { color: #f8fafc; }
.sch-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
}
.sch-dot.d0 { background: #94a3b8; }
.sch-dot.d1 { background: #60a5fa; }
.sch-dot.d2 { background: var(--accent); }
.sch-upd {
  justify-self: start;
  padding: 3px 9px;
  border-radius: 8px;
  background: #f1f5f9;
  color: #64748b;
  font-size: 11.5px;
  font-weight: 560;
}
[data-theme="dark"] .sch-upd { background: rgba(255, 255, 255, 0.08); color: #94a3b8; }
.sch-score {
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  gap: 11px;
}
.sch-bar {
  width: 78px;
  height: 6px;
  border-radius: 99px;
  background: #e2e8f0;
  overflow: hidden;
}
[data-theme="dark"] .sch-bar { background: rgba(255, 255, 255, 0.1); }
.sch-bar i {
  display: block;
  height: 100%;
  border-radius: 99px;
}
.sch-score b {
  font-size: 13px;
  font-weight: 660;
  color: #334155;
  min-width: 24px;
  text-align: right;
}
[data-theme="dark"] .sch-score b { color: #cbd5e1; }
.sch-score b.is-top { color: var(--accent); }
`,
    js: `
const fxCanvas = document.getElementById('schFx');
const fxCtx = fxCanvas.getContext('2d');
const data = [
  { id: 0, name: 'Lattice', updated: 18, score: 62 },
  { id: 1, name: 'Beacon', updated: 120, score: 79 },
  { id: 2, name: 'Pulse', updated: 4, score: 96 },
];
const headEl = document.getElementById('schHead');
const hiEl = document.getElementById('schHi');
const colBtns = Array.from(document.querySelectorAll('.sch-col'));
const rowEls = Array.from(document.querySelectorAll('.sch-row'));
let params = Object.assign({}, FORMA.params);
const ySprings = rowEls.map((_, i) => new FORMA.Spring(i * 50, { stiffness: Number(params.stiffness) || 260, damping: 24 }));
const hiXS = new FORMA.Spring(0, { stiffness: 320, damping: 26 });
const hiWS = new FORMA.Spring(118, { stiffness: 320, damping: 26 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  const k = Number(params.stiffness) || 260;
  ySprings.forEach((s) => (s.stiffness = k));
});

const idle = FORMA.createIdleController(stage, 2800);
let sortCol = 'score';
let asc = true;
let lastAuto = -1;
let didInit = false;

function syncHi(snap) {
  const activeBtn = colBtns.find((b) => b.dataset.col === sortCol) || colBtns[2];
  const hr = headEl.getBoundingClientRect();
  const br = activeBtn.getBoundingClientRect();
  if (!br.width) return;
  const x = br.left - hr.left;
  const w = br.width;
  if (snap) { hiXS.snap(x); hiWS.snap(w); }
  else { hiXS.set(x); hiWS.set(w); }
}

function applySort(col, isAsc, snap) {
  sortCol = col;
  asc = isAsc;
  colBtns.forEach((b) => {
    const isThis = b.dataset.col === sortCol;
    b.classList.toggle('active', isThis);
    b.classList.toggle('asc', isThis && asc);
  });
  syncHi(Boolean(snap));
  const sorted = data.slice().sort((a, b) => {
    const va = a[sortCol], vb = b[sortCol];
    const cmp = typeof va === 'string' ? va.localeCompare(vb) : va - vb;
    return asc ? cmp : -cmp;
  });
  sorted.forEach((item, rank) => {
    if (snap) ySprings[item.id].snap(rank * 50);
    else ySprings[item.id].set(rank * 50);
  });
}

colBtns.forEach((b) => {
  b.addEventListener('click', (e) => {
    e.stopPropagation();
    idle.markInput();
    const c = b.dataset.col;
    applySort(c, c === sortCol ? !asc : false);
  });
});

document.getElementById('schCard').addEventListener('click', () => {
  idle.markInput();
  applySort(sortCol, !asc);
});

applySort('score', true, true);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (!didInit && colBtns[2].getBoundingClientRect().width > 0) {
    didInit = true;
    syncHi(true);
  }
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cw = Math.max(1, Math.round(fxCanvas.clientWidth * dpr));
  const ch = Math.max(1, Math.round(fxCanvas.clientHeight * dpr));
  if (fxCanvas.width !== cw || fxCanvas.height !== ch) { fxCanvas.width = cw; fxCanvas.height = ch; }
  fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  fxCtx.clearRect(0, 0, fxCanvas.clientWidth, fxCanvas.clientHeight);

  if (idle.idle) {
    const cyc = t % 4.6;
    const step = cyc < 1.1 ? 0 : 1;
    if (step !== lastAuto) {
      lastAuto = step;
      applySort('score', step === 0);
    }
  }
  hiEl.style.transform = 'translateX(' + hiXS.step(dt).toFixed(2) + 'px)';
  hiEl.style.width = Math.max(40, hiWS.step(dt)).toFixed(1) + 'px';
  rowEls.forEach((el, i) => {
    const y = ySprings[i].step(dt);
    el.style.transform = 'translateY(' + y.toFixed(1) + 'px)';
  });

  const hr = hiEl.getBoundingClientRect();
  if (hr.width > 0) {
    const gx = hr.left + hr.width * 0.5;
    const gy = hr.top + hr.height * 0.5;
    const g = fxCtx.createRadialGradient(gx, gy, 8, gx, gy, 96);
    g.addColorStop(0, 'rgba(37, 99, 235, 0.1)');
    g.addColorStop(1, 'rgba(37, 99, 235, 0)');
    fxCtx.fillStyle = g;
    fxCtx.beginPath();
    fxCtx.arc(gx, gy, 96, 0, Math.PI * 2);
    fxCtx.fill();
  }
});
`,
  },

  // 336. motion-bulk-select-bar
  {
    slug: 'motion-bulk-select-bar',
    section: 'motion',
    group: 'collab-saas',
    titleZh: '批量多选底部操作浮条',
    titleEn: 'Bulk Select Floating Bar',
    summaryZh: '暗黑悬浮批量操作胶囊集成发光蓝宝石选中徽章、滑动高亮动作组（Archive / Export / Move）与快速关闭。',
    summaryEn: 'Dark obsidian floating bulk-action pill with luminous sapphire selection badge and gliding highlight across Archive, Export and Move.',
    tags: ['暗黑质感', '暗色模式', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'stiffness', labelZh: '滑移刚度', labelEn: 'Glide Spring', type: 'range', defaultValue: 300, min: 160, max: 500, step: 20 },
      { key: 'accent', labelZh: '选中高亮', labelEn: 'Select Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<canvas class="bsb-canvas" id="bsbCanvas"></canvas>
<div class="bsb-wrap">
  <div class="bsb-bar" id="bsbBar">
    <button class="bsb-count" id="bsbCount" type="button">
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="6.5" opacity="0.38"/><polyline points="5 8.2 7.2 10.3 11.2 5.8"/></svg>
      <span id="bsbNum">4 selected</span>
    </button>
    <span class="bsb-sep"></span>
    <div class="bsb-acts" id="bsbActs">
      <div class="bsb-hi" id="bsbHi"></div>
      <button class="bsb-btn" data-i="0" type="button">
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="12" height="3" rx="1"/><path d="M3.5 6v6.2A1.3 1.3 0 0 0 4.8 13.5h6.4a1.3 1.3 0 0 0 1.3-1.3V6"/><line x1="6.5" y1="9" x2="9.5" y2="9"/></svg>
        <span>Archive</span>
      </button>
      <button class="bsb-btn active" data-i="1" type="button">
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2.5v7"/><polyline points="5.2 6.8 8 9.6 10.8 6.8"/><path d="M3 12.5h10"/></svg>
        <span>Export</span>
      </button>
      <button class="bsb-btn" data-i="2" type="button">
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 5A1.5 1.5 0 0 1 4 3.5h2.6l1.3 1.5H12A1.5 1.5 0 0 1 13.5 6.5v5A1.5 1.5 0 0 1 12 13H4a1.5 1.5 0 0 1-1.5-1.5V5z"/></svg>
        <span>Move</span>
      </button>
    </div>
    <span class="bsb-sep"></span>
    <button class="bsb-close" id="bsbClose" type="button" aria-label="Clear selection">
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><line x1="4" y1="4" x2="12" y2="12"/><line x1="12" y1="4" x2="4" y2="12"/></svg>
    </button>
  </div>
</div>
`,
    css: `
body { background: #050608; }
.bsb-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.bsb-wrap {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
}
.bsb-bar {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 62px;
  padding: 0 11px 0 10px;
  border-radius: 19px;
  background: linear-gradient(180deg, #161d2b 0%, #0b0f18 100%);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 28px 68px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.11);
  will-change: transform, opacity;
}
.bsb-count {
  height: 42px;
  padding: 0 15px;
  border-radius: 12px;
  border: 1px solid rgba(147, 197, 253, 0.4);
  background: linear-gradient(180deg, #3b82f6 0%, var(--accent) 100%);
  color: #ffffff;
  font-size: 13.5px;
  font-weight: 640;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  white-space: nowrap;
  box-shadow: 0 6px 22px color-mix(in srgb, var(--accent) 56%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.34);
  transition: transform 140ms ease;
}
.bsb-count:active { transform: scale(0.96); }
.bsb-sep {
  width: 1px;
  height: 22px;
  background: rgba(255, 255, 255, 0.1);
}
.bsb-acts {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.bsb-hi {
  position: absolute;
  top: 0;
  left: 0;
  height: 42px;
  width: 90px;
  border-radius: 12px;
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 28%, #162440) 0%, color-mix(in srgb, var(--accent) 18%, #0e172c) 100%);
  border: 1.4px solid color-mix(in srgb, var(--accent) 62%, #93c5fd);
  box-shadow: 0 6px 22px color-mix(in srgb, var(--accent) 36%, transparent);
  pointer-events: none;
  opacity: 0;
  will-change: transform, width, opacity;
}
.bsb-btn {
  position: relative;
  z-index: 1;
  height: 42px;
  padding: 0 14px;
  border: 0;
  border-radius: 12px;
  background: transparent;
  color: #94a3b8;
  font-size: 13.5px;
  font-weight: 560;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  cursor: pointer;
  white-space: nowrap;
  will-change: transform;
  transition: color 180ms ease;
}
.bsb-btn:hover { color: #e2e8f0; }
.bsb-btn.active { color: #ffffff; font-weight: 640; }
.bsb-btn.active svg { color: #93c5fd; }
.bsb-close {
  width: 36px;
  height: 36px;
  border-radius: 11px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  background: rgba(255, 255, 255, 0.05);
  color: #94a3b8;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: background-color 180ms ease, color 180ms ease;
}
.bsb-close:hover { background: rgba(255, 255, 255, 0.12); color: #ffffff; }
`,
    js: `
const canvas = document.getElementById('bsbCanvas');
const ctx = canvas.getContext('2d');
const bar = document.getElementById('bsbBar');
const acts = document.getElementById('bsbActs');
const hi = document.getElementById('bsbHi');
const btns = Array.from(document.querySelectorAll('.bsb-btn'));
const countBtn = document.getElementById('bsbCount');
const numEl = document.getElementById('bsbNum');
const closeBtn = document.getElementById('bsbClose');

let params = Object.assign({}, FORMA.params);
const xS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 300, damping: 25 });
const wS = new FORMA.Spring(90, { stiffness: Number(params.stiffness) || 300, damping: 25 });
const opS = new FORMA.Spring(0, { stiffness: 260, damping: 24 });
const liftS = new FORMA.Spring(0.55, { stiffness: 240, damping: 22 });
const hiScaleS = new FORMA.Spring(1, { stiffness: 400, damping: 20 });
const btnPopS = btns.map(() => new FORMA.Spring(1, { stiffness: 420, damping: 18 }));

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  const k = Number(params.stiffness) || 300;
  xS.stiffness = k;
  wS.stiffness = k;
});

const idle = FORMA.createIdleController(stage, 2800);
let activeIdx = -1;
let selCount = 4;
let lastAuto = -1;

function focusAct(idx, snap) {
  activeIdx = idx;
  btns.forEach((b, i) => b.classList.toggle('active', i === activeIdx));
  if (idx < 0) {
    opS.set(0);
    return;
  }
  opS.set(1);
  const ar = acts.getBoundingClientRect();
  const br = btns[idx].getBoundingClientRect();
  if (!br.width) return;
  const tx = br.left - ar.left;
  const tw = br.width;
  if (snap) { xS.snap(tx); wS.snap(tw); }
  else { xS.set(tx); wS.set(tw); }
}

bar.addEventListener('pointerenter', () => {
  idle.markInput();
  liftS.set(1);
});

btns.forEach((b, idx) => {
  b.addEventListener('pointerenter', () => {
    idle.markInput();
    liftS.set(1);
    focusAct(idx, false);
  });
  b.addEventListener('click', (e) => {
    e.stopPropagation();
    idle.markInput();
    liftS.set(1);
    focusAct((idx + 1) % 3, false);
    btnPopS[idx].impulse(-1.4);
    hiScaleS.impulse(1.2);
  });
});

countBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  idle.markInput();
  selCount = selCount >= 6 ? 2 : selCount + 1;
  numEl.textContent = selCount + ' selected';
});

closeBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  idle.markInput();
  focusAct(-1, false);
});

bar.addEventListener('click', () => {
  idle.markInput();
  liftS.set(1);
  focusAct(activeIdx < 0 ? 0 : (activeIdx + 1) % 3, false);
});

focusAct(-1, true);
opS.snap(0);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cw = Math.max(1, Math.round(canvas.clientWidth * dpr));
  const ch = Math.max(1, Math.round(canvas.clientHeight * dpr));
  if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);

  if (idle.idle) {
    const cyc = t % 4.8;
    liftS.set(cyc < 1.1 ? 0.35 : 1);
    const step = cyc < 1.15 ? -1 : cyc < 2.8 ? 1 : cyc < 3.9 ? 0 : 2;
    if (step !== lastAuto) {
      const wasHidden = lastAuto === -1;
      lastAuto = step;
      focusAct(step, step >= 0 && wasHidden);
    }
  }
  const lv = FORMA.clamp(liftS.step(dt), 0.28, 1.04);
  const lvc = FORMA.clamp(lv, 0, 1);
  bar.style.opacity = (0.42 + 0.58 * lvc).toFixed(3);
  bar.style.transform = 'translateY(' + ((1 - lvc) * 24).toFixed(1) + 'px) scale(' + (0.94 + 0.06 * lvc).toFixed(4) + ')';

  const x = xS.step(dt);
  const w = wS.step(dt);
  const op = FORMA.clamp(opS.step(dt), 0, 1);
  const hs = FORMA.clamp(hiScaleS.step(dt), 0.92, 1.08);
  hi.style.transform = 'translateX(' + x.toFixed(2) + 'px) scale(' + hs.toFixed(3) + ')';
  hi.style.width = Math.max(44, w).toFixed(1) + 'px';
  hi.style.opacity = op.toFixed(3);
  btns.forEach((b, i) => {
    const bs = FORMA.clamp(btnPopS[i].step(dt), 0.9, 1.08);
    b.style.transform = 'scale(' + bs.toFixed(3) + ')';
  });

  const targetEl = activeIdx >= 0 ? hi : countBtn;
  const gr = targetEl.getBoundingClientRect();
  if (gr.width > 0) {
    const gx = gr.left + gr.width * 0.5;
    const gy = gr.top + gr.height * 0.55;
    ctx.save();
    ctx.translate(gx, gy);
    ctx.scale(155 / 86, 1);
    const g = ctx.createRadialGradient(0, 0, 8, 0, 0, 86);
    g.addColorStop(0, 'rgba(59, 130, 246, ' + (0.3 * lvc).toFixed(3) + ')');
    g.addColorStop(0.55, 'rgba(37, 99, 235, ' + (0.11 * lvc).toFixed(3) + ')');
    g.addColorStop(1, 'rgba(37, 99, 235, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 86, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
});
`,
  },

  // 337. motion-inline-status-cell
  {
    slug: 'motion-inline-status-cell',
    section: 'motion',
    group: 'collab-saas',
    titleZh: '表格单元格内联状态切',
    titleEn: 'Inline Table Status Cell',
    summaryZh: '精炼部署表格单元格内状态胶囊零布局偏移平滑演进（Queued -> Active -> Complete ✓）。',
    summaryEn: 'Clean white deployment row with zero-shift inline status pill smoothly morphing Queued -> Active -> Complete ✓.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '形变弹力', labelEn: 'Morph Spring', type: 'range', defaultValue: 300, min: 180, max: 520, step: 20 },
      { key: 'accent', labelZh: '状态高亮色', labelEn: 'Status Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<canvas class="isc-fx" id="iscFx"></canvas>
<div class="isc-card" id="iscCard">
  <div class="isc-head mono">
    <span>DEPLOYMENT</span>
    <span>REGION</span>
    <span>STATUS</span>
  </div>
  <div class="isc-row">
    <div class="isc-dep">
      <span class="isc-icon">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l8.5 4.9v9.8L12 21.6l-8.5-4.9V6.9L12 2z"/><polyline points="3.5 6.9 12 11.8 20.5 6.9"/><line x1="12" y1="21.6" x2="12" y2="11.8"/></svg>
      </span>
      <div class="isc-meta">
        <div class="isc-name">prod-edge-v4</div>
        <div class="isc-sha mono">sha 8f3a21c · 2m</div>
      </div>
    </div>
    <div class="isc-reg">
      <div class="isc-reg-id mono">iad-01</div>
      <div class="isc-lat mono">42 ms</div>
    </div>
    <div class="isc-cell">
      <button class="isc-pill is-queued" id="iscPill" type="button">
        <span class="isc-ic" id="iscIc"></span>
        <span class="isc-lbl" id="iscLbl">Queued</span>
      </button>
    </div>
  </div>
</div>
`,
    css: `
body { background: #f8f9fb; }
[data-theme="dark"] body, body[data-theme="dark"] { background: #050608; }
.isc-fx {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.isc-card {
  position: relative;
  z-index: 1;
  width: min(476px, 92vw);
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 22px;
  padding: 18px 22px 20px;
  box-shadow: 0 20px 50px rgba(37, 99, 235, 0.08), 0 4px 12px rgba(15, 23, 42, 0.04);
  cursor: pointer;
  transition: border-color 220ms ease, box-shadow 220ms ease, transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
}
.isc-card:hover {
  transform: translateY(-2px);
  border-color: color-mix(in srgb, var(--accent) 26%, rgba(15, 23, 42, 0.08));
  box-shadow: 0 24px 56px color-mix(in srgb, var(--accent) 13%, rgba(15, 23, 42, 0.05));
}
[data-theme="dark"] .isc-card {
  background: #141821;
  border-color: rgba(255, 255, 255, 0.1);
  box-shadow: 0 22px 52px rgba(0, 0, 0, 0.56);
}
.isc-head {
  display: grid;
  grid-template-columns: 1.75fr 0.85fr 1.15fr;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(15, 23, 42, 0.06);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #94a3b8;
}
[data-theme="dark"] .isc-head { border-bottom-color: rgba(255, 255, 255, 0.07); }
.isc-row {
  display: grid;
  grid-template-columns: 1.75fr 0.85fr 1.15fr;
  align-items: center;
  padding-top: 16px;
}
.isc-dep {
  display: flex;
  align-items: center;
  gap: 13px;
}
.isc-icon {
  width: 38px;
  height: 38px;
  border-radius: 12px;
  flex-shrink: 0;
  background: color-mix(in srgb, var(--accent) 11%, #eff6ff);
  color: var(--accent);
  display: grid;
  place-items: center;
}
[data-theme="dark"] .isc-icon { background: color-mix(in srgb, var(--accent) 18%, #0f172a); color: #93c5fd; }
.isc-name { font-size: 14.5px; font-weight: 660; color: #0f172a; }
[data-theme="dark"] .isc-name { color: #f8fafc; }
.isc-sha { font-size: 11px; color: #94a3b8; margin-top: 3px; }
.isc-reg-id { font-size: 13px; font-weight: 620; color: #334155; }
[data-theme="dark"] .isc-reg-id { color: #cbd5e1; }
.isc-lat { font-size: 11px; color: #94a3b8; margin-top: 3px; }
.isc-cell { display: flex; justify-content: flex-start; }
.isc-pill {
  height: 36px;
  padding: 0 15px;
  border-radius: 999px;
  border: 1px solid transparent;
  font-size: 12.5px;
  font-weight: 640;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  white-space: nowrap;
  will-change: transform;
  transition: background-color 240ms ease, color 240ms ease, border-color 240ms ease, box-shadow 240ms ease;
}
.isc-pill.is-queued {
  background: #f1f5f9;
  border-color: rgba(15, 23, 42, 0.08);
  color: #475569;
}
[data-theme="dark"] .isc-pill.is-queued { background: rgba(255, 255, 255, 0.08); color: #cbd5e1; }
.isc-pill.is-active {
  background: color-mix(in srgb, var(--accent) 12%, #eff6ff);
  border-color: color-mix(in srgb, var(--accent) 28%, transparent);
  color: var(--accent);
}
.isc-pill.is-complete {
  background: linear-gradient(180deg, #3b82f6 0%, var(--accent) 100%);
  border-color: transparent;
  color: #ffffff;
  box-shadow: 0 8px 22px color-mix(in srgb, var(--accent) 42%, transparent);
}
.isc-ic {
  display: grid;
  place-items: center;
}
.isc-pill.is-complete .isc-ic { order: 2; }
.isc-pill.is-complete .isc-lbl { order: 1; }
`,
    js: `
const fxCanvas = document.getElementById('iscFx');
const fxCtx = fxCanvas.getContext('2d');
const card = document.getElementById('iscCard');
const pill = document.getElementById('iscPill');
const icEl = document.getElementById('iscIc');
const lblEl = document.getElementById('iscLbl');

const queuedSvg = '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="8" cy="8" r="5.5" stroke-dasharray="22 10"/><path d="M8 5.2V8l2 1.2" stroke-linecap="round"/></svg>';
const activeSvg = '<span style="display:block;width:6px;height:6px;border-radius:50%;background:currentColor;box-shadow:0 0 8px currentColor;"></span>';
const doneSvg = '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3.5 8.5 6.5 11.5 12.5 4.8"/></svg>';

let params = Object.assign({}, FORMA.params);
const popS = new FORMA.Spring(1, { stiffness: Number(params.stiffness) || 300, damping: 20 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  popS.stiffness = Number(params.stiffness) || 300;
});

const idle = FORMA.createIdleController(stage, 2800);
let state = 0;
let lastAuto = -1;
const ripples = [];

function setState(next) {
  state = ((next % 3) + 3) % 3;
  pill.classList.remove('is-queued', 'is-active', 'is-complete');
  if (state === 0) {
    pill.classList.add('is-queued');
    lblEl.textContent = 'Queued';
    icEl.innerHTML = queuedSvg;
  } else if (state === 1) {
    pill.classList.add('is-active');
    lblEl.textContent = 'Active';
    icEl.innerHTML = activeSvg;
  } else {
    pill.classList.add('is-complete');
    lblEl.textContent = 'Complete';
    icEl.innerHTML = doneSvg;
    const pr = pill.getBoundingClientRect();
    if (pr.width) ripples.push({ x: pr.left + pr.width * 0.5, y: pr.top + pr.height * 0.5, r: 16, maxR: 68, a: 0.65 });
  }
  popS.impulse(2.4);
}

pill.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); setState(state + 1); });
card.addEventListener('click', () => { idle.markInput(); setState(state + 1); });

setState(0);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cw = Math.max(1, Math.round(fxCanvas.clientWidth * dpr));
  const ch = Math.max(1, Math.round(fxCanvas.clientHeight * dpr));
  if (fxCanvas.width !== cw || fxCanvas.height !== ch) { fxCanvas.width = cw; fxCanvas.height = ch; }
  fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  fxCtx.clearRect(0, 0, fxCanvas.clientWidth, fxCanvas.clientHeight);

  if (idle.idle) {
    const cyc = t % 4.4;
    const step = cyc < 0.85 ? 0 : cyc < 2.65 ? 1 : 2;
    if (step !== lastAuto) {
      lastAuto = step;
      setState(step);
    }
  }
  const sc = popS.step(dt);
  pill.style.transform = 'scale(' + sc.toFixed(4) + ')';

  const pr = pill.getBoundingClientRect();
  if (pr.width > 0 && state > 0) {
    const gx = pr.left + pr.width * 0.5;
    const gy = pr.top + pr.height * 0.5;
    const g = fxCtx.createRadialGradient(gx, gy, 6, gx, gy, 84);
    g.addColorStop(0, 'rgba(37, 99, 235, ' + (state === 2 ? 0.08 : 0.045) + ')');
    g.addColorStop(1, 'rgba(37, 99, 235, 0)');
    fxCtx.fillStyle = g;
    fxCtx.beginPath();
    fxCtx.arc(gx, gy, 84, 0, Math.PI * 2);
    fxCtx.fill();
  }

  for (let i = ripples.length - 1; i >= 0; i--) {
    const rp = ripples[i];
    rp.r += (rp.maxR - rp.r) * Math.min(1, dt * 7);
    rp.a -= dt * 1.25;
    if (rp.a <= 0.01) { ripples.splice(i, 1); continue; }
    fxCtx.strokeStyle = 'rgba(37, 99, 235, ' + rp.a.toFixed(3) + ')';
    fxCtx.lineWidth = 1.6;
    fxCtx.beginPath();
    fxCtx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
    fxCtx.stroke();
  }
});
`,
  },

  // 338. motion-column-toggle-menu
  {
    slug: 'motion-column-toggle-menu',
    section: 'motion',
    group: 'collab-saas',
    titleZh: '数据列显隐控制面板',
    titleEn: 'Column Visibility Panel',
    summaryZh: '暗黑玻璃数据列显隐下拉面板配有实时可见列计数徽章与蓝宝石发光弹簧拨动开关。',
    summaryEn: 'Dark obsidian Columns visibility dropdown popover with live 2/4 -> 4/4 badge and glowing sapphire spring toggle switches.',
    tags: ['暗黑质感', '暗色模式', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'stiffness', labelZh: '开关刚度', labelEn: 'Switch Spring', type: 'range', defaultValue: 340, min: 180, max: 520, step: 20 },
      { key: 'accent', labelZh: '启用开关色', labelEn: 'Toggle Accent', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<canvas class="ctm-canvas" id="ctmCanvas"></canvas>
<div class="ctm-wrap" id="ctmWrap">
  <button class="ctm-trig" id="ctmTrig" type="button">
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="2.5" width="12" height="11" rx="2"/><line x1="6" y1="2.5" x2="6" y2="13.5"/><line x1="10" y1="2.5" x2="10" y2="13.5"/></svg>
    <span>Columns</span>
    <span class="ctm-pill mono" id="ctmPill">2/4</span>
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="4 10 8 6 12 10"/></svg>
  </button>
  <div class="ctm-card" id="ctmCard">
    <div class="ctm-head">
      <span class="mono">VISIBLE COLUMNS</span>
      <span class="ctm-of mono" id="ctmOf">2 of 4</span>
    </div>
    <button class="ctm-row on" data-k="0" type="button">
      <span class="ctm-grip">⋮⋮</span>
      <i class="ctm-dot"></i>
      <span class="ctm-lbl">Title</span>
      <span class="ctm-sw"><i></i></span>
    </button>
    <button class="ctm-row on" data-k="1" type="button">
      <span class="ctm-grip">⋮⋮</span>
      <i class="ctm-dot"></i>
      <span class="ctm-lbl">Status</span>
      <span class="ctm-sw"><i></i></span>
    </button>
    <button class="ctm-row" data-k="2" type="button">
      <span class="ctm-grip">⋮⋮</span>
      <i class="ctm-dot"></i>
      <span class="ctm-lbl">Owner</span>
      <span class="ctm-sw"><i></i></span>
    </button>
    <button class="ctm-row" data-k="3" type="button">
      <span class="ctm-grip">⋮⋮</span>
      <i class="ctm-dot"></i>
      <span class="ctm-lbl">Metrics</span>
      <span class="ctm-sw"><i></i></span>
    </button>
  </div>
</div>
`,
    css: `
body { background: #040507; }
.ctm-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.ctm-wrap {
  position: relative;
  z-index: 1;
  width: min(340px, 88vw);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}
.ctm-trig {
  position: relative;
  z-index: 2;
  height: 40px;
  padding: 0 13px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: linear-gradient(180deg, #171e2d 0%, #0e121c 100%);
  color: #f1f5f9;
  font-size: 13px;
  font-weight: 620;
  display: inline-flex;
  align-items: center;
  gap: 9px;
  cursor: pointer;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.56);
}
.ctm-pill {
  padding: 2.5px 8px;
  border-radius: 7px;
  background: color-mix(in srgb, var(--accent) 26%, #131e36);
  border: 1px solid color-mix(in srgb, var(--accent) 50%, transparent);
  color: #93c5fd;
  font-size: 11px;
  font-weight: 700;
}
.ctm-card {
  position: relative;
  z-index: 2;
  width: 100%;
  padding: 14px 12px 12px;
  border-radius: 19px;
  background: linear-gradient(180deg, #151c2a 0%, #0b0f18 100%);
  border: 1px solid rgba(255, 255, 255, 0.11);
  box-shadow: 0 28px 68px rgba(0, 0, 0, 0.74), inset 0 1px 0 rgba(255, 255, 255, 0.09);
  display: flex;
  flex-direction: column;
  gap: 4px;
  transform-origin: top left;
  will-change: transform, opacity;
}
.ctm-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 2px 10px 10px;
  margin-bottom: 4px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #64748b;
}
.ctm-of { color: #60a5fa; font-weight: 660; }
.ctm-row {
  width: 100%;
  height: 44px;
  padding: 0 10px;
  border-radius: 12px;
  border: 1px solid transparent;
  background: transparent;
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  text-align: left;
  transition: background-color 180ms ease, border-color 180ms ease;
}
.ctm-row:hover,
.ctm-row.is-hi {
  background: rgba(59, 130, 246, 0.1);
  border-color: rgba(96, 165, 250, 0.24);
}
.ctm-grip {
  font-size: 12px;
  letter-spacing: -1px;
  color: #334155;
}
.ctm-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #334155;
  transition: background-color 200ms ease, box-shadow 200ms ease;
}
.ctm-row.on .ctm-dot {
  background: #60a5fa;
  box-shadow: 0 0 9px #60a5fa;
}
.ctm-lbl {
  flex: 1;
  font-size: 13.5px;
  font-weight: 560;
  color: #64748b;
  transition: color 200ms ease;
}
.ctm-row.on .ctm-lbl { color: #f8fafc; font-weight: 600; }
.ctm-sw {
  position: relative;
  width: 38px;
  height: 22px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.09);
  transition: background-color 220ms ease, box-shadow 220ms ease, border-color 220ms ease;
}
.ctm-row.on .ctm-sw {
  background: linear-gradient(180deg, #4f8ff7 0%, var(--accent) 100%);
  border-color: rgba(147, 197, 253, 0.5);
  box-shadow: 0 0 16px color-mix(in srgb, var(--accent) 58%, transparent);
}
.ctm-sw i {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.32);
  will-change: transform;
}
`,
    js: `
const canvas = document.getElementById('ctmCanvas');
const ctx = canvas.getContext('2d');
const card = document.getElementById('ctmCard');
const rows = Array.from(document.querySelectorAll('.ctm-row'));
const knobs = rows.map((r) => r.querySelector('.ctm-sw i'));
const pill = document.getElementById('ctmPill');
const ofEl = document.getElementById('ctmOf');

let params = Object.assign({}, FORMA.params);
const state = [true, true, false, false];
const springs = state.map((s) => new FORMA.Spring(s ? 1 : 0, { stiffness: Number(params.stiffness) || 340, damping: 24 }));
const openS = new FORMA.Spring(0.45, { stiffness: 260, damping: 24 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  const k = Number(params.stiffness) || 340;
  springs.forEach((s) => (s.stiffness = k));
});

const idle = FORMA.createIdleController(stage, 2800);
let hiRow = 1;
let lastAuto = -1;

function sync(hiIdx) {
  hiRow = hiIdx;
  let n = 0;
  state.forEach((on, i) => {
    if (on) n++;
    rows[i].classList.toggle('on', on);
    rows[i].classList.toggle('is-hi', i === hiIdx);
    springs[i].set(on ? 1 : 0);
  });
  pill.textContent = n + '/4';
  ofEl.textContent = n + ' of 4';
}

rows.forEach((r, i) => {
  r.addEventListener('pointerenter', () => {
    idle.markInput();
    openS.set(1);
    sync(i);
  });
  r.addEventListener('click', (e) => {
    e.stopPropagation();
    idle.markInput();
    openS.set(1);
    state[i] = !state[i];
    sync(i);
  });
});

document.getElementById('ctmWrap').addEventListener('click', () => {
  idle.markInput();
  openS.set(1);
  state[3] = !state[3];
  sync(3);
});

sync(-1);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cw = Math.max(1, Math.round(canvas.clientWidth * dpr));
  const ch = Math.max(1, Math.round(canvas.clientHeight * dpr));
  if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);

  if (idle.idle) {
    const cyc = t % 4.8;
    openS.set(cyc < 0.55 ? 0.45 : 1);
    const step = cyc < 0.8 ? 0 : cyc < 2.8 ? 1 : 2;
    if (step !== lastAuto) {
      lastAuto = step;
      if (step === 0) { state[0] = true; state[1] = true; state[2] = false; state[3] = false; sync(0); }
      else if (step === 1) { state[0] = true; state[1] = true; state[2] = false; state[3] = true; sync(3); }
      else { state[0] = true; state[1] = true; state[2] = true; state[3] = true; sync(2); }
    }
  }

  const ov = FORMA.clamp(openS.step(dt), 0.35, 1.04);
  const ovc = FORMA.clamp(ov, 0, 1);
  card.style.opacity = (0.4 + 0.6 * ovc).toFixed(3);
  card.style.transform = 'translateY(' + ((1 - ovc) * -10).toFixed(1) + 'px) scale(' + (0.94 + 0.06 * ovc).toFixed(4) + ')';

  knobs.forEach((k, i) => {
    const v = springs[i].step(dt);
    k.style.transform = 'translateX(' + (v * 16).toFixed(2) + 'px)';
  });

  const targetRow = rows[hiRow >= 0 ? hiRow : 0];
  const rr = targetRow.getBoundingClientRect();
  if (rr.width > 0) {
    const gx = rr.right - 30;
    const gy = rr.top + rr.height * 0.5;
    const g = ctx.createRadialGradient(gx, gy, 8, gx, gy, 130);
    g.addColorStop(0, 'rgba(59, 130, 246, ' + (0.28 * ovc).toFixed(3) + ')');
    g.addColorStop(1, 'rgba(37, 99, 235, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(gx, gy, 130, 0, Math.PI * 2);
    ctx.fill();
  }
});
`,
  },

  // 339. motion-nps-score-strip
  {
    slug: 'motion-nps-score-strip',
    section: 'motion',
    group: 'collab-saas',
    titleZh: 'NPS 净推荐值磁吸条',
    titleEn: 'Magnetic 0–10 NPS Strip',
    summaryZh: '0 至 10 圆形评分条呈现优雅邻近磁吸光环与蓝宝石选中反馈，实时联动右上角评分徽章。',
    summaryEn: 'Clean white 0–10 circular rating strip with soft radial proximity halos, sapphire active circle and live score pill.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'lift', labelZh: '磁吸倍率', labelEn: 'Magnetic Lift', type: 'range', defaultValue: 6, min: 2, max: 12, step: 1 },
      { key: 'accent', labelZh: '评分高亮色', labelEn: 'Score Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<canvas class="nps-fx" id="npsFx"></canvas>
<div class="nps-card" id="npsCard">
  <div class="nps-head">
    <span class="nps-q">Likelihood to recommend</span>
    <span class="nps-badge mono" id="npsBadge"><i class="nps-b-dot"></i>3 / 10</span>
  </div>
  <div class="nps-strip" id="npsStrip"></div>
  <div class="nps-scale">
    <span>0 · Not at all likely</span>
    <span>10 · Extremely likely</span>
  </div>
</div>
`,
    css: `
body { background: #ffffff; }
[data-theme="dark"] body, body[data-theme="dark"] { background: #050608; }
.nps-fx {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.nps-card {
  position: relative;
  z-index: 1;
  width: min(492px, 92vw);
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 22px;
  padding: 20px 22px 18px;
  box-shadow: 0 20px 50px rgba(37, 99, 235, 0.08), 0 4px 12px rgba(15, 23, 42, 0.04);
  display: flex;
  flex-direction: column;
  gap: 16px;
}
[data-theme="dark"] .nps-card {
  background: #141821;
  border-color: rgba(255, 255, 255, 0.1);
  box-shadow: 0 22px 52px rgba(0, 0, 0, 0.56);
}
.nps-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}
.nps-q {
  font-size: 13.5px;
  font-weight: 620;
  color: #334155;
}
[data-theme="dark"] .nps-q { color: #e2e8f0; }
.nps-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 27px;
  padding: 0 12px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 10%, #eff6ff);
  border: 1px solid color-mix(in srgb, var(--accent) 24%, transparent);
  color: var(--accent);
  font-size: 12px;
  font-weight: 700;
}
.nps-b-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
}
.nps-strip {
  display: grid;
  grid-template-columns: repeat(11, 1fr);
  gap: 6px;
  align-items: center;
  padding: 5px 0;
}
.nps-btn {
  width: 34px;
  height: 34px;
  justify-self: center;
  border-radius: 50%;
  border: 1px solid rgba(15, 23, 42, 0.09);
  background: #ffffff;
  color: #475569;
  font-size: 12.5px;
  font-weight: 620;
  cursor: pointer;
  display: grid;
  place-items: center;
  will-change: transform;
  transition: background-color 180ms ease, color 180ms ease, border-color 180ms ease, box-shadow 180ms ease;
}
[data-theme="dark"] .nps-btn { background: rgba(255, 255, 255, 0.05); border-color: rgba(255, 255, 255, 0.1); color: #cbd5e1; }
.nps-btn.is-near {
  border-color: color-mix(in srgb, var(--accent) 44%, transparent);
  background: color-mix(in srgb, var(--accent) 8%, #ffffff);
  color: var(--accent);
}
.nps-btn.is-hover:not(.is-sel) {
  border-color: color-mix(in srgb, var(--accent) 68%, transparent);
  background: color-mix(in srgb, var(--accent) 13%, #ffffff);
  color: var(--accent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 14%, transparent);
}
[data-theme="dark"] .nps-btn.is-hover:not(.is-sel) {
  background: color-mix(in srgb, var(--accent) 18%, rgba(255, 255, 255, 0.05));
}
.nps-btn.is-sel {
  background: linear-gradient(180deg, #3b82f6 0%, var(--accent) 100%);
  border-color: transparent;
  color: #ffffff;
  box-shadow: 0 6px 18px color-mix(in srgb, var(--accent) 45%, transparent), 0 0 0 4px color-mix(in srgb, var(--accent) 18%, transparent);
}
.nps-scale {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  color: #94a3b8;
}
`,
    js: `
const fxCanvas = document.getElementById('npsFx');
const fxCtx = fxCanvas.getContext('2d');
const strip = document.getElementById('npsStrip');
const badge = document.getElementById('npsBadge');
const btns = [];
for (let i = 0; i <= 10; i++) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'nps-btn mono';
  b.textContent = String(i);
  strip.appendChild(b);
  btns.push(b);
}

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

const idle = FORMA.createIdleController(stage, 2600);
const liftS = btns.map(() => new FORMA.Spring(0, { stiffness: 320, damping: 22 }));
let selected = 3;
let hoverIdx = -1;
let lastAuto = -1;

function updateProximity() {
  const focus = hoverIdx >= 0 ? hoverIdx : selected;
  btns.forEach((b, i) => {
    b.classList.toggle('is-hover', hoverIdx >= 0 && i === hoverIdx && i !== selected);
    b.classList.toggle('is-near', i !== selected && i !== hoverIdx && Math.abs(i - focus) === 1);
  });
}

function setSelected(score) {
  selected = Math.max(0, Math.min(10, score));
  badge.innerHTML = '<i class="nps-b-dot"></i>' + selected + ' / 10';
  btns.forEach((b, i) => {
    b.classList.toggle('is-sel', i === selected);
  });
  updateProximity();
}

btns.forEach((b, i) => {
  b.addEventListener('pointerenter', () => { idle.markInput(); hoverIdx = i; updateProximity(); });
  b.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); hoverIdx = i; setSelected(i); liftS[i].impulse(1.8); });
});
strip.addEventListener('pointerleave', () => { hoverIdx = -1; updateProximity(); });
document.getElementById('npsCard').addEventListener('pointermove', (e) => {
  const sr = strip.getBoundingClientRect();
  if (sr.width > 0) {
    const idx = Math.max(0, Math.min(10, Math.floor(((e.clientX - sr.left) / sr.width) * 11)));
    if (idx !== hoverIdx) {
      idle.markInput();
      hoverIdx = idx;
      updateProximity();
    }
  }
});
document.getElementById('npsCard').addEventListener('click', () => {
  idle.markInput();
  setSelected(selected === 7 ? 9 : 7);
});

setSelected(3);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const maxLift = Number(params.lift) || 6;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cw = Math.max(1, Math.round(fxCanvas.clientWidth * dpr));
  const ch = Math.max(1, Math.round(fxCanvas.clientHeight * dpr));
  if (fxCanvas.width !== cw || fxCanvas.height !== ch) { fxCanvas.width = cw; fxCanvas.height = ch; }
  fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  fxCtx.clearRect(0, 0, fxCanvas.clientWidth, fxCanvas.clientHeight);

  let focus = hoverIdx >= 0 ? hoverIdx : selected;
  if (idle.idle) {
    if (hoverIdx >= 0) {
      hoverIdx = -1;
      updateProximity();
    }
    const cyc = t % 4.6;
    const step = cyc < 0.85 ? 3 : cyc < 2.8 ? 9 : 7;
    if (step !== lastAuto) {
      lastAuto = step;
      setSelected(step);
    }
    focus = selected;
  }

  btns.forEach((b, i) => {
    const dist = Math.abs(i - focus);
    const pull = dist < 2.2 ? Math.cos((dist / 2.2) * Math.PI * 0.5) : 0;
    liftS[i].set(pull);
    const p = liftS[i].step(dt);
    const y = -p * maxLift * 0.6;
    const sc = 1 + p * 0.18;
    b.style.transform = 'translateY(' + y.toFixed(2) + 'px) scale(' + sc.toFixed(3) + ')';
  });

  const fr = btns[focus].getBoundingClientRect();
  if (fr.width > 0) {
    const gx = fr.left + fr.width * 0.5;
    const gy = fr.top + fr.height * 0.5;
    const g = fxCtx.createRadialGradient(gx, gy, 6, gx, gy, 84);
    g.addColorStop(0, 'rgba(37, 99, 235, 0.14)');
    g.addColorStop(1, 'rgba(37, 99, 235, 0)');
    fxCtx.fillStyle = g;
    fxCtx.beginPath();
    fxCtx.arc(gx, gy, 84, 0, Math.PI * 2);
    fxCtx.fill();
  }
});
`,
  },

  // 340. motion-feedback-mood-bar
  {
    slug: 'motion-feedback-mood-bar',
    section: 'motion',
    group: 'collab-saas',
    titleZh: '极简几何满意度胶囊',
    titleEn: 'Minimalist Mood Face Bar',
    summaryZh: '暗黑玻璃胶囊内三枚极简几何表情随发光蓝宝石玻璃滑块丝滑切换并点亮表情轮廓。',
    summaryEn: 'Dark obsidian pill housing three minimalist geometric vector mood faces with luminous gliding sapphire glass lens.',
    tags: ['暗黑质感', '暗色模式', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'stiffness', labelZh: '滑块弹力', labelEn: 'Morph Spring', type: 'range', defaultValue: 260, min: 140, max: 460, step: 20 },
      { key: 'accent', labelZh: '透镜高亮色', labelEn: 'Lens Accent', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<canvas class="fmb-canvas" id="fmbCanvas"></canvas>
<div class="fmb-wrap">
  <div class="fmb-bar" id="fmbBar">
    <div class="fmb-lens" id="fmbLens"></div>
    <button class="fmb-btn" data-i="0" type="button" aria-label="Unhappy">
      <svg width="42" height="42" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="12.5" stroke="currentColor" stroke-width="1.65"/>
        <circle cx="11.6" cy="13.5" r="1.35" fill="currentColor"/>
        <circle cx="20.4" cy="13.5" r="1.35" fill="currentColor"/>
        <path d="M11 21.4 Q16 17 21 21.4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
      </svg>
    </button>
    <button class="fmb-btn active" data-i="1" type="button" aria-label="Neutral">
      <svg width="42" height="42" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="12.5" stroke="currentColor" stroke-width="1.65"/>
        <circle cx="11.6" cy="13.5" r="1.35" fill="currentColor"/>
        <circle cx="20.4" cy="13.5" r="1.35" fill="currentColor"/>
        <line x1="11.5" y1="20" x2="20.5" y2="20" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
      </svg>
    </button>
    <button class="fmb-btn" data-i="2" type="button" aria-label="Happy">
      <svg width="42" height="42" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="12.5" stroke="currentColor" stroke-width="1.65"/>
        <circle cx="11.6" cy="13.5" r="1.35" fill="currentColor"/>
        <circle cx="20.4" cy="13.5" r="1.35" fill="currentColor"/>
        <path d="M11 18.8 Q16 23.6 21 18.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
      </svg>
    </button>
  </div>
</div>
`,
    css: `
body { background: #040507; }
.fmb-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.fmb-wrap {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
}
.fmb-bar {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, 126px);
  padding: 10px;
  border-radius: 999px;
  background: linear-gradient(180deg, #141a26 0%, #0a0e16 100%);
  border: 1px solid rgba(255, 255, 255, 0.11);
  box-shadow: 0 30px 76px rgba(0, 0, 0, 0.76), inset 0 1px 0 rgba(255, 255, 255, 0.1);
}
.fmb-lens {
  position: absolute;
  top: 10px;
  left: 18px;
  width: 110px;
  height: 82px;
  border-radius: 999px;
  background: radial-gradient(circle at 50% 34%, color-mix(in srgb, var(--accent) 30%, #0f2944) 0%, color-mix(in srgb, var(--accent) 14%, #091426) 100%);
  border: 1.8px solid color-mix(in srgb, var(--accent) 56%, #38bdf8);
  box-shadow: 0 6px 30px color-mix(in srgb, var(--accent) 44%, transparent), inset 0 1px 0 rgba(186, 230, 253, 0.42);
  pointer-events: none;
  will-change: transform;
}
.fmb-btn {
  position: relative;
  z-index: 1;
  width: 126px;
  height: 82px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: #475569;
  display: grid;
  place-items: center;
  cursor: pointer;
  will-change: transform;
  transition: color 220ms ease, filter 220ms ease;
}
.fmb-btn:hover { color: #94a3b8; }
.fmb-btn.active {
  color: #e0f2fe;
  filter: drop-shadow(0 0 12px color-mix(in srgb, var(--accent) 72%, transparent));
}
`,
    js: `
const canvas = document.getElementById('fmbCanvas');
const ctx = canvas.getContext('2d');
const bar = document.getElementById('fmbBar');
const lens = document.getElementById('fmbLens');
const btns = Array.from(document.querySelectorAll('.fmb-btn'));

let params = Object.assign({}, FORMA.params);
const xS = new FORMA.Spring(126, { stiffness: Number(params.stiffness) || 260, damping: 21 });
const scS = btns.map((_, i) => new FORMA.Spring(i === 1 ? 1.08 : 0.94, { stiffness: 320, damping: 20 }));

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  xS.stiffness = Number(params.stiffness) || 260;
});

const idle = FORMA.createIdleController(stage, 2800);
let sel = 1;
let lastAuto = -1;
const ripples = [];

function pick(idx) {
  const next = ((idx % 3) + 3) % 3;
  sel = next;
  xS.set(sel * 126);
  btns.forEach((b, i) => {
    b.classList.toggle('active', i === sel);
    scS[i].set(i === sel ? 1.12 : 0.93);
    if (i === sel) scS[i].impulse(2.0);
  });
  const br = btns[sel].getBoundingClientRect();
  if (br.width) ripples.push({ x: br.left + br.width * 0.5, y: br.top + br.height * 0.5, r: 28, maxR: 112, a: 0.62 });
}

btns.forEach((b) => {
  b.addEventListener('pointerenter', () => {
    idle.markInput();
    pick(Number(b.dataset.i));
  });
  b.addEventListener('click', (e) => {
    e.stopPropagation();
    idle.markInput();
    const idx = Number(b.dataset.i);
    pick(idx === sel ? (sel + 1) % 3 : idx);
  });
});

bar.addEventListener('click', () => {
  idle.markInput();
  pick((sel + 1) % 3);
});

pick(1);
xS.snap(126);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cw = Math.max(1, Math.round(canvas.clientWidth * dpr));
  const ch = Math.max(1, Math.round(canvas.clientHeight * dpr));
  if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);

  if (idle.idle) {
    const cyc = t % 4.6;
    const step = cyc < 0.85 ? 1 : cyc < 2.85 ? 2 : 0;
    if (step !== lastAuto) {
      lastAuto = step;
      pick(step);
    }
  }
  const prev = xS.value;
  const x = xS.step(dt);
  const vel = Math.abs(x - prev) / Math.max(0.008, dt);
  const stretch = 1 + FORMA.clamp(vel / 1800, 0, 0.24);
  lens.style.transform = 'translateX(' + x.toFixed(2) + 'px) scaleX(' + stretch.toFixed(3) + ')';
  btns.forEach((b, i) => {
    const s = scS[i].step(dt);
    b.style.transform = 'scale(' + s.toFixed(3) + ')';
  });

  const lr = lens.getBoundingClientRect();
  if (lr.width > 0) {
    const gx = lr.left + lr.width * 0.5;
    const gy = lr.top + lr.height * 0.5;
    const pulse = 1 + 0.08 * Math.sin(t * 3.6);
    const g = ctx.createRadialGradient(gx, gy, 12, gx, gy, 145 * pulse);
    g.addColorStop(0, 'rgba(56, 189, 248, 0.34)');
    g.addColorStop(0.5, 'rgba(59, 130, 246, 0.14)');
    g.addColorStop(1, 'rgba(37, 99, 235, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(gx, gy, 145 * pulse, 0, Math.PI * 2);
    ctx.fill();
  }

  for (let i = ripples.length - 1; i >= 0; i--) {
    const rp = ripples[i];
    rp.r += (rp.maxR - rp.r) * Math.min(1, dt * 6.5);
    rp.a -= dt * 1.2;
    if (rp.a <= 0.01) { ripples.splice(i, 1); continue; }
    ctx.strokeStyle = 'rgba(56, 189, 248, ' + rp.a.toFixed(3) + ')';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
    ctx.stroke();
  }
});
`,
  },

  // 341. motion-setup-checklist-pill
  {
    slug: 'motion-setup-checklist-pill',
    section: 'motion',
    group: 'collab-saas',
    titleZh: '新手引导进度折叠条',
    titleEn: 'Onboarding Checklist Pill',
    summaryZh: '纯净陶瓷白 Setup Guide 折叠胶囊平滑展开 4 项引导清单，逐项点亮蓝色完成勾标并驱动扇形进度环满格。',
    summaryEn: 'Crisp porcelain Setup Guide pill smoothly unfolding 4 onboarding tasks with animated radial progress pie and Done/Next pills.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '展开刚度', labelEn: 'Expand Spring', type: 'range', defaultValue: 260, min: 150, max: 440, step: 20 },
      { key: 'accent', labelZh: '完成主色', labelEn: 'Progress Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<canvas class="scp-fx" id="scpFx"></canvas>
<div class="scp-card" id="scpCard">
  <button class="scp-head" id="scpHead" type="button">
    <span class="scp-pie-wrap">
      <svg width="26" height="26" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" fill="color-mix(in srgb, var(--accent) 14%, #eff6ff)"/>
        <circle id="scpPie" cx="12" cy="12" r="5" fill="none" stroke="var(--accent)" stroke-width="10" transform="rotate(-90 12 12)"/>
        <path id="scpPieChk" d="M8.5 12.2l2.3 2.3 4.8-5" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>
      </svg>
    </span>
    <span class="scp-title">Setup Guide</span>
    <span class="scp-cnt mono" id="scpCnt">2/4</span>
    <svg class="scp-chev" id="scpChev" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
  </button>
  <div class="scp-drawer" id="scpDrawer">
    <div class="scp-list" id="scpList">
      <button class="scp-row done" data-i="0" type="button">
        <span class="scp-ck"><svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="3.5 8.5 6.5 11.5 12.5 4.8"/></svg></span>
        <span class="scp-lbl">Create workspace</span>
        <span class="scp-tag">Done</span>
      </button>
      <button class="scp-row done" data-i="1" type="button">
        <span class="scp-ck"><svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="3.5 8.5 6.5 11.5 12.5 4.8"/></svg></span>
        <span class="scp-lbl">Configure brand tokens</span>
        <span class="scp-tag">Done</span>
      </button>
      <button class="scp-row" data-i="2" type="button">
        <span class="scp-ck"><svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="3.5 8.5 6.5 11.5 12.5 4.8"/></svg></span>
        <span class="scp-lbl">Invite collaborators</span>
        <span class="scp-tag">Next</span>
      </button>
      <button class="scp-row" data-i="3" type="button">
        <span class="scp-ck"><svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="3.5 8.5 6.5 11.5 12.5 4.8"/></svg></span>
        <span class="scp-lbl">Publish first drop</span>
        <span class="scp-tag">Next</span>
      </button>
    </div>
  </div>
</div>
`,
    css: `
body { background: #ffffff; }
[data-theme="dark"] body, body[data-theme="dark"] { background: #050608; }
.scp-fx {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.scp-card {
  position: relative;
  z-index: 1;
  width: 248px;
  max-width: 90vw;
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 22px;
  padding: 6px 12px;
  box-shadow: 0 14px 36px rgba(15, 23, 42, 0.07), 0 3px 8px rgba(15, 23, 42, 0.04);
  will-change: width;
  transition: border-color 240ms ease, box-shadow 240ms ease;
}
.scp-card.is-open {
  border-color: color-mix(in srgb, var(--accent) 22%, rgba(15, 23, 42, 0.07));
  box-shadow: 0 20px 48px color-mix(in srgb, var(--accent) 11%, rgba(15, 23, 42, 0.05)), 0 3px 8px rgba(15, 23, 42, 0.04);
}
[data-theme="dark"] .scp-card {
  background: #141821;
  border-color: rgba(255, 255, 255, 0.1);
  box-shadow: 0 22px 52px rgba(0, 0, 0, 0.56);
}
.scp-head {
  width: 100%;
  height: 46px;
  padding: 0 4px;
  border: 0;
  background: transparent;
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  white-space: nowrap;
}
.scp-pie-wrap {
  width: 26px;
  height: 26px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}
.scp-title {
  font-size: 14px;
  font-weight: 660;
  color: #0f172a;
  margin-right: auto;
  letter-spacing: -0.015em;
}
[data-theme="dark"] .scp-title { color: #f8fafc; }
.scp-cnt {
  padding: 3px 10px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 11%, #eff6ff);
  color: var(--accent);
  font-size: 11.5px;
  font-weight: 700;
}
[data-theme="dark"] .scp-cnt { background: color-mix(in srgb, var(--accent) 22%, #0f172a); color: #93c5fd; }
.scp-chev { color: #64748b; will-change: transform; flex-shrink: 0; }
.scp-drawer {
  overflow: hidden;
  height: 0;
  opacity: 0;
  will-change: height, opacity;
}
.scp-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 8px 0 10px;
  border-top: 1px solid rgba(15, 23, 42, 0.06);
  margin-top: 4px;
}
[data-theme="dark"] .scp-list { border-top-color: rgba(255, 255, 255, 0.07); }
.scp-row {
  width: 100%;
  height: 42px;
  padding: 0 8px;
  border-radius: 11px;
  border: 0;
  background: transparent;
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  text-align: left;
  white-space: nowrap;
  transition: background-color 180ms ease;
}
.scp-row:hover, .scp-row.is-hi { background: color-mix(in srgb, var(--accent) 6.5%, #f8fbff); }
[data-theme="dark"] .scp-row:hover, [data-theme="dark"] .scp-row.is-hi { background: rgba(255, 255, 255, 0.05); }
.scp-ck {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  flex-shrink: 0;
  border: 1.6px solid #cbd5e1;
  background: transparent;
  color: transparent;
  display: grid;
  place-items: center;
  transition: background-color 220ms ease, border-color 220ms ease, color 200ms ease, transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
}
.scp-row.done .scp-ck {
  background: var(--accent);
  border-color: var(--accent);
  color: #ffffff;
}
.scp-lbl {
  flex: 1;
  font-size: 13px;
  font-weight: 560;
  color: #475569;
  transition: color 200ms ease;
}
.scp-row.done .scp-lbl { color: #0f172a; }
[data-theme="dark"] .scp-lbl { color: #94a3b8; }
[data-theme="dark"] .scp-row.done .scp-lbl { color: #f1f5f9; }
.scp-tag {
  padding: 2.5px 9px;
  border-radius: 8px;
  font-size: 11px;
  font-weight: 620;
  background: color-mix(in srgb, var(--accent) 9%, #eff6ff);
  color: var(--accent);
}
.scp-row.done .scp-tag {
  background: color-mix(in srgb, var(--accent) 10%, #f1f5f9);
  color: #60a5fa;
}
`,
    js: `
const fxCanvas = document.getElementById('scpFx');
const fxCtx = fxCanvas.getContext('2d');
const card = document.getElementById('scpCard');
const head = document.getElementById('scpHead');
const drawer = document.getElementById('scpDrawer');
const list = document.getElementById('scpList');
const chev = document.getElementById('scpChev');
const cntEl = document.getElementById('scpCnt');
const pie = document.getElementById('scpPie');
const pieChk = document.getElementById('scpPieChk');
const rows = Array.from(document.querySelectorAll('.scp-row'));
const C = 2 * Math.PI * 5;
pie.style.strokeDasharray = C.toFixed(2);

let params = Object.assign({}, FORMA.params);
const openS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 260, damping: 24 });
const pieS = new FORMA.Spring(0.5, { stiffness: 220, damping: 24 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  openS.stiffness = Number(params.stiffness) || 260;
});

const idle = FORMA.createIdleController(stage, 2800);
const done = [true, true, false, false];
let open = false;
let lastAuto = -1;
const sparks = [];

function spawnSparks(el) {
  const r = el.getBoundingClientRect();
  if (!r.width) return;
  const cx = r.left + 16;
  const cy = r.top + r.height * 0.5;
  for (let i = 0; i < 7; i++) {
    const a = (Math.PI * 2 * i) / 7 + Math.random() * 0.4;
    const s = 32 + Math.random() * 55;
    sparks.push({ x: cx, y: cy, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1, r: 1.6 + Math.random() * 1.4 });
  }
}

function setOpen(val) {
  open = val;
  openS.set(open ? 1 : 0);
  card.classList.toggle('is-open', open);
}

function sync() {
  let c = 0;
  rows.forEach((r, i) => {
    r.classList.toggle('done', done[i]);
    r.querySelector('.scp-tag').textContent = done[i] ? 'Done' : 'Next';
    if (done[i]) c++;
  });
  cntEl.textContent = c + '/4';
  pieS.set(c / 4);
  pieChk.setAttribute('opacity', c === 4 ? '1' : '0');
}

card.addEventListener('pointerenter', () => {
  idle.markInput();
  setOpen(true);
});
head.addEventListener('click', (e) => {
  e.stopPropagation();
  idle.markInput();
  setOpen(!open);
});

rows.forEach((r, i) => {
  r.addEventListener('click', (e) => {
    e.stopPropagation();
    idle.markInput();
    done[i] = !done[i];
    if (done[i]) spawnSparks(r);
    sync();
  });
});

card.addEventListener('click', () => {
  idle.markInput();
  setOpen(true);
  const nextUndone = done.findIndex((d) => !d);
  if (nextUndone >= 0) {
    done[nextUndone] = true;
    spawnSparks(rows[nextUndone]);
  } else {
    done[2] = false;
    done[3] = false;
  }
  sync();
});

sync();
setOpen(false);
openS.snap(0);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cw = Math.max(1, Math.round(fxCanvas.clientWidth * dpr));
  const ch = Math.max(1, Math.round(fxCanvas.clientHeight * dpr));
  if (fxCanvas.width !== cw || fxCanvas.height !== ch) { fxCanvas.width = cw; fxCanvas.height = ch; }
  fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  fxCtx.clearRect(0, 0, fxCanvas.clientWidth, fxCanvas.clientHeight);

  if (idle.idle) {
    const cyc = t % 5.4;
    const step = cyc < 1.15 ? 0 : cyc < 2.2 ? 1 : cyc < 3.6 ? 2 : 3;
    if (step !== lastAuto) {
      lastAuto = step;
      if (step === 0) {
        setOpen(false);
        done[2] = false; done[3] = false; sync();
      } else if (step === 1) {
        setOpen(true);
        done[2] = false; done[3] = false; sync();
      } else if (step === 2) {
        setOpen(true);
        done[2] = true; done[3] = false; sync();
        spawnSparks(rows[2]);
      } else {
        setOpen(true);
        done[2] = true; done[3] = true; sync();
        spawnSparks(rows[3]);
      }
    }
    rows.forEach((r, idx) => r.classList.toggle('is-hi', step >= 1 && idx === Math.min(3, step)));
  } else {
    rows.forEach((r) => r.classList.remove('is-hi'));
  }

  const v = FORMA.clamp(openS.step(dt), 0, 1.04);
  const vc = FORMA.clamp(v, 0, 1);
  const cardW = FORMA.lerp(248, 392, vc);
  card.style.width = cardW.toFixed(1) + 'px';
  const fullH = (list.offsetHeight || 190) + 6;
  drawer.style.height = Math.max(0, v * fullH).toFixed(1) + 'px';
  drawer.style.opacity = FORMA.clamp(v * 1.28, 0, 1).toFixed(3);
  chev.style.transform = 'rotate(' + (vc * 180).toFixed(1) + 'deg)';
  const p = FORMA.clamp(pieS.step(dt), 0, 1);
  pie.style.strokeDashoffset = (C * (1 - p)).toFixed(2);

  if (vc > 0.05) {
    const cr = card.getBoundingClientRect();
    const gx = cr.left + cr.width * 0.5;
    const gy = cr.top + cr.height * 0.52;
    const rx = cr.width * 0.65;
    const ry = cr.height * 0.68;
    fxCtx.save();
    fxCtx.translate(gx, gy);
    fxCtx.scale(rx / Math.max(1, ry), 1);
    const g = fxCtx.createRadialGradient(0, 0, 10, 0, 0, ry);
    g.addColorStop(0, 'rgba(37, 99, 235, ' + (0.045 * vc).toFixed(3) + ')');
    g.addColorStop(1, 'rgba(37, 99, 235, 0)');
    fxCtx.fillStyle = g;
    fxCtx.beginPath();
    fxCtx.arc(0, 0, ry, 0, Math.PI * 2);
    fxCtx.fill();
    fxCtx.restore();
  }

  for (let i = sparks.length - 1; i >= 0; i--) {
    const sp = sparks[i];
    sp.x += sp.vx * dt;
    sp.y += sp.vy * dt;
    sp.life -= dt * 2.1;
    if (sp.life <= 0) { sparks.splice(i, 1); continue; }
    fxCtx.fillStyle = 'rgba(37, 99, 235, ' + (sp.life * 0.85).toFixed(3) + ')';
    fxCtx.beginPath();
    fxCtx.arc(sp.x, sp.y, sp.r * sp.life, 0, Math.PI * 2);
    fxCtx.fill();
  }
});
`,
  },

  // 342. motion-referral-copy-card
  {
    slug: 'motion-referral-copy-card',
    section: 'motion',
    group: 'collab-saas',
    titleZh: '邀请好友链接复制卡',
    titleEn: 'Referral Link Copy Card',
    summaryZh: '极简陶瓷白邀请链接卡片配有 +1 Month 奖励徽章，点击 Copy Link 丝滑形变为 Copied ✓ 并散发柔和蓝光晕。',
    summaryEn: 'Minimalist white referral link card with +1 Month badge, one-click Copy Link -> Copied ✓ morph and soft sapphire halo bloom.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '按钮弹力', labelEn: 'Button Spring', type: 'range', defaultValue: 340, min: 180, max: 520, step: 20 },
      { key: 'accent', labelZh: '按钮高亮色', labelEn: 'Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<canvas class="rcc-fx" id="rccFx"></canvas>
<div class="rcc-wrap" id="rccWrap">
  <div class="rcc-card" id="rccCard">
    <div class="rcc-head">
      <span class="rcc-kicker mono">REFERRAL LINK</span>
      <span class="rcc-reward"><i class="rcc-dot"></i>+1 Month</span>
    </div>
    <div class="rcc-well">
      <span class="rcc-link-ic">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
      </span>
      <span class="rcc-url mono">forma.design/r/vane</span>
      <button class="rcc-btn" id="rccBtn" type="button">
        <span class="rcc-btn-sheen" id="rccSheen"></span>
        <span class="rcc-btn-ic" id="rccBtnIc">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
        </span>
        <span id="rccBtnLbl">Copy Link</span>
      </button>
    </div>
  </div>
</div>
`,
    css: `
body { background: #ffffff; }
[data-theme="dark"] body, body[data-theme="dark"] { background: #050608; }
.rcc-fx {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.rcc-wrap {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
}
.rcc-card {
  position: relative;
  width: min(472px, 90vw);
  padding: 22px 24px 24px;
  border-radius: 24px;
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow: 0 20px 50px rgba(37, 99, 235, 0.09), 0 4px 12px rgba(15, 23, 42, 0.04);
  display: flex;
  flex-direction: column;
  gap: 16px;
  cursor: pointer;
  transition: border-color 240ms ease, box-shadow 240ms ease, transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
}
.rcc-card.is-hover {
  transform: translateY(-2px);
  border-color: color-mix(in srgb, var(--accent) 26%, rgba(15, 23, 42, 0.08));
  box-shadow: 0 26px 58px color-mix(in srgb, var(--accent) 15%, rgba(15, 23, 42, 0.05));
}
.rcc-card.is-copied {
  border-color: color-mix(in srgb, var(--accent) 30%, rgba(15, 23, 42, 0.08));
  box-shadow: 0 24px 56px color-mix(in srgb, var(--accent) 18%, transparent), 0 4px 12px rgba(15, 23, 42, 0.04);
}
[data-theme="dark"] .rcc-card {
  background: #141821;
  border-color: rgba(255, 255, 255, 0.1);
  box-shadow: 0 22px 52px rgba(0, 0, 0, 0.56);
}
.rcc-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.rcc-kicker {
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.09em;
  color: #94a3b8;
}
.rcc-reward {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 26px;
  padding: 0 11px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 11%, #eff6ff);
  color: var(--accent);
  font-size: 11.5px;
  font-weight: 680;
}
.rcc-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
}
.rcc-well {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 58px;
  padding: 6px 6px 6px 16px;
  border-radius: 16px;
  background: #f8fafc;
  border: 1px solid rgba(15, 23, 42, 0.07);
}
[data-theme="dark"] .rcc-well { background: rgba(255, 255, 255, 0.05); border-color: rgba(255, 255, 255, 0.09); }
.rcc-link-ic {
  color: #94a3b8;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}
.rcc-url {
  flex: 1;
  font-size: 13.5px;
  font-weight: 560;
  color: #1e293b;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
[data-theme="dark"] .rcc-url { color: #e2e8f0; }
.rcc-btn {
  position: relative;
  overflow: hidden;
  height: 44px;
  min-width: 122px;
  padding: 0 18px;
  border-radius: 12px;
  border: 0;
  background: linear-gradient(180deg, #3b82f6 0%, var(--accent) 100%);
  color: #ffffff;
  font-size: 13px;
  font-weight: 640;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
  white-space: nowrap;
  box-shadow: 0 8px 22px color-mix(in srgb, var(--accent) 42%, transparent);
  will-change: transform;
}
.rcc-btn-sheen {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 44px;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.28), transparent);
  transform: translateX(-80px) skewX(-20deg);
  pointer-events: none;
}
.rcc-btn-ic { display: grid; place-items: center; }
.rcc-btn.is-copied .rcc-btn-ic { order: 2; }
`,
    js: `
const fxCanvas = document.getElementById('rccFx');
const fxCtx = fxCanvas.getContext('2d');
const card = document.getElementById('rccCard');
const btn = document.getElementById('rccBtn');
const sheen = document.getElementById('rccSheen');
const btnIc = document.getElementById('rccBtnIc');
const btnLbl = document.getElementById('rccBtnLbl');

const copySvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
const checkSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';

let params = Object.assign({}, FORMA.params);
const btnS = new FORMA.Spring(1, { stiffness: Number(params.stiffness) || 340, damping: 19 });
const haloS = new FORMA.Spring(0, { stiffness: 180, damping: 24 });
const hoverS = new FORMA.Spring(0, { stiffness: 220, damping: 22 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  btnS.stiffness = Number(params.stiffness) || 340;
});

const idle = FORMA.createIdleController(stage, 2800);
let copied = false;
let lastPhase = -1;
const sparks = [];

function spawnBurst() {
  const br = btn.getBoundingClientRect();
  if (!br.width) return;
  const cx = br.left + br.width * 0.5;
  const cy = br.top + br.height * 0.5;
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI * 2 * i) / 10 + Math.random() * 0.4;
    const s = 45 + Math.random() * 72;
    sparks.push({ x: cx, y: cy, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 12, life: 1, r: 1.8 + Math.random() * 1.8 });
  }
}

function setCopied(val) {
  copied = val;
  card.classList.toggle('is-copied', copied);
  btn.classList.toggle('is-copied', copied);
  btnIc.innerHTML = copied ? checkSvg : copySvg;
  btnLbl.textContent = copied ? 'Copied' : 'Copy Link';
  haloS.set(copied ? 1 : 0);
  if (copied) {
    btnS.impulse(2.6);
    spawnBurst();
  }
}

card.addEventListener('pointerenter', () => {
  card.classList.add('is-hover');
  hoverS.set(1);
});
card.addEventListener('pointerleave', () => {
  card.classList.remove('is-hover');
  hoverS.set(0);
});
btn.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); setCopied(!copied); });
card.addEventListener('click', () => { idle.markInput(); setCopied(!copied); });

setCopied(false);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cw = Math.max(1, Math.round(fxCanvas.clientWidth * dpr));
  const ch = Math.max(1, Math.round(fxCanvas.clientHeight * dpr));
  if (fxCanvas.width !== cw || fxCanvas.height !== ch) { fxCanvas.width = cw; fxCanvas.height = ch; }
  fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  fxCtx.clearRect(0, 0, fxCanvas.clientWidth, fxCanvas.clientHeight);

  if (idle.idle) {
    const cyc = t % 5.0;
    const phase = cyc < 1.15 ? 0 : cyc < 4.35 ? 1 : 0;
    if (phase !== lastPhase) {
      lastPhase = phase;
      setCopied(phase === 1);
    }
  }
  const sc = btnS.step(dt);
  btn.style.transform = 'scale(' + sc.toFixed(4) + ')';
  const hv = FORMA.clamp(haloS.step(dt), 0, 1);
  const hov = FORMA.clamp(hoverS.step(dt), 0, 1);

  const sx = ((t * 0.65) % 1.8) * 180 - 70;
  sheen.style.transform = 'translateX(' + sx.toFixed(1) + 'px) skewX(-20deg)';

  const cr = card.getBoundingClientRect();
  if (cr.width > 0) {
    const gx = cr.left + cr.width * 0.5;
    const gy = cr.top + cr.height * 0.62;
    const rx = cr.width * 0.72;
    const ry = cr.height * 1.1;
    const a = 0.025 + hv * 0.055 + hov * 0.03;
    fxCtx.save();
    fxCtx.translate(gx, gy);
    fxCtx.scale(rx / Math.max(1, ry), 1);
    const g = fxCtx.createRadialGradient(0, 0, 12, 0, 0, ry);
    g.addColorStop(0, 'rgba(37, 99, 235, ' + a.toFixed(3) + ')');
    g.addColorStop(0.55, 'rgba(37, 99, 235, ' + (a * 0.35).toFixed(3) + ')');
    g.addColorStop(1, 'rgba(37, 99, 235, 0)');
    fxCtx.fillStyle = g;
    fxCtx.beginPath();
    fxCtx.arc(0, 0, ry, 0, Math.PI * 2);
    fxCtx.fill();
    fxCtx.restore();
  }

  for (let i = sparks.length - 1; i >= 0; i--) {
    const sp = sparks[i];
    sp.x += sp.vx * dt;
    sp.y += sp.vy * dt;
    sp.life -= dt * 2.0;
    if (sp.life <= 0) { sparks.splice(i, 1); continue; }
    fxCtx.fillStyle = 'rgba(37, 99, 235, ' + (sp.life * 0.85).toFixed(3) + ')';
    fxCtx.beginPath();
    fxCtx.arc(sp.x, sp.y, sp.r * sp.life, 0, Math.PI * 2);
    fxCtx.fill();
  }
});
`,
  },

  // 343. motion-waitlist-rank-pill
  {
    slug: 'motion-waitlist-rank-pill',
    section: 'motion',
    group: 'collab-saas',
    titleZh: '候补队列排位跃升卡',
    titleEn: 'Waitlist Rank Boost Card',
    summaryZh: '暗黑玻璃先享候补排位卡片内置三位机械纵滚里程表数字轮、跃升增幅徽章与底部发光进位进度条。',
    summaryEn: 'Dark obsidian early-access rank card with bold 3-drum vertical mechanical odometer (#410 -> #108 -> #012), boost delta pill and glowing progress rail.',
    tags: ['暗黑质感', '暗色模式', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'stiffness', labelZh: '滚轮弹力', labelEn: 'Drum Spring', type: 'range', defaultValue: 130, min: 60, max: 260, step: 10 },
      { key: 'accent', labelZh: '跃升高亮', labelEn: 'Boost Accent', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<canvas class="wlp-canvas" id="wlpCanvas"></canvas>
<div class="wlp-wrap">
  <div class="wlp-card" id="wlpCard">
    <div class="wlp-top">
      <div class="wlp-left">
        <div class="wlp-eyebrow"><i class="wlp-dot"></i><span class="mono">EARLY ACCESS</span></div>
        <div class="wlp-sub mono">QUEUE RANK</div>
        <div class="wlp-delta mono" id="wlpDelta">↑ 2</div>
      </div>
      <div class="wlp-odo">
        <span class="wlp-hash mono">#</span>
        <div class="wlp-drum"><div class="wlp-strip mono" id="drum0"></div></div>
        <div class="wlp-drum"><div class="wlp-strip mono" id="drum1"></div></div>
        <div class="wlp-drum"><div class="wlp-strip mono" id="drum2"></div></div>
      </div>
      <button class="wlp-boost" id="wlpBoost" type="button" aria-label="Boost waitlist rank">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 11 12 6 7 11"/><polyline points="17 17 12 12 7 17"/></svg>
      </button>
    </div>
    <div class="wlp-track">
      <div class="wlp-fill" id="wlpFill"><span class="wlp-spark" id="wlpSpark"></span></div>
    </div>
  </div>
</div>
`,
    css: `
body { background: #050608; }
.wlp-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.wlp-wrap {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
}
.wlp-card {
  position: relative;
  width: min(448px, 90vw);
  padding: 22px 24px 20px;
  border-radius: 22px;
  background: linear-gradient(180deg, #161d2c 0%, #0b0f18 100%);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 28px 70px rgba(0, 0, 0, 0.74), inset 0 1px 0 rgba(255, 255, 255, 0.11);
  display: flex;
  flex-direction: column;
  gap: 18px;
  cursor: pointer;
  transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1), border-color 220ms ease, box-shadow 220ms ease;
}
.wlp-card:hover {
  transform: translateY(-2px);
  border-color: rgba(96, 165, 250, 0.34);
  box-shadow: 0 32px 78px rgba(0, 0, 0, 0.78), 0 0 42px rgba(59, 130, 246, 0.16);
}
.wlp-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
}
.wlp-left {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.wlp-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.09em;
  color: #94a3b8;
}
.wlp-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #60a5fa;
  box-shadow: 0 0 10px #60a5fa;
}
.wlp-sub {
  font-size: 9.5px;
  letter-spacing: 0.09em;
  color: #475569;
}
.wlp-delta {
  width: fit-content;
  margin-top: 3px;
  padding: 3px 10px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 22%, #111b33);
  border: 1px solid color-mix(in srgb, var(--accent) 48%, transparent);
  color: #93c5fd;
  font-size: 11px;
  font-weight: 700;
}
.wlp-odo {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 10px 18px;
  border-radius: 15px;
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: inset 0 3px 10px rgba(0, 0, 0, 0.56);
}
.wlp-hash {
  font-size: 26px;
  font-weight: 660;
  color: #60a5fa;
  margin-right: 2px;
}
.wlp-drum {
  width: 26px;
  height: 44px;
  overflow: hidden;
  -webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 20%, #000 80%, transparent 100%);
  mask-image: linear-gradient(180deg, transparent 0%, #000 20%, #000 80%, transparent 100%);
}
.wlp-strip {
  display: flex;
  flex-direction: column;
  align-items: center;
  will-change: transform;
}
.wlp-strip span {
  height: 44px;
  line-height: 44px;
  font-size: 36px;
  font-weight: 700;
  color: #f8fafc;
}
.wlp-boost {
  width: 44px;
  height: 44px;
  border-radius: 13px;
  border: 1px solid color-mix(in srgb, var(--accent) 52%, transparent);
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 30%, #18233a) 0%, #111829 100%);
  color: #93c5fd;
  display: grid;
  place-items: center;
  cursor: pointer;
  box-shadow: 0 6px 20px color-mix(in srgb, var(--accent) 32%, transparent);
  transition: transform 150ms ease, background-color 180ms ease;
}
.wlp-boost:hover { transform: translateY(-2px); color: #ffffff; }
.wlp-boost:active { transform: scale(0.92); }
.wlp-track {
  position: relative;
  height: 5px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.09);
}
.wlp-fill {
  position: relative;
  height: 100%;
  width: 18%;
  border-radius: 999px;
  background: linear-gradient(90deg, #1d4ed8 0%, var(--accent) 55%, #7dd3fc 100%);
  box-shadow: 0 0 16px color-mix(in srgb, var(--accent) 60%, transparent);
  will-change: width;
}
.wlp-spark {
  position: absolute;
  right: -4px;
  top: 50%;
  width: 10px;
  height: 10px;
  margin-top: -5px;
  border-radius: 50%;
  background: #f0f9ff;
  box-shadow: 0 0 12px #7dd3fc, 0 0 24px var(--accent);
}
`,
    js: `
const canvas = document.getElementById('wlpCanvas');
const ctx = canvas.getContext('2d');
const strips = [0, 1, 2].map((i) => {
  const el = document.getElementById('drum' + i);
  let html = '';
  for (let d = 0; d <= 9; d++) html += '<span>' + d + '</span>';
  el.innerHTML = html;
  return el;
});
const deltaEl = document.getElementById('wlpDelta');
const fillEl = document.getElementById('wlpFill');
const sparkEl = document.getElementById('wlpSpark');
const boostBtn = document.getElementById('wlpBoost');
const card = document.getElementById('wlpCard');

let params = Object.assign({}, FORMA.params);
const k0 = Number(params.stiffness) || 130;
const dS = [
  new FORMA.Spring(4, { stiffness: k0, damping: 20 }),
  new FORMA.Spring(1, { stiffness: k0 * 0.9, damping: 19 }),
  new FORMA.Spring(0, { stiffness: k0 * 0.82, damping: 18 }),
];
const barS = new FORMA.Spring(0.18, { stiffness: 140, damping: 22 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  const k = Number(params.stiffness) || 130;
  dS[0].stiffness = k;
  dS[1].stiffness = k * 0.9;
  dS[2].stiffness = k * 0.82;
});

const idle = FORMA.createIdleController(stage, 2800);
const ranks = [
  { num: 410, delta: '↑ 2', bar: 0.16 },
  { num: 108, delta: '↑ 304', bar: 0.74 },
  { num: 100, delta: '↑ 312', bar: 0.78 },
  { num: 12, delta: '↑ 400', bar: 0.94 },
];
let curIdx = 0;
let lastAuto = -1;
const sparks = [];

function spawnBoostSparks() {
  const br = boostBtn.getBoundingClientRect();
  if (!br.width) return;
  const cx = br.left + br.width * 0.5;
  const cy = br.top + br.height * 0.5;
  for (let i = 0; i < 8; i++) {
    sparks.push({ x: cx + (Math.random() - 0.5) * 18, y: cy, vx: (Math.random() - 0.5) * 44, vy: -50 - Math.random() * 75, life: 1, r: 1.6 + Math.random() * 1.8 });
  }
}

function setRankIdx(idx) {
  curIdx = ((idx % ranks.length) + ranks.length) % ranks.length;
  const r = ranks[curIdx];
  const str = String(r.num).padStart(3, '0');
  dS[0].set(Number(str[0]));
  dS[1].set(Number(str[1]));
  dS[2].set(Number(str[2]));
  barS.set(r.bar);
  deltaEl.textContent = r.delta;
  if (curIdx > 0) spawnBoostSparks();
}

boostBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  idle.markInput();
  setRankIdx(curIdx + 1);
});
card.addEventListener('pointerenter', () => {
  idle.markInput();
  if (curIdx === 0) setRankIdx(1);
});
card.addEventListener('click', () => {
  idle.markInput();
  setRankIdx(curIdx + 1);
});

setRankIdx(0);
dS[0].snap(4); dS[1].snap(1); dS[2].snap(0);
barS.snap(0.16);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cw = Math.max(1, Math.round(canvas.clientWidth * dpr));
  const ch = Math.max(1, Math.round(canvas.clientHeight * dpr));
  if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);

  if (idle.idle) {
    const cyc = t % 4.8;
    const step = cyc < 0.85 ? 0 : cyc < 2.4 ? 1 : cyc < 3.6 ? 2 : 3;
    if (step !== lastAuto) {
      lastAuto = step;
      setRankIdx(step);
    }
  }
  dS.forEach((s, i) => {
    const v = FORMA.clamp(s.step(dt), 0, 9);
    strips[i].style.transform = 'translateY(' + (-v * 44).toFixed(2) + 'px)';
  });
  const bv = FORMA.clamp(barS.step(dt), 0.08, 0.96);
  fillEl.style.width = (bv * 100).toFixed(2) + '%';

  const sr = sparkEl.getBoundingClientRect();
  if (sr.width > 0) {
    const gx = sr.left + sr.width * 0.5;
    const gy = sr.top + sr.height * 0.5;
    ctx.save();
    ctx.translate(gx, gy);
    ctx.scale(145 / 86, 1);
    const g = ctx.createRadialGradient(0, 0, 6, 0, 0, 86);
    g.addColorStop(0, 'rgba(96, 165, 250, 0.34)');
    g.addColorStop(0.5, 'rgba(37, 99, 235, 0.14)');
    g.addColorStop(1, 'rgba(37, 99, 235, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 86, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  for (let i = sparks.length - 1; i >= 0; i--) {
    const sp = sparks[i];
    sp.x += sp.vx * dt;
    sp.y += sp.vy * dt;
    sp.life -= dt * 1.9;
    if (sp.life <= 0) { sparks.splice(i, 1); continue; }
    ctx.fillStyle = 'rgba(147, 197, 253, ' + (sp.life * 0.85).toFixed(3) + ')';
    ctx.beginPath();
    ctx.arc(sp.x, sp.y, sp.r * sp.life, 0, Math.PI * 2);
    ctx.fill();
  }
});
`,
  },

  // 344. motion-trial-days-badge
  {
    slug: 'motion-trial-days-badge',
    section: 'motion',
    group: 'collab-saas',
    titleZh: '试用剩余天数环形徽章',
    titleEn: 'Trial Days Radial Badge',
    summaryZh: '极简陶瓷白试用胶囊内置动态蓝宝石环形天数刻度与深曜石 Upgrade → 按钮。',
    summaryEn: 'Sculptural porcelain trial pill with animated sapphire radial day ring (11d) and sleek obsidian Upgrade -> button.',
    tags: ['微交互', '胶囊'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'totalDays', labelZh: '试用总天数', labelEn: 'Total Days', type: 'range', defaultValue: 14, min: 7, max: 30, step: 1 },
      { key: 'accent', labelZh: '刻度主色', labelEn: 'Dial Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<canvas class="tdb-fx" id="tdbFx"></canvas>
<div class="tdb-pill" id="tdbPill">
  <div class="tdb-dial">
    <svg width="52" height="52" viewBox="0 0 52 52">
      <circle cx="26" cy="26" r="20.5" fill="none" stroke="rgba(37, 99, 235, 0.14)" stroke-width="3.8"/>
      <circle id="tdbArc" cx="26" cy="26" r="20.5" fill="none" stroke="var(--accent)" stroke-width="3.8" stroke-linecap="round" transform="rotate(-90 26 26)"/>
    </svg>
    <span class="tdb-num mono" id="tdbNum">12d</span>
  </div>
  <div class="tdb-copy" id="tdbCopy">
    <b id="tdbDays">12 days</b><span>left in Pro</span>
  </div>
  <button class="tdb-btn" id="tdbBtn" type="button">
    <span class="tdb-sheen" id="tdbSheen"></span>
    <span class="tdb-btn-lbl" id="tdbBtnLbl">Upgrade</span>
    <span class="tdb-arrow" id="tdbArrow">→</span>
  </button>
</div>
`,
    css: `
body { background: #f8f9fb; }
[data-theme="dark"] body, body[data-theme="dark"] { background: #050608; }
.tdb-fx {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.tdb-pill {
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  gap: 16px;
  height: 76px;
  padding: 0 14px;
  border-radius: 999px;
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow: 0 20px 50px rgba(37, 99, 235, 0.09), 0 4px 12px rgba(15, 23, 42, 0.04);
  cursor: pointer;
  transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), border-color 220ms ease, box-shadow 220ms ease;
}
.tdb-pill.is-hover {
  transform: translateY(-2px);
  border-color: color-mix(in srgb, var(--accent) 26%, rgba(15, 23, 42, 0.08));
  box-shadow: 0 26px 58px color-mix(in srgb, var(--accent) 15%, rgba(15, 23, 42, 0.05));
}
[data-theme="dark"] .tdb-pill {
  background: #141821;
  border-color: rgba(255, 255, 255, 0.1);
  box-shadow: 0 22px 52px rgba(0, 0, 0, 0.56);
}
.tdb-dial {
  position: relative;
  width: 52px;
  height: 52px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}
.tdb-num {
  position: absolute;
  font-size: 13px;
  font-weight: 700;
  color: #0f172a;
}
[data-theme="dark"] .tdb-num { color: #f8fafc; }
.tdb-copy {
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  font-size: 15.5px;
  padding-right: 14px;
  white-space: nowrap;
}
.tdb-copy b {
  font-weight: 680;
  color: #0f172a;
  letter-spacing: -0.015em;
}
.tdb-copy span {
  font-weight: 460;
  color: #64748b;
}
[data-theme="dark"] .tdb-copy b { color: #f8fafc; }
[data-theme="dark"] .tdb-copy span { color: #94a3b8; }
.tdb-btn {
  position: relative;
  overflow: hidden;
  height: 48px;
  padding: 0 24px;
  border-radius: 999px;
  border: 0;
  background: linear-gradient(180deg, #1e293b 0%, #0f172a 100%);
  color: #ffffff;
  font-size: 14.5px;
  font-weight: 620;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  cursor: pointer;
  white-space: nowrap;
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.24);
  transition: transform 160ms ease, background 220ms ease, box-shadow 220ms ease;
}
.tdb-pill.is-hover .tdb-btn {
  transform: scale(1.03);
  box-shadow: 0 12px 28px rgba(37, 99, 235, 0.26);
}
.tdb-btn:active { transform: scale(0.95); }
.tdb-btn.is-pro {
  background: linear-gradient(180deg, #3b82f6 0%, var(--accent) 100%);
  box-shadow: 0 10px 26px color-mix(in srgb, var(--accent) 42%, transparent);
}
.tdb-sheen {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 52px;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.26), transparent);
  transform: skewX(-20deg);
  pointer-events: none;
  will-change: transform;
}
.tdb-arrow {
  display: inline-block;
  will-change: transform;
}
`,
    js: `
const fxCanvas = document.getElementById('tdbFx');
const fxCtx = fxCanvas.getContext('2d');
const pill = document.getElementById('tdbPill');
const arc = document.getElementById('tdbArc');
const numEl = document.getElementById('tdbNum');
const copyEl = document.getElementById('tdbCopy');
const btn = document.getElementById('tdbBtn');
const btnLbl = document.getElementById('tdbBtnLbl');
const arrow = document.getElementById('tdbArrow');
const sheen = document.getElementById('tdbSheen');

const C = 2 * Math.PI * 20.5;
arc.style.strokeDasharray = C.toFixed(2);

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

const idle = FORMA.createIdleController(stage, 2800);
const ratioS = new FORMA.Spring(12 / 14, { stiffness: 180, damping: 22 });
const hoverS = new FORMA.Spring(0, { stiffness: 220, damping: 22 });

const dayStops = [12, 11, 3];
let stopIdx = 0;
let upgraded = false;
let lastAuto = -1;

function applyDayStop(idx) {
  stopIdx = ((idx % dayStops.length) + dayStops.length) % dayStops.length;
  upgraded = false;
  btn.classList.remove('is-pro');
  btnLbl.textContent = 'Upgrade';
  arrow.textContent = '→';
  const total = Number(params.totalDays) || 14;
  const days = Math.max(1, Math.min(total, Math.round((dayStops[stopIdx] / 14) * total)));
  numEl.textContent = days + 'd';
  copyEl.innerHTML = '<b id="tdbDays">' + days + (days === 1 ? ' day' : ' days') + '</b><span>left in Pro</span>';
  ratioS.set(days / total);
}

function toggleUpgrade() {
  upgraded = !upgraded;
  btn.classList.toggle('is-pro', upgraded);
  btnLbl.textContent = upgraded ? 'Pro Active' : 'Upgrade';
  arrow.textContent = upgraded ? '✓' : '→';
  if (upgraded) {
    copyEl.innerHTML = '<b>Pro Annual</b><span>active</span>';
    numEl.textContent = 'Pro';
    ratioS.set(1);
  } else {
    applyDayStop(stopIdx);
  }
}

pill.addEventListener('pointerenter', () => {
  pill.classList.add('is-hover');
  hoverS.set(1);
});
pill.addEventListener('pointerleave', () => {
  pill.classList.remove('is-hover');
  hoverS.set(0);
});
btn.addEventListener('click', (e) => {
  e.stopPropagation();
  idle.markInput();
  toggleUpgrade();
});
pill.addEventListener('click', () => {
  idle.markInput();
  applyDayStop(stopIdx + 1);
});

applyDayStop(0);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cw = Math.max(1, Math.round(fxCanvas.clientWidth * dpr));
  const ch = Math.max(1, Math.round(fxCanvas.clientHeight * dpr));
  if (fxCanvas.width !== cw || fxCanvas.height !== ch) { fxCanvas.width = cw; fxCanvas.height = ch; }
  fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  fxCtx.clearRect(0, 0, fxCanvas.clientWidth, fxCanvas.clientHeight);

  if (idle.idle) {
    const cyc = t % 4.8;
    const step = cyc < 1.2 ? 0 : cyc < 3.4 ? 1 : 2;
    if (step !== lastAuto) {
      lastAuto = step;
      applyDayStop(step);
    }
  }

  const r = FORMA.clamp(ratioS.step(dt), 0.06, 1);
  const hv = FORMA.clamp(hoverS.step(dt), 0, 1);
  arc.style.strokeDashoffset = (C * (1 - r)).toFixed(2);

  const arrowX = upgraded ? 0 : (Math.max(0, Math.sin(t * 3.0)) * 3.5 + hv * 3.5);
  arrow.style.transform = 'translateX(' + arrowX.toFixed(2) + 'px)';
  const sx = ((t * 0.62) % 1.65) * 200 - 70;
  sheen.style.transform = 'translateX(' + sx.toFixed(1) + 'px) skewX(-20deg)';

  const pr = pill.getBoundingClientRect();
  if (pr.width > 0) {
    const gx = pr.left + pr.width * 0.5;
    const gy = pr.top + pr.height * 0.58;
    const rx = pr.width * 0.65;
    const ry = pr.height * 1.3;
    const a = 0.03 + hv * 0.045;
    fxCtx.save();
    fxCtx.translate(gx, gy);
    fxCtx.scale(rx / Math.max(1, ry), 1);
    const g = fxCtx.createRadialGradient(0, 0, 10, 0, 0, ry);
    g.addColorStop(0, 'rgba(37, 99, 235, ' + a.toFixed(3) + ')');
    g.addColorStop(0.55, 'rgba(37, 99, 235, ' + (a * 0.35).toFixed(3) + ')');
    g.addColorStop(1, 'rgba(37, 99, 235, 0)');
    fxCtx.fillStyle = g;
    fxCtx.beginPath();
    fxCtx.arc(0, 0, ry, 0, Math.PI * 2);
    fxCtx.fill();
    fxCtx.restore();
  }
});
`,
  },

  // 345. motion-changelog-dot-pill
  {
    slug: 'motion-changelog-dot-pill',
    section: 'motion',
    group: 'collab-saas',
    titleZh: '更新日志未读展开条',
    titleEn: 'Unread Changelog Dot Pill',
    summaryZh: '暗黑玻璃胶囊内置呼吸蓝宝石未读光点，丝滑横向伸展浮现 Read → 快捷阅读芯片与辉光光晕。',
    summaryEn: 'Dark obsidian release pill with glowing sapphire unread dot smoothly unfolding a horizontal Read -> action segment and volumetric aura.',
    tags: ['暗黑质感', '暗色模式', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'stiffness', labelZh: '展开弹力', labelEn: 'Unfold Spring', type: 'range', defaultValue: 260, min: 140, max: 460, step: 20 },
      { key: 'accent', labelZh: '未读蓝宝石色', labelEn: 'Dot Accent', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<canvas class="cdp-canvas" id="cdpCanvas"></canvas>
<div class="cdp-wrap">
  <button class="cdp-pill" id="cdpPill" type="button">
    <span class="cdp-sheen" id="cdpSheen"></span>
    <span class="cdp-dot-wrap">
      <span class="cdp-ring" id="cdpRing"></span>
      <span class="cdp-dot"></span>
    </span>
    <span class="cdp-new">New</span>
    <span class="cdp-sep">·</span>
    <span class="cdp-ver">v2.5 Optics</span>
    <span class="cdp-cta-wrap" id="cdpCtaWrap">
      <span class="cdp-div"></span>
      <span class="cdp-cta">
        <span>Read</span>
        <span class="cdp-arr" id="cdpArr">→</span>
      </span>
    </span>
  </button>
</div>
`,
    css: `
body { background: #040507; }
.cdp-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.cdp-wrap {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
}
.cdp-pill {
  position: relative;
  overflow: hidden;
  height: 70px;
  padding: 0 28px;
  border-radius: 999px;
  background: linear-gradient(180deg, #1b2232 0%, #0d121d 100%);
  border: 1.4px solid rgba(255, 255, 255, 0.16);
  box-shadow: 0 28px 72px rgba(0, 0, 0, 0.78), inset 0 1px 0 rgba(255, 255, 255, 0.22), inset 0 -1px 0 rgba(96, 165, 250, 0.18);
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  white-space: nowrap;
  transition: border-color 240ms ease, box-shadow 240ms ease;
}
.cdp-pill.is-open {
  border-color: color-mix(in srgb, var(--accent) 52%, rgba(255, 255, 255, 0.24));
  box-shadow: 0 32px 80px rgba(0, 0, 0, 0.82), 0 0 38px color-mix(in srgb, var(--accent) 26%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.26);
}
.cdp-sheen {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(105deg, transparent 30%, rgba(255, 255, 255, 0.08) 50%, transparent 70%);
  will-change: transform;
}
.cdp-dot-wrap {
  position: relative;
  width: 18px;
  height: 18px;
  margin-right: 13px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}
.cdp-ring {
  position: absolute;
  inset: -6px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--accent) 52%, transparent);
  filter: blur(4px);
  will-change: transform, opacity;
}
.cdp-dot {
  position: relative;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #bae6fd;
  box-shadow: 0 0 12px #7dd3fc, 0 0 24px var(--accent);
}
.cdp-new {
  font-size: 17px;
  font-weight: 680;
  color: #60a5fa;
  letter-spacing: -0.015em;
}
.cdp-sep {
  margin: 0 9px;
  color: #64748b;
  font-size: 17px;
  font-weight: 700;
}
.cdp-ver {
  font-size: 17px;
  font-weight: 620;
  color: #f8fafc;
  letter-spacing: -0.015em;
}
.cdp-cta-wrap {
  overflow: hidden;
  width: 0;
  margin-left: 0;
  opacity: 0;
  display: inline-flex;
  align-items: center;
  will-change: width, opacity, margin-left;
}
.cdp-div {
  width: 1px;
  height: 24px;
  margin-right: 18px;
  background: linear-gradient(180deg, transparent, rgba(255, 255, 255, 0.22), transparent);
  flex-shrink: 0;
}
.cdp-cta {
  color: #e2e8f0;
  font-size: 16px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 7px;
}
.cdp-arr {
  display: inline-block;
  color: #60a5fa;
  will-change: transform;
}
`,
    js: `
const canvas = document.getElementById('cdpCanvas');
const ctx = canvas.getContext('2d');
const pill = document.getElementById('cdpPill');
const sheen = document.getElementById('cdpSheen');
const ring = document.getElementById('cdpRing');
const ctaWrap = document.getElementById('cdpCtaWrap');
const arr = document.getElementById('cdpArr');

let params = Object.assign({}, FORMA.params);
const openS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 260, damping: 24 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  openS.stiffness = Number(params.stiffness) || 260;
});

const idle = FORMA.createIdleController(stage, 2800);
let open = false;
let lastAuto = -1;

function setOpen(v) {
  open = v;
  openS.set(open ? 1 : 0);
  pill.classList.toggle('is-open', open);
}

pill.addEventListener('pointerenter', () => { idle.markInput(); setOpen(true); });
pill.addEventListener('pointerleave', () => { idle.markInput(); setOpen(false); });
pill.addEventListener('click', () => { idle.markInput(); setOpen(!open); });

setOpen(false);
openS.snap(0);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cw = Math.max(1, Math.round(canvas.clientWidth * dpr));
  const ch = Math.max(1, Math.round(canvas.clientHeight * dpr));
  if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);

  if (idle.idle) {
    const cyc = t % 4.6;
    const phase = cyc >= 0.85 && cyc < 3.7 ? 1 : 0;
    if (phase !== lastAuto) {
      lastAuto = phase;
      setOpen(phase === 1);
    }
  }
  const v = FORMA.clamp(openS.step(dt), 0, 1.04);
  const vc = FORMA.clamp(v, 0, 1);

  ctaWrap.style.width = (Math.max(0, v) * 96).toFixed(1) + 'px';
  ctaWrap.style.marginLeft = (vc * 20).toFixed(1) + 'px';
  ctaWrap.style.opacity = FORMA.clamp((vc - 0.2) * 1.45, 0, 1).toFixed(3);
  arr.style.transform = 'translateX(' + (Math.sin(t * 4.2) * 2.5 * vc).toFixed(2) + 'px)';
  sheen.style.transform = 'translateX(' + (((t * 0.45) % 2 - 1) * 180).toFixed(1) + 'px)';

  const pulse = (t * 0.85) % 1;
  ring.style.transform = 'scale(' + (0.85 + pulse * 1.05).toFixed(3) + ')';
  ring.style.opacity = ((1 - pulse) * 0.78).toFixed(3);

  const pr = pill.getBoundingClientRect();
  if (pr.width > 0) {
    const gx = pr.left + pr.width * 0.5;
    const gy = pr.top + pr.height * 0.5;
    const breath = 1 + 0.06 * Math.sin(t * 2.8);
    const rx = (165 + vc * 125) * breath;
    const ry = (95 + vc * 42) * breath;
    ctx.save();
    ctx.translate(gx, gy);
    ctx.scale(rx / ry, 1);
    const g = ctx.createRadialGradient(0, 0, 12, 0, 0, ry);
    g.addColorStop(0, 'rgba(59, 130, 246, ' + (0.3 + vc * 0.16).toFixed(3) + ')');
    g.addColorStop(0.48, 'rgba(37, 99, 235, ' + (0.12 + vc * 0.08).toFixed(3) + ')');
    g.addColorStop(1, 'rgba(37, 99, 235, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, ry, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
});
`,
  },
];

