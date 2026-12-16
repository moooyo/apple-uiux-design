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
<div class="sap-pill" id="sapPill">
  <button class="sap-main" id="sapMain" type="button" aria-label="Toggle link access">
    <div class="sap-badge" id="sapBadge">
      <span class="sap-halo" id="sapHalo"></span>
      <span class="sap-ic sap-lock" id="sapLock">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/></svg>
      </span>
      <span class="sap-ic sap-globe" id="sapGlobe">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19"/><path d="M12 2.5a14.5 14.5 0 0 1 3.8 9.5 14.5 14.5 0 0 1-3.8 9.5 14.5 14.5 0 0 1-3.8-9.5 14.5 14.5 0 0 1 3.8-9.5z"/></svg>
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
.sap-pill {
  width: min(444px, 90vw);
  height: 76px;
  padding: 0 14px 0 14px;
  border-radius: 999px;
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow: 0 10px 26px rgba(15, 23, 42, 0.06), 0 2px 6px rgba(15, 23, 42, 0.04);
  display: flex;
  align-items: center;
  gap: 10px;
  transition: box-shadow 260ms ease, border-color 260ms ease;
}
.sap-pill.is-pub {
  border-color: color-mix(in srgb, var(--accent) 20%, rgba(15, 23, 42, 0.08));
  box-shadow: 0 12px 30px color-mix(in srgb, var(--accent) 11%, rgba(15, 23, 42, 0.05)), 0 2px 6px rgba(15, 23, 42, 0.04);
}
[data-theme="dark"] .sap-pill {
  background: #141821;
  border-color: rgba(255, 255, 255, 0.1);
  box-shadow: 0 18px 44px rgba(0, 0, 0, 0.55);
}
.sap-main {
  flex: 1;
  min-width: 0;
  height: 100%;
  border: 0;
  background: transparent;
  padding: 0;
  display: flex;
  align-items: center;
  gap: 14px;
  cursor: pointer;
  text-align: left;
}
.sap-badge {
  position: relative;
  width: 48px;
  height: 48px;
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
  border-color: color-mix(in srgb, var(--accent) 28%, transparent);
}
[data-theme="dark"] .sap-badge { background: rgba(255, 255, 255, 0.06); border-color: rgba(255, 255, 255, 0.1); }
.sap-halo {
  position: absolute;
  inset: -6px;
  border-radius: 50%;
  border: 1.5px solid color-mix(in srgb, var(--accent) 34%, transparent);
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 16%, transparent) 0%, transparent 72%);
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
.sap-lock { color: #64748b; }
.sap-globe { color: var(--accent); opacity: 0; }
.sap-copy {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.sap-title-wrap {
  position: relative;
  height: 21px;
  overflow: hidden;
}
.sap-title {
  position: absolute;
  left: 0;
  top: 0;
  font-size: 14.5px;
  font-weight: 650;
  letter-spacing: -0.015em;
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
  font-size: 12px;
  font-weight: 500;
  color: #94a3b8;
  white-space: nowrap;
  will-change: transform, opacity;
}
.sap-sub-pub { color: var(--accent); font-weight: 550; }
.sap-switch {
  position: relative;
  width: 50px;
  height: 28px;
  border-radius: 999px;
  background: #cbd5e1;
  flex-shrink: 0;
  padding: 3px;
  box-shadow: inset 0 1px 2px rgba(15, 23, 42, 0.12);
  transition: background-color 240ms ease;
}
.sap-pill.is-pub .sap-switch {
  background: var(--accent);
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.14), 0 0 14px color-mix(in srgb, var(--accent) 34%, transparent);
}
[data-theme="dark"] .sap-switch { background: rgba(255, 255, 255, 0.18); }
.sap-thumb {
  display: block;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 2px 6px rgba(15, 23, 42, 0.22);
  will-change: transform;
}
.sap-btn {
  height: 40px;
  min-width: 74px;
  padding: 0 16px;
  border-radius: 999px;
  border: 1px solid rgba(15, 23, 42, 0.08);
  background: #f8fafc;
  color: #64748b;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  will-change: transform;
  transition: background-color 220ms ease, color 220ms ease, border-color 220ms ease, box-shadow 220ms ease;
}
.sap-pill.is-pub .sap-btn {
  background: color-mix(in srgb, var(--accent) 10%, #ffffff);
  border-color: color-mix(in srgb, var(--accent) 28%, transparent);
  color: var(--accent);
}
.sap-btn.is-copied {
  background: var(--accent) !important;
  border-color: var(--accent) !important;
  color: #ffffff !important;
  box-shadow: 0 6px 16px color-mix(in srgb, var(--accent) 35%, transparent);
}
[data-theme="dark"] .sap-btn { background: rgba(255, 255, 255, 0.08); color: #cbd5e1; border-color: rgba(255, 255, 255, 0.12); }
`,
    js: `
const pill = document.getElementById('sapPill');
const mainBtn = document.getElementById('sapMain');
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

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  pubS.stiffness = Number(params.stiffness) || 300;
});

const idle = FORMA.createIdleController(stage, 2800);
let isPublic = false;
let copiedTimer = 0;
let lastPhase = -1;

function setPublic(val) {
  isPublic = val;
  pubS.set(isPublic ? 1 : 0);
  pill.classList.toggle('is-pub', isPublic);
}

function triggerCopy() {
  copiedTimer = 1.1;
  copyBtn.classList.add('is-copied');
  copyLbl.textContent = 'Copied';
  copyS.impulse(2.8);
}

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
  if (idle.idle) {
    const cyc = t % 5.0;
    const phase = cyc < 1.35 ? 0 : cyc < 3.95 ? 1 : 2;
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

  thumb.style.transform = 'translateX(' + (p * 22).toFixed(2) + 'px)';

  const outOp = FORMA.clamp(1 - pc * 1.9, 0, 1);
  const inOp = FORMA.clamp((pc - 0.25) * 1.7, 0, 1);

  lockIc.style.opacity = outOp.toFixed(3);
  lockIc.style.transform = 'scale(' + (1 - pc * 0.35).toFixed(3) + ') rotate(' + (-pc * 22).toFixed(1) + 'deg)';
  globeIc.style.opacity = inOp.toFixed(3);
  globeIc.style.transform = 'scale(' + (0.65 + pc * 0.35).toFixed(3) + ') rotate(' + ((1 - pc) * 28).toFixed(1) + 'deg)';

  const haloBreath = 1 + 0.08 * Math.sin(t * 3.6);
  halo.style.opacity = (pc * (0.55 + 0.22 * Math.sin(t * 3.6))).toFixed(3);
  halo.style.transform = 'scale(' + (0.88 + 0.12 * pc * haloBreath).toFixed(3) + ')';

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
<div class="hud-wrap">
  <div class="hud-ambient" id="hudAmbient"></div>
  <div class="hud-bar" id="hudBar">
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
    <div class="hud-time">
      <span class="hud-dot" id="hudDot"></span>
      <span class="hud-clock mono" id="hudClock">04:18</span>
    </div>
    <div class="hud-actions">
      <button class="hud-ctrl" id="muteBtn" type="button" aria-label="Toggle Mute">
        <svg id="micSvg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 2.5a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0v-6a3 3 0 0 0-3-3Z"/>
          <path d="M18.5 10.5v1a6.5 6.5 0 0 1-13 0v-1"/>
          <line x1="12" y1="18" x2="12" y2="21.5"/>
        </svg>
        <span class="hud-slash" id="micSlash"></span>
      </button>
      <button class="hud-ctrl hud-leave" id="leaveBtn" type="button" aria-label="Leave Huddle">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M4.5 14.2c4.4-3.6 10.6-3.6 15 0"/>
          <path d="M4.5 14.2l1.6 2.1a1.5 1.5 0 0 0 2.1.3l1.3-.9"/>
          <path d="M19.5 14.2l-1.6 2.1a1.5 1.5 0 0 1-2.1.3l-1.3-.9"/>
        </svg>
      </button>
    </div>
  </div>
</div>
`,
    css: `
.hud-wrap {
  position: relative;
  display: grid;
  place-items: center;
}
.hud-ambient {
  position: absolute;
  width: 340px;
  height: 110px;
  border-radius: 999px;
  background: radial-gradient(ellipse at 30% 50%, color-mix(in srgb, var(--accent) 24%, transparent), transparent 68%);
  filter: blur(22px);
  pointer-events: none;
  will-change: transform, opacity;
}
.hud-bar {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 18px;
  height: 68px;
  padding: 0 14px 0 14px;
  border-radius: 999px;
  background: linear-gradient(180deg, #161b26 0%, #0d1119 100%);
  border: 1px solid rgba(255, 255, 255, 0.11);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.12);
}
.hud-avatars {
  display: flex;
  align-items: center;
  gap: 10px;
}
.hud-av-btn {
  position: relative;
  width: 44px;
  height: 44px;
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
  inset: -7px;
  border: 0;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 44%, transparent) 38%, transparent 74%);
  filter: blur(5px);
}
.hud-ring-inner {
  inset: -2px;
  border: 1.5px solid color-mix(in srgb, var(--accent) 85%, #93c5fd);
  box-shadow: 0 0 14px color-mix(in srgb, var(--accent) 52%, transparent), inset 0 0 8px color-mix(in srgb, var(--accent) 26%, transparent);
}
.hud-av {
  position: relative;
  z-index: 1;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: linear-gradient(180deg, #252d3d 0%, #171d29 100%);
  border: 1px solid rgba(255, 255, 255, 0.16);
  color: #e2e8f0;
  font-size: 12px;
  font-weight: 650;
  letter-spacing: 0.02em;
  display: grid;
  place-items: center;
  transition: border-color 220ms ease, background 220ms ease, color 220ms ease;
}
.hud-av.speaking {
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 34%, #1e293b) 0%, #141c2c 100%);
  border-color: color-mix(in srgb, var(--accent) 85%, #ffffff);
  color: #ffffff;
}
.hud-time {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 4px;
}
.hud-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #60a5fa;
  box-shadow: 0 0 10px #60a5fa;
  will-change: opacity, transform;
}
.hud-clock {
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: #e2e8f0;
  font-variant-numeric: tabular-nums;
}
.hud-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: 4px;
}
.hud-ctrl {
  position: relative;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.06);
  color: #cbd5e1;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: background-color 200ms ease, border-color 200ms ease, color 200ms ease, transform 140ms ease;
}
.hud-ctrl:hover { background: rgba(255, 255, 255, 0.12); color: #ffffff; }
.hud-ctrl:active { transform: scale(0.93); }
.hud-ctrl.muted {
  background: color-mix(in srgb, var(--accent) 18%, rgba(15, 23, 42, 0.7));
  border-color: color-mix(in srgb, var(--accent) 52%, transparent);
  color: #7dd3fc;
}
.hud-slash {
  position: absolute;
  width: 22px;
  height: 2px;
  border-radius: 99px;
  background: #60a5fa;
  box-shadow: 0 0 8px rgba(96, 165, 250, 0.8);
  transform: rotate(-45deg) scaleX(0);
  opacity: 0;
  transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease;
}
.hud-ctrl.muted .hud-slash {
  transform: rotate(-45deg) scaleX(1);
  opacity: 1;
}
.hud-leave.is-left {
  background: rgba(239, 68, 68, 0.22);
  border-color: rgba(239, 68, 68, 0.5);
  color: #fca5a5;
}
`,
    js: `
const ringOut = [document.getElementById('ringOut0'), document.getElementById('ringOut1')];
const ringIn = [document.getElementById('ringIn0'), document.getElementById('ringIn1')];
const avs = [document.getElementById('av0'), document.getElementById('av1')];
const avBtns = Array.from(document.querySelectorAll('.hud-av-btn'));
const ambient = document.getElementById('hudAmbient');
const hudDot = document.getElementById('hudDot');
const hudClock = document.getElementById('hudClock');
const muteBtn = document.getElementById('muteBtn');
const leaveBtn = document.getElementById('leaveBtn');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

const idle = FORMA.createIdleController(stage, 2800);
const speakS = [new FORMA.Spring(1, { stiffness: 220, damping: 22 }), new FORMA.Spring(0, { stiffness: 220, damping: 22 })];
let activeIdx = 0;
let muted = false;
let left = false;

function setMuted(m) {
  muted = m;
  muteBtn.classList.toggle('muted', muted);
}

avBtns.forEach((b) => {
  b.addEventListener('click', () => {
    idle.markInput();
    activeIdx = Number(b.dataset.i);
  });
});

muteBtn.addEventListener('click', () => {
  idle.markInput();
  setMuted(!muted);
});

leaveBtn.addEventListener('click', () => {
  idle.markInput();
  left = !left;
  leaveBtn.classList.toggle('is-left', left);
});

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const energy = Number(params.voiceEnergy) || 1.0;

  if (idle.idle) {
    const cyc = t % 4.4;
    activeIdx = cyc < 2.25 ? 0 : 1;
    const autoMute = cyc >= 2.65;
    if (autoMute !== muted) setMuted(autoMute);
  }

  const totalSec = 258 + Math.floor(t);
  const mm = String(Math.floor(totalSec / 60)).padStart(2, '0');
  const ss = String(totalSec % 60).padStart(2, '0');
  hudClock.textContent = mm + ':' + ss;

  const dotPulse = left ? 0.25 : 0.6 + 0.4 * Math.sin(t * 4.2);
  hudDot.style.opacity = dotPulse.toFixed(3);
  hudDot.style.transform = 'scale(' + (0.9 + 0.2 * dotPulse).toFixed(3) + ')';

  const ambX = activeIdx === 0 ? -52 : -8;
  ambient.style.transform = 'translateX(' + ambX + 'px)';
  ambient.style.opacity = left ? '0.2' : '0.95';

  [0, 1].forEach((i) => {
    const isSpeaking = !left && i === activeIdx;
    speakS[i].set(isSpeaking ? 1 : 0);
    const lv = FORMA.clamp(speakS[i].step(dt), 0, 1);
    avs[i].classList.toggle('speaking', lv > 0.45);

    const wave = 0.5 + 0.5 * Math.sin(t * 5.6 + i * 1.4);
    const outerScale = 1 + (0.1 + 0.16 * wave * energy) * lv;
    const innerScale = 1 + (0.03 + 0.06 * wave * energy) * lv;

    ringOut[i].style.opacity = (lv * (0.35 + 0.55 * wave)).toFixed(3);
    ringOut[i].style.transform = 'scale(' + outerScale.toFixed(3) + ')';
    ringIn[i].style.opacity = (lv * 0.95).toFixed(3);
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
<div class="trp-card" id="trpCard">
  <button class="trp-head" id="trpHead" type="button">
    <span class="trp-stack">
      <i class="trp-av trp-av1">K</i>
      <i class="trp-av trp-av2">A</i>
      <i class="trp-av trp-av3">+</i>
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
      <svg class="trp-tree" width="26" height="112" viewBox="0 0 26 112" fill="none">
        <path id="treeStem1" d="M12 0 V28 Q12 36 20 36 H25" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
        <path id="treeStem2" d="M12 24 V80 Q12 88 20 88 H25" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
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
.trp-card {
  width: min(410px, 90vw);
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.07);
  border-radius: 20px;
  padding: 6px;
  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.06), 0 2px 6px rgba(15, 23, 42, 0.03);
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
  border-radius: 14px;
  background: transparent;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  text-align: left;
  transition: background-color 180ms ease;
}
.trp-head:hover { background: rgba(37, 99, 235, 0.04); }
.trp-stack { display: flex; align-items: center; margin-right: 2px; }
.trp-av {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  font-style: normal;
  font-size: 10px;
  font-weight: 700;
  color: #ffffff;
  display: grid;
  place-items: center;
  border: 2px solid #ffffff;
  margin-left: -7px;
}
[data-theme="dark"] .trp-av { border-color: #141821; }
.trp-av:first-child { margin-left: 0; }
.trp-av1 { background: #1d4ed8; }
.trp-av2 { background: #3b82f6; }
.trp-av3 { background: #cbd5e1; color: #334155; }
.trp-count { font-size: 13.5px; font-weight: 650; color: var(--accent); letter-spacing: -0.01em; }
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
  color: color-mix(in srgb, var(--accent) 42%, #cbd5e1);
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
  padding: 8px 10px;
  border-radius: 12px;
  border: 1px solid transparent;
  transition: background-color 240ms ease, border-color 240ms ease;
  will-change: transform, opacity;
}
.trp-row.is-hi {
  background: color-mix(in srgb, var(--accent) 8%, #f8fafc);
  border-color: transparent;
}
[data-theme="dark"] .trp-row.is-hi { background: color-mix(in srgb, var(--accent) 16%, rgba(255,255,255,0.02)); }
.trp-mini {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  flex-shrink: 0;
  margin-top: 1px;
  font-size: 10px;
  font-weight: 700;
  color: #ffffff;
  display: grid;
  place-items: center;
}
.trp-m1 { background: #1e293b; }
.trp-m2 { background: var(--accent); }
.trp-txt { min-width: 0; }
.trp-meta { display: flex; align-items: baseline; gap: 6px; }
.trp-meta b { font-size: 12.5px; font-weight: 650; color: #0f172a; }
[data-theme="dark"] .trp-meta b { color: #f8fafc; }
.trp-meta span { font-size: 11px; color: #94a3b8; }
.trp-txt p {
  margin: 2px 0 0;
  font-size: 12.5px;
  line-height: 1.4;
  color: #475569;
}
[data-theme="dark"] .trp-txt p { color: #94a3b8; }
`,
    js: `
const head = document.getElementById('trpHead');
const body = document.getElementById('trpBody');
const inner = document.getElementById('trpInner');
const chev = document.getElementById('trpChev');
const row0 = document.getElementById('trpRow0');
const row1 = document.getElementById('trpRow1');
const stem1 = document.getElementById('treeStem1');
const stem2 = document.getElementById('treeStem2');

stem1.style.strokeDasharray = '60';
stem2.style.strokeDasharray = '90';

let params = Object.assign({}, FORMA.params);
const openS = new FORMA.Spring(0.35, { stiffness: Number(params.stiffness) || 260, damping: 24 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  openS.stiffness = Number(params.stiffness) || 260;
});

const idle = FORMA.createIdleController(stage, 2800);
let expanded = false;
let lastCycle = -1;

function setExpanded(val) {
  expanded = val;
  openS.set(expanded ? 1 : 0);
}

head.addEventListener('click', (e) => {
  e.stopPropagation();
  idle.markInput();
  setExpanded(!expanded);
});
document.getElementById('trpCard').addEventListener('click', () => {
  idle.markInput();
  setExpanded(!expanded);
});

openS.value = 0;
openS.target = 0;
setExpanded(false);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const cyc = t % 4.8;
    const phase = cyc >= 0.95 && cyc < 4.1 ? 1 : 0;
    if (phase !== lastCycle) {
      lastCycle = phase;
      setExpanded(phase === 1);
    }
    row0.classList.toggle('is-hi', cyc >= 1.95 && cyc <= 2.95);
  } else {
    row0.classList.remove('is-hi');
  }

  const v = FORMA.clamp(openS.step(dt), 0, 1.04);
  const fullH = inner.offsetHeight || 124;
  body.style.height = Math.max(0, v * fullH).toFixed(1) + 'px';
  body.style.opacity = FORMA.clamp(v * 1.3, 0, 1).toFixed(3);
  chev.style.transform = 'rotate(' + (v * 180).toFixed(1) + 'deg)';

  const p0 = FORMA.clamp(v * 1.35, 0, 1);
  const p1 = FORMA.clamp((v - 0.25) * 1.4, 0, 1);
  row0.style.opacity = p0.toFixed(3);
  row0.style.transform = 'translateY(' + ((1 - p0) * -8).toFixed(1) + 'px)';
  row1.style.opacity = p1.toFixed(3);
  row1.style.transform = 'translateY(' + ((1 - p1) * -10).toFixed(1) + 'px)';

  stem1.style.strokeDashoffset = (60 * (1 - p0)).toFixed(1);
  stem2.style.strokeDashoffset = (90 * (1 - p1)).toFixed(1);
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
<div class="eqb-stage">
  <div class="eqb-glow" id="eqbGlow"></div>
  <div class="eqb-bar" id="eqbBar">
    <div class="eqb-pill" id="eqbPill"></div>
    <button class="eqb-btn active" data-i="0" type="button" title="Reply">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/></svg>
    </button>
    <button class="eqb-btn" data-i="1" type="button" title="Pin">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4.5l4.5 4.5-3.2 3.2-.5 3.3-7.3-7.3 3.3-.5z"/><path d="M9.5 14.5L4.5 19.5"/></svg>
    </button>
    <button class="eqb-btn" data-i="2" type="button" title="Forward">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 14 20 9 15 4"/><path d="M4 20v-7a4 4 0 0 1 4-4h12"/></svg>
    </button>
    <button class="eqb-btn" data-i="3" type="button" title="More">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="19" cy="12" r="1.7"/></svg>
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
.eqb-stage {
  position: relative;
  width: min(412px, 90vw);
  padding-top: 40px;
}
.eqb-glow {
  position: absolute;
  top: -12px;
  right: 16px;
  width: 220px;
  height: 100px;
  border-radius: 999px;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 28%, transparent), transparent 70%);
  filter: blur(22px);
  pointer-events: none;
  will-change: transform;
}
.eqb-bar {
  position: absolute;
  top: 0;
  right: 14px;
  z-index: 3;
  display: grid;
  grid-template-columns: repeat(4, 46px);
  padding: 5px;
  border-radius: 15px;
  background: linear-gradient(180deg, #1b2232 0%, #111622 100%);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 16px 38px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.12);
}
.eqb-pill {
  position: absolute;
  top: 5px;
  left: 5px;
  width: 46px;
  height: 34px;
  border-radius: 10px;
  background: linear-gradient(180deg, #3b82f6 0%, var(--accent) 100%);
  box-shadow: 0 6px 20px color-mix(in srgb, var(--accent) 55%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.28);
  pointer-events: none;
  will-change: transform;
}
.eqb-btn {
  position: relative;
  z-index: 1;
  width: 46px;
  height: 34px;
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
  gap: 14px;
  padding: 18px 20px;
  border-radius: 18px;
  background: linear-gradient(180deg, #131823 0%, #0d111a 100%);
  border: 1px solid rgba(255, 255, 255, 0.09);
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.07);
}
.eqb-pin-dot {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #60a5fa;
  box-shadow: 0 0 10px #60a5fa;
  opacity: 0;
  transform: scale(0.4);
  transition: opacity 240ms ease, transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
}
.eqb-card.is-pinned .eqb-pin-dot {
  opacity: 1;
  transform: scale(1);
}
.eqb-av {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  flex-shrink: 0;
  background: linear-gradient(180deg, #273144 0%, #181f2d 100%);
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: #e2e8f0;
  font-size: 13px;
  font-weight: 650;
  display: grid;
  place-items: center;
}
.eqb-content { min-width: 0; }
.eqb-head { display: flex; align-items: baseline; gap: 8px; }
.eqb-name { font-size: 14px; font-weight: 650; color: #f1f5f9; }
.eqb-time { font-size: 11.5px; color: #64748b; }
.eqb-msg {
  margin: 4px 0 0;
  font-size: 13px;
  color: #94a3b8;
  line-height: 1.4;
}
`,
    js: `
const btns = Array.from(document.querySelectorAll('.eqb-btn'));
const pill = document.getElementById('eqbPill');
const glow = document.getElementById('eqbGlow');
const card = document.getElementById('eqbCard');

let params = Object.assign({}, FORMA.params);
const slideS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 320, damping: 25 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  slideS.stiffness = Number(params.stiffness) || 320;
});

const idle = FORMA.createIdleController(stage, 2600);
let activeIdx = 0;
let pinned = false;
let lastStep = -1;

function selectIdx(idx, autoPin) {
  activeIdx = ((idx % 4) + 4) % 4;
  slideS.set(activeIdx);
  btns.forEach((b, i) => b.classList.toggle('active', i === activeIdx));
  if (autoPin) {
    if (activeIdx === 1) pinned = true;
    if (activeIdx === 0) pinned = false;
    card.classList.toggle('is-pinned', pinned);
  }
}

btns.forEach((b, idx) => {
  b.addEventListener('pointerenter', () => { idle.markInput(); });
  b.addEventListener('click', () => {
    idle.markInput();
    if (idx === 1) {
      pinned = !pinned;
      card.classList.toggle('is-pinned', pinned);
    }
    selectIdx(idx, false);
  });
});

card.addEventListener('click', () => {
  idle.markInput();
  selectIdx(activeIdx + 1, true);
});

selectIdx(0, true);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const cyc = t % 4.4;
    const step = cyc < 0.62 ? 0 : cyc < 2.45 ? 1 : cyc < 3.6 ? 2 : 3;
    if (step !== lastStep) {
      lastStep = step;
      selectIdx(step, true);
    }
  }
  const pos = slideS.step(dt);
  pill.style.transform = 'translateX(' + (pos * 46).toFixed(2) + 'px)';
  glow.style.transform = 'translateX(' + ((pos - 1.5) * 24).toFixed(1) + 'px)';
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
<div class="rbd-box" id="rbdBox">
  <div class="rbd-glow" id="rbdGlow"></div>
  <canvas id="rbdCanvas" width="460" height="240"></canvas>
  <div class="rbd-dock" id="rbdDock">
    <button class="rbd-pill active" data-k="0" type="button">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="#fbbf24"><path d="M12 2l2.5 7.2L22 12l-7.5 2.8L12 22l-2.5-7.2L2 12l7.5-2.8z"/></svg>
      <span class="rbd-cnt mono" id="rc0">24</span>
    </button>
    <button class="rbd-pill" data-k="1" type="button">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="#fb7185"><path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6.2 5.5 5.5 0 0 1 21.5 12C19 16.5 12 21 12 21z"/></svg>
      <span class="rbd-cnt mono" id="rc1">18</span>
    </button>
    <button class="rbd-pill" data-k="2" type="button">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="#60a5fa"><path d="M13 2L3 14h7l-1 8 10-12h-7z"/></svg>
      <span class="rbd-cnt mono" id="rc2">12</span>
    </button>
    <button class="rbd-pill" data-k="3" type="button">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="#34d399"><polygon points="12 2 15 9 22 9.5 16.5 14 18.2 21 12 17.3 5.8 21 7.5 14 2 9.5 9 9"/></svg>
      <span class="rbd-cnt mono" id="rc3">9</span>
    </button>
  </div>
</div>
`,
    css: `
.rbd-box {
  position: relative;
  width: min(460px, 92vw);
  height: 240px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding-bottom: 36px;
}
.rbd-glow {
  position: absolute;
  bottom: 20px;
  width: 340px;
  height: 90px;
  border-radius: 999px;
  background: radial-gradient(ellipse, color-mix(in srgb, var(--accent) 26%, transparent), transparent 70%);
  filter: blur(24px);
  pointer-events: none;
  will-change: transform;
}
#rbdCanvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
.rbd-dock {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border-radius: 999px;
  background: linear-gradient(180deg, #161c29 0%, #0d111a 100%);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 24px 56px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.12);
}
.rbd-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 40px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.04);
  color: #e2e8f0;
  cursor: pointer;
  font-size: 13px;
  font-weight: 600;
  will-change: transform;
  transition: border-color 180ms ease, background-color 180ms ease, box-shadow 180ms ease;
}
.rbd-pill:hover { background: rgba(255, 255, 255, 0.09); }
.rbd-pill.active {
  border-color: color-mix(in srgb, var(--accent) 65%, transparent);
  background: color-mix(in srgb, var(--accent) 20%, rgba(15, 23, 42, 0.7));
  box-shadow: 0 0 18px color-mix(in srgb, var(--accent) 32%, transparent);
  color: #ffffff;
}
.rbd-cnt { font-size: 12.5px; font-variant-numeric: tabular-nums; }
`,
    js: `
const canvas = document.getElementById('rbdCanvas');
const ctx = canvas.getContext('2d');
const glow = document.getElementById('rbdGlow');
const pills = Array.from(document.querySelectorAll('.rbd-pill'));
const cntEls = [0, 1, 2, 3].map((i) => document.getElementById('rc' + i));
const palette = ['#fbbf24', '#fb7185', '#60a5fa', '#34d399'];
const counts = [24, 18, 12, 9];
const springs = pills.map(() => new FORMA.Spring(1, { stiffness: 420, damping: 18 }));
const particles = [];

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 2400);

function emitBurst(idx) {
  counts[idx] += 1;
  cntEls[idx].textContent = String(counts[idx]);
  pills.forEach((p, i) => p.classList.toggle('active', i === idx));
  springs[idx].impulse(3.8);
  glow.style.transform = 'translateX(' + ((idx - 1.5) * 44).toFixed(1) + 'px)';

  const rect = pills[idx].getBoundingClientRect();
  const boxRect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / (boxRect.width || 460);
  const scaleY = canvas.height / (boxRect.height || 240);
  const cx = (rect.left - boxRect.left + rect.width * 0.5) * scaleX;
  const cy = (rect.top - boxRect.top + 8) * scaleY;
  const n = Math.round(Number(params.burstCount) || 8);
  for (let i = 0; i < n; i++) {
    const spread = (i / Math.max(1, n - 1) - 0.5) * 1.1 + (Math.random() - 0.5) * 0.25;
    const angle = -Math.PI * 0.5 + spread;
    const speed = 82 + Math.random() * 96;
    particles.push({
      x: cx + (Math.random() - 0.5) * 18,
      y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: 4.5 + Math.random() * 4.5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 5.5,
      color: palette[idx],
      shape: idx,
      life: 0,
      maxLife: 0.85 + Math.random() * 0.4,
    });
  }
}

pills.forEach((p, idx) => {
  p.addEventListener('click', () => {
    idle.markInput();
    emitBurst(idx);
  });
});

let lastStep = -1;
FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const step = Math.floor(t * 1.35);
    if (step !== lastStep) {
      lastStep = step;
      emitBurst(step % 4);
    }
  }

  pills.forEach((p, i) => {
    const s = springs[i].step(dt);
    p.style.transform = 'scale(' + s.toFixed(3) + ')';
  });

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = particles.length - 1; i >= 0; i--) {
    const pt = particles[i];
    pt.life += dt;
    if (pt.life >= pt.maxLife) { particles.splice(i, 1); continue; }
    pt.vy += 88 * dt;
    pt.x += pt.vx * dt;
    pt.y += pt.vy * dt;
    pt.rot += pt.vrot * dt;
    const alpha = 1 - FORMA.smoothstep(0.5, 1, pt.life / pt.maxLife);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.shadowColor = pt.color;
    ctx.shadowBlur = 10;
    ctx.translate(pt.x, pt.y);
    ctx.rotate(pt.rot);
    ctx.fillStyle = pt.color;
    if (pt.shape === 0 || pt.shape === 3) {
      ctx.beginPath();
      for (let k = 0; k < 4; k++) {
        const a = (k * Math.PI) / 2;
        ctx.lineTo(Math.cos(a) * pt.size, Math.sin(a) * pt.size);
        ctx.lineTo(Math.cos(a + Math.PI / 4) * pt.size * 0.4, Math.sin(a + Math.PI / 4) * pt.size * 0.4);
      }
      ctx.closePath();
      ctx.fill();
    } else if (pt.shape === 1) {
      ctx.beginPath();
      ctx.arc(0, 0, pt.size * 0.58, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.moveTo(0, -pt.size);
      ctx.lineTo(pt.size * 0.65, 0);
      ctx.lineTo(0, pt.size);
      ctx.lineTo(-pt.size * 0.65, 0);
      ctx.closePath();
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
    summaryZh: '纯净陶瓷白对话气泡内三枚立体蓝宝石光点波浪跃动，随后丝滑延展变形为已发送确认消息。',
    summaryEn: 'Sculptural porcelain chat bubble with 3 glossy blue wave spheres morphing smoothly into a delivered message with check badge.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'waveSpeed', labelZh: '波浪频率', labelEn: 'Wave Speed', type: 'range', defaultValue: 1.15, min: 0.5, max: 2.2, step: 0.05 },
      { key: 'bounce', labelZh: '弹跳高度', labelEn: 'Bounce Height', type: 'range', defaultValue: 8, min: 3, max: 14, step: 1 },
      { key: 'accent', labelZh: '光点主色', labelEn: 'Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<button class="twb-bubble" id="twbBubble" type="button" aria-label="Toggle typing and delivered message">
  <svg class="twb-shell" id="twbShell" viewBox="0 0 264 134" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="twbFill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="100%" stop-color="#f4f9ff"/>
      </linearGradient>
      <linearGradient id="twbFillDark" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1d2536"/>
        <stop offset="100%" stop-color="#121825"/>
      </linearGradient>
    </defs>
    <path id="twbPath" class="twb-path" d=""/>
  </svg>
  <span class="twb-dots" id="twbDots">
    <span class="twb-slot"><i class="twb-orb" id="orb0"></i><i class="twb-sh" id="sh0"></i></span>
    <span class="twb-slot"><i class="twb-orb" id="orb1"></i><i class="twb-sh" id="sh1"></i></span>
    <span class="twb-slot"><i class="twb-orb" id="orb2"></i><i class="twb-sh" id="sh2"></i></span>
  </span>
  <span class="twb-msg" id="twbMsg">
    <span class="twb-text">Ready for final review.</span>
    <span class="twb-check" id="twbCheck">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
        <path id="twbChkPath" d="M5 13l4.5 4.5L19 7"/>
      </svg>
    </span>
  </span>
</button>
`,
    css: `
.twb-bubble {
  position: relative;
  height: 128px;
  width: 260px;
  border: 0;
  background: transparent;
  cursor: pointer;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: visible;
  will-change: width, height, transform;
}
.twb-shell {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  filter: drop-shadow(0 22px 36px rgba(37, 99, 235, 0.14)) drop-shadow(0 4px 10px rgba(15, 23, 42, 0.05));
  pointer-events: none;
}
[data-theme="dark"] .twb-shell {
  filter: drop-shadow(0 22px 42px rgba(0, 0, 0, 0.6));
}
.twb-path {
  fill: url(#twbFill);
  stroke: rgba(59, 130, 246, 0.22);
  stroke-width: 1.5;
  stroke-linejoin: round;
}
[data-theme="dark"] .twb-path {
  fill: url(#twbFillDark);
  stroke: rgba(96, 165, 250, 0.28);
}
.twb-dots {
  position: absolute;
  inset: 0 0 0 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 24px;
  will-change: opacity, transform;
}
.twb-slot {
  position: relative;
  width: 28px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.twb-orb {
  display: block;
  width: 25px;
  height: 25px;
  border-radius: 50%;
  background: radial-gradient(circle at 32% 28%, #dbeafe 0%, #60a5fa 38%, var(--accent) 76%, #1d4ed8 100%);
  box-shadow: 0 8px 18px color-mix(in srgb, var(--accent) 44%, transparent);
  will-change: transform, opacity;
}
.twb-sh {
  position: absolute;
  bottom: 0;
  width: 20px;
  height: 5px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--accent) 24%, transparent);
  filter: blur(3px);
  will-change: transform, opacity;
}
.twb-msg {
  position: absolute;
  inset: 0 0 0 12px;
  padding: 0 28px 0 34px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  will-change: opacity, transform;
}
.twb-text {
  font-size: 19px;
  font-weight: 550;
  letter-spacing: -0.015em;
  color: #1e293b;
}
[data-theme="dark"] .twb-text { color: #f1f5f9; }
.twb-check {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  flex-shrink: 0;
  background: color-mix(in srgb, var(--accent) 15%, #e0f2fe);
  color: var(--accent);
  display: grid;
  place-items: center;
  will-change: transform, opacity;
}
[data-theme="dark"] .twb-check { background: color-mix(in srgb, var(--accent) 28%, #0f172a); color: #93c5fd; }
`,
    js: `
const bubble = document.getElementById('twbBubble');
const shell = document.getElementById('twbShell');
const twbPath = document.getElementById('twbPath');
const dotsWrap = document.getElementById('twbDots');
const msgWrap = document.getElementById('twbMsg');
const checkWrap = document.getElementById('twbCheck');
const chkPath = document.getElementById('twbChkPath');
const orbs = [0, 1, 2].map((i) => document.getElementById('orb' + i));
const shs = [0, 1, 2].map((i) => document.getElementById('sh' + i));

chkPath.style.strokeDasharray = '24';

function buildBubblePath(w, h) {
  const tx = 16;
  const r = Math.min(h * 0.48, 56);
  const top = 2;
  const bot = h - 2;
  const right = w - 2;
  return (
    'M ' + (tx + r) + ' ' + top +
    ' H ' + (right - r) +
    ' A ' + r + ' ' + r + ' 0 0 1 ' + right + ' ' + (top + r) +
    ' V ' + (bot - r) +
    ' A ' + r + ' ' + r + ' 0 0 1 ' + (right - r) + ' ' + bot +
    ' H ' + (tx + 12) +
    ' C ' + (tx + 2) + ' ' + bot + ' ' + (tx - 6) + ' ' + (bot - 1) + ' 3 ' + (bot - 2) +
    ' C 12 ' + (bot - 10) + ' ' + tx + ' ' + (bot - 20) + ' ' + tx + ' ' + (bot - 36) +
    ' V ' + (top + r) +
    ' A ' + r + ' ' + r + ' 0 0 1 ' + (tx + r) + ' ' + top + ' Z'
  );
}

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

const idle = FORMA.createIdleController(stage, 2800);
const morphS = new FORMA.Spring(0, { stiffness: 210, damping: 23 });
const chkS = new FORMA.Spring(0, { stiffness: 260, damping: 22 });
let delivered = false;
let lastPhase = -1;

function setDelivered(v) {
  delivered = v;
  morphS.set(delivered ? 1 : 0);
  chkS.set(delivered ? 1 : 0);
}

bubble.addEventListener('click', () => {
  idle.markInput();
  setDelivered(!delivered);
});

setDelivered(false);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.waveSpeed) || 1.15;
  const amp = Number(params.bounce) || 8;

  if (idle.idle) {
    const cyc = t % 4.4;
    const phase = cyc >= 1.75 && cyc < 3.75 ? 1 : 0;
    if (phase !== lastPhase) {
      lastPhase = phase;
      setDelivered(phase === 1);
    }
  }

  const m = FORMA.clamp(morphS.step(dt), 0, 1.05);
  const mc = FORMA.clamp(m, 0, 1);
  const w = FORMA.lerp(256, 388, m);
  const h = FORMA.lerp(132, 114, mc);
  const breath = 1 + 0.014 * Math.sin(t * 2.8 * spd) * (1 - mc);
  bubble.style.width = w.toFixed(1) + 'px';
  bubble.style.height = h.toFixed(1) + 'px';
  bubble.style.transform = 'scale(' + breath.toFixed(4) + ')';
  shell.setAttribute('viewBox', '0 0 ' + w.toFixed(1) + ' ' + h.toFixed(1));
  twbPath.setAttribute('d', buildBubblePath(w, h));

  const dotsOp = FORMA.clamp(1 - mc * 1.9, 0, 1);
  dotsWrap.style.opacity = dotsOp.toFixed(3);
  dotsWrap.style.transform = 'scale(' + (1 - mc * 0.15).toFixed(3) + ')';

  orbs.forEach((o, i) => {
    const ph = t * 5.0 * spd - i * 0.85;
    const raw = Math.sin(ph);
    const lift = Math.max(0, raw);
    const y = -Math.pow(lift, 1.25) * amp;
    const sc = 0.8 + lift * 0.4;
    const op = 0.45 + lift * 0.55;
    o.style.transform = 'translateY(' + y.toFixed(2) + 'px) scale(' + sc.toFixed(3) + ')';
    o.style.opacity = op.toFixed(3);
    shs[i].style.transform = 'scale(' + (1.05 - lift * 0.35).toFixed(3) + ')';
    shs[i].style.opacity = (0.32 + (1 - lift) * 0.34).toFixed(3);
  });

  const msgOp = FORMA.clamp((mc - 0.35) * 1.65, 0, 1);
  msgWrap.style.opacity = msgOp.toFixed(3);
  msgWrap.style.transform = 'translateX(' + ((1 - msgOp) * -10).toFixed(1) + 'px)';

  const cp = FORMA.clamp(chkS.step(dt), 0, 1);
  const draw = FORMA.clamp((cp - 0.3) * 1.5, 0, 1);
  checkWrap.style.transform = 'scale(' + (0.65 + 0.35 * msgOp).toFixed(3) + ')';
  chkPath.style.strokeDashoffset = (24 * (1 - draw)).toFixed(2);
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
<div class="mp-wrap" id="mpWrap">
  <div class="mp-glow" id="mpGlow"></div>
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
      <span class="mp-query" id="mpQuery">@va</span>
      <span class="mp-caret" id="mpCaret"></span>
    </div>
    <button class="mp-send" id="mpSend" type="button" aria-label="Send">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="6 11 12 5 18 11"/></svg>
    </button>
  </div>
</div>
`,
    css: `
.mp-wrap {
  position: relative;
  width: min(372px, 90vw);
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.mp-glow {
  position: absolute;
  top: 22px;
  left: 50%;
  transform: translateX(-50%);
  width: 280px;
  height: 120px;
  border-radius: 999px;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 26%, transparent), transparent 70%);
  filter: blur(26px);
  pointer-events: none;
  will-change: opacity;
}
.mp-popup {
  position: relative;
  z-index: 2;
  background: linear-gradient(180deg, #131824 0%, #0d111a 100%);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 6px;
  box-shadow: 0 24px 56px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.08);
  transform-origin: bottom center;
  will-change: transform, opacity;
}
.mp-list {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.mp-hi {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 44px;
  border-radius: 11px;
  background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 28%, #152138) 0%, color-mix(in srgb, var(--accent) 16%, #111827) 100%);
  border: 1px solid color-mix(in srgb, var(--accent) 42%, transparent);
  box-shadow: 0 4px 18px color-mix(in srgb, var(--accent) 24%, transparent);
  pointer-events: none;
  will-change: transform;
}
.mp-hi-bar {
  position: absolute;
  left: 5px;
  top: 10px;
  bottom: 10px;
  width: 3px;
  border-radius: 99px;
  background: #60a5fa;
  box-shadow: 0 0 8px #60a5fa;
}
.mp-row {
  position: relative;
  z-index: 1;
  height: 44px;
  padding: 0 12px 0 14px;
  border-radius: 11px;
  border: 0;
  background: transparent;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 11px;
  text-align: left;
  transition: background-color 150ms ease;
}
.mp-row:hover:not(.active) {
  background: rgba(255, 255, 255, 0.045);
}
.mp-row:hover:not(.active) .mp-name { color: #cbd5e1; }
.mp-row:hover:not(.active) .mp-handle { color: #94a3b8; }
.mp-av {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  flex-shrink: 0;
  background: #1b2231;
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #94a3b8;
  font-size: 10px;
  font-weight: 700;
  display: grid;
  place-items: center;
  transition: background-color 200ms ease, color 200ms ease, border-color 200ms ease, box-shadow 200ms ease;
}
.mp-row.active .mp-av {
  background: var(--accent);
  border-color: #93c5fd;
  color: #ffffff;
  box-shadow: 0 0 14px color-mix(in srgb, var(--accent) 65%, transparent);
}
.mp-name {
  font-size: 13.5px;
  font-weight: 550;
  color: #94a3b8;
  margin-right: auto;
  transition: color 180ms ease;
}
.mp-row.active .mp-name { color: #f8fafc; font-weight: 600; }
.mp-handle {
  font-size: 12px;
  color: #475569;
  transition: color 180ms ease;
}
.mp-row.active .mp-handle { color: #cbd5e1; }
.mp-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #60a5fa;
  box-shadow: 0 0 8px #60a5fa;
  opacity: 0;
  transform: scale(0.4);
  transition: opacity 200ms ease, transform 200ms ease;
}
.mp-row.active .mp-dot { opacity: 1; transform: scale(1); }
.mp-composer {
  position: relative;
  z-index: 2;
  height: 48px;
  padding: 0 8px 0 16px;
  border-radius: 14px;
  background: linear-gradient(180deg, #141926 0%, #0e121c 100%);
  border: 1px solid rgba(255, 255, 255, 0.11);
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.08);
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.mp-input {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 13.5px;
}
.mp-prefix { color: #94a3b8; }
.mp-query {
  display: inline-block;
  color: #60a5fa;
  font-weight: 600;
  border-radius: 6px;
  will-change: transform;
  transition: background-color 180ms ease, color 180ms ease, padding 180ms ease;
}
.mp-query.committed {
  padding: 2px 7px;
  background: color-mix(in srgb, var(--accent) 24%, transparent);
  color: #93c5fd;
}
.mp-caret {
  width: 2px;
  height: 16px;
  border-radius: 2px;
  background: #60a5fa;
  box-shadow: 0 0 8px #60a5fa;
}
.mp-send {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.06);
  color: #94a3b8;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: background-color 180ms ease, color 180ms ease;
}
.mp-send:hover { background: var(--accent); color: #ffffff; border-color: transparent; }
`,
    js: `
const wrap = document.getElementById('mpWrap');
const popup = document.getElementById('mpPopup');
const glow = document.getElementById('mpGlow');
const hi = document.getElementById('mpHi');
const rows = Array.from(document.querySelectorAll('.mp-row'));
const queryEl = document.getElementById('mpQuery');
const caret = document.getElementById('mpCaret');
const sendBtn = document.getElementById('mpSend');
const queries = ['@va', '@al', '@ma'];
const handles = ['@vane', '@alex', '@maya'];

let params = Object.assign({}, FORMA.params);
const hiS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 320, damping: 26 });
const popS = new FORMA.Spring(0.92, { stiffness: 260, damping: 24 });
const queryPopS = new FORMA.Spring(1, { stiffness: 420, damping: 18 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  hiS.stiffness = Number(params.stiffness) || 320;
});

const idle = FORMA.createIdleController(stage, 2800);
let sel = 0;
let lastPhase = -1;
let commitTimer = 0;

function selectRow(idx) {
  sel = ((idx % 3) + 3) % 3;
  hiS.set(sel * 46);
  rows.forEach((r, i) => r.classList.toggle('active', i === sel));
  queryEl.classList.remove('committed');
  queryEl.textContent = queries[sel];
}

function commitRow(idx) {
  selectRow(idx);
  queryEl.textContent = handles[sel];
  queryEl.classList.add('committed');
  queryPopS.impulse(2.2);
  clearTimeout(commitTimer);
  commitTimer = setTimeout(() => {
    queryEl.classList.remove('committed');
  }, 1100);
}

rows.forEach((r, idx) => {
  r.addEventListener('pointerenter', () => { idle.markInput(); popS.set(1); });
  r.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); popS.set(1); commitRow(idx); });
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

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const cyc = t % 4.8;
    const step = cyc < 2.65 ? 0 : cyc < 3.7 ? 1 : 2;
    const typed = cyc < 0.9 ? '@v' : queries[step];
    const phase = step * 10 + (cyc < 0.9 ? 0 : 1);
    if (phase !== lastPhase) {
      lastPhase = phase;
      popS.set(1);
      selectRow(step);
      queryEl.textContent = typed;
    }
  }

  const pv = FORMA.clamp(popS.step(dt), 0, 1.03);
  const pc = FORMA.clamp(pv, 0, 1);
  popup.style.opacity = pc.toFixed(3);
  popup.style.transform = 'translateY(' + ((1 - pc) * 14).toFixed(1) + 'px) scale(' + (0.94 + 0.06 * pc).toFixed(3) + ')';
  glow.style.opacity = (pc * 0.9).toFixed(3);

  const y = hiS.step(dt);
  hi.style.transform = 'translateY(' + y.toFixed(2) + 'px)';
  const qs = FORMA.clamp(queryPopS.step(dt), 0.9, 1.18);
  queryEl.style.transform = 'scale(' + qs.toFixed(3) + ')';
  caret.style.opacity = Math.sin(t * 6.5) > -0.15 ? '1' : '0.15';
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
    summaryEn: 'Crisp white dual-card canvas with smoothly gliding Vane & Maya cursors and animated blue corner-handle selection frame.',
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

  <div class="pct-ripple" id="pctRipple"></div>

  <div class="pct-cur" id="curVane">
    <svg width="16" height="19" viewBox="0 0 18 21"><path d="M1.5 1.5l5.4 16.8 2.6-6.2 6.5-2.1z" fill="var(--accent)" stroke="#ffffff" stroke-width="1.6" stroke-linejoin="round"/></svg>
    <span class="pct-tag pct-tag-blue">Vane</span>
  </div>
  <div class="pct-cur" id="curMaya">
    <svg width="16" height="19" viewBox="0 0 18 21"><path d="M1.5 1.5l5.4 16.8 2.6-6.2 6.5-2.1z" fill="#0f172a" stroke="#ffffff" stroke-width="1.6" stroke-linejoin="round"/></svg>
    <span class="pct-tag pct-tag-dark">Maya</span>
  </div>
</div>
`,
    css: `
.pct-board {
  position: relative;
  width: min(444px, 90vw);
  height: 244px;
  padding: 22px;
  border-radius: 22px;
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.07);
  box-shadow: 0 20px 50px rgba(37, 99, 235, 0.08), 0 4px 14px rgba(15, 23, 42, 0.04);
  overflow: hidden;
  cursor: pointer;
}
[data-theme="dark"] .pct-board {
  background: #141821;
  border-color: rgba(255, 255, 255, 0.1);
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.56);
}
.pct-grid {
  position: relative;
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
}
.pct-tile {
  position: relative;
  border-radius: 14px;
  background: #f8fafc;
  border: 1px solid rgba(15, 23, 42, 0.06);
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: background-color 260ms ease;
}
[data-theme="dark"] .pct-tile {
  background: rgba(255, 255, 255, 0.04);
  border-color: rgba(255, 255, 255, 0.08);
}
.pct-hero-box {
  position: relative;
  height: 98px;
  border-radius: 10px;
  background: #e2e8f0;
  transition: background-color 260ms ease;
}
.pct-tile.is-active .pct-hero-box {
  background: color-mix(in srgb, var(--accent) 14%, #e0f2fe);
}
.pct-hero-dot {
  position: absolute;
  top: 12px;
  left: 12px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #cbd5e1;
  transition: background-color 260ms ease;
}
.pct-tile.is-active .pct-hero-dot {
  background: color-mix(in srgb, var(--accent) 34%, #bae6fd);
}
.pct-line {
  height: 8px;
  border-radius: 99px;
  background: #e2e8f0;
  transition: background-color 260ms ease;
}
.pct-l1 { width: 82%; }
.pct-l2 { width: 48%; }
.pct-tile.is-active .pct-l1 { background: color-mix(in srgb, var(--accent) 26%, #dbeafe); }
.pct-tile.is-active .pct-l2 { background: color-mix(in srgb, var(--accent) 22%, #dbeafe); }
.pct-chart-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.pct-line-sm {
  width: 54px;
  height: 7px;
  border-radius: 99px;
  background: #e2e8f0;
}
.pct-tiny-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #cbd5e1;
  transition: background-color 260ms ease;
}
.pct-tile.is-active .pct-tiny-dot { background: color-mix(in srgb, var(--accent) 60%, #93c5fd); }
.pct-bars {
  flex: 1;
  display: flex;
  align-items: flex-end;
  gap: 10px;
  padding: 6px 4px 2px;
}
.pct-bars i {
  display: block;
  flex: 1;
  border-radius: 6px;
  background: #e2e8f0;
  transition: background-color 260ms ease;
}
.pct-b1 { height: 42%; }
.pct-b2 { height: 68%; }
.pct-b3 { height: 88%; }
.pct-tile.is-active .pct-b1 { background: color-mix(in srgb, var(--accent) 18%, #e0f2fe); }
.pct-tile.is-active .pct-b2 { background: color-mix(in srgb, var(--accent) 32%, #bae6fd); }
.pct-tile.is-active .pct-b3 { background: color-mix(in srgb, var(--accent) 52%, #7dd3fc); }
.pct-foot-bar {
  height: 22px;
  border-radius: 7px;
  background: #f1f5f9;
}
[data-theme="dark"] .pct-foot-bar { background: rgba(255, 255, 255, 0.05); }
.pct-sel {
  position: absolute;
  top: -3px;
  left: -3px;
  width: calc(50% - 3px);
  height: calc(100% + 6px);
  border: 1.5px solid var(--accent);
  border-radius: 4px;
  pointer-events: none;
  will-change: transform;
}
.pct-h {
  position: absolute;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #ffffff;
  border: 1.6px solid var(--accent);
}
.pct-h.tl { top: -4px; left: -4px; }
.pct-h.tr { top: -4px; right: -4px; }
.pct-h.bl { bottom: -4px; left: -4px; }
.pct-h.br { bottom: -4px; right: -4px; }
.pct-ripple {
  position: absolute;
  width: 24px;
  height: 24px;
  margin-left: -12px;
  margin-top: -12px;
  border-radius: 50%;
  border: 1.5px solid color-mix(in srgb, var(--accent) 55%, transparent);
  background: color-mix(in srgb, var(--accent) 14%, transparent);
  pointer-events: none;
  opacity: 0;
  will-change: transform, opacity;
}
.pct-cur {
  position: absolute;
  left: 0;
  top: 0;
  display: flex;
  align-items: flex-start;
  pointer-events: none;
  z-index: 4;
  will-change: transform;
}
.pct-tag {
  margin-left: 2px;
  margin-top: 13px;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  color: #ffffff;
  box-shadow: 0 6px 14px rgba(15, 23, 42, 0.16);
}
.pct-tag-blue { background: var(--accent); }
.pct-tag-dark { background: #0f172a; }
`,
    js: `
const board = document.getElementById('pctBoard');
const tile0 = document.getElementById('pctTile0');
const tile1 = document.getElementById('pctTile1');
const selBox = document.getElementById('pctSel');
const curVane = document.getElementById('curVane');
const curMaya = document.getElementById('curMaya');
const ripple = document.getElementById('pctRipple');

let params = Object.assign({}, FORMA.params);
const k0 = Number(params.glide) || 180;
const vx = new FORMA.Spring(118, { stiffness: k0, damping: 22 });
const vy = new FORMA.Spring(136, { stiffness: k0, damping: 22 });
const mx = new FORMA.Spring(276, { stiffness: k0 * 0.88, damping: 22 });
const my = new FORMA.Spring(112, { stiffness: k0 * 0.88, damping: 22 });
const selS = new FORMA.Spring(0, { stiffness: 260, damping: 26 });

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
let ptrX = 128;
let ptrY = 128;

function setActiveCard(idx) {
  activeCard = idx;
  selS.set(idx);
  tile0.classList.toggle('is-active', idx === 0);
  tile1.classList.toggle('is-active', idx === 1);
}

board.addEventListener('pointermove', (e) => {
  const r = board.getBoundingClientRect();
  ptrX = FORMA.clamp(e.clientX - r.left, 24, r.width - 68);
  ptrY = FORMA.clamp(e.clientY - r.top, 24, r.height - 40);
  idle.markInput();
  setActiveCard(ptrX < r.width * 0.5 ? 0 : 1);
});

board.addEventListener('click', () => {
  idle.markInput();
  setActiveCard(activeCard === 0 ? 1 : 0);
  ptrX = activeCard === 0 ? 124 : 284;
  ptrY = 132;
});

setActiveCard(0);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const gridW = board.clientWidth - 44;
  const colStep = (gridW + 18) * 0.5;

  if (idle.idle) {
    const cyc = t % 5.2;
    const cardTarget = cyc < 2.65 ? 0 : 1;
    if (cardTarget !== activeCard) setActiveCard(cardTarget);

    if (cardTarget === 0) {
      vx.set(116 + Math.sin(t * 1.35) * 22);
      vy.set(132 + Math.cos(t * 1.15) * 16);
      mx.set(274 + Math.cos(t * 1.05) * 20);
      my.set(114 + Math.sin(t * 1.3) * 15);
    } else {
      vx.set(274 + Math.sin(t * 1.3) * 20);
      vy.set(130 + Math.cos(t * 1.2) * 16);
      mx.set(114 + Math.cos(t * 1.1) * 18);
      my.set(112 + Math.sin(t * 1.25) * 14);
    }
  } else {
    vx.set(ptrX);
    vy.set(ptrY);
    mx.set(activeCard === 0 ? 276 + Math.cos(t * 1.1) * 14 : 112 + Math.cos(t * 1.1) * 14);
    my.set(112 + Math.sin(t * 1.2) * 12);
  }

  const x0 = vx.step(dt);
  const y0 = vy.step(dt);
  const x1 = mx.step(dt);
  const y1 = my.step(dt);
  const sp = selS.step(dt);

  curVane.style.transform = 'translate3d(' + x0.toFixed(1) + 'px,' + y0.toFixed(1) + 'px,0)';
  curMaya.style.transform = 'translate3d(' + x1.toFixed(1) + 'px,' + y1.toFixed(1) + 'px,0)';
  selBox.style.transform = 'translateX(' + (sp * colStep).toFixed(2) + 'px)';

  const rp = (t * 0.55) % 1;
  const rOp = rp < 0.35 ? (1 - rp / 0.35) * 0.85 : 0;
  ripple.style.left = x0.toFixed(1) + 'px';
  ripple.style.top = y0.toFixed(1) + 'px';
  ripple.style.opacity = rOp.toFixed(3);
  ripple.style.transform = 'scale(' + (0.4 + rp * 2.4).toFixed(3) + ')';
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
<div class="vnb-wrap">
  <div class="vnb-glow" id="vnbGlow"></div>
  <div class="vnb-pill" id="vnbPill">
    <button class="vnb-play" id="vnbPlay" type="button" aria-label="Play or Pause">
      <svg id="vnbIc" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <rect x="6.5" y="4.5" width="3.8" height="15" rx="1.6"/>
        <rect x="13.7" y="4.5" width="3.8" height="15" rx="1.6"/>
      </svg>
    </button>
    <div class="vnb-wave" id="vnbWave"></div>
    <span class="vnb-time mono" id="vnbTime">0:02</span>
  </div>
</div>
`,
    css: `
.vnb-wrap {
  position: relative;
  display: grid;
  place-items: center;
}
.vnb-glow {
  position: absolute;
  width: 340px;
  height: 100px;
  border-radius: 999px;
  background: radial-gradient(ellipse, color-mix(in srgb, var(--accent) 26%, transparent), transparent 68%);
  filter: blur(24px);
  pointer-events: none;
  will-change: transform;
}
.vnb-pill {
  position: relative;
  z-index: 1;
  width: min(414px, 90vw);
  height: 68px;
  padding: 0 20px 0 12px;
  border-radius: 999px;
  background: linear-gradient(180deg, #161c29 0%, #0d111a 100%);
  border: 1px solid rgba(255, 255, 255, 0.11);
  box-shadow: 0 24px 58px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.11);
  display: flex;
  align-items: center;
  gap: 16px;
}
.vnb-play {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  flex-shrink: 0;
  border: 0;
  background: linear-gradient(180deg, #4f8ff7 0%, var(--accent) 100%);
  color: #ffffff;
  display: grid;
  place-items: center;
  cursor: pointer;
  box-shadow: 0 6px 22px color-mix(in srgb, var(--accent) 62%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.35);
  transition: transform 140ms ease;
}
.vnb-play:active { transform: scale(0.93); }
.vnb-wave {
  flex: 1;
  height: 36px;
  display: flex;
  align-items: center;
  gap: 4px;
  cursor: ew-resize;
}
.vnb-bar {
  flex: 1;
  min-width: 2.5px;
  border-radius: 99px;
  background: rgba(148, 163, 184, 0.22);
  will-change: transform;
  transition: background 120ms ease, box-shadow 120ms ease;
}
.vnb-bar.played {
  background: linear-gradient(180deg, #93c5fd 0%, var(--accent) 60%, #1d4ed8 100%);
  box-shadow: 0 0 8px color-mix(in srgb, var(--accent) 48%, transparent);
}
.vnb-time {
  font-size: 13px;
  font-weight: 600;
  color: #cbd5e1;
  font-variant-numeric: tabular-nums;
  min-width: 34px;
  text-align: right;
}
`,
    js: `
const heights = [26, 48, 72, 92, 66, 44, 58, 86, 62, 42, 74, 96, 100, 84, 60, 46, 68, 90, 76, 52, 64, 88, 96, 78, 56, 42, 66, 50, 34, 24];
const pill = document.getElementById('vnbPill');
const waveWrap = document.getElementById('vnbWave');
const playBtn = document.getElementById('vnbPlay');
const playIc = document.getElementById('vnbIc');
const timeEl = document.getElementById('vnbTime');
const glow = document.getElementById('vnbGlow');

const bars = heights.map((h) => {
  const b = document.createElement('span');
  b.className = 'vnb-bar';
  b.style.height = Math.max(6, Math.round(h * 0.34)) + 'px';
  waveWrap.appendChild(b);
  return b;
});

const pauseSvg = '<rect x="6.5" y="4.5" width="3.8" height="15" rx="1.6"/><rect x="13.7" y="4.5" width="3.8" height="15" rx="1.6"/>';
const playSvg = '<polygon points="8,4.5 19.5,12 8,19.5"/>';

let params = Object.assign({}, FORMA.params);
let rate = Number(params.rate) || 1;
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  rate = Number(params.rate) || 1;
});

const duration = 18;
let playing = true;
let progress = 0.04;
let dragging = false;

function togglePlay() {
  playing = !playing;
  playIc.innerHTML = playing ? pauseSvg : playSvg;
}

function scrub(clientX) {
  const r = waveWrap.getBoundingClientRect();
  progress = FORMA.clamp((clientX - r.left) / r.width, 0, 1);
}

waveWrap.addEventListener('pointerdown', (e) => { e.stopPropagation(); dragging = true; scrub(e.clientX); });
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
    progress = (progress + (dt * rate) / 3.45) % 1;
  }
  const activeIdx = Math.floor(progress * bars.length);
  bars.forEach((b, i) => {
    const played = i <= activeIdx;
    b.classList.toggle('played', played);
    const dist = Math.abs(i - activeIdx);
    const wave = playing && dist <= 2 ? 1 + (0.24 - dist * 0.07) * (0.5 + 0.5 * Math.sin(t * 14 + i)) : 1;
    b.style.transform = 'scaleY(' + wave.toFixed(3) + ')';
  });
  glow.style.transform = 'translateX(' + ((progress - 0.5) * 140).toFixed(1) + 'px)';
  const sec = Math.max(1, Math.min(duration, Math.round(progress * duration)));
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
    summaryZh: '极简纯净消息气泡平滑演绎单勾已发送、双勾已送达到蓝宝石辉光已读状态。',
    summaryEn: 'Minimalist white message bubble animating single tick Sent -> double tick Delivered -> luminous sapphire Read.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'cycleSpeed', labelZh: '演示节奏', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '已读蓝宝石色', labelEn: 'Read Glow', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
<button class="rr-bubble" id="rrBubble" type="button" aria-label="Cycle receipt status">
  <div class="rr-msg">Build deployed.</div>
  <div class="rr-foot">
    <span class="rr-time mono">14:22</span>
    <span class="rr-ticks" id="rrTicks">
      <svg width="20" height="13" viewBox="0 0 22 14" fill="none">
        <path id="rrT1" d="M2 7.5L5.8 11.3L13.2 3.2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <path id="rrT2" d="M8.4 7.5L12.2 11.3L19.6 3.2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </span>
  </div>
</button>
`,
    css: `
.rr-bubble {
  width: min(336px, 88vw);
  padding: 20px 22px 16px;
  border-radius: 20px 20px 6px 20px;
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.07);
  box-shadow: 0 10px 26px rgba(15, 23, 42, 0.06), 0 2px 6px rgba(15, 23, 42, 0.03);
  cursor: pointer;
  text-align: left;
  transition: transform 150ms ease, border-color 260ms ease, box-shadow 260ms ease;
}
.rr-bubble:active { transform: scale(0.985); }
.rr-bubble.is-read {
  border-color: color-mix(in srgb, var(--accent) 18%, rgba(15, 23, 42, 0.07));
  box-shadow: 0 12px 28px color-mix(in srgb, var(--accent) 9%, rgba(15, 23, 42, 0.05)), 0 2px 6px rgba(15, 23, 42, 0.03);
}
[data-theme="dark"] .rr-bubble {
  background: #141821;
  border-color: rgba(255, 255, 255, 0.1);
  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.56);
}
.rr-msg {
  font-size: 16.5px;
  font-weight: 600;
  letter-spacing: -0.015em;
  color: #0f172a;
  line-height: 1.35;
}
[data-theme="dark"] .rr-msg { color: #f8fafc; }
.rr-foot {
  margin-top: 10px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
}
.rr-time {
  font-size: 12px;
  font-weight: 500;
  color: #94a3b8;
}
.rr-ticks {
  display: grid;
  place-items: center;
  color: #94a3b8;
  transition: color 240ms ease, filter 240ms ease, transform 240ms ease;
}
.rr-ticks.is-read {
  color: var(--accent);
  filter: drop-shadow(0 0 6px color-mix(in srgb, var(--accent) 60%, transparent));
}
`,
    js: `
const bubble = document.getElementById('rrBubble');
const ticks = document.getElementById('rrTicks');
const t1 = document.getElementById('rrT1');
const t2 = document.getElementById('rrT2');

t1.style.strokeDasharray = '22';
t2.style.strokeDasharray = '22';

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

const idle = FORMA.createIdleController(stage, 2600);
const s1 = new FORMA.Spring(1, { stiffness: 260, damping: 22 });
const s2 = new FORMA.Spring(0, { stiffness: 260, damping: 22 });
const popS = new FORMA.Spring(1, { stiffness: 360, damping: 18 });
let state = 0;
let lastAuto = -1;

function setState(next) {
  state = ((next % 3) + 3) % 3;
  ticks.classList.toggle('is-read', state === 2);
  bubble.classList.toggle('is-read', state === 2);
  if (state === 0) {
    s1.snap(0);
    s1.set(1);
    s2.set(0);
  } else if (state === 1) {
    s1.set(1);
    s2.set(1);
  } else {
    s1.set(1);
    s2.set(1);
    popS.impulse(2.4);
  }
}

bubble.addEventListener('click', () => {
  idle.markInput();
  setState(state + 1);
});

setState(0);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.cycleSpeed) || 1.0;
  if (idle.idle) {
    const cyc = (t * spd) % 4.4;
    const step = cyc < 0.92 ? 0 : cyc < 2.25 ? 1 : 2;
    if (step !== lastAuto) {
      lastAuto = step;
      setState(step);
    }
  }
  const d1 = FORMA.clamp(s1.step(dt), 0, 1);
  const d2 = FORMA.clamp(s2.step(dt), 0, 1);
  const sc = popS.step(dt);
  const lift = (state === 2 ? -2.4 : -0.6) - 1.5 * Math.sin(t * 3.0);
  t1.style.strokeDashoffset = (22 * (1 - d1)).toFixed(2);
  t2.style.strokeDashoffset = (22 * (1 - d2)).toFixed(2);
  t2.style.opacity = d2 > 0.05 ? '1' : '0';
  ticks.style.transform = 'scale(' + sc.toFixed(3) + ')';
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
    summaryZh: '暗黑编号水滴评论锚点在点击时弹性展开与收起，呈现精炼的协同审阅批注浮层。',
    summaryEn: 'Dark teardrop numbered comment pin smoothly morphing into a crisp review comment popover card.',
    tags: ['暗黑质感', '暗色模式', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'stiffness', labelZh: '展开刚度', labelEn: 'Pop Spring', type: 'range', defaultValue: 280, min: 160, max: 480, step: 20 },
      { key: 'accent', labelZh: '锚点高亮色', labelEn: 'Pin Accent', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<div class="cpb-stage" id="cpbStage">
  <div class="cpb-glow" id="cpbGlow"></div>
  <button class="cpb-pin" id="cpbPin" type="button" aria-label="Open comment 03">
    <span class="cpb-ring" id="cpbRing"></span>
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
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
      </button>
    </div>
  </div>
</div>
`,
    css: `
.cpb-stage {
  position: relative;
  width: min(350px, 88vw);
  height: 156px;
  display: grid;
  place-items: center;
  cursor: pointer;
}
.cpb-glow {
  position: absolute;
  width: 240px;
  height: 120px;
  border-radius: 999px;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 24%, transparent), transparent 70%);
  filter: blur(26px);
  pointer-events: none;
}
.cpb-pin {
  position: absolute;
  width: 52px;
  height: 52px;
  border-radius: 50% 50% 50% 8px;
  border: 1.5px solid color-mix(in srgb, var(--accent) 68%, transparent);
  background: linear-gradient(180deg, #171e2d 0%, #0e131e 100%);
  color: #f8fafc;
  cursor: pointer;
  display: grid;
  place-items: center;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.6), 0 0 22px color-mix(in srgb, var(--accent) 32%, transparent);
  will-change: transform, opacity;
}
.cpb-ring {
  position: absolute;
  inset: -7px;
  border-radius: 50% 50% 50% 10px;
  border: 1.5px solid color-mix(in srgb, var(--accent) 55%, transparent);
  pointer-events: none;
  will-change: transform, opacity;
}
.cpb-num { font-size: 14px; font-weight: 700; letter-spacing: 0.02em; }
.cpb-card {
  position: relative;
  z-index: 2;
  width: 100%;
  padding: 16px 18px 14px;
  border-radius: 18px;
  background: linear-gradient(180deg, #151b28 0%, #0e121c 100%);
  border: 1px solid rgba(255, 255, 255, 0.11);
  box-shadow: 0 26px 60px rgba(0, 0, 0, 0.68), inset 0 1px 0 rgba(255, 255, 255, 0.09);
  transform-origin: center left;
  will-change: transform, opacity;
}
.cpb-top {
  display: flex;
  align-items: center;
  gap: 9px;
}
.cpb-badge {
  width: 26px;
  height: 26px;
  border-radius: 9px;
  background: color-mix(in srgb, var(--accent) 22%, #172136);
  border: 1px solid color-mix(in srgb, var(--accent) 45%, transparent);
  color: #93c5fd;
  font-size: 11px;
  font-weight: 700;
  display: grid;
  place-items: center;
}
.cpb-author { font-size: 13.5px; font-weight: 650; color: #f1f5f9; }
.cpb-ago { font-size: 12px; color: #64748b; }
.cpb-dot {
  margin-left: auto;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #60a5fa;
  box-shadow: 0 0 10px #60a5fa;
}
.cpb-msg {
  margin: 12px 0 14px;
  font-size: 14px;
  color: #cbd5e1;
  line-height: 1.45;
}
.cpb-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.cpb-reply {
  height: 28px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.05);
  color: #94a3b8;
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 180ms ease, color 180ms ease;
}
.cpb-reply:hover { background: rgba(255, 255, 255, 0.11); color: #f8fafc; }
.cpb-resolve {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.05);
  color: #94a3b8;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: background-color 180ms ease, color 180ms ease, border-color 180ms ease;
}
.cpb-resolve:hover { background: color-mix(in srgb, var(--accent) 24%, transparent); border-color: var(--accent); color: #93c5fd; }
`,
    js: `
const wrap = document.getElementById('cpbStage');
const pin = document.getElementById('cpbPin');
const ring = document.getElementById('cpbRing');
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
let open = true;
let lastAuto = -1;
let downX = 0;
let downY = 0;

function setOpen(v) {
  open = v;
  openS.set(open ? 1 : 0);
}

wrap.addEventListener('pointerdown', (e) => { downX = e.clientX; downY = e.clientY; });
wrap.addEventListener('click', (e) => {
  if (Math.hypot(e.clientX - downX, e.clientY - downY) > 14) return;
  idle.markInput();
  setOpen(!open);
});
pin.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); setOpen(true); });
resolveBtn.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); setOpen(false); });
replyBtn.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); setOpen(!open); });

setOpen(true);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const cyc = t % 5.6;
    const step = cyc < 4.2 ? 1 : 0;
    if (step !== lastAuto) {
      lastAuto = step;
      setOpen(step === 1);
    }
  }
  const v = FORMA.clamp(openS.step(dt), 0, 1.04);
  const vc = FORMA.clamp(v, 0, 1);
  const floatY = Math.sin(t * 2.6) * 2.5;

  card.style.opacity = vc.toFixed(3);
  card.style.transform = 'scale(' + (0.68 + 0.32 * v).toFixed(3) + ') translateY(' + (((1 - vc) * 10) + floatY).toFixed(2) + 'px)';
  card.style.pointerEvents = vc > 0.4 ? 'auto' : 'none';

  const pinOp = FORMA.clamp((1 - vc) * 1.4, 0, 1);
  pin.style.opacity = pinOp.toFixed(3);
  pin.style.transform = 'scale(' + (0.75 + 0.25 * pinOp).toFixed(3) + ')';
  pin.style.pointerEvents = pinOp > 0.4 ? 'auto' : 'none';

  const pulse = (t * 0.85) % 1;
  ring.style.transform = 'scale(' + (1 + pulse * 0.42).toFixed(3) + ')';
  ring.style.opacity = ((1 - pulse) * 0.65).toFixed(3);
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
    summaryZh: '暗黑舞台上的团队成员头像在激活时轻盈抬升并点亮蓝宝石光环，同步浮现成员实时状态标签。',
    summaryEn: 'Dark floating team avatar stack with luminous sapphire focus lift, neighbor spread and floating live status pill.',
    tags: ['暗黑质感', '暗色模式', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'spread', labelZh: '头像间距', labelEn: 'Avatar Spacing', type: 'range', defaultValue: 64, min: 48, max: 82, step: 2 },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 280, min: 140, max: 440, step: 20 },
      { key: 'accent', labelZh: '聚焦光环色', labelEn: 'Halo Accent', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<div class="asf-stage" id="asfStage">
  <div class="asf-glow" id="asfGlow"></div>
  <div class="asf-tip" id="asfTip">
    <span class="asf-tip-dot"></span>
    <b id="asfName">Maya</b>
    <span id="asfRole">Active</span>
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
.asf-stage {
  position: relative;
  width: min(400px, 90vw);
  height: 148px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.asf-glow {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 120px;
  height: 120px;
  margin-left: -60px;
  margin-top: -60px;
  border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 34%, transparent), transparent 68%);
  filter: blur(18px);
  pointer-events: none;
  will-change: transform;
}
.asf-tip {
  position: absolute;
  top: 10px;
  left: 50%;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 28px;
  padding: 0 12px;
  border-radius: 999px;
  background: linear-gradient(180deg, #1b2232 0%, #111622 100%);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.55);
  font-size: 11.5px;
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
.asf-tip b { color: #f8fafc; font-weight: 650; }
.asf-tip span { color: #64748b; font-weight: 500; }
.asf-row {
  position: relative;
  width: 340px;
  height: 64px;
  margin-top: 22px;
}
.asf-av {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 52px;
  height: 52px;
  margin-left: -26px;
  margin-top: -26px;
  border-radius: 50%;
  border: 1.5px solid rgba(255, 255, 255, 0.12);
  background: linear-gradient(180deg, #1c2333 0%, #111622 100%);
  color: #cbd5e1;
  font-size: 13px;
  font-weight: 650;
  display: grid;
  place-items: center;
  cursor: pointer;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.55);
  will-change: transform;
  transition: border-color 220ms ease, color 220ms ease, box-shadow 220ms ease, background 220ms ease;
}
.asf-av.is-focus {
  border-color: color-mix(in srgb, var(--accent) 90%, #93c5fd);
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 30%, #1c2740) 0%, #11192a 100%);
  color: #ffffff;
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.65), 0 0 22px color-mix(in srgb, var(--accent) 52%, transparent);
}
.asf-more {
  color: #64748b;
  font-size: 12px;
}
.asf-online {
  position: absolute;
  right: 3px;
  bottom: 3px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #38bdf8;
  border: 1.5px solid #0d111a;
  box-shadow: 0 0 6px #38bdf8;
}
`,
    js: `
const wrap = document.getElementById('asfStage');
const glow = document.getElementById('asfGlow');
const tip = document.getElementById('asfTip');
const nameEl = document.getElementById('asfName');
const roleEl = document.getElementById('asfRole');
const avs = Array.from(document.querySelectorAll('.asf-av'));
const meta = [
  { name: 'Vane', role: 'Editing' },
  { name: 'Alex', role: 'Reviewing' },
  { name: 'Maya', role: 'Active' },
  { name: 'Soren', role: 'Syncing' },
  { name: 'Team', role: '4 online' },
];

let params = Object.assign({}, FORMA.params);
const k0 = Number(params.stiffness) || 280;
const xS = avs.map(() => new FORMA.Spring(0, { stiffness: k0, damping: 23 }));
const yS = avs.map(() => new FORMA.Spring(0, { stiffness: k0, damping: 23 }));
const scS = avs.map(() => new FORMA.Spring(1, { stiffness: k0, damping: 21 }));
const tipX = new FORMA.Spring(0, { stiffness: k0, damping: 24 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  const k = Number(params.stiffness) || 280;
  xS.forEach((s) => (s.stiffness = k));
  yS.forEach((s) => (s.stiffness = k));
  scS.forEach((s) => (s.stiffness = k));
  tipX.stiffness = k;
});

const idle = FORMA.createIdleController(stage, 2600);
let focusIdx = 1;
let lastAuto = -1;

function setFocus(idx) {
  focusIdx = ((idx % 4) + 4) % 4;
  avs.forEach((el, i) => el.classList.toggle('is-focus', i === focusIdx));
  nameEl.textContent = meta[focusIdx].name;
  roleEl.textContent = meta[focusIdx].role;
}

avs.forEach((el, idx) => {
  el.addEventListener('pointerenter', () => { idle.markInput(); if (idx < 4) setFocus(idx); });
  el.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); setFocus(idx < 4 ? idx : 0); });
});
wrap.addEventListener('click', () => {
  idle.markInput();
  setFocus(0);
});

setFocus(1);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const cyc = t % 4.4;
    const step = cyc < 0.9 ? 1 : cyc < 2.6 ? 2 : cyc < 3.65 ? 3 : 0;
    if (step !== lastAuto) {
      lastAuto = step;
      setFocus(step);
    }
  }

  const sp = Number(params.spread) || 64;
  avs.forEach((el, i) => {
    const base = (i - 2) * sp;
    const push = i === focusIdx ? 0 : (i < focusIdx ? -6 : 6);
    xS[i].set(base + push);
    yS[i].set(i === focusIdx ? -12 : Math.abs(i - focusIdx) * 2.5);
    scS[i].set(i === focusIdx ? 1.18 : 0.96);

    const x = xS[i].step(dt);
    const y = yS[i].step(dt);
    const s = scS[i].step(dt);
    el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) scale(' + s.toFixed(3) + ')';
    el.style.zIndex = i === focusIdx ? '12' : String(5 + i);
  });

  const targetTipX = (focusIdx - 2) * sp;
  tipX.set(targetTipX);
  const tx = tipX.step(dt);
  tip.style.transform = 'translate3d(calc(-50% + ' + tx.toFixed(1) + 'px), 0, 0)';
  glow.style.transform = 'translate3d(' + tx.toFixed(1) + 'px, 2px, 0)';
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
</div>
`,
    css: `
.dsc-frame {
  width: min(468px, 92vw);
  padding: 8px;
  border-radius: 18px;
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.07);
  box-shadow: 0 10px 26px rgba(15, 23, 42, 0.06), 0 2px 6px rgba(15, 23, 42, 0.03);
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
  height: 54px;
  border: 0;
  padding: 0 10px;
  background: #f8fafc;
  color: #64748b;
  cursor: pointer;
  overflow: hidden;
  clip-path: polygon(0 0, calc(100% - 11px) 0, 100% 50%, calc(100% - 11px) 100%, 0 100%, 11px 50%);
  transition: color 220ms ease;
}
[data-theme="dark"] .dsc-seg { background: rgba(255, 255, 255, 0.05); color: #94a3b8; }
.dsc-seg:first-child {
  clip-path: polygon(0 0, calc(100% - 11px) 0, 100% 50%, calc(100% - 11px) 100%, 0 100%);
  border-radius: 11px 0 0 11px;
}
.dsc-seg:last-child {
  clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%, 11px 50%);
  border-radius: 0 11px 11px 0;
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
  gap: 3px;
}
.dsc-ic {
  width: 14px;
  height: 14px;
  display: grid;
  place-items: center;
}
.dsc-lbl {
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: -0.01em;
}
.dsc-seg.is-past-0 { color: #0369a1; }
.dsc-seg.is-past-1 { color: #075985; }
.dsc-seg.is-past-2 { color: #ffffff; }
.dsc-seg.is-current { color: #ffffff; }
`,
    js: `
const segs = Array.from(document.querySelectorAll('.dsc-seg'));
const fills = [0, 1, 2, 3].map((i) => document.getElementById('dscF' + i));
const ics = [0, 1, 2, 3].map((i) => document.getElementById('dscI' + i));

const hollowSvg = '<svg width="11" height="11" viewBox="0 0 12 12" fill="none"><circle cx="6" cy="6" r="4" stroke="currentColor" stroke-width="1.4" opacity="0.45"/></svg>';
const activeDotSvg = '<svg width="11" height="11" viewBox="0 0 12 12" fill="none"><circle cx="6" cy="6" r="3" fill="#ffffff"/></svg>';
const checkSvg = '<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3.5 8.5 6.5 11.5 12.5 4.5"/></svg>';

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 2800);

const progS = new FORMA.Spring(1, { stiffness: 120, damping: 20 });
let manualTarget = -1;
let lastAuto = -1;

segs.forEach((b) => {
  b.addEventListener('click', () => {
    idle.markInput();
    const idx = Number(b.dataset.i);
    manualTarget = idx + 1;
    progS.set(manualTarget);
  });
});

document.getElementById('dscFrame').addEventListener('click', (e) => {
  if (e.target === e.currentTarget) {
    idle.markInput();
    manualTarget = ((Math.round(progS.target) % 4) + 1);
    progS.set(manualTarget);
  }
});

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.cycleSpeed) || 1.0;

  if (idle.idle) {
    manualTarget = -1;
    const cyc = (t * spd) % 4.6;
    const step = cyc < 1.0 ? 1 : cyc < 1.9 ? 2 : cyc < 2.85 ? 3 : 4;
    if (step !== lastAuto) {
      lastAuto = step;
      if (step === 1 && progS.value > 3.5) progS.snap(0.2);
      progS.set(step);
    }
  }

  const progress = FORMA.clamp(progS.step(dt), 0, 4);
  const activeIdx = Math.min(3, Math.floor(Math.max(0, progress - 0.001)));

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
    summaryEn: 'Dark obsidian CSV source-to-schema mapper with glowing crossed bezier wires and traveling light packets.',
    tags: ['暗黑质感', '暗色模式', '微交互', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'flowSpeed', labelZh: '光流速率', labelEn: 'Wire Flow Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1 },
      { key: 'accent', labelZh: '连线光效色', labelEn: 'Wire Accent', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<div class="cim-card" id="cimCard">
  <div class="cim-glow"></div>
  <div class="cim-head">
    <span class="cim-col-lbl mono">CSV SOURCE</span>
    <span class="cim-badge mono"><i class="cim-b-dot"></i>3 / 3 MAPPED</span>
    <span class="cim-col-lbl mono">SCHEMA TARGET</span>
  </div>
  <div class="cim-body">
    <div class="cim-list">
      <button class="cim-node src" data-s="0" type="button">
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
    <svg class="cim-svg" viewBox="0 0 116 148">
      <defs>
        <filter id="cimGlowF" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.6" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      <path id="cimBg0" class="cim-w-bg"/><path id="cimFg0" class="cim-w-fg"/><circle id="cimOrb0" class="cim-orb" r="3.6" filter="url(#cimGlowF)"/>
      <path id="cimBg1" class="cim-w-bg"/><path id="cimFg1" class="cim-w-fg"/><circle id="cimOrb1" class="cim-orb" r="3.6" filter="url(#cimGlowF)"/>
      <path id="cimBg2" class="cim-w-bg"/><path id="cimFg2" class="cim-w-fg"/><circle id="cimOrb2" class="cim-orb" r="3.6" filter="url(#cimGlowF)"/>
    </svg>
    <div class="cim-list">
      <button class="cim-node dst" data-d="0" type="button">
        <span class="cim-port"></span>
        <span class="cim-field mono">user.name</span>
        <span class="cim-type mono">txt</span>
      </button>
      <button class="cim-node dst" data-d="1" type="button">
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
.cim-card {
  position: relative;
  width: min(468px, 92vw);
  padding: 16px 18px 18px;
  border-radius: 18px;
  background: linear-gradient(180deg, #111622 0%, #0b0f18 100%);
  border: 1px solid rgba(255, 255, 255, 0.09);
  box-shadow: 0 26px 64px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.08);
  overflow: hidden;
}
.cim-glow {
  position: absolute;
  left: 50%;
  top: 52%;
  width: 220px;
  height: 150px;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 26%, transparent), transparent 68%);
  filter: blur(26px);
  pointer-events: none;
}
.cim-head {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}
.cim-col-lbl {
  font-size: 9.5px;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: #64748b;
}
.cim-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(59, 130, 246, 0.12);
  border: 1px solid rgba(96, 165, 250, 0.3);
  color: #93c5fd;
  font-size: 9.5px;
  font-weight: 650;
  letter-spacing: 0.06em;
}
.cim-b-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #60a5fa;
  box-shadow: 0 0 8px #60a5fa;
}
.cim-body {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr 116px 1fr;
  align-items: center;
}
.cim-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.cim-node {
  position: relative;
  height: 41px;
  padding: 0 11px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  background: rgba(255, 255, 255, 0.035);
  color: #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  cursor: pointer;
  transition: border-color 180ms ease, background-color 180ms ease;
}
.cim-node:hover,
.cim-node.active {
  border-color: color-mix(in srgb, var(--accent) 60%, transparent);
  background: color-mix(in srgb, var(--accent) 14%, rgba(255, 255, 255, 0.03));
}
.cim-field { font-size: 11.5px; font-weight: 550; color: #e2e8f0; }
.cim-type {
  font-size: 9.5px;
  color: #60a5fa;
  background: rgba(59, 130, 246, 0.14);
  border: 1px solid rgba(96, 165, 250, 0.24);
  padding: 2px 6px;
  border-radius: 5px;
}
.cim-port {
  position: absolute;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #60a5fa;
  border: 1.5px solid #0b0f18;
  box-shadow: 0 0 10px var(--accent);
}
.cim-node.src .cim-port { right: -4px; }
.cim-node.dst .cim-port { left: -4px; }
.cim-svg {
  width: 116px;
  height: 148px;
  overflow: visible;
}
.cim-w-bg {
  fill: none;
  stroke: rgba(96, 165, 250, 0.28);
  stroke-width: 1.8;
}
.cim-w-fg {
  fill: none;
  stroke: #60a5fa;
  stroke-width: 2.2;
  stroke-linecap: round;
  opacity: 0.72;
}
.cim-orb {
  fill: #e0f2fe;
}
`,
    js: `
const srcBtns = Array.from(document.querySelectorAll('.cim-node.src'));
const dstBtns = Array.from(document.querySelectorAll('.cim-node.dst'));
const bgs = [0, 1, 2].map((i) => document.getElementById('cimBg' + i));
const fgs = [0, 1, 2].map((i) => document.getElementById('cimFg' + i));
const orbs = [0, 1, 2].map((i) => document.getElementById('cimOrb' + i));
const ys = [21, 74, 127];

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 2800);

let mapping = [1, 0, 2];
let activeSrc = 0;
const ySprings = mapping.map((dstIdx) => new FORMA.Spring(ys[dstIdx], { stiffness: 250, damping: 24 }));

function applyMapping(next) {
  mapping = next.slice();
  mapping.forEach((dstIdx, srcIdx) => ySprings[srcIdx].set(ys[dstIdx]));
}

srcBtns.forEach((b, i) => {
  b.addEventListener('click', (e) => {
    e.stopPropagation();
    idle.markInput();
    activeSrc = i;
    srcBtns.forEach((s, idx) => s.classList.toggle('active', idx === activeSrc));
  });
});

dstBtns.forEach((b, dIdx) => {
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

document.getElementById('cimCard').addEventListener('click', () => {
  idle.markInput();
  applyMapping(mapping[0] === 1 ? [0, 1, 2] : [1, 0, 2]);
});

function evalCubic(u, p0, p1, p2, p3) {
  const m = 1 - u;
  return m * m * m * p0 + 3 * m * m * u * p1 + 3 * m * u * u * p2 + u * u * u * p3;
}

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.flowSpeed) || 1.0;

  for (let i = 0; i < 3; i++) {
    const y0 = ys[i];
    const y1 = ySprings[i].step(dt);
    const d = 'M 0 ' + y0 + ' C 54 ' + y0 + ', 62 ' + y1.toFixed(1) + ', 116 ' + y1.toFixed(1);
    bgs[i].setAttribute('d', d);
    fgs[i].setAttribute('d', d);

    const u = (t * 0.58 * spd + i * 0.33) % 1;
    const ox = evalCubic(u, 0, 54, 62, 116);
    const oy = evalCubic(u, y0, y0, y1, y1);
    orbs[i].setAttribute('cx', ox.toFixed(1));
    orbs[i].setAttribute('cy', oy.toFixed(1));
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
<div class="rdt-wrap" id="rdtWrap">
  <div class="rdt-card">
    <div class="rdt-row is-hi">
      <span class="rdt-av is-blue">DT</span>
      <div class="rdt-meta">
        <div class="rdt-title">Design Tokens</div>
        <div class="rdt-sub">24 variables · Synced</div>
      </div>
      <span class="rdt-metric mono">12 ms</span>
      <span class="rdt-badge is-live"><i></i>Live</span>
    </div>
    <div class="rdt-row">
      <span class="rdt-av">MC</span>
      <div class="rdt-meta">
        <div class="rdt-title">Motion Curves</div>
        <div class="rdt-sub">Spring 60fps · Active</div>
      </div>
      <span class="rdt-metric mono">99.8%</span>
      <span class="rdt-badge"><i></i>Ready</span>
    </div>
    <div class="rdt-row">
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
    <button class="rdt-btn" data-i="0" type="button">
      <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="1.5" y1="3.5" x2="10.5" y2="3.5"/><line x1="1.5" y1="6" x2="10.5" y2="6"/><line x1="1.5" y1="8.5" x2="10.5" y2="8.5"/></svg>
      <span>Compact</span>
    </button>
    <button class="rdt-btn active" data-i="1" type="button">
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
.rdt-wrap {
  width: min(444px, 92vw);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}
.rdt-card {
  width: 100%;
  border-radius: 18px;
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow: 0 16px 40px rgba(37, 99, 235, 0.08), 0 3px 10px rgba(15, 23, 42, 0.04);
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
  gap: 12px;
  padding: 0 16px;
  height: 54px;
  border-bottom: 1px solid rgba(15, 23, 42, 0.06);
  transition: background-color 200ms ease;
}
[data-theme="dark"] .rdt-row { border-bottom-color: rgba(255, 255, 255, 0.07); }
.rdt-row:last-child { border-bottom: 0; }
.rdt-row.is-hi { background: color-mix(in srgb, var(--accent) 4.5%, #f8fbff); }
[data-theme="dark"] .rdt-row.is-hi { background: color-mix(in srgb, var(--accent) 12%, transparent); }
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
}
.rdt-av.is-blue {
  background: color-mix(in srgb, var(--accent) 12%, #eff6ff);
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
  font-weight: 600;
  color: #0f172a;
  line-height: 1.25;
}
[data-theme="dark"] .rdt-title { color: #f8fafc; }
.rdt-sub {
  font-size: 11px;
  color: #94a3b8;
  line-height: 1.3;
  overflow: hidden;
  will-change: height, opacity;
}
.rdt-metric {
  font-size: 11.5px;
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
  grid-template-columns: repeat(3, 84px);
  padding: 4px;
  border-radius: 13px;
  background: #f8fafc;
  border: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.05);
}
[data-theme="dark"] .rdt-seg { background: #141821; border-color: rgba(255, 255, 255, 0.1); }
.rdt-thumb {
  position: absolute;
  top: 4px;
  left: 4px;
  width: 84px;
  height: calc(100% - 8px);
  border-radius: 9px;
  background: #ffffff;
  border: 1px solid color-mix(in srgb, var(--accent) 20%, rgba(15, 23, 42, 0.06));
  box-shadow: 0 3px 10px rgba(37, 99, 235, 0.12);
  pointer-events: none;
  will-change: transform;
}
[data-theme="dark"] .rdt-thumb { background: #22293a; border-color: rgba(255, 255, 255, 0.12); }
.rdt-btn {
  position: relative;
  z-index: 1;
  height: 30px;
  border: 0;
  background: transparent;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  font-size: 11.5px;
  font-weight: 550;
  color: #64748b;
  transition: color 180ms ease;
}
.rdt-btn.active { color: #0f172a; font-weight: 650; }
.rdt-btn.active svg { color: var(--accent); }
[data-theme="dark"] .rdt-btn.active { color: #f8fafc; }
`,
    js: `
const wrap = document.getElementById('rdtWrap');
const btns = Array.from(document.querySelectorAll('.rdt-btn'));
const thumb = document.getElementById('rdtThumb');
const rows = Array.from(document.querySelectorAll('.rdt-row'));
const subs = Array.from(document.querySelectorAll('.rdt-sub'));
const heights = [40, 56, 70];

let params = Object.assign({}, FORMA.params);
const thumbS = new FORMA.Spring(1, { stiffness: 320, damping: 25 });
const rowHS = new FORMA.Spring(56, { stiffness: Number(params.stiffness) || 260, damping: 24 });
const subS = new FORMA.Spring(1, { stiffness: 260, damping: 24 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  rowHS.stiffness = Number(params.stiffness) || 260;
});

const idle = FORMA.createIdleController(stage, 2800);
let mode = 1;
let lastAuto = -1;

function setMode(i) {
  mode = ((i % 3) + 3) % 3;
  btns.forEach((b, idx) => b.classList.toggle('active', idx === mode));
  thumbS.set(mode);
  rowHS.set(heights[mode]);
  subS.set(mode === 0 ? 0 : 1);
}

btns.forEach((b) => {
  b.addEventListener('click', (e) => {
    e.stopPropagation();
    idle.markInput();
    setMode(Number(b.dataset.i));
  });
});

wrap.addEventListener('click', () => {
  idle.markInput();
  setMode((mode + 1) % 3);
});

setMode(1);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const cyc = t % 4.8;
    const step = cyc < 1.85 ? 1 : cyc < 3.65 ? 2 : 0;
    if (step !== lastAuto) {
      lastAuto = step;
      setMode(step);
    }
  }
  const tx = thumbS.step(dt);
  thumb.style.transform = 'translateX(' + (tx * 84).toFixed(2) + 'px)';
  const h = rowHS.step(dt);
  const sv = FORMA.clamp(subS.step(dt), 0, 1);
  const subOp = FORMA.clamp((sv - 0.35) * 1.65, 0, 1);
  rows.forEach((r) => { r.style.height = h.toFixed(1) + 'px'; });
  subs.forEach((s) => {
    s.style.height = (sv * 15).toFixed(1) + 'px';
    s.style.opacity = subOp.toFixed(3);
  });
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
<div class="svt-wrap">
  <div class="svt-glow" id="svtGlow"></div>
  <div class="svt-bar" id="svtBar">
    <div class="svt-pill" id="svtPill"></div>
    <button class="svt-tab" data-i="0" type="button">
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="2" width="4.8" height="4.8" rx="1"/><rect x="9.2" y="2" width="4.8" height="4.8" rx="1"/><rect x="2" y="9.2" width="4.8" height="4.8" rx="1"/><rect x="9.2" y="9.2" width="4.8" height="4.8" rx="1"/></svg>
      <span>All Items</span>
    </button>
    <button class="svt-tab active" data-i="1" type="button">
      <i class="svt-dot"></i>
      <span>Active</span>
      <b class="svt-cnt mono">12</b>
    </button>
    <button class="svt-tab" data-i="2" type="button">
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="8" cy="5.2" r="2.6"/><path d="M3.2 13.4c.7-2.4 2.6-3.6 4.8-3.6s4.1 1.2 4.8 3.6"/></svg>
      <span>Mine</span>
      <b class="svt-cnt mono">4</b>
    </button>
  </div>
</div>
`,
    css: `
.svt-wrap {
  position: relative;
  display: grid;
  place-items: center;
}
.svt-glow {
  position: absolute;
  width: 170px;
  height: 92px;
  border-radius: 999px;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 36%, transparent), transparent 68%);
  filter: blur(22px);
  pointer-events: none;
  will-change: transform;
}
.svt-bar {
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px;
  border-radius: 18px;
  background: linear-gradient(180deg, #151a26 0%, #0d111a 100%);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 24px 58px rgba(0, 0, 0, 0.68), inset 0 1px 0 rgba(255, 255, 255, 0.1);
}
.svt-pill {
  position: absolute;
  top: 6px;
  left: 6px;
  height: calc(100% - 12px);
  width: 120px;
  border-radius: 12px;
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 26%, #14223d) 0%, color-mix(in srgb, var(--accent) 16%, #0b1427) 100%);
  border: 1px solid color-mix(in srgb, var(--accent) 52%, rgba(147, 197, 253, 0.32));
  box-shadow: 0 4px 20px color-mix(in srgb, var(--accent) 28%, transparent), inset 0 1px 0 rgba(147, 197, 253, 0.32);
  pointer-events: none;
  will-change: transform, width;
}
.svt-tab {
  position: relative;
  z-index: 1;
  height: 40px;
  padding: 0 18px;
  border: 0;
  border-radius: 12px;
  background: transparent;
  color: #94a3b8;
  font-size: 13px;
  font-weight: 550;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  white-space: nowrap;
  transition: color 200ms ease;
}
.svt-tab.active { color: #ffffff; font-weight: 600; }
.svt-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #64748b;
  transition: background-color 200ms ease, box-shadow 200ms ease;
}
.svt-tab.active .svt-dot {
  background: #93c5fd;
  box-shadow: 0 0 8px #93c5fd;
}
.svt-cnt {
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  color: #94a3b8;
  font-size: 11px;
  font-weight: 650;
  display: grid;
  place-items: center;
  transition: background-color 200ms ease, color 200ms ease;
}
.svt-tab.active .svt-cnt {
  background: rgba(255, 255, 255, 0.22);
  color: #ffffff;
}
`,
    js: `
const bar = document.getElementById('svtBar');
const pill = document.getElementById('svtPill');
const glow = document.getElementById('svtGlow');
const tabs = Array.from(document.querySelectorAll('.svt-tab'));

let params = Object.assign({}, FORMA.params);
const xS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 300, damping: 26 });
const wS = new FORMA.Spring(120, { stiffness: Number(params.stiffness) || 300, damping: 26 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  const k = Number(params.stiffness) || 300;
  xS.stiffness = k;
  wS.stiffness = k;
});

const idle = FORMA.createIdleController(stage, 2600);
let active = 0;
let lastAuto = -1;

function pick(i, snap) {
  active = ((i % 3) + 3) % 3;
  tabs.forEach((t, idx) => t.classList.toggle('active', idx === active));
  const br = bar.getBoundingClientRect();
  const tr = tabs[active].getBoundingClientRect();
  const tx = tr.left - br.left - 6;
  const tw = tr.width;
  if (snap) { xS.snap(tx); wS.snap(tw); }
  else { xS.set(tx); wS.set(tw); }
}

tabs.forEach((t) => {
  t.addEventListener('click', (e) => {
    e.stopPropagation();
    idle.markInput();
    const idx = Number(t.dataset.i);
    pick(idx === active ? (active + 1) % 3 : idx, false);
  });
});

pick(0, true);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const cyc = t % 4.4;
    const step = cyc < 0.72 ? 0 : cyc < 2.45 ? 1 : 2;
    if (step !== lastAuto) {
      lastAuto = step;
      pick(step, false);
    }
  }
  const x = xS.step(dt);
  const w = wS.step(dt);
  pill.style.transform = 'translateX(' + x.toFixed(2) + 'px)';
  pill.style.width = Math.max(60, w).toFixed(1) + 'px';
  const barW = bar.clientWidth || 360;
  const center = x + w * 0.5 - barW * 0.5 + 6;
  const breath = 1 + 0.08 * Math.sin(t * 3.2);
  glow.style.transform = 'translateX(' + center.toFixed(1) + 'px) scale(' + breath.toFixed(3) + ')';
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
.atr-card {
  position: relative;
  width: min(416px, 90vw);
  padding: 12px;
  border-radius: 20px;
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow: 0 18px 46px rgba(37, 99, 235, 0.08), 0 3px 10px rgba(15, 23, 42, 0.04);
}
[data-theme="dark"] .atr-card {
  background: #141821;
  border-color: rgba(255, 255, 255, 0.1);
  box-shadow: 0 22px 52px rgba(0, 0, 0, 0.56);
}
.atr-rail {
  position: absolute;
  left: 33px;
  top: 34px;
  bottom: 34px;
  width: 1.5px;
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 40%, #e2e8f0), rgba(148, 163, 184, 0.25));
}
.atr-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.atr-item {
  position: relative;
  z-index: 1;
  width: 100%;
  padding: 11px 12px;
  border-radius: 14px;
  border: 1px solid transparent;
  background: transparent;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  cursor: pointer;
  text-align: left;
  transition: background-color 240ms ease, border-color 240ms ease;
}
.atr-item.active {
  background: color-mix(in srgb, var(--accent) 6%, #f8fbff);
  border-color: color-mix(in srgb, var(--accent) 18%, transparent);
}
[data-theme="dark"] .atr-item.active {
  background: color-mix(in srgb, var(--accent) 15%, rgba(255, 255, 255, 0.02));
}
.atr-node {
  position: relative;
  width: 18px;
  height: 18px;
  margin-top: 2px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
}
.atr-ring {
  position: absolute;
  inset: -2px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--accent) 18%, transparent);
  transform: scale(0.4);
  opacity: 0;
  transition: transform 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease;
}
.atr-item.active .atr-ring { transform: scale(1); opacity: 1; }
.atr-dot {
  position: relative;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #cbd5e1;
  transition: background-color 220ms ease, transform 220ms ease;
}
.atr-item.active .atr-dot {
  background: var(--accent);
  transform: scale(1.15);
}
.atr-main { flex: 1; min-width: 0; }
.atr-top {
  display: flex;
  align-items: center;
  gap: 8px;
}
.atr-title {
  font-size: 13.5px;
  font-weight: 550;
  color: #475569;
  margin-right: auto;
  transition: color 200ms ease;
}
.atr-item.active .atr-title { color: #0f172a; font-weight: 650; }
[data-theme="dark"] .atr-title { color: #94a3b8; }
[data-theme="dark"] .atr-item.active .atr-title { color: #f8fafc; }
.atr-tag {
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.04em;
  padding: 2px 7px;
  border-radius: 6px;
  background: #f1f5f9;
  color: #64748b;
  transition: background-color 220ms ease, color 220ms ease;
}
.atr-item.active .atr-tag {
  background: color-mix(in srgb, var(--accent) 14%, #eff6ff);
  color: var(--accent);
}
[data-theme="dark"] .atr-tag { background: rgba(255, 255, 255, 0.08); color: #94a3b8; }
.atr-ago { font-size: 11px; color: #94a3b8; min-width: 40px; text-align: right; }
.atr-detail {
  overflow: hidden;
  height: 0;
  opacity: 0;
  will-change: height, opacity;
}
.atr-detail-in {
  padding-top: 8px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.atr-utc { font-size: 11px; color: #64748b; }
.atr-chip {
  font-size: 10.5px;
  font-weight: 600;
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 10%, #ffffff);
  border: 1px solid color-mix(in srgb, var(--accent) 22%, transparent);
  padding: 2px 8px;
  border-radius: 7px;
}
[data-theme="dark"] .atr-chip { background: color-mix(in srgb, var(--accent) 20%, #0f172a); color: #93c5fd; }
`,
    js: `
const items = Array.from(document.querySelectorAll('.atr-item'));
const details = items.map((el) => el.querySelector('.atr-detail'));

let params = Object.assign({}, FORMA.params);
const k0 = Number(params.stiffness) || 260;
const springs = items.map((_, i) => new FORMA.Spring(i === 0 ? 1 : 0, { stiffness: k0, damping: 24 }));

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  const k = Number(params.stiffness) || 260;
  springs.forEach((s) => (s.stiffness = k));
});

const idle = FORMA.createIdleController(stage, 2800);
let activeIdx = 0;
let lastAuto = -1;

function setActive(idx) {
  activeIdx = ((idx % 3) + 3) % 3;
  items.forEach((el, i) => {
    el.classList.toggle('active', i === activeIdx);
    springs[i].set(i === activeIdx ? 1 : 0);
  });
}

items.forEach((el, idx) => {
  el.addEventListener('click', () => {
    idle.markInput();
    setActive(idx);
  });
});

setActive(0);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const cyc = t % 4.6;
    const step = cyc < 2.55 ? 0 : cyc < 4.1 ? 1 : 2;
    if (step !== lastAuto) {
      lastAuto = step;
      setActive(step);
    }
  }
  springs.forEach((s, i) => {
    const v = FORMA.clamp(s.step(dt), 0, 1.03);
    details[i].style.height = (Math.max(0, v) * 30).toFixed(1) + 'px';
    details[i].style.opacity = FORMA.clamp(v * 1.25, 0, 1).toFixed(3);
  });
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
    summaryZh: '暗黑玻璃 SLA 倒计时微件实时读秒，搭配蓝宝石发光进度条与高亮前导光珠脉冲。',
    summaryEn: 'Dark obsidian SLA First Response countdown widget with ticking HH:MM:SS clock and glowing sapphire-cyan progress bar.',
    tags: ['暗黑质感', '暗色模式', '微交互', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'drainSpeed', labelZh: '倒计时倍率', labelEn: 'Drain Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1 },
      { key: 'accent', labelZh: '进度光效色', labelEn: 'Bar Accent', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<div class="sla-wrap">
  <div class="sla-glow" id="slaGlow"></div>
  <button class="sla-card" id="slaCard" type="button" aria-label="Reset SLA countdown">
    <div class="sla-top">
      <div class="sla-left">
        <div class="sla-head">
          <span class="sla-dot" id="slaDot"></span>
          <span class="sla-title">First Response</span>
        </div>
        <div class="sla-sub" id="slaSub">SLA Target · 71% remaining</div>
      </div>
      <div class="sla-clock mono" id="slaClock">00:18:43</div>
    </div>
    <div class="sla-track">
      <div class="sla-fill" id="slaFill">
        <span class="sla-spark"></span>
      </div>
    </div>
  </button>
</div>
`,
    css: `
.sla-wrap {
  position: relative;
  display: grid;
  place-items: center;
}
.sla-glow {
  position: absolute;
  bottom: -14px;
  width: 240px;
  height: 74px;
  border-radius: 999px;
  background: radial-gradient(ellipse, color-mix(in srgb, var(--accent) 32%, transparent), transparent 70%);
  filter: blur(22px);
  pointer-events: none;
  will-change: transform;
}
.sla-card {
  position: relative;
  z-index: 1;
  width: min(392px, 90vw);
  padding: 18px 20px 18px;
  border-radius: 18px;
  background: linear-gradient(180deg, #151b28 0%, #0d111a 100%);
  border: 1px solid rgba(255, 255, 255, 0.11);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.68), inset 0 1px 0 rgba(255, 255, 255, 0.1);
  display: flex;
  flex-direction: column;
  gap: 15px;
  cursor: pointer;
  text-align: left;
  transition: transform 140ms ease;
}
.sla-card:active { transform: scale(0.985); }
.sla-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
}
.sla-left { display: flex; flex-direction: column; gap: 3px; }
.sla-head { display: flex; align-items: center; gap: 8px; }
.sla-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #60a5fa;
  box-shadow: 0 0 10px #60a5fa;
  will-change: opacity, transform;
}
.sla-title {
  font-size: 13.5px;
  font-weight: 650;
  color: #f1f5f9;
  letter-spacing: -0.01em;
}
.sla-sub {
  font-size: 11px;
  color: #64748b;
  padding-left: 15px;
}
.sla-clock {
  font-size: 20px;
  font-weight: 650;
  letter-spacing: 0.03em;
  color: #f8fafc;
  font-variant-numeric: tabular-nums;
}
.sla-track {
  position: relative;
  height: 5px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  overflow: visible;
}
.sla-fill {
  position: relative;
  height: 100%;
  width: 72%;
  border-radius: 999px;
  background: linear-gradient(90deg, #1d4ed8 0%, var(--accent) 55%, #7dd3fc 100%);
  box-shadow: 0 0 14px color-mix(in srgb, var(--accent) 55%, transparent);
  will-change: width;
}
.sla-spark {
  position: absolute;
  right: -3px;
  top: 50%;
  width: 9px;
  height: 9px;
  margin-top: -4.5px;
  border-radius: 50%;
  background: #e0f2fe;
  box-shadow: 0 0 12px #7dd3fc, 0 0 22px var(--accent);
}
`,
    js: `
const card = document.getElementById('slaCard');
const dot = document.getElementById('slaDot');
const sub = document.getElementById('slaSub');
const clock = document.getElementById('slaClock');
const fill = document.getElementById('slaFill');
const glow = document.getElementById('slaGlow');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

let baseSec = 18 * 60 + 43;
let pct = 0.72;
let elapsedClock = 0;

card.addEventListener('click', () => {
  elapsedClock = -1;
  pct = 0.74;
});

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.drainSpeed) || 1.0;

  elapsedClock += dt * spd;
  pct -= dt * 0.032 * spd;
  if (pct < 0.14) {
    pct = 0.74;
    elapsedClock = 0;
  }

  const curSec = Math.max(0, Math.round(baseSec - elapsedClock));
  const hh = String(Math.floor(curSec / 3600)).padStart(2, '0');
  const mm = String(Math.floor((curSec % 3600) / 60)).padStart(2, '0');
  const ss = String(curSec % 60).padStart(2, '0');
  clock.textContent = hh + ':' + mm + ':' + ss;

  const pctInt = Math.round(pct * 100);
  sub.textContent = 'SLA Target · ' + pctInt + '% remaining';
  fill.style.width = (pct * 100).toFixed(2) + '%';
  glow.style.transform = 'translateX(' + ((pct - 0.5) * 160).toFixed(1) + 'px)';

  const pulse = 0.65 + 0.35 * Math.sin(t * 4.5);
  dot.style.opacity = pulse.toFixed(3);
  dot.style.transform = 'scale(' + (0.9 + 0.18 * pulse).toFixed(3) + ')';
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
<div class="sch-card" id="schCard">
  <div class="sch-head" id="schHead">
    <div class="sch-hi" id="schHi"></div>
    <button class="sch-col" data-col="name" type="button">
      <span>Name</span>
      <svg class="sch-ch" width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 6 8 10 12 6"/></svg>
    </button>
    <button class="sch-col" data-col="updated" type="button">
      <span>Updated</span>
      <svg class="sch-ch" width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 6 8 10 12 6"/></svg>
    </button>
    <button class="sch-col sch-right active asc" data-col="score" type="button">
      <span>Score</span>
      <svg class="sch-ch" width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 6 8 10 12 6"/></svg>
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
.sch-card {
  width: min(432px, 90vw);
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 18px;
  padding: 10px 12px 12px;
  box-shadow: 0 18px 44px rgba(37, 99, 235, 0.08), 0 3px 10px rgba(15, 23, 42, 0.04);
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
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(15, 23, 42, 0.07);
}
[data-theme="dark"] .sch-head { border-bottom-color: rgba(255, 255, 255, 0.08); }
.sch-hi {
  position: absolute;
  top: 0;
  left: 0;
  height: 32px;
  width: 110px;
  border-radius: 9px;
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
  height: 2px;
  border-radius: 99px;
  background: var(--accent);
}
[data-theme="dark"] .sch-hi { background: color-mix(in srgb, var(--accent) 18%, transparent); }
.sch-col {
  position: relative;
  z-index: 1;
  height: 32px;
  padding: 0 10px;
  border: 0;
  border-radius: 9px;
  background: transparent;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11.5px;
  font-weight: 600;
  color: #64748b;
  transition: color 200ms ease;
}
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
  height: 132px;
  margin-top: 6px;
}
.sch-row {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 44px;
  display: grid;
  grid-template-columns: 1.25fr 0.85fr 1.15fr;
  align-items: center;
  padding: 0 10px;
  border-bottom: 1px solid rgba(15, 23, 42, 0.05);
  will-change: transform;
}
[data-theme="dark"] .sch-row { border-bottom-color: rgba(255, 255, 255, 0.06); }
.sch-name {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 600;
  color: #0f172a;
}
[data-theme="dark"] .sch-name { color: #f8fafc; }
.sch-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
}
.sch-dot.d0 { background: #94a3b8; }
.sch-dot.d1 { background: #60a5fa; }
.sch-dot.d2 { background: var(--accent); }
.sch-upd {
  justify-self: start;
  padding: 2px 8px;
  border-radius: 7px;
  background: #f1f5f9;
  color: #64748b;
  font-size: 11px;
  font-weight: 550;
}
[data-theme="dark"] .sch-upd { background: rgba(255, 255, 255, 0.08); color: #94a3b8; }
.sch-score {
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
}
.sch-bar {
  width: 72px;
  height: 5px;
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
  font-size: 12.5px;
  font-weight: 650;
  color: #334155;
  min-width: 22px;
  text-align: right;
}
[data-theme="dark"] .sch-score b { color: #cbd5e1; }
.sch-score b.is-top { color: var(--accent); }
`,
    js: `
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
const ySprings = rowEls.map((_, i) => new FORMA.Spring(i * 44, { stiffness: Number(params.stiffness) || 260, damping: 24 }));
const hiXS = new FORMA.Spring(0, { stiffness: 320, damping: 26 });
const hiWS = new FORMA.Spring(110, { stiffness: 320, damping: 26 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  const k = Number(params.stiffness) || 260;
  ySprings.forEach((s) => (s.stiffness = k));
});

const idle = FORMA.createIdleController(stage, 2800);
let sortCol = 'score';
let asc = true;
let lastAuto = -1;

function syncHi(snap) {
  const activeBtn = colBtns.find((b) => b.dataset.col === sortCol) || colBtns[2];
  const hr = headEl.getBoundingClientRect();
  const br = activeBtn.getBoundingClientRect();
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
    ySprings[item.id].set(rank * 44);
  });
}

colBtns.forEach((b) => {
  b.addEventListener('click', (e) => {
    e.stopPropagation();
    idle.markInput();
    const c = b.dataset.col;
    applySort(c, c === sortCol ? !asc : true);
  });
});

document.getElementById('schCard').addEventListener('click', () => {
  idle.markInput();
  applySort('name', true);
});

applySort('score', true, true);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const cyc = t % 5.0;
    const step = cyc < 1.85 ? 0 : cyc < 3.85 ? 1 : 2;
    if (step !== lastAuto) {
      lastAuto = step;
      if (step === 0) applySort('score', true);
      else if (step === 1) applySort('score', false);
      else applySort('name', true);
    }
  }
  hiEl.style.transform = 'translateX(' + hiXS.step(dt).toFixed(2) + 'px)';
  hiEl.style.width = Math.max(40, hiWS.step(dt)).toFixed(1) + 'px';
  rowEls.forEach((el, i) => {
    const y = ySprings[i].step(dt);
    el.style.transform = 'translateY(' + y.toFixed(1) + 'px)';
  });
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
<div class="bsb-wrap">
  <div class="bsb-glow" id="bsbGlow"></div>
  <div class="bsb-bar" id="bsbBar">
    <button class="bsb-count" id="bsbCount" type="button">
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="6.5" opacity="0.35"/><polyline points="5 8.2 7.2 10.3 11.2 5.8"/></svg>
      <span id="bsbNum">4 selected</span>
    </button>
    <span class="bsb-sep"></span>
    <div class="bsb-acts" id="bsbActs">
      <div class="bsb-hi" id="bsbHi"></div>
      <button class="bsb-btn" data-i="0" type="button">
        <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="12" height="3" rx="1"/><path d="M3.5 6v6.2A1.3 1.3 0 0 0 4.8 13.5h6.4a1.3 1.3 0 0 0 1.3-1.3V6"/><line x1="6.5" y1="9" x2="9.5" y2="9"/></svg>
        <span>Archive</span>
      </button>
      <button class="bsb-btn active" data-i="1" type="button">
        <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2.5v7"/><polyline points="5.2 6.8 8 9.6 10.8 6.8"/><path d="M3 12.5h10"/></svg>
        <span>Export</span>
      </button>
      <button class="bsb-btn" data-i="2" type="button">
        <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 5A1.5 1.5 0 0 1 4 3.5h2.6l1.3 1.5H12A1.5 1.5 0 0 1 13.5 6.5v5A1.5 1.5 0 0 1 12 13H4a1.5 1.5 0 0 1-1.5-1.5V5z"/></svg>
        <span>Move</span>
      </button>
    </div>
    <span class="bsb-sep"></span>
    <button class="bsb-close" id="bsbClose" type="button" aria-label="Clear selection">
      <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><line x1="4" y1="4" x2="12" y2="12"/><line x1="12" y1="4" x2="4" y2="12"/></svg>
    </button>
  </div>
</div>
`,
    css: `
.bsb-wrap {
  position: relative;
  display: grid;
  place-items: center;
}
.bsb-glow {
  position: absolute;
  bottom: -16px;
  width: 300px;
  height: 82px;
  border-radius: 999px;
  background: radial-gradient(ellipse, color-mix(in srgb, var(--accent) 32%, transparent), transparent 70%);
  filter: blur(22px);
  pointer-events: none;
  will-change: transform;
}
.bsb-bar {
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 54px;
  padding: 0 9px 0 8px;
  border-radius: 16px;
  background: linear-gradient(180deg, #151b28 0%, #0d111a 100%);
  border: 1px solid rgba(255, 255, 255, 0.11);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.68), inset 0 1px 0 rgba(255, 255, 255, 0.1);
}
.bsb-count {
  height: 36px;
  padding: 0 13px;
  border-radius: 10px;
  border: 1px solid rgba(147, 197, 253, 0.35);
  background: linear-gradient(180deg, #3b82f6 0%, var(--accent) 100%);
  color: #ffffff;
  font-size: 12.5px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  cursor: pointer;
  white-space: nowrap;
  box-shadow: 0 4px 18px color-mix(in srgb, var(--accent) 52%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.3);
  transition: transform 140ms ease;
}
.bsb-count:active { transform: scale(0.96); }
.bsb-sep {
  width: 1px;
  height: 20px;
  background: rgba(255, 255, 255, 0.09);
}
.bsb-acts {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.bsb-hi {
  position: absolute;
  top: 0;
  left: 0;
  height: 36px;
  width: 82px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--accent) 22%, #131c31);
  border: 1px solid color-mix(in srgb, var(--accent) 52%, transparent);
  box-shadow: 0 4px 16px color-mix(in srgb, var(--accent) 28%, transparent);
  pointer-events: none;
  opacity: 0;
  will-change: transform, width, opacity;
}
.bsb-btn {
  position: relative;
  z-index: 1;
  height: 36px;
  padding: 0 12px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: #94a3b8;
  font-size: 12.5px;
  font-weight: 550;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  white-space: nowrap;
  will-change: transform;
  transition: color 180ms ease, background-color 160ms ease;
}
.bsb-btn:hover:not(.active) {
  color: #e2e8f0;
  background: rgba(255, 255, 255, 0.055);
}
.bsb-btn.active { color: #f8fafc; font-weight: 600; }
.bsb-btn.active svg { color: #93c5fd; }
.bsb-close {
  width: 32px;
  height: 32px;
  border-radius: 9px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.04);
  color: #94a3b8;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: background-color 180ms ease, color 180ms ease;
}
.bsb-close:hover { background: rgba(255, 255, 255, 0.1); color: #ffffff; }
`,
    js: `
const acts = document.getElementById('bsbActs');
const hi = document.getElementById('bsbHi');
const glow = document.getElementById('bsbGlow');
const btns = Array.from(document.querySelectorAll('.bsb-btn'));
const countBtn = document.getElementById('bsbCount');
const numEl = document.getElementById('bsbNum');
const closeBtn = document.getElementById('bsbClose');

let params = Object.assign({}, FORMA.params);
const xS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 300, damping: 25 });
const wS = new FORMA.Spring(82, { stiffness: Number(params.stiffness) || 300, damping: 25 });
const opS = new FORMA.Spring(0, { stiffness: 260, damping: 24 });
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
  const tx = br.left - ar.left;
  const tw = br.width;
  if (snap) { xS.snap(tx); wS.snap(tw); }
  else { xS.set(tx); wS.set(tw); }
}

btns.forEach((b, idx) => {
  b.addEventListener('pointerenter', () => { idle.markInput(); });
  b.addEventListener('click', (e) => {
    e.stopPropagation();
    idle.markInput();
    focusAct(idx, false);
    btnPopS[idx].impulse(-1.4);
    hiScaleS.impulse(1.1);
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

document.getElementById('bsbBar').addEventListener('click', () => {
  idle.markInput();
  focusAct(2, false);
});

focusAct(1, true);
opS.snap(0);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const cyc = t % 4.6;
    const step = cyc < 0.85 ? -1 : cyc < 2.65 ? 1 : 2;
    if (step !== lastAuto) {
      lastAuto = step;
      focusAct(step, step === 1 && lastAuto === -1);
    }
  }
  const x = xS.step(dt);
  const w = wS.step(dt);
  const op = FORMA.clamp(opS.step(dt), 0, 1);
  const hs = FORMA.clamp(hiScaleS.step(dt), 0.92, 1.08);
  hi.style.transform = 'translateX(' + x.toFixed(2) + 'px) scale(' + hs.toFixed(3) + ')';
  hi.style.width = Math.max(40, w).toFixed(1) + 'px';
  hi.style.opacity = op.toFixed(3);
  btns.forEach((b, i) => {
    const bs = FORMA.clamp(btnPopS[i].step(dt), 0.9, 1.08);
    b.style.transform = 'scale(' + bs.toFixed(3) + ')';
  });
  glow.style.transform = 'translateX(' + ((activeIdx < 0 ? -40 : (activeIdx - 0.8) * 52)).toFixed(1) + 'px)';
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
<div class="isc-card" id="iscCard">
  <div class="isc-head mono">
    <span>DEPLOYMENT</span>
    <span>REGION</span>
    <span>STATUS</span>
  </div>
  <div class="isc-row">
    <div class="isc-dep">
      <span class="isc-icon">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l8.5 4.9v9.8L12 21.6l-8.5-4.9V6.9L12 2z"/><polyline points="3.5 6.9 12 11.8 20.5 6.9"/><line x1="12" y1="21.6" x2="12" y2="11.8"/></svg>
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
.isc-card {
  width: min(444px, 92vw);
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 18px;
  padding: 14px 18px 16px;
  box-shadow: 0 18px 44px rgba(37, 99, 235, 0.08), 0 3px 10px rgba(15, 23, 42, 0.04);
  cursor: pointer;
}
[data-theme="dark"] .isc-card {
  background: #141821;
  border-color: rgba(255, 255, 255, 0.1);
  box-shadow: 0 22px 52px rgba(0, 0, 0, 0.56);
}
.isc-head {
  display: grid;
  grid-template-columns: 1.7fr 0.85fr 1.15fr;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(15, 23, 42, 0.06);
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.07em;
  color: #94a3b8;
}
[data-theme="dark"] .isc-head { border-bottom-color: rgba(255, 255, 255, 0.07); }
.isc-row {
  display: grid;
  grid-template-columns: 1.7fr 0.85fr 1.15fr;
  align-items: center;
  padding-top: 13px;
}
.isc-dep {
  display: flex;
  align-items: center;
  gap: 11px;
}
.isc-icon {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  flex-shrink: 0;
  background: color-mix(in srgb, var(--accent) 10%, #eff6ff);
  color: var(--accent);
  display: grid;
  place-items: center;
}
[data-theme="dark"] .isc-icon { background: color-mix(in srgb, var(--accent) 18%, #0f172a); color: #93c5fd; }
.isc-name { font-size: 13.5px; font-weight: 650; color: #0f172a; }
[data-theme="dark"] .isc-name { color: #f8fafc; }
.isc-sha { font-size: 10.5px; color: #94a3b8; margin-top: 2px; }
.isc-reg-id { font-size: 12px; font-weight: 600; color: #334155; }
[data-theme="dark"] .isc-reg-id { color: #cbd5e1; }
.isc-lat { font-size: 10.5px; color: #94a3b8; margin-top: 2px; }
.isc-cell { display: flex; justify-content: flex-start; }
.isc-pill {
  height: 32px;
  padding: 0 13px;
  border-radius: 999px;
  border: 1px solid transparent;
  font-size: 12px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 7px;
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
  border-color: color-mix(in srgb, var(--accent) 26%, transparent);
  color: var(--accent);
}
.isc-pill.is-complete {
  background: linear-gradient(180deg, #3b82f6 0%, var(--accent) 100%);
  border-color: transparent;
  color: #ffffff;
  box-shadow: 0 6px 18px color-mix(in srgb, var(--accent) 38%, transparent);
}
.isc-ic {
  display: grid;
  place-items: center;
}
.isc-pill.is-complete .isc-ic { order: 2; }
.isc-pill.is-complete .isc-lbl { order: 1; }
`,
    js: `
const card = document.getElementById('iscCard');
const pill = document.getElementById('iscPill');
const icEl = document.getElementById('iscIc');
const lblEl = document.getElementById('iscLbl');

const queuedSvg = '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="8" cy="8" r="5.5" stroke-dasharray="22 10"/><path d="M8 5.2V8l2 1.2" stroke-linecap="round"/></svg>';
const activeSvg = '<span style="display:block;width:6px;height:6px;border-radius:50%;background:currentColor;box-shadow:0 0 8px currentColor;"></span>';
const doneSvg = '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3.5 8.5 6.5 11.5 12.5 4.8"/></svg>';

let params = Object.assign({}, FORMA.params);
const popS = new FORMA.Spring(1, { stiffness: Number(params.stiffness) || 300, damping: 20 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  popS.stiffness = Number(params.stiffness) || 300;
});

const idle = FORMA.createIdleController(stage, 2800);
let state = 0;
let lastAuto = -1;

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
  }
  popS.impulse(2.2);
}

pill.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); setState(state + 1); });
card.addEventListener('click', () => { idle.markInput(); setState(state + 1); });

setState(0);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const cyc = t % 4.4;
    const step = cyc < 0.9 ? 0 : cyc < 2.55 ? 1 : 2;
    if (step !== lastAuto) {
      lastAuto = step;
      setState(step);
    }
  }
  const sc = popS.step(dt);
  pill.style.transform = 'scale(' + sc.toFixed(4) + ')';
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
<div class="ctm-wrap" id="ctmWrap">
  <div class="ctm-glow"></div>
  <button class="ctm-trig" id="ctmTrig" type="button">
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="2.5" width="12" height="11" rx="2"/><line x1="6" y1="2.5" x2="6" y2="13.5"/><line x1="10" y1="2.5" x2="10" y2="13.5"/></svg>
    <span>Columns</span>
    <span class="ctm-pill mono" id="ctmPill">2/4</span>
    <svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="4 10 8 6 12 10"/></svg>
  </button>
  <div class="ctm-card">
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
.ctm-wrap {
  position: relative;
  width: min(296px, 86vw);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}
.ctm-glow {
  position: absolute;
  top: 40px;
  right: -12px;
  width: 150px;
  height: 160px;
  border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 24%, transparent), transparent 70%);
  filter: blur(26px);
  pointer-events: none;
}
.ctm-trig {
  position: relative;
  z-index: 2;
  height: 36px;
  padding: 0 11px;
  border-radius: 11px;
  border: 1px solid rgba(255, 255, 255, 0.11);
  background: linear-gradient(180deg, #161c29 0%, #0e121c 100%);
  color: #e2e8f0;
  font-size: 12px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.52);
}
.ctm-pill {
  padding: 2px 7px;
  border-radius: 6px;
  background: color-mix(in srgb, var(--accent) 22%, #131e36);
  border: 1px solid color-mix(in srgb, var(--accent) 44%, transparent);
  color: #93c5fd;
  font-size: 10.5px;
  font-weight: 700;
}
.ctm-card {
  position: relative;
  z-index: 2;
  width: 100%;
  padding: 12px 10px 10px;
  border-radius: 16px;
  background: linear-gradient(180deg, #141a26 0%, #0c1018 100%);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 26px 60px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.08);
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.ctm-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 2px 8px 9px;
  margin-bottom: 4px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.07em;
  color: #64748b;
}
.ctm-of { color: #60a5fa; font-weight: 650; }
.ctm-row {
  width: 100%;
  height: 38px;
  padding: 0 8px;
  border-radius: 10px;
  border: 1px solid transparent;
  background: transparent;
  display: flex;
  align-items: center;
  gap: 9px;
  cursor: pointer;
  text-align: left;
  transition: background-color 180ms ease, border-color 180ms ease;
}
.ctm-row:hover,
.ctm-row.is-hi {
  background: rgba(255, 255, 255, 0.05);
  border-color: rgba(255, 255, 255, 0.08);
}
.ctm-grip {
  font-size: 11px;
  letter-spacing: -1px;
  color: #334155;
}
.ctm-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #334155;
  transition: background-color 200ms ease, box-shadow 200ms ease;
}
.ctm-row.on .ctm-dot {
  background: #60a5fa;
  box-shadow: 0 0 8px #60a5fa;
}
.ctm-lbl {
  flex: 1;
  font-size: 12.5px;
  font-weight: 550;
  color: #64748b;
  transition: color 200ms ease;
}
.ctm-row.on .ctm-lbl { color: #f1f5f9; }
.ctm-sw {
  position: relative;
  width: 34px;
  height: 20px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.08);
  transition: background-color 220ms ease, box-shadow 220ms ease, border-color 220ms ease;
}
.ctm-row.on .ctm-sw {
  background: linear-gradient(180deg, #4f8ff7 0%, var(--accent) 100%);
  border-color: rgba(147, 197, 253, 0.45);
  box-shadow: 0 0 14px color-mix(in srgb, var(--accent) 55%, transparent);
}
.ctm-sw i {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.3);
  will-change: transform;
}
`,
    js: `
const rows = Array.from(document.querySelectorAll('.ctm-row'));
const knobs = rows.map((r) => r.querySelector('.ctm-sw i'));
const pill = document.getElementById('ctmPill');
const ofEl = document.getElementById('ctmOf');

let params = Object.assign({}, FORMA.params);
const state = [true, true, false, false];
const springs = state.map((s) => new FORMA.Spring(s ? 1 : 0, { stiffness: Number(params.stiffness) || 340, damping: 24 }));

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  const k = Number(params.stiffness) || 340;
  springs.forEach((s) => (s.stiffness = k));
});

const idle = FORMA.createIdleController(stage, 2800);
let lastAuto = -1;

function sync(hiIdx) {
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
  r.addEventListener('click', (e) => {
    e.stopPropagation();
    idle.markInput();
    state[i] = !state[i];
    sync(i);
  });
});

document.getElementById('ctmWrap').addEventListener('click', () => {
  idle.markInput();
  state[2] = false;
  state[3] = false;
  sync(2);
});

sync(-1);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const cyc = t % 4.6;
    const step = cyc < 0.85 ? 0 : cyc < 2.55 ? 1 : 2;
    if (step !== lastAuto) {
      lastAuto = step;
      if (step === 0) { state[0] = true; state[1] = true; state[2] = false; state[3] = false; }
      else if (step === 1) { state[0] = true; state[1] = true; state[2] = false; state[3] = true; }
      else { state[0] = true; state[1] = true; state[2] = true; state[3] = true; }
      sync(-1);
    }
  }
  knobs.forEach((k, i) => {
    const v = springs[i].step(dt);
    k.style.transform = 'translateX(' + (v * 14).toFixed(2) + 'px)';
  });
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
<div class="nps-card" id="npsCard">
  <div class="nps-head">
    <span class="nps-q">Likelihood to recommend</span>
    <span class="nps-badge mono" id="npsBadge"><i class="nps-b-dot"></i>9 / 10</span>
  </div>
  <div class="nps-strip" id="npsStrip"></div>
  <div class="nps-scale">
    <span>0 · Not at all likely</span>
    <span>10 · Extremely likely</span>
  </div>
</div>
`,
    css: `
.nps-card {
  width: min(468px, 92vw);
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 20px;
  padding: 18px 20px 16px;
  box-shadow: 0 18px 44px rgba(37, 99, 235, 0.08), 0 3px 10px rgba(15, 23, 42, 0.04);
  display: flex;
  flex-direction: column;
  gap: 15px;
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
  font-size: 13px;
  font-weight: 600;
  color: #334155;
}
[data-theme="dark"] .nps-q { color: #e2e8f0; }
.nps-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 26px;
  padding: 0 11px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 10%, #eff6ff);
  border: 1px solid color-mix(in srgb, var(--accent) 22%, transparent);
  color: var(--accent);
  font-size: 11.5px;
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
  padding: 4px 0;
}
.nps-btn {
  width: 33px;
  height: 33px;
  justify-self: center;
  border-radius: 50%;
  border: 1px solid rgba(15, 23, 42, 0.09);
  background: #ffffff;
  color: #475569;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  display: grid;
  place-items: center;
  will-change: transform;
  transition: background-color 180ms ease, color 180ms ease, border-color 180ms ease, box-shadow 180ms ease;
}
[data-theme="dark"] .nps-btn { background: rgba(255, 255, 255, 0.05); border-color: rgba(255, 255, 255, 0.1); color: #cbd5e1; }
.nps-btn.is-near {
  border-color: color-mix(in srgb, var(--accent) 42%, transparent);
  background: color-mix(in srgb, var(--accent) 8%, #ffffff);
  color: var(--accent);
}
.nps-btn.is-hover:not(.is-sel) {
  border-color: color-mix(in srgb, var(--accent) 62%, transparent);
  background: color-mix(in srgb, var(--accent) 12%, #ffffff);
  color: var(--accent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 12%, transparent);
}
[data-theme="dark"] .nps-btn.is-hover:not(.is-sel) {
  background: color-mix(in srgb, var(--accent) 18%, rgba(255, 255, 255, 0.05));
}
.nps-btn.is-sel {
  background: linear-gradient(180deg, #3b82f6 0%, var(--accent) 100%);
  border-color: transparent;
  color: #ffffff;
  box-shadow: 0 6px 18px color-mix(in srgb, var(--accent) 45%, transparent), 0 0 0 4px color-mix(in srgb, var(--accent) 16%, transparent);
}
.nps-scale {
  display: flex;
  justify-content: space-between;
  font-size: 10.5px;
  color: #94a3b8;
}
`,
    js: `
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
let selected = 9;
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
  b.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); hoverIdx = i; setSelected(i); liftS[i].impulse(1.6); });
});
strip.addEventListener('pointerleave', () => { hoverIdx = -1; updateProximity(); });
document.getElementById('npsCard').addEventListener('click', () => {
  idle.markInput();
  setSelected(2);
});

setSelected(9);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const maxLift = Number(params.lift) || 6;

  let focus = hoverIdx >= 0 ? hoverIdx : selected;
  if (idle.idle) {
    if (hoverIdx >= 0) {
      hoverIdx = -1;
      updateProximity();
    }
    const cyc = t % 4.8;
    const step = cyc < 2.55 ? 9 : cyc < 3.85 ? 5 : 2;
    if (step !== lastAuto) {
      lastAuto = step;
      setSelected(step);
    }
    focus = selected;
  }

  btns.forEach((b, i) => {
    const dist = Math.abs(i - focus);
    const pull = dist < 2.1 ? Math.cos((dist / 2.1) * Math.PI * 0.5) : 0;
    liftS[i].set(pull);
    const p = liftS[i].step(dt);
    const y = -p * maxLift * 0.55;
    const sc = 1 + p * 0.16;
    b.style.transform = 'translateY(' + y.toFixed(2) + 'px) scale(' + sc.toFixed(3) + ')';
  });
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
<div class="fmb-wrap">
  <div class="fmb-glow" id="fmbGlow"></div>
  <div class="fmb-bar" id="fmbBar">
    <div class="fmb-lens" id="fmbLens"></div>
    <button class="fmb-btn" data-i="0" type="button" aria-label="Unhappy">
      <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="12.5" stroke="currentColor" stroke-width="1.8"/>
        <circle cx="11.6" cy="13.5" r="1.4" fill="currentColor"/>
        <circle cx="20.4" cy="13.5" r="1.4" fill="currentColor"/>
        <path d="M11 21.4 Q16 17 21 21.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
      </svg>
    </button>
    <button class="fmb-btn active" data-i="1" type="button" aria-label="Neutral">
      <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="12.5" stroke="currentColor" stroke-width="1.8"/>
        <circle cx="11.6" cy="13.5" r="1.4" fill="currentColor"/>
        <circle cx="20.4" cy="13.5" r="1.4" fill="currentColor"/>
        <line x1="11.5" y1="20" x2="20.5" y2="20" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
      </svg>
    </button>
    <button class="fmb-btn" data-i="2" type="button" aria-label="Happy">
      <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="12.5" stroke="currentColor" stroke-width="1.8"/>
        <circle cx="11.6" cy="13.5" r="1.4" fill="currentColor"/>
        <circle cx="20.4" cy="13.5" r="1.4" fill="currentColor"/>
        <path d="M11 18.8 Q16 23.6 21 18.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
      </svg>
    </button>
  </div>
</div>
`,
    css: `
.fmb-wrap {
  position: relative;
  display: grid;
  place-items: center;
}
.fmb-glow {
  position: absolute;
  width: 136px;
  height: 136px;
  border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 34%, rgba(56, 189, 248, 0.25)), transparent 68%);
  filter: blur(22px);
  pointer-events: none;
  will-change: transform;
}
.fmb-bar {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(3, 92px);
  padding: 8px;
  border-radius: 999px;
  background: linear-gradient(180deg, #131823 0%, #0b0f17 100%);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 26px 64px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.09);
}
.fmb-lens {
  position: absolute;
  top: 8px;
  left: 14px;
  width: 80px;
  height: 64px;
  border-radius: 999px;
  background: radial-gradient(circle at 50% 34%, color-mix(in srgb, var(--accent) 26%, #0f2942) 0%, color-mix(in srgb, var(--accent) 12%, #0a1526) 100%);
  border: 1.5px solid color-mix(in srgb, var(--accent) 52%, #38bdf8);
  box-shadow: 0 4px 22px color-mix(in srgb, var(--accent) 36%, transparent), inset 0 1px 0 rgba(186, 230, 253, 0.36);
  pointer-events: none;
  will-change: transform;
}
.fmb-btn {
  position: relative;
  z-index: 1;
  width: 92px;
  height: 64px;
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
.fmb-btn.active {
  color: #e0f2fe;
  filter: drop-shadow(0 0 8px color-mix(in srgb, var(--accent) 65%, transparent));
}
`,
    js: `
const bar = document.getElementById('fmbBar');
const lens = document.getElementById('fmbLens');
const glow = document.getElementById('fmbGlow');
const btns = Array.from(document.querySelectorAll('.fmb-btn'));

let params = Object.assign({}, FORMA.params);
const xS = new FORMA.Spring(92, { stiffness: Number(params.stiffness) || 260, damping: 22 });
const scS = btns.map((_, i) => new FORMA.Spring(i === 1 ? 1.08 : 0.94, { stiffness: 320, damping: 20 }));

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  xS.stiffness = Number(params.stiffness) || 260;
});

const idle = FORMA.createIdleController(stage, 2800);
let sel = 1;
let lastAuto = -1;

function pick(idx) {
  sel = ((idx % 3) + 3) % 3;
  xS.set(sel * 92);
  btns.forEach((b, i) => {
    b.classList.toggle('active', i === sel);
    scS[i].set(i === sel ? 1.1 : 0.94);
    if (i === sel) scS[i].impulse(1.8);
  });
}

btns.forEach((b) => {
  b.addEventListener('click', (e) => {
    e.stopPropagation();
    idle.markInput();
    pick(Number(b.dataset.i));
  });
});

bar.addEventListener('click', () => {
  idle.markInput();
  pick(0);
});

pick(1);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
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
  const stretch = 1 + FORMA.clamp(vel / 1600, 0, 0.22);
  lens.style.transform = 'translateX(' + x.toFixed(2) + 'px) scaleX(' + stretch.toFixed(3) + ')';
  glow.style.transform = 'translateX(' + (x - 92).toFixed(1) + 'px)';
  btns.forEach((b, i) => {
    const s = scS[i].step(dt);
    b.style.transform = 'scale(' + s.toFixed(3) + ')';
  });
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
<div class="scp-card" id="scpCard">
  <button class="scp-head" id="scpHead" type="button">
    <span class="scp-pie-wrap">
      <svg width="24" height="24" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" fill="color-mix(in srgb, var(--accent) 14%, #eff6ff)"/>
        <circle id="scpPie" cx="12" cy="12" r="5" fill="none" stroke="var(--accent)" stroke-width="10" transform="rotate(-90 12 12)"/>
        <path id="scpPieChk" d="M8.5 12.2l2.3 2.3 4.8-5" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>
      </svg>
    </span>
    <span class="scp-title">Setup Guide</span>
    <span class="scp-cnt mono" id="scpCnt">2/4</span>
    <svg class="scp-chev" id="scpChev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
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
.scp-card {
  width: min(392px, 90vw);
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.07);
  border-radius: 20px;
  padding: 6px 10px;
  box-shadow: 0 10px 26px rgba(15, 23, 42, 0.06), 0 2px 6px rgba(15, 23, 42, 0.03);
}
[data-theme="dark"] .scp-card {
  background: #141821;
  border-color: rgba(255, 255, 255, 0.1);
  box-shadow: 0 22px 52px rgba(0, 0, 0, 0.56);
}
.scp-head {
  width: 100%;
  height: 44px;
  padding: 0 6px;
  border: 0;
  background: transparent;
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}
.scp-pie-wrap {
  width: 24px;
  height: 24px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}
.scp-title {
  font-size: 13.5px;
  font-weight: 650;
  color: #0f172a;
  margin-right: auto;
  letter-spacing: -0.01em;
}
[data-theme="dark"] .scp-title { color: #f8fafc; }
.scp-cnt {
  padding: 3px 9px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 11%, #eff6ff);
  color: var(--accent);
  font-size: 11px;
  font-weight: 700;
}
[data-theme="dark"] .scp-cnt { background: color-mix(in srgb, var(--accent) 22%, #0f172a); color: #93c5fd; }
.scp-chev { color: #64748b; will-change: transform; }
.scp-drawer {
  overflow: hidden;
  height: 0;
  opacity: 0;
  will-change: height, opacity;
}
.scp-list {
  display: flex;
  flex-direction: column;
  padding: 6px 2px 8px;
  border-top: 1px solid rgba(15, 23, 42, 0.06);
  margin-top: 4px;
}
[data-theme="dark"] .scp-list { border-top-color: rgba(255, 255, 255, 0.07); }
.scp-row {
  width: 100%;
  height: 38px;
  padding: 0 6px;
  border-radius: 10px;
  border: 0;
  background: transparent;
  display: flex;
  align-items: center;
  gap: 11px;
  cursor: pointer;
  text-align: left;
  transition: background-color 180ms ease;
}
.scp-row:hover { background: rgba(37, 99, 235, 0.04); }
.scp-ck {
  width: 19px;
  height: 19px;
  border-radius: 50%;
  flex-shrink: 0;
  border: 1.5px solid #cbd5e1;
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
  font-size: 12.5px;
  font-weight: 550;
  color: #475569;
  transition: color 200ms ease;
}
.scp-row.done .scp-lbl { color: #0f172a; }
[data-theme="dark"] .scp-lbl { color: #94a3b8; }
[data-theme="dark"] .scp-row.done .scp-lbl { color: #f1f5f9; }
.scp-tag {
  padding: 2px 8px;
  border-radius: 7px;
  font-size: 10.5px;
  font-weight: 600;
  background: color-mix(in srgb, var(--accent) 8%, #eff6ff);
  color: var(--accent);
}
.scp-row.done .scp-tag {
  background: color-mix(in srgb, var(--accent) 10%, #f1f5f9);
  color: #60a5fa;
}
`,
    js: `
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

head.addEventListener('click', (e) => {
  e.stopPropagation();
  idle.markInput();
  open = !open;
  openS.set(open ? 1 : 0);
});

rows.forEach((r, i) => {
  r.addEventListener('click', (e) => {
    e.stopPropagation();
    idle.markInput();
    done[i] = !done[i];
    sync();
  });
});

document.getElementById('scpCard').addEventListener('click', () => {
  idle.markInput();
  open = true;
  openS.set(1);
  done[2] = true;
  done[3] = true;
  sync();
});

sync();

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const cyc = t % 5.4;
    const step = cyc < 1.25 ? 0 : cyc < 2.2 ? 1 : cyc < 3.65 ? 2 : 3;
    if (step !== lastAuto) {
      lastAuto = step;
      if (step === 0) {
        open = false; openS.set(0);
        done[2] = false; done[3] = false; sync();
      } else if (step === 1) {
        open = true; openS.set(1);
        done[2] = false; done[3] = false; sync();
      } else if (step === 2) {
        open = true; openS.set(1);
        done[2] = true; done[3] = false; sync();
      } else {
        open = true; openS.set(1);
        done[2] = true; done[3] = true; sync();
      }
    }
  }
  const v = FORMA.clamp(openS.step(dt), 0, 1.04);
  const fullH = (list.offsetHeight || 168) + 6;
  drawer.style.height = Math.max(0, v * fullH).toFixed(1) + 'px';
  drawer.style.opacity = FORMA.clamp(v * 1.28, 0, 1).toFixed(3);
  chev.style.transform = 'rotate(' + (v * 180).toFixed(1) + 'deg)';
  const p = FORMA.clamp(pieS.step(dt), 0, 1);
  pie.style.strokeDashoffset = (C * (1 - p)).toFixed(2);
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
<div class="rcc-wrap" id="rccWrap">
  <div class="rcc-halo" id="rccHalo"></div>
  <div class="rcc-card" id="rccCard">
    <div class="rcc-head">
      <span class="rcc-kicker mono">REFERRAL LINK</span>
      <span class="rcc-reward"><i class="rcc-dot"></i>+1 Month</span>
    </div>
    <div class="rcc-well">
      <span class="rcc-link-ic">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
      </span>
      <span class="rcc-url mono">forma.design/r/vane</span>
      <button class="rcc-btn" id="rccBtn" type="button">
        <span class="rcc-btn-ic" id="rccBtnIc">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
        </span>
        <span id="rccBtnLbl">Copy Link</span>
      </button>
    </div>
  </div>
</div>
`,
    css: `
.rcc-wrap {
  position: relative;
  display: grid;
  place-items: center;
}
.rcc-halo {
  position: absolute;
  inset: -14px;
  border-radius: 30px;
  background: radial-gradient(ellipse at 50% 55%, color-mix(in srgb, var(--accent) 22%, transparent), transparent 72%);
  filter: blur(22px);
  opacity: 0;
  pointer-events: none;
  will-change: opacity, transform;
}
.rcc-card {
  position: relative;
  z-index: 1;
  width: min(440px, 90vw);
  padding: 16px 18px 18px;
  border-radius: 20px;
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow: 0 18px 44px rgba(37, 99, 235, 0.09), 0 3px 10px rgba(15, 23, 42, 0.04);
  display: flex;
  flex-direction: column;
  gap: 13px;
  cursor: pointer;
  transition: border-color 260ms ease, box-shadow 260ms ease;
}
.rcc-card.is-copied {
  border-color: color-mix(in srgb, var(--accent) 24%, rgba(15, 23, 42, 0.08));
  box-shadow: 0 20px 48px color-mix(in srgb, var(--accent) 16%, transparent), 0 3px 10px rgba(15, 23, 42, 0.04);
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
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #94a3b8;
}
.rcc-reward {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 24px;
  padding: 0 10px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 10%, #eff6ff);
  color: var(--accent);
  font-size: 11px;
  font-weight: 650;
}
.rcc-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--accent);
}
.rcc-well {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 52px;
  padding: 5px 5px 5px 14px;
  border-radius: 14px;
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
  font-size: 13px;
  font-weight: 550;
  color: #1e293b;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
[data-theme="dark"] .rcc-url { color: #e2e8f0; }
.rcc-btn {
  height: 40px;
  min-width: 112px;
  padding: 0 16px;
  border-radius: 11px;
  border: 0;
  background: linear-gradient(180deg, #3b82f6 0%, var(--accent) 100%);
  color: #ffffff;
  font-size: 12.5px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  cursor: pointer;
  white-space: nowrap;
  box-shadow: 0 6px 18px color-mix(in srgb, var(--accent) 36%, transparent);
  will-change: transform;
}
.rcc-btn-ic { display: grid; place-items: center; }
.rcc-btn.is-copied .rcc-btn-ic { order: 2; }
`,
    js: `
const card = document.getElementById('rccCard');
const halo = document.getElementById('rccHalo');
const btn = document.getElementById('rccBtn');
const btnIc = document.getElementById('rccBtnIc');
const btnLbl = document.getElementById('rccBtnLbl');

const copySvg = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
const checkSvg = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';

let params = Object.assign({}, FORMA.params);
const btnS = new FORMA.Spring(1, { stiffness: Number(params.stiffness) || 340, damping: 19 });
const haloS = new FORMA.Spring(0, { stiffness: 180, damping: 24 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  btnS.stiffness = Number(params.stiffness) || 340;
});

const idle = FORMA.createIdleController(stage, 2800);
let copied = false;
let lastPhase = -1;

function setCopied(val) {
  copied = val;
  card.classList.toggle('is-copied', copied);
  btn.classList.toggle('is-copied', copied);
  btnIc.innerHTML = copied ? checkSvg : copySvg;
  btnLbl.textContent = copied ? 'Copied' : 'Copy Link';
  haloS.set(copied ? 1 : 0);
  if (copied) btnS.impulse(2.4);
}

btn.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); setCopied(!copied); });
card.addEventListener('click', () => { idle.markInput(); setCopied(!copied); });

setCopied(false);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const cyc = t % 5.2;
    const phase = cyc < 1.35 ? 0 : cyc < 4.55 ? 1 : 0;
    if (phase !== lastPhase) {
      lastPhase = phase;
      setCopied(phase === 1);
    }
  }
  const sc = btnS.step(dt);
  btn.style.transform = 'scale(' + sc.toFixed(4) + ')';
  const hv = FORMA.clamp(haloS.step(dt), 0, 1);
  const pulse = 1 + 0.04 * Math.sin(t * 3.4);
  halo.style.opacity = (hv * (0.75 + 0.2 * Math.sin(t * 3.4))).toFixed(3);
  halo.style.transform = 'scale(' + (0.94 + 0.06 * hv * pulse).toFixed(3) + ')';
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
    summaryEn: 'Dark obsidian early-access rank card with 3-drum vertical mechanical odometer (#310 -> #084), boost delta pill and glowing progress rail.',
    tags: ['暗黑质感', '暗色模式', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'stiffness', labelZh: '滚轮弹力', labelEn: 'Drum Spring', type: 'range', defaultValue: 130, min: 60, max: 260, step: 10 },
      { key: 'accent', labelZh: '跃升高亮', labelEn: 'Boost Accent', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<div class="wlp-wrap">
  <div class="wlp-glow" id="wlpGlow"></div>
  <div class="wlp-card" id="wlpCard">
    <div class="wlp-top">
      <div class="wlp-left">
        <div class="wlp-eyebrow"><i class="wlp-dot"></i><span class="mono">EARLY ACCESS</span></div>
        <div class="wlp-sub mono">QUEUE RANK</div>
        <div class="wlp-delta mono" id="wlpDelta">↑ 142</div>
      </div>
      <div class="wlp-odo">
        <span class="wlp-hash mono">#</span>
        <div class="wlp-drum"><div class="wlp-strip mono" id="drum0"></div></div>
        <div class="wlp-drum"><div class="wlp-strip mono" id="drum1"></div></div>
        <div class="wlp-drum"><div class="wlp-strip mono" id="drum2"></div></div>
      </div>
      <button class="wlp-boost" id="wlpBoost" type="button" aria-label="Boost waitlist rank">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 11 12 6 7 11"/><polyline points="17 17 12 12 7 17"/></svg>
      </button>
    </div>
    <div class="wlp-track">
      <div class="wlp-fill" id="wlpFill"><span class="wlp-spark"></span></div>
    </div>
  </div>
</div>
`,
    css: `
.wlp-wrap {
  position: relative;
  display: grid;
  place-items: center;
}
.wlp-glow {
  position: absolute;
  bottom: -14px;
  width: 240px;
  height: 90px;
  border-radius: 999px;
  background: radial-gradient(ellipse, color-mix(in srgb, var(--accent) 34%, transparent), transparent 70%);
  filter: blur(24px);
  pointer-events: none;
  will-change: transform;
}
.wlp-card {
  position: relative;
  z-index: 1;
  width: min(378px, 90vw);
  padding: 16px 18px 15px;
  border-radius: 18px;
  background: linear-gradient(180deg, #151b28 0%, #0c1018 100%);
  border: 1px solid rgba(255, 255, 255, 0.11);
  box-shadow: 0 26px 62px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.1);
  display: flex;
  flex-direction: column;
  gap: 13px;
  cursor: pointer;
}
.wlp-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.wlp-left {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.wlp-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #94a3b8;
}
.wlp-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #60a5fa;
  box-shadow: 0 0 8px #60a5fa;
}
.wlp-sub {
  font-size: 8.5px;
  letter-spacing: 0.08em;
  color: #475569;
}
.wlp-delta {
  width: fit-content;
  margin-top: 2px;
  padding: 2px 8px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 20%, #111b33);
  border: 1px solid color-mix(in srgb, var(--accent) 44%, transparent);
  color: #93c5fd;
  font-size: 10px;
  font-weight: 700;
}
.wlp-odo {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 8px 14px;
  border-radius: 12px;
  background: rgba(0, 0, 0, 0.34);
  border: 1px solid rgba(255, 255, 255, 0.07);
  box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.5);
}
.wlp-hash {
  font-size: 19px;
  font-weight: 650;
  color: #60a5fa;
  margin-right: 2px;
}
.wlp-drum {
  width: 19px;
  height: 30px;
  overflow: hidden;
  -webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 22%, #000 78%, transparent 100%);
  mask-image: linear-gradient(180deg, transparent 0%, #000 22%, #000 78%, transparent 100%);
}
.wlp-strip {
  display: flex;
  flex-direction: column;
  align-items: center;
  will-change: transform;
}
.wlp-strip span {
  height: 30px;
  line-height: 30px;
  font-size: 24px;
  font-weight: 700;
  color: #f8fafc;
}
.wlp-boost {
  width: 38px;
  height: 38px;
  border-radius: 11px;
  border: 1px solid color-mix(in srgb, var(--accent) 46%, transparent);
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 28%, #18233a) 0%, #111829 100%);
  color: #93c5fd;
  display: grid;
  place-items: center;
  cursor: pointer;
  box-shadow: 0 4px 16px color-mix(in srgb, var(--accent) 28%, transparent);
  transition: transform 140ms ease, background-color 180ms ease;
}
.wlp-boost:active { transform: scale(0.92); }
.wlp-track {
  position: relative;
  height: 4px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
}
.wlp-fill {
  position: relative;
  height: 100%;
  width: 34%;
  border-radius: 999px;
  background: linear-gradient(90deg, #1d4ed8 0%, var(--accent) 55%, #7dd3fc 100%);
  box-shadow: 0 0 12px color-mix(in srgb, var(--accent) 55%, transparent);
  will-change: width;
}
.wlp-spark {
  position: absolute;
  right: -3px;
  top: 50%;
  width: 8px;
  height: 8px;
  margin-top: -4px;
  border-radius: 50%;
  background: #e0f2fe;
  box-shadow: 0 0 10px #7dd3fc, 0 0 18px var(--accent);
}
`,
    js: `
const strips = [0, 1, 2].map((i) => {
  const el = document.getElementById('drum' + i);
  let html = '';
  for (let d = 0; d <= 9; d++) html += '<span>' + d + '</span>';
  el.innerHTML = html;
  return el;
});
const deltaEl = document.getElementById('wlpDelta');
const fillEl = document.getElementById('wlpFill');
const glow = document.getElementById('wlpGlow');
const boostBtn = document.getElementById('wlpBoost');
const card = document.getElementById('wlpCard');

let params = Object.assign({}, FORMA.params);
const k0 = Number(params.stiffness) || 130;
const dS = [
  new FORMA.Spring(3, { stiffness: k0, damping: 20 }),
  new FORMA.Spring(1, { stiffness: k0 * 0.9, damping: 19 }),
  new FORMA.Spring(0, { stiffness: k0 * 0.82, damping: 18 }),
];
const barS = new FORMA.Spring(0.32, { stiffness: 140, damping: 22 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  const k = Number(params.stiffness) || 130;
  dS[0].stiffness = k;
  dS[1].stiffness = k * 0.9;
  dS[2].stiffness = k * 0.82;
});

const idle = FORMA.createIdleController(stage, 2800);
const ranks = [
  { num: 310, delta: '↑ 142', bar: 0.34 },
  { num: 84, delta: '↑ 328', bar: 0.82 },
  { num: 100, delta: '↑ 312', bar: 0.78 },
  { num: 390, delta: '↑ 22', bar: 0.16 },
];
let curIdx = 0;
let lastAuto = -1;

function setRankIdx(idx) {
  curIdx = ((idx % ranks.length) + ranks.length) % ranks.length;
  const r = ranks[curIdx];
  const str = String(r.num).padStart(3, '0');
  dS[0].set(Number(str[0]));
  dS[1].set(Number(str[1]));
  dS[2].set(Number(str[2]));
  barS.set(r.bar);
  deltaEl.textContent = r.delta;
}

boostBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  idle.markInput();
  setRankIdx(curIdx + 1);
});
card.addEventListener('click', () => {
  idle.markInput();
  setRankIdx(3);
});

setRankIdx(0);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const cyc = t % 4.8;
    const step = cyc < 0.85 ? 0 : cyc < 2.65 ? 1 : cyc < 3.7 ? 2 : 3;
    if (step !== lastAuto) {
      lastAuto = step;
      setRankIdx(step);
    }
  }
  dS.forEach((s, i) => {
    const v = FORMA.clamp(s.step(dt), 0, 9);
    strips[i].style.transform = 'translateY(' + (-v * 30).toFixed(2) + 'px)';
  });
  const bv = FORMA.clamp(barS.step(dt), 0.08, 0.96);
  fillEl.style.width = (bv * 100).toFixed(2) + '%';
  glow.style.transform = 'translateX(' + ((bv - 0.5) * 140).toFixed(1) + 'px)';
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
<div class="tdb-pill" id="tdbPill">
  <div class="tdb-dial">
    <svg width="42" height="42" viewBox="0 0 42 42">
      <circle cx="21" cy="21" r="16.5" fill="none" stroke="rgba(37, 99, 235, 0.14)" stroke-width="3.2"/>
      <circle id="tdbArc" cx="21" cy="21" r="16.5" fill="none" stroke="var(--accent)" stroke-width="3.2" stroke-linecap="round" transform="rotate(-90 21 21)"/>
    </svg>
    <span class="tdb-num mono" id="tdbNum">11d</span>
  </div>
  <div class="tdb-copy" id="tdbCopy">
    <b id="tdbDays">11 days</b><span>left in Pro</span>
  </div>
  <button class="tdb-btn" id="tdbBtn" type="button">
    <span class="tdb-sheen" id="tdbSheen"></span>
    <span class="tdb-btn-lbl" id="tdbBtnLbl">Upgrade</span>
    <span class="tdb-arrow" id="tdbArrow">→</span>
  </button>
</div>
`,
    css: `
.tdb-pill {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  height: 62px;
  padding: 0 11px 0 11px;
  border-radius: 999px;
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow: 0 18px 44px rgba(37, 99, 235, 0.09), 0 3px 10px rgba(15, 23, 42, 0.04);
}
[data-theme="dark"] .tdb-pill {
  background: #141821;
  border-color: rgba(255, 255, 255, 0.1);
  box-shadow: 0 22px 52px rgba(0, 0, 0, 0.56);
}
.tdb-dial {
  position: relative;
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}
.tdb-num {
  position: absolute;
  font-size: 11px;
  font-weight: 700;
  color: #0f172a;
}
[data-theme="dark"] .tdb-num { color: #f8fafc; }
.tdb-copy {
  display: inline-flex;
  align-items: baseline;
  gap: 5px;
  font-size: 13.5px;
  padding-right: 12px;
  white-space: nowrap;
}
.tdb-copy b {
  font-weight: 650;
  color: #0f172a;
  letter-spacing: -0.01em;
}
.tdb-copy span {
  font-weight: 450;
  color: #64748b;
}
[data-theme="dark"] .tdb-copy b { color: #f8fafc; }
[data-theme="dark"] .tdb-copy span { color: #94a3b8; }
.tdb-btn {
  position: relative;
  overflow: hidden;
  height: 40px;
  padding: 0 18px;
  border-radius: 999px;
  border: 0;
  background: linear-gradient(180deg, #1e293b 0%, #0f172a 100%);
  color: #ffffff;
  font-size: 13px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  white-space: nowrap;
  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.22);
  transition: transform 140ms ease, background 220ms ease;
}
.tdb-btn:active { transform: scale(0.95); }
.tdb-btn.is-pro {
  background: linear-gradient(180deg, #3b82f6 0%, var(--accent) 100%);
  box-shadow: 0 8px 22px color-mix(in srgb, var(--accent) 38%, transparent);
}
.tdb-sheen {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 44px;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.22), transparent);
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
const arc = document.getElementById('tdbArc');
const numEl = document.getElementById('tdbNum');
const daysEl = document.getElementById('tdbDays');
const copyEl = document.getElementById('tdbCopy');
const btn = document.getElementById('tdbBtn');
const btnLbl = document.getElementById('tdbBtnLbl');
const arrow = document.getElementById('tdbArrow');
const sheen = document.getElementById('tdbSheen');

const C = 2 * Math.PI * 16.5;
arc.style.strokeDasharray = C.toFixed(2);

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

let upgraded = false;
let ratio = 11 / 14;

function toggleUpgrade() {
  upgraded = !upgraded;
  btn.classList.toggle('is-pro', upgraded);
  btnLbl.textContent = upgraded ? 'Pro Active' : 'Upgrade';
  arrow.textContent = upgraded ? '✓' : '→';
  if (upgraded) {
    copyEl.innerHTML = '<b>Pro Annual</b><span>active</span>';
    numEl.textContent = 'Pro';
  } else {
    copyEl.innerHTML = '<b id="tdbDays">11 days</b><span>left in Pro</span>';
  }
}

btn.addEventListener('click', (e) => { e.stopPropagation(); toggleUpgrade(); });
document.getElementById('tdbPill').addEventListener('click', () => { toggleUpgrade(); });

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const total = Number(params.totalDays) || 14;

  if (!upgraded) {
    const wave = 0.5 + 0.5 * Math.cos(t * 1.15);
    const liveRatio = FORMA.lerp(0.62, 0.82, wave);
    ratio = FORMA.lerp(ratio, liveRatio, Math.min(1, dt * 8));
    const days = Math.max(1, Math.round((11 / 14) * total));
    numEl.textContent = days + 'd';
    const dNode = document.getElementById('tdbDays');
    if (dNode) dNode.textContent = days + (days === 1 ? ' day' : ' days');
    arc.style.strokeDashoffset = (C * (1 - ratio)).toFixed(2);
  } else {
    arc.style.strokeDashoffset = '0';
  }

  const arrowX = upgraded ? 0 : Math.max(0, Math.sin(t * 2.8)) * 3.2;
  arrow.style.transform = 'translateX(' + arrowX.toFixed(2) + 'px)';
  const sx = ((t * 0.55) % 1.6) * 180 - 60;
  sheen.style.transform = 'translateX(' + sx.toFixed(1) + 'px) skewX(-20deg)';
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
    summaryZh: '暗黑玻璃胶囊内置呼吸蓝宝石未读光点，丝滑横向伸展浮现 Read → 快捷阅读芯片。',
    summaryEn: 'Dark obsidian release pill with glowing sapphire unread dot smoothly expanding a horizontal Read -> action chip.',
    tags: ['暗黑质感', '暗色模式', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'stiffness', labelZh: '展开弹力', labelEn: 'Unfold Spring', type: 'range', defaultValue: 260, min: 140, max: 460, step: 20 },
      { key: 'accent', labelZh: '未读蓝宝石色', labelEn: 'Dot Accent', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
<div class="cdp-wrap">
  <div class="cdp-glow" id="cdpGlow"></div>
  <button class="cdp-pill" id="cdpPill" type="button">
    <span class="cdp-dot-wrap">
      <span class="cdp-ring" id="cdpRing"></span>
      <span class="cdp-dot"></span>
    </span>
    <span class="cdp-new">New</span>
    <span class="cdp-sep">·</span>
    <span class="cdp-ver">v2.5 Optics</span>
    <span class="cdp-cta-wrap" id="cdpCtaWrap">
      <span class="cdp-cta">
        <span>Read</span>
        <span class="cdp-arr" id="cdpArr">→</span>
      </span>
    </span>
  </button>
</div>
`,
    css: `
.cdp-wrap {
  position: relative;
  display: grid;
  place-items: center;
}
.cdp-glow {
  position: absolute;
  width: 280px;
  height: 124px;
  border-radius: 999px;
  background: radial-gradient(ellipse, color-mix(in srgb, var(--accent) 44%, transparent), transparent 68%);
  filter: blur(26px);
  pointer-events: none;
  will-change: opacity, transform;
}
.cdp-pill {
  position: relative;
  z-index: 1;
  height: 50px;
  padding: 0 18px 0 18px;
  border-radius: 999px;
  background: linear-gradient(180deg, #161c2a 0%, #0d111a 100%);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.68), inset 0 1px 0 rgba(255, 255, 255, 0.12);
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  white-space: nowrap;
  transition: border-color 240ms ease;
}
.cdp-pill.is-open {
  border-color: color-mix(in srgb, var(--accent) 46%, rgba(255, 255, 255, 0.12));
  padding-right: 9px;
}
.cdp-dot-wrap {
  position: relative;
  width: 14px;
  height: 14px;
  margin-right: 10px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}
.cdp-ring {
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--accent) 45%, transparent);
  filter: blur(3px);
  will-change: transform, opacity;
}
.cdp-dot {
  position: relative;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #7dd3fc;
  box-shadow: 0 0 10px #60a5fa, 0 0 18px var(--accent);
}
.cdp-new {
  font-size: 13.5px;
  font-weight: 650;
  color: #60a5fa;
  letter-spacing: -0.01em;
}
.cdp-sep {
  margin: 0 7px;
  color: #475569;
  font-weight: 700;
}
.cdp-ver {
  font-size: 13.5px;
  font-weight: 600;
  color: #f1f5f9;
  letter-spacing: -0.01em;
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
.cdp-cta {
  height: 32px;
  padding: 0 13px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 22%, #131e36);
  border: 1px solid color-mix(in srgb, var(--accent) 46%, transparent);
  color: #93c5fd;
  font-size: 12px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.cdp-arr { display: inline-block; will-change: transform; }
`,
    js: `
const pill = document.getElementById('cdpPill');
const glow = document.getElementById('cdpGlow');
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

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const cyc = t % 4.8;
    const phase = cyc >= 1.25 && cyc < 3.15 ? 1 : 0;
    if (phase !== lastAuto) {
      lastAuto = phase;
      setOpen(phase === 1);
    }
  }
  const v = FORMA.clamp(openS.step(dt), 0, 1.04);
  const vc = FORMA.clamp(v, 0, 1);

  ctaWrap.style.width = (Math.max(0, v) * 84).toFixed(1) + 'px';
  ctaWrap.style.marginLeft = (vc * 14).toFixed(1) + 'px';
  ctaWrap.style.opacity = FORMA.clamp((vc - 0.25) * 1.5, 0, 1).toFixed(3);
  arr.style.transform = 'translateX(' + (Math.sin(t * 4) * 1.8 * vc).toFixed(2) + 'px)';

  glow.style.opacity = (0.55 + 0.45 * vc).toFixed(3);
  glow.style.transform = 'scale(' + (0.85 + 0.3 * vc).toFixed(3) + ')';

  const pulse = (t * 0.85) % 1;
  ring.style.transform = 'scale(' + (0.85 + pulse * 0.95).toFixed(3) + ')';
  ring.style.opacity = ((1 - pulse) * 0.7).toFixed(3);
});
`,
  },
];

