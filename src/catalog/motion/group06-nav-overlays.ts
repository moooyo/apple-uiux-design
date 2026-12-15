import type { ComponentItem } from '../../engine/types';

export const MOTION_GROUP_06: ComponentItem[] = [
  // 112. Floating Magnetic Toolbar
  {
    slug: 'motion-floating-toolbar',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '悬浮磁吸工具栏',
    titleEn: 'Floating Magnetic Toolbar',
    summaryZh: '磨砂悬浮胶囊工具栏，高光胶囊沿图标位置与宽度执行弹簧磁吸滑行，兼具 0.97 按压景深。',
    summaryEn: 'Compact frosted glass toolbar with a spring-gliding backdrop pill tracking icon bounds and tactile 0.97 press depth.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 340, min: 160, max: 520, step: 10 },
      { key: 'scale', labelZh: '组件缩放', labelEn: 'Scale', type: 'range', defaultValue: 1, min: 0.85, max: 1.2, step: 0.05 },
    ],
    html: `
      <div class="ft-wrap">
        <div class="ft-bar" role="toolbar" aria-label="Floating Toolbar">
          <div class="ft-pill"></div>
          <button class="ft-btn is-active" data-idx="0" data-label="Select · V" aria-label="Select">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3l14 9-6.5 1.8L9 20.5 5 3z"/></svg>
          </button>
          <button class="ft-btn" data-idx="1" data-label="Frame · F" aria-label="Frame">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M7 3v18M17 3v18M3 7h18M3 17h18"/></svg>
          </button>
          <button class="ft-btn" data-idx="2" data-label="Vector · P" aria-label="Vector">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><circle cx="11" cy="11" r="1.5"/></svg>
          </button>
          <button class="ft-btn" data-idx="3" data-label="Optics · O" aria-label="Optics">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>
          </button>
          <div class="ft-div"></div>
          <button class="ft-btn ft-btn-wide" data-idx="4" data-label="Share · ⌘S" aria-label="Share">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v7a2 2 0 002 2h12a2 2 0 002-2v-7"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>
            <span>Share</span>
          </button>
        </div>
        <div class="ft-readout mono">Select · V</div>
      </div>
    `,
    css: `
      .ft-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 18px;
        transform-origin: center;
      }
      .ft-bar {
        position: relative;
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 7px;
        border-radius: 22px;
        background: var(--glass-bg);
        border: 1px solid var(--line);
        backdrop-filter: blur(22px) saturate(160%);
        -webkit-backdrop-filter: blur(22px) saturate(160%);
        box-shadow: 0 18px 40px -14px rgba(0, 0, 0, 0.14), 0 1px 0 inset var(--glass-border);
      }
      [data-theme="dark"] .ft-bar {
        box-shadow: 0 22px 46px -14px rgba(0, 0, 0, 0.65), 0 1px 0 inset rgba(255, 255, 255, 0.14);
      }
      .ft-pill {
        position: absolute;
        top: 7px;
        left: 0;
        height: 40px;
        border-radius: 15px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 4px 14px -4px rgba(0, 0, 0, 0.12), 0 0 0 1px color-mix(in srgb, var(--accent) 18%, transparent);
        pointer-events: none;
        will-change: transform, width;
      }
      [data-theme="dark"] .ft-pill {
        background: rgba(255, 255, 255, 0.1);
        border-color: rgba(255, 255, 255, 0.14);
        box-shadow: 0 6px 16px -4px rgba(0, 0, 0, 0.45), 0 0 16px -4px color-mix(in srgb, var(--accent) 35%, transparent);
      }
      .ft-div {
        width: 1px;
        height: 22px;
        margin: 0 4px;
        background: var(--line);
      }
      .ft-btn {
        position: relative;
        z-index: 1;
        height: 40px;
        min-width: 42px;
        padding: 0 11px;
        border: 0;
        background: transparent;
        color: var(--ink-2);
        border-radius: 15px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        cursor: pointer;
        font: 500 13px/1 inherit;
        transition: color 180ms ease;
      }
      .ft-btn-wide { padding: 0 15px; }
      .ft-btn svg { width: 18px; height: 18px; flex-shrink: 0; }
      .ft-btn.is-active, .ft-btn.is-hover { color: var(--accent); }
      .ft-readout {
        font-size: 11px;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--ink-3);
        padding: 5px 12px;
        border-radius: 99px;
        border: 1px solid var(--line);
        background: var(--card-bg);
      }
    `,
    js: `
      const wrap = stage.querySelector('.ft-wrap');
      const bar = stage.querySelector('.ft-bar');
      const pill = stage.querySelector('.ft-pill');
      const btns = Array.from(stage.querySelectorAll('.ft-btn'));
      const readout = stage.querySelector('.ft-readout');

      let activeIdx = 0;
      let focusIdx = 0;
      let pressed = false;
      let idleTimer = 0.45;

      const xSpring = new FORMA.Spring(7, { stiffness: 340, damping: 26 });
      const wSpring = new FORMA.Spring(42, { stiffness: 340, damping: 26 });
      const pressSpring = new FORMA.Spring(1, { stiffness: 460, damping: 26 });
      const idle = FORMA.createIdleController(stage, 2200);

      function syncParams() {
        const k = Number(FORMA.params.stiffness) || 340;
        const d = Math.round(Math.sqrt(k) * 1.42);
        xSpring.stiffness = k; xSpring.damping = d;
        wSpring.stiffness = k; wSpring.damping = d;
        const s = Number(FORMA.params.scale) || 1;
        wrap.style.transform = 'scale(' + s + ')';
      }

      function measureTo(idx, snap) {
        const btn = btns[idx];
        if (!btn) return;
        const tx = btn.offsetLeft;
        const tw = btn.offsetWidth;
        if (snap) { xSpring.snap(tx); wSpring.snap(tw); }
        else { xSpring.set(tx); wSpring.set(tw); }
        btns.forEach((b, i) => {
          b.classList.toggle('is-active', i === activeIdx);
          b.classList.toggle('is-hover', i === idx);
        });
        readout.textContent = btn.dataset.label || '';
      }

      btns.forEach((btn, idx) => {
        btn.addEventListener('pointerenter', () => {
          idle.markInput();
          focusIdx = idx;
          measureTo(idx, false);
        });
        btn.addEventListener('pointerdown', () => {
          idle.markInput();
          pressed = true;
          activeIdx = idx;
          focusIdx = idx;
          pressSpring.set(0.95);
          measureTo(idx, false);
        });
      });

      window.addEventListener('pointerup', () => {
        if (pressed) {
          pressed = false;
          pressSpring.set(1);
        }
      });

      bar.addEventListener('pointerleave', () => {
        focusIdx = activeIdx;
        measureTo(activeIdx, false);
      });

      syncParams();
      measureTo(0, true);
      FORMA.onUpdate(syncParams);

      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          idleTimer += dt;
          if (idleTimer >= 0.85) {
            idleTimer = 0;
            activeIdx = (activeIdx + 1) % btns.length;
            focusIdx = activeIdx;
            pressSpring.impulse(-1.4);
            measureTo(activeIdx, false);
          }
        }
        const x = xSpring.step(dt);
        const w = wSpring.step(dt);
        const p = pressSpring.step(dt);
        pill.style.width = w.toFixed(2) + 'px';
        pill.style.transform = 'translate3d(' + x.toFixed(2) + 'px, 0, 0) scale(' + p.toFixed(4) + ')';
      });
    `,
  },

  // 113. Spatial Depth Card Fan
  {
    slug: 'motion-spatial-cards',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '空间景深卡片扇',
    titleEn: 'Spatial Depth Card Fan',
    summaryZh: '三张编辑级卡片在三维透视中随悬停与点击优雅展开扇面，景深位移与倾角由阻尼弹簧驱动。',
    summaryEn: 'Three stacked editorial cards fanning smoothly in 3D perspective with spring-driven depth, tilt, and focus cycling.',
    tags: ['3D 动效', '卡片', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#0284c7' },
      { key: 'spread', labelZh: '扇面张角', labelEn: 'Fan Spread', type: 'range', defaultValue: 1, min: 0.5, max: 1.4, step: 0.05 },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 240, min: 120, max: 420, step: 10 },
    ],
    html: `
      <div class="scf-stage">
        <div class="scf-card" data-card="0">
          <div class="scf-head"><span class="scf-badge mono">01</span><span class="scf-dot"></span></div>
          <div class="scf-art scf-art-0"><div class="scf-ring"></div></div>
          <div class="scf-title">Optical Glass</div>
          <div class="scf-sub">Refractive Layer</div>
        </div>
        <div class="scf-card" data-card="1">
          <div class="scf-head"><span class="scf-badge mono">02</span><span class="scf-dot"></span></div>
          <div class="scf-art scf-art-1"><div class="scf-bar-g"><i></i><i></i><i></i></div></div>
          <div class="scf-title">Spring Physics</div>
          <div class="scf-sub">Damped Continuity</div>
        </div>
        <div class="scf-card" data-card="2">
          <div class="scf-head"><span class="scf-badge mono">03</span><span class="scf-dot"></span></div>
          <div class="scf-art scf-art-2"><div class="scf-grid"></div></div>
          <div class="scf-title">Spatial Depth</div>
          <div class="scf-sub">Z-Axis Hierarchy</div>
        </div>
      </div>
    `,
    css: `
      .scf-stage {
        position: relative;
        width: 380px;
        height: 240px;
        perspective: 1000px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .scf-card {
        position: absolute;
        width: 158px;
        height: 204px;
        padding: 14px;
        border-radius: 20px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 38px -16px rgba(0, 0, 0, 0.16), 0 1px 0 inset var(--glass-border);
        display: flex;
        flex-direction: column;
        cursor: pointer;
        transform-style: preserve-3d;
        will-change: transform, opacity;
      }
      [data-theme="dark"] .scf-card {
        background: #17171a;
        box-shadow: 0 24px 44px -14px rgba(0, 0, 0, 0.7), 0 1px 0 inset rgba(255, 255, 255, 0.1);
      }
      .scf-card.is-focus {
        border-color: color-mix(in srgb, var(--accent) 45%, var(--line));
      }
      .scf-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 10px;
      }
      .scf-badge {
        font-size: 10px;
        color: var(--ink-3);
        padding: 2px 7px;
        border-radius: 99px;
        background: var(--card-surface);
        border: 1px solid var(--line);
      }
      .scf-dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: var(--line-strong);
        transition: background 200ms ease;
      }
      .scf-card.is-focus .scf-dot {
        background: var(--accent);
        box-shadow: 0 0 10px color-mix(in srgb, var(--accent) 60%, transparent);
      }
      .scf-art {
        flex: 1;
        border-radius: 12px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        margin-bottom: 12px;
      }
      .scf-ring {
        width: 52px;
        height: 52px;
        border-radius: 50%;
        border: 2px solid var(--accent);
        box-shadow: inset 0 0 16px color-mix(in srgb, var(--accent) 28%, transparent);
      }
      .scf-bar-g {
        display: flex;
        align-items: flex-end;
        gap: 6px;
        height: 44px;
      }
      .scf-bar-g i {
        display: block;
        width: 10px;
        border-radius: 5px;
        background: var(--accent);
        opacity: 0.78;
      }
      .scf-bar-g i:nth-child(1) { height: 22px; opacity: 0.45; }
      .scf-bar-g i:nth-child(2) { height: 42px; opacity: 0.95; }
      .scf-bar-g i:nth-child(3) { height: 31px; opacity: 0.65; }
      .scf-grid {
        width: 64px;
        height: 48px;
        border-radius: 8px;
        background:
          linear-gradient(90deg, color-mix(in srgb, var(--accent) 24%, transparent) 1px, transparent 1px) 0 0 / 16px 16px,
          linear-gradient(0deg, color-mix(in srgb, var(--accent) 24%, transparent) 1px, transparent 1px) 0 0 / 16px 16px;
        border: 1px solid color-mix(in srgb, var(--accent) 36%, transparent);
      }
      .scf-title {
        font-size: 13px;
        font-weight: 600;
        letter-spacing: -0.01em;
        color: var(--ink);
      }
      .scf-sub {
        font-size: 11px;
        color: var(--ink-3);
        margin-top: 2px;
      }
    `,
    js: `
      const wrap = stage.querySelector('.scf-stage');
      const cards = Array.from(stage.querySelectorAll('.scf-card'));
      const idle = FORMA.createIdleController(stage, 2200);

      let fanOpen = 1;
      let focusIdx = 1;
      let pointerTilt = 0;

      const fanSpring = new FORMA.Spring(0.25, { stiffness: 240, damping: 22 });
      const focusSprings = cards.map((_, i) => new FORMA.Spring(i === 1 ? 1 : 0, { stiffness: 260, damping: 24 }));
      const tiltSpring = new FORMA.Spring(0, { stiffness: 200, damping: 22 });

      function syncParams() {
        const k = Number(FORMA.params.stiffness) || 240;
        const d = Math.round(Math.sqrt(k) * 1.42);
        fanSpring.stiffness = k; fanSpring.damping = d;
        focusSprings.forEach((s) => { s.stiffness = k; s.damping = d; });
      }

      function setFocus(idx) {
        focusIdx = idx;
        cards.forEach((c, i) => c.classList.toggle('is-focus', i === idx));
        focusSprings.forEach((s, i) => s.set(i === idx ? 1 : 0));
      }

      cards.forEach((card, idx) => {
        card.addEventListener('pointerenter', () => {
          idle.markInput();
          fanOpen = 1;
          setFocus(idx);
        });
        card.addEventListener('click', () => {
          idle.markInput();
          fanOpen = 1;
          setFocus(idx);
        });
      });

      wrap.addEventListener('pointermove', (e) => {
        idle.markInput();
        const r = wrap.getBoundingClientRect();
        pointerTilt = ((e.clientX - r.left) / r.width - 0.5) * 2;
        fanOpen = 1;
      });
      wrap.addEventListener('pointerleave', () => {
        pointerTilt = 0;
      });

      syncParams();
      setFocus(1);
      fanSpring.set(1);
      FORMA.onUpdate(syncParams);

      let cycleT = 0.5;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          cycleT += dt;
          fanOpen = 0.62 + 0.38 * Math.sin(elapsed * 1.6);
          pointerTilt = Math.sin(elapsed * 1.1) * 0.45;
          if (cycleT >= 1.2) {
            cycleT = 0;
            setFocus((focusIdx + 1) % 3);
          }
        }
        fanSpring.set(fanOpen);
        tiltSpring.set(pointerTilt);

        const open = fanSpring.step(dt) * (Number(FORMA.params.spread) || 1);
        const tilt = tiltSpring.step(dt);

        cards.forEach((card, i) => {
          const slot = i - 1;
          const f = focusSprings[i].step(dt);
          const tx = slot * (88 * open) + tilt * 12;
          const ty = Math.abs(slot) * (10 * open) - f * 18;
          const tz = f * 44 - Math.abs(slot) * 26;
          const rz = slot * (11 * open);
          const ry = -slot * (14 * open) + tilt * 10;
          const sc = 0.92 + f * 0.1;
          card.style.zIndex = String(10 + Math.round(f * 10) - Math.abs(slot));
          card.style.transform =
            'translate3d(' + tx.toFixed(2) + 'px,' + ty.toFixed(2) + 'px,' + tz.toFixed(2) + 'px) ' +
            'rotateY(' + ry.toFixed(2) + 'deg) rotateZ(' + rz.toFixed(2) + 'deg) scale(' + sc.toFixed(4) + ')';
        });
      });
    `,
  },

  // 114. Liquid Morph FAB
  {
    slug: 'motion-morph-fab',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '液态变形悬浮球',
    titleEn: 'Liquid Morph FAB',
    summaryZh: '圆形悬浮加号按钮在原位通过尺寸、圆角与内容渐入弹簧平滑变形为磨砂快捷菜单面板。',
    summaryEn: 'Circular floating action button morphing smoothly in-place into a frosted quick-action menu sheet with spring continuity.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 280, min: 150, max: 460, step: 10 },
      { key: 'damping', labelZh: '阻尼系数', labelEn: 'Damping', type: 'range', defaultValue: 22, min: 14, max: 36, step: 1 },
    ],
    html: `
      <div class="mf-shell">
        <div class="mf-box" role="button" tabindex="0" aria-label="Quick Actions">
          <div class="mf-header">
            <span class="mf-title">Quick Create</span>
            <button class="mf-trigger" type="button" aria-label="Toggle Menu">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
            </button>
          </div>
          <div class="mf-list">
            <button class="mf-item" data-act="New Document" type="button">
              <span class="mf-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg></span>
              <span class="mf-label">New Document</span>
              <span class="mf-key mono">⌘N</span>
            </button>
            <button class="mf-item" data-act="Capture Frame" type="button">
              <span class="mf-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="12" cy="12" r="3"/></svg></span>
              <span class="mf-label">Capture Frame</span>
              <span class="mf-key mono">⌘K</span>
            </button>
            <button class="mf-item" data-act="Voice Memo" type="button">
              <span class="mf-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2a3 3 0 00-3 3v7a3 3 0 006 0V5a3 3 0 00-3-3z"/><path d="M19 10v2a7 7 0 01-14 0v-2"/></svg></span>
              <span class="mf-label">Voice Memo</span>
              <span class="mf-key mono">⌘M</span>
            </button>
          </div>
        </div>
        <div class="mf-status mono">Tap to morph</div>
      </div>
    `,
    css: `
      .mf-shell {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 14px;
        height: 270px;
      }
      .mf-box {
        position: relative;
        overflow: hidden;
        background: var(--glass-bg);
        border: 1px solid var(--line);
        backdrop-filter: blur(24px) saturate(160%);
        -webkit-backdrop-filter: blur(24px) saturate(160%);
        box-shadow: 0 20px 44px -14px rgba(0, 0, 0, 0.16), 0 1px 0 inset var(--glass-border);
        cursor: pointer;
        will-change: width, height, border-radius, transform;
      }
      [data-theme="dark"] .mf-box {
        box-shadow: 0 24px 50px -12px rgba(0, 0, 0, 0.72), 0 1px 0 inset rgba(255, 255, 255, 0.14);
      }
      .mf-header {
        position: relative;
        height: 54px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 16px;
      }
      .mf-title {
        font-size: 13px;
        font-weight: 600;
        color: var(--ink);
        white-space: nowrap;
        pointer-events: none;
      }
      .mf-trigger {
        position: absolute;
        right: 0;
        top: 0;
        width: 54px;
        height: 54px;
        border: 0;
        background: transparent;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        color: #ffffff;
      }
      .mf-trigger svg {
        width: 22px;
        height: 22px;
        will-change: transform;
      }
      .mf-list {
        padding: 0 10px 10px;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .mf-item {
        width: 220px;
        height: 40px;
        padding: 0 10px;
        border-radius: 12px;
        border: 0;
        background: transparent;
        color: var(--ink);
        display: flex;
        align-items: center;
        gap: 10px;
        cursor: pointer;
        font: 500 13px/1 inherit;
        transition: background 160ms ease;
        will-change: transform, opacity;
      }
      .mf-item:hover { background: var(--card-surface); }
      .mf-item:active { transform: scale(0.97); }
      .mf-ico {
        width: 26px;
        height: 26px;
        border-radius: 8px;
        background: color-mix(in srgb, var(--accent) 14%, transparent);
        color: var(--accent);
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      .mf-ico svg { width: 15px; height: 15px; }
      .mf-label { flex: 1; text-align: left; white-space: nowrap; }
      .mf-key { font-size: 11px; color: var(--ink-3); }
      .mf-status {
        font-size: 11px;
        color: var(--ink-3);
        letter-spacing: 0.04em;
      }
    `,
    js: `
      const box = stage.querySelector('.mf-box');
      const trigger = stage.querySelector('.mf-trigger');
      const plusSvg = trigger.querySelector('svg');
      const title = stage.querySelector('.mf-title');
      const items = Array.from(stage.querySelectorAll('.mf-item'));
      const status = stage.querySelector('.mf-status');
      const idle = FORMA.createIdleController(stage, 2300);

      let isOpen = false;
      const openSpring = new FORMA.Spring(0, { stiffness: 280, damping: 22 });
      const pressSpring = new FORMA.Spring(1, { stiffness: 420, damping: 24 });

      function syncParams() {
        openSpring.stiffness = Number(FORMA.params.stiffness) || 280;
        openSpring.damping = Number(FORMA.params.damping) || 22;
      }

      function toggle(force) {
        isOpen = typeof force === 'boolean' ? force : !isOpen;
        openSpring.set(isOpen ? 1 : 0);
        status.textContent = isOpen ? 'Sheet Expanded' : 'FAB Collapsed';
      }

      box.addEventListener('pointerdown', () => {
        idle.markInput();
        pressSpring.set(0.97);
      });
      window.addEventListener('pointerup', () => pressSpring.set(1));

      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        idle.markInput();
        toggle();
      });
      box.addEventListener('click', () => {
        idle.markInput();
        if (!isOpen) toggle(true);
      });

      items.forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          idle.markInput();
          status.textContent = 'Triggered · ' + btn.dataset.act;
          toggle(false);
        });
      });

      syncParams();
      FORMA.onUpdate(syncParams);

      let idleClock = 1.05;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          idleClock += dt;
          if (idleClock >= 1.55) {
            idleClock = 0;
            toggle(!isOpen);
          }
        }
        const t = FORMA.clamp(openSpring.step(dt), -0.05, 1.12);
        const tc = FORMA.clamp(t, 0, 1);
        const sc = pressSpring.step(dt);

        const w = FORMA.lerp(54, 240, t);
        const h = FORMA.lerp(54, 196, t);
        const r = FORMA.lerp(27, 22, tc);

        box.style.width = w.toFixed(2) + 'px';
        box.style.height = h.toFixed(2) + 'px';
        box.style.borderRadius = r.toFixed(2) + 'px';
        box.style.transform = 'scale(' + sc.toFixed(4) + ')';
        box.style.background = tc < 0.35
          ? 'color-mix(in srgb, var(--accent) ' + Math.round((1 - tc / 0.35) * 100) + '%, var(--glass-bg))'
          : 'var(--glass-bg)';

        trigger.style.color = tc < 0.35 ? '#ffffff' : 'var(--ink-2)';
        plusSvg.style.transform = 'rotate(' + (t * 45).toFixed(2) + 'deg)';
        title.style.opacity = FORMA.smoothstep(0.35, 0.85, tc).toFixed(3);
        title.style.transform = 'translateX(' + ((1 - tc) * -10).toFixed(2) + 'px)';

        items.forEach((el, idx) => {
          const st = FORMA.smoothstep(0.28 + idx * 0.1, 0.78 + idx * 0.08, tc);
          el.style.opacity = st.toFixed(3);
          el.style.transform = 'translateY(' + ((1 - st) * 10).toFixed(2) + 'px)';
          el.style.pointerEvents = tc > 0.6 ? 'auto' : 'none';
        });
      });
    `,
  },

  // 115. Side Beacon Rail Nav
  {
    slug: 'motion-beacon-rail',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '侧边光轨导航仪',
    titleEn: 'Side Beacon Rail Nav',
    summaryZh: '暗黑垂直章节导航光轨，游动光晕胶囊沿轨道阻尼滑行，并联动右侧预览卡片与光斑。',
    summaryEn: 'Vertical dark section rail with a glowing spring-traveling beacon capsule, track light bloom, and synced chapter readout.',
    tags: ['暗黑质感', '弹簧动画', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '光轨主色', labelEn: 'Beacon Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 300, min: 150, max: 480, step: 10 },
      { key: 'glow', labelZh: '光晕强度', labelEn: 'Glow Intensity', type: 'range', defaultValue: 1, min: 0.3, max: 1.6, step: 0.1 },
    ],
    html: `
      <div class="br-card">
        <div class="br-rail">
          <div class="br-track"></div>
          <div class="br-bloom"></div>
          <div class="br-beacon"></div>
          <button class="br-dot is-active" data-i="0" data-name="Overview" data-code="01 · INTRO"></button>
          <button class="br-dot" data-i="1" data-name="Architecture" data-code="02 · CORE"></button>
          <button class="br-dot" data-i="2" data-name="Optical Glass" data-code="03 · OPTICS"></button>
          <button class="br-dot" data-i="3" data-name="Spring Motion" data-code="04 · PHYSICS"></button>
          <button class="br-dot" data-i="4" data-name="Specifications" data-code="05 · SPECS"></button>
        </div>
        <div class="br-labels">
          <div class="br-item is-active" data-i="0"><span class="mono">01</span>Overview</div>
          <div class="br-item" data-i="1"><span class="mono">02</span>Architecture</div>
          <div class="br-item" data-i="2"><span class="mono">03</span>Optical Glass</div>
          <div class="br-item" data-i="3"><span class="mono">04</span>Spring Motion</div>
          <div class="br-item" data-i="4"><span class="mono">05</span>Specifications</div>
        </div>
        <div class="br-preview">
          <div class="br-code mono">01 · INTRO</div>
          <div class="br-name">Overview</div>
          <div class="br-bars"><span></span><span></span><span></span></div>
        </div>
      </div>
    `,
    css: `
      .br-card {
        width: 392px;
        padding: 20px 22px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 24px 50px -18px rgba(0, 0, 0, 0.45), 0 1px 0 inset var(--glass-border);
        display: flex;
        align-items: center;
        gap: 18px;
      }
      .br-rail {
        position: relative;
        width: 24px;
        height: 188px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
        padding: 12px 0;
      }
      .br-track {
        position: absolute;
        top: 8px;
        bottom: 8px;
        width: 2px;
        border-radius: 2px;
        background: var(--line);
      }
      .br-bloom {
        position: absolute;
        top: 0;
        left: 50%;
        width: 48px;
        height: 48px;
        margin-left: -24px;
        margin-top: -24px;
        border-radius: 50%;
        background: radial-gradient(circle, color-mix(in srgb, var(--accent) 55%, transparent) 0%, transparent 70%);
        pointer-events: none;
        will-change: transform, opacity;
      }
      .br-beacon {
        position: absolute;
        top: 0;
        left: 50%;
        width: 6px;
        height: 24px;
        margin-left: -3px;
        margin-top: -12px;
        border-radius: 99px;
        background: var(--accent);
        box-shadow: 0 0 14px color-mix(in srgb, var(--accent) 85%, transparent);
        pointer-events: none;
        will-change: transform;
      }
      .br-dot {
        position: relative;
        z-index: 2;
        width: 14px;
        height: 14px;
        padding: 0;
        border: 0;
        background: transparent;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .br-dot::after {
        content: "";
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: var(--ink-3);
        opacity: 0.55;
        transition: opacity 180ms ease, transform 180ms ease;
      }
      .br-dot.is-active::after { opacity: 0; transform: scale(0.5); }
      .br-labels {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        height: 188px;
        padding: 6px 0;
        flex: 1;
      }
      .br-item {
        font-size: 12.5px;
        font-weight: 500;
        color: var(--ink-3);
        display: flex;
        align-items: center;
        gap: 9px;
        cursor: pointer;
        padding: 4px 8px;
        border-radius: 8px;
        transition: color 180ms ease, transform 200ms ease, background 180ms ease;
      }
      .br-item span { font-size: 10px; opacity: 0.6; }
      .br-item.is-active {
        color: var(--ink);
        background: color-mix(in srgb, var(--accent) 12%, transparent);
        transform: translateX(4px);
      }
      .br-item.is-active span { color: var(--accent); opacity: 1; }
      .br-preview {
        width: 132px;
        height: 156px;
        padding: 14px;
        border-radius: 15px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }
      .br-code { font-size: 10px; color: var(--accent); letter-spacing: 0.06em; }
      .br-name { font-size: 14px; font-weight: 600; color: var(--ink); letter-spacing: -0.01em; }
      .br-bars { display: flex; flex-direction: column; gap: 6px; }
      .br-bars span {
        display: block;
        height: 5px;
        border-radius: 3px;
        background: var(--line-strong);
        transition: width 260ms ease;
      }
    `,
    js: `
      const dots = Array.from(stage.querySelectorAll('.br-dot'));
      const items = Array.from(stage.querySelectorAll('.br-item'));
      const beacon = stage.querySelector('.br-beacon');
      const bloom = stage.querySelector('.br-bloom');
      const codeEl = stage.querySelector('.br-code');
      const nameEl = stage.querySelector('.br-name');
      const bars = Array.from(stage.querySelectorAll('.br-bars span'));
      const idle = FORMA.createIdleController(stage, 2200);

      let active = 0;
      const ySpring = new FORMA.Spring(19, { stiffness: 300, damping: 24 });
      const barPatterns = [[88, 62, 44], [70, 92, 55], [96, 52, 78], [64, 86, 90], [82, 74, 48]];

      function syncParams() {
        const k = Number(FORMA.params.stiffness) || 300;
        ySpring.stiffness = k;
        ySpring.damping = Math.round(Math.sqrt(k) * 1.4);
        bloom.style.opacity = String(FORMA.clamp(Number(FORMA.params.glow) || 1, 0.2, 1.6));
      }

      function select(idx, snap) {
        active = idx;
        const targetY = dots[idx].offsetTop + dots[idx].offsetHeight / 2;
        if (snap) ySpring.snap(targetY);
        else ySpring.set(targetY);
        dots.forEach((d, i) => d.classList.toggle('is-active', i === idx));
        items.forEach((el, i) => el.classList.toggle('is-active', i === idx));
        codeEl.textContent = dots[idx].dataset.code || '';
        nameEl.textContent = dots[idx].dataset.name || '';
        const pat = barPatterns[idx] || barPatterns[0];
        bars.forEach((b, i) => { b.style.width = pat[i] + '%'; });
      }

      dots.forEach((d, i) => {
        d.addEventListener('pointerenter', () => { idle.markInput(); select(i, false); });
        d.addEventListener('click', () => { idle.markInput(); select(i, false); });
      });
      items.forEach((el, i) => {
        el.addEventListener('pointerenter', () => { idle.markInput(); select(i, false); });
        el.addEventListener('click', () => { idle.markInput(); select(i, false); });
      });

      syncParams();
      select(0, true);
      FORMA.onUpdate(syncParams);

      let tClock = 0.55;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          tClock += dt;
          if (tClock >= 0.9) {
            tClock = 0;
            select((active + 1) % dots.length, false);
          }
        }
        const y = ySpring.step(dt);
        const stretch = 1 + Math.min(Math.abs(ySpring.velocity) * 0.0012, 0.45);
        beacon.style.transform = 'translate3d(0,' + y.toFixed(2) + 'px,0) scaleY(' + stretch.toFixed(3) + ')';
        bloom.style.transform = 'translate3d(0,' + y.toFixed(2) + 'px,0)';
      });
    `,
  },

  // 116. Damped Bottom Sheet Detent
  {
    slug: 'motion-sheet-detent',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '阻尼底栏抽屉卡',
    titleEn: 'Damped Bottom Sheet Detent',
    summaryZh: '模拟移动端视口的阻尼底栏抽屉，支持拖拽与橡皮筋越界，并按速度弹簧吸附到 Peek / Half / Full 三档高度。',
    summaryEn: 'Mini viewport bottom sheet snapping with spring physics and rubber-band drag between peek, half, and full detents.',
    tags: ['弹簧动画', '交互', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 290, min: 150, max: 460, step: 10 },
      { key: 'damping', labelZh: '阻尼系数', labelEn: 'Damping', type: 'range', defaultValue: 24, min: 14, max: 36, step: 1 },
    ],
    html: `
      <div class="sd-phone">
        <div class="sd-bg">
          <div class="sd-bg-top">
            <span class="sd-pill mono">MAP · 120HZ</span>
            <div class="sd-detent-btns">
              <button data-d="0">Peek</button>
              <button data-d="1" class="is-on">Half</button>
              <button data-d="2">Full</button>
            </div>
          </div>
          <div class="sd-map-grid"></div>
          <div class="sd-pin"></div>
        </div>
        <div class="sd-sheet">
          <div class="sd-handle-area"><div class="sd-handle"></div></div>
          <div class="sd-sheet-head">
            <div>
              <div class="sd-sheet-title">Cupertino Studio</div>
              <div class="sd-sheet-sub">4 min walk · Open now</div>
            </div>
            <span class="sd-tag mono">HALF</span>
          </div>
          <div class="sd-rows">
            <div class="sd-row"><span>Air Quality</span><strong class="mono">AQI 18</strong></div>
            <div class="sd-row"><span>Elevation</span><strong class="mono">72 m</strong></div>
            <div class="sd-row"><span>Occupancy</span><strong class="mono">Quiet</strong></div>
          </div>
        </div>
      </div>
    `,
    css: `
      .sd-phone {
        position: relative;
        width: 288px;
        height: 280px;
        border-radius: 26px;
        overflow: hidden;
        background: var(--card-surface);
        border: 1px solid var(--line-strong);
        box-shadow: 0 22px 46px -16px rgba(0, 0, 0, 0.18);
      }
      .sd-bg {
        position: absolute;
        inset: 0;
        padding: 12px;
      }
      .sd-bg-top {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .sd-pill {
        font-size: 9.5px;
        padding: 4px 8px;
        border-radius: 99px;
        background: var(--glass-bg);
        border: 1px solid var(--line);
        color: var(--ink-2);
      }
      .sd-detent-btns {
        display: flex;
        gap: 3px;
        padding: 2px;
        border-radius: 99px;
        background: var(--glass-bg);
        border: 1px solid var(--line);
      }
      .sd-detent-btns button {
        border: 0;
        background: transparent;
        color: var(--ink-3);
        font: 500 10px/1 inherit;
        padding: 4px 7px;
        border-radius: 99px;
        cursor: pointer;
        transition: background 150ms, color 150ms;
      }
      .sd-detent-btns button.is-on {
        background: var(--accent);
        color: #fff;
      }
      .sd-map-grid {
        position: absolute;
        inset: 0;
        background:
          linear-gradient(90deg, var(--line) 1px, transparent 1px) 0 0 / 28px 28px,
          linear-gradient(0deg, var(--line) 1px, transparent 1px) 0 0 / 28px 28px;
        opacity: 0.65;
      }
      .sd-pin {
        position: absolute;
        left: 50%;
        top: 34%;
        width: 14px;
        height: 14px;
        margin-left: -7px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 0 6px color-mix(in srgb, var(--accent) 22%, transparent);
      }
      .sd-sheet {
        position: absolute;
        left: 0;
        right: 0;
        top: 0;
        height: 280px;
        border-radius: 22px 22px 0 0;
        background: var(--card-bg);
        border-top: 1px solid var(--line-strong);
        box-shadow: 0 -12px 30px -10px rgba(0, 0, 0, 0.16);
        padding: 0 16px 16px;
        cursor: grab;
        touch-action: none;
        will-change: transform;
      }
      .sd-sheet:active { cursor: grabbing; }
      .sd-handle-area {
        height: 22px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .sd-handle {
        width: 36px;
        height: 4px;
        border-radius: 99px;
        background: var(--line-strong);
      }
      .sd-sheet-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 12px;
      }
      .sd-sheet-title { font-size: 14px; font-weight: 600; color: var(--ink); }
      .sd-sheet-sub { font-size: 11px; color: var(--ink-3); margin-top: 2px; }
      .sd-tag {
        font-size: 10px;
        padding: 3px 8px;
        border-radius: 99px;
        background: color-mix(in srgb, var(--accent) 14%, transparent);
        color: var(--accent);
      }
      .sd-rows { display: flex; flex-direction: column; gap: 8px; }
      .sd-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 10px 12px;
        border-radius: 12px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        font-size: 12px;
        color: var(--ink-2);
      }
      .sd-row strong { color: var(--ink); font-weight: 600; }
    `,
    js: `
      const sheet = stage.querySelector('.sd-sheet');
      const tag = stage.querySelector('.sd-tag');
      const btns = Array.from(stage.querySelectorAll('.sd-detent-btns button'));
      const idle = FORMA.createIdleController(stage, 2400);

      // Y offsets from top of 280px phone: Peek=204, Half=122, Full=42
      const DETENTS = [204, 122, 42];
      const NAMES = ['PEEK', 'HALF', 'FULL'];
      let detentIdx = 1;
      let dragging = false;
      let startY = 0;
      let baseY = DETENTS[1];
      let lastY = 0;
      let dragVel = 0;

      const ySpring = new FORMA.Spring(DETENTS[0], { stiffness: 290, damping: 24 });

      function syncParams() {
        ySpring.stiffness = Number(FORMA.params.stiffness) || 290;
        ySpring.damping = Number(FORMA.params.damping) || 24;
      }

      function goDetent(idx) {
        detentIdx = FORMA.clamp(idx, 0, 2);
        ySpring.set(DETENTS[detentIdx]);
        tag.textContent = NAMES[detentIdx];
        btns.forEach((b, i) => b.classList.toggle('is-on', i === detentIdx));
      }

      btns.forEach((btn, i) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          idle.markInput();
          goDetent(i);
        });
      });

      sheet.addEventListener('pointerdown', (e) => {
        idle.markInput();
        dragging = true;
        startY = e.clientY;
        lastY = e.clientY;
        baseY = ySpring.value;
        dragVel = 0;
        sheet.setPointerCapture(e.pointerId);
      });

      sheet.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        idle.markInput();
        const dy = e.clientY - startY;
        dragVel = (e.clientY - lastY) * 60;
        lastY = e.clientY;
        let nextY = baseY + dy;
        if (nextY < DETENTS[2]) nextY = DETENTS[2] + FORMA.rubberBand(nextY - DETENTS[2], 80, 0.45);
        if (nextY > DETENTS[0]) nextY = DETENTS[0] + FORMA.rubberBand(nextY - DETENTS[0], 80, 0.45);
        ySpring.snap(nextY);
      });

      function endDrag() {
        if (!dragging) return;
        dragging = false;
        const projected = ySpring.value + dragVel * 0.14;
        let best = 0;
        let bestDist = Infinity;
        for (let i = 0; i < DETENTS.length; i++) {
          const d = Math.abs(projected - DETENTS[i]);
          if (d < bestDist) { bestDist = d; best = i; }
        }
        ySpring.velocity = dragVel * 0.35;
        goDetent(best);
      }
      sheet.addEventListener('pointerup', endDrag);
      sheet.addEventListener('pointercancel', endDrag);

      syncParams();
      goDetent(1);
      FORMA.onUpdate(syncParams);

      let clock = 0.65;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle && !dragging) {
          clock += dt;
          if (clock >= 1.35) {
            clock = 0;
            goDetent((detentIdx + 1) % 3);
          }
        }
        const y = dragging ? ySpring.value : ySpring.step(dt);
        sheet.style.transform = 'translate3d(0,' + y.toFixed(2) + 'px,0)';
      });
    `,
  },

  // 117. Spotlight Edge Micro-Tiles
  {
    slug: 'motion-spotlight-tiles',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '聚光边缘微瓷砖',
    titleEn: 'Spotlight Edge Micro-Tiles',
    summaryZh: '暗黑微瓷砖矩阵，光标邻近时动态照亮 1px 边缘描边与内表面柔光反射，支持实时光斑半径调节。',
    summaryEn: 'Dark micro-tile grid with cursor-proximity illuminated 1px hairline borders and soft radial inner sheen.',
    tags: ['暗黑质感', '微交互', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '聚光色调', labelEn: 'Spotlight Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'radius', labelZh: '光斑半径', labelEn: 'Light Radius', type: 'range', defaultValue: 145, min: 80, max: 240, step: 5, unit: 'px' },
      { key: 'intensity', labelZh: '发光强度', labelEn: 'Intensity', type: 'range', defaultValue: 1, min: 0.4, max: 1.5, step: 0.1 },
    ],
    html: `
      <div class="st-grid">
        <div class="st-tile"><div class="st-inner"><span class="st-k mono">01</span><div class="st-t">Metal GPU</div><div class="st-s">120 fps</div></div></div>
        <div class="st-tile"><div class="st-inner"><span class="st-k mono">02</span><div class="st-t">Springs</div><div class="st-s">RK2 Physics</div></div></div>
        <div class="st-tile"><div class="st-inner"><span class="st-k mono">03</span><div class="st-t">Optics</div><div class="st-s">SDF Glass</div></div></div>
        <div class="st-tile"><div class="st-inner"><span class="st-k mono">04</span><div class="st-t">Haptics</div><div class="st-s">Tactile 0.97</div></div></div>
        <div class="st-tile"><div class="st-inner"><span class="st-k mono">05</span><div class="st-t">Spatial</div><div class="st-s">Z-Hierarchy</div></div></div>
        <div class="st-tile"><div class="st-inner"><span class="st-k mono">06</span><div class="st-t">Sync</div><div class="st-s">Zero Latency</div></div></div>
      </div>
    `,
    css: `
      .st-grid {
        display: grid;
        grid-template-columns: repeat(3, 128px);
        gap: 10px;
      }
      .st-tile {
        position: relative;
        height: 98px;
        padding: 1px;
        border-radius: 16px;
        background: radial-gradient(
          var(--rad, 145px) circle at var(--mx, 50%) var(--my, 50%),
          color-mix(in srgb, var(--accent) calc(var(--int, 1) * 78%), transparent),
          var(--line) 68%
        );
        cursor: pointer;
        transition: transform 180ms cubic-bezier(0.2, 0.8, 0.2, 1);
      }
      .st-tile:active { transform: scale(0.97); }
      .st-inner {
        position: relative;
        width: 100%;
        height: 100%;
        border-radius: 15px;
        padding: 12px 13px;
        background: var(--card-bg);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        overflow: hidden;
      }
      .st-inner::before {
        content: "";
        position: absolute;
        inset: 0;
        background: radial-gradient(
          var(--rad, 145px) circle at var(--mx, 50%) var(--my, 50%),
          color-mix(in srgb, var(--accent) calc(var(--int, 1) * 16%), transparent),
          transparent 65%
        );
        pointer-events: none;
      }
      .st-k { font-size: 10px; color: var(--accent); opacity: 0.85; position: relative; }
      .st-t { font-size: 13px; font-weight: 600; color: var(--ink); position: relative; margin-top: auto; }
      .st-s { font-size: 11px; color: var(--ink-3); position: relative; margin-top: 2px; }
    `,
    js: `
      const grid = stage.querySelector('.st-grid');
      const tiles = Array.from(stage.querySelectorAll('.st-tile'));
      const idle = FORMA.createIdleController(stage, 2000);

      const px = new FORMA.Spring(0.5, { stiffness: 180, damping: 22 });
      const py = new FORMA.Spring(0.5, { stiffness: 180, damping: 22 });

      function syncParams() {
        const rad = (Number(FORMA.params.radius) || 145) + 'px';
        const inten = String(Number(FORMA.params.intensity) || 1);
        grid.style.setProperty('--rad', rad);
        grid.style.setProperty('--int', inten);
      }

      stage.addEventListener('pointermove', (e) => {
        idle.markInput();
        const r = grid.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width);
        py.set((e.clientY - r.top) / r.height);
      });

      syncParams();
      FORMA.onUpdate(syncParams);

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          px.set(0.5 + Math.cos(elapsed * 1.35) * 0.44);
          py.set(0.5 + Math.sin(elapsed * 2.1) * 0.42);
        }
        const nx = px.step(dt);
        const ny = py.step(dt);
        const gr = grid.getBoundingClientRect();
        const absX = gr.left + nx * gr.width;
        const absY = gr.top + ny * gr.height;
        for (let i = 0; i < tiles.length; i++) {
          const tr = tiles[i].getBoundingClientRect();
          tiles[i].style.setProperty('--mx', (absX - tr.left).toFixed(1) + 'px');
          tiles[i].style.setProperty('--my', (absY - tr.top).toFixed(1) + 'px');
        }
      });
    `,
  },

  // 118. Elastic Accordion Card Stack
  {
    slug: 'motion-elastic-accordion',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '弹性阻尼卡片堆叠',
    titleEn: 'Elastic Accordion Card Stack',
    summaryZh: '三层纵向卡片手风琴，激活项以弹性阻尼高度舒展并揭示细节，相邻卡片平滑让位。',
    summaryEn: 'Three-card vertical accordion stack expanding the active card with damped spring bounce and staggered detail reveal.',
    tags: ['弹簧动画', '卡片', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#0284c7' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 260, min: 140, max: 440, step: 10 },
      { key: 'damping', labelZh: '阻尼系数', labelEn: 'Damping', type: 'range', defaultValue: 20, min: 12, max: 34, step: 1 },
    ],
    html: `
      <div class="ea-stack">
        <div class="ea-card is-open" data-i="0">
          <div class="ea-head">
            <span class="ea-dot"></span>
            <span class="ea-title">Spatial Audio Engine</span>
            <svg class="ea-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="6 9 12 15 18 9"/></svg>
          </div>
          <div class="ea-body">Dynamic head tracking maps 24-bit studio acoustics cleanly across three spatial depth planes.</div>
        </div>
        <div class="ea-card" data-i="1">
          <div class="ea-head">
            <span class="ea-dot"></span>
            <span class="ea-title">ProMotion 120Hz</span>
            <svg class="ea-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="6 9 12 15 18 9"/></svg>
          </div>
          <div class="ea-body">Adaptive refresh rates scale from 10Hz static ink to 120Hz spring gestures with zero frame judder.</div>
        </div>
        <div class="ea-card" data-i="2">
          <div class="ea-head">
            <span class="ea-dot"></span>
            <span class="ea-title">True Tone Optics</span>
            <svg class="ea-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="6 9 12 15 18 9"/></svg>
          </div>
          <div class="ea-body">Multi-channel ambient sensing balances white point warmth seamlessly for paper-like readability.</div>
        </div>
      </div>
    `,
    css: `
      .ea-stack {
        width: 348px;
        display: flex;
        flex-direction: column;
        gap: 9px;
      }
      .ea-card {
        overflow: hidden;
        border-radius: 17px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 10px 24px -14px rgba(0, 0, 0, 0.14);
        cursor: pointer;
        will-change: height;
        transition: border-color 200ms ease;
      }
      .ea-card.is-open {
        border-color: color-mix(in srgb, var(--accent) 42%, var(--line));
      }
      .ea-head {
        height: 48px;
        padding: 0 15px;
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .ea-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--line-strong);
        transition: background 200ms ease;
      }
      .ea-card.is-open .ea-dot { background: var(--accent); }
      .ea-title {
        flex: 1;
        font-size: 13.5px;
        font-weight: 600;
        color: var(--ink);
      }
      .ea-chev {
        width: 16px;
        height: 16px;
        color: var(--ink-3);
        will-change: transform;
      }
      .ea-body {
        padding: 0 15px 14px 33px;
        font-size: 12px;
        line-height: 1.5;
        color: var(--ink-2);
        will-change: transform, opacity;
      }
    `,
    js: `
      const cards = Array.from(stage.querySelectorAll('.ea-card'));
      const idle = FORMA.createIdleController(stage, 2200);
      const CLOSED_H = 48;
      const OPEN_H = 104;

      let active = 0;
      const springs = cards.map((_, i) => new FORMA.Spring(i === 0 ? 1 : 0, { stiffness: 260, damping: 20 }));

      function syncParams() {
        const k = Number(FORMA.params.stiffness) || 260;
        const d = Number(FORMA.params.damping) || 20;
        springs.forEach((s) => { s.stiffness = k; s.damping = d; });
      }

      function setOpen(idx) {
        active = idx;
        cards.forEach((c, i) => {
          c.classList.toggle('is-open', i === idx);
          springs[i].set(i === idx ? 1 : 0);
        });
      }

      cards.forEach((c, i) => {
        c.addEventListener('click', () => { idle.markInput(); setOpen(i); });
        c.addEventListener('pointerenter', () => { idle.markInput(); setOpen(i); });
      });

      syncParams();
      FORMA.onUpdate(syncParams);

      let clock = 0.6;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          clock += dt;
          if (clock >= 1.2) {
            clock = 0;
            setOpen((active + 1) % cards.length);
          }
        }
        cards.forEach((card, i) => {
          const t = springs[i].step(dt);
          const tc = FORMA.clamp(t, 0, 1);
          const h = FORMA.lerp(CLOSED_H, OPEN_H, t);
          card.style.height = Math.max(CLOSED_H, h).toFixed(2) + 'px';
          const chev = card.querySelector('.ea-chev');
          const body = card.querySelector('.ea-body');
          chev.style.transform = 'rotate(' + (tc * 180).toFixed(1) + 'deg)';
          body.style.opacity = FORMA.smoothstep(0.25, 0.9, tc).toFixed(3);
          body.style.transform = 'translateY(' + ((1 - tc) * -6).toFixed(2) + 'px)';
        });
      });
    `,
  },

  // 119. Stacked Glass Toast Deck
  {
    slug: 'motion-toast-deck',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '堆叠弹性玻璃通知托盘',
    titleEn: 'Stacked Glass Toast Deck',
    summaryZh: '三张磨砂玻璃通知卡默认叠放，悬停或点击优雅展开列表，支持横向拖拽轻扫清除并循环补位。',
    summaryEn: 'Three stacked frosted glass notifications unfurling smoothly on hover or click with elastic swipe-to-dismiss recycling.',
    tags: ['微交互', '弹簧动画', '卡片', '交互'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 280, min: 150, max: 460, step: 10 },
      { key: 'spread', labelZh: '展开间距', labelEn: 'Unfurl Gap', type: 'range', defaultValue: 64, min: 48, max: 76, step: 2, unit: 'px' },
    ],
    html: `
      <div class="td-deck">
        <div class="td-toast" data-id="0">
          <span class="td-badge"></span>
          <div class="td-copy">
            <div class="td-title">Design Tokens Synced</div>
            <div class="td-sub">24 optical variables updated</div>
          </div>
          <span class="td-time mono">now</span>
        </div>
        <div class="td-toast" data-id="1">
          <span class="td-badge td-b2"></span>
          <div class="td-copy">
            <div class="td-title">AirDrop Received</div>
            <div class="td-sub">Studio_Render_4K.png</div>
          </div>
          <span class="td-time mono">2m</span>
        </div>
        <div class="td-toast" data-id="2">
          <span class="td-badge td-b3"></span>
          <div class="td-copy">
            <div class="td-title">Build Verified</div>
            <div class="td-sub">60 fps audit passed · 0 errors</div>
          </div>
          <span class="td-time mono">5m</span>
        </div>
      </div>
    `,
    css: `
      .td-deck {
        position: relative;
        width: 316px;
        height: 210px;
        display: flex;
        align-items: flex-start;
        justify-content: center;
        padding-top: 12px;
      }
      .td-toast {
        position: absolute;
        top: 12px;
        left: 0;
        right: 0;
        height: 56px;
        padding: 0 14px;
        border-radius: 17px;
        background: var(--glass-bg);
        border: 1px solid var(--line);
        backdrop-filter: blur(22px) saturate(160%);
        -webkit-backdrop-filter: blur(22px) saturate(160%);
        box-shadow: 0 14px 30px -12px rgba(0, 0, 0, 0.14), 0 1px 0 inset var(--glass-border);
        display: flex;
        align-items: center;
        gap: 11px;
        cursor: grab;
        touch-action: none;
        will-change: transform, opacity;
      }
      [data-theme="dark"] .td-toast {
        box-shadow: 0 18px 34px -10px rgba(0, 0, 0, 0.62), 0 1px 0 inset rgba(255, 255, 255, 0.12);
      }
      .td-toast:active { cursor: grabbing; }
      .td-badge {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 18%, transparent);
        flex-shrink: 0;
      }
      .td-b2 { background: var(--apple-green); box-shadow: 0 0 0 4px color-mix(in srgb, var(--apple-green) 18%, transparent); }
      .td-b3 { background: var(--apple-amber); box-shadow: 0 0 0 4px color-mix(in srgb, var(--apple-amber) 18%, transparent); }
      .td-copy { flex: 1; min-width: 0; }
      .td-title { font-size: 13px; font-weight: 600; color: var(--ink); }
      .td-sub { font-size: 11px; color: var(--ink-3); margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .td-time { font-size: 10px; color: var(--ink-3); }
    `,
    js: `
      const deck = stage.querySelector('.td-deck');
      const els = Array.from(stage.querySelectorAll('.td-toast'));
      const idle = FORMA.createIdleController(stage, 2300);

      let order = [0, 1, 2];
      let expanded = false;
      let dragIdx = -1;
      let dragStartX = 0;

      const expSpring = new FORMA.Spring(0, { stiffness: 280, damping: 24 });
      const xSprings = els.map(() => new FORMA.Spring(0, { stiffness: 300, damping: 24 }));
      const ySprings = els.map((_, i) => new FORMA.Spring(i * 11, { stiffness: 280, damping: 24 }));
      const sSprings = els.map((_, i) => new FORMA.Spring(1 - i * 0.05, { stiffness: 280, damping: 24 }));

      function syncParams() {
        const k = Number(FORMA.params.stiffness) || 280;
        const d = Math.round(Math.sqrt(k) * 1.42);
        expSpring.stiffness = k; expSpring.damping = d;
        ySprings.forEach((s) => { s.stiffness = k; s.damping = d; });
        sSprings.forEach((s) => { s.stiffness = k; s.damping = d; });
      }

      function dismiss(elIdx) {
        const pos = order.indexOf(elIdx);
        if (pos === -1) return;
        order.splice(pos, 1);
        order.push(elIdx);
        xSprings[elIdx].snap(-140);
        xSprings[elIdx].set(0);
      }

      deck.addEventListener('pointerenter', () => { idle.markInput(); expanded = true; });
      deck.addEventListener('pointerleave', () => { if (dragIdx === -1) expanded = false; });

      els.forEach((el, idx) => {
        el.addEventListener('pointerdown', (e) => {
          idle.markInput();
          dragIdx = idx;
          dragStartX = e.clientX;
          el.setPointerCapture(e.pointerId);
        });
        el.addEventListener('pointermove', (e) => {
          if (dragIdx !== idx) return;
          idle.markInput();
          xSprings[idx].snap(e.clientX - dragStartX);
        });
        const finish = () => {
          if (dragIdx !== idx) return;
          const dx = xSprings[idx].value;
          dragIdx = -1;
          if (Math.abs(dx) > 76) dismiss(idx);
          else {
            xSprings[idx].set(0);
            if (Math.abs(dx) < 6) expanded = !expanded;
          }
        };
        el.addEventListener('pointerup', finish);
        el.addEventListener('pointercancel', finish);
      });

      syncParams();
      FORMA.onUpdate(syncParams);

      let clock = 0.85;
      let phase = 0;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle && dragIdx === -1) {
          clock += dt;
          if (clock >= 1.35) {
            clock = 0;
            phase = (phase + 1) % 3;
            if (phase === 1) expanded = true;
            else if (phase === 2) { expanded = true; dismiss(order[0]); }
            else expanded = false;
          }
        }
        expSpring.set(expanded ? 1 : 0);
        const ex = FORMA.clamp(expSpring.step(dt), 0, 1.1);
        const gap = Number(FORMA.params.spread) || 64;

        order.forEach((elIdx, slot) => {
          const ty = FORMA.lerp(slot * 11, slot * gap, ex);
          const ts = FORMA.lerp(1 - slot * 0.055, 1, ex);
          ySprings[elIdx].set(ty);
          sSprings[elIdx].set(ts);

          const x = dragIdx === elIdx ? xSprings[elIdx].value : xSprings[elIdx].step(dt);
          const y = ySprings[elIdx].step(dt);
          const sc = sSprings[elIdx].step(dt);
          const op = FORMA.clamp(1 - Math.abs(x) / 170, 0.15, 1) * FORMA.lerp(1 - slot * 0.14, 1, ex);

          const el = els[elIdx];
          el.style.zIndex = String(10 - slot);
          el.style.opacity = op.toFixed(3);
          el.style.transform = 'translate3d(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px,0) scale(' + sc.toFixed(4) + ')';
        });
      });
    `,
  },

  // 120. Top Live Status Pill
  {
    slug: 'motion-status-pill',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '顶部液态融合状态胶囊',
    titleEn: 'Top Live Status Pill',
    summaryZh: '悬浮状态胶囊在 Syncing、Live 与 Alert 三态之间执行弹簧宽度与图标形态连续变形。',
    summaryEn: 'Floating live status pill morphing width, accent aura, and vector icon smoothly across Syncing, Live, and Alert states.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '同步强调色', labelEn: 'Sync Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 310, min: 160, max: 480, step: 10 },
      { key: 'damping', labelZh: '阻尼系数', labelEn: 'Damping', type: 'range', defaultValue: 24, min: 14, max: 36, step: 1 },
    ],
    html: `
      <div class="sp-wrap">
        <button class="sp-pill" type="button" aria-label="Cycle Status">
          <span class="sp-icon-slot">
            <span class="sp-ring"></span>
            <span class="sp-wave"><i></i><i></i><i></i></span>
            <span class="sp-alert">!</span>
          </span>
          <span class="sp-text">Syncing Cloud</span>
          <span class="sp-meta mono">68%</span>
        </button>
        <div class="sp-tabs">
          <button data-s="0" class="is-on">Syncing</button>
          <button data-s="1">Live</button>
          <button data-s="2">Alert</button>
        </div>
      </div>
    `,
    css: `
      .sp-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 22px;
      }
      .sp-pill {
        position: relative;
        height: 46px;
        padding: 0 16px;
        border-radius: 999px;
        background: #111114;
        color: #f5f5f7;
        border: 1px solid rgba(255, 255, 255, 0.14);
        box-shadow: 0 18px 38px -12px rgba(0, 0, 0, 0.35), 0 1px 0 inset rgba(255, 255, 255, 0.12);
        display: flex;
        align-items: center;
        gap: 10px;
        overflow: hidden;
        cursor: pointer;
        font: 500 13px/1 inherit;
        will-change: width, transform;
      }
      .sp-icon-slot {
        position: relative;
        width: 20px;
        height: 20px;
        flex-shrink: 0;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      .sp-ring {
        position: absolute;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        border: 2px solid rgba(255, 255, 255, 0.22);
        border-top-color: var(--accent);
        animation: spSpin 0.85s linear infinite;
      }
      @keyframes spSpin { to { transform: rotate(360deg); } }
      .sp-wave {
        position: absolute;
        display: inline-flex;
        align-items: center;
        gap: 2.5px;
        height: 14px;
        opacity: 0;
      }
      .sp-wave i {
        display: block;
        width: 2.5px;
        height: 10px;
        border-radius: 2px;
        background: #30d158;
        transform-origin: center;
      }
      .sp-alert {
        position: absolute;
        width: 18px;
        height: 18px;
        border-radius: 50%;
        background: #ff9f0a;
        color: #111;
        font-size: 11px;
        font-weight: 800;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
      }
      .sp-text { white-space: nowrap; flex: 1; text-align: left; }
      .sp-meta {
        font-size: 11px;
        padding: 3px 7px;
        border-radius: 99px;
        background: rgba(255, 255, 255, 0.1);
        color: rgba(255, 255, 255, 0.82);
        white-space: nowrap;
      }
      .sp-tabs {
        display: flex;
        gap: 6px;
        padding: 4px;
        border-radius: 99px;
        background: var(--card-bg);
        border: 1px solid var(--line);
      }
      .sp-tabs button {
        border: 0;
        background: transparent;
        color: var(--ink-3);
        font: 500 11.5px/1 inherit;
        padding: 6px 12px;
        border-radius: 99px;
        cursor: pointer;
        transition: background 180ms, color 180ms;
      }
      .sp-tabs button.is-on {
        background: var(--accent);
        color: #fff;
      }
    `,
    js: `
      const pill = stage.querySelector('.sp-pill');
      const ring = stage.querySelector('.sp-ring');
      const wave = stage.querySelector('.sp-wave');
      const waveBars = Array.from(wave.querySelectorAll('i'));
      const alertIco = stage.querySelector('.sp-alert');
      const textEl = stage.querySelector('.sp-text');
      const metaEl = stage.querySelector('.sp-meta');
      const tabs = Array.from(stage.querySelectorAll('.sp-tabs button'));
      const idle = FORMA.createIdleController(stage, 2300);

      const STATES = [
        { w: 196, label: 'Syncing Cloud', meta: '68%', color: 'var(--accent)' },
        { w: 162, label: 'Studio Live', meta: '120fps', color: '#30d158' },
        { w: 226, label: 'Focus Mode Active', meta: 'DND', color: '#ff9f0a' },
      ];

      let stateIdx = 0;
      const wSpring = new FORMA.Spring(STATES[0].w, { stiffness: 310, damping: 24 });
      const pressSpring = new FORMA.Spring(1, { stiffness: 460, damping: 24 });

      function syncParams() {
        wSpring.stiffness = Number(FORMA.params.stiffness) || 310;
        wSpring.damping = Number(FORMA.params.damping) || 24;
      }

      function applyState(idx) {
        stateIdx = idx;
        const st = STATES[idx];
        wSpring.set(st.w);
        pressSpring.impulse(-0.9);
        textEl.textContent = st.label;
        metaEl.textContent = st.meta;
        ring.style.opacity = idx === 0 ? '1' : '0';
        wave.style.opacity = idx === 1 ? '1' : '0';
        alertIco.style.opacity = idx === 2 ? '1' : '0';
        tabs.forEach((t, i) => t.classList.toggle('is-on', i === idx));
      }

      pill.addEventListener('pointerdown', () => { idle.markInput(); pressSpring.set(0.96); });
      window.addEventListener('pointerup', () => pressSpring.set(1));
      pill.addEventListener('click', () => {
        idle.markInput();
        applyState((stateIdx + 1) % STATES.length);
      });
      tabs.forEach((t, i) => {
        t.addEventListener('click', () => { idle.markInput(); applyState(i); });
      });

      syncParams();
      applyState(0);
      FORMA.onUpdate(syncParams);

      let clock = 0.7;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          clock += dt;
          if (clock >= 1.35) {
            clock = 0;
            applyState((stateIdx + 1) % STATES.length);
          }
        }
        const w = wSpring.step(dt);
        const s = pressSpring.step(dt);
        pill.style.width = w.toFixed(2) + 'px';
        pill.style.transform = 'scale(' + s.toFixed(4) + ')';
        if (stateIdx === 0) {
          metaEl.textContent = Math.round(52 + 44 * (0.5 + 0.5 * Math.sin(elapsed * 2.2))) + '%';
        } else if (stateIdx === 1) {
          waveBars.forEach((b, i) => {
            const sy = 0.45 + 0.7 * (0.5 + 0.5 * Math.sin(elapsed * 7 + i * 1.4));
            b.style.transform = 'scaleY(' + sy.toFixed(2) + ')';
          });
        }
      });
    `,
  },

  // 121. Depth Scale Modal Sheet
  {
    slug: 'motion-depth-modal',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '景深渐变模态浮层抽屉',
    titleEn: 'Depth Scale Modal Sheet',
    summaryZh: '模态浮层向前弹簧聚焦时，底层主视图同步后退缩放并产生微模糊与压暗遮罩，形成清晰景深层次。',
    summaryEn: 'Modal sheet scaling forward with spring focus while the background workspace smoothly recedes, blurs, and dims.',
    tags: ['3D 动效', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'depth', labelZh: '景深退行', labelEn: 'Recede Depth', type: 'range', defaultValue: 1, min: 0.4, max: 1.5, step: 0.1 },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 280, min: 150, max: 460, step: 10 },
    ],
    html: `
      <div class="dm-frame">
        <div class="dm-bg">
          <div class="dm-nav">
            <span class="dm-brand">Forma Workspace</span>
            <button class="dm-open-btn" type="button">Export…</button>
          </div>
          <div class="dm-cards">
            <div class="dm-mini"><span>Render</span><strong class="mono">60 FPS</strong></div>
            <div class="dm-mini"><span>Format</span><strong class="mono">SVG + CSS</strong></div>
          </div>
          <div class="dm-line-row"><i></i><i></i></div>
        </div>
        <div class="dm-scrim"></div>
        <div class="dm-modal">
          <div class="dm-m-head">
            <span>Export Component</span>
            <button class="dm-close" type="button" aria-label="Close">×</button>
          </div>
          <div class="dm-m-desc">Standalone zero-dependency HTML bundle with live spring tokens.</div>
          <div class="dm-m-actions">
            <button class="dm-btn-ghost" type="button">Cancel</button>
            <button class="dm-btn-primary" type="button">Export Bundle</button>
          </div>
        </div>
      </div>
    `,
    css: `
      .dm-frame {
        position: relative;
        width: 392px;
        height: 252px;
        border-radius: 22px;
        overflow: hidden;
        background: var(--card-surface);
        border: 1px solid var(--line-strong);
        box-shadow: 0 22px 46px -18px rgba(0, 0, 0, 0.18);
      }
      .dm-bg {
        position: absolute;
        inset: 12px;
        padding: 16px;
        border-radius: 16px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        display: flex;
        flex-direction: column;
        gap: 14px;
        will-change: transform, filter;
      }
      .dm-nav { display: flex; align-items: center; justify-content: space-between; }
      .dm-brand { font-size: 13px; font-weight: 600; color: var(--ink); }
      .dm-open-btn {
        border: 0;
        padding: 6px 12px;
        border-radius: 99px;
        background: var(--accent);
        color: #fff;
        font: 500 11.5px/1 inherit;
        cursor: pointer;
      }
      .dm-cards { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
      .dm-mini {
        padding: 12px;
        border-radius: 12px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .dm-mini span { font-size: 11px; color: var(--ink-3); }
      .dm-mini strong { font-size: 14px; color: var(--ink); }
      .dm-line-row { display: flex; flex-direction: column; gap: 8px; margin-top: auto; }
      .dm-line-row i { display: block; height: 8px; border-radius: 4px; background: var(--card-surface); }
      .dm-line-row i:last-child { width: 68%; }
      .dm-scrim {
        position: absolute;
        inset: 0;
        background: rgba(0, 0, 0, 0.34);
        opacity: 0;
        pointer-events: none;
      }
      .dm-modal {
        position: absolute;
        left: 44px;
        right: 44px;
        top: 50%;
        margin-top: -78px;
        padding: 18px;
        border-radius: 20px;
        background: var(--card-bg);
        border: 1px solid var(--line-strong);
        box-shadow: 0 26px 56px -14px rgba(0, 0, 0, 0.35);
        will-change: transform, opacity;
      }
      .dm-m-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 14px;
        font-weight: 600;
        color: var(--ink);
        margin-bottom: 8px;
      }
      .dm-close {
        width: 24px;
        height: 24px;
        border-radius: 50%;
        border: 0;
        background: var(--card-surface);
        color: var(--ink-2);
        font-size: 16px;
        line-height: 1;
        cursor: pointer;
      }
      .dm-m-desc { font-size: 12px; line-height: 1.5; color: var(--ink-2); margin-bottom: 16px; }
      .dm-m-actions { display: flex; justify-content: flex-end; gap: 8px; }
      .dm-btn-ghost, .dm-btn-primary {
        border: 0;
        padding: 8px 13px;
        border-radius: 10px;
        font: 500 12px/1 inherit;
        cursor: pointer;
      }
      .dm-btn-ghost { background: var(--card-surface); color: var(--ink-2); }
      .dm-btn-primary { background: var(--accent); color: #fff; }
    `,
    js: `
      const bg = stage.querySelector('.dm-bg');
      const scrim = stage.querySelector('.dm-scrim');
      const modal = stage.querySelector('.dm-modal');
      const openBtn = stage.querySelector('.dm-open-btn');
      const closeBtns = stage.querySelectorAll('.dm-close, .dm-btn-ghost, .dm-btn-primary');
      const idle = FORMA.createIdleController(stage, 2300);

      let isOpen = true;
      const openSpring = new FORMA.Spring(0, { stiffness: 280, damping: 25 });

      function syncParams() {
        const k = Number(FORMA.params.stiffness) || 280;
        openSpring.stiffness = k;
        openSpring.damping = Math.round(Math.sqrt(k) * 1.48);
      }

      function setOpen(next) {
        isOpen = next;
        openSpring.set(isOpen ? 1 : 0);
        scrim.style.pointerEvents = isOpen ? 'auto' : 'none';
        modal.style.pointerEvents = isOpen ? 'auto' : 'none';
      }

      openBtn.addEventListener('click', () => { idle.markInput(); setOpen(true); });
      scrim.addEventListener('click', () => { idle.markInput(); setOpen(false); });
      closeBtns.forEach((b) => b.addEventListener('click', () => { idle.markInput(); setOpen(false); }));

      syncParams();
      setOpen(true);
      FORMA.onUpdate(syncParams);

      let clock = 0.65;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          clock += dt;
          if (clock >= 1.5) {
            clock = 0;
            setOpen(!isOpen);
          }
        }
        const t = openSpring.step(dt);
        const tc = FORMA.clamp(t, 0, 1);
        const dep = Number(FORMA.params.depth) || 1;

        const bgScale = 1 - 0.08 * dep * tc;
        const bgY = -8 * dep * tc;
        const blur = 2.6 * dep * tc;
        bg.style.transform = 'translate3d(0,' + bgY.toFixed(2) + 'px,0) scale(' + bgScale.toFixed(4) + ')';
        bg.style.filter = blur > 0.05 ? 'blur(' + blur.toFixed(2) + 'px)' : 'none';

        scrim.style.opacity = tc.toFixed(3);
        const mScale = FORMA.lerp(0.92, 1, t);
        const mY = FORMA.lerp(26, 0, t);
        modal.style.opacity = tc.toFixed(3);
        modal.style.transform = 'translate3d(0,' + mY.toFixed(2) + 'px,0) scale(' + mScale.toFixed(4) + ')';
      });
    `,
  },
  // 122. Edge-Lit Context Menu
  {
    slug: 'motion-context-menu',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '边缘高光上下文右键菜单',
    titleEn: 'Edge-Lit Context Menu',
    summaryZh: '暗黑磨砂上下文菜单，具备顶部微光边缘、跟随悬停行阻尼滑行的玻璃高光条与快捷键徽章。',
    summaryEn: 'Frosted obsidian context menu with a cursor-tracking spring highlight row, edge rim illumination, and shortcut badges.',
    tags: ['暗黑质感', '微交互', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '边缘高光色', labelEn: 'Edge Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 360, min: 180, max: 540, step: 10 },
      { key: 'glow', labelZh: '高光亮度', labelEn: 'Edge Glow', type: 'range', defaultValue: 1, min: 0.3, max: 1.6, step: 0.1 },
    ],
    html: `
      <div class="cm-menu">
        <div class="cm-rim"></div>
        <div class="cm-hl"></div>
        <button class="cm-row is-active" data-i="0"><span>Duplicate Layer</span><kbd class="mono">⌘D</kbd></button>
        <button class="cm-row" data-i="1"><span>Copy Optical Style</span><kbd class="mono">⌥⌘C</kbd></button>
        <button class="cm-row" data-i="2"><span>Group Selection</span><kbd class="mono">⌘G</kbd></button>
        <div class="cm-sep"></div>
        <button class="cm-row" data-i="3"><span>Export Vector SVG</span><kbd class="mono">⇧⌘E</kbd></button>
        <button class="cm-row cm-danger" data-i="4"><span>Delete Element</span><kbd class="mono">⌫</kbd></button>
      </div>
    `,
    css: `
      .cm-menu {
        position: relative;
        width: 256px;
        padding: 7px;
        border-radius: 18px;
        background: var(--card-bg);
        border: 1px solid var(--line-strong);
        box-shadow: 0 26px 56px -14px rgba(0, 0, 0, 0.55), 0 1px 0 inset rgba(255, 255, 255, 0.12);
        overflow: hidden;
      }
      .cm-rim {
        position: absolute;
        left: 0;
        top: 0;
        width: 2px;
        height: 44px;
        border-radius: 2px;
        background: var(--accent);
        box-shadow: 0 0 14px var(--accent);
        pointer-events: none;
        will-change: transform, opacity;
      }
      .cm-hl {
        position: absolute;
        left: 7px;
        right: 7px;
        top: 0;
        height: 36px;
        border-radius: 11px;
        background: color-mix(in srgb, var(--accent) 16%, transparent);
        border: 1px solid color-mix(in srgb, var(--accent) 32%, transparent);
        pointer-events: none;
        will-change: transform;
      }
      .cm-row {
        position: relative;
        z-index: 1;
        width: 100%;
        height: 36px;
        padding: 0 11px;
        border: 0;
        background: transparent;
        color: var(--ink-2);
        display: flex;
        align-items: center;
        justify-content: space-between;
        font: 500 12.5px/1 inherit;
        cursor: pointer;
        border-radius: 11px;
        transition: color 150ms ease;
      }
      .cm-row.is-active { color: var(--ink); }
      .cm-row.cm-danger.is-active { color: var(--apple-red); }
      .cm-row kbd {
        font-size: 10.5px;
        color: var(--ink-3);
        padding: 2px 6px;
        border-radius: 6px;
        background: var(--card-surface);
        border: 1px solid var(--line);
      }
      .cm-row.is-active kbd {
        color: var(--accent);
        border-color: color-mix(in srgb, var(--accent) 35%, var(--line));
      }
      .cm-sep {
        height: 1px;
        margin: 5px 8px;
        background: var(--line);
      }
    `,
    js: `
      const rows = Array.from(stage.querySelectorAll('.cm-row'));
      const hl = stage.querySelector('.cm-hl');
      const rim = stage.querySelector('.cm-rim');
      const idle = FORMA.createIdleController(stage, 2100);

      let active = 0;
      const ySpring = new FORMA.Spring(7, { stiffness: 360, damping: 28 });
      const pressSpring = new FORMA.Spring(1, { stiffness: 450, damping: 25 });

      function syncParams() {
        const k = Number(FORMA.params.stiffness) || 360;
        ySpring.stiffness = k;
        ySpring.damping = Math.round(Math.sqrt(k) * 1.46);
        rim.style.opacity = String(FORMA.clamp(Number(FORMA.params.glow) || 1, 0.25, 1.5));
      }

      function focusRow(idx, snap) {
        active = idx;
        const y = rows[idx].offsetTop;
        if (snap) ySpring.snap(y);
        else ySpring.set(y);
        rows.forEach((r, i) => r.classList.toggle('is-active', i === idx));
        const isDanger = rows[idx].classList.contains('cm-danger');
        hl.style.background = isDanger
          ? 'color-mix(in srgb, var(--apple-red) 16%, transparent)'
          : 'color-mix(in srgb, var(--accent) 16%, transparent)';
        hl.style.borderColor = isDanger
          ? 'color-mix(in srgb, var(--apple-red) 35%, transparent)'
          : 'color-mix(in srgb, var(--accent) 32%, transparent)';
        rim.style.background = isDanger ? 'var(--apple-red)' : 'var(--accent)';
        rim.style.boxShadow = '0 0 14px ' + (isDanger ? 'var(--apple-red)' : 'var(--accent)');
      }

      rows.forEach((row, i) => {
        row.addEventListener('pointerenter', () => { idle.markInput(); focusRow(i, false); });
        row.addEventListener('pointerdown', () => { idle.markInput(); focusRow(i, false); pressSpring.set(0.97); });
      });
      window.addEventListener('pointerup', () => pressSpring.set(1));

      syncParams();
      focusRow(0, true);
      FORMA.onUpdate(syncParams);

      let clock = 0.5;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          clock += dt;
          if (clock >= 0.85) {
            clock = 0;
            focusRow((active + 1) % rows.length, false);
          }
        }
        const y = ySpring.step(dt);
        const s = pressSpring.step(dt);
        hl.style.transform = 'translate3d(0,' + y.toFixed(2) + 'px,0) scale(' + s.toFixed(4) + ')';
        rim.style.transform = 'translate3d(0,' + (y - 4).toFixed(2) + 'px,0)';
      });
    `,
  },

  // 123. Undo Toast Bar
  {
    slug: 'motion-undo-bar',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '拖拽吸附撤销操作条',
    titleEn: 'Undo Toast Bar',
    summaryZh: '可拖拽关闭的撤销通知条，底部配备 60fps 顺滑倒计时细线与点击撤销弹性反馈脉冲。',
    summaryEn: 'Dismissible undo toast bar featuring a smooth draining countdown hairline, horizontal drag-dismiss, and spring Undo burst.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'duration', labelZh: '倒计时时长', labelEn: 'Countdown', type: 'range', defaultValue: 4.5, min: 2, max: 8, step: 0.5, unit: 's' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 300, min: 160, max: 460, step: 10 },
    ],
    html: `
      <div class="ub-wrap">
        <div class="ub-bar">
          <div class="ub-ico">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/></svg>
          </div>
          <div class="ub-copy">
            <div class="ub-title">Layer Archived</div>
            <div class="ub-sub mono">3.8s remaining · drag to dismiss</div>
          </div>
          <button class="ub-undo" type="button">Undo</button>
          <div class="ub-progress"><i></i></div>
        </div>
      </div>
    `,
    css: `
      .ub-wrap {
        width: 356px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .ub-bar {
        position: relative;
        width: 344px;
        height: 60px;
        padding: 0 12px 0 14px;
        border-radius: 18px;
        overflow: hidden;
        background: var(--glass-bg);
        border: 1px solid var(--line);
        backdrop-filter: blur(22px) saturate(160%);
        -webkit-backdrop-filter: blur(22px) saturate(160%);
        box-shadow: 0 18px 40px -14px rgba(0, 0, 0, 0.16), 0 1px 0 inset var(--glass-border);
        display: flex;
        align-items: center;
        gap: 12px;
        cursor: grab;
        touch-action: none;
        will-change: transform, opacity;
      }
      [data-theme="dark"] .ub-bar {
        box-shadow: 0 22px 44px -12px rgba(0, 0, 0, 0.68), 0 1px 0 inset rgba(255, 255, 255, 0.12);
      }
      .ub-bar:active { cursor: grabbing; }
      .ub-ico {
        width: 32px;
        height: 32px;
        border-radius: 10px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        color: var(--ink-2);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .ub-ico svg { width: 16px; height: 16px; }
      .ub-copy { flex: 1; min-width: 0; }
      .ub-title { font-size: 13px; font-weight: 600; color: var(--ink); }
      .ub-sub { font-size: 10.5px; color: var(--ink-3); margin-top: 2px; }
      .ub-undo {
        border: 0;
        height: 32px;
        padding: 0 14px;
        border-radius: 10px;
        background: var(--accent);
        color: #fff;
        font: 600 12px/1 inherit;
        cursor: pointer;
        transition: transform 140ms ease;
      }
      .ub-undo:active { transform: scale(0.95); }
      .ub-progress {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 2.5px;
        background: var(--line);
      }
      .ub-progress i {
        display: block;
        height: 100%;
        width: 100%;
        background: var(--accent);
        transform-origin: left center;
        will-change: transform;
      }
    `,
    js: `
      const bar = stage.querySelector('.ub-bar');
      const titleEl = stage.querySelector('.ub-title');
      const subEl = stage.querySelector('.ub-sub');
      const undoBtn = stage.querySelector('.ub-undo');
      const progBar = stage.querySelector('.ub-progress i');
      const idle = FORMA.createIdleController(stage, 2400);

      let progress = 1;
      let restoredTimer = 0;
      let dragging = false;
      let startX = 0;

      const xSpring = new FORMA.Spring(0, { stiffness: 300, damping: 24 });
      const sSpring = new FORMA.Spring(1, { stiffness: 380, damping: 22 });

      function syncParams() {
        const k = Number(FORMA.params.stiffness) || 300;
        xSpring.stiffness = k;
        xSpring.damping = Math.round(Math.sqrt(k) * 1.4);
      }

      function triggerUndo() {
        restoredTimer = 1.1;
        titleEl.textContent = 'Layer Restored';
        subEl.textContent = 'Undo applied smoothly';
        undoBtn.textContent = 'Done';
        sSpring.impulse(1.8);
      }

      function resetBar() {
        progress = 1;
        restoredTimer = 0;
        titleEl.textContent = 'Layer Archived';
        undoBtn.textContent = 'Undo';
        xSpring.snap(-32);
        xSpring.set(0);
      }

      undoBtn.addEventListener('pointerdown', (e) => e.stopPropagation());
      undoBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        idle.markInput();
        triggerUndo();
      });

      bar.addEventListener('pointerdown', (e) => {
        idle.markInput();
        dragging = true;
        startX = e.clientX;
        bar.setPointerCapture(e.pointerId);
      });
      bar.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        idle.markInput();
        xSpring.snap(e.clientX - startX);
      });
      const finish = () => {
        if (!dragging) return;
        dragging = false;
        if (Math.abs(xSpring.value) > 90) {
          resetBar();
        } else {
          xSpring.set(0);
        }
      };
      bar.addEventListener('pointerup', finish);
      bar.addEventListener('pointercancel', finish);

      syncParams();
      FORMA.onUpdate(syncParams);

      FORMA.createLoop(({ dt }) => {
        const dur = Number(FORMA.params.duration) || 4.5;
        if (restoredTimer > 0) {
          restoredTimer -= dt;
          if (restoredTimer <= 0) resetBar();
        } else if (!dragging) {
          progress -= dt / dur;
          if (progress <= 0) {
            if (idle.idle) triggerUndo();
            else resetBar();
          } else {
            subEl.textContent = (progress * dur).toFixed(1) + 's remaining · drag to dismiss';
          }
        }
        const x = dragging ? xSpring.value : xSpring.step(dt);
        const s = sSpring.step(dt);
        const op = FORMA.clamp(1 - Math.abs(x) / 180, 0.2, 1);
        bar.style.opacity = op.toFixed(3);
        bar.style.transform = 'translate3d(' + x.toFixed(2) + 'px,0,0) scale(' + s.toFixed(4) + ')';
        progBar.style.transform = 'scaleX(' + FORMA.clamp(progress, 0, 1).toFixed(4) + ')';
      });
    `,
  },

  // 124. Live Keycap HUD
  {
    slug: 'motion-keycap-hud',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '物理按键实时同步 HUD',
    titleEn: 'Live Keycap HUD',
    summaryZh: '悬浮半透明硬件键帽实时响应真实键盘按键与点击触发，精准呈现物理下压行程与边缘辉光。',
    summaryEn: 'Floating translucent hardware keycaps illuminating and physically depressing on sequence, click, or live keyboard input.',
    tags: ['暗黑质感', '微交互', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '按键背光', labelEn: 'Backlight', type: 'color', defaultValue: '#38bdf8' },
      { key: 'stiffness', labelZh: '回弹刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 420, min: 220, max: 600, step: 20 },
      { key: 'travel', labelZh: '下压键程', labelEn: 'Key Travel', type: 'range', defaultValue: 4.5, min: 2, max: 7, step: 0.5, unit: 'px' },
    ],
    html: `
      <div class="kh-wrap">
        <div class="kh-bay">
          <button class="kh-key" data-k="Meta" data-label="Command"><span>⌘</span></button>
          <button class="kh-key" data-k="Shift" data-label="Shift"><span>⇧</span></button>
          <button class="kh-key" data-k="k" data-label="Quick Search"><span>K</span></button>
          <button class="kh-key kh-wide" data-k=" " data-label="Preview"><span>Space</span></button>
          <button class="kh-key" data-k="Enter" data-label="Execute"><span>↵</span></button>
        </div>
        <div class="kh-hud mono">HUD · <strong class="kh-out">Ready (type or click)</strong></div>
      </div>
    `,
    css: `
      .kh-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 18px;
      }
      .kh-bay {
        display: flex;
        align-items: center;
        gap: 9px;
        padding: 13px 15px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 24px 48px -16px rgba(0, 0, 0, 0.55), 0 1px 0 inset rgba(255, 255, 255, 0.1);
      }
      .kh-key {
        position: relative;
        min-width: 50px;
        height: 50px;
        padding: 0 14px;
        border-radius: 13px;
        border: 1px solid var(--line-strong);
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.11), rgba(255, 255, 255, 0.03));
        color: var(--ink);
        font: 600 15px/1 inherit;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        box-shadow: 0 5px 0 rgba(0, 0, 0, 0.45), 0 1px 0 inset rgba(255, 255, 255, 0.22);
        will-change: transform, box-shadow;
      }
      [data-theme="light"] .kh-key {
        background: linear-gradient(180deg, #ffffff, #ededf0);
        box-shadow: 0 5px 0 rgba(0, 0, 0, 0.14), 0 1px 0 inset #ffffff;
      }
      .kh-wide { min-width: 96px; font-size: 12px; letter-spacing: 0.03em; }
      .kh-key.is-down {
        border-color: var(--accent);
        color: var(--accent);
      }
      .kh-hud {
        font-size: 11px;
        color: var(--ink-3);
        padding: 5px 12px;
        border-radius: 99px;
        background: var(--card-bg);
        border: 1px solid var(--line);
      }
      .kh-out { color: var(--accent); font-weight: 600; }
    `,
    js: `
      const keys = Array.from(stage.querySelectorAll('.kh-key'));
      const out = stage.querySelector('.kh-out');
      const idle = FORMA.createIdleController(stage, 2100);

      const springs = keys.map(() => new FORMA.Spring(0, { stiffness: 420, damping: 24 }));
      const timers = keys.map(() => 0);

      function syncParams() {
        const k = Number(FORMA.params.stiffness) || 420;
        const d = Math.round(Math.sqrt(k) * 1.2);
        springs.forEach((s) => { s.stiffness = k; s.damping = d; });
      }

      function pressKey(idx, holdSec) {
        if (idx < 0 || idx >= keys.length) return;
        springs[idx].set(1);
        keys[idx].classList.add('is-down');
        timers[idx] = holdSec;
        out.textContent = keys[idx].dataset.label || keys[idx].textContent;
      }

      function releaseKey(idx) {
        if (idx < 0 || idx >= keys.length) return;
        springs[idx].set(0);
        keys[idx].classList.remove('is-down');
      }

      keys.forEach((btn, i) => {
        btn.addEventListener('pointerdown', () => { idle.markInput(); pressKey(i, 99); });
        btn.addEventListener('pointerup', () => { timers[i] = 0; releaseKey(i); });
        btn.addEventListener('pointerleave', () => { if (timers[i] > 10) { timers[i] = 0; releaseKey(i); } });
      });

      window.addEventListener('keydown', (e) => {
        idle.markInput();
        const kLower = e.key.toLowerCase();
        const idx = keys.findIndex((b) => b.dataset.k.toLowerCase() === kLower);
        if (idx !== -1) pressKey(idx, 99);
        else out.textContent = 'Key · ' + (e.key === ' ' ? 'Space' : e.key);
      });
      window.addEventListener('keyup', (e) => {
        const kLower = e.key.toLowerCase();
        const idx = keys.findIndex((b) => b.dataset.k.toLowerCase() === kLower);
        if (idx !== -1) { timers[idx] = 0; releaseKey(idx); }
      });

      syncParams();
      FORMA.onUpdate(syncParams);

      let seqIdx = 0;
      let seqClock = 0.45;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          seqClock += dt;
          if (seqClock >= 0.58) {
            seqClock = 0;
            pressKey(seqIdx, 0.34);
            seqIdx = (seqIdx + 1) % keys.length;
          }
        }
        const travel = Number(FORMA.params.travel) || 4.5;
        const isLight = FORMA.theme === 'light';
        for (let i = 0; i < keys.length; i++) {
          if (timers[i] > 0 && timers[i] < 50) {
            timers[i] -= dt;
            if (timers[i] <= 0) releaseKey(i);
          }
          const t = FORMA.clamp(springs[i].step(dt), 0, 1.15);
          const y = t * travel;
          const depth = Math.max(0.8, (1 - t) * 5);
          const baseSh = isLight ? 'rgba(0,0,0,0.14)' : 'rgba(0,0,0,0.48)';
          const glow = t > 0.05 ? ', 0 0 ' + (16 * t).toFixed(1) + 'px color-mix(in srgb, var(--accent) ' + Math.round(t * 55) + '%, transparent)' : '';
          keys[i].style.transform = 'translate3d(0,' + y.toFixed(2) + 'px,0) scale(' + (1 - t * 0.03).toFixed(4) + ')';
          keys[i].style.boxShadow = '0 ' + depth.toFixed(2) + 'px 0 ' + baseSh + glow;
        }
      });
    `,
  },

  // 125. Shortcut Chord Badges
  {
    slug: 'motion-shortcut-chord-badge',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '组合键按压反馈模块',
    titleEn: 'Shortcut Chord Badges',
    summaryZh: '物理雕塑感 ⌘ + ⇧ + P 组合键徽章，按压时呈现微错峰键程下沉、斜切阴影收敛与命令触发脉冲。',
    summaryEn: 'Tactile ⌘ + ⇧ + P physical keycaps depressing in crisp micro-staggered sequence with bevel shadow compression.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '激活强调色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'stiffness', labelZh: '回弹刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 400, min: 200, max: 580, step: 20 },
      { key: 'travel', labelZh: '下压深度', labelEn: 'Key Travel', type: 'range', defaultValue: 4, min: 2, max: 6.5, step: 0.5, unit: 'px' },
    ],
    html: `
      <div class="scb-card" role="button" tabindex="0">
        <div class="scb-chord">
          <div class="scb-cap">⌘</div>
          <span class="scb-plus">+</span>
          <div class="scb-cap">⇧</div>
          <span class="scb-plus">+</span>
          <div class="scb-cap">P</div>
        </div>
        <div class="scb-cmd">
          <span class="scb-dot"></span>
          <span class="scb-name">Command Palette</span>
          <span class="scb-badge mono">READY</span>
        </div>
      </div>
    `,
    css: `
      .scb-card {
        padding: 20px 24px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 20px 42px -16px rgba(0, 0, 0, 0.14);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 16px;
        cursor: pointer;
      }
      .scb-chord {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .scb-plus {
        font-size: 14px;
        font-weight: 500;
        color: var(--ink-3);
      }
      .scb-cap {
        width: 54px;
        height: 54px;
        border-radius: 14px;
        background: linear-gradient(180deg, var(--card-bg), var(--card-surface));
        border: 1px solid var(--line-strong);
        color: var(--ink);
        font-size: 19px;
        font-weight: 600;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 5px 0 var(--line-strong), 0 8px 16px -6px rgba(0, 0, 0, 0.18), 0 1px 0 inset var(--glass-border);
        will-change: transform, box-shadow;
      }
      .scb-cap.is-lit {
        border-color: var(--accent);
        color: var(--accent);
      }
      .scb-cmd {
        width: 100%;
        padding: 8px 12px;
        border-radius: 12px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 12px;
        color: var(--ink-2);
      }
      .scb-dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: var(--line-strong);
        transition: background 160ms ease, box-shadow 160ms ease;
      }
      .scb-cmd.is-fired .scb-dot {
        background: var(--accent);
        box-shadow: 0 0 10px var(--accent);
      }
      .scb-name { flex: 1; font-weight: 500; color: var(--ink); }
      .scb-badge { font-size: 10px; color: var(--ink-3); }
      .scb-cmd.is-fired .scb-badge { color: var(--accent); }
    `,
    js: `
      const card = stage.querySelector('.scb-card');
      const caps = Array.from(stage.querySelectorAll('.scb-cap'));
      const cmd = stage.querySelector('.scb-cmd');
      const badge = stage.querySelector('.scb-badge');
      const idle = FORMA.createIdleController(stage, 2200);

      const springs = caps.map(() => new FORMA.Spring(0, { stiffness: 400, damping: 24 }));
      let chordPhase = -1;
      let chordElapsed = 0;

      function syncParams() {
        const k = Number(FORMA.params.stiffness) || 400;
        const d = Math.round(Math.sqrt(k) * 1.22);
        springs.forEach((s) => { s.stiffness = k; s.damping = d; });
      }

      function fireChord() {
        chordPhase = 0;
        chordElapsed = 0;
      }

      card.addEventListener('pointerdown', () => {
        idle.markInput();
        fireChord();
      });

      syncParams();
      FORMA.onUpdate(syncParams);

      let idleTimer = 0.75;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle && chordPhase === -1) {
          idleTimer += dt;
          if (idleTimer >= 1.25) {
            idleTimer = 0;
            fireChord();
          }
        }
        if (chordPhase >= 0) {
          chordElapsed += dt;
          const delays = [0, 0.08, 0.16];
          const holdEnd = 0.56;
          caps.forEach((c, i) => {
            const active = chordElapsed >= delays[i] && chordElapsed < holdEnd;
            springs[i].set(active ? 1 : 0);
            c.classList.toggle('is-lit', active);
          });
          const fired = chordElapsed >= 0.18 && chordElapsed < 0.78;
          cmd.classList.toggle('is-fired', fired);
          badge.textContent = fired ? 'OPENED' : 'READY';
          if (chordElapsed >= 0.9) chordPhase = -1;
        }
        const travel = Number(FORMA.params.travel) || 4;
        for (let i = 0; i < caps.length; i++) {
          const t = FORMA.clamp(springs[i].step(dt), 0, 1.15);
          const y = t * travel;
          const sh = Math.max(0.8, (1 - t) * 5);
          caps[i].style.transform = 'translate3d(0,' + y.toFixed(2) + 'px,0) scale(' + (1 - t * 0.03).toFixed(4) + ')';
          caps[i].style.boxShadow = '0 ' + sh.toFixed(2) + 'px 0 var(--line-strong), 0 ' + (8 * (1 - t * 0.65)).toFixed(1) + 'px 16px -6px rgba(0,0,0,0.18)';
        }
      });
    `,
  },

  // 126. Spring Poker Card Deck
  {
    slug: 'motion-spring-deck',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '阻尼弹簧扑克卡片堆',
    titleEn: 'Spring Poker Card Deck',
    summaryZh: '可拖拽叠放卡片堆，横向滑过阈值后顶卡弹性飞出，下层卡片按景深阻尼放大补位并循环回叠。',
    summaryEn: 'Draggable stacked card deck with velocity-tilted swipe-away dismissal and spring depth scale-up recycling.',
    tags: ['卡片', '弹簧动画', '交互', '3D 动效'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#0284c7' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 260, min: 140, max: 440, step: 10 },
      { key: 'damping', labelZh: '阻尼系数', labelEn: 'Damping', type: 'range', defaultValue: 20, min: 12, max: 34, step: 1 },
    ],
    html: `
      <div class="spd-deck">
        <div class="spd-card" data-c="0">
          <div class="spd-top"><span class="mono">01 / 04</span><span class="spd-chip">Drag ⇄</span></div>
          <div class="spd-glyph spd-g0"></div>
          <div class="spd-title">Studio Material</div>
          <div class="spd-sub">Tactile layered surface</div>
        </div>
        <div class="spd-card" data-c="1">
          <div class="spd-top"><span class="mono">02 / 04</span><span class="spd-chip">Drag ⇄</span></div>
          <div class="spd-glyph spd-g1"></div>
          <div class="spd-title">Spring Inertia</div>
          <div class="spd-sub">Velocity-aware fling</div>
        </div>
        <div class="spd-card" data-c="2">
          <div class="spd-top"><span class="mono">03 / 04</span><span class="spd-chip">Drag ⇄</span></div>
          <div class="spd-glyph spd-g2"></div>
          <div class="spd-title">Optical Focus</div>
          <div class="spd-sub">Concentric depth cards</div>
        </div>
        <div class="spd-card" data-c="3">
          <div class="spd-top"><span class="mono">04 / 04</span><span class="spd-chip">Drag ⇄</span></div>
          <div class="spd-glyph spd-g3"></div>
          <div class="spd-title">Fluid Continuity</div>
          <div class="spd-sub">Zero-jitter recycle</div>
        </div>
      </div>
    `,
    css: `
      .spd-deck {
        position: relative;
        width: 244px;
        height: 220px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .spd-card {
        position: absolute;
        width: 214px;
        height: 186px;
        padding: 15px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 20px 40px -16px rgba(0, 0, 0, 0.18), 0 1px 0 inset var(--glass-border);
        display: flex;
        flex-direction: column;
        cursor: grab;
        touch-action: none;
        will-change: transform, opacity;
      }
      [data-theme="dark"] .spd-card {
        background: #17171a;
        box-shadow: 0 24px 44px -12px rgba(0, 0, 0, 0.7), 0 1px 0 inset rgba(255, 255, 255, 0.11);
      }
      .spd-card:active { cursor: grabbing; }
      .spd-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 10px;
        color: var(--ink-3);
      }
      .spd-chip {
        padding: 2px 7px;
        border-radius: 99px;
        background: var(--card-surface);
        border: 1px solid var(--line);
      }
      .spd-glyph {
        flex: 1;
        margin: 12px 0;
        border-radius: 13px;
        border: 1px solid var(--line);
      }
      .spd-g0 { background: radial-gradient(circle at 30% 30%, color-mix(in srgb, var(--accent) 34%, transparent), var(--card-surface)); }
      .spd-g1 { background: linear-gradient(135deg, color-mix(in srgb, var(--apple-green) 26%, transparent), var(--card-surface)); }
      .spd-g2 { background: linear-gradient(135deg, color-mix(in srgb, var(--apple-amber) 28%, transparent), var(--card-surface)); }
      .spd-g3 { background: linear-gradient(135deg, color-mix(in srgb, var(--accent) 26%, transparent), color-mix(in srgb, var(--apple-red) 16%, var(--card-surface))); }
      .spd-title { font-size: 14px; font-weight: 600; color: var(--ink); }
      .spd-sub { font-size: 11px; color: var(--ink-3); margin-top: 2px; }
    `,
    js: `
      const cards = Array.from(stage.querySelectorAll('.spd-card'));
      const idle = FORMA.createIdleController(stage, 2300);

      let order = [0, 1, 2, 3];
      let dragCard = -1;
      let startX = 0;
      let startY = 0;

      const xs = cards.map(() => new FORMA.Spring(0, { stiffness: 260, damping: 20 }));
      const ys = cards.map((_, i) => new FORMA.Spring(i * 10, { stiffness: 260, damping: 22 }));
      const rs = cards.map(() => new FORMA.Spring(0, { stiffness: 260, damping: 20 }));
      const ss = cards.map((_, i) => new FORMA.Spring(1 - i * 0.055, { stiffness: 260, damping: 22 }));

      function syncParams() {
        const k = Number(FORMA.params.stiffness) || 260;
        const d = Number(FORMA.params.damping) || 20;
        [xs, ys, rs, ss].forEach((arr) => arr.forEach((s) => { s.stiffness = k; s.damping = d; }));
      }

      function recycleTop(dir) {
        const top = order.shift();
        order.push(top);
        xs[top].snap(dir * 165);
        rs[top].snap(dir * 16);
        xs[top].set(0);
        rs[top].set(0);
      }

      cards.forEach((el, idx) => {
        el.addEventListener('pointerdown', (e) => {
          if (order[0] !== idx) return;
          idle.markInput();
          dragCard = idx;
          startX = e.clientX;
          startY = e.clientY;
          el.setPointerCapture(e.pointerId);
        });
        el.addEventListener('pointermove', (e) => {
          if (dragCard !== idx) return;
          idle.markInput();
          const dx = e.clientX - startX;
          const dy = (e.clientY - startY) * 0.35;
          xs[idx].snap(dx);
          ys[idx].snap(dy);
          rs[idx].snap(dx * 0.11);
        });
        const end = () => {
          if (dragCard !== idx) return;
          const dx = xs[idx].value;
          dragCard = -1;
          if (Math.abs(dx) > 72) {
            recycleTop(dx >= 0 ? 1 : -1);
          } else {
            xs[idx].set(0);
            ys[idx].set(0);
            rs[idx].set(0);
          }
        };
        el.addEventListener('pointerup', end);
        el.addEventListener('pointercancel', end);
      });

      syncParams();
      FORMA.onUpdate(syncParams);

      let clock = 0.7;
      let dir = 1;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle && dragCard === -1) {
          clock += dt;
          if (clock >= 1.2) {
            clock = 0;
            recycleTop(dir);
            dir = -dir;
          }
        }
        order.forEach((idx, slot) => {
          if (dragCard !== idx) {
            xs[idx].set(0);
            ys[idx].set(slot * 11);
            rs[idx].set(slot === 0 ? 0 : (slot % 2 === 1 ? -2.2 : 2.2));
            ss[idx].set(1 - slot * 0.055);
          }
          const x = dragCard === idx ? xs[idx].value : xs[idx].step(dt);
          const y = dragCard === idx ? ys[idx].value : ys[idx].step(dt);
          const r = dragCard === idx ? rs[idx].value : rs[idx].step(dt);
          const s = ss[idx].step(dt);
          const op = FORMA.clamp(1 - Math.abs(x) / 230, 0.2, 1) * (1 - slot * 0.12);

          const el = cards[idx];
          el.style.zIndex = String(10 - slot);
          el.style.opacity = op.toFixed(3);
          el.style.transform =
            'translate3d(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px,0) ' +
            'rotate(' + r.toFixed(2) + 'deg) scale(' + s.toFixed(4) + ')';
        });
      });
    `,
  },

  // 127. Holographic Polarized Pass
  {
    slug: 'motion-holographic-pass',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '全息偏振光会员卡',
    titleEn: 'Holographic Polarized Pass',
    summaryZh: '钛黑全息偏振会员卡，随三维倾斜角度动态折射彩虹干涉箔膜光带与镜面高光。',
    summaryEn: 'Tilt-reactive dark titanium pass with multi-angle iridescent polarized foil gradient shimmer and specular sheen.',
    tags: ['暗黑质感', '3D 动效', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '偏振主色', labelEn: 'Primary Tint', type: 'color', defaultValue: '#38bdf8' },
      { key: 'foil', labelZh: '全息箔膜', labelEn: 'Foil Strength', type: 'range', defaultValue: 1, min: 0.3, max: 1.6, step: 0.1 },
      { key: 'tiltMax', labelZh: '最大倾角', labelEn: 'Max Tilt', type: 'range', defaultValue: 16, min: 6, max: 24, step: 1, unit: '°' },
    ],
    html: `
      <div class="hp-scene">
        <div class="hp-card">
          <div class="hp-foil"></div>
          <div class="hp-spec"></div>
          <div class="hp-grid"></div>
          <div class="hp-top">
            <span class="hp-brand">FORMA STUDIO</span>
            <span class="hp-tier mono">EDITION 04</span>
          </div>
          <div class="hp-chip"><i></i><i></i></div>
          <div class="hp-foot">
            <div>
              <div class="hp-holder">OPTICAL MEMBER</div>
              <div class="hp-id mono">4820 · 9910 · 04</div>
            </div>
            <div class="hp-ring"></div>
          </div>
        </div>
      </div>
    `,
    css: `
      .hp-scene {
        perspective: 900px;
        padding: 16px;
      }
      .hp-card {
        position: relative;
        width: 312px;
        height: 192px;
        padding: 18px 20px;
        border-radius: 22px;
        overflow: hidden;
        background: linear-gradient(145deg, #1b1c22 0%, #0d0e12 58%, #161820 100%);
        border: 1px solid rgba(255, 255, 255, 0.18);
        box-shadow: 0 28px 56px -16px rgba(0, 0, 0, 0.72), 0 1px 0 inset rgba(255, 255, 255, 0.25);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        color: #f5f5f7;
        cursor: pointer;
        transform-style: preserve-3d;
        will-change: transform;
      }
      .hp-foil {
        position: absolute;
        inset: -35%;
        background: conic-gradient(
          from var(--ang, 120deg) at var(--gx, 50%) var(--gy, 50%),
          transparent 0deg,
          color-mix(in srgb, var(--accent) 55%, transparent) 55deg,
          rgba(167, 139, 250, 0.45) 115deg,
          rgba(52, 211, 153, 0.4) 175deg,
          rgba(251, 191, 36, 0.35) 235deg,
          transparent 310deg
        );
        mix-blend-mode: color-dodge;
        pointer-events: none;
        will-change: opacity;
      }
      .hp-spec {
        position: absolute;
        inset: 0;
        background: radial-gradient(220px circle at var(--gx, 50%) var(--gy, 50%), rgba(255, 255, 255, 0.26), transparent 62%);
        pointer-events: none;
      }
      .hp-grid {
        position: absolute;
        inset: 0;
        background: repeating-linear-gradient(125deg, rgba(255, 255, 255, 0.035) 0 1px, transparent 1px 8px);
        pointer-events: none;
      }
      .hp-top, .hp-foot {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .hp-brand { font-size: 12px; font-weight: 700; letter-spacing: 0.14em; }
      .hp-tier {
        font-size: 10px;
        padding: 3px 8px;
        border-radius: 99px;
        background: rgba(255, 255, 255, 0.1);
        border: 1px solid rgba(255, 255, 255, 0.18);
      }
      .hp-chip {
        position: relative;
        z-index: 2;
        width: 38px;
        height: 28px;
        border-radius: 7px;
        border: 1px solid rgba(255, 255, 255, 0.26);
        background: linear-gradient(135deg, rgba(255, 255, 255, 0.22), rgba(255, 255, 255, 0.04));
        display: flex;
        flex-direction: column;
        justify-content: space-evenly;
        padding: 4px;
      }
      .hp-chip i { display: block; height: 1px; background: rgba(255, 255, 255, 0.28); }
      .hp-holder { font-size: 9.5px; letter-spacing: 0.12em; color: rgba(255, 255, 255, 0.6); }
      .hp-id { font-size: 12.5px; margin-top: 3px; letter-spacing: 0.08em; }
      .hp-ring {
        width: 28px;
        height: 28px;
        border-radius: 50%;
        border: 2px solid color-mix(in srgb, var(--accent) 85%, #fff);
        box-shadow: 0 0 14px color-mix(in srgb, var(--accent) 55%, transparent);
      }
    `,
    js: `
      const card = stage.querySelector('.hp-card');
      const foil = stage.querySelector('.hp-foil');
      const idle = FORMA.createIdleController(stage, 2000);

      const rx = new FORMA.Spring(0, { stiffness: 180, damping: 20 });
      const ry = new FORMA.Spring(0, { stiffness: 180, damping: 20 });

      function syncParams() {
        foil.style.opacity = String(FORMA.clamp(Number(FORMA.params.foil) || 1, 0.2, 1.5));
      }

      stage.addEventListener('pointermove', (e) => {
        idle.markInput();
        const r = card.getBoundingClientRect();
        const nx = FORMA.clamp((e.clientX - r.left) / r.width - 0.5, -0.6, 0.6);
        const ny = FORMA.clamp((e.clientY - r.top) / r.height - 0.5, -0.6, 0.6);
        rx.set(-ny * 2);
        ry.set(nx * 2);
      });
      stage.addEventListener('pointerleave', () => {
        rx.set(0);
        ry.set(0);
      });

      syncParams();
      FORMA.onUpdate(syncParams);

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          ry.set(Math.sin(elapsed * 1.5) * 0.82);
          rx.set(Math.cos(elapsed * 1.15) * 0.58);
        }
        const tx = rx.step(dt);
        const ty = ry.step(dt);
        const maxDeg = Number(FORMA.params.tiltMax) || 16;

        card.style.transform = 'rotateX(' + (tx * maxDeg).toFixed(2) + 'deg) rotateY(' + (ty * maxDeg).toFixed(2) + 'deg)';
        const gx = (50 + ty * 38).toFixed(1) + '%';
        const gy = (50 - tx * 38).toFixed(1) + '%';
        const ang = (120 + ty * 95 + tx * 45).toFixed(1) + 'deg';
        card.style.setProperty('--gx', gx);
        card.style.setProperty('--gy', gy);
        card.style.setProperty('--ang', ang);
      });
    `,
  },

  // 128. Hinged Glass Gallery Card
  {
    slug: 'motion-glass-fold',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '玻璃罩悬停画廊折页卡',
    titleEn: 'Hinged Glass Gallery Card',
    summaryZh: '画廊铭牌覆有顶部铰接磨砂玻璃罩，悬停或点击时玻璃罩绕上缘 3D 平滑掀起并展露底层参数。',
    summaryEn: 'Editorial gallery card with a top-hinged frosted glass cover lifting smoothly in 3D perspective to reveal specs underneath.',
    tags: ['3D 动效', '卡片', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'openAngle', labelZh: '掀起角度', labelEn: 'Lift Angle', type: 'range', defaultValue: 48, min: 20, max: 72, step: 2, unit: '°' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 240, min: 130, max: 420, step: 10 },
    ],
    html: `
      <div class="gf-scene">
        <div class="gf-base">
          <div class="gf-under-tag mono">ARCHIVE · NO. 14</div>
          <div class="gf-under-title">Anodized Aluminum</div>
          <div class="gf-under-grid">
            <div><span class="mono">FINISH</span><strong>Bead-Blasted</strong></div>
            <div><span class="mono">TOLERANCE</span><strong>±0.02 mm</strong></div>
          </div>
          <div class="gf-shadow"></div>
          <div class="gf-lid">
            <div class="gf-hinge"></div>
            <div class="gf-orb"></div>
            <div class="gf-lid-foot">
              <span>Hover or Tap to Lift Glass</span>
              <span class="mono">3D HINGE</span>
            </div>
          </div>
        </div>
      </div>
    `,
    css: `
      .gf-scene {
        perspective: 950px;
      }
      .gf-base {
        position: relative;
        width: 286px;
        height: 196px;
        padding: 18px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 22px 44px -16px rgba(0, 0, 0, 0.16);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        cursor: pointer;
        transform-style: preserve-3d;
      }
      .gf-under-tag { font-size: 10px; color: var(--accent); letter-spacing: 0.08em; }
      .gf-under-title { font-size: 17px; font-weight: 700; color: var(--ink); letter-spacing: -0.02em; }
      .gf-under-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
      }
      .gf-under-grid div {
        padding: 9px 10px;
        border-radius: 11px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        display: flex;
        flex-direction: column;
        gap: 3px;
      }
      .gf-under-grid span { font-size: 9px; color: var(--ink-3); }
      .gf-under-grid strong { font-size: 12px; color: var(--ink); }
      .gf-shadow {
        position: absolute;
        inset: 10px 14px 6px;
        border-radius: 18px;
        background: rgba(0, 0, 0, 0.16);
        filter: blur(12px);
        pointer-events: none;
        will-change: transform, opacity;
      }
      .gf-lid {
        position: absolute;
        inset: -1px;
        padding: 14px 18px 16px;
        border-radius: 22px;
        background: var(--glass-bg);
        border: 1px solid var(--glass-border);
        backdrop-filter: blur(16px) saturate(160%);
        -webkit-backdrop-filter: blur(16px) saturate(160%);
        box-shadow: 0 12px 26px -10px rgba(0, 0, 0, 0.16), 0 1px 0 inset rgba(255, 255, 255, 0.75);
        transform-origin: top center;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
        will-change: transform;
      }
      [data-theme="dark"] .gf-lid {
        box-shadow: 0 16px 32px -10px rgba(0, 0, 0, 0.65), 0 1px 0 inset rgba(255, 255, 255, 0.22);
      }
      .gf-hinge {
        width: 48px;
        height: 4px;
        border-radius: 99px;
        background: var(--line-strong);
      }
      .gf-orb {
        width: 58px;
        height: 58px;
        border-radius: 50%;
        background: radial-gradient(circle at 35% 30%, color-mix(in srgb, var(--accent) 55%, #fff), color-mix(in srgb, var(--accent) 18%, transparent));
        border: 1px solid color-mix(in srgb, var(--accent) 45%, transparent);
      }
      .gf-lid-foot {
        width: 100%;
        display: flex;
        justify-content: space-between;
        font-size: 10.5px;
        color: var(--ink-2);
      }
    `,
    js: `
      const base = stage.querySelector('.gf-base');
      const lid = stage.querySelector('.gf-lid');
      const sh = stage.querySelector('.gf-shadow');
      const idle = FORMA.createIdleController(stage, 2200);

      let lifted = false;
      const liftSpring = new FORMA.Spring(0, { stiffness: 240, damping: 20 });

      function syncParams() {
        const k = Number(FORMA.params.stiffness) || 240;
        liftSpring.stiffness = k;
        liftSpring.damping = Math.round(Math.sqrt(k) * 1.32);
      }

      base.addEventListener('pointerenter', () => { idle.markInput(); lifted = true; });
      base.addEventListener('pointerleave', () => { lifted = false; });
      base.addEventListener('click', () => { idle.markInput(); lifted = !lifted; });

      syncParams();
      FORMA.onUpdate(syncParams);

      let clock = 0.7;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          clock += dt;
          if (clock >= 1.45) {
            clock = 0;
            lifted = !lifted;
          }
        }
        liftSpring.set(lifted ? 1 : 0);
        const t = FORMA.clamp(liftSpring.step(dt), -0.05, 1.12);
        const maxAngle = Number(FORMA.params.openAngle) || 48;
        lid.style.transform = 'rotateX(' + (t * maxAngle).toFixed(2) + 'deg)';
        sh.style.opacity = (FORMA.clamp(t, 0, 1) * 0.75).toFixed(3);
        sh.style.transform = 'translateY(' + (t * 14).toFixed(2) + 'px) scale(' + (1 - t * 0.08).toFixed(4) + ')';
      });
    `,
  },

  // 129. Parallax Editorial Window Card
  {
    slug: 'motion-parallax-window',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '视差窗口切片画报卡',
    titleEn: 'Parallax Editorial Window Card',
    summaryZh: '画报窗口卡片内嵌四层独立景深切片，随指针移动产生精细多层次窗口视差与微倾角立体感。',
    summaryEn: 'Framed editorial artwork card with four internal depth layers shifting at staggered parallax multipliers inside a clipped window.',
    tags: ['3D 动效', '卡片', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '氛围色调', labelEn: 'Atmosphere', type: 'color', defaultValue: '#0284c7' },
      { key: 'depth', labelZh: '视差倍率', labelEn: 'Parallax Depth', type: 'range', defaultValue: 1.1, min: 0.4, max: 1.8, step: 0.1 },
      { key: 'stiffness', labelZh: '跟随刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 200, min: 100, max: 360, step: 10 },
    ],
    html: `
      <div class="pw-card">
        <div class="pw-win">
          <div class="pw-layer pw-sky"></div>
          <div class="pw-layer pw-sun"></div>
          <div class="pw-layer pw-ridge-far"></div>
          <div class="pw-layer pw-ridge-near"></div>
          <div class="pw-layer pw-badge mono">ELEV · 2,480M</div>
        </div>
        <div class="pw-meta">
          <div>
            <div class="pw-title">Dolomites Horizon</div>
            <div class="pw-sub">Multi-Plane Optical Window</div>
          </div>
          <span class="pw-pill mono">4 LAYERS</span>
        </div>
      </div>
    `,
    css: `
      .pw-card {
        width: 318px;
        padding: 12px;
        border-radius: 24px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 22px 46px -16px rgba(0, 0, 0, 0.16);
        cursor: pointer;
        will-change: transform;
      }
      .pw-win {
        position: relative;
        height: 176px;
        border-radius: 15px;
        overflow: hidden;
        border: 1px solid var(--line);
        background: #0e1726;
      }
      .pw-layer {
        position: absolute;
        will-change: transform;
      }
      .pw-sky {
        inset: -18px;
        background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 45%, #0c1424) 0%, color-mix(in srgb, var(--accent) 18%, #1e293b) 65%, #334155 100%);
      }
      .pw-sun {
        width: 58px;
        height: 58px;
        left: 56%;
        top: 24px;
        border-radius: 50%;
        background: radial-gradient(circle, #fff7ed 0%, color-mix(in srgb, var(--accent) 40%, #fde68a) 68%, transparent 100%);
        box-shadow: 0 0 38px rgba(253, 230, 138, 0.55);
      }
      .pw-ridge-far {
        left: -28px;
        right: -28px;
        bottom: -14px;
        height: 102px;
        background: color-mix(in srgb, var(--accent) 22%, #1e293b);
        clip-path: polygon(0% 100%, 0% 52%, 22% 24%, 46% 48%, 72% 16%, 100% 45%, 100% 100%);
      }
      .pw-ridge-near {
        left: -34px;
        right: -34px;
        bottom: -18px;
        height: 78px;
        background: #0f172a;
        clip-path: polygon(0% 100%, 0% 62%, 28% 28%, 55% 58%, 84% 22%, 100% 54%, 100% 100%);
      }
      .pw-badge {
        left: 14px;
        top: 14px;
        font-size: 10px;
        padding: 4px 9px;
        border-radius: 99px;
        color: #f8fafc;
        background: rgba(15, 23, 42, 0.52);
        border: 1px solid rgba(255, 255, 255, 0.22);
        backdrop-filter: blur(10px);
      }
      .pw-meta {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 12px 4px 2px;
      }
      .pw-title { font-size: 14px; font-weight: 600; color: var(--ink); }
      .pw-sub { font-size: 11px; color: var(--ink-3); margin-top: 2px; }
      .pw-pill {
        font-size: 10px;
        padding: 4px 8px;
        border-radius: 99px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        color: var(--accent);
      }
    `,
    js: `
      const card = stage.querySelector('.pw-card');
      const sky = stage.querySelector('.pw-sky');
      const sun = stage.querySelector('.pw-sun');
      const far = stage.querySelector('.pw-ridge-far');
      const near = stage.querySelector('.pw-ridge-near');
      const badge = stage.querySelector('.pw-badge');
      const idle = FORMA.createIdleController(stage, 2000);

      const px = new FORMA.Spring(0, { stiffness: 200, damping: 22 });
      const py = new FORMA.Spring(0, { stiffness: 200, damping: 22 });

      function syncParams() {
        const k = Number(FORMA.params.stiffness) || 200;
        const d = Math.round(Math.sqrt(k) * 1.48);
        px.stiffness = k; px.damping = d;
        py.stiffness = k; py.damping = d;
      }

      stage.addEventListener('pointermove', (e) => {
        idle.markInput();
        const r = card.getBoundingClientRect();
        px.set(FORMA.clamp(((e.clientX - r.left) / r.width - 0.5) * 2, -1, 1));
        py.set(FORMA.clamp(((e.clientY - r.top) / r.height - 0.5) * 2, -1, 1));
      });
      stage.addEventListener('pointerleave', () => { px.set(0); py.set(0); });

      syncParams();
      FORMA.onUpdate(syncParams);

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          px.set(Math.sin(elapsed * 1.35) * 0.85);
          py.set(Math.cos(elapsed * 1.05) * 0.65);
        }
        const x = px.step(dt) * (Number(FORMA.params.depth) || 1.1);
        const y = py.step(dt) * (Number(FORMA.params.depth) || 1.1);

        card.style.transform = 'perspective(900px) rotateY(' + (x * 6).toFixed(2) + 'deg) rotateX(' + (-y * 5).toFixed(2) + 'deg)';
        sky.style.transform = 'translate3d(' + (-x * 5).toFixed(2) + 'px,' + (-y * 4).toFixed(2) + 'px,0)';
        sun.style.transform = 'translate3d(' + (-x * 11).toFixed(2) + 'px,' + (-y * 8).toFixed(2) + 'px,0)';
        far.style.transform = 'translate3d(' + (-x * 16).toFixed(2) + 'px,' + (-y * 9).toFixed(2) + 'px,0)';
        near.style.transform = 'translate3d(' + (-x * 25).toFixed(2) + 'px,' + (-y * 12).toFixed(2) + 'px,0)';
        badge.style.transform = 'translate3d(' + (x * 8).toFixed(2) + 'px,' + (y * 6).toFixed(2) + 'px,0)';
      });
    `,
  },

  // 130. 3D Flip Spec Plate Card
  {
    slug: 'motion-flip-spec-card',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '3D 翻面参数铭牌卡',
    titleEn: '3D Flip Spec Plate Card',
    summaryZh: '精密工业暗黑铭牌卡，点击后以阻尼弹簧执行 180° 空间翻转，背部展现精密技术参数矩阵。',
    summaryEn: 'Crisp industrial plate card flipping 180° in 3D spring space to reveal a technical specification table on the reverse face.',
    tags: ['暗黑质感', '3D 动效', '卡片', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '铭牌主色', labelEn: 'Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'stiffness', labelZh: '翻转刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 210, min: 120, max: 380, step: 10 },
      { key: 'damping', labelZh: '阻尼系数', labelEn: 'Damping', type: 'range', defaultValue: 19, min: 12, max: 32, step: 1 },
    ],
    html: `
      <div class="fsc-scene">
        <div class="fsc-card" role="button" tabindex="0">
          <div class="fsc-face fsc-front">
            <div class="fsc-row-top">
              <span class="mono">SERIES IV</span>
              <span class="fsc-pill mono">TAP TO FLIP</span>
            </div>
            <div class="fsc-core">
              <div class="fsc-mark"></div>
              <div>
                <div class="fsc-name">M4 Optical Engine</div>
                <div class="fsc-desc">Machined Grade-5 Titanium</div>
              </div>
            </div>
            <div class="fsc-bar"><span></span></div>
          </div>
          <div class="fsc-face fsc-back">
            <div class="fsc-row-top">
              <span class="mono">SPECIFICATIONS</span>
              <span class="fsc-pill mono">REV 2.6</span>
            </div>
            <div class="fsc-specs">
              <div><span>Refresh</span><strong class="mono">120 Hz</strong></div>
              <div><span>Latency</span><strong class="mono">4.2 ms</strong></div>
              <div><span>Tolerance</span><strong class="mono">0.001 mm</strong></div>
              <div><span>Weight</span><strong class="mono">42.8 g</strong></div>
            </div>
          </div>
        </div>
      </div>
    `,
    css: `
      .fsc-scene {
        perspective: 1100px;
      }
      .fsc-card {
        position: relative;
        width: 316px;
        height: 196px;
        transform-style: preserve-3d;
        cursor: pointer;
        will-change: transform;
      }
      .fsc-face {
        position: absolute;
        inset: 0;
        padding: 18px 20px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line-strong);
        box-shadow: 0 26px 52px -16px rgba(0, 0, 0, 0.58), 0 1px 0 inset rgba(255, 255, 255, 0.14);
        backface-visibility: hidden;
        -webkit-backface-visibility: hidden;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }
      .fsc-back {
        transform: rotateY(180deg);
      }
      .fsc-row-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 10px;
        color: var(--ink-3);
        letter-spacing: 0.08em;
      }
      .fsc-pill {
        padding: 3px 8px;
        border-radius: 99px;
        background: color-mix(in srgb, var(--accent) 14%, transparent);
        color: var(--accent);
      }
      .fsc-core {
        display: flex;
        align-items: center;
        gap: 14px;
      }
      .fsc-mark {
        width: 48px;
        height: 48px;
        border-radius: 14px;
        background: linear-gradient(135deg, color-mix(in srgb, var(--accent) 32%, transparent), var(--card-surface));
        border: 1px solid color-mix(in srgb, var(--accent) 45%, var(--line));
        box-shadow: inset 0 0 16px color-mix(in srgb, var(--accent) 28%, transparent);
      }
      .fsc-name { font-size: 16px; font-weight: 700; color: var(--ink); letter-spacing: -0.02em; }
      .fsc-desc { font-size: 11.5px; color: var(--ink-3); margin-top: 3px; }
      .fsc-bar {
        height: 4px;
        border-radius: 99px;
        background: var(--card-surface);
        overflow: hidden;
      }
      .fsc-bar span {
        display: block;
        width: 66%;
        height: 100%;
        border-radius: 99px;
        background: var(--accent);
      }
      .fsc-specs {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 9px;
      }
      .fsc-specs div {
        padding: 10px 11px;
        border-radius: 12px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 11px;
        color: var(--ink-3);
      }
      .fsc-specs strong { color: var(--ink); font-size: 12px; }
    `,
    js: `
      const card = stage.querySelector('.fsc-card');
      const idle = FORMA.createIdleController(stage, 2300);

      let flipped = false;
      const rotSpring = new FORMA.Spring(0, { stiffness: 210, damping: 19 });

      function syncParams() {
        rotSpring.stiffness = Number(FORMA.params.stiffness) || 210;
        rotSpring.damping = Number(FORMA.params.damping) || 19;
      }

      function toggleFlip() {
        flipped = !flipped;
        rotSpring.set(flipped ? 180 : 0);
      }

      card.addEventListener('click', () => {
        idle.markInput();
        toggleFlip();
      });

      syncParams();
      FORMA.onUpdate(syncParams);

      let clock = 0.35;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          clock += Math.max(0, dt);
          if (clock >= 1.65) {
            clock = 0;
            toggleFlip();
          }
        }
        const deg = rotSpring.step(dt);
        const midBoost = Math.sin((FORMA.clamp(deg, 0, 180) / 180) * Math.PI);
        const scale = 1 - midBoost * 0.06;
        const subtleTilt = Math.sin(elapsed * 1.8) * 7;
        card.style.transform =
          'rotateY(' + (deg + subtleTilt).toFixed(2) + 'deg) scale(' + scale.toFixed(4) + ')';
      });
    `,
  },

  // 131. Gooey Droplet Bottom Tabbar
  {
    slug: 'motion-gooey-tabbar',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '粘滞液滴底部 Tab 栏',
    titleEn: 'Gooey Droplet Bottom Tabbar',
    summaryZh: '底部导航栏结合 SVG 粘滞滤镜与双弹簧液滴，在四个标签间切换时呈现拉丝融合的流体轨迹。',
    summaryEn: 'Mobile bottom tab bar using an SVG gooey metaball filter with leading and trailing spring droplets fusing between four tabs.',
    tags: ['微交互', '弹簧动画', '交互'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '液滴色彩', labelEn: 'Droplet Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'stiffness', labelZh: '主液滴刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 260, min: 140, max: 440, step: 10 },
      { key: 'damping', labelZh: '阻尼系数', labelEn: 'Damping', type: 'range', defaultValue: 20, min: 12, max: 32, step: 1 },
    ],
    html: `
      <div class="gt-shell">
        <svg width="0" height="0" style="position:absolute">
          <defs>
            <filter id="gt-goo">
              <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="blur" />
              <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" result="goo" />
              <feComposite in="SourceGraphic" in2="goo" operator="atop" />
            </filter>
          </defs>
        </svg>
        <div class="gt-bar">
          <div class="gt-goo-layer">
            <div class="gt-drop gt-d1"></div>
            <div class="gt-drop gt-d2"></div>
          </div>
          <button class="gt-tab is-active" data-i="0" aria-label="Home">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1v-9.5z"/></svg>
          </button>
          <button class="gt-tab" data-i="1" aria-label="Explore">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </button>
          <button class="gt-tab" data-i="2" aria-label="Studio">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/></svg>
          </button>
          <button class="gt-tab" data-i="3" aria-label="Profile">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 5-6 8-6s6.5 2 8 6"/></svg>
          </button>
        </div>
        <div class="gt-label mono">HOME</div>
      </div>
    `,
    css: `
      .gt-shell {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 16px;
      }
      .gt-bar {
        position: relative;
        width: 312px;
        height: 66px;
        padding: 0 12px;
        border-radius: 26px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 20px 42px -14px rgba(0, 0, 0, 0.16);
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        align-items: center;
      }
      .gt-goo-layer {
        position: absolute;
        inset: 0;
        filter: url(#gt-goo);
        pointer-events: none;
      }
      .gt-drop {
        position: absolute;
        top: 50%;
        left: 0;
        width: 44px;
        height: 44px;
        margin-top: -22px;
        margin-left: -22px;
        border-radius: 50%;
        background: var(--accent);
        will-change: transform;
      }
      .gt-d2 {
        width: 34px;
        height: 34px;
        margin-top: -17px;
        margin-left: -17px;
      }
      .gt-tab {
        position: relative;
        z-index: 2;
        height: 52px;
        border: 0;
        background: transparent;
        color: var(--ink-2);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: color 180ms ease, transform 180ms ease;
      }
      .gt-tab svg { width: 20px; height: 20px; }
      .gt-tab.is-active { color: #ffffff; transform: scale(1.06); }
      .gt-label {
        font-size: 11px;
        letter-spacing: 0.1em;
        color: var(--ink-3);
      }
    `,
    js: `
      const tabs = Array.from(stage.querySelectorAll('.gt-tab'));
      const d1 = stage.querySelector('.gt-d1');
      const d2 = stage.querySelector('.gt-d2');
      const label = stage.querySelector('.gt-label');
      const idle = FORMA.createIdleController(stage, 2200);
      const NAMES = ['HOME', 'EXPLORE', 'STUDIO', 'PROFILE'];

      let active = 0;
      const leadSpring = new FORMA.Spring(48, { stiffness: 260, damping: 20 });
      const trailSpring = new FORMA.Spring(48, { stiffness: 145, damping: 18 });

      function syncParams() {
        const k = Number(FORMA.params.stiffness) || 260;
        const d = Number(FORMA.params.damping) || 20;
        leadSpring.stiffness = k; leadSpring.damping = d;
        trailSpring.stiffness = Math.round(k * 0.56);
        trailSpring.damping = Math.round(d * 0.88);
      }

      function select(idx, snap) {
        active = idx;
        const cx = tabs[idx].offsetLeft + tabs[idx].offsetWidth / 2;
        if (snap) { leadSpring.snap(cx); trailSpring.snap(cx); }
        else { leadSpring.set(cx); trailSpring.set(cx); }
        tabs.forEach((t, i) => t.classList.toggle('is-active', i === idx));
        label.textContent = NAMES[idx];
      }

      tabs.forEach((t, i) => {
        t.addEventListener('click', () => { idle.markInput(); select(i, false); });
        t.addEventListener('pointerenter', () => { idle.markInput(); select(i, false); });
      });

      syncParams();
      select(0, true);
      FORMA.onUpdate(syncParams);

      let clock = 0.55;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          clock += dt;
          if (clock >= 0.95) {
            clock = 0;
            select((active + 1) % tabs.length, false);
          }
        }
        const x1 = leadSpring.step(dt);
        const x2 = trailSpring.step(dt);
        const stretch = 1 + Math.min(Math.abs(x1 - x2) * 0.008, 0.34);
        d1.style.transform = 'translate3d(' + x1.toFixed(2) + 'px,0,0) scaleX(' + stretch.toFixed(3) + ')';
        d2.style.transform = 'translate3d(' + x2.toFixed(2) + 'px,0,0) scale(' + (1 - (stretch - 1) * 0.35).toFixed(3) + ')';
      });
    `,
  },
  // 132. Liquid Concave Notch Nav
  {
    slug: 'motion-bottom-nav-notch',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '液态凹槽底部导航栏',
    titleEn: 'Liquid Concave Notch Nav',
    summaryZh: '底部导航条顶缘通过动态 SVG 三次贝塞尔曲线实时雕刻液态凹槽，精准承托上方悬浮激活图标。',
    summaryEn: 'Bottom tab bar carving a spring-animated smooth SVG concave notch directly beneath the floating active icon.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '激活强调色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 290, min: 150, max: 460, step: 10 },
      { key: 'notchDepth', labelZh: '凹槽深度', labelEn: 'Notch Depth', type: 'range', defaultValue: 26, min: 14, max: 36, step: 2, unit: 'px' },
    ],
    html: `
      <div class="bnn-wrap">
        <div class="bnn-bar">
          <svg class="bnn-svg" viewBox="0 0 340 82" preserveAspectRatio="none">
            <path class="bnn-path" d="" />
          </svg>
          <div class="bnn-orb"></div>
          <button class="bnn-btn is-active" data-i="0" aria-label="Home">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1v-9.5z"/></svg>
          </button>
          <button class="bnn-btn" data-i="1" aria-label="Compass">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
          </button>
          <button class="bnn-btn" data-i="2" aria-label="Inbox">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16v12H5.17L4 17.17V4z"/><path d="M8 9h8M8 12.5h5"/></svg>
          </button>
          <button class="bnn-btn" data-i="3" aria-label="Settings">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 11-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06A1.65 1.65 0 004.6 15a1.65 1.65 0 00-1.51-1H3a2 2 0 110-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06A1.65 1.65 0 009 4.6a1.65 1.65 0 001-1.51V3a2 2 0 114 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06A1.65 1.65 0 0019.4 9c.38.18.82.27 1.26.27H21a2 2 0 110 4h-.09c-.44 0-.88.09-1.26.27z"/></svg>
          </button>
        </div>
      </div>
    `,
    css: `
      .bnn-wrap {
        padding-top: 20px;
      }
      .bnn-bar {
        position: relative;
        width: 340px;
        height: 82px;
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        align-items: end;
        padding: 0 14px 10px;
        filter: drop-shadow(0 18px 28px rgba(0, 0, 0, 0.14));
      }
      [data-theme="dark"] .bnn-bar {
        filter: drop-shadow(0 20px 32px rgba(0, 0, 0, 0.65));
      }
      .bnn-svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
      }
      .bnn-path {
        fill: var(--card-bg);
        stroke: var(--line);
        stroke-width: 1;
      }
      .bnn-orb {
        position: absolute;
        top: -2px;
        left: 0;
        width: 44px;
        height: 44px;
        margin-left: -22px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 10px 22px -4px color-mix(in srgb, var(--accent) 60%, transparent);
        pointer-events: none;
        will-change: transform;
      }
      .bnn-btn {
        position: relative;
        z-index: 2;
        height: 48px;
        border: 0;
        background: transparent;
        color: var(--ink-3);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        will-change: transform, color;
        transition: color 180ms ease;
      }
      .bnn-btn svg { width: 20px; height: 20px; }
      .bnn-btn.is-active { color: #ffffff; }
    `,
    js: `
      const pathEl = stage.querySelector('.bnn-path');
      const orb = stage.querySelector('.bnn-orb');
      const btns = Array.from(stage.querySelectorAll('.bnn-btn'));
      const idle = FORMA.createIdleController(stage, 2200);

      let active = 0;
      const xSpring = new FORMA.Spring(53, { stiffness: 290, damping: 24 });
      const liftSprings = btns.map((_, i) => new FORMA.Spring(i === 0 ? 1 : 0, { stiffness: 320, damping: 22 }));

      function syncParams() {
        const k = Number(FORMA.params.stiffness) || 290;
        const d = Math.round(Math.sqrt(k) * 1.42);
        xSpring.stiffness = k; xSpring.damping = d;
        liftSprings.forEach((s) => { s.stiffness = k + 30; s.damping = d; });
      }

      function buildNotchPath(cx, depth) {
        const W = 340, H = 82, topY = 20, r = 20;
        const half = 42;
        const left = FORMA.clamp(cx - half, r + 4, W - r - half * 2 - 4);
        const mid = left + half;
        const right = left + half * 2;
        const dip = topY + depth;
        return [
          'M', r, topY,
          'L', left.toFixed(2), topY,
          'C', (left + 16).toFixed(2), topY, (mid - 22).toFixed(2), dip.toFixed(2), mid.toFixed(2), dip.toFixed(2),
          'C', (mid + 22).toFixed(2), dip.toFixed(2), (right - 16).toFixed(2), topY, right.toFixed(2), topY,
          'L', W - r, topY,
          'Q', W, topY, W, topY + r,
          'L', W, H - r,
          'Q', W, H, W - r, H,
          'L', r, H,
          'Q', 0, H, 0, H - r,
          'L', 0, topY + r,
          'Q', 0, topY, r, topY, 'Z'
        ].join(' ');
      }

      function select(idx, snap) {
        active = idx;
        const cx = btns[idx].offsetLeft + btns[idx].offsetWidth / 2;
        if (snap) xSpring.snap(cx);
        else xSpring.set(cx);
        btns.forEach((b, i) => {
          b.classList.toggle('is-active', i === idx);
          liftSprings[i].set(i === idx ? 1 : 0);
        });
      }

      btns.forEach((b, i) => {
        b.addEventListener('click', () => { idle.markInput(); select(i, false); });
        b.addEventListener('pointerenter', () => { idle.markInput(); select(i, false); });
      });

      syncParams();
      select(0, true);
      FORMA.onUpdate(syncParams);

      let clock = 0.55;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          clock += dt;
          if (clock >= 0.95) {
            clock = 0;
            select((active + 1) % btns.length, false);
          }
        }
        const cx = xSpring.step(dt);
        const depth = Number(FORMA.params.notchDepth) || 26;
        pathEl.setAttribute('d', buildNotchPath(cx, depth));
        orb.style.transform = 'translate3d(' + cx.toFixed(2) + 'px,' + (20 - depth * 0.72).toFixed(2) + 'px,0)';
        btns.forEach((b, i) => {
          const l = liftSprings[i].step(dt);
          b.style.transform = 'translate3d(0,' + (-l * (18 + depth * 0.36)).toFixed(2) + 'px,0)';
        });
      });
    `,
  },

  // 133. Overhead Spotlight Top Nav
  {
    slug: 'motion-spotlight-nav',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '聚光灯跟随顶栏导航',
    titleEn: 'Overhead Spotlight Top Nav',
    summaryZh: '暗黑顶栏导航条上方投射锐利光束与体积感锥形聚光灯，沿激活导航项平滑阻尼滑行。',
    summaryEn: 'Dark navigation bar with a razor-sharp top accent beam and volumetric spotlight cone gliding over the active link.',
    tags: ['暗黑质感', '微交互', '弹簧动画'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '光束色彩', labelEn: 'Beam Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 310, min: 160, max: 480, step: 10 },
      { key: 'beamGlow', labelZh: '光锥亮度', labelEn: 'Cone Glow', type: 'range', defaultValue: 1, min: 0.3, max: 1.6, step: 0.1 },
    ],
    html: `
      <div class="sn-shell">
        <nav class="sn-bar">
          <div class="sn-beam"></div>
          <div class="sn-cone"></div>
          <button class="sn-link is-active" data-i="0">Overview</button>
          <button class="sn-link" data-i="1">Motion</button>
          <button class="sn-link" data-i="2">Optics</button>
          <button class="sn-link" data-i="3">System</button>
        </nav>
      </div>
    `,
    css: `
      .sn-shell {
        padding: 16px;
      }
      .sn-bar {
        position: relative;
        display: flex;
        align-items: center;
        gap: 6px;
        height: 58px;
        padding: 0 12px;
        border-radius: 18px;
        background: var(--card-bg);
        border: 1px solid var(--line-strong);
        box-shadow: 0 24px 52px -16px rgba(0, 0, 0, 0.65);
        overflow: hidden;
      }
      .sn-beam {
        position: absolute;
        top: 0;
        left: 0;
        height: 2.5px;
        border-radius: 0 0 4px 4px;
        background: var(--accent);
        box-shadow: 0 0 16px 2px var(--accent);
        pointer-events: none;
        will-change: transform, width;
      }
      .sn-cone {
        position: absolute;
        top: 0;
        left: 0;
        height: 58px;
        background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 34%, transparent) 0%, transparent 92%);
        clip-path: polygon(16% 0%, 84% 0%, 100% 100%, 0% 100%);
        pointer-events: none;
        will-change: transform, width, opacity;
      }
      .sn-link {
        position: relative;
        z-index: 2;
        height: 44px;
        padding: 0 18px;
        border: 0;
        background: transparent;
        color: var(--ink-3);
        font: 500 13px/1 inherit;
        cursor: pointer;
        transition: color 180ms ease, text-shadow 180ms ease;
      }
      .sn-link.is-active {
        color: var(--ink);
        text-shadow: 0 0 14px color-mix(in srgb, var(--accent) 55%, transparent);
      }
    `,
    js: `
      const links = Array.from(stage.querySelectorAll('.sn-link'));
      const beam = stage.querySelector('.sn-beam');
      const cone = stage.querySelector('.sn-cone');
      const idle = FORMA.createIdleController(stage, 2100);

      let active = 0;
      const xSpring = new FORMA.Spring(12, { stiffness: 310, damping: 25 });
      const wSpring = new FORMA.Spring(92, { stiffness: 310, damping: 25 });

      function syncParams() {
        const k = Number(FORMA.params.stiffness) || 310;
        const d = Math.round(Math.sqrt(k) * 1.44);
        xSpring.stiffness = k; xSpring.damping = d;
        wSpring.stiffness = k; wSpring.damping = d;
        cone.style.opacity = String(FORMA.clamp(Number(FORMA.params.beamGlow) || 1, 0.25, 1.5));
      }

      function select(idx, snap) {
        active = idx;
        const el = links[idx];
        const tx = el.offsetLeft;
        const tw = el.offsetWidth;
        if (snap) { xSpring.snap(tx); wSpring.snap(tw); }
        else { xSpring.set(tx); wSpring.set(tw); }
        links.forEach((l, i) => l.classList.toggle('is-active', i === idx));
      }

      links.forEach((l, i) => {
        l.addEventListener('pointerenter', () => { idle.markInput(); select(i, false); });
        l.addEventListener('click', () => { idle.markInput(); select(i, false); });
      });

      syncParams();
      select(0, true);
      FORMA.onUpdate(syncParams);

      let clock = 0.5;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          clock += dt;
          if (clock >= 0.9) {
            clock = 0;
            select((active + 1) % links.length, false);
          }
        }
        const x = xSpring.step(dt);
        const w = wSpring.step(dt);
        beam.style.width = (w * 0.54).toFixed(2) + 'px';
        beam.style.transform = 'translate3d(' + (x + w * 0.23).toFixed(2) + 'px,0,0)';
        cone.style.width = (w * 1.24).toFixed(2) + 'px';
        cone.style.transform = 'translate3d(' + (x - w * 0.12).toFixed(2) + 'px,0,0)';
      });
    `,
  },

  // 134. Elastic Breadcrumb Rail
  {
    slug: 'motion-elastic-breadcrumb',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '伸缩面包屑玻璃轨',
    titleEn: 'Elastic Breadcrumb Rail',
    summaryZh: '磨砂面包屑导航胶囊默认折叠中间层级为省略号，悬停或点击后以弹簧宽度与透明度平滑展开完整路径。',
    summaryEn: 'Frosted breadcrumb rail smoothly expanding collapsed middle nodes on hover or click with zero layout jitter.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 270, min: 140, max: 440, step: 10 },
      { key: 'damping', labelZh: '阻尼系数', labelEn: 'Damping', type: 'range', defaultValue: 23, min: 14, max: 35, step: 1 },
    ],
    html: `
      <div class="eb-wrap">
        <div class="eb-rail">
          <button class="eb-node" type="button">Forma</button>
          <span class="eb-sep">/</span>
          <button class="eb-dots" type="button" aria-label="Expand Path">•••</button>
          <div class="eb-mid">
            <div class="eb-mid-inner">
              <button class="eb-node" type="button">Design</button>
              <span class="eb-sep">/</span>
              <button class="eb-node" type="button">System</button>
              <span class="eb-sep">/</span>
            </div>
          </div>
          <span class="eb-sep eb-sep-dot">/</span>
          <button class="eb-node" type="button">Motion</button>
          <span class="eb-sep">/</span>
          <span class="eb-node is-current">Overlays</span>
        </div>
        <div class="eb-hint mono">Hover or click ••• to expand path</div>
      </div>
    `,
    css: `
      .eb-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 16px;
      }
      .eb-rail {
        display: inline-flex;
        align-items: center;
        height: 46px;
        padding: 0 12px;
        border-radius: 999px;
        background: var(--glass-bg);
        border: 1px solid var(--line);
        backdrop-filter: blur(20px) saturate(160%);
        -webkit-backdrop-filter: blur(20px) saturate(160%);
        box-shadow: 0 16px 36px -14px rgba(0, 0, 0, 0.14), 0 1px 0 inset var(--glass-border);
      }
      .eb-node {
        border: 0;
        background: transparent;
        color: var(--ink-2);
        font: 500 12.5px/1 inherit;
        padding: 6px 8px;
        border-radius: 9px;
        cursor: pointer;
        white-space: nowrap;
        transition: background 150ms, color 150ms;
      }
      .eb-node:hover { background: var(--card-surface); color: var(--ink); }
      .eb-node.is-current {
        color: var(--accent);
        background: color-mix(in srgb, var(--accent) 12%, transparent);
        font-weight: 600;
        cursor: default;
      }
      .eb-sep {
        font-size: 12px;
        color: var(--ink-3);
        opacity: 0.6;
        margin: 0 1px;
      }
      .eb-dots {
        border: 1px solid var(--line);
        background: var(--card-surface);
        color: var(--ink-2);
        font: 700 10px/1 inherit;
        height: 24px;
        border-radius: 8px;
        cursor: pointer;
        overflow: hidden;
        padding: 0;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        will-change: width, opacity;
      }
      .eb-mid {
        overflow: hidden;
        display: inline-flex;
        align-items: center;
        will-change: width, opacity;
      }
      .eb-mid-inner {
        display: inline-flex;
        align-items: center;
        white-space: nowrap;
      }
      .eb-hint { font-size: 11px; color: var(--ink-3); }
    `,
    js: `
      const rail = stage.querySelector('.eb-rail');
      const dots = stage.querySelector('.eb-dots');
      const sepDot = stage.querySelector('.eb-sep-dot');
      const mid = stage.querySelector('.eb-mid');
      const midInner = stage.querySelector('.eb-mid-inner');
      const hint = stage.querySelector('.eb-hint');
      const idle = FORMA.createIdleController(stage, 2200);

      let expanded = false;
      const expSpring = new FORMA.Spring(0, { stiffness: 270, damping: 23 });

      function syncParams() {
        expSpring.stiffness = Number(FORMA.params.stiffness) || 270;
        expSpring.damping = Number(FORMA.params.damping) || 23;
      }

      function setExpanded(next) {
        expanded = next;
        expSpring.set(expanded ? 1 : 0);
        hint.textContent = expanded ? 'Full hierarchy expanded' : 'Hover or click ••• to expand path';
      }

      rail.addEventListener('pointerenter', () => { idle.markInput(); setExpanded(true); });
      rail.addEventListener('pointerleave', () => { setExpanded(false); });
      dots.addEventListener('click', () => { idle.markInput(); setExpanded(!expanded); });

      syncParams();
      FORMA.onUpdate(syncParams);

      let clock = 0.85;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          clock += dt;
          if (clock >= 1.45) {
            clock = 0;
            setExpanded(!expanded);
          }
        }
        const t = FORMA.clamp(expSpring.step(dt), 0, 1.08);
        const tc = FORMA.clamp(t, 0, 1);
        const fullW = midInner.scrollWidth || 128;

        mid.style.width = (fullW * tc).toFixed(2) + 'px';
        mid.style.opacity = FORMA.smoothstep(0.18, 0.85, tc).toFixed(3);
        const inv = 1 - tc;
        dots.style.width = (32 * inv).toFixed(2) + 'px';
        dots.style.opacity = FORMA.smoothstep(0.15, 0.85, inv).toFixed(3);
        dots.style.borderWidth = inv > 0.1 ? '1px' : '0px';
        sepDot.style.width = (10 * inv).toFixed(2) + 'px';
        sepDot.style.opacity = (inv * 0.6).toFixed(3);
      });
    `,
  },

  // 135. Radial Pie Command Menu
  {
    slug: 'motion-radial-menu',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '径向圆盘快捷命令菜单',
    titleEn: 'Radial Pie Command Menu',
    summaryZh: '六扇区环形快捷命令圆盘，围绕中心触发钮弹簧绽放，并实时高亮光标指向扇区与命令提示。',
    summaryEn: 'Circular six-sector command wheel blossoming around a center trigger with live active wedge highlighting.',
    tags: ['暗黑质感', '交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '扇区高光色', labelEn: 'Wedge Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'stiffness', labelZh: '绽放刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 290, min: 160, max: 460, step: 10 },
      { key: 'radius', labelZh: '圆盘半径', labelEn: 'Wheel Radius', type: 'range', defaultValue: 96, min: 76, max: 112, step: 2, unit: 'px' },
    ],
    html: `
      <div class="rm-stage">
        <div class="rm-wheel">
          <svg class="rm-svg" viewBox="-120 -120 240 240"></svg>
          <div class="rm-icons"></div>
        </div>
        <button class="rm-center" type="button" aria-label="Toggle Radial Menu">
          <span class="rm-c-label">Search</span>
          <span class="rm-c-sub mono">01 / 06</span>
        </button>
      </div>
    `,
    css: `
      .rm-stage {
        position: relative;
        width: 248px;
        height: 248px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .rm-wheel {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        will-change: transform, opacity;
      }
      .rm-svg {
        width: 236px;
        height: 236px;
        overflow: visible;
      }
      .rm-wedge {
        fill: var(--card-bg);
        stroke: var(--line-strong);
        stroke-width: 1;
        cursor: pointer;
        transition: fill 160ms ease, stroke 160ms ease;
      }
      .rm-wedge.is-active {
        fill: color-mix(in srgb, var(--accent) 24%, var(--card-bg));
        stroke: var(--accent);
      }
      .rm-icons {
        position: absolute;
        inset: 0;
        pointer-events: none;
      }
      .rm-ico-tag {
        position: absolute;
        left: 50%;
        top: 50%;
        width: 28px;
        height: 28px;
        margin-left: -14px;
        margin-top: -14px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 11px;
        font-weight: 600;
        color: var(--ink-2);
        transition: color 160ms ease, transform 160ms ease;
      }
      .rm-ico-tag.is-active { color: var(--accent); }
      .rm-center {
        position: relative;
        z-index: 3;
        width: 78px;
        height: 78px;
        border-radius: 50%;
        border: 1px solid var(--line-strong);
        background: var(--card-bg);
        box-shadow: 0 14px 32px -10px rgba(0, 0, 0, 0.55), 0 0 0 4px var(--stage-bg);
        color: var(--ink);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 3px;
        cursor: pointer;
        transition: transform 150ms ease;
      }
      .rm-center:active { transform: scale(0.95); }
      .rm-c-label { font-size: 12px; font-weight: 600; }
      .rm-c-sub { font-size: 9.5px; color: var(--accent); }
    `,
    js: `
      const svg = stage.querySelector('.rm-svg');
      const iconsLayer = stage.querySelector('.rm-icons');
      const wheel = stage.querySelector('.rm-wheel');
      const centerBtn = stage.querySelector('.rm-center');
      const cLabel = stage.querySelector('.rm-c-label');
      const cSub = stage.querySelector('.rm-c-sub');
      const idle = FORMA.createIdleController(stage, 2200);

      const ITEMS = [
        { name: 'Search', glyph: '⌕' },
        { name: 'Pin', glyph: '◈' },
        { name: 'Layers', glyph: '◫' },
        { name: 'Share', glyph: '↗' },
        { name: 'Spark', glyph: '✦' },
        { name: 'Lock', glyph: '◎' },
      ];

      let isOpen = true;
      let activeIdx = 0;
      const openSpring = new FORMA.Spring(0.3, { stiffness: 290, damping: 22 });
      const wedges = [];
      const icoTags = [];

      function polar(r, deg) {
        const rad = (deg - 90) * Math.PI / 180;
        return [Math.cos(rad) * r, Math.sin(rad) * r];
      }

      function buildWheel() {
        svg.innerHTML = '';
        iconsLayer.innerHTML = '';
        wedges.length = 0;
        icoTags.length = 0;
        const R = Number(FORMA.params.radius) || 96;
        const rIn = 46;
        const step = 360 / ITEMS.length;
        const gap = 3;

        ITEMS.forEach((item, i) => {
          const a0 = i * step + gap / 2;
          const a1 = (i + 1) * step - gap / 2;
          const [x0, y0] = polar(R, a0);
          const [x1, y1] = polar(R, a1);
          const [x2, y2] = polar(rIn, a1);
          const [x3, y3] = polar(rIn, a0);
          const d = [
            'M', x0.toFixed(2), y0.toFixed(2),
            'A', R, R, 0, 0, 1, x1.toFixed(2), y1.toFixed(2),
            'L', x2.toFixed(2), y2.toFixed(2),
            'A', rIn, rIn, 0, 0, 0, x3.toFixed(2), y3.toFixed(2), 'Z'
          ].join(' ');
          const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          p.setAttribute('d', d);
          p.setAttribute('class', 'rm-wedge' + (i === activeIdx ? ' is-active' : ''));
          p.addEventListener('pointerenter', () => { idle.markInput(); setActive(i); });
          p.addEventListener('click', () => { idle.markInput(); setActive(i); });
          svg.appendChild(p);
          wedges.push(p);

          const [ix, iy] = polar((R + rIn) * 0.5, (a0 + a1) * 0.5);
          const tag = document.createElement('div');
          tag.className = 'rm-ico-tag' + (i === activeIdx ? ' is-active' : '');
          tag.textContent = item.glyph;
          tag.style.transform = 'translate3d(' + ix.toFixed(1) + 'px,' + iy.toFixed(1) + 'px,0)';
          iconsLayer.appendChild(tag);
          icoTags.push(tag);
        });
      }

      function setActive(idx) {
        activeIdx = idx;
        wedges.forEach((w, i) => w.classList.toggle('is-active', i === idx));
        icoTags.forEach((t, i) => t.classList.toggle('is-active', i === idx));
        cLabel.textContent = ITEMS[idx].name;
        cSub.textContent = '0' + (idx + 1) + ' / 06';
      }

      function syncParams() {
        const k = Number(FORMA.params.stiffness) || 290;
        openSpring.stiffness = k;
        openSpring.damping = Math.round(Math.sqrt(k) * 1.32);
        buildWheel();
      }

      centerBtn.addEventListener('click', () => {
        idle.markInput();
        isOpen = !isOpen;
        openSpring.set(isOpen ? 1 : 0);
      });

      syncParams();
      openSpring.set(1);
      FORMA.onUpdate(syncParams);

      let clock = 0.45;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          clock += dt;
          if (clock >= 0.65) {
            clock = 0;
            if (!isOpen) { isOpen = true; openSpring.set(1); }
            setActive((activeIdx + 1) % ITEMS.length);
          }
        }
        const t = FORMA.clamp(openSpring.step(dt), 0, 1.15);
        const sc = 0.35 + t * 0.65;
        const rot = (1 - FORMA.clamp(t, 0, 1)) * -28;
        wheel.style.opacity = FORMA.clamp(t, 0, 1).toFixed(3);
        wheel.style.transform = 'scale(' + sc.toFixed(4) + ') rotate(' + rot.toFixed(2) + 'deg)';
      });
    `,
  },

  // 136. Spring Collapsible Sidebar
  {
    slug: 'motion-spring-sidebar',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '折叠侧边栏阻尼抽屉',
    titleEn: 'Spring Collapsible Sidebar',
    summaryZh: '迷你应用工作区左侧边栏，点击折叠钮后栏宽、文字透明度与内容画布同步执行阻尼弹簧过渡。',
    summaryEn: 'Mini app sidebar smoothly expanding and collapsing icons plus labels with damped spring width and synced content pane.',
    tags: ['弹簧动画', '交互', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 280, min: 150, max: 460, step: 10 },
      { key: 'damping', labelZh: '阻尼系数', labelEn: 'Damping', type: 'range', defaultValue: 24, min: 14, max: 36, step: 1 },
    ],
    html: `
      <div class="ssb-app">
        <aside class="ssb-side">
          <div class="ssb-top">
            <span class="ssb-logo">F</span>
            <span class="ssb-brand">Forma OS</span>
            <button class="ssb-toggle" type="button" aria-label="Toggle Sidebar">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="15 18 9 12 15 6"/></svg>
            </button>
          </div>
          <div class="ssb-nav">
            <button class="ssb-item is-active" data-i="0"><i></i><span>Overview</span></button>
            <button class="ssb-item" data-i="1"><i></i><span>Components</span></button>
            <button class="ssb-item" data-i="2"><i></i><span>Tokens</span></button>
            <button class="ssb-item" data-i="3"><i></i><span>Export</span></button>
          </div>
        </aside>
        <main class="ssb-main">
          <div class="ssb-m-head">
            <span class="ssb-m-title">Overview</span>
            <span class="ssb-m-pill mono">SYNCED</span>
          </div>
          <div class="ssb-m-grid">
            <div class="ssb-box"></div>
            <div class="ssb-box"></div>
          </div>
          <div class="ssb-m-bar"></div>
        </main>
      </div>
    `,
    css: `
      .ssb-app {
        width: 410px;
        height: 244px;
        border-radius: 22px;
        overflow: hidden;
        background: var(--card-bg);
        border: 1px solid var(--line-strong);
        box-shadow: 0 22px 46px -18px rgba(0, 0, 0, 0.16);
        display: flex;
      }
      .ssb-side {
        height: 100%;
        padding: 12px 9px;
        background: var(--card-surface);
        border-right: 1px solid var(--line);
        display: flex;
        flex-direction: column;
        gap: 12px;
        overflow: hidden;
        flex-shrink: 0;
        will-change: width;
      }
      .ssb-top {
        position: relative;
        height: 32px;
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .ssb-logo {
        width: 30px;
        height: 30px;
        border-radius: 9px;
        background: var(--accent);
        color: #fff;
        font-size: 13px;
        font-weight: 700;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .ssb-brand {
        font-size: 12.5px;
        font-weight: 600;
        color: var(--ink);
        white-space: nowrap;
      }
      .ssb-toggle {
        position: absolute;
        right: 0;
        width: 24px;
        height: 24px;
        border-radius: 7px;
        border: 1px solid var(--line);
        background: var(--card-bg);
        color: var(--ink-2);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }
      .ssb-toggle svg { width: 13px; height: 13px; will-change: transform; }
      .ssb-nav { display: flex; flex-direction: column; gap: 4px; }
      .ssb-item {
        height: 34px;
        padding: 0 9px;
        border-radius: 10px;
        border: 0;
        background: transparent;
        color: var(--ink-2);
        display: flex;
        align-items: center;
        gap: 10px;
        cursor: pointer;
        font: 500 12px/1 inherit;
        white-space: nowrap;
        transition: background 150ms, color 150ms;
      }
      .ssb-item i {
        width: 14px;
        height: 14px;
        border-radius: 4px;
        border: 1.6px solid currentColor;
        flex-shrink: 0;
      }
      .ssb-item.is-active {
        background: color-mix(in srgb, var(--accent) 14%, transparent);
        color: var(--accent);
      }
      .ssb-main {
        flex: 1;
        padding: 16px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        min-width: 0;
      }
      .ssb-m-head { display: flex; justify-content: space-between; align-items: center; }
      .ssb-m-title { font-size: 14px; font-weight: 600; color: var(--ink); }
      .ssb-m-pill {
        font-size: 9.5px;
        padding: 3px 7px;
        border-radius: 99px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        color: var(--ink-3);
      }
      .ssb-m-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; flex: 1; }
      .ssb-box { border-radius: 12px; background: var(--card-surface); border: 1px solid var(--line); }
      .ssb-m-bar { height: 28px; border-radius: 10px; background: var(--card-surface); border: 1px solid var(--line); }
    `,
    js: `
      const side = stage.querySelector('.ssb-side');
      const brand = stage.querySelector('.ssb-brand');
      const toggleBtn = stage.querySelector('.ssb-toggle');
      const toggleSvg = toggleBtn.querySelector('svg');
      const items = Array.from(stage.querySelectorAll('.ssb-item'));
      const spans = items.map((el) => el.querySelector('span'));
      const mainTitle = stage.querySelector('.ssb-m-title');
      const idle = FORMA.createIdleController(stage, 2300);

      let expanded = true;
      let active = 0;
      const wSpring = new FORMA.Spring(56, { stiffness: 280, damping: 24 });

      function syncParams() {
        wSpring.stiffness = Number(FORMA.params.stiffness) || 280;
        wSpring.damping = Number(FORMA.params.damping) || 24;
      }

      function setExpanded(next) {
        expanded = next;
        wSpring.set(expanded ? 156 : 56);
      }

      function selectItem(idx) {
        active = idx;
        items.forEach((it, i) => it.classList.toggle('is-active', i === idx));
        mainTitle.textContent = spans[idx].textContent;
      }

      toggleBtn.addEventListener('click', () => { idle.markInput(); setExpanded(!expanded); });
      items.forEach((it, i) => {
        it.addEventListener('click', () => { idle.markInput(); selectItem(i); });
      });

      syncParams();
      setExpanded(true);
      FORMA.onUpdate(syncParams);

      let clock = 0.7;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          clock += dt;
          if (clock >= 1.45) {
            clock = 0;
            setExpanded(!expanded);
            if (expanded) selectItem((active + 1) % items.length);
          }
        }
        const w = wSpring.step(dt);
        const t = FORMA.clamp((w - 56) / (156 - 56), 0, 1);
        side.style.width = w.toFixed(2) + 'px';
        brand.style.opacity = FORMA.smoothstep(0.35, 0.9, t).toFixed(3);
        toggleSvg.style.transform = 'rotate(' + ((1 - t) * 180).toFixed(1) + 'deg)';
        spans.forEach((sp, i) => {
          const st = FORMA.smoothstep(0.2 + i * 0.06, 0.75 + i * 0.06, t);
          sp.style.opacity = st.toFixed(3);
          sp.style.transform = 'translateX(' + ((1 - st) * -8).toFixed(2) + 'px)';
        });
      });
    `,
  },

  // 137. Hover-Expand Icon Rail
  {
    slug: 'motion-rail-expand-nav',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '侧边图标栏平滑展开轨',
    titleEn: 'Hover-Expand Icon Rail',
    summaryZh: '悬浮精简图标导轨在悬停时阻尼滑开，文字标签按序错峰渐显并配合垂直指示胶囊追踪。',
    summaryEn: 'Compact floating icon rail gliding open smoothly on hover with staggered label opacity reveal and active indicator.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#0284c7' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 300, min: 150, max: 480, step: 10 },
      { key: 'damping', labelZh: '阻尼系数', labelEn: 'Damping', type: 'range', defaultValue: 25, min: 14, max: 36, step: 1 },
    ],
    html: `
      <nav class="ren-rail">
        <div class="ren-pill"></div>
        <button class="ren-btn is-active" data-i="0">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 002 2h16a2 2 0 002-2v-6l-3.45-6.89A2 2 0 0016.76 4H7.24a2 2 0 00-1.79 1.11z"/></svg>
          <span>Inbox</span>
        </button>
        <button class="ren-btn" data-i="1">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
          <span>Projects</span>
        </button>
        <button class="ren-btn" data-i="2">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5L5 21"/></svg>
          <span>Canvas</span>
        </button>
        <button class="ren-btn" data-i="3">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
          <span>Metrics</span>
        </button>
        <button class="ren-btn" data-i="4">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4"/></svg>
          <span>Settings</span>
        </button>
      </nav>
    `,
    css: `
      .ren-rail {
        position: relative;
        padding: 8px;
        border-radius: 20px;
        background: var(--glass-bg);
        border: 1px solid var(--line);
        backdrop-filter: blur(22px) saturate(160%);
        -webkit-backdrop-filter: blur(22px) saturate(160%);
        box-shadow: 0 20px 42px -14px rgba(0, 0, 0, 0.14), 0 1px 0 inset var(--glass-border);
        display: flex;
        flex-direction: column;
        gap: 4px;
        overflow: hidden;
        will-change: width;
      }
      .ren-pill {
        position: absolute;
        left: 8px;
        right: 8px;
        top: 0;
        height: 38px;
        border-radius: 12px;
        background: color-mix(in srgb, var(--accent) 14%, transparent);
        border: 1px solid color-mix(in srgb, var(--accent) 28%, transparent);
        pointer-events: none;
        will-change: transform;
      }
      .ren-btn {
        position: relative;
        z-index: 1;
        height: 38px;
        padding: 0 10px;
        border-radius: 12px;
        border: 0;
        background: transparent;
        color: var(--ink-2);
        display: flex;
        align-items: center;
        gap: 12px;
        cursor: pointer;
        font: 500 13px/1 inherit;
        white-space: nowrap;
        transition: color 160ms ease;
      }
      .ren-btn svg { width: 18px; height: 18px; flex-shrink: 0; }
      .ren-btn.is-active { color: var(--accent); }
      .ren-btn span { will-change: transform, opacity; }
    `,
    js: `
      const rail = stage.querySelector('.ren-rail');
      const pill = stage.querySelector('.ren-pill');
      const btns = Array.from(stage.querySelectorAll('.ren-btn'));
      const labels = btns.map((b) => b.querySelector('span'));
      const idle = FORMA.createIdleController(stage, 2200);

      let active = 0;
      let expanded = false;
      const wSpring = new FORMA.Spring(56, { stiffness: 300, damping: 25 });
      const ySpring = new FORMA.Spring(8, { stiffness: 340, damping: 26 });

      function syncParams() {
        const k = Number(FORMA.params.stiffness) || 300;
        const d = Number(FORMA.params.damping) || 25;
        wSpring.stiffness = k; wSpring.damping = d;
        ySpring.stiffness = k + 30; ySpring.damping = d;
      }

      function select(idx, snap) {
        active = idx;
        const ty = btns[idx].offsetTop;
        if (snap) ySpring.snap(ty);
        else ySpring.set(ty);
        btns.forEach((b, i) => b.classList.toggle('is-active', i === idx));
      }

      rail.addEventListener('pointerenter', () => { idle.markInput(); expanded = true; });
      rail.addEventListener('pointerleave', () => { expanded = false; });
      btns.forEach((b, i) => {
        b.addEventListener('pointerenter', () => { idle.markInput(); select(i, false); });
        b.addEventListener('click', () => { idle.markInput(); select(i, false); expanded = !expanded; });
      });

      syncParams();
      select(0, true);
      FORMA.onUpdate(syncParams);

      let clock = 0.65;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          clock += dt;
          if (clock >= 1.05) {
            clock = 0;
            if (!expanded) expanded = true;
            else {
              select((active + 1) % btns.length, false);
              if (active === 0) expanded = false;
            }
          }
        }
        wSpring.set(expanded ? 168 : 56);
        const w = wSpring.step(dt);
        const y = ySpring.step(dt);
        const t = FORMA.clamp((w - 56) / (168 - 56), 0, 1);
        rail.style.width = w.toFixed(2) + 'px';
        pill.style.transform = 'translate3d(0,' + y.toFixed(2) + 'px,0)';
        labels.forEach((sp, i) => {
          const st = FORMA.smoothstep(0.18 + i * 0.06, 0.72 + i * 0.06, t);
          sp.style.opacity = st.toFixed(3);
          sp.style.transform = 'translate3d(' + ((1 - st) * -10).toFixed(2) + 'px,0,0)';
        });
      });
    `,
  },

  // 138. Vernier Scale Pagination
  {
    slug: 'motion-vernier-pagination',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '精密游标刻度分页条',
    titleEn: 'Vernier Scale Pagination',
    summaryZh: '工业精密游标卡尺风格分页条，支持滑动与点击校准页码，蓝宝石指针伴随阻尼惯性滑行并同步等宽读数。',
    summaryEn: 'Horizontal calibration ruler pagination with a spring-gliding sapphire needle indicator and crisp tabular readout.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '指针色彩', labelEn: 'Needle Color', type: 'color', defaultValue: '#007aff' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 320, min: 160, max: 500, step: 10 },
      { key: 'pages', labelZh: '总页数', labelEn: 'Total Pages', type: 'range', defaultValue: 12, min: 6, max: 18, step: 2 },
    ],
    html: `
      <div class="vp-card">
        <div class="vp-head">
          <span class="vp-label">CALIBRATION INDEX</span>
          <div class="vp-readout mono"><strong class="vp-cur">04</strong> / <span class="vp-tot">12</span></div>
        </div>
        <div class="vp-ruler">
          <div class="vp-ticks"></div>
          <div class="vp-needle"><i></i></div>
        </div>
        <div class="vp-foot">
          <button class="vp-step" data-dir="-1" type="button">← Prev</button>
          <span class="vp-hint mono">DRAG RULER TO SCRUB</span>
          <button class="vp-step" data-dir="1" type="button">Next →</button>
        </div>
      </div>
    `,
    css: `
      .vp-card {
        width: 382px;
        padding: 18px 20px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 20px 42px -16px rgba(0, 0, 0, 0.14);
        display: flex;
        flex-direction: column;
        gap: 16px;
      }
      .vp-head {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
      }
      .vp-label { font-size: 10.5px; letter-spacing: 0.1em; color: var(--ink-3); font-weight: 600; }
      .vp-readout { font-size: 13px; color: var(--ink-3); }
      .vp-cur { font-size: 20px; color: var(--ink); font-weight: 700; }
      .vp-ruler {
        position: relative;
        height: 54px;
        border-radius: 14px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        padding: 0 18px;
        display: flex;
        align-items: flex-end;
        cursor: ew-resize;
        touch-action: none;
        overflow: hidden;
      }
      .vp-ticks {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        padding-bottom: 10px;
      }
      .vp-tick {
        width: 1.5px;
        border-radius: 1px;
        background: var(--line-strong);
        transition: background 140ms, height 140ms;
      }
      .vp-tick.is-major { height: 22px; }
      .vp-tick.is-minor { height: 11px; opacity: 0.55; }
      .vp-tick.is-near { background: var(--accent); }
      .vp-needle {
        position: absolute;
        top: 6px;
        bottom: 6px;
        left: 0;
        width: 2px;
        margin-left: -1px;
        background: var(--accent);
        box-shadow: 0 0 10px color-mix(in srgb, var(--accent) 65%, transparent);
        pointer-events: none;
        will-change: transform;
      }
      .vp-needle i {
        position: absolute;
        top: -2px;
        left: -4px;
        width: 10px;
        height: 6px;
        border-radius: 3px;
        background: var(--accent);
      }
      .vp-foot {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .vp-step {
        border: 1px solid var(--line);
        background: var(--card-surface);
        color: var(--ink);
        padding: 6px 11px;
        border-radius: 9px;
        font: 500 11.5px/1 inherit;
        cursor: pointer;
        transition: transform 140ms;
      }
      .vp-step:active { transform: scale(0.96); }
      .vp-hint { font-size: 9.5px; color: var(--ink-3); letter-spacing: 0.06em; }
    `,
    js: `
      const ruler = stage.querySelector('.vp-ruler');
      const ticksBox = stage.querySelector('.vp-ticks');
      const needle = stage.querySelector('.vp-needle');
      const curEl = stage.querySelector('.vp-cur');
      const totEl = stage.querySelector('.vp-tot');
      const stepBtns = Array.from(stage.querySelectorAll('.vp-step'));
      const idle = FORMA.createIdleController(stage, 2200);

      let total = 12;
      let page = 3; // 0-indexed -> page 4
      let dragging = false;
      const xSpring = new FORMA.Spring(0.27, { stiffness: 320, damping: 26 });
      let tickEls = [];

      function buildTicks() {
        total = Math.max(4, Math.round(Number(FORMA.params.pages) || 12));
        page = FORMA.clamp(page, 0, total - 1);
        totEl.textContent = String(total).padStart(2, '0');
        ticksBox.innerHTML = '';
        tickEls = [];
        const totalSlots = (total - 1) * 3 + 1;
        for (let i = 0; i < totalSlots; i++) {
          const el = document.createElement('span');
          el.className = 'vp-tick ' + (i % 3 === 0 ? 'is-major' : 'is-minor');
          ticksBox.appendChild(el);
          tickEls.push(el);
        }
        setPage(page, false);
      }

      function setPage(idx, snap) {
        page = FORMA.clamp(idx, 0, total - 1);
        const norm = total > 1 ? page / (total - 1) : 0;
        if (snap) xSpring.snap(norm);
        else xSpring.set(norm);
        curEl.textContent = String(page + 1).padStart(2, '0');
        const activeSlot = page * 3;
        tickEls.forEach((el, i) => el.classList.toggle('is-near', Math.abs(i - activeSlot) <= 1));
      }

      function syncParams() {
        const k = Number(FORMA.params.stiffness) || 320;
        xSpring.stiffness = k;
        xSpring.damping = Math.round(Math.sqrt(k) * 1.45);
        buildTicks();
      }

      function scrubFromClientX(clientX) {
        const r = ruler.getBoundingClientRect();
        const pad = 18;
        const norm = FORMA.clamp((clientX - r.left - pad) / (r.width - pad * 2), 0, 1);
        setPage(Math.round(norm * (total - 1)), false);
      }

      ruler.addEventListener('pointerdown', (e) => {
        idle.markInput();
        dragging = true;
        ruler.setPointerCapture(e.pointerId);
        scrubFromClientX(e.clientX);
      });
      ruler.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        idle.markInput();
        scrubFromClientX(e.clientX);
      });
      const stopDrag = () => { dragging = false; };
      ruler.addEventListener('pointerup', stopDrag);
      ruler.addEventListener('pointercancel', stopDrag);

      stepBtns.forEach((b) => {
        b.addEventListener('click', () => {
          idle.markInput();
          setPage((page + Number(b.dataset.dir) + total) % total, false);
        });
      });

      syncParams();
      FORMA.onUpdate(syncParams);

      let clock = 0.5;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle && !dragging) {
          clock += dt;
          if (clock >= 0.72) {
            clock = 0;
            setPage((page + 1) % total, false);
          }
        }
        const n = xSpring.step(dt);
        const pad = 18;
        const usable = Math.max(10, ruler.clientWidth - pad * 2);
        needle.style.transform = 'translate3d(' + (pad + n * usable).toFixed(2) + 'px,0,0)';
      });
    `,
  },

  // 139. Scrubbable Page Jump Pill
  {
    slug: 'motion-page-jump-pill',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '页码滑轨快速跳转胶囊',
    titleEn: 'Scrubbable Page Jump Pill',
    summaryZh: '精巧页码快速跳转胶囊，按住横向搓动可在 1–48 页间极速穿梭，悬浮预览气泡随搓动速度微倾。',
    summaryEn: 'Compact frosted pill enabling fast pointer scrubbing across 1–48 pages with a velocity-tilted floating preview bubble.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 340, min: 160, max: 520, step: 10 },
      { key: 'maxPages', labelZh: '总页数', labelEn: 'Page Count', type: 'range', defaultValue: 48, min: 16, max: 96, step: 8 },
    ],
    html: `
      <div class="pjp-wrap">
        <div class="pjp-bubble">
          <span class="pjp-b-pg mono">PAGE 18</span>
          <span class="pjp-b-ch">Ch. II · Optics</span>
        </div>
        <div class="pjp-pill">
          <span class="pjp-end mono">01</span>
          <div class="pjp-track">
            <div class="pjp-fill"></div>
            <div class="pjp-thumb"></div>
          </div>
          <span class="pjp-end pjp-max mono">48</span>
        </div>
      </div>
    `,
    css: `
      .pjp-wrap {
        position: relative;
        width: 332px;
        padding-top: 66px;
        display: flex;
        flex-direction: column;
        align-items: center;
      }
      .pjp-bubble {
        position: absolute;
        top: 0;
        left: 0;
        width: 112px;
        margin-left: -56px;
        padding: 8px 10px;
        border-radius: 13px;
        background: var(--card-bg);
        border: 1px solid var(--line-strong);
        box-shadow: 0 14px 28px -10px rgba(0, 0, 0, 0.18);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
        pointer-events: none;
        will-change: transform, opacity;
      }
      .pjp-b-pg { font-size: 11px; font-weight: 700; color: var(--accent); }
      .pjp-b-ch { font-size: 10px; color: var(--ink-3); white-space: nowrap; }
      .pjp-pill {
        width: 100%;
        height: 48px;
        padding: 0 16px;
        border-radius: 999px;
        background: var(--glass-bg);
        border: 1px solid var(--line);
        backdrop-filter: blur(20px) saturate(160%);
        -webkit-backdrop-filter: blur(20px) saturate(160%);
        box-shadow: 0 16px 34px -14px rgba(0, 0, 0, 0.15), 0 1px 0 inset var(--glass-border);
        display: flex;
        align-items: center;
        gap: 12px;
        cursor: ew-resize;
        touch-action: none;
      }
      .pjp-end { font-size: 11px; color: var(--ink-3); width: 20px; text-align: center; }
      .pjp-track {
        position: relative;
        flex: 1;
        height: 6px;
        border-radius: 99px;
        background: var(--line);
      }
      .pjp-fill {
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        border-radius: 99px;
        background: var(--accent);
        will-change: width;
      }
      .pjp-thumb {
        position: absolute;
        top: 50%;
        left: 0;
        width: 22px;
        height: 22px;
        margin-left: -11px;
        margin-top: -11px;
        border-radius: 50%;
        background: #ffffff;
        border: 2px solid var(--accent);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        will-change: transform;
      }
    `,
    js: `
      const pill = stage.querySelector('.pjp-pill');
      const track = stage.querySelector('.pjp-track');
      const fill = stage.querySelector('.pjp-fill');
      const thumb = stage.querySelector('.pjp-thumb');
      const bubble = stage.querySelector('.pjp-bubble');
      const bPg = stage.querySelector('.pjp-b-pg');
      const bCh = stage.querySelector('.pjp-b-ch');
      const maxEl = stage.querySelector('.pjp-max');
      const idle = FORMA.createIdleController(stage, 2100);

      const CHAPTERS = ['Ch. I · Intro', 'Ch. II · Optics', 'Ch. III · Physics', 'Ch. IV · Export'];
      let dragging = false;
      const tSpring = new FORMA.Spring(0.32, { stiffness: 340, damping: 26 });
      const liftSpring = new FORMA.Spring(1, { stiffness: 340, damping: 24 });

      function syncParams() {
        const k = Number(FORMA.params.stiffness) || 340;
        tSpring.stiffness = k;
        tSpring.damping = Math.round(Math.sqrt(k) * 1.44);
        maxEl.textContent = String(Math.round(Number(FORMA.params.maxPages) || 48));
      }

      function scrub(clientX) {
        const r = track.getBoundingClientRect();
        const norm = FORMA.clamp((clientX - r.left) / r.width, 0, 1);
        tSpring.set(norm);
      }

      pill.addEventListener('pointerdown', (e) => {
        idle.markInput();
        dragging = true;
        liftSpring.set(1.12);
        pill.setPointerCapture(e.pointerId);
        scrub(e.clientX);
      });
      pill.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        idle.markInput();
        scrub(e.clientX);
      });
      const stop = () => { dragging = false; liftSpring.set(1); };
      pill.addEventListener('pointerup', stop);
      pill.addEventListener('pointercancel', stop);

      syncParams();
      FORMA.onUpdate(syncParams);

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle && !dragging) {
          tSpring.set(0.5 + 0.42 * Math.sin(elapsed * 1.25));
        }
        const n = FORMA.clamp(tSpring.step(dt), 0, 1);
        const lift = liftSpring.step(dt);
        const maxP = Math.round(Number(FORMA.params.maxPages) || 48);
        const curPage = Math.max(1, Math.min(maxP, Math.round(1 + n * (maxP - 1))));
        const chIdx = Math.min(3, Math.floor(n * 4));

        bPg.textContent = 'PAGE ' + String(curPage).padStart(2, '0');
        bCh.textContent = CHAPTERS[chIdx];

        const trackW = track.clientWidth || 240;
        const px = n * trackW;
        fill.style.width = px.toFixed(2) + 'px';
        thumb.style.transform = 'translate3d(' + px.toFixed(2) + 'px,0,0) scale(' + (dragging ? 1.12 : 1) + ')';

        const wrapX = track.offsetLeft + px;
        const tilt = FORMA.clamp(tSpring.velocity * 14, -14, 14);
        bubble.style.transform =
          'translate3d(' + wrapX.toFixed(2) + 'px,' + ((1 - lift) * 18).toFixed(2) + 'px,0) ' +
          'rotate(' + tilt.toFixed(2) + 'deg) scale(' + lift.toFixed(3) + ')';
      });
    `,
  },

  // 140. Floating Section Anchor Pill
  {
    slug: 'motion-anchor-pill-bar',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '章节锚点悬浮胶囊条',
    titleEn: 'Floating Section Anchor Pill',
    summaryZh: '文档章节悬浮胶囊导轨，激活胶囊跨章节阻尼滑行，底部极细进度条同步实时阅读进度。',
    summaryEn: 'Floating chapter anchor pill gliding across sections with a synchronized hairline reading progress bar underneath.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 300, min: 150, max: 480, step: 10 },
      { key: 'damping', labelZh: '阻尼系数', labelEn: 'Damping', type: 'range', defaultValue: 24, min: 14, max: 36, step: 1 },
    ],
    html: `
      <div class="apb-wrap">
        <div class="apb-bar">
          <div class="apb-active"></div>
          <button class="apb-tab is-active" data-i="0">Intro</button>
          <button class="apb-tab" data-i="1">Physics</button>
          <button class="apb-tab" data-i="2">Glass</button>
          <button class="apb-tab" data-i="3">Export</button>
          <div class="apb-line"><i></i></div>
        </div>
        <div class="apb-meta mono">SECTION 01 · 25% READ</div>
      </div>
    `,
    css: `
      .apb-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 16px;
      }
      .apb-bar {
        position: relative;
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 6px;
        border-radius: 999px;
        overflow: hidden;
        background: var(--glass-bg);
        border: 1px solid var(--line);
        backdrop-filter: blur(22px) saturate(160%);
        -webkit-backdrop-filter: blur(22px) saturate(160%);
        box-shadow: 0 18px 38px -14px rgba(0, 0, 0, 0.14), 0 1px 0 inset var(--glass-border);
      }
      .apb-active {
        position: absolute;
        top: 6px;
        left: 0;
        height: 34px;
        border-radius: 999px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 4px 12px -4px rgba(0, 0, 0, 0.14);
        pointer-events: none;
        will-change: transform, width;
      }
      .apb-tab {
        position: relative;
        z-index: 1;
        height: 34px;
        padding: 0 16px;
        border: 0;
        border-radius: 999px;
        background: transparent;
        color: var(--ink-2);
        font: 500 12.5px/1 inherit;
        cursor: pointer;
        transition: color 160ms ease;
      }
      .apb-tab.is-active { color: var(--accent); font-weight: 600; }
      .apb-line {
        position: absolute;
        left: 16px;
        right: 16px;
        bottom: 0;
        height: 2px;
        background: var(--line);
      }
      .apb-line i {
        display: block;
        height: 100%;
        width: 100%;
        background: var(--accent);
        transform-origin: left center;
        will-change: transform;
      }
      .apb-meta { font-size: 10.5px; color: var(--ink-3); letter-spacing: 0.08em; }
    `,
    js: `
      const tabs = Array.from(stage.querySelectorAll('.apb-tab'));
      const activePill = stage.querySelector('.apb-active');
      const lineFill = stage.querySelector('.apb-line i');
      const meta = stage.querySelector('.apb-meta');
      const idle = FORMA.createIdleController(stage, 2200);

      let active = 0;
      let readProg = 0.25;
      const xSpring = new FORMA.Spring(6, { stiffness: 300, damping: 24 });
      const wSpring = new FORMA.Spring(64, { stiffness: 300, damping: 24 });
      const pSpring = new FORMA.Spring(0.25, { stiffness: 220, damping: 26 });

      function syncParams() {
        const k = Number(FORMA.params.stiffness) || 300;
        const d = Number(FORMA.params.damping) || 24;
        xSpring.stiffness = k; xSpring.damping = d;
        wSpring.stiffness = k; wSpring.damping = d;
      }

      function select(idx, snap) {
        active = idx;
        const el = tabs[idx];
        if (snap) { xSpring.snap(el.offsetLeft); wSpring.snap(el.offsetWidth); }
        else { xSpring.set(el.offsetLeft); wSpring.set(el.offsetWidth); }
        tabs.forEach((t, i) => t.classList.toggle('is-active', i === idx));
        readProg = (idx + 1) / tabs.length;
        pSpring.set(readProg);
      }

      tabs.forEach((t, i) => {
        t.addEventListener('click', () => { idle.markInput(); select(i, false); });
        t.addEventListener('pointerenter', () => { idle.markInput(); select(i, false); });
      });

      syncParams();
      select(0, true);
      FORMA.onUpdate(syncParams);

      let continuous = 0.1;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          continuous = (continuous + dt * 0.24) % 1;
          const idx = Math.min(tabs.length - 1, Math.floor(continuous * tabs.length));
          if (idx !== active) select(idx, false);
          pSpring.set(continuous);
        }
        const x = xSpring.step(dt);
        const w = wSpring.step(dt);
        const p = FORMA.clamp(pSpring.step(dt), 0.04, 1);
        activePill.style.width = w.toFixed(2) + 'px';
        activePill.style.transform = 'translate3d(' + x.toFixed(2) + 'px,0,0)';
        lineFill.style.transform = 'scaleX(' + p.toFixed(4) + ')';
        meta.textContent = 'SECTION 0' + (active + 1) + ' · ' + Math.round(p * 100) + '% READ';
      });
    `,
  },
  // 141. Scroll-Spy TOC Rail
  {
    slug: 'motion-scroll-spy-toc',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '阅读目录动态高亮轨',
    titleEn: 'Scroll-Spy TOC Rail',
    summaryZh: '文档阅读目录列表配备左侧连续弹簧滑行蓝宝石指示条，自动追踪当前章节位置与高度。',
    summaryEn: 'Vertical document outline with a continuous spring-gliding left sapphire indicator bar matching each heading.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '指示条色彩', labelEn: 'Rail Accent', type: 'color', defaultValue: '#0284c7' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 310, min: 160, max: 480, step: 10 },
      { key: 'damping', labelZh: '阻尼系数', labelEn: 'Damping', type: 'range', defaultValue: 24, min: 14, max: 36, step: 1 },
    ],
    html: `
      <div class="sst-card">
        <div class="sst-head mono">ON THIS PAGE</div>
        <div class="sst-list">
          <div class="sst-track"></div>
          <div class="sst-bar"></div>
          <button class="sst-item is-active" data-i="0">1. Optical Architecture</button>
          <button class="sst-item sst-sub" data-i="1">Concentric Radii</button>
          <button class="sst-item" data-i="2">2. Spring Continuity</button>
          <button class="sst-item sst-sub" data-i="3">Damped Velocity</button>
          <button class="sst-item" data-i="4">3. Zero-Dep Export</button>
        </div>
      </div>
    `,
    css: `
      .sst-card {
        width: 296px;
        padding: 18px 20px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 20px 42px -16px rgba(0, 0, 0, 0.14);
      }
      .sst-head {
        font-size: 10px;
        letter-spacing: 0.1em;
        color: var(--ink-3);
        margin-bottom: 12px;
      }
      .sst-list {
        position: relative;
        display: flex;
        flex-direction: column;
        gap: 3px;
        padding-left: 14px;
      }
      .sst-track {
        position: absolute;
        left: 2px;
        top: 4px;
        bottom: 4px;
        width: 2px;
        border-radius: 2px;
        background: var(--line);
      }
      .sst-bar {
        position: absolute;
        left: 1.5px;
        top: 0;
        width: 3px;
        border-radius: 3px;
        background: var(--accent);
        box-shadow: 0 0 10px color-mix(in srgb, var(--accent) 50%, transparent);
        pointer-events: none;
        will-change: transform, height;
      }
      .sst-item {
        border: 0;
        background: transparent;
        text-align: left;
        padding: 7px 10px;
        border-radius: 9px;
        font: 500 12.5px/1.2 inherit;
        color: var(--ink-3);
        cursor: pointer;
        transition: color 160ms ease, background 160ms ease, transform 180ms ease;
      }
      .sst-item.sst-sub {
        padding-left: 22px;
        font-size: 12px;
        font-weight: 400;
      }
      .sst-item.is-active {
        color: var(--ink);
        background: color-mix(in srgb, var(--accent) 10%, transparent);
        transform: translateX(3px);
      }
    `,
    js: `
      const items = Array.from(stage.querySelectorAll('.sst-item'));
      const bar = stage.querySelector('.sst-bar');
      const idle = FORMA.createIdleController(stage, 2100);

      let active = 0;
      const ySpring = new FORMA.Spring(0, { stiffness: 310, damping: 24 });
      const hSpring = new FORMA.Spring(28, { stiffness: 310, damping: 24 });

      function syncParams() {
        const k = Number(FORMA.params.stiffness) || 310;
        const d = Number(FORMA.params.damping) || 24;
        ySpring.stiffness = k; ySpring.damping = d;
        hSpring.stiffness = k; hSpring.damping = d;
      }

      function select(idx, snap) {
        active = idx;
        const el = items[idx];
        const ty = el.offsetTop + 4;
        const th = el.offsetHeight - 8;
        if (snap) { ySpring.snap(ty); hSpring.snap(th); }
        else { ySpring.set(ty); hSpring.set(th); }
        items.forEach((it, i) => it.classList.toggle('is-active', i === idx));
      }

      items.forEach((it, i) => {
        it.addEventListener('pointerenter', () => { idle.markInput(); select(i, false); });
        it.addEventListener('click', () => { idle.markInput(); select(i, false); });
      });

      syncParams();
      select(0, true);
      FORMA.onUpdate(syncParams);

      let clock = 0.5;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          clock += dt;
          if (clock >= 0.8) {
            clock = 0;
            select((active + 1) % items.length, false);
          }
        }
        const y = ySpring.step(dt);
        const h = hSpring.step(dt);
        bar.style.height = Math.max(12, h).toFixed(2) + 'px';
        bar.style.transform = 'translate3d(0,' + y.toFixed(2) + 'px,0)';
      });
    `,
  },

  // 142. TOC Popover Pill
  {
    slug: 'motion-toc-drawer-pill',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '章节悬浮目录展开胶囊',
    titleEn: 'TOC Popover Pill',
    summaryZh: '精简章节胶囊内置迷你进度环，点击后以形态连续弹簧原地展开完整目录勾选清单浮层。',
    summaryEn: 'Compact chapter pill with a mini progress ring unfolding smoothly in-place into an interactive outline checklist popover.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 280, min: 150, max: 460, step: 10 },
      { key: 'damping', labelZh: '阻尼系数', labelEn: 'Damping', type: 'range', defaultValue: 23, min: 14, max: 36, step: 1 },
    ],
    html: `
      <div class="tdp-stage">
        <div class="tdp-box">
          <button class="tdp-head" type="button">
            <svg class="tdp-ring" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="9" fill="none" stroke="var(--line-strong)" stroke-width="2.2" />
              <circle class="tdp-prog" cx="12" cy="12" r="9" fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="56.55" stroke-dashoffset="22" transform="rotate(-90 12 12)" />
            </svg>
            <span class="tdp-cur">02 · Spring Continuity</span>
            <svg class="tdp-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
          <div class="tdp-list">
            <button class="tdp-row is-done" data-i="0"><i>✓</i><span>01 · Visual Principles</span></button>
            <button class="tdp-row is-active" data-i="1"><i>•</i><span>02 · Spring Continuity</span></button>
            <button class="tdp-row" data-i="2"><i>•</i><span>03 · Tactile Detents</span></button>
            <button class="tdp-row" data-i="3"><i>•</i><span>04 · Optical Glass</span></button>
          </div>
        </div>
      </div>
    `,
    css: `
      .tdp-stage {
        height: 248px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .tdp-box {
        overflow: hidden;
        background: var(--glass-bg);
        border: 1px solid var(--line);
        backdrop-filter: blur(22px) saturate(160%);
        -webkit-backdrop-filter: blur(22px) saturate(160%);
        box-shadow: 0 20px 44px -14px rgba(0, 0, 0, 0.16), 0 1px 0 inset var(--glass-border);
        will-change: width, height, border-radius;
      }
      .tdp-head {
        width: 100%;
        height: 46px;
        padding: 0 14px;
        border: 0;
        background: transparent;
        color: var(--ink);
        display: flex;
        align-items: center;
        gap: 10px;
        cursor: pointer;
        font: 600 12.5px/1 inherit;
        white-space: nowrap;
      }
      .tdp-ring { width: 20px; height: 20px; flex-shrink: 0; }
      .tdp-prog { transition: stroke-dashoffset 280ms ease; }
      .tdp-cur { flex: 1; text-align: left; }
      .tdp-chev { width: 15px; height: 15px; color: var(--ink-3); flex-shrink: 0; will-change: transform; }
      .tdp-list {
        padding: 4px 10px 10px;
        border-top: 1px solid var(--line);
        display: flex;
        flex-direction: column;
        gap: 3px;
      }
      .tdp-row {
        height: 36px;
        padding: 0 10px;
        border-radius: 10px;
        border: 0;
        background: transparent;
        color: var(--ink-2);
        display: flex;
        align-items: center;
        gap: 9px;
        font: 500 12.5px/1 inherit;
        cursor: pointer;
        white-space: nowrap;
        transition: background 150ms, color 150ms;
      }
      .tdp-row:hover { background: var(--card-surface); }
      .tdp-row i {
        width: 16px;
        height: 16px;
        border-radius: 50%;
        font-style: normal;
        font-size: 10px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background: var(--card-surface);
        color: var(--ink-3);
      }
      .tdp-row.is-done i { background: color-mix(in srgb, var(--apple-green) 18%, transparent); color: var(--apple-green); }
      .tdp-row.is-active { background: color-mix(in srgb, var(--accent) 13%, transparent); color: var(--accent); font-weight: 600; }
      .tdp-row.is-active i { background: var(--accent); color: #fff; }
    `,
    js: `
      const box = stage.querySelector('.tdp-box');
      const head = stage.querySelector('.tdp-head');
      const curEl = stage.querySelector('.tdp-cur');
      const chev = stage.querySelector('.tdp-chev');
      const prog = stage.querySelector('.tdp-prog');
      const rows = Array.from(stage.querySelectorAll('.tdp-row'));
      const idle = FORMA.createIdleController(stage, 2300);

      let isOpen = false;
      let active = 1;
      const openSpring = new FORMA.Spring(0, { stiffness: 280, damping: 23 });

      function syncParams() {
        openSpring.stiffness = Number(FORMA.params.stiffness) || 280;
        openSpring.damping = Number(FORMA.params.damping) || 23;
      }

      function selectChapter(idx) {
        active = idx;
        curEl.textContent = rows[idx].querySelector('span').textContent;
        rows.forEach((r, i) => {
          r.classList.toggle('is-active', i === idx);
          r.classList.toggle('is-done', i < idx);
          r.querySelector('i').textContent = i < idx ? '✓' : '•';
        });
        const pct = (idx + 1) / rows.length;
        prog.setAttribute('stroke-dashoffset', (56.55 * (1 - pct)).toFixed(2));
      }

      head.addEventListener('click', () => {
        idle.markInput();
        isOpen = !isOpen;
        openSpring.set(isOpen ? 1 : 0);
      });

      rows.forEach((r, i) => {
        r.addEventListener('click', () => {
          idle.markInput();
          selectChapter(i);
          isOpen = false;
          openSpring.set(0);
        });
      });

      syncParams();
      selectChapter(1);
      FORMA.onUpdate(syncParams);

      let clock = 0.85;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          clock += dt;
          if (clock >= 1.35) {
            clock = 0;
            if (!isOpen) {
              isOpen = true;
              openSpring.set(1);
            } else {
              selectChapter((active + 1) % rows.length);
              isOpen = false;
              openSpring.set(0);
            }
          }
        }
        const t = FORMA.clamp(openSpring.step(dt), -0.04, 1.1);
        const tc = FORMA.clamp(t, 0, 1);
        const w = FORMA.lerp(222, 268, t);
        const h = FORMA.lerp(46, 212, t);
        const rad = FORMA.lerp(23, 18, tc);
        box.style.width = w.toFixed(2) + 'px';
        box.style.height = h.toFixed(2) + 'px';
        box.style.borderRadius = rad.toFixed(2) + 'px';
        chev.style.transform = 'rotate(' + (tc * 180).toFixed(1) + 'deg)';
        rows.forEach((r, i) => {
          const st = FORMA.smoothstep(0.2 + i * 0.08, 0.72 + i * 0.07, tc);
          r.style.opacity = st.toFixed(3);
          r.style.transform = 'translateY(' + ((1 - st) * 8).toFixed(2) + 'px)';
        });
      });
    `,
  },

  // 143. Scroll Progress Back-to-Top
  {
    slug: 'motion-floating-back-top',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '环形阅读进度回顶钮',
    titleEn: 'Scroll Progress Back-to-Top',
    summaryZh: '悬浮圆形按钮外圈由 SVG 实时绘制阅读进度环，点击后百分比平滑切换为向上发射箭头并回弹置顶。',
    summaryEn: 'Circular SVG reading-progress ring morphing cleanly into an upward launch arrow with spring rebound on click.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '进度环色彩', labelEn: 'Ring Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 300, min: 160, max: 480, step: 10 },
      { key: 'damping', labelZh: '阻尼系数', labelEn: 'Damping', type: 'range', defaultValue: 22, min: 12, max: 34, step: 1 },
    ],
    html: `
      <div class="fbt-stage">
        <div class="fbt-doc">
          <div class="fbt-doc-inner">
            <div class="fbt-h">Optical Motion Spec</div>
            <div class="fbt-p"></div><div class="fbt-p fbt-s"></div>
            <div class="fbt-card-in"></div>
            <div class="fbt-p"></div><div class="fbt-p"></div><div class="fbt-p fbt-s"></div>
            <div class="fbt-card-in"></div>
            <div class="fbt-p"></div><div class="fbt-p fbt-s"></div>
          </div>
          <button class="fbt-btn" type="button" aria-label="Back to top">
            <svg class="fbt-svg" viewBox="0 0 56 56">
              <circle cx="28" cy="28" r="24" fill="none" stroke="var(--line)" stroke-width="2.6" />
              <circle class="fbt-arc" cx="28" cy="28" r="24" fill="none" stroke="var(--accent)" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="150.8" stroke-dashoffset="150.8" transform="rotate(-90 28 28)" />
            </svg>
            <span class="fbt-pct mono">0%</span>
            <svg class="fbt-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>
          </button>
        </div>
      </div>
    `,
    css: `
      .fbt-stage {
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .fbt-doc {
        position: relative;
        width: 318px;
        height: 236px;
        border-radius: 22px;
        overflow: hidden;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 20px 44px -16px rgba(0, 0, 0, 0.14);
        padding: 18px 20px;
      }
      .fbt-doc-inner {
        display: flex;
        flex-direction: column;
        gap: 10px;
        will-change: transform;
      }
      .fbt-h { font-size: 14px; font-weight: 600; color: var(--ink); margin-bottom: 2px; }
      .fbt-p { height: 8px; border-radius: 4px; background: var(--card-surface); width: 100%; }
      .fbt-s { width: 70%; }
      .fbt-card-in { height: 52px; border-radius: 12px; background: var(--card-surface); border: 1px solid var(--line); }
      .fbt-btn {
        position: absolute;
        right: 16px;
        bottom: 16px;
        width: 56px;
        height: 56px;
        border-radius: 50%;
        border: 0;
        background: var(--glass-bg);
        backdrop-filter: blur(18px);
        -webkit-backdrop-filter: blur(18px);
        box-shadow: 0 12px 26px -8px rgba(0, 0, 0, 0.2), 0 0 0 1px var(--line);
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--accent);
        will-change: transform;
      }
      .fbt-svg { position: absolute; inset: 0; width: 100%; height: 100%; }
      .fbt-pct {
        position: absolute;
        font-size: 10.5px;
        font-weight: 700;
        color: var(--ink);
        will-change: transform, opacity;
      }
      .fbt-arrow {
        position: absolute;
        width: 20px;
        height: 20px;
        will-change: transform, opacity;
      }
    `,
    js: `
      const docInner = stage.querySelector('.fbt-doc-inner');
      const btn = stage.querySelector('.fbt-btn');
      const arc = stage.querySelector('.fbt-arc');
      const pctEl = stage.querySelector('.fbt-pct');
      const arrow = stage.querySelector('.fbt-arrow');
      const idle = FORMA.createIdleController(stage, 2100);

      const CIRC = 2 * Math.PI * 24;
      let progress = 0.2;
      let hovered = false;
      const scrollSpring = new FORMA.Spring(0.2, { stiffness: 120, damping: 20 });
      const arrowSpring = new FORMA.Spring(0, { stiffness: 300, damping: 22 });
      const launchSpring = new FORMA.Spring(0, { stiffness: 320, damping: 18 });

      function syncParams() {
        const k = Number(FORMA.params.stiffness) || 300;
        const d = Number(FORMA.params.damping) || 22;
        arrowSpring.stiffness = k; arrowSpring.damping = d;
        launchSpring.stiffness = k; launchSpring.damping = Math.max(12, d - 4);
      }

      function launchToTop() {
        progress = 0;
        scrollSpring.set(0);
        launchSpring.impulse(-14);
      }

      btn.addEventListener('pointerenter', () => { idle.markInput(); hovered = true; });
      btn.addEventListener('pointerleave', () => { hovered = false; });
      btn.addEventListener('click', () => { idle.markInput(); launchToTop(); });

      stage.addEventListener('wheel', (e) => {
        idle.markInput();
        progress = FORMA.clamp(progress + e.deltaY * 0.002, 0, 1);
        scrollSpring.set(progress);
      }, { passive: true });

      syncParams();
      FORMA.onUpdate(syncParams);

      let pauseAtTop = 0;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          if (pauseAtTop > 0) {
            pauseAtTop -= dt;
          } else {
            progress += dt * 0.34;
            if (progress >= 1) {
              launchToTop();
              pauseAtTop = 0.55;
            } else {
              scrollSpring.set(progress);
            }
          }
        }
        const p = FORMA.clamp(scrollSpring.step(dt), 0, 1);
        const showArrow = hovered || p > 0.72;
        arrowSpring.set(showArrow ? 1 : 0);
        const a = FORMA.clamp(arrowSpring.step(dt), 0, 1);
        const ly = launchSpring.step(dt);

        arc.setAttribute('stroke-dashoffset', (CIRC * (1 - p)).toFixed(2));
        pctEl.textContent = Math.round(p * 100) + '%';
        pctEl.style.opacity = (1 - a).toFixed(3);
        pctEl.style.transform = 'translateY(' + (a * 8).toFixed(2) + 'px) scale(' + (1 - a * 0.25).toFixed(3) + ')';

        arrow.style.opacity = a.toFixed(3);
        arrow.style.transform = 'translateY(' + ((1 - a) * 10 + ly * 1.4).toFixed(2) + 'px)';
        btn.style.transform = 'translateY(' + (ly * 0.5).toFixed(2) + 'px)';
        docInner.style.transform = 'translate3d(0,' + (-p * 116).toFixed(2) + 'px,0)';
      });
    `,
  },

  // 144. Stories Segmented Progress
  {
    slug: 'motion-stepper-pill-dots',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '故事卡片分段进度条',
    titleEn: 'Stories Segmented Progress',
    summaryZh: '四段自动推进的故事画报卡片进度条，支持点击段落或左右切页即时跳转，画面以弹簧景深切换。',
    summaryEn: 'Four-segment auto-advancing stories progress bar with instant click-to-jump and spring-interpolated editorial cards.',
    tags: ['卡片', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '高亮主色', labelEn: 'Highlight', type: 'color', defaultValue: '#007aff' },
      { key: 'stepSec', labelZh: '单段时长', labelEn: 'Step Duration', type: 'range', defaultValue: 2.4, min: 1.2, max: 5, step: 0.2, unit: 's' },
      { key: 'stiffness', labelZh: '切换刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 290, min: 150, max: 460, step: 10 },
    ],
    html: `
      <div class="spd2-card">
        <div class="spd2-segs">
          <button class="spd2-seg" data-i="0"><i></i></button>
          <button class="spd2-seg" data-i="1"><i></i></button>
          <button class="spd2-seg" data-i="2"><i></i></button>
          <button class="spd2-seg" data-i="3"><i></i></button>
        </div>
        <div class="spd2-visual">
          <div class="spd2-orb"></div>
          <div class="spd2-kicker mono">STORY 01 / 04</div>
          <div class="spd2-title">Refractive Surfaces</div>
          <div class="spd2-sub">Tap left or right side to step</div>
        </div>
      </div>
    `,
    css: `
      .spd2-card {
        position: relative;
        width: 316px;
        height: 238px;
        padding: 14px 16px 18px;
        border-radius: 24px;
        overflow: hidden;
        background: #101218;
        color: #f5f5f7;
        border: 1px solid var(--line-strong);
        box-shadow: 0 24px 48px -16px rgba(0, 0, 0, 0.35);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        cursor: pointer;
      }
      .spd2-segs {
        position: relative;
        z-index: 3;
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 6px;
      }
      .spd2-seg {
        height: 14px;
        padding: 5px 0;
        border: 0;
        background: transparent;
        cursor: pointer;
      }
      .spd2-seg i {
        position: relative;
        display: block;
        width: 100%;
        height: 3.5px;
        border-radius: 99px;
        background: rgba(255, 255, 255, 0.24);
        overflow: hidden;
      }
      .spd2-seg i::after {
        content: "";
        position: absolute;
        inset: 0;
        background: #ffffff;
        transform-origin: left center;
        transform: scaleX(var(--p, 0));
      }
      .spd2-visual {
        position: relative;
        z-index: 2;
        margin-top: auto;
        will-change: transform, opacity;
      }
      .spd2-orb {
        position: absolute;
        right: -24px;
        top: -120px;
        width: 170px;
        height: 170px;
        border-radius: 50%;
        background: radial-gradient(circle, color-mix(in srgb, var(--accent) 75%, #fff) 0%, transparent 70%);
        opacity: 0.7;
        pointer-events: none;
        will-change: transform;
      }
      .spd2-kicker { font-size: 10px; letter-spacing: 0.1em; color: rgba(255, 255, 255, 0.72); margin-bottom: 6px; }
      .spd2-title { font-size: 20px; font-weight: 700; letter-spacing: -0.02em; }
      .spd2-sub { font-size: 12px; color: rgba(255, 255, 255, 0.65); margin-top: 4px; }
    `,
    js: `
      const card = stage.querySelector('.spd2-card');
      const segs = Array.from(stage.querySelectorAll('.spd2-seg'));
      const segBars = segs.map((s) => s.querySelector('i'));
      const visual = stage.querySelector('.spd2-visual');
      const orb = stage.querySelector('.spd2-orb');
      const kicker = stage.querySelector('.spd2-kicker');
      const title = stage.querySelector('.spd2-title');
      const idle = FORMA.createIdleController(stage, 2600);

      const SLIDES = [
        { title: 'Refractive Surfaces', bg: 'linear-gradient(155deg, #0f172a, #1e293b)', ox: 0, oy: 0 },
        { title: 'Harmonic Springs', bg: 'linear-gradient(155deg, #17152e, #1e1b4b)', ox: -52, oy: 18 },
        { title: 'Tactile Micro-Detents', bg: 'linear-gradient(155deg, #0c1f1c, #134e4a)', ox: -20, oy: -16 },
        { title: 'Editorial Minimalism', bg: 'linear-gradient(155deg, #1f1712, #292524)', ox: 26, oy: 10 },
      ];

      let idx = 0;
      let segProgress = 0.25;
      const enterSpring = new FORMA.Spring(1, { stiffness: 290, damping: 24 });
      const oxSpring = new FORMA.Spring(0, { stiffness: 200, damping: 22 });
      const oySpring = new FORMA.Spring(0, { stiffness: 200, damping: 22 });

      function syncParams() {
        const k = Number(FORMA.params.stiffness) || 290;
        enterSpring.stiffness = k;
        enterSpring.damping = Math.round(Math.sqrt(k) * 1.42);
      }

      function goSlide(next) {
        idx = (next + SLIDES.length) % SLIDES.length;
        segProgress = 0;
        const sl = SLIDES[idx];
        card.style.background = sl.bg;
        kicker.textContent = 'STORY 0' + (idx + 1) + ' / 04';
        title.textContent = sl.title;
        enterSpring.snap(0);
        enterSpring.set(1);
        oxSpring.set(sl.ox);
        oySpring.set(sl.oy);
      }

      segs.forEach((btn, i) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          idle.markInput();
          goSlide(i);
        });
      });

      card.addEventListener('click', (e) => {
        idle.markInput();
        const r = card.getBoundingClientRect();
        const dir = (e.clientX - r.left) < r.width * 0.35 ? -1 : 1;
        goSlide(idx + dir);
      });

      syncParams();
      goSlide(0);
      segProgress = 0.22;
      FORMA.onUpdate(syncParams);

      FORMA.createLoop(({ dt }) => {
        const dur = Number(FORMA.params.stepSec) || 2.4;
        segProgress += dt / dur;
        if (segProgress >= 1) {
          goSlide(idx + 1);
        }
        for (let i = 0; i < segBars.length; i++) {
          const val = i < idx ? 1 : i === idx ? FORMA.clamp(segProgress, 0, 1) : 0;
          segBars[i].style.setProperty('--p', val.toFixed(4));
        }
        const t = FORMA.clamp(enterSpring.step(dt), 0, 1.1);
        const tc = FORMA.clamp(t, 0, 1);
        visual.style.opacity = tc.toFixed(3);
        visual.style.transform = 'translate3d(0,' + ((1 - t) * 14).toFixed(2) + 'px,0)';
        orb.style.transform = 'translate3d(' + oxSpring.step(dt).toFixed(1) + 'px,' + oySpring.step(dt).toFixed(1) + 'px,0)';
      });
    `,
  },

  // 145. Parallax Carousel & Morph Dots
  {
    slug: 'motion-carousel-dot-morph',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '视差轮播与液态指示器',
    titleEn: 'Parallax Carousel & Morph Dots',
    summaryZh: '三卡片横向视差轮播，拖拽或切换时卡内图案以错速视差位移，下方指示圆点液态拉伸为胶囊。',
    summaryEn: 'Three-card horizontal carousel with internal artwork parallax and smoothly stretching pill pagination dots.',
    tags: ['卡片', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '指示胶囊色', labelEn: 'Dot Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'stiffness', labelZh: '轮播刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 270, min: 140, max: 440, step: 10 },
      { key: 'parallax', labelZh: '视差强度', labelEn: 'Parallax', type: 'range', defaultValue: 1, min: 0.2, max: 1.8, step: 0.1 },
    ],
    html: `
      <div class="cdm-wrap">
        <div class="cdm-viewport">
          <div class="cdm-track">
            <div class="cdm-slide">
              <div class="cdm-art cdm-a0"><i></i></div>
              <div class="cdm-cap"><strong>01 · Ceramic</strong><span>Matte diffuse sheen</span></div>
            </div>
            <div class="cdm-slide">
              <div class="cdm-art cdm-a1"><i></i></div>
              <div class="cdm-cap"><strong>02 · Sapphire</strong><span>Specular clarity</span></div>
            </div>
            <div class="cdm-slide">
              <div class="cdm-art cdm-a2"><i></i></div>
              <div class="cdm-cap"><strong>03 · Titanium</strong><span>Brushed micro-grain</span></div>
            </div>
          </div>
        </div>
        <div class="cdm-dots">
          <button class="cdm-dot is-active" data-i="0" aria-label="Slide 1"></button>
          <button class="cdm-dot" data-i="1" aria-label="Slide 2"></button>
          <button class="cdm-dot" data-i="2" aria-label="Slide 3"></button>
        </div>
      </div>
    `,
    css: `
      .cdm-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 14px;
      }
      .cdm-viewport {
        width: 316px;
        height: 196px;
        border-radius: 22px;
        overflow: hidden;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 20px 44px -16px rgba(0, 0, 0, 0.15);
        cursor: grab;
        touch-action: none;
      }
      .cdm-viewport:active { cursor: grabbing; }
      .cdm-track {
        display: flex;
        height: 100%;
        will-change: transform;
      }
      .cdm-slide {
        position: relative;
        width: 316px;
        height: 100%;
        flex-shrink: 0;
        padding: 12px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }
      .cdm-art {
        position: relative;
        flex: 1;
        border-radius: 14px;
        overflow: hidden;
        border: 1px solid var(--line);
        margin-bottom: 10px;
      }
      .cdm-art i {
        position: absolute;
        inset: -16px -44px;
        display: block;
        will-change: transform;
      }
      .cdm-a0 i { background: radial-gradient(circle at 32% 45%, color-mix(in srgb, var(--accent) 42%, transparent), var(--card-surface) 70%); }
      .cdm-a1 i { background: linear-gradient(125deg, color-mix(in srgb, var(--accent) 34%, transparent), color-mix(in srgb, var(--apple-green) 24%, var(--card-surface))); }
      .cdm-a2 i { background: linear-gradient(125deg, color-mix(in srgb, var(--apple-amber) 30%, transparent), var(--card-surface)); }
      .cdm-cap {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        padding: 0 4px;
      }
      .cdm-cap strong { font-size: 13.5px; color: var(--ink); }
      .cdm-cap span { font-size: 11px; color: var(--ink-3); }
      .cdm-dots {
        display: flex;
        align-items: center;
        gap: 7px;
        padding: 6px 12px;
        border-radius: 99px;
        background: var(--card-bg);
        border: 1px solid var(--line);
      }
      .cdm-dot {
        height: 7px;
        width: 7px;
        padding: 0;
        border: 0;
        border-radius: 99px;
        background: var(--line-strong);
        cursor: pointer;
        will-change: width, background-color;
      }
      .cdm-dot.is-active { background: var(--accent); }
    `,
    js: `
      const vp = stage.querySelector('.cdm-viewport');
      const track = stage.querySelector('.cdm-track');
      const arts = Array.from(stage.querySelectorAll('.cdm-art i'));
      const dots = Array.from(stage.querySelectorAll('.cdm-dot'));
      const idle = FORMA.createIdleController(stage, 2300);

      const SLIDE_W = 316;
      let active = 0;
      let dragging = false;
      let startX = 0;
      let basePos = 0;

      const posSpring = new FORMA.Spring(0, { stiffness: 270, damping: 24 });

      function syncParams() {
        const k = Number(FORMA.params.stiffness) || 270;
        posSpring.stiffness = k;
        posSpring.damping = Math.round(Math.sqrt(k) * 1.46);
      }

      function goTo(idx) {
        active = FORMA.clamp(idx, 0, dots.length - 1);
        posSpring.set(active);
        dots.forEach((d, i) => d.classList.toggle('is-active', i === active));
      }

      dots.forEach((d, i) => {
        d.addEventListener('click', () => { idle.markInput(); goTo(i); });
      });

      vp.addEventListener('pointerdown', (e) => {
        idle.markInput();
        dragging = true;
        startX = e.clientX;
        basePos = posSpring.value;
        vp.setPointerCapture(e.pointerId);
      });
      vp.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        idle.markInput();
        const delta = -(e.clientX - startX) / SLIDE_W;
        let p = basePos + delta;
        if (p < 0) p = FORMA.rubberBand(p, 0.5, 0.45);
        if (p > 2) p = 2 + FORMA.rubberBand(p - 2, 0.5, 0.45);
        posSpring.snap(p);
      });
      const finish = () => {
        if (!dragging) return;
        dragging = false;
        goTo(Math.round(posSpring.value));
      };
      vp.addEventListener('pointerup', finish);
      vp.addEventListener('pointercancel', finish);

      syncParams();
      FORMA.onUpdate(syncParams);

      let clock = 0.7;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle && !dragging) {
          clock += dt;
          if (clock >= 1.3) {
            clock = 0;
            goTo((active + 1) % dots.length);
          }
        }
        const pos = dragging ? posSpring.value : posSpring.step(dt);
        track.style.transform = 'translate3d(' + (-pos * SLIDE_W).toFixed(2) + 'px,0,0)';
        const pxFactor = (Number(FORMA.params.parallax) || 1) * 38;
        arts.forEach((art, i) => {
          const offset = (pos - i) * pxFactor;
          art.style.transform = 'translate3d(' + offset.toFixed(2) + 'px,0,0)';
        });
        dots.forEach((d, i) => {
          const dist = Math.abs(pos - i);
          const morph = FORMA.clamp(1 - dist, 0, 1);
          d.style.width = (7 + morph * 22).toFixed(2) + 'px';
          d.classList.toggle('is-active', morph > 0.5);
        });
      });
    `,
  },

  // 146. Magnetic Underline Tab Bar
  {
    slug: 'motion-pill-tab-underline',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '磁吸游标下划线标签栏',
    titleEn: 'Magnetic Underline Tab Bar',
    summaryZh: '极简画廊风标签栏，下划线游标同时插值水平坐标与文字精确宽度，并联动内容预览区微移。',
    summaryEn: 'Clean Apple-gallery tab strip with a spring-interpolated underline smoothly morphing both width and X-position.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '下划线主色', labelEn: 'Underline Color', type: 'color', defaultValue: '#007aff' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 340, min: 160, max: 520, step: 10 },
      { key: 'damping', labelZh: '阻尼系数', labelEn: 'Damping', type: 'range', defaultValue: 26, min: 14, max: 38, step: 1 },
    ],
    html: `
      <div class="ptu-card">
        <div class="ptu-tabs">
          <button class="ptu-tab is-active" data-i="0">Overview</button>
          <button class="ptu-tab" data-i="1">Specifications</button>
          <button class="ptu-tab" data-i="2">Motion Physics</button>
          <button class="ptu-tab" data-i="3">API</button>
          <div class="ptu-line"></div>
        </div>
        <div class="ptu-panel">
          <div class="ptu-p-title">Editorial Overview</div>
          <div class="ptu-p-desc">Concentric radii and crisp 1px hairlines anchored on a 60fps spring underline.</div>
        </div>
      </div>
    `,
    css: `
      .ptu-card {
        width: 404px;
        padding: 16px 20px 20px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 20px 44px -16px rgba(0, 0, 0, 0.14);
      }
      .ptu-tabs {
        position: relative;
        display: flex;
        align-items: center;
        gap: 20px;
        border-bottom: 1px solid var(--line);
        padding-bottom: 10px;
      }
      .ptu-tab {
        border: 0;
        padding: 4px 0;
        background: transparent;
        color: var(--ink-3);
        font: 500 13px/1 inherit;
        cursor: pointer;
        white-space: nowrap;
        transition: color 160ms ease;
      }
      .ptu-tab.is-active { color: var(--ink); font-weight: 600; }
      .ptu-line {
        position: absolute;
        left: 0;
        bottom: -1px;
        height: 2.5px;
        border-radius: 2px;
        background: var(--accent);
        pointer-events: none;
        will-change: transform, width;
      }
      .ptu-panel {
        padding-top: 16px;
        will-change: transform, opacity;
      }
      .ptu-p-title { font-size: 14px; font-weight: 600; color: var(--ink); }
      .ptu-p-desc { font-size: 12px; line-height: 1.5; color: var(--ink-2); margin-top: 5px; }
    `,
    js: `
      const tabs = Array.from(stage.querySelectorAll('.ptu-tab'));
      const line = stage.querySelector('.ptu-line');
      const panel = stage.querySelector('.ptu-panel');
      const pTitle = stage.querySelector('.ptu-p-title');
      const pDesc = stage.querySelector('.ptu-p-desc');
      const idle = FORMA.createIdleController(stage, 2100);

      const CONTENT = [
        ['Editorial Overview', 'Concentric radii and crisp 1px hairlines anchored on a 60fps spring underline.'],
        ['Optical Specifications', '120Hz ProMotion timing with sub-pixel GPU transform interpolation.'],
        ['Motion Physics', 'Underdamped RK2 spring integrator preserves natural momentum across rapid hovers.'],
        ['Standalone API', 'Zero external dependencies — drop directly into any React, Vue, or HTML bundle.'],
      ];

      let active = 0;
      const xSpring = new FORMA.Spring(0, { stiffness: 340, damping: 26 });
      const wSpring = new FORMA.Spring(60, { stiffness: 340, damping: 26 });
      const fadeSpring = new FORMA.Spring(1, { stiffness: 320, damping: 26 });

      function syncParams() {
        const k = Number(FORMA.params.stiffness) || 340;
        const d = Number(FORMA.params.damping) || 26;
        xSpring.stiffness = k; xSpring.damping = d;
        wSpring.stiffness = k; wSpring.damping = d;
      }

      function select(idx, snap) {
        active = idx;
        const el = tabs[idx];
        if (snap) { xSpring.snap(el.offsetLeft); wSpring.snap(el.offsetWidth); }
        else { xSpring.set(el.offsetLeft); wSpring.set(el.offsetWidth); }
        tabs.forEach((t, i) => t.classList.toggle('is-active', i === idx));
        pTitle.textContent = CONTENT[idx][0];
        pDesc.textContent = CONTENT[idx][1];
        if (!snap) {
          fadeSpring.snap(0.25);
          fadeSpring.set(1);
        }
      }

      tabs.forEach((t, i) => {
        t.addEventListener('pointerenter', () => { idle.markInput(); select(i, false); });
        t.addEventListener('click', () => { idle.markInput(); select(i, false); });
      });

      syncParams();
      select(0, true);
      FORMA.onUpdate(syncParams);

      let clock = 0.55;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          clock += dt;
          if (clock >= 0.95) {
            clock = 0;
            select((active + 1) % tabs.length, false);
          }
        }
        const x = xSpring.step(dt);
        const w = wSpring.step(dt);
        const f = FORMA.clamp(fadeSpring.step(dt), 0, 1);
        line.style.width = w.toFixed(2) + 'px';
        line.style.transform = 'translate3d(' + x.toFixed(2) + 'px,0,0)';
        panel.style.opacity = f.toFixed(3);
        panel.style.transform = 'translate3d(0,' + ((1 - f) * 6).toFixed(2) + 'px,0)';
      });
    `,
  },

  // 147. Continuous Morph Mega-Menu
  {
    slug: 'motion-mega-menu-morph',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '形态连续超级菜单面板',
    titleEn: 'Continuous Morph Mega-Menu',
    summaryZh: '三组顶部导航触发共享同一块悬浮磨砂面板，切换时面板宽高、指针箭头与内部内容以形态连续弹簧变形。',
    summaryEn: 'Single shared floating mega-menu resizing width, height, caret X, and crossfading content smoothly across three triggers.',
    tags: ['微交互', '弹簧动画', '交互', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 290, min: 150, max: 460, step: 10 },
      { key: 'damping', labelZh: '阻尼系数', labelEn: 'Damping', type: 'range', defaultValue: 24, min: 14, max: 36, step: 1 },
    ],
    html: `
      <div class="mmm-wrap">
        <nav class="mmm-nav">
          <button class="mmm-trig is-active" data-i="0">Design</button>
          <button class="mmm-trig" data-i="1">Motion</button>
          <button class="mmm-trig" data-i="2">Tokens</button>
        </nav>
        <div class="mmm-stage">
          <div class="mmm-caret"></div>
          <div class="mmm-panel">
            <div class="mmm-pane is-active" data-p="0">
              <div class="mmm-grid-2">
                <div class="mmm-item"><strong>Liquid Glass</strong><span>WebGL2 SDF optics</span></div>
                <div class="mmm-item"><strong>Typography</strong><span>SF Pro editorial scale</span></div>
              </div>
            </div>
            <div class="mmm-pane" data-p="1">
              <div class="mmm-list">
                <div class="mmm-item"><strong>Spring Integrator</strong><span>Sub-stepped RK2 solver</span></div>
                <div class="mmm-item"><strong>Magnetic Detents</strong><span>Rubber-band velocity snap</span></div>
                <div class="mmm-item"><strong>Object Constancy</strong><span>Shared-element FLIP morph</span></div>
              </div>
            </div>
            <div class="mmm-pane" data-p="2">
              <div class="mmm-pill-row">
                <span class="mono">--radius-xl: 22px</span>
                <span class="mono">--spring-k: 290</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,
    css: `
      .mmm-wrap {
        width: 390px;
        height: 248px;
        display: flex;
        flex-direction: column;
        align-items: center;
        padding-top: 8px;
      }
      .mmm-nav {
        display: inline-flex;
        gap: 6px;
        padding: 5px;
        border-radius: 99px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 8px 20px -10px rgba(0, 0, 0, 0.12);
      }
      .mmm-trig {
        border: 0;
        padding: 7px 16px;
        border-radius: 99px;
        background: transparent;
        color: var(--ink-2);
        font: 500 12.5px/1 inherit;
        cursor: pointer;
        transition: background 160ms, color 160ms;
      }
      .mmm-trig.is-active {
        background: color-mix(in srgb, var(--accent) 13%, transparent);
        color: var(--accent);
        font-weight: 600;
      }
      .mmm-stage {
        position: relative;
        width: 100%;
        margin-top: 14px;
        display: flex;
        justify-content: center;
      }
      .mmm-caret {
        position: absolute;
        top: -5px;
        left: 0;
        width: 10px;
        height: 10px;
        margin-left: -5px;
        background: var(--card-bg);
        border-left: 1px solid var(--line);
        border-top: 1px solid var(--line);
        transform: rotate(45deg);
        z-index: 3;
        pointer-events: none;
        will-change: transform;
      }
      .mmm-panel {
        position: relative;
        overflow: hidden;
        border-radius: 18px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 22px 44px -14px rgba(0, 0, 0, 0.16);
        will-change: width, height;
      }
      .mmm-pane {
        position: absolute;
        inset: 0;
        padding: 14px;
        opacity: 0;
        pointer-events: none;
        transition: opacity 200ms ease, transform 240ms cubic-bezier(0.2, 0.8, 0.2, 1);
        transform: translateX(10px);
      }
      .mmm-pane.is-active {
        opacity: 1;
        pointer-events: auto;
        transform: translateX(0);
      }
      .mmm-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
      .mmm-list { display: flex; flex-direction: column; gap: 7px; }
      .mmm-item {
        padding: 10px 11px;
        border-radius: 11px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        display: flex;
        flex-direction: column;
        gap: 3px;
      }
      .mmm-item strong { font-size: 12px; color: var(--ink); }
      .mmm-item span { font-size: 10.5px; color: var(--ink-3); }
      .mmm-pill-row { display: flex; flex-direction: column; gap: 8px; }
      .mmm-pill-row span {
        font-size: 11px;
        padding: 8px 11px;
        border-radius: 10px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        color: var(--accent);
      }
    `,
    js: `
      const nav = stage.querySelector('.mmm-nav');
      const trigs = Array.from(stage.querySelectorAll('.mmm-trig'));
      const stageBox = stage.querySelector('.mmm-stage');
      const panel = stage.querySelector('.mmm-panel');
      const caret = stage.querySelector('.mmm-caret');
      const panes = Array.from(stage.querySelectorAll('.mmm-pane'));
      const idle = FORMA.createIdleController(stage, 2200);

      const DIMS = [
        { w: 324, h: 88 },
        { w: 282, h: 174 },
        { w: 236, h: 100 },
      ];

      let active = 0;
      const wSpring = new FORMA.Spring(DIMS[0].w, { stiffness: 290, damping: 24 });
      const hSpring = new FORMA.Spring(DIMS[0].h, { stiffness: 290, damping: 24 });
      const cxSpring = new FORMA.Spring(140, { stiffness: 320, damping: 26 });

      function syncParams() {
        const k = Number(FORMA.params.stiffness) || 290;
        const d = Number(FORMA.params.damping) || 24;
        wSpring.stiffness = k; wSpring.damping = d;
        hSpring.stiffness = k; hSpring.damping = d;
        cxSpring.stiffness = k + 30; cxSpring.damping = d + 2;
      }

      function select(idx, snap) {
        active = idx;
        const d = DIMS[idx];
        const tr = trigs[idx].getBoundingClientRect();
        const sr = stageBox.getBoundingClientRect();
        const cx = tr.left - sr.left + tr.width / 2;
        if (snap) { wSpring.snap(d.w); hSpring.snap(d.h); cxSpring.snap(cx); }
        else { wSpring.set(d.w); hSpring.set(d.h); cxSpring.set(cx); }
        trigs.forEach((t, i) => t.classList.toggle('is-active', i === idx));
        panes.forEach((p, i) => p.classList.toggle('is-active', i === idx));
      }

      trigs.forEach((t, i) => {
        t.addEventListener('pointerenter', () => { idle.markInput(); select(i, false); });
        t.addEventListener('click', () => { idle.markInput(); select(i, false); });
      });

      syncParams();
      select(0, true);
      FORMA.onUpdate(syncParams);

      let clock = 0.65;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          clock += dt;
          if (clock >= 1.2) {
            clock = 0;
            select((active + 1) % trigs.length, false);
          }
        }
        panel.style.width = wSpring.step(dt).toFixed(2) + 'px';
        panel.style.height = hSpring.step(dt).toFixed(2) + 'px';
        caret.style.transform = 'translate3d(' + cxSpring.step(dt).toFixed(2) + 'px,0,0) rotate(45deg)';
      });
    `,
  },

  // 148. Gliding Shared Tooltip
  {
    slug: 'motion-tooltip-arrow-glide',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '连续跟随气泡提示条',
    titleEn: 'Gliding Shared Tooltip',
    summaryZh: '单一磨砂提示气泡与底部尖角在相邻工具图标间连续滑行，并动态适配文本宽度，消除反复淡入闪烁。',
    summaryEn: 'Single shared frosted tooltip with caret gliding continuously across adjacent toolbar icons with spring width morph.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '高亮主色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 360, min: 180, max: 540, step: 10 },
      { key: 'damping', labelZh: '阻尼系数', labelEn: 'Damping', type: 'range', defaultValue: 26, min: 14, max: 38, step: 1 },
    ],
    html: `
      <div class="tag-stage">
        <div class="tag-tip">
          <span class="tag-tip-text">Align Center</span>
          <span class="tag-tip-key mono">⌥H</span>
          <i class="tag-tip-arrow"></i>
        </div>
        <div class="tag-bar">
          <button class="tag-btn is-active" data-label="Align Center" data-key="⌥H" aria-label="Align">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="6"/><line x1="21" y1="12" x2="3" y2="12"/><line x1="16" y1="18" x2="8" y2="18"/></svg>
          </button>
          <button class="tag-btn" data-label="Layout Grid" data-key="⌃G" aria-label="Grid">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/></svg>
          </button>
          <button class="tag-btn" data-label="Layer Stack" data-key="⌘L" aria-label="Layers">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
          </button>
          <button class="tag-btn" data-label="Color Picker" data-key="I" aria-label="Color">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/></svg>
          </button>
          <button class="tag-btn" data-label="Export Asset" data-key="⇧⌘E" aria-label="Export">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
          </button>
        </div>
      </div>
    `,
    css: `
      .tag-stage {
        position: relative;
        padding-top: 52px;
        display: inline-flex;
        flex-direction: column;
        align-items: center;
      }
      .tag-tip {
        position: absolute;
        top: 0;
        left: 0;
        height: 36px;
        padding: 0 12px;
        border-radius: 11px;
        background: #141418;
        color: #f5f5f7;
        border: 1px solid rgba(255, 255, 255, 0.14);
        box-shadow: 0 14px 28px -8px rgba(0, 0, 0, 0.34);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        font-size: 12px;
        font-weight: 500;
        white-space: nowrap;
        pointer-events: none;
        will-change: transform, width;
      }
      .tag-tip-key {
        font-size: 10px;
        padding: 2px 5px;
        border-radius: 5px;
        background: rgba(255, 255, 255, 0.12);
        color: color-mix(in srgb, var(--accent) 80%, #fff);
      }
      .tag-tip-arrow {
        position: absolute;
        bottom: -4.5px;
        left: 50%;
        width: 9px;
        height: 9px;
        margin-left: -4.5px;
        background: #141418;
        border-right: 1px solid rgba(255, 255, 255, 0.14);
        border-bottom: 1px solid rgba(255, 255, 255, 0.14);
        transform: rotate(45deg);
      }
      .tag-bar {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 7px;
        border-radius: 18px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 16px 36px -14px rgba(0, 0, 0, 0.14);
      }
      .tag-btn {
        width: 44px;
        height: 44px;
        border-radius: 12px;
        border: 0;
        background: transparent;
        color: var(--ink-2);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: background 150ms, color 150ms, transform 140ms;
      }
      .tag-btn svg { width: 19px; height: 19px; }
      .tag-btn.is-active {
        background: color-mix(in srgb, var(--accent) 14%, transparent);
        color: var(--accent);
      }
      .tag-btn:active { transform: scale(0.95); }
    `,
    js: `
      const wrap = stage.querySelector('.tag-stage');
      const tip = stage.querySelector('.tag-tip');
      const tipText = stage.querySelector('.tag-tip-text');
      const tipKey = stage.querySelector('.tag-tip-key');
      const btns = Array.from(stage.querySelectorAll('.tag-btn'));
      const idle = FORMA.createIdleController(stage, 2000);

      let active = 0;
      const xSpring = new FORMA.Spring(29, { stiffness: 360, damping: 26 });
      const wSpring = new FORMA.Spring(124, { stiffness: 360, damping: 26 });

      function syncParams() {
        const k = Number(FORMA.params.stiffness) || 360;
        const d = Number(FORMA.params.damping) || 26;
        xSpring.stiffness = k; xSpring.damping = d;
        wSpring.stiffness = k; wSpring.damping = d;
      }

      function focusBtn(idx, snap) {
        active = idx;
        const btn = btns[idx];
        tipText.textContent = btn.dataset.label || '';
        tipKey.textContent = btn.dataset.key || '';
        btns.forEach((b, i) => b.classList.toggle('is-active', i === idx));

        const wr = wrap.getBoundingClientRect();
        const br = btn.getBoundingClientRect();
        const cx = br.left - wr.left + br.width / 2;
        const estW = Math.max(96, (tipText.textContent.length * 7.2) + 56);
        if (snap) { xSpring.snap(cx); wSpring.snap(estW); }
        else { xSpring.set(cx); wSpring.set(estW); }
      }

      btns.forEach((b, i) => {
        b.addEventListener('pointerenter', () => { idle.markInput(); focusBtn(i, false); });
        b.addEventListener('click', () => { idle.markInput(); focusBtn(i, false); });
      });

      syncParams();
      focusBtn(0, true);
      FORMA.onUpdate(syncParams);

      let clock = 0.5;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          clock += dt;
          if (clock >= 0.78) {
            clock = 0;
            focusBtn((active + 1) % btns.length, false);
          }
        }
        const cx = xSpring.step(dt);
        const w = wSpring.step(dt);
        tip.style.width = w.toFixed(2) + 'px';
        tip.style.transform = 'translate3d(' + (cx - w / 2).toFixed(2) + 'px,0,0)';
      });
    `,
  },

  // 149. Accordion Notification Stack
  {
    slug: 'motion-notification-stack',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '手风琴折叠通知卡片堆',
    titleEn: 'Accordion Notification Stack',
    summaryZh: '三张具纵深透视感的通知卡片默认紧密折叠堆叠，点击或悬停后以阻尼错峰展开为完整通知清单。',
    summaryEn: 'Depth-layered notification cards expanding smoothly with spring stagger into full readable cards on click or hover.',
    tags: ['卡片', '弹簧动画', '交互', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 270, min: 150, max: 440, step: 10 },
      { key: 'damping', labelZh: '阻尼系数', labelEn: 'Damping', type: 'range', defaultValue: 23, min: 14, max: 35, step: 1 },
    ],
    html: `
      <div class="ans-wrap">
        <div class="ans-header">
          <span class="ans-count mono">3 NOTIFICATIONS</span>
          <button class="ans-btn" type="button">Expand</button>
        </div>
        <div class="ans-stack">
          <div class="ans-card" data-i="0">
            <span class="ans-ico ans-i0">C</span>
            <div class="ans-body">
              <div class="ans-row"><strong>Calendar</strong><span class="mono">2m</span></div>
              <div class="ans-msg">Design System Review in Studio B</div>
            </div>
          </div>
          <div class="ans-card" data-i="1">
            <span class="ans-ico ans-i1">S</span>
            <div class="ans-body">
              <div class="ans-row"><strong>Forma Studio</strong><span class="mono">9m</span></div>
              <div class="ans-msg">38 motion sandboxes compiled cleanly</div>
            </div>
          </div>
          <div class="ans-card" data-i="2">
            <span class="ans-ico ans-i2">M</span>
            <div class="ans-body">
              <div class="ans-row"><strong>Messages</strong><span class="mono">14m</span></div>
              <div class="ans-msg">Shared updated optical glass curves</div>
            </div>
          </div>
        </div>
      </div>
    `,
    css: `
      .ans-wrap {
        width: 326px;
        height: 254px;
        display: flex;
        flex-direction: column;
        padding-top: 8px;
      }
      .ans-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 10px;
        padding: 0 4px;
      }
      .ans-count { font-size: 10px; letter-spacing: 0.08em; color: var(--ink-3); }
      .ans-btn {
        border: 1px solid var(--line);
        background: var(--card-bg);
        color: var(--accent);
        padding: 4px 11px;
        border-radius: 99px;
        font: 600 11px/1 inherit;
        cursor: pointer;
      }
      .ans-stack {
        position: relative;
        flex: 1;
        cursor: pointer;
      }
      .ans-card {
        position: absolute;
        left: 0;
        right: 0;
        top: 0;
        height: 62px;
        padding: 0 13px;
        border-radius: 18px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 16px 32px -14px rgba(0, 0, 0, 0.16), 0 1px 0 inset var(--glass-border);
        display: flex;
        align-items: center;
        gap: 11px;
        will-change: transform, opacity;
      }
      [data-theme="dark"] .ans-card {
        box-shadow: 0 18px 34px -10px rgba(0, 0, 0, 0.65), 0 1px 0 inset rgba(255, 255, 255, 0.11);
      }
      .ans-ico {
        width: 34px;
        height: 34px;
        border-radius: 10px;
        font-size: 13px;
        font-weight: 700;
        color: #fff;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .ans-i0 { background: var(--accent); }
      .ans-i1 { background: #111827; border: 1px solid var(--line-strong); }
      .ans-i2 { background: var(--apple-green); }
      .ans-body { flex: 1; min-width: 0; }
      .ans-row {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
      }
      .ans-row strong { font-size: 12.5px; color: var(--ink); }
      .ans-row span { font-size: 10px; color: var(--ink-3); }
      .ans-msg {
        font-size: 11.5px;
        color: var(--ink-2);
        margin-top: 3px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
    `,
    js: `
      const stack = stage.querySelector('.ans-stack');
      const cards = Array.from(stage.querySelectorAll('.ans-card'));
      const toggleBtn = stage.querySelector('.ans-btn');
      const idle = FORMA.createIdleController(stage, 2200);

      let expanded = false;
      const springs = cards.map(() => new FORMA.Spring(0, { stiffness: 270, damping: 23 }));

      function syncParams() {
        const k = Number(FORMA.params.stiffness) || 270;
        const d = Number(FORMA.params.damping) || 23;
        springs.forEach((s, i) => {
          s.stiffness = Math.max(120, k - i * 24);
          s.damping = d;
        });
      }

      function setExpanded(next) {
        expanded = next;
        toggleBtn.textContent = expanded ? 'Collapse' : 'Expand';
        springs.forEach((s) => s.set(expanded ? 1 : 0));
      }

      toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        idle.markInput();
        setExpanded(!expanded);
      });
      stack.addEventListener('click', () => {
        idle.markInput();
        setExpanded(!expanded);
      });
      stack.addEventListener('pointerenter', () => {
        idle.markInput();
        setExpanded(true);
      });
      stack.addEventListener('pointerleave', () => {
        setExpanded(false);
      });

      syncParams();
      FORMA.onUpdate(syncParams);

      let clock = 0.85;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          clock += dt;
          if (clock >= 1.45) {
            clock = 0;
            setExpanded(!expanded);
          }
        }
        cards.forEach((card, i) => {
          const t = FORMA.clamp(springs[i].step(dt), -0.05, 1.12);
          const tc = FORMA.clamp(t, 0, 1);
          const y = FORMA.lerp(i * 13, i * 72, t);
          const sc = FORMA.lerp(1 - i * 0.055, 1, tc);
          const op = FORMA.lerp(1 - i * 0.16, 1, tc);
          card.style.zIndex = String(10 - i);
          card.style.opacity = op.toFixed(3);
          card.style.transform = 'translate3d(0,' + y.toFixed(2) + 'px,0) scale(' + sc.toFixed(4) + ')';
        });
      });
    `,
  },
];
