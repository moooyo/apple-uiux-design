import type { ComponentItem } from '../../engine/types';

export const MOTION_GROUP_13: ComponentItem[] = [
  // 317. motion-share-access-pill
  {
    slug: 'motion-share-access-pill',
    section: 'motion',
    group: 'collab-saas',
    titleZh: '权限链接公开切换条',
    titleEn: 'Share Access Permission Pill',
    summaryZh: 'Private / Team / Public 弹簧滑块与一键复制链接确认动效协同联动。',
    summaryEn: 'Spring-sliding Private / Team / Public permission pill paired with instant Copy Link confirmation.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 320, min: 160, max: 520, step: 20 },
      { key: 'accent', labelZh: '主题高亮色', labelEn: 'Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="share-card" id="card">
  <div class="share-top">
    <div class="doc-meta">
      <span class="led" id="led"></span>
      <span class="doc-title">Q4_Roadmap_Spec.fig</span>
    </div>
    <span class="scope-tag mono" id="scopeTag">PRIVATE</span>
  </div>
  <div class="seg-row">
    <div class="seg-track" id="track">
      <div class="seg-thumb" id="thumb"></div>
      <button class="seg-btn active" data-i="0" type="button">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>
        <span>Private</span>
      </button>
      <button class="seg-btn" data-i="1" type="button">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        <span>Team</span>
      </button>
      <button class="seg-btn" data-i="2" type="button">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
        <span>Public</span>
      </button>
    </div>
    <button class="copy-btn" id="copyBtn" type="button">
      <span class="copy-ic" id="copyIc">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
      </span>
      <span class="copy-lbl" id="copyLbl">Copy Link</span>
    </button>
  </div>
  <div class="url-row">
    <span class="url-text mono" id="urlText">forma.app/doc/q4-spec?scope=private</span>
    <span class="hint-text" id="hintText">Only invited editors</span>
  </div>
</div>
`,
    css: `
.share-card {
  width: 444px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 16px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  gap: 13px;
}
[data-theme="dark"] .share-card { box-shadow: 0 20px 48px rgba(0, 0, 0, 0.52); }
.share-top { display: flex; align-items: center; justify-content: space-between; }
.doc-meta { display: flex; align-items: center; gap: 8px; }
.led {
  width: 8px; height: 8px; border-radius: 50%;
  background: #64748b;
  transition: background-color 220ms ease, box-shadow 220ms ease;
}
.doc-title { font-size: 13px; font-weight: 600; color: var(--ink); letter-spacing: -0.01em; }
.scope-tag {
  font-size: 10px; font-weight: 600; letter-spacing: 0.06em;
  padding: 3px 8px; border-radius: 999px;
  background: var(--card-surface); color: var(--ink-2);
  border: 1px solid var(--line);
}
.seg-row { display: flex; align-items: center; gap: 10px; }
.seg-track {
  position: relative;
  flex: 1;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  background: var(--card-surface);
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 3px;
}
.seg-thumb {
  position: absolute;
  top: 3px; left: 3px;
  width: calc((100% - 6px) / 3);
  height: calc(100% - 6px);
  border-radius: 9px;
  background: var(--card-bg);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1), 0 0 0 1px var(--line);
  pointer-events: none;
  will-change: transform;
}
[data-theme="dark"] .seg-thumb { background: #26262a; box-shadow: 0 2px 10px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255,255,255,0.12); }
.seg-btn {
  position: relative; z-index: 1;
  border: 0; background: transparent; cursor: pointer;
  display: flex; align-items: center; justify-content: center; gap: 5px;
  height: 34px; border-radius: 9px;
  font-size: 12px; font-weight: 500; color: var(--ink-2);
  transition: color 180ms ease;
}
.seg-btn.active { color: var(--ink); font-weight: 600; }
.copy-btn {
  border: 0; cursor: pointer;
  height: 42px; padding: 0 14px; border-radius: 12px;
  background: var(--accent); color: #fff;
  display: flex; align-items: center; gap: 6px;
  font-size: 12px; font-weight: 600; white-space: nowrap;
  box-shadow: 0 4px 14px color-mix(in srgb, var(--accent) 34%, transparent);
  transition: transform 140ms ease, background-color 220ms ease;
}
.copy-btn:active { transform: scale(0.96); }
.copy-btn.copied { background: var(--apple-green); box-shadow: 0 4px 14px rgba(52,199,89,0.34); }
.copy-ic { display: grid; place-items: center; }
.url-row {
  display: flex; align-items: center; justify-content: space-between;
  padding: 8px 11px; border-radius: 10px;
  background: var(--card-surface); border: 1px solid var(--line);
}
.url-text { font-size: 11px; color: var(--ink-2); }
.hint-text { font-size: 11px; color: var(--ink-3); }
`,
    js: `
const modes = [
  { tag: 'PRIVATE', color: '#64748b', url: 'forma.app/doc/q4-spec?scope=private', hint: 'Only invited editors' },
  { tag: 'TEAM', color: '#0284c7', url: 'forma.app/doc/q4-spec?scope=team', hint: 'Anyone in Acme Corp' },
  { tag: 'PUBLIC', color: '#10b981', url: 'forma.app/doc/q4-spec?scope=public', hint: 'Anyone with the link' },
];
const btns = Array.from(document.querySelectorAll('.seg-btn'));
const thumb = document.getElementById('thumb');
const led = document.getElementById('led');
const scopeTag = document.getElementById('scopeTag');
const urlText = document.getElementById('urlText');
const hintText = document.getElementById('hintText');
const copyBtn = document.getElementById('copyBtn');
const copyIc = document.getElementById('copyIc');
const copyLbl = document.getElementById('copyLbl');

let params = Object.assign({}, FORMA.params);
const thumbS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 320, damping: 24 });
const copyScaleS = new FORMA.Spring(1, { stiffness: 380, damping: 20 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  thumbS.stiffness = Number(params.stiffness) || 320;
});

const idle = FORMA.createIdleController(stage, 2600);
let activeIdx = 0;
let copiedTimer = 0;
let lastCycleStep = -1;

const linkSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>';
const checkSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>';

function setMode(i) {
  activeIdx = ((i % 3) + 3) % 3;
  thumbS.set(activeIdx);
  btns.forEach((b, idx) => b.classList.toggle('active', idx === activeIdx));
  const m = modes[activeIdx];
  const accentCol = activeIdx === 1 ? (params.accent || m.color) : m.color;
  led.style.background = accentCol;
  led.style.boxShadow = '0 0 10px ' + accentCol;
  scopeTag.textContent = m.tag;
  urlText.textContent = m.url;
  hintText.textContent = m.hint;
}

function triggerCopy() {
  copiedTimer = 1.35;
  copyBtn.classList.add('copied');
  copyIc.innerHTML = checkSvg;
  copyLbl.textContent = 'Copied!';
  copyScaleS.impulse(2.8);
}

btns.forEach((b) => {
  b.addEventListener('click', () => {
    idle.markInput();
    setMode(Number(b.dataset.i));
  });
});

copyBtn.addEventListener('click', () => {
  idle.markInput();
  triggerCopy();
});

setMode(0);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const step = Math.floor((t * 0.72) % 4);
    if (step !== lastCycleStep) {
      lastCycleStep = step;
      if (step < 3) setMode(step);
      else triggerCopy();
    }
  }
  if (copiedTimer > 0) {
    copiedTimer -= dt;
    if (copiedTimer <= 0) {
      copyBtn.classList.remove('copied');
      copyIc.innerHTML = linkSvg;
      copyLbl.textContent = 'Copy Link';
    }
  }
  const pos = thumbS.step(dt);
  thumb.style.transform = 'translateX(' + (pos * 100).toFixed(3) + '%)';
  const sc = copyScaleS.step(dt);
  copyBtn.style.transform = 'scale(' + sc.toFixed(4) + ')';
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
    summaryZh: '暗黑音频控制胶囊实时驱动发言人光环波纹、静音切换与离开状态反馈。',
    summaryEn: 'Compact dark audio bar with speaking avatar halo rings, mute toggle and leave pill.',
    tags: ['暗黑质感', '暗色模式', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'voiceEnergy', labelZh: '声波能量', labelEn: 'Voice Energy', type: 'range', defaultValue: 1.0, min: 0.4, max: 1.8, step: 0.1 },
      { key: 'accent', labelZh: '发言光环色', labelEn: 'Halo Color', type: 'color', defaultValue: '#34d399' },
    ],
    html: `
<div class="huddle-bar" id="bar">
  <div class="live-chip">
    <span class="rec-dot"></span>
    <span class="mono" id="dur">12:04</span>
  </div>
  <div class="speakers" id="speakers">
    <button class="av-wrap" data-i="0" type="button">
      <span class="halo" id="halo0"></span>
      <span class="av av-a">AL</span>
    </button>
    <button class="av-wrap" data-i="1" type="button">
      <span class="halo" id="halo1"></span>
      <span class="av av-b">MK</span>
    </button>
    <button class="av-wrap" data-i="2" type="button">
      <span class="halo" id="halo2"></span>
      <span class="av av-c">SR</span>
    </button>
  </div>
  <div class="eq" id="eq">
    <i></i><i></i><i></i><i></i><i></i>
  </div>
  <div class="controls">
    <button class="ctrl-btn" id="muteBtn" type="button" aria-label="Toggle Mute">
      <svg id="micSvg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>
    </button>
    <button class="leave-btn" id="leaveBtn" type="button">Leave</button>
  </div>
</div>
`,
    css: `
.huddle-bar {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 10px 12px 10px 14px;
  border-radius: 999px;
  background: #141519;
  color: #f4f4f6;
  border: 1px solid rgba(255, 255, 255, 0.13);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.08);
}
[data-theme="light"] .huddle-bar {
  box-shadow: 0 20px 44px rgba(15, 23, 42, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.1);
}
.live-chip {
  display: flex; align-items: center; gap: 7px;
  padding: 5px 10px; border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
  font-size: 11px; color: #d4d4d8;
}
.rec-dot {
  width: 7px; height: 7px; border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 8px var(--accent);
}
.speakers { display: flex; align-items: center; gap: 10px; }
.av-wrap {
  position: relative; width: 34px; height: 34px;
  border: 0; padding: 0; background: transparent; cursor: pointer;
  display: grid; place-items: center;
}
.halo {
  position: absolute; inset: -4px; border-radius: 50%;
  border: 2px solid var(--accent);
  opacity: 0; pointer-events: none;
  will-change: transform, opacity;
}
.av {
  position: relative; z-index: 1;
  width: 32px; height: 32px; border-radius: 50%;
  display: grid; place-items: center;
  font-size: 11px; font-weight: 700; color: #fff;
  border: 1.5px solid rgba(255, 255, 255, 0.2);
}
.av-a { background: linear-gradient(135deg, #2563eb, #38bdf8); }
.av-b { background: linear-gradient(135deg, #7c3aed, #ec4899); }
.av-c { background: linear-gradient(135deg, #059669, #34d399); }
.eq {
  display: flex; align-items: center; gap: 3px; height: 22px; width: 32px;
  justify-content: center;
}
.eq i {
  display: block; width: 3px; height: 6px; border-radius: 99px;
  background: var(--accent);
  will-change: transform;
}
.controls { display: flex; align-items: center; gap: 8px; }
.ctrl-btn {
  width: 36px; height: 36px; border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.08);
  color: #f4f4f6; cursor: pointer;
  display: grid; place-items: center;
  transition: background-color 180ms ease, transform 140ms ease, color 180ms ease;
}
.ctrl-btn:active { transform: scale(0.93); }
.ctrl-btn.muted { background: rgba(239, 68, 68, 0.22); border-color: rgba(239, 68, 68, 0.45); color: #f87171; }
.leave-btn {
  height: 36px; padding: 0 14px; border-radius: 999px; border: 0;
  background: #ef4444; color: #fff;
  font-size: 12px; font-weight: 600; cursor: pointer;
  transition: transform 140ms ease, background-color 180ms ease;
}
.leave-btn:active { transform: scale(0.95); }
.leave-btn.rejoin { background: #10b981; }
`,
    js: `
const halos = [0, 1, 2].map((i) => document.getElementById('halo' + i));
const avBtns = Array.from(document.querySelectorAll('.av-wrap'));
const bars = Array.from(document.querySelectorAll('#eq i'));
const muteBtn = document.getElementById('muteBtn');
const micSvg = document.getElementById('micSvg');
const leaveBtn = document.getElementById('leaveBtn');
const durEl = document.getElementById('dur');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

const idle = FORMA.createIdleController(stage, 2600);
let activeSpeaker = 0;
let muted = false;
let left = false;
let secBase = 724;

const micOn = '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>';
const micOff = '<line x1="2" x2="22" y1="2" y2="22"/><path d="M18.89 13.23A7.12 7.12 0 0 0 19 12v-2"/><path d="M5 10v2a7 7 0 0 0 12 5"/><path d="M15 9.34V5a3 3 0 0 0-5.68-1.33"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12"/><line x1="12" x2="12" y1="19" y2="22"/>';

function setMuted(m) {
  muted = m;
  muteBtn.classList.toggle('muted', muted);
  micSvg.innerHTML = muted ? micOff : micOn;
}

muteBtn.addEventListener('click', () => {
  idle.markInput();
  setMuted(!muted);
});

leaveBtn.addEventListener('click', () => {
  idle.markInput();
  left = !left;
  leaveBtn.classList.toggle('rejoin', left);
  leaveBtn.textContent = left ? 'Rejoin' : 'Leave';
});

avBtns.forEach((b) => {
  b.addEventListener('click', () => {
    idle.markInput();
    activeSpeaker = Number(b.dataset.i);
  });
});

FORMA.createLoop(({ elapsed }) => {
  const t = Math.max(0, elapsed);
  const energy = Number(params.voiceEnergy) || 1.0;

  if (idle.idle) {
    activeSpeaker = Math.floor((t * 0.55) % 3);
    const autoMute = (t % 7.5) > 5.8;
    if (autoMute !== muted) setMuted(autoMute);
  }

  const totalSec = secBase + Math.floor(t);
  const mm = String(Math.floor(totalSec / 60)).padStart(2, '0');
  const ss = String(totalSec % 60).padStart(2, '0');
  durEl.textContent = mm + ':' + ss;

  const talkAmp = (muted || left) ? 0.08 : (0.55 + 0.45 * Math.sin(t * 7.2) * Math.cos(t * 3.1)) * energy;

  halos.forEach((h, idx) => {
    if (idx === activeSpeaker && !muted && !left) {
      const pulse = 1 + 0.16 * Math.abs(Math.sin(t * 5.8)) * energy;
      h.style.opacity = String(FORMA.clamp(0.45 + 0.5 * Math.abs(Math.sin(t * 5.8)), 0.25, 1));
      h.style.transform = 'scale(' + pulse.toFixed(3) + ')';
    } else {
      h.style.opacity = '0';
      h.style.transform = 'scale(0.92)';
    }
  });

  bars.forEach((bar, i) => {
    const wave = (muted || left)
      ? 0.22
      : FORMA.clamp(0.35 + Math.abs(Math.sin(t * (6.2 + i * 1.15) + i * 0.9)) * 2.4 * talkAmp, 0.25, 3.2);
    bar.style.transform = 'scaleY(' + wave.toFixed(3) + ')';
    bar.style.opacity = (muted || left) ? '0.32' : '1';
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
    summaryZh: '堆叠成员头像与回复计数胶囊平滑展开内联话题预览卡片。',
    summaryEn: 'Stacked avatar circles and 4 replies pill smoothly expanding an inline thread preview.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '展开弹力', labelEn: 'Expand Spring', type: 'range', defaultValue: 260, min: 150, max: 440, step: 20 },
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="thread-shell" id="shell">
  <div class="parent-msg">
    <div class="p-av">EL</div>
    <div class="p-body">
      <div class="p-head"><span class="p-name">Elena Lin</span><span class="p-time mono">10:42 AM</span></div>
      <div class="p-text">Updated the optical border contrast tokens for dark stage cards.</div>
    </div>
  </div>
  <button class="reply-pill" id="pill" type="button">
    <span class="stack">
      <i class="s-av s1">M</i><i class="s-av s2">K</i><i class="s-av s3">R</i>
    </span>
    <span class="r-count">4 replies</span>
    <span class="r-last">Last reply 2m ago</span>
    <svg class="chev" id="chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="6 9 12 15 18 9"/></svg>
  </button>
  <div class="drawer" id="drawer">
    <div class="drawer-inner" id="drawerInner">
      <div class="reply-row"><span class="mini-av s1">M</span><span class="r-msg"><b>Marcus:</b> Contrast passes AAA on OLED.</span></div>
      <div class="reply-row"><span class="mini-av s2">K</span><span class="r-msg"><b>Kira:</b> Shipping token PR #418 now.</span></div>
      <div class="reply-row"><span class="mini-av s3">R</span><span class="r-msg"><b>Ravi:</b> Verified in Safari & Chrome.</span></div>
    </div>
  </div>
</div>
`,
    css: `
.thread-shell {
  width: 432px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 15px 16px;
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  gap: 10px;
}
[data-theme="dark"] .thread-shell { box-shadow: 0 18px 44px rgba(0, 0, 0, 0.5); }
.parent-msg { display: flex; gap: 11px; align-items: flex-start; }
.p-av {
  width: 32px; height: 32px; border-radius: 10px; flex-shrink: 0;
  background: linear-gradient(135deg, var(--accent), #6366f1);
  color: #fff; font-size: 11px; font-weight: 700;
  display: grid; place-items: center;
}
.p-head { display: flex; align-items: baseline; gap: 8px; }
.p-name { font-size: 13px; font-weight: 600; color: var(--ink); }
.p-time { font-size: 10.5px; color: var(--ink-3); }
.p-text { font-size: 12.5px; color: var(--ink-2); margin-top: 3px; line-height: 1.42; }
.reply-pill {
  display: flex; align-items: center; gap: 8px;
  width: 100%; padding: 7px 11px; border-radius: 11px;
  border: 1px solid var(--line);
  background: var(--card-surface);
  cursor: pointer; color: var(--ink);
  transition: border-color 180ms ease;
}
.reply-pill:hover { border-color: var(--accent); }
.stack { display: flex; align-items: center; }
.s-av {
  width: 20px; height: 20px; border-radius: 50%;
  font-style: normal; font-size: 9.5px; font-weight: 700; color: #fff;
  display: grid; place-items: center;
  border: 1.5px solid var(--card-surface);
  margin-left: -6px;
}
.s-av:first-child { margin-left: 0; }
.s1 { background: #2563eb; }
.s2 { background: #8b5cf6; }
.s3 { background: #10b981; }
.r-count { font-size: 12px; font-weight: 600; color: var(--accent); }
.r-last { font-size: 11px; color: var(--ink-3); margin-right: auto; }
.chev { color: var(--ink-2); will-change: transform; }
.drawer {
  overflow: hidden;
  height: 0;
  opacity: 0;
  will-change: height, opacity;
}
.drawer-inner {
  display: flex; flex-direction: column; gap: 7px;
  padding-top: 4px; padding-left: 10px;
  border-left: 2px solid color-mix(in srgb, var(--accent) 40%, var(--line));
}
.reply-row {
  display: flex; align-items: center; gap: 8px;
  font-size: 12px; color: var(--ink-2);
}
.reply-row b { color: var(--ink); font-weight: 600; }
.mini-av {
  width: 19px; height: 19px; border-radius: 50%; flex-shrink: 0;
  font-size: 9px; font-weight: 700; color: #fff;
  display: grid; place-items: center;
}
`,
    js: `
const pill = document.getElementById('pill');
const drawer = document.getElementById('drawer');
const drawerInner = document.getElementById('drawerInner');
const chev = document.getElementById('chev');

let params = Object.assign({}, FORMA.params);
const openS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 260, damping: 24 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  openS.stiffness = Number(params.stiffness) || 260;
});

const idle = FORMA.createIdleController(stage, 2600);
let expanded = false;
let lastAuto = -1;

function setExpanded(val) {
  expanded = val;
  openS.set(expanded ? 1 : 0);
}

pill.addEventListener('click', () => {
  idle.markInput();
  setExpanded(!expanded);
});

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const phase = (t % 4.6) > 0.34 && (t % 4.6) < 3.6 ? 1 : 0;
    if (phase !== lastAuto) {
      lastAuto = phase;
      setExpanded(phase === 1);
    }
  }
  const v = FORMA.clamp(openS.step(dt), 0, 1.06);
  const fullH = drawerInner.offsetHeight || 86;
  drawer.style.height = Math.max(0, v * fullH).toFixed(1) + 'px';
  drawer.style.opacity = FORMA.clamp(v * 1.25, 0, 1).toFixed(3);
  chev.style.transform = 'rotate(' + (v * 180).toFixed(1) + 'deg)';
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
    summaryZh: '悬浮工具栏具备磁吸图标放大动效，点击即时向消息底部追加情绪反馈。',
    summaryEn: 'Floating hover bar with magnetic symbol scale-up and instant reaction add.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'magScale', labelZh: '磁吸倍率', labelEn: 'Magnetic Scale', type: 'range', defaultValue: 1.38, min: 1.15, max: 1.65, step: 0.05 },
      { key: 'accent', labelZh: '激活高亮', labelEn: 'Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="msg-wrap" id="wrap">
  <div class="quick-bar" id="qbar">
    <button class="q-btn" data-id="spark" type="button" title="Spark">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z"/></svg>
    </button>
    <button class="q-btn" data-id="heart" type="button" title="Love">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5A5.5 5.5 0 0 1 7.5 3c1.74 0 3.41.81 4.5 2.09A6 6 0 0 1 16.5 3 5.5 5.5 0 0 1 22 8.5c0 3.78-3.4 6.86-8.55 11.54z"/></svg>
    </button>
    <button class="q-btn" data-id="bolt" type="button" title="Ship">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L3 14h7l-1 8 10-12h-7z"/></svg>
    </button>
    <button class="q-btn" data-id="check" type="button" title="Approve">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><polyline points="20 6 9 17 4 12"/></svg>
    </button>
    <span class="q-sep"></span>
    <button class="q-btn q-more" data-id="reply" type="button" title="Reply">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 17 4 12 9 7"/><path d="M20 18v-2a4 4 0 0 0-4-4H4"/></svg>
    </button>
  </div>
  <div class="msg-card">
    <div class="m-top">
      <span class="m-av">NX</span>
      <span class="m-author">Noah Xu</span>
      <span class="m-time mono">14:18</span>
    </div>
    <p class="m-body">Deployed v3.2 spring runtime — 60fps locked across all cards.</p>
    <div class="chips" id="chips">
      <span class="chip" data-c="spark"><i class="dot" style="background:#f59e0b"></i><span>Spark</span><b class="mono">3</b></span>
      <span class="chip" data-c="heart"><i class="dot" style="background:#f43f5e"></i><span>Love</span><b class="mono">2</b></span>
      <span class="chip" data-c="bolt"><i class="dot" style="background:#0284c7"></i><span>Ship</span><b class="mono">1</b></span>
    </div>
  </div>
</div>
`,
    css: `
.msg-wrap {
  position: relative;
  width: 420px;
  padding-top: 28px;
}
.quick-bar {
  position: absolute;
  top: 0; right: 16px; z-index: 4;
  display: flex; align-items: center; gap: 4px;
  padding: 5px 8px;
  border-radius: 999px;
  background: var(--card-bg);
  border: 1px solid var(--line-strong);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.12);
}
[data-theme="dark"] .quick-bar { background: #1e1e22; box-shadow: 0 14px 32px rgba(0, 0, 0, 0.55); }
.q-btn {
  width: 32px; height: 32px; border-radius: 50%;
  border: 0; background: transparent; cursor: pointer;
  display: grid; place-items: center;
  color: var(--ink-2);
  will-change: transform;
  transition: background-color 150ms ease, color 150ms ease;
}
.q-btn[data-id="spark"] { color: #f59e0b; }
.q-btn[data-id="heart"] { color: #f43f5e; }
.q-btn[data-id="bolt"] { color: #0284c7; }
.q-btn[data-id="check"] { color: #10b981; }
.q-btn:hover { background: var(--card-surface); }
.q-sep { width: 1px; height: 18px; background: var(--line); margin: 0 2px; }
.msg-card {
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 20px 18px 15px;
  box-shadow: 0 14px 34px rgba(0, 0, 0, 0.07);
}
[data-theme="dark"] .msg-card { box-shadow: 0 18px 44px rgba(0, 0, 0, 0.48); }
.m-top { display: flex; align-items: center; gap: 9px; }
.m-av {
  width: 26px; height: 26px; border-radius: 8px;
  background: linear-gradient(135deg, #0ea5e9, #6366f1);
  color: #fff; font-size: 10px; font-weight: 700;
  display: grid; place-items: center;
}
.m-author { font-size: 13px; font-weight: 600; color: var(--ink); }
.m-time { font-size: 10.5px; color: var(--ink-3); }
.m-body { margin: 9px 0 12px; font-size: 13px; color: var(--ink-2); line-height: 1.45; }
.chips { display: flex; flex-wrap: wrap; gap: 7px; }
.chip {
  display: inline-flex; align-items: center; gap: 5px;
  padding: 4px 10px; border-radius: 999px;
  background: var(--card-surface);
  border: 1px solid var(--line);
  font-size: 11.5px; color: var(--ink);
  transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1), border-color 180ms ease;
}
.chip.pop { transform: scale(1.12); border-color: var(--accent); }
.chip b { font-size: 11px; color: var(--ink-2); }
.dot { width: 7px; height: 7px; border-radius: 50%; }
`,
    js: `
const qbar = document.getElementById('qbar');
const btns = Array.from(document.querySelectorAll('.q-btn'));
const chipsWrap = document.getElementById('chips');

const colors = { spark: '#f59e0b', heart: '#f43f5e', bolt: '#0284c7', check: '#10b981' };
const labels = { spark: 'Spark', heart: 'Love', bolt: 'Ship', check: 'OK' };
const counts = { spark: 3, heart: 2, bolt: 1, check: 0 };

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

const idle = FORMA.createIdleController(stage, 2400);
const scales = btns.map(() => new FORMA.Spring(1, { stiffness: 360, damping: 20 }));
let hoverIdx = -1;
let lastAuto = -1;

function addReaction(id) {
  if (!labels[id]) return;
  counts[id] = (counts[id] || 0) + 1;
  let chip = chipsWrap.querySelector('[data-c="' + id + '"]');
  if (!chip) {
    chip = document.createElement('span');
    chip.className = 'chip';
    chip.dataset.c = id;
    chip.innerHTML = '<i class="dot" style="background:' + colors[id] + '"></i><span>' + labels[id] + '</span><b class="mono">0</b>';
    chipsWrap.appendChild(chip);
  }
  chip.querySelector('b').textContent = String(counts[id]);
  chip.classList.remove('pop');
  void chip.offsetWidth;
  chip.classList.add('pop');
  setTimeout(() => chip.classList.remove('pop'), 260);
}

btns.forEach((b, idx) => {
  b.addEventListener('pointerenter', () => { idle.markInput(); hoverIdx = idx; });
  b.addEventListener('click', () => {
    idle.markInput();
    scales[idx].impulse(4.2);
    addReaction(b.dataset.id);
  });
});
qbar.addEventListener('pointerleave', () => { hoverIdx = -1; });

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const maxS = Number(params.magScale) || 1.38;

  let focus = hoverIdx;
  if (idle.idle) {
    const wave = ((t * 1.45) % 5.2) - 0.5;
    focus = wave;
    const step = Math.floor(t * 0.72);
    if (step !== lastAuto) {
      lastAuto = step;
      const pick = ['spark', 'heart', 'bolt', 'check'][step % 4];
      addReaction(pick);
    }
  }

  btns.forEach((b, idx) => {
    let target = 1;
    let ty = 0;
    if (focus >= -0.4) {
      const dist = Math.abs(idx - focus);
      if (dist < 1.35) {
        const pull = Math.cos((dist / 1.35) * (Math.PI * 0.5));
        target = 1 + (maxS - 1) * pull;
        ty = -5 * pull;
      }
    }
    scales[idx].set(target);
    const s = scales[idx].step(dt);
    b.style.transform = 'translateY(' + ty.toFixed(2) + 'px) scale(' + s.toFixed(3) + ')';
  });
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
    summaryZh: '情绪反馈胶囊点击后喷涌上浮微粒符号并驱动数字滚动递增。',
    summaryEn: 'Reaction pills emitting buoyant rising micro-glyph bursts and rolling counters.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'burstCount', labelZh: '喷涌微粒数', labelEn: 'Burst Count', type: 'range', defaultValue: 7, min: 3, max: 12, step: 1 },
      { key: 'accent', labelZh: '激活高亮', labelEn: 'Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="dock-box" id="dockBox">
  <canvas id="fxCanvas" width="460" height="240"></canvas>
  <div class="pill-dock" id="dock">
    <button class="r-pill active" data-k="0" type="button">
      <svg class="ic" width="15" height="15" viewBox="0 0 24 24" fill="#f59e0b"><path d="M12 2l2.5 7.2L22 12l-7.5 2.8L12 22l-2.5-7.2L2 12l7.5-2.8z"/></svg>
      <span class="cnt mono" id="c0">24</span>
    </button>
    <button class="r-pill" data-k="1" type="button">
      <svg class="ic" width="15" height="15" viewBox="0 0 24 24" fill="#f43f5e"><path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6.2 5.5 5.5 0 0 1 21.5 12C19 16.5 12 21 12 21z"/></svg>
      <span class="cnt mono" id="c1">18</span>
    </button>
    <button class="r-pill" data-k="2" type="button">
      <svg class="ic" width="15" height="15" viewBox="0 0 24 24" fill="#0ea5e9"><path d="M13 2L3 14h7l-1 8 10-12h-7z"/></svg>
      <span class="cnt mono" id="c2">11</span>
    </button>
    <button class="r-pill" data-k="3" type="button">
      <svg class="ic" width="15" height="15" viewBox="0 0 24 24" fill="#10b981"><polygon points="12 2 15 9 22 9.5 16.5 14 18.2 21 12 17.3 5.8 21 7.5 14 2 9.5 9 9"/></svg>
      <span class="cnt mono" id="c3">9</span>
    </button>
  </div>
</div>
`,
    css: `
.dock-box {
  position: relative;
  width: 460px; height: 240px;
  display: flex; align-items: flex-end; justify-content: center;
  padding-bottom: 34px;
}
#fxCanvas {
  position: absolute; inset: 0;
  width: 460px; height: 240px;
  pointer-events: none;
}
.pill-dock {
  position: relative; z-index: 2;
  display: flex; align-items: center; gap: 10px;
  padding: 10px 14px;
  border-radius: 999px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 16px 38px rgba(0, 0, 0, 0.09);
}
[data-theme="dark"] .pill-dock { box-shadow: 0 20px 48px rgba(0, 0, 0, 0.52); }
.r-pill {
  display: inline-flex; align-items: center; gap: 7px;
  height: 38px; padding: 0 14px; border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--card-surface);
  color: var(--ink); cursor: pointer;
  font-size: 13px; font-weight: 600;
  will-change: transform;
  transition: border-color 180ms ease, background-color 180ms ease;
}
.r-pill.active {
  border-color: var(--accent);
  background: color-mix(in srgb, var(--accent) 12%, var(--card-bg));
}
.cnt { font-size: 12.5px; }
`,
    js: `
const canvas = document.getElementById('fxCanvas');
const ctx = canvas.getContext('2d');
const pills = Array.from(document.querySelectorAll('.r-pill'));
const cntEls = [0, 1, 2, 3].map((i) => document.getElementById('c' + i));
const palette = ['#f59e0b', '#f43f5e', '#0ea5e9', '#10b981'];
const counts = [24, 18, 11, 9];
const springs = pills.map(() => new FORMA.Spring(1, { stiffness: 420, damping: 18 }));
const particles = [];

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 2300);

function emitBurst(idx) {
  counts[idx] += 1;
  cntEls[idx].textContent = String(counts[idx]);
  pills.forEach((p, i) => p.classList.toggle('active', i === idx));
  springs[idx].impulse(3.6);
  const rect = pills[idx].getBoundingClientRect();
  const boxRect = canvas.getBoundingClientRect();
  const cx = rect.left - boxRect.left + rect.width * 0.5;
  const cy = rect.top - boxRect.top + 8;
  const n = Math.round(Number(params.burstCount) || 7);
  for (let i = 0; i < n; i++) {
    const angle = -Math.PI * 0.5 + (Math.random() - 0.5) * 1.15;
    const speed = 70 + Math.random() * 95;
    particles.push({
      x: cx + (Math.random() - 0.5) * 16,
      y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: 4 + Math.random() * 4.5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 6,
      color: palette[idx],
      shape: idx,
      life: 0,
      maxLife: 0.75 + Math.random() * 0.45,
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
    const step = Math.floor(t * 1.25);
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
    pt.vy += 85 * dt;
    pt.x += pt.vx * dt;
    pt.y += pt.vy * dt;
    pt.rot += pt.vrot * dt;
    const alpha = 1 - FORMA.smoothstep(0.55, 1, pt.life / pt.maxLife);
    ctx.save();
    ctx.globalAlpha = alpha;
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
      ctx.arc(0, 0, pt.size * 0.6, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillRect(-pt.size * 0.45, -pt.size * 0.45, pt.size * 0.9, pt.size * 0.9);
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
    summaryZh: '对话输入气泡以三点相位错位弹性波浪跳动，搭配头像呼吸状态环。',
    summaryEn: 'Clean chat bubble with 3 phase-offset elastic bouncing wave dots and live avatar.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'waveSpeed', labelZh: '波浪频率', labelEn: 'Wave Speed', type: 'range', defaultValue: 1.15, min: 0.5, max: 2.2, step: 0.05 },
      { key: 'bounce', labelZh: '弹跳高度', labelEn: 'Bounce Height', type: 'range', defaultValue: 7, min: 3, max: 12, step: 1 },
      { key: 'accent', labelZh: '指示点主色', labelEn: 'Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="typing-stage" id="tStage">
  <div class="row">
    <div class="av-box">
      <div class="av">CL</div>
      <span class="online"></span>
    </div>
    <div class="bubble-col">
      <span class="who" id="who">Chloe is typing…</span>
      <button class="bubble" id="bubble" type="button">
        <span class="dot" id="d0"></span>
        <span class="dot" id="d1"></span>
        <span class="dot" id="d2"></span>
      </button>
    </div>
  </div>
</div>
`,
    css: `
.typing-stage { display: flex; align-items: center; justify-content: center; }
.row { display: flex; align-items: flex-end; gap: 12px; }
.av-box { position: relative; width: 42px; height: 42px; }
.av {
  width: 42px; height: 42px; border-radius: 50%;
  background: linear-gradient(135deg, var(--accent), #6366f1);
  color: #fff; font-size: 13px; font-weight: 700;
  display: grid; place-items: center;
  box-shadow: 0 8px 20px color-mix(in srgb, var(--accent) 28%, transparent);
}
.online {
  position: absolute; right: 0; bottom: 0;
  width: 11px; height: 11px; border-radius: 50%;
  background: var(--apple-green);
  border: 2px solid var(--stage-bg);
}
.bubble-col { display: flex; flex-direction: column; gap: 6px; }
.who { font-size: 11.5px; color: var(--ink-3); font-weight: 500; padding-left: 4px; }
.bubble {
  display: flex; align-items: center; justify-content: center; gap: 8px;
  height: 50px; padding: 0 22px;
  border-radius: 22px 22px 22px 8px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  will-change: transform;
}
[data-theme="dark"] .bubble { box-shadow: 0 16px 38px rgba(0, 0, 0, 0.5); }
.dot {
  width: 9px; height: 9px; border-radius: 50%;
  background: var(--accent);
  will-change: transform, opacity;
}
`,
    js: `
const dots = [0, 1, 2].map((i) => document.getElementById('d' + i));
const bubble = document.getElementById('bubble');
const who = document.getElementById('who');
const names = ['Chloe is typing…', 'Chloe & Liam are typing…', 'Drafting reply…'];

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

const pressS = new FORMA.Spring(1, { stiffness: 360, damping: 18 });
let nameIdx = 0;

bubble.addEventListener('click', () => {
  nameIdx = (nameIdx + 1) % names.length;
  who.textContent = names[nameIdx];
  pressS.impulse(2.4);
});

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.waveSpeed) || 1.15;
  const amp = Number(params.bounce) || 7;

  const breath = 1 + 0.02 * Math.sin(t * 2.6 * spd);
  const sc = pressS.step(dt) * breath;
  bubble.style.transform = 'scale(' + sc.toFixed(4) + ')';

  dots.forEach((d, i) => {
    const phase = t * 5.2 * spd - i * 0.72;
    const raw = Math.sin(phase);
    const lift = Math.max(0, raw);
    const y = -Math.pow(lift, 1.35) * amp;
    const s = 0.86 + lift * 0.34;
    const op = 0.42 + lift * 0.58;
    d.style.transform = 'translateY(' + y.toFixed(2) + 'px) scale(' + s.toFixed(3) + ')';
    d.style.opacity = op.toFixed(3);
  });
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
    summaryZh: '输入栏触发 @ 联想菜单，弹簧高亮条丝滑追踪选中协作成员并即时插入标签。',
    summaryEn: '@ composer bar popping a crisp selectable teammate list with gliding highlight.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '高亮弹力', labelEn: 'Highlight Spring', type: 'range', defaultValue: 340, min: 180, max: 520, step: 20 },
      { key: 'accent', labelZh: '提及标签色', labelEn: 'Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="mention-box">
  <div class="popup" id="popup">
    <div class="pop-head"><span>TEAMMATES</span><span class="mono">↑↓ ↵</span></div>
    <div class="list" id="list">
      <div class="hi" id="hi"></div>
      <button class="item" data-i="0" type="button"><span class="av a0">SO</span><span class="meta"><b>Sora Sato</b><i>Design Systems</i></span><span class="handle mono">@sora</span></button>
      <button class="item" data-i="1" type="button"><span class="av a1">DM</span><span class="meta"><b>Devon Park</b><i>Motion Eng</i></span><span class="handle mono">@devon</span></button>
      <button class="item" data-i="2" type="button"><span class="av a2">AV</span><span class="meta"><b>Aria Vance</b><i>Product Lead</i></span><span class="handle mono">@aria</span></button>
    </div>
  </div>
  <div class="composer">
    <span class="c-txt">Looping in</span>
    <span class="mention-pill" id="mPill">@sora</span>
    <span class="caret" id="caret"></span>
  </div>
</div>
`,
    css: `
.mention-box {
  width: 396px;
  display: flex; flex-direction: column; gap: 10px;
}
.popup {
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: 8px;
  box-shadow: 0 18px 44px rgba(0, 0, 0, 0.1);
}
[data-theme="dark"] .popup { box-shadow: 0 22px 50px rgba(0, 0, 0, 0.55); }
.pop-head {
  display: flex; justify-content: space-between; align-items: center;
  padding: 2px 8px 6px;
  font-size: 10px; font-weight: 700; letter-spacing: 0.06em; color: var(--ink-3);
}
.list { position: relative; display: flex; flex-direction: column; gap: 2px; }
.hi {
  position: absolute; left: 0; right: 0; top: 0; height: 42px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--accent) 12%, var(--card-surface));
  border: 1px solid color-mix(in srgb, var(--accent) 30%, transparent);
  pointer-events: none;
  will-change: transform;
}
.item {
  position: relative; z-index: 1;
  height: 42px; padding: 0 9px; border-radius: 10px;
  border: 0; background: transparent; cursor: pointer;
  display: flex; align-items: center; gap: 10px; text-align: left;
}
.av {
  width: 26px; height: 26px; border-radius: 50%; flex-shrink: 0;
  font-size: 10px; font-weight: 700; color: #fff;
  display: grid; place-items: center;
}
.a0 { background: linear-gradient(135deg, #0284c7, #38bdf8); }
.a1 { background: linear-gradient(135deg, #7c3aed, #a78bfa); }
.a2 { background: linear-gradient(135deg, #059669, #34d399); }
.meta { display: flex; flex-direction: column; margin-right: auto; }
.meta b { font-size: 12.5px; font-weight: 600; color: var(--ink); line-height: 1.2; }
.meta i { font-style: normal; font-size: 10.5px; color: var(--ink-3); }
.handle { font-size: 11px; color: var(--ink-2); }
.composer {
  display: flex; align-items: center; gap: 6px;
  height: 44px; padding: 0 14px;
  border-radius: 13px;
  background: var(--card-bg);
  border: 1px solid var(--line-strong);
  font-size: 13px; color: var(--ink-2);
}
.mention-pill {
  padding: 2px 8px; border-radius: 7px;
  background: color-mix(in srgb, var(--accent) 16%, transparent);
  color: var(--accent); font-weight: 600;
  transition: transform 180ms ease;
}
.caret {
  width: 2px; height: 16px; border-radius: 2px;
  background: var(--accent);
}
`,
    js: `
const items = Array.from(document.querySelectorAll('.item'));
const hi = document.getElementById('hi');
const mPill = document.getElementById('mPill');
const caret = document.getElementById('caret');
const handles = ['@sora', '@devon', '@aria'];

let params = Object.assign({}, FORMA.params);
const hiS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 340, damping: 26 });
const pillS = new FORMA.Spring(1, { stiffness: 360, damping: 18 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  hiS.stiffness = Number(params.stiffness) || 340;
});

const idle = FORMA.createIdleController(stage, 2500);
let sel = 0;
let lastAuto = -1;

function selectIdx(i) {
  sel = ((i % 3) + 3) % 3;
  hiS.set(sel * 44);
  mPill.textContent = handles[sel];
  pillS.impulse(2.2);
}

items.forEach((el, idx) => {
  el.addEventListener('pointerenter', () => { idle.markInput(); selectIdx(idx); });
  el.addEventListener('click', () => { idle.markInput(); selectIdx(idx); });
});

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const step = Math.floor((t * 0.78) % 3);
    if (step !== lastAuto) {
      lastAuto = step;
      selectIdx(step);
    }
  }
  const y = hiS.step(dt);
  hi.style.transform = 'translateY(' + y.toFixed(2) + 'px)';
  const ps = pillS.step(dt);
  mPill.style.transform = 'scale(' + ps.toFixed(3) + ')';
  caret.style.opacity = Math.sin(t * 6.2) > 0 ? '1' : '0.15';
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
    summaryZh: '三枚平滑插值的协作成员光标在微型画布上自由巡游，附带彩色身份标签与点击涟漪。',
    summaryEn: 'Three smoothly interpolated live teammate cursors gliding across a mini canvas with colored name tags.',
    tags: ['微交互', '弹簧动画', '卡片'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'glide', labelZh: '平滑阻尼', labelEn: 'Glide Smoothness', type: 'range', defaultValue: 180, min: 80, max: 360, step: 20 },
      { key: 'accent', labelZh: '画布框高亮', labelEn: 'Selection Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="board" id="board">
  <div class="grid-bg"></div>
  <div class="wire-card" id="wireCard">
    <div class="wire-bar"><span>Hero Frame · 1440×900</span><span class="mono">3 live</span></div>
    <div class="wire-body">
      <div class="wire-pill"></div>
      <div class="wire-lines"><i></i><i></i></div>
    </div>
  </div>
  <div class="cursor c0" id="cur0">
    <svg width="18" height="20" viewBox="0 0 18 20"><path d="M1 1l6 17 2.5-6.5L16 9z" fill="#0284c7" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>
    <span class="tag" style="background:#0284c7">Mina</span>
  </div>
  <div class="cursor c1" id="cur1">
    <svg width="18" height="20" viewBox="0 0 18 20"><path d="M1 1l6 17 2.5-6.5L16 9z" fill="#8b5cf6" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>
    <span class="tag" style="background:#8b5cf6">Leo</span>
  </div>
  <div class="cursor c2" id="cur2">
    <svg width="18" height="20" viewBox="0 0 18 20"><path d="M1 1l6 17 2.5-6.5L16 9z" fill="#10b981" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>
    <span class="tag" style="background:#10b981">Hana</span>
  </div>
</div>
`,
    css: `
.board {
  position: relative;
  width: 456px; height: 266px;
  border-radius: 18px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  overflow: hidden;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
  cursor: crosshair;
}
[data-theme="dark"] .board { box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55); }
.grid-bg {
  position: absolute; inset: 0;
  background-image: radial-gradient(var(--line-strong) 1px, transparent 1px);
  background-size: 18px 18px;
  opacity: 0.7;
}
.wire-card {
  position: absolute; left: 50%; top: 50%;
  transform: translate(-50%, -50%);
  width: 244px; height: 132px;
  border-radius: 13px;
  background: var(--card-surface);
  border: 1.5px solid color-mix(in srgb, var(--accent) 55%, var(--line));
  padding: 10px 12px;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 12%, transparent);
}
.wire-bar {
  display: flex; justify-content: space-between;
  font-size: 10px; font-weight: 600; color: var(--accent);
  margin-bottom: 14px;
}
.wire-pill {
  width: 72px; height: 18px; border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 20%, transparent);
  margin-bottom: 12px;
}
.wire-lines { display: flex; flex-direction: column; gap: 7px; }
.wire-lines i {
  display: block; height: 8px; border-radius: 4px;
  background: var(--line-strong); width: 88%;
}
.wire-lines i:last-child { width: 62%; }
.cursor {
  position: absolute; left: 0; top: 0;
  pointer-events: none;
  display: flex; align-items: flex-start;
  will-change: transform;
}
.tag {
  margin-left: 3px; margin-top: 12px;
  padding: 2px 8px; border-radius: 999px;
  color: #fff; font-size: 10.5px; font-weight: 600;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}
`,
    js: `
const board = document.getElementById('board');
const curs = [0, 1, 2].map((i) => document.getElementById('cur' + i));
let params = Object.assign({}, FORMA.params);

const sx = [0, 1, 2].map(() => new FORMA.Spring(140, { stiffness: 180, damping: 22 }));
const sy = [0, 1, 2].map(() => new FORMA.Spring(120, { stiffness: 180, damping: 22 }));

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  const k = Number(params.glide) || 180;
  sx.forEach((s) => (s.stiffness = k));
  sy.forEach((s) => (s.stiffness = k));
});

const idle = FORMA.createIdleController(stage, 2200);
let ptrX = 220;
let ptrY = 130;

board.addEventListener('pointermove', (e) => {
  const r = board.getBoundingClientRect();
  ptrX = FORMA.clamp(e.clientX - r.left, 18, r.width - 56);
  ptrY = FORMA.clamp(e.clientY - r.top, 18, r.height - 34);
  idle.markInput();
});

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const targets = [
    idle.active
      ? [ptrX, ptrY]
      : [220 + Math.cos(t * 0.95) * 140, 125 + Math.sin(t * 1.4) * 70],
    [225 + Math.sin(t * 0.8 + 1.8) * 145, 132 + Math.cos(t * 1.15 + 0.6) * 76],
    [215 + Math.cos(t * 1.1 + 3.4) * 130, 128 + Math.sin(t * 0.9 + 2.1) * 68],
  ];

  curs.forEach((el, i) => {
    sx[i].set(targets[i][0]);
    sy[i].set(targets[i][1]);
    const x = sx[i].step(dt);
    const y = sy[i].step(dt);
    el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
  });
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
    summaryZh: '聊天气泡支持点击播放与波形拖拽定位，实时渲染填充进度与倒计时读数。',
    summaryEn: 'Chat audio bubble playing and scrubbing crisp waveform fill with live timer.',
    tags: ['微交互', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'rate', labelZh: '播放倍速', labelEn: 'Playback Rate', type: 'select', defaultValue: '1', options: [{ value: '1', labelZh: '1.0×', labelEn: '1.0x' }, { value: '1.5', labelZh: '1.5×', labelEn: '1.5x' }, { value: '2', labelZh: '2.0×', labelEn: '2.0x' }] },
      { key: 'accent', labelZh: '波形填充色', labelEn: 'Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="vn-bubble" id="vn">
  <button class="play-btn" id="playBtn" type="button" aria-label="Play or Pause">
    <svg id="playIc" width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1.5"/><rect x="14" y="4" width="4" height="16" rx="1.5"/></svg>
  </button>
  <div class="wave-wrap" id="waveWrap"></div>
  <div class="vn-meta">
    <span class="vn-time mono" id="vnTime">0:04</span>
    <button class="rate-pill mono" id="ratePill" type="button">1.0×</button>
  </div>
</div>
`,
    css: `
.vn-bubble {
  display: flex; align-items: center; gap: 13px;
  width: 422px; padding: 12px 15px;
  border-radius: 22px 22px 22px 8px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 14px 34px rgba(0, 0, 0, 0.08);
}
[data-theme="dark"] .vn-bubble { box-shadow: 0 18px 44px rgba(0, 0, 0, 0.52); }
.play-btn {
  width: 40px; height: 40px; border-radius: 50%; flex-shrink: 0;
  border: 0; background: var(--accent); color: #fff;
  display: grid; place-items: center; cursor: pointer;
  box-shadow: 0 6px 16px color-mix(in srgb, var(--accent) 35%, transparent);
  transition: transform 140ms ease;
}
.play-btn:active { transform: scale(0.93); }
.wave-wrap {
  flex: 1; height: 34px;
  display: flex; align-items: center; gap: 3px;
  cursor: ew-resize;
}
.w-bar {
  flex: 1; border-radius: 99px;
  background: var(--line-strong);
  transition: background-color 120ms ease, transform 140ms ease;
}
.w-bar.played { background: var(--accent); }
.vn-meta { display: flex; flex-direction: column; align-items: flex-end; gap: 4px; }
.vn-time { font-size: 11.5px; font-weight: 600; color: var(--ink); }
.rate-pill {
  border: 1px solid var(--line); background: var(--card-surface);
  color: var(--ink-2); font-size: 10px; font-weight: 600;
  padding: 2px 6px; border-radius: 999px; cursor: pointer;
}
`,
    js: `
const heights = [30, 52, 74, 42, 88, 96, 62, 40, 78, 100, 68, 48, 86, 94, 58, 36, 72, 90, 54, 44, 82, 66, 38, 60, 46, 28];
const waveWrap = document.getElementById('waveWrap');
const playBtn = document.getElementById('playBtn');
const playIc = document.getElementById('playIc');
const vnTime = document.getElementById('vnTime');
const ratePill = document.getElementById('ratePill');

const bars = heights.map((h) => {
  const b = document.createElement('span');
  b.className = 'w-bar';
  b.style.height = Math.round(h * 0.32) + 'px';
  waveWrap.appendChild(b);
  return b;
});

const pauseSvg = '<rect x="6" y="4" width="4" height="16" rx="1.5"/><rect x="14" y="4" width="4" height="16" rx="1.5"/>';
const playSvg = '<polygon points="7,4 20,12 7,20"/>';

let params = Object.assign({}, FORMA.params);
let rate = Number(params.rate) || 1;
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  rate = Number(params.rate) || 1;
  ratePill.textContent = rate.toFixed(1) + '×';
});

const duration = 12;
let playing = true;
let progress = 0.15;
let dragging = false;

function scrub(clientX) {
  const r = waveWrap.getBoundingClientRect();
  progress = FORMA.clamp((clientX - r.left) / r.width, 0, 1);
}

waveWrap.addEventListener('pointerdown', (e) => { dragging = true; scrub(e.clientX); });
window.addEventListener('pointermove', (e) => { if (dragging) scrub(e.clientX); });
window.addEventListener('pointerup', () => { dragging = false; });

playBtn.addEventListener('click', () => {
  playing = !playing;
  playIc.innerHTML = playing ? pauseSvg : playSvg;
});

const rates = [1, 1.5, 2];
ratePill.addEventListener('click', () => {
  const next = rates[(rates.indexOf(rate) + 1) % rates.length];
  rate = next;
  ratePill.textContent = rate.toFixed(1) + '×';
});

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (playing && !dragging) {
    progress = (progress + (dt * rate) / duration) % 1;
  }
  const activeIdx = Math.floor(progress * bars.length);
  bars.forEach((b, i) => {
    const isPlayed = i <= activeIdx;
    b.classList.toggle('played', isPlayed);
    const pulse = (playing && i === activeIdx) ? 1.18 + 0.1 * Math.sin(t * 14) : 1;
    b.style.transform = 'scaleY(' + pulse.toFixed(2) + ')';
  });
  const sec = Math.floor(progress * duration);
  vnTime.textContent = '0:' + String(sec).padStart(2, '0');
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
    summaryZh: '精炼消息气泡顺滑演绎 Sent 单勾、Delivered 双勾到 Read 蓝宝石辉光已读状态。',
    summaryEn: 'Crisp message bubble animating Sent (1 tick) -> Delivered (2 ticks) -> Read (sapphire glow).',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'cycleSpeed', labelZh: '演示节奏', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '已读蓝宝石色', labelEn: 'Read Glow', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="rr-wrap">
  <button class="rr-bubble" id="bubble" type="button">
    <div class="rr-text">Pushed the final release notes to #launch. Ready for sign-off.</div>
    <div class="rr-foot">
      <span class="rr-state mono" id="stateTxt">SENT</span>
      <span class="rr-time mono">16:40</span>
      <span class="ticks" id="ticks">
        <svg width="22" height="14" viewBox="0 0 22 14" fill="none">
          <path id="t1" d="M2 7.5L6 11.5L13.5 3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <path id="t2" d="M8.5 7.5L12.5 11.5L20 3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
    </div>
  </button>
  <div class="rr-steps" id="steps">
    <span class="st active" data-s="0">Sent</span>
    <span class="st" data-s="1">Delivered</span>
    <span class="st" data-s="2">Read</span>
  </div>
</div>
`,
    css: `
.rr-wrap { display: flex; flex-direction: column; align-items: center; gap: 14px; }
.rr-bubble {
  width: 386px; text-align: left;
  padding: 15px 17px 12px;
  border-radius: 20px 20px 6px 20px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  transition: transform 150ms ease, border-color 240ms ease;
}
.rr-bubble:active { transform: scale(0.98); }
.rr-bubble.is-read { border-color: color-mix(in srgb, var(--accent) 45%, var(--line)); }
[data-theme="dark"] .rr-bubble { box-shadow: 0 18px 46px rgba(0, 0, 0, 0.52); }
.rr-text { font-size: 13.5px; line-height: 1.48; color: var(--ink); font-weight: 450; }
.rr-foot {
  margin-top: 10px;
  display: flex; align-items: center; justify-content: flex-end; gap: 8px;
}
.rr-state {
  margin-right: auto; font-size: 10px; font-weight: 600; letter-spacing: 0.06em;
  color: var(--ink-3);
}
.rr-time { font-size: 11px; color: var(--ink-3); }
.ticks {
  display: grid; place-items: center;
  color: var(--ink-3);
  transition: color 240ms ease, filter 240ms ease;
}
.ticks.read {
  color: var(--accent);
  filter: drop-shadow(0 0 6px color-mix(in srgb, var(--accent) 65%, transparent));
}
.rr-steps {
  display: flex; gap: 6px; padding: 4px; border-radius: 999px;
  background: var(--card-surface); border: 1px solid var(--line);
}
.st {
  padding: 4px 12px; border-radius: 999px;
  font-size: 11px; font-weight: 600; color: var(--ink-2);
  cursor: pointer; transition: background-color 200ms ease, color 200ms ease;
}
.st.active { background: var(--card-bg); color: var(--ink); box-shadow: 0 2px 6px rgba(0,0,0,0.08); }
`,
    js: `
const bubble = document.getElementById('bubble');
const ticks = document.getElementById('ticks');
const t1 = document.getElementById('t1');
const t2 = document.getElementById('t2');
const stateTxt = document.getElementById('stateTxt');
const stepEls = Array.from(document.querySelectorAll('.st'));

t1.style.strokeDasharray = '22';
t2.style.strokeDasharray = '22';

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

const idle = FORMA.createIdleController(stage, 2500);
const s1 = new FORMA.Spring(1, { stiffness: 260, damping: 22 });
const s2 = new FORMA.Spring(0, { stiffness: 260, damping: 22 });
const labels = ['SENT', 'DELIVERED', 'READ BY 4'];
let state = 0;
let lastAuto = -1;

function setState(next) {
  state = ((next % 3) + 3) % 3;
  stateTxt.textContent = labels[state];
  ticks.classList.toggle('read', state === 2);
  bubble.classList.toggle('is-read', state === 2);
  stepEls.forEach((el, i) => el.classList.toggle('active', i === state));
  if (state === 0) { s1.snap(0); s1.set(1); s2.set(0); }
  else if (state === 1) { s1.set(1); s2.set(1); }
  else { s1.set(1); s2.set(1); }
}

bubble.addEventListener('click', () => { idle.markInput(); setState(state + 1); });
stepEls.forEach((el) => el.addEventListener('click', () => { idle.markInput(); setState(Number(el.dataset.s)); }));

setState(0);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.cycleSpeed) || 1.0;
  if (idle.idle) {
    const step = Math.floor((t * 0.75 * spd) % 3);
    if (step !== lastAuto) {
      lastAuto = step;
      setState(step);
    }
  }
  const d1 = FORMA.clamp(s1.step(dt), 0, 1);
  const d2 = FORMA.clamp(s2.step(dt), 0, 1);
  t1.style.strokeDashoffset = (22 * (1 - d1)).toFixed(2);
  t2.style.strokeDashoffset = (22 * (1 - d2)).toFixed(2);
  t2.style.opacity = d2 > 0.04 ? '1' : '0';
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
    summaryZh: '微型设计画板上的圆形编号锚点丝滑展开为协同评论浮层卡片。',
    summaryEn: 'Circular numbered pin on a mini design board unfolding smoothly into a comment card.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '展开刚度', labelEn: 'Pop Spring', type: 'range', defaultValue: 300, min: 160, max: 480, step: 20 },
      { key: 'accent', labelZh: '锚点主色', labelEn: 'Pin Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="canvas-board">
  <div class="artboard">
    <div class="ab-header"><span>Pricing_Card_v4</span><span class="mono">320×180</span></div>
    <div class="ab-title"></div>
    <div class="ab-sub"></div>
    <div class="ab-cta"></div>
  </div>
  <div class="pin-anchor" id="pinAnchor">
    <button class="pin-btn" id="pinBtn" type="button">
      <span class="pin-ring" id="pinRing"></span>
      <span class="pin-num mono">3</span>
    </button>
    <div class="popover" id="popover">
      <div class="pop-top">
        <span class="p-av">KT</span>
        <span class="p-name">Kenji Tan</span>
        <span class="p-ago mono">4m</span>
      </div>
      <div class="pop-msg">Bump CTA corner radius to 12px so it matches the modal chrome.</div>
      <div class="pop-foot">
        <span class="res-btn" id="resBtn">Resolve ✓</span>
      </div>
    </div>
  </div>
</div>
`,
    css: `
.canvas-board {
  position: relative;
  width: 452px; height: 256px;
  border-radius: 18px;
  background: var(--card-surface);
  border: 1px solid var(--line);
  background-image: radial-gradient(var(--line-strong) 1px, transparent 1px);
  background-size: 16px 16px;
  overflow: hidden;
}
.artboard {
  position: absolute; left: 26px; top: 34px;
  width: 230px; height: 176px;
  border-radius: 14px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  padding: 14px;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.06);
}
.ab-header { display: flex; justify-content: space-between; font-size: 10px; color: var(--ink-3); margin-bottom: 16px; }
.ab-title { width: 118px; height: 14px; border-radius: 5px; background: var(--line-strong); margin-bottom: 10px; }
.ab-sub { width: 168px; height: 9px; border-radius: 5px; background: var(--line); margin-bottom: 24px; }
.ab-cta { width: 104px; height: 32px; border-radius: 10px; background: color-mix(in srgb, var(--accent) 22%, transparent); border: 1px solid color-mix(in srgb, var(--accent) 45%, transparent); }
.pin-anchor {
  position: absolute; left: 122px; top: 132px;
  display: flex; align-items: flex-start; gap: 10px;
}
.pin-btn {
  position: relative; width: 32px; height: 32px; flex-shrink: 0;
  border-radius: 50% 50% 50% 4px;
  border: 2px solid #fff;
  background: var(--accent); color: #fff;
  cursor: pointer; display: grid; place-items: center;
  box-shadow: 0 8px 20px color-mix(in srgb, var(--accent) 40%, transparent);
}
.pin-ring {
  position: absolute; inset: -6px; border-radius: 50%;
  border: 2px solid var(--accent); pointer-events: none;
}
.pin-num { font-size: 12px; font-weight: 700; }
.popover {
  width: 246px;
  background: var(--card-bg);
  border: 1px solid var(--line-strong);
  border-radius: 14px;
  padding: 11px 12px;
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.14);
  transform-origin: top left;
  will-change: transform, opacity;
}
[data-theme="dark"] .popover { box-shadow: 0 22px 50px rgba(0, 0, 0, 0.6); }
.pop-top { display: flex; align-items: center; gap: 7px; margin-bottom: 7px; }
.p-av {
  width: 20px; height: 20px; border-radius: 50%;
  background: linear-gradient(135deg, #f97316, #ec4899);
  color: #fff; font-size: 9px; font-weight: 700;
  display: grid; place-items: center;
}
.p-name { font-size: 11.5px; font-weight: 600; color: var(--ink); }
.p-ago { font-size: 10px; color: var(--ink-3); margin-left: auto; }
.pop-msg { font-size: 11.5px; line-height: 1.42; color: var(--ink-2); }
.pop-foot { margin-top: 8px; display: flex; justify-content: flex-end; }
.res-btn {
  font-size: 10.5px; font-weight: 600; color: var(--accent);
  padding: 3px 8px; border-radius: 7px;
  background: color-mix(in srgb, var(--accent) 12%, transparent);
  cursor: pointer;
}
`,
    js: `
const pinBtn = document.getElementById('pinBtn');
const pinRing = document.getElementById('pinRing');
const popover = document.getElementById('popover');
const resBtn = document.getElementById('resBtn');

let params = Object.assign({}, FORMA.params);
const openS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 300, damping: 23 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  openS.stiffness = Number(params.stiffness) || 300;
});

const idle = FORMA.createIdleController(stage, 2600);
let open = true;
let lastAuto = -1;

function setOpen(v) {
  open = v;
  openS.set(open ? 1 : 0);
}

pinBtn.addEventListener('click', () => { idle.markInput(); setOpen(!open); });
resBtn.addEventListener('click', () => { idle.markInput(); setOpen(false); });

openS.set(1);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const step = (t % 4.4) < 2.8 ? 1 : 0;
    if (step !== lastAuto) { lastAuto = step; setOpen(step === 1); }
  }
  const v = openS.step(dt);
  const sc = 0.72 + 0.28 * v;
  popover.style.transform = 'scale(' + sc.toFixed(3) + ') translateY(' + ((1 - v) * -8).toFixed(1) + 'px)';
  popover.style.opacity = FORMA.clamp(v, 0, 1).toFixed(3);
  popover.style.pointerEvents = v > 0.3 ? 'auto' : 'none';

  const pulse = (t * 0.9) % 1;
  pinRing.style.transform = 'scale(' + (1 + pulse * 0.75).toFixed(3) + ')';
  pinRing.style.opacity = ((1 - pulse) * (open ? 0.25 : 0.75)).toFixed(3);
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
    summaryZh: '重叠的团队成员头像在悬停或循环演示时轻盈扇形散开并浮现角色徽章。',
    summaryEn: 'Overlapping team avatars spreading cleanly apart on hover or cycle with floating role tags.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'spread', labelZh: '展开间距', labelEn: 'Spread Width', type: 'range', defaultValue: 64, min: 44, max: 78, step: 2 },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 260, min: 140, max: 440, step: 20 },
    ],
    html: `
<div class="fan-card" id="fanCard">
  <div class="fan-label">Active on Design System · <span class="mono" id="stateLbl">FANNED</span></div>
  <div class="fan-stage" id="fanStage">
    <div class="member" data-i="0"><span class="role">Design</span><div class="av av0">EL</div></div>
    <div class="member" data-i="1"><span class="role">Motion</span><div class="av av1">DK</div></div>
    <div class="member" data-i="2"><span class="role">Frontend</span><div class="av av2">SR</div></div>
    <div class="member" data-i="3"><span class="role">Product</span><div class="av av3">JM</div></div>
    <div class="member" data-i="4"><span class="role">QA</span><div class="av av4">YN</div></div>
  </div>
</div>
`,
    css: `
.fan-card {
  width: 440px; height: 170px;
  border-radius: 20px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: 18px; cursor: pointer;
}
[data-theme="dark"] .fan-card { box-shadow: 0 20px 50px rgba(0, 0, 0, 0.54); }
.fan-label { font-size: 12px; color: var(--ink-2); font-weight: 500; }
.fan-label span { color: var(--accent); font-weight: 600; font-size: 10.5px; }
.fan-stage { position: relative; width: 360px; height: 74px; }
.member {
  position: absolute; left: 50%; top: 50%;
  width: 48px; height: 48px;
  margin-left: -24px; margin-top: -16px;
  display: flex; flex-direction: column; align-items: center;
  will-change: transform;
}
.role {
  position: absolute; top: -24px;
  padding: 2px 7px; border-radius: 999px;
  background: var(--card-surface); border: 1px solid var(--line);
  font-size: 10px; font-weight: 600; color: var(--ink);
  white-space: nowrap;
  will-change: transform, opacity;
}
.av {
  width: 48px; height: 48px; border-radius: 50%;
  border: 2.5px solid var(--card-bg);
  color: #fff; font-size: 13px; font-weight: 700;
  display: grid; place-items: center;
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.16);
}
.av0 { background: linear-gradient(135deg, #0284c7, #38bdf8); }
.av1 { background: linear-gradient(135deg, #7c3aed, #c084fc); }
.av2 { background: linear-gradient(135deg, #059669, #34d399); }
.av3 { background: linear-gradient(135deg, #ea580c, #fb923c); }
.av4 { background: linear-gradient(135deg, #e11d48, #fb7185); }
`,
    js: `
const card = document.getElementById('fanCard');
const stateLbl = document.getElementById('stateLbl');
const members = Array.from(document.querySelectorAll('.member'));
const roles = members.map((m) => m.querySelector('.role'));

let params = Object.assign({}, FORMA.params);
const fanS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 260, damping: 22 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  fanS.stiffness = Number(params.stiffness) || 260;
});

const idle = FORMA.createIdleController(stage, 2400);
let fanned = false;
let lastAuto = -1;

function setFanned(v) {
  fanned = v;
  fanS.set(fanned ? 1 : 0);
  stateLbl.textContent = fanned ? 'FANNED' : 'STACKED';
}

card.addEventListener('pointerenter', () => { idle.markInput(); setFanned(true); });
card.addEventListener('pointerleave', () => { idle.markInput(); setFanned(false); });
card.addEventListener('click', () => { idle.markInput(); setFanned(!fanned); });

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const step = (t % 4.2) > 0.6 && (t % 4.2) < 2.9 ? 1 : 0;
    if (step !== lastAuto) { lastAuto = step; setFanned(step === 1); }
  }
  const f = fanS.step(dt);
  const spread = Number(params.spread) || 64;
  members.forEach((m, i) => {
    const offset = i - 2;
    const x = offset * FORMA.lerp(24, spread, f);
    const y = Math.abs(offset) * 3.5 * f;
    const rot = offset * 4.5 * f;
    m.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) rotate(' + rot.toFixed(2) + 'deg)';
    m.style.zIndex = String(10 + i);
    const op = FORMA.clamp((f - 0.35) * 1.6, 0, 1);
    roles[i].style.opacity = op.toFixed(3);
    roles[i].style.transform = 'translateY(' + ((1 - op) * 6).toFixed(1) + 'px) scale(' + (0.85 + 0.15 * op).toFixed(3) + ')';
  });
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
    summaryZh: '四阶段箭头商机管道（Lead -> Demo -> Proposal -> Won）依序注入高亮并更新预估赢单额。',
    summaryEn: 'Four chevron pipeline stages (Lead -> Demo -> Proposal -> Won) filling sequentially with deal telemetry.',
    tags: ['微交互', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'cycleSpeed', labelZh: '推进节奏', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1 },
      { key: 'accent', labelZh: '阶段主色', labelEn: 'Stage Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="crm-card">
  <div class="crm-head">
    <div>
      <div class="deal-name">Acme Enterprise · Annual</div>
      <div class="deal-sub">Owner: Rachel Park · Close Q4</div>
    </div>
    <div class="deal-val mono" id="dealVal">$48,000</div>
  </div>
  <div class="pipe" id="pipe">
    <button class="chev-btn" data-i="0" type="button"><span class="fill"></span><span class="lbl">1. Lead</span></button>
    <button class="chev-btn" data-i="1" type="button"><span class="fill"></span><span class="lbl">2. Demo</span></button>
    <button class="chev-btn" data-i="2" type="button"><span class="fill"></span><span class="lbl">3. Proposal</span></button>
    <button class="chev-btn" data-i="3" type="button"><span class="fill"></span><span class="lbl">4. Won</span></button>
  </div>
  <div class="crm-foot">
    <span class="prob mono" id="probTxt">Win probability: 25%</span>
    <span class="stage-pill mono" id="stagePill">STAGE 1 / 4</span>
  </div>
</div>
`,
    css: `
.crm-card {
  width: 454px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 16px 18px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
  display: flex; flex-direction: column; gap: 15px;
}
[data-theme="dark"] .crm-card { box-shadow: 0 20px 50px rgba(0, 0, 0, 0.54); }
.crm-head { display: flex; justify-content: space-between; align-items: flex-start; }
.deal-name { font-size: 14px; font-weight: 600; color: var(--ink); }
.deal-sub { font-size: 11px; color: var(--ink-3); margin-top: 2px; }
.deal-val { font-size: 15px; font-weight: 700; color: var(--ink); }
.pipe { display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px; }
.chev-btn {
  position: relative; height: 38px; border: 0; padding: 0 10px;
  background: var(--card-surface);
  color: var(--ink-2); font-size: 11.5px; font-weight: 600;
  cursor: pointer; overflow: hidden;
  clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 50%, calc(100% - 10px) 100%, 0 100%, 10px 50%);
  transition: color 200ms ease;
}
.chev-btn:first-child {
  clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 50%, calc(100% - 10px) 100%, 0 100%);
  border-radius: 8px 0 0 8px;
}
.chev-btn:last-child {
  clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%, 10px 50%);
  border-radius: 0 8px 8px 0;
}
.chev-btn .fill {
  position: absolute; inset: 0;
  background: var(--accent);
  transform-origin: left center;
  transform: scaleX(0);
  will-change: transform;
}
.chev-btn.won .fill { background: var(--apple-green); }
.chev-btn .lbl { position: relative; z-index: 1; }
.chev-btn.done { color: #fff; }
.crm-foot { display: flex; justify-content: space-between; align-items: center; }
.prob { font-size: 11px; color: var(--ink-2); }
.stage-pill {
  font-size: 10px; font-weight: 600; padding: 3px 8px; border-radius: 999px;
  background: var(--card-surface); border: 1px solid var(--line); color: var(--ink-2);
}
`,
    js: `
const btns = Array.from(document.querySelectorAll('.chev-btn'));
const fills = btns.map((b) => b.querySelector('.fill'));
const probTxt = document.getElementById('probTxt');
const stagePill = document.getElementById('stagePill');
const dealVal = document.getElementById('dealVal');
const probs = [25, 55, 80, 100];
const vals = ['$48,000', '$54,000', '$62,500', '$68,000 ✓'];

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 2600);
const springs = btns.map(() => new FORMA.Spring(0, { stiffness: 240, damping: 24 }));

let current = 0;
let lastAuto = -1;

function setStage(idx) {
  current = ((idx % 4) + 4) % 4;
  btns.forEach((b, i) => {
    const active = i <= current;
    b.classList.toggle('done', active);
    b.classList.toggle('won', current === 3);
    springs[i].set(active ? 1 : 0);
  });
  probTxt.textContent = 'Win probability: ' + probs[current] + '%';
  stagePill.textContent = 'STAGE ' + (current + 1) + ' / 4';
  dealVal.textContent = vals[current];
}

btns.forEach((b) => b.addEventListener('click', () => { idle.markInput(); setStage(Number(b.dataset.i)); }));
setStage(0);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.cycleSpeed) || 1.0;
  if (idle.idle) {
    const step = Math.floor(((t + 0.75) * 0.85 * spd) % 4);
    if (step !== lastAuto) { lastAuto = step; setStage(step); }
  }
  fills.forEach((f, i) => {
    const v = FORMA.clamp(springs[i].step(dt), 0, 1);
    f.style.transform = 'scaleX(' + v.toFixed(3) + ')';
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
    summaryZh: '源列与目标字段通过流光贝塞尔曲线相连，点击即可切换字段映射并重绘光流。',
    summaryEn: 'Interactive source-to-target column mapper connected by glowing animated bezier curves.',
    tags: ['微交互', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'flowSpeed', labelZh: '光流速率', labelEn: 'Wire Flow Speed', type: 'range', defaultValue: 1.1, min: 0.4, max: 2.2, step: 0.1 },
      { key: 'accent', labelZh: '连线主色', labelEn: 'Wire Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="map-card">
  <div class="map-head">
    <span class="mono">leads_q4.csv</span>
    <span class="map-badge mono" id="mapStatus">3 / 3 MAPPED</span>
  </div>
  <div class="map-body" id="mapBody">
    <div class="col-list">
      <button class="node src active" data-s="0" type="button"><span class="mono">full_name</span><i></i></button>
      <button class="node src" data-s="1" type="button"><span class="mono">work_mail</span><i></i></button>
      <button class="node src" data-s="2" type="button"><span class="mono">org_tier</span><i></i></button>
    </div>
    <svg class="wires" id="wires" viewBox="0 0 156 146">
      <path id="bg0" class="w-bg"/><path id="fg0" class="w-fg"/>
      <path id="bg1" class="w-bg"/><path id="fg1" class="w-fg"/>
      <path id="bg2" class="w-bg"/><path id="fg2" class="w-fg"/>
    </svg>
    <div class="col-list">
      <button class="node dst" data-d="0" type="button"><i></i><span>Contact Name</span></button>
      <button class="node dst" data-d="1" type="button"><i></i><span>Email Address</span></button>
      <button class="node dst" data-d="2" type="button"><i></i><span>Plan Tier</span></button>
    </div>
  </div>
</div>
`,
    css: `
.map-card {
  width: 456px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 15px 16px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
}
[data-theme="dark"] .map-card { box-shadow: 0 20px 50px rgba(0, 0, 0, 0.54); }
.map-head {
  display: flex; justify-content: space-between; align-items: center;
  margin-bottom: 12px; font-size: 11.5px; color: var(--ink-2);
}
.map-badge {
  font-size: 10px; font-weight: 600; padding: 3px 8px; border-radius: 999px;
  background: color-mix(in srgb, var(--apple-green) 14%, transparent);
  color: var(--apple-green);
}
.map-body { display: grid; grid-template-columns: 132px 156px 132px; align-items: center; }
.col-list { display: flex; flex-direction: column; gap: 11px; }
.node {
  height: 40px; padding: 0 10px; border-radius: 10px;
  border: 1px solid var(--line);
  background: var(--card-surface);
  color: var(--ink); font-size: 11.5px; font-weight: 500;
  display: flex; align-items: center; justify-content: space-between; gap: 6px;
  cursor: pointer; transition: border-color 180ms ease;
}
.node.active { border-color: var(--accent); background: color-mix(in srgb, var(--accent) 10%, var(--card-bg)); }
.node i {
  width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0;
  background: var(--accent);
  box-shadow: 0 0 8px color-mix(in srgb, var(--accent) 60%, transparent);
}
.wires { width: 156px; height: 146px; overflow: visible; }
.w-bg { fill: none; stroke: var(--line-strong); stroke-width: 2; }
.w-fg { fill: none; stroke: var(--accent); stroke-width: 2.4; stroke-linecap: round; stroke-dasharray: 28 140; }
`,
    js: `
const srcBtns = Array.from(document.querySelectorAll('.node.src'));
const dstBtns = Array.from(document.querySelectorAll('.node.dst'));
const bgs = [0, 1, 2].map((i) => document.getElementById('bg' + i));
const fgs = [0, 1, 2].map((i) => document.getElementById('fg' + i));
const ys = [20, 73, 126];

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 2800);

const presets = [
  [0, 1, 2],
  [1, 0, 2],
  [0, 2, 1],
];
let mapping = [0, 1, 2];
let activeSrc = 0;
let lastPreset = -1;
const ySprings = [0, 1, 2].map((i) => new FORMA.Spring(ys[i], { stiffness: 260, damping: 24 }));

function applyMapping(next) {
  mapping = next.slice();
  mapping.forEach((dstIdx, srcIdx) => ySprings[srcIdx].set(ys[dstIdx]));
}

srcBtns.forEach((b, i) => {
  b.addEventListener('click', () => {
    idle.markInput();
    activeSrc = i;
    srcBtns.forEach((s, idx) => s.classList.toggle('active', idx === activeSrc));
  });
});

dstBtns.forEach((b, dIdx) => {
  b.addEventListener('click', () => {
    idle.markInput();
    const other = mapping.indexOf(dIdx);
    const prev = mapping[activeSrc];
    const next = mapping.slice();
    next[activeSrc] = dIdx;
    if (other !== -1) next[other] = prev;
    applyMapping(next);
  });
});

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.flowSpeed) || 1.1;
  if (idle.idle) {
    const p = Math.floor((t * 0.45) % presets.length);
    if (p !== lastPreset) {
      lastPreset = p;
      applyMapping(presets[p]);
      activeSrc = p % 3;
      srcBtns.forEach((s, idx) => s.classList.toggle('active', idx === activeSrc));
    }
  }
  for (let i = 0; i < 3; i++) {
    const y0 = ys[i];
    const y1 = ySprings[i].step(dt);
    const d = 'M 0 ' + y0 + ' C 74 ' + y0 + ', 82 ' + y1.toFixed(1) + ', 156 ' + y1.toFixed(1);
    bgs[i].setAttribute('d', d);
    fgs[i].setAttribute('d', d);
    fgs[i].style.strokeDashoffset = String(-((t * 95 * spd + i * 48) % 168));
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
    summaryZh: '三档行高切换器以弹簧动画平滑过渡三行微型数据表的紧凑、默认与舒适内边距。',
    summaryEn: 'Switcher smoothly animating a 3-row mini table between Compact, Default, and Comfortable padding.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '行高弹力', labelEn: 'Row Spring', type: 'range', defaultValue: 280, min: 150, max: 460, step: 20 },
      { key: 'accent', labelZh: '高亮色', labelEn: 'Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="tbl-card">
  <div class="tbl-top">
    <span class="tbl-title">Issues · Sprint 24</span>
    <div class="dens-bar" id="densBar">
      <div class="dens-thumb" id="densThumb"></div>
      <button class="d-btn active" data-i="0" type="button">Compact</button>
      <button class="d-btn" data-i="1" type="button">Default</button>
      <button class="d-btn" data-i="2" type="button">Comfy</button>
    </div>
  </div>
  <div class="rows" id="rows">
    <div class="t-row"><span class="id mono">LIN-412</span><span class="t-name">Optical refraction pass</span><span class="pill p1">Active</span></div>
    <div class="t-row"><span class="id mono">LIN-418</span><span class="t-name">Dark stage border tokens</span><span class="pill p2">Review</span></div>
    <div class="t-row"><span class="id mono">LIN-425</span><span class="t-name">Spring velocity handoff</span><span class="pill p3">Done</span></div>
  </div>
</div>
`,
    css: `
.tbl-card {
  width: 446px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 14px 16px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
}
[data-theme="dark"] .tbl-card { box-shadow: 0 20px 50px rgba(0, 0, 0, 0.54); }
.tbl-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
.tbl-title { font-size: 13px; font-weight: 600; color: var(--ink); }
.dens-bar {
  position: relative; display: grid; grid-template-columns: repeat(3, 66px);
  padding: 2.5px; border-radius: 9px;
  background: var(--card-surface); border: 1px solid var(--line);
}
.dens-thumb {
  position: absolute; top: 2.5px; left: 2.5px;
  width: 66px; height: calc(100% - 5px);
  border-radius: 7px; background: var(--card-bg);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  will-change: transform;
}
[data-theme="dark"] .dens-thumb { background: #26262b; }
.d-btn {
  position: relative; z-index: 1; border: 0; background: transparent;
  height: 26px; font-size: 11px; font-weight: 500; color: var(--ink-2); cursor: pointer;
}
.d-btn.active { color: var(--ink); font-weight: 600; }
.rows {
  border: 1px solid var(--line); border-radius: 12px; overflow: hidden;
  background: var(--card-surface);
}
.t-row {
  display: flex; align-items: center; gap: 10px;
  padding: 0 12px; height: 34px;
  background: var(--card-bg);
  border-bottom: 1px solid var(--line);
  font-size: 12px;
}
.t-row:last-child { border-bottom: 0; }
.id { font-size: 10.5px; color: var(--ink-3); width: 58px; }
.t-name { flex: 1; color: var(--ink); font-weight: 500; }
.pill {
  font-size: 10px; font-weight: 600; padding: 2px 8px; border-radius: 999px;
}
.p1 { background: color-mix(in srgb, var(--accent) 14%, transparent); color: var(--accent); }
.p2 { background: rgba(245, 158, 11, 0.15); color: #d97706; }
.p3 { background: rgba(16, 185, 129, 0.15); color: #10b981; }
`,
    js: `
const btns = Array.from(document.querySelectorAll('.d-btn'));
const thumb = document.getElementById('densThumb');
const rows = Array.from(document.querySelectorAll('.t-row'));
const heights = [30, 42, 54];

let params = Object.assign({}, FORMA.params);
const thumbS = new FORMA.Spring(0, { stiffness: 320, damping: 25 });
const rowHS = new FORMA.Spring(30, { stiffness: Number(params.stiffness) || 280, damping: 24 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  rowHS.stiffness = Number(params.stiffness) || 280;
});

const idle = FORMA.createIdleController(stage, 2500);
let mode = 0;
let lastAuto = -1;

function setMode(i) {
  mode = ((i % 3) + 3) % 3;
  btns.forEach((b, idx) => b.classList.toggle('active', idx === mode));
  thumbS.set(mode);
  rowHS.set(heights[mode]);
}

btns.forEach((b) => b.addEventListener('click', () => { idle.markInput(); setMode(Number(b.dataset.i)); }));
setMode(1);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const step = Math.floor(((t + 0.85) * 0.78) % 3);
    if (step !== lastAuto) { lastAuto = step; setMode(step); }
  }
  const tx = thumbS.step(dt);
  thumb.style.transform = 'translateX(' + (tx * 66).toFixed(2) + 'px)';
  const h = rowHS.step(dt);
  rows.forEach((r) => { r.style.height = h.toFixed(1) + 'px'; });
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
    summaryZh: '视图预设筛选胶囊（All / Active / Urgent / Done）以弹簧背板滑移并联动计数与预览。',
    summaryEn: 'Filter tab pills (All / Active / Urgent / Done) with gliding backdrop and live count badges.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '滑移刚度', labelEn: 'Glide Spring', type: 'range', defaultValue: 340, min: 180, max: 520, step: 20 },
      { key: 'accent', labelZh: '激活高亮', labelEn: 'Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="view-card">
  <div class="tabs-bar" id="tabsBar">
    <div class="tab-bg" id="tabBg"></div>
    <button class="v-tab active" data-i="0" type="button"><span>All</span><b class="mono">48</b></button>
    <button class="v-tab" data-i="1" type="button"><span>Active</span><b class="mono">19</b></button>
    <button class="v-tab" data-i="2" type="button"><span>Urgent</span><b class="mono">5</b></button>
    <button class="v-tab" data-i="3" type="button"><span>Done</span><b class="mono">24</b></button>
  </div>
  <div class="view-summary" id="viewSummary">
    <span class="vs-dot" id="vsDot"></span>
    <span class="vs-text" id="vsText">Showing 48 workspace tasks across 4 teams</span>
    <span class="vs-chip mono" id="vsChip">ALL</span>
  </div>
</div>
`,
    css: `
.view-card {
  width: 452px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 15px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
  display: flex; flex-direction: column; gap: 13px;
}
[data-theme="dark"] .view-card { box-shadow: 0 20px 50px rgba(0, 0, 0, 0.54); }
.tabs-bar {
  position: relative;
  display: grid; grid-template-columns: repeat(4, 1fr);
  padding: 4px; border-radius: 13px;
  background: var(--card-surface); border: 1px solid var(--line);
}
.tab-bg {
  position: absolute; top: 4px; left: 4px;
  height: calc(100% - 8px); width: 100px;
  border-radius: 9px;
  background: var(--card-bg);
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.09), 0 0 0 1px var(--line);
  pointer-events: none;
  will-change: transform, width;
}
[data-theme="dark"] .tab-bg { background: #26262c; box-shadow: 0 4px 12px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.1); }
.v-tab {
  position: relative; z-index: 1;
  border: 0; background: transparent; cursor: pointer;
  height: 36px; border-radius: 9px;
  display: flex; align-items: center; justify-content: center; gap: 6px;
  font-size: 12px; font-weight: 500; color: var(--ink-2);
  transition: color 180ms ease;
}
.v-tab b {
  font-size: 10px; font-weight: 600;
  padding: 1px 6px; border-radius: 999px;
  background: var(--line); color: var(--ink-2);
  transition: background-color 180ms ease, color 180ms ease;
}
.v-tab.active { color: var(--ink); font-weight: 600; }
.v-tab.active b { background: color-mix(in srgb, var(--accent) 16%, transparent); color: var(--accent); }
.view-summary {
  display: flex; align-items: center; gap: 9px;
  padding: 10px 12px; border-radius: 11px;
  background: var(--card-surface); border: 1px solid var(--line);
}
.vs-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--accent); flex-shrink: 0; }
.vs-text { font-size: 12px; color: var(--ink-2); flex: 1; }
.vs-chip { font-size: 10px; font-weight: 700; color: var(--ink-3); }
`,
    js: `
const tabs = Array.from(document.querySelectorAll('.v-tab'));
const bar = document.getElementById('tabsBar');
const bg = document.getElementById('tabBg');
const vsDot = document.getElementById('vsDot');
const vsText = document.getElementById('vsText');
const vsChip = document.getElementById('vsChip');

const meta = [
  { text: 'Showing 48 workspace tasks across 4 teams', chip: 'ALL', color: '#0284c7' },
  { text: '19 active issues currently in sprint', chip: 'ACTIVE', color: '#0ea5e9' },
  { text: '5 urgent SLA items needing immediate review', chip: 'URGENT', color: '#ef4444' },
  { text: '24 completed deliverables merged this week', chip: 'DONE', color: '#10b981' },
];

let params = Object.assign({}, FORMA.params);
const xS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 340, damping: 26 });
const wS = new FORMA.Spring(100, { stiffness: Number(params.stiffness) || 340, damping: 26 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  const k = Number(params.stiffness) || 340;
  xS.stiffness = k; wS.stiffness = k;
});

const idle = FORMA.createIdleController(stage, 2500);
let active = 0;
let lastAuto = -1;

function pick(i, snap) {
  active = ((i % 4) + 4) % 4;
  tabs.forEach((t, idx) => t.classList.toggle('active', idx === active));
  const br = bar.getBoundingClientRect();
  const tr = tabs[active].getBoundingClientRect();
  const tx = tr.left - br.left - 4;
  const tw = tr.width;
  if (snap) { xS.snap(tx); wS.snap(tw); }
  else { xS.set(tx); wS.set(tw); }
  const m = meta[active];
  vsText.textContent = m.text;
  vsChip.textContent = m.chip;
  vsDot.style.background = active === 0 ? (params.accent || m.color) : m.color;
}

tabs.forEach((t) => t.addEventListener('click', () => { idle.markInput(); pick(Number(t.dataset.i), false); }));
pick(0, true);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const step = Math.floor(((t + 0.8) * 0.82) % 4);
    if (step !== lastAuto) { lastAuto = step; pick(step, false); }
  }
  const x = xS.step(dt);
  const w = wS.step(dt);
  bg.style.transform = 'translateX(' + x.toFixed(2) + 'px)';
  bg.style.width = Math.max(40, w).toFixed(1) + 'px';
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
    summaryZh: '纵向审计事件节点平滑展开等宽 JSON 变更差异预览，清晰呈现权限与配置变动。',
    summaryEn: 'Vertical timeline event smoothly expanding a structured monospace JSON diff preview.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '展开弹力', labelEn: 'Expand Spring', type: 'range', defaultValue: 260, min: 150, max: 440, step: 20 },
      { key: 'accent', labelZh: '节点高亮', labelEn: 'Node Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="audit-card">
  <div class="rail">
    <span class="r-dot active"></span>
    <span class="r-line"></span>
    <span class="r-dot muted"></span>
  </div>
  <div class="events">
    <div class="ev-box">
      <button class="ev-head" id="evBtn" type="button">
        <span class="ev-tag mono">role.updated</span>
        <span class="ev-who">by <b>maya@acme.io</b></span>
        <span class="ev-time mono">14:22:09Z</span>
        <svg class="ev-chev" id="evChev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
      </button>
      <div class="diff-wrap" id="diffWrap">
        <div class="diff-box mono" id="diffInner">
          <div class="d-ctx">{ "actor": "usr_91f2a", "scope": "billing",</div>
          <div class="d-del">-  "role": "viewer", "mfa_required": false,</div>
          <div class="d-add">+  "role": "admin",  "mfa_required": true,</div>
          <div class="d-ctx">  "ip": "198.51.100.42" }</div>
        </div>
      </div>
    </div>
    <div class="ev-sub">
      <span class="ev-tag muted mono">session.verified</span>
      <span class="ev-who">SSO SAML assertion passed</span>
      <span class="ev-time mono">14:21:54Z</span>
    </div>
  </div>
</div>
`,
    css: `
.audit-card {
  width: 454px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 15px 16px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
  display: flex; gap: 13px;
}
[data-theme="dark"] .audit-card { box-shadow: 0 20px 50px rgba(0, 0, 0, 0.54); }
.rail {
  display: flex; flex-direction: column; align-items: center; padding-top: 9px;
}
.r-dot {
  width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0;
  background: var(--line-strong);
}
.r-dot.active {
  background: var(--accent);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 18%, transparent);
}
.r-line { width: 1.5px; flex: 1; background: var(--line); margin: 5px 0; min-height: 22px; }
.events { flex: 1; display: flex; flex-direction: column; gap: 10px; }
.ev-head {
  width: 100%; border: 0; background: transparent; padding: 3px 0; cursor: pointer;
  display: flex; align-items: center; gap: 8px; text-align: left;
}
.ev-tag {
  font-size: 11px; font-weight: 600; padding: 2px 7px; border-radius: 6px;
  background: color-mix(in srgb, var(--accent) 14%, transparent);
  color: var(--accent);
}
.ev-tag.muted { background: var(--card-surface); color: var(--ink-2); }
.ev-who { font-size: 12px; color: var(--ink-2); flex: 1; }
.ev-who b { color: var(--ink); font-weight: 600; }
.ev-time { font-size: 10.5px; color: var(--ink-3); }
.ev-chev { color: var(--ink-3); will-change: transform; }
.diff-wrap { overflow: hidden; height: 0; opacity: 0; will-change: height, opacity; }
.diff-box {
  margin-top: 8px;
  border-radius: 10px;
  background: var(--card-surface);
  border: 1px solid var(--line);
  padding: 9px 11px;
  font-size: 10.8px; line-height: 1.62;
}
.d-ctx { color: var(--ink-3); }
.d-del { color: #ef4444; background: rgba(239, 68, 68, 0.1); border-radius: 4px; padding: 0 4px; }
.d-add { color: #10b981; background: rgba(16, 185, 129, 0.12); border-radius: 4px; padding: 0 4px; }
.ev-sub { display: flex; align-items: center; gap: 8px; padding-top: 2px; }
`,
    js: `
const evBtn = document.getElementById('evBtn');
const evChev = document.getElementById('evChev');
const diffWrap = document.getElementById('diffWrap');
const diffInner = document.getElementById('diffInner');

let params = Object.assign({}, FORMA.params);
const openS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 260, damping: 24 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  openS.stiffness = Number(params.stiffness) || 260;
});

const idle = FORMA.createIdleController(stage, 2600);
let expanded = true;
let lastAuto = -1;
openS.set(1);

evBtn.addEventListener('click', () => {
  idle.markInput();
  expanded = !expanded;
  openS.set(expanded ? 1 : 0);
});

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const phase = (t % 4.6) < 3.1 ? 1 : 0;
    if (phase !== lastAuto) {
      lastAuto = phase;
      expanded = phase === 1;
      openS.set(expanded ? 1 : 0);
    }
  }
  const v = FORMA.clamp(openS.step(dt), 0, 1.04);
  const fullH = (diffInner.offsetHeight || 90) + 10;
  diffWrap.style.height = Math.max(0, v * fullH).toFixed(1) + 'px';
  diffWrap.style.opacity = FORMA.clamp(v * 1.25, 0, 1).toFixed(3);
  evChev.style.transform = 'rotate(' + (v * 180).toFixed(1) + 'deg)';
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
    summaryZh: '工单响应倒计时胶囊平滑演绎健康绿、预警琥珀到紧急红的色阶与脉冲状态。',
    summaryEn: 'Live countdown pill smoothly transitioning healthy green -> warning amber -> urgent red.',
    tags: ['微交互', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'drainSpeed', labelZh: '倒计时倍率', labelEn: 'Drain Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1 },
      { key: 'pulse', labelZh: '紧急脉冲', labelEn: 'Urgent Pulse', type: 'toggle', defaultValue: true },
    ],
    html: `
<div class="sla-card" id="slaCard">
  <div class="sla-top">
    <div class="tk-meta">
      <span class="tk-id mono">SUP-8921</span>
      <span class="tk-sub">Enterprise SSO timeout on EU-West</span>
    </div>
    <button class="sla-pill" id="slaPill" type="button">
      <span class="sla-dot" id="slaDot"></span>
      <span class="sla-time mono" id="slaTime">14:58</span>
    </button>
  </div>
  <div class="bar-track">
    <div class="bar-fill" id="barFill"></div>
  </div>
  <div class="sla-foot">
    <span class="tier mono" id="tierTxt">SLA HEALTHY · FIRST RESPONSE</span>
    <span class="hint">Click pill to reset</span>
  </div>
</div>
`,
    css: `
.sla-card {
  width: 444px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 16px 18px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
  display: flex; flex-direction: column; gap: 13px;
}
[data-theme="dark"] .sla-card { box-shadow: 0 20px 50px rgba(0, 0, 0, 0.54); }
.sla-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.tk-meta { display: flex; flex-direction: column; gap: 2px; }
.tk-id { font-size: 11px; font-weight: 700; color: var(--ink-3); }
.tk-sub { font-size: 13px; font-weight: 600; color: var(--ink); }
.sla-pill {
  display: inline-flex; align-items: center; gap: 7px;
  height: 34px; padding: 0 12px; border-radius: 999px;
  border: 1px solid rgba(16, 185, 129, 0.35);
  background: rgba(16, 185, 129, 0.12);
  color: #10b981; cursor: pointer;
  transition: background-color 260ms ease, border-color 260ms ease, color 260ms ease;
}
.sla-dot { width: 8px; height: 8px; border-radius: 50%; background: currentColor; }
.sla-time { font-size: 13px; font-weight: 700; }
.bar-track {
  height: 8px; border-radius: 999px;
  background: var(--card-surface); overflow: hidden;
  border: 1px solid var(--line);
}
.bar-fill {
  height: 100%; width: 100%; border-radius: 999px;
  background: #10b981;
  transform-origin: left center;
  will-change: transform;
  transition: background-color 260ms ease;
}
.sla-foot { display: flex; justify-content: space-between; align-items: center; font-size: 10.5px; color: var(--ink-3); }
.tier { font-weight: 600; letter-spacing: 0.04em; }
`,
    js: `
const slaPill = document.getElementById('slaPill');
const slaDot = document.getElementById('slaDot');
const slaTime = document.getElementById('slaTime');
const barFill = document.getElementById('barFill');
const tierTxt = document.getElementById('tierTxt');

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });

const totalSec = 900;
let remain = 0.92;

slaPill.addEventListener('click', () => {
  remain = remain > 0.35 ? 0.22 : 0.98;
});

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const spd = Number(params.drainSpeed) || 1.0;
  remain -= dt * 0.145 * spd;
  if (remain < 0.04) remain = 0.98;

  const secs = Math.max(0, Math.round(remain * totalSec));
  const mm = String(Math.floor(secs / 60)).padStart(2, '0');
  const ss = String(secs % 60).padStart(2, '0');
  slaTime.textContent = mm + ':' + ss;
  barFill.style.transform = 'scaleX(' + remain.toFixed(4) + ')';

  let col = '#10b981';
  let bg = 'rgba(16, 185, 129, 0.12)';
  let bd = 'rgba(16, 185, 129, 0.35)';
  let label = 'SLA HEALTHY · FIRST RESPONSE';
  if (remain < 0.3) {
    col = '#ef4444';
    bg = 'rgba(239, 68, 68, 0.14)';
    bd = 'rgba(239, 68, 68, 0.42)';
    label = 'SLA BREACH IMMINENT · ESCALATE';
  } else if (remain < 0.62) {
    col = '#f59e0b';
    bg = 'rgba(245, 158, 11, 0.14)';
    bd = 'rgba(245, 158, 11, 0.4)';
    label = 'SLA WARNING · ASSIGNING AGENT';
  }
  slaPill.style.color = col;
  slaPill.style.background = bg;
  slaPill.style.borderColor = bd;
  barFill.style.background = col;
  tierTxt.textContent = label;
  tierTxt.style.color = col;

  const doPulse = params.pulse !== false && remain < 0.3;
  const sc = doPulse ? 1 + 0.04 * Math.sin(t * 14) : 1;
  slaPill.style.transform = 'scale(' + sc.toFixed(3) + ')';
  slaDot.style.opacity = doPulse ? String(0.45 + 0.55 * Math.abs(Math.sin(t * 9))) : '1';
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
    summaryZh: '微型表格点击列头 180° 翻转排序箭头，同时以弹簧物理平滑重排数据行位置。',
    summaryEn: 'Mini table headers flipping sort chevrons 180 degrees and smoothly reordering rows.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '重排弹力', labelEn: 'Reorder Spring', type: 'range', defaultValue: 260, min: 140, max: 440, step: 20 },
      { key: 'accent', labelZh: '排序列高亮', labelEn: 'Sort Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="sort-card">
  <div class="s-head">
    <button class="col-btn active" data-col="name" type="button"><span>Account</span><svg class="ch" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg></button>
    <button class="col-btn" data-col="arr" type="button"><span>ARR</span><svg class="ch" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg></button>
    <button class="col-btn" data-col="health" type="button"><span>Health</span><svg class="ch" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg></button>
  </div>
  <div class="s-body" id="sBody">
    <div class="s-row" data-id="0"><span class="rn">Linear Labs</span><span class="mono">$84k</span><span class="hb g mono">98</span></div>
    <div class="s-row" data-id="1"><span class="rn">Raycast Co</span><span class="mono">$126k</span><span class="hb g mono">94</span></div>
    <div class="s-row" data-id="2"><span class="rn">Vercel Inc</span><span class="mono">$210k</span><span class="hb a mono">86</span></div>
    <div class="s-row" data-id="3"><span class="rn">Cron Studio</span><span class="mono">$52k</span><span class="hb g mono">91</span></div>
  </div>
</div>
`,
    css: `
.sort-card {
  width: 440px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 12px 14px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
}
[data-theme="dark"] .sort-card { box-shadow: 0 20px 50px rgba(0, 0, 0, 0.54); }
.s-head {
  display: grid; grid-template-columns: 1.5fr 1fr 0.8fr;
  padding: 4px 8px 9px;
  border-bottom: 1px solid var(--line);
}
.col-btn {
  border: 0; background: transparent; cursor: pointer;
  display: inline-flex; align-items: center; gap: 5px;
  font-size: 11px; font-weight: 600; color: var(--ink-3);
  padding: 3px 4px; border-radius: 6px; width: fit-content;
}
.col-btn.active { color: var(--accent); }
.col-btn .ch { transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease; opacity: 0.4; }
.col-btn.active .ch { opacity: 1; }
.col-btn.asc .ch { transform: rotate(180deg); }
.s-body { position: relative; height: 164px; margin-top: 6px; }
.s-row {
  position: absolute; left: 0; right: 0; top: 0; height: 38px;
  display: grid; grid-template-columns: 1.5fr 1fr 0.8fr; align-items: center;
  padding: 0 10px; border-radius: 10px;
  background: var(--card-surface);
  border: 1px solid var(--line);
  font-size: 12px; color: var(--ink-2);
  will-change: transform;
}
.rn { font-weight: 600; color: var(--ink); }
.hb {
  width: 34px; text-align: center; padding: 2px 0; border-radius: 999px;
  font-size: 11px; font-weight: 700;
}
.hb.g { background: rgba(16, 185, 129, 0.14); color: #10b981; }
.hb.a { background: rgba(245, 158, 11, 0.16); color: #d97706; }
`,
    js: `
const data = [
  { id: 0, name: 'Linear Labs', arr: 84, health: 98 },
  { id: 1, name: 'Raycast Co', arr: 126, health: 94 },
  { id: 2, name: 'Vercel Inc', arr: 210, health: 86 },
  { id: 3, name: 'Cron Studio', arr: 52, health: 91 },
];
const colBtns = Array.from(document.querySelectorAll('.col-btn'));
const rowEls = Array.from(document.querySelectorAll('.s-row'));
let params = Object.assign({}, FORMA.params);
const ySprings = rowEls.map((_, i) => new FORMA.Spring(i * 42, { stiffness: Number(params.stiffness) || 260, damping: 24 }));

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  const k = Number(params.stiffness) || 260;
  ySprings.forEach((s) => (s.stiffness = k));
});

const idle = FORMA.createIdleController(stage, 2600);
let sortCol = 'arr';
let asc = false;
let lastAuto = -1;

function applySort(col, isAsc) {
  sortCol = col;
  asc = isAsc;
  colBtns.forEach((b) => {
    const isThis = b.dataset.col === sortCol;
    b.classList.toggle('active', isThis);
    b.classList.toggle('asc', isThis && asc);
  });
  const sorted = data.slice().sort((a, b) => {
    const va = a[sortCol], vb = b[sortCol];
    const cmp = typeof va === 'string' ? va.localeCompare(vb) : va - vb;
    return asc ? cmp : -cmp;
  });
  sorted.forEach((item, rank) => {
    ySprings[item.id].set(rank * 42);
  });
}

colBtns.forEach((b) => {
  b.addEventListener('click', () => {
    idle.markInput();
    const c = b.dataset.col;
    applySort(c, c === sortCol ? !asc : false);
  });
});

applySort('arr', false);

const seq = [
  ['arr', false],
  ['arr', true],
  ['health', false],
  ['name', true],
];

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const step = Math.floor((t * 0.58) % seq.length);
    if (step !== lastAuto) {
      lastAuto = step;
      applySort(seq[step][0], seq[step][1]);
    }
  }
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
    summaryZh: '勾选数据行即时弹升暗黑底部批量操作浮条，伴随实时选中计数与快速清空。',
    summaryEn: 'Checkable rows raising a sleek dark floating bulk-action bar with count badge.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '弹升刚度', labelEn: 'Rise Spring', type: 'range', defaultValue: 320, min: 160, max: 500, step: 20 },
      { key: 'accent', labelZh: '选中高亮', labelEn: 'Select Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="bulk-shell">
  <div class="b-rows" id="bRows">
    <button class="b-row" data-i="0" type="button"><span class="chk"><i></i></span><span class="b-lbl">Export Q4 Billing Ledger</span><span class="b-tag mono">PDF</span></button>
    <button class="b-row" data-i="1" type="button"><span class="chk"><i></i></span><span class="b-lbl">Sync Stripe Webhook Keys</span><span class="b-tag mono">API</span></button>
    <button class="b-row" data-i="2" type="button"><span class="chk"><i></i></span><span class="b-lbl">Archive Legacy Sandboxes</span><span class="b-tag mono">OPS</span></button>
  </div>
  <div class="float-bar" id="floatBar">
    <span class="cnt-badge mono" id="cntBadge">2</span>
    <span class="f-txt">selected</span>
    <span class="f-sep"></span>
    <button class="f-act" id="actArchive" type="button">Archive</button>
    <button class="f-act" id="actAssign" type="button">Assign</button>
    <button class="f-clr" id="actClear" type="button">✕</button>
  </div>
</div>
`,
    css: `
.bulk-shell {
  position: relative;
  width: 438px; height: 224px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 14px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}
[data-theme="dark"] .bulk-shell { box-shadow: 0 20px 50px rgba(0, 0, 0, 0.54); }
.b-rows { display: flex; flex-direction: column; gap: 8px; }
.b-row {
  width: 100%; height: 44px; padding: 0 12px; border-radius: 11px;
  border: 1px solid var(--line);
  background: var(--card-surface);
  display: flex; align-items: center; gap: 11px; cursor: pointer;
  transition: border-color 180ms ease, background-color 180ms ease;
}
.b-row.checked {
  border-color: color-mix(in srgb, var(--accent) 48%, var(--line));
  background: color-mix(in srgb, var(--accent) 9%, var(--card-bg));
}
.chk {
  width: 18px; height: 18px; border-radius: 6px;
  border: 1.5px solid var(--line-strong);
  display: grid; place-items: center;
  transition: background-color 160ms ease, border-color 160ms ease;
}
.b-row.checked .chk { background: var(--accent); border-color: var(--accent); }
.chk i {
  width: 9px; height: 5px; border-left: 2px solid #fff; border-bottom: 2px solid #fff;
  transform: rotate(-45deg) scale(0); margin-top: -2px;
  transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
}
.b-row.checked .chk i { transform: rotate(-45deg) scale(1); }
.b-lbl { flex: 1; text-align: left; font-size: 12.5px; font-weight: 500; color: var(--ink); }
.b-tag { font-size: 10px; color: var(--ink-3); padding: 2px 7px; border-radius: 6px; background: var(--card-bg); border: 1px solid var(--line); }
.float-bar {
  position: absolute; left: 50%; bottom: 14px;
  display: flex; align-items: center; gap: 8px;
  padding: 7px 10px 7px 8px;
  border-radius: 999px;
  background: #141519; color: #f5f5f7;
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.35);
  will-change: transform, opacity;
}
.cnt-badge {
  min-width: 24px; height: 24px; padding: 0 6px; border-radius: 999px;
  background: var(--accent); color: #fff;
  font-size: 11.5px; font-weight: 700;
  display: grid; place-items: center;
}
.f-txt { font-size: 12px; color: #d4d4d8; font-weight: 500; }
.f-sep { width: 1px; height: 16px; background: rgba(255,255,255,0.14); margin: 0 2px; }
.f-act {
  border: 0; background: rgba(255,255,255,0.1); color: #fff;
  height: 26px; padding: 0 10px; border-radius: 999px;
  font-size: 11px; font-weight: 600; cursor: pointer;
}
.f-act:hover { background: rgba(255,255,255,0.18); }
.f-clr {
  border: 0; background: transparent; color: #a1a1aa;
  width: 24px; height: 24px; border-radius: 50%; cursor: pointer; font-size: 11px;
}
`,
    js: `
const rows = Array.from(document.querySelectorAll('.b-row'));
const floatBar = document.getElementById('floatBar');
const cntBadge = document.getElementById('cntBadge');
const actClear = document.getElementById('actClear');

let params = Object.assign({}, FORMA.params);
const barS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 320, damping: 24 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  barS.stiffness = Number(params.stiffness) || 320;
});

const idle = FORMA.createIdleController(stage, 2600);
const selected = [false, false, false];
let lastAuto = -1;

function sync() {
  let c = 0;
  rows.forEach((r, i) => {
    r.classList.toggle('checked', selected[i]);
    if (selected[i]) c++;
  });
  cntBadge.textContent = String(Math.max(1, c));
  barS.set(c > 0 ? 1 : 0);
}

rows.forEach((r, i) => {
  r.addEventListener('click', () => {
    idle.markInput();
    selected[i] = !selected[i];
    sync();
  });
});

actClear.addEventListener('click', () => {
  idle.markInput();
  selected[0] = selected[1] = selected[2] = false;
  sync();
});

const states = [
  [true, false, false],
  [true, true, false],
  [true, true, true],
  [false, false, false],
];

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const step = Math.floor((t * 0.72) % states.length);
    if (step !== lastAuto) {
      lastAuto = step;
      for (let i = 0; i < 3; i++) selected[i] = states[step][i];
      sync();
    }
  }
  const v = barS.step(dt);
  const y = (1 - v) * 62;
  floatBar.style.transform = 'translateX(-50%) translateY(' + y.toFixed(1) + 'px) scale(' + (0.9 + 0.1 * v).toFixed(3) + ')';
  floatBar.style.opacity = FORMA.clamp(v * 1.3, 0, 1).toFixed(3);
  floatBar.style.pointerEvents = v > 0.4 ? 'auto' : 'none';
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
    summaryZh: '表格内状态胶囊零布局偏移弹出紧凑下拉菜单，丝滑切换 Todo / In Progress / Shipped。',
    summaryEn: 'Status pill opening a compact zero-shift inline dropdown (Todo / In Progress / Shipped).',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '弹出弹力', labelEn: 'Menu Spring', type: 'range', defaultValue: 340, min: 180, max: 520, step: 20 },
      { key: 'accent', labelZh: '进行中色调', labelEn: 'Progress Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="cell-stage">
  <div class="mini-row">
    <span class="m-id mono">ENG-209</span>
    <span class="m-title">Zero-shift inline table status</span>
    <div class="st-wrap">
      <button class="st-pill" id="stPill" type="button">
        <span class="st-dot" id="stDot"></span>
        <span id="stLbl">In Progress</span>
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
      </button>
      <div class="st-menu" id="stMenu">
        <button class="st-opt" data-s="0" type="button"><i style="background:#64748b"></i><span>Todo</span></button>
        <button class="st-opt" data-s="1" type="button"><i style="background:var(--accent)"></i><span>In Progress</span></button>
        <button class="st-opt" data-s="2" type="button"><i style="background:#10b981"></i><span>Shipped</span></button>
      </div>
    </div>
  </div>
</div>
`,
    css: `
.cell-stage {
  width: 446px; height: 224px;
  display: flex; align-items: flex-start; justify-content: center;
  padding-top: 34px;
}
.mini-row {
  width: 100%; height: 54px; padding: 0 14px;
  border-radius: 15px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.08);
  display: flex; align-items: center; gap: 10px;
}
[data-theme="dark"] .mini-row { box-shadow: 0 18px 46px rgba(0, 0, 0, 0.52); }
.m-id { font-size: 11px; color: var(--ink-3); font-weight: 600; }
.m-title { flex: 1; font-size: 12.5px; font-weight: 600; color: var(--ink); }
.st-wrap { position: relative; }
.st-pill {
  height: 30px; min-width: 116px; padding: 0 10px;
  border-radius: 999px;
  border: 1px solid var(--line-strong);
  background: var(--card-surface);
  color: var(--ink); font-size: 11.5px; font-weight: 600;
  display: inline-flex; align-items: center; justify-content: space-between; gap: 6px;
  cursor: pointer;
}
.st-dot { width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0; }
.st-menu {
  position: absolute; right: 0; top: 36px; width: 146px;
  background: var(--card-bg);
  border: 1px solid var(--line-strong);
  border-radius: 13px; padding: 5px;
  box-shadow: 0 16px 38px rgba(0, 0, 0, 0.14);
  transform-origin: top right;
  will-change: transform, opacity;
  z-index: 5;
}
[data-theme="dark"] .st-menu { background: #1c1c21; box-shadow: 0 20px 46px rgba(0, 0, 0, 0.62); }
.st-opt {
  width: 100%; height: 32px; padding: 0 9px; border-radius: 8px;
  border: 0; background: transparent; cursor: pointer;
  display: flex; align-items: center; gap: 8px;
  font-size: 12px; font-weight: 500; color: var(--ink);
  transition: background-color 140ms ease;
}
.st-opt:hover, .st-opt.active { background: var(--card-surface); font-weight: 600; }
.st-opt i { width: 8px; height: 8px; border-radius: 50%; }
`,
    js: `
const statuses = [
  { label: 'Todo', color: '#64748b' },
  { label: 'In Progress', color: 'var(--accent)' },
  { label: 'Shipped', color: '#10b981' },
];
const stPill = document.getElementById('stPill');
const stDot = document.getElementById('stDot');
const stLbl = document.getElementById('stLbl');
const stMenu = document.getElementById('stMenu');
const opts = Array.from(document.querySelectorAll('.st-opt'));

let params = Object.assign({}, FORMA.params);
const openS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 340, damping: 24 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  openS.stiffness = Number(params.stiffness) || 340;
});

const idle = FORMA.createIdleController(stage, 2600);
let current = 1;
let menuOpen = false;
let lastStep = -1;

function setStatus(i) {
  current = ((i % 3) + 3) % 3;
  stLbl.textContent = statuses[current].label;
  stDot.style.background = statuses[current].color;
  opts.forEach((o, idx) => o.classList.toggle('active', idx === current));
}

function setMenu(v) {
  menuOpen = v;
  openS.set(menuOpen ? 1 : 0);
}

stPill.addEventListener('click', () => { idle.markInput(); setMenu(!menuOpen); });
opts.forEach((o) => {
  o.addEventListener('click', () => {
    idle.markInput();
    setStatus(Number(o.dataset.s));
    setMenu(false);
  });
});

setStatus(1);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const step = Math.floor(((t + 0.65) * 0.9) % 6);
    if (step !== lastStep) {
      lastStep = step;
      if (step % 2 === 1) setMenu(true);
      else { setStatus(step / 2); setMenu(false); }
    }
  }
  const v = openS.step(dt);
  stMenu.style.transform = 'scale(' + (0.86 + 0.14 * v).toFixed(3) + ') translateY(' + ((1 - v) * -6).toFixed(1) + 'px)';
  stMenu.style.opacity = FORMA.clamp(v, 0, 1).toFixed(3);
  stMenu.style.pointerEvents = v > 0.3 ? 'auto' : 'none';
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
    summaryZh: '精炼开关面板以弹簧拨动控制可见数据列，实时驱动表头列预览平滑收展。',
    summaryEn: 'Popover toggling visible columns with crisp spring switches and live header preview.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '开关刚度', labelEn: 'Switch Spring', type: 'range', defaultValue: 340, min: 180, max: 520, step: 20 },
      { key: 'accent', labelZh: '启用开关色', labelEn: 'Toggle Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="col-wrap">
  <div class="preview-bar" id="prevBar">
    <span class="p-col fixed">Name</span>
    <span class="p-col" data-k="0">Status</span>
    <span class="p-col" data-k="1">Owner</span>
    <span class="p-col" data-k="2">MRR</span>
    <span class="p-col" data-k="3">Region</span>
  </div>
  <div class="menu-card">
    <div class="mc-head"><span>Visible Columns</span><span class="mono" id="visCount">4 / 5</span></div>
    <button class="sw-row" data-k="0" type="button"><span>Status</span><span class="sw on"><i></i></span></button>
    <button class="sw-row" data-k="1" type="button"><span>Owner</span><span class="sw on"><i></i></span></button>
    <button class="sw-row" data-k="2" type="button"><span>MRR</span><span class="sw on"><i></i></span></button>
    <button class="sw-row" data-k="3" type="button"><span>Region</span><span class="sw"><i></i></span></button>
  </div>
</div>
`,
    css: `
.col-wrap {
  width: 440px;
  display: flex; flex-direction: column; align-items: center; gap: 11px;
}
.preview-bar {
  width: 100%; height: 38px; padding: 0 8px;
  border-radius: 12px;
  background: var(--card-bg); border: 1px solid var(--line);
  display: flex; align-items: center; gap: 6px;
  overflow: hidden;
}
.p-col {
  height: 24px; padding: 0 10px; border-radius: 7px;
  background: var(--card-surface); border: 1px solid var(--line);
  font-size: 11px; font-weight: 600; color: var(--ink-2);
  display: inline-flex; align-items: center; justify-content: center;
  white-space: nowrap; overflow: hidden;
  transition: max-width 280ms cubic-bezier(0.22,1,0.36,1), opacity 220ms ease, padding 260ms ease, margin 260ms ease;
  max-width: 90px;
}
.p-col.fixed { color: var(--ink); background: color-mix(in srgb, var(--accent) 12%, var(--card-surface)); border-color: color-mix(in srgb, var(--accent) 30%, transparent); }
.p-col.off { max-width: 0; opacity: 0; padding: 0; border-width: 0; margin: 0 -3px; }
.menu-card {
  width: 244px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: 10px 12px;
  box-shadow: 0 16px 38px rgba(0, 0, 0, 0.09);
  display: flex; flex-direction: column; gap: 4px;
}
[data-theme="dark"] .menu-card { box-shadow: 0 20px 48px rgba(0, 0, 0, 0.56); }
.mc-head {
  display: flex; justify-content: space-between;
  font-size: 10.5px; font-weight: 700; color: var(--ink-3);
  padding: 2px 4px 6px; border-bottom: 1px solid var(--line); margin-bottom: 2px;
}
.sw-row {
  height: 32px; padding: 0 4px; border: 0; background: transparent; cursor: pointer;
  display: flex; align-items: center; justify-content: space-between;
  font-size: 12.5px; font-weight: 500; color: var(--ink);
}
.sw {
  position: relative; width: 34px; height: 20px; border-radius: 999px;
  background: var(--line-strong);
  transition: background-color 200ms ease;
}
.sw.on { background: var(--accent); }
.sw i {
  position: absolute; top: 2px; left: 2px;
  width: 16px; height: 16px; border-radius: 50%;
  background: #fff; box-shadow: 0 2px 5px rgba(0,0,0,0.2);
  will-change: transform;
}
`,
    js: `
const swRows = Array.from(document.querySelectorAll('.sw-row'));
const swEls = swRows.map((r) => r.querySelector('.sw'));
const knobs = swRows.map((r) => r.querySelector('.sw i'));
const prevCols = Array.from(document.querySelectorAll('.p-col[data-k]'));
const visCount = document.getElementById('visCount');

let params = Object.assign({}, FORMA.params);
const state = [true, true, true, false];
const springs = state.map((s) => new FORMA.Spring(s ? 1 : 0, { stiffness: Number(params.stiffness) || 340, damping: 24 }));

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  const k = Number(params.stiffness) || 340;
  springs.forEach((s) => (s.stiffness = k));
});

const idle = FORMA.createIdleController(stage, 2600);
let lastAuto = -1;

function sync() {
  let n = 1;
  state.forEach((on, i) => {
    if (on) n++;
    swEls[i].classList.toggle('on', on);
    prevCols[i].classList.toggle('off', !on);
    springs[i].set(on ? 1 : 0);
  });
  visCount.textContent = n + ' / 5';
}

swRows.forEach((r, i) => {
  r.addEventListener('click', () => {
    idle.markInput();
    state[i] = !state[i];
    sync();
  });
});

sync();

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const step = Math.floor((t + 0.72) * 0.9);
    if (step !== lastAuto) {
      lastAuto = step;
      const idx = step % 4;
      state[idx] = !state[idx];
      sync();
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
    summaryZh: '0 至 10 评分条具备邻近磁吸抬升反馈，实时切换 Detractor / Passive / Promoter 语义标签。',
    summaryEn: '0-10 rating strip with magnetic hover lift and dynamic Detractor/Passive/Promoter pill.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'lift', labelZh: '磁吸抬升', labelEn: 'Magnetic Lift', type: 'range', defaultValue: 9, min: 4, max: 14, step: 1 },
      { key: 'accent', labelZh: '推荐者高亮', labelEn: 'Promoter Color', type: 'color', defaultValue: '#10b981' },
    ],
    html: `
<div class="nps-card">
  <div class="nps-head">
    <span class="nps-q">How likely are you to recommend Forma?</span>
    <span class="nps-badge mono" id="npsBadge">PROMOTER · 9</span>
  </div>
  <div class="nps-strip" id="npsStrip"></div>
  <div class="nps-scale"><span>Not likely</span><span>Extremely likely</span></div>
</div>
`,
    css: `
.nps-card {
  width: 454px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 18px 16px 15px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
  display: flex; flex-direction: column; gap: 15px;
}
[data-theme="dark"] .nps-card { box-shadow: 0 20px 50px rgba(0, 0, 0, 0.54); }
.nps-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
.nps-q { font-size: 12.5px; font-weight: 600; color: var(--ink); }
.nps-badge {
  font-size: 10px; font-weight: 700; padding: 3px 9px; border-radius: 999px;
  white-space: nowrap;
}
.nps-strip { display: grid; grid-template-columns: repeat(11, 1fr); gap: 5px; padding-top: 6px; }
.n-btn {
  height: 36px; border-radius: 9px;
  border: 1px solid var(--line);
  background: var(--card-surface);
  color: var(--ink-2); font-size: 12px; font-weight: 600;
  cursor: pointer; will-change: transform;
  transition: background-color 160ms ease, color 160ms ease, border-color 160ms ease;
}
.n-btn.sel { color: #fff; border-color: transparent; }
.nps-scale { display: flex; justify-content: space-between; font-size: 10.5px; color: var(--ink-3); }
`,
    js: `
const strip = document.getElementById('npsStrip');
const badge = document.getElementById('npsBadge');
const btns = [];
for (let i = 0; i <= 10; i++) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'n-btn mono';
  b.textContent = String(i);
  strip.appendChild(b);
  btns.push(b);
}

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); updateVisuals(); });

const idle = FORMA.createIdleController(stage, 2400);
const liftS = btns.map(() => new FORMA.Spring(0, { stiffness: 360, damping: 20 }));
let selected = 9;
let hoverIdx = -1;

function colorFor(score) {
  if (score <= 6) return '#ef4444';
  if (score <= 8) return '#f59e0b';
  return params.accent || '#10b981';
}

function updateVisuals() {
  const col = colorFor(selected);
  const tier = selected <= 6 ? 'DETRACTOR' : selected <= 8 ? 'PASSIVE' : 'PROMOTER';
  badge.textContent = tier + ' · ' + selected;
  badge.style.color = col;
  badge.style.background = col + '22';
  btns.forEach((b, i) => {
    const isSel = i === selected;
    b.classList.toggle('sel', isSel);
    b.style.background = isSel ? col : '';
  });
}

btns.forEach((b, i) => {
  b.addEventListener('pointerenter', () => { idle.markInput(); hoverIdx = i; });
  b.addEventListener('click', () => { idle.markInput(); selected = i; updateVisuals(); });
});
strip.addEventListener('pointerleave', () => { hoverIdx = -1; });
updateVisuals();

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  const maxLift = Number(params.lift) || 9;
  let focus = hoverIdx;
  if (idle.idle) {
    focus = ((Math.sin(t * 1.1) * 0.5 + 0.5) * 10);
    const autoSel = Math.round(focus);
    if (autoSel !== selected) { selected = autoSel; updateVisuals(); }
  }
  btns.forEach((b, i) => {
    let target = 0;
    if (focus >= 0) {
      const dist = Math.abs(i - focus);
      if (dist < 2.2) target = Math.cos((dist / 2.2) * Math.PI * 0.5) * maxLift;
    }
    liftS[i].set(target);
    const y = liftS[i].step(dt);
    const sc = 1 + (y / maxLift) * 0.12;
    b.style.transform = 'translateY(' + (-y).toFixed(2) + 'px) scale(' + sc.toFixed(3) + ')';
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
    summaryZh: '四枚极简几何矢量表情在选中时平滑形变嘴角曲线并滑动高亮光晕。',
    summaryEn: 'Four geometric vector mood faces smoothly morphing expression and highlight on pick.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '形变弹力', labelEn: 'Morph Spring', type: 'range', defaultValue: 300, min: 160, max: 480, step: 20 },
      { key: 'accent', labelZh: '愉悦主色', labelEn: 'Happy Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="mood-card">
  <div class="mood-title">Rate this release</div>
  <div class="mood-bar" id="moodBar">
    <div class="m-ring" id="mRing"></div>
    <button class="m-btn" data-i="0" type="button"><svg width="30" height="30" viewBox="0 0 32 32"><circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="11.5" cy="13.5" r="1.6" fill="currentColor"/><circle cx="20.5" cy="13.5" r="1.6" fill="currentColor"/><path d="M10.5 21.5 Q16 16.5 21.5 21.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
    <button class="m-btn" data-i="1" type="button"><svg width="30" height="30" viewBox="0 0 32 32"><circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="11.5" cy="13.5" r="1.6" fill="currentColor"/><circle cx="20.5" cy="13.5" r="1.6" fill="currentColor"/><path d="M11 20 Q16 20 21 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
    <button class="m-btn" data-i="2" type="button"><svg width="30" height="30" viewBox="0 0 32 32"><circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="11.5" cy="13.5" r="1.6" fill="currentColor"/><circle cx="20.5" cy="13.5" r="1.6" fill="currentColor"/><path d="M10.5 19 Q16 23.5 21.5 19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
    <button class="m-btn" data-i="3" type="button"><svg width="30" height="30" viewBox="0 0 32 32"><circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="11.5" cy="13" r="1.7" fill="currentColor"/><circle cx="20.5" cy="13" r="1.7" fill="currentColor"/><path d="M9.5 18 Q16 26 22.5 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
  </div>
  <div class="mood-lbl" id="moodLbl">Delighted · Thank you!</div>
</div>
`,
    css: `
.mood-card {
  padding: 18px 24px;
  border-radius: 22px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
  display: flex; flex-direction: column; align-items: center; gap: 13px;
}
[data-theme="dark"] .mood-card { box-shadow: 0 20px 50px rgba(0, 0, 0, 0.54); }
.mood-title { font-size: 12.5px; font-weight: 600; color: var(--ink-2); }
.mood-bar {
  position: relative;
  display: flex; align-items: center; gap: 10px;
  padding: 6px; border-radius: 999px;
  background: var(--card-surface); border: 1px solid var(--line);
}
.m-ring {
  position: absolute; top: 6px; left: 6px;
  width: 48px; height: 48px; border-radius: 50%;
  background: var(--card-bg);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.12), 0 0 0 2px var(--accent);
  pointer-events: none;
  will-change: transform;
}
[data-theme="dark"] .m-ring { background: #26262c; }
.m-btn {
  position: relative; z-index: 1;
  width: 48px; height: 48px; border-radius: 50%;
  border: 0; background: transparent; cursor: pointer;
  display: grid; place-items: center;
  color: var(--ink-3);
  will-change: transform;
  transition: color 200ms ease;
}
.mood-lbl { font-size: 12px; font-weight: 600; color: var(--ink); }
`,
    js: `
const moods = [
  { label: 'Frustrated · Tell us what broke', color: '#ef4444' },
  { label: 'Neutral · Room to polish', color: '#f59e0b' },
  { label: 'Good · Smooth workflow', color: '#10b981' },
  { label: 'Delighted · Loved the motion!', color: '#0284c7' },
];
const btns = Array.from(document.querySelectorAll('.m-btn'));
const ring = document.getElementById('mRing');
const lbl = document.getElementById('moodLbl');

let params = Object.assign({}, FORMA.params);
const xS = new FORMA.Spring(3 * 58, { stiffness: Number(params.stiffness) || 300, damping: 23 });
const scS = btns.map(() => new FORMA.Spring(1, { stiffness: 360, damping: 18 }));

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  xS.stiffness = Number(params.stiffness) || 300;
});

const idle = FORMA.createIdleController(stage, 2500);
let sel = 3;
let lastAuto = -1;

function pick(i) {
  sel = ((i % 4) + 4) % 4;
  xS.set(sel * 58);
  const col = sel === 3 ? (params.accent || moods[sel].color) : moods[sel].color;
  ring.style.boxShadow = '0 4px 14px rgba(0,0,0,0.12), 0 0 0 2px ' + col;
  lbl.textContent = moods[sel].label;
  lbl.style.color = col;
  btns.forEach((b, idx) => {
    b.style.color = idx === sel ? col : '';
    scS[idx].set(idx === sel ? 1.14 : 0.94);
    if (idx === sel) scS[idx].impulse(2.6);
  });
}

btns.forEach((b) => b.addEventListener('click', () => { idle.markInput(); pick(Number(b.dataset.i)); }));
pick(3);

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const step = Math.floor((t * 0.72) % 4);
    if (step !== lastAuto) { lastAuto = step; pick(step); }
  }
  const x = xS.step(dt);
  ring.style.transform = 'translateX(' + x.toFixed(2) + 'px)';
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
    summaryZh: '紧凑的 3/4 Setup 引导胶囊平滑展开可勾选任务行，完成瞬间联动环形进度与庆祝反馈。',
    summaryEn: 'Compact 3/4 Setup pill unfolding interactive animated checklist rows.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '展开刚度', labelEn: 'Expand Spring', type: 'range', defaultValue: 260, min: 150, max: 440, step: 20 },
      { key: 'accent', labelZh: '完成主色', labelEn: 'Progress Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="ob-shell">
  <button class="ob-pill" id="obPill" type="button">
    <svg class="ring-svg" width="24" height="24" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="9" fill="none" stroke="var(--line-strong)" stroke-width="2.5"/>
      <circle id="ringArc" cx="12" cy="12" r="9" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" transform="rotate(-90 12 12)"/>
    </svg>
    <span class="ob-title">Workspace Setup</span>
    <span class="ob-cnt mono" id="obCnt">3/4</span>
    <svg class="ob-chev" id="obChev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="6 9 12 15 18 9"/></svg>
  </button>
  <div class="ob-list" id="obList">
    <div class="ob-inner" id="obInner">
      <button class="ob-row done" data-i="0" type="button"><span class="ck">✓</span><span>Create organization workspace</span></button>
      <button class="ob-row done" data-i="1" type="button"><span class="ck">✓</span><span>Connect GitHub repository</span></button>
      <button class="ob-row done" data-i="2" type="button"><span class="ck">✓</span><span>Invite design reviewers</span></button>
      <button class="ob-row" data-i="3" type="button"><span class="ck">✓</span><span>Enable production webhook</span></button>
    </div>
  </div>
</div>
`,
    css: `
.ob-shell {
  width: 396px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 10px 12px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
}
[data-theme="dark"] .ob-shell { box-shadow: 0 20px 50px rgba(0, 0, 0, 0.54); }
.ob-pill {
  width: 100%; border: 0; background: transparent; cursor: pointer;
  display: flex; align-items: center; gap: 10px; padding: 4px 2px;
}
.ob-title { font-size: 13px; font-weight: 600; color: var(--ink); flex: 1; text-align: left; }
.ob-cnt {
  font-size: 11px; font-weight: 700; padding: 3px 8px; border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 14%, transparent); color: var(--accent);
}
.ob-chev { color: var(--ink-3); will-change: transform; }
.ob-list { overflow: hidden; height: 0; opacity: 0; will-change: height, opacity; }
.ob-inner { display: flex; flex-direction: column; gap: 6px; padding-top: 10px; }
.ob-row {
  height: 36px; padding: 0 10px; border-radius: 10px;
  border: 1px solid var(--line); background: var(--card-surface);
  display: flex; align-items: center; gap: 10px; cursor: pointer;
  font-size: 12px; font-weight: 500; color: var(--ink);
  transition: opacity 180ms ease;
}
.ob-row .ck {
  width: 18px; height: 18px; border-radius: 50%;
  border: 1.5px solid var(--line-strong);
  display: grid; place-items: center;
  font-size: 10px; font-weight: 700; color: transparent;
  transition: background-color 180ms ease, color 180ms ease, border-color 180ms ease;
}
.ob-row.done .ck { background: var(--apple-green); border-color: var(--apple-green); color: #fff; }
.ob-row.done span:last-child { color: var(--ink-3); text-decoration: line-through; }
`,
    js: `
const obPill = document.getElementById('obPill');
const obList = document.getElementById('obList');
const obInner = document.getElementById('obInner');
const obChev = document.getElementById('obChev');
const obCnt = document.getElementById('obCnt');
const ringArc = document.getElementById('ringArc');
const rows = Array.from(document.querySelectorAll('.ob-row'));
const C = 2 * Math.PI * 9;
ringArc.style.strokeDasharray = C.toFixed(2);

let params = Object.assign({}, FORMA.params);
const openS = new FORMA.Spring(1, { stiffness: Number(params.stiffness) || 260, damping: 24 });
const arcS = new FORMA.Spring(0.75, { stiffness: 220, damping: 24 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  openS.stiffness = Number(params.stiffness) || 260;
});

const idle = FORMA.createIdleController(stage, 2600);
const done = [true, true, true, false];
let open = true;
let lastAuto = -1;

function sync() {
  let c = 0;
  rows.forEach((r, i) => { r.classList.toggle('done', done[i]); if (done[i]) c++; });
  obCnt.textContent = c + '/4';
  arcS.set(c / 4);
}

obPill.addEventListener('click', () => { idle.markInput(); open = !open; openS.set(open ? 1 : 0); });
rows.forEach((r, i) => {
  r.addEventListener('click', () => { idle.markInput(); done[i] = !done[i]; sync(); });
});

sync();

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const step = Math.floor(((t + 0.9) * 0.78) % 4);
    if (step !== lastAuto) {
      lastAuto = step;
      if (step === 0) { open = true; openS.set(1); done[3] = false; sync(); }
      else if (step === 1) { done[3] = true; sync(); }
      else if (step === 2) { open = false; openS.set(0); }
      else { open = true; openS.set(1); }
    }
  }
  const v = FORMA.clamp(openS.step(dt), 0, 1.04);
  const fullH = obInner.offsetHeight || 170;
  obList.style.height = Math.max(0, v * fullH).toFixed(1) + 'px';
  obList.style.opacity = FORMA.clamp(v * 1.25, 0, 1).toFixed(3);
  obChev.style.transform = 'rotate(' + (v * 180).toFixed(1) + 'deg)';
  const p = FORMA.clamp(arcS.step(dt), 0, 1);
  ringArc.style.strokeDashoffset = (C * (1 - p)).toFixed(2);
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
    summaryZh: '编辑感邀请卡片集成一键复制形变按钮与里程碑奖励进度条动效。',
    summaryEn: 'Editorial invite card with one-click copy morph and animated milestone reward bar.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'invites', labelZh: '当前邀请数', labelEn: 'Invites Count', type: 'range', defaultValue: 3, min: 1, max: 5, step: 1 },
      { key: 'accent', labelZh: '奖励高亮色', labelEn: 'Reward Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="ref-card">
  <div class="ref-top">
    <div>
      <div class="ref-eyebrow">REFERRAL REWARDS</div>
      <div class="ref-title">Give 1 month Pro, earn $50 credit</div>
    </div>
    <span class="credit-pill mono" id="creditPill">$150</span>
  </div>
  <div class="link-row">
    <span class="link-url mono">forma.app/r/elena-8x2q</span>
    <button class="ref-copy" id="refCopy" type="button">Copy Invite</button>
  </div>
  <div class="mile-wrap">
    <div class="mile-track"><div class="mile-fill" id="mileFill"></div></div>
    <div class="mile-meta">
      <span id="mileTxt">3 of 5 friends joined</span>
      <span class="mono">Next: Team Seat</span>
    </div>
  </div>
</div>
`,
    css: `
.ref-card {
  width: 444px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-radius: 20px;
  padding: 18px;
  box-shadow: 0 16px 42px rgba(0, 0, 0, 0.08);
  display: flex; flex-direction: column; gap: 14px;
}
[data-theme="dark"] .ref-card { box-shadow: 0 20px 52px rgba(0, 0, 0, 0.55); }
.ref-top { display: flex; justify-content: space-between; align-items: flex-start; }
.ref-eyebrow { font-size: 10px; font-weight: 700; letter-spacing: 0.08em; color: var(--accent); }
.ref-title { font-size: 14.5px; font-weight: 600; color: var(--ink); margin-top: 3px; letter-spacing: -0.01em; }
.credit-pill {
  padding: 5px 11px; border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 14%, transparent);
  color: var(--accent); font-size: 13px; font-weight: 700;
}
.link-row {
  display: flex; align-items: center; gap: 8px;
  padding: 5px 5px 5px 12px; border-radius: 13px;
  background: var(--card-surface); border: 1px solid var(--line);
}
.link-url { flex: 1; font-size: 12px; color: var(--ink-2); }
.ref-copy {
  height: 34px; padding: 0 14px; border-radius: 9px; border: 0;
  background: var(--ink); color: var(--card-bg);
  font-size: 12px; font-weight: 600; cursor: pointer;
  transition: background-color 200ms ease, color 200ms ease;
  will-change: transform;
}
.ref-copy.done { background: var(--apple-green); color: #fff; }
.mile-wrap { display: flex; flex-direction: column; gap: 7px; }
.mile-track {
  height: 7px; border-radius: 999px;
  background: var(--card-surface); border: 1px solid var(--line);
  overflow: hidden;
}
.mile-fill {
  height: 100%; width: 100%; border-radius: 999px;
  background: linear-gradient(90deg, var(--accent), #38bdf8);
  transform-origin: left center;
  will-change: transform;
}
.mile-meta { display: flex; justify-content: space-between; font-size: 11px; color: var(--ink-3); }
`,
    js: `
const refCopy = document.getElementById('refCopy');
const mileFill = document.getElementById('mileFill');
const mileTxt = document.getElementById('mileTxt');
const creditPill = document.getElementById('creditPill');

let params = Object.assign({}, FORMA.params);
let invites = Number(params.invites) || 3;
const fillS = new FORMA.Spring(invites / 5, { stiffness: 200, damping: 22 });
const btnS = new FORMA.Spring(1, { stiffness: 360, damping: 19 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  invites = Number(params.invites) || 3;
  updateStats();
});

const idle = FORMA.createIdleController(stage, 2600);
let copyTimer = 0;
let lastAuto = -1;

function updateStats() {
  fillS.set(invites / 5);
  mileTxt.textContent = invites + ' of 5 friends joined';
  creditPill.textContent = '$' + (invites * 50);
}

function triggerCopy() {
  copyTimer = 1.4;
  refCopy.classList.add('done');
  refCopy.textContent = 'Copied ✓';
  btnS.impulse(2.8);
  invites = invites >= 5 ? 2 : invites + 1;
  updateStats();
}

refCopy.addEventListener('click', () => { idle.markInput(); triggerCopy(); });
updateStats();

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const step = Math.floor((t + 1.05) * 0.68);
    if (step !== lastAuto && step > 0) { lastAuto = step; triggerCopy(); }
  }
  if (copyTimer > 0) {
    copyTimer -= dt;
    if (copyTimer <= 0) {
      refCopy.classList.remove('done');
      refCopy.textContent = 'Copy Invite';
    }
  }
  const f = FORMA.clamp(fillS.step(dt), 0, 1);
  mileFill.style.transform = 'scaleX(' + f.toFixed(4) + ')';
  const sc = btnS.step(dt);
  refCopy.style.transform = 'scale(' + sc.toFixed(3) + ')';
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
    summaryZh: '候补排位计数器（#1,428 -> #182）在触发推荐加速后丝滑向下滚动跃升并点亮先享徽章。',
    summaryEn: 'Position counter (#1,428 -> #182) rolling smoothly downward on referral boost.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '滚动弹力', labelEn: 'Roll Spring', type: 'range', defaultValue: 90, min: 40, max: 200, step: 10 },
      { key: 'accent', labelZh: '跃升高亮', labelEn: 'Boost Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="wl-card">
  <div class="wl-left">
    <span class="wl-kicker">EARLY ACCESS QUEUE</span>
    <div class="wl-rank mono" id="wlRank">#1,428</div>
    <div class="wl-delta mono" id="wlDelta">Standard position</div>
  </div>
  <button class="boost-btn" id="boostBtn" type="button">
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L3 14h7l-1 8 10-12h-7z"/></svg>
    <span id="boostTxt">Boost Rank</span>
  </button>
</div>
`,
    css: `
.wl-card {
  width: 432px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-radius: 20px;
  padding: 18px 20px;
  box-shadow: 0 16px 42px rgba(0, 0, 0, 0.08);
  display: flex; align-items: center; justify-content: space-between; gap: 16px;
}
[data-theme="dark"] .wl-card { box-shadow: 0 20px 52px rgba(0, 0, 0, 0.55); }
.wl-left { display: flex; flex-direction: column; gap: 4px; }
.wl-kicker { font-size: 10px; font-weight: 700; letter-spacing: 0.08em; color: var(--ink-3); }
.wl-rank {
  font-size: 34px; font-weight: 700; letter-spacing: -0.04em; color: var(--ink);
  line-height: 1.05;
}
.wl-delta {
  font-size: 11px; font-weight: 600; color: var(--ink-3);
  transition: color 220ms ease;
}
.wl-delta.up { color: var(--apple-green); }
.boost-btn {
  height: 42px; padding: 0 16px; border-radius: 999px; border: 0;
  background: var(--accent); color: #fff;
  display: inline-flex; align-items: center; gap: 7px;
  font-size: 12.5px; font-weight: 600; cursor: pointer;
  box-shadow: 0 8px 22px color-mix(in srgb, var(--accent) 36%, transparent);
  will-change: transform;
}
`,
    js: `
const wlRank = document.getElementById('wlRank');
const wlDelta = document.getElementById('wlDelta');
const boostBtn = document.getElementById('boostBtn');
const boostTxt = document.getElementById('boostTxt');

let params = Object.assign({}, FORMA.params);
const rankS = new FORMA.Spring(1428, { stiffness: Number(params.stiffness) || 90, damping: 18 });
const btnS = new FORMA.Spring(1, { stiffness: 360, damping: 18 });

FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  rankS.stiffness = Number(params.stiffness) || 90;
});

const idle = FORMA.createIdleController(stage, 2600);
let boosted = false;
let lastAuto = -1;

function setBoost(v) {
  boosted = v;
  rankS.set(boosted ? 182 : 1428);
  wlDelta.textContent = boosted ? '▲ Jumped 1,246 spots · Top 5%' : 'Standard position';
  wlDelta.classList.toggle('up', boosted);
  boostTxt.textContent = boosted ? 'Priority Unlocked' : 'Boost Rank';
  btnS.impulse(2.4);
}

boostBtn.addEventListener('click', () => { idle.markInput(); setBoost(!boosted); });

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const phase = (t % 4.6) > 0.65 && (t % 4.6) < 3.4 ? 1 : 0;
    if (phase !== lastAuto) { lastAuto = phase; setBoost(phase === 1); }
  }
  const num = Math.max(1, Math.round(rankS.step(dt)));
  wlRank.textContent = '#' + num.toLocaleString('en-US');
  const sc = btnS.step(dt);
  boostBtn.style.transform = 'scale(' + sc.toFixed(3) + ')';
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
    summaryZh: '精致试用胶囊内置动态消耗的环形天数刻度，配合柔和升级按钮与状态切换。',
    summaryEn: 'Sleek pill with draining circular day indicator and gentle upgrade/continue status.',
    tags: ['微交互', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'totalDays', labelZh: '试用总天数', labelEn: 'Total Days', type: 'range', defaultValue: 14, min: 7, max: 30, step: 1 },
      { key: 'accent', labelZh: '刻度主色', labelEn: 'Dial Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="trial-pill" id="trialPill">
  <div class="dial-wrap">
    <svg width="38" height="38" viewBox="0 0 38 38">
      <circle cx="19" cy="19" r="15" fill="none" stroke="var(--line-strong)" stroke-width="3"/>
      <circle id="tArc" cx="19" cy="19" r="15" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" transform="rotate(-90 19 19)"/>
    </svg>
    <span class="dial-num mono" id="dialNum">11</span>
  </div>
  <div class="t-meta">
    <span class="t-main" id="tMain">11 days left in Pro trial</span>
    <span class="t-sub" id="tSub">All Studio features unlocked</span>
  </div>
  <button class="up-btn" id="upBtn" type="button">Upgrade</button>
</div>
`,
    css: `
.trial-pill {
  display: flex; align-items: center; gap: 13px;
  padding: 10px 12px 10px 12px;
  border-radius: 999px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
}
[data-theme="dark"] .trial-pill { box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55); }
.dial-wrap { position: relative; width: 38px; height: 38px; display: grid; place-items: center; }
.dial-num { position: absolute; font-size: 12px; font-weight: 700; color: var(--ink); }
.t-meta { display: flex; flex-direction: column; gap: 2px; min-width: 176px; }
.t-main { font-size: 13px; font-weight: 600; color: var(--ink); }
.t-sub { font-size: 11px; color: var(--ink-3); }
.up-btn {
  height: 34px; padding: 0 15px; border-radius: 999px; border: 0;
  background: var(--accent); color: #fff;
  font-size: 12px; font-weight: 600; cursor: pointer;
  box-shadow: 0 6px 16px color-mix(in srgb, var(--accent) 32%, transparent);
  transition: transform 140ms ease, background-color 220ms ease;
}
.up-btn:active { transform: scale(0.95); }
.up-btn.pro { background: var(--apple-green); box-shadow: 0 6px 16px rgba(52,199,89,0.34); }
`,
    js: `
const tArc = document.getElementById('tArc');
const dialNum = document.getElementById('dialNum');
const tMain = document.getElementById('tMain');
const tSub = document.getElementById('tSub');
const upBtn = document.getElementById('upBtn');

const C = 2 * Math.PI * 15;
tArc.style.strokeDasharray = C.toFixed(2);

let params = Object.assign({}, FORMA.params);
FORMA.onUpdate((u) => { params = Object.assign({}, u.params); });
const idle = FORMA.createIdleController(stage, 2600);

let upgraded = false;
let ratio = 0.85;

upBtn.addEventListener('click', () => {
  idle.markInput();
  upgraded = !upgraded;
  upBtn.classList.toggle('pro', upgraded);
  upBtn.textContent = upgraded ? 'Pro Active ✓' : 'Upgrade';
  if (upgraded) {
    tMain.textContent = 'Pro Annual Plan Active';
    tSub.textContent = 'Unlimited seats & WebGL exports';
  }
});

FORMA.createLoop(({ dt }) => {
  const total = Number(params.totalDays) || 14;
  if (!upgraded) {
    ratio -= dt * 0.14;
    if (ratio < 0.08) ratio = 1.0;
    const days = Math.max(1, Math.ceil(ratio * total));
    dialNum.textContent = String(days);
    tMain.textContent = days + (days === 1 ? ' day' : ' days') + ' left in Pro trial';
    tSub.textContent = days <= 3 ? 'Upgrade to keep custom themes' : 'All Studio features unlocked';
    const col = days <= 3 ? '#f59e0b' : (params.accent || '#0284c7');
    tArc.style.stroke = col;
    tArc.style.strokeDashoffset = (C * (1 - ratio)).toFixed(2);
  } else {
    dialNum.textContent = '∞';
    tArc.style.stroke = '#10b981';
    tArc.style.strokeDashoffset = '0';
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
    summaryZh: '带有呼吸蓝宝石未读圆点的版本胶囊平滑展开最新功能摘要，点击后标记已读。',
    summaryEn: 'Unread sapphire-dot release pill unfolding latest version highlights cleanly.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '展开弹力', labelEn: 'Unfold Spring', type: 'range', defaultValue: 280, min: 160, max: 460, step: 20 },
      { key: 'accent', labelZh: '未读蓝宝石色', labelEn: 'Dot Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
<div class="cl-shell">
  <button class="cl-pill" id="clPill" type="button">
    <span class="dot-wrap"><span class="dot-pulse" id="dotPulse"></span><span class="dot-core" id="dotCore"></span></span>
    <span class="cl-ver mono">v3.4</span>
    <span class="cl-head">Liquid Glass WebGL2 & Motion Engine</span>
    <svg class="cl-chev" id="clChev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="6 9 12 15 18 9"/></svg>
  </button>
  <div class="cl-drawer" id="clDrawer">
    <div class="cl-inner" id="clInner">
      <div class="cl-item"><span class="cl-b">NEW</span><span>Multiplayer presence cursor interpolation at 60fps</span></div>
      <div class="cl-item"><span class="cl-b imp">IMP</span><span>Zero-shift inline table status dropdowns</span></div>
      <div class="cl-item"><span class="cl-b fix">FIX</span><span>Safari dark-mode hairline border contrast</span></div>
    </div>
  </div>
</div>
`,
    css: `
.cl-shell {
  width: 438px;
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 10px 14px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
}
[data-theme="dark"] .cl-shell { box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55); }
.cl-pill {
  width: 100%; border: 0; background: transparent; cursor: pointer;
  display: flex; align-items: center; gap: 9px; padding: 4px 0;
}
.dot-wrap { position: relative; width: 12px; height: 12px; display: grid; place-items: center; flex-shrink: 0; }
.dot-pulse { position: absolute; inset: -3px; border-radius: 50%; background: var(--accent); }
.dot-core { width: 8px; height: 8px; border-radius: 50%; background: var(--accent); position: relative; z-index: 1; }
.cl-ver {
  font-size: 10.5px; font-weight: 700; padding: 2px 7px; border-radius: 6px;
  background: color-mix(in srgb, var(--accent) 14%, transparent); color: var(--accent);
}
.cl-head { font-size: 12.5px; font-weight: 600; color: var(--ink); flex: 1; text-align: left; }
.cl-chev { color: var(--ink-3); will-change: transform; }
.cl-drawer { overflow: hidden; height: 0; opacity: 0; will-change: height, opacity; }
.cl-inner {
  display: flex; flex-direction: column; gap: 8px;
  padding-top: 11px; margin-top: 8px;
  border-top: 1px solid var(--line);
}
.cl-item { display: flex; align-items: center; gap: 9px; font-size: 12px; color: var(--ink-2); }
.cl-b {
  font-size: 9.5px; font-weight: 700; padding: 2px 6px; border-radius: 5px;
  background: color-mix(in srgb, var(--accent) 16%, transparent); color: var(--accent);
}
.cl-b.imp { background: rgba(139, 92, 246, 0.16); color: #8b5cf6; }
.cl-b.fix { background: rgba(16, 185, 129, 0.16); color: #10b981; }
`,
    js: `
const clPill = document.getElementById('clPill');
const clDrawer = document.getElementById('clDrawer');
const clInner = document.getElementById('clInner');
const clChev = document.getElementById('clChev');
const dotPulse = document.getElementById('dotPulse');
const dotCore = document.getElementById('dotCore');

let params = Object.assign({}, FORMA.params);
const openS = new FORMA.Spring(0, { stiffness: Number(params.stiffness) || 280, damping: 24 });
FORMA.onUpdate((u) => {
  params = Object.assign({}, u.params);
  openS.stiffness = Number(params.stiffness) || 280;
});

const idle = FORMA.createIdleController(stage, 2600);
let open = false;
let unread = true;
let lastAuto = -1;

function setOpen(v) {
  open = v;
  openS.set(open ? 1 : 0);
  if (open) unread = false;
}

clPill.addEventListener('click', () => { idle.markInput(); setOpen(!open); });

FORMA.createLoop(({ dt, elapsed }) => {
  const t = Math.max(0, elapsed);
  if (idle.idle) {
    const phase = (t % 4.6) > 0.7 && (t % 4.6) < 3.4 ? 1 : 0;
    if (phase !== lastAuto) {
      lastAuto = phase;
      if (phase === 0) unread = true;
      setOpen(phase === 1);
    }
  }
  const v = FORMA.clamp(openS.step(dt), 0, 1.04);
  const fullH = (clInner.offsetHeight || 102) + 8;
  clDrawer.style.height = Math.max(0, v * fullH).toFixed(1) + 'px';
  clDrawer.style.opacity = FORMA.clamp(v * 1.25, 0, 1).toFixed(3);
  clChev.style.transform = 'rotate(' + (v * 180).toFixed(1) + 'deg)';

  const p = (t * 0.95) % 1;
  dotPulse.style.transform = 'scale(' + (1 + p * 1.1).toFixed(2) + ')';
  dotPulse.style.opacity = unread ? ((1 - p) * 0.55).toFixed(3) : '0';
  dotCore.style.opacity = unread ? '1' : '0.35';
});
`,
  },
];

